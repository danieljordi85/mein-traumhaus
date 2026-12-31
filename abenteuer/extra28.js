'use strict';
// ---------- Lebendige Stadt: die lange Strasse vom Haus bis zur Schule (Stockwerk 11) ----------
// Blick leicht von oben: hinten Häuser, hinteres Trottoir (sie ist kleiner), Strasse mit Autos in zwei Spuren, vorderes Trottoir (sie ist gross).
// Vier Abschnitte: Wohnstrasse (Zuhause, Freunde, Fussgängerstreifen ohne Ampel), Marktplatz (Laden, Coiffeur, Bäckerei, Post, Tierarzt,
// Bibliothek, Ampel mit gelbem Knopf, Bushaltestelle), Parkstrasse (Park-Tor; dann hört das hintere Trottoir auf, dort wächst eine Hecke),
// Schulstrasse (Polizei, Feuerwehr, Fussgängerstreifen mit Insel, Schule).
// Über die Strasse kommt sie nur an einem Übergang: ohne Ampel wartet und schaut sie, bis die Autos stehen; mit Ampel drückt das Kind den Knopf;
// bei der Insel geht sie in zwei Hälften. Der Hund kommt an der Leine mit. Die Haustüre im Haus führt hierher (extra19.js ACT.town -> stEnter).
if (typeof MAN !== 'undefined' && MAN.st_home && MAN.tn_h_shop && MAN.tn_car1d && floors[11]) {
  const F = 11, FL = floors[F], WORLD = maxX(F);
  const BY0 = 424, BY1 = 442, FY0 = 612, FY1 = 750, MIDY = 527, KF = FY0 + 10, ISY = 532;   // hinteres Trottoir, vorderes Trottoir, Strassenmitte, Insel
  const HOMEX = 620, HB = 404, BOARDX = 250;
  const BSEG = [[60, 7515], [9015, WORLD - 60]];                   // hier gibt es hinten ein Trottoir (dazwischen: Hecke)
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const SC = (y) => (y >= FY0 ? 0.9 + (y - 640) / 110 * 0.14 : Math.max(0.5, 0.52 + (y - 433) / 179 * 0.344));   // Grösse je nach Tiefe
  const nm = (n) => (WINTER && MAN[n + '_w'] ? n + '_w' : n);
  const add = (n, x, y, h, o) => sp(F, nm(n), x, y, h, o);
  const season = (n) => !(WINTER && MAN[n + '_w'] && MAN[n + '_w'].fb);   // Bäume mit Laub, Blumen und Brunnen gibt es im Winter erst mit den Winter-Bildern
  const bell = (f, v = 0.035, d = 0.55, when = 0) => { if (!AC) return; if (sfxBell(f, v, d, when)) return; try { const t = AC.currentTime + when, o = AC.createOscillator(), g = AC.createGain(); o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.025); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d + 0.02); } catch (_) {} };
  if (WINTER) FL.querySelectorAll('.panel img').forEach((im) => { const n = (im.getAttribute('src').match(/img\/(.*)\.jpg/) || [])[1]; im.src = 'img/' + (n && MAN[n + '_w'] ? n + '_w' : 'st_bg_w') + '.jpg'; });

  // ----- Häuser: [Bild, Mitte, Höhe, was die Türe tut]
  const DOOR = {};                                                 // Ort -> x der Türe
  const HOUSES = [
    ['st_home', HOMEX, 470, 'sthome', 'home'], ['st_nb1', 1330, 425, 'stbell'], ['st_nb2', 2150, 425, 'stbell'], ['st_nb3', 2850, 425, 'stbell'],
    ['tn_h_shop', 3620, 440, 'stin', 'shop'], ['tn_h_salon', 4290, 430, 'stin', 'hair'], ['tn_h_bakery', 5320, 430, 'stshut', 'bakery'],
    ['tn_h_post', 6000, 430, 'stshut', 'post'], ['tn_h_vet', 6470, 430, 'stshut', 'vet'], ['tn_h_library', 6920, 440, 'stshut', 'library'],
    ['tn_h_police', 9216, 430, 'stshut', 'police'], ['tn_h_fire', 10160, 430, 'stshut', 'fire'], ['tn_h_nb5', 10700, 425, 'stbell'],
    ['tn_h_school', 11400, 470, 'stin', 'school'], ['tn_h_nb4', 12150, 440, 'stbell'],
  ];
  const DOORS = [];                                                // alle Türen (für die Leute, die von Haus zu Haus gehen)
  HOUSES.forEach(([n, x, hh, act, key]) => {
    const h = add(n, x, HB, hh, { z: 400 }), d = MAN[n].door, t = $('div', 'st-door', h), w = parseFloat(h.style.width), dx = Math.round(x - w / 2 + w * (d[0] + d[2]) / 2);
    t.style.cssText = `left:${d[0] * 100}%;top:${d[1] * 100}%;width:${(d[2] - d[0]) * 100}%;height:${(d[3] - d[1]) * 100}%`; t.dataset.act = act; t.dataset.x = dx; t.dataset.h = Math.round((d[3] - d[1]) * hh); if (key) { t.dataset.k = key; DOOR[key] = dx; }
    if (act === 'stshut') { const s = $('div', 'st-soon', t); s.textContent = '🚧'; }
    DOORS.push(dx);
  });
  // Kirche hinten am Marktplatz (weit weg, darum klein)
  if (MAN.tn_h_church) add('tn_h_church', 5000, 356, 330, { z: 300 });
  // Die Uhren an Schule und Kirche zeigen die echte Zeit (die Bilder haben ein Zifferblatt ohne Zeiger)
  const CLK = [];
  ['tn_h_school', 'tn_h_church'].forEach((n) => (SPR[nm(n)] || []).forEach((h) => { const c = MAN[n].clock; if (!c) return; const w = parseFloat(h.style.width), r = c[2] * w, k = $('div', 'st-clock', h);
    k.style.cssText = `left:${c[0] * w}px;top:${c[1] * parseFloat(h.style.height)}px;--r:${r.toFixed(1)}px`; k.innerHTML = '<i class="h"></i><i class="m"></i><b></b>'; CLK.push(k); }));
  const clock = () => { const d = new Date(), m = d.getMinutes(), hh = d.getHours() % 12 + m / 60; CLK.forEach((k) => { k.children[0].style.rotate = hh * 30 + 'deg'; k.children[1].style.rotate = m * 6 + 'deg'; }); };
  clock(); setInterval(clock, 20000);
  // Dinge am Strassenrand
  add('st_box', 960, 410, 96, { z: 408 }); add('st_tree1', 1050, 412, 335, { z: 409 }); add('st_lamp', 1540, 410, 250, { z: 408 });
  add('st_tree2', 2590, 412, 265, { z: 409 }); add('st_tree1', 3140, 412, 335, { z: 409 });
  add('st_bench', 2470, 412, 84, { z: 409 });
  const cat = add('st_cat', 2470, 377, 62, { act: 'stcat', z: 410 });
  [1120, 2700, 4350, 5950, 7500, 9100, 10540, 12250].forEach((x) => add('st_lamp', x, FY0 + 2, 430, { z: FY0 + 2 }));   // 10540 statt 10650: die Laterne stand genau vor ihr, wenn sie bei Haus 13 klingelt
  [[4000, 250], [7180, 250], [9480, 250], [11972, 250]].forEach(([x, hh]) => add('st_lamp', x, 410, hh, { z: 408 }));   /* die Laterne bei 5640 ist weg und die bei 11880 steht jetzt bei 11972: beide standen genau vor dem Schild der Bushaltestelle */
  const tree = (n, x, hh) => { if (MAN[n] && (n === 'tn_fir' || season(n))) add(n, x, 412, hh, { z: 409 }); };
  tree('tn_beech', 4025, 330); tree('tn_birch', 5590, 300); tree('tn_chestnut', 7225, 340); tree('tn_fir', 9500, 320); tree('tn_apple', 10465, 240); tree('tn_oak', 12480, 350); tree('tn_fir', 7440, 300);
  if (MAN.tn_fountain && season('tn_fountain')) add('tn_fountain', 4780, 392, 150, { z: 395 });
  if (MAN.tn_cafe && season('tn_cafe')) { add('tn_cafe', 4590, 400, 150, { z: 396 }); add('tn_cafe', 5720, 398, 140, { z: 396, flip: 1 }); }
  if (MAN.tn_tub && season('tn_tub')) [3980, 5560, 7560].forEach((x) => add('tn_tub', x, 414, 62, { z: 410 }));
  if (MAN.tn_bin) [4540, 6230, 9470, 11790].forEach((x) => add('tn_bin', x, 412, 70, { z: 409 }));
  if (MAN.tn_bikestand) add('tn_bikestand', 6245, 414, 74, { z: 410 });
  if (MAN.tn_bollard) [7500, 7530].forEach((x) => add('tn_bollard', x, 444, 34, { z: 444 }));
  if (MAN.tn_sign) [[9330, 1], [10060, -1]].forEach(([x, d]) => add('tn_sign', x, FY0 + 2, 250, { z: FY0 + 2, flip: d < 0 }));   // Achtung Kinder: vor dem Übergang bei der Schule
  // Park: das Tor steht im Zaun (der Park selbst kommt später), danach wächst die Hecke bis an die Strasse
  const PGX = 7330;
  if (MAN.tn_pgate) { const g = add('tn_pgate', PGX, 410, 236, { z: 401 }), t = $('div', 'st-door', g); t.style.cssText = 'left:22%;top:38%;width:56%;height:62%'; t.dataset.act = 'stshut'; t.dataset.x = PGX; t.dataset.k = 'park'; const s = $('div', 'st-soon', t); s.textContent = '🚧'; DOOR.park = PGX; }
  { const hd = $('div', 'st-hedge', FL); hd.style.cssText = `left:7550px;top:391px;width:${9000 - 7550}px;background-image:url(img/${nm('tn_hedge')}.webp)`; }
  // Stadtplan-Tafeln (zeigen die Karte, die es schon gibt): beim Haus, bei der Schule und im Bushäuschen
  const BOARDS = [BOARDX, 11870];
  BOARDS.forEach((bx) => { const board = $('div', 'st-board', FL); board.style.cssText = `left:${bx}px;top:410px;z-index:409`;
    board.innerHTML = `<div class="legs"></div><div class="roof"></div><div class="face" data-act="stmap" data-x="${bx}"><img src="img/map${WINTER ? '_w' : ''}.jpg"></div>`; });
  const BUSX = 5660;
  if (MAN.tn_shelter) { const sh = add('tn_shelter', BUSX, 408, 218, { z: 401 }), f = $('div', 'st-shmap', sh); f.dataset.act = 'stmap'; f.dataset.x = BUSX; f.innerHTML = `<img src="img/map${WINTER ? '_w' : ''}.jpg">`; BOARDS.push(BUSX); }

  // ----- Übergänge: z = Fussgängerstreifen ohne Ampel, l = mit Ampel, i = mit Insel
  const XS = [{ k: 'z', x0: 1660, x1: 1900 }, { k: 'l', x0: 4660, x1: 4900 }, { k: 'i', x0: 9560, x1: 9800 }, { k: 'z', x0: 7150, x1: 7390 }, { k: 'z', x0: 11280, x1: 11520 }, { k: 'z', x0: 9120, x1: 9360 }];   /* der sechste liegt am anderen Ende der Hecke vor der Polizei (Runde 17: sonst führt ein Tipp nach Westen zuerst 600 px nach Osten zur Insel) */   // der vierte liegt vor dem Parktor (dort endet das hintere Trottoir, ohne ihn wäre es eine Sackgasse), der fünfte direkt vor der Schule (Reihenfolge der ersten drei nicht ändern)
  const zx0 = (c, dir) => (dir > 0 ? c.x0 + 136 : c.x1 - 136);       // ihr Platz am Rand: der Hund hat hinter ihr noch Platz auf dem Streifen
  const segOf = (x) => { let b = 0, bd = 1e9; BSEG.forEach(([a, e], i) => { const d = x < a ? a - x : x > e ? x - e : 0; if (d < bd) { bd = d; b = i; } }); return b; };
  const intoSeg = (x) => { const [a, e] = BSEG[segOf(x)]; return clamp(x, a, e); };
  // liegt eine Ampel (fast) am Weg, nimmt sie die Ampel
  const bestX = (from, to, seg) => { let b = null, bd = 1e9; XS.forEach((c) => { if (segOf(c.mid) !== seg) return; const d = Math.abs(from - c.mid) + Math.abs(to - c.mid) - (c.L ? 300 : 0); if (d < bd) { bd = d; b = c; } }); return b; };
  const nearX = (x, k) => { let b = null, bd = 1e9; XS.forEach((c) => { if (k && c.k !== k) return; const d = Math.abs(x - c.mid); if (d < bd) { bd = d; b = c; } }); return b; };
  const MAN_R = '<svg viewBox="0 0 30 32"><circle cx="15" cy="5" r="4"/><rect x="10" y="10" width="10" height="12" rx="3"/><rect x="10.5" y="20" width="4" height="11" rx="2"/><rect x="15.5" y="20" width="4" height="11" rx="2"/></svg>';
  const MAN_G = '<svg viewBox="0 0 30 32"><circle cx="17" cy="5" r="4"/><path d="M13 10h7l5 7-2 2-4-4v5l4 9-3 2-5-9-3 9-4-1 3-11v-5l-3 4-3-2z"/></svg>';
  const mkPole = (c, x, y, k, side) => {
    const p = $('div', 'st-pole cg pr', FL); p.style.cssText = `left:${x}px;top:${y}px;scale:${k};z-index:${Math.round(y)}`;
    p.dataset.act = 'stbtn'; p.dataset.x = x;
    p.innerHTML = `<div class="hit"></div><div class="foot"></div><div class="post"></div><div class="pedl"><div class="st-man">${MAN_R}</div><div class="st-man">${MAN_G}</div></div><div class="btn" data-act="stbtn" data-x="${x}" data-side="${side}"></div>`;
    return { el: p, x, y, k };
  };
  XS.forEach((c) => {
    c.mid = (c.x0 + c.x1) / 2; c.want = false; c.hint = false;
    const zeb = $('div', 'st-zebra', FL); zeb.style.cssText = `left:${c.x0}px;top:452px;width:${c.x1 - c.x0}px;height:137px`;   // in der Schweiz gelb
    [[c.x0 - 30, 522, 68], [c.x1 + 23, 450, 68]].forEach(([x, y, h]) => { const s = $('div', 'st-stop', FL); s.style.cssText = `left:${x}px;top:${y}px;height:${h}px`; });
    if (c.k === 'l') {   // Ampel: zwei Masten (vorne links vom Streifen, hinten rechts davon), jeder mit Fussgänger-Ampel und gelbem Knopf
      c.PF = mkPole(c, c.x0 - 34, FY0 + 3, 0.86, 'f'); c.PB = mkPole(c, c.x1 + 34, 445, 0.53, 'b');
      c.L = { car: 'g', ped: 'r', ph: 0, t: 9, req: false };       // ph: 0 Autos fahren, 1 gedrückt, 2 gelb, 3 alle rot, 4 Fussgänger grün, 5 grün blinkt, 6 alle rot, 7 rot und gelb
    }
    if (c.k === 'i') [[c.x0 - 168, 150], [c.x1 + 18, 150]].forEach(([x, w], i) => {   // Insel in der Strassenmitte, links und rechts vom Streifen
      const e = $('div', 'st-isl', FL); e.style.cssText = `left:${x}px;top:516px;width:${w}px`; e.innerHTML = '<i></i>'; e.firstChild.style.left = (i ? 26 : w - 44) + 'px';
    });
  });
  const paint = (c) => [c.PF, c.PB].forEach((p) => { const L = c.L; p.el.className = 'st-pole c' + L.car + ' p' + L.ped + (L.ph >= 1 && L.ph <= 3 ? ' wait' : '') + (c.hint ? ' hint' : ''); });
  const request = (c) => { const L = c.L; if (L.ph === 0) { L.ph = 1; L.t = 0; paint(c); } else if (L.ph >= 5) L.req = true; };
  const zebraFree = (c) => !CARS.some((v) => v.x < c.x1 + 14 && v.x + v.w > c.x0 - 14);
  // Ohne Ampel ("Rad steht, Kind geht", Daniels Regel vom 10.12.2026, sicherheitsrelevant): frei ist es erst, wenn kein Auto auf dem Streifen ist und
  // JEDES Auto, das noch auf den Streifen zu kommt und im Bild ist (oder näher als 900 px), steht. Autos weiter weg halten ausserhalb vom Bild an (HOLD in carStep).
  const HOLD = 700;                                                // so weit vor dem Streifen warten Autos, die noch nicht im Bild sind
  const clear = (c) => !CARS.some((v) => {
    const ln = LANES[v.li], front = ln.dir > 0 ? v.x + v.w : v.x, rear = ln.dir > 0 ? v.x : v.x + v.w, dS = ((ln.dir > 0 ? c.x0 - 26 : c.x1 + 26) - front) * ln.dir;
    if (((ln.dir > 0 ? c.x1 + 14 : c.x0 - 14) - rear) * ln.dir < 0) return false;   // schon ganz vorbei
    if (dS < -6) return true;                                       // steht oder rollt auf dem Streifen
    if (dS > 900 && !(v.x + v.w > camX - 40 && v.x < camX + 1064)) return false;   // weit weg und nicht im Bild
    return v.v > 2;                                                 // es kommt noch: sie wartet, bis es steht
  });
  function lightStep(c, dt) {
    const L = c.L; L.t += dt; const p = L.ph, go = (n, car, ped) => { L.ph = n; L.t = 0; if (car) L.car = car; if (ped) L.ped = ped; paint(c); };
    if (p === 0 && L.req && L.t > 3) { L.req = false; go(1); }
    else if (p === 1 && L.t > 0.9) go(2, 'y');
    else if (p === 2 && L.t > 1.4) go(3, 'r');
    else if (p === 3 && L.t > 1.0 && zebraFree(c)) { go(4, 'r', 'g'); if (Math.abs(G.x - c.mid) < 900) { bell(523, 0.03, 0.5); bell(659, 0.03, 0.6, 0.14); } }
    else if (p === 4 && L.t > 8) go(5, 'r', 'b');
    else if (p === 5 && L.t > 2.6 && !CR && !DR && !KR && !PC) go(6, 'r', 'r');
    else if (p === 6 && L.t > 1.6 && !CR && !DR && !KR) go(7, 'ry');
    else if (p === 7 && L.t > 0.9) go(0, 'g');
  }

  // ----- Fahrzeuge mit Fahrerin oder Fahrer: vordere Spur fährt nach rechts, hintere Spur nach links (Rechtsverkehr). Die Räder drehen sich.
  const LANES = [{ y: 582, dir: 1, v: 250, k: 0.80, last: null, gap: 0 }, { y: 505, dir: -1, v: 225, k: 0.655, last: null, gap: 0 }];
  const KIND = [
    { n: 'tn_car1d', w: 372, p: 5 }, { n: 'tn_car3', w: 372, p: 5 }, { n: 'tn_car4', w: 372, p: 5 }, { n: 'tn_car2d', w: 404, p: 3 }, { n: 'tn_car5', w: 404, p: 3 },
    { n: 'tn_truck', w: 470, p: 1.2, v: 0.85 }, { n: 'tn_trike', w: 250, p: 1.6, v: 0.8 }, { n: 'tn_bus', w: 900, p: 2.2, v: 0.9, bus: 1 },
    { n: 'tn_car_pol', w: 392, p: 0.5 }, { n: 'tn_car_amb', w: 420, p: 0.3 }, { n: 'tn_car_fire', w: 480, p: 0.3 },
    { n: 'tn_bike', w: 205, p: WINTER ? 0 : 1.3, v: 0.62, fr: 2 },   // Velo nur im Sommer
  ].filter((k) => MAN[k.n] || MAN[k.n + '_0']);
  const KSUM = KIND.reduce((a, k) => a + k.p, 0);
  const pick = () => { let r = Math.random() * KSUM; for (const k of KIND) { r -= k.p; if (r <= 0) return k; } return KIND[0]; };
  const CARS = [];
  const EZ = [];                                                    // Erlebnisse: Stellen, vor denen die Autos halten ({x0, x1, li})
  function spawn(li, x, kdF) {
    const ln = LANES[li]; let kd = kdF || pick();
    const sx = x === undefined ? (ln.dir > 0 ? -400 : WORLD + 30) : x, near = CARS.filter((c) => Math.abs(c.x - sx) < (c.li === li ? 4400 : 1800)).map((c) => c.kd);   /* nie das gleiche Fahrzeug in Sichtweite (vorher nur mit dem zuletzt erzeugten verglichen: zwei gleiche Lieferwagen hintereinander) */
    for (let t = 0; t < 8 && !kdF && near.includes(kd); t++) kd = pick();
    if (kd.bus && CARS.some((c) => c.kd.bus && c.li === li)) kd = KIND[0];   // nur ein Bus je Richtung
    const m = MAN[kd.n] || MAN[kd.n + '_0'], w = kd.w * ln.k, h = w * m.h / m.w;
    const el = $('div', 'st-car', FL); el.style.width = w + 'px'; el.style.height = h + 'px'; el.style.zIndex = ln.y;
    const fl = $('div', 'fl', el); if (ln.dir < 0) fl.style.transform = 'scaleX(-1)';
    const c = { el, li, kd, w, h, x: 0, v: ln.v, vm: ln.v * (kd.v || 1) * (0.88 + Math.random() * 0.24), ph: Math.random() * 6, wh: [], rot: 0, vis: true, hold: 0, done: false, ims: [] };
    if (kd.fr) for (let i = 0; i < kd.fr; i++) { const im = $('img', '', fl); im.src = 'img/' + kd.n + '_' + i + '.webp'; if (i) im.style.display = 'none'; im.style.position = 'absolute'; c.ims.push(im); }
    else {
      const im = $('img', '', fl); im.src = 'img/' + kd.n + '.webp';
      (m.wh || []).forEach(([cx, cy, r]) => {                        // Felge: ein runder Ausschnitt aus demselben Bild, der sich dreht
        const rr = r * w * 0.62, l = cx * w - rr, t = cy * h - rr, d = $('div', 'whl', fl);
        d.style.cssText = `left:${l}px;top:${t}px;width:${rr * 2}px;height:${rr * 2}px;background-image:url(img/${kd.n}.webp);background-size:${w}px ${h}px;background-position:${-l}px ${-t}px`;
        c.wh.push(d); c.R = r * w;
      });
    }
    c.x = x === undefined ? (ln.dir > 0 ? -w - 30 : WORLD + 30) : x;
    CARS.push(c); if (!kdF) { ln.last = c; ln.gap = 1500 + Math.random() * 2600; /* ruhiger Verkehr (Daniel 10.12.: vorher 760 + 0..1500 war zu viel) */ } return c;
  }
  for (let x = 300; x < WORLD - 400; x += 2300 + Math.random() * 1800) spawn(0, x);
  for (let x = 1500; x < WORLD - 400; x += 2300 + Math.random() * 1800) spawn(1, x);
  const ACC = 380;
  function carStep(dt) {
    const onRoad = G.f === F && G.y > 449 && G.y < 606, v0 = camX - 420, v1 = camX + 1024 + 420;
    LANES.forEach((ln, li) => {
      const cs = CARS.filter((c) => c.li === li).sort((a, b) => (b.x - a.x) * ln.dir);   // vorderstes zuerst
      cs.forEach((c, i) => {
        const front = ln.dir > 0 ? c.x + c.w : c.x; let dist = 1e9;
        if (i > 0) { const a = cs[i - 1]; dist = Math.min(dist, ((ln.dir > 0 ? a.x : a.x + a.w) - front) * ln.dir - 46); }
        const brake = c.v * c.v / (2 * ACC) * 0.85;
        for (const x of XS) {
          const dS = ((ln.dir > 0 ? x.x0 - 26 : x.x1 + 26) - front) * ln.dir; if (dS <= -6 || dS > 1200) { if (c.hl === x) c.hl = null; continue; }
          // hält an, wenn es noch bremsen kann; wer einmal bremst, bleibt dabei (c.yl), bis die Ampel grün oder der Streifen frei ist
          const stop = x.L ? x.L.car !== 'g' : x.want;
          // Streifen ohne Ampel: wartet oder geht sie dort, bleiben Autos, die noch weit weg sind, ausserhalb vom Bild stehen (kein Auto rollt ins Bild, während sie geht)
          if (stop && !x.L && (c.hl === x || (dS > HOLD && (c.v < 40 || dS - HOLD > brake)))) { dist = Math.min(dist, Math.max(0, dS - HOLD)); c.hl = x; continue; }
          if (c.hl === x) c.hl = null;
          if (dS > 900) continue;
          if (stop && (c.yl === x || c.v < 40 || dS > brake || (x.L && x.L.car !== 'y'))) { dist = Math.min(dist, dS); c.yl = x; } else if (c.yl === x) c.yl = null;
        }
        if (c.evStop != null) { const dS = (c.evStop - front) * ln.dir; if (dS > -6) dist = Math.min(dist, Math.max(0, dS)); }   // Auto aus einem Erlebnis hält an seiner Stelle
        for (const z of EZ) { if ((z.li != null && z.li !== li) || c.noEZ) continue; const dS = ((ln.dir > 0 ? z.x0 : z.x1) - front) * ln.dir; if (dS > -6 && dS < 900) dist = Math.min(dist, Math.max(0, dS)); }
        if (c.kd.bus && li === 1 && !c.done) {                         // der Bus hält an der Haltestelle
          const dS = ((BUSX - c.w * 0.45) - front) * ln.dir;
          if (dS > -6 && dS < 900) { dist = Math.min(dist, dS); if (c.v < 2 && dS < 4) { c.hold += dt; if (c.hold > 4.5) c.done = true; } }
        }
        if (onRoad) { const dG = (G.x - front) * ln.dir - 80; if (dG > -120 && dG < 600) dist = Math.min(dist, Math.max(0, dG)); }   // nie auf sie zufahren
        if (DR) { const dG = (D.x - front) * ln.dir - 80; if (dG > -120 && dG < 600) dist = Math.min(dist, Math.max(0, dG)); }      // und nie auf den Hund
        if (KR) { const dG = (ST.KID.x - front) * ln.dir - 80; if (dG > -120 && dG < 600) dist = Math.min(dist, Math.max(0, dG)); }   // und nie auf das Kind, das mitkommt (extra39.js)
        const want = dist <= 1 ? 0 : Math.min(c.vm, Math.sqrt(2 * ACC * dist));
        c.v += clamp(want - c.v, -ACC * 1.7 * dt, ACC * 0.55 * dt); if (dist <= 1) c.v = 0;
        const st = c.v * dt; c.x += ln.dir * st; c.ph += dt * (4 + c.v / 40);
        const vis = c.x + c.w > v0 && c.x < v1;
        if (vis !== c.vis) { c.vis = vis; c.el.style.display = vis ? '' : 'none'; }
        if (!vis) return;
        c.el.style.transform = `translate(${c.x.toFixed(1)}px,${(ln.y - c.h + (c.v > 8 ? Math.sin(c.ph) * 0.9 : 0)).toFixed(1)}px)`;
        if (c.wh.length && st > 0.01) { c.rot += st / c.R; const r = `rotate(${c.rot.toFixed(3)}rad)`; c.wh.forEach((d) => { d.style.transform = r; }); }
        if (c.ims.length && st > 0.01) { c.rot += st; const k = Math.floor(c.rot / 34) % c.ims.length; if (k !== c.fk) { c.fk = k; c.ims.forEach((im, j) => { im.style.display = j === k ? 'block' : 'none'; }); } }
      });
      const l = ln.last; if (!l || (ln.dir > 0 ? l.x > ln.gap : l.x + l.w < WORLD - ln.gap)) spawn(li);
    });
    for (let i = CARS.length - 1; i >= 0; i--) { const c = CARS[i]; if (c.x > WORLD + 60 || c.x + c.w < -60) { c.el.remove(); CARS.splice(i, 1); } }
  }

  // ----- Leute auf den Trottoirs: vorne gehen sie die Strasse entlang, hinten von Türe zu Türe. Antippen: sie winken.
  const PK = (WINTER ? [['tn_p6w', 1], ['tn_p7w', 0.96], ['tn_p8w', 0.72], ['tn_p9w', 0.95]] : [['tn_p1', 1], ['tn_p2', 0.92], ['tn_p3', 0.8], ['tn_p4', 0.97, 1.9], ['tn_p5', 0.95], ['tn_scoot', 0.8, 2.3, 2]]).filter((k) => MAN[k[0] + '_0']);
  const PPL = [];
  function mkP(back) {
    const el = $('div', 'st-ppl', FL), p = { el, back, ims: [], x: 0, y: 0, dir: 1, v: 0, dist: 0, fk: -1, hi: 0, wait: 0, st: 'walk', to: 0, op: 1 };
    el.addEventListener('pointerdown', (e) => {
      /* Passanten stehlen keine Tipps (Runde 23, seit sie wieder sichtbar sind): liegt hinter der Person etwas Antippbares (Haus, Türe, Baum) oder trifft der Tipp nur die Luft neben ihr, geht er dorthin weiter. */
      try {
        const cx = e.clientX, cy = e.clientY, im = p.ims[p.fk] || p.ims[0], T = window.__tap;
        const b = document.elementsFromPoint(cx, cy).find((x) => !el.contains(x) && x !== stage && stage.contains(x)), a = b && b.closest ? b.closest('[data-act]') : null;
        if (a && (!T || T.solid(a, cx, cy))) { e.tapThrough = b; return; }
        if (T && im && T.inImg(im, cx, cy) === false) { e.tapThrough = b || stage; return; }
      } catch (_) {}
      e.stopPropagation(); if (p.hi > 0 || p.st !== 'walk') return; p.hi = 1.5; fx('👋', p.x, p.y - p.hh - 26, F, 1); bell(587, 0.03, 0.4); bell(740, 0.03, 0.45, 0.16); });
    PPL.push(p); return p;
  }
  function dress(p, kind) {
    const pool = PK.filter((k) => !(p.back && k[3]));               // das Trottinett fährt nur vorne
    const k = kind || pool[Math.floor(Math.random() * pool.length)]; p.k = k; p.el.innerHTML = ''; p.ims = []; p.fk = -1;
    const n = k[3] || 4, s = SC(p.y); p.hh = 362 * k[1] * s; const sc = p.hh / 430; p.stride = (k[3] ? 60 : 30) * s;   /* Erwachsene sind etwas grösser als sie. (Der Schritt stand vorher hinter dem Kommentar: die Leute glitten ohne Beinbewegung.) */
    for (let i = 0; i < n; i++) { const m = MAN[k[0] + '_' + i], im = $('img', '', p.el); im.src = 'img/' + k[0] + '_' + i + '.webp'; im.style.cssText = `width:${m.w * sc}px;height:${m.h * sc}px;left:${-m.ax * m.w * sc}px;bottom:0;display:${i ? 'none' : 'block'}`; p.ims.push(im); }
    p.v = 108 * (k[2] || 1) * (0.85 + Math.random() * 0.3) * (p.back ? 0.62 : 1); p.el.style.zIndex = Math.round(p.y);
  }
  const doorsIn = (seg) => DOORS.filter((x) => segOf(x) === seg && x >= BSEG[seg][0] && x <= BSEG[seg][1]);
  function route(p, from) {                                         // hinten: aus einer Türe heraus und zu einer anderen
    const seg = from === undefined ? (Math.random() < 0.68 ? 0 : 1) : segOf(from), ds = doorsIn(seg), a = from === undefined ? ds[Math.floor(Math.random() * ds.length)] : from;
    const near = ds.filter((x) => x !== a && Math.abs(x - a) < 2400), b = near[Math.floor(Math.random() * near.length)] || ds[0];
    p.x = a; p.to = b; p.dir = b > a ? 1 : -1;
  }
  if (PK.length) {
    for (let i = 0; i < 8; i++) { const p = mkP(false); p.y = [640, 668, 700, 732][i % 4] + Math.random() * 8; p.x = (i + 0.3 + Math.random() * 0.5) * WORLD / 8; p.dir = Math.random() < 0.5 ? 1 : -1; dress(p); }
    for (let i = 0; i < 5; i++) { const p = mkP(true); p.y = 431 + (i % 3) * 4; route(p); p.x += (p.to - p.x) * Math.random() * 0.7; dress(p); }
  }
  function pplStep(dt) {
    const v0 = camX - 300, v1 = camX + 1024 + 300;
    PPL.forEach((p) => {
      if (p.st === 'gone') { p.wait -= dt; if (p.wait <= 0) { route(p, Math.random() < 0.5 ? p.to : undefined); dress(p); p.st = 'out'; p.op = 0; } return; }
      if (p.st === 'out') { p.op = Math.min(1, p.op + dt * 2.6); if (p.op >= 1) p.st = 'walk'; }
      else if (p.st === 'in') { p.op = Math.max(0, p.op - dt * 2.6); if (p.op <= 0) { p.st = 'gone'; p.wait = 2 + Math.random() * 7; p.el.style.display = 'none'; p.vis = false; return; } }
      else if (p.hi > 0) p.hi -= dt;
      else {
        const st = p.v * dt; p.x += p.dir * st; p.dist += st;
        if (p.back) { if ((p.to - p.x) * p.dir <= 0) { p.x = p.to; p.st = 'in'; } }
        else if (p.x > WORLD + 90) { p.x = -90; dress(p); } else if (p.x < -90) { p.x = WORLD + 90; dress(p); }
      }
      const vis = p.x > v0 && p.x < v1;
      if (vis !== p.vis) { p.vis = vis; p.el.style.display = vis ? '' : 'none'; }
      if (!vis) return;
      const k = p.hi > 0 ? 1 % p.ims.length : Math.floor(p.dist / p.stride) % p.ims.length;
      if (k !== p.fk) { p.fk = k; p.ims.forEach((im, j) => { im.style.display = j === k ? 'block' : 'none'; }); }
      p.el.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) scaleX(${p.dir})`; p.el.style.opacity = p.op;
    });
  }

  // ----- Laufen: zwei Trottoirs, hinüber nur am Streifen
  let tapPt = null, W = null, CR = false, wT = 0, DR = false, KR = false, hT = 0, PC = null, CT = null, hPose = 0, KT = null, IS = null, ENT = 1, ENTB = false;   // W wartet bei Rot, PC stellt sich mit dem Hund bereit, CR quert (CT = wohin)
  const inRoad = (y) => y > 448 && y < 607;
  // ----- Blick von vorne und von hinten: über die Strasse geht sie gerade, auf uns zu (cf0..3) oder von uns weg (cb0..3), der Hund ebenso (dcf / dcb).
  // Am vorderen Rand wartet sie mit dem Rücken zu uns und schaut zur Ampel hinüber. Bilder gibt es für den Sommer-Grundlook und den Wintermantel;
  // in einem anderen Look geht sie wie bisher seitlich hinüber.
  const XK = ['cf0', 'cf1', 'cf2', 'cf3', 'cb0', 'cb1', 'cb2', 'cb3'].concat(MAN.pr0 ? ['pr0'] : []), XR = /^c[fb]\d/;   // pr0 = sie drückt den Ampel-Knopf (Arm nach vorne)
  const xvOK = () => !!MAN.cf0 && (OUT === '1' || !!MAN['cf0_o' + OUT]);
  let CRV = false, CRup = false, xvSig = '', xvMade = false, PRS = false;
  const prOK = () => xvMade && !!MAN.pr0 && (OUT === '1' || !!MAN['pr0_o' + OUT]), hAt = (y) => H0 * SC(y);   // hAt: so gross ist sie dort auf dem Bild
  if (MAN.cf0 && MAN.cb0) {
    XK.forEach((k) => {
      const im = $('img', '', gin); gi[k] = im; hairOf(im, ON(k), k);
      const c = document.createElement('img'); c.className = 'clol'; c.style.display = 'none'; c.addEventListener('error', () => { c.dataset.bad = 1; c.classList.remove('on'); });
      gh[k].after(c); if (typeof gc !== 'undefined') gc[k] = c; im.xc = c;
    });
    xvMade = true;
    const p0 = pose; pose = function (n) { p0(xv(n)); };
  }
  function xv(n) {
    if (window.BACKV && n === 'girl_1' && xvMade && xvOK()) return 'cb1';   // an anderen Orten (Park): sie steht mit dem Rücken zu uns, z. B. am Weiher
    if (G.f === F && PRS && n === 'girl_1' && prOK()) return 'pr0';
    if (G.f !== F || !xvMade || !xvOK()) return n;
    if (CR && CRV && /^w\d$/.test(n)) return (CRup ? 'cb' : 'cf') + Math.floor(G.dist / 26) % 4;
    if (IS && CRV && n === 'girl_1' && !G.busy) return CRup ? 'cb1' : 'cf1';   // auf der Insel: sie steht und schaut
    if (n === 'girl_1' && (W || PC) && !G.busy && sideOf(G.y) === 'f') return 'cb1';   // wartet vorne: Blick zur Strasse
    return n;
  }
  window.__xv = () => { if (!xvMade || !xvOK()) return false; xvSkin(); return true; };   /* für die Stöcke unter dem Haus: von hinten und von vorne gehen */
  function xvSkin() {                                               // Bilder passend zu Look, Haarfarbe und Rockfarbe
    XK.forEach((k) => {
      const nm = ON(k), m = MAN[nm], kk = H0 / m.body, w = m.w * kk, h = m.h * kk, im = gi[k], hl = gh[k], c = im.xc, src = 'img/' + nm + '.webp';
      if (im.getAttribute('src') !== src) im.src = src;
      [im, hl, c].forEach((e) => { e.style.width = w + 'px'; e.style.height = h + 'px'; e.style.left = -w / 2 + 'px'; });
      if (hl.dataset.h !== 'img/h/' + nm + '.webp') { hl.dataset.h = 'img/h/' + nm + '.webp'; hl.removeAttribute('src'); }
      if (OUT === '1') { if (c.dataset.c !== 'img/c/' + nm + '.webp') { c.dataset.c = 'img/c/' + nm + '.webp'; c.removeAttribute('src'); } delete c.dataset.bad; }
      else { c.dataset.bad = 1; c.classList.remove('on'); }
    });
    hairApply();
  }
  // Hand, in der sie die Leine hält (links / rechts im Bild), in Prozent der Figurenhöhe: [x von der Mitte, y von oben]
  const XH = {
    cf: [[[-12.5, 42], [17, 51.5]], [[-17, 51.5], [17, 52]], [[-13, 42], [17, 52]], [[-17, 51.5], [17, 52]]],
    cb: [[[-17, 43], [17, 50]], [[-17, 51], [17, 51]], [[-12, 50], [17, 45]], [[-17, 51], [17, 51]]],
    cf9: [[[-13, 43], [15.5, 53]], [[-15.5, 53], [15.5, 53]], [[-13, 43], [15.5, 53]], [[-15.5, 53], [15.5, 53]]],
    cb9: [[[-17, 50], [14, 41]], [[-15.5, 53], [15.5, 53]], [[-17, 48], [15.5, 52]], [[-15.5, 53], [15.5, 53]]]
  };
  // Hund von vorne und von hinten
  const DX = {}; let dvShown = '';
  ['dcf', 'dcb'].forEach((k) => { for (let i = 0; i < 4; i++) { const m = MAN[k + i]; if (!m) return; const kk = 165 / m.body, im = $('img', '', dog); im.dataset.s = 'img/' + k + i + '.webp'; im.style.cssText = `position:absolute;display:none;width:${m.w * kk}px;height:${m.h * kk}px;left:${(dw - m.w * kk) / 2}px;bottom:0`; DX[k + i] = im; } });
  function dogView(n) {
    if (n) { dogPose(-1); dIdle.style.visibility = 'hidden'; }
    if (n === dvShown) return;
    if (dvShown) DX[dvShown].style.display = 'none';
    if (n) { const im = DX[n]; if (!im.getAttribute('src')) im.src = im.dataset.s; im.style.display = 'block'; } else dIdle.style.visibility = dShown < 0 ? 'visible' : 'hidden';
    dvShown = n;
  }
  const dogRoad = (y) => y > 456 && y < 602;   // der Hund bleibt bis 8 px vor seinem Ziel am Rand stehen, das zählt noch als Trottoir
  stage.addEventListener('pointerdown', (e) => { const p = pt(e); tapPt = { x: p.x, y: p.y, t: performance.now() }; }, true);
  const bub = $('div', 'st-bub', FL); bub.innerHTML = `<div class="st-man">${MAN_R}</div><b>👀</b>`; let bubS = '';   // r rotes Männchen, g grünes Männchen, e Augen (sie schaut nach links und rechts)
  const setBub = (s) => { if (s === bubS) return; bubS = s; bub.className = 'st-bub' + (s ? ' ' + s : ''); if (s && s !== 'e') bub.firstChild.innerHTML = s === 'g' ? MAN_G : MAN_R; };
  const sideOf = (y) => (y < MIDY ? 'b' : 'f');
  const ring = (x, y) => { const r = $('div', 'st-ring', FL); r.style.left = x + 'px'; r.style.top = y + 'px'; setTimeout(() => r.remove(), 700); };
  function stGoTo(x, y, then, mark) {
    if (G.busy || CR || ENTB) return;
    x = clamp(x, 60, WORLD - 60); const cur = sideOf(G.y); let want = sideOf(y), ty = want === 'b' ? clamp(y, BY0, BY1) : clamp(y, FY0, FY1);
    if (want === 'b' && x > BSEG[0][1] && x < BSEG[1][0]) { want = 'f'; ty = FY0 + 6; }   // Tipp auf die Hecke beim Park: dort gibt es hinten kein Trottoir. Sie geht vorne an den Rand unter die Stelle (von hinten nimmt sie dafür selbst den nächsten Übergang: Runde 17, keine stille Sackgasse mehr)
    if (want === 'b') x = intoSeg(x);                               // hinten gibt es nicht überall ein Trottoir
    if (mark) ring(x, ty);
    const sc = cur === 'b' ? segOf(G.x) : -1, st = want === 'b' ? segOf(x) : -1; follow = true;
    if (cur === want && sc === st) { W = null; PC = null; KT = null; setBub(''); G.tx = x; G.ty = ty; G.then = then || null; return; }
    // auf die andere Seite (oder hinten um die Hecke herum): über den Übergang, der am besten am Weg liegt
    const c = cur === 'b' ? bestX(G.x, x, sc) : bestX(G.x, x, st), dir = x >= c.mid ? 1 : -1;
    const T0 = W && W.c === c && W.dir === dir ? W : PC && PC.T.c === c && PC.T.dir === dir ? PC.T : null;
    if (T0) { T0.x = x; T0.y = ty; T0.then = then || null; return; }   // sie wartet schon an diesem Übergang: ein neuer Tipp ändert nur das Ziel, das Schauen beginnt nicht von vorn
    W = null; PC = null; KT = null; setBub('');
    toKerb({ x, y: ty, then: then || null, dir, c });
  }
  function toKerb(T) { W = null; PC = null; KT = T; G.tx = zx0(T.c, T.dir); G.ty = sideOf(G.y) === 'b' ? BY1 : KF; G.then = () => atKerb(T); }
  function atKerb(T) {
    KT = null; G.face = T.dir; const L = T.c.L;
    if (L && L.ph === 4 && L.t < 5) { PC = { T, t: 0 }; return; }   // schon Grün: kurz warten, bis der Hund neben ihr ist
    W = T; wT = 0;                                                  // sie wartet am Rand: bei der Ampel auf Grün, sonst bis die Autos stehen
  }
  function cross(T) {
    CR = true; CT = T; W = null; PC = null; setBub(''); const up = G.y > MIDY; CRup = up; CRV = xvOK();
    const ex = CRV ? G.x : zx0(T.c, T.dir) + T.dir * 62, ey = up ? BY1 : KF;   // gerade hinüber (von vorne oder von hinten zu sehen)
    const fin = () => { CR = false; CT = null; if (Math.abs(T.x - G.x) > 8) D.face = T.x > G.x ? 1 : -1; stGoTo(T.x, T.y, T.then); };
    if (T.c.k === 'i') { G.tx = (G.x + ex) / 2; G.ty = ISY; G.then = () => { IS = { t: 0, ex, ey, fin }; }; }   // erst bis zur Insel, dort noch einmal schauen
    else { G.tx = ex; G.ty = ey; G.then = fin; }
  }
  { const w0 = walkTo; walkTo = function (x, y, then) {
    if (G.f !== F) return w0(x, y, then);
    const tp = tapPt && performance.now() - tapPt.t < 1500 && Math.abs(tapPt.x + camX - x) < 3 ? tapPt.y : y;   // die echte Tipp-Höhe (das Spiel begrenzt sie sonst auf den Boden im Haus)
    stGoTo(x, tp, then, !then);
  }; }

  // ----- Antippen
  const here = (x) => Math.abs(G.x - x) < 6;
  // Durch eine Türe hinein: sie geht zur Türe, wird beim Hineingehen kleiner (die Türe liegt weiter hinten) und verschwindet darin
  function goIn(x, dh, fn) {
    stGoTo(x, 428, () => {
      if (G.busy || ENTB) return; ENTB = true; G.face = 1; const t0 = performance.now(), y0 = G.y, k1 = clamp(dh * 0.9 / (335 * SC(y0)), 0.6, 1);
      sfx('ladenklingel', { v: 0.7 });
      (function st(now) { const u = Math.min(1, (now - t0) / 420); ENT = 1 + (k1 - 1) * u; G.y = G.ty = y0 - 16 * u; if (u < 1) requestAnimationFrame(st); else { ENTB = false; fn(); setTimeout(() => { ENT = 1; if (G.f === F && G.y < BY0) G.y = G.ty = BY0 + 6; }, 700); } })(t0);
    });
  }
  const PLACE = { shop: () => TNPL.shop(), hair: () => TNPL.hair(), school: () => TNPL.school() }, BACK = {};   // BACK: Etage -> Türe, vor der sie wieder herauskommt (neue Orte, extra32.js)
  ACT.sthome = () => goIn(HOMEX, 250, () => { if (G.busy) return; goRoom(0, typeof TDX === 'number' ? TDX : 3306); setTimeout(tnDog, 520); });
  ACT.stin = (x, el) => goIn(x, +el.dataset.h, () => PLACE[el.dataset.k]());
  ACT.stshut = (x) => stGoTo(x, 430, () => { G.face = 1; sfx('ruetteln'); fx('🚧', x, 250, F, 2); });   // hier wird noch gebaut
  ACT.stbell = (x) => stGoTo(x, 430, () => { G.face = 1; fx('🔔', x, 250, F, 2); sfx('tuerklingel'); setTimeout(() => lgToast('Niemand ist zu Hause.', 2600), 1300); });
  ACT.stmap = (x) => stGoTo(x + 70, 434, () => { G.face = -1; tnMap(x); });
  ACT.stcat = () => stGoTo(2470 - 78, 436, () => { G.face = 1; cat.classList.remove('st-cathop'); void cat.offsetWidth; cat.classList.add('st-cathop'); fx('💕', 2470, 290, F, 3); sfx('katze'); });
  ACT.stbtn = (x) => {
    const c = nearX(isNaN(x) ? G.x : x, 'l'), f = sideOf(G.y) === 'f', p = f ? c.PF : c.PB, T = W || KT;   // KT: sie ist noch unterwegs zum Rand und will hinüber
    if (!f && segOf(G.x) !== segOf(c.mid)) return;
    const ok = prOK(), ty = f ? FY0 + 6 : BY1 - 2, rch = ok ? (MAN[ON('pr0')].fx || 0.32) * hAt(ty) : 0;   // so weit reicht ihr Finger
    stGoTo(ok ? (f ? p.x + 4 + rch : p.x - 11 - rch) : (f ? p.x + 46 : p.x - 26), ty, () => {
      G.face = f ? -1 : 1;
      if (!ok) { request(c); sfx('ampel'); fx('👆', p.x, p.y - 267 * p.k, F, 1); if (T && T.c === c) toKerb(T); return; }
      PRS = true; G.busy = true; pose('girl_1');                                      // Arm nach vorne, Finger auf dem Knopf
      setTimeout(() => { if (G.f === F) { request(c); sfx('ampel'); } }, 260);
      setTimeout(() => { PRS = false; G.busy = false; if (G.f !== F) return; pose('girl_1'); if (T && T.c === c) toKerb(T); }, 950);
    });
  };

  // Neustart auf der Strasse: sie steht wieder auf dem Trottoir, auf dem sie war (das Spiel stellt sie sonst immer nach vorne)
  if (G.f === F) { try { const y = JSON.parse(localStorage.getItem('tha_save')).y; G.y = G.ty = y < MIDY ? clamp(y, BY0, BY1) : clamp(y, FY0, FY1); if (y < MIDY) G.x = intoSeg(G.x); G.tx = G.x; D.x = G.x - 90; D.y = G.y + 6; } catch (_) {} }

  // ----- Hinein und hinaus: sie kommt aus einer Türe auf die Strasse (ohne Angabe: aus der Haustüre)
  window.stEnter = function (at) {
    if (G.busy) return; G.busy = true; fade.classList.add('on'); sfx('tuer'); const X = typeof at === 'number' ? at : HOMEX;
    setTimeout(() => {
      if (G.use) { G.use.classList.remove('used'); G.use = null; girl.style.visibility = 'visible'; clearInterval(useTimer); }
      G.sit = null; if (typeof tnSeatUp === 'function') tnSeatUp(); D.goal = null; dog.style.opacity = 1; dhDog.style.opacity = 0; G.f = D.f = F; G.x = G.tx = X; G.y = G.ty = 436; G.face = 1; D.x = X - 96; D.y = 440; D.face = 1;
      W = null; PC = null; KT = null; CT = null; CR = false; IS = null; ENT = 1; ENTB = false;
      FL.appendChild(girl); FL.appendChild(dog); camY = camYT = F * PH; camX = clamp(X - 512, 0, WORLD - 1024); follow = true; setFloorLabel(); save(); tnDog(); fade.classList.remove('on'); G.busy = false;
    }, 450);
  };
  // Wo auf der Strasse sie gerade ist (für den Stadtplan: der Ort, bei dem sie steht, ist kein Ziel)
  window.stWhere = () => { let b = '', bd = 420; ['home', 'shop', 'hair', 'school'].forEach((k) => { const d = Math.abs(G.x - DOOR[k]); if (d < bd) { bd = d; b = k; } }); return b; };

  // Von der Schule, dem Laden oder dem Coiffeur führt die Türe "Stadt" hinaus auf die Strasse, vor das Haus, in dem sie war.
  // Auf dem Stadtplan führt "Zuhause" auf die Strasse vor das eigene Haus; hinein geht sie durch die Haustüre.
  if (typeof TNPL !== 'undefined') {
    const h0 = TNPL.home; TNPL.home = () => ((G.f >= 4 && G.f <= 7) || G.f === F ? window.stEnter() : h0());
    ACT.town2 = (x) => walkTo(x, 690, () => { if (G.busy) return; window.stEnter(G.f === 6 ? DOOR.shop : G.f === 7 ? DOOR.hair : BACK[G.f] ? DOOR[BACK[G.f]] : DOOR.school); });
  }

  // ----- Takt: Grösse, Tempo, Hund an der Leine, Blase, Ampel, Autos
  const lead = $('div', 'st-lead', FL); lead.innerHTML = '<svg width="1" height="1" style="overflow:visible;display:block"><path fill="none" stroke="#d6336c" stroke-linecap="round"/><circle r="3" fill="#d6336c"/></svg>';
  const leadP = lead.querySelector('path'), leadC = lead.querySelector('circle'), dparts = [...dog.children]; let on = false, dk = 1, last = performance.now();
  const dogScale = (k) => { if (Math.abs(k - dk) < 0.004) return; dk = k; dparts.forEach((e) => { e.style.transformOrigin = '50% 100%'; e.style.scale = k === 1 ? '' : k; }); };
  function tick(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (G.f === F) {
      on = true; const s = SC(G.y);
      G.scale = (G.y >= FY0 ? 1 : s / (0.9 + (G.y - 640) / 110 * 0.14)) * ENT; G.strd = clamp(s / 0.9, 0.5, 1); G.spd = clamp(s / 0.9 * 1.32, 0.6, 1) * (CR ? (CRV ? 0.42 : 0.8) : (window.__fast || 1));   // hinten etwas flotter, die Beine gehen passend schneller
      if (xvMade) {
        const sg = OUT + '|' + (MKS.hair || 0); if (sg !== xvSig && xvOK()) { xvSig = sg; xvSkin(); Object.keys(DX).forEach((k) => { if (!DX[k].getAttribute('src')) DX[k].src = DX[k].dataset.s; }); }
        if (XR.test(shown)) gin.style.scale = `${s} ${s}`;         // von vorne und hinten wird sie nie gespiegelt
      }
      const view = xvMade && xvOK() && !G.busy;
      // Hund: bleibt nah bei ihr, hinten kleiner
      const k = Math.min(1, s / 0.9), dkk = Math.min(1, SC(D.y) / 0.9);
      if (!G.busy) {
        const H = W || (PC && PC.T) || CT;
        if (H) {                                                       // bei Fuss: am Rand und auf dem Streifen geht er dicht hinter ihr, nie allein auf der Strasse
          const t = clamp((G.y - BY1) / (FY0 - BY1), 0, 1), gx = G.x - H.dir * 84 * k, gy = G.y - 3 + 13 * t, dx = gx - D.x, dy = gy - D.y, dd = Math.hypot(dx, dy);
          if (dd > 3) { const st = Math.min(dd, 340 * (G.spd || 1) * dt); D.x += dx / dd * st; D.y += dy / dd * st; if (Math.abs(dx) > 4) D.face = dx > 0 ? 1 : -1; D.dist = (D.dist || 0) + st / (G.strd || 1); hPose = 0.25; }
          else if (hPose <= 0) D.face = H.dir;
          hPose -= dt;
          if (view && CR && CRV) { D.face = 1; dogView((CRup ? 'dcb' : 'dcf') + (hPose > 0 ? Math.floor(D.dist / 20) % 4 : 1)); }            // geht gerade mit hinüber
          else if (view && hPose <= 0 && Math.abs(dx) < 6) { D.face = 1; dogView(sideOf(G.y) === 'f' ? 'dcb1' : 'dcf1'); }                 // steht neben ihr und schaut zur Strasse
          else { dogView(''); dogPose(hPose > 0 ? Math.floor(D.dist / 24) % 8 : -1); }   // die Lauf-Pose bleibt kurz stehen, damit er nicht zittert
          D.goal = { x: D.x, y: D.y }; D.mov = false;                             // das Spiel selbst bewegt ihn hier nicht
        } else {
          dogView('');
          let gx = G.x - G.face * 132 * k, gy = G.y + 7 * k; const dOn = dogRoad(D.y);
          if (dogRoad(gy) || dOn) {                                    // Notfall: über die Strasse geht auch er nur auf dem Streifen
            const zc = nearX(D.x); gx = clamp(G.x - G.face * 56 * k, zc.x0 + 50, zc.x1 - 50);
            if (!dOn && (D.x < zc.x0 + 40 || D.x > zc.x1 - 40)) gy = D.y;
          }
          D.goal = { x: gx, y: gy };
          if (ST.dogStay) { gx = D.x; gy = D.y; D.goal = { x: gx, y: gy }; }           // Erlebnis: der Hund wartet auf dem Trottoir
          const lag = gx - D.x, far = Math.abs(lag) - 70 * k; if (far > 0 && !dOn && !dogRoad(gy)) D.x += Math.sign(lag) * Math.min(far, 150 * dt);   // auf langen Wegen holt er auf (sie geht etwas schneller als er)
        }
      }
      DR = D.f === F && dogRoad(D.y); KR = !!(ST.KID && ST.KID.on && dogRoad(ST.KID.y));   // KR: der Freund, der mitkommt, ist noch auf der Strasse
      dogScale(dkk);
      // Leine von ihrer Hand zum Halsband
      if (D.f === F && dog.style.opacity !== '0') {
        // Stehend hält sie die Leine in der Hand auf der Seite des Hundes. Im Gehen: Hund vorne = vordere Hand; Hund hinten = hintere Hand, die Leine kommt hinter ihr hervor.
        const stand = shown === 'girl_1', sd = D.x >= G.x ? 1 : -1, ahead = sd === G.face, back = !stand && !ahead;
        let hx = G.x + (stand ? sd * 66 : ahead ? G.face * 88 : -G.face * 22) * s, hy = G.y - (stand ? 166 : ahead ? 163 : 158) * s;
        let cx = D.x + D.face * 34 * dkk, cy = D.y - 98 * dkk; const gv = XR.test(shown);
        if (gv) { const p = XH[shown.slice(0, 2) + (OUT === '9' ? '9' : '')][+shown[2]][sd > 0 ? 1 : 0]; hx = G.x + p[0] * 3.35 * s; hy = G.y - (100 - p[1]) * 3.35 * s; }
        if (dvShown) { cx = D.x; cy = D.y - (dvShown[2] === 'f' ? 96 : 116) * dkk; }
        const d = Math.hypot(cx - hx, cy - hy), len = 175 * s;
        const sag = clamp(Math.sqrt(Math.max(0, len * len - d * d)) * 0.42, 5 * s, 60 * s);   // die Leine hängt durch, wenn der Hund nah ist
        lead.style.display = 'block'; lead.style.zIndex = back && !gv ? Math.round(G.y) - 1 : Math.round(Math.max(G.y, D.y)) + 1;
        leadP.setAttribute('d', `M${hx.toFixed(1)} ${hy.toFixed(1)}Q${((hx + cx) / 2).toFixed(1)} ${((hy + cy) / 2 + sag).toFixed(1)} ${cx.toFixed(1)} ${cy.toFixed(1)}`);
        leadP.setAttribute('stroke-width', Math.max(2, 3.6 * s).toFixed(1)); leadC.setAttribute('cx', hx); leadC.setAttribute('cy', hy); leadC.setAttribute('r', back && !gv ? 0 : (3.4 * s).toFixed(1));
      } else lead.style.display = 'none';
      // Warten am Rand
      XS.forEach((c) => { if (!c.L) c.want = !!((W && W.c === c) || (PC && PC.T.c === c) || (CT && CT.c === c) || (KT && KT.c === c && Math.abs(G.x - G.tx) < 260) || (KR && nearX(ST.KID.x) === c)); });
      if (W && W.c.L) {
        const c = W.c, L = c.L; wT += dt; setBub(L.ph === 4 ? 'g' : 'r');
        if (L.ph === 4 && L.t > 0.7 && L.t < 5 && !G.busy) { PC = { T: W, t: 0 }; W = null; }
        const h = L.ph === 0 && wT > 0.7; if (h !== c.hint) { c.hint = h; paint(c); }
        if (L.ph === 0 && !L.req) {
          hT += dt; const pl = sideOf(G.y) === 'f' ? c.PF : c.PB;
          if (wT > 12 && !G.busy) { hT = 0; ACT.stbtn(c.mid); }                             // drückt niemand, drückt sie selber
          else if (wT > 1.5 && hT > 2.4) { hT = 0; fx('👆', pl.x, pl.y - 267 * pl.k, F, 1); }   // Finger zeigt auf den gelben Knopf
        }
      } else if (W) {                                                // ohne Ampel: stehen bleiben, schauen, warten bis die Autos stehen, dann gehen
        wT += dt; const ok = wT > 1.7 && clear(W.c); setBub(ok ? 'g' : 'e');
        if (ok && wT > 2.2 && !G.busy) { PC = { T: W, t: 0 }; W = null; }
      } else if (IS) {                                               // auf der Insel: noch einmal schauen, dann die zweite Hälfte
        IS.t += dt; const ok = IS.t > 1.1 && (!CT || clear(CT.c)); setBub(ok ? 'g' : 'e');   // auch auf der Insel: erst gehen, wenn alles steht
        if (ok && IS.t > 1.6 && !G.busy) { G.tx = IS.ex; G.ty = IS.ey; G.then = IS.fin; IS = null; }
      } else setBub('');
      if (bubS) { bub.style.left = G.x + 'px'; bub.style.top = G.y - 335 * s - 16 + 'px'; }
      XS.forEach((c) => { if (c.L && c.hint && !(W && W.c === c)) { c.hint = false; paint(c); } });
      if (PC) {                                                        // bereit machen: sie am Platz, der Hund neben ihr, dann los
        PC.t += dt; const kk = Math.min(1, SC(G.y) / 0.9), ready = Math.hypot(G.tx - G.x, G.ty - G.y) < 5 && Math.hypot(G.x - PC.T.dir * 84 * kk - D.x, G.y - D.y) < 22;
        if ((ready && PC.t > 0.25) || PC.t > 3) { if (PC.T.c.L || clear(PC.T.c)) cross(PC.T); else { W = PC.T; PC = null; wT = 1; } }   // ohne Ampel: vor dem ersten Schritt noch einmal schauen
      }
    } else if (on) {
      on = false; dogView(''); CRV = false; G.scale = 1; G.spd = 1; G.strd = 0; W = null; PC = null; CT = null; KT = null; IS = null; CR = false; ENT = 1; ENTB = false; setBub(''); dogScale(1); lead.style.display = 'none'; XS.forEach((c) => { c.want = false; if (c.L && c.hint) { c.hint = false; paint(c); } });
    }
    if (G.f === F) { XS.forEach((c) => { if (c.L) lightStep(c, dt); }); carStep(dt); pplStep(dt); ST.TK.forEach((fn) => fn(dt)); }
    requestAnimationFrame(tick);
  }
  const ST = window.ST = { F, FL, WORLD, SC, add, nm, bell, goIn, PLACE, BACK, sideOf, segOf, stGoTo, BSEG, BY0, BY1, FY0, FY1, KF, XS, CARS, LANES, PPL, DOOR, EZ, spawn, hAt, TK: [],
    free: () => !W && !PC && !CR && !IS && !ENTB && !PRS && !G.busy && (!KT || Math.abs(G.x - G.tx) > 500),   // unterwegs zu einem fernen Übergang ist sie auch frei
    dest: () => { const T = KT || W || (PC && PC.T) || CT; return T ? { x: T.x, y: T.y, then: T.then } : { x: G.tx, y: G.ty, then: G.then }; },   // ihr eigentliches Ziel (auch wenn sie erst zu einem Übergang geht)
    backView: (on) => { window.BACKV = false; if (!on || !xvMade || !xvOK()) return false; const sg = OUT + '|' + (MKS.hair || 0); if (sg !== xvSig) { xvSig = sg; xvSkin(); } window.BACKV = true; return true; },
    snap: () => { const k = KT, x = G.tx, y = G.ty, th = G.then; return () => { if (k) toKerb(k); else stGoTo(x, y, th); }; },   // merkt sich, wohin sie wollte; der Aufruf schickt sie wieder dorthin
    heel: () => { const H = W || (PC && PC.T) || CT; return H ? { dir: H.dir, c: H.c, cr: CR, v: CR && CRV, up: CRup, look: xvMade && xvOK() } : null; },   // am Rand und auf dem Streifen: wohin es geht (für den Freund, extra39.js)
    KID: null,
    halt: () => { KT = null; W = null; PC = null; CR = false; CT = null; IS = null; G.tx = G.x; G.ty = G.y; G.then = null; } };   // für die Erlebnisse (extra29.js)
  requestAnimationFrame(tick);
  { const c = XS[1]; window.__x28 = { L: c.L, XS, CARS, PPL, DOOR, DOORS, BSEG, request: () => request(c), stGoTo, state: () => ({ ph: c.L.ph, car: c.L.car, ped: c.L.ped, W: !!W, PC: !!PC, CR, CRV, IS: !!IS, shown, dv: dvShown, side: sideOf(G.y), bub: bubS, hint: c.hint, cars: CARS.length, want: XS.map((x) => x.want) }), PF: c.PF, PB: c.PB, ZX0: c.x0, ZX1: c.x1 }; }
}
