# 🏟️ Ibrohim — 3D Masofa Ko'rsatkichi va Eshik Qulfi Indikatori

> Ushbu sprintdagi Stage 11 Inspect UI vazifasi Anisaxonga qayta taqsimlandi. Yangi vazifa berilmaguncha `feature/3d-inspect-ui` branchiga o'zgartirish kiritma.

> Sening Highlight va olingan buyumlarni yashirish ishing `main` ga qo'shildi! 🔥 Endi **Stage 11** da o'yinchiga 3D nishon (`+`) orqali yanada aniqroq ma'lumot beramiz (`src/world/interactions.js`):
> 1. **Masofa ko'rsatkichi:** Nishon biror obyektga qaraganda `[E] Access Card ni olish (1.8m)` ko'rinishida masofani ko'rsatish!
> 2. **Eshik qulfi indikatori:** Qulflangan eshiklarda `🔒`, ochiq/ochiladigan eshiklarda `🔓` belgisini ko'rsatish.
> 3. **Nishon (`#crosshair`) bosish effekti:** `E` bosilganda nishon bir lahzaga kattalashib/yorqinlashib qaytsin.

## 📋 Vazifa

**Branch:** `feature/3d-inspect-ui`

**Boshlash sharti:** Anisaxon Stage 12 eshik regressionini yakunlab, `src/world/interactions.js` o'zgarishlari teamlead tomonidan qabul qilingach. Joriy remote branch `main`dan ortda; teamlead topshirig'i bilan eng yangi `main`ga fast-forward yangilab ol, force push yoki history rewrite qilma. Agar branchni xavfsiz yangilashda konflikt chiqsa, to'xta va teamleadga xabar ber.

> ⚠️ **Muhim:** Faqat `src/world/interactions.js` va `tasks.md` ni o'zgartir!

Avval yangi branchga o't:
```bash
git fetch origin
git checkout feature/3d-inspect-ui
```

---

## 🤖 AI Agent uchun tayyor instruksiya (Prompt)

```text
AGENTS.md va team/ibrohim.md ni o'qi.
Biz feature/3d-inspect-ui branchida ishlayapmiz.
Faqat src/world/interactions.js va tasks.md ni o'zgartir.

Vazifa (src/world/interactions.js da):
1. Masofa ko'rsatkichi:
   - Raycaster hit natijasidan hit.distance ni ol (masalan hit.distance.toFixed(1)).
   - #interaction-prompt matnini "[E] " + label + " (" + distanceText + "m)" ko'rinishida chiqar.
2. Eshik qulfi indikatori:
   - Agar activeObject.userData.actionType === "door" bo'lsa:
     - Eshik ochiq yoki qulflanganligini userData.isOpen (yoki canEnterRoom callback / gameState holati) ga qarab "🔓 " yoki "🚪 " bilan ko'rsat; agar qulflangan bo'lsa "🔒 " qo'sh.
3. #crosshair pulse effekti:
   - pulseCrosshair() funksiyasini yoz: #crosshair elementiga vaqtincha scale-150 text-amber-300 classlarini qo'shib 150ms dan keyin olib tashlasin.
   - E tugmasi yoki sichqoncha bosilib obyekt bilan o'zaro ta'sir qilinganda pulseCrosshair() ni chaqir.
4. tasks.md da Ibrohimning feature/3d-inspect-ui checkboxlarini [x] qil.
5. npm run build bilan tekshir va feature/3d-inspect-ui branchiga commit & push qil (main ga tegma!).
```

---

## 🧪 Tekshirish
1. `npm run dev` da `+` nishonni stol yoki eshikka qaratsangiz, yonida masofa (`1.5m`) ko'rinadi.
2. `E` tugmasini bosganda markaziy `+` nishon qisqa miltillaydi.
3. `npm run build` xatosiz o'tsin.
4. Commit va push:
   ```bash
   git add src/world/interactions.js tasks.md
   git commit -m "feat(3d): masofa ko'rsatkichi, eshik indikatori va crosshair animatsiyasi qo'shildi"
   git push origin feature/3d-inspect-ui
   ```
