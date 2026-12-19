// Die Figuren: fertig modellierte, bewegte Spielfiguren (KayKit Adventurers von Kay Lousberg, frei nutzbar, CC0),
// für unser Abenteuer neu eingekleidet: Sennenhemd, Filzhut, Hirtenstab, Holzschild und Glöckchen.
// Die Figur schaut nach +Z. Ihre rechte Seite liegt bei -X.
import * as THREE from '../vendor/three.module.min.js';
import { GLTFLoader } from '../vendor/addons/loaders/GLTFLoader.js';
import { clone as cloneRig } from '../vendor/addons/utils/SkeletonUtils.js';
import { manager, toon } from './look.js';

const src = {}, maps = {};
let clips = [];

export async function loadChars() {
  const gl = new GLTFLoader(manager), tl = new THREE.TextureLoader(manager);
  const names = ['rogue', 'knight', 'barbarian', 'mage'];
  const res = await Promise.all(names.map((n) => gl.loadAsync('assets/chars/' + n + '.glb')));
  names.forEach((n, i) => { src[n] = res[i].scene; });
  clips = res[0].animations;
  for (const n of ['rogue_blau', 'rogue_rot', 'knight', 'barbarian', 'mage_loden']) {
    const t = tl.load('assets/chars/' + n + '.png');
    t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = t.magFilter = THREE.LinearFilter;
    maps[n] = toon({ map: t });
  }
}

const cache = new Map();
const tm = (color, extra) => { const k = color + JSON.stringify(extra || 0); if (!cache.has(k)) cache.set(k, toon({ color, ...extra })); return cache.get(k); };
function part(parent, geo, mat, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, typeof mat === 'number' ? tm(mat) : mat); m.position.set(x, y, z); m.castShadow = true; parent.add(m); return m;
}

// Filzhut mit Band, Feder und Edelweiss
function feltHat(band) {
  const g = new THREE.Group();
  const pts = [[0.0, 0.5], [0.3, 0.49], [0.47, 0.4], [0.52, 0.2], [0.53, 0.02], [0.66, -0.02], [0.84, -0.06], [0.93, -0.03], [0.95, 0.0], [0.9, -0.09], [0.6, -0.12], [0.0, -0.12]].map((p) => new THREE.Vector2(p[0], p[1]));
  part(g, new THREE.LatheGeometry(pts, 28), tm(0x6f5a44, { side: THREE.DoubleSide }));
  part(g, new THREE.CylinderGeometry(0.545, 0.55, 0.12, 28, 1, true), band, 0, 0.07, 0);
  const f = part(g, new THREE.ConeGeometry(0.07, 0.6, 6), 0xf4efe2, -0.5, 0.36, -0.12); f.rotation.set(-0.5, 0, 0.35); f.scale.z = 0.3;
  for (let i = 0; i < 6; i++) { const p = part(g, new THREE.SphereGeometry(0.06, 8, 6), 0xffffff, 0.5 + Math.cos(i * 1.05) * 0.08, 0.08 + Math.sin(i * 1.05) * 0.08, 0.26); p.scale.set(1, 1, 0.4); }
  part(g, new THREE.SphereGeometry(0.045, 8, 6), 0xf2c33d, 0.5, 0.08, 0.3);
  return g;
}

// Hirtenstab mit Haken und rotem Band
function staff() {
  const g = new THREE.Group(), wood = 0x9a6a3a;
  part(g, new THREE.CylinderGeometry(0.05, 0.065, 2.5, 10), wood, 0, 0.65, 0);
  const hook = part(g, new THREE.TorusGeometry(0.2, 0.05, 8, 16, Math.PI * 1.25), wood, 0.2, 1.9, 0); hook.rotation.z = -0.1;
  for (const y of [-0.5, 1.72]) part(g, new THREE.CylinderGeometry(0.075, 0.075, 0.09, 10), 0xd9a63a, 0, y, 0);
  part(g, new THREE.CylinderGeometry(0.07, 0.07, 0.3, 10), 0x5a4030, 0, 0.0, 0);
  const rb = part(g, new THREE.BoxGeometry(0.05, 0.32, 0.1), 0xc8372f, 0.02, 1.52, 0.08); rb.rotation.x = 0.3;
  return g;
}

// Glöckchen aus Messing
export function bellMesh(s = 1) {
  const g = new THREE.Group();
  const pts = [[0.02, 0], [0.09, -0.02], [0.13, -0.1], [0.15, -0.2], [0.21, -0.27], [0.23, -0.3]].map((p) => new THREE.Vector2(p[0], p[1]));
  const brass = new THREE.MeshStandardMaterial({ color: 0xe6b040, metalness: 0.6, roughness: 0.3, emissive: 0x5a3a08, side: THREE.DoubleSide });
  part(g, new THREE.LatheGeometry(pts, 18), brass);
  part(g, new THREE.TorusGeometry(0.04, 0.012, 6, 12), brass, 0, 0.03, 0);
  part(g, new THREE.SphereGeometry(0.035, 8, 6), 0x5a4030, 0, -0.29, 0);
  g.scale.setScalar(s);
  return g;
}

const KINDS = {
  flurin: { body: 'rogue', map: 'rogue_blau', head: 'knight', headMap: 'knight', scale: 0.56, hat: 0xc8372f, hero: true },
  ladina: { body: 'rogue', map: 'rogue_rot', scale: 0.56, hat: 0x3f74c4, hero: true },
  alban: { body: 'mage', map: 'mage_loden', head: 'barbarian', headMap: 'barbarian', scale: 0.68, hat: 0xd9a63a, show: ['Mage_Cape'] }
};

export function makeChar(kind) {
  const K = KINDS[kind], root = new THREE.Group(), inner = new THREE.Group();
  const rig = cloneRig(src[K.body]);
  root.add(inner); inner.add(rig); inner.scale.setScalar(K.scale);
  const bones = {};
  rig.traverse((o) => { if (o.isBone) bones[o.name] = o; });
  const drop = [];
  rig.traverse((o) => {
    if (!o.isMesh) return;
    o.castShadow = true; o.receiveShadow = false; o.frustumCulled = false; o.material = maps[K.map];
    const bodyPart = /_(Arm|Leg|Body|Head)/.test(o.name);
    if (!bodyPart && !(K.show || []).includes(o.name)) drop.push(o);
    if (K.head && /_Head/.test(o.name)) drop.push(o);
  });
  for (const o of drop) o.parent.remove(o);
  if (K.head) {
    // Kopf einer anderen Figur auf dasselbe Skelett setzen
    const other = cloneRig(src[K.head]); let head = null;
    other.traverse((o) => { if (o.isSkinnedMesh && /_Head/.test(o.name)) head = o; });
    head.bind(new THREE.Skeleton(head.skeleton.bones.map((b) => bones[b.name]), head.skeleton.boneInverses), head.bindMatrix);
    head.material = maps[K.headMap]; head.castShadow = true; head.frustumCulled = false;
    rig.add(head);
  }
  const C = { root, inner, rig, bones, kind };
  C.hat = feltHat(tm(K.hat)); C.hat.position.set(0, 1.0, 0.02); C.hat.rotation.set(-0.08, 0, 0.06); C.hat.scale.setScalar(0.86); bones.head.add(C.hat);
  if (K.hero) {
    C.staff = staff(); C.staff.rotation.y = Math.PI; bones.handslotr.add(C.staff);
    let sh = null; src.barbarian.traverse((o) => { if (o.name === 'Barbarian_Round_Shield') sh = o; });
    C.shield = sh.clone(); C.shield.material = maps.barbarian; C.shield.castShadow = true; bones.handslotl.add(C.shield);
    C.bell = bellMesh(1.5); C.bell.position.set(0, 0.2, 0); C.bell.rotation.z = Math.PI; C.bell.visible = false; bones.handslotl.add(C.bell);
    C.beltBell = bellMesh(0.9); C.beltBell.position.set(0.34, 0.12, 0.16); C.beltBell.visible = false; bones.hips.add(C.beltBell);
  }
  // Bewegungen
  C.mixer = new THREE.AnimationMixer(rig);
  const acts = {}; let cur = null;
  C.play = (name, o = {}) => {
    let a = acts[name];
    if (!a) { const clip = clips.find((c) => c.name === name); if (!clip) return null; a = acts[name] = C.mixer.clipAction(clip); }
    a.timeScale = o.speed ?? 1;
    if (cur === a && !o.restart) return a;
    a.reset(); a.enabled = true;
    a.setLoop(o.once ? THREE.LoopOnce : THREE.LoopRepeat, Infinity); a.clampWhenFinished = !!o.once;
    if (o.at) a.time = o.at;
    a.play();
    if (cur && cur !== a) a.crossFadeFrom(cur, o.fade ?? 0.12, false); else a.fadeIn(0.01);
    cur = a; C.current = name;
    return a;
  };
  C.duration = (name) => { const c = clips.find((q) => q.name === name); return c ? c.duration : 1; };
  C.play('Idle');
  C.mixer.update(Math.random());
  return C;
}
