'use strict';
// ---------- Möbel-Laden: Möbel und Tapeten tauschen. Neue Sachen gehen mit gesammelten Sternen auf. ----------
const SHOP = [
  ['Wohnen', [['sofa', 'Sofa', [0, 4, 15]], ['rug_round', 'Teppich', [0, 3, 10]], ['floor_lamp', 'Lampe', [0, 6, 18]], ['bookshelf', 'Regal', [0, 8, 22]]]],
  ['Zimmer', [['dining_table', 'Tisch', [0, 5, 16]], ['wardrobe', 'Schrank', [0, 9, 24]], ['dresser', 'Kommode', [0, 7, 20]], ['toybox', 'Kiste', [0, 2, 12]]]],
];
const WALLF = [['', '#f7b7cf'], ['hue-rotate(-28deg)', '#d9b3f2'], ['hue-rotate(38deg) saturate(.9)', '#f9c9a3'], ['hue-rotate(150deg) saturate(.75)', '#a9e3d2']];
const WALLNEED = [0, 5, 12, 20], WALLROOM = [[0, 'Stock 1'], [1, 'Stock 2'], [2, 'Stock 3'], [3, 'Baumhaus']];
let FURN = {}, WALLSEL = {}; try { FURN = JSON.parse(localStorage.getItem('th_furn') || '{}'); WALLSEL = JSON.parse(localStorage.getItem('th_wall') || '{}'); } catch (_) {}
function furnApply(n, i) {
  const name = i && MAN[n + '_v' + i] ? n + '_v' + i : n, m = MAN[name], m0 = MAN[n];
  (SPR[n] || []).forEach((d) => {
    const k = d.base.h / (m0.box[3] - m0.box[1]);
    d.style.left = d.base.l + (m.box[0] - m0.box[0]) * k + 'px'; d.style.top = d.base.t + (m.box[1] - m0.box[1]) * k + 'px';
    d.style.width = (m.box[2] - m.box[0]) * k + 'px'; d.style.height = (m.box[3] - m.box[1]) * k + 'px'; d.im.src = 'img/' + name + '.webp';
  });
}
function wallApply(f, i) {
  floors[f].querySelectorAll('.panel').forEach((p) => { const s = p.querySelector('img').src; if (/p_lift|g_lawn/.test(s)) return; p.style.filter = WALLF[i][0]; });
}
Object.keys(FURN).forEach((n) => { if (FURN[n]) furnApply(n, FURN[n]); });
Object.keys(WALLSEL).forEach((f) => { if (WALLSEL[f]) wallApply(+f, WALLSEL[f]); });

const shBtn = $('div', '', stage); shBtn.id = 'shopbtn'; shBtn.textContent = '🛍️'; shBtn.dataset.act = 'shop'; shBtn.dataset.x = 0;
const shv = xView('shv', '<div class="sh-title">Richte dein Haus neu ein!</div><div class="sh-tabs"></div><div class="sh-list"></div>');
let shTab = 0;
function shOpt(row, open, sel, need, inner, pick) {
  const o = $('div', 'sh-opt' + (sel ? ' sel' : '') + (open ? '' : ' lock'), row); o.innerHTML = inner + (open ? '' : `<small>🔒 ⭐ ${need}</small>`);
  o.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    if (!open) { shv.querySelector('.sh-title').textContent = 'Dafür brauchst du ' + need + ' Sterne. Du hast ' + starCount + '.'; tone(220, 0.15, 'square', 0.05); o.classList.remove('no'); void o.offsetWidth; o.classList.add('no'); return; }
    row.querySelectorAll('.sh-opt').forEach((x) => x.classList.remove('sel')); o.classList.add('sel'); shv.querySelector('.sh-title').textContent = 'Schön! ✨'; tone(1047, 0.1, 'sine', 0.09); tone(1568, 0.2, 'sine', 0.09, 0.1); pick();
  });
}
function shDraw() {
  const tabs = shv.querySelector('.sh-tabs'), list = shv.querySelector('.sh-list'); tabs.innerHTML = ''; list.innerHTML = '';
  SHOP.map((s) => s[0]).concat(['Tapeten']).forEach((t, i) => {
    const b = $('div', 'sh-tab' + (i === shTab ? ' sel' : ''), tabs); b.textContent = t;
    b.addEventListener('pointerdown', (e) => { e.stopPropagation(); shTab = i; tone(700, 0.06, 'sine', 0.06); shDraw(); });
  });
  if (shTab < SHOP.length) SHOP[shTab][1].forEach(([n, name, need]) => {
    const row = $('div', 'sh-row', list); $('div', 'sh-lab', row).textContent = name;
    need.forEach((nd, i) => shOpt(row, starCount >= nd, (FURN[n] || 0) === i, nd, `<img src="img/${i ? n + '_v' + i : n}.webp">`, () => { FURN[n] = i; try { localStorage.setItem('th_furn', JSON.stringify(FURN)); } catch (_) {} furnApply(n, i); }));
  });
  else WALLROOM.forEach(([f, name]) => {
    const row = $('div', 'sh-row', list); $('div', 'sh-lab', row).textContent = name;
    const src = floors[f].querySelector('.panel img').src;
    WALLF.forEach((w, i) => shOpt(row, starCount >= WALLNEED[i], (WALLSEL[f] || 0) === i, WALLNEED[i], `<div class="sh-sw" style="background-image:url(${src});filter:${w[0] || 'none'}"></div>`, () => { WALLSEL[f] = i; try { localStorage.setItem('th_wall', JSON.stringify(WALLSEL)); } catch (_) {} wallApply(f, i); }));
  });
}
ACT.shop = () => { if (G.use || G.sit) return; XO = 'shop'; xStars(shv.querySelector('.xv-stars')); shv.querySelector('.sh-title').textContent = 'Richte dein Haus neu ein!'; shDraw(); shv.classList.add('on'); tone(880, 0.08, 'sine', 0.07); };
window.__x6 = { furnApply, wallApply, SHOP };
