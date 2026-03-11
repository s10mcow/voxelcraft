import { HOTBAR_BLOCKS, BLOCK_COLORS } from '../world/blocks.js';

/**
 * Renders the bottom-of-screen block selection hotbar.
 */
export class Hotbar {
  constructor() {
    this.el = document.getElementById('hotbar');
    this.selectedSlot = 0;
    this._build();
  }

  get selectedBlock() {
    return HOTBAR_BLOCKS[this.selectedSlot];
  }

  select(index) {
    this.selectedSlot = index;
    this._build();
  }

  show() { this.el.style.display = 'flex'; }
  hide() { this.el.style.display = 'none'; }

  /** @private */
  _build() {
    this.el.innerHTML = '';
    HOTBAR_BLOCKS.forEach((blockType, i) => {
      const slot = document.createElement('div');
      slot.className = 'slot' + (i === this.selectedSlot ? ' active' : '');

      const colors = BLOCK_COLORS[blockType];
      const icon = document.createElement('div');
      icon.className = 'block-icon';
      const top = colors.top.toString(16).padStart(6, '0');
      const side = colors.side.toString(16).padStart(6, '0');
      icon.style.background = `linear-gradient(135deg, #${top}, #${side})`;

      const hint = document.createElement('div');
      hint.className = 'key-hint';
      hint.textContent = String(i + 1);

      slot.appendChild(hint);
      slot.appendChild(icon);
      this.el.appendChild(slot);
    });
  }
}