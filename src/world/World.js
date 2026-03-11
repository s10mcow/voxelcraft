import { CHUNK_SIZE, WORLD_HEIGHT } from '../config.js';
import { BlockType, isSolidBlock } from './blocks.js';
import { generateChunk, getTerrainHeight } from './TerrainGenerator.js';

/**
 * Manages all loaded chunks and provides helpers for reading / writing blocks
 * using world-space coordinates.
 */
export class World {
  constructor() {
    /** @type {Map<string, import('./Chunk.js').Chunk>} */
    this.chunks = new Map();
  }

  // ── Coordinate helpers ──────────────────────────────

  static chunkKey(cx, cz) {
    return `${cx},${cz}`;
  }

  static worldToChunk(wx, wz) {
    return {
      cx: Math.floor(wx / CHUNK_SIZE),
      cz: Math.floor(wz / CHUNK_SIZE),
    };
  }

  static worldToLocal(w, size = CHUNK_SIZE) {
    return ((w % size) + size) % size;
  }

  // ── Chunk management ────────────────────────────────

  getChunk(cx, cz) {
    return this.chunks.get(World.chunkKey(cx, cz)) ?? null;
  }

  /**
   * Ensure a chunk exists at (cx, cz), generating it if needed.
   * @returns {import('./Chunk.js').Chunk}
   */
  ensureChunk(cx, cz) {
    const key = World.chunkKey(cx, cz);
    if (!this.chunks.has(key)) {
      const chunk = generateChunk(cx, cz);
      this.chunks.set(key, chunk);
    }
    return this.chunks.get(key);
  }

  // ── Block access (world coords) ────────────────────

  getBlock(wx, wy, wz) {
    if (wy < 0 || wy >= WORLD_HEIGHT) return BlockType.AIR;
    const { cx, cz } = World.worldToChunk(wx, wz);
    const chunk = this.getChunk(cx, cz);
    if (!chunk) return BlockType.AIR;
    const lx = World.worldToLocal(wx);
    const lz = World.worldToLocal(wz);
    return chunk.getBlock(lx, wy, lz);
  }

  setBlock(wx, wy, wz, type) {
    if (wy < 0 || wy >= WORLD_HEIGHT) return [];
    const { cx, cz } = World.worldToChunk(wx, wz);
    const chunk = this.ensureChunk(cx, cz);
    const lx = World.worldToLocal(wx);
    const lz = World.worldToLocal(wz);
    chunk.setBlock(lx, wy, lz, type);

    // Return list of chunk keys that need remeshing (neighbours on edges)
    const dirty = [World.chunkKey(cx, cz)];
    if (lx === 0) dirty.push(World.chunkKey(cx - 1, cz));
    if (lx === CHUNK_SIZE - 1) dirty.push(World.chunkKey(cx + 1, cz));
    if (lz === 0) dirty.push(World.chunkKey(cx, cz - 1));
    if (lz === CHUNK_SIZE - 1) dirty.push(World.chunkKey(cx, cz + 1));
    return dirty;
  }

  isSolid(wx, wy, wz) {
    return isSolidBlock(this.getBlock(wx, wy, wz));
  }

  /** Convenience: terrain height used for spawn positioning. */
  getTerrainHeight(wx, wz) {
    return getTerrainHeight(wx, wz);
  }
}