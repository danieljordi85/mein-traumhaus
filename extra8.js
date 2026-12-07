'use strict';
// ---------- Tag und Nacht: Mond-Knopf, Schlafen im Bett, Sterne, Glühwürmchen ----------
let NIGHT = false;
const nBtn = $('div', '', stage); nBtn.id = 'nightbtn'; nBtn.textContent = '🌙'; nBtn.dataset.act = 'night'; nBtn.dataset.x = 0;
const nLights = [];
function nLight(f, x, y, r, col) { const g = $('div', 'nlight', floors[f]); g.style.cssText = `left:${x - r}px;top:${y - r}px;width:${r * 2}px;height:${r * 2}px;background:radial-gradient(closest-side,${col},transparent)`; nLights.push(g); return g; }
floors.forEach((fl, f) => { const o = $('div', 'nightov', fl); o.style.width = maxX(f) + 'px'; });
const nLamp = nLight(0, 1030, WALL - 230, 260, 'rgba(255,225,150,.5)');
nLight(0, PW + 576, 520, 300, 'rgba(255,150,70,.45)');
nLight(0, PW * 3 + 600, 380, 240, 'rgba(255,235,190,.22)');
nLight(1, 1040, 420, 240, 'rgba(255,200,230,.3)');
nLight(1, PW * 3 + 600, 360, 240, 'rgba(210,235,255,.22)');
nLight(2, 1500, 330, 260, 'rgba(230,200,255,.25)');
nLight(2, PW * 3 + 700, 330, 260, 'rgba(255,225,170,.22)');
nLight(3, 700, 380, 280, 'rgba(255,220,150,.35)');
// Himmel im Garten
const GX0 = WW, sky = $('div', 'nsky', floors[0]); sky.style.cssText = `left:${GX0}px;width:${GW}px`;
for (let i = 0; i < 60; i++) { const s = $('div', 'nstar', sky); const z = 3 + Math.random() * 5; s.style.cssText = `left:${Math.random() * GW}px;top:${8 + Math.random() * 300}px;width:${z}px;height:${z}px;animation-delay:${-Math.random() * 3}s`; }
const moon = $('div', 'nmoon', sky); moon.textContent = '🌙'; moon.style.left = '760px';
for (let i = 0; i < 16; i++) { const b = $('div', 'nfly', sky); b.style.cssText = `left:${120 + Math.random() * (GW - 240)}px;top:${380 + Math.random() * 280}px;animation-delay:${-Math.random() * 8}s,${-Math.random() * 2}s;animation-duration:${7 + Math.random() * 6}s,${1.4 + Math.random()}s`; }
function setNight(on, quiet) {
  NIGHT = on; stage.classList.toggle('night', on); nBtn.textContent = on ? '☀️' : '🌙';
  if (!quiet) { if (on) { tone(523, 0.5, 'sine', 0.07); tone(392, 0.7, 'sine', 0.07, 0.3); } else [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.3, 'triangle', 0.09, i * 0.15)); }
}
ACT.night = () => setNight(!NIGHT);
let nBed = 0;
setInterval(() => {
  nLamp.style.opacity = NIGHT && lampGlow.style.opacity !== '0' ? 1 : 0;
  const inBed = G.use && G.use.dataset.fx === 'sleep';
  if (!inBed) { nBed = 0; return; }
  nBed++;
  if (nBed === 3) { if (!NIGHT) setNight(true); lampSet(false); tvSet(true); }
  if (nBed === 20) {
    setNight(false); lampSet(true); tvSet(false); const bx = +G.use.dataset.x; setTimeout(() => { if (G.use && G.use.dataset.fx === 'sleep') { walkTo(bx - 290, 700); D.hop = 1; bark(); } }, 1800); qToast.textContent = 'Guten Morgen! Gut geschlafen?'; qToast.classList.add('on'); setTimeout(() => qToast.classList.remove('on'), 3000);
  }
}, 500);
window.__x8 = { set: setNight, is: () => NIGHT };
