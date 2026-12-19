/* Türen-Muster im Erdgeschoss (Abenteuer-Fassung, Probe zum Ausprobieren)
   Das Erdgeschoss hat drei Zimmer: Wohnzimmer | Eingang (Aquarium, Lift, Haustüre) | Küche (und dahinter wie bisher der Garten).
   Dazwischen stehen zwei Wände mit offener Türe (Bilder tw_a_*, tw_b_* aus process56.py). Kein Möbel wurde verschoben.
   - Das Bild hält an der Wand an (game.js fragt window.__camLim). Geht sie durch die Türe, gilt das nächste Zimmer und das Bild schiebt hinüber.
   - Die Wand steht näher beim Betrachter als die Rückwand. Darum wandert sie beim Hinüberschieben schneller als das Zimmer (wie ein Ding im Vordergrund):
     vom einen Zimmer aus steht sie am rechten Bildrand, vom anderen aus am linken. So verdeckt sie in keinem Zimmer ein Möbel dieses Zimmers,
     und durch die Öffnung sieht man schon ein Stück vom nächsten Zimmer.
   - Jede Wand besteht aus zwei Hälften: Wandstück mit Rahmen (liegt hinter ihr, wenn sie im Zimmer davor steht) und Türflügel (liegt immer vor ihr).
   - Durch eine Türe geht man hinten an der Wand: nahe bei der Türe wird ihre Lauf-Höhe begrenzt (window.__walkFix), auch die vom Hund.
   - Tipp auf Wand oder Türflügel = sie geht durch die Türe. Die Öffnung ist frei: dort trifft der Tipp, was man dahinter sieht.
   Test-Schalter: localStorage th_twoff = 1 oder window.TWOFF: keine Wände, alles wie bisher. Haken: window.__tw. */
(function () {
  /* Daniel 15.12.2026: die Wände mit Türen gefallen so nicht (Wand bewegt sich, sie läuft hinter dem Flügel durch). Darum AUS, ausser th_twon = 1 oder window.TWON (nur für Tests). */
  let OFF = !window.TWON; try { if (localStorage.getItem('thpa_twon')) OFF = false; if (localStorage.getItem('thpa_twoff')) OFF = true; } catch (_) {}
  if (OFF || !MAN.tw_a_l || !MAN.tw_b_l) return;
  const F = 0, TOP = -6, H = 680, LY = 656, Z0 = 600, Z1 = 800, NAME = ['1 · Salon', '1 · Wejście', '1 · Kuchnia'];
  /* lf: auf welcher Seite der Türflügel hängt (1 rechts, -1 links). xl: Platz der Wand, wenn man im linken Zimmer steht. xe: Platz vom rechten Zimmer aus. */
  const mk = (k, lf, xl, xe) => {
    const ml = MAN[k + '_l'], mr = MAN[k + '_r'], t = ml.tw, W = H * t.full, d = { k, lf, xl, xe, W, o0: W * t.o0, o1: W * t.o1, off: W * mr.tw.off, X: -1, zs: 0 };
    d.cL = xl + W - 1024; d.cE = xe;                       /* Bild-Grenzen: linkes Zimmer bis cL, rechtes Zimmer ab cE */
    d.R = xl + d.o0 + 40; d.Lf = xe + d.o1 - 40;           /* Schwellen: nach rechts gehend ist sie ab R im rechten Zimmer, nach links gehend ab Lf im linken */
    return d;
  };
  const A = mk('tw_a', 1, 2200, 1907), B = mk('tw_b', -1, 3436, 3146), DO = [A, B];
  const fl = floors[F]; fl.classList.add('tw-on'); $('div', 'tw-seam', fl);
  DO.forEach((d, i) => {
    d.el = ['_l', '_r'].map((s) => { const n = d.k + s, m = MAN[n], w = H * m.w / m.h, e = sp(F, n, w / 2, TOP + H, H, { act: 'twdoor', z: Z1, cls: 'tw' }); e.dataset.k = i; return e; });
    d.strip = d.el[d.lf > 0 ? 0 : 1];
  });
  const lims = () => [[0, A.cL], [A.cE, B.cL], [B.cE, maxX(F) - 1024]];
  const mid = (d) => (d.R + d.Lf) / 2, roomAt = (x) => (x < mid(A) ? 0 : x < mid(B) ? 1 : 2);
  const step = (r, x) => { for (let i = 0; i < 3; i++) { if (r === 0 && x > A.R) r = 1; else if (r === 1 && x < A.Lf) r = 0; else if (r === 1 && x > B.R) r = 2; else if (r === 2 && x < B.Lf) r = 1; else break; } return r; };
  const seenX = (i, r) => (i === 0 ? (r === 0 ? A.xl : A.xe) : (r <= 1 ? B.xl : B.xe));   /* wo Wand i steht, wenn das Bild im Zimmer r ruht */
  /* u: Weg quer durch die Wand, von der äusseren Kante des Wandstücks (0) bis zur äusseren Kante des Flügels (W) */
  const uOf = (d, X, x) => (d.lf > 0 ? x - X : X + d.W - x), xOf = (d, X, u) => (d.lf > 0 ? X + u : X + d.W - u);
  const oA = (d) => (d.lf > 0 ? d.o0 : d.W - d.o1), oB = (d) => (d.lf > 0 ? d.o1 : d.W - d.o0);   /* Öffnung von a bis b, Flügel von b bis W */
  const hidIn = (x, r) => DO.some((d, i) => { const u = uOf(d, seenX(i, r), x); return u > oB(d) - 25 && u < d.W + 50; });   /* stünde sie im Zimmer r hinter einem Türflügel? */
  /* in welchem Zimmer steht sie nach einem Sprung (Lift, Haustüre, neu geladen)? Zwischen den Schwellen einer Türe passen zwei Zimmer:
     es gilt das gemerkte, sonst das, in dem man sie sieht */
  const pick = (x, pref) => { const c = [pref, roomAt(x), 0, 1, 2].filter((r) => r === 0 || r === 1 || r === 2).filter((r) => step(r, x) === r); return c.find((r) => !hidIn(x, r)) ?? c[0] ?? roomAt(x); };
  const keep = () => { try { localStorage.setItem('thpa_twroom', room); } catch (_) {} };
  let stored = -1; try { const v = localStorage.getItem('thpa_twroom'); if (v !== null) stored = +v; } catch (_) {}
  let room = pick(G.x, stored), lastF = -1, lastX = G.x, first = true;
  const lim1 = (d, X, x) => {
    const u = uOf(d, X, x), a = oA(d);
    if (u < -30 || u > d.W + 105) return 750;
    if (u < a - 10) return 750 - (750 - LY) * (u + 30) / (a + 20);
    if (u <= d.W + 15) return LY;
    return LY + (750 - LY) * (u - d.W - 15) / 90;
  };
  const lim = (x) => Math.min(lim1(A, A.X, x), lim1(B, B.X, x));
  const hid = (x, pad) => DO.some((d) => { const u = uOf(d, d.X, x); return u > oB(d) - 25 - pad && u < d.W + 50 + pad; });   /* hinter dem Türflügel sieht man sie nicht */
  /* der Hund kann auch hinter dem Wandstück stehen, wenn man die Wand vom anderen Zimmer aus sieht (dann liegt es vorne) */
  const dogHid = (x) => hid(x, 20) || DO.some((d) => { const u = uOf(d, d.X, x); return d.zs === Z1 && u > -60 && u < oA(d) + 30; });
  /* ein Ziel hinter dem Türflügel wird daneben gelegt: in die Öffnung oder vor den Flügel (gerechnet für das Zimmer, in dem sie dann steht) */
  const snap = (x) => {
    for (let n = 0; n < 3; n++) {
      const r = step(room, x); let x2 = x;
      DO.forEach((d, i) => { const X = seenX(i, r), u = uOf(d, X, x2), b = oB(d); if (u > b - 25 && u < d.W + 50) x2 = xOf(d, X, u < (b + d.W) / 2 ? b - 62 : d.W + 56); });
      if (x2 === x) break; x = x2;
    }
    return x;
  };
  { const w0 = walkTo; walkTo = function (x, y, then) { if (G.f === F && !G.busy && typeof x === 'number' && x < WW) x = snap(x); return w0(x, y, then); }; }
  ACT.twdoor = (x, el) => { const d = DO[+el.dataset.k]; if (!d || G.f !== F) return; const left = d === A ? room === 0 : room <= 1; walkTo(left ? d.R + 75 : d.Lf - 75, 664); };
  /* Aquarium: sie stellt sich rechts daneben (links steht jetzt die Türe) */
  if (typeof aqv !== 'undefined' && typeof aqStart === 'function') ACT.fish = (x) => walkTo(x + 150, 700, () => { G.face = -1; xOpen('aqua', aqv, x, aqStart); });
  const label = () => { FNAME[F] = NAME[room]; setFloorLabel(); };
  const place = (cam) => DO.forEach((d) => {
    const t = Math.max(0, Math.min(1, (cam - d.cL) / (d.cE - d.cL))), X = Math.round(d.xl + (d.xe - d.xl) * t);
    if (X !== d.X) { d.X = X; d.el[0].style.left = X + 'px'; d.el[1].style.left = X + d.off + 'px'; }
    const zs = (d.lf > 0 ? t < 0.5 : t > 0.5) ? Z0 : Z1; if (zs !== d.zs) { d.zs = zs; d.strip.style.zIndex = zs; }
  });
  window.__camLim = () => (G.f === F ? lims()[room] : null);
  window.__camTick = (cam) => {
    if (G.f !== F) { lastF = G.f; return cam; }
    const jump = lastF !== F || Math.abs(G.x - lastX) > 260, r0 = room; lastF = F; lastX = G.x;
    room = jump ? pick(G.x, first ? room : -1) : step(room, G.x); first = false;
    const lm = lims()[room];
    if (jump) cam = Math.max(lm[0], Math.min(lm[1], cam));                       /* neu im Stockwerk: das Bild steht gleich richtig */
    else if (!follow && (cam < lm[0] - 1 || cam > lm[1] + 1)) follow = true;     /* sie ist im nächsten Zimmer: das Bild kommt mit */
    if (jump || room !== r0) { label(); keep(); }
    place(cam); return cam;
  };
  window.__walkFix = () => {
    if (G.f !== F || A.X < 0) return;
    if (!G.sit && !G.use) { const l = lim(G.x); if (G.y > l) G.y = l; const lt = lim(G.tx); if (G.ty > lt) G.ty = lt; }
    if (D.f !== F || dog.parentNode !== fl) return;
    const ld = lim(D.x) + 14; if (D.y > ld) D.y = ld;
    if (G.busy || (D.goal && !D.goal.tw)) return;
    /* der Hund wartet nie hinter dem Türflügel und läuft bei der Türe auch hinten an der Wand */
    const hx0 = G.x - G.face * 170, hx1 = window.__dogX ? window.__dogX(hx0) : hx0; let hx = hx1;
    if (dogHid(hx)) { const alt = [G.x + G.face * 150, G.x - G.face * 80, G.x + G.face * 80].find((v) => !dogHid(v)); if (alt !== undefined) hx = alt; }
    const ty = Math.min(750, G.y + 12), l2 = lim(hx) + 14;
    if (hx !== hx1 || l2 < ty) D.goal = { x: hx, y: Math.min(ty, l2), tw: 1 }; else if (D.goal) D.goal = null;
  };
  place(Math.max(lims()[room][0], Math.min(lims()[room][1], G.x - 512))); label();
  window.__tw = { F, A, B, DO, H, LY, room: () => room, lims, lim, hid, dogHid, hidIn, pick, snap, step, roomAt, seenX };
})();
