import "./style.css";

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
  timerTickMs: 1000
};

// Buyumlar ro'yxati
const items = [
  {
    id: "access_card",
    name: "Access Card",
    description: "LEVEL 1 yozuvli xodim kartasi.",
    roomId: "reception"
  },
  {
    id: "research_note",
    name: "Research Note",
    description: "Stolda qolgan qog'oz: 'Parol — yulduz turkumi nomi: ORION'.",
    roomId: "research_lab"
  },
  {
    id: "override_chip",
    name: "Override Chip",
    description: "Xavfsizlik tizimini o'chirish uchun maxsus chip (kod: 4827).",
    roomId: "research_lab"
  }
];

// 4 ta bog'langan xona ro'yxati
const rooms = [
  {
    id: "reception",
    name: "Reception",
    description: "Siz jim qolgan qabul xonasida uyg'ondingiz. Eshikda LEVEL 1 karta o'quvchi bor.",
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
    name: "Research Laboratory",
    description: "Ilmiy laboratoriya. Stol ustida qog'oz va kompyuter terminali turibdi.",
    itemIds: ["research_note", "override_chip"],
    exits: [
      {
        targetRoomId: "security_room",
        requirement: { type: "puzzle", flag: "researchTerminalUnlocked" }
      }
    ]
  },
  {
    id: "security_room",
    name: "Security Room",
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
    name: "Emergency Exit",
    description: "Favqulodda chiqish eshigi! Xavfsizlik o'chirilgan bo'lsa, chiqib ketishingiz mumkin.",
    itemIds: [],
    exits: []
  }
];

// Jumboqlar ro'yxati
const puzzles = [
  {
    id: "research_terminal",
    title: "Research Terminal",
    clue: "Research Note ni o'qing va parolni kiriting.",
    answer: "ORION",
    resultFlag: "researchTerminalUnlocked"
  },
  {
    id: "security_override",
    title: "Security Override",
    clue: "Override Chip dagi 4 xonali kodni kiriting.",
    answer: "4827",
    resultFlag: "securityDisabled"
  }
];

// Har bir yangi o'yin yoki qayta boshlash uchun toza holat yaratadi
function createInitialState() {
  return {
    player: {
      name: "Player",
      health: GAME_CONFIG.initialHealth,
      inventory: []
    },
    currentRoomId: GAME_CONFIG.startingRoomId,
    timeLeft: GAME_CONFIG.initialTimeSeconds,
    status: "playing",
    progress: {
      researchTerminalUnlocked: false,
      securityDisabled: false
    }
  };
}

let gameState = createInitialState();
let timerIntervalId = null;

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

// Feedback paneliga xavfsiz tarzda matn chiqaradi
function renderFeedback(message) {
  const feedbackElement = document.querySelector("#feedback-text");
  if (!feedbackElement) {
    return;
  }
  feedbackElement.textContent = message;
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
  if (roomNameEl) {
    const room = getCurrentRoom();
    if (room) {
      roomNameEl.textContent = room.name;
    }
  }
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

// O'yinchi sog'lig'ini kamaytiradi va 0 ga tushsa o'yinni tugatadi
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
    return;
  }

  const item = getItemById(itemId);
  if (!item) {
    return;
  }

  if (hasItem(itemId)) {
    renderFeedback(item.name + " allaqachon sumkangizda bor.");
    return;
  }

  gameState.player.inventory.push(itemId);
  renderFeedback("✅ " + item.name + " olindi!");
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
    renderFeedback("Joriy xona topilmadi.");
    return;
  }

  const targetRoom = getRoomById(targetRoomId);
  if (!targetRoom) {
    renderFeedback("Tanlangan xona topilmadi.");
    return;
  }

  const exit = currentRoom.exits.find(function (currentExit) {
    return currentExit.targetRoomId === targetRoomId;
  });
  if (!exit) {
    renderFeedback("Bu xonadan tanlangan yo'nalishga o'tib bo'lmaydi.");
    return;
  }

  if (!canEnterRoom(targetRoomId)) {
    if (exit.requirement && exit.requirement.type === "item") {
      const neededItem = getItemById(exit.requirement.itemId);
      const itemName = neededItem ? neededItem.name : exit.requirement.itemId;
      renderFeedback("🔒 Eshik qulflangan! Kerakli buyum: " + itemName);
      return;
    }

    if (exit.requirement && exit.requirement.type === "puzzle") {
      if (exit.requirement.flag === "researchTerminalUnlocked") {
        renderFeedback("🔒 Avval Research Terminal jumboqini yeching.");
      } else if (exit.requirement.flag === "securityDisabled") {
        renderFeedback("🔒 Avval Security Room dagi xavfsizlik tizimini o'chiring.");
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
  renderStatus();
  renderFeedback("🚪 Siz " + targetRoom.name + " xonasiga kirdingiz.");
}

function activateExit() {
  if (gameState.status !== "playing") {
    return;
  }

  if (gameState.currentRoomId !== "emergency_exit") {
    renderFeedback("Avval Emergency Exit xonasiga o'ting.");
    return;
  }

  if (!gameState.progress.securityDisabled) {
    renderFeedback("🔒 Avval Security Room dagi tizimni o'chiring!");
    return;
  }

  endGame("won");
}

function createActionButton(label, onClickHandler) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "bg-gradient-to-r from-cyan-700 to-cyan-800 hover:from-cyan-600 hover:to-cyan-700 border border-cyan-200/20 text-white font-semibold py-3 px-5 rounded-xl shadow-lg shadow-cyan-950/40 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300";
  button.textContent = label;
  button.addEventListener("click", onClickHandler);
  return button;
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

  room.itemIds.forEach(function (itemId) {
    if (!hasItem(itemId)) {
      const item = getItemById(itemId);
      if (!item) {
        console.error("Buyum ma'lumoti topilmadi:", itemId);
        return;
      }

      const collectButton = createActionButton("🔍 " + item.name + " ni olish", function () {
        collectItem(itemId);
        renderRoom();
      });
      actionsElement.appendChild(collectButton);
    }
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
}

// O'yinni bir marta tugatadi va yakuniy oynani ko'rsatadi
function endGame(resultStatus) {
  if (gameState.status !== "playing") {
    return;
  }

  gameState.status = resultStatus;
  stopTimer();

  const endingSection = document.querySelector("#game-ending");
  const endingTitle = document.querySelector("#ending-title");
  const endingMessage = document.querySelector("#ending-message");

  if (!endingSection || !endingTitle || !endingMessage) {
    return;
  }

  if (resultStatus === "won") {
    endingTitle.textContent = "🏆 Tabriklaymiz!";
    endingMessage.textContent = "Siz laboratoriyadan muvaffaqiyatli chiqdingiz!";
  } else if (gameState.player.health <= 0) {
    endingTitle.textContent = "💀 Sog'lig'ingiz tugadi!";
    endingMessage.textContent = "Afsuski, sog'lig'ingiz 0 ga tushib qoldi. Qaytadan urinib ko'ring!";
  } else {
    endingTitle.textContent = "💥 Vaqt tugadi!";
    endingMessage.textContent = "Afsuski, laboratoriya bloklanib qoldi. Qaytadan urinib ko'ring!";
  }

  endingSection.classList.remove("hidden");
}

function restartGame() {
  const endingSection = document.querySelector("#game-ending");
  if (endingSection) {
    endingSection.classList.add("hidden");
  }
  initializeGame();
  startTimer();
}

// O'yinni boshlang'ich holatda ishga tushiradi
function initializeGame() {
  stopTimer();
  gameState = createInitialState();
  renderRoom();
  renderStatus();
  renderFeedback("Laboratoriya qulflandi. Chiqish yo'lini toping!");
  console.log("O'yin holati:", gameState);
}

// Listener fayl yuklanganda bir marta ulanadi
const restartButton = document.querySelector("#restart-button");
if (restartButton) {
  restartButton.addEventListener("click", restartGame);
}

initializeGame();

function startGame() {
  const startScreen = document.querySelector("#start-screen");
  if (!startScreen) {
    return;
  }

  startScreen.classList.add("hidden");
  startTimer();
  renderFeedback("O'yin boshlandi! Xonani tekshiring.");
}

const startButton = document.querySelector("#start-button");
if (startButton) {
  startButton.addEventListener("click", startGame);
}
