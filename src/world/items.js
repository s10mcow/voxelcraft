import { BlockType } from './blocks.js';

export const ItemType = Object.freeze({
  // Materials
  PLANK:          100,
  STICK:          101,
  // Food / mob drops
  MUTTON:         300,
  STEAK:          301,
  CHICKEN_BREAST: 302,
  PORK_CHOP:      303,
  FEATHER:        304,
  LEATHER:        305,
  WOOL:           306,
  // Ore materials
  COAL:           400,
  IRON_INGOT:     401,
  COPPER_INGOT:   402,
  GOLD_INGOT:     403,
  DIAMOND:        404,
  // Tools (wood)
  WOOD_PICKAXE:   200,
  WOOD_SWORD:     201,
  WOOD_SHOVEL:    202,
  WOOD_HOE:       203,
  WOOD_AXE:       204,
  // Tools (stone)
  STONE_PICKAXE:  210,
  STONE_SWORD:    211,
  STONE_SHOVEL:   212,
  STONE_HOE:      213,
  STONE_AXE:      214,
  // Tools (iron)
  IRON_PICKAXE:   220,
  IRON_SWORD:     221,
  IRON_SHOVEL:    222,
  IRON_HOE:       223,
  IRON_AXE:       224,
  // Tools (copper)
  COPPER_PICKAXE: 230,
  COPPER_SWORD:   231,
  COPPER_SHOVEL:  232,
  COPPER_HOE:     233,
  COPPER_AXE:     234,
  // Tools (gold)
  GOLD_PICKAXE:   240,
  GOLD_SWORD:     241,
  GOLD_SHOVEL:    242,
  GOLD_HOE:       243,
  GOLD_AXE:       244,
  // Tools (diamond)
  DIAMOND_PICKAXE: 250,
  DIAMOND_SWORD:   251,
  DIAMOND_SHOVEL:  252,
  DIAMOND_HOE:     253,
  DIAMOND_AXE:     254,
  // Armor (leather)
  LEATHER_HELMET:  260,
  LEATHER_CHEST:   261,
  LEATHER_LEGS:    262,
  LEATHER_BOOTS:   263,
  // Armor (copper)
  COPPER_HELMET:   264,
  COPPER_CHEST:    265,
  COPPER_LEGS:     266,
  COPPER_BOOTS:    267,
  // Armor (iron)
  IRON_HELMET:     268,
  IRON_CHEST:      269,
  IRON_LEGS:       270,
  IRON_BOOTS:      271,
  // Armor (gold)
  GOLD_HELMET:     272,
  GOLD_CHEST:      273,
  GOLD_LEGS:       274,
  GOLD_BOOTS:      275,
  // Armor (diamond)
  DIAMOND_HELMET:  276,
  DIAMOND_CHEST:   277,
  DIAMOND_LEGS:    278,
  DIAMOND_BOOTS:   279,
});

export const ITEM_NAMES = {
  [ItemType.PLANK]:           'Plank',
  [ItemType.STICK]:           'Stick',
  [ItemType.MUTTON]:          'Mutton',
  [ItemType.STEAK]:           'Steak',
  [ItemType.CHICKEN_BREAST]:  'Chicken Breast',
  [ItemType.PORK_CHOP]:       'Pork Chop',
  [ItemType.FEATHER]:         'Feather',
  [ItemType.LEATHER]:         'Leather',
  [ItemType.WOOL]:            'Wool',
  [ItemType.COAL]:            'Coal',
  [ItemType.IRON_INGOT]:      'Iron Ingot',
  [ItemType.COPPER_INGOT]:    'Copper Ingot',
  [ItemType.GOLD_INGOT]:      'Gold Ingot',
  [ItemType.DIAMOND]:         'Diamond',
  [ItemType.WOOD_PICKAXE]:    'Wood Pickaxe',
  [ItemType.WOOD_SWORD]:      'Wood Sword',
  [ItemType.WOOD_SHOVEL]:     'Wood Shovel',
  [ItemType.WOOD_HOE]:        'Wood Hoe',
  [ItemType.WOOD_AXE]:        'Wood Axe',
  [ItemType.STONE_PICKAXE]:   'Stone Pickaxe',
  [ItemType.STONE_SWORD]:     'Stone Sword',
  [ItemType.STONE_SHOVEL]:    'Stone Shovel',
  [ItemType.STONE_HOE]:       'Stone Hoe',
  [ItemType.STONE_AXE]:       'Stone Axe',
  [ItemType.IRON_PICKAXE]:    'Iron Pickaxe',
  [ItemType.IRON_SWORD]:      'Iron Sword',
  [ItemType.IRON_SHOVEL]:     'Iron Shovel',
  [ItemType.IRON_HOE]:        'Iron Hoe',
  [ItemType.IRON_AXE]:        'Iron Axe',
  [ItemType.COPPER_PICKAXE]:  'Copper Pickaxe',
  [ItemType.COPPER_SWORD]:    'Copper Sword',
  [ItemType.COPPER_SHOVEL]:   'Copper Shovel',
  [ItemType.COPPER_HOE]:      'Copper Hoe',
  [ItemType.COPPER_AXE]:      'Copper Axe',
  [ItemType.GOLD_PICKAXE]:    'Gold Pickaxe',
  [ItemType.GOLD_SWORD]:      'Gold Sword',
  [ItemType.GOLD_SHOVEL]:     'Gold Shovel',
  [ItemType.GOLD_HOE]:        'Gold Hoe',
  [ItemType.GOLD_AXE]:        'Gold Axe',
  [ItemType.DIAMOND_PICKAXE]: 'Diamond Pickaxe',
  [ItemType.DIAMOND_SWORD]:   'Diamond Sword',
  [ItemType.DIAMOND_SHOVEL]:  'Diamond Shovel',
  [ItemType.DIAMOND_HOE]:     'Diamond Hoe',
  [ItemType.DIAMOND_AXE]:     'Diamond Axe',
  [ItemType.LEATHER_HELMET]:  'Leather Helmet',
  [ItemType.LEATHER_CHEST]:   'Leather Chestplate',
  [ItemType.LEATHER_LEGS]:    'Leather Leggings',
  [ItemType.LEATHER_BOOTS]:   'Leather Boots',
  [ItemType.COPPER_HELMET]:   'Copper Helmet',
  [ItemType.COPPER_CHEST]:    'Copper Chestplate',
  [ItemType.COPPER_LEGS]:     'Copper Leggings',
  [ItemType.COPPER_BOOTS]:    'Copper Boots',
  [ItemType.IRON_HELMET]:     'Iron Helmet',
  [ItemType.IRON_CHEST]:      'Iron Chestplate',
  [ItemType.IRON_LEGS]:       'Iron Leggings',
  [ItemType.IRON_BOOTS]:      'Iron Boots',
  [ItemType.GOLD_HELMET]:     'Gold Helmet',
  [ItemType.GOLD_CHEST]:      'Gold Chestplate',
  [ItemType.GOLD_LEGS]:       'Gold Leggings',
  [ItemType.GOLD_BOOTS]:      'Gold Boots',
  [ItemType.DIAMOND_HELMET]:  'Diamond Helmet',
  [ItemType.DIAMOND_CHEST]:   'Diamond Chestplate',
  [ItemType.DIAMOND_LEGS]:    'Diamond Leggings',
  [ItemType.DIAMOND_BOOTS]:   'Diamond Boots',
};

/** Hearts restored when eating food. */
export const FOOD_HEAL = {
  [ItemType.MUTTON]:          2,
  [ItemType.STEAK]:           3,
  [ItemType.CHICKEN_BREAST]:  2,
  [ItemType.PORK_CHOP]:       2,
};

export function isFood(itemId) {
  return FOOD_HEAL[itemId] !== undefined;
}

/** Armor defense multiplier per piece (0–1 damage reduction). */
export const ARMOR_DEFENSE = {
  [ItemType.LEATHER_HELMET]:  0.06, [ItemType.LEATHER_CHEST]:  0.10, [ItemType.LEATHER_LEGS]:  0.08, [ItemType.LEATHER_BOOTS]:  0.04,
  [ItemType.COPPER_HELMET]:   0.08, [ItemType.COPPER_CHEST]:   0.12, [ItemType.COPPER_LEGS]:   0.10, [ItemType.COPPER_BOOTS]:   0.06,
  [ItemType.IRON_HELMET]:     0.10, [ItemType.IRON_CHEST]:     0.16, [ItemType.IRON_LEGS]:     0.14, [ItemType.IRON_BOOTS]:     0.08,
  [ItemType.GOLD_HELMET]:     0.08, [ItemType.GOLD_CHEST]:     0.12, [ItemType.GOLD_LEGS]:     0.10, [ItemType.GOLD_BOOTS]:     0.06,
  [ItemType.DIAMOND_HELMET]:  0.14, [ItemType.DIAMOND_CHEST]:  0.22, [ItemType.DIAMOND_LEGS]:  0.18, [ItemType.DIAMOND_BOOTS]:  0.10,
};

export function isArmor(itemId) {
  return itemId >= 260 && itemId <= 279;
}

/** Tools/armor don't stack; materials and food stack to 64. */
export function getMaxStack(itemId) {
  return (itemId >= 200 && itemId <= 299) ? 1 : 64;
}

/** True for item IDs that are also block types (can be placed). */
export function isBlockItem(itemId) {
  return itemId >= 1 && itemId <= 99;
}

const ORE_BLOCKS = new Set([
  BlockType.STONE, BlockType.COBBLESTONE,
  BlockType.COAL_ORE, BlockType.IRON_ORE, BlockType.COPPER_ORE,
  BlockType.GOLD_ORE, BlockType.DIAMOND_ORE,
]);

/** Returns true if this itemId is a pickaxe (any tier). */
export function isPickaxe(itemId) {
  return [
    ItemType.WOOD_PICKAXE, ItemType.STONE_PICKAXE,
    ItemType.IRON_PICKAXE, ItemType.COPPER_PICKAXE,
    ItemType.GOLD_PICKAXE, ItemType.DIAMOND_PICKAXE,
  ].includes(itemId);
}

/** Which blocks each tool speeds up, and by how much. */
export const TOOL_STATS = {
  // ── Wood tools ──
  [ItemType.WOOD_PICKAXE]:    { speedMult: 2.0, damage: 1, affectedBlocks: [BlockType.STONE, BlockType.COBBLESTONE, BlockType.COAL_ORE, BlockType.IRON_ORE, BlockType.COPPER_ORE, BlockType.GOLD_ORE, BlockType.DIAMOND_ORE] },
  [ItemType.WOOD_SHOVEL]:     { speedMult: 2.0, damage: 1, affectedBlocks: [BlockType.GRASS, BlockType.DIRT, BlockType.SAND] },
  [ItemType.WOOD_HOE]:        { speedMult: 2.0, damage: 1, affectedBlocks: [BlockType.LEAVES] },
  [ItemType.WOOD_AXE]:        { speedMult: 2.0, damage: 1, affectedBlocks: [BlockType.WOOD, BlockType.CRAFTING_TABLE] },
  [ItemType.WOOD_SWORD]:      { speedMult: 1.0, damage: 2, affectedBlocks: [] },
  // ── Stone tools ──
  [ItemType.STONE_PICKAXE]:   { speedMult: 4.0, damage: 1, affectedBlocks: [BlockType.STONE, BlockType.COBBLESTONE, BlockType.COAL_ORE, BlockType.IRON_ORE, BlockType.COPPER_ORE, BlockType.GOLD_ORE, BlockType.DIAMOND_ORE] },
  [ItemType.STONE_SHOVEL]:    { speedMult: 4.0, damage: 1, affectedBlocks: [BlockType.GRASS, BlockType.DIRT, BlockType.SAND] },
  [ItemType.STONE_HOE]:       { speedMult: 4.0, damage: 1, affectedBlocks: [BlockType.LEAVES] },
  [ItemType.STONE_AXE]:       { speedMult: 4.0, damage: 1, affectedBlocks: [BlockType.WOOD, BlockType.CRAFTING_TABLE] },
  [ItemType.STONE_SWORD]:     { speedMult: 1.0, damage: 3, affectedBlocks: [] },
  // ── Iron tools ──
  [ItemType.IRON_PICKAXE]:    { speedMult: 6.0, damage: 2, affectedBlocks: [BlockType.STONE, BlockType.COBBLESTONE, BlockType.COAL_ORE, BlockType.IRON_ORE, BlockType.COPPER_ORE, BlockType.GOLD_ORE, BlockType.DIAMOND_ORE] },
  [ItemType.IRON_SHOVEL]:     { speedMult: 6.0, damage: 2, affectedBlocks: [BlockType.GRASS, BlockType.DIRT, BlockType.SAND] },
  [ItemType.IRON_HOE]:        { speedMult: 6.0, damage: 2, affectedBlocks: [BlockType.LEAVES] },
  [ItemType.IRON_AXE]:        { speedMult: 6.0, damage: 2, affectedBlocks: [BlockType.WOOD, BlockType.CRAFTING_TABLE] },
  [ItemType.IRON_SWORD]:      { speedMult: 1.0, damage: 4, affectedBlocks: [] },
  // ── Copper tools ──
  [ItemType.COPPER_PICKAXE]:  { speedMult: 5.0, damage: 2, affectedBlocks: [BlockType.STONE, BlockType.COBBLESTONE, BlockType.COAL_ORE, BlockType.IRON_ORE, BlockType.COPPER_ORE, BlockType.GOLD_ORE, BlockType.DIAMOND_ORE] },
  [ItemType.COPPER_SHOVEL]:   { speedMult: 5.0, damage: 2, affectedBlocks: [BlockType.GRASS, BlockType.DIRT, BlockType.SAND] },
  [ItemType.COPPER_HOE]:      { speedMult: 5.0, damage: 2, affectedBlocks: [BlockType.LEAVES] },
  [ItemType.COPPER_AXE]:      { speedMult: 5.0, damage: 2, affectedBlocks: [BlockType.WOOD, BlockType.CRAFTING_TABLE] },
  [ItemType.COPPER_SWORD]:    { speedMult: 1.0, damage: 3, affectedBlocks: [] },
  // ── Gold tools ──
  [ItemType.GOLD_PICKAXE]:    { speedMult: 7.0, damage: 2, affectedBlocks: [BlockType.STONE, BlockType.COBBLESTONE, BlockType.COAL_ORE, BlockType.IRON_ORE, BlockType.COPPER_ORE, BlockType.GOLD_ORE, BlockType.DIAMOND_ORE] },
  [ItemType.GOLD_SHOVEL]:     { speedMult: 7.0, damage: 2, affectedBlocks: [BlockType.GRASS, BlockType.DIRT, BlockType.SAND] },
  [ItemType.GOLD_HOE]:        { speedMult: 7.0, damage: 2, affectedBlocks: [BlockType.LEAVES] },
  [ItemType.GOLD_AXE]:        { speedMult: 7.0, damage: 2, affectedBlocks: [BlockType.WOOD, BlockType.CRAFTING_TABLE] },
  [ItemType.GOLD_SWORD]:      { speedMult: 1.0, damage: 3, affectedBlocks: [] },
  // ── Diamond tools ──
  [ItemType.DIAMOND_PICKAXE]: { speedMult: 9.0, damage: 3, affectedBlocks: [BlockType.STONE, BlockType.COBBLESTONE, BlockType.COAL_ORE, BlockType.IRON_ORE, BlockType.COPPER_ORE, BlockType.GOLD_ORE, BlockType.DIAMOND_ORE] },
  [ItemType.DIAMOND_SHOVEL]:  { speedMult: 9.0, damage: 3, affectedBlocks: [BlockType.GRASS, BlockType.DIRT, BlockType.SAND] },
  [ItemType.DIAMOND_HOE]:     { speedMult: 9.0, damage: 3, affectedBlocks: [BlockType.LEAVES] },
  [ItemType.DIAMOND_AXE]:     { speedMult: 9.0, damage: 3, affectedBlocks: [BlockType.WOOD, BlockType.CRAFTING_TABLE] },
  [ItemType.DIAMOND_SWORD]:   { speedMult: 1.0, damage: 5, affectedBlocks: [] },
};

/** Icon data for non-block items. dropColor is the color of the floating 3D drop. */
export const ITEM_ICON_DATA = {
  [ItemType.PLANK]:           { bg: '#c8a06e', label: 'PL',  dropColor: '#c8a06e' },
  [ItemType.STICK]:           { bg: '#8b6914', label: 'ST',  dropColor: '#8b6914' },
  [ItemType.MUTTON]:          { bg: '#cc6655', label: 'MT',  dropColor: '#cc6655' },
  [ItemType.STEAK]:           { bg: '#8b2000', label: 'SK',  dropColor: '#8b2000' },
  [ItemType.CHICKEN_BREAST]:  { bg: '#e8c080', label: 'CH',  dropColor: '#e8c080' },
  [ItemType.PORK_CHOP]:       { bg: '#f4a0a0', label: 'PC',  dropColor: '#f4a0a0' },
  [ItemType.FEATHER]:         { bg: '#ddddff', label: 'FT',  dropColor: '#ddddff' },
  [ItemType.LEATHER]:         { bg: '#8b5a2b', label: 'LT',  dropColor: '#8b5a2b' },
  [ItemType.WOOL]:            { bg: '#eeeeee', label: 'WL',  dropColor: '#eeeeee' },
  [ItemType.COAL]:            { bg: '#222222', label: 'CO',  dropColor: '#111111' },
  [ItemType.IRON_INGOT]:      { bg: '#aaaaaa', label: 'FE',  dropColor: '#aaaaaa' },
  [ItemType.COPPER_INGOT]:    { bg: '#c87840', label: 'CU',  dropColor: '#c87840' },
  [ItemType.GOLD_INGOT]:      { bg: '#f0c800', label: 'AU',  dropColor: '#f0c800' },
  [ItemType.DIAMOND]:         { bg: '#40d8d0', label: 'DM',  dropColor: '#40d8d0' },
  [ItemType.WOOD_PICKAXE]:    { bg: '#c8a06e', label: 'WPk', dropColor: '#c8a06e' },
  [ItemType.WOOD_SWORD]:      { bg: '#c8a06e', label: 'WSw', dropColor: '#c8a06e' },
  [ItemType.WOOD_SHOVEL]:     { bg: '#c8a06e', label: 'WSh', dropColor: '#c8a06e' },
  [ItemType.WOOD_HOE]:        { bg: '#c8a06e', label: 'WHo', dropColor: '#c8a06e' },
  [ItemType.WOOD_AXE]:        { bg: '#c8a06e', label: 'WAx', dropColor: '#c8a06e' },
  [ItemType.STONE_PICKAXE]:   { bg: '#808080', label: 'SPk', dropColor: '#808080' },
  [ItemType.STONE_SWORD]:     { bg: '#808080', label: 'SSw', dropColor: '#808080' },
  [ItemType.STONE_SHOVEL]:    { bg: '#808080', label: 'SSh', dropColor: '#808080' },
  [ItemType.STONE_HOE]:       { bg: '#808080', label: 'SHo', dropColor: '#808080' },
  [ItemType.STONE_AXE]:       { bg: '#808080', label: 'SAx', dropColor: '#808080' },
  [ItemType.IRON_PICKAXE]:    { bg: '#aaaaaa', label: 'IPk', dropColor: '#aaaaaa' },
  [ItemType.IRON_SWORD]:      { bg: '#aaaaaa', label: 'ISw', dropColor: '#aaaaaa' },
  [ItemType.IRON_SHOVEL]:     { bg: '#aaaaaa', label: 'ISh', dropColor: '#aaaaaa' },
  [ItemType.IRON_HOE]:        { bg: '#aaaaaa', label: 'IHo', dropColor: '#aaaaaa' },
  [ItemType.IRON_AXE]:        { bg: '#aaaaaa', label: 'IAx', dropColor: '#aaaaaa' },
  [ItemType.COPPER_PICKAXE]:  { bg: '#c87840', label: 'CPk', dropColor: '#c87840' },
  [ItemType.COPPER_SWORD]:    { bg: '#c87840', label: 'CSw', dropColor: '#c87840' },
  [ItemType.COPPER_SHOVEL]:   { bg: '#c87840', label: 'CSh', dropColor: '#c87840' },
  [ItemType.COPPER_HOE]:      { bg: '#c87840', label: 'CHo', dropColor: '#c87840' },
  [ItemType.COPPER_AXE]:      { bg: '#c87840', label: 'CAx', dropColor: '#c87840' },
  [ItemType.GOLD_PICKAXE]:    { bg: '#f0c800', label: 'GPk', dropColor: '#f0c800' },
  [ItemType.GOLD_SWORD]:      { bg: '#f0c800', label: 'GSw', dropColor: '#f0c800' },
  [ItemType.GOLD_SHOVEL]:     { bg: '#f0c800', label: 'GSh', dropColor: '#f0c800' },
  [ItemType.GOLD_HOE]:        { bg: '#f0c800', label: 'GHo', dropColor: '#f0c800' },
  [ItemType.GOLD_AXE]:        { bg: '#f0c800', label: 'GAx', dropColor: '#f0c800' },
  [ItemType.DIAMOND_PICKAXE]: { bg: '#40d8d0', label: 'DPk', dropColor: '#40d8d0' },
  [ItemType.DIAMOND_SWORD]:   { bg: '#40d8d0', label: 'DSw', dropColor: '#40d8d0' },
  [ItemType.DIAMOND_SHOVEL]:  { bg: '#40d8d0', label: 'DSh', dropColor: '#40d8d0' },
  [ItemType.DIAMOND_HOE]:     { bg: '#40d8d0', label: 'DHo', dropColor: '#40d8d0' },
  [ItemType.DIAMOND_AXE]:     { bg: '#40d8d0', label: 'DAx', dropColor: '#40d8d0' },
  [ItemType.LEATHER_HELMET]:  { bg: '#8b5a2b', label: 'LH',  dropColor: '#8b5a2b' },
  [ItemType.LEATHER_CHEST]:   { bg: '#8b5a2b', label: 'LC',  dropColor: '#8b5a2b' },
  [ItemType.LEATHER_LEGS]:    { bg: '#8b5a2b', label: 'LL',  dropColor: '#8b5a2b' },
  [ItemType.LEATHER_BOOTS]:   { bg: '#8b5a2b', label: 'LB',  dropColor: '#8b5a2b' },
  [ItemType.COPPER_HELMET]:   { bg: '#c87840', label: 'CH',  dropColor: '#c87840' },
  [ItemType.COPPER_CHEST]:    { bg: '#c87840', label: 'CC',  dropColor: '#c87840' },
  [ItemType.COPPER_LEGS]:     { bg: '#c87840', label: 'CL',  dropColor: '#c87840' },
  [ItemType.COPPER_BOOTS]:    { bg: '#c87840', label: 'CB',  dropColor: '#c87840' },
  [ItemType.IRON_HELMET]:     { bg: '#aaaaaa', label: 'IH',  dropColor: '#aaaaaa' },
  [ItemType.IRON_CHEST]:      { bg: '#aaaaaa', label: 'IC',  dropColor: '#aaaaaa' },
  [ItemType.IRON_LEGS]:       { bg: '#aaaaaa', label: 'IL',  dropColor: '#aaaaaa' },
  [ItemType.IRON_BOOTS]:      { bg: '#aaaaaa', label: 'IB',  dropColor: '#aaaaaa' },
  [ItemType.GOLD_HELMET]:     { bg: '#f0c800', label: 'GH',  dropColor: '#f0c800' },
  [ItemType.GOLD_CHEST]:      { bg: '#f0c800', label: 'GC',  dropColor: '#f0c800' },
  [ItemType.GOLD_LEGS]:       { bg: '#f0c800', label: 'GL',  dropColor: '#f0c800' },
  [ItemType.GOLD_BOOTS]:      { bg: '#f0c800', label: 'GB',  dropColor: '#f0c800' },
  [ItemType.DIAMOND_HELMET]:  { bg: '#40d8d0', label: 'DH',  dropColor: '#40d8d0' },
  [ItemType.DIAMOND_CHEST]:   { bg: '#40d8d0', label: 'DC',  dropColor: '#40d8d0' },
  [ItemType.DIAMOND_LEGS]:    { bg: '#40d8d0', label: 'DL',  dropColor: '#40d8d0' },
  [ItemType.DIAMOND_BOOTS]:   { bg: '#40d8d0', label: 'DB',  dropColor: '#40d8d0' },
};
