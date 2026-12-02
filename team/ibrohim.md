# 🏟️ Ibrohim — Vizual Feedback va Playtesting (Stage 7)

> Sening Puzzle UI va Logic ishing `main` ga qo'shildi! 👏 Endi `docs/ROADMAP.md` va `tasks.md` dagi **Stage 7 — Polish and playtesting** bosqichini bajaramiz:
> 1. **Vizual feedback yaxshilash** (`#room-panel` da zarar ko'rganda qizil, jumboq yechilganda yashil effekt).
> 2. **Barcha yo'llarni test qilish (`docs/TEST_PLAN.md`)** va topilgan xatolarni tuzatish.

## 📋 Vazifa

**Branch:** `feature/polish-playtest`

> ⚠️ **Muhim qoidalar:**
> - `index.html` fayliga **tegma**! Faqat `src/main.js` va `tasks.md` ni o'zgartir.
> - `AGENTS.md` qoidalariga rioya qil (`const`/`let`, ikkitalik qo'shtirnoq `"..."`, `textContent` ishlat, inline JS yo'q).

Avval yangi branchga o't:
```bash
git fetch origin
git checkout feature/polish-playtest
```

---

## 🤖 AI Agent uchun tayyor instruksiya (Prompt)

Agar AI agent ishlatsang, unga quyidagi xabarni ber:

```text
AGENTS.md, docs/TEST_PLAN.md va team/ibrohim.md ni o'qi.
Biz feature/polish-playtest branchida ishlayapmiz.
Faqat src/main.js va tasks.md ni o'zgartir (index.html ga tegma!).

Vazifa:
1. src/main.js da flashRoomPanel(colorClass) funksiyasini yoz:
   - #room-panel elementiga vaqtincha ring/border klassini (masalan "ring-2", "ring-red-500" yoki "ring-green-500") qo'shsin va 400ms dan keyin (setTimeout bilan) olib tashlasin.
2. Vizual feedbackni ula:
   - applyPuzzleShockDamage(amount) ichida flashRoomPanel("ring-red-500") chaqir.
   - submitPuzzleAnswer() da to'g'ri javob topilganda flashRoomPanel("ring-green-500") chaqir.
3. docs/TEST_PLAN.md bo'yicha to'liq o'yin yo'lini tekshir va agar restart/navigation/puzzle da kichik xato topsang tuzat:
   - Start -> Reception (Access Card olmay turib eshikni bos -> qulflangan xabari)
   - Access Card olish -> Research Lab -> bo'sh va noto'g'ri parol -> 3 marta xato (-15 HP + qizil effekt) -> "  orion  " -> Security Room -> "4827" -> Emergency Exit -> G'alaba -> Restart (hamma narsa tozalanishi kerak).
4. tasks.md da Ibrohimning Stage 7 checkboxlarini [x] qil.
5. npm run build bilan tekshir va feature/polish-playtest branchiga commit & push qil (main ga tegma!).
```

---

## ✅ Namuna (`src/main.js`)

```js
function flashRoomPanel(ringColorClass) {
  const roomPanel = document.querySelector("#room-panel");
  if (!roomPanel) {
    return;
  }

  roomPanel.classList.add("ring-2", ringColorClass);
  setTimeout(function () {
    roomPanel.classList.remove("ring-2", ringColorClass);
  }, 400);
}
```
- `applyPuzzleShockDamage(amount)` ichida `flashRoomPanel("ring-red-500");` chaqir.
- `submitPuzzleAnswer()` da to'g'ri javob qismida `flashRoomPanel("ring-green-500");` chaqir.

---

## 🧪 Tekshirish (`docs/TEST_PLAN.md`)
1. `npm run dev` da boshidan oxirigacha o'yna:
   - 3 marta xato parolda `#room-panel` qizil miltillaydi.
   - To'g'ri parolda (`ORION`, `4827`) `#room-panel` yashil miltillaydi.
   - Emergency Exit da `"🏁 Laboratoriyadan chiqish"` g'alaba oynasini ochadi.
   - `"🔄 Qaytadan o'ynash"` bosilganda Reception ga qaytadi, Console da xato yo'q.
2. `npm run build` xatosiz o'tsin.
3. Commit va push qil:
   ```bash
   git add src/main.js tasks.md
   git commit -m "Stage 7: vizual feedback (flashRoomPanel) va playtest tekshiruvi"
   git push origin feature/polish-playtest
   ```
