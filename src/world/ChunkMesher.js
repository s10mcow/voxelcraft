import * as THREE from 'three';
import { CHUNK_SIZE, WORLD_HEIGHT } from '../config.js';
import { BlockType, BLOCK_COLORS, BLOCK_FLAGS, isOpaque } from './blocks.js';

/**
 * Builds Three.js geometry for a chunk by emitting only the visible faces
 * (greedy-ish per-material batching).
 */

// ── Face definitions ────────────────────────────────────
const FACES = [
  { dir: [0, 1, 0],  face: 'top',    corners: [[0,1,1],[1,1,1],[1,1,0],[0,1,0]] },
  { dir: [0, -1, 0], face: 'bottom', corners: [[0,0,0],[1,0,0],[1,0,1],[0,0,1]] },
  { dir: [1, 0, 0],  face: 'side',   corners: [[1,0,0],[1,1,0],[1,1,1],[1,0,1]] },
  { dir: [-1, 0, 0], face: 'side',   corners: [[0,0,1],[0,1,1],[0,1,0],[0,0,0]] },
  { dir: [0, 0, 1],  face: 'side',   corners: [[1,0,1],[1,1,1],[0,1,1],[0,0,1]] },
  { dir: [0, 0, -1], face: 'side',   corners: [[0,0,0],[0,1,0],[1,1,0],[1,0,0]] },
];

// ── Material cache ──────────────────────────────────────
const materialCache = new Map();

function getMaterial(blockType, faceName) {
  const colors = BLOCK_COLORS[blockType];
  if (!colors) return null;

  const color =
    faceName === 'top' ? colors.top : faceName === 'bottom' ? colors.bottom : colors.side;
  const key = `${blockType}_${faceName}`;

  if (!materialCache.has(key)) {
    const opts = { color, flatShading: true };
    const flags = BLOCK_FLAGS[blockType];
    if (flags?.transparent) {
      opts.transparent = true;
      opts.opacity = flags.opacity ?? 0.8;
    }
    materialCache.set(key, new THREE.MeshLambertMaterial(opts));
  }
  return materialCache.get(key);
}

// ── Public API ──────────────────────────────────────────

/**
 * Build an array of Three.js meshes for the given chunk.
 *
 * @param {import('./Chunk.js').Chunk} chunk
 * @param {import('./World.js').World} world – needed to sample neighbours
 * @returns {THREE.Mesh[]}
 */
export function buildChunkMeshes(chunk, world) {
  const { cx, cz } = chunk;

  // Group vertex data by material key
  /** @type {Map<string, {mat: THREE.Material, positions: number[], indices: number[], normals: number[]}>} */
  const groups = new Map();

  for (let x = 0; x < CHUNK_SIZE; x++) {
    for (let y = 0; y < WORLD_HEIGHT; y++) {
      for (let z = 0; z < CHUNK_SIZE; z++) {
        const block = chunk.getBlock(x, y, z);
        if (block === BlockType.AIR) continue;

        const wx = cx * CHUNK_SIZE + x;
        const wz = cz * CHUNK_SIZE + z;

        for (const { dir, face, corners } of FACES) {
          const nx = wx + dir[0];
          const ny = y + dir[1];
          const nz = wz + dir[2];
          const neighbor = world.getBlock(nx, ny, nz);

          // Skip face if neighbour is opaque (unless we're water next to water)
          if (isOpaque(neighbor)) continue;
          if (block === BlockType.WATER && neighbor === BlockType.WATER) continue;

          const mat = getMaterial(block, face);
          if (!mat) continue;

          const matKey = `${block}_${face}`;
          if (!groups.has(matKey)) {
            groups.set(matKey, { mat, positions: [], indices: [], normals: [] });
          }
          const g = groups.get(matKey);
          const vi = g.positions.length / 3;

          for (const c of corners) {
            g.positions.push(wx + c[0], y + c[1], wz + c[2]);
            g.normals.push(dir[0], dir[1], dir[2]);
          }
          g.indices.push(vi, vi + 1, vi + 2, vi, vi + 2, vi + 3);
        }
      }
    }
  }

  // Convert grouped data into meshes
  const meshes = [];
  for (const [, { mat, positions, indices, normals }] of groups) {
    if (positions.length === 0) continue;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    geo.setIndex(indices);
    meshes.push(new THREE.Mesh(geo, mat));
  }

  return meshes;
}