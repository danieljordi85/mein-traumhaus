'use strict';
/* Planetarium: die acht Stationen in der Halle (nur Abenteuer-Fassung). Das Gerüst (Fahrt, Vorplatz, Halle) ist extra51.js.
   Regeln wie im ganzen Spiel: Dinge werden mit dem Finger gezogen, Zahlen auf dem Zahlenfeld getippt, Raten bringt nichts,
   Hilfen verraten die Lösung nicht, Lernen gibt keine Sterne: das Ergebnis ist sichtbar (Planeten kreisen, Rakete startet).
   1 Bahnen: acht Planeten auf ihre Bahn ziehen.            5 Sternbilder: Sterne mit dem Finger verbinden.
   2 Grössen: Planeten der Grösse nach aufstellen.           6 Waage: einen Planeten ins Fenster ziehen, die Waage zeigt das Gewicht dort.
   3 Tag und Nacht: die Erde drehen, die Lampe ist die Sonne. 7 Rakete: rückwärts zählen von zehn bis null.
   4 Mond: die Mondformen in die richtige Reihenfolge legen.  8 Kuppel: Sternenhimmel anschauen, am Ende gibt es die Sternkarte.
   Bilder: process51.py (bestellt) und process52.py (gerechnet: Weltkarte, Mondformen, Foto). */
(function () {
  const PLX = window.__pl, FK = window.__fk;
  if (!PLX || !FK || !MAN.pl_c_bahn || !MAN.pl_m0 || !window.ST) return;
  const bell = window.ST.bell, FW = window.__x32.FW, pop = FW.pop, FH = PLX.FH, PL = PLX.PL;
  const good = () => { bell(523, 0.03, 0.3); bell(659, 0.03, 0.4, 0.16); }, bad = () => { tone(196, 0.16, 'triangle', 0.05); };
  const shuf = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const mixed = (a) => { let s = shuf(a), n = 0; while (n++ < 20 && s.every((v, i) => v === a[i])) s = shuf(a); return s; };
  const dayN = () => (TN.day && TN.day.n) || 1, RAD = Math.PI / 180;
  const T = {
    b1: 'Acht Planeten kreisen um die Sonne. Zieh jeden Planeten auf seine Bahn.',
    b2: 'Der Merksatz hilft dir. Jedes Wort beginnt wie ein Planet.',
    b3: 'Mein Vater erklärt mir jeden Sonntag unseren Nachthimmel.',
    b4: 'Geschafft! So kreisen die Planeten um die Sonne.',
    g1: 'Die Planeten sind verschieden gross. Stell sie der Grösse nach auf: links den kleinsten.',
    g2: 'Vergleiche immer zwei Planeten. Welcher ist kleiner?',
    g3: 'Richtig! Merkur ist der kleinste Planet und Jupiter der grösste.',
    t1: 'Die Lampe ist die Sonne. Dreh die Erde mit dem Finger.',
    t2: 'Das kleine Haus zeigt, wo wir wohnen. Dreh die Erde, bis bei uns Nacht ist.',
    t3: 'Jetzt ist bei uns Nacht. Die Sonne scheint auf die andere Seite der Erde.',
    t4: 'Dreh weiter, bis bei uns wieder Tag ist.',
    t5: 'Guten Morgen! Die Erde dreht sich, darum gibt es Tag und Nacht.',
    m1: 'Der Mond sieht jede Nacht ein wenig anders aus. Leg die Monde in die richtige Reihenfolge.',
    m2: 'Zuerst wächst der Mond von rechts, bis er ganz rund ist. Dann nimmt er wieder ab.',
    m3: 'Richtig! Von Neumond zu Neumond dauert es etwa vier Wochen.',
    s1: 'Manche Sterne bilden zusammen ein Bild. Verbinde die Sterne mit dem Finger wie auf der Karte.',
    s2: 'Das ist der Grosse Wagen.',
    s3: 'Jetzt kommt ein zweites Sternbild.',
    s4: 'Das ist Orion, der Himmelsjäger.',
    s5: 'Schau auf die Karte: Welche Sterne liegen nebeneinander?',
    w1: 'Auf jedem Planeten bist du verschieden schwer. Zieh einen Planeten in das runde Fenster.',
    w_e: 'Das ist die Erde. So schwer bist du zu Hause.',
    w_l: 'Hier bist du leichter als auf der Erde.',
    w_s: 'Hier bist du schwerer als auf der Erde.',
    w_mond: 'Auf dem Mond bist du ganz leicht. Du könntest sehr hoch springen.',
    w_jup: 'Auf dem Jupiter bist du am schwersten.',
    w9: 'Du bleibst immer gleich. Aber jeder Planet zieht verschieden stark an dir.',
    r1: 'Die Rakete ist bereit. Zähl rückwärts von zehn bis null. Tippe immer die nächste Zahl.',
    r2: 'Rückwärts zählen: Die nächste Zahl ist um eins kleiner.',
    r3: 'Start! Die Rakete fliegt ins Weltall.',
    k1: 'Mach es dir bequem und schau nach oben.',
    k2: 'So sieht der Himmel in einer klaren Nacht aus.',
    k3: 'Das helle Band ist die Milchstrasse. Dort leuchten sehr viele Sterne.',
    k4: 'Jeder Stern ist eine Sonne, die sehr weit weg ist.',
    k5: 'Manche Sterne bilden zusammen ein Bild. Das ist der Grosse Wagen.',
    k6: 'Und das ist Orion, der Himmelsjäger.',
    k7: 'Die Sterne sind auch am Tag da. Dann ist nur die Sonne zu hell.',
    k8: 'Zur Erinnerung bekommst du eine Sternkarte. Pass gut auf sie auf.',
  };

  /* ----- Nah-Bild (wie FK.view, aber an die Halle gebunden) */
  function PV(name, bg) {
    const v = xView('pv_' + name, '<div class="fv-bg"></div><div class="fv-st"></div><div class="fv-say"><i></i><span></span></div><div class="fv-opts"></div><div class="fv-ok">✓</div>');
    v.classList.add('fv', 'plv', 'plv-' + name); const q = (s) => v.querySelector(s); q('.fv-bg').style.backgroundImage = 'url(img/' + bg + '.jpg)';
    const xo = 'p_' + name, V = { name, v, xo, st: q('.fv-st'), opts: q('.fv-opts'), ok: q('.fv-ok'), bg: q('.fv-bg'), run: 0, okFn: null, idle: true };
    V.live = (me) => V.run === me && XO === xo;
    V.later = (me, ms, fn) => setTimeout(() => { if (V.live(me)) fn(); }, ms);
    V.after = (me, ms, fn) => setTimeout(() => { const go = () => { if (V.live(me)) fn(); }; if (typeof voAfter === 'function') voAfter(go, 0); else go(); }, ms);
    V.say = (t) => { const b = q('.fv-say'), s2 = b.querySelector('span'); try { if (t && /\?$/.test(t)) voSeen[t] = 0; } catch (_) {} s2.textContent = ''; s2.textContent = t || ''; b.style.visibility = t ? 'visible' : 'hidden'; };
    V.reset = () => { V.st.innerHTML = ''; V.opts.innerHTML = ''; V.opts.style.display = 'none'; V.ok.classList.remove('on'); V.okFn = null; V.say(''); return ++V.run; };
    V.pad = (right, onOk, onNo) => { V.opts.style.display = 'flex'; return numPad(V.opts, right, onOk, onNo); };
    V.padOff = () => { V.opts.style.display = 'none'; V.opts.innerHTML = ''; };
    V.setOk = (fn) => { V.okFn = fn; V.ok.classList.toggle('on', !!fn); };
    V.ok.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (V.okFn && V.ok.classList.contains('on')) { pop(V.ok); V.okFn(); } });
    V.open = (x, start) => { FW.hush(); xOpen(xo, v, x, start); };
    V.pt = (e) => { const r = v.getBoundingClientRect(), sc = r.width / (v.offsetWidth || 1) || 1; return [(e.clientX - r.left) / sc, (e.clientY - r.top) / sc]; };
    (function watch() { if (XO !== xo && !V.idle) { V.run++; V.idle = true; if (V.onLeave) V.onLeave(); } if (XO === xo) { V.idle = false; if (G.f !== FH) closeX(); } requestAnimationFrame(watch); })();
    return V;
  }
  /* etwas mit dem Finger frei ziehen: o.can(), o.start(), o.move(dx, dy), o.end(gezogen) */
  function drag(el, V, o) {
    let d = null; el.style.touchAction = 'none';
    el.addEventListener('pointerdown', (e) => {
      e.stopPropagation(); if (d || (o.can && !o.can())) return; const r = V.v.getBoundingClientRect(), sc = r.width / (V.v.offsetWidth || 1) || 1;
      d = { id: e.pointerId, x: e.clientX, y: e.clientY, sc, moved: false }; try { el.setPointerCapture(e.pointerId); } catch (_) {} if (o.start) o.start(e);
    });
    el.addEventListener('pointermove', (e) => {
      if (!d || e.pointerId !== d.id) return; const dx = (e.clientX - d.x) / d.sc, dy = (e.clientY - d.y) / d.sc;
      if (!d.moved) { if (Math.abs(dx) + Math.abs(dy) < 8) return; d.moved = true; el.classList.add('drag'); }
      o.move(dx, dy, e);
    });
    const up = (e) => { if (!d || e.pointerId !== d.id) return; const m = d.moved && e.type !== 'pointercancel'; d = null; try { el.releasePointerCapture(e.pointerId); } catch (_) {} el.classList.remove('drag'); o.end(m, e); };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  }
  /* Karte ohne Rahmen: Bild (iw breit) in einem Feld w x ih, darunter das Wort */
  function pcard(host, img, word, x, y, w, ih, iw, k, cls) {
    const c = $('div', 'fv-card pl-card ' + (cls || ''), host); c.style.cssText = `left:${x}px;top:${y}px;width:${w}px`; c.hx = x; c.hy = y; c.k = k;
    const pi = $('div', 'pi', c); pi.style.height = ih + 'px'; const im = $('img', '', pi); im.src = 'img/' + img + '.webp'; im.draggable = false; im.style.width = iw + 'px';
    if (word) { const b = $('b', '', c); b.textContent = word; }
    return c;
  }
  const P = [['Merkur', 'pl_p0'], ['Venus', 'pl_p1'], ['Erde', 'pl_p2'], ['Mars', 'pl_p3'], ['Jupiter', 'pl_p4'], ['Saturn', 'pl_p5'], ['Uranus', 'pl_p6'], ['Neptun', 'pl_p7']];
  const hopAll = (V, me, els, step) => els.forEach((e, i) => V.later(me, i * (step || 260), () => { pop(e); bell(520 + i * 40, 0.02, 0.2); }));

  /* ===================== 1. Bahnen ===================== */
  const BV = PV('bahn', 'pl_c_bahn'), CX = 508, CY = 380, RX = (i) => 130 + i * 43, RY = (i) => RX(i) * 0.6, ANG = [210, 330, 150, 20, 195, 345, 165, 10];
  function bStart() {
    const me = BV.reset(), st = BV.st; let miss = 0;
    st.insertAdjacentHTML('beforeend', '<svg class="pl-orb" viewBox="0 0 1024 768">' + P.map((p, i) => `<ellipse cx="${CX}" cy="${CY}" rx="${RX(i)}" ry="${RY(i)}"/>`).join('') + '</svg>');
    const memo = $('div', 'pl-memo', st); memo.innerHTML = T.b3.replace('.', '').split(' ').map((w) => '<span><b>' + w[0] + '</b>' + w.slice(1) + '</span>').join(' ');
    memo.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (!BV.live(me)) return; pop(memo); try { voSeen[T.b3] = 0; } catch (_) {} BV.say(T.b3); });
    const slots = P.map((p, i) => { const a = ANG[i] * RAD, s = FK.slot(st, '', Math.round(CX + RX(i) * Math.cos(a)) - 34, Math.round(CY + RY(i) * Math.sin(a)) - 34, 68, 68, i); s.classList.add('pl-slot'); $('span', '', s).textContent = i + 1; return s; });
    const cards = mixed([0, 1, 2, 3, 4, 5, 6, 7]).map((k, j) => pcard(st, P[k][1], P[k][0], 152 + j * 106, 664, 68, 68, k === 5 ? 76 : 56, k));
    BV.say(T.b1);
    FK.place(BV, me, slots, cards, () => {
      BV.say(T.b4); PLX.done('bahn'); slots.forEach((s) => { s.style.opacity = 0; }); memo.style.opacity = 0;
      BV.later(me, 500, () => {
        const t0 = performance.now(); cards.forEach((c) => c.classList.add('orb'));
        (function run() {
          if (!BV.live(me)) return; const t = (performance.now() - t0) / 1000;
          cards.forEach((c) => { const i = c.k, a = ANG[i] * RAD - t * 1.6 / Math.pow(i + 1.3, 1.2); c.style.left = CX + RX(i) * Math.cos(a) - 34 + 'px'; c.style.top = CY + RY(i) * Math.sin(a) - 34 + 'px'; });
          requestAnimationFrame(run);
        })();
      });
    }, () => { miss++; if (miss % 2 === 1) BV.say(T.b2); });
  }
  PLX.reg('bahn', { open: (s) => BV.open(s.x, bStart) });

  /* ===================== 2. Grössen ===================== */
  const GV = PV('gross', 'pl_c_gross'), BODY = [32, 54, 62, 42, 118, 100, 88, 78], ORD = [0, 3, 1, 2, 7, 6, 5, 4];
  const IMW = BODY.map((b, k) => (k === 5 ? Math.round(b / 0.6) : k === 6 ? Math.round(b / 0.86) : Math.round(b * MAN[P[k][1]].w / MAN[P[k][1]].h)));
  function gStart() {
    const me = GV.reset(), st = GV.st; let miss = 0;
    const slots = ORD.map((k, i) => { const s = FK.slot(st, '', 20 + i * 124, 370, 116, 150, k); s.classList.add('pl-shelf'); return s; });
    const hint = $('div', 'pl-size', st); hint.innerHTML = '<i></i><i></i><i></i>';
    const cards = mixed(ORD).map((k, j) => pcard(st, P[k][1], P[k][0], 20 + j * 124, 598, 116, 122, IMW[k], k, 'btm'));
    GV.say(T.g1);
    FK.place(GV, me, slots, cards, () => {
      GV.say(T.g3); PLX.done('gross'); slots.forEach((s) => { s.style.opacity = 0; }); hint.style.opacity = 0;
      hopAll(GV, me, ORD.map((k) => cards.find((c) => c.k === k)), 240);
    }, () => { miss++; if (miss % 2 === 1) GV.say(T.g2); });
  }
  PLX.reg('gross', { open: (s) => GV.open(s.x, gStart) });

  /* ===================== 3. Tag und Nacht ===================== */
  const TV = PV('tag', 'pl_c_tag'), GD = 236, GP = 2, GN = GD * GP, GX = 536, GY = 326, LX = -0.92, LY = -0.12, LZ = 0.36, HLON = 8, HLAT = 47;
  let TEX = null, GEO = null;
  (function loadTex() {
    const im = new Image();
    im.onload = () => { try { const c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d'); x.drawImage(im, 0, 0, 512, 256); TEX = x.getImageData(0, 0, 512, 256).data; } catch (_) { TEX = null; } };
    im.src = 'img/pl_erde_tex.webp';
  })();
  function geo() {
    if (GEO) return GEO; const R = GN / 2, n = GN * GN, row = new Int32Array(n), col = new Float32Array(n), lit = new Float32Array(n), day = new Float32Array(n), al = new Uint8Array(n);
    for (let y = 0; y < GN; y++) for (let x = 0; x < GN; x++) {
      const i = y * GN + x, nx = (x + 0.5 - R) / R, ny = (y + 0.5 - R) / R, r2 = nx * nx + ny * ny; if (r2 >= 1) { al[i] = 0; continue; }
      const nz = Math.sqrt(1 - r2), s = nx * LX + ny * LY + nz * LZ, t = Math.max(0, Math.min(1, (s + 0.10) / 0.24));
      row[i] = Math.max(0, Math.min(255, Math.floor((0.5 + Math.asin(ny) / Math.PI) * 256))) * 512; col[i] = Math.atan2(nx, nz) / (2 * Math.PI) * 512;
      lit[i] = t * t * (3 - 2 * t); day[i] = (0.66 + 0.5 * Math.max(0, s)) * (0.62 + 0.38 * Math.sqrt(nz)); al[i] = Math.round(255 * Math.max(0, Math.min(1, (1 - Math.sqrt(r2)) * R)));
    }
    GEO = { row, col, lit, day, al }; return GEO;
  }
  function globeDraw(ctx, img, rot) {
    if (!TEX) return false; const g = geo(), d = img.data, off = ((rot / 360 * 512) % 512 + 512) % 512;
    for (let i = 0, n = GN * GN; i < n; i++) {
      const o = i * 4; if (!g.al[i]) { d[o + 3] = 0; continue; }
      let u = Math.floor(g.col[i] + off + 256) % 512; if (u < 0) u += 512; const p = (g.row[i] + u) * 4, l = g.lit[i], k = g.day[i];
      const r = TEX[p], gg = TEX[p + 1], b = TEX[p + 2];
      d[o] = (r * 0.15 + 5) * (1 - l) + r * k * l; d[o + 1] = (gg * 0.16 + 8) * (1 - l) + gg * k * l; d[o + 2] = (b * 0.2 + 22) * (1 - l) + b * k * l; d[o + 3] = g.al[i];
    }
    ctx.putImageData(img, 0, 0); return true;
  }
  function tStart() {
    const me = TV.reset(), st = TV.st; let rot = 44, turned = 0, ph = 0, r0 = 0, drawn = false;
    const wrap = $('div', 'pl-globe', st); wrap.style.cssText = `left:${GX - GD / 2}px;top:${GY - GD / 2}px;width:${GD}px;height:${GD}px`;
    const cv = $('canvas', '', wrap); cv.width = GN; cv.height = GN; const ctx = cv.getContext('2d'), img = ctx.createImageData(GN, GN);
    const home = $('div', 'pl-home', wrap); home.textContent = '🏠';
    const hm = $('div', 'pl-hm', st); hm.innerHTML = '<u></u><em>☀️</em><s>🌙</s><b>✨</b><i>🏠</i><small>Bei uns zu Hause</small>';
    const hand = $('div', 'pl-hand', st); hand.textContent = '👆'; hand.style.left = GX + 'px'; hand.style.top = GY + 40 + 'px';
    const hs = () => { const lr = (HLON - rot) * RAD, c = Math.cos(HLAT * RAD), x = c * Math.sin(lr), y = -Math.sin(HLAT * RAD), z = c * Math.cos(lr); return { x, y, z, s: x * LX + y * LY + z * LZ }; };
    function paint() {
      drawn = globeDraw(ctx, img, rot) || drawn; const h = hs();
      home.style.display = h.z > 0.06 ? '' : 'none'; home.style.left = GD / 2 + h.x * GD / 2 + 'px'; home.style.top = GD / 2 + h.y * GD / 2 + 'px'; home.style.opacity = Math.min(1, h.z * 3);
      hm.className = 'pl-hm ' + (h.s > 0.18 ? 'day' : h.s < -0.12 ? 'night' : 'dusk');
    }
    paint(); (function wait(n) { if (!drawn && n < 60 && TV.live(me)) setTimeout(() => { paint(); wait(n + 1); }, 100); })(0);
    TV.say(T.t1);
    const check = () => {
      const h = hs();
      if (ph === 0 && turned > 0.7) { ph = 1; TV.say(T.t2); pop(home); return; }
      if (ph === 1 && h.z > 0.1 && h.s < -0.12) { ph = 2; good(); TV.say(T.t3); TV.after(me, 2600, () => { ph = 3; TV.say(T.t4); }); return; }
      if (ph === 3 && h.z > 0.1 && h.s > 0.18) { ph = 4; good(); TV.say(T.t5); PLX.done('tag'); }
    };
    drag(wrap, TV, {
      can: () => TV.live(me), start: () => { r0 = rot; hand.style.display = 'none'; },
      move: (dx) => { const nr = r0 - dx / (GD / 2) / RAD; turned += Math.abs(nr - rot) * RAD; rot = nr; paint(); },
      end: () => check(),
    });
  }
  PLX.reg('tag', { open: (s) => TV.open(s.x, tStart) });

  /* ===================== 4. Mond ===================== */
  const MV = PV('mond', 'pl_c_mond'), MCX = 512, MCY = 380, MR = 205, MPOS = (k) => [Math.round(MCX + MR * Math.cos(k * 45 * RAD)), Math.round(MCY - MR * Math.sin(k * 45 * RAD))];
  function mStart() {
    const me = MV.reset(), st = MV.st; let miss = 0; const all = [];
    for (let k = 0; k < 8; k++) { const a = (k * 45 + 22.5) * RAD, ar = $('div', 'pl-arr', st); ar.textContent = '➤'; ar.style.left = MCX + MR * Math.cos(a) + 'px'; ar.style.top = MCY - MR * Math.sin(a) + 'px'; ar.style.rotate = -(k * 45 + 22.5) - 90 + 'deg'; }
    [[0, 'Neumond'], [4, 'Vollmond']].forEach(([k, w]) => { const p = MPOS(k), e = FK.img(st, 'pl_m' + k, p[0], p[1] + 42, 84), l = $('div', 'pl-lab', st); l.textContent = w; l.style.left = p[0] + 'px'; l.style.top = p[1] + 44 + 'px'; all[k] = e; });
    const need = [1, 2, 3, 5, 6, 7], slots = need.map((k) => { const p = MPOS(k), s = FK.slot(st, '', p[0] - 42, p[1] - 42, 84, 84, k); s.classList.add('pl-slot'); return s; });
    const cards = mixed(need).map((k, j) => { const c = pcard(st, 'pl_m' + k, '', 140 + j * 132, 668, 84, 84, 84, k); all[k] = c; return c; });
    MV.say(T.m1);
    FK.place(MV, me, slots, cards, () => {
      MV.say(T.m3); PLX.done('mond'); slots.forEach((s) => { s.style.opacity = 0; });
      hopAll(MV, me, all, 300); MV.later(me, 2700, () => hopAll(MV, me, all, 300));
    }, () => { miss++; if (miss % 2 === 1) MV.say(T.m2); });
  }
  PLX.reg('mond', { open: (s) => MV.open(s.x, mStart) });

  /* ===================== 5. Sternbilder ===================== */
  const SV = PV('stern', 'pl_c_stern');
  const CON = [
    { n: 'Grosser Wagen', img: 'pl_f_wagen', w: 200, say: 's2', st: [[245, 250], [335, 205], [420, 235], [505, 270], [525, 385], [690, 400], [715, 265]], ed: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]] },
    { n: 'Orion', img: 'pl_f_orion', w: 116, say: 's4', st: [[400, 170], [610, 190], [462, 330], [505, 318], [548, 306], [430, 480], [640, 460]], ed: [[0, 1], [0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6], [5, 6]] },
  ];
  function sRound(me, ci) {
    const c = CON[ci], st = SV.st; st.innerHTML = ''; let miss = 0, cur = -1, lastBad = null, lock = false; const have = {};
    const xs = c.st.map((p) => p[0]), ys = c.st.map((p) => p[1]), x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 30, bw = Math.max(...xs) - x0 + 30, bh = Math.max(...ys) - y0 + 30;
    const model = $('div', 'pl-model', st); model.innerHTML = `<svg viewBox="${x0} ${y0} ${bw} ${bh}">` + c.ed.map(([a, b]) => `<line x1="${c.st[a][0]}" y1="${c.st[a][1]}" x2="${c.st[b][0]}" y2="${c.st[b][1]}"/>`).join('') + c.st.map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="13"/>`).join('') + '</svg>';
    st.insertAdjacentHTML('beforeend', '<svg class="pl-lines" viewBox="0 0 1024 768"><g></g><line class="rub" x1="0" y1="0" x2="0" y2="0"/></svg>');
    const grp = st.querySelector('.pl-lines g'), rub = st.querySelector('.pl-lines .rub'), stars = [];
    let seed = 11 + ci * 97; const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
    const mk = (x, y, i, big) => { const e = $('div', 'pl-star' + (big ? '' : ' sm'), st); e.style.left = x + 'px'; e.style.top = y + 'px'; e.style.animationDelay = -rnd() * 3 + 's'; stars.push({ x, y, i, e }); };
    c.st.forEach((p, i) => mk(p[0], p[1], i, true));
    let tries = 0; while (stars.length < c.st.length + 11 && tries++ < 400) { const x = 215 + rnd() * 590, y = 120 + rnd() * 400; if (stars.every((s) => Math.hypot(s.x - x, s.y - y) > 74)) mk(Math.round(x), Math.round(y), -1, stars.length % 3 === 0); }
    const near = (x, y, r) => { let b = null, bd = r; stars.forEach((s) => { const d = Math.hypot(s.x - x, s.y - y); if (d < bd) { bd = d; b = s; } }); return b; };
    const key = (a, b) => (a < b ? a + '-' + b : b + '-' + a), valid = (a, b) => c.ed.some(([p, q]) => (p === a && q === b) || (p === b && q === a));
    const wrong = (s) => { if (lastBad === s) return; lastBad = s; s.e.classList.remove('no'); void s.e.offsetWidth; s.e.classList.add('no'); bad(); miss++; if (miss % 4 === 0) SV.say(T.s5); };
    const finish = () => {
      lock = true; rub.style.display = 'none'; grp.classList.add('ok'); good();
      const card = $('div', 'pl-fig', st), im = $('img', '', card); im.src = 'img/' + c.img + '.webp'; im.style.width = c.w + 'px'; $('b', '', card).textContent = c.n; SV.say(T[c.say]);
      if (ci + 1 < CON.length) SV.after(me, 3000, () => { SV.say(T.s3); SV.later(me, 400, () => sRound(me, ci + 1)); }); else PLX.done('stern');
    };
    const pad = $('div', 'pl-catch', st);
    const step = (x, y) => {
      if (cur < 0) return; const from = c.st[cur]; rub.setAttribute('x1', from[0]); rub.setAttribute('y1', from[1]); rub.setAttribute('x2', x); rub.setAttribute('y2', y);
      const s = near(x, y, 30); if (!s) { lastBad = null; return; } if (s.i === cur) return;
      if (s.i < 0 || !valid(cur, s.i)) { wrong(s); return; }
      const k = key(cur, s.i); if (!have[k]) { have[k] = 1; const a = c.st[cur], b = c.st[s.i]; grp.insertAdjacentHTML('beforeend', `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`); bell(600 + Object.keys(have).length * 45, 0.025, 0.2); s.e.classList.add('on'); stars[cur].e.classList.add('on'); }
      cur = s.i; lastBad = null; if (Object.keys(have).length === c.ed.length) finish();
    };
    drag(pad, SV, {
      can: () => SV.live(me) && !lock,
      start: (e) => { const p = SV.pt(e), s = near(p[0], p[1], 38); lastBad = null; if (!s) { cur = -1; return; } if (s.i < 0) { cur = -1; wrong(s); return; } cur = s.i; pop(s.e); rub.style.display = 'block'; step(p[0], p[1]); },
      move: (dx, dy, e) => { if (lock) return; const p = SV.pt(e); step(p[0], p[1]); },
      end: () => { cur = -1; rub.style.display = 'none'; },
    });
  }
  function sStart() { const me = SV.reset(); SV.say(T.s1); sRound(me, 0); }
  PLX.reg('stern', { open: (s) => SV.open(s.x, sStart) });

  /* ===================== 6. Waage ===================== */
  const WV = PV('waage', 'pl_c_waage'), DX = 506, DY = 215, KG0 = 25;
  const BOD = [['Mond', 'pl_m4', 4, 'w_mond'], ['Merkur', 'pl_p0', 9], ['Venus', 'pl_p1', 23], ['Erde', 'pl_p2', 25, 'w_e'], ['Mars', 'pl_p3', 9], ['Jupiter', 'pl_p4', 63, 'w_jup'], ['Saturn', 'pl_p5', 27], ['Uranus', 'pl_p6', 22], ['Neptun', 'pl_p7', 28]];
  function wStart() {
    const me = WV.reset(), st = WV.st, seen = {}; let told = false;
    const dial = $('div', 'pl-dial', st); dial.style.left = DX + 'px'; dial.style.top = DY + 'px';
    let ticks = ''; for (let kg = 0; kg <= 70; kg += 5) { const a = (-120 + kg / 70 * 240 - 90) * RAD, r1 = kg % 10 ? 122 : 114, x1 = 140 + r1 * Math.cos(a), y1 = 140 + r1 * Math.sin(a), x2 = 140 + 132 * Math.cos(a), y2 = 140 + 132 * Math.sin(a); ticks += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`; if (kg % 10 === 0) ticks += `<text x="${(140 + 98 * Math.cos(a)).toFixed(1)}" y="${(140 + 98 * Math.sin(a) + 7).toFixed(1)}">${kg}</text>`; }
    dial.innerHTML = '<svg viewBox="0 0 280 280">' + ticks + '</svg><img alt=""><div class="nd"></div><div class="hub"></div><b></b><small></small>';
    const dim = dial.querySelector('img'), nd = dial.querySelector('.nd'), num = dial.querySelector('b'), nam = dial.querySelector('small'); dim.style.display = 'none';
    const g = girl.cloneNode(true); g.removeAttribute('id'); g.removeAttribute('style'); g.className = 'pl-girl'; const gw = $('div', 'pl-gw', st); gw.style.left = DX + 'px'; gw.style.top = '672px'; gw.appendChild(g);
    const show = (b) => {
      dim.src = 'img/' + b[1] + '.webp'; dim.style.display = ''; nd.style.rotate = -120 + b[2] / 70 * 240 + 'deg'; num.textContent = b[2]; nam.textContent = b[0] + ': ' + b[2] + ' Kilo'; pop(dial);
      const f = b[2] / KG0; gw.className = 'pl-gw'; void gw.offsetWidth; gw.style.setProperty('--j', (f < 0.3 ? 150 : f < 0.6 ? 80 : 26) + 'px'); gw.classList.add(f < 0.97 ? 'jump' : f > 2 ? 'sink2' : f > 1.03 ? 'sink' : 'still');
      if (f < 0.97) bell(700, 0.03, 0.3); else if (f > 1.03) tone(f > 2 ? 90 : 130, 0.4, 'sine', 0.07);
      seen[b[0]] = 1; const n = Object.keys(seen).length; WV.say(T[b[3] || (f < 1 ? 'w_l' : 'w_s')]);
      if (n >= 4 && !told) { told = true; WV.after(me, 2600, () => { WV.say(T.w9); PLX.done('waage'); }); }
    };
    BOD.forEach((b, j) => {
      const left = j < 5, hx = left ? 18 : 922, hy = 104 + (left ? j : j - 5) * 110, c = pcard(st, b[1], b[0], hx, hy, 84, 66, j === 6 ? 84 : 62, j); let x = hx, y = hy;
      drag(c, WV, {
        can: () => WV.live(me), start: () => { x = hx; y = hy; c.classList.add('orb'); },
        move: (dx, dy) => { x = hx + dx; y = hy + dy; c.style.left = x + 'px'; c.style.top = y + 'px'; dial.classList.toggle('want', Math.hypot(x + 42 - DX, y + 33 - DY) < 150); },
        end: (m) => { const hit = m && Math.hypot(x + 42 - DX, y + 33 - DY) < 150; dial.classList.remove('want'); c.classList.remove('orb'); c.style.left = hx + 'px'; c.style.top = hy + 'px'; if (hit) show(b); else if (!m) { c.classList.remove('nudge'); void c.offsetWidth; c.classList.add('nudge'); } },
      });
    });
    WV.say(T.w1);
  }
  PLX.reg('waage', { open: (s) => WV.open(s.x, wStart) });

  /* ===================== 7. Rakete ===================== */
  const RV = PV('rakete', 'pl_c_rakete');
  function rStart() {
    const me = RV.reset(), st = RV.st; let n = 10, miss = 0;
    const smoke = FK.img(st, 'pl_r_rauch', 504, 700, 380, 'pl-smoke'), flame = FK.img(st, 'pl_r_flamme', 504, 652 + 150, 104, 'pl-flame'), rk = FK.img(st, 'pl_r_rakete', 504, 652, 200, 'pl-rk');
    const cd = $('div', 'pl-cd', st); cd.textContent = n;
    RV.say(T.r1);
    const next = () => {
      RV.pad(n - 1, () => {
        n--; cd.textContent = n; cd.classList.remove('tick'); void cd.offsetWidth; cd.classList.add('tick'); bell(440 + (10 - n) * 30, 0.03, 0.2);
        if (n > 0) { RV.later(me, 520, next); return; }
        RV.later(me, 500, () => {
          RV.padOff(); cd.classList.add('go'); RV.say(T.r3); PLX.done('rakete');
          tone(70, 3.2, 'sawtooth', 0.05); tone(55, 3.4, 'triangle', 0.06); tone(140, 2.6, 'sawtooth', 0.02, 0.4);
          smoke.classList.add('on'); flame.classList.add('on'); rk.classList.add('shake');
          RV.later(me, 900, () => { rk.classList.remove('shake'); rk.classList.add('fly'); flame.classList.add('fly'); });
        });
      }, () => { miss++; if (miss % 2 === 1) RV.say(T.r2); });
    };
    next();
  }
  PLX.reg('rakete', { open: (s) => RV.open(s.x, rStart) });

  /* ===================== 8. Kuppel ===================== */
  /* die Sternkarte: das Bild ist leer bestellt, Sterne und der Grosse Wagen werden gezeichnet (später der Schlüssel zur Sternkammer) */
  function chartHtml() {
    const c = CON[0], q = (p) => [(150 + (p[0] - 480) * 0.33).toFixed(1), (142 + (p[1] - 300) * 0.33).toFixed(1)]; let sd = 5, o = '';
    const rnd = () => { sd = (sd * 1103515245 + 12345) & 0x7fffffff; return sd / 0x7fffffff; };
    for (let i = 0; i < 26; i++) { const a = rnd() * 6.283, r = Math.sqrt(rnd()) * 98; o += `<circle class="s" cx="${(150 + r * Math.cos(a)).toFixed(1)}" cy="${(150 + r * Math.sin(a)).toFixed(1)}" r="${(0.9 + rnd() * 1.3).toFixed(1)}"/>`; }
    c.ed.forEach(([a, b]) => { const p = q(c.st[a]), r = q(c.st[b]); o += `<line x1="${p[0]}" y1="${p[1]}" x2="${r[0]}" y2="${r[1]}"/>`; });
    c.st.forEach((p) => { const r = q(p); o += `<circle cx="${r[0]}" cy="${r[1]}" r="4.2"/>`; });
    return '<img src="img/pl_sternkarte.webp" alt=""><svg viewBox="0 0 300 300">' + o + '</svg>';
  }
  const KV = PV('kuppel', 'pl_kuppel');
  function kStart() {
    const me = KV.reset(), st = KV.st;
    const sky = $('div', 'pl-sky', st), rot = $('div', 'rot', sky); rot.style.backgroundImage = 'url(img/pl_himmel.jpg)';
    const f1 = FK.img(sky, 'pl_f_wagen', 250, 300, 300, 'pl-kf'), f2 = FK.img(sky, 'pl_f_orion', 770, 400, 150, 'pl-kf');
    sky.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (!KV.live(me)) return; const p = KV.pt(e), s = $('div', 'pl-shoot', st); s.style.left = p[0] + 'px'; s.style.top = p[1] + 'px'; sfx('zauber', { v: 0.7 }); setTimeout(() => s.remove(), 1300); });
    const seq = [['k1', 0], ['k2', 1], ['k3', 0], ['k4', 0], ['k5', 2], ['k6', 3], ['k7', 0]];
    const end = () => {
      sky.classList.add('dim'); PLX.done('kuppel');
      if (PL.chart) return;
      const ch = $('div', 'pl-chart', st); ch.innerHTML = chartHtml(); KV.say(T.k8); good();
      PL.chart = dayN(); if (!Array.isArray(TN.mem)) TN.mem = []; if (!TN.mem.some((x) => x.k === 'planet')) TN.mem.push({ k: 'planet', d: dayN(), w: (typeof WINTER !== 'undefined' && WINTER) ? 1 : 0 }); tnSave();
      KV.later(me, 60, () => ch.classList.add('on'));
    };
    const stepK = (i) => {
      if (i >= seq.length) { end(); return; } const [k, what] = seq[i]; KV.say(T[k]);
      if (what === 1) sky.classList.add('on'); if (what === 2) f1.classList.add('on'); if (what === 3) { f1.classList.remove('on'); f2.classList.add('on'); } if (what === 0) f2.classList.remove('on');
      KV.after(me, 4200, () => stepK(i + 1));
    };
    stepK(0);
  }
  PLX.reg('kuppel', { open: (s) => KV.open(s.x, kStart) });

  PLX.chartHtml = chartHtml; PLX.T2 = T; PLX.V = { BV, GV, TV, MV, SV, WV, RV, KV }; PLX.CON = CON; PLX.P = P; PLX.ORD = ORD; PLX.BOD = BOD;
  PLX.geo = { ANG, RX, RY, CX, CY, MPOS, DX, DY, GX, GY, GD };
})();
