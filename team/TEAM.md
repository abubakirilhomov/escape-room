# Jamoa — 3D Escape Room Sprint

## A'zolar

| Ism | Yosh | Qiziqishlari | Branch | 3D Sprint Vazifasi |
|---|---|---|---|---|
| Sarvar | 14 | IT, YouTube | `feature/3d-end-to-end-qa` | Stage 12: to'liq o'yin oqimini regressiya qilish (`docs/TEST_PLAN.md`) |
| Anisaxon | 13 | Mushuklar, gullar, sayr | `feature/3d-atmosphere-qa` | Stage 12: xona atmosferasi va eshik playtesti (`src/world/rooms3d.js`, `src/world/interactions.js`) |
| Ibrohim | 15 | Futbol, PUBG | `feature/3d-inspect-ui` | Stage 11: Nishon masofasi va eshik qulfi indikatori (`src/world/interactions.js`) |
| Abdurahmon | 13 | Futbol, PUBG | `feature/3d-lab-details` | Stage 11: Server shkaflari, ogohlantirish chiziqlari va EXIT belgisi (`src/world/props3d.js`) |
| Jahongir | 12 | Taekwondo, PUBG | `feature/difficulty-log-qa` | Stage 12: Difficulty va Event Log regressiya testi (`src/main.js`) |

## Ish tartibi

### Rejalashtirilgan keyingi vazifa

Sarvarning Stage 12 brauzer regressiya testi qabul qilingach, unga **Stage 13 Monster Chase** (`feature/monster-chase`) topshiriladi. Tafsilotlar `tasks.md` va `team/sarvar.md` da.

1. `main` branch dan o'z branch ingni ol:
   ```bash
   git fetch origin
   git checkout feature/[seniki]
   ```
2. Faqat o'z vazifangdagi fayllarni o'zgartir
3. Har bir kichik o'zgarishdan keyin commit qil
4. Tayyor bo'lganda push qil: `git push origin feature/[seniki]`
5. Teamlead tekshiradi va `main` ga merge qiladi
