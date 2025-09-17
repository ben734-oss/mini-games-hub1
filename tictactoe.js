let tttBoard = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let gameActive = true;
let tttScore = 0;

function initTicTacToe() {
    createBoard();
    document.getElementById('ttt-reset').addEventListener('click', resetTicTacToe);
    updateScoreDisplay('ttt', tttScore);
}

function createBoard() {
    const board = document.getElementById('ttt-board');
    board.innerHTML = '';
    
    for (let i = 0; i < 9; i++) {
        const cell = document.createElement('div');
        cell.classList.add('ttt-cell');
        cell.setAttribute('data-index', i);
        cell.addEventListener('click', () => handleCellClick(i));
        board.appendChild(cell);
    }
}

function handleCellClick(index) {
    if (tttBoard[index] !== '' || !gameActive) return;
    
    // Player move
    tttBoard[index] = currentPlayer;
    updateBoard();
    
    // Check for win or draw
    if (checkWin()) {
        endGame(false);
        return;
    }
    
    if (checkDraw()) {
        endGame(true);
        return;
    }
    
    // Switch player
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    document.getElementById('ttt-status').textContent = `Player ${currentPlayer}'s turn`;
    
    // Computer move if it's O's turn
    if (currentPlayer === 'O' && gameActive) {
        setTimeout(makeComputerMove, 500);
    }
}

function makeComputerMove() {
    const availableCells = [];
    tttBoard.forEach((cell, index) => {
        if (cell === '') availableCells.push(index);
    });
    
    if (availableCells.length > 0) {
        const randomIndex = Math.floor(Math.random() * availableCells.length);
        const computerMove = availableCells[randomIndex];
        tttBoard[computerMove] = 'O';
        updateBoard();
        
        if (checkWin()) {
            endGame(false);
            return;
        }
        
        if (checkDraw()) {
            endGame(true);
            return;
        }
        
        currentPlayer = 'X';
        document.getElementById('ttt-status').textContent = `Your turn (X)`;
    }
}

function updateBoard() {
    const cells = document.querySelectorAll('.ttt-cell');
    tttBoard.forEach((value, index) => {
        cells[index].textContent = value;
        if (value) {
            cells[index].classList.add(value.toLowerCase());
        }
    });
}

function checkWin() {
    const winPatterns = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
        [0, 4, 8], [2, 4, 6]             // diagonals
    ];
    
    for (const pattern of winPatterns) {
        const [a, b, c] = pattern;
        if (tttBoard[a] && tttBoard[a] === tttBoard[b] && tttBoard[a] === tttBoard[c]) {
            // Highlight winning cells
            pattern.forEach(index => {
                document.querySelector(`.ttt-cell[data-index="${index}"]`).classList.add('winner');
            });
            return true;
        }
    }
    return false;
}

function checkDraw() {
    return !tttBoard.includes('');
}

function endGame(isDraw) {
    gameActive = false;
    
    if (isDraw) {
        document.getElementById('ttt-status').textContent = 'Game ended in a draw!';
    } else {
        const winner = currentPlayer === 'X' ? 'You' : 'Computer';
        document.getElementById('ttt-status').textContent = `${winner} won!`;
        
        if (currentPlayer === 'X') {
            tttScore++;
            updateScoreDisplay('ttt', tttScore);
        }
    }
}

function resetTicTacToe() {
    tttBoard = ['', '', '', '', '', '', '', '', ''];
    currentPlayer = 'X';
    gameActive = true;
    document.getElementById('ttt-status').textContent = 'Your turn (X)';
    createBoard();
}