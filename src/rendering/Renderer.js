import * as THREE from 'three';
import { FOV, NEAR_PLANE, FAR_PLANE, CHUNK_SIZE, RENDER_DISTANCE } from '../config.js';

const SKY_DAY   = new THREE.Color(0x87ceeb);
const SKY_NIGHT = new THREE.Color(0x05070f);
const FOG_DAY   = new THREE.Color(0x87ceeb);
const FOG_NIGHT = new THREE.Color(0x05070f);

/**
 * Owns the Three.js renderer, scene, camera, and lighting.
 */
export class Renderer {
  constructor() {
    // ── Scene ─────────────────────────────────────────
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(SKY_DAY);
    this.scene.fog = new THREE.Fog(
      FOG_DAY,
      CHUNK_SIZE * (RENDER_DISTANCE - 1),
      CHUNK_SIZE * RENDER_DISTANCE,
    );

    // ── Camera ────────────────────────────────────────
    this.camera = new THREE.PerspectiveCamera(
      FOV,
      window.innerWidth / window.innerHeight,
      NEAR_PLANE,
      FAR_PLANE,
    );

    // ── WebGL renderer ────────────────────────────────
    this.webgl = new THREE.WebGLRenderer({ antialias: true });
    this.webgl.setSize(window.innerWidth, window.innerHeight);
    this.webgl.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    document.body.appendChild(this.webgl.domElement);

    // ── Lighting ──────────────────────────────────────
    this._ambient = new THREE.AmbientLight(0x8899aa, 0.6);
    this.scene.add(this._ambient);

    this._sun = new THREE.DirectionalLight(0xfff5e0, 0.9);
    this._sun.position.set(100, 150, 50);
    this.scene.add(this._sun);

    this._hemi = new THREE.HemisphereLight(0x87ceeb, 0x5ea832, 0.3);
    this.scene.add(this._hemi);

    // ── Resize handler ────────────────────────────────
    window.addEventListener('resize', () => this._onResize());
  }

  get domElement() {
    return this.webgl.domElement;
  }

  /**
   * Adjust scene lighting/sky based on time of day.
   * @param {number} f  0 = full night, 1 = full day
   */
  setDaylight(f) {
    const sky = SKY_NIGHT.clone().lerp(SKY_DAY, f);
    this.scene.background.copy(sky);
    this.scene.fog.color.copy(FOG_NIGHT.clone().lerp(FOG_DAY, f));

    this._ambient.intensity  = 0.05 + f * 0.55;
    this._sun.intensity      = f * 0.9;
    this._hemi.intensity     = f * 0.3;

    // Moon: faint blue-white glow at night
    this._sun.color.set(f > 0.5 ? 0xfff5e0 : 0x8899cc);
  }

  render() {
    this.webgl.render(this.scene, this.camera);
  }

  /** @private */
  _onResize() {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.webgl.setSize(window.innerWidth, window.innerHeight);
  }
}
