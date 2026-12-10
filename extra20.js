'use strict';
// ---------- Winterkleider: im Winter trägt sie draussen (Garten, Pausenplatz) von selbst Mantel, Schal und Stiefel (Outfit 9).
// Drinnen trägt sie wieder ihren gewählten Look. Der Kopf bleibt frei, so passen Haarfarbe, Mützen und Schmuck weiter. ----------
if (WINTER && MAN.girl_1_o9 && MAN.w8__o9) {
  const LOOK_IN = OUT;
  const isOut = () => (G.f === 0 && G.x > WW - 46) || G.f === 5 || G.f === 6 || (G.f >= 11 && G.f < 19);   // auch in Bäckerei, Post und den anderen neuen Orten behält sie den Mantel an
  const setLook = (o, quiet) => {
    if (OUT === o) return; OUT = o;
    ['girl_1', 'w_sit'].forEach((n) => {
      const nm = ON(n), mm = MAN[nm], b = mm.box, h = (b[3] - b[1]) * K, w = h * mm.w / mm.h, im = gi[n], hl = gh[n];
      im.src = 'img/' + nm + '.webp'; [im, hl].forEach((e) => { e.style.width = w + 'px'; e.style.height = h + 'px'; e.style.left = -w / 2 + 'px'; });
      hl.dataset.h = 'img/h/' + nm + '.webp'; hl.removeAttribute('src');
      const c = typeof gc !== 'undefined' && gc[n]; if (c) { c.dataset.c = 'img/c/' + nm + '.webp'; c.removeAttribute('src'); delete c.dataset.bad; c.style.width = w + 'px'; c.style.height = h + 'px'; c.style.left = -w / 2 + 'px'; }
    });
    for (let f = 0; f < 8; f++) { gh['w' + f].removeAttribute('src'); const c = typeof gc !== 'undefined' && gc['w' + f]; if (c) { c.removeAttribute('src'); delete c.dataset.bad; } }
    hairApply();
    if (!quiet) { fx('✨', G.x, G.y - 200, G.f, 3); tone(1175, 0.12, 'sine', 0.05); tone(1568, 0.18, 'sine', 0.05, 0.09); }
  };
  // Rutsche, Schaukel und Baumhaus-Leiter stehen nur draussen: dort ist sie im Winter immer im Mantel zu sehen
  ['slide', 'swing', 'treehouse'].forEach((n) => (SPR[n] || []).forEach((d) => {        // alle Rutschen und Schaukeln (Garten und Spielplatz)
    const un = 'u_' + n + '_o9', u = MAN[un], m = MAN[n]; if (!u || !d.frames) return;
    const k = d.base.h / (m.box[3] - m.box[1]), i2 = d.frames[0], css = { width: (u.box[2] - u.box[0]) * k + 'px', height: (u.box[3] - u.box[1]) * k + 'px', left: (u.box[0] - m.box[0]) * k + 'px', top: (u.box[1] - m.box[1]) * k + 'px' };
    i2.src = 'img/' + un + '.webp'; Object.assign(i2.style, css);
    let e = i2.nextElementSibling;
    while (e && (e.classList.contains('hairl') || e.classList.contains('clol') || e.classList.contains('hs2'))) {
      if (e.classList.contains('hairl')) { Object.assign(e.style, css); e.dataset.h = 'img/h/' + un + '.webp'; e.removeAttribute('src'); }
      if (e.classList.contains('clol')) { e.dataset.bad = 1; e.classList.remove('on'); e.removeAttribute('src'); }
      e = e.nextElementSibling;
    }
    d.dataset.wlook = un;
  }));
  hairApply();
  let first = true;
  setInterval(() => { if (G.use || G.busy && !first) return; setLook(isOut() ? '9' : LOOK_IN, first); first = false; }, 120);
  window.__x20 = { setLook, isOut };
}
// Familie: im Winter warme Kleider (gleiche Bildgrössen wie im Sommer, darum nur die Bilder tauschen; auch später erzeugte)
if (WINTER) {
  const FW = /img\/(n_(mom|dad|boy)|n_(mom|boy)_sleep|table_fam)\.webp$/, FWW = /img\/nw_(mom|dad|boy)(\d)\.webp$/;
  const famW = () => document.querySelectorAll('img').forEach((im) => { const s = im.getAttribute('src') || ''; if (FW.test(s)) im.src = s.replace('.webp', '_w.webp'); else if (FWW.test(s)) im.src = s.replace(FWW, 'img/nw_$1_w$2.webp'); });
  famW(); setInterval(famW, 1500);
}
