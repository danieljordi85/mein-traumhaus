'use strict';
// ---------- Familie bewegt sich: Mama, Papa und Bruder gehen ab und zu ein Stück (echte Lauf-Bilder) ----------
const NWR = { mom: [1590, 1880], dad: [8610, 8900], boy: [2380, 2610] };   // freie Stellen: nicht vor Aquarium, Lift, Haustüre, Disco-Schalter
Object.keys(NPC).forEach((k) => {
  const n = NPC[k], m = MAN['nw_' + k], hh = n.h * m.h / m.body * 1.02, ww = hh * m.w / m.h;
  n.wk = $('div', 'nwk', n.el); n.wk.style.cssText = `width:${ww}px;height:${hh}px;margin-left:${-ww / 2}px`;
  n.wf = []; n.wait = 6 + Math.random() * 10; n.go = null; n.dist = 0; n.w0 = parseFloat(n.el.style.width); n.task = null; n.home = n.x; n.f0 = n.f;
});
function nwFrames(n, k) { for (let i = 0; i < 8; i++) { const im = $('img', '', n.wk); im.src = 'img/nw_' + k + i + '.webp'; n.wf.push(im); } }
function nwStop(n) { n.go = null; n.cb = null; n.wait = 9 + Math.random() * 14; n.el.classList.remove('walking'); }
function npcPut(n, x) { n.x = x; n.el.style.left = x - n.w0 / 2 + 'px'; n.el.dataset.x = Math.round(x); }
function npcFloor(n, f) { n.f = f; floors[f].appendChild(n.el); }
function npcShow(n, on) { n.el.style.opacity = on ? 1 : 0; n.el.style.pointerEvents = on ? '' : 'none'; }
// Figur läuft zu tx (Tempo spd), danach cb
function npcGo(k, tx, spd, cb) {
  const n = NPC[k]; if (!n.wf.length) nwFrames(n, k);
  if (Math.abs(tx - n.x) < 3) { n.go = null; n.el.classList.remove('walking'); if (cb) cb(); return; }
  n.go = tx; n.spd = spd || 95; n.cb = cb || null; n.el.classList.add('walking'); n.wk.style.transform = tx < n.x ? 'scaleX(-1)' : '';
}
// Steht an der Stelle x ein Ding zum Antippen (Aquarium, Haustüre ...)? Dort bleibt die Familie nicht stehen, sonst nimmt sie ihm den Tipp weg.
function nwBlocked(n, x) {
  if (window.__wach) __wach(n.f);   /* fluss.js: ein anderes Stockwerk kann gerade ausgeblendet sein */
  const fl = floors[n.f], fr = fl.getBoundingClientRect(), k = fr.width / fl.offsetWidth || 1;
  return [...fl.querySelectorAll('[data-act]')].some((e) => {
    if (e.dataset.npc || e === dog || e.dataset.act === 'poke') return false;
    const r = e.getBoundingClientRect(); if (!r.width) return false;
    const l = (r.left - fr.left) / k; return l < x + 75 && l + r.width / k > x - 75;
  });
}
setInterval(() => {
  Object.keys(NPC).forEach((k) => {
    const n = NPC[k], near = G.f === n.f && Math.abs(G.x - n.x) < 330, busy = XO || CK || LN || CU || TY;
    if (n.go == null) {
      if (n.task || busy || near || sayEl) return; n.wait -= 0.05; if (n.wait > 0) return;
      const r = NWR[k]; let tx = r[0] + Math.random() * (r[1] - r[0]); if (Math.abs(tx - n.x) < 160) tx = n.x < (r[0] + r[1]) / 2 ? r[1] - Math.random() * 80 : r[0] + Math.random() * 80;
      for (let t = 0; t < 14 && nwBlocked(n, tx); t++) tx = r[0] + Math.random() * (r[1] - r[0]);
      if (nwBlocked(n, tx)) { n.wait = 4; return; }
      npcGo(k, tx, 95); return;
    }
    if (!n.task && G.f === n.f && Math.abs(G.x - n.x) < 200 && !nwBlocked(n, n.x)) return nwStop(n);
    const d = n.go - n.x, st = Math.min(Math.abs(d), n.spd * 0.05); npcPut(n, n.x + Math.sign(d) * st); n.dist += st;
    const fi = Math.floor(n.dist / 22) % 8; n.wf.forEach((im, i) => { im.style.opacity = i === fi ? 1 : 0; });
    if (Math.abs(n.go - n.x) < 2) { const cb = n.cb; n.go = null; n.cb = null; n.wait = 9 + Math.random() * 14; n.el.classList.remove('walking'); if (cb) cb(); }
  });
}, 50);
window.__x10 = { NPC };
