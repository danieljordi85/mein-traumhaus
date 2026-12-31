'use strict';
/* -2 Spielzimmer (Kern: extra80.js). Riesen-Teddy (auf den Schoss sitzen), Spielküche (Suppe kochen, zählen), Puppenhaus, Spielzeug-Regal (Finde! / Was fehlt?),
   Eisenbahn (fährt im Kreis), rosa Puppen-Villa, Bällebad mit Tipi, Basteltisch (malen, das Bild hängt nachher an der Wand), Wandtafel (rechnen oder malen), rosa Auto zum Fahren. */
(function () {
  const U = window.__uh; if (!U || !U.is(35)) return;
  const L = U.L, F = 35, FL = floors[F], P1 = PW, P2 = PW * 2, P3 = PW * 3, S = U.S, me0 = () => G.f === F;
  const im = (host, n, w, css) => { const m = MAN[n], e = $('img', 'uh-i', host); e.src = 'img/' + n + '.webp'; e.alt = ''; e.draggable = false; e.style.cssText = `width:${w}px;height:${w * m.h / m.w}px;${css || ''}`; e.w = w; e.h = w * m.h / m.w; return e; };

  U.lamps(F, [[104, 178, 130], [530, 200, 120], [820, 252, 110], [980, 252, 110], [P1 + 40, 314, 120], [P3 + 422, 252, 120, 60, 80], [P3 + 700, 252, 120, 60, 80], [P3 + 922, 188, 120, 60, 80], [P3 + 1108, 194, 130, 70, 100]]);

  /* ===== Teddy: auf den Schoss sitzen und kuscheln ===== */
  const brumm = () => { sfx('teddy'); };
  U.seat(F, 160, 130, 470, 430, 398, 566, 0.8, () => { brumm(); U.fxs(['💗', '🧸'], 398, 200, 5); });
  /* ===== Pflanze giessen ===== */
  U.poke(F, 0, 205, 135, 355, (x) => { for (let i = 0; i < 7; i++) setTimeout(() => { fx('💧', x, 250 + i * 10, F, 1); if (i === 0) sfx('giessen', { d: 1.2 }); }, i * 110); setTimeout(() => { fx('🌿', x, 210, F, 2); U.chime(784, 988); }, 900); }, 130);
  [[652, 152, 135, 182], [856, 158, 100, 104], [P3 + 458, 172, 210, 158]].forEach(([l, t, w, h], i) => { if (i < 2) U.poke(F, l, t, w, h, (x) => { fx('✨', x, t + 20, F, 3); U.chime(1047, 1319); }, -90); });
  /* ===== Puppenhaus (dieselbe Nahansicht wie im 3. Stock) ===== */
  U.hot(F, 822, 262, 225, 270, 'dolls', 820);

  /* ===== kleine Autos und Bagger fahren wirklich ===== */
  const boden = [];
  const rol = (n, x, y, w, dist, snd) => {
    const m = MAN[n]; if (!m) return; const e = im(FL, n, w, `position:absolute;left:0;top:0;z-index:${Math.round(y)};pointer-events:auto`), o = { x, y, dir: 1, busy: false }, name = 'uhcar' + boden.length;
    const put = () => { e.style.transform = `translate(${o.x - w / 2}px,${o.y - e.h}px) scaleX(${o.dir})`; }; put(); boden.push(o); e.dataset.act = name; e.dataset.x = x;
    U.act(name, () => { if (o.busy) return; o.busy = true; snd(); const x0 = o.x, d0 = o.dir;
      const to = x0 + dist * d0; U.anim(1100, (p) => { const q = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; o.x = x0 + (to - x0) * q; put(); if (Math.random() < 0.12) fx('💨', o.x - 40 * d0, o.y - 40, F, 1); }).then(() => wait(350)).then(() => { o.dir = -d0; put(); e.dataset.x = o.x; o.busy = false; }); });
    return e;
  };
  const brrm = (q) => () => { sfx('spielauto'); };
  rol('uh_sp_bagger', 215, 612, 104, 170, brrm(70)); rol('uh_sp_auto_lila', 590, 600, 100, 420, brrm(120)); rol('uh_sp_kipper', 800, 618, 112, 300, brrm(80));

  /* ===== Eisenbahn: fährt auf dem Oval, hinten kleiner und hinter der Villa durch ===== */
  { const CX = P1 + 550, CY = 565, RX = 428, RY = 21, cars = [], N = 6; let a = 0, v = 0, vt = 0, puff = 0;
    const lay = $('div', 'uh-train', FL); FL.appendChild(lay);
    for (let i = 0; i < N; i++) { const n = i ? 'uh_sp_wagen' : 'uh_sp_lok', w = i ? 84 : 98; if (!MAN[n]) return; const e = im(FL, n, w, 'position:absolute;left:0;top:0;pointer-events:none'); if (i) e.style.filter = `hue-rotate(${[0, 0, 165, 255, 60, 130][i]}deg)`; cars.push(e); }
    /* gleich lange Stücke auf dem Oval (sonst drängen sich die Wagen in den Kurven) */
    const TAB = [0]; const at = (t) => [Math.cos(t) * RX, Math.sin(t) * RY]; { let l = 0, p = at(0); for (let i = 1; i <= 720; i++) { const q = at(i * Math.PI / 360); l += Math.hypot(q[0] - p[0], (q[1] - p[1])); TAB.push(l); p = q; } }
    const LEN = TAB[720], ang = (s) => { s = ((s % LEN) + LEN) % LEN; let lo = 0, hi = 720; while (hi - lo > 1) { const m = (lo + hi) >> 1; TAB[m] <= s ? lo = m : hi = m; } return (lo + (s - TAB[lo]) / (TAB[hi] - TAB[lo])) * Math.PI / 360; };
    let s = LEN * 0.27, last = performance.now();
    const put = () => { let d = 0; cars.forEach((e, i) => { const t = ang(s + d), sn = Math.sin(t), cs = Math.cos(t), k = 0.86 + 0.16 * sn, turn = Math.max(0.42, Math.abs(sn) > 0.5 ? 1 : 0.42 + Math.abs(sn) * 1.16); const x = CX + cs * RX, y = CY + sn * RY + 8 * k; e.style.transform = `translate(${x - e.w / 2}px,${y - e.h}px) scale(${(sn > 0 ? 1 : -1) * k * turn},${k})`; e.style.transformOrigin = '50% 100%'; e.style.zIndex = Math.round(y); e.fx = x; e.fy = y; d += (i ? 88 : 96) * k; }); };
    put();
    (function tick(now) { const dt = Math.min(0.05, (now - last) / 1000); last = now; if (me0() && (v > 1 || vt)) { v += (vt - v) * Math.min(1, dt * 1.6); s -= v * dt; put(); puff += v * dt; if (puff > 170) { puff = 0; fx('☁️', cars[0].fx, cars[0].fy - 130, F, 1); sfxHalt('zug81', 'zug', { n: 1600, v: 0.7, at: () => [cars[0].fx, F] }); } } requestAnimationFrame(tick); })(last);
    const pfiff = () => { sfx('zug_pfiff'); };
    U.hot(F, P1 + 60, 500, 1000, 112, 'uhzug', P1 + 577).style.zIndex = 610;
    let lv = 0; U.act('uhzug', () => { pfiff(); lv = (lv + 1) % 3; vt = [0, 190, 380][lv]; });
    setInterval(() => { if (!me0() && vt) { vt = 0; lv = 0; } }, 1500);
  }
  /* ===== rosa Villa: Klingel, Licht in den Fenstern ===== */
  { const lit = $('div', 'uh-vfen', FL); lit.style.left = P1 + 630 + 'px'; lit.style.top = '366px'; let c = -1; const C = ['#ffd45a', '#ff8fd0', '#8fd4ff', '#b6ff9a'];
    U.poke(F, P1 + 628, 358, 250, 150, (x) => { tone(988, 0.4, 'sine', 0.08); tone(784, 0.6, 'sine', 0.08, 0.3); c = (c + 1) % 5; lit.style.setProperty('--c', C[c] || 'transparent'); lit.classList.toggle('on', c < 4); fx(['🎀', '🐰', '🐱', '🎂', '💤'][c], x, 330, F, 1); }, 150, P1 + 760); }

  /* ===== Regal: Finde! und Was fehlt? ===== */
  { const TOY = [['🚀', L('die Rakete', 'rakietę')], ['⛵', L('das Segelschiff', 'żaglówkę')], ['🏰', L('das Schloss', 'zamek')], ['🌈', L('den Regenbogen', 'tęczę')], ['🐴', L('das Schaukelpferd', 'konia na biegunach')], ['🗼', L('den Leuchtturm', 'latarnię morską')], ['🚌', L('den Schulbus', 'szkolny autobus')], ['🤖', L('den Roboter', 'robota')], ['🥁', L('die Trommel', 'bębenek')], ['🌀', L('den Kreisel', 'bąka')], ['🦕', L('den Dinosaurier', 'dinozaura')], ['🧸', L('den Teddy', 'misia')]];
    const V = U.view('regal', 'uh_c_regal'), CX = [[35, 229], [282, 225], [520, 227], [755, 232]], CY = [[125, 205], [336, 189], [539, 184]];
    const T = { no: L('Nein, das ist es nicht. Schau noch einmal.', 'Nie, to nie to. Popatrz jeszcze raz.'), yes: L('Genau! Gut gesehen.', 'Tak! Dobre oko.'), look: L('Merk dir alles gut. Gleich verschwindet etwas!', 'Zapamiętaj wszystko. Zaraz coś zniknie!'), miss: L('Was fehlt jetzt?', 'Czego teraz brakuje?'), done: L('Super, du hast alles gefunden!', 'Świetnie, wszystko znalezione!') };
    /* Rätsel statt «Finde …» (Daniel 30.12.2026: 1. bis 2. Klasse) */
    const RAET = ["Damit fliegt man ins Weltall. Vorher zählt man rückwärts bis null.", "Es fährt ohne Motor. Der Wind schiebt es übers Wasser.", "Dort wohnten früher Ritter. Es hat Türme und dicke Mauern.", "Er hat viele Farben. Du siehst ihn, wenn es regnet und die Sonne scheint.", "Du kannst darauf reiten, aber es kommt nie vom Fleck.", "Er steht am Meer und blinkt in der Nacht. So finden Schiffe den Weg.", "Er holt am Morgen viele Kinder ab. Am Mittag bringt er sie wieder heim.", "Er ist aus Metall und braucht Strom statt Essen.", "Sie hat ein Fell, aber sie ist kein Tier. Du spielst sie mit zwei Stöcken.", "Er steht nur, solange er sich dreht. Wird er langsam, fällt er um.", "Er lebte vor Millionen von Jahren. Heute findet man nur noch seine Knochen.", "Er ist ein Bär, aber er beisst nie. Viele Kinder schlafen mit ihm im Arm ein."];
    V.T = T; V.TOY = TOY; V.RAET = RAET;
    const start = () => {
      const me = V.begin(); let mode = 0, q = [], want = -1, weg = [], hits = 0, lock = false; const st = V.st, cells = TOY.map((_, i) => { const d = $('div', 'uh-cell', st); const a = CX[i % 4], c = CY[Math.floor(i / 4)]; d.style.cssText = `left:${a[0]}px;top:${c[0]}px;width:${a[1]}px;height:${c[1]}px`; U.tap(d, () => hit(i, d)); return d; });
      const opt = $('div', 'uh-opts', st);
      let lauf = 0; const ask = (alt) => { if (alt && alt !== lauf) return; const r = ++lauf; opt.innerHTML = ''; cells.forEach((c) => c.classList.remove('leer', 'ok')); lock = false; if (mode === 0) { if (!q.length) q = U.shuffle(TOY.map((_, i) => i)); want = q.pop(); V.tell(RAET[want]); } else { lock = true; V.tell(T.look); V.later(me, 6500, () => { if (r !== lauf) return; weg = U.shuffle(TOY.map((_, i) => i)).slice(0, hits > 1 ? 3 : 2); want = weg[0]; U.plop(420); cells.forEach((c) => c.classList.add('zu')); V.later(me, 900, () => { cells.forEach((c) => c.classList.remove('zu')); if (r !== lauf) return; weg.forEach((i) => cells[i].classList.add('leer')); V.tell(T.miss); const o = U.shuffle(weg.concat(U.shuffle(TOY.map((_, i) => i).filter((i) => !weg.includes(i))).slice(0, 6 - weg.length))); weg = weg.slice(); o.forEach((i) => { const b = $('div', '', opt); { const a = CX[i % 4], c = CY[Math.floor(i / 4)], k = 96 / c[1]; b.style.background = `url(img/uh_c_regal.webp) ${-(a[0] + a[1] / 2) * k + 48}px ${-c[0] * k}px/${1024 * k}px ${768 * k}px`; } U.tap(b, () => { if (lock) return; if (b.classList.contains('ok')) return; if (!weg.includes(i)) { bad(b); return; } b.classList.add('ok'); weg.splice(weg.indexOf(i), 1); cells[i].classList.remove('leer'); if (!weg.length) good(cells[i]); else { cells[i].classList.add('ok'); U.plop(700); V.fx('✨', cells[i].offsetLeft + 114, cells[i].offsetTop + 40, 3); want = weg[0]; } }); }); lock = false; }); }); } };
      const bad = (el) => { U.nope(); el.classList.add('nope'); setTimeout(() => el.classList.remove('nope'), 1200); V.tell(T.no); };
      const good = (c) => { lock = true; U.good(); c.classList.remove('leer'); c.classList.add('ok'); V.fx('✨', +c.offsetLeft + 114, +c.offsetTop + 40, 3); hits++; if (hits % 5 === 0) { V.tell(T.done); doneCalm(V.st); const r = lauf; V.later(me, 3200, () => ask(r)); } else { V.tell(T.yes); const r = lauf; V.later(me, 1900, () => ask(r)); } };
      const hit = (i, c) => { if (lock || mode) return; i === want ? good(c) : bad(c); };
      const b1 = V.btn('🔍', () => { if (mode === 0) return; mode = 0; V.run === me && ask(); b1.classList.add('sel'); b2.classList.remove('sel'); }, 'sel'), b2 = V.btn('🙈', () => { if (mode === 1) return; mode = 1; ask(); b2.classList.add('sel'); b1.classList.remove('sel'); });
      V.dbg = () => ({ want, mode, lock, weg }); ask();
    };
    U.act('uhregal', (x) => walkTo(x, 690, () => { G.face = 1; V.go(x, start); })); U.rview = V;
    U.hot(F, P1 + 115, 225, 505, 300, 'uhregal', P1 + 360); U.hot(F, P1 + 905, 225, 235, 300, 'uhregal', P1 + 1010); U.hot(F, P2 + 10, 215, 600, 300, 'uhregal', P2 + 300); U.hot(F, P3 + 40, 215, 200, 310, 'uhregal', P3 + 140);
  }

  /* ===== Spielküche: Suppe nach Rezept (zählen) ===== */
  { const G4 = [['uh_sp_ruebli', L('Rüebli', 'marchewki')], ['uh_sp_tomate', L('Tomaten', 'pomidory')], ['uh_sp_kartoffel', L('Kartoffeln', 'ziemniaki')], ['uh_sp_zwiebel', L('Zwiebeln', 'cebule')]];
    const V = U.view('kueche', 'uh_c_kueche'); const POT = [515, 275];
    const T = { rez: L('Koch die Suppe genau nach dem Rezept!', 'Ugotuj zupę dokładnie według przepisu!'), viel: L('Das ist zu viel. Schau aufs Rezept.', 'To za dużo. Spójrz na przepis.'), falsch: L('Das gehört nicht in diese Suppe.', 'To nie pasuje do tej zupy.'), ruehr: L('Jetzt rühren! Zieh den Löffel im Kreis.', 'Teraz mieszaj! Kręć łyżką w kółko.'), fertig: L('Mmh, die Suppe ist fertig!', 'Mniam, zupa gotowa!') };
    const start = () => {
      const me = V.begin(), st = V.st; let want = [], got = [0, 0, 0, 0], ph = 0, turn = 0, fehl = false; const card = $('div', 'uh-rez', st), soup = $('div', 'uh-soup', st), stir = $('div', 'uh-stir', st); stir.innerHTML = '<img src="img/uh_sp_kochloeffel.webp" alt="">';
      const HOME = [[78, 498], [205, 512], [822, 512], [948, 498]], items = [];
      const draw = () => { card.innerHTML = want.map(([g, , ex]) => `<p><b>${ex}</b><img src="img/${G4[g][0]}.webp" class="da" alt=""><i class="${got[g] ? 'da' : ''}">${got[g] || ''}</i></p>`).join(''); };
      const neu = () => { items.splice(0).forEach((e) => e.remove()); got = [0, 0, 0, 0]; ph = 0; turn = 0; soup.className = 'uh-soup'; stir.className = 'uh-stir'; card.classList.remove('weg'); const gs = U.shuffle([0, 1, 2, 3]); fehl = false; want = gs.slice(0, 3).map((g) => { const n = 2 + Math.floor(Math.random() * 5); return [g, n, U.expr(n)]; }); draw(); G4.forEach((_, g) => mk(g)); V.tell(T.rez); };
      const mk = (g) => { const [hx, hy] = HOME[g], e = V.img(G4[g][0], hx, hy, [104, 96, 78, 92][g], 'tap'); e.style.zIndex = 12; items.push(e); let moved = false;
        U.drag(e, (x, y) => { moved = true; V.put(e, x, y + 60); }, () => { const x = e.cx, y = e.by - 60; if (Math.hypot((x - POT[0]) / 1.4, y - POT[1]) < 130 || Math.hypot(x - hx, y + 60 - hy) < 20) inPot(g, e); else V.put(e, hx, hy); }, () => ph === 0); return e; };
      const inPot = (g, e) => { const w = want.find((q) => q[0] === g); if (!w || got[g] >= w[1]) { U.nope(); if (!fehl) U.rok(false); fehl = true; e.classList.add('no'); setTimeout(() => { e.classList.remove('no'); V.put(e, ...HOME[g]); }, 420); V.tell(w ? T.viel : T.falsch); return; }
        V.put(e, POT[0] + U.rnd(-60, 60), POT[1] + 34); e.style.transition = 'transform .35s,opacity .35s'; e.style.transform = 'scale(.35)'; e.style.opacity = 0; sfx('tropfen'); V.fx('💦', POT[0], POT[1] - 60, 2); soup.classList.add('on'); got[g]++; draw(); setTimeout(() => { e.remove(); if (V.live(me) && ph === 0) mk(g); }, 380);
        if (want.every(([k, n]) => got[k] === n)) V.later(me, 700, () => { if (!fehl) U.rok(true); ph = 1; items.forEach((i) => { i.style.opacity = 0.35; }); stir.classList.add('on'); card.classList.add('weg'); V.tell(T.ruehr); }); };
      let la = null; U.drag(stir, (x, y) => { if (ph !== 1) return; const a = Math.atan2((y - POT[1]) * 2, x - POT[0]); stir.style.left = POT[0] + Math.cos(a) * 95 - 40 + 'px'; stir.style.top = POT[1] + Math.sin(a) * 16 - 188 + 'px'; if (la !== null) { let d = Math.abs(a - la); if (d > Math.PI) d = 2 * Math.PI - d; turn += d; if (Math.random() < 0.15) { V.fx('💨', POT[0], POT[1] - 60, 1); } sfxHalt('topf', 'kochen', { n: 500 }); } la = a; if (turn > 16) { ph = 2; soup.classList.add('gut'); U.chime(659, 784, 988, 1319); V.tell(T.fertig); V.fx('😋', POT[0], 260, 3); doneCalm(V.st); V.later(me, 3600, neu); } }, () => { la = null; });
      V.dbg = () => ({ want, got, ph, inPot: (g) => inPot(g, items.filter((e) => e.isConnected && e.src.includes(G4[g][0])).pop()), rest: () => { turn = 99; } }); neu();
    };
    U.act('uhkueche', (x) => walkTo(x, 690, () => V.go(x, start))); U.kview = V; U.hot(F, 612, 340, 200, 192, 'uhkueche', 730); V.T = T; }

  /* ===== Bällebad: hineinspringen, Bälle fliegen; Tipi mitten drin ===== */
  const BALL = ['#ff5a5a', '#ffd23f', '#3f8cff', '#4fc96a', '#ff8fd0', '#ff9a3c'];
  const flieg = (x, y, n) => { for (let i = 0; i < n; i++) { const b = $('div', 'uh-ball', FL); b.style.background = `radial-gradient(circle at 32% 28%,#fff 0 8%,${BALL[i % 6]} 34%,${BALL[i % 6]} 70%,rgba(0,0,0,.35))`; const vx = U.rnd(-190, 190), vy = U.rnd(230, 470); U.anim(1100, (p) => { b.style.transform = `translate(${x + vx * p}px,${y - vy * p * 2 * (1 - p) * 1.6}px)`; b.style.opacity = p > 0.85 ? (1 - p) * 6 : 1; }).then(() => b.remove()); } };
  const pool = U.front(F, 2, 462, 494, 645, 92, 612, 'polygon(0 22%,8% 16%,20% 30%,35% 38%,50% 41%,65% 38%,80% 30%,92% 16%,100% 22%,100% 100%,0 100%)'); pool.classList.add('aus');
  /* Sie hüpft über den Rand, sitzt bis zum Bauch in den Bällen und bleibt, bis sie woanders hin tippt; nochmals tippen = Bälle werfen */
  { let wurf = 0, drin = null; const BY = 556, BH = 196, sitz = (x, dy, d) => U.turn('uh_sf_ball', x, BY + (dy || 0), { h: BH, z: 600, d: d || 0, c: dy > 14 ? `inset(-60px -60px ${dy - 14}px -60px)` : '' });
    const toben = (x) => { wurf = performance.now(); sfx('baelle'); flieg(x, 505, 12); fx(U.pick(['😄', '🤩', '💛']), x, 300, F, 1); };
    const hopp = (x0, y0, x1, y1, hoch, z) => U.anim(620, (p) => { U.turn('uh_sf_sprung', x0 + (x1 - x0) * p, y0 + (y1 - y0) * p - Math.sin(p * Math.PI) * hoch, { h: 300, z: p < 0.5 ? z[0] : z[1] }); });
    U.act('uhbaelle', (a) => { if (U.bl && U.bl === drin) { toben(G.x); return; } const x = Math.max(P2 + 590, Math.min(P2 + 980, a || P2 + 780)); U.warmTu('uh_sf_sprung', 'uh_sf_ball');
      walkTo(x, 700, () => { if (!me0() || XO || G.busy) return; const gy = G.y; U.go(async () => { await U.zieh(x); U.boing(200, 500, 0.3); await hopp(x, gy, x, BY + 60, 170, [700, 600]); pool.classList.remove('aus'); toben(x); await U.anim(260, (p) => sitz(x, 40 * (1 - p))); }).then(() => {
        if (!me0() || G.busy) { pool.classList.add('aus'); return; } pool.classList.remove('aus'); G.x = G.tx = x; let nx = performance.now() + 2600;
        drin = U.bleib(x, (now) => { const w = Math.max(0, 1 - (now - wurf) / 1400); sitz(x, Math.sin(now / 420) * 3 - Math.abs(Math.sin(now / 170)) * 34 * w, Math.sin(now / 610) * 3); if (now > nx) { nx = now + 3400; sfx('baelle', { v: 0.5 }); flieg(x, 510, 4); } },
          async () => { drin = null; U.boing(200, 500, 0.3); sfx('baelle'); flieg(x, 505, 8); await hopp(x, BY + 60, x, gy, 170, [600, 700]); pool.classList.add('aus'); sfx('landen'); await U.zieh(x); }); }); }); });
    U.hot(F, P2 + 468, 478, 640, 108, 'uhbaelle', P2 + 700); U.hot(F, P2 + 660, 170, 290, 300, 'uhbaelle', P2 + 800); setInterval(() => { if (!U.bl && !G.busy && !pool.classList.contains('aus')) pool.classList.add('aus'); }, 300); }
  /* ===== Sitzplätze ===== */
  U.seat(F, P2 + 160, 497, 214, 95, P2 + 267, 622, 0.86); U.seat(F, P2 + 288, 432, 150, 62, P2 + 362, 584, 0.7); U.seat(F, P3 + 215, 405, 195, 150, P3 + 312, 570, 0.84, () => sfx('stoff'));

  /* ===== Malen: Basteltisch und Tafel ===== */
  const malen = (V, cv, cols, wide, onUp) => { const g = cv.getContext('2d'); g.lineCap = g.lineJoin = 'round'; const st = { c: cols[0], w: wide, er: false }; let p0 = null; const pt = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * cv.width, (e.clientY - r.top) / r.height * cv.height]; };
    cv.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (_) {} p0 = pt(e); mv(e); });
    const mv = (e) => { if (!p0) return; const p = pt(e); g.globalCompositeOperation = st.er ? 'destination-out' : 'source-over'; g.strokeStyle = st.c === 'bunt' ? `hsl(${(performance.now() / 8) % 360},90%,60%)` : st.c; g.lineWidth = st.er ? 60 : st.w; g.beginPath(); g.moveTo(...p0); g.lineTo(p[0] + 0.1, p[1]); g.stroke(); p0 = p; }; cv.addEventListener('pointermove', mv); ['pointerup', 'pointercancel'].forEach((n) => cv.addEventListener(n, () => { if (p0 && onUp) onUp(); p0 = null; })); return st; };
  const farben = (V, cols, st) => { const r = $('div', 'uh-cols', V.st); cols.forEach((c, i) => { const b = $('div', i ? '' : 'sel', r); b.style.background = c === 'bunt' ? 'conic-gradient(red,orange,yellow,lime,cyan,blue,magenta,red)' : c; U.tap(b, () => { st.er = false; st.c = c; r.querySelectorAll('div').forEach((q) => q.classList.toggle('sel', q === b)); sfx('stift'); }); }); const e = $('div', 'er', r); e.textContent = '🧽'; U.tap(e, () => { st.er = true; r.querySelectorAll('div').forEach((q) => q.classList.toggle('sel', q === e)); }); return r; };
  { const V = U.view('malen', 'uh_c_papier'), T = V.T = { mal: L('Mal ein Bild! Es hängt nachher an der Wand.', 'Namaluj obrazek! Potem zawiśnie na ścianie.'), fertig: L('Dein Bild hängt jetzt an der Wand!', 'Twój obrazek wisi już na ścianie!') };
    const wand = $('img', 'uh-wand', FL); wand.style.cssText = `position:absolute;left:${P3 + 468}px;top:182px;width:190px;height:138px;z-index:2;object-fit:cover;pointer-events:none`; const zeig = () => { if (S.bild) { wand.src = S.bild; wand.style.display = ''; } else wand.style.display = 'none'; }; zeig();
    const start = () => { const me = V.begin(); const cv = $('canvas', 'uh-cv', V.st); cv.width = 700; cv.height = 510; cv.style.cssText = 'left:164px;top:62px;width:676px;height:497px'; if (S.bild) { const i = new Image(); i.onload = () => cv.getContext('2d').drawImage(i, 0, 0, 700, 510); i.src = S.bild; }
      const st = malen(V, cv, ['#e8402f'], 12, null); farben(V, ['#e8402f', '#ff9a2f', '#ffd52f', '#4fbf4f', '#3f8cff', '#8a5cff', '#ff7fc0', '#7a4a2a', '#222222', 'bunt'], st);
      V.btn('🗑️', () => { cv.getContext('2d').clearRect(0, 0, 700, 510); sfx('papier'); }); V.btn('🖼️', () => { const o = document.createElement('canvas'); o.width = 380; o.height = 277; const g = o.getContext('2d'); g.fillStyle = '#fffdf6'; g.fillRect(0, 0, 380, 277); g.drawImage(cv, 0, 0, 380, 277); S.bild = o.toDataURL('image/jpeg', 0.8); U.keep(); zeig(); V.tell(T.fertig); U.chime(659, 784, 988); doneCalm(V.st); V.later(me, 2600, closeX); }); V.tell(T.mal); };
    U.act('uhmalen', (x) => walkTo(x - 20, 690, () => V.go(x, start))); U.hot(F, P3 + 412, 172, 280, 380, 'uhmalen', P3 + 545); U.mview = V; }
  { const V = U.view('tafel', 'uh_c_tafel'), T = V.T = { rech: L('Rechne an der Tafel!', 'Policz na tablicy!'), no: L('Noch nicht ganz. Zähl noch einmal.', 'Jeszcze nie. Policz jeszcze raz.'), yes: L('Richtig gerechnet!', 'Dobrze policzone!'), mal: L('Mal mit Kreide, was du willst!', 'Rysuj kredą, co chcesz!') };
    const start = () => { const me = V.begin(); let mode = 0, n = 0; const box = $('div', 'uh-taf', V.st), nums = $('div', 'gk-num uh-num', V.st), cv = $('canvas', 'uh-cv', V.st); cv.width = 840; cv.height = 520; cv.style.cssText = 'left:92px;top:84px;width:840px;height:530px;display:none'; const st = malen(V, cv, ['#ffffff'], 9, null), cr = farben(V, ['#ffffff', '#ffe27a', '#ffa6cf', '#a8dcff', '#b4f0a8', '#ffc48a', 'bunt'], st); cr.style.display = 'none';
      const ask = () => { if (mode) return; const t = U.task(), r = t.num, q = String(t.q).replace(/\s*=\s*\??\s*$/, ''); let erst = true; box.dataset.novo = 1;
        box.innerHTML = `<b>${/\?/.test(q) ? q.replace('?', '<i>?</i>') : q + ' = <i>?</i>'}</b><p></p>`; box.classList.toggle('lang', q.length > 9); let fehl = 0; const H = t.help || [];
        nums.innerHTML = ''; let lock = false; const o = new Set([r]); while (o.size < 4) { const q = r + U.pick([-10, -3, -2, -1, 1, 2, 3, 10]); if (q >= 0) o.add(q); } [...o].sort((p, q) => p - q).forEach((v) => { const e = $('div', '', nums); e.textContent = v; e.dataset.novo = 1; e.dataset.v = v === r ? 1 : 0; U.tap(e, () => { if (lock) return; if (v !== r) { U.nope(); e.classList.add('nope'); setTimeout(() => e.classList.remove('nope'), 1300); if (erst) U.rok(false); erst = false; if (H.length) box.querySelector('p').textContent = '💡 ' + H[Math.min(H.length, ++fehl) - 1]; V.tell(T.no); return; } lock = true; e.classList.add('ok'); box.querySelector('i').textContent = r; U.good(); V.tell(T.yes); n++; if (erst) U.rok(true); if (n % 5 === 0) doneCalm(V.st); V.later(me, 1900, ask); }); }); };
      const b1 = V.btn('🔢', () => set(0), 'sel'), b2 = V.btn('🖍️', () => set(1)); const set = (m) => { mode = m; b1.classList.toggle('sel', !m); b2.classList.toggle('sel', !!m); box.style.display = nums.style.display = m ? 'none' : ''; cv.style.display = m ? '' : 'none'; cr.style.display = m ? '' : 'none'; V.tell(m ? T.mal : T.rech); if (!m) ask(); }; set(0); };
    U.act('uhtafel', (x) => walkTo(x - 30, 690, () => V.go(x, start))); U.hot(F, P3 + 692, 278, 190, 285, 'uhtafel', P3 + 785); U.tview = V; }

  /* ===== rosa Auto: einsteigen und durchs ganze Spielzimmer fahren ===== */
  if (MAN.uh_sp_auto_rosa) {
    const CWD = 300, car = im(FL, 'uh_sp_auto_rosa', CWD, 'position:absolute;left:0;top:0;pointer-events:auto'), C = { x: P3 + 1010, y: 640, dir: -1, on: false }; car.dataset.act = 'uhauto'; car.dataset.x = C.x;
    const put = () => { car.style.transform = `translate(${C.x - CWD / 2}px,${C.y - car.h}px) scaleX(${C.dir})`; car.style.zIndex = Math.round(C.y) + 1; car.dataset.x = Math.round(C.x); }; put();
    const hup = () => { sfx('hupe'); };
    const raus = () => { if (!C.on) return; C.on = false; U.car = null; U.pose = null; gin.style.translate = ''; gin.style.clipPath = ''; girl.classList.remove('uhcar'); G.y = G.ty = 715; G.x = G.tx = Math.max(60, Math.min(maxX(F) - 60, C.x - C.dir * 150)); };
    U.act('uhauto', () => { if (C.on) { hup(); raus(); return; } walkTo(C.x, 690, () => { if (!me0() || XO) return; C.on = true; U.car = C; U.pose = 'w2'; G.face = C.dir; G.x = G.tx = C.x; G.y = G.ty = 700; hup(); fx('💗', C.x, 330, F, 2); lgToast(L('Tippe irgendwohin, dann fährst du los. Tippe aufs Auto zum Aussteigen.', 'Dotknij podłogi, a pojedziesz. Dotknij auta, żeby wysiąść.'), 4200); }); });
    let sp1 = C.x, lt = performance.now();
    (function tick(now) { const dt = Math.min(0.05, (now - lt) / 1000); lt = now;
      if (C.on) { if (!me0() || G.sit || G.use || (G.busy && !XO)) raus(); else { const mvg = Math.abs(G.tx - G.x) > 4; if (mvg) C.dir = G.tx > G.x ? 1 : -1; G.x = Math.max(180, G.x); C.x = G.x; C.y = G.y + 6; G.face = C.dir; put(); U.pose = 'w2'; gin.style.translate = `${-C.dir * 34}px ${46 + (mvg ? Math.sin(now / 45) * 1.6 : 0)}px`; gin.style.clipPath = U.clip(112); if (Math.abs(C.x - sp1) > 130) { sp1 = C.x; sfxHalt('auto81', 'kinderauto', { n: 900 }); } } }
      requestAnimationFrame(tick); })(lt);
    addEventListener('uh-leave', raus); U.auto = C;
    { const w0 = walkTo; walkTo = function (x, y, then) { if (C.on && then && !G.busy) raus(); return w0(x, y, then); }; }
  }

  U.css(`
.uh-i{display:block;user-select:none;-webkit-user-select:none;-webkit-user-drag:none}
.uh-front.aus{opacity:0}
.uh-ball{position:absolute;left:-15px;top:-15px;width:30px;height:30px;border-radius:50%;z-index:700;pointer-events:none}
.uh-vfen{position:absolute;width:248px;height:172px;z-index:3;pointer-events:none;opacity:0;transition:opacity .4s;mix-blend-mode:screen;background:radial-gradient(ellipse at 50% 60%,var(--c),transparent 68%)}.uh-vfen.on{opacity:.62}
.uh-wand{border-radius:2px}
.uh-cell{position:absolute;border-radius:14px;cursor:pointer;transition:box-shadow .2s}.uh-cell.ok{box-shadow:inset 0 0 0 7px #6fd36a}.uh-cell.zu{background:#7a4a2a}.uh-cell.leer{border-radius:4px;background:radial-gradient(ellipse at 50% 45%,#e6b877,#c58f4f 75%,#a8743a);box-shadow:inset 0 0 22px rgba(80,40,10,.55)}.uh-cell.nope{background:rgba(255,120,120,.35)!important}
.uh-opts{position:absolute;left:0;right:0;bottom:20px;display:flex;justify-content:center;gap:16px;z-index:20;padding-right:200px}.uh-opts div.ok{border-color:#58b13c;box-shadow:0 0 0 5px #b8ec9c}.uh-opts div{position:relative;width:104px;height:104px;border-radius:26px;background:#fff8e2;border:4px solid #e9b949;font-size:62px;line-height:98px;text-align:center;box-shadow:0 6px 14px rgba(60,30,0,.35);cursor:pointer}
.uh-rez{position:absolute;left:50%;top:92px;transform:translateX(-50%);display:flex;gap:26px;padding:10px 22px;border-radius:22px;background:#fffdf4;border:4px solid #e9b949;z-index:9;box-shadow:0 6px 14px rgba(60,30,0,.25)}.uh-rez{transition:opacity .4s}.uh-rez.weg{opacity:0}.uh-rez p{margin:0;display:flex;gap:4px;align-items:center}.uh-rez b{font-size:40px;color:#c8401e;margin-right:6px;white-space:nowrap}.uh-rez i{font-style:normal;font-weight:700;font-size:28px;line-height:42px;width:42px;height:42px;border-radius:50%;text-align:center;color:#fff}.uh-rez i.da{background:#2e9b57}.uh-rez img{height:58px;opacity:.38;filter:grayscale(.75)}.uh-rez img.da{opacity:1;filter:none}
.uh-soup{position:absolute;left:352px;top:246px;width:326px;height:58px;border-radius:50%;z-index:6;opacity:0;transition:opacity .5s,background 1s;background:radial-gradient(ellipse at 45% 35%,#ffd58a,#f0963c 60%,#c8651e)}.uh-soup.on{opacity:.94}.uh-soup.gut{background:radial-gradient(ellipse at 45% 35%,#ffe9a8,#ff9f3c 55%,#d8541e)}
.uh-stir{position:absolute;left:475px;top:87px;width:80px;height:200px;z-index:14;opacity:0;pointer-events:none;clip-path:inset(-10px -40px 8px -40px);transition:opacity .3s;touch-action:none}.uh-stir.on{opacity:1;pointer-events:auto}
.uh-stir img{height:200px;display:block;margin:0 auto;pointer-events:none}
.gk-i.no{animation:nopesh .4s}
.uh-cv{position:absolute;touch-action:none;z-index:5}
.uh-cols{position:absolute;left:20px;bottom:18px;display:flex;gap:9px;z-index:30}.uh-cols div{width:54px;height:54px;border-radius:50%;border:4px solid #fff;box-shadow:0 3px 9px rgba(0,0,0,.35);box-sizing:border-box;cursor:pointer;font-size:32px;line-height:46px;text-align:center;background:#fff}.uh-cols .sel{transform:scale(1.18);border-color:#ff7fb5}
.uh-taf{position:absolute;left:92px;top:190px;width:840px;text-align:center;color:#fff;z-index:5;pointer-events:none}.uh-taf b{font-size:120px;font-weight:700;text-shadow:0 0 3px rgba(255,255,255,.7)}.uh-taf i{font-style:normal;color:#ffe27a}.uh-taf.lang b{font-size:88px;line-height:145px}.uh-taf p{margin:0;font-size:48px;line-height:60px;color:#ffe27a}
.uh-num{bottom:206px!important}.uh-num div{position:relative}
`);
  U.unter(35, PW, [[623, 222, 282, 150, ['🏰', '🚂', '🪆'], () => sfx('kloetze')]]);
  U.unter(35, PW * 2, [[940, 216, 200, 215, ['🚗', '🏠', '🧸'], () => sfx('kloetze'), -120]]);
  U.unter(35, PW * 3, [[245, 105, 130, 295, ['🌿', '💧'], () => sfx('blaetter')], [845, 230, 205, 280, ['🌿', '🐦', '💧'], () => sfx('blaetter'), -120]]);
})();
