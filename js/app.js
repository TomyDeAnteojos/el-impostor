// ===== Game State Management =====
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

function getGameState() {
    const saved = localStorage.getItem('impostorGameState');
    if (saved) {
        return JSON.parse(saved);
    }
    return { ...DEFAULT_STATE };
}

function saveGameState(state) {
    localStorage.setItem('impostorGameState', JSON.stringify(state));
}

function getGameModeText(mode) {
    const modes = { 'clasico': 'Clásico', 'misterio': 'Misterio', 'caos': 'Caos' };
    return modes[mode] || 'Clásico';
}

function formatDuration(minutes) {
    return minutes === 1 ? '1 minuto' : `${minutes} minutos`;
}

function getMaxImpostors(playerCount) {
    return Math.max(1, Math.floor((playerCount - 1) / 2));
}

function updateMenuDisplay() {
    const state = getGameState();
    const modeValue = document.querySelector('[data-value="mode"]');
    if (modeValue) modeValue.textContent = getGameModeText(state.gameMode);

    const playersValue = document.querySelector('[data-value="players"]');
    if (playersValue) playersValue.textContent = `${state.players.length} jugadores`;

    const packagesValue = document.querySelector('[data-value="packages"]');
    if (packagesValue) {
        const total = typeof PACKAGES_DATA !== 'undefined' ? Object.keys(PACKAGES_DATA).length : 23;
        packagesValue.textContent = `${state.selectedPackages.length || total}/${total} paquetes`;
    }

    const durationValue = document.querySelector('[data-value="duration"]');
    if (durationValue) durationValue.textContent = formatDuration(state.duration);
}

function initLoadingScreen() {
    const loadingScreen = document.querySelector('.loading-screen');
    const loadingBar = document.querySelector('.loading-bar');
    const percentageText = document.querySelector('.loading-percentage');
    if (!loadingScreen) return;

    // Check if loading animation is disabled
    const showLoadingAnimation = localStorage.getItem('showLoadingAnimation') !== 'false';
    if (!showLoadingAnimation) {
        loadingScreen.style.display = 'none';
        updateMenuDisplay();
        return;
    }

    let progress = 0;
    const interval = setInterval(() => {
        progress += 5;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
                updateMenuDisplay();
            }, 200);
        }
        loadingBar.style.width = `${progress}%`;
        percentageText.textContent = `${Math.round(progress)}%`;
    }, 45);
}

document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.loading-screen')) {
        initLoadingScreen();
    } else {
        updateMenuDisplay();
    }
});
