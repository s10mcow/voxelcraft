import { BlockType } from './blocks.js';
import { ItemType } from './items.js';

const W  = BlockType.WOOD;
const P  = ItemType.PLANK;
const S  = ItemType.STICK;
const C  = BlockType.COBBLESTONE;
const T  = BlockType.CRAFTING_TABLE;
const FE = ItemType.IRON_INGOT;
const CU = ItemType.COPPER_INGOT;
const AU = ItemType.GOLD_INGOT;
const DM = ItemType.DIAMOND;
const LT = ItemType.LEATHER;
const _  = null;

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

  // ── Iron tools ──────────────────────────────────────────
  { pattern: [FE,FE,FE, _,S,_, _,S,_], output: { itemId: ItemType.IRON_PICKAXE,  count: 1 } },
  { pattern: [_,FE,_, _,FE,_, _,S,_],  output: { itemId: ItemType.IRON_SWORD,    count: 1 } },
  { pattern: [_,FE,_, _,S,_, _,S,_],   output: { itemId: ItemType.IRON_SHOVEL,   count: 1 } },
  { pattern: [FE,FE,_, _,S,_, _,S,_],  output: { itemId: ItemType.IRON_HOE,      count: 1 } },
  { pattern: [FE,FE,_, FE,S,_, _,S,_], output: { itemId: ItemType.IRON_AXE,      count: 1 } },

  // ── Copper tools ────────────────────────────────────────
  { pattern: [CU,CU,CU, _,S,_, _,S,_], output: { itemId: ItemType.COPPER_PICKAXE,  count: 1 } },
  { pattern: [_,CU,_, _,CU,_, _,S,_],  output: { itemId: ItemType.COPPER_SWORD,    count: 1 } },
  { pattern: [_,CU,_, _,S,_, _,S,_],   output: { itemId: ItemType.COPPER_SHOVEL,   count: 1 } },
  { pattern: [CU,CU,_, _,S,_, _,S,_],  output: { itemId: ItemType.COPPER_HOE,      count: 1 } },
  { pattern: [CU,CU,_, CU,S,_, _,S,_], output: { itemId: ItemType.COPPER_AXE,      count: 1 } },

  // ── Gold tools ──────────────────────────────────────────
  { pattern: [AU,AU,AU, _,S,_, _,S,_], output: { itemId: ItemType.GOLD_PICKAXE,  count: 1 } },
  { pattern: [_,AU,_, _,AU,_, _,S,_],  output: { itemId: ItemType.GOLD_SWORD,    count: 1 } },
  { pattern: [_,AU,_, _,S,_, _,S,_],   output: { itemId: ItemType.GOLD_SHOVEL,   count: 1 } },
  { pattern: [AU,AU,_, _,S,_, _,S,_],  output: { itemId: ItemType.GOLD_HOE,      count: 1 } },
  { pattern: [AU,AU,_, AU,S,_, _,S,_], output: { itemId: ItemType.GOLD_AXE,      count: 1 } },

  // ── Diamond tools ───────────────────────────────────────
  { pattern: [DM,DM,DM, _,S,_, _,S,_], output: { itemId: ItemType.DIAMOND_PICKAXE,  count: 1 } },
  { pattern: [_,DM,_, _,DM,_, _,S,_],  output: { itemId: ItemType.DIAMOND_SWORD,    count: 1 } },
  { pattern: [_,DM,_, _,S,_, _,S,_],   output: { itemId: ItemType.DIAMOND_SHOVEL,   count: 1 } },
  { pattern: [DM,DM,_, _,S,_, _,S,_],  output: { itemId: ItemType.DIAMOND_HOE,      count: 1 } },
  { pattern: [DM,DM,_, DM,S,_, _,S,_], output: { itemId: ItemType.DIAMOND_AXE,      count: 1 } },

  // ── Leather armor ───────────────────────────────────────
  { pattern: [LT,_,LT, LT,LT,LT, _,_,_],   output: { itemId: ItemType.LEATHER_HELMET, count: 1 } },
  { pattern: [LT,_,LT, LT,LT,LT, LT,LT,LT], output: { itemId: ItemType.LEATHER_CHEST,  count: 1 } },
  { pattern: [LT,LT,LT, LT,_,LT, LT,_,LT], output: { itemId: ItemType.LEATHER_LEGS,   count: 1 } },
  { pattern: [_,_,_, LT,_,LT, LT,_,LT],    output: { itemId: ItemType.LEATHER_BOOTS,  count: 1 } },

  // ── Copper armor ────────────────────────────────────────
  { pattern: [CU,_,CU, CU,CU,CU, _,_,_],     output: { itemId: ItemType.COPPER_HELMET, count: 1 } },
  { pattern: [CU,_,CU, CU,CU,CU, CU,CU,CU],  output: { itemId: ItemType.COPPER_CHEST,  count: 1 } },
  { pattern: [CU,CU,CU, CU,_,CU, CU,_,CU],   output: { itemId: ItemType.COPPER_LEGS,   count: 1 } },
  { pattern: [_,_,_, CU,_,CU, CU,_,CU],      output: { itemId: ItemType.COPPER_BOOTS,  count: 1 } },

  // ── Iron armor ──────────────────────────────────────────
  { pattern: [FE,_,FE, FE,FE,FE, _,_,_],     output: { itemId: ItemType.IRON_HELMET, count: 1 } },
  { pattern: [FE,_,FE, FE,FE,FE, FE,FE,FE],  output: { itemId: ItemType.IRON_CHEST,  count: 1 } },
  { pattern: [FE,FE,FE, FE,_,FE, FE,_,FE],   output: { itemId: ItemType.IRON_LEGS,   count: 1 } },
  { pattern: [_,_,_, FE,_,FE, FE,_,FE],      output: { itemId: ItemType.IRON_BOOTS,  count: 1 } },

  // ── Gold armor ──────────────────────────────────────────
  { pattern: [AU,_,AU, AU,AU,AU, _,_,_],     output: { itemId: ItemType.GOLD_HELMET, count: 1 } },
  { pattern: [AU,_,AU, AU,AU,AU, AU,AU,AU],  output: { itemId: ItemType.GOLD_CHEST,  count: 1 } },
  { pattern: [AU,AU,AU, AU,_,AU, AU,_,AU],   output: { itemId: ItemType.GOLD_LEGS,   count: 1 } },
  { pattern: [_,_,_, AU,_,AU, AU,_,AU],      output: { itemId: ItemType.GOLD_BOOTS,  count: 1 } },

  // ── Diamond armor ───────────────────────────────────────
  { pattern: [DM,_,DM, DM,DM,DM, _,_,_],     output: { itemId: ItemType.DIAMOND_HELMET, count: 1 } },
  { pattern: [DM,_,DM, DM,DM,DM, DM,DM,DM],  output: { itemId: ItemType.DIAMOND_CHEST,  count: 1 } },
  { pattern: [DM,DM,DM, DM,_,DM, DM,_,DM],   output: { itemId: ItemType.DIAMOND_LEGS,   count: 1 } },
  { pattern: [_,_,_, DM,_,DM, DM,_,DM],      output: { itemId: ItemType.DIAMOND_BOOTS,  count: 1 } },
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
