# 💻 Sarvar — Stage 12: to'liq o'yin oqimini regressiya qilish

> `feature/3d-controls-qa` qabul qilindi va `main` ga qo'shildi. Endi MVP yo'llarini boshidan oxirigacha `docs/TEST_PLAN.md` asosida tekshir.

## Vazifa

**Branch:** `feature/3d-end-to-end-qa`

`docs/TEST_PLAN.md` dagi manual testlarni bajar. Natijalarni test planidagi tegishli checkboxlarda qayd et. Avvalgi bosqichlar bilan bog'liq kodni o'zgartirishdan oldin teamlead bilan kelish.

Branchni yarat:
```bash
git fetch origin
git checkout main
git pull origin main
git checkout -b feature/3d-end-to-end-qa
```

## AI agent prompti

```text
AGENTS.md, docs/ROADMAP.md, docs/TEST_PLAN.md va team/sarvar.md ni o'qi.
feature/3d-end-to-end-qa branchida Roadmap Stage 7 regressiya playtestini bajar.

`docs/TEST_PLAN.md` dagi startup, inventory, navigation, puzzles, timer/endings,
accessibility va regression bo'limlarini brauzerda tekshir. Faqat o'zing kuzatgan
natijalarni belgila. Aniq nuqson topilsa, uni teamleadga yozib, kodni o'zgartirish
uchun ko'rsatma ol; mustaqil ravishda boshqa feature egalarining fayllarini
o'zgartirma. `npm run build` ni bajar, keyin test natijalarini commit va push qil.
`main` ga tegma.
```

## Yakunlash

1. `npm run dev` da test planidagi oqimlarni brauzerda ketma-ket sinab ko'r.
2. `npm run build` xatosiz tugasin.
3. Faqat o'tkazilgan testlarni checkbox bilan belgila; topilgan xatolarni alohida yoz.
4. Natijalarni `feature/3d-end-to-end-qa` branchiga commit va push qil.
5. `main` branchiga merge qilma.

---
