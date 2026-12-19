// Die Welt der Gefühls-Probe: der Dorfplatz von Glockenau mit Bergen, Häusern, Turm und Tor.
// Norden ist +Z. Dort liegen das Tor, die Weite Matte und das Firnhorn.
import * as THREE from '../vendor/three.module.min.js';
import { rng, clamp, TAU } from './util.js';
import { mat, part } from './people.js';

export const STEP = 0.45;   // so hoch darf eine Stufe sein
export const CLIMB = 1.25;  // so hoch zieht sich der Held von selbst hoch

const C = {
  grassA: 0x7dbb55, grassB: 0x5fa347, dirt: 0xcdb78c, sand: 0xe2cfa0, stone: 0xb9b7ae, stoneD: 0x8f8e88,
  wood: 0x8a5a33, woodD: 0x6b4426, roof: 0x9c4a3c, roofD: 0x6f4a42, plaster: 0xf3ead8, pine: 0x2f6b46, pineD: 0x245638
};

function prism(w, h, d) {
  // Dreieck als Giebel, in die Tiefe gezogen
  const a = [-w / 2, 0], b = [w / 2, 0], c = [0, h], z0 = -d / 2, z1 = d / 2;
  const v = [];
  const tri = (p, q, r) => v.push(...p, ...q, ...r);
  tri([a[0], a[1], z1], [b[0], b[1], z1], [c[0], c[1], z1]);
  tri([b[0], b[1], z0], [a[0], a[1], z0], [c[0], c[1], z0]);
  tri([a[0], a[1], z0], [a[0], a[1], z1], [c[0], c[1], z1]); tri([a[0], a[1], z0], [c[0], c[1], z1], [c[0], c[1], z0]);
  tri([b[0], b[1], z1], [b[0], b[1], z0], [c[0], c[1], z0]); tri([b[0], b[1], z1], [c[0], c[1], z0], [c[0], c[1], z1]);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
  g.computeVertexNormals();
  return g;
}

function cobbleTexture() {
  const cv = document.createElement('canvas'); cv.width = cv.height = 512;
  const x = cv.getContext('2d'), r = rng(7);
  x.fillStyle = '#8d897e'; x.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 520; i++) {
    const px = r() * 512, py = r() * 512, w = 14 + r() * 16, h = 11 + r() * 12, g = 150 + Math.floor(r() * 60);
    x.fillStyle = `rgb(${g},${g - 4},${g - 14})`;
    for (const ox of [-512, 0, 512]) for (const oy of [-512, 0, 512]) {
      x.beginPath(); x.ellipse(px + ox, py + oy, w, h, r() * 3, 0, TAU); x.fill();
    }
  }
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(5, 5);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

export class World {
  constructor(scene) {
    this.scene = scene;
    this.boxes = [];
    this.circles = [];
    this.paths = [];
    this.time = 0;
    this.r = rng(20261219);
    this.wind = { value: 0 };
    this.clouds = [];
    this.build();
  }

  addBox(minX, maxX, minZ, maxZ, top, walk = false, cam = true) {
    const b = { minX, maxX, minZ, maxZ, top, walk, cam, off: false };
    this.boxes.push(b); return b;
  }
  addCircle(x, z, r) { const c = { x, z, r, off: false }; this.circles.push(c); return c; }

  // Bodenhöhe unter einem Punkt. y ist die Höhe der Füsse.
  groundAt(x, z, y) {
    let g = 0;
    for (const b of this.boxes) {
      if (!b.walk || b.off) continue;
      if (x >= b.minX && x <= b.maxX && z >= b.minZ && z <= b.maxZ && y >= b.top - STEP) g = Math.max(g, b.top);
    }
    return g;
  }

  // Schiebt einen Kreis aus Wänden heraus. Gibt eine Kante zurück, an der man hochklettern kann.
  collide(pos, r) {
    let ledge = null;
    for (const b of this.boxes) {
      if (b.off) continue;
      if (b.walk && pos.y >= b.top - STEP) continue;
      const cx = clamp(pos.x, b.minX, b.maxX), cz = clamp(pos.z, b.minZ, b.maxZ);
      const dx = pos.x - cx, dz = pos.z - cz, d2 = dx * dx + dz * dz;
      if (d2 >= r * r) continue;
      let nx, nz, pen;
      if (d2 > 1e-9) { const d = Math.sqrt(d2); nx = dx / d; nz = dz / d; pen = r - d; }
      else {
        const l = pos.x - b.minX, rr = b.maxX - pos.x, t = pos.z - b.minZ, bb = b.maxZ - pos.z, m = Math.min(l, rr, t, bb);
        if (m === l) { nx = -1; nz = 0; pen = l + r; } else if (m === rr) { nx = 1; nz = 0; pen = rr + r; }
        else if (m === t) { nx = 0; nz = -1; pen = t + r; } else { nx = 0; nz = 1; pen = bb + r; }
      }
      pos.x += nx * pen; pos.z += nz * pen;
      if (b.walk && b.top - pos.y <= CLIMB) ledge = { box: b, nx, nz };
    }
    for (const c of this.circles) {
      if (c.off) continue;
      const dx = pos.x - c.x, dz = pos.z - c.z, rr = r + c.r, d2 = dx * dx + dz * dz;
      if (d2 >= rr * rr) continue;
      const d = Math.sqrt(d2) || 0.001;
      pos.x += (dx / d) * (rr - d); pos.z += (dz / d) * (rr - d);
    }
    return ledge;
  }

  // Ist die Sicht zwischen zwei Punkten frei? Für die Kamera.
  blockedAt(x, y, z) {
    for (const b of this.boxes) {
      if (b.off || !b.cam || b.top < y) continue;
      if (x > b.minX - 0.25 && x < b.maxX + 0.25 && z > b.minZ - 0.25 && z < b.maxZ + 0.25) return true;
    }
    return false;
  }

  onPath(x, z, extra = 0) {
    for (const p of this.paths) {
      const vx = p.x2 - p.x1, vz = p.z2 - p.z1, l2 = vx * vx + vz * vz;
      const t = clamp(((x - p.x1) * vx + (z - p.z1) * vz) / l2, 0, 1);
      if (Math.hypot(x - p.x1 - vx * t, z - p.z1 - vz * t) < p.w / 2 + extra) return true;
    }
    return false;
  }

  freeGrass(x, z) {
    if (Math.hypot(x, z) < 9.6) return false;
    if (Math.hypot(x - 16, z - 15) < 7.9) return false;
    if (this.onPath(x, z, 0.25)) return false;
    for (const b of this.boxes) if (x > b.minX - 0.3 && x < b.maxX + 0.3 && z > b.minZ - 0.3 && z < b.maxZ + 0.3) return false;
    for (const c of this.circles) if (Math.hypot(x - c.x, z - c.z) < c.r + 0.2) return false;
    return true;
  }

  build() {
    this.sky();
    this.light();
    this.ground();
    this.village();
    this.borders();
    this.plants();
    this.far();
  }

  sky() {
    const geo = new THREE.SphereGeometry(900, 24, 16);
    const m = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: { top: { value: new THREE.Color(0x3f8fd6) }, mid: { value: new THREE.Color(0x9fd0ee) }, low: { value: new THREE.Color(0xe9f3ee) }, sunDir: { value: new THREE.Vector3(-0.45, 0.62, -0.64).normalize() } },
      vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: `
        uniform vec3 top; uniform vec3 mid; uniform vec3 low; uniform vec3 sunDir; varying vec3 vD;
        void main(){
          float h = clamp(vD.y, -0.1, 1.0);
          vec3 c = mix(low, mid, smoothstep(-0.02, 0.22, h));
          c = mix(c, top, smoothstep(0.18, 0.85, h));
          float s = max(0.0, dot(normalize(vD), sunDir));
          c += vec3(1.0, 0.86, 0.6) * (pow(s, 600.0) * 2.0 + pow(s, 18.0) * 0.22);
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`
    });
    const s = new THREE.Mesh(geo, m); s.renderOrder = -10; s.frustumCulled = false;
    this.scene.add(s); this.skyMesh = s;
    this.scene.fog = new THREE.Fog(0xc4dfe9, 40, 820);

    // Wolken
    const cm = new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false, transparent: true, opacity: 0.92 });
    const sg = new THREE.SphereGeometry(1, 10, 8);
    for (let i = 0; i < 9; i++) {
      const g = new THREE.Group();
      const n = 3 + Math.floor(this.r() * 3);
      for (let k = 0; k < n; k++) {
        const b = new THREE.Mesh(sg, cm);
        b.position.set((k - n / 2) * 9 + this.r() * 4, this.r() * 3, this.r() * 6);
        b.scale.set(9 + this.r() * 7, 3.5 + this.r() * 2.5, 6 + this.r() * 4);
        g.add(b);
      }
      const a = this.r() * TAU, d = 220 + this.r() * 260;
      g.position.set(Math.cos(a) * d, 95 + this.r() * 70, Math.sin(a) * d);
      this.scene.add(g); this.clouds.push(g);
    }
  }

  light() {
    this.scene.add(new THREE.HemisphereLight(0xd6ecff, 0x8fae6a, 1.15));
    const sun = new THREE.DirectionalLight(0xfff0d2, 2.3);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    const sc = sun.shadow.camera;
    sc.left = -24; sc.right = 24; sc.top = 24; sc.bottom = -24; sc.near = 1; sc.far = 90;
    sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03;
    this.scene.add(sun); this.scene.add(sun.target);
    this.sun = sun;
    this.sunOffset = new THREE.Vector3(-0.45, 0.62, -0.64).normalize().multiplyScalar(45);
  }

  ground() {
    const g = new THREE.PlaneGeometry(700, 700, 70, 70);
    g.rotateX(-Math.PI / 2);
    const col = new Float32Array(g.attributes.position.count * 3);
    const a = new THREE.Color(C.grassA), b = new THREE.Color(C.grassB), t = new THREE.Color();
    for (let i = 0; i < g.attributes.position.count; i++) {
      const x = g.attributes.position.getX(i), z = g.attributes.position.getZ(i);
      const n = 0.5 + 0.5 * Math.sin(x * 0.11 + Math.sin(z * 0.07) * 2) * Math.cos(z * 0.09);
      t.copy(a).lerp(b, n * 0.8 + this.r() * 0.2);
      col[i * 3] = t.r; col[i * 3 + 1] = t.g; col[i * 3 + 2] = t.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true }));
    m.receiveShadow = true;
    this.scene.add(m);

    // Dorfplatz mit Pflastersteinen
    const pl = new THREE.Mesh(new THREE.CircleGeometry(9.3, 48), new THREE.MeshLambertMaterial({ map: cobbleTexture() }));
    pl.rotation.x = -Math.PI / 2; pl.position.y = 0.02; pl.receiveShadow = true;
    this.scene.add(pl);
    // Schwingplatz mit Sägemehl
    const sp = new THREE.Mesh(new THREE.CircleGeometry(7.6, 40), mat(C.sand));
    sp.rotation.x = -Math.PI / 2; sp.position.set(16, 0.02, 15); sp.receiveShadow = true;
    this.scene.add(sp);

    const path = (x1, z1, x2, z2, w) => {
      this.paths.push({ x1, z1, x2, z2, w });
      const len = Math.hypot(x2 - x1, z2 - z1);
      const p = new THREE.Mesh(new THREE.PlaneGeometry(w, len + w * 0.6), mat(C.dirt));
      p.rotation.x = -Math.PI / 2; p.rotation.z = -Math.atan2(x2 - x1, z2 - z1);
      p.position.set((x1 + x2) / 2, 0.012, (z1 + z2) / 2); p.receiveShadow = true;
      this.scene.add(p);
    };
    path(0, 8.5, 0, 29, 3.2);
    path(0, 29, 0, 47, 3.2);
    path(0, -19, 0, -8.5, 2.8);
    path(7.5, 5, 11.5, 10.5, 2.6);
    path(-7.5, 5.5, -13.2, 16.6, 2.4);
    path(-8.6, 3, -9.2, 5.6, 2);
  }

  house(cx, cz, w, d, door, o = {}) {
    const g = new THREE.Group(); g.position.set(cx, 0, cz);
    const baseH = 1.0, wallH = 2.1, roofH = Math.min(w, d) * 0.42;
    const along = w >= d; // First läuft entlang der längeren Seite
    part(g, new THREE.BoxGeometry(w, baseH, d), C.stone, 0, baseH / 2, 0).receiveShadow = true;
    const wall = part(g, new THREE.BoxGeometry(w + 0.12, wallH, d + 0.12), o.wall || C.wood, 0, baseH + wallH / 2, 0);
    wall.receiveShadow = true;
    const roof = new THREE.Group(); roof.position.y = baseH + wallH; g.add(roof);
    if (!along) roof.rotation.y = Math.PI / 2;
    const rw = along ? d : w, rl = along ? w : d;      // rw quer zum First, rl entlang
    const gable = part(roof, prism(rw + 0.12, roofH, rl + 0.12), o.wall || C.wood, 0, 0, 0);
    gable.rotation.y = Math.PI / 2;
    const slope = Math.hypot(rw / 2, roofH) + 0.7;
    for (const s of [1, -1]) {
      const dir = new THREE.Vector2(s * rw / 2, -roofH).normalize();
      const slab = part(roof, new THREE.BoxGeometry(rl + 1.1, 0.16, slope), o.roof || C.roof, 0, 0, 0);
      slab.position.set(0, roofH + dir.y * slope / 2 + 0.06, dir.x * slope / 2);
      slab.rotation.x = Math.atan2(roofH, rw / 2) * s;
    }
    part(roof, new THREE.BoxGeometry(0.5, 0.9, 0.5), C.stoneD, rl * 0.25, roofH * 0.75, rw * 0.12);

    // Tür, Fenster, Blumenkästen
    const sides = { N: [0, 1], S: [0, -1], E: [1, 0], W: [-1, 0] };
    const put = (side, off, y, bw, bh, color, depth = 0.08, out = 0.04) => {
      const [sx, sz] = sides[side];
      const m = part(g, new THREE.BoxGeometry(sx ? depth : bw, bh, sx ? bw : depth), color, 0, y, 0, false);
      if (sx) m.position.set(sx * (w / 2 + 0.06 + out), y, off); else m.position.set(off, y, sz * (d / 2 + 0.06 + out));
      return m;
    };
    put(door, 0, 0.95, 0.95, 1.9, C.woodD, 0.1);
    put(door, 0, 0.1, 1.5, 0.2, C.stoneD, 0.7, 0.3);
    for (const side of ['N', 'S', 'E', 'W']) {
      const len = (side === 'N' || side === 'S') ? w : d;
      const offs = side === door ? [-len * 0.3, len * 0.3] : [-len * 0.22, len * 0.22];
      for (const off of offs) {
        put(side, off, 2.15, 0.85, 0.85, 0xfaf3e3, 0.06);
        put(side, off, 2.15, 0.62, 0.62, 0x3d5a73, 0.08, 0.05);
        put(side, off - 0.56, 2.15, 0.26, 0.85, o.shutter || 0x3f7a5a, 0.05, 0.05);
        put(side, off + 0.56, 2.15, 0.26, 0.85, o.shutter || 0x3f7a5a, 0.05, 0.05);
        put(side, off, 1.62, 0.95, 0.16, C.woodD, 0.22, 0.12);
        for (let k = -1; k <= 1; k++) put(side, off + k * 0.28, 1.76, 0.2, 0.18, k ? 0xd9413c : 0xf2c33d, 0.2, 0.12);
      }
    }
    this.scene.add(g);
    this.addBox(cx - w / 2 - 0.1, cx + w / 2 + 0.1, cz - d / 2 - 0.1, cz + d / 2 + 0.1, 99);
    return g;
  }

  stoneBlock(minX, maxX, minZ, maxZ, top, color = C.stone) {
    const m = part(this.scene, new THREE.BoxGeometry(maxX - minX, top, maxZ - minZ), color, (minX + maxX) / 2, top / 2, (minZ + maxZ) / 2);
    m.receiveShadow = true;
    return this.addBox(minX, maxX, minZ, maxZ, top, true);
  }

  village() {
    const S = this.scene;
    this.house(0, -22.5, 8, 5, 'N', { roof: C.roof });
    this.house(-15, -9, 6, 7, 'E', { roof: C.roofD, shutter: 0xb8453c });
    this.house(15, -10, 7, 6, 'W', { roof: C.roof, wall: 0x9a6a3c });
    this.house(14.5, 1.5, 7, 5, 'W', { roof: C.roofD, shutter: 0x3a6f9a });
    this.house(-23, -20, 6, 5, 'E', { roof: C.roof, wall: 0x7d5230 });
    this.house(23, -20, 6, 6, 'W', { roof: C.roofD });

    // Glockenturm
    const t = new THREE.Group(); t.position.set(-11, 0, 6); S.add(t);
    part(t, new THREE.BoxGeometry(3.6, 8.6, 3.6), C.plaster, 0, 4.3, 0).receiveShadow = true;
    part(t, new THREE.BoxGeometry(4, 1, 4), C.stone, 0, 0.5, 0);
    part(t, new THREE.BoxGeometry(4, 0.3, 4), C.stoneD, 0, 8.75, 0);
    for (const sx of [1, -1]) for (const sz of [1, -1]) part(t, new THREE.BoxGeometry(0.42, 2.4, 0.42), C.woodD, sx * 1.55, 10.1, sz * 1.55);
    part(t, new THREE.BoxGeometry(4, 0.3, 4), C.woodD, 0, 11.4, 0);
    const spire = part(t, new THREE.ConeGeometry(3.1, 4.4, 4), C.roof, 0, 13.7, 0); spire.rotation.y = Math.PI / 4;
    part(t, new THREE.SphereGeometry(0.22, 10, 8), 0xe0b040, 0, 16.1, 0);
    part(t, new THREE.BoxGeometry(1.1, 2.1, 0.12), C.woodD, 1.0, 1.05, 1.82, false).position.x = 0;
    for (const y of [4, 6.6]) part(t, new THREE.BoxGeometry(0.6, 1, 0.1), 0x3d5a73, 0, y, 1.82, false);
    this.bigBell = new THREE.Group(); this.bigBell.position.set(0, 11.1, 0); t.add(this.bigBell);
    const pts = [[0.1, 0], [0.34, -0.1], [0.5, -0.5], [0.6, -0.95], [0.82, -1.3], [0.9, -1.45]].map((p) => new THREE.Vector2(p[0], p[1]));
    part(this.bigBell, new THREE.LatheGeometry(pts, 18), new THREE.MeshLambertMaterial({ color: 0xd9a63a, emissive: 0x3a2806, side: THREE.DoubleSide }), 0, 0, 0);
    part(this.bigBell, new THREE.SphereGeometry(0.16, 8, 8), 0x6b4a14, 0, -1.4, 0);
    this.addBox(-13, -9, 4, 8, 99);

    // Brunnentrog in der Mitte
    const f = new THREE.Group(); S.add(f);
    part(f, new THREE.BoxGeometry(3, 0.7, 1.3), C.wood, 0, 0.35, 0).receiveShadow = true;
    part(f, new THREE.BoxGeometry(2.7, 0.06, 1.0), new THREE.MeshLambertMaterial({ color: 0x4fa6d8, emissive: 0x123a55 }), 0, 0.69, 0, false);
    part(f, new THREE.CylinderGeometry(0.1, 0.12, 1.5, 8), C.woodD, -1.75, 0.75, 0);
    const sp = part(f, new THREE.CylinderGeometry(0.04, 0.04, 0.6, 6), C.stoneD, -1.5, 1.25, 0); sp.rotation.z = Math.PI / 2;
    this.addBox(-1.5, 1.5, -0.65, 0.65, 0.72, true);
    this.addCircle(-1.75, 0, 0.14);

    // Steinterrasse zum Klettern und Springen
    this.stoneBlock(-24, -15, 12, 21, 1.0);
    this.stoneBlock(-15, -14.3, 15.5, 18.5, 0.67, C.stoneD);
    this.stoneBlock(-14.3, -13.6, 15.5, 18.5, 0.34, C.stoneD);
    this.stoneBlock(-23.5, -20.5, 12.5, 15.5, 2.1, 0xa8a69c);
    this.stoneBlock(-24, -20.5, 23.2, 26.5, 1.0);
    // Kisten beim Haus
    const crate = (x, z, s, top) => {
      const m = part(S, new THREE.BoxGeometry(s, top, s), 0xb38a52, x, top / 2, z); m.receiveShadow = true;
      part(S, new THREE.BoxGeometry(s + 0.04, 0.08, s + 0.04), C.woodD, x, top - 0.12, z, false);
      part(S, new THREE.BoxGeometry(s + 0.04, 0.08, s + 0.04), C.woodD, x, 0.12, z, false);
      this.addBox(x - s / 2, x + s / 2, z - s / 2, z + s / 2, top, true);
    };
    crate(-9.6, -12.4, 1.3, 1.05);
    crate(-10.95, -12.4, 1.4, 2.0);
    // Heuballen und Holzstapel
    for (const [x, z, ry] of [[6, -15, 0.3], [7.3, -15.6, 1.2], [22, 3, 0.5]]) {
      const h = part(S, new THREE.CylinderGeometry(0.6, 0.6, 1.1, 14), 0xe2c25c, x, 0.6, z); h.rotation.z = Math.PI / 2; h.rotation.y = ry;
      this.addCircle(x, z, 0.7);
    }
    for (let i = 0; i < 4; i++) for (let k = 0; k < 4 - i; k++) {
      const l = part(S, new THREE.CylinderGeometry(0.16, 0.16, 1.6, 8), i % 2 ? C.wood : 0x9b6b3a, -18.6, 0.17 + i * 0.29, -3.1 + k * 0.34 + i * 0.17); l.rotation.z = Math.PI / 2;
    }
    this.addBox(-19.5, -17.7, -3.4, -1.7, 99);

    // Laternen rund um den Dorfplatz
    for (const a of [0.55, 2.1, 3.7, 5.2]) {
      const x = Math.cos(a) * 9.9, z = Math.sin(a) * 9.9;
      part(S, new THREE.CylinderGeometry(0.06, 0.09, 2.6, 8), 0x3a3f45, x, 1.3, z);
      part(S, new THREE.BoxGeometry(0.34, 0.4, 0.34), new THREE.MeshLambertMaterial({ color: 0xffe9a8, emissive: 0xb88a2a }), x, 2.8, z, false);
      part(S, new THREE.ConeGeometry(0.32, 0.26, 4), 0x3a3f45, x, 3.13, z, false).rotation.y = Math.PI / 4;
      part(S, new THREE.BoxGeometry(0.4, 0.05, 0.4), 0x3a3f45, x, 2.58, z, false);
      this.addCircle(x, z, 0.16);
    }
    // Marktstand mit Äpfeln, Käse und Brot
    const st = new THREE.Group(); st.position.set(6.2, 0, -6.4); st.rotation.y = -0.75; S.add(st);
    part(st, new THREE.BoxGeometry(2.6, 0.12, 1.2), C.wood, 0, 0.9, 0);
    for (const sx of [-1.2, 1.2]) for (const sz of [-0.5, 0.5]) part(st, new THREE.BoxGeometry(0.1, sz < 0 ? 2.3 : 0.9, 0.1), C.woodD, sx, sz < 0 ? 1.15 : 0.45, sz);
    for (let i = 0; i < 6; i++) { const aw = part(st, new THREE.BoxGeometry(0.46, 0.06, 1.5), i % 2 ? 0xf6f1e4 : 0xc94f46, -1.15 + i * 0.46, 2.22 - 0.0, 0.1); aw.rotation.x = 0.28; }
    for (let i = 0; i < 9; i++) part(st, new THREE.SphereGeometry(0.09, 8, 6), i % 3 ? 0xd9413c : 0x8fbf4a, -0.95 + (i % 3) * 0.2, 1.04, -0.25 + Math.floor(i / 3) * 0.2, false);
    part(st, new THREE.CylinderGeometry(0.26, 0.26, 0.16, 16), 0xf2c33d, 0.1, 1.04, 0.05, false);
    part(st, new THREE.CylinderGeometry(0.18, 0.18, 0.14, 16), 0xf6d77a, 0.15, 1.19, 0.05, false);
    for (let i = 0; i < 3; i++) part(st, new THREE.CapsuleGeometry(0.09, 0.22, 3, 8), 0xc98d4a, 0.75 + i * 0.05, 1.05 + i * 0.0, -0.3 + i * 0.26, false).rotation.z = Math.PI / 2;
    this.addCircle(6.2, -6.4, 1.15); this.addCircle(5.5, -5.7, 0.8); this.addCircle(6.9, -7.1, 0.8);

    // Zaun um den Schwingplatz, offen zum Dorfplatz hin
    const cx = 16, cz = 15, R = 7.8, open = Math.atan2(0 - cz, 0 - cx);
    const postG = new THREE.CylinderGeometry(0.09, 0.1, 1.1, 6), railG = new THREE.BoxGeometry(1.25, 0.09, 0.07);
    const N = 44;
    const gap = (i) => Math.abs((((i / N) * TAU - open + Math.PI * 3) % TAU) - Math.PI) < 0.3;
    for (let i = 0; i < N; i++) {
      if (gap(i)) continue;
      const a = (i / N) * TAU;
      const x = cx + Math.cos(a) * R, z = cz + Math.sin(a) * R;
      part(S, postG, C.wood, x, 0.55, z);
      this.addCircle(x, z, 0.3);
      if (gap((i + N - 1) % N)) continue;
      const a2 = a - TAU / N / 2;
      for (const y of [0.45, 0.85]) {
        const r = part(S, railG, C.woodD, cx + Math.cos(a2) * R, y, cz + Math.sin(a2) * R, false);
        r.rotation.y = -a2 + Math.PI / 2;
      }
    }
  }

  borders() {
    const S = this.scene;
    // Unsichtbare Grenzen
    const edge = (a, b, c, d) => this.addBox(a, b, c, d, 99, false, false);
    edge(-45, -30, -45, 65); edge(30, 45, -45, 65);
    edge(-45, 45, -45, -27);
    edge(-30, -2.9, 30, 31); edge(2.9, 30, 30, 31);
    edge(-45, -10, 31, 65); edge(10, 45, 31, 65);
    edge(-10, 10, 49.5, 65);
    // Trockenmauern
    const wallMat = mat(0xa9a79d);
    const wall = (x1, z1, x2, z2) => {
      const len = Math.hypot(x2 - x1, z2 - z1), n = Math.round(len / 2.2);
      for (let i = 0; i < n; i++) {
        const k = (i + 0.5) / n, h = 1.0 + this.r() * 0.35;
        const m = part(S, new THREE.BoxGeometry(x1 === x2 ? 0.8 : len / n + 0.05, h, z1 === z2 ? 0.8 : len / n + 0.05), wallMat, x1 + (x2 - x1) * k, h / 2, z1 + (z2 - z1) * k);
        m.receiveShadow = true;
      }
    };
    wall(-30.4, -27.4, 30.4, -27.4); wall(-30.4, -27.4, -30.4, 30.4); wall(30.4, -27.4, 30.4, 30.4);
    wall(-30.4, 30.4, -3.6, 30.4); wall(3.6, 30.4, 30.4, 30.4);
    // Tor
    for (const sx of [1, -1]) {
      part(S, new THREE.BoxGeometry(1.2, 3.6, 1.2), C.stone, sx * 3.5, 1.8, 30.4).receiveShadow = true;
      part(S, new THREE.BoxGeometry(1.5, 0.3, 1.5), C.stoneD, sx * 3.5, 3.75, 30.4);
    }
    part(S, new THREE.BoxGeometry(9, 0.45, 0.6), C.woodD, 0, 4.2, 30.4);
    const sign = part(S, new THREE.BoxGeometry(2.6, 0.7, 0.12), C.wood, 0, 3.55, 30.4);
    sign.rotation.x = 0.1;
    // Geländer am Aussichtspunkt
    for (let x = -9; x <= 9; x += 2) part(S, new THREE.CylinderGeometry(0.09, 0.1, 1.0, 6), C.wood, x, 0.5, 49.3);
    part(S, new THREE.BoxGeometry(18.4, 0.1, 0.1), C.woodD, 0, 0.9, 49.3);
    part(S, new THREE.BoxGeometry(18.4, 0.1, 0.1), C.woodD, 0, 0.5, 49.3);
    // Bank und Wegweiser
    part(S, new THREE.BoxGeometry(2.2, 0.1, 0.5), C.wood, 5, 0.5, 47.5);
    part(S, new THREE.BoxGeometry(2.2, 0.5, 0.08), C.wood, 5, 0.85, 47.22);
    for (const sx of [-0.9, 0.9]) part(S, new THREE.BoxGeometry(0.12, 0.5, 0.45), C.woodD, 5 + sx, 0.25, 47.5);
    this.addBox(3.8, 6.2, 47.1, 47.9, 99);
    part(S, new THREE.CylinderGeometry(0.07, 0.08, 2.3, 6), C.woodD, -4.5, 1.15, 47.6);
    const a1 = part(S, new THREE.BoxGeometry(1.5, 0.32, 0.06), C.wood, -4.1, 2.0, 47.6); a1.rotation.y = -0.3;
    const a2 = part(S, new THREE.BoxGeometry(1.3, 0.3, 0.06), C.wood, -4.9, 1.6, 47.6); a2.rotation.y = 0.5;
    this.addCircle(-4.5, 47.6, 0.2);
  }

  plants() {
    const S = this.scene, r = this.r;
    // Arven als Instanzen: Stamm und drei Kegel
    const spots = [];
    const tree = (x, z, s, solid = true) => { spots.push([x, z, s]); if (solid) this.addCircle(x, z, 0.45 * s); };
    for (let x = -36; x <= 36; x += 3.1) { tree(x + r() * 1.4, -31.5 - r() * 3, 1 + r() * 0.7, false); tree(x + r() * 1.4, -36 - r() * 4, 1.2 + r() * 0.8, false); }
    for (let z = -28; z <= 60; z += 3.2) {
      tree(-33 - r() * 3, z + r() * 1.5, 1 + r() * 0.8, false); tree(33 + r() * 3, z + r() * 1.5, 1 + r() * 0.8, false);
      tree(-38 - r() * 4, z + r() * 2, 1.3 + r() * 0.8, false); tree(38 + r() * 4, z + r() * 2, 1.3 + r() * 0.8, false);
    }
    for (let x = -30; x <= 30; x += 3.3) { if (Math.abs(x) < 12.5) continue; tree(x + r(), 33.5 + r() * 2.5, 1 + r() * 0.8, false); }
    for (let z = 33; z <= 52; z += 2.7) { tree(-12.2 - r() * 2, z + r(), 0.9 + r() * 0.7, false); tree(12.2 + r() * 2, z + r(), 0.9 + r() * 0.7, false); }
    for (const [x, z, s] of [[-6, 13, 1.25], [7, -13, 1.1], [22, -8, 1.3], [-25, -8, 1.2], [-26, 5, 1.4], [25, 7, 1.15], [-8, 24, 1.2], [8.5, 25, 1.3], [-22, -13, 1.0], [26, 24, 1.3], [-27, 27.5, 1.1], [5, -9.5, 0.9]]) tree(x, z, s);
    for (let i = 0; i < 70; i++) { const a = 0.35 + r() * (Math.PI - 0.7), d = 75 + r() * 150; tree(Math.cos(a) * d, Math.sin(a) * d, 1.2 + r() * 1.4, false); }

    const n = spots.length, M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), col = new THREE.Color();
    const trunk = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.16, 0.24, 1.6, 6), mat(0x6b4a33), n);
    const cones = [0, 1, 2].map((k) => new THREE.InstancedMesh(new THREE.ConeGeometry(1.5 - k * 0.38, 2.3 - k * 0.2, 7), new THREE.MeshLambertMaterial({ color: 0xffffff }), n));
    spots.forEach(([x, z, s], i) => {
      e.set((r() - 0.5) * 0.08, r() * TAU, (r() - 0.5) * 0.08); q.setFromEuler(e);
      M.compose(new THREE.Vector3(x, 0.8 * s, z), q, new THREE.Vector3(s, s, s)); trunk.setMatrixAt(i, M);
      cones.forEach((c, k) => {
        M.compose(new THREE.Vector3(x, (2.2 + k * 1.25) * s, z), q, new THREE.Vector3(s, s, s)); c.setMatrixAt(i, M);
        col.set(k === 2 ? 0x3f8056 : k === 1 ? C.pine : C.pineD).offsetHSL(0, 0, (r() - 0.5) * 0.05); c.setColorAt(i, col);
      });
    });
    for (const m of [trunk, ...cones]) { m.castShadow = true; m.frustumCulled = false; S.add(m); }

    // Felsbrocken
    const rocks = [];
    for (let i = 0; i < 46; i++) {
      const side = Math.floor(r() * 4), k = (r() - 0.5) * 2;
      const x = side < 2 ? k * 29 : (side === 2 ? -29.2 : 29.2), z = side < 2 ? (side === 0 ? -26.4 : 29.4) : k * 28;
      if (Math.abs(x) < 6 && z > 20) continue;
      rocks.push([x, z, 0.35 + r() * 0.6]);
    }
    for (const sx of [-1, 1]) for (let z = 33; z < 50; z += 2.2) rocks.push([sx * (9.6 + r()), z + r(), 0.6 + r() * 0.9]);
    rocks.push([-4, 21, 0.7], [20, -3, 0.6], [-19, 5, 0.55], [9, 21.5, 0.5]);
    const rm = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1, 0), new THREE.MeshLambertMaterial({ color: 0xa7aaa4, flatShading: true }), rocks.length);
    rocks.forEach(([x, z, s], i) => {
      e.set(r() * 3, r() * 3, r() * 3); q.setFromEuler(e);
      M.compose(new THREE.Vector3(x, s * 0.45, z), q, new THREE.Vector3(s, s * 0.75, s)); rm.setMatrixAt(i, M);
      if (Math.abs(x) < 28 && z < 29 && z > -26) this.addCircle(x, z, s * 0.8);
    });
    rm.castShadow = true; rm.receiveShadow = true; rm.frustumCulled = false; S.add(rm);

    // Gras, das sich im Wind bewegt
    const blade = new THREE.BufferGeometry();
    const v = [], nn = [], vc = [];
    for (let k = 0; k < 4; k++) {
      const a = k * 2.4 + 0.3, ox = Math.cos(a) * 0.06 * (k ? 1 : 0), oz = Math.sin(a) * 0.06 * (k ? 1 : 0);
      const dx = Math.cos(a * 1.7) * 0.026, dz = Math.sin(a * 1.7) * 0.026, h = 0.17 + k * 0.035;
      v.push(ox - dx, 0, oz - dz, ox + dx, 0, oz + dz, ox + dx * 0.4 + Math.cos(a) * 0.03, h, oz + dz * 0.4 + Math.sin(a) * 0.03);
      nn.push(0, 1, 0, 0, 1, 0, 0, 1, 0);
      vc.push(0.62, 0.7, 0.55, 0.62, 0.7, 0.55, 1.12, 1.12, 0.95);
    }
    blade.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
    blade.setAttribute('normal', new THREE.Float32BufferAttribute(nn, 3));
    blade.setAttribute('color', new THREE.Float32BufferAttribute(vc, 3));
    const gm = new THREE.MeshLambertMaterial({ color: 0xffffff, side: THREE.DoubleSide, vertexColors: true });
    gm.onBeforeCompile = (sh) => {
      sh.uniforms.uWind = this.wind;
      sh.vertexShader = 'uniform float uWind;\n' + sh.vertexShader.replace('#include <begin_vertex>',
        `#include <begin_vertex>
         #ifdef USE_INSTANCING
           float ph = uWind * 1.7 + instanceMatrix[3].x * 0.6 + instanceMatrix[3].z * 0.45;
           float bend = position.y * position.y * 5.0;
           transformed.x += (sin(ph) * 0.11 + sin(ph * 2.3) * 0.04) * bend;
           transformed.z += cos(ph * 0.8) * 0.06 * bend;
         #endif`);
    };
    const GN = 34000;
    const grass = new THREE.InstancedMesh(blade, gm, GN);
    let gi = 0;
    const ga = new THREE.Color(0x9ad862), gb = new THREE.Color(0x6fb24c);
    for (let tries = 0; tries < GN * 4 && gi < GN; tries++) {
      const x = (r() - 0.5) * 62, z = -28 + r() * 80;
      if (!this.freeGrass(x, z)) continue;
      if (z > 30 && Math.abs(x) > 9.5) continue;
      const s = 0.85 + r() * 0.75;
      e.set(0, r() * TAU, 0); q.setFromEuler(e);
      M.compose(new THREE.Vector3(x, 0, z), q, new THREE.Vector3(s, s * (0.8 + r() * 0.6), s)); grass.setMatrixAt(gi, M);
      col.copy(ga).lerp(gb, r()); grass.setColorAt(gi, col);
      gi++;
    }
    grass.count = gi; grass.receiveShadow = true; grass.frustumCulled = false; S.add(grass);

    // Blumen
    const FN = 700;
    const fl = new THREE.InstancedMesh(new THREE.SphereGeometry(0.07, 6, 5), new THREE.MeshLambertMaterial({ color: 0xffffff }), FN);
    const fc = [0xffffff, 0xffd84a, 0xf48fb1, 0x4a7fe0, 0xffffff, 0xff8a5c];
    let fi = 0;
    for (let tries = 0; tries < FN * 5 && fi < FN; tries++) {
      const x = (r() - 0.5) * 60, z = -27 + r() * 77;
      if (!this.freeGrass(x, z)) continue;
      if (z > 30 && Math.abs(x) > 9.5) continue;
      M.compose(new THREE.Vector3(x, 0.2 + r() * 0.12, z), q, new THREE.Vector3(1, 0.7, 1)); fl.setMatrixAt(fi, M);
      col.set(fc[Math.floor(r() * fc.length)]); fl.setColorAt(fi, col);
      fi++;
    }
    fl.count = fi; fl.frustumCulled = false; S.add(fl);
  }

  far() {
    const S = this.scene, r = this.r;
    // Sanfte Hügel
    const hg = new THREE.SphereGeometry(1, 20, 12);
    const hills = [[-70, -40, 46, 13], [70, -50, 52, 15], [0, -85, 60, 16], [-85, 30, 50, 14], [88, 20, 54, 15], [-75, 150, 44, 9], [110, 140, 50, 10], [-120, -90, 70, 22], [130, -80, 75, 24], [-20, 260, 80, 9]];
    for (const [x, z, s, h] of hills) {
      const m = new THREE.Mesh(hg, mat(0x6fae4e)); m.position.set(x, -1.5, z); m.scale.set(s, h, s); S.add(m);
    }
    // Die Weite Matte hinter dem Tor: Weg, Bach und in der Ferne der Spiegelsee
    const strip = (pts, w, color, y) => {
      for (let i = 0; i < pts.length - 1; i++) {
        const [x1, z1] = pts[i], [x2, z2] = pts[i + 1], len = Math.hypot(x2 - x1, z2 - z1);
        const m = new THREE.Mesh(new THREE.PlaneGeometry(w, len + w * 0.7), color);
        m.rotation.x = -Math.PI / 2; m.rotation.z = -Math.atan2(x2 - x1, z2 - z1);
        m.position.set((x1 + x2) / 2, y, (z1 + z2) / 2); S.add(m);
      }
    };
    strip([[0, 50], [5, 66], [-2, 84], [-12, 102], [-6, 124], [8, 150], [4, 190]], 3.2, mat(C.dirt), 0.02);
    const water = new THREE.MeshLambertMaterial({ color: 0x58a9d8, emissive: 0x1a4c6e });
    strip([[-140, 96], [-80, 108], [-40, 100], [-8, 112], [30, 104], [70, 118], [150, 110]], 7, water, 0.035);
    const lake = new THREE.Mesh(new THREE.CircleGeometry(34, 36), water);
    lake.rotation.x = -Math.PI / 2; lake.position.set(60, 0.05, 185); lake.scale.set(1.7, 1, 1); S.add(lake);
    part(S, new THREE.BoxGeometry(5, 0.3, 9), C.wood, -7.5, 0.35, 112, false);
    for (const sx of [-1, 1]) part(S, new THREE.BoxGeometry(0.2, 0.9, 9), C.woodD, -7.5 + sx * 2.5, 0.8, 112, false);
    // Berge rundherum, im Norden das Firnhorn
    const mount = (x, z, rad, h, snow, seed) => {
      const rr = rng(seed);
      const g = new THREE.ConeGeometry(rad, h, 30, 14).toNonIndexed();
      const p = g.attributes.position, col = new Float32Array(p.count * 3), c = new THREE.Color();
      const hash = (a, b) => { const t = Math.sin(a * 127.1 + b * 311.7 + seed * 17.3) * 43758.5453; return t - Math.floor(t); };
      for (let i = 0; i < p.count; i++) {
        const px = p.getX(i), pz = p.getZ(i), y = p.getY(i) + h / 2, k = y / h, a = Math.atan2(pz, px);
        const ridge = 1 + 0.26 * Math.sin(a * 3 + seed) * (1 - k * 0.5) + 0.13 * Math.sin(a * 7 + k * 6 + seed * 2) + 0.07 * Math.sin(a * 13 + k * 11);
        const j = 1 + (hash(Math.round(a * 40), Math.round(k * 40)) - 0.5) * 0.1;
        if (k < 0.995) { p.setX(i, px * ridge * j); p.setZ(i, pz * ridge * j); p.setY(i, p.getY(i) + (hash(Math.round(a * 31), Math.round(k * 29)) - 0.5) * h * 0.035); }
      }
      for (let f = 0; f < p.count; f += 3) {
        const y = (p.getY(f) + p.getY(f + 1) + p.getY(f + 2)) / 3 + h / 2, k = y / h;
        const a = Math.atan2(p.getZ(f) + p.getZ(f + 1), p.getX(f) + p.getX(f + 1));
        const n = hash(f, 3.3);
        if (k > snow + Math.sin(a * 5 + seed) * 0.07 + (n - 0.5) * 0.1) c.set(n > 0.6 ? 0xe6f1fa : 0xfbfdff);
        else if (k < 0.16 + (n - 0.5) * 0.08) c.set(0x5f9654).offsetHSL(0, 0, (n - 0.5) * 0.06);
        else c.set(Math.sin(a * 9 + k * 14) > 0.2 ? 0x8793a0 : 0x99a3ad).offsetHSL(0, 0, (n - 0.5) * 0.07);
        for (let q2 = 0; q2 < 3; q2++) { col[(f + q2) * 3] = c.r; col[(f + q2) * 3 + 1] = c.g; col[(f + q2) * 3 + 2] = c.b; }
      }
      g.setAttribute('color', new THREE.BufferAttribute(col, 3));
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true }));
      m.position.set(x, h / 2 - 2, z); S.add(m);
    };
    mount(0, 430, 150, 215, 0.38, 1);
    mount(-130, 400, 110, 170, 0.5, 2); mount(140, 410, 120, 185, 0.48, 3);
    mount(-260, 300, 110, 150, 0.6, 4); mount(270, 290, 115, 160, 0.58, 5);
    mount(-330, 120, 105, 135, 0.66, 6); mount(340, 100, 110, 140, 0.64, 7);
    mount(-340, -90, 115, 130, 0.7, 8); mount(335, -110, 110, 125, 0.7, 9);
    mount(-240, -280, 120, 140, 0.68, 10); mount(230, -290, 125, 150, 0.66, 11);
    mount(-60, -370, 130, 150, 0.66, 12); mount(90, -380, 120, 135, 0.7, 13);
  }

  update(dt, focus) {
    this.time += dt;
    this.wind.value = this.time;
    this.sun.position.copy(focus).add(this.sunOffset);
    this.sun.target.position.copy(focus);
    this.skyMesh.position.set(focus.x, 0, focus.z);
    for (const c of this.clouds) { c.position.x += dt * 1.4; if (c.position.x > 520) c.position.x = -520; }
    this.bigBell.rotation.z = Math.sin(this.time * 1.3) * 0.12;
  }
}
