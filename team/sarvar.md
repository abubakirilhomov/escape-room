# 💻 Sarvar — 3D Fonar (`Flashlight` — `F` Tugmasi)

> Sening Sprint (`Shift`) va Head Bobbing kamera effekting `main` ga qo'shildi! 👏 Endi qorong'i laboratoriyani o'rganish uchun **haqiqiy 3D Fonar (`THREE.SpotLight`)** qo'shasan — `F` tugmasini bosganda fonar yonib-o'chadi!

## 📋 Vazifa

**Branch:** `feature/3d-flashlight`

> ⚠️ **Muhim:** Faqat `src/world/scene.js` va `tasks.md` ni o'zgartir!

Avval yangi branchga o't:
```bash
git fetch origin
git checkout feature/3d-flashlight
```

---

## 🤖 AI Agent uchun tayyor instruksiya (Prompt)

```text
AGENTS.md va team/sarvar.md ni o'qi.
Biz feature/3d-flashlight branchida ishlayapmiz.
Faqat src/world/scene.js va tasks.md ni o'zgartir.

Vazifa (src/world/scene.js da):
1. Fonar (THREE.SpotLight) yarat va kameraga biriktir:
   - let flashlight = null;
   - let isFlashlightOn = true;
   - init3DScene() ichida camera yaratilgandan keyin:
     - flashlight = new THREE.SpotLight(0xe0f2fe, 4.5, 18, Math.PI / 6, 0.45, 1.2);
     - flashlight.position.set(0, 0, 0);
     - flashlight.target.position.set(0, 0, -1);
     - camera.add(flashlight);
     - camera.add(flashlight.target);
     - (Eslatma: camera allaqachon scene ga controls.object orqali qo'shilgan!)
2. Keydown hodisasida "KeyF" bosilganda (va !event.repeat):
   - isFlashlightOn = !isFlashlightOn;
   - flashlight.visible = isFlashlightOn;
   - Agar options.onToggleFlashlight funksiyasi berilgan bo'lsa, isFlashlightOn ni uzatib chaqirsin.
3. tasks.md da Sarvarning feature/3d-flashlight checkboxlarini [x] qil.
4. npm run build bilan tekshir va feature/3d-flashlight branchiga commit & push qil (main ga tegma!).
```

---

## 🧪 Tekshirish
1. `npm run dev` da 3D sahnada oldingizdagi devor va stollar fonar nuri bilan yorishib turadi.
2. `F` tugmasini bosganda fonar o'chadi va qayta bosganda yonadi.
3. `npm run build` xatosiz o'tsin.
4. Commit va push:
   ```bash
   git add src/world/scene.js tasks.md
   git commit -m "feat(3d): F tugmasi bilan boshqariladigan 3D fonar (SpotLight) qo'shildi"
   git push origin feature/3d-flashlight
   ```
