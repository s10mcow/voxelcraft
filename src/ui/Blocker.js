/**
 * Manages the start-screen overlay and pointer-lock handshake.
 */
export class Blocker {
  /**
   * @param {import('../player/Controls.js').Controls} controls
   */
  constructor(controls) {
    this.el = document.getElementById('blocker');
    this.crosshair = document.getElementById('crosshair');
    this.controls = controls;

    // Click the blocker → request pointer lock
    this.el.addEventListener('click', () => controls.requestLock());

    // Sync visibility with pointer-lock state
    document.addEventListener('pointerlockchange', () => this._sync());
  }

  /** @private */
  _sync() {
    const locked = this.controls.locked;
    this.el.style.display = locked ? 'none' : 'flex';
    this.crosshair.style.display = locked ? 'block' : 'none';
  }
}