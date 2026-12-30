'use strict';
/* -8 Ankleide und Turnhalle (Kern: extra80.js). Kleiderschrank, Schminkspiegel, Schubladen; Rutsche mit Leiter, Trampolin (noch einmal tippen = Salto), Sprossenwand, Teddy. */
(function () {
  const U = window.__uh; if (!U || !U.is(41)) return;
  const L = U.L, F = 41, FL = floors[F], P1 = PW, P2 = PW * 2, P3 = PW * 3, K = U.klapp, blatt = () => { sfx('blaetter'); };
  U.lamps(F, [[825, 225, 120, 56, 92], [P1 + 575, 262, 130, 86, 130], [P2 + 270, 202, 120, 56, 90], [P2 + 942, 202, 120, 56, 90], [P3 + 405, 118, 260, 520, 62]]);
  /* Kleiderschrank: Kleider, Pullover, Hüte, Taschen, Schuhe, Schubladen (alles wirklich zum Anziehen) */
  U.hot(F, 138, 165, 385, 305, 'outfit', 400); if (ACT.askast) U.hot(F, 535, 165, 145, 300, 'askast', 700); if (ACT.aslade) { U.hot(F, 145, 476, 375, 66, 'aslade', 330); U.hot(F, 535, 470, 145, 72, 'aslade', 700); U.hot(F, P1 + 230, 368, 408, 180, 'aslade', P1 + 435); U.hot(F, P1 + 322, 326, 82, 42, 'aslade', P1 + 363); }
  /* Standspiegel: drehen und sich freuen */
  U.act('uhspiegel41', () => walkTo(880, 690, () => U.go(async () => { G.face = 1; U.chime(1047, 1319, 1568); const e = $('div', 'uh-blink uh-blink41', FL); setTimeout(() => e.remove(), 1300); for (const f of [-1, 1, -1, 1]) { G.face = f; await wait(190); } U.fxs(['✨', '💖', '👗'], 950, 230, 5); fx('😍', G.x, G.y - 330, F, 1); await wait(300); }))); U.hot(F, 870, 185, 160, 380, 'uhspiegel41', 950);
  U.seat(F, 735, 475, 150, 102, 810, 592, 0.84); U.seat(F, P1 + 896, 446, 134, 118, P1 + 963, 562, 0.82); U.seat(F, P2 + 70, 440, 200, 140, P2 + 170, 580, 0.86);
  if (typeof mkv !== 'undefined') { U.act('uhschmink', (x) => walkTo(x, 690, () => { if (!XO && !G.busy) xOpen('makeup', mkv, x, () => {}); })); U.hot(F, P1 + 842, 180, 238, 250, 'uhschmink', P1 + 963); }
  U.viele(F, 0, [[690, 228, 125, 245, ['🌿', '💧'], blatt, -120]]);
  U.viele(F, P1, [[60, 130, 190, 435, ['🌿', '💧', '🐞'], blatt], [640, 135, 200, 435, ['🌿', '💧', '🦋'], blatt, -130], [326, 130, 202, 166, ['🩰', '🎀', '✨'], [659, 784, 988, 1319], 130], [234, 240, 90, 128, ['🌸', '🦋'], [1175, 1397], 120], [412, 304, 142, 64, ['💜', '🌸', '✨'], () => { sfx('pinsel'); U.chime(1568, 2093); }]]);
  /* Teddy umarmen, weiche Wand als Klang-Wand */
  U.poke(F, P2 + 855, 335, 210, 240, (x) => { sfx('teddy'); U.fxs(['💗', '🧸'], x, 320, 5); }, -130);
  [[82, 88], [174, 88], [266, 84], [352, 86], [440, 82], [892, 84], [980, 88]].forEach(([l, w], i) => { const g = $('div', 'uh-polst', FL); g.style.cssText = `left:${P2 + l}px;top:280px;width:${w}px;height:${i < 5 ? 160 : 60}px`; U.poke(F, P2 + l, 280, w, i < 1 ? 155 : i < 4 ? 180 : 60, () => { g.classList.remove('an'); void g.offsetWidth; g.classList.add('an'); tone([262, 294, 330, 392, 440, 523, 587][i], 0.6, 'triangle', 0.09); sfx('landen', { v: 0.4 }); fx('🎵', P2 + l + w / 2, 270, F, 1); }, i > 4 ? -60 : 60); });
  U.poke(F, P3 + 700, 220, 118, 340, (x) => { U.fxs(['🌿', '💧'], x, 240, 5); blatt(); }, -110);

  /* ===== Rutsche: rechts hoch, nach links hinunter ===== */
  { const lx = P2 + 782, R = [[P2 + 694, 278], [P2 + 640, 352], [P2 + 562, 448], [P2 + 484, 510], [P2 + 400, 538], [P2 + 330, 550]];
    U.act('uhrut41', () => { U.warmTu('as_kl_a', 'as_kl_b', 'uh_sf_rutsch'); walkTo(lx, 690, () => U.go(async () => { await U.weg(lx, G.y, lx, 625, { s0: 1, s1: 0.9 }); await U.zieh(lx); await U.klettern(lx, 580, lx + 22, 330, { h: 292, z: 480 }); await U.blass(); await U.rutsch(R, { h: 225, z: 560, f: -1 }); await U.zieh(G.x, 640); })); });
    U.hot(F, P2 + 310, 445, 235, 140, 'uhrut41', lx); U.hot(F, P2 + 530, 212, 275, 330, 'uhrut41', lx); U.hot(F, P2 + 690, 140, 170, 420, 'uhrut41', lx); }

  /* ===== Trampolin ===== */
  /* Sie und der Hund hüpfen abwechselnd; nochmals tippen = Salto; wer woanders hin tippt, hüpft hinaus */
  { let cx = P3 + 330, hx = P3 + 545; const ty = 452, H = 262, DH = 150; let J = null; U.hot(F, P3 + 95, 170, 605, 435, 'uhtramp', cx);
    const m = MAN.uh_hund_sprung, hd = $('img', 'uh-i', FL), hl = $('img', 'uh-i', FL); [hd, hl].forEach((e, i) => { e.draggable = false; e.alt = ''; e.style.cssText = 'display:none'; if (MAN.uh_hund_sprung) e.src = 'img/' + ['uh_hund_sprung', 'uh_hund_lande'][i] + '.webp'; });
    const hund = (x, y, luft, f, z, d) => { const e = luft ? hd : hl, w = (luft ? 205 : 180), M2 = MAN[luft ? 'uh_hund_sprung' : 'uh_hund_lande']; if (!M2) return; const h = w * M2.h / M2.w; (luft ? hl : hd).style.display = 'none'; dog.classList.add('uh-hundweg'); e.style.cssText = `display:block;position:absolute;left:0;top:0;width:${w}px;height:${h}px;max-width:none;pointer-events:none;z-index:${z};transform:translate(${x - w / 2}px,${y - h}px) rotate(${d || 0}deg) scaleX(${f})`; };
    const hundAus = () => { hd.style.display = hl.style.display = 'none'; dog.classList.remove('uh-hundweg'); };
    const hSprung = async (a, b, hoch, f, z) => { await U.anim(560, (p) => hund(a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p - Math.sin(p * Math.PI) * hoch, true, f, z, (p - 0.5) * 34 * f)); };
    U.act('uhtramp', () => { if (J && U.bl === J.b) { J.salto = true; return; } { const li = D.x < G.x; cx = P3 + (li ? 505 : 300); hx = P3 + (li ? 290 : 520); } /* der Hund springt auf der Seite hinauf, auf der er steht */ U.warmTu('uh_sf_sprung', 'uh_sf_lande', 'uh_sf_salto'); walkTo(cx, 690, () => { if (!U.is(G.f) || XO || G.busy) return; const gy = G.y;
      U.go(async () => { await U.zieh(cx); U.boing(180, 420, 0.25); await U.hopp([cx, gy], [cx, ty], 120, { h: H, z: 560 }); }).then(() => { if (G.f !== F || XO || G.busy) return; const me = J = { t0: performance.now(), n: 0, s: -1, salto: false, hund: false, ht: 0, hn: 0 };
        /* der Hund läuft an und springt hinterher */
        (async () => { D.goal = { x: hx, y: 700 }; for (let i = 0; i < 50 && J === me && Math.abs(D.x - hx) > 150; i++) await wait(100); if (J !== me) return; sfx('hund_freut'); await hSprung([D.x, D.y], [hx, ty], 150, D.x > hx ? -1 : 1, 555); if (J !== me) return; U.boing(200, 520, 0.2); me.ht = performance.now(); me.hund = true; fx('🐶', hx, 200, F, 1); })();
        me.b = U.bleib(cx, (now) => { const per = 860, k = (now - me.t0) / per, j = Math.floor(k), ph = k % 1; if (j !== me.n) { me.n = j; U.boing(160, 380 + Math.min(5, j) * 30, 0.22); if (me.salto) { me.s = j; me.salto = false; fx('🤸', cx, 130, F, 1); } }
            const sal = me.s === j && j > 0, amp = Math.min(135, 60 + j * 16) * (sal ? 1.25 : 1), a = Math.min(ph, 1 - ph), y = ty - Math.sin(ph * Math.PI) * amp;
            if (a < 0.13) U.turn('uh_sf_lande', cx, ty + 12 * (1 - a / 0.13), { h: H * 0.92, z: 560, s: 0.93 + 0.07 * a / 0.13 }); else if (sal) U.turn('uh_sf_salto', cx, y - H * 0.5, { h: H * 0.62, ay: 0.5, d: 360 * (ph - 0.13) / 0.74, z: 560 }); else U.turn('uh_sf_sprung', cx, y, { h: H, z: 560 });
            if (me.hund) { const hk = (now - me.ht) / 860, hp = hk % 1, hj = Math.floor(hk), hb = Math.min(hp, 1 - hp), f = (hj % 4 < 2 ? 1 : -1) * (hx < cx ? 1 : -1); if (hj !== me.hn) { me.hn = hj; U.boing(240, 560, 0.12); if (hj % 3 === 0) sfx('hund_freut', { v: 0.6 }); if (hj % 4 === 1) fx('💗', hx, 230, F, 1); } if (hb < 0.13) hund(hx, ty + 8, false, f, 555); else hund(hx, ty - Math.sin(hp * Math.PI) * Math.min(105, 45 + hj * 15), true, f, 555, (hp - 0.5) * 34 * f); } },
          async () => { const h = me.hund; J = null; U.boing(180, 420, 0.25); await Promise.all([U.hopp([cx, ty], [cx, gy], 120, { h: H, z: 700 }), h ? (async () => { await wait(200); const hz = hx + (hx < cx ? -40 : 40); await hSprung([hx, ty], [hz, 712], 130, hx < cx ? -1 : 1, 705); D.x = hz; D.y = 712; hundAus(); })() : hundAus()]); D.goal = null; sfx('landen'); await U.zieh(cx); });
      }); }); });
    setInterval(() => { if (J && U.bl !== J.b) { J = null; D.goal = null; hundAus(); } if (!J && !U.bl && !G.busy && dog.classList.contains('uh-hundweg')) { D.goal = null; hundAus(); } }, 400);
    addEventListener('uh-leave', () => { J = null; D.goal = null; hundAus(); }); }
  /* ===== Sprossenwand: hoch, oben winken, wieder runter; Matte: Purzelbaum ===== */
  { const x = P3 + 885; U.hot(F, P3 + 825, 138, 265, 415, 'uhspr', x); U.act('uhspr', () => { U.warmTu('as_kl_a', 'as_kl_b'); walkTo(x, 690, () => U.go(async () => { await U.weg(x, G.y, x, 630, { s0: 1, s1: 0.92 }); await U.zieh(x); const o = { h: 296, z: 480 }; await U.klettern(x, 560, x, 445, o); fx('👋', x, 130, F, 1); U.chime(784, 988, 1319); await wait(300); await U.klettern(x, 445, x + 125, 445, { ...o, w: 32 }); await U.klettern(x + 125, 445, x + 125, 560, { ...o, t: 200 }); await U.zieh(x + 125); await U.weg(x + 125, 630, x + 125, G.y, { s0: 0.92, s1: 1 }); })); });
    U.hot(F, P3 + 750, 556, 340, 66, 'uhrolle', P3 + 780); U.act('uhrolle', () => { U.warmTu('uh_sf_sprung', 'uh_sf_salto'); walkTo(P3 + 780, 690, () => U.go(async () => { const x0 = P3 + 780, y0 = G.y; await U.zieh(x0); U.boing(200, 480, 0.25); await U.hopp([x0, y0], [P3 + 840, 595], 90, { z: 620, ms: 480 }); sfx('landen');
      const h = 175; await U.anim(1000, (p) => U.turn('uh_sf_salto', P3 + 840 + 190 * p, 595 - h * 0.46, { h, ay: 0.5, d: 360 * p, z: 620 })); sfx('landen'); fx('🤸', P3 + 1030, 300, F, 1); U.chime(784, 1047); U.boing(240, 520, 0.25); await U.hopp([P3 + 1030, 595], [P3 + 1060, y0], 110, { z: 700, ms: 480 }); sfx('landen'); await U.zieh(P3 + 1060); })); }); }
  U.css(`.uh-hundweg,.uh-hundweg *{visibility:hidden!important}.uh-polst{position:absolute;z-index:2;border-radius:14px;pointer-events:none;opacity:0;background:rgba(255,255,255,.75)}.uh-polst.an{animation:uhpol .7s both}@keyframes uhpol{20%{opacity:.75}100%{opacity:0}}.uh-blink41{left:888px;top:195px;width:130px;height:320px;border-radius:60px 60px 0 0;transform:rotate(3deg)}`);
})();
