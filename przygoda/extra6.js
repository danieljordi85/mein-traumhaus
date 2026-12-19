'use strict';
// ---------- Möbel-Laden: Möbel und Tapeten tauschen. Neue Sachen gehen mit gesammelten Sternen auf. ----------
const SHOP = [
  ['Salon', [['sofa', 'Kanapa', [0, 4, 15]], ['rug_round', 'Dywan', [0, 3, 10]], ['floor_lamp', 'Lampa', [0, 6, 18]], ['bookshelf', 'Regał', [0, 8, 22]]]],
  ['Pokój', [['dining_table', 'Stół', [0, 5, 16]], ['wardrobe', 'Szafa', [0, 9, 24]], ['dresser', 'Komoda', [0, 7, 20]], ['toybox', 'Skrzynia', [0, 2, 12]]]],
];
const WALLF = [['', '#f7b7cf'], ['hue-rotate(-28deg)', '#d9b3f2'], ['hue-rotate(38deg) saturate(.9)', '#f9c9a3'], ['hue-rotate(150deg) saturate(.75)', '#a9e3d2']];
const WALLNEED = [0, 3, 5, 8], WALLROOM = [[0, 'Parter'], [1, 'Piętro 1'], [2, 'Piętro 2'], [3, 'Domek na drzewie']];
let FURN = {}, WALLSEL = {}; try { FURN = JSON.parse(localStorage.getItem('thpa_furn') || '{}'); WALLSEL = JSON.parse(localStorage.getItem('thpa_wall') || '{}'); } catch (_) {}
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
if (ownFirst) { Object.keys(FURN).forEach((n) => { if (FURN[n]) OWN['f:' + n + ':' + FURN[n]] = 1; }); Object.keys(WALLSEL).forEach((f) => { if (WALLSEL[f]) OWN['w:' + f + ':' + WALLSEL[f]] = 1; }); ownSave(); }
Object.keys(FURN).forEach((n) => { if (FURN[n]) furnApply(n, FURN[n]); });
Object.keys(WALLSEL).forEach((f) => { if (WALLSEL[f]) wallApply(+f, WALLSEL[f]); });

const shBtn = $('div', '', stage); shBtn.id = 'shopbtn'; shBtn.textContent = '🛍️'; shBtn.dataset.act = 'shop'; shBtn.dataset.x = 0;
const shv = xView('shv', '<div class="sh-title">Urządź swój dom na nowo!</div><div class="sh-tabs"></div><div class="sh-list"></div>');
let shTab = 0;
// Nach dem Aussuchen: Laden zu, hingehen und das neue Stück zeigen
function shShow(f, x, y, text, el) {
  closeX();
  setTimeout(() => {
    const go = () => { lgToast(text, 3600); for (let i = 0; i < 4; i++) setTimeout(() => fx('✨', x + (i - 1.5) * 70, y - 60 - (i % 2) * 90, f, 1), i * 220); if (el) { el.classList.remove('boing'); void el.offsetWidth; el.classList.add('boing'); } tone(1047, 0.12, 'sine', 0.08); tone(1568, 0.25, 'sine', 0.08, 0.12); };
    const gx = Math.max(120, Math.min(maxX(f) - 120, x - 230));
    if (G.f === f && Math.abs(G.x - gx) < 60) go(); else { goRoom(f, gx); setTimeout(go, 1100); }
  }, 500);
}
let shAsk = null;   // Stück, bei dem gerade "Kaufen?" gefragt wird
function shOpt(row, key, sel, need, inner, pick) {
  const mine = ownHas(key, need), o = $('div', 'sh-opt' + (sel ? ' sel' : '') + (mine ? '' : ' buy'), row); o.innerHTML = inner + (mine ? '' : `<small>${need} ⭐</small>`);
  o.addEventListener('pointerdown', (e) => {
    e.stopPropagation(); const title = shv.querySelector('.sh-title');
    if (!ownHas(key, need)) {
      if (starCount < need) { shAsk = null; title.textContent = 'Masz za mało gwiazdek. Cena: ' + need + ' ⭐. Ty masz: ' + starCount + ' ⭐. Pomagaj w domu, a dostaniesz gwiazdki.'; tone(220, 0.15, 'square', 0.05); o.classList.remove('no'); void o.offsetWidth; o.classList.add('no'); return; }
      if (shAsk !== key) { shAsk = key; shv.querySelectorAll('.sh-opt.ask').forEach((x) => x.classList.remove('ask')); o.classList.add('ask'); title.textContent = 'Kupić? Dotknij jeszcze raz. Cena: ' + need + ' ⭐.'; tone(880, 0.08, 'sine', 0.07); return; }
      shAsk = null; ownBuy(key, need, shv.querySelector('.xv-stars'));
    }
    row.querySelectorAll('.sh-opt').forEach((x) => x.classList.remove('sel')); o.classList.add('sel'); pick();
  });
}
function shDraw() {
  const tabs = shv.querySelector('.sh-tabs'), list = shv.querySelector('.sh-list'); tabs.innerHTML = ''; list.innerHTML = '';
  SHOP.map((s) => s[0]).concat(['Tapety']).forEach((t, i) => {
    const b = $('div', 'sh-tab' + (i === shTab ? ' sel' : ''), tabs); b.textContent = t;
    b.addEventListener('pointerdown', (e) => { e.stopPropagation(); shTab = i; tone(700, 0.06, 'sine', 0.06); shDraw(); });
  });
  if (typeof WINTER !== 'undefined' && WINTER && ACT.xmas) {   // im Winter: Weihnachtsschmuck fürs Haus gibt es hier im Laden (nicht mehr beim Baum)
    const b = $('div', 'sh-tab xm', tabs); b.textContent = '🎄 Święta';
    b.addEventListener('pointerdown', (e) => { e.stopPropagation(); tone(700, 0.06, 'sine', 0.06); shv.classList.remove('on'); ACT.xmas(); });
  }
  if (shTab < SHOP.length) SHOP[shTab][1].forEach(([n, name, need]) => {
    const row = $('div', 'sh-row', list); $('div', 'sh-lab', row).textContent = name;
    need.forEach((nd, i) => shOpt(row, 'f:' + n + ':' + i, (FURN[n] || 0) === i, nd, `<img src="img/${i ? n + '_v' + i : n}.webp">`, () => { FURN[n] = i; try { localStorage.setItem('thpa_furn', JSON.stringify(FURN)); } catch (_) {} furnApply(n, i); const d = SPR[n][0], f = floors.indexOf(d.parentElement); shShow(f, parseFloat(d.style.left) + parseFloat(d.style.width) / 2, parseFloat(d.style.top) + parseFloat(d.style.height) / 2, i ? 'Popatrz! Masz w domu coś nowego.' : 'Popatrz! Wróciło to, co było tu wcześniej.', d); }));
  });
  else WALLROOM.forEach(([f, name]) => {
    const row = $('div', 'sh-row', list); $('div', 'sh-lab', row).textContent = name;
    const src = floors[f].querySelector('.panel img').src;
    WALLF.forEach((w, i) => shOpt(row, 'w:' + f + ':' + i, (WALLSEL[f] || 0) === i, WALLNEED[i], `<div class="sh-sw" style="background-image:url(${src});filter:${w[0] || 'none'}"></div>`, () => { WALLSEL[f] = i; try { localStorage.setItem('thpa_wall', JSON.stringify(WALLSEL)); } catch (_) {} wallApply(f, i); shShow(f, G.f === f ? G.x + 230 : 900, 330, 'Popatrz! Ściana ma nowy kolor.', null); }));
  });
}
ACT.shop = () => { if (G.use || G.sit) return; XO = 'shop'; xStars(shv.querySelector('.xv-stars')); shAsk = null; shv.querySelector('.sh-title').textContent = 'Kup nowe meble za swoje gwiazdki!'; shDraw(); shv.classList.add('on'); tone(880, 0.08, 'sine', 0.07); };
window.__x6 = { furnApply, wallApply, SHOP };
