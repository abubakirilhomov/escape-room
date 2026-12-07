# 🥋 Jahongir — Qiyinchilik Darajasi (`Difficulty`) va Event Log

> Sening Sound Toggle va 3 ta Hint tiziming `main` ga qo'shildi va sen **74 ball** bilan **1-o'rindasan**! 🥇 Endi **Stage 8 — Optional extensions** dan qolgan 2 ta muhim funksiyani qo'shasan (`src/main.js`):
> 1. **Qiyinchilik darajasi (`Difficulty`):** Start screen da `Oson (30:00)`, `O'rta (20:00)`, `Qiyin (10:00)` tugmalari — tanlangan darajaga qarab taymer vaqti belgilanadi!
> 2. **Event Log (Harakatlar tarixi):** `#feedback-panel` da oxirgi 5 ta muhim xabar ro'yxati ko'rinib tursin!

## 📋 Vazifa

**Branch:** `feature/difficulty-and-log`

> ⚠️ **Muhim:** `index.html` ga tegmasdan, yangi elementlarni `src/main.js` orqali DOM ga qo'sh! Faqat `src/main.js` va `tasks.md` ni o'zgartir.

Avval yangi branchga o't:
```bash
git fetch origin
git checkout feature/difficulty-and-log
```

---

## 🤖 AI Agent uchun tayyor instruksiya (Prompt)

```text
AGENTS.md, docs/ROADMAP.md va team/jahongir.md ni o'qi.
Biz feature/difficulty-and-log branchida ishlayapmiz.
Faqat src/main.js va tasks.md ni o'zgartir (index.html ga tegma!).

Vazifa (src/main.js da):
1. Qiyinchilik darajasi (Difficulty):
   - DIFFICULTY_LEVELS obyekti:
     - easy: { label: "Oson (30:00)", seconds: 1800 }
     - medium: { label: "O'rta (20:00)", seconds: 1200 }
     - hard: { label: "Qiyin (10:00)", seconds: 600 }
   - let currentDifficulty = "easy";
   - createInitialState() ichida timeLeft: DIFFICULTY_LEVELS[currentDifficulty].seconds bo'lsin.
   - renderDifficultySelector() funksiyasini yoz: #start-screen ichidagi #start-button dan oldin 3 ta tugmali konteyner (#difficulty-selector) yaratsin; bosilganda currentDifficulty o'zgarib, gameState.timeLeft va renderStatus() yangilansin.
2. Event Log (So'nggi 5 ta xabar):
   - let eventLog = []; (initializeGame() ichida eventLog = []; qilib tozala).
   - renderFeedback(message) chaqirilganda message ni eventLog boshiga qo'sh (unshift) va maksimal 5 ta xabar saqla (slice(0, 5)).
   - #feedback-panel ichida #event-log (<ul>) yaratib, eventLog dagi xabarlarni (birinchisi yorqin, qolganlari xiraroq) chiqar!
3. initializeGame() ichida renderDifficultySelector() ni chaqir.
4. tasks.md da Jahongirning feature/difficulty-and-log checkboxlarini [x] qil.
5. npm run build bilan tekshir va feature/difficulty-and-log branchiga commit & push qil (main ga tegma!).
```

---

## 🧪 Tekshirish
1. `npm run dev` da Start ekranda `Oson (30:00)`, `O'rta (20:00)`, `Qiyin (10:00)` tugmalari ko'rinadi; `Qiyin` ni tanlab o'yinni boshlaganda taymer `10:00` dan boshlanadi!
2. Harakatlar qilganda **📋 Log** panelida oxirgi 5 ta xabar tarixi ko'rinib turadi.
3. `npm run build` xatosiz o'tsin.
4. Commit va push:
   ```bash
   git add src/main.js tasks.md
   git commit -m "Stage 8: difficulty darajalari va event log tizimi qo'shildi"
   git push origin feature/difficulty-and-log
   ```
