'use strict';
// ---------- Familie im Haus: Mama, Papa, Bruder. Antippen = kleiner Wunsch zum Lesen. Erfüllt = 1 Stern extra. ----------
const NPC = {
  mom: { name: 'Mama', img: 'n_mom', f: 0, x: 1740, h: 400, q: [['Backst du einen Kuchen für uns?', 'cook', '🍰'], ['Fütterst du bitte die Fische?', 'aqua', '🐠'], ['Räumst du die Kommode auf?', 'drawer', '🧦'], ['Putzt du dir die Zähne?', 'teeth', '🪥']] },
  dad: { name: 'Papa', img: 'n_dad', f: 0, x: 6900, h: 415, q: [['Liest du eine Geschichte im Bücherregal?', 'books', '📖'], ['Holst du etwas aus dem Kühlschrank?', 'fridge', '🧃'], ['Hilfst du bei der Wäsche?', 'wash', '👕']] },
  boy: { name: 'Dein Bruder', img: 'n_boy', f: 2, x: 2400, h: 350, q: [['Spielst du ein Lied am Klavier?', 'piano', '🎹'], ['Spielen wir Paare suchen?', 'toys', '🧸'], ['Löst du die Rätsel im Baumhaus?', 'logic', '🧩'], ['Lernst du am Schreibtisch?', 'learn', '✏️']] },
};
let QS = {}; try { QS = JSON.parse(localStorage.getItem('th_quests') || '{}'); } catch (_) {}
const qSave = () => { try { localStorage.setItem('th_quests', JSON.stringify(QS)); } catch (_) {} };
const qToast = $('div', '', stage); qToast.id = 'qtoast';
let sayEl = null, sayT = 0;
function npcSay(n, text, head) {
  if (sayEl) sayEl.remove(); clearTimeout(sayT);
  sayEl = $('div', 'npc-say', floors[n.f]); sayEl.innerHTML = '<small>' + head + '</small>' + text;
  sayEl.style.left = n.x + 'px'; sayEl.style.top = WALL + 40 - n.h - 150 + 'px';
  sayT = setTimeout(() => { if (sayEl) { sayEl.remove(); sayEl = null; } }, 6000);
}
Object.keys(NPC).forEach((k) => {
  const n = NPC[k]; n.el = sp(n.f, n.img, n.x, WALL + 40, n.h, { act: 'npc', cls: 'npc' }); n.el.dataset.npc = k;
  n.bub = $('div', 'npc-b', n.el); n.i = (QS[k] && QS[k].i) || 0; n.on = !!(QS[k] && QS[k].on);
  n.bub.textContent = n.on ? n.q[n.i % n.q.length][2] : '💬';
});
ACT.npc = (x, el) => {
  const k = el.dataset.npc, n = NPC[k], q = n.q[n.i % n.q.length];
  walkTo(x - 150, 690, () => {
    G.face = 1; n.on = true; QS[k] = { i: n.i, on: true }; qSave(); n.bub.textContent = q[2];
    npcSay(n, q[0], n.name + ' fragt:'); setTimeout(() => voPlay(q[0]), 350); tone(784, 0.1, 'sine', 0.07); tone(988, 0.14, 'sine', 0.07, 0.11); fx('💗', x, WALL - n.h + 60, n.f, 1);
  });
};
// Stern dazugekommen? Dann schauen, in welcher Nahansicht, und passende Wünsche erfüllen.
let qLast = starCount;
setInterval(() => {
  if (starCount <= qLast) { qLast = starCount; return; }
  const where = CK ? 'cook' : LN ? 'learn' : CU ? 'piano' : TY ? 'toys' : XO; qLast = starCount; if (!where) return;
  Object.keys(NPC).forEach((k) => {
    const n = NPC[k], q = n.q[n.i % n.q.length]; if (!n.on || q[1] !== where) return;
    n.on = false; n.i++; QS[k] = { i: n.i, on: false }; qSave(); n.bub.textContent = '💬';
    starCount += 1; qLast = starCount; try { localStorage.setItem('th_probe_stars', starCount); } catch (_) {}
    document.querySelectorAll('.xv-stars,.cstars').forEach((e) => { if (/^⭐ \d+$/.test(e.textContent)) e.textContent = '⭐ ' + starCount; });
    setTimeout(() => { qToast.textContent = n.name + ' freut sich! +1 ⭐'; qToast.classList.add('on'); tone(1319, 0.12, 'sine', 0.08); tone(1760, 0.3, 'sine', 0.08, 0.13); setTimeout(() => qToast.classList.remove('on'), 3200); }, 1600);
  });
}, 400);
window.__x5 = { NPC };
