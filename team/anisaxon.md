# 🌸 Anisaxon — Start Screen ni Jonlantirish (JS Logic)

> Sening Start Screen dizayning `main` ga qabul qilindi! 👏 Endi `"🚀 O'yinni boshlash"` tugmasini bosganda Start Screen yopilib, o'yin boshlanadigan JavaScript kodini yozamiz.

## 📋 Vazifa

**Branch:** `feature/start-logic`

> ⚠️ **Muhim qoidalar:**
> - `index.html` fayliga **tegma**! Faqat `src/main.js` va `tasks.md` ni o'zgartir.
> - `AGENTS.md` qoidalariga rioya qil (inline JS yo'q, `const`/`let`, ikkitalik qo'shtirnoq `"..."`).

Avval yangi branchga o't:
```bash
git fetch origin
git checkout feature/start-logic
```

---

## 🤖 AI Agent uchun tayyor instruksiya (Prompt)

Agar AI agent (Copilot / Antigravity / Codex) ishlatsang, unga quyidagi xabarni ber:

```text
AGENTS.md va team/anisaxon.md ni o'qi.
Biz feature/start-logic branchida ishlayapmiz.
Faqat src/main.js va tasks.md ni o'zgartir (index.html ga tegma!).

Vazifa:
1. src/main.js oxiriga startGame() funksiyasini qo'sh:
   - #start-screen elementiga "hidden" classini qo'shsin.
   - renderFeedback("O'yin boshlandi! Xonani tekshiring.") ni chaqirsin.
2. #start-button elementiga "click" event listener qo'sh (startGame ni chaqirsin).
3. tasks.md da Anisaxonning feature/start-logic checkboxlarini [x] qil.
4. npm run build bilan tekshir va feature/start-logic branchiga commit & push qil (main ga tegma!).
```

---

## ✅ Qo'lda bajarish qadamlari (`src/main.js`)

`src/main.js` faylining eng oxiriga quyidagi kodni qo'sh:

### 1-qadam: `startGame()` funksiyasi
```js
// Start screenni yashirib, o'yinni boshlaydi
function startGame() {
  const startScreen = document.querySelector("#start-screen");
  if (!startScreen) {
    return;
  }
  startScreen.classList.add("hidden");
  renderFeedback("O'yin boshlandi! Xonani tekshiring.");
}
```
- `document.querySelector("#start-screen")` — HTML dan Start Screen bo'limini topadi.
- `classList.add("hidden")` — Tailwind ning `hidden` classini qo'shadi va Start Screen ko'rinmay qoladi.
- `renderFeedback(...)` — o'yin logiga birinchi xabarni yozadi.

### 2-qadam: Tugmaga `click` hodisasini ulash
```js
const startButton = document.querySelector("#start-button");
if (startButton) {
  startButton.addEventListener("click", startGame);
}
```
- `addEventListener("click", startGame)` — foydalanuvchi `"🚀 O'yinni boshlash"` tugmasini bosganda `startGame()` ishga tushadi.

---

## 🧪 Tekshirish

1. `npm run dev` ishga tushir.
2. Brauzerda sahifani och:
   - Avval sening **Start Screen** ing ko'rinadi.
   - `"🚀 O'yinni boshlash"` tugmasini bos.
   - Start Screen yo'qolishi va orqadagi **📋 Log** panelida `"O'yin boshlandi! Xonani tekshiring."` yozuvi chiqishi kerak!
3. **F12 → Console** da hech qanday qizil xatolik yo'q.
4. `npm run build` xatosiz o'tishini tekshir.
5. Commit va push qil:
   ```bash
   git add src/main.js tasks.md
   git commit -m "feat: start-button bosilganda startGame() ishga tushishi qo'shildi"
   git push origin feature/start-logic
   ```
