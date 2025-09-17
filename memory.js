let memoryCards = [];
let flippedCards = [];
let matchedPairs = 0;
let memoryScore = 0;
let canFlip = true;

function initMemory() {
    document.getElementById('memory-reset').addEventListener('click', resetMemory);
    updateScoreDisplay('memory', memoryScore);
}

function resetMemory() {
    // Clear the board
    const board = document.getElementById('memory-board');
    board.innerHTML = '';
    flippedCards = [];
    matchedPairs = 0;
    canFlip = true;
    
    // Create card pairs (8 pairs for 4x4 grid)
    const symbols = ['🍎', '🍌', '🍒', '🍓', '🍊', '🍐', '🍋', '🥝'];
    memoryCards = [...symbols, ...symbols];
    
    // Shuffle cards
    for (let i = memoryCards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [memoryCards[i], memoryCards[j]] = [memoryCards[j], memoryCards[i]];
    }
    
    // Create card elements
    memoryCards.forEach((symbol, index) => {
        const card = document.createElement('div');
        card.classList.add('memory-card');
        card.setAttribute('data-index', index);
        card.setAttribute('data-symbol', symbol);
        card.textContent = '?';
        card.addEventListener('click', () => flipCard(index));
        board.appendChild(card);
    });
    
    document.getElementById('memory-status').textContent = 'Flip two cards to find a match';
}

function flipCard(index) {
    if (!canFlip || flippedCards.length >= 2 || flippedCards.includes(index)) return;
    
    const card = document.querySelector(`.memory-card[data-index="${index}"]`);
    card.textContent = memoryCards[index];
    card.classList.add('flipped');
    flippedCards.push(index);
    
    if (flippedCards.length === 2) {
        canFlip = false;
        setTimeout(checkMatch, 1000);
    }
}

function checkMatch() {
    const [index1, index2] = flippedCards;
    const card1 = document.querySelector(`.memory-card[data-index="${index1}"]`);
    const card2 = document.querySelector(`.memory-card[data-index="${index2}"]`);
    
    if (memoryCards[index1] === memoryCards[index2]) {
        // Match found
        card1.classList.add('matched');
        card2.classList.add('matched');
        matchedPairs++;
        memoryScore += 2;
        updateScoreDisplay('memory', memoryScore);
        
        if (matchedPairs === 8) {
            document.getElementById('memory-status').textContent = 'You won! All matches found.';
        } else {
            document.getElementById('memory-status').textContent = 'Match found!';
        }
    } else {
        // No match
        card1.textContent = '?';
        card2.textContent = '?';
        card1.classList.remove('flipped');
        card2.classList.remove('flipped');
        document.getElementById('memory-status').textContent = 'No match. Try again.';
    }
    
    flippedCards = [];
    canFlip = true;
}