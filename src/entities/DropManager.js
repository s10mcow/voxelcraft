import * as THREE from 'three';
import { BLOCK_COLORS } from '../world/blocks.js';
import { isBlockItem, ITEM_ICON_DATA } from '../world/items.js';

const PICKUP_RADIUS = 1.5;
const DROP_LIFETIME = 30;
const BOB_AMP   = 0.12;
const BOB_SPEED = 2.2;
const ROT_SPEED = 1.8;

function itemColor(itemId) {
  if (isBlockItem(itemId)) {
    const colors = BLOCK_COLORS[itemId];
    return colors ? colors.side : 0x888888;
  }
  const ic = ITEM_ICON_DATA[itemId];
  if (ic?.dropColor) return ic.dropColor;
  return 0x888888;
}

/**
 * Manages floating item-drop entities.
 * Drops bob and spin, can be picked up by walking near them,
 * and despawn after DROP_LIFETIME seconds.
 */
export class DropManager {
  constructor(scene) {
    this.scene = scene;
    this.drops = [];
    this._t = 0;
  }

  /**
   * Spawn a drop of any itemId at world position.
   * @param {number} itemId
   * @param {number} wx
   * @param {number} wy
   * @param {number} wz
   * @param {number} [noPickupTime=0] seconds before this drop can be picked up
   */
  spawn(itemId, wx, wy, wz, noPickupTime = 0) {
    const color = itemColor(itemId);
    const mat = new THREE.MeshLambertMaterial({ color });
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 0.3), mat);
    const baseY = wy + 0.65;
    mesh.position.set(wx + 0.5, baseY, wz + 0.5);
    this.scene.add(mesh);
    this.drops.push({
      mesh, itemId,
      x: wx + 0.5, baseY, z: wz + 0.5,
      lifetime: DROP_LIFETIME,
      noPickupTimer: noPickupTime,
      phase: Math.random() * Math.PI * 2,
    });
  }

  /**
   * @param {number} dt
   * @param {THREE.Vector3} playerPos
   * @param {function(number): void} onPickup  called with itemId
   */
  update(dt, playerPos, onPickup) {
    this._t += dt;
    const dead = [];

    for (const drop of this.drops) {
      drop.lifetime -= dt;
      if (drop.noPickupTimer > 0) drop.noPickupTimer -= dt;
      drop.mesh.position.y = drop.baseY + Math.sin(this._t * BOB_SPEED + drop.phase) * BOB_AMP;
      drop.mesh.rotation.y += ROT_SPEED * dt;

      if (drop.noPickupTimer <= 0) {
        const dx = playerPos.x - drop.x;
        const dz = playerPos.z - drop.z;
        if (Math.sqrt(dx * dx + dz * dz) < PICKUP_RADIUS) {
          onPickup(drop.itemId);
          dead.push(drop);
          continue;
        }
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
