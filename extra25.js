'use strict';
// ---------- Der Weg in die Stadt soll leicht zu finden sein: ein Schild über der Haustüre und ein Stadt-Knopf unten ----------
const tdSign = $('div', 'tdsign', floors[0]); tdSign.style.cssText = `left:${5532 - 92}px;top:${WALL + 58 - 404 - 66}px`; tdSign.innerHTML = '<b>🏙️ Zur Stadt</b><i>▼</i>'; tdSign.dataset.act = 'town'; tdSign.dataset.x = 5532;
const tBtn = $('div', '', stage); tBtn.id = 'townbtn'; tBtn.textContent = '🏙️';
tBtn.addEventListener('pointerdown', (e) => {
  e.stopPropagation(); if (G.busy || XO) return;
  tone(660, 0.1, 'sine', 0.09); tone(880, 0.16, 'sine', 0.09, 0.1);
  const go = () => ACT.town(5532);
  if (G.f === 0 && Math.abs(G.x - 5532) < 900 && !G.use && !G.sit) return go();   // schon in der Küche: sie läuft zur Türe
  if (G.use || G.sit) G.then = null;
  goRoom(0, 5330); setTimeout(go, 750);                                            // sonst: zuerst in die Küche, dann zur Türe
});
window.__x25 = { tBtn, tdSign };
