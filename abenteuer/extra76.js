'use strict';
/* Bewegungen, die stimmen (Daniel 30.12.2026: "Momentan sitzt sie einfach da auf dem Wasser. Sie und der Hund sollen beide im Whirlpool sein.").
   Gleiche Datei in abenteuer/ und przygoda/. Teil 1: Whirlpool und Liege im Spa der Glamour-Suite (Stockwerk 32, extra62.js baut es und gibt V.spa her).
   Whirlpool: sie zieht den Badeanzug an, springt über den Rand ins Wasser, der Hund springt nach. Beide sitzen bis zur Brust im Wasser (Rand und Wasser liegen VOR ihnen),
   schaukeln leicht, planschen beim Antippen. Tippt man woanders hin, klettern beide mit einem Hopser heraus, der Hund schüttelt sich, dann geht sie los.
   Liege: Bademantel, Turban, Gurken auf den Augen, sie liegt. Bilder: img/wp_*.webp (bewegung/werkzeug/bilder.py). Während beidem ist G.use der Platz (wie bei Möbeln). */
/*MAN*/Object.assign(MAN, {"wp_a":{"w":419,"h":440},"wp_b":{"w":482,"h":440},"wp_c":{"w":455,"h":440},"wp_hund_a":{"w":329,"h":440},"wp_hund_b":{"w":324,"h":440},"wp_sprung":{"w":458,"h":620},"wp_liege":{"w":489,"h":420},"wp_hund_s":{"w":600,"h":330}});/*MAN*/
(function () {
  const V = window.__vl; if (!V || !V.spa || !floors[32] || !MAN.wp_a) return;
  const F = 32, FL = floors[F], P3 = PW * 3, SP = V.spa, seat = SP.tubSeat;
  const WY = 434, GX = P3 + 515, DX = P3 + 672, OUTX = P3 + 455, OUTD = P3 + 735;      /* Wasserlinie, Plätze im Wasser, Plätze am Boden */
  V.css(`
.wp-in{position:absolute;top:0;height:464px;overflow:hidden;pointer-events:none;z-index:4}
.wp-in>div{position:absolute;transform-origin:50% 100%}
.wp-in img{position:absolute;left:0;top:0;width:100%;height:100%;opacity:0;transition:opacity .16s linear .14s;max-width:none}
.wp-in img.cur,.wp-in img.cur+.hairl.on{opacity:1;transition-delay:0s}
.wp-fr{position:absolute;pointer-events:none;z-index:5;opacity:0;-webkit-mask-image:linear-gradient(rgba(0,0,0,0),rgba(0,0,0,.72) 7px,#000 20px);mask-image:linear-gradient(rgba(0,0,0,0),rgba(0,0,0,.72) 7px,#000 20px)}
.wp-ring{position:absolute;height:17px;border-radius:50%;pointer-events:none;z-index:6;opacity:0;transition:opacity .4s;background:radial-gradient(closest-side,rgba(255,255,255,0) 52%,rgba(255,255,255,.85) 72%,rgba(255,255,255,.35) 86%,rgba(255,255,255,0));animation:wpring 1.9s ease-in-out infinite alternate}
.wp-ring.on{opacity:.95}@keyframes wpring{from{transform:scale(.94,.85)}to{transform:scale(1.07,1.1)}}
.wp-bl{position:absolute;pointer-events:none;z-index:6;opacity:0;transition:opacity .6s}.wp-bl.on{opacity:1}
.wp-bl i{position:absolute;bottom:0;border-radius:50%;border:2px solid rgba(255,255,255,.9);background:radial-gradient(circle at 32% 30%,rgba(255,255,255,.9),rgba(255,255,255,.18) 45%);animation:wpbl 2s ease-in infinite}
@keyframes wpbl{0%{transform:translateY(6px) scale(.3);opacity:0}25%{opacity:1}80%{opacity:.8}100%{transform:translateY(-34px) scale(1.1);opacity:0}}
.wp-dr{position:absolute;width:8px;height:11px;border-radius:50% 50% 50% 50%/62% 62% 38% 38%;background:linear-gradient(#fff 30%,#d9f6fa);box-shadow:0 0 2px rgba(60,160,185,.45);pointer-events:none;z-index:800}
.wp-fly{position:absolute;left:0;top:0;pointer-events:none;z-index:760}.wp-fly img{position:absolute;max-width:none}
.wp-puff{position:absolute;width:260px;height:340px;margin:-170px 0 0 -130px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,255,255,.98),rgba(255,236,247,.9) 45%,rgba(255,220,240,0));pointer-events:none;z-index:790}
.wp-lie{position:absolute;pointer-events:none;z-index:4;opacity:0;transition:opacity .3s;transform-origin:50% 100%}.wp-lie.on{opacity:1}
.wp-lie img{position:absolute;inset:0;width:100%;height:100%}
`);
  /* Bilder erst holen, wenn sie auf dieser Etage ist */
  const late = []; const pic = (p, n, hair) => { const i = $('img', '', p); i.alt = ''; i.draggable = false; late.push([i, 'img/' + n + '.webp']); i.dataset.n = n; if (hair) { const h = $('img', 'hairl', p); h.dataset.h = 'img/h/' + n + '.webp'; h.alt = ''; } return i; };
  const load = () => { late.splice(0).forEach(([i, s]) => { i.src = s; }); if (typeof hairApply === 'function') hairApply(); };
  const seeT = setInterval(() => { if (G.f === F) { clearInterval(seeT); load(); } }, 700);

  /* ----- Wasser: die Figuren stecken hinter dem vorderen Rand und unter der Wasserlinie ----- */
  const inn = $('div', 'wp-in', FL); inn.style.cssText = `left:${P3 + 340}px;width:500px`;
  const fr = $('div', 'wp-fr', FL); fr.style.cssText = `left:${P3 + 392}px;top:${WY - 4}px;width:396px;height:46px;background:url(img/vl_g2.jpg) -392px ${4 - WY}px/1152px 768px`;
  const fig = (names, x, h, hair) => {                      /* h = Höhe über Wasser, das Bild steckt noch 24 Punkte tiefer */
    const m = MAN[names[0]], H = h + 24, w = H * m.w / m.h, d = $('div', '', inn); d.style.cssText = `left:${x - P3 - 340 - w / 2}px;top:${WY - h}px;width:${w}px;height:${H}px;visibility:hidden`;
    d.pics = names.map((n) => { const i = pic(d, n, hair), q = MAN[n], s = H / m.h, h2 = d.lastChild, st = `width:${q.w * s * (q.k || 1)}px;height:${q.h * s * (q.k || 1)}px;left:${(w - q.w * s * (q.k || 1)) / 2 + (q.dx || 0) * s}px;top:${H - q.h * s * (q.k || 1)}px`; i.style.cssText = st; if (h2 !== i) h2.style.cssText = st; return i; });
    d.show = (k) => d.pics.forEach((i, j) => i.classList.toggle('cur', j === k)); d.show(0);
    const r = $('div', 'wp-ring', FL); r.style.cssText = `left:${x - w * 0.46}px;width:${w * 0.92}px;top:${WY - 9}px`; d.ring = r; d.x = x; d.h = h; return d;
  };
  const gF = fig(['wp_a', 'wp_b', 'wp_c'], GX, 138, true), dF = fig(['wp_hund_a', 'wp_hund_b'], DX, 106);
  const bl = $('div', 'wp-bl', FL); bl.style.cssText = `left:${P3 + 408}px;width:365px;top:${WY - 30}px;height:44px`;
  for (let i = 0; i < 20; i++) { const b = $('i', '', bl), s = 5 + Math.random() * 9; b.style.cssText = `left:${Math.random() * 98}%;bottom:${Math.random() * 22}px;width:${s}px;height:${s}px;animation-delay:${-Math.random() * 2}s;animation-duration:${1.3 + Math.random() * 1.3}s`; }

  /* ----- kleine Helfer ----- */
  const anim = (ms, fn) => new Promise((ok) => { const t0 = performance.now(); (function f() { const p = Math.min(1, (performance.now() - t0) / ms); fn(p); if (p < 1) requestAnimationFrame(f); else ok(); })(); });
  const splash = (x, y, n, w) => { for (let i = 0; i < n; i++) { const e = $('i', 'wp-dr', FL), a = (Math.random() - 0.5) * 2, vx = a * (w || 120), up = 60 + Math.random() * 110 * (1.1 - Math.abs(a) * 0.5), s = 0.35 + Math.random() * Math.random() * 1.1; e.style.left = x - 4 + 'px'; e.style.top = y - 7 + 'px';
    e.animate([{ transform: `translate(0,0) scale(${s})`, easing: 'cubic-bezier(.2,.7,.5,1)' }, { transform: `translate(${vx * 0.55}px,${-up}px) scale(${s})`, easing: 'cubic-bezier(.5,0,.8,.4)', offset: 0.45 }, { transform: `translate(${vx}px,8px) scale(${s * 0.7})`, opacity: 0.6 }], { duration: 620 + Math.random() * 320, delay: Math.random() * 70, fill: 'both' }).onfinish = () => e.remove(); } };
  const puff = (x, y) => { const e = $('i', 'wp-puff', FL); e.style.left = x + 'px'; e.style.top = y + 'px'; e.animate([{ transform: 'scale(.3)', opacity: 0 }, { transform: 'scale(1)', opacity: 1, offset: 0.4 }, { transform: 'scale(1.25)', opacity: 0 }], { duration: 620 }).onfinish = () => e.remove(); fx('✨', x, y - 60, F, 4); sfx('zauber', { v: 0.6 }); };
  /* fliegendes Bild: Mitte unten in Punkten, sf = Blickrichtung */
  const fly = (n, h, hair) => { const m = MAN[n], w = h * m.w / m.h, d = $('div', 'wp-fly', FL), i = $('img', '', d), st = `width:${w}px;height:${h}px;left:${-w / 2}px;top:${-h}px`; i.src = 'img/' + n + '.webp'; i.style.cssText = st;
    if (hair) { const q = $('img', 'hairl', d); q.dataset.h = 'img/h/' + n + '.webp'; q.style.cssText = st; if (MKS.hair) { q.src = q.dataset.h; q.style.filter = MK.hair[2][MKS.hair - 1][0]; q.style.opacity = 1; } }
    d.at = (x, y, s, r, sf) => { d.style.transform = `translate(${x}px,${y}px) rotate(${r || 0}deg) scale(${s * (sf || 1)},${s})`; }; return d; };
  const scY = (y) => 0.9 + (y - 640) / 110 * 0.14;
  /* Sprung im Bogen; into: das letzte Stück taucht hinter Rand und Wasserlinie ein */
  async function hop(d, a, b, top, ms, sf, into, tilt) {
    const s0 = scY(a[1] > 600 ? a[1] : 700), s1 = scY(b[1] > 600 ? b[1] : 700), k0 = a[1] > 600 ? s0 : 0.82, k1 = b[1] > 600 ? s1 : 0.82; let moved = !!(a[1] < 600);
    if (moved) { inn.appendChild(d); d.style.zIndex = 0; }
    await anim(ms, (p) => {
      const x = a[0] + (b[0] - a[0]) * p, y = a[1] + (b[1] - a[1]) * p - 4 * top * p * (1 - p);
      if (into && !moved && p > 0.8) { moved = true; inn.appendChild(d); }                                             /* über dem Wasser: jetzt hinter den Rand */
      if (!into && moved && p > 0.3) { moved = false; FL.appendChild(d); }
      const off = moved ? P3 + 340 : 0; d.at(x - off, y, k0 + (k1 - k0) * p, (tilt || 0) * (p * 2 - 1), sf);
    });
  }
  const shake = () => { sfx('hund_schuettel'); dIdle.animate([0, -7, 7, -7, 7, -5, 5, 0].map((r) => ({ transform: `rotate(${r}deg)`, transformOrigin: '50% 92%' })), { duration: 900 }); for (let i = 0; i < 4; i++) setTimeout(() => splash(D.x, D.y - 95, 9, 190), i * 190); };

  /* ----- Baden ----- */
  let IN = false, lifeT = 0, bobs = [], tapX = 0, mus = 0;
  stage.addEventListener('pointerdown', (e) => { tapX = pt(e).x + camX; }, true);
  const up = (d) => d.animate([{ transform: 'translateY(95px)' }, { transform: 'translateY(-9px)', offset: 0.65 }, { transform: 'none' }], { duration: 520, easing: 'ease-out' });
  const show = (d) => { d.style.visibility = 'visible'; d.show(0); up(d); d.ring.classList.add('on'); bobs.push(d.animate([{ translate: '0 -2.5px', rotate: '-.8deg' }, { translate: '0 3.5px', rotate: '.9deg' }], { duration: d === gF ? 1700 : 1350, direction: 'alternate', iterations: Infinity, easing: 'ease-in-out' })); };
  const clear = () => { clearTimeout(lifeT); bobs.splice(0).forEach((b) => b.cancel()); [gF, dF].forEach((d) => { d.style.visibility = 'hidden'; d.ring.classList.remove('on'); }); fr.style.opacity = 0; bl.classList.remove('on'); IN = false; };
  let calm = 0;
  function life() {                                          /* von selbst: geniessen, schauen, manchmal planschen */
    clearTimeout(lifeT); lifeT = setTimeout(() => {
      if (!IN) return; calm = (calm + 1) % 4; if (calm === 3) plansch(gF, true); else { gF.show([0, 2, 0][calm]); dF.show(calm === 1 ? 1 : 0); }
      life();
    }, 2600 + Math.random() * 1600);
  }
  function plansch(d, self) {
    const x = d.x; if (d === gF) { gF.show(1); setTimeout(() => IN && gF.show(0), 1100); if (!self) dF.show(1); setTimeout(() => IN && dF.show(0), 900); } else { dF.show(0); sfx('hund_freut', { v: 0.7 }); }
    d.animate([{ transform: 'none' }, { transform: 'translateY(-11px) scale(1.03)' }, { transform: 'none' }], { duration: 420, easing: 'ease-out' });
    sfx('platsch', { v: self ? 0.45 : 0.9 }); splash(x - 46, WY, self ? 6 : 12, 100); splash(x + 46, WY, self ? 6 : 12, 100); if (!self) { fx('🫧', x, WY - 130, F, 2); life(); }
  }
  async function rein() {
    G.busy = true; G.face = 1; load(); D.goal = null; const q = D.x, qy = D.y;
    G.use = seat; seat.classList.add('used'); G.sit = null;
    puff(G.x, G.y - 160); await wait(250); girl.style.visibility = 'hidden';
    const s = fly('wp_sprung', 262, true); s.at(G.x, G.y, scY(G.y), 0, 1); await wait(330);
    if (!SP.on()) SP.jets(true); fr.style.opacity = 1; sfx('hopp');
    await hop(s, [G.x, G.y], [GX, WY + 78], 150, 780, 1, true, 10); s.remove();
    sfx('platsch_gross'); splash(GX, WY, 34, 170); show(gF); gF.show(1); bl.classList.add('on'); setTimeout(() => gF.show(0), 1200);
    /* der Hund schaut kurz und springt nach */
    await wait(420); bark(); D.hop = 1; await wait(520);
    dog.style.opacity = 0; const h = fly('wp_hund_s', 165 * (MAN.wp_hund_s.r || 1)), dir = DX > q ? 1 : -1; hop0 = q;
    await hop(h, [q, qy], [DX, WY + 70], 150, 760, dir, true, 14); h.remove();
    sfx('platsch_gross', { v: 0.8 }); splash(DX, WY, 30, 160); show(dF); gF.show(1); setTimeout(() => IN && gF.show(0), 1100); fx('💗', GX + 80, WY - 170, F, 3);
    IN = true; D.x = OUTD; D.y = 712; D.goal = { x: OUTD, y: 712, hide: true }; G.busy = false; calm = 0; life();
  }
  let hop0 = 0;
  async function raus() {
    G.busy = true; IN = false; clearTimeout(lifeT);
    const s = fly('wp_sprung', 262, true), h = fly('wp_hund_s', 165 * (MAN.wp_hund_s.r || 1));
    gF.style.visibility = 'hidden'; gF.ring.classList.remove('on'); sfx('platsch'); splash(GX, WY, 22, 130);
    const a = hop(s, [GX, WY + 78], [OUTX, 690], 150, 720, -1, false, -8).then(() => { sfx('landen'); splash(OUTX, 680, 8, 80); });
    h.style.visibility = 'hidden'; await wait(260); h.style.visibility = ''; dF.style.visibility = 'hidden'; dF.ring.classList.remove('on'); sfx('platsch', { v: 0.8 }); splash(DX, WY, 20, 130);
    const b = hop(h, [DX, WY + 70], [OUTD, 712], 150, 700, 1, false, 12).then(() => { h.remove(); D.x = OUTD; D.y = 712; D.face = 1; D.mov = false; D.goal = null; dogPose(-1); dog.style.opacity = 1; shake(); });
    await a; await wait(160); puff(OUTX, 530); await wait(250); s.remove(); clear(); seat.classList.remove('used');
    G.x = G.tx = OUTX; G.y = G.ty = 690; G.face = 1; G.use = null; girl.style.visibility = 'visible'; await b; await wait(420); G.busy = false;
  }
  ACT.vltub = (x, el) => {
    if (IN) { plansch(tapX > (GX + DX) / 2 ? dF : gF); return; }
    walkTo(OUTX, 690, () => { if (G.f !== F || G.busy) return; rein(); });
  };
  /* Wasserhahn: Sprudel aus und an */
  V.hot(F, P3 + 520, 285, 130, 76, 'vlhahn', P3 + 455);
  ACT.vlhahn = (x) => { const an = () => { const z = !SP.on(); SP.jets(z); if (!z) sfx('schalter'); }; if (IN) { an(); bl.classList.toggle('on', SP.on()); return; } walkTo(x, 690, () => { ACT.vltub(x, seat); }); };

  /* ----- Liege ----- */
  const L = SP.liege, lm = MAN.wp_liege, lw = 232, lie = $('div', 'wp-lie', FL); let LI = false;
  lie.style.cssText = `left:${P3 + 72}px;top:${462 - lw * lm.h / lm.w}px;width:${lw}px;height:${lw * lm.h / lm.w}px`; pic(lie, 'wp_liege');
  lie.animate([{ transform: 'scaleY(1)' }, { transform: 'scaleY(1.014)' }], { duration: 2100, direction: 'alternate', iterations: Infinity, easing: 'ease-in-out' });
  const lieEnd = () => { LI = false; lie.classList.remove('on'); };
  L.dataset.act = 'vllie';
  ACT.vllie = (x, el) => {
    if (LI) { fx('😌', P3 + 170, 270, F, 1); sfx('stoff', { v: 0.5 }); return; }
    walkTo(P3 + 200, 690, async () => {
      if (G.f !== F || G.busy) return; G.busy = true; load(); G.use = el; puff(G.x, G.y - 160); await wait(250); girl.style.visibility = 'hidden'; await wait(200);
      lie.classList.add('on'); lie.animate([{ translate: '26px 60px', scale: 1.12 }, { translate: '0 0', scale: 1 }], { duration: 420, easing: 'ease-out' }); sfx('stoff'); LI = true; G.busy = false; if (el.vlAfter) el.vlAfter(el);
    });
  };
  setInterval(() => { if (LI && G.use === L && G.f === F && Math.random() < 0.4) fx(Math.random() < 0.5 ? '💤' : '🎵', P3 + 150, 285, F, 1); }, 3400);

  /* ----- Aufstehen: zuerst heraus, dann losgehen ----- */
  { const w0 = walkTo; walkTo = function (x, y, then) {
    if (G.busy || G.f !== F) return w0(x, y, then);
    if (IN) { raus().then(() => walkTo(x, y, then)); return; }
    if (LI) { lieEnd(); G.x = G.tx = P3 + 200; puff(G.x, G.y - 160); }
    return w0(x, y, then);
  }; }
  /* verlässt sie die Etage anders (Karte, Spielzeit vorbei), bleibt nichts hängen */
  setInterval(() => { if (IN && (G.f !== F || G.use !== seat)) { clear(); seat.classList.remove('used'); } if (LI && (G.f !== F || G.use !== L)) lieEnd(); }, 300);
  window.__wp = { rein, raus, in: () => IN, plansch, gF, dF, lie };
})();
