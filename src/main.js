import "./style.css";
import { init3DScene, resetPlayerPosition } from "./world/scene.js";
import { buildLaboratoryRooms } from "./world/rooms3d.js";
import { buildLaboratoryProps, updatePropsAnimation } from "./world/props3d.js";
import { init3DInteractions, hide3DObjectById, reset3DInteractions } from "./world/interactions.js";
import { createMonster, updateMonster, resetMonster } from "./world/monster3d.js";

// ============================================
// ESCAPE ROOM: SECRET LABORATORY
// ============================================
// Stage 2 — Game State va Feedback Logic

// O'yinning asosiy boshlang'ich sozlamalari
const GAME_CONFIG = {
  initialHealth: 100,
  initialTimeSeconds: 1800,
  startingRoomId: "reception",
  mediumHealthThreshold: 50,
  lowHealthThreshold: 25,
  warningTimeSeconds: 60,
  timerTickMs: 1000,
  initialHints: 3,
  maxEventLogItems: 5
};
const BEST_TIME_KEY = "escape_room_best_time_seconds";

const DIFFICULTY_LEVELS = {
  easy: { label: "Oson (30:00)", seconds: 1800 },
  medium: { label: "O'rta (20:00)", seconds: 1200 },
  hard: { label: "Qiyin (10:00)", seconds: 600 }
};

// Buyumlar ro'yxati
const items = [
  {
    id: "access_card",
    name: "Kirish Kartasi",
    description: "1-darajali ruxsatga ega xodim kartasi.",
    roomId: "reception"
  },
  {
    id: "research_note",
    name: "Tadqiqot Qog'ozi",
    description: "Stolda qolgan qog'oz: 'Parol — yulduz turkumi nomi: ORION'.",
    roomId: "research_lab"
  },
  {
    id: "override_chip",
    name: "Boshqaruv Chipi",
    description: "Xavfsizlik tizimini o'chirish uchun maxsus chip (kod: 4827).",
    roomId: "research_lab"
  },
  {
    id: "medkit",
    name: "Medkit",
    description: "Birinchi yordam qutisi (+25 HP).",
    roomId: "research_lab"
  }
];

// 4 ta bog'langan xona ro'yxati
const rooms = [
  {
    id: "reception",
    name: "Qabulxona",
    description: "Siz jim qolgan qabulxonada uyg'ondingiz. Eshikda 1-darajali karta o'quvchi bor.",
    itemIds: ["access_card"],
    exits: [
      {
        targetRoomId: "research_lab",
        requirement: { type: "item", itemId: "access_card" }
      }
    ]
  },
  {
    id: "research_lab",
    name: "Tadqiqot Laboratoriyasi",
    description: "Ilmiy laboratoriya. Stol ustida qog'oz va kompyuter terminali turibdi.",
    itemIds: ["research_note", "override_chip", "medkit"],
    exits: [
      {
        targetRoomId: "security_room",
        requirement: { type: "puzzle", flag: "researchTerminalUnlocked" }
      }
    ]
  },
  {
    id: "security_room",
    name: "Xavfsizlik Xonasi",
    description: "Xavfsizlik xonasi. Qizil chiroq miltillayapti, konsol kod kutmoqda.",
    itemIds: [],
    exits: [
      {
        targetRoomId: "emergency_exit",
        requirement: { type: "puzzle", flag: "securityDisabled" }
      }
    ]
  },
  {
    id: "emergency_exit",
    name: "Favqulodda Chiqish",
    description: "Favqulodda chiqish eshigi! Xavfsizlik o'chirilgan bo'lsa, chiqib ketishingiz mumkin.",
    itemIds: [],
    exits: []
  }
];

const roomObjects = [
  {
    id: "reception_desk",
    roomId: "reception",
    name: "Qabul stoli",
    icon: "🗄️",
    description: "Stol ustidagi xodim kartasini tekshiring.",
    type: "item",
    itemId: "access_card"
  },
  {
    id: "wall_notice",
    roomId: "reception",
    name: "Devor e'loni",
    icon: "📋",
    description: "E'londagi muhim ko'rsatmani o'qing.",
    type: "clue",
    message: "Eslatma: Research Lab ga kirish uchun Level 1 karta kerak."
  },
  {
    id: "broken_outlet",
    roomId: "reception",
    name: "Buzilgan rozetka",
    icon: "🔌",
    description: "Uchqun chiqayotgan rozetkaga ehtiyot bo'ling!",
    type: "trap",
    damage: 10,
    message: "Rozetkadan tok urdi! -10 HP. Bu tuzoq endi zararsiz."
  },
  {
    id: "lab_journal",
    roomId: "research_lab",
    name: "Laboratoriya jurnali",
    icon: "📄",
    description: "Stoldagi tadqiqot qaydlarini toping.",
    type: "item",
    itemId: "research_note"
  },
  {
    id: "microscope_table",
    roomId: "research_lab",
    name: "Mikroskop stoli",
    icon: "🔬",
    description: "Mikroskop yonidagi xavfsizlik chipini oling.",
    type: "item",
    itemId: "override_chip"
  },
  {
    id: "medicine_cabinet",
    roomId: "research_lab",
    name: "Apteka qutisi",
    icon: "🩺",
    description: "Favqulodda yordam qutisini toping.",
    type: "item",
    itemId: "medkit"
  },
  {
    id: "hazardous_flask",
    roomId: "research_lab",
    name: "Xavfli kolba",
    icon: "🧪",
    description: "Yorlig'i shikastlangan kolbaga tegmang.",
    type: "trap",
    damage: 15,
    message: "Kolba yorilib, xavfli bug' tarqaldi! -15 HP. Xavf bartaraf etildi."
  },
  {
    id: "camera_monitor",
    roomId: "security_room",
    name: "Kamera monitori",
    icon: "📹",
    description: "Kuzatuv yozuvidagi simlar ketma-ketligini ko'ring.",
    type: "clue",
    message: "Xavfsizlik simlari tartibi: 🔵 Ko'k → 🟡 Sariq → 🔴 Qizil → 🟢 Yashil."
  }
];

// Jumboqlar ro'yxati
const puzzles = [
  {
    id: "research_terminal",
    title: "Tadqiqot Terminali",
    clue: "Tadqiqot Qog'ozini o'qing va parolni kiriting.",
    answer: "ORION",
    resultFlag: "researchTerminalUnlocked"
  },
  {
    id: "security_override",
    title: "Xavfsizlik Konsoli",
    clue: "Boshqaruv Chipidagi 4 xonali kodni kiriting.",
    answer: "4827",
    resultFlag: "securityDisabled"
  }
];

// Har bir yangi o'yin yoki qayta boshlash uchun toza holat yaratadi
function createInitialState() {
  return {
    player: {
      name: "O'yinchi",
      health: GAME_CONFIG.initialHealth,
      inventory: []
    },
    currentRoomId: GAME_CONFIG.startingRoomId,
    timeLeft: DIFFICULTY_LEVELS[currentDifficulty].seconds,
    status: "playing",
    inspectedObjectIds: [],
    progress: {
      researchTerminalUnlocked: false,
      securityDisabled: false
    }
  };
}

let currentDifficulty = "easy";
let eventLog = [];
let gameState = createInitialState();
let wrongAttempts = 0;
let timerIntervalId = null;
let audioContext = null;
let isSoundEnabled = true;
let hintsLeft = GAME_CONFIG.initialHints;

// Har bir xonaga mos cheklangan maslahatlar
const ROOM_HINTS = {
  reception: "💡 Maslahat: Stol ustidagi ko'k Access Card ni E bilan oling.",
  research_lab: "💡 Maslahat: Jurnal va Mikroskopni tekshiring, keyin Terminalga ORION parolini kiriting.",
  security_room: "💡 Maslahat: Monitor maslahatini o'qing (🔵→🟡→🔴→🟢) yoki konsolga 4827 kodini kiriting.",
  emergency_exit: "💡 Maslahat: Yashil chiqish eshigiga qarab E tugmasini bosing!"
};

// Security Room rangli simlar mini-o'yini sozlamalari
const SECURITY_SEQUENCE = ["blue", "yellow", "red", "green"];
let enteredSequence = [];

function playSound(type) {
  if (!isSoundEnabled) {
    return;
  }

  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) {
    console.warn("Bu brauzer Web Audio API ni qo'llab-quvvatlamaydi.");
    return;
  }

  try {
    if (!audioContext) {
      audioContext = new AudioContextConstructor();
    }

    if (audioContext.state === "suspended") {
      audioContext.resume().catch(function (error) {
        console.error("Ovoz kontekstini ishga tushirib bo'lmadi:", error);
      });
    }

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const startTime = audioContext.currentTime;
    let duration = 0.2;

    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(0.07, startTime + 0.02);

    if (type === "collect") {
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(520, startTime);
      oscillator.frequency.exponentialRampToValueAtTime(780, startTime + 0.12);
      duration = 0.16;
    } else if (type === "error") {
      oscillator.type = "triangle";
      oscillator.frequency.setValueAtTime(180, startTime);
    } else if (type === "damage") {
      oscillator.type = "sawtooth";
      oscillator.frequency.setValueAtTime(140, startTime);
      duration = 0.28;
    } else if (type === "win") {
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(523, startTime);
      oscillator.frequency.setValueAtTime(659, startTime + 0.12);
      oscillator.frequency.setValueAtTime(784, startTime + 0.24);
      duration = 0.48;
    } else {
      console.error("Noma'lum ovoz effekti:", type);
      oscillator.disconnect();
      gain.disconnect();
      return;
    }

    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    oscillator.start(startTime);
    oscillator.stop(startTime + duration);
  } catch (error) {
    console.error("Ovoz effektini ijro etib bo'lmadi:", error);
  }
}

function getRoomById(roomId) {
  return rooms.find(function (room) {
    return room.id === roomId;
  });
}

function getCurrentRoom() {
  return getRoomById(gameState.currentRoomId);
}

function getItemById(itemId) {
  return items.find(function (item) {
    return item.id === itemId;
  });
}

// Oxirgi 5 ta harakat xabarini #feedback-panel ichida ko'rsatadi
function renderEventLog() {
  const feedbackPanel = document.querySelector("#feedback-panel");
  if (!feedbackPanel) {
    return;
  }

  let logList = document.querySelector("#event-log");
  if (!logList) {
    logList = document.createElement("ul");
    logList.id = "event-log";
    logList.className = "mt-3 space-y-1 border-t border-gray-800 pt-2 text-xs";
    const controlsContainer = document.querySelector("#feedback-controls");
    if (controlsContainer) {
      feedbackPanel.insertBefore(logList, controlsContainer);
    } else {
      feedbackPanel.appendChild(logList);
    }
  }

  logList.textContent = "";
  eventLog.forEach(function (entry, index) {
    const item = document.createElement("li");
    item.textContent = "• " + entry;
    item.className = index === 0 ? "text-amber-200 font-medium" : "text-gray-500";
    logList.appendChild(item);
  });
}

// Feedback paneliga xavfsiz tarzda matn chiqaradi
function renderFeedback(message) {
  const feedbackElement = document.querySelector("#feedback-text");
  if (!feedbackElement) {
    throw new Error("Feedback panel uchun kerakli HTML elementi topilmadi.");
  }
  feedbackElement.textContent = message;

  eventLog.unshift(message);
  eventLog = eventLog.slice(0, GAME_CONFIG.maxEventLogItems);
  renderEventLog();
}

// Start ekranida qiyinchilik darajasi tugmalarini yaratadi va holatini yangilaydi
function renderDifficultySelector() {
  const startScreen = document.querySelector("#start-screen");
  const startButton = document.querySelector("#start-button");
  if (!startScreen || !startButton || !startButton.parentElement) {
    return;
  }

  let selectorContainer = document.querySelector("#difficulty-selector");
  if (!selectorContainer) {
    selectorContainer = document.createElement("div");
    selectorContainer.id = "difficulty-selector";
    selectorContainer.className = "mt-6 flex flex-wrap items-center justify-center gap-2";

    Object.keys(DIFFICULTY_LEVELS).forEach(function (difficultyKey) {
      const level = DIFFICULTY_LEVELS[difficultyKey];
      const button = document.createElement("button");
      button.type = "button";
      button.setAttribute("data-difficulty", difficultyKey);
      button.textContent = level.label;
      button.addEventListener("click", function () {
        currentDifficulty = difficultyKey;
        gameState.timeLeft = DIFFICULTY_LEVELS[currentDifficulty].seconds;
        renderStatus();
        renderDifficultySelector();
      });
      selectorContainer.appendChild(button);
    });

    startButton.parentElement.insertBefore(selectorContainer, startButton);
  }

  selectorContainer.querySelectorAll("[data-difficulty]").forEach(function (button) {
    const isSelected = button.getAttribute("data-difficulty") === currentDifficulty;
    button.setAttribute("aria-pressed", String(isSelected));
    button.className = isSelected
      ? "rounded-xl border border-cyan-300 bg-cyan-600 px-4 py-2 text-sm font-bold text-white shadow-md shadow-cyan-950/50 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300"
      : "rounded-xl border border-white/15 bg-slate-900/70 px-4 py-2 text-sm font-semibold text-slate-300 transition-colors hover:bg-slate-800 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300";
  });
}

// Feedback paneli ostidagi boshqaruv tugmalari konteynerini qaytaradi
function getFeedbackControlsContainer() {
  const feedbackPanel = document.querySelector("#feedback-panel");
  if (!feedbackPanel) {
    return null;
  }

  let controlsContainer = document.querySelector("#feedback-controls");
  if (!controlsContainer) {
    controlsContainer = document.createElement("div");
    controlsContainer.id = "feedback-controls";
    controlsContainer.className = "mt-3 flex flex-wrap gap-2";
    feedbackPanel.appendChild(controlsContainer);
  }
  return controlsContainer;
}

function toggleSound() {
  isSoundEnabled = !isSoundEnabled;
  renderSoundToggle();
  if (isSoundEnabled) {
    playSound("collect");
    renderFeedback("🔊 Ovoz yoqildi.");
  } else {
    renderFeedback("🔇 Ovoz o'chirildi.");
  }
}

function renderSoundToggle() {
  const controlsContainer = getFeedbackControlsContainer();
  if (!controlsContainer) {
    return;
  }

  let soundButton = document.querySelector("#sound-toggle-btn");
  if (!soundButton) {
    soundButton = document.createElement("button");
    soundButton.id = "sound-toggle-btn";
    soundButton.type = "button";
    soundButton.addEventListener("click", toggleSound);
    controlsContainer.appendChild(soundButton);
  }

  soundButton.textContent = isSoundEnabled ? "🔊 Ovoz: Yoqilgan" : "🔇 Ovoz: O'chirilgan";
  soundButton.className = isSoundEnabled
    ? "rounded-lg border border-cyan-500/40 bg-cyan-950/60 px-3 py-1.5 text-xs font-semibold text-cyan-200 transition-colors hover:bg-cyan-900/70 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
    : "rounded-lg border border-gray-600 bg-gray-800 px-3 py-1.5 text-xs font-semibold text-gray-300 transition-colors hover:bg-gray-700 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400";
}

function useHint() {
  if (gameState.status !== "playing") {
    return;
  }

  if (hintsLeft <= 0) {
    renderFeedback("💡 Maslahatlar tugadi.");
    renderHintButton();
    return;
  }

  hintsLeft = hintsLeft - 1;
  const hintMessage = ROOM_HINTS[gameState.currentRoomId] || "💡 Bu xona uchun maslahat topilmadi.";
  renderFeedback(hintMessage);
  renderHintButton();
  playSound("collect");
}

function renderHintButton() {
  const controlsContainer = getFeedbackControlsContainer();
  if (!controlsContainer) {
    return;
  }

  let hintButton = document.querySelector("#hint-btn");
  if (!hintButton) {
    hintButton = document.createElement("button");
    hintButton.id = "hint-btn";
    hintButton.type = "button";
    hintButton.addEventListener("click", useHint);
    controlsContainer.appendChild(hintButton);
  }

  hintButton.textContent = "💡 Maslahat (" + hintsLeft + ")";
  hintButton.disabled = hintsLeft <= 0;
  hintButton.className = hintsLeft > 0
    ? "rounded-lg border border-amber-500/40 bg-amber-950/50 px-3 py-1.5 text-xs font-semibold text-amber-200 transition-colors hover:bg-amber-900/60 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
    : "rounded-lg border border-gray-700 bg-gray-800/70 px-3 py-1.5 text-xs font-semibold text-gray-500 opacity-60 cursor-not-allowed";
}

// Sekundlarni MM:SS ko'rinishiga o'tkazadi
function formatTime(totalSeconds) {
  const safeSeconds = Math.max(0, totalSeconds);
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;
  const minText = String(minutes).padStart(2, "0");
  const secText = String(seconds).padStart(2, "0");
  return minText + ":" + secText;
}

// Yuqori status panelini (health, timer, joriy xona) yangilaydi
function renderStatus() {
  const healthValueEl = document.querySelector("#health-value");
  const healthBarEl = document.querySelector("#health-bar");
  const timerValueEl = document.querySelector("#timer-value");
  const roomNameEl = document.querySelector("#current-room-name");
  const gameHeader = document.querySelector("#game-header");

  if (healthValueEl) {
    healthValueEl.textContent = String(gameState.player.health);
  }
  if (healthBarEl) {
    healthBarEl.style.width = gameState.player.health + "%";
    healthBarEl.classList.remove("bg-green-500", "bg-amber-500", "bg-red-500");
    if (gameState.player.health > GAME_CONFIG.mediumHealthThreshold) {
      healthBarEl.classList.add("bg-green-500");
    } else if (gameState.player.health > GAME_CONFIG.lowHealthThreshold) {
      healthBarEl.classList.add("bg-amber-500");
    } else {
      healthBarEl.classList.add("bg-red-500");
    }
  }
  if (timerValueEl) {
    timerValueEl.textContent = formatTime(gameState.timeLeft);
    timerValueEl.classList.toggle("text-red-400", gameState.timeLeft <= GAME_CONFIG.warningTimeSeconds);
    timerValueEl.classList.toggle("text-amber-400", gameState.timeLeft > GAME_CONFIG.warningTimeSeconds);
  }
  if (gameHeader) {
    const isAlarmActive = gameState.status === "playing" && gameState.timeLeft <= GAME_CONFIG.warningTimeSeconds;
    gameHeader.classList.toggle("border-red-500", isAlarmActive);
    gameHeader.classList.toggle("animate-pulse", isAlarmActive);
  }
  if (roomNameEl) {
    const room = getCurrentRoom();
    if (room) {
      roomNameEl.textContent = room.name;
    }
  }
}

function renderMinimap() {
  document.querySelectorAll("[data-room]").forEach(function (roomTile) {
    const isCurrentRoom = roomTile.getAttribute("data-room") === gameState.currentRoomId;
    roomTile.classList.toggle("bg-cyan-600", isCurrentRoom);
    roomTile.classList.toggle("text-white", isCurrentRoom);
    roomTile.classList.toggle("border-cyan-300", isCurrentRoom);
    roomTile.classList.toggle("bg-gray-800", !isCurrentRoom);
    roomTile.classList.toggle("text-gray-400", !isCurrentRoom);
    roomTile.classList.toggle("border-gray-700", !isCurrentRoom);
  });
}

// Faol taymerni to'xtatadi
function stopTimer() {
  if (timerIntervalId !== null) {
    clearInterval(timerIntervalId);
    timerIntervalId = null;
  }
}

// Har soniyada orqaga sanovchi taymerni ishga tushiradi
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
  }, GAME_CONFIG.timerTickMs);
}

function triggerDamageFlash() {
  const damageFlash = document.querySelector("#damage-flash");
  if (damageFlash) {
    damageFlash.classList.remove("hidden");
    setTimeout(function () {
      damageFlash.classList.add("hidden");
    }, 280);
  }

  const sequenceSection = document.querySelector("#sequence-puzzle");
  if (sequenceSection && !sequenceSection.classList.contains("hidden")) {
    sequenceSection.classList.add("ring-2", "ring-red-500");
    setTimeout(function () {
      sequenceSection.classList.remove("ring-2", "ring-red-500");
    }, 400);
  }
}

// O'yinchi sog'lig'ini kamaytiradi va 0 ga tushsa o'yinni tugatadi
function takeDamage(amount) {
  if (gameState.status !== "playing") {
    return;
  }
  gameState.player.health = Math.max(0, gameState.player.health - amount);
  triggerDamageFlash();
  renderStatus();
  if (gameState.player.health <= 0) {
    stopTimer();
    endGame("lost");
  }
}

// O'yinchi sog'lig'ini tiklaydi (boshlang'ich qiymatdan oshmaydi)
function healPlayer(amount) {
  if (gameState.status !== "playing") {
    return;
  }
  gameState.player.health = Math.min(GAME_CONFIG.initialHealth, gameState.player.health + amount);
  renderStatus();
}

function hasItem(itemId) {
  return gameState.player.inventory.includes(itemId);
}

// Buyumni dublikatsiz ravishda inventarga qo'shadi
function collectItem(itemId) {
  if (gameState.status !== "playing") {
    return false;
  }

  const item = getItemById(itemId);
  if (!item) {
    renderFeedback("Bu buyum topilmadi.");
    return false;
  }

  const currentRoom = getCurrentRoom();
  if (!currentRoom || !currentRoom.itemIds.includes(itemId)) {
    renderFeedback("Bu buyum hozirgi xonada mavjud emas.");
    return false;
  }

  if (hasItem(itemId)) {
    renderFeedback(item.name + " allaqachon sumkangizda bor.");
    return false;
  }

  gameState.player.inventory.push(itemId);
  renderInventory();
  renderFeedback("✅ " + item.name + " olindi!");
  return true;
}

function canEnterRoom(targetRoomId) {
  const currentRoom = getCurrentRoom();
  if (!currentRoom) {
    return false;
  }

  const exit = currentRoom.exits.find(function (currentExit) {
    return currentExit.targetRoomId === targetRoomId;
  });
  if (!exit) {
    return false;
  }

  if (!exit.requirement) {
    return true;
  }

  if (exit.requirement.type === "item") {
    return hasItem(exit.requirement.itemId);
  }

  if (exit.requirement.type === "puzzle") {
    return gameState.progress[exit.requirement.flag] === true;
  }

  return false;
}

function moveToRoom(targetRoomId) {
  if (gameState.status !== "playing") {
    return;
  }

  const currentRoom = getCurrentRoom();
  if (!currentRoom) {
    playSound("error");
    renderFeedback("Joriy xona topilmadi.");
    return;
  }

  const targetRoom = getRoomById(targetRoomId);
  if (!targetRoom) {
    playSound("error");
    renderFeedback("Tanlangan xona topilmadi.");
    return;
  }

  const exit = currentRoom.exits.find(function (currentExit) {
    return currentExit.targetRoomId === targetRoomId;
  });
  if (!exit) {
    playSound("error");
    renderFeedback("Bu xonadan tanlangan yo'nalishga o'tib bo'lmaydi.");
    return;
  }

  if (!canEnterRoom(targetRoomId)) {
    playSound("error");
    if (exit.requirement && exit.requirement.type === "item") {
      const neededItem = getItemById(exit.requirement.itemId);
      const itemName = neededItem ? neededItem.name : exit.requirement.itemId;
      renderFeedback("🔒 Eshik qulflangan! Kerakli buyum: " + itemName);
      return;
    }

    if (exit.requirement && exit.requirement.type === "puzzle") {
      if (exit.requirement.flag === "researchTerminalUnlocked") {
        renderFeedback("🔒 Avval Tadqiqot Terminali jumboqini yeching.");
      } else if (exit.requirement.flag === "securityDisabled") {
        renderFeedback("🔒 Avval Xavfsizlik Xonasidagi xavfsizlik tizimini o'chiring.");
      } else {
        renderFeedback("🔒 Avval kerakli jumboqni yeching.");
      }
      return;
    }

    renderFeedback("🔒 Eshik talabi bajarilmadi.");
    return;
  }

  gameState.currentRoomId = targetRoomId;
  renderRoom();
  renderMinimap();
  renderStatus();
  renderFeedback("🚪 Siz " + targetRoom.name + " xonasiga kirdingiz.");
}

function activateExit() {
  if (gameState.status !== "playing") {
    return;
  }

  if (gameState.currentRoomId !== "emergency_exit") {
    renderFeedback("Avval Favqulodda Chiqish xonasiga o'ting.");
    return;
  }

  if (!gameState.progress.securityDisabled) {
    playSound("error");
    renderFeedback("🔒 Avval Xavfsizlik Xonasidagi tizimni o'chiring!");
    return;
  }

  endGame("won");
}

function inspectObject(objectId) {
  if (gameState.status !== "playing") {
    return false;
  }

  const object = roomObjects.find(function (roomObject) {
    return roomObject.id === objectId && roomObject.roomId === gameState.currentRoomId;
  });
  if (!object) {
    playSound("error");
    renderFeedback("Bu xona obyekti topilmadi.");
    return false;
  }

  if (object.type === "item") {
    if (collectItem(object.itemId)) {
      playSound("collect");
      renderRoom();
    } else {
      playSound("error");
    }
    return true;
  }

  if (object.type === "clue") {
    renderFeedback("💡 " + object.message);
    return true;
  }

  if (object.type === "trap") {
    if (gameState.inspectedObjectIds.includes(object.id)) {
      renderFeedback("✅ Bu tuzoq allaqachon zararsizlantirilgan.");
      return true;
    }

    gameState.inspectedObjectIds.push(object.id);
    playSound("damage");
    renderFeedback("⚠️ " + object.message);

    if (typeof takeDamage === "function") {
      takeDamage(object.damage);
    } else {
      gameState.player.health = Math.max(0, gameState.player.health - object.damage);
      if (gameState.player.health === 0) {
        endGame("lost");
      }
    }

    renderRoom();
    return true;
  }

  return false;
}

function createActionButton(label, onClickHandler) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "bg-gradient-to-r from-cyan-700 to-cyan-800 hover:from-cyan-600 hover:to-cyan-700 border border-cyan-200/20 text-white font-semibold py-3 px-5 rounded-xl shadow-lg shadow-cyan-950/40 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300";
  button.textContent = label;
  button.addEventListener("click", onClickHandler);
  return button;
}

function createObjectCard(object) {
  const card = document.createElement("button");
  const icon = document.createElement("span");
  const title = document.createElement("span");
  const description = document.createElement("span");

  card.type = "button";
  card.className = "group flex min-h-36 w-full flex-col items-start gap-3 rounded-2xl border p-4 text-left shadow-lg transition duration-200 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300 sm:flex-1";

  if (object.type === "trap") {
    card.classList.add("border-rose-300/25", "bg-rose-950/35", "hover:border-rose-300/50", "hover:shadow-rose-950/40");
  } else if (object.type === "clue") {
    card.classList.add("border-amber-200/25", "bg-amber-950/25", "hover:border-amber-200/50", "hover:shadow-amber-950/30");
  } else {
    card.classList.add("border-cyan-200/20", "bg-slate-950/65", "hover:border-cyan-200/50", "hover:shadow-cyan-950/50");
  }

  icon.className = "text-3xl transition-transform duration-200 group-hover:scale-110";
  icon.textContent = object.icon;
  title.className = "font-bold text-slate-100";
  title.textContent = object.name;
  description.className = "text-sm leading-5 text-slate-300";
  description.textContent = object.description;

  card.appendChild(icon);
  card.appendChild(title);
  card.appendChild(description);
  card.addEventListener("click", function () {
    inspectObject(object.id);
  });

  return card;
}

function renderRoom() {
  const room = getCurrentRoom();
  if (!room) {
    renderFeedback("Joriy xona topilmadi.");
    return;
  }

  const roomPanelElement = document.querySelector("#room-panel");
  const titleElement = document.querySelector("#room-title");
  const descriptionElement = document.querySelector("#room-description");
  const actionsElement = document.querySelector("#room-actions");

  if (!roomPanelElement || !titleElement || !descriptionElement || !actionsElement) {
    console.error("Xona paneli uchun kerakli HTML elementlari topilmadi.");
    return;
  }

  roomPanelElement.classList.remove("bg-gray-900", "rounded-lg", "border-gray-700");
  roomPanelElement.classList.add("rounded-2xl", "border-cyan-200/20", "bg-slate-900/70", "shadow-2xl", "shadow-cyan-950/50", "backdrop-blur-md");
  titleElement.classList.remove("text-lg", "text-cyan-300", "mb-2");
  titleElement.classList.add("text-2xl", "text-cyan-100", "mb-3");
  descriptionElement.classList.remove("text-gray-300", "mb-4");
  descriptionElement.classList.add("text-slate-200", "leading-7", "mb-6");
  actionsElement.classList.remove("gap-2");
  actionsElement.classList.add("gap-3");

  titleElement.textContent = room.name;
  descriptionElement.textContent = room.description;
  actionsElement.textContent = "";

  roomObjects.forEach(function (object) {
    if (object.roomId !== room.id) {
      return;
    }

    if (object.type === "item" && hasItem(object.itemId)) {
      return;
    }

    if (object.type === "trap" && gameState.inspectedObjectIds.includes(object.id)) {
      return;
    }

    actionsElement.appendChild(createObjectCard(object));
  });

  room.exits.forEach(function (exit) {
    const targetRoom = getRoomById(exit.targetRoomId);
    if (!targetRoom) {
      console.error("Chiqish uchun xona topilmadi:", exit.targetRoomId);
      return;
    }

    const moveButton = createActionButton("🚪 " + targetRoom.name + " ga o'tish", function () {
      moveToRoom(exit.targetRoomId);
    });
    actionsElement.appendChild(moveButton);
  });

  if (room.id === "emergency_exit") {
    const exitButton = createActionButton("🏁 Laboratoriyadan chiqish", activateExit);
    actionsElement.appendChild(exitButton);
  }

  renderPuzzle();
  renderSequencePuzzle();
}

// Security Room rangli simlar mini-o'yinini yangilaydi
function renderSequencePuzzle() {
  const sectionEl = document.querySelector("#sequence-puzzle");
  const progressEl = document.querySelector("#sequence-progress");
  if (!sectionEl || !progressEl) {
    return;
  }

  const shouldShow = gameState.currentRoomId === "security_room" && !gameState.progress.securityDisabled;
  sectionEl.classList.toggle("hidden", !shouldShow);
  progressEl.textContent = "Bosildi: " + enteredSequence.length + " / " + SECURITY_SEQUENCE.length;
}

// Rangli sim tugmasi bosilganda ketma-ketlikni tekshiradi
function pressColorButton(color) {
  if (gameState.status !== "playing" || gameState.currentRoomId !== "security_room" || gameState.progress.securityDisabled) {
    return;
  }

  const expectedColor = SECURITY_SEQUENCE[enteredSequence.length];
  if (color === expectedColor) {
    enteredSequence.push(color);
    renderSequencePuzzle();

    if (enteredSequence.length === SECURITY_SEQUENCE.length) {
      gameState.progress.securityDisabled = true;
      playSound("collect");
      renderFeedback("⚡ Xavfsizlik tizimi o'chirildi! Endi Favqulodda Chiqishga o'ting!");
      renderSequencePuzzle();
      renderRoom();
    } else {
      renderFeedback("✅ To'g'ri sim! Davom eting (" + enteredSequence.length + "/" + SECURITY_SEQUENCE.length + ").");
    }
  } else {
    enteredSequence = [];
    renderSequencePuzzle();
    playSound("damage");
    takeDamage(10);
    renderFeedback("💥 Noto'g'ri sim! Elektr toki urdi (-10 HP)!");
  }
}

// PointerLock holatiga qarab boshqaruv eslatmasini ko'rsatadi yoki yashiradi
function updatePointerLockHint() {
  const hintElement = document.querySelector("#pointer-lock-hint");
  const startScreen = document.querySelector("#start-screen");
  if (!hintElement) {
    return;
  }

  const isStartHidden = !startScreen || startScreen.classList.contains("hidden");
  const shouldShow = gameState.status === "playing" && isStartHidden && !document.pointerLockElement;
  hintElement.classList.toggle("hidden", !shouldShow);
}

// Maxluq yaqinlashganda rangga bog'liq bo'lmagan matnli va masofali ogohlantirishni ko'rsatadi
function renderMonsterWarning(isVisible, distance) {
  const warningElement = document.querySelector("#monster-warning");
  const warningText = document.querySelector("#monster-warning-text");
  const warningBar = document.querySelector("#monster-warning-bar");
  if (!warningElement) {
    return;
  }

  const shouldShow = Boolean(isVisible) && gameState.status === "playing";
  warningElement.classList.toggle("hidden", !shouldShow);

  if (shouldShow && Number.isFinite(distance)) {
    const isCritical = distance <= 2.5;
    warningElement.classList.toggle("animate-pulse", isCritical);
    if (warningText) {
      warningText.textContent = isCritical
        ? "🚨 JUDA YAQIN: Maxluq " + distance.toFixed(1) + " m masofada! Qoching!"
        : "⚠️ XAVF: Maxluq " + distance.toFixed(1) + " m masofada! Yuguring!";
    }
    if (warningBar) {
      const proximityPercent = Math.round(Math.max(15, Math.min(100, ((6 - distance) / 5) * 100)));
      warningBar.style.width = proximityPercent + "%";
    }
  } else if (warningBar) {
    warningBar.style.width = "0%";
  }
}

// Jumboq oynasi ochiq yoki kiritish maydoni faol bo'lganda maxluq quvishini to'xtatib turadi
function isMonsterChasePaused() {
  if (gameState.status !== "playing") {
    return true;
  }

  const puzzleBox = document.querySelector("#puzzle-box");
  const sequencePuzzle = document.querySelector("#sequence-puzzle");
  const puzzleInput = document.querySelector("#puzzle-input");
  const isPuzzleBoxVisible = Boolean(puzzleBox && !puzzleBox.classList.contains("hidden"));
  const isSequenceVisible = Boolean(sequencePuzzle && !sequencePuzzle.classList.contains("hidden"));

  if (puzzleInput && document.activeElement === puzzleInput) {
    return true;
  }

  if ((isPuzzleBoxVisible || isSequenceVisible) && !document.pointerLockElement) {
    return true;
  }

  return false;
}

// O'yinni bir marta tugatadi va yakuniy oynani ko'rsatadi
function endGame(resultStatus) {
  if (resultStatus !== "won" && resultStatus !== "lost") {
    throw new Error("O'yin natijasi 'won' yoki 'lost' bo'lishi kerak.");
  }

  if (gameState.status !== "playing") {
    return;
  }

  if (resultStatus === "won") {
    playSound("win");
  }
  stopTimer();

  // O'yinchi Restart tugmasini bosa olishi uchun sichqoncha qulfini bo'shatamiz
  if (document.pointerLockElement && typeof document.exitPointerLock === "function") {
    document.exitPointerLock();
  }

  const endingSection = document.querySelector("#game-ending");
  const endingTitle = document.querySelector("#ending-title");
  const endingMessage = document.querySelector("#ending-message");

  if (!endingSection || !endingTitle || !endingMessage) {
    throw new Error("O'yin yakuni uchun kerakli HTML elementlari topilmadi.");
  }

  if (resultStatus === "won") {
    endingTitle.textContent = "🏆 Tabriklaymiz!";
    const totalTimeSeconds = DIFFICULTY_LEVELS[currentDifficulty].seconds;
    const elapsedTime = Math.max(0, totalTimeSeconds - gameState.timeLeft);
    const storedBestTime = localStorage.getItem(BEST_TIME_KEY);
    const previousBestTime = storedBestTime === null || storedBestTime.trim() === "" ? null : Number(storedBestTime);
    const isNewBestTime = !Number.isInteger(previousBestTime) || previousBestTime < 0 || elapsedTime < previousBestTime;
    const bestTime = isNewBestTime ? elapsedTime : previousBestTime;
    if (isNewBestTime) {
      localStorage.setItem(BEST_TIME_KEY, String(elapsedTime));
    }
    endingMessage.textContent = "Siz laboratoriyadan " + formatTime(elapsedTime) +
      " ichida muvaffaqiyatli chiqdingiz! Eng yaxshi natija: " + formatTime(bestTime) + ".";
  } else if (gameState.player.health <= 0) {
    endingTitle.textContent = "💀 Sog'lig'ingiz tugadi!";
    endingMessage.textContent = "Afsuski, sog'lig'ingiz 0 ga tushib qoldi. Qaytadan urinib ko'ring!";
  } else {
    endingTitle.textContent = "💥 Vaqt tugadi!";
    endingMessage.textContent = "Afsuski, laboratoriya bloklanib qoldi. Qaytadan urinib ko'ring!";
  }

  gameState.status = resultStatus;
  renderMonsterWarning(false, Infinity);
  renderStatus();
  endingSection.classList.remove("hidden");
  updatePointerLockHint();
}

function restartGame() {
  const endingSection = document.querySelector("#game-ending");
  if (endingSection) {
    endingSection.classList.add("hidden");
  }
  resetPlayerPosition();
  reset3DInteractions();
  resetMonster();
  initializeGame();
  startTimer();
  updatePointerLockHint();
}

// O'yinni boshlang'ich holatda ishga tushiradi
function initializeGame() {
  stopTimer();
  renderMonsterWarning(false, Infinity);
  eventLog = [];
  gameState = createInitialState();
  wrongAttempts = 0;
  enteredSequence = [];
  hintsLeft = GAME_CONFIG.initialHints;
  renderRoom();
  renderStatus();
  renderMinimap();
  renderInventory();
  renderDifficultySelector();
  renderFeedback("Laboratoriya qulflandi. Chiqish yo'lini toping!");
  renderSoundToggle();
  renderHintButton();
  updatePointerLockHint();
  console.log("O'yin holati:", gameState);
}

// Listener fayl yuklanganda bir marta ulanadi
const restartButton = document.querySelector("#restart-button");
if (restartButton) {
  restartButton.addEventListener("click", restartGame);
}

document.addEventListener("pointerlockchange", updatePointerLockHint);

document.querySelectorAll(".sequence-btn").forEach(function (button) {
  button.addEventListener("click", function () {
    const color = button.getAttribute("data-color");
    if (color) {
      pressColorButton(color);
    }
  });
});

initializeGame();

function startGame() {
  const startScreen = document.querySelector("#start-screen");
  if (!startScreen) {
    return;
  }

  startScreen.classList.add("hidden");

  const crosshair = document.querySelector("#crosshair");
  if (crosshair) {
    crosshair.classList.remove("hidden");
  }

  updatePointerLockHint();

  let updateInteractions = null;
  let activeHazardZones = [];
  let activeColliders = [];
  let activeWorldCamera = null;

  init3DScene({
    onReady: function (ctx) {
      activeWorldCamera = ctx.camera;
      const wallColliders = buildLaboratoryRooms(ctx.scene);
      const propsResult = buildLaboratoryProps(ctx.scene);
      const interactableMeshes = Array.isArray(propsResult)
        ? propsResult
        : (propsResult && propsResult.interactableMeshes) || [];
      const propColliders = (propsResult && propsResult.colliders) || [];
      activeHazardZones = (propsResult && propsResult.hazardZones) || [];
      activeColliders = [
        ...(Array.isArray(wallColliders) ? wallColliders : []),
        ...propColliders
      ];

      createMonster(ctx.scene);

      updateInteractions = init3DInteractions(ctx.camera, interactableMeshes, {
        inspectObject: inspectObject,
        moveToRoom: moveToRoom,
        canEnterRoom: canEnterRoom,
        activateExit: activateExit,
        openPuzzle: renderPuzzle
      });
      if (ctx.setColliders) {
        ctx.setColliders(activeColliders);
      }
    },
    onUpdate: function (deltaSeconds) {
      updatePropsAnimation(performance.now() / 1000);
      if (typeof updateInteractions === "function") {
        updateInteractions();
      }
      if (activeWorldCamera) {
        const monsterResult = updateMonster(
          deltaSeconds,
          activeWorldCamera.position,
          activeColliders,
          {
            isPaused: isMonsterChasePaused(),
            onAttack: function () {
              if (gameState.status !== "playing") {
                return;
              }
              playSound("damage");
              renderFeedback("👹 Maxluq sizga hujum qildi! (-20 HP)");
              takeDamage(20);
            }
          }
        );
        renderMonsterWarning(monsterResult.isWarningVisible, monsterResult.distance);
      }
      if (gameState.status === "playing" && activeWorldCamera && activeHazardZones.length > 0) {
        activeHazardZones.forEach(function (zone) {
          if (gameState.inspectedObjectIds.includes(zone.objectId)) {
            return;
          }
          const dx = activeWorldCamera.position.x - zone.x;
          const dz = activeWorldCamera.position.z - zone.z;
          if (dx * dx + dz * dz <= zone.radius * zone.radius) {
            inspectObject(zone.objectId);
            hide3DObjectById(zone.objectId);
          }
        });
      }
    }
  });

  startTimer();
  renderFeedback("O'yin boshlandi! WASD bilan yuring, sichqoncha bilan qarang.");
}

const startButton = document.querySelector("#start-button");
if (startButton) {
  startButton.addEventListener("click", startGame);
}

// ============================================
// Stage 5 — Puzzle UI va Logic (Ibrohim)
// ============================================

function getPuzzleForRoom(roomId) {
  const roomPuzzleIds = {
    research_lab: "research_terminal",
    security_room: "security_override"
  };

  const puzzleId = roomPuzzleIds[roomId];
  if (!puzzleId) {
    return null;
  }

  return puzzles.find(function (puzzle) {
    return puzzle.id === puzzleId;
  });
}

function normalizeAnswer(text) {
  return text.trim().toUpperCase();
}

function renderPuzzle() {
  const puzzleBox = document.querySelector("#puzzle-box");
  const titleElement = document.querySelector("#puzzle-title");
  const clueElement = document.querySelector("#puzzle-clue");
  const inputElement = document.querySelector("#puzzle-input");

  if (!puzzleBox || !titleElement || !clueElement || !inputElement) {
    return;
  }

  const puzzle = getPuzzleForRoom(gameState.currentRoomId);
  if (!puzzle || gameState.progress[puzzle.resultFlag] === true) {
    puzzleBox.classList.add("hidden");
    return;
  }

  titleElement.textContent = "🔐 " + puzzle.title;
  clueElement.textContent = puzzle.clue;
  inputElement.value = "";
  puzzleBox.classList.remove("hidden");
}

function flashRoomPanel(ringColorClass) {
  const roomPanel = document.querySelector("#room-panel");
  if (!roomPanel) {
    return;
  }

  roomPanel.classList.remove("ring-red-500", "ring-green-500");
  roomPanel.classList.add("ring-2", ringColorClass);
  setTimeout(function () {
    roomPanel.classList.remove("ring-2", ringColorClass);
  }, 400);
}

function applyPuzzleShockDamage(amount) {
  flashRoomPanel("ring-red-500");

  // Agar Sarvarning takeDamage funksiyasi mavjud bo'lsa, o'shani chaqiramiz
  if (typeof takeDamage === "function") {
    takeDamage(amount);
    return;
  }

  gameState.player.health = Math.max(0, gameState.player.health - amount);
  if (gameState.player.health <= 0) {
    endGame("lost");
  }
}

function submitPuzzleAnswer(puzzleId, rawAnswer) {
  if (gameState.status !== "playing") {
    return;
  }

  const puzzle = puzzles.find(function (item) {
    return item.id === puzzleId;
  });
  if (!puzzle) {
    return;
  }

  const cleanedAnswer = normalizeAnswer(rawAnswer);
  if (cleanedAnswer === "") {
    renderFeedback("⚠️ Iltimos, avval javobni kiriting!");
    return;
  }

  if (cleanedAnswer === normalizeAnswer(puzzle.answer)) {
    gameState.progress[puzzle.resultFlag] = true;
    wrongAttempts = 0;
    flashRoomPanel("ring-green-500");
    renderFeedback("✅ To'g'ri! " + puzzle.title + " ochildi!");
    renderPuzzle();
    renderRoom();
  } else {
    wrongAttempts = wrongAttempts + 1;
    // Har 3 marta noto'g'ri urinishda elektr toki -15 HP zarar beradi
    if (wrongAttempts % 3 === 0) {
      applyPuzzleShockDamage(15);
      renderFeedback("⚡ 3 marta xato javob! Elektr toki urdi (-15 HP).");
    } else {
      renderFeedback("❌ Noto'g'ri parol. Maslahatni qayta o'qing!");
    }
  }
}

const puzzleForm = document.querySelector("#puzzle-form");
if (puzzleForm) {
  puzzleForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const puzzle = getPuzzleForRoom(gameState.currentRoomId);
    const inputElement = document.querySelector("#puzzle-input");
    if (!puzzle || !inputElement) {
      return;
    }
    submitPuzzleAnswer(puzzle.id, inputElement.value);
  });
}

function useInventoryItem(itemId) {
  if (gameState.status !== "playing") {
    return;
  }

  const item = getItemById(itemId);
  if (!item || !hasItem(itemId)) {
    renderFeedback("Bu buyum inventarda mavjud emas.");
    return;
  }

  if (itemId === "medkit") {
    if (gameState.player.health >= GAME_CONFIG.initialHealth) {
      renderFeedback("❤️ Sog'ligingiz to'liq — Medkit hozir ishlatilmaydi.");
      return;
    }

    const healthBeforeUse = gameState.player.health;
    healPlayer(25);
    const healedAmount = gameState.player.health - healthBeforeUse;
    gameState.player.inventory = gameState.player.inventory.filter(function (inventoryItemId) {
      return inventoryItemId !== itemId;
    });
    renderInventory();
    playSound("collect");
    renderFeedback("✅ Medkit ishlatildi: +" + healedAmount + " HP.");
    return;
  }

  renderFeedback("🎒 " + item.name + " — " + item.description);
}

function renderInventory() {
  const inventoryList = document.querySelector("#inventory-list");
  if (!inventoryList) {
    return;
  }

  inventoryList.textContent = "";

  if (gameState.player.inventory.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "rounded-xl border border-slate-700/70 bg-slate-950/50 px-3 py-3 text-sm text-slate-400";
    emptyItem.textContent = "Hech narsa yo'q";
    inventoryList.appendChild(emptyItem);
    return;
  }

  gameState.player.inventory.forEach(function (itemId) {
    const item = getItemById(itemId);
    if (!item) {
      return;
    }

    const inventoryItem = document.createElement("li");
    const itemButton = document.createElement("button");
    itemButton.type = "button";
    itemButton.className = "w-full rounded-xl border border-cyan-200/20 bg-slate-950/70 px-3 py-3 text-left text-sm font-semibold text-cyan-100 transition hover:border-cyan-300/50 hover:bg-cyan-950/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300";

    if (itemId === "medkit") {
      itemButton.textContent = "🩺 Medkit (+25 HP)";
    } else {
      itemButton.textContent = "🎒 " + item.name;
    }

    itemButton.addEventListener("click", function () {
      useInventoryItem(itemId);
    });
    inventoryItem.appendChild(itemButton);
    inventoryList.appendChild(inventoryItem);
  });
}

//# sourceMappingURL=main.js.map
