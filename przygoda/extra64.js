'use strict';
/* Villa, Etage 34: Spass-Keller (extra61.js baut das Stockwerk).
   Kino (hinsetzen: Licht geht aus, Film läuft; Popcorn-Wagen), Bowling (wischen zum Werfen, 5 Runden),
   Greifautomat (Plüschtiere gewinnen, 8 zum Sammeln, sie sitzen danach im Regal), Flipper und Spielautomaten,
   Trampoline (hüpfen, noch einmal tippen = Salto), Schaumstoffgrube (hineinspringen). */
(function () {
  const V = window.__vl; if (!V || !floors[34] || !V.hot) return;
  const F = 34, FL = floors[F], P1 = PW, P3 = PW * 3, P4 = PW * 4, S = V.S;
  const boing = (f0, f1, d) => { if (!AC) return; if (sfx(f1 >= 480 ? 'hopp' : 'trampolin')) return; const t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + d); g.gain.setValueAtTime(0.09, t); g.gain.exponentialRampToValueAtTime(0.001, t + d + 0.05); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d + 0.06); };

  /* ===================== Kino ===================== */
  const dim = $('div', 'vl-dim', FL), scr = $('canvas', 'vl-scr', FL); scr.width = 312; scr.height = 138;
  const sg = scr.getContext('2d'); let film = -1, filmOn = false, popOn = !!S.pop;
  const pop = V.img(FL, 'vl_popcorn', 700, 596, 90); pop.style.zIndex = 596; pop.style.display = popOn ? '' : 'none';
  const seat = V.seat(F, 470, 420, 200, 175, 570, 590, 0.84, () => { if (!filmOn) { film = (film + 1) % 3; filmOn = true; dim.classList.add('on'); scr.classList.add('on'); [392, 523, 659, 784].forEach((f, i) => tone(f, 0.4, 'triangle', 0.05, i * 0.18)); } });
  V.seat(F, 270, 420, 190, 175, 370, 590, 0.84); V.seat(F, 690, 420, 180, 175, 782, 590, 0.84);
  V.hot(F, 262, 126, 624, 282, 'vlscreen', 574);
  ACT.vlscreen = (x) => { if (filmOn && G.sit === seat) { film = (film + 1) % 3; sfx('fernseher'); } else ACT.vlsit(570, seat); };
  V.hot(F, 955, 325, 180, 265, 'vlpop', 1040);
  ACT.vlpop = (x) => walkTo(x - 150, 700, () => {
    G.face = 1; sfx('popcorn'); for (let i = 0; i < 12; i++) setTimeout(() => { fx('🍿', x + Math.random() * 60 - 30, 380, F, 1); }, i * 110 + Math.random() * 80);
    setTimeout(() => { popOn = true; S.pop = 1; V.keep(); pop.style.display = ''; V.wig(pop, 'vl-pop', 450); }, 1400);
  });
  setInterval(() => { if (filmOn && G.sit !== seat) { filmOn = false; dim.classList.remove('on'); scr.classList.remove('on'); } if (filmOn && popOn && Math.random() < 0.25) fx('🍿', 600, 360, F, 1); }, 700);
  function draw(t) {
    const g = sg, W = 312, H = 138; g.clearRect(0, 0, W, H);
    if (film === 0) { /* Häschen auf der Wiese */
      const s = g.createLinearGradient(0, 0, 0, H); s.addColorStop(0, '#59c7ff'); s.addColorStop(1, '#ffe3f1'); g.fillStyle = s; g.fillRect(0, 0, W, H);
      g.fillStyle = '#ffd94a'; g.beginPath(); g.arc(270, 26, 16 + Math.sin(t * 3) * 2, 0, 7); g.fill();
      g.fillStyle = '#fff'; for (let i = 0; i < 3; i++) { const x = (t * 18 + i * 130) % 400 - 50; g.beginPath(); g.arc(x, 30 + i * 9, 12, 0, 7); g.arc(x + 16, 33 + i * 9, 15, 0, 7); g.arc(x + 33, 31 + i * 9, 11, 0, 7); g.fill(); }
      g.fillStyle = '#6fd36a'; g.beginPath(); g.ellipse(156, 150, 240, 50, 0, 0, 7); g.fill();
      for (let i = 0; i < 6; i++) { g.fillStyle = ['#ff7fb0', '#ffd94a', '#c79bff'][i % 3]; g.beginPath(); g.arc(20 + i * 55, 120 + (i % 2) * 6, 4, 0, 7); g.fill(); }
      const bx = (t * 50) % 380 - 40, by = 104 - Math.abs(Math.sin(t * 5)) * 40;
      g.fillStyle = '#fff'; g.beginPath(); g.ellipse(bx, by, 14, 11, 0, 0, 7); g.arc(bx + 12, by - 10, 8, 0, 7); g.ellipse(bx + 10, by - 24, 3, 10, 0.2, 0, 7); g.ellipse(bx + 16, by - 23, 3, 10, 0.5, 0, 7); g.fill();
      g.fillStyle = '#ff7fb0'; g.beginPath(); g.arc(bx + 18, by - 9, 2, 0, 7); g.fill();
    } else if (film === 1) { /* Unterwasser */
      const s = g.createLinearGradient(0, 0, 0, H); s.addColorStop(0, '#35c6e8'); s.addColorStop(1, '#14508f'); g.fillStyle = s; g.fillRect(0, 0, W, H);
      g.fillStyle = '#e8c98a'; g.beginPath(); g.ellipse(156, 150, 220, 30, 0, 0, 7); g.fill();
      for (let i = 0; i < 4; i++) { g.strokeStyle = '#3fbf6f'; g.lineWidth = 4; g.beginPath(); const x = 30 + i * 80; g.moveTo(x, 138); g.quadraticCurveTo(x + Math.sin(t * 2 + i) * 12, 110, x + Math.sin(t * 2 + i) * 6, 86); g.stroke(); }
      for (let i = 0; i < 5; i++) { const x = ((t * (22 + i * 7)) + i * 80) % 380 - 40, y = 25 + i * 20 + Math.sin(t * 2 + i) * 7, c = ['#ff7fb0', '#ffd94a', '#ff9a4a', '#c79bff', '#7dffb0'][i];
        g.fillStyle = c; g.beginPath(); g.ellipse(x, y, 13, 8, 0, 0, 7); g.moveTo(x - 11, y); g.lineTo(x - 22, y - 8 - Math.sin(t * 8) * 2); g.lineTo(x - 22, y + 8 + Math.sin(t * 8) * 2); g.fill();
        g.fillStyle = '#fff'; g.beginPath(); g.arc(x + 7, y - 2, 2.4, 0, 7); g.fill(); g.fillStyle = '#123'; g.beginPath(); g.arc(x + 7.6, y - 2, 1.1, 0, 7); g.fill(); }
      g.strokeStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 8; i++) { const y = H - ((t * 28 + i * 35) % 170); g.beginPath(); g.arc(25 + i * 36 + Math.sin(t + i) * 4, y, 3, 0, 7); g.stroke(); }
    } else { /* Weltall */
      g.fillStyle = '#0b0b2a'; g.fillRect(0, 0, W, H);
      for (let i = 0; i < 40; i++) { const a = 0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i)); g.fillStyle = `rgba(255,255,255,${a})`; g.fillRect((i * 73) % W, (i * 37) % H, 1.6, 1.6); }
      g.fillStyle = '#ffb04a'; g.beginPath(); g.arc(60, 40, 18, 0, 7); g.fill(); g.strokeStyle = '#ffe0a0'; g.lineWidth = 3; g.beginPath(); g.ellipse(60, 40, 30, 8, -0.3, 0, 7); g.stroke();
      g.fillStyle = '#6fb8ff'; g.beginPath(); g.arc(250, 100, 24, 0, 7); g.fill(); g.fillStyle = '#6fd36a'; g.beginPath(); g.arc(244, 94, 9, 0, 7); g.arc(258, 108, 7, 0, 7); g.fill();
      const rx = (t * 45) % 400 - 50, ry = 80 - Math.sin(t * 1.5) * 25;
      g.save(); g.translate(rx, ry); g.rotate(-0.25);
      g.fillStyle = '#ff9a4a'; g.beginPath(); g.moveTo(-24, -5); g.lineTo(-38 - Math.random() * 10, 0); g.lineTo(-24, 5); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.ellipse(0, 0, 24, 9, 0, 0, 7); g.fill(); g.fillStyle = '#ff4f9a'; g.beginPath(); g.moveTo(24, 0); g.lineTo(14, -8); g.lineTo(14, 8); g.fill();
      g.fillStyle = '#4fc3ff'; g.beginPath(); g.arc(6, 0, 4, 0, 7); g.fill(); g.restore();
    }
  }
  const tick = (now) => { if (filmOn && G.f === F) draw(now / 1000); requestAnimationFrame(tick); }; requestAnimationFrame(tick);

  /* ===================== Bowling ===================== */
  V.hot(F, P1 + 10, 260, 370, 330, 'vlbowl', P1 + 200); V.hot(F, P1 + 610, 150, 390, 330, 'vlbowl', P1 + 800);
  const bv = V.view('vlbv', '<div class="vl-lane"></div><div class="vl-pins"></div><div class="vl-msg"></div><div class="vl-bscore"></div>');
  const pinsEl = bv.querySelector('.vl-pins'), bMsg = bv.querySelector('.vl-msg'), bSc = bv.querySelector('.vl-bscore');
  const LY0 = 730, LY1 = 190, hw = (v) => 250 * (1 - 0.72 * v), ys = (v) => LY0 - (LY0 - LY1) * (1 - Math.pow(1 - v, 1.35)), sc = (v) => 1 - 0.72 * v;
  const PINS = []; [[0.86, [0]], [0.9, [-0.2, 0.2]], [0.94, [-0.4, 0, 0.4]], [0.98, [-0.6, -0.2, 0.2, 0.6]]].forEach(([v, us]) => us.forEach((u) => PINS.push({ u, v })));
  let B = null;
  function bSetup(newPins) {
    if (newPins) { pinsEl.innerHTML = ''; PINS.forEach((p) => { p.down = false; p.e = V.img(pinsEl, 'vl_pin', 512 + p.u * hw(p.v), ys(p.v), 120 * sc(p.v)); p.e.style.zIndex = Math.round(1000 - p.v * 500); }); }
    if (B && B.ball) B.ball.remove();
    const ball = V.img(pinsEl, 'vl_ball', 512, LY0 - 10, 110, 'vl-bball'); ball.style.zIndex = 2000; ball.style.pointerEvents = 'auto'; B.ball = ball; B.busy = false;
    let st = null;
    ball.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (B.busy) return; st = { x: e.clientX, y: e.clientY, t: Date.now() }; try { ball.setPointerCapture(e.pointerId); } catch (_) {} });
    ball.addEventListener('pointerup', (e) => { if (!st || B.busy) return; const r = stage.getBoundingClientRect(), k = 1024 / r.width, dx = (e.clientX - st.x) * k, dy = (st.y - e.clientY) * k; st = null; if (dy < 40) { bMsg.textContent = 'Przesuń kulę palcem do góry!'; return; } roll(Math.max(-0.9, Math.min(0.9, dx / dy * 1.1))); });
  }
  function roll(slope) {
    B.busy = true; const ball = B.ball, t0 = performance.now(), dur = 1500; sfx('bowl_roll');
    const step = (now) => {
      const p = Math.min(1, (now - t0) / dur), v = p * 1.02, u = slope * v + Math.sin(v * 3) * 0.02;
      const s = sc(Math.min(1, v)); ball.style.transform = `translate(${u * hw(Math.min(1, v))}px,${ys(Math.min(1, v)) - (LY0 - 10)}px) scale(${s}) rotate(${p * 720}deg)`; ball.style.zIndex = Math.round(1000 - v * 500 + 3);
      PINS.forEach((q) => { if (!q.down && v >= q.v - 0.02 && Math.abs(u - q.u) < 0.21) knock(q, u); });
      if (p < 1 && Math.abs(u) < 1.15) requestAnimationFrame(step); else setTimeout(after, 700);
    };
    requestAnimationFrame(step);
  }
  function knock(q, u) {
    q.down = true; const dir = q.u >= u ? 1 : -1; q.e.style.transition = 'transform .5s ease-out, opacity .5s .4s'; q.e.style.transform = `translate(${dir * 30}px,-10px) rotate(${dir * 80}deg)`; q.e.style.opacity = 0.15;
    if (performance.now() - (roll.t || 0) > 900) { roll.t = performance.now(); sfx(Math.random() < 0.4 ? 'bowl_strike' : 'bowl_pins'); }
    PINS.forEach((o) => { if (!o.down && o.v > q.v && Math.abs(o.u - q.u) < 0.25 && Math.random() < 0.65) setTimeout(() => { if (!o.down) knock(o, q.u); }, 90); });
  }
  function after() {
    const down = PINS.filter((p) => p.down).length, newDown = down - B.prev;
    B.prev = down; B.th++;
    if (down === 10 && B.th === 1) { bMsg.textContent = 'Strike! Wszystkie dziesięć!'; sfx('fanfare', { w: 0.3 }); B.pts += 10; return nextFrame(1800); }
    if (B.th === 1) { bMsg.textContent = newDown ? newDown + ' ' + plN(newDown, 'przewrócony', 'przewrócone', 'przewróconych') + '! Jeszcze raz.' : 'Pudło! Jeszcze raz.'; B.pts += newDown; bScore(); return bSetup(false); }
    B.pts += newDown; bMsg.textContent = down === 10 ? 'Wszystkie dziesięć przewrócone!' : down + ' z 10 przewróconych!'; if (down === 10) [659, 784, 1047].forEach((f, k) => V.chime(f, k * 0.12));
    nextFrame(1700);
  }
  function bScore() { bSc.textContent = `Runda ${Math.min(5, B.fr)} z 5   ·   ${B.pts} pkt`; }
  function nextFrame(ms) {
    bScore(); B.busy = true;
    setTimeout(() => {
      if (XO !== 'vlbowl') return;
      if (B.fr >= 5) { bMsg.textContent = `Świetna gra! ${B.pts} pkt`; if (B.pts > (S.bowl || 0)) { S.bowl = B.pts; V.keep(); } if (typeof doneCalm === 'function') doneCalm(bv); setTimeout(() => { if (XO === 'vlbowl') bStart(); }, 3500); return; }
      B.fr++; B.th = 0; B.prev = 0; bMsg.textContent = 'Przesuń kulę palcem do góry!'; bScore(); bSetup(true);
    }, ms);
  }
  function bStart() { B = { fr: 1, th: 0, prev: 0, pts: 0 }; bMsg.textContent = 'Przesuń kulę palcem do góry!'; bScore(); bSetup(true); }
  ACT.vlbowl = (x) => walkTo(x, 700, () => { if (V.free()) xOpen('vlbowl', bv, x, bStart); });

  /* ===================== Greifautomat und Preis-Regal ===================== */
  const PL = [['vl_p_hase', 'zajączka'], ['vl_p_einhorn', 'jednorożca'], ['vl_p_baer', 'misia'], ['vl_p_dino', 'dinozaura'], ['vl_p_katze', 'kotka'], ['vl_p_panda', 'pandę'], ['vl_p_krake', 'ośmiornicę'], ['vl_p_pinguin', 'pingwina']];
  if (!S.prize || typeof S.prize !== 'object') S.prize = {};
  const SLOT = [[925, 318], [1000, 318], [1075, 318], [925, 410], [1000, 410], [1075, 410], [960, 500], [1040, 500]];
  const shelf = PL.map(([n], i) => { const e = V.img(FL, n, P3 + SLOT[i][0], SLOT[i][1], 76); e.style.zIndex = 4; e.style.display = S.prize[n] ? '' : 'none'; return e; });
  V.hot(F, P3 + 880, 220, 250, 330, 'vlshelf', P3 + 1000);
  ACT.vlshelf = (x) => walkTo(x - 60, 700, () => { const n = PL.filter(([p]) => S.prize[p]).length; G.face = 1; lgToast(n ? (n === 8 ? 'Wszystkie osiem pluszaków! Super kolekcja!' : `${n} z 8 pluszaków. Zagraj na automacie z chwytakiem!`) : 'Półka jest jeszcze pusta. Zagraj na automacie z chwytakiem!', 3200); shelf.forEach((e) => { if (e.style.display !== 'none') V.wig(e, 'vl-pop', 450); }); });
  V.hot(F, P3 + 55, 120, 250, 480, 'vlclaw', P3 + 180);
  const cv = V.view('vlcv', '<div class="vl-cl-box"><div class="vl-cl-pile"></div><div class="vl-cl-claw"><i class="r"></i><b><u class="a1"></u><u class="a2"></u></b></div><div class="vl-cl-chute"></div></div><div class="vl-msg"></div><div class="vl-cl-got"></div>');
  const box = cv.querySelector('.vl-cl-box'), pile = cv.querySelector('.vl-cl-pile'), claw = cv.querySelector('.vl-cl-claw'), rope = claw.querySelector('.r'), cMsg = cv.querySelector('.vl-msg'), gotRow = cv.querySelector('.vl-cl-got');
  const BW = 600, BH = 470; let CL = null;
  const bL = $('div', 'vl-btn', cv), bR = $('div', 'vl-btn', cv), bGo = $('div', 'vl-btn vl-cl-go', cv);
  bL.style.cssText = 'left:250px;top:640px;width:130px;height:100px'; bL.textContent = '◀'; bR.style.cssText = 'left:400px;top:640px;width:130px;height:100px'; bR.textContent = '▶'; bGo.style.cssText = 'left:600px;top:630px;width:170px;height:120px'; bGo.textContent = '⬇';
  let mv = 0; const hold = (b, d) => { b.addEventListener('pointerdown', (e) => { e.stopPropagation(); mv = d; try { b.setPointerCapture(e.pointerId); } catch (_) {} }); ['pointerup', 'pointercancel'].forEach((ev) => b.addEventListener(ev, () => { mv = 0; })); };
  hold(bL, -1); hold(bR, 1);
  V.tap(bGo, () => { if (CL && !CL.busy) drop(); });
  function gotDraw() { gotRow.innerHTML = ''; PL.forEach(([n]) => { const e = V.img(gotRow, n, 0, 0, 56, 'vl-cl-g' + (S.prize[n] ? ' on' : '')); e.style.position = 'relative'; e.style.left = e.style.top = 'auto'; }); }
  function fill() {
    pile.innerHTML = ''; CL.toys = [];
    for (let i = 0; i < 9; i++) { const n = PL[(i + Math.floor(Math.random() * 8)) % 8][0], x = 140 + (i % 5) * 92 + Math.random() * 30 + (i > 4 ? 46 : 0), y = BH - 8 - (i > 4 ? 44 : 0) + Math.random() * 6, e = V.img(pile, n, x, y, 110); e.style.zIndex = Math.round(y); CL.toys.push({ n, x, y, e }); }
  }
  function cSet() { claw.style.transform = `translateX(${CL.x}px)`; rope.style.height = CL.d + 'px'; claw.querySelector('b').style.top = CL.d + 'px'; claw.classList.toggle('shut', !!CL.shut); }
  const cTick = (now) => { if (XO === 'vlclaw' && CL && !CL.busy && mv) { CL.x = Math.max(110, Math.min(BW - 50, CL.x + mv * 5)); cSet(); sfxHalt('greif', 'greifer', { v: 0.8 }); } requestAnimationFrame(cTick); }; requestAnimationFrame(cTick);
  const anim = (from, to, ms, fn) => new Promise((res) => { const t0 = performance.now(); const st = (now) => { const p = Math.min(1, (now - t0) / ms); fn(from + (to - from) * p); if (p < 1) requestAnimationFrame(st); else res(); }; requestAnimationFrame(st); });
  async function drop() {
    CL.busy = true; { const gm = sfxLoop('greifer', { m: 0.9 }); void gm; }
    const hit = CL.toys.filter((t) => Math.abs(t.x - (CL.x + 30)) < 48).sort((a, b) => a.y - b.y)[0], bottom = hit ? hit.y - 120 : BH - 140;
    await anim(CL.d, bottom, 900, (v) => { CL.d = v; cSet(); }); CL.shut = true; cSet(); sfx('riegel', { v: 0.6 }); await wait(350);
    const luck = hit && Math.random() < 0.4 + (S.miss || 0) * 0.2;
    if (hit && luck) {
      hit.e.style.zIndex = 900; const dy0 = hit.y;
      await anim(CL.d, 40, 900, (v) => { CL.d = v; cSet(); hit.e.style.transform = `translateY(${(v + 120) - dy0 + 10}px)`; });
      const x0 = CL.x; await anim(x0, 70, 900, (v) => { CL.x = v; cSet(); hit.e.style.transform = `translate(${v - x0}px,${CL.d + 130 - dy0}px)`; });
      CL.shut = false; cSet(); sfx('riegel', { v: 0.6 }); sfx('landen', { w: 0.5 }); hit.e.style.transition = 'transform .6s ease-in'; hit.e.style.transform = `translate(${70 - x0 - (hit.x - x0 - 30) * 0}px,${BH + 120 - dy0}px)`;
      await wait(650); hit.e.remove(); CL.toys = CL.toys.filter((t) => t !== hit);
      const nm = PL.find(([p]) => p === hit.n), had = !!S.prize[hit.n]; S.prize[hit.n] = (S.prize[hit.n] || 0) + 1; S.miss = 0; V.keep();
      const big = V.img(cv, hit.n, 512, 520, 300, 'vl-cl-win'); setTimeout(() => big.remove(), 2400);
      sfx('fanfare', { w: 0.3 }); cMsg.textContent = had ? `Znowu masz ${nm[1]}!` : `Wygrałaś ${nm[1]}!`; gotDraw();
      shelf.forEach((e, i) => { e.style.display = S.prize[PL[i][0]] ? '' : 'none'; });
      if (PL.every(([p]) => S.prize[p]) && !had) setTimeout(() => { cMsg.textContent = 'Wszystkie osiem zebrane! Siedzą na półce.'; if (typeof doneCalm === 'function') doneCalm(cv); }, 2000);
      if (CL.toys.length < 5) setTimeout(fill, 2500);
    } else {
      if (hit) { hit.e.style.transition = 'transform .25s'; hit.e.style.transform = 'translateY(-30px)'; setTimeout(() => { hit.e.style.transform = ''; }, 260); }
      S.miss = (S.miss || 0) + 1; V.keep(); cMsg.textContent = hit ? 'Prawie! Jeszcze raz!' : 'Pudło! Ustaw chwytak nad zwierzakiem.';
      CL.shut = false; await wait(200); CL.shut = true; cSet(); await anim(CL.d, 40, 900, (v) => { CL.d = v; cSet(); });
    }
    CL.shut = false; cSet(); CL.busy = false;
  }
  ACT.vlclaw = (x) => walkTo(x + 140, 700, () => { if (!V.free()) return; G.face = -1; xOpen('vlclaw', cv, x, () => { CL = { x: 300, d: 40, busy: false, shut: false }; fill(); cSet(); gotDraw(); cMsg.textContent = 'Ustaw chwytak nad zwierzakiem i naciśnij ⬇'; }); });

  /* ===================== Flipper und Spielautomaten ===================== */
  V.hot(F, P3 + 325, 250, 180, 340, 'vlpin', P3 + 415); V.hot(F, P3 + 525, 250, 330, 340, 'vlarc', P3 + 690);
  ACT.vlpin = (x) => walkTo(x, 700, () => { sfx('flipper'); for (let i = 0; i < 12; i++) setTimeout(() => { if (i % 3 === 0) fx('⭐', x + Math.random() * 80 - 40, 330, F, 1); }, i * 140 + Math.random() * 90); });
  ACT.vlarc = (x) => walkTo(x, 700, () => { sfx('arcade'); fx('👾', x, 330, F, 2); setTimeout(() => fx('🕹️', x, 330, F, 1), 500); });

  /* ===================== Trampoline und Schaumstoffgrube ===================== */
  const TR = [P4 + 255, P4 + 670]; let TJ = null;
  TR.forEach((cx, i) => V.hot(F, cx - 170, 470, 340, 100, 'vltramp', cx, { i }));
  ACT.vltramp = (x) => {
    if (TJ && TJ.on && Math.abs(G.x - x) < 10) { TJ.flip = true; return; }
    walkTo(x, 690, () => {
      G.tx = G.x = x; G.ty = G.y = 548; G.face = 1; TJ = { on: true, t0: performance.now(), x, n: 0, flip: false, fs: 0 }; boing(180, 420, 0.25); D.goal = { x: x + (x < P4 + 460 ? 207 : -207), y: 724, tag: 'tr' };
      const st = (now) => {
        if (!TJ || !TJ.on) return;
        if (G.f !== F || Math.abs(G.x - TJ.x) > 4 || Math.abs(G.y - 548) > 4 || G.sit || XO) { TJ.on = false; gin.style.translate = ''; gin.style.rotate = ''; if (window.__po) window.__po.air(false); if (D.goal && D.goal.tag === 'tr') D.goal = null; return; }
        const per = 760, k = (now - TJ.t0) / per, ph = k % 1, j = Math.floor(k);
        if (j !== TJ.n) { TJ.n = j; boing(160, 380 + Math.min(4, j) * 30, 0.22); if (TJ.flip) { TJ.fs = j; TJ.flip = false; fx('🤸', G.x, 200, F, 1); } if (j % 4 === 2) D.hop = 1; }
        const amp = Math.min(150, 70 + j * 18) * (TJ.fs === j ? 1.35 : 1); if (window.__po) window.__po.air(ph > 0.14 && ph < 0.86);
        gin.style.translate = `0 ${-Math.sin(ph * Math.PI) * amp}px`; gin.style.rotate = TJ.fs === j && j > 0 ? `${ph * 360}deg` : '';
        requestAnimationFrame(st);
      };
      requestAnimationFrame(st);
    });
  };
  const foamFront = $('div', 'vl-foamfront', FL); foamFront.style.cssText = `left:${P4 + 812}px;top:452px;width:340px;height:316px;background-position:-812px -452px`;
  V.hot(F, P4 + 820, 400, 332, 175, 'vlfoam', P4 + 990);
  ACT.vlfoam = (x) => walkTo(P4 + 760, 690, async () => {
    if (!V.free()) return; G.busy = true; G.face = 1; D.goal = { x: P4 + 700, y: 716, tag: 'fo' }; const x0 = G.x, y0 = G.y, x1 = P4 + 985, y1 = 575; boing(200, 500, 0.3);
    await anim(0, 1, 650, (p) => { G.x = G.tx = x0 + (x1 - x0) * p; G.y = G.ty = y0 + (y1 - y0) * p; gin.style.translate = `0 ${-Math.sin(p * Math.PI) * 170}px`; });
    foamFront.classList.add('on'); G.y = G.ty = y1; sfx('landen'); sfx('stoff', { w: 0.1 });
    for (let i = 0; i < 8; i++) setTimeout(() => fx(['🟦', '🟨', '🟥', '🟩', '🟪'][i % 5], x1 + Math.random() * 160 - 80, 470, F, 1), i * 60);
    await anim(0, 1, 500, (p) => { gin.style.translate = `0 ${p * 120}px`; });
    await wait(900); fx('😄', x1, 330, F, 1);
    await anim(1, 0, 400, (p) => { gin.style.translate = `0 ${p * 120}px`; });
    await anim(0, 1, 650, (p) => { G.x = G.tx = x1 + (x0 - x1) * p; G.y = G.ty = y1 + (y0 - y1) * p; gin.style.translate = `0 ${-Math.sin(p * Math.PI) * 150}px`; if (p > 0.3) foamFront.classList.remove('on'); });
    gin.style.translate = ''; G.busy = false; if (D.goal && D.goal.tag === 'fo') D.goal = null;
  });
  V.hot(F, P4 + 100, 190, 140, 370, 'poke', P4 + 170, { poke: '🧗' });

  V.css(`
.vl-dim{position:absolute;left:0;top:0;width:1152px;height:768px;background:rgba(10,0,25,.62);pointer-events:none;z-index:586;opacity:0;transition:opacity 1s}
.vl-dim.on{opacity:1}
.vl-scr{position:absolute;left:263px;top:128px;width:622px;height:276px;z-index:587;pointer-events:none;opacity:0;transition:opacity .8s;box-shadow:0 0 40px rgba(180,220,255,.5)}
.vl-scr.on{opacity:1}
#vlbv .vl-vbg{background:linear-gradient(#2a1240,#4a1f63 40%,#22102f)}
.vl-lane{position:absolute;left:0;top:0;width:1024px;height:768px;background:linear-gradient(90deg,transparent 0,#3a2a1c 1px),repeating-linear-gradient(90deg,#e9b77a 0 34px,#dba66a 34px 36px);clip-path:polygon(262px 730px,762px 730px,582px 180px,442px 180px);filter:brightness(1.05)}
.vl-lane:after{content:"";position:absolute;inset:0;background:linear-gradient(rgba(255,255,255,0) 40%,rgba(255,255,255,.25))}
.vl-pins{position:absolute;inset:0}
.vl-bball{cursor:grab;transform-origin:50% 50%}
.vl-bscore{position:absolute;left:50%;bottom:18px;transform:translateX(-50%);background:rgba(255,255,255,.9);border-radius:20px;padding:8px 20px;font-size:26px;font-weight:800;color:#7a2a5a;white-space:pre}
#vlbv .xv-stars,#vlcv .xv-stars{display:none}
#vlcv .vl-vbg{background:radial-gradient(ellipse at 50% 30%,#5b2a7a,#2a1240)}
.vl-cl-box{position:absolute;left:212px;top:90px;width:600px;height:470px;border-radius:24px;background:linear-gradient(rgba(255,255,255,.14),rgba(255,255,255,.05));border:10px solid #ff8cc6;box-shadow:inset 0 0 40px rgba(255,255,255,.25),0 0 30px rgba(255,140,200,.5);overflow:hidden}
.vl-cl-pile{position:absolute;inset:0}
.vl-cl-chute{position:absolute;left:0;bottom:0;width:120px;height:140px;background:linear-gradient(rgba(255,255,255,.15),rgba(255,255,255,.35));border-right:6px solid #ff8cc6;border-top:6px solid #ff8cc6;border-radius:0 18px 0 0;z-index:950}
.vl-cl-claw{position:absolute;left:0;top:0;width:60px;z-index:960}
.vl-cl-claw .r{position:absolute;left:27px;top:0;width:6px;background:linear-gradient(90deg,#c9a227,#ffe27a,#c9a227)}
.vl-cl-claw b{position:absolute;left:5px;width:50px;height:26px;border-radius:12px 12px 6px 6px;background:linear-gradient(#ffe27a,#c9a227);box-shadow:0 2px 4px rgba(0,0,0,.3)}
.vl-cl-claw u{position:absolute;top:18px;width:10px;height:58px;border-radius:6px;background:linear-gradient(90deg,#c9a227,#ffe27a);transform-origin:50% 0;transition:transform .3s}
.vl-cl-claw .a1{left:2px;transform:rotate(28deg)}.vl-cl-claw .a2{right:2px;transform:rotate(-28deg)}
.vl-cl-claw.shut .a1{transform:rotate(4deg)}.vl-cl-claw.shut .a2{transform:rotate(-4deg)}
.vl-cl-go{font-size:64px;background:linear-gradient(#ff8cc6,#ff4f9a);color:#fff}
.vl-cl-got{position:absolute;left:0;right:0;top:578px;display:flex;justify-content:center;gap:8px}
.vl-cl-g{filter:brightness(0) opacity(.25)}.vl-cl-g.on{filter:none}
.vl-cl-win{z-index:20;animation:vlwin 2.4s ease-out forwards}
@keyframes vlwin{0%{transform:scale(.2);opacity:0}20%{transform:scale(1.1);opacity:1}80%{transform:scale(1);opacity:1}100%{transform:translateY(-40px);opacity:0}}
.vl-foamfront{position:absolute;z-index:990;background-image:url(img/vl_k3.jpg);background-size:1152px 768px;pointer-events:none;display:none}
.vl-foamfront.on{display:block}
`);
})();
