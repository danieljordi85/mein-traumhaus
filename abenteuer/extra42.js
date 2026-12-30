'use strict';
// ---------- Bauernhof bei Opa und Oma (Probe für Version 2): Etage 22 ----------
// Sie kommt mit dem Bus (Ziel "Bauernhof", 2 Sterne; die Rückfahrt gehört dazu). Auf dem Hof trägt sie von selbst Latzhose und
// Gummistiefel (extra20.js, Outfit f), im Winter den Mantel. Der Hund kommt mit.
// Oma bittet um die Eier: im Hühnerhaus sammelt sie die Eier in die Zehner-Schachtel (auch unter den Hühnern nachschauen),
// tippt ein, wie viele es sind und wie viele bis zehn fehlen, und bringt die Schachtel zu Oma. Das ist eine Arbeit: Sterne gibt es
// einmal pro Spieltag. Hilfen zählen mit, verraten aber keine Zahl. Opa erzählt etwas über Huhn und Kuh (geprüfte Fakten).
if (window.ST && window.__x32 && window.__x32.FW && MAN.in_farm && MAN.fm_nest && MAN.fm_oma_a && floors[22]) (function () {
  const S = window.ST, FW = window.__x32.FW, F = 22, FL = floors[F], here = () => G.f === F, bell = S.bell, say = FW.say, hush = FW.hush, pop = FW.pop;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms)), R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const hG = () => 335 * (0.9 + (G.y - 640) / 110 * 0.14) * (G.scale || 1);
  let PAIR = 'a'; try { if (localStorage.getItem('tha_farmpair') === 'b' && MAN.fm_oma_b) PAIR = 'b'; } catch (_) {}   /* Probe: Opa und Oma gibt es in zwei Fassungen */
  const WIDE = !!MAN.fm_bg;                       /* der ganze Hof: vier Bilder nebeneinander (process_hof.py) */
  if (WINTER && WIDE && MAN.fm_bg0_w) FL.querySelectorAll('.panel img').forEach((im, i) => { im.src = 'img/fm_bg' + i + '_w.jpg'; });
  else if (WINTER && !WIDE && MAN.in_farm_w) FL.querySelectorAll('.panel img').forEach((im) => { im.src = 'img/in_farm_w.jpg'; });
  const T = {
    hello: 'Schön, dass du da bist! Holst du die Eier aus dem Hühnerhaus?', thanks: 'Danke! Daraus backen wir einen Kuchen.', tomorrow: 'Morgen legen die Hühner wieder Eier.',
    hen: 'Ein Huhn legt fast jeden Tag ein Ei.', cow: 'Unsere Kuh gibt Milch, weil sie ein Kalb bekommen hat.',
    home: 'Möchtest du nach Hause?', first: 'Zuerst bringe ich Oma die Eier.', have: 'Die Eier habe ich schon.',
    collect: 'Sammle alle Eier ein.', under: 'Schau auch unter den Hühnern nach.', count: 'Wie viele Eier hast du gesammelt?', miss: 'Wie viele Eier fehlen, bis die Schachtel voll ist?', full: 'Die Schachtel ist voll!', more2: 'Oma hat schon zwei volle Schachteln mit je 10 Eiern. Wie viele Eier sind es mit deinen zusammen?', more3: 'Oma hat schon drei volle Schachteln mit je 10 Eiern. Wie viele Eier sind es mit deinen zusammen?', more4: 'Oma hat schon vier volle Schachteln mit je 10 Eiern. Wie viele Eier sind es mit deinen zusammen?', bring: 'Bring die Eier zu Oma.',
  };
  // ----- Zustand: jeden Spieltag liegen neue Eier in den Nestern. st: 0 = Eier holen, 1 = Schachtel in der Hand, 2 = bei Oma abgegeben
  const today = () => 'g' + ((TN.day && TN.day.n) || 1);
  const fresh = () => { if (!TN.farm || TN.farm.d !== today()) { TN.farm = { d: today(), n: R(4, 10), seed: R(1, 999999), st: 0, opa: (TN.farm && TN.farm.opa) || 0, p: (TN.farm && TN.farm.p) || {}, dn: {} }; tnSave(); }   /* dn = heute erledigt, p = bleibt (Garten, Tierfamilien) */ return TN.farm; };
  let FM = fresh();
  const rng = (a) => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

  // ----- Die Schachtel mit n Eiern (im Nah-Bild, in ihrer Hand, auf der Treppe bei Oma)
  const SLOT = (k) => [0.118 + (k % 5) * 0.191, k < 5 ? 0.585 : 0.775];          // Mitte jeder Mulde, als Anteil von Breite und Höhe der Schachtel
  const CH = MAN.fm_carton.h / MAN.fm_carton.w, EH = MAN.fm_egg_w.h / MAN.fm_egg_w.w;
  function eggIn(box, k, w, col) { const e = $('img', 'fm-ce', box), ew = w * 0.118, p = SLOT(k); e.src = 'img/fm_egg_' + col + '.webp'; e.style.cssText = `left:${p[0] * w - ew / 2}px;top:${p[1] * w * CH - ew * EH * 0.78}px;width:${ew}px;z-index:${k < 5 ? 1 : 2}`; return e; }
  function carton(host, w, cols) { const b = $('div', 'fm-carton', host); b.style.width = w + 'px'; b.style.height = w * CH + 'px'; const im = $('img', '', b); im.src = 'img/fm_carton.webp'; (cols || []).forEach((c, k) => eggIn(b, k, w, c)); return b; }
  const colsOf = () => { const r = rng(FM.seed + 7); return Array.from({ length: FM.n }, () => (r() < 0.5 ? 'w' : 'b')); };   /* nur für Hand und Treppe: welche Farbe in welcher Mulde liegt, ist dort nicht wichtig */

  // ----- Der Hof: Opa vor der Scheune, Oma vor dem Haus, die Kuh im Scheunentor, Hühner im Hof (im Winter bleiben sie im Hühnerhaus)
  const OMX = 944, OMY = 620, OMH = 352, OPX = 486, OPY = 616, OPH = 372;
  const WCL = WINTER && PAIR === 'a' && MAN.fm_oma_w && MAN.fm_opa_w;      /* im Winter tragen Opa und Oma Jacke und Mantel */
  const oma = sp(F, WCL ? 'fm_oma_w' : 'fm_oma_' + PAIR, OMX, OMY, OMH, { act: 'fmoma', z: 600 }), opa = sp(F, WCL ? 'fm_opa_w' : 'fm_opa_' + PAIR, OPX, OPY, OPH, { act: 'fmopa', z: 600 });
  const cow = sp(F, 'fm_cow', 212, 492, 176, { act: 'fmcow', z: 470 }); cow.dataset.x = 300;
  const zone = $('div', 'fm-zone', FL); zone.style.cssText = 'left:644px;top:262px;width:196px;height:226px'; zone.dataset.act = 'fmhen'; zone.dataset.x = 742;
  const badge = $('div', 'fm-badge', FL); badge.style.cssText = 'left:742px;top:238px';
  const stop = $('div', 'fm-stop', FL); stop.innerHTML = '<b>🚌</b>'; stop.dataset.act = 'fmbus'; stop.dataset.x = 128;
  const step = $('div', 'fm-step', FL); step.style.cssText = 'left:1030px;top:' + (474 - 64 * CH) + 'px';      /* hier steht die Schachtel, wenn sie abgegeben ist (Treppe vor Omas Türe) */
  const sync = () => { badge.className = 'fm-badge' + (FM.st === 0 ? ' go' : ' ok'); badge.textContent = FM.st === 0 ? '🥚' : '✓'; step.innerHTML = ''; if (FM.st === 2) carton(step, 64, colsOf()); };
  sync();
  const omaSay = (t, ms) => { pop(oma); say(F, OMX - 30, OMY - OMH - 6, t, false, ms || 5200); }, opaSay = (t, ms) => { pop(opa); say(F, OPX + 30, OPY - OPH - 6, t, false, ms || 5200); };
  const meSay = (t) => say(F, G.x + 30, G.y - hG() - 14, t, true, 3800);
  const cluck = (d) => sfx('huhn', { w: d || 0 });

  // Hühner im Hof: sie picken und laufen ein paar Schritte; angetippt hüpfen sie und gackern; kommt der Hund nahe, weichen sie aus
  const HENS = [];
  if (!WINTER) [[620, 556], [742, 592], [816, 562]].forEach(([x, y], i) => {
    const el = sp(F, 'fm_hen', x, y, 74, { act: 'fmyh', z: Math.round(y) }); el.classList.add('fm-yh'); el.dataset.i = i;
    HENS.push({ el, x, y, tx: x, ty: y, t: 1 + i * 1.3, face: 1 });
  });
  const henTo = (h, x, y) => { h.tx = clamp(x, 596, 836); h.ty = clamp(y, 534, 598); };
  let last = performance.now();
  (function tick(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (here()) HENS.forEach((h) => {
      const dx = h.tx - h.x, dy = h.ty - h.y, d = Math.hypot(dx, dy);
      if (D.f === F && Math.hypot(D.x - h.x, (D.y - h.y) * 2) < 90 && d < 4) { henTo(h, h.x + (h.x > D.x ? 1 : -1) * R(90, 150), h.y + R(-20, 20)); h.fast = true; }   /* der Hund kommt: sie weicht aus */
      if (d > 3) { const v = (h.fast ? 120 : 34) * dt; h.x += dx / d * Math.min(v, d); h.y += dy / d * Math.min(v, d); if (Math.abs(dx) > 2) h.face = dx > 0 ? 1 : -1; h.el.classList.add('go'); }
      else { h.fast = false; h.el.classList.remove('go'); h.t -= dt; if (h.t <= 0) { h.t = 2.5 + Math.random() * 5; henTo(h, h.x + R(-110, 110), h.y + R(-30, 30)); } }
      const w = parseFloat(h.el.style.width), hh = parseFloat(h.el.style.height);
      h.el.style.left = h.x - w / 2 + 'px'; h.el.style.top = h.y - hh + 'px'; h.el.style.zIndex = Math.round(h.y); h.el.im.style.transform = h.face > 0 ? '' : 'scaleX(-1)';
    });
    requestAnimationFrame(tick);
  })(last);
  ACT.fmyh = (x, el) => { const h = HENS[+el.dataset.i]; if (!h || !here()) return; pop(el); cluck(); fx('💛', h.x, h.y - 90, F, 1); h.t = 1.5; };

  // ----- Antippen im Hof
  const free = () => here() && !G.busy && !(typeof XO !== 'undefined' && XO);
  ACT.fmoma = () => walkTo(OMX - 132, 676, () => {
    if (!free()) return; G.face = 1;
    if (FM.st === 1) {                                              // sie bringt die Schachtel: Oma stellt sie auf die Treppe
      FM.st = 2; tnSave(); sync(); bell(523, 0.03, 0.3); bell(659, 0.03, 0.4, 0.16); fx('💗', OMX, OMY - OMH + 60, F, 3);
      if (typeof window.jobPay === 'function' && window.jobPay('eggs')) { if (typeof lgStar === 'function') lgStar(2); fx('⭐', OMX - 40, OMY - OMH + 20, F, 2); if (typeof showStars === 'function') showStars(); }
      omaSay(T.thanks);
    } else omaSay(FM.st === 0 ? T.hello : T.tomorrow);
  });
  ACT.fmopa = () => walkTo(OPX + 138, 676, () => { if (!free()) return; G.face = -1; FM.opa = (FM.opa || 0) + 1; tnSave(); opaSay(FM.opa % 2 ? T.hen : T.cow, 5600); });
  ACT.fmcow = () => walkTo(300, 648, () => { if (!free()) return; G.face = -1; pop(cow); sfx('kuh'); setTimeout(() => { if (free()) opaSay(T.cow, 5600); }, 900); });
  ACT.fmhen = () => walkTo(742, 648, () => {
    if (!free() || Math.abs(G.x - 742) > 40) return; FM = fresh(); sync();
    if (FM.st === 1) { meSay(T.have); return; }
    if (FM.st === 2) { omaSay(T.tomorrow); return; }
    hush(); xOpen('hen', hnv, 742, start);
  });
  ACT.fmbus = () => walkTo(128, 664, () => {
    if (!free() || Math.abs(G.x - 128) > 40) return;
    if (FM.st === 1) { G.face = 1; meSay(T.first); pop(oma); return; }     // die Eier bleiben auf dem Hof
    /* Daniel 13.12.2026: das Schild fragt zuerst. Die Rückfahrt gehört zur Fahrkarte: sie steigt bei der Haltestelle beim Haus aus. */
    const A = window.__x41 && window.__x41.ask; if (!A) { busHome(); return; }
    G.face = -1; A({ pic: '🚌', q: T.home, yes: ['🚌', 'Ja'], no: ['✕', 'Nein'], ms: 12000, then: (v) => { if (v && here() && free()) busHome(); } });
  });
  function busHome() { hush(); const st = window.__x35 && window.__x35.STOPS[0]; window.stEnter(st ? st.x + 66 : undefined); }
  /* Haus-Knopf (extra47.js): die Frage ist dort schon gestellt. Sie geht zum Schild und fährt heim. */
  const homeWhy = () => { FM = fresh(); return FM.st === 1 ? T.first : ''; };
  const homeGo = () => walkTo(128, 664, () => { if (!free() || Math.abs(G.x - 128) > 40) return; if (FM.st === 1) { G.face = 1; meSay(T.first); pop(oma); return; } busHome(); });

  // ----- Die Schachtel in ihrer Hand (hängt an der Figur wie die Tüte vom Bäcker)
  const hand = $('div', 'fm-carry', gin); let handN = -1;
  (function loop() {
    const on = FM.st === 1 && here() && !(typeof XO !== 'undefined' && XO) && !G.use && !G.sit;
    if (on) { if (handN !== FM.n) { hand.innerHTML = ''; carton(hand, 58, colsOf()); handN = FM.n; } const wk = shown !== 'girl_1'; hand.style.display = 'block'; hand.style.left = (wk ? 70 : 38) + 'px'; hand.style.bottom = (wk ? 146 : 140) + 'px'; if (hand.classList.contains('walk') !== wk) hand.classList.toggle('walk', wk); }
    else hand.style.display = 'none';
    requestAnimationFrame(loop);
  })();

  // ----- Ankommen: mit dem Bus (extra35.js) oder neu geladen. Der Hund kommt mit auf den Hof.
  const pd0 = window.plDog;
  window.plDog = function () {
    if (G.f !== F) return pd0 ? pd0.apply(this, arguments) : undefined;
    D.goal = null; dog.style.opacity = 1; dhDog.style.opacity = 0; if (D.f !== F || dog.parentNode !== FL) { D.f = F; FL.appendChild(dog); D.x = G.x - 110; D.y = 712; }
  };
  const greet = () => setTimeout(() => { if (free() && FM.st === 0) omaSay(T.hello, 6000); }, 900);
  function arrive() { FM = fresh(); sync(); tnGo(F, 150, () => { G.face = 1; walkTo(290, 690); greet(); }); }
  if (here()) { window.plDog(); window.addEventListener('load', () => { if (here()) { window.plDog(); greet(); } }); }

  // ===================== Nah-Bild: im Hühnerhaus =====================
  const hnv = xView('hnv', '<div class="hn-bg"></div><i class="hn-shelf s1"></i><i class="hn-shelf s2"></i><div class="hn-nests"></div><div class="hn-table"></div><div class="hn-say"></div><div class="hn-box"></div><div class="hn-opts"></div>');
  const q = (s) => hnv.querySelector(s), nests = q('.hn-nests'), opts = q('.hn-opts'), boxHost = q('.hn-box');
  const sayV = (t) => { const e = q('.hn-say'); e.textContent = ''; e.textContent = t; e.style.visibility = t ? 'visible' : 'hidden'; };
  const NW = 128, NH = NW * MAN.fm_nest.h / MAN.fm_nest.w, HW = 92, HH = HW * MAN.fm_hen_w.h / MAN.fm_hen_w.w, EW = 34, BW = 292, BX = 26, BY = 556;
  const NX = (i) => 92 + (i % 5) * 176, NY = (i) => (i < 5 ? 94 : 258);
  let V = null, RUN = 0;
  const live = (me) => V && V.me === me && XO === 'hen';
  function start() {
    FM = fresh(); const me = ++RUN, r = rng(FM.seed), N = FM.n;
    const idx = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]; for (let i = 9; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    const H = 2 + Math.floor(r() * 3), he = clamp(1 + Math.floor(r() * H), Math.max(1, N + H - 10), Math.min(H, N - 1));   /* H Hühner sitzen auf Nestern, unter he davon liegt ein Ei; mindestens ein Ei liegt offen */
    nests.innerHTML = ''; boxHost.innerHTML = ''; opts.innerHTML = ''; opts.style.display = 'none';
    V = { me, N, got: 0, eggs: [], hens: [], phase: 0, box: carton(boxHost, BW, []), cols: [] };
    for (let i = 0; i < 10; i++) { const n = $('img', 'hn-nest', nests); n.src = 'img/fm_nest.webp'; n.style.cssText = `left:${NX(i)}px;top:${NY(i)}px;width:${NW}px`; }
    idx.slice(0, H).forEach((i, k) => {
      const col = r() < 0.5 ? 'w' : 'b', hen = { i, col, up: false, el: $('img', 'hn-hen', nests), egg: null };
      if (k < he) hen.egg = egg(i, col, hen);
      hen.el.src = 'img/fm_hen_' + col + '.webp'; hen.el.style.cssText = `left:${NX(i) + (NW - HW) / 2}px;top:${NY(i) + NH - 13 - HH}px;width:${HW}px;z-index:${20 + i}`;
      hen.el.addEventListener('pointerdown', (e) => { e.stopPropagation(); tapHen(hen); }); V.hens.push(hen);
    });
    idx.slice(H, H + N - he).forEach((i) => egg(i, r() < 0.5 ? 'w' : 'b', null));
    sayV(T.collect);
  }
  function egg(i, col, hen) {
    const o = { i, col, hen, done: false, el: $('img', 'hn-egg', nests) };
    o.el.src = 'img/fm_egg_' + col + '.webp'; o.el.style.cssText = `left:${NX(i) + (NW - EW) / 2}px;top:${NY(i) + NH - 26 - EW * EH}px;width:${EW}px;z-index:${10 + i}`;
    o.el.addEventListener('pointerdown', (e) => { e.stopPropagation(); tapEgg(o); }); V.eggs.push(o); return o;
  }
  function tapHen(h) {
    if (!V || V.phase !== 0) return;
    if (h.up) { pop(h.el); cluck(); return; }
    h.up = true; cluck(); h.el.classList.add('up'); sayV(T.collect);                 // sie flattert vom Nest ins Stroh am Boden
    const n = V.hens.filter((x) => x.up).length - 1;
    h.el.style.left = clamp(NX(h.i) + (h.i < 5 ? -26 : 44) + (n % 2) * 14, 20, 900) + 'px'; h.el.style.top = 536 - HH + 'px'; h.el.style.zIndex = 60 + n;
    hintLater();
  }
  function tapEgg(o) {
    if (!V || V.phase !== 0 || o.done || (o.hen && !o.hen.up)) return;
    o.done = true; const k = V.got++, me = V.me, p = SLOT(k), ew = BW * 0.118; V.cols.push(o.col); sfx('korb'); bell(660 + k * 20, 0.02, 0.22);
    o.el.classList.add('fly'); o.el.style.left = BX + p[0] * BW - ew / 2 + 'px'; o.el.style.top = BY + p[1] * BW * CH - ew * EH * 0.78 + 'px'; o.el.style.width = ew + 'px'; o.el.style.zIndex = 80;
    setTimeout(() => { if (!live(me)) return; o.el.remove(); eggIn(V.box, k, BW, o.col); if (V.got === V.N) setTimeout(() => { if (live(me)) ask1(me); }, 650); else hintLater(); }, 560);
  }
  // Liegen alle sichtbaren Eier in der Schachtel und fehlen noch welche, kommt nach einer Weile der Hinweis auf die Hühner
  function hintLater() {
    if (!V) return; const me = V.me, g = V.got;
    setTimeout(() => { if (!live(me) || V.phase !== 0 || V.got !== g) return; const left = V.eggs.filter((e) => !e.done); if (left.length && left.every((e) => e.hen && !e.hen.up)) sayV(T.under); }, 2600);
  }
  function ask1(me) {
    V.phase = 1; sayV(T.count); opts.style.display = 'flex';
    numPad(opts, V.N, () => {
      if (!live(me)) return; bell(523, 0.03, 0.3); bell(659, 0.03, 0.4, 0.16);
      if (V.N === 10) { sayV(T.full); setTimeout(() => { if (live(me)) ask3(me); }, 2200); } else setTimeout(() => { if (live(me)) ask2(me); }, 900);
    }, () => { if (!live(me)) return; V.box.querySelectorAll('.fm-ce').forEach((e, k) => { e.classList.remove('cnt'); void e.offsetWidth; e.style.animationDelay = k * 0.34 + 's'; e.classList.add('cnt'); }); });   /* Hilfe: die Eier hüpfen der Reihe nach, zum Mitzählen (keine Zahl) */
  }
  function ask2(me) {
    V.phase = 2; sayV(T.miss); opts.style.display = 'flex';
    numPad(opts, 10 - V.N, () => {
      if (!live(me)) return; bell(523, 0.03, 0.3); bell(659, 0.03, 0.4, 0.16); setTimeout(() => { if (live(me)) ask3(me); }, 900);
    }, () => {                                                       /* Hilfe: die leeren Mulden leuchten der Reihe nach auf */
      if (!live(me)) return; V.box.querySelectorAll('.fm-hole').forEach((e) => e.remove());
      for (let k = V.N; k < 10; k++) { const e = $('i', 'fm-hole', V.box), p = SLOT(k), d = BW * 0.13; e.style.cssText = `left:${p[0] * BW - d / 2}px;top:${p[1] * BW * CH - d / 2}px;width:${d}px;height:${d}px;animation-delay:${(k - V.N) * 0.34}s`; }
    });
  }
  function ask3(me) {                                                 /* zum Schluss rechnen: volle Schachteln und die eigenen Eier */
    const k = 2 + Math.floor(Math.random() * 3); V.phase = 2; sayV(T['more' + k]); opts.style.display = 'flex';
    RW.pad(opts, { num: k * 10 + V.N, help: [`${k} · 10 + ${V.N}`, `${k * 10} + ${V.N}`] }, () => { if (!live(me)) return; bell(523, 0.03, 0.3); bell(659, 0.03, 0.4, 0.16); setTimeout(() => { if (live(me)) finish(me); }, 900); });
  }
  function finish(me) {
    V.phase = 3; opts.style.display = 'none'; opts.innerHTML = ''; FM.st = 1; tnSave(); sync(); sayV(T.bring);
    setTimeout(() => { if (live(me)) closeX(); }, 3000);
  }
  (function watch() { if (V && XO !== 'hen') { V = null; RUN++; } if (XO === 'hen' && !here()) closeX(); requestAnimationFrame(watch); })();

  window.__farm = { homeWhy, homeGo, F, arrive, T, fm: () => (FM = fresh()), fresh, view: () => V, HENS, oma, opa, cow, PAIR, sync, wide: WIDE, free, meSay, omaSay, opaSay, OMX, OMY, OMH, OPX, OPY, OPH, hG };
})();
