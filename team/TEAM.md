# Jamoa

## A'zolar

| Ism | Yosh | Qiziqishlari | Branch | Hozirgi vazifa (Gameplay Sprint) |
|---|---|---|---|---|
| Sarvar | 14 | IT, YouTube | `feature/header-status` | Header, Health bar, `30:00` Timer, `takeDamage`/`healPlayer` |
| Abdurahmon | 13 | Futbol, PUBG | `feature/inventory-panel` | Inventory UI, buyumlarni o'qish va `Medkit` ishlatish |
| Ibrohim | 15 | Futbol, PUBG | `feature/polish-playtest` | Stage 7: Vizual feedback (`flashRoomPanel`) va playtesting (`docs/TEST_PLAN.md`) |
| Jahongir | 12 | Taekwondo, PUBG | `feature/sequence-puzzle` | Security Room: Rangli simlar mini-o'yini (`🔴 🔵 🟢 🟡`) |
| Anisaxon | 13 | Mushuklar, gullar, sayr | `feature/sound-toggle` | Stage 8: Ovozni o'chirib-yoqish tugmasi (`toggleSound`, `src/main.js`) |

## Ish tartibi

1. `main` branch dan o'z branch ingni yarat yoki mavjudiga o't:
   ```bash
   git fetch origin
   git checkout feature/[seniki]
   ```
2. Faqat o'z vazifangni bajar — boshqalarning sectioniga tegma
3. Har bir kichik o'zgarishdan keyin commit qil:
   ```bash
   git add .
   git commit -m "qisqa tavsif"
   ```
4. Tayyor bo'lganda push qil:
   ```bash
   git push origin feature/[seniki]
   ```
5. Teamlead tekshiradi va `main` ga merge qiladi

## Qoidalar

- ⛔ `main` branch ga to'g'ridan-to'g'ri yozish mumkin emas
- ✅ Faqat o'z section ingga HTML va Tailwind class lar qo'sh
- ✅ `npm run dev` da xatosiz ishlashini tekshir
- ✅ Tushunmagan narsani so'ra — yashirma
- ✅ Har bir commit da nima qilganingni yoz

## Foydali buyruqlar

```bash
npm run dev          # dev serverni ishga tushirish
git status           # o'zgarishlarni ko'rish
git log --oneline    # commit tarixini ko'rish
git diff             # nima o'zgarganini ko'rish
```
