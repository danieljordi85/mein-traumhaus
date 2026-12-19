/* Das Puppenhaus als Karte (Abenteuer-Fassung, ein kleines Wunder am Weg)
   Im Puppenhaus im Spielzimmer brennt für jedes gefundene Geheimnis ein kleines Licht, ungefähr dort, wo das Geheimnis im echten Haus liegt:
   unten links das Bücherregal, darüber der Schrank, oben links die Dose im Wandgang, oben rechts die Klapptreppe, das Herz im Giebel = Sternenkammer,
   die zwei Laternen an der Türe = Keller (Gitter, Falltür), rechts an der Hauswand = Fass-Gang, Türe der Freundin, Brunnen im Garten.
   Kein Text, kein Pfeil, kein Stern. Ist seit dem letzten Besuch ein Licht dazugekommen, glitzert das Puppenhaus einmal kurz, wenn sie im Zimmer ist.
   Zustand: TN.gh.dm = wie viele Lichter sie schon gesehen hat. Haken: window.__dm. */
(function () {
  if (!window.__gh || typeof SPR === 'undefined' || !SPR.dollhouse || !SPR.dollhouse[0]) return;
  const GH = window.__gh.GH, kit = window.__gh.kit, F = 2, el = SPR.dollhouse[0], IW = 548, IH = 560;
  /* Merkmal im Spielstand, Mitte x / y und Breite / Höhe im Bild des Puppenhauses, Art */
  const L = [['book', 90, 410, 46, 58, ''], ['bolt', 63, 285, 30, 52, ''], ['tin', 97, 152, 38, 48, ''], ['st', 440, 150, 42, 52, ''], ['star', 263, 62, 34, 32, 'h'],
    ['gate', 222, 418, 18, 30, 'k'], ['trap', 299, 418, 18, 30, 'k'], ['fass', 518, 165, 20, 60, ''], ['hand', 517, 290, 20, 66, ''], ['well', 517, 428, 20, 70, '']];
  const E = L.map(([k, x, y, w, h, c]) => { const e = $('div', 'dm-l' + (c ? ' ' + c : ''), el); e.style.cssText = `left:${(x - w / 2) / IW * 100}%;top:${(y - h / 2) / IH * 100}%;width:${w / IW * 100}%;height:${h / IH * 100}%`; return e; });
  /* nachts liegt das blaue Nacht-Licht über allem: dieselben Lichter noch einmal darüber, damit die Fenster im Dunkeln wirklich leuchten.
     Steht sie gerade vor dem Puppenhaus, bleiben sie aus (sonst lägen sie auf ihr). */
  const nb = $('div', 'dm-night', floors[F]); nb.style.cssText = `left:${el.base.l}px;top:${el.base.t}px;width:${parseFloat(el.style.width)}px;height:${el.base.h}px`;
  const N = L.map(([k, x, y, w, h, c], i) => { const e = $('div', 'dm-l dm-n' + (c ? ' ' + c : ''), nb); e.style.cssText = E[i].style.cssText; return e; });
  setInterval(() => { const dark = typeof NIGHT !== 'undefined' && NIGHT, front = G.f === F && Math.abs(G.x - +el.dataset.x) < 195; nb.classList.toggle('show', dark && !front); }, 120);
  const lit = () => L.map(([k]) => !!GH[k]), count = () => lit().filter(Boolean).length;
  let twT = 0;
  const show = () => { const s = lit(); E.forEach((e, i) => { e.classList.toggle('on', s[i]); N[i].classList.toggle('on', s[i]); }); return s.filter(Boolean).length; };
  setInterval(() => {
    const n = show(); if (n <= (GH.dm || 0)) { if (n < (GH.dm || 0)) { GH.dm = n; kit.keep(); } return; }
    if (G.f !== F || G.busy || (typeof XO !== 'undefined' && XO) || Math.abs(G.x - +el.dataset.x) > 620) { twT = 0; return; }
    if (++twT < 3) return;                               /* erst wenn sie einen Moment im Zimmer steht */
    twT = 0; GH.dm = n; kit.keep(); el.classList.add('dm-new'); setTimeout(() => el.classList.remove('dm-new'), 2600);
    fx('✨', +el.dataset.x, 360, F, 4); tone(1175, 0.22, 'sine', 0.045); setTimeout(() => tone(1568, 0.3, 'sine', 0.04), 220);
  }, 700);
  show();
  window.__dm = { L, E, lit, count };
})();
