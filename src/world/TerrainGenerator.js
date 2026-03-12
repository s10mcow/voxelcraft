import { CHUNK_SIZE, WORLD_HEIGHT, WORLD_SEED } from '../config.js';
import { BlockType } from './blocks.js';
import { SimplexNoise } from '../utils/SimplexNoise.js';
import { Chunk } from './Chunk.js';

const noise = new SimplexNoise(WORLD_SEED);

// ── Height constants ──────────────────────────────────────
const WATER_LEVEL     = 50;  // sea level
const PLAINS_BASE     = 65;  // typical plains surface y
const MOUNTAIN_BASE   = 90;  // typical mountain base y
const COBBLE_ABOVE    = 108; // cobblestone peaks above this
const STONE_ABOVE     = 102; // stone surface above this (in mountains)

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

  // Plains: gentle rolls, raw range ≈ ±7
  const plainsH =
    noise.noise2D(wx * 0.025, wz * 0.025) * 4 +
    noise.noise2D(wx * 0.07,  wz * 0.07)  * 2 +
    noise.noise2D(wx * 0.15,  wz * 0.15)  * 1;

  // Mountains: dramatic peaks, raw range ≈ ±38
  const mountainH =
    noise.noise2D(wx * 0.007, wz * 0.007) * 22 +
    noise.noise2D(wx * 0.02,  wz * 0.02)  * 10 +
    noise.noise2D(wx * 0.06,  wz * 0.06)  * 4  +
    noise.noise2D(wx * 0.13,  wz * 0.13)  * 2;

  // Smooth blend: t=0 → pure plains, t=1 → pure mountains
  const t    = Math.max(0, Math.min(1, (biome + 0.25) / 0.5));
  const h    = plainsH * (1 - t) + mountainH * t;
  const base = PLAINS_BASE * (1 - t) + MOUNTAIN_BASE * t;

  return Math.max(2, Math.floor(h + base));
}

// ── Per-block deterministic RNG ───────────────────────────
function blockRng(wx, wy, wz) {
  let h = (wx * 374761393) ^ (wy * 1376312589) ^ (wz * 668265263);
  h = Math.imul(h ^ (h >>> 13), 1540483477);
  return ((h ^ (h >>> 15)) & 0xffffff) / 0xffffff;
}

// ── Chunk seeded RNG ─────────────────────────────────────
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

      // Bedrock layer
      chunk.data[Chunk.index(x, 0, z)] = BlockType.BEDROCK;

      for (let y = 1; y <= height && y < WORLD_HEIGHT; y++) {
        let type;
        if (y === height) {
          if (height < WATER_LEVEL) {
            type = BlockType.SAND;
          } else if (height > COBBLE_ABOVE) {
            type = BlockType.COBBLESTONE;
          } else if (height > STONE_ABOVE && biome > 0.1) {
            type = BlockType.STONE;
          } else {
            type = BlockType.GRASS;
          }
        } else if (y > height - 4) {
          type = (height > STONE_ABOVE && biome > 0.1) ? BlockType.STONE : BlockType.DIRT;
        } else {
          type = BlockType.STONE;
        }
        chunk.data[Chunk.index(x, y, z)] = type;
      }

      // Water fill
      for (let y = 1; y < WATER_LEVEL; y++) {
        const idx = Chunk.index(x, y, z);
        if (chunk.data[idx] === BlockType.AIR) chunk.data[idx] = BlockType.WATER;
      }
    }
  }

  // ── Ore generation ──────────────────────────────────
  for (let x = 0; x < CHUNK_SIZE; x++) {
    for (let z = 0; z < CHUNK_SIZE; z++) {
      const wx = cx * CHUNK_SIZE + x;
      const wz = cz * CHUNK_SIZE + z;
      const height = getTerrainHeight(wx, wz);

      for (let y = 1; y < Math.min(height - 2, WORLD_HEIGHT); y++) {
        const idx = Chunk.index(x, y, z);
        if (chunk.data[idx] !== BlockType.STONE) continue;

        const r = blockRng(wx, y, wz);

        // Rarest first so they aren't masked by more common checks
        if      (y <= 16 && r < 0.006)  chunk.data[idx] = BlockType.DIAMOND_ORE;
        else if (y <= 25 && r < 0.014)  chunk.data[idx] = BlockType.GOLD_ORE;
        else if (y <= 50 && r < 0.032)  chunk.data[idx] = BlockType.IRON_ORE;
        else if (y <= 60 && r < 0.050)  chunk.data[idx] = BlockType.COPPER_ORE;
        else if (y <= 80 && r < 0.080)  chunk.data[idx] = BlockType.COAL_ORE;
      }
    }
  }

  // ── Trees ───────────────────────────────────────────
  const biomeCenter = getBiome(cx * CHUNK_SIZE + 8, cz * CHUNK_SIZE + 8);
  const maxTrees = biomeCenter < -0.1 ? 5 : biomeCenter < 0.15 ? 3 : 1;
  const treeCount = Math.floor(chunkRng(cx, cz, 0) * maxTrees) + (biomeCenter < 0.2 ? 1 : 0);

  for (let t = 0; t < treeCount; t++) {
    const tx = Math.floor(chunkRng(cx, cz, t * 2 + 1) * (CHUNK_SIZE - 4)) + 2;
    const tz = Math.floor(chunkRng(cx, cz, t * 2 + 2) * (CHUNK_SIZE - 4)) + 2;
    const wx = cx * CHUNK_SIZE + tx;
    const wz = cz * CHUNK_SIZE + tz;
    const th = getTerrainHeight(wx, wz);

    // Trees only in low-altitude grass areas
    if (th < WATER_LEVEL + 2 || th > COBBLE_ABOVE - 8 || th >= WORLD_HEIGHT - 10) continue;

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
