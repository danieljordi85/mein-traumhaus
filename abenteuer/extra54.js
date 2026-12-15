/* Keller und Tunnel (nur Abenteuer-Fassung), Kette B der Geheimnisse. Baut auf dem Geheimgang hinter der Wand auf (extra53.js).
   Ablauf: Unten im Gang (Etage 25) führt die Leiter auch nach unten, in die Kellerstufe (28). Dort versperrt ein Gitter mit drei Zahlenrädern den Bogen.
   Über jedem Rad ist ein Bild eingeritzt (Maus, Eule, Murmel), dieselben drei stehen gross im Stein daneben: sie zählt oben im Gang nach
   (3 Mäuse, 1 Eule, 5 Murmeln). Im Keller (29) ist es dunkel: an der Kurbel drehen (zwei ganze Runden), dann brennen die Lampen.
   Vorratsraum und Papas Werkstatt, drei Fässer: klopfen (eines klingt hohl), am Zapfhahn ziehen: bei den vollen fällt ein Tropfen, beim hohlen
   geht der Fassboden auf. Dahinter liegt der gemauerte Geheimgang mit der Truhe (Etage 9, früher hinter dem Spiegel auf dem Dachboden).
   An seinem Ende führen Sprossen hinauf in den Brunnen im Garten. Im Gang sitzt eine runde Türe mit zwei Handabdrücken: sie geht nur zu zweit auf
   (die Freundin aus dem lila Zimmer legt von drüben die Hand auf, sobald sie einmal bei ihr war; nachts schläft sie). Dahinter der Tunnel (30) bis
   hinter den Bühnenvorhang im lila Zimmer (20). Falltüre: von der Kellertreppe aus den Riegel zurückschieben, dann geht sie auf; im Wohnzimmer liegt
   sie unter dem runden Teppich (den Teppich kann man immer wegziehen, die Falltüre klemmt, bis der Riegel offen ist).
   Keine Pfeile, keine gesprochenen Tipps, keine Sterne. Gefundenes bleibt gefunden, jede Türe geht danach von beiden Seiten auf.
   Stand: TN.gh = { ..., gate, light, fass, trap, rug, well, fr2, hand }. Bilder: process54.py. */
(function () {
  const GHX = window.__gh;
  if (typeof TN === 'undefined' || !GHX || !GHX.kit || !MAN.ke_gitter || !MAN.ke_fass || !floors[30]) return;
  const { GH, F0 } = GHX, K = GHX.kit, { GV, vimg, tap, zone, creak, clack, rattle, steps, stageSc, keep, pop } = K;
  const FK = 28, FC = 29, FT = 30, FB = 9, FR = 20;
  const free = GHX.free, night = () => typeof NIGHT !== 'undefined' && NIGHT, WIN = typeof WINTER !== 'undefined' && WINTER;
  const wig = (el, c) => { el.classList.remove(c); void el.offsetWidth; el.classList.add(c); };
  const knock = (f, v) => [0, 0.16].forEach((w) => { tone(f, 0.07, 'triangle', v || 0.1, w); tone(f * 0.52, 0.12, 'sine', (v || 0.1) * 0.8, w + 0.01); });
  const duck = (then) => { G.busy = true; G.scale = 0.84; girl.style.transition = 'opacity .35s'; setTimeout(() => { girl.style.opacity = 0; }, 160); setTimeout(() => { G.busy = false; then(); }, 560); };
  const back = () => { G.scale = 1; girl.style.opacity = 1; };

  /* ===================== Etage 28: Kellerstufe im Wandgang, Gitter mit drei Zahlenrädern ===================== */
  const FLK = floors[FK]; $('div', 'gh-dim', FLK);
  const SVG = {
    maus: '<circle cx="17" cy="19" r="9"/><circle cx="43" cy="19" r="9"/><circle cx="30" cy="35" r="15"/><circle cx="24" cy="32" r="1.8" class="f"/><circle cx="36" cy="32" r="1.8" class="f"/><circle cx="30" cy="40" r="2.2" class="f"/><path d="M19 41l-9-2M19 44l-9 3M41 41l9-2M41 44l9 3"/>',
    eule: '<path d="M16 14l7 7M44 14l-7 7"/><path d="M30 12c-11 0-16 9-16 22s6 18 16 18 16-5 16-18-5-22-16-22z"/><circle cx="23" cy="27" r="6"/><circle cx="37" cy="27" r="6"/><circle cx="23" cy="27" r="1.8" class="f"/><circle cx="37" cy="27" r="1.8" class="f"/><path d="M30 31l-3 5h6z"/><path d="M22 43q4 4 8 0q4 4 8 0"/>',
    murmel: '<circle cx="30" cy="31" r="19"/><path class="c" d="M15 40C19 23 31 33 45 20C42 38 29 30 15 40z"/><path d="M17 23q4-7 11-8"/><circle cx="20" cy="27" r="1.6" class="f"/><path d="M20 53q10 4 20 0"/>' };
  const CODE = [['maus', 3], ['eule', 1], ['murmel', 5]];
  const carve = (k) => '<svg class="ke-carve" viewBox="0 0 60 60">' + SVG[k] + '</svg>';
  { const s = $('div', 'ke-slab', FLK); s.style.cssText = 'left:404px;top:318px'; s.innerHTML = CODE.map(([k]) => carve(k)).join(''); }
  const GX = 768, GW = 244, GT = 214, GHH = 392;                                   // der Bogen im Bild
  const gate = $('div', 'ke-gate', FLK); gate.style.cssText = `left:${GX}px;top:${GT}px;width:${GW}px;height:${GHH}px`; gate.innerHTML = '<img src="img/ke_gitter.webp" alt="" draggable="false">';
  const gz = zone(FK, GX - 20, GT - 10, GW + 40, GHH + 40, 'kegate', 890);
  const gateSet = () => gate.classList.toggle('auf', !!GH.gate); gateSet();
  const LV = GV('schloss', 'ke_gang'); let dial = [0, 0, 0];
  function lockStart() {
    const me = LV.reset(), st = LV.st; let done = false, chk = 0;
    const g = $('img', 'gh-i ke-lgate', st); g.src = 'img/ke_gitter.webp'; g.alt = ''; g.draggable = false;
    const pl = $('div', 'ke-plate', st); const els = [];
    CODE.forEach(([k], i) => {
      const c = $('div', 'ke-dialbox', pl); c.innerHTML = carve(k) + '<div class="ke-dial"><b>' + dial[i] + '</b></div>'; const d = c.querySelector('.ke-dial'), b = d.querySelector('b'); els.push(d);
      tap(d, () => {
        if (done || !LV.live(me)) return; dial[i] = (dial[i] + 1) % 10; b.textContent = dial[i]; wig(d, 'tick'); tone(620 + dial[i] * 36, 0.05, 'square', 0.05); tone(210, 0.05, 'triangle', 0.05, 0.03);
        const my = ++chk; LV.later(me, 850, () => {
          if (my !== chk || done || !CODE.every(([, n], j) => dial[j] === n)) return; done = true;
          pl.classList.add('ok'); [0, 0.11, 0.22].forEach((w) => tone(880, 0.05, 'square', 0.07, w)); tone(1319, 0.35, 'sine', 0.09, 0.42);
          GH.gate = 1; keep();
          LV.later(me, 1300, () => { closeX(); setTimeout(() => { gateSet(); creak(); }, 500); });
        });
      });
    });
  }
  ACT.kegate = () => walkTo(700, 664, () => {
    if (!free() || G.f !== FK) return; G.face = 1;
    if (!GH.gate) return LV.open(890, lockStart);
    steps(false); duck(() => tnGo(FC, 300, () => { back(); G.face = 1; }));
  });

  /* ===================== Etage 29: der Keller (Vorratsraum, Werkstatt, drei Fässer) ===================== */
  const FLC = floors[FC]; const dark = $('div', 'ke-dark', FLC);
  const lightSet = (k) => { const v = GH.light ? 1 : Math.max(0, Math.min(1, k || 0)); dark.style.opacity = 1 - v; FLC.classList.toggle('lit', !!GH.light); };
  zone(FC, 190, 226, 208, 372, 'keback', 300);                                    // der Bogen zurück in den Gang
  ACT.keback = () => walkTo(300, 652, () => { if (!free() || G.f !== FC) return; steps(true); duck(() => tnGo(FK, 890, () => { back(); G.face = -1; })); });
  // die Kurbel: zwei ganze Runden drehen, dann brennen die Lampen (lässt sie vorher los, werden sie wieder dunkel)
  const CX = 96, CY = 262, crank = $('div', 'ke-crank', FLC); crank.style.cssText = `left:${CX - 34}px;top:${CY - 38}px`; crank.innerHTML = '<img src="img/ke_kurbel.webp" alt="" draggable="false">';
  const cim = crank.querySelector('img'); let cAng = 0;
  {
    let d = null, fade = 0;
    const ang = (e) => { const r = crank.getBoundingClientRect(), sc = stageSc(); return Math.atan2(e.clientY - (r.top + 38 * sc), e.clientX - (r.left + 34 * sc)); };
    crank.addEventListener('pointerdown', (e) => {
      e.stopPropagation(); if (d || !free() || G.f !== FC) return;
      if (Math.abs(G.x - 210) > 130) { walkTo(210, 664, () => { G.face = -1; }); return; }
      G.face = -1; cancelAnimationFrame(fade); d = { id: e.pointerId, a: ang(e), sum: 0, tick: 0 }; crank.classList.add('drag'); try { crank.setPointerCapture(e.pointerId); } catch (_) {}
    });
    crank.addEventListener('pointermove', (e) => {
      if (!d || e.pointerId !== d.id) return; e.stopPropagation(); const a = ang(e); let da = a - d.a; if (da > Math.PI) da -= 2 * Math.PI; if (da < -Math.PI) da += 2 * Math.PI; d.a = a; d.sum += da; cAng += da;
      cim.style.transform = `rotate(${cAng}rad)`; const t = Math.floor(Math.abs(d.sum) / 0.52); if (t !== d.tick) { d.tick = t; tone(180 + (t % 6) * 14, 0.04, 'square', 0.03); }
      if (!GH.light) { const k = Math.abs(d.sum) / (4 * Math.PI); lightSet(k * 0.8); if (k >= 1) { GH.light = 1; keep(); lightSet(1); tone(1047, 0.2, 'sine', 0.07); tone(1568, 0.4, 'sine', 0.06, 0.14); } }
    });
    const up = (e) => {
      if (!d || e.pointerId !== d.id) return; const o = d; d = null; crank.classList.remove('drag'); try { crank.releasePointerCapture(e.pointerId); } catch (_) {}
      if (Math.abs(o.sum) < 0.15) { wig(crank, 'no'); rattle(); }
      if (!GH.light) { let k = Math.min(1, Math.abs(o.sum) / (4 * Math.PI)) * 0.8; (function f() { k -= 0.012; lightSet(k); if (k > 0 && !GH.light) fade = requestAnimationFrame(f); })(); }
    };
    crank.addEventListener('pointerup', up); crank.addEventListener('pointercancel', up);
  }
  lightSet(0);
  // kleine Dinge zum Antippen: Einmachgläser klingen, Werkzeug klopft
  zone(FC, 430, 124, 258, 460, 'keglas', 560, 'ke-need'); zone(FC, 1440, 150, 392, 250, 'kewerk', 1640, 'ke-need');
  ACT.keglas = (x) => walkTo(x + 150, 668, () => { if (!free() || !GH.light) return; G.face = -1; [0, 0.09, 0.2].forEach((w, i) => tone(1700 + i * 260 + Math.random() * 200, 0.12, 'sine', 0.05, w)); });
  ACT.kewerk = (x) => walkTo(x, 668, () => { if (!free() || !GH.light) return; [0, 0.22, 0.44].forEach((w) => { tone(420, 0.04, 'square', 0.06, w); tone(160, 0.08, 'triangle', 0.08, w + 0.01); }); });
  // die drei Fässer: klopfen, am Zapfhahn ziehen
  const BX = [1035, 1965, 2185], BH = 250, BY = 650, HOLLOW = 2, kB = BH / MAN.ke_fass.h, BW = MAN.ke_fass.w * kB;
  const barrels = BX.map((x, i) => { const b = sp(FC, 'ke_fass', x, BY, BH, { act: 'kefass', z: BY }); b.dataset.i = i; b.classList.add('ke-fass'); return b; });
  const bOpen = sp(FC, 'ke_fass_auf', BX[HOLLOW] - (MAN.ke_fass_auf.w - MAN.ke_fass.w) * kB / 2, BY, BH, { act: 'kefassin', z: BY }); bOpen.dataset.x = BX[HOLLOW];
  const taps = BX.map((x, i) => { const t = sp(FC, 'ke_hahn', x + 14, BY - 30, 54, { act: 'kehahn', z: BY + 1 }); t.dataset.i = i; t.dataset.x = x; t.classList.add('ke-hahn'); t.style.touchAction = 'none'; return t; });
  const fassSet = () => { const o = !!GH.fass; barrels[HOLLOW].style.display = o ? 'none' : ''; taps[HOLLOW].style.display = o ? 'none' : ''; bOpen.style.display = o ? '' : 'none'; }; fassSet();
  ACT.kefass = (x, el) => walkTo(x - 150, 690, () => {
    if (!free() || !GH.light || !el) return; G.face = 1; const hollow = +el.dataset.i === HOLLOW;
    setTimeout(() => { if (hollow) { knock(300, 0.11); tone(150, 0.5, 'sine', 0.07, 0.03); tone(150, 0.5, 'sine', 0.06, 0.19); wig(el, 'wob'); } else { knock(120, 0.12); wig(el, 'thud'); } }, 150);
  });
  taps.forEach((t) => {
    let d = null;
    t.addEventListener('pointerdown', (e) => { d = { id: e.pointerId, x: e.clientX, y: e.clientY, m: 0, sc: stageSc() }; t.pulled = 0; try { t.setPointerCapture(e.pointerId); } catch (_) {} });
    t.addEventListener('pointermove', (e) => { if (!d || e.pointerId !== d.id) return; e.stopPropagation(); d.m = Math.max(d.m, Math.hypot(e.clientX - d.x, e.clientY - d.y) / d.sc); });
    const up = (e) => { if (!d || e.pointerId !== d.id) return; t.pulled = e.type === 'pointerup' && d.m >= 16 ? 1 : 0; d = null; try { t.releasePointerCapture(e.pointerId); } catch (_) {} };
    t.addEventListener('pointerup', up); t.addEventListener('pointercancel', up);
  });
  ACT.kehahn = (x, el) => {
    const pulled = el && el.pulled; if (el) el.pulled = 0;
    walkTo(x - 150, 690, () => {
      if (!free() || !GH.light || !el) return; G.face = 1; const i = +el.dataset.i;
      if (!pulled) { wig(el, 'no'); rattle(); return; }                              // nur antippen: der Hahn wackelt
      wig(el, 'turn'); tone(520, 0.05, 'square', 0.05); tone(390, 0.06, 'square', 0.04, 0.08);
      if (i !== HOLLOW) { const dr = $('i', 'ke-drop', FLC); dr.style.cssText = `left:${x + 26}px;top:${BY - 34}px`; setTimeout(() => { tone(1250, 0.07, 'sine', 0.06); tone(900, 0.1, 'sine', 0.04, 0.05); }, 520); setTimeout(() => dr.remove(), 900); return; }
      setTimeout(() => { clack(); GH.fass = 1; keep(); fassSet(); creak(); }, 420);
    });
  };
  ACT.kefassin = (x) => walkTo(x - 30, 664, () => { if (!free() || !GH.fass || G.f !== FC) return; G.face = 1; steps(false); duck(() => tnGo(FB, 200, () => { back(); G.face = 1; })); });

  /* ----- die Kellertreppe zur Falltüre: erst den Riegel zurückschieben (Nahansicht), dann geht sie auf ----- */
  zone(FC, 700, 70, 222, 528, 'ketreppe', 742, 'ke-need');
  const FV = GV('fall', 'ke_bg0');
  function fallStart() {
    const me = FV.reset(), st = FV.st; let done = false;
    $('div', 'ke-fframe', st); const door = vimg(st, 'ke_fall', 576, 520, 300, 'ke-fdoor');
    const bolt = $('div', 'gh-bolt ke-fbolt', st); bolt.style.cssText = 'left:236px;top:372px;width:254px;height:109px'; bolt.innerHTML = '<img class="b" src="img/gh_riegel_b.webp" alt=""><img class="s" src="img/gh_riegel_s.webp" alt="">';
    const bs = bolt.querySelector('.s'), MAXB = 39, put = (v) => { bs.style.transform = `translateX(${-v}px)`; }; put(0);
    const glow = $('div', 'ke-fglow', st);
    const open = () => {
      if (done) return; done = true; GH.trap = 1; keep(); clack();
      FV.later(me, 500, () => { creak(); door.classList.add('up'); glow.classList.add('on'); });
      FV.later(me, 1500, () => { closeX(); setTimeout(() => upstairs(true), 450); });
    };
    tap(door, () => { if (!done) { wig(door, 'no'); rattle(); } });
    let d = null;
    bolt.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (d || done || !FV.live(me)) return; d = { id: e.pointerId, x: e.clientX, sc: FV.sc(), v: 0 }; bolt.classList.add('drag'); try { bolt.setPointerCapture(e.pointerId); } catch (_) {} });
    bolt.addEventListener('pointermove', (e) => { if (!d || e.pointerId !== d.id) return; const v = Math.max(0, Math.min(MAXB, (e.clientX - d.x) / d.sc)); if (Math.abs(v - d.v) > 6) tone(300 + v * 5, 0.03, 'square', 0.02); d.v = v; put(v); });
    const up = (e) => {
      if (!d || e.pointerId !== d.id) return; const o = d; d = null; bolt.classList.remove('drag'); try { bolt.releasePointerCapture(e.pointerId); } catch (_) {}
      if (e.type !== 'pointercancel' && o.v >= 25) { put(MAXB); return open(); }
      put(0); if (o.v < 4) { wig(bolt, 'no'); rattle(); }
    };
    bolt.addEventListener('pointerup', up); bolt.addEventListener('pointercancel', up);
  }
  ACT.ketreppe = () => walkTo(742, 660, () => {
    if (!free() || !GH.light || G.f !== FC || Math.abs(G.x - 742) > 40) return; G.face = 1; steps(true);
    if (!GH.trap) return FV.open(742, fallStart);
    G.busy = true; girl.style.transition = 'opacity .35s'; const t0 = performance.now();
    (function climb() { const k = Math.min(1, (performance.now() - t0) / 460); G.x = G.tx = 742 + 70 * k; G.y = G.ty = 660 - 120 * k; if (k < 1) return requestAnimationFrame(climb); girl.style.opacity = 0; })();
    setTimeout(() => { G.busy = false; upstairs(false); }, 600);
  });

  /* ===================== Wohnzimmer: Teppich wegziehen, darunter die Falltüre ===================== */
  const rug = (SPR.rug_round || []).find((e) => e.parentNode === floors[0]), RX = 780, RS = 236;
  const fall = sp(0, 'ke_fall', RX, 724, 88, { act: 'kefall', z: 1 }); fall.classList.add('ke-fall');
  const fallO = sp(0, 'ke_fall_auf', RX, 724, 88 * MAN.ke_fall_auf.h / MAN.ke_fall.h, { z: 1 }); fallO.style.display = 'none'; fallO.style.pointerEvents = 'none';
  const rz = rug ? zone(0, rug.base.l, rug.base.t, parseFloat(rug.style.width) || 330, rug.base.h, 'kerug', RX) : null;
  const rugPut = (dx, quick) => { if (!rug) return; rug.style.transition = rz.style.transition = quick ? 'none' : 'transform .45s ease-out'; rug.style.transform = rz.style.transform = `translateX(${dx}px)`; };
  const rugPos = () => (GH.rug || 0) * RS;
  if (rug) {
    rz.style.touchAction = 'none'; rugPut(rugPos(), true); let d = null;
    const onRug = () => G.f === 0 && D.f === 0 && !D.goal && Math.abs(D.x - (RX + rugPos())) < 190;      // der Hund liegt gerade auf dem Teppich
    const down = (el) => (e) => { if (d || (el === dog && !onRug())) return; d = { id: e.pointerId, el, x: e.clientX, dx: 0, sc: stageSc() }; el.pulled = 0; try { el.setPointerCapture(e.pointerId); } catch (_) {} };
    const move = (e) => {
      if (!d || e.pointerId !== d.id) return; d.dx = (e.clientX - d.x) / d.sc; if (d.el !== dog || Math.abs(d.dx) >= 14) e.stopPropagation(); if (Math.abs(d.dx) < 14 || !free() || G.f !== 0) return;
      const p0 = rugPos(); rugPut(Math.max(-RS, Math.min(RS, p0 + d.dx)), true);
    };
    const up = (e) => {
      if (!d || e.pointerId !== d.id) return; const o = d; d = null; try { o.el.releasePointerCapture(e.pointerId); } catch (_) {}
      if (Math.abs(o.dx) >= 14) o.el.pulled = 1;
      if (e.type === 'pointerup' && Math.abs(o.dx) >= 60 && free() && G.f === 0) { const n = Math.max(-1, Math.min(1, (GH.rug || 0) + (o.dx > 0 ? 1 : -1))); if (n !== (GH.rug || 0)) { GH.rug = n; keep(); tone(140, 0.25, 'sawtooth', 0.02); if (o.el === dog) D.hop = 1; } }
      rugPut(rugPos());
    };
    [rz, dog].forEach((el) => { el.addEventListener('pointerdown', down(el)); el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); });
    { const dog0 = ACT.dog; ACT.dog = function () { if (dog.pulled) { dog.pulled = 0; return; } return dog0.apply(this, arguments); }; }   // am Teppich unter dem Hund gezogen: das war kein Streicheln
    // liegt der Teppich neben der Falltüre, stellt sich der Hund nicht auf die Falltüre
    window.__dogX = (x) => (G.f === 0 && D.f === 0 && GH.rug && Math.abs(x - RX) < 210 ? (x < RX ? RX - 210 : RX + 210) : x);
  }
  ACT.kerug = (x, el) => { if (el && el.pulled) { el.pulled = 0; return; } walkTo(RX + rugPos(), 700); };
  ACT.kefall = () => walkTo(RX + 104, 700, () => {
    if (!free() || G.f !== 0 || GH.rug === 0 || !GH.rug) return; G.face = -1;
    if (!GH.trap) { wig(fall, 'no'); rattle(); tone(110, 0.12, 'triangle', 0.08, 0.05); return; }
    creak(); fall.style.display = 'none'; fallO.style.display = ''; steps(false);
    setTimeout(() => duck(() => tnGo(FC, 742, () => { back(); G.face = -1; fall.style.display = ''; fallO.style.display = 'none'; })), 420);
  });
  function upstairs(first) {                                                    // von unten durch die Falltüre ins Wohnzimmer: der Teppich rutscht dabei zur Seite
    tnGo(0, RX + 104, () => {
      back(); G.face = -1; if (!GH.rug) { GH.rug = -1; keep(); } rugPut(rugPos()); fall.style.display = 'none'; fallO.style.display = ''; creak();
      setTimeout(() => { fall.style.display = ''; fallO.style.display = 'none'; clack(); }, first ? 2200 : 1500);
    });
  }

  /* ===================== Etage 9: der gemauerte Gang ist jetzt der Tunnel vom Fass zum Garten ===================== */
  const FLB = floors[FB];
  ACT.pasback = () => walkTo(180, 690, () => { if (!free()) return; steps(true); tnGo(FC, BX[HOLLOW] - 150, () => { G.face = -1; }); });
  // der Spiegel auf dem Dachboden führt nicht mehr hierher (dahinter kommt später die Sternenkammer): er wackelt nur
  if (typeof AT !== 'undefined' && AT.mirror) {
    AT.mirror.classList.remove('scopen'); if (typeof scDoor !== 'undefined') scDoor.classList.remove('scopen');
    ACT.at_mirror = (x) => scNear(x, -210, () => { scAnim(AT.mirror, 'scwob', 900); tone(300, 0.15, 'triangle', 0.07); lgToast('Ein alter Spiegel unter einem Tuch. Er wackelt ein bisschen. Seltsam!', 3600); });
    const t = typeof smv !== 'undefined' && smv.querySelector('.sm-txt div'); if (t) t.textContent = 'Tief unter dem Haus steht ein Fass, das hohl klingt. Dahinter beginnt ein geheimer Gang. Folge den Sternen bis zur Truhe.';
  }
  // Sprossen am Ende des Gangs: hinauf in den Brunnen
  const SX = 2242; { const sh = $('div', 'ke-shaft', FLB); sh.style.cssText = `left:${SX - 56}px;top:0;width:112px;height:330px`; }
  const rungs = sp(FB, 'ke_sprossen', SX, 560, 262, { act: 'kesprosse', z: 4 }); rungs.classList.add('ke-rungs');
  const wellSet = () => { FLB.classList.toggle('well', !!GH.well); well.im.src = 'img/ke_brunnen' + (WIN ? '_w' : '') + (GH.well ? '_auf' : '') + '.webp'; };
  ACT.kesprosse = (x) => walkTo(x - 64, 668, () => {
    if (!free() || G.f !== FB || Math.abs(G.x - x + 64) > 40) return; G.face = 1; G.busy = true; steps(true); girl.style.transition = 'opacity .4s'; const t0 = performance.now();
    (function climb() { const k = Math.min(1, (performance.now() - t0) / 520); G.x = G.tx = x - 64 + 60 * k; G.y = G.ty = 668 - 150 * k; if (k < 1) return requestAnimationFrame(climb); girl.style.opacity = 0; })();
    setTimeout(() => {
      G.busy = false; const first = !GH.well; if (first) { GH.well = 1; keep(); tone(120, 0.5, 'sawtooth', 0.04); tone(90, 0.3, 'triangle', 0.08, 0.45); }
      setTimeout(() => { wellSet(); tnGo(0, WX + 120, () => { back(); G.face = -1; G.y = G.ty = 690; }); }, first ? 700 : 0);
    }, 640);
  });

  /* ===================== Garten: der alte Brunnen ===================== */
  const WX = 6136, well = sp(0, 'ke_brunnen' + (WIN ? '_w' : ''), WX, 618, 236, { act: 'kebrunnen', z: 4 }); well.classList.add('ke-well');
  ACT.kebrunnen = (x) => walkTo(x + 120, 690, () => {
    if (!free() || G.f !== 0) return; G.face = -1;
    if (!GH.well) { wig(well, 'no'); tone(150, 0.12, 'triangle', 0.08); tone(110, 0.16, 'triangle', 0.07, 0.1); return; }      // der Deckel ist zu schwer
    steps(false); duck(() => tnGo(FB, SX - 64, () => { back(); G.face = -1; }));
  });
  wellSet();

  /* ===================== die Türe mit den zwei Handabdrücken und der Tunnel zur Freundin ===================== */
  const HX = 735, HH = 262, kH = HH / MAN.ke_hand.h, HW = MAN.ke_hand.w * kH, HB = 600;
  const hand = sp(FB, 'ke_hand', HX, HB, HH, { act: 'kehand', z: 4 }); hand.classList.add('ke-hand');
  const handO = sp(FB, 'ke_hand_auf', HX - (MAN.ke_hand_auf.w - MAN.ke_hand.w) * kH / 2, HB, HH, { act: 'kehandin', z: 4 }); handO.dataset.x = HX;
  const pr = [0, 1].map((i) => { const p = $('i', 'ke-print', hand); p.style.cssText = `left:${(i ? 0.727 : 0.545) * 100}%;top:48%`; return p; });
  const handSet = () => { hand.style.display = GH.hand ? 'none' : ''; handO.style.display = GH.hand ? '' : 'none'; }; handSet();
  const friendThere = () => !!GH.fr2 && !night();
  setInterval(() => { if (G.f === FR && !GH.fr2) { GH.fr2 = 1; keep(); } }, 900);
  { let last = 0; setInterval(() => {                                             // ist die Freundin drüben, klopft es leise, wenn sie in die Nähe kommt
    if (G.f !== FB || GH.hand || !friendThere() || !free() || Math.abs(G.x - HX) > 330) return; const now = performance.now(); if (now - last < 9000) return; last = now;
    knock(210, 0.07); setTimeout(() => knock(210, 0.07), 520); wig(pr[1], 'call');
  }, 700); }
  {
    let d = null, hT = 0, on = false;
    const off = () => { clearTimeout(hT); on = false; pr[0].classList.remove('on'); };
    hand.addEventListener('pointerdown', (e) => {
      if (d || GH.hand || !free() || G.f !== FB || Math.abs(G.x - (HX - 150)) > 60) return; e.stopPropagation(); G.face = 1;
      d = { id: e.pointerId }; try { hand.setPointerCapture(e.pointerId); } catch (_) {} pr[0].classList.add('on'); tone(520, 0.12, 'sine', 0.05);
      hT = setTimeout(() => {                                                       // ihre Hand liegt auf: ist die Freundin da, legt sie ihre dazu
        on = true; tone(660, 0.2, 'sine', 0.06);
        if (!friendThere()) { wig(pr[1], 'wait'); return; }
        setTimeout(() => { if (!on || GH.hand) return; pr[1].classList.add('on'); tone(784, 0.2, 'sine', 0.06); tone(988, 0.3, 'sine', 0.06, 0.16);
          setTimeout(() => { if (!on || GH.hand) return; GH.hand = 1; keep(); off(); pr[1].classList.remove('on'); clack(); creak(); handSet(); }, 700); }, 500);
      }, 700);
    });
    const up = (e) => { if (!d || e.pointerId !== d.id) return; d = null; try { hand.releasePointerCapture(e.pointerId); } catch (_) {} if (!GH.hand) { off(); pr[1].classList.remove('on'); pr[1].classList.remove('wait'); } };
    hand.addEventListener('pointerup', up); hand.addEventListener('pointercancel', up);
  }
  ACT.kehand = (x) => { if (Math.abs(G.x - (x - 150)) > 60 || G.f !== FB) walkTo(x - 150, 668, () => { G.face = 1; }); };
  ACT.kehandin = (x) => walkTo(x - 40, 664, () => { if (!free() || !GH.hand || G.f !== FB) return; G.face = 1; steps(false); duck(() => tnGo(FT, 250, () => { back(); G.face = 1; })); });
  // Etage 30: der Tunnel. Links die runde Türe zurück, rechts die kleine Türe hinter die Bühne der Freundin
  const FLT = floors[FT];
  { const b = sp(FT, 'ke_hand_auf', 128, 590, 236, { act: 'ketback', z: 4 }); b.dataset.x = 150; const dr = $('div', 'ke-tdoor', FLT); dr.style.cssText = 'left:958px;top:392px'; dr.dataset.act = 'ketfr'; dr.dataset.x = 1020; }
  ACT.ketback = () => walkTo(210, 664, () => { if (!free() || G.f !== FT) return; G.face = -1; steps(true); duck(() => tnGo(FB, HX - 150, () => { back(); G.face = 1; })); });
  const FA = MAN.ke_fr3.at, curt = $('img', 'ke-curt', floors[FR]); curt.src = 'img/ke_fr3.webp'; curt.alt = ''; curt.draggable = false; curt.style.cssText = `left:${FA[0]}px;top:${FA[1]}px;width:${MAN.ke_fr3.w}px;height:${MAN.ke_fr3.h}px`;
  const cz = zone(FR, 902, 250, 116, 190, 'kefr', 950);
  const curtSet = (o) => { curt.classList.toggle('on', !!o); curt.dataset.on = o ? 1 : ''; };
  setInterval(() => { cz.style.display = GH.hand ? '' : 'none'; if (G.f !== FR && curt.dataset.on) curtSet(false); }, 600);
  ACT.ketfr = () => walkTo(980, 664, () => {
    if (!free() || G.f !== FT) return; G.face = 1; if (night()) { wig(FLT.querySelector('.ke-tdoor'), 'no'); rattle(); return; }
    creak(); duck(() => tnGo(FR, 930, () => { back(); G.face = -1; curtSet(true); }));
  });
  ACT.kefr = () => walkTo(930, 660, () => {
    if (!free() || G.f !== FR || !GH.hand) return; G.face = 1;
    if (!curt.dataset.on) { curtSet(true); tone(300, 0.25, 'sawtooth', 0.02); return; }
    creak(); duck(() => tnGo(FT, 960, () => { back(); G.face = -1; }));
  });

  /* ----- der Hund bleibt im Haus, wenn sie im gemauerten Gang ist ----- */
  setInterval(() => { if (G.f === FB && D.f > 2) K.dogHome(); }, 1200);

  window.__ke = { GH, FK, FC, FT, FB, FR, CODE, BX, HOLLOW, WX, SX, HX, RX, RS, lightSet, gateSet, fassSet, wellSet, handSet, rugPut, curtSet, dial: () => dial };
})();
