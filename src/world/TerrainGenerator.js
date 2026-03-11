import { CHUNK_SIZE, WORLD_HEIGHT, WORLD_SEED } from '../config.js';
import { BlockType } from './blocks.js';
import { SimplexNoise } from '../utils/SimplexNoise.js';
import { Chunk } from './Chunk.js';

const noise = new SimplexNoise(WORLD_SEED);

/**
 * Sample a biome value at world (x,z): -1 = pure plains, +1 = pure mountains.
 */
function getBiome(wx, wz) {
  return noise.noise2D(wx * 0.003, wz * 0.003);
}

/**
 * Compute terrain height at world (x, z) using biome-blended noise.
 */
export function getTerrainHeight(wx, wz) {
  const biome = getBiome(wx, wz);

  // Plains: gentle rolls, range ~26-35
  const plainsH =
    noise.noise2D(wx * 0.025, wz * 0.025) * 4 +
    noise.noise2D(wx * 0.07,  wz * 0.07)  * 2 +
    noise.noise2D(wx * 0.15,  wz * 0.15)  * 1;

  // Mountains: dramatic peaks, range ~30-58
  const mountainH =
    noise.noise2D(wx * 0.007, wz * 0.007) * 22 +
    noise.noise2D(wx * 0.02,  wz * 0.02)  * 10 +
    noise.noise2D(wx * 0.06,  wz * 0.06)  * 4  +
    noise.noise2D(wx * 0.13,  wz * 0.13)  * 2;

  // Smooth blend: t=0 when biome<=-0.25, t=1 when biome>=0.25
  const t = Math.max(0, Math.min(1, (biome + 0.25) / 0.5));
  const h = plainsH * (1 - t) + mountainH * t;

  return Math.floor(h + 30);
}

function chunkRng(cx, cz, n) {
  let s = (Math.abs(cx * 73856093 ^ cz * 19349663) + n) * 2654435761;
  s ^= s >> 16;
  return (s & 0xffff) / 0xffff;
}

export function generateChunk(cx, cz) {
  const chunk = new Chunk(cx, cz);

  // ── Base terrain ────────────────────────────────────
  for (let x = 0; x < CHUNK_SIZE; x++) {
    for (let z = 0; z < CHUNK_SIZE; z++) {
      const wx = cx * CHUNK_SIZE + x;
      const wz = cz * CHUNK_SIZE + z;
      const height = getTerrainHeight(wx, wz);
      const biome  = getBiome(wx, wz);

      for (let y = 0; y <= height && y < WORLD_HEIGHT; y++) {
        let type;
        if (y === height) {
          if (height < 25) {
            type = BlockType.SAND;
          } else if (height > 47) {
            type = BlockType.COBBLESTONE;
          } else if (height > 42 && biome > 0.1) {
            type = BlockType.STONE;
          } else {
            type = BlockType.GRASS;
          }
        } else if (y > height - 4) {
          type = (height > 42 && biome > 0.1) ? BlockType.STONE : BlockType.DIRT;
        } else {
          type = BlockType.STONE;
        }
        chunk.data[Chunk.index(x, y, z)] = type;
      }

      // Water fill
      for (let y = 0; y < 24; y++) {
        const idx = Chunk.index(x, y, z);
        if (chunk.data[idx] === BlockType.AIR) chunk.data[idx] = BlockType.WATER;
      }
    }
  }

  // ── Trees ───────────────────────────────────────────
  // More trees on plains, fewer near mountains
  const biomeCenter = getBiome(cx * CHUNK_SIZE + 8, cz * CHUNK_SIZE + 8);
  const maxTrees = biomeCenter < -0.1 ? 5 : biomeCenter < 0.15 ? 3 : 1;
  const treeCount = Math.floor(chunkRng(cx, cz, 0) * maxTrees) + (biomeCenter < 0.2 ? 1 : 0);

  for (let t = 0; t < treeCount; t++) {
    const tx = Math.floor(chunkRng(cx, cz, t * 2 + 1) * (CHUNK_SIZE - 4)) + 2;
    const tz = Math.floor(chunkRng(cx, cz, t * 2 + 2) * (CHUNK_SIZE - 4)) + 2;
    const wx = cx * CHUNK_SIZE + tx;
    const wz = cz * CHUNK_SIZE + tz;
    const th = getTerrainHeight(wx, wz);

    if (th < 26 || th > 44 || th >= WORLD_HEIGHT - 10) continue;

    const trunkH = 4 + Math.floor(chunkRng(cx, cz, t * 3) * 3);

    for (let y = th + 1; y <= th + trunkH && y < WORLD_HEIGHT; y++) {
      chunk.data[Chunk.index(tx, y, tz)] = BlockType.WOOD;
    }

    const leafStart = th + trunkH - 1;
    const leafEnd   = th + trunkH + 2;
    for (let ly = leafStart; ly <= leafEnd && ly < WORLD_HEIGHT; ly++) {
      const r = ly < leafEnd ? 2 : 1;
      for (let lx = -r; lx <= r; lx++) {
        for (let lz = -r; lz <= r; lz++) {
          if (
            Math.abs(lx) === r &&
            Math.abs(lz) === r &&
            chunkRng(cx, cz, ly + lx + lz + t * 7) > 0.5
          ) continue;
          const px = tx + lx;
          const pz = tz + lz;
          if (px >= 0 && px < CHUNK_SIZE && pz >= 0 && pz < CHUNK_SIZE) {
            const idx = Chunk.index(px, ly, pz);
            if (chunk.data[idx] === BlockType.AIR) chunk.data[idx] = BlockType.LEAVES;
          }
        }
      }
    }
  }

  return chunk;
}
