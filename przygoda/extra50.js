/* Klein starten (nur Abenteuer-Fassung). Daniels Regeln vom 13.12.2026: "Die neuen Orte sollen sich für Spieler öffnen. Und Schlafen ist kein Muss."
   Die Welt geht durchs Spielen auf, nie durch Warten, und sie kann nirgends stecken bleiben:
   Stufe 0  nur Haus und Garten                    -> nach 5 verschiedenen Dingen im Haus lädt Mama zum Bäcker ein
   Stufe 1  Mama lädt ein: zusammen zum Bäcker       -> wieder zu Hause bekommt sie den Hausschlüssel
   Stufe 2  die Strasse ist offen                   -> nach 3 verschiedenen Orten an der Strasse sagt Mama den ersten Schultag an
   Stufe 3  am nächsten Morgen unter der Woche lädt Mama ein: erster Schultag (die Woche beginnt an einem Montag) -> bei der Schule angekommen
   Stufe 4  die Schule ist offen                    -> nach der ersten Schulstunde ruft Oma noch am selben Tag an (danach wie gewohnt am Samstag)
   Stufe 5  der Bauernhof ist offen                 -> nach 3 Schulstunden hängt der Ausflugs-Zettel (Stufe 6, Planetarium: folgt)
   Jede Einladung kann sie liegen lassen, sie bleibt bestehen. Der Tag geht mit dem Spielen weiter: bleibt ein Ruf von Mama
   liegen, kommt nach einer Weile der nächste, und nach dem Ruf zum Bett beginnt ohne Schlafen ein neuer Tag.
   Braucht: extra36.js (Tagesablauf, fragt window.__ks), extra35.js (Bus), extra28.js (Strasse), extra45.js / extra49.js (Oma ruft an).
   Test-Schalter: localStorage th_ksoff = 1 oder window.KSOFF: alles ist offen wie bisher.
   Mama geht sichtbar mit: im Haus läuft sie zur Haustüre, draussen geht sie neben ihr (extra39.js, Figur 4 = Bilder fk4_*, process50.py),
   in der Bäckerei steht sie bei der Türe, vor der Schule winkt sie und geht heim. Der Schulthek steht ab Stufe 3 an der Türe, der Hausschlüssel hängt ab Stufe 2 daneben.
   NOCH OFFEN: die neuen Sätze sind noch stumm (Aufnahme erst nach Daniels Ja); Ausflugs-Zettel und Reisecar kommen mit dem Planetarium. */
(function () {
  if (typeof TN === 'undefined' || typeof NPC === 'undefined' || !NPC.mom || !NPC.mom.el || !window.__x36) return;
  const X36 = window.__x36, DY = X36.DY, M = NPC.mom;
  let OFF = !!window.KSOFF; try { if (localStorage.getItem('thpa_ksoff')) OFF = true; } catch (_) {}
  const fresh = !TN.ks || typeof TN.ks.st !== 'number';
  const KS = fresh ? (TN.ks = { st: 0, did: [], pl: [], les: 0, esc: '', got: 0, n: 0 }) : TN.ks;
  if (fresh && !OFF) { KS.wd = (7 - (((DY.n || 1) + 3) % 7)) % 7; tnSave(); }   // die Abenteuer-Woche beginnt an einem Montag (extra49.js rechnet TN.ks.wd dazu)
  const X49 = window.__x49 || { free: () => false }, X39 = window.__x39 || null;
  const DX = typeof TDX === 'number' ? TDX : 3306, MX = DX - 190, WIN = typeof WINTER !== 'undefined' && WINTER;   // MX: Mamas Platz neben der Haustüre
  const keep = () => tnSave();
  const NEED = { home: 5, pl: 3, les: 3, wait: 10 };
  const T = {
    not: 'Niedługo wyjdziemy razem. Najpierw rozejrzyj się po domu.',
    bak: 'Chodź, pójdziemy razem do piekarni!',
    go: 'Super, idę z tobą.',
    key: 'Świetnie ci poszło. Oto twój własny klucz do domu.',
    sch0: 'Niedługo zaczyna się szkoła.',
    sch: 'Dziś jest twój pierwszy dzień w szkole! Odprowadzę cię.',
    sch1: 'Jutro jest twój pierwszy dzień w szkole!',
    sch2: 'W poniedziałek jest twój pierwszy dzień w szkole!',
    sch3: 'To jutro pójdziemy do szkoły.',
    bye: 'Miłego dnia w szkole! Drogę już znasz.',
    far0: 'Do dziadka i babci pojedziemy niedługo.',
    day: 'Zaczyna się nowy dzień.',
  };
  const PLACES = [6, 7, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21];        // Laden, Coiffeur, Park, Bäckerei, Bibliothek, Post, Tierarzt, Polizei, Feuerwehr, Freunde
  const SKIP = { lift: 1, town: 1, npc: 1, dog: 1, poke: 1, gdoor: 1, treeout: 1, kal: 1, season: 1, shop: 1, album: 1, hatch: 1, ladder: 1, atdown: 1, pasback: 1, twdoor: 1 };   // zählt nicht als "etwas gemacht"
  const inHouse = () => (G.f >= 0 && G.f <= 3) || (G.f >= 8 && G.f <= 10) || (G.f >= 25 && G.f <= 31), night = () => typeof NIGHT !== 'undefined' && NIGHT, view = () => typeof XO !== 'undefined' && !!XO;
  const speak = (t) => (typeof voAfter === 'function' ? voAfter : setTimeout)(() => { if (typeof voPlay === 'function') voPlay(t); }, 350);
  const $ = (t, c, p) => { const e = document.createElement(t); if (c) e.className = c; if (p) p.appendChild(e); return e; };

  // ----- Mama spricht: neben ihr als Blase, sonst als Ruf durchs Haus
  const call = $('div', 'day-call', stage); let callT = 0, mSay = -1e9;
  function mama(text, head) {
    X36.CALM.mark();
    if (X39 && X39.K.n === 4 && X39.K.on) X39.say(text, 3600);        // draussen neben ihr
    else if (G.f === M.f && M.x > camX + 30 && M.x < camX + 994 && M.el.style.opacity !== '0') { npcSay(M, text, head || 'Mama mówi:'); mSay = performance.now(); }
    else { call.innerHTML = '<small>' + (head || 'Mama woła:') + '</small>' + text; call.classList.add('on'); clearTimeout(callT); callT = setTimeout(() => call.classList.remove('on'), 5200); }
    speak(text); tone(784, 0.1, 'sine', 0.07); tone(988, 0.14, 'sine', 0.07, 0.11);
  }
  const INV = { 1: { ic: '🥐', text: T.bak }, 3: { ic: '🎒', text: T.sch } };
  const morning = () => DY.ph === 0 && !X49.free();                       // der erste Schultag beginnt an einem Morgen unter der Woche
  const inv = () => (OFF || KS.esc || (KS.st === 3 && !morning()) ? null : INV[KS.st] || null);   // eine offene Einladung (noch nicht losgegangen)
  // Von sich aus lädt Mama einmal ein (den ersten Schultag einmal pro Spieltag), erinnert frühestens nach 10 Minuten und danach höchstens jede Stunde.
  // Das steht im Spielstand (tk was, tc wie oft, tt wann): Heimkommen oder Neustart löst keinen neuen Ruf aus. Ihre Blase zeigt die Einladung immer.
  const CALM = X36.CALM, invKey = () => KS.st + ':' + (KS.st === 3 ? DY.n || 1 : 0);
  let lastTell = -1e9;
  function tell() { const i = inv(); if (!i) return; const k = invKey(); KS.tc = KS.tk === k ? (KS.tc || 0) + 1 : 1; KS.tk = k; KS.tt = Date.now(); lastTell = performance.now(); mama(i.text); }
  const tellDue = () => {
    if (KS.tk !== invKey()) return CALM.free(String(KS.tk || '').split(':')[0] === String(KS.st) ? 0 : 60000);   // eine neue Stufe soll sie bald erfahren
    const d = Date.now() - KS.tt; return !(d >= 0 && d < (KS.tc < 2 ? 600000 : 3600000)) && CALM.free();
  };
  let stT = -1e9;                                                          // nach einer neuen Stufe lässt Mama ihr einen Moment Ruhe
  function setSt(n) { KS.st = n; KS.esc = ''; KS.got = 0; KS.n = 0; if (n === 2) KS.kd = DY.n || 1; keep(); stT = performance.now(); }

  // ----- Mama geht mit: zur Haustüre, hinaus (extra39.js zeigt sie auf der Strasse), wieder heim
  let mOut = false, mWait = false, mT = -1e9, mIn = null, byeSaid = false;
  const mFree = () => !M.task || M.task === 'ks' || M.task === 'back';
  function mHome() { if (!mFree() || mOut) return; M.el.style.pointerEvents = ''; M.task = 'back'; npcGo('mom', M.home, 120, () => { M.task = null; }); }
  function mDoor() { if (!mFree() || M.el.style.opacity === '0') return; M.task = 'ks'; mT = performance.now(); M.el.style.pointerEvents = 'none'; npcGo('mom', MX, 360); }   // sie nimmt der Türe und dem Lift keinen Tipp weg
  function mHide() { mOut = true; call.classList.remove('on'); M.go = null; M.cb = null; M.el.classList.remove('walking'); M.task = 'ks'; npcShow(M, false); }
  function mBack(door) {                                                   // door: sie kommen zusammen zur Türe herein
    mOut = false; npcShow(M, true); M.go = null; M.el.classList.remove('walking');
    if (door) { npcPut(M, MX); M.task = 'ks'; M.el.style.pointerEvents = 'none'; mT = performance.now(); mWait = true; } else { npcPut(M, M.home); M.task = null; }
  }
  setInterval(() => { if (M.go != null && performance.now() - mSay < 6000 && typeof sayEl !== 'undefined' && sayEl && sayEl.parentNode === floors[M.f]) sayEl.style.left = M.x + 'px'; }, 50);   // ihre Sprechblase geht mit ihr mit

  // ----- Schulthek an der Türe (ab der Ansage des ersten Schultags), Hausschlüssel am Haken daneben (ab Stufe 2)
  const thek = sp(0, 'ks_thek', DX - 100, 622, 112, { act: 'ksthek', z: 4 }); thek.classList.add('ks-th');
  const keyEl = sp(0, 'ks_schluessel', DX - 147, 384, 84, { act: 'kskey', z: 3 }); keyEl.classList.add('ks-key');
  const KEY0 = { l: keyEl.style.left, t: keyEl.style.top, w: keyEl.style.width, h: keyEl.style.height };
  function keyGive() {                                                     // Mama gibt ihn ihr: gross neben ihr, dann fliegt er an den Haken
    const h = 190, w = h * MAN.ks_schluessel.w / MAN.ks_schluessel.h;
    keyEl.style.transition = 'none'; keyEl.style.left = G.x - 120 - w / 2 + 'px'; keyEl.style.top = G.y - 330 - h / 2 + 'px'; keyEl.style.width = w + 'px'; keyEl.style.height = h + 'px'; keyEl.style.zIndex = 900;
    keyEl.classList.add('on', 'big'); fx('✨', G.x - 120, G.y - 380, G.f, 3); tone(1047, 0.16, 'sine', 0.06, 0.3); tone(1319, 0.22, 'sine', 0.06, 0.46);
    setTimeout(() => { keyEl.style.transition = ''; keyEl.classList.remove('big'); keyEl.style.left = KEY0.l; keyEl.style.top = KEY0.t; keyEl.style.width = KEY0.w; keyEl.style.height = KEY0.h; setTimeout(() => { keyEl.style.zIndex = 3; }, 1000); }, 3000);
  }
  const pop = (el) => { el.classList.remove('boing'); void el.offsetWidth; el.classList.add('boing'); };
  ACT.kskey = (x) => walkTo(x + 60, 672, () => { G.face = -1; pop(keyEl); fx('✨', x, 330, 0, 2); tone(1319, 0.12, 'sine', 0.05); });
  const thHand = $('div', 'ks-hand', gin); thHand.style.backgroundImage = 'url(img/ks_thek.webp)';
  setInterval(() => {                                                    // der Thek in ihrer Hand (Masse der Hand wie bei der Einkaufstasche, extra21.js)
    const hd = !OFF && KS.st === 3 && KS.esc === 'sch' && !G.sit; thHand.style.display = hd ? 'block' : 'none';
    if (hd) thHand.style.left = (typeof shown !== 'undefined' && shown !== 'girl_1' ? 82 : 67) - 31 + 'px';
  }, 120);
  ACT.ksthek = (x) => walkTo(x - 112, 686, () => { G.face = 1; pop(thek); if (inv()) tell(); else if (!KS.esc) mama(X49.free((DY.n || 1) + 1) || X49.free() ? T.sch2 : T.sch1); });
  function deco() {
    const th = !OFF && KS.st === 3 && KS.esc !== 'sch'; thek.style.display = th ? '' : 'none';   /* geht sie mit Mama los, nimmt sie den Thek in die Hand (Testrunde 1, B2) */

    const ky = !OFF && KS.st >= 2; keyEl.classList.toggle('on', ky); keyEl.style.pointerEvents = ky ? '' : 'none';
  }
  deco();

  // ----- was offen ist
  const open = (k) => OFF || (k === 'farm' ? KS.st >= 5 : k === 'school' ? KS.st >= 4 || (KS.st === 3 && KS.esc === 'sch') : k === 'trip' ? KS.st >= 6 : KS.st >= 2 || !!KS.esc);
  const day = (ph) => OFF || (KS.st >= 2 && !inv() && !(KS.st === 3 && KS.esc) && (ph !== 0 || KS.st >= 4) && performance.now() - stT > 20000);   // läuft Mamas Tagesablauf gerade?

  // ----- Haustüre
  const town0 = ACT.town;
  ACT.town = function (x) {
    if (OFF || KS.esc) return town0.apply(this, arguments);
    if (KS.st === 0) { walkTo(x, 672, () => { G.face = -1; mama(T.not); }); return; }
    if (!inv()) return town0.apply(this, arguments);
    const dark = night() || OUT === '0';                                 // nachts oder im Pyjama gilt die Regel der Türe
    if (!dark) mDoor();                                                  // Mama geht schon los zur Türe
    walkTo(x, 672, () => {                                               // Stufe 1 oder 3: sie nimmt die Einladung an und geht mit Mama los
      if (dark) return town0.call(this, x);
      KS.esc = KS.st === 1 ? 'bak' : 'sch'; keep(); G.face = -1; mama(T.go); mDoor(); G.busy = true; const t0 = performance.now();
      const go = () => {                                                 // sie wartet, bis Mama bei der Türe ist (höchstens gut 4 Sekunden)
        const t = performance.now() - t0;
        if (t > 1500 && (Math.abs(M.x - MX) < 200 || t > 4400 || M.task !== 'ks')) { G.busy = false; if (inHouse()) town0.call(this, x); } else setTimeout(go, 120);
      };
      go();
    });
  };
  // ----- Schule: vor dem ersten Schultag ist die Türe zu
  if (typeof ACT.stin === 'function' && window.ST && window.ST.stGoTo) {
    const stin0 = ACT.stin, S = window.ST;
    ACT.stin = function (x, el) {
      if (el && el.dataset.k === 'shop' && !OFF && KS.st === 1) { S.stGoTo(x, 430, () => { G.face = 1; mama(T.bak); }); return; }   /* mit Mama auf dem Weg zum Bäcker: kein Einkaufszettel im Laden (Testrunde 1, B4) */
      if (el && el.dataset.k === 'school' && !open('school')) { S.stGoTo(x, 430, () => { G.face = 1; lgToast(T.sch0, 3400); speak(T.sch0); }); return; }
      if (el && el.dataset.k === 'school' && !OFF && KS.st === 3 && KS.esc === 'sch' && X39 && X39.K.n === 4 && !byeSaid) {   // erster Schultag: Mama verabschiedet sich vor der Türe
        S.stGoTo(x, 430, () => {
          G.face = 1; byeSaid = true; G.busy = true; const K = X39.K;
          setTimeout(() => { X39.say(T.bye, 3200); speak(T.bye); fx('👋', K.x, K.y - K.h - 70, 11, 1); }, 500);
          setTimeout(() => { G.busy = false; if (G.f === 11) stin0.call(this, x, el); }, 3400);
        });
        return;
      }
      return stin0.apply(this, arguments);
    };
  }
  // ----- Oma ruft an: das erste Mal gleich nach der ersten Schulstunde, danach wie gewohnt am Samstag
  const opa = (n, sat) => (OFF ? sat : KS.st >= 5 && (sat || n === KS.od));   // extra49.js fragt hier
  const sch = (now) => OFF || KS.st >= (now ? 4 : 3);                        // steht die Schule schon im Kalender (now: hat sie schon angefangen)?

  // ----- gezählt wird, was sie tut (game.js ruft das bei jedem Tipp auf ein Ding)
  let idle = 0, idlePh = -1;
  function act(k, el) {
    if (OFF || !k) return;
    if (k === 'ghclo') k = 'outfit';   /* die Kleider im Schrank (extra53.js) sind dasselbe Ding wie der Schrank */
    if (KS.st === 0 && inHouse() && !SKIP[k]) {
      const key = k + (k === 'use' && el ? ':' + (el.dataset.inst || el.dataset.fx || el.dataset.x) : '');
      if (!KS.did.includes(key)) { KS.did.push(key); keep(); if (KS.did.length >= NEED.home) { setSt(1); lastTell = performance.now() - 52000; } }
    }
    if ((day(DY.ph) || (KS.st === 3 && inv())) && !SKIP[k] && !(typeof meal !== 'undefined' && meal)) idle++;   // was sie tut, während ein Ruf von Mama liegen bleibt (nicht beim Tischdecken und Essen)
  }
  function lesson() { if (OFF) return; KS.les = (KS.les || 0) + 1; if (KS.st === 4) { setSt(5); KS.od = DY.n || 1; keep(); } else if (KS.st === 5 && KS.les >= NEED.les) setSt(6); else keep(); }

  // ----- Takt
  let wasHome = inHouse(), homeN = 9, back = !OFF && !!KS.esc && inHouse();   // back: sie ist eben nach Hause gekommen (wartet, bis das Bild wieder da ist); neu geladen mit Mama unterwegs zählt auch
  setInterval(() => {
    if (OFF) return;
    const f = G.f, home = inHouse(), now = performance.now(), busy = G.busy || view();
    homeN = home ? homeN + 1 : 0; if (home && !wasHome) back = true; if (!home) back = false;
    const came = back && homeN >= 3 && !busy; if (came) back = false;
    // Mama ist mit ihr unterwegs
    if (KS.esc && !home) { if (!mOut) mHide(); if (X39 && !X39.K.n && (f === 11 || f === 12)) X39.join(4); }
    if (mOut && home) mBack(true);                                        // zusammen wieder zur Türe herein
    const inB = !!KS.esc && f === 13;                                      // in der Bäckerei steht sie neben ihr vor der Theke (ein wenig hinter ihr, die Preise bleiben frei)
    if (inB && !mIn) { mIn = sp(13, 'fk4' + (WIN ? 'w' : '') + '_cf_1', 262, 689, 384, { z: 689, cls: 'q-nb' }); requestAnimationFrame(() => mIn && mIn.classList.add('on')); }
    else if (!inB && mIn) { mIn.remove(); mIn = null; }
    if (M.task === 'ks' && !mOut && !mWait && !KS.esc && now - mT > 8000 && !busy) mHome();   // sie ist doch nicht mitgekommen: Mama geht zurück
    // Einladung: Mama ruft sie, wenn es wieder Zeit dafür ist (tellDue)
    if (inv() && KS.st !== 1 && home && !busy && !night() && now - lastTell > 6000 && tellDue()) tell();
    // Stufe 1: mit Mama beim Bäcker gewesen und wieder zu Hause
    if (KS.st === 1 && KS.esc) {
      if (f === 13 && !KS.got) { KS.got = 1; keep(); }
      if (came) { if (KS.got) { setSt(2); G.face = -1; mama(T.key); keyGive(); } else { KS.esc = ''; keep(); } }
    }
    // Stufe 2: drei verschiedene Orte an der Strasse besucht
    if (KS.st === 2 && PLACES.includes(f) && !KS.pl.includes(f)) { KS.pl.push(f); keep(); }
    if (KS.st === 2 && KS.pl.length >= NEED.pl && home && !busy) { setSt(3); lastTell = now - 3000; if (!morning()) mama(X49.free((DY.n || 1) + 1) || X49.free() ? T.sch2 : T.sch1); }
    // Stufe 3: mit Mama bei der Schule angekommen
    if (KS.st === 3 && KS.esc) {
      if (f === 5 || f === 4) { setSt(4); X36.next(0); if (!byeSaid) { lgToast(T.bye, 4200); speak(T.bye); } byeSaid = false; }
      else if (came) { KS.esc = ''; keep(); }
    }
    // Der Tag geht weiter, auch wenn ein Ruf liegen bleibt (nie stecken bleiben, Schlafen ist kein Muss)
    if (KS.st >= 2 && !inv() && !KS.esc) {
      if (DY.ph < 2 && !X36.list() && KS.kd === (DY.n || 1)) { X36.next(2); idle = 0; }   // am Tag mit Mama beim Bäcker schickt sie Mama nicht noch einmal einkaufen
      if (DY.ph === 0 && KS.st < 3) { X36.next(1); idle = 0; }             // noch keine Schule: der Tag beginnt mit dem Nachmittag
      if (DY.ph !== idlePh) { idlePh = DY.ph; idle = 0; }
      if (idle >= NEED.wait && !busy && !night() && !(window.__fa && window.__fa.on())) {
        const m = typeof meal !== 'undefined' ? meal : 0;
        if (DY.ph === 0) X36.next(1);                                      // heute keine Schule: der Nachmittag beginnt
        else if (DY.ph === 1) { if (X36.list() && idle < NEED.wait * 2) return; X36.next(2); }   // mit Einkaufszettel wartet Mama doppelt so lang
        else if (DY.ph === 2 && !m) X36.next(3);
        else if (DY.ph === 3 && home) { DY.n = (DY.n || 1) + 1; X36.next(KS.st >= 3 ? 0 : 1); keep(); lgToast(T.day, 3600); speak(T.day); }
        idle = 0;
      }
    }
    // Stufe 3: bleibt die Einladung zum ersten Schultag den ganzen Morgen liegen, geht der Tag trotzdem weiter
    if (KS.st === 3 && !KS.esc && inv() && idle >= NEED.wait * 2 && !busy && !(window.__fa && window.__fa.on())) { X36.next(1); idle = 0; if (CALM.free()) mama(X49.free((DY.n || 1) + 1) ? T.sch2 : T.sch3); }   /* am Freitag ist morgen keine Schule (Testrunde 1, B1) */
    // Mama ist nicht mehr dabei
    if (X39 && X39.K.n === 4 && !KS.esc && !(window.__fa && window.__fa.on())) X39.leave();   /* familie.js: Ausflug mit Mama */
    if (mOut && !KS.esc) mBack(false);                                     // nach dem Abschied bei der Schule ist sie wieder zu Hause
    if (mWait && came) { mWait = false; setTimeout(mHome, KS.st === 2 ? 5200 : 1500); }
    if (mWait && home && !KS.esc && now - mT > 12000) { mWait = false; mHome(); }
    deco();
    wasHome = home;
  }, 500);

  window.__ks = { KS, T, NEED, inv, tell, open, day, act, lesson, opa, sch, off: () => OFF, set: setSt };
})();
