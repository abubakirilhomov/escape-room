# Jamoa — 3D Escape Room Sprint

## A'zolar

| Ism | Yosh | Qiziqishlari | Branch | 3D Sprint Vazifasi |
|---|---|---|---|---|
| Sarvar | 14 | IT, YouTube | `feature/3d-end-to-end-qa` | Stage 12: qolgan brauzer regression; keyin Stage 13 Monster Chase |
| Anisaxon | 13 | Mushuklar, gullar, sayr | `feature/3d-atmosphere-qa` | Stage 12: xona atmosferasi va eshik playtesti; Ibrohimdan oldin tugatadi |
| Ibrohim | 15 | Futbol, PUBG | `feature/3d-inspect-ui` | Stage 11: masofa, eshik qulfi indikatori va crosshair |
| Abdurahmon | 13 | Futbol, PUBG | `feature/3d-lab-details` | Stage 11: server shkaflari, EXIT belgisi va uchqun bug fix; pushed, review kutilmoqda |
| Jahongir | 12 | Taekwondo, PUBG | `feature/difficulty-log-qa` | Stage 12: Difficulty va Event Log regressiya testi; remote branch hali yo'q |

## Ish tartibi

### Rejalashtirilgan keyingi vazifa

Sarvarning Stage 12 brauzer regressiya testi qabul qilingach, unga **Stage 13 Monster Chase** (`feature/monster-chase`) topshiriladi. Tafsilotlar `tasks.md` va `team/sarvar.md` da.

### Qolgan vazifalar tartibi

1. **Abdurahmon:** `feature/3d-lab-details` dagi push qilingan o'zgarishlar uchun build va brauzer tekshiruvini yakunlab, teamlead review'iga tayyorla.
2. **Anisaxon:** Stage 12 chiroq/eshik regressionini yakunla. Bu `src/world/interactions.js` bilan bog'liq bo'lgani uchun Ibrohim shu qabuldan keyin boshlaydi.
3. **Ibrohim:** Stage 11 masofa/eshik indikatori/crosshair vazifasini Anisaxonning branchi qabul qilingach bajar.
4. **Jahongir:** `feature/difficulty-log-qa` ni eng yangi `main` dan yaratib, Stage 12 difficulty/event log regressionini yakunla.
5. **Sarvar:** Stage 12 brauzer end-to-end testidagi ochiq checkboxlarni yakunla; qolgan feature branchlar birlashgach to'liq regressionni takrorla.

Sarvarning Stage 13 Monster Chase vazifasi Stage 12 qabul qilingandan keyingina boshlanadi. Vazifa va branch rejalari `tasks.md` hamda tegishli `team/*.md` fayllarida.

1. `main` branch dan o'z branch ingni ol:
   ```bash
   git fetch origin
   git checkout feature/[seniki]
   ```
2. Faqat o'z vazifangdagi fayllarni o'zgartir
3. Har bir kichik o'zgarishdan keyin commit qil
4. Tayyor bo'lganda push qil: `git push origin feature/[seniki]`
5. Teamlead tekshiradi va `main` ga merge qiladi
