// Alles, was im Dorf steht und lebt: Strohpuppen, Dreschpuppe, Steinwächter, Glöckner, Schlafblumen, Kristalle, die Dohle Pfiff.
import * as THREE from '../vendor/three.module.min.js';
import { clamp, damp, dampAng, smooth, easeOut, TAU } from './util.js';
import { mat, part, makePerson } from './people.js';
import { audio } from './audio.js';

function faceTexture(angry) {
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 128;
  const x = cv.getContext('2d');
  x.fillStyle = '#c9a56a'; x.fillRect(0, 0, 256, 128);
  x.strokeStyle = 'rgba(120,90,50,0.35)'; x.lineWidth = 1;
  for (let i = 0; i < 256; i += 5) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 128); x.stroke(); }
  for (let i = 0; i < 128; i += 5) { x.beginPath(); x.moveTo(0, i); x.lineTo(256, i); x.stroke(); }
  x.strokeStyle = '#3a2a1c'; x.lineWidth = 4; x.lineCap = 'round';
  const cx = 64, cy = 60;
  for (const s of [-1, 1]) {
    const ex = cx + s * 14;
    x.beginPath(); x.moveTo(ex - 5, cy - 9); x.lineTo(ex + 5, cy + 1); x.moveTo(ex + 5, cy - 9); x.lineTo(ex - 5, cy + 1); x.stroke();
    if (angry) { x.beginPath(); x.moveTo(ex - s * 9, cy - 20); x.lineTo(ex + s * 7, cy - 13); x.stroke(); }
  }
  x.beginPath();
  if (angry) { x.moveTo(cx - 13, cy + 22); x.lineTo(cx + 13, cy + 22); } else { x.arc(cx, cy + 10, 14, 0.15 * Math.PI, 0.85 * Math.PI); }
  x.stroke();
  x.lineWidth = 2;
  for (let i = -2; i <= 2; i++) { const px = cx + i * 6, py = angry ? cy + 22 : cy + 10 + Math.sqrt(Math.max(0, 196 - i * i * 36)); x.beginPath(); x.moveTo(px, py - 4); x.lineTo(px, py + 4); x.stroke(); }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const STRAW = 0xe6c65a;

// Strohpuppe: wackelt bei Treffern, platzt nach ein paar Schlägen und wächst wieder zusammen.
export class Dummy {
  constructor(scene, world, x, z, yaw) {
    this.kind = 'dummy'; this.x = x; this.z = z; this.r = 0.42; this.height = 1.75;
    this.alive = true; this.hp = 6; this.respawn = 0; this.grow = 1;
    this.tx = 0; this.tz = 0; this.vx = 0; this.vz = 0;
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = yaw; scene.add(g); this.g = g;
    part(g, new THREE.CylinderGeometry(0.07, 0.08, 0.5, 8), 0x6b4426, 0, 0.25, 0);
    const w = new THREE.Group(); w.position.y = 0.2; g.add(w); this.w = w;
    part(w, new THREE.CylinderGeometry(0.06, 0.07, 1.3, 8), 0x6b4426, 0, 0.6, 0);
    part(w, new THREE.CylinderGeometry(0.2, 0.3, 0.8, 12), STRAW, 0, 0.72, 0);
    part(w, new THREE.CylinderGeometry(0.31, 0.26, 0.12, 12), 0xd0a84a, 0, 0.3, 0);
    part(w, new THREE.CylinderGeometry(0.215, 0.215, 0.06, 12), 0x8a5a33, 0, 0.82, 0);
    const bar = part(w, new THREE.CylinderGeometry(0.045, 0.045, 1.3, 8), 0x6b4426, 0, 1.02, 0); bar.rotation.z = Math.PI / 2;
    for (const s of [-1, 1]) part(w, new THREE.SphereGeometry(0.11, 8, 6), STRAW, s * 0.66, 1.02, 0);
    const head = part(w, new THREE.SphereGeometry(0.25, 16, 12), new THREE.MeshLambertMaterial({ map: faceTexture(false) }), 0, 1.36, 0);
    head.scale.y = 1.08;
    const hat = part(w, new THREE.ConeGeometry(0.3, 0.3, 10), 0x7a6248, 0, 1.68, 0); hat.rotation.z = 0.12;
    // Zielscheibe auf der Brust, Flicken, Seil und herausstehendes Stroh
    for (const [rr, col, zz] of [[0.15, 0xf6f1e4, 0.236], [0.1, 0xc23b3b, 0.243], [0.05, 0xf6f1e4, 0.25]]) {
      const d = part(w, new THREE.CylinderGeometry(rr, rr, 0.012, 20), col, 0, 0.78, zz, false); d.rotation.x = Math.PI / 2 - 0.12;
    }
    const pa = part(w, new THREE.BoxGeometry(0.13, 0.11, 0.02), 0x4a7fc0, -0.16, 0.5, 0.235, false); pa.rotation.set(-0.12, -0.5, 0.2);
    const pb = part(w, new THREE.BoxGeometry(0.1, 0.1, 0.02), 0xb8453c, 0.19, 0.95, 0.12, false); pb.rotation.set(0, 0.9, -0.2);
    part(w, new THREE.TorusGeometry(0.2, 0.022, 6, 18), 0x8a6a3c, 0, 1.13, 0, false).rotation.x = Math.PI / 2;
    const tuft = new THREE.ConeGeometry(0.035, 0.2, 5);
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * TAU;
      const t1 = part(w, tuft, i % 2 ? STRAW : 0xd0a84a, Math.cos(a) * 0.3, 0.27, Math.sin(a) * 0.3, false); t1.rotation.set(Math.sin(a) * 2.4, 0, -Math.cos(a) * 2.4);
      if (i % 2) { const t2 = part(w, tuft, STRAW, Math.cos(a) * 0.2, 1.17, Math.sin(a) * 0.2, false); t2.rotation.set(Math.sin(a) * 1.2, 0, -Math.cos(a) * 1.2); }
    }
    for (const sd of [-1, 1]) for (let i = 0; i < 4; i++) {
      const t3 = part(w, tuft, STRAW, sd * (0.74 + (i % 2) * 0.03), 1.02 + (i - 1.5) * 0.045, (i % 2 - 0.5) * 0.08, false); t3.rotation.z = -sd * (Math.PI / 2 + (i - 1.5) * 0.3);
    }
    part(w, new THREE.BoxGeometry(0.1, 0.08, 0.02), 0xb8453c, 0.16, 1.66, 0.2, false).rotation.set(-0.5, 0.6, 0.1);
    part(w, new THREE.CylinderGeometry(0.36, 0.36, 0.03, 12), 0x7a6248, 0, 1.55, 0).rotation.z = 0.12;
    this.col = world.addCircle(x, z, this.r);
  }
  hit(nx, nz, power, fx) {
    this.vx += nx * 7 * power; this.vz += nz * 7 * power;
    fx.burst('straw', this.x, 1.0, this.z, 7 + power * 4, nx, nz);
    this.hp -= power;
    if (this.hp <= 0) {
      this.alive = false; this.respawn = 3.2; this.w.visible = false; this.col.off = true;
      fx.burst('straw', this.x, 1.0, this.z, 46, nx * 0.6, nz * 0.6);
      fx.burst('dust', this.x, 0.2, this.z, 6);
      return true;
    }
    return false;
  }
  update(dt, fx) {
    if (!this.alive) {
      this.respawn -= dt;
      if (this.respawn <= 0) {
        this.alive = true; this.hp = 6; this.w.visible = true; this.col.off = false; this.grow = 0;
        this.tx = this.tz = this.vx = this.vz = 0;
        fx.burst('straw', this.x, 0.6, this.z, 14);
      }
      return;
    }
    this.grow = Math.min(1, this.grow + dt * 3);
    const s = easeOut(this.grow); this.w.scale.set(s, s, s);
    this.vx += (-95 * this.tx - 4.5 * this.vx) * dt; this.vz += (-95 * this.tz - 4.5 * this.vz) * dt;
    this.tx += this.vx * dt; this.tz += this.vz * dt;
    this.tx = clamp(this.tx, -0.7, 0.7); this.tz = clamp(this.tz, -0.7, 0.7);
    // Die Puppe ist gedreht: Kipprichtung in ihr eigenes Bild umrechnen
    const c = Math.cos(this.g.rotation.y), sn = Math.sin(this.g.rotation.y);
    const lx = this.tx * c - this.tz * sn, lz = this.tx * sn + this.tz * c;
    this.w.rotation.x = lz; this.w.rotation.z = -lx;
  }
}

// Dreschpuppe: holt aus und schlägt im Kreis. Hier übt man Schild und Rolle.
export class Thresher {
  constructor(scene, world, x, z) {
    this.kind = 'thresher'; this.x = x; this.z = z; this.r = 0.5; this.height = 2.3; this.alive = true;
    this.state = 'idle'; this.t = 1.5; this.spin = 0; this.spin0 = 0; this.checked = false;
    this.reach = 2.55; this.wob = 0; this.wv = 0;
    const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); this.g = g;
    part(g, new THREE.CylinderGeometry(0.5, 0.6, 0.25, 12), 0x8f8e88, 0, 0.125, 0);
    part(g, new THREE.CylinderGeometry(0.15, 0.18, 2.0, 10), 0x6b4426, 0, 1.0, 0);
    part(g, new THREE.CylinderGeometry(0.33, 0.38, 0.85, 12), STRAW, 0, 0.95, 0);
    this.head = part(g, new THREE.SphereGeometry(0.29, 16, 12), new THREE.MeshLambertMaterial({ map: faceTexture(true), emissive: 0x000000 }), 0, 1.62, 0);
    const top = new THREE.Group(); top.position.y = 2.05; g.add(top); this.top = top;
    const beam = part(top, new THREE.BoxGeometry(2.9, 0.13, 0.13), 0x6b4426, 0.75, 0, 0);
    part(top, new THREE.CylinderGeometry(0.2, 0.2, 0.22, 10), 0x4a3320, 0, 0, 0);
    part(top, new THREE.BoxGeometry(0.35, 0.35, 0.35), 0x8f8e88, -0.6, 0, 0);
    part(top, new THREE.CylinderGeometry(0.02, 0.02, 0.75, 5), 0x3a2a1c, 2.1, -0.38, 0);
    const sack = part(top, new THREE.SphereGeometry(0.36, 12, 10), 0xb3894f, 2.1, -0.95, 0); sack.scale.y = 1.25;
    part(top, new THREE.CylinderGeometry(0.2, 0.2, 0.06, 10), 0x4a3320, 2.1, -0.56, 0);
    for (const y of [0.6, 1.3]) part(g, new THREE.TorusGeometry(0.36, 0.025, 6, 20), 0x5c5e63, 0, y, 0, false).rotation.x = Math.PI / 2;
    part(g, new THREE.ConeGeometry(0.34, 0.3, 12), 0x5c5e63, 0, 1.98, 0);
    const fl = part(top, new THREE.BoxGeometry(0.5, 0.3, 0.02), 0xc23b3b, -0.95, 0.12, 0, false); fl.rotation.y = 0.2;
    for (let i = 0; i < 3; i++) part(top, new THREE.TorusGeometry(0.075, 0.018, 6, 12), 0x5c5e63, 0.6 + i * 0.6, 0, 0, false).rotation.y = Math.PI / 2;
    part(top, new THREE.BoxGeometry(0.16, 0.14, 0.02), 0x4a7fc0, 2.1, -0.95, 0.355, false);
    this.col = world.addCircle(x, z, this.r);
    this.spin = Math.random() * TAU;
  }
  hit(nx, nz, power, fx) {
    this.wv += 3 * power;
    fx.burst('straw', this.x, 1.0, this.z, 6 + power * 3, nx, nz);
    return false;
  }
  // Gibt 'swing' zurück, wenn der Schlag gerade durch den Kreis fegt.
  update(dt, fx, hero) {
    this.t -= dt;
    this.wv += (-80 * this.wob - 6 * this.wv) * dt; this.wob += this.wv * dt;
    this.g.rotation.z = this.wob * 0.08;
    const d = Math.hypot(hero.pos.x - this.x, hero.pos.z - this.z);
    let event = null;
    if (this.state === 'idle') {
      this.spin += dt * 0.5;
      if (this.t <= 0 && d < 4.6) {
        this.state = 'windup'; this.t = 0.85; this.spin0 = this.spin; audio.warn();
        this.ring = fx.ring(this.x, 0.06, this.z, 0xff7a3c, this.reach, 0.85, 0.85, this.reach * 0.98);
      }
    } else if (this.state === 'windup') {
      const k = 1 - this.t / 0.85;
      this.spin = this.spin0 - smooth(k) * 1.0;
      this.head.material.emissive.setRGB(0.5 * k, 0.08 * k, 0);
      if (this.t <= 0) { this.state = 'swing'; this.t = 0.42; this.spin0 = this.spin; this.checked = false; audio.swish(2); }
    } else if (this.state === 'swing') {
      const k = 1 - this.t / 0.42;
      this.spin = this.spin0 + easeOut(k) * (TAU + 1.0);
      if (!this.checked && k > 0.22) { this.checked = true; event = 'swing'; }
      if (this.t <= 0) { this.state = 'idle'; this.t = 2.3; this.head.material.emissive.setRGB(0, 0, 0); }
    }
    this.top.rotation.y = this.spin;
    return event;
  }
}

// Der Steinwächter schläft im Tor, bis ihn der Weckruf weckt.
export class Guardian {
  constructor(scene, world, x, z) {
    this.x = x; this.z = z; this.state = 'sleep'; this.t = 0; this.time = 0;
    this.col = world.addCircle(x, z, 2.5);
    const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); this.g = g;
    const geo = new THREE.IcosahedronGeometry(1.9, 1);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const k = 1 + Math.sin(p.getX(i) * 3.1 + p.getY(i) * 2.3) * 0.06 + Math.cos(p.getZ(i) * 2.7) * 0.05;
      p.setXYZ(i, p.getX(i) * k * 1.15, p.getY(i) * k * 0.82, p.getZ(i) * k);
    }
    geo.computeVertexNormals();
    const stone = new THREE.MeshLambertMaterial({ color: 0x9a9c97, flatShading: true });
    const b = new THREE.Group(); b.position.y = 1.2; g.add(b); this.b = b;
    part(b, geo, stone, 0, 0, 0).receiveShadow = true;
    // Moos auf dem Rücken
    for (const [x2, y2, z2, s] of [[0.2, 1.35, 0.1, 1.0], [-0.8, 1.15, -0.3, 0.7], [0.9, 1.1, -0.5, 0.6], [-0.2, 1.25, -0.9, 0.8]]) {
      const m = part(b, new THREE.SphereGeometry(1, 10, 8), 0x6f9e4a, x2, y2, z2); m.scale.set(s, 0.28, s);
    }
    for (const [x2, z2] of [[0.5, 0.3], [-0.6, -0.2], [0.1, -0.6]]) part(b, new THREE.SphereGeometry(0.09, 6, 5), 0xf6f1df, x2, 1.68, z2);
    // Gesicht zeigt ins Dorf (nach -Z)
    this.eyes = [];
    for (const s of [-1, 1]) {
      const lid = part(b, new THREE.BoxGeometry(0.5, 0.07, 0.1), 0x4a4c49, s * 0.62, 0.35, -1.78, false);
      lid.rotation.z = s * 0.12;
      const eye = part(b, new THREE.SphereGeometry(0.2, 12, 10), new THREE.MeshLambertMaterial({ color: 0xffc94a, emissive: 0xb57a10 }), s * 0.62, 0.35, -1.72, false);
      eye.scale.set(1, 0.01, 0.6);
      this.eyes.push({ lid, eye });
    }
    const brow = part(b, new THREE.BoxGeometry(2.1, 0.22, 0.4), stone, 0, 0.72, -1.62); brow.rotation.x = -0.25;
    this.mouth = part(b, new THREE.BoxGeometry(0.7, 0.06, 0.1), 0x4a4c49, 0, -0.35, -1.86, false);
    // Arme und Füsse
    this.arms = [];
    for (const s of [-1, 1]) {
      const a = part(b, new THREE.DodecahedronGeometry(0.62, 0), stone, s * 2.15, -0.5, -0.5); a.scale.set(0.9, 1.1, 0.9);
      this.arms.push(a);
      part(g, new THREE.DodecahedronGeometry(0.55, 0), stone, s * 0.95, 0.3, -0.4).scale.set(1, 0.6, 1.2);
    }
    // Zzz
    this.zzz = [];
    const cv = document.createElement('canvas'); cv.width = cv.height = 64;
    const cx = cv.getContext('2d'); cx.font = 'bold 50px sans-serif'; cx.fillStyle = '#ffffff'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText('Z', 32, 34);
    const tex = new THREE.CanvasTexture(cv);
    for (let i = 0; i < 3; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, fog: false }));
      g.add(s); this.zzz.push(s);
    }
  }
  wake() { if (this.state === 'sleep') { this.state = 'waking'; this.t = 0; audio.rumble(); } }
  moveAside() { this.state = 'moving'; this.t = 0; this.fromX = this.x; this.fromZ = this.z; this.stepT = 0; }
  update(dt, fx, cam) {
    this.time += dt; this.t += dt;
    let open = 0, rise = 0;
    if (this.state === 'sleep') {
      const br = Math.sin(this.time * 1.4);
      this.b.scale.set(1 + br * 0.012, 1 + br * 0.025, 1 + br * 0.012);
      this.zzz.forEach((s, i) => {
        const k = ((this.time * 0.45 + i / 3) % 1);
        s.position.set(1.3 + k * 1.2 + Math.sin(k * 6) * 0.2, 2.6 + k * 1.9, -1.2);
        const sc = 0.35 + k * 0.5; s.scale.set(sc, sc, sc);
        s.material.opacity = Math.sin(k * Math.PI) * 0.95;
      });
    } else {
      this.zzz.forEach((s) => { s.visible = false; });
      if (this.state === 'waking') {
        const k = clamp(this.t / 1.8, 0, 1);
        open = smooth(clamp((k - 0.25) / 0.4, 0, 1)); rise = smooth(k);
        this.b.rotation.z = Math.sin(this.t * 38) * 0.03 * (1 - k);
        if (this.t < 1.2 && Math.random() < dt * 14) fx.burst('stone', this.x, 0.6, this.z, 1);
        if (k >= 1) { this.state = 'awake'; this.b.rotation.z = 0; }
      } else {
        open = 1; rise = 1;
        const bl = (this.time % 3.6) < 0.12 ? 0.1 : 1; open *= bl;
        if (this.state === 'moving') {
          const k = clamp(this.t / 3.2, 0, 1), e = smooth(k);
          this.x = this.fromX + e * 7.4; this.z = this.fromZ - e * 3.2;
          this.col.x = this.x; this.col.z = this.z;
          this.g.rotation.y = -e * 0.5;
          this.stepT -= dt;
          this.b.rotation.z = Math.sin(this.t * 7) * 0.07 * (1 - k);
          if (this.stepT <= 0 && k < 0.95) { this.stepT = 0.45; audio.thump(); cam.shake = Math.max(cam.shake, 0.12); fx.burst('dust', this.x, 0.1, this.z - 1, 5); }
          if (k >= 1) { this.state = 'rest'; this.b.rotation.z = 0; }
        }
        this.b.scale.setScalar(1 + Math.sin(this.time * 1.8) * 0.008);
      }
    }
    this.g.position.set(this.x, 0, this.z);
    this.b.position.y = 1.2 + rise * 0.55 + (this.state === 'moving' ? Math.abs(Math.sin(this.t * 7)) * 0.12 : 0);
    for (const { lid, eye } of this.eyes) { eye.scale.y = Math.max(0.01, open); lid.position.y = 0.35 + open * 0.22; }
    this.mouth.scale.y = 1 + open * 2;
    this.arms.forEach((a, i) => { a.position.y = -0.5 - rise * 0.15; });
  }
}

// Der alte Glöckner
export class Npc {
  constructor(scene, world, x, z, yaw) {
    this.x = x; this.z = z; this.yaw = yaw; this.time = 0;
    this.m = makePerson({ shirt: 0x4b3a5c, pants: 0x3c3a3a, hair: 0xdedede, hat: 0x2f3a45, hatBand: 0xd9b25a, pack: false, staff: false, shield: false, beard: true, coat: true });
    this.m.root.position.set(x, 0, z); this.m.root.rotation.y = yaw; this.m.root.scale.setScalar(1.22);
    scene.add(this.m.root);
    world.addCircle(x, z, 0.42);
  }
  update(dt, hero) {
    this.time += dt;
    const dx = hero.pos.x - this.x, dz = hero.pos.z - this.z, d = Math.hypot(dx, dz);
    if (d < 7) this.yaw = dampAng(this.yaw, Math.atan2(dx, dz), 5, dt);
    this.m.root.rotation.y = this.yaw;
    this.m.torso.scale.y = 1 + Math.sin(this.time * 1.7) * 0.015;
    this.m.armL.rotation.x = Math.sin(this.time * 1.1) * 0.06; this.m.armR.rotation.x = -Math.sin(this.time * 1.1) * 0.06;
    this.m.head.rotation.x = Math.sin(this.time * 0.7) * 0.05;
    this.near = d < 2.4;
  }
}

// Schlafblume: öffnet sich beim Weckruf und schenkt einen Bergkristall.
export class SleepFlower {
  constructor(scene, x, z) {
    this.x = x; this.z = z; this.open = 0; this.awake = false; this.time = Math.random() * 5;
    const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); this.g = g;
    part(g, new THREE.CylinderGeometry(0.035, 0.045, 0.6, 6), 0x4c8a3c, 0, 0.3, 0);
    for (const s of [-1, 1]) { const l = part(g, new THREE.SphereGeometry(0.16, 8, 6), 0x5c9c40, s * 0.14, 0.2, 0); l.scale.set(1, 0.25, 0.5); l.rotation.z = s * 0.5; }
    const h = new THREE.Group(); h.position.y = 0.62; g.add(h); this.h = h;
    part(h, new THREE.SphereGeometry(0.08, 8, 6), 0xffd84a, 0, 0.02, 0);
    this.petals = [];
    for (let i = 0; i < 6; i++) {
      const piv = new THREE.Group(); piv.rotation.y = (i / 6) * TAU; h.add(piv);
      const tip = new THREE.Group(); piv.add(tip);
      const p = part(tip, new THREE.SphereGeometry(0.15, 8, 6), 0xb07be0, 0, 0.17, 0); p.scale.set(0.55, 1.2, 0.22);
      this.petals.push(tip);
    }
  }
  wake() { if (this.awake) return false; this.awake = true; return true; }
  update(dt) {
    this.time += dt;
    this.open = damp(this.open, this.awake ? 1 : 0, 4, dt);
    for (const p of this.petals) p.rotation.x = 0.12 + this.open * 1.2;
    this.h.rotation.z = this.awake ? Math.sin(this.time * 2) * 0.05 : 0.35 + Math.sin(this.time * 1.2) * 0.04;
  }
}

export class Crystal {
  constructor(scene, x, y, z) {
    this.x = x; this.y = y; this.z = z; this.taken = false; this.time = Math.random() * 6; this.pop = 0;
    const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.2, 0), new THREE.MeshLambertMaterial({ color: 0x9fe4ff, emissive: 0x2f8fc4, flatShading: true }));
    m.scale.set(1, 1.5, 1); m.castShadow = true; scene.add(m); this.m = m;
  }
  update(dt, hero, fx) {
    if (this.taken) return false;
    this.time += dt; this.pop = Math.min(1, this.pop + dt * 2.5);
    const s = easeOut(this.pop);
    this.m.scale.set(s, 1.5 * s, s);
    this.m.position.set(this.x, this.y + 0.55 + Math.sin(this.time * 2.2) * 0.08, this.z);
    this.m.rotation.y = this.time * 1.8;
    if (Math.random() < dt * 2.5) fx.burst('sparkle', this.x, this.y + 0.3, this.z, 1);
    if (Math.hypot(hero.pos.x - this.x, hero.pos.z - this.z) < 0.85 && Math.abs(hero.pos.y - this.y) < 1.3) {
      this.taken = true; this.m.visible = false;
      fx.burst('sparkle', this.x, this.y + 0.4, this.z, 14);
      return true;
    }
    return false;
  }
}

// Pfiff, die Bergdohle. Fliegt neben dem Helden und kreist über dem fixierten Ziel.
export class Bird {
  constructor(scene) {
    const g = new THREE.Group(); g.scale.setScalar(0.72); scene.add(g); this.g = g;
    const black = 0x1d1f26;
    const b = part(g, new THREE.SphereGeometry(0.11, 10, 8), black, 0, 0, 0); b.scale.set(0.85, 0.8, 1.5);
    part(g, new THREE.SphereGeometry(0.075, 10, 8), black, 0, 0.06, 0.15);
    const beak = part(g, new THREE.ConeGeometry(0.025, 0.09, 6), 0xf2c33d, 0, 0.05, 0.25); beak.rotation.x = Math.PI / 2;
    for (const s of [-1, 1]) part(g, new THREE.SphereGeometry(0.014, 6, 5), 0xffffff, s * 0.04, 0.085, 0.2, false);
    const tail = part(g, new THREE.BoxGeometry(0.1, 0.015, 0.18), black, 0, 0.0, -0.22); tail.rotation.x = 0.15;
    for (const s of [-1, 1]) part(g, new THREE.CylinderGeometry(0.008, 0.008, 0.07, 4), 0xd9413c, s * 0.03, -0.1, 0, false);
    this.wings = [];
    for (const s of [-1, 1]) {
      const w = new THREE.Group(); w.position.set(s * 0.07, 0.03, 0); g.add(w);
      part(w, new THREE.BoxGeometry(0.24, 0.012, 0.15), black, s * 0.12, 0, 0);
      part(w, new THREE.BoxGeometry(0.12, 0.01, 0.1), black, s * 0.28, 0, -0.03).rotation.y = s * 0.5;
      this.wings.push({ w, s });
    }
    this.pos = new THREE.Vector3(0, 2, 0); this.vel = new THREE.Vector3(); this.time = 0; this.yaw = 0;
    this.goal = new THREE.Vector3();
  }
  update(dt, hero, target) {
    this.time += dt;
    if (target) {
      this.goal.set(target.x + Math.cos(this.time * 2.4) * 0.45, target.height + 0.75 + Math.sin(this.time * 4) * 0.08, target.z + Math.sin(this.time * 2.4) * 0.45);
    } else {
      const s = Math.sin(hero.yaw), c = Math.cos(hero.yaw);
      // schräg rechts hinter der Schulter
      this.goal.set(hero.pos.x - c * 0.85 + s * 0.15, hero.pos.y + 1.6 + Math.sin(this.time * 2.1) * 0.07, hero.pos.z + s * 0.85 + c * 0.15);
    }
    const k = target ? 60 : 34, dmp = target ? 11 : 8;
    this.vel.x += ((this.goal.x - this.pos.x) * k - this.vel.x * dmp) * dt;
    this.vel.y += ((this.goal.y - this.pos.y) * k - this.vel.y * dmp) * dt;
    this.vel.z += ((this.goal.z - this.pos.z) * k - this.vel.z * dmp) * dt;
    this.pos.addScaledVector(this.vel, dt);
    const sp = Math.hypot(this.vel.x, this.vel.z);
    const want = sp > 0.6 ? Math.atan2(this.vel.x, this.vel.z) : (target ? Math.atan2(hero.pos.x - this.pos.x, hero.pos.z - this.pos.z) : hero.yaw);
    this.yaw = dampAng(this.yaw, want, 8, dt);
    this.g.position.copy(this.pos);
    this.g.rotation.set(clamp(-this.vel.y * 0.12, -0.5, 0.5), this.yaw, 0);
    const flap = Math.sin(this.time * (14 + sp * 2.5)) * 0.75;
    for (const { w, s } of this.wings) w.rotation.z = s * flap;
  }
}
