import { HOTBAR_BLOCKS, BLOCK_COLORS } from '../world/blocks.js';

/**
 * Bottom-of-screen block selection bar.
 * Call render(inventory) each frame (or whenever state changes).
 */
export class Hotbar {
  constructor() {
    this.el = document.getElementById('hotbar');
    this.selectedSlot = 0;
  }

  get selectedBlock() {
    return HOTBAR_BLOCKS[this.selectedSlot];
  }

  select(index) {
    this.selectedSlot = index;
  }

  show() { this.el.style.display = 'flex'; }
  hide() { this.el.style.display = 'none'; }

  render(inventory) {
    this.el.innerHTML = '';
    HOTBAR_BLOCKS.forEach((blockType, i) => {
      const count = inventory.count(blockType);
      const slot = document.createElement('div');
      slot.className = 'slot' +
        (i === this.selectedSlot ? ' active' : '') +
        (count === 0 ? ' depleted' : '');

      const colors = BLOCK_COLORS[blockType];
      const icon = document.createElement('div');
      icon.className = 'block-icon';
      const top  = colors.top.toString(16).padStart(6, '0');
      const side = colors.side.toString(16).padStart(6, '0');
      icon.style.background = `linear-gradient(135deg, #${top}, #${side})`;

      const hint = document.createElement('div');
      hint.className = 'key-hint';
      hint.textContent = String(i + 1);

      const countEl = document.createElement('div');
      countEl.className = 'slot-count';
      countEl.textContent = count > 0 ? count : '';

      slot.appendChild(hint);
      slot.appendChild(icon);
      slot.appendChild(countEl);
      this.el.appendChild(slot);
    });
  }
}
