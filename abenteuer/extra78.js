'use strict';
/* Bewegungen, die stimmen, Teil 2 (Daniel 30.12.2026: "Das kann nicht so sein, dass das Zeugs keinen Sinn macht").
   Gleiche Datei in abenteuer/ und przygoda/. Neue Haltungen der Figur: po_kl = klettert (von hinten), po_ru = rutscht, po_sp = springt, po_rs = sitzt rittlings im Profil.
   Bilder: img/po_*.webp, je Kleid eines (po_kl = Grundlook, po_kl_o9 = Wintermantel ...), gebaut mit bewegung/werkzeug/bilder2.py.
   window.__po: has(p) gibt es das Bild für das heutige Kleid? set(p) zeigt die Haltung, set(null) wieder normal, climb(...) klettert, air(...) im Sprung.
   Fehlt das Bild für ein Kleid, bleibt alles wie früher. */
(function () {
  /* w, h = Bildgrösse in Punkten auf dem Bildschirm bei Grösse 1; ax, ay = Punkt des Bildes, der auf G.x, G.y liegt */
  const P = { po_kl: { w: 229, h: 343, ax: 0.42, ay: 0.982 }, po_ru: { w: 246, h: 246, ax: 0.40, ay: 0.99 }, po_sp: { w: 184, h: 276, ax: 0.5, ay: 1.18 }, po_rs: { w: 159, h: 238, ax: 0.40, ay: 0.665 } };
  /*LOOKS*/const HAVE = { po_kl: '0123456789', po_ru: '0123456789', po_sp: '0123456789', po_rs: '0123456789' };/*LOOKS*/                 /* für welche Kleider es das Bild gibt (1 = Grundlook) */
  /* Kleider, bei denen der Bezugspunkt im Bild etwas anders liegt: [ax, ay] */
  const K = { po_kl: { 0: [0.43, 0.99], 1: [0.43, 0.991], 2: [0.44, 0.996], 3: [0.43, 0.984], 4: [0.495, 0.982], 5: [0.485, 0.974], 6: [0.45, 0.972], 7: [0.43, 0.982], 8: [0.445, 0.968] }, po_ru: {}, po_sp: {}, po_rs: {} };
  const file = (p) => p + (OUT === '1' ? '' : '_o' + OUT), has = (p) => !!P[p] && HAVE[p].indexOf(OUT) >= 0;
  const st = document.createElement('style'); document.head.appendChild(st);
  st.textContent = `
#girl[data-pz]{z-index:var(--pz)!important}
/* Möbel mit mehreren Bildern: das alte Bild bleibt stehen, bis das neue da ist (sonst wird sie bei jedem Wechsel kurz durchsichtig) */
.used .usedimg,.used .usedimg+.hairl.on,.used .usedimg+.hairl+.clol.on{transition:opacity .09s linear .09s}
.used .usedimg.cur,.used .usedimg.cur+.hairl.on,.used .usedimg.cur+.hairl+.clol.on{transition-delay:0s}
/* Schaukel: das Gestell bleibt stehen, Brett, Ketten und Mädchen schwingen */
.swg .swr{position:absolute;max-width:none;opacity:0;pointer-events:none}.swg.used>.swr{opacity:1}.swg.used>.snowl{opacity:0}
.swg.used .usedimg,.swg.used .hairl,.swg.used .clol{transform-origin:50% 21%;animation:swgo 1.25s ease-in-out infinite alternate}
@keyframes swgo{from{transform:translateY(0) scale(1)}to{transform:translateY(-9px) scale(1.085)}}
`;
  /* Haltungen als weitere Bilder in der Figur */
  const place = (p) => { const q = P[p], [ax, ay] = K[p][OUT] || [q.ax, q.ay], k = ax + '/' + ay; if (gi[p].dataset.k === k) return; [gi[p], gh[p]].forEach((e) => { e.dataset.k = k; e.style.left = -q.w * ax + 'px'; e.style.bottom = -q.h * (1 - ay) + 'px'; }); };
  Object.keys(P).forEach((p) => {
    const q = P[p], im = $('img', '', gin); im.alt = ''; gi[p] = im; hairOf(im, file(p), p); const hl = gh[p];
    [im, hl].forEach((e) => { e.style.width = q.w + 'px'; e.style.height = q.h + 'px'; }); place(p);
  });
  const skin = (p) => { const s = 'img/' + file(p) + '.webp', h = 'img/h/' + file(p) + '.webp', im = gi[p], hl = gh[p]; place(p); if (im.getAttribute('src') !== s) im.src = s; if (hl.dataset.h !== h) { hl.dataset.h = h; hl.removeAttribute('src'); } if (MKS.hair && hl.getAttribute('src') !== h) hairApply(); };
  let OV = null;
  { const p0 = pose; pose = function (n) { let q = OV; if (!q && n === 'w_sit' && G.sit && G.sit.po) q = G.sit.po; if (q && has(q)) { skin(q); return p0(q); } return p0(n); }; }
  const set = (p) => { OV = p && has(p) ? p : null; }, pz = (z) => { if (z) { girl.dataset.pz = 1; girl.style.setProperty('--pz', z); } else delete girl.dataset.pz; };
  /* Bilder vorher holen, wenn sie in die Nähe kommt */
  const warm = {}; const pre = (p) => { if (!has(p)) return; const f = file(p); if (!warm[f]) { warm[f] = new Image(); warm[f].src = 'img/' + f + '.webp'; } if (MKS.hair && !warm['h/' + f]) { (warm['h/' + f] = new Image()).src = 'img/h/' + f + '.webp'; } };
  setInterval(() => { if (G.f === 0 ? G.x > 12000 : (G.f === 12 || G.f === 34 || G.f === 2 || G.f === 8 || G.f === 9 || (G.f >= 25 && G.f <= 29))) Object.keys(P).forEach(pre); }, 1500);

  const anim = (ms, fn) => new Promise((ok) => { const t0 = performance.now(); (function f() { const p = Math.min(1, (performance.now() - t0) / ms); fn(p); if (p < 1) requestAnimationFrame(f); else ok(); })(); });
  const size = (y, want) => { G.scale = want / (0.9 + (y - 640) / 110 * 0.14); };                     /* so gross soll sie hier sein, egal wie tief sie steht */
  const at = (x, y, s) => { G.x = G.tx = x; G.y = G.ty = y; if (s) size(y, s); };
  /* Leiter: Hand über Hand, Schritt für Schritt (jede Sprosse ein Ruck), Bild abwechselnd gespiegelt */
  async function climb(a, b, s0, s1, steps, ms, snd) {
    set('po_kl'); const f0 = G.face; let last = -1;
    await anim(steps * ms, (p) => { const k = p * steps, i = Math.min(steps - 1, Math.floor(k)), q = Math.min(1, (k - i) / 0.62), e = (i + q * q * (3 - 2 * q)) / steps; if (i !== last) { last = i; G.face = i % 2 ? -1 : 1; if (snd !== 0) sfx('leiter', { v: 0.7 }); } at(a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e, s0 + (s1 - s0) * e); });
    G.face = f0;
  }
  const hopTo = (b, s, top, ms) => { const x0 = G.x, y0 = G.y, s0 = (G.scale || 1) * (0.9 + (y0 - 640) / 110 * 0.14); return anim(ms, (p) => { at(x0 + (b[0] - x0) * p, y0 + (b[1] - y0) * p, s0 + (s - s0) * p); gin.style.translate = `0 ${-4 * top * p * (1 - p)}px`; }).then(() => { gin.style.translate = ''; }); };
  const norm = () => { set(null); pz(0); G.scale = 1; gin.style.translate = gin.style.rotate = ''; };
  const air = (on) => { if (on) set('po_sp'); else if (OV === 'po_sp') set(null); };
  /* solange G.busy gilt, steht der Hund still: hier läuft er selber an seinen Platz */
  const dogGo = (x, y) => { const x0 = D.x, y0 = D.y, d = Math.hypot(x - x0, y - y0); if (d < 12 || D.f !== G.f) return; anim(d / 0.3, (p) => { if (!G.busy) return; D.x = x0 + (x - x0) * p; D.y = y0 + (y - y0) * p; D.face = p < 1 ? (x > x0 ? 1 : -1) : 1; dogPose(p < 1 ? Math.floor(d * p / 24) % 8 : -1); }); };
  /* Leitern durch Luken: L = { x, foot, top: Unterkante der Luke oben, hole: Vorderkante des Lochs im Boden, side: wohin sie nachher tritt }.
     Was hinter der Decke oder unter dem Boden ist, wird abgeschnitten: so verschwindet sie wirklich in der Luke. */
  let CL = null; const clipRun = () => {
    if (!CL) { gin.style.clipPath = ''; return; }
    const s = (G.scale || 1) * (0.9 + (G.y - 640) / 110 * 0.14), h = gin.offsetHeight, up = CL.top === undefined ? 700 : (G.y - CL.top) / s, dn = CL.hole === undefined ? -60 : Math.max(-60, (G.y - CL.hole) / s);
    gin.style.clipPath = up <= dn + 2 ? 'inset(0 0 100% 100%)' : `inset(${h - up}px -300px ${dn}px -300px)`; requestAnimationFrame(clipRun);
  };
  const clip = (c) => { const was = CL; CL = c; if (c && !was) clipRun(); };
  const LS = 0.93, dim = (p) => { girl.style.transition = ''; girl.style.opacity = p; };
  async function ladOut(L, up) {
    G.busy = true; pz(700); set('po_kl'); await hopTo([L.x, L.foot], LS, 6, 260);
    clip(up ? { top: L.top } : { hole: L.hole }); const to = up ? L.foot - 330 : L.foot + 290;
    climb([L.x, L.foot], [L.x, to], LS, LS, 5, 270); await wait(1050); await anim(300, (p) => dim(1 - p)); clip(null); norm(); G.busy = false;
  }
  async function ladIn(L, up) {
    G.busy = true; dim(1); pz(700); set('po_kl'); const y = up ? L.foot + 240 : L.foot - 290; at(L.x, y, LS); clip(up ? { hole: L.hole } : { top: L.top });
    await climb([L.x, y], [L.x, L.foot], LS, LS, 4, 270); clip(null); set(null); G.face = L.side > 0 ? 1 : -1; await hopTo([L.x + L.side, 690], 0.9 + 50 / 110 * 0.14, 14, 380); norm(); G.busy = false;
  }
  window.__po = { ladOut, ladIn, has, set, pz, climb, hopTo, at, size, norm, air, anim, P };

  /* Möbel wissen, welches Bild sie benutzen (ACT.use in game.js sucht danach das Geräusch aus: Schaukel, Pool, Leiter) */
  Object.keys(SPR).forEach((n) => SPR[n].forEach((d) => { if (d.useO && !d.dataset.use) d.dataset.use = d.useO.n[0]; }));

  /* ===== Schaukel (Garten und Park) ===== */
  (SPR.swing || []).forEach((d) => {
    if (!d.useO) return; const n = WINTER && MAN.swing_w ? 'swing_w' : 'swing', m = MAN.swing, q = MAN[n], k = d.base.h / (m.box[3] - m.box[1]), i = $('img', 'swr', d); i.src = 'img/swr' + (n === 'swing_w' ? '_w' : '') + '.webp'; i.alt = '';
    i.style.cssText = `left:${(q.box[0] - m.box[0]) * k}px;top:${(q.box[1] - m.box[1]) * k}px;width:${(q.box[2] - q.box[0]) * k}px;height:${(q.box[3] - q.box[1]) * k}px`;
    d.insertBefore(i, d.querySelector('.usedimg')); d.classList.add('swg');
  });

  const use0 = ACT.use, S1 = 0.95;
  let TREE = null;
  /* ===== Rutsche: Leiter hinauf, oben hinsetzen, hinunterrutschen, unten aufstehen ===== */
  async function slide(el) {
    const L = el.base.l, T = el.base.t; G.busy = true; pz(700); D.goal = { x: L - 150, y: 716, tag: 'ru' }; dogGo(L - 150, 716);
    await climb([L + 268, T + 366], [L + 226, T + 236], S1, 0.86, 4, 330);
    set('po_ru'); G.face = 1; const x0 = L + 226, y0 = T + 236; sfx('stoff');
    await anim(260, (p) => at(x0 + (L + 128 - x0) * p, y0 + (T + 216 - y0) * p, 0.86)); fx('🎉', L + 128, T + 20, G.f, 2); await wait(420); sfx('hui') || sfx('rutsche');
    await anim(900, (p) => { const e = p * p * (1.6 - 0.6 * p); at(L + 128 - 30 * e - 10 * Math.sin(p * Math.PI), T + 216 + 128 * e, 0.86 + 0.12 * e); gin.style.rotate = `${-3 * Math.sin(p * Math.PI)}deg`; });
    gin.style.rotate = ''; await wait(140); set(null); sfx('landen'); await hopTo([L + 40, 704], 0.98, 26, 330);
    norm(); G.face = 1; if (D.goal && D.goal.tag === 'ru') D.goal = null; D.hop = 1; bark(); fx('💗', G.x, G.y - 330, G.f, 2); G.busy = false;
  }
  /* ===== Baumhaus: die Strickleiter hinauf und auf den Balkon. Noch einmal tippen = hinein ===== */
  const TB = (el) => { const L = el.base.l, T = el.base.t; return { a: [L + 316, T + 606], b: [L + 316, T + 330], c: [L + 418, T + 342] }; };
  async function treeUp(el) {
    const q = TB(el); G.busy = true; D.goal = { x: q.a[0] - 190, y: 712, tag: 'bh' }; dogGo(q.a[0] - 190, 712); pz(700); await climb(q.a, q.b, 0.9, 0.47, 7, 300);
    set(null); await hopTo(q.c, 0.45, 8, 420); G.face = 1; G.use = el; TREE = el; G.busy = false; fx('💗', q.c[0], q.c[1] - 190, 0, 2); D.hop = 1; bark();
  }
  async function treeDown() {
    const el = TREE, q = TB(el); G.busy = true; TREE = null; G.use = null; await hopTo(q.b, 0.47, 8, 380); await climb(q.b, q.a, 0.47, 0.9, 7, 240); norm(); at(q.a[0], 650, 0); if (D.goal && D.goal.tag === 'bh') D.goal = null; G.busy = false;
  }
  ACT.use = (x, el) => {
    const u = el.dataset.use || '';
    if (u === 'u_slide' && has('po_kl') && has('po_ru')) return walkTo(el.base.l + 268, 662, () => { if (!G.busy) slide(el); });
    if (u === 'u_treehouse' && has('po_kl')) { if (TREE === el) { TREE = null; norm(); G.use = el; return use0(x, el); } return walkTo(el.base.l + 316, 650, () => { if (!G.busy) treeUp(el); }); }
    return use0(x, el);
  };
  { const w0 = walkTo; walkTo = function (x, y, then) { if (TREE && !G.busy) { treeDown().then(() => walkTo(x, y, then)); return; } return w0(x, y, then); }; }
  /* verlässt sie den Ort anders (Karte, Spielzeit vorbei), bleibt keine Haltung hängen */
  let lf = G.f; setInterval(() => { if (G.f !== lf) { lf = G.f; if (!G.busy) { if (TREE && G.use === TREE) G.use = null; TREE = null; norm(); } } if (TREE && G.f !== 0) { TREE = null; norm(); } }, 200);
})();
