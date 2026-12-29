'use strict';
/* Abzeichen-Tafel im Garten (Daniel 19.12.2026: spannend, lehrreich, hochwertig; die Garten-Ecken brauchen Ziele, die sie zusammenhalten).
   12 Abzeichen, eines pro Ecke oder Lernspiel, das letzte (Krone) für alle zusammen.
   Zählen: K.star wird hier umhüllt (jeder Aufruf zählt, auch wenn der Tages-Stern schon vergeben ist),
   Lernspiele ohne Stern melden sich mit K.note('schlüssel') (extra65 Trampolin, extra69 Körperteile, extra70 Vogel-Quiz).
   Stand: K.S.cnt (Zähler), K.S.odz (verdient: id -> Tag), K.S.odzN (neu, noch nicht an der Tafel angeschaut).
   Ein neues Abzeichen: weicher Klang, Satz, 2 Sterne (Krone 5). Vergeben wird nur, wenn keine Nahansicht offen ist.
   Bilder: gk_tablica(_w), gk_bg_odznaki, gk_od_* (process_odznaki.py). Sätze in T und BD. */
Object.assign(MAN, /*MAN71*/{"gk_tablica":{"w":415,"h":640,"box":[0,0,415,640]},"gk_tablica_w":{"w":415,"h":640,"box":[0,0,415,640]},"gk_od_kaczki":{"w":285,"h":320,"box":[0,0,285,320]},"gk_od_kaczatka":{"w":284,"h":320,"box":[0,0,284,320]},"gk_od_tramp":{"w":284,"h":320,"box":[0,0,284,320]},"gk_od_kroliki":{"w":285,"h":320,"box":[0,0,285,320]},"gk_od_szklarnia":{"w":282,"h":320,"box":[0,0,282,320]},"gk_od_kucyk":{"w":282,"h":320,"box":[0,0,282,320]},"gk_od_czesci":{"w":282,"h":320,"box":[0,0,282,320]},"gk_od_parkur":{"w":282,"h":320,"box":[0,0,282,320]},"gk_od_karmnik":{"w":273,"h":320,"box":[0,0,273,320]},"gk_od_album":{"w":278,"h":320,"box":[0,0,278,320]},"gk_od_quiz":{"w":281,"h":320,"box":[0,0,281,320]},"gk_od_krolowa":{"w":276,"h":320,"box":[0,0,276,320]}}/*MAN71END*/);
(function () {
  const K = window.__gk; if (!K || !MAN.gk_tablica || !MAN.gk_od_kaczki) return;
  const S = K.S, WIN = K.WIN, W_ = WIN ? '_w' : '';
  const C = S.cnt = S.cnt || {}, O = S.odz = S.odz || {};
  const T = {
    hello: 'Das ist deine Abzeichen-Tafel. Tippe ein Abzeichen an, dann sage ich dir, wie du es bekommst.',
    have: 'Dieses Abzeichen gehört schon dir. Super!',
    fresh: 'Ein neues Abzeichen! Schau es dir an der Abzeichen-Tafel an.',
    all: 'Du hast alle Abzeichen! Du bist die Königin des Gartens.',
  };
  const birds = () => Object.keys((S.pt && S.pt.seen) || {}).length;
  /* Abzeichen: Name unter dem Bild, Satz (wie man es bekommt), Ziel, Stand */
  const BD = [
    { id: 'kaczki', n: 'Enten', say: 'Füttere die Enten drei Mal.', max: 3, cur: () => C.staw || 0 },
    { id: 'kaczatka', n: 'Küken', say: 'Finde die versteckten Küken zehn Mal.', max: 10, cur: () => (S.staw && S.staw.rounds) || 0 },
    { id: 'tramp', n: 'Trampolin', say: 'Spring zwanzig Mal auf dem Trampolin.', max: 1, cur: () => C.tramp || 0 },
    { id: 'kroliki', n: 'Kaninchen', say: 'Füttere die Kaninchen drei Mal.', max: 3, cur: () => (S.kr && S.kr.n) || 0 },
    { id: 'szklarnia', n: 'Gewächshaus', say: 'Ernte sechs Mal im Gewächshaus.', max: 6, cur: () => C.szklarnia || 0 },
    { id: 'kucyk', n: 'Sauberes Pony', say: 'Putze Funkel drei Mal.', max: 3, cur: () => (S.kuc && S.kuc.n) || 0 },
    { id: 'czesci', n: 'Pony-Kennerin', say: 'Zeige alle Körperteile des Ponys.', max: 1, cur: () => C.czesci || 0 },
    { id: 'parkur', n: 'Parcours', say: 'Reite den Parcours drei Mal ohne Fehler.', max: 3, cur: () => C.parkur || 0 },
    { id: 'karmnik', n: 'Futterhaus', say: 'Füttere die Vögel fünf Mal.', max: 5, cur: () => (S.pt && S.pt.fed) || 0 },
    { id: 'album', n: 'Vogel-Album', say: 'Lerne alle acht Vögel kennen.', max: 8, cur: birds },
    { id: 'quiz', n: 'Vogel-Quiz', say: 'Löse das Vogel-Quiz zwei Mal.', max: 2, cur: () => C.quiz || 0 },
    { id: 'krolowa', n: 'Gartenkönigin', say: 'Hol dir alle Abzeichen, dann wirst du die Königin des Gartens.', max: 11, crown: true, cur: () => BD.filter((b) => !b.crown && O[b.id]).length },
  ];
  K.T = K.T || {}; K.T.odznaki = { T, BD };
  K.badges = BD;

  /* ----- zählen ----- */
  const bump = (key) => { C[key] = (C[key] || 0) + 1; K.keep(); };
  { const star0 = K.star; K.star = (key, perDay, text) => { bump(key); return star0(key, perDay, text); }; }
  K.note = bump;

  /* ----- im Garten: die Tafel, darüber ein Funkeln, solange ein neues Abzeichen wartet ----- */
  const TX = /*TX*/7560/*TXEND*/, TH = /*TH*/300/*THEND*/, TY = WALL + 46; K.X.tablica = TX;
  sp(0, 'gk_tablica' + W_, TX, TY, TH, { act: 'gkodznaki' });
  const nw = $('div', 'gk-odzn', floors[0]); nw.textContent = '✨'; nw.dataset.novo = 1; nw.style.left = TX - 26 + 'px'; nw.style.top = TY - TH - 40 + 'px';
  const mark = () => nw.classList.toggle('on', !!(S.odzN && S.odzN.length));
  mark();

  const fanfare = () => { if (sfx('fanfare')) return; [523, 659, 784, 1047].forEach((f, i) => tone(f, i === 3 ? 0.6 : 0.24, 'sine', 0.05, i * 0.16)); };
  const due = () => BD.find((q) => !O[q.id] && q.cur() >= q.max);
  const grant = (b) => {
    O[b.id] = K.today(); (S.odzN = S.odzN || []).push(b.id); K.keep(); mark();
    if (typeof lgStar === 'function') { lgStar(b.crown ? 5 : 2); if (typeof showStars === 'function') showStars(); }
  };
  let last = performance.now() - 3000;
  setInterval(() => {
    if (!K.free() || (typeof XO !== 'undefined' && XO) || performance.now() - last < 7000) return;
    const b = due(); if (!b) return;
    last = performance.now(); grant(b);
    /* mehrere auf einmal fällig (zum Beispiel beim ersten Start mit altem Spielstand): alle zusammen, ein Satz. Die Krone kommt für sich. */
    if (!b.crown) for (let q; (q = due()) && !q.crown;) grant(q);
    const t = b.crown ? T.all : T.fresh;
    /* der Satz oben wird von der Stimme selbst vorgelesen (der Reihe nach, nie mitten in einen anderen Satz); damit das auch beim zweiten Abzeichen kurz danach gilt, gilt er als noch nicht gehört */
    try { delete voSeen[t]; } catch (_) {}
    fanfare(); lgToast(t, 5600);   /* ohne Emoji davor: die deutsche Stimme liest nur genaue Texte */
    if (G.f === 0) fx(b.crown ? '👑' : '🏅', G.x, G.y - 330, 0, 3);
  }, 2000);

  /* ----- Nahansicht: 4 x 3 Abzeichen ----- */
  const V = K.view('gk_odznaki', 'gk_bg_odznaki');
  function start() {
    const me = V.begin();
    const grid = $('div', 'gk-odg', V.st); grid.dataset.novo = 1;
    /* wer direkt nach einer Arbeit zur Tafel geht, bekommt das Abzeichen hier (ohne Satz von oben, es glänzt an der Tafel auf) */
    for (let b; (b = due());) grant(b);
    const fresh = S.odzN || []; if (fresh.length) { S.odzN = []; K.keep(); mark(); }
    BD.forEach((b, i) => {
      const has = !!O[b.id], c = $('div', 'gk-odc' + (has ? ' has' : '') + (b.crown ? ' crown' : ''), grid); c.dataset.novo = 1;
      c.innerHTML = `<img src="img/gk_od_${b.id}.webp" alt="" draggable="false"><small data-novo="1">${b.n}</small><i data-novo="1">${has ? '✓' : Math.min(b.max, b.cur()) + ' / ' + b.max}</i>`;
      c.style.animationDelay = i * 45 + 'ms';
      if (fresh.includes(b.id)) V.later(me, 700 + fresh.indexOf(b.id) * 420, () => { K.wig(c, 'shine', 1500); K.plop(700); V.fx('✨', c.offsetLeft + grid.offsetLeft + c.offsetWidth / 2, c.offsetTop + grid.offsetTop + 30, 3); });
      K.tap(c, () => { K.wig(c, 'hop', 500); if (has) { K.good(); V.tell(T.have); } else { K.plop(520); V.tell(b.say); } });
    });
    if (fresh.length) V.later(me, 600, fanfare);
    V.tell(BD.every((b) => O[b.id]) ? T.all : T.hello);
  }
  ACT.gkodznaki = K.opener(V, start, -170);

  K.css(`
.gk-odzn{position:absolute;width:52px;text-align:center;font-size:44px;z-index:700;pointer-events:none;display:none;animation:gkodzn 1.5s ease-in-out infinite}
.gk-odzn.on{display:block}
@keyframes gkodzn{0%,100%{transform:scale(.8) rotate(-8deg);opacity:.7}50%{transform:scale(1.2) rotate(8deg);opacity:1}}
.gk-odg{position:absolute;left:46px;right:98px;top:102px;bottom:14px;display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(3,1fr);gap:0 8px;z-index:14}
.gk-odc{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;animation:gkodin .35s ease-out 1 both}
@keyframes gkodin{from{transform:scale(.7);opacity:0}}
.gk-odc img{display:block;height:136px;width:auto;pointer-events:none;filter:grayscale(1) brightness(1.08) contrast(.82) opacity(.6)}
.gk-odc.has img{filter:drop-shadow(0 6px 5px rgba(90,30,60,.4))}
.gk-odc small{display:block;margin-top:1px;padding:1px 12px;border-radius:13px;background:rgba(255,248,226,.92);font-size:20px;line-height:24px;font-weight:800;color:#7a1e55;white-space:nowrap}
.gk-odc i{display:block;margin-top:3px;padding:0 11px;border-radius:12px;background:#c79ab3;font-style:normal;font-size:17px;line-height:22px;font-weight:800;color:#fff}
.gk-odc.has i{background:#49b34a}
.gk-odc.hop img{animation:gkodhop .5s ease-out 1}
@keyframes gkodhop{30%{transform:translateY(-16px) rotate(-6deg)}60%{transform:translateY(0) rotate(5deg)}}
.gk-odc.shine img{animation:gkodshine 1.5s ease-out 1}
@keyframes gkodshine{0%{transform:scale(.5) rotate(-25deg);filter:brightness(2.2) drop-shadow(0 0 22px #ffe58a)}45%{transform:scale(1.25) rotate(6deg);filter:brightness(1.4) drop-shadow(0 0 26px #ffe58a)}100%{transform:scale(1) rotate(0);filter:drop-shadow(0 6px 5px rgba(90,30,60,.4))}}
`);
})();
