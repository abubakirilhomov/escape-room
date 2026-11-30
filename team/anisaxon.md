# 🌸 Anisaxon — Xonalarni Ko'rsatish, Buyum Olish va Navigatsiya (Stage 2–4)

> Sening `startGame()` funksiyang `main` ga qo'shildi! 👏 Endi Ibrohim yaratgan **Room Panel** (`#room-title`, `#room-description`, `#room-actions`) va Jahongir yaratgan `rooms` / `items` ma'lumotlarini bir-biriga ulaymiz. Shundan keyin o'yinchi haqiqatdan ham xonalar orasida yura oladi va buyumlarni yig'a oladi!

## 📋 Vazifa

**Branch:** `feature/room-navigation`

> ⚠️ **Muhim qoidalar:**
> - `index.html` fayliga **tegma**! Faqat `src/main.js` va `tasks.md` ni o'zgartir.
> - `AGENTS.md` qoidalariga rioya qil (`innerHTML` va inline JS ishlatma, `textContent` va `document.createElement` ishlat, `const`/`let`, ikkitalik qo'shtirnoq `"..."`).

Avval yangi branchga o't:
```bash
git fetch origin
git checkout feature/room-navigation
```

---

## 🤖 AI Agent uchun tayyor instruksiya (Prompt)

Agar AI agent (Copilot / Antigravity / Codex) ishlatsang, unga quyidagi xabarni ber:

```text
AGENTS.md va team/anisaxon.md ni o'qi.
Biz feature/room-navigation branchida ishlayapmiz.
Faqat src/main.js va tasks.md ni o'zgartir (index.html ga tegma!).

Vazifa (src/main.js da):
1. canEnterRoom(targetRoomId) funksiyasini yoz:
   - getCurrentRoom().exits ichidan targetRoomId ga mos chiqishni top.
   - Agar requirement.type === "item" bo'lsa, hasItem(requirement.itemId) ni tekshir.
   - Agar requirement.type === "puzzle" bo'lsa, gameState.progress[requirement.flag] ni tekshir.
   - Ruxsat bo'lmasa false qaytar, ruxsat bo'lsa true qaytar.
2. moveToRoom(targetRoomId) funksiyasini yoz:
   - gameState.status !== "playing" bo'lsa to'xta.
   - canEnterRoom(targetRoomId) false qaytarsa, renderFeedback() bilan qaysi buyum yoki jumboq yetishmayotganini ko'rsat va to'xta.
   - Aks holda gameState.currentRoomId = targetRoomId, renderRoom() va renderFeedback() chaqir.
3. activateExit() funksiyasini yoz:
   - Faqat currentRoomId === "emergency_exit" va gameState.progress.securityDisabled === true bo'lsa endGame("won") ni chaqirsin.
4. renderRoom() funksiyasini yoz:
   - getCurrentRoom() dan room.name va room.description ni #room-title va #room-description ga textContent bilan yoz.
   - #room-actions ni tozala (textContent = "").
   - room.itemIds dagi hali olinmagan (!hasItem(itemId)) har bir buyum uchun button yarat (collectItem(itemId) + renderRoom() chaqirsin).
   - room.exits dagi har bir chiqish uchun button yarat (moveToRoom(exit.targetRoomId) chaqirsin).
   - Agar room.id === "emergency_exit" bo'lsa, "🏁 Laboratoriyadan chiqish" tugmasini yarat (activateExit() chaqirsin).
5. initializeGame() ichida renderRoom() ni chaqir.
6. tasks.md da Anisaxonning feature/room-navigation checkboxlarini [x] qil.
7. npm run build bilan tekshir va feature/room-navigation branchiga commit & push qil (main ga tegma!).
```

---

## ✅ Qo'lda bajarish uchun namuna (`src/main.js`)

### 1-qadam: Eshik talabini tekshirish (`canEnterRoom` va `moveToRoom`)

```js
function canEnterRoom(targetRoomId) {
  const currentRoom = getCurrentRoom();
  if (!currentRoom) {
    return false;
  }

  const exit = currentRoom.exits.find(function (item) {
    return item.targetRoomId === targetRoomId;
  });

  if (!exit) {
    return false;
  }

  if (!exit.requirement) {
    return true;
  }

  if (exit.requirement.type === "item") {
    return hasItem(exit.requirement.itemId);
  }

  if (exit.requirement.type === "puzzle") {
    return gameState.progress[exit.requirement.flag] === true;
  }

  return false;
}

function moveToRoom(targetRoomId) {
  if (gameState.status !== "playing") {
    return;
  }

  if (!canEnterRoom(targetRoomId)) {
    const currentRoom = getCurrentRoom();
    const exit = currentRoom.exits.find(function (item) {
      return item.targetRoomId === targetRoomId;
    });

    if (exit && exit.requirement && exit.requirement.type === "item") {
      const neededItem = getItemById(exit.requirement.itemId);
      const itemName = neededItem ? neededItem.name : exit.requirement.itemId;
      renderFeedback("🔒 Eshik qulflangan! Kerakli buyum: " + itemName);
    } else {
      renderFeedback("🔒 Eshik qulflangan! Avval bu xonadagi tizimni oching.");
    }
    return;
  }

  gameState.currentRoomId = targetRoomId;
  const nextRoom = getCurrentRoom();
  renderRoom();
  renderFeedback("🚪 Siz " + nextRoom.name + " xonasiga kirdingiz.");
}
```

### 2-qadam: Chiqish eshigi (`activateExit`)

```js
function activateExit() {
  if (gameState.status !== "playing") {
    return;
  }

  if (gameState.currentRoomId !== "emergency_exit") {
    return;
  }

  if (!gameState.progress.securityDisabled) {
    renderFeedback("🔒 Avval Security Room dagi tizimni o'chirish kerak!");
    return;
  }

  endGame("won");
}
```

### 3-qadam: Xonani ekranga chiqarish (`renderRoom`)

```js
function createActionButton(label, onClickHandler) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "bg-cyan-700 hover:bg-cyan-600 text-white py-2 px-4 rounded-lg transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400";
  button.textContent = label;
  button.addEventListener("click", onClickHandler);
  return button;
}

function renderRoom() {
  const room = getCurrentRoom();
  if (!room) {
    return;
  }

  const titleElement = document.querySelector("#room-title");
  const descriptionElement = document.querySelector("#room-description");
  const actionsElement = document.querySelector("#room-actions");

  if (!titleElement || !descriptionElement || !actionsElement) {
    return;
  }

  titleElement.textContent = room.name;
  descriptionElement.textContent = room.description;
  actionsElement.textContent = "";

  room.itemIds.forEach(function (itemId) {
    if (!hasItem(itemId)) {
      const item = getItemById(itemId);
      if (item) {
        const takeButton = createActionButton("🔍 " + item.name + " ni olish", function () {
          collectItem(itemId);
          renderRoom();
        });
        actionsElement.appendChild(takeButton);
      }
    }
  });

  room.exits.forEach(function (exit) {
    const targetRoom = getRoomById(exit.targetRoomId);
    if (targetRoom) {
      const moveButton = createActionButton("🚪 " + targetRoom.name + " ga o'tish", function () {
        moveToRoom(exit.targetRoomId);
      });
      actionsElement.appendChild(moveButton);
    }
  });

  if (room.id === "emergency_exit") {
    const exitButton = createActionButton("🏁 Laboratoriyadan chiqish", activateExit);
    actionsElement.appendChild(exitButton);
  }
}
```

### 4-qadam: `initializeGame()` ni yangilash
`initializeGame()` ichiga `renderRoom();` ni qo'sh:
```js
function initializeGame() {
  gameState = createInitialState();
  renderRoom();
  renderFeedback("Laboratoriya qulflandi. Chiqish yo'lini toping!");
  console.log("O'yin holati:", gameState);
}
```

---

## 🧪 Tekshirish

1. `npm run dev` ishga tushir.
2. `"🚀 O'yinni boshlash"` tugmasini bos.
3. Reception xonasida 2 ta tugma ko'rinishi kerak:
   - `"🔍 Access Card ni olish"`
   - `"🚪 Research Laboratory ga o'tish"`
4. Avval `"🚪 Research Laboratory ga o'tish"` ni bos → Log da `"🔒 Eshik qulflangan! Kerakli buyum: Access Card"` chiqishi kerak.
5. Endi `"🔍 Access Card ni olish"` ni bos → tugma yo'qoladi, Log da `"✅ Access Card olindi!"` chiqadi.
6. Endi `"🚪 Research Laboratory ga o'tish"` ni bos → xona **Research Laboratory** ga o'zgaradi!
7. `npm run build` xatosiz o'tsin.
8. Commit va push qil:
   ```bash
   git add src/main.js tasks.md
   git commit -m "Stage 2-4: renderRoom, collectItem tugmalari va room navigation qo'shildi"
   git push origin feature/room-navigation
   ```
