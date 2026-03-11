import * as THREE from 'three';

/**
 * Wireframe cube overlay shown on the block the player is looking at.
 */
export class Highlight {
  constructor(scene) {
    const geo = new THREE.BoxGeometry(1.005, 1.005, 1.005);
    const mat = new THREE.MeshBasicMaterial({
      color: 0x000000,
      wireframe: true,
      transparent: true,
      opacity: 0.4,
    });
    this.mesh = new THREE.Mesh(geo, mat);
    this.mesh.visible = false;
    scene.add(this.mesh);
  }

  /**
   * Move the highlight to a world-space block position.
   * Pass `null` to hide it.
   *
   * @param {{ x: number, y: number, z: number } | null} hit
   */
  update(hit) {
    if (hit) {
      this.mesh.position.set(hit.x + 0.5, hit.y + 0.5, hit.z + 0.5);
      this.mesh.visible = true;
    } else {
      this.mesh.visible = false;
    }
  }
}