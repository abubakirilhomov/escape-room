# 🎒 Abdurahmon — 3D Laboratoriya Detallari va EXIT Belgisi

> Sening `GLTFLoader` va buyumlar animatsiyasi ishing `main` ga qo'shildi (`+10 ball`)! 👏 Endi **Stage 11** da laboratoriyani haqiqiy ilmiy markazga o'xshatamiz (`src/world/props3d.js`):
> 1. **Security Room da Server Shkaflari:** Yonib turuvchi ko'k/yashil LED chiroqli 2 ta katta server shkafi (collider bilan).
> 2. **Emergency Exit tepasida yashil `EXIT` belgisi:** Chiqish eshigi tepasida yorqin yashil yoritilgan panel.
> 3. **Tuzoq uchquni bug fix:** `broken_outlet` bosilib yashirilgandan keyin `animatedSpark` qayta ko'rinib qolmasligini ta'minlash!

## 📋 Vazifa

**Branch:** `feature/3d-lab-details`

**Joriy holat:** Vazifa commitlari `origin/feature/3d-lab-details` ga push qilingan (`e876e99`); branch `main`dan 6 commit ortda va 5 commit oldinda, hali merge qilinmagan. Teamlead topshirig'i bilan eng yangi `main`ni branchga normal `git pull origin main` orqali olib kir; force push yoki history rewrite qilma. `interactions.js` dagi spark-disable hookni faqat Ibrohimning Inspect UI fixi main'ga kirgandan keyin qo'sh.

> ⚠️ **Muhim:** `src/world/props3d.js` va `tasks.md` ni o'zgartir. Sparkni obyekt yashirilganda o'chirish uchun `src/world/interactions.js` dagi hookni faqat Ibrohim Inspect UI fixini `main`ga merge qilgandan keyin alohida commitda qoʻsh.

Ishni faqat `feature/3d-lab-details` branchida olib bor. Teamlead branchni yangilashni so'radi:
```bash
git fetch origin
git checkout feature/3d-lab-details
git pull origin feature/3d-lab-details
git pull origin main  # faqat teamlead branchni yangilashni so'ragach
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
   - Panelda `EXIT` matni ko'rinadigan bo'lsin; faqat yashil bo'sh quti yetarli emas.
3. updatePropsAnimation(timeSeconds) ichida:
   - `animatedSpark.userData.disabled === true` bo'lsa sparkni `visible = true` qilmasin.
   - Ibrohimning UI fixi main'ga kirgach, `broken_outlet` meshlarini yashirish hookida spark `userData.disabled = true` bo'lishini ulab qo'y.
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
