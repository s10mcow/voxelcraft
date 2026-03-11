import * as THREE from 'three';
import { BLOCK_COLORS } from '../world/blocks.js';

const PICKUP_RADIUS = 1.5;
const DROP_LIFETIME = 30;
const BOB_AMP   = 0.12;
const BOB_SPEED = 2.2;
const ROT_SPEED = 1.8;

/**
 * Manages floating block-drop entities.
 * Drops bob and spin, can be picked up by walking near them,
 * and despawn after DROP_LIFETIME seconds.
 */
export class DropManager {
  constructor(scene) {
    this.scene = scene;
    this.drops = [];
    this._t = 0;
  }

  spawn(blockType, wx, wy, wz) {
    const colors = BLOCK_COLORS[blockType];
    if (!colors) return;
    const mat = new THREE.MeshLambertMaterial({ color: colors.side });
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 0.3), mat);
    const baseY = wy + 0.65;
    mesh.position.set(wx + 0.5, baseY, wz + 0.5);
    this.scene.add(mesh);
    this.drops.push({
      mesh, blockType,
      x: wx + 0.5, baseY, z: wz + 0.5,
      lifetime: DROP_LIFETIME,
      phase: Math.random() * Math.PI * 2,
    });
  }

  /**
   * @param {number} dt
   * @param {THREE.Vector3} playerPos
   * @param {function(number): void} onPickup  called with blockType
   */
  update(dt, playerPos, onPickup) {
    this._t += dt;
    const dead = [];

    for (const drop of this.drops) {
      drop.lifetime -= dt;
      drop.mesh.position.y = drop.baseY + Math.sin(this._t * BOB_SPEED + drop.phase) * BOB_AMP;
      drop.mesh.rotation.y += ROT_SPEED * dt;

      const dx = playerPos.x - drop.x;
      const dz = playerPos.z - drop.z;
      if (Math.sqrt(dx * dx + dz * dz) < PICKUP_RADIUS) {
        onPickup(drop.blockType);
        dead.push(drop);
        continue;
      }
      if (drop.lifetime <= 0) dead.push(drop);
    }

    for (const drop of dead) {
      this.scene.remove(drop.mesh);
      drop.mesh.geometry.dispose();
    }
    this.drops = this.drops.filter((d) => !dead.includes(d));
  }
}
