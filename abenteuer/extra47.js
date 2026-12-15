'use strict';
// ---------- Sterne oben rechts überall + Haus-Knopf draussen (Daniel 13.12.2026) ----------
// 1. Sterne: bisher gab es die Anzeige nur in den Nah-Bildern. Jetzt steht sie auch in der Welt oben rechts (der Ortsname rückt daneben),
//    und alle Anzeigen zeigen immer den gleichen, aktuellen Stand.
// 2. Haus-Knopf 🏠 (nur draussen: Strasse, Park, Bauernhof): er fragt zuerst. Bei Ja läuft sie von selbst im Zeitraffer heim
//    (über die Strasse geht sie wie immer: warten, schauen, gehen). Vom Bauernhof fährt sie mit dem Bus heim. Keine Sterne.
(() => {
  // ----- 1. Sterne
  const ws = $('div', 'cstars', stage); ws.id = 'wstars';
  const lab = document.getElementById('floorno');
  function stars() {
    const t = '⭐ ' + starCount;
    document.querySelectorAll('.cstars').forEach((e) => { if (e.textContent !== t) e.textContent = t; });
    if (lab) { const r = 14 + ws.offsetWidth + 8; if (lab.__r !== r) { lab.__r = r; lab.style.right = r + 'px'; } }
  }
  setInterval(stars, 250); stars();

  // ----- 2. Haus-Knopf
  const ST = 11, PK = 12, FARM = 22, FAST = 2.6, Q = 'Möchtest du nach Hause?';
  const btn = $('div', '', stage); btn.id = 'homebtn'; btn.textContent = '🏠';
  let fast = false, t0 = 0, leg = 0;
  const viewOpen = () => (typeof XO !== 'undefined' && !!XO) || !!(window.__x41 && window.__x41.open && window.__x41.open()) || !!(window.__x35 && window.__x35.on && window.__x35.on());
  const evRun = () => { try { return !!(window.__x29 && window.__x29.state().run); } catch (_) { return false; } };
  const outside = () => G.f === ST || G.f === PK || G.f === FARM;
  function stop() { if (!fast) return; fast = false; window.__fast = 1; if (G.f !== ST) G.spd = 1; btn.classList.remove('go'); }
  function begin() { fast = true; t0 = performance.now(); window.__fast = FAST; btn.classList.add('go'); }
  function go() {
    if (!outside() || G.busy || viewOpen() || evRun()) return;
    if (G.f === FARM) { const FA = window.__farm; if (!FA || !FA.free()) return; begin(); leg = 3; FA.homeGo(); return; }
    begin();
    if (G.f === PK) { const g = floors[PK].querySelector('[data-act="pkout"]'); leg = 1; ACT.pkout(g ? +g.dataset.x : 150); return; }
    leg = 2; ACT.sthome();
  }
  // Der Zeitraffer endet, wenn sie daheim ist, wenn das Kind selbst wieder tippt, wenn etwas dazwischenkommt, oder nach zwei Minuten.
  stage.addEventListener('pointerdown', () => { if (fast) stop(); }, true);
  setInterval(() => {
    btn.classList.toggle('on', outside() && !viewOpen());
    if (!fast) return;
    if (!outside() || evRun() || performance.now() - t0 > 120000) { stop(); return; }
    if (G.f !== ST) G.spd = FAST;                                   /* im Park und auf dem Hof gilt die Geschwindigkeit direkt (auf der Strasse rechnet extra28.js sie jeden Moment neu) */
    if ((leg === 1 || leg === 3) && G.f === ST && !G.busy) { leg = 2; ACT.sthome(); }   /* aus dem Park heraus oder nach der Busfahrt vom Hof: weiter zur Haustüre */
    if (leg === 3 && viewOpen()) stop();
  }, 200);
  let waitT = 0;
  btn.addEventListener('pointerdown', (e) => { e.stopPropagation(); press(0); });
  function press(n) {
    clearTimeout(waitT); if (!outside() || viewOpen() || evRun()) return;
    if (!n) { btn.classList.remove('pop'); void btn.offsetWidth; btn.classList.add('pop'); }
    if (G.busy) { if (n < 16) waitT = setTimeout(() => press(n + 1), 250); return; }   /* sie läuft noch aus einem Laden: der Tipp gilt, sobald sie draussen steht (höchstens 4 Sekunden) */
    if (G.f === FARM) {                                             /* auf dem Hof: erst die Eier zu Oma, erst die Ziege zurück */
      const FA = window.__farm, K = window.__fk; if (!FA || !FA.free()) return; const m = FA.fm();
      if (m.dn && m.dn.goat && K && K.T && K.T.s8) { FA.meSay(K.T.s8); return; }
      const why = FA.homeWhy(); if (why) { FA.meSay(why); return; }
    }
    const A = window.__x41 && window.__x41.ask; if (!A) { go(); return; }
    A({ pic: G.f === FARM ? '🚌' : '🏠', q: Q, yes: [G.f === FARM ? '🚌' : '🏠', 'Ja'], no: ['✕', 'Nein'], ms: 12000, then: (v) => { if (v) go(); } });
  }
  window.__x47 = { go, stop, fast: () => fast, btn, Q };
})();
