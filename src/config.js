/**
 * Global game configuration constants.
 * Tweak these to change gameplay feel, performance, and world shape.
 */

// ── World ────────────────────────────────────────────────
export const CHUNK_SIZE = 16;
export const WORLD_HEIGHT = 128;
export const RENDER_DISTANCE = 4;
export const WORLD_SEED = 42;

// ── Physics ──────────────────────────────────────────────
export const GRAVITY = -25;
export const JUMP_FORCE = 9;
export const MOVE_SPEED = 5;

// ── Player ───────────────────────────────────────────────
export const PLAYER_HEIGHT = 1.7;
export const PLAYER_RADIUS = 0.3;
export const REACH_DISTANCE = 6;

// ── Rendering ────────────────────────────────────────────
export const FOV = 75;
export const NEAR_PLANE = 0.1;
export const FAR_PLANE = 1000;
export const MAX_CHUNK_REBUILDS_PER_FRAME = 2;