# 🎒 Abdurahmon — 3D Buyumlar/Mebellar va Inventory UI

> Endi sening 2 ta zo'r vazifang bor:
> 1. **3D Dunyoga buyumlar va mebellarni qo'yish** (`src/world/props3d.js` — Stol, Access Card, Buzilgan rozetka, Mikroskop, Medkit, Kolba, Terminal, Kamera monitori).
> 2. **Inventory Panelni (`#inventory-panel` + `renderInventory`)** tugatish — sumkadagi buyumlarni ko'rish va `Medkit` ni bosib `+25 HP` tiklash!

## 📋 Vazifa

**Branch:** `feature/3d-props`

> ⚠️ **Muhim:** Faqat `src/world/props3d.js`, `index.html` (faqat `#inventory-panel`), `src/main.js` (`renderInventory`/`useInventoryItem`) va `tasks.md` ni o'zgartir!

Avval yangi branchga o't:
```bash
git fetch origin
git checkout feature/3d-props
```

---

## 🤖 AI Agent uchun tayyor instruksiya (Prompt)

```text
AGENTS.md, docs/DECISIONS.md va team/abdurahmon.md ni o'qi.
Biz feature/3d-props branchida ishlayapmiz.

Vazifa:
1. src/world/props3d.js da buildLaboratoryProps(scene) funksiyasini yoz (three dan * as THREE import qil):
   Xona koordinatalariga mos 3D obyektlarni yarat va har bir interaktiv Mesh ning userData siga objectId va label ber:
   - Reception (z: 0..10):
     - Qabul stoli (x: 2.5, z: 5) + ustida yaltiroq ko'k Access Card: userData = { objectId: "reception_desk", label: "🗄️ Access Card ni olish" }
     - Devor e'loni (x: -4.8, y: 1.8, z: 4): userData = { objectId: "wall_notice", label: "📋 Devor e'lonini o'qish" }
     - Buzilgan rozetka (x: 4.8, y: 1.0, z: 2): userData = { objectId: "broken_outlet", label: "🔌 Buzilgan rozetka" }
   - Research Lab (z: -10..0):
     - Laboratoriya jurnali (x: -2.5, z: -4): userData = { objectId: "lab_journal", label: "📄 Laboratoriya jurnali" }
     - Mikroskop + Override Chip (x: 2.5, z: -5): userData = { objectId: "microscope_table", label: "🔬 Mikroskop stoli" }
     - Apteka qutisi Medkit (x: -4.6, y: 1.5, z: -7): userData = { objectId: "medicine_cabinet", label: "🩺 Medkit olish" }
     - Xavfli kolba (x: 0, z: -6): userData = { objectId: "hazardous_flask", label: "🧪 Xavfli kolba" }
     - 3D Kompyuter Terminali (x: 3.5, z: -8.5): userData = { actionType: "puzzle", label: "💻 Terminal parolini kiritish" }
   - Security Room (z: -20..-10):
     - Kamera monitori (x: -3.5, z: -14): userData = { objectId: "camera_monitor", label: "📹 Kamera monitori" }
     - Xavfsizlik konsoli (x: 3.5, z: -15): userData = { actionType: "puzzle", label: "🔐 Xavfsizlik kodini kiritish" }
   - Yaratilgan barcha interaktiv Mesh larni massivda qaytar.
2. index.html dagi #inventory-panel ichiga sarlavha ("🎒 Inventory") va <ul id="inventory-list"> qo'sh.
3. src/main.js da renderInventory() va useInventoryItem(itemId) (Medkit +25 HP, qolgan buyumlar tavsifini Log da chiqarish) ni qo'sh va collectItem() hamda initializeGame() ga ula.
4. tasks.md da Abdurahmonning checkboxlarini [x] qil.
5. npm run build bilan tekshir va feature/3d-props branchiga commit & push qil (main ga tegma!).
```

---

## 🧪 Tekshirish
1. `npm run dev` da xonalar ichida 3D stol, karta, medkit, kolba va terminallar ko'rinadi.
2. Buyum olinganda o'ng tarafdagi `#inventory-panel` da paydo bo'ladi, `Medkit` bosilganda `+25 HP` tiklanadi.
3. `npm run build` xatosiz o'tsin.
4. Commit va push:
   ```bash
   git add src/world/props3d.js index.html src/main.js tasks.md
   git commit -m "feat(3d): 3D buyumlar, mebellar va Inventory UI qo'shildi"
   git push origin feature/3d-props
   ```
