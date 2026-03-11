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
};

// ── How long (seconds) each block takes to mine ──────────
export const MINE_TIME = {
  [BlockType.LEAVES]:         0.3,
  [BlockType.GRASS]:          0.5,
  [BlockType.DIRT]:           0.5,
  [BlockType.SAND]:           0.5,
  [BlockType.CRAFTING_TABLE]: 1.0,
  [BlockType.WOOD]:           1.0,
  [BlockType.STONE]:          1.5,
  [BlockType.COBBLESTONE]:    1.8,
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
