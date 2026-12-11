# Vazifalar

## Hozirgi qolgan vazifalar — taqsimot va ketma-ketlik (2026-12-11)

| Egasi | Vazifa / branch | Hozirgi holat | Keyingi qadam |
|---|---|---|---|
| Abdurahmon | Stage 11 lab details / `feature/3d-lab-details` | Push qilingan (`e876e99`); feature main'ga kirmagan | EXIT yozuvini qo'shish; outlet yashirilganda uchqun animatsiyasini o'chirish; build va browser QA |
| Ibrohim | Stage 11 Inspect UI / `feature/3d-inspect-ui-fix` | Eski branchda 2 commit push qilingan (`787d652`); build o'tgan, door-state bug bor | Eng yangi main'dan continuation branch ochib, `isOpen` indikatorini animatsiya holatidan ajratish |
| Jahongir | Stage 12 Difficulty/Event Log QA / `feature/difficulty-log-qa` | Remote branch yo'q | Eng yangi main'dan branch yaratib, browser regression va build natijasini qayd etish |
| Sarvar | Stage 12 E2E QA / `feature/3d-end-to-end-qa` | Branch main bilan bir xil; browser checkboxlari ochiq | E2E browser QA'ni yakunlash; keyin Stage 13 Monster Chase |
| Anisaxon | Stage 12 Atmosphere/Door QA / `feature/3d-atmosphere-qa` | Qabul qilinib main'ga qo'shilgan | Hozircha qo'shimcha vazifa yo'q |

**Tartib:** Ibrohim avval `interactions.js` dagi Inspect UI va door-state bugni tuzatadi. Abdurahmon props/sign ishini parallel boshlashi mumkin, lekin `interactions.js` dagi spark-disable qismini Ibrohimning branchi qabul qilingandan keyin oladi. Jahongir Difficulty/Event Log QA'ni alohida branchda bajaradi. Sarvar integratsiyadan keyin E2E browser QA'ni yakunlaydi. Stage 13 Monster Chase Stage 12 QA qabul qilingandan keyin boshlanadi.

## Stage 0 — Project foundation ✅ TAYYOR

- [x] Vite + Tailwind CSS v4 loyiha yaratildi
- [x] `vite.config.js`, `package.json` sozlandi
- [x] `src/style.css` va `src/main.js` yaratildi
- [x] `index.html` asosiy layout bilan yaratildi
- [x] `npm run dev` ishlaydi
- [x] Jamoa fayllari tayyorlandi

## Stage 1 — Static game interface ⬅️ hozirgi bosqich

### Sarvar — Header va Status Bar (`feature/header-status`) ✅ TAYYOR
- [x] Game title qo'shish
- [x] Health display (❤️ 100, yashil)
- [x] Timer display (⏱️ 30:00, sariq)
- [x] Responsive layout (flex, justify-between)
- [x] Batafsil: `team/sarvar.md`

### Ibrohim — Room Panel (`feature/room-panel`) ✅ TAYYOR
- [x] Room title va description qo'shish
- [x] Action button lar (Tekshirish, Eshik ochish)
- [x] Panel styling (bg-gray-900, rounded, border)
- [x] Hover effect lar
- Batafsil: `team/ibrohim.md`

### Abdurahmon — Inventory Panel (`feature/inventory-panel`) ✅ TAYYOR
- [x] Inventory sarlavha va ro'yxat
- [x] Bo'sh holat ("Hech narsa yo'q")
- [x] Buyum bosib ishlatish (`Medkit +25 HP`)
- [x] Panel styling
- [x] Batafsil: `team/abdurahmon.md`

### Jahongir — Feedback Panel va Game Ending (`feature/feedback-ending`) ✅ TAYYOR
- [x] Feedback panel (Log sarlavha + xabar matni)
- [x] Game ending overlay (hidden, markazda panel)
- [x] Restart button
- [x] Overlay test va `hidden` qaytarish
- Batafsil: `team/jahongir.md`

### Anisaxon — Start Screen (`feature/start-screen`) ✅ TAYYOR
- [x] O'yin nomi (Escape Room + Secret Laboratory)
- [x] Hikoya matni (qorong'i panelda)
- [x] "O'yinni boshlash" tugmasi (sariq, katta)
- [x] Responsive dizayn (telefon va kompyuter uchun)
- [x] Laboratoriya rasmi va emblemasi (`public/images/*.svg`)
- [x] Tailwind class larga to'liq o'tkazildi, inline JS olib tashlandi
- Batafsil: `team/anisaxon.md`

---

## Stage 2 — Player and room data

### Jahongir — Game State va Feedback Logic (`feature/game-state`) ✅ TAYYOR
- [x] `GAME_CONFIG` va `createInitialState()` yaratish (`src/main.js`)
- [x] `gameState` obyektini sozlash (`player`, `currentRoomId`, `timeLeft`, `status`, `progress`)
- [x] `renderFeedback(message)` funksiyasini yozish
- [x] `initializeGame()` bilan test qilish
- Batafsil: `team/jahongir.md`

### Jahongir — O'yin ma'lumotlari, Inventory va Ending (`feature/game-logic`) ✅ TAYYOR
- [x] `items`, `rooms` (4 ta xona) va `puzzles` massivlarini yaratish (`src/main.js`)
- [x] `getRoomById()`, `getCurrentRoom()`, `getItemById()` funksiyalari
- [x] `hasItem(itemId)` va `collectItem(itemId)` funksiyalari (dublikat himoyasi bilan)
- [x] `endGame(status)` va `restartGame()` funksiyalari (`#game-ending` va `#restart-button`)
- Batafsil: `team/jahongir.md`

### Anisaxon — Start Screen JS Logic (`feature/start-logic`) ✅ TAYYOR
- [x] `startGame()` funksiyasini yozish (`#start-screen` ga `hidden` qo'shish) (`src/main.js`)
- [x] `#start-button` ga `click` event listener ulash
- [x] `renderFeedback("O'yin boshlandi! Xonani tekshiring.")` chaqirish
- Batafsil: `team/anisaxon.md`

### Anisaxon — Xonalarni ko'rsatish va Navigatsiya (`feature/room-navigation`) ✅ TAYYOR
- [x] `canEnterRoom(targetRoomId)` va `moveToRoom(targetRoomId)` funksiyalari (`src/main.js`)
- [x] `activateExit()` funksiyasi (`emergency_exit` da g'alaba)
- [x] `renderRoom()` funksiyasi (xona nomi, tavsifi, buyum va eshik tugmalari)
- [x] `initializeGame()` ichida `renderRoom()` ni chaqirish
- Batafsil va AI agent prompti: `team/anisaxon.md`

## Stage 3 — Inventory

- [x] Item yig'ish funksiyasi
- [x] Takroriy yig'ishni oldini olish
- [x] Inventory ni state dan render qilish
- [x] Bo'sh inventory holati

## Stage 4 — Room navigation ✅ TAYYOR

- [x] Eshik / xona navigatsiyasi
- [x] Eshik talablarini tekshirish
- [x] Qulflangan eshik uchun feedback
- [x] Ruxsat bo'lgandagina xona almashtirish

## Stage 5 — Puzzles

### Ibrohim — Jumboqlar UI va Logic (`feature/puzzles`) ✅ TAYYOR
- [x] `#room-panel` ichiga `#puzzle-box` (`#puzzle-form`, `#puzzle-input`) qo'shish (`index.html`)
- [x] `normalizeAnswer()`, `getPuzzleForRoom()`, `renderPuzzle()` funksiyalari (`src/main.js`)
- [x] `submitPuzzleAnswer(puzzleId, rawAnswer)` + 3 xatoda `-15 HP` jarima
- [x] Yechilgan holatni `gameState.progress` da saqlash va `#puzzle-form` submit listener
- Batafsil va AI agent prompti: `team/ibrohim.md`

### Jahongir — Rangli Simlar Mini-O'yini (`feature/sequence-puzzle`)
- [x] `#sequence-puzzle` sectioni va 4 ta rangli tugma (`index.html`)
- [x] `SECURITY_SEQUENCE`, `renderSequencePuzzle()`, `pressColorButton(color)` (`src/main.js`)
- [x] Xato bosilganda `-10 HP` jarima va boshidan boshlash
- [x] Batafsil va AI agent prompti: `team/jahongir.md`

### Anisaxon — Interaktiv Xona Obyektlari va Ovozlar (`feature/interactive-rooms`) ✅ TAYYOR
- [x] `medkit` buyumi va `roomObjects` (stol, e'lon, rozetka tuzoq, mikroskop, monitor)
- [x] `playSound(type)` (Web Audio API: collect, error, damage, win)
- [x] `inspectObject(objectId)` va `renderRoom()` ni interaktiv kartochkalarga o'tkazish
- Batafsil va AI agent prompti: `team/anisaxon.md`

## Stage 6 — Timer and game endings

### Sarvar — Header, Countdown Timer va Health (`feature/header-status`) ✅ TAYYOR
- [x] `#game-header` ichida title, health bar, timer va joriy xona (`index.html`)
- [x] `formatTime()`, `renderStatus()`, `startTimer()`, `stopTimer()` (`src/main.js`)
- [x] `takeDamage(amount)` va `healPlayer(amount)` (HP <= 0 da mag'lubiyat)
- [x] Batafsil: `team/sarvar.md`

## Stage 7 — Polish and playtesting

### Ibrohim — Vizual feedback, O'zbekcha lokalizatsiya va Playtesting (`feature/polish-playtest`)
- [x] O'yinni to'liq o'zbekcha qilish (ekrandagi barcha inglizcha so'zlar, ID larsiz)
- [x] Vizual feedback yaxshilash (`flashRoomPanel` — zarar va muvaffaqiyat effekti)
- [x] Barcha yo'llarni test qilish (`docs/TEST_PLAN.md`)
- [x] Topilgan bug larni tuzatish
- [ ] Batafsil va AI agent prompti: `team/ibrohim.md`

## Stage 8 — Optional extensions

### Anisaxon — Sound Toggle (`feature/sound-toggle`)
- [ ] `isSoundEnabled`, `toggleSound()`, `renderSoundToggle()` (`src/main.js`)
- [ ] `playSound()` ni `isSoundEnabled` ga bog'lash
- [ ] Batafsil va AI agent prompti: `team/anisaxon.md`

- [ ] `localStorage` bilan best time
- [ ] Qo'shimcha xonalar

---

## Stage 9 — 3D Escape Room Sprint (Three.js) ⬅️ hozirgi bosqich

### Fundament ✅ TAYYOR
- [x] `three` kutubxonasi o'rnatildi (`package.json`)
- [x] `index.html` ga `<canvas id="game-canvas">`, `#crosshair` va 3D HUD overlay qo'shildi
- [x] `src/world/` (`scene.js`, `rooms3d.js`, `props3d.js`, `interactions.js`) yaratildi
- [x] `docs/DECISIONS.md` (ADR-009, ADR-010) va `docs/ARCHITECTURE.md` yangilandi

### Sarvar — 3D Engine (`feature/3d-engine`) ✅ TAYYOR
- [x] `PointerLockControls` va WASD harakatlanish (`src/world/scene.js`)
- [x] Devor colliderlari (`THREE.Box3`) bilan to'qnashuvni tekshirish
- [x] Batafsil va AI agent prompti: `team/sarvar.md`

### Anisaxon — 4 ta 3D Laboratoriya Xonasi (`feature/3d-rooms`) ✅ TAYYOR
- [x] 4 ta xona (pol, shift, devorlar, shift chiroqlari) (`src/world/rooms3d.js`)
- [x] 3 ta eshik va Chiqish eshigi (`userData.actionType`) + colliderlar
- Batafsil va AI agent prompti: `team/anisaxon.md`

### Ibrohim — 3D Raycaster va E Tugmasi (`feature/3d-interactions`) ✅ TAYYOR
- [x] `THREE.Raycaster` bilan markaziy `+` nishon tekshiruvi (`src/world/interactions.js`)
- [x] `#interaction-prompt` (`[E] ...`) va `E` / click bilan `inspectObject` / `moveToRoom` / `openPuzzle`
- Batafsil: `team/ibrohim.md`

### Abdurahmon — 3D Buyumlar va Inventory UI (`feature/3d-props`) ✅ TAYYOR
- [x] 3D buyumlar, mebellar, tuzoqlar va terminallar (`src/world/props3d.js`)
- [x] `#inventory-panel`, `renderInventory()` va `useInventoryItem()` (`Medkit +25 HP`)
- Batafsil: `team/abdurahmon.md`

### Jahongir — 3D HUD va Rangli Simlar Mini-O'yini (`feature/3d-hud-minigame`) ✅ TAYYOR
- [x] `#pointer-lock-hint` va `pointerlockchange` / `exitPointerLock` boshqaruvi
- [x] `#sequence-puzzle` (4 ta rangli tugma `🔵→🟡→🔴→🟢`, xatoda `-10 HP`)
- Batafsil: `team/jahongir.md`

---

## Stage 10 — 3D Atmosfera, Harakat va Minimap (Keyingi sprint)

### Sarvar — 3D Kamera Tebranishi va Sprint (`feature/3d-camera-fx`) ✅ TAYYOR
- [x] `Shift` tugmasi bilan sprint (tezroq yugurish) (`src/world/scene.js`)
- [x] Yurishda kamera tebranishi (head bobbing `Math.sin`)
- [x] Batafsil va AI agent prompti: `team/sarvar.md`

### Anisaxon — 3D Avariya Chiroqlari va Eshik Animatsiyasi (`feature/3d-atmosphere`) ✅ TAYYOR
- [x] `updateRoomsAtmosphere()` — miltillovchi avariya chiroqlari (`src/world/rooms3d.js`)
- [x] `open3DDoor()` — silliq eshik ochilish animatsiyasi
- [x] `open3DDoor()` muvaffaqiyatli eshik interactioniga ulandi (`src/world/interactions.js`)
- [x] Batafsil va AI agent prompti: `team/anisaxon.md`

### Jahongir — 3D Minimap, Trevoga va Best Time (`feature/3d-minimap-timer`) ✅ TAYYOR
- [x] `#minimap-panel` (4 ta xona xaritasi) va `renderMinimap()`
- [x] Oxirgi 60 soniyada `#game-header` qizil trevoga effekti
- [x] `localStorage` da eng yaxshi vaqtni saqlash (Best Time)
- Batafsil: `team/jahongir.md`

### Abdurahmon — `.glb` 3D Modellar (`GLTFLoader`) va Animatsiya (`feature/3d-gltf-models`) ✅ TAYYOR
- [x] `GLTFLoader` bilan `public/models/*.glb` modellarni yuklash (fallback bilan) (`src/world/props3d.js`)
- [x] `updatePropsAnimation()` — Access Card aylanishi va rozetka uchquni miltillashi
- [x] Batafsil va AI agent prompti: `team/abdurahmon.md`

### Sarvar — 3D Fonar (`feature/3d-flashlight`) ✅ TAYYOR
- [x] `THREE.SpotLight` fonar yaratish va kameraga biriktirish (`src/world/scene.js`)
- [x] `F` tugmasi bilan fonarni yoqish/o'chirish
- Batafsil: `team/sarvar.md`

### Sarvar — 3D Qadam Ovozlari (`feature/3d-footsteps`) ✅ TAYYOR
- [x] Web Audio `playFootstepSound()` funksiyasi (`src/world/scene.js`)
- [x] Yurish va sprintda qadam tovushini chalinadigan qilish
- [x] Batafsil va AI agent prompti: `team/sarvar.md`

### Ibrohim — 3D Highlight va Olingan Buyumni Yashirish (`feature/3d-highlight`)
- [x] Nishon ostidagi 3D obyektni yoritish (`setHighlight`) (`src/world/interactions.js`)
- [x] Buyum/tuzoq ishlatilganda 3D sahnadan yashirish (`visible = false`)
- [ ] Batafsil va AI agent prompti: `team/ibrohim.md`

### Sarvar — 3D Crouch (`C`) va Restart Pozitsiyasi (`feature/3d-crouch-restart`) ✅ TAYYOR
- [x] `C` tugmasi bilan o'tirish (`crouchHeight: 1.0`) (`src/world/scene.js`)
- [x] `resetPlayerPosition()` funksiyasi
- [x] Batafsil va AI agent prompti: `team/sarvar.md`

### Jahongir — Sound Toggle va 3 ta Hint (`feature/3d-sound-and-hint`) ✅ TAYYOR
- [x] `isSoundEnabled`, `toggleSound()`, `renderSoundToggle()` (`src/main.js`)
- [x] Cheklangan 3 ta `Hint` (`useHint()`, `renderHintButton()`)
- Batafsil: `team/jahongir.md`

---

## Stage 11 — 3D Sifat, Detallar va Qiyinchilik Darajasi (Yangi sprint)

### Sarvar — 3D Kamera Zoom (`Z`) va Soyalar (`feature/3d-zoom-shadows`) ✅ TAYYOR
- [x] `Z` tugmasi bilan silliq kamera Zoom (`fov: 75` ↔ `fov: 42`) (`src/world/scene.js`)
- [x] `renderer.shadowMap.enabled = true` va `castShadow` / `receiveShadow` sozlash
- [x] Batafsil va AI agent prompti: `team/sarvar.md`

### Ibrohim — 3D Masofa va Qulf Indikatori (`feature/3d-inspect-ui-fix`)
- [ ] `#interaction-prompt` da obyektgacha masofa (`1.8m`) va eshiklar uchun `🔒` / `🔓` belgisi (`src/world/interactions.js`)
- [ ] `E` bosilganda qisqa nishon animatsiyasi (`#crosshair`)
- [ ] Door `isOpen` holatini kirish ruxsati indikatoridan ajratish; ochiladigan eshik animatsiyasi ishlashini ta'minlash
- [ ] Batafsil va AI agent prompti: `team/ibrohim.md`

### Abdurahmon — 3D Laboratoriya Detallari va EXIT Belgisi (`feature/3d-lab-details`)
- [ ] Security Room da 3D Server shkaflari (`collider` bilan) (`src/world/props3d.js`)
- [ ] Emergency Exit tepasida yonib turuvchi yashil `EXIT` belgisi
- [ ] `broken_outlet` yashirilgandan keyin `animatedSpark` qayta ko'rinmasligini ta'minlash
- [ ] Batafsil va AI agent prompti: `team/abdurahmon.md`

### Jahongir — Qiyinchilik Darajasi (`Difficulty`) va Event Log (`feature/difficulty-and-log`) ✅ TAYYOR
- [x] Start screen da qiyinchilik tanlash (`Oson 30:00`, `O'rta 20:00`, `Qiyin 10:00`) (`src/main.js`)
- [x] `#feedback-panel` da so'nggi 5 ta harakat tarixi (`eventLog` ro'yxati)
- [x] Batafsil va AI agent prompti: `team/jahongir.md`

---

## Stage 12 — 3D Integratsion Playtest (Roadmap Stage 7 regressiya)

### Sarvar — 3D Boshqaruv va Grafika Playtest (`feature/3d-controls-qa`) ✅ TAYYOR
- [x] WASD, sprint (`Shift`), crouch (`C`), fonar (`F`), zoom (`Z`) va restartni tekshirish
- [x] Soyalar, oyna o'lchami o'zgarishi va restartdan keyingi 3D holatni tekshirish; topilgan muammolarni tuzatish (`src/world/scene.js`)
- [x] Batafsil va AI agent prompti: `team/sarvar.md`

### Sarvar — To'liq o'yin oqimini regressiya qilish (`feature/3d-end-to-end-qa`)
- [ ] Boshlashdan g'alaba va mag'lubiyatgacha bo'lgan oqimlarni `docs/TEST_PLAN.md` bo'yicha tekshirish
- [x] Item, jumboq, xona almashish va restart muammolarini qayd etish
- [x] Teamlead Sarvar topgan uchta nuqsonni tuzatdi (HTML ID, eshik restarti, rad etilgan xona obyekti)
- [ ] Batafsil va AI agent prompti: `team/sarvar.md`

### Anisaxon — Xona Atmosferasi va Eshik Playtest (`feature/3d-atmosphere-qa`)
- [x] Reception/Security Room chiroq animatsiyalarini va restartdan keyin holatini tekshirish
- [x] Ochish sharti bajarilgan uchta yo'lak eshigini raycast, collider va animatsiya bilan tekshirish; topilgan muammolarni tuzatish (`src/world/rooms3d.js`, `src/world/interactions.js`)
- [x] Batafsil va AI agent prompti: `team/anisaxon.md`

### Jahongir — Difficulty va Event Log regressiya testi (`feature/difficulty-log-qa`)
- [x] Oson/O'rta/Qiyin tanlovlarida taymer mos ravishda 30/20/10 daqiqadan boshlanishini tekshirish
- [x] Logda so'nggi 5 xabar ko'rinishini tekshirish
- [ ] Tanlov restartda saqlanishini va log restartda tozalanishini tekshirish
- [x] G'alaba/mag'lubiyatdan keyin log va taymer o'zgarishi to'xtashini tekshirish
- **QA natijasi (2026-12-11):** Brauzerda `30:00`, `20:00`, `10:00`, oxirgi 5 ta log xabari hamda victory/defeat'dan keyin holatning o'zgarmasligi tasdiqlandi; `npm run build` muvaffaqiyatli, console xatolari yo'q.
- **Topilgan muammo:** Restart tanlangan darajani saqlaydi (`easy`), ammo eski log yozuvi DOM'da qoladi (`1` ta o'rniga `0` ta bo'lishi kerak). Kod tuzatishi teamlead bilan kelishilishi kerak.
- [ ] Batafsil va AI agent prompti: `team/jahongir.md`

---

## Stage 13 — Containment Monster Chase (rejalashtirilgan optional extension)

### Sarvar — Monster chase (`feature/monster-chase`)

**Boshlash sharti:** Sarvar Stage 12 E2E browser QA va Jahongirning Difficulty/Event Log regressioni qabul qilingandan keyin.

- [ ] `src/world/monster3d.js`: Three.js primitive geometry bilan maxluq yaratish, oddiy chase update (`deltaSeconds`) va `resetMonster()`.
- [ ] Mavjud colliders yordamida devor va yopiq eshiklarda to'xtash; yo'l topish uchun pathfinding qo'shmaslik.
- [ ] `src/main.js`/`src/world/scene.js`: update callback'ga frame vaqtini uzatish; tekkanda `takeDamage(20)` ni 4 soniyalik cooldown bilan chaqirish.
- [ ] Puzzle ochiq bo'lganda yoki o'yin `won`/`lost` holatida quvishni to'xtatish; restartda maxluqni startga qaytarish.
- [ ] 6 m ichida rangga bog'liq bo'lmagan, o'qiladigan ogohlantirish ko'rsatish.
- [ ] `docs/TEST_PLAN.md` dagi monster chase tekshiruvlarini bajarish va `npm run build` ni tekshirish.
- [ ] Batafsil AI agent prompti: `team/sarvar.md`
