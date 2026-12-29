'use strict';
// ---------- Kleiderschrank: Looks und Farben in Ruhe anprobieren (grosse Vorschau links), erst der grüne Knopf zieht es an ----------
// ---------- Kaufen mit Sternen: Gekauftes steht in th_own, die Sterne sind danach weg ----------
let OWN = null; try { OWN = JSON.parse(localStorage.getItem('thpa_own') || 'null'); } catch (_) {}
const ownFirst = !OWN; if (!OWN) OWN = {};
const ownSave = () => { try { localStorage.setItem('thpa_own', JSON.stringify(OWN)); } catch (_) {} };
const ownHas = (k, price) => !price || !!OWN[k];
function ownBuy(k, price, starEl) {   // true = gekauft
  if (starCount < price) return false;
  starCount -= price; try { localStorage.setItem('thpa_probe_stars', starCount); } catch (_) {} OWN[k] = 1; ownSave();
  if (starEl) xStars(starEl); [784, 1047, 1319, 1568].forEach((q, i) => tone(q, 0.18, 'triangle', 0.11, i * 0.09)); return true;
}
if (ownFirst) { OWN['o' + OUT] = 1; ownSave(); }   // was sie schon trägt, gehört ihr
// Die zwei Grundkleider sind gratis; das zur Jahreszeit passende steht zuerst
const WD = [...(BASE_OUT === '4' ? [['4', 'Sukienka z dzianiny', 0, 'girl_1_o4'], ['1', 'Kurtka dżinsowa', 0, 'girl_1']] : [['1', 'Kurtka dżinsowa', 0, 'girl_1'], ['4', 'Sukienka z dzianiny', 0, 'girl_1_o4']]), ['0', 'Piżama', 0, 'girl_1_o0'], ['7', 'Bluza z kapturem', 3, 'girl_1_o7'],   /* den Pyjama hat sie schon (sie trägt ihn jede Nacht), er kostet nichts */
  ['6', 'Strój sportowy', 6, 'girl_1_o6'], ['3', 'Ogrodniczki', 8, 'girl_1_o3'], ['8', 'Na luzie', 10, 'girl_1_o8'], ['5', 'Letnia sukienka', 15, 'girl_1_o5'], ['2', 'Suknia balowa', 25, 'girl_1_o2']].filter((w) => MAN[w[3]]);
const wdv = xView('wdv', '<div class="wd-msg"></div><div class="wd-prev"><div class="wd-fig"><img class="wd-b"><img class="wd-h"><img class="wd-c"></div></div><div class="wd-row"></div><div class="wd-lab">Kolor:</div><div class="wd-cols"></div><div class="wd-ok">✓<small>Gotowe</small></div>');
function wdShow(text) { closeX(); setTimeout(() => { lgToast(text, 3400); for (let i = 0; i < 4; i++) setTimeout(() => fx('✨', G.x + (i - 1.5) * 50, G.y - 150 - (i % 2) * 120, G.f, 1), i * 200); tone(1047, 0.12, 'sine', 0.08); tone(1568, 0.25, 'sine', 0.08, 0.12); }, 650); }
let wdSel = OUT, wdCol = 0, wdAcc = null;
const WD_H = 560;   // Höhe der Figur in der Vorschau
function wdPrev() {   // Vorschau: gewählter Look mit gewählter Farbe, dazu ihre Haarfarbe und ihr Zubehör
  const [, , , img] = WD.find((w) => w[0] === wdSel), m = MAN[img], fig = wdv.querySelector('.wd-fig'), w = WD_H * m.w / m.h;
  fig.style.width = w + 'px'; fig.style.height = WD_H + 'px';
  const b = fig.querySelector('.wd-b'), h = fig.querySelector('.wd-h'), c = fig.querySelector('.wd-c');
  b.src = 'img/' + img + '.webp';
  const hi = MKS.hair || 0; h.style.display = hi ? 'block' : 'none'; if (hi) { h.src = 'img/h/' + img + '.webp'; h.style.filter = MK.hair[2][hi - 1][0]; }
  c.style.display = wdCol ? 'block' : 'none'; if (wdCol) { c.src = 'img/c/' + img + '.webp'; c.style.filter = cloF(wdCol); }
  if (typeof accMake === 'function') { if (!wdAcc) wdAcc = accMake(fig); accPut(wdAcc, 0, 0, w, WD_H, accAny() ? HEADS[img] : null, 'girl_1'); }
  // Farbknöpfe in den Farben dieses Looks (der Pyjama hat keine Farbwahl: rosa auf rosa Möbeln lässt sich nicht sauber umfärben)
  const hasCol = !!CLO_BASE[wdSel]; if (!hasCol) wdCol = 0; wdv.classList.toggle('nocol', !hasCol); c.style.display = wdCol ? 'block' : 'none';
  wdv.querySelectorAll('.wd-col').forEach((s, i) => { s.classList.toggle('sel', i === wdCol); s.firstChild.style.background = CLO_BASE[wdSel]; s.firstChild.style.filter = cloF(i); });
  wdv.querySelectorAll('.wd-card').forEach((x) => x.classList.toggle('sel', x.dataset.id === wdSel));
  const ok = wdv.querySelector('.wd-ok'), changed = wdSel !== OUT || wdCol !== cloIdx(), need = WD.find((w) => w[0] === wdSel)[2], mine = ownHas('o' + wdSel, need), can = starCount >= need;
  ok.classList.toggle('go', changed && (mine || can)); ok.classList.toggle('no', !mine && !can); ok.firstChild.textContent = mine ? '✓' : can ? '🛍️' : '🔒';
  ok.lastChild.textContent = !mine ? (can ? 'Kup za ' + need + ' ⭐' : 'Zbierz jeszcze ' + (need - starCount) + ' ⭐') : changed ? 'Załóż' : 'Gotowe';
}
function wdCur() { const has = (o) => WD.some((w) => w[0] === o); if (has(OUT)) return OUT; let o = null; try { o = localStorage.getItem('thpa_outfit'); } catch (_) {} return has(o) ? o : WD[0][0]; }   // was sie drinnen trägt (trägt sie gerade den Mantel: ihr gespeichertes Kleid)
function wdStart() {
  const row = wdv.querySelector('.wd-row'), msg = wdv.querySelector('.wd-msg'), cols = wdv.querySelector('.wd-cols'); row.innerHTML = ''; cols.innerHTML = '';
  wdSel = wdCur(); wdCol = cloIdx();   /* trägt sie etwas, das nicht im Schrank hängt (Mantel), startet die Auswahl beim ersten Kleid */ msg.textContent = 'Co dziś założysz?';
  WD.forEach(([id, name, need, img]) => {
    const c = $('div', 'wd-card', row); c.dataset.id = id;
    c.innerHTML = `<div class="wd-pic"><img src="img/${img}.webp"></div><b>${name}</b>` + (ownHas('o' + id, need) ? '<small>masz już</small>' : `<small class="wd-pr">${need} ⭐</small>`);
    c.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      wdSel = id; wdCol = CLO[id] || 0; msg.textContent = ownHas('o' + id, need) ? 'Przymierz! Dotknij zielonego przycisku, żeby założyć ubranie.' : (starCount >= need ? 'Podoba ci się? Kup za gwiazdki!' : 'Masz za mało gwiazdek. Cena: ' + need + ' ⭐. Ty masz: ' + starCount + ' ⭐.'); tone(1047, 0.12, 'sine', 0.09); tone(1319, 0.12, 'sine', 0.09, 0.12); wdPrev();
    });
  });
  CLO_T.forEach((t, i) => {
    const s = $('div', 'wd-col', cols); s.innerHTML = '<i></i>';
    s.addEventListener('pointerdown', (e) => { e.stopPropagation(); wdCol = i; msg.textContent = 'Przymierz! Dotknij zielonego przycisku, żeby założyć ubranie.'; tone(880 + i * 40, 0.12, 'sine', 0.09); wdPrev(); });
  });
  wdPrev();
}
wdv.querySelector('.wd-ok').addEventListener('pointerdown', (e) => {
  e.stopPropagation();
  const need = WD.find((w) => w[0] === wdSel)[2];
  if (!ownHas('o' + wdSel, need)) {   // noch nicht gekauft
    if (!ownBuy('o' + wdSel, need, wdv.querySelector('.xv-stars'))) { tone(220, 0.15, 'square', 0.05); const ok = wdv.querySelector('.wd-ok'); ok.classList.remove('shake'); void ok.offsetWidth; ok.classList.add('shake'); return; }
  }
  if (wdSel === OUT && wdCol === cloIdx()) { closeX(); return; }          // nichts geändert
  if (wdSel === OUT) { cloSet(wdCol); wdShow(wdCol ? 'Popatrz! Twój strój ma nowy kolor.' : 'Popatrz! Twój strój ma znowu taki kolor jak na początku.'); return; }
  // anderer Look: Farbe und Look merken und gleich hier umziehen, ohne neu zu laden (Daniel 29.12.2026: sie soll bleiben, wo sie ist)
  CLO[wdSel] = wdCol; try { localStorage.setItem('thpa_clo', JSON.stringify(CLO)); localStorage.setItem('thpa_outfit', wdSel); } catch (_) {}
  tone(1047, 0.12, 'sine', 0.09); tone(1319, 0.12, 'sine', 0.09, 0.12); tone(1568, 0.25, 'sine', 0.09, 0.24);
  save(); const neu = wdSel; closeX();
  window.__x20.wear(neu).then(() => { for (let i = 0; i < 4; i++) setTimeout(() => fx('✨', G.x + (i - 1.5) * 50, G.y - 150 - (i % 2) * 120, G.f, 1), i * 200); });
});
ACT.outfit = (x) => walkTo(x + 150, 700, () => xOpen('outfit', wdv, x, wdStart));
window.__x4 = { WD };
