/* extra39.js: Freunde (Stadt Schritt 5, letzter Teil).
   Klingeln bei den drei Häusern links vom Laden: nach der Schule kommt das Kind an die Türe und geht mit.
   Es läuft vor ihr her (der Hund hinter ihr), geht mit ihr über den Streifen, wartet vor Läden und Orten draussen,
   kommt mit in den Park und setzt sich auf der Wippe gegenüber. Noch einmal bei ihm klingeln oder nach Hause gehen = Tschüss.
   Braucht: extra28.js (ST.heel, ST.KID), extra31.js (SEE.fr, seat), extra36.js (Tagesablauf). Keine Sterne, kein Ton ausser der Klingel. */
(function () {
  const S = window.ST; if (!S || !MAN.fk1_wk_0 || typeof TN === 'undefined') return;
  const F = S.F, PF = 12, WIN = typeof WINTER !== 'undefined' && WINTER, X31 = window.__x31 || null;
  const FWK = (window.__x32 && window.__x32.FW) || null;
  const clampN = (v, a, b) => Math.max(a, Math.min(b, v));
  const HOMEF = [0, 1, 2, 3, 8, 9, 10];                              // im eigenen Haus ist der Freund nicht dabei
  const DOORS = [...S.FL.querySelectorAll('.st-door')].filter((d) => d.dataset.act === 'stbell').sort((a, b) => +a.dataset.x - +b.dataset.x).slice(0, 3);   // Haus 1..3 = Freund 1..3
  if (DOORS.length < 3) return;
  if (!TN.fr || typeof TN.fr.on !== 'number') TN.fr = { on: 0 };
  const FR = TN.fr, keep = () => tnSave();
  const pre = (n) => 'fk' + n + (WIN ? 'w' : '') + '_', POSES = ['wk_0', 'wk_1', 'wk_2', 'wk_3', 'cf_0', 'cf_1', 'cf_2', 'cf_3', 'cb_0', 'cb_1', 'cb_2', 'cb_3', 'sit'];
  const SZ = () => ({ 4: 1.19, 5: 1.24, 6: 1.045 }[K.n] || 0.96);   /* 5 Papa, 6 Bruder (familie.js) */
  const WITH = [6, 7, 12, 13, 14, 15, 16, 17, 18, 22], withF = (f) => f === F || f === PF || (K.n > 3 && WITH.includes(f) && window.__fa && window.__fa.on());   /* die Familie kommt auf Ausflügen auch mit hinein */
                         // ein Freund ist ein wenig kleiner als sie, Mama (4, extra50.js) ist grösser

  // ----- die Figur
  const el = $('div', 'fr-k', null), IM = {}, bub = $('div', 'ev-say fr-b', null);
  const K = { n: 0, x: 0, y: 0, face: 1, dist: 0, f: F, on: false, seat: false, bye: null, pose: '', still: 0, h: 300, bubT: 0, fade: false };
  S.KID = K;                                                         // die Autos und die Ampel achten auch auf ihn (K.on = er ist auf der Strassen-Etage)
  function dress(n) {
    el.innerHTML = ''; POSES.forEach((p) => {
      const nm = pre(n) + p, m = MAN[nm]; if (!m) return; const im = $('img', '', el); im.src = 'img/' + nm + '.webp'; im.alt = '';
      const ax = p === 'sit' ? 0.62 : (m.ax || 0.5); im.style.cssText = `left:${-ax * m.w}px;top:${-m.h}px;width:${m.w}px;height:${m.h}px`; IM[p] = im;
    });
    K.pose = '';
  }
  const show = (p) => { if (p === K.pose || !IM[p]) return; if (IM[K.pose]) IM[K.pose].style.display = 'none'; IM[p].style.display = 'block'; K.pose = p; };
  const say = (t, ms) => { bub.textContent = t; floors[K.f].appendChild(bub); bub.style.display = 'block'; K.bubT = (ms || 3000) / 1000; };
  const hush = () => { K.bubT = 0; bub.style.display = 'none'; };
  const ground = (f, y) => (f === F ? (S.sideOf(y) === 'b' ? clampN(y, S.BY0, S.BY1) : clampN(y, S.FY0, S.FY1)) : clampN(y, 640, 750));
  const road = (y) => y > 456 && y < 602;
  const nearX = (x) => { let b = null, bd = 1e9; S.XS.forEach((c) => { const d = Math.abs(x - (c.x0 + c.x1) / 2); if (d < bd) { bd = d; b = c; } }); return b; };
  const hOf = (f, y) => (f === F ? S.hAt(y) : 335 * (0.9 + (y - 640) / 110 * 0.14)) * SZ();

  function join(n, x, y) {
    K.n = n; K.seat = false; K.bye = null; K.fade = false; K.dist = 0; K.still = 1; dress(n);
    const f = G.f !== F && withF(G.f) ? G.f : F; K.f = f; floors[f].appendChild(el); el.style.opacity = ''; el.style.transition = '';
    if (x == null) { const out = withF(G.f); K.x = out ? G.x + 90 : -9999; K.y = ground(f, out ? G.y : 430); } else { K.x = x; K.y = y; }
    show('cf_1'); if (FR.on !== n) { FR.on = n; keep(); }
  }
  function leave() { K.n = 0; K.on = false; K.seat = false; K.bye = null; el.remove(); hush(); if (FR.on) { FR.on = 0; keep(); } }

  // ----- jeden Moment: wohin er geht und wie er aussieht
  function move(dt, f) {
    const st = f === F, k = st ? Math.min(1, S.SC(G.y) / 0.9) : 1, heel = st && !K.bye ? S.heel() : null;
    let gx, gy, vmax, pose = '';
    if (K.bye) { gx = K.bye.x; gy = K.bye.y; vmax = 250; }
    else if (!st && X31 && X31.SEE.on && f === PF && (K.n < 4 || (K.n === 6 && IM.sit))) {                             // Wippe: er setzt sich gegenüber
      if (K.seat) { const r = X31.seat(1, X31.SEE.a); const br = K.n === 6; K.x = r.x + (br ? 11 : 14); K.y = r.y + (br ? 65 : 80); K.face = 1; K.h = br ? 186 : 335 * SZ() * 0.66; show('sit'); return; }
      gx = X31.SX + 122; gy = 744; vmax = 330;
      if (Math.hypot(gx - K.x, gy - K.y) < 10) { K.seat = true; return; }
    } else if (heel) {                                               // am Rand und auf dem Streifen: dicht neben ihr, auf der anderen Seite als der Hund
      gx = clampN(G.x + heel.dir * (K.n === 4 || K.n === 5 ? 84 : 70) * k, heel.c.x0 + 34, heel.c.x1 - 34); gy = G.y - 2;
      if (Math.abs(gx - G.x) < 44 * k) gy = G.y - 9;                 // kein Platz daneben: einen halben Schritt dahinter
      vmax = 340 * (G.spd || 1);
    } else {
      gx = G.x + G.face * (K.n === 5 ? 156 : K.n === 4 ? 126 : 104) * k; if (!st && f !== PF && f !== 22) { gx = G.x - G.face * 140; if (gx < 70 || gx > maxX(f) - 70) gx = G.x + G.face * 140; }   /* in den Läden steht sie hinter ihr, damit nichts verdeckt ist */ gy = ground(f, G.y - 4 * k);
      if (st) {
        gx = clampN(gx, 50, S.WORLD - 50);
        if (S.sideOf(gy) === 'b') { const sg = S.BSEG[S.segOf(G.x)]; gx = clampN(gx, sg[0], sg[1]); }   // hinten gibt es nicht überall ein Trottoir
        if (road(K.y)) { const zc = nearX(K.x); gx = clampN(gx, zc.x0 + 34, zc.x1 - 34); }           // noch auf der Strasse: erst gerade vom Streifen herunter
      } else gx = clampN(gx, 60, maxX(f) - 60);
      const far = Math.hypot(gx - K.x, gy - K.y); vmax = 270 * (G.spd || 1) * (1 + Math.min(1, far / 110));   // holt auf, wenn sie sich umdreht
    }
    if (K.seat) { K.seat = false; K.x = X31.SX + 122; K.y = 744; }   // sie ist aufgestanden: er springt ab
    const dx = gx - K.x, dy = gy - K.y, dd = Math.hypot(dx, dy), dead = K.still > 0.2 ? 14 : 3;      // steht er, geht er erst wieder los, wenn sie wirklich weggeht
    if (dd > dead) {
      const stp = Math.min(dd, vmax * dt); K.x += dx / dd * stp; K.y += dy / dd * stp; if (Math.abs(dx) > 4) K.face = dx > 0 ? 1 : -1;
      K.dist += stp / Math.max(0.5, K.h / 322); K.still = 0;
      const fr = Math.floor(K.dist / 30) % 4;
      pose = heel && heel.v ? (heel.up ? 'cb_' : 'cf_') + fr : 'wk_' + fr;
    } else {
      K.still += dt;
      if (K.still > 0.2) pose = heel && heel.look && S.sideOf(K.y) === 'f' ? 'cb_1' : 'cf_1';       // am vorderen Rand schaut er wie sie zur Strasse
      if (K.bye && K.still > 0.25 && !K.fade) {                       // an seiner Türe: winken und hinein
        K.fade = true; if (!K.bye.quiet) { say('Tschüss! Bis bald.', 1900); fx('👋', K.x, K.y - K.h - 30, K.f, 1); }
        setTimeout(() => { el.style.transition = 'opacity .45s'; el.style.opacity = '0'; }, 1500); setTimeout(() => { if (K.fade) leave(); }, 2000);
      }
    }
    if (pose) { show(pose); if (pose[0] === 'c') K.face = 1; }
    K.h = hOf(f, K.y);
  }

  let last = performance.now(), prevF = G.f;
  function step(now) {
    const dt = clampN((now - last) / 1000, 0, 0.05); last = now; const f = G.f;
    if (FR.on && !K.n) join(FR.on);                                  // neu geladen: er ist noch dabei
    if (K.n) {
      if (HOMEF.includes(f)) leave();                                // sie ist zu Hause: er ist heimgegangen
      else if (withF(f)) {
        if (K.f !== f) { K.f = f; floors[f].appendChild(el); K.seat = false; K.bye = null; K.x = clampN(G.x + 90, 60, maxX(f) - 60); K.y = ground(f, G.y); hush(); }
        else if (!K.seat && !K.bye && Math.abs(K.x - G.x) > 760) { K.x = clampN(G.x + G.face * 100, 60, maxX(f) - 60); K.y = ground(f, G.y); }   // nach der Busfahrt steht er wieder bei ihr
        move(dt, f);
        if (K.n) {
          const s = K.h / 430; el.style.transform = `translate(${K.x.toFixed(1)}px,${K.y.toFixed(1)}px) scale(${(s * K.face).toFixed(4)},${s.toFixed(4)})`; el.style.zIndex = Math.round(K.y);
          if (!K.fade) { el.style.transition = girl.style.transition; el.style.opacity = girl.style.opacity; }       // im Bus ist auch er nicht zu sehen
        }
      }
      K.on = !!K.n && K.f === F && f === F;
      if (K.bubT > 0) { K.bubT -= dt; if (K.bubT <= 0) hush(); else { bub.style.left = K.x + 'px'; bub.style.top = K.y - K.h - 12 + 'px'; } }
    }
    prevF = f; requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
  if (X31 && X31.SEE) X31.SEE.fr = () => !!K.n && (K.n < 4 || (K.n === 6 && !!IM.sit)) && K.f === PF && !K.bye;

  // ----- klingeln
  const DY = () => TN.day || { ph: 1 }, night = () => typeof NIGHT !== 'undefined' && NIGHT;
  const bell0 = ACT.stbell; let RING = false;
  function atDoor(n, x, d, text, ms, then) {                          // das Kind steht kurz in der Türe
    const dh = +d.dataset.h || 150, ph = dh * 0.8, nb = sp(F, pre(n) + 'cf_1', x + 34, 407, ph, { z: 403, cls: 'q-nb' });
    requestAnimationFrame(() => nb.classList.add('on'));
    setTimeout(() => { if (FWK) FWK.say(F, x + 34, 400 - ph, text, false, ms - 400); }, 350);
    setTimeout(() => { nb.classList.remove('on'); setTimeout(() => nb.remove(), 500); if (then) then(); }, ms);
  }
  ACT.stbell = (x, d) => {
    const n = DOORS.indexOf(d) + 1, Q = window.__x37 && window.__x37.Q;
    if (!n || (Q && Q.par && Q.par.st === 1)) return bell0(x, d);    // andere Häuser, und das Paket geht vor
    S.stGoTo(x, 430, () => {
      G.face = 1; fx('🔔', x, 250, F, 2); sfx('tuerklingel');
      if (RING) return; RING = true;
      setTimeout(() => {
        RING = false; if (G.f !== F || Math.abs(G.x - x) > 40) return;
        if (K.n === n) {                                                                            // bei ihm selbst klingeln: zusammen hinein (ohne Zimmer: er geht heim)
          if (K.bye) return; const X40 = window.__x40;
          if (X40) { K.bye = { x: x + 40, y: S.BY0 + 2, quiet: true }; S.goIn(x, +d.dataset.h || 150, () => { leave(); X40.enter(n); }); } else K.bye = { x: x + 40, y: S.BY0 + 2 };
          return;
        }
        if (night() || DY().ph === 3) { fx('💤', x, 236, F, 3); return; }                           // am Abend schlafen alle
        if (DY().ph === 0) { lgToast('Niemand ist zu Hause.', 2600); setTimeout(() => fx('🏫', x, 236, F, 1), 500); return; }   // am Morgen sind sie in der Schule
        if (K.n) { atDoor(n, x, d, 'Hallo!', 2600); setTimeout(() => fx('👋', x + 34, 250, F, 1), 500); return; }                 // es kommt immer nur einer mit
        if (window.__x40) return pick(n, x, d);                                                     // mit Zimmern: sie wählt, draussen spielen oder hinein
        RING = true; atDoor(n, x, d, 'Hallo! Ich komme mit.', 2300, () => { RING = false; if (G.f === F && !K.n) { join(n, x + 44, S.BY0 + 4); fx('💗', x + 44, 250, F, 2); } });
      }, 1300);
    });
  };
  // Wahl an der Türe: 🌳 = er kommt mit nach draussen, 🧸 = sie geht zu ihm ins Zimmer. Ohne Tipp kommt er nach 9 Sekunden mit.
  let PICK = null;
  function pickEnd() { const p = PICK; if (!p) return null; PICK = null; RING = false; clearTimeout(p.t); p.els.forEach((e) => e.remove()); p.nb.classList.remove('on'); setTimeout(() => p.nb.remove(), 500); if (FWK) FWK.hush(); return p; }
  function pick(n, x, d) {
    const dh = +d.dataset.h || 150, ph = dh * 0.8, nb = sp(F, pre(n) + 'cf_1', x + 34, 407, ph, { z: 403, cls: 'q-nb' }); requestAnimationFrame(() => nb.classList.add('on'));
    const mk = (c, ch, px, cls) => { const e = $('div', 'fr-pick ' + cls, S.FL); e.textContent = ch; e.style.left = px + 'px'; e.style.top = '292px'; e.dataset.act = 'frpick'; e.dataset.x = x; e.dataset.c = c; return e; };
    RING = true; PICK = { n, x, d, nb, els: [mk('out', '🌳', x - 118, 'a'), mk('in', '🧸', x + 186, 'b')], t: setTimeout(() => { const p = pickEnd(); if (p && G.f === F && Math.abs(G.x - x) < 220 && !K.n) come(p); }, 9000) };
    setTimeout(() => { if (PICK && FWK) FWK.say(F, x + 34, 400 - ph, 'Hallo!', false, 8000); }, 350);
  }
  const come = (p) => { join(p.n, p.x + 44, S.BY0 + 4); fx('💗', p.x + 44, 250, F, 2); };
  ACT.frpick = (x, e) => {
    const c = e.dataset.c, p = pickEnd(); if (!p || G.f !== F || G.busy) return;
    if (c === 'in' && window.__x40) S.goIn(p.x, +p.d.dataset.h || 150, () => window.__x40.enter(p.n)); else if (!K.n) come(p);
  };
  // nach Hause: er sagt Tschüss (im Haus ist er dann nicht mehr dabei)
  const home0 = ACT.sthome;
  ACT.sthome = (x, d) => { if (K.n && K.n < 4 && K.on && !K.bye) { say('Tschüss!', 2200); fx('👋', K.x, K.y - K.h - 30, F, 1); } return home0(x, d); };

  window.__x39 = { K, FR, DOORS, join, leave, say, hush, pick: () => PICK, pose: () => K.pose, ring: (n) => ACT.stbell(+DOORS[n - 1].dataset.x, DOORS[n - 1]) };
})();
