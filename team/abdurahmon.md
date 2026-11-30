# 🎒 Abdurahmon — Inventory UI, Maslahat O'qish va Medkit Ishlatish (Stage 1 + Stage 3)

> PUBG da backpack ochib dori (First Aid Kit) bossang HP tiklanadi, xarita/qog'oz o'qisang ma'lumot chiqadi. Sen ham **Inventory Panel** ni yaratasan va sumkadagi har bir buyumni **bosib ishlatadigan** qilasan!

## 📋 Vazifa

**Branch:** `feature/inventory-panel`

> ⚠️ **Muhim qoidalar:**
> - `index.html` da faqat **o'zingning `<!-- ===== ABDURAHMON: Inventory Panel ===== -->` (`#inventory-panel`)** qismini to'ldir!
> - `AGENTS.md` qoidalariga rioya qil (`innerHTML` ishlatma, `textContent` va `document.createElement` ishlat, `const`/`let`, ikkitalik qo'shtirnoq `"..."`).

Avval yangi branchga o't:
```bash
git fetch origin
git checkout feature/inventory-panel
```

---

## 🤖 AI Agent uchun tayyor instruksiya (Prompt)

Agar AI agent ishlatsang, unga quyidagi xabarni ber:

```text
AGENTS.md va team/abdurahmon.md ni o'qi.
Biz feature/inventory-panel branchida ishlayapmiz.
Faqat index.html (faqat #inventory-panel ichi), src/main.js va tasks.md ni o'zgartir.

Vazifa:
1. index.html dagi #inventory-panel ga Tailwind class lar (bg-gray-900 rounded-lg border border-gray-700 p-4) va ichiga:
   - <h3 class="text-md font-bold text-cyan-300 mb-2">🎒 Inventory</h3>
   - <ul id="inventory-list" class="space-y-2">
2. src/main.js ga qo'sh:
   - renderInventory(): #inventory-list ni tozala (textContent = ""). Agar gameState.player.inventory bo'sh bo'lsa, "Hech narsa yo'q" li qo'sh. Aks holda har bir itemId uchun getItemById(itemId) dan item topib, ichida <button type="button"> yarating — bosilganda useInventoryItem(itemId) ni chaqirsin!
   - useInventoryItem(itemId): agar itemId === "medkit" bo'lsa, healPlayer mavjud bo'lsa healPlayer(25) chaqirib, itemni inventory dan olib tashlasin va renderInventory() + renderFeedback("💊 Medkit ishlatildi! +25 HP") chaqirsin. Aks holda renderFeedback("🔎 " + item.name + ": " + item.description) ko'rsatsin.
   - collectItem() va initializeGame() ichida renderInventory() chaqir.
3. tasks.md da Abdurahmonning Stage 1 va Stage 3 checkboxlarini [x] qil.
4. npm run build bilan tekshir va feature/inventory-panel branchiga commit & push qil (main ga tegma!).
```

---

## ✅ 1-qism: HTML (`index.html` — faqat `#inventory-panel` ichi)

```html
      <!-- ===== ABDURAHMON: Inventory Panel ===== -->
      <section id="inventory-panel" class="bg-gray-900 rounded-lg border border-gray-700 p-4">
        <h3 class="text-md font-bold text-cyan-300 mb-2">🎒 Inventory</h3>
        <ul id="inventory-list" class="space-y-2">
          <li class="text-gray-500 text-sm italic">Hech narsa yo'q</li>
        </ul>
      </section>
```

---

## ✅ 2-qism: JavaScript (`src/main.js`)

```js
function useInventoryItem(itemId) {
  if (gameState.status !== "playing") {
    return;
  }

  const item = getItemById(itemId);
  if (!item) {
    return;
  }

  if (itemId === "medkit") {
    if (gameState.player.health >= GAME_CONFIG.initialHealth) {
      renderFeedback("❤️ Joningiz allaqachon to'liq (100 HP).");
      return;
    }

    if (typeof healPlayer === "function") {
      healPlayer(25);
    } else {
      gameState.player.health = Math.min(GAME_CONFIG.initialHealth, gameState.player.health + 25);
    }

    gameState.player.inventory = gameState.player.inventory.filter(function (id) {
      return id !== "medkit";
    });
    renderInventory();
    renderFeedback("🩺 Medkit ishlatildi! +25 HP tiklandi.");
    return;
  }

  renderFeedback("🔎 " + item.name + ": " + item.description);
}

function renderInventory() {
  const listElement = document.querySelector("#inventory-list");
  if (!listElement) {
    return;
  }

  listElement.textContent = "";

  if (gameState.player.inventory.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "text-gray-500 text-sm italic";
    emptyItem.textContent = "Hech narsa yo'q";
    listElement.appendChild(emptyItem);
    return;
  }

  gameState.player.inventory.forEach(function (itemId) {
    const item = getItemById(itemId);
    if (!item) {
      return;
    }

    const listItem = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "w-full text-left text-gray-200 text-sm bg-gray-800 hover:bg-gray-700 rounded-lg p-2.5 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400";
    button.textContent = "📦 " + item.name;
    button.addEventListener("click", function () {
      useInventoryItem(itemId);
    });

    listItem.appendChild(button);
    listElement.appendChild(listItem);
  });
}
```
Shuningdek:
- `collectItem()` oxirida `renderInventory();` chaqir.
- `initializeGame()` ichida `renderInventory();` chaqir.

---

## 🧪 Tekshirish
1. `npm run dev` da o'yinni boshla → Inventory da `"Hech narsa yo'q"` ko'rinadi.
2. `"Access Card ni olish"` ni bos → Inventory da `"📦 Access Card"` paydo bo'ladi!
3. `"📦 Access Card"` ni bos → **📋 Log** da `"🔎 Access Card: LEVEL 1 yozuvli xodim kartasi."` chiqadi!
4. `npm run build` xatosiz o'tsin.
5. Commit va push qil:
   ```bash
   git add index.html src/main.js tasks.md
   git commit -m "Stage 1-3: inventory panel, renderInventory va useInventoryItem qo'shildi"
   git push origin feature/inventory-panel
   ```
