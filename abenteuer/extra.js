'use strict';
// ---------- Nahansichten: Puppenhaus (spielen) und Bücherregal (Geschichten lesen) ----------
let XO = null; // offene Nahansicht: 'dolls' oder 'books'
function xStars(el) { el.textContent = '⭐ ' + starCount; }
function addStars(n, host, el) {
  starCount += n; doneCount++; try { localStorage.setItem('tha_probe_stars', starCount); } catch (_) {} xStars(el);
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
dhv.innerHTML = '<img class="dh-bg" src="img/dh_inside.jpg"><div class="dh-msg"></div><div class="cbtn dh-x"><span>✕</span><small>Zurück</small></div><div class="cstars dh-stars"></div>';
const dhMsg = dhv.querySelector('.dh-msg'), dhStars = dhv.querySelector('.dh-stars');
dhv.addEventListener('pointerdown', (e) => e.stopPropagation());
dhv.querySelector('.dh-x').addEventListener('pointerdown', (e) => { e.stopPropagation(); closeX(); });
const DH_FLOOR = [392, 658], DH_ROOMS = [['🛏️', 'ins Bett'], ['🛁', 'ins Bad'], ['🍳', 'in die Küche'], ['🛋️', 'aufs Sofa']]; // oben links, oben rechts, unten links, unten rechts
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
    if (d.wish >= 0 && roomOf(d) === d.wish) { d.wish = -1; bub.classList.remove('on'); hop(d); dhMsg.textContent = 'Danke!'; doneCalm(dhv); }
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
  d.wish = r; d.bub.textContent = DH_ROOMS[r][0]; d.bub.classList.add('on'); hop(d); tone(1320, 0.2, 'sine', 0.08); dhMsg.textContent = 'Wer will ' + DH_ROOMS[r][1] + '? Zieh die Puppe hin!';
}
function openDolls(x) {
  XO = 'dolls'; zoomTo(x); xStars(dhStars);
  setTimeout(() => { if (XO !== 'dolls') return; dhv.classList.add('on'); dhMsg.textContent = 'Zieh die Puppen durchs Haus!'; clearInterval(dhTimer); dhTimer = setInterval(newWish, 5000); setTimeout(newWish, 2500); }, 550);
}

// ===== Bücherregal =====
const BOOKS = [
  { t: "Bello teilt", ic: "🐶", c: "#ff7fb0", p: [["🐶", "Das ist Bello. Bello ist ein kleiner Hund. Er hat einen roten Ball."], ["⚽", "Der Ball ist sein liebstes Spielzeug. Bello gibt ihn nie her."], ["🐱", "Da kommt die Katze Mimi. «Darf ich mitspielen?», fragt sie."], ["😠", "«Nein!», bellt Bello. «Das ist mein Ball!» Mimi geht traurig weg."], ["🌳", "Bello spielt allein. Der Ball fliegt weit weg, hoch auf einen Ast."], ["😢", "Bello kann nicht klettern. Er sitzt unter dem Baum und weint."], ["🐈", "Mimi hört ihn. Sie klettert schnell hinauf und holt den Ball."], ["💗", "«Danke, Mimi!», sagt Bello. «Komm, wir spielen zusammen.»"], ["🌟", "Zu zweit macht das Spielen viel mehr Spass. Teilen macht Freunde."]], q: "Wer holt den Ball vom Baum?", a: ["die Katze Mimi", "Bello", "ein Vogel"] },
  { t: "Mia backt für Oma", ic: "🍰", c: "#ffb347", p: [["👧", "Heute hat Oma Geburtstag. Mia will ihr einen Kuchen backen."], ["🥚", "Sie holt zwei Eier, Mehl und Milch. Alles kommt in die Schüssel."], ["🥄", "Mia rührt und rührt. Ihr Arm wird müde, aber sie macht weiter."], ["⏰", "Der Kuchen kommt in den Ofen. Jetzt muss Mia warten. Warten ist schwer!"], ["💨", "Mia schaut zu früh in den Ofen. Oh nein! Der Kuchen fällt zusammen."], ["😢", "Mia ist traurig. «Das macht nichts», sagt Papa. «Versuch es noch einmal.»"], ["💪", "Mia fängt neu an. Dieses Mal wartet sie, bis die Uhr klingelt."], ["🍰", "Der Kuchen ist gross und golden. Mia legt ein Herz aus Beeren darauf."], ["👵", "Oma strahlt: «Der schönste Kuchen der Welt!» Wer übt und wartet, schafft es."]], q: "Warum fällt der erste Kuchen zusammen?", a: ["Mia schaut zu früh", "Mia vergisst die Eier", "Der Ofen ist kalt"] },
  { t: "Der kleine Stern", ic: "⭐", c: "#7a8cff", p: [["🌙", "Es ist Nacht. Am Himmel leuchten viele Sterne."], ["⭐", "Ein Stern ist ganz klein. «Ich bin zu klein», denkt er. «Mich sieht niemand.»"], ["💫", "Er ist so traurig, dass er vom Himmel fällt. Er landet in einem Garten."], ["👧", "Dort wohnt Lena. Lena hat Angst im Dunkeln. Sie kann nicht schlafen."], ["✨", "Da sieht sie das kleine Licht im Gras. «Oh, wie schön du leuchtest!»"], ["🛏️", "Lena legt den Stern neben ihr Bett. Jetzt hat sie keine Angst mehr."], ["😊", "Der Stern staunt: «Mein kleines Licht hilft jemandem!»"], ["🪜", "Am Morgen trägt Lena ihn auf einer Leiter zurück an den Himmel."], ["🌟", "Seit dieser Nacht weiss der Stern: Auch ein kleines Licht ist wichtig."]], q: "Wovor hat Lena Angst?", a: ["vor dem Dunkeln", "vor dem Hund", "vor dem Regen"] },
  { t: "Die Ente und der Regen", ic: "🦆", c: "#4fc3a1", p: [["🌧️", "Es regnet. Dicke Tropfen fallen auf den Hof."], ["🐔", "«Igitt, nass!», ruft das Huhn. Alle Tiere laufen schnell in den Stall."], ["🦆", "Nur die kleine Ente bleibt draussen. Sie liebt den Regen."], ["💦", "Platsch! Sie hüpft in jede Pfütze. Das Wasser spritzt hoch."], ["🐷", "«Komm herein!», ruft das Schwein. «Regen ist doch dumm.»"], ["🌱", "«Nein», sagt die Ente. «Der Regen gibt den Blumen zu trinken. Schaut nur!»"], ["🌸", "Die Tiere schauen hinaus. Wirklich: Überall wachsen neue Blumen."], ["🌈", "Dann kommt die Sonne. Am Himmel steht ein grosser Regenbogen."], ["😊", "Jetzt wissen alle: Jedes Wetter hat etwas Gutes."]], q: "Was gibt der Regen den Blumen?", a: ["zu trinken", "einen Ball", "ein Bett"] },
  { t: "Das Einhorn und der Hase", ic: "🦄", c: "#ff9ad5", p: [["🦄", "Im Wald lebt ein kleines Einhorn. Es heisst Luna."], ["🌈", "Luna kann etwas Besonderes: Sie malt Regenbogen an den Himmel."], ["🐰", "Eines Tages trifft sie einen Hasen. Er sitzt still da und schaut zu Boden."], ["😢", "«Was ist los?», fragt Luna. «Ich habe Hunger. Der Winter war lang.»"], ["🥕", "Luna sucht im ganzen Wald. Endlich findet sie drei Karotten."], ["💗", "Sie gibt alle drei dem Hasen. «Danke, Luna!», sagt er und isst."], ["⛈️", "Bald kommt ein Sturm. Luna findet den Weg nach Hause nicht mehr."], ["🐇", "Da kommt der Hase gehüpft. «Ich kenne den Weg! Komm mit mir.»"], ["🏡", "Luna ist wieder zu Hause. Wer anderen hilft, bekommt auch Hilfe."]], q: "Wie viele Karotten findet Luna?", a: ["drei", "eine", "fünf"] },
  { t: "My day", ic: "🇬🇧", c: "#c79bff", p: [["☀️", "Good morning! The sun is up."], ["🐱", "I see my cat. The cat is white."], ["🍎", "I eat a red apple. Yum!"], ["🎒", "I go to school. I have a book."], ["⚽", "I play with my friend. We have a ball."], ["🌙", "Now it is night. Good night!"]], q: "What colour is the cat?", a: ["white", "red", "blue"] },
];
const bkv = $('div', '', stage); bkv.id = 'bkv';
bkv.innerHTML = '<div class="bk-shelf"><h2>Welches Buch möchtest du lesen?</h2><div class="bk-row"></div></div><div class="bk-read"><div class="bk-page"><div class="bk-pic"></div><div class="bk-txt"></div><div class="bk-ans"></div></div><div class="bk-nav bk-prev">◀</div><div class="bk-nav bk-next">▶</div><div class="bk-dots"></div></div><div class="cbtn bk-x"><span>✕</span><small>Zurück</small></div><div class="cstars bk-stars"></div>';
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
      o.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (BK.done) return; if (!ok) { o.classList.add('no'); tone(220, 0.2, 'triangle', 0.08); return; } BK.done = true; o.classList.add('yes'); bkQ('.bk-txt').textContent = 'Richtig! Du hast die Geschichte gelesen.'; doneCalm(bkv); });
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
tyv.innerHTML = '<div class="ty-msg"></div><div class="ty-grid"></div><div class="cbtn ty-x"><span>✕</span><small>Zurück</small></div><div class="cstars ty-stars"></div>';
const tyGrid = tyv.querySelector('.ty-grid'), tyMsg = tyv.querySelector('.ty-msg'), tyStars = tyv.querySelector('.ty-stars'); let TY = null;
tyv.addEventListener('pointerdown', (e) => e.stopPropagation());
tyv.querySelector('.ty-x').addEventListener('pointerdown', (e) => { e.stopPropagation(); closeX(); });
function newMemory() {
  const set = TOYS.map((t) => [Math.random(), t]).sort((a, b) => a[0] - b[0]).slice(0, 6).map((x) => x[1]);
  const cards = set.concat(set).map((t) => [Math.random(), t]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  TY = { open: [], left: 6, lock: false }; tyGrid.innerHTML = ''; tyMsg.textContent = 'Finde immer zwei gleiche Spielsachen!';
  cards.forEach((t) => {
    const c = $('div', 'ty-card', tyGrid); c.innerHTML = `<div class="ty-in"><div class="ty-b">🎀</div><div class="ty-f">${t}</div></div>`; c.dataset.t = t;
    c.addEventListener('pointerdown', (e) => {
      e.stopPropagation(); if (!TY || TY.lock || c.classList.contains('up')) return;
      c.classList.add('up'); tone(700, 0.08, 'sine', 0.08); TY.open.push(c); if (TY.open.length < 2) return;
      const [a, b] = TY.open; TY.open = [];
      if (a.dataset.t === b.dataset.t) {
        a.classList.add('ok'); b.classList.add('ok'); tone(880, 0.15, 'sine', 0.1); tone(1175, 0.2, 'sine', 0.1, 0.1);
        if (--TY.left === 0) { tyMsg.textContent = 'Alle gefunden!'; doneCalm(tyv); const me = TY; setTimeout(() => { if (TY === me && XO === 'toys') newMemory(); }, 3000); }
      } else { TY.lock = true; const me = TY; setTimeout(() => { a.classList.remove('up'); b.classList.remove('up'); if (TY === me) TY.lock = false; }, 900); }
    });
  });
}
function openToys(x) { XO = 'toys'; zoomTo(x); xStars(tyStars); setTimeout(() => { if (XO !== 'toys') return; newMemory(); tyv.classList.add('on'); }, 550); }
const closeX0 = closeX; closeX = function () { tyv.classList.remove('on'); TY = null; closeX0(); };
ACT.toys = (x) => walkTo(x + 170, 700, () => openToys(x));
window.__x.ty = () => TY;
