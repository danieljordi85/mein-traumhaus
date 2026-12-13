'use strict';
// ---------- Fragen statt Überraschungen ----------
// Bett: ein Tipp aufs Bett legt sie nicht mehr sofort hin, zuerst kommt die Frage "Möchtest du schlafen gehen?".
// Kleiderschrank: "Zurück" mit einem neu gewählten Look fragt, ob sie ihn anziehen möchte (sonst dachte sie, er sei schon an).
(() => {
  const box = $('div', 'askbox', stage);
  box.innerHTML = '<div class="ask-card"><div class="ask-pic"></div><div class="ask-q"></div><div class="ask-row"><div class="ask-b no"><span></span><small></small></div><div class="ask-b yes"><span></span><small></small></div></div></div>';
  const pic = box.querySelector('.ask-pic'), q = box.querySelector('.ask-q'), bNo = box.querySelector('.no'), bYes = box.querySelector('.yes');
  let cb = null, tm = 0, t0 = 0;
  function done(v) { if (!cb) return; const c = cb; cb = null; clearTimeout(tm); box.classList.remove('on'); c(v); }
  // o = { pic: Text oder Element, q, yes: [Zeichen, Wort], no: [Zeichen, Wort], then(v): true = ja, false = nein, null = daneben getippt oder gewartet, ms }
  function ask(o) {
    if (cb) done(null);
    pic.innerHTML = ''; if (typeof o.pic === 'string') pic.textContent = o.pic; else if (o.pic) pic.appendChild(o.pic);
    q.textContent = o.q; bYes.firstChild.textContent = o.yes[0]; bYes.lastChild.textContent = o.yes[1]; bNo.firstChild.textContent = o.no[0]; bNo.lastChild.textContent = o.no[1];
    cb = o.then; t0 = performance.now(); box.classList.add('on'); clearTimeout(tm); if (o.ms) tm = setTimeout(() => done(null), o.ms);
    tone(784, 0.1, 'sine', 0.06); tone(988, 0.14, 'sine', 0.06, 0.11); if (typeof voPlay === 'function') setTimeout(() => { if (cb) voPlay(o.q); }, 350);
  }
  const late = () => performance.now() - t0 > 450;   // ein Doppeltipp auf das Bett soll die Frage nicht gleich beantworten
  box.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (e.target === box && late()) done(null); });
  bYes.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (late()) done(true); });
  bNo.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (late()) done(false); });

  // ----- Bett
  const use0 = ACT.use;
  ACT.use = (x, el) => {
    if (el.dataset.fx !== 'sleep' || G.use === el) return use0(x, el);
    return walkTo(x + (+el.dataset.off), 660, () => {
      G.face = 1;
      ask({ pic: '🛏️', q: 'Möchtest du schlafen gehen?', yes: ['🌙', 'Ja'], no: ['✕', 'Nein'], ms: 12000, then: (v) => {
        if (!v) return;
        const X = window.__x20;                                   /* zuerst der Pyjama (extra20.js), dann legt sie sich hin */
        if (X && X.pyj && X.pyj(true)) setTimeout(() => { if (!G.use && !(typeof XO !== 'undefined' && XO)) use0(x, el); }, 600); else use0(x, el);
      } });
    });
  };

  // ----- Kleiderschrank
  { const out0 = ACT.outfit; if (out0) ACT.outfit = (x) => walkTo(x + 150, 700, () => { const X = window.__x20; if (X && X.pyjOn && X.pyjOn()) X.pyj(false); out0(x); }); }   /* nachts am Schrank: der Pyjama von der Nacht ist wieder aus, sie sieht ihr gewähltes Kleid */
  const wd = document.getElementById('wdv');
  if (wd) wd.addEventListener('pointerdown', (e) => {
    if (!e.target.closest || !e.target.closest('.xv-x') || XO !== 'outfit') return;
    const look = WD.find((w) => w[0] === wdSel); if (!look) return;
    const changed = wdSel !== (typeof wdCur === 'function' ? wdCur() : OUT) || wdCol !== cloIdx(), need = look[2], mine = ownHas('o' + wdSel, need), can = starCount >= need;
    if (!changed || (!mine && !can)) return;                     // nichts gewählt, oder sie kann es noch nicht kaufen: einfach zurück
    e.stopPropagation();
    const fig = wd.querySelector('.wd-fig'), k = 0.36, wrap = document.createElement('div'), cl = fig.cloneNode(true);
    wrap.className = 'ask-fig'; wrap.style.width = fig.offsetWidth * k + 'px'; wrap.style.height = fig.offsetHeight * k + 'px'; cl.style.transform = 'scale(' + k + ')'; cl.style.transformOrigin = '0 0'; cl.style.position = 'absolute'; cl.style.left = '0'; cl.style.top = '0'; cl.style.margin = '0'; wrap.appendChild(cl);
    ask({ pic: wrap, q: mine ? 'Möchtest du das anziehen?' : 'Möchtest du das kaufen und anziehen?', yes: mine ? ['✓', 'Anziehen'] : ['🛍️', need + ' ⭐'], no: ['✕', 'Nein'],
      then: (v) => { if (XO !== 'outfit') return; if (v) wd.querySelector('.wd-ok').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); else if (v === false) closeX(); } });
  }, true);
  window.__x41 = { ask, open: () => !!cb, done };
})();

// ---------- Sterne für Hausarbeiten: jede Arbeit gibt nur einmal pro Spieltag Sterne (Daniel 10.12.: nicht 20 mal waschen für 20 mal Sterne) ----------
// Danach kann sie die Arbeit weiter machen, aber ohne Sterne; oben steht dann "Für heute erledigt". Nach dem Schlafen (neuer Tag) gibt es wieder Sterne.
(() => {
  const today = () => (TN.day && TN.day.n) || 1;
  const J = () => { if (!TN.job || TN.job.d !== today()) TN.job = { d: today(), done: {} }; return TN.job; };
  const paid = (k) => !!J().done[k];
  window.jobPaid = paid;
  window.jobPay = (k) => { if (paid(k)) return false; J().done[k] = 1; tnSave(); return true; };   // true = heute zum ersten Mal: Sterne geben
  const where = () => (typeof CK !== 'undefined' && CK ? 'cook' : (typeof XO !== 'undefined' && XO) || null);
  const add0 = addStars;
  addStars = function (n, host, el) {
    const k = where(); if (!k || window.jobPay(k)) return add0(n, host, el);
    // heute schon bezahlt: Ergebnis ohne Sterne (die Sterne aus dem Satz nehmen, ruhiger Ton)
    if (host) host.querySelectorAll('*').forEach((e) => { if (!e.children.length && !e.classList.contains('xv-stars') && /⭐/.test(e.textContent)) e.textContent = e.textContent.replace(/\s*⭐+/g, ''); });
    doneCount++; if (typeof calmTone === 'function') calmTone();
  };
  // Hinweis, solange sie in einer heute schon bezahlten Arbeit ist
  const chip = $('div', 'job-done', stage); chip.textContent = '✓ Für heute erledigt';
  setInterval(() => { const k = where(), on = !!k && paid(k) && PAYS[k] === 1; if (chip.classList.contains('on') !== on) chip.classList.toggle('on', on); }, 400);
  const PAYS = { cook: 1, table: 1, teeth: 1, wash: 1, drawer: 1, aqua: 1, water: 1, kasse: 1 };   // Ansichten, die Sterne geben (nur dort zeigt sich der Hinweis)
  window.__job = { J, paid, where, PAYS };
})();

// ---------- Strasse: Türen leichter treffen ----------
// 1. Der Hund fängt draussen keinen Tipp mehr ab, wenn er vor etwas Antippbarem steht (Daniel 10.12.: nach der Busfahrt stand er vor der Schultüre, der Tipp ging auf den Hund).
// 2. Um jede Türe liegt eine grössere Tippfläche (die Türe selbst bleibt, wie sie ist): man muss nicht genau die Türe treffen.
(() => {
  const S = window.ST; if (!S || !S.FL) return;
  S.FL.querySelectorAll('.st-door').forEach((d) => {
    const h = d.parentElement, pc = (v) => parseFloat(v) || 0, l = pc(d.style.left), t = pc(d.style.top), w = pc(d.style.width), hh = pc(d.style.height);
    if (!w || !hh || !/^(stin|stbell|sthome|stshut)$/.test(d.dataset.act || '')) return;
    const z = document.createElement('div'); z.className = 'st-hit'; const place = d.dataset.act === 'stin';   // Orte zum Hineingehen (Schule, Laden, Bäckerei ...): das ganze Haus unten zählt; Wohnhäuser mit Klingel: nur etwas mehr als die Türe
    const home = d.dataset.act === 'sthome', nl = place || home ? 3 : 6, nr = place || home ? 97 : 94, nt = place || home ? Math.min(t, 10) : Math.min(t, 16);   /* Daniel 10.12. + Tester (Türe war nur 13 bis 30 Prozent der Hausfläche): das GANZE Haus zählt, bei Wohnhäusern klingelt sie dann */
    z.style.cssText = `left:${nl}%;top:${nt}%;width:${nr - nl}%;height:${t + hh - nt}%`; z.dataset.act = 'sthit'; z.dataset.x = d.dataset.x; z.door = d; h.insertBefore(z, d);
  });
  ACT.sthit = (x, el) => { const d = el.door; if (d && ACT[d.dataset.act]) ACT[d.dataset.act](+d.dataset.x, d); };
  setInterval(() => {
    let pass = false;
    if (G.f >= 11 && floors[G.f]) { const r = dog.getBoundingClientRect(); if (r.width) floors[G.f].querySelectorAll('[data-act]').forEach((e) => { if (pass || e === dog || dog.contains(e)) return; const q = e.getBoundingClientRect(); if (q.width && r.left < q.right - 6 && r.right > q.left + 6 && r.top < q.bottom - 6 && r.bottom > q.top + 6) pass = true; }); }
    const v = pass ? 'none' : ''; if (dog.style.pointerEvents !== v) dog.style.pointerEvents = v;
  }, 250);
})();

// ===== 4. Tippfläche = das Bild, nicht sein Rechteck (Daniel 10.12.: "in der Nähe vom Bett" ging sie schlafen; Tester: bis 69 % leere Fläche lösten aus) =====
// Bei grossen Bild-Dingen zählt ein Tipp nur, wenn er im Umriss des Bildes liegt (Zeile ODER Spalte zwischen zwei deckenden Pixeln,
// so zählt auch die Luft IN einer Schaukel oder Leiter). Liegt er daneben, gilt er dem Ding dahinter oder dem Boden.
// Kleine Dinge (Blume, Biene, Knopf), reine Tipp-Zonen und alles ohne Bild bleiben grosszügig wie bisher. Bei jedem Fehler gilt das alte Verhalten.
(() => {
  const MASK = {}, MW = 96, TOL = 22, SMALL = 14000, EDGE = 110;
  const maskOf = (im) => {
    const k = im.currentSrc || im.src; if (!k) return null; if (k in MASK) return MASK[k];
    if (!im.complete || !im.naturalWidth) return null;   // noch nicht geladen: nicht merken, alt verhalten
    let m = null;
    try {
      const s = MW / Math.max(im.naturalWidth, im.naturalHeight), w = Math.max(4, Math.round(im.naturalWidth * s)), h = Math.max(4, Math.round(im.naturalHeight * s));
      const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.drawImage(im, 0, 0, w, h);
      const d = g.getImageData(0, 0, w, h).data, r0 = new Int16Array(h).fill(-1), r1 = new Int16Array(h).fill(-1), c0 = new Int16Array(w).fill(-1), c1 = new Int16Array(w).fill(-1); let n = 0;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 40) { n++; if (r0[y] < 0) r0[y] = x; r1[y] = x; if (c0[x] < 0) c0[x] = y; c1[x] = y; }
      m = n > 8 ? { w, h, r0, r1, c0, c1, full: n > w * h * 0.93 } : null;   // fast leeres Bild: nicht beurteilen
    } catch (_) { m = null; }
    MASK[k] = m; return m;
  };
  const seen = (e) => { const cs = getComputedStyle(e); return cs.display !== 'none' && cs.visibility !== 'hidden' && +cs.opacity > 0.05; };
  const inImg = (im, cx, cy) => {   // true = im Umriss, false = daneben, null = nicht beurteilbar
    const r = im.getBoundingClientRect(); if (r.width < 8 || r.height < 8) return null;
    const cs = getComputedStyle(im); if (cs.objectFit && cs.objectFit !== 'fill') return null;
    if (Math.abs(r.width / r.height - im.naturalWidth / im.naturalHeight) > 0.04 * (r.width / r.height)) return null;   // zugeschnitten oder verzerrt
    const m = maskOf(im); if (!m) return null; if (m.full) return true;
    let u = (cx - r.left) / r.width; const v = (cy - r.top) / r.height; if (u < 0 || u > 1 || v < 0 || v > 1) return false;
    if (/^matrix\(-/.test(cs.transform || '')) u = 1 - u;   // gespiegelt
    const x = Math.min(m.w - 1, Math.floor(u * m.w)), y = Math.min(m.h - 1, Math.floor(v * m.h)), tx = TOL * m.w / r.width, ty = TOL * m.h / r.height;
    const row = m.r0[y] >= 0 && x >= m.r0[y] - tx && x <= m.r1[y] + tx, col = m.c0[x] >= 0 && y >= m.c0[x] - ty && y <= m.c1[x] + ty;
    return row || col;
  };
  const solid = (a, cx, cy) => {
    const r = a.getBoundingClientRect(); if (r.width * r.height < SMALL) return true;
    if (a.dataset.act === 'sthit' || a.classList.contains('st-door')) return true;
    const imgs = a.tagName === 'IMG' ? [a] : [...a.querySelectorAll('img')]; if (!imgs.length) return true;
    if (a.tagName !== 'IMG') { const cs = getComputedStyle(a); if (cs.backgroundImage !== 'none' || !/rgba\(0, 0, 0, 0\)|transparent/.test(cs.backgroundColor)) return true;
      for (const c of a.children) if (c.tagName !== 'IMG' && c.offsetWidth > 0 && seen(c) && (c.textContent.trim() || getComputedStyle(c).backgroundImage !== 'none')) return true; }
    let judged = false;
    for (const im of imgs) { if (!seen(im)) continue; const q = inImg(im, cx, cy); if (q === null) return true; judged = true; if (q) return true; }
    return !judged;
  };
  window.tapAct = (t, cx, cy) => {
    const first = t && t.closest ? t.closest('[data-act]') : null;
    try {
      if (!first || cx === undefined) return first;
      /* Strasse und Park: ganz am Bildrand heisst ein Tipp "dorthin laufen", auch wenn dort ein Baum, eine Blume oder ein Haus steht
         (Blindtest Runde 2: Gehen-Tipps am Rand öffneten ungewollt Linde, Gänseblümchen, Laden). Am Ende der Welt gilt das nicht, dort kommt nichts mehr näher. */
      if ((G.f === 11 || G.f === 12) && !(typeof XO !== 'undefined' && XO) && floors[G.f].contains(first)) {
        const r = stage.getBoundingClientRect(), u = (cx - r.left) / r.width * 1024, mx = typeof maxX === 'function' ? maxX(G.f) : 0;
        if ((u > 1024 - EDGE && camX < mx - 1024 - 8) || (u < EDGE && camX > 8)) return null;
      }
      let a = first; const skip = [];
      for (let i = 0; a && i < 6; i++) {
        if (solid(a, cx, cy)) return a;
        skip.push(a);
        const nx = document.elementsFromPoint(cx, cy).find((e) => e !== stage && stage.contains(e) && !skip.some((s) => s === e || s.contains(e)));
        a = nx ? nx.closest('[data-act]') : null; if (a && skip.includes(a)) a = null;
      }
      return a || null;
    } catch (_) { return first; }
  };
  window.__tap = { solid, inImg, MASK };
})();
