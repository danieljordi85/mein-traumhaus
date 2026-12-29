'use strict';
/* Hasenstall im grossen Garten (extra65.js stellt den Stall auf).
   Nahansicht: drei Kaninchen (weiss, karamell mit Hängeohren, gefleckt).
   1. Füttern (Tierpflege lernen): ein Kaninchen kommt nach vorne, unten liegen vier Karten mit Futter, zwei passen, zwei schaden.
      Richtig: es frisst, ein Herz füllt sich, dazu ein Satz warum. Falsch: es dreht sich weg, ein Satz warum nicht.
      Drei Herzen = satt, dann das nächste. Alle satt = Alltags-Arbeit erledigt (Stern, höchstens 2 pro Tag).
   2. Danach streicheln: über ein Kaninchen wischen oder tippen, Herzen steigen auf.
   Rüebli und Salat aus dem eigenen Gewächshaus (K.S.inv) liegen als goldene Karte dabei und schmecken am besten.
   Stand: K.S.kr = { n: wie oft alle satt waren }. */
(function () {
  const K = window.__gk; if (!K || !K.hutch) return;
  const S = K.S, R = S.kr = S.kr || { n: 0 };
  const T = {
    hungry: ['Flocke ist hungrig. Was gibst du ihr?', 'Karamell ist hungrig. Was gibst du ihm?', 'Flecki ist hungrig. Was gibst du ihm?'],
    done: 'Alle Kaninchen sind satt und glücklich.',
    pet: 'Streichle die Kaninchen. Das mögen sie sehr.',
    own: 'Gemüse aus deinem Gewächshaus schmeckt am besten!',
    names: ['Flocke', 'Karamell', 'Flecki'],
  };
  /* [Zeichen, Name, gut?, Satz] */
  const FOOD = [
    ['🌾', 'Heu', 1, 'Heu ist am wichtigsten. Ein Kaninchen frisst es jeden Tag.'],
    ['🥕', 'Rüebli', 1, 'Knack, knack! Ein Rüebli ist ein Leckerbissen, aber nur ein kleines Stück.'],
    ['🥬', 'Salat', 1, 'Grüne Blätter sind gesund für Kaninchen.'],
    ['🍎', 'Apfel', 1, 'Ein Stück Apfel ist ein süsser Nachtisch. Aber ohne Kerne!'],
    ['🌼', 'Löwenzahn', 1, 'Löwenzahn von der Wiese ist ein Leckerbissen für Kaninchen.'],
    ['🥒', 'Gurke', 1, 'Gurke ist saftig und gesund.'],
    ['💧', 'Wasser', 1, 'Ein Kaninchen braucht immer frisches Wasser.'],
    ['🍫', 'Schokolade', 0, 'Stopp! Schokolade ist giftig für Kaninchen.'],
    ['🍬', 'Bonbons', 0, 'Bonbons schaden den Zähnen und dem Bauch der Kaninchen.'],
    ['🍞', 'Brot', 0, 'Brot ist nichts für Kaninchen. Davon bekommen sie Bauchweh.'],
    ['🧀', 'Käse', 0, 'Kaninchen fressen keinen Käse. Sie fressen nur Pflanzen.'],
    ['🍟', 'Pommes', 0, 'Pommes sind zu fettig und zu salzig.'],
    ['🌭', 'Würstchen', 0, 'Kaninchen fressen kein Fleisch.'],
    ['🍦', 'Glace', 0, 'Glace ist zu kalt und zu süss für ein Kaninchen.'],
  ];
  K.T = K.T || {}; K.T.kroliki = { T, FOOD };

  /* ----- zwei Kaninchen sitzen vor dem Stall im Garten ----- */
  { const add = (n, dx, y, h, d) => { const m = MAN[n], e = $('img', 'gk-wbun', floors[0]); e.src = 'img/' + n + '.webp'; const w = h * m.w / m.h; e.style.cssText = `left:${K.X.klatka + dx - w / 2}px;top:${y - h}px;width:${w}px;height:${h}px;z-index:${y};animation-delay:${d}s`; return e; };
    add('gk_krolik1', 70, 668, 64, 0); add('gk_krolik3', 150, 656, 60, -2.3); }

  const V = K.view('gk_kroliki', 'gk_bg_kroliki');
  const POS = [[250, 650], [512, 676], [774, 650]], IMG = ['gk_krolik1', 'gk_krolik2', 'gk_krolik3'], BH = 210;

  function start() {
    const me = V.begin(); let cur = -1, lock = false, mode = 'feed';
    const hearts = [0, 0, 0], buns = [], tags = [], hb = [];
    POS.forEach(([x, y], i) => {
      const b = V.img(IMG[i], x, y, BH, 'tap gk-bun'); b.style.zIndex = 10 + i; buns.push(b);
      const t = $('div', 'gk-tag', V.st); t.textContent = T.names[i]; t.dataset.novo = 1; t.style.left = x - 80 + 'px'; t.style.top = y + 6 + 'px'; tags.push(t);
      const h = $('div', 'gk-hearts', V.st); h.dataset.novo = 1; h.style.left = x - 70 + 'px'; h.style.top = y - BH - 46 + 'px'; hb.push(h);
      let lastPet = 0;
      const pet = () => { if (mode !== 'pet') return; const now = performance.now(); if (now - lastPet < 260) return; lastPet = now; V.fx('💗', x + K.rnd(-40, 40), y - BH - 10, 1); sfx('stoff', { v: 0.5 }); tone(392 + i * 60, 0.25, 'sine', 0.025); K.wig(b, 'purr', 500); };
      K.tap(b, pet); b.addEventListener('pointermove', (e) => { if (e.buttons || e.pointerType === 'touch') pet(); });
    });
    const drawH = () => hb.forEach((h, i) => { h.textContent = '💗'.repeat(hearts[i]) + '🤍'.repeat(3 - hearts[i]); });
    drawH();
    const tray = $('div', 'gk-tray', V.st);
    /* Korb mit der eigenen Ernte */
    const kosz = V.img('gk_kosz', 86, 752, 118, ''); kosz.style.zIndex = 20;
    const inv = $('div', 'gk-inv', V.st); inv.dataset.novo = 1;
    const drawInv = () => { const a = S.inv.marchew || 0, b = S.inv.salata || 0; inv.textContent = (a ? '🥕' + a + ' ' : '') + (b ? '🥬' + b : ''); kosz.style.opacity = a || b ? 1 : 0.55; };
    drawInv();

    function ask(i) {
      if (!V.live(me)) return; cur = i; lock = false;
      buns.forEach((b, k) => b.classList.toggle('front', k === i)); K.boing(260, 420, 0.14);
      V.tell(T.hungry[i]); deal();
    }
    function deal() {
      tray.innerHTML = ''; const good = K.shuffle(FOOD.filter((f) => f[2])), bad = K.shuffle(FOOD.filter((f) => !f[2]));
      let cards = [good[0], good[1], bad[0], bad[1]].map((f) => ({ f }));
      /* eigenes Gemüse aus dem Gewächshaus: goldene Karte statt einer guten */
      const own = (S.inv.marchew || 0) > 0 ? ['marchew', FOOD[1]] : (S.inv.salata || 0) > 0 ? ['salata', FOOD[2]] : null;
      if (own) { cards = cards.filter((c) => c.f !== own[1]); if (cards.filter((c) => c.f[2]).length > 1) cards.splice(cards.findIndex((c) => c.f[2]), 1); cards.push({ f: own[1], own: own[0] }); }
      K.shuffle(cards).forEach((c) => {
        const el = $('div', 'gk-card' + (c.own ? ' own' : ''), tray); el.innerHTML = `<b>${c.f[0]}</b><small data-novo="1">${c.f[1]}</small>`; el.dataset.novo = 1;
        K.tap(el, () => give(c, el));
      });
    }
    function give(c, el) {
      if (lock || mode !== 'feed' || cur < 0 || el.classList.contains('used')) return; lock = true;
      const b = buns[cur], [x, y] = POS[cur], r = el.getBoundingClientRect(), vr = V.v.getBoundingClientRect(), k = vr.width / 1024 || 1;
      const fly = $('div', 'gk-fly', V.st); fly.textContent = c.f[0]; fly.style.left = (r.left - vr.left) / k + 30 + 'px'; fly.style.top = (r.top - vr.top) / k + 'px';
      requestAnimationFrame(() => { fly.style.left = x - 30 + 'px'; fly.style.top = y - BH * 0.42 + 'px'; });
      el.classList.add('used');
      V.later(me, 520, () => {
        fly.remove();
        if (!c.f[2]) { K.nope(); K.wig(b, 'nono', 700); V.fx('🙅', x, y - BH - 40, 1); V.tell(c.f[3]); V.later(me, 900, () => { lock = false; }); return; }
        K.munch(); K.wig(b, 'munch', 900); hearts[cur] = Math.min(3, hearts[cur] + 1); drawH();
        if (c.own) { S.inv[c.own]--; K.keep(); drawInv(); V.fx('✨', x, y - BH - 30, 4); V.tell(T.own); } else V.tell(c.f[3]);
        V.later(me, 2900, () => {
          if (hearts[cur] < 3) { lock = false; deal(); return; }
          K.wig(b, 'binky', 900); K.good(); V.fx('💗', x, y - BH - 30, 3); b.classList.remove('front'); tray.innerHTML = '';
          const nx = hearts.findIndex((h) => h < 3);
          V.later(me, 1100, () => { if (nx >= 0) ask(nx); else allDone(); });
        });
      });
    }
    function allDone() {
      mode = 'pet'; cur = -1; R.n++; K.keep(); if (K.star('kroliki', 2, T.done)) V.tell(''); else V.tell(T.done);
      buns.forEach((b, i) => setTimeout(() => K.wig(b, 'binky', 900), i * 220));
      V.later(me, 4200, () => V.tell(T.pet));
    }
    V.later(me, 500, () => ask(0));
  }
  ACT.gkkroliki = K.opener(V, start, -40);

  K.css(`
.gk-wbun{position:absolute;pointer-events:none;transform-origin:50% 100%;animation:gkwbun 6s ease-in-out infinite}
@keyframes gkwbun{0%,70%,100%{transform:none}76%{transform:translateY(-12px) scale(.96,1.05)}82%{transform:none}88%{transform:translateY(-7px)}94%{transform:none}}
.gk-bun{transform-origin:50% 100%;transition:transform .35s ease-out;filter:drop-shadow(0 8px 6px rgba(90,60,0,.25))}
.gk-bun.front{transform:translateY(34px) scale(1.16)}
.gk-bun.munch{animation:gkmunch .9s ease-in-out 1}
@keyframes gkmunch{0%,100%{scale:1}15%,45%,75%{scale:1.04 .95}30%,60%,90%{scale:.97 1.04}}
.gk-bun.nono{animation:gknono .7s ease-in-out 1}
@keyframes gknono{0%,100%{rotate:0deg}20%,60%{rotate:-7deg}40%,80%{rotate:7deg}}
.gk-bun.binky{animation:gkbinky .9s ease-out 1}
@keyframes gkbinky{0%,100%{translate:0 0;rotate:0deg}30%{translate:0 -120px;rotate:-14deg}55%{translate:0 -60px;rotate:12deg}80%{translate:0 -18px}}
.gk-bun.purr{animation:gkpurr .5s ease-in-out 1}
@keyframes gkpurr{50%{scale:1.05 .94}}
.gk-tag{position:absolute;width:160px;text-align:center;font-size:22px;font-weight:800;color:#7a1e55;background:#fff8e2;border:3px solid #e9b949;border-radius:16px;padding:2px 0;z-index:25;pointer-events:none}
.gk-hearts{position:absolute;width:140px;text-align:center;font-size:30px;letter-spacing:2px;z-index:25;pointer-events:none;text-shadow:0 2px 4px rgba(0,0,0,.2)}
.gk-tray{position:absolute;left:190px;right:190px;top:84px;display:flex;justify-content:center;gap:18px;z-index:32}
.gk-card{width:134px;height:150px;border-radius:24px;background:#fff;border:5px solid #f3c6dc;box-shadow:0 6px 14px rgba(0,0,0,.25);text-align:center;cursor:pointer;animation:gkcard .3s ease-out 1 both}
.gk-card b{display:block;font-size:76px;line-height:104px;font-weight:400}
.gk-card small{display:block;font-size:21px;font-weight:800;color:#7a1e55}
.gk-card.own{border-color:#f0b429;background:#fff6d8;box-shadow:0 0 0 4px #ffe08a,0 6px 14px rgba(0,0,0,.25)}
.gk-card.used{opacity:.35;pointer-events:none}
.gk-card:active{transform:scale(.94)}
@keyframes gkcard{from{transform:translateY(-30px);opacity:0}}
.gk-fly{position:absolute;font-size:70px;z-index:40;pointer-events:none;transition:left .5s ease-in,top .5s ease-in}
.gk-inv{position:absolute;left:150px;bottom:20px;font-size:30px;font-weight:800;color:#7a1e55;background:#fff8e2;border:3px solid #e9b949;border-radius:16px;padding:2px 10px;z-index:26;pointer-events:none}
.gk-inv:empty{display:none}
`);
})();
