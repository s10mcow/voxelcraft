import * as THREE from 'three';
import { FOV, NEAR_PLANE, FAR_PLANE, CHUNK_SIZE, RENDER_DISTANCE } from '../config.js';

/**
 * Owns the Three.js renderer, scene, camera, and lighting.
 */
export class Renderer {
  constructor() {
    // ── Scene ─────────────────────────────────────────
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x87ceeb);
    this.scene.fog = new THREE.Fog(
      0x87ceeb,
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
    this.scene.add(new THREE.AmbientLight(0x8899aa, 0.6));

    const sun = new THREE.DirectionalLight(0xfff5e0, 0.9);
    sun.position.set(100, 150, 50);
    this.scene.add(sun);

    this.scene.add(new THREE.HemisphereLight(0x87ceeb, 0x5ea832, 0.3));

    // ── Resize handler ────────────────────────────────
    window.addEventListener('resize', () => this._onResize());
  }

  get domElement() {
    return this.webgl.domElement;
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