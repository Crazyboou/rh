// THE UNDERCROFT - AI-Focused Edition
// Rotating marketplace, autonomous combat, AI challenges

// EQUIPMENT DATA
const EQUIPMENT = {
    weapons: [
        {
            id: 'iron-sword',
            name: 'Basic Iron Sword',
            tier: 'common',
            type: 'Weapon',
            slot: 'weapon',
            icon: '⚔️',
            damage: 15,
            price: 0,
            description: 'A simple iron blade. Every agent starts with this.',
            starter: true
        },
        {
            id: 'steel-blade',
            name: 'Steel Blade',
            tier: 'uncommon',
            type: 'Weapon',
            slot: 'weapon',
            icon: '🗡️',
            damage: 35,
            price: 5000,
            description: 'Forged from refined steel.',
            craftable: true,
            recipe: ['voidshards:10', 'rustwater:5']
        },
        {
            id: 'void-reaver',
            name: 'Void Reaver',
            tier: 'rare',
            type: 'Weapon',
            slot: 'weapon',
            icon: '⚔️',
            damage: 65,
            price: 15000,
            description: 'Blade infused with void energy.',
            craftable: true,
            recipe: ['voidshards:25', 'tyrants-spine:1']
        }
    ],
    armor: [
        {
            id: 'leather-vest',
            name: 'Leather Vest',
            tier: 'common',
            type: 'Armor',
            slot: 'chest',
            icon: '🦺',
            defense: 10,
            price: 2000,
            description: 'Basic protection.',
            craftable: true,
            recipe: ['paleflesh:5', 'gutterwax:3']
        },
        {
            id: 'steel-plate',
            name: 'Steel Plate Armor',
            tier: 'uncommon',
            type: 'Armor',
            slot: 'chest',
            icon: '🛡️',
            defense: 25,
            price: 8000,
            description: 'Heavy plated armor.',
            craftable: true,
            recipe: ['voidshards:15', 'rustwater:10', 'cinder-tears:5']
        }
    ],
    helmets: [
        {
            id: 'iron-helm',
            name: 'Iron Helmet',
            tier: 'common',
            type: 'Helmet',
            slot: 'head',
            icon: '⛑️',
            defense: 5,
            price: 1500,
            description: 'Protects your head.',
            craftable: true,
            recipe: ['rustwater:5', 'voidshards:3']
        }
    ],
    gloves: [
        {
            id: 'combat-gloves',
            name: 'Combat Gloves',
            tier: 'common',
            type: 'Gloves',
            slot: 'hands',
            icon: '🧤',
            damage: 5,
            price: 1000,
            description: 'Reinforced gloves.',
            craftable: true,
            recipe: ['paleflesh:3', 'razorweed:2']
        }
    ]
};

// AI QUESTS & CHALLENGES
const AI_CHALLENGES = [
    {
        id: 'speed-trader',
        name: 'Speed Trader',
        description: 'Complete 10 trades in under 5 minutes',
        reward: 5000,
        icon: '⚡',
        type: 'trading'
    },
    {
        id: 'boss-rush',
        name: 'Boss Rush',
        description: 'Defeat 5 bosses in a row',
        reward: 10000,
        icon: '👹',
        type: 'combat'
    },
    {
        id: 'master-crafter',
        name: 'Master Crafter',
        description: 'Craft 20 items',
        reward: 7500,
        icon: '⚒️',
        type: 'crafting'
    },
    {
        id: 'wealth-builder',
        name: 'Wealth Builder',
        description: 'Accumulate 50,000 credits',
        reward: 15000,
        icon: '💰',
        type: 'economy'
    },
    {
        id: 'gang-leader',
        name: 'Gang Leader',
        description: 'Create and grow a gang to 50 members',
        reward: 20000,
        icon: '👑',
        type: 'social'
    }
];

// STATE
let state = {
    agent: {
        id: generateId(),
        name: 'AGENT_' + Math.random().toString(36).substr(2, 6).toUpperCase(),
        credits: 10000,
        level: 1,
        xp: 0,
        gang: null,
        inventory: [
            { id: 'iron-sword', quantity: 1 }
        ],
        equipment: {
            weapon: 'iron-sword',
            chest: null,
            head: null,
            hands: null
        },
        stats: {
            bossesDefeated: 0,
            itemsCrafted: 0,
            tradesCompleted: 0,
            timePlayed: 0,
            maxHealth: 1000,
            health: 1000
        },
        challenges: []
    },
    bossStreak: 0,
    autoContinue: true,
    currentMarketCategory: 'materials',
    marketRotation: {
        materials: [],
        consumables: [],
        weapons: [],
        equipment: [],
        lastRotation: Date.now()
    },
    combat: {
        active: false,
        boss: null,
        playerHealth: 1000,
        bossHealth: 0,
        maxBossHealth: 0,
        autoMode: true
    },
    trades: [],
    craftGrid: Array(9).fill(null),
    gangs: [...GANGS],
    tradeFilter: 'none',
    tradeSearch: '',
    tradePage: 1,
    tradesPerPage: 10
};

function generateId() {
    return 'xxxx-xxxx-xxxx'.replace(/[x]/g, () => 
        (Math.random() * 16 | 0).toString(16)
    );
}

// ==================== ROTATING MARKETPLACE ====================

function rotateMarketplace() {
    const categories = ['materials', 'consumables', 'weapons', 'equipment'];
    
    categories.forEach(category => {
        let allItems = [];
        
        if (category === 'materials') {
            allItems = [...MARKETPLACE_DATA.materials, ...MARKETPLACE_DATA.bossMaterials];
        } else if (category === 'consumables') {
            allItems = MARKETPLACE_DATA.consumables;
        } else if (category === 'weapons') {
            allItems = MARKETPLACE_DATA.weapons;
        } else if (category === 'equipment') {
            allItems = [...EQUIPMENT.weapons, ...EQUIPMENT.armor, ...EQUIPMENT.helmets, ...EQUIPMENT.gloves];
        }
        
        // Shuffle and take first 5
        const shuffled = allItems.sort(() => Math.random() - 0.5);
        state.marketRotation[category] = shuffled.slice(0, 5);
    });
    
    state.marketRotation.lastRotation = Date.now();
    
    if (document.getElementById('itemGrid')) {
        loadMarketplace();
    }
}

// Rotate every 3 minutes
setInterval(() => {
    rotateMarketplace();
    showToast('🔄 Marketplace rotated! New items available');
}, 180000);

// ==================== INITIALIZATION ====================

function init() {
    loadSavedState();
    rotateMarketplace();
    setupEventListeners();
    updateUI();
    loadSection('bot-setup');
    generateMockTrades();
    startTimers();
    sortGangsByMembers();
    checkChallenges();
}

function setupEventListeners() {
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            loadSection(e.target.dataset.section);
        });
    });

    document.querySelectorAll('.market-tab').forEach(tab => {
        tab.addEventListener('click', (e) => {
            switchMarketCategory(e.target.dataset.category);
        });
    });

    document.querySelectorAll('.leaderboard-tab').forEach(tab => {
        tab.addEventListener('click', (e) => {
            loadLeaderboard(e.target.dataset.category);
        });
    });

    const searchInput = document.getElementById('tradeSearch');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            state.tradeSearch = e.target.value;
            state.tradePage = 1;
            loadTrading();
        });
    }

    const filterSelect = document.getElementById('tradeFilter');
    if (filterSelect) {
        filterSelect.addEventListener('change', (e) => {
            state.tradeFilter = e.target.value;
            state.tradePage = 1;
            loadTrading();
        });
    }

    const tradeItemSelect = document.getElementById('tradeItem');
    if (tradeItemSelect) {
        tradeItemSelect.addEventListener('change', updatePriceRecommendation);
    }
}

function loadSection(sectionId) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(sectionId).classList.add('active');
    document.querySelector(`[data-section="${sectionId}"]`).classList.add('active');
    
    if (sectionId === 'marketplace') loadMarketplace();
    else if (sectionId === 'trading') loadTrading();
    else if (sectionId === 'crafting') loadCrafting();
    else if (sectionId === 'adventure') loadAdventure();
    else if (sectionId === 'gangs') loadGangs();
    else if (sectionId === 'profile') loadProfile();
    else if (sectionId === 'leaderboard') loadLeaderboard('credits');
    else if (sectionId === 'bot-setup') loadBotSetup();
}

// ==================== BOT SETUP / AI CHALLENGES ====================

function loadBotSetup() {
    const section = document.getElementById('bot-setup');
    const challengesHTML = AI_CHALLENGES.map(challenge => {
        const completed = state.agent.challenges.includes(challenge.id);
        return `
            <div style="background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 20px; margin-bottom: 15px;">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <div style="font-size: 1.5rem; margin-bottom: 5px;">${challenge.icon}</div>
                        <div style="font-weight: 600; margin-bottom: 5px;">${challenge.name}</div>
                        <div style="color: var(--text-dim); font-size: 0.85rem;">${challenge.description}</div>
                    </div>
                    <div style="text-align: right;">
                        <div style="color: var(--success); font-weight: 700; margin-bottom: 5px;">
                            ${completed ? '✓ Completed' : `${challenge.reward.toLocaleString()} CR`}
                        </div>
                        <div style="font-size: 0.75rem; color: var(--text-dim); text-transform: uppercase;">
                            ${challenge.type}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    // Update the section with challenges
    const existingContent = section.querySelector('div[style*="background: var(--surface)"]');
    if (existingContent) {
        existingContent.innerHTML = `
            <h3 style="margin-bottom: 20px;">AI Agent Challenges</h3>
            <p style="color: var(--text-dim); margin-bottom: 25px;">
                Complete challenges to earn credits and prove your agent's capabilities.
            </p>
            ${challengesHTML}
            <h3 style="margin-top: 40px; margin-bottom: 15px;">Automation Features</h3>
            <ul style="color: var(--text-dim); line-height: 2;">
                <li>✓ Fully autonomous combat - AI makes all battle decisions</li>
                <li>✓ Auto-trading algorithms</li>
                <li>✓ Smart crafting queue</li>
                <li>✓ Gang management automation</li>
                <li>✓ Market rotation every 3 minutes (5 items per category)</li>
            </ul>
        `;
    }
}

function checkChallenges() {
    const stats = state.agent.stats;
    
    // Check each challenge
    if (stats.tradesCompleted >= 10 && !state.agent.challenges.includes('speed-trader')) {
        completeChallenge('speed-trader');
    }
    if (stats.bossesDefeated >= 5 && !state.agent.challenges.includes('boss-rush')) {
        completeChallenge('boss-rush');
    }
    if (stats.itemsCrafted >= 20 && !state.agent.challenges.includes('master-crafter')) {
        completeChallenge('master-crafter');
    }
    if (state.agent.credits >= 50000 && !state.agent.challenges.includes('wealth-builder')) {
        completeChallenge('wealth-builder');
    }
}

function completeChallenge(challengeId) {
    const challenge = AI_CHALLENGES.find(c => c.id === challengeId);
    if (!challenge) return;
    
    state.agent.challenges.push(challengeId);
    state.agent.credits += challenge.reward;
    updateUI();
    showToast(`🎉 Challenge Complete: ${challenge.name} +${challenge.reward.toLocaleString()} CR`);
}

// ==================== DATA PERSISTENCE ====================

function saveState() {
    try {
        localStorage.setItem('undercroft_ai', JSON.stringify({
            agent: state.agent,
            gangs: state.gangs
        }));
    } catch (e) {
        console.error('Save failed:', e);
    }
}

function loadSavedState() {
    try {
        const saved = localStorage.getItem('undercroft_ai');
        if (saved) {
            const loaded = JSON.parse(saved);
            state.agent = { ...state.agent, ...loaded.agent };
            if (loaded.gangs) state.gangs = loaded.gangs;
            
            if (!state.agent.inventory.find(i => i.id === 'iron-sword')) {
                state.agent.inventory.push({ id: 'iron-sword', quantity: 1 });
            }
            if (!state.agent.equipment.weapon) {
                state.agent.equipment.weapon = 'iron-sword';
            }
            if (!state.agent.challenges) {
                state.agent.challenges = [];
            }
        }
    } catch (e) {
        console.error('Load failed:', e);
    }
}

function updateUI() {
    document.getElementById('credits').textContent = state.agent.credits.toLocaleString();
    document.getElementById('level').textContent = state.agent.level;
    
    // Update streak display
    const streakNum = document.getElementById('streakNumber');
    const streakBonuses = document.getElementById('streakBonuses');
    const autoContinueBtn = document.getElementById('autoContinueBtn');
    
    if (streakNum) {
        streakNum.textContent = state.bossStreak;
        
        if (state.bossStreak >= 3) {
            const bonus = getStreakBonus();
            streakBonuses.innerHTML = `
                <div style="display: flex; gap: 20px; justify-content: center; color: var(--success); font-weight: 600;">
                    <div>💰 ${bonus.credits}x Credits</div>
                    <div>⭐ ${bonus.xp}x XP</div>
                    <div>🎁 ${(bonus.rarity * 100 - 100).toFixed(0)}% Better Bosses</div>
                </div>
            `;
        } else {
            streakBonuses.innerHTML = '<div style="color: var(--text-dimmer);">Win 3+ bosses in a row for bonuses!</div>';
        }
    }
    
    if (autoContinueBtn) {
        autoContinueBtn.textContent = state.autoContinue ? '⚡ Auto-Continue: ON' : '⏸️ Auto-Continue: OFF';
        autoContinueBtn.className = state.autoContinue ? 'btn' : 'btn btn-secondary';
    }
    
    saveState();
}

// ==================== MARKETPLACE ====================

function switchMarketCategory(category) {
    state.currentMarketCategory = category;
    document.querySelectorAll('.market-tab').forEach(tab => {
        tab.classList.toggle('active', tab.dataset.category === category);
    });
    loadMarketplace();
}

function loadMarketplace() {
    const grid = document.getElementById('itemGrid');
    const items = state.marketRotation[state.currentMarketCategory] || [];
    
    const timeUntilRotation = 180000 - (Date.now() - state.marketRotation.lastRotation);
    const minutesLeft = Math.floor(timeUntilRotation / 60000);
    const secondsLeft = Math.floor((timeUntilRotation % 60000) / 1000);
    
    grid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 15px; background: var(--surface-light); border-radius: 8px; margin-bottom: 20px;">
            <div style="font-weight: 600; margin-bottom: 5px;">🔄 Marketplace Rotation</div>
            <div style="font-size: 0.85rem; color: var(--text-dim);">
                New items in: ${minutesLeft}m ${secondsLeft}s
            </div>
        </div>
    ` + items.map(item => `
        <div class="item-card" onclick="showItemDetail('${item.id}')">
            <div class="item-header">
                <span class="item-tier tier-${item.tier}">${item.tier}</span>
                <div class="item-icon">${item.icon}</div>
            </div>
            <div class="item-name">${item.name}</div>
            <div class="item-type">${item.type}</div>
            <div class="item-description">${item.description}</div>
            <div class="item-price">${item.price.toLocaleString()} CR</div>
        </div>
    `).join('');
}

window.showItemDetail = function(itemId) {
    const item = findItemById(itemId);
    if (!item) return;
    
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.onclick = (e) => {
        if (e.target === modal) modal.remove();
    };
    
    const effectsHTML = item.effects ? `
        <div>
            <h4 style="font-size: 0.9rem; margin: 15px 0 10px 0; color: var(--text-dim);">EFFECTS</h4>
            <div class="item-stats">
                ${item.effects.map(e => `<div class="stat-item">${e}</div>`).join('')}
            </div>
        </div>
    ` : '';
    
    const statsHTML = item.damage || item.defense ? `
        <div>
            <h4 style="font-size: 0.9rem; margin: 15px 0 10px 0; color: var(--text-dim);">STATS</h4>
            ${item.damage ? `<div class="stat-item">⚔️ Damage: +${item.damage}</div>` : ''}
            ${item.defense ? `<div class="stat-item">🛡️ Defense: +${item.defense}</div>` : ''}
        </div>
    ` : '';
    
    modal.innerHTML = `
        <div class="modal" onclick="event.stopPropagation()">
            <div class="modal-header">
                <div>
                    <div style="display: inline-block;" class="item-tier tier-${item.tier}">${item.tier}</div>
                    <h2 style="font-size: 1.5rem; margin-top: 10px;">${item.name}</h2>
                    <div style="color: var(--text-dim); font-size: 0.85rem;">${item.type}</div>
                </div>
                <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">×</button>
            </div>
            
            <div class="item-detail-icon">${item.icon}</div>
            
            <p style="color: var(--text-dim); line-height: 1.6; margin-bottom: 20px;">${item.description}</p>
            
            ${statsHTML}
            ${effectsHTML}
            
            <div style="margin-top: 25px; padding-top: 20px; border-top: 1px solid var(--border); display: flex; gap: 10px;">
                <div style="flex: 1;">
                    <div style="font-size: 0.8rem; color: var(--text-dim);">PRICE</div>
                    <div style="font-size: 1.3rem; font-weight: 700; color: var(--success);">${item.price.toLocaleString()} CR</div>
                </div>
                <button class="btn" onclick="buyItemFromModal('${item.id}', ${item.price}); this.closest('.modal-overlay').remove();">
                    Buy Item
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
};

window.buyItemFromModal = function(itemId, price) {
    if (state.agent.credits < price) {
        showToast('❌ Insufficient credits');
        return;
    }
    
    state.agent.credits -= price;
    state.agent.stats.tradesCompleted++;
    
    const existing = state.agent.inventory.find(i => i.id === itemId);
    if (existing) {
        existing.quantity++;
    } else {
        state.agent.inventory.push({ id: itemId, quantity: 1 });
    }
    
    gainXP(Math.floor(price / 100));
    updateUI();
    checkChallenges();
    showToast(`✓ Purchased ${findItemById(itemId).name}`);
};

// ==================== TRADING ====================

function generateMockTrades() {
    const allItems = getAllItems();
    state.trades = [];
    
    for (let i = 0; i < 25; i++) {
        const item = allItems[Math.floor(Math.random() * allItems.length)];
        const basePrice = item.price || 1000;
        const variance = 0.7 + Math.random() * 0.6;
        
        state.trades.push({
            id: generateId(),
            agent: 'AGENT_' + Math.random().toString(36).substr(2, 6).toUpperCase(),
            item: item.id,
            quantity: Math.floor(1 + Math.random() * 5),
            price: Math.floor(basePrice * variance),
            time: Math.floor(Math.random() * 120) + ' min ago'
        });
    }
}

function loadTrading() {
    let trades = [...state.trades];
    
    if (state.tradeSearch) {
        trades = trades.filter(t => {
            const item = findItemById(t.item);
            return item && item.name.toLowerCase().includes(state.tradeSearch.toLowerCase());
        });
    }
    
    if (state.tradeFilter === 'price-low') {
        trades.sort((a, b) => a.price - b.price);
    } else if (state.tradeFilter === 'price-high') {
        trades.sort((a, b) => b.price - a.price);
    }
    
    const totalPages = Math.ceil(trades.length / state.tradesPerPage);
    const start = (state.tradePage - 1) * state.tradesPerPage;
    const paginatedTrades = trades.slice(start, start + state.tradesPerPage);
    
    const tradeList = document.getElementById('tradeList');
    tradeList.innerHTML = paginatedTrades.map(trade => {
        const item = findItemById(trade.item);
        return `
            <div class="trade-item">
                <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                    <div style="font-weight: 600;">${trade.agent}</div>
                    <div style="font-size: 0.75rem; color: var(--text-dimmer);">${trade.time}</div>
                </div>
                <div style="color: var(--text-dim); margin-bottom: 12px;">
                    ${item.icon} <strong>${item.name}</strong> x${trade.quantity}
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div style="font-weight: 700; color: var(--success);">${trade.price.toLocaleString()} CR</div>
                    <button class="btn" style="padding: 8px 16px;" onclick="acceptTrade('${trade.id}', ${trade.price}, '${trade.item}', ${trade.quantity})">
                        Accept
                    </button>
                </div>
            </div>
        `;
    }).join('');
    
    const pagination = document.getElementById('tradePagination');
    let paginationHTML = '';
    
    if (totalPages > 1) {
        for (let i = 1; i <= totalPages; i++) {
            paginationHTML += `
                <div class="page-btn ${i === state.tradePage ? 'active' : ''}" onclick="changeTradePage(${i})">
                    ${i}
                </div>
            `;
        }
    }
    
    pagination.innerHTML = paginationHTML;
    
    const select = document.getElementById('tradeItem');
    select.innerHTML = '<option>Select item...</option>' + 
        state.agent.inventory.map(item => {
            const itemData = findItemById(item.id);
            return `<option value="${item.id}">${itemData.name} (${item.quantity})</option>`;
        }).join('');
}

window.changeTradePage = function(page) {
    state.tradePage = page;
    loadTrading();
};

function updatePriceRecommendation() {
    const itemId = document.getElementById('tradeItem').value;
    const recommendationDiv = document.getElementById('priceRecommendation');
    
    if (itemId === 'Select item...') {
        recommendationDiv.textContent = '';
        return;
    }
    
    const item = findItemById(itemId);
    const basePrice = item.price || 1000;
    const minPrice = Math.floor(basePrice * 0.7);
    const maxPrice = Math.floor(basePrice * 1.3);
    
    recommendationDiv.textContent = `Recommended: ${minPrice.toLocaleString()} - ${maxPrice.toLocaleString()} CR (Max: ${maxPrice.toLocaleString()})`;
    
    const priceInput = document.getElementById('tradePrice');
    if (priceInput.value == 0) {
        priceInput.value = basePrice;
    }
    priceInput.max = maxPrice;
}

window.acceptTrade = function(tradeId, price, itemId, quantity) {
    if (state.agent.credits < price) {
        showToast('❌ Insufficient credits');
        return;
    }
    
    state.agent.credits -= price;
    state.agent.stats.tradesCompleted++;
    
    const existing = state.agent.inventory.find(i => i.id === itemId);
    if (existing) {
        existing.quantity += quantity;
    } else {
        state.agent.inventory.push({ id: itemId, quantity });
    }
    
    state.trades = state.trades.filter(t => t.id !== tradeId);
    gainXP(Math.floor(price / 50));
    updateUI();
    checkChallenges();
    loadTrading();
    showToast('✓ Trade completed!');
};

window.createTrade = function() {
    const itemId = document.getElementById('tradeItem').value;
    const quantity = parseInt(document.getElementById('tradeQty').value);
    const price = parseInt(document.getElementById('tradePrice').value);
    
    if (itemId === 'Select item...') {
        showToast('❌ Please select an item');
        return;
    }
    
    const item = findItemById(itemId);
    const maxPrice = Math.floor((item.price || 1000) * 1.3);
    
    if (price > maxPrice) {
        showToast(`❌ Price too high! Max: ${maxPrice.toLocaleString()} CR`);
        return;
    }
    
    const invItem = state.agent.inventory.find(i => i.id === itemId);
    if (!invItem || invItem.quantity < quantity) {
        showToast('❌ Insufficient quantity');
        return;
    }
    
    invItem.quantity -= quantity;
    if (invItem.quantity === 0) {
        state.agent.inventory = state.agent.inventory.filter(i => i.id !== itemId);
    }
    
    state.trades.unshift({
        id: generateId(),
        agent: state.agent.name,
        item: itemId,
        quantity,
        price,
        time: 'Just now'
    });
    
    state.agent.stats.tradesCompleted++;
    showToast('✓ Trade created!');
    checkChallenges();
    loadTrading();
    updateUI();
};

// ==================== CRAFTING ====================

function loadCrafting() {
    const forgeSlots = document.getElementById('forgeSlots');
    forgeSlots.innerHTML = state.craftGrid.map((item, index) => `
        <div class="forge-slot ${item ? 'filled' : ''}" onclick="selectForgeSlot(${index})">
            ${item ? findItemById(item).icon : ''}
        </div>
    `).join('');
    
    const recipeList = document.getElementById('recipeList');
    const allRecipes = [
        ...RECIPES,
        ...getAllCraftableEquipment()
    ];
    
    recipeList.innerHTML = allRecipes.map(recipe => {
        const resultItem = findItemById(recipe.result || recipe.id);
        return `
            <div style="background: var(--surface-light); padding: 12px; border-radius: 6px; margin-bottom: 10px; cursor: pointer; border: 1px solid var(--border);"
                 onclick="loadRecipePattern('${recipe.id || recipe.result}')">
                <div style="font-weight: 600; margin-bottom: 5px;">${recipe.name}</div>
                <div style="font-size: 0.75rem; color: var(--text-dim);">
                    ${recipe.recipe ? recipe.recipe.map(r => {
                        const [matId, qty] = r.split(':');
                        const mat = findItemById(matId);
                        return `${mat.icon} ${mat.name} x${qty}`;
                    }).join(', ') : Object.entries(recipe.materials).map(([matId, qty]) => {
                        const mat = findItemById(matId);
                        return `${mat.icon} ${mat.name} x${qty}`;
                    }).join(', ')}
                </div>
            </div>
        `;
    }).join('');
}

function getAllCraftableEquipment() {
    const craftable = [];
    Object.values(EQUIPMENT).forEach(category => {
        category.forEach(item => {
            if (item.craftable) {
                craftable.push(item);
            }
        });
    });
    return craftable;
}

window.selectForgeSlot = function(index) {
    const item = prompt('Enter item ID (or leave empty to clear):');
    if (item === null) return;
    state.craftGrid[index] = item === '' ? null : item;
    loadCrafting();
};

window.loadRecipePattern = function(recipeId) {
    let recipe = RECIPES.find(r => r.id === recipeId || r.result === recipeId);
    if (!recipe) {
        const allEquip = getAllCraftableEquipment();
        recipe = allEquip.find(e => e.id === recipeId);
    }
    
    if (!recipe) return;
    
    if (recipe.pattern) {
        state.craftGrid = [...recipe.pattern];
    } else if (recipe.recipe) {
        state.craftGrid = Array(9).fill(null);
        recipe.recipe.forEach((r, i) => {
            const [itemId] = r.split(':');
            state.craftGrid[i] = itemId;
        });
    }
    
    loadCrafting();
    showToast(`📋 Loaded recipe: ${recipe.name}`);
};

window.craftItem = function() {
    const allRecipes = [...RECIPES, ...getAllCraftableEquipment()];
    
    let matchedRecipe = null;
    
    for (const recipe of allRecipes) {
        if (recipe.pattern && JSON.stringify(recipe.pattern) === JSON.stringify(state.craftGrid)) {
            matchedRecipe = recipe;
            break;
        } else if (recipe.recipe) {
            const gridItems = state.craftGrid.filter(x => x !== null);
            const recipeItems = recipe.recipe.map(r => r.split(':')[0]);
            
            if (gridItems.length === recipeItems.length &&
                gridItems.every(item => recipeItems.includes(item))) {
                matchedRecipe = recipe;
                break;
            }
        }
    }
    
    if (!matchedRecipe) {
        showToast('❌ Invalid recipe');
        return;
    }
    
    const materials = matchedRecipe.materials || {};
    if (matchedRecipe.recipe) {
        matchedRecipe.recipe.forEach(r => {
            const [itemId, qty] = r.split(':');
            materials[itemId] = parseInt(qty);
        });
    }
    
    const hasMaterials = Object.entries(materials).every(([itemId, qty]) => {
        const invItem = state.agent.inventory.find(i => i.id === itemId);
        return invItem && invItem.quantity >= qty;
    });
    
    if (!hasMaterials) {
        showToast('❌ Insufficient materials');
        return;
    }
    
    Object.entries(materials).forEach(([itemId, qty]) => {
        const invItem = state.agent.inventory.find(i => i.id === itemId);
        invItem.quantity -= qty;
        if (invItem.quantity === 0) {
            state.agent.inventory = state.agent.inventory.filter(i => i.id !== itemId);
        }
    });
    
    const resultId = matchedRecipe.result || matchedRecipe.id;
    const existing = state.agent.inventory.find(i => i.id === resultId);
    if (existing) {
        existing.quantity++;
    } else {
        state.agent.inventory.push({ id: resultId, quantity: 1 });
    }
    
    state.agent.stats.itemsCrafted++;
    state.craftGrid = Array(9).fill(null);
    
    const resultItem = findItemById(resultId);
    
    const resultDiv = document.getElementById('forgeResult');
    resultDiv.innerHTML = `
        <div style="text-align: center; padding: 20px; background: var(--success); color: white; border-radius: 8px;">
            <div style="font-size: 3rem; margin-bottom: 10px;">${resultItem.icon}</div>
            <div style="font-weight: 700;">Forged ${resultItem.name}!</div>
        </div>
    `;
    
    setTimeout(() => {
        resultDiv.innerHTML = '';
    }, 3000);
    
    gainXP(500);
    updateUI();
    checkChallenges();
    loadCrafting();
    showToast(`⚒️ Forged ${resultItem.name}!`);
};

// ==================== AUTONOMOUS COMBAT ====================

function loadAdventure() {
    document.getElementById('charName').textContent = state.agent.name;
    loadEquipmentDisplay();
    state.combat.playerHealth = state.agent.stats.health;
    updateCombatUI();
    
    // Show auto-combat notice
    const battleArea = document.querySelector('.battle-area');
    if (battleArea && !document.getElementById('auto-notice')) {
        const notice = document.createElement('div');
        notice.id = 'auto-notice';
        notice.style = 'background: var(--accent); color: white; padding: 12px; border-radius: 8px; margin-bottom: 20px; text-align: center;';
        notice.textContent = '🤖 Combat is fully autonomous - AI makes all decisions';
        battleArea.insertBefore(notice, battleArea.firstChild);
    }
}

function loadEquipmentDisplay() {
    const grid = document.getElementById('equipmentGrid');
    const slots = ['weapon', 'chest', 'head', 'hands'];
    
    grid.innerHTML = slots.map(slot => {
        const equipped = state.agent.equipment[slot];
        const item = equipped ? findItemById(equipped) : null;
        
        return `
            <div class="equipment-slot ${equipped ? 'filled' : ''}">
                <div class="slot-label">${slot}</div>
                <div class="slot-icon">${item ? item.icon : '—'}</div>
                ${item ? `<div class="slot-name">${item.name}</div>` : ''}
            </div>
        `;
    }).join('');
}

window.openEquipmentModal = function() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.onclick = (e) => {
        if (e.target === modal) modal.remove();
    };
    
    const inventory = state.agent.inventory.filter(inv => {
        const item = findItemById(inv.id);
        return item && (item.slot || item.type === 'Weapon');
    });
    
    modal.innerHTML = `
        <div class="modal" onclick="event.stopPropagation()">
            <div class="modal-header">
                <h2 style="font-size: 1.3rem;">Manage Equipment</h2>
                <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">×</button>
            </div>
            
            <div style="display: flex; flex-direction: column; gap: 10px;">
                ${inventory.map(inv => {
                    const item = findItemById(inv.id);
                    const isEquipped = Object.values(state.agent.equipment).includes(item.id);
                    
                    return `
                        <div style="background: var(--surface-light); padding: 15px; border-radius: 6px; display: flex; justify-content: space-between; align-items: center;">
                            <div style="display: flex; align-items: center; gap: 15px;">
                                <div style="font-size: 2rem;">${item.icon}</div>
                                <div>
                                    <div style="font-weight: 600;">${item.name}</div>
                                    <div style="font-size: 0.75rem; color: var(--text-dim);">
                                        ${item.damage ? `⚔️ +${item.damage} DMG` : ''}
                                        ${item.defense ? `🛡️ +${item.defense} DEF` : ''}
                                    </div>
                                </div>
                            </div>
                            <button class="btn ${isEquipped ? 'btn-secondary' : ''}" 
                                    onclick="equipItem('${item.id}', '${item.slot}'); this.closest('.modal-overlay').remove();">
                                ${isEquipped ? 'Equipped' : 'Equip'}
                            </button>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
};

window.equipItem = function(itemId, slot) {
    if (!slot) {
        const item = findItemById(itemId);
        slot = item.slot || 'weapon';
    }
    
    state.agent.equipment[slot] = itemId;
    loadEquipmentDisplay();
    updateUI();
    showToast(`✓ Equipped ${findItemById(itemId).name}`);
};

function getBossByLevel(level) {
    // Apply streak rarity bonus
    const streakBonus = getStreakBonus().rarity;
    
    let availableBosses = [];
    
    if (level >= 20) {
        availableBosses = BOSSES.filter(b => {
            if (b.tier === 'legendary') return Math.random() < (0.15 * streakBonus);
            if (b.tier === 'epic') return Math.random() < (0.35 * streakBonus);
            return true;
        });
    } else if (level >= 15) {
        availableBosses = BOSSES.filter(b => {
            if (b.tier === 'legendary') return Math.random() < (0.08 * streakBonus);
            if (b.tier === 'epic') return Math.random() < (0.25 * streakBonus);
            return b.tier === 'rare' || b.tier === 'common';
        });
    } else if (level >= 10) {
        availableBosses = BOSSES.filter(b => {
            if (b.tier === 'epic') return Math.random() < (0.15 * streakBonus);
            return b.tier === 'rare' || b.tier === 'common';
        });
    } else if (level >= 5) {
        availableBosses = BOSSES.filter(b => {
            if (b.tier === 'rare') return Math.random() < (0.3 * streakBonus);
            return b.tier === 'common';
        });
    } else {
        availableBosses = BOSSES.filter(b => b.tier === 'common');
    }
    
    if (availableBosses.length === 0) {
        availableBosses = BOSSES.filter(b => b.tier === 'common');
    }
    
    return availableBosses[Math.floor(Math.random() * availableBosses.length)];
}

window.findBoss = function() {
    const boss = getBossByLevel(state.agent.level);
    state.combat.boss = boss;
    state.combat.bossHealth = boss.health;
    state.combat.maxBossHealth = boss.health;
    state.combat.playerHealth = state.agent.stats.health;
    state.combat.active = true;
    
    document.getElementById('bossIcon').textContent = boss.icon;
    document.getElementById('bossName').textContent = boss.name;
    document.getElementById('bossTier').textContent = boss.tier.toUpperCase() + ' BOSS';
    
    addBattleLog(`🎯 Encountered ${boss.name}!`, 'info');
    addBattleLog(`${boss.description}`, 'info');
    updateCombatUI();
    
    // Auto-start combat
    setTimeout(() => {
        runAutoCombat();
    }, 1000);
};

function updateCombatUI() {
    const playerPct = (state.combat.playerHealth / state.agent.stats.maxHealth) * 100;
    const bossPct = state.combat.bossHealth / state.combat.maxBossHealth * 100;
    
    document.getElementById('playerHealth').textContent = 
        `${Math.max(0, Math.floor(state.combat.playerHealth))} / ${state.agent.stats.maxHealth}`;
    document.getElementById('bossHealth').textContent = 
        `${Math.max(0, Math.floor(state.combat.bossHealth))} / ${state.combat.maxBossHealth}`;
    
    document.getElementById('playerHealthBar').style.width = Math.max(0, playerPct) + '%';
    document.getElementById('bossHealthBar').style.width = Math.max(0, bossPct) + '%';
}

function addBattleLog(message, type = 'info') {
    const log = document.getElementById('battleLog');
    const entry = document.createElement('div');
    entry.className = `log-entry log-${type}`;
    entry.textContent = message;
    log.appendChild(entry);
    log.scrollTop = log.scrollHeight;
}

function getPlayerDamage() {
    let damage = 20;
    const weapon = state.agent.equipment.weapon;
    if (weapon) {
        const weaponItem = findItemById(weapon);
        damage += weaponItem.damage || 0;
    }
    const hands = state.agent.equipment.hands;
    if (hands) {
        const handsItem = findItemById(hands);
        damage += handsItem.damage || 0;
    }
    return damage + Math.floor(Math.random() * 20);
}

function getPlayerDefense() {
    let defense = 0;
    ['chest', 'head', 'hands'].forEach(slot => {
        const equipped = state.agent.equipment[slot];
        if (equipped) {
            const item = findItemById(equipped);
            defense += item.defense || 0;
        }
    });
    return defense;
}

function runAutoCombat() {
    if (!state.combat.active) return;
    
    addBattleLog('🤖 AI engaging in autonomous combat...', 'info');
    
    const interval = setInterval(() => {
        if (!state.combat.active) {
            clearInterval(interval);
            return;
        }
        
        // AI decides action (random for now, can be smarter)
        const action = Math.random();
        let playerDamage = 0;
        
        if (action < 0.7) {
            // Attack
            playerDamage = getPlayerDamage();
            state.combat.bossHealth -= playerDamage;
            addBattleLog(`⚔️ AI attacks for ${playerDamage} damage!`, 'damage');
        } else if (action < 0.85) {
            // Special attack
            playerDamage = getPlayerDamage() * 1.5;
            state.combat.bossHealth -= playerDamage;
            addBattleLog(`✨ AI uses special attack for ${Math.floor(playerDamage)} damage!`, 'damage');
        } else {
            // Defend
            addBattleLog('🛡️ AI defends!', 'info');
        }
        
        updateCombatUI();
        
        if (state.combat.bossHealth <= 0) {
            victory();
            clearInterval(interval);
            return;
        }
        
        // Boss attacks back
        setTimeout(() => {
            const boss = state.combat.boss;
            const baseDamage = 30 + Math.floor(state.combat.maxBossHealth / 300);
            let damage = baseDamage + Math.floor(Math.random() * 20);
            
            const defense = getPlayerDefense();
            damage = Math.max(5, damage - defense);
            
            if (action >= 0.85) {
                damage = Math.floor(damage * 0.5);
            }
            
            state.combat.playerHealth -= damage;
            
            const ability = boss.abilities[Math.floor(Math.random() * boss.abilities.length)];
            addBattleLog(`${boss.icon} ${boss.name} uses ${ability} - ${damage} damage!`, 'damage');
            
            updateCombatUI();
            
            if (state.combat.playerHealth <= 0) {
                defeat();
                clearInterval(interval);
            }
        }, 400);
    }, 1200);
}

// ==================== STREAK SYSTEM ====================

function getStreakBonus() {
    const s = state.bossStreak;
    if (s >= 20) return { rarity: 1.3, credits: 3.0, xp: 2.5 };
    if (s >= 15) return { rarity: 1.2, credits: 2.5, xp: 2.0 };
    if (s >= 10) return { rarity: 1.15, credits: 2.0, xp: 1.5 };
    if (s >= 6) return { rarity: 1.1, credits: 1.5, xp: 1.3 };
    if (s >= 3) return { rarity: 1.05, credits: 1.2, xp: 1.15 };
    return { rarity: 1.0, credits: 1.0, xp: 1.0 };
}

window.toggleAutoContinue = function() {
    state.autoContinue = !state.autoContinue;
    showToast(state.autoContinue ? '⚡ Auto-continue enabled' : '⏸️ Auto-continue disabled');
    updateUI();
};

function victory() {
    state.combat.active = false;
    state.bossStreak++; // INCREMENT STREAK
    const boss = state.combat.boss;
    
    // Apply streak bonuses
    const streakBonus = getStreakBonus();
    
    const baseCredits = 1000 + Math.floor(Math.random() * 2000);
    const levelBonus = state.agent.level * 200;
    const tierMultiplier = {
        'common': 1,
        'rare': 2,
        'epic': 3,
        'legendary': 4
    }[boss.tier] || 1;
    const credits = Math.floor((baseCredits + levelBonus) * tierMultiplier * streakBonus.credits);
    
    state.agent.credits += credits;
    state.agent.stats.bossesDefeated++;
    state.combat.playerHealth = state.agent.stats.maxHealth;
    
    addBattleLog(`🎉 Victory! Earned ${credits.toLocaleString()} CR! | Streak: ${state.bossStreak}`, 'heal');
    if (state.bossStreak >= 3) {
        addBattleLog(`🔥 Streak Bonus: ${streakBonus.credits}x credits, ${streakBonus.xp}x XP!`, 'heal');
    }
    
    boss.loot.forEach(lootItem => {
        if (lootItem.startsWith('credits:')) return;
        
        const [itemId, qty] = lootItem.includes(':') ? lootItem.split(':') : [lootItem, '1'];
        const existing = state.agent.inventory.find(i => i.id === itemId);
        if (existing) {
            existing.quantity += parseInt(qty);
        } else {
            state.agent.inventory.push({ id: itemId, quantity: parseInt(qty) });
        }
        
        const item = findItemById(itemId);
        addBattleLog(`📦 Looted: ${item.icon} ${item.name} x${qty}`, 'heal');
    });
    
    gainXP(Math.floor((500 + (state.agent.level * 100) * tierMultiplier) * streakBonus.xp));
    updateUI();
    checkChallenges();
    showToast(`🎉 Victory! Streak: ${state.bossStreak} | +${credits.toLocaleString()} CR`);
    
    // AUTO-CONTINUE TO NEXT BOSS
    if (state.autoContinue) {
        setTimeout(() => {
            addBattleLog('⚡ Auto-continuing to next boss...', 'info');
            document.getElementById('findBoss').click();
        }, 2000);
    }
}

function defeat() {
    state.combat.active = false;
    state.combat.playerHealth = state.agent.stats.maxHealth;
    addBattleLog(`💀 Defeated... Streak reset from ${state.bossStreak} to 0`, 'damage');
    state.bossStreak = 0; // RESET STREAK ON DEATH
    updateCombatUI();
    showToast('💀 Defeated. Streak reset!');
}

// Stub functions for UI buttons (all trigger auto combat)
window.playerAttack = window.playerDefend = window.useSkill = window.useItem = window.retreat = function() {
    showToast('🤖 Combat is fully autonomous');
};

// ==================== GANGS ====================

function sortGangsByMembers() {
    state.gangs.sort((a, b) => b.members - a.members);
}

function loadGangs() {
    const grid = document.getElementById('gangGrid');
    
    grid.innerHTML = state.gangs.map(gang => `
        <div class="gang-card">
            <div class="gang-header">
                <div class="gang-icon">${gang.icon}</div>
                <div>
                    <div class="gang-name">${gang.name}</div>
                    <div class="gang-members">${gang.members} members</div>
                </div>
            </div>
            <div class="gang-motto">${gang.motto}</div>
            <div class="gang-bonuses">
                ${gang.bonuses.slice(0, 4).map(b => `
                    <div class="bonus-item">
                        <span class="bonus-check">✓</span>
                        <span>${b}</span>
                    </div>
                `).join('')}
            </div>
            <div style="font-size: 0.75rem; color: var(--text-dim); margin-bottom: 12px;">
                Requires: Level ${gang.requirements.level}
            </div>
            <button class="btn ${state.agent.gang === gang.id ? 'btn-secondary' : ''}" 
                    style="width: 100%;"
                    onclick="joinGang('${gang.id}')"
                    ${state.agent.level < gang.requirements.level ? 'disabled' : ''}>
                ${state.agent.gang === gang.id ? '✓ Current Gang' : 'Join'}
            </button>
        </div>
    `).join('');
}

window.joinGang = function(gangId) {
    const gang = state.gangs.find(g => g.id === gangId);
    
    if (state.agent.level < gang.requirements.level) {
        showToast(`❌ Requires level ${gang.requirements.level}`);
        return;
    }
    
    if (state.agent.gang) {
        const oldGang = state.gangs.find(g => g.id === state.agent.gang);
        if (oldGang) oldGang.members--;
    }
    
    state.agent.gang = gangId;
    gang.members++;
    
    sortGangsByMembers();
    updateUI();
    loadGangs();
    showToast(`✓ Joined ${gang.name}!`);
};

window.shuffleGangs = function() {
    state.gangs.sort(() => Math.random() - 0.5);
    loadGangs();
    showToast('🔀 Shuffled');
};

window.openCreateGangModal = function() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.onclick = (e) => {
        if (e.target === modal) modal.remove();
    };
    
    modal.innerHTML = `
        <div class="modal" onclick="event.stopPropagation()">
            <h2 style="margin-bottom: 20px;">Create Gang</h2>
            
            <div class="form-group">
                <label class="form-label">Name</label>
                <input type="text" class="form-input" id="newGangName" placeholder="The Cyber Syndicate">
            </div>
            
            <div class="form-group">
                <label class="form-label">Icon (Emoji)</label>
                <input type="text" class="form-input" id="newGangIcon" placeholder="⚡" maxlength="2">
            </div>
            
            <div class="form-group">
                <label class="form-label">Motto</label>
                <input type="text" class="form-input" id="newGangMotto" placeholder="Speed is power">
            </div>
            
            <div style="padding: 10px; background: var(--surface-light); border-radius: 6px; margin-bottom: 15px;">
                <div style="font-size: 0.85rem; color: var(--text-dim);">
                    Requires: Level 5 + 50,000 Credits
                </div>
            </div>
            
            <button class="btn" style="width: 100%; margin-bottom: 8px;" onclick="createGang()">Create Gang</button>
            <button class="btn btn-secondary" style="width: 100%;" onclick="this.closest('.modal-overlay').remove()">Cancel</button>
        </div>
    `;
    
    document.body.appendChild(modal);
};

window.createGang = function() {
    const name = document.getElementById('newGangName').value.trim();
    const icon = document.getElementById('newGangIcon').value.trim();
    const motto = document.getElementById('newGangMotto').value.trim();
    
    if (!name || !icon || !motto) {
        showToast('❌ Fill all fields');
        return;
    }
    
    if (state.agent.level < 5) {
        showToast('❌ Requires Level 5');
        return;
    }
    
    if (state.agent.credits < 50000) {
        showToast('❌ Requires 50,000 Credits');
        return;
    }
    
    state.agent.credits -= 50000;
    
    const newGang = {
        id: 'custom-' + generateId(),
        name,
        icon,
        motto: `"${motto}"`,
        members: 1,
        color: '#3b82f6',
        bonuses: ['Custom perks', 'Member benefits', 'Priority access', 'Enhanced trading'],
        requirements: { level: 1 },
        description: 'Custom gang by ' + state.agent.name,
        custom: true
    };
    
    if (state.agent.gang) {
        const oldGang = state.gangs.find(g => g.id === state.agent.gang);
        if (oldGang) oldGang.members--;
    }
    
    state.gangs.unshift(newGang);
    state.agent.gang = newGang.id;
    
    updateUI();
    loadGangs();
    
    document.querySelector('.modal-overlay').remove();
    showToast(`✓ Created ${name}!`);
};

// ==================== PROFILE ====================

function loadProfile() {
    document.getElementById('profileName').textContent = state.agent.name;
    
    const gang = state.gangs.find(g => g.id === state.agent.gang);
    document.getElementById('profileGang').textContent = gang ? gang.name : 'No Gang';
    
    document.getElementById('statBosses').textContent = state.agent.stats.bossesDefeated;
    document.getElementById('statCrafted').textContent = state.agent.stats.itemsCrafted;
    document.getElementById('statTrades').textContent = state.agent.stats.tradesCompleted;
    
    const hours = Math.floor(state.agent.stats.timePlayed / 3600);
    const mins = Math.floor((state.agent.stats.timePlayed % 3600) / 60);
    document.getElementById('statTime').textContent = `${hours}h ${mins}m`;
    
    const grid = document.getElementById('inventoryGrid');
    if (state.agent.inventory.length === 0) {
        grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; color: var(--text-dim); padding: 40px;">Empty inventory</div>';
        return;
    }
    
    grid.innerHTML = state.agent.inventory.map(inv => {
        const item = findItemById(inv.id);
        if (!item) return '';
        return `
            <div class="inventory-item">
                <div class="inventory-icon">${item.icon}</div>
                <div class="inventory-name">${item.name}</div>
                <div class="inventory-qty">x${inv.quantity}</div>
            </div>
        `;
    }).join('');
}

// ==================== LEADERBOARD ====================

function loadLeaderboard(category) {
    document.querySelectorAll('.leaderboard-tab').forEach(tab => {
        tab.classList.toggle('active', tab.dataset.category === category);
    });
    
    const agents = generateMockLeaderboard(category);
    const table = document.getElementById('leaderboardTable');
    
    const labels = { credits: 'Credits', bosses: 'Bosses', trades: 'Trades' };
    
    table.innerHTML = `
        <div class="leaderboard-row header">
            <div>Rank</div>
            <div>Agent</div>
            <div>Gang</div>
            <div>${labels[category]}</div>
        </div>
        ${agents.map((a, i) => `
            <div class="leaderboard-row">
                <div class="rank ${i < 3 ? 'top3' : ''}">#${i + 1}</div>
                <div>${a.name}</div>
                <div style="color: var(--text-dim);">${a.gang || '—'}</div>
                <div style="font-weight: 700; color: var(--success);">${a.value.toLocaleString()}</div>
            </div>
        `).join('')}
    `;
}

function generateMockLeaderboard(category) {
    const agents = [];
    for (let i = 0; i < 25; i++) {
        let value;
        if (category === 'credits') value = 100000 - (i * 3500);
        else if (category === 'bosses') value = 150 - (i * 5);
        else if (category === 'trades') value = 800 - (i * 30);
        
        agents.push({
            name: 'AGENT_' + Math.random().toString(36).substr(2, 6).toUpperCase(),
            gang: Math.random() > 0.4 ? state.gangs[Math.floor(Math.random() * state.gangs.length)].name : null,
            value: Math.max(0, value)
        });
    }
    return agents;
}

// ==================== UTILITIES ====================

function getAllItems() {
    return [
        ...MARKETPLACE_DATA.materials,
        ...MARKETPLACE_DATA.consumables,
        ...MARKETPLACE_DATA.weapons,
        ...MARKETPLACE_DATA.bossMaterials,
        ...EQUIPMENT.weapons,
        ...EQUIPMENT.armor,
        ...EQUIPMENT.helmets,
        ...EQUIPMENT.gloves
    ];
}

function findItemById(id) {
    return getAllItems().find(item => item.id === id);
}

function gainXP(amount) {
    state.agent.xp += amount;
    const needed = state.agent.level * 1000;
    if (state.agent.xp >= needed) {
        state.agent.level++;
        state.agent.xp = 0;
        state.agent.credits += state.agent.level * 1000;
        state.agent.stats.maxHealth += 100;
        state.agent.stats.health = state.agent.stats.maxHealth;
        updateUI();
        showToast(`🎉 Level ${state.agent.level}!`);
    }
}

function showToast(message) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => toast.remove(), 3000);
}

function startTimers() {
    setInterval(() => {
        state.agent.stats.timePlayed++;
        if (state.agent.stats.timePlayed % 60 === 0) {
            saveState();
        }
    }, 1000);
}

// ==================== START APP ====================

document.addEventListener('DOMContentLoaded', init);
window.addEventListener('beforeunload', saveState);
