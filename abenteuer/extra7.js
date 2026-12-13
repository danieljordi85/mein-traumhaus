'use strict';
// ---------- Esstisch: Tisch decken (zählen) ----------
// Der Teller ist ein leerer Teller (das Zeichen 🍽️ hatte schon Gabel und Messer daneben); 🍴 zeigt Gabel und Messer, also heisst es Besteck
const TB_ITEMS = [['Teller', '<i class="tb-pl"></i>', 'einen Teller'], ['Becher', '🥤', 'einen Becher'], ['Besteck', '🍴', 'Gabel und Messer']];
const tbv = xView('tbv', '<div class="tb-msg"></div><div class="tb-table"></div><div class="tb-stack"></div><div class="tb-ok">✓<small>Fertig</small></div><div class="tb-back">↩<small>Eins zurück</small></div>'); let TB = null;
function tbStep() {
  const it = TB_ITEMS[TB.step]; TB.count = 0;
  const g = TB.n - 4, who = '<span class="tb-who">👩 👨 👦 👧' + (g ? ' <i>+</i> ' + Array(g).fill('🧒').join(' ') : '') + '</span>';
  const tbSay = (TB.step === 2 ? 'Lege' : 'Stelle') + ' für jeden ' + it[2] + ' hin!'; tbv.querySelector('.tb-msg').innerHTML = 'Heute essen am Tisch: ' + who + `<br>${TB.step === 2 ? 'Lege' : 'Stelle'} für jeden <b>${it[2]}</b> hin!`;
  const tbMe = TB, tbGo = () => { if (TB === tbMe && XO === 'table' && typeof voPlay === 'function') voPlay(tbSay); }; if (typeof voAfter === 'function') voAfter(tbGo, 500); else setTimeout(tbGo, 500);   /* Anweisung vorlesen (Clip kommt mit texte14) */
  const st = tbv.querySelector('.tb-stack'); st.innerHTML = it[1]; st.classList.remove('pop'); void st.offsetWidth; st.classList.add('pop');
}
function tbStart() {
  TB = { n: 4 + Math.floor(Math.random() * 5), step: 0, count: 0, placed: [] }; tbv.querySelector('.tb-table').innerHTML = ''; tbStep();
}
tbv.querySelector('.tb-stack').addEventListener('pointerdown', (e) => {
  e.stopPropagation(); if (!TB || TB.lock || TB.count >= 8) return; const it = TB_ITEMS[TB.step], k = TB.count++;
  const el = $('div', 'tb-it', tbv.querySelector('.tb-table')); el.innerHTML = it[1]; el.style.left = 40 + k * 86 + 'px'; el.style.top = 26 + TB.step * 92 + 'px'; TB.placed.push(el); tone(660 + k * 60, 0.1, 'sine', 0.09);
});
tbv.querySelector('.tb-back').addEventListener('pointerdown', (e) => { e.stopPropagation(); if (!TB || TB.lock || !TB.count) return; TB.count--; TB.placed.pop().remove(); tone(440, 0.08, 'sine', 0.06); });
tbv.querySelector('.tb-ok').addEventListener('pointerdown', (e) => {
  e.stopPropagation(); if (!TB || TB.lock) return; const msg = tbv.querySelector('.tb-msg');
  if (TB.count !== TB.n) { { const w = tbv.querySelector('.tb-who'); msg.innerHTML = `Das sind <b>${TB.count}</b>. Zähl die Leute nochmal: ` + (w ? w.outerHTML : TB.n); } tone(220, 0.2, 'triangle', 0.08); return; }
  tone(784, 0.12, 'sine', 0.1); tone(1047, 0.2, 'sine', 0.1, 0.1);
  if (++TB.step < TB_ITEMS.length) return tbStep();
  TB.lock = true; msg.textContent = 'Der Tisch ist gedeckt! Guten Appetit! ⭐⭐⭐'; addStars(3, tbv, tbv.querySelector('.xv-stars'));
  const me = TB; setTimeout(() => { if (TB === me && XO === 'table') tbStart(); }, 3600);
});
(SPR.dining_table || []).forEach((d) => { d.dataset.act = 'table'; });
ACT.table = (x) => walkTo(x - 200, 700, () => xOpen('table', tbv, x, tbStart));

// ---------- Sticker-Album: für jede geschaffte Sache ein Sticker ----------
const STK = [['cook', '🍰', 'Backen'], ['aqua', '🐠', 'Fische'], ['fridge', '🧃', 'Kühlschrank'], ['table', '🍽️', 'Tisch decken'], ['books', '📖', 'Geschichte'], ['teeth', '🪥', 'Zähne'], ['wash', '👕', 'Wäsche'], ['drawer', '🧦', 'Kommode'], ['makeup', '💄', 'Schminken'], ['learn', '✏️', 'Schreibtisch'], ['piano', '🎹', 'Klavier'], ['toys', '🧸', 'Paare'], ['dolls', '🏠', 'Puppenhaus'], ['logic', '🧩', 'Rätsel'], ['water', '🌷', 'Blumen']];
let STG = {}; try { STG = JSON.parse(localStorage.getItem('tha_stick') || '{}'); } catch (_) {}
const skBtn = $('div', '', stage); skBtn.id = 'stickbtn'; skBtn.textContent = '📒'; skBtn.dataset.act = 'album'; skBtn.dataset.x = 0;
const skv = xView('skv', '<div class="sh-title sk-title"></div><div class="sk-grid"></div>');
function skDraw() {
  const n = STK.filter((s) => STG[s[0]]).length; skv.querySelector('.sk-title').textContent = 'Mein Sticker-Album: ' + n + ' von ' + STK.length;
  const g = skv.querySelector('.sk-grid'); g.innerHTML = '';
  STK.forEach(([k, ic, name]) => { const c = $('div', 'sk-cell' + (STG[k] ? ' got' : ''), g); c.innerHTML = `<span>${STG[k] ? ic : '❔'}</span><small>${name}</small>`; });
}
ACT.album = () => { if (G.use || G.sit) return; XO = 'album'; xStars(skv.querySelector('.xv-stars')); skDraw(); skv.classList.add('on'); tone(880, 0.08, 'sine', 0.07); };
const STK_ON = false;   // Daniel 10.12.: die Sticker haben keinen Sinn. Keine Meldung mehr, das Album 📒 zeigt nur noch das Natur-Buch.
let skLast = doneCount;   // hängt an allem Fertigen, nicht mehr an den Sternen
setInterval(() => {
  if (!STK_ON) return;
  if (doneCount <= skLast) { skLast = doneCount; return; }
  skLast = doneCount; const where = CK ? 'cook' : LN ? 'learn' : CU ? 'piano' : TY ? 'toys' : XO; if (!where || STG[where] || !STK.some((s) => s[0] === where)) return;
  STG[where] = 1; try { localStorage.setItem('tha_stick', JSON.stringify(STG)); } catch (_) {}
  const s = STK.find((s) => s[0] === where);
  setTimeout(() => { qToast.textContent = 'Neuer Sticker: ' + s[1] + ' ' + s[2] + '!'; qToast.classList.add('on'); calmTone(); setTimeout(() => qToast.classList.remove('on'), 3000); skBtn.classList.remove('pop'); void skBtn.offsetWidth; skBtn.classList.add('pop'); }, 5200);
}, 450);
window.__x7 = { tb: () => TB, STG: () => STG };
