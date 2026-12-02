# 🏟️ Ibrohim — Vizual Feedback, O'zbekcha Lokalizatsiya va Playtesting (Stage 7)

> Sening Puzzle UI va Logic ishing `main` ga qo'shildi! 👏 Endi **Stage 7 — Polish and playtesting** bosqichida 3 ta ishni bajaramiz:
> 1. **O'yinni to'liq o'zbekcha qilish** (foydalanuvchiga ko'rinadigan barcha inglizcha so'zlarni o'zbekchaga o'girish).
> 2. **Vizual feedback yaxshilash** (`#room-panel` da zarar ko'rganda qizil, jumboq yechilganda yashil effekt).
> 3. **Barcha yo'llarni test qilish (`docs/TEST_PLAN.md`)** va topilgan xatolarni tuzatish.

## 📋 Vazifa

**Branch:** `feature/polish-playtest`

> ⚠️ **Muhim qoidalar:**
> - **ID larni o'zgartirma!** (`id: "reception"`, `"research_lab"`, `"access_card"`, `status: "playing"`, HTML `id="..."` lar inglizcha qoladi — aks holda o'yin sinadi!)
> - Faqat **ekranda ko'rinadigan matnlarni** (`name`, `description`, `title`, `clue`, HTML yozuvlari) o'zbekcha qil.
> - `AGENTS.md` qoidalariga rioya qil (`const`/`let`, ikkitalik qo'shtirnoq `"..."`, `textContent` ishlat, inline JS yo'q).

Avval branchga o't va yangilanishni ol:
```bash
git fetch origin
git checkout feature/polish-playtest
git pull origin feature/polish-playtest
```

---

## 🤖 AI Agent uchun tayyor instruksiya (Prompt)

Agar AI agent ishlatsang, unga quyidagi xabarni ber:

```text
AGENTS.md, docs/TEST_PLAN.md va team/ibrohim.md ni o'qi.
Biz feature/polish-playtest branchida ishlayapmiz.
Faqat index.html (ko'rinadigan matnlar), src/main.js va tasks.md ni o'zgartir.

Vazifa:
1. O'yinni to'liq o'zbekcha qilish (ID va kod o'zgaruvchilariga TEGMA!):
   - index.html:
     - <title>: "Qochish Xonasi: Maxfiy Laboratoriya"
     - #start-screen: "Qochish Xonasi", "MAXFIY LABORATORIYA", "LOCKDOWN" -> "BLOKIROVKA"
     - #room-panel va #feedback-panel dagi barcha inglizcha sarlavha/placeholder matnlar (masalan "📋 Log" -> "📋 Xabarlar", "Reception" -> "Qabulxona").
   - src/main.js:
     - items[].name va description:
       - access_card -> "Kirish Kartasi"
       - research_note -> "Tadqiqot Qog'ozi"
       - override_chip -> "Boshqaruv Chipi"
     - rooms[].name va description:
       - reception -> "Qabulxona"
       - research_lab -> "Tadqiqot Laboratoriyasi"
       - security_room -> "Xavfsizlik Xonasi"
       - emergency_exit -> "Favqulodda Chiqish"
     - puzzles[].title va clue:
       - research_terminal -> "Tadqiqot Terminali"
       - security_override -> "Xavfsizlik Konsoli"
     - player.name -> "O'yinchi"
     - Xabarlardagi inglizcha xona/buyum nomlari ("Emergency Exit", "Research Terminal", "Security Room") ham o'zbekchaga o'girilsin.
2. src/main.js da flashRoomPanel(ringColorClass) funksiyasini yoz:
   - #room-panel elementiga "ring-2" va ringColorClass qo'shib, 400ms dan keyin (setTimeout) olib tashlasin.
   - applyPuzzleShockDamage() da flashRoomPanel("ring-red-500"), to'g'ri javobda flashRoomPanel("ring-green-500") chaqir.
3. docs/TEST_PLAN.md bo'yicha to'liq o'yin yo'lini tekshir va topilgan buglarni tuzat.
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

---

## 🧪 Tekshirish (`docs/TEST_PLAN.md`)
1. `npm run dev` da boshidan oxirigacha o'yna:
   - Sahifada birorta ham inglizcha matn ko'rinmasligi kerak (faqat parol `"ORION"` bundan mustasno bo'lishi mumkin).
   - 3 marta xato parolda `#room-panel` qizil miltillaydi.
   - To'g'ri parolda (`ORION`, `4827`) `#room-panel` yashil miltillaydi.
   - Favqulodda Chiqish da `"🏁 Laboratoriyadan chiqish"` g'alaba oynasini ochadi.
   - `"🔄 Qaytadan o'ynash"` bosilganda Qabulxonaga qaytadi, Console da xato yo'q.
2. `npm run build` xatosiz o'tsin.
3. Commit va push qil:
   ```bash
   git add index.html src/main.js tasks.md
   git commit -m "Stage 7: to'liq o'zbekcha lokalizatsiya, vizual feedback va playtest"
   git push origin feature/polish-playtest
   ```
