'use strict';
// ---------- Schmuck und Zubehör vom Schminktisch auch an der kleinen Figur: liegt in jeder Pose auf dem Kopf (Tabelle HEADS) ----------
const ACC_FC = [0.515, 0.42], ACC_FW = 296 / 800;   // Gesichtsmitte und Gesichtsbreite im Schminktisch-Bild
function accMake(host) { const d = $('div', 'acc', host); d.L = {}; MK_DECO.forEach(([n]) => { const im = $('img', 'a-' + n.slice(3) + (/glasses|shades/.test(n) ? ' a-eye' : /cap|sunhat|beanie/.test(n) ? ' a-hat' : ''), d); im.src = 'img/' + n + '.webp'; d.L[n] = im; }); return d; }
const accG = accMake(gin); let accU = null, accUel = null;
function accPut(d, l, t, w, h, hd) {
  if (!hd) { d.style.display = 'none'; return; }
  const S = hd[2] * w / ACC_FW; d.style.display = 'block'; d.style.width = d.style.height = S + 'px';
  d.style.left = l + hd[0] * w - ACC_FC[0] * S + 'px'; d.style.top = t + hd[1] * h - ACC_FC[1] * S + 'px';
  d.className = 'acc' + (hd[3] === 1 ? ' side' : hd[3] === 2 ? ' back' : '');
}
function accSync(d) { let any = false; MK_DECO.forEach(([n]) => { const on = !!(MKS.deco && MKS.deco[n]); d.L[n].style.display = on ? 'block' : 'none'; any = any || on; }); return any; }
setInterval(() => {
  // laufende / stehende / sitzende Figur
  if (!accSync(accG)) accG.style.display = 'none';
  else {
    const im = gi[shown]; let hd = null;
    if (/^w\d$/.test(shown)) { const t = HEADS[ON((MKS.hair || 0) > 0 ? 'wh_' : 'w8_')]; hd = t && t[+shown[1]]; } else hd = HEADS[ON(shown)];
    const w = parseFloat(im.style.width), h = parseFloat(im.style.height); accPut(accG, parseFloat(im.style.left), -h, w, h, hd);
  }
  // Figur auf einem Möbel
  const u = G.use;
  if (accUel !== u) { if (accU) accU.remove(); accU = null; accUel = u; if (u && u.frames) accU = accMake(u); }
  if (accU) {
    if (!accSync(accU)) { accU.style.display = 'none'; return; }
    const fr = u.frames.find((f) => f.classList.contains('cur')) || u.frames[0], nm = (fr.getAttribute('src') || '').replace(/^.*img\//, '').replace('.webp', '');
    accPut(accU, parseFloat(fr.style.left), parseFloat(fr.style.top), parseFloat(fr.style.width), parseFloat(fr.style.height), HEADS[nm]);
    accU.classList.toggle('nogl', /lounger/.test(nm));   // auf der Liege trägt sie schon eine Sonnenbrille
  }
}, 50);
