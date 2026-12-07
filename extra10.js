'use strict';
// ---------- Familie bewegt sich: Mama, Papa und Bruder gehen ab und zu ein Stück (echte Lauf-Bilder) ----------
const NWR = { mom: [2440, 3340], dad: [6790, 7080], boy: [2380, 3320] };
Object.keys(NPC).forEach((k) => {
  const n = NPC[k], m = MAN['nw_' + k], hh = n.h * m.h / m.body * 1.02, ww = hh * m.w / m.h;
  n.wk = $('div', 'nwk', n.el); n.wk.style.cssText = `width:${ww}px;height:${hh}px;margin-left:${-ww / 2}px`;
  n.wf = []; n.wait = 6 + Math.random() * 10; n.go = null; n.dist = 0; n.w0 = parseFloat(n.el.style.width);
});
function nwFrames(n, k) { for (let i = 0; i < 8; i++) { const im = $('img', '', n.wk); im.src = 'img/nw_' + k + i + '.webp'; n.wf.push(im); } }
function nwStop(n) { n.go = null; n.wait = 9 + Math.random() * 14; n.el.classList.remove('walking'); }
setInterval(() => {
  Object.keys(NPC).forEach((k) => {
    const n = NPC[k], near = G.f === n.f && Math.abs(G.x - n.x) < 330, busy = XO || CK || LN || CU || TY;
    if (!n.go) {
      if (busy || near || sayEl) return; n.wait -= 0.05; if (n.wait > 0) return;
      const r = NWR[k]; let tx = r[0] + Math.random() * (r[1] - r[0]); if (Math.abs(tx - n.x) < 160) tx = n.x < (r[0] + r[1]) / 2 ? r[1] - Math.random() * 80 : r[0] + Math.random() * 80;
      if (!n.wf.length) nwFrames(n, k); n.go = tx; n.el.classList.add('walking'); n.wk.style.transform = tx < n.x ? 'scaleX(-1)' : ''; return;
    }
    if (near && G.f === n.f && Math.abs(G.x - n.x) < 200) return nwStop(n);
    const d = n.go - n.x, st = Math.min(Math.abs(d), 95 * 0.05); n.x += Math.sign(d) * st; n.dist += st;
    n.el.style.left = n.x - n.w0 / 2 + 'px'; n.el.dataset.x = Math.round(n.x);
    const fi = Math.floor(n.dist / 22) % 8; n.wf.forEach((im, i) => { im.style.opacity = i === fi ? 1 : 0; });
    if (Math.abs(d) < 2) nwStop(n);
  });
}, 50);
window.__x10 = { NPC };
