'use strict';
// ---------- Lebendige Stadt, Etappe 0: die Probe-Strasse vor dem Haus (Stockwerk 11) ----------
// Blick leicht von oben: hinten Häuser, hinteres Trottoir (sie ist kleiner), Strasse mit Autos in zwei Spuren, vorderes Trottoir (sie ist gross).
// Über die Strasse kommt sie nur am Fussgängerstreifen mit Ampel: gelben Knopf drücken, auf Grün warten, dann gehen.
// Der Hund kommt an der Leine mit. Die Haustüre im Haus führt hierher (extra19.js ACT.town -> stEnter), die Villa-Türe zurück ins Haus.
if (typeof MAN !== 'undefined' && MAN.st_home && MAN.st_car1 && floors[11]) {
  const F = 11, FL = floors[F], WORLD = maxX(F);
  const BY0 = 424, BY1 = 442, FY0 = 612, FY1 = 750, MIDY = 527, KF = FY0 + 10;   // hinteres Trottoir, vorderes Trottoir, Strassenmitte
  const ZX0 = 1660, ZX1 = 1900;                                    // Fussgängerstreifen (breit: sie und der Hund gehen nebeneinander hinüber)
  const ZMID = (ZX0 + ZX1) / 2, zx0 = (dir) => (dir > 0 ? ZX0 + 136 : ZX1 - 136);   // ihr Platz am Rand: der Hund hat hinter ihr noch Platz auf dem Streifen
  const HOMEX = 620, HB = 404, BOARDX = 250;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const SC = (y) => (y >= FY0 ? 0.9 + (y - 640) / 110 * 0.14 : Math.max(0.5, 0.52 + (y - 433) / 179 * 0.344));   // Grösse je nach Tiefe
  const nm = (n) => (WINTER && MAN[n + '_w'] ? n + '_w' : n);
  const add = (n, x, y, h, o) => sp(F, nm(n), x, y, h, o);
  const bell = (f, v = 0.035, d = 0.55, when = 0) => { if (!AC) return; try { const t = AC.currentTime + when, o = AC.createOscillator(), g = AC.createGain(); o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.025); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d + 0.02); } catch (_) {} };
  if (WINTER) FL.querySelectorAll('.panel img').forEach((im) => { im.src = 'img/st_bg_w.jpg'; });

  // ----- Häuser und Dinge am Strassenrand
  const home = add('st_home', HOMEX, HB, 470, { z: 400 });
  { const d = MAN.st_home.door, t = $('div', 'st-door', home); t.style.cssText = `left:${d[0] * 100}%;top:${d[1] * 100}%;width:${(d[2] - d[0]) * 100}%;height:${(d[3] - d[1]) * 100}%`; t.dataset.act = 'sthome'; t.dataset.x = HOMEX; }
  [['st_nb1', 1330], ['st_nb2', 2150], ['st_nb3', 2850]].forEach(([n, x]) => {
    const h = add(n, x, HB, 425, { z: 400 }), d = MAN[n].door, t = $('div', 'st-door', h), w = parseFloat(h.style.width);
    t.style.cssText = `left:${d[0] * 100}%;top:${d[1] * 100}%;width:${(d[2] - d[0]) * 100}%;height:${(d[3] - d[1]) * 100}%`; t.dataset.act = 'stbell'; t.dataset.x = Math.round(x - w / 2 + w * (d[0] + d[2]) / 2);
  });
  add('st_box', 960, 410, 96, { z: 408 }); add('st_tree1', 1050, 412, 335, { z: 409 }); add('st_lamp', 1540, 410, 250, { z: 408 });
  add('st_tree2', 2590, 412, 265, { z: 409 }); add('st_tree1', 3215, 412, 335, { z: 409 }); add('st_lamp', 3330, 410, 250, { z: 408 });
  add('st_bench', 2470, 412, 84, { z: 409 });
  const cat = add('st_cat', 2470, 377, 62, { act: 'stcat', z: 410 });
  add('st_lamp', 1120, FY0 + 2, 430, { z: FY0 + 2 }); add('st_lamp', 2700, FY0 + 2, 430, { z: FY0 + 2 });
  // Stadtplan-Tafel (zeigt die Karte, die es schon gibt)
  const board = $('div', 'st-board', FL); board.style.cssText = `left:${BOARDX}px;top:410px;z-index:409`;
  board.innerHTML = `<div class="legs"></div><div class="roof"></div><div class="face" data-act="stmap" data-x="${BOARDX}"><img src="img/map${WINTER ? '_w' : ''}.jpg"></div>`;
  // Fussgängerstreifen (in der Schweiz gelb) und Haltelinien
  const zeb = $('div', 'st-zebra', FL); zeb.style.cssText = `left:${ZX0}px;top:452px;width:${ZX1 - ZX0}px;height:137px`;
  [[ZX0 - 30, 522, 68], [ZX1 + 23, 450, 68]].forEach(([x, y, h]) => { const s = $('div', 'st-stop', FL); s.style.cssText = `left:${x}px;top:${y}px;height:${h}px`; });

  // ----- Ampel: zwei Masten (vorne links vom Streifen, hinten rechts davon), jeder mit Auto-Ampel, Fussgänger-Ampel und gelbem Knopf
  const MAN_R = '<svg viewBox="0 0 30 32"><circle cx="15" cy="5" r="4"/><rect x="10" y="10" width="10" height="12" rx="3"/><rect x="10.5" y="20" width="4" height="11" rx="2"/><rect x="15.5" y="20" width="4" height="11" rx="2"/></svg>';
  const MAN_G = '<svg viewBox="0 0 30 32"><circle cx="17" cy="5" r="4"/><path d="M13 10h7l5 7-2 2-4-4v5l4 9-3 2-5-9-3 9-4-1 3-11v-5l-3 4-3-2z"/></svg>';
  const mkPole = (x, y, k, side) => {
    const p = $('div', 'st-pole cg pr', FL); p.style.cssText = `left:${x}px;top:${y}px;scale:${k};z-index:${Math.round(y)}`;
    p.dataset.act = 'stbtn'; p.dataset.x = x;
    p.innerHTML = `<div class="hit"></div><div class="foot"></div><div class="post"></div><div class="pedl"><div class="st-man">${MAN_R}</div><div class="st-man">${MAN_G}</div></div><div class="btn" data-act="stbtn" data-x="${x}" data-side="${side}"></div>`;
    return { el: p, x, y, k };
  };
  const PF = mkPole(ZX0 - 34, FY0 + 3, 0.86, 'f'), PB = mkPole(ZX1 + 34, 445, 0.53, 'b'), POLES = [PF, PB];
  const L = { car: 'g', ped: 'r', ph: 0, t: 9, req: false };   // ph: 0 Autos fahren, 1 gedrückt, 2 gelb, 3 alle rot, 4 Fussgänger grün, 5 grün blinkt, 6 alle rot, 7 rot und gelb
  const paint = () => POLES.forEach((p) => { p.el.className = 'st-pole c' + L.car + ' p' + L.ped + (L.ph >= 1 && L.ph <= 3 ? ' wait' : '') + (hint ? ' hint' : ''); });
  let hint = false;
  const request = () => { if (L.ph === 0) { L.ph = 1; L.t = 0; paint(); } else if (L.ph >= 5) L.req = true; };
  const zebraFree = () => !CARS.some((c) => c.x < ZX1 + 14 && c.x + c.w > ZX0 - 14);
  function lightStep(dt) {
    L.t += dt; const p = L.ph, go = (n, car, ped) => { L.ph = n; L.t = 0; if (car) L.car = car; if (ped) L.ped = ped; paint(); };
    if (p === 0 && L.req && L.t > 3) { L.req = false; go(1); }
    else if (p === 1 && L.t > 0.9) go(2, 'y');
    else if (p === 2 && L.t > 1.4) go(3, 'r');
    else if (p === 3 && L.t > 1.0 && zebraFree()) { go(4, 'r', 'g'); bell(523, 0.03, 0.5); bell(659, 0.03, 0.6, 0.14); }
    else if (p === 4 && L.t > 8) go(5, 'r', 'b');
    else if (p === 5 && L.t > 2.6 && !CR && !DR && !PC) go(6, 'r', 'r');
    else if (p === 6 && L.t > 1.6 && !CR && !DR) go(7, 'ry');
    else if (p === 7 && L.t > 0.9) go(0, 'g');
  }

  // ----- Autos: vordere Spur fährt nach rechts, hintere Spur nach links (Rechtsverkehr)
  const LANES = [{ y: 582, dir: 1, v: 250, k: 0.80, last: null, gap: 0 }, { y: 505, dir: -1, v: 225, k: 0.655, last: null, gap: 0 }];
  const KIND = [['st_car1', 368, [0, 0, 95, 160, 285]], ['st_car2', 412, [0]]];
  const CARS = [];
  function spawn(li, x) {
    const ln = LANES[li], kd = KIND[Math.random() < 0.7 ? 0 : 1], m = MAN[kd[0]], w = kd[1] * ln.k, h = w * m.h / m.w;
    const el = $('div', 'st-car', FL); el.style.width = w + 'px'; el.style.height = h + 'px'; el.style.zIndex = ln.y;
    const im = $('img', '', el); im.src = 'img/' + kd[0] + '.webp'; const hue = kd[2][Math.floor(Math.random() * kd[2].length)];
    im.style.cssText = (ln.dir < 0 ? 'transform:scaleX(-1);' : '') + (hue ? `filter:hue-rotate(${hue}deg)` : '');
    const c = { el, li, w, h, x: x === undefined ? (ln.dir > 0 ? -w - 30 : WORLD + 30) : x, v: ln.v, vm: ln.v * (0.88 + Math.random() * 0.24), ph: Math.random() * 6 };
    CARS.push(c); ln.last = c; ln.gap = 760 + Math.random() * 1500; return c;
  }
  [[0, 300], [0, 2300], [1, 900], [1, 2900]].forEach(([li, x]) => spawn(li, x));
  const ACC = 380;
  function carStep(dt) {
    const onRoad = G.f === F && G.y > 449 && G.y < 606;
    LANES.forEach((ln, li) => {
      const cs = CARS.filter((c) => c.li === li).sort((a, b) => (b.x - a.x) * ln.dir);   // vorderstes zuerst
      cs.forEach((c, i) => {
        const front = ln.dir > 0 ? c.x + c.w : c.x; let dist = 1e9;
        if (i > 0) { const a = cs[i - 1]; dist = Math.min(dist, ((ln.dir > 0 ? a.x : a.x + a.w) - front) * ln.dir - 46); }
        const line = ln.dir > 0 ? ZX0 - 26 : ZX1 + 26, dS = (line - front) * ln.dir;
        if (L.car !== 'g' && dS > -6 && (L.car !== 'y' || dS > c.v * c.v / (2 * ACC) * 0.85)) dist = Math.min(dist, dS);
        if (onRoad) { const dG = (G.x - front) * ln.dir - 80; if (dG > -120 && dG < 600) dist = Math.min(dist, Math.max(0, dG)); }   // nie auf sie zufahren
        if (DR) { const dG = (D.x - front) * ln.dir - 80; if (dG > -120 && dG < 600) dist = Math.min(dist, Math.max(0, dG)); }      // und nie auf den Hund
        const want = dist <= 1 ? 0 : Math.min(c.vm, Math.sqrt(2 * ACC * dist));
        c.v += clamp(want - c.v, -ACC * 1.7 * dt, ACC * 0.55 * dt); if (dist <= 1) c.v = 0;
        c.x += ln.dir * c.v * dt; c.ph += dt * (4 + c.v / 40);
        c.el.style.transform = `translate(${c.x.toFixed(1)}px,${(ln.y - c.h + (c.v > 8 ? Math.sin(c.ph) * 0.9 : 0)).toFixed(1)}px)`;
      });
      const l = ln.last; if (!l || (ln.dir > 0 ? l.x > ln.gap : l.x + l.w < WORLD - ln.gap)) spawn(li);
    });
    for (let i = CARS.length - 1; i >= 0; i--) { const c = CARS[i]; if (c.x > WORLD + 60 || c.x + c.w < -60) { c.el.remove(); CARS.splice(i, 1); } }
  }

  // ----- Laufen: zwei Trottoirs, hinüber nur am Streifen
  let tapPt = null, W = null, CR = false, wT = 0, DR = false, hT = 0, PC = null, CT = null, hPose = 0, KT = null;   // W wartet bei Rot, PC stellt sich mit dem Hund bereit, CR quert (CT = wohin)
  const inRoad = (y) => y > 448 && y < 607;
  // ----- Blick von vorne und von hinten: über die Strasse geht sie gerade, auf uns zu (cf0..3) oder von uns weg (cb0..3), der Hund ebenso (dcf / dcb).
  // Am vorderen Rand wartet sie mit dem Rücken zu uns und schaut zur Ampel hinüber. Bilder gibt es für den Sommer-Grundlook und den Wintermantel;
  // in einem anderen Look geht sie wie bisher seitlich hinüber.
  const XK = ['cf0', 'cf1', 'cf2', 'cf3', 'cb0', 'cb1', 'cb2', 'cb3'], XR = /^c[fb]\d/;
  const xvOK = () => !!MAN.cf0 && (OUT === '1' || !!MAN['cf0_o' + OUT]);
  let CRV = false, CRup = false, xvSig = '', xvMade = false;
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
    if (G.f !== F || !xvMade || !xvOK()) return n;
    if (CR && CRV && /^w\d$/.test(n)) return (CRup ? 'cb' : 'cf') + Math.floor(G.dist / 26) % 4;
    if (n === 'girl_1' && (W || PC) && !G.busy && sideOf(G.y) === 'f') return 'cb1';   // wartet vorne: Blick zur Strasse
    return n;
  }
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
  const bub = $('div', 'st-bub', FL); bub.innerHTML = `<div class="st-man">${MAN_R}</div>`; let bubS = '';
  const setBub = (s) => { if (s === bubS) return; bubS = s; bub.className = 'st-bub' + (s ? ' ' + s : ''); if (s) bub.firstChild.innerHTML = s === 'g' ? MAN_G : MAN_R; };
  const sideOf = (y) => (y < MIDY ? 'b' : 'f');
  const ring = (x, y) => { const r = $('div', 'st-ring', FL); r.style.left = x + 'px'; r.style.top = y + 'px'; setTimeout(() => r.remove(), 700); };
  function stGoTo(x, y, then, mark) {
    if (G.busy || CR) return;
    x = clamp(x, 60, WORLD - 60); const cur = sideOf(G.y), want = sideOf(y), ty = want === 'b' ? clamp(y, BY0, BY1) : clamp(y, FY0, FY1);
    if (mark) ring(x, ty);
    W = null; PC = null; KT = null; setBub(''); follow = true;
    if (cur === want) { G.tx = x; G.ty = ty; G.then = then || null; return; }
    toKerb({ x, y: ty, then: then || null, dir: x >= ZMID ? 1 : -1 });
  }
  function toKerb(T) { W = null; PC = null; KT = T; G.tx = zx0(T.dir); G.ty = sideOf(G.y) === 'b' ? BY1 : KF; G.then = () => atKerb(T); }
  function atKerb(T) {
    KT = null; G.face = T.dir;
    if (L.ph === 4 && L.t < 5) { PC = { T, t: 0 }; return; }   // schon Grün: kurz warten, bis der Hund neben ihr ist
    W = T; wT = 0;                                              // sie wartet am Rand, die Blase zeigt das rote Männchen
  }
  function cross(T) {
    CR = true; CT = T; W = null; PC = null; setBub(''); const up = G.y > MIDY; CRup = up; CRV = xvOK();
    G.tx = CRV ? G.x : zx0(T.dir) + T.dir * 62; G.ty = up ? BY1 : KF;   // gerade hinüber (von vorne oder von hinten zu sehen)
    G.then = () => { CR = false; CT = null; if (Math.abs(T.x - G.x) > 8) D.face = T.x > G.x ? 1 : -1; stGoTo(T.x, T.y, T.then); };
  }
  { const w0 = walkTo; walkTo = function (x, y, then) {
    if (G.f !== F) return w0(x, y, then);
    const tp = tapPt && performance.now() - tapPt.t < 1500 && Math.abs(tapPt.x + camX - x) < 3 ? tapPt.y : y;   // die echte Tipp-Höhe (das Spiel begrenzt sie sonst auf den Boden im Haus)
    stGoTo(x, tp, then, !then);
  }; }

  // ----- Antippen
  const here = (x) => Math.abs(G.x - x) < 6;
  ACT.sthome = () => stGoTo(HOMEX, 430, () => { if (G.busy) return; goRoom(0, typeof TDX === 'number' ? TDX : 3306); setTimeout(tnDog, 520); });
  ACT.stbell = (x) => stGoTo(x, 430, () => { G.face = 1; fx('🔔', x, 250, F, 2); bell(659, 0.04, 0.7); bell(523, 0.04, 0.9, 0.32); setTimeout(() => lgToast('Niemand ist zu Hause.', 2600), 1300); });
  ACT.stmap = () => stGoTo(BOARDX + 70, 434, () => { G.face = -1; tnMap(BOARDX); });
  ACT.stcat = () => stGoTo(2470 - 78, 436, () => { G.face = 1; cat.classList.remove('st-cathop'); void cat.offsetWidth; cat.classList.add('st-cathop'); fx('💕', 2470, 290, F, 3); bell(784, 0.025, 0.35); bell(880, 0.025, 0.4, 0.16); });
  ACT.stbtn = () => {
    const f = sideOf(G.y) === 'f', p = f ? PF : PB, T = W || KT;   // KT: sie ist noch unterwegs zum Rand und will hinüber
    stGoTo(f ? p.x + 46 : p.x - 26, f ? FY0 + 6 : BY1 - 2, () => { G.face = f ? -1 : 1; request(); bell(392, 0.04, 0.3); fx('👆', p.x, p.y - 190 * p.k, F, 1); if (T) toKerb(T); });
  };

  // Neustart auf der Strasse: sie steht wieder auf dem Trottoir, auf dem sie war (das Spiel stellt sie sonst immer nach vorne)
  if (G.f === F) { try { const y = JSON.parse(localStorage.getItem('th_save')).y; G.y = G.ty = y < MIDY ? clamp(y, BY0, BY1) : clamp(y, FY0, FY1); G.tx = G.x; D.x = G.x - 90; D.y = G.y + 6; } catch (_) {} }

  // ----- Hinein und hinaus
  window.stEnter = function () {
    if (G.busy) return; G.busy = true; fade.classList.add('on'); bell(523, 0.04, 0.4); bell(784, 0.04, 0.5, 0.15);
    setTimeout(() => {
      if (G.use) { G.use.classList.remove('used'); G.use = null; girl.style.visibility = 'visible'; clearInterval(useTimer); }
      G.sit = null; if (typeof tnSeatUp === 'function') tnSeatUp(); D.goal = null; dog.style.opacity = 1; dhDog.style.opacity = 0; G.f = D.f = F; G.x = G.tx = HOMEX; G.y = G.ty = 436; G.face = 1; D.x = HOMEX - 96; D.y = 440; D.face = 1;
      FL.appendChild(girl); FL.appendChild(dog); camY = camYT = F * PH; camX = clamp(HOMEX - 512, 0, WORLD - 1024); follow = true; setFloorLabel(); save(); tnDog(); fade.classList.remove('on'); G.busy = false;
    }, 450);
  };

  // Von der Schule, dem Laden oder dem Coiffeur führt "Zuhause" auf die Strasse vor das Haus; hinein geht sie durch die Haustüre.
  if (typeof TNPL !== 'undefined') { const h0 = TNPL.home; TNPL.home = () => (G.f >= 4 && G.f <= 7 ? window.stEnter() : h0()); }

  // ----- Takt: Grösse, Tempo, Hund an der Leine, Blase, Ampel, Autos
  const lead = $('div', 'st-lead', FL); lead.innerHTML = '<svg width="1" height="1" style="overflow:visible;display:block"><path fill="none" stroke="#d6336c" stroke-linecap="round"/><circle r="3" fill="#d6336c"/></svg>';
  const leadP = lead.querySelector('path'), leadC = lead.querySelector('circle'), dparts = [...dog.children]; let on = false, dk = 1, last = performance.now();
  const dogScale = (k) => { if (Math.abs(k - dk) < 0.004) return; dk = k; dparts.forEach((e) => { e.style.transformOrigin = '50% 100%'; e.style.scale = k === 1 ? '' : k; }); };
  function tick(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (G.f === F) {
      on = true; const s = SC(G.y);
      G.scale = G.y >= FY0 ? 1 : s / (0.9 + (G.y - 640) / 110 * 0.14); G.strd = clamp(s / 0.9, 0.5, 1); G.spd = clamp(s / 0.9 * 1.32, 0.6, 1) * (CR ? (CRV ? 0.42 : 0.8) : 1);   // hinten etwas flotter, die Beine gehen passend schneller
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
            gx = clamp(G.x - G.face * 56 * k, ZX0 + 50, ZX1 - 50);
            if (!dOn && (D.x < ZX0 + 40 || D.x > ZX1 - 40)) gy = D.y;
          }
          D.goal = { x: gx, y: gy };
        }
      }
      DR = D.f === F && dogRoad(D.y);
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
      if (W) {
        wT += dt; setBub(L.ph === 4 ? 'g' : 'r');
        if (L.ph === 4 && L.t > 0.7 && L.t < 5 && !G.busy) { PC = { T: W, t: 0 }; W = null; }
        bub.style.left = G.x + 'px'; bub.style.top = G.y - 335 * s - 16 + 'px';
        const h = L.ph === 0 && wT > 0.7; if (h !== hint) { hint = h; paint(); }
        if (L.ph === 0 && !L.req) {
          hT += dt; const pl = sideOf(G.y) === 'f' ? PF : PB;
          if (wT > 12 && !G.busy) { hT = 0; ACT.stbtn(); }                                  // drückt niemand, drückt sie selber
          else if (wT > 5 && hT > 2.4) { hT = 0; fx('👆', pl.x, pl.y - 150 * pl.k, F, 1); }   // Finger zeigt auf den gelben Knopf
        }
      } else { setBub(''); if (hint) { hint = false; paint(); } }
      if (PC) {                                                        // bereit machen: sie am Platz, der Hund neben ihr, dann los
        PC.t += dt; const kk = Math.min(1, SC(G.y) / 0.9), ready = Math.hypot(G.tx - G.x, G.ty - G.y) < 2 && Math.hypot(G.x - PC.T.dir * 84 * kk - D.x, G.y - D.y) < 22;
        if ((ready && PC.t > 0.25) || PC.t > 3) cross(PC.T);
      }
    } else if (on) {
      on = false; dogView(''); CRV = false; G.scale = 1; G.spd = 1; G.strd = 0; W = null; PC = null; CT = null; CR = false; setBub(''); dogScale(1); lead.style.display = 'none'; if (hint) { hint = false; paint(); }
    }
    if (G.f === F) { lightStep(dt); carStep(dt); }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
  window.__x28 = { L, CARS, request, stGoTo, state: () => ({ ph: L.ph, car: L.car, ped: L.ped, W: !!W, PC: !!PC, CR, CRV, shown, dv: dvShown, side: sideOf(G.y), bub: bubS, hint, cars: CARS.length }), PF, PB, ZX0, ZX1 };
}
