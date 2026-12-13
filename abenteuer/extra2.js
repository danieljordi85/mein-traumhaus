'use strict';
// ---------- Nahansichten Paket 2: Schminktisch, Kommode, Aquarium ----------
function xView(id, html) { const v = $('div', 'xv', stage); v.id = id; v.innerHTML = html + '<div class="cbtn xv-x"><span>✕</span><small>Zurück</small></div><div class="cstars xv-stars"></div>'; v.addEventListener('pointerdown', (e) => e.stopPropagation()); v.querySelector('.xv-x').addEventListener('pointerdown', (e) => { e.stopPropagation(); closeX(); }); return v; }
function xOpen(name, v, x, start) { XO = name; zoomTo(x); xStars(v.querySelector('.xv-stars')); setTimeout(() => { if (XO !== name) return; try { start(); } catch (e) { console.error('xOpen ' + name, e); closeX(); return; } v.classList.add('on'); }, 550); }   /* ein Fehler beim Aufbau darf nie einen Zoom ohne Ausgang hinterlassen */
const closeX1 = closeX; closeX = function () { document.querySelectorAll('.xv').forEach((v) => v.classList.remove('on')); clearInterval(aqTimer); closeX1(); };

// ===== Schminktisch: Farben für Haare, Lippen, Augen, Wangen und Schmuck. Alles bleibt gespeichert. =====
const MK = {
  hair: ['💇', 'mk_hair', [['hue-rotate(0deg)', '#ff2fa0'], ['hue-rotate(28deg) saturate(1.2)', '#f02a3c'], ['hue-rotate(52deg) saturate(1.2) brightness(1.1)', '#ff7a1f'], ['hue-rotate(88deg) brightness(1.45)', '#ffd43a'], ['hue-rotate(170deg) brightness(1.1)', '#3fc55a'], ['hue-rotate(-150deg) saturate(.9)', '#27c7c7'], ['hue-rotate(-100deg)', '#3f7bff'], ['hue-rotate(-50deg)', '#a44dff'], ['hue-rotate(-45deg) saturate(.55) brightness(1.35)', '#d9b8ff'], ['saturate(0) brightness(.38) contrast(1.2)', '#2b2b33'], ['saturate(0) brightness(1.55)', '#e9e9f2'], ['hue-rotate(60deg) saturate(.55) brightness(.6)', '#7a4a25']]],
  lips: ['💄', 'mk_lips', [['hue-rotate(0deg)', '#e01b2f'], ['brightness(.65)', '#8f1020'], ['hue-rotate(-35deg) brightness(1.25)', '#ff4fa5'], ['hue-rotate(-20deg) saturate(.55) brightness(1.4)', '#ffa9c4'], ['hue-rotate(-25deg) brightness(.8)', '#b01860'], ['hue-rotate(-80deg) brightness(1.1)', '#b04ad8'], ['hue-rotate(-140deg) brightness(1.1)', '#3f6bff'], ['hue-rotate(170deg) brightness(1.2)', '#22c2b0'], ['hue-rotate(25deg) brightness(1.2)', '#ff7a3a'], ['hue-rotate(14deg) saturate(.8) brightness(1.3)', '#ff9478'], ['hue-rotate(48deg) brightness(1.5)', '#f2c230'], ['saturate(0) brightness(.4)', '#33333a']]],
  eyes: ['👁️', 'mk_eyes', [['hue-rotate(0deg)', '#a45be8'], ['saturate(.5) brightness(1.3)', '#d6bcf5'], ['hue-rotate(-60deg)', '#4a8cff'], ['hue-rotate(-95deg)', '#2fc6d6'], ['hue-rotate(-130deg)', '#35c9a0'], ['hue-rotate(50deg)', '#ff5fb0'], ['hue-rotate(35deg) saturate(.7) brightness(1.2)', '#f7a3c8'], ['hue-rotate(72deg)', '#f0485a'], ['hue-rotate(92deg) brightness(1.1)', '#ff8a3a'], ['hue-rotate(108deg) brightness(1.3)', '#f2c940'], ['saturate(0) brightness(1.35)', '#dcdce6'], ['saturate(.2) brightness(.5)', '#4a4458']]],
  blush: ['😊', 'mk_blush', [['hue-rotate(0deg)', '#ff8fb0'], ['hue-rotate(30deg)', '#ffb08a'], ['hue-rotate(14deg) saturate(1.4)', '#ff7a72'], ['hue-rotate(-60deg)', '#d59cf2'], ['hue-rotate(8deg) saturate(1.6) brightness(.9)', '#e8506a']]],
};
const MK_DECO = [['mk_tiara', '👑', 'head'], ['mk_bow', '🎀', 'head'], ['mk_flowers', '🌸', 'head'], ['mk_catears', '🐱', 'head'], ['mk_cap', '🧢', 'head'], ['mk_sunhat', '👒', 'head'], ['mk_beanie', '🧶', 'head'], ['mk_santa', '🎅', 'head'], ['mk_stars', '⭐', ''], ['mk_glasses', '💗', 'eye'], ['mk_shades', '🕶️', 'eye'], ['mk_earrings', '💎', ''], ['mk_necklace', '📿', '']];
let MKS = { hair: 0, lips: 0, eyes: 0, blush: 0, deco: {} }; try { MKS = Object.assign(MKS, JSON.parse(localStorage.getItem('tha_mk') || '{}')); } catch (_) {}
const mkFaces = [];
function mkFace(host) { // ein Gesicht aus Schichten bauen
  const L = {}; $('img', '', host).src = 'img/mk_base.jpg';
  ['hair', 'lips', 'eyes', 'blush'].forEach((k) => { const im = $('img', 'mk-l', host); im.src = 'img/' + MK[k][1] + '.webp'; L[k] = im; });
  MK_DECO.forEach(([n]) => { const im = $('img', 'mk-l', host); im.src = 'img/' + n + '.webp'; L[n] = im; });
  mkFaces.push(L); return L;
}
function mkApply() {
  mkFaces.forEach((L) => {
    ['hair', 'lips', 'eyes', 'blush'].forEach((k) => { const i = MKS[k] || 0; L[k].classList.toggle('on', i > 0); if (i) L[k].style.filter = MK[k][2][i - 1][0]; });
    MK_DECO.forEach(([n]) => L[n].classList.toggle('on', !!MKS.deco[n]));
  });
  try { localStorage.setItem('tha_mk', JSON.stringify(MKS)); } catch (_) {}
  if (typeof hairApply === 'function') hairApply();
}
const mkv = xView('mkv', '<div class="mk-face"></div><div class="mk-panel"></div><div class="mk-photo">📸<small>Foto</small></div><div class="mk-flash"></div>');
mkFace(mkv.querySelector('.mk-face')); let mkDone = false;
const mkSpark = () => { const s = $('div', 'cfx', mkv); s.textContent = '✨'; s.style.left = 150 + Math.random() * 380 + 'px'; s.style.top = 200 + Math.random() * 300 + 'px'; setTimeout(() => s.remove(), 1000); };
Object.keys(MK).forEach((k) => {
  const [ic, , opts] = MK[k], row = $('div', 'mk-row', mkv.querySelector('.mk-panel')); $('div', 'mk-ic', row).textContent = ic;
  [['', '#fff']].concat(opts).forEach((o, i) => {
    const b = $('div', 'mk-sw' + ((MKS[k] || 0) === i ? ' sel' : ''), row); b.style.background = o[1]; if (!i) b.textContent = '🚫';
    b.addEventListener('pointerdown', (e) => { e.stopPropagation(); row.querySelectorAll('.mk-sw').forEach((x) => x.classList.remove('sel')); b.classList.add('sel'); if (k === 'hair' && typeof hsPick === 'function') hsPick(i); else MKS[k] = i; tone(880 + i * 40, 0.12, 'sine', 0.09); mkApply(); mkSpark(); });
  });
});
{
  const row = $('div', 'mk-row', mkv.querySelector('.mk-panel')); $('div', 'mk-ic', row).textContent = '💍';
  const btn = {};
  MK_DECO.forEach(([n, ic, grp]) => {
    const b = $('div', 'mk-sw mk-deco' + (MKS.deco[n] ? ' sel' : ''), row); b.textContent = ic; btn[n] = b;
    b.addEventListener('pointerdown', (e) => {
      e.stopPropagation(); const on = !MKS.deco[n];
      if (on && grp) MK_DECO.forEach(([m, , g]) => { if (g === grp) { MKS.deco[m] = false; btn[m].classList.remove('sel'); } });
      MKS.deco[n] = on; b.classList.toggle('sel', on); tone(on ? 1175 : 660, 0.12, 'sine', 0.09); mkApply(); if (on) mkSpark();
    });
  });
}
mkv.querySelector('.mk-photo').addEventListener('pointerdown', (e) => {
  e.stopPropagation(); const fl = mkv.querySelector('.mk-flash'); fl.classList.remove('go'); void fl.offsetWidth; fl.classList.add('go'); tone(1800, 0.05, 'square', 0.06); tone(1200, 0.08, 'square', 0.05, 0.07);
  if (!mkDone && (MKS.hair || MKS.lips || MKS.eyes || MKS.blush || Object.values(MKS.deco).some(Boolean))) { mkDone = true; doneCount++; }   // fürs Sticker-Album und die Wünsche (kein Stern, kein Klang)
});
// kleines Bild oben links: so sieht sie gerade aus
const mkMini = $('div', '', stage); mkMini.id = 'mkmini'; mkFace(mkMini); mkApply();
ACT.makeup = (x, el) => ACT.use(x, el);

// ===== Kommode: richtig aufräumen (Dinge von Fach zu Fach ziehen, Schilder lesen) =====
const DR_CAT = { socken: ['Socken', '🧦'], unterhosen: ['Unterhosen', '🩲'], hosen: ['Hosen', '👖'], shirts: ['T-Shirts', '👕'], kleider: ['Kleider', '👗'], muetzen: ['Mützen', '🧢'], schals: ['Schals', '🧣'], jacken: ['Jacken', '🧥'], schuhe: ['Schuhe', '👟'], handschuhe: ['Handschuhe', '🧤'] };
// Stufen: jede Zeile = eine Schublade mit 1 oder 2 Fächern (links, rechts)
const DR_LEVELS = [
  { rows: [['shirts'], ['hosen']], n: 4 },
  { rows: [['unterhosen', 'socken'], ['hosen'], ['shirts']], n: 3 },
  { rows: [['unterhosen', 'socken'], ['hosen', 'shirts'], ['muetzen', 'schals']], n: 3 },
];
const drv = xView('drv', '<div class="dr-msg"></div><div class="dr2-body"></div>'); let DR = null, drLevel = 0; try { drLevel = +(localStorage.getItem('tha_dr') || 0); } catch (_) {}
function drLayout(c) { // Dinge im Fach ordentlich in Reihen legen
  const its = DR.items.filter((i) => i.comp === c && i !== DR.drag), cols = Math.max(1, Math.floor((c.w - 16) / 70));
  its.forEach((it, k) => { it.el.style.left = c.x + 12 + (k % cols) * 70 + 'px'; it.el.style.top = c.y + 50 + Math.floor(k / cols) * 66 + 'px'; });
  const ok = its.length > 0 && its.every((i) => i.cat === c.cat) && DR.items.filter((i) => i.cat === c.cat).every((i) => i.comp === c);
  c.el.classList.toggle('ok', ok); return ok;
}
function drCheck() {
  const all = DR.comps.map(drLayout).every(Boolean); if (!all || DR.done) return; DR.done = true;
  drv.querySelector('.dr-msg').textContent = 'Alles aufgeräumt! ⭐⭐⭐'; addStars(3, drv, drv.querySelector('.xv-stars'));
  drLevel++; try { localStorage.setItem('tha_dr', drLevel); } catch (_) {}
  const me = DR; setTimeout(() => { if (DR === me && XO === 'drawer') drStart(); }, 3400);
}
function drStart() {
  let L = DR_LEVELS[Math.min(drLevel, DR_LEVELS.length - 1)];
  if (drLevel >= DR_LEVELS.length) { const ks = Object.keys(DR_CAT).map((k) => [Math.random(), k]).sort((a, b) => a[0] - b[0]).map((x) => x[1]); L = { rows: [[ks[0], ks[1]], [ks[2], ks[3]], [ks[4], ks[5]]], n: 3 }; }
  const body = drv.querySelector('.dr2-body'); body.innerHTML = ''; DR = { comps: [], items: [], drag: null, done: false };
  drv.querySelector('.dr-msg').textContent = 'Räume auf! Zieh jedes Ding in sein Fach.';
  const X0 = 100, W = 824, Y0 = 92, gap = 14, H = Math.min(240, (768 - Y0 - 24 - gap * (L.rows.length - 1)) / L.rows.length);
  L.rows.forEach((row, r) => row.forEach((cat, k) => {
    const w = (W - (row.length - 1) * gap) / row.length, c = { cat, x: X0 + k * (w + gap), y: Y0 + r * (H + gap), w, h: H };
    c.el = $('div', 'dr2-comp', body); c.el.style.cssText = `left:${c.x}px;top:${c.y}px;width:${w}px;height:${H}px`; c.el.innerHTML = `<b>${DR_CAT[cat][0]}</b>`; DR.comps.push(c);
  }));
  const cap = (c) => Math.max(1, Math.floor((c.w - 16) / 70)) * Math.floor((c.h - 54) / 66);
  DR.comps.forEach((c) => { for (let i = 0; i < L.n; i++) DR.items.push({ cat: c.cat }); });
  DR.items.map((i) => [Math.random(), i]).sort((a, b) => a[0] - b[0]).forEach(([, it]) => {
    const free = DR.comps.filter((c) => c.cat !== it.cat && DR.items.filter((i) => i.comp === c).length < cap(c) - 1);
    it.comp = free[Math.floor(Math.random() * free.length)] || DR.comps.find((c) => c.cat !== it.cat);
    it.el = $('div', 'dr2-item', body); it.el.textContent = DR_CAT[it.cat][1];
    it.el.addEventListener('pointerdown', (e) => {
      e.stopPropagation(); e.preventDefault(); if (!DR || DR.done) return; const me = DR, q = drv.getBoundingClientRect(), s = 1024 / q.width;
      DR.drag = it; it.el.classList.add('drag'); try { it.el.setPointerCapture(e.pointerId); } catch (_) {}
      const mv = (ev) => { it.el.style.left = (ev.clientX - q.left) * s - 32 + 'px'; it.el.style.top = (ev.clientY - q.top) * s - 40 + 'px'; };
      const up = (ev) => {
        it.el.removeEventListener('pointermove', mv); it.el.removeEventListener('pointerup', up); it.el.removeEventListener('pointercancel', up); it.el.classList.remove('drag'); if (DR !== me) return; DR.drag = null;
        const px = (ev.clientX - q.left) * s, py = (ev.clientY - q.top) * s, c = DR.comps.find((c) => px >= c.x && px <= c.x + c.w && py >= c.y && py <= c.y + c.h);
        if (c && c !== it.comp && DR.items.filter((i) => i.comp === c).length < cap(c)) {
          it.comp = c;
          if (c.cat === it.cat) { tone(784, 0.1, 'sine', 0.1); tone(1047, 0.16, 'sine', 0.1, 0.09); drv.querySelector('.dr-msg').textContent = 'Richtig! ' + DR_CAT[it.cat][0] + ' gehören hierhin.'; }
          else { tone(220, 0.18, 'triangle', 0.08); c.el.classList.remove('boing'); void c.el.offsetWidth; c.el.classList.add('boing'); drv.querySelector('.dr-msg').textContent = 'Hm, lies das Schild: ' + DR_CAT[c.cat][0] + '.'; }
        }
        drCheck();
      };
      mv(e); it.el.addEventListener('pointermove', mv); it.el.addEventListener('pointerup', up); it.el.addEventListener('pointercancel', up);
    });
  });
  DR.comps.forEach(drLayout);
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
window.__x2 = { mks: () => MKS, dr: () => DR, aq: () => AQ };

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
    return { msg: 'Welche Zahl fehlt? Tippe sie ein.', row: seq.map(String).concat('❓'), opts: lgPick([...s], 3).map(String), ok: String(ok), num: true };
  }
  const [c1, c2] = lgPick(LG_CAT, 2), odd = lgPick(c2, 1)[0], row = lgPick(lgPick(c1, 3).concat(odd), 4); // Was passt nicht?
  return { msg: 'Was passt nicht dazu? Tippe es an!', row: [], opts: row, ok: odd };
}
function lgNext() {
  const t = LG.t = lgMake(); LG.lock = false; lgv.querySelector('.lg-msg').textContent = t.msg;
  lgv.querySelector('.lg-row').innerHTML = t.row.map((r) => `<span class="${t.num ? 'num' : ''}">${r}</span>`).join('');
  let pr = ''; for (let i = 0; i < 5; i++) pr += `<i class="${i < LG.n ? 'on' : ''}"></i>`; lgv.querySelector('.lg-prog').innerHTML = pr;
  const o = lgv.querySelector('.lg-opts'); o.innerHTML = '';
  const lgRight = () => { LG.lock = true; tone(784, 0.15, 'sine', 0.12); tone(1047, 0.25, 'sine', 0.12, 0.12); LG.n++; const me = LG;
    if (LG.n < 5) { setTimeout(() => { if (LG === me) lgNext(); }, 900); return; }
    setTimeout(() => { if (LG !== me) return; lgv.querySelector('.lg-msg').textContent = 'Alle Rätsel sind gelöst.'; doneCalm(lgv); setTimeout(() => { if (LG === me) { me.n = 0; lgNext(); } }, 2600); }, 600); };
  if (t.num) { numPad(o, +t.ok, () => { if (LG && !LG.lock) lgRight(); }, () => tone(220, 0.2, 'triangle', 0.08)); return; }   // Zahlenreihe: die Zahl selber eintippen
  t.opts.forEach((v) => { const b = $('div', 'ln-opt ' + (t.num ? 'num' : 'pic'), o); b.textContent = v; if (t.opts.length > 3) b.style.width = '200px'; b.addEventListener('pointerdown', (e) => {
    e.stopPropagation(); if (!LG || LG.lock) return;
    if (v !== t.ok) { b.classList.add('no'); b.classList.remove('boing'); void b.offsetWidth; b.classList.add('boing'); tone(220, 0.2, 'triangle', 0.08); return; }
    LG.lock = true; b.classList.add('yes'); tone(784, 0.15, 'sine', 0.12); tone(1047, 0.25, 'sine', 0.12, 0.12); LG.n++; const me = LG;
    if (LG.n < 5) { setTimeout(() => { if (LG === me) lgNext(); }, 900); return; }
    setTimeout(() => { if (LG !== me) return; lgv.querySelector('.lg-msg').textContent = 'Alle Rätsel sind gelöst.'; doneCalm(lgv); setTimeout(() => { if (LG === me) { me.n = 0; lgNext(); } }, 2600); }, 600);
  }); });
}
ACT.logic = (x) => walkTo(x + 170, 700, () => xOpen('logic', lgv, x, () => { LG = { n: 0 }; lgNext(); }));
window.__x2.lg = () => LG;
