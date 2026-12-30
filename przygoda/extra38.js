'use strict';
// ---------- Stadt, Schritt 5: Feuerwehr (Etage 18) ----------
// Der Feuerwehrmann rutscht die Stange herunter und zeigt seine Liste: drei Sorten Material mit je einer Zahl. Das Kind trägt die Sachen
// einzeln aus den Kisten ins Auto (Zählen durch Tun; was sie trägt, hat sie in der Hand). Zu viel? Sache im Auto antippen: sie trägt sie zurück.
// Fertig? Den Feuerwehrmann antippen: er schaut nach. Stimmt eine Zeile nicht, wackelt sie und zeigt die Zahl als Punkte (Menge zur Ziffer,
// die Ziffer stand schon da: die Hilfe verrät nichts Neues). Stimmt alles: Notruf üben (118 wählen), Alarm, Tor auf, das Auto fährt aus
// und kommt zurück. Keine Sterne, kein Fehlerton (Lernen). Jeden Spieltag eine neue Liste; nach zwei Tagen fragt er die Nummer ohne Vorlage
// (sie steht auf der Tafel im Raum: nachschauen statt vorsagen). Baukasten aus extra32.js: window.__x32.FW.
if (window.ST && window.__x32 && window.__x32.FW && MAN.in_fire && MAN.fg_0 && MAN.tn_w_fire && floors[18]) (function () {
  const S = window.ST, FW = window.__x32.FW, F = 18, FL = floors[F], here = () => G.f === F, bell = S.bell, W = (ms) => new Promise((r) => setTimeout(r, ms));
  const KIND = [['fg_1', 'Wąż'], ['fg_4', 'Lampa'], ['fg_3', 'Gaśnica'], ['fg_2', 'Buty'], ['fg_0', 'Hełm']];
  const TM = MAN.fi_truck_back, TW = TM ? 360 : 340, TH = TM ? Math.round(TW * TM.h / TM.w) : 330;   // das Auto von hinten (Bild) oder der rote Kasten als Ersatz
  const FX = TM ? 346 : 372, FY = 662, PX = TM ? [472, 588, 704] : [486, 604, 722], PY = 720, TXC = TM ? 908 : 937, TB = 650, LX = TM ? 735 : 800, LY = 690, CAM = 64, POLE = 128, MAXN = 6;
  const HELLO = 'Cześć! Pomożesz mi załadować wóz?', AGAIN = 'Popatrz jeszcze raz na listę.', ALLIN = 'Wszystko jest! Dziękuję!', CALL1 = 'Teraz ćwiczymy wzywanie pomocy. Numer alarmowy to 112.', CALL2 = 'Pamiętasz numer alarmowy?', LOOK = 'Popatrz na tablicę.', ALARM = 'Alarm! Jedziemy.', DONE = 'Udało się! Pod 112 dzwonimy tylko wtedy, gdy naprawdę potrzebna jest pomoc.';
  FW.KEYS[F] = 'fire';
  FW.place('fire', F, 560, TM ? 132 : 150);
  // ----- Zustand: jeden Spieltag eine neue Liste. ph: 0 beladen, 1 alles da (Notruf üben), 3 Einsatz gefahren
  const today = () => 'g' + ((TN.day && TN.day.n) || 1);
  if (!TN.fire) TN.fire = { d: '', list: [], got: [0, 0, 0], ph: 0, days: 0 };
  const P = TN.fire;
  const fresh = () => {
    if (P.d === today()) return false; if (P.d && P.ph >= 3) P.days = (P.days || 0) + 1;
    const lv = Math.min(2, P.days || 0), lo = lv ? 2 : 1, hi = 3 + lv, ks = [0, 1, 2, 3, 4].sort(() => Math.random() - 0.5).slice(0, 3); let ns;
    do { ns = ks.map(() => lo + Math.floor(Math.random() * (hi - lo + 1))); } while (ns[0] === ns[1] && ns[1] === ns[2]);
    P.d = today(); P.list = ks.map((k, i) => [k, ns[i]]); P.got = [0, 0, 0]; P.ph = 0; tnSave(); return true;
  };
  fresh();
  let CARRY = -1, BACK = false, SCENE = false, RID = 0, HELP = [false, false, false], TRIES = 0, V = '';
  const live = (id) => id === RID && here();
  const sum = () => P.got[0] + P.got[1] + P.got[2];
  const free = () => here() && !G.busy && !(typeof XO !== 'undefined' && XO) && !SCENE;
  // ----- Raum: Tor (schiebt sich nach oben), Alarmlampen, Auto, Kisten, Liste, Feuerwehrmann
  const door = $('div', 'fi-door', FL), doorp = $('div', 'fi-doorp', door); doorp.style.backgroundImage = `url(img/in_fire${WINTER && MAN.in_fire_w ? '_w' : ''}.jpg)`; door.style.backgroundImage = `url(img/st_bg${WINTER ? '_w' : ''}.jpg)`;
  const lamps = $('div', 'fi-lamps', FL); lamps.innerHTML = '<i style="left:370px"></i><i style="left:693px"></i><i style="left:1030px"></i>';
  const truck = $('div', 'fi-truck' + (MAN.fi_truck_back ? ' pic' : ''), FL); truck.style.cssText = `left:${TXC - TW / 2}px;top:${TB - TH}px;width:${TW}px;height:${TH}px`; truck.innerHTML = '<s class="l"></s><s class="w a"></s><s class="w b"></s>';
  const load = $('div', 'fi-load', truck), LW = TM && TM.comp ? (TM.comp[2] - TM.comp[0]) * TW : 252;
  if (TM && TM.comp) load.style.cssText = `left:${TM.comp[0] * TW}px;top:${TM.comp[1] * TH}px;width:${LW}px;height:${(TM.comp[3] - TM.comp[1]) * TH}px`;
  const tz = $('div', 'po-zone', FL); tz.style.cssText = `left:${TXC - TW / 2 + 10}px;top:${TB - TH + 10}px;width:${TW - 20}px;height:${TH - 10}px`; tz.dataset.act = 'fitruck'; tz.dataset.x = LX;
  const crates = PX.map((x, r) => { const c = $('div', 'fi-crate', FL); c.style.cssText = `left:${x - 62}px;top:${PY - 124}px;z-index:${PY}`; c.dataset.act = 'fipile'; c.dataset.x = x; c.dataset.r = r; c.innerHTML = '<i></i><u></u>'; return c; });
  const list = $('div', 'fi-list', FL);
  const man = sp(F, 'tn_w_fire', FX, FY, 430, { z: FY }), mw = 430 * MAN.tn_w_fire.w / MAN.tn_w_fire.h; man.classList.add('fi-man');
  const mz = $('div', 'po-zone', FL); mz.style.cssText = `left:${FX - 80}px;top:${FY - 420}px;width:160px;height:420px`; mz.dataset.act = 'fiman'; mz.dataset.x = FX;
  const hint = $('div', 'fi-hint', FL); hint.style.cssText = `left:${FX}px;top:${FY - 452}px`;
  const hand = $('div', 'fi-hand', gin);
  const manHome = () => { man.style.transition = 'none'; man.style.transform = 'none'; man.style.left = FX - mw / 2 + 'px'; man.style.top = FY - 430 + 'px'; man.style.opacity = 1; man.style.zIndex = FY; };
  /* Einsteigen (Blindtest 3: er war einfach weg): er geht zum Auto, dann seitlich am Auto vorbei nach vorne zur Kabine. Hinter dem Auto sieht man ihn nicht mehr. */
  const SIDE = TXC - TW / 2 - 34, DEEP = 'scale(.6)', DTOP = FY - 430 - 52, IN = TXC - TW / 2 + 110;   /* klein und weiter hinten passt er ganz hinter die rote Rückwand (Kopf und Schuhe schauen nirgends heraus) */
  const manIn = async (id) => {
    man.style.transformOrigin = '50% 100%'; man.style.transition = 'left .9s linear'; man.style.left = SIDE - mw / 2 + 'px'; await W(920); if (!live(id)) return false;
    man.style.zIndex = 600; man.style.transition = 'top .7s linear, transform .7s linear'; man.style.top = DTOP + 'px'; man.style.transform = DEEP; await W(730); if (!live(id)) return false;
    man.style.transition = 'left .55s linear'; man.style.left = IN - mw / 2 + 'px'; await W(580); if (!live(id)) return false;
    man.style.opacity = 0; sfx('autotuer'); return true;
  };
  const manOut = async (id) => {
    man.style.transition = 'none'; man.style.opacity = 1; void man.offsetWidth; await W(60); if (!live(id)) return false;
    man.style.transition = 'left .55s linear'; man.style.left = SIDE - mw / 2 + 'px'; await W(580); if (!live(id)) return false;
    man.style.transition = 'top .7s linear, transform .7s linear'; man.style.top = FY - 430 + 'px'; man.style.transform = 'none'; await W(730); if (!live(id)) return false;
    man.style.zIndex = FY; man.style.transition = 'left .9s linear'; man.style.left = FX - mw / 2 + 'px'; await W(950); return live(id);
  };
  let EXD = '', EX = [];   // die Zahlen auf der Liste sind Rechnungen; sie bleiben gleich, solange der Auftrag gleich bleibt
  function paint() {
    { const k = P.d + JSON.stringify(P.list); if (k !== EXD) { EXD = k; EX = P.list.map(([, n]) => RW.expr(n)); } }
    crates.forEach((c, r) => { c.querySelector('i').style.backgroundImage = `url(img/${KIND[P.list[r][0]][0]}.webp)`; c.classList.toggle('empty', P.ph >= 1); });   /* alles eingeladen: die Kisten sind leer (Blindtest 3: die Sachen standen nach dem Alarm noch da) */
    list.innerHTML = P.list.map(([k, n], r) => `<div class="fi-row${P.ph >= 1 ? ' ok' : ''}${HELP[r] ? ' help' : ''}" data-r="${r}"><i style="background-image:url(img/${KIND[k][0]}.webp)"></i><b>${P.ph >= 1 ? n : EX[r]}</b><span>${HELP[r] ? '<s></s>'.repeat(n) : ''}</span><u>✓</u></div>`).join('') + '<div class="fi-118">🔥 Numer alarmowy <b>112</b></div>';
    list.classList.toggle('done', P.ph >= 3);
    load.innerHTML = P.list.map(([k], r) => `<div class="fi-lrow" data-act="fiback" data-x="${LX}" data-r="${r}">${`<i style="background-image:url(img/${KIND[k][0]}.webp)${TM ? ';width:' + Math.min(48, Math.floor((LW - 6 - 2 * (P.got[r] - 1)) / Math.max(1, P.got[r]))) + 'px' : ''}"></i>`.repeat(P.got[r])}</div>`).join('');
    truck.classList.toggle('shut', P.ph >= 1);
    hand.style.display = CARRY >= 0 ? 'block' : 'none'; if (CARRY >= 0) hand.style.backgroundImage = `url(img/${KIND[P.list[CARRY][0]][0]}.webp)`;
    const h = SCENE || P.ph >= 3 ? '' : P.ph === 1 ? '📞' : sum() > 0 ? '📋' : ''; hint.textContent = h; hint.style.display = h ? 'block' : 'none';
  }
  const say = (t, ms) => FW.say(F, FX - 106, FY - 436, t, false, ms);
  // ----- Tragen: Kiste -> Auto, oder vom Auto zurück in die Kiste. Ein Tipp woandershin bricht nur den Weg ab; was sie hält, bleibt in der Hand.
  const atTruck = () => { G.face = 1; if (CARRY < 0 || P.ph !== 0 || !here()) return; const r = CARRY; CARRY = -1; BACK = false; P.got[r] = Math.min(MAXN, P.got[r] + 1); HELP = [false, false, false]; tnSave(); paint(); sfx('kloetze'); FW.pop(load.children[r]); };
  ACT.fipile = (x, el) => {
    if (!free() || P.ph !== 0) return; const r = +el.dataset.r;
    walkTo(PX[r] - 60, 706, () => {
      G.face = 1; if (!here() || P.ph !== 0) return;
      if (CARRY === r && BACK) { CARRY = -1; BACK = false; paint(); sfx('kloetze', { v: 0.7 }); return; }       // zurückgelegt
      if (P.got[r] >= MAXN) { FW.pop(load.children[r]); return; }                                       // mehr passt nicht ins Fach
      CARRY = r; BACK = false; paint(); sfx('korb'); FW.pop(crates[r]);
      walkTo(LX, LY, atTruck);
    });
  };
  ACT.fitruck = () => { if (!free()) return; if (CARRY >= 0 && P.ph === 0) walkTo(LX, LY, atTruck); else FW.pop(list); };
  ACT.fiback = (x, el) => {
    if (!free() || P.ph !== 0) return; const r = +el.dataset.r; if (CARRY >= 0) { walkTo(LX, LY, atTruck); return; }
    walkTo(LX, LY, () => {
      G.face = 1; if (!here() || P.ph !== 0 || CARRY >= 0 || P.got[r] <= 0) return;
      P.got[r]--; CARRY = r; BACK = true; HELP = [false, false, false]; tnSave(); paint(); sfx('korb');
      walkTo(PX[r] - 60, 706, () => { G.face = 1; if (CARRY === r && BACK) { CARRY = -1; BACK = false; paint(); sfx('kloetze', { v: 0.7 }); } });
    });
  };
  // ----- Nachschauen: stimmt jede Zeile?
  function check() {
    const bad = P.list.map(([, n], r) => P.got[r] !== n);
    if (bad.some(Boolean)) { HELP = bad; paint(); list.querySelectorAll('.fi-row.help').forEach((e) => FW.pop(e)); say(AGAIN); return; }
    P.ph = 1; HELP = [false, false, false]; tnSave(); paint(); say(ALLIN); bell(523, 0.03, 0.35); bell(659, 0.03, 0.45, 0.14); bell(784, 0.03, 0.5, 0.28);
    const id = RID; setTimeout(() => { if (live(id) && free() && P.ph === 1) phone(); }, 2100);
  }
  ACT.fiman = () => {
    if (!free()) return;
    if (CARRY >= 0 && P.ph === 0) { const r = CARRY; if (BACK) walkTo(PX[r] - 60, 706, () => { G.face = 1; if (CARRY === r && BACK) { CARRY = -1; BACK = false; paint(); sfx('kloetze', { v: 0.7 }); } }); else walkTo(LX, LY, atTruck); return; }   // erst fertig tragen, dann schaut er nach
    walkTo(FX + 150, 690, () => { G.face = -1; if (!free()) return; if (P.ph >= 3) say(DONE); else if (P.ph === 1) phone(); else if (sum() === 0) say(HELLO); else check(); });
  };
  // ----- Notruf üben: Telefon mit Tasten (drei Ziffern, darum nicht das Zahlenfeld mit zwei Stellen)
  const fiv = xView('fiv', '<img class="ka-lady" src="img/tn_w_fire.webp"><div class="ka-say"></div><div class="fi-card"></div><div class="fi-phone"><div class="fi-disp"></div><div class="fi-keys"></div></div>');
  const q = (s) => fiv.querySelector(s), disp = q('.fi-disp');
  const sayV = (t) => { const e = q('.ka-say'); e.textContent = ''; e.textContent = t; };
  const showV = () => { disp.textContent = V || ' '; };
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'del', '0', 'call'].forEach((k) => {
    const b = $('div', 'fi-k' + (k === 'del' ? ' del' : k === 'call' ? ' call' : ''), q('.fi-keys')); b.textContent = k === 'del' ? '⌫' : k === 'call' ? '📞' : k; b.dataset.k = k;
    b.addEventListener('pointerdown', (e) => { e.stopPropagation(); press(k); });
  });
  let LOCK = false;
  function press(k) {
    if (LOCK || XO !== 'fire') return;
    if (k === 'del') { V = V.slice(0, -1); showV(); return; }
    if (k !== 'call') { if (V.length >= 3) { FW.pop(disp); return; } V += k; showV(); bell(440 + 30 * (+k), 0.015, 0.12); return; }
    if (!V) { FW.pop(disp); return; }
    if (V === '112') {
      LOCK = true; disp.classList.add('ok'); bell(523, 0.03, 0.3); bell(659, 0.03, 0.4, 0.14);
      setTimeout(() => { LOCK = false; if (XO === 'fire') closeX(); setTimeout(() => { if (here()) alarm(); }, 700); }, 1100);
      return;
    }
    TRIES++; disp.classList.remove('no'); void disp.offsetWidth; disp.classList.add('no'); V = ''; setTimeout(showV, 450);
    if ((P.days || 0) >= 2 && TRIES >= 2) { LOCK = true; setTimeout(() => { LOCK = false; if (XO === 'fire') closeX(); setTimeout(() => { if (here()) { say(LOOK); FW.pop(list); } }, 700); }, 700); }
  }
  function phone() {
    if (!free() || P.ph !== 1) return;
    xOpen('fire', fiv, FX + 150, () => { V = ''; TRIES = 0; LOCK = false; disp.classList.remove('ok', 'no'); showV(); const know = (P.days || 0) >= 2; q('.fi-card').innerHTML = '🔥<b>' + (know ? '?' : '112') + '</b><small>Numer alarmowy</small>'; sayV(know ? CALL2 : CALL1); });
  }
  // ----- Alarm: Lampen blinken, er steigt ein, das Tor geht auf, das Auto fährt aus und kommt wieder
  async function alarm() {
    if (SCENE || P.ph !== 1) return; const id = ++RID; SCENE = true; paint();
    lamps.classList.add('on'); sfx('schulglocke', { r: 1.1 });
    say(ALARM, 2300); await W(1500);   /* die Blase geht weg, wenn er einsteigt (sonst hing sie über dem leeren Platz) */ if (!live(id)) return;
    if (!(await manIn(id))) return; await W(350); if (!live(id)) return;
    door.classList.add('up'); sfx('garagentor'); await W(1700); if (!live(id)) return;
    truck.classList.add('go'); sfx('martinshorn');
    await W(2300); if (!live(id)) return; truck.classList.add('away'); lamps.classList.remove('on'); P.ph = 3; tnSave();   // erst jetzt gilt der Einsatz als gefahren: wer vorher hinausgeht, darf noch einmal anrufen
    await W(9000); if (!live(id)) return;
    truck.classList.remove('away'); await W(350); if (!live(id)) return; truck.classList.remove('go'); await W(2400); if (!live(id)) return;
    door.classList.remove('up'); sfx('garagentor'); await W(1700); if (!live(id)) return;
    if (!(await manOut(id))) return;
    SCENE = false; paint(); say(DONE); bell(523, 0.03, 0.35); bell(659, 0.03, 0.45, 0.14);
  }
  // ----- Begrüssung: er rutscht die Stange herunter
  async function slide() {
    const id = ++RID; man.style.transition = 'none'; man.style.left = POLE - mw / 2 + 'px'; man.style.top = -440 + 'px'; man.style.opacity = 1; man.style.zIndex = 600; void man.offsetWidth;
    await W(500); if (!live(id)) return; man.style.transition = 'top 1.05s cubic-bezier(.5,0,.9,.6)'; man.style.top = 548 - 430 + 'px'; sfx('stange');
    await W(1150); if (!live(id)) return; man.style.transition = 'left .95s linear, top .95s linear'; man.style.left = FX - mw / 2 + 'px'; man.style.top = FY - 430 + 'px'; man.style.zIndex = FY;
    await W(1000); if (!live(id)) return; if (free()) say(P.ph === 1 ? ALLIN : HELLO); paint();
  }
  const reset = () => { RID++; SCENE = false; CARRY = -1; BACK = false; HELP = [false, false, false]; LOCK = false; lamps.classList.remove('on'); door.classList.remove('up'); truck.classList.remove('go', 'away'); manHome(); paint(); };
  FW.onIn.fire = () => { reset(); fresh(); paint(); if (P.ph < 3) slide(); };
  let was = here();
  setInterval(() => { const h = here(); if (was && !h) reset(); was = h; if (!h && fresh()) paint(); }, 500);
  (function cam() { if (here()) { if (!(typeof XO !== 'undefined' && XO)) camX = CAM; if (G.tx < CAM + 70) G.tx = CAM + 70; if (G.tx > CAM + 964) G.tx = CAM + 964; } requestAnimationFrame(cam); })();   // das Bild steht fest: Stange links und Auto rechts sind beide im Blick
  manHome(); paint();
  window.__x38 = { P, KIND, PX, LX, carry: () => CARRY, scene: () => SCENE, help: () => HELP.slice(), v: () => V, press, phone, alarm, today, paint };
})();
