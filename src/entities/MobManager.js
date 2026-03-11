import { Mob } from './Mob.js';

const MOB_TYPES = ['sheep', 'cow', 'chicken', 'pig'];
const INITIAL_COUNT = 20;
const MAX_MOBS = 35;
const SPAWN_INTERVAL = 12; // seconds between passive spawns
const SPAWN_MIN = 14;
const SPAWN_MAX = 52;

/**
 * Spawns, updates, and removes all mobs in the world.
 */
export class MobManager {
  constructor(scene, world) {
    this.scene = scene;
    this.world = world;
    this.mobs = [];
    this._spawnTimer = SPAWN_INTERVAL;
  }

  spawnInitial(playerX, playerZ) {
    for (let i = 0; i < INITIAL_COUNT; i++) {
      this._trySpawn(playerX, playerZ);
    }
  }

  /** Return every Three.js mesh belonging to a living mob (for raycasting). */
  getAllMeshes() {
    const out = [];
    for (const mob of this.mobs) {
      mob.group.traverse((c) => { if (c.isMesh) out.push(c); });
    }
    return out;
  }

  /** Find the mob that owns a given mesh. */
  getMobByMesh(mesh) {
    for (const mob of this.mobs) {
      let found = false;
      mob.group.traverse((c) => { if (c === mesh) found = true; });
      if (found) return mob;
    }
    return null;
  }

  /**
   * Hit a mob for 1 heart. Returns the drop strings if it died, otherwise null.
   */
  hitMob(mob) {
    const died = mob.takeDamage(1);
    if (died) {
      const drops = mob.rollDrops();
      mob.dead = true;
      this.scene.remove(mob.group);
      this.mobs = this.mobs.filter((m) => m !== mob);
      return drops;
    }
    return null;
  }

  update(dt, playerX, playerZ) {
    for (const mob of this.mobs) mob.update(dt);

    this._spawnTimer -= dt;
    if (this._spawnTimer <= 0) {
      this._spawnTimer = SPAWN_INTERVAL;
      if (this.mobs.length < MAX_MOBS) this._trySpawn(playerX, playerZ);
    }
  }

  _trySpawn(cx, cz) {
    const angle = Math.random() * Math.PI * 2;
    const dist = SPAWN_MIN + Math.random() * (SPAWN_MAX - SPAWN_MIN);
    const x = cx + Math.cos(angle) * dist;
    const z = cz + Math.sin(angle) * dist;
    const y = this.world.getTerrainHeight(Math.floor(x), Math.floor(z));
    if (y < 25) return; // skip ocean/water spawn points

    const type = MOB_TYPES[Math.floor(Math.random() * MOB_TYPES.length)];
    const mob = new Mob(type, x, y + 1, z, this.world);
    this.scene.add(mob.group);
    this.mobs.push(mob);
  }
}
