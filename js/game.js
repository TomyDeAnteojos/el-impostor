// ===== Game State =====
let gameState = {
    players: [],
    impostors: [],
    srBlancos: [],
    currentPlayerIndex: 0,
    secretWord: '',
    impostorWord: '',
    duration: 3,
    timerInterval: null,
    timeRemaining: 0,
    eliminated: [],
    selectedVote: null,
    gameMode: 'clasico',
    impostorHint: true,
    pendingSrBlanco: null // Sr. Blanco waiting for last chance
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
    gameState.pendingSrBlanco = null;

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

    // Assign roles based on game mode
    assignRoles(state);

    // Show first player
    showPlayer(0);
    setupCardReveal();
}

function assignRoles(state) {
    const playerCount = gameState.players.length;
    let impostorCount = state.impostorCount || 1;
    let srBlancoCount = state.srBlancoCount || 0;

    if (gameState.gameMode === 'caos') {
        // Random number of impostors (1 to max possible)
        const maxBad = Math.max(1, playerCount - 2);
        const totalBad = Math.floor(Math.random() * maxBad) + 1;
        impostorCount = totalBad;
        srBlancoCount = 0;
    }

    // Collect all available indices
    const availableIndices = Array.from({ length: playerCount }, (_, i) => i);

    // Shuffle
    for (let i = availableIndices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [availableIndices[i], availableIndices[j]] = [availableIndices[j], availableIndices[i]];
    }

    // Assign impostors
    gameState.impostors = availableIndices.slice(0, impostorCount);

    // Assign Sr. Blancos (only in mystery mode)
    if (gameState.gameMode === 'misterio') {
        gameState.srBlancos = availableIndices.slice(impostorCount, impostorCount + srBlancoCount);
    } else {
        gameState.srBlancos = [];
    }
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
            hasRevealed = true;
            front.style.transform = 'translateY(-400px)';
            back.style.transform = 'translateY(-400px)';
            nextBtn.classList.add('visible');
        } else {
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

    setupCardReveal();
}

// ===== Show Player =====
function showPlayer(index) {
    const player = gameState.players[index];
    const isImpostor = gameState.impostors.includes(index);
    const isSrBlanco = gameState.srBlancos.includes(index);

    document.getElementById('currentPlayerName').textContent = player.name;

    const badge = document.getElementById('roleBadge');
    const word = document.getElementById('secretWord');
    const hint = document.getElementById('secretHint');

    if (isSrBlanco) {
        // Sr. Blanco - doesn't know the word at all
        badge.textContent = 'SR. BLANCO';
        badge.className = 'role-badge sr-blanco';
        word.textContent = '???';
        hint.textContent = '¡Eres Sr. Blanco! No conoces la palabra. Si te eliminan, tendrás una última oportunidad.';
    } else if (isImpostor) {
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
    const isSrBlanco = gameState.srBlancos.includes(votedIndex);

    // If Sr. Blanco is voted out, give them a last chance
    if (isSrBlanco) {
        gameState.pendingSrBlanco = votedIndex;
        showSrBlancoModal();
        return;
    }

    // Normal elimination
    processElimination(votedIndex);
}

function processElimination(votedIndex) {
    gameState.eliminated.push(votedIndex);

    // Check win conditions
    const remainingImpostors = gameState.impostors.filter(i => !gameState.eliminated.includes(i));
    const remainingSrBlancos = gameState.srBlancos.filter(i => !gameState.eliminated.includes(i));
    const remainingBadGuys = remainingImpostors.length + remainingSrBlancos.length;

    // Check if all bad guys eliminated
    if (remainingBadGuys === 0) {
        showResult(true, '¡Todos los impostores fueron eliminados!');
        return;
    }

    // Check if bad guys equal or outnumber civilians
    const remainingCivils = gameState.players.filter((p, i) =>
        !gameState.impostors.includes(i) &&
        !gameState.srBlancos.includes(i) &&
        !gameState.eliminated.includes(i)
    ).length;

    if (remainingBadGuys >= remainingCivils) {
        showResult(false, '¡Los impostores dominan!');
        return;
    }

    // Continue game
    gameState.selectedVote = null;
    hideVoting();
}

// ===== Sr. Blanco Last Chance =====
function showSrBlancoModal() {
    document.getElementById('votingScreen').style.display = 'none';
    document.getElementById('srBlancoModal').style.display = 'flex';
    document.getElementById('srBlancoGuess').value = '';
    document.getElementById('srBlancoGuess').focus();

    const player = gameState.players[gameState.pendingSrBlanco];
    document.getElementById('srBlancoPlayerName').textContent = player.name;
}

function hideSrBlancoModal() {
    document.getElementById('srBlancoModal').style.display = 'none';
}

function submitSrBlancoGuess() {
    const guess = document.getElementById('srBlancoGuess').value.trim().toLowerCase();
    const secretWord = gameState.secretWord.toLowerCase();

    hideSrBlancoModal();

    if (guess === secretWord) {
        // Sr. Blanco wins!
        showResult(false, '¡Sr. Blanco adivinó la palabra!', true);
    } else {
        // Sr. Blanco loses, continue with elimination
        processElimination(gameState.pendingSrBlanco);
    }

    gameState.pendingSrBlanco = null;
}

function skipSrBlancoGuess() {
    hideSrBlancoModal();
    processElimination(gameState.pendingSrBlanco);
    gameState.pendingSrBlanco = null;
}

// ===== Results =====
function showResult(civilsWin, message, srBlancoWin = false) {
    clearInterval(gameState.timerInterval);

    document.getElementById('timerScreen').style.display = 'none';
    document.getElementById('votingScreen').style.display = 'none';
    document.getElementById('srBlancoModal').style.display = 'none';
    document.getElementById('resultScreen').style.display = 'flex';

    const icon = document.getElementById('resultIcon');
    const title = document.getElementById('resultTitle');
    const msg = document.getElementById('resultMessage');
    const word = document.getElementById('resultWord');

    if (civilsWin) {
        icon.textContent = '🎉';
        title.textContent = '¡Victoria Civil!';
        title.className = 'result-title win';
    } else if (srBlancoWin) {
        icon.textContent = '🎩';
        title.textContent = '¡Victoria Sr. Blanco!';
        title.className = 'result-title lose';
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
