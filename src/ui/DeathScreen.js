/**
 * Red death overlay shown when the player's health reaches 0.
 * Shows cause of death and a Respawn button.
 */
export class DeathScreen {
  constructor() {
    this.el = document.getElementById('death-screen');
    this.isOpen = false;
    this._onRespawn = null;
  }

  /**
   * Show the death screen.
   * @param {string} cause  Reason for death
   * @param {function} onRespawn  Called when the player clicks Respawn
   */
  show(cause, onRespawn) {
    this.isOpen = true;
    this._onRespawn = onRespawn;
    this.el.innerHTML = `
      <div class="death-panel">
        <h1 class="death-title">You Died!</h1>
        <p class="death-cause">${cause || 'Unknown cause'}</p>
        <button class="death-respawn">Respawn</button>
      </div>
    `;
    this.el.style.display = 'flex';
    this.el.querySelector('.death-respawn').addEventListener('click', () => this._doRespawn());
  }

  hide() {
    this.isOpen = false;
    this.el.style.display = 'none';
  }

  _doRespawn() {
    this.hide();
    if (this._onRespawn) this._onRespawn();
  }
}
