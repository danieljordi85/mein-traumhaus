'use strict';
// ---------- Stadt, Schritt 4: der Park (Stockwerk 12) ----------
// Ein langer Weg durch vier Orte: Park (Hundewiese, Brunnen, Bank, Picknick), Weiher (Enten füttern),
// Waldrand (Hase, Fuchs, Eichhörnchen, Insekten, eine Hütte aus Ästen bauen) und Spielplatz (Rutsche, Schaukel, Wippe, Federtier,
// Kletterbogen, Sandkasten). Hinein geht es durch das Park-Tor an der Strasse, hinaus durch dasselbe Tor.
// Der Hund läuft hier frei mit. Im Winter: der Weiher ist gefroren (keine Enten), dafür Spuren im Schnee und ein Vogelhäuschen.
// Bilder: process36.py. Natur-Buch: extra30.js (window.__x30).
if (window.ST && MAN.pk_bg && floors[12] && window.__x30) (function () {
  const S = window.ST, X30 = window.__x30, F = 12, FL = floors[F], W = MAN.pk_bg.w, SM = MAN.pk_bg.seams, bell = S.bell, nm = S.nm;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), rnd = (a, b) => a + Math.random() * (b - a), wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const add = (n, x, y, h, o) => sp(F, nm(n), x, y, h, o);
  let PK = {}; try { PK = JSON.parse(localStorage.getItem('tha_pk') || '{}') || {}; } catch (_) {}
  PK.tr = PK.tr || {}; PK.hut = PK.hut || 0;
  const keep = () => { try { localStorage.setItem('tha_pk', JSON.stringify(PK)); } catch (_) {} };
  if (WINTER) FL.querySelectorAll('.panel img').forEach((im) => { im.src = im.getAttribute('src').replace(/(pk_bg\d)\.jpg$/, '$1_w.jpg'); });
  const here = () => G.f === F;

  // ----- kleine Helfer: an einen Ort gehen (auch während sie beschäftigt ist), etwas in der Hand tragen
  const go = (x, y, free) => new Promise((r) => { let d = false; const fin = () => { if (!d) { d = true; r(); } }; G.tx = clamp(x, 60, W - 60); G.ty = free ? y : clamp(y, 640, 750); G.then = fin; follow = true; setTimeout(fin, 9000); });
  const hG = () => 335 * (0.9 + (G.y - 640) / 110 * 0.14) * (G.scale || 1);
  const CARRY = [];
  const place = (c) => { const h = hG(), hx = G.x + (G.face >= 0 ? 1 : -1) * c.dx * h, hy = G.y - c.dy * h; c.e.style.left = hx - c.w / 2 + 'px'; c.e.style.top = (c.hang ? hy - c.h * 0.08 : hy - c.h / 2) + 'px'; c.e.style.zIndex = Math.round(G.y) + 2; };
  function carry(n, hpx, o = {}) { const m = MAN[n], w = hpx * m.w / m.h, e = $('img', 'pk-carry', FL); e.src = 'img/' + n + '.webp'; e.style.width = w + 'px'; e.style.height = hpx + 'px'; const c = { e, w, h: hpx, dx: o.dx === undefined ? 0.15 : o.dx, dy: o.dy === undefined ? 0.46 : o.dy, hang: !!o.hang }; CARRY.push(c); place(c); return c; }
  const drop = (c) => { const i = CARRY.indexOf(c); if (i >= 0) CARRY.splice(i, 1); c.e.remove(); };
  const pop = (el) => { el.classList.remove('boing'); void el.offsetWidth; el.classList.add('boing'); };

  // ----- Hinein und hinaus
  const gate = [...S.FL.querySelectorAll('.st-door')].find((e) => e.dataset.k === 'park');
  if (gate) { gate.dataset.act = 'pkin'; const s = gate.querySelector('.st-soon'); if (s) s.remove(); }
  ACT.pkin = (x) => S.goIn(x, 150, () => { if (!G.busy) tnGo(F, 262); });
  add('tn_pgate', 150, 556, 262, { act: 'pkout', z: 6 });
  ACT.pkout = (x) => walkTo(x + 6, 642, () => { if (G.busy || !here()) return; G.face = 1; CARRY.slice().forEach(drop); window.stEnter(S.DOOR.park); });

  // ----- Bäume (mit dem Natur-Buch): drei davon stehen dort, wo zwei Landschaften zusammenkommen
  [['st_tree1', 'linde', 648, 628, 540], ['st_tree2', 'ahorn', 1012, 628, 470], ['tn_chestnut', 'kastanie', SM[0], 631, 640], ['tn_oak', 'eiche', SM[1] + 14, 633, 660], ['tn_beech', 'buche', SM[2], 633, 640]].forEach(([n, k, x, y, h]) => {
    const d = add(n, x, y, h, { cls: 'pk-tree' });
    ['crown', 'trunk'].forEach((cls) => { const e = $('div', 'nb-zone ' + cls, d); e.dataset.act = 'pknb'; e.dataset.x = x; e.dataset.k = k; });
  });
  ACT.pknb = (x, el) => walkTo(x - 116, 648, () => { if (!here()) return; G.face = 1; X30.open(el.dataset.k); });

  // ===== Park: Hundewiese mit Ball, Trinkbrunnen, Bank, Picknick =====
  add('pk_dogsign', 316, 629, 150);
  const ball = add('tn_ball', 372, 704, 42, { act: 'pkball' }), B = { st: 0, x: 372, y: 704 }, BX0 = 250, BX1 = 1270;
  const ballPut = (x, y, lift = 0) => { B.x = x; B.y = y; ball.style.left = x - 21 + 'px'; ball.style.top = y - 42 - lift + 'px'; ball.style.zIndex = Math.round(y) + 1; ball.dataset.x = x; };
  ACT.pkball = () => {
    if (B.st || !here()) return;
    walkTo(B.x + (G.x < B.x ? -64 : 64), Math.min(750, B.y + 4), () => {
      if (B.st || !here()) return; const dir = B.x < BX0 + 260 ? 1 : B.x > BX1 - 260 ? -1 : (G.x < B.x ? 1 : -1);
      B.st = 1; B.t = 0; B.x0 = B.x; B.y0 = B.y; B.tx = clamp(B.x + dir * rnd(340, 560), BX0, BX1); B.ty = rnd(664, 742); sfx('ball_kick'); D.goal = { x: B.tx - dir * 20, y: B.ty };
    });
  };
  function ballTick() {
    if (!B.st) return;
    if (!here() || D.f !== F) { B.st = 0; if (D.goal && !D.goal.hide) D.goal = null; return; }
    if (B.st === 1) { B.t = Math.min(1, B.t + 0.045); const t = B.t; ballPut(B.x0 + (B.tx - B.x0) * t, B.y0 + (B.ty - B.y0) * t, Math.sin(t * Math.PI) * 220); if (t >= 1) { B.st = 2; sfx('ball_kick', { v: 0.4 }); } }
    else if (B.st === 2) { if (!D.goal || D.goal.hide) D.goal = { x: B.tx, y: B.ty }; if (Math.hypot(D.x - D.goal.x, D.y - D.goal.y) < 75) { B.st = 3; D.hop = 0.6; } }
    else if (B.st === 3) {
      const side = D.x < G.x ? -1 : 1; D.goal = { x: G.x + side * 120, y: Math.min(750, G.y + 14) }; ballPut(D.x + D.face * 62, D.y, 58);
      if (Math.hypot(D.x - D.goal.x, D.y - D.goal.y) < 75) { B.st = 0; D.goal = null; ballPut(clamp(D.x + D.face * 70, BX0, BX1), Math.min(748, D.y + 6)); D.hop = 1; fx('💗', D.x, D.y - 190, F, 3); sfx('hund_freut'); }
    }
  }
  setInterval(ballTick, 40);

  const tap = add('pk_tap', 474, 632, 152, { act: 'pktap' });
  ACT.pktap = (x) => walkTo(x - 92, 646, () => {                                       // sie trinkt, danach trinkt auch der Hund
    if (!here()) return; G.face = 1; if (WINTER) { fx('❄️', x - 20, 520, F, 2); sfx('ruetteln', { v: 0.4 }); pop(tap); return; }   // im Winter ist das Wasser abgestellt
    fx('💧', x - 20, 520, F, 3); sfx('haende', { d: 1.8 }); pop(tap);
    D.goal = { x: x + 86, y: 650 }; setTimeout(() => { if (here() && D.goal && D.goal.x === x + 86) { fx('💧', x + 60, 560, F, 2); bell(262, 0.025, 0.2); setTimeout(() => { if (D.goal && D.goal.x === x + 86) D.goal = null; }, 1500); } }, 1700);
  });
  add('st_bench', 830, 634, 152, { act: 'sit' }).sy = 676;            // sie sitzt VOR der Lehne auf der Bank, die Füsse auf dem Kiesweg (vorher stand die Bank vor ihr)
  if (!WINTER) {
    const pic = add('pk_picnic', 1190, 632, 104, { act: 'pkpic', z: 6 });
    ACT.pkpic = (x) => walkTo(x - 128, 644, () => { if (!here()) return; G.face = 1; fx('🍓', x - 40, 500, F, 2); sfx('biss'); pop(pic); });
  }

  // ===== Weiher: Enten und Schwan (nur im Sommer, im Winter ist der Weiher gefroren) =====
  const NEW = [['ente', 'b', 'nb_b_ente', 'Ente', 'Das ist eine Ente.'], ['erpel', 'b', 'nb_b_erpel', 'Erpel', 'Das ist ein Erpel. Er hat einen grünen Kopf.'], ['schwan', 'b', 'nb_b_schwan', 'Schwan', 'Das ist ein Schwan.'],
    ['biene', 'i', 'nb_i_biene', 'Biene', 'Das ist eine Biene. Sie sammelt Nektar.'], ['marienkaefer', 'i', 'nb_i_marienkaefer', 'Marienkäfer', 'Das ist ein Marienkäfer.'], ['schmetterling', 'i', 'nb_i_schmetterling', 'Schmetterling', 'Das ist ein Schmetterling.']];
  NEW.forEach(([k, kind, img, name, s]) => X30.add({ k, name, s, kind, img, at: null }));
  const small = (k, img, x, y, h, o = {}) => { const d = add(img, x, y, h, { act: 'pknbs', z: o.z, cls: 'nb-sp ' + (o.cls || '') }); d.dataset.k = k; return d; };
  ACT.pknbs = (x, el) => { const ax = el.pk ? clamp(el.pk.x, PX0, PX1) : x; walkTo(ax - 84, el.pk ? 644 : 648, () => { if (!here()) return; G.face = 1; X30.open(el.dataset.k); }); };
  const PX0 = 1500, PX1 = 2210, PY0 = 508, PY1 = 566, DUCKS = [], FEED = { t: 0, x: 0, on: false }, FEEDX = 1905;
  if (!WINTER) {
    [['ente', 'nb_b_ente', 1660, 546, 60], ['erpel', 'nb_b_erpel', 1830, 524, 62], ['ente', 'nb_b_entlein', 1600, 552, 34, 0], ['schwan', 'nb_b_schwan', 2070, 534, 104]].forEach(([k, img, x, y, h0, fol], i) => {
      const el = small(k, img, x, y, h0, { z: 3, cls: 'pk-duck' }), m = MAN[img]; el.style.transition = 'none';
      const d = { el, x, y, h0, r: m.w / m.h, dir: i % 2 ? -1 : 1, tx: x, ty: y, v: rnd(15, 24), next: 0, fol: fol === undefined ? null : fol, fo: [-80, 46, -24, 128][i], fy: [-8, -4, -2, -12][i], ph: rnd(0, 6) }; el.pk = d; DUCKS.push(d);
    });
    DUCKS.forEach((d) => { if (d.fol !== null) d.fol = DUCKS[d.fol]; });
    const bag = add('pk_duckfood', FEEDX, 641, 74, { act: 'pkfeed' });
    ACT.pkfeed = () => walkTo(FEEDX + 62, 642, async () => {                             // Futter nehmen, drei Hände voll ins Wasser werfen, die Enten kommen
      if (G.busy || FEED.on || !here()) return; G.busy = true; FEED.on = true; G.face = 1; const bv = S.backView && S.backView(true); if (!bv) G.face = -1;   // sie schaut zum Weiher (Rücken zu uns)
      bag.style.visibility = 'hidden'; const c = carry('pk_duckfood', 62, bv ? { dx: 0.185, dy: 0.5, hang: 1 } : { dx: 0.2, dy: 0.4, hang: 1 }); sfx('papier');
      D.goal = { x: G.x + 150, y: 676, tag: 'feed' };                                    // der Hund wartet auf dem Weg, nicht bei den Enten
      await wait(450);
      for (let n = 0; n < 3 && here(); n++) {
        const h = hG(), x0 = G.x - (bv ? 0.17 : 0.16) * h, y0 = G.y - 0.5 * h; FEED.x = bv ? G.x : G.x - 120; FEED.t = performance.now() + 9000;
        for (let i = 0; i < 10; i++) { const g = $('div', 'pk-grain', FL), dx = bv ? rnd(-120, 130) : rnd(-190, -40), dy = 556 + rnd(-10, 8) - y0; g.style.left = x0 + 'px'; g.style.top = y0 + 'px';
          g.animate([{ transform: 'translate(0,0)' }, { transform: `translate(${dx * 0.5}px,${Math.min(dy, 0) - 70}px)`, offset: 0.45 }, { transform: `translate(${dx}px,${dy}px)` }], { duration: 620 + i * 40, easing: 'linear', fill: 'forwards' }); setTimeout(() => g.remove(), 1700 + i * 40); }
        sfx('tropfen', { w: 0.6 }); sfx('ente', { w: 1, v: 0.8 }); await wait(950);
      }
      await wait(600); if (S.backView) S.backView(false); if (D.goal && D.goal.tag === 'feed') D.goal = null;
      drop(c); bag.style.visibility = ''; PK.fed = (PK.fed || 0) + 1; keep(); G.busy = false; FEED.on = false;
    });
  }
  function duckTick(now, dt) {
    const feeding = now < FEED.t;
    DUCKS.forEach((d) => {
      let tx, ty, v;
      if (d.fol && !feeding) { tx = d.fol.x - d.fol.dir * 56; ty = d.fol.y + 6; v = 34; }
      else if (feeding) { tx = clamp(FEED.x + d.fo, PX0, PX1); ty = PY1 + d.fy; v = 62; }
      else { if (now > d.next && d.arr) { d.tx = rnd(PX0, PX1); d.ty = rnd(PY0, PY1); d.arr = false; } tx = d.tx; ty = d.ty; v = d.v; }
      const dx = tx - d.x, dy = ty - d.y, dist = Math.hypot(dx, dy);
      if (dist > 3) { const st = Math.min(dist, v * dt); d.x += dx / dist * st; d.y += dy / dist * st; if (Math.abs(dx) > 4) d.dir = dx > 0 ? 1 : -1; d.mov = true; }
      else { d.mov = false; if (!d.arr) { d.arr = true; d.next = now + rnd(2500, 8000); } }
      const k = 0.8 + (d.y - PY0) / (PY1 - PY0) * 0.24, h = d.h0 * k, w = h * d.r, eat = feeding && !d.mov, bob = Math.sin(now / 520 + d.ph) * 1.6;
      d.el.style.left = d.x - w / 2 + 'px'; d.el.style.top = d.y - h + bob + 'px'; d.el.style.width = w + 'px'; d.el.style.height = h + 'px'; d.el.dataset.x = Math.round(d.x);
      d.el.im.style.transform = `scaleX(${d.dir}) rotate(${eat ? 10 + Math.sin(now / 170 + d.ph) * 9 : 0}deg)`;
      if (eat && Math.random() < dt * 0.35) sfx('ente', { v: 0.35, r: d.h0 > 90 ? 0.85 : 1.1 });                // leises Schnattern
    });
  }
  DUCKS.forEach((d) => { d.arr = true; });

  // ===== Waldrand: Hase, Fuchs, Eichhörnchen, Insekten, Hütte aus Ästen =====
  const hare = small('hase', 'nb_a_hase', 2905, 631, 74, { cls: 'pk-hare' }), fox = small('fuchs', 'nb_a_fuchs', 3330, 626, 104);
  if (WINTER) { if (!PK.tr.hase) hare.classList.add('pk-hid'); if (!PK.tr.fuchs) fox.classList.add('pk-hid'); }   // im Winter findet sie zuerst die Spur
  if (!WINTER) { small('biene', 'nb_i_biene', 3232, 602, 34, { cls: 'pk-bee' }); small('marienkaefer', 'nb_i_marienkaefer', 3190, 452, 26, { z: 5 }); small('schmetterling', 'nb_i_schmetterling', 3400, 400, 46, { cls: 'pk-fly' }); }   // der Marienkäfer sitzt auf dem Baumstrunk
  // Eichhörnchen: sitzt, rennt ein Stück weiter, sitzt wieder
  const sq = $('div', 'sp nb-sp pk-sq', FL), SQ = { x: 3070, to: 3070, dir: 1, next: 0, run: false, spots: [3070, 3140, 3440, 3520, 2990] }; sq.dataset.act = 'pknbs'; sq.dataset.k = 'eichhorn'; sq.dataset.x = SQ.x;
  sq.innerHTML = `<img class="s0" src="img/${nm('nb_a_eichhorn')}.webp" alt=""><img class="s1" src="img/pk_sq1.webp" alt=""><img class="s2" src="img/pk_sq2.webp" alt="">`; sq.style.cssText = `left:${SQ.x - 55}px;top:${614 - 70}px;width:110px;height:70px;z-index:612`;
  function sqTick(now, dt) {
    if (!SQ.run) { if (now > SQ.next && XO !== 'nb') { if (SQ.next) { let t; do { t = SQ.spots[Math.floor(Math.random() * SQ.spots.length)]; } while (t === SQ.to); SQ.to = t; SQ.dir = t > SQ.x ? 1 : -1; SQ.run = true; } else SQ.next = now + rnd(5000, 9000); } }
    else { SQ.x += SQ.dir * 240 * dt; if ((SQ.to - SQ.x) * SQ.dir <= 0) { SQ.x = SQ.to; SQ.run = false; SQ.next = now + rnd(6000, 11000); } sq.style.left = SQ.x - 55 + 'px'; sq.dataset.x = Math.round(SQ.x); }
    const c = SQ.run ? 'r' + (Math.floor(now / 110) % 2) : ''; if (sq.dataset.c !== c) { sq.dataset.c = c; sq.className = 'sp nb-sp pk-sq ' + c; sq.style.transform = `scaleX(${SQ.run ? SQ.dir : 1})`; }
  }
  // Hütte: drei Haufen Äste holen, mit jedem wächst die Hütte; in der fertigen Hütte kann sie sitzen
  const HX = 2690, HY = 635, huts = [1, 2, 3].map((i) => { const d = add('pk_hut' + i, HX, HY, 372, i === 3 ? { act: 'pkhut' } : {}); d.classList.add('pk-hut'); return d; });
  const hutShow = () => huts.forEach((d, i) => d.classList.toggle('on', PK.hut === i + 1)); hutShow();
  huts[2].sx = HX + 6; huts[2].sy = HY + 4; huts[2].ss = 0.66;
  const piles = [[2965, 718], [3345, 744], [3530, 702]].map(([x, y], i) => { const d = add('pk_sticks', x, y, 46, { act: 'pkstick', z: 7 }); d.classList.add('nb-sp'); if (i < PK.hut) d.style.display = 'none'; return d; });
  ACT.pkstick = (x, el) => walkTo(x - 58, Math.min(750, +el.style.top.replace('px', '') + 62), async () => {
    if (G.busy || !here() || el.style.display === 'none' || PK.hut >= 3) return; G.busy = true; G.face = 1; el.style.display = 'none'; const c = carry('pk_sticks', 34, { dx: 0.12, dy: 0.42 }); sfx('kloetze');
    await wait(350); await go(HX + 150, 652); G.face = -1; await wait(250); drop(c);
    if (here()) { PK.hut = Math.min(3, PK.hut + 1); keep(); hutShow(); pop(huts[PK.hut - 1]); sfx('kloetze'); sfx('blaetter', { w: 0.1 }); if (PK.hut === 3) { bell(392, 0.03, 0.5, 0.3); fx('✨', HX, 330, F, 3); } }
    G.busy = false;
  });
  ACT.pkhut = (x, el) => walkTo(HX + 8, 648, () => { if (!here()) return; G.sit = el; G.sy = G.y; fx('💗', HX, 300, F, 1); D.goal = { x: HX + 128, y: 650, tag: 'hut' }; });

  // ===== Spielplatz: Federtier, Kletterbogen, Sandkasten, Wippe (Rutsche und Schaukel stehen schon in game.js) =====
  const RX = 3762, RY = 651, RH = 188, rider = add('pk_rider', RX, RY, RH, { act: 'pkride', z: 630 }); rider.im.style.transformOrigin = '53% 97%';   // z etwas tiefer: so sitzt sie vor dem Sattel
  ACT.pkride = (x, el) => walkTo(RX - 84, 660, () => { if (!here()) return; G.sit = el; G.sy = G.y; RIDE.t0 = performance.now(); });
  const RIDE = { t0: 0 };
  const AX = 4492, AY = 651, arch = add('pk_arch', AX, AY, 150, { act: 'pkarch', z: 520 }); let CLIMB = false;
  ACT.pkarch = () => walkTo(AX - 132, 655, async () => {                                 // über den Bogen klettern: hinauf, oben kurz stehen, hinunter
    if (G.busy || !here()) return; G.busy = true; CLIMB = true; sfx('leiter'); sfx('leiter', { w: 0.5 }); sfx('leiter', { w: 1 });
    await go(AX - 70, AY - 62, 1); await go(AX, AY - 118, 1); G.face = 1; fx('💗', AX, AY - 420, F, 1); await wait(650); await go(AX + 70, AY - 62, 1); await go(AX + 132, 655, 1);
    CLIMB = false; G.scale = 1; G.busy = false;
  });
  const sand = add('pk_sand', 3868, 757, 104, { act: 'pksand' });
  ACT.pksand = (x) => walkTo(x - 118, 750, () => { if (!here()) return; G.face = 1; fx(WINTER ? '⛄' : '🏰', x, 560, F, 1); sfx(WINTER ? 'schritt_schnee' : 'schaufel'); sfx(WINTER ? 'schritt_schnee' : 'schaufel', { w: 0.5 }); pop(sand); });
  // Wippe: sie sitzt links, der Hund springt auf den anderen Sitz
  const SX = 4572, SY = 738, mt = MAN[nm('pk_seesaw_t')], SK = 228 / mt.w, SWd = 228, SHt = mt.h * SK, PVX = SX - SWd / 2 + mt.px * SWd, PVY = SY - SHt + mt.py * SHt;
  const see = $('div', 'sp pk-see', FL); see.style.cssText = `left:${SX - SWd / 2}px;top:${SY - SHt}px;width:${SWd}px;height:${SHt}px;z-index:700`; see.dataset.act = 'pksee'; see.dataset.x = SX;
  see.innerHTML = `<img class="t" src="img/${nm('pk_seesaw_t')}.webp" alt=""><img src="img/${nm('pk_seesaw_b')}.webp" alt="">`; const board = see.firstChild; board.style.transformOrigin = `${mt.px * 100}% ${mt.py * 100}%`;
  const SEE = { on: false, a: 0, t0: 0 };
  ACT.pksee = () => walkTo(SX - 150, 744, () => { if (!here()) return; G.sit = see; G.sy = G.y; SEE.on = true; SEE.t0 = performance.now(); D.goal = { x: SX + 86, y: SY - 2, tag: 'see' }; });
  const seat = (side, a) => { const r = a * Math.PI / 180, vx = side * 0.385 * SWd, vy = -0.2 * SHt; return { x: PVX + vx * Math.cos(r) - vy * Math.sin(r), y: PVY + vx * Math.sin(r) + vy * Math.cos(r) }; };
  function playTick(now) {
    // Federtier
    const ride = G.sit === rider, ra = ride ? Math.sin((now - RIDE.t0) / 300) * 8 : 0; rider.im.style.transform = ra ? `rotate(${ra}deg)` : '';
    if (ride) { const r = ra * Math.PI / 180, R = RH * 0.5; rider.sx = RX - 8 + Math.sin(r) * R; rider.sy = RY - R * Math.cos(r) + RH * 0.44; rider.ss = 0.7; rider.sf = 1;
      const po = window.__po; rider.po = 'po_rs'; if (po && po.has('po_rs')) { const q = RH * 0.53; rider.sx = RX - 10 + Math.sin(r) * q; rider.sy = RY - q * Math.cos(r); rider.ss = 0.78; po.pz(640); gin.style.rotate = ra + 'deg'; RIDE.r = 1; } }   /* sie sitzt im Sattel und wippt mit */
    else if (RIDE.r) { RIDE.r = 0; gin.style.rotate = ''; if (window.__po) window.__po.pz(0); }
    // Wippe
    if (SEE.on && G.sit !== see) { SEE.on = false; if (D.goal && D.goal.tag === 'see') D.goal = null; D.y = Math.min(750, Math.max(D.y, 700)); }   // sie steht auf: der Hund springt ab und kommt wieder mit
    if (D.goal && D.goal.tag === 'hut' && G.sit !== huts[2]) D.goal = null;                // sie verlässt die Hütte: der Hund kommt wieder mit
    const target = SEE.on ? Math.sin((now - SEE.t0) / 620) * 9 - 0.01 : 9; SEE.a += (target - SEE.a) * 0.18; board.style.transform = `rotate(${SEE.a}deg)`;       // ohne Kinder liegt das Brett rechts auf
    if (SEE.on) {
      const l = seat(-1, SEE.a), r = seat(1, SEE.a); see.sx = l.x + 4; see.sy = l.y + 74; see.ss = 0.66; see.sf = 1;
      if (window.__po && window.__po.has('po_rs')) { see.po = 'po_rs'; see.sx = l.x - 2; see.sy = l.y - 4; see.ss = 0.68; window.__po.pz(720); gin.style.rotate = SEE.a + 'deg'; SEE.r = 1; } else see.po = '';
      if (SEE.fr && SEE.fr()) { SEE.dog = false; if (D.goal && D.goal.tag === 'see') D.goal = null; }   // ein Freund ist dabei: er sitzt gegenüber (extra39.js), der Hund schaut zu
      else if (Math.hypot(D.x - (SX + 86), D.y - (SY - 2)) < 90 || SEE.dog) { SEE.dog = true; D.x = r.x + 6; D.y = r.y + 30; D.face = -1; D.goal = { x: D.x, y: D.y, tag: 'see' }; }
    } else { SEE.dog = false; if (SEE.r) { SEE.r = 0; gin.style.rotate = ''; if (window.__po) window.__po.pz(0); } }
    if (CLIMB) G.scale = 0.93 / (0.9 + (G.y - 640) / 110 * 0.14);
  }

  // ===== Winter: Spuren im Schnee und das Vogelhäuschen =====
  if (WINTER) {
    const CARDS = [{ img: 'nb_a_hase', k: 'hase' }, { img: 'nb_a_fuchs', k: 'fuchs' }, { img: nm('nb_b_amsel'), k: 'vogel' }, { img: 'dog_1', k: 'hund' }];
    const ANS = { hase: 'Das war ein Hase.', fuchs: 'Das war ein Fuchs.', vogel: 'Das war ein Vogel.', hund: 'Das war ein Hund.' };
    const birdAt = (img, k, x, y, h) => { const d = small(k, img, x, y, h, { z: 640, cls: 'pk-in' }); return d; };
    let amsel = null; const showAmsel = () => { if (!amsel) amsel = birdAt('nb_b_amsel', 'amsel', 1075, 640, 46); };
    if (PK.tr.vogel) showAmsel();
    [['vogel', 1082, 712], ['hund', 566, 716], ['hase', 2800, 708], ['fuchs', 3205, 714]].forEach(([k, x, y]) => {
      const d = add('pk_tr_' + k, x, y, 92, { act: 'pktrack', z: 5 }); d.classList.add('pk-track'); d.dataset.k = k;
    });
    ACT.pktrack = (x, el) => walkTo(x - 96, 700, () => {
      if (!here()) return; G.face = 1; const k = el.dataset.k, cards = [CARDS.find((c) => c.k === k), ...CARDS.filter((c) => c.k !== k).sort(() => Math.random() - 0.5).slice(0, 2)].sort(() => Math.random() - 0.5);
      X30.ask({ pic: 'pk_tr_' + k, q: 'Wer ist hier gelaufen?', cards, right: k, s: ANS[k], done: () => {
        PK.tr[k] = 1; keep();
        if (k === 'hase') hare.classList.remove('pk-hid'); if (k === 'fuchs') fox.classList.remove('pk-hid'); if (k === 'vogel') showAmsel(); if (k === 'hund') setTimeout(() => { D.hop = 1; fx('💗', D.x, D.y - 190, F, 2); }, 900);
      } });
    });
    // Vogelhäuschen füllen: die Vögel kommen
    const FDX = 1168, feeder = add('pk_feeder', FDX, 633, 236, { act: 'pkseed' }), seedBag = add('pk_seed', FDX + 96, 637, 82, { act: 'pkseed' }); let fedNow = false;
    ACT.pkseed = () => walkTo(FDX + 150, 647, async () => {
      if (G.busy || !here()) return; G.busy = true; G.face = -1; seedBag.style.visibility = 'hidden'; const c = carry('pk_seed', 62, { dx: 0.2, dy: 0.42, hang: 1 }); sfx('papier');
      await wait(350); await go(FDX + 84, 646); G.face = -1; await wait(300);
      for (let i = 0; i < 5; i++) { const g = $('div', 'pk-grain', FL); g.style.left = FDX + 30 + 'px'; g.style.top = 633 - 150 + 'px'; g.animate([{ transform: 'translate(0,-10px)' }, { transform: `translate(${rnd(-36, -8)}px,${rnd(14, 30)}px)` }], { duration: 420 + i * 60, fill: 'forwards' }); setTimeout(() => g.remove(), 1100); }
      sfx('futter'); pop(feeder); await wait(700); drop(c); seedBag.style.visibility = ''; G.busy = false;
      if (!fedNow) { fedNow = true; [['nb_b_meise', 'meise', FDX - 44, 633 - 148, 40], ['nb_b_spatz', 'spatz', FDX + 52, 633 - 150, 40], ['nb_b_rotkehlchen', 'rotkehlchen', FDX - 78, 641, 44]].forEach(([img, k, x, y, h], i) => setTimeout(() => { birdAt(img, k, x, y, h); sfx('vogel', { v: 0.8 }); }, 900 + i * 1100)); }
    });
  }

  // ----- Takt
  let last = performance.now();
  (function tick(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (here()) { duckTick(now, dt); sqTick(now, dt); playTick(now); if (CARRY.length) CARRY.forEach(place); }
    else if (window.BACKV && S.backView && G.f !== S.F) S.backView(false);
    else if (CARRY.length) CARRY.slice().forEach(drop);
    requestAnimationFrame(tick);
  })(last);

  window.__x31 = { PK: () => PK, DUCKS, FEED, SQ, B, SEE, seat, SY, enter: (x) => tnGo(F, x || 262), HX, SX, RX, AX, FEEDX };
})();
