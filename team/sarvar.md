# 💻 Sarvar — Header, Countdown Timer va Health Logikasi (Stage 1 + Stage 6)

> YouTube live stream larda tepada timer va HP/statlar turgandek — sen o'yinning **yuqori paneli (`#game-header`)** ni yaratasan va **30:00 taymer hamda Health (HP)** tizimini jonlantirasan!

## 📋 Vazifa

**Branch:** `feature/header-status`

> ⚠️ **Muhim qoidalar:**
> - `index.html` da faqat **o'zingning `<!-- ===== SARVAR: Header va Status Bar ===== -->` (`#game-header`)** qismini to'ldir!
> - `AGENTS.md` qoidalariga rioya qil (`const`/`let`, ikkitalik qo'shtirnoq `"..."`, `textContent` ishlat, inline JS yo'q).

Avval yangi branchga o't:
```bash
git fetch origin
git checkout feature/header-status
```

---

## 🤖 AI Agent uchun tayyor instruksiya (Prompt)

Agar AI agent ishlatsang, unga quyidagi xabarni ber:

```text
AGENTS.md, docs/GAME_DESIGN.md va team/sarvar.md ni o'qi.
Biz feature/header-status branchida ishlayapmiz.
Faqat index.html (faqat #game-header ichi), src/main.js va tasks.md ni o'zgartir.

Vazifa:
1. index.html dagi #game-header ichiga responsive status bar qo'sh:
   - O'yin nomi: "🔬 Secret Laboratory"
   - Health: ❤️ <span id="health-value">100</span> va progress bar (<div id="health-bar">)
   - Timer: ⏱️ <span id="timer-value">30:00</span>
   - Joriy xona nomi: 📍 <span id="current-room-name">Reception</span>
2. src/main.js ga qo'sh:
   - let timerIntervalId = null;
   - formatTime(totalSeconds): MM:SS formatida qaytaradi (masalan "29:05").
   - renderStatus(): #health-value, #health-bar (kengligi va rangi: >50 yashil, >25 sariq, <=25 qizil), #timer-value (<=60s da qizil) va #current-room-name ni yangilaydi.
   - takeDamage(amount): gameState.player.health ni kamaytiradi (0 dan tushmaydi), renderStatus() chaqiradi; agar health <= 0 bo'lsa endGame("lost") va stopTimer() chaqiradi.
   - healPlayer(amount): health ni oshiradi (100 dan oshmaydi), renderStatus() chaqiradi.
   - stopTimer(): clearInterval(timerIntervalId) va timerIntervalId = null.
   - startTimer(): avval stopTimer() chaqiradi, keyin setInterval bilan har 1 soniyada timeLeft-- qilib renderStatus() chaqiradi; 0 ga yetsa stopTimer() va endGame("lost") chaqiradi.
   - startGame() ichida startTimer() chaqir, endGame() da stopTimer() chaqir, initializeGame() ichida stopTimer() va renderStatus() chaqir.
3. tasks.md da Sarvarning Stage 1 va Stage 6 checkboxlarini [x] qil.
4. npm run build bilan tekshir va feature/header-status branchiga commit & push qil (main ga tegma!).
```

---

## ✅ 1-qism: HTML (`index.html` — faqat `#game-header` ichi)

```html
  <!-- ===== SARVAR: Header va Status Bar ===== -->
  <header id="game-header" class="bg-gray-900 border-b border-gray-700 p-4">
    <div class="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-4">
      <h1 class="text-xl font-bold text-cyan-400">🔬 Secret Laboratory</h1>
      <div class="flex flex-wrap items-center gap-5">
        <div id="current-room-label" class="text-sm text-gray-400">
          📍 <span id="current-room-name" class="text-gray-200 font-semibold">Reception</span>
        </div>
        <div id="health-display" class="flex items-center gap-2 text-sm">
          <span>❤️ <span id="health-value" class="font-mono font-bold text-green-400">100</span></span>
          <div class="w-20 h-2.5 bg-gray-800 rounded-full overflow-hidden border border-gray-700">
            <div id="health-bar" class="h-full bg-green-500 transition-all" style="width: 100%"></div>
          </div>
        </div>
        <div id="timer-display" class="text-sm">
          ⏱️ <span id="timer-value" class="font-mono font-bold text-amber-400">30:00</span>
        </div>
      </div>
    </div>
  </header>
```

---

## ✅ 2-qism: JavaScript (`src/main.js`)

```js
let timerIntervalId = null;

function formatTime(totalSeconds) {
  const safeSeconds = Math.max(0, totalSeconds);
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;
  const minText = String(minutes).padStart(2, "0");
  const secText = String(seconds).padStart(2, "0");
  return minText + ":" + secText;
}

function renderStatus() {
  const healthValueEl = document.querySelector("#health-value");
  const healthBarEl = document.querySelector("#health-bar");
  const timerValueEl = document.querySelector("#timer-value");
  const roomNameEl = document.querySelector("#current-room-name");

  if (healthValueEl) {
    healthValueEl.textContent = String(gameState.player.health);
  }
  if (healthBarEl) {
    healthBarEl.style.width = gameState.player.health + "%";
    healthBarEl.classList.remove("bg-green-500", "bg-amber-500", "bg-red-500");
    if (gameState.player.health > 50) {
      healthBarEl.classList.add("bg-green-500");
    } else if (gameState.player.health > 25) {
      healthBarEl.classList.add("bg-amber-500");
    } else {
      healthBarEl.classList.add("bg-red-500");
    }
  }
  if (timerValueEl) {
    timerValueEl.textContent = formatTime(gameState.timeLeft);
    timerValueEl.classList.toggle("text-red-400", gameState.timeLeft <= 60);
    timerValueEl.classList.toggle("text-amber-400", gameState.timeLeft > 60);
  }
  if (roomNameEl) {
    const room = getCurrentRoom();
    if (room) {
      roomNameEl.textContent = room.name;
    }
  }
}

function stopTimer() {
  if (timerIntervalId !== null) {
    clearInterval(timerIntervalId);
    timerIntervalId = null;
  }
}

function startTimer() {
  stopTimer();
  timerIntervalId = setInterval(function () {
    if (gameState.status !== "playing") {
      stopTimer();
      return;
    }
    gameState.timeLeft = gameState.timeLeft - 1;
    if (gameState.timeLeft <= 0) {
      gameState.timeLeft = 0;
      renderStatus();
      stopTimer();
      endGame("lost");
      return;
    }
    renderStatus();
  }, 1000);
}

function takeDamage(amount) {
  if (gameState.status !== "playing") {
    return;
  }
  gameState.player.health = Math.max(0, gameState.player.health - amount);
  renderStatus();
  if (gameState.player.health <= 0) {
    stopTimer();
    endGame("lost");
  }
}

function healPlayer(amount) {
  if (gameState.status !== "playing") {
    return;
  }
  gameState.player.health = Math.min(GAME_CONFIG.initialHealth, gameState.player.health + amount);
  renderStatus();
}
```
Shuningdek:
- `startGame()` ichida `startTimer();` chaqir.
- `endGame()` ichida `stopTimer();` chaqir.
- `initializeGame()` ichida `stopTimer();` va `renderStatus();` chaqir.

---

## 🧪 Tekshirish
1. `npm run dev` da Start Screen ni bos → tepada `❤️ 100`, `⏱️ 29:59`, `29:58`... sanay boshlashi kerak!
2. `npm run build` xatosiz o'tsin.
3. Commit va push qil:
   ```bash
   git add index.html src/main.js tasks.md
   git commit -m "Stage 1-6: header, health bar, countdown timer va damage/heal qo'shildi"
   git push origin feature/header-status
   ```
