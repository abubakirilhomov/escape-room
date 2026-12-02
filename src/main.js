import "./style.css";

// ============================================
// ESCAPE ROOM: SECRET LABORATORY
// ============================================
// Stage 2 — Game State va Feedback Logic

// O'yinning asosiy boshlang'ich sozlamalari
const GAME_CONFIG = {
  initialHealth: 100,
  initialTimeSeconds: 1800,
  startingRoomId: "reception"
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
    timeLeft: GAME_CONFIG.initialTimeSeconds,
    status: "playing",
    progress: {
      researchTerminalUnlocked: false,
      securityDisabled: false
    }
  };
}

let gameState = createInitialState();
let wrongAttempts = 0;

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
    throw new Error("Feedback panel uchun kerakli HTML elementi topilmadi.");
  }
  feedbackElement.textContent = message;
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
    renderFeedback("Bu buyum topilmadi.");
    return;
  }

  const currentRoom = getCurrentRoom();
  if (!currentRoom || !currentRoom.itemIds.includes(itemId)) {
    renderFeedback("Bu buyum hozirgi xonada mavjud emas.");
    return;
  }

  if (hasItem(itemId)) {
    renderFeedback(item.name + " allaqachon sumkangizda bor.");
    return;
  }

  gameState.player.inventory.push(itemId);
  renderFeedback("✅ " + item.name + " olindi! — " + item.description);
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
    renderFeedback("🔒 Avval Xavfsizlik Xonasidagi tizimni o'chiring!");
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

  renderPuzzle();
}

// O'yinni bir marta tugatadi va yakuniy oynani ko'rsatadi
function endGame(resultStatus) {
  if (resultStatus !== "won" && resultStatus !== "lost") {
    throw new Error("O'yin natijasi 'won' yoki 'lost' bo'lishi kerak.");
  }

  if (gameState.status !== "playing") {
    return;
  }

  const endingSection = document.querySelector("#game-ending");
  const endingTitle = document.querySelector("#ending-title");
  const endingMessage = document.querySelector("#ending-message");

  if (!endingSection || !endingTitle || !endingMessage) {
    throw new Error("O'yin yakuni uchun kerakli HTML elementlari topilmadi.");
  }

  if (resultStatus === "won") {
    endingTitle.textContent = "🏆 Tabriklaymiz!";
    endingMessage.textContent = "Siz laboratoriyadan muvaffaqiyatli chiqdingiz!";
  } else if (gameState.player.health <= 0) {
    endingTitle.textContent = "💥 Sog'ligingiz tugadi!";
    endingMessage.textContent = "Elektr toki sababli sog'ligingiz 0 ga tushdi. Qaytadan urinib ko'ring!";
  } else {
    endingTitle.textContent = "💥 Vaqt tugadi!";
    endingMessage.textContent = "Afsuski, laboratoriya bloklanib qoldi. Qaytadan urinib ko'ring!";
  }

  gameState.status = resultStatus;
  endingSection.classList.remove("hidden");
}

function restartGame() {
  const endingSection = document.querySelector("#game-ending");
  if (endingSection) {
    endingSection.classList.add("hidden");
  }
  initializeGame();
}

// O'yinni boshlang'ich holatda ishga tushiradi
function initializeGame() {
  gameState = createInitialState();
  wrongAttempts = 0;
  renderRoom();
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
  renderFeedback("O'yin boshlandi! Xonani tekshiring.");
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
