import { ItemType } from './items.js';

/**
 * Mob type definitions: health, movement speed, body dimensions, colors, and drop tables.
 */
export const MOB_DEFS = {
  sheep: {
    health: 4,
    speed: 2.0,
    height: 1.0,
    body:  { w: 0.9,  h: 0.6,  d: 0.5,  color: 0xdddddd },
    head:  { w: 0.4,  h: 0.4,  d: 0.35, color: 0xdddddd },
    legs:  { w: 0.14, h: 0.4,  color: 0x999999, count: 4 },
    drops: [
      { itemId: ItemType.WOOL,   min: 1, max: 1 },
      { itemId: ItemType.MUTTON, min: 1, max: 3 },
    ],
  },
  cow: {
    health: 5,
    speed: 1.8,
    height: 1.2,
    body:  { w: 1.0,  h: 0.65, d: 0.55, color: 0x6b3f1f },
    head:  { w: 0.5,  h: 0.5,  d: 0.4,  color: 0x6b3f1f },
    legs:  { w: 0.15, h: 0.5,  color: 0x5a3418, count: 4 },
    drops: [
      { itemId: ItemType.LEATHER, min: 1, max: 5 },
      { itemId: ItemType.STEAK,   min: 1, max: 3 },
    ],
  },
  chicken: {
    health: 2,
    speed: 2.5,
    height: 0.75,
    body:  { w: 0.5,  h: 0.4,  d: 0.4,  color: 0xffffff },
    head:  { w: 0.3,  h: 0.3,  d: 0.3,  color: 0xffffff },
    legs:  { w: 0.08, h: 0.35, color: 0xf5a623, count: 2 },
    drops: [
      { itemId: ItemType.FEATHER,        min: 1, max: 2 },
      { itemId: ItemType.CHICKEN_BREAST, min: 1, max: 1 },
    ],
  },
  pig: {
    health: 5,
    speed: 2.0,
    height: 1.0,
    body:  { w: 0.9,  h: 0.6,  d: 0.55, color: 0xf4a0a0 },
    head:  { w: 0.5,  h: 0.45, d: 0.5,  color: 0xf4a0a0 },
    legs:  { w: 0.14, h: 0.4,  color: 0xe87070, count: 4 },
    drops: [
      { itemId: ItemType.PORK_CHOP, min: 1, max: 3 },
    ],
  },
};
