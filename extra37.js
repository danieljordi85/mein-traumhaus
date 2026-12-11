// Aufträge unterwegs (Wunsch 10.12.2026): Leute mit ❗ geben einen kleinen Auftrag. Frei herumgehen bleibt immer möglich, nichts läuft ab.
// 1 PAKET: Die Pöstlerin in der Post gibt ein Paket mit einer Hausnummer. Alle Häuser an der Strasse tragen eine Nummer (1 bis 15, der Reihe nach).
//   Sie trägt das Paket in den Händen, klingelt beim Haus mit dieser Nummer, die Nachbarin öffnet und bedankt sich. Falsches Haus: niemand ist zu Hause.
// 2 KATZE: Die Frau bei der Bank sucht ihre Katze. Pfotenspuren führen zum Versteck. Sie tippt die Katze an, trägt sie im Arm zurück.
// Aufträge sind Alltagshilfe: dafür gibt es 2 Sterne (so viel kostet eine Busfahrt). Jeden Spieltag gibt es beide Aufträge neu.
(function () {
  if (!window.ST || typeof TN === 'undefined' || !window.__x32) return;
  const S = window.ST, F = S.F, FL = S.FL, say = window.__x32.say, $ = (t, c, p) => { const e = document.createElement(t); if (c) e.className = c; if (p) p.appendChild(e); return e; };
  const WIN = S.nm('st_home') !== 'st_home', R = (n) => Math.floor(Math.random() * n), pop = (el) => { el.classList.remove('boing'); void el.offsetWidth; el.classList.add('boing'); };
  const today = () => (TN.day && typeof TN.day.n === 'number' ? 'g' + TN.day.n : 'r' + Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5));
  if (!TN.qs) TN.qs = {};
  const Q = TN.qs, keep = () => tnSave();
  const fresh = (k, done) => { if (!Q[k] || (Q[k].d !== today() && (Q[k].st === 0 || Q[k].st === done))) { Q[k] = { d: today(), st: 0 }; return true; } return false; };
  fresh('par', 2); fresh('cat', 3);
  const thanks = (x, y, f) => { fx('💗', x, y, f, 3); if (typeof lgStar === 'function') { lgStar(2); setTimeout(() => fx('⭐', x + 40, y - 30, f, 2), 500); if (typeof showStars === 'function') showStars(); } };

  // ----- Hausnummern: jede Türe an der Strasse (ohne das Parktor), von links nach rechts 1, 2, 3 ...
  const HN = [...FL.querySelectorAll('.st-door')].filter((d) => d.dataset.k !== 'park').sort((a, b) => +a.dataset.x - +b.dataset.x).map((d, i) => {
    const p = $('div', 'q-hn', d); p.textContent = i + 1; return { el: d, n: i + 1, x: +d.dataset.x, bell: d.dataset.act === 'stbell', plate: p };
  });
  const numOf = (el) => (HN.find((h) => h.el === el) || {}).n, BELL = HN.filter((h) => h.bell);

  // ----- Zettel oben links: was sie gerade bringt oder sucht
  const note = $('div', 'q-note', stage);
  const paint = () => {
    const P = Q.par, C = Q.cat; let h = '';
    if (P.st === 1) h += `<span class="p"><img src="img/po_m2.webp"><b class="q-hn big">${P.to}</b></span>`;
    if (C.st === 1 || C.st === 2) h += `<span class="c${C.st === 2 ? ' ok' : ''}"><img src="img/st_cat.webp"><i>🐾</i></span>`;
    if (note.dataset.h !== h) { note.dataset.h = h; note.innerHTML = h; note.classList.toggle('on', !!h); }
  };

  // ===================== 1 Paket =====================
  const par = $('div', 'q-par', gin); par.innerHTML = '<i></i><b></b>';   // kein <img>: Bilder in der Figur sind die Posen und werden vom Spiel ein- und ausgeblendet
  const PX = 870, PF = 15, hasPost = !!floors[PF] && !!S.DOOR.post && BELL.length > 0;
  let pz = null, pbang = null, dbang = null;
  if (hasPost) {
    pz = $('div', 'q-zone', floors[PF]); pz.style.cssText = `left:${PX - 80}px;top:150px;width:160px;height:452px;z-index:597`; pz.dataset.act = 'qpost'; pz.dataset.x = PX;
    pbang = $('div', 'q-bang', pz); pbang.textContent = '❗'; pbang.style.marginLeft = '-86px';   // etwas links von ihr: beim Eintreten steht sie halb am Bildrand
    const pd = FL.querySelector('.st-door[data-k="post"]'); if (pd) { dbang = $('div', 'q-bang door', pd); dbang.textContent = '❗'; }
    ACT.qpost = () => walkTo(PX - 132, 660, () => {
      G.face = 1; const P = Q.par;
      if (P.st === 0) {
        const h = BELL[R(BELL.length)]; P.st = 1; P.to = h.n; keep(); paint(); pop(note);
        say(PF, PX - 70, 150, 'Bringst du das Paket zu diesem Haus?'); S.bell(587, 0.03, 0.4); S.bell(784, 0.03, 0.45, 0.16);
      } else if (P.st === 1) { say(PF, PX - 70, 150, 'Schau auf die Hausnummer.'); pop(note); }
      else say(PF, PX - 70, 150, 'Danke fürs Helfen!');
    });
    // klingeln: mit dem Paket öffnet beim richtigen Haus die Nachbarin
    const bell0 = ACT.stbell;
    ACT.stbell = (x, el) => {
      const P = Q.par; if (P.st !== 1) return bell0(x, el);
      S.stGoTo(x, 430, () => {
        G.face = 1; fx('🔔', x, 250, F, 2); S.bell(659, 0.04, 0.7); S.bell(523, 0.04, 0.9, 0.32);
        setTimeout(() => {
          if (Q.par.st !== 1 || G.f !== F || Math.abs(G.x - x) > 40) return;
          const h = HN.find((q) => q.el === el);
          if (!h || h.n !== P.to) { lgToast('Niemand ist zu Hause.', 2600); if (h) pop(h.plate); pop(note); return; }
          const dh = +el.dataset.h || 150, ph = dh * 0.92, nb = S.add(WIN ? 'tn_p9w_0' : 'tn_p2_0', x + 34, 407, ph, { z: 403, cls: 'q-nb' });
          requestAnimationFrame(() => nb.classList.add('on'));
          P.st = 2; keep(); paint();
          setTimeout(() => { say(F, x + 30, 400 - ph, 'Danke für das Paket!'); thanks(x, 300, F); }, 500);
          setTimeout(() => { nb.classList.remove('on'); setTimeout(() => nb.remove(), 600); }, 4600);
        }, 1300);
      });
    };
  }

  // ===================== 2 Katze =====================
  const cat = FL.querySelector('[data-act="stcat"]'), WX = 2330, CATX = 2470, hasCat = !!cat && !!MAN.tn_ev_woman;
  const SPOT = [   // Verstecke: [wo sie hingeht, Katze x, Katze unten y, Höhe, Ebene]
    { gx: 1030, x: 962, y: 349, h: 58, z: 407 },                     // hinter der Kiste: nur Ohren und Augen schauen heraus
    { gx: 1120, x: 1078, y: 236, h: 54, z: 410 },                    // auf dem Baum
    { gx: 3210, x: 3172, y: 232, h: 54, z: 410 },                    // auf dem anderen Baum
    { gx: 3560, x: 3486, y: 404, h: 50, z: 402 },                    // beim Laden vor der Türe
  ];
  const arm = $('div', 'q-catarm', gin); arm.innerHTML = '<i></i>';
  let woman = null, wbang = null, hid = null, paws = [];
  const trail = () => {
    paws.forEach((e) => e.remove()); paws = []; if (hid) { hid.remove(); hid = null; }
    const C = Q.cat; if (C.st !== 1) return; const sp = SPOT[C.at], dir = sp.gx > WX ? 1 : -1;
    for (let x = WX + dir * 150; (sp.gx - x) * dir > 40; x += dir * 118) { const e = $('div', 'q-paw', FL); e.textContent = '🐾'; e.style.cssText = `left:${x}px;top:${425 + (paws.length % 2) * 7}px;transform:rotate(${dir > 0 ? 90 : -90}deg)`; paws.push(e); }
    hid = S.add('st_cat', sp.x, sp.y, sp.h, { z: sp.z, act: 'qcat', cls: 'q-hid' }); hid.dataset.x = sp.gx;
  };
  const catShow = () => { if (!hasCat) return; if (cat) cat.style.visibility = Q.cat.st === 0 || Q.cat.st === 1 || Q.cat.st === 2 ? 'hidden' : ''; if (woman) woman.style.display = Q.cat.st === 3 && !woman.stay ? 'none' : ''; if (wbang) wbang.textContent = Q.cat.st === 0 ? '❗' : Q.cat.st === 2 ? '💗' : '🐾'; };
  if (hasCat) {
    const wh = 335 * S.SC(438) * 1.24;
    woman = S.add('tn_ev_woman', WX, 439, wh, { z: 439, act: 'qwoman', cls: 'q-woman' }); wbang = $('div', 'q-bang', woman);
    /* Nach dem Dank geht sie zu ihrer Haustüre und hinein (Blindtest 2: Frau und Katze waren später einfach weg). Die Katze bleibt auf ihrer Bank. */
    const goHome = () => {
      const w = woman, l0 = w.style.left, hx = HN.length ? HN.reduce((a, b) => (Math.abs(b.x - WX) < Math.abs(a.x - WX) ? b : a)).x : WX - 270, ms = Math.round(Math.abs(hx - WX) / 0.15);
      setTimeout(() => {
        if (!w.stay || Q.cat.st !== 3) return;
        if (wbang) wbang.style.display = 'none';
        w.style.transition = 'left ' + ms + 'ms linear, opacity .45s linear ' + ms + 'ms'; w.style.left = parseFloat(l0) + (hx - WX) + 'px'; w.style.opacity = 0;
        setTimeout(() => { w.stay = false; w.style.transition = 'none'; w.style.left = l0; w.style.opacity = 1; if (wbang) wbang.style.display = ''; catShow(); }, ms + 560);
      }, 3800);
    };
    ACT.qwoman = () => S.stGoTo(WX - 84, 437, () => {
      G.face = 1; const C = Q.cat, sy = 439 - wh - 8;
      if (C.st === 0) { C.st = 1; C.at = R(SPOT.length); keep(); trail(); catShow(); paint(); pop(note); say(F, WX, sy, 'Meine Katze ist weg. Hilfst du mir suchen?'); S.bell(587, 0.03, 0.4); S.bell(494, 0.03, 0.5, 0.18); }
      else if (C.st === 1) { say(F, WX, sy, 'Folge den Pfoten.'); pop(note); }
      else if (C.st === 2) {                                         // sie bringt die Katze: die Katze springt auf ihre Bank
        C.st = 3; keep(); woman.stay = true; catShow(); paint();
        if (cat) { cat.classList.remove('st-cathop'); void cat.offsetWidth; cat.classList.add('st-cathop'); }
        say(F, WX, sy, 'Danke! Da ist sie ja.'); thanks(CATX - 40, 300, F); goHome();
      } else say(F, WX, sy, 'Danke fürs Helfen!');
    });
    ACT.qcat = (x) => S.stGoTo(x, 436, () => {
      const C = Q.cat; if (C.st !== 1 || !hid) return; const sp = SPOT[C.at]; G.face = sp.x > G.x ? 1 : -1;
      hid.classList.add('jump'); S.bell(784, 0.025, 0.35); S.bell(880, 0.025, 0.4, 0.16); fx('💕', sp.x, sp.y - sp.h - 30, F, 2);
      setTimeout(() => { C.st = 2; keep(); trail(); catShow(); paint(); pop(note); }, 420);
    });
  }

  // ----- Was sie trägt, hängt an der Figur (wie die Tüte vom Bäcker); ❗ zeigen, wo ein Auftrag wartet; ein neuer Spieltag bringt neue Aufträge
  let dayKey = today();
  const sync = () => {
    const hold = !G.use && !G.sit && !(typeof tnSeat !== 'undefined' && tnSeat), wk = typeof shown !== 'undefined' && shown !== 'girl_1';
    const pOn = Q.par.st === 1 && hold, cOn = Q.cat.st === 2 && hold;
    par.style.display = pOn ? 'block' : 'none'; if (pOn) { par.lastChild.textContent = Q.par.to; par.classList.toggle('walk', wk); }
    arm.style.display = cOn ? 'block' : 'none'; if (cOn) arm.classList.toggle('walk', wk); arm.classList.toggle('up', pOn && cOn);
    if (pbang) pbang.style.display = Q.par.st === 0 ? '' : 'none'; if (dbang) dbang.style.display = Q.par.st === 0 ? '' : 'none';
    const t = today(); if (t !== dayKey) { dayKey = t; const a = fresh('par', 2), b = fresh('cat', 3); if (a || b) { keep(); if (woman) woman.stay = false; trail(); catShow(); paint(); } }
  };
  trail(); catShow(); paint(); sync(); setInterval(sync, 250);
  window.__x37 = { Q, HN, BELL, SPOT, numOf, today, hid: () => hid, woman: () => woman, WX, re: () => { trail(); catShow(); paint(); sync(); } };
})();
