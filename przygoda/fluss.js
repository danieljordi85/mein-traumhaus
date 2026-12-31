'use strict';
/* Flüssig auf dem iPad (Daniel 31.12.2026: "stockt etwas", "beim Ziehen von links nach rechts muss man x-mal ziehen").
   Gleiche Datei in abenteuer/ und przygoda/. Wird vor erst.js geladen.
   1. Nur das Stockwerk, das man sieht, ist da (die anderen: display none). Vorher liefen alle Bewegungen in allen Stockwerken dauernd mit.
      Wer etwas auf einem anderen Stockwerk ausmessen will (offsetLeft, getBoundingClientRect), ruft vorher __wach(stock) auf.
   2. Auf langen Stockwerken (Garten, Strasse, Park) ruht alles, was mehr als eine Bildbreite entfernt ist. Es behält Platz und Masse, zeigt und bewegt sich aber nicht.
   3. Ziehen mit Schwung: nach dem Loslassen gleitet das Bild weiter und wird langsamer. Antippen hält es an. Mehrmals schnell ziehen wird schneller.
      Ziehen geht auch, während ein Satz gesprochen wird (erst.js fragt __zieh.nur).
   Test-Schalter: __fluss.off = true zeigt wieder alles. */
(function () {
  const F = window.__fluss = { off: false, v: 0 }, css = document.createElement('style');
  css.textContent = '.floor[data-aus]{display:none!important}[data-weit],[data-weit] *{visibility:hidden!important;animation:none!important;will-change:auto!important;mix-blend-mode:normal!important}#girl,#dog{will-change:transform}#stage:not(.night) .nsky *{animation:none!important}';
  document.head.appendChild(css);

  /* ===== 1. Stockwerke ===== */
  const wach = {}; let bereit = 0;
  window.__wach = (f) => { const fl = floors[f]; if (!fl) return; wach[f] = performance.now() + 60; if (fl.hasAttribute('data-aus')) fl.removeAttribute('data-aus'); };
  function stock() {
    const lo = Math.min(camY, camYT) - PH + 4, hi = Math.max(camY, camYT) + PH - 4, now = performance.now();
    for (let i = 0; i < floors.length; i++) {
      const fl = floors[i]; if (!fl) continue;
      const da = F.off || i === G.f || (i * PH > lo && i * PH < hi) || wach[i] > now;
      if (da === fl.hasAttribute('data-aus')) { if (da) fl.removeAttribute('data-aus'); else fl.setAttribute('data-aus', ''); }
    }
  }

  /* ===== 2. Weit weg auf langen Stockwerken ===== */
  const WEIT = 1100, geo = new WeakMap(); let nT = 0, letztes = null;
  const reist = (e) => { try { return e.getAnimations({ subtree: true }).some((a) => a.effect && a.effect.getKeyframes().some((k) => 'left' in k || 'offsetDistance' in k || (String(k.transform || '') + ' ' + String(k.translate || '')).match(/-?(\d{4,}|[4-9]\d\d)(\.\d+)?(px|%)/))); } catch (_) { return true; } };
  function mass(e, r) {                                                  /* wie weit ragt der Inhalt über den eigenen Rahmen hinaus? */
    let l = r.left, q = r.right; const all = e.getElementsByTagName('*');
    for (let i = 0; i < all.length; i++) { const c = all[i].getBoundingClientRect(); if (c.width) { if (c.left < l) l = c.left; if (c.right > q) q = c.right; } }
    const g = { n: all.length, a: l - r.left, b: q - r.right, nie: reist(e) }; geo.set(e, g); return g;
  }
  function weit() {
    const fl = floors[G.f]; if (!fl) return;
    if (letztes && letztes !== fl) { for (const e of letztes.querySelectorAll('[data-weit]')) e.removeAttribute('data-weit'); }
    letztes = fl; if (F.off) { for (const e of fl.querySelectorAll('[data-weit]')) e.removeAttribute('data-weit'); return; }
    if (maxX(G.f) < 3000) return;
    const s = stage.getBoundingClientRect(), k = s.width / 1024 || 1, lo = s.left - WEIT * k, hi = s.right + WEIT * k, an = [], aus = [];
    let neu = 0;
    const liste = [...fl.children];
    for (let j = 0; j < liste.length; j++) {
      const e = liste[j];
      if (e === girl || e === dog) continue;
      const h = e.hasAttribute('data-weit'), r = e.getBoundingClientRect(); let g = geo.get(e);
      if (!g || g.n !== e.getElementsByTagName('*').length) { if (h) { an.push(e); geo.delete(e); continue; } if (++neu > 60) continue; g = mass(e, r); }
      if (r.right + g.b - r.left - g.a > 3000 * k && e.children.length > 3) { liste.push(...e.children); continue; }   /* ein langer Behälter (Sternenhimmel, Schnee): seine Teile einzeln */
      const fern = !g.nie && (r.right + g.b < lo || r.left + g.a > hi);
      if (fern && !h) aus.push(e); else if (!fern && h) an.push(e);
    }
    an.forEach((e) => e.removeAttribute('data-weit')); aus.forEach((e) => e.setAttribute('data-weit', ''));
  }

  /* ===== 3. Ziehen mit Schwung ===== */
  const TAU = 0.62, MEHR = 1.3, MAXV = 5200; let sp = [], halt = false, nur = null, id = null, alt = 0;
  const frei = () => !(G.busy || CU || CK || LN || XO || window.EVON);
  window.__zieh = { nur: (e, cue) => { if (!frei()) return false; down = pt(e); down.t = stage; down.cx = e.clientX; down.cy = e.clientY; drag = false; nur = cue; return true; } };   /* erst.js: der Tipp gilt nicht, ziehen darf sie trotzdem */
  addEventListener('pointerdown', (e) => { halt = Math.abs(F.v) > 140; alt = halt ? F.v : 0; F.v = 0; nur = null; id = e.pointerId; sp = [[performance.now(), e.clientX]]; }, true);
  stage.addEventListener('pointerdown', () => { if (halt && down) drag = true; });      /* wer das gleitende Bild anhält, will nichts antippen */
  addEventListener('pointermove', (e) => { if (e.pointerId !== id) return; sp.push([performance.now(), e.clientX]); if (sp.length > 12) sp.shift(); }, true);
  addEventListener('pointerup', (e) => {
    const n = nur; nur = null; if (n && down && !drag) { down = null; n(); return; }
    if (e.pointerId !== id || !down || !drag || !frei()) return;
    const t = performance.now(), a = sp.filter((q) => t - q[0] < 110), k = stage.getBoundingClientRect().width / 1024 || 1; if (a.length < 2) return;
    const b = a[a.length - 1], dt = b[0] - a[0][0]; if (dt < 8 || t - b[0] > 70) return;
    let v = -(b[1] - a[0][1]) / k / dt * 1000 * MEHR; if (Math.abs(v) < 90) return;
    if (alt * v > 0) v += alt * 0.8;                                      /* noch einmal in die gleiche Richtung: es wird schneller, wie beim Blättern */
    F.v = Math.max(-MAXV, Math.min(MAXV, v));
  }, true);

  let last = performance.now();
  function takt(now) {
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000)); last = now;
    if (F.v) {
      if (follow || down || !frei()) F.v = 0;
      else {
        const l = camLim(), z = camX + F.v * dt; camX = Math.max(l[0], Math.min(l[1], z)); F.v *= Math.exp(-dt / TAU);
        if (camX !== z || Math.abs(F.v) < 14) F.v = 0;
      }
    }
    if (bereit && now > bereit) { stock(); if (++nT % 8 === 0) weit(); }
    requestAnimationFrame(takt);
  }
  requestAnimationFrame(takt);
  const los = () => { bereit = performance.now() + 900; };                 /* zuerst messen alle anderen Dateien ihre Sachen aus */
  if (document.readyState === 'complete') los(); else addEventListener('load', los);
})();
