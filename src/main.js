import * as THREE from 'three';
import {
  CHUNK_SIZE,
  RENDER_DISTANCE,
  PLAYER_HEIGHT,
  MAX_CHUNK_REBUILDS_PER_FRAME,
} from './config.js';
import { BlockType } from './world/blocks.js';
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
import { MobManager } from './entities/MobManager.js';
import { REACH_DISTANCE } from './config.js';

// ─── Bootstrap ─────────────────────────────────────────────
const world = new World();
const renderer = new Renderer();
const controls = new Controls(renderer.domElement);
const player = new Player(world);
const highlight = new Highlight(renderer.scene);
const hotbar = new Hotbar();
const debug = new Debug();
const blocker = new Blocker(controls);
const healthBar = new HealthBar();
const notification = new Notification();
const mobManager = new MobManager(renderer.scene, world);

// ── Generate initial chunks & spawn player ────────────────
for (let dx = -RENDER_DISTANCE; dx <= RENDER_DISTANCE; dx++) {
  for (let dz = -RENDER_DISTANCE; dz <= RENDER_DISTANCE; dz++) {
    world.ensureChunk(dx, dz);
  }
}
player.spawnAboveTerrain();
mobManager.spawnInitial(player.position.x, player.position.z);

// ── Chunk mesh management ─────────────────────────────────
/** @type {Map<string, THREE.Mesh[]>} */
const chunkMeshes = new Map();
const dirtyChunks = new Set();

// Mark everything dirty on first load
for (const key of world.chunks.keys()) dirtyChunks.add(key);

function rebuildChunk(key) {
  const [cx, cz] = key.split(',').map(Number);
  const chunk = world.getChunk(cx, cz);
  if (!chunk) return;

  // Remove old meshes
  const old = chunkMeshes.get(key);
  if (old) old.forEach((m) => { renderer.scene.remove(m); m.geometry.dispose(); });

  // Build new meshes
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

function handleMobInteraction() {
  if (!controls.pendingAttack) return false;
  const dir = new THREE.Vector3();
  renderer.camera.getWorldDirection(dir);
  mobRaycaster.set(renderer.camera.position, dir);
  const hits = mobRaycaster.intersectObjects(mobManager.getAllMeshes(), false);
  if (hits.length === 0) return false;

  controls.consumeAttack(); // prevent block from also being broken
  const mob = mobManager.getMobByMesh(hits[0].object);
  if (!mob) return true;

  const drops = mobManager.hitMob(mob);
  if (drops) {
    const name = mob.type.charAt(0).toUpperCase() + mob.type.slice(1);
    notification.show([`${name} dropped:`, ...drops]);
  }
  return true;
}

// ── Block interaction ─────────────────────────────────────
function handleBlockInteraction() {
  const hit = raycast(world, player.position, controls.pitch, controls.yaw);

  // Break
  if (controls.consumeAttack() && hit) {
    const dirty = world.setBlock(hit.x, hit.y, hit.z, BlockType.AIR);
    dirty.forEach((k) => dirtyChunks.add(k));
  }

  // Place
  if (controls.consumeUse() && hit && hit.prevX !== undefined) {
    const px = Math.floor(player.position.x);
    const py = Math.floor(player.position.y);
    const pz = Math.floor(player.position.z);
    // Don't place inside the player
    if (hit.prevX === px && (hit.prevY === py || hit.prevY === py + 1) && hit.prevZ === pz) {
      return hit;
    }
    const dirty = world.setBlock(hit.prevX, hit.prevY, hit.prevZ, hotbar.selectedBlock);
    dirty.forEach((k) => dirtyChunks.add(k));
  }

  return hit;
}

// ── Chunk streaming ───────────────────────────────────────
function streamChunks() {
  const pcx = Math.floor(player.position.x / CHUNK_SIZE);
  const pcz = Math.floor(player.position.z / CHUNK_SIZE);

  // Load nearby
  for (let dx = -RENDER_DISTANCE; dx <= RENDER_DISTANCE; dx++) {
    for (let dz = -RENDER_DISTANCE; dz <= RENDER_DISTANCE; dz++) {
      const cx = pcx + dx;
      const cz = pcz + dz;
      const key = World.chunkKey(cx, cz);
      if (!world.chunks.has(key)) {
        world.ensureChunk(cx, cz);
        dirtyChunks.add(key);
      }
    }
  }

  // Rebuild dirty (capped per frame)
  let rebuilt = 0;
  for (const key of dirtyChunks) {
    if (rebuilt >= MAX_CHUNK_REBUILDS_PER_FRAME) break;
    rebuildChunk(key);
    dirtyChunks.delete(key);
    rebuilt++;
  }

  // Unload far away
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
    // Hotbar selection
    if (controls.consumeSlotChange()) {
      hotbar.select(controls.selectedSlot);
    }
    hotbar.show();
    healthBar.show();
    healthBar.update(player.health);

    // Player physics
    player.update(dt, controls.getMoveDirection(), controls.consumeJump());

    // Mob interaction (checked first so it consumes attack before block logic)
    handleMobInteraction();

    // Block interaction + highlight
    const hit = handleBlockInteraction();
    highlight.update(hit);

    // Mobs
    mobManager.update(dt, player.position.x, player.position.z);

    // Stream chunks around the player
    streamChunks();

    // Camera
    renderer.camera.position.set(
      player.position.x,
      player.position.y + PLAYER_HEIGHT - 0.2,
      player.position.z,
    );
    const euler = new THREE.Euler(controls.pitch, controls.yaw, 0, 'YXZ');
    renderer.camera.quaternion.setFromEuler(euler);

    // Debug overlay
    debug.update(dt, player, controls.selectedSlot, chunkMeshes.size, controls.showDebug);
  } else {
    hotbar.hide();
    healthBar.hide();
  }

  renderer.render();
}

gameLoop();