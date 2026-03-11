import * as THREE from 'three';
import { REACH_DISTANCE, PLAYER_HEIGHT } from '../config.js';
import { BlockType } from '../world/blocks.js';

/**
 * Cast a ray from the player's eye along the look direction and return
 * the first solid block hit (plus the previous air position for placing).
 *
 * @param {import('../world/World.js').World} world
 * @param {THREE.Vector3} playerPos
 * @param {number} pitch
 * @param {number} yaw
 * @returns {{ x:number, y:number, z:number, block:number, prevX:number, prevY:number, prevZ:number } | null}
 */
export function raycast(world, playerPos, pitch, yaw) {
  const dir = new THREE.Vector3(0, 0, -1);
  dir.applyEuler(new THREE.Euler(pitch, yaw, 0, 'YXZ'));

  const ox = playerPos.x;
  const oy = playerPos.y + PLAYER_HEIGHT - 0.2; // eye height
  const oz = playerPos.z;

  const step = 0.05;
  let prevX, prevY, prevZ;

  for (let d = 0; d < REACH_DISTANCE; d += step) {
    const x = Math.floor(ox + dir.x * d);
    const y = Math.floor(oy + dir.y * d);
    const z = Math.floor(oz + dir.z * d);

    if (x !== prevX || y !== prevY || z !== prevZ) {
      const block = world.getBlock(x, y, z);
      if (block !== BlockType.AIR && block !== BlockType.WATER) {
        return { x, y, z, block, prevX, prevY, prevZ };
      }
      prevX = x;
      prevY = y;
      prevZ = z;
    }
  }

  return null;
}