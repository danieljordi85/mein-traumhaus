// Weg finden (Wunsch 10.12.2026): draussen soll klar sein, wo es durchgeht und welches Haus was ist.
// 1. Namensschild über jeder offenen Türe (Wort zum Lesen; das Bild hängt schon am Haus).
// 2. Wegweiser an den Stellen, wo man sich entscheiden muss: ein Brett pro Ziel mit dem Bild des Hauses, dem Wort und einem Pfeil.
//    Die Richtung wird gerechnet wie ihr eigener Weg (extra28.js): gleiche Strassenseite = dem Trottoir entlang, sonst zum besten Übergang
//    (die Ampel zählt 300 näher); steht der Wegweiser am Übergang, zeigt der Pfeil über die Strasse.
(function () {
  const S = window.ST; if (!S || !S.FL || !S.XS) return;
  const FL = S.FL, D0 = S.DOOR, $ = (t, c, p) => { const e = document.createElement(t); if (c) e.className = c; if (p) p.appendChild(e); return e; };
  // ----- 1. Namensschilder
  const NAME = { shop: '🛒 Sklep', hair: '✂️ Fryzjer', bakery: '🥨 Piekarnia', post: '📮 Poczta', vet: '🐾 Weterynarz', library: '📚 Biblioteka', police: '🚓 Policja', fire: '🚒 Straż pożarna', school: '🎒 Szkoła', park: '🌳 Park' };   // überall gleich: Bild, Wort, gleiche Stelle über der Türe
  const plates = () => FL.querySelectorAll('.st-door').forEach((d) => {
    const k = d.dataset.k, n = NAME[k]; if (!n) return; let p = d.querySelector('.wf-name');
    if (d.dataset.act === 'stshut') { if (p) p.remove(); return; }   // noch zu: dort hängt die Baustelle
    if (!p) { p = $('div', 'wf-name wf-' + k, d); p.textContent = n; }
  });
  plates();
  // ----- 2. Wegweiser
  const seg = (x) => S.segOf(x), mid = (c) => (c.x0 + c.x1) / 2, NEAR = 260;
  const DEST = [['school', 'Szkoła', 'tn_h_school'], ['home', 'Dom', 'st_home'], ['park', 'Park', '']];
  // erster Schritt von (x, Seite) zum Ziel dx auf dem hinteren Trottoir: 'r' / 'l' dem Trottoir entlang, 'x' = hier über die Strasse
  const first = (x, side, dx) => {
    const t = seg(dx), go = (to) => (Math.abs(to - x) < NEAR ? 'x' : to > x ? 'r' : 'l');
    if (side === 'b') {
      const s = seg(x); if (s === t) return dx > x ? 'r' : 'l';
      let b = null, bd = 1e9; S.XS.forEach((c) => { if (seg(mid(c)) !== s) return; S.XS.forEach((c2) => { if (seg(mid(c2)) !== t) return; const d = Math.abs(x - mid(c)) + Math.abs(mid(c) - mid(c2)) + Math.abs(mid(c2) - dx) - (c.L ? 300 : 0); if (d < bd) { bd = d; b = c; } }); });
      return b ? go(mid(b)) : dx > x ? 'r' : 'l';
    }
    let b = null, bd = 1e9; S.XS.forEach((c) => { if (seg(mid(c)) !== t) return; const d = Math.abs(x - mid(c)) + Math.abs(mid(c) - dx) - (c.L ? 300 : 0); if (d < bd) { bd = d; b = c; } });
    return b ? go(mid(b)) : dx > x ? 'r' : 'l';
  };
  // hinten: Pfosten mit Brettern (x, Seite); vorne: Tafeln flach auf dem Trottoir, damit sie nichts verdecken (wie aufgemalte Wegzeichen)
  // Die Bretter nehmen keine Tipps an: was dahinter steht (Baum, Vogel, Türe, Boden), bleibt antippbar. 'L' = alle Bretter links vom Pfosten.
  const POSTS = [[915, 'b', 'L'], [1590, 'b'], [3256, 'b'], [5062, 'b'], [7128, 'b'], [9850, 'b']
    ];   // vorne keine Tafeln mehr (Daniel 10.12.: sie sahen aus wie am Boden klebende Schilder; die Wegweiser hinten sieht man auch von vorne). Vorher: 1780, 3100, 4780, 6100, 7270, 8400, 9680, 10850, 12050 mit 'f'
  const ARROW = { r: '<path d="M2 12h15M11 5l7 7-7 7"/>', l: '<path d="M22 12H7M13 5l-7 7 7 7"/>' };
  const made = [];
  POSTS.forEach(([x, side, opt]) => {
    const bk = side === 'b', p = $('div', bk ? 'wf-post' : 'wf-gr', FL), y = bk ? 414 : 688;
    p.style.cssText = `left:${x}px;top:${y}px;z-index:${bk ? 411 : 600}`;
    let n = 0; const info = [], L = [], R = [], B = [];
    DEST.forEach(([k, word, img]) => {
      const dx = D0[k]; if (dx == null || (bk && Math.abs(dx - x) < 420 && seg(dx) === seg(x))) return;   // steht sie schon davor, braucht es kein Brett
      const dir = first(x, side, dx);
      const arr = dir === 'x' ? `<svg class="ar x${bk ? '' : ' up'}" viewBox="0 0 24 24"><path d="M12 3v15M5 12l7 7 7-7"/></svg><b class="zb"></b>` : `<svg class="ar" viewBox="0 0 24 24">${ARROW[dir]}</svg>`;
      const pic = img && MAN[S.nm(img)] ? `<img src="img/${S.nm(img)}.webp">` : '<em>🌳</em>', lft = dir === 'l';
      const b = `<div class="wf-b ${dir}${opt === 'L' ? ' lft' : ''}"${bk ? ' style="bottom:@px"' : ''}>${lft ? arr : ''}${pic}<span>${word}</span>${lft ? '' : arr}</div>`;
      if (bk) B.push(b); else (lft ? L : R).push(b); n++; info.push([k, dir]);
    });
    if (!n) { p.remove(); return; }
    const ph = 90 + (n - 1) * 62 + 66;                             // der Pfosten ist nur so hoch, wie er Bretter trägt
    p.innerHTML = bk ? `<i class="pole" style="height:${ph}px"></i><i class="cap" style="bottom:${ph - 4}px"></i>` + B.map((b, i) => b.replace('@', 90 + (n - 1 - i) * 62)).join('') : L.join('') + R.join(''); made.push({ x, side, info });
  });
  window.__x34 = { POSTS: made, first, plates, NAME };
})();
