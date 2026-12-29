'use strict';
/* -6 Esszimmer (Kern: extra80.js). Tisch decken (links und rechts), Fehler finden, Kerzen, Rosen, Spiegel, Puppen-Tee, Zelt mit Schattentieren und Nachtlicht. */
(function () {
  const U = window.__uh; if (!U || !U.is(39)) return;
  const L = U.L, F = 39, S = U.S;

  /* ===== Tisch decken: jedes Ding an seinen Platz; danach: Was liegt falsch? ===== */
  { const V = U.view('gedeck', 'uh_c_gedeck');
    /* Mitte x, Unterkante y, Höhe */
    const P = { serv: [158, 520, 116], gabel: [158, 572, 268], messer: [826, 572, 268], loeffel: [894, 572, 258], glas: [746, 212, 142] }, SP = { serv: 'uh_sp_serviette', gabel: 'uh_sp_gabel', messer: 'uh_sp_messer', loeffel: 'uh_sp_loeffel', glas: 'uh_sp_glas' }, Z = { serv: 5, gabel: 7, messer: 7, loeffel: 7, glas: 7 };
    const REI = ['serv', 'gabel', 'messer', 'loeffel', 'glas'];
    const T = V.T = { serv: L('Die Serviette kommt links neben den Teller.', 'Serwetka leży po lewej stronie talerza.'), gabel: L('Die Gabel kommt links auf die Serviette.', 'Widelec leży po lewej, na serwetce.'), messer: L('Das Messer kommt rechts neben den Teller.', 'Nóż leży po prawej stronie talerza.'), loeffel: L('Der Löffel kommt rechts neben das Messer.', 'Łyżka leży po prawej stronie noża.'), glas: L('Das Glas steht rechts oben.', 'Szklanka stoi po prawej u góry.'),
      no: L('Nein, da gehört es nicht hin.', 'Nie, to nie to miejsce.'), nicht: L('Dieses Ding ist noch nicht dran.', 'Ta rzecz jeszcze nie teraz.'), schoen: L('Wunderschön gedeckt!', 'Pięknie nakryte!'), falsch: L('Was liegt falsch? Tippe darauf!', 'Co leży źle? Dotknij!'), ok: L('Stimmt, das liegt gut.', 'To leży dobrze.'), ja: L('Gut gesehen! Jetzt stimmt es wieder.', 'Dobre oko! Teraz jest dobrze.') };
    const start = () => {
      const me = V.begin(), st = V.st; let mode = 0, dran = 0, it = {}, lock = false, bad = null; const lay = []; V.img('uh_sp_teller', 503, 541, 400, '').style.zIndex = 3;
      const weg = () => { lay.splice(0).forEach((e) => e.remove()); it = {}; };
      const mk = (n, x, y, h) => { const e = V.img(SP[n], x, y, h, 'tap'); e.style.zIndex = Z[n]; e.n = n; it[n] = e; lay.push(e); return e; };
      const legen = () => { weg(); lock = false; dran = 0; const xs = U.shuffle([112, 236, 360, 484, 608]); REI.forEach((n, i) => { const hx = xs[i], hy = 748, h = { serv: 104, gabel: 128, messer: 128, loeffel: 128, glas: 108 }[n] * (n === 'serv' ? 0.8 : 1), e = mk(n, hx, hy, h); e.style.zIndex = 20; e.klein = h;
          const gr = (g) => { const r = e.w / e.h; e.h = g; e.w = g * r; e.style.height = g + 'px'; e.style.width = e.w + 'px'; };
          U.drag(e, (x, y) => { if (e.h === h) { gr(P[n][2]); U.plop(600); } V.put(e, x, y + e.h / 2); }, () => { const [tx, ty, th] = P[n], cx = e.cx, cy = e.by - e.h / 2, da = Math.hypot(cx - tx, cy - (ty - th / 2)) < 118; if (REI[dran] !== n) { const war = e.h !== h; gr(h); V.put(e, hx, hy); if (war) { U.nope(); V.tell(T.nicht); } return; }
            if (!da) { gr(h); V.put(e, hx, hy); if (Math.hypot(cx - hx, cy - hy) > 160) { U.nope(); e.classList.add('no'); setTimeout(() => e.classList.remove('no'), 500); V.tell(T.no); V.later(me, 1700, () => V.tell(T[n])); } return; } setzt(n); }, () => !lock && !e.fest);
          e.gr = gr; }); V.tell(T[REI[0]]); };
      const setzt = (n) => { const e = it[n]; e.gr(P[n][2]); V.put(e, P[n][0], P[n][1]); e.fest = true; e.style.zIndex = Z[n]; tone(1568, 0.35, 'sine', 0.06); tone(2093, 0.3, 'sine', 0.03, 0.05); V.fx('✨', P[n][0], P[n][1] - P[n][2] / 2, 2); dran++; if (dran < 5) V.tell(T[REI[dran]]); else { lock = true; U.good(); V.tell(T.schoen); doneCalm(V.st); V.later(me, 3000, () => { zwei(); }); } };
      const suche = () => { weg(); lock = false; const q = Object.assign({}, P), a = U.pick([['gabel', 'messer'], ['gabel', 'loeffel'], ['messer', 'loeffel'], ['glas', null]]); bad = a.filter(Boolean); if (a[1]) { const m = q[a[0]]; q[a[0]] = [q[a[1]][0], m[1], m[2]]; q[a[1]] = [m[0], P[a[1]][1], P[a[1]][2]]; } else q.glas = [262, 212, 142];
        REI.forEach((n) => { const e = mk(n, ...q[n]); U.tap(e, () => { if (lock) return; if (!bad.includes(n)) { U.plop(330); e.classList.add('no'); setTimeout(() => e.classList.remove('no'), 500); V.tell(T.ok); return; } lock = true; U.good(); V.tell(T.ja); bad.forEach((m) => { const b = it[m], x0 = b.cx, y0 = b.by; U.anim(600, (p) => V.put(b, x0 + (P[m][0] - x0) * p, y0 + (P[m][1] - y0) * p - Math.sin(p * Math.PI) * 40)); }); S.ged = (S.ged || 0) + 1; U.keep(); if (S.ged % 4 === 0) doneCalm(V.st); V.later(me, 2600, suche); }); }); V.tell(T.falsch); };
      const b1 = V.btn('🍽️', () => { mode = 0; b1.classList.add('sel'); b2.classList.remove('sel'); legen(); }, 'sel'), b2 = V.btn('🔍', () => zwei()), zwei = () => { mode = 1; b2.classList.add('sel'); b1.classList.remove('sel'); suche(); };
      V.dbg = () => ({ mode, dran, bad, setzt, it }); legen();
    };
    U.act('uhgedeck', (x) => walkTo(x, 700, () => V.go(x, start))); U.gview = V; }

  /* ===== Zelt: Schattentiere ===== */
  { const V = U.view('zelt', 'uh_c_zelt'), M = [512, 330];
    const TI = [['🐇', L('der Hase', 'zając')], ['🐘', L('der Elefant', 'słoń')], ['🦒', L('die Giraffe', 'żyrafa')], ['🐢', L('die Schildkröte', 'żółw')], ['🦆', L('die Ente', 'kaczka')], ['🐈', L('die Katze', 'kot')], ['🐕', L('der Hund', 'pies')], ['🦌', L('der Hirsch', 'jeleń')], ['🐊', L('das Krokodil', 'krokodyl')], ['🦩', L('der Flamingo', 'flaming')], ['🐪', L('das Kamel', 'wielbłąd')], ['🦔', L('der Igel', 'jeż')], ['🐿️', L('das Eichhörnchen', 'wiewiórka')], ['🦘', L('das Känguru', 'kangur')], ['🐧', L('der Pinguin', 'pingwin')], ['🐎', L('das Pferd', 'koń')]];
    const T = V.T = { wer: L('Wessen Schatten ist das?', 'Czyj to cień?'), no: L('Nein, schau genau auf die Form.', 'Nie, przyjrzyj się kształtowi.'), ja: (n) => L(`Richtig, ${n}!`, `Tak, to ${n}!`) };
    const start = () => { const me = V.begin(), st = V.st; let q = [], n = 0, want = 0, lock = false; const sch = $('div', 'uh-schat', st), opt = $('div', 'uh-tier', st);
      const ask = () => { lock = false; if (!q.length) q = U.shuffle(TI.map((_, i) => i)); want = q.pop(); sch.className = 'uh-schat'; sch.textContent = TI[want][0]; void sch.offsetWidth; sch.classList.add('da'); sch.style.setProperty('--m', Math.random() < 0.5 ? -1 : 1); opt.innerHTML = ''; V.tell(T.wer);
        U.shuffle([want].concat(U.shuffle(TI.map((_, i) => i).filter((i) => i !== want)).slice(0, 3))).forEach((i) => { const b = $('div', '', opt); b.dataset.v = i === want ? 1 : 0; b.innerHTML = `<b>${TI[i][0]}</b><small>${TI[i][1]}</small>`; U.tap(b, () => { if (lock) return; if (i !== want) { U.nope(); b.classList.add('nope'); setTimeout(() => b.classList.remove('nope'), 1300); V.tell(T.no); return; } lock = true; U.good(); b.classList.add('ok'); sch.classList.add('hell'); V.fx('✨', M[0], M[1], 3); V.tell(T.ja(TI[i][1])); if (++n % 5 === 0) doneCalm(V.st); V.later(me, 2300, ask); }); }); };
      V.dbg = () => ({ want, lock }); ask(); };
    U.act('uhzelt', (x) => walkTo(x, 690, () => V.go(x, start))); U.zview = V; }

  /* ===================== Das Zimmer ===================== */
  { const P1 = PW, P2 = PW * 2, P3 = PW * 3, FL = floors[F], K = U.klapp, blatt = () => { U.noise(0.3, 0.02, 3000); U.chime(784, 988); }, porz = () => { tone(2093, 0.3, 'sine', 0.05); tone(2637, 0.25, 'sine', 0.03, 0.09); };
    U.lamps(F, [[235, 285, 150, 105, 80], [718, 285, 150, 105, 80], [P1 + 572, 158, 220, 210, 110], [P2 + 162, 225, 110, 60, 95], [P2 + 557, 225, 110, 60, 95], [P3 + 303, 530, 130, 70, 130]]);
    /* Anrichte: Spiegel, Besteckkasten (Tisch decken), Schubladen */
    U.poke(F, 350, 128, 246, 246, (x) => { const e = $('div', 'uh-blink', FL); setTimeout(() => e.remove(), 1300); U.fxs(['✨', '💖', '👑'], x, 200, 5); U.chime(1047, 1319, 1568, 2093); }, 0, 473);
    U.hot(F, 545, 322, 122, 102, 'uhgedeck', 606);
    U.viele(F, 0, [[275, 330, 114, 112, ['🌿', '💧'], blatt], [414, 386, 96, 38, ['🧺', '✨'], [784, 1047]], [195, 434, 184, 62, ['🕯️', '🎀'], K], [195, 500, 184, 62, ['🧦', '🧵'], K], [383, 434, 190, 62, ['🥄', '🍴'], K], [383, 500, 190, 62, ['🎂', '🎈'], K], [576, 434, 200, 62, ['🍷', '🥂'], K, -110], [576, 500, 200, 62, ['📜', '🗝️'], K, -110], [785, 125, 320, 365, ['🌿', '💧', '🐦'], blatt, -170], [862, 492, 106, 102, ['💧', '🐞'], blatt, -120]]);
    /* lange Tafel: Kerzen, Rosen, Teller, Stühle */
    { const fl = [[[345, 303], [383, 293], [415, 308]], [[733, 307], [767, 293], [804, 305]]], an = [false, false]; fl.forEach((g, i) => { const es = g.map(([x, y]) => { const e = $('div', 'uh-kerze', FL); e.style.left = P1 + x - 14 + 'px'; e.style.top = y - 34 + 'px'; return e; });
        U.act('uhkerze' + i, () => walkTo(P1 + (i ? 850 : 300), 700, () => { if (G.f !== F) return; G.face = i ? -1 : 1; an[i] = !an[i]; es.forEach((e, j) => setTimeout(() => { e.classList.toggle('an', an[i]); if (an[i]) { U.noise(0.12, 0.04, 2500); tone(880 + j * 220, 0.25, 'sine', 0.05); } else { U.noise(0.2, 0.03, 700); fx('💨', P1 + g[j][0], g[j][1] - 10, F, 1); } }, j * 260)); })); U.hot(F, P1 + g[0][0] - 24, 268, 108, 112, 'uhkerze' + i, P1 + g[1][0]).style.zIndex = 620; }); }
    U.poke(F, P1 + 495, 250, 155, 152, (x) => { U.fxs(['🌹', '🦋', '🌸'], x, 270, 6); U.chime(988, 1175, 1480); }, -60).style.zIndex = 620;
    [[200, 392, 95, 24], [246, 378, 90, 24], [428, 378, 80, 24], [640, 378, 82, 24], [820, 378, 92, 24], [880, 392, 80, 24]].forEach(([l, t, w, h]) => { U.hot(F, P1 + l, t - 8, w, h + 16, 'uhgedeck', P1 + l + w / 2).style.zIndex = 620; });
    U.front(F, 1, 180, 398, 790, 200, 575, 'polygon(8px 4px,782px 4px,788px 40px,690px 48px,690px 198px,628px 198px,628px 48px,162px 48px,162px 198px,100px 198px,100px 48px,2px 40px)');
    U.seat(F, P1 + 92, 330, 88, 180, P1 + 212, 592, 0.86); U.seat(F, P1 + 972, 330, 88, 180, P1 + 945, 592, 0.86);
    [[282, 48], [460, 60], [682, 60], [870, 48]].forEach(([x]) => { U.seat(F, P1 + x - 45, 325, 90, 50, P1 + x, 566, 0.84); });
    /* Tee-Ecke */
    U.viele(F, P2, [[226, 154, 266, 156, ['🌼', '🐝', '🌿'], [988, 1175, 1480]], [165, 300, 92, 90, ['🍰', '🧁', '🍓'], porz], [264, 306, 130, 82, ['🫖', '♨️'], porz], [396, 338, 100, 50, ['🥛', '☕'], porz], [135, 400, 392, 34, ['🥄', '🍬'], K], [135, 438, 135, 98, ['🍪', '🍫'], K], [272, 438, 118, 98, ['🍯', '🫙'], K], [392, 438, 132, 98, ['🧂', '🍵'], K], [752, 125, 336, 320, ['🌼', '🦋', '🐦'], blatt, -190], [872, 448, 116, 120, ['💧', '🐌'], blatt, -130]]);
    U.poke(F, P2 + 610, 385, 165, 90, (x) => { const B = L(['für den Teddy', 'für die Puppe', 'für mich'], ['dla misia', 'dla lalki', 'dla mnie']); [0, 1].forEach((i) => setTimeout(() => { U.noise(0.6, 0.03, 1800); fx('🫖', x - 45 + i * 90, 350, F, 1); setTimeout(() => { fx('♨️', x - 50 + i * 100, 400, F, 2); porz(); }, 500); }, i * 900)); { const t = L('Eine Tasse Tee ', 'Filiżanka herbaty ') + U.pick(B) + '!'; lgToast('🫖 ' + t, 2600); U.say(t); } }, -30, P2 + 692).style.zIndex = 600;
    U.seat(F, P2 + 534, 478, 84, 98, P2 + 575, 586, 0.82); U.seat(F, P2 + 770, 478, 84, 98, P2 + 812, 586, 0.82);
    /* Zelt: hineinsitzen, Lichterkette, Schattentiere */
    { const LK = [[540, 172], [513, 206], [485, 240], [453, 273], [420, 306], [387, 337], [355, 365], [318, 392], [289, 413], [570, 142], [598, 172], [622, 208], [648, 243], [681, 268], [691, 296], [725, 338], [760, 377], [787, 411]], FA = ['#ff5d8f', '#ffc93c', '#5ad1ff', '#7be07b', '#c58bff']; const es = LK.map(([x, y], i) => { const e = $('div', 'uh-lk', FL); e.style.cssText = `left:${P3 + x - 17}px;top:${y - 17}px;--c:${FA[i % 5]};animation-delay:${(i % 5) * -0.32}s`; return e; }); let m = 0;
      U.act('uhkette', (x) => walkTo(P3 + 250, 690, () => { if (G.f !== F) return; G.face = 1; m = (m + 1) % 3; es.forEach((e, i) => { e.classList.toggle('an', m > 0); e.classList.toggle('bl', m === 2); if (m) setTimeout(() => tone(700 + i * 60, 0.07, 'sine', 0.03), i * 40); }); if (!m) tone(500, 0.08, 'square', 0.04); }));
      [[270, 330, 110, 90], [375, 235, 100, 100], [468, 140, 85, 95], [590, 140, 80, 95], [650, 235, 85, 95], [715, 325, 90, 100]].forEach(([l, t, w, h]) => U.hot(F, P3 + l, t, w, h, 'uhkette', P3 + l)); }
    U.hot(F, P3 + 478, 235, 170, 155, 'uhzelt', P3 + 565);
    U.seat(F, P3 + 440, 398, 260, 170, P3 + 560, 590, 0.86, () => { U.noise(0.3, 0.03, 400); fx('💗', P3 + 560, 270, F, 2); });
    U.viele(F, P3, [[285, 425, 150, 90, ['💤', '🧸'], () => { U.noise(0.4, 0.03, 400); tone(392, 0.4, 'sine', 0.05); tone(330, 0.5, 'sine', 0.05, 0.4); }], [705, 420, 80, 150, ['😴', '💜'], () => U.noise(0.4, 0.03, 400), -120], [848, 465, 150, 125, ['🪶', '😄'], () => { U.boing(300, 520, 0.2); U.noise(0.2, 0.04, 500); }, -120], [835, 155, 235, 290, ['🌿', '💧'], blatt, -150]]);
  }

  U.css(`
.uh-kerze{position:absolute;width:28px;height:42px;z-index:576;pointer-events:none;opacity:0;transition:opacity .3s}.uh-kerze.an{opacity:1}.uh-kerze:before{content:"";position:absolute;left:50%;top:50%;width:110px;height:110px;margin:-55px;border-radius:50%;background:radial-gradient(circle,rgba(255,215,120,.6),rgba(255,190,80,0) 68%)}.uh-kerze:after{content:"";position:absolute;left:8px;top:8px;width:12px;height:27px;border-radius:50% 50% 50% 50%/70% 70% 34% 34%;background:radial-gradient(ellipse at 50% 78%,#fff 0 18%,#ffe27a 45%,#ff9a2e 85%);transform-origin:50% 100%;animation:uhfl 1.1s ease-in-out infinite alternate}@keyframes uhfl{0%{transform:scaleY(1) skewX(-3deg)}50%{transform:scaleY(1.13) skewX(3deg)}100%{transform:scaleY(.95) skewX(-1deg)}}
.uh-lk{position:absolute;width:34px;height:34px;border-radius:50%;z-index:6;pointer-events:none;opacity:0;transition:opacity .4s;background:radial-gradient(circle,#fff 0 12%,var(--c) 34%,transparent 70%)}.uh-lk.an{opacity:.95}.uh-lk.bl{animation:uhlk 1.6s linear infinite}@keyframes uhlk{0%,100%{opacity:1;transform:scale(1.15)}50%{opacity:.15;transform:scale(.8)}}
.uh-blink{position:absolute;left:354px;top:130px;width:240px;height:240px;border-radius:50%;overflow:hidden;z-index:4;pointer-events:none}.uh-blink:after{content:"";position:absolute;top:-20px;bottom:-20px;width:70px;left:-90px;transform:rotate(18deg);background:linear-gradient(90deg,transparent,rgba(255,255,255,.85),transparent);animation:uhblink 1.1s both}@keyframes uhblink{to{left:300px}}
.uh-schat{position:absolute;left:312px;top:130px;width:400px;height:360px;display:flex;align-items:center;justify-content:center;font-size:250px;line-height:1;z-index:5;pointer-events:none;filter:brightness(0) blur(2px);opacity:0;transform:scaleX(var(--m,1))}.uh-schat.da{animation:uhschat .9s both}.uh-schat.hell{filter:none;opacity:1;animation:none;transition:filter .5s}
@keyframes uhschat{from{opacity:0;transform:scaleX(var(--m,1)) scale(1.5)}to{opacity:.62;transform:scaleX(var(--m,1))}}
.uh-tier{position:absolute;left:50%;bottom:26px;transform:translateX(-50%);display:flex;gap:16px;z-index:9}.uh-tier>div{width:172px;height:140px;border-radius:26px;background:#fffdf4;border:5px solid #e9b949;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;box-shadow:0 7px 14px rgba(60,30,0,.28)}.uh-tier b{font-size:66px;line-height:1.05}.uh-tier small{font-size:19px;font-weight:700;color:#7a1f3d;text-align:center}.uh-tier .ok{background:#d9f7c8;border-color:#58b13c}
`);
})();
