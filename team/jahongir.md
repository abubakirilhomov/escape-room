# 🥋 Jahongir — Rangli Simlar Mini-O'yini (Security Sequence Puzzle)

> Sening `rooms`, `items`, `puzzles` va `endGame` logikang `main` ga qo'shildi! 👏 Endi o'yinni yanada qiziqarli qilish uchun **Security Room** ga **4 ta rangli tugma (`🔴 🔵 🟢 🟡`) mini-o'yini** qo'shasan!
> O'yinchi ularni to'g'ri tartibda (`🔵 → 🟡 → 🔴 → 🟢`) bosmasa, signal chalinib **`-10 HP`** ketadi!

## 📋 Vazifa

**Branch:** `feature/sequence-puzzle`

> ⚠️ **Muhim qoidalar:**
> - `index.html` da **faqat `#room-panel` dan keyin** alohida `<section id="sequence-puzzle">` qo'sh (boshqalarning sectionlariga tegma!).
> - `AGENTS.md` qoidalariga rioya qil (`const`/`let`, ikkitalik qo'shtirnoq `"..."`, `textContent` ishlat, inline JS yo'q).

Avval yangi branchga o't:
```bash
git fetch origin
git checkout feature/sequence-puzzle
```

---

## 🤖 AI Agent uchun tayyor instruksiya (Prompt)

Agar AI agent ishlatsang, unga quyidagi xabarni ber:

```text
AGENTS.md, docs/GAME_DESIGN.md va team/jahongir.md ni o'qi.
Biz feature/sequence-puzzle branchida ishlayapmiz.
Faqat index.html (faqat #sequence-puzzle yangi sectioni), src/main.js va tasks.md ni o'zgartir.

Vazifa:
1. index.html da </section> (#room-panel yopilganidan keyin, <aside> dan oldin) alohida <section id="sequence-puzzle" class="hidden mt-4 ..."> qo'sh:
   - Sarlavha: "⚡ Xavfsizlik Simlari (Tartib bilan bosing)"
   - Progress matni: <p id="sequence-progress">Bosildi: 0 / 4</p>
   - 4 ta rangli button (data-color="red", "blue", "green", "yellow"): 🔴 Qizil, 🔵 Ko'k, 🟢 Yashil, 🟡 Sariq.
2. src/main.js ga qo'sh:
   - const SECURITY_SEQUENCE = ["blue", "yellow", "red", "green"];
   - let enteredSequence = [];
   - renderSequencePuzzle(): agar currentRoomId === "security_room" va !gameState.progress.securityDisabled bo'lsa #sequence-puzzle dan "hidden" ni olib #sequence-progress ni yangilasin; aks holda "hidden" qo'shsin.
   - pressColorButton(color): kutilayotgan rang SECURITY_SEQUENCE[enteredSequence.length] bilan solishtirsin.
     - To'g'ri bo'lsa enteredSequence.push(color); agar 4 tasi ham to'g'ri bo'lsa gameState.progress.securityDisabled = true, renderFeedback("⚡ Simlar muvaffaqiyatli o'chirildi!"), renderSequencePuzzle(), renderRoom() chaqirsin.
     - Noto'g'ri bo'lsa enteredSequence = [], renderFeedback("💥 Noto'g'ri sim! Elektr toki urdi (-10 HP)"), va typeof takeDamage === "function" bo'lsa takeDamage(10) chaqirsin!
   - Tugmalarga click event listener ulash.
3. tasks.md da Jahongirning feature/sequence-puzzle checkboxlarini [x] qil.
4. npm run build bilan tekshir va feature/sequence-puzzle branchiga commit & push qil (main ga tegma!).
```

---

## ✅ 1-qism: HTML (`index.html` — `#room-panel` va `<aside>` orasida)

```html
    <!-- ===== JAHONGIR: Sequence Mini-Game ===== -->
    <section id="sequence-puzzle" class="hidden w-full bg-gray-900 rounded-lg border border-red-700/50 p-5">
      <h3 class="text-md font-bold text-red-400 mb-1">⚡ Xavfsizlik Simlari</h3>
      <p class="text-xs text-gray-400 mb-3">Tizimni o'chirish uchun tugmalarni to'g'ri tartibda bosing (maslahat: 🔵 → 🟡 → 🔴 → 🟢).</p>
      <p id="sequence-progress" class="text-sm font-mono text-cyan-300 mb-3">Bosildi: 0 / 4</p>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <button type="button" data-color="red" class="sequence-btn bg-red-700 hover:bg-red-600 text-white font-bold py-2 px-3 rounded-lg transition-colors cursor-pointer">🔴 Qizil</button>
        <button type="button" data-color="blue" class="sequence-btn bg-blue-700 hover:bg-blue-600 text-white font-bold py-2 px-3 rounded-lg transition-colors cursor-pointer">🔵 Ko'k</button>
        <button type="button" data-color="green" class="sequence-btn bg-green-700 hover:bg-green-600 text-white font-bold py-2 px-3 rounded-lg transition-colors cursor-pointer">🟢 Yashil</button>
        <button type="button" data-color="yellow" class="sequence-btn bg-yellow-600 hover:bg-yellow-500 text-white font-bold py-2 px-3 rounded-lg transition-colors cursor-pointer">🟡 Sariq</button>
      </div>
    </section>
```
> Eslatma: `<main>` da `flex-wrap` yoki `#sequence-puzzle` ni `<section id="room-panel">` ning tashqarisida emas, `<div class="flex-1 flex flex-col gap-4">` ichida `#room-panel` ostida joylashtirsa ham chiroyli chiqadi.

---

## ✅ 2-qism: JavaScript (`src/main.js` oxiriga)

```js
const SECURITY_SEQUENCE = ["blue", "yellow", "red", "green"];
let enteredSequence = [];

function renderSequencePuzzle() {
  const sectionEl = document.querySelector("#sequence-puzzle");
  const progressEl = document.querySelector("#sequence-progress");
  if (!sectionEl || !progressEl) {
    return;
  }

  const shouldShow = gameState.currentRoomId === "security_room" && !gameState.progress.securityDisabled;
  sectionEl.classList.toggle("hidden", !shouldShow);
  progressEl.textContent = "Bosildi: " + enteredSequence.length + " / " + SECURITY_SEQUENCE.length;
}

function pressColorButton(color) {
  if (gameState.status !== "playing" || gameState.progress.securityDisabled) {
    return;
  }

  const expectedColor = SECURITY_SEQUENCE[enteredSequence.length];
  if (color === expectedColor) {
    enteredSequence.push(color);
    renderSequencePuzzle();

    if (enteredSequence.length === SECURITY_SEQUENCE.length) {
      gameState.progress.securityDisabled = true;
      renderFeedback("⚡ Xavfsizlik tizimi o'chirildi! Endi Emergency Exit ga o'ting!");
      renderSequencePuzzle();
    } else {
      renderFeedback("✅ To'g'ri sim! Davom eting (" + enteredSequence.length + "/4).");
    }
  } else {
    enteredSequence = [];
    renderSequencePuzzle();
    renderFeedback("💥 Noto'g'ri sim! Elektr toki urdi (-10 HP)!");
    if (typeof takeDamage === "function") {
      takeDamage(10);
    } else {
      gameState.player.health = Math.max(0, gameState.player.health - 10);
    }
  }
}

document.querySelectorAll(".sequence-btn").forEach(function (button) {
  button.addEventListener("click", function () {
    const color = button.getAttribute("data-color");
    if (color) {
      pressColorButton(color);
    }
  });
});
```

---

## 🧪 Tekshirish
1. `npm run dev` da Security Room ga o'tganda (yoki Console da `gameState.currentRoomId = "security_room"; renderSequencePuzzle();` qilib) 4 ta rangli tugma chiqishini tekshir.
2. `🔵 → 🟡 → 🔴 → 🟢` ni bossa `"⚡ Xavfsizlik tizimi o'chirildi!"` chiqadi.
3. Noto'g'ri rang bossa `enteredSequence` 0 ga tushadi va `-10 HP` ketadi.
4. `npm run build` xatosiz o'tsin.
5. Commit va push qil:
   ```bash
   git add index.html src/main.js tasks.md
   git commit -m "feat: Security Room uchun rangli simlar mini-o'yini qo'shildi"
   git push origin feature/sequence-puzzle
   ```
