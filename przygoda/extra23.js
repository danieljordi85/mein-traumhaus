'use strict';
// ---------- Geheime Räume: Dachboden (Stockwerk 8) und Geheimgang (Stockwerk 9) ----------
// Musikzimmer: runde Luke hoch an der Wand antippen -> Leiter fährt aus -> hinauf auf den Dachboden.
// Dachboden: alte Sachen zum Entdecken. Koffer mit Zahlenschloss (3 Rechnungen bis 20) -> Schatzkarte.
// Mit der Karte schwingt der alte Spiegel auf -> Geheimgang. Dort: Rätsel an der Wand lesen -> der Schlüssel
// steckt im Grammophon -> Truhe: einmal 10 Sterne, danach jeden Tag eine neue Münze (1 Stern).
// Der Hund kann keine Leiter steigen: er wartet unten bei der Leiter.
if (!TN.sec) TN.sec = {};
const SC = TN.sec, SCX = 4250;
const scTap = (el, fn) => el.addEventListener('pointerdown', (e) => { e.stopPropagation(); fn(e); });
const scShake = (el) => { el.classList.remove('scno'); void el.offsetWidth; el.classList.add('scno'); tone(220, 0.2, 'triangle', 0.08); };
function secDog() { if (D.f !== 2 || dog.parentNode !== floors[2]) { floors[2].appendChild(dog); D.f = 2; D.x = SCX - 190; D.y = 716; } D.goal = { x: SCX - 170, y: 716 }; dog.style.opacity = 1; }

// ===== Musikzimmer: Luke und Leiter =====
const scHatch = sp(2, 'ab_7', SCX, 188, 112, { act: 'hatch', z: 6, cls: 'sc-hatch' });
const scLad = sp(2, 'ab_6', SCX, WALL + 72, 560, { act: 'ladder', z: 598, cls: 'scladder' });
const scLadSet = () => { scLad.classList.toggle('out', !!SC.lad); scHatch.classList.toggle('scopen', !!SC.lad); };
scLadSet();
ACT.hatch = (x) => walkTo(x - 150, 700, () => {
  G.face = 1;
  if (SC.lad) return ACT.ladder(x);
  SC.lad = 1; tnSave(); scLadSet(); sfx('tuer_knarr'); [0.5, 0.65, 0.8, 0.95].forEach((w) => sfx('leiter', { w }));
  fx('✨', x, 150, 2, 5); setTimeout(() => lgToast('Och! Tajemnicza drabina! Dokąd ona prowadzi?', 3600), 900);
});
ACT.ladder = (x) => walkTo(x, 668, () => {
  if (!SC.lad) return;
  [0, 0.16, 0.32, 0.48].forEach((w) => sfx('leiter', { w }));
  tnGo(8, 330, () => { if (!SC.seen) { SC.seen = 1; tnSave(); lgToast('Strych! Leży tu dużo starych rzeczy. Dotknij ich.', 4200); } });
});

// ===== Dachboden =====
const scDown = $('div', 'sc-glow', floors[8]); scDown.style.cssText = `left:${330 - 120}px;top:${WALL + 150 - 96}px`;   // kein Schild mehr (Runde 22): durch die Ritzen der Luke scheint Licht von unten herauf
const scHole = sp(8, 'ab_7', 330, WALL + 150, 150, { act: 'atdown', z: 601, cls: 'schole' }); scHole.dataset.x = 200;
const LAD2 = { x: SCX, foot: 654, top: 74, hole: 900, side: -130 }, LAD8 = { x: 330, foot: 726, top: -100, hole: 734, side: 156 };   /* Klapptreppe im Musikzimmer, Luke im Dachboden (extra53.js) */
ACT.atdown = () => walkTo(G.x > 330 ? 462 : 200, 700, () => { const kl = window.__po; if (kl && kl.has('po_kl')) { if (!G.busy) kl.ladOut(LAD8, false).then(() => tnGo(2, SCX - 60, () => kl.ladIn(LAD2, false))); return; } [0, 0.16, 0.32, 0.48].forEach((w) => sfx('leiter', { w })); tnGo(2, SCX - 60); });
const AT = {};
[['gram', 'at_0', 500, 300, 60], ['horse', 'at_1', 810, 270, 96], ['train', 'at_7', 1075, 104, 150], ['trunk', 'at_2', 1300, 215, 84], ['dress', 'at_3', 1560, 360, 62], ['books', 'at_4', 1790, 235, 70], ['tele', 'at_5', 1985, 330, 84], ['mirror', 'at_6', 2180, 410, 60]]
  .forEach(([k, img, x, h, dy]) => { AT[k] = sp(8, img, x, WALL + dy, h, { act: 'at_' + k, cls: 'sc-' + k }); });
const scAnim = (el, c, ms) => { el.classList.remove(c); void el.offsetWidth; el.classList.add(c); setTimeout(() => el.classList.remove(c), ms); };
const scNear = (x, d, fn) => walkTo(x + d, 700, () => { G.face = d > 0 ? -1 : 1; fn(); });
const SC_TUNE = [659, 587, 523, 587, 659, 659, 659, 587, 587, 587, 659, 784, 784];
ACT.at_gram = (x) => scNear(x, 170, () => {
  SC_TUNE.forEach((f, i) => tone(f, 0.26, 'triangle', 0.09, i * 0.24)); scAnim(AT.gram, 'scwob', 3200); fx('🎵', x, WALL - 260, 8, 5);
  if (SC.rid && !SC.key) setTimeout(() => {
    SC.key = 1; tnSave(); scInv(); const k = $('img', 'sc-pop', floors[8]); k.src = 'img/ab_4.webp'; k.style.left = x - 30 + 'px'; k.style.top = WALL - 300 + 'px'; setTimeout(() => k.remove(), 2600);
    ding(); lgToast('Klik! W tubie tkwi złoty klucz! Zabierasz go ze sobą.', 4200);
  }, 1600);
  else if (!SC.rid) setTimeout(() => lgToast('Stary gramofon. Jeszcze gra!', 2800), 600);
});
ACT.at_horse = (x) => scNear(x, -170, () => { scAnim(AT.horse, 'scrock', 2400); [0, 0.6, 1.2, 1.8].forEach((w) => sfx('schaukel', { w, v: 0.8 })); sfx('pferd', { w: 0.3, v: 0.6 }); lgToast('Wio! Konik na biegunach się buja.', 2600); });
ACT.at_train = (x) => scNear(x, -140, () => { scAnim(AT.train, 'scrun', 3000); sfxLoop('zug', { m: 2.6 }); sfx('zug_pfiff', { w: 0.5 }); lgToast('Ciuch, ciuch! Mała kolejka rusza.', 2600); });
ACT.at_dress = (x) => scNear(x, -160, () => { scAnim(AT.dress, 'scturn', 1600); sfx('stoff'); sfx('zauber', { w: 0.3 }); fx('✨', x, WALL - 320, 8, 4); lgToast('Kapelusz i sukienka prababci.', 3000); });
const SC_DIARY = ['Drogi pamiętniku, dzisiaj ukryłam swój skarb.', 'Liczby na kufrze to tajemnica. Kto umie liczyć, ten go otworzy.', 'Za lustrem kryje się więcej, niż myślisz.', 'Mój klucz mieszka tam, gdzie gra muzyka.'];
ACT.at_books = (x) => scNear(x, -160, () => { SC.dia = ((SC.dia || 0) % SC_DIARY.length) + 1; tnSave(); sfx('papier'); scBook(SC_DIARY[SC.dia - 1]); });

// Mitgenommene Dinge (Karte, Schlüssel)
const scBar = $('div', 'sc-inv', stage);
function scInv() {
  scBar.innerHTML = ''; if (G.f !== 8 && G.f !== 9) { scBar.style.display = 'none'; return; }
  if (SC.map) { const b = $('div', 'sc-it', scBar); b.innerHTML = '<img src="img/ab_3.webp"><small>Mapa</small>'; scTap(b, () => { if (!XO && !G.busy) scMap(G.x); }); }
  if (SC.key && !SC.gold) { const b = $('div', 'sc-it', scBar); b.innerHTML = '<img src="img/ab_4.webp"><small>Klucz</small>'; scTap(b, () => lgToast('Złoty klucz. Do czego on pasuje?', 2800)); }
  scBar.style.display = scBar.children.length ? 'flex' : 'none';
}
setInterval(() => { const show = (G.f === 8 || G.f === 9) && !XO, k = [show, !!SC.map, !!SC.key, !!SC.gold].join(); if (k !== scBar.dataset.k) { scBar.dataset.k = k; scInv(); if (!show) scBar.style.display = 'none'; } }, 350);

// Tagebuch (lesen)
const sbv = xView('sbv', '<img class="sb-img" src="img/at_4.webp"><div class="sb-page"><small>Ze starego pamiętnika</small><div class="sb-t"></div><div class="sc-ok sb-ok">Dalej ➜</div></div>');
scTap(sbv.querySelector('.sb-ok'), () => closeX());
function scBook(t) { xOpen('scbook', sbv, G.x, () => { sbv.querySelector('.sb-t').textContent = t; }); }

// Koffer mit Zahlenschloss
const tkv = xView('tkv', '<div class="sh-title tk-title"></div><img class="tk-img" src="img/at_2.webp"><div class="tk-rows"></div><div class="sc-ok tk-ok">Otwórz 🔓</div><img class="tk-map" src="img/ab_2.webp">');
let TK = null;
function tkStart() {
  TK = { rows: [], lock: false }; const r = tkv.querySelector('.tk-rows'); r.innerHTML = ''; tkv.querySelector('.tk-map').classList.remove('on'); tkv.querySelector('.tk-img').classList.remove('scopen');
  tkv.querySelector('.tk-title').textContent = 'Kufer ma zamek z cyframi. Policz i ustaw liczby.';
  for (let i = 0; i < 3; i++) {
    const res = 1 + rnd(9), q = RW.expr(res);
    const row = $('div', 'tk-row', r); row.innerHTML = `<span>${q} =</span><div class="tk-dn">−</div><b>0</b><div class="tk-up">+</div>`;
    const o = { res, v: 0, row, b: row.querySelector('b') }; TK.rows.push(o);
    const set = (d) => { if (TK.lock) return; o.v = (o.v + d + 10) % 10; o.b.textContent = o.v; sfx('zahlenschloss'); };
    scTap(row.querySelector('.tk-up'), () => set(1)); scTap(row.querySelector('.tk-dn'), () => set(-1)); scTap(o.b, () => set(1));
  }
}
scTap(tkv.querySelector('.tk-ok'), () => {
  if (!TK || TK.lock) return; const bad = TK.rows.filter((o) => o.v !== o.res);
  if (bad.length) { bad.forEach((o) => scShake(o.row)); tkv.querySelector('.tk-title').textContent = 'Zamek jeszcze się zacina. Policz jeszcze raz tam, gdzie liczby się trzęsą.'; return; }
  TK.lock = true; sfx('schloss_auf'); sfx('truhe', { w: 0.6 });
  tkv.querySelector('.tk-img').classList.add('scopen'); tkv.querySelector('.tk-map').classList.add('on'); tkv.querySelector('.tk-title').textContent = 'Klik! Kufer jest otwarty. W środku leży stara mapa skarbów!';
  SC.map = 1; tnSave(); doneCalm(tkv);
  const me = TK; setTimeout(() => { if (TK !== me || XO !== 'trunk') return; closeX(); setTimeout(() => scMap(1300), 700); }, 2800);
});
ACT.at_trunk = (x) => scNear(x, -190, () => {
  if (SC.map) { sfx('ruetteln', { v: 0.6 }); return lgToast('Kufer jest pusty. Mapę już masz. Popatrz na mapę u góry.', 3400); }
  xOpen('trunk', tkv, x, tkStart);
});

// Schatzkarte (lesen)
const smv = xView('smv', '<img class="sm-img" src="img/ab_3.webp"><div class="sm-txt"><b>Mapa skarbów</b><div>Idź do starego lustra pod płachtą. Za nim zaczyna się tajne przejście. Idź za gwiazdkami aż do skrzyni.</div><div class="sc-ok sm-ok">W drogę! ➜</div></div>');
scTap(smv.querySelector('.sm-ok'), () => closeX());
function scMap(x) { xOpen('scmap', smv, x, () => sfx('papier')); }

// Fernrohr: Sterne zählen
const stv = xView('stv', '<div class="sh-title st-title"></div><div class="st-sky"></div><div class="st-opts"></div>');
let ST = null;
function stStart() {
  // Sternbilder: mehrere Gruppen mit gleich vielen Sternen und ein paar einzelne. Wer geschickt rechnet (5 mal 4 und noch 2), ist schneller als beim Abzählen.
  const g = 3 + rnd(4), k = 3 + rnd(3), one = rnd(4), pts = [], sky = stv.querySelector('.st-sky'), t0 = Math.random() * 6.28; ST = { n: 0, lock: false }; sky.innerHTML = '';
  for (let i = 0; i < g; i++) { const mid = g > 5 && i === 0, a = t0 + (i / (g > 5 ? g - 1 : g)) * 6.283, R = mid ? 0 : 148, t1 = Math.random() * 6.28; for (let j = 0; j < k; j++) { const b = t1 + j / k * 6.283; pts.push([230 + Math.cos(a) * R + Math.cos(b) * 31, 230 + Math.sin(a) * R + Math.sin(b) * 31]); } }
  let guard = 0, z = 0; while (z < one && guard++ < 900) { const a = Math.random() * 6.28, r = Math.sqrt(Math.random()) * 205, x = 230 + Math.cos(a) * r, y = 230 + Math.sin(a) * r; if (pts.every((p) => Math.hypot(p[0] - x, p[1] - y) > 48)) { pts.push([x, y]); z++; } }
  ST.n = pts.length; pts.forEach(([x, y]) => { const s = $('i', '', sky); s.textContent = '⭐'; s.style.left = x - 13 + 'px'; s.style.top = y - 15 + 'px'; });
  stv.querySelector('.st-title').textContent = 'Patrzysz przez lunetę. Ile gwiazd widzisz? Wpisz liczbę.';
  const c = stv.querySelector('.st-opts'); c.innerHTML = '';
  numPad(c, ST.n, (b) => {   // die Zahl selber eintippen
    if (ST.lock) return; ST.lock = true; stv.querySelector('.st-title').textContent = 'Brawo! Tyle gwiazd świeci na niebie: ' + ST.n + '.'; doneCalm(stv);
    const me = ST; setTimeout(() => { if (ST === me && XO === 'tele') closeX(); }, 1900);
  }, () => { stv.querySelector('.st-title').textContent = 'Prawie! Policz jeszcze raz bardzo dokładnie.'; });
}
ACT.at_tele = (x) => scNear(x, -170, () => xOpen('tele', stv, x, stStart));

// Spiegel = Geheimtüre
const scDoor = $('div', 'sc-door', floors[8]); scDoor.style.cssText = `left:${2180 - 92}px;top:${WALL + 60 - 372}px`;
const scMirSet = () => { AT.mirror.classList.toggle('scopen', !!SC.mir); scDoor.classList.toggle('scopen', !!SC.mir); };
scMirSet();
ACT.at_mirror = (x) => scNear(x, -210, () => {
  if (!SC.map) { scAnim(AT.mirror, 'scwob', 900); sfx('ruetteln', { v: 0.7 }); return lgToast('Stare lustro pod płachtą. Trochę się chwieje. Dziwne!', 3600); }
  const go = () => tnGo(9, 200, () => { if (!SC.pas) { SC.pas = 1; tnSave(); lgToast('Tajne przejście między ścianami! Idź za gwiazdkami.', 4000); } });
  if (SC.mir) return go();
  SC.mir = 1; tnSave(); scMirSet(); sfx('tuer_knarr'); sfx('zauber', { w: 0.8 }); fx('✨', x, WALL - 330, 8, 6);
  lgToast('Skrzyp! Lustro otwiera się jak drzwi!', 3000); setTimeout(go, 1900);
});

// ===== Geheimgang =====
const scBack = $('div', 'sc-arch', floors[9]); scBack.style.cssText = 'left:58px;top:196px;width:212px;height:360px'; scBack.innerHTML = '<i></i>'; scBack.dataset.act = 'pasback'; scBack.dataset.x = 170;   // gemauerter Durchgang mit Treppe statt Schild "Zurück" (Runde 22; eine Glastüre passte nicht in den Gang)
ACT.pasback = () => walkTo(180, 690, () => tnGo(8, 2010));
sp(9, 'ab_5', 430, WALL + 46, 190, { act: 'lantern', cls: 'sc-lan' });
ACT.lantern = (x) => scNear(x, 140, () => { sfx('streichholz'); fx('✨', x, WALL - 150, 9, 4); lgToast('Latarnia oświetla ci drogę.', 2400); });
[866, 1438].forEach((hx) => { const h = tnHot(9, hx - 38, 500, 76, 64, 'mouse', hx); h.classList.add('sc-mh'); });
ACT.mouse = (x, el) => scNear(x, 130, () => { const m = $('div', 'sc-mouse', floors[9]); m.textContent = '🐭'; m.style.left = x - 24 + 'px'; m.style.top = '512px'; sfx('maus'); sfx('maus', { w: 0.6 }); setTimeout(() => m.remove(), 1900); lgToast('Pi, pi! Tu mieszka mała myszka.', 2400); });
const scChalk = $('div', 'sc-chalk', floors[9]); scChalk.style.cssText = 'left:1486px;top:236px'; scChalk.innerHTML = '<b>Dotknij mnie!</b><i></i><i></i><i></i>'; scChalk.dataset.act = 'riddle'; scChalk.dataset.x = 1580;
const scChest = sp(9, 'ab_0', 2040, WALL + 96, 230, { act: 'chest', cls: 'sc-chest' });
const scChestSet = () => { scChest.im.src = 'img/' + (SC.gold ? 'ab_1' : 'ab_0') + '.webp'; };
scChestSet();
const srv = xView('srv', '<div class="sr-wall big"><small>Na ścianie ktoś napisał kredą:</small><div class="sr-t">Klucz leży tam, gdzie mieszka muzyka.</div></div><div class="sh-title sr-q">Poszukaj klucza!</div>');
/* Kein Auswahlbild mehr (war mit 2 Zufallstipps gelöst): sie liest und sucht den Ort selbst auf dem Dachboden. */
ACT.riddle = (x) => scNear(x, -130, () => xOpen('riddle', srv, x, () => { if (!SC.rid) { SC.rid = 1; tnSave(); } }));
const scToday = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
ACT.chest = (x) => scNear(x, -200, () => {
  if (!SC.gold) {
    if (!SC.key) { scAnim(scChest, 'scwob', 900); sfx('ruetteln'); return lgToast(SC.rid ? 'Skrzynia jest zamknięta. Klucz leży tam, gdzie mieszka muzyka.' : 'Skrzynia jest zamknięta na klucz. Sprawdź, co jest napisane na ścianie.', 3800); }
    SC.gold = 1; SC.day = scToday(); SC.t0 = Date.now(); tnSave(); scChestSet(); scInv(); sfx('schloss_auf'); sfx('truhe', { w: 0.35 });
    for (let i = 0; i < 14; i++) setTimeout(() => { fx(i % 3 ? '🪙' : '💎', x - 60 + Math.random() * 120, WALL - 150, 9, 1); if (i % 4 === 0) sfx('muenzen'); }, 300 + i * 110);
    setTimeout(() => { lgStar(10); lgToast('Skrzynia jest pełna złota! Znalazłaś skarb! +10 ⭐', 5000); sfx('fanfare_gross'); }, 900);
    return;
  }
  if (SC.t0 && Date.now() - SC.t0 < 6500) return;      // gleich nach dem Öffnen: der Schatz-Text bleibt stehen
  if (SC.day !== scToday()) { SC.day = scToday(); SC.t0 = Date.now(); tnSave(); fx('🪙', x, WALL - 150, 9, 3); lgStar(); return lgToast('Dziś w skrzyni leży nowa moneta! +1 ⭐', 3600); }
  scAnim(scChest, 'scwob', 900); sfx('muenzen', { v: 0.7 }); lgToast('Skrzynia się błyszczy. Jutro znów będzie w niej nowa moneta.', 3400);
});
if (G.f === 8 || G.f === 9) { secDog(); stage.classList.add('intown'); }
window.__sc = { SC, tk: () => TK, st: () => ST };
