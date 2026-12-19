'use strict';
// ---------- Bauernhof, ganzer Hof (Version 2): Gemüsegarten, Beeren, Obstgarten mit "Ein Jahr am Apfelbaum", Feld und Traktor ----------
// Baukasten aus extra43.js (window.__fk). Garten: säen (Samen abzählen), giessen (Arbeit, 1 Stern pro Spieltag), nach drei Spieltagen ernten.
// Beeren, Obstgarten und Feld sind Lernen und Erleben: kein Stern, dafür ein sichtbares Ergebnis. Im Winter ruhen Garten und Beeren.
if (window.__fk && MAN.fm_c_beet && MAN.fm_sprout) (function () {
  const K = window.__fk, FA = window.__farm, F = FA.F, S = window.ST, FW = window.__x32.FW, bell = S.bell, pop = FW.pop, T = K.T;
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const shuf = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const FM = () => FA.fm(), dn = () => { const m = FM(); if (!m.dn) m.dn = {}; return m.dn; }, per = () => { const m = FM(); if (!m.p) m.p = {}; return m.p; };
  const good = () => { bell(523, 0.03, 0.3); bell(659, 0.03, 0.4, 0.16); };
  const DAY = () => (TN.day && TN.day.n) || 1;

  // ===================== 6. Gemüsegarten =====================
  const VEG = {
    radish: { w: 'Rzodkiewka', sd: 'fm_sd_radish', g: 'fm_g_radish', h: 'fm_h_radish', f: 'Rzodkiewki rosną szybko. Potrzebują od czterech do sześciu tygodni, żeby dojrzeć.' },
    onion: { w: 'Cebulka', sd: 'fm_sd_onion', g: 'fm_g_onion', h: 'fm_h_onion', f: 'Z dymki jemy cebulkę i zielony szczypior.' },
    carrot: { w: 'Marchewka', sd: 'fm_sd_carrot', g: 'fm_g_carrot', h: 'fm_h_carrot', f: 'Marchewka rośnie w ziemi. Jemy jej korzeń.' },
    lettuce: { w: 'Sałata', sd: 'fm_sd_lettuce', g: 'fm_g_lettuce', h: 'fm_g_lettuce', f: 'Z sałaty jemy liście.' },
  };
  Object.assign(T, {
    g1: 'Warzywa są dojrzałe. Dotknij grządki i zbierz je.', g2: 'Dotknij pustej grządki i coś posiej.', g3: 'Ziemia jest sucha. Dotknij konewki.', g4: 'Wszystko podlane. W nocy rośliny będą rosły dalej.',
    g5: 'Co chcesz posiać?', g7: 'Policz nasiona jeszcze raz.', g8: 'Zbierz wszystko: dotknij każdej rośliny.', g9: 'Tu już coś rośnie.', gw: 'Zimą ogród odpoczywa.',
    gs3: 'Włóż do ziemi 3 nasiona: dotykaj grządki.', gs4: 'Włóż do ziemi 4 nasiona: dotykaj grządki.', gs5: 'Włóż do ziemi 5 nasion: dotykaj grządki.', gs6: 'Włóż do ziemi 6 nasion: dotykaj grządki.',
    gq_radish: 'Ile rzodkiewek zebrałaś?', gq_onion: 'Ile cebulek zebrałaś?', gq_carrot: 'Ile marchewek zebrałaś?', gq_lettuce: 'Ile główek sałaty zebrałaś?',
  });
  Object.keys(VEG).forEach((k) => { T['gf_' + k] = VEG[k].f; });
  const BED = K.BED = [[34, 296, 212, 226], [286, 296, 208, 226], [536, 296, 208, 226], [786, 296, 214, 226]];      /* die vier Beete im Nah-Bild: links, oben, Breite, Höhe */
  const beds = () => { const p = per(); if (!Array.isArray(p.beds)) p.beds = [null, null, null, null]; return p.beds; };
  const grow = () => { const D = DAY(); beds().forEach((b) => { if (b && b.g < 2 && b.wd && b.wd < D && b.gr !== b.wd) { b.g++; b.gr = b.wd; } }); };
  const dry = () => beds().filter((b) => b && b.g < 2 && b.wd !== DAY()).length, ripe = () => beds().filter((b) => b && b.g === 2).length, planted = () => beds().filter(Boolean).length;
  K.gardenState = () => { grow(); return { dry: dry(), ripe: ripe(), planted: planted() }; };
  (function () {
    const V = K.view('garden', 'fm_c_beet', 0, true); let me = 0, mode = '', els = [], can, cur = -1, seeds = [], want = 0, kind = '', picked = [], cards = [];
    const spot = (i, k, cols) => { const b = BED[i], c = cols || 3; return [b[0] + b[2] * (0.5 + ((k % c) - (c - 1) / 2) * 0.29), b[1] + b[3] * (0.42 + Math.floor(k / c) * 0.26)]; };
    function draw() {
      V.st.querySelectorAll('.gd-plant,.gd-sign,.gd-seed').forEach((e) => e.remove());
      beds().forEach((b, i) => {
        els[i].classList.toggle('wet', !!b && b.wd === DAY()); els[i].classList.remove('pick'); if (!b) return;
        const sg = K.img(V.st, VEG[b.k].sd, BED[i][0] + BED[i][2] / 2, BED[i][1] + 8, 44, 'gd-sign');
        for (let k = 0; k < b.n; k++) {
          const [x, y] = spot(i, k);
          if (b.g === 0) { const s = $('i', 'gd-seed', V.st); s.style.cssText = `left:${x}px;top:${y}px;pointer-events:none`; }
          else K.img(V.st, b.g === 1 ? 'fm_sprout' : VEG[b.k].g, x, y + 14, b.g === 1 ? 46 : 64, 'gd-plant');
        }
        void sg;
      });
    }
    function prompt() { mode = 'idle'; cur = -1; V.padOff(); V.setOk(null); V.say(ripe() ? T.g1 : dry() ? T.g3 : beds().some((b) => !b) ? T.g2 : T.g4); K.sync(); }
    function start() {
      me = V.reset(); grow(); tnSave(); els = BED.map((b, i) => { const e = $('div', 'gd-bed', V.st); e.style.cssText = `left:${b[0]}px;top:${b[1]}px;width:${b[2]}px;height:${b[3]}px`; e.addEventListener('pointerdown', (ev) => { ev.stopPropagation(); tapBed(i, ev); }); return e; });
      can = K.tap(K.img(V.st, 'fm_wcan', 936, 730, 150), tapCan); can.style.zIndex = 41; K.img(V.st, 'fm_basket', 80, 746, 130); draw(); prompt();
    }
    function tapBed(i, ev) {
      if (!V.live(me)) return; const b = beds()[i];
      if (mode === 'count' && i === cur) { addSeed(ev); return; }
      if (mode !== 'idle') return;
      if (!b) { sow(i); return; }
      if (b.g === 2) { harvest(i); return; }
      pop(els[i]); V.say(b.wd === DAY() ? T.g9 : T.g3);
    }
    function sow(i) {
      mode = 'seed'; cur = i; els[i].classList.add('pick'); V.say(T.g5);
      cards = Object.keys(VEG).map((k, j) => K.card(V.st, VEG[k].sd, VEG[k].w, 170 + j * 176, 584, 160, k));
      K.choose(V, me, cards, () => true, (j) => {
        kind = cards[j].k; cards.forEach((c) => c.remove()); cards = []; want = R(3, 6); seeds = []; mode = 'count'; V.say(T['gs' + want]);
      });
    }
    function addSeed() {
      if (seeds.length >= 9) { K.shake(els[cur]); return; }
      const k = seeds.length, [x, y] = spot(cur, k), s = $('i', 'gd-seed', V.st); s.style.cssText = `left:${x}px;top:${y}px`; bell(700 + k * 30, 0.02, 0.15);
      s.addEventListener('pointerdown', (ev) => { ev.stopPropagation(); if (mode !== 'count' || !V.live(me)) return; seeds.splice(seeds.indexOf(s), 1); s.remove(); seeds.forEach((e, n) => { const p = spot(cur, n); e.style.left = p[0] + 'px'; e.style.top = p[1] + 'px'; }); V.setOk(seeds.length ? check : null); });
      seeds.push(s); V.setOk(check);
    }
    function check() {
      if (mode !== 'count' || !V.live(me)) return;
      if (seeds.length !== want) { K.shake(els[cur]); V.say(T.g7); V.later(me, 2600, () => { if (mode === 'count') V.say(T['gs' + want]); }); return; }
      good(); beds()[cur] = { k: kind, n: want, g: 0, wd: 0 }; tnSave(); seeds = []; draw(); prompt();
    }
    function tapCan() {
      if (!V.live(me) || mode !== 'idle') return;
      const list = beds().map((b, i) => (b && b.g < 2 && b.wd !== DAY() ? i : -1)).filter((i) => i >= 0);
      if (!list.length) { K.shake(can); V.say(planted() ? (ripe() ? T.g1 : T.g4) : T.g2); return; }
      mode = 'water'; const x0 = can.cx, y0 = can.by; let n = 0;
      (function next() {
        if (!V.live(me)) return;
        if (n >= list.length) { can.classList.remove('pour'); K.move(can, x0, y0); tnSave(); good(); K.pay('water', 1, V); prompt(); return; }
        const i = list[n++], b = BED[i]; K.move(can, b[0] + b[2] / 2 + 70, b[1] + 30); can.classList.add('pour');
        V.later(me, 600, () => { for (let k = 0; k < 7; k++) { const d = $('i', 'gd-drop', V.st); d.style.cssText = `left:${b[0] + 24 + k * 22}px;top:${b[1] - 4 + (k % 2) * 12}px;animation-delay:${k * 0.07}s`; setTimeout(() => d.remove(), 1300); } tone(520, 0.5, 'sine', 0.03); });
        V.later(me, 1500, () => { beds()[i].wd = DAY(); els[i].classList.add('wet'); next(); });
      })();
    }
    function harvest(i) {
      mode = 'harv'; cur = i; const b = beds()[i], v = VEG[b.k]; picked = []; V.say(T.g8); els[i].classList.add('pick');
      V.st.querySelectorAll('.gd-plant').forEach((e) => { if (e.cx > BED[i][0] && e.cx < BED[i][0] + BED[i][2]) K.tap(e, () => {
        if (mode !== 'harv' || e.done || !V.live(me)) return; e.done = true; e.classList.remove('tap'); e.style.pointerEvents = 'none'; e.src = 'img/' + v.h + '.webp'; e.style.zIndex = 27; if (v.h !== v.g) { const m = MAN[v.h]; e.h = 84; e.w = 84 * m.w / m.h; e.style.width = e.w + 'px'; } bell(620 + picked.length * 25, 0.02, 0.2);
        K.move(e, 190 + (picked.length % 3) * 62, 668 + Math.floor(picked.length / 3) * 88); picked.push(e);
        if (picked.length === b.n) V.later(me, 800, () => { mode = 'ask'; els[i].classList.remove('pick'); V.say(T['gq_' + b.k]); V.pad(b.n, () => { if (!V.live(me)) return; good(); V.padOff(); V.say(v.f, 'oma'); beds()[i] = null; tnSave(); V.later(me, 5600, () => { picked.forEach((p) => p.remove()); draw(); prompt(); }); }, () => { if (V.live(me)) K.hop(picked); }); });
      }); });
    }
    K.gardenStation = { V, start };
  })();

  // ===================== 7. Beeren pflücken (nur im Sommer) =====================
  Object.assign(T, {
    be1: 'Zrywaj tylko dojrzałe truskawki. Dojrzałe truskawki są czerwone.', be2: 'Zrywaj tylko dojrzałe maliny. Dojrzałe maliny są różowoczerwone.', be3: 'Ta jeszcze nie jest dojrzała.',
    be4s: 'Ile truskawek zerwałaś?', be4r: 'Ile malin zerwałaś?', be5: 'Zerwałaś już wszystkie dojrzałe owoce. Jutro dojrzeją następne.',
    be6s: 'Truskawki dojrzewają od końca maja do września.', be6r: 'Maliny są od czerwca do października.', bew: 'Zimą truskawki i maliny nie rosną.',
  });
  K.BERRY = { sb: [70, 954, 420, 590], rb: [70, 954, 130, 370] };               /* wo die Beeren hängen: links, rechts, oben, unten */
  (function () {
    const V = K.view('berry', 'fm_c_beeren'); let me = 0, got = [], N = 0, kind = 'sb';
    function start() {
      me = V.reset(); got = []; kind = DAY() % 2 ? 'sb' : 'rb'; K.img(V.st, 'fm_punnet', 110, 750, 170);
      if (dn().berry) { for (let k = 0; k < 6; k++) K.img(V.st, 'fm_' + (dn().berry === 2 ? 'rb' : 'sb'), 64 + k * 20, 690 - (k % 2) * 12, 34); V.say(T.be5); return; }
      N = R(4, 9); const M = R(3, 5), a = K.BERRY[kind], cols = 7, rows = 2, cells = shuf(Array.from({ length: cols * rows }, (_, i) => i)).slice(0, N + M);
      cells.forEach((c, n) => {
        const x = a[0] + (a[1] - a[0]) * ((c % cols) + 0.5 + (Math.random() - 0.5) * 0.4) / cols, y = a[2] + (a[3] - a[2]) * (Math.floor(c / cols) + 0.5 + (Math.random() - 0.5) * 0.4) / rows + 26, ok = n < N;
        const e = K.tap(K.img(V.st, 'fm_' + kind + (ok ? '' : '_u'), x, y, 54, 'fast'), () => {
          if (!V.live(me) || e.done) return;
          if (!ok) { K.shake(e); V.say(T.be3); V.later(me, 2400, () => { if (got.length < N) V.say(kind === 'sb' ? T.be1 : T.be2); }); return; }
          e.done = true; e.classList.remove('tap'); e.style.pointerEvents = 'none'; e.style.zIndex = 27; e.style.width = '40px'; bell(640 + got.length * 22, 0.02, 0.2);
          e.w = 40; e.h = 40 * MAN['fm_' + kind].h / MAN['fm_' + kind].w; K.move(e, 216 + (got.length % 3) * 44, 660 + Math.floor(got.length / 3) * 44); got.push(e);
          if (got.length === N) V.later(me, 800, () => { V.say(kind === 'sb' ? T.be4s : T.be4r); V.pad(N, () => { if (!V.live(me)) return; good(); V.padOff(); dn().berry = kind === 'sb' ? 1 : 2; tnSave(); K.sync(); V.say(kind === 'sb' ? T.be6s : T.be6r, 'oma'); V.later(me, 6000, closeX); }, () => { if (V.live(me)) K.hop(got); }); });
        });
      });
      V.say(kind === 'sb' ? T.be1 : T.be2, 'oma');
    }
    K.berryStation = { V, start };
  })();

  // ===================== 8. Obstgarten: welche Frucht wächst an welchem Baum, dann "Ein Jahr am Apfelbaum" =====================
  const TR = [['apple', 'fm_t_apple', 'fm_f_apple'], ['pear', 'fm_t_pear', 'fm_f_pear'], ['cherry', 'fm_t_cherry', 'fm_f_cherry'], ['plum', 'fm_t_plum', 'fm_f_plum']];
  Object.assign(T, {
    o_apple: 'Poproszę jabłka. Na którym drzewie rosną?', o_pear: 'Poproszę gruszki. Na którym drzewie rosną?', o_cherry: 'Poproszę czereśnie. Na którym drzewie rosną?', o_plum: 'Poproszę śliwki. Na którym drzewie rosną?',
    o0: 'Zimą na drzewach nie ma owoców.', o2: 'Przyjrzyj się dobrze owocom na drzewie.', o3: 'Ile owoców zebrałaś?',
    o4: 'Rok jabłoni: dopasuj każdy obrazek do właściwej pory roku.', o5: 'Wiosną drzewo kwitnie. Jesienią jabłka są dojrzałe. Zimą drzewo odpoczywa.', o6: 'Popatrz uważnie: kwiaty, małe zielone jabłka, dojrzałe jabłka, gołe gałęzie.',
  });
  (function () {
    const V = K.view('orch', WINTER && MAN.fm_c_weide_w ? 'fm_c_weide_w' : 'fm_c_weide'); let me = 0, order = [], trees = [], queue = [], fruits = [];
    function start() {
      me = V.reset(); fruits = [];
      if (WINTER) { if (MAN.fm_t_bare) [0, 1, 2, 3].forEach((i) => K.img(V.st, 'fm_t_bare', 136 + i * 250, 560, 240)); V.say(T.o0, 'oma'); V.later(me, 4600, year); return; }
      order = shuf(TR); trees = order.map((t, i) => K.img(V.st, t[1], 136 + i * 250, 560, 240)); K.img(V.st, 'fm_fbasket', 76, 752, 120); queue = shuf(TR); next();
    }
    function next() {
      if (!queue.length) { V.say(T.o3); V.pad(fruits.length, () => { if (!V.live(me)) return; good(); V.padOff(); V.later(me, 1300, year); }, () => { if (V.live(me)) K.hop(fruits); }); return; }
      const want = queue.shift(); V.say(T['o_' + want[0]], 'oma');
      K.choose(V, me, trees, (i) => order[i] === want, (i, tr) => {
        tr.classList.remove('sel'); const n = R(2, 4);
        for (let j = 0; j < n; j++) {
          const k = fruits.length, e = K.img(V.st, want[2], tr.cx - 60 + j * 40, 330 + (j % 2) * 30, 40, 'fast'); e.style.zIndex = 27; fruits.push(e);
          V.later(me, 300 + j * 260, () => { bell(600 + k * 18, 0.02, 0.18); K.move(e, 160 + (k % 4) * 46, 628 + Math.floor(k / 4) * 44); });
        }
        V.later(me, 1900, next);
      }, () => V.say(T.o2, 'oma'));
    }
    function year() {
      V.st.innerHTML = ''; V.say(T.o4);
      const P = [['bloom', 'fm_t_bloom', 'Wiosna'], ['green', 'fm_t_green', 'Lato'], ['apple', 'fm_t_apple', 'Jesień'], ['bare', 'fm_t_bare', 'Zima']];
      const slots = P.map((p, i) => K.slot(V.st, p[2], 67 + i * 232, 150, 194, 204, p[0]));
      const cs = shuf(P).map((p, i) => { const c = K.card(V.st, p[1], '', 67 + i * 232, 420, 194, p[0]); c.classList.add('big'); return c; });
      K.place(V, me, slots, cs, () => { dn().orch = 1; tnSave(); K.sync(); V.say(T.o5, 'oma'); V.later(me, 7500, closeX); }, () => V.say(T.o6));
    }
    K.orchStation = { V, start };
  })();

  // ===================== 9. Feld und Traktor: Fahrt im Anhänger, dann "Vom Korn zum Brot" =====================
  Object.assign(T, {
    f0: 'Pszenica ozima została zasiana jesienią. Teraz śpi pod śniegiem.', f1: 'Wsiadaj! Dotknij traktora i ruszamy.', f2: 'To nasze pole pszenicy. Pod koniec lipca pszenica jest dojrzała.',
    f3: 'Od ziarna do chleba: ułóż obrazki w dobrej kolejności.', f4: 'Młyn miele ziarno na mąkę. Z mąki pieczemy chleb.', f5: 'Jeszcze nie całkiem. Co jest najpierw: ziarno czy chleb?',
  });
  (function () {
    const V = K.view('field', WINTER && MAN.fm_c_feld_w ? 'fm_c_feld_w' : 'fm_c_feld'); let me = 0, grp = null, gone = false;
    function start() {
      me = V.reset(); gone = false; grp = null;
      if (WINTER) { V.say(T.f0, 'opa'); V.later(me, 6500, cards); return; }
      grp = $('div', 'fv-group', V.st);
      const gn = MAN.girl_1_of ? 'girl_1_of' : 'girl_1', gi = K.img(grp, gn, 196, 688, 112); void gi;
      K.img(grp, 'fm_trailer', 190, 744, 300); const tr = K.tap(K.img(grp, 'fm_tractor', 500, 744, 330), () => {
        if (gone || !V.live(me)) return; gone = true; grp.classList.add('jig'); grp.style.transform = 'translateX(330px)'; [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5].forEach((d, i) => tone(i % 2 ? 82 : 73, 0.42, 'sawtooth', 0.035, d));
        V.later(me, 5200, () => { grp.classList.remove('jig'); V.say(T.f2, 'opa'); V.later(me, 6000, cards); });
      });
      void tr; V.say(T.f1, 'opa');
    }
    function cards() {
      if (grp) { grp.style.transition = 'opacity .6s'; grp.style.opacity = 0; grp.style.pointerEvents = 'none'; }
      V.say(T.f3); const P = [['k1', 'fm_k1', 'Siew'], ['k2', 'fm_k2', 'Źdźbła'], ['k3', 'fm_k3', 'Kłosy'], ['k4', 'fm_k4', 'Mąka'], ['k5', 'fm_k5', 'Chleb']];
      const slots = P.map((p, i) => K.slot(V.st, String(i + 1), 76 + i * 178, 150, 160, 178, p[0]));
      const cs = shuf(P).map((p, i) => K.card(V.st, p[1], p[2], 76 + i * 178, 396, 160, p[0]));
      K.place(V, me, slots, cs, () => { dn().field = 1; tnSave(); K.sync(); V.say(T.f4, 'opa'); V.later(me, 7000, closeX); }, () => V.say(T.f5));
    }
    K.fieldStation = { V, start };
  })();

  // ===================== Die vier Stationen im Hof =====================
  const gdone = () => { const s = K.gardenState(); return s.planted > 0 && !s.dry && !s.ripe; };
  K.station({ k: 'garden', ic: '🥕', zone: [1985, 332, 310, 150], wx: 2140, by: 292, V: K.gardenStation.V, start: K.gardenStation.start, done: gdone, off: () => (WINTER ? T.gw : '') });
  K.station({ k: 'berry', ic: '🍓', zone: [2462, 215, 250, 262], wx: 2586, by: 180, V: K.berryStation.V, start: K.berryStation.start, done: () => !!dn().berry, off: () => (WINTER ? T.bew : '') });
  K.station({ k: 'orch', ic: '🍎', zone: [3085, 150, 650, 290], wx: 3400, by: 118, V: K.orchStation.V, start: K.orchStation.start, done: () => !!dn().orch });
  K.station({ k: 'field', ic: '🚜', zone: [3800, 262, 240, 216], wx: 3920, by: 222, V: K.fieldStation.V, start: K.fieldStation.start, done: () => !!dn().field });
  K.sync();
})();
