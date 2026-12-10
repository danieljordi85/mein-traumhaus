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
  const rest = FR.items.filter((it) => it !== FR.cur);   // nie zweimal hintereinander das gleiche Wort
  FR.cur = rest[Math.floor(Math.random() * rest.length)]; FR.sel = null; FR.lock = false; const w = frv.querySelector('.fr-word'); w.textContent = FR.cur[0]; w.classList.remove('pop'); void w.offsetWidth; w.classList.add('pop');
  const me = FR, cur = FR.cur, mEl = frv.querySelector('.fr-msg'), set = mEl.textContent !== FR_MSG, sayIt = () => { if (FR === me && me.cur === cur && XO === 'fridge') say(cur[0]); };
  if (set && voWill(FR_MSG) && typeof voAfter === 'function') voAfter(sayIt, 800); else setTimeout(sayIt, 0);   /* wird der Hinweis gesprochen, kommt das Wort danach */
  frv.querySelectorAll('.fr-food').forEach((c) => { c.classList.remove('sel', 'was', 'yes'); const sm = c.querySelector('small'); if (sm) sm.remove(); });
  frv.querySelector('.fr-ok').classList.remove('on'); if (set) mEl.textContent = FR_MSG;
  let pr = ''; for (let i = 0; i < 5; i++) pr += `<i class="${i < FR.n ? 'on' : ''}"></i>`; frv.querySelector('.fr-prog').innerHTML = pr;
}
const FR_MSG = 'Find the food! Tippe das richtige Essen an.';
function voWill(T) { return typeof VO !== 'undefined' && !!VO[T] && typeof voSeen !== 'undefined' && !(voSeen[T] && Date.now() - voSeen[T] < 90000); }   // spricht die Stimme diesen Satz jetzt (nicht in den letzten 90 s)?
function frStart() {
  FR = { n: 0, cur: null, sel: null, items: FR_ALL.map((c) => [Math.random(), c]).sort((a, b) => a[0] - b[0]).slice(0, 8).map((x) => x[1]) };
  const f = frv.querySelector('.fr-fridge'); f.innerHTML = ''; frv.querySelector('.fr-msg').textContent = '';
  FR.items.forEach((it) => {
    const b = $('div', 'fr-food', f); b.innerHTML = '<span>' + it[1] + '</span>'; b.it = it;
    b.addEventListener('pointerdown', (e) => {   // antippen = auswählen, erst der grüne Haken prüft (Raten durch Herumtippen bringt nichts)
      e.stopPropagation(); if (!FR || FR.lock) return; FR.sel = b;
      frv.querySelectorAll('.fr-food').forEach((c) => c.classList.toggle('sel', c === b)); frv.querySelector('.fr-ok').classList.add('on'); tone(660, 0.08, 'sine', 0.05);
    });
  });
  frNext();
}
function frCheck() {
  if (!FR || FR.lock || !FR.sel) return; FR.lock = true; const b = FR.sel, me = FR; frv.querySelector('.fr-ok').classList.remove('on'); b.classList.remove('sel');
  if (b.it !== FR.cur) {   // falsch: sie sieht und hört, wie ihr Essen auf Englisch heisst, danach kommt ein anderes Wort
    b.classList.add('was'); const sm = document.createElement('small'); sm.textContent = b.it[0]; b.appendChild(sm); tone(440, 0.14, 'sine', 0.05);
    const T = 'Schau, wie dein Essen heisst.', name = () => { if (FR !== me || XO !== 'fridge') return; say(b.it[0]); setTimeout(() => { if (FR === me && XO === 'fridge') frNext(); }, 2250); };
    if (voWill(T) && typeof voAfter === 'function') voAfter(name, 800); else setTimeout(name, 350);   /* wird der Satz gesprochen, kommt das Wort erst danach (sonst schneidet der Satz das Wort ab) */
    frv.querySelector('.fr-msg').textContent = T; return;
  }
  b.classList.add('yes'); const sm = document.createElement('small'); sm.textContent = b.it[0]; b.appendChild(sm); tone(784, 0.15, 'sine', 0.12); tone(1047, 0.25, 'sine', 0.12, 0.12); setTimeout(() => { if (FR === me && XO === 'fridge') say(b.it[0]); }, 400); FR.n++;
  let pr = ''; for (let i = 0; i < 5; i++) pr += `<i class="${i < FR.n ? 'on' : ''}"></i>`; frv.querySelector('.fr-prog').innerHTML = pr;
  setTimeout(() => {
    if (FR !== me || XO !== 'fridge') return;
    if (me.n < 5) return frNext();
    frv.querySelector('.fr-msg').textContent = 'Alle fünf Wörter gefunden.'; frv.querySelector('.fr-word').textContent = '✓'; doneCalm(frv); setTimeout(() => { if (FR === me && XO === 'fridge') frStart(); }, 3000);
  }, 1500);
}
{ const k = document.createElement('div'); k.className = 'fr-ok'; k.textContent = '✓'; frv.appendChild(k); k.addEventListener('pointerdown', (e) => { e.stopPropagation(); frCheck(); }); }
frv.querySelector('.fr-word').addEventListener('pointerdown', (e) => { e.stopPropagation(); if (FR && FR.cur && !FR.lock) say(FR.cur[0]); });
ACT.fridge = (x) => walkTo(x + 190, 700, () => xOpen('fridge', frv, x, frStart));
window.__x3 = { to: () => TO, wa: () => WA, fr: () => FR };
