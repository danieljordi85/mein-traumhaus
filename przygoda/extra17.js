'use strict';
// ---------- Weihnachten: Baum wählen und schmücken, Lichterketten, Deko im Haus und im Garten, Adventskalender ----------
let XM = null; try { XM = JSON.parse(localStorage.getItem('thpa_xmas') || 'null'); } catch (_) {}
if (!XM) XM = {}; XM.orn = XM.orn || []; XM.lt = XM.lt || {}; XM.deco = XM.deco || {}; XM.cal = XM.cal || {}; if (!XM.tree) XM.tree = 1;   // im Winter steht der Baum einfach da (grün, ungeschmückt)
const xmSave = () => { try { localStorage.setItem('thpa_xmas', JSON.stringify(XM)); } catch (_) {} };
const XL = [null, ['#ffe7a0'], ['#ff4d5e', '#ffd84a', '#4fd66b', '#4aa8ff', '#ff7be0'], ['#ff8fc8', '#ffffff']];   // Lichterfarben: warm, bunt, rosa
const XLN = ['wyłączone', 'ciepłe', 'kolorowe', 'różowe'];
const WINTER = (() => { let v = null; try { v = localStorage.getItem('thpa_season'); } catch (_) {} if (v) return v === 'w'; const m = new Date().getMonth(); return m === 11 || m <= 1; })();
const xNow = () => window.__xnow ? new Date(window.__xnow) : new Date();

// ===== Der Baum (im Zimmer und gross in der Nahansicht, gleiche Zeichnung) =====
const XT_TREES = [null, 'x_tree1', 'x_tree2', 'x_tree3'], XT_X = 170, XT_H = 470;
// Wo Schmuck hängen darf: die echte Form des gewählten Baums, Reihe für Reihe ausgemessen (linker und rechter Rand als Anteil der Breite, von der Spitze bis über den Topf)
const XT_SIL = {1:[[0.475,0.521],[0.44,0.56],[0.44,0.56],[0.402,0.598],[0.402,0.598],[0.366,0.632],[0.366,0.632],[0.323,0.677],[0.321,0.679],[0.321,0.679],[0.283,0.717],[0.283,0.717],[0.24,0.762],[0.238,0.762],[0.238,0.762],[0.232,0.768],[0.186,0.816],[0.186,0.816],[0.186,0.816],[0.188,0.812],[0.145,0.851],[0.145,0.851],[0.145,0.851],[0.15,0.851],[0.105,0.893],[0.105,0.893],[0.105,0.893],[0.079,0.921],[0.079,0.921],[0.079,0.921],[0.055,0.945],[0.055,0.945],[0.055,0.945],[0.042,0.96],[0.03,0.972],[0.03,0.972],[0.03,0.972],[0.036,0.966],[0.014,0.988],[0.012,0.988],[0.012,0.988],[0.006,0.996],[0.002,0.996],[0.002,0.996],[0.002,0.996],[0.012,0.986],[0.026,0.974],[0.03,0.968]],2:[[0.453,0.551],[0.453,0.551],[0.411,0.591],[0.411,0.591],[0.381,0.621],[0.37,0.63],[0.352,0.65],[0.348,0.654],[0.318,0.684],[0.314,0.69],[0.314,0.69],[0.277,0.723],[0.275,0.727],[0.275,0.727],[0.249,0.757],[0.217,0.785],[0.217,0.785],[0.217,0.785],[0.188,0.814],[0.172,0.83],[0.172,0.83],[0.172,0.83],[0.134,0.868],[0.128,0.872],[0.128,0.872],[0.128,0.872],[0.091,0.913],[0.079,0.923],[0.079,0.923],[0.079,0.923],[0.085,0.917],[0.045,0.957],[0.038,0.964],[0.038,0.964],[0.038,0.964],[0.045,0.96],[0.014,0.986],[0.014,0.986],[0.014,0.986],[0.014,0.986],[0.004,0.996],[0.0,1.0],[0.0,1.0],[0.0,1.0],[0.018,0.984],[0.018,0.984],[0.018,0.984],[0.109,0.891]],3:[[0.476,0.526],[0.445,0.557],[0.437,0.567],[0.403,0.601],[0.403,0.601],[0.366,0.638],[0.366,0.638],[0.338,0.664],[0.338,0.664],[0.316,0.688],[0.306,0.698],[0.306,0.698],[0.294,0.713],[0.257,0.747],[0.257,0.747],[0.257,0.747],[0.217,0.785],[0.215,0.789],[0.215,0.789],[0.196,0.798],[0.18,0.824],[0.18,0.824],[0.18,0.824],[0.174,0.822],[0.13,0.872],[0.13,0.872],[0.13,0.872],[0.132,0.872],[0.089,0.913],[0.089,0.913],[0.089,0.913],[0.089,0.913],[0.057,0.943],[0.051,0.955],[0.051,0.955],[0.051,0.955],[0.034,0.968],[0.022,0.98],[0.022,0.98],[0.022,0.98],[0.008,0.99],[0.004,0.998],[0.004,0.998],[0.004,0.998],[0.01,0.992],[0.034,0.968],[0.034,0.968],[0.057,0.953]]}, XT_END = 0.93;
const xtSpan = (fy) => { const s = XT_SIL[XM.tree || 1] || XT_SIL[1]; return s[Math.max(0, Math.min(s.length - 1, Math.floor(fy / XT_END * s.length)))]; };
const xtIn = (fx, fy, tol = 0.03) => { if (fy < 0.005 || fy > XT_END + 0.015) return false; const [l, r] = xtSpan(fy); return fx >= l - tol && fx <= r + tol; };
// Loslassen: hängt der Haken oder die Mitte des Schmucks am Baum, bleibt er genau dort. Knapp daneben rutscht er an den nächsten Ast. Nur weit weg geht er zurück.
function xtFit(fx, fy, hh) {
  if (xtIn(fx, fy) || xtIn(fx, fy + hh * 0.45)) return [fx, Math.min(fy, XT_END)];
  const y = Math.max(0.03, Math.min(XT_END - 0.01, fy)), [l, r] = xtSpan(y), x = Math.max(l, Math.min(r, fx));
  return Math.abs(x - fx) <= 0.1 && Math.abs(y - fy) <= 0.08 ? [x, y] : null;
}
// Anderer Baum gewählt: Schmuck, der jetzt in der Luft hinge, an den Rand des neuen Baums holen
function xtRefit() { XM.orn = XM.orn.map(([id, x, y]) => { const yy = Math.max(0.03, Math.min(XT_END, y)), [l, r] = xtSpan(yy); return [id, Math.round(Math.max(l - 0.03, Math.min(r + 0.03, x)) * 1000) / 1000, yy]; }); }
const XT_BULBS = (() => { const a = []; [0.17, 0.29, 0.41, 0.53, 0.65, 0.77, 0.88].forEach((t, r) => { const hw = (0.04 + 0.42 * t) * 0.9, n = Math.max(3, Math.round(hw * 26)); for (let i = 0; i < n; i++) { const u = i / (n - 1); a.push([0.5 - hw + 2 * hw * u, t + 0.035 * Math.sin(Math.PI * u) + (r % 2 ? 0.03 : -0.03) * (u - 0.5)]); } }); return a; })();
function xtDraw(ov, H, W, minL = -1e9) {   // minL: im Zimmer steht der Baum am Bildrand, Schmuck an den Astspitzen bleibt ganz im Bild
  ov.innerHTML = '';
  if (XM.tl) { const cols = XL[XM.tl], s = Math.max(6, H * 0.021); XT_BULBS.forEach(([x, y], i) => { const b = $('div', 'xt-b', ov), c = cols[i % cols.length]; b.style.cssText = `left:${x * W - s / 2}px;top:${y * H - s / 2}px;width:${s}px;height:${s}px;background:${c};color:${c};animation-delay:${-((i * 0.37) % 2.4)}s`; }); }
  XM.orn.forEach(([id, x, y], i) => { const m = MAN['x_o' + id], s = H * 0.1 / Math.max(m.w, m.h), im = $('img', 'xt-o', ov); im.src = 'img/x_o' + id + '.webp'; im.style.cssText = `left:${Math.max(minL, x * W - m.w * s / 2)}px;top:${y * H - m.h * s * 0.12}px;width:${m.w * s}px;height:${m.h * s}px`; im.dataset.i = i; });
  if (XM.top) { const m = MAN['x_t' + XM.top], w = H * 0.2, h = w * m.h / m.w, im = $('img', 'xt-t', ov); im.src = 'img/x_t' + XM.top + '.webp'; im.style.cssText = `left:${W / 2 - w / 2}px;top:${H * 0.1 - h}px;width:${w}px;height:${h}px`; }
}
const xTree = sp(0, 'x_tree1', XT_X, WALL + 14, XT_H, { act: 'xtree' }), xTreeOv = $('div', 'xt-ov', xTree);
const xGlow = nLight(0, XT_X, WALL - 200, 340, 'rgba(255,225,150,.75)');
function xTreeApply() {
  const on = WINTER; xTree.style.display = on ? '' : 'none'; if (SPR.plant && SPR.plant[0]) SPR.plant[0].style.display = on ? 'none' : '';
  if (on) { const n = XT_TREES[XM.tree], m = MAN[n], w = XT_H * m.w / m.h; xTree.im.src = 'img/' + n + '.webp'; xTree.style.width = w + 'px'; xTree.style.left = XT_X - w / 2 + 'px'; xtDraw(xTreeOv, XT_H, w, w / 2 - XT_X + 3); }
  xGlow.style.display = on && XM.tl ? '' : 'none';
}

// ===== Deko-Stücke: stehen schon da, sichtbar erst, wenn sie gekauft und eingeschaltet sind =====
const xdEl = {};
const xsp = (n, x, y, h, o = {}) => sp(0, n, x, y, h, o);
xdEl.garland = [xsp('x_garland', 1728, 462, 112, { z: 610 })];
xdEl.stockings = [xsp('x_s1', 1543, 500, 96, { z: 611 }), xsp('x_s2', 1607, 500, 96, { z: 611 }), xsp('x_s3', 1850, 500, 96, { z: 611 }), xsp('x_s1', 1913, 500, 96, { z: 611, flip: true })];
xdEl.wreath = [xsp('x_wreath', 1340, 286, 176, { z: 600 })];
xdEl.gifts = [xsp('x_gifts', 318, WALL + 46, 128, P('🎁'))];
const xAdv = xsp('x_advent', 1728, 356, 78, { act: 'xadv', z: 612 }); xdEl.advent = [xAdv];
const xFl = [0.171, 0.39, 0.612, 0.831].map((x) => { const f = $('div', 'xflame', xAdv); f.style.left = x * 100 + '%'; return f; });
xdEl.nutcracker = [xsp('x_nutcracker', 1466, WALL + 8, 178, P('🎶'))];
const xStarW = xsp('x_starwin', 576, 300, 135, { cls: 'hang', z: 600 }); const xStarG = $('div', 'glow xstarg', floors[0]); xStarG.style.cssText = 'left:446px;top:105px;width:260px;height:260px;z-index:599'; xdEl.starwin = [xStarW, xStarG];
xdEl.snowman = [xsp('x_snowman', 15150, WALL + 62, 235, P('⛄'))];
xdEl.reindeer = [xsp('x_reindeer', 14200, 750, 190, { ...P('✨'), z: 758 })];
xdEl.canes = [xsp('x_canes', 6330, WALL + 44, 96, P('🍭'))];
xdEl.sleigh = [xsp('x_sleigh', 8980, 752, 150, { ...P('🎁'), z: 760 })];
// Schnee im Garten: Schneehaufen am Zaun und fallende Flocken
xdEl.snow = [];
const xSnowF = $('div', 'xsnow', floors[0]); xSnowF.style.cssText = `left:${WW}px;width:${GW}px`; xdEl.snow.push(xSnowF);
for (let i = 0; i < 188; i++) { const s = $('div', 'xflake', xSnowF), z = 5 + (i % 5) * 2; s.style.cssText = `left:${(i * 73.7) % GW}px;width:${z}px;height:${z}px;animation-duration:${7 + (i % 6) * 1.3}s;animation-delay:${-((i * 1.9) % 13)}s`; }
const XD = [['garland', 'Girlanda', 3, 0, 1728, 400], ['stockings', 'Skarpety', 3, 0, 1728, 450], ['wreath', 'Wieniec', 2, 0, 1340, 200], ['gifts', 'Prezenty', 4, 0, 318, 560], ['advent', 'Wieniec adwentowy', 2, 0, 1728, 320], ['nutcracker', 'Dziadek do orzechów', 3, 0, 1466, 500], ['starwin', 'Gwiazda w oknie', 2, 0, 576, 260],
  ['snowman', 'Bałwan', 4, 1, 15128, 540], ['reindeer', 'Renifer', 5, 1, 14200, 640], ['canes', 'Laski cukrowe', 3, 1, 6330, 590], ['sleigh', 'Sanki', 6, 1, 8955, 680], ['snow', 'Śnieżynki', 3, 1, 12340, 300]];
const XD_IMG = { stockings: 'x_stockings' };
const xdTab = {}; XD.forEach((d) => { xdTab[d[0]] = d[3]; });
function xdApply(k) { const on = XM.deco[k] && WINTER; xdEl[k].forEach((e) => { e.style.display = on ? '' : 'none'; }); }   // Schneemann und Co. nur im Winter
// Adventskranz: so viele Kerzen brennen, wie Adventssonntage vorbei sind
function xAdvN() { const d = xNow(), y = d.getFullYear(), m = d.getMonth(); if (m < 10) return m === 0 && d.getDate() <= 6 ? 4 : 0; const c = new Date(y, 11, 25), s4 = 25 - (c.getDay() || 7); let n = 0; for (let i = 0; i < 4; i++) if (d >= new Date(y, 11, s4 - 7 * (3 - i))) n++; return n; }
function xAdvApply() { const n = xAdvN(); xFl.forEach((f, i) => { f.style.display = i < n ? '' : 'none'; }); }
ACT.xadv = (x) => walkTo(x - 150, 700, () => { const n = xAdvN(); lgToast(n ? (n === 1 ? 'Dziś pali się jedna świeca. To pierwsza niedziela adwentu.' : 'Dziś palą się ' + n + ' świece. To ' + n + '. niedziela adwentu.') : 'Świece palą się w adwencie.', 3600); fx('🕯️', x, 300, 0, 2); tone(880, 0.3, 'sine', 0.08); });

// ===== Lichterketten: Bögen unter der Decke und am Gartenzaun, leuchten auch in der Nacht =====
function xlMake(f, x0, x1, y, z) {
  const NS = 'http://www.w3.org/2000/svg', W = x1 - x0, SW = 288, s = document.createElementNS(NS, 'svg'), mk = (t, at, p) => { const e = document.createElementNS(NS, t); Object.keys(at).forEach((k) => e.setAttribute(k, at[k])); p.appendChild(e); return e; };
  s.setAttribute('class', 'xl'); s.setAttribute('viewBox', `0 0 ${W} 64`); s.style.cssText = `left:${x0}px;top:${y}px;width:${W}px;height:64px;display:none${z ? ';z-index:' + z : ''}`;
  let d = 'M0 6'; for (let i = 0; i * SW < W; i++) d += ` Q${i * SW + SW / 2} 54 ${(i + 1) * SW} 6`;
  mk('path', { d, fill: 'none', stroke: '#2f6b45', 'stroke-width': 2.2 }, s);
  const gs = [0, 1, 2].map((i) => mk('g', { class: 'xl-g xl-g' + i }, s)), bulbs = [];
  for (let x = 18, i = 0; x < W; x += 36, i++) { const u = (x % SW) / SW, yy = 6 + 2 * u * (1 - u) * 48 + 5; bulbs.push([mk('circle', { cx: x, cy: yy, r: 13, opacity: 0.38 }, gs[i % 3]), mk('circle', { cx: x, cy: yy, r: 6 }, gs[i % 3])]); }
  floors[f].appendChild(s); return { s, bulbs };
}
const XLA = { 0: [xlMake(0, 0, WW, 56)], 1: [xlMake(1, 0, WW, 56)], 2: [xlMake(2, 0, WW, 56)], g: [xlMake(0, WW, WW + GW, 470, 590)] };
const XLR = [[0, 'Parter', 0, 900], [1, 'Piętro 1', 1, 900], [2, 'Piętro 2', 2, 900], ['g', 'Ogród', 0, WW + 700]];
function xlApply(a) { const c = WINTER ? XM.lt[a] || 0 : 0; XLA[a].forEach((o) => { o.s.style.display = c ? '' : 'none'; if (c) o.bulbs.forEach(([h, k], i) => { const col = XL[c][i % XL[c].length]; h.setAttribute('fill', col); k.setAttribute('fill', col); }); }); }

// ===== Weihnachts-Auswahl (öffnet sich im Laden 🛍️ über den Reiter "🎄 Weihnachten"; früher beim Baum): Baum, Lichter, Deko aussuchen und mit Sternen kaufen =====
const xmv = xView('xmv', '<div class="sh-title">Udekoruj swój dom na święta!</div><div class="sh-tabs"></div><div class="sh-list"></div>');
let xmTab = 0, xmAsk = null;
function xmOpt(row, key, need, inner, sel, pick) {
  const mine = ownHas(key, need), o = $('div', 'sh-opt' + (sel ? ' sel' : '') + (mine ? '' : ' buy'), row); o.innerHTML = inner + (mine ? '' : `<small>${need} ⭐</small>`);
  o.addEventListener('pointerdown', (e) => {
    e.stopPropagation(); const title = xmv.querySelector('.sh-title');
    if (!ownHas(key, need)) {
      if (starCount < need) { xmAsk = null; title.textContent = 'Masz za mało gwiazdek. Cena: ' + need + ' ⭐. Ty masz: ' + starCount + ' ⭐. Pomagaj w domu, a dostaniesz gwiazdki.'; tone(220, 0.15, 'square', 0.05); o.classList.remove('no'); void o.offsetWidth; o.classList.add('no'); return; }
      if (xmAsk !== key + inner) { xmAsk = key + inner; xmv.querySelectorAll('.sh-opt.ask').forEach((x) => x.classList.remove('ask')); o.classList.add('ask'); title.textContent = 'Kupić? Dotknij jeszcze raz. Cena: ' + need + ' ⭐.'; tone(880, 0.08, 'sine', 0.07); return; }
      xmAsk = null; ownBuy(key, need, xmv.querySelector('.xv-stars'));
    }
    pick();
  });
  return o;
}
const xmDots = (c) => c ? '<div class="xm-dots">' + [0, 1, 2, 3, 4].map((i) => `<i style="background:${XL[c][i % XL[c].length]};color:${XL[c][i % XL[c].length]}"></i>`).join('') + '</div>' : '<span class="xm-off">🚫</span>';
function xmDraw() {
  const tabs = xmv.querySelector('.sh-tabs'), list = xmv.querySelector('.sh-list'); tabs.innerHTML = ''; list.innerHTML = '';
  { const b = $('div', 'sh-tab back', tabs); b.textContent = '‹ Meble'; b.addEventListener('pointerdown', (e) => { e.stopPropagation(); tone(700, 0.06, 'sine', 0.06); xmv.classList.remove('on'); ACT.shop(); }); }
  ['Choinka', 'Światełka', 'W domu', 'Ogród'].forEach((t, i) => { const b = $('div', 'sh-tab' + (i === xmTab ? ' sel' : ''), tabs); b.textContent = t; b.addEventListener('pointerdown', (e) => { e.stopPropagation(); xmTab = i; xmAsk = null; tone(700, 0.06, 'sine', 0.06); xmDraw(); }); });
  if (xmTab === 0) {
    const row = $('div', 'sh-row xm-big', list); $('div', 'sh-lab', row).textContent = 'Choinka';
    [0, 6, 10].forEach((need, j) => { const i = j + 1; xmOpt(row, 'x:t:' + i, need, `<img src="img/${XT_TREES[i]}.webp">`, XM.tree === i, () => { XM.tree = i; xtRefit(); xmSave(); xTreeApply(); shShow(0, XT_X, 380, 'Twoja nowa choinka już stoi! Dotknij jej i ją ubierz.', xTree); }); });
    $('div', 'xm-hint', list).innerHTML = '🎄 Wybierz swoją choinkę. Dotknij jej w salonie, a będziesz mogła ją ubrać.<br>🎅 Czapkę Mikołaja znajdziesz przy toaletce.<br>📅 Kalendarz adwentowy wisi w salonie na ścianie.';
  } else if (xmTab === 1) XLR.forEach(([a, name, f, x]) => {
    const row = $('div', 'sh-row', list); $('div', 'sh-lab', row).textContent = name;
    [0, 1, 2, 3].forEach((c) => xmOpt(row, 'x:l:' + a, c ? 3 : 0, xmDots(c), (XM.lt[a] || 0) === c, () => { XM.lt[a] = c; xmSave(); xlApply(a); shShow(f, a === 'g' ? x : (G.f === f ? G.x + 230 : x), 120, c ? 'Zobacz! Lampki świecą.' : 'Lampki są wyłączone.', null); }));
  });
  else if (xmTab === 3 && !WINTER) $('div', 'xm-hint', list).innerHTML = '⛄ Bałwan, renifer, sanki i śnieżynki są tylko zimą.<br>❄️ Dotknij śnieżynki na dole, a zrobi się zima.';
  else { const it = XD.filter((d) => d[3] === xmTab - 2), per = xmTab === 2 ? 4 : 3; let row;
    it.forEach(([k, name, need, , x, y], i) => { if (i % per === 0) row = $('div', 'sh-row xm-deco', list);
      xmOpt(row, 'x:d:' + k, need, `<img src="img/${XD_IMG[k] || 'x_' + k}.webp"><b class="xm-name">${name}</b>` + (XM.deco[k] ? '<em class="xm-on">✓</em>' : ''), !!XM.deco[k], () => { XM.deco[k] = XM.deco[k] ? 0 : 1; xmSave(); xdApply(k); shShow(0, x, y, XM.deco[k] ? 'Zobacz! Masz coś nowego: ' + name + '.' : 'Schowane: ' + name + '.', xdEl[k][0]); }); });
    while (row && row.children.length < per) $('div', 'sh-opt xm-empty', row);
  }
}
ACT.xmas = () => { if (G.use || G.sit) return; XO = 'xmas'; xStars(xmv.querySelector('.xv-stars')); xmAsk = null; xmv.querySelector('.sh-title').textContent = 'Udekoruj swój dom na święta!'; xmDraw(); xmv.classList.add('on'); tone(880, 0.08, 'sine', 0.07); };

// ===== Nahansicht: den Baum schmücken (Schmuck an den Baum ziehen), mit Wünschen zum Zählen =====
const xtv = xView('xtv', '<div class="sh-title xt-msg"></div><div class="xt-host"><img class="xt-img"><div class="xt-ov"></div></div><div class="xt-side"><div class="xt-lab">Czubek</div><div class="xt-row xt-tops"></div><div class="xt-lab">Światełka</div><div class="xt-row xt-lts"></div><div class="xt-lab">Ozdoby: dotknij albo przeciągnij</div><div class="xt-pal"></div><div class="xt-btns"><div class="xt-clr">🧹 Zdejmij wszystko</div><div class="xt-house" style="display:none"></div></div></div>');
const XTH = 596, XTL = 44, XTT = 158; let xtW = 0, xtD = null, xtWi = null, xtClr = 0;
const xtHost = xtv.querySelector('.xt-host'), xtOv = xtHost.querySelector('.xt-ov'), xtMsg = xtv.querySelector('.xt-msg');
const XW = [[1, 'czerwone bombki'], [2, 'złote bombki'], [3, 'różowe bombki'], [5, 'fioletowe bombki'], [7, 'niebieskie bombki'], [8, 'zielone bombki'], [13, 'laski cukrowe'], [15, 'dzwonki'], [16, 'kokardy'], [17, 'śnieżynki'], [18, 'aniołki'], [19, 'serca'], [20, 'prezenty'], [21, 'gwiazdki'], [23, 'renifery'], [24, 'szyszki']];
const XNUM = ['zero', 'jeden', 'dwa', 'trzy', 'cztery', 'pięć', 'sześć'];
const xtCnt = (id) => XM.orn.filter((o) => o[0] === id).length;
function xtRe() { xtDraw(xtOv, XTH, xtW); xTreeApply(); }
function xtWish() {
  let w, n; do { w = XW[Math.floor(Math.random() * XW.length)]; n = 2 + Math.floor(Math.random() * 5); } while (xtCnt(w[0]) === n || (xtWi && xtWi.id === w[0]));
  xtWi = { id: w[0], n }; xtMsg.innerHTML = `Życzenie: <img src="img/x_o${w[0]}.webp"> <b>${w[1]}</b>. Powieś na choince dokładnie tyle: <b>${n}</b>.`;
}
function xtCheck() {
  if (!xtWi || xtWi.done || xtCnt(xtWi.id) !== xtWi.n) return; xtWi.done = 1; XM.wn = (XM.wn || 0) + 1; xmSave();
  xtMsg.textContent = 'Świetnie policzone!'; doneCalm(xtv); const me = xtWi; setTimeout(() => { if (XO === 'xtree' && xtWi === me) xtWish(); }, 2800);
}
function xtSide() {
  const tops = xtv.querySelector('.xt-tops'), lts = xtv.querySelector('.xt-lts'); tops.innerHTML = ''; lts.innerHTML = '';
  [0, 1, 2, 3].forEach((i) => { const o = $('div', 'xt-opt' + ((XM.top || 0) === i ? ' sel' : ''), tops); o.innerHTML = i ? `<img src="img/x_t${i}.webp">` : '<span>🚫</span>'; o.addEventListener('pointerdown', (e) => { e.stopPropagation(); XM.top = i; xmSave(); tone(1047, 0.1, 'sine', 0.08); xtSide(); xtRe(); }); });
  [0, 1, 2, 3].forEach((c) => { const o = $('div', 'xt-opt' + ((XM.tl || 0) === c ? ' sel' : ''), lts); o.innerHTML = xmDots(c); o.addEventListener('pointerdown', (e) => { e.stopPropagation(); XM.tl = c; xmSave(); tone(1319, 0.1, 'sine', 0.08); xtSide(); xtRe(); }); });
}
const xtPal = xtv.querySelector('.xt-pal');
for (let id = 1; id <= 24; id++) { const o = $('div', 'xt-pi', xtPal); o.innerHTML = `<img src="img/x_o${id}.webp">`; o.addEventListener('pointerdown', (e) => xtGrab(e, id, null)); }
const xtPt = (e) => { const r = xtv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 1024, (e.clientY - r.top) / r.height * 768]; };
function xtMove(e) { const [x, y] = xtPt(e); xtD.hx = x; xtD.hy = y - xtD.h - 18 + xtD.h * 0.12; xtD.el.style.left = x - xtD.w / 2 + 'px'; xtD.el.style.top = y - xtD.h - 18 + 'px'; }
function xtGrab(e, id, from) {
  e.stopPropagation(); e.preventDefault(); if (xtD) return;
  const m = MAN['x_o' + id], s = XTH * 0.1 / Math.max(m.w, m.h), el = $('img', 'xt-drag', xtv); el.src = 'img/x_o' + id + '.webp'; el.style.width = m.w * s + 'px'; el.style.height = m.h * s + 'px';
  xtD = { id, el, w: m.w * s, h: m.h * s, from, old: from !== null ? XM.orn[from] : null }; if (from !== null) { XM.orn.splice(from, 1); xtRe(); } xtMove(e); xtD.sx = xtD.hx; xtD.sy = xtD.hy; tone(900, 0.06, 'sine', 0.06);
}
// Antippen statt ziehen: Schmuck antippen (er leuchtet), dann auf den Baum tippen, dort hängt er. Mehrmals tippen = mehrere davon.
let xtSel = 0; const xtHint = $('div', 'xt-hint', xtv); xtHint.textContent = '👆 Teraz dotknij choinki!';
function xtPick(id) { xtSel = id; [...xtPal.children].forEach((o, i) => o.classList.toggle('sel', i + 1 === id)); xtHint.classList.toggle('on', id > 0); }
xtv.addEventListener('pointerdown', (e) => {
  if (!xtSel || xtD || e.target.closest('.xt-pi,.xt-opt,.xt-btns,.xv-x,.xt-side') || (e.target.dataset && e.target.dataset.i !== undefined)) return;
  const [x, y] = xtPt(e), m = MAN['x_o' + xtSel], s = XTH * 0.1 / Math.max(m.w, m.h), h = m.h * s;
  if (XM.orn.length >= 120) { xtHint.textContent = 'Na choince nie ma już miejsca!'; return; }
  const fit = xtFit((x - XTL) / xtW, (y - h * 0.38 - XTT) / XTH, h / XTH);
  if (!fit) { tone(500, 0.1, 'sine', 0.05); xtHint.classList.remove('on'); void xtHint.offsetWidth; xtHint.classList.add('on'); return; }
  XM.orn.push([xtSel, Math.round(fit[0] * 1000) / 1000, Math.round(fit[1] * 1000) / 1000]); tone(1320, 0.25, 'sine', 0.1); tone(1760, 0.3, 'sine', 0.07, 0.08);
  xmSave(); xtRe(); xtCheck();
});
xtOv.addEventListener('pointerdown', (e) => { const i = e.target.dataset && e.target.dataset.i; if (i !== undefined) xtGrab(e, XM.orn[+i][0], +i); });
xtv.addEventListener('pointermove', (e) => { if (xtD) xtMove(e); });
function xtDrop() {
  if (!xtD) return; const d = xtD; xtD = null; d.el.remove(); const fx2 = (d.hx - XTL) / xtW, fy = (d.hy - XTT) / XTH;
  if (Math.hypot(d.hx - d.sx, d.hy - d.sy) < 12) {   // nur angetippt, nicht gezogen
    if (d.old) { XM.orn.splice(d.from, 0, d.old); xtRe(); return; }
    xtPick(xtSel === d.id ? 0 : d.id); tone(1047, 0.1, 'sine', 0.08); return;
  }
  if (xtSel) xtPick(0);
  const full = XM.orn.length >= 120, fit = full ? null : xtFit(fx2, fy, d.h / XTH);
  if (full && xtFit(fx2, fy, d.h / XTH)) { xtMsg.textContent = 'Na choince nie ma już miejsca! Najpierw coś zdejmij.'; xtWi = null; setTimeout(() => { if (XO === 'xtree' && !xtWi) xtWish(); }, 3200); }
  if (fit) { XM.orn.push([d.id, Math.round(fit[0] * 1000) / 1000, Math.round(fit[1] * 1000) / 1000]); tone(1320, 0.25, 'sine', 0.1); tone(1760, 0.3, 'sine', 0.07, 0.08); }
  else tone(500, 0.1, 'sine', 0.05);
  xmSave(); xtRe(); xtCheck();
}
xtv.addEventListener('pointerup', xtDrop); xtv.addEventListener('pointercancel', xtDrop); xtv.addEventListener('pointerleave', xtDrop);
xtv.querySelector('.xt-clr').addEventListener('pointerdown', (e) => {
  e.stopPropagation(); const b = e.currentTarget; if (!XM.orn.length) return;
  if (!xtClr) { xtClr = 1; b.textContent = 'Na pewno wszystko zdjąć? Dotknij jeszcze raz.'; setTimeout(() => { xtClr = 0; b.textContent = '🧹 Zdejmij wszystko'; }, 3000); return; }
  xtClr = 0; b.textContent = '🧹 Zdejmij wszystko'; XM.orn = []; xmSave(); xtRe(); tone(440, 0.15, 'sine', 0.07);
});
xtv.querySelector('.xt-house').addEventListener('pointerdown', (e) => { e.stopPropagation(); if (xtD) return; closeX(); setTimeout(() => ACT.xmas(), 80); });
function xtStart() { const n = XT_TREES[XM.tree], m = MAN[n]; xtW = XTH * m.w / m.h; xtHost.style.cssText = `left:${XTL}px;top:${XTT}px;width:${xtW}px;height:${XTH}px`; xtHost.querySelector('.xt-img').src = 'img/' + n + '.webp'; xtSide(); xtRe(); xtWi = null; xtWish(); }
ACT.xtree = (x) => walkTo(x + 190, 700, () => xOpen('xtree', xtv, x, xtStart));

// ===== Adventskalender: jeden Tag ein Türchen mit einer kleinen Aufgabe =====
const XC_ORD = [7, 19, 2, 14, 23, 10, 4, 16, 21, 1, 12, 18, 9, 24, 6, 15, 3, 20, 13, 5, 22, 11, 17, 8];
const XC_GIFT = ['🧸', '🍪', '🍬', '⭐', '🎈', '🦄', '🍫', '🎀', '🐶', '🍭', '🔔', '🧁', '🐱', '🎨', '🍎', '🧦', '🎵', '🐰', '❄️', '🕯️', '🍊', '🛷', '👑', '🎁'];
const XCW = [['Gwiazda', '⭐'], ['Świeca', '🕯️'], ['Sanki', '🛷'], ['Dzwonek', '🔔'], ['Prezent', '🎁'], ['Bałwan', '⛄'], ['Choinka', '🎄'], ['Anioł', '👼'], ['Ciastko', '🍪']];
const XCE = [['star', '⭐'], ['snow', '❄️'], ['tree', '🎄'], ['gift', '🎁'], ['bell', '🔔'], ['candle', '🕯️'], ['snowman', '⛄'], ['cookie', '🍪']];
const xcDay = () => { const d = xNow(), m = d.getMonth(); return m === 11 ? Math.min(24, d.getDate()) : (m === 0 && d.getDate() <= 6 ? 24 : 0); };
const xCal = sp(0, 'x_calendar', 1128, 282, 176, { act: 'xcal', z: 600 }), xCalB = $('div', 'xc-badge', xCal); xCalB.textContent = '!';
const xcOpen = () => { const t = xcDay(); let n = 0; for (let d = 1; d <= t; d++) if (!XM.cal[d]) n++; return n; };
function xCalApply() { const t = xcDay() && WINTER; xCal.style.display = t ? '' : 'none'; xCalB.style.display = t && xcOpen() ? '' : 'none'; }   // Weihnachtliches gibt es nur im Winter
const xcv = xView('xcv', '<div class="sh-title xc-title"></div><div class="xc-grid"></div><div class="xc-task"><div class="xc-q"></div><div class="xc-ans"></div></div>');
let xcCur = 0;
function xcTitle() { const t = xcDay(), n = xcOpen(); xcv.querySelector('.xc-title').textContent = n ? (n === 1 ? 'Jedno okienko czeka na ciebie! Dotknij go.' : 'Okienka, które na ciebie czekają: ' + n + '. Dotknij jednego.') : (t >= 24 ? 'Wszystkie okienka są otwarte. Wesołych Świąt!' : 'Na dziś wszystkie okienka są otwarte. Jutro będzie nowe.'); }
function xcDraw() {
  const g = xcv.querySelector('.xc-grid'), t = xcDay(); g.innerHTML = '';
  XC_ORD.forEach((d) => { const c = $('div', 'xc-door' + (XM.cal[d] ? ' got' : d <= t ? ' can' : ' lock'), g); c.innerHTML = XM.cal[d] ? `<span>${XC_GIFT[d - 1]}</span><small>${d}</small>` : `<b>${d}</b>`;
    c.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (XM.cal[d]) { tone(1047, 0.1, 'sine', 0.07); c.classList.remove('boing'); void c.offsetWidth; c.classList.add('boing'); return; }
      if (d > t) { xcv.querySelector('.xc-title').textContent = 'Jeszcze nie dziś! To okienko otworzysz dopiero ' + d + ' grudnia.'; tone(220, 0.15, 'square', 0.05); c.classList.remove('no'); void c.offsetWidth; c.classList.add('no'); return; }
      xcAsk(d); }); });
}
function xcAsk(d, att = 0) {
  xcCur = d; const box = xcv.querySelector('.xc-task'), q = box.querySelector('.xc-q'), an = box.querySelector('.xc-ans'), r = (k, m) => (d * k + 3) % m; let opts, right;
  if (d % 3 === 0) { const a = 4 + r(7, 9), b = 2 + r(5, 7); if (d % 2) { q.innerHTML = `Policz! <b>${a + b} − ${b} = ?</b>`; right = a; } else { q.innerHTML = `Policz! <b>${a} + ${b} = ?</b>`; right = a + b; } opts = [right, right + 1 + (d % 2), right - 1 - (d % 4 ? 0 : 1)]; }
  else if (d % 3 === 1) { const i = (r(1, XCW.length) + att * 2) % XCW.length; q.innerHTML = `Posłuchaj słowa! <b>${XCW[i][0]}</b>`; plSeq(['Posłuchaj słowa!', XCW[i][0]], () => xcCur === d && XO === 'xcal'); right = XCW[i][1]; opts = [right, XCW[(i + 2) % XCW.length][1], XCW[(i + 5) % XCW.length][1]]; }
  else { const i = (r(1, XCE.length) + att * 3) % XCE.length; q.innerHTML = `What is this? <b class="xc-big">${XCE[i][1]}</b>`; if (typeof say === 'function') setTimeout(() => { if (xcCur === d && XO === 'xcal') say('What is this?'); }, 500); right = XCE[i][0]; opts = [right, XCE[(i + 3) % XCE.length][0], XCE[(i + 6) % XCE.length][0]]; }
  for (let k = 0; k < (d + att) % 3; k++) opts.push(opts.shift());
  const xcOk = () => { xcCur = 0; XM.cal[d] = 1; xmSave(); box.classList.remove('on'); xcDraw(); xCalApply(); doneCalm(xcv); xcv.querySelector('.xc-title').textContent = 'Brawo! To dla ciebie: ' + XC_GIFT[d - 1]; setTimeout(() => { if (XO === 'xcal' && !xcCur) xcTitle(); }, 3200); };
  if (d % 3 === 0) {   // Rechnen: die Zahl selber eintippen
    numPad(an, right, () => { if (xcCur === d) setTimeout(xcOk, 500); }, () => { tone(220, 0.2, 'triangle', 0.08); q.innerHTML = q.innerHTML.replace(/^(Policz!|Prawie! Policz jeszcze raz\.)/, 'Prawie! Policz jeszcze raz.'); });
    box.classList.add('on'); tone(880, 0.1, 'sine', 0.08); return;
  }
  // Lesen und Englisch (Daniel 10.12.): antippen = auswählen, ein englisches Wort wird dabei GESPROCHEN. Erst der grüne Knopf prüft.
  // Falsch (Daniel 20.12.2026): die gewählte Karte wird rot mit ✗ und zeigt, was sie bedeutet. Die Frage bleibt, bis sie richtig beantwortet ist.
  const eng = d % 3 === 2, tab = eng ? XCE : XCW, mean = (o) => { const t = tab.find((w) => w[eng ? 0 : 1] === o); return t ? t[eng ? 1 : 0] : ''; };
  an.innerHTML = ''; let sel = null, lock = false; const okB = $('div', 'xc-ok', an); okB.innerHTML = '✓';
  opts.forEach((o) => { const b = $('div', 'xc-a' + (eng ? ' en' : ''), an); b.innerHTML = (eng ? '<i>🔊</i>' : '') + '<span>' + o + '</span>'; an.insertBefore(b, okB);
    b.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (xcCur !== d || lock || b.dataset.no) return;
      sel = o; an.querySelectorAll('.xc-a').forEach((x) => x.classList.toggle('sel', x === b)); okB.classList.add('on'); if (eng && typeof say === 'function') say(o); else tone(880, 0.08, 'sine', 0.07); }); });
  okB.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (xcCur !== d || lock || sel === null) return; lock = true; const b = an.querySelector('.xc-a.sel');
    if (sel === right) { if (eng && typeof say === 'function') say(right); b.classList.add('yes'); b.innerHTML = eng ? '<em>' + mean(right) + '</em><span>' + right + '</span>' : '<span>' + right + '</span><small>' + mean(right) + '</small>'; setTimeout(() => { if (xcCur === d) xcOk(); }, eng ? 1500 : 900); return; }
    b.classList.add('was'); b.innerHTML = eng ? '<em>' + mean(sel) + '</em><span>' + sel + '</span>' : '<span>' + sel + '</span><small>' + mean(sel) + '</small>'; nope(b); if (eng && typeof say === 'function') setTimeout(() => { if (xcCur === d) say(sel); }, 450);   // falsch (Daniel 20.12.2026): rot mit ✗, gleiche Frage, nochmal probieren
    b.dataset.no = '1'; b.classList.remove('sel'); sel = null; okB.classList.remove('on'); lock = false; xcv.querySelector('.xc-title').textContent = 'Prawie! Spróbuj jeszcze raz.'; });
  box.classList.add('on'); tone(880, 0.1, 'sine', 0.08);
}
function xcStart() { xcCur = 0; xcv.querySelector('.xc-task').classList.remove('on'); xcTitle(); xcDraw(); }
ACT.xcal = (x) => walkTo(x + 120, 700, () => xOpen('xcal', xcv, x, xcStart));

// alles Gemerkte anwenden
xTreeApply(); XD.forEach((d) => xdApply(d[0])); xAdvApply(); Object.keys(XLA).forEach(xlApply); xCalApply();
if (WINTER && typeof shBtn !== 'undefined') { const t = $('i', 'sh-xm', shBtn); t.textContent = '🎄'; }
window.__x17 = { XM, xtIn, xtFit, xmSave, xTreeApply, xcDay };
