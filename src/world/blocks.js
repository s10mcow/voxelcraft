/**
 * Block type registry.
 */

// ── IDs ──────────────────────────────────────────────────
export const BlockType = Object.freeze({
  AIR:            0,
  GRASS:          1,
  DIRT:           2,
  STONE:          3,
  WOOD:           4,
  LEAVES:         5,
  SAND:           6,
  WATER:          7,
  COBBLESTONE:    8,
  CRAFTING_TABLE: 9,
  COAL_ORE:      10,
  IRON_ORE:      11,
  COPPER_ORE:    12,
  GOLD_ORE:      13,
  DIAMOND_ORE:   14,
  BEDROCK:       15,
});

// ── Per-face colours (top / side / bottom) ───────────────
export const BLOCK_COLORS = {
  [BlockType.GRASS]:          { top: 0x5ea832, side: 0x8b6914, bottom: 0x8b6914 },
  [BlockType.DIRT]:           { top: 0x8b6914, side: 0x8b6914, bottom: 0x8b6914 },
  [BlockType.STONE]:          { top: 0x888888, side: 0x808080, bottom: 0x707070 },
  [BlockType.WOOD]:           { top: 0xa0722a, side: 0x6b4423, bottom: 0xa0722a },
  [BlockType.LEAVES]:         { top: 0x2d8a2d, side: 0x2d8a2d, bottom: 0x2d8a2d },
  [BlockType.SAND]:           { top: 0xe8d68c, side: 0xdcc87a, bottom: 0xd0bc6e },
  [BlockType.WATER]:          { top: 0x3366cc, side: 0x3366cc, bottom: 0x3366cc },
  [BlockType.COBBLESTONE]:    { top: 0x7a7a7a, side: 0x6e6e6e, bottom: 0x626262 },
  [BlockType.CRAFTING_TABLE]: { top: 0x9c6b30, side: 0x7a4f22, bottom: 0x9c6b30 },
  [BlockType.COAL_ORE]:      { top: 0x606060, side: 0x505050, bottom: 0x404040 },
  [BlockType.IRON_ORE]:      { top: 0x9a7a60, side: 0x886648, bottom: 0x775535 },
  [BlockType.COPPER_ORE]:    { top: 0x7a5230, side: 0xb87840, bottom: 0xa06030 },
  [BlockType.GOLD_ORE]:      { top: 0xc8a800, side: 0xb89600, bottom: 0xa08000 },
  [BlockType.DIAMOND_ORE]:   { top: 0x40c8c0, side: 0x30b8b0, bottom: 0x20a8a0 },
  [BlockType.BEDROCK]:       { top: 0x222222, side: 0x1a1a1a, bottom: 0x111111 },
};

// ── Display names ────────────────────────────────────────
export const BLOCK_NAMES = {
  [BlockType.GRASS]:          'Grass',
  [BlockType.DIRT]:           'Dirt',
  [BlockType.STONE]:          'Stone',
  [BlockType.WOOD]:           'Wood',
  [BlockType.LEAVES]:         'Leaves',
  [BlockType.SAND]:           'Sand',
  [BlockType.WATER]:          'Water',
  [BlockType.COBBLESTONE]:    'Cobblestone',
  [BlockType.CRAFTING_TABLE]: 'Crafting Table',
  [BlockType.COAL_ORE]:      'Coal Ore',
  [BlockType.IRON_ORE]:      'Iron Ore',
  [BlockType.COPPER_ORE]:    'Copper Ore',
  [BlockType.GOLD_ORE]:      'Gold Ore',
  [BlockType.DIAMOND_ORE]:   'Diamond Ore',
  [BlockType.BEDROCK]:       'Bedrock',
};

// ── Ore → item drop mapping (handled in main.js mining logic) ────
export const ORE_DROPS = {
  [BlockType.COAL_ORE]:    null, // resolved via ItemType import (avoid circular dep)
  [BlockType.IRON_ORE]:    null,
  [BlockType.COPPER_ORE]:  null,
  [BlockType.GOLD_ORE]:    null,
  [BlockType.DIAMOND_ORE]: null,
};

// ── Blocks that need a pickaxe (cannot be mined bare-handed) ─────
export const REQUIRES_PICKAXE = new Set([
  BlockType.STONE,
  BlockType.COBBLESTONE,
  BlockType.COAL_ORE,
  BlockType.IRON_ORE,
  BlockType.COPPER_ORE,
  BlockType.GOLD_ORE,
  BlockType.DIAMOND_ORE,
]);

// ── Unbreakable blocks ───────────────────────────────────
export const UNBREAKABLE = new Set([
  BlockType.BEDROCK,
]);

// ── How long (seconds) each block takes to mine (with correct tool) ──
export const MINE_TIME = {
  [BlockType.LEAVES]:         0.3,
  [BlockType.GRASS]:          0.5,
  [BlockType.DIRT]:           0.5,
  [BlockType.SAND]:           0.5,
  [BlockType.CRAFTING_TABLE]: 1.0,
  [BlockType.WOOD]:           1.0,
  [BlockType.STONE]:          1.5,
  [BlockType.COBBLESTONE]:    1.8,
  [BlockType.COAL_ORE]:      2.0,
  [BlockType.IRON_ORE]:      2.5,
  [BlockType.COPPER_ORE]:    2.2,
  [BlockType.GOLD_ORE]:      3.0,
  [BlockType.DIAMOND_ORE]:   4.0,
};

// ── Flags ────────────────────────────────────────────────
export const BLOCK_FLAGS = {
  [BlockType.WATER]:  { transparent: true, opacity: 0.6, solid: false },
  [BlockType.LEAVES]: { transparent: true, opacity: 0.85, solid: true },
};

export function isSolidBlock(type) {
  if (type === BlockType.AIR) return false;
  const flags = BLOCK_FLAGS[type];
  return flags ? flags.solid !== false : true;
}

export function isOpaque(type) {
  if (type === BlockType.AIR) return false;
  const flags = BLOCK_FLAGS[type];
  return !(flags && flags.transparent);
}
