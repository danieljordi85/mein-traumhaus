'use strict';
// ---------- Kleider-Farben: über jeder Pose liegt eine Schicht nur mit dem Haupt-Kleidungsstück, die umgefärbt wird ----------
const CLO_T = [0, 45, 95, 150, 200, 250, 300, 330];                       // Farbton-Drehungen (0 = Original)
const CLO_BASE = { 1: '#b98ee6', 2: '#f472b6', 3: '#1f6b2e', 4: '#1f35c0', 5: '#f2c84b', 6: '#b68be0', 7: '#1fb9ae', 8: '#2440e0' };   // Look 0 (Pyjama) hat keine Farbwahl
let CLO = {}; try { CLO = JSON.parse(localStorage.getItem('thpa_clo') || '{}'); } catch (_) {}
const cloIdx = () => CLO[OUT] || 0, cloF = (i) => (i ? `hue-rotate(${CLO_T[i]}deg)` : 'none');
const gc = {};
document.querySelectorAll('.hairl').forEach((h) => {
  const c = document.createElement('img'); c.className = 'clol'; c.style.cssText = h.style.cssText; c.dataset.c = h.dataset.h.replace('img/h/', 'img/c/');
  c.addEventListener('error', () => { c.dataset.bad = 1; c.classList.remove('on'); });
  h.after(c); Object.keys(gh).forEach((k) => { if (gh[k] === h) gc[k] = c; });
});
function cloApply() {
  const i = cloIdx(), hair = (MKS.hair || 0) > 0;
  for (let f = 0; f < 8; f++) { const c = gc['w' + f], h = gh['w' + f]; if (!c) continue; c.dataset.c = 'img/c/' + ON(hair ? 'wh_' : 'w8_') + f + '.webp'; ['width', 'height', 'left'].forEach((p) => { c.style[p] = h.style[p]; }); }
  document.querySelectorAll('.clol').forEach((c) => {
    if (!c.dataset.c) return;                                    /* Schichten mit eigener Verwaltung (extra26.js) */
    if (i && !c.dataset.bad) { if (c.getAttribute('src') !== c.dataset.c) c.src = c.dataset.c; c.style.filter = cloF(i); }
    c.classList.toggle('on', i > 0 && !c.dataset.bad);
  });
}
{ // Figur: Schicht mit der gezeigten Pose mitschalten; nach jeder Haarfarben-Änderung neu anlegen
  const p0 = pose; pose = function (n) { const old = shown; p0(n); if (old && gc[old] && old !== n) gc[old].style.display = 'none'; if (gc[n]) gc[n].style.display = 'block'; };
  const h0 = hairApply; hairApply = function () { h0(); cloApply(); };
  Object.keys(gc).forEach((k) => { gc[k].style.display = k === shown ? 'block' : 'none'; });
}
function cloSet(i) { CLO[OUT] = i; try { localStorage.setItem('thpa_clo', JSON.stringify(CLO)); } catch (_) {} cloApply(); }
cloApply();
window.__x14 = { cloSet, cloIdx, gc };
