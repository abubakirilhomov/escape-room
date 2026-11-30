# 🏟️ Ibrohim — Jumboqlar (Puzzle UI va Logic — Stage 5)

> PUBG da seyf yoki maxfiy eshik kodini topib ochish kabi — bizning laboratoriyada ham 2 ta jumboq bor:
> 1. **Research Laboratory** dagi terminal paroli (`ORION`)
> 2. **Security Room** dagi xavfsizlik kodi (`4827`)
>
> Sen yaratgan **Room Panel** (`#room-panel`) ichiga jumboq oynasini qo'shasan va parol tekshirish logikasini yozasan!

## 📋 Vazifa

**Branch:** `feature/puzzles`

> ⚠️ **Muhim qoidalar:**
> - `index.html` da faqat **o'zingning `#room-panel` section ing** ichiga `#puzzle-box` qo'sh (boshqa sectionlarga tegma!).
> - `AGENTS.md` qoidalariga rioya qil (`eval()` va inline JS ishlatma, `textContent` ishlat, `const`/`let`, ikkitalik qo'shtirnoq `"..."`).

Avval yangi branchga o't:
```bash
git fetch origin
git checkout feature/puzzles
```

---

## 🤖 AI Agent uchun tayyor instruksiya (Prompt)

Agar AI agent (Copilot / Antigravity / Codex) ishlatsang, unga quyidagi xabarni ber:

```text
AGENTS.md, docs/UI_SPEC.md va team/ibrohim.md ni o'qi.
Biz feature/puzzles branchida ishlayapmiz.
Faqat index.html (faqat #room-panel ichi), src/main.js va tasks.md ni o'zgartir.

Vazifa:
1. index.html dagi #room-panel ichida (#room-actions dan keyin) #puzzle-box blokini qo'sh:
   - Boshida class="hidden mt-6 pt-4 border-t border-gray-700" bo'lsin.
   - Ichida #puzzle-title (h3), #puzzle-clue (p), <form id="puzzle-form">, <label for="puzzle-input">, <input id="puzzle-input" type="text">, <button type="submit"> bo'lsin (Tailwind bilan).
2. src/main.js oxiriga qo'sh:
   - getPuzzleForRoom(roomId): "research_lab" uchun "research_terminal", "security_room" uchun "security_override" ni puzzles dan topsin.
   - normalizeAnswer(text): text.trim().toUpperCase() qaytarsin.
   - submitPuzzleAnswer(puzzleId, rawAnswer): bo'sh bo'lsa ogohlantirsin; to'g'ri bo'lsa gameState.progress[puzzle.resultFlag] = true qilib wrongAttempts = 0, renderFeedback(), renderPuzzle() va renderRoom() chaqirsin; noto'g'ri bo'lsa wrongAttempts++ qilsin, har 3 marta xato javobda elektr toki urib -15 HP (typeof takeDamage === "function" bo'lsa takeDamage(15)) bersin!
   - renderPuzzle(): hozirgi xonada yechilmagan jumboq bo'lsa #puzzle-box dan "hidden" ni olib, title/clue ni yozsin; aks holda "hidden" qo'shsin.
   - #puzzle-form ga "submit" event listener ulab (preventDefault bilan) submitPuzzleAnswer ni chaqirsin.
3. tasks.md da Ibrohimning Stage 5 checkboxlarini [x] qil.
4. npm run build bilan tekshir va feature/puzzles branchiga commit & push qil (main ga tegma!).
```

---

## ✅ 1-qism: HTML (`index.html` — faqat `#room-panel` ichi)

`#room-actions` yopilganidan keyin, `</section>` dan oldin qo'sh:

```html
      <div id="puzzle-box" class="hidden mt-6 pt-4 border-t border-gray-700">
        <h3 id="puzzle-title" class="text-md font-bold text-amber-400 mb-1">Terminal</h3>
        <p id="puzzle-clue" class="text-sm text-gray-400 mb-3"></p>
        <form id="puzzle-form" class="flex flex-col sm:flex-row gap-2">
          <label for="puzzle-input" class="sr-only">Parol yoki kod kiriting</label>
          <input
            id="puzzle-input"
            type="text"
            placeholder="Parolni kiriting..."
            class="flex-1 bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-gray-100 font-mono focus:outline-none focus:border-cyan-400"
          >
          <button
            type="submit"
            class="bg-amber-600 hover:bg-amber-500 text-white font-bold py-2 px-4 rounded-lg transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            🔓 Tasdiqlash
          </button>
        </form>
      </div>
```
- `sr-only` — label ni ko'zga ko'rinmas qiladi, lekin ekran o'quvchi (accessibility) uchun saqlaydi.
- `<form>` — foydalanuvchi `Enter` tugmasini bosganda ham ishlaydi!

---

## ✅ 2-qism: JavaScript (`src/main.js` oxiriga)

```js
function getPuzzleForRoom(roomId) {
  let puzzleId = null;
  if (roomId === "research_lab") {
    puzzleId = "research_terminal";
  } else if (roomId === "security_room") {
    puzzleId = "security_override";
  }

  if (!puzzleId) {
    return null;
  }

  return puzzles.find(function (puzzle) {
    return puzzle.id === puzzleId;
  });
}

function normalizeAnswer(text) {
  return text.trim().toUpperCase();
}

function renderPuzzle() {
  const puzzleBox = document.querySelector("#puzzle-box");
  const titleElement = document.querySelector("#puzzle-title");
  const clueElement = document.querySelector("#puzzle-clue");
  const inputElement = document.querySelector("#puzzle-input");

  if (!puzzleBox || !titleElement || !clueElement || !inputElement) {
    return;
  }

  const puzzle = getPuzzleForRoom(gameState.currentRoomId);
  if (!puzzle || gameState.progress[puzzle.resultFlag] === true) {
    puzzleBox.classList.add("hidden");
    return;
  }

  titleElement.textContent = "🔐 " + puzzle.title;
  clueElement.textContent = puzzle.clue;
  inputElement.value = "";
  puzzleBox.classList.remove("hidden");
}

function submitPuzzleAnswer(puzzleId, rawAnswer) {
  if (gameState.status !== "playing") {
    return;
  }

  const puzzle = puzzles.find(function (item) {
    return item.id === puzzleId;
  });
  if (!puzzle) {
    return;
  }

  const cleanedAnswer = normalizeAnswer(rawAnswer);
  if (cleanedAnswer === "") {
    renderFeedback("⚠️ Iltimos, avval javobni kiriting!");
    return;
  }

  if (cleanedAnswer === normalizeAnswer(puzzle.answer)) {
    gameState.progress[puzzle.resultFlag] = true;
    renderFeedback("✅ To'g'ri! " + puzzle.title + " ochildi!");
    renderPuzzle();
  } else {
    renderFeedback("❌ Noto'g'ri parol. Maslahatni qayta o'qing!");
  }
}

const puzzleForm = document.querySelector("#puzzle-form");
if (puzzleForm) {
  puzzleForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const puzzle = getPuzzleForRoom(gameState.currentRoomId);
    const inputElement = document.querySelector("#puzzle-input");
    if (!puzzle || !inputElement) {
      return;
    }
    submitPuzzleAnswer(puzzle.id, inputElement.value);
  });
}
```

---

## 🧪 Tekshirish

1. `npm run dev` ishga tushir va Start Screen ni yop.
2. Console da vaqtincha `submitPuzzleAnswer("research_terminal", "  orion  ")` ni chaqirib ko'r:
   - Bo'sh joylar va kichik harflar tozalanib (`"ORION"`), **Log** da `"✅ To'g'ri! Research Terminal ochildi!"` chiqishi kerak!
   - `submitPuzzleAnswer("research_terminal", "")` → `"⚠️ Iltimos, avval javobni kiriting!"`
   - `submitPuzzleAnswer("security_override", "1111")` → `"❌ Noto'g'ri parol..."`
3. `npm run build` xatosiz o'tsin.
4. Commit va push qil:
   ```bash
   git add index.html src/main.js tasks.md
   git commit -m "Stage 5: puzzle UI (#puzzle-box) va submitPuzzleAnswer logikasi qo'shildi"
   git push origin feature/puzzles
   ```
