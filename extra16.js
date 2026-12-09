'use strict';
// ---------- Haarfarbe links und rechts getrennt (Schminktisch) ----------
// MKS.hL / MKS.hR = Farbe links / rechts (0 = eigene Haarfarbe). MKS.hair bleibt "irgendeine Farbe ist an" (alter Code prüft MKS.hair > 0).
// Technik: die Haar-Schicht zeigt nur eine Seite (clip-path an der Gesichtsmitte), eine zweite Schicht (Zwilling) die andere Seite in der anderen Farbe.
const hsL = () => (MKS.hL === undefined ? (MKS.hair || 0) : MKS.hL), hsR = () => (MKS.hR === undefined ? (MKS.hair || 0) : MKS.hR);
const hsSplit = () => hsL() !== hsR(), hsF = (i) => MK.hair[2][i - 1][0];
let hsSide = 'B';   // was der nächste Farb-Tipp färbt: B beide, L links, R rechts
function hsPick(i) {
  let l = hsL(), r = hsR();
  if (hsSide === 'B') l = r = i; else if (hsSide === 'L') l = i; else r = i;
  MKS.hL = l; MKS.hR = r; MKS.hair = l || r;
}
function hsClip(el, side, x) { const v = side === 'L' ? `inset(0 ${100 - x}% 0 0)` : side === 'R' ? `inset(0 0 0 ${x}%)` : 'none'; el.style.clipPath = v; el.style.webkitClipPath = v; }
// Eine Haar-Schicht teilen: orig zeigt die Seite mit der Haupt-Farbe, der Zwilling die andere Seite
function hsPut(orig, twin, x, flip) {   // flip: Figur von hinten gesehen, links und rechts sind im Bild vertauscht
  const l = hsL(), r = hsR();
  if (!hsSplit()) { hsClip(orig, '', 0); if (twin) twin.style.display = 'none'; return; }
  const s0 = l > 0 ? 'L' : 'R', other = s0 === 'L' ? r : l, side = flip ? (s0 === 'L' ? 'R' : 'L') : s0; hsClip(orig, side, x);
  if (!twin) return;
  if (other > 0) {
    const src = orig.getAttribute('src') || orig.dataset.h; if (twin.getAttribute('src') !== src) twin.src = src;
    twin.style.cssText = orig.style.cssText; twin.style.filter = hsF(other); twin.style.display = 'block'; twin.style.opacity = 1; twin.style.pointerEvents = 'none'; twin.style.position = 'absolute'; twin.style.maxWidth = 'none';
    hsClip(twin, side === 'L' ? 'R' : 'L', x);
  } else twin.style.display = 'none';
}
const hsX = (hd) => (hd ? hd[0] * 100 : 50);
// Spiegel und kleines Bild oben links
mkFaces.forEach((L) => { const t = document.createElement('img'); t.className = 'mk-l'; t.src = 'img/' + MK.hair[1] + '.webp'; L.hair.after(t); L.hair2 = t; });
function hsFaces() {
  mkFaces.forEach((L) => {
    const l = hsL(), r = hsR(), t = L.hair2;
    if (!hsSplit()) { hsClip(L.hair, '', 0); t.classList.remove('on'); return; }
    const side = l > 0 ? 'L' : 'R', other = side === 'L' ? r : l; hsClip(L.hair, side, 51.5);
    t.classList.toggle('on', other > 0); if (other > 0) { t.style.filter = hsF(other); hsClip(t, side === 'L' ? 'R' : 'L', 51.5); }
  });
}
// Figur im Haus: in jedem Bild direkt nach dem Spiel nachführen
const hsT = document.createElement('img'); hsT.style.display = 'none'; gin.appendChild(hsT);
let hsU = null, hsUel = null, hsSig = '';
function hsTick() {
  requestAnimationFrame(hsTick);
  const u = G.use, fr = u && u.frames ? (u.frames.find((f) => f.classList.contains('cur')) || u.frames[0]) : null, o = gh[shown];
  const sig = shown + '|' + hsL() + '|' + hsR() + '|' + (fr ? fr.getAttribute('src') + fr.style.left : '') + '|' + (u ? 1 : 0) + (o ? o.style.width + o.getAttribute('src') : '');
  if (sig === hsSig) return; hsSig = sig;
  // stehende / laufende / sitzende Figur
  if (o) {
    let hd = null; if (/^w\d$/.test(shown)) { const t = HEADS[ON('wh_')]; hd = t && t[+shown[1]]; } else hd = HEADS[ON(shown)];
    if (hsT.previousSibling !== o) o.after(hsT);
    hsPut(o, hsT, hsX(hd), !!hd && hd[3] === 2); if (!hsSplit() || !o.classList.contains('on')) hsT.style.display = 'none';
  }
  // Figur auf einem Möbel
  if (hsUel !== u) { if (hsU) hsU.remove(); hsU = null; hsUel = u; if (u && u.frames) { hsU = document.createElement('img'); hsU.style.display = 'none'; u.appendChild(hsU); } }
  if (hsU && fr) {
    const h = fr.nextElementSibling;
    if (h && h.classList.contains('hairl')) { const nm = (fr.getAttribute('src') || '').replace(/^.*img\//, '').replace('.webp', ''); hsPut(h, hsU, hsX(HEADS[nm])); if (!h.classList.contains('on')) hsU.style.display = 'none'; } else hsU.style.display = 'none';
  }
}
{ // nach jeder Änderung der Haarfarbe: Spiegel teilen, alte Schnitte lösen, Figur neu legen
  const h0 = hairApply; hairApply = function () { h0(); if (!hsSplit()) document.querySelectorAll('.hairl').forEach((el) => hsClip(el, '', 0)); hsFaces(); hsSig = ''; };
}
// Knöpfe am Schminktisch: beide Seiten / links / rechts
{
  const row = mkv.querySelector('.mk-row'), box = document.createElement('div'); box.className = 'mk-side';
  [['B', '⬤', 'beide'], ['L', '◐', 'links'], ['R', '◑', 'rechts']].forEach(([k, ic, t]) => {
    const b = document.createElement('div'); b.className = 'mk-sd' + (k === hsSide ? ' sel' : ''); b.innerHTML = `<span>${ic}</span><small>${t}</small>`;
    b.addEventListener('pointerdown', (e) => { e.stopPropagation(); hsSide = k; box.querySelectorAll('.mk-sd').forEach((x) => x.classList.remove('sel')); b.classList.add('sel'); tone(700, 0.06, 'sine', 0.06); });
    box.appendChild(b);
  });
  row.insertBefore(box, row.children[1]);
}
// Vorschau in der Garderobe
if (typeof wdPrev === 'function') {
  const w0 = wdPrev; let tw = null;
  wdPrev = function () { w0(); const fig = wdv.querySelector('.wd-fig'), h = fig.querySelector('.wd-h'); if (!tw) { tw = document.createElement('img'); h.after(tw); } const img = WD.find((w) => w[0] === wdSel)[3]; hsPut(h, tw, hsX(HEADS[img])); if (hsSplit() && tw.style.display !== 'none') { tw.style.left = 0; tw.style.top = 0; tw.style.width = '100%'; tw.style.height = '100%'; } };
}
hairApply(); requestAnimationFrame(hsTick);
window.__x16 = { hsPick, side: (k) => { hsSide = k; } };
