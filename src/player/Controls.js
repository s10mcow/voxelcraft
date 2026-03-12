import * as THREE from 'three';

/**
 * Captures keyboard + mouse input and manages pointer-lock state.
 * Exposes the current wish-direction and look angles each frame.
 */
export class Controls {
  constructor(domElement) {
    this.domElement = domElement;

    /** Currently held keys (by `event.code`). */
    this.keys = {};

    /** Yaw / pitch in radians. */
    this.yaw = 0;
    this.pitch = 0;

    /** Whether we're in pointer-lock mode. */
    this.locked = false;

    /** Selected hotbar slot (0-based). */
    this.selectedSlot = 0;

    this.showDebug = false;

    // One-shot flags consumed per frame
    this._jumpPressed = false;
    this._attackPressed = false; // left click
    this._usePressed = false;    // right click
    this._slotChanged = false;
    this.attackHeld = false;    // is left mouse currently held?
    this._inventoryPressed = false;
    this._interactPressed = false;
    this._escapePressed = false;
    this._dropPressed = false;

    // ── Listeners ──────────────────────────────────────
    document.addEventListener('pointerlockchange', () => {
      this.locked = !!document.pointerLockElement;
    });

    document.addEventListener('mousemove', (e) => {
      if (!this.locked) return;
      this.yaw -= e.movementX * 0.002;
      this.pitch -= e.movementY * 0.002;
      this.pitch = Math.max(-Math.PI / 2 + 0.01, Math.min(Math.PI / 2 - 0.01, this.pitch));
    });

    document.addEventListener('keydown', (e) => {
      this.keys[e.code] = true;
      if (e.code === 'Space') this._jumpPressed = true;
      if (e.code === 'KeyE') this._inventoryPressed = true;
      if (e.code === 'KeyF') this._interactPressed = true;
      if (e.code === 'KeyZ') this._dropPressed = true;
      if (e.code === 'Escape') this._escapePressed = true;
      if (e.code === 'F3') {
        e.preventDefault();
        this.showDebug = !this.showDebug;
      }
      const num = parseInt(e.key);
      if (num >= 1 && num <= 9) {
        this.selectedSlot = num - 1;
        this._slotChanged = true;
      }
    });

    document.addEventListener('keyup', (e) => {
      this.keys[e.code] = false;
    });

    document.addEventListener('mousedown', (e) => {
      if (!this.locked) return;
      if (e.button === 0) { this._attackPressed = true; this.attackHeld = true; }
      if (e.button === 2) this._usePressed = true;
    });

    document.addEventListener('mouseup', (e) => {
      if (e.button === 0) this.attackHeld = false;
    });

    document.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  /** Request pointer lock (call in response to a user click). */
  requestLock() {
    this.domElement.requestPointerLock();
  }

  /**
   * Build a normalised horizontal movement vector from WASD.
   * @returns {THREE.Vector3}
   */
  getMoveDirection() {
    const forward = new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
    const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
    const dir = new THREE.Vector3();

    if (this.keys['KeyW']) dir.add(forward);
    if (this.keys['KeyS']) dir.sub(forward);
    if (this.keys['KeyA']) dir.sub(right);
    if (this.keys['KeyD']) dir.add(right);
    if (dir.length() > 0) dir.normalize();
    return dir;
  }

  /** Returns & clears the jump flag. */
  consumeJump() {
    const v = this._jumpPressed || this.keys['Space'];
    this._jumpPressed = false;
    return v;
  }

  get pendingAttack() { return this._attackPressed; }

  consumeInventory() { const v = this._inventoryPressed; this._inventoryPressed = false; return v; }
  consumeInteract()  { const v = this._interactPressed;  this._interactPressed  = false; return v; }
  consumeEscape()    { const v = this._escapePressed;    this._escapePressed    = false; return v; }
  consumeDrop()      { const v = this._dropPressed;      this._dropPressed      = false; return v; }

  /** Returns & clears the left-click flag. */
  consumeAttack() {
    const v = this._attackPressed;
    this._attackPressed = false;
    return v;
  }

  /** Returns & clears the right-click flag. */
  consumeUse() {
    const v = this._usePressed;
    this._usePressed = false;
    return v;
  }

  /** Returns & clears the slot-changed flag. */
  consumeSlotChange() {
    const v = this._slotChanged;
    this._slotChanged = false;
    return v;
  }
}