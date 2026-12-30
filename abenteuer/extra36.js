// Der Tag hat einen Ablauf (Wunsch 10.12.2026): Mama führt durch den Tag, aber sie zwingt nicht. Der Spieltag folgt dem, was das Kind tut:
// 0 Morgen "Zeit für die Schule!"  ->  1 Nachmittag: Auftrag "Gehst du für mich zum Bäcker?"  ->  2 "Zeit zum Abendessen! Deckst du den Tisch?"
// ->  3 "Zeit fürs Bett. Schlaf gut!"  ->  nach dem Schlafen beginnt der nächste Tag. Nichts läuft ab, es gibt keinen Zeitdruck.
// Mama zeigt in ihrer Blase, was ansteht (mit leuchtendem Rand). Tippt das Kind sie an, sagt sie es.
// Von sich aus ruft sie selten (Wunsch 22.12.2026): jede Sache nur einmal, auch nach Heimkommen oder Neustart, und zwischen zwei Rufen liegen mindestens 5 Minuten.
// Draussen zeigt ein kleiner Pfeil am Bildrand, wo das Ziel liegt. Einkaufen ist eine Alltagsaufgabe: dafür gibt es Sterne (Mittelweg-Regel).
(function () {
  if (typeof NPC === 'undefined' || !NPC.mom || !NPC.mom.el || !window.ST || typeof TN === 'undefined') return;
  const M = NPC.mom, S = window.ST, $ = (t, c, p) => { const e = document.createElement(t); if (c) e.className = c; if (p) p.appendChild(e); return e; };
  if (!TN.day || typeof TN.day.ph !== 'number') TN.day = { ph: 0, n: 1, q: null, heard: -1 };
  const DY = TN.day, keep = () => tnSave(), inHouse = () => G.f >= 0 && G.f <= 3, night = () => typeof NIGHT !== 'undefined' && NIGHT;
  const SAY = ['Zeit für die Schule!', 'Gehst du für mich zum Bäcker?', 'Zeit zum Abendessen! Deckst du den Tisch?', 'Zeit fürs Bett. Schlaf gut!'], IC = ['🎒', '🛒', '🍽️', '🛏️'];
  const FOODN = ['Brötchen', 'Brezel', 'Gipfeli', 'Apfel'];
  const BK = () => TN.bak || (TN.bak = { bag: null, n: 0 });
  // ----- Einkaufszettel: zwei Sorten, zusammen höchstens vier Stück (so viel hat auf dem Tablett Platz)
  const newList = () => { const a = Math.floor(Math.random() * 4); let b = Math.floor(Math.random() * 3); if (b >= a) b++; return [[a, 1 + Math.floor(Math.random() * 2)], [b, 1 + Math.floor(Math.random() * 2)]]; };
  const have = (i) => (BK().bag || []).filter((x) => x === i).length;
  const complete = () => !!DY.q && DY.q.every(([i, n]) => have(i) >= n);
  const list = $('div', 'day-list', stage);
  const paint = () => {
    const on = DY.ph === 1 && !!DY.q && !night(); list.classList.toggle('on', on); if (!on) return;
    const h = DY.q.map(([i, n]) => { let s = ''; for (let k = 0; k < n; k++) s += `<span class="${k < have(i) ? 'ok' : ''}"><img src="img/bk_f${i}.webp"></span>`; return s; }).join('<i></i>');
    if (list.dataset.h !== h) { list.dataset.h = h; list.innerHTML = '<b>🛒</b>' + h; }
  };
  // ----- Pause zwischen Mamas Rufen (gilt auch für extra49.js und extra50.js). Die Uhrzeit steht im Spielstand, damit ein Neustart keinen neuen Ruf auslöst.
  const CALM = { GAP: 300000, free: (gap) => { const d = Date.now() - DY.lc; return !(d >= 0 && d < (gap || CALM.GAP)); }, mark: () => { DY.lc = Date.now(); keep(); } };
  // ----- Mama sagt, was ansteht
  const say = (text, head) => { CALM.mark(); npcSay(M, text, head || 'Mama sagt:'); (typeof voAfter === 'function' ? voAfter : setTimeout)(() => voPlay(text), 350);   /* wartet, bis ein laufender Satz fertig ist */ tone(784, 0.1, 'sine', 0.07); tone(988, 0.14, 'sine', 0.07, 0.11); };
  const call = $('div', 'day-call', stage); let callT = 0;
  const callOut = (text) => {                                        // sie ist nicht bei Mama: Mama ruft durchs Haus
    if (DY.ph !== 1) DY.heard = DY.ph;
    DY.cl = DY.ph; CALM.mark();                                      // cl: dieser Ruf ist erledigt
    if (G.f === M.f && M.x > camX + 30 && M.x < camX + 994 && M.el.style.opacity !== '0') { say(text, 'Mama sagt:'); return; }
    call.innerHTML = '<small>Mama ruft:</small>' + text; call.classList.add('on'); clearTimeout(callT); callT = setTimeout(() => call.classList.remove('on'), 5200); (typeof voAfter === 'function' ? voAfter : setTimeout)(() => voPlay(text), 350); tone(784, 0.1, 'sine', 0.07); tone(988, 0.14, 'sine', 0.07, 0.11);
  };
  const gate = () => (window.__ks ? window.__ks.day(DY.ph) : document.readyState !== 'loading'),   /* solange die Seite noch lädt, weiss sie nicht, was schon offen ist */
     kinv = () => (window.__ks ? window.__ks.inv() : null);   /* klein starten (extra50.js) */
  const pending = () => !night() && !M.task && gate();
  // Schule und Bett gelten, bis sie getan sind: ein Tipp auf Mama wiederholt den Ruf (Runde 18: sonst rief sie "Zeit für die Schule!" und fragte beim Antippen nach einem Kuchen)
  const mine = () => DY.ph === 0 || (DY.ph === 1 && !!DY.q) || DY.ph === 3 || (DY.ph !== 1 && DY.heard !== DY.ph) || (DY.ph !== 1 && (typeof meal === 'undefined' || !meal));   // Phase 2: bis der Tisch gedeckt ist, wiederholt Mama den Ruf zum Abendessen
  function tell() {
    if (DY.ph === 1) {
      if (!DY.q) { DY.q = newList(); DY.heard = 1; keep(); say(SAY[1]); paint(); list.classList.remove('boing'); void list.offsetWidth; list.classList.add('boing'); return; }
      if (complete()) {                                               // sie bringt alles: Mama nimmt die Sachen aus der Tüte
        const bag = BK().bag.slice(); DY.q.forEach(([i, n]) => { for (let k = 0; k < n; k++) bag.splice(bag.indexOf(i), 1); }); BK().bag = bag.length ? bag : null;
        { const pv = DY.pv === 0 || DY.pv === 3 ? DY.pv : 2; DY.q = null; DY.ph = pv; DY.heard = pv === DY.pv && DY.pvh ? pv : -1; DY.cl = DY.heard; delete DY.pv; delete DY.pvh; }   /* zurück zu dem, was vor dem Einkaufen dran war (familie.js) */ DY.shop = (DY.shop || 0) + 1; keep(); say('Danke fürs Einkaufen!'); fx('💗', M.x, WALL - M.h + 60, M.f, 3);
        if (typeof lgStar === 'function') { lgStar(2); fx('⭐', M.x + 60, WALL - M.h + 20, M.f, 2); if (typeof showStars === 'function') showStars(); }
        quiet = performance.now() + 14000; paint(); return;   // das Abendessen ruft sie erst nach einer kleinen Pause
      }
      say(have(DY.q[0][0]) + have(DY.q[1][0]) ? 'Es fehlt noch etwas.' : SAY[1]); list.classList.remove('boing'); void list.offsetWidth; list.classList.add('boing'); return;
    }
    DY.heard = DY.ph; keep(); say(SAY[DY.ph]);
  }
  const npc0 = ACT.npc;
  ACT.npc = (x, el) => {
    if (el.dataset.npc === 'mom' && kinv()) { walkTo(x - 150, 690, () => { G.face = 1; window.__ks.tell(); }); return; }
    if (el.dataset.npc !== 'mom' || !pending() || !mine()) return npc0(x, el);   // nur vor dem Abendessen (schon gehört) hat Mama wieder ihre kleinen Wünsche
    walkTo(x - 150, 690, () => { G.face = 1; tell(); });
  };
  // ----- Der Tag geht weiter mit dem, was sie tut
  let wasNight = night(), wasMeal = typeof meal !== 'undefined' ? meal : 0, lastCall = -1e9, calledPh = typeof DY.cl === 'number' ? DY.cl : -1, quiet = 0;
  const next = (ph) => { DY.ph = ph; DY.heard = -1; DY.cl = -1; if (ph !== 1) DY.q = null; delete DY.pv; delete DY.pvh; keep(); calledPh = -1; };
  // Zum Bäcker geht es nur noch, wenn sie es bei Mama selbst wählt (Daniel 30.12.2026: Mama ruft dafür nicht mehr). pv: was vorher dran war, pvh: ob Mama das schon gesagt hatte
  const baker = () => { if (DY.ph !== 1) { DY.pv = DY.ph; DY.pvh = DY.heard === DY.ph ? 1 : 0; DY.ph = 1; } DY.cl = calledPh = 1; if (!DY.q) DY.q = newList(); DY.heard = 1; keep(); paint(); list.classList.remove('boing'); void list.offsetWidth; list.classList.add('boing'); };
  setInterval(() => {
    const n = night(), m = typeof meal !== 'undefined' ? meal : 0, h = inHouse(), now = performance.now();
    if (wasNight && !n) { DY.n = (DY.n || 1) + 1; next(0); lastCall = now - 56000; }             // ausgeschlafen: ein neuer Tag (Mama ruft kurz nach dem Guten Morgen)
    if (DY.ph === 0 && G.f === 5) next(1); if (DY.ph === 1 && DY.pv === 0 && G.f === 5) { DY.pv = 2; DY.pvh = 0; }                                                      // sie ist in der Schule angekommen
    if (DY.ph === 2 && wasMeal === 2 && m === 0) next(3); else if (DY.ph === 1 && DY.q && wasMeal === 2 && m === 0) { DY.pv = 3; DY.pvh = 0; }                                        // das Abendessen ist vorbei
    if (DY.ph === 3 && n && DY.heard !== 3) { DY.heard = 3; keep(); }
    // Mamas Blase
    const act = pending() && !(DY.ph === 3 && n), reg = M.on ? M.q[M.i % M.q.length][2] : '💬', mineN = act && mine(), want = mineN ? (DY.ph === 1 && DY.q && complete() ? '🧺' : IC[DY.ph]) : reg;   // die Blase zeigt immer das, was ein Tipp auf Mama bringt
    const ki = kinv(), want2 = ki ? ki.ic : want;
    if (M.bub.textContent !== want2) M.bub.textContent = want2; M.bub.classList.toggle('day', !!ki || (mineN && (DY.heard !== DY.ph || (DY.ph === 1 && complete()))));
    // Mama ruft: einmal, wenn etwas Neues ansteht und das Kind im Haus ist, frühestens 5 Minuten nach ihrem letzten Satz
    const fresh = DY.ph !== 1 && DY.heard !== DY.ph && calledPh !== DY.ph;   /* 1 = Bäcker: dafür ruft Mama nicht */
    const view = () => (typeof XO !== 'undefined' && !!XO) || !!(window.__x41 && window.__x41.open && window.__x41.open());   /* ein Nah-Bild oder eine Frage (Bett, Schrank) ist offen */
    if (h && act && fresh && CALM.free() && !G.busy && !view() && now > quiet && now - lastCall > 6000) { lastCall = now; calledPh = DY.ph; const ph = DY.ph; setTimeout(() => { if (view()) { calledPh = -1; lastCall = now - 60000; return; }   /* inzwischen ist ein Nah-Bild offen: Mama ruft erst danach (die Blase lag sonst über der Aufgabe) */ if (inHouse() && pending() && DY.ph === ph) callOut(SAY[ph]); }, 1300); }
    if ((view() || !h) && call.classList.contains('on')) call.classList.remove('on');   /* ein Nah-Bild oder eine Frage geht auf: die Blase macht Platz (Blindtest 2: Mamas Ruf und die Bett-Frage standen gleichzeitig da) */
    wasNight = n; wasMeal = m; paint(); arrow();
  }, 500);
  // ----- Pfeil am Bildrand: draussen zeigt er, wo das Ziel liegt
  const ar = $('div', 'day-arrow', stage);
  const goal = () => (window.__fa && window.__fa.goal && window.__fa.goal()) || (!gate() ? null : DY.ph === 0 ? 'school' : DY.ph === 1 ? (DY.q ? (complete() ? 'home' : 'bakery') : null) : DY.heard === DY.ph ? 'home' : null);
  const PIC = { school: 'tn_h_school', bakery: 'tn_h_bakery', home: 'st_home', shop: 'tn_h_shop', park: 'tn_pgate' };
  function arrow() {
    const k = goal(); let dir = '';
    if (k && G.f === S.F && !window.EVON && window.__x34 && S.DOOR[k] != null && !(typeof XO !== 'undefined' && XO)) {
      const dx = S.DOOR[k], side = S.sideOf(G.y); if (Math.abs(dx - G.x) > 430 || side !== 'b') dir = window.__x34.first(G.x, side, dx);
      if (dir === 'x') dir = side === 'b' ? 'd' : 'u';
    }
    if (ar.dataset.s !== dir + k) { ar.dataset.s = dir + k; ar.className = 'day-arrow' + (dir ? ' on ' + dir : ''); if (dir) ar.innerHTML = `<img src="img/${S.nm(PIC[k])}.webp"><svg viewBox="0 0 24 24"><path d="M2 12h15M11 5l7 7-7 7"/></svg>`; }
  }
  window.bagHold = () => DY.ph === 1 && !!DY.q;                      // was sie für Mama trägt, isst sie nicht selber (extra32.js fragt danach)
  window.__x36 = { DY, baker, mine: () => pending() && mine(), IC, tell, complete, goal, next, SAY, CALM, list: () => DY.q };
})();
