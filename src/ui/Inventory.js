import { getMaxStack } from '../world/items.js';

/**
 * Slot-based inventory: 36 slots total.
 *   Slots  0-8  → hotbar
 *   Slots 9-35  → storage (3 rows × 9)
 *
 * Each slot is `{ itemId: number, count: number }` or `null`.
 */
export class Inventory {
  constructor() {
    /** @type {Array<{itemId:number,count:number}|null>} */
    this.slots = new Array(36).fill(null);
  }

  /**
   * Add `count` of `itemId`. Stacks into existing slots first, then empties.
   * Returns how many items could NOT be added (inventory full).
   */
  add(itemId, count = 1) {
    let remaining = count;
    const max = getMaxStack(itemId);

    for (let i = 0; i < 36 && remaining > 0; i++) {
      const s = this.slots[i];
      if (s && s.itemId === itemId && s.count < max) {
        const take = Math.min(max - s.count, remaining);
        s.count += take;
        remaining -= take;
      }
    }

    for (let i = 0; i < 36 && remaining > 0; i++) {
      if (!this.slots[i]) {
        const take = Math.min(max, remaining);
        this.slots[i] = { itemId, count: take };
        remaining -= take;
      }
    }

    return remaining;
  }

  /** Remove `count` of `itemId`. Returns true if all were removed. */
  remove(itemId, count = 1) {
    let remaining = count;
    for (let i = 35; i >= 0 && remaining > 0; i--) {
      const s = this.slots[i];
      if (s && s.itemId === itemId) {
        const take = Math.min(s.count, remaining);
        s.count -= take;
        remaining -= take;
        if (s.count === 0) this.slots[i] = null;
      }
    }
    return remaining === 0;
  }

  has(itemId, count = 1) { return this.totalOf(itemId) >= count; }

  totalOf(itemId) {
    return this.slots.reduce((sum, s) => sum + (s && s.itemId === itemId ? s.count : 0), 0);
  }

  getSlot(i)       { return this.slots[i]; }
  setSlot(i, item) { this.slots[i] = item; }
  swapSlots(a, b)  { [this.slots[a], this.slots[b]] = [this.slots[b], this.slots[a]]; }
}
