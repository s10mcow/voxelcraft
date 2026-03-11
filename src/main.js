import * as THREE from 'three';
import {
  CHUNK_SIZE,
  RENDER_DISTANCE,
  PLAYER_HEIGHT,
  MAX_CHUNK_REBUILDS_PER_FRAME,
  REACH_DISTANCE,
} from './config.js';
import { BlockType, MINE_TIME } from './world/blocks.js';
import { World } from './world/World.js';
import { buildChunkMeshes } from './world/ChunkMesher.js';
import { Player } from './player/Player.js';
import { Controls } from './player/Controls.js';
import { raycast } from './player/Raycast.js';
import { Renderer } from './rendering/Renderer.js';
import { Highlight } from './rendering/Highlight.js';
import { Hotbar } from './ui/Hotbar.js';
import { Debug } from './ui/Debug.js';
import { Blocker } from './ui/Blocker.js';
import { HealthBar } from './ui/HealthBar.js';
import { Notification } from './ui/Notification.js';
import { Inventory } from './ui/Inventory.js';
import { MobManager } from './entities/MobManager.js';
import { DropManager } from './entities/DropManager.js';

// ─── Bootstrap ─────────────────────────────────────────────
const world      = new World();
const renderer   = new Renderer();
const controls   = new Controls(renderer.domElement);
const player     = new Player(world);
const highlight  = new Highlight(renderer.scene);
const inventory  = new Inventory();
const hotbar     = new Hotbar();
const debug      = new Debug();
const blocker    = new Blocker(controls);
const healthBar  = new HealthBar();
const notification = new Notification();
const mobManager = new MobManager(renderer.scene, world);
const dropManager = new DropManager(renderer.scene);

// ── Generate initial chunks & spawn ───────────────────────
for (let dx = -RENDER_DISTANCE; dx <= RENDER_DISTANCE; dx++) {
  for (let dz = -RENDER_DISTANCE; dz <= RENDER_DISTANCE; dz++) {
    world.ensureChunk(dx, dz);
  }
}
player.spawnAboveTerrain();
mobManager.spawnInitial(player.position.x, player.position.z);

// ── Chunk mesh management ─────────────────────────────────
const chunkMeshes = new Map();
const dirtyChunks = new Set();
for (const key of world.chunks.keys()) dirtyChunks.add(key);

function rebuildChunk(key) {
  const [cx, cz] = key.split(',').map(Number);
  const chunk = world.getChunk(cx, cz);
  if (!chunk) return;
  const old = chunkMeshes.get(key);
  if (old) old.forEach((m) => { renderer.scene.remove(m); m.geometry.dispose(); });
  const meshes = buildChunkMeshes(chunk, world);
  meshes.forEach((m) => renderer.scene.add(m));
  chunkMeshes.set(key, meshes);
}

function unloadChunk(key) {
  const meshes = chunkMeshes.get(key);
  if (meshes) {
    meshes.forEach((m) => { renderer.scene.remove(m); m.geometry.dispose(); });
    chunkMeshes.delete(key);
  }
}

// ── Mob raycaster ─────────────────────────────────────────
const mobRaycaster = new THREE.Raycaster();
mobRaycaster.far = REACH_DISTANCE;

function handleMobHit() {
  if (!controls.pendingAttack) return false;
  const dir = new THREE.Vector3();
  renderer.camera.getWorldDirection(dir);
  mobRaycaster.set(renderer.camera.position, dir);
  const hits = mobRaycaster.intersectObjects(mobManager.getAllMeshes(), false);
  if (hits.length === 0) return false;

  controls.consumeAttack();
  const mob = mobManager.getMobByMesh(hits[0].object);
  if (!mob) return true;
  const drops = mobManager.hitMob(mob);
  if (drops) {
    const name = mob.type.charAt(0).toUpperCase() + mob.type.slice(1);
    notification.show([`${name} dropped:`, ...drops]);
  }
  return true;
}

// ── Mining ────────────────────────────────────────────────
let miningBlock    = null;   // { x, y, z, type }
let miningProgress = 0;

function handleMining(dt, hit) {
  if (!controls.attackHeld || !hit) {
    miningBlock    = null;
    miningProgress = 0;
    highlight.setProgress(0);
    return;
  }

  // Changed target → reset
  if (!miningBlock || miningBlock.x !== hit.x || miningBlock.y !== hit.y || miningBlock.z !== hit.z) {
    miningBlock    = { x: hit.x, y: hit.y, z: hit.z, type: world.getBlock(hit.x, hit.y, hit.z) };
    miningProgress = 0;
  }

  const time = MINE_TIME[miningBlock.type] ?? 1.0;
  miningProgress += dt / time;
  highlight.setProgress(Math.min(miningProgress, 1));

  if (miningProgress >= 1) {
    const { x, y, z, type } = miningBlock;
    const dirty = world.setBlock(x, y, z, BlockType.AIR);
    dirty.forEach((k) => dirtyChunks.add(k));
    dropManager.spawn(type, x, y, z);
    miningBlock    = null;
    miningProgress = 0;
    highlight.setProgress(0);
  }
}

// ── Block placement ───────────────────────────────────────
function handleBlockPlace(hit) {
  if (!controls.consumeUse()) return;
  if (!hit || hit.prevX === undefined) return;

  const blockType = hotbar.selectedBlock;
  if (!inventory.has(blockType)) return;

  const px = Math.floor(player.position.x);
  const py = Math.floor(player.position.y);
  const pz = Math.floor(player.position.z);
  if (hit.prevX === px && (hit.prevY === py || hit.prevY === py + 1) && hit.prevZ === pz) return;

  inventory.remove(blockType);
  const dirty = world.setBlock(hit.prevX, hit.prevY, hit.prevZ, blockType);
  dirty.forEach((k) => dirtyChunks.add(k));
}

// ── Chunk streaming ───────────────────────────────────────
function streamChunks() {
  const pcx = Math.floor(player.position.x / CHUNK_SIZE);
  const pcz = Math.floor(player.position.z / CHUNK_SIZE);

  for (let dx = -RENDER_DISTANCE; dx <= RENDER_DISTANCE; dx++) {
    for (let dz = -RENDER_DISTANCE; dz <= RENDER_DISTANCE; dz++) {
      const cx  = pcx + dx;
      const cz  = pcz + dz;
      const key = World.chunkKey(cx, cz);
      if (!world.chunks.has(key)) {
        world.ensureChunk(cx, cz);
        dirtyChunks.add(key);
      }
    }
  }

  let rebuilt = 0;
  for (const key of dirtyChunks) {
    if (rebuilt >= MAX_CHUNK_REBUILDS_PER_FRAME) break;
    rebuildChunk(key);
    dirtyChunks.delete(key);
    rebuilt++;
  }

  for (const key of chunkMeshes.keys()) {
    const [cx, cz] = key.split(',').map(Number);
    if (Math.abs(cx - pcx) > RENDER_DISTANCE + 1 || Math.abs(cz - pcz) > RENDER_DISTANCE + 1) {
      unloadChunk(key);
    }
  }
}

// ─── Game Loop ─────────────────────────────────────────────
const clock = new THREE.Clock();

function gameLoop() {
  requestAnimationFrame(gameLoop);
  const dt = Math.min(clock.getDelta(), 0.1);

  if (controls.locked) {
    if (controls.consumeSlotChange()) hotbar.select(controls.selectedSlot);

    hotbar.show();
    hotbar.render(inventory);
    healthBar.show();
    healthBar.update(player.health);

    // Physics
    player.update(dt, controls.getMoveDirection(), controls.consumeJump());

    // Raycast for block targeting
    const hit = raycast(world, player.position, controls.pitch, controls.yaw);

    // Interactions (mob hit → mining → place — in priority order)
    const hitMob = handleMobHit();
    if (!hitMob) handleMining(dt, hit);
    handleBlockPlace(hit);

    // Highlight
    highlight.update(hit);

    // Drops pickup
    dropManager.update(dt, player.position, (blockType) => {
      inventory.add(blockType);
    });

    // Mobs
    mobManager.update(dt, player.position.x, player.position.z);

    // Chunk streaming
    streamChunks();

    // Camera
    renderer.camera.position.set(
      player.position.x,
      player.position.y + PLAYER_HEIGHT - 0.2,
      player.position.z,
    );
    const euler = new THREE.Euler(controls.pitch, controls.yaw, 0, 'YXZ');
    renderer.camera.quaternion.setFromEuler(euler);

    debug.update(dt, player, controls.selectedSlot, chunkMeshes.size, controls.showDebug);
  } else {
    hotbar.hide();
    healthBar.hide();
  }

  renderer.render();
}

gameLoop();
