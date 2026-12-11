# Ibrohim — Stage 11 Inspect UI

> Код Inspect UI birlashtirildi: `7036740 merge inspect distance and door state UI`. `npm run build` muvaffaqiyatli o'tdi. Qolgan ish — brauzerda manual QA; brauzer muhiti oldingi urinishda mavjud emas edi.

## Manual QA vazifasi

Branch: `main` dagi birlashtirilgan kod. Kodni o'zgartirish yoki commit qilish kerak bo'lsa, avval teamlead bilan kelish.

```bash
git fetch origin
git checkout main
git pull origin main
npm run dev
```

`docs/TEST_PLAN.md` bo'lim 10 dagi checklistni brauzerda tekshir:

- Interaktiv obyektga qaraganda nomi va masofa (`m`) ko'rinadi.
- Qulflangan eshikda `🔒`, kirish mumkin bo'lgan eshikda `🔓` ko'rinadi.
- Qulflangan eshik bilan interaction animatsiyani boshlamaydi; kirish ruxsatli eshik ochiladi.
- `E` bosilganda nishon qisqa pulse qiladi.
- Rad etilgan xona-obyekt interactionlari obyektni yashirmaydi; restart eshiklarni tiklaydi.
- Brauzer console'da yangi xato yo'q.

Natijalarni `docs/TEST_PLAN.md` checklistida qayd etib, xato bo'lsa teamleadga konkret alomatlari va takrorlash qadamlarini yubor. Hozircha faqat QA natijasini yubor; `main`ga bevosita commit qilma.
