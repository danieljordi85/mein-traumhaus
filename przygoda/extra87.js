'use strict';
/* -8 Ankleide und Turnhalle (Kern: extra80.js). Kleiderschrank, Schminkspiegel, Schubladen; Rutsche mit Leiter, Trampolin (noch einmal tippen = Salto), Sprossenwand, Teddy. */
(function () {
  const U = window.__uh; if (!U || !U.is(41)) return;
  const L = U.L, F = 41, FL = floors[F], P1 = PW, P2 = PW * 2, P3 = PW * 3, K = U.klapp, blatt = () => { U.noise(0.3, 0.02, 3000); U.chime(784, 988); };
  U.lamps(F, [[825, 225, 120, 56, 92], [P1 + 575, 262, 130, 86, 130], [P2 + 270, 202, 120, 56, 90], [P2 + 942, 202, 120, 56, 90], [P3 + 405, 118, 260, 520, 62]]);
  /* Kleiderschrank: Kleider, Pullover, Hüte, Taschen, Schuhe, Schubladen (alles wirklich zum Anziehen) */
  U.hot(F, 138, 165, 385, 305, 'outfit', 400); if (ACT.askast) U.hot(F, 535, 165, 145, 300, 'askast', 700); if (ACT.aslade) { U.hot(F, 145, 476, 375, 66, 'aslade', 330); U.hot(F, 535, 470, 145, 72, 'aslade', 700); U.hot(F, P1 + 230, 368, 408, 180, 'aslade', P1 + 435); U.hot(F, P1 + 322, 326, 82, 42, 'aslade', P1 + 363); }
  /* Standspiegel: drehen und sich freuen */
  U.act('uhspiegel41', () => walkTo(880, 690, () => U.go(async () => { G.face = 1; U.chime(1047, 1319, 1568); const e = $('div', 'uh-blink uh-blink41', FL); setTimeout(() => e.remove(), 1300); for (const f of [-1, 1, -1, 1]) { G.face = f; await wait(190); } U.fxs(['✨', '💖', '👗'], 950, 230, 5); fx('😍', G.x, G.y - 330, F, 1); await wait(300); }))); U.hot(F, 870, 185, 160, 380, 'uhspiegel41', 950);
  U.seat(F, 735, 475, 150, 102, 810, 592, 0.84); U.seat(F, P1 + 896, 446, 134, 118, P1 + 963, 562, 0.82); U.seat(F, P2 + 70, 440, 200, 140, P2 + 170, 580, 0.86);
  if (typeof mkv !== 'undefined') { U.act('uhschmink', (x) => walkTo(x, 690, () => { if (!XO && !G.busy) xOpen('makeup', mkv, x, () => {}); })); U.hot(F, P1 + 842, 180, 238, 250, 'uhschmink', P1 + 963); }
  U.viele(F, 0, [[690, 228, 125, 245, ['🌿', '💧'], blatt, -120]]);
  U.viele(F, P1, [[60, 130, 190, 435, ['🌿', '💧', '🐞'], blatt], [640, 135, 200, 435, ['🌿', '💧', '🦋'], blatt, -130], [326, 130, 202, 166, ['🩰', '🎀', '✨'], [659, 784, 988, 1319], 130], [234, 240, 90, 128, ['🌸', '🦋'], [1175, 1397], 120], [412, 304, 142, 64, ['💜', '🌸', '✨'], () => { U.noise(0.35, 0.05, 4500); U.chime(1568, 2093); }]]);
  /* Teddy umarmen, weiche Wand als Klang-Wand */
  U.poke(F, P2 + 855, 335, 210, 240, (x) => { [150, 118, 132].forEach((q, i) => tone(q, 0.32, 'sawtooth', 0.035, i * 0.2)); U.fxs(['💗', '🧸'], x, 320, 5); }, -130);
  [[82, 88], [174, 88], [266, 84], [352, 86], [440, 82], [892, 84], [980, 88]].forEach(([l, w], i) => { const g = $('div', 'uh-polst', FL); g.style.cssText = `left:${P2 + l}px;top:280px;width:${w}px;height:${i < 5 ? 160 : 60}px`; U.poke(F, P2 + l, 280, w, i < 1 ? 155 : i < 4 ? 180 : 60, () => { g.classList.remove('an'); void g.offsetWidth; g.classList.add('an'); tone([262, 294, 330, 392, 440, 523, 587][i], 0.6, 'triangle', 0.09); U.noise(0.12, 0.03, 400); fx('🎵', P2 + l + w / 2, 270, F, 1); }, i > 4 ? -60 : 60); });
  U.poke(F, P3 + 700, 220, 118, 340, (x) => { U.fxs(['🌿', '💧'], x, 240, 5); blatt(); }, -110);

  /* ===== Rutsche: rechts hoch, nach links hinunter ===== */
  const weg = async (on) => { girl.style.transition = 'opacity .22s'; girl.style.opacity = on ? 0 : 1; await wait(240); };
  { const lx = P2 + 822, R = [[P2 + 716, 330], [P2 + 640, 390], [P2 + 560, 490], [P2 + 480, 556], [P2 + 392, 588], [P2 + 330, 600]];
    U.act('uhrut41', () => walkTo(lx, 690, () => U.go(async () => { G.face = -1; await U.climb(lx, 600, lx - 20, 405, 1500); await weg(true); U.pose = null; const q = U.sit(R[0][0], R[0][1], 0.76); G.x = G.tx = R[0][0]; U.free(); await weg(false); fx('👋', R[0][0], 90, F, 1); U.chime(784, 988, 1175); await wait(450); G.sit = null; await U.gleit(R, 0.76); fx('😄', G.x, 300, F, 2); })));
    U.hot(F, P2 + 310, 445, 235, 140, 'uhrut41', lx); U.hot(F, P2 + 530, 212, 275, 330, 'uhrut41', lx); U.hot(F, P2 + 690, 140, 170, 420, 'uhrut41', lx); }

  /* ===== Trampolin ===== */
  { const cx = P3 + 400, ty = 452, SC = 0.74; let J = null; const H = 30; U.hot(F, P3 + 95, 170, 605, 435, 'uhtramp', cx);
    const ende = () => { if (!J) return; J = null; gin.style.transition = 'translate .28s, scale .28s'; U.free(); setTimeout(() => { gin.style.transition = ''; }, 300); };
    U.act('uhtramp', () => { if (J) { J.salto = true; return; } walkTo(cx, 690, () => { if (!U.is(G.f) || XO || G.busy) return; const gy = G.y; U.go(async () => { U.boing(180, 420, 0.25); await U.anim(520, (p) => { U.at(cx, gy + (ty - gy) * p - Math.sin(p * Math.PI) * 60); U.skal(1 + (SC - 1) * p); }); }).then(() => { if (G.f !== F || XO) return; J = { t0: performance.now(), n: 0, s: -1, salto: false, gy };
      const st = (now) => { if (!J) return; if (G.f !== F || XO || G.sit || G.busy || Math.abs(G.tx - cx) > 4 || Math.abs(G.y - gy) > 4) { ende(); return; } const per = 800, k = (now - J.t0) / per, j = Math.floor(k), ph = k % 1; if (j !== J.n) { J.n = j; U.boing(160, 380 + Math.min(5, j) * 30, 0.22); if (J.salto) { J.s = j; J.salto = false; fx('🤸', cx, 190, F, 1); } }
        const amp = Math.min(125, 60 + j * 16) * (J.s === j ? 1.2 : 1), tief = Math.max(0, 1 - Math.min(ph, 1 - ph) * 9) * H * 0.5; U.at(cx, ty + tief - Math.sin(ph * Math.PI) * amp, J.s === j && j > 0 ? ph * 360 : undefined); requestAnimationFrame(st); }; U.skal(SC); st(performance.now()); }); }); });
    addEventListener('uh-leave', ende); }
  /* ===== Sprossenwand: hoch, oben winken, wieder runter; Matte: Purzelbaum ===== */
  { const x = P3 + 955; U.hot(F, P3 + 825, 138, 265, 415, 'uhspr', x); U.act('uhspr', () => walkTo(x, 690, () => U.go(async () => { G.face = 1; await U.climb(x, 600, x, 432, 1500); U.pose = null; fx('👋', x, 130, F, 1); U.chime(784, 988, 1319); await wait(600); await U.climb(x, 432, x, 600, 1100); })));
    U.hot(F, P3 + 750, 556, 340, 66, 'uhrolle', P3 + 800); U.act('uhrolle', () => walkTo(P3 + 800, 640, () => U.go(async () => { const x0 = G.x; G.face = 1; U.boing(240, 480, 0.25); await U.anim(900, (p) => { U.at(x0 + 230 * p, G.y - Math.sin(p * Math.PI) * 90, 360 * p); }); gin.style.rotate = ''; U.noise(0.2, 0.05, 300); fx('🤸', G.x, 260, F, 1); U.chime(784, 1047); await wait(350); }))); }
  U.css(`.uh-polst{position:absolute;z-index:2;border-radius:14px;pointer-events:none;opacity:0;background:rgba(255,255,255,.75)}.uh-polst.an{animation:uhpol .7s both}@keyframes uhpol{20%{opacity:.75}100%{opacity:0}}.uh-blink41{left:888px;top:195px;width:130px;height:320px;border-radius:60px 60px 0 0;transform:rotate(3deg)}`);
})();
