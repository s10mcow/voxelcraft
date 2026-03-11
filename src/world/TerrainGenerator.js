import { CHUNK_SIZE, WORLD_HEIGHT, WORLD_SEED } from '../config.js';
import { BlockType } from './blocks.js';
import { SimplexNoise } from '../utils/SimplexNoise.js';
import { Chunk } from './Chunk.js';

const noise = new SimplexNoise(WORLD_SEED);

/**
 * Compute terrain height at a given world (x, z) using layered noise.
 */
export function getTerrainHeight(wx, wz) {
  let h = 0;
  h += noise.noise2D(wx * 0.01, wz * 0.01) * 20;
  h += noise.noise2D(wx * 0.05, wz * 0.05) * 8;
  h += noise.noise2D(wx * 0.1, wz * 0.1) * 3;
  return Math.floor(h + 30);
}

/**
 * Simple seeded RNG helper scoped to a chunk position.
 */
function chunkRng(cx, cz, n) {
  let s = (Math.abs(cx * 73856093 ^ cz * 19349663) + n) * 2654435761;
  s ^= s >> 16;
  return (s & 0xffff) / 0xffff;
}

/**
 * Populate a Chunk with terrain, water, and trees.
 */
export function generateChunk(cx, cz) {
  const chunk = new Chunk(cx, cz);

  // ── Base terrain ────────────────────────────────────
  for (let x = 0; x < CHUNK_SIZE; x++) {
    for (let z = 0; z < CHUNK_SIZE; z++) {
      const wx = cx * CHUNK_SIZE + x;
      const wz = cz * CHUNK_SIZE + z;
      const height = getTerrainHeight(wx, wz);

      for (let y = 0; y <= height && y < WORLD_HEIGHT; y++) {
        let type;
        if (y === height) {
          type = height < 25 ? BlockType.SAND : BlockType.GRASS;
        } else if (y > height - 4) {
          type = BlockType.DIRT;
        } else {
          type = BlockType.STONE;
        }
        chunk.data[Chunk.index(x, y, z)] = type;
      }

      // Fill water up to sea level
      for (let y = 0; y < 24; y++) {
        const idx = Chunk.index(x, y, z);
        if (chunk.data[idx] === BlockType.AIR) {
          chunk.data[idx] = BlockType.WATER;
        }
      }
    }
  }

  // ── Trees ───────────────────────────────────────────
  const treeCount = Math.floor(chunkRng(cx, cz, 0) * 3) + 1;

  for (let t = 0; t < treeCount; t++) {
    const tx = Math.floor(chunkRng(cx, cz, t * 2 + 1) * (CHUNK_SIZE - 4)) + 2;
    const tz = Math.floor(chunkRng(cx, cz, t * 2 + 2) * (CHUNK_SIZE - 4)) + 2;
    const wx = cx * CHUNK_SIZE + tx;
    const wz = cz * CHUNK_SIZE + tz;
    const th = getTerrainHeight(wx, wz);

    if (th < 26 || th >= WORLD_HEIGHT - 10) continue;

    const trunkH = 4 + Math.floor(chunkRng(cx, cz, t * 3) * 3);

    // Trunk
    for (let y = th + 1; y <= th + trunkH && y < WORLD_HEIGHT; y++) {
      chunk.data[Chunk.index(tx, y, tz)] = BlockType.WOOD;
    }

    // Leaves
    const leafStart = th + trunkH - 1;
    const leafEnd = th + trunkH + 2;
    for (let ly = leafStart; ly <= leafEnd && ly < WORLD_HEIGHT; ly++) {
      const r = ly < leafEnd ? 2 : 1;
      for (let lx = -r; lx <= r; lx++) {
        for (let lz = -r; lz <= r; lz++) {
          // Round corners randomly
          if (
            Math.abs(lx) === r &&
            Math.abs(lz) === r &&
            chunkRng(cx, cz, ly + lx + lz + t * 7) > 0.5
          ) {
            continue;
          }
          const px = tx + lx;
          const pz = tz + lz;
          if (px >= 0 && px < CHUNK_SIZE && pz >= 0 && pz < CHUNK_SIZE) {
            const idx = Chunk.index(px, ly, pz);
            if (chunk.data[idx] === BlockType.AIR) {
              chunk.data[idx] = BlockType.LEAVES;
            }
          }
        }
      }
    }
  }

  return chunk;
}