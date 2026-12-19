'use strict';
/* Vogelhäuschen mit Vogel-Album im grossen Garten (extra65.js ist der Kern).
   Im Garten: ein Futterhaus auf einem Pfahl. Antippen öffnet die Nahansicht mit drei Teilen:
   1. Füttern (Alltags-Arbeit, Stern höchstens 2 pro Tag): ein Futter wählen (Brot ist falsch, mit Erklärung),
      dann kommen zwei Vögel angeflogen, die dieses Futter mögen. Vogel antippen = Name und ein Satz Wissen,
      neue Vögel kommen ins Album.
   2. Album: alle 8 Vögel, unbekannte als Schatten. Antippen = Name und Wissen nochmals hören.
   3. Quiz (Lernen, ruhiger Klang, ab 4 bekannten Vögeln): "Welcher Vogel ist der Gimpel?" unter drei Vögeln.
   Alle Sätze stehen in T, FOOD und B. Stand: K.S.pt = { seen: {vogel: 1}, fed, all }. */
Object.assign(MAN, /*MAN70*/{"gk_karmnik":{"w":269,"h":640,"box":[0,0,269,640]},"gk_karmnik_w":{"w":272,"h":640,"box":[0,0,272,640]},"gk_pt_bogatka":{"w":274,"h":300,"box":[0,0,274,300]},"gk_pt_modraszka":{"w":280,"h":300,"box":[0,0,280,300]},"gk_pt_wrobel":{"w":286,"h":300,"box":[0,0,286,300]},"gk_pt_gil":{"w":291,"h":300,"box":[0,0,291,300]},"gk_pt_rudzik":{"w":306,"h":300,"box":[0,0,306,300]},"gk_pt_kos":{"w":336,"h":300,"box":[0,0,336,300]},"gk_pt_dzieciol":{"w":283,"h":300,"box":[0,0,283,300]},"gk_pt_kowalik":{"w":382,"h":300,"box":[0,0,382,300]},"gk_pj_slonecznik":{"w":241,"h":220,"box":[0,0,241,220]},"gk_pj_kula":{"w":130,"h":220,"box":[0,0,130,220]},"gk_pj_jablko":{"w":198,"h":220,"box":[0,0,198,220]},"gk_pj_orzechy":{"w":232,"h":220,"box":[0,0,232,220]},"gk_pj_chleb":{"w":219,"h":220,"box":[0,0,219,220]}}/*MAN70END*/);
(function () {
  const K = window.__gk; if (!K || !MAN.gk_karmnik || !MAN.gk_pt_bogatka) return;
  const S = K.S, P = S.pt = S.pt || { seen: {}, fed: 0 }, WIN = K.WIN, W_ = WIN ? '_w' : '';
  P.seen = P.seen || {};
  const T = {
    hello: 'Das ist ein Futterhaus für Vögel. Streu Futter hinein und schau, wer kommt.',
    ask: 'Was gibst du den Vögeln heute?',
    bread: 'Brot schadet den Vögeln. Wähle etwas Gesünderes.',
    wait: 'Pst, da kommt jemand geflogen!',
    tapBird: 'Tippe den Vogel an, um ihn kennenzulernen.',
    newBird: 'Ein neuer Vogel in deinem Album!',
    fed: 'Die Vögel sind satt und sagen Danke.',
    album: 'Das ist dein Vogel-Album.',
    unknown: 'Diesen Vogel kennst du noch nicht. Streu Futter ins Futterhaus.',
    complete: 'Super! Du kennst jetzt alle Vögel im Garten.',
    quizLocked: 'Lerne zuerst vier Vögel kennen.',
    wrongBird: 'Das ist nicht der richtige Vogel. Schau noch einmal.',
    quizDone: 'Super! Du bist eine echte Vogelkennerin.',
  };
  /* Futter: Bild, Name auf der Karte, Satz, welche Vögel es mögen */
  const FOOD = [
    { img: 'gk_pj_slonecznik', n: 'Kerne', say: 'Sonnenblumenkerne. Meisen und Spatzen lieben sie.', birds: ['bogatka', 'modraszka', 'wrobel', 'gil'] },
    { img: 'gk_pj_kula', n: 'Meisenknödel', say: 'Ein Meisenknödel. Er gibt den Vögeln viel Kraft für kalte Tage.', birds: ['bogatka', 'modraszka', 'dzieciol'] },
    { img: 'gk_pj_jablko', n: 'Apfel', say: 'Ein Apfel. Den mögen Amsel und Rotkehlchen besonders gern.', birds: ['kos', 'rudzik'] },
    { img: 'gk_pj_orzechy', n: 'Nüsse', say: 'Nüsse. Kleiber und Specht holen sie sich gleich.', birds: ['kowalik', 'dzieciol'] },
    { img: 'gk_pj_chleb', n: 'Brot', bad: true },
  ];
  /* Vögel: Name im Album, Satz (Name + Wissen), Quiz-Frage, Höhe im Bild (damit die Grössen zueinander stimmen) */
  const B = {
    bogatka: { n: 'Kohlmeise', say: 'Das ist die Kohlmeise. Sie hat einen gelben Bauch und eine schwarze Krawatte.', q: 'Welcher Vogel ist die Kohlmeise?', h: 150 },
    modraszka: { n: 'Blaumeise', say: 'Das ist die Blaumeise. Sie trägt ein blaues Mützchen.', q: 'Welcher Vogel ist die Blaumeise?', h: 136 },
    wrobel: { n: 'Spatz', say: 'Das ist der Spatz. Spatzen leben nahe bei den Menschen und sind gern zusammen.', q: 'Welcher Vogel ist der Spatz?', h: 146 },
    gil: { n: 'Gimpel', say: 'Das ist der Gimpel. Das Männchen hat einen roten Bauch.', q: 'Welcher Vogel ist der Gimpel?', h: 156 },
    rudzik: { n: 'Rotkehlchen', say: 'Das ist das Rotkehlchen. Es hat eine orange Brust und singt wunderschön.', q: 'Welcher Vogel ist das Rotkehlchen?', h: 146 },
    kos: { n: 'Amsel', say: 'Das ist die Amsel. Das Männchen ist ganz schwarz und hat einen gelben Schnabel.', q: 'Welcher Vogel ist die Amsel?', h: 186 },
    dzieciol: { n: 'Specht', say: 'Das ist der Specht. Er klopft mit dem Schnabel an den Baum und sucht Käfer.', q: 'Welcher Vogel ist der Specht?', h: 190 },
    kowalik: { n: 'Kleiber', say: 'Das ist der Kleiber. Er kann kopfüber den Baumstamm hinunterlaufen.', q: 'Welcher Vogel ist der Kleiber?', h: 150 },
  };
  const BK = Object.keys(B);
  K.T = K.T || {}; K.T.karmnik = { T, FOOD, B };
  const dur = (t) => 1100 + t.length * 72;

  /* ----- im Garten: Futterhaus, zwei Vögel als Zierde ----- */
  const KX = 17520; K.X.karmnik = KX;
  sp(0, 'gk_karmnik' + W_, KX, 664, 372, { act: 'gkkarmnik', z: 600 });
  [['gk_pt_bogatka', -38, 0], ['gk_pt_gil', 34, 1.3]].forEach(([n, dx, dl]) => {
    const b = sp(0, n, KX + dx, /*WBY*/452/*WBYEND*/, 38, { act: 'gkkarmnik', z: 601 }); b.classList.add('gk-wbird'); b.style.animationDelay = -dl + 's'; if (dx > 0) b.classList.add('r');
  });

  K.chirp = (n) => { for (let i = 0; i < (n || 3); i++) { const f = 1500 + Math.random() * 600; tone(f, 0.06, 'sine', 0.022, i * 0.16); tone(f * 1.18, 0.05, 'sine', 0.018, i * 0.16 + 0.06); } };

  const V = K.view('gk_karmnik', 'gk_bg_karmnik' + (WIN ? '_w' : '_s'));
  const PY = /*PY*/524/*PYEND*/;

  function start() {
    const me = V.begin(); let mode = '', loop = 0;
    const layer = $('div', 'gk-ptl', V.st), tray = $('div', 'gk-tray gk-ptray', V.st);
    const bs = {}, modes = {};
    const seenN = () => BK.filter((k) => P.seen[k]).length;
    const set = (m) => {
      mode = m; loop++; layer.innerHTML = ''; tray.innerHTML = '';
      for (const k in bs) bs[k].classList.toggle('sel', k === m); modes[m]();
    };
    bs.feed = V.btn('🌻', () => set('feed')); bs.album = V.btn('📖', () => set('album')); bs.quiz = V.btn('❓', () => set('quiz'));

    /* Vogel auf das Brett setzen; from = -1 von links, 1 von rechts, 0 = einfach erscheinen */
    function bird(k, x, from) {
      const m = MAN['gk_pt_' + k], h = B[k].h, w = h * m.w / m.h, e = $('img', 'gk-i gk-bird', layer);
      e.src = 'img/gk_pt_' + k + '.webp'; e.alt = ''; e.draggable = false; e.style.cssText = `left:${x - w / 2}px;top:${PY - h}px;width:${w}px;height:${h}px`;
      /* Bilder schauen nach links: wer von links kommt, wird gespiegelt */
      if (from < 0) e.style.transform = 'scaleX(-1)';
      if (from) { e.classList.add('fly'); e.animate([{ translate: `${from * 720}px -300px` }, { translate: `${from * 220}px -150px`, offset: 0.6 }, { translate: '0 0' }], { duration: 1500, easing: 'ease-out' }).onfinish = () => { e.classList.remove('fly'); e.classList.add('sit'); }; }
      else { e.classList.add('sit'); K.wig(e, 'pop', 400); }
      return e;
    }
    function leave(e, dir) { e.classList.remove('sit'); e.classList.add('fly'); e.style.pointerEvents = 'none'; if (dir > 0) e.style.transform = 'scaleX(-1)'; else e.style.transform = ''; e.animate([{ translate: '0 0' }, { translate: `${dir * 760}px -330px` }], { duration: 1300, easing: 'ease-in', fill: 'forwards' }).onfinish = () => e.remove(); }

    /* ===== 1. Füttern ===== */
    modes.feed = () => {
      const my = loop, ok = () => V.live(me) && loop === my; let busy = false;
      const cards = [];
      K.shuffle([0, 1, 2, 3, 4]).forEach((i) => {
        const f = FOOD[i], el = $('div', 'gk-card gk-food', tray); el.dataset.novo = 1; el.innerHTML = `<img src="img/${f.img}.webp" alt="" draggable="false"><small data-novo="1">${f.n}</small>`;
        K.tap(el, () => pick(i, el)); cards[i] = el;
      });
      const ask = () => { if (!ok()) return; busy = false; layer.innerHTML = ''; cards.forEach((c) => c.classList.remove('sel', 'used')); V.tell(T.ask); };
      function pick(i, el) {
        if (busy || !ok()) return; const f = FOOD[i];
        if (f.bad) { K.nope(); K.wig(el, 'no', 450); V.tell(T.bread); return; }
        busy = true; K.plop(480); cards.forEach((c, k) => { c.classList.toggle('sel', k === i); c.classList.toggle('used', k !== i); });
        const fm = MAN[f.img], fh = 78, fw = fh * fm.w / fm.h, fd = $('img', 'gk-i gk-pfood', layer); fd.src = 'img/' + f.img + '.webp'; fd.alt = ''; fd.style.cssText = `left:${512 - fw / 2}px;top:${PY + 8 - fh}px;width:${fw}px;height:${fh}px`;
        V.tell(f.say);
        V.later(me, dur(f.say), () => { if (!ok()) return; V.tell(T.wait); K.chirp(4); V.later(me, 1700, () => arrive(f, fd)); });
      }
      function arrive(f, fd) {
        if (!ok()) return;
        const fresh = K.shuffle(f.birds.filter((k) => !P.seen[k])), old = K.shuffle(f.birds.filter((k) => P.seen[k]));
        const who = fresh.slice(0, 1).concat(K.shuffle(fresh.slice(1).concat(old))).slice(0, 2);
        let left = who.length, lock = true;
        who.forEach((k, n) => V.later(me, n * 1300, () => {
          if (!ok()) return; const from = n ? 1 : -1, e = bird(k, n ? 742 : 282, from); K.chirp(2);
          K.tap(e, () => {
            if (lock || e.done || !ok()) return; lock = true; e.done = true; const isNew = !P.seen[k];
            K.wig(e, 'hop', 600); K.chirp(3); V.tell(B[k].say);
            if (isNew) { P.seen[k] = 1; K.keep(); V.fx('✨', e.offsetLeft + e.offsetWidth / 2, PY - B[k].h - 30, 3); }
            V.later(me, dur(B[k].say), () => {
              if (!ok()) return;
              const go = () => { if (!ok()) return; leave(e, from); left--; lock = false; if (!left) V.later(me, 1200, () => done(fd)); };
              if (isNew) { K.good(); K.wig(bs.album, 'pulse', 1200); V.tell(T.newBird); V.later(me, dur(T.newBird), go); } else go();
            });
          });
        }));
        V.later(me, (who.length - 1) * 1300 + 1900, () => { if (!ok()) return; lock = false; V.tell(T.tapBird); });
      }
      function done(fd) {
        if (!ok()) return; fd.classList.add('gone'); P.fed = (P.fed || 0) + 1; K.keep();
        if (seenN() === BK.length && !P.all) {
          P.all = 1; K.keep(); V.tell(T.complete); if (typeof doneCalm === 'function') doneCalm(V.st);
          V.later(me, dur(T.complete) + 600, () => { if (!ok()) return; if (K.star('karmnik', 2, T.fed)) V.tell(''); else V.tell(T.fed); V.later(me, 3600, ask); });
          return;
        }
        if (K.star('karmnik', 2, T.fed)) V.tell(''); else V.tell(T.fed);
        V.later(me, 3600, ask);
      }
      ask();
    };

    /* ===== 2. Album ===== */
    modes.album = () => {
      const pn = $('div', 'gk-alb', layer); pn.dataset.novo = 1;
      const cnt = $('div', 'gk-albn', pn); cnt.dataset.novo = 1; cnt.textContent = seenN() + ' / ' + BK.length;
      BK.forEach((k) => {
        const seen = !!P.seen[k], c = $('div', 'gk-albc' + (seen ? '' : ' un'), pn); c.dataset.novo = 1;
        c.innerHTML = `<img src="img/gk_pt_${k}.webp" alt="" draggable="false"><small data-novo="1">${seen ? B[k].n : '?'}</small>`;
        K.tap(c, () => { if (seen) { K.wig(c, 'hop', 600); K.chirp(2); V.tell(B[k].say); } else { K.wig(c, 'no', 450); V.tell(T.unknown); } });
      });
      V.tell(T.album);
    };

    /* ===== 3. Quiz ===== */
    modes.quiz = () => {
      const my = loop, ok = () => V.live(me) && loop === my;
      const known = BK.filter((k) => P.seen[k]);
      if (known.length < 4) { K.nope(); V.tell(T.quizLocked); return; }
      const qs = K.shuffle(known).slice(0, 5); let qi = 0, miss = 0, lock = false;
      function ask() {
        if (!ok()) return; layer.innerHTML = ''; miss = 0; lock = false; const want = qs[qi];
        const trio = K.shuffle([want].concat(K.shuffle(known.filter((k) => k !== want)).slice(0, 2)));
        trio.forEach((k, n) => {
          const e = bird(k, 232 + n * 280, 0); e.dataset.k = k;
          K.tap(e, () => {
            if (lock || !ok()) return;
            if (k !== want) {
              miss++; lock = true; K.nope(); K.wig(e, 'no', 450); V.tell(T.wrongBird);
              if (miss >= 2) [...layer.querySelectorAll('.gk-bird')].forEach((b) => b.classList.toggle('glow', b.dataset.k === want));
              V.later(me, dur(T.wrongBird), () => { if (!ok()) return; lock = false; V.tell(B[want].q); }); return;
            }
            lock = true; K.good(); K.chirp(3); e.classList.remove('glow'); K.wig(e, 'hop', 600); V.fx('✨', e.offsetLeft + e.offsetWidth / 2, PY - B[k].h - 30, 3); V.tell(B[k].say);
            V.later(me, dur(B[k].say), () => {
              if (!ok()) return; qi++; if (qi < qs.length) { ask(); return; }
              [...layer.querySelectorAll('.gk-bird')].forEach((b, i) => leave(b, i % 2 ? 1 : -1));
              V.tell(T.quizDone); if (K.note) K.note('quiz'); if (typeof doneCalm === 'function') doneCalm(V.st);
            });
          });
        });
        V.tell(B[want].q);
      }
      ask();
    };

    V.tell(T.hello); K.chirp(4); V.later(me, dur(T.hello), () => { if (!mode) set('feed'); });
  }
  ACT.gkkarmnik = K.opener(V, start, -110);

  K.css(`
.gk-wbird{transform-origin:50% 100%;animation:gkwbird 2.6s ease-in-out infinite;pointer-events:none}
.gk-wbird.r{transform:scaleX(-1)}
@keyframes gkwbird{0%,100%{rotate:0deg}8%{rotate:-14deg}16%{rotate:0deg}24%{rotate:-14deg}32%{rotate:0deg}60%{translate:0 -5px}66%{translate:0 0}}
.gk-ptl{position:absolute;inset:0;z-index:14;pointer-events:none}
.gk-ptl>*{pointer-events:auto}
.gk-ptray{left:96px;right:96px;gap:14px}
.gk-food{width:150px;height:142px}
.gk-food img{display:block;width:104px;height:84px;object-fit:contain;margin:10px auto 2px;pointer-events:none}
.gk-food small{font-size:18px;line-height:20px}
.gk-food.sel{border-color:#ff7fb5;box-shadow:0 0 0 4px #ffc2dc,0 6px 14px rgba(0,0,0,.25)}
.gk-food.no{animation:gknono .45s ease-in-out 1}
.gk-pfood{z-index:12;animation:gkpfood .35s ease-out 1;transition:opacity .6s;filter:drop-shadow(0 4px 4px rgba(60,40,0,.3))}
.gk-pfood.gone{opacity:0}
@keyframes gkpfood{from{translate:0 -60px;opacity:0}}
.gk-bird{z-index:16;cursor:pointer;transform-origin:50% 100%;filter:drop-shadow(0 5px 4px rgba(60,40,0,.3))}
.gk-bird.fly{animation:gkbflap .16s ease-in-out infinite}
@keyframes gkbflap{50%{scale:1 .8}}
.gk-bird.sit{animation:gkbsit 3.2s ease-in-out infinite}
@keyframes gkbsit{0%,100%{rotate:0deg;translate:0 0}10%{rotate:-9deg}18%{rotate:0deg}26%{rotate:-9deg}34%{rotate:0deg}70%{translate:0 -4px}76%{translate:0 0}}
.gk-bird.hop{animation:gkbhop .6s ease-in-out 1}
@keyframes gkbhop{0%,100%{translate:0 0}30%{translate:0 -34px}60%{translate:0 0}80%{translate:0 -12px}}
.gk-bird.pop{animation:gkbpop .4s ease-out 1}
@keyframes gkbpop{from{scale:.3;opacity:0}}
.gk-bird.no{animation:gknono .45s ease-in-out 1}
.gk-bird.glow{filter:drop-shadow(0 0 10px #ffd650) drop-shadow(0 0 18px #ffd650)}
.gk-btn.pulse{animation:gkbpulse 1.2s ease-in-out 1}
@keyframes gkbpulse{0%,100%{scale:1}25%,75%{scale:1.25}50%{scale:1}}
.gk-alb{position:absolute;left:92px;top:96px;width:840px;height:548px;border-radius:34px;background:#fff8e6;border:6px solid #e9b949;box-shadow:0 14px 40px rgba(60,30,0,.35);display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(2,1fr);gap:10px;padding:34px 26px 22px;box-sizing:border-box;z-index:30;animation:gkbpop .3s ease-out 1}
.gk-albn{position:absolute;right:26px;top:-24px;font-size:26px;font-weight:800;color:#7a1e55;background:#fff;border:4px solid #e9b949;border-radius:18px;padding:2px 16px}
.gk-albc{border-radius:22px;background:#fff;border:4px solid #f3c6dc;text-align:center;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center}
.gk-albc img{height:140px;width:auto;max-width:170px;object-fit:contain;pointer-events:none;filter:drop-shadow(0 4px 4px rgba(60,40,0,.25))}
.gk-albc small{display:block;font-size:24px;font-weight:800;color:#7a1e55;margin-top:6px}
.gk-albc.un{background:#f4efe2;border-color:#e3dccb}
.gk-albc.un img{filter:brightness(0);opacity:.2}
.gk-albc.hop img{animation:gkbhop .6s ease-in-out 1}
.gk-albc.no{animation:gknono .45s ease-in-out 1}
`);
})();
