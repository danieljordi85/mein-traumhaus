'use strict';
// ---------- Logische Details: Pyjama, Familie schläft / isst, Hundenapf, Hände waschen, Kuchen nur wenn gebacken, TV und Lampe aus ----------
function lgToast(t, ms = 3200) { qToast.textContent = t; if (t.includes('+1')) setTimeout(() => voPlay(t.replace(/ ?\+1 ⭐/, '')), 450); qToast.classList.add('on'); clearTimeout(lgToast.t); lgToast.t = setTimeout(() => qToast.classList.remove('on'), ms); }
function lgStar(n = 1) { starCount += n; doneCount++; try { localStorage.setItem('tha_probe_stars', starCount); } catch (_) {} calmTone(); }
// Ein Bild genau über ein Möbel legen (gleiche Leinwand wie das Möbel)
function lgOver(d, base, name, cls) {
  const m = MAN[base], u = MAN[name], k = d.base.h / (m.box[3] - m.box[1]), im = $('img', 'lgov ' + cls, d); im.src = 'img/' + name + '.webp';
  im.style.cssText = `width:${(u.box[2] - u.box[0]) * k}px;height:${(u.box[3] - u.box[1]) * k}px;left:${(u.box[0] - m.box[0]) * k}px;top:${(u.box[1] - m.box[1]) * k}px`; return im;
}

// 1 Pyjama im Bett (für alle Outfits dasselbe Schlafbild)
{
  const bed = SPR.bed_canopy[0], m = MAN.bed_canopy, k = bed.base.h / (m.box[3] - m.box[1]);
  const css = (u) => `width:${(u.box[2] - u.box[0]) * k}px;height:${(u.box[3] - u.box[1]) * k}px;left:${(u.box[0] - m.box[0]) * k}px;top:${(u.box[1] - m.box[1]) * k}px`;
  const fr = bed.frames[0], hl = fr.nextElementSibling; fr.src = 'img/u_bed_pj.webp'; fr.style.cssText = css(MAN.u_bed_pj);
  if (hl) { hl.style.cssText = css(MAN.u_bed); hl.dataset.h = 'img/h/u_bed.webp'; if (hl.getAttribute('src')) hl.src = hl.dataset.h; }
  if (typeof hairApply === 'function') hairApply();
}

// 7 Fernseher und Lampe aus beim Schlafen
const tvDark = $('div', 'tvdark', tv); let tvOff = false;
function tvSet(off) { tvOff = off; tvDark.style.opacity = off ? 1 : 0; }
function lampSet(on) { lampOn = on; lampGlow.style.opacity = on ? 1 : 0; }
{ const tv0 = ACT.tv; ACT.tv = (x) => (tvOff ? walkTo(x + 230, 690, () => { tvSet(false); tone(880, 0.08, 'square', 0.05); }) : tv0(x)); }

// 2 Familie schläft in der Nacht
const NZ = {
  mom: { spr: SPR.armchair[0], base: 'armchair', img: 'n_mom_sleep', x: 2090, f: 0, who: 'Mama' },
  dad: { spr: SPR.lounger[0], base: 'lounger', img: 'n_dad_sleep', x: 7900, f: 0, who: 'Papa' },
  boy: { spr: SPR.beanbag.find((d) => d.parentElement === floors[2]), base: 'beanbag', img: 'n_boy_sleep', x: 1900, f: 2, who: 'Dein Bruder' },
};
Object.keys(NZ).forEach((k) => { const z = NZ[k]; z.im = lgOver(z.spr, z.base, z.img, 'nz'); z.act0 = z.spr.dataset.act; z.on = false; });
function nzSleep(k) {
  const n = NPC[k], z = NZ[k]; n.task = 'sleep';
  const lie = () => {
    if (n.task !== 'sleep') return; if (!NIGHT) { n.task = null; return; }
    if (G.use === z.spr) { setTimeout(lie, 1500); return; } // besetzt: warten
    z.on = true; z.spr.classList.add('nzon'); z.spr.dataset.act = 'nz'; z.spr.dataset.nz = k; npcShow(n, false);
  };
  npcGo(k, z.x + (n.x < z.x ? -120 : 120), 150, lie);
}
function nzWake(k) {
  const n = NPC[k], z = NZ[k]; if (n.task !== 'sleep') return;
  if (z.on) { z.on = false; z.spr.classList.remove('nzon'); z.spr.dataset.act = z.act0; npcShow(n, true); }
  n.task = 'back'; npcGo(k, n.home, 110, () => { n.task = null; });
}
ACT.nz = (x, el) => walkTo(x + (G.x < x ? -190 : 190), 700, () => { const z = NZ[el.dataset.nz]; lgToast('Pst! ' + z.who + ' schläft.'); fx('💤', x, WALL - 300, G.f, 2); });
let lgNight = false, lgZ = 0;
setInterval(() => {
  if (NIGHT !== lgNight) { lgNight = NIGHT; if (!NIGHT) Object.keys(NZ).forEach(nzWake); }
  if (NIGHT) Object.keys(NZ).forEach((k) => { if (!NPC[k].task) nzSleep(k); });
  if (NIGHT && ++lgZ % 5 === 0) Object.keys(NZ).forEach((k) => { const z = NZ[k]; if (z.on && G.f === z.f && Math.abs(G.x - z.x) < 700) fx('💤', z.x + 30, WALL - 290, z.f, 1); });
}, 700);

// 3 Nach dem Tischdecken kommt die Familie essen
const tblEl = SPR.dining_table[0], TBLX = 4960; let meal = 0, mealWant = false, mealSit = false;
const famIm = $('img', 'lgov fam', tblEl); famIm.src = 'img/table_fam.webp';
function mealEnd() {
  tblEl.classList.remove('famon'); tblEl.dataset.act = 'table'; meal = 0; SPR.chair[1].style.opacity = 1; if (G.use === SPR.chair[0]) walkTo(4540, 706);
  const back = (k, x) => { const n = NPC[k]; npcShow(n, true); npcPut(n, x); n.task = 'back'; return n; };
  back('mom', TBLX - 60); npcGo('mom', NPC.mom.home, 120, () => { NPC.mom.task = null; });
  back('dad', TBLX + 300); npcGo('dad', NPC.dad.home, 150, () => { NPC.dad.task = null; });
  back('boy', TBLX + 120); npcGo('boy', LIFTX, 150, () => { const n = NPC.boy; npcFloor(n, 2); npcPut(n, LIFTX); npcGo('boy', n.home, 120, () => { n.task = null; }); });
}
function mealStart() {
  if (meal || NIGHT || ['mom', 'dad', 'boy'].some((k) => NPC[k].task)) return;
  meal = 1; let here = 0; lgToast('Essen ist fertig! Die Familie kommt.');
  const arrive = () => {
    if (++here < 3) return; meal = 2;
    ['mom', 'dad', 'boy'].forEach((k) => npcShow(NPC[k], false)); tblEl.classList.add('famon'); tblEl.dataset.act = 'fam'; SPR.chair[1].style.opacity = 0; mealSit = true; ACT.use(+SPR.chair[0].dataset.x, SPR.chair[0]); mealSit = false;
    setTimeout(() => { lgToast('Danke fürs Tischdecken! Guten Appetit!', 4200); fx('💗', TBLX, WALL - 330, 0, 3); }, 600);
    setTimeout(mealEnd, 16000);
  };
  NPC.mom.task = NPC.dad.task = NPC.boy.task = 'meal';
  npcGo('mom', TBLX - 60, 240, arrive); npcGo('dad', TBLX + 300, 240, arrive);
  const b = NPC.boy; npcFloor(b, 0); npcPut(b, LIFTX); npcGo('boy', TBLX + 120, 240, arrive);
}
ACT.fam = (x) => walkTo(x - 330, 710, () => { G.face = 1; lgToast('Mmh, das schmeckt! Danke!'); fx('💗', x, WALL - 330, 0, 2); });
setInterval(() => { if (typeof TB !== 'undefined' && TB && TB.lock && XO === 'table') mealWant = true; if (mealWant && !XO) { mealWant = false; setTimeout(mealStart, 900); } }, 400);

// 4 Hundenapf: füllen, der Hund frisst und trinkt
const BWX = 5430, bowl = sp(0, 'bowls', BWX, WALL + 96, 62, { act: 'bowl' }), bowlF = $('img', 'lgov bfull', bowl); bowlF.src = 'img/bowls_full.webp';
const dEat = $('img', 'dalt e', dog); dEat.src = 'img/dog_eat.webp'; dEat.style.cssText = `width:215px;height:${215 * MAN.dog_eat.h / MAN.dog_eat.w}px;margin-left:-107px`;
let BW = 0, bwStar = false;
ACT.bowl = (x) => { if (BW) return; walkTo(x + 120, 716, () => {
  if (BW) return; BW = 1; G.face = -1; bowl.classList.add('full'); tone(700, 0.1, 'sine', 0.07); tone(500, 0.15, 'sine', 0.07, 0.1); bark();
  if (dog.style.opacity === '0') { BW = 0; setTimeout(() => bowl.classList.remove('full'), 4000); return; }
}); };
setInterval(() => {
  if (!BW) return;
  if (G.f !== 0 || D.f !== 0) { BW = 0; bowl.classList.remove('full'); dog.classList.remove('deat'); if (D.goal && !D.goal.hide) D.goal = null; return; }
  if (BW === 1) { D.goal = { x: BWX - 108, y: WALL + 104 }; if (Math.hypot(D.x - D.goal.x, D.y - D.goal.y) < 12 || (!D.mov && Math.hypot(D.x - D.goal.x, D.y - D.goal.y) < 62)) { BW = 2; bowl.t = 0; } }
  else if (BW === 2) {
    D.goal = { x: D.x, y: D.y }; D.face = 1; dog.classList.add('deat'); bowl.t++;
    if (bowl.t % 3 === 0) tone(180 + Math.random() * 60, 0.05, 'square', 0.03);
    if (bowl.t > 26) {
      BW = 0; dog.classList.remove('deat'); bowl.classList.remove('full'); D.goal = null; D.hop = 1; bark(); fx('💗', D.x, D.y - 190, 0, 3);
      if (typeof jobPay === 'function' ? jobPay('dog') : !bwStar) { bwStar = true; lgStar(); lgToast('Der Hund ist satt und glücklich! +1 ⭐'); } else lgToast('Der Hund ist satt und glücklich!');
    }
  }
}, 200);

// 5 Hände waschen nach der Toilette
let washNeed = false, lgUse = null; const sinkEl = SPR.sink_bath[0];
{ const t0 = ACT.teeth; ACT.teeth = (x) => (washNeed ? walkTo(x + 150, 700, () => {
  washNeed = false; sinkEl.classList.remove('lgpulse'); G.face = -1; fx('🫧', x, WALL - 250, G.f, 4); tone(900, 0.15, 'sine', 0.05); tone(1100, 0.15, 'sine', 0.05, 0.2);
  setTimeout(() => { if (typeof jobPay !== 'function' || jobPay('hands')) { lgStar(); lgToast('Saubere Hände! Super! +1 ⭐'); } else lgToast('Saubere Hände! Super!'); }, 900);
}) : t0(x)); }

// 6 Kuchen nur, wenn vorher gebacken wurde
let cakeN = +(localStorage.getItem('tha_cake') || 0), lgStars0 = starCount;
const cakeSave = () => { try { localStorage.setItem('tha_cake', cakeN); } catch (_) {} };
{ const u0 = ACT.use; ACT.use = (x, el) => {
  if (el.dataset.fx === 'cake' && G.use !== el && !mealSit) {
    if (cakeN <= 0) return walkTo(x - 150, 700, () => { G.face = 1; lgToast('Es ist kein Kuchen mehr da. Back zuerst einen am Herd!', 4200); tone(330, 0.2, 'triangle', 0.07); });
    cakeN--; cakeSave();
  }
  return u0(x, el);
}; }
setInterval(() => {
  if (starCount > lgStars0 && CK) { cakeN = 4; cakeSave(); } lgStars0 = starCount;
  const u = G.use; if (lgUse && lgUse !== u && lgUse.dataset.fx === 'flush') { washNeed = true; sinkEl.classList.add('lgpulse'); lgToast('Hände waschen nicht vergessen!', 3600); }
  lgUse = u;
}, 300);
window.__x12 = { NZ, mealStart, cake: (n) => { if (n != null) cakeN = n; return cakeN; }, bw: () => BW, wash: () => washNeed };
