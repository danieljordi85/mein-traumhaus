'use strict';
/* Weihnachtslieder am Klavier: Im Winter liegt ein Liederheft auf dem Klavier (zwei weltbekannte Lieder und sieben polnische Kolędy).
   Jedes Lied kann man anhören oder selber spielen (die leuchtende Taste zeigt den nächsten Ton). Im Sommer bleibt das Klavier, wie es war.
   Dieselbe Datei in abenteuer/ und przygoda/, die Sprache kommt aus <html lang>. Die gesprochenen Titel stehen in carols_vo.js (CAROL_VO).
   s = Melodie (Ton:Schläge, | trennt die Takte), h = ein Akkord pro Takt (A/B = halber Takt), b = Schläge pro Takt. */
/* Quellen der Melodien (alle gemeinfrei): Notenbilder in der polnischen und englischen Wikipedia, Buchstaben-Noten von zwei polnischen Musikseiten, gegeneinander geprüft. */
const CAROLS = [
  { id: 'jingle', ic: '🔔', de: 'Jingle Bells', pl: 'Jingle Bells', bpm: 168, b: 4,
    s: 'E4:1 E4:1 E4:2 | E4:1 E4:1 E4:2 | E4:1 G4:1 C4:1.5 D4:.5 | E4:4 | F4:1 F4:1 F4:1.5 F4:.5 | F4:1 E4:1 E4:1 E4:.5 E4:.5 | E4:1 D4:1 D4:1 E4:1 | D4:2 G4:2 | E4:1 E4:1 E4:2 | E4:1 E4:1 E4:2 | E4:1 G4:1 C4:1.5 D4:.5 | E4:4 | F4:1 F4:1 F4:1.5 F4:.5 | F4:1 E4:1 E4:1 E4:.5 E4:.5 | G4:1 G4:1 F4:1 D4:1 | C4:4',
    h: 'C C C C F C G G C C C C F C G C' },
  { id: 'cicha', ic: '🌙', de: 'Stille Nacht', pl: 'Cicha noc', bpm: 84, b: 3,
    s: 'G4:1.5 A4:.5 G4:1 | E4:3 | G4:1.5 A4:.5 G4:1 | E4:3 | D5:2 D5:1 | B4:3 | C5:2 C5:1 | G4:3 | A4:2 A4:1 | C5:1.5 B4:.5 A4:1 | G4:1.5 A4:.5 G4:1 | E4:3 | A4:2 A4:1 | C5:1.5 B4:.5 A4:1 | G4:1.5 A4:.5 G4:1 | E4:3 | D5:2 D5:1 | F5:1.5 D5:.5 B4:1 | C5:3 | E5:3 | C5:1.5 G4:.5 E4:1 | G4:1.5 F4:.5 D4:1 | C4:3',
    h: 'C C C C G G C C F F C C F F C C G G C C C G C' },
  { id: 'lulajze', ic: '👶', de: 'Lulajże, Jezuniu', pl: 'Lulajże, Jezuniu', sub: 'Schlaf, kleiner Jesus', bpm: 88, b: 3,
    s: 'E4:1 E4:1 E4:1 | G4:.5 F4:.5 E4:1 F4:1 | D4:1 D4:1 F4:1 | A4:1 G4:2 | E4:1 E4:1 E4:1 | G4:.5 F4:.5 E4:1 F4:1 | D4:1 G4:1 F4:1 | F4:1 E4:2 | G4:1 G4:1 C5:1 | B4:.5 A4:.5 A4:1 G4:1 | F4:1 F4:1 A4:1 | A4:1 G4:2 | E4:1 E4:1 E4:1 | G4:.5 F4:.5 E4:1 F4:1 | D4:1 G4:1 F4:1 | F4:1 E4:2',
    h: 'C C/C/G G G C C/C/G G G/C/C C F/F/C F F/C/C C C/C/G G G/C/C' },
  { id: 'dzisiaj', ic: '🌟', de: 'Dzisiaj w Betlejem', pl: 'Dzisiaj w Betlejem', sub: 'Heute in Bethlehem', bpm: 116, b: 3,
    s: 'F4:1 F4:.5 C4:.5 F4:.5 G4:.5 | A4:1 A4:.5 G4:.5 A4:.5 A#4:.5 | C5:.5 D5:.5 C5:1 A#4:1 | A4:1 G4:2 | F4:1 F4:.5 C4:.5 F4:.5 G4:.5 | A4:1 A4:.5 G4:.5 A4:.5 A#4:.5 | C5:.5 D5:.5 C5:1 A#4:1 | A4:1 G4:2 | C5:1 C5:.5 A#4:.5 A4:.5 G4:.5 | F4:1 F4:.5 C4:.5 F4:.5 A4:.5 | C5:1 C5:.5 A#4:.5 A4:.5 G4:.5 | F4:1 F4:.5 C4:.5 F4:.5 A4:.5 | C5:.5 D5:.5 C5:.5 A#4:.5 A4:.5 A#4:.5 | C5:.5 D5:.5 C5:.5 A#4:.5 A4:.5 A#4:.5 | C5:.5 C5:.5 D5:1 C5:1 | A#4:1 A4:1 G4:1 | F4:3',
    h: 'F F F F/C/C F F F F/C/C C F C F C C F/Bb/F C/F/C F' },
  { id: 'przyb', ic: '🐑', de: 'Przybieżeli do Betlejem', pl: 'Przybieżeli do Betlejem', sub: 'Die Hirten kamen nach Bethlehem', bpm: 104, b: 2,
    s: 'F4:.5 E4:.5 F4:.5 G4:.5 | A4:.5 G4:.5 A4:.5 A#4:.5 | C5:1 D5:1 | C5:2 | F4:.5 E4:.5 F4:.5 G4:.5 | A4:.5 G4:.5 A4:.5 A#4:.5 | C5:1 D5:1 | C5:2 | F5:1 C5:.5 C5:.5 | D5:.5 C5:.5 A#4:.5 A4:.5 | A#4:1 A#4:.5 A#4:.5 | C5:.5 A#4:.5 A4:.5 G4:.5 | A4:1 A#4:1 | C5:2 | A4:1 G4:1 | F4:2',
    h: 'F F F/Bb F F F F/Bb F F Bb/F C C F/Bb F F/C F' },
  { id: 'wsrod', ic: '🕯️', de: 'Wśród nocnej ciszy', pl: 'Wśród nocnej ciszy', sub: 'In der stillen Nacht', bpm: 80, b: 2,
    s: 'G4:1 A4:.5 F#4:.5 | G4:1 D4:1 | B4:.5 B4:.5 C5:.5 A4:.5 | B4:2 | G4:1 A4:.5 F#4:.5 | G4:1 D4:1 | B4:.5 B4:.5 C5:.5 A4:.5 | B4:2 | G4:.5 B4:.5 G4:.5 B4:.5 | C5:.75 A4:.25 F#4:.5 D4:.5 | G4:.5 B4:.5 G4:.5 B4:.5 | C5:.75 A4:.25 F#4:.5 D4:.5 | G4:.5 G4:.5 A4:.5 A4:.5 | B4:2 | G4:.5 G4:.5 A4:.5 A4:.5 | G4:2',
    h: 'G/D G G/D G G/D G G/D G G D G D G/D G G/D G' },
  { id: 'gdy', ic: '😇', de: 'Gdy się Chrystus rodzi', pl: 'Gdy się Chrystus rodzi', sub: 'Wenn Christus geboren wird', bpm: 112, b: 4,
    s: 'G4:1 E4:1 C5:1.5 A4:.5 | A4:2 G4:2 | E4:1 E4:1 F4:1.5 D4:.5 | D4:2 C4:2 | G4:1 E4:1 C5:1.5 A4:.5 | A4:2 G4:2 | E4:1 E4:1 F4:1.5 D4:.5 | D4:2 C4:2 | D4:1 E4:1 F4:1 D4:1 | E4:1 F4:1 G4:1 E4:1 | D4:1 E4:1 F4:1 D4:1 | E4:1 F4:1 G4:1 E4:1 | G4:1.5 G4:.5 G4:2 | A4:1.5 A4:.5 A4:2 | B4:1.5 B4:.5 B4:2 | C5:1 G4:1 A4:1 F4:1 | E4:2 D4:2 | C4:4',
    h: 'C F/C C/G G/C C F/C C/G G/C G C G C C F G C/F C/G C' },
  { id: 'pojdzmy', ic: '🐮', de: 'Pójdźmy wszyscy do stajenki', pl: 'Pójdźmy wszyscy do stajenki', sub: 'Kommt mit zum Stall', bpm: 92, b: 2,
    s: 'D4:.5 E4:.5 D4:.5 E4:.5 | D4:.5 G4:.5 B4:.5 G4:.5 | D4:.5 E4:.5 D4:.5 E4:.5 | D4:.5 G4:.5 B4:.5 G4:.5 | C5:.5 B4:.5 A4:.5 A4:.5 | B4:.5 A4:.5 G4:.5 G4:.5 | F#4:.5 F#4:.5 E4:.5 F#4:.5 | G4:.5 A4:.5 B4:.5 B4:.5 | C5:.5 B4:.5 A4:.5 A4:.5 | B4:.5 A4:.5 G4:.5 G4:.5 | F#4:.5 F#4:.5 E4:.5 F#4:.5 | G4:.5 G4:.5 G4:.5 G4:.5',
    h: 'G G G G D G D G D G D G' },
  { id: 'bog', ic: '👑', de: 'Bóg się rodzi', pl: 'Bóg się rodzi', sub: 'Gott wird geboren', bpm: 96, b: 3,
    s: 'F4:.5 F5:.5 F5:1 E5:.5 D5:.5 | D5:.5 D5:.5 D5:1 C5:.5 A#4:.5 | A4:.5 C5:.5 F5:.5 C5:.5 A#4:.5 A4:.5 | A4:1 G4:2 | F4:.5 F5:.5 F5:1 E5:.5 D5:.5 | D5:.5 D5:.5 D5:1 C5:.5 A#4:.5 | A4:.5 C5:.5 F5:.5 C5:.5 A#4:.5 A4:.5 | A4:1 G4:2 | A#4:1.5 G4:.5 A4:.5 A#4:.5 | C5:.5 C5:.5 A4:1 C5:1 | A#4:1.5 G4:.5 A4:.5 A#4:.5 | C5:.5 C5:.5 A4:1 C5:1 | A#4:1.5 G4:.5 A4:.5 A#4:.5 | C5:.5 C5:.5 A4:1 C5:1 | A#4:1.5 G4:.5 A4:.5 A#4:.5 | C5:.5 E4:.5 G4:1 F4:1',
    h: 'F Bb F F/C/C F Bb F F/C/C C F C F C F C C/C/F' },
];
(function () {
  if (typeof WINTER === 'undefined' || !WINTER || typeof cuBar === 'undefined') return;
  const PL = document.documentElement.lang === 'pl', T = PL
    ? { book: 'Kolędy', other: 'Inne piosenki', hear: 'Słuchaj', play: 'Zagraj', close: 'Zamknij' }
    : { book: 'Weihnachtslieder', other: 'Andere Lieder', hear: 'Hören', play: 'Spielen', close: 'Schliessen' };
  const VOX = typeof CAROL_VO !== 'undefined' ? CAROL_VO : {}, name = (c) => (PL ? c.pl : c.de);

  /* ---------- Eine Taste mehr (hohes F), damit die Lieder ganz auf das Klavier passen ---------- */
  KEYS.push('F5'); { const k = $('div', 'key wk', kb); k.dataset.n = 'F5'; keyEl.F5 = k; }
  { const W = 960 / 11; let w = 0; KEYS.forEach((n) => { const k = keyEl[n], bl = n.includes('#'); k.style.left = (bl ? 32 + w * W - 29 : 32 + w * W) + 'px'; k.style.width = (bl ? 58 : W - 2) + 'px'; if (!bl) w++; }); }
  note2key = function (nn, tr) { let m = Math.round(12 * Math.log2(freq(nn, tr) / freq('C4'))); while (m > 17) m -= 12; while (m < 0) m += 12; return KEYS[m]; };

  /* ---------- Lieder vorbereiten ---------- */
  const CHD = { C: [0, 4, 7], D: [2, 6, 9], Dm: [2, 5, 9], E: [4, 8, 11], Em: [4, 7, 11], F: [5, 9, 12], G: [7, 11, 14], Gm: [7, 10, 14], Am: [9, 12, 16], A: [9, 13, 16], Bb: [10, 14, 17], Bm: [11, 14, 18] };
  const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
  CAROLS.forEach((c) => { c.nt = c.s.split(/[\s|]+/).filter(Boolean).map((t) => t.split(':')); c.seq = c.nt.filter((n) => n[0] !== '-').map((n) => n[0]); });

  /* ---------- Vorspielen: Melodie auf den Tasten, dazu eine leise Begleitung ---------- */
  let pick = null, turn = 0;
  function playCarol(c, el, x) {
    stopMusic(); const beat = 60 / c.bpm, mu = MU = { el, timers: [], out: null }, t0 = AC ? AC.currentTime : 0; let at = 0.25, k = 0;
    const later = (s, fn) => mu.timers.push(setTimeout(() => { if (MU === mu) fn(); }, s * 1000));
    if (AC) { mu.out = AC.createGain(); mu.out.gain.value = 0.9; const lim = AC.createDynamicsCompressor(); lim.threshold.value = -8; lim.ratio.value = 12; mu.out.connect(lim).connect(AC.destination); }
    if (CU) cuMsg.textContent = '♪ ' + name(c);
    let bt = at + (c.up || 0) * beat;   // c.up = Auftakt in Schlägen: die Begleitung beginnt mit dem ersten ganzen Takt
    if (AC) c.h.split(' ').forEach((bar) => {
      const hs = bar.split('/'), per = c.b / hs.length;
      hs.forEach((h, hi) => { const r = CHD[h], st = t0 + bt + hi * per * beat; pianoNote(mu.out, hz(48 + r[0]), st, beat, 0.1); if (per === 1) [r[1], r[2]].forEach((s) => pianoNote(mu.out, hz(48 + s), st, beat * 0.6, 0.04)); for (let q = 1; q < per; q++) { const up = c.b === 3 || q % 2; (up ? [r[1], r[2]] : [r[2] - 12]).forEach((s) => pianoNote(mu.out, hz(48 + s), st + q * beat, beat * 0.6, 0.045)); } });
      bt += c.b * beat;
    });
    c.nt.forEach(([n, d]) => {
      const len = +d * beat, i = k;
      if (n !== '-') { k++; if (AC) pianoNote(mu.out, freq(n), t0 + at, len, 0.22);
        later(at, () => { frame(el, i % 3); if (CU) { cuFrame(i % 3); flashKey(n); } if (i % 3 === 0) fx('🎵', x + (Math.random() * 120 - 60), WALL - 300, G.f, 1); }); }
      at += len;
    });
    later(at + 0.3, () => frame(el, 0));
    later(at + 1.8, () => { if (!CU) startMusic(el, x); else { stopMusic(); cuBar.querySelectorAll('.cbtn').forEach((b) => b.classList.remove('sel')); bFree.classList.add('sel'); cuMsg.textContent = PL ? 'Graj, co chcesz!' : 'Spiel, was du willst!'; } });
  }
  { const sm0 = startMusic; startMusic = function (el, x) { if (el.dataset.inst !== 'piano') return sm0(el, x); playCarol(CU && pick ? pick : CAROLS[turn++ % CAROLS.length], el, x); }; }

  /* ---------- Titel sprechen, danach geht es los ---------- */
  let tok = 0;
  function sayThen(c, fn) {
    const my = ++tok, cu0 = CU, go = () => { if (my === tok && CU === cu0 && CU) fn(); }, d = VOX[c.id + (PL ? '_pl' : '_de')] || VOX[c.id];
    if (!d) return go();
    try {
      if (typeof voEl !== 'undefined' && voEl) voEl.pause();
      const a = new Audio('data:audio/mpeg;base64,' + d); voEl = a; let done = false; const end = () => { if (!done) { done = true; setTimeout(go, 200); } };
      a.onended = end; a.onerror = end; setTimeout(end, 4500); a.play().catch(end);
    } catch (_) { go(); }
  }

  /* ---------- Das Liederheft ---------- */
  const old = [...cuBar.querySelectorAll('.cbtn')].slice(3); old.forEach((b) => { b.style.display = 'none'; });   // die vier Lieder vom ganzen Jahr stehen im Heft unten
  const book = $('div', '', cu); book.id = 'cbook'; book.dataset.novo = '1';
  book.innerHTML = `<div class="cb-head"><i>🎄</i><b>${T.book}</b><i>🎄</i></div><div class="cb-x">✕</div><div class="cb-grid"></div><div class="cb-old"><span>${T.other}</span></div>`;
  const grid = book.querySelector('.cb-grid'), foot = book.querySelector('.cb-old');
  const tap = (el, fn) => el.addEventListener('pointerdown', (e) => { e.stopPropagation(); fn(); });
  const bBook = btn('🎄', PL ? 'Kolędy' : 'Lieder', () => { tok++; setMode(null); book.classList.add('on'); bBook.classList.remove('new'); }); bBook.classList.add('new');
  const shut = () => book.classList.remove('on'), selBar = (b) => { cuBar.querySelectorAll('.cbtn').forEach((q) => q.classList.remove('sel')); b.classList.add('sel'); };
  tap(book.querySelector('.cb-x'), () => { shut(); selBar(bFree); });
  book.addEventListener('pointerdown', (e) => e.stopPropagation());
  CAROLS.forEach((c) => {
    const d = $('div', 'cb-card', grid); d.innerHTML = `<div class="cb-ic">${c.ic}</div><div class="cb-t${name(c).length > 23 ? ' lg' : ''}">${name(c)}${!PL && c.sub ? `<small>${c.sub}</small>` : ''}</div><div class="cb-b"><div class="cb-hear">👂 ${T.hear}</div><div class="cb-play">🎹 ${T.play}</div></div>`;
    const learn = () => { pick = c; shut(); setMode(null); cuMsg.textContent = '♪ ' + name(c); selBar(bBook); sayThen(c, () => { setMode({ seq: c.seq }); }); };
    tap(d.querySelector('.cb-hear'), () => { pick = c; shut(); setMode(null); cuMsg.textContent = '♪ ' + name(c); selBar(cuBar.querySelectorAll('.cbtn')[2]); sayThen(c, () => startMusic(CU.el, CU.x)); });
    tap(d.querySelector('.cb-play'), learn); tap(d, learn);
  });
  LEARN.forEach((L) => { const e = $('div', 'cb-chip', foot); e.textContent = L.ic; tap(e, () => { tok++; shut(); selBar(bBook); setMode(L); }); });
  /* eine Taste, "Frei" oder "Zurück" beendet das Warten auf den Titel; das Heft geht beim Verlassen zu */
  { const p0 = press; press = function (n) { if (CU && !CU.learn) tok++; return p0(n); }; }
  { const o0 = openPiano; openPiano = function (el, x) { pick = null; shut(); return o0(el, x); }; }
  { const c0 = closePiano; closePiano = function () { tok++; shut(); return c0(); }; }
  const kids = cuBar.querySelectorAll('.cbtn'); kids[1].addEventListener('pointerdown', () => { tok++; }); tap(kids[0], () => { tok++; shut(); });

  const css = document.createElement('style'); css.textContent = `
.cbtn.new{animation:cbnew 1.2s ease-in-out infinite alternate}@keyframes cbnew{from{box-shadow:0 0 0 0 rgba(255,216,74,.9)}to{box-shadow:0 0 18px 7px rgba(255,216,74,.95)}}
#cbook{position:absolute;left:100px;top:12px;width:908px;height:744px;z-index:20;box-sizing:border-box;padding:0 26px;border-radius:26px;border:5px solid #d9a93a;background:linear-gradient(#fffaf0,#fdeedd);box-shadow:0 14px 40px rgba(70,10,40,.5),inset 0 0 0 4px #fff,inset 0 0 0 6px #b3243f;opacity:0;pointer-events:none;transform:scale(.96);transition:opacity .25s,transform .25s}
#cbook.on{opacity:1;pointer-events:auto;transform:none}
.cb-head{height:82px;display:flex;align-items:center;justify-content:center;gap:18px;font-size:38px;color:#a81f3a}.cb-head i{font-style:normal;font-size:36px}
.cb-x{position:absolute;right:20px;top:18px;width:50px;height:50px;border-radius:50%;background:#b3243f;color:#fff;font-size:24px;font-weight:700;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 8px rgba(90,10,40,.35)}
.cb-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.cb-card{height:176px;box-sizing:border-box;border-radius:20px;background:#fff;border:3px solid #f0cfa0;box-shadow:0 4px 10px rgba(120,40,40,.16);position:relative;padding:12px 12px 0 84px}
.cb-ic{position:absolute;left:12px;top:14px;width:62px;height:62px;border-radius:50%;background:linear-gradient(#e6f4e6,#bfe0c2);display:flex;align-items:center;justify-content:center;font-size:36px}
.cb-t{height:84px;display:flex;flex-direction:column;justify-content:center;font-size:21px;line-height:1.15;font-weight:700;color:#5b2136}.cb-t small{display:block;margin-top:4px;font-size:15px;font-weight:600;color:#9a6a78}
.cb-t.lg{font-size:18px;line-height:1.1}.cb-t.lg small{margin-top:2px;font-size:14px}
.cb-b{position:absolute;left:10px;right:10px;bottom:12px;display:flex;gap:8px}.cb-b div{flex:1;height:52px;border-radius:15px;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:700;color:#fff;white-space:nowrap}
.cb-hear{background:linear-gradient(#4fa86a,#2f8049)}.cb-play{background:linear-gradient(#d8405c,#b3243f)}
.cb-old{height:84px;display:flex;align-items:center;justify-content:center;gap:16px;font-size:19px;font-weight:700;color:#8a5566}.cb-chip{width:58px;height:58px;border-radius:50%;background:#fff;border:3px solid #f0cfa0;display:flex;align-items:center;justify-content:center;font-size:30px;box-shadow:0 3px 7px rgba(120,40,40,.16)}
`; document.head.appendChild(css);
})();
