// Navigation between hub and games
document.addEventListener('DOMContentLoaded', function() {
    // Show hub view initially
    showView('hub-view');
    
    // Set up game card click events
    const gameCards = document.querySelectorAll('.game-card');
    gameCards.forEach(card => {
        card.addEventListener('click', function() {
            const game = this.getAttribute('data-game');
            showGame(game);
        });
    });
    
    // Set up back button events
    const backButtons = document.querySelectorAll('.back-btn');
    backButtons.forEach(button => {
        button.addEventListener('click', function() {
            showView('hub-view');
        });
    });
    
    // Initialize all games
    initTicTacToe();
    initSnake();
    initMemory();
    initRPS();
});

function showView(viewId) {
    // Hide all views
    document.querySelectorAll('.view').forEach(view => {
        view.classList.remove('active');
    });
    
    // Show the requested view
    document.getElementById(viewId).classList.add('active');
}

function showGame(gameName) {
    showView(`${gameName}-view`);
    
    // Start specific game if needed
    switch(gameName) {
        case 'snake':
            resetSnake();
            break;
        case 'memory':
            resetMemory();
            break;
        case 'tictactoe':
            resetTicTacToe();
            break;
        case 'rps':
            // No initialization needed for RPS
            break;
    }
}

// LocalStorage functions for score management
function getBestScore(game) {
    return localStorage.getItem(`${game}-best-score`) || 0;
}

function setBestScore(game, score) {
    localStorage.setItem(`${game}-best-score`, score);
}

function updateScoreDisplay(game, score) {
    const element = document.getElementById(`${game}-score`);
    if (element) {
        element.textContent = score;
        
        // Check and update best score if needed
        const bestScore = getBestScore(game);
        if (score > bestScore) {
            setBestScore(game, score);
        }
    }
}