/* Geheimgang hinter der Wand (nur Abenteuer-Fassung), Kette A der Geheimnisse. Daniels Wünsche vom 13.12.2026: ein WIRKLICH geheimes Versteck
   ("ein Buch, das man verschieben muss", "durch den Schrank gehen"), alles logisch wie im echten Leben, keine dicke Leiter mehr im Zimmer.
   Ablauf: Im Bücherregal im Wohnzimmer steht ein rotes Buch ohne Titel. Zieht sie daran, schwingt das Regal auf: dahinter liegt ein dunkler Gang (Etage 25).
   Die Laterne am Haken macht Licht, dann sieht man die dünne Leiter. Erster Stock (26): Holztüre mit Riegel = Rückwand vom Kleiderschrank; ist der Riegel
   einmal zurückgeschoben, geht die Türe von beiden Seiten auf (im Schlafzimmer: Kleider im Schrank zur Seite schieben). Zweiter Stock (27): Guckloch ins
   Spielzimmer und eine Blechdose mit einem Notenblatt (fünf farbige Noten). Am Klavier tragen fünf Tasten dieselben Farben: in der Reihenfolge vom Blatt
   gespielt, klappt die Treppe zum Dachboden aus der Decke. Kleine Wunder: Mäusefamilie, altes Foto mit Brief, Eule.
   Keine Pfeile, keine gesprochenen Tipps, keine Sterne (Entdecken zeigt sein Ergebnis selbst). Gefundenes bleibt gefunden, jede Türe geht von beiden Seiten auf.
   Stand: TN.gh = { book, lamp, bolt, wout, tin, sheet, st, mice, let }. Bilder: process53.py. Braucht extra23.js (Dachboden), extra32.js (FW). */
(function () {
  if (typeof TN === 'undefined' || !MAN.gh_regal || !MAN.gh_treppe || !floors[27] || !window.__x32 || !window.__x32.FW) return;
  const FW = window.__x32.FW, pop = FW.pop, hush = FW.hush;
  const F0 = 25, F1 = 26, F2 = 27, FK = 28, inGh = () => G.f >= F0 && G.f <= 31;   /* 28 bis 30: Kellerstufe, Keller, Tunnel (extra54.js); 31: Sternenkammer (extra55.js) */
  if (!TN.gh || typeof TN.gh !== 'object') TN.gh = {};
  const GH = TN.gh, keep = () => tnSave();
  const view = () => typeof XO !== 'undefined' && !!XO, piano = () => typeof CU !== 'undefined' && !!CU;
  const free = () => !G.busy && !view() && !piano();
  const zone = (f, l, t, w, h, act, x, cls) => { const d = tnHot(f, l, t, w, h, act, x); if (cls) d.classList.add(...cls.split(' ')); return d; };
  const note = (n, v) => { if (typeof AC === 'undefined' || !AC) return; const o = AC.createGain(); o.gain.value = 0.9; o.connect(AC.destination); pianoNote(o, freq(n), AC.currentTime, 0.5, v || 0.2); setTimeout(() => o.disconnect(), 2500); };
  const creak = () => { tone(96, 0.5, 'sawtooth', 0.03); tone(132, 0.4, 'sawtooth', 0.025, 0.18); tone(84, 0.35, 'triangle', 0.09, 0.5); };
  const clack = () => { tone(150, 0.07, 'square', 0.06); tone(92, 0.22, 'triangle', 0.11, 0.07); };
  const rattle = () => [0, 0.09, 0.18].forEach((w) => tone(240 - w * 300, 0.06, 'square', 0.04, w));
  const steps = (up) => [0, 0.13, 0.26, 0.39].forEach((w, i) => tone(up ? 392 + i * 60 : 570 - i * 60, 0.09, 'triangle', 0.07, w));
  const stageSc = () => stage.getBoundingClientRect().width / 1024 || 1;

  /* ===================== Wohnzimmer: das Regal mit dem roten Buch ===================== */
  const shelf = (SPR.bookshelf || []).find((e) => e.parentNode === floors[0]);
  const mo = MAN.gh_regal, SB = WALL + 6;
  const oh = 370 / (mo.sh[3] - mo.sh[1]), ow = oh * mo.w / mo.h, ol = shelf.base.l - mo.sh[0] * ow, ot = SB - mo.sh[3] * oh;
  const openEl = $('div', 'sp gh-open', floors[0]); openEl.style.cssText = `left:${ol}px;top:${ot}px;width:${ow}px;height:${oh}px;z-index:${SB}`;
  { const im = $('img', '', openEl); im.src = 'img/gh_regal.webp'; openEl.im = im; } openEl.dataset.act = 'ghshelf'; openEl.dataset.x = 330;
  const DX0 = Math.round(ol + (mo.dr[0] + mo.dr[2]) / 2 * ow);                      // Mitte des Durchgangs
  const door0 = zone(0, ol + mo.dr[0] * ow - 12, ot + mo.dr[1] * oh, (mo.dr[2] - mo.dr[0]) * ow + 24, (mo.dr[3] - mo.dr[1]) * oh + 46, 'ghin0', DX0, 'gh-zone');
  let isOpen = false, shutT = 0;
  function shelfSet(o, quiet) {
    if (o === isOpen) return; isOpen = o; clearTimeout(shutT);
    openEl.classList.toggle('on', o); shelf.style.visibility = o ? 'hidden' : ''; door0.style.display = o ? '' : 'none';
    if (!quiet) creak();
  }
  door0.style.display = 'none';
  ACT.ghshelf = (x) => walkTo(x + 170, 700, () => { if (free()) shelfSet(false); });   // das offene Regal antippen: sie schiebt es wieder zu
  ACT.ghin0 = () => walkTo(DX0 + 6, 644, () => {
    if (!free() || !isOpen || Math.abs(G.x - DX0 - 6) > 40) return;
    G.busy = true; G.face = 1; G.scale = 0.84; G.ty = G.y = 622; girl.style.transition = 'opacity .4s'; steps(true);
    setTimeout(() => { girl.style.opacity = 0; }, 180);
    setTimeout(() => { G.busy = false; tnGo(F0, 690, () => { G.scale = 1; girl.style.opacity = 1; G.face = -1; shelfSet(false, true); }); }, 620);
  });
  setInterval(() => { if (isOpen && G.f !== 0) shelfSet(false, true); }, 600);        // geht sie weg, steht das Regal wieder zu

  // das rote Buch ohne Titel in der Bücher-Ansicht: antippen klackt nur, daran ziehen öffnet das Regal
  const row = bkv.querySelector('.bk-row'); row.classList.add('gh');
  const rb = $('div', 'gh-rb', null); rb.innerHTML = '<img src="img/gh_buch.webp" alt="" draggable="false">'; row.insertBefore(rb, row.children[4] || null);
  { const ob0 = openBooks; openBooks = function (x) { rb.style.display = (G.f === 0 && x < 700) ? '' : 'none'; rb.style.transform = ''; return ob0(x); }; }
  {
    let d = null;
    rb.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (d || XO !== 'books' || (typeof BK !== 'undefined' && BK)) return; d = { id: e.pointerId, x: e.clientX, y: e.clientY, m: 0, sc: bkv.getBoundingClientRect().width / 1024 || 1 }; try { rb.setPointerCapture(e.pointerId); } catch (_) {} });
    rb.addEventListener('pointermove', (e) => {
      if (!d || e.pointerId !== d.id) return; const dx = (e.clientX - d.x) / d.sc, dy = (e.clientY - d.y) / d.sc, m = Math.hypot(dx, dy); d.m = Math.max(d.m, m);
      if (d.m < 8) return; rb.classList.add('drag'); rb.style.transform = `translateY(${Math.max(-16, Math.min(16, dy * 0.3))}px) rotate(${Math.max(-20, Math.min(20, dx * 0.25 + (dy > 0 ? dy * 0.12 : 0)))}deg)`;
    });
    const up = (e) => {
      if (!d || e.pointerId !== d.id) return; const o = d; d = null; try { rb.releasePointerCapture(e.pointerId); } catch (_) {} rb.classList.remove('drag');
      if (e.type === 'pointercancel' || o.m < 46) { rb.style.transform = ''; if (o.m < 8) { rb.classList.remove('tock'); void rb.offsetWidth; rb.classList.add('tock'); tone(170, 0.1, 'triangle', 0.09); tone(120, 0.14, 'triangle', 0.06, 0.08); } return; }
      clack(); tone(70, 0.6, 'sawtooth', 0.035, 0.25);
      if (!GH.book) { GH.book = 1; keep(); }
      setTimeout(() => { if (XO === 'books') closeX(); rb.style.transform = ''; setTimeout(() => { if (G.f === 0) shelfSet(true); }, 520); }, 620);
    };
    rb.addEventListener('pointerup', up); rb.addEventListener('pointercancel', up);
  }

  /* ===================== Etage 25: unten im Gang ===================== */
  const FL0 = floors[F0], FL1 = floors[F1], FL2 = floors[F2];
  $('div', 'gh-dark', FL0); { const c = $('div', 'gh-crack', FL0); c.style.cssText = 'left:738px;top:181px;width:244px;height:420px'; }
  $('div', 'gh-dim', FL1); $('div', 'gh-dim', FL2);
  const lamp = sp(F0, 'ab_5', 579, 300 + 128, 128, { act: 'ghlamp', z: 3002 }); lamp.classList.add('gh-lamp');
  const lampSet = () => FL0.classList.toggle('lit', !!GH.lamp); lampSet();
  ACT.ghlamp = (x) => walkTo(x + 96, 664, () => {
    if (!free()) return; G.face = -1; GH.lamp = GH.lamp ? 0 : 1; keep(); lampSet();
    if (GH.lamp) { tone(1047, 0.18, 'sine', 0.06); tone(1568, 0.3, 'sine', 0.05, 0.12); } else tone(330, 0.2, 'sine', 0.06);
  });
  zone(F0, 738, 181, 244, 420, 'ghout0', 860);
  ACT.ghout0 = () => walkTo(770, 660, () => {
    if (!free()) return; G.face = 1; creak();
    tnGo(0, DX0 + 34, () => { G.face = 1; shelfSet(true, true); shutT = setTimeout(() => shelfSet(false), 1700); });
  });
  // das alte Foto an der Wand
  { const p = $('div', 'gh-pin gh-need', FL0); p.style.cssText = 'left:420px;top:262px'; p.innerHTML = '<img src="img/gh_foto.jpg" alt="" draggable="false">'; p.dataset.act = 'ghfoto'; p.dataset.x = 466; }

  /* ----- die Leiter: unten (25) nur mit Licht, im ersten Stock (26) hinauf und hinunter, oben (27) nur hinunter */
  const LX = { [F0]: 257, [F1]: 267, [F2]: 300, [FK]: 252 };
  [[F0, 176, 40, 164, 380, F1, 'gh-need'], [F0, 150, 424, 216, 216, FK, 'gh-need'], [F1, 190, 44, 156, 286, F2, ''], [F1, 150, 334, 220, 300, F0, ''], [F2, 214, 190, 176, 470, F1, ''], [FK, 170, 30, 180, 600, F0, '']].filter((z) => z[0] !== FK && z[5] !== FK || floors[FK])
    .forEach(([f, l, t, w, h, to, cls]) => { const z = zone(f, l, t, w, h, 'ghlad', LX[f], cls); z.dataset.to = to; });
  ACT.ghlad = (x, el) => walkTo(x + 78, 648, () => {
    if (!free() || !el || Math.abs(G.x - x - 78) > 40) return; const to = +el.dataset.to, up = to === FK ? false : G.f === FK ? true : to > G.f;
    if (G.f === F0 && !GH.lamp) return;
    G.busy = true; G.face = -1; steps(up); girl.style.transition = 'opacity .35s'; const t0 = performance.now();
    (function climb() { const k = Math.min(1, (performance.now() - t0) / 420); G.x = G.tx = x + 78 - 70 * k; G.y = G.ty = 648 - (up ? 110 : -24) * k; if (k < 1) return requestAnimationFrame(climb); girl.style.opacity = 0; })();
    setTimeout(() => { G.busy = false; tnGo(to, LX[to] + 118, () => { girl.style.opacity = 1; G.face = 1; }); }, 560);
  });

  /* ===================== Etage 26: Türe mit Riegel (Rückwand vom Kleiderschrank), Mäuse ===================== */
  zone(F1, 764, 297, 270, 306, 'ghdoor1', 900);
  const BMAX = 26, bolt = $('div', 'gh-bolt', FL1); bolt.style.cssText = 'left:748px;top:418px;width:170px;height:73px';
  bolt.innerHTML = '<img class="b" src="img/gh_riegel_b.webp" alt=""><img class="s" src="img/gh_riegel_s.webp" alt="">';
  const bs = bolt.querySelector('.s'), boltPut = (dd) => { bs.style.transform = `translateX(${-dd}px)`; }; boltPut(GH.bolt ? BMAX : 0);
  const atDoor1 = () => G.f === F1 && Math.abs(G.x - 700) < 90;
  {
    let d = null;
    bolt.addEventListener('pointerdown', (e) => {
      e.stopPropagation(); if (d || !free() || G.f !== F1) return;
      if (!atDoor1()) { walkTo(700, 662, () => { G.face = 1; }); return; }
      if (GH.bolt) return; G.face = 1; d = { id: e.pointerId, x: e.clientX, sc: stageSc(), v: 0 }; bolt.classList.add('drag'); try { bolt.setPointerCapture(e.pointerId); } catch (_) {}
    });
    bolt.addEventListener('pointermove', (e) => { if (!d || e.pointerId !== d.id) return; const v = Math.max(0, Math.min(BMAX, (e.clientX - d.x) / d.sc)); if (Math.abs(v - d.v) > 5) tone(300 + v * 6, 0.03, 'square', 0.02); d.v = v; boltPut(v); });
    const up = (e) => {
      if (!d || e.pointerId !== d.id) return; const o = d; d = null; bolt.classList.remove('drag'); try { bolt.releasePointerCapture(e.pointerId); } catch (_) {}
      if (e.type !== 'pointercancel' && o.v >= 17) { GH.bolt = 1; keep(); boltPut(BMAX); clack(); return; }
      boltPut(0); if (o.v < 3) { bolt.classList.remove('no'); void bolt.offsetWidth; bolt.classList.add('no'); rattle(); }
    };
    bolt.addEventListener('pointerup', up); bolt.addEventListener('pointercancel', up);
  }
  const ward = (SPR.wardrobe || []).find((e) => e.parentNode === floors[1]), WX = 250;
  ACT.ghdoor1 = () => walkTo(700, 662, () => {
    if (!free() || !atDoor1()) return; G.face = 1;
    if (!GH.bolt) { bolt.classList.remove('no'); void bolt.offsetWidth; bolt.classList.add('no'); rattle(); tone(110, 0.12, 'triangle', 0.08, 0.05); return; }
    creak();
    tnGo(1, WX + 150, () => {
      G.face = -1; if (ward) pop(ward);
      if (!GH.wout) { GH.wout = 1; keep(); WV.open(WX, () => wardStart(true)); }   // das erste Mal: sie sieht, wie sie zwischen den Kleidern herauskommt
    });
  });
  zone(F1, 538, 530, 88, 100, 'ghmaus', 582);
  ACT.ghmaus = (x) => walkTo(x + 110, 668, () => { if (!free()) return; G.face = -1; MV.open(x, mausStart); });

  /* ===================== Etage 27: Guckloch, Dose mit dem Notenblatt, Eule ===================== */
  zone(F2, 846, 246, 84, 84, 'ghpeep', 888);
  ACT.ghpeep = (x) => walkTo(x - 76, 654, () => { if (!free()) return; G.face = 1; PV.open(x, peepStart); });
  const tin = sp(F2, GH.tin ? 'gh_dose_auf' : 'gh_dose', 836, 411, 58, { act: 'ghtin', z: 7 });
  const tinSet = () => { const n = GH.tin ? 'gh_dose_auf' : 'gh_dose', m = MAN[n]; tin.im.src = 'img/' + n + '.webp'; tin.style.width = 58 * m.w / m.h + 'px'; }; tinSet();
  ACT.ghtin = (x) => walkTo(x - 96, 656, () => { if (!free()) return; G.face = 1; TV.open(x, tinStart); });
  const night = () => (typeof NIGHT !== 'undefined' && NIGHT) || !!(TN.day && TN.day.ph >= 3);
  const owl = sp(F2, 'gh_eule_schlaf', 956, 413, 88, { act: 'ghowl', z: 7 }); owl.classList.add('gh-owl'); let owlT = 0, owlUp = false;
  const owlSet = (w) => { owl.im.src = 'img/gh_eule_' + (w ? 'wach' : 'schlaf') + '.webp'; };
  setInterval(() => { if (G.f === F2 && !owlUp) owlSet(night()); }, 1500);
  ACT.ghowl = (x) => walkTo(x - 150, 660, () => {
    if (!free()) return; G.face = 1; clearTimeout(owlT); owlUp = true; owlSet(true);
    owl.classList.remove('tilt'); void owl.offsetWidth; owl.classList.add('tilt'); tone(392, 0.28, 'sine', 0.07); tone(330, 0.5, 'sine', 0.07, 0.34);
    owlT = setTimeout(() => { owlUp = false; owlSet(night()); }, 2600);
  });

  /* ===================== Nahansichten ===================== */
  function GV(name, bg) {
    const v = xView('gv_' + name, '<div class="fv-bg"></div><div class="fv-st"></div>');
    v.classList.add('fv', 'ghv', 'ghv-' + name); const q = (s) => v.querySelector(s); if (bg) q('.fv-bg').style.backgroundImage = 'url(img/' + bg + '.jpg)';
    const xo = 'g_' + name, V = { name, v, xo, st: q('.fv-st'), run: 0, idle: true };
    V.live = (me) => V.run === me && XO === xo;
    V.later = (me, ms, fn) => setTimeout(() => { if (V.live(me)) fn(); }, ms);
    V.reset = () => { V.st.innerHTML = ''; return ++V.run; };
    V.open = (x, start) => { hush(); xOpen(xo, v, x, start); };
    V.sc = () => v.getBoundingClientRect().width / (v.offsetWidth || 1) || 1;
    (function watch() { if (XO !== xo && !V.idle) { V.run++; V.idle = true; } if (XO === xo) V.idle = false; requestAnimationFrame(watch); })();
    return V;
  }
  const vimg = (host, n, x, y, h, cls) => { const m = MAN[n], w = h * m.w / m.h, e = $('img', 'gh-i ' + (cls || ''), host); e.src = 'img/' + n + '.webp'; e.alt = ''; e.draggable = false; e.style.cssText = `left:${x - w / 2}px;top:${y - h}px;width:${w}px;height:${h}px`; e.w = w; e.h = h; return e; };
  const tap = (el, fn) => el.addEventListener('pointerdown', (e) => { e.stopPropagation(); fn(e); });

  /* ----- im Kleiderschrank: Kleider an der Stange zur Seite schieben, dahinter die niedrige Türe */
  const WV = GV('schrank', 'gh_c_schrank'), RAIL = 228, RX0 = 158, RX1 = 868, GAP = 48, KK = 0.62;
  function wardStart(out) {
    const me = WV.reset(), st = WV.st, dm = MAN.gh_c_tuer, dl = dm.at[0] - 64, dt = dm.at[1];
    const hole = $('div', 'gh-hole', st); hole.style.cssText = `left:${dl + 2}px;top:${dt + 2}px;width:${dm.w - 4}px;height:${dm.h - 4}px`;
    const door = $('img', 'gh-i gh-wdoor', st); door.src = 'img/gh_c_tuer.webp'; door.alt = ''; door.draggable = false; door.style.cssText = `left:${dl}px;top:${dt}px;width:${dm.w}px;height:${dm.h}px`;
    const xs = [214, 364, 512, 660, 808], els = [];
    for (let i = 0; i < 5; i++) { const kn = 'gh_kl' + [2, 0, 4, 3, 1][i], m = MAN[kn], e = $('img', 'gh-i gh-kl', st); e.src = 'img/' + kn + '.webp';   /* die langen Kleider hängen in der Mitte vor der Türe */ e.alt = ''; e.draggable = false; e.w = m.w * KK; e.r = 0; e.style.cssText = `left:0;top:${RAIL - 10}px;width:${e.w}px;height:${m.h * KK}px;z-index:${10 + i}`; els.push(e); }
    const put = () => els.forEach((e, i) => { e.style.transform = `translateX(${xs[i] - e.w / 2}px) rotate(${e.r}deg)`; });
    const move = (i, x) => {                                              // ein Bügel schiebt die Nachbarn vor sich her, an den Enden der Stange ist Schluss
      xs[i] = Math.max(RX0 + i * GAP, Math.min(RX1 - (4 - i) * GAP, x));
      for (let j = i + 1; j < 5; j++) xs[j] = Math.max(xs[j], xs[j - 1] + GAP);
      for (let j = i - 1; j >= 0; j--) xs[j] = Math.min(xs[j], xs[j + 1] - GAP);
    };
    const freeFrac = () => { const a = dl + 16, b = dl + dm.w - 16; let cov = 0; for (let k = 0; k <= 20; k++) { const x = a + (b - a) * k / 20; if (els.some((e, i) => Math.abs(x - xs[i]) < e.w * 0.36)) cov++; } return 1 - cov / 21; };
    let lock = !!out;
    els.forEach((e, i) => {
      let d = null;
      e.addEventListener('pointerdown', (ev) => { ev.stopPropagation(); if (d || lock || !WV.live(me)) return; d = { id: ev.pointerId, x: ev.clientX, x0: xs[i], sc: WV.sc(), last: xs[i] }; e.style.zIndex = 30; try { e.setPointerCapture(ev.pointerId); } catch (_) {} });
      e.addEventListener('pointermove', (ev) => {
        if (!d || ev.pointerId !== d.id) return; move(i, d.x0 + (ev.clientX - d.x) / d.sc); const v = xs[i] - d.last; d.last = xs[i];
        els.forEach((o, j) => { o.r = j === i ? Math.max(-7, Math.min(7, -v * 0.7)) : o.r * 0.6; }); if (Math.abs(v) > 6) tone(1500 + Math.random() * 500, 0.03, 'sine', 0.012); put();
      });
      const up = (ev) => { if (!d || ev.pointerId !== d.id) return; d = null; e.style.zIndex = 10 + i; try { e.releasePointerCapture(ev.pointerId); } catch (_) {} els.forEach((o) => { o.r = 0; }); put(); };
      e.addEventListener('pointerup', up); e.addEventListener('pointercancel', up);
    });
    tap(door, () => {
      if (lock || !WV.live(me)) return;
      if (freeFrac() < 0.6) { els.forEach((o, j) => { if (Math.abs(xs[j] - (dl + dm.w / 2)) < 190) o.r = j % 2 ? 5 : -5; }); put(); setTimeout(() => { els.forEach((o) => { o.r = 0; }); put(); }, 220); tone(1400, 0.05, 'sine', 0.02); return; }   // die Kleider hängen noch davor
      if (!GH.bolt) { door.classList.remove('no'); void door.offsetWidth; door.classList.add('no'); tone(140, 0.08, 'triangle', 0.09); tone(120, 0.1, 'triangle', 0.08, 0.14); tone(2100, 0.05, 'square', 0.015, 0.2); return; }   // von hinten verriegelt: sie wackelt nur, der Riegel klirrt
      lock = true; door.classList.add('auf'); creak();
      WV.later(me, 750, () => { closeX(); setTimeout(() => { if (!G.busy && G.f === 1) tnGo(F1, 700, () => { G.face = -1; }); }, 520); });
    });
    put();
    if (out) {                                                            // sie kommt von hinten: die Türe steht offen, die Kleider gehen auseinander
      door.classList.add('auf');
      WV.later(me, 500, () => { els.forEach((e) => e.classList.add('auto')); [158, 206, 254, 820, 868].forEach((x, i) => { xs[i] = x; }); put(); [0, 0.1, 0.2, 0.32].forEach((w) => tone(1500 + w * 900, 0.04, 'sine', 0.014, w)); });
      WV.later(me, 2300, () => closeX());
    }
  }
  // im Schlafzimmer: die Kleider im Schrank seitlich schieben öffnet den Blick in den Schrank, antippen wie immer die Kleiderwahl
  if (ward) {
    const z = zone(1, ward.base.l + 84, ward.base.t + 106, 104, 186, 'ghclo', WX, 'gh-zone'); z.style.touchAction = 'none'; let d = null;
    z.addEventListener('pointerdown', (e) => { d = { id: e.pointerId, x: e.clientX, m: 0, sc: stageSc() }; z.pulled = 0; try { z.setPointerCapture(e.pointerId); } catch (_) {} });
    z.addEventListener('pointermove', (e) => { if (!d || e.pointerId !== d.id) return; e.stopPropagation(); d.m = Math.max(d.m, Math.abs(e.clientX - d.x) / d.sc); });   // kein Schwenk der Kamera beim Schieben
    const up = (e) => { if (!d || e.pointerId !== d.id) return; z.pulled = e.type === 'pointerup' && d.m >= 22 ? 1 : 0; d = null; try { z.releasePointerCapture(e.pointerId); } catch (_) {} };
    z.addEventListener('pointerup', up); z.addEventListener('pointercancel', up);
    ACT.ghclo = (x, el) => {
      if (el && el.pulled) { el.pulled = 0; return walkTo(x + 150, 700, () => { if (!free()) return; G.face = -1; tone(1500, 0.04, 'sine', 0.02); WV.open(x, () => wardStart(false)); }); }
      return ACT.outfit(x);
    };
  }

  /* ----- die Mäuse: eine nach der andern traut sich heraus, immer drei (das Zahlenschloss im Keller fragt nach ihnen) */
  const MV = GV('maus', 'gh_c_maus');
  function mausStart() {
    const me = MV.reset(), st = MV.st, n = 3;
    [['gh_maus2', 792, 610, 170], ['gh_maus1', 452, 592, 250], ['gh_maus0', 628, 600, 262]].slice(0, n).forEach(([im, x, y, h], i) => {
      const e = vimg(st, im, x, y, h, 'gh-mouse'); e.style.opacity = 0; const sq = () => { pop(e); [0, 0.1].forEach((w) => tone(2300 - i * 260 + w * 800, 0.06, 'sine', 0.05, w)); };
      MV.later(me, 900 + i * 1300, () => { e.style.opacity = 1; sq(); }); tap(e, () => { if (+e.style.opacity) sq(); });
    });
    if (n !== GH.mice) { GH.mice = n; keep(); }
  }

  /* ----- das alte Foto und der Brief (zum Selberlesen, darum ohne Stimme) */
  const LETTER = ['Kochana Przyjaciółko', 'To jest nasze tajne przejście.', 'Nie zdradź go nikomu!', 'Na górze mieszka sowa. Bądź cicho!', 'Twoja najlepsza przyjaciółka'];
  const PHV = GV('foto', 'gh_gang0');
  function fotoStart() {
    const me = PHV.reset(), st = PHV.st; const ph = $('div', 'gh-photo', st); ph.innerHTML = '<img src="img/gh_foto.jpg" alt="" draggable="false">';
    const le = $('div', 'gh-letter', st); le.innerHTML = LETTER.map((l) => '<p>' + l + '</p>').join('');
    const env = vimg(st, 'gh_brief', 800, 668, 196, 'gh-env'); tap(env, () => { if (!PHV.live(me)) return; pop(env); tone(880, 0.06, 'sine', 0.04); tone(660, 0.1, 'sine', 0.04, 0.07); le.classList.toggle('on'); if (!GH.let) { GH.let = 1; keep(); } });
  }
  ACT.ghfoto = (x) => walkTo(x + 100, 660, () => { if (!free() || !GH.lamp) return; G.face = -1; PHV.open(x, fotoStart); });

  /* ----- die Blechdose: Notenblatt mit fünf farbigen Noten, fünf Murmeln in denselben Farben */
  const TUNE = ['G4', 'A4', 'E4', 'D4', 'C4'], COL = { C4: '#e5484d', D4: '#f3b72f', E4: '#3fae5a', G4: '#3b82e6', A4: '#9b59d0' }, STEP = { C4: 0, D4: 1, E4: 2, G4: 4, A4: 5 };
  function sheet(h) {                                                     // das Blatt mit den Noten (per Code gemalt): Farbe = Taste, Höhe = Ton
    const m = MAN.gh_noten, k = h / m.h, d = $('div', 'gh-sheet', null); d.style.cssText = `width:${m.w * k}px;height:${h}px`; d.innerHTML = '<img src="img/gh_noten.webp" alt="" draggable="false">';
    TUNE.forEach((n, i) => {
      const x = (66 + i * 44) * k, y = (124.6 - STEP[n] * 3.85) * k, up = true;
      const s = $('i', 'gh-stem', d); s.style.cssText = `left:${x + (up ? 11 : -11) * k}px;top:${y + (up ? 0 : 38 * k)}px;height:${38 * k}px;width:${Math.max(2, 2.4 * k)}px`;
      const o = $('i', 'gh-note', d); o.style.cssText = `left:${x}px;top:${y}px;width:${25 * k}px;height:${18 * k}px;background:${COL[n]}`;
    });
    return d;
  }
  const TV = GV('dose', 'gh_gang2');
  function tinStart() {
    const me = TV.reset(), st = TV.st; let box = null;
    const draw = () => { if (box) box.remove(); box = vimg(st, GH.tin ? 'gh_dose_auf' : 'gh_dose', GH.tin ? 330 : 300, 640, 290, 'gh-tin'); tap(box, () => { if (!TV.live(me) || GH.tin) { pop(box); return; } GH.tin = 1; keep(); tinSet(); clack(); draw(); out(); }); };
    const marb = vimg(st, 'gh_murmeln', 668, 706, 176, 'gh-marb');
    const MC = [[0.26, 0.24, 'G4'], [0.76, 0.3, 'C4'], [0.5, 0.52, 'D4'], [0.2, 0.74, 'E4'], [0.76, 0.76, 'A4']];   // Mitte jeder Murmel im Bild und ihr Ton (Farbe wie die Taste)
    tap(marb, (e) => { if (!marb.classList.contains('on')) return; const r = marb.getBoundingClientRect(), u = (e.clientX - r.left) / r.width, v = (e.clientY - r.top) / r.height; let b = MC[0], bd = 9; MC.forEach((c) => { const q = Math.hypot(u - c[0], v - c[1]); if (q < bd) { bd = q; b = c; } }); note(b[2]); pop(marb); });
    const sh = sheet(440); sh.classList.add('gh-tsheet'); sh.style.left = '610px'; sh.style.top = '44px'; st.appendChild(sh);
    tap(sh, () => { if (!TV.live(me) || !sh.classList.contains('on') || GH.sheet) return; GH.sheet = 1; keep(); sh.classList.add('take'); tone(784, 0.1, 'sine', 0.05); tone(1047, 0.16, 'sine', 0.05, 0.1); });   // sie steckt das Blatt ein
    const out = () => { TV.later(me, 250, () => marb.classList.add('on')); if (!GH.sheet) TV.later(me, 600, () => sh.classList.add('on')); };
    draw(); if (GH.tin) out();
  }

  /* ----- das Guckloch: Blick ins Spielzimmer (von hinten gesehen, darum seitenverkehrt) */
  const PV = GV('guck', 'gh_gang2');
  function peepStart() {
    const me = PV.reset(), st = PV.st, eye = $('div', 'gh-eye', st), sc = $('div', 'gh-scene', eye), c = floors[2].cloneNode(true);
    c.style.top = '0'; c.querySelectorAll('[id]').forEach((e) => e.removeAttribute('id')); c.querySelectorAll('[data-act]').forEach((e) => e.removeAttribute('data-act'));
    sc.appendChild(c);
    const s = 0.8, wx = 790, wy = 420; sc.style.width = '5760px'; sc.style.height = '768px'; sc.style.transform = `translate(${270 + wx * s}px,${270 - wy * s}px) scale(${-s},${s})`;
    tone(660, 0.12, 'sine', 0.03);
  }

  /* ===================== Klavier: fünf farbige Tasten, die Melodie vom Blatt, die Klapptreppe ===================== */
  Object.keys(COL).forEach((n) => { if (keyEl[n]) { const d = $('i', 'gh-dot', keyEl[n]); d.style.background = COL[n]; } });
  const ps = $('div', 'gh-psheet', cu.querySelector('.cu-top')); ps.appendChild(sheet(250));
  const inv = $('div', '', stage); inv.id = 'gh-inv'; inv.appendChild(sheet(58)); const big = $('div', '', stage); big.id = 'gh-big'; big.appendChild(sheet(560));
  inv.addEventListener('pointerdown', (e) => { e.stopPropagation(); big.classList.add('on'); tone(784, 0.08, 'sine', 0.04); });
  big.addEventListener('pointerdown', (e) => { e.stopPropagation(); big.classList.remove('on'); });
  setInterval(() => { ps.style.display = GH.sheet ? '' : 'none'; inv.classList.toggle('on', !!GH.sheet && !GH.st && !view() && !piano() && (G.f <= 2 || inGh())); if (!GH.sheet || GH.st) big.classList.remove('on'); }, 400);
  const SX = 4250, ST_T = 60, ST_B = WALL + 72, tm = MAN.gh_treppe, th = ST_B - ST_T, tw = th * tm.w / tm.h, lm = MAN.gh_luke, lk = tw / lm.tx[3];
  const stair = $('div', 'gh-stair', floors[2]); stair.style.cssText = `left:${SX - tw / 2}px;top:${ST_T}px;width:${tw}px;height:${th}px`; stair.innerHTML = '<img src="img/gh_treppe.webp" alt="">'; stair.dataset.act = 'ghstair'; stair.dataset.x = SX;
  const luke = $('div', 'gh-luke', floors[2]); luke.style.cssText = `left:${SX - tw / 2 + lm.tx[0] * lk}px;top:${ST_T + lm.tx[1] * lk}px;width:${lm.tx[2] * lk}px;height:${lm.tx[2] * lk * lm.h / lm.w}px`; luke.innerHTML = '<img src="img/gh_luke.webp" alt="">'; luke.dataset.act = 'ghluke'; luke.dataset.x = SX;
  if (typeof scHatch !== 'undefined') scHatch.style.display = 'none'; if (typeof scLad !== 'undefined') scLad.style.display = 'none';   // die runde Luke und die dicke Leiter von früher gibt es hier nicht mehr
  if (typeof scHole !== 'undefined') { scHole.style.display = 'none'; const h = zone(8, 232, 668, 196, 76, 'atdown', 200, 'gh-ahole'); h.innerHTML = '<i class="f"></i><i class="h"></i><b></b><b></b>'; }   // auf dem Dachboden: die offene Luke mit den Enden der Handläufe statt dem runden Deckel
  if (typeof SC !== 'undefined' && SC.lad && !GH.st) { GH.st = 1; keep(); }      // wer die alte Leiter schon hatte, hat die Treppe
  { const d0 = ACT.atdown; ACT.atdown = function () { if (typeof qToast !== 'undefined' && qToast.textContent.indexOf('Strych!') === 0) qToast.classList.remove('on'); return d0.apply(this, arguments); }; }   /* der Begrüssungs-Text vom Dachboden geht nicht mit ins Musikzimmer */
  const stairSet = () => { stair.classList.toggle('out', !!GH.st); luke.style.visibility = GH.st ? 'hidden' : ''; }; stairSet();
  ACT.ghluke = (x) => walkTo(x - 150, 700, () => { if (!free()) return; G.face = 1; luke.classList.remove('scno'); void luke.offsetWidth; luke.classList.add('scno'); rattle(); });
  ACT.ghstair = (x) => walkTo(x, 668, () => {
    if (!free() || !GH.st) return; steps(true);
    tnGo(8, 486, () => { G.face = 1; if (typeof SC !== 'undefined' && !SC.seen) { SC.seen = 1; tnSave(); lgToast('Strych! Leży tu dużo starych rzeczy. Dotknij ich.', 4200); } });
  });
  function stairFound() {
    GH.st = 1; if (typeof SC !== 'undefined') SC.lad = 1; keep(); tone(92, 0.5, 'triangle', 0.1, 0.5);
    setTimeout(() => { if (piano()) closePiano(); setTimeout(() => { [0, 0.16, 0.32, 0.48, 0.64, 0.8].forEach((w, i) => tone(300 - i * 22, 0.1, 'square', 0.04, w)); tone(130, 0.35, 'triangle', 0.1, 1.2); luke.style.visibility = 'hidden'; stair.classList.add('out'); setTimeout(() => fx('✨', SX, 150, 2, 5), 1300); }, 750); }, 900);
  }
  { let seq = []; const press0 = press; press = function (n) { press0(n); if (!piano()) return; seq.push(n); if (seq.length > 5) seq.shift(); if (!GH.st && seq.join() === TUNE.join()) { seq = []; stairFound(); } }; }

  /* ===================== der Hund bleibt im Haus, wenn sie im Gang ist ===================== */
  const dogHome = () => { if (D.f > 2) { D.f = 0; floors[0].appendChild(dog); D.x = 520; D.y = 715; } D.goal = null; dog.style.opacity = 1; if (typeof dhDog !== 'undefined') dhDog.style.opacity = 0; };
  { const pd0 = window.plDog; window.plDog = function () { if (inGh()) return dogHome(); return pd0 ? pd0.apply(this, arguments) : undefined; }; }
  if (inGh()) { dogHome(); stage.classList.add('intown'); window.addEventListener('load', () => { if (inGh()) dogHome(); }); }

  window.__gh = { GH, F0, F1, F2, TUNE, COL, LETTER, shelfSet, isOpen: () => isOpen, lampSet, stairSet, boltPut, BMAX, DX0, free, LX,
    kit: { GV, vimg, tap, zone, creak, clack, rattle, steps, note, stageSc, keep, pop, hush, dogHome, view, piano } };
})();
