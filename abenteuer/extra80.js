'use strict';
/* Die acht Stöcke unter dem Haus (Daniel 28.12.2026, nach seinem Bild: /mnt/project-files/unterhaus/vorlage.png).
   Diese Datei ist in abenteuer/ und przygoda/ GLEICH: die Sprache kommt aus <html lang>, jeder Satz steht als L('deutsch', 'polnisch').
   Kern: Stockwerke 35 bis 42 (Höhe -2 bis -9), silberner Lift ganz rechts, neue Lift-Auswahl mit Bildern, Werkzeug für die Zimmer.
     extra81.js -2 Spielzimmer · 82 -3 Schlafen und Klettern · 83 -4 Wohnen · 84 -5 Küche · 85 -6 Esszimmer · 86 -7 Süsses · 87 -8 Ankleide und Turnen · 88 -9 Garten-Höhle
   Ein Stock erscheint im Lift, sobald er in ON steht. Bilder: uh_* (werkzeug/bilder.py). Stand im Speicher: <pre>uh, Platz: <pre>uhpos. */
(function () {
  const VL = window.__vl, GK = window.__gk; if (!VL || !VL.LV || !GK || floors.length < 35) { console.warn('Unterhaus: Kern fehlt'); return; }
  /* Ausgeschaltet (Daniel 29.12.2026: erst zeigen, wenn auch die Stimmen da sind): leere Liste = Haus, Lift und Garten genau wie vorher.
     Wieder einschalten: [1, 2, 3, 4, 5, 6, 7, 8]. Der Fortschritt dort (<pre>uh) bleibt im Speicher, nur der Platz <pre>uhpos wird vergessen: sie steht dann im Haus. */
  const ON = /*ON*/[1, 2, 3, 4, 5, 6, 7, 8]/*ON*/;
  if (!ON.length) { try { localStorage.removeItem((document.documentElement.lang === 'pl' ? 'thpa_' : 'tha_') + 'uhpos'); } catch (_) {} return; }
  const U = window.__uh = {}, PL = U.PL = document.documentElement.lang === 'pl', PRE = U.PRE = PL ? 'thpa_' : 'tha_';
  const L = U.L = (de, pl) => (PL ? pl : de);
  Object.assign(MAN, /*MAN*/{"uh_hund_lande": {"box": [0, 0, 820, 492], "h": 492, "w": 820}, "uh_hund_sprung": {"box": [0, 0, 820, 450], "h": 450, "w": 820}, "uh_sf_ball": {"box": [0, 0, 820, 734], "h": 734, "w": 820}, "uh_sf_kriech": {"box": [0, 0, 820, 438], "h": 438, "w": 820}, "uh_sf_lande": {"box": [0, 0, 537, 820], "h": 820, "w": 537}, "uh_sf_liege": {"box": [0, 0, 412, 420], "h": 420, "w": 412}, "uh_sf_liege_o0": {"box": [0, 0, 407, 420], "h": 420, "w": 407}, "uh_sf_liege_o2": {"box": [0, 0, 420, 409], "h": 409, "w": 420}, "uh_sf_liege_o3": {"box": [0, 0, 401, 420], "h": 420, "w": 401}, "uh_sf_liege_o4": {"box": [0, 0, 412, 420], "h": 420, "w": 412}, "uh_sf_liege_o5": {"box": [0, 0, 410, 420], "h": 420, "w": 410}, "uh_sf_liege_o6": {"box": [0, 0, 419, 420], "h": 420, "w": 419}, "uh_sf_liege_o7": {"box": [0, 0, 414, 420], "h": 420, "w": 414}, "uh_sf_liege_o8": {"box": [0, 0, 409, 420], "h": 420, "w": 409}, "uh_sf_rutsch": {"box": [0, 0, 820, 565], "h": 565, "w": 820}, "uh_sf_salto": {"box": [0, 0, 676, 820], "h": 820, "w": 676}, "uh_sf_seil1": {"box": [0, 0, 611, 820], "h": 820, "w": 611}, "uh_sf_seil2": {"box": [0, 0, 606, 820], "h": 820, "w": 606}, "uh_sf_sprung": {"box": [0, 0, 616, 820], "h": 820, "w": 616}, "uh_sp_auto_lila": {"box": [0, 0, 640, 366], "h": 366, "w": 640}, "uh_sp_auto_rosa": {"box": [0, 0, 640, 312], "h": 312, "w": 640}, "uh_sp_bagger": {"box": [0, 0, 640, 573], "h": 573, "w": 640}, "uh_sp_bonbon": {"box": [0, 0, 640, 292], "h": 292, "w": 640}, "uh_sp_falltuer": {"box": [0, 0, 820, 334], "h": 334, "w": 820}, "uh_sp_flamingo": {"box": [0, 0, 640, 396], "h": 396, "w": 640}, "uh_sp_gabel": {"box": [0, 0, 140, 640], "h": 640, "w": 140}, "uh_sp_glas": {"box": [0, 0, 500, 640], "h": 640, "w": 500}, "uh_sp_gummibaer": {"box": [0, 0, 408, 640], "h": 640, "w": 408}, "uh_sp_kartoffel": {"box": [0, 0, 640, 525], "h": 525, "w": 640}, "uh_sp_kipper": {"box": [0, 0, 640, 396], "h": 396, "w": 640}, "uh_sp_kochloeffel": {"box": [0, 0, 158, 640], "h": 640, "w": 158}, "uh_sp_koi1": {"box": [0, 0, 640, 279], "h": 279, "w": 640}, "uh_sp_korn": {"box": [0, 0, 520, 640], "h": 640, "w": 520}, "uh_sp_krug_blau": {"box": [0, 0, 640, 637], "h": 637, "w": 640}, "uh_sp_krug_gelb": {"box": [0, 0, 640, 609], "h": 609, "w": 640}, "uh_sp_krug_rot": {"box": [0, 0, 640, 580], "h": 580, "w": 640}, "uh_sp_lifthaus": {"box": [0, 0, 640, 613], "h": 613, "w": 640}, "uh_sp_lifthaus_w": {"box": [0, 0, 640, 638], "h": 638, "w": 640}, "uh_sp_loeffel": {"box": [0, 0, 215, 640], "h": 640, "w": 215}, "uh_sp_lok": {"box": [0, 0, 640, 403], "h": 403, "w": 640}, "uh_sp_maulwurf": {"box": [0, 0, 659, 820], "h": 820, "w": 659}, "uh_sp_messer": {"box": [0, 0, 119, 640], "h": 640, "w": 119}, "uh_sp_nest": {"box": [0, 0, 412, 640], "h": 640, "w": 412}, "uh_sp_olive": {"box": [0, 0, 635, 640], "h": 640, "w": 635}, "uh_sp_paprika": {"box": [0, 0, 640, 624], "h": 624, "w": 640}, "uh_sp_pilz": {"box": [0, 0, 640, 587], "h": 587, "w": 640}, "uh_sp_popcorn": {"box": [0, 0, 640, 620], "h": 620, "w": 640}, "uh_sp_ruebli": {"box": [0, 0, 606, 640], "h": 640, "w": 606}, "uh_sp_salami": {"box": [0, 0, 625, 640], "h": 640, "w": 625}, "uh_sp_schluessel": {"box": [0, 0, 309, 820], "h": 820, "w": 309}, "uh_sp_seilsitz": {"box": [0, 0, 232, 640], "h": 640, "w": 232}, "uh_sp_serviette": {"box": [0, 0, 640, 340], "h": 340, "w": 640}, "uh_sp_steineule": {"box": [0, 0, 575, 820], "h": 820, "w": 575}, "uh_sp_teller": {"box": [0, 0, 636, 640], "h": 640, "w": 636}, "uh_sp_tomate": {"box": [0, 0, 640, 626], "h": 626, "w": 640}, "uh_sp_truhe": {"box": [0, 0, 820, 770], "h": 770, "w": 820}, "uh_sp_tuete": {"box": [0, 0, 413, 640], "h": 640, "w": 413}, "uh_sp_wagen": {"box": [0, 0, 640, 269], "h": 269, "w": 640}, "uh_sp_zwiebel": {"box": [0, 0, 490, 640], "h": 640, "w": 490}, "uh_zl_fels": {"box": [0, 0, 528, 1100], "h": 1100, "w": 528}}/*MAN*/);
  const ALLF = [
    { n: 1, ic: '🧸', nm: L('Spielzimmer', 'Pokój zabaw') },
    { n: 2, ic: '🛏️', nm: L('Schlafen und Klettern', 'Sypialnia i wspinaczka') },
    { n: 3, ic: '🎬', nm: L('Kino-Wohnzimmer', 'Salon z kinem') },
    { n: 4, ic: '🍿', nm: L('Popcorn-Küche', 'Kuchnia z popcornem') },
    { n: 5, ic: '⛺', nm: L('Festtafel und Zelt', 'Jadalnia z namiotem') },
    { n: 6, ic: '🍭', nm: L('Süssigkeiten', 'Kraina słodyczy') },
    { n: 7, ic: '🤸', nm: L('Ankleide und Turnen', 'Garderoba i gimnastyka') },
    { n: 8, ic: '🏞️', nm: L('Garten-Höhle', 'Ogród w jaskini') },
  ];
  U.ON = ON;
  ALLF.forEach((a) => { a.f = 34 + a.n; a.lv = -1 - a.n; a.b = String(a.lv); a.name = `${a.ic} ${a.lv} · ${a.nm}`; a.lay = [0, 1, 2, 3].map((k) => `uh_s${a.n}_${k}`).concat('uh_lift_zu'); });
  const UF = U.UF = ALLF.filter((a) => ON.includes(a.n));
  U.is = (f) => UF.some((a) => a.f === f);
  let S = {}; try { S = JSON.parse(localStorage.getItem(PRE + 'uh') || '{}') || {}; } catch (_) {}
  U.S = S; U.keep = () => { try { localStorage.setItem(PRE + 'uh', JSON.stringify(S)); } catch (_) {} };
  U.css = VL.css;

  /* ===== Stockwerke: vier Zimmerbilder und rechts der silberne Lift, dazwischen Holzbalken wie auf dem Bild ===== */
  const LX = U.LX = PW * 4.5;
  ALLF.forEach((A) => {
    const fl = $('div', 'floor f' + A.f + ' vl-floor uh-floor', world); fl.style.top = -A.f * PH + 'px'; fl.style.width = PW * 5 + 'px'; floors[A.f] = fl; MAXW[A.f] = PW * 5; FNAME[A.f] = A.name;
    if (!U.is(A.f)) { fl.style.display = 'none'; return; }
    A.lay.forEach((n, i) => {
      const p = $('div', 'panel uh-p', fl); p.style.left = i * PW + 'px'; const im = $('img', '', p); im.dataset.src = 'img/' + n + '.webp'; im.draggable = false;
      if (i < 4) return;
      const o = $('img', 'open', p); o.dataset.src = 'img/uh_lift_auf.webp'; fl.liftOpen = o;
      [[372, 100, 410, 440], [738, 330, 60, 100]].forEach(([l, t, w, h]) => { const hs = $('div', 'lifthot', p); hs.style.cssText = `position:absolute;left:${l}px;top:${t}px;width:${w}px;height:${h}px`; hs.dataset.act = 'lift'; });
    });
    for (let i = 1; i < 5; i++) { const b = $('div', 'uh-beam', fl); b.style.left = i * PW - 49 + 'px'; }
    $('div', 'uh-top', fl);
    VL.LV.push({ f: A.f, lv: A.lv, b: A.b, ic: A.ic, nm: A.nm, name: A.name, lay: A.lay });
  });

  /* Zimmerbilder erst laden, wenn sie zu diesem Stock fährt (sonst liegen 40 grosse Bilder im Speicher vom iPad) */
  const warm = (f) => (U.is(f) ? Promise.all([...floors[f].querySelectorAll('img[data-src]')].map((im) => { im.src = im.dataset.src; im.removeAttribute('data-src'); return im.decode ? im.decode().catch(() => {}) : 0; })) : Promise.resolve());
  U.warm = warm;

  /* ===== Lift: links das Haus, rechts die neuen Stöcke als kleine Bilder ===== */
  const HOUSE = [[33, 9, '☀', '☀️', L('Dachterrasse', 'Taras na dachu')], [32, 3, '4', '👑', L('Glamour', 'Glamour')], [2, 2, '3', '🎸', L('Spielen', 'Zabawa')], [1, 1, '2', '🛏️', L('Schlafen', 'Sypialnia')], [0, 0, '1', '🛋️', L('Wohnen', 'Salon')], [34, -1, '-1', '🎳', L('Spass-Keller', 'Piwnica zabaw')]].map(([f, lv, b, ic, nm]) => ({ f, lv, b, ic, nm }));
  /* Silberner Lift auch draussen im Garten (nur wenn das Bild da ist): Ziel 'g' = Etage 0 beim Lifthaus */
  const GLN = ['uh_sp_lifthaus', 'uh_sp_lifthaus_w'], GLX = U.GLX = 15050, GL = !!MAN[GLN[0]]; if (GL) HOUSE.splice(5, 0, { f: 'g', lv: 0, b: '🌳', ic: '🛗', nm: L('Garten', 'Ogród') });
  const imG = () => GL && G.f === 0 && Math.abs(G.x - GLX) < 260; let gTuer = null;
  const STOP = HOUSE.concat(UF), lvOf = (f) => (STOP.find((a) => a.f === f) || { lv: 0 }).lv;
  liftSel.innerHTML = '<div class="uh-lh"></div><div class="uh-lu"></div>'; liftSel.className = 'vl-lift uh-lift n' + UF.length;
  const btn = (host, a, pic) => {
    const b = $('div', 'lbtn' + (pic ? ' uh-pic' : ''), host); b.dataset.f = a.f; b.innerHTML = `<b>${a.b}</b><span>${a.ic}</span><small>${a.nm}</small>`; if (pic) b.style.backgroundImage = `url(img/uh_t${a.n}.webp)`;
    b.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (liftPick) { tone(880, 0.1, 'square', 0.05); liftPick(a.f); } });
  };
  HOUSE.forEach((a) => btn(liftSel.firstChild, a)); UF.forEach((a) => btn(liftSel.lastChild, a, true));
  if (UF.length < 8) $('div', 'uh-bau', liftSel.lastChild).innerHTML = '🚧 ' + L('Weiter unten wird noch gebaut', 'Niżej jeszcze budujemy');
  const cab = document.getElementById('vlcab'), cq = (s) => cab.querySelector(s), lab = (lv) => (lv >= 9 ? '☀' : String(lv >= 0 ? lv + 1 : lv));
  const liftX = (f) => (U.is(f) ? LX : LIFTX), tuer = (f, g) => (g ? gTuer : floors[f].liftOpen);
  if (GL) {
    const n = typeof SEASON_W !== 'undefined' && SEASON_W && MAN[GLN[1]] ? GLN[1] : GLN[0], m = MAN[n], wi = n === GLN[1], H = wi ? 442 : 420, W = H * m.w / m.h, e = $('img', 'uh-lh0', floors[0]); e.src = 'img/' + n + '.webp'; e.alt = ''; e.draggable = false; e.style.cssText = `position:absolute;left:${GLX - W / 2}px;top:${650 - H}px;width:${W}px;height:${H}px;z-index:600;pointer-events:none`;
    gTuer = $('div', 'uh-gtuer', floors[0]); gTuer.innerHTML = '<i></i><i></i>'; const [tl, tt, tw, th] = U.GT = wi ? [0.294, 0.2528, 0.412, 0.6905] : [0.2935, 0.2157, 0.4168, 0.7272]; gTuer.style.cssText = `left:${GLX - W / 2 + W * tl}px;top:${650 - H + H * tt}px;width:${W * tw}px;height:${H * th}px;background:#8c8378 url(img/uh_lift_auf.webp) ${W * tw / 2 - 772 * H * th / 485}px ${-225 * H * th / 485}px/${1536 * H * th / 485}px auto no-repeat`;
    ACT.uhglift = () => walkTo(GLX, 655, rideLift); VL.hot(0, GLX - W / 2 + 20, 660 - H, W - 40, H - 20, 'uhglift', GLX);
  }
  ACT.lift = () => walkTo(liftX(G.f), U.is(G.f) ? 640 : 660, rideLift);
  rideLift = async function () {
    G.busy = true; const g0 = imG(), from = { liftOpen: tuer(G.f, g0) }; window.dispatchEvent(new Event('uh-leave'));
    from.liftOpen.classList.add('on'); ding(); await wait(750);
    girl.style.transition = dog.style.transition = 'opacity .5s'; const deep = U.is(G.f); G.scale = deep ? 0.95 : 0.84; G.ty = G.y = deep ? 556 : 612; await wait(450);
    girl.style.opacity = dog.style.opacity = 0;
    liftSel.querySelectorAll('.lbtn').forEach((b) => b.classList.toggle('here', b.dataset.f === (g0 ? 'g' : String(G.f)))); liftSel.classList.add('on');
    let to = await new Promise((r) => { liftPick = r; }); const g1 = to === 'g', ziel = STOP.find((x) => x.f === to) || {}; if (g1) to = 0; liftPick = null; liftSel.classList.remove('on');
    if (to !== G.f || g0 !== g1) {
      from.liftOpen.classList.remove('on'); await wait(800);
      const a = lvOf(G.f), z = lvOf(to);
      if (G.f <= 2 && to <= 2 && !g0 && !g1) { const n = Math.abs(to - G.f); sfxLoop('lift_fahrt', { m: 0.9 + n * 0.8 }); camSpeed = 2.6 / n; camYT = to * PH; await wait(900 + n * 800); }
      else {
        const T = ziel; cq('.vl-cab-nm').textContent = T.ic + ' ' + T.nm; cq('.vl-cab-arrow').textContent = z > a ? '▲' : '▼'; cab.classList.toggle('deep', z < -1 || a < -1); const ready = warm(to);
        const lvs = STOP.map((x) => x.lv).filter((l) => (z > a ? l > a && l <= z : l < a && l >= z)).sort((p, q) => (z > a ? p - q : q - p)), step = Math.max(190, 420 - lvs.length * 24);
        cab.classList.add('on'); sfxLoop('lift_fahrt', { m: 0.6 + lvs.length * step / 1000 }); cq('.vl-cab-no').textContent = lab(a); await wait(550);
        for (const l of lvs) { cq('.vl-cab-no').textContent = lab(l); tone(660, 0.05, 'sine', 0.03); await wait(step); }
        await Promise.race([ready, wait(4000)]);
        camY = camYT = to * PH; camX = Math.max(0, Math.min(maxX(to) - 1024, (g1 ? GLX : liftX(to)) - 512));
      }
      G.f = D.f = to; const zx = g1 ? GLX : liftX(to); G.x = G.tx = zx; G.y = G.ty = U.is(to) ? 556 : 612; G.scale = U.is(to) ? 0.95 : 0.84; floors[to].appendChild(girl); floors[to].appendChild(dog); D.x = zx - 90; D.y = 640;
      setFloorLabel(); save(); if (typeof tnDog === 'function') tnDog();
      await wait(250); cab.classList.remove('on'); tuer(to, g1).classList.add('on'); ding(); await wait(260);
    }
    girl.style.opacity = dog.style.opacity = 1; await wait(800);
    G.scale = 1; G.busy = false; const g2 = imG(), dr = tuer(G.f, g2); walkTo((g2 ? GLX : liftX(G.f)) + (U.is(G.f) ? -40 : 40), 700); setTimeout(() => dr.classList.remove('on'), 900); { const z = UF.find((a) => a.f === G.f); if (z) U.say('uh:' + z.nm); }
  };

  /* ===== Platz merken (eigener Schlüssel: beim Laden kennt extra61.js diese Stockwerke noch nicht) ===== */
  let boot = null; try { boot = JSON.parse(localStorage.getItem(PRE + 'uhpos') || 'null'); } catch (_) {}
  const sv0 = save; save = function () { sv0(); try { if (U.is(G.f)) localStorage.setItem(PRE + 'uhpos', JSON.stringify({ f: G.f, x: Math.round(G.x) })); else localStorage.removeItem(PRE + 'uhpos'); } catch (_) {} };
  if (boot && U.is(boot.f) && !G.busy) {
    warm(boot.f);
    G.f = D.f = boot.f; G.x = G.tx = Math.max(60, Math.min(PW * 5 - 60, boot.x || LX)); G.y = G.ty = 700; D.x = G.x - 170; D.y = 712; D.goal = null;
    floors[boot.f].appendChild(girl); floors[boot.f].appendChild(dog); dog.style.opacity = 1; camY = camYT = boot.f * PH; camX = Math.max(0, Math.min(PW * 5 - 1024, G.x - 512)); setFloorLabel(); stage.classList.remove('intown');
  }
  addEventListener('pagehide', () => { try { save(); } catch (_) {} });

  /* ===== Weite Wege: sie rennt ===== */
  let ran = false; U.car = null;
  setInterval(() => {
    if (U.is(G.f) && !G.sit && !G.use && !XO) { const d = Math.abs(G.tx - G.x), v = U.car ? 2.4 : d > 1500 ? 2.4 : d > 700 ? 1.7 : 1; if (v > 1 || ran) { G.spd = v; ran = v > 1; } }
    else if (ran) { G.spd = 1; ran = false; }
  }, 120);

  /* ===== Werkzeug ===== */
  /* Rechnen auf dem Niveau 1. bis 2. Klasse: die mitwachsende Stufe kommt aus rechnen.js (window.RW); ohne sie gilt der Ersatz hier */
  U.expr = (n) => { if (window.RW && RW.expr) return RW.expr(n); const b = 2 + Math.floor(Math.random() * 8); return n > 4 && Math.random() < 0.4 ? `${n - 2} + 2` : `${n + b} − ${b}`; };
  U.task = () => { if (window.RW && RW.task) return RW.task(); const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), art = r(0, 3); if (art === 0) { const a = r(4, 9), b = r(11 - a, 9); return { q: `${a} + ${b}`, num: a + b }; } if (art === 1) { const b = r(4, 9), n = r(11, 9 + b); return { q: `${n} − ${b}`, num: n - b }; } if (art === 2) { const a = r(2, 7) * 10 + r(1, 5), b = r(2, 4); return { q: `${a} + ${b}`, num: a + b }; } const b = r(3, 9), n = r(11, 9 + b); return { q: `${n - b} + ? = ${n}`, num: b }; };
  U.rok = (ok) => { if (window.RW && RW.done) RW.done(ok); };
  U.say = GK.say; U.boing = GK.boing; U.plop = GK.plop; U.good = GK.good; U.nope = GK.nope; U.rnd = GK.rnd; U.pick = GK.pick; U.shuffle = GK.shuffle; U.wig = GK.wig; U.noise = VL.noise; U.tap = GK.tap; U.drag = VL.drag;
  U.star = (key, perDay, text) => { const d = GK.today(), o = S.st = S.st || {}; if (!o[key] || o[key][0] !== d) o[key] = [d, 0]; if (o[key][1] >= perDay) { if (typeof doneCalm === 'function') doneCalm(); return false; } o[key][1]++; U.keep(); lgStar(1); if (text) lgToast(text + ' +1 ⭐', 3800); return true; };
  U.anim = (ms, fn) => new Promise((res) => { const t0 = performance.now(); (function st(now) { const p = Math.max(0, Math.min(1, (now - t0) / ms)); fn(p); if (p < 1) requestAnimationFrame(st); else res(); })(t0); });
  U.hot = (f, l, t, w, h, act, x, data) => VL.hot(f, l, t, w, h, act, x, data);
  U.act = (name, fn) => { ACT[name] = fn; };
  /* einfache Reaktion: hingehen, etwas passiert (Bild-Zeichen, Klang) */
  U.poke = (f, l, t, w, h, fn, dx, x) => { const n = 'uhp' + (U.poke.n = (U.poke.n || 0) + 1), cx = x === undefined ? l + w / 2 : x; ACT[n] = () => walkTo(cx + (dx || 0), 700, () => { if (!U.is(G.f)) return; if (dx) G.face = dx < 0 ? 1 : -1; fn(cx, t); }); return U.hot(f, l, t, w, h, n, cx); };
  /* viele kleine Reaktionen eines Zimmers: [links, oben, breit, hoch, Zeichen, Töne oder Funktion, Abstand der Figur] */
  U.viele = (f, base, list) => list.forEach(([l, t, w, h, em, kl, dx]) => U.poke(f, base + l, t, w, h, (x) => { if (em) U.fxs(em, x, t + 10, Math.min(5, em.length + 2)); if (typeof kl === 'function') kl(x); else { const s = em && sfxEmo(em[0]); if (!s || kl) U.chime(...(kl || [988, 1319])); } }, dx || 110));
  /* Grosse Flächen (Spielhaus, Tische, Regale): liegen unter allen kleineren Stellen, damit nirgends eine Lücke bleibt. Eintrag wie bei viele, oder statt der Bilder der Name einer Aktion + x */
  U.unter = (f, base, list) => list.forEach((q) => { const FL = floors[f], vor = new Set(FL.children); if (typeof q[4] === 'string') U.hot(f, base + q[0], q[1], q[2], q[3], q[4], base + q[5]); else U.viele(f, base, [q]); const d = [...FL.children].find((e) => !vor.has(e)), erst = [...FL.children].find((e) => e !== d && e.className === d.className); if (erst) FL.insertBefore(d, erst); });
  U.klapp = (x) => { sfx(Math.random() < 0.5 ? 'schublade' : 'schrank'); };
  U.seat = (f, l, t, w, h, sx, sy, ss, after) => VL.seat(f, l, t, w, h, sx, sy, ss, after);
  /* Figur frei bewegen (klettern, rutschen, Seilbahn): x = Stockwerk-Punkt, y = Füsse. Der Boden-Punkt G.y bleibt, nur das Bild hebt sich. */
  let frei = 0;   /* U.free räumt die Haltung erst im nächsten Bild ab, zusammen mit der neuen Stelle aus der Spielschleife: so blitzt sie nirgends kurz falsch auf */
  U.at = (x, y, deg) => { frei++; if (tuN) U.turnAus(); G.x = G.tx = x; const a = (deg || 0) * Math.PI / 180, h = 150 * (G.scale || 1), dx = deg === undefined ? 0 : -h * Math.sin(a), dy = deg === undefined ? 0 : -h * (1 - Math.cos(a)); gin.style.translate = `${dx.toFixed(1)}px ${(y - G.y + dy).toFixed(1)}px`; gin.style.rotate = deg ? deg + 'deg' : ''; };   /* deg: Überschlag um die Körpermitte */
  U.skal = (k) => { if (U.sk0 === undefined) U.sk0 = G.scale || 1; G.scale = U.sk0 * k; };
  { const w0 = window.__walkFix; window.__walkFix = () => { if (w0) w0(); if (U.pose && !G.sit) { pose(U.pose); if (girl.className) girl.className = ''; } }; }
  /* Turn-Figur (Bilder uh_sf_*, as_kl_*: Turnkleider, eigene Haltungen fürs Klettern, Rutschen, Springen): steht an Stelle der normalen Figur, bis U.free().
     o = { h: Höhe des Bildes, ax/ay: Punkt im Bild, der auf x/y liegt (0 bis 1), d: Drehung um diesen Punkt, f: -1 gespiegelt, z: Ebene, c: clip-path } */
  const TU = {}; let tuN = null;
  U.warmTu = (...l) => l.forEach((n) => { if (TU[n] || !MAN[n]) return; const e = TU[n] = $('img', 'uh-i uh-tu', floors[G.f]); e.draggable = false; e.alt = ''; e.style.display = 'none'; e.src = 'img/' + n + '.webp'; if (e.decode) e.decode().catch(() => {}); });
  U.turn = (n, x, y, o) => { frei++; o = o || {}; U.warmTu(n); const e = TU[n], m = MAN[n]; if (!e) return; if (e.parentNode !== floors[G.f]) floors[G.f].appendChild(e); if (tuN && tuN !== n) TU[tuN].style.display = 'none'; tuN = n;
    const h = o.h || 300, w = h * m.w / m.h, ax = o.ax === undefined ? 0.5 : o.ax, ay = o.ay === undefined ? 1 : o.ay;
    e.style.cssText = `display:block;position:absolute;left:0;top:0;width:${w}px;height:${h}px;max-width:none;pointer-events:none;z-index:${o.z || Math.round(G.y)};transform-origin:${ax * 100}% ${ay * 100}%;transform:translate(${(x - w * ax).toFixed(1)}px,${(y - h * ay).toFixed(1)}px) rotate(${(o.d || 0).toFixed(2)}deg) scale(${o.f || 1},${o.s || 1});opacity:${o.a === undefined ? 1 : o.a};${o.c ? 'clip-path:' + o.c : ''}`;
    G.x = G.tx = x; gin.style.visibility = 'hidden'; };
  U.turnAus = () => { if (tuN) TU[tuN].style.display = 'none'; tuN = null; gin.style.visibility = ''; };
  /* Turnkleider an und wieder aus: kurzer Glitzer */
  U.zieh = async (x, y) => { sfx('stoff'); fx('✨', x, (y || G.y) - 230, G.f, 3); await wait(160); };
  /* von hinten eine Leiter, ein Netz oder eine Wand hoch und hinunter: abwechselnd linke und rechte Hand */
  U.klettern = async (x0, y0, x1, y1, o) => { o = o || {}; const n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / (o.w || 38))), h = o.h || 330; for (let i = 0; i < n; i++) { sfx('leiter', { v: 0.8 }); await U.anim(o.t || 250, (p) => { const e = p < 0.7 ? p / 0.7 : 1, k = (i + (3 - 2 * e) * e * e) / n; U.turn((i & 1) ? 'as_kl_b' : 'as_kl_a', x0 + (x1 - x0) * k, y0 + (y1 - y0) * k, { h, z: o.z }); }); } };
  /* von uns weg (cb) oder auf uns zu (cf) gehen, dabei kleiner oder grösser werden */
  U.rueck = (hin) => { let ok = false; try { ok = window.__xv && window.__xv(); } catch (_) {} return !ok ? 'w' : hin ? 'cb' : 'cf'; };
  U.weg = async (x0, y0, x1, y1, o) => { o = o || {}; const n = Math.max(3, Math.round(Math.hypot(x1 - x0, y1 - y0) / 26)), v = U.rueck(y1 < y0), s0 = o.s0 || 1, s1 = o.s1 || 1; let k = -1;
    await U.anim(o.ms || n * 150, (p) => { const i = Math.floor(p * n); U.at(x0 + (x1 - x0) * p, y0 + (y1 - y0) * p); U.skal(s0 + (s1 - s0) * p); U.pose = v + i % (v === 'w' ? 8 : 4); if (i !== k && i % 2 === 0) { k = i; sfx(o.ton || 'schritt_holz', { v: 0.5 }); } }); };
  /* auf dem Po eine Rutsche hinunter: pts = Punkte der Rutschfläche von oben nach unten */
  U.rutsch = async (pts, o) => { const Z = { h: 250, ax: 0.36, ay: 0.72, f: o.f || 1, z: o.z, ...o }; let l = 0; const seg = pts.slice(1).map((p, i) => { const d = Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]); l += d; return d; }), NEIG = 30; let w = null;
    const bei = (s) => { let i = 0; while (i < seg.length - 1 && s > seg[i]) s -= seg[i++]; const k = Math.min(1, s / seg[i]), A = pts[i], B = pts[i + 1], g = Math.atan2(B[1] - A[1], Math.abs(B[0] - A[0])) * 180 / Math.PI; w = w === null ? g : w + (g - w) * 0.18; return [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k, (w - NEIG) * (Z.f < 0 ? -1 : 1)]; };
    { const [x, y, d] = bei(0); await U.anim(240, (p) => U.turn('uh_sf_rutsch', x, y, { ...Z, d, a: p })); fx('👋', x, y - 220, G.f, 1); U.chime(784, 988, 1175); await wait(420); } sfx('rutsche');
    await U.anim(Math.max(1000, l * 2.6), (p) => { const [x, y, d] = bei(Math.pow(p, 1.6) * l); U.turn('uh_sf_rutsch', x, y, { ...Z, d }); }); sfx('landen'); fx('😄', G.x, 330, G.f, 2); await wait(420); };
  U.blass = (ms) => { const e = tuN && TU[tuN]; return U.anim(ms || 220, (p) => { if (e) e.style.opacity = 1 - p; }); };
  /* mit den Turnkleidern hüpfen: Bogen von a nach b, dabei auf Wunsch ein Überschlag (dreh = Anzahl) */
  U.hopp = (a, b, hoch, o) => U.anim(o.ms || 620, (p) => { const d = (o.dreh || 0) * 360 * p, x = a[0] + (b[0] - a[0]) * p, y = a[1] + (b[1] - a[1]) * p - Math.sin(p * Math.PI) * hoch, h = o.h || 310; if (o.dreh) U.turn('uh_sf_salto', x, y - h * 0.32, { h: h * 0.62, ay: 0.5, d, z: o.z, f: o.f }); else U.turn('uh_sf_sprung', x, y, { h, z: o.z }); });
  /* irgendwo bleiben (Bällebad, Bonbon-Bad, Trampolin), bis sie woanders hin tippt: tick(jetzt) zeichnet, raus() ist der Weg hinaus */
  U.bleib = (x, tick, raus) => { const me = U.bl = {}, y0 = G.y, f0 = G.f; G.x = G.tx = x; G.ty = y0;
    const st = (now) => { if (U.bl !== me) return; if (G.f !== f0) { U.bl = null; U.free(); return; }
      if (Math.abs(G.tx - x) > 4 || Math.abs(G.ty - y0) > 4 || G.sit || G.busy) { const z = [G.tx, G.ty, G.then]; U.bl = null; if (G.busy || G.sit) { U.free(); return; } G.x = G.tx = x; G.y = G.ty = y0; G.then = null; U.go(raus).then(() => { if (!G.busy) walkTo(z[0], z[1], z[2]); }); return; }
      tick(now); requestAnimationFrame(st); }; st(performance.now()); return me; };
  U.free = () => { U.pose = null; if (U.sk0 !== undefined) { G.scale = U.sk0; U.sk0 = undefined; } const id = ++frei; requestAnimationFrame(() => { if (id !== frei) return; U.turnAus(); gin.style.translate = ''; gin.style.rotate = ''; }); };
  U.climb = async (x0, y0, x1, y1, ms) => { let k = -1; await U.anim(ms, (p) => { const w = Math.floor(p * ms / 150); U.at(x0 + (x1 - x0) * p, y0 + (y1 - y0) * p); U.pose = p < 1 ? 'w' + w % 8 : null; if (w % 2 === 0 && w !== k) { k = w; sfx('leiter'); } }); };
  /* sitzend bewegen: q = { sx, sy, ss, sf, dataset } wird jedes Bild gelesen */
  U.sit = (x, y, ss, sf) => { const q = { sx: x, sy: y, ss: ss || 0.86, sf: sf || 1, dataset: { x } }; G.sy = G.y; G.sit = q; return q; };
  /* sitzend eine Rutsche hinunter: pts = Punkte der Rutschfläche */
  U.gleit = async (pts, ss) => { const q = U.sit(pts[0][0], pts[0][1], ss); U.free(); sfx('rutsche'); let l = 0; const seg = pts.slice(1).map((p, i) => { const d = Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]); l += d; return d; });
    await U.anim(Math.max(900, l * 1.9), (p) => { let s = Math.pow(p, 1.5) * l, i = 0; while (i < seg.length - 1 && s > seg[i]) s -= seg[i++]; const k = Math.min(1, s / seg[i]), A = pts[i], B = pts[i + 1]; q.sx = G.x = G.tx = A[0] + (B[0] - A[0]) * k; q.sy = A[1] + (B[1] - A[1]) * k; gin.style.rotate = Math.atan((B[1] - A[1]) / (B[0] - A[0])) * 0.35 * (1 - p) + 'rad'; }); gin.style.rotate = ''; sfx('landen'); await wait(260); };
  U.go = async (fn) => { if (G.busy || XO || !U.is(G.f)) return; G.busy = true; D.mov = false; dogPose(-1); try { await fn(); } catch (e) { console.warn(e); } if (G.sit && G.sit.dataset && !G.sit.tagName) { G.y = G.ty = G.sy; G.sit = null; } U.free(); G.busy = false; };
  U.chime = (...ns) => ns.forEach((q, i) => tone(q, 0.35, 'sine', 0.06, i * 0.11));
  /* Ausschnitt eines Zimmerbildes noch einmal VOR die Figur legen (Rand vom Bällebad, Wasser, Zelt) */
  U.front = (f, panel, l, t, w, h, z, clip) => { const d = $('div', 'uh-front', floors[f]), n = ALLF[f - 35].lay[panel]; d.style.cssText = `left:${panel * PW + l}px;top:${t}px;width:${w}px;height:${h}px;z-index:${z};background-image:url(img/${n}.webp);background-position:-${l}px -${t}px;${clip ? 'clip-path:' + clip : ''}`; return d; };
  /* Licht im ganzen Stock: Lampen antippen macht Abend */
  U.lamps = (f, list) => {
    const dim = $('div', 'uh-dim', floors[f]); let on = true; const gl = list.map(([x, y, r]) => { const g = $('div', 'uh-glow', floors[f]); g.style.cssText = `left:${x - r}px;top:${y - r}px;width:${2 * r}px;height:${2 * r}px`; return g; });
    U.act('uhlamp' + f, (x) => walkTo(x + (x > G.x ? -110 : 110), 690, () => { on = !on; dim.classList.toggle('on', !on); gl.forEach((g) => g.classList.toggle('on', !on)); sfx('schalter'); }));
    list.forEach(([x, y, , w, h]) => { const e = U.hot(f, x - (w || 80) / 2, y - (h || 110) / 2, w || 80, h || 110, 'uhlamp' + f, x); e.style.zIndex = (+getComputedStyle(e).zIndex || 0) + 1; });
    return { get on() { return on; } };
  };
  /* Nahansicht (Satz-Zeile, runde Knöpfe) wie in den Garten-Ecken, Hintergrund uh_c_* */
  U.view = (name, bg) => { const V = GK.view('uh_' + name, null); V.after = (me, ms, fn) => setTimeout(() => { const go = () => { if (V.live(me)) fn(); }; if (typeof voAfter === 'function') voAfter(go, 0); else go(); }, ms); if (bg) V.v.querySelector('.fv-bg').style.backgroundImage = `url(img/${bg}.webp)`; V.v.classList.add('uhv'); V.go = (x, start) => { if (GK.free() && U.is(G.f)) V.open(x, start); }; return V; };
  /* untere h Punkte der Figur ausblenden (im Bällebad, im Auto, im Wasser) */
  /* Beine abschneiden (sie sitzt im Flamingo oder im Auto): gilt nur, solange jemand U.clip in jedem Bild neu setzt.
     Danach wird es von selbst aufgehoben (Daniel 31.12.2026: nach dem Aussteigen vom Flamingo blieben die Beine weg). */
  let clT = 0, clAn = false;
  const clWeg = () => { if (performance.now() - clT < 120) { requestAnimationFrame(clWeg); return; } clAn = false; if (/^polygon\(-400px -700px/.test(gin.style.clipPath)) gin.style.clipPath = ''; };
  U.clip = (h) => { clT = performance.now(); if (!clAn) { clAn = true; requestAnimationFrame(clWeg); } return `polygon(-400px -700px,400px -700px,400px ${-h}px,-400px ${-h}px)`; };
  U.fxs = (list, x, y, n) => { for (let i = 0; i < n; i++) setTimeout(() => fx(list[i % list.length], x + U.rnd(-60, 60), y, G.f, 1), i * 90); };

  U.css(`
.uh-p img{width:100%;height:100%;object-fit:fill}
.uh-beam{position:absolute;top:0;width:98px;height:768px;z-index:3;pointer-events:none;background:url(img/uh_sp_balken.webp) 0 0/98px 768px no-repeat;filter:saturate(.82) brightness(.93) drop-shadow(0 0 9px rgba(50,25,5,.45))}
.uh-top{position:absolute;left:0;top:0;width:100%;height:20px;z-index:4;pointer-events:none;background:linear-gradient(rgba(255,225,180,.2),rgba(0,0,0,.18)),repeating-linear-gradient(1deg,rgba(90,52,22,.14) 0 1px,rgba(0,0,0,0) 1px 6px),linear-gradient(#9a673c,#7f522f);box-shadow:0 5px 14px rgba(40,20,5,.35)}
.uh-front{position:absolute;pointer-events:none;background-size:1152px 768px;background-repeat:no-repeat}
.uh-dim{position:absolute;left:0;top:0;width:100%;height:100%;z-index:760;pointer-events:none;background:rgba(24,12,48,.58);opacity:0;transition:opacity .7s}.uh-dim.on{opacity:1}
.uh-glow{position:absolute;z-index:761;pointer-events:none;border-radius:50%;background:radial-gradient(circle,rgba(255,214,130,.62),rgba(255,180,80,.2) 45%,rgba(255,170,70,0) 70%);mix-blend-mode:screen;opacity:0;transition:opacity .7s}.uh-glow.on{opacity:1}
#liftsel.uh-lift{flex-direction:row;align-items:flex-start;gap:18px;padding:18px;max-width:980px}
.uh-lh,.uh-lu{display:flex;flex-direction:column;gap:9px}#liftsel.uh-lift .uh-lh small{font-size:22px;line-height:1.1}#liftsel.uh-lift .uh-lh .lbtn{gap:9px;padding:0 10px}#liftsel.uh-lift .uh-lu{align-self:stretch}
#liftsel.uh-lift .lbtn{width:286px;height:76px;margin:0;box-sizing:border-box}
#liftsel.uh-lift .uh-pic{width:600px;height:76px;background-size:cover;background-position:center;position:relative;overflow:hidden;justify-content:flex-start}
#liftsel.uh-lift .uh-pic b,#liftsel.uh-lift .uh-pic span,#liftsel.uh-lift .uh-pic small{position:relative;z-index:1}
#liftsel.uh-lift .uh-pic:before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(255,248,234,.97) 0 50%,rgba(255,248,234,.88) 66%,rgba(255,248,234,0) 84%)}
#liftsel.uh-lift .uh-pic.here:before{background:linear-gradient(90deg,#ffe28a 0 50%,rgba(255,215,110,.9) 66%,rgba(255,215,110,0) 84%)}#liftsel.uh-lift .uh-pic.here{box-shadow:0 0 0 5px #f2b63c}#liftsel.uh-lift .uh-pic small{font-size:24px;letter-spacing:-.2px}
#liftsel.uh-lift.n1 .uh-pic,#liftsel.uh-lift.n2 .uh-pic{height:148px}#liftsel.uh-lift.n1 .uh-pic b,#liftsel.uh-lift.n1 .uh-pic span,#liftsel.uh-lift.n2 .uh-pic b,#liftsel.uh-lift.n2 .uh-pic span{font-size:62px}#liftsel.uh-lift.n1 .uh-pic small,#liftsel.uh-lift.n2 .uh-pic small{font-size:36px}#liftsel.uh-lift.n1 .uh-pic:before,#liftsel.uh-lift.n2 .uh-pic:before{background:linear-gradient(90deg,rgba(255,248,234,.97) 0 48%,rgba(255,248,234,.8) 68%,rgba(255,248,234,0) 84%)}
.uh-bau{width:600px;min-height:76px;flex:1;box-sizing:border-box;border-radius:20px;border:4px dashed #f0b6d2;display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:700;color:#8a3a68}
.uh-gtuer{position:absolute;z-index:601;pointer-events:none;overflow:hidden;background:radial-gradient(ellipse at 50% 20%,#fff6dc,#b9c3cc 55%,#77838e);opacity:0;transition:opacity .15s .5s}.uh-gtuer.on{opacity:1;transition:opacity .1s}.uh-gtuer i{position:absolute;top:0;width:50%;height:100%;box-sizing:border-box;border:solid #1d232b;border-width:1px 1px 0;background:linear-gradient(#a19a98,#8a92a2 22%,#808da2 60%,#8a92a0);transition:transform .55s}.uh-gtuer i:first-child{left:0}.uh-gtuer i:last-child{right:0}.uh-gtuer.on i:first-child{transform:translateX(-96%)}.uh-gtuer.on i:last-child{transform:translateX(96%)}
#liftsel.uh-lift.n8 .lbtn,#liftsel.uh-lift.n7 .lbtn{height:72px}
#vlcab.deep{background:radial-gradient(ellipse at 50% 35%,#f4f6f8,#b9c3cc 60%,#7f8b96)}#vlcab.deep .vl-cab-in{background:linear-gradient(#2c343c,#171c21);box-shadow:inset 0 0 0 6px #cfd8df,0 14px 40px rgba(20,30,40,.5)}
`);
})();
