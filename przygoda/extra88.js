'use strict';
/* -9 Gartenhöhle (Kern: extra80.js). Wasserfall und Pool mit Flamingo, Magischer Himmel mit Tag und Nacht (Sterne antippen), Liegen, Pergola, Brücke, Teich mit Kois zum Füttern. */
(function () {
  const U = window.__uh; if (!U || !U.is(42)) return;
  const L = U.L, F = 42, FL = floors[F], P1 = PW, P2 = PW * 2, P3 = PW * 3, S = U.S;
  const M = {
    sofa: [[320, 440, 200, 110, 420, 590], [560, 440, 200, 110, 660, 590]], latern: [[930, 420, 110], [P1 + 60, 300, 90], [P3 + 1080, 330, 100]], blume: [[60, 430, 200, 130], [P1 + 960, 480, 160, 90]],
    fall: [P1 + 300, 130, 330, 330], pool: [P1 + 260, P1 + 900, 530], steg: P1 + 940,
    liege: [[P2 + 150, 480, 220, 110], [P2 + 420, 480, 220, 110], [P2 + 690, 480, 220, 110], [P2 + 930, 480, 200, 110]], himmel: [P2 + 120, 20, 900, 330],
    tisch: [[P3 + 760, 470, 110, 130], [P3 + 960, 470, 110, 130]], teich: [P3 + 180, 560, 460, 80], bruecke: [P3 + 160, 400, 480, 130]
  }; U.M42 = M; const mid = (r) => r[0] + r[2] / 2;
  M.sofa.forEach((s) => U.seat(F, ...s, 0.84)); M.liege.forEach((r) => U.seat(F, ...r, mid(r), r[1] + 100, 0.8, () => { fx('😎', mid(r), r[1] - 200, F, 1); U.chime(523, 659, 784); })); M.tisch.forEach((r) => U.seat(F, ...r, mid(r), r[1] + 108, 0.8, () => { fx('🍓', mid(r), r[1] - 200, F, 1); U.plop(600); }));
  M.blume.forEach((r) => U.poke(F, ...r, (x) => { U.fxs(['🦋', '🌸', '🐝'], x, r[1] - 40, 5); U.chime(1175, 1397, 1568); }));

  /* ===== Himmel: Tag und Nacht, Sterne antippen ===== */
  const nacht = $('div', 'uh-nacht', FL), hi = $('div', 'uh-hi', FL), [hx, hy, hw, hh] = M.himmel; hi.style.cssText = `left:${hx}px;top:${hy}px;width:${hw}px;height:${hh}px`;
  const gl = M.latern.map(([x, y, r]) => { const g = $('div', 'uh-glow', FL); g.style.cssText = `left:${x - r}px;top:${y - r}px;width:${2 * r}px;height:${2 * r}px;z-index:763`; return g; });
  const TON = [523, 587, 659, 784, 880, 1047, 1175, 1319]; for (let i = 0; i < 26; i++) { const a = Math.random() * 2 * Math.PI, r = Math.sqrt(Math.random()) * 0.86, s = $('i', '', hi); s.style.cssText = `left:${50 + Math.cos(a) * r * 50}%;top:${46 + Math.sin(a) * r * 44}%;--g:${U.rnd(0.6, 1.5)};animation-delay:${-U.rnd(0, 3)}s`; s.addEventListener('pointerdown', (e) => { if (!hi.classList.contains('on')) return; e.stopPropagation(); const q = U.pick(TON); tone(q, 0.7, 'sine', 0.07); tone(q * 2, 0.4, 'sine', 0.02); s.classList.remove('p'); void s.offsetWidth; s.classList.add('p'); }); }
  const stell = () => { nacht.classList.toggle('on', !!S.nacht); hi.classList.toggle('on', !!S.nacht); gl.forEach((g) => g.classList.toggle('on', !!S.nacht)); }; stell();
  U.act('uhhimmel', () => { S.nacht = S.nacht ? 0 : 1; U.keep(); stell(); if (S.nacht) { U.chime(784, 659, 523, 392); setTimeout(schnuppe, 1500); } else U.chime(392, 523, 659, 784); });
  const schnuppe = () => { if (!S.nacht || G.f !== F) return; const s = $('div', 'uh-schn', hi); s.style.left = U.rnd(35, 80) + '%'; s.style.top = U.rnd(8, 35) + '%'; setTimeout(() => s.remove(), 1200); }; setInterval(() => { if (Math.random() < 0.4) schnuppe(); }, 5000);
  U.hot(F, hx, hy, hw, hh, 'uhhimmel', mid(M.himmel)); M.latern.forEach(([x, y]) => U.hot(F, x - 45, y - 60, 90, 120, 'uhhimmel', x));

  /* ===== Wasserfall: Tropfen und Rauschen ===== */
  { const [x, y, w, h] = M.fall, d = $('div', 'uh-fallw', FL); d.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px`; for (let i = 0; i < 16; i++) { const t = $('i', '', d); t.style.cssText = `left:${U.rnd(4, 96)}%;height:${U.rnd(26, 70)}px;animation-duration:${U.rnd(0.7, 1.3)}s;animation-delay:${-U.rnd(0, 1.3)}s`; }
    U.hot(F, x, y, w, h, 'uhfall', x + w / 2); U.act('uhfall', () => { U.noise(1.4, 0.07, 500); U.fxs(['💦', '💧'], x + w / 2, y + h - 60, 10); }); setInterval(() => { if (G.f === F && !XO && Math.abs(G.x - x - w / 2) < 900) U.noise(1.6, 0.008, 700); }, 1500); }

  /* ===== Pool: auf dem Flamingo treiben ===== */
  if (MAN.uh_sp_flamingo) {
    const [x0, x1, wy] = M.pool, m = MAN.uh_sp_flamingo, W = 280, H = W * m.h / m.w, e = $('img', 'uh-i', FL); e.src = 'img/uh_sp_flamingo.webp'; e.alt = ''; e.draggable = false; e.style.cssText = `position:absolute;left:0;top:0;width:${W}px;height:${H}px;pointer-events:none;z-index:${wy + 14}`;
    const C = { x: x1 - 160, zx: x1 - 160, dir: -1, q: null }; let t = 0, last = performance.now(), wl = 0;
    const put = () => { const b = Math.sin(t * 1.7) * 4; e.style.transform = `translate(${C.x - W / 2}px,${wy + 26 - H + b}px) rotate(${Math.sin(t * 1.3) * 1.6}deg) scaleX(${C.dir})`; return b; };
    U.hot(F, x0, wy - 60, x1 - x0, 110, 'uhpool', M.steg);
    const runter = () => { const q = C.q; if (!q) return; C.q = null; U.free(); if (G.sit === q) G.sit = null; G.x = G.tx = M.steg; G.y = G.ty = 690; U.noise(0.3, 0.06, 600); };
    U.act('uhpool', () => { if (C.q && G.sit === C.q) { U.noise(0.4, 0.06, 600); U.fxs(['💦'], C.x, wy - 60, 4); return; } walkTo(M.steg, 670, () => U.go(async () => { const ax = G.x; C.dir = -1; C.zx = C.x = x1 - 160; U.boing(200, 500, 0.3); await U.anim(650, (p) => U.at(ax + (C.x - ax) * p, G.y + (wy - 30 - G.y) * p - Math.sin(p * Math.PI) * 150)); U.noise(0.5, 0.08, 600); U.fxs(['💦'], C.x, wy - 60, 6); }).then(() => { if (!U.is(G.f)) return; G.y = G.ty = 670; C.q = U.sit(C.x, wy - 8, 0.8); lgToast(L('Tippe ins Wasser, dann schwimmt der Flamingo dorthin. Tippe auf den Rasen zum Aussteigen.', 'Dotknij wody, a flaming tam popłynie. Dotknij trawy, żeby wysiąść.'), 4600); })); });
    /* Tippen ins Wasser lenkt, sonst wo steigt sie aus (walkTo beendet das Sitzen von selbst) */
    FL.addEventListener('pointerdown', (ev) => { if (!C.q || G.sit !== C.q) return; const r = stage.getBoundingClientRect(), s = r.width / 1024, x = (ev.clientX - r.left) / s + camX, y = (ev.clientY - r.top) / s; if (y > wy - 90 && y < wy + 70 && x > x0 - 40 && x < x1 + 40) { ev.stopPropagation(); C.zx = Math.max(x0 + 130, Math.min(x1 - 130, x)); U.noise(0.3, 0.04, 700); } }, true);
    (function tick(now) { const dt = Math.min(0.05, (now - last) / 1000); last = now; if (G.f === F) { t += dt; const d = C.zx - C.x; if (Math.abs(d) > 3) { C.dir = d > 0 ? 1 : -1; C.x += Math.sign(d) * Math.min(Math.abs(d), 120 * dt); wl += dt; if (wl > 0.8) { wl = 0; fx('〰️', C.x - C.dir * 130, wy, F, 1); } } const b = put(); if (C.q) { if (G.sit === C.q) { C.q.sx = C.x - C.dir * 16; C.q.sy = wy - 8 + b; G.x = G.tx = C.x; gin.style.clipPath = U.clip(34); } else runter(); } } requestAnimationFrame(tick); })(last);
    addEventListener('uh-leave', () => { if (C.q) { C.q = null; U.free(); } }); U.flam = C;
  }

  /* ===== Teich: Kois füttern ===== */
  if (MAN.uh_sp_koi1) {
    const [x, y, w, h] = M.teich, box = $('div', 'uh-teich', FL); box.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px`; const m = MAN.uh_sp_koi1, KO = [];
    for (let i = 0; i < 5; i++) { const e = $('img', 'uh-i', box), kw = 64 + i * 7; e.src = 'img/uh_sp_koi1.webp'; e.alt = ''; e.style.cssText = `position:absolute;left:0;top:0;width:${kw}px;height:${kw * m.h / m.w}px;opacity:.86;filter:hue-rotate(${[0, 14, -14, 25, 0][i]}deg) saturate(${[1, 0.35, 1.2, 1, 0.1][i]})`; KO.push({ e, kw, kh: kw * m.h / m.w, x: U.rnd(40, w - 40), y: U.rnd(20, h - 20), v: U.rnd(22, 40), zx: 0, zy: 0, d: 1, w: 0 }); }
    let fut = 0, fx0 = 0, last = performance.now(); (function tick(now) { const dt = Math.min(0.05, (now - last) / 1000); last = now; if (G.f === F) KO.forEach((k, i) => { k.w -= dt; if (fut > now) { k.zx = fx0 + (i - 2) * 34; k.zy = h * 0.5 + (i % 2 ? 12 : -8); } else if (k.w < 0 || Math.hypot(k.zx - k.x, k.zy - k.y) < 8) { k.w = U.rnd(3, 7); k.zx = U.rnd(40, w - 40); k.zy = U.rnd(18, h - 14); } const dx = k.zx - k.x, dy = k.zy - k.y, d = Math.hypot(dx, dy) || 1, v = Math.min(d, k.v * (fut > now ? 3.2 : 1) * dt); k.x += dx / d * v; k.y += dy / d * v; if (Math.abs(dx) > 4) k.d = dx > 0 ? 1 : -1; k.e.style.transform = `translate(${k.x - k.kw / 2}px,${k.y - k.kh / 2}px) scaleX(${k.d}) rotate(${Math.sin(now / 160 + i) * 3}deg)`; }); requestAnimationFrame(tick); })(last);
    let ge = 0; U.hot(F, x, y - 20, w, h + 30, 'uhkoi', mid(M.teich)); U.act('uhkoi', (a) => walkTo(a, 710, () => { if (!U.is(G.f)) return; fx0 = Math.max(80, Math.min(w - 80, G.x - x)); fut = performance.now() + 4200; for (let i = 0; i < 7; i++) setTimeout(() => { const b = $('div', 'uh-futter', box); b.style.left = fx0 + U.rnd(-60, 60) + 'px'; b.style.top = h / 2 + U.rnd(-18, 18) + 'px'; U.plop(700 + U.rnd(0, 300)); setTimeout(() => b.remove(), 2300 + i * 150); }, i * 130); if (++ge % 3 === 0) doneCalm(); }));
  }
  /* ===== Brücke: hinauf und in die Hände klatschen, unten springt ein Fisch ===== */
  { const b = M.bruecke; U.poke(F, ...b, (x) => { [0, 1, 2, 3].forEach((i) => tone(150 + i * 12, 0.07, 'triangle', 0.09, i * 0.16)); setTimeout(() => { fx('🐟', x, b[1] + 90, F, 1); U.plop(380); U.noise(0.2, 0.04, 800); }, 800); }); }

  U.css(`
.uh-nacht{position:absolute;inset:0;z-index:760;pointer-events:none;background:rgba(10,14,60,.62);opacity:0;transition:opacity 1.4s}.uh-nacht.on{opacity:1}
.uh-hi{position:absolute;z-index:762;border-radius:50%;pointer-events:none;opacity:0;transition:opacity 1.6s;background:radial-gradient(ellipse at 50% 45%,rgba(22,26,86,.96) 40%,rgba(22,26,86,.75) 62%,rgba(22,26,86,0) 71%);overflow:hidden}.uh-hi.on{opacity:1}.uh-hi.on i{pointer-events:auto}
.uh-hi i{position:absolute;width:44px;height:44px;margin:-22px;display:flex;align-items:center;justify-content:center;animation:uhfunk 2.6s infinite alternate ease-in-out}.uh-hi i:before{content:"";width:calc(9px*var(--g));height:calc(9px*var(--g));border-radius:50%;background:#fff;box-shadow:0 0 8px 3px rgba(190,210,255,.8),0 0 22px 6px rgba(150,170,255,.4)}.uh-hi i.p:before{animation:uhstp .7s}@keyframes uhfunk{from{opacity:.45}to{opacity:1}}@keyframes uhstp{40%{transform:scale(3)}}
.uh-schn{position:absolute;width:130px;height:4px;border-radius:2px;background:linear-gradient(90deg,#fff,rgba(255,255,255,0));animation:uhschn 1.1s ease-in both;transform:rotate(-28deg)}@keyframes uhschn{from{opacity:0;translate:60px -32px}30%{opacity:1}to{opacity:0;translate:-190px 102px}}
.uh-fallw{position:absolute;z-index:2;overflow:hidden;pointer-events:none;-webkit-mask-image:linear-gradient(transparent,#000 12%,#000 85%,transparent);mask-image:linear-gradient(transparent,#000 12%,#000 85%,transparent)}.uh-fallw i{position:absolute;top:-80px;width:4px;border-radius:3px;background:linear-gradient(rgba(255,255,255,0),rgba(255,255,255,.75));animation:uhfallw 1s linear infinite}@keyframes uhfallw{to{transform:translateY(480px)}}
.uh-teich{position:absolute;z-index:3;overflow:hidden;border-radius:50%;pointer-events:none}.uh-futter{position:absolute;width:9px;height:9px;border-radius:50%;background:#b5651d;box-shadow:0 1px 2px rgba(0,0,0,.4)}
`);
})();
