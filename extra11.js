'use strict';
// ---------- Hund: legt sich hin, wenn das Mädchen sitzt, und schläft neben dem Bett, wenn sie schläft ----------
const dLie = $('img', 'dalt l', dog), dSlp = $('img', 'dalt s', dog);
dLie.src = 'img/dog_lie.webp'; dSlp.src = 'img/dog_sleep.webp';
[[dLie, 196, MAN.dog_lie], [dSlp, 205, MAN.dog_sleep]].forEach(([im, w, m]) => { im.style.cssText = `width:${w}px;height:${w * m.h / m.w}px;margin-left:${-w / 2}px`; });
let dRest = 0, dZ = 0;
setInterval(() => {
  const inBed = G.use && G.use.dataset.fx === 'sleep', hidden = dog.style.opacity === '0' || (D.goal && D.goal.hide), ballOn = typeof BL !== 'undefined' && BL.st;
  if (inBed && !hidden) D.goal = { x: +G.use.dataset.x + 275, y: 706 };
  const still = !D.mov && !hidden && !ballOn && D.hop < 0.05, rest = still && (inBed || G.use || G.sit || XO || CK || LN || CU || TY);
  dRest = rest ? dRest + 1 : 0;
  const sleep = inBed && dRest > 1, lie = !sleep && dRest > 8;
  dog.classList.toggle('dsleep', !!sleep); dog.classList.toggle('dlie', !!lie);
  if (sleep && ++dZ % 9 === 0) fx('💤', D.x + 60, D.y - 110, D.f, 1);
}, 300);
window.__x11 = { rest: () => dRest };
