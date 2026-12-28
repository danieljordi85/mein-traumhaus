'use strict';
// ---------- Hüte, Brillen und Kette vom Schminktisch auch an der kleinen Figur ----------
// Eigene saubere Bilder pro Teil (img/ac_<teil>.webp von vorne, _s von der Seite, _b von hinten).
// Lage: HEADS (Gesicht pro Pose) + ACCP.item (Grösse und Anker pro Teil) + ACCP.pose (Versatz, Grösse, Neigung des Kopfes).
const ACC_N = ['necklace', 'glasses', 'shades', 'tiara', 'bow', 'flowers', 'catears', 'cap', 'sunhat', 'beanie', 'santa'];
const ACC_EYE = new Set(['glasses', 'shades']), ACC_HAT = new Set(['cap', 'sunhat', 'beanie', 'santa']);   // extra75.js fügt die Kostüme dazu
const ACC_HIDE = /u_vanity/;      // am Schminktisch (Spiegelbild) trägt sie nichts
function accMake(host) { const d = $('div', 'acc', host); d.L = {}; ACC_N.forEach((n) => { const im = $('img', '', d); im.dataset.n = ''; d.L[n] = im; }); return d; }
const accG = accMake(gin); let accU = null, accUel = null;
function accAny() { return ACC_N.some((n) => MKS.deco && MKS.deco['mk_' + n]); }
function accPut(d, l, t, w, h, hd, key) {
  if (!hd || ACC_HIDE.test(key)) { d.style.display = 'none'; return; }
  const kind = hd[3], adj = ACCP.pose[key] || [0, 0, 1, 0], fw = hd[2] * w * adj[2], view = kind === 1 ? 's' : kind === 2 ? 'b' : 'f';
  d.style.display = 'block'; d.style.left = l + hd[0] * w + adj[0] * fw + 'px'; d.style.top = t + hd[1] * h + adj[1] * fw + 'px'; d.style.transform = `rotate(${adj[3]}deg)`;
  ACC_N.forEach((n) => {
    const im = d.L[n], v = ACCP.item[n][view], eye = ACC_EYE.has(n);
    if (!(MKS.deco && MKS.deco['mk_' + n]) || !v || (eye && /lounger/.test(key))) { im.style.display = 'none'; return; }   // auf der Liege trägt sie schon eine Sonnenbrille
    const hat = ACC_HAT.has(n) && adj.length > 5, hs = hat ? adj[5] : 1, hx = hat ? adj[6] : 0, hy = hat ? adj[7] : 0;
    const name = 'ac_' + n + (kind === 1 ? '_s' : kind === 2 && n === 'cap' ? '_b' : ''), m = ACCM[name];
    if (im.dataset.n !== name) { im.dataset.n = name; im.src = 'img/' + name + '.webp'; }
    const H = v[0] * fw * hs * m[1] / m[0], W = v[0] * fw * hs * (eye && kind === 0 && adj[4] ? adj[4] : 1);
    im.style.display = 'block'; im.style.width = W + 'px'; im.style.height = H + 'px'; im.style.left = (v[3] + hx) * fw - v[1] * W + 'px'; im.style.top = (v[4] + hy) * fw - v[2] * H + 'px';
  });
}
const accKey = (nm) => nm.replace(/_o\d$/, '');
let accSig = '';
function accTick() {
  requestAnimationFrame(accTick);
  // nur neu legen, wenn sich Bild oder Auswahl geändert hat (läuft in jedem Bild direkt nach dem Spiel, damit nichts nachhinkt)
  const u0 = G.use, fr0 = u0 && u0.frames ? (u0.frames.find((f) => f.classList.contains('cur')) || u0.frames[0]) : null;
  const sig = shown + '|' + (MKS.hair || 0) + '|' + JSON.stringify(MKS.deco || {}) + '|' + (fr0 ? fr0.getAttribute('src') + fr0.style.left + fr0.style.top : '') + '|' + (u0 ? 1 : 0) + gi[shown].style.width;
  if (sig === accSig) return; accSig = sig;
  const any = accAny();
  // laufende / stehende / sitzende Figur
  if (!any) accG.style.display = 'none';
  else {
    const im = gi[shown]; let hd = null, key = accKey(shown);
    if (/^w\d$/.test(shown)) { const t = HEADS[ON((MKS.hair || 0) > 0 ? 'wh_' : 'w8_')]; hd = t && t[+shown[1]]; key = ACCP.pose['walk_o' + OUT] ? 'walk_o' + OUT : 'walk'; } else hd = HEADS[ON(shown)];
    const w = parseFloat(im.style.width), h = parseFloat(im.style.height); accPut(accG, parseFloat(im.style.left), -h, w, h, hd, key);
  }
  // Figur auf einem Möbel
  const u = G.use;
  if (accUel !== u) { if (accU) accU.remove(); accU = null; accUel = u; if (u && u.frames) accU = accMake(u); }
  if (accU) {
    if (!any) { accU.style.display = 'none'; return; }
    const fr = u.frames.find((f) => f.classList.contains('cur')) || u.frames[0], nm = (fr.getAttribute('src') || '').replace(/^.*img\//, '').replace('.webp', '');
    accPut(accU, parseFloat(fr.style.left), parseFloat(fr.style.top), parseFloat(fr.style.width), parseFloat(fr.style.height), HEADS[nm], accKey(nm));
  }
}
requestAnimationFrame(accTick);
// Bilder vorladen, damit beim ersten Aufsetzen nichts nachlädt
Object.keys(ACCM).forEach((n) => { new Image().src = 'img/' + n + '.webp'; });
