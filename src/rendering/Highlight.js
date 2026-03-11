import * as THREE from 'three';

/**
 * Wireframe cube on the targeted block, plus a dark overlay that fills in
 * to show mining progress (0 = nothing, 1 = fully mined).
 */
export class Highlight {
  constructor(scene) {
    // Wireframe outline
    this.mesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.005, 1.005, 1.005),
      new THREE.MeshBasicMaterial({ color: 0x000000, wireframe: true, transparent: true, opacity: 0.4 }),
    );
    this.mesh.visible = false;
    scene.add(this.mesh);

    // Mining-progress overlay (darkens as you mine)
    this._overlay = new THREE.Mesh(
      new THREE.BoxGeometry(1.002, 1.002, 1.002),
      new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0, depthWrite: false }),
    );
    this._overlay.visible = false;
    scene.add(this._overlay);

    this._progress = 0;
  }

  setProgress(t) {
    this._progress = t;
  }

  update(hit) {
    if (hit) {
      this.mesh.position.set(hit.x + 0.5, hit.y + 0.5, hit.z + 0.5);
      this.mesh.visible = true;
      this._overlay.position.copy(this.mesh.position);
      this._overlay.visible = this._progress > 0;
      this._overlay.material.opacity = this._progress * 0.75;
    } else {
      this.mesh.visible = false;
      this._overlay.visible = false;
    }
  }
}
