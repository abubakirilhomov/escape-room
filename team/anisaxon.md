# 🌸 Anisaxon — Stage 12: xona atmosferasi va eshik playtesti

> Stage 12 atmosfera/eshik vazifasi `main`ga qabul qilindi. Yangi vazifa: Ibrohimning Stage 11 Inspect UI qismini alohida `feature/3d-inspect-ui-anisaxon` branchida bajar.

> `feature/3d-atmosphere` qabul qilindi va `main` ga birlashtirildi. Endi Roadmap Stage 7 doirasida chiroqlar va eshiklarning to'liq ishlashini regressiya qilib tekshir.

## Vazifa

**Branch:** `feature/3d-atmosphere-qa`

Faqat `src/world/rooms3d.js`, `src/world/interactions.js` va `tasks.md` ni o'zgartir.

Branchni yarat:
```bash
git fetch origin
git checkout main
git pull origin main
git checkout -b feature/3d-atmosphere-qa
```

Tekshir:
- Reception cyan chirog'i va Security Room qizil chirog'i o'yin davomida pulsatsiya qilsin.
- `E` bilan uchta yo'lak eshigi muvaffaqiyatli ochilganda eshik yuqoriga ko'tarilsin.
- Eshik ochilgach collider tozalansin va o'yinchi undan o'ta olsin.
- Qulflangan eshik muvaffaqiyatsiz bo'lsa animatsiya boshlanmasin.
- Restart va yangi o'yin chiroq animatsiyasini yoki eshik holatini buzmasin.
- Muammo topsang, faqat ko'rsatilgan fayllarda tuzat.

## AI agent prompti

```text
AGENTS.md, docs/ROADMAP.md, docs/TEST_PLAN.md va team/anisaxon.md ni o'qi.
feature/3d-atmosphere-qa branchida Stage 12 / Roadmap Stage 7 playtestini bajar.
Faqat src/world/rooms3d.js, src/world/interactions.js va tasks.md ni o'zgartir.

Reception/Security Room chiroqlarini, uchta yo'lak eshigining E interactionini,
collider va animatsiyani, qulflangan eshik holatini va restartni tekshir.
Topilgan xatolarni tuzat, task checkboxlarini yangila. npm run build bajar.
So'ng branchga commit va push qil; main ga tegma.
```

## Yakunlash

1. `npm run dev` da barcha eshiklar va chiroqlarni brauzerda tekshir.
2. `npm run build` xatosiz tugasin.
3. O'zgartirishlarni kichik commitlar bilan `feature/3d-atmosphere-qa` branchiga push qil.
4. `main` branchiga merge qilma.

---

## Keyingi vazifa — Stage 11 Inspect UI

**Branch:** `feature/3d-inspect-ui-anisaxon`

Stage 12 atmosfera/eshik vazifasi `main`ga qabul qilindi. Endi Ibrohimning tugallanmagan Inspect UI ishini ol. Faqat `src/world/interactions.js` va `tasks.md` ni o'zgartir.

- Nishonga olingan obyektgacha bo'lgan masofani metrda ko'rsat.
- Eshik ochiq/yopiq/qulflangan holatini tushunarli belgi va matn bilan ko'rsat.
- `E` orqali interaction bo'lganda `#crosshair` ga qisqa pulse effect ber.
- Access denied/inspect rejected olinsa obyektni yashirmaslik; eshik restart fixlarini saqlash.
- `npm run build` bajar; browserda access card, qulflangan/ochiq eshik, masofa va interaction holatini tekshir.

```bash
git fetch origin
git checkout main
git pull origin main
git checkout -b feature/3d-inspect-ui-anisaxon
```

AI agent prompti: `AGENTS.md`, `docs/ROADMAP.md`, `docs/ARCHITECTURE.md` va `team/anisaxon.md` ni o'qi. Yuqoridagi scope'da ishlagin, boshqa feature fayllariga tegma, natijalarni task checkboxlarida qayd et, feature branchga commit/push qil; `main`ga tegma.
