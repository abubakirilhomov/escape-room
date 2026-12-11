# Jamoa — 3D Escape Room Sprint

## A'zolar

| Ism | Yosh | Qiziqishlari | Branch | 3D Sprint Vazifasi |
|---|---|---|---|---|
| Sarvar | 14 | IT, YouTube | `feature/3d-end-to-end-qa` | Stage 12 E2E browser QA; keyin Stage 13 Monster Chase |
| Anisaxon | 13 | Mushuklar, gullar, sayr | — | Stage 12 Atmosphere/Door QA qabul qilindi |
| Ibrohim | 15 | Futbol, PUBG | `feature/3d-inspect-ui-fix` | Stage 11 Inspect UI door-state bug fix |
| Abdurahmon | 13 | Futbol, PUBG | `feature/3d-lab-details` | Stage 11 lab details acceptance fix |
| Jahongir | 12 | Taekwondo, PUBG | `feature/difficulty-log-qa` | Stage 12 Difficulty/Event Log regression |

## Ish tartibi

### Rejalashtirilgan keyingi vazifa

Sarvarning Stage 12 E2E va Difficulty/Event Log regression testlari qabul qilingach, unga **Stage 13 Monster Chase** (`feature/monster-chase`) topshiriladi. Tafsilotlar `tasks.md` va `team/sarvar.md` da.

### Qolgan vazifalar tartibi

1. **Ibrohim:** avval `interactions.js` dagi Inspect UI door-state bugni tuzat.
2. **Abdurahmon:** props3d/EXIT ishini parallel bajar; `interactions.js` dagi spark-disable ulanishiga Ibrohim merge qilgandan keyin o't.
3. **Jahongir:** `feature/difficulty-log-qa` da Difficulty/Event Log regressionini bajar.
4. **Sarvar:** feature merge'laridan keyin E2E browser QA'ni bajar; Stage 13 monster faqat Stage 12 QA qabul qilingach.

Sarvarning Stage 13 Monster Chase vazifasi Stage 12 E2E va Jahongirning regression QA'si qabul qilingandan keyin boshlanadi.

1. `main` branch dan o'z branch ingni ol:
   ```bash
   git fetch origin
   git checkout feature/[seniki]
   ```
2. Faqat o'z vazifangdagi fayllarni o'zgartir
3. Har bir kichik o'zgarishdan keyin commit qil
4. Tayyor bo'lganda push qil: `git push origin feature/[seniki]`
5. Teamlead tekshiradi va `main` ga merge qiladi
