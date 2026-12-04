# 🏟️ Ibrohim — 3D Obyektni Yoritish (Highlight) va Olingan Buyumni Yashirish

> Sening `Raycaster` va `E` tugmasi tiziming `main` ga qo'shildi va sen **+12 ball** bilan 42 ballga chiqding! 🔥 Endi 3D interaksiyani yanada chiroyli qilamiz (`src/world/interactions.js`):
> 1. **Obyektni yoritish (Highlight):** Nishon (`+`) biror 3D obyektga qaraganda o'sha obyekt yorqinroq yonib tursin, nishon ketganda asl holiga qaytsin!
> 2. **Olingan buyumni 3D sahnadan yashirish:** `Access Card`, `Medkit`, `Research Note`, `Override Chip` ni `E` bilan olgandan keyin 3D model ham sahnadan yo'qolsin (aks holda stol ustida qolib ketadi)!

## 📋 Vazifa

**Branch:** `feature/3d-highlight`

> ⚠️ **Muhim:** Faqat `src/world/interactions.js` va `tasks.md` ni o'zgartir!

Avval yangi branchga o't:
```bash
git fetch origin
git checkout feature/3d-highlight
```

---

## 🤖 AI Agent uchun tayyor instruksiya (Prompt)

```text
AGENTS.md va team/ibrohim.md ni o'qi.
Biz feature/3d-highlight branchida ishlayapmiz.
Faqat src/world/interactions.js va tasks.md ni o'zgartir.

Vazifa (src/world/interactions.js da):
1. Highlight tizimi:
   - let highlightedMesh = null;
   - let originalEmissiveIntensity = 0;
   - setHighlight(targetObject):
     - Agar avvalgi highlightedMesh !== targetObject bo'lsa:
       - Avvalgi meshning material.emissiveIntensity sini originalEmissiveIntensity ga qaytar.
       - Yangi targetObject da material va emissiveIntensity mavjud bo'lsa, asl qiymatni saqlab, material.emissiveIntensity = Math.max(originalEmissiveIntensity + 0.6, 0.8) qil!
   - updateInteractions() ichida activeObject o'zgarganda setHighlight(activeObject) ni chaqir (topilmasa setHighlight(null)).
2. Olingan buyumni yashirish:
   - inspectObject(objectId) chaqirilganda, agar activeObject.userData.objectId bo'lsa va u buyum yoki tuzoq bo'lsa ("wall_notice", "camera_monitor" kabi clue lar bundan mustasno — ular qoladi!):
     - "reception_desk", "lab_journal", "microscope_table", "medicine_cabinet", "broken_outlet", "hazardous_flask" bosilgandan keyin activeObject.visible = false; qilsin va setHighlight(null) chaqirsin!
3. tasks.md da Ibrohimning feature/3d-highlight checkboxlarini [x] qil.
4. npm run build bilan tekshir va feature/3d-highlight branchiga commit & push qil (main ga tegma!).
```

---

## 🧪 Tekshirish
1. `npm run dev` da `+` nishonni stol ustidagi `Access Card` ga qaratsangiz, karta yorqinlashadi!
2. `E` tugmasini bosib olganingizdan keyin `Access Card` 3D stoldan g'oyib bo'ladi va sumkaga (`Inventory`) tushadi!
3. `npm run build` xatosiz o'tsin.
4. Commit va push:
   ```bash
   git add src/world/interactions.js tasks.md
   git commit -m "feat(3d): nishon ostidagi obyektni yoritish va olingan buyumni yashirish qo'shildi"
   git push origin feature/3d-highlight
   ```
