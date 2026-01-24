const items = [
    // basic items
    {
        id: 1,
        name: "Rusty Sword",
        tier: 1,
        type: "attack",
        value: 5,
        cost: 3,
        description: "hit 5 damage"
    },
    {
        id: 2,
        name: "Wooden Shield",
        tier: 1,
        type: "defense",
        value: 5,
        cost: 3,
        description: "add 5 shield hp"
    },
    {
        id: 3,
        name: "Buckler",
        tier: 1,
        type: "defense",
        value: 3,
        cost: 3,
        description: "add 3 shield hp. if in the first column, shield hp is doubled."
    },
    {
        id: 4,
        name: "Dart",
        tier: 1,
        type: "attack",
        value: 3,
        cost: 3,
        description: "deal 3 damage. (后续可以做叠加效果)"
    },
    {
        id: 5,
        name: "Cookie",
        tier: 1,
        type: "heal",
        value: 4,
        cost: 3,
        description: "heal 4 hp."
    },

    // === Tier 2: 稀有装备 (中期才会刷出来) ===
    {
        id: 6,
        name: "Vampire Fang",
        tier: 2,
        type: "lifesteal",
        value: 6,
        cost: 3,
        description: "deal 6 damage, and heal 3 hp."
    },
    {
        id: 7,
        name: "Amplifier",
        tier: 2,
        type: "buff",
        value: 0,
        cost: 3,
        description: "the effect of the column below is +50%."
    },
    {
        id: 8,
        name: "Frost Staff",
        tier: 2,
        type: "attack",
        value: 4,
        cost: 3,
        description: "deal 4 damage, and freeze the equipment of the opponent's corresponding column."
    },
    {
        id: 9,
        name: "Spiked Shield",
        tier: 2,
        type: "defense",
        value: 5,
        cost: 3,
        description: "add 5 shield hp, and反弹 4 点伤害。"
    },
    {
        id: 10,
        name: "Midas Touch",
        tier: 2,
        type: "economy",
        value: 0,
        cost: 3,
        description: "get 2 gold after the battle."
    },

    // === Tier 3: 传说装备 (后期大杀器) ===
    {
        id: 11,
        name: "Dragon Breath",
        tier: 3,
        type: "attack",
        value: 4,
        cost: 3,
        description: "full screen attack! deal 4 damage to all 9 cells of the opponent."
    },
    {
        id: 12,
        name: "Gravity Gear",
        tier: 3,
        type: "transform",
        value: 0,
        cost: 3,
        description: "turn the other equipments in the same row into gravity gear."
    },
    {
        id: 13,
        name: "Holy Grail",
        tier: 3,
        type: "revive",
        value: 10,
        cost: 3,
        description: "if you die, revive and recover 10 hp (only once)."
    },
    {
        id: 14,
        name: "Mjölnir",
        tier: 3,
        type: "attack",
        value: 15,
        cost: 3,
        description: "deal 15 damage. if there are other metal equipments, damage is doubled."
    },
    {
        id: 15,
        name: "Mirror",
        tier: 3,
        type: "copy",
        value: 0,
        cost: 3,
        description: "copy all attributes of the left cell."
    }
];

// export this menu, for server.js to use
module.exports = items;