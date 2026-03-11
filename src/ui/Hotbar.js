import { BLOCK_COLORS } from '../world/blocks.js';
import { isBlockItem, ITEM_ICON_DATA } from '../world/items.js';

/**
 * 9-slot hotbar displaying inventory slots 0-8.
 * Call render(inventory) each frame or whenever state changes.
 */
export class Hotbar {
  constructor() {
    this.el = document.getElementById('hotbar');
    this.selectedSlot = 0;
  }

  select(index) { this.selectedSlot = index; }
  show() { this.el.style.display = 'flex'; }
  hide() { this.el.style.display = 'none'; }

  render(inventory) {
    this.el.innerHTML = '';
    for (let i = 0; i < 9; i++) {
      const item = inventory.getSlot(i);
      const active = i === this.selectedSlot;

      const slot = document.createElement('div');
      slot.className = 'slot' + (active ? ' active' : '') + (!item ? ' depleted' : '');

      const hint = document.createElement('div');
      hint.className = 'key-hint';
      hint.textContent = String(i + 1);
      slot.appendChild(hint);

      if (item) {
        const icon = document.createElement('div');
        icon.className = 'block-icon';

        if (isBlockItem(item.itemId)) {
          const colors = BLOCK_COLORS[item.itemId];
          if (colors) {
            const top  = colors.top.toString(16).padStart(6, '0');
            const side = colors.side.toString(16).padStart(6, '0');
            icon.style.background = `linear-gradient(135deg, #${top}, #${side})`;
          }
        } else {
          const ic = ITEM_ICON_DATA[item.itemId] ?? { bg: '#555', label: '?' };
          icon.style.background = ic.bg;
          icon.style.display = 'flex';
          icon.style.alignItems = 'center';
          icon.style.justifyContent = 'center';
          icon.style.fontSize = '9px';
          icon.style.color = '#fff';
          icon.style.fontWeight = 'bold';
          icon.textContent = ic.label;
        }
        slot.appendChild(icon);

        if (item.count > 1) {
          const countEl = document.createElement('div');
          countEl.className = 'slot-count';
          countEl.textContent = item.count;
          slot.appendChild(countEl);
        }
      }

      this.el.appendChild(slot);
    }
  }
}
