'use strict';
// ---------- Stadt, Teil 2: Laden (Stockwerk 6) ----------
// Mama gibt einen Einkaufszettel mit (lesen, Zahlwörter). Am Regal die Sachen in den Korb legen, an der Kasse
// zusammenzählen und passend in Franken bezahlen (bis 20). Zu Hause kommen die Einkäufe in den Kühlschrank.
const SH = [ // [eins, Mehrzahl oder null, Preis, kurzer Name]
  ['jabłko', 'jabłka', 1, 'Jabłko'], ['banan', 'banany', 1, 'Banan'], ['mleko', null, 2, 'Mleko'], ['chleb', null, 4, 'Chleb'],
  ['ser', null, 7, 'Ser'], ['opakowanie jajek', null, 6, 'Jajka'], ['marchewka', 'marchewki', 1, 'Marchewka'], ['pomidor', 'pomidory', 2, 'Pomidor'],
  ['masło', null, 4, 'Masło'], ['jogurt', 'jogurty', 3, 'Jogurt'], ['czekolada', null, 3, 'Czekolada'], ['sok pomarańczowy', null, 5, 'Sok'],
  ['paczka makaronu', null, 3, 'Makaron'], ['koszyk truskawek', null, 6, 'Truskawki'], ['ogórek', 'ogórki', 2, 'Ogórek'], ['słoik miodu', null, 9, 'Miód'],
];
const SH_W = ['', 'ein', 'zwei', 'drei', 'vier'];
if (!TN.shop) TN.shop = { list: null, bk: {}, bag: null, n: 0 };
const SS = TN.shop;
const shLine = ([id, n]) => (n === 1 ? SH[id][0] : n + ' ' + SH[id][1]);
const shSum = (l) => l.reduce((s, [id, n]) => s + SH[id][2] * n, 0);
function shNew() {
  const lv = RW.lv(), cnt = SS.n < 2 && lv < 3 ? 3 : 4, maxN = SS.n < 3 && lv < 3 ? 3 : 4;
  for (let tries = 0; tries < 200; tries++) {
    const ids = new Set(); while (ids.size < cnt) ids.add(rnd(16));
    const l = [...ids].map((id) => [id, SH[id][1] ? 1 + rnd(maxN) : 1]);
    const tot = shSum(l); if (tot > 24 + lv * 6 || tot < 8 + lv * 2 || !l.some((x) => x[1] > 1)) continue;
    SS.list = l; SS.bk = {}; tnSave(); return;
  }
  SS.list = [[0, 2], [2, 1], [3, 1]]; SS.bk = {}; tnSave();
}
const shOk = () => SS.list && SS.list.every(([id, n]) => (SS.bk[id] || 0) === n) && Object.keys(SS.bk).every((id) => !SS.bk[id] || SS.list.some((x) => x[0] === +id));
const shCount = () => Object.values(SS.bk).reduce((a, b) => a + b, 0);

// ===== Raum =====
tnHot(6, 30, 20, 1090, 525, 'shelf', 600);
tnHot(6, 1182, 20, 1090, 525, 'shelf', 1400);
/* Ausgang als Türe in der Seitenwand am Raumrand (Tester Runde 23: eine frei stehende Glastüre vor Bett, Fenster oder Vitrine wirkt falsch).
   Am Rand liegt ein Streifen Seitenwand im Schatten, darin ein Türrahmen mit hellem Blick nach draussen. Antippbar ist nur die Türöffnung. */
function plExit(f, right, cam, act, dx, slim) {   /* slim: schmal, wenn gleich daneben etwas Wichtiges steht (Feuerwehr: die Rutschstange) */
  const W = 132, w = $('div', 'pl-exit' + (right ? ' r' : '') + (slim ? ' slim' : ''), floors[f]); w.style.left = (right ? maxX(f) - W : (cam || 0)) + 'px';
  w.innerHTML = '<i class="pe-wall"></i><i class="pe-light"></i><i class="pe-frame"></i><i class="pe-out"></i><i class="pe-step"></i>';
  const t = $('div', 'pl-door pe-tap', w); t.dataset.act = act || 'town2'; t.dataset.x = dx; return t;
}
const shSign = plExit(6, false, 0, 'town2', 76);
const shBasket = sp(6, 'shop_basket', 420, WALL + 118, 150, { act: 'shelf' }); shBasket.dataset.x = 600;
const shBadge = $('div', 'sh-badge', shBasket);
const SHL = { f: 6, x: 1800, h: 400 };
sp(6, 'shop_lady', 1800, WALL + 40, 400, { act: 'kasse', z: 600, cls: 'npc' }).dataset.x = 1500;
sp(6, 'shop_desk', 1770, WALL + 128, 300, { act: 'kasse', z: 720 }).dataset.x = 1500;
const shSay = (t) => npcSay(SHL, t, 'Pani Cukierek');
// Zettel-Knopf und Tasche
const ldBtn = $('div', 'sh-listbtn', stage); ldBtn.innerHTML = '<span>📝</span><small>Lista</small>';
ldBtn.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (XO || G.busy) return; shNote(G.x); });
// Die Tasche hängt an der Figur selbst (in ihrer Hand): sie bewegt, dreht und verkleinert sich mit ihr.
const shBag = $('div', 'sh-bag', gin); shBag.innerHTML = '<svg viewBox="0 0 60 84" width="60" height="84"><path d="M20 30C20 4 40 4 40 30" fill="none" stroke="#c9952f" stroke-width="3.6" stroke-linecap="round"/><rect x="33" y="13" width="9" height="28" rx="4.5" fill="#e8b96a" stroke="#b9812f" stroke-width="1.2" transform="rotate(16 37 27)"/><path d="M15 33q-5-13 5-15q3 8-1 15z" fill="#58b86a"/><path d="M22 33q-2-15 8-14q1 9-4 14z" fill="#7ccf7f"/><path d="M6 30H54L50 82H10Z" fill="#ff8fc0"/><path d="M6 30H54L53 40H7Z" fill="#ffb9da"/><path d="M44 30H54L50 82H42Z" fill="#e85c9c" opacity=".5"/><path d="M30 70c-14-9-11-20-4-20c3 0 4 2 4 4c0-2 1-4 4-4c7 0 10 11-4 20z" fill="#fff"/></svg>';
function shHud() {
  ldBtn.style.display = G.f === 6 && SS.list && !SS.bag && !XO ? 'flex' : 'none';
  shBadge.textContent = shCount() || ''; shBadge.style.display = shCount() && !SS.bag ? 'flex' : 'none';
  const fr = SPR.fridge && SPR.fridge[0]; if (fr) fr.classList.toggle('sh-want', !!SS.bag && G.f === 0);
}
(function bagLoop() {
  // Hand der Figur (gemessen, in Figur-Massen): stehend links im Bild 67 / 170 über den Füssen, im Gehen vorne 82 / 170
  if (SS.bag && !G.sit && !tnSeat) { const wk = shown !== 'girl_1'; shBag.style.display = 'block'; shBag.style.left = (wk ? 82 : 67) - 30 + 'px'; shBag.style.bottom = '97px'; if (shBag.classList.contains('walk') !== wk) shBag.classList.toggle('walk', wk); }
  else shBag.style.display = 'none';
  requestAnimationFrame(bagLoop);
})();
setInterval(shHud, 300);

TNPL.shop = () => {
  const fresh = !SS.list && !SS.bag; if (fresh) shNew();
  tnGo(6, 300, () => {
    if (SS.bag) { lgToast('Zakupy już zrobione. Zanieś torbę do domu i włóż wszystko do lodówki.', 3800); return; }
    setTimeout(() => shNote(300, fresh), 350);
  });
};

// ===== Einkaufszettel =====
const snv = xView('snv', '<div class="sn-card"><div class="sn-head">🧾 Lista zakupów</div><div class="sn-sub"></div><div class="sn-lines"></div><div class="sn-go">Zaczynamy! ➜</div></div><img class="sn-mom" src="img/n_mom.webp">');
snv.querySelector('.sn-go').addEventListener('pointerdown', (e) => { e.stopPropagation(); closeX(); });
const shLinesHtml = () => SS.list.map((x) => '<div><img src="img/sh_' + x[0] + '.webp" style="height:1.5em;vertical-align:middle;margin-right:8px">' + shLine(x) + '</div>').join('');
function shNote(x, fresh) {
  if (!SS.list) return;
  xOpen('shnote', snv, x, () => {
    snv.querySelector('.sn-sub').textContent = fresh ? 'Dziś kupujesz:' : 'To jest na twojej liście:'   /* nicht mehr "Mama sagt": Mama ruft vielleicht gerade etwas anderes (Bäcker), Blindtest 3: "von zu Hause" stimmte nicht, wenn zu Hause niemand einen Zettel gab */;
    snv.querySelector('.sn-lines').innerHTML = shLinesHtml(); tone(880, 0.1, 'sine', 0.06);
  });
}

// ===== Regal =====
const ldv = xView('ldv', '<div class="sh-title ldv-title"></div><div class="ldv-note"><b>🧾 Lista</b><div class="ldv-lines"></div></div><div class="ldv-grid"></div><div class="ldv-bar"><img class="ldv-bimg" src="img/shop_basket.webp"><div class="ldv-items"></div><div class="ldv-go">Do kasy ➜</div></div>');
const shGrid = ldv.querySelector('.ldv-grid'), shItems = ldv.querySelector('.ldv-items');
SH.forEach((p, id) => {
  const c = $('div', 'ldv-c', shGrid); c.innerHTML = `<img src="img/sh_${id}.webp"><div class="ldv-tag"><b>${p[3]}</b> ${p[2]} zł</div>`;
  c.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    if (shCount() >= 14) { ldv.querySelector('.ldv-title').textContent = 'Twój koszyk jest pełny!'; tone(220, 0.2, 'triangle', 0.08); return; }
    SS.bk[id] = (SS.bk[id] || 0) + 1; tnSave(); sfx('korb');
    c.classList.remove('pick'); void c.offsetWidth; c.classList.add('pick'); shBar(id);
  });
});
function shBar(pop) {
  shItems.innerHTML = '';
  Object.keys(SS.bk).forEach((id) => {
    if (!SS.bk[id]) return;
    const b = $('div', 'ldv-it' + (+id === pop ? ' pop' : ''), shItems); b.innerHTML = `<img src="img/sh_${id}.webp"><i>${SS.bk[id]}</i>`;
    b.addEventListener('pointerdown', (e) => { e.stopPropagation(); SS.bk[id]--; if (!SS.bk[id]) delete SS.bk[id]; tnSave(); sfx('korb', { v: 0.7 }); shBar(); });
  });
  if (!shCount()) shItems.innerHTML = '<span class="ldv-empty">Koszyk jest pusty. Dotknij czegoś u góry.</span>';
}
ldv.querySelector('.ldv-go').addEventListener('pointerdown', (e) => { e.stopPropagation(); closeX(); setTimeout(() => ACT.kasse(1500), 500); });
ACT.shelf = (x) => walkTo(Math.max(200, Math.min(1380, x)), 690, () => {
  if (SS.bag) { lgToast('Masz już wszystko. Zanieś torbę do domu i włóż wszystko do lodówki.', 3600); return; }
  if (!SS.list) shNew();
  xOpen('shelf', ldv, G.x, () => { ldv.querySelector('.ldv-title').textContent = 'Popatrz na listę. Włóż wszystko do koszyka.'; ldv.querySelector('.ldv-lines').innerHTML = shLinesHtml(); shBar(); });
});

// ===== Kasse =====
const kav = xView('kav', '<img class="ka-lady" src="img/shop_lady.webp"><div class="ka-say"></div><div class="ka-bill"></div><div class="ka-opts"></div>' +
  '<div class="ka-pay"><div class="ka-tray"><small>Talerzyk</small><div class="ka-on"></div><b class="ka-sum"></b></div><div class="ka-purse"></div><div class="ka-ok">Zapłać ✔</div></div>');
const kaQ = (s) => kav.querySelector(s), KA_M = [1, 2, 5, 10, 20];
let KA = null;
KA_M.forEach((m) => {
  const b = $('div', 'ka-m m' + m, kaQ('.ka-purse')); b.innerHTML = m + '<small>zł</small>';
  b.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (!KA || KA.ph !== 1 || KA.on.length >= 7) return; KA.on.push(m); sfx('muenze'); kaTray(); });
});
function kaTray() {
  const o = kaQ('.ka-on'); o.innerHTML = '';
  KA.on.forEach((m, i) => { const b = $('div', 'ka-m m' + m, o); b.innerHTML = m + '<small>zł</small>'; b.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (KA.ph !== 1) return; KA.on.splice(i, 1); sfx('muenze', { v: 0.7 }); kaTray(); }); });
  { const w = [...o.children].reduce((a, b) => a + b.offsetWidth - 12, 0); o.style.transform = w > 480 ? `scale(${480 / w})` : ''; }   // viele Noten: alles etwas kleiner, damit es auf den Teller passt
  kaQ('.ka-sum').textContent = KA.miss >= 2 ? '= ' + KA.on.reduce((a, b) => a + b, 0) + ' zł' : '';
}
kaQ('.ka-ok').addEventListener('pointerdown', (e) => {
  e.stopPropagation(); if (!KA || KA.ph !== 1) return;
  const s = KA.on.reduce((a, b) => a + b, 0);
  if (s !== KA.tot) {
    KA.miss++; kaQ('.ka-say').textContent = !s ? 'Połóż pieniądze na talerzyku. To kosztuje ' + KA.tot + ' zł.' : s < KA.tot ? 'To jeszcze za mało. To kosztuje ' + KA.tot + ' zł.' : 'To za dużo. Zabierz trochę. To kosztuje ' + KA.tot + ' zł.';
    const t = kaQ('.ka-tray'); t.classList.remove('no'); void t.offsetWidth; t.classList.add('no'); tone(220, 0.2, 'triangle', 0.08); kaTray(); return;
  }
  KA.ph = 2; sfx('kasse'); calmTone();
  kaQ('.ka-say').textContent = 'Dokładnie tyle! Dziękuję bardzo. Proszę, oto twoja torba. 🛍️'; addStars(3, kav, kav.querySelector('.xv-stars'));
  SS.bag = SS.list; SS.list = null; SS.bk = {}; SS.n++; tnSave();
  const me = KA; setTimeout(() => { if (KA !== me || XO !== 'kasse') return; closeX(); setTimeout(() => { shSay('Zanieś wszystko ostrożnie do domu. I prosto do lodówki!'); walkTo(1385, 716, () => { G.face = 1; }); }, 700); }, 2600);
});
function kaStart() {
  const tot = shSum(SS.list); KA = { ph: 0, tot, on: [], miss: 0 };
  kaQ('.ka-bill').innerHTML = '<b>🧾 Paragon</b>' + SS.list.map(([id, n]) => `<div><img src="img/sh_${id}.webp"><span>${n} × ${SH[id][3]}</span><i>${n > 1 ? n + ' · ' + SH[id][2] + '<em> = ' + SH[id][2] * n + '</em>' : SH[id][2]} zł</i></div>`).join('') + '<div class="ka-tot"><span>Razem</span><i>? zł</i></div>';
  kaQ('.ka-say').textContent = 'Wszystko jest! Ile to kosztuje razem? Wpisz liczbę.';
  const c = kaQ('.ka-opts'); c.innerHTML = ''; c.style.display = 'flex'; kaQ('.ka-pay').style.display = 'none';
  kaQ('.ka-bill').classList.remove('help'); RW.pad(c, { num: tot }, () => {   // die Summe selber eintippen
    if (KA.ph !== 0) return; ding(); kaQ('.ka-tot i').textContent = tot + ' zł';
    setTimeout(() => { if (!KA || KA.tot !== tot || KA.ph !== 0) return; KA.ph = 1; c.style.display = 'none'; kaQ('.ka-pay').style.display = 'block'; kaTray(); kaQ('.ka-say').textContent = 'Brawo! Teraz połóż pieniądze na talerzyku. To kosztuje ' + tot + ' zł.'; }, 900);
  }, () => { kaQ('.ka-bill').classList.add('help'); tone(220, 0.2, 'triangle', 0.08); kaQ('.ka-say').textContent = 'Prawie! Dodaj jeszcze raz wszystkie ceny.'; });
}
ACT.kasse = (x) => walkTo(1500, 700, () => {
  G.face = 1; tone(990, 0.1, 'sine', 0.06);
  if (SS.bag) return shSay('Już zapłaciłaś. Zanieś wszystko do domu!');
  if (!SS.list) return shSay('Dzień dobry! Dziś niczego nie potrzebujesz. Wróć niedługo!');
  if (!shCount()) return shSay('Dzień dobry! Twój koszyk jest jeszcze pusty. Weź rzeczy z półki.');
  if (!shOk()) return shSay('Hm, coś się jeszcze nie zgadza. Popatrz jeszcze raz uważnie na listę.');
  xOpen('kasse', kav, 1600, kaStart);
});

// ===== Zu Hause: Einkäufe in den Kühlschrank =====
const shFridge0 = ACT.fridge;
ACT.fridge = (x, el) => {
  if (!SS.bag) return shFridge0(x, el);
  walkTo(x + 190, 700, () => {
    G.face = -1; const bag = SS.bag; SS.bag = null; tnSave(); shHud();
    let k = 0; bag.forEach(([id, n]) => { for (let j = 0; j < n; j++) { const d = k++ * 260;
      setTimeout(() => { const im = $('img', 'sh-fly', floors[0]); im.src = 'img/sh_' + id + '.webp'; im.style.left = G.x - 40 + 'px'; im.style.top = G.y - 190 + 'px'; sfx('korb', { v: 0.8 });
        requestAnimationFrame(() => requestAnimationFrame(() => { im.style.left = x - 30 + 'px'; im.style.top = WALL - 250 + 'px'; im.style.transform = 'scale(.45)'; im.style.opacity = 0.2; })); setTimeout(() => im.remove(), 750); }, d); } });
    setTimeout(() => {
      lgStar(); lgToast('Wszystko jest w lodówce. Udane zakupy! +1 ⭐', 3600); fx('💗', x, WALL - 300, 0, 4);
      if (typeof NPC !== 'undefined' && NPC.mom && typeof npcSay === 'function') setTimeout(() => npcSay(NPC.mom, 'Dziękuję za zakupy! Bardzo mi pomagasz.', 'Mama'), 900);
    }, k * 260 + 500);
  });
};
window.__sh = { SS, shNew, shOk, ka: () => KA };
