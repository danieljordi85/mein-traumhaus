/* Rätsel mit Codes, Teil 1 (nur Abenteuer-Fassung). Daniels Wunsch vom 18.12.2026: viele verschiedene Rätsel wie in echten Escape Rooms für Kinder,
   und Hilfe nur auf Wunsch, damit die Kinder wissen, wo sie suchen müssen.
   1. Die Eule (Knopf unten rechts) hilft in drei Stufen: (1) ein Foto vom Ort, wo man suchen muss, (2) sie sagt einen Satz, (3) die Stelle leuchtet.
      Sie hilft bei allen Rätseln, auch bei den alten Geheimnissen (Wandgang, Keller, Sternenkammer). Ist eine Nahansicht offen, hilft sie dort drin.
      Andere Dateien melden ihre Rätsel mit window.__ez.add({ id, n, order, steps: [...] }) an.
   2. Die Schatztruhe von Ur-Oma Rosa im Spielzimmer: vier Zahlenräder, darüber Herz (rot), Stern (blau), Blatt (grün), Sonne (gelb).
      Herz = Wanduhr im Wohnzimmer (der Zeiger mit dem Herz zeigt auf 7). Stern = unsichtbare Schrift, nur mit der lila Taschenlampe unter dem Bett (4).
      Blatt = vier Puzzleteile im Haus, zusammengelegt zeigen sie die 2. Sonne = beschlagener Spiegel im Bad, frei wischen, Spiegelschrift DREI.
   Stand: TN.ez = { done: {id: 1}, hl: {Schritt: Stufe}, fo: zuletzt benutztes Rätsel, seen: {}, uvl, uv, pz: Bitmaske der Teile, pzl: gelegte Teile, sp }. Bilder: ez_*. */
if (typeof MAN !== 'undefined') Object.assign(MAN, { ez_truhe: { w: 591, h: 520, box: [0, 0, 591, 520] }, ez_truhe_auf: { w: 485, h: 520, box: [0, 0, 485, 520] } });
(function () {
  const GHX = window.__gh;
  if (typeof TN === 'undefined' || !GHX || !GHX.kit || !MAN.ez_truhe) return;
  const K = GHX.kit, { GV, tap, zone, creak, clack, rattle, keep, pop } = K, GH = GHX.GH;
  if (!TN.ez || typeof TN.ez !== 'object') TN.ez = {};
  const EZ = TN.ez; EZ.done = EZ.done || {}; EZ.hl = EZ.hl || {}; EZ.seen = EZ.seen || {};
  const view = () => typeof XO !== 'undefined' && XO ? XO : null;
  const free = () => GHX.free();
  const wig = (el, c) => { el.classList.remove(c); void el.offsetWidth; el.classList.add(c); };
  const say = (t) => { if (typeof voPlay === 'function') voPlay(t); };
  const toast = (t, ms) => { lgToast(t, ms || 3600); say(t); };
  const chime = (w) => [0, 0.11, 0.22].forEach((d, i) => tone([784, 988, 1319][i], 0.3, 'sine', 0.07, (w || 0) + d));
  const fanfare = () => { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.35, 'triangle', 0.09, i * 0.13)); tone(1568, 0.7, 'sine', 0.08, 0.6); };

  /* ===================== Zeichen (per Code gemalt) ===================== */
  const SYM = {
    herz: ['#e5354a', '<path d="M30 52C12 39 5 29 5 19 5 11 11 6 18 6c5 0 9 3 12 7 3-4 7-7 12-7 7 0 13 5 13 13 0 10-7 20-25 33z"/>'],
    stern: ['#2f7de1', '<path d="M30 4l7.6 15.6 17.2 2.5-12.4 12.1 2.9 17.1L30 43.2 14.7 51.3l2.9-17.1L5.2 22.1l17.2-2.5z"/>'],
    blatt: ['#2fa84f', '<path d="M8 50C6 26 20 8 52 6c2 30-14 46-44 44z"/><path d="M10 48C22 36 32 26 44 14" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>'],
    sonne: ['#f2b51c', '<circle cx="30" cy="30" r="12"/><g stroke="#f2b51c" stroke-width="5" stroke-linecap="round"><path d="M30 4v8M30 48v8M4 30h8M48 30h8M11.6 11.6l5.6 5.6M42.8 42.8l5.6 5.6M11.6 48.4l5.6-5.6M42.8 17.2l5.6-5.6"/></g>'] };
  const sym = (k, cls) => `<svg class="ez-sym ${cls || ''}" viewBox="0 0 60 60" fill="${SYM[k][0]}">${SYM[k][1]}</svg>`;
  const ORDER = ['herz', 'stern', 'blatt', 'sonne'], CODE = [7, 4, 2, 3];
  function sticker(f, k, x, y, s, z) { const d = $('div', 'ez-stick', floors[f]); d.style.cssText = `left:${x - s / 2}px;top:${y - s / 2}px;width:${s}px;height:${s}px;z-index:${z || 700}`; d.innerHTML = sym(k); return d; }

  /* ===================== Anmeldung der Rätsel ===================== */
  const PZ = [];
  const api = window.__ez = {
    EZ, PZ, sym, SYM, sticker, toast, say, chime, fanfare, wig,
    add(p) { p.steps.forEach((s) => { s.p = p; s.av = s.av || (() => true); }); PZ.push(p); PZ.sort((a, b) => a.order - b.order); },
    focus(id) { if (EZ.fo !== id) { EZ.fo = id; keep(); } },
    solve(id) { if (EZ.done[id]) return false; EZ.done[id] = 1; keep(); glowOff(); return true; },
    solved: (id) => !!EZ.done[id],
  };

  /* ===================== Die Eule ===================== */
  const T = {
    look: 'Schau mal! Hier musst du suchen.',
    glow: 'Jetzt leuchtet die Stelle. Geh hin und schau genau!',
    none: 'Im Moment gibt es kein Rätsel. Spiel einfach weiter!',
    more: 'Noch ein Tipp',
  };
  const btn = $('div', '', stage); btn.id = 'ez-owlbtn'; btn.innerHTML = '<img src="img/gh_eule_wach.webp" alt="" draggable="false">';
  const card = $('div', '', stage); card.id = 'ez-card';
  card.innerHTML = '<img class="ez-cowl" src="img/gh_eule_wach.webp" alt="" draggable="false"><div class="ez-bub"></div><div class="ez-photo"><div class="ez-ph"></div><i class="ez-ring"></i><b class="ez-pl"></b></div>'
    + '<div class="ez-dots"><i></i><i></i><i></i></div><div class="ez-more"><span>🦉</span>' + T.more + '</div><div class="ez-cx">✕</div><div class="ez-cnt"></div>';
  ['pointerdown', 'pointerup'].forEach((ev) => card.addEventListener(ev, (e) => e.stopPropagation()));
  const q = (s) => card.querySelector(s), bub = q('.ez-bub'), photo = q('.ez-photo'), ph = q('.ez-ph'), ring = q('.ez-ring'), more = q('.ez-more'), cnt = q('.ez-cnt'), pl = q('.ez-pl');
  let cur = null, moreT = 0;

  function steps() {                                          // erster offener Schritt jedes Rätsels (Schritte kommen der Reihe nach)
    const out = [];
    PZ.forEach((p) => { if (p.hide && p.hide()) return; const s = p.steps.find((x) => !x.done()); if (s && s.av()) out.push(s); });
    return out;
  }
  function pick() {
    const all = steps(), v = view();
    if (v) { const iv = all.find((s) => s.view === v && s.inView); if (iv) return { s: iv, inv: true }; }
    let best = null, bs = -1e9;
    all.forEach((s) => {
      let sc = -s.p.order;
      if (EZ.fo === s.p.id) sc += 1000;
      if (s.f === G.f) sc += 300;
      if (s.near && s.near()) sc += 200;
      if (sc > bs) { bs = sc; best = s; }
    });
    return best ? { s: best, inv: false } : null;
  }
  const key = (c) => (c.inv ? 'v:' : '') + c.s.id;
  function snap(s) {                                          // ein Foto vom Ort: das Stockwerk geklont, verkleinert, ohne Figuren
    ph.innerHTML = ''; ring.style.display = 'none'; pl.textContent = '';
    if (s.f == null || !floors[s.f]) { photo.style.display = 'none'; return; }
    photo.style.display = '';
    const c = floors[s.f].cloneNode(true);
    c.querySelectorAll('#girl,.ez-glow,.ring').forEach((e) => e.remove()); if (dog.parentNode === floors[s.f]) { const i = [...floors[s.f].children].indexOf(dog); if (c.children[i]) c.children[i].remove(); }
    c.querySelectorAll('[id]').forEach((e) => e.removeAttribute('id')); c.querySelectorAll('[data-act]').forEach((e) => e.removeAttribute('data-act'));
    c.style.top = '0'; c.style.left = '0';
    const r = s.rect, W = 800, PW_ = 380, sc = PW_ / W, cx = r[0] + r[2] / 2, cy = r[1] + r[3] / 2, mx = maxX(s.f), VH = 265 / sc;
    const l = Math.max(0, Math.min(mx - W, cx - W / 2)), t = Math.max(0, Math.min(768 - VH, cy - VH / 2));
    const wrap = $('div', 'ez-phw', ph); wrap.style.transform = `scale(${sc}) translate(${-l}px,${-t}px)`; wrap.appendChild(c);
    ring.style.left = (cx - l) * sc + 'px'; ring.style.top = (cy - t) * sc + 'px'; ring.style.width = ring.style.height = Math.max(46, Math.max(r[2], r[3]) * sc + 26) + 'px';
    pl.textContent = typeof FNAME !== 'undefined' ? (FNAME[s.f] || '') : '';
  }
  let glows = [], glowT = 0;
  function glowOff() { glows.forEach((g) => g.remove()); glows = []; clearTimeout(glowT); }
  function glowOn(s) {
    glowOff();
    (s.glow ? s.glow() : [[s.f, s.rect]]).forEach(([f, r]) => { if (!floors[f]) return; const g = $('div', 'ez-glow', floors[f]); g.style.cssText = `left:${r[0] - 18}px;top:${r[1] - 18}px;width:${r[2] + 36}px;height:${r[3] + 36}px`; glows.push(g); });
    glowT = setTimeout(glowOff, 150000);
  }
  setInterval(() => { if (glows.length && cur && cur.s.done()) glowOff(); }, 800);
  function count() { const c = PZ.filter((p) => p.n), d = c.filter((p) => EZ.done[p.id]).length; return [d, c.length]; }
  function show(lv) {
    const c = cur, s = c.s, k = key(c); EZ.hl[k] = Math.max(EZ.hl[k] || 0, lv); keep();
    card.querySelectorAll('.ez-dots i').forEach((d, i) => d.classList.toggle('on', i < lv));
    let txt;
    if (c.inv) { photo.style.display = 'none'; txt = s.inView[Math.min(lv, s.inView.length) - 1]; if (typeof txt === 'function') txt = txt(); if (lv >= 3 && s.inGlow) s.inGlow(); }
    else {
      snap(s); ring.style.display = lv >= 3 ? '' : 'none';
      txt = lv === 1 ? T.look : lv === 2 ? s.say : T.glow;
      if (lv >= 3) glowOn(s);
    }
    bub.textContent = txt; say(txt); wig(bub, 'ez-in');
    clearTimeout(moreT); more.classList.remove('on');
    const max = c.inv ? s.inView.length : 3;
    if (lv < max) moreT = setTimeout(() => more.classList.add('on'), 2600);
    card.dataset.lv = lv;
  }
  function openCard() {
    if (card.classList.contains('on')) return closeCard();
    cur = pick(); const [d, n] = count(); cnt.textContent = n ? '🧩 ' + d + ' / ' + n : '';
    card.classList.add('on'); btn.classList.add('on'); tone(392, 0.22, 'sine', 0.07); tone(523, 0.3, 'sine', 0.07, 0.18);
    if (!cur) { photo.style.display = 'none'; bub.textContent = T.none; say(T.none); more.classList.remove('on'); card.querySelectorAll('.ez-dots i').forEach((x) => x.classList.remove('on')); return; }
    show(Math.max(1, EZ.hl[key(cur)] || 1));
  }
  function closeCard() { card.classList.remove('on'); btn.classList.remove('on'); clearTimeout(moreT); }
  btn.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (G.busy && !view()) return; wig(btn, 'ez-hop'); openCard(); });
  btn.addEventListener('pointerup', (e) => e.stopPropagation());
  tap(more, () => { if (!cur || !more.classList.contains('on')) return; show(Math.min(3, (+card.dataset.lv || 1) + 1)); });
  tap(q('.ez-cx'), closeCard);
  tap(photo, () => { if (cur && !cur.inv) say(bub.textContent); });
  tap(bub, () => say(bub.textContent));
  // im Haus (und in den Geheimräumen) sichtbar, nicht auf der Strasse und bei Ausflügen
  const HOME = (f) => f <= 3 || f === 8 || (f >= 25 && f <= 31);
  setInterval(() => {
    const on = HOME(G.f) && !(typeof CU !== 'undefined' && CU) && !(typeof CK !== 'undefined' && CK) && !(typeof LN !== 'undefined' && LN);
    btn.classList.toggle('show', on); if (!on && card.classList.contains('on')) closeCard();
    if (card.classList.contains('on') && cur && cur.s.done()) { cur = pick(); if (cur) show(Math.max(1, EZ.hl[key(cur)] || 1)); else closeCard(); }
  }, 500);
  // ein neues Rätsel ist dazugekommen und noch nie angeschaut: die Eule zwinkert ab und zu
  setInterval(() => { if (btn.classList.contains('show') && !card.classList.contains('on') && !G.busy && Math.random() < 0.25) wig(btn, 'ez-blink'); }, 9000);

  /* ===================== Hilfe für die alten Geheimnisse (Wandgang, Keller, Sternenkammer) ===================== */
  const SHELF = (SPR.bookshelf || []).find((e) => e.parentNode === floors[0]);
  const hasChart = () => !!(TN.pl && TN.pl.chart);
  api.add({ id: 'ghA', order: 50, n: 0, steps: [
    { id: 'gh_book', f: 0, rect: SHELF ? [SHELF.base.l, SHELF.base.t, parseFloat(SHELF.style.width), SHELF.base.h] : [180, 240, 300, 370], done: () => !!GH.book,
      say: 'Im Bücherregal im Wohnzimmer steht ein rotes Buch ohne Namen. Zieh einmal daran.' },
    { id: 'gh_lamp', f: 25, rect: [540, 290, 80, 140], done: () => !!GH.lamp, say: 'Hinter dem Regal ist es dunkel. Tippe die Laterne an der Wand an.' },
    { id: 'gh_tin', f: 27, rect: [800, 350, 80, 70], done: () => !!GH.sheet, say: 'Ganz oben im Gang steht eine kleine Blechdose. Schau hinein und nimm das Blatt.' },
    { id: 'gh_st', f: 2, rect: [3720, 330, 360, 300], done: () => !!GH.st, say: 'Spiel die farbigen Noten vom Blatt auf dem Klavier. Immer in der gleichen Reihenfolge.' },
  ] });
  api.add({ id: 'ghB', order: 51, n: 0, hide: () => !GH.lamp, steps: [
    { id: 'gh_gate', f: 28, rect: [768, 214, 244, 392], done: () => !!GH.gate, view: 'g_schloss',
      say: 'Unten im Gang ist ein Gitter mit drei Zahlenrädern. Über jedem Rad ist ein Bild. Zähle diese Dinge oben im Gang.',
      glow: () => [[26, [538, 530, 88, 100]], [27, [910, 330, 100, 100]], [27, [800, 350, 80, 70]], [28, [768, 214, 244, 392]]],
      inView: ['Über jedem Rad ist ein Bild: Maus, Eule, Murmel. Wie viele davon gibt es oben im Gang?',
        'Die Mäuse wohnen im ersten Stock beim Mauseloch. Die Eule sitzt ganz oben. Die Murmeln liegen in der Blechdose.',
        'Es sind drei Mäuse, eine Eule und fünf Murmeln.'] },
    { id: 'gh_light', f: 29, rect: [62, 224, 68, 76], done: () => !!GH.light, say: 'Im Keller ist es dunkel. Dreh die Kurbel an der Wand mit dem Finger zweimal ganz herum.' },
    { id: 'gh_fass', f: 29, rect: [1900, 380, 360, 280], done: () => !!GH.fass, say: 'Klopf an die Fässer. Eines klingt hohl. Zieh dort am Zapfhahn.' },
  ] });
  api.add({ id: 'ghC', order: 52, n: 0, hide: () => !hasChart() || !GH.st, steps: [
    { id: 'gh_star', f: 8, rect: [1880, 200, 200, 400], done: () => !!GH.star,
      say: 'Auf dem Dachboden hängt deine Sternkarte. Schau durch das Fernrohr, such den Grossen Wagen und fahr ihn mit dem Finger nach.' },
  ] });
  // Wer in den Geheimräumen ist, bekommt zuerst die Hilfe dafür
  setInterval(() => { if (G.f >= 25 && G.f <= 30) api.focus(GH.gate || G.f >= 28 ? 'ghB' : 'ghA'); if (G.f === 31) api.focus('ghC'); }, 1500);

  /* ===================== Die Schatztruhe von Ur-Oma Rosa (Spielzimmer) ===================== */
  const TX = 2140, TY = WALL + 40, TH = 185, FT = 2;
  const chest = sp(FT, EZ.done.truhe ? 'ez_truhe_auf' : 'ez_truhe', TX, TY, TH, { act: 'eztruhe', z: 640 }); chest.classList.add('ez-chest');
  const chestSet = () => { const n = EZ.done.truhe ? 'ez_truhe_auf' : 'ez_truhe', w = TH * MAN[n].w / MAN[n].h; chest.im.src = 'img/' + n + '.webp'; chest.style.width = w + 'px'; chest.style.left = TX - w / 2 + 'px'; };
  const CW = parseFloat(chest.style.width);
  const TV = GV('ez_truhe');
  const TT = {
    brief: 'Für meine Schatzsucherin! Jedes Zeichen versteckt eine Zahl hier im Haus. Finde alle vier! Deine Ur-Oma Rosa',
    auf: 'Die Truhe ist offen! Du hast Ur-Oma Rosas Schatz gefunden!',
  };
  let dial = EZ.dial || [0, 0, 0, 0];
  function chestStart() {
    const me = TV.reset(), st = TV.st; let done = !!EZ.done.truhe, chk = 0;
    EZ.seen.truhe = 1; keep(); api.focus('truhe');
    const img = $('img', 'ez-tbig', st); img.src = 'img/' + (done ? 'ez_truhe_auf' : 'ez_truhe') + '.webp'; img.draggable = false;
    const letter = $('div', 'ez-letter', st); letter.innerHTML = '<div>Für meine Schatzsucherin!</div><div>Jedes Zeichen versteckt eine Zahl hier im Haus. Finde alle vier!</div><div class="r">Deine Ur-Oma Rosa ❤</div>';
    tap(letter, () => { pop(letter); say(TT.brief); });
    const plate = $('div', 'ez-plate', st);
    const els = ORDER.map((k, i) => {
      const c = $('div', 'ez-dbox', plate); c.innerHTML = sym(k) + '<div class="ez-dial"><b>' + dial[i] + '</b></div>';
      const d = c.querySelector('.ez-dial'), b = d.querySelector('b');
      tap(d, () => {
        if (done || !TV.live(me)) return; dial[i] = (dial[i] + 1) % 10; b.textContent = dial[i]; EZ.dial = dial; wig(d, 'tick'); tone(620 + dial[i] * 36, 0.05, 'square', 0.05); tone(210, 0.05, 'triangle', 0.05, 0.03);
        const my = ++chk; TV.later(me, 900, () => {
          if (my !== chk || done || !CODE.every((n, j) => dial[j] === n)) return; done = true; keep();
          plate.classList.add('ok'); [0, 0.11, 0.22].forEach((w) => tone(880, 0.05, 'square', 0.07, w));
          TV.later(me, 600, () => { creak(); img.src = 'img/ez_truhe_auf.webp'; img.classList.add('ez-open'); fanfare(); api.solve('truhe'); chestSet(); sparkle(st); });
          TV.later(me, 1500, () => { toast(TT.auf, 4500); });
        });
      });
      return d;
    });
    if (done) { plate.classList.add('ok'); img.classList.add('ez-open'); CODE.forEach((n, i) => { els[i].querySelector('b').textContent = n; }); }
    if (!done && !EZ.seen.brief) { EZ.seen.brief = 1; keep(); TV.later(me, 700, () => say(TT.brief)); }
  }
  function sparkle(host) { for (let i = 0; i < 26; i++) { const s = $('i', 'ez-spark', host); s.style.cssText = `left:${380 + Math.random() * 260}px;top:${170 + Math.random() * 220}px;animation-delay:${Math.random() * 1.2}s`; setTimeout(() => s.remove(), 3200); } }
  ACT.eztruhe = (x) => walkTo(x - 130, 690, () => { if (!free() || G.f !== FT) return; G.face = 1; TV.open(x, chestStart); });

  /* ----- Hilfe für die Truhe: erst finden, am Schluss die vier Zahlen einstellen ----- */
  const CR = [TX - CW / 2, TY - TH, CW, TH];
  const allFound = () => ['uhr', 'uv', 'pz', 'sp'].every((k) => EZ.done[k]);
  api.add({ id: 'truhe', order: 10, n: 1, steps: [
    { id: 'tr_see', f: FT, rect: CR, done: () => !!EZ.seen.truhe, say: 'Im Spielzimmer steht eine alte Truhe mit einem Schloss. Schau sie dir genau an.' },
    { id: 'tr_wait', f: FT, rect: CR, done: () => allFound(), av: () => false },
    { id: 'tr_code', f: FT, rect: CR, done: () => !!EZ.done.truhe, view: 'g_ez_truhe', say: 'Du hast alle vier Zahlen gefunden. Stell sie an der Truhe ein: Herz, Stern, Blatt und Sonne.',
      inView: ['Jedes Zeichen gehört zu einer Zahl. Das Herz hängt an einer Uhr, der Stern ist unsichtbar, das Blatt ist ein Puzzle und die Sonne ist im Bad.',
        'Herz ist sieben. Stern ist vier.', 'Herz ist sieben, Stern ist vier, Blatt ist zwei und Sonne ist drei.'] },
  ] });

  /* ===================== ❤ Die Wanduhr im Wohnzimmer ===================== */
  const CLK = (SPR.wall_clock || []).find((e) => e.parentNode === floors[0]);
  if (CLK) {
    const r = [CLK.base.l, CLK.base.t, parseFloat(CLK.style.width), CLK.base.h];
    sticker(0, 'herz', r[0] + r[2] - 12, r[1] + 22, 30, 660);
    const z = zone(0, r[0] - 6, r[1] - 6, r[2] + 12, r[3] + 12, 'ezuhr', r[0] + r[2] / 2); z.style.zIndex = 660;
    const UV_ = GV('ez_uhr');
    const uhrStart = () => {
      const me = UV_.reset(), st = UV_.st; api.focus('uhr');
      let s = '<svg class="ez-clock" viewBox="0 0 400 400"><defs><radialGradient id="ezcf"><stop offset="0" stop-color="#fffdf6"/><stop offset="1" stop-color="#f3e6cc"/></radialGradient></defs>'
        + '<circle cx="200" cy="200" r="192" fill="#c9962f"/><circle cx="200" cy="200" r="178" fill="#f7e3a6"/><circle cx="200" cy="200" r="166" fill="url(#ezcf)"/>';
      for (let i = 0; i < 60; i++) { const a = i * Math.PI / 30, r1 = i % 5 ? 156 : 148; s += `<line x1="${200 + Math.sin(a) * r1}" y1="${200 - Math.cos(a) * r1}" x2="${200 + Math.sin(a) * 162}" y2="${200 - Math.cos(a) * 162}" stroke="#8a6a3a" stroke-width="${i % 5 ? 2 : 5}"/>`; }
      for (let i = 1; i <= 12; i++) { const a = i * Math.PI / 6; s += `<text x="${200 + Math.sin(a) * 122}" y="${200 - Math.cos(a) * 122 + 15}" text-anchor="middle" font-size="42" font-weight="800" fill="#6a3d7a" font-family="Georgia,serif">${i}</text>`; }
      const ha = 7 * 30;                                                  // der kleine Zeiger mit dem Herz zeigt auf die 7
      s += `<g class="ez-min"><line x1="200" y1="218" x2="200" y2="62" stroke="#4a3060" stroke-width="7" stroke-linecap="round"/></g>`;
      s += `<g class="ez-hour" transform="rotate(${ha} 200 200)"><line x1="200" y1="214" x2="200" y2="104" stroke="#4a3060" stroke-width="11" stroke-linecap="round"/><g transform="translate(176 66) scale(.8)" fill="#e5354a">${SYM.herz[1]}</g></g>`;
      s += '<circle cx="200" cy="200" r="13" fill="#c9962f"/></svg>';
      const box = $('div', 'ez-clockbox', st); box.innerHTML = s;
      tap(box, () => { pop(box); tone(1800, 0.03, 'square', 0.04); tone(1500, 0.03, 'square', 0.04, 0.35); });
      UV_.later(me, 1600, () => { if (api.solve('uhr')) chime(); });
    };
    ACT.ezuhr = (x) => walkTo(x - 40, 690, () => { if (!free() || G.f !== 0) return; G.face = 1; UV_.open(x, uhrStart); });
    api.add({ id: 'uhr', order: 11, n: 1, hide: () => !EZ.seen.truhe, steps: [
      { id: 'uhr_find', f: 0, rect: r, done: () => !!EZ.done.uhr, say: 'Auf der Truhe ist ein rotes Herz. Im Wohnzimmer klebt auch ein rotes Herz. Es ist an etwas, das tickt.' }] });
  }

  /* ===================== ⭐ Die lila Taschenlampe und die unsichtbare Schrift ===================== */
  const BED = (SPR.bed_canopy || []).find((e) => e.parentNode === floors[1]);
  const LX_ = BED ? BED.base.l + parseFloat(BED.style.width) - 70 : 960, LY_ = WALL + 40;
  const lamp = $('div', 'ez-lamp', floors[1]); lamp.style.cssText = `left:${LX_ - 40}px;top:${LY_ - 26}px;z-index:${WALL + 40}`; lamp.innerHTML = '<img src="img/ez_o_uvlampe.webp" draggable="false">'; lamp.dataset.act = 'ezlamp'; lamp.dataset.x = LX_;
  function lampSvg() { return '<svg viewBox="0 0 90 44"><rect x="4" y="12" width="52" height="20" rx="8" fill="#7a4bd0"/><rect x="10" y="15" width="6" height="14" rx="2" fill="#a988ef"/><path d="M56 8h14l10-4v36l-10-4H56z" fill="#5a2fa8"/><ellipse cx="80" cy="22" rx="5" ry="18" fill="#d8c4ff"/><rect x="24" y="16" width="14" height="12" rx="3" fill="#f2b51c"/></svg>'; }
  const lampSet = () => { lamp.style.display = EZ.uvl ? 'none' : ''; uvBtn.classList.toggle('have', !!EZ.uvl); };
  const uvBtn = $('div', '', stage); uvBtn.id = 'ez-uvbtn'; uvBtn.innerHTML = lampSvg();
  const dark = $('div', '', stage); dark.id = 'ez-uvdark';
  let UVON = false;
  const uvTag = $('div', '', stage); uvTag.id = 'ez-uvtag'; uvTag.innerHTML = '<img src="img/ez_o_uvlampe.webp" draggable="false"><span>Lila Licht</span>';
  const uvHand = $('img', '', stage); uvHand.id = 'ez-uvhand'; uvHand.src = 'img/ez_o_uvlampe.webp'; uvHand.draggable = false;
  const UVT = { find: 'Eine Taschenlampe mit lila Licht! Damit siehst du geheime Zeichen. Tippe unten auf die Lampe.' , on: 'Das lila Licht ist an! Geh langsam herum und such leuchtende Geheimzeichen.' };
  ACT.ezlamp = (x) => walkTo(x - 60, 700, () => {
    if (!free() || G.f !== 1 || EZ.uvl) return; G.face = 1; EZ.uvl = 1; keep(); lampSet(); api.focus('uv'); chime(); toast(UVT.find, 5200); wig(uvBtn, 'ez-hop');
  });
  const uvSet = (o) => { UVON = o; dark.classList.toggle('on', o); uvBtn.classList.toggle('on', o); stage.classList.toggle('ez-uv', o); uvTag.classList.toggle('on', o); uvHand.classList.toggle('on', o); if (o) { toast(UVT.on, 4800); tone(1200, 0.12, 'sine', 0.05); tone(1600, 0.2, 'sine', 0.04, 0.08); } else tone(500, 0.08, 'sine', 0.04); };
  uvBtn.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (!EZ.uvl) return; uvSet(!UVON); });
  uvBtn.addEventListener('pointerup', (e) => e.stopPropagation());
  // geheime Zeichen: nur im lila Licht und nur nah bei ihr sichtbar
  const MARKS = [];
  function uvMark(f, x, y, html, onSee, cls) { const m = $('div', 'ez-uvm ' + (cls || ''), floors[f]); m.style.left = x + 'px'; m.style.top = y + 'px'; m.innerHTML = html; MARKS.push({ f, x, y, m, onSee }); return m; }
  api.uvMark = uvMark; api.uvOn = () => UVON;
  const PNT = (SPR.painting || []).find((e) => e.parentNode === floors[1]);
  const SX = PNT ? PNT.base.l + parseFloat(PNT.style.width) + 120 : 3420, SY = PNT ? PNT.base.t + 20 : 170;
  if (PNT) sticker(1, 'stern', PNT.base.l + parseFloat(PNT.style.width) - 10, PNT.base.t + 14, 30, 700);
  uvMark(1, SX - 70, SY, sym('stern', 'uv') + '<b>4</b>', () => { if (api.solve('uv')) chime(); });
  uvMark(0, 690, 300, '<b style="font-size:96px">☺</b>');
  uvMark(0, 3820, 140, '<b style="font-size:40px">Hallo!</b>');
  uvMark(2, 560, 330, '<b style="font-size:46px">♥</b>');
  (function uvLoop() {
    if (UVON) {
      const sr = stage.getBoundingClientRect(), s = sr.width / 1024;
      let gi = uvLoop.gi; if (!gi || !gi.offsetWidth || !girl.contains(gi)) gi = uvLoop.gi = [...girl.querySelectorAll('img')].find((i) => i.offsetWidth > 20) || girl;
      const gr = gi.getBoundingClientRect(), gw = gr.width / s, gh = gr.height / s, fc = G.face < 0 ? -1 : 1;
      const gx = (gr.left + gr.width / 2 - sr.left) / s, gt = (gr.top - sr.top) / s;
      const hx = gx + fc * gw * 0.34, hy = gt + gh * 0.5;
      uvHand.style.left = hx - 30 + 'px'; uvHand.style.top = hy - 20 + 'px'; uvHand.style.transform = `scaleX(${fc}) rotate(-14deg)`;
      const bx = gx + fc * gw * 0.8, by = gt + gh * 0.45, br = Math.max(260, gh * 1.0);
      dark.style.background = `radial-gradient(circle ${br}px at ${bx}px ${by}px, rgba(190,110,255,.10) 0, rgba(130,60,235,.26) 55%, rgba(14,0,40,.9) 100%)`;
      MARKS.forEach((k) => {
        const near = k.f === G.f && Math.abs(k.x - G.x) < 330;
        if (!k.c) { k.c = $('div', 'ez-uvm ez-uvc', stage); k.c.innerHTML = k.m.innerHTML; }
        k.c.classList.toggle('lit', near);
        if (k.f === G.f) { const r = k.m.getBoundingClientRect(); k.c.style.left = (r.left - sr.left) / s + 'px'; k.c.style.top = (r.top - sr.top) / s + 'px'; }
        if (near && k.onSee) { const o = k.onSee; k.onSee = null; setTimeout(o, 900); }
      });
    } else MARKS.forEach((k) => { k.m.classList.remove('lit'); if (k.c) k.c.classList.remove('lit'); });
    requestAnimationFrame(uvLoop);
  })();
  setInterval(() => { if (UVON && !HOME(G.f)) uvSet(false); uvBtn.classList.toggle('show', !!EZ.uvl && HOME(G.f) && !view()); }, 400);
  lampSet();
  api.add({ id: 'uv', order: 12, n: 1, hide: () => !EZ.seen.truhe, steps: [
    { id: 'uv_lamp', f: 1, rect: [LX_ - 50, LY_ - 40, 100, 60], done: () => !!EZ.uvl, say: 'Unter dem Bett im Schlafzimmer liegt etwas Lila. Hol es dir!' },
    { id: 'uv_see', f: 1, rect: [SX - 90, SY - 20, 180, 120], done: () => !!EZ.done.uv,
      say: 'Mach die lila Lampe an und geh langsam herum. Beim Bild mit dem blauen Stern ist etwas Unsichtbares an der Wand.' }] });

  /* ===================== 🍀 Vier Puzzleteile ===================== */
  const PZT = { 1: 'Ein Puzzleteil! Noch drei.', 2: 'Ein Puzzleteil! Noch zwei.', 3: 'Ein Puzzleteil! Noch eins.', 4: 'Alle vier Teile! Jetzt kannst du das Puzzle legen.',
    lay: 'Schieb die Teile mit dem Finger an den richtigen Platz.', ok: 'Das Puzzle ist fertig!' };
  const FRIDGE = (SPR.fridge || [])[0], TED = (SPR.teddy || []).find((e) => e.parentNode === floors[1]), UNI = (SPR.unicorn || [])[0];
  const PIECES = [
    [0, 1105, WALL + 26, 700],
    [0, FRIDGE ? FRIDGE.base.l + 40 : 3580, FRIDGE ? FRIDGE.base.t + 6 : 210, 700],
    [1, TED ? TED.base.l + parseFloat(TED.style.width) + 8 : 1910, WALL + 30, 640],
    [2, UNI ? UNI.base.l + parseFloat(UNI.style.width) - 60 : 1620, WALL + 46, 660]];
  const nPz = () => [0, 1, 2, 3].filter((i) => (EZ.pz || 0) & (1 << i)).length;
  const scrap = (i) => `<svg viewBox="0 0 64 56"><image href="img/ez_o_fetzen.webp" x="0" y="0" width="64" height="56" preserveAspectRatio="none"/><g transform="translate(18 12) scale(.5)" fill="#2fa84f">${SYM.blatt[1]}</g></svg>`;
  const pEls = PIECES.map(([f, x, y, z], i) => {
    const e = $('div', 'ez-scrap', floors[f]); e.style.cssText = `left:${x - 26}px;top:${y - 44}px;z-index:${z}`; e.innerHTML = scrap(i); e.dataset.act = 'ezscrap'; e.dataset.x = x; e.dataset.i = i;
    e.style.transform = `rotate(${[-14, 9, -6, 16][i]}deg)`; return e; });
  const pzSet = () => pEls.forEach((e, i) => { e.style.display = (EZ.pz || 0) & (1 << i) ? 'none' : ''; });
  pzSet();
  ACT.ezscrap = (x, el) => walkTo(x - 70, 700, () => {
    if (!free() || !el) return; const i = +el.dataset.i; if ((EZ.pz || 0) & (1 << i)) return;
    EZ.pz = (EZ.pz || 0) | (1 << i); keep(); api.focus('pz'); el.classList.add('take'); tone(988, 0.1, 'sine', 0.06); tone(1319, 0.2, 'sine', 0.06, 0.1);
    setTimeout(pzSet, 600); const n = nPz(); toast(PZT[n], 3600);
    if (n === 4) setTimeout(() => { if (free()) PV_.open(G.x, pzStart); }, 2600);
  });
  // das Bild auf dem Puzzle: ein grosses Blatt mit der Zahl 2 und einem Marienkäfer
  const PIC = '<svg viewBox="0 0 440 440"><rect width="440" height="440" fill="#fdf3dc"/><circle cx="220" cy="220" r="200" fill="#e9f7df"/>'
    + '<g transform="translate(40 40) scale(6)" fill="#2fa84f">' + SYM.blatt[1] + '</g>'
    + '<text x="232" y="300" text-anchor="middle" font-size="220" font-weight="900" fill="#fff" stroke="#1d6e33" stroke-width="10" paint-order="stroke" font-family="Arial Rounded MT Bold,Arial,sans-serif">2</text>'
    + '<g transform="translate(330 330)"><ellipse rx="34" ry="30" fill="#e5354a"/><path d="M0-30V30" stroke="#222" stroke-width="3"/><circle cx="-14" cy="-6" r="6" fill="#222"/><circle cx="14" cy="8" r="6" fill="#222"/><circle cx="-12" cy="14" r="5" fill="#222"/><circle cx="0" cy="-36" r="12" fill="#222"/></g></svg>';
  const PV_ = GV('ez_pz');
  const SLOT = [[292, 150], [512, 150], [292, 370], [512, 370]];
  function pzStart() {
    const me = PV_.reset(), st = PV_.st; api.focus('pz'); let left = 4;
    const fr = $('div', 'ez-pzframe', st);
    if (!EZ.pzl) EZ.pzl = 0;
    const HOME_ = [[70, 120], [790, 140], [80, 440], [800, 470]];
    SLOT.forEach(([sx, sy], i) => {
      const p = $('div', 'ez-pz', st), placed = EZ.done.pz || (EZ.pzl & (1 << i));
      p.innerHTML = '<div class="in">' + PIC + '</div>'; p.querySelector('.in').style.cssText = `left:${-(i % 2) * 220}px;top:${-Math.floor(i / 2) * 220}px`;
      const put = (x, y) => { p.style.left = x + 'px'; p.style.top = y + 'px'; };
      if (placed) { put(sx, sy); p.classList.add('ok'); left--; return; }
      put(HOME_[i][0], HOME_[i][1]); p.style.transform = `rotate(${[-8, 6, 5, -7][i]}deg)`;
      let d = null;
      p.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (d || !PV_.live(me)) return; d = { id: e.pointerId, x: e.clientX, y: e.clientY, l: parseFloat(p.style.left), t: parseFloat(p.style.top), sc: PV_.sc() }; p.classList.add('drag'); p.style.transform = 'scale(1.05)'; try { p.setPointerCapture(e.pointerId); } catch (_) {} });
      p.addEventListener('pointermove', (e) => { if (!d || e.pointerId !== d.id) return; put(d.l + (e.clientX - d.x) / d.sc, d.t + (e.clientY - d.y) / d.sc); });
      const up = (e) => {
        if (!d || e.pointerId !== d.id) return; d = null; p.classList.remove('drag'); try { p.releasePointerCapture(e.pointerId); } catch (_) {}
        const x = parseFloat(p.style.left), y = parseFloat(p.style.top);
        if (Math.hypot(x - sx, y - sy) < 90) {
          put(sx, sy); p.style.transform = ''; p.classList.add('ok'); EZ.pzl |= 1 << i; keep(); tone(660, 0.08, 'sine', 0.06); tone(880, 0.12, 'sine', 0.06, 0.07);
          if (--left === 0) { fr.classList.add('ok'); PV_.later(me, 400, () => { if (api.solve('pz')) { fanfare(); toast(PZT.ok, 3000); } }); }
        } else { const near = SLOT.findIndex(([a, b]) => Math.hypot(x - a, y - b) < 90); if (near >= 0) { rattle(); wig(p, 'no'); } p.style.transform = `rotate(${[-8, 6, 5, -7][i]}deg)`; }
      };
      p.addEventListener('pointerup', up); p.addEventListener('pointercancel', up);
    });
    if (!left) fr.classList.add('ok');
    if (left === 4) PV_.later(me, 600, () => say(PZT.lay));
  }
  // ist das Puzzle noch nicht gelegt, öffnet ein Tipp auf die Truhe zuerst das Puzzle (es liegt dann auf dem Deckel)
  { const t0 = ACT.eztruhe; ACT.eztruhe = (x, el) => { if (nPz() === 4 && !EZ.done.pz) return walkTo(x - 130, 690, () => { if (free() && G.f === FT) PV_.open(x, pzStart); }); return t0(x, el); }; }
  api.add({ id: 'pz', order: 13, n: 1, hide: () => !EZ.seen.truhe, steps: [
    { id: 'pz_find', done: () => nPz() === 4,
      get f() { const i = [0, 1, 2, 3].find((k) => !((EZ.pz || 0) & (1 << k))); return PIECES[i == null ? 0 : i][0]; },
      get rect() { const i = [0, 1, 2, 3].find((k) => !((EZ.pz || 0) & (1 << k))); const p = PIECES[i == null ? 0 : i]; return [p[1] - 30, p[2] - 50, 60, 56]; },
      near: () => PIECES.some((p, i) => !((EZ.pz || 0) & (1 << i)) && p[0] === G.f),
      glow: () => PIECES.filter((p, i) => !((EZ.pz || 0) & (1 << i))).map((p) => [p[0], [p[1] - 30, p[2] - 50, 60, 56]]),
      get say() { return ['Im Haus sind vier kleine Zettel mit einem grünen Blatt versteckt. Schau bei einer Lampe, auf einem Schrank und bei den Spielsachen.', 'Ein Puzzleteil fehlt dir noch. Schau genau hin, es ist ganz klein.'][nPz() === 3 ? 1 : 0]; } },
    { id: 'pz_lay', f: FT, rect: CR, done: () => !!EZ.done.pz, view: 'g_ez_pz', say: 'Du hast alle vier Teile. Tippe auf die Truhe und leg das Puzzle zusammen.',
      inView: ['Schieb jedes Teil in ein Feld. Die Bilder müssen zusammenpassen.', 'Das Teil mit der Ecke vom Blatt oben links gehört nach oben links.'] }] });

  /* ===================== ☀ Der beschlagene Spiegel im Bad ===================== */
  const SINK = (SPR.sink_bath || [])[0];
  if (SINK) {
    const sw = parseFloat(SINK.style.width), r = [SINK.base.l + sw * 0.22, SINK.base.t + 4, sw * 0.56, SINK.base.h * 0.42];
    sticker(1, 'sonne', r[0] + r[2] / 2, r[1] + 8, 30, 700);
    const z = zone(1, r[0], r[1], r[2], r[3], 'ezspiegel', r[0] + r[2] / 2); z.style.zIndex = 700;
    const fog = $('div', 'ez-fogw', floors[1]); fog.style.cssText = `left:${r[0] + r[2] * 0.12}px;top:${r[1] + r[3] * 0.14}px;width:${r[2] * 0.76}px;height:${r[3] * 0.72}px`;
    const fogSet = () => { fog.style.display = EZ.done.sp ? 'none' : ''; }; fogSet();
    const SV = GV('ez_spiegel');
    const SPT = { wipe: 'Der Spiegel ist ganz beschlagen. Wisch ihn mit dem Finger sauber.' };
    function spStart() {
      const me = SV.reset(), st = SV.st; api.focus('sp');
      const fr = $('div', 'ez-mirror', st);
      fr.innerHTML = '<div class="gl"><div class="mw">' + sym('sonne') + '<b>DREI</b><i>3</i></div></div><canvas width="420" height="520"></canvas>';
      const cv = fr.querySelector('canvas'), g = cv.getContext('2d');
      if (!EZ.done.sp) {
        const gr = g.createLinearGradient(0, 0, 420, 520); gr.addColorStop(0, 'rgba(236,244,250,.97)'); gr.addColorStop(1, 'rgba(214,226,236,.97)'); g.fillStyle = gr; g.fillRect(0, 0, 420, 520);
        g.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 160; i++) { g.beginPath(); g.arc(Math.random() * 420, Math.random() * 520, 2 + Math.random() * 6, 0, 7); g.fill(); }
        SV.later(me, 500, () => say(SPT.wipe));
      }
      let d = null, n = 0;
      const pos = (e) => { const b = cv.getBoundingClientRect(); return [(e.clientX - b.left) * 420 / b.width, (e.clientY - b.top) * 520 / b.height]; };
      const rub = (e) => { const [x, y] = pos(e); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(x, y, 38, 0, 7); g.fill(); if (d.l) { g.lineWidth = 76; g.lineCap = 'round'; g.beginPath(); g.moveTo(d.l[0], d.l[1]); g.lineTo(x, y); g.stroke(); } g.globalCompositeOperation = 'source-over'; d.l = [x, y]; if (++n % 6 === 0) check(); if (n % 3 === 0) tone(2400 + Math.random() * 600, 0.03, 'sine', 0.012); };
      const check = () => { if (EZ.done.sp) return; const im = g.getImageData(0, 0, 420, 520).data; let c = 0, t = 0; for (let y = 40; y < 480; y += 20) for (let x = 30; x < 390; x += 20) { t++; if (im[(y * 420 + x) * 4 + 3] < 60) c++; } if (c / t > 0.5) { if (api.solve('sp')) { fogSet(); chime(); } } };
      cv.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (!SV.live(me)) return; d = { id: e.pointerId, l: null }; try { cv.setPointerCapture(e.pointerId); } catch (_) {} rub(e); });
      cv.addEventListener('pointermove', (e) => { if (d && e.pointerId === d.id) rub(e); });
      const up = (e) => { if (d && e.pointerId === d.id) { d = null; check(); } }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    }
    ACT.ezspiegel = (x) => walkTo(x - 30, 690, () => { if (!free() || G.f !== 1) return; G.face = 1; SV.open(x, spStart); });
    api.add({ id: 'sp', order: 14, n: 1, hide: () => !EZ.seen.truhe, steps: [
      { id: 'sp_find', f: 1, rect: r, done: () => !!EZ.done.sp, view: 'g_ez_spiegel', say: 'Die gelbe Sonne klebt an einem Spiegel im Badezimmer. Der Spiegel ist beschlagen.',
        inView: ['Wisch mit dem Finger über den ganzen Spiegel, bis du alles lesen kannst.', 'Das ist Spiegelschrift. Lies das Wort von hinten nach vorne.', 'Da steht drei. Die Sonne ist drei.'] }] });
  }

  /* ===================== Aussehen ===================== */
  const css = `
#ez-owlbtn{position:absolute;right:14px;bottom:14px;z-index:60;width:84px;height:84px;border-radius:50%;background:radial-gradient(circle at 50% 35%,#fff8e6,#f3d28a);box-shadow:0 4px 12px rgba(90,50,10,.45),inset 0 0 0 4px #fff;display:none;cursor:pointer}
#ez-owlbtn.show{display:block}#ez-owlbtn img{position:absolute;left:12px;top:6px;width:60px;height:auto;pointer-events:none}
#ez-owlbtn.on{background:radial-gradient(circle at 50% 35%,#fffbe0,#ffd24a)}
#ez-owlbtn.ez-hop{animation:ezhop .5s ease-out}#ez-owlbtn.ez-blink img{animation:ezblink .9s ease-in-out}
@keyframes ezhop{0%{transform:scale(1)}30%{transform:scale(1.15,.9)}60%{transform:scale(.95,1.08)}100%{transform:scale(1)}}
@keyframes ezblink{0%,100%{transform:rotate(0)}25%{transform:rotate(-12deg)}55%{transform:rotate(10deg)}}
#ez-card{position:absolute;right:14px;bottom:108px;width:600px;min-height:150px;z-index:61;background:#fffaf0;border:5px solid #e9b949;border-radius:28px;box-shadow:0 10px 28px rgba(60,20,40,.35);padding:16px 18px 64px 128px;box-sizing:border-box;display:none}
#ez-card.on{display:block;animation:ezin .35s ease-out}
@keyframes ezin{0%{opacity:0;transform:translateY(20px) scale(.95)}100%{opacity:1;transform:none}}
#ez-card .ez-cowl{position:absolute;left:10px;top:12px;width:104px;height:auto;pointer-events:none}
#ez-card .ez-bub{font-size:25px;line-height:1.22;font-weight:700;color:#5a2a7a;min-height:60px;cursor:pointer}
#ez-card .ez-bub.ez-in{animation:ezin .3s ease-out}
#ez-card .ez-photo{position:relative;margin-top:12px;width:380px;height:265px;border:7px solid #fff;outline:2px solid #d9b77a;box-shadow:0 5px 12px rgba(0,0,0,.25);overflow:hidden;background:#ddd;transform:rotate(-1.5deg);cursor:pointer}
#ez-card .ez-ph{position:absolute;inset:0;overflow:hidden;pointer-events:none}
#ez-card .ez-phw{position:absolute;left:0;top:0;transform-origin:0 0;width:9300px;height:768px}
#ez-card .ez-phw>.floor{position:absolute!important;left:0!important;top:0!important}
#ez-card .ez-ring{position:absolute;transform:translate(-50%,-50%);border:6px solid #ffd24a;border-radius:50%;box-shadow:0 0 14px 4px rgba(255,210,74,.9),inset 0 0 10px rgba(255,210,74,.8);animation:ezpulse 1.1s ease-in-out infinite;pointer-events:none}
#ez-card .ez-pl{position:absolute;left:8px;bottom:6px;background:rgba(255,255,255,.88);border-radius:12px;padding:2px 10px;font-size:16px;color:#7a3a5e;font-weight:700}
#ez-card .ez-dots{position:absolute;left:52px;top:196px;display:flex;flex-direction:column;gap:8px}
#ez-card .ez-dots i{width:16px;height:16px;border-radius:50%;background:#efe0bd;box-shadow:inset 0 0 0 2px #d9b77a}
#ez-card .ez-dots i.on{background:#ffd24a;box-shadow:0 0 8px #ffd24a,inset 0 0 0 2px #c9962f}
#ez-card .ez-more{position:absolute;right:16px;bottom:12px;height:46px;border-radius:23px;padding:0 20px 0 12px;background:linear-gradient(#fff3b8,#ffd24a);box-shadow:0 4px 0 #c9962f;font-size:21px;font-weight:800;color:#7a3a1e;display:flex;align-items:center;gap:8px;cursor:pointer;opacity:0;pointer-events:none;transition:opacity .4s}
#ez-card .ez-more.on{opacity:1;pointer-events:auto}#ez-card .ez-more span{font-size:26px}
#ez-card .ez-cx{position:absolute;right:-14px;top:-14px;width:46px;height:46px;border-radius:50%;background:#fff;border:4px solid #e9b949;font-size:24px;line-height:40px;text-align:center;color:#7a3a5e;font-weight:800;cursor:pointer}
#ez-card .ez-cnt{position:absolute;left:18px;bottom:16px;font-size:19px;font-weight:800;color:#2f7a45}
.ez-glow{position:absolute;z-index:3000;pointer-events:none;border-radius:50%;border:6px solid rgba(255,214,80,.95);box-shadow:0 0 30px 12px rgba(255,214,80,.75),inset 0 0 26px 8px rgba(255,214,80,.6);animation:ezpulse 1.1s ease-in-out infinite}
@keyframes ezpulse{0%,100%{opacity:.55}50%{opacity:1}}
.ez-stick{position:absolute;pointer-events:none;filter:drop-shadow(0 2px 2px rgba(0,0,0,.35));animation:ezshine 3.5s ease-in-out infinite}
.ez-stick svg{width:100%;height:100%;display:block}
@keyframes ezshine{0%,80%,100%{filter:drop-shadow(0 2px 2px rgba(0,0,0,.35))}90%{filter:drop-shadow(0 0 8px #fff) brightness(1.3)}}
.ez-chest{filter:drop-shadow(0 6px 6px rgba(80,30,60,.25))}
.ghv-ez_truhe{background:radial-gradient(ellipse at 50% 40%,#fbe3ef,#d9a6c4 70%,#b47fa2)}
.ez-tbig{position:absolute;left:512px;top:104px;height:440px;width:auto;transform:translateX(-50%);pointer-events:none;transition:transform .5s}
.ez-tbig.ez-open{transform:translateX(-50%) translateY(-24px) scale(1.03)}
.ez-letter{position:absolute;left:18px;top:120px;width:228px;background:#fffaf0;border:4px solid #d9b77a;border-radius:14px;box-shadow:0 5px 12px rgba(0,0,0,.3);padding:12px 14px;color:#5a2a7a;font-weight:700;font-size:19px;line-height:1.3;transform:rotate(-4deg);cursor:pointer;font-family:'Comic Sans MS','Chalkboard SE',cursive}
.ez-letter div+div{margin-top:8px}.ez-letter .r{text-align:right}
.ez-plate{position:absolute;left:222px;top:560px;width:580px;height:178px;border-radius:30px;background:linear-gradient(#f8dc8a,#d6a63c);box-shadow:0 8px 0 #a77a22,0 12px 24px rgba(0,0,0,.35),inset 0 0 0 5px #fff3c4;display:flex;justify-content:space-around;align-items:center;padding:0 18px;box-sizing:border-box}
.ez-plate.ok{box-shadow:0 8px 0 #a77a22,0 0 40px 14px rgba(255,230,120,.9),inset 0 0 0 5px #fff}
.ez-dbox{display:flex;flex-direction:column;align-items:center;gap:6px}
.ez-dbox .ez-sym{width:46px;height:46px;filter:drop-shadow(0 2px 2px rgba(0,0,0,.3))}
.ez-dial{width:98px;height:98px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#fffdf5,#e8dcc0);box-shadow:inset 0 -6px 0 #c9b38a,0 4px 8px rgba(0,0,0,.3);display:flex;align-items:center;justify-content:center;cursor:pointer}
.ez-dial b{font-size:58px;font-weight:900;color:#5a2a7a;font-family:Arial,sans-serif}
.ez-dial.tick{animation:eztick .18s ease-out}@keyframes eztick{50%{transform:rotate(18deg) scale(.95)}}
.ez-plate.ok .ez-dial b{color:#2f7a45}
.ez-spark{position:absolute;width:14px;height:14px;pointer-events:none;background:radial-gradient(circle,#fff 0,#ffe58a 35%,rgba(255,229,138,0) 70%);animation:ezspark 1.6s ease-out both}
@keyframes ezspark{0%{opacity:0;transform:scale(.2)}40%{opacity:1;transform:scale(1.6) translateY(-20px)}100%{opacity:0;transform:scale(.5) translateY(-70px)}}
.ghv-ez_uhr{background:radial-gradient(ellipse at 50% 40%,#fbe3ef,#e7b7cf 70%,#c98fb0)}
.ez-clockbox{position:absolute;left:262px;top:84px;width:500px;height:500px;border-radius:50%;box-shadow:0 14px 30px rgba(80,20,60,.4);cursor:pointer}
.ez-clockbox svg{width:100%;height:100%}
.ez-lamp{position:absolute;width:84px;height:42px;cursor:pointer;filter:drop-shadow(0 3px 3px rgba(0,0,0,.35))}
.ez-lamp svg,#ez-uvbtn svg{width:100%;height:100%;display:block;pointer-events:none}
#ez-uvbtn{position:absolute;right:110px;bottom:22px;z-index:60;width:76px;height:76px;border-radius:50%;background:radial-gradient(circle at 50% 35%,#f4ecff,#c9b1f4);box-shadow:0 4px 12px rgba(60,20,120,.45),inset 0 0 0 4px #fff;display:none;padding:14px 8px;box-sizing:border-box;cursor:pointer}
#ez-uvbtn.show.have{display:block}#ez-uvbtn.on{background:radial-gradient(circle at 50% 35%,#efe4ff,#8a5cf0);box-shadow:0 0 22px 8px rgba(150,90,255,.75),inset 0 0 0 4px #fff}
#ez-uvdark{position:absolute;inset:0;z-index:19;pointer-events:none;opacity:0;transition:opacity .5s}.ez-uvc{z-index:21!important;transition:opacity .4s}.ez-uvc.lit{animation:ezuvpulse 1.6s ease-in-out infinite}@keyframes ezuvpulse{50%{filter:brightness(1.35)}}#ez-uvhand{position:absolute;z-index:22;width:60px;height:auto;pointer-events:none;opacity:0;transition:opacity .3s;filter:drop-shadow(0 0 10px rgba(190,120,255,.95))}#ez-uvhand.on{opacity:1}#ez-uvtag{position:absolute;left:50%;top:14px;transform:translateX(-50%);z-index:60;display:none;align-items:center;gap:8px;padding:6px 18px 6px 10px;border-radius:30px;background:rgba(60,20,120,.85);color:#fff;font:800 20px Arial,sans-serif;box-shadow:0 0 18px rgba(170,100,255,.8);pointer-events:none}#ez-uvtag.on{display:flex}#ez-uvtag img{height:30px}
#ez-uvdark.on{opacity:1}
.ez-uvm{position:absolute;z-index:2900;pointer-events:none;opacity:0;transition:opacity .6s;display:flex;align-items:center;gap:6px;color:#bff7ff;text-shadow:0 0 10px #6ff,0 0 22px #3cf;font-weight:900;font-family:Arial,sans-serif}
.ez-uvm .ez-sym{width:70px;height:70px;filter:drop-shadow(0 0 10px #6ff) drop-shadow(0 0 18px #3cf)}.ez-uvm b{font-size:72px}
.ez-uvm.lit{opacity:1}
.ez-scrap{position:absolute;width:52px;height:46px;cursor:pointer;filter:drop-shadow(0 2px 2px rgba(0,0,0,.35));transition:transform .5s,opacity .5s}
.ez-scrap svg{width:100%;height:100%;display:block;pointer-events:none}
.ez-scrap.take{transform:translateY(-90px) scale(1.6)!important;opacity:0}
.ghv-ez_pz{background:radial-gradient(ellipse at 50% 40%,#fff3e0,#e9c9a0 75%,#c99f6a)}
.ez-pzframe{position:absolute;left:282px;top:140px;width:460px;height:460px;border-radius:18px;background:rgba(255,255,255,.45);box-shadow:inset 0 0 0 5px #fff,0 0 0 6px #c9962f}
.ez-pzframe.ok{box-shadow:inset 0 0 0 5px #fff,0 0 0 6px #c9962f,0 0 40px 14px rgba(255,230,120,.9)}
.ez-pz{position:absolute;width:220px;height:220px;overflow:hidden;border-radius:6px;box-shadow:0 0 0 3px #fff,0 6px 12px rgba(0,0,0,.3);cursor:grab;touch-action:none;transition:transform .25s;z-index:5}
.ez-pz.drag{z-index:20;transition:none;box-shadow:0 0 0 3px #fff,0 14px 24px rgba(0,0,0,.35)}
.ez-pz.ok{box-shadow:none;border-radius:0;cursor:default;z-index:2}
.ez-pz.no{animation:ezno .35s}@keyframes ezno{25%{margin-left:-10px}75%{margin-left:10px}}
.ez-pz .in{position:absolute;width:440px;height:440px;pointer-events:none}.ez-pz svg{width:100%;height:100%;display:block}
.ez-fogw{position:absolute;z-index:690;pointer-events:none;border-radius:40% 40% 10px 10px;background:radial-gradient(ellipse,rgba(245,250,255,.6),rgba(230,240,250,.35));filter:blur(2px)}
.ghv-ez_spiegel{background:linear-gradient(#d9f1f3,#a9dce2)}
.ez-mirror{position:absolute;left:282px;top:84px;width:460px;height:560px;border-radius:230px 230px 24px 24px;background:linear-gradient(135deg,#f8dc8a,#c9962f);box-shadow:0 14px 30px rgba(0,60,80,.35)}
.ez-mirror .gl{position:absolute;left:20px;top:20px;width:420px;height:520px;border-radius:210px 210px 14px 14px;overflow:hidden;background:linear-gradient(160deg,#eef6fb,#b8cad8 60%,#dfe9f0)}
.ez-mirror .mw{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;transform:scaleX(-1)}
.ez-mirror .mw .ez-sym{width:90px;height:90px;transform:scaleX(-1)}
.ez-mirror .mw b{font-size:96px;font-weight:900;color:#2b6fb0;letter-spacing:4px;font-family:Arial,sans-serif}
.ez-mirror .mw i{font-style:normal;font-size:120px;font-weight:900;color:#e5354a;line-height:1;font-family:Arial,sans-serif}
.ez-mirror canvas{position:absolute;left:20px;top:20px;width:420px;height:520px;border-radius:210px 210px 14px 14px;touch-action:none;cursor:pointer}
`;
  const stl = document.createElement('style'); stl.textContent = css; document.head.appendChild(stl);
  window.__ez.T = { T, TT, UVT, PZT };
})();
