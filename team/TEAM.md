# Jamoa — 3D Escape Room Sprint

## A'zolar

| Ism | Yosh | Qiziqishlari | Branch | 3D Sprint Vazifasi |
|---|---|---|---|---|
| Sarvar | 14 | IT, YouTube | `feature/3d-end-to-end-qa` | Stage 12: E2E browser QA; keyin difficulty/log QA, so'ng Stage 13 |
| Anisaxon | 13 | Mushuklar, gullar, sayr | `feature/3d-inspect-ui-anisaxon` | Stage 11: masofa, eshik qulfi indikatori va crosshair; Stage 12 qabul qilindi |
| Ibrohim | 15 | Futbol, PUBG | — | Stage 11 Inspect UI vazifasi Anisaxonga o'tkazildi |
| Abdurahmon | 13 | Futbol, PUBG | `feature/3d-lab-details` | Stage 11: EXIT yozuvi va uchqun o'chishi acceptance'ini yakunlash |
| Jahongir | 12 | Taekwondo, PUBG | — | Difficulty/log regression vazifasi Sarvarga o'tkazildi |

## Ish tartibi

### Rejalashtirilgan keyingi vazifa

Sarvarning Stage 12 E2E va Difficulty/Event Log regression testlari qabul qilingach, unga **Stage 13 Monster Chase** (`feature/monster-chase`) topshiriladi. Tafsilotlar `tasks.md` va `team/sarvar.md` da.

### Qolgan vazifalar tartibi

1. **Anisaxon** Stage 12 atmosfera/eshik vazifasini yakunladi va qabul qilindi; endi Stage 11 Inspect UI'ni alohida branchda bajaradi.
2. **Abdurahmon** pushed lab-details vazifasidagi EXIT matni va spark disable acceptance'ini tugatadi.
3. **Sarvar** avval E2E browser QA'ni yopadi, keyin Jahongirning difficulty/log regression vazifasini oladi.
4. Ibrohim va Jahongirning shu sprintdagi vazifalari yuqoridagi tartib bo'yicha qayta taqsimlandi.

Sarvarning Stage 13 Monster Chase vazifasi Stage 12'dagi E2E va difficulty/log QA'lar qabul qilinganidan keyin boshlanadi.

1. `main` branch dan o'z branch ingni ol:
   ```bash
   git fetch origin
   git checkout feature/[seniki]
   ```
2. Faqat o'z vazifangdagi fayllarni o'zgartir
3. Har bir kichik o'zgarishdan keyin commit qil
4. Tayyor bo'lganda push qil: `git push origin feature/[seniki]`
5. Teamlead tekshiradi va `main` ga merge qiladi
