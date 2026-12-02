# 🌸 Anisaxon — 4 ta 3D Laboratoriya Xonasi va Eshiklar

> Sening interaktiv kartochkalaring va ovozlaring `main` ga qo'shildi! 👏 Endi **Three.js da 4 ta haqiqiy 3D laboratoriya xonasi** ni quramiz (`src/world/rooms3d.js`)!

## 📋 Vazifa

**Branch:** `feature/3d-rooms`

> ⚠️ **Muhim:** Faqat `src/world/rooms3d.js` va `tasks.md` ni o'zgartir!

Avval yangi branchga o't:
```bash
git fetch origin
git checkout feature/3d-rooms
```

---

## 🗺️ 3D Xarita Koordinatalari (Jamoa kelishuvi)

Barcha 4 ta xona `z` o'qi bo'ylab ketma-ket joylashadi (kengligi `10m`: `x = -5 .. +5`, balandligi `4m`: `y = 0 .. 4`):
1. **Reception (`reception`):** `z = 0` dan `z = 10` gacha. Eshik `z = 0` da (`x = -1..+1`).
2. **Research Lab (`research_lab`):** `z = -10` dan `z = 0` gacha. Eshik `z = -10` da.
3. **Security Room (`security_room`):** `z = -20` dan `z = -10` gacha. Eshik `z = -20` da.
4. **Emergency Exit (`emergency_exit`):** `z = -28` dan `z = -20` gacha (`x = -4..+4`). Chiqish eshigi `z = -28` da.

---

## 🤖 AI Agent uchun tayyor instruksiya (Prompt)

```text
AGENTS.md, docs/DECISIONS.md va team/anisaxon.md ni o'qi.
Biz feature/3d-rooms branchida ishlayapmiz.
Faqat src/world/rooms3d.js va tasks.md ni o'zgartir.

Vazifa (src/world/rooms3d.js da):
1. three dan * as THREE ni import qil.
2. buildLaboratoryRooms(scene) funksiyasini yoz:
   - 4 ta xonaning pol, shift, chap/o'ng/orqa devorlarini MeshStandardMaterial (ilmiy laboratoriya ranglari: to'q kulrang, cyan chiziqlar) bilan qur.
   - Har bir xonaga shiftdan PointLight qo'sh (Reception: cyan, Research Lab: oq-moviy, Security Room: qizil/amber, Emergency Exit: yashil).
   - Xonalar orasidagi devorlarda eshik teshigi (kengligi 2m, x: -1..+1) va eshik Mesh ini yarat:
     - Eshik 1 (z = 0): userData = { actionType: "door", targetRoomId: "research_lab", label: "🚪 Research Lab eshigi" }
     - Eshik 2 (z = -10): userData = { actionType: "door", targetRoomId: "security_room", label: "🚪 Security Room eshigi" }
     - Eshik 3 (z = -20): userData = { actionType: "door", targetRoomId: "emergency_exit", label: "🚪 Emergency Exit eshigi" }
     - Chiqish eshigi (z = -27.8): userData = { actionType: "exit", label: "🏁 Laboratoriyadan chiqish" }
   - Devorlar uchun THREE.Box3 colliderlar massivini yaratib qaytar (eshik ochilganda uning colliderini o'chirish uchun eshik meshiga userData.collider biriktir).
3. tasks.md da Anisaxonning feature/3d-rooms checkboxlarini [x] qil.
4. npm run build bilan tekshir va feature/3d-rooms branchiga commit & push qil (main ga tegma!).
```

---

## 🧪 Tekshirish
1. `npm run dev` da o'yinni boshla → 3D laboratoriya xonalari, devorlar, shift chiroqlari va eshiklar ko'rinishi kerak!
2. `npm run build` xatosiz o'tsin.
3. Commit va push:
   ```bash
   git add src/world/rooms3d.js tasks.md
   git commit -m "feat(3d): 4 ta 3D laboratoriya xonasi, yorug'lik va eshiklar qo'shildi"
   git push origin feature/3d-rooms
   ```
