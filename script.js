const cells = document.querySelectorAll('.cell');
const board = document.getElementById('board');
const turnIndicator = document.getElementById('turnIndicator');
const turnDot = document.getElementById('turnDot');
const turnText = document.getElementById('turnText');
const restartBtn = document.getElementById('restartBtn');
const scoreX = document.getElementById('scoreX');
const scoreO = document.getElementById('scoreO');
const scoreDraw = document.getElementById('scoreDraw');
const winOverlay = document.getElementById('winOverlay');
const winTitle = document.getElementById('winTitle');
const winSub = document.getElementById('winSub');
const winEmoji = document.getElementById('winEmoji');
const overlayBtn = document.getElementById('overlayBtn');

let gameState = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let gameActive = true;
let scores = { X: 0, O: 0, Draw: 0 };

const winPatterns = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

function createBubbles() {
  const container = document.getElementById('bubbles');
  for (let i = 0; i < 18; i++) {
    const b = document.createElement('div');
    b.classList.add('bubble');
    const size = Math.random() * 20 + 6;
    b.style.width = size + 'px';
    b.style.height = size + 'px';
    b.style.left = Math.random() * 100 + '%';
    b.style.animationDuration = (Math.random() * 8 + 6) + 's';
    b.style.animationDelay = (Math.random() * 8) + 's';
    container.appendChild(b);
  }
}

function updateTurnUI() {
  turnText.textContent = `Player ${currentPlayer}'s Turn`;
  if (currentPlayer === 'O') {
    turnDot.classList.add('o-turn');
  } else {
    turnDot.classList.remove('o-turn');
  }
}

function checkWinner() {
  for (const pattern of winPatterns) {
    const [a, b, c] = pattern;
    if (gameState[a] && gameState[a] === gameState[b] && gameState[a] === gameState[c]) {
      return pattern;
    }
  }
  return null;
}

function handleCellClick(e) {
  const index = e.target.dataset.index;
  if (!gameActive || gameState[index]) return;

  gameState[index] = currentPlayer;
  e.target.textContent = currentPlayer;
  e.target.classList.add('taken', currentPlayer.toLowerCase());

  const winPattern = checkWinner();

  if (winPattern) {
    winPattern.forEach(i => {
      cells[i].classList.add('winner');
      if (currentPlayer === 'O') cells[i].classList.add('o');
    });
    showMessage(`Player ${currentPlayer} Wins!`, 'The tide has turned 🌊', currentPlayer);
    scores[currentPlayer]++;
    updateScores();
    gameActive = false;
    return;
  }

  if (!gameState.includes('')) {
    board.classList.add('draw');
    setTimeout(() => board.classList.remove('draw'), 500);
    showMessage("It's a Draw!", 'The ocean is still 🫧', 'draw');
    scores.Draw++;
    updateScores();
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  updateTurnUI();
}

function showMessage(text, sub, type) {
  winTitle.textContent = text;
  winSub.textContent = sub;
  winEmoji.textContent = type === 'draw' ? '🫧' : '🌊';
  winOverlay.className = 'win-overlay show';
  if (type === 'O') winOverlay.classList.add('o-wins');
  if (type === 'draw') winOverlay.classList.add('draw-result');
}

function updateScores() {
  scoreX.textContent = scores.X;
  scoreO.textContent = scores.O;
  scoreDraw.textContent = scores.Draw;
}

function restartGame() {
  gameState = ['', '', '', '', '', '', '', '', ''];
  currentPlayer = 'X';
  gameActive = true;
  cells.forEach(cell => {
    cell.textContent = '';
    cell.className = 'cell';
  });
  winOverlay.className = 'win-overlay';
  updateTurnUI();
}

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
restartBtn.addEventListener('click', restartGame);
overlayBtn.addEventListener('click', restartGame);

createBubbles();
updateTurnUI();