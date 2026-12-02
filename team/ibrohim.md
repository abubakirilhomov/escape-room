# 🏟️ Ibrohim — 3D Raycaster: Nishonga Olish va E Tugmasi

> Sening Puzzle tiziming `main` ga qo'shildi! 👏 Endi **3D dunyoda nishon (`+`) orqali obyektlarni ko'rish va `E` tugmasi bilan olish / eshik ochish / terminalga kirish** tizimini (`src/world/interactions.js`) yozasan!

## 📋 Vazifa

**Branch:** `feature/3d-interactions`

> ⚠️ **Muhim:** Faqat `src/world/interactions.js` va `tasks.md` ni o'zgartir!

Avval yangi branchga o't:
```bash
git fetch origin
git checkout feature/3d-interactions
```

---

## 🤖 AI Agent uchun tayyor instruksiya (Prompt)

```text
AGENTS.md, docs/DECISIONS.md va team/ibrohim.md ni o'qi.
Biz feature/3d-interactions branchida ishlayapmiz.
Faqat src/world/interactions.js va tasks.md ni o'zgartir.

Vazifa (src/world/interactions.js da):
1. three dan * as THREE ni import qil.
2. init3DInteractions(camera, interactableMeshes, handlers) funksiyasini yoz:
   - THREE.Raycaster() yarat (masofa: 4.5 metr).
   - Har kadrda chaqiriladigan updateInteractions() funksiyasi:
     - raycaster.setFromCamera(new THREE.Vector2(0, 0), camera) bilan sahna markazidan nur ot.
     - scene.children (yoki interactableMeshes) ichidan userData.objectId yoki userData.actionType ga ega birinchi obyektni top.
     - Agar topilsa, #interaction-prompt elementidan "hidden" ni olib: "[E] " + (obj.userData.label || "Tekshirish") yoz.
     - Topilmasa #interaction-prompt ga "hidden" qo'sh.
   - Keydown ("KeyE") va canvas click hodisasida (faqat document.pointerLockElement mavjud bo'lsa):
     - Agar activeObject.userData.objectId bo'lsa -> handlers.inspectObject(objectId) chaqir.
     - Agar activeObject.userData.actionType === "door" bo'lsa -> handlers.moveToRoom(targetRoomId) chaqir (muvaffaqiyatli bo'lsa eshik meshini yashir/och va colliderini bo'shat).
     - Agar activeObject.userData.actionType === "exit" bo'lsa -> handlers.activateExit() chaqir.
     - Agar activeObject.userData.actionType === "puzzle" bo'lsa -> document.exitPointerLock() va handlers.openPuzzle() chaqir.
   - updateInteractions funksiyasini qaytar.
3. tasks.md da Ibrohimning feature/3d-interactions checkboxlarini [x] qil.
4. npm run build bilan tekshir va feature/3d-interactions branchiga commit & push qil (main ga tegma!).
```

---

## 🧪 Tekshirish
1. `npm run dev` da 3D obyektga qaraganda ekran markazida `"[E] ..."` yozuvi chiqishi kerak.
2. `E` tugmasini bosganda buyum olinishi yoki eshik tekshirilishi kerak.
3. `npm run build` xatosiz o'tsin.
4. Commit va push:
   ```bash
   git add src/world/interactions.js tasks.md
   git commit -m "feat(3d): Raycaster bilan 3D obyektlarni nishonga olish va E tugmasi qo'shildi"
   git push origin feature/3d-interactions
   ```
