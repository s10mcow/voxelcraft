import { BlockType } from './blocks.js';

export const ItemType = Object.freeze({
  PLANK:          100,
  STICK:          101,
  WOOD_PICKAXE:   200,
  WOOD_SWORD:     201,
  WOOD_SHOVEL:    202,
  WOOD_HOE:       203,
  WOOD_AXE:       204,
  STONE_PICKAXE:  210,
  STONE_SWORD:    211,
  STONE_SHOVEL:   212,
  STONE_HOE:      213,
  STONE_AXE:      214,
});

export const ITEM_NAMES = {
  [ItemType.PLANK]:         'Plank',
  [ItemType.STICK]:         'Stick',
  [ItemType.WOOD_PICKAXE]:  'Wood Pickaxe',
  [ItemType.WOOD_SWORD]:    'Wood Sword',
  [ItemType.WOOD_SHOVEL]:   'Wood Shovel',
  [ItemType.WOOD_HOE]:      'Wood Hoe',
  [ItemType.WOOD_AXE]:      'Wood Axe',
  [ItemType.STONE_PICKAXE]: 'Stone Pickaxe',
  [ItemType.STONE_SWORD]:   'Stone Sword',
  [ItemType.STONE_SHOVEL]:  'Stone Shovel',
  [ItemType.STONE_HOE]:     'Stone Hoe',
  [ItemType.STONE_AXE]:     'Stone Axe',
};

/** Tools don't stack; everything else stacks to 64. */
export function getMaxStack(itemId) {
  return (itemId >= 200 && itemId <= 299) ? 1 : 64;
}

/** Which blocks each tool speeds up, and by how much. */
export const TOOL_STATS = {
  [ItemType.WOOD_PICKAXE]:  { speedMult: 2.0, damage: 1, affectedBlocks: [BlockType.STONE, BlockType.COBBLESTONE] },
  [ItemType.WOOD_SHOVEL]:   { speedMult: 2.0, damage: 1, affectedBlocks: [BlockType.GRASS, BlockType.DIRT, BlockType.SAND] },
  [ItemType.WOOD_HOE]:      { speedMult: 2.0, damage: 1, affectedBlocks: [BlockType.LEAVES] },
  [ItemType.WOOD_AXE]:      { speedMult: 2.0, damage: 1, affectedBlocks: [BlockType.WOOD, BlockType.CRAFTING_TABLE] },
  [ItemType.WOOD_SWORD]:    { speedMult: 1.0, damage: 2, affectedBlocks: [] },
  [ItemType.STONE_PICKAXE]: { speedMult: 4.0, damage: 1, affectedBlocks: [BlockType.STONE, BlockType.COBBLESTONE] },
  [ItemType.STONE_SHOVEL]:  { speedMult: 4.0, damage: 1, affectedBlocks: [BlockType.GRASS, BlockType.DIRT, BlockType.SAND] },
  [ItemType.STONE_HOE]:     { speedMult: 4.0, damage: 1, affectedBlocks: [BlockType.LEAVES] },
  [ItemType.STONE_AXE]:     { speedMult: 4.0, damage: 1, affectedBlocks: [BlockType.WOOD, BlockType.CRAFTING_TABLE] },
  [ItemType.STONE_SWORD]:   { speedMult: 1.0, damage: 3, affectedBlocks: [] },
};

/** True for item IDs that are also block types (can be placed). */
export function isBlockItem(itemId) {
  return itemId >= 1 && itemId <= 99;
}

/** Icon data for non-block items rendered in inventory/hotbar slots. */
export const ITEM_ICON_DATA = {
  [ItemType.PLANK]:         { bg: '#c8a06e', label: 'PL' },
  [ItemType.STICK]:         { bg: '#8b6914', label: 'ST' },
  [ItemType.WOOD_PICKAXE]:  { bg: '#c8a06e', label: 'WPk' },
  [ItemType.WOOD_SWORD]:    { bg: '#c8a06e', label: 'WSw' },
  [ItemType.WOOD_SHOVEL]:   { bg: '#c8a06e', label: 'WSh' },
  [ItemType.WOOD_HOE]:      { bg: '#c8a06e', label: 'WHo' },
  [ItemType.WOOD_AXE]:      { bg: '#c8a06e', label: 'WAx' },
  [ItemType.STONE_PICKAXE]: { bg: '#808080', label: 'SPk' },
  [ItemType.STONE_SWORD]:   { bg: '#808080', label: 'SSw' },
  [ItemType.STONE_SHOVEL]:  { bg: '#808080', label: 'SSh' },
  [ItemType.STONE_HOE]:     { bg: '#808080', label: 'SHo' },
  [ItemType.STONE_AXE]:     { bg: '#808080', label: 'SAx' },
};
