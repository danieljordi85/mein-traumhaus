/* extra40.js: Zimmer der drei Freunde (Etagen 19 gelb, 20 lila, 21 blau). In jedem Zimmer wartet das Kind, das dort wohnt,
   und ein kleines Lernspiel (Nahansicht), ohne Sterne und ohne Fehlerton, mit einem Ergebnis, das man sieht:
   1 Perlenkette: das Muster weiterführen (die fertige Kette hängt am Fenster)
   2 Klangstäbe: eine kurze Melodie hören und nachspielen (drei Melodien, dann leuchtet die Bühne)
   3 Eisenbahn: fünf Wagen der Zahl nach anhängen (dann fährt der Zug in den Tunnel)
   Hilfen zeigen nie die Lösung. Hinein kommt sie über extra39.js (klingeln, Bild 🧸), hinaus über das Schild "Stadt". Der Hund kommt mit hinein. */
(function () {
  const S = window.ST, X32 = window.__x32, FW = X32 && X32.FW, X39 = window.__x39;
  if (!S || !FW || !X39 || !MAN.in_fr1 || !floors[21]) return;
  const R = (n) => Math.floor(Math.random() * n), shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = R(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const FR = TN.fr, keep = () => tnSave(), FLOOR = [0, 19, 20, 21];
  if (!Array.isArray(FR.c)) FR.c = [0, 0, 0, 0];                     // wie oft jedes Spiel schon fertig wurde (daraus die Stufe)
  if (!Array.isArray(FR.ch)) FR.ch = [];
  const today = () => 'g' + ((TN.day && TN.day.n) || 1);
  const lv = (n) => Math.min(5, 1 + Math.floor((FR.c[n] || 0) / 2));
  const here = (n) => G.f === FLOOR[n], free = () => !G.busy && !(typeof XO !== 'undefined' && XO);
  const nOf = () => FLOOR.indexOf(G.f);

  // ----- die Zimmer: wo das Kind steht, wo das Spiel ist (Fläche zum Antippen), wo sie dafür hingeht
  const ROOM = [null,
    { kx: 872, ky: 694, kh: 300, zone: [436, 296, 330, 150], gx: 600, ic: '📿' },     // gelb: Basteltisch
    { kx: 856, ky: 448, kh: 214, zone: [344, 96, 160, 350], gx: 424, ic: '🎵' },      // lila: Regal mit den Instrumenten; das Kind steht auf der Bühne am Mikrofon
    { kx: 968, ky: 694, kh: 300, zone: [376, 286, 534, 190], gx: 640, ic: '🚂' }];    // blau: Tisch mit der Eisenbahn
  const KID = [], ZONE = [], CAM = 64;                              // das Bild steht fest (wie bei der Feuerwehr): Bett links und Regal oder Bühne rechts sind beide zu sehen
  [1, 2, 3].forEach((n) => {
    const f = FLOOR[n], r = ROOM[n], key = 'fr' + n;
    S.DOOR[key] = +X39.DOORS[n - 1].dataset.x;
    FW.place(key, f, 330, CAM + 14);                               // das Schild steht immer im Bild
    FW.onIn[key] = () => {                                           // der Hund kommt mit hinein
      D.goal = null; dog.style.opacity = 1; D.f = f; floors[f].appendChild(dog); D.x = G.x - 120; D.y = 712;
      if (n === 1) chains();
      setTimeout(() => { if (here(n) && free()) hint(n); }, 1200);
    };
    KID[n] = sp(f, 'fk' + n + '_cf_1', r.kx, r.ky, r.kh, { act: 'frkid', z: Math.round(r.ky) });   // im Zimmer ohne Jacke
    const z = ZONE[n] = $('div', 'fr-zone', floors[f]); z.style.cssText = `left:${r.zone[0]}px;top:${r.zone[1]}px;width:${r.zone[2]}px;height:${r.zone[3]}px`; z.dataset.act = 'frgame'; z.dataset.x = r.gx;
  });
  const hint = (n) => { const r = ROOM[n], z = ZONE[n]; fx(r.ic, r.zone[0] + r.zone[2] / 2, r.zone[1] - 30, FLOOR[n], 1); z.classList.remove('hi'); void z.offsetWidth; z.classList.add('hi'); };
  ACT.frkid = () => { const n = nOf(); if (n < 1 || !free()) return; FW.pop(KID[n]); hint(n); };
  ACT.frgame = (x) => { const n = nOf(); if (n < 1 || !free()) return; walkTo(x, 668, () => open(n)); };
  if (nOf() > 0 && D.f !== G.f) { D.f = G.f; floors[G.f].appendChild(dog); D.x = G.x - 120; D.y = 712; D.goal = null; }   // neu geladen im Zimmer

  // ===================== 1 Perlenkette =====================
  const COL = ['#e8483f', '#f5b800', '#3d8fe0', '#3fb86a', '#a05ad8', '#ff8fc0'], TONE = [262, 294, 330, 392, 440, 523];
  const PAT = [null, ['AB'], ['AAB', 'ABB'], ['ABC'], ['AABB', 'ABAC', 'ABCB'], ['ABCD', 'AABC', 'ABBC']];
  const bv = xView('f1v', '<img class="fv-kid" src="img/fk1_cf_1.webp" alt=""><div class="fb-row"></div><div class="fb-bowls"></div>');
  const bRow = bv.querySelector('.fb-row'), bBowls = bv.querySelector('.fb-bowls'); let B = null;
  const bead = (c, cls, at) => `<div class="fb-b ${cls || ''}" ${at || ''} style="--c:${c >= 0 ? COL[c] : 'transparent'}"></div>`;
  function bStart() {
    const us = PAT[lv(1)], u = us[R(us.length)], len = u.length, all = shuffle([0, 1, 2, 3, 4, 5]), cols = all.filter((c) => c !== (all.indexOf(0) > all.indexOf(5) ? 0 : 5)), map = {}; let k = 0;   // Rot und Rosa kommen nie zusammen vor (zu ähnlich)
    [...u].forEach((ch) => { if (map[ch] === undefined) map[ch] = cols[k++]; });
    const reps = len === 2 ? 3 : 2, slots = len === 3 ? 6 : 4, seq = []; for (let i = 0; i < len * reps + slots; i++) seq.push(map[u[i % len]]);
    const bowls = [...new Set(seq)]; if (bowls.length < 4) bowls.push(cols[k]);                 // eine Farbe, die nicht dazugehört
    B = { seq, given: len * reps, len, put: Array(slots).fill(-1), bowls: shuffle(bowls), tries: 0, lock: false };
    bRow.classList.remove('done'); bBowls.innerHTML = B.bowls.map((c) => `<div class="fb-bowl" data-bowl="${c}" style="--c:${COL[c]}"><i></i><i></i><i></i><i></i><i></i></div>`).join(''); bPaint();
  }
  function bPaint() {
    let h = '', first = B.put.indexOf(-1);
    for (let i = 0; i < B.given; i += B.len) h += '<span class="fb-u">' + B.seq.slice(i, i + B.len).map((c) => bead(c)).join('') + '</span>';   // Hilfe: ein Strich unter jedem Teil, der sich wiederholt (zeigt die Länge, nicht die Farben)
    B.put.forEach((c, j) => { h += c >= 0 ? bead(c, 'me', `data-j="${j}"`) : bead(-1, 'e' + (j === first ? ' next' : '')); });
    bRow.innerHTML = h; bRow.classList.toggle('help', B.tries >= 2);
  }
  function bPut(c) { if (!B || B.lock) return; const j = B.put.indexOf(-1); if (j < 0) return; B.put[j] = c; S.bell(TONE[c], 0.03, 0.4); bPaint(); if (B.put.indexOf(-1) < 0) { B.lock = true; setTimeout(bCheck, 700); } }
  function bCheck() {
    if (XO !== 'frb' || !B) return; const bad = []; B.put.forEach((c, j) => { if (c !== B.seq[B.given + j]) bad.push(j); });
    if (!bad.length) return bDone();
    bad.forEach((j) => { const e = bRow.querySelector('[data-j="' + j + '"]'); if (e) e.classList.add('no'); });   // was nicht ins Muster passt, wackelt und rollt zurück
    setTimeout(() => { if (!B) return; bad.forEach((j) => { B.put[j] = -1; }); B.tries++; B.lock = false; if (XO === 'frb') bPaint(); }, 950);
  }
  function bDone() {
    FR.c[1]++; if (FR.d !== today()) { FR.d = today(); FR.ch = []; } FR.ch.push(B.seq.slice()); if (FR.ch.length > 3) FR.ch.shift(); keep();
    [...bRow.querySelectorAll('.fb-b')].forEach((e, i) => { e.style.animationDelay = i * 70 + 'ms'; }); bRow.classList.add('done');
    [0, 1, 2, 3].forEach((i) => S.bell([262, 330, 392, 523][i], 0.03, 0.5, 0.2 + i * 0.16));
    setTimeout(() => { if (XO === 'frb') closeX(); setTimeout(() => { chains(); if (here(1)) fx('✨', 600, 90, 19, 3); }, 650); }, 1900);
  }
  bv.addEventListener('pointerdown', (e) => {
    const bw = e.target.closest('[data-bowl]'), me = e.target.closest('[data-j]');
    if (bw) bPut(+bw.dataset.bowl); else if (me && B && !B.lock) { B.put[+me.dataset.j] = -1; bPaint(); }      // eine eigene Perle antippen = wieder herausnehmen
  });
  const chBox = $('div', 'fr-chains', floors[19]);
  function chains() {                                                // die fertigen Ketten von heute hängen am Fenster
    if (FR.d !== today()) { chBox.innerHTML = ''; return; }
    chBox.innerHTML = FR.ch.map((seq, k) => seq.map((c, i) => { const t = (i + 1) / (seq.length + 1); return `<i style="left:${Math.round(t * 250)}px;top:${Math.round(k * 34 + 30 * 4 * t * (1 - t))}px;background:${COL[c]}"></i>`; }).join('')).join('');
  }
  chains();

  // ===================== 2 Klangstäbe =====================
  const MT = [262, 294, 330, 392, 440], MC = ['#e8483f', '#f5b800', '#3fb86a', '#3d8fe0', '#a05ad8'], MLEN = [null, [3, 3, 4], [3, 4, 4], [4, 4, 5], [4, 5, 5], [5, 5, 6]];
  const mv = xView('f2v', '<img class="fv-kid" src="img/fk2_cf_1.webp" alt=""><div class="fm-prog"></div><div class="fm-ear">👂</div><div class="fm-bars">' + MC.map((c, i) => `<div class="fm-bar" data-t="${i}" style="--c:${c};height:${330 - i * 30}px"></div>`).join('') + '</div>');
  const mBars = mv.querySelector('.fm-bars'), mEar = mv.querySelector('.fm-ear'), mProg = mv.querySelector('.fm-prog'); let M = null;
  const mStop = () => { if (M) { M.tm.forEach(clearTimeout); M.tm = []; } };
  const mPaint = () => { mProg.innerHTML = [0, 1, 2].map((i) => `<b class="${i < M.k ? 'on' : ''}">🎵</b>`).join(''); };
  const mHit = (t) => { const b = mBars.children[t]; b.classList.remove('lit'); void b.offsetWidth; b.classList.add('lit'); S.bell(MT[t], 0.05, 0.7); };
  function mStart() { mStop(); M = { lens: MLEN[lv(2)], k: 0, seq: [], i: 0, fails: 0, play: false, lock: false, tm: [] }; mPaint(); mNew(900); }
  function mNew(delay) { const n = M.lens[M.k]; M.seq = []; for (let i = 0; i < n; i++) { let t; do { t = R(5); } while (i && t === M.seq[i - 1]); M.seq.push(t); } M.fails = 0; mPlay(delay); }
  function mPlay(delay) {                                            // das Kind spielt vor: die Stäbe leuchten und klingen (nach zwei Versuchen langsamer)
    mStop(); M.play = true; M.lock = false; M.i = 0; mEar.classList.add('on'); mBars.classList.add('wait'); const gap = M.fails >= 2 ? 920 : 640;
    M.seq.forEach((t, i) => M.tm.push(setTimeout(() => { if (XO === 'frm') mHit(t); }, delay + i * gap)));
    M.tm.push(setTimeout(() => { M.play = false; mEar.classList.remove('on'); mBars.classList.remove('wait'); }, delay + M.seq.length * gap));
  }
  function mTap(t) {
    if (!M || M.play || M.lock || XO !== 'frm') return; mHit(t);
    if (t !== M.seq[M.i]) { M.lock = true; M.fails++; M.tm.push(setTimeout(() => { if (XO === 'frm') mPlay(350); }, 850)); return; }   // anderer Ton: noch einmal zuhören
    M.i++; if (M.i < M.seq.length) return;
    M.lock = true; M.k++; mPaint();
    if (M.k >= 3) return mDone();
    M.tm.push(setTimeout(() => { if (XO === 'frm') mNew(500); }, 900));
  }
  function mDone() {
    FR.c[2]++; keep(); MT.forEach((f, i) => M.tm.push(setTimeout(() => { if (XO === 'frm') mHit(i); }, 500 + i * 150)));
    setTimeout(() => { if (XO === 'frm') closeX(); setTimeout(() => { if (!here(2)) return; glow.classList.add('on'); fx('🎶', 880, 230, 20, 4); FW.pop(KID[2]); setTimeout(() => glow.classList.remove('on'), 5200); }, 650); }, 1900);
  }
  mv.addEventListener('pointerdown', (e) => {
    const b = e.target.closest('[data-t]'); if (b) return mTap(+b.dataset.t);
    if (e.target.closest('.fm-ear') && M && !M.play && !M.lock && M.k < 3) mPlay(250);                          // das Ohr antippen = noch einmal hören
  });
  const glow = $('div', 'fr-glow', floors[20]);

  // ===================== 3 Eisenbahn =====================
  const WC = ['#e8483f', '#f5b800', '#3fb86a', '#3d8fe0', '#a05ad8'];
  const tv = xView('f3v', '<img class="fv-kid" src="img/fk3_cf_1.webp" alt=""><div class="ft-rail"></div><div class="ft-train"><div class="ft-loco">🚂</div><div class="ft-slots"></div></div><div class="ft-tun"></div><div class="ft-rail d"></div><div class="ft-depot"></div>');
  const tTrain = tv.querySelector('.ft-train'), tSlots = tv.querySelector('.ft-slots'), tDepot = tv.querySelector('.ft-depot'); let T = null;
  function tNums() {
    const l = lv(3), run = (s, d) => [0, 1, 2, 3, 4].map((i) => s + i * d), kind = l <= 2 ? -1 : l === 3 ? 0 : l === 4 ? 1 : R(3);
    if (l === 1) return run(1 + R(6), 1);                            // fünf Zahlen der Reihe nach, bis 10
    if (l === 2) return run(6 + R(10), 1);                           // der Reihe nach, bis 20
    if (kind === 0) return run(1 + R(11), 2);                        // in Zweierschritten
    if (kind === 1) return shuffle(Array.from({ length: 20 }, (_, i) => i + 1)).slice(0, 5).sort((a, b) => a - b);   // fünf beliebige Zahlen bis 20
    return run(0, 5);                                                // in Fünferschritten
  }
  const dots = (n) => '<u>' + Array.from({ length: n }, (_, i) => `<s class="${i % 10 >= 5 ? 'b' : ''}"></s>`).join('') + '</u>';
  const wagon = (i, at) => `<div class="ft-w" ${at} style="--c:${WC[i]}"><b>${T.dep[i]}</b>${T.tries >= 2 ? dots(T.dep[i]) : ''}</div>`;   // Hilfe: Punkte in Fünfer-Reihen zeigen, wie viel die Zahl ist
  function tStart() {
    const nums = tNums(); let dep; do { dep = shuffle(nums.slice()); } while (dep.every((v, i) => v === nums[i]));
    T = { nums, dep, slot: Array(5).fill(-1), tries: 0, lock: false }; T.slot[0] = dep.indexOf(nums[0]);   // Runde 21: der kleinste Wagen hängt schon an der Lok, so sieht sie, in welche Richtung die Zahlen grösser werden
    tTrain.classList.remove('go'); tPaint();
  }
  function tPaint() {
    const first = T.slot.indexOf(-1);
    tSlots.innerHTML = T.slot.map((i, p) => (i >= 0 ? wagon(i, p ? `data-s="${p}"` : 'data-fix="1"') : `<div class="ft-w e${p === first ? ' next' : ''}"></div>`)).join('');
    tDepot.innerHTML = T.dep.map((v, i) => (T.slot.includes(i) ? '<div class="ft-w g"></div>' : wagon(i, `data-d="${i}"`))).join('');
  }
  function tCheck() {
    if (XO !== 'frt' || !T) return; const bad = []; T.slot.forEach((i, p) => { if (T.dep[i] !== T.nums[p]) bad.push(p); });
    if (!bad.length) return tDone();
    bad.forEach((p) => { const e = tSlots.querySelector('[data-s="' + p + '"]'); if (e) e.classList.add('no'); });      // Wagen am falschen Platz wackeln und rollen zurück
    setTimeout(() => { if (!T) return; bad.forEach((p) => { T.slot[p] = -1; }); T.tries++; T.lock = false; if (XO === 'frt') tPaint(); }, 950);
  }
  function tDone() {
    FR.c[3]++; keep(); tTrain.classList.add('go'); [0, 1, 2, 3, 4, 5].forEach((i) => S.bell(i % 2 ? 175 : 196, 0.04, 0.22, 0.25 + i * 0.3));
    setTimeout(() => { if (XO === 'frt') closeX(); setTimeout(() => { if (here(3)) { fx('💨', 800, 300, 21, 3); FW.pop(KID[3]); } }, 650); }, 2700);
  }
  tv.addEventListener('pointerdown', (e) => {
    if (!T || T.lock) return; const d = e.target.closest('[data-d]'), s = e.target.closest('[data-s]');
    if (d) { const p = T.slot.indexOf(-1); if (p < 0) return; T.slot[p] = +d.dataset.d; S.bell(220, 0.03, 0.2); tPaint(); if (T.slot.indexOf(-1) < 0) { T.lock = true; setTimeout(tCheck, 700); } }
    else if (s) { T.slot[+s.dataset.s] = -1; tPaint(); }                                                           // einen angehängten Wagen antippen = abhängen
  });

  (function cam() { if (nOf() > 0) { if (!(typeof XO !== 'undefined' && XO)) camX = CAM; if (G.tx < CAM + 70) G.tx = CAM + 70; if (G.tx > CAM + 964) G.tx = CAM + 964; } requestAnimationFrame(cam); })();

  // ----- öffnen
  const VIEW = [null, ['frb', bv, bStart], ['frm', mv, mStart], ['frt', tv, tStart]];
  function open(n) { if (!here(n) || !free()) return; const v = VIEW[n]; xOpen(v[0], v[1], ROOM[n].gx, v[2]); }
  { const c0 = closeX; closeX = function () { mStop(); c0(); }; }

  window.__x40 = { FLOOR, ROOM, KID, ZONE, lv, open, enter: (n) => S.PLACE['fr' + n](), B: () => B, M: () => M, T: () => T, chains, bPut, mTap, hint };
})();
