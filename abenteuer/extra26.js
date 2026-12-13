'use strict';
// ---------- Verbesserungen aus dem Spieltest vom 9.12.2026 ----------

// ===== Nahansichten (Herd, Schreibtisch, Klavier) zeigen den Look, den sie gerade trägt: Kleid, Kleiderfarbe und Haarfarbe =====
const CUD = [];
function cudMake(im, base, fr) {
  const o = { im, base, fr, nm: base };
  ['h', 'c'].forEach((k) => {
    const e = document.createElement('img'); e.className = im.className.replace(/\bcur\b/, '').trim() + ' dr-l'; e.style.display = 'none';
    e.addEventListener('error', () => { e.dataset.bad = 1; e.style.display = 'none'; });
    (k === 'h' ? im : o.h).after(e); o[k] = e;
  });
  CUD.push(o); return o;
}
function cudApply() {
  const hi = MKS.hair || 0, ci = cloIdx();
  CUD.forEach((o) => {
    const nm = ON(o.base);
    if (o.nm !== nm) { o.nm = nm; o.im.src = 'img/' + nm + '.webp'; [o.h, o.c].forEach((e) => { e.removeAttribute('src'); delete e.dataset.bad; }); }
    const hs = 'img/h/' + nm + '.webp', cs = 'img/c/' + nm + '.webp';
    if (hi && !o.h.dataset.bad) { if (o.h.getAttribute('src') !== hs) o.h.src = hs; o.h.style.filter = MK.hair[2][hi - 1][0]; }
    if (ci && !o.c.dataset.bad) { if (o.c.getAttribute('src') !== cs) o.c.src = cs; o.c.style.filter = cloF(ci); }
    o.h.style.display = hi && !o.h.dataset.bad ? '' : 'none'; o.c.style.display = ci && !o.c.dataset.bad ? '' : 'none';
  });
}
{
  const a = document.querySelector('.ck-girl'), b = document.querySelector('.ln-girl');
  if (a) cudMake(a, 'u_stove'); if (b) cudMake(b, 'u_desk');
  ['u_piano', 'u_piano_b', 'u_piano_c'].forEach((n, i) => { if (cuFr[i]) cudMake(cuFr[i], n, i); });
  const f0 = cuFrame; cuFrame = function (i) { f0(i); CUD.forEach((o) => { if (o.fr !== undefined) [o.h, o.c].forEach((e) => e.classList.toggle('cur', o.fr === i)); }); };
  const c0 = cloApply; cloApply = function () { c0(); cudApply(); };
  CUD.forEach((o) => { if (o.fr !== undefined) [o.h, o.c].forEach((e) => e.classList.toggle('cur', o.im.classList.contains('cur'))); });
  cudApply();
}

// ===== Stups-Dinge: man sieht und liest kurz, was passiert (nie nur ein Ton) =====
const PK_TXT = { vase: 'Mmm, die Blumen duften fein!', kitchen_counter: 'Ein Muffin für dich. Lecker!', chair: 'Ein gemütlicher Stuhl.', picnic: 'Mmm, süsse Erdbeeren!', x_gifts: 'Die Geschenke sind für Weihnachten!', x_nutcracker: 'Der Nussknacker tanzt!', x_snowman: 'Hallo, Schneemann!', x_reindeer: 'Das Rentier freut sich!', x_canes: 'Zuckerstangen! Mmm!', x_sleigh: 'Der Schlitten ist voller Geschenke!' };
{
  ACT.poke = (x, el) => {
    const nm = Object.keys(SPR).find((k) => (SPR[k] || []).includes(el));
    if (nm === 'doghouse') return pkDogHouse(x, el);
    walkTo(x + (x > G.x ? -120 : 120), 700, () => {
      G.face = x > G.x ? 1 : -1; fx(el.dataset.poke, x, WALL - 220, G.f, 5); tone(1175, 0.18, 'sine', 0.07); tone(1568, 0.25, 'sine', 0.06, 0.1);
      el.classList.remove('boing'); void el.offsetWidth; el.classList.add('boing'); if (PK_TXT[nm]) lgToast(PK_TXT[nm], 2400);
    });
  };
}
// Hundehaus: der Hund läuft hinein, schaut heraus und kommt wieder
let pkDh = 0;
function pkDogHouse(x, el) {
  walkTo(x - 190, 706, () => {
    G.face = 1; el.classList.remove('boing'); void el.offsetWidth; el.classList.add('boing');
    if (D.f !== 0 || (D.goal && D.goal.hide) || pkDh) { fx('🦴', x, WALL - 220, 0, 3); lgToast('Das ist das Haus vom Hund.', 2200); return; }
    pkDh = 1; D.goal = { x: 5990, y: 652, hide: true }; bark(); lgToast('Der Hund zeigt dir sein Haus!', 2600);
    setTimeout(() => { fx('🦴', x, WALL - 220, 0, 3); }, 1600);
    setTimeout(() => { pkDh = 0; if (G.f !== 0 || G.use || (typeof NIGHT !== 'undefined' && NIGHT)) return; if (D.goal && D.goal.hide && D.goal.x === 5990) { D.goal = null; dog.style.opacity = 1; dhDog.style.opacity = 0; bark(); } }, 5200);
  });
}

// ===== Sprechblasen bleiben ganz im Bild (nicht am Rand abgeschnitten) =====
{
  const s0 = npcSay;
  npcSay = function (n, text, head) {
    s0(n, text, head); if (!sayEl) return;
    /* Runde 24: die Blase bleibt auch im Bild, wenn die Kamera danach weiterfährt (Ladenfrau: sie geht nach dem Satz weg, die Blase war rechts abgeschnitten) */
    const el = sayEl, x0 = parseFloat(el.style.left);
    const fit = () => {
      if (sayEl !== el || !el.isConnected) return;
      const lo = Math.max(camX + 190, 190), hi = Math.min(camX + 1024 - 190, maxX(n.f) - 190);
      el.style.left = Math.max(lo, Math.min(hi, x0)) + 'px'; requestAnimationFrame(fit);
    };
    fit(); if (parseFloat(el.style.top) < 8) el.style.top = '8px';
  };
}

// ===== Wasserball: liegt im Winter nicht im Schnee =====
if (typeof WINTER !== 'undefined' && WINTER && typeof ballEl !== 'undefined') ballEl.style.display = 'none';

// ===== Coiffeur: solange noch kein Foto hängt, sagt die Fotowand, wie eines entsteht =====
if (typeof hsRoom === 'function') {
  const h0 = hsRoom;
  hsRoom = function () { h0(); if (!(HH.ph || []).length) $('div', 'hs-empty', hsWall).textContent = 'Frisiere eine Kundin. Dann hängt hier ihr Foto.'; };
  hsRoom();
}
window.__x26 = { CUD, cudApply };

// ===== Schminktisch-Porträt und kleines Porträt oben links tragen das Kleid, das sie gerade anhat (Schicht über der Haar-Schicht) =====
const MKO = { 0: 1, 1: 1, 2: 1, 3: 1, 4: 1, 5: 1, 6: 1, 7: 1, 8: 1 }, MKO_SKIN = { 0: 1, 2: 1, 3: 1, 4: 1, 5: 1, 6: 1, 7: 1, 8: 1 };   // mk_s<N> = Haut und Haar-Reste, werden nicht mitgefärbt
mkFaces.forEach((L) => {
  const a = L.hair2 || L.hair, o = document.createElement('img'), s = document.createElement('img'); o.className = s.className = 'mk-ol'; o.style.display = s.style.display = 'none';
  a.after(s); s.after(o); L.out = o; L.skin = s;   // unten das ganze Bild (ungefärbt), darüber nur das Kleid (wird gefärbt)
});
function mkoApply() {
  const ci = cloIdx(), on = !!MKO[OUT], sk = !!MKO_SKIN[OUT];
  mkFaces.forEach((L) => {
    if (!L.out) return;
    if (on && L.out.dataset.o !== OUT) { L.out.dataset.o = OUT; L.out.src = 'img/mk_o' + OUT + '.webp'; }
    if (sk && L.skin.dataset.o !== OUT) { L.skin.dataset.o = OUT; L.skin.src = 'img/mk_s' + OUT + '.webp'; }
    L.out.style.display = on && ci ? '' : 'none'; L.skin.style.display = sk ? '' : 'none'; L.out.style.filter = on && ci ? cloF(ci) : '';
  });
}
{ const c1 = cloApply; cloApply = function () { c1(); mkoApply(); }; mkoApply(); }

// ===== Gartentüre: offene Glastüre am Ende der Küche. So geht sie durch eine Türe in den Garten, nicht durch die Wand. =====
MAN.gdoor = { w: 454, h: 900, box: [0, 0, 454, 900] };
const GDX = WW - 14;
const gdEl = sp(0, 'gdoor', GDX - 47, WALL + 58, 410, { act: 'gdoor', z: 3 }); gdEl.dataset.x = GDX;
ACT.gdoor = () => { tone(784, 0.1, 'sine', 0.06); if (G.x < WW) walkTo(WW + 240, 705); else walkTo(WW - 250, 700); };
