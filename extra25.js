'use strict';
// ---------- Der Weg in die Stadt soll leicht zu finden sein: ein Schild über der Haustüre (kein Knopf: Daniel will wenig Knöpfe unten links) ----------
const tdSign = $('div', 'tdsign', floors[0]); tdSign.style.cssText = `left:${TDX - 92}px;top:${WALL + 56 - 420 - 62}px`; tdSign.innerHTML = '<b>🏙️ Zur Stadt</b><i>▼</i>'; tdSign.dataset.act = 'town'; tdSign.dataset.x = TDX;
window.__x25 = { tdSign };

// ---------- iPad-Tastatur: nach dem Tippen eines Namens blieb das Bild nach oben verschoben (unten ein Balken).
// Sobald kein Textfeld mehr aktiv ist, springt die Seite an ihren Platz zurück und wird neu eingepasst. ----------
const kbTyping = () => { const a = document.activeElement; return !!a && /^(INPUT|TEXTAREA)$/.test(a.tagName); };
function kbBack() {
  if (kbTyping()) return;
  if (window.scrollX || window.scrollY || document.documentElement.scrollTop || document.body.scrollTop) { window.scrollTo(0, 0); document.documentElement.scrollTop = 0; document.body.scrollTop = 0; }
  fit();
}
const kbSoon = () => [60, 300, 700, 1500].forEach((t) => setTimeout(kbBack, t));
document.addEventListener('focusout', kbSoon);
window.addEventListener('scroll', () => { if (!kbTyping()) kbBack(); }, { passive: true });
if (window.visualViewport) { window.visualViewport.addEventListener('resize', kbSoon); window.visualViewport.addEventListener('scroll', () => { if (!kbTyping()) kbBack(); }); }
// Tippt sie neben das Textfeld, geht die Tastatur zu; Enter bestätigt den Namen
document.addEventListener('pointerdown', (e) => { if (kbTyping() && e.target !== document.activeElement) { document.activeElement.blur(); kbSoon(); } }, true);
{ const inp = document.querySelector('#fnv .fn-in'); if (inp) inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); inp.blur(); const ok = document.querySelector('#fnv .fn-ok'); if (ok) ok.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); } }); }
