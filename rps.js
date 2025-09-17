let rpsScore = 0;

function initRPS() {
    const options = document.querySelectorAll('.rps-option');
    options.forEach(option => {
        option.addEventListener('click', () => playRPS(option.getAttribute('data-choice')));
    });
    
    document.getElementById('rps-reset').addEventListener('click', resetRPS);
    updateScoreDisplay('rps', rpsScore);
}

function playRPS(playerChoice) {
    const choices = ['rock', 'paper', 'scissors'];
    const computerChoice = choices[Math.floor(Math.random() * 3)];
    
    // Update choice displays
    document.getElementById('player-choice').innerHTML = getIcon(playerChoice);
    document.getElementById('computer-choice').innerHTML = getIcon(computerChoice);
    
    // Determine winner
    let result;
    if (playerChoice === computerChoice) {
        result = "It's a tie!";
    } else if (
        (playerChoice === 'rock' && computerChoice === 'scissors') ||
        (playerChoice === 'paper' && computerChoice === 'rock') ||
        (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
        result = "You win!";
        rpsScore++;
        updateScoreDisplay('rps', rpsScore);
    } else {
        result = "Computer wins!";
    }
    
    document.getElementById('rps-result-text').textContent = result;
}

function getIcon(choice) {
    switch(choice) {
        case 'rock': return '<i class="fas fa-hand-rock"></i>';
        case 'paper': return '<i class="fas fa-hand-paper"></i>';
        case 'scissors': return '<i class="fas fa-hand-scissors"></i>';
        default: return '?';
    }
}

function resetRPS() {
    rpsScore = 0;
    updateScoreDisplay('rps', rpsScore);
    document.getElementById('player-choice').innerHTML = '?';
    document.getElementById('computer-choice').innerHTML = '?';
    document.getElementById('rps-result-text').textContent = 'Make your choice!';
}