// THE UNDERCROFT - Professional Expansion
// 150+ items, loot crates, advanced bosses, skill trees

const MARKETPLACE_DATA = {
    // MATERIALS (50 total)
    materials: [
        // Tier 1 - Common
        { id: 'voidshards', name: 'Voidshards', tier: 'common', type: 'Raw Material', price: 150, icon: '◆', description: 'Crystallized fragments of pure darkness.', stackable: true },
        { id: 'steel-scraps', name: 'Steel Scraps', tier: 'common', type: 'Raw Material', price: 100, icon: '🔩', description: 'Salvaged metal from industrial wastes.', stackable: true },
        { id: 'bone-dust', name: 'Bone Dust', tier: 'common', type: 'Raw Material', price: 120, icon: '💀', description: 'Ground bones from ancient battlefields.', stackable: true },
        { id: 'gutterwax', name: 'Gutterwax', tier: 'common', type: 'Raw Material', price: 140, icon: '🕯️', description: 'Sticky residue scraped from drains.', stackable: true },
        { id: 'toxic-slime', name: 'Toxic Slime', tier: 'common', type: 'Raw Material', price: 155, icon: '🟩', description: 'Corrosive goo from mutated creatures.', stackable: true },
        { id: 'corpsefly-wings', name: 'Corpsefly Wings', tier: 'common', type: 'Raw Material', price: 130, icon: '🦋', description: 'Iridescent wings from scavenger insects.', stackable: true },
        { id: 'neon-algae', name: 'Neon Algae', tier: 'common', type: 'Raw Material', price: 165, icon: '🟢', description: 'Bioluminescent algae from toxic pools.', stackable: true },
        { id: 'rust-powder', name: 'Rust Powder', tier: 'common', type: 'Raw Material', price: 110, icon: '🟤', description: 'Fine oxidized metal particles.', stackable: true },
        { id: 'ember-ash', name: 'Ember Ash', tier: 'common', type: 'Raw Material', price: 125, icon: '🔥', description: 'Still-warm ash from burning coals.', stackable: true },
        { id: 'cave-moss', name: 'Cave Moss', tier: 'common', type: 'Raw Material', price: 135, icon: '🌱', description: 'Glowing moss from deep caverns.', stackable: true },
        
        // Tier 2 - Uncommon
        { id: 'gloomspore', name: 'Gloomspore', tier: 'uncommon', type: 'Raw Material', price: 200, icon: '🍄', description: 'Bioluminescent fungal spores.', stackable: true },
        { id: 'ashblood', name: 'Ashblood', tier: 'uncommon', type: 'Raw Material', price: 180, icon: '💧', description: 'Viscous crimson fluid from incinerated remains.', stackable: true },
        { id: 'rustwater', name: 'Rustwater', tier: 'uncommon', type: 'Raw Material', price: 160, icon: '🧪', description: 'Corrosive liquid from ancient ruins.', stackable: true },
        { id: 'paleflesh', name: 'Paleflesh', tier: 'uncommon', type: 'Raw Material', price: 220, icon: '🧬', description: 'Bio-synthetic tissue from underground vats.', stackable: true },
        { id: 'cinder-tears', name: 'Cinder Tears', tier: 'uncommon', type: 'Raw Material', price: 190, icon: '💎', description: 'Hardened droplets of molten sorrow.', stackable: true },
        { id: 'razorweed', name: 'Razorweed', tier: 'uncommon', type: 'Raw Material', price: 170, icon: '🌿', description: 'Impossibly sharp plant matter.', stackable: true },
        { id: 'fogbreath', name: 'Fogbreath', tier: 'uncommon', type: 'Raw Material', price: 200, icon: '💨', description: 'Bottled mist from the Eternal Grey.', stackable: true },
        { id: 'shadow-silk', name: 'Shadow Silk', tier: 'uncommon', type: 'Raw Material', price: 280, icon: '🕸️', description: 'Thread spun by void spiders.', stackable: true },
        { id: 'crimson-ore', name: 'Crimson Ore', tier: 'uncommon', type: 'Raw Material', price: 175, icon: '🔴', description: 'Blood-red mineral that pulses with heat.', stackable: true },
        { id: 'frost-crystal', name: 'Frost Crystal', tier: 'uncommon', type: 'Raw Material', price: 195, icon: '❄️', description: 'Eternally frozen crystal.', stackable: true },
        { id: 'thunder-stone', name: 'Thunder Stone', tier: 'uncommon', type: 'Raw Material', price: 210, icon: '⚡', description: 'Stone struck by perpetual lightning.', stackable: true },
        { id: 'void-glass', name: 'Void Glass', tier: 'uncommon', type: 'Raw Material', price: 240, icon: '🔷', description: 'Transparent material showing space between realities.', stackable: true },
        { id: 'blood-iron', name: 'Blood Iron', tier: 'uncommon', type: 'Raw Material', price: 230, icon: '🩸', description: 'Iron ore infused with life essence.', stackable: true },
        { id: 'dark-matter', name: 'Dark Matter', tier: 'uncommon', type: 'Raw Material', price: 260, icon: '⚫', description: 'Fragments of reality\'s shadow.', stackable: true },
        { id: 'soul-sand', name: 'Soul Sand', tier: 'uncommon', type: 'Raw Material', price: 215, icon: '⏳', description: 'Sand containing trapped spirits.', stackable: true },
        
        // Tier 3 - Rare
        { id: 'star-dust', name: 'Star Dust', tier: 'rare', type: 'Raw Material', price: 350, icon: '✨', description: 'Pulverized remnants of fallen stars.', stackable: true },
        { id: 'phoenix-ash', name: 'Phoenix Ash', tier: 'rare', type: 'Raw Material', price: 400, icon: '🔥', description: 'Ash from a reborn phoenix.', stackable: true },
        { id: 'moonstone-fragment', name: 'Moonstone Fragment', tier: 'rare', type: 'Raw Material', price: 325, icon: '🌙', description: 'Chunk of moon rock with mysterious properties.', stackable: true },
        { id: 'dragon-scale', name: 'Dragon Scale', tier: 'rare', type: 'Raw Material', price: 450, icon: '🐉', description: 'Iridescent scale from a void dragon.', stackable: true },
        { id: 'spirit-essence', name: 'Spirit Essence', tier: 'rare', type: 'Raw Material', price: 375, icon: '👻', description: 'Bottled essence of restless spirits.', stackable: true },
        { id: 'lava-core', name: 'Lava Core', tier: 'rare', type: 'Raw Material', price: 420, icon: '🌋', description: 'Solidified lava with molten center.', stackable: true },
        { id: 'prismatic-shard', name: 'Prismatic Shard', tier: 'rare', type: 'Raw Material', price: 480, icon: '🌈', description: 'Crystal that refracts all colors.', stackable: true },
        { id: 'void-pearl', name: 'Void Pearl', tier: 'rare', type: 'Raw Material', price: 510, icon: '⚪', description: 'Pearl formed in void depths.', stackable: true },
        { id: 'time-sand', name: 'Time Sand', tier: 'rare', type: 'Raw Material', price: 450, icon: '⏳', description: 'Sand from broken hourglasses.', stackable: true },
        { id: 'chaos-fragment', name: 'Chaos Fragment', tier: 'rare', type: 'Raw Material', price: 390, icon: '💥', description: 'Crystallized chaos energy.', stackable: true },
        { id: 'ethereal-silk', name: 'Ethereal Silk', tier: 'rare', type: 'Raw Material', price: 430, icon: '🌫️', description: 'Fabric from the spirit realm.', stackable: true },
        { id: 'obsidian-shard', name: 'Obsidian Shard', tier: 'rare', type: 'Raw Material', price: 360, icon: '⬛', description: 'Volcanic glass sharp as thought.', stackable: true },
        { id: 'celestial-ore', name: 'Celestial Ore', tier: 'rare', type: 'Raw Material', price: 470, icon: '⭐', description: 'Metal from meteorites.', stackable: true },
        { id: 'quantum-dust', name: 'Quantum Dust', tier: 'rare', type: 'Raw Material', price: 490, icon: '🔬', description: 'Matter existing in multiple states.', stackable: true },
        { id: 'nightmare-fuel', name: 'Nightmare Fuel', tier: 'rare', type: 'Raw Material', price: 410, icon: '😱', description: 'Condensed fear and terror.', stackable: true },
        
        // Tier 4 - Epic
        { id: 'pure-light', name: 'Pure Light', tier: 'epic', type: 'Raw Material', price: 700, icon: '💡', description: 'Bottled pure light from before creation.', stackable: true },
        { id: 'reality-fragment', name: 'Reality Fragment', tier: 'epic', type: 'Raw Material', price: 850, icon: '🔮', description: 'Piece of the fabric of reality.', stackable: true },
        { id: 'divine-essence', name: 'Divine Essence', tier: 'epic', type: 'Raw Material', price: 920, icon: '✨', description: 'Essence from divine beings.', stackable: true },
        { id: 'void-heart', name: 'Void Heart', tier: 'epic', type: 'Raw Material', price: 880, icon: '🖤', description: 'Core of absolute nothingness.', stackable: true },
        { id: 'cosmic-dust', name: 'Cosmic Dust', tier: 'epic', type: 'Raw Material', price: 750, icon: '🌌', description: 'Dust from the birth of universes.', stackable: true },
        { id: 'infinity-shard', name: 'Infinity Shard', tier: 'epic', type: 'Raw Material', price: 1000, icon: '♾️', description: 'Fragment of infinite power.', stackable: true },
        { id: 'primordial-ooze', name: 'Primordial Ooze', tier: 'epic', type: 'Raw Material', price: 780, icon: '🟣', description: 'Matter from before time.', stackable: true },
        { id: 'god-blood', name: 'God Blood', tier: 'epic', type: 'Raw Material', price: 950, icon: '💉', description: 'Blood of forgotten deities.', stackable: true },
        { id: 'antimatter', name: 'Antimatter', tier: 'epic', type: 'Raw Material', price: 1100, icon: '⚛️', description: 'Opposite of all matter.', stackable: true },
        { id: 'eternal-flame', name: 'Eternal Flame', tier: 'epic', type: 'Raw Material', price: 820, icon: '🔥', description: 'Fire that never dies.', stackable: true }
    ],

    // CONSUMABLES (60 total)
    consumables: [
        // Healing Items
        { id: 'minor-health-potion', name: 'Minor Health Potion', tier: 'common', type: 'Healing', price: 500, icon: '🧪', description: 'Restores 100 HP.', effects: ['HP +100'], stackable: true },
        { id: 'health-potion', name: 'Health Potion', tier: 'uncommon', type: 'Healing', price: 1200, icon: '🧪', description: 'Restores 250 HP.', effects: ['HP +250'], stackable: true },
        { id: 'major-health-potion', name: 'Major Health Potion', tier: 'rare', type: 'Healing', price: 2500, icon: '🧪', description: 'Restores 500 HP.', effects: ['HP +500'], stackable: true },
        { id: 'super-health-potion', name: 'Super Health Potion', tier: 'epic', type: 'Healing', price: 4000, icon: '🧪', description: 'Restores 1000 HP.', effects: ['HP +1000'], stackable: true },
        { id: 'full-restore', name: 'Full Restore', tier: 'epic', type: 'Healing', price: 5000, icon: '💊', description: 'Fully restores HP.', effects: ['HP Full'], stackable: true },
        { id: 'regeneration-salve', name: 'Regeneration Salve', tier: 'rare', type: 'Healing', price: 2200, icon: '🌿', description: 'Slowly regenerates health over time.', effects: ['HP Regen +10/sec', 'Duration: 2min'], stackable: true },
        { id: 'life-elixir', name: 'Life Elixir', tier: 'epic', type: 'Healing', price: 6000, icon: '💚', description: 'Massive instant healing.', effects: ['HP +1500', 'HP Regen +5/sec'], stackable: true },
        { id: 'blood-vial', name: 'Blood Vial', tier: 'uncommon', type: 'Healing', price: 1500, icon: '🩸', description: 'Vampiric healing.', effects: ['HP +200', 'Lifesteal +10%'], stackable: true },
        
        // Energy Items
        { id: 'energy-drink', name: 'Void Energy Drink', tier: 'common', type: 'Energy', price: 800, icon: '🥤', description: 'Restores stamina.', effects: ['Energy +50'], stackable: true },
        { id: 'mana-potion', name: 'Mana Potion', tier: 'uncommon', type: 'Energy', price: 1500, icon: '🔵', description: 'Restores magical energy.', effects: ['Mana +100'], stackable: true },
        { id: 'super-mana-potion', name: 'Super Mana Potion', tier: 'rare', type: 'Energy', price: 3000, icon: '🔵', description: 'Restores large mana.', effects: ['Mana +300'], stackable: true },
        { id: 'stamina-potion', name: 'Stamina Potion', tier: 'uncommon', type: 'Energy', price: 1300, icon: '⚡', description: 'Restores stamina.', effects: ['Stamina +150'], stackable: true },
        { id: 'void-tonic', name: 'Void Tonic', tier: 'epic', type: 'Energy', price: 4800, icon: '⚫', description: 'Harness void power.', effects: ['Void Power +100', 'Mana Regen +20/sec'], stackable: true },
        
        // Combat Buffs
        { id: 'rage-pill', name: 'Rage Pill', tier: 'uncommon', type: 'Combat', price: 1800, icon: '💊', description: 'Pure adrenaline.', effects: ['Attack +20%', 'Defense -10%'], stackable: true },
        { id: 'strength-potion', name: 'Strength Potion', tier: 'rare', type: 'Combat', price: 2800, icon: '💪', description: 'Increases physical strength.', effects: ['Strength +40%', 'Damage +25%'], stackable: true },
        { id: 'berserker-brew', name: 'Berserker Brew', tier: 'epic', type: 'Combat', price: 5500, icon: '😡', description: 'Enter berserker rage.', effects: ['Damage +80%', 'Defense -30%', 'HP Drain'], stackable: true },
        { id: 'titan-strength', name: 'Titan Strength', tier: 'legendary', type: 'Combat', price: 11000, icon: '⚡', description: 'Strength of titans.', effects: ['Strength +100%', 'Damage +60%'], stackable: true },
        { id: 'critical-strike-potion', name: 'Critical Strike Potion', tier: 'rare', type: 'Combat', price: 2900, icon: '🎯', description: 'Increases critical hits.', effects: ['Crit Chance +40%', 'Crit Damage +30%'], stackable: true },
        { id: 'bleeding-star', name: 'Bleeding Star', tier: 'uncommon', type: 'Combat', price: 2700, icon: '⭐', description: 'Boosts combat prowess.', effects: ['Damage +30%', 'Crit Damage +25%'], stackable: true },
        { id: 'warlord-elixir', name: 'Warlord Elixir', tier: 'epic', type: 'Combat', price: 6200, icon: '⚔️', description: 'Ultimate combat enhancement.', effects: ['All Combat Stats +35%'], stackable: true },
        
        // Defense Buffs
        { id: 'shield-potion', name: 'Shield Potion', tier: 'rare', type: 'Defense', price: 3200, icon: '🛡️', description: 'Creates energy shield.', effects: ['Shield +200', 'Duration: 30s'], stackable: true },
        { id: 'fortify-potion', name: 'Fortify Potion', tier: 'rare', type: 'Defense', price: 2600, icon: '🏰', description: 'Hardens skin.', effects: ['Defense +50%', 'Knockback Resist'], stackable: true },
        { id: 'iron-skin', name: 'Iron Skin Potion', tier: 'epic', type: 'Defense', price: 5000, icon: '🛡️', description: 'Skin becomes like iron.', effects: ['Defense +70%', 'Damage Reduction +40%'], stackable: true },
        { id: 'guardian-blessing', name: 'Guardian Blessing', tier: 'legendary', type: 'Defense', price: 10000, icon: '🛡️', description: 'Divine protection.', effects: ['Defense +100%', 'Immunity: Stun'], stackable: true },
        
        // Speed Buffs
        { id: 'haste-elixir', name: 'Haste Elixir', tier: 'uncommon', type: 'Speed', price: 2100, icon: '⚡', description: 'Move faster.', effects: ['Speed +50%', 'Attack Speed +30%'], stackable: true },
        { id: 'speed-serum', name: 'Speed Serum', tier: 'uncommon', type: 'Speed', price: 1700, icon: '💨', description: 'Incredible speed.', effects: ['Movement Speed +60%'], stackable: true },
        { id: 'lightning-extract', name: 'Lightning Extract', tier: 'rare', type: 'Speed', price: 3400, icon: '⚡', description: 'Move like lightning.', effects: ['Speed +80%', 'Dodge +30%'], stackable: true },
        { id: 'time-acceleration', name: 'Time Acceleration', tier: 'epic', type: 'Speed', price: 7000, icon: '⏱️', description: 'Bend time itself.', effects: ['Speed +120%', 'Double Actions'], stackable: true },
        
        // Utility
        { id: 'antidote', name: 'Universal Antidote', tier: 'uncommon', type: 'Cure', price: 1100, icon: '💚', description: 'Cures all poisons.', effects: ['Cure Poison', 'Cure Toxin'], stackable: true },
        { id: 'clarity-potion', name: 'Clarity Potion', tier: 'uncommon', type: 'Mental', price: 1400, icon: '🧠', description: 'Clears the mind.', effects: ['Focus +50%', 'Confusion Immunity'], stackable: true },
        { id: 'invisibility-potion', name: 'Invisibility Potion', tier: 'epic', type: 'Stealth', price: 4500, icon: '👤', description: 'Become invisible.', effects: ['Invisible', 'Duration: 60s'], stackable: true },
        { id: 'shadow-essence', name: 'Shadow Essence', tier: 'epic', type: 'Stealth', price: 5200, icon: '🌑', description: 'Become one with shadows.', effects: ['Stealth +90%', 'Shadow Form'], stackable: true },
        { id: 'phase-serum', name: 'Phase Serum', tier: 'rare', type: 'Utility', price: 3800, icon: '👻', description: 'Phase through matter.', effects: ['Intangible', 'Duration: 15s'], stackable: true },
        
        // Resistance Potions
        { id: 'fire-resistance-potion', name: 'Fire Resistance', tier: 'uncommon', type: 'Resistance', price: 1600, icon: '🔥', description: 'Resist fire damage.', effects: ['Fire Resist +50%'], stackable: true },
        { id: 'ice-resistance-potion', name: 'Ice Resistance', tier: 'uncommon', type: 'Resistance', price: 1600, icon: '❄️', description: 'Resist ice damage.', effects: ['Ice Resist +50%'], stackable: true },
        { id: 'lightning-resistance', name: 'Lightning Resistance', tier: 'uncommon', type: 'Resistance', price: 1600, icon: '⚡', description: 'Resist lightning.', effects: ['Lightning Resist +50%'], stackable: true },
        { id: 'poison-resistance', name: 'Poison Resistance', tier: 'uncommon', type: 'Resistance', price: 1500, icon: '☠️', description: 'Resist poison.', effects: ['Poison Resist +60%'], stackable: true },
        { id: 'elemental-ward', name: 'Elemental Ward', tier: 'rare', type: 'Resistance', price: 4200, icon: '🌈', description: 'Resist all elements.', effects: ['All Resist +40%'], stackable: true },
        
        // Special Potions
        { id: 'experience-booster', name: 'Experience Booster', tier: 'rare', type: 'Boost', price: 3500, icon: '📈', description: 'Doubles XP.', effects: ['XP +100%', 'Duration: 1h'], stackable: true },
        { id: 'luck-potion', name: 'Luck Potion', tier: 'rare', type: 'Boost', price: 3000, icon: '🍀', description: 'Increases luck.', effects: ['Drop Rate +30%', 'Crit Chance +20%'], stackable: true },
        { id: 'treasure-hunter', name: 'Treasure Hunter Elixir', tier: 'epic', type: 'Boost', price: 6500, icon: '💎', description: 'Find rare items.', effects: ['Drop Rate +50%', 'Rare Items +30%'], stackable: true },
        { id: 'skill-boost', name: 'Skill Point Booster', tier: 'epic', type: 'Boost', price: 8000, icon: '📊', description: 'Gain extra skill points.', effects: ['Skill Points +5'], stackable: true },
        
        // Legendary Consumables
        { id: 'resurrection-stone', name: 'Resurrection Stone', tier: 'legendary', type: 'Revival', price: 10000, icon: '💎', description: 'Revive upon death.', effects: ['Auto-Revive', 'One-Time Use'], stackable: true },
        { id: 'phoenix-elixir', name: 'Phoenix Elixir', tier: 'legendary', type: 'Revival', price: 9500, icon: '🔥', description: 'Rise from ashes.', effects: ['Auto-Revive 50% HP', 'Burn Aura'], stackable: true },
        { id: 'divine-blessing', name: 'Divine Blessing', tier: 'legendary', type: 'Buff', price: 12000, icon: '✨', description: 'Blessed by gods.', effects: ['All Stats +25%', 'Duration: 5min'], stackable: true },
        { id: 'dragon-blood', name: 'Dragon Blood', tier: 'epic', type: 'Power', price: 6000, icon: '🐉', description: 'Blood of ancient dragons.', effects: ['All Stats +30%', 'Dragon Aura'], stackable: true },
        { id: 'god-mode', name: 'Temporary Godhood', tier: 'legendary', type: 'Ultimate', price: 20000, icon: '👑', description: 'Become a god temporarily.', effects: ['All Stats +200%', 'Invulnerable', 'Duration: 30s'], stackable: true },
        { id: 'chaos-vial', name: 'Chaos Vial', tier: 'epic', type: 'Random', price: 3800, icon: '💥', description: 'Unpredictable effects.', effects: ['Random Effect'], stackable: true },
        { id: 'evolution-serum', name: 'Evolution Serum', tier: 'legendary', type: 'Permanent', price: 15000, icon: '🧬', description: 'Permanently evolve stats.', effects: ['Random Stat +10 (Permanent)'], stackable: true },
        
        // Combat Stims
        { id: 'nightvein-serum', name: 'Nightvein Serum', tier: 'uncommon', type: 'Combat Stim', price: 2500, icon: '💉', description: 'Accelerates synaptic response.', effects: ['Speed +35%', 'Reaction +40%'], stackable: true },
        { id: 'tomblight-extract', name: 'Tomblight Extract', tier: 'uncommon', type: 'Medical Stim', price: 3000, icon: '🧪', description: 'Rapid healing serum.', effects: ['HP Regen +8/sec', 'Healing +50%'], stackable: true },
        { id: 'wraithsmoke', name: 'Wraithsmoke', tier: 'uncommon', type: 'Stealth Stim', price: 2800, icon: '🌫️', description: 'Become translucent.', effects: ['Evasion +45%', 'Phase Shift'], stackable: true },
        { id: 'battle-fury', name: 'Battle Fury Injection', tier: 'rare', type: 'Combat Stim', price: 4200, icon: '💉', description: 'Unleash fury.', effects: ['Damage +45%', 'Attack Speed +35%'], stackable: true },
        { id: 'assassin-serum', name: 'Assassin Serum', tier: 'epic', type: 'Combat Stim', price: 7500, icon: '🗡️', description: 'Perfect for silent kills.', effects: ['Crit Chance +60%', 'Stealth +80%'], stackable: true },
        { id: 'immortal-essence', name: 'Immortal Essence', tier: 'legendary', type: 'Ultimate Stim', price: 18000, icon: '♾️', description: 'Transcend mortality.', effects: ['Cannot Die', 'Duration: 20s'], stackable: true },
        
        // Utility Items
        { id: 'teleport-scroll', name: 'Teleport Scroll', tier: 'rare', type: 'Utility', price: 2500, icon: '📜', description: 'Instant teleport.', effects: ['Escape Battle'], stackable: true },
        { id: 'summon-scroll', name: 'Summon Scroll', tier: 'epic', type: 'Utility', price: 5000, icon: '📜', description: 'Summon ally.', effects: ['Summon Minion'], stackable: true },
        { id: 'time-rewind', name: 'Time Rewind Crystal', tier: 'legendary', type: 'Utility', price: 16000, icon: '⏮️', description: 'Undo last action.', effects: ['Rewind Time 10s'], stackable: true }
    ],

    // ARMOR (30 pieces)
    armor: [
        // Chest Armor
        { id: 'leather-vest', name: 'Leather Vest', tier: 'common', type: 'Chest Armor', slot: 'chest', price: 2000, icon: '🦺', defense: 10, description: 'Basic protection.', craftable: true, recipe: ['paleflesh:5', 'gutterwax:3'] },
        { id: 'chainmail', name: 'Chainmail Armor', tier: 'uncommon', type: 'Chest Armor', slot: 'chest', price: 4500, icon: '⛓️', defense: 18, description: 'Interlocking metal rings.', craftable: true, recipe: ['steel-scraps:20', 'blood-iron:5'] },
        { id: 'steel-plate', name: 'Steel Plate Armor', tier: 'uncommon', type: 'Chest Armor', slot: 'chest', price: 8000, icon: '🛡️', defense: 25, description: 'Heavy plated armor.', craftable: true, recipe: ['voidshards:15', 'rustwater:10', 'cinder-tears:5'] },
        { id: 'shadow-armor', name: 'Shadow Armor', tier: 'rare', type: 'Chest Armor', slot: 'chest', price: 12000, icon: '🌑', defense: 35, description: 'Armor woven from shadows.', craftable: true, recipe: ['shadow-silk:10', 'dark-matter:5'] },
        { id: 'dragon-scale-armor', name: 'Dragon Scale Armor', tier: 'epic', type: 'Chest Armor', slot: 'chest', price: 25000, icon: '🐉', defense: 50, description: 'Scales from ancient dragons.', craftable: true, recipe: ['dragon-scale:15', 'lava-core:5'] },
        { id: 'celestial-plate', name: 'Celestial Plate', tier: 'legendary', type: 'Chest Armor', slot: 'chest', price: 40000, icon: '⭐', defense: 70, description: 'Armor blessed by the stars.', craftable: true, recipe: ['celestial-ore:20', 'divine-essence:3'] },
        
        // Helmets
        { id: 'iron-helm', name: 'Iron Helmet', tier: 'common', type: 'Helmet', slot: 'head', price: 1500, icon: '⛑️', defense: 5, description: 'Protects your head.', craftable: true, recipe: ['rustwater:5', 'voidshards:3'] },
        { id: 'knight-helm', name: 'Knight Helmet', tier: 'uncommon', type: 'Helmet', slot: 'head', price: 3500, icon: '👑', defense: 12, description: 'Noble protection.', craftable: true, recipe: ['steel-scraps:10', 'crimson-ore:3'] },
        { id: 'shadow-hood', name: 'Shadow Hood', tier: 'rare', type: 'Helmet', slot: 'head', price: 7000, icon: '🎭', defense: 18, description: 'Conceals identity.', craftable: true, recipe: ['shadow-silk:5', 'void-glass:2'] },
        { id: 'dragon-helm', name: 'Dragon Helm', tier: 'epic', type: 'Helmet', slot: 'head', price: 15000, icon: '🐲', defense: 28, description: 'Shaped like a dragon.', craftable: true, recipe: ['dragon-scale:8', 'phoenix-ash:3'] },
        { id: 'crown-of-gods', name: 'Crown of Gods', tier: 'legendary', type: 'Helmet', slot: 'head', price: 30000, icon: '👑', defense: 40, description: 'Crown worn by deities.', craftable: true, recipe: ['divine-essence:5', 'pure-light:3'] },
        
        // Gloves
        { id: 'combat-gloves', name: 'Combat Gloves', tier: 'common', type: 'Gloves', slot: 'hands', price: 1000, icon: '🧤', damage: 5, description: 'Reinforced gloves.', craftable: true, recipe: ['paleflesh:3', 'razorweed:2'] },
        { id: 'gauntlets', name: 'Steel Gauntlets', tier: 'uncommon', type: 'Gloves', slot: 'hands', price: 3000, icon: '✊', damage: 10, defense: 8, description: 'Heavy metal gloves.', craftable: true, recipe: ['steel-scraps:8', 'blood-iron:3'] },
        { id: 'assassin-gloves', name: 'Assassin Gloves', tier: 'rare', type: 'Gloves', slot: 'hands', price: 6000, icon: '🥷', damage: 18, description: 'Silent and deadly.', craftable: true, recipe: ['shadow-silk:4', 'nightmare-fuel:2'] },
        { id: 'titan-gauntlets', name: 'Titan Gauntlets', tier: 'epic', type: 'Gloves', slot: 'hands', price: 12000, icon: '💪', damage: 30, description: 'Crush anything.', craftable: true, recipe: ['lava-core:3', 'celestial-ore:5'] },
        { id: 'infinity-gauntlets', name: 'Infinity Gauntlets', tier: 'legendary', type: 'Gloves', slot: 'hands', price: 25000, icon: '💎', damage: 45, description: 'Ultimate power.', craftable: true, recipe: ['infinity-shard:1', 'reality-fragment:2'] },
        
        // Boots
        { id: 'leather-boots', name: 'Leather Boots', tier: 'common', type: 'Boots', slot: 'legs', price: 1200, icon: '👢', defense: 4, description: 'Basic footwear.', craftable: true, recipe: ['paleflesh:4', 'gutterwax:2'] },
        { id: 'steel-boots', name: 'Steel Boots', tier: 'uncommon', type: 'Boots', slot: 'legs', price: 2800, icon: '🥾', defense: 10, description: 'Heavy boots.', craftable: true, recipe: ['steel-scraps:10', 'rustwater:4'] },
        { id: 'shadow-boots', name: 'Shadow Boots', tier: 'rare', type: 'Boots', slot: 'legs', price: 5500, icon: '👟', defense: 16, description: 'Silent steps.', craftable: true, recipe: ['shadow-silk:6', 'soul-sand:3'] },
        { id: 'dragon-boots', name: 'Dragon Boots', tier: 'epic', type: 'Boots', slot: 'legs', price: 11000, icon: '🦶', defense: 25, description: 'Tread on anything.', craftable: true, recipe: ['dragon-scale:10', 'lava-core:2'] },
        { id: 'hermes-boots', name: 'Hermes Boots', tier: 'legendary', type: 'Boots', slot: 'legs', price: 22000, icon: '⚡', defense: 35, description: 'Speed of gods.', effects: ['Speed +50%'], craftable: true, recipe: ['divine-essence:4', 'time-sand:5'] },
        
        // Accessories
        { id: 'health-ring', name: 'Ring of Health', tier: 'uncommon', type: 'Accessory', slot: 'accessory', price: 4000, icon: '💍', description: 'Increases max HP.', effects: ['Max HP +200'] },
        { id: 'strength-amulet', name: 'Strength Amulet', tier: 'rare', type: 'Accessory', slot: 'accessory', price: 8000, icon: '📿', description: 'Boosts strength.', effects: ['Strength +25%'] },
        { id: 'magic-pendant', name: 'Magic Pendant', tier: 'rare', type: 'Accessory', slot: 'accessory', price: 7500, icon: '🔮', description: 'Amplifies magic.', effects: ['Magic Power +30%'] },
        { id: 'vampire-fang', name: 'Vampire Fang Necklace', tier: 'epic', type: 'Accessory', slot: 'accessory', price: 15000, icon: '🦷', description: 'Lifesteal power.', effects: ['Lifesteal +15%'] },
        { id: 'phoenix-feather', name: 'Phoenix Feather Charm', tier: 'epic', type: 'Accessory', slot: 'accessory', price: 18000, icon: '🪶', description: 'Revive on death.', effects: ['Auto-Revive: 1HP'] },
        { id: 'infinity-stone', name: 'Infinity Stone', tier: 'legendary', type: 'Accessory', slot: 'accessory', price: 35000, icon: '💎', description: 'Infinite power.', effects: ['All Stats +20%', 'Mana Unlimited'] },
        { id: 'time-watch', name: 'Chronos Watch', tier: 'legendary', type: 'Accessory', slot: 'accessory', price: 32000, icon: '⌚', description: 'Control time.', effects: ['Time Slow +30%', 'Cooldown -50%'] },
        { id: 'shield-core', name: 'Shield Core', tier: 'epic', type: 'Accessory', slot: 'accessory', price: 16000, icon: '🛡️', description: 'Energy shield.', effects: ['Shield: 300', 'Shield Regen'] },
        { id: 'lucky-charm', name: 'Lucky Charm', tier: 'rare', type: 'Accessory', slot: 'accessory', price: 9000, icon: '🍀', description: 'Increases luck.', effects: ['Luck +40%', 'Crit Chance +15%'] }
    ]
};

// LOOT CRATES (10 tiers)
const LOOT_CRATES = [
    { id: 'common-crate', name: 'Common Crate', tier: 'common', icon: '📦', price: 1000, description: 'Basic loot crate.', color: '#9CA3AF' },
    { id: 'uncommon-crate', name: 'Uncommon Crate', tier: 'uncommon', icon: '📦', price: 2500, description: 'Better chances.', color: '#10B981' },
    { id: 'rare-crate', name: 'Rare Crate', tier: 'rare', icon: '🎁', price: 5000, description: 'Rare items inside.', color: '#3B82F6' },
    { id: 'epic-crate', name: 'Epic Crate', tier: 'epic', icon: '🎁', price: 10000, description: 'Epic rewards.', color: '#A855F7' },
    { id: 'legendary-crate', name: 'Legendary Crate', tier: 'legendary', icon: '💎', price: 25000, description: 'Legendary items.', color: '#F59E0B' },
    { id: 'mythic-crate', name: 'Mythic Crate', tier: 'mythic', icon: '🔮', price: 50000, description: 'Mythic treasures.', color: '#EF4444' },
    { id: 'boss-crate', name: 'Boss Crate', tier: 'epic', icon: '👹', price: 15000, description: 'Boss materials.', color: '#DC2626' },
    { id: 'weapon-crate', name: 'Weapon Crate', tier: 'rare', icon: '⚔️', price: 7500, description: 'Weapons only.', color: '#6366F1' },
    { id: 'armor-crate', name: 'Armor Crate', tier: 'rare', icon: '🛡️', price: 7500, description: 'Armor pieces.', color: '#8B5CF6' },
    { id: 'skill-crate', name: 'Skill Crate', tier: 'epic', icon: '📊', price: 12000, description: 'Skill points inside.', color: '#14B8A6' }
];

// SKILL TREE DATA
const SKILL_TREE = {
    combat: [
        { id: 'strength1', name: 'Strength I', tier: 1, cost: 1, description: 'Increases damage by 5%', effect: { damage: 1.05 }, requires: [] },
        { id: 'strength2', name: 'Strength II', tier: 2, cost: 2, description: 'Increases damage by 10%', effect: { damage: 1.10 }, requires: ['strength1'] },
        { id: 'strength3', name: 'Strength III', tier: 3, cost: 3, description: 'Increases damage by 15%', effect: { damage: 1.15 }, requires: ['strength2'] },
        { id: 'critical1', name: 'Critical Strike I', tier: 1, cost: 1, description: 'Crit chance +5%', effect: { crit_chance: 5 }, requires: [] },
        { id: 'critical2', name: 'Critical Strike II', tier: 2, cost: 2, description: 'Crit chance +10%', effect: { crit_chance: 10 }, requires: ['critical1'] },
        { id: 'berserker', name: 'Berserker', tier: 3, cost: 4, description: 'Low HP = High Damage', effect: { berserker: true }, requires: ['strength3'] },
        { id: 'execute', name: 'Execute', tier: 4, cost: 5, description: 'Bonus damage vs low HP enemies', effect: { execute: 1.5 }, requires: ['critical2', 'strength3'] }
    ],
    defense: [
        { id: 'vitality1', name: 'Vitality I', tier: 1, cost: 1, description: 'Max HP +50', effect: { max_hp: 50 }, requires: [] },
        { id: 'vitality2', name: 'Vitality II', tier: 2, cost: 2, description: 'Max HP +100', effect: { max_hp: 100 }, requires: ['vitality1'] },
        { id: 'vitality3', name: 'Vitality III', tier: 3, cost: 3, description: 'Max HP +200', effect: { max_hp: 200 }, requires: ['vitality2'] },
        { id: 'armor1', name: 'Armor I', tier: 1, cost: 1, description: 'Defense +5%', effect: { defense: 1.05 }, requires: [] },
        { id: 'armor2', name: 'Armor II', tier: 2, cost: 2, description: 'Defense +10%', effect: { defense: 1.10 }, requires: ['armor1'] },
        { id: 'regeneration', name: 'Regeneration', tier: 3, cost: 4, description: 'HP regen +5/sec', effect: { regen: 5 }, requires: ['vitality2'] },
        { id: 'iron_will', name: 'Iron Will', tier: 4, cost: 5, description: 'Cannot be stunned', effect: { stun_immune: true }, requires: ['vitality3', 'armor2'] }
    ],
    utility: [
        { id: 'speed1', name: 'Speed I', tier: 1, cost: 1, description: 'Movement +5%', effect: { speed: 1.05 }, requires: [] },
        { id: 'speed2', name: 'Speed II', tier: 2, cost: 2, description: 'Movement +10%', effect: { speed: 1.10 }, requires: ['speed1'] },
        { id: 'luck1', name: 'Luck I', tier: 1, cost: 1, description: 'Drop rate +5%', effect: { drop_rate: 1.05 }, requires: [] },
        { id: 'luck2', name: 'Luck II', tier: 2, cost: 2, description: 'Drop rate +10%', effect: { drop_rate: 1.10 }, requires: ['luck1'] },
        { id: 'merchant', name: 'Merchant', tier: 2, cost: 2, description: 'Shop prices -10%', effect: { shop_discount: 0.9 }, requires: [] },
        { id: 'treasure_hunter', name: 'Treasure Hunter', tier: 3, cost: 4, description: 'Rare items +20%', effect: { rare_drop: 1.2 }, requires: ['luck2'] },
        { id: 'wealthy', name: 'Wealthy', tier: 3, cost: 3, description: 'Credits +15%', effect: { credit_bonus: 1.15 }, requires: ['merchant'] }
    ],
    magic: [
        { id: 'magic_power1', name: 'Magic Power I', tier: 1, cost: 1, description: 'Magic damage +5%', effect: { magic_damage: 1.05 }, requires: [] },
        { id: 'magic_power2', name: 'Magic Power II', tier: 2, cost: 2, description: 'Magic damage +10%', effect: { magic_damage: 1.10 }, requires: ['magic_power1'] },
        { id: 'mana_pool1', name: 'Mana Pool I', tier: 1, cost: 1, description: 'Max Mana +50', effect: { max_mana: 50 }, requires: [] },
        { id: 'mana_pool2', name: 'Mana Pool II', tier: 2, cost: 2, description: 'Max Mana +100', effect: { max_mana: 100 }, requires: ['mana_pool1'] },
        { id: 'spell_caster', name: 'Spell Caster', tier: 3, cost: 4, description: 'Cast speed +20%', effect: { cast_speed: 1.2 }, requires: ['magic_power2', 'mana_pool2'] },
        { id: 'archmage', name: 'Archmage', tier: 4, cost: 5, description: 'All magic +30%', effect: { magic_all: 1.3 }, requires: ['spell_caster'] }
    ]
};

// EXPANDED BOSS DATABASE (50 bosses)
const BOSSES = [
    // Common Tier (15 bosses)
    { id: 'trash-golem', name: 'Trash Golem', tier: 'common', icon: '🗑️', health: 800, description: 'Animated junk pile.', abilities: ['Trash Toss', 'Rusty Strike'], mechanics: ['basic_attack'], loot: ['steel-scraps:10', 'common-crate:1', 'credits:500-1000'] },
    { id: 'sewer-rat', name: 'Giant Sewer Rat', tier: 'common', icon: '🐀', health: 700, description: 'Oversized rodent.', abilities: ['Bite', 'Disease'], mechanics: ['poison'], loot: ['bone-dust:8', 'common-crate:1', 'credits:400-900'] },
    { id: 'rouge-bot', name: 'Rogue Bot', tier: 'common', icon: '🤖', health: 900, description: 'Malfunctioning drone.', abilities: ['Laser Shot', 'Self-Repair'], mechanics: ['heal'], loot: ['steel-scraps:12', 'common-crate:1', 'credits:600-1200'] },
    { id: 'toxic-ooze', name: 'Toxic Ooze', tier: 'common', icon: '🟢', health: 750, description: 'Corrosive blob.', abilities: ['Acid Spit', 'Engulf'], mechanics: ['poison', 'slow'], loot: ['toxic-slime:15', 'common-crate:1', 'credits:500-1000'] },
    { id: 'shadow-stalker', name: 'Shadow Stalker', tier: 'common', icon: '👤', health: 850, description: 'Lurks in darkness.', abilities: ['Ambush', 'Shadow Step'], mechanics: ['teleport'], loot: ['shadow-silk:5', 'common-crate:1', 'credits:550-1100'] },
    { id: 'ice-sprite', name: 'Ice Sprite', tier: 'common', icon: '❄️', health: 700, description: 'Frost fairy.', abilities: ['Ice Bolt', 'Freeze'], mechanics: ['freeze'], loot: ['frost-crystal:6', 'common-crate:1', 'credits:450-950'] },
    { id: 'fire-imp', name: 'Fire Imp', tier: 'common', icon: '🔥', health: 750, description: 'Small flame demon.', abilities: ['Fireball', 'Burn'], mechanics: ['burn'], loot: ['phoenix-ash:5', 'common-crate:1', 'credits:500-1000'] },
    { id: 'rock-golem', name: 'Rock Golem', tier: 'common', icon: '🪨', health: 1000, description: 'Slow but tough.', abilities: ['Rock Throw', 'Harden'], mechanics: ['armor_buff'], loot: ['crimson-ore:8', 'common-crate:1', 'credits:600-1200'] },
    { id: 'ghost-scout', name: 'Ghost Scout', tier: 'common', icon: '👻', health: 650, description: 'Wandering spirit.', abilities: ['Phase', 'Life Drain'], mechanics: ['lifesteal'], loot: ['spirit-essence:6', 'common-crate:1', 'credits:400-900'] },
    { id: 'corrupted-wolf', name: 'Corrupted Wolf', tier: 'common', icon: '🐺', health: 800, description: 'Mutated canine.', abilities: ['Savage Bite', 'Howl'], mechanics: ['buff_allies'], loot: ['bone-dust:10', 'common-crate:1', 'credits:500-1000'] },
    { id: 'swamp-thing', name: 'Swamp Thing', tier: 'common', icon: '🌿', health: 780, description: 'Bog creature.', abilities: ['Vine Whip', 'Root'], mechanics: ['stun'], loot: ['razorweed:8', 'common-crate:1', 'credits:480-980'] },
    { id: 'cave-bat', name: 'Giant Cave Bat', tier: 'common', icon: '🦇', health: 680, description: 'Oversized bat.', abilities: ['Screech', 'Dive Bomb'], mechanics: ['stun'], loot: ['corpsefly-wings:10', 'common-crate:1', 'credits:420-920'] },
    { id: 'zombie', name: 'Undead Zombie', tier: 'common', icon: '🧟', health: 850, description: 'Shambling corpse.', abilities: ['Bite', 'Infect'], mechanics: ['disease'], loot: ['paleflesh:7', 'common-crate:1', 'credits:520-1020'] },
    { id: 'skeleton', name: 'Skeleton Warrior', tier: 'common', icon: '💀', health: 720, description: 'Animated bones.', abilities: ['Sword Slash', 'Shield Block'], mechanics: ['counter'], loot: ['bone-dust:12', 'common-crate:1', 'credits:460-960'] },
    { id: 'sand-worm', name: 'Sand Worm', tier: 'common', icon: '🪱', health: 820, description: 'Desert predator.', abilities: ['Burrow', 'Bite'], mechanics: ['dodge'], loot: ['soul-sand:8', 'common-crate:1', 'credits:510-1010'] },
    
    // Rare Tier (15 bosses)
    { id: 'pale-dictator', name: 'Pale Dictator', tier: 'rare', icon: '👑', health: 2500, description: 'Ghostly tyrant.', abilities: ['Command Aura', 'Iron Fist', 'Propaganda'], mechanics: ['buff_self', 'debuff_enemy'], loot: ['tyrants-spine:1', 'rare-crate:1', 'credits:2000-4000'] },
    { id: 'crimson-prophet', name: 'Crimson Prophet', tier: 'rare', icon: '🔮', health: 2800, description: 'Psychic warlord.', abilities: ['Future Sight', 'Timeline Split', 'Psychic Scream'], mechanics: ['predict', 'clone'], loot: ['prophets-eye:1', 'rare-crate:1', 'credits:2500-5000'] },
    { id: 'general-havoc', name: 'General Havoc', tier: 'rare', icon: '⚔️', health: 3000, description: 'Military strategist.', abilities: ['Tactical Strike', 'Orbital Barrage', 'War Drums'], mechanics: ['aoe_damage'], loot: ['warlords-fang:1', 'rare-crate:1', 'credits:3000-5500'] },
    { id: 'plague-mother', name: 'Plague Mother', tier: 'rare', icon: '🦠', health: 2700, description: 'Bio-weapon.', abilities: ['Viral Burst', 'Spore Cloud', 'Mutation'], mechanics: ['poison', 'spread'], loot: ['plague-heart:1', 'rare-crate:1', 'credits:2800-5200'] },
    { id: 'apex-predator', name: 'Apex Predator', tier: 'rare', icon: '🦅', health: 2600, description: 'Ultimate hunter.', abilities: ['Dive Attack', 'Razor Claws', 'Hunter Instinct'], mechanics: ['crit_bonus'], loot: ['beast-claw:2', 'rare-crate:1', 'credits:2600-4800'] },
    { id: 'mech-overlord', name: 'Mech Overlord', tier: 'rare', icon: '🤖', health: 2900, description: 'AI commander.', abilities: ['Drone Swarm', 'EMP Blast', 'Laser Grid'], mechanics: ['summon', 'disable'], loot: ['tech-core:1', 'rare-crate:1', 'credits:3200-5400'] },
    { id: 'blood-knight', name: 'Blood Knight', tier: 'rare', icon: '🩸', health: 2800, description: 'Vampire warrior.', abilities: ['Blood Drain', 'Crimson Slash', 'Regeneration'], mechanics: ['lifesteal', 'heal'], loot: ['blood-iron:15', 'rare-crate:1', 'credits:2900-5100'] },
    { id: 'crystal-golem', name: 'Crystal Golem', tier: 'rare', icon: '💎', health: 3200, description: 'Living crystal.', abilities: ['Shard Spray', 'Crystal Prison', 'Reflect'], mechanics: ['reflect_damage'], loot: ['prismatic-shard:2', 'rare-crate:1', 'credits:3400-5800'] },
    { id: 'venom-queen', name: 'Venom Queen', tier: 'rare', icon: '🕷️', health: 2500, description: 'Giant spider.', abilities: ['Poison Bite', 'Web Trap', 'Egg Spawn'], mechanics: ['poison', 'trap', 'summon'], loot: ['toxic-slime:20', 'rare-crate:1', 'credits:2700-4900'] },
    { id: 'frost-titan', name: 'Frost Titan', tier: 'rare', icon: '❄️', health: 3100, description: 'Ice giant.', abilities: ['Blizzard', 'Ice Spike', 'Frozen Ground'], mechanics: ['freeze', 'slow_area'], loot: ['frost-crystal:15', 'rare-crate:1', 'credits:3300-5600'] },
    { id: 'flame-lord', name: 'Flame Lord', tier: 'rare', icon: '🔥', health: 2750, description: 'Fire elemental.', abilities: ['Inferno', 'Fire Wave', 'Burn Aura'], mechanics: ['burn', 'aoe'], loot: ['phoenix-ash:12', 'rare-crate:1', 'credits:2850-5050'] },
    { id: 'thunder-beast', name: 'Thunder Beast', tier: 'rare', icon: '⚡', health: 2650, description: 'Lightning creature.', abilities: ['Thunder Strike', 'Chain Lightning', 'Static Field'], mechanics: ['chain_damage', 'stun'], loot: ['thunder-stone:18', 'rare-crate:1', 'credits:2750-4950'] },
    { id: 'necromancer', name: 'Dark Necromancer', tier: 'rare', icon: '🧙', health: 2400, description: 'Undead summoner.', abilities: ['Raise Dead', 'Death Bolt', 'Soul Harvest'], mechanics: ['summon', 'lifesteal'], loot: ['spirit-essence:20', 'rare-crate:1', 'credits:2600-4600'] },
    { id: 'void-stalker', name: 'Void Stalker', tier: 'rare', icon: '🌑', health: 2550, description: 'Void creature.', abilities: ['Void Strike', 'Dimension Rift', 'Dark Pulse'], mechanics: ['teleport', 'debuff'], loot: ['voidshards:30', 'rare-crate:1', 'credits:2700-4900'] },
    { id: 'demon-guard', name: 'Demon Guardian', tier: 'rare', icon: '😈', health: 2950, description: 'Hell guardian.', abilities: ['Hellfire', 'Demon Strike', 'Dark Shield'], mechanics: ['burn', 'shield'], loot: ['lava-core:8', 'rare-crate:1', 'credits:3100-5300'] },
    
    // Epic Tier (10 bosses)
    { id: 'death-incarnate', name: 'Death Incarnate', tier: 'epic', icon: '💀', health: 5000, description: 'Manifestation of mortality.', abilities: ['Life Drain', 'Reap Soul', 'Death Mark', 'Doom Clock'], mechanics: ['lifesteal', 'execute', 'mark'], loot: ['reapers-sigil:1', 'epic-crate:1', 'credits:6000-10000'] },
    { id: 'mad-architect', name: 'Mad Architect', tier: 'epic', icon: '🏗️', health: 4800, description: 'Reality hacker.', abilities: ['Reality Shift', 'Terrain Warp', 'Physics Override', 'Dimension Fold'], mechanics: ['terrain_change', 'gravity'], loot: ['architects-blueprint:1', 'reality-fragment:2', 'epic-crate:1', 'credits:6500-11000'] },
    { id: 'chronos-eternal', name: 'Chronos the Eternal', tier: 'epic', icon: '⏰', health: 5200, description: 'Temporal anomaly.', abilities: ['Time Loop', 'Age Enemy', 'Temporal Clone', 'Rewind'], mechanics: ['clone', 'time_reverse'], loot: ['chrono-gear:1', 'time-sand:20', 'epic-crate:1', 'credits:7000-11500'] },
    { id: 'shadow-king', name: 'Shadow King', tier: 'epic', icon: '👑', health: 4900, description: 'Shadow realm ruler.', abilities: ['Shadow Army', 'Dark Pulse', 'Void Tear', 'Eclipse'], mechanics: ['summon', 'blind'], loot: ['shadow-king-crown:1', 'shadow-silk:25', 'epic-crate:1', 'credits:6800-10800'] },
    { id: 'storm-titan', name: 'Storm Titan', tier: 'epic', icon: '⛈️', health: 5100, description: 'Living hurricane.', abilities: ['Lightning Storm', 'Tornado', 'Thunder Clap', 'Hurricane'], mechanics: ['aoe', 'knockback'], loot: ['storm-essence:1', 'thunder-stone:30', 'epic-crate:1', 'credits:7200-11200'] },
    { id: 'ancient-dragon', name: 'Ancient Dragon', tier: 'epic', icon: '🐲', health: 5300, description: 'Elder dragon.', abilities: ['Dragon Breath', 'Wing Gust', 'Tail Swipe', 'Roar'], mechanics: ['burn', 'knockback', 'fear'], loot: ['dragon-scale:10', 'epic-crate:1', 'credits:7400-11600'] },
    { id: 'lich-king', name: 'Lich King', tier: 'epic', icon: '👑', health: 4700, description: 'Undead monarch.', abilities: ['Frost Nova', 'Raise Army', 'Soul Drain', 'Phylactery'], mechanics: ['freeze', 'summon', 'revive'], loot: ['void-pearl:3', 'spirit-essence:30', 'epic-crate:1', 'credits:6600-10600'] },
    { id: 'titan-slayer', name: 'Titan Slayer', tier: 'epic', icon: '⚔️', health: 5400, description: 'Giant killer.', abilities: ['Titan Strike', 'Ground Slam', 'War Cry', 'Execution'], mechanics: ['stun', 'execute', 'buff'], loot: ['celestial-ore:15', 'epic-crate:1', 'credits:7600-11800'] },
    { id: 'plague-titan', name: 'Plague Titan', tier: 'epic', icon: '🦠', health: 4600, description: 'Disease incarnate.', abilities: ['Pandemic', 'Toxic Cloud', 'Viral Evolution', 'Infection'], mechanics: ['poison', 'spread', 'evolve'], loot: ['nightmare-fuel:20', 'epic-crate:1', 'credits:6400-10400'] },
    { id: 'void-dragon', name: 'Void Dragon', tier: 'epic', icon: '🌌', health: 5500, description: 'Dragon of the void.', abilities: ['Void Breath', 'Reality Tear', 'Dark Matter', 'Consume'], mechanics: ['void_damage', 'drain'], loot: ['void-heart:2', 'epic-crate:1', 'credits:7800-12000'] },
    
    // Legendary Tier (10 bosses)
    { id: 'void-emperor', name: 'Void Emperor', tier: 'legendary', icon: '🌌', health: 8000, description: 'Ruler of the void.', abilities: ['Void Consume', 'Reality Tear', 'Black Hole', 'Entropy Wave', 'Null Zone'], mechanics: ['drain', 'gravity', 'disable_zone'], loot: ['abyss-core:1', 'void-heart:3', 'legendary-crate:1', 'credits:15000-25000'] },
    { id: 'fallen-seraph', name: 'Fallen Seraph', tier: 'legendary', icon: '👼', health: 7500, description: 'Corrupted angel.', abilities: ['Divine Judgment', 'Fallen Grace', 'Smite', 'Corruption Beam', 'Heavens Fall'], mechanics: ['holy_damage', 'corruption'], loot: ['seraph-feather:1', 'pure-light:15', 'legendary-crate:1', 'credits:14000-24000'] },
    { id: 'infernal-sovereign', name: 'Infernal Sovereign', tier: 'legendary', icon: '😈', health: 7800, description: 'Demon lord.', abilities: ['Hellfire', 'Soul Harvest', 'Demonic Pact', 'Inferno', 'Corruption'], mechanics: ['burn', 'soul_steal', 'pact'], loot: ['demon-horn:1', 'god-blood:5', 'legendary-crate:1', 'credits:14500-24500'] },
    { id: 'dream-eater', name: 'Dream Eater', tier: 'legendary', icon: '🌑', health: 7200, description: 'Nightmare entity.', abilities: ['Nightmare Wave', 'Mind Crush', 'Dream Steal', 'Fear Aura', 'Insanity'], mechanics: ['mind_control', 'fear', 'steal_buffs'], loot: ['nightmare-shard:1', 'spirit-essence:35', 'legendary-crate:1', 'credits:13500-23000'] },
    { id: 'cosmic-dragon', name: 'Cosmic Dragon', tier: 'legendary', icon: '🐉', health: 8500, description: 'Star-born dragon.', abilities: ['Cosmic Breath', 'Star Fall', 'Galaxy Wings', 'Supernova', 'Black Hole'], mechanics: ['cosmic_damage', 'summon_meteors', 'gravity'], loot: ['dragon-scale:8', 'cosmic-dust:10', 'legendary-crate:1', 'credits:16000-26000'] },
    { id: 'primordial-titan', name: 'Primordial Titan', tier: 'legendary', icon: '⚡', health: 9000, description: 'First titan.', abilities: ['Creation', 'Destruction', 'Big Bang', 'Cosmic Storm', 'Omega'], mechanics: ['reality_warp', 'ultimate'], loot: ['primordial-ooze:5', 'infinity-shard:2', 'legendary-crate:1', 'credits:17000-27000'] },
    { id: 'god-slayer', name: 'God Slayer', tier: 'legendary', icon: '🗡️', health: 7900, description: 'Killer of gods.', abilities: ['Divine Strike', 'God Killer', 'Ascension', 'Mortal Blow', 'Deicide'], mechanics: ['true_damage', 'bypass_defense'], loot: ['divine-essence:4', 'legendary-crate:1', 'credits:15500-25500'] },
    { id: 'entropy-lord', name: 'Entropy Lord', tier: 'legendary', icon: '🌀', health: 8200, description: 'End of all things.', abilities: ['Decay', 'Heat Death', 'Entropy', 'Time End', 'Universal Collapse'], mechanics: ['decay_damage', 'disable_all'], loot: ['chaos-fragment:15', 'antimatter:3', 'legendary-crate:1', 'credits:15800-25800'] },
    { id: 'reality-breaker', name: 'Reality Breaker', tier: 'legendary', icon: '💥', health: 7600, description: 'Shatters reality.', abilities: ['Reality Shatter', 'Dimension Break', 'Space Tear', 'Paradox', 'Unexist'], mechanics: ['reality_damage', 'erase'], loot: ['reality-fragment:5', 'legendary-crate:1', 'credits:14800-24800'] },
    { id: 'infinity-beast', name: 'Infinity Beast', tier: 'legendary', icon: '♾️', health: 10000, description: 'Endless power.', abilities: ['Infinite Strike', 'Endless Barrage', 'Eternity', 'Forever', 'Boundless'], mechanics: ['infinite_scaling', 'no_cooldown'], loot: ['infinity-shard:3', 'mythic-crate:1', 'credits:20000-30000'] }
];

// BOSS MATERIALS
const BOSS_MATERIALS = [
    { id: 'tyrants-spine', name: "Tyrant's Spine", tier: 'rare', type: 'Boss Material', price: 8000, icon: '🦴', description: 'Vertebral column of The Pale Dictator.', stackable: true },
    { id: 'prophets-eye', name: "Prophet's Eye", tier: 'rare', type: 'Boss Material', price: 9000, icon: '👁️', description: 'Third eye of Crimson Prophet.', stackable: true },
    { id: 'reapers-sigil', name: "Reaper's Sigil", tier: 'epic', type: 'Boss Material', price: 15000, icon: '☠️', description: 'Seal from Death Incarnate.', stackable: true },
    { id: 'warlords-fang', name: "Warlord's Fang", tier: 'rare', type: 'Boss Material', price: 8500, icon: '🦷', description: 'Tooth from General Havoc.', stackable: true },
    { id: 'architects-blueprint', name: "Architect's Blueprint", tier: 'epic', type: 'Boss Material', price: 16000, icon: '📐', description: 'Reality-warping schematics.', stackable: true },
    { id: 'plague-heart', name: "Plague Mother's Heart", tier: 'rare', type: 'Boss Material', price: 9500, icon: '💚', description: 'Beating infectious organ.', stackable: true },
    { id: 'chrono-gear', name: 'Chrono Gear', tier: 'epic', type: 'Boss Material', price: 17000, icon: '⚙️', description: 'Gear from Chronos.', stackable: true },
    { id: 'abyss-core', name: 'Abyss Core', tier: 'legendary', type: 'Boss Material', price: 35000, icon: '⬛', description: 'Heart of Void Emperor.', stackable: true },
    { id: 'seraph-feather', name: 'Seraph Feather', tier: 'legendary', type: 'Boss Material', price: 30000, icon: '🪶', description: 'Feather from Fallen Seraph.', stackable: true },
    { id: 'demon-horn', name: 'Demon Horn', tier: 'legendary', type: 'Boss Material', price: 32000, icon: '👿', description: 'Horn from Infernal Sovereign.', stackable: true },
    { id: 'beast-claw', name: 'Beast Claw', tier: 'rare', type: 'Boss Material', price: 7500, icon: '🦅', description: 'Claw from Apex Predator.', stackable: true },
    { id: 'shadow-king-crown', name: "Shadow King's Crown", tier: 'epic', type: 'Boss Material', price: 14000, icon: '👑', description: 'Crown of solidified darkness.', stackable: true },
    { id: 'tech-core', name: 'Corrupted Tech Core', tier: 'rare', type: 'Boss Material', price: 8200, icon: '🔋', description: 'Core from Mech Overlord.', stackable: true },
    { id: 'storm-essence', name: 'Storm Essence', tier: 'epic', type: 'Boss Material', price: 15500, icon: '⛈️', description: 'Fury of Storm Titan.', stackable: true },
    { id: 'nightmare-shard', name: 'Nightmare Shard', tier: 'legendary', type: 'Boss Material', price: 28000, icon: '🌑', description: 'Fragment from Dream Eater.', stackable: true }
];

const GANGS = [
    {
        id: 'void-runners',
        name: 'Void Runners',
        icon: '🌑',
        motto: '"We trade in darkness."',
        members: 156,
        color: '#4A5568',
        bonuses: ['+20% stealth', 'Night vision', 'Shadow market access', 'Void material discount'],
        requirements: { level: 5, trades: 50 },
        description: 'Stealth traders in shadows.'
    },
    {
        id: 'iron-collective',
        name: 'Iron Collective',
        icon: '⚙️',
        motto: '"Strength through unity."',
        members: 142,
        color: '#718096',
        bonuses: ['+15% crafting speed', 'Bulk discount', 'Shared warehouse', 'Repair -50%'],
        requirements: { level: 3 },
        description: 'Industrial powerhouse.'
    },
    {
        id: 'chrome-reapers',
        name: 'Chrome Reapers',
        icon: '💀',
        motto: '"Death comes chrome and fast."',
        members: 134,
        color: '#00D4FF',
        bonuses: ['+30% weapon damage', 'Infinite durability', 'Execution moves'],
        requirements: { level: 10, bosses: 25 },
        description: 'Most feared combatants.'
    },
    {
        id: 'data-wraiths',
        name: 'Data Wraiths',
        icon: '🔮',
        motto: '"Information is power."',
        members: 128,
        color: '#FFD700',
        bonuses: ['See all profiles', 'Market tools', 'Boss predictions'],
        requirements: { level: 12, trades: 200 },
        description: 'Elite info brokers.'
    },
    {
        id: 'neon-syndicate',
        name: 'Neon Syndicate',
        icon: '⚡',
        motto: '"Fast money, fast living."',
        members: 119,
        color: '#FF00FF',
        bonuses: ['+25% trading profit', 'Express shipping', 'Black market'],
        requirements: { level: 7, trades: 100 },
        description: 'High-speed traders.'
    }
];
