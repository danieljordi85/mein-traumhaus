'use strict';
// ---------- Stadt, Schritt 5: Polizei mit Fundbüro (Etage 17) ----------
// Im Regal hinter dem Schalter liegen sechs Fundsachen. Leute kommen an den Schalter; in ihrer Sprechblase steht, was sie suchen.
// Das Kind LIEST selbst (die Bitte wird nicht vorgelesen) und tippt die Sache im Regal an: die Polizistin holt sie und legt sie auf den
// Schalter. Stimmt sie, nimmt die Person sie mit und geht; stimmt sie nicht, steht unter der Sache kurz ihr Name ("der Hut"): so sieht
// das Kind selbst, was es genommen hat (Selbstkontrolle, verrät die richtige Sache nicht). Kein Fehlerton, keine Sterne (Lernen).
// Stufe 1: "Ich suche meinen Schirm." Stufe 2: ein Satz, der die Sache beschreibt. Stufe 3: eine kleine Geschichte. Jeden Spieltag neu.
// Baukasten (Türe, Schild, Hund, Sprechblase) kommt aus extra32.js: window.__x32.FW.
if (window.ST && window.__x32 && window.__x32.FW && MAN.in_police && MAN.pz_i0 && MAN.tn_ev_police && floors[17]) (function () {
  const S = window.ST, FW = window.__x32.FW, F = 17, FL = floors[F], here = () => G.f === F, bell = S.bell;
  FW.KEYS[F] = 'police';
  FW.place('police', F, 520, 866);                                   // das Schild "Stadt" steht rechts: links kommen die Leute herein
  const IT = [
    ['der Schirm', 'Ich suche meinen Schirm.', 'Er hält mich trocken, wenn es regnet.', 'Wenn es regnet, spanne ich ihn auf. So bleibe ich trocken.'],
    ['der Teddy', 'Ich suche meinen Teddy.', 'Er ist weich und hat zwei runde Ohren.', 'Jemand kann ohne ihn nicht einschlafen. Er ist weich und braun.'],
    ['der Hut', 'Ich suche meinen Hut.', 'Ich trage ihn im Sommer auf dem Kopf.', 'Im Sommer scheint die Sonne heiss. Dann schützt er meinen Kopf.'],
    ['die Schlüssel', 'Ich suche meine Schlüssel.', 'Damit öffne ich meine Türe.', 'Ich stehe vor meinem Haus und komme nicht hinein.'],
    ['der Schal', 'Ich suche meinen Schal.', 'Er ist lang und wärmt meinen Hals.', 'Im Winter wickle ich ihn um meinen Hals. Er hat Fransen.'],
    ['der Handschuh', 'Ich suche meinen Handschuh.', 'Er wärmt meine Hand.', 'Ich habe zwei davon, aber einer ist weg. Sie wärmen meine Hände.'],
  ];
  const HELLO = 'Hallo! Hilfst du mir im Fundbüro?', DONE = 'Danke! Alle haben ihre Sachen wieder.';
  // Wer kommt: [Figur, Grösse]. WHO[Sache] = wer danach fragen darf: niemand sucht, was er gerade trägt (Hut auf dem Kopf, Schal um den Hals).
  const PPL = WINTER ? { a: ['tn_p6w', 440], b: ['tn_p7w', 424], c: ['tn_p8w', 318], d: ['tn_p9w', 420] } : { a: ['tn_p1', 440], b: ['tn_p2', 405], c: ['tn_p3', 352], d: ['tn_p5', 418] };
  const WHO = (WINTER ? ['abcd', 'abcd', 'abc', 'abcd', 'c', 'b'] : ['abcd', 'abcd', 'abc', 'abcd', 'abcd', 'abcd']).map((w) => w.split('').filter((k) => MAN[PPL[k][0] + '_0']));
  const PWX = 915, CX = 232, CY = 704, TX = 672, TY = 418, GX = 470;   // Polizistin, Kundin, Platz auf dem Schalter, Platz des Kindes
  MAXW[F] = 1024;                                                    // das Bild bleibt stehen: links die Leute und ihre Sprechblase, rechts die Polizistin, alles immer im Blick
  // ----- Zustand: jeden Spieltag liegen wieder sechs Sachen im Regal
  const today = () => 'g' + ((TN.day && TN.day.n) || 1);
  if (!TN.pol) TN.pol = { d: '', ord: [], n: 0, days: 0 };
  const P = TN.pol;
  const fresh = () => { if (P.d === today()) return false; if (P.d && P.n >= 6) P.days = (P.days || 0) + 1; P.d = today(); P.n = 0; P.ord = [0, 1, 2, 3, 4, 5].sort(() => Math.random() - 0.5); P.lv = [0, 1, 2, 3, 4, 5].map(() => (P.days >= 3 ? 2 + Math.floor(Math.random() * 2) : 1 + Math.min(2, P.days || 0))); tnSave(); return true; };
  fresh();
  // ----- Regal, Polizistin, Vordergrund
  const items = IT.map((t, i) => {
    const m = MAN['pz_i' + i], e = $('img', 'pz-it', FL); e.src = 'img/pz_i' + i + '.webp'; e.style.cssText = `left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.h}px`;
    const z = $('div', 'po-zone', FL); const zt = Math.min(m.cy - 62, m.y - 4), zb = Math.max(m.cy + 56, m.y + m.h + 4); z.style.cssText = `left:${m.cx - 82}px;top:${zt}px;width:164px;height:${zb - zt}px`; z.dataset.act = 'pzit'; z.dataset.x = i;
    return { e, z, m, i };
  });
  const pw = sp(F, 'tn_ev_police', PWX, 580, 430, { z: 300 }); pw.classList.add('pz-pw'); pw.style.clipPath = 'inset(0 0 43% 0)';   // sie steht hinter dem Schalter
  if (MAN.pz_fg) { const g = $('img', 'pz-fg', FL), m = MAN.pz_fg; g.src = 'img/pz_fg.webp'; g.style.cssText = `left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.h}px`; }
  const pwz = $('div', 'po-zone', FL); pwz.style.cssText = `left:${PWX - 70}px;top:150px;width:140px;height:240px`; pwz.dataset.act = 'pzpw'; pwz.dataset.x = PWX;
  const name = $('div', 'pz-name', FL), tick = $('div', 'pz-tick', FL); tick.textContent = '✓';
  const shelf = () => { items.forEach((it) => { const gone = P.ord.indexOf(it.i) < P.n; it.e.style.display = gone ? 'none' : 'block'; it.z.style.display = gone ? 'none' : 'block'; }); tick.classList.toggle('on', P.n >= 6); };
  // ----- Die Leute: sie kommen von links herein, bleiben am Schalter stehen und gehen mit ihrer Sache wieder
  let C = null, BUSY = false, runId = 0, lastK = '';
  const bub = $('div', 'pz-bub', FL);
  const mk = (kind, hh) => {
    const el = $('div', 'pz-cu', FL), ims = [], sc = hh / 430;
    for (let i = 0; i < 4; i++) { const m = MAN[kind + '_' + i], im = $('img', '', el); im.src = 'img/' + kind + '_' + i + '.webp'; im.style.cssText = `width:${m.w * sc}px;height:${m.h * sc}px;left:${-m.ax * m.w * sc}px;bottom:0;display:${i ? 'none' : 'block'}`; ims.push(im); }
    const c = { el, ims, x: -100, dir: 1, fr: 0, hh, kind }; el.style.top = CY + 'px'; el.style.zIndex = CY; el.dataset.act = 'pzcu'; el.dataset.x = CX + 170; put(c); return c;
  };
  const put = (c) => { c.el.style.left = c.x + 'px'; c.el.style.transform = `scaleX(${c.dir})`; };
  const frame = (c, k) => { if (c.fr === k) return; c.ims[c.fr].style.display = 'none'; c.ims[k].style.display = 'block'; c.fr = k; };
  const go = (c, to, then) => {                                      // gehen mit Schritt-Bildern
    const id = runId, d = to > c.x ? 1 : -1; c.dir = d; let last = performance.now(), dist = 0;
    const step = (now) => {                                          // die Zeit des ersten Bildes kann vor dem Start liegen: dt nie negativ
      if (id !== runId || !c.el.isConnected) return; const dt = Math.max(0, Math.min(0.05, (now - last) / 1000)); last = now; c.x += d * 190 * dt; dist += 190 * dt;
      if ((to - c.x) * d <= 0) { c.x = to; frame(c, 1); put(c); if (then) then(); return; }
      frame(c, Math.floor(dist / 30) % 4); put(c); requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const ask = () => { if (P.n >= 6) return; FW.hush(); const i = P.ord[P.n], t = IT[i][P.lv[P.n] || 1]; bub.textContent = t; bub.classList.add('on'); FW.pop(bub); };
  const quiet = () => { bub.classList.remove('on'); name.classList.remove('on'); };
  function come() {                                                  // die nächste Person kommt herein
    if (C || P.n >= 6 || !here()) return; const id = ++runId;
    const i = P.ord[P.n], w = WHO[i]; let k = w[(P.n + (P.days || 0)) % w.length]; if (k === lastK && w.length > 1) k = w[(w.indexOf(k) + 1) % w.length]; lastK = k;
    C = mk(PPL[k][0], PPL[k][1]); C.i = i; C.ok = false;
    bell(659, 0.03, 0.35); go(C, CX, () => { if (id !== runId) return; C.dir = 1; put(C); C.ok = true; ask(); });
  }
  const clear = () => { runId++; if (C) { C.el.remove(); C = null; } quiet(); BUSY = false; items.forEach((it) => { it.e.classList.remove('mv', 'top'); home(it); }); pw.style.transform = ''; shelf(); };
  const home = (it) => { if (it.e.parentNode !== FL) FL.appendChild(it.e); it.e.classList.remove('mv', 'top'); it.e.style.transform = ''; it.e.style.left = it.m.x + 'px'; it.e.style.top = it.m.y + 'px'; };
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const pwTo = (x) => { pw.style.transform = `translateX(${x - PWX}px)`; };
  // ----- Eine Sache antippen: die Polizistin holt sie und legt sie auf den Schalter
  ACT.pzit = (i) => {
    if (BUSY || G.busy || (typeof XO !== 'undefined' && XO) || !C || !C.ok) { if (!C && P.n < 6 && !BUSY) FW.pop(pw); return; }
    const it = items[i], id = runId, c = C;
    walkTo(GX, 700, async () => {                                    // erst wenn sie am Schalter steht, geht es los (ein Tipp woandershin bricht nur das Hingehen ab)
      if (id !== runId || BUSY || C !== c || !c.ok || !here()) return; BUSY = true; name.classList.remove('on'); G.face = -1;
      pwTo(it.m.cx + 76); await wait(560); if (id !== runId) return;                         // sie geht zum Fach
      it.e.classList.add('mv', 'top'); it.e.style.transform = 'scale(.8)'; it.e.style.left = TX - it.m.w / 2 + 'px'; it.e.style.top = TY - it.m.h * 0.9 + 'px'; pwTo(TX + 96); bell(440, 0.025, 0.25);
      await wait(620); if (id !== runId) return;                                             // die Sache liegt auf dem Schalter
      if (i === c.i) {                                               // richtig: die Person nimmt ihre Sache und geht
        c.ok = false; bub.textContent = 'Danke!'; FW.pop(bub); bell(523, 0.03, 0.35); bell(659, 0.03, 0.45, 0.14); fx('💗', CX, CY - c.hh - 20, F, 2);
        const hy = -c.hh * 0.4;
        await wait(350); if (id !== runId) return; it.e.style.left = CX + 40 - it.m.w / 2 + 'px'; it.e.style.top = CY + hy - it.m.h / 2 + 'px'; pwTo(PWX);
        await wait(560); if (id !== runId) return;
        it.e.classList.remove('mv'); c.el.appendChild(it.e); it.e.style.left = 40 - it.m.w / 2 + 'px'; it.e.style.top = hy - it.m.h / 2 + 'px';
        P.n++; tnSave(); await wait(450); if (id !== runId) return; quiet();
        go(c, -120, () => { home(it); c.el.remove(); if (C === c) C = null; BUSY = false; shelf();
          if (P.n >= 6) { setTimeout(() => { if (here()) { FW.say(F, 858, 150, DONE); fx('✨', 580, 200, F, 4); } }, 400); } else setTimeout(come, 500); });
      } else {                                                       // nicht die gesuchte Sache: ihr Name steht darunter, dann kommt sie zurück ins Regal
        name.textContent = IT[i][0]; name.style.left = TX + 'px'; name.style.top = TY + 16 + 'px'; name.classList.add('on'); c.el.classList.remove('no'); void c.el.offsetWidth; c.el.classList.add('no'); FW.pop(bub);
        await wait(2400); if (id !== runId) return; name.classList.remove('on');
        it.e.style.transform = ''; it.e.style.left = it.m.x + 'px'; it.e.style.top = it.m.y + 'px'; pwTo(it.m.cx + 76); await wait(600); if (id !== runId) return;
        it.e.classList.remove('mv', 'top'); pwTo(PWX); await wait(420); BUSY = false;
      }
    });
  };
  ACT.pzcu = () => { if (C && C.ok && !BUSY) ask(); };                // die Person antippen: die Blase wippt nochmals
  ACT.pzpw = () => { if (BUSY || G.busy) return; if (P.n >= 6) FW.say(F, 858, 150, DONE); else if (!C) { FW.say(F, 858, 150, HELLO); setTimeout(come, 1200); } else FW.pop(bub); };
  FW.onIn.police = () => { clear(); fresh(); shelf(); setTimeout(() => { if (!here() || (typeof XO !== 'undefined' && XO)) return; FW.say(F, 858, 150, P.n >= 6 ? DONE : HELLO); if (P.n < 6) setTimeout(come, 1700); }, 600); };
  // weg aus dem Raum: die Person wartet nicht ewig (beim nächsten Besuch kommt sie wieder herein); neuer Spieltag: neue Fundsachen
  let was = here();
  setInterval(() => { const h = here(); if (was && !h) clear(); if (h && !was && !C) { /* onIn macht den Rest */ } was = h; if (!h && fresh()) shelf(); }, 500);
  shelf();
  if (here()) setTimeout(() => { if (here() && !C && P.n < 6) come(); }, 1200);   // neu geladen im Fundbüro
  window.__x33 = { P, IT, items, cur: () => (C ? { i: C.i, ok: C.ok, x: Math.round(C.x), text: bub.textContent, on: bub.classList.contains('on') } : null), busy: () => BUSY, name: () => (name.classList.contains('on') ? name.textContent : ''), come, today };
})();
