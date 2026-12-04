# 💻 Sarvar — 3D Qadam Ovozlari (Footstep Sounds)

> Sening 3D Fonar (`F`) tiziming `main` ga qo'shildi va sen **+12 ball** bilan 42 ballga chiqding! 🔥 Endi yurish va yugurishda haqiqiy **Qadam ovozlari (Footstep Sounds)** qo'shasan (`src/world/scene.js`)!

## 📋 Vazifa

**Branch:** `feature/3d-footsteps`

> ⚠️ **Muhim:** Faqat `src/world/scene.js` va `tasks.md` ni o'zgartir!

Avval yangi branchga o't:
```bash
git fetch origin
git checkout feature/3d-footsteps
```

---

## 🤖 AI Agent uchun tayyor instruksiya (Prompt)

```text
AGENTS.md va team/sarvar.md ni o'qi.
Biz feature/3d-footsteps branchida ishlayapmiz.
Faqat src/world/scene.js va tasks.md ni o'zgartir.

Vazifa (src/world/scene.js da):
1. Web Audio API yordamida qisqa va yoqimli qadam tovushi chiqaradigan playFootstepSound() funksiyasini yoz (try/catch ichida, tashqi faylsiz):
   - Qisqa past chastotali ovoz (masalan 95Hz -> 45Hz, 0.06 soniya, gain 0.04).
2. Yurish paytida qadam tovushini vaqt oralig'i bilan chalinadigan qil:
   - let footstepCooldown = 0;
   - updateHeadBobbing() yoki updatePlayerMovement() ichida controls.isLocked && isMoving bo'lsa:
     - footstepCooldown -= deltaSeconds;
     - Agar footstepCooldown <= 0 bo'lsa, playFootstepSound() chaqirsin va footstepCooldown = isSprinting ? 0.28 : 0.45; qilsin!
   - To'xtaganda footstepCooldown = 0; (keyingi qadam darhol eshitilishi uchun).
3. tasks.md da Sarvarning feature/3d-footsteps checkboxlarini [x] qil.
4. npm run build bilan tekshir va feature/3d-footsteps branchiga commit & push qil (main ga tegma!).
```

---

## 🧪 Tekshirish
1. `npm run dev` da WASD bilan yurganda har qadamda yengil oyoq tovushi eshitiladi.
2. `Shift` bilan yugurganda qadam tovushlari tezroq chiqadi!
3. `npm run build` xatosiz o'tsin.
4. Commit va push:
   ```bash
   git add src/world/scene.js tasks.md
   git commit -m "feat(3d): yurish va sprint uchun Web Audio qadam ovozlari qo'shildi"
   git push origin feature/3d-footsteps
   ```
