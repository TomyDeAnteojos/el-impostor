// ===== EL IMPOSTOR - Single Page Application =====

// ===== Game State =====
const DEFAULT_STATE = {
    gameMode: 'clasico',
    players: [
        { id: 1, name: 'Jugador 1' },
        { id: 2, name: 'Jugador 2' },
        { id: 3, name: 'Jugador 3' }
    ],
    impostorCount: 1,
    srBlancoCount: 0,
    impostorHint: true,
    selectedPackages: [],
    duration: 3
};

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
    pendingSrBlanco: null,
    pendingElimination: null
};

// Temporary state for forms
let tempPlayers = [];
let tempImpostorCount = 1;
let tempSrBlancoCount = 0;
let tempImpostorHint = true;
let tempSelectedMode = 'clasico';
let tempSelectedPackages = [];
let tempDuration = 3;

// ===== Local Storage =====
function getGameConfig() {
    const saved = localStorage.getItem('impostorGameState');
    if (saved) return JSON.parse(saved);
    return { ...DEFAULT_STATE };
}

function saveGameConfig(config) {
    localStorage.setItem('impostorGameState', JSON.stringify(config));
}

// ===== Screen Management =====
function showScreen(screenId) {
    // Hide all screens
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));

    // Show target screen
    const screen = document.getElementById(screenId);
    if (screen) screen.classList.add('active');

    // Hide settings button during game
    const settingsBtn = document.getElementById('settingsBtn');
    const gameScreens = ['revealScreen', 'timerScreen', 'votingScreen', 'resultScreen'];
    if (gameScreens.includes(screenId)) {
        settingsBtn.style.display = 'none';
    } else {
        settingsBtn.style.display = 'flex';
    }

    // Initialize screen-specific content
    if (screenId === 'menuScreen') initMenuScreen();
    if (screenId === 'modoScreen') initModoScreen();
    if (screenId === 'jugadoresScreen') initJugadoresScreen();
    if (screenId === 'paquetesScreen') initPaquetesScreen();
    if (screenId === 'duracionScreen') initDuracionScreen();
}

// ===== Loading Screen =====
function initLoadingScreen() {
    const showAnimation = localStorage.getItem('showLoadingAnimation') !== 'false';
    const loadingScreen = document.getElementById('loadingScreen');

    if (!showAnimation) {
        loadingScreen.style.display = 'none';
        showScreen('menuScreen');
        return;
    }

    let progress = 0;
    const loadingBar = document.getElementById('loadingBar');
    const loadingPercentage = document.getElementById('loadingPercentage');

    const interval = setInterval(() => {
        progress += 5;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
                showScreen('menuScreen');
            }, 200);
        }
        loadingBar.style.width = `${progress}%`;
        loadingPercentage.textContent = `${progress}%`;
    }, 45);
}

// ===== Settings =====
function openSettings() {
    document.getElementById('settingsModal').classList.add('active');
    updateLoadingToggleUI();
}

function closeSettings() {
    document.getElementById('settingsModal').classList.remove('active');
}

function toggleLoadingSetting() {
    const current = localStorage.getItem('showLoadingAnimation') !== 'false';
    localStorage.setItem('showLoadingAnimation', !current);
    updateLoadingToggleUI();
}

function updateLoadingToggleUI() {
    const toggle = document.getElementById('loadingToggle');
    const isActive = localStorage.getItem('showLoadingAnimation') !== 'false';
    toggle.classList.toggle('active', isActive);
}

document.getElementById('settingsModal')?.addEventListener('click', function (e) {
    if (e.target === this) closeSettings();
});

// ===== Menu Screen =====
function initMenuScreen() {
    const config = getGameConfig();
    const modes = { 'clasico': 'Clásico', 'misterio': 'Misterio', 'caos': 'Caos' };

    document.getElementById('menuModeValue').textContent = modes[config.gameMode] || 'Clásico';
    document.getElementById('menuPlayersValue').textContent = `${config.players.length} jugadores`;

    const totalPkgs = Object.keys(PACKAGES_DATA).length;
    const selectedCount = config.selectedPackages.length || totalPkgs;
    document.getElementById('menuPackagesValue').textContent = `${selectedCount}/${totalPkgs} paquetes`;

    document.getElementById('menuDurationValue').textContent =
        config.duration === 1 ? '1 minuto' : `${config.duration} minutos`;
}

// ===== Modo Screen =====
function initModoScreen() {
    const config = getGameConfig();
    tempSelectedMode = config.gameMode || 'clasico';
    updateModeUI();
}

function updateModeUI() {
    document.querySelectorAll('.mode-card').forEach(card => {
        card.classList.remove('selected');
        if (card.dataset.mode === tempSelectedMode) {
            card.classList.add('selected');
        }
    });
}

function selectMode(mode) {
    tempSelectedMode = mode;
    updateModeUI();
}

function saveMode() {
    const config = getGameConfig();
    config.gameMode = tempSelectedMode;
    saveGameConfig(config);
    showScreen('menuScreen');
}

// ===== Jugadores Screen =====
function initJugadoresScreen() {
    const config = getGameConfig();
    tempPlayers = [...config.players];
    tempImpostorCount = config.impostorCount || 1;
    tempSrBlancoCount = config.srBlancoCount || 0;
    tempImpostorHint = config.impostorHint !== false;

    // Show/hide sections based on mode
    const mode = config.gameMode;
    document.getElementById('srBlancoSection').style.display = mode === 'misterio' ? 'block' : 'none';
    document.getElementById('impostorSection').style.display = mode === 'caos' ? 'none' : 'block';
    document.getElementById('hintSection').style.display = mode === 'caos' ? 'none' : 'block';
    document.getElementById('chaosNotice').style.display = mode === 'caos' ? 'block' : 'none';

    renderPlayers();
    updateImpostorUI();
    updateSrBlancoUI();
    updateHintUI();
}

function renderPlayers() {
    const list = document.getElementById('playersList');
    list.innerHTML = tempPlayers.map((p, i) => `
        <div class="player-item" data-id="${p.id}">
            <div class="player-number">${i + 1}</div>
            <div class="player-name">
                <input type="text" value="${p.name}" onchange="updatePlayerName(${p.id}, this.value)" maxlength="20">
            </div>
            <div class="player-actions">
                <button class="player-action-btn edit" onclick="focusPlayer(${p.id})">✏️</button>
                <button class="player-action-btn delete" onclick="deletePlayer(${p.id})" ${tempPlayers.length <= 3 ? 'disabled style="opacity:0.3"' : ''}>✕</button>
            </div>
        </div>
    `).join('');
}

function addPlayer() {
    const input = document.getElementById('playerNameInput');
    const name = input.value.trim() || `Jugador ${tempPlayers.length + 1}`;
    tempPlayers.push({ id: Date.now(), name });
    input.value = '';
    renderPlayers();
    updateMaxCounts();
}

function updatePlayerName(id, name) {
    const player = tempPlayers.find(p => p.id === id);
    if (player) player.name = name;
}

function focusPlayer(id) {
    const input = document.querySelector(`[data-id="${id}"] input`);
    if (input) { input.focus(); input.select(); }
}

function deletePlayer(id) {
    if (tempPlayers.length <= 3) return;
    tempPlayers = tempPlayers.filter(p => p.id !== id);
    renderPlayers();
    updateMaxCounts();
}

function getMaxBadGuys() {
    return Math.max(1, tempPlayers.length - 2);
}

function changeImpostorCount(delta) {
    const config = getGameConfig();
    const maxBad = getMaxBadGuys();
    const currentBad = tempImpostorCount + tempSrBlancoCount;

    if (delta > 0 && currentBad >= maxBad) return;

    const newCount = tempImpostorCount + delta;

    if (config.gameMode === 'misterio') {
        if (newCount < 0) return;
        if (newCount === 0 && tempSrBlancoCount === 0) return;
        tempImpostorCount = newCount;
    } else {
        if (newCount < 1) return;
        tempImpostorCount = newCount;
    }

    updateImpostorUI();
    updateSrBlancoUI();
}

function changeSrBlancoCount(delta) {
    const maxBad = getMaxBadGuys();
    const currentBad = tempImpostorCount + tempSrBlancoCount;

    if (delta > 0 && currentBad >= maxBad) return;

    const newCount = tempSrBlancoCount + delta;
    if (newCount < 0) return;
    if (newCount === 0 && tempImpostorCount === 0) return;

    tempSrBlancoCount = newCount;

    updateImpostorUI();
    updateSrBlancoUI();
}

function updateMaxCounts() {
    const maxBad = getMaxBadGuys();
    const currentBad = tempImpostorCount + tempSrBlancoCount;
    const config = getGameConfig();

    if (currentBad > maxBad) {
        const excess = currentBad - maxBad;
        if (tempSrBlancoCount >= excess) {
            tempSrBlancoCount -= excess;
        } else {
            tempImpostorCount -= (excess - tempSrBlancoCount);
            tempSrBlancoCount = 0;
        }
    }

    if (tempImpostorCount + tempSrBlancoCount < 1) {
        if (config.gameMode === 'misterio') {
            tempSrBlancoCount = 1;
        } else {
            tempImpostorCount = 1;
        }
    }

    updateImpostorUI();
    updateSrBlancoUI();
}

function updateImpostorUI() {
    const config = getGameConfig();
    document.getElementById('impostorCountDisplay').textContent = tempImpostorCount;
    const maxBad = getMaxBadGuys();
    const currentBad = tempImpostorCount + tempSrBlancoCount;

    const minImpostor = (config.gameMode === 'misterio' && tempSrBlancoCount > 0) ? 0 :
        (config.gameMode === 'misterio' ? 0 : 1);

    document.getElementById('decreaseImpostor').disabled = tempImpostorCount <= minImpostor ||
        (tempImpostorCount === 0) || (tempImpostorCount + tempSrBlancoCount <= 1);
    document.getElementById('increaseImpostor').disabled = currentBad >= maxBad;
}

function updateSrBlancoUI() {
    document.getElementById('srBlancoCountDisplay').textContent = tempSrBlancoCount;
    const maxBad = getMaxBadGuys();
    const currentBad = tempImpostorCount + tempSrBlancoCount;

    document.getElementById('decreaseSrBlanco').disabled = tempSrBlancoCount <= 0 ||
        (tempSrBlancoCount + tempImpostorCount <= 1);
    document.getElementById('increaseSrBlanco').disabled = currentBad >= maxBad;
}

function toggleHint() {
    tempImpostorHint = !tempImpostorHint;
    updateHintUI();
}

function updateHintUI() {
    const toggle = document.getElementById('hintToggle');
    toggle.classList.toggle('active', tempImpostorHint);
}

function savePlayers() {
    const config = getGameConfig();
    config.players = tempPlayers;
    config.impostorCount = tempImpostorCount;
    config.srBlancoCount = tempSrBlancoCount;
    config.impostorHint = tempImpostorHint;
    saveGameConfig(config);
    showScreen('menuScreen');
}

// ===== Paquetes Screen =====
function initPaquetesScreen() {
    const config = getGameConfig();
    const allPkgs = Object.keys(PACKAGES_DATA);
    tempSelectedPackages = config.selectedPackages && config.selectedPackages.length > 0
        ? [...config.selectedPackages]
        : [...allPkgs];
    renderPackages();
}

function renderPackages() {
    const grid = document.getElementById('packagesGrid');
    grid.innerHTML = Object.entries(PACKAGES_DATA).map(([key, pkg]) => `
        <div class="package-card ${tempSelectedPackages.includes(key) ? 'selected' : ''}" onclick="togglePackage('${key}')">
            <div class="package-icon">${pkg.icon}</div>
            <div class="package-name">${pkg.name}</div>
            <div class="package-check">✓</div>
        </div>
    `).join('');
}

function togglePackage(key) {
    if (tempSelectedPackages.includes(key)) {
        if (tempSelectedPackages.length > 1) {
            tempSelectedPackages = tempSelectedPackages.filter(p => p !== key);
        }
    } else {
        tempSelectedPackages.push(key);
    }
    renderPackages();
}

function toggleAllPackages() {
    const allPkgs = Object.keys(PACKAGES_DATA);
    if (tempSelectedPackages.length === allPkgs.length) {
        tempSelectedPackages = [allPkgs[0]];
    } else {
        tempSelectedPackages = [...allPkgs];
    }
    renderPackages();
}

function savePackages() {
    const config = getGameConfig();
    config.selectedPackages = tempSelectedPackages;
    saveGameConfig(config);
    showScreen('menuScreen');
}

// ===== Duracion Screen =====
function initDuracionScreen() {
    const config = getGameConfig();
    tempDuration = config.duration || 3;
    renderDurations();
}

function renderDurations() {
    const config = getGameConfig();
    const list = document.getElementById('durationList');
    let html = '';

    for (let i = 1; i <= 30; i++) {
        const isRecommended = i === config.players.length;
        const isSelected = i === tempDuration;

        html += `
            <div class="duration-option ${isSelected ? 'selected' : ''}" onclick="selectDuration(${i})">
                <div class="duration-text">
                    <span>${i} ${i === 1 ? 'minuto' : 'minutos'}</span>
                    ${isRecommended ? '<span class="duration-recommended">Recomendado</span>' : ''}
                </div>
                <div class="duration-check"></div>
            </div>
        `;
    }

    list.innerHTML = html;
}

function selectDuration(minutes) {
    tempDuration = minutes;
    renderDurations();
}

function saveDuration() {
    const config = getGameConfig();
    config.duration = tempDuration;
    saveGameConfig(config);
    showScreen('menuScreen');
}

// ===== Game Logic =====
function startGame() {
    const config = getGameConfig();

    gameState.players = [...config.players];
    gameState.duration = config.duration || 3;
    gameState.gameMode = config.gameMode || 'clasico';
    gameState.impostorHint = config.impostorHint !== false;
    gameState.eliminated = [];
    gameState.currentPlayerIndex = 0;
    gameState.pendingSrBlanco = null;
    gameState.pendingElimination = null;

    // Select random word
    const selectedPkgs = config.selectedPackages && config.selectedPackages.length > 0
        ? config.selectedPackages
        : Object.keys(PACKAGES_DATA);

    const randomPkg = selectedPkgs[Math.floor(Math.random() * selectedPkgs.length)];
    const words = PACKAGES_DATA[randomPkg].words;

    const idx1 = Math.floor(Math.random() * words.length);
    let idx2 = Math.floor(Math.random() * words.length);
    while (idx2 === idx1) idx2 = Math.floor(Math.random() * words.length);

    gameState.secretWord = words[idx1];
    gameState.impostorWord = words[idx2];

    // Assign roles
    assignRoles(config);

    showScreen('revealScreen');
    showPlayer(0);
    setupCardReveal();
}

function assignRoles(config) {
    const playerCount = gameState.players.length;
    let impostorCount = config.impostorCount || 1;
    let srBlancoCount = config.srBlancoCount || 0;

    if (gameState.gameMode === 'caos') {
        const maxBad = Math.max(1, playerCount - 2);
        const totalBad = Math.floor(Math.random() * maxBad) + 1;
        impostorCount = totalBad;
        srBlancoCount = 0;
    }

    const availableIndices = Array.from({ length: playerCount }, (_, i) => i);

    for (let i = availableIndices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [availableIndices[i], availableIndices[j]] = [availableIndices[j], availableIndices[i]];
    }

    gameState.impostors = availableIndices.slice(0, impostorCount);

    if (gameState.gameMode === 'misterio') {
        gameState.srBlancos = availableIndices.slice(impostorCount, impostorCount + srBlancoCount);
    } else {
        gameState.srBlancos = [];
    }
}

function setupCardReveal() {
    const card = document.getElementById('cardReveal');

    // Remove old listeners by cloning
    card.replaceWith(card.cloneNode(true));

    // Get references AFTER cloning so they point to actual DOM elements
    const newCard = document.getElementById('cardReveal');
    const front = document.getElementById('cardFront');
    const back = document.getElementById('cardBack');
    const nextBtn = document.getElementById('nextPlayerBtn');

    let startY = 0;
    let currentY = 0;
    let isDragging = false;
    let hasMoved = false;
    let canProceed = false;

    function onStart(e) {
        isDragging = true;
        hasMoved = false;
        startY = e.type.includes('mouse') ? e.clientY : e.touches[0].clientY;
        currentY = startY;

        window.addEventListener('mousemove', onMove);
        window.addEventListener('mouseup', onEnd);
        window.addEventListener('touchmove', onMove, { passive: false });
        window.addEventListener('touchend', onEnd);
        window.addEventListener('touchcancel', onEnd);
    }

    function onMove(e) {
        if (!isDragging) return;
        if (e.type === 'touchmove') e.preventDefault();
        currentY = e.type.includes('mouse') ? e.clientY : e.touches[0].clientY;
        hasMoved = true;
        const diff = startY - currentY;

        if (diff > 0) {
            const moveAmount = Math.min(diff, 400);
            front.style.transform = `translateY(-${moveAmount}px)`;
            back.style.transform = `translateY(-${moveAmount}px)`;
        }

        if (diff > 150 && !canProceed) {
            canProceed = true;
            nextBtn.classList.add('visible');
        }
    }

    function onEnd() {
        if (!isDragging) return;
        isDragging = false;

        if (!hasMoved) return;

        front.style.transform = 'translateY(0)';
        back.style.transform = 'translateY(0)';

        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseup', onEnd);
        window.removeEventListener('touchmove', onMove);
        window.removeEventListener('touchend', onEnd);
        window.removeEventListener('touchcancel', onEnd);
    }

    newCard.addEventListener('mousedown', onStart);
    newCard.addEventListener('touchstart', onStart, { passive: true });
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

function showPlayer(index) {
    const player = gameState.players[index];
    const isImpostor = gameState.impostors.includes(index);
    const isSrBlanco = gameState.srBlancos.includes(index);

    document.getElementById('currentPlayerName').textContent = player.name;

    const badge = document.getElementById('roleBadge');
    const word = document.getElementById('secretWord');
    const hint = document.getElementById('secretHint');

    if (isSrBlanco) {
        badge.textContent = 'SR. BLANCO';
        badge.className = 'role-badge sr-blanco';
        word.textContent = '???';
        hint.textContent = '¡Eres Sr. Blanco! No conoces la palabra. Si te eliminan, tendrás una última oportunidad.';
    } else if (isImpostor) {
        badge.textContent = 'IMPOSTOR';
        badge.className = 'role-badge impostor';

        if (gameState.gameMode === 'misterio') {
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

function startTimer() {
    showScreen('timerScreen');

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

function showVoting() {
    clearInterval(gameState.timerInterval);
    showScreen('votingScreen');
    renderVotingList();
}

function hideVoting() {
    showScreen('timerScreen');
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

    if (isSrBlanco) {
        gameState.pendingSrBlanco = votedIndex;
        showSrBlancoModal();
        return;
    }

    gameState.pendingElimination = votedIndex;
    showEliminationModal(votedIndex);
}

function processElimination(votedIndex) {
    gameState.eliminated.push(votedIndex);

    const remainingImpostors = gameState.impostors.filter(i => !gameState.eliminated.includes(i));
    const remainingSrBlancos = gameState.srBlancos.filter(i => !gameState.eliminated.includes(i));
    const remainingBadGuys = remainingImpostors.length + remainingSrBlancos.length;

    if (remainingBadGuys === 0) {
        showResult(true, '¡Todos los impostores fueron eliminados!');
        return;
    }

    const remainingCivils = gameState.players.filter((p, i) =>
        !gameState.impostors.includes(i) &&
        !gameState.srBlancos.includes(i) &&
        !gameState.eliminated.includes(i)
    ).length;

    if (remainingBadGuys >= remainingCivils) {
        showResult(false, '¡Los impostores dominan!');
        return;
    }

    gameState.selectedVote = null;
    hideVoting();
}

function showSrBlancoModal() {
    document.getElementById('srBlancoModal').classList.add('active');
    document.getElementById('srBlancoGuess').value = '';
    document.getElementById('srBlancoGuess').focus();

    const player = gameState.players[gameState.pendingSrBlanco];
    document.getElementById('srBlancoPlayerName').textContent = player.name;
}

function hideSrBlancoModal() {
    document.getElementById('srBlancoModal').classList.remove('active');
}

function showEliminationModal(playerIndex) {
    const modal = document.getElementById('eliminationModal');
    const player = gameState.players[playerIndex];
    const isImpostor = gameState.impostors.includes(playerIndex);
    const isSrBlanco = gameState.srBlancos.includes(playerIndex);

    const nameEl = document.getElementById('eliminationPlayerName');
    const badgeEl = document.getElementById('eliminationRoleBadge');
    const textEl = document.getElementById('eliminationRoleText');

    nameEl.textContent = player.name;

    if (isSrBlanco) {
        badgeEl.textContent = 'SR. BLANCO';
        badgeEl.className = 'role-badge sr-blanco';
        textEl.textContent = 'Era Sr. Blanco';
    } else if (isImpostor) {
        badgeEl.textContent = 'IMPOSTOR';
        badgeEl.className = 'role-badge impostor';
        textEl.textContent = 'Era Impostor';
    } else {
        badgeEl.textContent = 'CIVIL';
        badgeEl.className = 'role-badge civil';
        textEl.textContent = 'Era Civil';
    }

    modal.classList.add('active');
}

function hideEliminationModal() {
    document.getElementById('eliminationModal').classList.remove('active');
}

function confirmElimination() {
    if (gameState.pendingElimination === null) return;
    const votedIndex = gameState.pendingElimination;
    gameState.pendingElimination = null;
    hideEliminationModal();
    processElimination(votedIndex);
}

function submitSrBlancoGuess() {
    const guess = document.getElementById('srBlancoGuess').value.trim().toLowerCase();
    const secretWord = gameState.secretWord.toLowerCase();

    hideSrBlancoModal();

    if (guess === secretWord) {
        showResult(false, '¡Sr. Blanco adivinó la palabra!', true);
    } else {
        processElimination(gameState.pendingSrBlanco);
    }

    gameState.pendingSrBlanco = null;
}

function skipSrBlancoGuess() {
    hideSrBlancoModal();
    processElimination(gameState.pendingSrBlanco);
    gameState.pendingSrBlanco = null;
}

function showResult(civilsWin, message, srBlancoWin = false) {
    clearInterval(gameState.timerInterval);
    showScreen('resultScreen');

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
    startGame();
}

function goToMenu() {
    showScreen('menuScreen');
}

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', initLoadingScreen);
