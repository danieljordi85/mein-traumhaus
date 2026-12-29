'use strict';
/* Gewächshaus im grossen Garten (extra65.js stellt es auf). Drinnen ist es warm: säen geht im Sommer und im Winter.
   Nahansicht: ein langes Beet mit sechs Plätzen. Ablauf pro Platz (so lernt sie, was eine Pflanze braucht: Wasser, Licht, Zeit):
     leer  -> antippen, Samen wählen (zu jeder Pflanze ein Satz Wissen)
     Samen -> will Wasser (Tropfen-Blase), antippen = giessen, der Keim kommt
     Keim  -> wächst von selbst (Sonnen-Uhr, etwa 45 Sekunden, auch wenn sie woanders spielt)
     junge Pflanze -> will noch einmal Wasser, dann wächst sie fertig (etwa 60 Sekunden)
     reif  -> antippen = ernten: Stern (Alltags-Arbeit, höchstens 6 pro Tag), die Ernte liegt im Korb (K.S.inv).
   Rüebli und Salat schmecken den Kaninchen (extra67.js). Über dem Gewächshaus im Garten zeigt ein Zeichen, wenn etwas reif ist oder Durst hat.
   Stand: K.S.szk = [ { k: Pflanze, st: 1 Samen / 2 Keim / 3 jung, durstig / 4 jung, wächst / 5 reif, t: Zeit des letzten Schritts } oder null ] */
(function () {
  const K = window.__gk; if (!K || !K.green) return;
  const S = K.S; if (!Array.isArray(S.szk) || S.szk.length !== 6) S.szk = [null, null, null, null, null, null];
  const BED = S.szk, G1 = () => (window.__gkFast ? 2500 : 45000), G2 = () => (window.__gkFast ? 2500 : 60000);
  const PL = {
    marchew: ['gk_marchew', '🥕', 'Rüebli', 'Das Rüebli wächst unter der Erde. Wir essen seine Wurzel.'],
    salata: ['gk_salata', '🥬', 'Salat', 'Beim Salat essen wir die grünen Blätter.'],
    pomidor: ['gk_pomidor', '🍅', 'Tomate', 'Die Tomate ist eine Frucht, die viel Sonne mag.'],
    truskawka: ['gk_truskawka', '🍓', 'Erdbeere', 'Erdbeeren wachsen dicht am Boden und sind süss.'],
    dynia: ['gk_dynia', '🎃', 'Kürbis', 'Der Kürbis wächst an langen Ranken und kann riesig werden.'],
    slonecznik: ['gk_slonecznik', '🌻', 'Sonnenblume', 'Die Sonnenblume dreht sich zur Sonne.'],
  };
  const T = {
    empty: 'Tippe auf ein leeres Beet, um etwas zu säen.',
    pick: 'Wähle einen Samen.',
    water: 'Der Samen hat Durst. Tippe ihn an, dann giesst ihn die Giesskanne.',
    wait: 'Jetzt braucht die Pflanze Licht und Zeit. Schau bald wieder vorbei.',
    thirsty: 'Die Pflanze ist gewachsen und hat wieder Durst.',
    ripe: 'Die Ernte ist reif! Tippe die Pflanze an, um zu ernten.',
    got: 'Super, kleine Gärtnerin! Die Ernte ist im Korb.',
    rabbit: 'Rüebli und Salat kannst du den Kaninchen bringen.',
  };
  K.T = K.T || {}; K.T.szklarnia = { T, PL };
  /* die Zeit läuft auch, wenn die Ansicht zu ist */
  const grow = () => { const now = Date.now(); let ch = false; BED.forEach((p) => { if (!p) return; if (p.st === 2 && now - p.t >= G1()) { p.st = 3; p.t = now; ch = true; } else if (p.st === 4 && now - p.t >= G2()) { p.st = 5; p.t = now; ch = true; } }); if (ch) K.keep(); return ch; };
  /* Zeichen über dem Gewächshaus im Garten */
  const sign = $('div', 'gk-sign', floors[0]); sign.dataset.novo = 1; sign.style.left = K.X.szklarnia - 34 + 'px';
  const signSet = () => { const r = BED.some((p) => p && p.st === 5), w = BED.some((p) => p && (p.st === 1 || p.st === 3)); const t = r ? '🧺' : w ? '💧' : ''; if (sign.textContent !== t) sign.textContent = t; };
  setInterval(() => { grow(); signSet(); }, 2000); grow(); signSet();

  const V = K.view('gk_szklarnia', 'gk_bg_szklarnia');
  const PX = (i) => 112 + i * 160, PY = 522;

  function start() {
    const me = V.begin(); let lock = false, pick = -1; grow();
    const slots = [], chooser = $('div', 'gk-seeds', V.st); chooser.style.display = 'none';
    const can = $('img', 'gk-can', V.st); can.src = 'img/wcan.webp'; can.alt = ''; can.draggable = false;   /* Giesskanne (dieselbe wie am Blumenbeet) */
    const kosz = V.img('gk_kosz', 92, 752, 124, ''); kosz.style.zIndex = 20;
    const inv = $('div', 'gk-inv gk-inv2', V.st); inv.dataset.novo = 1;
    const drawInv = () => { inv.textContent = Object.keys(PL).filter((k) => S.inv[k] > 0).map((k) => PL[k][1] + S.inv[k]).join(' '); };
    drawInv();
    for (let i = 0; i < 6; i++) {
      const z = $('div', 'gk-slot', V.st); z.style.left = PX(i) - 76 + 'px'; z.style.top = PY - 250 + 'px'; z.dataset.novo = 1;
      z.innerHTML = '<div class="gk-mound"></div><img class="gk-pl" alt="" draggable="false"><div class="gk-bub"></div><div class="gk-ring"></div>';
      K.tap(z, () => slotTap(i)); slots.push(z);
    }
    function draw() {
      BED.forEach((p, i) => {
        const z = slots[i], im = z.querySelector('.gk-pl'), bub = z.querySelector('.gk-bub'), ring = z.querySelector('.gk-ring');
        const n = !p || p.st === 1 ? '' : p.st === 2 ? 'gk_kielek' : p.st < 5 ? 'gk_mloda' : PL[p.k][0];
        const h = !n ? 0 : p.st === 2 ? 84 : p.st < 5 ? 150 : 215;
        if (n) { const m = MAN[n], src = 'img/' + n + '.webp'; if (im.getAttribute('src') !== src) { im.src = src; K.wig(im, 'grow', 600); } im.style.height = h + 'px'; im.style.width = h * m.w / m.h + 'px'; im.style.display = ''; } else { im.style.display = 'none'; im.removeAttribute('src'); }
        z.classList.toggle('seed', !!p && p.st === 1); z.classList.toggle('free', !p);
        bub.textContent = !p ? '' : p.st === 1 || p.st === 3 ? '💧' : p.st === 5 ? '🧺' : '';
        const growing = p && (p.st === 2 || p.st === 4); ring.style.display = growing ? '' : 'none';
        if (growing) { const q = Math.min(1, (Date.now() - p.t) / (p.st === 2 ? G1() : G2())); ring.style.setProperty('--p', Math.round(q * 360) + 'deg'); }
      });
    }
    const hint = () => { const has = (f) => BED.some((p) => p && f(p)); V.tell(has((p) => p.st === 5) ? T.ripe : has((p) => p.st === 3) ? T.thirsty : has((p) => p.st === 1) ? T.water : has((p) => p.st === 2 || p.st === 4) ? T.wait : T.empty); };
    (function tick() { if (!V.live(me)) return; if (grow()) { K.good(); if (!lock && pick < 0) hint(); } draw(); setTimeout(tick, 500); })();
    hint();

    /* Samen wählen */
    Object.keys(PL).forEach((k) => {
      const c = $('div', 'gk-card gk-seed', chooser); c.dataset.novo = 1; c.innerHTML = `<img src="img/${PL[k][0]}.webp" alt="" draggable="false"><small data-novo="1">${PL[k][2]}</small>`;
      K.tap(c, () => { if (pick < 0 || lock) return; const i = pick; pick = -1; chooser.style.display = 'none'; BED[i] = { k, st: 1, t: Date.now() }; K.keep(); sfx('schaufel'); draw(); K.wig(slots[i], 'pop', 400); V.tell(PL[k][3]); lock = true; V.later(me, 3600, () => { lock = false; V.tell(T.water); }); });
    });
    function pour(i, then) {
      lock = true; can.style.left = PX(i) + 10 + 'px'; can.style.top = PY - 350 + 'px'; can.classList.add('on');
      V.later(me, 450, () => { can.classList.add('tilt'); for (let d = 0; d < 6; d++) setTimeout(() => { if (!V.live(me)) return; const e = $('div', 'gk-dropw', V.st); e.textContent = '💧'; e.style.left = PX(i) - 28 + K.rnd(-18, 18) + 'px'; e.style.top = PY - 250 + 'px'; setTimeout(() => e.remove(), 620); if (d === 0) sfx('giessen', { d: 1.4 }); }, d * 130); });
      V.later(me, 1500, () => { can.classList.remove('on', 'tilt'); lock = false; then(); });
    }
    function slotTap(i) {
      if (lock) return; const p = BED[i];
      if (!p) { pick = i; chooser.style.display = ''; K.wig(chooser, 'in', 300); V.tell(T.pick); slots.forEach((s, k) => s.classList.toggle('sel', k === i)); return; }
      pick = -1; chooser.style.display = 'none'; slots.forEach((s) => s.classList.remove('sel'));
      if (p.st === 1) return pour(i, () => { p.st = 2; p.t = Date.now(); K.keep(); draw(); K.good(); V.tell(T.wait); });
      if (p.st === 3) return pour(i, () => { p.st = 4; p.t = Date.now(); K.keep(); draw(); K.good(); V.tell(T.wait); });
      if (p.st === 2 || p.st === 4) { V.tell(T.wait); K.wig(slots[i], 'pop', 400); return; }
      if (p.st === 5) {
        lock = true; const k = p.k, r = slots[i].getBoundingClientRect(), vr = V.v.getBoundingClientRect(), q = vr.width / 1024 || 1;
        const fly = $('div', 'gk-fly', V.st); fly.textContent = PL[k][1]; fly.style.left = PX(i) - 34 + 'px'; fly.style.top = PY - 190 + 'px'; void r; void q;
        BED[i] = null; S.inv[k] = (S.inv[k] || 0) + 1; K.keep(); draw(); sfx('blaetter'); sfx('korb', { w: 0.5 });
        requestAnimationFrame(() => { fly.style.left = '60px'; fly.style.top = '640px'; });
        V.later(me, 560, () => { fly.remove(); drawInv(); K.wig(kosz, 'pop', 400); if (!K.star('szklarnia', 6, T.got)) V.tell(T.got); });
        V.later(me, 4300, () => { lock = false; if (k === 'marchew' || k === 'salata') { V.tell(T.rabbit); V.later(me, 4200, () => { if (!lock && pick < 0) hint(); }); } else hint(); });
      }
    }
  }
  ACT.gkszklarnia = K.opener(V, start, -30);

  K.css(`
.gk-sign{position:absolute;top:150px;width:68px;height:68px;line-height:66px;text-align:center;font-size:40px;background:#fff8e2;border:4px solid #e9b949;border-radius:50%;box-shadow:0 5px 12px rgba(0,0,0,.25);z-index:700;pointer-events:none;animation:gksign 2.4s ease-in-out infinite}
.gk-sign:empty{display:none}
@keyframes gksign{50%{transform:translateY(-10px)}}
.gk-slot{position:absolute;width:152px;height:270px;z-index:12;cursor:pointer}
.gk-slot.sel .gk-mound{box-shadow:0 0 0 5px #ff7fb5}
.gk-slot.pop{animation:gkpop .4s ease-out 1}
.gk-mound{position:absolute;left:26px;bottom:6px;width:100px;height:30px;border-radius:50%;background:radial-gradient(ellipse at 50% 30%,#7a4a2c,#4e2b17);opacity:0;transition:opacity .3s}
.gk-slot.free .gk-mound{opacity:1;background:rgba(255,255,255,.16);border:3px dashed rgba(255,255,255,.9);left:22px;bottom:2px;height:34px;animation:gkfree 2.2s ease-in-out infinite}
.gk-slot.free .gk-mound::after{content:'+';position:absolute;inset:0;text-align:center;line-height:28px;font-size:30px;font-weight:800;color:#fff}
@keyframes gkfree{50%{opacity:.45}}
.gk-slot.seed .gk-mound{opacity:1}
.gk-slot.seed .gk-mound::after{content:'';position:absolute;left:44px;top:6px;width:13px;height:9px;border-radius:50%;background:#f2d9a0}
.gk-pl{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);transform-origin:50% 100%;pointer-events:none;transition:height .8s ease-out,width .8s ease-out;filter:drop-shadow(0 5px 4px rgba(60,30,0,.3))}
.gk-pl.grow{animation:gkgrow .6s ease-out 1}
@keyframes gkgrow{from{transform:translateX(-50%) scale(.5)}60%{transform:translateX(-50%) scale(1.08)}to{transform:translateX(-50%) scale(1)}}
.gk-bub{position:absolute;left:44px;top:-6px;width:64px;height:64px;line-height:62px;text-align:center;font-size:36px;background:#fff;border:4px solid #8fd0ff;border-radius:50%;box-shadow:0 4px 10px rgba(0,0,0,.2);animation:gksign 1.8s ease-in-out infinite;pointer-events:none}
.gk-bub:empty{display:none}
.gk-ring{position:absolute;left:52px;top:2px;width:48px;height:48px;border-radius:50%;background:conic-gradient(#ffc93c var(--p,0deg),rgba(255,255,255,.75) 0);border:3px solid #fff;box-shadow:0 3px 8px rgba(0,0,0,.2);pointer-events:none}
.gk-ring::after{content:'☀️';position:absolute;inset:0;line-height:44px;text-align:center;font-size:24px}
.gk-seeds{position:absolute;left:0;right:0;top:86px;display:flex;justify-content:center;gap:12px;z-index:33}
.gk-seeds.in{animation:gkcard .3s ease-out 1}
.gk-seed{width:138px;height:168px}
.gk-seed small{font-size:19px}
.gk-seed img{display:block;height:112px;margin:8px auto 0;pointer-events:none}
.gk-can{position:absolute;left:880px;top:560px;width:150px;z-index:34;filter:drop-shadow(0 8px 8px rgba(40,80,40,.3));pointer-events:none;opacity:0;transition:left .4s ease-out,top .4s ease-out,opacity .3s,transform .3s;transform-origin:30% 60%}
.gk-can.on{opacity:1}
.gk-can.tilt{transform:rotate(-32deg)}
.gk-dropw{position:absolute;font-size:26px;z-index:33;pointer-events:none;animation:gkfall .6s ease-in forwards}
@keyframes gkfall{to{transform:translateY(210px);opacity:.2}}
.gk-inv2{left:160px;max-width:560px}
img.gk-i.pop{animation:gkpop .4s ease-out 1}
`);
})();
