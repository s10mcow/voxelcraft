import { BLOCK_NAMES, HOTBAR_BLOCKS } from '../world/blocks.js';

/**
 * F3-style debug overlay showing FPS, coordinates, etc.
 */
export class Debug {
  constructor() {
    this.el = document.getElementById('debug');
    this._frameCount = 0;
    this._elapsed = 0;
    this.fps = 0;
  }

  /**
   * @param {number} dt
   * @param {import('../player/Player.js').Player} player
   * @param {number} selectedSlot
   * @param {number} loadedChunks
   * @param {boolean} visible
   */
  update(dt, player, selectedSlot, loadedChunks, visible) {
    // FPS counter
    this._frameCount++;
    this._elapsed += dt;
    if (this._elapsed >= 1) {
      this.fps = Math.round(this._frameCount / this._elapsed);
      this._frameCount = 0;
      this._elapsed = 0;
    }

    this.el.style.display = visible ? 'block' : 'none';
    if (!visible) return;

    const p = player.position;
    const cx = Math.floor(p.x / 16);
    const cz = Math.floor(p.z / 16);

    this.el.innerHTML = `
      FPS: ${this.fps}<br>
      XYZ: ${p.x.toFixed(1)} / ${p.y.toFixed(1)} / ${p.z.toFixed(1)}<br>
      Block: ${Math.floor(p.x)} ${Math.floor(p.y)} ${Math.floor(p.z)}<br>
      Chunk: ${cx} ${cz}<br>
      Loaded chunks: ${loadedChunks}<br>
      Selected: ${BLOCK_NAMES[HOTBAR_BLOCKS[selectedSlot]]}
    `;
  }
}