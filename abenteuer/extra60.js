/* Rätsel mit Codes, Teil 3 (nur Abenteuer-Fassung): die Detektivgeschichte "Wer hat die Kekse geklaut?".
   dk1 Küche: die Keksdose ist leer, auf der Theke ist eine Spur. Welche Spur auf der Spurenkarte passt? (Hund)
   dk2 Krümelspur bis in den Garten, dann bei drei Orten hinhören: wo knuspert es? (Hundehütte)
   dk3 In der Hundehütte steht eine Kiste mit einem Bilder-Sudoku (4 x 4). Offen: der Hund hat die Kekse! Detektiv-Abzeichen.
   Stand in TN.ez (done, seen, dkg = Sudoku-Felder). */
(function () {
  const E = window.__ez, GHX = window.__gh;
  if (!E || !E.win || !GHX || !GHX.kit || typeof TN === 'undefined') return;
  const { GV, tap, zone, creak, clack, rattle, keep, pop } = GHX.kit;
  const EZ = E.EZ, say = E.say, toast = E.toast, chime = E.chime, wig = E.wig;
  const free = () => GHX.free();
  const one = (k, f) => (SPR[k] || []).find((e) => e.parentNode === floors[f]);
  const ew = (el) => parseFloat(el.style.width);
  const seen = (k) => { if (!EZ.seen[k]) { EZ.seen[k] = 1; keep(); } };
  const CNT = one('kitchen_counter', 0), DH = one('doghouse', 0);
  if (!CNT || !DH) return;
  E.LOOT.dk3 = ['🕵️', 'ein Detektiv-Abzeichen'];
  const opener = (V, f, start, dx) => (x) => walkTo(x + dx, 690, () => { if (!free() || G.f !== f) return; G.face = 1; V.open(x, start); });

  /* ----- Pfotenspuren (gemalt) ----- */
  const PAW = {
    hund: '<ellipse cx="50" cy="66" rx="22" ry="18"/><ellipse cx="22" cy="40" rx="8" ry="11" transform="rotate(-20 22 40)"/><ellipse cx="40" cy="26" rx="8" ry="11"/><ellipse cx="60" cy="26" rx="8" ry="11"/><ellipse cx="78" cy="40" rx="8" ry="11" transform="rotate(20 78 40)"/><path d="M18 28l-3-8M40 14v-8M60 14v-8M82 28l3-8" stroke-width="4" stroke-linecap="round"/>',
    katze: '<path d="M30 74c-8 0-10-8-6-14 4-7 10-12 26-12s22 5 26 12c4 6 2 14-6 14-6 0-10-4-20-4s-14 4-20 4z"/><circle cx="24" cy="38" r="8"/><circle cx="41" cy="26" r="8"/><circle cx="59" cy="26" r="8"/><circle cx="76" cy="38" r="8"/>',
    vogel: '<path d="M50 60V14M50 60L22 26M50 60L78 26M50 60v26" stroke-width="7" stroke-linecap="round" fill="none"/>',
    hase: '<ellipse cx="50" cy="62" rx="16" ry="26"/><ellipse cx="32" cy="26" rx="7" ry="10"/><ellipse cx="46" cy="18" rx="7" ry="10"/><ellipse cx="60" cy="20" rx="7" ry="10"/><ellipse cx="70" cy="30" rx="6" ry="9"/>' };
  const paw = (k, c, s) => `<svg viewBox="0 0 100 92" width="${s}" height="${s}" fill="${c}" stroke="${c}">${PAW[k]}</svg>`;

  /* ===================== dk1: die leere Keksdose ===================== */
  const cw = ew(CNT), JX = CNT.base.l + cw * 0.72, JY = CNT.base.t + 34;
  const jar = $('div', 'ez-o ez-jar', floors[0]); jar.style.cssText = `left:${JX - 34}px;top:${JY - 62}px;width:68px;height:62px;z-index:665`; jar.dataset.act = 'ezdose'; jar.dataset.x = JX;
  jar.innerHTML = '<svg viewBox="0 0 68 62"><g transform="rotate(-70 34 40)"><rect x="12" y="10" width="44" height="46" rx="10" fill="rgba(230,245,255,.75)" stroke="#9cc4dc" stroke-width="3"/><rect x="8" y="4" width="52" height="10" rx="5" fill="#e07aa8"/></g><circle cx="56" cy="56" r="3" fill="#c98a4a"/><circle cx="62" cy="58" r="2" fill="#c98a4a"/><circle cx="48" cy="59" r="2.4" fill="#c98a4a"/></svg>';
  const JR = [JX - 40, JY - 70, 80, 74];
  const OPTS = ['katze', 'hund', 'vogel', 'hase'];
  const V1 = GV('ez_dose');
  const T1 = { start: 'Oh nein! Die Keksdose ist leer! Wer hat die Kekse geklaut? Schau dir die Spur auf der Theke an.', ok: 'Das ist eine Hundespur! Aber wo sind die Kekse jetzt? Folge den Krümeln!' };
  function doseStart() {
    const me = V1.reset(), st = V1.st; seen('dk'); E.focus('dk1');
    const top = $('div', 'ez-dk-top', st);
    top.innerHTML = '<div class="jar">🫙</div><div class="cr">' + '<i></i>'.repeat(9) + '</div><div class="pr">' + paw('hund', '#7a5230', 150) + '</div>';
    const card = $('div', 'ez-dk-card', st); card.innerHTML = '<b>Spurenkarte</b>';
    const row = $('div', 'row', card);
    OPTS.forEach((k) => {
      const c = $('div', 'p', row); c.innerHTML = paw(k, '#4a3a5a', 110) + '<span>' + { katze: '🐱', hund: '🐶', vogel: '🐦', hase: '🐰' }[k] + '</span>';
      if (EZ.done.dk1 && k === 'hund') c.classList.add('ok');
      tap(c, () => {
        if (!V1.live(me) || EZ.done.dk1) return;
        if (k === 'hund') { c.classList.add('ok'); chime(); E.solve('dk1'); V1.later(me, 500, () => { toast(T1.ok, 5000); crumbSet(); }); }
        else { rattle(); wig(c, 'ez-no'); }
      });
    });
    if (!EZ.seen.dks) { EZ.seen.dks = 1; keep(); V1.later(me, 600, () => say(T1.start)); }
  }
  ACT.ezdose = opener(V1, 0, doseStart, -110);

  /* ===================== dk2: Krümelspur und Hinhören ===================== */
  const DW = ew(DH), DR = [DH.base.l, DH.base.t, DW, DH.base.h], DCX = DH.base.l + DW / 2;
  const crumbs = [];
  for (let x = JX + 60; x < DH.base.l - 60; x += 95) {
    const c = $('i', 'ez-crumb', floors[0]); c.style.left = x + 'px'; c.style.top = 706 + Math.sin(x / 60) * 10 + 'px'; c.style.transform = `rotate(${(x * 7) % 360}deg) scale(${0.8 + ((x / 95) % 3) * 0.15})`; crumbs.push(c);
  }
  function crumbSet() { const on = !!EZ.done.dk1 && !EZ.done.dk3; crumbs.forEach((c) => { c.style.display = on ? '' : 'none'; }); }
  crumbSet();
  const SL = one('slide', 0), BQ = one('bbq', 0);
  const EARS = [[DCX, DH.base.t - 10, 'knusper'], [BQ ? BQ.base.l + ew(BQ) / 2 : 6680, (BQ ? BQ.base.t : 348) - 10, 'wind'], [SL ? SL.base.l + ew(SL) / 2 : 8040, (SL ? SL.base.t : 277) - 10, 'vogel']];
  const ears = EARS.map(([x, y], i) => { const e = $('div', 'ez-o ez-ear2', floors[0]); e.style.cssText = `left:${x - 30}px;top:${y - 60}px;width:60px;height:60px;z-index:950`; e.textContent = '👂'; e.dataset.act = 'ezohr'; e.dataset.x = x; e.dataset.i = i; return e; });
  const earSet = () => { const on = !!EZ.done.dk1 && !EZ.done.dk2; ears.forEach((e) => { e.style.display = on ? '' : 'none'; }); };
  earSet();
  const SND = {
    knusper: () => { for (let k = 0; k < 14; k++) tone(140 + Math.random() * 260, 0.05, 'sawtooth', 0.05, k * 0.09 + (k % 3) * 0.05); },
    wind: () => { tone(300, 1.2, 'sine', 0.03); tone(340, 1.1, 'sine', 0.025, 0.3); tone(280, 1.0, 'sine', 0.02, 0.7); },
    vogel: () => { [0, 0.2, 0.42].forEach((w) => { tone(2400, 0.08, 'sine', 0.04, w); tone(3000, 0.07, 'sine', 0.04, w + 0.08); }); } };
  const T2 = { knusper: 'Hörst du das? Da knuspert etwas in der Hundehütte!', wind: 'Da hört man nur den Wind.', vogel: 'Da singt nur ein Vogel.' };
  ACT.ezohr = (x, e) => walkTo(x - 90, 700, () => {
    if (!free() || G.f !== 0 || !e || EZ.done.dk2) return; const k = EARS[+e.dataset.i][2]; E.focus('dk2'); pop(e); SND[k]();
    setTimeout(() => { toast(T2[k], 3800); if (k === 'knusper') { E.solve('dk2'); earSet(); } }, 1400);
  });

  /* ===================== dk3: die Kiste in der Hundehütte (Bilder-Sudoku) ===================== */
  const hz = zone(0, DR[0] + 20, DR[1] + 40, DR[2] - 40, DR[3] - 50, 'ezhuette', DCX); hz.style.zIndex = 940;
  const hzSet = () => { hz.style.display = EZ.done.dk2 && !EZ.done.dk3 ? '' : 'none'; }; hzSet();
  const SYM = ['🦴', '🎾', '🍪', '🐾'];
  const SOL = [[0, 1, 2, 3], [2, 3, 0, 1], [1, 0, 3, 2], [3, 2, 1, 0]];
  const EMPTY = ['0,1', '1,3', '2,0', '2,2', '3,1', '1,0', '3,3'];
  const V3 = GV('ez_huette');
  const T3 = { start: 'In der Hütte steht eine Kiste mit einem Bilder-Rätsel. In jeder Reihe, jeder Spalte und jedem Viereck ist jedes Bild nur einmal.',
    end: 'Der Hund war es! Er hat die Kekse in seiner Hütte versteckt. Du bist eine super Detektivin!' };
  function hutStart() {
    const me = V3.reset(), st = V3.st; E.focus('dk3'); let done = !!EZ.done.dk3;
    const g = EZ.dkg || {};
    const box = $('div', 'ez-dk-box', st); box.innerHTML = '<div class="lid"></div><div class="in">🍪🍪🍪</div>';
    const grid = $('div', 'ez-sudo', box);
    const val = (r, c) => (EMPTY.includes(r + ',' + c) ? (g[r + ',' + c] != null ? g[r + ',' + c] : -1) : SOL[r][c]);
    const check = () => {
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) if (val(r, c) < 0) return false;
      for (let i = 0; i < 4; i++) {
        if (new Set([0, 1, 2, 3].map((j) => val(i, j))).size < 4 || new Set([0, 1, 2, 3].map((j) => val(j, i))).size < 4) return false;
        const br = (i >> 1) * 2, bc = (i & 1) * 2; if (new Set([[0, 0], [0, 1], [1, 0], [1, 1]].map(([a, b]) => val(br + a, bc + b))).size < 4) return false;
      }
      return true;
    };
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
      const k = r + ',' + c, cell = $('div', 'c' + (EMPTY.includes(k) ? ' e' : ''), grid); cell.textContent = val(r, c) >= 0 ? SYM[val(r, c)] : '';
      if (((r >> 1) + (c >> 1)) % 2) cell.classList.add('alt');
      if (!EMPTY.includes(k)) continue;
      tap(cell, () => {
        if (done || !V3.live(me)) return; const v = ((g[k] != null ? g[k] : -1) + 2) % 5 - 1; if (v < 0) delete g[k]; else g[k] = v; EZ.dkg = g; keep();
        cell.textContent = v >= 0 ? SYM[v] : ''; wig(cell, 'ez-pr'); tone(500 + (v + 1) * 90, 0.05, 'triangle', 0.05);
        if (check()) {
          done = true; V3.later(me, 500, () => {
            grid.classList.add('ok'); clack(); creak(); box.classList.add('ez-open');
            V3.later(me, 700, () => { const d = $('img', 'ez-dk-dog', st); d.src = 'img/dog_1.webp'; d.draggable = false; [0, 0.25].forEach((w) => { tone(520, 0.12, 'square', 0.05, w); tone(380, 0.15, 'square', 0.05, w + 0.06); }); });
            V3.later(me, 900, () => { E.win('dk3', st, 512, 120); crumbSet(); hzSet(); });
            V3.later(me, 6200, () => say(T3.end));
          });
        }
      });
    }
    if (done) { box.classList.add('ez-open'); grid.classList.add('ok'); }
    if (!done && !EZ.seen.dkh) { EZ.seen.dkh = 1; keep(); V3.later(me, 600, () => say(T3.start)); }
  }
  ACT.ezhuette = opener(V3, 0, hutStart, -150);
  setInterval(() => { crumbSet(); earSet(); hzSet(); }, 1000);

  /* ----- Hilfe der Eule ----- */
  const EAR_R = EARS.map(([x, y]) => [x - 34, y - 64, 68, 68]);
  E.add({ id: 'dk1', order: 30, n: 1, steps: [
    { id: 'dk1_do', f: 0, rect: JR, done: () => !!EZ.done.dk1, view: 'g_ez_dose', say: 'In der Küche ist die Keksdose leer! Schau sie dir genau an.',
      inView: ['Auf der Theke ist eine Spur. Welche Spur auf der Karte sieht genau gleich aus?', 'Zähle die Zehen und schau, ob die Spur kleine Krallen hat.', 'Es ist die Spur mit vier Zehen und kleinen Krallen. Das ist ein Hund.'] }] });
  E.add({ id: 'dk2', order: 31, n: 1, hide: () => !EZ.done.dk1, steps: [
    { id: 'dk2_do', f: 0, rect: EAR_R[0], done: () => !!EZ.done.dk2, glow: () => EAR_R.map((r) => [0, r]), near: () => G.f === 0 && G.x > 5500,
      say: 'Folge den Krümeln in den Garten. Dort sind drei Ohren. Tippe sie an und hör genau hin, wo es knuspert.' }] });
  E.add({ id: 'dk3', order: 32, n: 1, hide: () => !EZ.done.dk2, steps: [
    { id: 'dk3_do', f: 0, rect: DR, done: () => !!EZ.done.dk3, view: 'g_ez_huette', say: 'In der Hundehütte im Garten knuspert es. Schau hinein!',
      inView: ['In jeder Reihe und jeder Spalte ist jedes Bild genau einmal: Knochen, Ball, Keks und Pfote.', 'Auch in jedem der vier kleinen Vierecke ist jedes Bild genau einmal.', 'Fang bei einer Reihe an, wo nur ein Bild fehlt. Welches fehlt dort noch?'] }] });

  const css = `
.ez-jar svg{width:100%;height:100%;display:block;filter:drop-shadow(0 2px 2px rgba(0,0,0,.25))}
.ghv-ez_dose{background:radial-gradient(ellipse at 50% 35%,#fdf1e2,#e7caa4 75%)}
.ez-dk-top{position:absolute;left:112px;top:70px;width:800px;height:260px;border-radius:24px;background:linear-gradient(#fffaf2,#f1e4cf);box-shadow:0 10px 20px rgba(80,40,20,.25)}
.ez-dk-top .jar{position:absolute;left:40px;top:40px;font-size:150px;transform:rotate(-70deg)}
.ez-dk-top .cr i{position:absolute;width:12px;height:9px;border-radius:40%;background:#c98a4a}
.ez-dk-top .cr i:nth-child(1){left:220px;top:190px}.ez-dk-top .cr i:nth-child(2){left:250px;top:170px}.ez-dk-top .cr i:nth-child(3){left:285px;top:200px}.ez-dk-top .cr i:nth-child(4){left:320px;top:180px}.ez-dk-top .cr i:nth-child(5){left:350px;top:210px}.ez-dk-top .cr i:nth-child(6){left:640px;top:200px}.ez-dk-top .cr i:nth-child(7){left:690px;top:190px}.ez-dk-top .cr i:nth-child(8){left:720px;top:215px}.ez-dk-top .cr i:nth-child(9){left:260px;top:220px}
.ez-dk-top .pr{position:absolute;left:440px;top:40px;transform:rotate(18deg);opacity:.85;filter:blur(.6px)}
.ez-dk-card{position:absolute;left:112px;top:370px;width:800px;padding:14px 0 18px;border-radius:24px;background:#fffaf0;box-shadow:0 10px 20px rgba(80,40,20,.25);text-align:center;color:#5a2a7a}
.ez-dk-card b{font-size:30px}
.ez-dk-card .row{display:flex;justify-content:center;gap:28px;margin-top:10px}
.ez-dk-card .p{width:160px;height:200px;border-radius:20px;background:#f6efe2;box-shadow:inset 0 0 0 4px #e0cfa8;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;cursor:pointer}
.ez-dk-card .p span{font-size:40px}
.ez-dk-card .p.ok{background:#e6f7dc;box-shadow:inset 0 0 0 5px #2fa84f,0 0 18px #9be38a}
.ez-crumb{position:absolute;width:13px;height:10px;border-radius:40%;background:#c98a4a;box-shadow:inset -2px -2px 0 rgba(0,0,0,.18);z-index:650;pointer-events:none}
.ez-ear2{font-size:40px;line-height:60px;text-align:center;border-radius:50%;background:rgba(255,255,255,.85);box-shadow:0 0 0 4px #ffd24a,0 4px 10px rgba(0,0,0,.3);animation:ezpulse 1.4s ease-in-out infinite}
.ghv-ez_huette{background:radial-gradient(ellipse at 50% 45%,#8a5a3a,#3a2416 80%)}
.ez-dk-box{position:absolute;left:252px;top:120px;width:520px;height:560px}
.ez-dk-box .lid{position:absolute;left:-14px;right:-14px;top:0;height:70px;border-radius:20px;background:linear-gradient(#d9a46a,#a8703a);box-shadow:inset 0 0 0 6px #f3d27a;transform-origin:50% 0;transition:transform .8s;z-index:3}
.ez-dk-box.ez-open .lid{transform:perspective(800px) rotateX(75deg) translateY(-90px)}
.ez-dk-box .in{position:absolute;left:0;right:0;top:20px;text-align:center;font-size:70px;opacity:0;transition:opacity .6s .5s}
.ez-dk-box.ez-open .in{opacity:1}
.ez-sudo{position:absolute;left:0;top:60px;width:520px;height:500px;border-radius:0 0 24px 24px;background:linear-gradient(#e9bd84,#c48a4e);box-shadow:inset 0 0 0 6px #f3d27a,0 14px 24px rgba(0,0,0,.45);display:grid;grid-template-columns:repeat(4,104px);grid-auto-rows:104px;gap:8px;padding:36px 34px;box-sizing:border-box;justify-content:center}
.ez-sudo .c{border-radius:16px;background:#fff6e6;font-size:62px;line-height:104px;text-align:center;box-shadow:inset 0 -4px 0 rgba(0,0,0,.08)}
.ez-sudo .c.alt{background:#ffe9c8}
.ez-sudo .c.e{background:#fffdf8;box-shadow:inset 0 0 0 4px #ffd24a;cursor:pointer}
.ez-sudo.ok .c{box-shadow:0 0 12px #fff6a8}
.ez-dk-dog{position:absolute;left:760px;top:330px;height:330px;animation:ezdog .8s ease-out both}
@keyframes ezdog{0%{transform:translateX(200px)}100%{transform:none}}
`;
  const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
})();
