// Select all cells, board, message display, and restart button
const cells = document.querySelectorAll('[data-cell]');
const board = document.getElementById('board');
const message = document.getElementById('message');
const restartBtn = document.getElementById('restartBtn');

// Start with X
let xTurn = true;

// Winning combinations using cell indexes
const winningCombinations = [
  [0, 1, 2],    // top row
  [3, 4, 5],    // middle row
  [6, 7, 8],    // bottom row
  [0, 3, 6],    // left column
  [1, 4, 7],    // middle column
  [2, 5, 8],    // right column
  [0, 4, 8],    // diagonal from top-left
  [2, 4, 6]     // diagonal from top-right
];

// Function to initialize or restart the game
function startGame() {
  xTurn = true;

  // Clear the board
  cells.forEach(cell => {
    cell.classList.remove('x', 'o');
    cell.textContent = '';
    cell.addEventListener('click', handleClick, { once: true }); // listen once per game
  });

  setMessage('');
}

// When a cell is clicked
function handleClick(e) {
  const cell = e.target;
  const currentClass = xTurn ? 'x' : 'o';

  // Place the player's mark (X or O)
  placeMark(cell, currentClass);

  // Check for win or draw
  if (checkWin(currentClass)) {
    endGame(false, currentClass);}
  else if (isDraw()) {
    endGame(true);}
  else {
    // Switch turns
    xTurn = !xTurn;
  }
}

// Put X or O in the cell
function placeMark(cell, currentClass) {
  cell.classList.add(currentClass);
  cell.textContent = currentClass.toUpperCase();
}

// Check for a win based on current player's class
function checkWin(currentClass) {
  return winningCombinations.some(combination => {
    return combination.every(index => {
      return cells[index].classList.contains(currentClass);
    });
  });
}

// Check if all cells are filled with no winner
function isDraw() {
  return [...cells].every(cell => {
    return cell.classList.contains('x') || cell.classList.contains('o');
  });
}

// End game with win or draw message
function endGame(draw, winner = '') {
  if (draw) {
    setMessage("It's a Draw!");}
  else {
    setMessage(`${winner.toUpperCase()} Wins!`);
  }

  // Prevent further clicks allowing only one item per cell
  cells.forEach(cell => cell.removeEventListener('click', handleClick));
}

// Update message display
function setMessage(msg) {
  message.textContent = msg;
}

// Ready the restart button
restartBtn.addEventListener('click', startGame);

// Start the game
startGame();
