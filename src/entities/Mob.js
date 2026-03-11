import * as THREE from 'three';
import { MOB_DEFS } from '../world/mobs.js';

const MOB_GRAVITY = -20;

/**
 * A single mob entity: mesh, physics, simple wander AI, and damage handling.
 */
export class Mob {
  constructor(type, x, y, z, world) {
    this.type = type;
    this.world = world;
    const def = MOB_DEFS[type];

    this.health = def.health;
    this.maxHealth = def.health;
    this.dead = false;

    this.position = new THREE.Vector3(x, y, z);
    this.velocity = new THREE.Vector3();
    this.onGround = false;

    // AI state
    this._walkDir = new THREE.Vector3();
    this._walkTimer = Math.random() * 2;
    this._facing = Math.random() * Math.PI * 2;
    this._damageFlash = 0;

    this.group = new THREE.Group();
    this._originalColors = new Map();
    this._buildMesh(def);
    this.group.position.copy(this.position);
  }

  _buildMesh(def) {
    const mat = (color) => new THREE.MeshLambertMaterial({ color });
    const box = (w, h, d, color) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color));
      this._originalColors.set(m, new THREE.Color(color));
      return m;
    };

    const { body, head, legs } = def;
    const legH = legs.h;

    // Body
    const bodyMesh = box(body.w, body.h, body.d, body.color);
    bodyMesh.position.y = legH + body.h / 2;
    this.group.add(bodyMesh);

    // Head (at front-top of body)
    const headMesh = box(head.w, head.h, head.d, head.color);
    headMesh.position.set(0, legH + body.h * 0.75 + head.h / 2, body.d / 2 + head.d * 0.3);
    this.group.add(headMesh);

    // Legs
    const legOffsets = legs.count === 4
      ? [
          [-body.w * 0.28,  body.d * 0.28],
          [ body.w * 0.28,  body.d * 0.28],
          [-body.w * 0.28, -body.d * 0.28],
          [ body.w * 0.28, -body.d * 0.28],
        ]
      : [
          [-body.w * 0.2, 0],
          [ body.w * 0.2, 0],
        ];

    for (const [lx, lz] of legOffsets) {
      const leg = box(legs.w, legH, legs.w, legs.color);
      leg.position.set(lx, legH / 2, lz);
      this.group.add(leg);
    }
  }

  takeDamage(amount) {
    this.health = Math.max(0, this.health - amount);
    this.group.traverse((c) => {
      if (c.isMesh) c.material.color.set(0xff3333);
    });
    this._damageFlash = 0.2;
    return this.health <= 0;
  }

  rollDrops() {
    return MOB_DEFS[this.type].drops.map(({ item, min, max }) => {
      const qty = min + Math.floor(Math.random() * (max - min + 1));
      return `${qty}x ${item}`;
    });
  }

  update(dt) {
    // Restore colors after damage flash
    if (this._damageFlash > 0) {
      this._damageFlash -= dt;
      if (this._damageFlash <= 0) {
        this.group.traverse((c) => {
          if (c.isMesh) {
            const orig = this._originalColors.get(c);
            if (orig) c.material.color.copy(orig);
          }
        });
      }
    }

    // Wander AI: pick a new direction periodically
    this._walkTimer -= dt;
    if (this._walkTimer <= 0) {
      if (Math.random() < 0.55) {
        this._facing = Math.random() * Math.PI * 2;
        this._walkDir.set(Math.sin(this._facing), 0, Math.cos(this._facing));
        this._walkTimer = 1.5 + Math.random() * 3;
      } else {
        this._walkDir.set(0, 0, 0);
        this._walkTimer = 1 + Math.random() * 2;
      }
    }

    const { speed } = MOB_DEFS[this.type];

    // Gravity
    this.velocity.y += MOB_GRAVITY * dt;

    // Horizontal movement (stop and re-pick direction on collision)
    const nx = this.position.x + this._walkDir.x * speed * dt;
    if (!this._collidesAt(nx, this.position.y, this.position.z)) {
      this.position.x = nx;
    } else {
      this._walkDir.set(0, 0, 0);
      this._walkTimer = 0;
    }

    const nz = this.position.z + this._walkDir.z * speed * dt;
    if (!this._collidesAt(this.position.x, this.position.y, nz)) {
      this.position.z = nz;
    } else {
      this._walkDir.set(0, 0, 0);
      this._walkTimer = 0;
    }

    // Vertical
    const ny = this.position.y + this.velocity.y * dt;
    if (!this._collidesAt(this.position.x, ny, this.position.z)) {
      this.position.y = ny;
      this.onGround = false;
    } else {
      if (this.velocity.y < 0) this.onGround = true;
      this.velocity.y = 0;
    }

    if (this.position.y < 0) {
      this.position.y = 50;
      this.velocity.y = 0;
    }

    // Face walk direction
    if (this._walkDir.lengthSq() > 0.01) {
      this.group.rotation.y = Math.atan2(this._walkDir.x, this._walkDir.z);
    }

    this.group.position.copy(this.position);
  }

  _collidesAt(x, y, z) {
    const r = 0.3;
    const h = MOB_DEFS[this.type].height;
    for (let dy = 0; dy < Math.ceil(h); dy++) {
      for (const dx of [-1, 0, 1]) {
        for (const dz of [-1, 0, 1]) {
          if (this.world.isSolid(Math.floor(x + dx * r), Math.floor(y + dy), Math.floor(z + dz * r))) {
            return true;
          }
        }
      }
    }
    return false;
  }
}
