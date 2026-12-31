'use strict';
/* Erst erklären, dann tippen (Daniel 29.12.2026: "Es sollte zuerst erklärt werden und erst nachher sollte man interagieren können").
   Gleiche Datei in abenteuer/ und przygoda/. Sie legt sich von aussen um voPlay und voAfter (voice.js) und hält Tipps an, solange
     1. ein Satz gesprochen wird oder gleich beginnt (einzelne Wörter und Zahlen sperren nicht, sonst stockt das Buchstabieren; Erinnerungen, voErinnert in voice.js, auch nicht: den Satz kennt sie schon),
     2. ein neuer Satz ohne Aufnahme da steht: kurze Lesezeit, einmal alle 90 Sekunden,
     3. gerade etwas falsch war (Klasse "no" oder "nope"): kurze Pause, bei schnellem Raten länger.
   Immer frei: Zurück-Knöpfe, herumlaufen, Klavier, Springreiten (Tippen im Takt), Trampolin, das Eltern-Menü. Angefangenes Ziehen läuft weiter.
   Tippt sie zu früh, erscheint ein Lautsprecher beim Finger und bleibt, bis sie dran ist.
   Test: window.__erst.off = true schaltet alles aus; __erst.locked() sagt, ob gerade gesperrt ist. */
(function () {
  if (typeof voPlay !== 'function' || typeof voBusy !== 'function') return;
  const PL = typeof voNorm === 'function';
  const TAIL = 250, STALL = 2500, MAX = 30000, WRONG = [900, 1600, 2400];
  const FREE = '.fa-chip,#farv .trk,.xv-x,.ck-x,.dh-x,.bk-x,.ty-x,.cb-x,.pl-home,#cu,.gk-ride,#floorno,#rsbox';
  const FREE_ACT = { gktramp: 1, vltramp: 1 };
  const QUIET = '[data-novo],.bk-page,.lb-tx';                     // Geschichten liest sie selbst, im eigenen Tempo
  const E = window.__erst = { off: false, blocked: 0 };
  const norm = (t) => (PL ? voNorm(t) : String(t || '').replace(/[⭐✨]/g, '').trim());
  const has = (t) => (PL ? voFind(t).length > 0 : !!VO[t]);
  const sentence = (t) => t.length >= 12 && (/[.!?:…]$/.test(t) || t.split(' ').length > 5);   // Titel und Schilder (ohne Punkt) sperren nicht

  /* ----- läuft gerade ein Satz? ----- */
  let talk = false, since = 0, lastBusy = 0, wait = 0, pos = -1, posAt = 0, el0 = null, next = null;
  const hold = (ms) => { wait = Math.max(wait, Date.now() + ms); };
  const play0 = voPlay;
  voPlay = function (t) {
    const r = play0.apply(this, arguments);
    if (r) { const s = norm(t); if (next && next.t === s) next = null; talk = sentence(s) && !(typeof voErinnert !== 'undefined' && voErinnert); since = posAt = Date.now(); pos = -1; el0 = null; if (talk) lastBusy = since; }
    return r;
  };
  const after0 = voAfter;
  voAfter = function (fn, min, n) { if (!n) hold((min || 0) + 150); return after0.apply(this, arguments); };
  function speaking() {
    if (!talk || !voBusy()) return false;
    const now = Date.now(), c = voEl ? voEl.currentTime : 0;
    if (voEl !== el0 || c !== pos) { el0 = voEl; pos = c; posAt = now; }
    return now - posAt < STALL && now - since < MAX;                  // hängt die Aufnahme, geht es trotzdem weiter
  }
  /* ein Satz ist vorgemerkt, wartet aber noch, bis ein anderer (oder ein Wort) fertig ist */
  function waiting() {
    if (!next) return false; const now = Date.now(); if (voBusy()) next.idle = now;
    if (now - next.at < 9000 && (now - next.at < 650 || now - next.idle < 500)) return true;
    next = null; return false;
  }
  function locked() {
    if (E.off || (typeof CU !== 'undefined' && CU)) return false;
    const now = Date.now(); if (speaking()) { lastBusy = now; return true; }
    return waiting() || now < wait || (talk && now - lastBusy < TAIL);
  }
  E.locked = locked; E.hold = hold;

  /* ----- neue Texte und falsche Antworten ----- */
  const read = {}; let readAt = 0, tapAt = 0, wrongAt = 0, wrongN = 0;
  const soon = (t) => typeof voSeen !== 'undefined' && voSeen[t] && Math.abs(Date.now() - voSeen[t]) < 90;   // voice.js hat ihn eben vorgemerkt
  function text(el) {
    const raw = el.textContent || ''; if (raw.length < 12 || raw.length > 420) return;
    const t = norm(raw); if (!sentence(t)) return;
    if (soon(t)) { next = { t, at: Date.now(), idle: Date.now() }; return; }
    if (t.length < 20 || t.length > 200 || !/[.!?…]$/.test(t) || has(t)) return;
    const now = Date.now(); if (read[t] && now - read[t] < 90000) return;
    if (el.closest(QUIET)) return; const r = el.getBoundingClientRect(); if (r.width < 1 || r.right < 0 || r.left > innerWidth || r.bottom < 0 || r.top > innerHeight) return;
    read[t] = now; if (now > readAt + 6000) readAt = now;
    wait = Math.max(wait, Math.min(readAt + 5000, now + Math.min(4500, 700 + t.length * 45)));   // mehrere stumme Sätze nacheinander: zusammen höchstens 5 Sekunden
  }
  function wrong() {
    const now = Date.now(); if (now - tapAt > 1500 || now - wrongAt < 300) return;
    wrongN = now - wrongAt < 7000 ? Math.min(WRONG.length - 1, wrongN + 1) : 0; wrongAt = now; hold(WRONG[wrongN]);
  }
  const NO = /(^|\s)(no|nope)(\s|$)/;
  new MutationObserver((ms) => {
    for (const m of ms) {
      if (m.type === 'attributes') { if (NO.test(m.target.className) && !NO.test(m.oldValue || '')) wrong(); continue; }
      const e = m.target.nodeType === 3 ? m.target.parentElement : m.target; if (e) text(e);
      for (const a of m.addedNodes) if (a.nodeType === 1 && a.firstChild) text(a);
    }
  }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class'], attributeOldValue: true });

  /* ----- zu früh getippt: Lautsprecher beim Finger ----- */
  const st = document.createElement('style');
  st.textContent = `.erst{position:fixed;width:84px;height:84px;margin:-104px 0 0 -42px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#fff3cf 60%,#ffe09a);border:4px solid #fff;box-shadow:0 5px 14px rgba(0,0,0,.3);z-index:99999;pointer-events:none;animation:erstin .22s ease-out 1}
.erst svg{position:absolute;inset:12px;width:52px;height:52px}
.erst path{fill:none;stroke:#7a1e55;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.erst path.v{fill:#7a1e55}
.erst path.w{animation:erstw 1.1s ease-in-out infinite}
.erst path.w2{animation-delay:.22s}
.erst.weg{opacity:0;transform:scale(.6);transition:opacity .2s,transform .2s}
@keyframes erstin{from{transform:scale(.4);opacity:0}to{transform:scale(1);opacity:1}}
@keyframes erstw{0%,100%{opacity:.2}50%{opacity:1}}`;
  document.head.appendChild(st);
  let cue = null, cueT = 0;
  function show(x, y) {
    if (!cue) {
      cue = document.createElement('div'); cue.className = 'erst'; cue.dataset.novo = 1;
      cue.innerHTML = '<svg viewBox="0 0 24 24"><path class="v" d="M4 9.5h3.2L11.5 6v12l-4.3-3.5H4z"/><path class="w" d="M15 9.2a4 4 0 0 1 0 5.6"/><path class="w w2" d="M17.8 6.6a7.6 7.6 0 0 1 0 10.8"/></svg>';
      document.body.appendChild(cue);
      cueT = setInterval(() => { if (locked()) return; clearInterval(cueT); const c = cue; cue = null; c.classList.add('weg'); setTimeout(() => c.remove(), 230); }, 100);
    }
    cue.style.left = Math.max(48, Math.min(innerWidth - 48, x)) + 'px'; cue.style.top = Math.max(108, Math.min(innerHeight - 4, y)) + 'px';
  }

  /* ----- der Riegel: vor allen anderen ----- */
  function free(e) {
    const t = e.target; if (!t || !t.closest) return true;
    if (t.closest(FREE)) { talk = false; wait = 0; next = null; return true; }     // Zurück: was hier gesprochen wurde, hält sie draussen nicht mehr auf
    const b = t.closest('.cbtn'); if (b && /^\s*✕/.test(b.textContent)) { talk = false; wait = 0; next = null; return true; }
    const f = typeof floors !== 'undefined' && floors.find((x) => x && x.contains(t));
    if (!f && t !== stage) return false;
    const a = window.tapAct ? window.tapAct(t, e.clientX, e.clientY) : t.closest('[data-act]');
    return !a || !!FREE_ACT[a.dataset.act];                           // herumlaufen darf sie immer
  }
  let shut = false;
  const stop = (e) => { e.stopImmediatePropagation(); if (e.cancelable) e.preventDefault(); };
  addEventListener('pointerdown', (e) => {
    shut = false; if (!e.isTrusted) return;
    if (locked() && !free(e)) {
      shut = true; E.blocked++; const x = e.clientX, y = e.clientY, im = typeof floors !== 'undefined' && floors.some((q) => q && q.contains(e.target));
      if (!(im && window.__zieh && __zieh.nur(e, () => show(x, y)))) show(x, y);      // im Haus: ziehen darf sie immer (fluss.js), der Lautsprecher kommt erst beim Loslassen
      stop(e); return;
    }
    tapAt = Date.now();
  }, true);
  ['touchstart', 'mousedown', 'click'].forEach((n) => addEventListener(n, (e) => { if (shut && e.isTrusted) stop(e); }, { capture: true, passive: false }));
})();
