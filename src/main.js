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
  renderFeedback("✅ " + item.name + " olindi!");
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
  renderFeedback("Laboratoriya qulflandi. Chiqish yo'lini toping!");
  console.log("O'yin holati:", gameState);
}

// Listener fayl yuklanganda bir marta ulanadi
const restartButton = document.querySelector("#restart-button");
if (restartButton) {
  restartButton.addEventListener("click", restartGame);
}

initializeGame();
