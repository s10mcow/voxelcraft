import { Mob } from './Mob.js';

// Weighted mob type list (chicken/sheep/cow appear 3× more than pig)
const MOB_POOL = [
  'sheep', 'sheep', 'sheep',
  'cow',   'cow',   'cow',
  'chicken','chicken','chicken',
  'pig',
];

const INITIAL_COUNT  = 15;
const MAX_MOBS       = 30;
const SPAWN_INTERVAL = 8;   // seconds between passive spawns
const SPAWN_BATCH    = 2;   // mobs spawned per interval
const SPAWN_MIN      = 10;
const SPAWN_MAX      = 48;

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

  getAllMeshes() {
    const out = [];
    for (const mob of this.mobs) {
      mob.group.traverse((c) => { if (c.isMesh) out.push(c); });
    }
    return out;
  }

  getMobByMesh(mesh) {
    for (const mob of this.mobs) {
      let found = false;
      mob.group.traverse((c) => { if (c === mesh) found = true; });
      if (found) return mob;
    }
    return null;
  }

  /**
   * Hit a mob. Returns { drops, x, y, z } if the mob died, null otherwise.
   * drops is [{itemId, count}].
   */
  hitMob(mob, damage = 1) {
    const died = mob.takeDamage(damage);
    if (died) {
      const drops = mob.rollDrops();
      const { x, y, z } = mob.position;
      mob.dead = true;
      this.scene.remove(mob.group);
      this.mobs = this.mobs.filter((m) => m !== mob);
      return { drops, x, y, z };
    }
    return null;
  }

  update(dt, playerX, playerZ) {
    for (const mob of this.mobs) mob.update(dt);

    this._spawnTimer -= dt;
    if (this._spawnTimer <= 0) {
      this._spawnTimer = SPAWN_INTERVAL;
      if (this.mobs.length < MAX_MOBS) {
        for (let i = 0; i < SPAWN_BATCH; i++) this._trySpawn(playerX, playerZ);
      }
    }
  }

  _trySpawn(cx, cz) {
    const angle = Math.random() * Math.PI * 2;
    const dist  = SPAWN_MIN + Math.random() * (SPAWN_MAX - SPAWN_MIN);
    const x = cx + Math.cos(angle) * dist;
    const z = cz + Math.sin(angle) * dist;
    const y = this.world.getTerrainHeight(Math.floor(x), Math.floor(z));
    if (y < 51) return; // skip underwater/beach spawns

    const type = MOB_POOL[Math.floor(Math.random() * MOB_POOL.length)];
    const mob  = new Mob(type, x, y + 1, z, this.world);
    this.scene.add(mob.group);
    this.mobs.push(mob);
  }
}
