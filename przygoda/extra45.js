'use strict';
// ---------- Bauernhof, ganzer Hof (Version 2): Hofladen, Omas Küche, "Opa ruft" (Opa sagt, was als Nächstes ansteht), Opas Auto ----------
// Hofladen und Kuchenbacken sind Arbeiten: Sterne einmal pro Spieltag. Rechnen auf dem Zahlenfeld, die Hilfe zeigt Punkte zum Zählen.
// An manchen Spieltagen ruft Oma an: dann holt Opa sie an der Haltestelle beim Haus mit dem Auto ab (gratis). Sonst fährt der Bus (2 Sterne).
if (window.__fk && MAN.fm_c_laden && MAN.fm_scale) (function () {
  const K = window.__fk, FA = window.__farm, F = FA.F, FL = floors[F], S = window.ST, FW = window.__x32.FW, bell = S.bell, pop = FW.pop, T = K.T;
  const here = () => G.f === F, R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const shuf = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const FM = () => FA.fm(), dn = () => { const m = FM(); if (!m.dn) m.dn = {}; return m.dn; };
  const good = () => { bell(523, 0.03, 0.3); bell(659, 0.03, 0.4, 0.16); };
  const speak = (t) => { if (typeof voPlay === 'function') voPlay(t); };

  // ===================== 10. Hofladen: abwiegen und Rückgeld (Arbeit, 2 Sterne) =====================
  const PR = { apple: ['fm_cr_apple', 'jabłek', 4, 4], potato: ['fm_cr_potato', 'ziemniaków', 3, 5], carrot: ['fm_cr_carrot', 'marchewek', 2, 5] };   /* Bild, Wort, Franken pro Kilo, höchstens so viele Kilo */
  Object.assign(T, { sd1: 'Zważ: dotknij właściwej skrzynki.', sd_no: 'Jeszcze się nie zgadza.', sd_sum: 'Ile to kosztuje razem?', sd_q20: 'Oto 20 złotych. Ile reszty wydasz?', sd_q50: 'Oto 50 złotych. Ile reszty wydasz?', sd_bye: 'Dziękuję! Do widzenia.', sd_end: 'Obsłużyłaś już wszystkich klientów.' });
  Object.keys(PR).forEach((p) => { for (let n = 1; n <= PR[p][3]; n++) T['sdo_' + p + n] = 'Poproszę ' + n + ' kg ' + PR[p][1] + '.'; });
  K.SD = { crate: [[100, 642, 150], [260, 642, 150], [420, 642, 150]], scale: [884, 642, 220], disp: [809, 543, 150, 52], bag: [884, 448, 100], cust: [640, 742] };
  (function () {
    const V = K.view('stand', K.WB('fm_c_laden'), 250); let me = 0, left = 0, cust = null, want = null, on = { p: null, kg: 0 }, scale, disp, bag, tag = null, ph = 0, price = null, dots = null, who = [];
    const CU = ['tn_ev_woman', WINTER && MAN.tn_nb_lady_w ? 'tn_nb_lady_w' : 'tn_nb_lady'].filter((n) => MAN[n]);   /* nur Erwachsene: das Kind aus der Strasse schaut traurig, das passt nicht in den Laden */
    const show = () => { disp.textContent = on.kg ? on.kg + ' kg' : '0 kg'; bag.style.opacity = on.kg ? 1 : 0; if (tag) { tag.style.opacity = on.kg ? 1 : 0; if (on.p) tag.src = 'img/' + PR[on.p][0] + '.webp'; } V.setOk(ph === 1 && on.kg ? check : null); };
    function start() {
      me = V.reset(); left = 3; who = shuf(CU); on = { p: null, kg: 0 }; ph = 0; const D = K.SD, fr = V.front;
      Object.keys(PR).forEach((p, i) => { const c = K.tap(K.img(fr, PR[p][0], D.crate[i][0], D.crate[i][1], D.crate[i][2]), () => {
        if (ph !== 1 || !V.live(me)) return; pop(c); sfx('korb'); if (on.p !== p) on = { p, kg: 1 }; else if (on.kg < 9) on.kg++; else K.shake(scale); show();
      }); });
      scale = K.tap(K.img(fr, 'fm_scale', D.scale[0], D.scale[1], D.scale[2]), less); bag = K.tap(K.img(fr, 'fm_pbag', D.bag[0], D.bag[1], D.bag[2]), less); bag.style.opacity = 0; tag = K.img(fr, PR.apple[0], D.bag[0], D.bag[1] - 22, 62); tag.style.opacity = 0; tag.style.zIndex = 3;   /* kleines Bild auf der Tüte: was liegt auf der Waage */
      disp = $('div', 'sd-disp', fr); disp.style.cssText = `left:${D.disp[0]}px;top:${D.disp[1]}px;width:${D.disp[2]}px;height:${D.disp[3]}px`;
      price = $('div', 'sd-price', V.v); dots = $('div', 'sd-dots', V.v); show(); next();
    }
    function less() { if (ph !== 1 || !V.live(me) || !on.kg) return; on.kg--; if (!on.kg) on.p = null; sfx('korb', { v: 0.7 }); show(); }
    function next() {
      price.innerHTML = ''; dots.innerHTML = ''; V.padOff(); on = { p: null, kg: 0 }; show();
      if (!left) { dn().stand = 1; tnSave(); K.pay('stand', 2, V); K.sync(); V.say(T.sd_end); V.later(me, 3600, closeX); return; }
      left--; const n = who[left % who.length], m = MAN[n], H = /child/.test(n) ? 400 : 560, w = H * m.w / m.h, p = shuf(Object.keys(PR))[0], kg = R(2, PR[p][3]);
      want = { p, kg, cost: kg * PR[p][2], t: T['sdo_' + p + kg] };
      if (cust) cust.remove(); cust = K.img(V.st, n, K.SD.cust[0] + 300, K.SD.cust[1], w, 'tap'); cust.style.opacity = 0; cust.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (ph === 1 && V.live(me)) { pop(cust); V.say(want.t, 'cust'); speak(want.t); } });
      V.later(me, 60, () => { cust.style.opacity = 1; K.move(cust, K.SD.cust[0], K.SD.cust[1]); });
      V.later(me, 900, () => { ph = 1; V.say(want.t, 'cust'); show(); });
    }
    function check() {
      if (ph !== 1 || !V.live(me)) return;
      if (on.p !== want.p || on.kg !== want.kg) { K.shake(scale); V.setOk(null); V.say(T.sd_no, 'cust'); V.later(me, 2400, () => { if (ph === 1) { V.say(want.t, 'cust'); speak(want.t); show(); } }); return; }
      ph = 2; V.setOk(null); good(); const pk = PR[want.p][2], nt = RW.lv() < 4 ? 20 : 50, w = want;   /* zuerst Kilo mal Preis, dann das Rückgeld */
      price.innerHTML = '<span>1 kg ' + PR[w.p][1] + ': ' + pk + ' zł</span><span class="q">' + w.kg + ' kg: ? zł</span>'; V.say(T.sd_sum);
      const pad = (t, ok) => { V.opts.style.display = 'flex'; RW.pad(V.opts, t, ok); };
      pad({ num: w.cost, help: [w.kg + ' · ' + pk, Array(w.kg).fill(pk).join(' + ')] }, () => {
        if (!V.live(me)) return; good(); V.padOff(); price.innerHTML = '<span>' + w.kg + ' kg ' + PR[w.p][1] + ': ' + w.cost + ' zł</span>';
        V.later(me, 1500, () => {
          ph = 3; price.innerHTML += '<span>💵 ' + nt + ' zł</span>'; V.say(T['sd_q' + nt], 'cust');
          pad({ num: nt - w.cost, help: [w.cost + ' + ? = ' + nt] }, () => { if (!V.live(me)) return; good(); V.padOff(); ph = 4; V.say(T.sd_bye, 'cust'); V.later(me, 2600, () => { cust.style.opacity = 0; K.move(cust, K.SD.cust[0] - 300, K.SD.cust[1]); V.later(me, 700, next); }); });
        });
      });
    }
    K.standStation = { V, start };
  })();

  // ===================== 11. Omas Küche: Apfelkuchen nach Rezept (Arbeit, 2 Sterne) =====================
  Object.assign(T, {
    ck0: 'Babcia najpierw potrzebuje jajek.', ck1: 'Pieczemy szarlotkę. Popatrz na przepis i dodaj wszystko do miski.', ck2: 'Popatrz jeszcze raz na przepis.', ck3: 'Wymieszaj ciasto: dotykaj łyżki.',
    ck4: 'Teraz ciasto trafia do piekarnika.', ck5: 'Mmm, szarlotka pachnie! Dziękuję za pomoc.', ck6: 'Ciasto na dziś jest upieczone.',
  });
  K.CK = { ing: [[120, 636, 52], [226, 636, 66], [352, 640, 120], [800, 640, 96], [920, 640, 100]], bowl: [580, 656, 250], row: [330, 404], note: [22, 96, 262], oven: [104, 360, 150, 124], spoon: [654, 606, 58] };
  (function () {
    const V = K.view('cake', K.WB('fm_c_kueche')); let me = 0, ph = 0, need = [], got = [], row, note, bowl, spoon, stir = 0;
    const ING = [['fm_egg_w', (n) => n + plN(n, ' jajko', ' jajka', ' jajek')], ['fm_f_apple', (n) => n + plN(n, ' jabłko', ' jabłka', ' jabłek')], ['fm_butter', (n) => n + plN(n, ' kostka masła', ' kostki masła', ' kostek masła')], ['fm_flour', (n) => n + plN(n, ' szklanka mąki', ' szklanki mąki', ' szklanek mąki')], ['fm_jug', (n) => n + plN(n, ' szklanka mleka', ' szklanki mleka', ' szklanek mleka')]];
    function paint() {
      row.innerHTML = ''; got.forEach((n, i) => { for (let k = 0; k < n; k++) { const im = $('img', '', row); im.src = 'img/' + ING[i][0] + '.webp'; im.style.height = '40px'; if (k === n - 1) im.style.marginRight = '14px'; im.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (ph !== 1 || !V.live(me)) return; got[i]--; sfx('kloetze', { v: 0.6 }); paint(); }); } });
      V.setOk(ph === 1 && got.some(Boolean) ? check : null);
    }
    function start() {
      me = V.reset(); ph = 0; stir = 0; const C = K.CK, r = [R(2, 4), R(2, 5), 1, R(1, 3), R(1, 2)]; need = r; got = [0, 0, 0, 0, 0];
      if (dn().cake) { K.img(V.st, 'fm_cake', C.bowl[0], C.bowl[1], 270); V.say(T.ck6); return; }
      note = $('div', 'fv-note', V.st); note.style.cssText = `left:${C.note[0]}px;top:${C.note[1]}px;width:${C.note[2]}px`; note.innerHTML = '<h4>Szarlotka</h4>' + ING.map((g, i) => `<div><img src="img/${g[0]}.webp">${g[1](r[i])}</div>`).join('');
      bowl = K.img(V.st, 'fm_bowl', C.bowl[0], C.bowl[1], C.bowl[2]); row = $('div', 'fv-row', V.st); row.style.cssText = `left:${C.row[0]}px;top:${C.row[1]}px`;
      ING.forEach((g, i) => { const e = K.tap(K.img(V.st, g[0], C.ing[i][0], C.ing[i][1], C.ing[i][2]), () => { if (ph !== 1 || !V.live(me)) return; if (got[i] >= 9) { K.shake(e); return; } pop(e); got[i]++; sfx('kloetze', { v: 0.7 }); paint(); }); });
      ph = 1; paint(); V.say(T.ck1, 'oma');
    }
    function check() {
      if (ph !== 1 || !V.live(me)) return;
      if (need.some((n, i) => got[i] !== n)) { note.classList.remove('no'); void note.offsetWidth; note.classList.add('no'); tone(196, 0.16, 'triangle', 0.05); V.say(T.ck2, 'oma'); return; }
      ph = 2; V.setOk(null); good(); const C = K.CK; row.innerHTML = ''; V.st.querySelectorAll('.fv-i.tap').forEach((e) => { e.classList.remove('tap'); e.style.pointerEvents = 'none'; });
      spoon = K.tap(K.img(V.st, 'fm_spoon', C.spoon[0], C.spoon[1], C.spoon[2]), () => {
        if (ph !== 2 || !V.live(me)) return; stir++; spoon.classList.remove('stir'); void spoon.offsetWidth; spoon.classList.add('stir'); sfx('ruehren');
        if (stir >= 6) { ph = 3; spoon.classList.remove('tap'); good(); V.say(T.ck4, 'oma'); V.later(me, 2600, bake); }
      }); spoon.style.transformOrigin = '50% 90%'; V.say(T.ck3);
    }
    function bake() {
      const C = K.CK; bowl.style.opacity = 0; spoon.style.opacity = 0; const ov = $('div', 'ck-oven', V.st); ov.style.cssText = `left:${C.oven[0]}px;top:${C.oven[1]}px;width:${C.oven[2]}px;height:${C.oven[3]}px`; void ov.offsetWidth; ov.classList.add('on');
      sfx('ofentuer');
      V.later(me, 4200, () => { ov.classList.remove('on'); sfx('ping'); K.img(V.st, 'fm_cake', C.bowl[0], C.bowl[1], 270); ph = 4; dn().cake = 1; tnSave(); K.pay('cake', 2, V); K.sync(); V.say(T.ck5, 'oma'); V.later(me, 6500, closeX); });
    }
    K.cakeStation = { V, start };
  })();

  K.station({ k: 'stand', ic: '🧺', zone: [2728, 165, 272, 300], wx: 2864, by: 128, V: K.standStation.V, start: K.standStation.start, done: () => !!dn().stand });
  K.station({ k: 'cake', ic: '🍰', zone: [1004, 208, 90, 228], wx: 1049, by: 172, V: K.cakeStation.V, start: K.cakeStation.start, done: () => !!dn().cake, can: () => (FM().st === 2 ? '' : T.ck0) });
  K.sync();

  // ===================== "Opa ruft": Opa sagt, welche Arbeit als Nächstes ansteht, und ihr Abzeichen leuchtet =====================
  Object.assign(T, {
    n_goat: 'Koza uciekła! Zaprowadź ją z powrotem do zagrody.', n_eggs: 'Babcia czeka na jajka z kurnika.', n_milk: 'Krowę trzeba wydoić.', n_feed: 'Zwierzęta są głodne. Wózek z paszą stoi przy oborze.',
    n_stall: 'Zagrodę kozy trzeba posprzątać.', n_dry: 'Ogród potrzebuje wody.', n_ripe: 'W ogrodzie dojrzały warzywa.', n_sow: 'W ogrodzie możesz coś posiać.', n_stand: 'W sklepiku czekają klienci.',
    n_cake: 'Babcia chce upiec z tobą ciasto.', n_done: 'Cała praca zrobiona. Dziękuję ci za pomoc!',
  });
  const henBadge = () => [...FL.querySelectorAll('.fm-badge')].find((b) => b.style.left === '742px');
  K.nextJob = function () {
    if (dn().goat) return ['goat', T.n_goat];
    if (FM().st < 2) return ['eggs', T.n_eggs];
    if (!dn().milk) return ['milk', T.n_milk]; if (!dn().feed) return ['feed', T.n_feed]; if (!dn().stall) return ['stall', T.n_stall];
    if (!WINTER && K.gardenState) { const g = K.gardenState(); if (g.ripe) return ['garden', T.n_ripe]; if (g.dry) return ['garden', T.n_dry]; if (!g.planted) return ['garden', T.n_sow]; }
    if (!dn().stand) return ['stand', T.n_stand]; if (!dn().cake) return ['cake', T.n_cake];
    return null;
  };
  let glowT = 0;
  ACT.fmopa = () => walkTo(FA.OPX + 138, 676, () => {
    if (!FA.free()) return; G.face = -1; const j = K.nextJob(), m = FM();
    if (!j) { m.opa = (m.opa || 0) + 1; tnSave(); FA.opaSay(m.opa % 3 === 1 ? T.n_done : m.opa % 3 === 2 ? FA.T.hen : FA.T.cow, 5600); return; }
    FA.opaSay(j[1], 5600); FL.querySelectorAll('.fm-badge.glow').forEach((b) => b.classList.remove('glow'));
    const b = j[0] === 'eggs' ? henBadge() : j[0] === 'goat' ? null : K.ST[j[0]] && K.ST[j[0]].badge; if (b) { b.classList.add('glow'); clearTimeout(glowT); glowT = setTimeout(() => b.classList.remove('glow'), 12000); }
  });
  const bus0 = ACT.fmbus; ACT.fmbus = function () { if (here() && dn().goat) { FA.meSay(T.s8); return; } return bus0.apply(this, arguments); };   /* erst die Ziege, dann der Bus */
  const arr0 = FA.arrive; FA.arrive = function () { TN.farmSeen = (TN.day && TN.day.n) || 1; tnSave(); return arr0.apply(this, arguments); };
  if (here() && !TN.farmSeen) { TN.farmSeen = (TN.day && TN.day.n) || 1; tnSave(); }
})();

// ===================== Oma ruft an: Opa holt sie mit dem Auto an der Haltestelle beim Haus ab (gratis) =====================
(function () {
  const S = window.ST, X = window.__x29, B = window.__x35, FA = window.__farm; if (!S || !X || !X.kit || !B || !B.STOPS.length || !FA || !FA.wide || !MAN.fm_car || typeof TN === 'undefined') return;
  const Kx = X.kit, wait = Kx.wait, st = B.STOPS.slice().sort((a, b) => a.x - b.x)[0],   /* die Haltestelle beim Haus ist die erste von links */
     dayN = () => (TN.day && TN.day.n) || 1, night = () => typeof NIGHT !== 'undefined' && NIGHT;
  const TXT = 'Przyjedziesz do nas na wieś? Dziadek przyjedzie po ciebie autem.', HI = 'Cześć! Wsiadaj, jedziemy na wieś.';
  /* Oma ruft an: beim allerersten Mal und danach an jedem dritten Spieltag, am Nachmittag (nach der Schule), solange sie heute noch nicht auf dem Hof war */
  const callDay = () => (window.__opaDay ? window.__opaDay() : !TN.farmSeen || dayN() % 3 === 0) && TN.farmSeen !== dayN() && TN.day && TN.day.ph >= 1 && !night();   /* mit den Wochentagen (extra49.js) ruft Oma am Samstag an */
  const sign = $('div', 'fm-opasign', st.el.parentNode); sign.innerHTML = '<b>🚗</b>'; sign.dataset.act = 'fmcar'; sign.dataset.x = st.x;
  const call = $('div', 'day-call fm-call', stage); let callT = 0;
  setInterval(() => {
    const on = callDay(); sign.classList.toggle('on', on); if (!on || TN.farmCall === dayN()) return;
    if (!((G.f >= 0 && G.f <= 3) || G.f === S.F) || G.busy || window.EVON || (typeof XO !== 'undefined' && XO) || document.querySelector('.day-call.on') || (typeof CK !== 'undefined' && CK)) return;
    TN.farmCall = dayN(); tnSave(); call.innerHTML = '<small>Babcia dzwoni:</small>' + TXT; call.classList.add('on'); clearTimeout(callT); callT = setTimeout(() => call.classList.remove('on'), 6500);
    (typeof voAfter === 'function' ? voAfter : setTimeout)(() => { if (typeof voPlay === 'function') voPlay(TXT); }, 350); tone(880, 0.12, 'sine', 0.07); tone(1047, 0.12, 'sine', 0.07, 0.16); tone(880, 0.12, 'sine', 0.07, 0.5); tone(1047, 0.12, 'sine', 0.07, 0.66);
  }, 1500);
  const hide = async (on) => { girl.style.transition = dog.style.transition = 'opacity .45s'; girl.style.opacity = dog.style.opacity = on ? '0' : ''; sfx('autotuer'); await wait(on ? 700 : 800); if (!on) girl.style.transition = dog.style.transition = ''; };
  X.EV.opacar = {
    quiet: true, car: true, ok: () => false,
    run: async (c) => {
      c.stay = true; G.face = 1; await wait(400);
      const car = await Kx.carCome('fm_car', 500, 0.5, G.x + 20);
      if (Math.abs(car.x + car.w * 0.5 - G.x) > 400) { car.evStop = null; return; }
      await Kx.say(Kx.drv(car), HI);
      await Kx.walk(Math.max(S.BSEG[S.segOf(G.x)][0] + 20, Math.min(S.BSEG[S.segOf(G.x)][1] - 20, car.x + car.w * 0.5)), S.BY1); G.busy = true; await hide(true);
      car.evStop = null; await wait(1700); fade.classList.add('on'); await wait(500);
      girl.style.opacity = dog.style.opacity = ''; girl.style.transition = dog.style.transition = ''; G.busy = false; FA.arrive(); await wait(900);
    },
  };
  ACT.fmcar = () => {
    if (G.busy || window.EVON || !callDay()) return;
    S.stGoTo(st.x + 66, 436, () => { if (G.busy || window.EVON || G.f !== S.F || Math.abs(G.x - st.x - 66) > 30 || !callDay()) return; X.run('opacar', Object.assign(X.ctx(), { stop: st })); });
  };
  window.__fcar = { callDay, sign, call, TXT, HI };
})();
