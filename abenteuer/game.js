'use strict';
// Outfit: '1' = Grundlook, sonst Bilder mit Endung _o2, _o5, _o6
// Grundkleid je Jahreszeit (beide gratis): im Sommer die Jeansjacke ('1'), im Winter das warme Strickkleid ('4').
// Beim Wechsel der Jahreszeit wechselt das Grundkleid von selbst mit. Ein gekaufter Look bleibt, und sie darf danach frei wählen.
const SEASON_W = (() => { let v = null; try { v = localStorage.getItem('tha_season'); } catch (_) {} if (v) return v === 'w'; const m = new Date().getMonth(); return m === 11 || m <= 1; })();
const BASE_OUT = SEASON_W && MAN.girl_1_o4 && MAN.w8__o4 ? '4' : '1';
let OUT = (() => {
  try {
    let o = localStorage.getItem('tha_outfit'); const se = SEASON_W ? 'w' : 's';
    if (localStorage.getItem('tha_outseason') !== se) { if (!o || o === '1' || o === '4') { o = BASE_OUT; localStorage.setItem('tha_outfit', o); } localStorage.setItem('tha_outseason', se); }
    if (o === '9') o = BASE_OUT;   /* 9 = Wintermantel für draussen, nie ein gewähltes Kleid (Tester Runde 22: Schrank hing damit) */
    return o || BASE_OUT;
  } catch (_) { return BASE_OUT; }
})();
const ON = (n) => (OUT !== '1' && MAN[n + '_o' + OUT]) ? n + '_o' + OUT : n;
const PW = 1152, PH = 768, NP = 5, WW = PW * NP, WALL = 598, LIFTX = PW * 2 + PW / 2, GW = PW * 12, NF = 32;
const MAXW = [WW + GW, WW, WW, PW * 2, PW * 2, PW, PW * 2, PW * 2, PW * 2, PW * 2, 1024, PW * 11, MAN.pk_bg ? MAN.pk_bg.w : PW * 4, PW, PW, PW, PW, PW, PW, PW, PW, PW, MAN.fm_bg ? MAN.fm_bg.w : PW, PW, PW * 2, PW, PW, PW, PW, PW * 2, PW, PW]; // 22 Bauernhof bei Opa und Oma (extra42.js); 4 Schulzimmer, 5 Pausenplatz, 6 Laden, 7 Coiffeur, 8 Dachboden, 9 Geheimgang, 10 Disco, 11 Strasse vor dem Haus (extra28.js), 12 Park mit Weiher, Waldrand und Spielplatz (extra31.js)
const maxX = (f) => MAXW[f];
const FNAME = ['1 · Wohnen und Küche', '2 · Schlafen und Bad', '3 · Spielen und Musik', '🌳 Baumhaus', '🏫 Schulzimmer', '🏫 Pausenplatz', '🛒 Laden', '💇 Coiffeur', '🕸️ Dachboden', '🗝️ Geheimgang', '🪩 Disco', '🏙️ Strasse', '🌳 Park', '🥨 Bäckerei', '📚 Bibliothek', '📮 Post', '🐾 Tierarzt', '👮 Polizei', '🚒 Feuerwehr', '💛 Bei der Freundin', '💜 Bei der Freundin', '💙 Beim Freund', '🚜 Bauernhof', '🔭 Planetarium', '🔭 Planetarium', '🕯️ Hinter der Wand · 1', '🕯️ Hinter der Wand · 2', '🕯️ Hinter der Wand · 3', '🕯️ Hinter der Wand · Keller', '🧺 Keller', '🍄 Geheimer Tunnel', '🌟 Sternenkammer'];
const stage = document.getElementById('stage'), world = document.getElementById('world'), fore = document.getElementById('fore');
const $ = (t, c, p) => { const e = document.createElement(t); if (c) e.className = c; if (p) p.appendChild(e); return e; };
function fit() { const s = Math.min(innerWidth / 1024, innerHeight / 768); stage.style.transform = `scale(${s}) translate(-50%,-50%)`; }
addEventListener('resize', fit); fit();

// ---------- Ton ----------
let AC;
function tone(f, d = 0.15, type = 'sine', v = 0.12, when = 0) {
  if (!AC) return; const t = AC.currentTime + when, o = AC.createOscillator(), g = AC.createGain();
  o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + d);
  o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d);
}
const ding = () => { if (!sfx('lift_ding')) tone(1320, 0.5, 'sine', 0.15); };
const bark = () => { sfx('hund_wuff'); if (Math.random() < 0.45) sfx('hund_wuff', { w: 0.42 }); };
const melody = () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, 0.35, 'triangle', 0.13, i * 0.17));

// ---------- Welt bauen ----------
const floors = [];
const LAY = [
  ['p_window', 'p_fire', 'p_lift0', 'p_kitchen', 'p_kitchen', 'g_lawn', 'g_lawn flip', 'g_lawn', 'g_lawn flip', 'g_lawn', 'g_lawn flip', 'g_lawn', 'g_lawn flip', 'g_lawn', 'g_lawn flip', 'g_lawn', 'g_lawn flip'],
  ['p_wall hb', 'p_window hb', 'p_lift0 hb', 'p_bath', 'p_bath'],
  ['p_play', 'p_play', 'p_lift0 hb', 'p_play', 'p_play'],
  ['p_tree', 'p_tree flip'],
  ['p_class', 'p_class2'],
  ['g_yard'],
  ['p_shop', 'p_shop flip'],
  ['p_salon', 'p_salon flip'],
  ['p_attic', 'p_attic flip'],
  ['p_secret', 'p_secret flip'],
  ['p_play'],
  // die lange Strasse: Wohnstrasse, Marktplatz, Parkstrasse, Schulstrasse (jedes zweite Bild gespiegelt, damit Trottoir und Strasse fugenlos sind)
  ['st_bg', 'st_bg flip', 'st_bg', 'tn_bg_market flip', 'tn_bg_market', 'tn_bg_market flip', 'tn_bg_park', 'tn_bg_park flip', 'st_bg', 'st_bg flip', 'st_bg'],
  // der Park: ein langes Bild aus Park, Weiher, Waldrand und Spielplatz (process36.py)
  ['pk_bg0', 'pk_bg1', 'pk_bg2', 'pk_bg3', 'pk_bg4'],
  // neue Orte an der Strasse, je ein Raum (extra32.js): 13 Bäckerei, 14 Bibliothek, 15 Post, 16 Tierarzt, 17 Polizei, 18 Feuerwehr
  ['in_bakery'], ['in_library'], ['in_post'], ['in_vet'], ['in_police'], ['in_fire'],
  // Zimmer der drei Freunde (extra40.js): 19 gelbes Zimmer, 20 lila Zimmer, 21 blaues Zimmer
  ['in_fr1'], ['in_fr3'], ['in_fr2'],
  // Bauernhof bei Opa und Oma (extra42.js): 22 der Hof
  MAN.fm_bg ? Array.from({ length: MAN.fm_bg.n }, (_, i) => 'fm_bg' + i) : ['in_farm'],
  // Planetarium (extra51.js, nur Abenteuer-Fassung): 23 der Vorplatz, 24 die Halle mit den Stationen
  ['pl_aussen'], ['pl_halle0', 'pl_halle1'],
  // Geheimgang hinter der Wand (extra53.js, nur Abenteuer-Fassung): 25 Erdgeschoss, 26 erster Stock, 27 zweiter Stock
  ['gh_gang0'], ['gh_gang1'], ['gh_gang2'], ['ke_gang'], ['ke_bg0', 'ke_bg1'], ['ke_tunnel'],
  // Sternenkammer hinter dem Spiegel auf dem Dachboden (extra55.js, nur Abenteuer-Fassung)
  ['sk_bg'],
];
const WALLS = [[3456, 5760], [3456], [2304, 3456], [], [], [], [], [], [], [], [], [], [], [], [], [], [], [], [], [], [], [], [], [], [], [], [], [], [], [], [], []];
LAY.forEach((row, f) => {
  const fl = $('div', 'floor f' + f, world); fl.style.top = -f * PH + 'px'; fl.style.width = maxX(f) + 'px'; floors.push(fl);
  WALLS[f].forEach((x) => { const w = $('div', 'divwall' + (x === WW ? ' outer' : ''), fl); w.style.left = x + 'px'; });
  row.forEach((spec, i) => {
    const [n, pc] = spec.split(' ');
    const p = $('div', 'panel ' + (pc || ''), fl); p.style.left = i * PW + 'px';
    const im = $('img', '', p); im.src = 'img/' + n + '.jpg';
    if (n === 'p_lift0') { const o = $('img', 'open', p); o.src = 'img/p_lift1.jpg'; fl.liftOpen = o;
      // nur die Türe und der Knopf rufen den Lift, nicht die ganze Wand
      [[386, 75, 380, 525], [762, 300, 82, 145]].forEach(([l, t, w, h]) => { const hs = $('div', 'lifthot', p); hs.style.cssText = `position:absolute;left:${l}px;top:${t}px;width:${w}px;height:${h}px`; hs.dataset.act = 'lift'; }); }
    if (n === 'p_window') { const b = $('div', 'beam', p); b.style.cssText = 'left:300px;top:150px;width:560px;height:618px'; }
    if (n === 'p_fire') {
      const g = $('div', 'glow fire', p); g.style.cssText = 'left:476px;top:430px;width:200px;height:170px';
      const fc = $('canvas', 'firec', p); fc.width = 160; fc.height = 150; fc.style.cssText = 'position:absolute;left:496px;top:446px;width:160px;height:150px;pointer-events:none';
      const g2 = $('div', 'glow fire', p); g2.style.cssText = 'left:330px;top:590px;width:500px;height:150px;opacity:.5';
    }
  });
});
// Gegenstand: n=Bild, x=Mitte, y=Unterkante, h=Höhe
const SPR = {};
function sp(f, n, x, y, h, o = {}) {
  const m = MAN[n]; if (o.k) h = o.k * (m.box[3] - m.box[1]);
  const w = h * m.w / m.h, d = $('div', 'sp ' + (o.cls || ''), o.fore ? fore : floors[f]);
  d.style.cssText = `left:${x - w / 2}px;top:${y - h}px;width:${w}px;height:${h}px;z-index:${o.z || Math.round(y)}`;
  const im = $('img', '', d); im.src = 'img/' + n + '.webp'; im.style.cssText = 'width:100%;height:100%;display:block';
  if (o.flip) im.style.transform = 'scaleX(-1)';
  (SPR[n] = SPR[n] || []).push(d); d.im = im; d.base = { l: x - w / 2, t: y - h, h };
  if (o.act) { d.dataset.act = o.act; d.dataset.x = x; if (o.poke) d.dataset.poke = o.poke; } else d.style.pointerEvents = 'none';
  if (o.use) {
    im.className = 'baseimg'; d.frames = []; d.useO = { n: [o.use].concat(o.frames || []), ku: o.ku, m, w, h };   /* für den Look-Wechsel zur Laufzeit (extra20.js useLook) */
    const u0 = MAN[ON(o.use)], k = o.ku || h / (m.box[3] - m.box[1]), l0 = (w - (u0.box[2] - u0.box[0]) * k) / 2, t0 = h - (u0.box[3] - u0.box[1]) * k;
    [o.use].concat(o.frames || []).forEach((un, i) => {
      const u = MAN[ON(un)], uw = (u.box[2] - u.box[0]) * k, uh = (u.box[3] - u.box[1]) * k, i2 = $('img', 'usedimg' + (i ? '' : ' cur'), d);
      i2.src = 'img/' + ON(un) + '.webp';
      i2.style.cssText = o.ku ? `width:${uw}px;height:${uh}px;left:${l0 + (u.box[0] - u0.box[0]) * k}px;top:${t0 + (u.box[1] - u0.box[1]) * k}px` : `width:${uw}px;height:${uh}px;left:${(u.box[0] - m.box[0]) * k}px;top:${(u.box[1] - m.box[1]) * k}px`;
      d.frames.push(i2); const h2 = $('img', 'hairl', d); h2.style.cssText = i2.style.cssText; h2.dataset.h = 'img/h/' + ON(un) + '.webp';
    });
    d.dataset.fx = o.fx || ''; d.dataset.off = o.off || 0; d.dataset.inst = o.inst || ''; if (o.dog) d.dataset.dog = 1;
  }
  return d;
}
function stars(f, x, y, w, h, n) { for (let i = 0; i < n; i++) { const s = $('div', 'star', floors[f]); s.style.cssText = `left:${x + Math.random() * w}px;top:${y + Math.random() * h}px;animation-delay:${Math.random() * 2}s;z-index:700`; } }

// kleine Reaktion für Dinge ohne eigene Handlung
const P = (e) => ({ act: 'poke', poke: e });
// Stock 1: Wohnen und Küche
sp(0, 'plant', 110, WALL + 6, 250, { cls: 'sway' });
sp(0, 'bookshelf', 330, WALL + 6, 370, { act: 'books' });
sp(0, 'rug_round', 780, 735, 130, { z: 2 });
sp(0, 'sofa', 780, WALL + 22, 250, { act: 'sit' });
sp(0, 'floor_lamp', 1030, WALL + 6, 330, { act: 'lamp' });
const lampGlow = $('div', 'glow lampglow', floors[0]); lampGlow.style.cssText = `left:${1030 - 190}px;top:${WALL - 420}px;width:380px;height:380px;z-index:650`;
sp(0, 'chandelier', 780, 250, 205, { cls: 'hang', z: 640 }).style.top = '20px';
stars(0, 690, 60, 180, 150, 5);
const tv = sp(0, 'tv', 1340, WALL + 8, 310, { act: 'tv' });
const tvc = $('canvas', '', tv); tvc.id = 'tvc'; tvc.width = 320; tvc.height = 180;
sp(0, 'armchair', 2090, WALL + 26, 0, { k: 0.29, act: 'use', use: 'u_armchair', fx: 'heart' });
sp(0, 'painting', 2110, 300, 160);
const aq = sp(0, 'aquarium', 2440, WALL + 8, 290, { act: 'fish' });
for (let i = 0; i < 6; i++) { const b = $('div', 'bub', aq); b.style.cssText = `left:${25 + Math.random() * 50}%;top:${45 + Math.random() * 10}%;animation-delay:${i * 0.5}s`; }
sp(0, 'wall_clock', 2470, 292, 120);                 // Uhr hängt über dem Aquarium (rechts vom Lift steht jetzt die Haustüre)
sp(0, 'vase', 5535, WALL + 4, 130, P('🌸'));         // Vase steht in der Küche, wo früher die Türe war
sp(0, 'fridge', 3640, WALL + 8, 400, { act: 'fridge' });
sp(0, 'kitchen_counter', 4000, WALL + 10, 300, P('🧁'));
sp(0, 'stove', 4370, WALL + 10, 0, { k: 0.36, act: 'use', use: 'u_stove', inst: 'cook' });
sp(0, 'garland', 4950, 190, 90, { cls: 'hang', z: 600 }).style.top = '70px';
sp(0, 'chair', 4700, WALL + 26, 0, { k: 0.31, act: 'use', use: 'u_chair', fx: 'cake' });
sp(0, 'dining_table', 4960, WALL + 34, 270, P('🍰'));
sp(0, 'chair', 5220, WALL + 26, 0, { k: 0.31, flip: true, ...P('💗') });
// (hier steht jetzt die Haustüre, siehe extra19.js)
stars(0, 3700, 120, 900, 200, 5);
// Garten
const dhEl = sp(0, 'doghouse', 5990, WALL + 40, 230, P('🦴'));
const dhDog = (() => { const m = MAN.doghouse, u = MAN.doghouse_dog, k = 230 / (m.box[3] - m.box[1]), i = $('img', '', dhEl); i.src = 'img/doghouse_dog.webp'; i.style.cssText = `position:absolute;left:${(u.box[0] - m.box[0]) * k}px;top:${(u.box[1] - m.box[1]) * k}px;width:${(u.box[2] - u.box[0]) * k}px;height:${(u.box[3] - u.box[1]) * k}px;opacity:0;transition:opacity .35s`; return i; })();
sp(0, 'lounger', 7900, WALL + 60, 0, { k: 0.38, act: 'use', use: 'u_lounger', fx: 'sun' });
sp(0, 'bbq', 8500, WALL + 40, 290, { act: 'grill' });
sp(0, 'tree', 9550, WALL + 10, 520, { cls: 'sway' });
const pool = sp(0, 'pool', 12300, 688, 0, { k: 0.42, z: 3, act: 'use', use: 'u_pool', fx: 'splash' });
sp(0, 'picnic', 9050, 742, 120, { z: 4, ...P('🍓') });
sp(0, 'slide', 13800, WALL + 40, 0, { k: 0.36, act: 'use', use: 'u_slide', fx: 'party' });
sp(0, 'swing', 14600, WALL + 50, 0, { k: 0.36, act: 'use', use: 'u_swing', fx: 'heart' });
sp(0, 'treehouse', 15650, WALL + 40, 0, { k: 0.6, act: 'use', use: 'u_treehouse', fx: 'door', inst: 'tree' });
// Spielplatz im Park (Stockwerk 12, extra31.js): dieselbe Rutsche und Schaukel wie im Garten
if (MAN.pk_bg) { sp(12, 'slide', 3960, WALL + 40, 0, { k: 0.36, act: 'use', use: 'u_slide', fx: 'party' }); sp(12, 'swing', 4225, WALL + 50, 0, { k: 0.36, act: 'use', use: 'u_swing', fx: 'heart' }); }
// Stock 2: Schlafen und Bad
sp(1, 'wardrobe', 250, WALL + 6, 400, { act: 'outfit' });
sp(1, 'bed_canopy', 820, WALL + 34, 0, { k: 0.41, act: 'use', use: 'u_bed', fx: 'sleep' });
sp(1, 'rug_star', 1500, 735, 130, { z: 2 });
sp(1, 'vanity', 1500, WALL + 34, 0, { k: 0.34, act: 'use', use: 'u_vanity', inst: 'makeup' });
sp(1, 'teddy', 1840, WALL + 30, 150, { act: 'teddy' });
sp(1, 'dresser', 2130, WALL + 8, 290, { act: 'drawer' });
sp(1, 'painting', 3300, 300, 150);
sp(1, 'bathtub', 3800, WALL + 30, 0, { k: 0.32, act: 'use', use: 'u_bathtub2', fx: 'bubble', dog: 1 });
sp(1, 'sink_bath', 4330, WALL + 10, 340, { act: 'teeth' });
sp(1, 'toilet', 4760, WALL + 22, 0, { k: 0.3, act: 'use', use: 'u_toilet', fx: 'flush' });
sp(1, 'washer', 5150, WALL + 12, 290, { act: 'wash' });
sp(1, 'plant', 5560, WALL + 6, 230, { cls: 'sway' });
stars(1, 3650, 150, 400, 250, 5);
// Baumhaus innen
const exitSign = $('div', 'exitsign', floors[3]); exitSign.innerHTML = '🚪<small>Garten</small>'; exitSign.dataset.act = 'treeout'; exitSign.dataset.x = 120;
sp(3, 'rug_star', 640, 735, 130, { z: 2 });
sp(3, 'sofa', 640, WALL + 22, 250, { act: 'sit' });
sp(3, 'teddy', 960, WALL + 30, 150, { act: 'teddy' });
sp(3, 'beanbag', 1250, WALL + 50, 0, { k: 0.28, act: 'use', use: 'u_beanbag', fx: 'heart' });
sp(3, 'toybox', 1620, WALL + 20, 200, { act: 'logic' });
sp(3, 'bookshelf', 2000, WALL + 6, 370, { act: 'books' });
stars(3, 1500, 420, 240, 150, 6);
// Stock 3: Spielen und Musik
sp(2, 'dollhouse', 270, WALL + 12, 280, { act: 'dolls' });
sp(2, 'toybox', 660, WALL + 20, 190, { act: 'toys' });
sp(2, 'teepee', 1080, WALL + 26, 0, { k: 0.44, act: 'use', use: 'u_teepee', inst: 'read' });
sp(2, 'unicorn', 1520, WALL + 40, 0, { k: 0.32, act: 'use', use: 'u_unicorn', fx: 'party', cls: 'rock' });
sp(2, 'beanbag', 1900, WALL + 50, 0, { k: 0.28, act: 'use', use: 'u_beanbag', fx: 'heart' });
const disco = sp(2, 'discoball', 3270, 190, 170, { act: 'disco', cls: 'hang', z: 640 }); disco.style.top = '10px';
const discoL = $('div', 'disco', floors[2]); discoL.style.zIndex = 800;
sp(2, 'piano', 3900, WALL + 40, 0, { k: 0.38, act: 'use', use: 'u_piano', frames: ['u_piano_b', 'u_piano_c'], fx: 'music', inst: 'piano' });
sp(2, 'guitar', 4520, WALL + 30, 0, { k: 0.27, act: 'use', use: 'u_guitar', frames: ['u_guitar_b', 'u_guitar_c'], ku: 0.332, fx: 'music', inst: 'guitar' });
sp(2, 'desk', 5050, WALL + 14, 0, { k: 0.33, act: 'use', use: 'u_desk', inst: 'learn' });
sp(2, 'bookshelf', 5500, WALL + 6, 370, { act: 'books' });
stars(2, 4100, 150, 600, 250, 5);

// ---------- Figur und Hund ----------
const G = { x: 600, y: 700, f: 0, tx: 600, ty: 700, face: 1, busy: false, sit: null, then: null, dist: 0 };
const H0 = 335, K = H0 / (MAN[ON('girl_1')].box[3] - MAN[ON('girl_1')].box[1]);
const girl = $('div', 'idle', floors[0]); girl.id = 'girl'; const gin = $('div', 'in', girl), gi = {}, gh = {};
function hairOf(im, file, key) { const h = $('img', 'hairl', gin); h.style.cssText = im.style.cssText; h.dataset.h = 'img/h/' + file + '.webp'; gh[key] = h; }
// Haarfarbe vom Schminktisch auf alle Figuren-Bilder legen (Bilder erst laden, wenn gebraucht)
function hairApply() { const i = MKS.hair || 0; document.querySelectorAll('.hairl').forEach((el) => { if (i) { if (!el.getAttribute('src')) el.src = el.dataset.h; el.style.filter = MK.hair[2][i - 1][0]; } el.classList.toggle('on', i > 0); });
  // Laufbilder: mit Haarfarbe eigenes Grundbild (aus dem gefärbten Bogen) plus Maske darüber
  const WH = ON('wh_'), W0 = ON('w8_'), m = MAN[i ? WH : W0], kk = H0 * 0.985 / m.body;
  for (let f = 0; f < 8; f++) { const im = gi['w' + f], h = gh['w' + f]; if (!im) continue;
    const src = i ? 'img/h/' + WH + f + '.webp' : 'img/' + W0 + f + '.webp'; if (im.getAttribute('src') !== src) im.src = src;
    if (i) { const ms = 'img/h/' + WH + 'm' + f + '.webp'; if (h.getAttribute('src') !== ms) h.src = ms; }
    [im, h].forEach((e) => { e.style.width = m.w * kk + 'px'; e.style.height = m.h * kk + 'px'; e.style.left = -m.w * kk / 2 + 'px'; }); }
}
['girl_1', 'w_sit'].forEach((n) => {
  const mm = MAN[ON(n)], b = mm.box, h = (b[3] - b[1]) * K, w = h * mm.w / mm.h, im = $('img', '', gin);
  im.src = 'img/' + ON(n) + '.webp'; im.style.cssText = `width:${w}px;height:${h}px;left:${-w / 2}px`; gi[n] = im; hairOf(im, ON(n), n);
});
for (let i = 0; i < 8; i++) { const m = MAN[ON('w8_')], kk = H0 * 0.985 / m.body, im = $('img', '', gin); im.src = 'img/' + ON('w8_') + i + '.webp'; im.style.cssText = `width:${m.w * kk}px;height:${m.h * kk}px;left:${-m.w * kk / 2}px`; gi['w' + i] = im; hairOf(im, ON('w8_') + i, 'w' + i); }
let shown; function pose(n) { if (shown === n) return; if (shown) { gi[shown].style.display = 'none'; gh[shown].style.display = 'none'; } gi[n].style.display = 'block'; gh[n].style.display = 'block'; shown = n; }
pose('girl_1');
const D = { x: 420, y: 715, f: 0, face: 1, hop: 0 };
const dog = sp(0, 'dog_1', 0, 0, 165, { act: 'dog' }); dog.style.left = dog.style.top = '0';
const dw = 165 * MAN.dog_1.w / MAN.dog_1.h, dIdle = dog.firstChild, dfr = [];
for (let i = 0; i < 8; i++) { const m = MAN.d8_, kk = 165 / m.body, im = $('img', '', dog); im.src = 'img/d8_' + i + '.webp'; im.style.cssText = `position:absolute;display:none;width:${m.w * kk}px;height:${m.h * kk}px;left:${(dw - m.w * kk) / 2}px;bottom:0`; dfr.push(im); }
let dShown = -1; function dogPose(i) { if (i === dShown) return; if (dShown >= 0) dfr[dShown].style.display = 'none'; else dIdle.style.visibility = 'hidden'; if (i >= 0) dfr[i].style.display = 'block'; else dIdle.style.visibility = 'visible'; dShown = i; }

function fx(ch, x, y, f = G.f, n = 3) { for (let i = 0; i < n; i++) setTimeout(() => { const e = $('div', 'fx', floors[f]); e.textContent = ch; e.style.left = x - 17 + (Math.random() * 80 - 40) + 'px'; e.style.top = y + 'px'; setTimeout(() => e.remove(), 1400); }, i * 180); }
const GLOWY = [[11790, 12810]];   /* Garten: hier geht sie vorne durch (Pool; extra65.js hängt den Teich an) */
function walkTo(x, y, then) {
  if (G.busy) return;
  if (G.sit) { G.sit = null; G.y = G.sy; }
  if (G.use) { G.use.classList.remove('used'); G.use = null; girl.style.visibility = 'visible'; D.goal = null; dog.style.opacity = 1; dhDog.style.opacity = 0; clearInterval(useTimer); stopMusic(); }
  G.tx = Math.max(60, Math.min(maxX(G.f) - 60, x)); G.ty = Math.max(G.f === 0 && GLOWY.some(([a, b]) => G.tx > a && G.tx < b) ? 700 : 640, Math.min(750, y)); G.then = then || null; follow = true;
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const liftSel = $('div', '', stage); liftSel.id = 'liftsel'; let liftPick = null;
[[2, '🎸', 'Spielen'], [1, '🛏️', 'Schlafen'], [0, '🛋️', 'Wohnen']].forEach(([f, ic, nm]) => {
  const b = $('div', 'lbtn', liftSel); b.dataset.f = f; b.innerHTML = `<b>${f + 1}</b><span>${ic}</span><small>${nm}</small>`;
  b.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (liftPick) { tone(880, 0.1, 'square', 0.05); liftPick(f); } });
});
liftSel.addEventListener('pointerdown', (e) => e.stopPropagation());
function setFloorLabel() { document.getElementById('floorno').textContent = G.f === 0 && G.x > WW ? '🌳 Garten' : FNAME[G.f]; }
async function rideLift() {
  G.busy = true; const from = floors[G.f];
  from.liftOpen.classList.add('on'); ding(); await wait(750);
  girl.style.transition = dog.style.transition = 'opacity .5s'; G.scale = 0.84; G.ty = G.y = 612; await wait(450);
  girl.style.opacity = dog.style.opacity = 0;
  liftSel.querySelectorAll('.lbtn').forEach((b) => b.classList.toggle('here', +b.dataset.f === G.f)); liftSel.classList.add('on');
  const to = await new Promise((r) => { liftPick = r; }); liftPick = null; liftSel.classList.remove('on');
  if (to !== G.f) {
    from.liftOpen.classList.remove('on'); sfx('lift_tuer'); await wait(800);
    const n = Math.abs(to - G.f); sfxLoop('lift_fahrt', { m: 0.9 + n * 0.8 }); camSpeed = 2.6 / n; camYT = to * PH; await wait(900 + n * 800);
    G.f = D.f = to; floors[to].appendChild(girl); floors[to].appendChild(dog); D.x = LIFTX - 90; D.y = 640;
    setFloorLabel(); save();
    floors[to].liftOpen.classList.add('on'); ding(); await wait(600);
  }
  girl.style.opacity = dog.style.opacity = 1; await wait(450);
  G.scale = 1; G.busy = false; walkTo(LIFTX + 40, 700); const fl = floors[G.f]; setTimeout(() => fl.liftOpen.classList.remove('on'), 900);
}
const fade = $('div', '', stage); fade.id = 'fade';
function goRoom(f, x) { // Raumwechsel mit Überblendung (Baumhaus hinein und hinaus)
  if (G.busy) return; G.busy = true; fade.classList.add('on'); sfx('tuer');
  setTimeout(() => {
    if (G.use) { G.use.classList.remove('used'); G.use = null; girl.style.visibility = 'visible'; clearInterval(useTimer); }
    G.sit = null; D.goal = null; dog.style.opacity = 1; dhDog.style.opacity = 0; G.f = D.f = f; G.x = G.tx = x; G.y = G.ty = 700; D.x = x - 130; D.y = 712; floors[f].appendChild(girl); floors[f].appendChild(dog);
    camY = camYT = f * PH; camX = Math.max(0, Math.min(maxX(f) - 1024, x - 512)); setFloorLabel(); save(); fade.classList.remove('on'); G.busy = false;
  }, 450);
}
let lampOn = true, discoOn = false, chan = 0, useTimer = 0;
const FX = {
  music: (x) => { melody(); fx('🎵', x, WALL - 300, G.f, 4); },
  heart: (x) => fx('💗', x, WALL - 260, G.f, 1),
  sleep: (x) => { sfx('stoff', { v: 0.5 }); fx('💤', x - 60, WALL - 250, G.f, 2); },
  cake: (x) => fx('🍰', x, WALL - 280, G.f, 1),
  sun: (x) => { fx('☀️', x, WALL - 330, G.f, 1); if (D.goal && !D.mov) fx('💤', 5990, WALL - 170, 0, 1); },
  splash: (x) => { fx('💦', x, WALL - 120, G.f, 3); sfx('platsch'); },
  party: (x) => { fx('🎉', x, WALL - 300, G.f, 2); if (G.use) sfx(G.use.dataset.use === 'u_slide' ? 'rutsche' : 'hopp'); },
  bird: (x) => { fx('🐦', x + 60, WALL - 520, G.f, 2); tone(2100, 0.08, 'sine', 0.05); tone(2500, 0.1, 'sine', 0.05, 0.1); },
  door: (x) => { fx('👆', x + 70, WALL - 400, G.f, 1); tone(2100, 0.08, 'sine', 0.04); },
  flush: (x) => { fx('🧻', x, WALL - 260, G.f, 1); if (Date.now() - (FX.fl || 0) > 15000) { FX.fl = Date.now(); sfx('klo'); } },
  bubble: (x) => { fx('🫧', x, WALL - 260, G.f, 3); sfx(Math.random() < 0.6 ? 'platsch' : 'blasen', { v: 0.7 }); },
  book: (x) => { fx('📖', x, WALL - 300, G.f, 1); sfx('papier'); },
  draw: (x) => { fx('✏️', x, WALL - 320, G.f, 1); sfx('stift'); },
  sparkle: (x) => { fx('✨', x, WALL - 330, G.f, 3); sfx('zauber'); },
};
const ACT = {
  lift: () => walkTo(LIFTX, 660, rideLift),
  use: (x, el) => (G.use === el && el.dataset.inst === 'tree') ? goRoom(3, 330) : walkTo(x + (+el.dataset.off), 660, () => {
    G.use = el; { const u = el.dataset.use || ''; sfx({ u_pool: 'platsch_gross', u_bathtub2: 'platsch_gross', u_swing: 'schaukel', u_treehouse: 'leiter', u_toilet: 'stoff' }[u] || 'stoff'); } el.classList.add('used'); girl.style.visibility = 'hidden'; const f = FX[el.dataset.fx];
    if (el.dataset.fx === 'sun') D.goal = { x: 5990, y: 652, hide: true };
    if (el.dataset.dog) { dog.style.opacity = 0; D.x = x - 60; D.y = 660; D.goal = { x: x - 60, y: 660, hide: true }; bark(); }
    if (el.dataset.inst === 'piano') openPiano(el, x);
    else if (el.dataset.inst === 'cook') openCook(el, x);
    else if (el.dataset.inst === 'learn') openLearn(el, x);
    else if (el.dataset.inst === 'read') openBooks(x);
    else if (el.dataset.inst === 'tree') { f(x); useTimer = setInterval(() => f(x), 1700); }
    else if (el.dataset.inst === 'makeup') xOpen('makeup', mkv, x, () => {});
    else if (el.dataset.inst) startMusic(el, x);
    else if (f) { f(x); useTimer = setInterval(() => f(x), 2600); }
  }),
  tv: (x) => walkTo(x + 230, 690, () => { chan = (chan + 1) % 3; sfx('fernseher'); }),
  sit: (x, el) => walkTo(x, 650, () => { G.sit = el; G.sy = G.y; sfx('stoff'); fx('💗', x, WALL - 200, G.f, 1); }),
  lamp: (x) => walkTo(x - 110, 680, () => { lampOn = !lampOn; lampGlow.style.opacity = lampOn ? 1 : 0; sfx('schalter'); }),
  piano: (x) => walkTo(x - 150, 690, () => { melody(); fx('🎵', x, WALL - 260, G.f, 5); }),
  fish: (x) => walkTo(x - 140, 690, () => { fx('🫧', x, WALL - 220, G.f, 5); sfx('blasen'); }),
  bed: (x) => walkTo(x, 660, () => { sfx('stoff'); fx('💤', x, WALL - 260, G.f, 3); }),
  mirror: (x) => walkTo(x, 680, () => { fx('✨', x, WALL - 280, G.f, 5); sfx('zauber'); }),
  teddy: (x) => walkTo(x - 90, 690, () => { sfx('teddy'); fx('💗', x, WALL - 150, G.f, 4); }),
  disco: (x) => walkTo(x, 700, () => { discoOn = !discoOn; discoL.classList.toggle('on', discoOn); disco.classList.toggle('spin', discoOn); if (discoOn) melody(); }),
  poke: (x, el) => walkTo(x + (x > G.x ? -120 : 120), 700, () => { fx(el.dataset.poke, x, WALL - 220, G.f, 3); if (!sfxEmo(el.dataset.poke)) sfx('zauber'); el.classList.remove('boing'); void el.offsetWidth; el.classList.add('boing'); }),
  grill: (x, el) => walkTo(x - 150, 700, () => {
    fx('🔥', x, WALL - 250, 0, 2); sfxLoop('brutzeln', { m: 2.4 }); el.classList.remove('boing'); void el.offsetWidth; el.classList.add('boing');
    setTimeout(() => { const w = $('div', 'treat', floors[0]); w.textContent = '🌭'; w.style.left = x - 20 + 'px'; w.style.top = WALL - 120 + 'px'; requestAnimationFrame(() => { w.style.left = D.x - 20 + 'px'; w.style.top = D.y - 130 + 'px'; }); setTimeout(() => { w.remove(); bark(); D.hop = 1; fx('💗', D.x, D.y - 190, 0, 3); }, 750); }, 900);
  }),
  treeout: () => walkTo(170, 690, () => goRoom(0, 15360)),
  dog: () => { bark(); D.hop = 1; fx('💗', D.x, D.y - 190, D.f, 3); },
};


// ---------- Musik: Lieder, Klavier, Gitarre, Gesang ----------
const SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
function freq(n, tr = 0) { const m = /^([A-G])(#?)(\d)$/.exec(n); return 440 * Math.pow(2, (SEMI[m[1]] + (m[2] ? 1 : 0) + (+m[3] - 4) * 12 - 9 + tr) / 12); }
const CH = { C: ['C3', 'E3', 'G3', 'C4', 'E4'], F: ['F3', 'A3', 'C4', 'F4'], G: ['G2', 'B2', 'D3', 'G3', 'B3'], Am: ['A2', 'E3', 'A3', 'C4', 'E4'] };
const boogie = (r) => `${r}y:.67 ${r}y:.33 ${r}x:.67 ${r}x:.33 `.repeat(2), chug = (r, n = 8) => `${r}:.5 `.repeat(n);
const KIDS = [
    { bpm: 112, tr: 12, voice: 1, s: '@C C4:1 D4:1 E4:1 F4:1 @C G4:2 G4:2 @F A4:1 A4:1 A4:1 A4:1 @C G4:4 @F A4:1 A4:1 A4:1 A4:1 @C G4:4 @F F4:1 F4:1 F4:1 F4:1 @C E4:2 E4:2 @G D4:1 D4:1 D4:1 D4:1 @C C4:4' },
    { bpm: 112, tr: 12, voice: 1, s: '@C C4:1 C4:1 G4:1 G4:1 @F A4:1 A4:1 @C G4:2 @F F4:1 F4:1 @C E4:1 E4:1 @G D4:1 D4:1 @C C4:2 @C G4:1 G4:1 @F F4:1 F4:1 @C E4:1 E4:1 @G D4:2 @C G4:1 G4:1 @F F4:1 F4:1 @C E4:1 E4:1 @G D4:2 @C C4:1 C4:1 G4:1 G4:1 @F A4:1 A4:1 @C G4:2 @F F4:1 F4:1 @C E4:1 E4:1 @G D4:1 D4:1 @C C4:2' },
    { bpm: 138, tr: 12, voice: 1, s: '@C G4:2 E4:1 G4:2 E4:1 @G D4:1 C4:1 D4:1 @C C4:3 @G D4:1 D4:1 E4:1 F4:2 D4:1 @C E4:1 E4:1 F4:1 G4:2 E4:1 @C G4:2 E4:1 G4:2 E4:1 @G F4:1 E4:1 D4:1 @C C4:3' },
];
const SONGS = {
  piano: [
    { bpm: 150, tr: 0, s: 'E5:.5 D#5:.5 E5:.5 D#5:.5 E5:.5 B4:.5 D5:.5 C5:.5 A4+A2:1 -:.5 C4:.5 E4:.5 A4:.5 B4+E2:1 -:.5 E4:.5 G#4:.5 B4:.5 C5+A2:1 -:.5 E4:.5 E5:.5 D#5:.5 E5:.5 D#5:.5 E5:.5 B4:.5 D5:.5 C5:.5 A4+A2:1 -:.5 C4:.5 E4:.5 A4:.5 B4+E2:1 -:.5 E4:.5 C5:.5 B4:.5 A4+A2:2' },
    { bpm: 126, tr: 12, s: 'E4+C2:1 E4:1 F4:1 G4:1 G4+G1:1 F4:1 E4:1 D4:1 C4+C2:1 C4:1 D4:1 E4:1 E4+G1:1.5 D4:.5 D4:2 E4+C2:1 E4:1 F4:1 G4:1 G4+G1:1 F4:1 E4:1 D4:1 C4+C2:1 C4:1 D4:1 E4:1 D4+G1:1.5 C4:.5 C4+C2:2' },
    { bpm: 126, tr: 12, voice: 1, s: 'C4+C2:1 D4:1 E4:1 C4:1 C4+C2:1 D4:1 E4:1 C4:1 E4+C2:1 F4:1 G4:2 E4+C2:1 F4:1 G4:2 G4+C2:.5 A4:.5 G4:.5 F4:.5 E4:1 C4:1 G4+C2:.5 A4:.5 G4:.5 F4:.5 E4:1 C4:1 C4+C2:1 G3:1 C4:2 C4+C2:1 G3:1 C4:2' },
  ],
  guitar: [
    { name: 'Rock-Riff', bpm: 132, r: ('E2:.5 E2:.5 G2:.5 E2:.5 A2:.5 E2:.5 G2:1 E2:.5 E2:.5 G2:.5 E2:.5 B2:.5 A2:.5 G2:1 ' + chug('C3', 4) + chug('D3', 4) + 'E3:1 D3:1 E2:2 ').repeat(2),
      s: '-:16 E5:1 G5:.5 E5:.5 D5:1 B4:1 E5:.5 G5:.5 A5:1 G5:.5 E5:.5 D5:1 G5:1 E5:1 A5:1 F#5:1 B5:1 A5:1 E5:2' },
    { name: 'Blues-Boogie', bpm: 118, r: ['A2', 'A2', 'A2', 'A2', 'D3', 'D3', 'A2', 'A2', 'E3', 'D3', 'A2', 'E3'].map(boogie).join('') + 'A2:2',
      s: '-:2 A4:.67 C5:.33 D5:1 E5:2 D5:.67 C5:.33 A4:1 -:2 C5:.67 D5:.33 E5:1 G5:1 E5:1 D5:.67 C5:.33 A4:1 -:1 D5:1 F5:.67 D5:.33 C5:1 A4:2 C5:1 D5:1 E5:3 D5:.67 C5:.33 A4:4 B4:1 D5:1 E5:2 D5:1 C5:1 A4:2 C5:.67 A4:.33 G4:1 A4:2 E5:1 E5:1 E5:2 A5:2' },
    { name: 'Freude-Rock', bpm: 138, tr: 12, r: (chug('C3') + chug('G2')).repeat(3) + chug('C3') + chug('G2', 4) + 'C3:2',
      s: 'E4:1 E4:1 F4:1 G4:1 G4:1 F4:1 E4:1 D4:1 C4:1 C4:1 D4:1 E4:1 E4:1.5 D4:.5 D4:2 E4:1 E4:1 F4:1 G4:1 G4:1 F4:1 E4:1 D4:1 C4:1 C4:1 D4:1 E4:1 D4:1.5 C4:.5 C4:2' },
  ],
};
let MU = null; const songNo = { piano: 0, guitar: 0 };
function pianoNote(out, f, t, d, v) {
  [[1, 'triangle', 1], [2, 'sine', 0.35], [3, 'sine', 0.12]].forEach(([h, ty, a]) => {
    const o = AC.createOscillator(), g = AC.createGain(); o.type = ty; o.frequency.value = f * h;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * a, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0008, t + Math.max(0.9, d + 0.9));
    o.connect(g).connect(out); o.start(t); o.stop(t + Math.max(0.9, d + 0.9) + 0.05);
  });
}
const ksCache = {};
function ksBuf(f) { // echte gezupfte Saite (Karplus-Strong): Rauschstoss läuft im Kreis und klingt aus
  const key = Math.round(f * 10); if (ksCache[key]) return ksCache[key];
  const sr = AC.sampleRate, len = Math.floor(sr * 2.2), buf = AC.createBuffer(1, len, sr), d = buf.getChannelData(0), N = Math.max(2, Math.round(sr / f)), ring = new Float32Array(N);
  let prev = 0; for (let i = 0; i < N; i++) { const w = Math.random() * 2 - 1; prev = prev * 0.25 + w * 0.75; ring[i] = prev; } // heller Anschlag wie Stahlsaite mit Plektrum
  const pick = Math.max(1, Math.round(N * 0.18)); for (let i = N - 1; i >= pick; i--) ring[i] -= ring[i - pick] * 0.6; // Zupfstelle
  const decay = Math.min(0.9992, 0.9965 + 0.0025 * Math.min(1, 220 / f)); let p = 0, peak = 0;
  for (let i = 0; i < len; i++) { const n = (p + 1) % N, v = ring[p]; d[i] = v; ring[p] = (v + ring[n]) * 0.5 * decay; p = n; if (Math.abs(v) > peak) peak = Math.abs(v); }
  const fade = Math.floor(sr * 0.05); for (let i = 0; i < len; i++) { d[i] *= 0.9 / peak; if (i > len - fade) d[i] *= (len - i) / fade; }
  return (ksCache[key] = buf);
}
function pluck(out, f, t, v) {
  const src = AC.createBufferSource(), g = AC.createGain(), body = AC.createBiquadFilter(); src.buffer = ksBuf(f);
  body.type = 'peaking'; body.frequency.value = 800; body.Q.value = 0.9; body.gain.value = 4; g.gain.value = v;
  src.connect(body).connect(g).connect(out); src.start(t);
}
const SMP = { ready: false, buf: {} };
const midi = (n) => { const m = /^([A-G])(#?)(\d)$/.exec(n); return SEMI[m[1]] + (m[2] ? 1 : 0) + (+m[3] + 1) * 12; };
function loadSnd() { // aufgenommene Gitarren-Töne entpacken
  if (SMP.started || typeof SND === 'undefined' || !AC) return; SMP.started = true; const ps = [];
  for (const inst in SND) for (const n in SND[inst]) {
    const bin = atob(SND[inst][n]), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    ps.push(new Promise((res, rej) => AC.decodeAudioData(u.buffer, res, rej)).then((b) => { (SMP.buf[inst] = SMP.buf[inst] || {})[n] = b; }));
  }
  Promise.all(ps).then(() => { SMP.ready = true; }).catch(() => {});
}
function gtr(inst, m, t, d, v, out) {
  const set = SMP.buf[inst]; if (!SMP.ready || !set) { pluck(out, 440 * Math.pow(2, (m - 69) / 12), t, v * 0.6); return; }
  let best = null; for (const n in set) if (best === null || Math.abs(n - m) < Math.abs(best - m)) best = +n;
  const src = AC.createBufferSource(), g = AC.createGain(); src.buffer = set[best]; src.playbackRate.value = Math.pow(2, (m - best) / 12);
  g.gain.setValueAtTime(v, t); g.gain.setValueAtTime(v, t + d); g.gain.linearRampToValueAtTime(0, t + d + 0.09); src.connect(g).connect(out); src.start(t); src.stop(t + d + 0.12);
}
function sing(out, f, t, d, v) { // weiche "La"-Stimme: Sägezahn durch Vokal-Filter, mit Vibrato
  const o = AC.createOscillator(), l = AC.createOscillator(), lg = AC.createGain(), g = AC.createGain(), len = Math.max(0.16, d * 0.94);
  o.type = 'sawtooth'; o.frequency.value = f; l.frequency.value = 5.6; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * 0.012, t + Math.min(0.35, len));
  l.connect(lg).connect(o.frequency);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * 0.35, t + 0.03); g.gain.linearRampToValueAtTime(v, t + 0.09); g.gain.setValueAtTime(v, t + len - 0.07); g.gain.linearRampToValueAtTime(0, t + len);
  [[950, 7, 1], [1500, 9, 0.55], [3100, 9, 0.22], [f, 2, 0.5]].forEach(([fc, q, a]) => { const b = AC.createBiquadFilter(), bg = AC.createGain(); b.type = 'bandpass'; b.frequency.value = fc; b.Q.value = q; bg.gain.value = a; o.connect(b).connect(bg).connect(g); });
  g.connect(out); o.start(t); l.start(t); o.stop(t + len + 0.02); l.stop(t + len + 0.02);
}
function frame(el, i) { el.frames.forEach((im, k) => im.classList.toggle('cur', k === i)); }
function startMusic(el, x) {
  stopMusic(); const inst = el.dataset.inst, list = SONGS[inst], song = list[songNo[inst]++ % list.length], beat = 60 / song.bpm;
  const mu = MU = { el, timers: [], out: null }; let tt = 0.25, n = 0;
  const later = (ms, fn) => mu.timers.push(setTimeout(() => { if (MU === mu) fn(); }, ms));
  if (AC) { mu.out = AC.createGain(); mu.out.gain.value = 0.9; const lim = AC.createDynamicsCompressor(); lim.threshold.value = -8; lim.ratio.value = 12; mu.out.connect(lim).connect(AC.destination);
    if (inst === 'guitar') { // Verstärker: Vorstufe, sanfte Verzerrung, Lautsprecher-Filter, kleines Echo
      const pre = AC.createGain(), sh = AC.createWaveShaper(), cab = AC.createBiquadFilter(), hp = AC.createBiquadFilter(), post = AC.createGain(), dl = AC.createDelay(0.5), fb = AC.createGain();
      const cv = new Float32Array(1024); for (let i = 0; i < 1024; i++) { const x = i / 512 - 1; cv[i] = Math.tanh(x * 2.6); } sh.curve = cv; sh.oversample = '2x';
      pre.gain.value = 1.5; cab.type = 'lowpass'; cab.frequency.value = 3400; cab.Q.value = 0.8; hp.type = 'highpass'; hp.frequency.value = 95; post.gain.value = 0.42; dl.delayTime.value = 0.19; fb.gain.value = 0.22;
      pre.connect(sh).connect(cab).connect(hp).connect(post).connect(mu.out); post.connect(dl).connect(fb).connect(dl); fb.connect(mu.out); mu.amp = pre;
    } }
  const t0 = AC ? AC.currentTime : 0;
  if (inst === 'guitar' && song.r) { // E-Gitarre: Begleitung (Powerchords) und Melodie laufen gleichzeitig
    const run = (str, fn) => { let t = 0.25; str.trim().split(/\s+/).forEach((tok) => { const [ns, ds] = tok.split(':'), d = +ds * beat; if (ns !== '-') fn(ns, t, d); t += d; }); return t; };
    let k = 0;
    const end = run(song.r, (ns, at, d) => {
      const m = /^([A-G]#?\d)([xy]?)$/.exec(ns), iv = m[2] === 'x' ? [0, 9] : m[2] === 'y' ? [0, 7] : [0, 7, 12];
      if (AC) iv.forEach((q) => gtr('dist', midi(m[1]) + q, t0 + at, d * 0.9, 0.5, mu.out));
      later(at * 1000, () => { frame(el, 1 + (k++ % 2)); if (k % 6 === 0) fx('🎵', x + (Math.random() * 120 - 60), WALL - 300, G.f, 1); });
    });
    run(song.s, (ns, at, d) => { if (AC) gtr('od', midi(ns) + (song.tr || 0), t0 + at, d, 1.1, mu.out); });
    later(end * 1000 + 400, () => frame(el, 0)); later(end * 1000 + 2000, () => startMusic(el, x));
    return;
  }
  song.s.split(' ').forEach((tok) => {
    if (tok[0] === '@') { if (AC) CH[tok.slice(1)].slice(0, 3).forEach((nn, i) => pluck(mu.amp, freq(nn), t0 + tt + i * 0.03, 0.2)); return; }
    const [ns, ds] = tok.split(':'), d = +ds * beat;
    if (ns !== '-') {
      const notes = ns.split('+'), at = tt, k = n++;
      if (AC) {
        notes.forEach((nn, i) => { const f = freq(nn, i ? 12 : song.tr); if (inst === 'piano') pianoNote(mu.out, f, t0 + at, d, i ? 0.1 : 0.2); else if (!i) pluck(mu.amp, f / 2, t0 + at, 0.55); });
        if (song.voice) sing(mu.out, freq(notes[0], song.tr), t0 + at, d, inst === 'piano' ? 0.1 : 0.05);
      }
      later(at * 1000, () => { frame(el, inst === 'guitar' ? 1 + (k % 2) : k % 3); if (CU && inst === 'piano') { cuFrame(k % 3); flashKey(note2key(notes[0], song.tr)); } if (k % 3 === 0) fx('🎵', x + (Math.random() * 120 - 60), WALL - 300, G.f, 1); });
      if (inst === 'guitar' && d > beat * 1.5) later((at + d * 0.9) * 1000, () => frame(el, 0));
    }
    tt += d;
  });
  later(tt * 1000 + 300, () => frame(el, 0));
  later(tt * 1000 + 1600, () => startMusic(el, x));
}
function stopMusic() {
  if (!MU) return; const mu = MU; MU = null; mu.timers.forEach(clearTimeout); frame(mu.el, 0);
  if (mu.out) { try { mu.out.gain.setTargetAtTime(0, AC.currentTime, 0.05); } catch (_) {} setTimeout(() => mu.out.disconnect(), 400); }
}


// ---------- Nahansicht Klavier: selber spielen ----------
const KEYS = ['C4', 'C#4', 'D4', 'D#4', 'E4', 'F4', 'F#4', 'G4', 'G#4', 'A4', 'A#4', 'B4', 'C5', 'C#5', 'D5', 'D#5', 'E5'];
const tune = (o) => o.s.split(' ').filter((t) => t[0] !== '@' && t[0] !== '-').map((t) => t.split(':')[0].split('+')[0]);
const LEARN = [['🦆', KIDS[0]], ['⭐', KIDS[1]], ['🐦', KIDS[2]], ['☀️', SONGS.piano[1]]].map(([ic, o]) => ({ ic, seq: tune(o) }));
let CU = null, Z = 1, ZT = 1, starCount = +(localStorage.getItem('tha_probe_stars') || 0);
const cu = $('div', '', stage); cu.id = 'cu';
cu.innerHTML = '<div class="cu-top"><div class="cu-art"></div><div class="cu-msg"></div></div><div class="cu-bar"></div><div class="kb"></div>';
const cuArt = cu.querySelector('.cu-art'), cuBar = cu.querySelector('.cu-bar'), kb = cu.querySelector('.kb'), cuMsg = cu.querySelector('.cu-msg'), cuFr = [], keyEl = {};
['u_piano', 'u_piano_b', 'u_piano_c'].forEach((n, i) => { const im = $('img', i ? '' : 'cur', cuArt); im.src = 'img/' + n + '.webp'; cuFr.push(im); });
let wi = 0; KEYS.forEach((n) => { const bl = n.includes('#'), k = $('div', 'key ' + (bl ? 'bk' : 'wk'), kb); k.dataset.n = n; k.style.left = (bl ? 32 + wi * 96 - 31 : 32 + wi * 96) + 'px'; if (!bl) wi++; keyEl[n] = k; });
function btn(ic, label, fn) { const b = $('div', 'cbtn', cuBar); b.innerHTML = `<span>${ic}</span><small>${label}</small>`; b.addEventListener('pointerdown', (e) => { e.stopPropagation(); cuBar.querySelectorAll('.cbtn').forEach((x) => x.classList.remove('sel')); b.classList.add('sel'); fn(); }); return b; }
const starEl = $('div', 'cstars', cu); const showStars = () => { starEl.textContent = '⭐ ' + starCount; };
btn('✕', 'Zurück', closePiano);
const bFree = btn('🎹', 'Frei', () => setMode(null));
btn('👂', 'Hören', () => { setMode(null); startMusic(CU.el, CU.x); });
LEARN.forEach((L, i) => btn(L.ic, 'Lied ' + (i + 1), () => setMode(L)));
function setMode(L) { stopMusic(); Object.values(keyEl).forEach((k) => k.classList.remove('hint')); CU.learn = L ? { seq: L.seq, i: 0 } : null; cuMsg.textContent = L ? 'Drücke die leuchtende Taste!' : 'Spiel, was du willst!'; if (L) keyEl[L.seq[0]].classList.add('hint'); }
function cuFrame(i) { cuFr.forEach((im, k) => im.classList.toggle('cur', k === i)); }
function flashKey(n) { const k = keyEl[n]; if (!k) return; k.classList.add('down'); setTimeout(() => k.classList.remove('down'), 170); }
function note2key(nn, tr) { let m = Math.round(12 * Math.log2(freq(nn, tr) / freq('C4'))); while (m > 16) m -= 12; while (m < 0) m += 12; return KEYS[m]; }
let cuN = 0;
function press(n) {
  if (!CU) return; if (MU) { stopMusic(); cuBar.querySelectorAll('.cbtn').forEach((x) => x.classList.remove('sel')); bFree.classList.add('sel'); }
  if (AC) { const o = AC.createGain(); o.gain.value = 0.9; o.connect(AC.destination); pianoNote(o, freq(n), AC.currentTime, 0.5, 0.24); setTimeout(() => o.disconnect(), 2500); }
  flashKey(n); cuFrame(++cuN % 3);
  const f = $('div', 'cfx', cu); f.textContent = '🎵'; f.style.left = (keyEl[n].offsetLeft + 20) + 'px'; setTimeout(() => f.remove(), 1000);
  const L = CU.learn; if (!L || n !== L.seq[L.i]) return;
  keyEl[n].classList.remove('hint'); L.i++;
  if (L.i < L.seq.length) { const nx = keyEl[L.seq[L.i]]; nx.classList.remove('hint'); void nx.offsetWidth; nx.classList.add('hint'); return; }
  CU.learn = null; cuMsg.textContent = 'Du kannst das Lied jetzt spielen.'; setTimeout(() => doneCalm(cu), 350);   // Lied gelernt: kein Stern, kein Jubel
  cuBar.querySelectorAll('.cbtn').forEach((x) => x.classList.remove('sel')); bFree.classList.add('sel');
}
const ptr = {};
function keyAt(e) { const t = document.elementFromPoint(e.clientX, e.clientY); return t && t.dataset && t.dataset.n ? t.dataset.n : null; }
kb.addEventListener('pointerdown', (e) => { e.stopPropagation(); const n = keyAt(e); ptr[e.pointerId] = n; if (n) press(n); });
kb.addEventListener('pointermove', (e) => { if (!(e.pointerId in ptr)) return; const n = keyAt(e); if (n && n !== ptr[e.pointerId]) { ptr[e.pointerId] = n; press(n); } });
addEventListener('pointerup', (e) => { delete ptr[e.pointerId]; }); addEventListener('pointercancel', (e) => { delete ptr[e.pointerId]; });
cu.addEventListener('pointerdown', (e) => e.stopPropagation());
function openPiano(el, x) {
  CU = { el, x, learn: null }; ZT = 2.3; world.style.transformOrigin = `${x}px ${WALL - 130 - G.f * PH}px`; showStars();
  setTimeout(() => { if (!CU) return; cu.classList.add('on'); cuBar.querySelectorAll('.cbtn').forEach((b) => b.classList.remove('sel')); bFree.classList.add('sel'); setMode(null); }, 550);
}
function closePiano() { if (!CU) return; const c = CU; stopMusic(); CU = null; cu.classList.remove('on'); ZT = 1; setTimeout(() => { if (G.use === c.el) startMusic(c.el, c.x); }, 700); }

// ---------- Eingabe ----------
let camX = 100, camY = 0, camYT = 0, camSpeed = 2.6, follow = true, down = null, drag = false;
/* Grenzen für das Bild: sonst das ganze Stockwerk, mit Zimmern (extra56.js) nur das Zimmer, in dem sie steht */
function camLim() { return (window.__camLim && window.__camLim()) || [0, maxX(G.f) - 1024]; }
function pt(e) { const r = stage.getBoundingClientRect(), s = r.width / 1024; return { x: (e.clientX - r.left) / s, y: (e.clientY - r.top) / s }; }
stage.addEventListener('pointerdown', (e) => { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (_) {} loadSnd(); } down = pt(e); down.t = e.tapThrough || e.target; down.cx = e.clientX; down.cy = e.clientY; drag = false; });
/* Runde 24 (Blindtest 3, A1): ein alter, hängen gebliebener Tipp darf nie beim nächsten Loslassen auslösen (z. B. Zurück-Knopf schliesst, alter Tipp öffnet das Regal wieder).
   Jeder neue Fingerdruck irgendwo löscht zuerst den alten; bricht der Browser eine Berührung ab, ist sie auch weg. */
addEventListener('pointerdown', () => { down = null; }, true);
addEventListener('pointercancel', () => { down = null; drag = false; });
stage.addEventListener('pointermove', (e) => {
  if (!down) return; const p = pt(e);
  if (drag || Math.abs(p.x - down.x) > 14) { drag = true; follow = false; const cl = camLim(); camX = Math.max(cl[0], Math.min(cl[1], camX - (p.x - down.x))); down.x = p.x; }
});
addEventListener('pointerup', (e) => {
  if (!down) return; const d = down; down = null; if (drag || G.busy || CU || CK || LN || XO || window.EVON) return;   // während eines Erlebnisses auf der Strasse führt nur das Erlebnis sie
  const a = window.tapAct ? window.tapAct(d.t, d.cx, d.cy) : (d.t.closest && d.t.closest('[data-act]'));   /* tapAct (extra41.js): bei grossen Bildern zählt nur der Umriss, nicht das Rechteck */
  if (a) { if (window.__ks) window.__ks.act(a.dataset.act, a); return ACT[a.dataset.act](+a.dataset.x, a); }
  const wx = d.x + camX, wy = Math.max(640, d.y);
  const r = $('div', 'ring', floors[G.f]); r.style.left = wx + 'px'; r.style.top = Math.max(650, Math.min(750, wy)) + 'px'; setTimeout(() => r.remove(), 700);
  walkTo(wx, wy);
});

// ---------- Fernseher ----------
const g = tvc.getContext('2d');
function drawTV(t) {
  g.clearRect(0, 0, 320, 180);
  if (chan === 0) { // Sonnenuntergang lebt: Vögel und Glitzern auf dem Wasser
    g.strokeStyle = 'rgba(60,20,70,.85)'; g.lineWidth = 2;
    for (let i = 0; i < 4; i++) { const x = (t * 22 + i * 95) % 380 - 30, y = 30 + i * 13 + Math.sin(t * 2 + i) * 5, f = Math.sin(t * 9 + i) * 5; g.beginPath(); g.moveTo(x - 9, y - f); g.quadraticCurveTo(x - 4, y - 4, x, y); g.quadraticCurveTo(x + 4, y - 4, x + 9, y - f); g.stroke(); }
    for (let i = 0; i < 26; i++) { const a = 0.5 + 0.5 * Math.sin(t * 5 + i * 2.1); g.fillStyle = `rgba(255,245,200,${a * 0.9})`; g.fillRect(150 + ((i * 37) % 110) + Math.sin(t + i) * 3, 132 + ((i * 13) % 38), 7, 1.6); }
  } else if (chan === 1) { // Trickfilm
    const s = g.createLinearGradient(0, 0, 0, 180); s.addColorStop(0, '#59c7ff'); s.addColorStop(1, '#ffe3f1'); g.fillStyle = s; g.fillRect(0, 0, 320, 180);
    g.fillStyle = '#ffd94a'; g.beginPath(); g.arc(262, 38, 20 + Math.sin(t * 3) * 2, 0, 7); g.fill();
    g.fillStyle = '#fff'; for (let i = 0; i < 3; i++) { const x = (t * 20 + i * 140) % 420 - 60; g.beginPath(); g.arc(x, 44 + i * 10, 15, 0, 7); g.arc(x + 20, 48 + i * 10, 19, 0, 7); g.arc(x + 42, 45 + i * 10, 14, 0, 7); g.fill(); }
    g.fillStyle = '#6fd36a'; g.beginPath(); g.ellipse(160, 190, 240, 55, 0, 0, 7); g.fill();
    const bx = (t * 55) % 400 - 40, by = 128 - Math.abs(Math.sin(t * 5)) * 46; // hüpfendes Häschen
    g.fillStyle = '#fff'; g.beginPath(); g.ellipse(bx, by, 16, 13, 0, 0, 7); g.arc(bx + 14, by - 12, 9, 0, 7); g.ellipse(bx + 12, by - 28, 3.5, 11, 0.2, 0, 7); g.ellipse(bx + 19, by - 27, 3.5, 11, 0.5, 0, 7); g.fill();
    g.fillStyle = '#ff7fb0'; g.beginPath(); g.arc(bx + 21, by - 11, 2, 0, 7); g.fill();
  } else { // Unterwasser
    const s = g.createLinearGradient(0, 0, 0, 180); s.addColorStop(0, '#35c6e8'); s.addColorStop(1, '#14508f'); g.fillStyle = s; g.fillRect(0, 0, 320, 180);
    for (let i = 0; i < 5; i++) { const x = ((t * (25 + i * 7)) + i * 80) % 400 - 40, y = 35 + i * 27 + Math.sin(t * 2 + i) * 8, c = ['#ff7fb0', '#ffd94a', '#ff9a4a', '#c79bff', '#7dffb0'][i];
      g.fillStyle = c; g.beginPath(); g.ellipse(x, y, 15, 9, 0, 0, 7); g.moveTo(x - 13, y); g.lineTo(x - 26, y - 9 - Math.sin(t * 8) * 2); g.lineTo(x - 26, y + 9 + Math.sin(t * 8) * 2); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(x + 8, y - 2, 2.6, 0, 7); g.fill(); g.fillStyle = '#123'; g.beginPath(); g.arc(x + 8.6, y - 2, 1.2, 0, 7); g.fill(); }
    g.strokeStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 8; i++) { const y = 180 - ((t * 30 + i * 40) % 200); g.beginPath(); g.arc(30 + i * 38 + Math.sin(t + i) * 4, y, 3, 0, 7); g.stroke(); }
  }
}

// ---------- Kaminfeuer: züngelnde Flammen ----------
const fireC = document.querySelector('.firec'), fg2 = fireC.getContext('2d');
function drawFire(t) {
  fg2.clearRect(0, 0, 160, 150); fg2.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 34; i++) {
    const sp2 = 0.55 + (i % 7) * 0.09, life = (t * sp2 + i * 0.137) % 1, side = Math.sin(i * 12.9898) * 43758.5453, rx = (side - Math.floor(side)) - 0.5;
    const x = 80 + rx * 86 * (1 - life * 0.75) + Math.sin(t * 5 + i) * 5 * life, y = 142 - life * (78 + (i % 5) * 9), r = 24 * (1 - life) + 4;
    const gr = fg2.createRadialGradient(x, y, 0, x, y, r), a = (1 - life) * 0.5;
    gr.addColorStop(0, `rgba(255,${Math.round(235 - life * 120)},${Math.round(150 - life * 140)},${a})`); gr.addColorStop(0.5, `rgba(255,${Math.round(130 - life * 80)},20,${a * 0.6})`); gr.addColorStop(1, 'rgba(255,40,0,0)');
    fg2.fillStyle = gr; fg2.beginPath(); fg2.ellipse(x, y, r * 0.75, r * 1.25, 0, 0, 7); fg2.fill();
  }
  fg2.globalCompositeOperation = 'source-over';
}

// ---------- Schleife ----------
let last = performance.now(), T = 0, stepAcc = 0;
function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now; T += dt;
  const dx = G.tx - G.x, dy = G.ty - G.y, d = Math.hypot(dx, dy);
  if (!G.sit && !G.use && d > 3) {
    const sp1 = G.spd || 1, st = Math.min(d, 270 * sp1 * dt); G.x += dx / d * st; G.y += dy / d * st; G.dist += st / (G.strd || sp1); stepAcc += st / (G.strd || sp1);
    if (Math.abs(dx) > 2) G.face = dx > 0 ? 1 : -1;
    pose('w' + Math.floor(G.dist / 34) % 8); if (girl.className) girl.className = '';
    if (stepAcc > 84) { stepAcc = 0; sfxStep(); }
  } else if (G.use) {
    /* Figur ist im Möbel-Bild zu sehen */
  } else if (G.sit) {
    pose('w_sit'); if (girl.className) girl.className = '';
  } else {
    pose('girl_1'); const c = discoOn && (G.f === 2 || G.f === 10) ? (window.DMOVE || 'dance') : 'idle'; if (girl.className !== c) girl.className = c;
    if (G.then) { const f = G.then; G.then = null; f(); }
  }
  if (window.__walkFix) window.__walkFix();   /* extra56.js: durch eine Türe geht man hinten an der Wand, nicht vorne durch die Luft */
  const sc = G.sit ? (G.sit.ss || 0.86) : (G.scale || 1) * (0.9 + (G.y - 640) / 110 * 0.14);
  const gy = G.sit ? (G.sit.sy !== undefined ? G.sit.sy : WALL + 34) : G.y, gx = G.sit ? (G.sit.sx !== undefined ? G.sit.sx : +G.sit.dataset.x) : G.x;   // sx, sy, ss, sf: eigener Sitzplatz (extra31.js)
  girl.style.transform = `translate(${gx}px,${gy}px)`; girl.style.zIndex = Math.round(gy);
  gin.style.scale = `${sc * (G.sit ? (G.sit.sf || 1) : shown === 'girl_1' ? 1 : G.face)} ${sc}`;
  // Hund läuft hinterher und hüpft
  if (!G.busy) {
    const hx0 = G.x - G.face * 170, hx = D.goal ? D.goal.x : (window.__dogX ? window.__dogX(hx0) : hx0), ddx = hx - D.x, ddy = (D.goal ? D.goal.y : Math.min(750, G.y + 12)) - D.y, dd = Math.hypot(ddx, ddy);
    if (dd > 60 * (G.spd || 1) || (D.mov && dd > 8)) { const sp1 = G.spd || 1, st = Math.min(dd, 250 * sp1 * dt); D.x += ddx / dd * st; D.y += ddy / dd * st; if (Math.abs(ddx) > 4) D.face = ddx > 0 ? 1 : -1; D.dist = (D.dist || 0) + st / (G.strd || sp1); D.mov = true; dogPose(Math.floor(D.dist / 24) % 8); }
    else { D.mov = false; dogPose(-1); if (D.goal && D.goal.hide) { dog.style.opacity = 0; if (D.goal.x === 5990 && dhDog.style.opacity !== '1') { dhDog.style.opacity = 1; bark(); } } }
  }
  D.hop = Math.max(0, D.hop - dt * 2.2);
  const hop = Math.abs(Math.sin(D.hop * 9)) * 30 * D.hop;
  dog.style.transform = `translate(${D.x - dw / 2}px,${D.y - 165 - hop}px) scaleX(${D.face})`; dog.style.zIndex = Math.round(D.y);
  // Kamera
  if (follow) { const cl = camLim(), cx = Math.max(cl[0], Math.min(cl[1], G.x - 512 + G.face * 90)); camX += (cx - camX) * Math.min(1, dt * 3); }
  if (window.__camTick) camX = window.__camTick(camX);   /* Zimmer mit Türen (extra56.js): Bild hält an der Wand an, die Wand wandert mit */
  camY += (camYT - camY) * Math.min(1, dt * camSpeed);
  Z += (ZT - Z) * Math.min(1, dt * 5); if (Math.abs(Z - ZT) < 0.002) Z = ZT;
  world.style.transform = `translate(${-camX}px,${camY}px) scale(${Z})`;
  fore.style.transform = `translate(${-camX * 1.35}px,${camY - G.f * 0 }px)`;
  if (G.f === 0) { drawTV(T); drawFire(T); }
  if ((saveT += dt) > 2) { saveT = 0; setFloorLabel(); save(); }
  requestAnimationFrame(loop);
}
// Vordergrund für Tiefe (bewegt sich schneller)
[[1700, 'plant'], [3300, 'vase'], [5400, 'plant'], [7300, 'vase']].forEach(([x, n]) => { const e = sp(0, n, x, n === 'plant' ? 935 : 905, n === 'plant' ? 300 : 220, { fore: true }); e.style.filter = 'blur(2.5px) brightness(.8)'; });
// ---------- Spielstand ----------
let saveT = 0;
function save() { try { localStorage.setItem('tha_save', JSON.stringify({ f: G.f, x: Math.round(G.x), y: Math.round(G.y) })); } catch (_) {} }
try {
  const s = JSON.parse(localStorage.getItem('tha_save') || 'null');
  if (s && s.f >= 0 && s.f < NF) { G.f = D.f = s.f; G.x = G.tx = Math.max(60, Math.min(maxX(s.f) - 60, s.x)); G.y = G.ty = Math.max(640, Math.min(750, s.y)); D.x = G.x - 170; floors[s.f].appendChild(girl); floors[s.f].appendChild(dog); camY = camYT = s.f * PH; camX = Math.max(0, Math.min(maxX(s.f) - 1024, G.x - 512)); }
} catch (_) {}
setFloorLabel();
requestAnimationFrame(loop);
window.__g = { smp: () => SMP.ready, lift: (f) => liftPick && liftPick(f), cu: () => CU, press, mu: () => MU, ac: () => AC, G, D, cam: () => [camX, camY], setCam: (f) => { camYT = camY = f * PH; } };
