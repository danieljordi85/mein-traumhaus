'use strict';
// ---------- Stadt, Schritt 5: neue Orte an der Strasse (je ein Raum, Etagen 13 bis 18) ----------
// Allgemein: Türe an der Strasse führt hinein, das Schild "Stadt" wieder hinaus vor das Haus. Der Hund wartet draussen.
// Bäckerei (13): Znüni aus der Vitrine aussuchen (zählen), an der Kasse zusammenzählen, mit einer Note bezahlen
// und das Rückgeld ausrechnen (Zahlen eintippen). Danach trägt sie die Papiertüte in der Hand und kann das Znüni essen
// (Tüte antippen oder auf eine Bank sitzen). Lernen und Spiel: keine Sterne, kein Fehlerton, das Ergebnis ist sichtbar.
if (window.ST && MAN.in_bakery && floors[13]) (function () {
  const S = window.ST, bell = S.bell;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const VET_ON = true;                                           // Tierarzt: erst offen, wenn der Kinder-Test ihn freigibt (dann true)
  const KEYS = { 13: 'bakery', 14: 'library', 15: 'post', 16: 'vet' };                                    // gebaute Orte: Etage -> Türe
  const hG = () => 335 * (0.9 + (G.y - 640) / 110 * 0.14) * (G.scale || 1);
  const pop = (el) => { el.classList.remove('boing'); void el.offsetWidth; el.classList.add('boing'); };
  // Sprechblase (die Stimme liest den Text, wenn es den Satz gibt)
  let sayEl = null, sayT = 0;
  const hush = () => { if (sayEl) { sayEl.remove(); sayEl = null; } clearTimeout(sayT); };
  const say = (f, x, y, text, me, ms) => { hush(); sayEl = $('div', 'ev-say' + (me ? ' me' : ''), floors[f]); sayEl.style.left = x + 'px'; sayEl.style.top = y + 'px'; sayEl.textContent = text; sayT = setTimeout(hush, ms || 4200);
    const r = sayEl.getBoundingClientRect(), st = stage.getBoundingClientRect(), k = st.width / 1024 || 1, over = (r.right - st.right) / k + 10, under = (st.left - r.left) / k + 10;   // die Blase bleibt ganz im Bild
    if (over > 0) sayEl.style.left = x - over + 'px'; else if (under > 0) sayEl.style.left = x + under + 'px'; };

  // ----- Hinein und hinaus
  const onIn = {};
  // Hinaus geht es durch eine echte Türe am Raumrand (Tester Runde 22: ein Strassenschild "Stadt" mitten im Laden ist komisch).
  // Sie kommt auch durch diese Türe herein und geht dann ein paar Schritte in den Raum. Steht rechts jemand, ist die Türe links, und umgekehrt.
  const DSIDE = { 14: 'r', 15: 'r', 16: 'r' };
  function plDoor(f, right, cam) {                                  /* cam: linker Bildrand bei fester Kamera. Türe in der Seitenwand: extra21.js plExit */
    const dx = right ? maxX(f) - 76 : (cam || 0) + 76, t = plExit(f, right, cam, 'town2', dx, f === 18);
    if (!cam && maxX(f) > 1024 && maxX(f) < 1400) { const o = { f, right, el: t.parentNode, tap: t }; FOLLOW.push(o); plFit(o); }
    return dx;
  }
  /* Runde 24: In den Räumen mit freier Kamera (1152 breit, Bild 1024) rutschte die Türe aus dem Bild, sobald sie auf der anderen Seite stand.
     Jetzt bleibt die Seitenwand am Bildrand: steht sie nahe, ist die Wand voll breit an der Raumkante; fährt die Kamera weg, wird die Wand schmaler (wie schräg gesehen), die Türe bleibt sichtbar und tippbar. */
  const FOLLOW = [], PW = 132;
  function plFit(o) {
    const span = maxX(o.f) - 1024, c = Math.max(0, Math.min(span, G.f === o.f ? camX : (o.right ? span : 0))), far = o.right ? 1 - c / span : c / span, k = Math.round((1 - 0.58 * far) * 1000) / 1000;
    if (o.k === k && o.c === c) return; o.k = k; o.c = c;
    o.el.style.transformOrigin = '0 0'; o.el.style.left = (o.right ? c + 1024 - PW * k : c) + 'px';
    o.el.style.transform = o.right ? `translateX(${PW * k}px) scaleX(${-k})` : `scaleX(${k})`;
    o.tap.style.width = Math.round(Math.max(118, 80 / k)) + 'px';
  }
  (function fol() { FOLLOW.forEach((o) => { if (G.f === o.f) plFit(o); }); requestAnimationFrame(fol); })();
  function place(key, f, x0, sl = 22) {                             // sl: früher der Platz des Schilds, wird nicht mehr gebraucht
    const right = DSIDE[f] === 'r', dx = plDoor(f, right, f >= 18 ? 64 : 0);   /* Feuerwehr und Freunde: feste Kamera bei 64 */
    S.BACK[f] = key; S.PLACE[key] = () => tnGo(f, dx, () => { G.face = right ? -1 : 1; if (Math.abs(x0 - dx) > 40) walkTo(x0, G.y); if (onIn[key]) onIn[key](); });
    const d = [...S.FL.querySelectorAll('.st-door')].find((e) => e.dataset.k === key);
    if (d) { d.dataset.act = 'stin'; const s = d.querySelector('.st-soon'); if (s) s.remove(); }
    if (WINTER) floors[f].querySelectorAll('.panel img').forEach((im) => { const n = (im.getAttribute('src').match(/img\/(.*)\.jpg/) || [])[1]; if (n && MAN[n + '_w']) im.src = 'img/' + n + '_w.jpg'; });   // draussen liegt Schnee: auch der Blick durchs Fenster ist verschneit (process37.py)
  }
  window.plDog = () => {                                            // der Hund wartet vor der Türe (auf der Strasse)
    const k = KEYS[G.f]; D.goal = null; dog.style.opacity = 1; dhDog.style.opacity = 0;
    if (G.f === 16) { D.f = 16; floors[16].appendChild(dog); D.x = G.x - 120; D.y = 712; return; }   // zum Tierarzt kommt er mit hinein
    if (D.f !== S.F || dog.parentNode !== S.FL) { D.f = S.F; S.FL.appendChild(dog); }
    D.x = (S.DOOR[k] || 5320) - 96; D.y = 440; D.goal = { x: D.x, y: D.y };   // er bleibt dort sitzen, bis sie wieder herauskommt
  };
  if (KEYS[G.f]) window.plDog();                 // neu geladen mitten in einem Ort
  window.addEventListener('load', () => { if (G.f >= 13 && G.f <= 18 && !(typeof XO !== 'undefined' && XO)) window.plDog(); });   /* nur bis zur Feuerwehr (18): in die Zimmer der Freunde (19 bis 21) kommt der Hund mit hinein (extra40.js), Runde 24 */   /* Polizei, Feuerwehr und die Freunde-Zimmer melden sich erst in späteren Skripten an: nach dem Laden noch einmal (sonst stand der Hund nach Neuladen im Raum) */

  // ===================== Bäckerei =====================
  const F = 13, FL = floors[F], C = MAN.bk_counter;
  place('bakery', F, 215, 600);                                    // das Schild steht dort, wo es immer im Bild ist (der Raum ist breiter als das Bild)
  if (!TN.bak) TN.bak = { bag: null, n: 0 };
  const BK = TN.bak;
  const FOOD = [['Bułka', 1], ['Precel', 2], ['Rogalik', 2], ['Jabłko', 1], ['Ciasto', 3], ['Kanapka', 4]];   // Name, Preis in Franken
  const baker = sp(F, 'tn_w_baker', 716, 566, 470, { z: 300 }); baker.style.clipPath = 'inset(0 0 34% 0)';   // hinter der Theke: Beine und Schuhe sieht man nicht
  sp(F, 'bk_counter', C.x + C.w / 2, C.y + C.h, C.h, { z: 560 });   // die Theke steht vor der Bäckerin
  const BX = (i) => 348 + i * 97;                                   // sechs Fächer in der Vitrine
  const pic = (i, h) => { const m = MAN['bk_f' + i], e = document.createElement('img'); e.src = 'img/bk_f' + i + '.webp'; e.style.height = h + 'px'; e.style.width = h * m.w / m.h + 'px'; e.w = h * m.w / m.h; return e; };
  FOOD.forEach(([name, pr], i) => {
    const e = pic(i, 46); e.className = 'bk-item'; e.style.left = BX(i) - e.w / 2 + 'px'; e.style.top = 349 - 46 + 'px'; FL.appendChild(e);
    const t = $('div', 'bk-tag', FL); t.style.left = BX(i) + 'px'; t.style.top = '398px'; t.innerHTML = '<b>' + pr + '</b> zł';
    const z = $('div', 'bk-zone', FL); z.style.cssText = `left:${BX(i) - 48}px;top:292px;width:96px;height:150px`; z.dataset.act = 'bkpick'; z.dataset.x = BX(i); z.dataset.i = i;
  });
  const tray = $('div', 'bk-tray', FL); tray.style.cssText = 'left:318px;top:276px;width:252px';
  const reg = $('div', 'bk-zone', FL); reg.style.cssText = 'left:900px;top:250px;width:130px;height:104px'; reg.dataset.act = 'bkpay'; reg.dataset.x = 965;
  const bz = $('div', 'bk-zone', FL); bz.style.cssText = 'left:650px;top:96px;width:132px;height:190px'; bz.dataset.act = 'bkpay'; bz.dataset.x = 716;   // auch die Bäckerin selbst
  let ON = [];                                                      // was auf dem Tablett liegt: [{i, e}]
  const TX = (j) => 350 + j * 58;
  const lay = () => ON.forEach((o, j) => { o.e.style.left = TX(j) - o.e.w / 2 + 'px'; o.e.style.top = 279 - 42 + 'px'; o.e.dataset.j = j; });
  const here = () => G.f === F;
  ACT.bkpick = (x, el) => walkTo(clamp(x - 78, 120, 1040), 648, () => {
    if (!here() || G.busy) return; G.face = 1; const i = +el.dataset.i;
    if (ON.length >= 4 || (BK.bag ? BK.bag.length : 0) + ON.length >= 8) { pop(tray); return; }   // das Tablett ist voll (oder die Tüte)
    const e = pic(i, 42); e.className = 'bk-item on'; e.dataset.act = 'bkback'; e.dataset.x = TX(ON.length); e.style.left = BX(i) - e.w / 2 + 'px'; e.style.top = 349 - 44 + 'px'; FL.appendChild(e);
    ON.push({ i, e }); void e.offsetWidth; lay(); bell(392 + ON.length * 40, 0.03, 0.3);
  });
  ACT.bkback = (x, el) => walkTo(clamp(x - 60, 120, 1040), 648, () => {   // zurück in die Vitrine
    if (!here() || G.busy) return; const j = ON.findIndex((o) => o.e === el); if (j < 0) return;
    const o = ON.splice(j, 1)[0]; o.e.dataset.act = ''; o.e.style.left = BX(o.i) - o.e.w / 2 + 'px'; o.e.style.top = 349 - 44 + 'px'; o.e.style.opacity = '0'; setTimeout(() => o.e.remove(), 450); lay(); bell(294, 0.025, 0.25);
  });
  const hello = () => { say(F, 600, 92, 'Dzień dobry! Co podać?'); if (sayEl) sayEl.classList.add('tr'); };   /* die Blase steht links neben dem Raumschild, die Spitze zeigt zur Bäckerin */
  onIn.bakery = () => { setTimeout(() => { if (here() && !XO && !ON.length) hello(); }, 500); };

  // ----- Kasse: zusammenzählen, bezahlen, Rückgeld
  const bav = xView('bav', '<img class="ka-lady" src="img/tn_w_baker.webp"><div class="ka-say"></div><div class="ka-bill bk-bill"></div><div class="ka-opts"></div>');
  const q = (s) => bav.querySelector(s); let PAY = null;
  const dots = (n) => '<u>' + Array(n).fill('<s></s>').join('') + '</u>';
  const coins = (n) => { const out = []; [10, 5, 2, 1].forEach((m) => { while (n >= m) { out.push(m); n -= m; } }); return out.map((m) => `<div class="ka-m m${m}">${m}<small>zł</small></div>`).join(''); };
  function payStart() {
    const cnt = {}; ON.forEach((o) => { cnt[o.i] = (cnt[o.i] || 0) + 1; });
    const tot = ON.reduce((s, o) => s + FOOD[o.i][1], 0), note = tot < 5 ? 5 : tot < 10 ? 10 : 20, me = PAY = { ph: 0, tot, note };
    const bill = q('.ka-bill'), c = q('.ka-opts'); c.style.display = 'flex';
    bill.innerHTML = Object.keys(cnt).map((i) => `<div class="it"><img src="img/bk_f${i}.webp"><span>${cnt[i]} × ${FOOD[i][0]}</span>${dots(cnt[i] * FOOD[i][1])}<i>${cnt[i] * FOOD[i][1]} zł</i></div>`).join('') + '<div class="ka-tot"><span>Razem</span><i>? zł</i></div>';
    q('.ka-say').textContent = ''; q('.ka-say').textContent = 'Ile to kosztuje razem?';
    numPad(c, tot, () => {
      if (PAY !== me || me.ph !== 0) return; me.ph = 1; bell(523, 0.03, 0.3); q('.ka-tot i').textContent = tot + ' zł';
      setTimeout(() => {
        if (PAY !== me || XO !== 'bak') return;
        bill.querySelectorAll('.it').forEach((d) => d.remove());
        bill.insertAdjacentHTML('beforeend', `<div class="gv"><span>Dajesz</span><div class="ka-m m${note}">${note}<small>zł</small></div></div><div class="up"></div><div class="bk-back"><span>Reszta</span><i>? zł</i></div>`);
        q('.ka-say').textContent = ''; q('.ka-say').textContent = 'Ile reszty dostaniesz?';
        numPad(c, note - tot, () => {
          if (PAY !== me || me.ph !== 1) return; me.ph = 2; bell(523, 0.03, 0.3); bell(659, 0.03, 0.4, 0.16);
          q('.bk-back i').innerHTML = coins(note - tot) + '<em>' + (note - tot) + ' zł</em>'; c.style.display = 'none';
          q('.ka-say').textContent = ''; q('.ka-say').textContent = 'Dziękuję! Smacznego.';
          BK.bag = (BK.bag || []).concat(ON.map((o) => o.i)).slice(0, 8); BK.n++; tnSave(); ON.forEach((o) => o.e.remove()); ON = [];
          setTimeout(() => { if (PAY === me && XO === 'bak') closeX(); }, 3400);
        }, () => {                                                   // Hilfe: von der Summe weiter zählen bis zur Note
          if (PAY !== me) return; const u = q('.up'); if (!u.innerHTML) u.innerHTML = '<span>' + tot + '</span>' + Array.from({ length: note - tot }, (_, k) => '<s>' + (tot + k + 1) + '</s>').join('');
        });
      }, 1100);
    }, () => { if (PAY !== me) return; if (bill.classList.contains('help')) return; bill.classList.add('help'); let cn = 0; bill.querySelectorAll('.it u s').forEach((d) => { d.addEventListener('pointerdown', () => { if (PAY !== me || d.textContent) return; d.textContent = ++cn; d.classList.add('cnt'); bell(294, 0.02, 0.1); }); }); });        // Hilfe: die Punkte bei jedem Preis werden gross und farbig; eine Zahl bekommt ein Punkt erst, wenn sie ihn antippt (selber zählen, die Summe steht nirgends)
  }
  ACT.bkpay = () => walkTo(842, 652, () => {
    if (!here() || G.busy) return; G.face = -1;
    if (!ON.length) { hello(); FL.querySelectorAll('.bk-tag').forEach(pop); return; }
    hush(); q('.ka-bill').classList.remove('help'); xOpen('bak', bav, 760, payStart);
  });

  // ----- Die Papiertüte in ihrer Hand (hängt an der Figur wie die Einkaufstasche) und das Essen
  const bag = $('div', 'bk-bag', gin); bag.dataset.act = 'bkeat'; bag.dataset.x = 0;
  bag.innerHTML = '<svg viewBox="0 0 46 58" width="46" height="58"><path d="M4 9l5-5 5 5 5-5 5 5 5-5 5 5 5-5 3 5v45H4z" fill="#d9a868"/><path d="M33 9l5-5 4 5v45h-9z" fill="#b98545" opacity=".55"/><path d="M4 9l5-5 5 5 5-5 5 5 5-5 5 5 5-5 3 5v7H4z" fill="#e8c088"/><path d="M23 44c-9-6-7-13-3-13c2 0 3 1.4 3 2.6c0-1.2 1-2.6 3-2.6c4 0 6 7-3 13z" fill="#ff8fc0"/></svg>';
  let EAT = false, sitT = 0;
  (function bagLoop() {
    const sb = typeof SS !== 'undefined' && SS.bag;
    if (BK.bag && !EAT && !G.sit && !(typeof tnSeat !== 'undefined' && tnSeat) && !G.use) { const wk = shown !== 'girl_1'; bag.style.display = 'block'; bag.style.left = (wk ? 82 : 67) - 23 + (sb ? 22 : 0) + 'px'; bag.style.bottom = '118px'; if (bag.classList.contains('walk') !== wk) bag.classList.toggle('walk', wk); }
    else bag.style.display = 'none';
    // auf einer Bank oder dem Sofa packt sie das Znüni aus
    if (BK.bag && G.sit && G.sit.dataset.act === 'sit' && !EAT && !XO && !G.busy && !(window.bagHold && window.bagHold())) { sitT += 1; if (sitT > 50) eat(); } else sitT = 0;   // nur auf Bank und Sofa, nicht auf Schaukel oder Wippe
    requestAnimationFrame(bagLoop);
  })();
  async function eat() {
    if (EAT || !BK.bag || XO) return; EAT = true; const sit = G.sit, f = G.f, list = BK.bag.slice(), wasBusy = G.busy; if (!sit) G.busy = true;
    const at = () => { if (sit) { const sc = sit.ss || 0.86, gx = sit.sx !== undefined ? sit.sx : +sit.dataset.x, gy = sit.sy !== undefined ? sit.sy : WALL + 34; return [gx, gy - 176 * sc, 38 * sc]; } const h = hG(); return [G.x, G.y - 0.5 * h, 0.2 * h]; };   // in ihren Händen auf dem Schoss
    for (const i of list) {
      if (G.f !== f || (sit && G.sit !== sit)) break;               // sie ist aufgestanden oder weggegangen: der Rest bleibt in der Tüte
      const [x, y, hh] = at(), e = pic(i, hh); e.className = 'bk-bite'; e.style.left = x - e.w / 2 + 'px'; e.style.top = y - hh / 2 + 'px'; e.style.zIndex = 900; floors[f].appendChild(e);
      await wait(650);
      for (let b = 1; b <= 3; b++) { e.style.clipPath = `inset(0 ${b * 30}% 0 0 round 8px)`; bell(220 + b * 18, 0.02, 0.12); await wait(520); }
      e.remove(); BK.bag.shift(); if (!BK.bag.length) BK.bag = null; tnSave(); await wait(250);
    }
    if (!BK.bag) { const [x, y] = at(); say(f, x, y - 150, 'Mmm, pyszne.', true, 3000); }
    if (!sit && !wasBusy) G.busy = false; EAT = false;
  }
  ACT.bkeat = () => { if (G.busy || XO || EAT || !BK.bag || G.use) return; if (G.f === 14) { pop(bag); return; }
    if (window.bagHold && window.bagHold()) { pop(bag); say(G.f, G.x, G.y - hG() - 16, '🏠', true, 2200); return; }   // der Einkauf ist für Mama: sie denkt an zu Hause   // in der Bibliothek wird nicht gegessen
    if (G.f === S.F && S.free && !S.free()) return;
    if (G.sit) return;                                               // sie sitzt schon: das Auspacken beginnt von selbst
    const seats = [...floors[G.f].querySelectorAll('[data-act="sit"]')].sort((a, b) => Math.abs(+a.dataset.x - G.x) - Math.abs(+b.dataset.x - G.x));
    if (seats[0]) { ACT.sit(+seats[0].dataset.x, seats[0]); return; }   // gegessen wird im Sitzen: sie geht zur Bank oder zum Sofa
    pop(bag); say(G.f, G.x, G.y - hG() - 16, '🪑', true, 2200); };       // hier gibt es keinen Sitzplatz: sie denkt an eine Bank


  // ===================== Bibliothek (Etage 14) =====================
  // Zurückgebrachte Bücher stehen oben auf dem niedrigen Regal. Jedes Buch hat ein Bild (Apfel, Ball ...). Antippen: sie nimmt es in die Hand,
  // das Wort wird gesprochen, der erste Buchstabe leuchtet. Jedes Fach trägt einen Buchstaben: das Buch gehört ins Fach mit seinem Anfangsbuchstaben.
  // Passt es nicht, bleibt es in der Hand (kein Ton, keine Sterne). Sind alle eingeräumt, darf sie ein Buch im Sessel lesen
  // (zwei kurze Sätze, selber lesen; ein Tipp auf den Text liest ihn vor und zeigt die Wörter). Danach stellt sie es wieder ins richtige Fach.
  let LIBX = null;
  if (MAN.in_library && MAN.lb_b0 && floors[14]) (function () {
    const F = 14, FL = floors[F], here = () => G.f === F, LX = 846, SAYX = 732, SAYY = 138;
    place('library', F, 205, 250);
    const BOOKS = [['Jabłko', 'J', ['Jabłko jest czerwone.', 'Jest słodkie i soczyste.']], ['Piłka', 'P', ['Piłka jest kolorowa.', 'Toczy się po ogrodzie.']],
      ['Kot', 'K', ['Kot ma miękkie futerko.', 'Bawi się kokardką.']], ['Kaczka', 'K', ['Kaczka jest mała i żółta.', 'Pływa w stawie.']],
      ['Słoń', 'S', ['Słoń ma duże uszy.', 'Macha trąbą na powitanie.']]];
    const SLOT = ['J', 'K', 'K', 'P', 'S'], CX = [396, 476, 557, 638, 718], TOPY = 349, INY = 441;
    const day = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
    if (!TN.lib || TN.lib.day !== day || !TN.lib.at) {               // jeden Tag sind wieder Bücher zurückgebracht worden
      const ord = [0, 1, 2, 3, 4]; for (let k = 4; k > 0; k--) { const r = Math.floor(Math.random() * (k + 1)); [ord[k], ord[r]] = [ord[r], ord[k]]; }
      TN.lib = { day, at: [-1, -1, -1, -1, -1], ord, done: 0, n: (TN.lib && TN.lib.n) || 0, rd: (TN.lib && TN.lib.rd) || 0 };
    }
    const LB = TN.lib;
    sp(F, 'tn_w_libr', LX, 598, 436, { z: 596 });                    // die Bibliothekarin steht vor ihrem Pult
    const BW = (h) => h * 192 / 260;
    const setB = (i, cx, by, h) => { const e = bk[i]; e.style.height = h + 'px'; e.style.width = BW(h) + 'px'; e.style.left = cx - BW(h) / 2 + 'px'; e.style.top = by - h + 'px'; e.dataset.x = Math.round(cx); };
    const bk = BOOKS.map((b, i) => { const e = document.createElement('img'); e.src = 'img/lb_b' + i + '.webp'; e.className = 'lb-book'; e.dataset.act = 'lbbook'; e.dataset.i = i; FL.appendChild(e); return e; });
    const home = (i) => { bk[i].style.zIndex = ''; if (LB.at[i] < 0) setB(i, CX[LB.ord[i]], TOPY, 64); else setB(i, CX[LB.at[i]], INY, 62); bk[i].classList.toggle('in', LB.at[i] >= 0); };
    const tags = [], lets = [];
    SLOT.forEach((L, j) => {
      const p = $('div', 'lb-let', FL); p.style.left = CX[j] + 'px'; p.textContent = L; lets.push(p);
      const t = $('div', 'lb-tag', FL); t.style.left = CX[j] + 'px'; t.textContent = L; tags.push(t);
      const z = $('div', 'lb-zone', FL); z.style.cssText = `left:${CX[j] - 40}px;top:357px;width:80px;height:112px`; z.dataset.act = 'lbslot'; z.dataset.x = CX[j]; z.dataset.j = j;
    });
    const showLets = () => lets.forEach((p, j) => { p.style.opacity = LB.at.indexOf(j) >= 0 ? 0 : 1; });
    BOOKS.forEach((b, i) => home(i)); showLets();
    const chair = $('div', 'lb-zone', FL); chair.style.cssText = 'left:22px;top:300px;width:226px;height:226px'; chair.dataset.act = 'lbsit'; chair.dataset.x = 196; chair.sx = 142; chair.sy = 566; chair.ss = 0.8; chair.sf = 1;
    const wb = $('div', 'lb-word', FL); let wT = 0;
    const word = (i, x, y) => { const w = BOOKS[i][0]; wb.innerHTML = '<b>' + w[0] + '</b>' + w.slice(1); wb.style.left = x + 'px'; wb.style.top = y + 'px'; wb.classList.add('on'); clearTimeout(wT); wT = setTimeout(() => wb.classList.remove('on'), 2800); if (typeof voPlay === 'function') voPlay(w); };

    // ----- Buch in der Hand
    let HELD = -1, BUSY = false;
    const hand = () => { if (G.sit === chair) return [chair.sx + 3, chair.sy - 106, 50]; const h = hG(); return [G.x + (G.face >= 0 ? 1 : -1) * 0.16 * h, G.y - 0.46 * h + 30, 54]; };   // Mitte x, Unterkante y, Höhe
    (function loop() { if (HELD >= 0) { if (!here()) { const i = HELD; HELD = -1; bk[i].classList.remove('held', 'lap'); home(i); } else { const [x, y, h] = hand(), lap = G.sit === chair; setB(HELD, x, y, h); bk[HELD].style.zIndex = lap ? 999 : Math.round(G.y) + 2; bk[HELD].classList.toggle('lap', lap); if (wb.classList.contains('on')) { wb.style.left = x + (lap ? 96 : 86) + 'px'; wb.style.top = y - (lap ? 96 : 34) + 'px'; } } } requestAnimationFrame(loop); })();   // im Sessel liegt das Buch in ihren Händen auf dem Schoss; das Wort-Schild bleibt beim Buch
    async function take(i) { const e = bk[i], [x, y, h] = hand(); e.classList.add('fly'); e.classList.remove('in'); e.style.zIndex = 998; setB(i, x, y, h); bell(392, 0.03, 0.25); word(i, x + 86, y - 34); await wait(440); e.classList.remove('fly'); e.classList.add('held'); HELD = i; showLets2(i); }
    async function back(i) { HELD = -1; const e = bk[i]; e.classList.remove('held', 'lap'); e.classList.add('fly'); home(i); e.style.zIndex = 998; showLets(); await wait(440); e.classList.remove('fly'); e.style.zIndex = ''; }
    const showLets2 = (i) => lets.forEach((p, j) => { const k = LB.at.indexOf(j); p.style.opacity = k >= 0 && k !== i ? 0 : 1; });   // das Fach des Buchs in der Hand ist leer
    const allIn = () => LB.at.every((a) => a >= 0);
    ACT.lbbook = (x, el) => {                                         // ein Buch oben auf dem Regal
      const i = +el.dataset.i; if (BUSY || G.busy || XO) return; if (LB.at[i] >= 0) { ACT.lbslot(CX[LB.at[i]], FL.querySelector('.lb-zone[data-j="' + LB.at[i] + '"]')); return; }
      if (HELD === i) return;
      walkTo(clamp(CX[LB.ord[i]] - 54, 300, 760), 646, async () => {
        if (!here() || BUSY || G.busy || HELD === i) return; G.face = 1; BUSY = true; hush();
        if (HELD >= 0) await back(HELD);                              // sie hat nur eine Hand frei: das andere Buch geht zuerst zurück
        await take(i); BUSY = false;
      });
    };
    ACT.lbslot = (x, el, then) => {                                   // ein Fach (then: danach, wenn das Buch drin ist)
      const j = +el.dataset.j; if (BUSY || G.busy || XO) return;
      walkTo(clamp(CX[j] - 54, 300, 760), 646, async () => {
        if (!here() || BUSY || G.busy) return; G.face = 1; const k = LB.at.indexOf(j), inside = k >= 0 && k !== HELD ? k : -1;
        if (HELD < 0) {                                               // leere Hand: ein Buch herausnehmen und im Sessel lesen
          if (inside < 0) { pop(tags[j]); return; }
          BUSY = true; hush(); await take(inside); BUSY = false; ACT.lbsit(chair.dataset.x, chair); return;
        }
        const i = HELD, e = bk[i]; BUSY = true; HELD = -1; e.classList.remove('held', 'lap'); e.classList.add('fly'); e.style.zIndex = 998;
        if (inside >= 0 || BOOKS[i][1] !== SLOT[j]) {                 // besetzt oder anderer Anfangsbuchstabe: das Buch passt hier nicht, es bleibt in der Hand
          setB(i, CX[j] - 30, INY - 16, 58); await wait(430); pop(tags[j]); tags[j].classList.add('no'); setTimeout(() => tags[j].classList.remove('no'), 2600);
          if (here()) say(F, SAYX, SAYY, inside >= 0 ? 'Tu już stoi książka.' : 'Ta półka jest na literę ' + SLOT[j] + '.');   /* Blindtest 3: das Buch sprang ohne Zeichen zurück. Die Bibliothekarin sagt, was an diesem Fach steht (das verrät das richtige Fach nicht). */
          const [hx, hy, hh] = hand(); setB(i, hx, hy, hh); word(i, hx + 86, hy - 34); await wait(440); e.classList.remove('fly'); e.classList.add('held'); HELD = i;
        } else {
          LB.at[i] = j; tnSave(); home(i); e.style.zIndex = 998; bell(523, 0.03, 0.3); await wait(440); e.classList.remove('fly'); e.style.zIndex = ''; showLets(); pop(tags[j]); if (then) { BUSY = false; then(); return; }
          if (allIn() && LB.done !== day) { LB.done = day; LB.n++; tnSave(); await wait(500); if (here()) say(F, SAYX, SAYY, 'Dziękuję! Teraz możesz posłuchać książki.'); }
        }
        BUSY = false;
      });
    };
    // ----- Im Sessel lesen
    ACT.lbsit = (x, el) => walkTo(196, 650, () => {
      if (!here() || G.busy) return; G.sit = chair; G.sy = G.y; bell(330, 0.02, 0.2);
      setTimeout(() => { if (G.sit === chair && HELD >= 0 && !XO && !BUSY) openBook(HELD); }, 800);
    });
    const lbv = xView('lbv', '<div class="lb-open"><div class="lb-pl"><i><img></i></div><div class="lb-pr"><div class="lb-tx" data-novo="1"></div><div class="lb-ear">🔊</div><div class="lb-nx">➜</div><div class="lb-pg"></div></div></div>');
    const lq = (q) => lbv.querySelector(q), tx = lq('.lb-tx'); let RD = null, SPK = 0;
    function page() {
      const b = BOOKS[RD.i], t = b[2][RD.p]; SPK++;
      lq('.lb-pl img').src = 'img/lb_b' + RD.i + '.webp'; lq('.lb-pl').classList.toggle('p2', RD.p > 0);
      tx.innerHTML = t.split(' ').map((w) => '<span>' + w + '</span>').join(' ');
      lq('.lb-pg').innerHTML = b[2].map((_, k) => '<s' + (k === RD.p ? ' class="on"' : '') + '></s>').join('');
      setTimeout(() => { if (RD && XO === 'lib') speak(); }, 800);
    }
    function openBook(i) { RD = { i, p: 0 }; hush(); xOpen('lib', lbv, 150, page); }
    const READ = true;                                               // Daniels Regel vom 7.12.: Geschichten liest sie selbst. Auf true = Vorlesen auf Antippen (Text oder 🔊), Clips sind da
    lq('.lb-ear').style.display = READ ? '' : 'none';
    function speak() {                                                // vorlesen und die Wörter der Reihe nach zeigen
      if (!READ || !RD || typeof voPlay !== 'function') return; const t = BOOKS[RD.i][2][RD.p]; if (!voPlay(t)) return;
      const ws = [...tx.children], tot = ws.reduce((s, w) => s + w.textContent.length + 1, 0), me = ++SPK;
      const go = (a) => {
        const d = (isFinite(a.duration) && a.duration > 0.5 ? a.duration : 2.6) * 1000 - 300; let t0 = 100;
        ws.forEach((w) => { const at = t0; setTimeout(() => { if (SPK !== me) return; ws.forEach((v) => v.classList.remove('on')); w.classList.add('on'); }, at); t0 += d * (w.textContent.length + 1) / tot; });
        setTimeout(() => { if (SPK === me) ws.forEach((v) => v.classList.remove('on')); }, t0 + 250);
      };
      voWith((a) => { if (SPK !== me) return; if (a.readyState >= 1) go(a); else a.addEventListener('loadedmetadata', () => go(a), { once: true }); });
    }
    tx.addEventListener('pointerdown', speak); lq('.lb-ear').addEventListener('pointerdown', speak);
    lq('.lb-nx').addEventListener('pointerdown', () => {
      if (!RD || XO !== 'lib') return; bell(294, 0.02, 0.2);
      if (RD.p + 1 < BOOKS[RD.i][2].length) { RD.p++; const o = lq('.lb-open'); o.classList.remove('turn'); void o.offsetWidth; o.classList.add('turn'); page(); }
      else { LB.rd = (LB.rd || 0) + 1; tnSave(); closeX(); }
    });
    // ----- Hinaus: ein Buch in der Hand kommt zuerst zurück an seinen Platz
    const t2 = ACT.town2;
    ACT.town2 = (x, el) => {
      if (here() && BUSY) return;
      if (here() && HELD >= 0) { const i = HELD; if (LB.at[i] >= 0) { ACT.lbslot(CX[LB.at[i]], FL.querySelector('.lb-zone[data-j="' + LB.at[i] + '"]'), () => t2(x, el)); return; } BUSY = true; back(i).then(() => { BUSY = false; t2(x, el); }); return; }
      t2(x, el);
    };
    onIn.library = () => { setTimeout(() => { if (here() && !XO && !allIn()) say(F, SAYX, SAYY, 'Cześć! Pomożesz mi poukładać książki?'); }, 600); };
    LIBX = { LB, BOOKS, SLOT, CX, held: () => HELD, busy: () => BUSY, rd: () => RD, chair, speak, bk };
  })();


  // ===================== Post (Etage 15) =====================
  // Der gelbe Briefkasten ist voll. Sie holt die Post heraus (ein Bündel in der Hand) und sortiert sie am Regal mit den 20 Fächern.
  // Auf jedem Brief steht eine kleine Rechnung bis 20: das Ergebnis ist die Nummer des Fachs. Das Regal hängt hoch, darum öffnet sich
  // dafür ein grosses Bild (wie bei den anderen Nah-Bildern im Haus). Falsches Fach: der Brief bleibt, die Hilfe mit Punkten erscheint
  // (kein Ton, keine Sterne). Sind alle Briefe verteilt, liegt die Post sichtbar in den Fächern. Jeden Tag kommt neue Post.
  let POSTX = null;
  if (MAN.in_post && MAN.po_m0 && floors[15]) (function () {
    const F = 15, FL = floors[F], here = () => G.f === F, PX = 870, SAYX = 725, SAYY = 150;   // sie steht links von der Türe
    place('post', F, 380, 660);   // sie kommt weiter links herein: so ist der gelbe Briefkasten ganz im Bild; das Schild steht rechts vom Regal-Platz
    const KIND = ['po_m0', 'po_m1', 'po_m4'];                         // weisser Brief, rosa Brief, Postkarte (Pakete passen nicht in den Briefkasten)
    const day = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
    const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    function newMail() {                                              // sechs Rechnungen mit sechs verschiedenen Ergebnissen von 1 bis 20
      const T = [], used = {};
      const add = (mk) => { for (let n = 0; n < 60; n++) { const t = mk(); if (t.r >= 1 && t.r <= 20 && !used[t.r]) { used[t.r] = 1; t.k = T.length % 3; T.push(t); return; } } };
      add(() => { const a = R(2, 5), b = R(1, 4); return { a, b, op: '+', r: a + b }; });            // bis 10
      add(() => { const a = R(6, 10), b = R(1, a - 1 > 5 ? 5 : a - 1); return { a, b, op: '-', r: a - b }; });
      add(() => { const b = R(1, 9); return { a: 10, b, op: '+', r: 10 + b }; });                    // Zehner und Einer
      add(() => { const a = R(5, 9), b = R(11 - a, 9); return { a, b, op: '+', r: a + b }; });       // über den Zehner
      add(() => { const a = R(11, 15), b = R(1, 4); return { a, b, op: '+', r: a + b }; });
      add(() => { const a = R(12, 20), b = R(2, 9); return { a, b, op: '-', r: a - b }; });
      for (let k = T.length - 1; k > 0; k--) { const r = R(0, k); [T[k], T[r]] = [T[r], T[k]]; }
      return T;
    }
    if (!TN.post || TN.post.day !== day || !TN.post.tasks) TN.post = { day, tasks: newMail(), at: [0, 0, 0, 0, 0, 0], done: 0, n: (TN.post && TN.post.n) || 0 };
    const P = TN.post, left = () => P.at.filter((a) => !a).length;
    sp(F, 'tn_w_post', PX, 598, 436, { z: 596 });                     // die Pöstlerin steht vor dem Schalter
    // Fächer: 10 Spalten, 2 Reihen; Nummer 1 bis 10 oben, 11 bis 20 unten
    const CXS = [289, 351, 414, 476, 539, 601, 664, 726, 790, 853], ROWY = [237, 337];
    const cell = (n) => [CXS[(n - 1) % 10], ROWY[n > 10 ? 1 : 0]];
    const mk = (n, h, cls, host) => { const m = MAN[n], e = document.createElement('img'); e.src = 'img/' + n + '.webp'; e.className = cls; e.style.height = h + 'px'; e.style.width = h * m.w / m.h + 'px'; e.w = h * m.w / m.h; (host || FL).appendChild(e); return e; };
    for (let n = 1; n <= 20; n++) { const [x, y] = cell(n), t = $('div', 'po-num', FL); t.style.left = x + 'px'; t.style.top = y - 84 + 'px'; t.textContent = n; }
    { const m = MAN.po_fg, e = document.createElement('img'); e.src = 'img/po_fg.webp'; e.className = 'po-fg'; e.style.cssText = `left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.h}px`; FL.appendChild(e); }   // Schere und Schnur stehen vor dem Regal
    const inRoom = [];
    const showRoom = () => { inRoom.forEach((e) => e.remove()); inRoom.length = 0; P.tasks.forEach((t, i) => { if (!P.at[i]) return; const [x, y] = cell(t.r), e = mk(KIND[t.k], 38, 'po-in'); e.style.left = x - e.w / 2 + 'px'; e.style.top = y - 38 + 'px'; inRoom.push(e); }); };
    showRoom();
    // Briefkasten: solange Post drin ist, schauen Briefe aus dem Schlitz
    const peek = $('div', 'po-peek', FL); [['po_m0', 6, -8], ['po_m1', 30, 6], ['po_m4', 52, -4]].forEach(([n, x, r]) => { const e = mk(n, 34, '', peek); e.style.left = x + 'px'; e.style.transform = 'rotate(' + r + 'deg)'; });
    const lbox = $('div', 'po-zone', FL); lbox.style.cssText = 'left:8px;top:262px;width:148px;height:284px'; lbox.dataset.act = 'polbox'; lbox.dataset.x = 82;
    const shelf = $('div', 'po-zone', FL); shelf.style.cssText = 'left:256px;top:146px;width:636px;height:206px'; shelf.dataset.act = 'poshelf'; shelf.dataset.x = 572;
    let GOT = false, BUSY = false;                                    // GOT: sie hat das Bündel in der Hand
    const bundle = $('div', 'po-bundle', FL); mk('po_m1', 40, '', bundle); mk('po_m0', 40, '', bundle);
    const sync = () => { peek.style.display = !GOT && left() ? 'block' : 'none'; };
    sync();
    (function loop() {
      if (GOT && !here()) { GOT = false; sync(); }                    // die Post bleibt in der Post: draussen ist sie wieder im Briefkasten
      if (GOT && left() && !XO) { const h = hG(), x = G.x + (G.face >= 0 ? 1 : -1) * 0.16 * h, y = G.y - 0.46 * h + 26; bundle.style.display = 'block'; bundle.style.left = x - 30 + 'px'; bundle.style.top = y - 40 + 'px'; bundle.style.zIndex = Math.round(G.y) + 2; }
      else bundle.style.display = 'none';
      requestAnimationFrame(loop);
    })();
    ACT.polbox = () => walkTo(196, 648, () => {
      if (!here() || G.busy || BUSY) return; G.face = -1;
      if (GOT || !left()) { pop(lbox); return; }
      GOT = true; sync(); bell(392, 0.03, 0.25); bell(494, 0.03, 0.3, 0.14); hush();
    });
    ACT.poshelf = () => walkTo(572, 646, () => {
      if (!here() || G.busy || BUSY) return; G.face = 1;
      if (!left()) { inRoom.forEach(pop); return; }
      if (!GOT) { pop(peek); return; }                                // zuerst die Post aus dem Briefkasten holen
      hush(); xOpen('post', pov, 572, start);
    });
    // ----- Nah-Bild: das Regal gross, unten der Brief mit seiner Rechnung
    const SC = 1.5, VX = 10, VY = 100, X0 = 240, Y0 = 128;
    const pov = xView('pov', '<div class="po-wall"></div><div class="po-cells"></div><div class="po-card"><i></i><b></b></div><div class="po-help"></div><div class="po-rest"></div>');
    const vq = (q) => pov.querySelector(q), cells = vq('.po-cells'), card = vq('.po-card'), help = vq('.po-help');
    { const m = MAN.po_fg, e = document.createElement('img'); e.src = 'img/po_fg.webp'; e.className = 'po-fg'; e.style.cssText = `left:${VX + (m.x - X0) * SC}px;top:${VY + (m.y - Y0) * SC}px;width:${m.w * SC}px;height:${m.h * SC}px`; pov.insertBefore(e, card); }
    const vcell = (n) => { const [x, y] = cell(n); return [VX + (x - X0) * SC, VY + (y - Y0) * SC]; };
    const cdiv = {};
    for (let n = 1; n <= 20; n++) {
      const [x, y] = vcell(n), c = $('div', 'po-c', cells); c.style.left = x - 46 + 'px'; c.style.top = y - 128 + 'px'; c.innerHTML = '<u>' + n + '</u>'; cdiv[n] = c;
      c.addEventListener('pointerdown', () => drop(n));
    }
    let CUR = -1, LOCK = false, TRY = 0;
    const next = () => P.at.findIndex((a) => !a);
    const dots = (n, cls) => { let h = ''; for (let k = 0; k < n; k++) h += '<s class="' + cls + (k % 5 === 4 ? ' g' : '') + '"></s>'; return h; };
    function showHelp(t) {                                            // Punkte zum Zählen: zwei Farben beim Plus, durchgestrichene beim Minus (immer in Fünfer-Gruppen)
      help.innerHTML = t.op === '+' ? '<div>' + dots(t.a, 'a') + '</div><div>' + dots(t.b, 'b') + '</div>' : '<div>' + dots(t.a - t.b, 'a') + dots(t.b, 'x') + '</div>';
      help.classList.add('on');
    }
    function fill() {
      Object.keys(cdiv).forEach((n) => { const c = cdiv[n]; [...c.querySelectorAll('img')].forEach((e) => e.remove()); });
      P.tasks.forEach((t, i) => { if (P.at[i]) { const e = mk(KIND[t.k], 62, '', cdiv[t.r]); e.style.left = 46 - e.w / 2 + 'px'; } });
    }
    function task() {
      CUR = next(); TRY = 0; help.classList.remove('on'); help.innerHTML = '';
      if (CUR < 0) { card.classList.remove('on'); return; }
      const t = P.tasks[CUR]; card.querySelector('i').style.backgroundImage = 'url(img/' + KIND[t.k] + '.webp)'; card.querySelector('b').textContent = t.a + ' ' + (t.op === '+' ? '+' : '−') + ' ' + t.b;
      card.classList.remove('on'); void card.offsetWidth; card.classList.add('on');
      vq('.po-rest').innerHTML = Array(left() - 1 > 0 ? left() - 1 : 0).fill('<s></s>').join('');
    }
    function start() { LOCK = false; fill(); task(); }
    function drop(n) {
      if (XO !== 'post' || LOCK || CUR < 0) return; const t = P.tasks[CUR];
      if (n !== t.r) { pop(cdiv[n]); TRY++; showHelp(t); return; }    // anderes Fach: der Brief bleibt in der Hand, die Punkte helfen beim Rechnen
      LOCK = true; P.at[CUR] = 1; tnSave(); bell(523, 0.03, 0.3); card.classList.remove('on'); fill(); pop(cdiv[n]); showRoom();
      setTimeout(() => {
        if (XO !== 'post') { LOCK = false; return; }
        if (left()) { LOCK = false; task(); return; }
        GOT = false; sync(); P.done = day; P.n++; tnSave(); bell(659, 0.03, 0.4);
        setTimeout(() => { if (XO === 'post') closeX(); LOCK = false; setTimeout(() => { if (here() && !XO) say(F, SAYX, SAYY, 'Dziękuję! Cała poczta jest już posortowana.'); }, 900); }, 1000);
      }, 800);
    }
    card.addEventListener('pointerdown', () => { if (CUR >= 0 && !LOCK) showHelp(P.tasks[CUR]); });
    onIn.post = () => { setTimeout(() => { if (here() && !XO && left() && !GOT) say(F, SAYX, SAYY, 'Cześć! Skrzynka na listy jest pełna. Pomożesz mi posortować listy?'); }, 600); };
    POSTX = { P, got: () => GOT, cur: () => CUR, cell, drop, left, newMail };
  })();

  // ===================== Tierarzt (Etage 16) =====================
  // Zum Tierarzt geht man mit dem Tier: der Hund kommt mit hinein. Zuerst wird er gewogen: er steigt auf die Waage, im Nah-Bild zeigt
  // der Zeiger auf der Skala (0 bis 20, beschriftet in Fünfern) sein Gewicht: ablesen und eintippen. Danach springt er auf den Tisch:
  // Herz abhören (Schläge zählen und eintippen), Fieber messen, Blätter aus dem Fell bürsten, zum Schluss ein Hundeguetzli.
  // Lernen und Spiel: keine Sterne, kein Fehlerton. Jeden Tag gibt es eine neue Kontrolle.
  let VETX = null;
  if (VET_ON && MAN.in_vet && MAN.vt_0 && floors[16]) (function () {
    const F = 16, FL = floors[F], here = () => G.f === F, SAYX = 760, SAYY = 150;
    place('vet', F, 400, 886);
    const day = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
    const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    if (!TN.vet) TN.vet = { kg0: R(12, 18), n: 0 };
    if (TN.vet.day !== day) { const v = TN.vet; v.day = day; v.w = v.h = v.t = v.b = v.c = 0; let kg = v.kg0 + [0, 1, -1][day % 3]; if (kg % 5 === 0) kg += 1; v.kg = kg; v.hb = R(5, 12); tnSave(); }   // er wiegt jeden Tag fast gleich viel; gleich gespeichert, damit Neu-Laden nichts ändert
    const V = TN.vet;
    sp(F, 'tn_w_vet', 850, 598, 420, { z: 596 });                     // die Tierärztin steht neben dem Tisch
    const zs = $('div', 'po-zone', FL); zs.style.cssText = 'left:14px;top:318px;width:250px;height:262px'; zs.dataset.act = 'vtscale'; zs.dataset.x = 140;
    const zt = $('div', 'po-zone', FL); zt.style.cssText = 'left:285px;top:300px;width:462px;height:170px'; zt.dataset.act = 'vttable'; zt.dataset.x = 516;
    const bs = $('div', 'vt-badge', FL), bt = $('div', 'vt-badge', FL); bs.style.cssText = 'left:152px;top:276px'; bt.style.cssText = 'left:516px;top:418px';
    const sync = () => { bs.className = 'vt-badge' + (V.w ? ' ok' : ' go'); bs.textContent = V.w ? '✓' : '🐾'; bt.className = 'vt-badge' + (V.c ? ' ok' : V.w ? ' go' : ''); bt.textContent = V.c ? '✓' : '🐾'; };
    sync();
    // ----- Der Hund: geht zur Waage oder zum Tisch, springt hinauf und bleibt dort, bis er fertig ist
    const POS = { scale: [140, 536], table: [470, 392] };
    let SPOT = null, JUMP = null, BUSY = false, MODE = '', RUN = 0, ACTV = false, BEAT = false, HQ = false;
    const hold = () => { D.goal = { x: D.x, y: D.y, tag: 'vet' }; };
    const jumpTo = (x1, y1, dur = 520, arc = 70) => new Promise((res) => { JUMP = { t0: performance.now(), x0: D.x, y0: D.y, x1, y1, dur, arc, res }; if (Math.abs(x1 - D.x) > 6) D.face = x1 > D.x ? 1 : -1; bell(196, 0.02, 0.12); });
    const dogGo = async (x, y) => { D.goal = { x, y, tag: 'vet' }; let still = 0; for (let i = 0; i < 70; i++) { await wait(100); if (!here()) return false; const d = Math.hypot(D.x - x, D.y - y); if (d < 16) break; still = D.mov ? 0 : still + 1; if (still >= 3 && d < 75) break; } return here(); };   // ist er schon nah, bleibt er stehen und springt von dort
    const off = async () => {                                         // herunter vom Tisch oder von der Waage, dann läuft er wieder mit
      if (!SPOT || BUSY) return; BUSY = true; const sp0 = SPOT; SPOT = null;
      if (here()) await (sp0 === 'table' ? jumpTo(470, 640, 520, 60) : jumpTo(262, 612, 420, 50));
      if (D.goal && D.goal.tag === 'vet') D.goal = null; BUSY = false;
    };
    const live = (me) => RUN === me && XO === 'vet';
    (function loop() {
      if (JUMP) {
        const k = Math.min(1, (performance.now() - JUMP.t0) / JUMP.dur); D.x = JUMP.x0 + (JUMP.x1 - JUMP.x0) * k; D.y = JUMP.y0 + (JUMP.y1 - JUMP.y0) * k - Math.sin(Math.PI * k) * JUMP.arc; hold();
        if (k >= 1) { D.x = JUMP.x1; D.y = JUMP.y1; hold(); const r = JUMP.res; JUMP = null; r(); }
      } else if (SPOT && here() && !BUSY) { D.x = POS[SPOT][0]; D.y = POS[SPOT][1]; D.face = 1; hold(); }
      if (SPOT && !here()) { SPOT = null; JUMP = null; }
      if (MODE && XO === 'vet' && !here()) closeX();
      if (MODE && XO !== 'vet') {                                     // das Nah-Bild ist zu
        const m = MODE; MODE = ''; RUN++; ACTV = false; HQ = false;
        if ((m === 'scale' && V.w) || (m === 'table' && V.c)) off();
      }
      requestAnimationFrame(loop);
    })();
    ACT.vtscale = () => walkTo(300, 650, async () => {
      if (!here() || G.busy || BUSY || XO) return; G.face = -1;
      if (V.w) { pop(bs); return; }
      BUSY = true; hush();
      if (SPOT === 'table') { SPOT = null; await jumpTo(470, 640, 520, 60); }
      if (SPOT !== 'scale') { if (!(await dogGo(262, 612))) { BUSY = false; return; } await jumpTo(POS.scale[0], POS.scale[1], 460, 60); SPOT = 'scale'; await wait(700); }   /* kurz stehen lassen: man soll im Raum sehen, dass er auf der Waage steht, bevor das Nah-Bild kommt (Blindtest 3) */
      BUSY = false; if (!here() || XO || Math.abs(G.x - 300) > 40) return;   // ist sie inzwischen weggegangen, wartet er auf der Waage
      openView('scale');
    });
    ACT.vttable = () => walkTo(250, 650, async () => {
      if (!here() || G.busy || BUSY || XO) return; G.face = 1;
      if (!V.w) { pop(bs); say(F, SAYX, SAYY, 'Najpierw zważymy twojego pieska.'); return; }
      if (V.c) { pop(bt); say(F, SAYX, SAYY, 'Twój piesek jest zdrowy.'); return; }
      BUSY = true; hush();
      if (SPOT === 'scale') { SPOT = null; await jumpTo(262, 612, 420, 50); }
      if (SPOT !== 'table') { if (!(await dogGo(470, 640))) { BUSY = false; return; } await jumpTo(POS.table[0], POS.table[1], 620, 90); SPOT = 'table'; await wait(700); }
      BUSY = false; if (!here() || XO || Math.abs(G.x - 250) > 40) return;
      openView('table');
    });
    const dog0 = ACT.dog; ACT.dog = function (x, el) { if (here() && SPOT) return SPOT === 'scale' ? ACT.vtscale() : ACT.vttable(); return dog0.apply(this, arguments); };   // steht er auf Waage oder Tisch, gilt ein Tipp auf ihn der Untersuchung
    onIn.vet = () => { setTimeout(() => { if (here() && !XO && !V.c) say(F, SAYX, SAYY, 'Cześć! Twój piesek przyszedł na badanie?'); }, 500); };

    // ----- Nah-Bild: links die Tierärztin, oben ihre Frage, in der Mitte die Waage oder der Hund auf dem Tisch, unten Zahlenfeld oder Werkzeug
    const vtv = xView('vtv', '<img class="ka-lady" src="img/tn_w_vet.webp"><div class="ka-say"></div><div class="vt-area"></div><div class="ka-opts"></div>');
    const q = (s) => vtv.querySelector(s), area = q('.vt-area'), opts = q('.ka-opts');
    const sayV = (t) => { const e = q('.ka-say'); e.textContent = ''; e.textContent = t; e.style.visibility = t ? 'visible' : 'hidden'; };
    function openView(mode) { MODE = mode; const me = ++RUN; ACTV = false; HQ = false; xOpen('vet', vtv, mode === 'scale' ? 140 : 516, () => (mode === 'scale' ? scaleStart(me) : tableStart(me))); }
    // Waage: Zeiger ablesen
    function scaleStart(me) {
      const kg = V.kg; let ticks = '';
      for (let i = 0; i <= 20; i++) {
        const a = (180 - i * 9) * Math.PI / 180, c = Math.cos(a), sn = Math.sin(a), big = i % 5 === 0, r0 = big ? 136 : 150, rt = big ? 112 : 128;
        ticks += `<line x1="${(200 + c * r0).toFixed(1)}" y1="${(200 - sn * r0).toFixed(1)}" x2="${(200 + c * 168).toFixed(1)}" y2="${(200 - sn * 168).toFixed(1)}" class="${big ? 'l5' : 'l1'}" data-i="${i}"/><circle cx="${(200 + c * 173).toFixed(1)}" cy="${(200 - sn * 173).toFixed(1)}" r="4.5" class="dt" data-i="${i}"/><text x="${(200 + c * rt).toFixed(1)}" y="${(200 - sn * rt + (big ? 9 : 5)).toFixed(1)}" class="${big ? 't5' : 't1'}">${i}</text>`;
      }
      area.innerHTML = `<svg class="vt-dial" viewBox="0 0 400 226"><path d="M20 200A180 180 0 0 1 380 200Z" class="bg"/>${ticks}<g class="ptr"><path d="M200 204L192 200L200 44L208 200Z"/></g><circle cx="200" cy="200" r="15" class="hub"/></svg><div class="vt-kg">kg</div><div class="vt-plat"><img src="img/dog_1.webp"></div>`;
      opts.style.display = 'flex'; sayV('Ile waży twój piesek?');
      setTimeout(() => { const p = area.querySelector('.ptr'); if (p) p.style.transform = `rotate(${-90 + kg * 9}deg)`; }, 300);
      numPad(opts, kg, () => {
        if (!live(me)) return; V.w = 1; tnSave(); sync(); bell(523, 0.03, 0.3); bell(659, 0.03, 0.4, 0.16);
        area.querySelector('.vt-dial').classList.add('help'); const k = area.querySelector('.vt-kg'); k.textContent = kg + ' kg'; k.classList.add('on');
        setTimeout(() => { if (live(me)) closeX(); }, 2400);
      }, () => { if (live(me)) helpS(); });                         // Hilfe OHNE Zahlen: von der Fünfer-Zahl davor leuchtet Strich um Strich bis zum Zeiger (weiterzählen)
      let hrun = 0;
      async function helpS() {
        const dl = area.querySelector('.vt-dial'); if (!dl) return; const my = ++hrun, b0 = Math.floor(kg / 5) * 5;
        dl.querySelectorAll('.hl').forEach((e) => e.classList.remove('hl'));
        for (let i = b0; i <= kg; i++) { await wait(i === b0 ? 250 : 560); if (!live(me) || my !== hrun) return; dl.querySelectorAll('[data-i="' + i + '"]').forEach((e) => e.classList.add('hl')); bell(196 + (i - b0) * 22, 0.02, 0.14); }
      }
    }
    // Tisch: abhören, Fieber messen, bürsten, Guetzli
    const TOOLS = [['h', 'vt_0'], ['t', 'vt_1'], ['b', 'vt_4'], ['c', 'vt_3']];
    const LEAF = [[314, 150], [364, 186], [270, 124]];
    const tableDone = () => V.h && V.t && V.b;
    function tray(me) {
      opts.innerHTML = '<div class="vt-tray"></div>'; const t = opts.firstChild;
      TOOLS.forEach(([k, n]) => { const b = $('div', 'vt-tool' + (V[k] ? ' done' : '') + (k === 'c' && !tableDone() ? ' wait' : ''), t); b.dataset.k = k; b.innerHTML = '<img src="img/' + n + '.webp">'; b.addEventListener('pointerdown', (e) => { e.stopPropagation(); use(k, me, b); }); });
    }
    const fly = (n, h, x, y, rot) => { const m = MAN[n], e = document.createElement('img'); e.src = 'img/' + n + '.webp'; e.className = 'vt-fly'; e.style.height = h + 'px'; e.w = h * m.w / m.h; e.style.left = 357 - e.w / 2 + 'px'; e.style.top = '330px'; area.appendChild(e); void e.offsetWidth; e.style.left = x + 'px'; e.style.top = y + 'px'; if (rot) e.style.transform = 'rotate(' + rot + 'deg)'; return e; };
    function tableStart(me) {
      area.innerHTML = '<div class="vt-tab"></div><img class="vt-dog" src="img/dog_1.webp"><div class="vt-heart">💗</div><div class="vt-cnt"></div><div class="vt-temp"><b>38°</b><i>✓</i></div>';
      if (!V.b) LEAF.forEach(([x, y], i) => { const l = $('div', 'vt-leaf', area); l.textContent = '🍂'; l.style.left = x + 'px'; l.style.top = y + 'px'; l.style.transform = 'translate(-50%,-50%) rotate(' + (i * 70 - 40) + 'deg)'; l.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (live(me) && !ACTV) brush(l, me); }); });
      area.querySelector('.vt-dog').addEventListener('pointerdown', () => { if (live(me) && HQ) beats(me, false); });
      opts.style.display = 'flex'; sayV(''); tray(me);
    }
    async function beats(me, show) {                                  // das Herz klopft: sichtbar (Herz pulsiert) und leise hörbar
      if (BEAT) return; BEAT = true; const h = area.querySelector('.vt-heart'), c = area.querySelector('.vt-cnt'); if (c) c.innerHTML = ''; let cn = 0; await wait(400);
      for (let i = 1; i <= V.hb; i++) {
        if (!live(me) || !h || !h.isConnected) break;
        h.classList.remove('b'); void h.offsetWidth; h.classList.add('b'); bell(98, 0.05, 0.14); bell(123, 0.035, 0.12, 0.17);
        if (show) { const d = $('s', '', c); d.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (d.textContent) return; d.textContent = ++cn; d.classList.add('cnt'); bell(294, 0.02, 0.1); }); }   // Punkt ohne Zahl; die Zahl kommt erst, wenn sie ihn antippt (Zählen durch Berühren)
        await wait(780);
      }
      BEAT = false;
    }
    async function brush(l, me) {
      ACTV = true; const x = parseFloat(l.style.left), y = parseFloat(l.style.top), t = fly('vt_4', 130, x - 20, y - 118, -18);
      await wait(560); t.classList.add('sw'); bell(196, 0.02, 0.1); bell(220, 0.02, 0.1, 0.2); await wait(560);
      l.classList.add('off'); await wait(380); l.remove(); t.remove();
      if (live(me) && !area.querySelector('.vt-leaf')) { V.b = 1; tnSave(); const d = area.querySelector('.vt-dog'); if (d) { d.classList.remove('shine'); void d.offsetWidth; d.classList.add('shine'); } bell(523, 0.03, 0.3); }
      if (live(me)) tray(me); ACTV = false;
    }
    async function use(k, me, b) {
      if (!live(me) || ACTV) return;
      if (V[k]) { pop(b); return; }
      if (k === 'c' && !tableDone()) { opts.querySelectorAll('.vt-tool:not(.done):not(.wait)').forEach(pop); return; }   // das Guetzli gibt es zum Schluss
      if (k === 'b') { const l = area.querySelector('.vt-leaf'); if (l) brush(l, me); return; }
      ACTV = true;
      if (k === 'h') {
        const t = fly('vt_0', 150, 402 - 0.86 * 84.5, 190 - 0.87 * 150);  // der Kopf des Stethoskops liegt auf der Brust
        await wait(650); await beats(me, false); if (!live(me)) return;
        HQ = true; sayV('Ile razy bije serce?');
        numPad(opts, V.hb, () => {
          if (!live(me)) return; HQ = false; V.h = 1; tnSave(); bell(523, 0.03, 0.3);
          setTimeout(() => { if (!live(me)) return; t.remove(); const c = area.querySelector('.vt-cnt'); if (c) c.innerHTML = ''; sayV(''); tray(me); ACTV = false; }, 1300);
        }, () => { if (live(me)) beats(me, true); });                 // Hilfe: nochmals hören, jeder Schlag legt einen Punkt hin (ohne Zahl)
        return;
      }
      if (k === 't') {
        const tw = 150 * MAN.vt_1.w / MAN.vt_1.h, t = fly('vt_1', 150, 510 - tw / 2, -38, 80);   // liegt quer, die Spitze am Ohr
        await wait(900); if (!live(me)) return; const tp = area.querySelector('.vt-temp'); tp.classList.add('on'); bell(330, 0.025, 0.2);
        await wait(900); if (!live(me)) return; tp.classList.add('ok'); V.t = 1; tnSave(); sayV('Nie ma gorączki. Wszystko dobrze.');
        await wait(2600); if (!live(me)) return; t.remove(); tp.className = 'vt-temp'; sayV(''); tray(me); ACTV = false; return;
      }
      if (k === 'c') {
        const t = fly('vt_3', 70, 448, 222, 80);                       // das Guetzli liegt vor ihm auf dem Tisch
        await wait(650); if (!live(me)) return; const d = area.querySelector('.vt-dog'); d.src = 'img/dog_eat.webp'; d.classList.add('eat');
        for (let i = 1; i <= 3; i++) { await wait(520); if (!live(me)) return; t.style.clipPath = `inset(0 0 ${i * 34}% 0)`; bell(196 + i * 12, 0.02, 0.1); }
        t.remove(); await wait(300); if (!live(me)) return; d.src = 'img/dog_1.webp'; d.classList.remove('eat'); const h = area.querySelector('.vt-heart'); h.classList.remove('b'); void h.offsetWidth; h.classList.add('b');
        V.c = 1; V.n = (V.n || 0) + 1; tnSave(); sync(); tray(me); sayV('Twój piesek jest zdrowy.'); bell(523, 0.03, 0.3); bell(659, 0.03, 0.4, 0.16);
        setTimeout(() => { if (live(me)) closeX(); }, 3400); ACTV = false;
      }
    }
    VETX = { V, spot: () => SPOT, busy: () => BUSY, mode: () => MODE, actv: () => ACTV, POS, use: (k) => { const b = opts.querySelector('.vt-tool[data-k="' + k + '"]'); if (b) use(k, RUN, b); } };
  })();

  window.__x32 = { BK, FOOD, on: () => ON.map((o) => o.i), pay: () => PAY, eat, BX, say, LIB: LIBX, POST: POSTX, VET: VETX, FW: { place, onIn, say, hush, pop, KEYS } };   // FW: Baukasten für weitere Orte (extra33.js)
})();
