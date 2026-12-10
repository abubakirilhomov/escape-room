# 🥋 Jahongir — Stage 12: Difficulty va Event Log regressiya testi

> Ushbu sprintdagi Difficulty/Event Log regression vazifasi Sarvarga qayta taqsimlandi. Yangi vazifa berilmaguncha `feature/difficulty-log-qa` branchini yaratma.

> `feature/difficulty-and-log` `main` ga birlashtirildi. Endi yangi tanlovlar va logni brauzerda tekshir.

## Vazifa

**Branch:** `feature/difficulty-log-qa`

**Joriy holat:** Bu branch remote'da hali mavjud emas. Eng yangi `main`dan quyidagi branchni yaratib, Stage 12 manual regressiyasini bajar; boshqa kod fayllarini o'zgartirma.

Faqat `tasks.md` ni o'zgartir. Test natijalari yoki kamchiliklarni teamlead bilan kelishmasdan kodga tuzatish kiritma.

```bash
git fetch origin
git checkout main
git pull origin main
git checkout -b feature/difficulty-log-qa
```

Tekshir:
- Oson, O'rta va Qiyin tanlovlari taymerni mos ravishda 30:00, 20:00 va 10:00 dan boshlaydimi.
- O'yin davomida logda eng ko'pi bilan oxirgi 5 ta xabar ko'rinadimi.
- Restart tanlangan darajani saqlab, oldingi log yozuvlarini tozalaydimi.
- G'alaba/mag'lubiyatdan keyin log va taymer o'zgarishi to'xtaydimi.

## AI agent prompti

```text
AGENTS.md, docs/ROADMAP.md, docs/TEST_PLAN.md va team/jahongir.md ni o'qi.
feature/difficulty-log-qa branchida Stage 12 regressiya testini bajar.
Funksiyalarni brauzerda tekshir; faqat o'zing tasdiqlagan checkboxlarni tasks.md da belgilab, muammolarni qisqa qayd et.
Kodga tuzatish kiritma; topilgan xatolar bo'yicha teamlead bilan kelish.
npm run build ni bajar va natijani yoz. Commit va push qil; main ga tegma.
```

## Yakunlash

Brauzerdagi tekshiruv va `npm run build` natijasini qayd etib, `feature/difficulty-log-qa` ga commit/push qil. `main` ga merge qilma.
