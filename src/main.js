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

// Feedback paneliga xavfsiz tarzda matn chiqaradi
function renderFeedback(message) {
  const feedbackElement = document.querySelector("#feedback-text");
  if (!feedbackElement) {
    return;
  }
  feedbackElement.textContent = message;
}

// O'yinni boshlang'ich holatda ishga tushiradi
function initializeGame() {
  gameState = createInitialState();
  renderFeedback("Laboratoriya qulflandi. Chiqish yo'lini toping!");
  console.log("O'yin holati:", gameState);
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
