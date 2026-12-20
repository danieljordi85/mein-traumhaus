/* Rätsel mit Codes, Teil 2 (nur Abenteuer-Fassung): zehn eigene Verstecke, jedes ein anderes Rätsel wie in einem Escape Room für Kinder.
   Jedes gelöste Rätsel gibt einen kleinen Schatz. Die Eule (extra58) hilft bei allen in drei Stufen.
   wa  Bad: bunte Enten vor der Badewanne zeigen die Reihenfolge der Knöpfe an der Waschmaschine (Farbschloss).
   ka  Baumhaus: Schatzkarte an der Wand, der Weg darauf öffnet das Pfeilschloss an der Spielzeugkiste.
   fe  Garten: drei Laternen im Baum blinken 2, 5 und 1 Mal, das ist der Code der kleinen Feentür am Stamm.
   gs  Geheimschrift: Zettel auf dem Schreibtisch (Spielzimmer), Tabelle am Kühlschrank, das Wort heisst SOFA.
   sh  Spielzimmer: Schattenbild, Spielsachen auf den richtigen Schatten ziehen.
   wg  Küche: goldene Waage, Früchte drauflegen, bis sie gerade ist (Apfel = 6, Birne = 3, Kirsche = 1).
   gl  Esstisch: vier Wassergläser singen eine Melodie, nachspielen (drei Runden).
   lb  Dachboden: Irrgarten, die Maus zum Käse ziehen.
   bk  Garten: Briefkasten mit Rätsel und Buchstabenschloss (KAMM).
   ud  Dachboden: Katzenbild, fünf Unterschiede finden.
   Stand in TN.ez (done, seen). Bilder: ez_briefkasten, ez_feentuer, ez_waage. */
if (typeof MAN !== 'undefined') Object.assign(MAN, {
  ez_briefkasten: { w: 314, h: 420, box: [0, 0, 314, 420] }, ez_feentuer: { w: 414, h: 420, box: [0, 0, 414, 420] }, ez_waage: { w: 423, h: 420, box: [0, 0, 423, 420] } });
(function () {
  const E = window.__ez, GHX = window.__gh;
  if (!E || !GHX || !GHX.kit || typeof TN === 'undefined' || !MAN.ez_waage) return;
  const { GV, tap, zone, creak, clack, rattle, keep, pop } = GHX.kit;
  const EZ = E.EZ, say = E.say, toast = E.toast, chime = E.chime, fanfare = E.fanfare, wig = E.wig;
  const free = () => GHX.free();
  const one = (k, f) => (SPR[k] || []).find((e) => e.parentNode === floors[f]);
  const R = (el, a, b, c, d) => el ? [el.base.l + (a || 0), el.base.t + (b || 0), (c != null ? c : parseFloat(el.style.width)), (d != null ? d : el.base.h)] : null;
  const ew = (el) => parseFloat(el.style.width);
  const el = (f, cls, l, t, w, h, z, act, x) => { const d = $('div', 'ez-o ' + cls, floors[f]); d.style.cssText = `left:${l}px;top:${t}px;width:${w}px;height:${h}px;z-index:${z}`; if (act) { d.dataset.act = act; d.dataset.x = x != null ? x : l + w / 2; } return d; };
  const seen = (k) => { if (!EZ.seen[k]) { EZ.seen[k] = 1; keep(); } };
  const ding = (f, v) => { tone(f, 0.9, 'sine', v || 0.09); tone(f * 2.01, 0.5, 'sine', (v || 0.09) * 0.3); };

  /* ----- Schätze ----- */
  const LOOT = { wa: ['👑', 'eine Krone'], ka: ['🧭', 'einen Kompass'], fe: ['🪄', 'einen Zauberstab'], gs: ['🏅', 'eine Medaille'], sh: ['🔮', 'eine Kristallkugel'],
    wg: ['🐚', 'eine Muschel'], gl: ['📿', 'eine Perlenkette'], lb: ['🪙', 'eine Goldmünze'], bk: ['💎', 'einen Diamanten'], ud: ['🌟', 'einen Glitzerstern'] };
  const LT = (id) => 'Super! Du hast einen Schatz gefunden: ' + LOOT[id][1] + '!';
  function win(id, host, x, y) {
    if (!E.solve(id)) return false;
    fanfare();
    if (host) { const p = $('div', 'ez-prize', host); p.textContent = LOOT[id][0]; if (x != null) { p.style.left = x + 'px'; p.style.top = y + 'px'; } }
    setTimeout(() => toast(LT(id), 4200), 1000);
    return true;
  }
  E.LOOT = LOOT; E.win = win;
  // die gefundenen Schätze stehen in der Eulen-Karte
  const card = document.getElementById('ez-card');
  if (card) { const lo = $('div', 'ez-loot', card); setInterval(() => { if (!card.classList.contains('on')) return; const s = Object.keys(LOOT).filter((k) => EZ.done[k]).map((k) => LOOT[k][0]).join(''); if (lo.textContent !== s) lo.textContent = s; }, 400); }
  const opener = (V, f, start, dx) => (x) => walkTo(x + (dx == null ? -60 : dx), 690, () => { if (!free() || G.f !== f) return; G.face = 1; V.open(x, start); });

  /* ===================== 1. Enten und Waschmaschine (Bad) ===================== */
  const TUB = one('bathtub', 1), WSH = one('washer', 1);
  if (TUB && WSH) {
    const COL = { blau: '#2f7de1', gelb: '#f2c81c', rot: '#e5354a', gruen: '#2fa84f' };
    const DUCKS = ['blau', 'gelb', 'rot', 'gruen'];
    const duck = (c) => `<svg viewBox="0 0 64 54"><path d="M8 32c0-9 8-14 17-12 0-9 7-15 15-14 9 1 13 9 11 16l9 0-6 7c2 13-10 21-25 21C15 50 8 44 8 32z" fill="${c}" stroke="rgba(0,0,0,.28)" stroke-width="2"/><circle cx="42" cy="15" r="3.2" fill="#222"/><path d="M51 18l11 2-10 5z" fill="#ff8a1c"/><path d="M17 33c7 6 15 6 21 0" stroke="rgba(255,255,255,.6)" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
    const DX = TUB.base.l + 30, DY = 642;
    DUCKS.forEach((c, i) => { const d = el(1, 'ez-duck', DX + i * 62, DY, 54, 46, 720); d.innerHTML = '<img src="img/ez_o_ente_' + c + '.webp" draggable="false">'; d.style.transform = `rotate(${[-4, 3, -2, 4][i]}deg)`; });
    const DR = [DX - 6, DY - 6, 62 * 4 + 4, 58];
    const ww = ew(WSH), WR = [WSH.base.l + ww * 0.14, WSH.base.t + 4, ww * 0.72, 62];
    const dots = el(1, 'ez-wdots', WR[0] + WR[2] / 2 - 46, WR[1] + 14, 92, 26, 700, 'ezwasch', WSH.base.l + ww / 2);
    dots.innerHTML = ['rot', 'gruen', 'blau', 'gelb'].map((c) => `<i style="background:${COL[c]}"></i>`).join('');
    const V = GV('ez_wasch');
    const BTN = ['rot', 'gruen', 'blau', 'gelb'];
    function start() {
      const me = V.reset(), st = V.st; seen('wa'); E.focus('wa'); let seq = [], done = !!EZ.done.wa;
      const m = $('div', 'ez-wm', st);
      m.innerHTML = '<div class="pan"><div class="dk"><img src="img/ez_o_ente_gelb.webp" draggable="false"></div><div class="bt"></div></div><div class="sl"></div><div class="por"><div class="in"><span class="sock">🧦</span></div><div class="dr"><i></i></div></div>';
      const bt = m.querySelector('.bt'), sl = m.querySelector('.sl'), por = m.querySelector('.por');
      const slots = [0, 1, 2, 3].map(() => $('i', '', sl));
      const show = () => slots.forEach((s, i) => { s.style.background = seq[i] ? COL[seq[i]] : ''; s.classList.toggle('on', !!seq[i]); });
      BTN.forEach((c, i) => {
        const b = $('div', 'b', bt); b.style.background = COL[c];
        tap(b, () => {
          if (done || !V.live(me) || seq.length >= 4) return; seq.push(c); show(); wig(b, 'ez-pr'); ding([392, 494, 587, 698][i], 0.07);
          if (seq.length < 4) return;
          if (seq.every((x, j) => x === DUCKS[j])) {
            done = true; [0, 0.12, 0.24].forEach((w) => tone(880, 0.05, 'square', 0.06, w));
            V.later(me, 500, () => { creak(); por.classList.add('ez-open'); win('wa', st, 512, 520); });
          } else V.later(me, 450, () => { rattle(); wig(sl, 'ez-no'); V.later(me, 500, () => { seq = []; show(); }); });
        });
      });
      if (done) { seq = DUCKS.slice(); show(); por.classList.add('ez-open'); }
    }
    ACT.ezwasch = opener(V, 1, start, -90);
    E.add({ id: 'wa', order: 20, n: 1, steps: [
      { id: 'wa_see', f: 1, rect: WR, done: () => !!(EZ.seen.wa || EZ.done.wa), say: 'Die Waschmaschine im Badezimmer hat vier bunte Knöpfe. Schau sie dir an.' },
      { id: 'wa_code', f: 1, rect: DR, done: () => !!EZ.done.wa, view: 'g_ez_wasch', glow: () => [[1, DR], [1, WR]],
        say: 'Vor der Badewanne stehen bunte Enten in einer Reihe. Drück die Knöpfe an der Waschmaschine in der gleichen Reihenfolge.',
        inView: ['Drück die vier Knöpfe in der richtigen Reihenfolge. Die Ente ist ein Tipp.', 'Schau dir die Enten vor der Badewanne an. Von links nach rechts.', 'Zuerst blau, dann gelb, dann rot und dann grün.'] }] });
  }

  /* ===================== 2. Schatzkarte und Pfeilschloss (Baumhaus) ===================== */
  const TB3 = one('toybox', 3);
  if (TB3) {
    const MX = 1215, MY = 140, MR = [MX, MY, 170, 128];
    const PATH = ['U', 'R', 'R', 'D', 'R'], ARW = { U: '⬆', R: '➡', D: '⬇', L: '⬅' };
    function mapSvg(big) {      // 5 x 4 Felder, Start beim Baum unten links
      const c = 100, x0 = 60, y0 = 50, cx = (i) => x0 + c * i + c / 2, cy = (j) => y0 + c * j + c / 2;
      let s = `<svg viewBox="0 0 620 500"><defs><filter id="ezrg${big ? 1 : 0}"><feTurbulence baseFrequency=".035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="9"/></filter></defs>`
        + `<image href="img/ez_o_karte.webp" x="-8" y="-4" width="636" height="508" preserveAspectRatio="none"/>`;
      for (let i = 0; i <= 5; i++) s += `<line x1="${x0 + c * i}" y1="${y0}" x2="${x0 + c * i}" y2="${y0 + 4 * c}" stroke="#d9bb84" stroke-width="2" stroke-dasharray="6 8"/>`;
      for (let j = 0; j <= 4; j++) s += `<line x1="${x0}" y1="${y0 + c * j}" x2="${x0 + 5 * c}" y2="${y0 + c * j}" stroke="#d9bb84" stroke-width="2" stroke-dasharray="6 8"/>`;
      const deco = [[3, 0, '🏠'], [4, 1, '🌷'], [1, 0, '🌲'], [1, 3, '🪨'], [4, 3, '🌲'], [0, 0, '🌻'], [3, 1, '🦆']];
      deco.forEach(([i, j, e]) => { s += `<text x="${cx(i)}" y="${cy(j) + 18}" text-anchor="middle" font-size="46" opacity=".8">${e}</text>`; });
      let p = [0, 3], d = `M${cx(0)} ${cy(3)}`; const pts = [p.slice()];
      PATH.forEach((k) => { if (k === 'U') p[1]--; if (k === 'D') p[1]++; if (k === 'R') p[0]++; if (k === 'L') p[0]--; d += ` L${cx(p[0])} ${cy(p[1])}`; pts.push(p.slice()); });
      s += `<path d="${d}" fill="none" stroke="#c0392b" stroke-width="9" stroke-dasharray="4 16" stroke-linecap="round" stroke-linejoin="round"/>`;
      for (let k = 0; k < PATH.length; k++) {   // kleine Pfeilspitzen auf jedem Wegstück
        const [a, b] = [pts[k], pts[k + 1]], mx = (cx(a[0]) + cx(b[0])) / 2, my = (cy(a[1]) + cy(b[1])) / 2, ang = { U: -90, D: 90, R: 0, L: 180 }[PATH[k]];
        s += `<path d="M-12 -13L14 0L-12 13z" fill="#c0392b" transform="translate(${mx} ${my}) rotate(${ang})"/>`;
      }
      s += `<text x="${cx(0)}" y="${cy(3) + 22}" text-anchor="middle" font-size="58">🌳</text>`;
      s += `<g transform="translate(${cx(3)} ${cy(3)})" stroke="#c0392b" stroke-width="13" stroke-linecap="round"><path d="M-26 -26L26 26M26 -26L-26 26"/></g></svg>`;
      return s;
    }
    const mp = el(3, 'ez-map', MR[0], MR[1], MR[2], MR[3], 300, 'ezkarte'); mp.innerHTML = mapSvg(0);
    const tw = ew(TB3), LR = [TB3.base.l + tw / 2 - 24, TB3.base.t + 78, 48, 60];
    const lk = el(3, 'ez-alock', LR[0], LR[1], LR[2], LR[3], 900, 'ezpfeil', TB3.base.l + tw / 2); lk.innerHTML = '<img src="img/ez_o_pfeilschloss.webp" draggable="false">';
    const MV = GV('ez_karte'), PV = GV('ez_pfeil');
    function mapStart() { const me = MV.reset(); seen('ka'); E.focus('ka'); const m = $('div', 'ez-bigmap', MV.st); m.innerHTML = mapSvg(1); MV.later(me, 500, () => { if (!EZ.seen.kat) { EZ.seen.kat = 1; keep(); say('Eine Schatzkarte! Der Weg fängt beim Baum an.'); } }); }
    function lockStart() {
      const me = PV.reset(), st = PV.st; seen('kal'); E.focus('ka'); let seq = [], done = !!EZ.done.ka;
      const bx = $('div', 'ez-abox', st);
      bx.innerHTML = '<div class="lid"></div><div class="body"><div class="pl"><div class="sl"></div><div class="pad"></div></div></div>';
      const sl = bx.querySelector('.sl'), pad = bx.querySelector('.pad');
      const slots = PATH.map(() => $('i', '', sl));
      const show = () => slots.forEach((s, i) => { s.textContent = seq[i] ? ARW[seq[i]] : ''; });
      [['U', 1, 0], ['L', 0, 1], ['R', 2, 1], ['D', 1, 2]].forEach(([k, gx, gy]) => {
        const b = $('div', 'k', pad); b.textContent = ARW[k]; b.style.left = gx * 96 + 'px'; b.style.top = gy * 84 + 'px';
        tap(b, () => {
          if (done || !PV.live(me) || seq.length >= PATH.length) return; seq.push(k); show(); wig(b, 'ez-pr'); tone(520 + seq.length * 70, 0.07, 'square', 0.05);
          if (seq.length < PATH.length) return;
          if (seq.every((x, j) => x === PATH[j])) { done = true; PV.later(me, 400, () => { clack(); creak(); bx.classList.add('ez-open'); win('ka', st, 512, 250); }); }
          else PV.later(me, 450, () => { rattle(); wig(sl, 'ez-no'); PV.later(me, 500, () => { seq = []; show(); }); });
        });
      });
      if (done) { seq = PATH.slice(); show(); bx.classList.add('ez-open'); }
    }
    ACT.ezkarte = opener(MV, 3, mapStart, -40);
    ACT.ezpfeil = opener(PV, 3, lockStart, -110);
    E.add({ id: 'ka', order: 21, n: 1, steps: [
      { id: 'ka_map', f: 3, rect: MR, done: () => !!(EZ.seen.ka || EZ.done.ka), say: 'Im Baumhaus hängt eine Schatzkarte an der Wand. Schau sie dir an.' },
      { id: 'ka_lock', f: 3, rect: LR, done: () => !!EZ.done.ka, view: 'g_ez_pfeil', glow: () => [[3, MR], [3, LR]],
        say: 'An der Spielzeugkiste im Baumhaus ist ein Schloss mit Pfeilen. Mach den Weg von der Karte nach.',
        inView: ['Drück die Pfeile so, wie der Weg auf der Schatzkarte geht. Es sind fünf Schritte.', 'Der Weg fängt beim Baum an. Zuerst geht er nach oben.', 'Oben, rechts, rechts, unten, rechts.'] }] });
  }

  /* ===================== 3. Laternen und Feentür (Garten) ===================== */
  {
    const FX = 9542, FY = 612, FH = 104;
    const door = sp(0, 'ez_feentuer', FX, FY, FH, { act: 'ezfee', z: 640 }); door.classList.add('ez-fdoor');
    const DW = FH * MAN.ez_feentuer.w / MAN.ez_feentuer.h, FR = [FX - DW / 2, FY - FH, DW, FH];
    const LC = [['#e5354a', 2, 9410, 236], ['#2f7de1', 5, 9540, 196], ['#f2c81c', 1, 9676, 244]];
    const lan = (c) => `<svg viewBox="0 0 50 92"><path d="M25 0v14" stroke="#6b4a2a" stroke-width="2"/><path d="M14 16h22l-3 8H17z" fill="#b98a2f"/><path d="M12 26h26c4 0 6 3 6 7v34c0 4-2 7-6 7H12c-4 0-6-3-6-7V33c0-4 2-7 6-7z" fill="${c}"/><path d="M12 30h26v38H12z" fill="#fff" opacity=".35" class="gl"/><path d="M14 76h22l-3 8H17z" fill="#b98a2f"/><circle cx="25" cy="49" r="7" fill="#fff8d0" class="fl"/></svg>`;
    const LR_ = [];
    const lans = LC.map(([c, n, x, y], i) => { const d = el(0, 'ez-lan', x - 22, y - 80, 44, 82, 660, 'ezlan', x); d.dataset.i = i; d.innerHTML = '<img src="img/ez_o_lat_' + ['rot', 'blau', 'gelb'][i] + '.webp" draggable="false">'; d.style.setProperty('--c', c); { const T = one('tree', 0); if (T) { T.appendChild(d); d.style.left = (x - 22 - T.base.l) + 'px'; d.style.top = (y - 80 - T.base.t) + 'px'; d.style.zIndex = 5; d.style.pointerEvents = 'auto'; } } LR_.push([x - 30, y - 86, 60, 94]); return d; });
    const LA = [9376, 106, 330, 150];
    let busy = false;
    ACT.ezlan = (x, e) => walkTo(x - 50, 700, () => {
      if (!free() || G.f !== 0 || busy || !e) return; const i = +e.dataset.i, [, n] = LC[i], d = lans[i]; busy = true; seen('fel'); E.focus('fe');
      for (let k = 0; k < n; k++) setTimeout(() => { d.classList.add('lit'); ding(660 + i * 120, 0.07); setTimeout(() => d.classList.remove('lit'), 330); }, 300 + k * 650);
      setTimeout(() => { busy = false; }, 300 + n * 650);
    });
    const V = GV('ez_fee'), DC = [['#e5354a', 0.401], ['#2f7de1', 0.497], ['#f2c81c', 0.596]], CODE = [2, 5, 1];
    function start() {
      const me = V.reset(), st = V.st; seen('fe'); E.focus('fe'); let done = !!EZ.done.fe, chk = 0; const val = EZ.fed || [0, 0, 0];
      const H = 500, W = H * MAN.ez_feentuer.w / MAN.ez_feentuer.h, L = 512 - W / 2, T = 70;
      const hole = $('div', 'ez-fhole', st); hole.style.cssText = `left:${L + W * 0.2}px;top:${T + H * 0.14}px;width:${W * 0.6}px;height:${H * 0.78}px`;
      const im = $('img', 'ez-fbig', st); im.src = 'img/ez_feentuer.webp'; im.draggable = false; im.style.cssText = `left:${L}px;top:${T}px;width:${W}px;height:${H}px`;
      const ds = DC.map(([c, fx], i) => {
        const b = $('div', 'ez-fdial', st); b.style.cssText = `left:${512 + (i - 1) * 120 - 44}px;top:${T + H + 22}px;background:${c}`; b.textContent = val[i];
        tap(b, () => {
          if (done || !V.live(me)) return; val[i] = (val[i] + 1) % 10; b.textContent = val[i]; EZ.fed = val; wig(b, 'ez-pr'); tone(600 + val[i] * 40, 0.05, 'square', 0.05);
          const my = ++chk; V.later(me, 900, () => {
            if (my !== chk || done || !CODE.every((n, j) => val[j] === n)) return; done = true; keep(); [0, 0.11, 0.22].forEach((w) => tone(1047, 0.05, 'sine', 0.07, w));
            V.later(me, 500, () => { creak(); im.classList.add('ez-open'); win('fe', st, 512, T + H * 0.45); });
          });
        });
        return b;
      });
      if (done) { im.classList.add('ez-open'); }
    }
    ACT.ezfee = opener(V, 0, start, -90);
    E.add({ id: 'fe', order: 22, n: 1, steps: [
      { id: 'fe_see', f: 0, rect: FR, done: () => !!(EZ.seen.fe || EZ.done.fe), say: 'Unten am grossen Baum im Garten ist eine kleine Tür. Schau sie dir an.' },
      { id: 'fe_code', f: 0, rect: LA, done: () => !!EZ.done.fe, view: 'g_ez_fee', glow: () => LR_.map((r) => [0, r]).concat([[0, FR]]),
        say: 'Im Baum hängen drei Laternen. Tippe jede an und zähle, wie oft sie blinkt.',
        inView: ['Jede Farbe ist eine Zahl. Im Baum hängen Laternen in den gleichen Farben.', 'Tippe eine Laterne an und zähle, wie oft sie blinkt.', 'Rot ist zwei, blau ist fünf und gelb ist eins.'] }] });
  }

  /* ===================== 4. Geheimschrift (Spielzimmer, Küche, Wohnzimmer) ===================== */
  const DESK = one('desk', 2), FRG = one('fridge', 0), SOFA = one('sofa', 0);
  if (DESK && FRG && SOFA) {
    const GLY = {
      mond: ['#6a4bd0', '<path d="M38 6a24 24 0 1 0 16 40A20 20 0 1 1 38 6z"/>'],
      blume: ['#e85aa0', '<circle cx="30" cy="14" r="10"/><circle cx="46" cy="26" r="10"/><circle cx="40" cy="44" r="10"/><circle cx="20" cy="44" r="10"/><circle cx="14" cy="26" r="10"/><circle cx="30" cy="30" r="8" fill="#f2c81c"/>'],
      tropfen: ['#2f9de1', '<path d="M30 4C22 18 12 28 12 38a18 18 0 0 0 36 0C48 28 38 18 30 4z"/>'],
      dreieck: ['#2fa84f', '<path d="M30 6l26 46H4z"/>'],
      herz: ['#e5354a', '<path d="M30 52C12 39 5 29 5 19 5 11 11 6 18 6c5 0 9 3 12 7 3-4 7-7 12-7 7 0 13 5 13 13 0 10-7 20-25 33z"/>'],
      stern: ['#f2a81c', '<path d="M30 4l7.6 15.6 17.2 2.5-12.4 12.1 2.9 17.1L30 43.2 14.7 51.3l2.9-17.1L5.2 22.1l17.2-2.5z"/>'],
      quadrat: ['#8a5a2a', '<rect x="8" y="8" width="44" height="44" rx="6"/>'],
      kreis: ['#e57a1c', '<circle cx="30" cy="30" r="24"/>'] };
    const g = (k, s) => `<svg viewBox="0 0 60 60" width="${s}" height="${s}" fill="${GLY[k][0]}">${GLY[k][1]}</svg>`;
    const WORD = ['mond', 'blume', 'tropfen', 'dreieck'];
    const TAB = [['herz', 'L'], ['mond', 'S'], ['stern', 'T'], ['blume', 'O'], ['quadrat', 'E'], ['tropfen', 'F'], ['kreis', 'B'], ['dreieck', 'A']];
    const dw = ew(DESK), NR = [DESK.base.l + dw * 0.5 - 40, DESK.base.t + 70, 80, 56];
    const nt = el(2, 'ez-note', NR[0], NR[1], NR[2], NR[3], 900, 'eznote', DESK.base.l + dw / 2); nt.innerHTML = WORD.map((k) => g(k, 16)).join('');
    const fw = ew(FRG), TR = [FRG.base.l + fw * 0.56, FRG.base.t + 70, 64, 78];
    const tb = el(0, 'ez-tabm', TR[0], TR[1], TR[2], TR[3], 900, 'eztab', FRG.base.l + fw / 2); tb.innerHTML = '<i></i>' + TAB.slice(0, 4).map(([k, b]) => '<p>' + g(k, 11) + '=' + b + '</p>').join('');
    const sw = ew(SOFA), SR = [SOFA.base.l + sw * 0.3, SOFA.base.t + 96, sw * 0.4, 70];
    const sz = zone(0, SR[0], SR[1], SR[2], SR[3], 'ezsofa', SR[0] + SR[2] / 2); sz.style.zIndex = 900;
    setInterval(() => { sz.style.display = EZ.seen.gs && !EZ.done.gs ? '' : 'none'; }, 500);
    const NV = GV('ez_note'), TV = GV('ez_tab');
    const GST = { note: 'Ein Zettel mit Geheimschrift! Wo ist der Schatz versteckt?', tab: 'Eine Tabelle für Geheimschrift! Neben jedem Zeichen steht ein Buchstabe.' };
    function noteStart() {
      const me = NV.reset(); seen('gs'); E.focus('gs');
      const p = $('div', 'ez-paper', NV.st); p.innerHTML = '<h3>Der Schatz ist hier:</h3><div class="row">' + WORD.map((k) => '<span>' + g(k, 120) + '<u></u></span>').join('') + '</div>';
      tap(p, () => say(GST.note)); if (!EZ.seen.gsn) { EZ.seen.gsn = 1; keep(); NV.later(me, 600, () => say(GST.note)); }
    }
    function tabStart() {
      const me = TV.reset(); seen('gst'); E.focus('gs');
      const p = $('div', 'ez-paper ez-tab', TV.st); p.innerHTML = '<h3>Geheimschrift</h3><div class="grid">' + TAB.map(([k, b]) => '<p>' + g(k, 76) + '<b>=</b><em>' + b + '</em></p>').join('') + '</div>';
      tap(p, () => say(GST.tab)); if (!EZ.seen.gstn) { EZ.seen.gstn = 1; keep(); TV.later(me, 600, () => say(GST.tab)); }
    }
    ACT.eznote = opener(NV, 2, noteStart, -100);
    ACT.eztab = opener(TV, 0, tabStart, -120);
    ACT.ezsofa = (x) => walkTo(x - 140, 700, () => {
      if (!free() || G.f !== 0 || EZ.done.gs) return; G.face = 1;
      const p = $('div', 'ez-fprize', floors[0]); p.textContent = LOOT.gs[0]; p.style.left = x - 40 + 'px'; p.style.top = SR[1] - 30 + 'px'; setTimeout(() => p.remove(), 3600);
      pop(sz); win('gs');
    });
    E.add({ id: 'gs', order: 23, n: 1, steps: [
      { id: 'gs_note', f: 2, rect: NR, done: () => !!(EZ.seen.gs || EZ.done.gs), say: 'Auf dem Schreibtisch im Spielzimmer liegt ein Zettel mit Geheimschrift.' },
      { id: 'gs_tab', f: 0, rect: TR, done: () => !!(EZ.seen.gst || EZ.done.gs), view: 'g_ez_note',
        say: 'Für die Geheimschrift brauchst du eine Tabelle. Sie hängt an der Kühlschranktür in der Küche.',
        inView: ['Jedes Zeichen ist ein Buchstabe. Dafür brauchst du eine Tabelle.', 'Die Tabelle hängt an der Kühlschranktür in der Küche.'] },
      { id: 'gs_find', f: 0, rect: SR, done: () => !!EZ.done.gs, view: 'g_ez_tab', glow: () => [[0, SR]],
        say: 'Lies die Geheimschrift mit der Tabelle. Das Wort sagt dir, wo der Schatz versteckt ist.',
        inView: ['Such jedes Zeichen vom Zettel in der Tabelle. Daneben steht der Buchstabe.', 'Mond ist S, Blume ist O. Wie geht es weiter?', 'Das Wort heisst Sofa. Schau beim Sofa im Wohnzimmer nach!'] }] });
  }

  /* ===================== 5. Schattenbild (Spielzimmer) ===================== */
  const BB = one('beanbag', 2);
  const SHS = ['teddy', 'guitar', 'unicorn', 'floor_lamp'].map((k) => [k, (SPR[k] || [])[0]]).filter(([, e]) => e && e.im);
  const DEC = ['vase', 'discoball'].map((k) => [k, (SPR[k] || [])[0]]).filter(([, e]) => e && e.im);
  if (BB && SHS.length === 4) {
    const BR = [BB.base.l + 30, 150, 210, 150];
    const bd = el(2, 'ez-shb', BR[0], BR[1], BR[2], BR[3], 300, 'ezschatten');
    SHS.forEach(([k, e], i) => { const m = $('img', '', bd); m.src = e.im.src; m.style.cssText = `left:${12 + i * 48}px;height:${[70, 80, 70, 92][i]}px`; m.draggable = false; });
    const V = GV('ez_schatten');
    function start() {
      const me = V.reset(), st = V.st; seen('sh'); E.focus('sh'); let left = 4;
      const sheet = $('div', 'ez-sheet', st);
      const SX = [170, 380, 590, 800], SY = 300, IH = 190;
      const okSet = EZ.shk || 0;
      SHS.forEach(([k, e], i) => { const m = MAN[k], h = IH * (k === 'floor_lamp' ? 1.15 : 1), w = h * m.w / m.h; const s = $('img', 'ez-shd', st); s.src = e.im.src; s.draggable = false; s.style.cssText = `left:${SX[i] - w / 2}px;top:${SY - h}px;width:${w}px;height:${h}px`; });
      const items = SHS.map(([k, e], i) => [k, e, i]).concat(DEC.map(([k, e]) => [k, e, -1]));
      const HX = [140, 290, 440, 590, 740, 890], order = [2, 4, 0, 5, 3, 1];
      items.forEach(([k, e, si], j) => {
        const m = MAN[k], h = 120 * (k === 'floor_lamp' ? 1.2 : 1), w = h * m.w / m.h, p = $('img', 'ez-shi', st); p.src = e.im.src; p.draggable = false; p.style.width = w + 'px'; p.style.height = h + 'px';
        const put = (cx, by) => { p.style.left = cx - w / 2 + 'px'; p.style.top = by - h + 'px'; };
        const hx = HX[order[j] % HX.length], hy = 700;
        if (si >= 0 && (EZ.done.sh || (okSet & (1 << si)))) { const sh = IH * (k === 'floor_lamp' ? 1.15 : 1); p.style.width = w * sh / h + 'px'; p.style.height = sh + 'px'; p.style.left = SX[si] - w * sh / h / 2 + 'px'; p.style.top = SY - sh + 'px'; p.classList.add('ok'); left--; return; }
        put(hx, hy);
        let d = null;
        p.addEventListener('pointerdown', (ev) => { ev.stopPropagation(); if (d || !V.live(me)) return; d = { id: ev.pointerId, x: ev.clientX, y: ev.clientY, l: parseFloat(p.style.left) + w / 2, t: parseFloat(p.style.top) + h, sc: V.sc() }; p.classList.add('drag'); try { p.setPointerCapture(ev.pointerId); } catch (_) {} });
        p.addEventListener('pointermove', (ev) => { if (!d || ev.pointerId !== d.id) return; put(d.l + (ev.clientX - d.x) / d.sc, d.t + (ev.clientY - d.y) / d.sc); });
        const up = (ev) => {
          if (!d || ev.pointerId !== d.id) return; d = null; p.classList.remove('drag'); try { p.releasePointerCapture(ev.pointerId); } catch (_) {}
          const cx = parseFloat(p.style.left) + w / 2, cy = parseFloat(p.style.top) + h / 2;
          const near = SX.findIndex((x) => Math.abs(cx - x) < 90 && Math.abs(cy - (SY - IH / 2)) < 130);
          if (near >= 0 && near === si) {
            const sh = IH * (k === 'floor_lamp' ? 1.15 : 1), sw2 = w * sh / h; p.style.width = sw2 + 'px'; p.style.height = sh + 'px'; p.style.left = SX[si] - sw2 / 2 + 'px'; p.style.top = SY - sh + 'px';
            p.classList.add('ok'); EZ.shk = (EZ.shk || 0) | (1 << si); keep(); tone(660, 0.08, 'sine', 0.06); tone(990, 0.14, 'sine', 0.06, 0.08);
            if (--left === 0) V.later(me, 500, () => { sheet.classList.add('ok'); win('sh', st, 512, 470); });
          } else { if (near >= 0) { rattle(); } put(hx, hy); wig(p, 'ez-no'); }
        };
        p.addEventListener('pointerup', up); p.addEventListener('pointercancel', up);
      });
      if (!left) sheet.classList.add('ok');
    }
    ACT.ezschatten = opener(V, 2, start, -40);
    E.add({ id: 'sh', order: 24, n: 1, steps: [
      { id: 'sh_do', f: 2, rect: BR, done: () => !!EZ.done.sh, view: 'g_ez_schatten', say: 'Im Spielzimmer hängt ein weisses Tuch mit schwarzen Schatten. Welche Sachen passen dazu?',
        inView: ['Zieh jedes Ding auf seinen Schatten.', 'Schau die Form genau an. Die Gitarre hat einen langen Hals.', 'Teddy, Gitarre, Einhorn und Lampe. Zwei Dinge passen nicht.'] }] });
  }

  /* ===================== 6. Die goldene Waage (Küche) ===================== */
  const CNT = one('kitchen_counter', 0);
  if (CNT) {
    const cw = ew(CNT), WX = CNT.base.l + cw * 0.475, WY = CNT.base.t + CNT.base.h * 0.375, WH = 80;
    const wa = sp(0, 'ez_waage', WX, WY, WH, { act: 'ezwaage', z: +CNT.style.zIndex + 1 });
    const WW = WH * MAN.ez_waage.w / MAN.ez_waage.h, WR = [WX - WW / 2, WY - WH, WW, WH];
    const V = GV('ez_waage'), FW = { '🍒': 1, '🍐': 3 }, APPLE = 6;
    function start() {
      const me = V.reset(), st = V.st; seen('wg'); E.focus('wg'); let done = !!EZ.done.wg, right = [], chk = 0;
      const sc = $('div', 'ez-sc', st);
      sc.innerHTML = '<svg class="base" viewBox="0 0 400 420"><path d="M200 70v270" stroke="#c9962f" stroke-width="22" stroke-linecap="round"/><path d="M90 400c10-50 60-70 110-70s100 20 110 70z" fill="#f7cfe0" stroke="#c9962f" stroke-width="8"/><circle cx="200" cy="66" r="22" fill="#e9b949"/></svg>'
        + '<div class="beam"><i></i></div><div class="pan l"><div class="in"><span>🍎</span></div></div><div class="pan r"><div class="in"></div></div><div class="drw"><b></b></div>';
      const beam = sc.querySelector('.beam'), pl = sc.querySelector('.pan.l'), pr = sc.querySelector('.pan.r'), rin = pr.querySelector('.in'), drw = sc.querySelector('.drw');
      const PX = 512, PY = 210, AR = 250;
      const layout = () => {
        const sum = right.reduce((a, k) => a + FW[k], 0), ang = Math.max(-16, Math.min(16, (sum - APPLE) * 4)) * Math.PI / 180;
        beam.style.transform = `rotate(${ang}rad)`;
        const lx = PX - Math.cos(ang) * AR, ly = PY - Math.sin(ang) * AR, rx = PX + Math.cos(ang) * AR, ry = PY + Math.sin(ang) * AR;
        pl.style.left = lx + 'px'; pl.style.top = ly + 'px'; pr.style.left = rx + 'px'; pr.style.top = ry + 'px';
        return sum;
      };
      const draw = () => {
        rin.innerHTML = ''; right.forEach((k, i) => { const f = $('span', '', rin); f.textContent = k; tap(f, () => { if (done || !V.live(me)) return; right.splice(i, 1); tone(400, 0.06, 'sine', 0.05); draw(); }); });
        const sum = layout(); const my = ++chk;
        if (!done && sum === APPLE) V.later(me, 1000, () => { if (my !== chk || done) return; done = true; chime(); V.later(me, 500, () => { clack(); drw.classList.add('ez-open'); win('wg', st, 512, 640); }); });
      };
      const bowl = $('div', 'ez-bowl', st);
      [['🍒', 'Kirsche'], ['🍐', 'Birne']].forEach(([k]) => { const b = $('div', 'f', bowl); b.innerHTML = '<span>' + k + '</span><span>' + k + '</span><span>' + k + '</span>'; tap(b, () => { if (done || !V.live(me) || right.length >= 8) return; right.push(k); wig(b, 'ez-pr'); tone(700, 0.05, 'triangle', 0.05); draw(); }); });
      if (done) { right = ['🍐', '🍐']; drw.classList.add('ez-open'); }
      draw();
      if (!EZ.seen.wgs) { EZ.seen.wgs = 1; keep(); V.later(me, 600, () => say('Mach die Waage gerade! Tippe auf die Früchte unten.')); }
    }
    ACT.ezwaage = opener(V, 0, start, -100);
    E.add({ id: 'wg', order: 25, n: 1, steps: [
      { id: 'wg_do', f: 0, rect: WR, done: () => !!EZ.done.wg, view: 'g_ez_waage', say: 'In der Küche steht eine goldene Waage. Mach sie gerade!',
        inView: ['Auf der einen Seite liegt ein Apfel. Leg Früchte auf die andere Seite, bis die Waage ganz gerade ist.', 'Eine Birne wiegt so viel wie drei Kirschen. Ist es zu schwer, tippe eine Frucht weg.', 'Der Apfel wiegt so viel wie zwei Birnen.'] }] });
  }

  /* ===================== 7. Singende Gläser (Esstisch) ===================== */
  const TBL = one('dining_table', 0);
  if (TBL) {
    const tw = ew(TBL), GR = [TBL.base.l + tw / 2 - 52, TBL.base.t + TBL.base.h * 0.43 - 32, 104, 33];
    const GO = ['rot', 'gelb', 'gruen', 'blau'], GC = ['#e5354a', '#f2c81c', '#2fa84f', '#2f7de1'], GF = [523, 659, 784, 1047], LV = [0.82, 0.62, 0.44, 0.26];
    const glass = (c, lv, w, h) => { const y = 4 + 80 * (1 - lv), lx = 8 + 5 * (y - 4) / 80, rx = 52 - 5 * (y - 4) / 80;
      return `<svg viewBox="0 0 60 90" width="${w}" height="${h}"><path d="M8 4h44l-5 80H13z" fill="rgba(220,240,255,.45)" stroke="#9cc4dc" stroke-width="3"/><path d="M${lx} ${y}H${rx}L47 84H13z" fill="${c}" opacity=".75"/><path d="M14 10l3 60" stroke="#fff" stroke-width="4" opacity=".6" stroke-linecap="round"/></svg>`; };
    const gg = el(0, 'ez-glsm', GR[0], GR[1], GR[2], GR[3], +TBL.style.zIndex + 1, 'ezglas', TBL.base.l + tw / 2); gg.innerHTML = GO.map((k) => '<img src="img/ez_o_glas_' + k + '.webp" draggable="false">').join('');
    const V = GV('ez_glas'), RL = [3, 4, 5];
    function start() {
      const me = V.reset(), st = V.st; seen('gl'); E.focus('gl'); let done = !!EZ.done.gl, r = 0, inp = [], playing = false;
      const seq = []; for (let i = 0; i < 5; i++) { let k; do { k = Math.floor(Math.random() * 4); } while (i && k === seq[i - 1]); seq.push(k); }
      window.__glseq = seq;
      const tbl = $('div', 'ez-gtab', st);
      const gs = GC.map((c, i) => { const d = $('div', 'ez-gl', st); d.style.left = 222 + i * 160 + 'px'; d.innerHTML = '<img src="img/ez_o_glas_' + GO[i] + '.webp" draggable="false">'; return d; });
      const ear = $('div', 'ez-ear', st); ear.textContent = '👂';
      const dots = $('div', 'ez-rnd', st); RL.forEach(() => $('i', '', dots));
      const rset = () => dots.querySelectorAll('i').forEach((d, i) => d.classList.toggle('on', done || i < r));
      const ring = (i) => { gs[i].classList.add('lit'); ding(GF[i], 0.1); setTimeout(() => gs[i].classList.remove('lit'), 420); };
      const play = () => { if (done || playing) return; playing = true; inp = []; ear.classList.add('on'); const L = RL[r]; for (let k = 0; k < L; k++) V.later(me, 500 + k * 720, () => ring(seq[k])); V.later(me, 500 + L * 720, () => { playing = false; ear.classList.remove('on'); }); };
      tap(ear, () => { if (V.live(me)) play(); });
      gs.forEach((d, i) => tap(d, () => {
        if (!V.live(me)) return; ring(i); if (done || playing) return;
        inp.push(i); const k = inp.length - 1;
        if (inp[k] !== seq[k]) { playing = true; V.later(me, 400, () => { rattle(); wig(tbl, 'ez-no'); }); V.later(me, 1300, () => { playing = false; play(); }); return; }
        if (inp.length === RL[r]) {
          r++; rset(); playing = true;
          if (r >= RL.length) { done = true; V.later(me, 600, () => { gs.forEach((x) => x.classList.add('lit')); win('gl', st, 512, 200); }); }
          else V.later(me, 500, () => { chime(); V.later(me, 900, () => { playing = false; play(); }); });
        }
      }));
      rset();
      if (!done) V.later(me, 300, () => { say('Hör gut zu und schau genau!'); V.later(me, 1900, play); });
    }
    ACT.ezglas = opener(V, 0, start, -150);
    E.add({ id: 'gl', order: 26, n: 1, steps: [
      { id: 'gl_do', f: 0, rect: GR, done: () => !!EZ.done.gl, view: 'g_ez_glas', say: 'Auf dem Esstisch stehen vier Gläser mit Wasser. Sie können singen!',
        inView: ['Hör gut zu und tippe die Gläser in der gleichen Reihenfolge an. Mit dem Ohr hörst du die Melodie noch einmal.', 'Sag die Farben leise mit, dann merkst du sie dir besser.', 'Es sind drei Runden. Bei einem Fehler hörst du die Melodie noch einmal.'] }] });
  }

  /* ===================== 8. Irrgarten (Dachboden) ===================== */
  {
    const AT = one('at_2', 8), LX = AT ? AT.base.l + ew(AT) / 2 - 46 : 1254, LY = AT ? AT.base.t - 6 : 460, LBR = [LX, LY, 92, 64];
    const lp = el(8, 'ez-lbp', LX, LY, 92, 64, 900, 'ezlaby'); lp.innerHTML = '<svg viewBox="0 0 92 64"><image href="img/ez_o_zettel.webp" x="-2" y="-6" width="96" height="74" preserveAspectRatio="none"/><path d="M10 12h30M50 12h30M10 12v40M80 12v40M10 52h40M60 52h20M24 12v26M38 26v26M52 12v26M66 24v28M24 38h14M52 38h14" stroke="#6a4b2a" stroke-width="3" fill="none"/></svg>';
    const C = 9, RW = 6, CS = 78;
    // fester Irrgarten (Tiefensuche mit fester Startzahl), damit er immer gleich ist
    let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    const wall = []; for (let y = 0; y < RW; y++) { wall.push([]); for (let x = 0; x < C; x++) wall[y].push({ r: 1, b: 1 }); }
    { const vis = new Set(['0,0']), stk = [[0, 0]];
      while (stk.length) { const [x, y] = stk[stk.length - 1]; const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([a, b]) => [x + a, y + b]).filter(([a, b]) => a >= 0 && b >= 0 && a < C && b < RW && !vis.has(a + ',' + b));
        if (!nb.length) { stk.pop(); continue; } const [nx, ny] = nb[Math.floor(rnd() * nb.length)];
        if (nx > x) wall[y][x].r = 0; else if (nx < x) wall[y][nx].r = 0; else if (ny > y) wall[y][x].b = 0; else wall[ny][x].b = 0;
        vis.add(nx + ',' + ny); stk.push([nx, ny]); } }
    const open = (x, y, nx, ny) => { if (nx < 0 || ny < 0 || nx >= C || ny >= RW) return false; if (ny === y) return !wall[y][Math.min(x, nx)].r; return !wall[Math.min(y, ny)][x].b; };
    { const q = [[0, 0]], prev = { '0,0': null };   // Lösungsweg (für die Tests)
      while (q.length) { const [x, y] = q.shift(); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => { const k = (x + a) + ',' + (y + b); if (!(k in prev) && open(x, y, x + a, y + b)) { prev[k] = [x, y]; q.push([x + a, y + b]); } }); }
      const path = []; let c = [C - 1, RW - 1]; while (c) { path.unshift(c); c = prev[c.join(',')]; } window.__lbpath = path; }
    const V = GV('ez_laby');
    function start() {
      const me = V.reset(), st = V.st; seen('lb'); E.focus('lb'); let done = !!EZ.done.lb, at = done ? [C - 1, RW - 1] : [0, 0];
      const L0 = 512 - C * CS / 2, T0 = 150;
      const pap = $('div', 'ez-lbpaper', st); pap.style.cssText = `left:${L0 - 34}px;top:${T0 - 34}px;width:${C * CS + 68}px;height:${RW * CS + 68}px`;
      let s = `<svg class="ez-lbsvg" viewBox="-4 -4 ${C * CS + 8} ${RW * CS + 8}" style="left:${L0 - 4}px;top:${T0 - 4}px;width:${C * CS + 8}px;height:${RW * CS + 8}px"><g stroke="#5a3d22" stroke-width="7" stroke-linecap="round">`;
      s += `<path d="M0 0H${C * CS}M0 0V${RW * CS}"/>`;
      for (let y = 0; y < RW; y++) for (let x = 0; x < C; x++) { if (wall[y][x].r) s += `<path d="M${(x + 1) * CS} ${y * CS}V${(y + 1) * CS}"/>`; if (wall[y][x].b) s += `<path d="M${x * CS} ${(y + 1) * CS}H${(x + 1) * CS}"/>`; }
      s += '</g><g class="tr"></g></svg>'; const host = $('div', '', st); host.innerHTML = s; const svg = host.firstChild, tr = svg.querySelector('.tr');
      const ch = $('div', 'ez-lbe', st); ch.textContent = '🧀'; ch.style.left = L0 + (C - 0.5) * CS + 'px'; ch.style.top = T0 + (RW - 0.5) * CS + 'px';
      const ms = $('div', 'ez-lbe ez-mouse', st); ms.textContent = '🐭';
      const put = () => { ms.style.left = L0 + (at[0] + 0.5) * CS + 'px'; ms.style.top = T0 + (at[1] + 0.5) * CS + 'px'; };
      const dot = () => { const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); c.setAttribute('cx', (at[0] + 0.5) * CS); c.setAttribute('cy', (at[1] + 0.5) * CS); c.setAttribute('r', 9); c.setAttribute('fill', '#f2a0c0'); tr.appendChild(c); };
      put(); dot();
      const cell = (e) => { const b = svg.getBoundingClientRect(), k = b.width / (C * CS + 8); return [Math.floor(((e.clientX - b.left) / k - 4) / CS), Math.floor(((e.clientY - b.top) / k - 4) / CS)]; };
      const go = (tx, ty) => {
        if (done) return; let moved = false;
        for (let n = 0; n < 12 && (at[0] !== tx || at[1] !== ty); n++) {
          const dx = Math.sign(tx - at[0]), dy = Math.sign(ty - at[1]);
          let st_ = null; if (dx && open(at[0], at[1], at[0] + dx, at[1])) st_ = [at[0] + dx, at[1]]; else if (dy && open(at[0], at[1], at[0], at[1] + dy)) st_ = [at[0], at[1] + dy];
          if (!st_) break; at = st_; moved = true; dot();
        }
        if (moved) { put(); tone(900 + Math.random() * 200, 0.03, 'sine', 0.03); }
        if (at[0] === C - 1 && at[1] === RW - 1 && !done) { done = true; V.later(me, 300, () => { ch.classList.add('eat'); win('lb', st, 512, 90); }); }
      };
      let d = null;
      st.addEventListener('pointerdown', (e) => { if (!V.live(me) || done) return; e.stopPropagation(); d = e.pointerId; const [x, y] = cell(e); go(x, y); try { st.setPointerCapture(e.pointerId); } catch (_) {} });
      st.addEventListener('pointermove', (e) => { if (d !== e.pointerId) return; const [x, y] = cell(e); go(x, y); });
      const up = (e) => { if (d === e.pointerId) d = null; }; st.addEventListener('pointerup', up); st.addEventListener('pointercancel', up);
      if (!EZ.seen.lbs) { EZ.seen.lbs = 1; keep(); V.later(me, 500, () => say('Hilf der Maus zum Käse! Zieh sie mit dem Finger durch die Gänge.')); }
    }
    ACT.ezlaby = opener(V, 8, start, -60);
    E.add({ id: 'lb', order: 27, n: 1, steps: [
      { id: 'lb_do', f: 8, rect: LBR, done: () => !!EZ.done.lb, view: 'g_ez_laby', say: 'Auf dem Dachboden liegt ein Zettel mit einem Irrgarten auf einer Kiste.',
        inView: ['Zieh die Maus mit dem Finger durch die Gänge bis zum Käse.', 'Durch die Wände kommt die Maus nicht. Probier einen anderen Weg.', 'Fahr zuerst mit dem Finger vom Käse rückwärts. So findest du den Weg leichter.'] }] });
  }

  /* ===================== 9. Briefkasten mit Rätsel (Garten) ===================== */
  {
    const BX = 7250, BY = 668, BH = 150;
    const bk = sp(0, 'ez_briefkasten', BX, BY, BH, { act: 'ezbrief', z: 680 });
    const BW = BH * MAN.ez_briefkasten.w / MAN.ez_briefkasten.h, BKR = [BX - BW / 2, BY - BH, BW, BH];
    const WL = [['H', 'K', 'B', 'T', 'S'], ['U', 'A', 'O', 'E', 'I'], ['M', 'N', 'L', 'R', 'S'], ['T', 'M', 'E', 'N', 'L']], ANS = [1, 1, 0, 1];
    const RID = 'Ich habe viele Zähne, aber ich beisse nie. Was bin ich?';
    const V = GV('ez_brief');
    function start() {
      const me = V.reset(), st = V.st; seen('bk'); E.focus('bk'); let done = !!EZ.done.bk, chk = 0; const val = EZ.bkv || [0, 0, 0, 0];
      const im = $('img', 'ez-bkbig', st); im.src = 'img/ez_briefkasten.webp'; im.draggable = false;
      const rc = $('div', 'ez-riddle', st); rc.innerHTML = '<b>Rätsel</b><p>' + RID + '</p><span>🔊</span>'; tap(rc, () => { pop(rc); say(RID); });
      const lk = $('div', 'ez-llock', st);
      const ws = WL.map((set, i) => {
        const w = $('div', 'w', lk); w.innerHTML = '<s>▲</s><b>' + set[val[i]] + '</b><s>▼</s>'; const b = w.querySelector('b');
        const turn = (dir) => {
          if (done || !V.live(me)) return; val[i] = (val[i] + dir + set.length) % set.length; b.textContent = set[val[i]]; EZ.bkv = val; wig(w, 'ez-pr'); tone(560 + val[i] * 50, 0.05, 'square', 0.05);
          const my = ++chk; V.later(me, 900, () => {
            if (my !== chk || done || !ANS.every((n, j) => val[j] === n)) return; done = true; keep();
            lk.classList.add('ok'); [0, 0.11, 0.22].forEach((t) => tone(880, 0.05, 'square', 0.07, t));
            V.later(me, 500, () => { clack(); const l = $('div', 'ez-letterfly', st); l.textContent = '✉️'; win('bk', st, 300, 330); });
          });
        };
        const [up, dn] = w.querySelectorAll('s'); tap(up, () => turn(-1)); tap(dn, () => turn(1)); tap(b, () => turn(1));
        return w;
      });
      if (done) { lk.classList.add('ok'); ANS.forEach((n, i) => { ws[i].querySelector('b').textContent = WL[i][n]; }); }
      if (!done && !EZ.seen.bkr) { EZ.seen.bkr = 1; keep(); V.later(me, 600, () => say(RID)); }
    }
    ACT.ezbrief = opener(V, 0, start, -100);
    E.add({ id: 'bk', order: 28, n: 1, steps: [
      { id: 'bk_do', f: 0, rect: BKR, done: () => !!EZ.done.bk, view: 'g_ez_brief', say: 'Im Garten steht ein Briefkasten mit einem Rätsel und einem Schloss mit Buchstaben.',
        inView: ['Lies das Rätsel. Die Antwort ist das Wort für das Schloss.', 'Du brauchst es jeden Morgen für deine Haare.', 'Es ist ein Kamm. K, A, M, M.'] }] });
  }

  /* ===================== 10. Fünf Unterschiede (Dachboden) ===================== */
  {
    const KR = [140, 160, 170, 200];
    const z = zone(8, KR[0], KR[1], KR[2], KR[3], 'ezkatze', KR[0] + KR[2] / 2); z.style.zIndex = 900;
    const mag = el(8, 'ez-mag', KR[0] + KR[2] - 26, KR[1] + KR[3] - 40, 50, 50, 901, 'ezkatze', KR[0] + KR[2] / 2); mag.innerHTML = '<img src="img/ez_o_lupe.webp" draggable="false">';
    const D = [['bow', 190, 262], ['bell', 190, 300], ['wh', 262, 214], ['star', 318, 62], ['flw', 58, 392]];
    function cat(v) {
      let s = '<svg viewBox="0 0 380 440"><rect width="380" height="440" fill="#bfe3f2"/><rect y="330" width="380" height="110" fill="#a8d88a"/>';
      if (v.star) s += '<path transform="translate(318 62) scale(.9)" d="M0-26l7.6 15.6 17.2 2.5-12.4 12.1 2.9 17.1L0 13.2-15.3 21.3l2.9-17.1-12.4-12.1 17.2-2.5z" fill="#f2c81c"/>';
      s += '<circle cx="70" cy="70" r="30" fill="#fff" opacity=".8"/><circle cx="96" cy="62" r="22" fill="#fff" opacity=".8"/>';
      if (v.flw) s += '<g transform="translate(58 392)"><path d="M0 0v30" stroke="#2f8a3a" stroke-width="5"/><g fill="#e85aa0"><circle cx="0" cy="-14" r="10"/><circle cx="13" cy="-3" r="10"/><circle cx="8" cy="12" r="10"/><circle cx="-8" cy="12" r="10"/><circle cx="-13" cy="-3" r="10"/></g><circle r="7" fill="#f2c81c"/></g>';
      s += '<path d="M268 360c60-10 70-80 40-110" stroke="#f0a04a" stroke-width="22" fill="none" stroke-linecap="round"/>';
      s += '<ellipse cx="190" cy="350" rx="92" ry="80" fill="#f0a04a"/><ellipse cx="190" cy="370" rx="50" ry="50" fill="#fbe1c0"/>';
      s += '<path d="M112 120l22-70 46 50zM268 120l-22-70-46 50z" fill="#f0a04a"/><path d="M126 108l12-40 26 30zM254 108l-12-40-26 30z" fill="#f7b6c8"/>';
      s += '<circle cx="190" cy="180" r="90" fill="#f0a04a"/><path d="M150 110l10 30M190 98v32M230 110l-10 30" stroke="#d9822e" stroke-width="8" stroke-linecap="round"/>';
      s += '<ellipse cx="155" cy="180" rx="18" ry="22" fill="#fff"/><ellipse cx="225" cy="180" rx="18" ry="22" fill="#fff"/><circle cx="158" cy="184" r="11" fill="#3a8a3a"/><circle cx="222" cy="184" r="11" fill="#3a8a3a"/><circle cx="161" cy="180" r="4" fill="#fff"/><circle cx="225" cy="180" r="4" fill="#fff"/>';
      s += '<path d="M180 210h20l-10 12z" fill="#e5728a"/><path d="M190 222c-6 10-18 10-22 4M190 222c6 10 18 10 22 4" stroke="#7a3a2a" stroke-width="4" fill="none" stroke-linecap="round"/>';
      s += '<g stroke="#5a3a2a" stroke-width="3" stroke-linecap="round"><path d="M150 214l-60-10M150 222l-60 6"/>' + (v.wh ? '<path d="M230 214l60-10M230 222l60 6"/>' : '') + '</g>';
      s += `<path d="M190 262l-34-18v36zM190 262l34-18v36z" fill="${v.bow}"/><circle cx="190" cy="262" r="10" fill="${v.bow}"/>`;
      if (v.bell) s += '<circle cx="190" cy="300" r="13" fill="#f2c81c" stroke="#c9962f" stroke-width="3"/><path d="M184 304h12" stroke="#8a6a1a" stroke-width="3"/>';
      return s + '</svg>';
    }
    const V = GV('ez_katze');
    function start() {
      const me = V.reset(), st = V.st; seen('ud'); E.focus('ud'); const f = EZ.udf || 0; let found = f;
      const A = $('div', 'ez-catp', st), B = $('div', 'ez-catp', st); A.style.left = '82px'; B.style.left = '562px';
      A.innerHTML = cat({ bow: '#e5354a', bell: 1, wh: 1, star: 1, flw: 1 }); B.innerHTML = cat({ bow: '#2f7de1', bell: 0, wh: 0, star: 0, flw: 0 });
      const cnt = $('div', 'ez-udc', st); D.forEach(() => $('i', '', cnt));
      const mark = (i) => [A, B].forEach((P) => { const c = $('i', 'ez-udm', P); c.style.left = D[i][1] / 380 * 100 + '%'; c.style.top = D[i][2] / 440 * 100 + '%'; });
      const cset = () => cnt.querySelectorAll('i').forEach((c, i) => c.classList.toggle('on', i < D.filter((_, k) => found & (1 << k)).length));
      D.forEach((_, i) => { if (found & (1 << i)) mark(i); }); cset();
      [A, B].forEach((P) => P.addEventListener('pointerdown', (e) => {
        e.stopPropagation(); if (!V.live(me) || EZ.done.ud) return; const b = P.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * 380, y = (e.clientY - b.top) / b.height * 440;
        const i = D.findIndex((d, k) => !(found & (1 << k)) && Math.hypot(d[1] - x, d[2] - y) < 46);
        if (i < 0) { tone(220, 0.08, 'triangle', 0.04); return; }
        found |= 1 << i; EZ.udf = found; keep(); mark(i); cset(); tone(880, 0.08, 'sine', 0.06); tone(1320, 0.12, 'sine', 0.06, 0.08);
        if (D.every((_, k) => found & (1 << k))) V.later(me, 600, () => win('ud', st, 512, 640));
      }));
      if (!EZ.seen.uds) { EZ.seen.uds = 1; keep(); V.later(me, 500, () => say('Die zwei Bilder sind fast gleich. Finde fünf Unterschiede!')); }
    }
    ACT.ezkatze = opener(V, 8, start, 140);
    E.add({ id: 'ud', order: 29, n: 1, steps: [
      { id: 'ud_do', f: 8, rect: KR, done: () => !!EZ.done.ud, view: 'g_ez_katze', say: 'Auf dem Dachboden hängt ein Katzenbild. Schau es dir mit der Lupe an.',
        inView: ['Die zwei Bilder sind fast gleich. Finde fünf Unterschiede und tippe sie an.', 'Schau auf die Schleife, den Hals und den Himmel.', 'Schleife, Glocke, Schnurrhaare, Stern und Blume.'] }] });
  }

  /* ===================== Aussehen ===================== */
  const css = `
.ez-o{position:absolute;cursor:pointer}
#ez-card .ez-loot{position:absolute;left:128px;bottom:18px;font-size:24px;letter-spacing:2px;max-width:290px;overflow:hidden;white-space:nowrap}
.ez-prize{position:absolute;left:512px;top:400px;font-size:120px;transform:translate(-50%,-50%);z-index:50;pointer-events:none;animation:ezprize 1.4s ease-out both;filter:drop-shadow(0 0 18px #fff6a8)}
@keyframes ezprize{0%{transform:translate(-50%,-10%) scale(.2);opacity:0}55%{transform:translate(-50%,-60%) scale(1.25);opacity:1}100%{transform:translate(-50%,-50%) scale(1)}}
.ez-fprize{position:absolute;font-size:80px;z-index:3000;pointer-events:none;animation:ezfp 3.4s ease-out both;filter:drop-shadow(0 0 14px #fff6a8)}
@keyframes ezfp{0%{transform:translateY(40px) scale(.3);opacity:0}25%{transform:translateY(-60px) scale(1.2);opacity:1}80%{opacity:1}100%{transform:translateY(-120px) scale(1);opacity:0}}
.ez-no{animation:ezno2 .4s}@keyframes ezno2{0%,100%{translate:0}20%{translate:-12px}40%{translate:12px}60%{translate:-8px}80%{translate:8px}}
.ez-pr{animation:ezpr .25s}@keyframes ezpr{50%{transform:scale(.88)}}
/* Bad */
.ez-duck svg{width:100%;height:100%;display:block;filter:drop-shadow(0 3px 2px rgba(0,0,0,.25))}
.ez-wdots{display:flex;gap:4px;justify-content:center;align-items:center;background:#f4f0ea;border-radius:13px;box-shadow:inset 0 0 0 2px #c9b89a}
.ez-wdots i{width:16px;height:16px;border-radius:50%;box-shadow:inset 0 -2px 0 rgba(0,0,0,.25)}
.ghv-ez_wasch{background:linear-gradient(#d9f1f3,#a9dce2)}
.ez-wm{position:absolute;left:262px;top:40px;width:500px;height:680px;border-radius:40px;background:linear-gradient(#ffffff,#eae6ef);box-shadow:0 14px 30px rgba(30,60,80,.35),inset 0 0 0 6px #e3d9e8}
.ez-wm .pan{position:absolute;left:24px;right:24px;top:24px;height:130px;border-radius:24px;background:#f6f1fa;box-shadow:inset 0 0 0 3px #d9cce4;display:flex;align-items:center;gap:18px;padding:0 18px}
.ez-wm .dk{width:84px;height:72px;flex:none}.ez-wm .dk svg{width:100%;height:100%}
.ez-wm .bt{display:flex;gap:16px}.ez-wm .b{width:72px;height:72px;border-radius:50%;box-shadow:inset 0 -6px 0 rgba(0,0,0,.25),0 4px 8px rgba(0,0,0,.2);cursor:pointer}
.ez-wm .sl{position:absolute;left:0;right:0;top:170px;display:flex;justify-content:center;gap:14px}
.ez-wm .sl i{width:44px;height:44px;border-radius:50%;background:#e8e2ee;box-shadow:inset 0 2px 4px rgba(0,0,0,.2)}
.ez-wm .por{position:absolute;left:90px;top:250px;width:320px;height:320px;border-radius:50%;background:#c9c2d4;box-shadow:inset 0 0 0 14px #dcd5e6}
.ez-wm .por .in{position:absolute;inset:26px;border-radius:50%;background:radial-gradient(#5a6a80,#2a3446);overflow:hidden}
.ez-wm .sock{position:absolute;left:50%;top:62%;font-size:80px;transform:translate(-50%,-50%) rotate(-20deg)}
.ez-wm .dr{position:absolute;inset:18px;border-radius:50%;background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.85),rgba(170,210,235,.7) 50%,rgba(120,170,210,.75));box-shadow:inset 0 0 0 12px #b8b0c6;transform-origin:0 50%;transition:transform .9s ease-in-out}
.ez-wm .dr i{position:absolute;right:-6px;top:45%;width:22px;height:40px;border-radius:8px;background:#9a90aa}
.ez-wm .por.ez-open .dr{transform:perspective(700px) rotateY(-75deg)}
/* Baumhaus */
.ez-map{transform:rotate(-3deg);filter:drop-shadow(0 4px 4px rgba(0,0,0,.3))}.ez-map svg{width:100%;height:100%;display:block}
.ghv-ez_karte{background:radial-gradient(ellipse at 50% 40%,#e9d1a8,#b98a5a 80%)}
.ez-bigmap{position:absolute;left:142px;top:70px;width:740px;height:597px;transform:rotate(-1.5deg);filter:drop-shadow(0 10px 18px rgba(60,30,10,.45))}.ez-bigmap svg{width:100%;height:100%}
.ez-alock{display:grid;grid-template-columns:1fr 1fr;place-items:center;background:linear-gradient(#f3d27a,#c9962f);border-radius:10px;box-shadow:0 3px 6px rgba(0,0,0,.35),inset 0 0 0 2px #fff3c4;font-size:15px;line-height:1}
.ghv-ez_pfeil{background:radial-gradient(ellipse at 50% 40%,#e9d1a8,#b98a5a 80%)}
.ez-abox{position:absolute;left:192px;top:150px;width:640px;height:520px}
.ez-abox .lid{position:absolute;left:-10px;right:-10px;top:0;height:120px;border-radius:30px 30px 10px 10px;background:linear-gradient(#f7b6d0,#e07aa8);box-shadow:inset 0 0 0 8px #f3d27a;transform-origin:50% 0;transition:transform .8s}
.ez-abox .body{position:absolute;left:0;right:0;top:110px;bottom:0;border-radius:10px 10px 30px 30px;background:linear-gradient(#fbd3e3,#eea0c2);box-shadow:inset 0 0 0 8px #f3d27a,0 14px 26px rgba(60,20,40,.35)}
.ez-abox.ez-open .lid{transform:perspective(800px) rotateX(70deg) translateY(-80px)}
.ez-abox .pl{position:absolute;left:50%;top:40px;transform:translateX(-50%);width:420px;height:340px;border-radius:24px;background:linear-gradient(#f9e2a0,#d9a842);box-shadow:inset 0 0 0 5px #fff3c4,0 6px 10px rgba(0,0,0,.25)}
.ez-abox .sl{position:absolute;left:0;right:0;top:22px;display:flex;justify-content:center;gap:10px}
.ez-abox .sl i{width:62px;height:62px;border-radius:14px;background:#fffaf0;box-shadow:inset 0 2px 6px rgba(0,0,0,.25);font-style:normal;font-size:40px;line-height:62px;text-align:center}
.ez-abox .pad{position:absolute;left:110px;top:108px;width:280px;height:240px}
.ez-abox .k{position:absolute;width:86px;height:76px;border-radius:18px;background:linear-gradient(#fff,#f1e4ff);box-shadow:0 5px 0 #b48ad8;font-size:46px;line-height:76px;text-align:center;cursor:pointer}
/* Garten */
.ez-lan svg{width:100%;height:100%;display:block;overflow:visible}.ez-lan{transform-origin:50% 0;animation:ezsw 3.5s ease-in-out infinite}
@keyframes ezsw{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
.ez-lan.lit{filter:drop-shadow(0 0 16px var(--c)) drop-shadow(0 0 30px #fff6c0) brightness(1.5)}
.ez-lan.lit .fl{fill:#fff}
.ghv-ez_fee{background:radial-gradient(ellipse at 50% 40%,#e6f2dc,#9cc48a 80%)}
.ez-fbig{position:absolute;transform-origin:4% 50%;transition:transform 1s ease-in-out;filter:drop-shadow(0 10px 16px rgba(30,40,10,.4))}
.ez-fbig.ez-open{transform:perspective(900px) rotateY(-74deg)}
.ez-fhole{position:absolute;border-radius:50% 50% 8px 8px/30% 30% 8px 8px;background:radial-gradient(ellipse at 50% 60%,#ffe9a8,#6a4a2a 70%)}
.ez-fdial{position:absolute;width:88px;height:88px;border-radius:50%;color:#fff;font:900 52px/88px Arial Rounded MT Bold,Arial,sans-serif;text-align:center;text-shadow:0 2px 2px rgba(0,0,0,.35);box-shadow:0 0 0 6px #f3d27a,0 6px 10px rgba(0,0,0,.35);cursor:pointer;transition:opacity .5s}
.ghv-ez_brief{background:radial-gradient(ellipse at 50% 40%,#e6f2fa,#a8cde6 80%)}
.ez-bkbig{position:absolute;left:110px;top:130px;height:500px;width:auto;filter:drop-shadow(0 10px 16px rgba(20,40,60,.35))}
.ez-riddle{position:absolute;left:520px;top:80px;width:430px;padding:20px 24px 26px;background:#fffaf0;border-radius:18px;box-shadow:0 8px 18px rgba(0,0,0,.25);transform:rotate(1.5deg);cursor:pointer;color:#5a2a7a}
.ez-riddle b{display:block;font-size:26px;color:#c0392b;margin-bottom:6px}.ez-riddle p{margin:0;font-size:31px;line-height:1.28;font-weight:700}.ez-riddle span{position:absolute;right:14px;bottom:8px;font-size:28px}
.ez-llock{position:absolute;left:540px;top:400px;width:400px;height:220px;border-radius:26px;background:linear-gradient(#f9e2a0,#d9a842);box-shadow:inset 0 0 0 5px #fff3c4,0 8px 14px rgba(0,0,0,.3);display:flex;justify-content:center;gap:14px;padding-top:14px;box-sizing:border-box}
.ez-llock.ok{box-shadow:inset 0 0 0 5px #fff3c4,0 0 24px 8px #fff6a8}
.ez-llock .w{width:76px;display:flex;flex-direction:column;align-items:center;cursor:pointer}
.ez-llock s{text-decoration:none;font-size:30px;color:#8a5a1a;height:44px;line-height:44px;width:76px;text-align:center}
.ez-llock .w b{width:72px;height:96px;border-radius:14px;background:linear-gradient(#fff,#efe6d6 50%,#fff);box-shadow:inset 0 0 0 3px #c9a46a;font:900 58px/96px Arial Rounded MT Bold,Arial,sans-serif;text-align:center;color:#5a2a7a}
.ez-letterfly{position:absolute;left:250px;top:300px;font-size:90px;animation:ezlf 1.4s ease-out both}
@keyframes ezlf{0%{transform:translate(0,0) scale(.3);opacity:0}100%{transform:translate(-40px,-170px) scale(1.1) rotate(-12deg);opacity:1}}
/* Geheimschrift */
.ez-note{display:flex;gap:1px;align-items:center;justify-content:center;background:#fffaf0;border-radius:4px;box-shadow:0 3px 5px rgba(0,0,0,.3);transform:rotate(-6deg)}
.ez-tabm{background:#fffaf0;border-radius:4px;box-shadow:0 3px 5px rgba(0,0,0,.3);padding:12px 4px 2px;box-sizing:border-box;transform:rotate(4deg)}
.ez-tabm i{position:absolute;left:50%;top:-6px;width:16px;height:16px;margin-left:-8px;border-radius:50%;background:#e5354a;box-shadow:0 2px 2px rgba(0,0,0,.3)}
.ez-tabm p{margin:0;font:700 11px/14px Arial,sans-serif;display:flex;align-items:center;gap:2px;color:#5a2a7a}
.ghv-ez_note,.ghv-ez_tab{background:radial-gradient(ellipse at 50% 40%,#fbe3ef,#d9a6c4 75%)}
.ez-paper{position:absolute;left:132px;top:90px;width:760px;padding:24px 30px 40px;box-sizing:border-box;background:#fffaf0;border-radius:12px;box-shadow:0 12px 24px rgba(60,20,40,.35);transform:rotate(-1deg);cursor:pointer;color:#5a2a7a;text-align:center}
.ez-paper h3{margin:0 0 18px;font-size:40px}
.ez-paper .row{display:flex;justify-content:center;gap:26px}.ez-paper .row span{display:flex;flex-direction:column;align-items:center;gap:14px}
.ez-paper .row u{display:block;width:100px;height:6px;border-radius:3px;background:#d9b77a}
.ez-tab{top:60px;transform:rotate(1deg)}
.ez-paper .grid{display:grid;grid-template-columns:1fr 1fr;gap:12px 40px}
.ez-paper .grid p{margin:0;display:flex;align-items:center;justify-content:center;gap:18px;font:900 58px Arial Rounded MT Bold,Arial,sans-serif}
.ez-paper .grid b{color:#b48ad8}
/* Schatten */
.ez-shb{background:#fffdf8;border-radius:6px;box-shadow:0 0 0 5px #c9962f,0 5px 8px rgba(0,0,0,.3)}
.ez-shb img{position:absolute;bottom:10px;width:auto;filter:brightness(0);opacity:.85;pointer-events:none}
.ghv-ez_schatten{background:linear-gradient(#3a2f5a,#6a5a8a)}
.ez-sheet{position:absolute;left:60px;top:40px;width:904px;height:320px;background:radial-gradient(ellipse at 50% 40%,#fffef6,#f3ead0);border-radius:12px;box-shadow:0 0 0 8px #c9962f,0 0 60px 10px rgba(255,240,180,.4)}
.ez-sheet.ok{box-shadow:0 0 0 8px #c9962f,0 0 60px 20px #fff6a8}
.ez-shd{position:absolute;filter:brightness(0);opacity:.82;pointer-events:none;z-index:2}
.ez-shi{position:absolute;z-index:5;cursor:grab;filter:drop-shadow(0 6px 6px rgba(0,0,0,.4));touch-action:none}
.ez-shi.drag{z-index:9;filter:drop-shadow(0 14px 12px rgba(0,0,0,.45))}.ez-shi.ok{z-index:3;cursor:default;pointer-events:none}
/* Waage */
.ghv-ez_waage{background:radial-gradient(ellipse at 50% 40%,#fff3e0,#e9c9a0 75%,#c99f6a)}
.ez-sc .base{position:absolute;left:312px;top:150px;width:400px;height:420px}
.ez-sc .beam{position:absolute;left:252px;top:204px;width:520px;height:12px;border-radius:6px;background:#c9962f;transform-origin:50% 50%;transition:transform .6s cubic-bezier(.3,1.6,.5,1)}
.ez-sc .pan{position:absolute;width:0;height:0;transition:left .6s cubic-bezier(.3,1.6,.5,1),top .6s cubic-bezier(.3,1.6,.5,1)}
.ez-sc .pan::before{content:'';position:absolute;left:-1px;top:0;width:2px;height:150px;background:#a07a2a;box-shadow:-60px 0 0 #a07a2a,60px 0 0 #a07a2a;transform-origin:0 0}
.ez-sc .pan .in{position:absolute;left:-110px;top:150px;width:220px;height:40px;border-radius:0 0 110px 110px;background:linear-gradient(#f3d27a,#c9962f);box-shadow:0 6px 10px rgba(0,0,0,.25)}
.ez-sc .pan .in span{display:inline-block;font-size:46px;margin:-46px -4px 0;cursor:pointer}
.ez-sc .pan.l .in span{font-size:96px;margin-top:-90px;margin-left:58px}
.ez-sc .pan .in{display:flex;flex-wrap:wrap-reverse;justify-content:center;align-content:flex-start}
.ez-sc .drw{position:absolute;left:432px;top:560px;width:160px;height:56px;border-radius:10px;background:linear-gradient(#f7cfe0,#e9a6c4);box-shadow:inset 0 0 0 5px #c9962f;transition:transform .7s}
.ez-sc .drw b{position:absolute;left:66px;top:22px;width:28px;height:10px;border-radius:5px;background:#c9962f}
.ez-sc .drw.ez-open{transform:translateY(60px) scale(1.08)}
.ez-bowl{position:absolute;left:60px;top:560px;display:flex;gap:20px}
.ez-bowl .f{width:150px;height:110px;border-radius:0 0 75px 75px;background:linear-gradient(#ffffff,#e9e2f2);box-shadow:0 6px 0 #b9acd0,0 10px 14px rgba(0,0,0,.25);text-align:center;font-size:46px;line-height:80px;cursor:pointer;letter-spacing:-10px}
/* Gläser */
.ez-glsm{display:flex;gap:4px;justify-content:center;align-items:flex-end}
.ghv-ez_glas{background:radial-gradient(ellipse at 50% 30%,#fff3f8,#f0c7da 70%,#d79ab8)}
.ez-gtab{position:absolute;left:80px;right:80px;top:560px;height:60px;border-radius:30px;background:linear-gradient(#fdf1e2,#e7caa4);box-shadow:0 10px 20px rgba(80,40,20,.3)}
.ez-gl{position:absolute;top:350px;width:140px;height:210px;cursor:pointer;transition:transform .15s,filter .15s}
.ez-gl.lit{transform:translateY(-14px) scale(1.06);filter:drop-shadow(0 0 22px #fff6a8) brightness(1.15)}
.ez-ear{position:absolute;left:452px;top:90px;width:120px;height:120px;border-radius:50%;background:radial-gradient(circle at 50% 35%,#fff8e6,#f3d28a);box-shadow:0 6px 0 #c9962f,0 10px 18px rgba(0,0,0,.25);font-size:70px;line-height:120px;text-align:center;cursor:pointer}
.ez-ear.on{animation:ezpulse 1s ease-in-out infinite}
.ez-rnd{position:absolute;left:0;right:0;top:250px;display:flex;justify-content:center;gap:16px}
.ez-rnd i{width:26px;height:26px;border-radius:50%;background:#fff;box-shadow:inset 0 0 0 3px #d9a6c4}.ez-rnd i.on{background:#ffd24a;box-shadow:0 0 10px #ffd24a}
/* Irrgarten */
.ez-lbp{transform:rotate(5deg);filter:drop-shadow(0 3px 3px rgba(0,0,0,.35))}.ez-lbp svg{width:100%;height:100%}
.ghv-ez_laby{background:radial-gradient(ellipse at 50% 40%,#c99f6a,#6a4b2a 85%)}
.ez-lbpaper{position:absolute;background:#fffaf0;border-radius:14px;box-shadow:0 12px 24px rgba(0,0,0,.4)}
.ez-lbsvg{position:absolute;overflow:visible;touch-action:none}
.ez-lbe{position:absolute;font-size:56px;transform:translate(-50%,-50%);pointer-events:none;transition:left .12s,top .12s}
.ez-lbe.eat{animation:ezpulse .5s ease-in-out 3}
.ez-mouse{z-index:3}
/* Katzenbild */
.ez-mag{font-size:36px;line-height:50px;text-align:center;filter:drop-shadow(0 2px 3px rgba(0,0,0,.4));animation:ezshine 3.5s ease-in-out infinite}
.ghv-ez_katze{background:radial-gradient(ellipse at 50% 40%,#c99f6a,#6a4b2a 85%)}
.ez-catp{position:absolute;top:110px;width:380px;height:440px;border:14px solid #d9a842;border-radius:12px;box-shadow:0 0 0 4px #8a5a1a,0 14px 26px rgba(0,0,0,.45);overflow:hidden;cursor:pointer}
.ez-catp svg{width:100%;height:100%;display:block}
.ez-udm{position:absolute;width:84px;height:84px;margin:-42px 0 0 -42px;border-radius:50%;border:6px solid #e5354a;box-sizing:border-box;pointer-events:none;animation:ezin .3s ease-out}
.ez-udc{position:absolute;left:0;right:0;top:600px;display:flex;justify-content:center;gap:14px}
.ez-udc i{width:34px;height:34px;border-radius:50%;background:#fff;box-shadow:inset 0 0 0 4px #d9a842}.ez-udc i.on{background:#ffd24a;box-shadow:0 0 12px #ffd24a}
`;
  const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
})();
