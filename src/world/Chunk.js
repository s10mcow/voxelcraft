import { CHUNK_SIZE, WORLD_HEIGHT } from '../config.js';
import { BlockType } from './blocks.js';

/**
 * A single vertical column of blocks (CHUNK_SIZE x WORLD_HEIGHT x CHUNK_SIZE).
 * Data is stored in a flat Uint8Array indexed as [x][y][z].
 */
export class Chunk {
  /**
   * @param {number} cx – chunk x coordinate (in chunk-space)
   * @param {number} cz – chunk z coordinate
   */
  constructor(cx, cz) {
    this.cx = cx;
    this.cz = cz;
    this.data = new Uint8Array(CHUNK_SIZE * WORLD_HEIGHT * CHUNK_SIZE);
    this.dirty = true;
  }

  // ── Helpers ──────────────────────────────────────────

  static index(lx, ly, lz) {
    return lx * WORLD_HEIGHT * CHUNK_SIZE + ly * CHUNK_SIZE + lz;
  }

  getBlock(lx, ly, lz) {
    if (ly < 0 || ly >= WORLD_HEIGHT) return BlockType.AIR;
    return this.data[Chunk.index(lx, ly, lz)];
  }

  setBlock(lx, ly, lz, type) {
    if (ly < 0 || ly >= WORLD_HEIGHT) return;
    this.data[Chunk.index(lx, ly, lz)] = type;
    this.dirty = true;
  }
}