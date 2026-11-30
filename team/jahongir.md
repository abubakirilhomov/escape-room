# 🥋 Jahongir — O'yin Ma'lumotlari, Inventory va Ending Logic

> Sen `gameState` ni zo'r qilding! Endi o'yinni tezroq bitirish uchun **3 ta muhim bo'limni** bitta vazifada `src/main.js` ga qo'shasan:
> 1. **Xonalar, buyumlar va jumboqlar bazasi** (`rooms`, `items`, `puzzles`)
> 2. **Inventory funksiyalari** (`hasItem`, `collectItem`)
> 3. **O'yin tugashi va Restart** (`endGame`, `restartGame`)

## 📋 Vazifa

**Branch:** `feature/game-logic`

> ⚠️ **Muhim:** `index.html` fayliga tegma! Faqat `src/main.js` da ishlaymiz.

Avval yangi branchga o't:
```bash
git fetch origin
git checkout feature/game-logic
```

---

## ✅ 1-qism: Xonalar, buyumlar va jumboqlar (`src/main.js`)

`GAME_CONFIG` dan keyin quyidagi ma'lumotlarni qo'sh:

### 1-qadam: Buyumlar ro'yxati (`items`)
```js
const items = [
  {
    id: "access_card",
    name: "Access Card",
    description: "LEVEL 1 yozuvli xodim kartasi.",
    roomId: "reception"
  },
  {
    id: "research_note",
    name: "Research Note",
    description: "Stolda qolgan qog'oz: 'Parol — yulduz turkumi nomi: ORION'.",
    roomId: "research_lab"
  },
  {
    id: "override_chip",
    name: "Override Chip",
    description: "Xavfsizlik tizimini o'chirish uchun maxsus chip (kod: 4827).",
    roomId: "research_lab"
  }
];
```

### 2-qadam: 4 ta xona ro'yxati (`rooms`)
```js
const rooms = [
  {
    id: "reception",
    name: "Reception",
    description: "Siz jim qolgan qabul xonasida uyg'ondingiz. Eshikda LEVEL 1 karta o'quvchi bor.",
    itemIds: ["access_card"],
    exits: [
      {
        targetRoomId: "research_lab",
        requirement: { type: "item", itemId: "access_card" }
      }
    ]
  },
  {
    id: "research_lab",
    name: "Research Laboratory",
    description: "Ilmiy laboratoriya. Stol ustida qog'oz va kompyuter terminali turibdi.",
    itemIds: ["research_note", "override_chip"],
    exits: [
      {
        targetRoomId: "security_room",
        requirement: { type: "puzzle", flag: "researchTerminalUnlocked" }
      }
    ]
  },
  {
    id: "security_room",
    name: "Security Room",
    description: "Xavfsizlik xonasi. Qizil chiroq miltillayapti, konsol kod kutmoqda.",
    itemIds: [],
    exits: [
      {
        targetRoomId: "emergency_exit",
        requirement: { type: "puzzle", flag: "securityDisabled" }
      }
    ]
  },
  {
    id: "emergency_exit",
    name: "Emergency Exit",
    description: "Favqulodda chiqish eshigi! Xavfsizlik o'chirilgan bo'lsa, chiqib ketishingiz mumkin.",
    itemIds: [],
    exits: []
  }
];
```

### 3-qadam: Jumboqlar (`puzzles`) va qidiruv funksiyalari
```js
const puzzles = [
  {
    id: "research_terminal",
    title: "Research Terminal",
    clue: "Research Note ni o'qing va parolni kiriting.",
    answer: "ORION",
    resultFlag: "researchTerminalUnlocked"
  },
  {
    id: "security_override",
    title: "Security Override",
    clue: "Override Chip dagi 4 xonali kodni kiriting.",
    answer: "4827",
    resultFlag: "securityDisabled"
  }
];

function getRoomById(roomId) {
  return rooms.find(function (room) {
    return room.id === roomId;
  });
}

function getCurrentRoom() {
  return getRoomById(gameState.currentRoomId);
}

function getItemById(itemId) {
  return items.find(function (item) {
    return item.id === itemId;
  });
}
```

---

## ✅ 2-qism: Inventory funksiyalari

O'yinchi buyum olganda `gameState.player.inventory` ga qo'shamiz va ikki marta olishdan himoya qilamiz:

```js
function hasItem(itemId) {
  return gameState.player.inventory.includes(itemId);
}

function collectItem(itemId) {
  if (gameState.status !== "playing") {
    return;
  }

  const item = getItemById(itemId);
  if (!item) {
    return;
  }

  if (hasItem(itemId)) {
    renderFeedback(item.name + " allaqachon sumkangizda bor.");
    return;
  }

  gameState.player.inventory.push(itemId);
  renderFeedback("✅ " + item.name + " olindi!");
}
```

---

## ✅ 3-qism: Game Ending va Restart (o'zing yaratgan overlay uchun!)

Stage 1 da sen `#game-ending`, `#ending-title`, `#ending-message`, `#restart-button` ni yaratgan eding. Endi ularni jonlantiramiz:

```js
function endGame(resultStatus) {
  if (gameState.status !== "playing") {
    return;
  }

  gameState.status = resultStatus;

  const endingSection = document.querySelector("#game-ending");
  const endingTitle = document.querySelector("#ending-title");
  const endingMessage = document.querySelector("#ending-message");

  if (!endingSection || !endingTitle || !endingMessage) {
    return;
  }

  if (resultStatus === "won") {
    endingTitle.textContent = "🏆 Tabriklaymiz!";
    endingMessage.textContent = "Siz laboratoriyadan muvaffaqiyatli chiqdingiz!";
  } else {
    endingTitle.textContent = "💥 Vaqt tugadi!";
    endingMessage.textContent = "Afsuski, laboratoriya bloklanib qoldi. Qaytadan urinib ko'ring!";
  }

  endingSection.classList.remove("hidden");
}

function restartGame() {
  const endingSection = document.querySelector("#game-ending");
  if (endingSection) {
    endingSection.classList.add("hidden");
  }
  initializeGame();
}
```

### Restart tugmasini ulash
`src/main.js` ning eng pastida (fayl bir marta yuklanganda) `#restart-button` ga event listener qo'sh:

```js
const restartButton = document.querySelector("#restart-button");
if (restartButton) {
  restartButton.addEventListener("click", restartGame);
}
```
> ⚠️ **Muhim:** `addEventListener` ni `initializeGame()` ichiga qo'yma! Aks holda har safar restart bosilganda ikkita listener ulanib qoladi.

---

## 🧪 Brauzerda tekshirish

1. `npm run dev` ishga tushir
2. **F12 → Console** da quyidagilarni test qilish uchun `src/main.js` oxirida vaqtincha `window.testGame = { collectItem, endGame, restartGame, getCurrentRoom };` yozib ko'rishing mumkin (keyin commitdan oldin o'chirib tashla!):
   - `getCurrentRoom()` → `{ id: "reception", name: "Reception", ... }` chiqishi kerak
   - `collectItem("access_card")` → Log da `"✅ Access Card olindi!"` chiqadi
   - Yana `collectItem("access_card")` → `"Access Card allaqachon sumkangizda bor."` chiqadi
   - `endGame("won")` → Ekranda `"🏆 Tabriklaymiz!"` overlay chiqadi
   - `"🔄 Qaytadan o'ynash"` tugmasini bos → overlay yopiladi va Log `"Laboratoriya qulflandi..."` ga qaytadi!
3. Testdan keyin vaqtincha yozgan `window.testGame` qatorini o'chirib tashla.
4. `npm run build` xatosiz o'tishini tekshir.
5. Commit va push qil:
   ```bash
   git add src/main.js tasks.md
   git commit -m "Stage 2-3-6: rooms, items, puzzles, inventory va ending/restart logikasi qo'shildi"
   git push origin feature/game-logic
   ```
