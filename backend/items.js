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
        name: "小圆盾 (Buckler)",
        tier: 1,
        type: "defense",
        value: 3,
        cost: 3,
        description: "增加 3 点护甲。如果在【第一列】，护甲翻倍。"
    },
    {
        id: 4,
        name: "飞镖 (Dart)",
        tier: 1,
        type: "attack",
        value: 3,
        cost: 3,
        description: "造成 3 点伤害。(后续可以做叠加效果)"
    },
    {
        id: 5,
        name: "能量饼干 (Cookie)",
        tier: 1,
        type: "heal",
        value: 4,
        cost: 3,
        description: "回复 4 点血量。"
    },

    // === Tier 2: 稀有装备 (中期才会刷出来) ===
    {
        id: 6,
        name: "吸血牙齿 (Vampire Fang)",
        tier: 2,
        type: "lifesteal",
        value: 6,
        cost: 3,
        description: "造成 6 点伤害，并回复 3 点血。"
    },
    {
        id: 7,
        name: "扩音器 (Amplifier)",
        tier: 2,
        type: "buff",
        value: 0,
        cost: 3,
        description: "本列下方格子的效果 +50%。"
    },
    {
        id: 8,
        name: "冰冻法杖 (Frost Staff)",
        tier: 2,
        type: "attack",
        value: 4,
        cost: 3,
        description: "造成 4 点伤害，并冻结对手对应格子的装备。"
    },
    {
        id: 9,
        name: "反伤刺盾 (Spiked Shield)",
        tier: 2,
        type: "defense",
        value: 5,
        cost: 3,
        description: "增加 5 护甲，并反弹 4 点伤害。"
    },
    {
        id: 10,
        name: "点金手 (Midas Touch)",
        tier: 2,
        type: "economy",
        value: 0,
        cost: 3,
        description: "战斗结束时额外获得 2 金币。"
    },

    // === Tier 3: 传说装备 (后期大杀器) ===
    {
        id: 11,
        name: "龙息 (Dragon Breath)",
        tier: 3,
        type: "attack",
        value: 4,
        cost: 3,
        description: "全屏攻击！对敌方所有 9 个格子各造成 4 点伤害。"
    },
    {
        id: 12,
        name: "重力齿轮 (Gravity Gear)",
        tier: 3,
        type: "transform",
        value: 0,
        cost: 3,
        description: "把同一行的其他装备变成重力齿轮。"
    },
    {
        id: 13,
        name: "圣杯 (Holy Grail)",
        tier: 3,
        type: "revive",
        value: 10,
        cost: 3,
        description: "如果死掉，复活并恢复 10 血 (只能用一次)。"
    },
    {
        id: 14,
        name: "雷神之锤 (Mjölnir)",
        tier: 3,
        type: "attack",
        value: 15,
        cost: 3,
        description: "造成 15 点伤害。如果有其他金属装备，伤害翻倍。"
    },
    {
        id: 15,
        name: "克隆镜像 (Mirror)",
        tier: 3,
        type: "copy",
        value: 0,
        cost: 3,
        description: "复制左边那个格子的所有属性。"
    }
];

// 导出这个菜单，给 server.js 用
module.exports = items;