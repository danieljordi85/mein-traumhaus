'use strict';
// ---------- Nahansicht Pult: Lesen, Rechnen, Englisch (1. Klasse) ----------
let LN = null;
const W_DE = [['Hund', '🐶'], ['Katze', '🐱'], ['Maus', '🐭'], ['Haus', '🏠'], ['Baum', '🌳'], ['Sonne', '☀️'], ['Mond', '🌙'], ['Ball', '⚽'], ['Auto', '🚗'], ['Buch', '📖'], ['Apfel', '🍎'], ['Banane', '🍌'], ['Fisch', '🐟'], ['Blume', '🌸'], ['Bett', '🛏️'], ['Stuhl', '🪑'], ['Hose', '👖'], ['Schuh', '👟'], ['Kuchen', '🍰'], ['Milch', '🥛'], ['Ei', '🥚'], ['Stern', '⭐'], ['Herz', '💗'], ['Vogel', '🐦'], ['Pferd', '🐴'], ['Hase', '🐰'], ['Ente', '🦆'], ['Regen', '🌧️'], ['Wolke', '☁️'], ['Brot', '🍞'], ['Käse', '🧀'], ['Zug', '🚂'], ['Boot', '⛵'], ['Uhr', '⏰'], ['Hut', '🎩'], ['Kuh', '🐮'], ['Eis', '🍦'], ['Bär', '🐻'], ['Biene', '🐝'], ['Schere', '✂️']];
const W_EN = [['dog', '🐶'], ['cat', '🐱'], ['sun', '☀️'], ['moon', '🌙'], ['star', '⭐'], ['ball', '⚽'], ['car', '🚗'], ['book', '📖'], ['apple', '🍎'], ['banana', '🍌'], ['fish', '🐟'], ['flower', '🌸'], ['house', '🏠'], ['tree', '🌳'], ['milk', '🥛'], ['egg', '🥚'], ['cake', '🍰'], ['bird', '🐦'], ['horse', '🐴'], ['duck', '🦆'], ['heart', '💗'], ['bed', '🛏️'], ['hat', '🎩'], ['cow', '🐮'], ['bear', '🐻'], ['bee', '🐝'], ['bus', '🚌'], ['pig', '🐷'], ['frog', '🐸'], ['shoe', '👟']];
const ROUNDS = 5, rnd = (n) => Math.floor(Math.random() * n), shuf = (a) => a.map((v) => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
function pick3(list, i) { const o = [list[i]]; while (o.length < 3) { const c = list[rnd(list.length)]; if (!o.includes(c)) o.push(c); } return shuf(o); }
const GAMES = {
  read: { ic: '📖', name: 'Lesen', hint: 'Lies das Wort. Welches Bild passt?', make: () => { const i = rnd(W_DE.length), o = pick3(W_DE, i); return { q: W_DE[i][0], qc: 'word', opts: o.map((w) => w[1]), oc: 'pic', ok: o.indexOf(W_DE[i]) }; } },
  math: { ic: '🔢', name: 'Rechnen', hint: 'Rechne. Welche Zahl stimmt?', make: () => {
    let a, b, r, op; if (Math.random() < 0.55) { a = 2 + rnd(17); b = 1 + rnd(20 - a); r = a + b; op = '+'; } else { a = 5 + rnd(16); b = 1 + rnd(a - 1); r = a - b; op = '−'; }   // Zahlenraum bis 20
    const s = new Set([r]); while (s.size < 3) { const c = r + rnd(7) - 3; if (c >= 0 && c <= 20) s.add(c); }
    const o = shuf([...s]); return { q: `${a} ${op} ${b} = ?`, qc: 'calc', dots: op === '+' ? [a, b] : null, opts: o.map(String), oc: 'num', ok: o.indexOf(r) };
  } },
  eng: { ic: '🇬🇧', name: 'Englisch', hint: 'Wie heisst das auf Englisch?', make: () => { const i = rnd(W_EN.length), o = pick3(W_EN, i); return { q: W_EN[i][1], qc: 'bigpic', opts: o.map((w) => w[0]), oc: 'word', ok: o.indexOf(W_EN[i]), say: W_EN[i][0] }; } },
};
const ln = $('div', '', stage); ln.id = 'ln';
ln.innerHTML = '<div class="ln-top"><img class="ln-girl" src="img/u_desk.webp"><div class="ln-card"><div class="ln-q"></div><div class="ln-dots"></div></div><div class="ln-prog"></div></div><div class="ln-work"><div class="ln-hint"></div><div class="ln-opts"></div></div><div class="ln-bar"></div><div class="cstars ln-stars"></div>';
const lnQ = (s) => ln.querySelector(s), lnBar = lnQ('.ln-bar'), lnOpts = lnQ('.ln-opts');
ln.addEventListener('pointerdown', (e) => e.stopPropagation());
function lnBtn(ic, label, fn) { const b = $('div', 'cbtn', lnBar); b.innerHTML = `<span>${ic}</span><small>${label}</small>`; b.addEventListener('pointerdown', (e) => { e.stopPropagation(); lnBar.querySelectorAll('.cbtn').forEach((x) => x.classList.remove('sel')); b.classList.add('sel'); fn(); }); return b; }
lnBtn('✕', 'Zurück', closeLearn);
const lnFirst = lnBtn(GAMES.read.ic, GAMES.read.name, () => startGame('read'));
lnBtn(GAMES.math.ic, GAMES.math.name, () => startGame('math'));
lnBtn(GAMES.eng.ic, GAMES.eng.name, () => startGame('eng'));
function lnStars() { lnQ('.ln-stars').textContent = '⭐ ' + starCount; }
function say(t) { if (typeof voPlay === 'function' && voPlay(t)) return; try { const u = new SpeechSynthesisUtterance(t); u.lang = 'en-GB'; u.rate = 0.85; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (_) {} }
function startGame(k) { if (!LN) return; LN.game = k; LN.n = 0; LN.lock = false; nextTask(); }
function nextTask() {
  const g = GAMES[LN.game], t = LN.t = g.make(); LN.lock = false;
  lnQ('.ln-hint').textContent = g.hint; const q = lnQ('.ln-q'); q.className = 'ln-q ' + t.qc; q.textContent = t.q;
  lnQ('.ln-dots').innerHTML = t.dots ? t.dots.map((n, i) => `<span class="d${i}">${'●'.repeat(n)}</span>`).join(' ') : '';
  let pr = ''; for (let i = 0; i < ROUNDS; i++) pr += `<i class="${i < LN.n ? 'on' : ''}"></i>`; lnQ('.ln-prog').innerHTML = pr;
  lnOpts.innerHTML = '';
  t.opts.forEach((o, i) => { const b = $('div', 'ln-opt ' + t.oc, lnOpts); b.textContent = o; b.addEventListener('pointerdown', (e) => { e.stopPropagation(); answer(i, b); }); });
}
function answer(i, b) {
  if (!LN || LN.lock) return; const t = LN.t;
  if (i !== t.ok) { b.classList.add('no'); b.classList.remove('boing'); void b.offsetWidth; b.classList.add('boing'); tone(220, 0.2, 'triangle', 0.08); lnQ('.ln-hint').textContent = 'Fast! Probier es nochmal.'; return; }
  LN.lock = true; b.classList.add('yes'); tone(784, 0.15, 'sine', 0.12); tone(1047, 0.25, 'sine', 0.12, 0.12); if (t.say) say(t.say);
  LN.n++; let pr = ''; for (let k = 0; k < ROUNDS; k++) pr += `<i class="${k < LN.n ? 'on' : ''}"></i>`; lnQ('.ln-prog').innerHTML = pr;
  const c = LN;
  if (LN.n < ROUNDS) { setTimeout(() => { if (LN === c) nextTask(); }, 900); return; }
  setTimeout(() => {
    if (LN !== c) return; starCount += 3; try { localStorage.setItem('th_probe_stars', starCount); } catch (_) {} lnStars();
    lnQ('.ln-hint').textContent = 'Super gemacht! ⭐⭐⭐'; [523, 659, 784, 1047].forEach((q, k) => tone(q, 0.4, 'triangle', 0.14, k * 0.13));
    for (let k = 0; k < 9; k++) setTimeout(() => { const e = $('div', 'cfx big', ln); e.textContent = '⭐'; e.style.left = 80 + Math.random() * 860 + 'px'; setTimeout(() => e.remove(), 1300); }, k * 90);
    setTimeout(() => { if (LN === c) { c.n = 0; nextTask(); } }, 2400);
  }, 700);
}
function openLearn(el, x) {
  LN = { el, x }; ZT = 2.3; world.style.transformOrigin = `${x}px ${WALL - 130 - G.f * PH}px`; lnStars();
  setTimeout(() => { if (!LN) return; ln.classList.add('on'); lnBar.querySelectorAll('.cbtn').forEach((b) => b.classList.remove('sel')); lnFirst.classList.add('sel'); startGame('read'); }, 550);
}
function closeLearn() { if (!LN) return; LN = null; ln.classList.remove('on'); ZT = 1; try { speechSynthesis.cancel(); } catch (_) {} }
window.__ln = { get: () => LN, start: startGame, answerOk: () => answer(LN.t.ok, lnOpts.children[LN.t.ok]), answerBad: () => { const i = (LN.t.ok + 1) % 3; answer(i, lnOpts.children[i]); } };
