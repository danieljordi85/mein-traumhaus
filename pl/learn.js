'use strict';
// ---------- Nahansicht Pult: Lesen, Rechnen, Englisch (1. Klasse) ----------
let LN = null;
const W_DE = [['pies', '🐶'], ['kot', '🐱'], ['mysz', '🐭'], ['dom', '🏠'], ['drzewo', '🌳'], ['słońce', '☀️'], ['księżyc', '🌙'], ['piłka', '⚽'], ['auto', '🚗'], ['książka', '📖'], ['jabłko', '🍎'], ['banan', '🍌'], ['ryba', '🐟'], ['kwiat', '🌸'], ['łóżko', '🛏️'], ['krzesło', '🪑'], ['spodnie', '👖'], ['but', '👟'], ['ciasto', '🍰'], ['mleko', '🥛'], ['jajko', '🥚'], ['gwiazda', '⭐'], ['serce', '💗'], ['ptak', '🐦'], ['koń', '🐴'], ['zając', '🐰'], ['kaczka', '🦆'], ['deszcz', '🌧️'], ['chmura', '☁️'], ['chleb', '🍞'], ['ser', '🧀'], ['pociąg', '🚂'], ['łódka', '⛵'], ['zegar', '⏰'], ['kapelusz', '🎩'], ['krowa', '🐮'], ['lody', '🍦'], ['miś', '🐻'], ['pszczoła', '🐝'], ['nożyczki', '✂️']];
const W_EN = [['dog', '🐶'], ['cat', '🐱'], ['sun', '☀️'], ['moon', '🌙'], ['star', '⭐'], ['ball', '⚽'], ['car', '🚗'], ['book', '📖'], ['apple', '🍎'], ['banana', '🍌'], ['fish', '🐟'], ['flower', '🌸'], ['house', '🏠'], ['tree', '🌳'], ['milk', '🥛'], ['egg', '🥚'], ['cake', '🍰'], ['bird', '🐦'], ['horse', '🐴'], ['duck', '🦆'], ['heart', '💗'], ['bed', '🛏️'], ['hat', '🎩'], ['cow', '🐮'], ['bear', '🐻'], ['bee', '🐝'], ['bus', '🚌'], ['pig', '🐷'], ['frog', '🐸'], ['shoe', '👟']];
const ROUNDS = 5, rnd = (n) => Math.floor(Math.random() * n), shuf = (a) => a.map((v) => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
function pick3(list, i) { const o = [list[i]]; while (o.length < 3) { const c = list[rnd(list.length)]; if (!o.includes(c)) o.push(c); } return shuf(o); }
// ---------- Zahlen-Feld: bei Rechenaufgaben tippt das Kind die Zahl selber ein (keine drei Antworten zum Antippen) ----------
// numPad(host, right, onOk(box), onNo(box)): Anzeige links, Tasten 0 bis 9, Löschen und ein grüner Haken zum Abschicken.
function numPad(host, right, onOk, onNo) {
  host.innerHTML = ''; const np = $('div', 'np', host), box = $('div', 'np-box empty', np), keys = $('div', 'np-keys', np); let v = '', lock = false; box.textContent = '?';
  const show = () => { box.textContent = v === '' ? '?' : v; box.classList.toggle('empty', v === ''); };
  const type = (n) => { if (lock) return; if (v.length >= 2) { box.classList.remove('no'); void box.offsetWidth; box.classList.add('no'); return; } v = v === '0' ? String(n) : v + n; show(); };   // mehr als zwei Ziffern gibt es nicht: das Feld wackelt
  const submit = () => {
    if (lock) return;
    if (v === '') { box.classList.remove('no'); void box.offsetWidth; box.classList.add('no'); return; }
    if (+v === right) { lock = true; box.classList.remove('no'); box.classList.add('yes'); onOk(box); return; }
    lock = true; box.classList.remove('no'); void box.offsetWidth; box.classList.add('no'); if (onNo) onNo(box);
    setTimeout(() => { lock = false; v = ''; show(); box.classList.remove('no'); }, 750);
  };
  const key = (label, cls, fn) => { const b = $('div', 'np-k' + cls, keys); b.textContent = label; b.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (lock) return; b.classList.remove('tap'); void b.offsetWidth; b.classList.add('tap'); fn(); }); };
  [1, 2, 3, 4, 5].forEach((n) => key(n, '', () => type(n))); key('⌫', ' del', () => { v = v.slice(0, -1); show(); });
  [6, 7, 8, 9, 0].forEach((n) => key(n, '', () => type(n))); key('✓', ' ok', submit);
  const pad = { el: np, box, right, set: (n) => { if (!lock) { v = String(n); show(); } }, submit, value: () => v };
  window.__np = pad; return pad;
}
// Falsche Antwort (Daniel 20.12.2026: "wenn etwas falsch ist, soll man das sehen und nochmal probieren müssen"): die Karte wackelt,
// wird rot mit ✗, dazu ein tiefer, sanfter Ton. Die Aufgabe bleibt stehen, bis sie richtig gelöst ist.
function nope(el) { if (el) { el.classList.remove('nope'); void el.offsetWidth; el.classList.add('nope'); } tone(330, 0.14, 'triangle', 0.07); tone(247, 0.24, 'triangle', 0.07, 0.14); }
const GAMES = {
  read: { ic: '📖', name: 'Czytanie', hint: 'Posłuchaj słowa. Który obrazek pasuje?', make: () => { const i = rnd(W_DE.length), o = pick3(W_DE, i); return { q: W_DE[i][0], qc: 'word', opts: o.map((w) => w[1]), oc: 'pic', ok: o.indexOf(W_DE[i]), mean: o.map((w) => w[0]) }; } },
  math: { ic: '🔢', name: 'Liczenie', hint: 'Policz. Wpisz liczbę i dotknij zielonego przycisku.', make: () => {
    let a, b, r, op; if (Math.random() < 0.55) { a = 2 + rnd(17); b = 1 + rnd(20 - a); r = a + b; op = '+'; } else { a = 5 + rnd(16); b = 1 + rnd(a - 1); r = a - b; op = '−'; }   // Zahlenraum bis 20
    const s = new Set([r]); while (s.size < 3) { const c = r + rnd(7) - 3; if (c >= 0 && c <= 20) s.add(c); }
    const o = shuf([...s]); return { q: `${a} ${op} ${b} = ?`, qc: 'calc', dots: op === '+' ? [a, b] : null, opts: o.map(String), oc: 'num', ok: o.indexOf(r), num: r };
  } },
  eng: { ic: '🇬🇧', name: 'Angielski', hint: 'What is this?', make: () => { const i = rnd(W_EN.length), o = pick3(W_EN, i); return { q: W_EN[i][1], qc: 'bigpic', opts: o.map((w) => w[0]), oc: 'word', ok: o.indexOf(W_EN[i]), say: W_EN[i][0], mean: o.map((w) => w[1]) }; } },
};
// Auswählen und bestätigen (Daniel 10.12.2026): ein Tipp wählt nur aus (englische Wörter werden dabei gesprochen), erst der grüne Knopf prüft.
// Falsch (Daniel 20.12.2026): die Karte wird rot mit ✗, wackelt, zeigt, was sie bedeutet (wenn bekannt), und lässt sich nicht mehr wählen. Die Aufgabe bleibt: nochmal probieren.
// o = { opts, ok, cls, oc, mean (Liste oder null), speak (englisch: beim Antippen sprechen), busy(), right(karte), wrong(karte) }
function pickOk(host, o) {
  let sel = -1, lock = false; const cards = [], okB = document.createElement('div'); okB.className = 'pk-ok'; okB.textContent = '✓';
  o.opts.forEach((v, i) => { const b = $('div', o.cls + ' ' + o.oc + ' pk', host); b.innerHTML = '<span>' + v + '</span>'; cards.push(b);
    b.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (lock || o.busy() || b.dataset.no) return; sel = i; cards.forEach((c) => c.classList.toggle('pksel', c === b)); okB.classList.add('on'); if (o.speak || (typeof plHas === 'function' && plHas(String(v)))) say(String(v)); else tone(880, 0.08, 'sine', 0.07); }); });
  host.appendChild(okB);
  okB.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (lock || o.busy() || sel < 0) return; lock = true; okB.classList.remove('on'); const b = cards[sel];
    if (o.mean && o.mean[sel]) b.innerHTML = '<span>' + o.opts[sel] + '</span><small>' + o.mean[sel] + '</small>';
    if (sel === o.ok) return o.right(b);
    b.classList.add('pkwas'); nope(b); b.dataset.no = '1'; b.classList.remove('pksel'); sel = -1; lock = false; o.wrong(b); });
  return { cards, okB, pick: (i) => cards[i].dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })), sel: () => sel };
}
const ln = $('div', '', stage); ln.id = 'ln';
ln.innerHTML = '<div class="ln-top"><img class="ln-girl" src="img/u_desk.webp"><div class="ln-card"><div class="ln-q"></div><div class="ln-dots"></div></div><div class="ln-prog"></div></div><div class="ln-work"><div class="ln-hint"></div><div class="ln-opts"></div></div><div class="ln-bar"></div><div class="cstars ln-stars"></div>';
const lnQ = (s) => ln.querySelector(s), lnBar = lnQ('.ln-bar'), lnOpts = lnQ('.ln-opts');
ln.addEventListener('pointerdown', (e) => e.stopPropagation());
function lnBtn(ic, label, fn) { const b = $('div', 'cbtn', lnBar); b.innerHTML = `<span>${ic}</span><small>${label}</small>`; b.addEventListener('pointerdown', (e) => { e.stopPropagation(); lnBar.querySelectorAll('.cbtn').forEach((x) => x.classList.remove('sel')); b.classList.add('sel'); fn(); }); return b; }
lnBtn('✕', 'Wróć', closeLearn);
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
  lnOpts.innerHTML = ''; LN.pad = null;
  if (t.num !== undefined) { LN.pad = numPad(lnOpts, t.num, (b) => { lnQ('.ln-hint').textContent = 'Brawo!'; answer(t.ok, b); }, () => { tone(220, 0.2, 'triangle', 0.08); lnQ('.ln-hint').textContent = 'Prawie! Policz jeszcze raz.'; }); return; }
  pickOk(lnOpts, { opts: t.opts, ok: t.ok, cls: 'ln-opt', oc: t.oc, mean: t.mean, speak: !!t.say, busy: () => !LN || LN.lock || LN.t !== t, right: (b) => answer(t.ok, b),
    wrong: () => { lnQ('.ln-hint').textContent = 'Prawie! Spróbuj jeszcze raz.'; } });   /* falsch: gleiche Aufgabe, nochmal probieren */
}
function answer(i, b) {
  if (!LN || LN.lock) return; const t = LN.t;
  if (i !== t.ok) { b.classList.add('no'); nope(b); lnQ('.ln-hint').textContent = 'Prawie! Spróbuj jeszcze raz.'; return; }
  LN.lock = true; b.classList.add('yes'); tone(784, 0.15, 'sine', 0.12); tone(1047, 0.25, 'sine', 0.12, 0.12); if (t.say) say(t.say);
  LN.n++; let pr = ''; for (let k = 0; k < ROUNDS; k++) pr += `<i class="${k < LN.n ? 'on' : ''}"></i>`; lnQ('.ln-prog').innerHTML = pr;
  const c = LN;
  if (LN.n < ROUNDS) { setTimeout(() => { if (LN === c) nextTask(); }, 900); return; }
  setTimeout(() => {
    if (LN !== c) return; lnQ('.ln-hint').textContent = LN.game === 'eng' ? 'All done.' : 'Wszystkie zadania rozwiązane.'; doneCalm(ln);   // Lernen: kein Stern, kein Jubel
    setTimeout(() => { if (LN === c) { c.n = 0; nextTask(); } }, 2400);
  }, 700);
}
function openLearn(el, x) {
  LN = { el, x }; ZT = 2.3; world.style.transformOrigin = `${x}px ${WALL - 130 - G.f * PH}px`; lnStars();
  setTimeout(() => { if (!LN) return; ln.classList.add('on'); lnBar.querySelectorAll('.cbtn').forEach((b) => b.classList.remove('sel')); lnFirst.classList.add('sel'); startGame('read'); }, 550);
}
function closeLearn() { if (!LN) return; LN = null; ln.classList.remove('on'); ZT = 1; try { speechSynthesis.cancel(); } catch (_) {} }
window.__ln = { get: () => LN, start: startGame, answerOk: () => { if (LN.pad) { LN.pad.set(LN.t.num); LN.pad.submit(); } else answer(LN.t.ok, lnOpts.children[LN.t.ok]); }, answerBad: () => { if (LN.pad) { LN.pad.set(LN.t.num + 1); LN.pad.submit(); } else { const i = (LN.t.ok + 1) % 3; answer(i, lnOpts.children[i]); } } };
