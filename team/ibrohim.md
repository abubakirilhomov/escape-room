# 🏟️ Ibrohim — 3D Masofa Ko'rsatkichi va Eshik Qulfi Indikatori

> Dastlabki Inspect UI commitlaring push qilingan (`fb44a55`, `787d652`). Build o'tdi, ammo reviewda `isOpen` access indikatori va eshik animatsiya holati sifatida birga ishlatilgani uchun eshik ochilmay qolishi aniqlandi. Davomini yangi `feature/3d-inspect-ui-fix` branchida, eng yangi `main`dan bajar.

> Sening Highlight va olingan buyumlarni yashirish ishing `main` ga qo'shildi! 🔥 Endi **Stage 11** da o'yinchiga 3D nishon (`+`) orqali yanada aniqroq ma'lumot beramiz (`src/world/interactions.js`):
> 1. **Masofa ko'rsatkichi:** Nishon biror obyektga qaraganda `[E] Access Card ni olish (1.8m)` ko'rinishida masofani ko'rsatish!
> 2. **Eshik qulfi indikatori:** Qulflangan eshiklarda `🔒`, ochiq/ochiladigan eshiklarda `🔓` belgisini ko'rsatish.
> 3. **Nishon (`#crosshair`) bosish effekti:** `E` bosilganda nishon bir lahzaga kattalashib/yorqinlashib qaytsin.

## 📋 Vazifa

**Branch:** `feature/3d-inspect-ui-fix`

**Boshlash sharti:** Anisaxonning Stage 12 eshik regressioni `main`ga qabul qilindi. Eski branch `main`dan ancha ortda; eng yangi `main`dan continuation branch och.

> ⚠️ **Muhim:** Faqat `src/world/interactions.js` va `tasks.md` ni o'zgartir!

Avval yangi branchga o't:
```bash
git fetch origin
git checkout main
git pull origin main
git checkout -b feature/3d-inspect-ui-fix
```

---

## 🤖 AI Agent uchun tayyor instruksiya (Prompt)

```text
AGENTS.md va team/ibrohim.md ni o'qi.
Biz feature/3d-inspect-ui-fix branchida ishlayapmiz.
Faqat src/world/interactions.js va tasks.md ni o'zgartir.

Vazifa (src/world/interactions.js da):
1. Masofa ko'rsatkichi:
   - Raycaster hit natijasidan hit.distance ni ol (masalan hit.distance.toFixed(1)).
   - #interaction-prompt matnini "[E] " + label + " (" + distanceText + "m)" ko'rinishida chiqar.
2. Eshik qulfi indikatori:
   - Agar activeObject.userData.actionType === "door" bo'lsa:
     - Kirish ruxsatini `canEnterRoom` callback orqali aniqlab indikator ko'rsat.
     - `userData.isOpen` ni faqat eshik jismonan ochilgan animatsiya holati uchun ishlat; indikator yoki E interaction vaqtida uni o'zgartirma.
3. #crosshair pulse effekti:
   - pulseCrosshair() funksiyasini yoz: #crosshair elementiga vaqtincha scale-150 text-amber-300 classlarini qo'shib 150ms dan keyin olib tashlasin.
   - E tugmasi yoki sichqoncha bosilib obyekt bilan o'zaro ta'sir qilinganda pulseCrosshair() ni chaqir.
4. Bug va barcha Inspect UI acceptance tekshiruvlari tugagach, tegishli checkboxlarni [x] qil.
5. npm run build bilan tekshir va feature/3d-inspect-ui-fix branchiga commit & push qil (main ga tegma!).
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
   git push origin feature/3d-inspect-ui-fix
   ```
