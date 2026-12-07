'use strict';
// ---------- Garten: Blumen giessen (zählen, Zahlwörter, kleine Plus-Aufgaben) ----------
const GW_WORD = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs'], GW_FL = ['🌷', '🌻', '🌹', '🌼', '🌸'];
sp(0, 'flowerbed', 7300, WALL + 34, 150, { act: 'water', z: 2 });
const gwv = xView('gwv', '<div class="gw-msg"></div><div class="gw-row"></div><img class="gw-can" src="img/wcan.webp">');
let GWS = null, gwLv = +(localStorage.getItem('th_gw') || 0);
function gwSign(n, lv) { if (lv === 0) return '' + n; if (lv === 1) return GW_WORD[n]; if (Math.random() < 0.5) { const b = 4 + Math.floor(Math.random() * (17 - n)); return (n + b) + ' − ' + b; } if (n < 2) return GW_WORD[n]; const a = 1 + Math.floor(Math.random() * (n - 1)); return a + ' + ' + (n - a); }   // Minus-Aufgaben bis 20
function gwStart() {
  const lv = Math.min(2, gwLv), max = lv === 2 ? 6 : 5, row = gwv.querySelector('.gw-row'); row.innerHTML = '';
  GWS = { pots: [], done: 0, lock: false };
  gwv.querySelector('.gw-msg').textContent = 'Giesse jede Blume so oft, wie auf dem Schild steht.';
  gwv.querySelector('.gw-can').style.cssText = 'left:440px;top:560px';
  for (let i = 0; i < 5; i++) {
    const n = 1 + Math.floor(Math.random() * max), el = $('div', 'gw-pot', row);
    el.innerHTML = `<div class="gw-fl">🌱</div><div class="gw-soil"></div><div class="gw-sign">${gwSign(n, lv)}</div><div class="gw-drops"></div>`;
    const pot = { n, c: 0, el, ok: false }; GWS.pots.push(pot);
    el.addEventListener('pointerdown', (e) => { e.stopPropagation(); gwPour(pot, i); });
  }
}
function gwPour(pot, i) {
  if (!GWS || GWS.lock || pot.ok || pot.busy) return; pot.busy = true;
  const can = gwv.querySelector('.gw-can'), x = 100 + i * 172; can.style.cssText = `left:${x + 70}px;top:150px;transform:rotate(-32deg)`;
  setTimeout(() => {
    const d = $('div', 'gw-drop', gwv); d.textContent = '💧'; d.style.left = x + 48 + 'px'; setTimeout(() => d.remove(), 600); tone(900 + pot.c * 70, 0.12, 'sine', 0.08);
    pot.c++; pot.busy = false; const fl = pot.el.querySelector('.gw-fl'), dr = pot.el.querySelector('.gw-drops');
    if (pot.c > 6) { pot.c = 0; fl.textContent = '🌱'; fl.style.fontSize = ''; dr.textContent = ''; pot.el.classList.remove('shake'); void pot.el.offsetWidth; pot.el.classList.add('shake'); gwv.querySelector('.gw-msg').textContent = 'Huch, viel zu viel Wasser! Fang bei dieser Blume neu an.'; tone(220, 0.2, 'triangle', 0.08); return; }
    dr.textContent = '💧'.repeat(pot.c); fl.style.fontSize = 44 + pot.c * 8 + 'px';
  }, 330);
}
const gwOk = $('div', 'tb-ok gw-ok', gwv); gwOk.innerHTML = '✓<small>Fertig</small>';
gwOk.addEventListener('pointerdown', (e) => {
  e.stopPropagation(); if (!GWS || GWS.lock) return; const msg = gwv.querySelector('.gw-msg'); let bad = 0;
  GWS.pots.forEach((p, i) => {
    if (p.ok) return; const fl = p.el.querySelector('.gw-fl');
    if (p.c === p.n) { p.ok = true; fl.textContent = GW_FL[i]; fl.style.fontSize = '112px'; p.el.classList.add('ok'); tone(784 + i * 60, 0.15, 'sine', 0.08, i * 0.08); }
    else { bad++; p.c = 0; fl.textContent = '🌱'; fl.style.fontSize = ''; p.el.querySelector('.gw-drops').textContent = ''; p.el.classList.remove('shake'); void p.el.offsetWidth; p.el.classList.add('shake'); }
  });
  if (bad) { msg.textContent = bad === 1 ? 'Eine Blume stimmt noch nicht. Zähl nochmal genau!' : bad + ' Blumen stimmen noch nicht. Zähl nochmal genau!'; return; }
  GWS.lock = true; msg.textContent = 'Alle Blumen blühen! Wunderschön! ⭐⭐⭐'; addStars(3, gwv, gwv.querySelector('.xv-stars'));
  gwLv++; try { localStorage.setItem('th_gw', gwLv); } catch (_) {}
  const me = GWS; setTimeout(() => { if (GWS === me && XO === 'water') gwStart(); }, 4200);
});
ACT.water = (x) => walkTo(x - 150, 690, () => xOpen('water', gwv, x, gwStart));

// ---------- Garten: Ball werfen, der Hund holt ihn ----------
const BALL0 = { x: 7120, y: 744 }, ballEl = sp(0, 'ball', BALL0.x, BALL0.y, 62, { act: 'ball' });
const BL = { st: 0, x: BALL0.x, y: BALL0.y, n: +(localStorage.getItem('th_ball') || 0) };
function ballPut(x, y, lift = 0) { BL.x = x; BL.y = y; ballEl.style.left = x - 31 + 'px'; ballEl.style.top = y - 62 - lift + 'px'; ballEl.style.zIndex = Math.round(y) + 1; ballEl.dataset.x = x; }
ACT.ball = () => {
  if (BL.st || G.f !== 0) return;
  walkTo(BL.x + (G.x < BL.x ? -70 : 70), Math.min(750, BL.y + 4), () => {
    if (BL.st) return; const dir = BL.x < 6500 ? 1 : BL.x > 8700 ? -1 : (G.x < BL.x ? 1 : -1);
    BL.st = 1; BL.t = 0; BL.x0 = BL.x; BL.y0 = BL.y; BL.tx = Math.max(5950, Math.min(9050, BL.x + dir * (380 + Math.random() * 260))); BL.ty = 700 + Math.random() * 45;
    tone(520, 0.1, 'sine', 0.08); tone(780, 0.18, 'sine', 0.08, 0.08); D.goal = { x: BL.tx - dir * 20, y: BL.ty }; bark();
  });
};
setInterval(() => {
  if (!BL.st) return;
  if (G.f !== 0 || D.f !== 0) { BL.st = 0; if (D.goal && !D.goal.hide) D.goal = null; ballPut(BALL0.x, BALL0.y); return; }
  if (BL.st === 1) {
    BL.t = Math.min(1, BL.t + 0.045); const t = BL.t; ballPut(BL.x0 + (BL.tx - BL.x0) * t, BL.y0 + (BL.ty - BL.y0) * t, Math.sin(t * Math.PI) * 240);
    if (t >= 1) { BL.st = 2; tone(300, 0.08, 'sine', 0.06); }
  } else if (BL.st === 2) {
    if (!D.goal || D.goal.hide) D.goal = { x: BL.tx, y: BL.ty };
    if (Math.hypot(D.x - D.goal.x, D.y - D.goal.y) < 75) { BL.st = 3; D.hop = 0.6; }
  } else if (BL.st === 3) {
    const side = D.x < G.x ? -1 : 1; D.goal = { x: G.x + side * 120, y: Math.min(750, G.y + 14) };
    ballPut(D.x + D.face * 62, D.y, 58);
    if (Math.hypot(D.x - D.goal.x, D.y - D.goal.y) < 75) {
      BL.st = 0; D.goal = null; ballPut(Math.max(5950, Math.min(9050, D.x + D.face * 70)), Math.min(748, D.y + 6)); bark(); D.hop = 1; fx('💗', D.x, D.y - 190, 0, 3);
      BL.n++; try { localStorage.setItem('th_ball', BL.n); } catch (_) {}
      if (BL.n % 3 === 0) {
        starCount += 1; try { localStorage.setItem('th_probe_stars', starCount); } catch (_) {}
        setTimeout(() => { qToast.textContent = 'Der Hund freut sich! +1 ⭐'; qToast.classList.add('on'); tone(1319, 0.12, 'sine', 0.08); tone(1760, 0.3, 'sine', 0.08, 0.13); setTimeout(() => qToast.classList.remove('on'), 3000); }, 500);
      }
    }
  }
}, 40);
window.__x9 = { gw: () => GWS, bl: () => BL };
