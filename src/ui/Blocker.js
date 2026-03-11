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
    this._suppressed = false;

    this.el.addEventListener('click', () => controls.requestLock());
    document.addEventListener('pointerlockchange', () => this._sync());
  }

  /** Prevent blocker from showing (e.g. while inventory is open). */
  suppress()   { this._suppressed = true; this.el.style.display = 'none'; }
  unsuppress() { this._suppressed = false; }

  /** @private */
  _sync() {
    if (this._suppressed) return;
    const locked = this.controls.locked;
    this.el.style.display = locked ? 'none' : 'flex';
    this.crosshair.style.display = locked ? 'block' : 'none';
  }
}