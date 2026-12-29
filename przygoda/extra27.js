'use strict';
// ===== Winter-Garten: Eislaufen auf dem gefrorenen Pool und Schlitteln auf dem Schneehügel =====
// Nur im Winter. Draussen trägt sie im Winter immer den Mantel (Outfit 9), darum gibt es die neuen Posen nur im Mantel:
// sk_glide (gleiten), sk_spin (Pirouette), sled_ride (auf dem Schlitten). Bilder und Masse: process29.py.
// Die Posen hängen an der echten Figur (gi / gh), darum stimmen Haarfarbe, Hüte, Brillen und Schmuck von selbst.
// Neustart oder Jahreszeit-Wechsel, während sie auf dem Eis war: sie steht neben dem Pool (im Winter und im Sommer), nie darin
let wgSave = null; try { wgSave = JSON.parse(localStorage.getItem('thpa_save') || 'null'); } catch (_) {}
if (G.f === 0 && G.x > 12070 && G.x < 12530 && (G.y < 700 || (wgSave && wgSave.y < 634))) { G.x = G.tx = 12030; G.y = G.ty = 708; D.x = 11860; if (typeof camX === 'number') camX = Math.max(0, G.x - 512); }
if (WINTER && MAN.sk_glide_o9 && MAN.snowhill && typeof gh !== 'undefined') {
  // ----- neue Posen an die Figur hängen (vor dem Sitz-Bild, damit Hüte und Brillen darüber liegen)
  // Pirouette von allen Seiten (process40.py): gleiche Pose von schräg vorne, Seite, schräg hinten, hinten. Fehlen die Bilder, bleibt nur das Bild von vorne.
  const SPV = ['sk_spin45', 'sk_spin90', 'sk_spin135', 'sk_spin180'].filter((k) => MAN[k + '_o9']);
  ['sk_glide', 'sk_spin', 'sled_ride'].concat(SPV).forEach((key) => {
    const n = key + '_o9', m = MAN[n], h = m.dh, w = h * m.w / m.h, im = document.createElement('img'), hl = document.createElement('img');
    im.src = 'img/' + n + '.webp'; im.style.cssText = `width:${w}px;height:${h}px;left:${-w * m.ax}px`; hl.className = 'hairl'; hl.style.cssText = im.style.cssText; hl.dataset.h = 'img/h/' + n + '.webp';
    gin.insertBefore(im, gi.w_sit); gin.insertBefore(hl, gi.w_sit); gi[key] = im; gh[key] = hl;
  });
  // Kopf von der Seite: Hüte und Brillen leicht nachrücken (Versatz x, y, Grösse, Neigung)
  ACCP.pose.sk_glide = [0.06, 0, 1, 6]; ACCP.pose.sk_spin = [0, 0, 1, 0]; ACCP.pose.sled_ride = [0.06, 0, 1, 8]; SPV.forEach((k) => { ACCP.pose[k] = [0, 0, 1, 0]; });
  hairApply();
  // wgP = Winter-Pose, die statt Stehen und Gehen gezeigt wird (null = normale Figur)
  let wgP = null;
  { const p0 = pose; pose = function (n) { p0(wgP && (n === 'girl_1' || /^w\d$/.test(n)) ? wgP : n); }; }
  let wgT = null; stage.addEventListener('pointerdown', (e) => { wgT = pt(e); }, true);   // wohin sie getippt hat
  // ----- Sanfte Töne (Wunsch Daniel 9.12.2026: keine stechenden Töne, nichts was wie ein Fehler klingt).
  // Glöckchen = Sinus mit weichem Anfang und langem Ausklang, tief gehalten. Schnee und Eis = leises Rauschen statt Piepsen.
  const bell = (f, v = 0.035, d = 0.55, when = 0) => { if (!AC) return; if (sfxBell(f, v, d, when)) return; try { const t = AC.currentTime + when, o = AC.createOscillator(), g = AC.createGain(); o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.025); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d + 0.02); } catch (_) {} };
  let nzBuf = null;
  const hiss = (f, q) => {   // weiches Rauschen durch einen Filter: gibt { g } zurück, die Lautstärke steuert der Aufrufer
    if (!AC) return null;
    try {
      if (!nzBuf) { nzBuf = AC.createBuffer(1, AC.sampleRate * 2, AC.sampleRate); const d = nzBuf.getChannelData(0); let b = 0; for (let i = 0; i < d.length; i++) { b = (b + 0.03 * (Math.random() * 2 - 1)) / 1.03; d[i] = b * 9; } }
      const src = AC.createBufferSource(), fl = AC.createBiquadFilter(), g = AC.createGain(); src.buffer = nzBuf; src.loop = true; fl.type = 'bandpass'; fl.frequency.value = f; fl.Q.value = q; g.gain.value = 0.0001;
      const lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 850; lp.Q.value = 0.5;   // nimmt alles Scharfe weg
      src.connect(fl).connect(lp).connect(g).connect(AC.destination); src.start(); return { src, g, fl };
    } catch (_) { return null; }
  };
  const whoosh = (d = 0.3, v = 0.1, f = 650) => { const h = hiss(f, 0.7); if (!h) return; const t = AC.currentTime; h.g.gain.linearRampToValueAtTime(v, t + d * 0.35); h.g.gain.linearRampToValueAtTime(0.0001, t + d); h.src.stop(t + d + 0.05); };
  const wuff = () => { if (!AC) return; if (sfxHas('hund_wuff')) { bark(); return; } try { [[250, 0], [205, 0.12]].forEach(([f, w]) => { const t = AC.currentTime + w, o = AC.createOscillator(), g = AC.createGain(), lp = AC.createBiquadFilter(); o.type = 'triangle'; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 0.8, t + 0.09); lp.type = 'lowpass'; lp.frequency.value = 700; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.05, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.1); o.connect(lp).connect(g).connect(AC.destination); o.start(t); o.stop(t + 0.12); }); } catch (_) {} };
  const sizeFix = () => { G.scale = G.y < 640 ? 0.9 / (0.9 + (G.y - 640) / 110 * 0.14) : 1; };   // auf dem Hügel nicht kleiner werden

  // ================= Eislaufen =================
  const pool = SPR.pool[0], ICX = 12298, ICY = 584, IRX = 140, IRY = 30;   // Eisfläche (Mitte und Halbachsen für ihre Füsse)
  let SK = false, skS = false, skAuto = 0;
  pool.dataset.act = 'skate';
  const onIce = (x, y) => { let dx = x - ICX, dy = y - ICY; const k = Math.hypot(dx / IRX, dy / IRY); if (k > 1) { dx /= k; dy /= k; } return [ICX + dx, ICY + dy]; };
  const swoosh = () => sfx('schlittschuh') || whoosh(0.34, 0.034, 460);   // leises Kratzen der Kufen
  // Drehung = 8 echte Ansichten nacheinander (vorne, schräg, Seite, schräg hinten, hinten und gespiegelt zurück), zwei Runden: langsam, schnell, langsam.
  // Wunsch 10.12.2026: früher wurde EIN Bild schmal gezogen, von der Seite sah sie zerquetscht aus.
  const SPIN = SPV.length === 4 ? [['sk_spin', 1], ['sk_spin45', 1], ['sk_spin90', 1], ['sk_spin135', 1], ['sk_spin180', 1], ['sk_spin135', -1], ['sk_spin90', -1], ['sk_spin45', -1]] : null;
  const SPT = []; { let t = 0; for (let i = 0; i < 16; i++) { SPT.push(t); t += 62 + 76 * (1 - Math.sin(Math.PI * (i + 0.5) / 16)); } SPT.push(t); }   // Beginn jedes Schritts in ms, am Schluss die Dauer
  let skR = 0;
  const skEnd = () => { skS = false; cancelAnimationFrame(skR); gin.style.animation = ''; gin.style.transform = ''; };
  function skSpin() {
    if (!SK || skS) return; skS = true; wgP = 'sk_spin';
    fx('✨', G.x, G.y - 300, 0, 4); fx('❄️', G.x, G.y - 120, 0, 3); [392, 523, 659, 784].forEach((f, i) => bell(f, 0.034, 0.6, i * 0.13));
    setTimeout(() => { D.hop = 1; wuff(); }, 500);
    const done = () => { skEnd(); if (SK) wgP = 'sk_glide'; skAuto = performance.now(); };
    if (!SPIN) { gin.style.animation = 'wgspin 1.2s ease-in-out'; setTimeout(() => { if (skS) done(); }, 1200); return; }
    const t0 = performance.now(), T = SPT[16];
    const step = () => {
      if (!skS) return; const t = performance.now() - t0;
      if (t >= T || !SK) { done(); if (SK) pose('girl_1'); return; }
      let i = 0; while (i < 15 && SPT[i + 1] <= t) i++;
      const v = SPIN[i % 8]; wgP = v[0]; pose('girl_1');
      gin.style.transform = `scaleX(${v[1]}) translateY(${(-14 * Math.sin(Math.PI * t / T)).toFixed(1)}px)`;
      skR = requestAnimationFrame(step);
    };
    step();
  }
  function skGo(x, y, spin) {
    if (skS) return; const [tx, ty] = onIce(x, y); skAuto = performance.now();
    if (Math.hypot(tx - G.x, ty - G.y) < 46) { if (spin) skSpin(); return; }
    G.tx = tx; G.ty = ty; G.then = spin ? skSpin : null; follow = true; swoosh();
  }
  function skOn() {
    if (!WINTER || G.f !== 0) return; SK = true; wgP = 'sk_glide'; D.goal = { x: 12026, y: 716 };
    fx('⛸️', G.x, G.y - 290, 0, 2); bell(659, 0.035, 0.4); bell(784, 0.035, 0.5, 0.12);
    G.tx = ICX; G.ty = ICY + 6; G.then = skSpin; skAuto = performance.now();
  }
  function skOff() { SK = false; if (D.goal && D.goal.x === 12026) D.goal = null; if (skS) skEnd(); }
  ACT.skate = () => {
    if (G.busy || SL) return;
    if (!SK) { walkTo(ICX, 704, skOn); return; }
    skGo(wgT ? wgT.x + camX : ICX, wgT ? wgT.y : ICY, true);
  };
  { const w0 = walkTo; walkTo = function (x, y, then) { if (SK && !G.busy) skOff(); return w0(x, y, then); }; }
  { const s0 = ACT.season; ACT.season = function () { if (SK && !G.busy) return walkTo(12030, 708, s0); if (SL) return; s0(); }; }   // erst vom Eis, dann wechselt die Jahreszeit
  // Steht sie eine Weile still, gleitet sie von selbst auf die andere Seite: die Eisbahn lebt
  setInterval(() => {
    if (!SK || skS || G.busy || XO || G.f !== 0 || performance.now() - skAuto < 2600 || Math.abs(G.tx - G.x) > 4) return;
    skGo(ICX + (G.x > ICX ? -1 : 1) * (60 + Math.random() * 70), ICY - 24 + Math.random() * 48, false);
  }, 500);

  // ================= Schlitteln =================
  // Im Winter sind Liege und Grill weggeräumt. An ihrer Stelle liegt ein Schneehügel, daneben steht der Schlitten.
  ['lounger', 'bbq'].forEach((n) => (SPR[n] || []).forEach((d) => { d.style.display = 'none'; }));
  const HM = MAN.snowhill, HW = 660, HH = HW * HM.h / HM.w, HX = 7800, HB = 654, PX = 8555, PY = 694;
  const hill = sp(0, 'snowhill', HX + HW / 2, HB, HH, { z: 4 });
  { // Tipp-Fläche genau in der Form des Hügels (nicht das ganze Rechteck)
    const t = $('div', 'wg-tap', hill); t.dataset.act = 'sled'; t.dataset.x = HX + HW / 2;
    t.style.clipPath = 'polygon(' + HM.top.map((p) => (p[0] * 100).toFixed(1) + '% ' + (p[1] * 100).toFixed(1) + '%').join(',') + ',100% 100%,0% 100%)';
  }
  const SW = MAN.wsled.dw, SH = SW * MAN.wsled.h / MAN.wsled.w;
  const sled = sp(0, 'wsled', PX, PY, SH, { act: 'sled' }); sled.style.transformOrigin = '50% 100%';
  const rope = $('div', 'wg-rope', floors[0]);
  const sledPut = (x, y, a, flip) => { sled.style.left = x - SW / 2 + 'px'; sled.style.top = y - SH + 'px'; sled.style.zIndex = Math.round(y) - 1; sled.style.transform = `rotate(${a}deg) scaleX(${flip ? -1 : 1})`; };
  // Fahrspur: obere Kante des Hügels (aus dem Bild gemessen), dann flach bis zum Platz des Schlittens
  const PATH = HM.top.filter((p) => p[0] >= 0.25 && p[0] <= 0.985).map((p) => [HX + p[0] * HW, HB - HH + p[1] * HH + 13]).concat([[PX, PY]]);
  const PL = [0]; for (let i = 1; i < PATH.length; i++) PL.push(PL[i - 1] + Math.hypot(PATH[i][0] - PATH[i - 1][0], PATH[i][1] - PATH[i - 1][1]));
  const LEN = PL[PL.length - 1], LHILL = PL[PL.length - 2];
  function at(s) {
    s = Math.max(0, Math.min(LEN, s)); let i = 1; while (i < PL.length - 1 && PL[i] < s) i++;
    const a = PATH[i - 1], b = PATH[i], k = (s - PL[i - 1]) / (PL[i] - PL[i - 1] || 1);
    return { x: a[0] + (b[0] - a[0]) * k, y: a[1] + (b[1] - a[1]) * k, a: Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI };
  }
  let SL = null, slHiss = null;
  const slHissOff = () => { if (!slHiss) return; const h = slHiss; slHiss = null; if (h.stop) { h.stop(0.5); return; } try { h.g.gain.setTargetAtTime(0.0001, AC.currentTime, 0.12); h.src.stop(AC.currentTime + 0.7); } catch (_) {} };
  const GAP = 92;   // so weit hinter ihr folgt der Schlitten beim Hochziehen
  function slStart() {
    if (SL || G.f !== 0) return; G.busy = true; follow = true; G.face = -1; SL = { ph: 'up', s: LEN - GAP, ss: LEN, d: 0, t: 0, v: 0, a: 0 };
    bell(523, 0.035, 0.4); bell(659, 0.035, 0.5, 0.12);
  }
  function slEnd() {
    SL = null; wgP = null; gin.style.rotate = ''; delete G.scale; sled.style.visibility = ''; sledPut(PX, PY, 0, false); rope.style.display = 'none';
    G.x = G.tx = PX; G.y = G.ty = PY + 36;   // sie steht vor dem Schlitten auf, nicht darauf
    G.face = 1; G.busy = false; D.hop = 1; wuff(); slHissOff();
    fx('❄️', PX - 60, PY - 60, 0, 4); fx('⭐', PX, PY - 300, 0, 3); [523, 659, 784].forEach((f, i) => bell(f, 0.034, 0.6, i * 0.13));
  }
  function slDog(dt, tx, ty = 716) {   // der Hund rennt vor dem Hügel mit: er folgt in jedem Bild weich, und er bleibt im Lauf-Bild, solange er sich bewegt
    const dx = tx - D.x, dy = ty - D.y, dd = Math.hypot(dx, dy), S = SL;
    if (dd > 0.5) {
      const st = Math.min(dd, 620 * dt, Math.max(dd * 10 * dt, 90 * dt)); D.x += dx / dd * st; D.y += dy / dd * st; D.dist = (D.dist || 0) + st;
      if (st > 45 * dt) { S.dm = 0.3; if (Math.abs(dx) > 6) D.face = dx > 0 ? 1 : -1; }
    }
    S.dm = Math.max(0, (S.dm || 0) - dt); D.mov = S.dm > 0; dogPose(S.dm > 0 ? Math.floor(D.dist / 24) % 8 : -1);
  }
  function slStep(dt) {
    const S = SL; S.t += dt;
    if (S.ph === 'up') {            // sie zieht den Schlitten den Hügel hoch
      const st = 165 * dt; S.s = Math.max(14, S.s - st); S.ss = S.s + GAP; S.d += st;
      const p = at(S.s), q = at(S.ss); G.x = G.tx = p.x; G.y = G.ty = p.y; G.face = -1; wgP = 'w' + Math.floor(S.d / 34) % 8; sizeFix();
      sledPut(q.x, q.y, q.a, true);
      const hx = p.x + 30, hy = p.y - 128, fx0 = q.x - SW * 0.42, fy0 = q.y - SH * 0.42, L = Math.hypot(fx0 - hx, fy0 - hy);
      rope.style.cssText = `display:block;left:${hx}px;top:${hy}px;width:${L}px;transform:rotate(${Math.atan2(fy0 - hy, fx0 - hx) * 180 / Math.PI}deg);z-index:${Math.round(p.y) + 1}`;
      slDog(dt, q.x + 110);
      if (S.s <= 14) { S.ph = 'turn'; S.t = 0; wgP = null; rope.style.display = 'none'; }
    } else if (S.ph === 'turn') {   // oben: Schlitten zurechtrücken, sie dreht sich um
      S.ss = Math.max(46, S.ss - 190 * dt); const q = at(S.ss); sledPut(q.x, q.y, q.a * Math.min(1, S.t / 0.3), S.t < 0.3); G.face = S.t < 0.3 ? -1 : 1; sizeFix(); slDog(dt, G.x + 150);
      if (S.t > 0.75 && S.ss <= 46) { S.ph = 'ride'; S.t = 0; S.s = 46; S.v = 50; S.a = at(46).a; sled.style.visibility = 'hidden'; wgP = 'sled_ride'; G.face = 1; wuff(); slHiss = sfxHas('schlitten') ? sfxLoop('schlitten', { v: 0.4, f: 0.4 }) : hiss(300, 0.6); }
    } else if (S.ph === 'ride') {   // Abfahrt
      if (S.s < LHILL) S.v = Math.min(640, S.v + 560 * dt); else S.v = Math.max(46, S.v - 1500 * dt * (S.v / 640));
      const rest = LEN - S.s; if (S.s >= LHILL) S.v = Math.min(S.v, 46 + rest * 5.2);
      S.s = Math.min(LEN, S.s + S.v * dt); const p = at(S.s); S.a += (p.a - S.a) * Math.min(1, dt * 9);
      G.x = G.tx = p.x; G.y = G.ty = p.y; G.face = 1; gin.style.rotate = S.a + 'deg'; sizeFix();
      if ((S.fx = (S.fx || 0) + dt) > 0.11) { S.fx = 0; fx('❄️', p.x - 95, p.y - 30, 0, 1); }
      if (slHiss && slHiss.vol) slHiss.vol(0.35 + 0.65 * Math.min(1, S.v / 640), 0.1); else if (slHiss) { try { slHiss.g.gain.setTargetAtTime(0.012 + 0.03 * S.v / 640, AC.currentTime, 0.1); slHiss.fl.frequency.setTargetAtTime(300 + 180 * S.v / 640, AC.currentTime, 0.12); } catch (_) {} }   // Rauschen der Kufen im Schnee, je schneller desto voller
      slDog(dt, p.x + 270, 738);   // läuft ein gutes Stück vor dem Schlitten und weiter vorne, damit der Schlitten nie in ihn hineinfährt
      if (S.s >= LEN - 0.5) slEnd();
    }
  }
  ACT.sled = () => { if (G.busy || SL) return; const p = at(LEN - GAP); walkTo(p.x, Math.max(641, p.y), slStart); };

  // Neustart mitten in der Schlittenfahrt: sie steht beim Schlitten (der Pool ist ganz oben in dieser Datei geregelt)
  if (wgSave && wgSave.f === 0 && wgSave.y < 634 && wgSave.x > 7780 && wgSave.x < 8590) { G.x = G.tx = PX; G.y = G.ty = PY + 36; D.x = PX - 170; }
  // ----- Takt: Posen zurückstellen, Schlittenfahrt bewegen
  let wgLast = performance.now(), wgHold = false;   // wgHold: nur für Tests (Fahrt anhalten)
  (function wgTick(now) {
    requestAnimationFrame(wgTick); const dt = Math.min(0.05, ((now || performance.now()) - wgLast) / 1000); wgLast = now || performance.now();
    if (SL && !wgHold) slStep(dt);
    else if (!SK && wgP && (G.y >= 628 || G.f !== 0)) { wgP = null; fx('✨', G.x, G.y - 60, G.f, 1); }
    if (SK && G.f !== 0) skOff();
  })();
  window.__x27 = { at, LEN, PATH, skOn, skSpin, slStart, hold: (v) => { wgHold = v; }, snd: { bell, whoosh, wuff, hiss }, state: () => ({ SK, skS, SL: SL && SL.ph, s: SL && SL.s, wgP }) };
}
