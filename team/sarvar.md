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

## Keyingi vazifa — Stage 13 Monster Chase

**Boshlash sharti:** Stage 12 E2E browser QA va Difficulty/Event Log regression testlari ikkalasi ham teamlead tomonidan qabul qilingach.

**Branch:** `feature/monster-chase`

### Reja

Laboratoriyada player ortidan quvadigan bitta maxluq qo'sh. Kodni yangi `src/world/monster3d.js` modulida sodda funksiyalar va Three.js primitive geometry bilan yoz. Pathfinding эсвэл boshqa tashqi library qo'shma.

- Maxluq Reception'da player boshlang'ich nuqtasidan bir necha metr orqada paydo bo'lsin.
- `deltaSeconds` bilan player pozitsiyasiga qarab harakatlansin; mavjud wall/door colliderlari uni to'xtatsin. Ochiq eshikdan o'tsin.
- Tezligi `3.4 m/s` bo'lsin, shuning uchun player yugurib qochishi mumkin; bir xonada qotib qolmasligi uchun X/Z bo'yicha sodda siljish tekshiruvini qo'lla.
- `1 m` ichiga kelganda `takeDamage(20)` orqali zarar bersin; keyingi zarardan oldin `4` sekund kutish kerak.
- `6 m` ichida rangga bog'liq bo'lmagan matnli ogohlantirish ko'rsat.
- Puzzle ochiqda va o'yin tugagandan keyin quvish to'xtasin. Restart maxluqni va zarar cooldown'ini tiklasin.

### O'zgartiradigan fayllar

- `src/world/monster3d.js`
- `src/world/scene.js` — frame delta vaqtini update callback'ga uzatish
- `src/main.js` — maxluqni yaratish, o'yin logikasiga ulash va restart qilish
- `index.html` — matnli yaqinlik ogohlantirishi
- `docs/TEST_PLAN.md` — monster checklist natijalari
- `tasks.md`

### AI agent prompti

```text
AGENTS.md, docs/ROADMAP.md, docs/GAME_DESIGN.md, docs/DATA_MODEL.md,
docs/ARCHITECTURE.md, docs/TEST_PLAN.md va team/sarvar.md ni o'qi.

Stage 13 / feature/monster-chase vazifasi faqat Stage 12 E2E va Difficulty/Event Log
QA testlari qabul qilingandan keyin boshlanadi. Rejadagi monster chase'ni kichik bo'laklarda
amalga oshir: oddiy funksiya, vector harakati va mavjud colliderlar; pathfinding,
class, yangi dependency yoki qurol/combat tizimi qo'shma. O'yinchi health'ini
bevosita o'zgartirma — faqat main.js dagi takeDamage(20) ni chaqir. G'alaba,
mag'lubiyat, puzzle oynasi va restart qoidalarini saqla. Manual browser test va
npm run build qil; task checkboxlari va test natijalarini yangila. Feature
branchga commit/push qil; main'ga tegma.
```

## Stage 12 ning navbatdagi qismi — Difficulty va Event Log QA

Sarvar avval yuqoridagi E2E qo'lda browser testlarini tugatadi. Shundan so'ng Jahongirning hali boshlanmagan regression vazifasi Sarvarga o'tadi.

**Branch:** `feature/difficulty-log-qa` (`main`dan yaratiladi)

- Oson/O'rta/Qiyin taymerlari 30/20/10 daqiqadan boshlanishini tekshir.
- Event log oxirgi 5 xabar bilan cheklanishini, restartda tanlangan qiyinlik saqlanib log tozalanishini tekshir.
- Game won/lost bo'lgandan keyin timer va log to'xtashini tekshir.
- Faqat kuzatilgan natijalarni `tasks.md` va `docs/TEST_PLAN.md` da qayd et; build va browser QA qil.
- Feature branchга push қил; `main`га merge қилма.
