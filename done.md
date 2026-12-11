# Bajarilgan ishlar

## Stage 10 va 11 — 3D atmosfera, kamera va soyalar — 2026-12-08

- [x] **Anisaxon** (`feature/3d-atmosphere`, `f1e3bdc`) — Reception/Security Room chiroq animatsiyalari va `open3DDoor()` qo'shildi; `main` ga toza birlashdi.
- [x] `open3DDoor()` muvaffaqiyatli yo'lak eshigi interactionidan chaqiriladigan qilindi; eshik ko'tariladi, collideri esa animatsiya boshlanishida bo'shatiladi.
- [x] **Sarvar** (`feature/3d-zoom-shadows`, `dcab356`) — `Z` kamera zoomi, projection reseti va shadow map sozlamalari qo'shildi; `main` ga toza birlashdi.
- [x] **Sarvar** (`feature/3d-controls-qa`, `80766e1`) — restart paytida fonar boshlang'ich holatga qaytadi; resize paytida nol balandlik xavfsiz tekshiriladi va device pixel ratio qayta qo'llanadi; `main` ga toza birlashdi.
- [x] `npm run build` muvaffaqiyatli tugadi. Vite faqat bundle size bo'yicha 500 kB ogohlantirishini chiqardi.
- [ ] Interaktiv browser playtest — browser host mavjud bo'lmagani sababli o'tkazilmadi; Stage 12 vazifalariga kiritildi.

### Keyingi vazifalar

- [ ] **Sarvar** — `feature/3d-controls-qa`: Roadmap Stage 7 bo'yicha boshqaruv, kamera, soyalar va restart regressiyasi.
- [ ] **Sarvar** — `feature/3d-end-to-end-qa`: Roadmap Stage 7 bo'yicha to'liq o'yin oqimini `docs/TEST_PLAN.md` asosida tekshirish.
- [ ] **Anisaxon** — `feature/3d-atmosphere-qa`: chiroqlar, 3 yo'lak eshigi, collider va restart regressiyasi.

## Stage 8 — Difficulty va Event Log — 2026-12-09

- [x] **Jahongir** (`feature/difficulty-and-log`, `489308c`) — Oson/O'rta/Qiyin taymer tanlovi va so'nggi 5 ta xabar logi qo'shildi; `npm run build` muvaffaqiyatli.
- [x] `tasks.md` merge conflict'i hal qilinib, Jahongirning tugallangan vazifalari va Stage 12 topshiriqlari birga saqlandi; bonus ball berilmadi.
- [ ] Brauzer playtest bajarilmadi; regressiya testi yangi `feature/difficulty-log-qa` vazifasiga berildi.

## Stage 12 — End-to-end QA hisobot — 2026-12-09

- [x] **Sarvar** (`feature/3d-end-to-end-qa`, `94eebd9`) — brauzer va npm muhiti yo'qligini qayd etdi, mock DOM simulyatsiya qildi va 3 ta aniq nuqson topdi.
- [x] Teamlead fix — takrorlangan `sequence-puzzle` HTML bloki olib tashlandi.
- [x] Teamlead fix — restart eshikning animation frame'ini bekor qilib, mesh, `isOpen` va colliderini boshlang'ich holatiga qaytaradi.
- [x] Teamlead fix — inspection callback `false` qaytarganda 3D obyekt yashirilmaydi.
- [x] `npm run build`, HTML ID uniqueness va `git diff --check` lokal tekshiruvlari muvaffaqiyatli; browser test hali o'tkazilmadi.
- [ ] **Jahongir** — `feature/difficulty-log-qa`: qiyinlik darajasi va event log regressiya testi.

## Documentation arxitekturasi — 2026-11-23

**Maqsad:** Loyiha dokumentatsiyasini Vite + Tailwind CSS v4 stackiga moslashtirish.

### O'zgartirilgan fayllar

- [x] `AGENTS.md` — §2 "Technology stack": Vite, Tailwind CSS v4 ruxsat etildi
- [x] `docs/ARCHITECTURE.md` — Runtime flow, project structure yangilandi
- [x] `docs/PRODUCT_SPEC.md` — Technology qatoriga Tailwind CSS v4 va Vite qo'shildi
- [x] `docs/ROADMAP.md` — Stage 0 vazifalarini Vite + Tailwind setup ga o'zgartirildi
- [x] `docs/DECISIONS.md` — ADR-006 (Vite), ADR-007 (Tailwind v4), ADR-008 (libraries) qo'shildi
- [x] `README.md` — Tech stack tavsifi va quick start yangilandi
- [x] `docs/CURRICULUM_MAP.md` — Build tools va CSS frameworks mavzulari qo'shildi
- [x] `docs/UI_SPEC.md` — Tailwind utility class qoidasi qo'shildi
- [x] `docs/AI_WORKFLOW.md` — Constraint yangilandi

---

## Stage 0 — Project foundation — 2026-11-25

**Maqsad:** Vite + Tailwind CSS v4 loyiha asosini yaratish va jamoa uchun tayyorlash.

### Yaratilgan fayllar

- [x] `package.json` — Vite scripts (`dev`, `build`, `preview`)
- [x] `vite.config.js` — `@tailwindcss/vite` plugin bilan
- [x] `index.html` — Asosiy layout: header, main (room + sidebar), ending overlay
- [x] `src/style.css` — `@import "tailwindcss"`
- [x] `src/main.js` — CSS import + placeholder
- [x] `.gitignore` — node_modules, dist
- [x] `public/images/.gitkeep` — rasm papkasi
- [x] `public/sounds/.gitkeep` — ovoz papkasi

### Jamoa fayllari

- [x] `team/TEAM.md` — Jamoa ro'yxati, branch strategiya, qoidalar
- [x] `team/sarvar.md` — Header va Status Bar vazifasi
- [x] `team/ibrohim.md` — Room Panel vazifasi
- [x] `team/abdurahmon.md` — Inventory Panel vazifasi
- [x] `team/jahongir.md` — Feedback Panel va Game Ending vazifasi

### Qarorlar

- Har bir o'quvchiga alohida branch va UI section berildi
- index.html da TODO kommentlar bilan bo'limlar belgilandi
- Merge conflict lar minimal bo'lishi uchun section lar ajratilgan

---

## Stage 1 — Static game interface (jarayonda) — 2026-11-27

### Qabul qilingan ishlar

- [x] **Jahongir** (`feature/feedback-ending`) — Feedback Panel (`#feedback-panel`) va Game Ending Overlay (`#game-ending`) qo'shildi va `main` ga birlashtirildi
- [x] **Anisaxon** (`feature/start-screen`) — Start Screen (`#start-screen`) va laboratoriya SVG rasmlari (`public/images/lab-background.svg`, `lockdown-emblem.svg`) qo'shildi va `main` ga birlashtirildi
- [x] **Ibrohim** (`feature/room-panel`) — Room Panel (`#room-panel`, `#room-title`, `#room-description`, `#room-actions`) qo'shildi va `main` ga birlashtirildi

---

## Stage 2 — Player and room data (jarayonda) — 2026-11-30

### Qabul qilingan ishlar

- [x] **Jahongir** (`feature/game-state`) — `GAME_CONFIG`, `createInitialState()`, `gameState`, `renderFeedback()` va `initializeGame()` (`src/main.js`) qo'shildi va `main` ga birlashtirildi
- [x] **Anisaxon** (`feature/start-logic`) — `startGame()` funksiyasi va `#start-button` click listener (`src/main.js`) qo'shildi va `main` ga birlashtirildi
- [x] **Jahongir** (`feature/game-logic`) — `items`, `rooms`, `puzzles`, `collectItem()`, `endGame()` va `restartGame()` (`src/main.js`) qo'shildi va `main` ga birlashtirildi
- [x] **Anisaxon** (`feature/room-navigation`) — `renderRoom()`, `canEnterRoom()`, `moveToRoom()`, `activateExit()` (`src/main.js`) qo'shildi va `main` ga birlashtirildi (Stage 4 tayyor!)

---

## Stage 5 — Puzzles (jarayonda) — 2026-12-02

### Qabul qilingan ishlar

- [x] **Ibrohim** (`feature/puzzles`) — `#puzzle-box` UI, `normalizeAnswer()`, `renderPuzzle()`, `submitPuzzleAnswer()` va 3 xatoda `-15 HP` (`applyPuzzleShockDamage`) qo'shildi va `main` ga birlashtirildi
- [x] **Jahongir** (`feature/game-logic` fix) — `collectItem()` da joriy xona tekshiruvi va `endGame()` validatsiyasi qo'shildi va `main` ga birlashtirildi
- [x] **Anisaxon** (`feature/interactive-rooms`) — `medkit`, `roomObjects` (interaktiv kartochkalar, tuzoqlar), `playSound()`, `inspectObject()` (`src/main.js`) qo'shildi va `main` ga birlashtirildi

---

## Stage 6 — Timer and game endings — 2026-12-02

### Qabul qilingan ishlar

- [x] **Sarvar** (`feature/header-status`) — `#game-header` (Health bar, `30:00` countdown timer, joriy xona), `formatTime()`, `renderStatus()`, `startTimer()`, `stopTimer()`, `takeDamage()`, `healPlayer()` qo'shildi va `main` ga birlashtirildi

---

## Stage 9 — 3D Escape Room Fundament (Three.js) — 2026-12-02

### Tayyorlangan fundament

- [x] `three` kutubxonasi o'rnatildi (`package.json`, `package-lock.json`)
- [x] `index.html` — `<canvas id="game-canvas">`, `#crosshair`, `#interaction-prompt` va 3D HUD overlay qatlami
- [x] `src/world/scene.js`, `rooms3d.js`, `props3d.js`, `interactions.js` modullari yaratildi
- [x] `src/main.js` — `startGame()` ichida 3D sahna ishga tushirildi
- [x] `docs/DECISIONS.md` (ADR-009, ADR-010) va `docs/ARCHITECTURE.md` yangilandi
- [x] Barcha 5 o'quvchi uchun 3D branchlar va AI agent promptlari (`team/*.md`) tayyorlandi

### Qabul qilingan 3D ishlar

- [x] **Sarvar** (`feature/3d-engine`) — `PointerLockControls`, WASD harakatlanish va `THREE.Box3` collision (`src/world/scene.js`)
- [x] **Anisaxon** (`feature/3d-rooms`) — 4 ta bog'langan 3D laboratoriya xonasi, yorug'lik va eshiklar (`src/world/rooms3d.js`)
- [x] **Jahongir** (`feature/3d-hud-minigame`) — `#pointer-lock-hint`, `pointerlockchange` / `exitPointerLock` boshqaruvi va rangli simlar mini-o'yini
- [x] **Abdurahmon** (`feature/3d-props`) — 3D buyumlar, mebellar, tuzoqlar (`src/world/props3d.js`) va Inventory 3D HUD paneli qo'shildi va `main` ga birlashtirildi
- [x] **Sarvar** (`feature/3d-camera-fx`) — `Shift` bilan sprint va `Math.sin` head bobbing kamera effekti (`src/world/scene.js`) qo'shildi va `main` ga birlashtirildi
- [x] **Ibrohim** (`feature/3d-interactions`) — `THREE.Raycaster`, `[E]` prompt, `E` / click bilan 3D obyektlarni olish va eshik ochish (`src/world/interactions.js`) qo'shildi va `main` ga birlashtirildi
- [x] **Sarvar** (`feature/3d-flashlight`) — `THREE.SpotLight` 3D fonar va `F` tugmasi (`src/world/scene.js`) qo'shildi va `main` ga birlashtirildi
- [x] **Sarvar** (`feature/3d-footsteps`) — Web Audio `playFootstepSound()` yurish va sprint qadam ovozlari (`src/world/scene.js`) qo'shildi va `main` ga birlashtirildi
- [x] **Jahongir** (`feature/3d-minimap-timer`) — 4 xonali `#minimap-panel`, oxirgi 60s trevoga effekti va `localStorage` Best Time qo'shildi va `main` ga birlashtirildi
- [x] **Ibrohim** (`feature/3d-highlight`) — Nishon ostidagi obyektni yoritish (`setHighlight`) va olingan buyumni 3D sahnadan yashirish qo'shildi va `main` ga birlashtirildi
- [x] **Sarvar** (`feature/3d-crouch-restart`) — `C` tugmasi bilan o'tirish (Crouch) va `resetPlayerPosition()` qo'shildi va `main` ga birlashtirildi
- [x] **QA Bug Fix (4 ta):** Eshik Z-fighting tuzatildi, Haqiqiy 3D Erlenmeyer kolbasi + proximity tuzoq, `#damage-flash` qizil ekran effekti va to'liq 3D `restartGame()` reseti qo'shildi
- [x] **Jahongir** (`feature/3d-sound-and-hint`) — `#sound-toggle-btn` va cheklangan 3 ta `#hint-btn` tizimi (`src/main.js`) qo'shildi va `main` ga birlashtirildi
- [x] **Abdurahmon** (`feature/3d-gltf-models`) — `GLTFLoader` (`.glb` modellar + fallback) va `updatePropsAnimation()` (`src/world/props3d.js`) qo'shildi va `main` ga birlashtirildi
