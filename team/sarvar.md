# 💻 Sarvar — 3D O'tirish (Crouch `C`) va Restartda Pozitsiyani Qaytarish

> Sening qadam ovozlaring `main` ga qo'shildi va sen **54 ball** bilan **2-o'ringa** chiqding! 🔥 Endi o'yinga PUBG dagi kabi **O'tirish (`C` tugmasi)** va **Restart bosilganda o'yinchini boshlang'ich xonaga qaytarish** (`resetPlayerPosition()`) ni qo'shasan!

## 📋 Vazifa

**Branch:** `feature/3d-crouch-restart`

> ⚠️ **Muhim:** Faqat `src/world/scene.js` va `tasks.md` ni o'zgartir!

Avval yangi branchga o't:
```bash
git fetch origin
git checkout feature/3d-crouch-restart
```

---

## 🤖 AI Agent uchun tayyor instruksiya (Prompt)

```text
AGENTS.md va team/sarvar.md ni o'qi.
Biz feature/3d-crouch-restart branchida ishlayapmiz.
Faqat src/world/scene.js va tasks.md ni o'zgartir.

Vazifa (src/world/scene.js da):
1. SCENE_CONFIG ga crouchHeight: 1.0 va crouchSpeed: 2.5 qo'sh.
2. let isCrouching = false; qo'sh.
   - handleKeyChange() da "KeyC" bosilganda (va !event.repeat && isPressed) isCrouching = !isCrouching; (toggle qilsin).
   - updatePlayerMovement() da agar isCrouching bo'lsa tezlik SCENE_CONFIG.crouchSpeed bo'lsin (sprint bekor qilinsin).
   - updateHeadBobbing() da asosiy balandlik targetHeight = isCrouching ? SCENE_CONFIG.crouchHeight : SCENE_CONFIG.eyeHeight; bo'lsin.
3. Export qilinadigan resetPlayerPosition() funksiyasini yoz:
   - camera bo'lsa camera.position.set(SCENE_CONFIG.startX, SCENE_CONFIG.eyeHeight, SCENE_CONFIG.startZ) qilsin va camera.rotation.set(0, 0, 0) / isCrouching = false / resetMovementState() chaqirsin!
4. tasks.md da Sarvarning feature/3d-crouch-restart checkboxlarini [x] qil.
5. npm run build bilan tekshir va feature/3d-crouch-restart branchiga commit & push qil (main ga tegma!).
```

---

## 🧪 Tekshirish
1. `npm run dev` da `C` tugmasini bosganda kamera pastga tushadi (o'tiradi), yana bosganda turadi!
2. O'tirgan holda yurish sekinroq bo'ladi.
3. `npm run build` xatosiz o'tsin.
4. Commit va push:
   ```bash
   git add src/world/scene.js tasks.md
   git commit -m "feat(3d): C tugmasi bilan crouch (o'tirish) va resetPlayerPosition qo'shildi"
   git push origin feature/3d-crouch-restart
   ```
