'use strict';
/* Pony-Koppel ganz hinten im grossen Garten (Garten jetzt 12 Bilder breit, extra65.js ist der Kern).
   Im Garten: kleiner Stall, das Pony Iskierka, ein Hindernis. Antippen öffnet die Nahansicht mit drei Spielen:
   1. Pflegen (Alltags-Arbeit, Stern höchstens 2 pro Tag): vier Werkzeuge in der richtigen Reihenfolge
      (Striegel, Bürste, Hufkratzer, Kamm), dazu je ein Satz wozu. Ab dem dritten Mal fragt die Stimme nur noch "welches jetzt?".
   2. Körperteile (Lernen, ruhiger Klang): "Wo ist die Mähne?" Die richtige Stelle am Pony antippen, dazu ein Satz Wissen.
   3. Springreiten: Schritt, Trab, Galopp (die Gangarten werden angesagt), antippen auf dem goldenen Streifen = Sprung über das Hindernis.
      Fehlerfreier Ritt (höchstens 1 Abwurf) = Schleife und Stern (höchstens 2 pro Tag).
   Alle Sätze stehen in T. Stand: K.S.kuc = { n: wie oft gepflegt }. */
Object.assign(MAN, /*MAN69*/{"gk_stajnia":{"w":846,"h":600,"box":[0,0,846,600]},"gk_stajnia_w":{"w":842,"h":600,"box":[0,0,842,600]},"gk_kucyk":{"w":767,"h":560,"box":[0,0,767,560]},"gk_jazda":{"w":732,"h":520,"box":[0,0,732,520]},"gk_zgrzeblo":{"w":269,"h":220,"box":[0,0,269,220]},"gk_szczotka":{"w":273,"h":220,"box":[0,0,273,220]},"gk_kopystka":{"w":236,"h":220,"box":[0,0,236,220]},"gk_grzebien":{"w":268,"h":220,"box":[0,0,268,220]},"gk_przeszkoda":{"w":639,"h":320,"box":[0,0,639,320]},"gk_rozeta":{"w":184,"h":320,"box":[0,0,184,320]}}/*MAN69END*/);
(function () {
  const K = window.__gk; if (!K || !MAN.gk_kucyk || typeof GW === 'undefined' || GW < PW * 12) return;
  const S = K.S, P = S.kuc = S.kuc || { n: 0 }, WIN = K.WIN, W_ = WIN ? '_w' : '';
  const T = {
    hello: 'Das ist Funkel, dein Pony. Kümmere dich gut um sie!',
    ask: ['Zuerst nehmen wir den Striegel.', 'Jetzt nehmen wir die weiche Bürste.', 'Jetzt nehmen wir den Hufkratzer.', 'Zum Schluss nehmen wir den Kamm.'],
    which: 'Welches Werkzeug nimmst du jetzt?',
    doo: ['Mit dem Striegel lösen wir Staub und Schlamm. Tippe auf die schmutzigen Flecken.', 'Mit der Bürste fegen wir den Staub weg, bis das Fell glänzt.', 'Mit dem Hufkratzer säubern wir die Hufe. Steinchen und Schlamm kommen weg.', 'Mit dem Kamm kämmen wir Mähne und Schweif.'],
    wrongTool: 'Das ist nicht das richtige Werkzeug. Versuch es noch einmal.',
    clean: 'Funkel ist sauber und glücklich.',
    tn: ['Striegel', 'Bürste', 'Hufkratzer', 'Kamm'],
    /* [Frage, Wissen] */
    parts: [
      ['Wo ist die Mähne?', 'Ja! Die Mähne sind die langen Haare am Hals.'],
      ['Wo ist der Schweif?', 'Ja! Mit dem Schweif verscheucht das Pony die Fliegen.'],
      ['Wo ist der Huf?', 'Ja! Der Huf ist hart wie ein Fingernagel und schützt das Bein.'],
      ['Wo sind die Nüstern?', 'Ja! Die Nüstern sind die Nase des Ponys. Ein Pony atmet nur durch die Nase.'],
      ['Wo sind die Ohren?', 'Ja! An den Ohren erkennst du, wie es dem Pony geht.'],
      ['Wo ist der Rücken?', 'Ja! Auf dem Rücken liegt der Sattel.'],
      ['Wo ist der Bauch?', 'Ja! Unter dem Bauch wird der Sattelgurt geschlossen. Er hält den Sattel.'],
    ],
    notHere: 'Das ist es nicht. Schau noch einmal.',
    partsDone: 'Du kennst dein Pony richtig gut!',
    helmet: 'Im Sattel tragen wir immer einen Helm.',
    tapHint: 'Tippe auf den Bildschirm, dann springt Funkel über das Hindernis.',
    gait: ['Wir reiten im Schritt. Das Pony geht ruhig.', 'Jetzt reiten wir im Trab.', 'Galopp! Halt dich gut fest.'],
    rGood: 'Ein Ritt ohne Fehler! Du bekommst eine Schleife.',
    rOk: 'Guter Ritt! Beim nächsten Mal klappt es noch besser.',
  };
  K.T = K.T || {}; K.T.kucyk = { T };

  /* Stellen am Pony, als Anteil der Bildbreite und Bildhöhe (Pony schaut nach rechts): [x, y, Radius] */
  const Z = /*ZONES*/{
    grzywa: [[0.68, 0.25, 0.09], [0.62, 0.43, 0.09]],
    ogon: [[0.17, 0.5, 0.09], [0.1, 0.76, 0.1]],
    kopyto: [[0.245, 0.965, 0.06], [0.405, 0.965, 0.06], [0.585, 0.965, 0.06], [0.715, 0.975, 0.06]],
    chrapy: [[0.965, 0.345, 0.055]],
    uszy: [[0.835, 0.05, 0.06], [0.885, 0.03, 0.04]],
    grzbiet: [[0.41, 0.37, 0.07], [0.31, 0.38, 0.065]],
    brzuch: [[0.5, 0.685, 0.08], [0.42, 0.665, 0.06]],
    mud: [[0.33, 0.47], [0.44, 0.56], [0.25, 0.63], [0.53, 0.66], [0.68, 0.62]],
    dust: [[0.28, 0.45], [0.4, 0.44], [0.47, 0.6], [0.7, 0.5]],
  }/*ZONESEND*/;
  const PKEY = ['grzywa', 'ogon', 'kopyto', 'chrapy', 'uszy', 'grzbiet', 'brzuch'];

  /* ----- im Garten: Stall, Pony, Hindernis ----- */
  const SX = 18130, PXW = 18760, OXW = 19270;
  K.X.kucyk = PXW;
  K.stable = sp(0, 'gk_stajnia' + W_, SX, WALL + 44, 400, { act: 'gkkucyk' });
  const wp = sp(0, 'gk_kucyk', PXW, 692, 232, { act: 'gkkucyk', z: 600 }); wp.classList.add('gk-wpony');
  sp(0, 'gk_przeszkoda', OXW, 694, 124, { act: 'gkparkur', z: 600 });
  /* Schmetterlinge über dem Sommer-Garten (nur Zierde) */
  if (!WIN) for (let i = 0; i < 12; i++) { const b = $('div', 'gk-fly2', floors[0]); b.textContent = '🦋'; b.style.cssText = `left:${WW + 500 + i * (GW - 900) / 12 + K.rnd(-200, 200)}px;top:${K.rnd(330, 560)}px;animation-delay:${-K.rnd(0, 18)}s,${-K.rnd(0, 2)}s;animation-duration:${K.rnd(15, 24)}s,${K.rnd(0.5, 0.9)}s`; }

  K.whinny = () => { [0, 0.09, 0.18, 0.27, 0.36].forEach((d, i) => tone(880 - i * 95 + (i % 2) * 40, 0.1, 'triangle', 0.04, d)); };
  const clop = () => tone(150 + Math.random() * 50, 0.04, 'triangle', 0.035);

  const V = K.view('gk_kucyk', 'gk_bg_stajnia');
  const PX = 428, PY = 716, PHH = 440;

  function start(first) {
    const me = V.begin(); let mode = '', lock = false, loop = 0;
    const pony = V.img('gk_kucyk', PX, PY, PHH, 'gk-pony'); pony.style.zIndex = 10;
    const pw = pony.w, px0 = PX - pw / 2, py0 = PY - PHH;
    const at = (fx, fy) => [px0 + fx * pw, py0 + fy * PHH];
    const layer = $('div', 'gk-pzl', V.st), tray = $('div', 'gk-tray', V.st), ride = $('div', 'gk-ride', V.st);
    const bs = {};
    const modes = {};
    const set = (m) => {
      mode = m; loop++; lock = false; layer.innerHTML = ''; tray.innerHTML = ''; ride.innerHTML = ''; ride.style.display = 'none'; pony.style.display = ''; pony.classList.remove('shine');
      for (const k in bs) bs[k].classList.toggle('sel', k === m); if (V.bar) V.bar.classList.toggle('gk-barS', m === 'ride'); modes[m]();
    };
    bs.groom = V.btn('🧽', () => set('groom')); bs.parts = V.btn('🔎', () => set('parts')); bs.ride = V.btn('🏇', () => set('ride'));

    /* ===== 1. Pflegen ===== */
    const TOOLS = ['gk_zgrzeblo', 'gk_szczotka', 'gk_kopystka', 'gk_grzebien'];
    const SPOTS = [Z.mud, Z.dust, Z.kopyto, Z.grzywa.concat(Z.ogon)];
    modes.groom = () => {
      const my = loop, ok = () => V.live(me) && loop === my; let step = 0, wrong = 0, left = 0;
      const cards = [];
      K.shuffle([0, 1, 2, 3]).forEach((i) => {
        const el = $('div', 'gk-card gk-tool', tray); el.dataset.novo = 1; el.innerHTML = `<img src="img/${TOOLS[i]}.webp" alt="" draggable="false"><small data-novo="1">${T.tn[i]}</small>`;
        K.tap(el, () => pick(i, el)); cards[i] = el;
      });
      const ask = () => { if (!ok()) return; lock = false; wrong = 0; V.tell(P.n >= 2 ? T.which : T.ask[step]); };
      function pick(i, el) {
        if (lock || !ok() || left > 0 || el.classList.contains('used')) return;
        if (i !== step) { wrong++; K.nope(); K.wig(el, 'no', 450); V.tell(T.wrongTool); if (wrong >= 2) K.wig(cards[step], 'hint', 1300); return; }
        K.good(); cards.forEach((c, k) => c.classList.toggle('sel', k === i)); V.tell(T.doo[step]); spots();
      }
      function spots() {
        layer.innerHTML = ''; const L = SPOTS[step]; left = L.length;
        L.forEach(([fx, fy]) => {
          const [x, y] = at(fx, fy), s = $('div', 'gk-spot s' + step, layer); s.style.left = x - 38 + 'px'; s.style.top = y - 38 + 'px';
          K.tap(s, () => {
            if (s.classList.contains('gone') || !ok()) return; s.classList.add('gone'); left--;
            const t = $('img', 'gk-i gk-use', V.st); t.src = 'img/' + TOOLS[step] + '.webp'; t.alt = ''; t.style.left = x - 50 + 'px'; t.style.top = y - 60 + 'px'; setTimeout(() => t.remove(), 620);
            tone(step === 2 ? 700 : 300 + Math.random() * 80, 0.07, 'triangle', 0.05); tone(step === 2 ? 560 : 360, 0.07, 'triangle', 0.04, 0.16); V.fx('✨', x, y - 40, 1);
            if (!left) V.later(me, 800, next);
          });
        });
      }
      function next() {
        if (!ok()) return; cards[step].classList.remove('sel'); cards[step].classList.add('used'); step++;
        if (step < 4) { ask(); return; }
        lock = true; tray.innerHTML = ''; pony.classList.add('shine'); K.wig(pony, 'happy', 1100); K.whinny(); V.fx('💗', PX + pw * 0.2, py0 - 10, 4);
        P.n++; K.keep(); if (K.star('kucyk', 2, T.clean)) V.tell(''); else V.tell(T.clean);
      }
      ask();
    };

    /* ===== 2. Körperteile ===== */
    modes.parts = () => {
      const my = loop, ok = () => V.live(me) && loop === my; let qi = 0, miss = 0;
      const order = K.shuffle([0, 1, 2, 3, 4, 5, 6]).slice(0, 5), zs = PKEY.map(() => []);
      PKEY.forEach((k, p) => Z[k].forEach(([fx, fy, r]) => {
        const [x, y] = at(fx, fy), R = Math.max(40, r * pw), z = $('div', 'gk-pzn', layer); z.style.cssText = `left:${x - R}px;top:${y - R}px;width:${R * 2}px;height:${R * 2}px`;
        zs[p].push(z); K.tap(z, () => hit(p, x, y));
      }));
      const ask = () => { if (!ok()) return; miss = 0; lock = false; zs.forEach((a) => a.forEach((z) => z.classList.remove('show', 'ok'))); V.tell(T.parts[order[qi]][0]); };
      function hit(p, x, y) {
        if (lock || !ok()) return; const want = order[qi];
        if (p !== want) {
          miss++; lock = true; K.nope(); V.tell(T.notHere); if (miss >= 2) zs[want].forEach((z) => z.classList.add('show'));
          V.later(me, 2400, () => { if (!ok()) return; lock = false; V.tell(T.parts[want][0]); }); return;
        }
        lock = true; K.good(); zs[want].forEach((z) => { z.classList.remove('show'); z.classList.add('ok'); }); V.fx('✨', x, y - 30, 3); V.tell(T.parts[want][1]);
        V.later(me, 4300, () => {
          if (!ok()) return; qi++; if (qi < order.length) { ask(); return; }
          zs.forEach((a) => a.forEach((z) => z.classList.remove('show', 'ok'))); V.tell(T.partsDone); if (K.note) K.note('czesci'); if (typeof doneCalm === 'function') doneCalm(V.st); K.wig(pony, 'happy', 1100);
        });
      }
      ask();
    };

    /* ===== 3. Springreiten =====
       Das Pony ist eine Gelenk-Puppe (pony_lauf.js): Schritt, Trab, Galopp und Sprung sind echte Bewegungen.
       Das Hindernis steht quer zum Weg: ein Ständer vorne (vor dem Pony), einer hinten, dazwischen die Stangen in die Tiefe.
       Tippen: Der goldene Streifen im Sand zeigt, wann. Das Pony springt danach immer so ab, dass die höchste Stelle genau über den Stangen liegt.
       Wer nicht tippt, dessen Pony hüpft zu flach, und die obere Stange fällt. */
    modes.ride = () => {
      const my = loop, ok = () => V.live(me) && loop === my;
      pony.style.display = 'none'; ride.style.display = 'block';
      const strip = $('div', 'gk-strip', ride);
      for (let i = 0; i < 3; i++) { const t = $('div', 'gk-tile' + (i % 2 ? ' flip' : ''), strip); t.style.left = i * 1100 + 'px'; t.style.backgroundImage = `url(img/gk_bg_parkur${WIN ? '_w' : '_s'}.jpg)`; }
      const RX = 280, GY = 682, PK = 0.349;
      const sh = $('div', 'gk-rsh', ride); sh.style.cssText = `left:${RX - 125}px;top:${GY - 15}px;width:250px`;
      const A = window.PonyLauf ? PonyLauf.get(PK) : null; let rider = null, wartet = 0;
      if (A) { A.cv.style.left = RX - A.FX + 'px'; A.cv.style.top = GY - A.FY + 'px'; ride.appendChild(A.cv); Object.assign(A.st, { ph: 0.1, k: 0, amp: 0, windy: 0 }); }
      const altesBild = () => { const m = MAN.gk_jazda, rw = 350 * m.w / m.h; rider = $('img', 'gk-i gk-rider', ride); rider.src = 'img/gk_jazda.webp'; rider.alt = ''; rider.style.cssText = `left:${RX - rw / 2}px;top:${GY - 350}px;width:${rw}px;height:350px`; };   /* Notlösung ohne WebGL: das alte, starre Bild */
      if (!A) altesBild();
      const score = $('div', 'gk-rscore', ride); score.dataset.novo = 1;
      const hand = $('div', 'gk-rhand', ride); hand.dataset.novo = 1; hand.textContent = '👆';
      const N = 8, OS = 0.28, OCX = 505, OCY = 800;            /* Hindernis-Bild: Grösse, Mitte und Boden auf der Spur des Ponys */
      const LANG = 500, HOCH = 150, FRUEH = 760, AN = 620, SPAET = 205;   /* Sprungweite und -höhe; Abstand zum Hindernis: ab wann ein Tipp zählt, Streifen an, letzter Moment */
      let dist = 0, v = 0, vt = 0, J = null, armed = 0, clean = 0, faults = 0, made = 0, t0 = performance.now(), last = t0, ended = false, js = 0, showHand = 2;
      const obs = [], puffs = [];
      const draw = () => { score.textContent = '🏅 ' + clean + ' / ' + N; };
      draw();
      const part = (n, b, p, z) => { const e = $('img', 'gk-i', p); e.src = 'img/' + n + '.webp'; e.alt = ''; e.draggable = false; e.style.cssText = `left:${(b[0] - OCX) * OS}px;top:${(b[1] - OCY) * OS}px;width:${(b[2] - b[0]) * OS}px;height:${(b[3] - b[1]) * OS}px;z-index:${z}`; return e; };
      const spawn = () => {
        if (!ok()) return; const o = { x: dist + 1024 + 110 - RX, done: false };          /* x = Weg, bei dem das Pony genau über den Stangen ist */
        o.zone = $('div', 'gk-rzone', ride); o.zone.style.cssText = `left:${RX + 85 - AN}px;top:${GY - 24}px;width:${AN - SPAET}px`; o.zone.innerHTML = '<i></i><i></i><i></i>';
        o.back = $('div', 'gk-obs', ride); o.back.style.cssText = `left:${RX}px;top:${GY}px;z-index:6`; $('div', 'gk-osh', o.back);
        part('gk_hind_h', [401, 99, 791, 714], o.back, 1); o.pole = part('gk_stange', [400, 328, 648, 518], o.back, 2); o.pole.classList.add('gk-pole');
        o.front = $('div', 'gk-obs', ride); o.front.style.cssText = `left:${RX}px;top:${GY}px;z-index:9`; part('gk_hind_v', [187, 258, 444, 987], o.front, 1);
        obs.push(o); made++; place(o);
      };
      const place = (o) => { const t = `translateX(${(o.x - dist).toFixed(1)}px)`; o.back.style.transform = o.front.style.transform = o.zone.style.transform = t; };
      ['gk_hind_v', 'gk_hind_h', 'gk_stange'].forEach((n) => { new Image().src = 'img/' + n + '.webp'; });
      /* Ablauf: [Sekunde, Aktion] */
      const plan = [[0.6, () => V.tell(T.helmet)], [3.8, () => { V.tell(T.gait[0]); vt = 130; }], [7.4, () => V.tell(T.tapHint)],
        [11.6, () => { V.tell(T.gait[1]); vt = 290; }], [12.6, spawn], [16.0, spawn], [19.4, spawn],
        [23.0, () => { V.tell(T.gait[2]); vt = 450; }], [24.6, spawn], [27.3, spawn], [30.0, spawn], [32.7, spawn], [35.4, spawn]];
      plan.forEach(([s, fn]) => V.later(me, s * 1000, () => { if (ok()) fn(); }));
      const next = () => obs.find((o) => !o.done && !o.taken);
      const tapJump = (e) => {
        if (e) e.stopPropagation(); if (!ok() || ended || armed || v < 60) return;
        const o = next(), g = o ? o.x - dist : 1e9;
        if (g <= FRUEH) {                                       /* Tipp zählt: das Pony macht sich bereit und springt an der richtigen Stelle ab */
          o.taken = true; o.zone.classList.add('ok'); K.boing(300, 420, 0.12);
          if (g < 470 && g > 290) { tone(1319, 0.3, 'sine', 0.045); V.fx('💛', RX + 90, GY - 330, 3); }        /* genau richtig */
          armed = o;
        } else if (!J) { J = { xc: dist + 1.6 * 105, half: 105, H: 42, hop: 1 }; js = 0; K.boing(260, 380, 0.14); }                       /* weit weg vom Hindernis: ein kleiner Freudenhüpfer */
      };
      ride.addEventListener('pointerdown', tapJump);
      const puff = (x, big) => { let e = puffs.find((q) => !q.on); if (!e) { if (puffs.length > 9) return; e = { el: $('div', 'gk-puff' + (WIN ? ' w' : ''), ride) }; puffs.push(e); } e.on = true; e.el.style.left = x - 17 + 'px'; e.el.style.top = GY - 16 + 'px'; e.el.style.setProperty('--v', -v * 0.55 + 'px'); e.el.style.setProperty('--g', big ? 2.4 : 1.2); K.wig(e.el, 'go'); setTimeout(() => { e.on = false; }, 560); };
      const onHoof = (i) => { clop(); if (v > 200) puff(RX + (i % 2 ? 105 : -62) + (i > 1 ? 34 : 0), false); };
      function finish() {
        ended = true; vt = 0;
        V.later(me, 1500, () => {
          if (!ok()) return; const good = faults <= 1;
          if (good) { const r = $('img', 'gk-i gk-roz', ride); r.src = 'img/gk_rozeta.webp'; r.alt = ''; K.good(); K.whinny(); if (K.star('parkur', 2, T.rGood)) V.tell(''); else V.tell(T.rGood); }
          else { K.whinny(); V.tell(T.rOk); }
        });
      }
      const frame = () => {
        if (!ok()) return; const now = performance.now(), dt = Math.min(0.05, (now - last) / 1000); last = now;
        const near = J && !J.hop || armed, want = near && !ended ? Math.max(vt, 430) : vt;
        v += (want - v) * Math.min(1, dt * (near ? 4.5 : ended ? 2.2 : 1.8)); if (ended && v < 3) v = 0;
        dist += v * dt; strip.style.transform = `translateX(${-(dist % 2200)}px)`;
        /* Absprung */
        const o = armed || next(), g = o ? o.x - dist : 1e9;
        if (armed && g <= LANG * 0.8 && (!J || J.hop)) { const half = Math.max(195, Math.min(LANG / 2, g - 12)); J = { xc: o.x, half, H: HOCH, o }; js = 0; armed = 0; K.boing(300, 540, 0.24); }
        else if (!armed && o && g <= SPAET && (!J || J.hop)) { J = { xc: o.x, half: 195, H: 74, o, low: 1 }; js = 0; o.taken = true; o.zone.classList.add('off'); }
        let w = 0, h = 0;
        if (J) {
          w = (dist - J.xc) / J.half; js = Math.min(1, js + dt * 9); h = Math.abs(w) < 1 ? J.H * (1 - w * w) : 0;
          if (J.o && J.low && !J.o.down && w > -0.42) { J.o.down = true; J.o.pole.classList.add('down'); tone(196, 0.12, 'triangle', 0.09); tone(330, 0.07, 'square', 0.02, 0.02); tone(150, 0.12, 'triangle', 0.07, 0.42); tone(165, 0.08, 'triangle', 0.05, 0.58); }
          if (J.o && !J.o.done && w > 0.1) { J.o.done = true; if (J.low) { faults++; showHand = Math.max(showHand, 1); } else { clean++; showHand--; draw(); tone(988, 0.25, 'sine', 0.05); tone(1319, 0.3, 'sine', 0.035, 0.1); V.fx('✨', RX + 60, GY - 420, 2); } }
          if (!J.land && w >= 1) { J.land = true; clop(); setTimeout(clop, 90); if (!J.hop) { puff(RX + 90, true); puff(RX + 120, true); } }
          if (w >= 1.6) J = null;
        }
        if (A) { const gait = ended ? (v > 330 ? 2 : v > 190 ? 1 : 0) : vt > 400 ? 2 : vt > 200 ? 1 : 0; A.step(dt, v, gait, J ? { w, h, s: js * (J.hop ? 0.55 : 1) } : null, onHoof); }
        if (A) { wartet = A.ready ? 0 : wartet + dt; if (wartet > 2 && !rider) altesBild(); if (rider) { rider.style.display = A.ready ? 'none' : ''; } }
        if (rider) rider.style.transform = `translateY(${-h}px)`;
        sh.style.opacity = Math.max(0.16, 0.5 - h / 420); sh.style.scale = String(1 - h / 520);
        const z = next(), zg = z ? z.x - dist : 1e9, on = zg <= AN && zg > SPAET; if (z) z.zone.classList.toggle('on', on); hand.classList.toggle('on', on && showHand > 0 && !ended);
        for (const q of obs) { if (q.gone) continue; place(q); if (q.x - dist < -RX - 260) { q.gone = true; q.back.remove(); q.front.remove(); q.zone.remove(); } }
        if (!ended && made >= N && obs.every((q) => q.done) && !J) finish();
        requestAnimationFrame(frame);
      };
      frame();
    };

    if (first) V.later(me, 300, () => set(first));
    else { V.tell(T.hello); K.whinny(); V.later(me, 3600, () => { if (!mode) set('groom'); }); }
  }
  const open = (x, dx, first) => walkTo(x + dx, 700, () => { if (!K.free() || G.f !== 0) return; G.face = 1; V.open(x, () => start(first)); });
  ACT.gkkucyk = (x) => open(x, x < PXW - 300 ? 60 : -170, null);
  ACT.gkparkur = (x) => open(x, -190, 'ride');

  K.css(`
.gk-wpony{transform-origin:50% 100%;animation:gkwpony 5s ease-in-out infinite}
@keyframes gkwpony{0%,100%{transform:none}50%{transform:scale(1.012,.985)}}
.gk-fly2{position:absolute;z-index:640;font-size:30px;pointer-events:none;animation:gkfly2 18s linear infinite,gkflap .7s ease-in-out infinite}
@keyframes gkfly2{0%{translate:-260px 0}25%{translate:-60px -70px}50%{translate:200px 10px}75%{translate:60px 70px}100%{translate:-260px 0}}
@keyframes gkflap{50%{scale:.55 1}}
.gk-pony{filter:drop-shadow(0 10px 8px rgba(80,50,0,.28));transform-origin:50% 100%}
.gk-pony.shine{filter:drop-shadow(0 10px 8px rgba(80,50,0,.28)) brightness(1.08) saturate(1.12)}
.gk-pony.happy{animation:gkphappy 1.1s ease-in-out 1}
@keyframes gkphappy{0%,100%{rotate:0deg;translate:0 0}25%{rotate:-3deg;translate:0 -16px}50%{rotate:2deg;translate:0 0}75%{rotate:-2deg;translate:0 -8px}}
.gk-pzl{position:absolute;inset:0;z-index:14;pointer-events:none}
.gk-bar.gk-barS{scale:.72;transform-origin:100% 100%;opacity:.85}
.gk-pzl>*{pointer-events:auto}
.gk-spot{position:absolute;width:76px;height:76px;border-radius:50%;cursor:pointer;animation:gkspot 1.1s ease-in-out infinite;transition:opacity .4s,scale .4s}
.gk-spot.gone{opacity:0;scale:.3;pointer-events:none}
.gk-spot.s0{background:radial-gradient(circle at 45% 40%,#8a5a2b 0 34%,#6e431c 35% 52%,transparent 56%);border-radius:46% 54% 50% 50%/52% 44% 56% 48%;box-shadow:0 0 0 4px rgba(255,214,80,.9),0 0 16px 6px rgba(255,214,80,.6)}
.gk-spot.s1{background:radial-gradient(circle at 40% 40%,rgba(214,200,176,.95) 0 30%,rgba(190,176,150,.7) 31% 50%,transparent 56%);box-shadow:0 0 0 4px rgba(255,214,80,.9),0 0 16px 6px rgba(255,214,80,.6)}
.gk-spot.s2{background:radial-gradient(circle at 50% 50%,#6b5a4a 0 16%,transparent 18%),radial-gradient(circle at 30% 62%,#8b7355 0 10%,transparent 12%);box-shadow:0 0 0 4px rgba(255,214,80,.9),0 0 16px 6px rgba(255,214,80,.6)}
.gk-spot.s3{background:radial-gradient(circle,rgba(255,255,255,.35) 0 50%,transparent 54%);box-shadow:0 0 0 4px rgba(255,127,181,.95),0 0 16px 6px rgba(255,127,181,.6)}
@keyframes gkspot{50%{transform:scale(1.1)}}
.gk-use{width:100px;height:auto;z-index:40;animation:gkuse .6s ease-in-out 1}
@keyframes gkuse{0%{translate:-26px 0;rotate:-14deg}33%{translate:26px 6px;rotate:10deg}66%{translate:-18px 10px;rotate:-8deg}100%{translate:14px 0;rotate:6deg;opacity:.2}}
.gk-tool img{display:block;width:104px;height:92px;object-fit:contain;margin:8px auto 2px;pointer-events:none}
.gk-tool.sel{border-color:#ff7fb5;box-shadow:0 0 0 4px #ffc2dc,0 6px 14px rgba(0,0,0,.25)}
.gk-tool.no{animation:gknono .45s ease-in-out 1}
.gk-tool.hint{animation:gkthint 1.3s ease-in-out 1}
@keyframes gkthint{0%,100%{transform:none}25%,75%{transform:translateY(12px) scale(1.08)}50%{transform:none}}
.gk-pzn{position:absolute;border-radius:50%;cursor:pointer}
.gk-pzn.show{box-shadow:0 0 0 5px rgba(255,214,80,.95),0 0 22px 8px rgba(255,214,80,.7);animation:gkspot 1.1s ease-in-out infinite}
.gk-pzn.ok{box-shadow:0 0 0 5px rgba(120,220,140,.95),0 0 22px 8px rgba(120,220,140,.7)}
.gk-ride{position:absolute;inset:0;z-index:6;overflow:hidden;display:none;cursor:pointer;touch-action:none}
.gk-strip{position:absolute;left:0;top:0;width:3456px;height:768px;will-change:transform}
.gk-tile{position:absolute;top:0;width:1100px;height:768px;background-size:1152px 768px;background-position:-27px 0}   /* Schnitt genau durch die Mitte eines Zaunpfostens: gespiegelt passt es ohne doppelten Pfosten */
.gk-tile.flip{transform:scaleX(-1)}
.gk-rider{z-index:8;transform-origin:50% 86%;will-change:transform;filter:drop-shadow(0 6px 5px rgba(60,40,0,.2))}
.gk-rsh{position:absolute;height:26px;border-radius:50%;background:rgba(60,40,10,.35);filter:blur(5px);z-index:5}
.gk-lauf{z-index:8;pointer-events:none}
.gk-obs{position:absolute;width:0;height:0;will-change:transform}
.gk-osh{position:absolute;left:-62px;top:-34px;width:150px;height:62px;border-radius:50%;background:rgba(70,45,10,.26);filter:blur(7px);rotate:-28deg}
.gk-pole{transform-origin:50% 50%}
.gk-pole.down{animation:gkpole .72s linear 1 both}
@keyframes gkpole{0%{transform:none;animation-timing-function:cubic-bezier(.5,0,.9,.6)}55%{transform:translate(20px,98px) rotate(9deg);animation-timing-function:ease-out}72%{transform:translate(28px,80px) rotate(5deg);animation-timing-function:ease-in}88%{transform:translate(34px,99px) rotate(7deg)}100%{transform:translate(36px,99px) rotate(6deg)}}
.gk-rzone{position:absolute;height:50px;z-index:4;display:flex;justify-content:space-evenly;align-items:center;border-radius:26px;transform-origin:0 0;background:linear-gradient(90deg,rgba(255,205,60,0),rgba(255,200,50,.62) 22%,rgba(255,190,40,.75) 100%);box-shadow:inset 0 0 0 3px rgba(255,246,200,.75);opacity:.8;transition:opacity .25s,background-color .25s;will-change:transform}
.gk-rzone i{width:24px;height:24px;border:solid #fffbe6;border-width:7px 7px 0 0;rotate:45deg;scale:.75 1;opacity:.85}
.gk-rzone.on{opacity:1;box-shadow:inset 0 0 0 4px #fff,0 0 26px 10px rgba(255,214,80,.85)}
.gk-rzone.on i{animation:gkchev .5s ease-in-out infinite}
.gk-rzone.on i:nth-child(2){animation-delay:.12s}
.gk-rzone.on i:nth-child(3){animation-delay:.24s}
@keyframes gkchev{50%{translate:8px 0;opacity:1}}
.gk-rzone.ok{opacity:1;background:linear-gradient(90deg,rgba(130,225,150,0),rgba(120,220,140,.8) 22%,rgba(95,205,120,.9));box-shadow:inset 0 0 0 4px #fff,0 0 22px 8px rgba(130,230,150,.8)}
.gk-rzone.off{opacity:.25}
.gk-rhand{position:absolute;left:560px;top:300px;font-size:92px;z-index:21;opacity:0;transition:opacity .15s;pointer-events:none}
.gk-rhand.on{opacity:1;animation:gkhand .55s ease-in-out infinite}
@keyframes gkhand{50%{transform:translateY(-20px) scale(1.12)}}
.gk-puff{position:absolute;width:34px;height:20px;border-radius:50%;opacity:0;z-index:9;pointer-events:none;background:radial-gradient(closest-side,rgba(222,182,116,.85),rgba(222,182,116,0))}
.gk-puff.w{background:radial-gradient(closest-side,rgba(255,255,255,.95),rgba(255,255,255,0))}
.gk-puff.go{animation:gkpuff .55s ease-out 1}
@keyframes gkpuff{0%{opacity:.9;transform:scale(.5)}100%{opacity:0;transform:translate(var(--v),-14px) scale(var(--g))}}
.gk-rscore{position:absolute;left:150px;top:92px;font-size:30px;font-weight:800;color:#7a1e55;background:#fff8e2;border:3px solid #e9b949;border-radius:18px;padding:2px 14px;z-index:20;pointer-events:none}
.gk-roz{left:600px;top:190px;width:200px;height:auto;z-index:22;animation:gkroz .9s cubic-bezier(.2,1.6,.4,1) 1 both;filter:drop-shadow(0 8px 10px rgba(0,0,0,.3))}
@keyframes gkroz{from{scale:.1;rotate:-40deg;opacity:0}}
`);
})();
