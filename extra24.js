'use strict';
// ---------- Stadt, Teil 3: Coiffeur (Stockwerk 7) ----------
// Die drei Freunde kommen als Kunden. Auf dem Wunschzettel steht (zum Lesen): Frisur, Haarfarbe, Schmuck.
// Sie stellt alles ein und tippt "Fertig". Stimmt es = 3 Sterne und ein Foto an der Wand.
// Am zweiten Stuhl darf sie frei frisieren (auch sich selber am Schminkspiegel) und Fotos machen.
// Bilder: img/hs_<freund>_<frisur>.webp (Portrait) + img/hsh_... (nur Haare, wird per Filter umgefärbt). process25.py
const HS_G = [[[203, 283, 100], [215, 283, 112], [206, 283, 104]], [[199, 325, 118], [189, 325, 122], [172, 325, 140]], [[205, 347, 112], [193, 347, 150], [186, 347, 116]]]; // Mitte x, Augenhöhe, Scheitel
const HS_FW = [215, 225, 215];
const HS_ST = [['lange Locken', 'kurze Locken', 'zwei Zöpfe'], ['lange Wellen', 'einen Bob mit Fransen', 'einen Pferdeschwanz'], ['eine Wuschelfrisur', 'eine Igelfrisur', 'lange Haare']];
const HS_C = [['pink', 'hue-rotate(0deg)', '#e0218a'], ['rot', 'hue-rotate(30deg) saturate(1.15)', '#e8232f'], ['orange', 'hue-rotate(52deg) saturate(1.2) brightness(1.15)', '#ff7a1f'], ['gelb', 'hue-rotate(86deg) brightness(1.6)', '#ffd43a'],
  ['grün', 'hue-rotate(168deg) brightness(1.15)', '#3fc55a'], ['türkis', 'hue-rotate(-150deg) saturate(.9) brightness(1.1)', '#27c7c7'], ['blau', 'hue-rotate(-98deg)', '#3f7bff'], ['lila', 'hue-rotate(-52deg)', '#a44dff'],
  ['schwarz', 'saturate(0) brightness(.42) contrast(1.25)', '#2b2b33'], ['braun', 'hue-rotate(62deg) saturate(.55) brightness(.62)', '#7a4a25']];
const HS_J = [['', '🚫', 'Ich möchte keinen Schmuck.'], ['tiara', '', 'Dazu möchte ich eine Krone.', 0.66, 't', 0, 0.22], ['bow', '', 'Dazu möchte ich eine Schleife.', 0.44, 't', -0.3, 0.3], ['flowers', '', 'Dazu möchte ich einen Blumenkranz.', 1.02, 't', 0, 0.24],
  ['catears', '', 'Dazu möchte ich Katzenohren.', 1.0, 't', 0, 0.64], ['glasses', '', 'Dazu möchte ich eine Herzbrille.', 0.96, 'e', 0, 0.02]];
const HS_AR = { tiara: 277 / 360, bow: 336 / 360, flowers: 140 / 360, catears: 347 / 360, glasses: 152 / 360 };
const HS_NAT = [8, 2, 9]; // Haarfarbe, mit der sie kommen: schwarz, orange, braun
if (!TN.hair) TN.hair = { c: 0, w: null, ph: [], n: 0 };
const HH = TN.hair;
const hsTap = (el, fn) => el.addEventListener('pointerdown', (e) => { e.stopPropagation(); fn(e); });

// Portrait in ein Element zeichnen (W = Breite in px; gezeigt wird der Kopf bis Höhe hCut des 384x768-Bildes)
function hsFace(el, i, j, c, jw, W, hCut) {
  const k = W / 384; el.innerHTML = ''; el.style.width = W + 'px'; el.style.height = hCut * k + 'px'; el.style.overflow = 'hidden'; el.style.position = el.style.position || 'relative';
  const b = $('img', '', el); b.src = `img/hs_${i + 1}_${j}.webp`; b.style.cssText = `position:absolute;left:0;top:0;width:${W}px;height:${768 * k}px`;
  const h = $('img', '', el); h.src = `img/hsh_${i + 1}_${j}.webp`; h.style.cssText = `position:absolute;left:0;top:0;width:${W}px;height:${768 * k}px;filter:${HS_C[c][1]}`;
  if (jw) { const J = HS_J[jw], [cx, ey, top] = HS_G[i][j], fw = HS_FW[i], w = J[3] * fw, hh = w * HS_AR[J[0]], x = cx + J[5] * fw - w / 2, y = J[4] === 't' ? top + J[6] * fw - hh : ey + J[6] * fw - hh / 2;
    const a = $('img', '', el); a.src = 'img/ac_' + J[0] + '.webp'; a.style.cssText = `position:absolute;left:${x * k}px;top:${y * k}px;width:${w * k}px;height:${hh * k}px`; }
}
const hsWishText = (i, w) => ['Ich möchte gern ' + HS_ST[i][w[0]] + '.', 'Die Haare sollen ' + HS_C[w[1]][0] + ' sein.', HS_J[w[2]][2]];
function hsNewWish() {
  const i = HH.c % 3; let w; do { w = [rnd(3), rnd(HS_C.length), HH.n < 2 ? (Math.random() < 0.5 ? 0 : 1 + rnd(5)) : rnd(6)]; } while (w[1] === HS_NAT[i]);
  HH.w = w; tnSave();
}
if (!HH.w) hsNewWish();

// ===== Raum =====
const hsSign = $('div', 'pl-door l', floors[7]); hsSign.style.cssText = 'left:-6px;top:244px;width:232px;height:460px'; hsSign.innerHTML = '<img src="img/gdoor.webp" draggable="false">'; hsSign.dataset.act = 'town2'; hsSign.dataset.x = 166;   // echte Türe statt Strassenschild (Runde 22)
sp(7, 'salon_seat', 560, WALL + 112, 430, { act: 'hcust' }).dataset.x = 760;
sp(7, 'salon_basin', 1150, WALL + 100, 300, { act: 'hbasin' });
const hsSeat2 = sp(7, 'salon_seat', 1600, WALL + 112, 430, { act: 'hfree', flip: true }); hsSeat2.dataset.x = 1400;
const hsFreeLb = $('div', 'hs-lb', floors[7]); hsFreeLb.style.cssText = 'left:1500px;top:96px'; hsFreeLb.textContent = '🎨 Frei frisieren'; hsFreeLb.dataset.act = 'hfree'; hsFreeLb.dataset.x = 1400;
const hsCust = TFR.map((f, i) => { const e = sp(7, f.img, 800, WALL + 128, 318, { act: 'hcust', cls: 'npc hs-cust' }); e.dataset.x = 760; e.lb = $('div', 'fr-lb', e); e.lb.textContent = '✂️'; return e; });
const hsWall = $('div', 'hs-wall', floors[7]);
function hsRoom() {
  hsCust.forEach((e, i) => { e.style.display = i === HH.c % 3 ? 'block' : 'none'; });
  hsWall.innerHTML = '<small>📸 Deine schönsten Frisuren</small>';
  (HH.ph || []).slice(-4).forEach((p) => { const f = $('div', 'hs-ph', hsWall), in1 = $('div', '', f); hsFace(in1, p[0], p[1], p[2], p[3], 120, 440); });
}
hsRoom();
const hsName = (i) => TN.n[i] || (TFR[i].girl ? 'Deine Freundin' : 'Dein Freund');
ACT.hbasin = (x) => walkTo(x - 190, 700, () => { G.face = 1; [0, 0.1, 0.2, 0.3, 0.4, 0.5].forEach((w) => tone(900 + Math.random() * 900, 0.08, 'sine', 0.04, w)); fx('🫧', x, WALL - 230, 7, 6); lgToast('Blubb! Hier werden die Haare gewaschen.', 2600); });
TNPL.hair = () => tnGo(7, 300, () => { const i = HH.c % 3; setTimeout(() => npcSay({ f: 7, x: 800, h: 318 }, 'Hallo! Machst du mir eine neue Frisur?', hsName(i)), 400); });

// ===== Frisier-Ansicht =====
const hsv = xView('hsv', '<div class="hs-mirror"><div class="hs-face"></div></div><div class="hs-note"><small></small><div class="hs-lines"></div></div><div class="hs-models"></div>' +
  '<div class="hs-ctl"><div class="hs-row hs-styles"></div><div class="hs-row hs-cols"></div><div class="hs-row hs-jews"></div></div><div class="hs-done"></div><div class="mk-flash hs-flash"></div>');
const hsQ = (s) => hsv.querySelector(s);
let HV = null;
function hsDraw() {
  hsFace(hsQ('.hs-face'), HV.i, HV.s, HV.c, HV.j, 330, 768);
  const st = hsQ('.hs-styles'); st.innerHTML = ''; for (let j = 0; j < 3; j++) { const b = $('div', 'hs-st' + (j === HV.s ? ' sel' : ''), st), in1 = $('div', '', b); hsFace(in1, HV.i, j, HV.c, 0, 104, 520); hsTap(b, () => { if (HV.lock) return; HV.s = j; tone(700, 0.08, 'triangle', 0.08); tone(1500, 0.04, 'square', 0.04, 0.05); hsDraw(); }); }
  const co = hsQ('.hs-cols'); co.innerHTML = ''; HS_C.forEach((c, k) => { const b = $('div', 'hs-co' + (k === HV.c ? ' sel' : ''), co); b.style.background = c[2]; hsTap(b, () => { if (HV.lock) return; HV.c = k; tone(500 + k * 60, 0.1, 'sine', 0.08); hsDraw(); }); });
  const jw = hsQ('.hs-jews'); jw.innerHTML = ''; HS_J.forEach((J, k) => { const b = $('div', 'hs-jw' + (k === HV.j ? ' sel' : ''), jw); b.innerHTML = J[0] ? '<img src="img/ac_' + J[0] + '.webp">' : '🚫'; hsTap(b, () => { if (HV.lock) return; HV.j = k; tone(1200, 0.08, 'sine', 0.07); hsDraw(); }); });
}
function hsOpen(free) {
  xOpen('hair', hsv, free ? 1400 : 760, () => {
    const i = free ? (HV && HV.free ? HV.i : 0) : HH.c % 3;
    HV = { free, i, s: free ? 0 : (HH.w[0] + 1 + rnd(2)) % 3, c: HS_NAT[i], j: 0, miss: 0, lock: false };
    hsv.classList.toggle('free', !!free); hsQ('.hs-done').textContent = free ? '📸 Foto' : 'Fertig ✔';
    if (free) {
      const m = hsQ('.hs-models'); m.innerHTML = '<small>Wen möchtest du frisieren?</small>';
      for (let k = 0; k < 3; k++) { const b = $('div', 'hs-mo' + (k === i ? ' sel' : ''), m), in1 = $('div', '', b); hsFace(in1, k, 0, HS_NAT[k], 0, 96, 460); const n = $('i', '', b); n.textContent = TN.n[k] || '';
        hsTap(b, () => { HV.i = k; HV.s = 0; HV.c = HS_NAT[k]; HV.j = 0; m.querySelectorAll('.hs-mo').forEach((x, q) => x.classList.toggle('sel', q === k)); tone(880, 0.1, 'sine', 0.08); hsDraw(); }); }
      const me = $('div', 'hs-mo me', m); me.innerHTML = '<span>🪞</span><i>Du selber</i>'; hsTap(me, () => { closeX(); setTimeout(() => xOpen('makeup', mkv, G.x, () => {}), 600); });
    } else {
      hsQ('.hs-note small').textContent = '📝 ' + hsName(i) + ' wünscht sich:'; hsQ('.hs-lines').innerHTML = hsWishText(i, HH.w).map((t) => '<div>' + t + '</div>').join('');
    }
    hsDraw();
  });
}
hsTap(hsQ('.hs-done'), () => {
  if (!HV || HV.lock) return;
  const fl = hsQ('.hs-flash');
  if (HV.free) {
    fl.classList.remove('go'); void fl.offsetWidth; fl.classList.add('go'); tone(1800, 0.05, 'square', 0.06); tone(1200, 0.08, 'square', 0.05, 0.07);
    HH.ph = (HH.ph || []).concat([[HV.i, HV.s, HV.c, HV.j]]).slice(-4); tnSave(); hsRoom();
    if (!HH.fs) { HH.fs = 1; tnSave(); }
    return;
  }
  const w = HH.w, bad = [HV.s !== w[0], HV.c !== w[1], HV.j !== w[2]];
  if (bad.some(Boolean)) {
    HV.miss++; const n = hsQ('.hs-note'); n.classList.remove('scno'); void n.offsetWidth; n.classList.add('scno'); tone(220, 0.2, 'triangle', 0.08);
    hsQ('.hs-note small').textContent = 'Hm, noch nicht ganz. Lies noch einmal genau:';
    hsv.querySelectorAll('.hs-lines div').forEach((d, k) => d.classList.toggle('bad', HV.miss >= 2 && bad[k]));
    return;
  }
  HV.lock = true; const i = HV.i; [0, 0.15, 0.3, 0.45, 0.6].forEach((t) => tone(300 + Math.random() * 60, 0.14, 'sawtooth', 0.03, t)); // Föhn
  hsQ('.hs-note small').textContent = '💖 ' + hsName(i) + ' sagt:'; hsQ('.hs-lines').innerHTML = '<div class="wrap">Wow, genau so wollte ich es! Vielen Dank!</div>';
  fl.classList.remove('go'); void fl.offsetWidth; fl.classList.add('go');
  HH.ph = (HH.ph || []).concat([[i, HV.s, HV.c, HV.j]]).slice(-4); HH.c = (HH.c + 1) % 3; HH.n = (HH.n || 0) + 1; hsNewWish(); hsRoom();
  setTimeout(() => addStars(3, hsv, hsv.querySelector('.xv-stars')), 500);
  const me = HV; setTimeout(() => { if (HV !== me || XO !== 'hair') return; closeX(); setTimeout(() => { npcSay({ f: 7, x: 800, h: 318 }, 'Ich bin als Nächstes dran! Liest du meinen Wunsch?', hsName(HH.c % 3)); }, 700); }, 3200);
});
ACT.hcust = () => walkTo(650, 715, () => { G.face = 1; hsOpen(false); });
ACT.hfree = () => walkTo(1400, 715, () => { G.face = 1; hsOpen(true); });
window.__hs = { HH, hv: () => HV, hsOpen };
