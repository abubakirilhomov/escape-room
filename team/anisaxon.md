# 🌸 Anisaxon — 3D Avariya Chiroqlari va Eshik Ochilish Animatsiyasi

> Sening 4 ta 3D laboratoriya xonang `main` ga qo'shildi! 👏 Endi laboratoriyani yanada tirik va qo'rqinchli/sirli qilamiz:
> 1. **Miltillovchi avariya chiroqlari** (Security Room da qizil alarm chirog'i, Reception da cyan chiroq pulsatsiyasi).
> 2. **Silliq eshik ochilish animatsiyasi** (`open3DDoor(doorMesh)` — eshik birdan g'oyib bo'lmasdan tepaga silliq ko'tarilib ochiladi!).

## 📋 Vazifa

**Branch:** `feature/3d-atmosphere`

> ⚠️ **Muhim:** Faqat `src/world/rooms3d.js` va `tasks.md` ni o'zgartir!

Avval yangi branchga o't:
```bash
git fetch origin
git checkout feature/3d-atmosphere
```

---

## 🤖 AI Agent uchun tayyor instruksiya (Prompt)

```text
AGENTS.md va team/anisaxon.md ni o'qi.
Biz feature/3d-atmosphere branchida ishlayapmiz.
Faqat src/world/rooms3d.js va tasks.md ni o'zgartir.

Vazifa (src/world/rooms3d.js da):
1. Xonalardagi shift chiroqlariga animatsiya qo'sh:
   - Export qilinadigan updateRoomsAtmosphere(timeSeconds) funksiyasini yarat:
     - Security Room qizil chirog'i intensivligini Math.sin(timeSeconds * 5) bilan miltillat (masalan 1.2 dan 3.2 gacha).
     - Reception cyan chirog'ini yengil pulsatsiya qildir.
2. Export qilinadigan open3DDoor(doorMesh) funksiyasini yarat:
   - Agar doorMesh.userData.isOpen === true bo'lsa to'xtasin.
   - doorMesh.userData.isOpen = true;
   - Agar doorMesh.userData.collider bo'lsa, uni chetga (bo'sh Box3 ga) surib qo'ysin (o'yinchi o'ta olishi uchun).
   - requestAnimationFrame yordamida doorMesh.position.y ni hozirgi holatidan +2.8 metr tepaga silliq ko'tarsin (har kadrda +0.08, yetganda to'xtasin).
3. tasks.md da Anisaxonning feature/3d-atmosphere checkboxlarini [x] qil.
4. npm run build bilan tekshir va feature/3d-atmosphere branchiga commit & push qil (main ga tegma!).
```

---

## 🧪 Tekshirish
1. `npm run dev` da `npm run build` xatosiz o'tsin.
2. `src/world/rooms3d.js` da `updateRoomsAtmosphere` va `open3DDoor` eksport qilingan bo'lsin.
3. Commit va push:
   ```bash
   git add src/world/rooms3d.js tasks.md
   git commit -m "feat(3d): avariya chiroq animatsiyasi va silliq eshik ochilishi qo'shildi"
   git push origin feature/3d-atmosphere
   ```
