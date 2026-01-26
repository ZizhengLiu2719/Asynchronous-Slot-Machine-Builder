// script.js - Complete Version

const API_URL = 'http://localhost:3000/api';

// === Global Game State ===
let currentRound = 1;
let currentGold = 10;
let currentLives = 3;
let myPool = [];
let playerName = "Guest";

// === DOM Elements ===
const startScreen = document.getElementById('start-screen');
const mainGame = document.getElementById('main-game');
const loginBtn = document.getElementById('login-btn');
const usernameInput = document.getElementById('username-input');
const playerNameDisplay = document.getElementById('player-name-display');

// Shop Elements
const shopContainer = document.getElementById('shop-container');
const poolContainer = document.getElementById('pool-container');
const poolCountLabel = document.getElementById('pool-count');
const goldLabel = document.getElementById('gold-num');
const roundLabel = document.getElementById('round-num');
const lifeLabel = document.getElementById('life-num');
const refreshBtn = document.getElementById('refresh-btn');
const startBtn = document.getElementById('battle-btn');

// Battle Elements
const gameStage = document.getElementById('game-stage');
const battleStage = document.getElementById('battle-stage');
const enemyNameLabel = document.getElementById('enemy-name');
const spinBtn = document.getElementById('spin-btn');
const battleLog = document.getElementById('battle-log');

// Battle Data Storage
let enemyPool = [];


// =========================================
//            1. LOGIN SYSTEM
// =========================================

if (loginBtn) {
    loginBtn.onclick = async () => {
        const name = usernameInput.value.trim();
        if (!name) {
            alert("Please enter a name!");
            return;
        }

        loginBtn.innerText = "Joining...";
        loginBtn.disabled = true;

        try {
            // Register User
            await fetch(`${API_URL}/start`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username: name })
            });

            // Set Name & Switch UI
            playerName = name;
            playerNameDisplay.innerText = playerName;
            startScreen.style.display = 'none';
            mainGame.style.display = 'block';

            // Init Game Data
            updateUI();
            loadShop();

        } catch (err) {
            console.error(err);
            alert("Failed to connect server. Is backend running?");
            loginBtn.disabled = false;
            loginBtn.innerText = "START GAME";
        }
    };
}


// =========================================
//            2. SHOP SYSTEM
// =========================================

async function loadShop() {
    shopContainer.innerHTML = '<p style="color: grey;">loading items...</p>';
    try {
        const res = await fetch(`${API_URL}/shop?round=${currentRound}`);
        if (!res.ok) throw new Error("Server Error");
        const data = await res.json();
        renderShop(data.shop);
    } catch (err) {
        console.error(err);
        shopContainer.innerHTML = '<p style="color: red;">Server Offline</p>';
    }
}

function renderShop(items) {
    shopContainer.innerHTML = '';
    items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'item-card';
        card.innerHTML = `
            <div class="item-name">${item.name}</div>
            <div class="item-desc" style="font-size:0.7em; margin:5px 0;">${item.description}</div>
            <div class="item-cost">$${item.cost}</div>
        `;
        card.onclick = () => buyItem(item);
        shopContainer.appendChild(card);
    });
}

function buyItem(item) {
    if (currentGold < item.cost) {
        alert("Not enough gold!");
        return;
    }
    if (myPool.length >= 20) {
        alert("Pool is full (20/20)!");
        return;
    }

    currentGold -= item.cost;
    myPool.push(item);
    updateUI();
}

function updateUI() {
    if (goldLabel) goldLabel.innerText = currentGold;
    if (roundLabel) roundLabel.innerText = currentRound;

    // Show Lives as Hearts
    if (lifeLabel) {
        lifeLabel.innerText = "❤️".repeat(currentLives);
        // Fallback text if heart symbol fails or logic check
        if (currentLives === 0) lifeLabel.innerText = "💀";
    }
    if (poolCountLabel) poolCountLabel.innerText = myPool.length;

    // Render Pool
    poolContainer.innerHTML = '';
    myPool.forEach((item, index) => {
        const slot = document.createElement('div');
        slot.className = 'pool-item';
        slot.innerText = item.name.split(' ')[0];
        slot.dataset.tier = item.tier;

        // Click to Sell
        slot.onclick = () => {
            currentGold += item.cost;
            myPool.splice(index, 1);
            updateUI();
        };
        poolContainer.appendChild(slot);
    });
}

if (refreshBtn) {
    refreshBtn.onclick = () => {
        if (currentGold >= 1) {
            currentGold -= 1;
            updateUI();
            loadShop();
        } else {
            alert("No gold to refresh!");
        }
    };
}


// =========================================
//            3. BATTLE SYSTEM
// =========================================

// Start Button (Go to Battle)
if (startBtn) {
    startBtn.onclick = async () => {
        if (myPool.length === 0) {
            alert("Your pool is empty! Buy something!");
            return;
        }

        startBtn.innerText = "Connecting...";
        startBtn.disabled = true;

        await enterBattlePhase();
    };
}

async function enterBattlePhase() {
    try {
        // 1. Save Snapshot (with username)
        await fetch(`${API_URL}/save-snapshot`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                round: currentRound,
                pool: myPool,
                username: playerName
            })
        });

        // 2. Get Match
        const res = await fetch(`${API_URL}/match?round=${currentRound}`);
        const matchData = await res.json();

        // 3. Setup Enemy Data
        enemyPool = matchData.pool;
        enemyNameLabel.innerText = matchData.name;

        // 4. Switch UI
        document.getElementById('game-stage').style.display = 'none'; // Hide Shop Area
        document.querySelector('footer').style.display = 'none';      // Hide Footer Buttons

        battleStage.style.display = 'block';
        spinBtn.disabled = false;
        spinBtn.innerText = "🎰 SPIN & FIGHT 🎰";
        battleLog.innerHTML = "Ready... Click SPIN to calculate result!";

        // Reset Visuals
        renderSlots([], 'player-slots');
        renderSlots([], 'enemy-slots');
        updateBattleHPBars(100, 100);

    } catch (err) {
        console.error(err);
        alert("Connection Failed");
        startBtn.disabled = false;
        startBtn.innerText = "Start Fighting!>";
    }
}

// Helper: Pick 9 Random Items
function getRandomSlots(pool) {
    const selected = [];
    for (let i = 0; i < 9; i++) {
        if (pool.length > 0) {
            const r = Math.floor(Math.random() * pool.length);
            selected.push(pool[r]);
        } else {
            selected.push(null);
        }
    }
    return selected;
}

// Helper: Calculate Stats
function calculateStats(slots) {
    let stats = { atk: 0, def: 0, heal: 0 };
    slots.forEach(item => {
        if (!item) return;
        if (item.type === 'attack') stats.atk += item.value;
        if (item.type === 'defense') stats.def += item.value;
        if (item.type === 'heal') stats.heal += item.value;
        if (item.type === 'lifesteal') {
            stats.atk += item.value;
            stats.heal += Math.floor(item.value * 0.5);
        }
    });
    return stats;
}

// Helper: Render Grid
function renderSlots(items, elementId) {
    const container = document.getElementById(elementId);
    container.innerHTML = '';
    for (let i = 0; i < 9; i++) {
        const cell = document.createElement('div');
        cell.className = 'slot-cell';
        if (items[i]) {
            cell.innerText = items[i].name.split(' ')[0];
            cell.style.borderColor = items[i].tier === 3 ? 'gold' : '#555';
            if (items[i].type === 'attack') cell.style.color = '#e74c3c'; // Red text for Atk
            if (items[i].type === 'defense') cell.style.color = '#3498db'; // Blue text for Def
        } else {
            cell.innerText = '-';
            cell.style.opacity = '0.3';
        }
        container.appendChild(cell);
    }
}

function updateBattleHPBars(pHP, eHP) {
    document.getElementById('player-hp-bar').style.width = `${Math.max(0, pHP)}%`;
    document.getElementById('battle-player-hp').innerText = Math.floor(pHP);
    document.getElementById('enemy-hp-bar').style.width = `${Math.max(0, eHP)}%`;
    document.getElementById('battle-enemy-hp').innerText = Math.floor(eHP);
}


// =========================================
//            4. SPIN LOGIC
// =========================================

spinBtn.onclick = () => {
    spinBtn.disabled = true;

    // A. Generate Slots
    const pSlots = getRandomSlots(myPool);
    const eSlots = getRandomSlots(enemyPool);

    // B. Draw Visuals
    renderSlots(pSlots, 'player-slots');
    renderSlots(eSlots, 'enemy-slots');

    // C. Calculate Logic
    const pStats = calculateStats(pSlots);
    const eStats = calculateStats(eSlots);

    // D. Damage Calculation
    const pDmgTaken = Math.max(0, eStats.atk - pStats.def);
    const eDmgTaken = Math.max(0, pStats.atk - eStats.def);

    const pFinalHP = 100 + pStats.heal - pDmgTaken;
    const eFinalHP = 100 + eStats.heal - eDmgTaken;

    updateBattleHPBars(pFinalHP, eFinalHP);

    // E. Determine Winner
    let resultMessage = "";
    let isWin = false;

    if (pFinalHP >= eFinalHP) {
        isWin = true;
        resultMessage = `<span style="color:gold; font-size:1.2em">VICTORY!</span>`;
    } else {
        isWin = false;
        resultMessage = `<span style="color:red; font-size:1.2em">DEFEAT!</span>`;
    }

    // F. Show Logs
    battleLog.innerHTML = `
        You: ${pFinalHP} HP (Atk ${pStats.atk}/Def ${pStats.def})<br>
        Enemy: ${eFinalHP} HP (Atk ${eStats.atk}/Def ${eStats.def})<br>
        Result: ${resultMessage}
    `;

    // G. Resolve (Delay)
    setTimeout(() => {
        resolveRound(isWin);
    }, 1500);
};

function resolveRound(isWin) {
    currentGold += 10;

    if (isWin) {
        alert("VICTORY! \n+10 Gold");
    } else {
        currentLives -= 1;
        alert("DEFEAT! \n-1 Life, +10 Gold");
    }

    // Check Game Over
    if (currentLives <= 0) {
        alert("💀 GAME OVER! You ran out of lives.");
        location.reload();
        return;
    }

    // Check Win Game
    currentRound += 1;
    if (currentRound > 10) {
        alert("🏆 CHAMPION! You survived 10 rounds!");
        location.reload();
        return;
    }

    returnToShop();
}

function returnToShop() {
    battleStage.style.display = 'none';

    // Show Shop & Footer again
    document.getElementById('game-stage').style.display = 'block';
    document.querySelector('footer').style.display = 'block';

    startBtn.disabled = false;
    startBtn.innerText = "Start Fighting!>";

    updateUI();
    loadShop();
}

// Init
window.onload = () => {
    // We don't load shop here anymore, we wait for Login
    console.log("Game Loaded. Waiting for login...");
};