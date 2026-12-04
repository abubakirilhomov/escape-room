# 🥋 Jahongir — 3D Minimap (Xarita), Trevoga va Best Time (`localStorage`)

> Sening 3D HUD va rangli simlar mini-o'yining `main` ga qo'shildi! 👏 Endi o'yinga PUBG dagi kabi **Minimap (xarita)**, **60s trevoga effekti** va **eng yaxshi vaqtni saqlash (`localStorage` — Stage 8)** ni qo'shasan!

## 📋 Vazifa

**Branch:** `feature/3d-minimap-timer`

> ⚠️ **Muhim:** `index.html` da faqat `#minimap-panel` ni `#feedback-panel` ostiga qo'sh (boshqalarning sectionlariga tegma!).

Avval yangi branchga o't:
```bash
git fetch origin
git checkout feature/3d-minimap-timer
```

---

## 🤖 AI Agent uchun tayyor instruksiya (Prompt)

```text
AGENTS.md, docs/ROADMAP.md va team/jahongir.md ni o'qi.
Biz feature/3d-minimap-timer branchida ishlayapmiz.
Faqat index.html (#minimap-panel), src/main.js va tasks.md ni o'zgartir.

Vazifa:
1. index.html dagi <aside> ichida #feedback-panel dan keyin #minimap-panel qo'sh:
   - Sarlavha: "🗺️ Xarita"
   - 4 ta xona katagi (data-room="reception", "research_lab", "security_room", "emergency_exit"): Qabulxona, Laboratoriya, Xavfsizlik, Chiqish.
2. src/main.js ga qo'sh:
   - renderMinimap(): har bir [data-room] katagini tekshirib, joriy gameState.currentRoomId ga mos kelganiga yorqin cyan fon ("bg-cyan-600 text-white border-cyan-300") bersin, qolganlariga oddiy kulrang fon.
   - moveToRoom() va initializeGame() ichida renderMinimap() chaqir.
   - renderStatus() da agar gameState.timeLeft <= 60 va status === "playing" bo'lsa, #game-header ga "border-red-500 animate-pulse" klassini qo'shsin, aks holda olib tashlasin.
   - Best Time (localStorage):
     - const BEST_TIME_KEY = "escape_room_best_time_seconds";
     - G'alaba qozonganda (endGame("won")) sarflangan vaqtni hisobla (elapsed = GAME_CONFIG.initialTimeSeconds - gameState.timeLeft). Agar oldingi best time yo'q bo'lsa yoki elapsed < oldingi best bo'lsa localStorage ga saqla.
     - #ending-message da sarflangan vaqt va eng yaxshi natijani (MM:SS) ko'rsat!
3. tasks.md da Jahongirning feature/3d-minimap-timer checkboxlarini [x] qil.
4. npm run build bilan tekshir va feature/3d-minimap-timer branchiga commit & push qil (main ga tegma!).
```

---

## 🧪 Tekshirish
1. `npm run dev` da o'ng panelda 4 xonali **🗺️ Xarita** ko'rinadi va xona o'zgarganda rang o'zgaradi.
2. G'alaba ekranida sarflangan vaqt va Best Time chiqadi.
3. `npm run build` xatosiz o'tsin.
4. Commit va push:
   ```bash
   git add index.html src/main.js tasks.md
   git commit -m "feat(3d): 3D minimap, oxirgi 60s trevoga va Best Time (localStorage) qo'shildi"
   git push origin feature/3d-minimap-timer
   ```
