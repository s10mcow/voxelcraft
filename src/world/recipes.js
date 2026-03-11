import { BlockType } from './blocks.js';
import { ItemType } from './items.js';

const W = BlockType.WOOD;
const P = ItemType.PLANK;
const S = ItemType.STICK;
const C = BlockType.COBBLESTONE;
const T = BlockType.CRAFTING_TABLE;
const _ = null;

// ── 2×2 recipes ─────────────────────────────────────────────
// pattern: [top-left, top-right, bottom-left, bottom-right]
export const RECIPES_2x2 = [
  // Wood log → 4 Planks (any single cell)
  { pattern: [W,_,_,_], output: { itemId: P, count: 4 } },
  { pattern: [_,W,_,_], output: { itemId: P, count: 4 } },
  { pattern: [_,_,W,_], output: { itemId: P, count: 4 } },
  { pattern: [_,_,_,W], output: { itemId: P, count: 4 } },
  // 2 Planks vertical → 4 Sticks
  { pattern: [P,_,P,_], output: { itemId: S, count: 4 } },
  { pattern: [_,P,_,P], output: { itemId: S, count: 4 } },
  // 4 Planks → 1 Crafting Table
  { pattern: [P,P,P,P], output: { itemId: T, count: 1 } },
];

// ── 3×3 recipes ─────────────────────────────────────────────
// pattern: 9 elements, row-major (top row first)
export const RECIPES_3x3 = [
  // Wood log → planks (any single occupied cell)
  ...[0,1,2,3,4,5,6,7,8].map(i => {
    const p = [_,_,_,_,_,_,_,_,_]; p[i] = W;
    return { pattern: p, output: { itemId: P, count: 4 } };
  }),
  // 2 Planks vertical → Sticks (any vertical pair)
  { pattern: [P,_,_, P,_,_, _,_,_], output: { itemId: S, count: 4 } },
  { pattern: [_,P,_, _,P,_, _,_,_], output: { itemId: S, count: 4 } },
  { pattern: [_,_,P, _,_,P, _,_,_], output: { itemId: S, count: 4 } },
  { pattern: [_,_,_, P,_,_, P,_,_], output: { itemId: S, count: 4 } },
  { pattern: [_,_,_, _,P,_, _,P,_], output: { itemId: S, count: 4 } },
  { pattern: [_,_,_, _,_,P, _,_,P], output: { itemId: S, count: 4 } },
  // ── Wood tools ──────────────────────────────────────────
  { pattern: [P,P,P, _,S,_, _,S,_], output: { itemId: ItemType.WOOD_PICKAXE,  count: 1 } },
  { pattern: [_,P,_, _,P,_, _,S,_], output: { itemId: ItemType.WOOD_SWORD,    count: 1 } },
  { pattern: [_,P,_, _,S,_, _,S,_], output: { itemId: ItemType.WOOD_SHOVEL,   count: 1 } },
  { pattern: [P,P,_, _,S,_, _,S,_], output: { itemId: ItemType.WOOD_HOE,      count: 1 } },
  { pattern: [P,P,_, P,S,_, _,S,_], output: { itemId: ItemType.WOOD_AXE,      count: 1 } },
  // ── Stone tools ─────────────────────────────────────────
  { pattern: [C,C,C, _,S,_, _,S,_], output: { itemId: ItemType.STONE_PICKAXE, count: 1 } },
  { pattern: [_,C,_, _,C,_, _,S,_], output: { itemId: ItemType.STONE_SWORD,   count: 1 } },
  { pattern: [_,C,_, _,S,_, _,S,_], output: { itemId: ItemType.STONE_SHOVEL,  count: 1 } },
  { pattern: [C,C,_, _,S,_, _,S,_], output: { itemId: ItemType.STONE_HOE,     count: 1 } },
  { pattern: [C,C,_, C,S,_, _,S,_], output: { itemId: ItemType.STONE_AXE,     count: 1 } },
];

/**
 * Try to match a grid of slot items against a recipe list.
 * @param {Array<{itemId,count}|null>} gridSlots
 * @param {typeof RECIPES_2x2} recipes
 * @returns {{ itemId: number, count: number } | null}
 */
export function matchRecipe(gridSlots, recipes) {
  const pattern = gridSlots.map((s) => (s ? s.itemId : null));
  for (const recipe of recipes) {
    if (recipe.pattern.every((p, i) => p === pattern[i])) return recipe.output;
  }
  return null;
}
