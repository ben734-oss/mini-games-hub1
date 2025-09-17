let snakeCanvas, ctx;
let snake = [];
let food = {};
let direction = 'right';
let nextDirection = 'right';
let gameInterval;
let snakeScore = 0;
let gameRunning = false;

function initSnake() {
    snakeCanvas = document.getElementById('snake-canvas');
    ctx = snakeCanvas.getContext('2d');
    
    document.getElementById('snake-start').addEventListener('click', startSnake);
    document.addEventListener('keydown', handleKeyPress);
    
    // Adjust canvas size for mobile
    if (window.innerWidth < 768) {
        snakeCanvas.width = 300;
        snakeCanvas.height = 300;
    }
    
    updateScoreDisplay('snake', snakeScore);
}

function startSnake() {
    if (gameRunning) return;
    
    resetSnake();
    gameRunning = true;
    document.getElementById('snake-start').textContent = 'Restart Game';
    document.getElementById('snake-status').textContent = 'Game running';
    
    gameInterval = setInterval(gameLoop, 150);
}

function resetSnake() {
    clearInterval(gameInterval);
    
    // Initialize snake
    snake = [
        {x: 5, y: 10},
        {x: 4, y: 10},
        {x: 3, y: 10}
    ];
    
    direction = 'right';
    nextDirection = 'right';
    
    // Create first food
    createFood();
    
    // Draw initial state
    draw();
}

function createFood() {
    const gridSize = snakeCanvas.width / 20;
    food = {
        x: Math.floor(Math.random() * gridSize),
        y: Math.floor(Math.random() * gridSize)
    };
    
    // Make sure food doesn't appear on snake
    for (let segment of snake) {
        if (segment.x === food.x && segment.y === food.y) {
            return createFood();
        }
    }
}

function handleKeyPress(e) {
    if (!gameRunning) return;
    
    switch(e.key) {
        case 'ArrowUp':
            if (direction !== 'down') nextDirection = 'up';
            break;
        case 'ArrowDown':
            if (direction !== 'up') nextDirection = 'down';
            break;
        case 'ArrowLeft':
            if (direction !== 'right') nextDirection = 'left';
            break;
        case 'ArrowRight':
            if (direction !== 'left') nextDirection = 'right';
            break;
    }
}

function gameLoop() {
    direction = nextDirection;
    
    // Move snake
    const head = {...snake[0]};
    
    switch(direction) {
        case 'up': head.y--; break;
        case 'down': head.y++; break;
        case 'left': head.x--; break;
        case 'right': head.x++; break;
    }
    
    // Check for collisions with walls
    const gridSize = snakeCanvas.width / 20;
    if (head.x < 0 || head.x >= gridSize || head.y < 0 || head.y >= gridSize) {
        gameOver();
        return;
    }
    
    // Check for collisions with self
    for (let i = 0; i < snake.length; i++) {
        if (snake[i].x === head.x && snake[i].y === head.y) {
            gameOver();
            return;
        }
    }
    
    // Add new head
    snake.unshift(head);
    
    // Check if food eaten
    if (head.x === food.x && head.y === food.y) {
        snakeScore++;
        updateScoreDisplay('snake', snakeScore);
        createFood();
    } else {
        // Remove tail if no food eaten
        snake.pop();
    }
    
    // Draw updated game state
    draw();
}

function draw() {
    // Clear canvas
    ctx.clearRect(0, 0, snakeCanvas.width, snakeCanvas.height);
    
    // Draw snake
    const cellSize = snakeCanvas.width / 20;
    ctx.fillStyle = 'gold';
    for (let segment of snake) {
        ctx.fillRect(segment.x * cellSize, segment.y * cellSize, cellSize, cellSize);
    }
    
    // Draw head with different color
    ctx.fillStyle = '#ffcc00';
    ctx.fillRect(snake[0].x * cellSize, snake[0].y * cellSize, cellSize, cellSize);
    
    // Draw food
    ctx.fillStyle = 'purple';
    ctx.beginPath();
    ctx.arc(
        food.x * cellSize + cellSize/2, 
        food.y * cellSize + cellSize/2, 
        cellSize/2, 
        0, 
        Math.PI * 2
    );
    ctx.fill();
}

function gameOver() {
    clearInterval(gameInterval);
    gameRunning = false;
    document.getElementById('snake-status').textContent = 'Game Over! Press Start to play again.';
}