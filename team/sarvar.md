# 💻 Sarvar — 3D Kamera Tebranishi (Head Bobbing) va Sprint (`Shift`)

> Sening `PointerLockControls` + WASD + collision tiziming `main` ga qo'shildi! 👏 Endi 3D yurishni xuddi haqiqiy FPS o'yinlardek (PUBG kabi) jonli qilamiz:
> 1. **Shift bilan Sprint (yugurish)** — `ShiftLeft` / `ShiftRight` bosilganda tezlik oshadi.
> 2. **Head Bobbing (yurish tebranishi)** — yurganda kamera yumshoq yuqori-pastga tebranadi (`Math.sin`), to'xtaganda `y = 1.6` ga silliq qaytadi!

## 📋 Vazifa

**Branch:** `feature/3d-camera-fx`

> ⚠️ **Muhim:** Faqat `src/world/scene.js` va `tasks.md` ni o'zgartir!

Avval yangi branchga o't:
```bash
git fetch origin
git checkout feature/3d-camera-fx
```

---

## 🤖 AI Agent uchun tayyor instruksiya (Prompt)

```text
AGENTS.md va team/sarvar.md ni o'qi.
Biz feature/3d-camera-fx branchida ishlayapmiz.
Faqat src/world/scene.js va tasks.md ni o'zgartir.

Vazifa (src/world/scene.js da):
1. Shift tugmasi (ShiftLeft / ShiftRight) bosilganini kuzat (let isSprinting = false;).
2. Yurish tezligini isSprinting ga qarab o'zgartir: oddiy yurish = 4.5, sprint = 7.5.
3. Head bobbing qo'sh:
   - let bobTimer = 0;
   - Agar controls.isLocked === true va o'yinchi harakatlanayotgan bo'lsa (moveForward || moveBackward || moveLeft || moveRight):
     bobTimer += delta * (isSprinting ? 14 : 9);
     camera.position.y = 1.6 + Math.sin(bobTimer) * 0.045;
   - Aks holda camera.position.y ni silliq 1.6 ga qaytar (camera.position.y += (1.6 - camera.position.y) * Math.min(1, delta * 10)).
4. tasks.md da Sarvarning feature/3d-camera-fx checkboxlarini [x] qil.
5. npm run build bilan tekshir va feature/3d-camera-fx branchiga commit & push qil (main ga tegma!).
```

---

## 🧪 Tekshirish
1. `npm run dev` da 3D sahnada WASD bilan yurganda kamera yumshoq tebranadi.
2. `Shift` bosib turganda tezroq yuguradi.
3. `npm run build` xatosiz o'tsin.
4. Commit va push:
   ```bash
   git add src/world/scene.js tasks.md
   git commit -m "feat(3d): sprint (Shift) va head bobbing kamera effekti qo'shildi"
   git push origin feature/3d-camera-fx
   ```
