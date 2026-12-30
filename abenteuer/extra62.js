'use strict';
/* Villa, Etage 32: Glamour-Suite (extra61.js baut das Stockwerk).
   Begehbarer Kleiderschrank (öffnet den Kleiderschrank), Laufsteg mit Modenschau (Lichter, Blitze, Applaus, Jury),
   Spa (Whirlpool mit Sprudel, Liege mit Gurkenmaske, Kerzen), Hunde-Spa (Hund waschen in 5 Schritten), Nagelstudio (Nägel lackieren, bleibt gespeichert). */
(function () {
  const V = window.__vl; if (!V || !floors[32] || !V.hot) return;
  const F = 32, FL = floors[F], P1 = PW, P3 = PW * 3, P4 = PW * 4, S = V.S;

  /* ===================== Kleiderschrank und Schuhe ===================== */
  V.hot(F, 490, 200, 580, 280, 'outfit', 760);
  V.hot(F, 20, 100, 430, 400, 'poke', 235, { poke: '👠' });

  /* ===================== Laufsteg: Modenschau ===================== */
  const lights = $('div', 'vl-runway', FL); lights.style.left = P1 + 'px';
  for (let i = 0; i < 6; i++) { const s = $('i', 'vl-spot', lights); s.style.left = 90 + i * 190 + 'px'; s.style.animationDelay = -i * 0.6 + 's'; }
  V.hot(F, P1 + 160, 60, 890, 520, 'vlshow', P1 + 600);
  let show = false;
  const flash = () => { const e = $('i', 'vl-flash', FL); e.style.left = P1 + 80 + Math.random() * 1000 + 'px'; e.style.top = 590 + Math.random() * 120 + 'px'; sfx('kamera', { v: 0.45 }); setTimeout(() => e.remove(), 400); };
  let lied = null;   /* Laufsteg-Musik (ton.js) */
  function judge() {
    const j = $('div', 'vl-jury', FL); j.style.left = P1 + 330 + 'px';
    j.innerHTML = '<b>💖</b><b>⭐</b><b>👑</b>'; setTimeout(() => j.classList.add('on'), 50); V.clap(22);
    setTimeout(() => { j.classList.remove('on'); setTimeout(() => j.remove(), 600); }, 3600);
  }
  ACT.vlshow = () => {
    if (show || !V.free()) return;
    walkTo(P1 + 140, 700, () => {
      if (show) return; show = true; window.EVON = true; lights.classList.add('on'); G.face = 1; D.goal = { x: P1 + 60, y: 735 };
      let n = 0; if (lied) lied.stop(0.1); lied = sfxLoop('mus_laufsteg', { f: 0.05 }); const fl = setInterval(() => { if (Math.random() < 0.7) flash(); }, 320);
      const leg = (x, then) => { G.spd = 0.5; G.tx = x; G.ty = 690; G.then = then; };
      leg(P1 + 1000, () => {
        G.face = 1; fx('💖', G.x, 300, F, 3); V.clap(10);
        setTimeout(() => { G.face = -1; fx('✨', G.x, 280, F, 3); }, 900);
        setTimeout(() => leg(P1 + 520, () => {
          G.face = 1; clearInterval(fl); if (lied) { const l = lied; lied = null; l.stop(2.6); } G.spd = 1; judge(); fx('👏', G.x, 260, F, 3); n++;
          setTimeout(() => { lights.classList.remove('on'); show = false; window.EVON = false; D.goal = null; lgToast('Wunderschön! Was ziehst du als Nächstes an?', 3400); }, 3700);
        }), 1800);
      });
    });
  };

  /* ===================== Spa ===================== */
  const tub = $('div', 'vl-tub', FL); tub.style.cssText = `left:${P3 + 370}px;top:352px;width:400px;height:86px`;
  for (let i = 0; i < 22; i++) { const b = $('i', '', tub); b.style.left = 4 + Math.random() * 92 + '%'; b.style.animationDelay = -Math.random() * 2 + 's'; b.style.animationDuration = 1.2 + Math.random() * 1.2 + 's'; }
  let jets = false, jetT = 0, jetL = null, spa = null;
  const jetsSet = (on) => { if (on === jets) return; jets = on; tub.classList.toggle('on', on); clearInterval(jetT); if (jetL) { jetL.stop(0.9); jetL = null; } if (spa) { spa.stop(1.6); spa = null; } if (on) { sfx('schalter'); sfx('platsch_gross', { v: 0.6 }); jetL = sfxLoop('whirlpool', { f: 1 }); spa = sfxLoop('mus_spa', { f: 2.5, v: 0.6 }); jetT = setInterval(() => { if (G.f !== F || (G.sit !== tubSeat && G.use !== tubSeat)) jetsSet(false); }, 300); } };
  let liege = null; setInterval(() => { if (liege && (G.f !== F || (G.sit !== V.spa.liege && G.use !== V.spa.liege))) { liege.stop(1.6); liege = null; } }, 400);
  const tubSeat = V.seat(F, P3 + 330, 340, 470, 200, P3 + 600, 548, 0.84, () => { if (!jets) jetsSet(true); fx('🫧', P3 + 600, 330, F, 4); });
  tubSeat.dataset.act = 'vltub';
  V.spa = { tub, tubSeat, jets: jetsSet, on: () => jets };   /* extra76.js: im Whirlpool baden, auf der Liege liegen */
  ACT.vltub = (x, el) => { if (G.sit === el) { const an = !jets; jetsSet(an); if (!an) sfx('schalter'); return; } ACT.vlsit(x, el); };
  V.spa.liege = V.seat(F, P3 + 40, 380, 290, 170, P3 + 175, 548, 0.84, () => { setTimeout(() => fx('😌', P3 + 190, 250, F, 1), 700); liege = sfxLoop('mus_spa', { f: 1.5, v: 0.8 }); });
  const glows = [[P3 + 290, 380], [P3 + 860, 380]].map(([x, y]) => { const g = $('div', 'vl-candle on', FL); g.style.cssText = `left:${x - 60}px;top:${y - 60}px`; return g; });
  V.hot(F, P3 + 250, 345, 90, 70, 'vlcandle', P3 + 290, { i: 0 }); V.hot(F, P3 + 820, 345, 90, 70, 'vlcandle', P3 + 860, { i: 1 });
  ACT.vlcandle = (x, el) => walkTo(x, 690, () => { const g = glows[+el.dataset.i]; g.classList.toggle('on'); sfx(g.classList.contains('on') ? 'streichholz' : 'pusten'); });
  setInterval(() => { if (jets && G.f === F && Math.random() < 0.5) fx('🫧', P3 + 400 + Math.random() * 350, 380, F, 1); if (jets && G.f !== F) jetsSet(false); }, 1500);

  /* ===================== Hunde-Spa: waschen, abspülen, abtrocknen, föhnen, Schleife ===================== */
  V.hot(F, P4 + 60, 330, 300, 230, 'vldogspa', P4 + 210);
  V.hot(F, P4 + 30, 90, 310, 210, 'poke', P4 + 190, { poke: '🎀' });
  const dv = V.view('vldv', '<div class="vl-msg"></div><div class="vl-ds-stage"></div><div class="vl-ds-tools"></div>');
  const dMsg = dv.querySelector('.vl-msg'), dSt = dv.querySelector('.vl-ds-stage'), dTo = dv.querySelector('.vl-ds-tools');
  const TOOLS = [['vl_sponge', 'Schrubbe den Hund mit dem Schwamm!'], ['vl_shower', 'Spüle den Schaum mit der Dusche ab!'], ['vl_towel', 'Trockne den Hund mit dem Tuch ab!'], ['vl_dryer', 'Jetzt föhnen!']];
  const BOWS = ['0deg', '60deg', '140deg', '200deg', '260deg', '320deg'];
  let DS = null;
  function dsStart() {
    dSt.innerHTML = ''; dTo.innerHTML = ''; const dogI = V.img(dSt, 'dog_1', 512, 640, 440, 'vl-ds-dog'), box = { l: 512 - 188, t: 200, r: 512 + 188, b: 640 };
    const tubF = $('div', 'vl-ds-tub', dSt);
    const spots = []; for (let i = 0; i < 9; i++) { const s = $('i', 'vl-mud', dSt); const x = box.l + 50 + Math.random() * 280, y = box.t + 160 + Math.random() * 200; s.style.left = x - 30 + 'px'; s.style.top = y - 24 + 'px'; spots.push({ x, y, e: s, v: 1 }); }
    DS = { step: 0, spots, foam: [], drops: [], dry: 0, dogI };
    const tools = TOOLS.map(([n], i) => { const t = $('div', 'vl-ds-tool', dTo); t.style.left = 60 + i * 130 + 'px'; V.img(t, n, 55, 110, i === 2 ? 70 : 100); t.dataset.i = i; return t; });
    const held = $('div', 'vl-ds-held', dv);
    const setStep = (k) => {
      DS.step = k; tools.forEach((t, i) => { t.classList.toggle('sel', i === k); t.classList.toggle('off', i !== k); });
      dMsg.textContent = k < 4 ? TOOLS[k][1] : 'Such eine Schleife aus!';
      if (k === 4) bowPick();
    };
    tools.forEach((t, i) => V.drag(t, (x, y) => {
      if (DS.step !== i) return; held.innerHTML = ''; V.img(held, TOOLS[i][0], 0, 50, i === 2 ? 80 : 110); held.style.left = x + 'px'; held.style.top = y - 30 + 'px'; held.classList.add('on');
      rub(i, x, y);
    }, () => { held.classList.remove('on'); }, () => DS.step === i));
    setStep(0);
    function inDog(x, y) { return x > box.l && x < box.r && y > box.t + 100 && y < box.b; }
    let lastS = 0, lastW = 0;
    function rub(i, x, y) {
      if (!inDog(x, y)) return; const now = Date.now();
      if (i === 0) {
        DS.spots.forEach((s) => { if (s.v > 0 && Math.hypot(s.x - x, s.y - y) < 70) { s.v = Math.max(0, s.v - 0.06); s.e.style.opacity = s.v; } });
        if (now - lastW > 400) { lastW = now; sfx('schwamm'); if (Math.random() < 0.3) sfx('platsch', { v: 0.3 }); if (Math.random() < 0.1) sfx('hund_freut', { w: 0.2, v: 0.7 }); } if (now - lastS > 90) { lastS = now; const f = $('i', 'vl-foam', dSt); f.style.left = x - 22 + (Math.random() * 30 - 15) + 'px'; f.style.top = y - 22 + (Math.random() * 30 - 15) + 'px'; DS.foam.push(f); }
        if (DS.spots.every((s) => s.v <= 0)) { V.chime(784); setStep(1); }
      } else if (i === 1) {
        sfxHalt('dusche', 'dusche', { n: 420 });
        if (now - lastS > 70) { lastS = now; const d = $('i', 'vl-drop', dSt); d.style.left = x - 6 + Math.random() * 40 - 20 + 'px'; d.style.top = y + 20 + 'px'; setTimeout(() => d.remove(), 600); }
        DS.foam.forEach((f) => { if (!f.gone && Math.hypot(parseFloat(f.style.left) + 22 - x, parseFloat(f.style.top) + 22 - y) < 80) { f.gone = 1; f.classList.add('gone'); setTimeout(() => f.remove(), 400);
          const w = $('i', 'vl-wet', dSt); w.style.left = f.style.left; w.style.top = parseFloat(f.style.top) + 10 + 'px'; DS.drops.push(w); } });
        if (DS.foam.every((f) => f.gone)) { V.chime(880); dogI.classList.add('wet'); sfx('hund_schuettel', { w: 0.35 }); setStep(2); }
      } else if (i === 2) {
        if (now - lastW > 430) { lastW = now; sfx('tuch'); }
        DS.drops.forEach((w) => { if (!w.gone && Math.hypot(parseFloat(w.style.left) + 10 - x, parseFloat(w.style.top) + 10 - y) < 80) { w.gone = 1; w.remove(); } });
        if (DS.drops.every((w) => w.gone)) { V.chime(988); dogI.classList.remove('wet'); setStep(3); }
      } else if (i === 3) {
        sfxHalt('foehn', 'foehn', { n: 420 });
        DS.dry += 0.012; dogI.style.transform = `scale(${1 + Math.min(1, DS.dry) * 0.06})`; if (now - lastS > 110) { lastS = now; const s = $('i', 'vl-fluff', dSt); s.textContent = '✨'; s.style.left = x + 'px'; s.style.top = y - 40 + 'px'; setTimeout(() => s.remove(), 700); }
        if (DS.dry >= 1) { V.chime(1047); setStep(4); }
      }
    }
    function bowPick() {
      const row = $('div', 'vl-ds-bows', dv);
      BOWS.forEach((h) => { const b = $('div', 'vl-btn', row); b.style.cssText = `position:relative;width:96px;height:96px;filter:hue-rotate(${h})`; b.textContent = '🎀';
        V.tap(b, () => {
          row.remove(); const bow = $('div', 'vl-ds-bow', dSt); bow.textContent = '🎀'; bow.style.filter = `hue-rotate(${h})`; S.bow = h; V.keep();
          dMsg.textContent = 'Der Hund ist sauber und glücklich!'; sfx('fanfare'); bark(); V.wig(dogI, 'vl-pop', 500);
          setTimeout(() => { closeX(); V.star('vldog', 'Der Hund ist sauber und glücklich!'); D.hop = 1; sparkle = Date.now() + 90000; }, 2200);
        }); });
    }
  }
  let sparkle = 0;
  setInterval(() => { if (Date.now() < sparkle && D.f === G.f && !G.busy) fx('✨', D.x, D.y - 150, D.f, 1); }, 2200);
  ACT.vldogspa = (x) => walkTo(x + 160, 700, () => { if (V.free()) xOpen('vldog', dv, x, dsStart); });

  /* ===================== Nagelstudio ===================== */
  V.hot(F, P4 + 790, 100, 330, 470, 'vlnails', P4 + 960);
  const NAILS = [[27, 198, 40, 46, -28], [151, 75, 46, 50, -10], [296, 32, 48, 54, 0], [441, 77, 46, 50, 12], [598, 352, 50, 46, 72]];
  const COLS = ['#ff3d8b', '#e0182d', '#ff8a2a', '#ffd42a', '#3ccf6a', '#22c0d8', '#3f6bff', '#a64dff', '#ffffff', '#2a2233', '#ffb3cf', '#c9a227'];
  const PATS = [['uni', '●'], ['dots', '⚬'], ['stars', '★'], ['glit', '✨'], ['rain', '🌈']];
  const nv = V.view('vlnv', '<div class="vl-msg">Wähle eine Farbe und tippe auf einen Nagel!</div><div class="vl-na-hand"></div><div class="vl-na-cols"></div><div class="vl-na-pats"></div>');
  const nHand = nv.querySelector('.vl-na-hand'), nCols = nv.querySelector('.vl-na-cols'), nPats = nv.querySelector('.vl-na-pats'), nMsg = nv.querySelector('.vl-msg');
  const SC = 0.78, hm = MAN.vl_hand; nHand.style.cssText = `width:${hm.w * SC}px;height:${hm.h * SC}px`;
  { const im = $('img', '', nHand); im.src = 'img/vl_hand.webp'; im.style.cssText = 'width:100%;height:100%;display:block'; im.draggable = false; }
  let cur = { c: COLS[0], p: 'uni' }; if (!Array.isArray(S.nails)) S.nails = [null, null, null, null, null];
  const nailEls = NAILS.map(([x, y, w, h, r], i) => { const e = $('div', 'vl-nail', nHand); e.style.cssText = `left:${(x - w / 2) * SC}px;top:${(y - h / 2) * SC}px;width:${w * SC}px;height:${h * SC}px;transform:rotate(${r}deg)`; V.tap(e, () => paint(i)); return e; });
  const look = (e, n) => {
    e.className = 'vl-nail' + (n ? ' on p-' + n.p : ''); e.style.setProperty('--c', n ? n.c : 'transparent');
  };
  function paint(i) {
    S.nails[i] = { c: cur.c, p: cur.p }; V.keep(); look(nailEls[i], S.nails[i]); V.wig(nailEls[i], 'vl-pop', 450); tone(1200 + i * 120, 0.08, 'sine', 0.05);
    if (S.nails.every(Boolean)) { nMsg.textContent = 'Wunderschöne Nägel!'; if (typeof doneCalm === 'function') doneCalm(nv); }
  }
  COLS.forEach((c) => { const b = $('div', 'vl-na-col', nCols); b.style.setProperty('--c', c); V.tap(b, () => { cur.c = c; nCols.querySelectorAll('.vl-na-col').forEach((x) => x.classList.toggle('sel', x === b)); tone(700, 0.05, 'sine', 0.04); }); });
  PATS.forEach(([p, ic]) => { const b = $('div', 'vl-btn', nPats); b.style.cssText = 'position:relative;width:86px;height:76px'; b.textContent = ic; b.dataset.p = p; V.tap(b, () => { cur.p = p; nPats.querySelectorAll('.vl-btn').forEach((x) => x.classList.toggle('sel', x === b)); tone(760, 0.05, 'sine', 0.04); }); });
  { const b = $('div', 'vl-btn', nPats); b.style.cssText = 'position:relative;width:86px;height:76px'; b.textContent = '🧴'; V.tap(b, () => { S.nails = [null, null, null, null, null]; V.keep(); nailEls.forEach((e) => look(e, null)); nMsg.textContent = 'Wähle eine Farbe und tippe auf einen Nagel!'; sfx('pinsel'); }); }
  ACT.vlnails = (x) => walkTo(x - 40, 700, () => { if (!V.free()) return; xOpen('vlnails', nv, x, () => {
    nCols.firstChild.classList.add('sel'); nPats.firstChild.classList.add('sel'); cur = { c: COLS[0], p: 'uni' };
    nailEls.forEach((e, i) => look(e, S.nails[i])); nMsg.textContent = S.nails.every(Boolean) ? 'Wunderschöne Nägel!' : 'Wähle eine Farbe und tippe auf einen Nagel!';
  }); });

  V.css(`
.vl-runway{position:absolute;top:0;width:1152px;height:768px;pointer-events:none;z-index:600;opacity:0;transition:opacity .6s}
.vl-runway.on{opacity:1}
.vl-runway:before{content:"";position:absolute;inset:0;background:rgba(40,0,50,.35)}
.vl-spot{position:absolute;top:40px;width:170px;height:720px;margin-left:-85px;transform-origin:50% 0;background:linear-gradient(rgba(255,250,215,.75),rgba(255,230,250,.05));clip-path:polygon(42% 0,58% 0,100% 100%,0 100%);mix-blend-mode:screen;animation:vlspot 3.2s ease-in-out infinite alternate}
@keyframes vlspot{from{transform:rotate(-14deg)}to{transform:rotate(14deg)}}
.vl-flash{position:absolute;width:120px;height:120px;margin:-60px;border-radius:50%;background:radial-gradient(#fff,rgba(255,255,255,.6) 30%,transparent 70%);z-index:700;pointer-events:none;animation:vlflash .4s ease-out forwards}
@keyframes vlflash{from{opacity:1;transform:scale(.4)}to{opacity:0;transform:scale(1.4)}}
.vl-jury{position:absolute;top:120px;display:flex;gap:26px;z-index:720;pointer-events:none;transform:translateY(60px);opacity:0;transition:all .5s}
.vl-jury.on{transform:none;opacity:1}
.vl-jury b{width:120px;height:150px;border-radius:20px;background:#fff;border:5px solid #e9b949;box-shadow:0 8px 20px rgba(0,0,0,.3);display:flex;align-items:center;justify-content:center;font-size:76px}
.vl-tub{position:absolute;pointer-events:none;z-index:3;border-radius:50%;overflow:hidden;opacity:0;transition:opacity .6s}
.vl-tub.on{opacity:1}
.vl-tub i{position:absolute;bottom:-14px;width:12px;height:12px;border-radius:50%;border:2px solid rgba(255,255,255,.95);background:rgba(255,255,255,.25);animation:vlbub 1.8s linear infinite}
@keyframes vlbub{from{transform:translateY(0)}to{transform:translateY(-90px);opacity:0}}
.vl-candle{position:absolute;width:120px;height:120px;border-radius:50%;pointer-events:none;z-index:4;mix-blend-mode:screen;background:radial-gradient(closest-side,rgba(255,210,120,.7),rgba(255,170,60,.2) 60%,transparent);opacity:0;transition:opacity .5s}
.vl-candle.on{opacity:1;animation:flick2 1.6s ease-in-out infinite alternate}
#vldv .vl-vbg{background:linear-gradient(#f1e4ff,#d9c4f5 70%,#f6e9ff)}
.vl-ds-stage{position:absolute;inset:0}
.vl-ds-tub{position:absolute;left:250px;top:560px;width:524px;height:150px;border-radius:0 0 260px 260px / 0 0 140px 140px;background:linear-gradient(#ffffff,#f1e8f3);box-shadow:inset 0 10px 0 #fff,0 10px 26px rgba(80,30,90,.3);border-top:10px solid #e9b949}
.vl-ds-dog{transition:transform .2s,filter .4s;transform-origin:50% 100%}.vl-ds-dog.wet{filter:saturate(.75) brightness(.92)}
.vl-mud{position:absolute;width:60px;height:48px;border-radius:50%;background:radial-gradient(closest-side,#6b4423,#7d5530 60%,rgba(110,70,40,0));pointer-events:none}
.vl-foam{position:absolute;width:44px;height:44px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff,#eef6ff 60%,rgba(220,235,255,.7));box-shadow:0 0 6px rgba(255,255,255,.9);pointer-events:none;transition:opacity .4s}
.vl-foam.gone{opacity:0}
.vl-wet{position:absolute;width:20px;height:26px;border-radius:50% 50% 50% 50% / 60% 60% 40% 40%;background:radial-gradient(circle at 40% 35%,#fff,#7fd0ff 60%,#3aa8f0);pointer-events:none}
.vl-drop{position:absolute;width:12px;height:18px;border-radius:50%;background:#7fd0ff;pointer-events:none;animation:vldrop .6s linear forwards}
@keyframes vldrop{to{transform:translateY(120px);opacity:0}}
.vl-fluff{position:absolute;font-size:30px;pointer-events:none;animation:up 0.7s ease-out forwards}
.vl-ds-tools{position:absolute;left:0;right:0;bottom:0;height:150px}
.vl-ds-tool{position:absolute;bottom:14px;width:110px;height:120px;border-radius:24px;background:rgba(255,255,255,.85);box-shadow:0 4px 0 #c9a6e0}
.vl-ds-tool.sel{background:linear-gradient(#fff3b8,#ffd24a);animation:vlblink 0.9s infinite alternate}.vl-ds-tool.off{opacity:.35}
.vl-ds-held{position:absolute;z-index:9;pointer-events:none;display:none;transform:translate(-50%,-50%)}.vl-ds-held.on{display:block}
.vl-ds-bows{position:absolute;left:50%;bottom:24px;transform:translateX(-50%);display:flex;gap:16px;z-index:9}
.vl-ds-bows .vl-btn{font-size:60px}
.vl-ds-bow{position:absolute;left:590px;top:228px;font-size:76px;transform:rotate(18deg);animation:vlpop .5s}
#vlnv .vl-vbg{background:linear-gradient(#ffe3ef,#f7c3d9)}
.vl-na-hand{position:absolute;left:270px;top:150px}
.vl-nail{position:absolute;border-radius:48% 48% 42% 42%;cursor:pointer}
.vl-nail:after{content:"";position:absolute;inset:-6px;border-radius:50%}
.vl-nail.on{background:var(--c);box-shadow:inset 0 -4px 6px rgba(0,0,0,.18),inset 3px 4px 4px rgba(255,255,255,.55)}
.vl-nail.on.p-dots{background:radial-gradient(circle,#fff 18%,transparent 22%) 0 0/12px 12px,var(--c)}
.vl-nail.on.p-stars:before{content:"★";position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#fff6b0;font-size:18px;text-shadow:0 0 3px rgba(0,0,0,.3)}
.vl-nail.on.p-glit{background:radial-gradient(circle,rgba(255,255,255,.95) 12%,transparent 18%) 0 0/7px 9px,radial-gradient(circle,rgba(255,240,150,.9) 10%,transparent 16%) 3px 4px/9px 8px,var(--c)}
.vl-nail.on.p-rain{background:linear-gradient(#ff4f7a,#ffb13d,#ffe94a,#4fd67a,#46a8ff,#a65bff)}
.vl-na-cols{position:absolute;left:24px;top:120px;width:200px;display:flex;flex-wrap:wrap;gap:14px}
.vl-na-col{width:80px;height:80px;border-radius:50%;background:var(--c);box-shadow:0 4px 0 rgba(0,0,0,.18),inset 4px 6px 6px rgba(255,255,255,.5);border:4px solid #fff}
.vl-na-col.sel{border-color:#e9b949;transform:scale(1.12)}
.vl-na-pats{position:absolute;right:30px;top:130px;display:flex;flex-direction:column;gap:14px}
`);
})();
