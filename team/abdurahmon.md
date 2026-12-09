# 🎒 Abdurahmon — 3D Laboratoriya Detallari va EXIT Belgisi

> Sening `GLTFLoader` va buyumlar animatsiyasi ishing `main` ga qo'shildi (`+10 ball`)! 👏 Endi **Stage 11** da laboratoriyani haqiqiy ilmiy markazga o'xshatamiz (`src/world/props3d.js`):
> 1. **Security Room da Server Shkaflari:** Yonib turuvchi ko'k/yashil LED chiroqli 2 ta katta server shkafi (collider bilan).
> 2. **Emergency Exit tepasida yashil `EXIT` belgisi:** Chiqish eshigi tepasida yorqin yashil yoritilgan panel.
> 3. **Tuzoq uchquni bug fix:** `broken_outlet` bosilib yashirilgandan keyin `animatedSpark` qayta ko'rinib qolmasligini ta'minlash!

## 📋 Vazifa

**Branch:** `feature/3d-lab-details`

> ⚠️ **Muhim:** Faqat `src/world/props3d.js` va `tasks.md` ni o'zgartir!

Ishni faqat `feature/3d-lab-details` branchida olib bor. Oxirgi push `feature/3d-gltf-models` ga tushgan, ammo bu eski vazifa branchi; `origin/feature/3d-lab-details` esa `main` dan 10 commit ortda. Pushdan oldin teamlead ko'rsatmasi bilan aktiv branchni yangila:
```bash
git fetch origin
git checkout feature/3d-lab-details
git pull origin feature/3d-lab-details
git pull origin main
```

Konflikt chiqsa force push qilma. To'g'ri kodni saqlab, markerlarni olib tashla va teamleadga tekshirtir; keyin commit va push qil.

---

## 🤖 AI Agent uchun tayyor instruksiya (Prompt)

```text
AGENTS.md va team/abdurahmon.md ni o'qi.
Biz feature/3d-lab-details branchida ishlayapmiz.
Faqat src/world/props3d.js va tasks.md ni o'zgartir.

Vazifa (src/world/props3d.js da):
1. createServerRack(x, z) funksiyasini yarat:
   - Balandligi ~2.4m, eni 1.0m, chuqurligi 0.8m qora/kulrang metall shkaf.
   - Old tomonida 4 ta kichik yonib turuvchi ko'k/yashil LED indikatori (emissive).
   - addColliderForBox(x, 1.2, z, 1.0, 2.4, 0.8) bilan collider qo'sh.
   - Security Room da (masalan x = -3.8, z = -12.5 va x = -3.8, z = -17.5) joylashtir.
2. Emergency Exit (z = -28.. -30 atrofida) chiqish eshigi tepasida yashil yonib turuvchi EXIT belgisi panelini yarat (BoxGeometry + yashil emissive material).
3. updatePropsAnimation(timeSeconds) ichida:
   - Agar animatedSpark ishlatilgan bo'lsa (yoki uning material/userData holati disabled bo'lsa), qayta visible = true bo'lib qolmasligi uchun tekshiruv qo'sh (masalan animatedSpark.userData.disabled bo'lsa skip qilsin).
4. tasks.md da Abdurahmonning feature/3d-lab-details checkboxlarini [x] qil.
5. npm run build bilan tekshir va feature/3d-lab-details branchiga commit & push qil (main ga tegma!).
```

---

## 🧪 Tekshirish
1. `npm run dev` da Security Room ga kirganda LED chiroqli server shkaflari ko'rinadi va ulardan o'tib bo'lmaydi (collider ishlaydi).
2. Emergency Exit xonasida chiqish eshigi tepasida yashil `EXIT` paneli yonib turadi.
3. `npm run build` xatosiz o'tsin.
4. Commit va push:
   ```bash
   git add src/world/props3d.js tasks.md
   git commit -m "feat(3d): server shkaflari, EXIT belgisi va uchqun holati qo'shildi"
   git push origin feature/3d-lab-details
   ```
