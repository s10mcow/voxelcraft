import { BLOCK_COLORS } from '../world/blocks.js';
import { isBlockItem, ITEM_ICON_DATA, ITEM_NAMES, getMaxStack } from '../world/items.js';
import { BLOCK_NAMES } from '../world/blocks.js';
import { matchRecipe, RECIPES_3x3 } from '../world/recipes.js';

function iconStyle(itemId) {
  if (isBlockItem(itemId)) {
    const c = BLOCK_COLORS[itemId];
    if (!c) return 'background:#555';
    const t = c.top.toString(16).padStart(6, '0');
    const s = c.side.toString(16).padStart(6, '0');
    return `background:linear-gradient(135deg,#${t},#${s})`;
  }
  const ic = ITEM_ICON_DATA[itemId] ?? { bg: '#555' };
  return `background:${ic.bg}`;
}

function iconLabel(itemId) {
  if (isBlockItem(itemId)) return '';
  return (ITEM_ICON_DATA[itemId] ?? { label: '?' }).label;
}

function slotHtml(key, item, selected, isResult = false) {
  const cls = `iv-slot${selected ? ' iv-selected' : ''}${!item ? ' iv-empty' : ''}${isResult ? ' iv-result' : ''}`;
  if (!item) return `<div class="${cls}" data-slot="${key}"></div>`;
  return `<div class="${cls}" data-slot="${key}">
    <div class="iv-icon" style="${iconStyle(item.itemId)}">${iconLabel(item.itemId)}</div>
    ${item.count > 1 ? `<div class="iv-count">${item.count}</div>` : ''}
  </div>`;
}

/**
 * F-key crafting table screen with 3×3 grid.
 * Same slot-select interaction as InventoryScreen.
 */
export class CraftingScreen {
  constructor(inventory) {
    this.inventory = inventory;
    this.el = document.getElementById('crafting-screen');
    this.craftGrid = new Array(9).fill(null);
    this._sel = null;
  }

  get isOpen() { return this.el.style.display !== 'none'; }

  open() {
    this.el.style.display = 'flex';
    this._render();
  }

  close() {
    for (let i = 0; i < 9; i++) {
      if (this.craftGrid[i]) {
        this.inventory.add(this.craftGrid[i].itemId, this.craftGrid[i].count);
        this.craftGrid[i] = null;
      }
    }
    this._sel = null;
    this.el.style.display = 'none';
  }

  _getItem(key) {
    if (key.startsWith('c')) return this.craftGrid[+key.slice(1)];
    return this.inventory.slots[+key.slice(1)];
  }

  _setItem(key, item) {
    if (key.startsWith('c')) { this.craftGrid[+key.slice(1)] = item; }
    else { this.inventory.slots[+key.slice(1)] = item; }
  }

  _onSlotClick(key, isRight = false) {
    if (key === 'result') { this._craft(); return; }

    const isCraftSlot = key.startsWith('c');

    // Right-click: place 1 item from selection into a craft slot
    if (isRight && this._sel !== null && isCraftSlot) {
      const a = this._getItem(this._sel);
      const b = this._getItem(key);
      if (a) {
        if (!b) {
          this._setItem(key, { itemId: a.itemId, count: 1 });
          a.count--;
          if (a.count === 0) this._setItem(this._sel, null);
        } else if (b.itemId === a.itemId && b.count < getMaxStack(a.itemId)) {
          b.count++;
          a.count--;
          if (a.count === 0) this._setItem(this._sel, null);
        }
      }
      this._render();
      return;
    }

    const item = this._getItem(key);
    if (this._sel === null) {
      if (item) this._sel = key;
    } else if (this._sel === key) {
      this._sel = null;
    } else {
      const a = this._getItem(this._sel);
      const b = this._getItem(key);
      if (!b) {
        this._setItem(key, a);
        this._setItem(this._sel, null);
      } else if (b.itemId === a.itemId) {
        const max = getMaxStack(a.itemId);
        const take = Math.min(max - b.count, a.count);
        b.count += take;
        a.count -= take;
        if (a.count === 0) this._setItem(this._sel, null);
      } else {
        this._setItem(this._sel, b);
        this._setItem(key, a);
      }
      this._sel = null;
    }
    this._render();
  }

  _craft() {
    const result = matchRecipe(this.craftGrid, RECIPES_3x3);
    if (!result) return;
    for (let i = 0; i < 9; i++) {
      if (this.craftGrid[i]) {
        this.craftGrid[i].count--;
        if (this.craftGrid[i].count === 0) this.craftGrid[i] = null;
      }
    }
    this.inventory.add(result.itemId, result.count);
    this._sel = null;
    this._render();
  }

  _getResultName(result) {
    if (!result) return '';
    return ITEM_NAMES[result.itemId] ?? BLOCK_NAMES[result.itemId] ?? '';
  }

  _render() {
    const result = matchRecipe(this.craftGrid, RECIPES_3x3);
    const sel = this._sel;

    let html = `<div class="iv-panel">
      <div class="iv-title">Crafting Table</div>
      <div class="iv-craft-row">
        <div class="iv-craft-grid iv-3x3">`;
    for (let i = 0; i < 9; i++) html += slotHtml(`c${i}`, this.craftGrid[i], sel === `c${i}`);
    html += `</div><div class="iv-arrow">▶</div>`;
    const resultLabel = result ? `<div class="iv-result-name">${this._getResultName(result)}</div>` : '';
    html += `<div class="iv-result-wrap">${resultLabel}${slotHtml('result', result ? { itemId: result.itemId, count: result.count } : null, false, true)}</div>`;
    html += `</div>
      <div class="iv-label">Storage</div>
      <div class="iv-grid">`;
    for (let i = 9; i < 36; i++) html += slotHtml(`i${i}`, this.inventory.slots[i], sel === `i${i}`);
    html += `</div>
      <div class="iv-label">Hotbar</div>
      <div class="iv-grid">`;
    for (let i = 0; i < 9; i++) html += slotHtml(`i${i}`, this.inventory.slots[i], sel === `i${i}`);
    html += `</div></div>`;

    this.el.innerHTML = html;
    this.el.querySelectorAll('[data-slot]').forEach((el) => {
      el.addEventListener('mousedown', (e) => { e.stopPropagation(); this._onSlotClick(el.dataset.slot, e.button === 2); });
    });
  }
}
