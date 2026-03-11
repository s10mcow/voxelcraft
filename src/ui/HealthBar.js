const MAX_HEARTS = 10;

/**
 * Renders the player health bar as 10 hearts above the hotbar.
 */
export class HealthBar {
  constructor() {
    this.el = document.getElementById('healthbar');
    this._lastHealth = -1;
  }

  update(health) {
    if (health === this._lastHealth) return;
    this._lastHealth = health;

    this.el.innerHTML = '';
    for (let i = 0; i < MAX_HEARTS; i++) {
      const heart = document.createElement('div');
      heart.className = 'heart' + (i < health ? '' : ' empty');
      this.el.appendChild(heart);
    }
  }

  show() { this.el.style.display = 'flex'; }
  hide() { this.el.style.display = 'none'; }
}
