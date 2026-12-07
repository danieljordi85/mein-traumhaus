'use strict';
// ---------- Nahansichten Paket 3: Lavabo (Zähne putzen), Waschmaschine (Farben), Kühlschrank (Englisch) ----------

// ===== Zähne putzen =====
const tov = xView('tov', '<div class="to-msg"></div><div class="to-mouth"><div class="to-row up"></div><div class="to-row dn"></div></div><div class="to-brush">🪥</div>'); let TO = null;
const toBrush = tov.querySelector('.to-brush');
function toStart() {
  TO = { teeth: [], clean: 0, done: false }; tov.querySelector('.to-msg').textContent = 'Putze alle Zähne sauber! Reibe mit der Zahnbürste.';
  tov.querySelectorAll('.to-row').forEach((row) => { row.innerHTML = ''; for (let i = 0; i < 7; i++) { const t = $('div', 'to-tooth', row), d = $('div', 'to-dirt', t); TO.teeth.push({ t, d, dirt: 1 }); } });
  toBrush.style.transform = 'translate(760px,470px)';
}
function toRub(e) {
  if (!TO || TO.done) return; const p = pt(e); toBrush.style.transform = `translate(${p.x - 40}px,${p.y - 60}px) rotate(${Math.sin(p.x / 14) * 14}deg)`;
  const s = stage.getBoundingClientRect(), sc = s.width / 1024;
  TO.teeth.forEach((o) => {
    if (o.dirt <= 0) return; const r = o.t.getBoundingClientRect(), x0 = (r.left - s.left) / sc, y0 = (r.top - s.top) / sc, w = r.width / sc, h = r.height / sc;
    if (p.x < x0 || p.x > x0 + w || p.y < y0 || p.y > y0 + h) return;
    o.dirt -= 0.09; o.d.style.opacity = Math.max(0, o.dirt);
    if (Math.random() < 0.3) { const b = $('div', 'to-foam', tov); b.style.left = p.x + (Math.random() * 40 - 20) + 'px'; b.style.top = p.y + (Math.random() * 30 - 15) + 'px'; setTimeout(() => b.remove(), 700); }
    if (o.dirt <= 0) { o.t.classList.add('shine'); TO.clean++; tone(1000 + TO.clean * 50, 0.1, 'sine', 0.08); tov.querySelector('.to-msg').textContent = TO.clean + ' von 14 Zähnen sind sauber'; }
  });
  if (TO.clean === 14) { TO.done = true; tov.querySelector('.to-msg').textContent = 'Alle Zähne blitzen! ⭐⭐'; addStars(2, tov, tov.querySelector('.xv-stars')); const me = TO; setTimeout(() => { if (TO === me && XO === 'teeth') toStart(); }, 3500); }
}
let toDown = false;
tov.addEventListener('pointerdown', (e) => { toDown = true; toRub(e); }); tov.addEventListener('pointermove', (e) => { if (toDown) toRub(e); });
addEventListener('pointerup', () => { toDown = false; });
ACT.teeth = (x) => walkTo(x + 150, 700, () => xOpen('teeth', tov, x, toStart));

// ===== Waschmaschine: Farbwörter lesen =====
const WA_COL = [['rot', 'roten', '#f0443e'], ['blau', 'blauen', '#3f7bff'], ['gelb', 'gelben', '#ffd23a'], ['grün', 'grünen', '#3fbf6a'], ['rosa', 'rosa', '#ff8fc0'], ['lila', 'lila', '#a45be8']];
const wav = xView('wav', '<div class="wa-msg"></div><div class="wa-pile"></div><div class="wa-machine"><div class="wa-drum"><div class="wa-in"></div></div></div>'); let WA = null;
function waStart() {
  const cols = WA_COL.map((c) => [Math.random(), c]).sort((a, b) => a[0] - b[0]).slice(0, 3).map((x) => x[1]), target = cols[0], n = 3 + Math.floor(Math.random() * 2);
  const items = []; for (let i = 0; i < n; i++) items.push(target); for (let i = 0; i < 8 - n; i++) items.push(cols[1 + (i % 2)]);
  WA = { target, left: n }; wav.classList.remove('washing'); wav.querySelector('.wa-in').innerHTML = '';
  wav.querySelector('.wa-msg').innerHTML = `Wasche alle <b>${target[1]}</b> T-Shirts!`;
  const pile = wav.querySelector('.wa-pile'); pile.innerHTML = '';
  items.map((c) => [Math.random(), c]).sort((a, b) => a[0] - b[0]).forEach(([, c]) => {
    const s = $('div', 'wa-shirt', pile); s.style.setProperty('--c', c[2]);
    s.addEventListener('pointerdown', (e) => {
      e.stopPropagation(); if (!WA || s.classList.contains('gone')) return;
      if (c !== WA.target) { s.classList.remove('boing'); void s.offsetWidth; s.classList.add('boing'); tone(220, 0.2, 'triangle', 0.08); return; }
      s.classList.add('gone'); tone(784, 0.12, 'sine', 0.1); const m = $('div', 'wa-shirt mini', wav.querySelector('.wa-in')); m.style.setProperty('--c', c[2]);
      if (--WA.left > 0) return;
      const me = WA; wav.classList.add('washing'); wav.querySelector('.wa-msg').textContent = 'Die Maschine wäscht …'; tone(120, 2.2, 'sawtooth', 0.02);
      setTimeout(() => { if (WA !== me) return; wav.classList.remove('washing'); wav.querySelector('.wa-msg').textContent = 'Alles sauber! ⭐⭐'; addStars(2, wav, wav.querySelector('.xv-stars')); setTimeout(() => { if (WA === me && XO === 'wash') waStart(); }, 3000); }, 2500);
    });
  });
}
ACT.wash = (x) => walkTo(x - 160, 700, () => xOpen('wash', wav, x, waStart));

// ===== Kühlschrank: Essen auf Englisch =====
const FR_ALL = [['apple', '🍎'], ['banana', '🍌'], ['milk', '🥛'], ['cheese', '🧀'], ['egg', '🥚'], ['carrot', '🥕'], ['grapes', '🍇'], ['cake', '🍰'], ['bread', '🍞'], ['tomato', '🍅'], ['ice cream', '🍦'], ['juice', '🧃'], ['strawberry', '🍓'], ['lemon', '🍋'], ['fish', '🐟'], ['pizza', '🍕']];
const frv = xView('frv', '<div class="fr-msg"></div><div class="fr-word"></div><div class="lg-prog fr-prog"></div><div class="fr-fridge"></div>'); let FR = null;
function frNext() {
  FR.cur = FR.items[Math.floor(Math.random() * FR.items.length)]; const w = frv.querySelector('.fr-word'); w.textContent = FR.cur[0]; w.classList.remove('pop'); void w.offsetWidth; w.classList.add('pop'); say(FR.cur[0]);
  let pr = ''; for (let i = 0; i < 5; i++) pr += `<i class="${i < FR.n ? 'on' : ''}"></i>`; frv.querySelector('.fr-prog').innerHTML = pr;
}
function frStart() {
  FR = { n: 0, items: FR_ALL.map((c) => [Math.random(), c]).sort((a, b) => a[0] - b[0]).slice(0, 8).map((x) => x[1]) };
  frv.querySelector('.fr-msg').textContent = 'Find the food! Tippe das richtige Essen an.'; const f = frv.querySelector('.fr-fridge'); f.innerHTML = '';
  FR.items.forEach((it) => {
    const b = $('div', 'fr-food', f); b.textContent = it[1];
    b.addEventListener('pointerdown', (e) => {
      e.stopPropagation(); if (!FR || FR.lock) return;
      if (it !== FR.cur) { b.classList.remove('boing'); void b.offsetWidth; b.classList.add('boing'); tone(220, 0.2, 'triangle', 0.08); return; }
      FR.lock = true; b.classList.add('yes'); tone(784, 0.15, 'sine', 0.12); tone(1047, 0.25, 'sine', 0.12, 0.12); FR.n++; const me = FR;
      setTimeout(() => {
        if (FR !== me) return; b.classList.remove('yes'); me.lock = false;
        if (me.n < 5) return frNext();
        me.lock = true; frv.querySelector('.fr-msg').textContent = 'Well done! ⭐⭐⭐'; frv.querySelector('.fr-word').textContent = '🎉'; addStars(3, frv, frv.querySelector('.xv-stars')); setTimeout(() => { if (FR === me && XO === 'fridge') frStart(); }, 3000);
      }, 800);
    });
  });
  frNext();
}
frv.querySelector('.fr-word').addEventListener('pointerdown', (e) => { e.stopPropagation(); if (FR) say(FR.cur[0]); });
ACT.fridge = (x) => walkTo(x + 190, 700, () => xOpen('fridge', frv, x, frStart));
window.__x3 = { to: () => TO, wa: () => WA, fr: () => FR };
