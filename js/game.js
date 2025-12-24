// ===== Game State =====
let gameState = {
    players: [],
    impostors: [],
    currentPlayerIndex: 0,
    secretWord: '',
    impostorWord: '',
    duration: 3,
    timerInterval: null,
    timeRemaining: 0,
    eliminated: [],
    selectedVote: null,
    gameMode: 'clasico',
    impostorHint: true
};

// ===== Initialize Game =====
function initGame() {
    const state = getGameState();
    gameState.players = [...state.players];
    gameState.duration = state.duration || 3;
    gameState.gameMode = state.gameMode || 'clasico';
    gameState.impostorHint = state.impostorHint !== false;
    gameState.eliminated = [];
    gameState.currentPlayerIndex = 0;

    // Select random word from selected packages
    const selectedPkgs = state.selectedPackages && state.selectedPackages.length > 0
        ? state.selectedPackages
        : Object.keys(PACKAGES_DATA);

    const randomPkg = selectedPkgs[Math.floor(Math.random() * selectedPkgs.length)];
    const words = PACKAGES_DATA[randomPkg].words;

    // Pick two different words
    const idx1 = Math.floor(Math.random() * words.length);
    let idx2 = Math.floor(Math.random() * words.length);
    while (idx2 === idx1) idx2 = Math.floor(Math.random() * words.length);

    gameState.secretWord = words[idx1];
    gameState.impostorWord = words[idx2];

    // Assign impostors based on game mode
    assignImpostors(state);

    // Show first player
    showPlayer(0);
    setupCardReveal();
}

function assignImpostors(state) {
    const playerCount = gameState.players.length;
    let impostorCount = state.impostorCount || 1;

    if (gameState.gameMode === 'caos') {
        // Random number of impostors (1 to max possible)
        const maxImpostors = Math.max(1, Math.floor((playerCount - 1) / 2));
        impostorCount = Math.floor(Math.random() * maxImpostors) + 1;
    }

    // Randomly select impostor indices
    const indices = [];
    while (indices.length < impostorCount) {
        const idx = Math.floor(Math.random() * playerCount);
        if (!indices.includes(idx)) indices.push(idx);
    }

    gameState.impostors = indices;
}

// ===== Card Reveal Mechanics =====
function setupCardReveal() {
    const card = document.getElementById('cardReveal');
    const front = document.getElementById('cardFront');
    const back = document.getElementById('cardBack');
    const nextBtn = document.getElementById('nextPlayerBtn');

    let startY = 0;
    let currentY = 0;
    let isDragging = false;
    let hasRevealed = false;

    function onStart(e) {
        if (hasRevealed) return;
        isDragging = true;
        startY = e.type.includes('mouse') ? e.clientY : e.touches[0].clientY;
    }

    function onMove(e) {
        if (!isDragging || hasRevealed) return;
        currentY = e.type.includes('mouse') ? e.clientY : e.touches[0].clientY;
        const diff = startY - currentY;

        if (diff > 0) {
            const moveAmount = Math.min(diff, 400);
            front.style.transform = `translateY(-${moveAmount}px)`;
            back.style.transform = `translateY(-${moveAmount}px)`;
        }
    }

    function onEnd() {
        if (!isDragging || hasRevealed) return;
        isDragging = false;

        const diff = startY - currentY;
        if (diff > 150) {
            // Revealed
            hasRevealed = true;
            front.style.transform = 'translateY(-400px)';
            back.style.transform = 'translateY(-400px)';
            nextBtn.classList.add('visible');
        } else {
            // Snap back
            front.style.transform = 'translateY(0)';
            back.style.transform = 'translateY(0)';
        }
    }

    card.addEventListener('mousedown', onStart);
    card.addEventListener('mousemove', onMove);
    card.addEventListener('mouseup', onEnd);
    card.addEventListener('mouseleave', onEnd);

    card.addEventListener('touchstart', onStart, { passive: true });
    card.addEventListener('touchmove', onMove, { passive: true });
    card.addEventListener('touchend', onEnd);
}

function resetCardReveal() {
    const front = document.getElementById('cardFront');
    const back = document.getElementById('cardBack');
    const nextBtn = document.getElementById('nextPlayerBtn');

    front.style.transform = 'translateY(0)';
    back.style.transform = 'translateY(0)';
    nextBtn.classList.remove('visible');

    // Re-setup event listeners
    setupCardReveal();
}

// ===== Show Player =====
function showPlayer(index) {
    const player = gameState.players[index];
    const isImpostor = gameState.impostors.includes(index);

    document.getElementById('currentPlayerName').textContent = player.name;

    const badge = document.getElementById('roleBadge');
    const word = document.getElementById('secretWord');
    const hint = document.getElementById('secretHint');

    if (isImpostor) {
        badge.textContent = 'IMPOSTOR';
        badge.className = 'role-badge impostor';

        if (gameState.gameMode === 'misterio') {
            // In mystery mode, impostors don't know they are impostors
            badge.textContent = 'CIVIL';
            badge.className = 'role-badge civil';
            word.textContent = '???';
            hint.textContent = 'Algo no está bien... ¿O sí?';
        } else if (gameState.impostorHint) {
            word.textContent = gameState.impostorWord;
            hint.textContent = '¡Eres el impostor! Finge conocer la palabra secreta.';
        } else {
            word.textContent = '???';
            hint.textContent = '¡Eres el impostor! Descubre la palabra secreta.';
        }
    } else {
        badge.textContent = 'CIVIL';
        badge.className = 'role-badge civil';
        word.textContent = gameState.secretWord;
        hint.textContent = 'La palabra es secreta. Da pistas sin revelarla.';
    }
}

function nextPlayer() {
    gameState.currentPlayerIndex++;

    if (gameState.currentPlayerIndex >= gameState.players.length) {
        // All players have seen their roles, start timer
        startTimer();
    } else {
        showPlayer(gameState.currentPlayerIndex);
        resetCardReveal();
    }
}

// ===== Timer =====
function startTimer() {
    document.getElementById('revealScreen').style.display = 'none';
    document.getElementById('timerScreen').style.display = 'flex';

    gameState.timeRemaining = gameState.duration * 60;
    const totalTime = gameState.timeRemaining;

    updateTimerDisplay();

    gameState.timerInterval = setInterval(() => {
        gameState.timeRemaining--;
        updateTimerDisplay();

        const progress = (gameState.timeRemaining / totalTime) * 100;
        document.getElementById('timerProgress').style.width = `${progress}%`;

        if (gameState.timeRemaining <= 0) {
            clearInterval(gameState.timerInterval);
            // Time's up - impostors win
            showResult(false, 'El tiempo se agotó');
        }
    }, 1000);
}

function updateTimerDisplay() {
    const mins = Math.floor(gameState.timeRemaining / 60);
    const secs = gameState.timeRemaining % 60;
    document.getElementById('timerDisplay').textContent =
        `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// ===== Voting =====
function showVoting() {
    clearInterval(gameState.timerInterval);
    document.getElementById('timerScreen').style.display = 'none';
    document.getElementById('votingScreen').style.display = 'flex';

    renderVotingList();
}

function hideVoting() {
    document.getElementById('votingScreen').style.display = 'none';
    document.getElementById('timerScreen').style.display = 'flex';
    gameState.selectedVote = null;

    // Resume timer
    const totalTime = gameState.duration * 60;
    gameState.timerInterval = setInterval(() => {
        gameState.timeRemaining--;
        updateTimerDisplay();
        const progress = (gameState.timeRemaining / totalTime) * 100;
        document.getElementById('timerProgress').style.width = `${progress}%`;
        if (gameState.timeRemaining <= 0) {
            clearInterval(gameState.timerInterval);
            showResult(false, 'El tiempo se agotó');
        }
    }, 1000);
}

function renderVotingList() {
    const list = document.getElementById('votingList');
    list.innerHTML = gameState.players.map((p, i) => {
        const isEliminated = gameState.eliminated.includes(i);
        const isSelected = gameState.selectedVote === i;
        return `
            <div class="voting-player ${isSelected ? 'selected' : ''} ${isEliminated ? 'eliminated' : ''}" 
                 onclick="${isEliminated ? '' : `selectVote(${i})`}">
                <div class="voting-avatar">${p.name.charAt(0).toUpperCase()}</div>
                <span class="voting-name">${p.name}</span>
            </div>
        `;
    }).join('');
}

function selectVote(index) {
    gameState.selectedVote = index;
    renderVotingList();
}

function confirmVote() {
    if (gameState.selectedVote === null) return;

    const votedIndex = gameState.selectedVote;
    const isImpostor = gameState.impostors.includes(votedIndex);

    gameState.eliminated.push(votedIndex);

    // Check if all impostors eliminated
    const remainingImpostors = gameState.impostors.filter(i => !gameState.eliminated.includes(i));

    if (remainingImpostors.length === 0) {
        // Civilians win!
        showResult(true, '¡Todos los impostores fueron eliminados!');
        return;
    }

    // Check if impostors equal or outnumber civilians
    const remainingCivils = gameState.players.filter((p, i) =>
        !gameState.impostors.includes(i) && !gameState.eliminated.includes(i)
    ).length;

    if (remainingImpostors.length >= remainingCivils) {
        // Impostors win!
        showResult(false, '¡Los impostores dominan!');
        return;
    }

    // Continue game
    gameState.selectedVote = null;
    hideVoting();
}

// ===== Results =====
function showResult(civilsWin, message) {
    clearInterval(gameState.timerInterval);

    document.getElementById('timerScreen').style.display = 'none';
    document.getElementById('votingScreen').style.display = 'none';
    document.getElementById('resultScreen').style.display = 'flex';

    const icon = document.getElementById('resultIcon');
    const title = document.getElementById('resultTitle');
    const msg = document.getElementById('resultMessage');
    const word = document.getElementById('resultWord');

    if (civilsWin) {
        icon.textContent = '🎉';
        title.textContent = '¡Victoria Civil!';
        title.className = 'result-title win';
    } else {
        icon.textContent = '🎭';
        title.textContent = '¡Victoria Impostor!';
        title.className = 'result-title lose';
    }

    msg.textContent = message;
    word.textContent = `La palabra era: ${gameState.secretWord}`;
}

function playAgain() {
    window.location.reload();
}

function goToMenu() {
    window.location.href = 'index.html';
}

// ===== Start =====
document.addEventListener('DOMContentLoaded', initGame);
