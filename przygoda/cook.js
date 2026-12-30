'use strict';
// ---------- Nahansicht Herd: selber backen (zählen und lesen) ----------
let CK = null;
const ING = { egg: ['Jajka', 'jajko', 'jajka'], milk: ['Mleko', 'szklanka mleka', 'szklanki mleka'], flour: ['Mąka', 'szklanka mąki', 'szklanki mąki'], butter: ['Masło', 'kostka masła', 'kostki masła'], choc: ['Czekolada', 'tabliczka czekolady', 'tabliczki czekolady'] };
const RECIPES = [
  { name: 'Różowe ciasto', cake: 'x_cake_pink', need: { egg: 2, milk: 1, flour: 3 } },
  { name: 'Ciasto czekoladowe', cake: 'x_cake_choc', need: { egg: 1, milk: 2, flour: 2, choc: 2 } },
  { name: 'Ciasto cytrynowe', cake: 'x_cake_yellow', need: { egg: 3, butter: 1, flour: 2 } },
  { name: 'Ciasto miętowe', cake: 'x_cake_mint', need: { egg: 2, milk: 2, butter: 1, flour: 1 } },
  { name: 'Fioletowe ciasto', cake: 'x_cake_lilac', need: { egg: 1, milk: 3, flour: 2 } },
  { name: 'Niebieskie ciasto', cake: 'x_cake_blue', need: { egg: 2, butter: 2, flour: 3 } },
];
let recNo = 0;
const ck = $('div', '', stage); ck.id = 'ck';
ck.innerHTML = '<div class="ck-top"><img class="ck-girl" src="img/u_stove.webp"><div class="ck-card"><h2></h2><div class="ck-lines"></div></div><div class="ck-msg"></div></div>'
  + '<div class="ck-work"><div class="ck-bowl"><img src="img/x_bowl.webp"><img class="ck-whisk" src="img/x_whisk.webp"><img class="ck-cake"></div><div class="ck-tray"></div></div>'
  + '<div class="cbtn ck-x"><span>✕</span><small>Wróć</small></div><div class="cstars ck-stars"></div>';
const ckQ = (s) => ck.querySelector(s), ckLines = ckQ('.ck-lines'), ckTray = ckQ('.ck-tray'), ckMsg = ckQ('.ck-msg'), ckBowl = ckQ('.ck-bowl'), ckCake = ckQ('.ck-cake');
ck.addEventListener('pointerdown', (e) => e.stopPropagation());
ckQ('.ck-x').addEventListener('pointerdown', (e) => { e.stopPropagation(); closeCook(); });
Object.keys(ING).forEach((k) => {
  const b = $('div', 'ck-ing', ckTray); b.dataset.k = k; b.innerHTML = `<img src="img/x_${k}.webp"><small>${ING[k][0]}</small>`;
  b.addEventListener('pointerdown', (e) => { e.stopPropagation(); addIng(k, b); });
});
ckBowl.addEventListener('pointerdown', (e) => { e.stopPropagation(); stir(); });
function ckStars() { ckQ('.ck-stars').textContent = '⭐ ' + starCount; }
function wobble(el) { el.classList.remove('boing'); void el.offsetWidth; el.classList.add('boing'); }
function drawRecipe() {
  const r = CK.r; ckQ('.ck-card h2').textContent = r.name; ckLines.innerHTML = '';
  Object.keys(r.need).forEach((k) => {
    const n = r.need[k], have = CK.have[k] || 0, row = $('div', 'ck-line' + (have >= n ? ' ok' : ''), ckLines);
    let dots = ''; for (let i = 0; i < have; i++) dots += '<i class="on"></i>';   // nur was schon drin ist: wie viel es braucht, muss sie ausrechnen
    row.innerHTML = `<b>${n / 2} · 2</b><img src="img/x_${k}.webp"><span>${ING[k][n === 1 ? 1 : 2]}</span><em>${dots}</em>`;
  });
}
function startRecipe() {
  { const r = RECIPES[recNo++ % RECIPES.length], need = {}; Object.keys(r.need).forEach((k) => { need[k] = r.need[k] * 2; }); CK.r = Object.assign({}, r, { need }); }   // doppeltes Rezept für viele Gäste
  CK.have = {}; CK.step = 'add'; CK.stir = 0;
  ck.classList.remove('stir', 'bake', 'done'); ckCake.removeAttribute('src'); ckMsg.textContent = 'Popatrz na przepis. Dodaj wszystko do miski!'; drawRecipe();
}
function addIng(k, b) {
  if (!CK || CK.step !== 'add') return; const need = CK.r.need[k] || 0, have = CK.have[k] || 0;
  if (have >= need) { wobble(b); tone(220, 0.18, 'triangle', 0.08); ckMsg.textContent = need ? ING[k][0] + ': już wystarczy! Popatrz na przepis.' : ING[k][0] + ': tego nie potrzebujemy.'; return; }
  CK.have[k] = have + 1; sfx('kloetze', { v: 0.5 }); tone(660 + have * 110, 0.14, 'sine', 0.06); wobble(ckBowl);
  const f = $('img', 'ck-fly', ck), a = b.getBoundingClientRect(), s = stage.getBoundingClientRect(), sc = s.width / 1024;
  f.src = 'img/x_' + k + '.webp'; f.style.left = (a.left - s.left) / sc + 'px'; f.style.top = (a.top - s.top) / sc + 'px';
  requestAnimationFrame(() => { f.style.left = '452px'; f.style.top = '470px'; f.style.opacity = 0.2; f.style.scale = 0.5; });
  setTimeout(() => f.remove(), 480);
  ckMsg.textContent = CK.have[k] + ' ' + ING[k][CK.have[k] === 1 ? 1 : 2]; drawRecipe();
  if (Object.keys(CK.r.need).every((q) => (CK.have[q] || 0) >= CK.r.need[q])) { CK.step = 'stir'; ck.classList.add('stir'); setTimeout(() => { if (CK && CK.step === 'stir') ckMsg.textContent = 'Teraz mieszamy! Dotknij miski 6 razy.'; }, 600); }
}
function stir() {
  if (!CK || CK.step !== 'stir') { if (CK && CK.step === 'add') wobble(ckBowl); return; }
  CK.stir++; wobble(ckBowl); sfx('ruehren'); ckMsg.textContent = String(CK.stir);
  if (CK.stir < 6) return;
  CK.step = 'bake'; ck.classList.remove('stir'); ck.classList.add('bake'); ckMsg.textContent = 'Do piekarnika …'; sfx('ofentuer'); sfx('ping', { w: 2.2 });
  const c = CK; setTimeout(() => {
    if (CK !== c) return; c.step = 'done'; ck.classList.remove('bake'); ck.classList.add('done'); ckCake.src = 'img/' + c.r.cake + '.webp';
    const pay = typeof jobPay !== 'function' || jobPay('cook'); ckMsg.textContent = 'Gotowe! ' + c.r.name + (pay ? ' ⭐⭐⭐' : ''); setTimeout(() => { if (CK === c) { bark(); D.hop = 1; const e = $('div', 'cfx big', ck); e.textContent = '🐶'; e.style.left = '700px'; setTimeout(() => e.remove(), 1300); } }, 1200); if (pay) starCount += 3; doneCount++; try { localStorage.setItem('thpa_probe_stars', starCount); } catch (_) {} ckStars();
    [523, 659, 784, 1047].forEach((q, i) => tone(q, 0.4, 'triangle', 0.14, i * 0.13));
    for (let i = 0; i < (pay ? 9 : 0); i++) setTimeout(() => { const e = $('div', 'cfx big', ck); e.textContent = '⭐'; e.style.left = 80 + Math.random() * 860 + 'px'; setTimeout(() => e.remove(), 1300); }, i * 90);
    setTimeout(() => { if (CK === c) { ckMsg.textContent = 'Piesek też dostanie kawałek! Dotknij ciasta.'; c.step = 'next'; } }, 2200);
  }, 2000);
}
ckCake.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (CK && CK.step === 'next') startRecipe(); else stir(); });   // der unsichtbare Kuchen liegt über der Schüssel (Safari behält sein Bild): Tipps zählen dann als Rühren
function openCook(el, x) {
  CK = { el, x }; ZT = 2.3; world.style.transformOrigin = `${x}px ${WALL - 130 - G.f * PH}px`; ckStars();
  setTimeout(() => { if (!CK) return; ck.classList.add('on'); startRecipe(); }, 550);
}
function closeCook() { if (!CK) return; CK = null; ck.classList.remove('on'); ZT = 1; }
window.__ck = { get: () => CK, addIng: (k) => addIng(k, ckTray.querySelector(`[data-k=${k}]`)), stir };
