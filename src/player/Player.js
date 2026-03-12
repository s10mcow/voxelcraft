import * as THREE from 'three';
import {
  GRAVITY,
  JUMP_FORCE,
  MOVE_SPEED,
  PLAYER_HEIGHT,
  PLAYER_RADIUS,
} from '../config.js';

/**
 * Handles player position, velocity, physics, and collision with the world.
 */
export class Player {
  /**
   * @param {import('../world/World.js').World} world
   */
  constructor(world) {
    this.world = world;
    this.position = new THREE.Vector3(8, 50, 8);
    this.velocity = new THREE.Vector3(0, 0, 0);
    this.onGround = false;
    this.health = 10;
    this.deathCause = '';
    this._peakY = 50;
  }

  /**
   * Move the player to a safe spawn above terrain.
   */
  spawnAboveTerrain(wx = 8, wz = 8) {
    const h = this.world.getTerrainHeight(wx, wz);
    this.position.set(wx, h + 3, wz);
    this.velocity.set(0, 0, 0);
  }

  /**
   * Run one physics tick.
   *
   * @param {number} dt – delta time in seconds
   * @param {THREE.Vector3} moveDir – normalised horizontal wish direction
   * @param {boolean} jump – true if the player wants to jump this frame
   */
  update(dt, moveDir, jump) {
    const wasOnGround = this.onGround;

    // Gravity
    this.velocity.y += GRAVITY * dt;

    // Jump
    if (jump && this.onGround) {
      this.velocity.y = JUMP_FORCE;
      this.onGround = false;
    }

    // Move along each axis independently so we can slide along walls.
    const nx = this.position.x + moveDir.x * MOVE_SPEED * dt;
    if (!this._collides(nx, this.position.y, this.position.z)) {
      this.position.x = nx;
    }

    const nz = this.position.z + moveDir.z * MOVE_SPEED * dt;
    if (!this._collides(this.position.x, this.position.y, nz)) {
      this.position.z = nz;
    }

    const ny = this.position.y + this.velocity.y * dt;
    if (!this._collides(this.position.x, ny, this.position.z)) {
      this.position.y = ny;
      this.onGround = false;
    } else {
      if (this.velocity.y < 0) this.onGround = true;
      this.velocity.y = 0;
    }

    // Safety floor
    if (this.position.y < 0) {
      this.position.y = 50;
      this.velocity.y = 0;
    }

    // Track peak Y while airborne for fall damage
    if (!this.onGround) {
      this._peakY = Math.max(this._peakY, this.position.y);
    } else if (!wasOnGround) {
      // Just landed — apply fall damage if fell more than 3 blocks from peak
      const fallDist = this._peakY - this.position.y;
      if (fallDist > 3) {
        const dmg = Math.floor(fallDist - 3);
        this.health = Math.max(0, this.health - dmg);
        if (this.health <= 0) this.deathCause = 'Fell from a great height';
      }
      this._peakY = this.position.y;
    } else {
      this._peakY = this.position.y;
    }
  }

  heal(amount) {
    this.health = Math.min(10, this.health + amount);
  }

  damage(amount, cause = 'Killed') {
    this.health = Math.max(0, this.health - amount);
    if (this.health <= 0) this.deathCause = cause;
  }

  // ── Collision helper ────────────────────────────────

  /** @private */
  _collides(x, y, z) {
    for (let dy = 0; dy < Math.ceil(PLAYER_HEIGHT); dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        for (let dz = -1; dz <= 1; dz++) {
          const bx = Math.floor(x + dx * PLAYER_RADIUS);
          const by = Math.floor(y + dy);
          const bz = Math.floor(z + dz * PLAYER_RADIUS);
          if (this.world.isSolid(bx, by, bz)) return true;
        }
      }
    }
    return false;
  }
}