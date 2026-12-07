'use strict';
// ---------- Nahansichten Paket 2: Schminktisch, Kommode, Aquarium ----------
function xView(id, html) { const v = $('div', 'xv', stage); v.id = id; v.innerHTML = html + '<div class="cbtn xv-x"><span>✕</span><small>Zurück</small></div><div class="cstars xv-stars"></div>'; v.addEventListener('pointerdown', (e) => e.stopPropagation()); v.querySelector('.xv-x').addEventListener('pointerdown', (e) => { e.stopPropagation(); closeX(); }); return v; }
function xOpen(name, v, x, start) { XO = name; zoomTo(x); xStars(v.querySelector('.xv-stars')); setTimeout(() => { if (XO !== name) return; start(); v.classList.add('on'); }, 550); }
const closeX1 = closeX; closeX = function () { document.querySelectorAll('.xv').forEach((v) => v.classList.remove('on')); clearInterval(aqTimer); closeX1(); };

// ===== Schminktisch =====
const MK = {
  hair: ['💇', 'Haare', 'mk_hair', [['', '#e2b56a'], ['hue-rotate(0deg)', '#ff2fa0'], ['hue-rotate(-50deg)', '#b44dff'], ['hue-rotate(-100deg)', '#3f7bff'], ['hue-rotate(-150deg) saturate(.9)', '#27c7c7'], ['hue-rotate(40deg) saturate(1.1)', '#ff5a2a']]],
  lips: ['💄', 'Lippen', 'mk_lips', [['', '#f3b0a6'], ['hue-rotate(0deg)', '#e01b2f'], ['hue-rotate(-35deg) brightness(1.25)', '#ff4fa5'], ['hue-rotate(-80deg) brightness(1.1)', '#b04ad8'], ['hue-rotate(25deg) brightness(1.2)', '#ff7a3a']]],
  eyes: ['👁️', 'Augen', 'mk_eyes', [['', '#f0c9a8'], ['hue-rotate(0deg)', '#a45be8'], ['hue-rotate(-60deg)', '#4a8cff'], ['hue-rotate(50deg)', '#ff5fb0'], ['hue-rotate(-130deg)', '#35c9a0']]],
  blush: ['😊', 'Wangen', 'mk_blush', [['', '#f0c9a8'], ['hue-rotate(0deg)', '#ff8fb0']]],
  deco: ['👑', 'Schmuck', null, [['', '#ffffff', '🚫'], ['mk_tiara', '#ffe9a8', '👑'], ['mk_bow', '#ffc4dc', '🎀']]],
};
const mkv = xView('mkv', '<div class="mk-face"><img src="img/mk_base.jpg"></div><div class="mk-panel"></div><div class="mk-photo">📸<small>Foto</small></div><div class="mk-flash"></div>');
const mkFace = mkv.querySelector('.mk-face'), mkLayer = {}, mkSel = {}; let mkDone = false;
['hair', 'lips', 'eyes', 'blush'].forEach((k) => { const im = $('img', 'mk-l', mkFace); im.src = 'img/' + MK[k][2] + '.webp'; mkLayer[k] = im; });
['mk_tiara', 'mk_bow'].forEach((n) => { const im = $('img', 'mk-l', mkFace); im.src = 'img/' + n + '.webp'; mkLayer[n] = im; });
Object.keys(MK).forEach((k) => {
  const [ic, name, , opts] = MK[k], row = $('div', 'mk-row', mkv.querySelector('.mk-panel')); row.innerHTML = `<div class="mk-lab">${ic}<small>${name}</small></div>`;
  opts.forEach((o, i) => {
    const b = $('div', 'mk-sw' + (i ? '' : ' sel'), row); b.style.background = o[1]; if (o[2]) b.textContent = o[2]; else if (!i) b.textContent = '🚫';
    b.addEventListener('pointerdown', (e) => {
      e.stopPropagation(); row.querySelectorAll('.mk-sw').forEach((x) => x.classList.remove('sel')); b.classList.add('sel'); mkSel[k] = i; tone(880 + i * 80, 0.12, 'sine', 0.09);
      if (k === 'deco') { ['mk_tiara', 'mk_bow'].forEach((n) => mkLayer[n].classList.toggle('on', n === o[0])); }
      else { mkLayer[k].classList.toggle('on', i > 0); if (i) mkLayer[k].style.filter = o[0]; }
      const s = $('div', 'cfx', mkv); s.textContent = '✨'; s.style.left = 150 + Math.random() * 380 + 'px'; s.style.top = 200 + Math.random() * 300 + 'px'; setTimeout(() => s.remove(), 1000);
    });
  });
});
mkv.querySelector('.mk-photo').addEventListener('pointerdown', (e) => {
  e.stopPropagation(); const fl = mkv.querySelector('.mk-flash'); fl.classList.remove('go'); void fl.offsetWidth; fl.classList.add('go'); tone(1800, 0.05, 'square', 0.06); tone(1200, 0.08, 'square', 0.05, 0.07);
  if (!mkDone && Object.values(mkSel).some((v) => v > 0)) { mkDone = true; setTimeout(() => addStars(2, mkv, mkv.querySelector('.xv-stars')), 400); }
});
ACT.makeup = (x, el) => ACT.use(x, el);

// ===== Kommode: richtig einsortieren (Schubladen lesen) =====
const DR_ALL = [['Socken', '🧦'], ['Hosen', '👖'], ['Pullis', '🧥'], ['Mützen', '🧢'], ['Kleider', '👗'], ['Schuhe', '👟'], ['Schals', '🧣'], ['Hemden', '👕']];
const drv = xView('drv', '<div class="dr-msg"></div><div class="dr-item"></div><div class="dr-body"></div>'); let DR = null;
function drNext() {
  if (!DR.items.length) { drv.querySelector('.dr-msg').textContent = 'Alles aufgeräumt! ⭐⭐⭐'; drv.querySelector('.dr-item').textContent = '✨'; addStars(3, drv, drv.querySelector('.xv-stars')); const me = DR; setTimeout(() => { if (DR === me && XO === 'drawer') drStart(); }, 3200); return; }
  DR.cur = DR.items.pop(); const it = drv.querySelector('.dr-item'); it.textContent = DR.cur[1]; it.classList.remove('pop'); void it.offsetWidth; it.classList.add('pop');
}
function drStart() {
  const cats = DR_ALL.map((c) => [Math.random(), c]).sort((a, b) => a[0] - b[0]).slice(0, 3).map((x) => x[1]);
  DR = { cats, items: cats.concat(cats).map((c) => [Math.random(), c]).sort((a, b) => a[0] - b[0]).map((x) => x[1]) };
  drv.querySelector('.dr-msg').textContent = 'Wohin gehört das? Lies die Schubladen!'; const body = drv.querySelector('.dr-body'); body.innerHTML = '';
  cats.forEach((c) => {
    const d = $('div', 'dr-drawer', body); d.innerHTML = `<b>${c[0]}</b><span></span><i></i>`;
    d.addEventListener('pointerdown', (e) => {
      e.stopPropagation(); if (!DR || !DR.cur) return;
      if (DR.cur !== c) { d.classList.remove('boing'); void d.offsetWidth; d.classList.add('boing'); tone(220, 0.2, 'triangle', 0.08); drv.querySelector('.dr-msg').textContent = 'Fast! Lies nochmal genau.'; return; }
      d.classList.add('open'); d.querySelector('span').textContent += c[1]; tone(784, 0.12, 'sine', 0.1); tone(1047, 0.2, 'sine', 0.1, 0.1); DR.cur = null; drv.querySelector('.dr-msg').textContent = 'Richtig!';
      setTimeout(() => { d.classList.remove('open'); if (DR) drNext(); }, 650);
    });
  });
  drNext();
}
ACT.drawer = (x) => walkTo(x + 170, 700, () => xOpen('drawer', drv, x, drStart));

// ===== Aquarium: Fische füttern =====
const aqv = xView('aqv', '<div class="aq-msg"></div><div class="aq-tank"><div class="aq-sand"></div></div>'); let AQ = null, aqTimer = 0;
const aqTank = aqv.querySelector('.aq-tank');
function aqStart() {
  aqTank.querySelectorAll('.aq-fish,.aq-food,.aq-plant').forEach((e) => e.remove());
  ['🌿', '🪸', '🌱', '🪸', '🌿'].forEach((p, i) => { const e = $('div', 'aq-plant', aqTank); e.textContent = p; e.style.left = 40 + i * 190 + 'px'; });
  AQ = { fish: [], food: [], fed: 0, goal: 5 + Math.floor(Math.random() * 4), done: false };
  ['🐠', '🐟', '🐡', '🐠', '🐟', '🦐'].forEach((f, i) => { const el = $('div', 'aq-fish', aqTank); el.textContent = f; AQ.fish.push({ el, x: 100 + i * 140, y: 120 + (i % 3) * 110, vx: (i % 2 ? 1 : -1) * (40 + i * 9), ph: i, target: null, size: 1 }); });
  aqv.querySelector('.aq-msg').textContent = `Gib den Fischen ${AQ.goal} mal Futter. Tippe ins Wasser!`;
  clearInterval(aqTimer); let last = performance.now();
  aqTimer = setInterval(() => {
    const now = performance.now(), dt = Math.min(0.05, (now - last) / 1000); last = now; if (!AQ) return;
    AQ.food.forEach((fd) => { fd.y = Math.min(440, fd.y + 55 * dt); fd.el.style.transform = `translate(${fd.x}px,${fd.y}px)`; });
    AQ.fish.forEach((f) => {
      if (!f.target || f.target.gone) f.target = AQ.food.find((fd) => !fd.gone && !fd.taken) || null; if (f.target) f.target.taken = f;
      if (f.target) { const dx = f.target.x - f.x, dy = f.target.y - f.y, d = Math.hypot(dx, dy); f.vx = dx >= 0 ? Math.abs(f.vx) : -Math.abs(f.vx); if (d < 26) { const fd = f.target; fd.gone = true; fd.el.remove(); AQ.food = AQ.food.filter((q) => q !== fd); f.target = null; f.size = Math.min(1.5, f.size + 0.07); aqAte(f); } else { f.x += dx / d * 190 * dt; f.y += dy / d * 190 * dt; } }
      else { f.x += f.vx * dt; f.y += Math.sin(now / 700 + f.ph) * 12 * dt; if (f.x < 50) f.vx = Math.abs(f.vx); if (f.x > 830) f.vx = -Math.abs(f.vx); }
      f.el.style.transform = `translate(${f.x}px,${f.y}px) scale(${f.vx > 0 ? -f.size : f.size},${f.size})`;
    });
  }, 33);
}
function aqAte(f) {
  AQ.fed++; tone(900 + AQ.fed * 60, 0.12, 'sine', 0.1); const h = $('div', 'cfx', aqv); h.textContent = '💗'; h.style.left = f.x + 60 + 'px'; h.style.top = f.y + 110 + 'px'; setTimeout(() => h.remove(), 1000);
  const msg = aqv.querySelector('.aq-msg');
  if (AQ.done) return; if (AQ.fed < AQ.goal) { msg.textContent = `${AQ.fed} von ${AQ.goal}`; return; }
  AQ.done = true; msg.textContent = `${AQ.goal} mal gefüttert! Die Fische sind satt. ⭐⭐`; addStars(2, aqv, aqv.querySelector('.xv-stars'));
}
aqTank.addEventListener('pointerdown', (e) => {
  e.stopPropagation(); if (!AQ) return; const p = pt(e), x = Math.max(20, Math.min(860, p.x - 62 - 10)), el = $('div', 'aq-food', aqTank); AQ.food.push({ el, x, y: 0 }); tone(500, 0.06, 'triangle', 0.06);
});
ACT.fish = (x) => walkTo(x - 150, 700, () => xOpen('aqua', aqv, x, aqStart));
window.__x2 = { mkSel, dr: () => DR, aq: () => AQ };

// ===== Rätsel-Schatz im Baumhaus: logisches Denken =====
const lgv = xView('lgv', '<div class="lg-msg"></div><div class="lg-row"></div><div class="lg-prog"></div><div class="lg-opts"></div>'); let LG = null;
const LG_SH = ['🔴', '🔵', '🟡', '🟢', '🟣', '⭐', '💗', '🌸'], LG_CAT = [['🐶', '🐱', '🐰', '🐴', '🐮', '🐷'], ['🍎', '🍌', '🍓', '🍇', '🍐', '🍒'], ['🚗', '🚌', '🚂', '🚲', '✈️', '⛵'], ['👕', '👖', '👗', '🧦', '🧢', '👟']];
const lgPick = (a, n) => a.map((v) => [Math.random(), v]).sort((x, y) => x[0] - y[0]).slice(0, n).map((x) => x[1]);
function lgMake() {
  const t = Math.floor(Math.random() * 3);
  if (t === 0) { // Muster fortsetzen
    const [a, b, c] = lgPick(LG_SH, 3), pat = [[a, b], [a, a, b], [a, b, c], [a, b, b]][Math.floor(Math.random() * 4)], seq = []; for (let i = 0; i < 7; i++) seq.push(pat[i % pat.length]);
    const ok = seq.pop(); return { msg: 'Was kommt als Nächstes?', row: seq.concat('❓'), opts: lgPick([a, b, c], 3), ok };
  }
  if (t === 1) { // Zahlenreihe
    const step = [1, 2, 2, 5, -1][Math.floor(Math.random() * 5)], st = step < 0 ? 6 + Math.floor(Math.random() * 4) : step === 5 ? 5 : 1 + Math.floor(Math.random() * 3), seq = []; for (let i = 0; i < 5; i++) seq.push(st + i * step);
    const ok = seq.pop(), s = new Set([ok]); while (s.size < 3) { const c = ok + Math.floor(Math.random() * 5) - 2; if (c >= 0) s.add(c); }
    return { msg: 'Welche Zahl fehlt?', row: seq.map(String).concat('❓'), opts: lgPick([...s], 3).map(String), ok: String(ok), num: true };
  }
  const [c1, c2] = lgPick(LG_CAT, 2), odd = lgPick(c2, 1)[0], row = lgPick(lgPick(c1, 3).concat(odd), 4); // Was passt nicht?
  return { msg: 'Was passt nicht dazu? Tippe es an!', row: [], opts: row, ok: odd };
}
function lgNext() {
  const t = LG.t = lgMake(); LG.lock = false; lgv.querySelector('.lg-msg').textContent = t.msg;
  lgv.querySelector('.lg-row').innerHTML = t.row.map((r) => `<span class="${t.num ? 'num' : ''}">${r}</span>`).join('');
  let pr = ''; for (let i = 0; i < 5; i++) pr += `<i class="${i < LG.n ? 'on' : ''}"></i>`; lgv.querySelector('.lg-prog').innerHTML = pr;
  const o = lgv.querySelector('.lg-opts'); o.innerHTML = '';
  t.opts.forEach((v) => { const b = $('div', 'ln-opt ' + (t.num ? 'num' : 'pic'), o); b.textContent = v; if (t.opts.length > 3) b.style.width = '200px'; b.addEventListener('pointerdown', (e) => {
    e.stopPropagation(); if (!LG || LG.lock) return;
    if (v !== t.ok) { b.classList.add('no'); b.classList.remove('boing'); void b.offsetWidth; b.classList.add('boing'); tone(220, 0.2, 'triangle', 0.08); return; }
    LG.lock = true; b.classList.add('yes'); tone(784, 0.15, 'sine', 0.12); tone(1047, 0.25, 'sine', 0.12, 0.12); LG.n++; const me = LG;
    if (LG.n < 5) { setTimeout(() => { if (LG === me) lgNext(); }, 900); return; }
    setTimeout(() => { if (LG !== me) return; lgv.querySelector('.lg-msg').textContent = 'Schlau gedacht! ⭐⭐⭐'; addStars(3, lgv, lgv.querySelector('.xv-stars')); setTimeout(() => { if (LG === me) { me.n = 0; lgNext(); } }, 2600); }, 600);
  }); });
}
ACT.logic = (x) => walkTo(x + 170, 700, () => xOpen('logic', lgv, x, () => { LG = { n: 0 }; lgNext(); }));
window.__x2.lg = () => LG;
