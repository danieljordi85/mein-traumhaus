'use strict';
// ---------- Stadt, Teil 1: Haustüre, Stadtkarte, Schule (Pausenplatz + Schulzimmer), drei Freunde ----------
// Stockwerk 4 = Schulzimmer, 5 = Pausenplatz (in game.js angelegt). Der Hund bleibt zu Hause und wartet in seiner Hütte.
let TN = {}; try { TN = JSON.parse(localStorage.getItem('thpa_town') || '{}') || {}; } catch (_) {}
if (!Array.isArray(TN.n)) TN.n = [null, null, null];
const tnSave = () => { try { localStorage.setItem('thpa_town', JSON.stringify(TN)); } catch (_) {} };
const tnHot = (f, l, t, w, h, act, x) => { const d = $('div', 'tnhot', floors[f]); d.style.cssText = `left:${l}px;top:${t}px;width:${w}px;height:${h}px`; d.dataset.act = act; d.dataset.x = x; return d; };
const tnBell = () => [0, 0.22, 0.44, 0.66].forEach((w) => { tone(1568, 0.25, 'triangle', 0.1, w); tone(2093, 0.2, 'sine', 0.06, w + 0.05); });
if (WINTER) document.querySelectorAll('.panel img').forEach((im) => { if (im.getAttribute('src') === 'img/g_yard.jpg') im.src = 'img/g_yard_w.jpg'; });

// Ortswechsel mit Überblendung, ohne den Hund mitzunehmen
function tnDog() {
  if (G.f === 12) { /* Park: der Hund läuft frei mit (extra31.js) */ D.goal = null; dog.style.opacity = 1; dhDog.style.opacity = 0; if (D.f !== 12 || dog.parentNode !== floors[12]) { D.f = 12; floors[12].appendChild(dog); D.x = G.x - 120; D.y = Math.min(750, G.y + 10); } }
  else if (G.f === 11) { /* Strasse: der Hund kommt an der Leine mit (extra28.js) */ D.goal = null; dog.style.opacity = 1; dhDog.style.opacity = 0; if (D.f !== 11) { D.f = 11; floors[11].appendChild(dog); D.x = G.x - 90; D.y = G.y + 6; } }
  else if (G.f >= 13) { /* neue Orte (extra32.js): der Hund wartet draussen vor der Türe; wer ihn hinein nimmt, setzt ihn selber */ if (typeof window.plDog === 'function') window.plDog(); }
  else if (G.f === 10) { /* Disco: der Hund tanzt mit */ }
  else if (G.f >= 8) { /* Dachboden und Geheimgang: der Hund wartet unten bei der Leiter (extra23.js) */ if (typeof secDog === 'function') secDog(); }
  else if (G.f >= 4) { if (D.f !== 0 || dog.parentNode !== floors[0]) { floors[0].appendChild(dog); D.f = 0; D.x = 5900; D.y = 660; } D.goal = { x: 5990, y: 652, hide: true }; }
  else { D.goal = null; dog.style.opacity = 1; dhDog.style.opacity = 0; }
  stage.classList.toggle('intown', G.f >= 4);
}
function tnGo(f, x, then) {
  if (G.busy) return; G.busy = true; fade.classList.add('on'); tone(520, 0.3, 'sine', 0.06); tone(780, 0.4, 'sine', 0.06, 0.15);
  setTimeout(() => {
    const home = (G.f < 4 || G.f >= 8) && G.f < 11; G.sit = null; if (typeof tnSeatUp === 'function') tnSeatUp(); G.f = f; G.x = G.tx = x; G.y = G.ty = 700; floors[f].appendChild(girl);
    if (f < 4 && !home) { D.x = x - 130; D.y = 712; if (D.f !== f) { D.f = f; floors[f].appendChild(dog); } }
    camY = camYT = f * PH; camX = Math.max(0, Math.min(maxX(f) - 1024, x - 512)); setFloorLabel(); save(); tnDog(); fade.classList.remove('on'); G.busy = false; if (then) then();
  }, 450);
}
if (G.f >= 4) tnDog();

// ===== Haustüre: grosse Eingangstüre in der Eingangshalle, gleich rechts neben dem Lift (im Winter zeigt das Milchglas Schnee) =====
const TDX = 3306;
{ const d = sp(0, 'fdoor', TDX, WALL + 56, 420, { act: 'town', z: 3 }); if (WINTER) d.im.src = 'img/fdoor_w.webp'; }
ACT.town = (x) => walkTo(x, 672, () => {
  if (typeof NIGHT !== 'undefined' && NIGHT) { lgToast('Jest noc. Miasto śpi. Idź do łóżka, a zrobi się rano.', 3800); tone(330, 0.3, 'sine', 0.07); return; }
  if (OUT === '0') { lgToast('W piżamie do miasta? Najpierw się przebierz!', 4200); fx('👗', G.x, G.y - 260, G.f, 2); tone(392, 0.2, 'sine', 0.07); tone(330, 0.3, 'sine', 0.07, 0.2); return; }
  if (typeof stEnter === 'function') stEnter(); else tnMap(x);   // die Haustüre führt auf die Strasse; der Stadtplan hängt dort an einer Tafel
});

// ===== Stadtkarte =====
const tmv = xView('tmv', '<img class="tm-bg" src="img/map' + (WINTER ? '_w' : '') + '.jpg"><div class="sh-title tm-title"></div>');
const TM = [['home', '🏠', 'Dom', 47, 423, 353, 180, 1], ['school', '🏫', 'Szkoła', 120, 143, 333, 180, 1], ['hair', '💇', 'Fryzjer', 727, 157, 253, 200, 1], ['shop', '🛒', 'Sklep', 747, 470, 233, 160, 1]];
const tmTitle = (t) => { tmv.querySelector('.tm-title').textContent = t; };
const tnWhere = () => (G.f === 11 && window.stWhere ? window.stWhere() : G.f === 6 ? 'shop' : G.f === 7 ? 'hair' : G.f === 4 || G.f === 5 ? 'school' : 'home');
// Reiseziele: weitere Orte hängen sich hier ein (extra21.js Laden, extra22.js Coiffeur)
const TNPL = { home: () => tnGo(0, TDX), school: () => tnGo(5, 420, () => lgToast('Jesteś przy szkole. Twoje koleżanki i koledzy już czekają!', 3000)) };
TM.forEach(([k, ic, name, l, t, w, h, open]) => {
  const d = $('div', 'tm-pl' + (open ? '' : ' soon'), tmv); d.style.cssText = `left:${l}px;top:${t}px;width:${w}px;height:${h}px`; d.dataset.k = k;
  d.innerHTML = `<div class="tm-lb"><span>${ic}</span> ${name}${open ? '' : ' <small>wkrótce</small>'}</div><div class="tm-pin">📍</div>`;
  d.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    if (!open) { tmTitle((k === 'hair' ? 'Salon fryzjerski' : 'Sklep') + ' jest jeszcze w budowie. Niedługo będzie można tam pójść!'); tone(220, 0.15, 'square', 0.05); d.classList.remove('no'); void d.offsetWidth; d.classList.add('no'); return; }
    if (!TNPL[k]) { tmTitle('Tu jeszcze trwa budowa. Niedługo będzie można tam pójść!'); tone(220, 0.15, 'square', 0.05); d.classList.remove('no'); void d.offsetWidth; d.classList.add('no'); return; }
    const here = tnWhere(); closeX(); if (k === here) return;
    tone(880, 0.12, 'sine', 0.09); tone(1320, 0.2, 'sine', 0.08, 0.1);
    setTimeout(() => { (TNPL[k] || TNPL.home)(); }, 250);
  });
});
function tnMap(x) { xOpen('town', tmv, x, () => { const here = tnWhere(); tmv.querySelectorAll('.tm-pl').forEach((d) => d.classList.toggle('here', d.dataset.k === here)); tmTitle('Dokąd chcesz iść? Dotknij miejsca na mapie.'); }); }

// ===== Freunde =====
const TFR = [
  { img: 'fr1', girl: 1, yx: 560, cx: 1770, names: ['Zosia', 'Hania', 'Lena', 'Maja', 'Zuzia', 'Pola', 'Iga', 'Ala'] },
  { img: 'fr2', girl: 1, yx: 735, cx: 1990, names: ['Julka', 'Nela', 'Tosia', 'Kasia', 'Basia', 'Marysia', 'Emilka', 'Ania'] },
  { img: 'fr3', girl: 0, yx: 900, cx: 2200, names: ['Kuba', 'Staś', 'Antek', 'Franek', 'Adaś', 'Tymek', 'Jaś', 'Leon'] },
];
const frName = (i) => TN.n[i] || (TFR[i].girl ? 'Twoja koleżanka' : 'Twój kolega');
const frLabel = () => TFR.forEach((f, i) => { f.lb.textContent = TN.n[i] || '💬'; f.lb.classList.toggle('named', !!TN.n[i]); });
// Pausenplatz
tnHot(5, 150, 300, 175, 300, 'schoolin', 240);
const tnSign = $('div', 'tnsign', floors[5]); tnSign.style.cssText = `left:1004px;top:${WALL - 128}px`; tnSign.innerHTML = '<b>🗺️ Miasto</b><i></i>'; tnSign.dataset.act = 'town2'; tnSign.dataset.x = 960;
ACT.town2 = (x) => walkTo(x, 690, () => tnMap(x));
const tnHop = $('div', 'tnhop', floors[5]); tnHop.style.cssText = 'left:420px;top:690px'; tnHop.innerHTML = [1, 2, 3, 4, 5, 6].map((n) => `<i>${n}</i>`).join(''); tnHop.dataset.act = 'hop'; tnHop.dataset.x = 560;
TFR.forEach((f, i) => {
  f.el = sp(5, WINTER ? f.img + '_w' : f.img, f.yx, WALL + 44 + (i % 2) * 22, 318, { act: 'friend', cls: 'npc' }); f.el.dataset.fr = i; f.l0 = f.el.style.left;
  f.lb = $('div', 'fr-lb', f.el);
  // Schulzimmer: hinter dem Pult sitzend (nur Oberkörper sichtbar), in Zimmerkleidern
  const m = MAN[f.img], hh = 286, ww = hh * m.w / m.h, w = $('div', 'fr-sit', floors[4]); w.style.cssText = `left:${f.cx - ww / 2}px;top:372px;width:${ww}px;height:152px;z-index:660`;
  const im = $('img', '', w); im.src = 'img/' + f.img + '.webp'; im.style.cssText = `width:${ww}px;height:${hh}px;display:block`; w.dataset.act = 'friendc'; w.dataset.x = f.cx; w.dataset.fr = i;
  sp(4, 'sdesk', f.cx, WALL + 72, 168, { z: 668 });
});
frLabel();
const frSay = (i, room, text) => npcSay({ f: room, x: room === 5 ? TFR[i].yx : TFR[i].cx, h: room === 5 ? 318 : 250 }, text, frName(i));
ACT.friendc = (x, el) => { const i = +el.dataset.fr; frSay(i, 4, ['Ciii! Teraz jest lekcja. Pobawimy się na przerwie!', 'Idź do tablicy. Trzymam za ciebie kciuki!', 'Po lekcji jest przerwa. Hurra!'][i]); tone(990, 0.12, 'sine', 0.06); };
ACT.friend = (x, el) => walkTo(x - 150, 700, () => { G.face = 1; const i = +el.dataset.fr; if (!TN.n[i]) fnOpen(i); else fqOpen(i); });

// Namen wählen (einmal pro Freund)
const fnv = xView('fnv', '<img class="fr-big"><div class="fn-box"><div class="fn-q"></div><div class="fn-chips"></div><div class="fn-own"><input class="fn-in" type="text" maxlength="12" placeholder="Własne imię"><div class="fn-ok">OK</div></div></div>');
let fnI = 0;
function fnSet(name) {
  name = String(name || '').replace(/[<>&"']/g, '').trim().slice(0, 12); if (!name) return;
  TN.n[fnI] = name; tnSave(); frLabel(); const i = fnI; closeX(); ding();
  setTimeout(() => { frSay(i, 5, 'Cześć! Pobawisz się ze mną? Jestem ' + name + '.'); fx('💗', TFR[i].yx, WALL - 250, 5, 4); }, 500);
}
fnv.querySelector('.fn-ok').addEventListener('pointerdown', (e) => { e.stopPropagation(); fnSet(fnv.querySelector('.fn-in').value); });
function fnOpen(i) {
  fnI = i; const f = TFR[i];
  xOpen('fname', fnv, f.yx, () => {
    fnv.querySelector('.fr-big').src = 'img/' + (WINTER ? f.img + '_w' : f.img) + '.webp'; fnv.querySelector('.fn-in').value = '';
    fnv.querySelector('.fn-q').textContent = f.girl ? 'To twoja nowa koleżanka. Jak ma mieć na imię?' : 'To twój nowy kolega. Jak ma mieć na imię?';
    const c = fnv.querySelector('.fn-chips'); c.innerHTML = '';
    f.names.forEach((n) => { const b = $('div', 'fn-chip', c); b.textContent = n; b.addEventListener('pointerdown', (e) => { e.stopPropagation(); fnSet(n); }); });
  });
}

// Pausenspiele mit den Freunden: Rätsel lesen, Reime finden, Mengen vergleichen
const FQ_R = [['Jestem żółty i wygięty. Lubią mnie małpy.', ['🍌', '🍎', '🥕'], 0], ['Mam cztery łapy i szczekam.', ['🐱', '🐶', '🐟'], 1], ['Świecę w dzień i jestem bardzo gorące.', ['🌙', '⭐', '☀️'], 2], ['Mam liście i pień.', ['🌳', '🚗', '🏠'], 0], ['Jestem okrągła i możesz mną rzucać.', ['📖', '⚽', '🪑'], 1], ['Mieszkam w wodzie i umiem pływać.', ['🐦', '🐴', '🐟'], 2], ['Kładziesz się do mnie spać.', ['🛏️', '🚌', '🎩'], 0], ['Jestem zimny i zimą spadam z nieba.', ['🌧️', '❄️', '🍂'], 1], ['Mam strony i możesz mnie czytać.', ['👟', '🥛', '📖'], 2], ['Jestem czerwone i rosnę na drzewie.', ['🍎', '🧀', '🥚'], 0], ['Robię muu i daję mleko.', ['🐷', '🐮', '🐸'], 1], ['Mam koła i jeżdżę po ulicy.', ['🐝', '🌸', '🚗'], 2]];
const FQ_Y = [['koza 🐐', ['róża 🌹', 'krowa 🐄', 'tulipan 🌷'], 0], ['sok 🧃', ['mleko 🥛', 'smok 🐉', 'wąż 🐍'], 1], ['sowa 🦉', ['ptak 🐦', 'koń 🐴', 'krowa 🐄'], 2], ['ptak 🐦', ['rak 🦀', 'ryba 🐟', 'pióro 🪶'], 0], ['buty 👟', ['skarpety 🧦', 'nuty 🎵', 'gitara 🎸'], 1], ['baran 🐏', ['jabłko 🍎', 'owca 🐑', 'banan 🍌'], 2], ['słoń 🐘', ['koń 🐴', 'mysz 🐭', 'żyrafa 🦒'], 0], ['kaczka 🦆', ['kura 🐔', 'paczka 📦', 'list ✉️'], 1], ['kotek 🐱', ['piesek 🐶', 'klucz 🔑', 'młotek 🔨'], 2], ['góra ⛰️', ['chmura ☁️', 'słońce ☀️', 'drzewo 🌳'], 0], ['noga 🦵', ['ręka ✋', 'droga 🛣️', 'auto 🚗'], 1], ['lód 🧊', ['śnieg ❄️', 'pszczoła 🐝', 'miód 🍯'], 2]];
function fqMake(i) {
  if (i === 0) { const r = FQ_R[rnd(FQ_R.length)]; return { head: 'Mam dla ciebie zagadkę. Posłuchaj uważnie!', q: r[0] + ' Czym jestem?', o: r[1], ok: r[2], oc: 'pic' }; }
  if (i === 1) { const r = FQ_Y[rnd(FQ_Y.length)]; return { head: 'Rymujemy! Które słowo brzmi prawie tak samo?', q: 'Co się rymuje ze słowem: ' + r[0] + '?', o: r[1], ok: r[2], oc: 'word' }; }
  let a, b, r, op; if (Math.random() < 0.5) { a = 3 + rnd(13); b = 2 + rnd(19 - a); r = a + b; op = '+'; } else { a = 8 + rnd(13); b = 2 + rnd(a - 3); r = a - b; op = '−'; }   // Zahlenraum bis 20, Zahl selber eintippen
  return { head: 'Założę się, że nie dasz rady! Policz w głowie.', q: a + ' ' + op + ' ' + b + ' = ?', num: r };
}
const fqv = xView('fqv', '<img class="fr-big"><div class="fq-box"><small class="fq-name"></small><div class="fq-head"></div><div class="fq-q"></div></div><div class="fq-opts"></div>');
let fqLock = false;
function fqOpen(i) {
  const f = TFR[i];
  const fqStart = () => {
    const t = fqMake(i); fqLock = false; fqv.querySelector('.fr-big').src = 'img/' + (WINTER ? f.img + '_w' : f.img) + '.webp';
    fqv.querySelector('.fq-name').textContent = frName(i); fqv.querySelector('.fq-head').textContent = t.head; fqv.querySelector('.fq-q').textContent = t.q;
    const c = fqv.querySelector('.fq-opts'); c.innerHTML = '';
    const fqRight = (b) => { fqLock = true; b.classList.add('yes'); fqv.querySelector('.fq-head').textContent = 'Brawo!'; doneCalm(fqv);
      setTimeout(() => { if (XO !== 'fquiz') return; closeX(); setTimeout(() => { frSay(i, 5, ['To było super! Jeszcze jedna zagadka?', 'Rymujesz jak mistrzyni!', 'No dobrze, wygrałaś!'][i]); fx('⭐', f.yx, WALL - 250, 5, 3); }, 450); }, 1700); };
    if (t.num !== undefined) { numPad(c, t.num, (b) => { if (!fqLock) fqRight(b); }, () => { tone(220, 0.2, 'triangle', 0.08); fqv.querySelector('.fq-head').textContent = 'Prawie! Policz jeszcze raz.'; }); return; }
    pickOk(c, { opts: t.o, ok: t.ok, cls: 'fq-o', oc: t.oc, mean: null, speak: false, busy: () => fqLock || XO !== 'fquiz', right: (b) => fqRight(b),
      wrong: () => { fqv.querySelector('.fq-head').textContent = 'To nie to. Mam jeszcze jedną!'; setTimeout(() => { if (XO === 'fquiz' && !fqLock) fqStart(); }, 2300); } });
  };
  xOpen('fquiz', fqv, f.yx, fqStart);
}

// Hüpfspiel auf dem Pausenplatz: auf die richtige Zahl hüpfen (Zahl, Zahlwort, kleine Rechnung, Nachbarzahl)
const HP_W = ['zero', 'jeden', 'dwa', 'trzy', 'cztery', 'pięć', 'sześć', 'siedem', 'osiem', 'dziewięć', 'dziesięć'];
const HP_POS = [[0, 1], [1, 1], [2, 0], [2, 2], [3, 1], [4, 0], [4, 2], [5, 1], [6, 0], [6, 2]];
const hpv = xView('hpv', '<div class="sh-title hp-title"></div><div class="hp-board"></div><div class="hp-prog"></div>');
const hpB = hpv.querySelector('.hp-board'), hpShoe = $('div', 'hp-shoe', hpB); hpShoe.textContent = '👟';
let HP = null;
HP_POS.forEach(([c, r], k) => {
  const d = $('div', 'hp-f', hpB); d.textContent = k + 1; d.style.left = 20 + c * 122 + 'px'; d.style.top = 26 + r * 61 + 'px';
  d.addEventListener('pointerdown', (e) => {
    e.stopPropagation(); if (!HP || HP.lock) return;
    if (k + 1 !== HP.want) {   /* falsch gehüpft (Blindtest 3: es passierte fast nichts): der Schuh landet sichtbar dort, das Feld wird grau und der Satz sagt, welche Zahl das ist. Dann kommt eine neue Aufgabe. Kein Fehlerton, Raten lohnt sich nicht. */
      HP.lock = true; hpShoe.style.left = 20 + c * 122 + 28 + 'px'; hpShoe.style.top = 26 + r * 61 + 4 + 'px'; hpShoe.classList.remove('hop'); void hpShoe.offsetWidth; hpShoe.classList.add('hop');
      d.classList.add('was'); hpv.querySelector('.hp-title').textContent = 'To jest ' + (k + 1) + '.'; tone(330, 0.12, 'sine', 0.05);
      if (HP.n > 0) { HP.n--; hpProg(); }   /* wie am Pult: falsch = ein Punkt zurück, sonst füllt blindes Herumtippen die fünf Sprünge */
      const w0 = HP; setTimeout(() => { if (HP !== w0) return; d.classList.remove('was'); hpNext(); }, 1900); return;
    }
    HP.lock = true; hpShoe.style.left = 20 + c * 122 + 28 + 'px'; hpShoe.style.top = 26 + r * 61 + 4 + 'px'; hpShoe.classList.remove('hop'); void hpShoe.offsetWidth; hpShoe.classList.add('hop');
    d.classList.add('yes'); tone(784, 0.15, 'sine', 0.12); tone(1047, 0.25, 'sine', 0.12, 0.12); HP.n++; hpProg();
    const c0 = HP;
    setTimeout(() => {
      if (HP !== c0) return; d.classList.remove('yes');
      if (HP.n < 5) return hpNext();
      doneCalm(hpv); hpv.querySelector('.hp-title').textContent = 'Zrobiłaś pięć skoków!'; setTimeout(() => { if (HP === c0) { HP.n = 0; hpProg(); hpNext(); } }, 2600);
    }, 900);
  });
});
function hpProg() { let s = ''; for (let i = 0; i < 5; i++) s += `<i class="${i < HP.n ? 'on' : ''}"></i>`; hpv.querySelector('.hp-prog').innerHTML = s; }
function hpNext() {
  let n; do { n = 1 + rnd(10); } while (n === HP.want); HP.want = n; HP.lock = false; const k = rnd(4); let t;
  if (k === 0) t = 'Skocz na ' + n + '.';
  else if (k === 1) t = 'Skocz na ' + HP_W[n] + '.';
  else if (k === 2 && n > 1 && Math.random() < 0.5) { const a = 1 + rnd(n - 1); t = 'Policz i skocz na wynik: ' + a + ' + ' + (n - a) + '.'; }
  else if (k === 2) { const b = 1 + rnd(20 - n); t = 'Policz i skocz na wynik: ' + (n + b) + ' − ' + b + '.'; }   // Zahlenraum bis 20
  else t = n > 1 ? 'Skocz na liczbę, która jest po ' + (n - 1) + '.' : 'Skocz na liczbę, która jest przed 2.';
  hpv.querySelector('.hp-title').textContent = t;
}
ACT.hop = (x) => walkTo(x - 150, 706, () => { G.face = 1; xOpen('hop', hpv, x, () => { HP = { n: 0, want: 0, lock: false }; hpShoe.style.left = '-70px'; hpShoe.style.top = '92px'; hpProg(); hpNext(); }); });

// ===== In die Schule hinein: es klingelt, die Freunde gehen voraus =====
ACT.schoolin = (x) => walkTo(x + 40, 652, () => {
  if (G.busy) return; G.busy = true; tnBell(); lgToast('Dzwoni dzwonek! Zaczyna się lekcja.', 2600);
  TFR.forEach((f, i) => { f.el.style.transition = `left ${0.9 + i * 0.25}s linear, opacity .35s ${0.75 + i * 0.25}s`; f.el.style.left = 240 - 70 + 'px'; f.el.style.opacity = 0; });
  setTimeout(() => { G.busy = false; tnGo(4, 1340, () => TFR.forEach((f) => { f.el.style.transition = 'none'; f.el.style.left = f.l0; f.el.style.opacity = 1; })); }, 1900);
});

// ===== Schulzimmer =====
tnHot(4, 1204, 112, 256, 482, 'classout', 1332);
ACT.classout = (x) => walkTo(x, 652, () => tnGo(5, 330));
const mySeat = sp(4, 'sdesk', 1550, WALL + 72, 168, { z: 668, act: 'myseat' }); $('div', 'fr-lb named seat', mySeat).textContent = '⭐ Twoje miejsce';
// Am eigenen Platz hinsetzen: sie sitzt wie ihre Freunde hinter dem Pult (Beine verdeckt). Jedes Weitergehen lässt sie zuerst aufstehen.
let tnSeat = false;
function tnSeatUp() { if (!tnSeat) return; tnSeat = false; girl.style.clipPath = ''; mySeat.classList.remove('taken'); G.x = G.tx = 1550 - 140; G.y = G.ty = 700; }
{ const w0 = walkTo; walkTo = function (x, y, then) { if (tnSeat && !G.busy) tnSeatUp(); return w0(x, y, then); }; }
ACT.myseat = (x) => {
  if (tnSeat) { tnSeatUp(); tone(660, 0.1, 'sine', 0.07); return; }
  walkTo(x - 140, 700, () => { tnSeat = true; G.x = G.tx = 1550; G.y = G.ty = 658; G.face = 1; girl.style.clipPath = 'polygon(-220px -420px,220px -420px,220px -134px,-220px -134px)'; mySeat.classList.add('taken'); lgToast('Siedzisz na swoim miejscu. Lekcja się zaczyna!', 2400); setTimeout(() => { if (tnSeat && !XO && G.f === 4 && !G.busy) lsOpen(); }, 1500); tone(784, 0.1, 'sine', 0.07); tone(1047, 0.16, 'sine', 0.07, 0.1); });
};
tnHot(4, 265, 82, 630, 353, 'lesson', 580);
const tnTeach = sp(4, 'teacher', 1010, WALL + 52, 404, { act: 'lesson', cls: 'npc' }); $('div', 'npc-b', tnTeach).textContent = '📚';
const LSK = [['read', '📖', 'Czytanie'], ['math', '🔢', 'Liczenie'], ['eng', '🇬🇧', 'Angielski'], ['mus', '🔔', 'Muzyka']];
const lsv = xView('lsv', '<div class="ls-board"><div class="ls-head"></div><div class="ls-pick"></div><div class="ls-task"><div class="ls-q"></div><div class="ls-dots"></div><div class="ls-opts"></div></div><div class="ls-bells"></div><div class="ls-prog"></div></div>');
const lsQ = (s) => lsv.querySelector(s); let LS = null;
LSK.forEach(([k, ic, name]) => { const b = $('div', 'ls-card', lsQ('.ls-pick')); b.innerHTML = `<span>${ic}</span>${name}`; b.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (LS) return; tone(880, 0.12, 'sine', 0.09); LS = { k, n: 0, lock: false }; lsShow(); lsNext(); }); });
const LS_BELL = [[262, '#ff6f91'], [330, '#ffc75f'], [392, '#5fd08a'], [523, '#5fb4ff']];   /* eine Oktave tiefer (Daniel: leise und tief; Tester Ganzspiel: 1047 Hz bei 0.16 war viel lauter als alles andere) */
LS_BELL.forEach(([fq], i) => { const b = $('div', 'ls-bell b' + i, lsQ('.ls-bells')); b.textContent = '🔔'; b.addEventListener('pointerdown', (e) => { e.stopPropagation(); lsBell(i); }); });
function lsShow() { lsQ('.ls-pick').style.display = LS ? 'none' : 'flex'; lsQ('.ls-task').style.display = LS && LS.k !== 'mus' ? 'flex' : 'none'; lsQ('.ls-bells').style.display = LS && LS.k === 'mus' ? 'flex' : 'none'; lsProg(); }
function lsProg() { let s = ''; if (LS) for (let i = 0; i < 5; i++) s += `<i class="${i < LS.n ? 'on' : ''}"></i>`; lsQ('.ls-prog').innerHTML = s; }
function lsRing(i) { const b = lsQ('.ls-bells').children[i]; tone(LS_BELL[i][0], 0.55, 'sine', 0.06); tone(LS_BELL[i][0] * 2, 0.3, 'sine', 0.02); b.classList.remove('lsr'); void b.offsetWidth; b.classList.add('lsr'); }
function lsPlay() { const c = LS; c.lock = true; c.at = 0; lsQ('.ls-head').textContent = 'Posłuchaj uważnie!'; c.seq.forEach((b, j) => setTimeout(() => { if (LS === c) lsRing(b); }, 700 + j * 720)); setTimeout(() => { if (LS === c) { c.lock = false; lsQ('.ls-head').textContent = 'Teraz ty! Zagraj na dzwonkach w tej samej kolejności.'; } }, 700 + c.seq.length * 720); }
function lsBell(i) {
  if (!LS || LS.k !== 'mus' || LS.lock) return; lsRing(i);
  if (i !== LS.seq[LS.at]) { LS.lock = true; const c = LS; lsQ('.ls-head').textContent = 'Prawie! Posłuchaj jeszcze raz uważnie.'; setTimeout(() => { if (LS === c) lsPlay(); }, 1100); return; }
  if (++LS.at < LS.seq.length) return; LS.lock = true; lsRight();
}
function lsNext() {
  const c = LS; c.lock = false;
  if (c.k === 'mus') { const len = [2, 2, 3, 3, 4][c.n]; c.seq = []; for (let i = 0; i < len; i++) c.seq.push(rnd(4)); lsPlay(); return; }
  const g = GAMES[c.k], t = c.t = g.make(); lsQ('.ls-head').textContent = g.hint; const q = lsQ('.ls-q'); q.className = 'ls-q ' + t.qc; q.textContent = t.q;
  lsQ('.ls-dots').textContent = t.dots ? '●'.repeat(t.dots[0]) + '   ' + '●'.repeat(t.dots[1]) : '';
  const o = lsQ('.ls-opts'); o.innerHTML = '';
  if (t.num !== undefined) { numPad(o, t.num, () => { if (LS !== c || c.lock) return; c.lock = true; lsQ('.ls-head').textContent = 'Brawo!'; lsRight(); }, () => { tone(220, 0.2, 'triangle', 0.08); lsQ('.ls-head').textContent = 'Prawie! Policz jeszcze raz.'; }); return; }
  pickOk(o, { opts: t.opts, ok: t.ok, cls: 'ls-o', oc: t.oc, mean: t.mean, speak: !!t.say, busy: () => LS !== c || c.lock || c.t !== t,
    right: (b) => { c.lock = true; b.classList.add('yes'); if (t.say) say(t.say); lsRight(); },
    wrong: () => { lsQ('.ls-head').textContent = c.k === 'eng' ? 'Look at your card.' : 'Zobacz, co jest na twojej karcie.'; setTimeout(() => { if (LS === c && c.t === t && !c.lock) lsNext(); }, 2300); } });
}
function lsRight() {
  const c = LS; tone(784, 0.15, 'sine', 0.12, 0.35); tone(1047, 0.25, 'sine', 0.12, 0.47); c.n++; lsProg();
  if (c.n < 5) { setTimeout(() => { if (LS === c) lsNext(); }, c.k === 'mus' ? 1300 : 950); return; }
  setTimeout(() => {
    if (LS !== c) return; doneCalm(lsv); lsQ('.ls-head').textContent = c.k === 'eng' ? 'All done.' : 'Lekcja skończona. Teraz jest przerwa.';
    setTimeout(() => { if (LS !== c || XO !== 'lesson') return; closeX(); tnBell(); if (window.__ks) window.__ks.lesson(); lgToast('Dzwoni dzwonek! Przerwa! Wszyscy wychodzą na dwór.', 4600); setTimeout(() => tnGo(5, 430), 1300); }, 2600);
  }, 800);
}
const lsOpen = () => xOpen('lesson', lsv, 580, () => { LS = null; lsQ('.ls-head').textContent = 'Którą lekcję wybierasz? Dotknij jednej.'; lsShow(); });
ACT.lesson = () => { if (tnSeat) return lsOpen(); walkTo(200, 664, () => { G.face = 1; lsOpen(); }); };   // sitzt sie an ihrem Platz, lernt sie von dort aus
{ const c0 = closeX; closeX = function () { LS = null; HP = null; c0(); }; }
window.__tn = { go: tnGo, map: tnMap, TFR, ls: () => LS, hp: () => HP };
