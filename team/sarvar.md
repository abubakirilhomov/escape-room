# 💻 Sarvar — 3D Kamera Zoom (`Z`) va Realistik Soyalar

> Sening Crouch (`C`) va `resetPlayerPosition()` ishing `main` ga qo'shildi! 👏 Endi **Stage 11** doirasida 3D grafikani yanada sifatli qilamiz (`src/world/scene.js`):
> 1. **`Z` tugmasi bilan Kamera Zoom:** Uzoqdagi jurnal, monitor yoki eshik yozuvini yaqindan ko'rish uchun `Z` ni bosganda kamera silliq yaqinlashadi (`fov: 75` → `42`).
> 2. **Realistik 3D Soyalar (`shadowMap`):** Stol, terminal va devorlardan yerga tushadigan soyalarni yoqamiz!

## 📋 Vazifa

**Branch:** `feature/3d-zoom-shadows`

> ⚠️ **Muhim:** Faqat `src/world/scene.js` va `tasks.md` ni o'zgartir!

Avval yangi branchga o't:
```bash
git fetch origin
git checkout feature/3d-zoom-shadows
```

---

## 🤖 AI Agent uchun tayyor instruksiya (Prompt)

```text
AGENTS.md va team/sarvar.md ni o'qi.
Biz feature/3d-zoom-shadows branchida ishlayapmiz.
Faqat src/world/scene.js va tasks.md ni o'zgartir.

Vazifa (src/world/scene.js da):
1. SCENE_CONFIG ga defaultFov: 75 va zoomFov: 42 qo'sh.
2. let isZooming = false; qo'sh:
   - handleKeyChange() da "KeyZ" bosilganda (va !event.repeat && isPressed) isZooming = !isZooming; (yoki ushlab turganda: isZooming = isPressed).
   - updateCameraZoom(deltaSeconds) funksiyasini yarat:
     - targetFov = isZooming ? SCENE_CONFIG.zoomFov : SCENE_CONFIG.defaultFov;
     - camera.fov ni silliq (camera.fov += (targetFov - camera.fov) * Math.min(1, deltaSeconds * 10)) o'zgartirsin va camera.updateProjectionMatrix() chaqirsin!
   - animate() ichida updateCameraZoom(deltaSeconds) ni chaqir.
   - resetPlayerPosition() ichida isZooming = false; va camera.fov = SCENE_CONFIG.defaultFov; camera.updateProjectionMatrix(); qil.
3. Soyalar (ShadowMap):
   - renderer.shadowMap.enabled = true;
   - renderer.shadowMap.type = THREE.PCFSoftShadowMap;
   - flashlight.castShadow = true;
   - scene yaratilgandan keyin sahnadagi Mesh larni traverse qilib receiveShadow = true (va pol/shift bo'lmagan stol/buyumlarga castShadow = true) berib chiq.
4. tasks.md da Sarvarning feature/3d-zoom-shadows checkboxlarini [x] qil.
5. npm run build bilan tekshir va feature/3d-zoom-shadows branchiga commit & push qil (main ga tegma!).
```

---

## 🧪 Tekshirish
1. `npm run dev` da `Z` tugmasini bosganda kamera silliq yaqinlashadi (`Zoom`), yana bosganda (yoki qo'yib yuborganda) asl holiga qaytadi.
2. Fonar (`F`) yoqilganda stol va obyektlar soyasi polga tushadi.
3. `npm run build` xatosiz o'tsin.
4. Commit va push:
   ```bash
   git add src/world/scene.js tasks.md
   git commit -m "feat(3d): Z tugmasi bilan kamera zoom va 3D soyalar qo'shildi"
   git push origin feature/3d-zoom-shadows
   ```
