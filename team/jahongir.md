# 🥋 Jahongir — 3D HUD, PointerLock Boshqaruvi va Rangli Simlar Mini-O'yini

> Sening `gameState`, `rooms`, `items`, `puzzles` va `endGame` logikang `main` ga qo'shildi! 👏 Endi **3D o'yin uchun HUD boshqaruvi va Security Room rangli simlar mini-o'yini** ni qilasan!

## 📋 Vazifa

**Branch:** `feature/3d-hud-minigame`

> ⚠️ **Muhim:** `index.html` da faqat `#pointer-lock-hint` va `#sequence-puzzle` sectionlarini qo'sh (boshqalarning sectionlariga tegma!).

Avval yangi branchga o't:
```bash
git fetch origin
git checkout feature/3d-hud-minigame
```

---

## 🤖 AI Agent uchun tayyor instruksiya (Prompt)

```text
AGENTS.md, docs/GAME_DESIGN.md va team/jahongir.md ni o'qi.
Biz feature/3d-hud-minigame branchida ishlayapmiz.
Faqat index.html (#pointer-lock-hint va #sequence-puzzle), src/main.js va tasks.md ni o'zgartir.

Vazifa:
1. index.html ga 2 ta qism qo'sh:
   - #pointer-lock-hint (ekran pastida: "🖱️ 3D dunyoga kirish uchun ekranni bosing · WASD: Yurish · E: Tekshirish · ESC: Sichqonchani bo'shatish").
   - #sequence-puzzle (Security Room dagi 4 ta rangli tugma: 🔴 Qizil, 🔵 Ko'k, 🟢 Yashil, 🟡 Sariq, id="sequence-progress").
2. src/main.js ga qo'sh:
   - PointerLock holatini kuzatish ("pointerlockchange" hodisasi): sichqoncha qulflanganda #pointer-lock-hint ni yashirish, bo'shaganda ko'rsatish.
   - endGame() chaqirilganda agar document.pointerLockElement bo'lsa document.exitPointerLock() chaqirish (o'yinchi Restart tugmasini bosa olishi uchun!).
   - SECURITY_SEQUENCE = ["blue", "yellow", "red", "green"], enteredSequence = [], renderSequencePuzzle(), pressColorButton(color):
     - To'g'ri tartibda bosilsa gameState.progress.securityDisabled = true, renderFeedback("⚡ Xavfsizlik tizimi o'chirildi!"), renderSequencePuzzle(), renderRoom().
     - Noto'g'ri bosilsa enteredSequence = [], takeDamage(10), renderFeedback("💥 Noto'g'ri sim! -10 HP").
3. tasks.md da Jahongirning feature/3d-hud-minigame checkboxlarini [x] qil.
4. npm run build bilan tekshir va feature/3d-hud-minigame branchiga commit & push qil (main ga tegma!).
```

---

## 🧪 Tekshirish
1. `npm run dev` da o'yinni boshlaganda pastda boshqaruv eslatmasi ko'rinadi, ekranni bosganda yo'qoladi.
2. Security Room da 4 ta rangli tugma (`🔵 → 🟡 → 🔴 → 🟢`) ishlaydi, xato bosilsa `-10 HP` ketadi.
3. G'alaba yoki mag'lubiyatda sichqoncha avtomatik bo'shaydi va `"Qaytadan o'ynash"` bosiladi.
4. `npm run build` xatosiz o'tsin.
5. Commit va push:
   ```bash
   git add index.html src/main.js tasks.md
   git commit -m "feat(3d): 3D HUD PointerLock boshqaruvi va rangli simlar mini-o'yini"
   git push origin feature/3d-hud-minigame
   ```
