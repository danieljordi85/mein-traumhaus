'use strict';
// ---------- Disco (Stockwerk 10) ----------
// Disco-Schalter an der Wand unter der Discokugel (Stock 3): das Musikzimmer wird zur Disco. Die Bühne fährt herein, das DJ-Pult rollt an, Lichter gehen an,
// die drei Freunde kommen tanzen, der Hund ist dabei. Auf die Bühne tippen = hinaufsteigen und Tanzschritt wechseln.
// DJ-Pult antippen = nächstes Lied. Der gleiche Schalter in der Disco schaltet sie wieder aus.
const DI = { on: false, song: 0, back: null, bar: 0, next: 0, timer: 0, out: null, mv: 0, prev: false };
const DSONG = [
  { name: 'Glitzer-Beat', bpm: 122, ch: [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]], pat: [0, 2, 1, 2, 3, 2, 1, 2], hue: 0 },
  { name: 'Regenbogen-Pop', bpm: 130, ch: [[48, 52, 55], [55, 59, 62], [57, 60, 64], [53, 57, 60]], pat: [3, -1, 2, 3, 4, -1, 2, 1], hue: 90 },
  { name: 'Sternen-Funk', bpm: 108, ch: [[50, 53, 57], [55, 59, 62], [48, 52, 55], [57, 60, 64]], pat: [0, 0, -1, 2, 1, -1, 3, 2], hue: 200 },
];
const DMV = ['dance', 'dance2', 'dance3'];
const DSX = 3392;
function dSwMake(f, x, top) { const e = $('div', 'dswitch', floors[f]); e.style.cssText = `left:${x - 52}px;top:${top}px`; e.innerHTML = '<b>🪩</b><i></i><small>Disco</small>'; e.dataset.act = 'dswitch'; e.dataset.x = x; return e; }
const dSw2 = dSwMake(2, DSX, 300), dSw10 = dSwMake(10, 250, 176); dSw10.classList.add('on'); dSw10.querySelector('small').textContent = 'Nach Hause'; dSw10.classList.add('home');

// Raum
const dBall = sp(10, 'discoball', 630, 190, 170, { cls: 'hang spin', z: 640 }); dBall.style.top = '6px';
const dStage = sp(10, 'disco_stage', 630, WALL + 134, 470, { act: 'dstage', z: 300, cls: 'droll r' });
const dDj = sp(10, 'disco_dj', 140, WALL + 142, 235, { act: 'ddj', z: 742, cls: 'droll l' }); dDj.dataset.x = 310;
const dSong = $('div', 'd-song', floors[10]);
const dLights = $('div', 'dlights', floors[10]); dLights.innerHTML = '<i></i><i></i><i></i><i></i><i></i><b></b>';
const dFr = TFR.map((f, i) => { const e = sp(10, f.img, [452, 838, 948][i], WALL + [150, 150, 136][i], 300, { act: 'dfriend', cls: 'npc dfr' }); e.dataset.fr = i; e.lb = $('div', 'fr-lb named', e); e.style.animationDelay = i * 0.17 + 's'; return e; });

// Musik: eigener kleiner Takt-Geber. Schlagzeug ist erzeugt, die Melodie spielt mit den aufgenommenen Gitarren-Tönen.
function dKick(t) { const o = AC.createOscillator(), g = AC.createGain(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.12); g.gain.setValueAtTime(0.55, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.2); o.connect(g).connect(DI.out); o.start(t); o.stop(t + 0.22); }
function dHat(t, v) { const o = AC.createOscillator(), g = AC.createGain(), f = AC.createBiquadFilter(); o.type = 'square'; o.frequency.value = 6200 + Math.random() * 900; f.type = 'highpass'; f.frequency.value = 5000; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.05); o.connect(f).connect(g).connect(DI.out); o.start(t); o.stop(t + 0.06); }
function dBass(m, t, d) { const o = AC.createOscillator(), g = AC.createGain(); o.type = 'triangle'; o.frequency.value = 440 * Math.pow(2, (m - 69) / 12); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.3, t + 0.02); g.gain.linearRampToValueAtTime(0.0001, t + d); o.connect(g).connect(DI.out); o.start(t); o.stop(t + d + 0.02); }
function dBar(t0) {
  const s = DSONG[DI.song], b = 60 / s.bpm, ch = s.ch[DI.bar % s.ch.length];
  for (let i = 0; i < 4; i++) { dKick(t0 + i * b); dHat(t0 + i * b + b / 2, 0.07); if (i % 2) dHat(t0 + i * b, 0.12); }
  for (let i = 0; i < 8; i++) {
    dBass(ch[0] - 24 + (i % 2 ? 12 : 0), t0 + i * b / 2, b * 0.42);
    const n = s.pat[i]; if (n >= 0) gtr('od', ch[n % 3] + 12 * Math.floor(n / 3) + 12, t0 + i * b / 2, b * 0.45, 0.42, DI.out);
  }
  DI.bar++;
}
function dMusic(on) {
  clearInterval(DI.timer); DI.timer = 0; if (DI.lied) { DI.lied.stop(on ? 0.25 : 1.4); DI.lied = null; }
  if (DI.out) { try { DI.out.gain.setTargetAtTime(0, AC.currentTime, 0.08); const o = DI.out; setTimeout(() => o.disconnect(), 600); } catch (_) {} DI.out = null; }
  if (!on) return;
  if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (_) {} if (typeof loadSnd === 'function') loadSnd(); }
  if (!AC) return;
  if (sfxHas('mus_disco1')) { DI.lied = sfxLoop('mus_disco' + (DI.song + 1), { f: 0.05 }); return; }
  DI.out = AC.createGain(); DI.out.gain.value = 0.55; DI.out.connect(AC.destination); DI.bar = 0; DI.next = AC.currentTime + 0.15;
  DI.timer = setInterval(() => { if (!DI.out) return; const s = DSONG[DI.song]; while (DI.next < AC.currentTime + 0.4) { dBar(DI.next); DI.next += 4 * 60 / s.bpm; } }, 120);
}
function dSongShow() { const s = DSONG[DI.song]; dSong.innerHTML = '🎵 ' + s.name; dLights.style.filter = 'hue-rotate(' + s.hue + 'deg)'; dSong.classList.remove('pop'); void dSong.offsetWidth; dSong.classList.add('pop'); }

function dEnter(quick) {
  DI.on = true; DI.prev = discoOn; discoOn = true; DI.mv = 0; window.DMOVE = 'dance';
  stage.classList.add('intown', 'indisco');
  dFr.forEach((e, i) => { e.lb.textContent = TN.n[i] || (TFR[i].girl ? 'Freundin' : 'Freund'); });
  const go = () => {
    if (!DI.on) return; dStage.classList.add('in'); dDj.classList.add('in'); [0, 0.25, 0.5, 0.75, 1, 1.25].forEach((w) => tone(70 + w * 20, 0.2, 'sawtooth', 0.05, w));
    setTimeout(() => { if (!DI.on) return; dLights.classList.add('on'); floors[10].classList.add('party'); dSongShow(); dMusic(true); dFr.forEach((e) => e.classList.add('in')); lgToast('Disco! Tippe die Bühne an und tanze.', 4200); }, quick ? 200 : 1700);
  };
  setTimeout(go, quick ? 50 : 700);
}
function dLeave() {
  DI.on = false; discoOn = DI.prev; window.DMOVE = null; dMusic(false);
  dLights.classList.remove('on'); floors[10].classList.remove('party'); dStage.classList.remove('in'); dDj.classList.remove('in'); dFr.forEach((e) => e.classList.remove('in')); dSong.innerHTML = '';
  stage.classList.remove('indisco'); const b = DI.back || { f: 2, x: DSX - 96 }; if (b.f < 4) stage.classList.remove('intown');
  goRoom(b.f, b.x);
}
// Schalter antippen: sie geht hin und drückt ihn. Im Haus geht die Disco an, in der Disco geht sie wieder aus.
ACT.dswitch = (x, el) => {
  const on10 = G.f === 10;
  walkTo(on10 ? 330 : DSX - 96, on10 ? 722 : 700, () => {
    G.face = on10 ? -1 : 1; el.classList.add('press'); tone(180, 0.06, 'square', 0.08); tone(660, 0.12, 'sine', 0.1, 0.08); tone(990, 0.2, 'sine', 0.1, 0.18);
    fx('✨', on10 ? 250 : DSX, on10 ? 200 : 330, G.f, 3);
    setTimeout(() => {
      el.classList.remove('press'); if (XO || G.use) return;
      if (on10) { if (DI.on) dLeave(); return; }
      if (G.f !== 2 || DI.on) return;
      DI.back = { f: 2, x: DSX - 96 }; goRoom(10, 630); setTimeout(() => dEnter(false), 500);
    }, 420);
  });
};
ACT.disco = () => ACT.dswitch(DSX, dSw2);   // auch die Discokugel selbst führt zum Schalter
ACT.dstage = () => {
  if (Math.abs(G.x - 630) < 70 && G.y < 620) { DI.mv = (DI.mv + 1) % 3; window.DMOVE = DMV[DI.mv]; sfx('applaus_klein', { v: 0.7 }); fx(['💃', '⭐', '🌀'][DI.mv], 630, WALL - 330, 10, 3); return; }
  walkTo(630, 640, () => { G.y = G.ty = 598; G.face = 1; tone(520, 0.1, 'sine', 0.1); tone(780, 0.18, 'sine', 0.1, 0.08); fx('✨', 630, WALL - 300, 10, 4); });
};
ACT.ddj = (x) => walkTo(310, 722, () => { G.face = -1; DI.song = (DI.song + 1) % DSONG.length; sfx('platte'); dSongShow(); if (DI.on) dMusic(true); fx('🎶', 140, WALL - 200, 10, 4); });
ACT.dfriend = (x, el) => { const i = +el.dataset.fr; npcSay({ f: 10, x: +el.dataset.x, h: 300 }, ['Das Lied ist so toll! Tanz mit!', 'Geh auf die Bühne! Wir klatschen.', 'Schau mal, wie ich tanze!'][i], frName(i)); tone(990, 0.12, 'sine', 0.06); };
setInterval(() => { if (DI.on && D.f === 10 && !D.mov && Math.random() < 0.5) { D.hop = 0.7; } }, 1600);
if (G.f === 10) { DI.back = { f: 2, x: DSX - 96 }; dEnter(true); }
window.__di = DI;
