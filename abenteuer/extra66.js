'use strict';
/* Ententeich im grossen Garten (extra65.js stellt den Teich auf).
   Nahansicht mit drei Spielen, unten rechts umschaltbar:
     🌾 Füttern: Wasser antippen = Körner werfen, die Enten schwimmen hin. Nach fünf Mal sind sie satt (Alltags-Arbeit: Stern, höchstens 2 pro Tag).
        Dabei lernt sie: Enten bekommen Körner und Haferflocken, kein Brot.
     🙈 Verstecken (Rechnen bis 20, Daniel 30.12.2026: 5 Enten waren viel zu leicht): Mama Ente hat 10 bis 20 Küken, viele tauchen ab. Der Rest rückt zusammen, damit man die Lücken nicht zählen kann. Wie viele fehlen?
     🐸 Frosch (Merkspiel, nur im Sommer): der Frosch springt über die Seerosenblätter, sie tippt die Blätter in derselben Reihenfolge.
   Im Winter ist der Teich gefroren: die Enten rutschen über das Eis, der Frosch schläft.
   Stand: K.S.staw = { lv (Stufe Verstecken), fr (längste Frosch-Reihe) }. */
(function () {
  const K = window.__gk; if (!K || !K.pond) return;
  const WIN = K.WIN, S = K.S, P = S.staw = S.staw || { lv: 0, fr: 0 };
  const T = {
    feed: WIN ? 'Tippe auf das Eis und wirf den Enten Körner zu.' : 'Tippe auf das Wasser und wirf den Enten Körner zu.',
    fact: 'Enten mögen Körner und Haferflocken. Brot schadet ihnen.',
    full: 'Die Enten sind satt.',
    h1: 'Mama Ente hat so viele Küken:',
    h2: 'Ein paar Küken haben sich versteckt. Wie viele fehlen?',
    h3: 'Ja! Alle Küken sind wieder da.',
    h4: 'Zähl noch einmal die Küken, die du siehst.',
    h5: 'Du rechnest super!',
    f1: 'Schau genau, wohin der Frosch springt.',
    f2: 'Jetzt du! Tippe die Blätter in der gleichen Reihenfolge an.',
    f3: 'Super! Jetzt wird es schwieriger.',
    f4: 'Oh, das war nicht das richtige Blatt. Schau noch einmal.',
    fw: 'Der Frosch schläft im Winter unten im Teich. Im Frühling kommt er wieder.',
  };
  K.T = K.T || {}; K.T.staw = T;

  /* ----- Enten auf dem Teich im Garten ----- */
  { const add = (n, l, t, h, d, dx) => { const m = MAN[n], e = $('img', 'gk-swim', K.pond); e.src = 'img/' + n + '.webp'; e.style.cssText = `left:${l}%;top:${t}%;height:${h}px;width:${h * m.w / m.h}px;animation-delay:${d}s;--dx:${dx}px`; return e; };
    add('gk_kaczka', 30, 34, 62, 0, 150); add('gk_kaczatko', 22, 52, 30, -1.2, 150); add('gk_kaczatko', 15, 44, 30, -2.1, 150); add('gk_kaczatko', 50, 62, 30, -6, -120);
    if (!WIN) { const f = $('img', 'gk-wfrog', K.pond), m = MAN.gk_zaba; f.src = 'img/gk_zaba.webp'; f.style.cssText = `left:77%;top:60%;height:34px;width:${34 * m.w / m.h}px`; }
  }

  const V = K.view('gk_staw', 'gk_bg_staw_' + (WIN ? 'w' : 's'));
  const CX = 512, CY = 392, RX = 385, RY = 205;                          /* freie Wasserfläche in der Nahansicht */
  const inW = (x, y) => { let dx = x - CX, dy = y - CY; const k = Math.hypot(dx / RX, dy / RY); if (k > 1) { dx /= k; dy /= k; } return [CX + dx, CY + dy]; };
  const rndW = () => { const a = Math.random() * 6.283, r = Math.sqrt(Math.random()) * 0.92; return [CX + Math.cos(a) * RX * r, CY + Math.sin(a) * RY * r]; };
  const PADS = [[205, 300], [395, 495], [540, 285], [735, 480], [845, 300]];

  function start() {
    const me = V.begin(); let mode = '', ducks = [], grains = [], fed = 0, told = false, lock = false;
    const zone = $('div', 'gk-zone', V.st);
    /* Seerosenblätter und Frosch (Sommer) */
    const pads = WIN ? [] : PADS.map(([x, y], i) => { const p = V.img('gk_lisc', x, y + 30, 62, 'tap gk-pad'); p.style.zIndex = 5; K.tap(p, () => padTap(i)); return p; });
    const frog = WIN ? null : V.img('gk_zaba', PADS[0][0] - 12, PADS[0][1] + 8, 84, 'gk-frog'); if (frog) frog.style.zIndex = 6;
    /* Enten */
    const mk = (n, h, sp1) => { const [x, y] = rndW(); const e = V.img(n, x, y, h, 'gk-duck'); const d = { e, x, y, tx: x, ty: y, sp: sp1, face: 1, ph: Math.random() * 6, hid: false, next: 0, kid: n !== 'gk_kaczka' }; ducks.push(d); return d; };
    const mama = mk('gk_kaczka', 150, 150); for (let i = 0; i < 4; i++) mk('gk_kaczatko', 76, 190);
    const kids = () => ducks.filter((d) => d.kid);
    const setKids = (n) => { while (kids().length < n) mk('gk_kaczatko', 76, 190); while (kids().length > n) { const d = kids().pop(); d.e.remove(); ducks.splice(ducks.indexOf(d), 1); } };
    let last = performance.now();
    (function tick(now) {
      if (!V.live(me)) return; const dt = Math.min(0.05, (now - last) / 1000); last = now;
      for (const d of ducks) {
        const dx = d.tx - d.x, dy = d.ty - d.y, dd = Math.hypot(dx, dy);
        if (dd > 4) { const st = Math.min(dd, d.sp * (d.rush ? 1.7 : 1) * dt); d.x += dx / dd * st; d.y += dy / dd * st; if (Math.abs(dx) > 6) d.face = dx > 0 ? 1 : -1; }
        else { d.rush = false; if (mode !== 'hide' && now > d.next) { d.next = now + K.rnd(2500, 7000); if (d.kid && Math.random() < 0.6) { d.tx = mama.x - mama.face * K.rnd(70, 190); d.ty = mama.y + K.rnd(-50, 60); [d.tx, d.ty] = inW(d.tx, d.ty); } else [d.tx, d.ty] = rndW(); } }
        d.ph += dt * 3; const bob = WIN ? 0 : Math.sin(d.ph) * 3;
        d.e.style.left = d.x - d.e.w / 2 + 'px'; d.e.style.top = d.y - d.e.h + bob + 'px'; d.e.style.zIndex = 10 + Math.round(d.y / 4);
        d.e.style.transform = `scaleX(${d.face})` + (d.hid ? ' scale(.2)' : ''); d.e.style.opacity = d.hid ? 0 : 1;
      }
      /* Körner: wer zuerst da ist, frisst */
      for (const g of grains.slice()) {
        const d = ducks.find((q) => !q.hid && Math.hypot(q.x - g.x, q.y - 26 - g.y) < 46);
        if (d) { grains.splice(grains.indexOf(g), 1); g.el.remove(); K.quack(d.kid); V.fx('💗', d.x, d.y - d.e.h - 30, 1); ate(); }
      }
      requestAnimationFrame(tick);
    })(last);

    /* ---------- Füttern ---------- */
    K.tap(zone, (e) => {
      if (mode !== 'feed' || lock) return; const p = V.pt(e), [x, y] = inW(p.x, p.y);
      if (grains.length >= 4) return;
      const g = { x, y, el: $('div', 'gk-grain', V.st) }; g.el.textContent = '🌾'; g.el.style.left = x - 18 + 'px'; g.el.style.top = y - 22 + 'px'; grains.push(g);
      WIN ? sfx('futter', { v: 0.5 }) : sfx('tropfen');
      ducks.forEach((d, i) => { if (d.hid) return; d.tx = x + (i ? K.rnd(-60, 60) : 0); d.ty = y + 26 + (i ? K.rnd(-24, 30) : 0); [d.tx, d.ty] = inW(d.tx, d.ty); d.rush = true; d.next = performance.now() + 2500; });
    });
    function ate() {
      fed++;
      if (fed === 2 && !told) { told = true; V.tell(T.fact); }
      if (fed === 5) { V.fx('💗', mama.x, mama.y - 190, 4); if (K.star('staw', 2, T.full)) V.tell(''); else V.tell(T.full); fed = -5; }
    }

    /* ---------- Verstecken: wie viele fehlen? ---------- */
    let hr = null;
    const numRow = $('div', 'gk-pad20', V.st); numRow.style.display = 'none';
    const line = (ks) => { const h = ks.length > 10 ? Math.ceil(ks.length / 2) : ks.length > 6 ? Math.ceil(ks.length / 2) : ks.length; ks.forEach((d, i) => { const row = i < h ? 0 : 1, c = row ? i - h : i, cnt = row ? ks.length - h : h; d.tx = 560 + (c - (cnt - 1) / 2) * 62; d.ty = 330 + row * 116; d.rush = true; }); };   /* zwei ordentliche Reihen zum Zählen */
    function hideRound() {
      if (!V.live(me) || mode !== 'hide') return; lock = true;
      const lv = Math.min(2, P.lv), n = lv === 0 ? 10 + Math.floor(Math.random() * 3) : lv === 1 ? 13 + Math.floor(Math.random() * 4) : 16 + Math.floor(Math.random() * 5);
      setKids(n); const ks = kids(); ks.forEach((d) => { d.hid = false; });
      mama.tx = 190; mama.ty = 400; line(ks);
      numRow.style.display = 'none'; V.tell(T.h1 + ' ' + n);
      const miss = 3 + Math.floor(Math.random() * (n - 6));
      hr = { n, miss, tries: 0 };
      V.later(me, 4200, () => {
        if (mode !== 'hide') return;
        const sh = K.shuffle(ks.slice()); sh.slice(0, miss).forEach((d, i) => setTimeout(() => { if (!V.live(me)) return; d.hid = true; sfx(WIN ? 'schneeball' : 'platsch', { v: 0.7 }); V.fx(WIN ? '❄️' : '💦', d.x, d.y - 70, 1); }, i * 160));
        V.later(me, miss * 160 + 450, () => { if (mode === 'hide') line(sh.slice(miss)); });
        V.later(me, miss * 160 + 1500, () => {
          if (mode !== 'hide') return; V.tell(T.h2); numRow.style.display = ''; const me2 = hr;
          RW.pad(numRow, { num: miss, help: [`? + ? = ${n}`, `${n - miss} + ? = ${n}`] }, () => { if (hr === me2) right(); }, () => { hr.tries++; V.tell(T.h4); });
          lock = false;
        });
      });
    }
    function right() {
      if (lock || !hr || mode !== 'hide') return;
      lock = true; K.good(); numRow.style.display = 'none'; kids().forEach((d, k) => { if (d.hid) setTimeout(() => { d.hid = false; K.quack(true); V.fx('✨', d.x, d.y - 90, 1); }, 200 + k * 60); });
      V.tell(T.h3); P.ok = (hr.tries ? 0 : (P.ok || 0) + 1); P.rounds = (P.rounds || 0) + 1;
      if (P.ok >= 3 && P.lv < 2) { P.lv++; P.ok = 0; } K.keep();
      const five = P.rounds % 5 === 0;
      V.later(me, 2600, () => { if (five) { V.tell(T.h5); if (typeof doneCalm === 'function') doneCalm(V.st); V.later(me, 2600, hideRound); } else hideRound(); });
    }

    /* ---------- Frosch-Merkspiel ---------- */
    let fq = null;
    const hop = (i, then) => { const [x, y] = PADS[i], x0 = frog.cx, y0 = frog.by, t0 = performance.now(); sfx('frosch');
      (function a(now) { if (!V.live(me)) return; const p = Math.min(1, (now - t0) / 330); V.put(frog, x0 + (x - 12 - x0) * p, y0 + (y + 8 - y0) * p - Math.sin(p * Math.PI) * 90); frog.style.transform = `scaleX(${x - 12 < x0 ? -1 : 1})`;
        if (p < 1) return requestAnimationFrame(a); V.put(frog, x - 12, y + 8); K.wig(pads[i], 'dip', 400); sfx('tropfen'); tone(380 + i * 70, 0.3, 'sine', 0.05); if (then) then(); })(t0); };
    function frogShow() {
      if (!V.live(me) || mode !== 'frog') return; lock = true; V.tell(T.f1); let k = 0;
      const step = () => { if (!V.live(me) || mode !== 'frog') return; if (k >= fq.seq.length) { V.later(me, 500, () => { if (mode !== 'frog') return; fq.at = 0; lock = false; V.tell(T.f2); }); return; } hop(fq.seq[k++], () => V.later(me, 480, step)); };
      V.later(me, 2300, step);
    }
    function frogNew(len) {
      const seq = []; let p = PADS.findIndex(([x]) => Math.abs(x - 12 - frog.cx) < 4); if (p < 0) p = 0;
      for (let i = 0; i < len; i++) { let q; do { q = Math.floor(Math.random() * PADS.length); } while (q === p); seq.push(q); p = q; }
      fq = { seq, at: 0, len }; frogShow();
    }
    function padTap(i) {
      if (mode !== 'frog' || lock || !fq) return;
      if (i !== fq.seq[fq.at]) { lock = true; K.nope(); K.wig(pads[i], 'no', 450); V.tell(T.f4); V.later(me, 2600, frogShow); return; }
      lock = true; hop(i, () => {
        fq.at++; if (fq.at < fq.seq.length) { lock = false; return; }
        K.good(); V.fx('✨', frog.cx, frog.by - 130, 3); if (fq.len > (P.fr || 0)) { P.fr = fq.len; K.keep(); }
        if (fq.len % 3 === 1 && typeof doneCalm === 'function') doneCalm(V.st);
        V.tell(T.f3); V.later(me, 2600, () => frogNew(Math.min(8, fq.len + 1)));
      });
    }

    /* ---------- Umschalten ---------- */
    const B = {};
    function setMode(m) {
      if (mode === m) return; mode = m; lock = false; Object.keys(B).forEach((k) => B[k].classList.toggle('sel', k === m));
      numRow.style.display = 'none'; grains.forEach((g) => g.el.remove()); grains = []; ducks.forEach((d) => { d.hid = false; });
      pads.concat(frog ? [frog] : []).forEach((e) => { e.style.opacity = m === 'hide' ? 0 : 1; e.style.pointerEvents = m === 'frog' && e !== frog ? 'auto' : 'none'; });   /* beim Zählen stören Blätter und Frosch */
      if (m === 'feed') { setKids(4); V.tell(T.feed); }
      if (m === 'hide') hideRound();
      if (m === 'frog') { setKids(2); ducks.forEach((d) => { d.tx = K.rnd(120, 300); d.ty = K.rnd(520, 580); }); frogNew(Math.max(3, Math.min(5, (P.fr || 4) - 1))); }
    }
    B.feed = V.btn('🌾', () => setMode('feed')); B.hide = V.btn('🙈', () => setMode('hide'));
    if (!WIN) B.frog = V.btn('🐸', () => setMode('frog'));
    else { const z = V.btn('🐸', () => { V.tell(T.fw); K.wig(z, 'no', 450); }, 'zz'); }
    setMode('feed');
  }
  ACT.gkstaw = K.opener(V, start, 0);

  K.css(`
.gk-swim{position:absolute;pointer-events:none;animation:gkswim 16s linear infinite}
@keyframes gkswim{0%{transform:translateX(0) scaleX(1)}47%{transform:translateX(var(--dx)) scaleX(1)}50%{transform:translateX(var(--dx)) scaleX(-1)}97%{transform:translateX(0) scaleX(-1)}100%{transform:translateX(0) scaleX(1)}}
.gk-wfrog{position:absolute;pointer-events:none;animation:gkfrog 5s ease-in-out infinite}
@keyframes gkfrog{0%,86%,100%{transform:translateY(0)}92%{transform:translateY(-9px)}}
.gk-zone{position:absolute;left:60px;top:120px;width:904px;height:520px;z-index:2;border-radius:50%;cursor:pointer}
.gk-duck{transition:opacity .45s;transform-origin:50% 90%;filter:drop-shadow(0 6px 5px rgba(0,60,90,.25))}
.gk-grain{position:absolute;font-size:34px;z-index:8;pointer-events:none;animation:gkdrop .35s ease-out 1}
@keyframes gkdrop{from{transform:translateY(-70px) scale(.5);opacity:0}to{transform:none;opacity:1}}
.gk-pad,.gk-frog{transition:opacity .4s}
.gk-pad{filter:drop-shadow(0 5px 4px rgba(0,60,90,.3))}
.gk-pad.dip{animation:gkdip .4s ease-out 1}
@keyframes gkdip{40%{transform:translateY(7px) scale(1.06,.92)}}
/* Zahlen-Feld beim Verstecken */
.gk-pad20{position:absolute;left:26px;width:576px;bottom:18px;height:140px;z-index:32;display:flex}.gk-pad20 .np{gap:12px}.gk-pad20 .np-box{flex-basis:112px;font-size:68px}.gk-pad20 .np-k{font-size:40px}
.gk-pad.no{animation:fvno .42s ease-in-out 1}
.gk-frog{filter:drop-shadow(0 5px 4px rgba(0,60,90,.3))}
.gk-btn.zz{filter:grayscale(.8);opacity:.75}
.gk-btn.no{animation:fvno .42s ease-in-out 1}
`);
})();
