'use strict';
/* -3 Schlafzimmer mit Kletterhaus (Kern: extra80.js). Himmelbett, Lampen, Kommode, Nestschaukel, Kletterhaus mit Leiter und Rutsche, Seilbahn bis zur weichen Matte, Kletterwand (Nahansicht aus extra74.js). */
(function () {
  const U = window.__uh; if (!U || !U.is(36)) return;
  const L = U.L, F = 36, FL = floors[F], P1 = PW, P2 = PW * 2, P3 = PW * 3, S = U.S;
  /* Masse aus den Bildern (Punkte im Stock) */
  const M = {
    lamps: [[232, 310, 130, 80, 130], [925, 310, 130, 80, 130], [P1 + 115, 310, 130, 80, 130], [P2 + 230, 130, 100, 150, 60], [P2 + 780, 118, 100, 200, 50]],
    bed: [290, 335, 580, 230, 575, 540], vorh: [[272, 115, 110, 210], [770, 115, 110, 210]], nacht: [[175, 410, 110, 130], [865, 410, 120, 130]], pfl: [[45, 280, 150, 265], [P1 + 305, 180, 190, 280]],
    dose: [P1 + 130, 335, 180, 70], kom: [P1 + 80, 405, 245, 165], bild: [P1 + 128, 170, 170, 155], hase: [P1 + 402, 470, 100, 110], pouf: [P1 + 503, 473, 142, 100],
    nest: [P1 + 897, 190, 512, 250],              /* Mitte x, Seil oben y, Unterkante y, Breite der Tippfläche */
    leiter: [P2 + 212, 595, P2 + 240, 440], rutsche: [[P2 + 655, 350], [P2 + 700, 402], [P2 + 745, 465], [P2 + 800, 530], [P2 + 850, 568], [P2 + 885, 582]], fenster: [P2 + 330, 215, 125, 90],
    turm: [P2 + 975, 595, 470], netze: [[P2 + 700, 165, 155, 340, P2 + 822], [P2 + 372, 370, 250, 170, P2 + 822]],
    seil: [P2 + 1008, 200, P3 + 604, 262], matte: P3 + 285, turm2: [P3 + 690, 595, 420], wand: [P3 + 812, 110, 300, 465], sack: [P3 + 382, 402, 200, 158]
  }; U.M36 = M;

  U.lamps(F, M.lamps);
  /* ===== Bett: hinsetzen, Kissen aufschütteln ===== */
  { const b = M.bed; U.seat(F, b[0], b[1], b[2], b[3], b[4], b[5], 0.82, () => { sfx('stoff'); sfx('stoff', { w: 0.35 }); U.fxs(['🪶', '💤', '🪶'], b[4], b[5] - 260, 6); U.chime(523, 494, 440, 392); }); }
  M.vorh.forEach((r) => U.poke(F, ...r, (x) => { sfx('buegel'); U.fxs(['✨', '🌸'], x, r[1] + 60, 5); U.chime(1319, 1568); }, x0(r)));
  function x0(r) { return r[0] < 576 ? -60 : 60; }
  /* ===== Nachttische: in jeder Schublade liegt etwas ===== */
  M.nacht.forEach((r, i) => { let n = i * 3; const D1 = ['📖', '🔦', '🧦', '🧸', '🍪', '💌']; U.poke(F, ...r, (x) => { sfx('schublade'); fx(D1[n++ % D1.length], x, r[1] - 20, F, 1); }, 100); });
  M.pfl.forEach((r) => U.poke(F, ...r, (x) => { for (let i = 0; i < 6; i++) setTimeout(() => { fx('💧', x, r[1] + 30 + i * 10, F, 1); if (i === 0) sfx('giessen', { d: 1.2 }); }, i * 110); setTimeout(() => { fx('🌿', x, r[1], F, 2); U.chime(784, 988); }, 850); }, 120));
  /* ===== Kommode: Spieluhr, Schubladen, Bild, Hase, Pouf ===== */
  { const k = M.dose, lied = [[659, 0], [784, .3], [880, .6], [784, .9], [659, 1.2], [523, 1.5], [587, 1.8], [659, 2.1], [587, 2.4], [523, 2.7]]; U.poke(F, ...k, (x) => { lied.forEach(([q, w]) => { tone(q * 2, 0.5, 'sine', 0.05, w); tone(q * 4, 0.2, 'sine', 0.015, w); }); U.fxs(['🎵', '🎶'], x, k[1] - 40, 8); }); }
  { let n = 0; const D2 = ['👚', '🧣', '🧤', '👖', '🧦', '🎀']; U.poke(F, ...M.kom, (x) => { sfx('schublade'); fx(D2[n++ % 6], x, M.kom[1] - 30, F, 1); }); }
  U.poke(F, ...M.bild, (x) => { U.fxs(['🌸', '🦋'], x, M.bild[1] + 20, 5); U.chime(1047, 1319); }, 130);
  U.poke(F, ...M.hase, (x) => { U.boing(300, 620, 0.2); fx('💗', x, M.hase[1] - 40, F, 3); tone(1500, 0.08, 'sine', 0.04, 0.2); tone(1800, 0.08, 'sine', 0.04, 0.3); }, -110);
  { const p = M.pouf; U.seat(F, p[0], p[1], p[2], p[3], p[0] + p[2] / 2, 568, 0.84); }
  { const p = M.sack; U.seat(F, p[0], p[1], p[2], p[3], p[0] + 98, 574, 0.84, () => sfx('stoff')); }

  /* ===== Nestschaukel ===== */
  if (MAN.uh_sp_nest) {
    const [cx, ty, by, w] = M.nest, m = MAN.uh_sp_nest, h = by - ty, e = $('img', 'uh-i uh-nest', FL); e.src = 'img/uh_sp_nest.webp'; e.alt = ''; e.draggable = false; const bw = h * m.w / m.h; e.style.cssText = `position:absolute;left:${cx - bw / 2}px;top:${ty}px;width:${bw}px;height:${h}px;transform-origin:50% 0;z-index:${by - 30};pointer-events:none`;
    const sch = $('div', 'uh-schatt', FL); sch.style.cssText = `left:${cx - 95}px;top:548px`; e.style.zIndex = 470;
    let amp = 0, am = 0, t = 0, q = null, last = performance.now(); const SY = by + 26;
    U.hot(F, cx - w / 2, by - 230, w, 260, 'uhnest', cx).style.zIndex = 600;
    U.act('uhnest', () => { if (q && G.sit === q) { am = am > 0.8 ? 0.5 : 1; sfx('schaukel'); return; } walkTo(cx, 690, () => { if (!U.is(G.f) || XO || G.busy) return; q = U.sit(cx, SY, 0.8); am = 0.7; sfx('schaukel'); }); });
    /* schaukelt durch den Rahmen: nach vorne grösser, nach hinten kleiner */
    (function tick(now) { const dt = Math.min(0.05, (now - last) / 1000); last = now; if (G.f === F) { const drauf = q && G.sit === q; if (q && !drauf) { q = null; am = 0; } amp += (am - amp) * Math.min(1, dt * 0.9); t += dt * 2.5; const s = Math.sin(t) * amp, k = 1 + 0.13 * s, ho = 1 - 0.07 * s * s; if (amp > 0.01 || drauf) { e.style.transform = `scale(${k},${k * ho})`; sch.style.transform = `scale(${k})`; if (drauf) { q.ss = 0.8 * k; q.sy = ty + (SY - ty) * k * ho; } } } requestAnimationFrame(tick); })(last);
  }

  /* ===== Kletterhaus: Leiter hoch, durchs Häuschen, oben auf der Rutsche sitzen und hinunter ===== */
  const KH = 292;
  U.act('uhrutsch', () => { U.warmTu('as_kl_a', 'as_kl_b', 'uh_sf_rutsch'); walkTo(M.leiter[0], 690, () => U.go(async () => { const [lx, y0, lx1, y1] = M.leiter; await U.weg(lx, G.y, lx, 625, { s0: 1, s1: 0.9 }); await U.zieh(lx); await U.klettern(lx, y0, lx1, y1, { h: KH, z: 480 }); await U.blass();
    fx('✨', M.fenster[0] + 60, M.fenster[1] + 10, F, 2); sfx('leiter'); await wait(550); await U.rutsch(M.rutsche, { h: 215, z: 560 }); await U.zieh(G.x, 640); })); });
  U.hot(F, M.rutsche[0][0] - 50, 300, 330, 300, 'uhrutsch', M.leiter[0]); U.hot(F, M.leiter[0] - 45, 320, 130, 265, 'uhrutsch', M.leiter[0]);
  { const h = M.fenster; U.poke(F, ...h, (x) => { sfx('leiter'); sfx('leiter', { w: 0.2 }); setTimeout(() => { fx(['🐿️', '🦉', '🐭', '🐦'][Math.floor(Math.random() * 4)], x, h[1] + 30, F, 1); U.plop(700); }, 550); }); }
  /* Netze: ein Stück hinauf und wieder hinunter */
  const kraxel = (x, y0, y1) => U.go(async () => { await U.weg(x, G.y, x, Math.max(y0 + 30, 615), { s0: 1, s1: 0.9 }); await U.zieh(x); await U.klettern(x, y0, x, y1, { h: KH, z: 480 }); fx('💪', x, y1 - 320, F, 1); U.chime(784, 988, 1319); await wait(600); await U.klettern(x, y1, x, y0, { h: KH, z: 480, t: 190 }); await U.zieh(x); await U.weg(x, Math.max(y0 + 30, 615), x, G.y, { s0: 0.9, s1: 1 }); });
  U.act('uhnetz', (x) => walkTo(x, 690, () => kraxel(x, 548, 432))); M.netze.forEach((r) => U.hot(F, r[0], r[1], r[2], r[3], 'uhnetz', r[4]));
  { const [x, y0, y1] = M.turm2; U.act('uhturm2', () => walkTo(x, 690, () => kraxel(x, y0, y1))); U.hot(F, x - 100, 120, 200, 455, 'uhturm2', x); }

  /* ===== Seilbahn ===== */
  if (MAN.uh_sp_seilsitz) {
    const [x0, y0, x1, y1] = M.seil, len = x1 - x0, svg = $('div', 'uh-seil', FL); svg.style.cssText = `position:absolute;left:${x0}px;top:${Math.min(y0, y1) - 20}px;width:${len}px;height:${Math.abs(y1 - y0) + 90}px;z-index:4;pointer-events:none`; const o = Math.min(y0, y1) - 20, seilY = (p, tief) => y0 + (y1 - y0) * p + Math.sin(p * Math.PI) * (tief || 14);
    const mal = (p, last) => { const pts = []; for (let i = 0; i <= 24; i++) { const k = i / 24, sag = last ? (k < p ? k / Math.max(0.001, p) : (1 - k) / Math.max(0.001, 1 - p)) * 34 * Math.sin(p * Math.PI) : Math.sin(k * Math.PI) * 14; pts.push(`${(k * len).toFixed(1)},${(y0 + (y1 - y0) * k + sag - o).toFixed(1)}`); } svg.innerHTML = `<svg width="${len}" height="${Math.abs(y1 - y0) + 90}"><polyline points="${pts.join(' ')}" fill="none" stroke="#5b4630" stroke-width="7" stroke-linecap="round"/><polyline points="${pts.join(' ')}" fill="none" stroke="#d9c19a" stroke-width="3" stroke-linecap="round"/></svg>`; }; mal(0);
    const m = MAN.uh_sp_seilsitz, H = 250, SB = 40, W = H * m.w / m.h, e = $('img', 'uh-i', FL); e.src = 'img/uh_sp_seilsitz.webp'; e.alt = ''; e.draggable = false; e.style.cssText = `position:absolute;left:0;top:0;width:${W}px;height:${H}px;z-index:300;pointer-events:none;transform-origin:50% 0`;
    const set = (p, last, a) => { const x = x0 + len * p, y = y0 + (y1 - y0) * p + Math.sin(p * Math.PI) * (last ? 34 : 14); e.style.transform = `translate(${x - W / 2}px,${y - 8}px) rotate(${a || 0}deg)`; return [x, y]; }; const P0 = 0.03; set(P0);
    const [tx, ty0, ty1] = M.turm; U.hot(F, x0 - 145, 160, 215, 400, 'uhseil', tx);
    U.act('uhseil', () => walkTo(tx, 690, () => U.go(async () => {
      G.face = 1; await U.climb(tx, ty0, tx, ty1, 1200); await weg(true); U.pose = null; await wait(250); { const [x, y] = set(P0); G.sit = null; U.sit(x, y - 8 + H + SB, 0.74); G.x = G.tx = x; U.free(); } await weg(false); fx('❗', x0 + 30, 170, F, 1); U.chime(523, 523, 784); await wait(500);
      const P1x = Math.min(0.97, (M.matte - x0) / len), q = G.sit; let zi = 0; sfx('seilbahn');
      await U.anim(3000, (p) => { const k = P0 + (P1x - P0) * (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2), a = Math.sin(p * Math.PI * 3) * 7 * (1 - p * 0.5) - Math.sin(p * Math.PI) * 9; mal(k, true); const [x, y] = set(k, true, a), r = H + SB, w = a * Math.PI / 180; q.sx = G.x = G.tx = x - Math.sin(w) * r; q.sy = y - 8 + Math.cos(w) * r; gin.style.rotate = a + 'deg'; if (p * 30 > zi) { zi++; } });
      const ax = q.sx, ay = q.sy; mal(0); gin.style.rotate = ''; sfx('hopp'); await U.anim(420, (p) => { q.sx = G.x = G.tx = ax + 26 * p; q.sy = ay + (600 - ay) * p * p; }); sfx('landen'); fx('💨', q.sx, 560, F, 3); fx('🤩', q.sx, 330, F, 1); await wait(650);
      U.anim(2000, (p) => set(P1x + (P0 - P1x) * p, false, 0)); })));
  }
  /* ===== Kletterwand: dieselbe Nahansicht wie im Spass-Keller ===== */
  if (ACT.asklet) U.hot(F, ...M.wand, 'asklet', M.wand[0] + 40);
  { const mx = M.matte; U.act('uhmatte', () => walkTo(mx - 200, 690, () => { U.warmTu('uh_sf_sprung', 'uh_sf_salto'); U.go(async () => { const x0 = G.x, y0 = G.y; await U.zieh(x0); U.boing(200, 500, 0.3); await U.hopp([x0, y0], [mx - 60, 565], 130, { z: 600 }); sfx('landen'); U.boing(240, 560, 0.3); await U.hopp([mx - 60, 565], [mx + 80, 565], 190, { dreh: 1, ms: 800, z: 600 }); sfx('landen'); fx('🤸', mx + 80, 230, F, 1); U.chime(784, 1047); U.boing(200, 480, 0.25); await U.hopp([mx + 80, 565], [mx + 150, y0], 90, { z: 700 }); sfx('landen'); await U.zieh(mx + 150); }); })); U.hot(F, mx - 190, 505, 380, 85, 'uhmatte', mx - 200); }
  U.css(`.uh-schatt{position:absolute;width:190px;height:26px;border-radius:50%;background:radial-gradient(ellipse,rgba(70,35,10,.38),rgba(70,35,10,0) 70%);z-index:4;pointer-events:none}`);
  U.unter(36, 0, [[385, 115, 385, 215, ['✨', '💗', '🌸'], () => sfx('stoff')]]);
  U.unter(36, PW, [[496, 315, 72, 150, ['🌿', '💧'], () => sfx('blaetter')], [718, 155, 365, 420, 'uhnest', 900]]);
  U.unter(36, PW * 2, [[300, 125, 400, 240, 'uhrutsch', 240]]);
})();
