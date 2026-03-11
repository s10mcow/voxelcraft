/**
 * Tracks how many of each block type the player is carrying.
 */
export class Inventory {
  constructor() {
    this._counts = new Map();
  }

  add(blockType, n = 1) {
    this._counts.set(blockType, this.count(blockType) + n);
  }

  remove(blockType) {
    if (!this.has(blockType)) return false;
    this._counts.set(blockType, this.count(blockType) - 1);
    return true;
  }

  has(blockType) {
    return this.count(blockType) > 0;
  }

  count(blockType) {
    return this._counts.get(blockType) ?? 0;
  }
}
