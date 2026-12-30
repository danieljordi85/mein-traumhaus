/* Planetarium: der erste Ausflug der Klasse (nur Abenteuer-Fassung). Daniels Wunsch vom 13.12.2026: "Ein Planetarium brauchen wir definitiv noch."
   Ablauf: Ab Stufe 6 von "klein starten" (extra50.js, drei Schulstunden) hängt im Schulzimmer der Ausflugs-Zettel an der Wandtafel.
   Tippt sie ihn an, fragt die Lehrerin, ob sie mitkommt. Bei Ja fährt die Klasse mit dem Reisecar zum Planetarium (Etage 23: Vorplatz).
   Durch die Glastüre geht es in die Halle (Etage 24) mit den Stationen und der Türe zur Kuppel. Der Reisecar auf dem Vorplatz fährt zurück zur Schule.
   Nein sagen oder den Zettel hängen lassen ist immer möglich: die Einladung bleibt. Ein Ausflug pro Spieltag.
   Die Stationen selbst baut extra52.js und meldet sie hier an (window.__pl.reg). Lernen und Spiel: keine Sterne, das Ergebnis ist sichtbar.
   Braucht: extra50.js (__ks), extra32.js (FW: Sprechblase), extra41.js (Frage mit Ja / Nein), extra19.js (Schulzimmer). Bilder: process51.py. */
(function () {
  if (typeof TN === 'undefined' || !MAN.pl_halle0 || !MAN.ks_car || !floors[24] || !window.__ks || !window.__x32 || !window.__x32.FW) return;
  const KS = window.__ks, FW = window.__x32.FW, say = FW.say, hush = FW.hush, pop = FW.pop, ASK = window.__x41 && window.__x41.ask, X36 = window.__x36 || null;
  const FC = 4, FY = 5, FO = 23, FH = 24, WIN = typeof WINTER !== 'undefined' && WINTER, W = WIN ? 'w' : '';
  const dayN = () => (TN.day && TN.day.n) || 1;
  if (!TN.pl || typeof TN.pl !== 'object' || !TN.pl.d) TN.pl = { d: {}, n: 0, chart: 0, day: 0 };   // d: fertige Stationen, n: Besuche, chart: Sternkarte, day: Spieltag des letzten Ausflugs
  const PL = TN.pl, keep = () => tnSave();
  const speak = (t) => (typeof voAfter === 'function' ? voAfter : setTimeout)(() => { if (typeof voPlay === 'function') voPlay(t); }, 350);
  const T = {
    ask: 'Wir fahren ins Planetarium! Kommst du mit?',
    today: 'Der nächste Ausflug ist an einem anderen Tag.',
    hello: 'Willkommen im Planetarium! Schau dir alles in Ruhe an.',
    dome: 'Wenn du genug gesehen hast, komm in die Kuppel.',
    back: 'Möchtest du zurück zur Schule fahren?',
    note: 'Schau mal, an der Tafel hängt etwas Neues.',
  };
  const open = () => KS.off() || KS.open('trip');
  const free = () => !G.busy && !(typeof XO !== 'undefined' && XO);
  const hot = (f, l, t, w, h, act, x) => { const e = $('div', 'pl-hot', floors[f]); e.style.cssText = `left:${l}px;top:${t}px;width:${w}px;height:${h}px`; e.dataset.act = act; e.dataset.x = x; return e; };

  // ----- die Fahrt: der Reisecar fährt durchs Land (kurz), dann sind sie da
  const rideEl = $('div', 'pl-ride' + (WIN ? ' w' : ''), stage);
  rideEl.innerHTML = '<div class="hl a"></div><div class="hl b"></div><div class="rd"></div><img src="img/ks_car' + (WIN ? '_w' : '') + '.webp" alt="">';
  rideEl.addEventListener('pointerdown', (e) => e.stopPropagation());
  function ride(back, f, x, then) {
    if (G.busy) return; G.busy = true; hush();
    rideEl.classList.toggle('back', !!back); rideEl.classList.add('on');
    sfx('bus', { d: 2.4 }); sfx('hupe', { w: 0.3, v: 0.5 });
    setTimeout(() => { G.busy = false; tnGo(f, x, () => { setTimeout(() => rideEl.classList.remove('on'), 150); if (then) then(); }); }, 2700);
  }

  // ----- Schulzimmer: der Zettel an der Wandtafel
  const note = sp(FC, 'ks_zettel', 806, 268, 156, { act: 'plnote', z: 6 });   /* über der Tipp-Fläche der Wandtafel (z 5), sonst fängt die Tafel den Finger (Testrunde 1, A1) */ note.classList.add('pl-note');
  const teachSay = (t, ms) => { say(FC, 1010, WALL + 52 - 404 - 16, t, false, ms || 4200); speak(t); };
  function goTrip() { PL.day = dayN(); PL.n = (PL.n || 0) + 1; keep(); ride(false, FO, 520, () => { G.face = 1; }); }
  ACT.plnote = (x) => {
    if (typeof tnSeatUp === 'function') tnSeatUp();
    walkTo(x + 70, 664, () => {
      G.face = -1; pop(note);
      if (PL.day === dayN()) { teachSay(T.today); return; }
      if (!ASK) { goTrip(); return; }
      const pic = $('img', '', null); pic.src = 'img/ks_zettel.webp'; pic.alt = ''; pic.style.cssText = 'height:170px;display:block;margin:0 auto';
      ASK({ pic, q: T.ask, yes: ['🚌', 'Ja'], no: ['✕', 'Nein'], ms: 15000, then: (v) => { if (v && G.f === FC && free()) goTrip(); } });
    });
  };

  // ----- Vorplatz (23): Reisecar links, Glastüre in der Mitte, zwei Kinder aus der Klasse
  if (WIN) floors[FO].querySelectorAll('.panel img').forEach((im) => { im.src = 'img/pl_aussen_w.jpg'; });
  const car = sp(FO, 'ks_car' + (WIN ? '_w' : ''), 52, 716, 336, { act: 'plcar', z: 600 }); car.classList.add('pl-car'); car.dataset.x = 322;   /* so gross wie ein echter Reisecar: er ragt links aus dem Bild, sie steht davor */
  hot(FO, 478, 396, 226, 196, 'plin', 590);
  const kidO = [sp(FO, 'fk2' + W + '_cf_1', 842, 664, 262, { act: 'plkid', z: 664 }), sp(FO, 'fk3' + W + '_cb_1', 742, 648, 250, { act: 'plkid', z: 648 })];
  ACT.plin = (x) => walkTo(x, 644, () => { if (free()) tnGo(FH, 150, () => { G.face = 1; if (!PL.hi || PL.hi !== dayN()) { PL.hi = dayN(); keep(); setTimeout(() => { if (G.f === FH && free()) { say(FH, TX, TY, T.hello, false, 4600); speak(T.hello); } }, 700); } }); });
  ACT.plcar = (x) => walkTo(x + 150, 722, () => {
    if (!free()) return; G.face = -1; pop(car);
    const goBack = () => ride(true, FY, 520, () => { G.face = 1; if (X36 && X36.DY.ph === 0 && !KS.off()) X36.next(1); });
    if (!ASK) { goBack(); return; }
    ASK({ pic: '🚌', q: T.back, yes: ['🚌', 'Ja'], no: ['✕', 'Nein'], ms: 12000, then: (v) => { if (v && G.f === FO && free()) goBack(); } });
  });
  ACT.plkid = (x, el) => { pop(el); fx(el.dataset.fx || '🔭', x, parseFloat(el.style.top) - 14, G.f, 1); };

  // ----- Halle (24): Eingang links, Stationen der Wand entlang, Türe zur Kuppel rechts; ein Pfeiler steht auf der Naht der beiden Bilder
  const FL = floors[FH], pil = $('div', 'pl-pil', FL); pil.style.left = '1152px';
  if (WIN && MAN.pl_halle0_w) { const im0 = FL.querySelector('.panel img'); if (im0) im0.src = 'img/pl_halle0_w.jpg'; }   /* im Winter liegt vor der Glastüre Schnee */
  hot(FH, 0, 40, 96, 556, 'plout', 120);
  const TX = 232, TY = WALL + 52 - 396 - 16;                              // die Lehrerin steht beim Eingang
  const tch = sp(FH, 'teacher', TX, WALL + 52, 396, { act: 'plteach', z: 5 });
  ACT.plteach = (x) => walkTo(x + 150, 690, () => { G.face = -1; pop(tch); const t = PL.chart ? T.hello : T.dome; say(FH, TX, TY, t, false, 4600); speak(t); });
  ACT.plout = (x) => walkTo(x, 660, () => { if (free()) tnGo(FO, 590, () => { G.face = 1; }); });
  const BASE = 636;                                                       // hier stehen die Stationen auf dem Teppich
  const STN = {                                                           // k: Bild, Mitte x, Höhe; zu: weitere Bilder derselben Station
    bahn: { img: 'pl_st_bahn', x: 470, h: 246 },
    gross: { img: 'pl_st_gross', x: 716, h: 206 },
    tag: { img: 'pl_st_globus', x: 928, h: 226, zu: [['pl_st_lampe', 1022, 300]] },
    mond: { img: 'pl_st_mond', x: 1262, h: 300 },
    stern: { img: 'pl_st_stern', x: 1452, h: 286 },
    waage: { img: 'pl_st_waage', x: 1672, h: 322 },
    rakete: { img: 'pl_st_rakete', x: 1898, h: 400 },
  };
  Object.keys(STN).forEach((k) => {
    const s = STN[k]; s.k = k; s.els = [sp(FH, s.img, s.x, BASE, s.h, { act: 'plst', z: 6 })];
    (s.zu || []).forEach(([im, x, h]) => s.els.push(sp(FH, im, x, BASE, h, { act: 'plst', z: 6 })));
    s.els.forEach((e) => { e.dataset.k = k; e.dataset.x = s.x; e.classList.add('pl-st'); });
    s.ok = $('div', 'pl-ok', FL); s.ok.style.left = s.x + 'px'; s.ok.style.top = BASE - s.h - 30 + 'px';
  });
  const dome = hot(FH, 2090, 150, 190, 446, 'pldome', 2150); STN.kuppel = { k: 'kuppel', x: 2150, els: [dome], ok: $('div', 'pl-ok', FL) }; STN.kuppel.ok.style.left = '2186px'; STN.kuppel.ok.style.top = '112px';
  const kidH = [sp(FH, 'fk1' + W + '_cb_1', 608, 668, 268, { act: 'plkid', z: 668 }), sp(FH, 'fk2' + W + '_cb_1', 1560, 664, 262, { act: 'plkid', z: 664 })];
  kidH[0].dataset.fx = '🪐'; kidH[1].dataset.fx = '✨';
  function marks() { Object.keys(STN).forEach((k) => STN[k].ok.classList.toggle('on', !!PL.d[k])); }
  function done(k) { PL.d[k] = (PL.d[k] || 0) + 1; keep(); marks(); }
  function reg(k, o) { if (STN[k]) Object.assign(STN[k], o); }             // extra52.js: { open() }
  const goSt = (s) => walkTo(s.x + (s.dx || 0), 704, () => { if (!free()) return; G.face = 1; hush(); if (s.open) s.open(s); else s.els.forEach(pop); });
  ACT.plst = (x, el) => { const s = STN[el.dataset.k]; if (s) goSt(s); };
  ACT.pldome = () => goSt(STN.kuppel);
  marks();

  // ----- Takt: der Zettel hängt erst, wenn der Ausflug offen ist
  const show = () => {
    const o = open(); note.style.display = o ? '' : 'none'; note.classList.toggle('new', o && !PL.n);
    if (o && !PL.told && !KS.off() && G.f === FC && free()) { PL.told = 1; keep(); teachSay(T.note, 4600); }   /* einmal sagt es die Lehrerin, danach hängt der Zettel einfach da */
  };
  show(); setInterval(show, 1000);

  window.__pl = { PL, T, STN, FO, FH, reg, done, marks, open, ride, free, say: (t, ms) => { say(FH, TX, TY, t, false, ms || 4600); speak(t); }, speak, goTrip };
  // der Hund fährt nicht mit auf den Schulausflug: er wartet zu Hause in seiner Hütte (Testrunde 1, B3)
  { const pd0 = window.plDog; window.plDog = function () {
    if (G.f !== FO && G.f !== FH) return pd0 ? pd0.apply(this, arguments) : undefined;
    if (D.f !== 0 || dog.parentNode !== floors[0]) { floors[0].appendChild(dog); D.f = 0; D.x = 5900; D.y = 660; } D.goal = { x: 5990, y: 652, hide: true };
  }; if (G.f === FO || G.f === FH) window.plDog(); }
})();
