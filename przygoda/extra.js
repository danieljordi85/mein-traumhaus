'use strict';
// ---------- Nahansichten: Puppenhaus (spielen) und Bücherregal (Geschichten lesen) ----------
let XO = null; // offene Nahansicht: 'dolls' oder 'books'
function xStars(el) { el.textContent = '⭐ ' + starCount; }
function addStars(n, host, el) {
  starCount += n; doneCount++; try { localStorage.setItem('thpa_probe_stars', starCount); } catch (_) {} xStars(el);
  [523, 659, 784, 1047].slice(0, n + 1).forEach((q, k) => tone(q, 0.35, 'triangle', 0.13, k * 0.12));
  for (let k = 0; k < n * 3; k++) setTimeout(() => { const e = $('div', 'cfx big', host); e.textContent = '⭐'; e.style.left = 80 + Math.random() * 860 + 'px'; setTimeout(() => e.remove(), 1300); }, k * 90);
}
// Lernen und Spielen (Mittelweg nach Montessori, Entscheid 9.12.2026): kein Stern und kein Jubel, nur ein ruhiger Klang und ein kurzes Leuchten.
// Sterne gibt es nur noch für Alltags-Arbeiten. doneCount zählt alles Fertige (auch ohne Stern), z. B. für die Wünsche der Familie.
let doneCount = 0;
function calmTone() { tone(523, 0.5, 'sine', 0.05); tone(784, 0.7, 'sine', 0.04, 0.18); }   // ruhiger Klang statt hoher Pieptöne (Klang-Regel)
function doneCalm(host) {
  doneCount++; calmTone();
  if (host) for (let k = 0; k < 4; k++) setTimeout(() => { const e = $('div', 'cfx big', host); e.textContent = '✨'; e.style.left = 200 + Math.random() * 620 + 'px'; setTimeout(() => e.remove(), 1300); }, k * 150);
}
function zoomTo(x) { ZT = 2.3; world.style.transformOrigin = `${x}px ${WALL - 130 - G.f * PH}px`; }

// ===== Puppenhaus =====
const dhv = $('div', '', stage); dhv.id = 'dhv';
dhv.innerHTML = '<img class="dh-bg" src="img/dh_inside.jpg"><div class="dh-msg"></div><div class="cbtn dh-x"><span>✕</span><small>Wróć</small></div><div class="cstars dh-stars"></div>';
const dhMsg = dhv.querySelector('.dh-msg'), dhStars = dhv.querySelector('.dh-stars');
dhv.addEventListener('pointerdown', (e) => e.stopPropagation());
dhv.querySelector('.dh-x').addEventListener('pointerdown', (e) => { e.stopPropagation(); closeX(); });
const DH_FLOOR = [392, 658], DH_ROOMS = [['🛏️', 'do łóżka'], ['🛁', 'do łazienki'], ['🍳', 'do kuchni'], ['🛋️', 'na kanapę']]; // oben links, oben rechts, unten links, unten rechts
const roomOf = (d) => (d.fy === DH_FLOOR[0] ? 0 : 2) + (d.x > 512 ? 1 : 0);
const DOLLS = [[0, 135, 150, 0], [1, 135, 330, 0], [2, 135, 650, 0], [3, 95, 250, 1], [4, 85, 640, 1], [5, 85, 850, 1]].map(([i, h, x, fl]) => {
  const m = MAN['doll' + i], el = $('div', 'doll', dhv), im = $('img', '', el); im.src = 'img/doll' + i + '.webp';
  const w = h * m.w / m.h; el.style.width = w + 'px'; el.style.height = h + 'px';
  const bub = $('div', 'dbub', el); const d = { el, bub, w, h, x, fy: DH_FLOOR[fl], y: DH_FLOOR[fl], wish: -1 };
  let drag = null;
  el.addEventListener('pointerdown', (e) => { e.stopPropagation(); const p = pt(e); drag = { dx: p.x - d.x, dy: p.y - d.y, moved: false, sx: p.x, sy: p.y }; el.setPointerCapture(e.pointerId); el.classList.add('held'); });
  el.addEventListener('pointermove', (e) => { if (!drag) return; const p = pt(e); if (Math.hypot(p.x - drag.sx, p.y - drag.sy) > 8) drag.moved = true; d.x = Math.max(50, Math.min(974, p.x - drag.dx)); d.y = Math.max(190, Math.min(700, p.y - drag.dy)); place(d); });
  const up = () => {
    if (!drag) return; const moved = drag.moved; drag = null; el.classList.remove('held');
    if (!moved) { hop(d); tone(880 + i * 90, 0.12, 'sine', 0.1); return; }
    d.fy = d.y < 470 ? DH_FLOOR[0] : DH_FLOOR[1]; d.y = d.fy; if (Math.abs(d.x - 512) < 30) d.x = d.x < 512 ? 475 : 549;
    el.classList.add('drop'); place(d); setTimeout(() => el.classList.remove('drop'), 300); tone(300, 0.08, 'triangle', 0.08);
    if (d.wish >= 0 && roomOf(d) === d.wish) { d.wish = -1; bub.classList.remove('on'); hop(d); dhMsg.textContent = 'Dziękuję!'; doneCalm(dhv); }
  };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  return d;
});
function place(d) { d.el.style.transform = `translate(${d.x - d.w / 2}px,${d.y - d.h}px)`; d.el.style.zIndex = Math.round(d.y); }
function hop(d) { d.el.classList.remove('hop'); void d.el.offsetWidth; d.el.classList.add('hop'); }
DOLLS.forEach(place);
let dhTimer = 0;
function newWish() {
  if (XO !== 'dolls' || DOLLS.some((d) => d.wish >= 0)) return;
  const d = DOLLS[Math.floor(Math.random() * DOLLS.length)]; let r; do { r = Math.floor(Math.random() * 4); } while (r === roomOf(d));
  d.wish = r; d.bub.textContent = DH_ROOMS[r][0]; d.bub.classList.add('on'); hop(d); tone(1320, 0.2, 'sine', 0.08); dhMsg.textContent = 'Kto chce ' + DH_ROOMS[r][1] + '? Przeciągnij tam lalkę!';
}
function openDolls(x) {
  XO = 'dolls'; zoomTo(x); xStars(dhStars);
  setTimeout(() => { if (XO !== 'dolls') return; dhv.classList.add('on'); dhMsg.textContent = 'Przeciągaj lalki po domku!'; clearInterval(dhTimer); dhTimer = setInterval(newWish, 5000); setTimeout(newWish, 2500); }, 550);
}

// ===== Bücherregal =====
const BOOKS = [
  { t: "Puszek się dzieli", ic: "🐶", c: "#ff7fb0", p: [["🐶", "To jest Puszek. Puszek to mały piesek. Ma czerwoną piłkę."], ["⚽", "Piłka to jego ulubiona zabawka. Puszek nikomu jej nie daje."], ["🐱", "Przychodzi kotka Mruczka i pyta: „Mogę się z tobą pobawić?”"], ["😠", "Puszek szczeka: „Nie! To moja piłka!” Mruczka odchodzi smutna."], ["🌳", "Puszek bawi się sam. Piłka leci daleko i ląduje wysoko na gałęzi."], ["😢", "Puszek nie umie się wspinać. Siedzi pod drzewem i płacze."], ["🐈", "Mruczka go słyszy. Szybko wspina się na drzewo i zdejmuje piłkę."], ["💗", "Puszek mówi: „Dziękuję, Mruczko! Chodź, pobawimy się razem”."], ["🌟", "We dwoje zabawa jest dużo weselsza. Kto się dzieli, ten ma przyjaciół."]], q: "Kto zdejmuje piłkę z drzewa?", a: ["kotka Mruczka", "Puszek", "ptak"] },
  { t: "Ola piecze dla babci", ic: "🍰", c: "#ffb347", p: [["👧", "Dziś babcia ma urodziny. Ola chce upiec dla niej ciasto."], ["🥚", "Bierze dwa jajka, mąkę i mleko. Wszystko trafia do miski."], ["🥄", "Ola miesza i miesza. Ręka jej się męczy, ale Ola się nie poddaje."], ["⏰", "Ciasto trafia do piekarnika. Teraz Ola musi czekać. Czekanie jest trudne!"], ["💨", "Ola za wcześnie zagląda do piekarnika. O nie! Ciasto opada."], ["😢", "Ola jest smutna. Tata mówi: „Nic nie szkodzi. Spróbuj jeszcze raz”."], ["💪", "Ola zaczyna od nowa. Tym razem czeka, aż zadzwoni minutnik."], ["🍰", "Ciasto jest duże i złociste. Ola układa na nim serce z owoców."], ["👵", "Babcia się cieszy: „Najpiękniejsze ciasto na świecie!” Kto ćwiczy i umie czekać, temu się udaje."]], q: "Dlaczego pierwsze ciasto opadło?", a: ["Ola zajrzała za wcześnie", "Ola zapomniała o jajkach", "Piekarnik był zimny"] },
  { t: "Mała gwiazdka", ic: "⭐", c: "#7a8cff", p: [["🌙", "Jest noc. Na niebie świeci dużo gwiazd."], ["⭐", "Jedna gwiazdka jest malutka. Myśli sobie: „Jestem za mała. Nikt mnie nie widzi”."], ["💫", "Jest tak smutna, że spada z nieba. Ląduje w ogrodzie."], ["👧", "Mieszka tam Lena. Lena boi się ciemności. Nie może zasnąć."], ["✨", "Nagle widzi w trawie małe światełko. „Och, jak pięknie świecisz!”"], ["🛏️", "Lena kładzie gwiazdkę obok łóżka. Teraz już się nie boi."], ["😊", "Gwiazdka się dziwi: „Moje małe światełko komuś pomaga!”"], ["🪜", "Rano Lena wchodzi po drabinie i odnosi gwiazdkę z powrotem na niebo."], ["🌟", "Od tej nocy gwiazdka wie: nawet małe światełko jest ważne."]], q: "Czego boi się Lena?", a: ["ciemności", "psa", "deszczu"] },
  { t: "Kaczuszka i deszcz", ic: "🦆", c: "#4fc3a1", p: [["🌧️", "Pada deszcz. Grube krople spadają na podwórko."], ["🐔", "Kura woła: „Fuj, mokro!” Wszystkie zwierzęta biegną szybko do stodoły."], ["🦆", "Tylko mała kaczuszka zostaje na dworze. Ona kocha deszcz."], ["💦", "Chlup! Wskakuje do każdej kałuży. Woda pryska wysoko."], ["🐷", "Świnka woła: „Chodź do środka! Deszcz jest głupi”."], ["🌱", "Kaczuszka odpowiada: „Nie. Deszcz daje kwiatom pić. Popatrzcie tylko!”"], ["🌸", "Zwierzęta wyglądają na dwór. I rzeczywiście: wszędzie rosną nowe kwiaty."], ["🌈", "Potem wychodzi słońce. Na niebie pojawia się wielka tęcza."], ["😊", "Teraz wszyscy wiedzą: każda pogoda ma w sobie coś dobrego."]], q: "Co deszcz daje kwiatom?", a: ["pić", "piłkę", "łóżko"] },
  { t: "Jednorożec i zając", ic: "🦄", c: "#ff9ad5", p: [["🦄", "W lesie mieszka mała Luna. Luna to jednorożec."], ["🌈", "Luna potrafi coś wyjątkowego: maluje tęcze na niebie."], ["🐰", "Pewnego dnia spotyka zająca. Zając siedzi cichutko i patrzy w ziemię."], ["😢", "Luna pyta: „Co się stało?” Zając mówi: „Jestem głodny. Zima była długa”."], ["🥕", "Luna szuka w całym lesie. W końcu znajduje trzy marchewki."], ["💗", "Wszystkie trzy daje zającowi. Zając mówi: „Dziękuję, Luno!” i zaczyna jeść."], ["⛈️", "Wkrótce nadchodzi burza. Luna nie może znaleźć drogi do domu."], ["🐇", "Wtedy przybiega zając. „Znam drogę! Chodź ze mną”."], ["🏡", "Luna jest znowu w domu. Kto pomaga innym, temu też ktoś pomoże."]], q: "Ile marchewek znajduje Luna?", a: ["trzy", "jedną", "pięć"] },
  { t: "My day", ic: "🇬🇧", c: "#c79bff", p: [["☀️", "Good morning! The sun is up."], ["🐱", "I see my cat. The cat is white."], ["🍎", "I eat a red apple. Yum!"], ["🎒", "I go to school. I have a book."], ["⚽", "I play with my friend. We have a ball."], ["🌙", "Now it is night. Good night!"]], q: "What colour is the cat?", a: ["white", "red", "blue"] },
];
const bkv = $('div', '', stage); bkv.id = 'bkv';
bkv.innerHTML = '<div class="bk-shelf"><h2>Której książeczki chcesz posłuchać?</h2><div class="bk-row"></div></div><div class="bk-read"><div class="bk-page"><div class="bk-pic"></div><div class="bk-txt"></div><div class="bk-ans"></div></div><div class="bk-nav bk-prev">◀</div><div class="bk-nav bk-next">▶</div><div class="bk-dots"></div></div><div class="cbtn bk-x"><span>✕</span><small>Wróć</small></div><div class="cstars bk-stars"></div>';
const bkQ = (s) => bkv.querySelector(s), bkStars = bkQ('.bk-stars'); let BK = null;
bkv.addEventListener('pointerdown', (e) => e.stopPropagation());
BOOKS.forEach((b, i) => { const e = $('div', 'bk-book', bkQ('.bk-row')); e.style.background = `linear-gradient(90deg,rgba(0,0,0,.18),transparent 12%),${b.c}`; e.innerHTML = `<span>${b.ic}</span><b>${b.t}</b>`; e.addEventListener('pointerdown', (ev) => { ev.stopPropagation(); BK = { b, i: 0, done: false }; bkv.classList.add('reading'); tone(660, 0.12, 'sine', 0.1); showPage(); }); });
function showPage() {
  const b = BK.b, n = b.p.length, last = BK.i === n, ans = bkQ('.bk-ans'); ans.innerHTML = '';
  if (!last) { bkQ('.bk-pic').textContent = b.p[BK.i][0]; bkQ('.bk-txt').textContent = b.p[BK.i][1]; }
  else {
    bkQ('.bk-pic').textContent = '❓'; bkQ('.bk-txt').textContent = b.q;
    b.a.map((t, k) => [Math.random(), t, k === 0]).sort((x, y) => x[0] - y[0]).forEach(([, t, ok]) => {
      const o = $('div', 'bk-opt', ans); o.textContent = t;
      o.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (BK.done) return; if (!ok) { o.classList.add('no'); tone(220, 0.2, 'triangle', 0.08); return; } BK.done = true; o.classList.add('yes'); bkQ('.bk-txt').textContent = 'Brawo! Wysłuchałaś całej historyjki.'; doneCalm(bkv); });
    });
  }
  let d = ''; for (let k = 0; k <= n; k++) d += `<i class="${k === BK.i ? 'on' : ''}"></i>`; bkQ('.bk-dots').innerHTML = d;
  bkQ('.bk-prev').style.visibility = BK.i ? 'visible' : 'hidden'; bkQ('.bk-next').style.visibility = last ? 'hidden' : 'visible';
}
bkQ('.bk-prev').addEventListener('pointerdown', (e) => { e.stopPropagation(); if (BK && BK.i > 0) { BK.i--; tone(520, 0.08, 'sine', 0.08); showPage(); } });
bkQ('.bk-next').addEventListener('pointerdown', (e) => { e.stopPropagation(); if (BK && BK.i < BK.b.p.length) { BK.i++; tone(700, 0.08, 'sine', 0.08); showPage(); } });
bkQ('.bk-x').addEventListener('pointerdown', (e) => { e.stopPropagation(); if (BK) { BK = null; bkv.classList.remove('reading'); } else closeX(); });
function openBooks(x) { XO = 'books'; zoomTo(x); xStars(bkStars); BK = null; bkv.classList.remove('reading'); setTimeout(() => { if (XO === 'books') bkv.classList.add('on'); }, 550); }

let closeX = function () { XO = null; clearInterval(dhTimer); dhv.classList.remove('on'); bkv.classList.remove('on'); ZT = 1; };
ACT.dolls = (x) => walkTo(x + 190, 700, () => openDolls(x));
ACT.books = (x) => walkTo(x + 170, 700, () => openBooks(x));
window.__x = { get: () => XO, dolls: DOLLS, roomOf, newWish, bk: () => BK };

// ===== Spielzeugkiste: Paare finden =====
const TOYS = ['🧸', '🪀', '🎈', '🚂', '🦄', '🎨', '🪁', '🐥', '👑', '🎲', '🚀', '🐢'];
const tyv = $('div', '', stage); tyv.id = 'tyv';
tyv.innerHTML = '<div class="ty-msg"></div><div class="ty-grid"></div><div class="cbtn ty-x"><span>✕</span><small>Wróć</small></div><div class="cstars ty-stars"></div>';
const tyGrid = tyv.querySelector('.ty-grid'), tyMsg = tyv.querySelector('.ty-msg'), tyStars = tyv.querySelector('.ty-stars'); let TY = null;
tyv.addEventListener('pointerdown', (e) => e.stopPropagation());
tyv.querySelector('.ty-x').addEventListener('pointerdown', (e) => { e.stopPropagation(); closeX(); });
function newMemory() {
  const set = TOYS.map((t) => [Math.random(), t]).sort((a, b) => a[0] - b[0]).slice(0, 6).map((x) => x[1]);
  const cards = set.concat(set).map((t) => [Math.random(), t]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  TY = { open: [], left: 6, lock: false }; tyGrid.innerHTML = ''; tyMsg.textContent = 'Znajdź wszystkie pary takich samych zabawek!';
  cards.forEach((t) => {
    const c = $('div', 'ty-card', tyGrid); c.innerHTML = `<div class="ty-in"><div class="ty-b">🎀</div><div class="ty-f">${t}</div></div>`; c.dataset.t = t;
    c.addEventListener('pointerdown', (e) => {
      e.stopPropagation(); if (!TY || TY.lock || c.classList.contains('up')) return;
      c.classList.add('up'); tone(700, 0.08, 'sine', 0.08); TY.open.push(c); if (TY.open.length < 2) return;
      const [a, b] = TY.open; TY.open = [];
      if (a.dataset.t === b.dataset.t) {
        a.classList.add('ok'); b.classList.add('ok'); tone(880, 0.15, 'sine', 0.1); tone(1175, 0.2, 'sine', 0.1, 0.1);
        if (--TY.left === 0) { tyMsg.textContent = 'Wszystkie znalezione!'; doneCalm(tyv); const me = TY; setTimeout(() => { if (TY === me && XO === 'toys') newMemory(); }, 3000); }
      } else { TY.lock = true; const me = TY; setTimeout(() => { a.classList.remove('up'); b.classList.remove('up'); if (TY === me) TY.lock = false; }, 900); }
    });
  });
}
function openToys(x) { XO = 'toys'; zoomTo(x); xStars(tyStars); setTimeout(() => { if (XO !== 'toys') return; newMemory(); tyv.classList.add('on'); }, 550); }
const closeX0 = closeX; closeX = function () { tyv.classList.remove('on'); TY = null; closeX0(); };
ACT.toys = (x) => walkTo(x + 170, 700, () => openToys(x));
window.__x.ty = () => TY;
