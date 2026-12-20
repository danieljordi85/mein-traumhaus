'use strict';
// ---------- Natur-Buch (ganze Stadt, Schritt 3, 9.12.2026) ----------
// Bäume, Blumen, Vögel und Tiere an der Strasse kann man antippen: sie geht hin, und ein grosses Bild zeigt, was es ist. Die Stimme sagt den Namen.
// Montessori in drei Schritten: zuerst benennen ("Das ist eine Linde."), beim nächsten Besuch wiedererkennen ("Welches Blatt gehört zur Linde?").
// Falsch gewählt: das Blatt verblasst still, kein Fehlerton, keine Sterne. Das Ergebnis sieht man: das Blatt wandert zum Baum und ins Natur-Buch.
// Das Natur-Buch ist die zweite Seite im Sticker-Album (kein neuer Knopf). Logik wie draussen: Blumen und der Igel nur im Sommer (der Igel hält
// Winterschlaf), die vier Vögel und das Eichhörnchen bleiben im Winter da; Hase und Fuchs wohnen später im Park.
// Die Sätze stehen wortgleich in voice.js (die Stimme liest vor, sobald ein Element genau diesen Text zeigt).
if (window.ST && MAN.nb_leaf_linde && typeof skv !== 'undefined') (function () {
  const S = window.ST, FL = S.FL, wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const NOFR = [];   /* Fruchtbild fehlt oder ist falsch: dann nur das Blatt zeigen */
  const tr = (k, name, s, q, spr) => ({ k, name, s, q, spr, kind: 't', img: 'nb_leaf_' + k, fr: NOFR.includes(k) ? '' : 'nb_fr_' + k });
  const sm = (k, kind, img, name, s, at) => ({ k, name, s, kind, img, at });   // at = [x, Unterkante, Höhe, auch im Winter, z]
  const ALL = [
    tr('linde', 'Linde', 'Das ist eine Linde. Ihr Blatt sieht aus wie ein Herz.', 'Welches Blatt gehört zur Linde?', 'st_tree1'),
    tr('ahorn', 'Ahorn', 'Das ist ein Ahorn. Seine Samen fliegen wie kleine Propeller.', 'Welches Blatt gehört zum Ahorn?', 'st_tree2'),
    tr('eiche', 'Eiche', 'Das ist eine Eiche. Ihre Frucht ist die Eichel.', 'Welches Blatt gehört zur Eiche?', 'tn_oak'),
    tr('buche', 'Buche', 'Das ist eine Buche. Ihre Frucht ist die Buchecker.', 'Welches Blatt gehört zur Buche?', 'tn_beech'),
    tr('birke', 'Birke', 'Das ist eine Birke. Ihr Stamm ist weiss.', 'Welches Blatt gehört zur Birke?', 'tn_birch'),
    tr('kastanie', 'Kastanie', 'Das ist eine Kastanie. In der stachligen Schale steckt die Kastanie.', 'Welches Blatt gehört zur Kastanie?', 'tn_chestnut'),
    tr('tanne', 'Tanne', 'Das ist eine Tanne. Sie hat Nadeln und Tannzapfen.', 'Was gehört zur Tanne?', 'tn_fir'),
    tr('apfel', 'Apfelbaum', 'Das ist ein Apfelbaum. An ihm wachsen Äpfel.', 'Welches Blatt gehört zum Apfelbaum?', 'tn_apple'),
    sm('loewenzahn', 'f', 'nb_fl_loewenzahn', 'Löwenzahn', 'Das ist ein Löwenzahn.', [1610, 419, 50]),
    sm('gaense', 'f', 'nb_fl_gaense', 'Gänseblümchen', 'Das ist ein Gänseblümchen.', [1765, 419, 40]),
    sm('tulpe', 'f', 'nb_fl_tulpe', 'Tulpe', 'Das ist eine Tulpe.', [10905, 419, 60]),
    sm('sonnenblume', 'f', 'nb_fl_sonnenblume', 'Sonnenblume', 'Das ist eine Sonnenblume.', [3084, 419, 150]),
    sm('klee', 'f', 'nb_fl_klee', 'Klee', 'Das ist Klee. Vier Blätter bringen Glück.', [2365, 419, 44]),
    sm('nessel', 'f', 'nb_fl_nessel', 'Brennnessel', 'Das ist eine Brennnessel. Nicht anfassen, sie brennt.', [12335, 419, 78]),
    sm('amsel', 'b', 'nb_b_amsel', 'Amsel', 'Das ist eine Amsel.', [1002, 258, 50, 1, 412]),
    sm('spatz', 'b', 'nb_b_spatz', 'Spatz', 'Das ist ein Spatz.', [2614, 292, 44, 1, 412]),
    sm('meise', 'b', 'nb_b_meise', 'Meise', 'Das ist eine Meise.', [5574, 258, 44, 1, 412]),
    sm('rotkehlchen', 'b', 'nb_b_rotkehlchen', 'Rotkehlchen', 'Das ist ein Rotkehlchen.', [4095, 268, 44, 1, 412]),
    sm('eichhorn', 'a', 'nb_a_eichhorn', 'Eichhörnchen', 'Das ist ein Eichhörnchen.', [12572, 416, 58, 1, 412]),
    sm('igel', 'a', 'nb_a_igel', 'Igel', 'Das ist ein Igel.', [10990, 420, 40]),
    sm('hase', 'a', 'nb_a_hase', 'Hase', 'Das ist ein Hase.', null),
    sm('fuchs', 'a', 'nb_a_fuchs', 'Fuchs', 'Das ist ein Fuchs.', null),
  ];
  const BY = {}; ALL.forEach((o) => { BY[o.k] = o; });
  const ALIKE = ['buche', 'apfel', 'birke'];                        // diese Blätter sehen sich ähnlich: nie zwei davon in derselben Frage
  let NB = {}; try { NB = JSON.parse(localStorage.getItem('tha_nb') || '{}') || {}; } catch (_) {}
  const keep = () => { try { localStorage.setItem('tha_nb', JSON.stringify(NB)); } catch (_) {} };

  // ----- Das grosse Bild
  const v = xView('nbv', '<div class="nb-say"></div><div class="nb-tree"><img alt=""></div><div class="nb-cards"></div><div class="nb-big"><img alt=""></div><div class="nb-book">🌳</div>');
  const q = (s) => v.querySelector(s), sayEl = q('.nb-say'), cardsEl = q('.nb-cards'), book = q('.nb-book');
  let RID = 0, TAB = 's';
  book.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (!book.classList.contains('on') || XO !== 'nb') return; closeX(); setTimeout(() => { if (XO || G.busy) return; TAB = 'n'; ACT.album(); }, 350); });   // ein Tipp auf den Baum öffnet das Natur-Buch
  const alive = (id) => id === RID && XO === 'nb';
  const pic = (n) => `<img src="img/${n}.webp" alt="">`, card = (n, k) => `<div class="nb-card" data-k="${k || ''}">${pic(n)}</div>`;
  const say = (t) => { sayEl.classList.remove('in'); sayEl.textContent = ''; void sayEl.offsetWidth; sayEl.textContent = t; sayEl.classList.add('in'); };   // Text erst jetzt setzen: so findet ihn die Stimme
  const spoken = async (text) => {                                 // warten, bis die Stimme fertig ist
    await wait(800); const a = typeof voEl !== 'undefined' ? voEl : null;
    if (a && !a.paused && !a.ended) { await Promise.race([new Promise((r) => a.addEventListener('ended', r, { once: true })), wait(9000)]); await wait(300); }
    else await wait(Math.max(1400, 300 + text.length * 60));
  };
  const mid = (el) => { const r = el.getBoundingClientRect(), s = stage.getBoundingClientRect(), k = s.width / 1024; return { x: (r.left + r.width / 2 - s.left) / k, y: (r.top + r.height / 2 - s.top) / k }; };

  function open(it) {
    const id = ++RID; XO = 'nb'; v.className = 'xv ' + (it.kind === 't' ? 'tree' : 'small'); sayEl.textContent = ''; sayEl.classList.remove('in'); cardsEl.innerHTML = ''; book.className = 'nb-book';
    v.querySelectorAll('.nb-fly,.nb-told').forEach((e) => e.remove());
    if (it.kind === 't') { q('.nb-tree img').src = 'img/' + S.nm(it.spr) + '.webp'; (NB[it.k] ? quiz : naming)(it, id); }
    else { q('.nb-big img').src = 'img/' + S.nm(it.img) + '.webp'; small(it, id); }
    requestAnimationFrame(() => { if (alive(id)) v.classList.add('on'); });
  }
  // Schritt 1: benennen. Blatt und Frucht kommen nacheinander ins Bild.
  async function naming(it, id) {
    cardsEl.innerHTML = card(it.img) + (it.fr ? card(it.fr) : '');
    await wait(650); if (!alive(id)) return; say(it.s); cardsEl.children[0].classList.add('in'); const neu = mark(it, 1);
    await wait(1700); if (!alive(id)) return; if (cardsEl.children[1]) cardsEl.children[1].classList.add('in');
    await spoken(it.s); if (neu && alive(id)) collect(it, id, cardsEl.children[0]);
  }
  // Schritt 2: wiedererkennen. Drei Blätter, das richtige wandert zum Baum.
  async function quiz(it, id) {
    const pool = ALL.filter((o) => o.kind === 't' && o !== it && !(ALIKE.includes(o.k) && ALIKE.includes(it.k))).sort(() => Math.random() - 0.5), oth = [];
    for (const o of pool) { if (oth.length < 2 && !(ALIKE.includes(o.k) && oth.some((p) => ALIKE.includes(p.k)))) oth.push(o); }
    cardsEl.innerHTML = [it, ...oth].sort(() => Math.random() - 0.5).map((o) => card(o.img, o.k)).join(''); v.classList.add('quiz');
    let lock = false; const cs = [...cardsEl.children];
    cs.forEach((c) => c.addEventListener('pointerdown', async (e) => {
      e.stopPropagation(); if (lock || !alive(id) || !c.classList.contains('in') || c.classList.contains('off') || c.dataset.no) return;
      if (c.dataset.k !== it.k) { c.dataset.no = '1'; nope(c); return; }                  // falsch: das Blatt verblasst, sie darf weiter wählen
      lock = true; const neu = mark(it, 2); cs.forEach((o) => { if (o !== c) o.classList.add('gone'); });
      const a = mid(c), b = mid(q('.nb-tree img')); c.style.transform = `translate(${Math.round(b.x - a.x + 120)}px,${Math.round(b.y - a.y - 60)}px) scale(.72)`; c.classList.add('hit');
      S.bell(523, 0.03, 0.5); S.bell(659, 0.03, 0.6, 0.14);
      await wait(950); if (!alive(id)) return; say(it.s);
      if (it.fr) { const f = $('div', 'nb-card fr', cardsEl); f.innerHTML = pic(it.fr); void f.offsetWidth; f.classList.add('in'); }
      await spoken(it.s); if (neu && alive(id)) collect(it, id, c);
    }));
    await wait(650); if (!alive(id)) return; say(it.q); cs.forEach((c, i) => setTimeout(() => { if (alive(id)) c.classList.add('in'); }, 300 + i * 180));
  }
  async function small(it, id) { await wait(650); if (!alive(id)) return; say(it.s); const neu = mark(it, 1); await spoken(it.s); if (neu && alive(id)) collect(it, id, q('.nb-big')); }
  // Neu gefunden: gleich merken (auch wenn das Kind früh schliesst), am Schluss fliegt das Bild ins Buch
  const mark = (it, lvl) => { if ((NB[it.k] || 0) >= lvl) return false; NB[it.k] = lvl; keep(); TAB = 'n'; return true; };
  async function collect(it, id, from) {
    book.classList.add('on'); await wait(450); if (!alive(id)) return;
    const a = mid(from), f = $('img', 'nb-fly', v); f.src = 'img/' + S.nm(it.img) + '.webp'; f.style.left = a.x - 60 + 'px'; f.style.top = a.y - 60 + 'px'; void f.offsetWidth;
    const b = mid(book); f.style.left = b.x - 22 + 'px'; f.style.top = b.y - 22 + 'px'; f.style.width = f.style.height = '44px'; f.style.opacity = '.3';
    S.bell(392, 0.03, 0.6); S.bell(523, 0.03, 0.7, 0.2);
    await wait(950); f.remove(); if (!alive(id)) return; book.classList.add('pop');
    if (!NB.told) { NB.told = 1; keep(); const t = $('div', 'nb-told', v); t.textContent = 'Das kommt in dein Natur-Buch.'; setTimeout(() => t.remove(), 4600); }
  }

  // ----- Auf der Strasse: Bäume antippen (Krone und Stamm, nicht das ganze Bild-Rechteck)
  ALL.forEach((it) => {
    if (it.kind !== 't') return;
    (SPR[S.nm(it.spr)] || []).forEach((d) => {
      if (d.parentNode !== FL) return; const x = Math.round(d.base.l + parseFloat(d.style.width) / 2);
      [it.k === 'tanne' ? 'fir' : 'crown', 'trunk'].forEach((cls) => { const e = $('div', 'nb-zone ' + cls, d); e.dataset.act = 'nbtree'; e.dataset.x = x; e.dataset.k = it.k; });
    });
  });
  ACT.nbtree = (x, el) => { const it = BY[el.dataset.k]; S.stGoTo(x - 96, 436, () => { G.face = 1; open(it); }); };
  // Blumen, Vögel, Tiere
  ALL.forEach((it) => {
    if (it.kind === 't' || !it.at || (WINTER && !it.at[3])) return; const [x, y, h] = it.at;
    const d = S.add(it.img, x, y, h, { act: 'nbs', z: it.at[4] || 411, cls: 'nb-sp nb-' + it.kind }); d.dataset.k = it.k; it.el = d;
  });
  ACT.nbs = (x, el) => { const it = BY[el.dataset.k]; S.stGoTo(x - 72, 436, () => { G.face = 1; open(it); }); };

  // ----- Das Natur-Buch: zweite Seite im Sticker-Album
  const title = skv.querySelector('.sk-title'), tabs = $('div', 'nb-tabs', skv), grid = $('div', 'nb-grid', skv), cap = $('div', 'nb-cap', skv);
  tabs.innerHTML = '<b data-t="s">📒</b><b data-t="n">🌳</b>';
  const noStk = typeof STK_ON !== 'undefined' && !STK_ON; if (noStk) { tabs.style.display = 'none'; TAB = 'n'; }   // ohne Sticker: nur das Natur-Buch
  function draw() {
    skv.classList.toggle('nat', TAB === 'n'); [...tabs.children].forEach((b) => b.classList.toggle('on', b.dataset.t === TAB)); cap.textContent = '';
    if (TAB !== 'n') return skDraw();
    title.textContent = 'Mein Natur-Buch: ' + ALL.filter((o) => NB[o.k]).length + ' von ' + ALL.length; grid.innerHTML = '';
    const rows = ALL.some((o) => o.kind === 'i') ? [['t'], ['f'], ['b'], ['a', 'i']] : [['t'], ['f'], ['b', 'a']]; grid.classList.toggle('r4', rows.length > 3);   // mit dem Park kommen Wasservögel und Insekten dazu
    rows.forEach((ks) => {
      const row = $('div', 'nb-row', grid);
      ALL.filter((o) => ks.includes(o.kind)).forEach((o) => {
        const got = NB[o.k] || 0, c = $('div', 'nb-cell' + (got ? ' got' : '') + (got > 1 ? ' gold' : ''), row);
        c.innerHTML = pic(S.nm(o.img)) + (got > 1 && o.fr ? `<img class="fr" src="img/${o.fr}.webp" alt="">` : '') + `<small>${got ? o.name : ''}</small>`;
        if (got) c.addEventListener('pointerdown', (e) => { e.stopPropagation(); cap.textContent = ''; cap.textContent = o.s; c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop'); });
      });
    });
  }
  tabs.addEventListener('pointerdown', (e) => { e.stopPropagation(); const b = e.target.closest('b'); if (!b || b.dataset.t === TAB) return; TAB = b.dataset.t; draw(); S.bell(440, 0.025, 0.3); });
  const album0 = ACT.album; ACT.album = function () { if (noStk) TAB = 'n'; album0.apply(this, arguments); if (XO === 'album') draw(); };

  // ----- Für andere Orte (Park, extra31.js): neue Einträge anmelden und eine Frage mit drei Bild-Karten stellen
  const addItem = (o) => { if (BY[o.k]) return BY[o.k]; ALL.push(o); BY[o.k] = o; return o; };
  async function ask(o) {                                           // o = { pic, q, cards: [{ img, k }], right, s, done }
    const id = ++RID; XO = 'nb'; v.className = 'xv tree quiz'; sayEl.textContent = ''; sayEl.classList.remove('in'); book.className = 'nb-book';
    v.querySelectorAll('.nb-fly,.nb-told').forEach((e) => e.remove()); q('.nb-tree img').src = 'img/' + o.pic + '.webp';
    cardsEl.innerHTML = o.cards.map((c) => card(c.img, c.k)).join(''); let lock = false; const cs = [...cardsEl.children];
    cs.forEach((c) => c.addEventListener('pointerdown', async (e) => {
      e.stopPropagation(); if (lock || !alive(id) || !c.classList.contains('in') || c.classList.contains('off') || c.dataset.no) return;
      if (c.dataset.k !== o.right) { c.dataset.no = '1'; nope(c); return; }                 // falsch: die Karte verblasst, sie darf weiter wählen
      lock = true; cs.forEach((x) => { if (x !== c) x.classList.add('gone'); }); c.classList.add('hit'); S.bell(523, 0.03, 0.5); S.bell(659, 0.03, 0.6, 0.14);
      if (o.done) o.done(); await wait(700); if (alive(id)) say(o.s);
    }));
    requestAnimationFrame(() => { if (alive(id)) v.classList.add('on'); });
    await wait(650); if (!alive(id)) return; say(o.q); cs.forEach((c, i) => setTimeout(() => { if (alive(id)) c.classList.add('in'); }, 300 + i * 180));
  }
  window.__x30 = { ALL, BY, state: () => NB, open: (k) => open(BY[k]), tab: (t) => { TAB = t; draw(); }, rid: () => RID, add: addItem, ask };
})();
