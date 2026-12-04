# 🥋 Jahongir — Ovoz Boshqaruvi (`Sound Toggle`) va 3 ta Maslahat (`Hint`) Tizimi

> Sening Minimap, 60s trevoga va Best Time (`localStorage`) ishing `main` ga qo'shildi va sen **62 ball** bilan **1-o'rindasan**! 🥇 Endi **Stage 8 — Optional extensions** dan 2 ta zo'r funksiyani qo'shasan:
> 1. **Ovozni o'chirib-yoqish tugmasi (`#sound-toggle-btn`)** — o'yinchi istasa ovozni o'chira olsin.
> 2. **Cheklangan 3 ta Maslahat (`Hint`) tugmasi (`#hint-btn`)** — o'yinchi qiyin ahvolda qolsa 3 martagacha joriy xonaga mos maslahat ola olsin!

## 📋 Vazifa

**Branch:** `feature/3d-sound-and-hint`

> ⚠️ **Muhim:** `index.html` ga tegmasdan, tugmalarni `src/main.js` orqali `#feedback-panel` ichiga qo'shamiz (konflikt bo'lmasligi uchun)!

Avval yangi branchga o't:
```bash
git fetch origin
git checkout feature/3d-sound-and-hint
```

---

## 🤖 AI Agent uchun tayyor instruksiya (Prompt)

```text
AGENTS.md, docs/ROADMAP.md va team/jahongir.md ni o'qi.
Biz feature/3d-sound-and-hint branchida ishlayapmiz.
Faqat src/main.js va tasks.md ni o'zgartir (index.html ga tegma!).

Vazifa (src/main.js da):
1. Sound Toggle:
   - let isSoundEnabled = true; qo'sh va playSound(type) boshida if (!isSoundEnabled) { return; } tekshiruvini qo'sh.
   - toggleSound() va renderSoundToggle() yoz: #feedback-panel oxirida #sound-toggle-btn tugmasini yaratib ("🔊 Ovoz: Yoqilgan" / "🔇 Ovoz: O'chirilgan") boshqarsin.
2. Cheklangan 3 ta Hint tizimi:
   - let hintsLeft = 3; (initializeGame() ichida hintsLeft = 3; qilib tikla).
   - ROOM_HINTS obyekti:
     - reception: "💡 Maslahat: Stol ustidagi ko'k Access Card ni E bilan oling."
     - research_lab: "💡 Maslahat: Jurnal va Mikroskopni tekshiring, keyin Terminalga ORION parolini kiriting."
     - security_room: "💡 Maslahat: Monitor maslahatini o'qing (🔵→🟡→🔴→🟢) yoki konsolga 4827 kodini kiriting."
     - emergency_exit: "💡 Maslahat: Yashil chiqish eshigiga qarab E tugmasini bosing!"
   - useHint() va renderHintButton() yoz: #feedback-panel oxirida #hint-btn ("💡 Maslahat (3)") tugmasini chiqarsin; bosilganda hintsLeft > 0 bo'lsa hintsLeft-- qilib ROOM_HINTS[gameState.currentRoomId] ni renderFeedback() da chiqarsin!
   - initializeGame() ichida renderSoundToggle() va renderHintButton() ni chaqir.
3. tasks.md da Jahongirning feature/3d-sound-and-hint checkboxlarini [x] qil.
4. npm run build bilan tekshir va feature/3d-sound-and-hint branchiga commit & push qil (main ga tegma!).
```

---

## 🧪 Tekshirish
1. `npm run dev` da **📋 Log** paneli ostida `"🔊 Ovoz: Yoqilgan"` va `"💡 Maslahat (3)"` tugmalari ko'rinadi.
2. Maslahat tugmasini 3 marta bosganda soni `3 → 2 → 1 → 0` ga tushadi, `0` da o'chadi.
3. `npm run build` xatosiz o'tsin.
4. Commit va push:
   ```bash
   git add src/main.js tasks.md
   git commit -m "Stage 8: sound toggle va cheklangan 3 ta hint tizimi qo'shildi"
   git push origin feature/3d-sound-and-hint
   ```
