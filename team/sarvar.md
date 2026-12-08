# 💻 Sarvar — Stage 12: 3D boshqaruv va grafika playtesti

> `feature/3d-zoom-shadows` qabul qilindi va `main` ga birlashtirildi. Endi Roadmap Stage 7 doirasida yangi 3D boshqaruvlarini regressiya qilib tekshir.

## Vazifa

**Branch:** `feature/3d-controls-qa`

Faqat `src/world/scene.js` va `tasks.md` ni o'zgartir.

Branchni yarat:
```bash
git fetch origin
git checkout main
git pull origin main
git checkout -b feature/3d-controls-qa
```

Tekshir:
- WASD harakati devorlar va buyum colliderlaridan o'tib ketmasin.
- `Shift` sprint, `C` crouch, `F` fonar va `Z` zoom yoqilib/o'chsin.
- Restartdan keyin kamera boshlang'ich joyga, normal balandlikka va `defaultFov` ga qaytsin.
- Oyna o'lchami o'zgarganda render va soyalar ishlashda davom etsin.
- Muhim muammo topsang, faqat `src/world/scene.js` ichida tuzat.

## AI agent prompti

```text
AGENTS.md, docs/ROADMAP.md, docs/TEST_PLAN.md va team/sarvar.md ni o'qi.
feature/3d-controls-qa branchida Stage 12 / Roadmap Stage 7 playtestini bajar.
Faqat src/world/scene.js va tasks.md ni o'zgartir.

WASD/collider, Shift sprint, C crouch, F fonar, Z zoom, restart reseti,
resize va shadow sozlamalarini tekshir. Topilgan xatolarni tuzat, kelishilgan
task checkboxlarini yangila. npm run build bajar. So'ng branchga commit va push
qil; main ga tegma.
```

## Yakunlash

1. `npm run dev` da yuqoridagi boshqaruvlarni brauzerda tekshir.
2. `npm run build` xatosiz tugasin.
3. O'zgartirishlarni kichik commitlar bilan `feature/3d-controls-qa` branchiga push qil.
4. `main` branchiga merge qilma.
