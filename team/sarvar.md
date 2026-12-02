# 💻 Sarvar — 3D Engine: PointerLockControls, WASD Yurish va Collision

> Sening Header, Health bar va 30:00 Timer ishing `main` ga qo'shildi! 👏 Endi o'yinni **3D yuradigan** qilamiz!
> Sening vazifang — `src/world/scene.js` da **Three.js 1-shaxs kamerasi (`PointerLockControls`), WASD harakatlanish va devor to'qnashuvi (collision)** ni yozish!

## 📋 Vazifa

**Branch:** `feature/3d-engine`

> ⚠️ **Muhim:** Faqat `src/world/scene.js` va `tasks.md` ni o'zgartir!

Avval yangi branchga o't:
```bash
git fetch origin
git checkout feature/3d-engine
```

---

## 🤖 AI Agent uchun tayyor instruksiya (Prompt)

```text
AGENTS.md, docs/DECISIONS.md va team/sarvar.md ni o'qi.
Biz feature/3d-engine branchida ishlayapmiz.
Faqat src/world/scene.js va tasks.md ni o'zgartir.

Vazifa (src/world/scene.js da):
1. three/addons/controls/PointerLockControls.js dan PointerLockControls ni import qil.
2. init3DScene(options) ichida:
   - PointerLockControls(camera, document.body) yarat va scene.add(controls.object) qil.
   - camera.position.set(0, 1.6, 5) qil (Reception xonasi markazi).
   - #game-canvas bosilganda controls.lock() chaqirsin.
   - WASD / Arrow tugmalari bosilishini (keydown/keyup) kuzat.
   - let colliders = []; va setColliders(newColliders) funksiyasini options.onReady ga ber ({ scene, camera, renderer, controls, setColliders }).
   - animate() siklida delta vaqt bilan WASD bo'yicha harakatlantir:
     - Yangi pozitsiyani hisoblashdan oldin x va z bo'yicha alohida tekshir: agar player nuqtasi (radius 0.4) colliders (THREE.Box3) ga urilmasa harakatlansin (devorlardan o'tib ketmasin).
     - controls.isLocked === true bo'lgandagina harakatlansin.
3. tasks.md da Sarvarning feature/3d-engine checkboxlarini [x] qil.
4. npm run build bilan tekshir va feature/3d-engine branchiga commit & push qil (main ga tegma!).
```

---

## 🧪 Tekshirish
1. `npm run dev` da `"🚀 O'yinni boshlash"` ni bos.
2. Ekranni (3D sahnani) bos → sichqoncha qulflanadi, atrofga qarash mumkin.
3. **W, A, S, D** bilan oldinga/orqaga/yonlarga yurish ishlaydi, `ESC` bilan sichqoncha bo'shaydi.
4. `npm run build` xatosiz o'tsin.
5. Commit va push:
   ```bash
   git add src/world/scene.js tasks.md
   git commit -m "feat(3d): PointerLockControls, WASD harakatlanish va collision qo'shildi"
   git push origin feature/3d-engine
   ```
