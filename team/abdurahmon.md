# 🎒 Abdurahmon — Realistik `.glb` 3D Modellar (`GLTFLoader`) va Buyum Animatsiyasi

> ⚠️ **Tekshiruv natijasi (Qaytarildi — 2026-12-07):** `feature/3d-gltf-models` (`bc1266f`) branchida quyidagi xatolar topilgani uchun task qaytarildi. Ularni tuzatib qayta push qil!
>
> ### Tuzatilishi kerak bo'lgan xatolar:
> 1. **`src/main.js` — `Access Card` g'oyib bo'lishi (`NaN` xatosi):** Fayl oxiridagi ortiqcha `updatePropsAnimationLoop()` va `requestAnimationFrame(updatePropsAnimationLoop)` qatorlarini **o'chir**. `startGame()` ichidagi `onUpdate` da `updatePropsAnimation(performance.now() / 1000)` allaqachon chaqirilgan; `updatePropsAnimation()` ni argumentsiz chaqirish `timeSeconds` ni `undefined` qilib, `Access Card` koordinatasini `NaN` ga aylantirmoqda.
> 2. **`src/world/props3d.js` — `createMedicineCabinet()` qutisi ko'rinmay qolgan:** `createMesh` oq qutini allaqachon `scene` ga qo'shadi, lekin `cabinet.position.set(x, y, z)` + `cabinet.add(box)` qilib, `scene.add(cabinet)` qilinmagani uchun oq quti sahnadan yo'qolgan (faqat qizil xoch qolgan). Guruh (`cabinet`) ni `scene.add(cabinet)` bilan qo'shib ichidagi mesh larni lokal `(0, 0, 0)` atrofida joylashtir yoki `createMesh` ning avvalgi holatini qoldir.
> 3. **`src/world/props3d.js` — `loadOptionalModel` chaqirilmagan:** Yozilgan `loadOptionalModel(...)` funksiyasi biror joyda ishlatilmagan. Uni `desk`, `terminal`, `medkit`, `microscope` uchun chaqirib ulab qo'y (`.glb` fayl bo'lmasa fallback model qolsin).
> 4. **`tasks.md` yangilanmagan:** `feature/3d-gltf-models` bo'limidagi checkboxlarni `[x]` qil.
> 5. **Avval `main` bilan yangilanib ol:** `git pull origin main` qilib konfliktlarni hal qil (chunki `main` da `src/main.js` va `src/world/props3d.js` yangilangan), `npm run build` ni tekshir va `git push origin feature/3d-gltf-models` qil.

> Sening 3D mebellaring, rozetka, mikroskop, terminal va Inventory UI `main` ga qo'shildi! 👏 Endi o'yinni yanada realistik qilish uchun **2 ta katta yangilik** qo'shasan:
> 1. **`.glb` 3D Modellarni yuklash (`GLTFLoader`)** — `public/models/` papkasiga bepul 3D modellar (`desk.glb`, `terminal.glb`, `medkit.glb`, `microscope.glb`) yuklab sahnaga qo'yish (agar `.glb` topilmasa, hozirgi chiroyli Three.js modeli avtomatik fallback bo'lib ishlayveradi!).
> 2. **Buyumlar animatsiyasi (`updatePropsAnimation`)** — Access Card va Xavfli kolba sekin aylanib/yaltirab turadi, o'yinchi uzoqdan darhol ko'radi!

## 📋 Vazifa

**Branch:** `feature/3d-gltf-models`

> ⚠️ **Muhim:** Faqat `src/world/props3d.js`, `public/models/`, `src/main.js` (`updatePropsAnimation` chaqiruvi) va `tasks.md` ni o'zgartir!

Avval yangi branchga o't:
```bash
git fetch origin
git checkout feature/3d-gltf-models
```

---

## 🌐 Bepul 3D Modellarni Qayerdan Olish Mumkin? (CC0 — Tekin)

1. **Poly Pizza:** https://poly.pizza (masalan: *Computer*, *Desk*, *First Aid Kit*, *Microscope*, *Keycard* — `.glb` formatda yuklab ol).
2. **Kenney Assets:** https://kenney.nl/assets (3D *Sci-Fi Space Kit* yoki *Furniture Kit* — `.glb` fayllar).
3. Yuklagan fayllaringni `public/models/` papkasiga quyidagi nomlar bilan qo'y:
   - `public/models/desk.glb`
   - `public/models/terminal.glb`
   - `public/models/medkit.glb`
   - `public/models/microscope.glb`

---

## 🤖 AI Agent uchun tayyor instruksiya (Prompt)

```text
AGENTS.md, docs/DECISIONS.md va team/abdurahmon.md ni o'qi.
Biz feature/3d-gltf-models branchida ishlayapmiz.
Faqat src/world/props3d.js, src/main.js (faqat updatePropsAnimation ulash) va tasks.md ni o'zgartir.

Vazifa:
1. src/world/props3d.js da:
   - three/addons/loaders/GLTFLoader.js dan GLTFLoader ni import qil.
   - loadOptionalModel(url, position, scale, userData, onLoaded) yordamchi funksiyasini yoz:
     - GLTFLoader.load(url, ...) orqali .glb modelni yuklasin; ichidagi barcha child Mesh larga userData ni biriktirsin, interactableMeshes ga qo'shsin va fallback guruhni yashirsin!
     - Agar .glb fayl hali qo'yilmagan bo'lsa (404 / onError), xato chiqarmasdan oddiy fallback Three.js modelini qoldirsin!
   - Access Card va Xavfli kolba ga animatsiya qo'sh:
     - Export qilinadigan updatePropsAnimation(timeSeconds) funksiyasini yarat:
       - Access Card ni y o'qi bo'yicha aylantirib, biroz yuqori-pastga suzdirsin (Math.sin(timeSeconds * 2) * 0.03).
       - Buzilgan rozetkadagi qizil uchqunni miltillatsin.
2. src/main.js da startGame() ichidagi onUpdate() da updatePropsAnimation(performance.now() / 1000) ni chaqir.
3. tasks.md da Abdurahmonning feature/3d-gltf-models checkboxlarini [x] qil.
4. npm run build bilan tekshir va feature/3d-gltf-models branchiga commit & push qil (main ga tegma!).
```

---

## 🧪 Tekshirish
1. `npm run dev` da Reception dagi **Access Card** havoda sekin aylanib yaltirab turishi kerak!
2. Buzilgan rozetkadagi qizil uchqun miltillashi kerak.
3. Agar `public/models/desk.glb` (yoki boshqa `.glb`) qo'ysang, avtomatik o'sha 3D model ko'rinadi; qo'yilmasa ham Console da qizil xato chiqmasdan fallback model ishlayveradi.
4. `npm run build` xatosiz o'tsin.
5. Commit va push:
   ```bash
   git add src/world/props3d.js src/main.js public/models tasks.md
   git commit -m "feat(3d): GLTFLoader qo'llab-quvvatlashi va 3D buyum animatsiyalari qo'shildi"
   git push origin feature/3d-gltf-models
   ```
