/**
 * Temporary on-screen notification (e.g. loot drops).
 * Auto-hides after a few seconds.
 */
export class Notification {
  constructor() {
    this.el = document.getElementById('notification');
    this._timeout = null;
  }

  show(lines) {
    this.el.innerHTML = lines.join('<br>');
    this.el.classList.add('visible');
    clearTimeout(this._timeout);
    this._timeout = setTimeout(() => this.el.classList.remove('visible'), 3500);
  }
}
