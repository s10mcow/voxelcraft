# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Philosophy

Separate all concerns into multiple files. Keep each file as simple and focused as possible. Vite bundles everything together at the end.

## Commands

```bash
npm run dev      # Start dev server at localhost:3000 (auto-opens browser)
npm run build    # Production build to /dist
npm run preview  # Preview production build
```

No test framework is configured.

## Architecture

**VoxelCraft** is a browser-based Minecraft-style voxel game built with Three.js and Vite.

### Entry Point

`src/main.js` — bootstraps all systems, runs the `requestAnimationFrame` game loop, handles chunk streaming around the player, and orchestrates block interaction via raycasting.

### Global Config

`src/config.js` — all tuning constants: `CHUNK_SIZE=16`, `WORLD_HEIGHT=64`, `RENDER_DISTANCE=4`, `WORLD_SEED=42`, physics values (`GRAVITY`, `JUMP_FORCE`, `MOVE_SPEED`), `MAX_CHUNK_REBUILDS_PER_FRAME=2`.

### Module Structure

- **`src/world/`** — World state and generation
  - `World.js` — chunk map, world-space block access, coordinate conversion
  - `Chunk.js` — 16×64×16 block storage as flat `Uint8Array`, indexed `x * HEIGHT * SIZE + y * SIZE + z`
  - `blocks.js` — block type registry with per-face colors, transparency, and solidity flags
  - `TerrainGenerator.js` — simplex noise layered terrain (base/medium/fine scales), water at sea level y=24, deterministic tree placement
  - `ChunkMesher.js` — greedy face culling, groups faces by (blockType, faceName), builds `BufferGeometry` per material, max 2 rebuilds/frame

- **`src/player/`** — Player simulation
  - `Player.js` — gravity, per-axis collision detection, AABB box (radius 0.3, height 1.7)
  - `Controls.js` — keyboard (WASD, Space, F3, 1-7 slots), pointer-lock mouse, one-shot event flags
  - `Raycast.js` — 6-unit reach ray from player eye, returns hit block + adjacent air position

- **`src/rendering/`**
  - `Renderer.js` — Three.js scene, perspective camera (75° FOV), WebGL renderer, fog, ambient/directional/hemisphere lighting
  - `Highlight.js` — wireframe cube overlay on targeted block

- **`src/ui/`** — `Blocker.js` (start screen/pointer-lock gate), `Hotbar.js` (7 block slots), `Debug.js` (F3 overlay: FPS, XYZ, chunk coords)

- **`src/utils/SimplexNoise.js`** — seeded 2D Perlin-like noise

### Data Flow

1. **Generation**: `TerrainGenerator` + `SimplexNoise` → `Chunk.data`
2. **Meshing**: `Chunk` → `ChunkMesher` → Three.js `Mesh` → scene
3. **Interaction**: `Controls` → `Raycast` → `World.setBlock` → dirty chunk rebuild
4. **Physics**: `Controls` + gravity → `Player.update` (per-axis collision) → camera position

### Block Interaction

Left-click breaks blocks, right-click places the selected hotbar block. The raycast ignores water. Placing/breaking marks the affected chunk (and its neighbors if on an edge) as dirty for remeshing.
