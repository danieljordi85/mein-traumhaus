/* Sternenkammer (nur Abenteuer-Fassung), Kette C der Geheimnisse. Baut auf Planetarium (extra51/52), Wandgang (extra53) und Keller (extra54) auf.
   Ablauf: Vom Ausflug ins Planetarium bringt sie die Sternkarte mit. Sie hängt danach auf dem Dachboden neben dem Fernrohr an der Wand;
   jemand hat den Grossen Wagen rot eingekreist und ein kleines Fernrohr dazu gemalt. Schaut sie jetzt durch das Fernrohr, sieht sie einen grossen
   Himmel, den sie mit dem Finger verschieben kann (wie das Fernrohr drehen). Irgendwo steht der Grosse Wagen. Fährt sie ihn von Stern zu Stern
   nach, rastet das Fernrohr ein und der alte Spiegel daneben schwingt auf: dahinter liegt die Sternenkammer (Etage 31) mit der Glaskuppel.
   Dort liegt ein Haufen Sachen: sie richtet die Kammer selber ein. Alles lässt sich mit dem Finger ziehen und fällt dorthin, wo es im echten
   Leben liegen bleibt (Boden, Bank; Lichterkette und Mobile hängen unter dem goldenen Rand). Antippen: Lichter und Laterne gehen an und aus,
   der Fuchs hüpft, das Mobile klingt, auf das Kissen setzt sie sich. Im Regal liegen ihre Schätze. Die Kuppel zeigt Tag oder Nacht.
   Keine Pfeile, keine gesprochenen Tipps, keine Sterne, keine neuen Sätze.
   Stand: TN.gh = { ..., star, sk: { name: [x, unten, art] }, skl, skn }. Bilder: process55.py. */
(function () {
  const GHX = window.__gh;
  if (typeof TN === 'undefined' || !GHX || !GHX.kit || !window.__ke || !MAN.sk_bg || !MAN.sk_fuchs || !floors[31] || typeof AT === 'undefined') return;
  const { GH } = GHX, K = GHX.kit, { GV, tap, zone, creak, clack, steps, stageSc, keep, pop } = K;
  const FS = 31, FA = 8, FL = floors[FS], free = GHX.free;
  const night = () => typeof NIGHT !== 'undefined' && NIGHT;
  const wig = (el, c, ms) => { el.classList.remove(c); void el.offsetWidth; el.classList.add(c); if (ms) setTimeout(() => el.classList.remove(c), ms); };
  const chime = (f, w) => { tone(f, 0.5, 'sine', 0.07, w || 0); tone(f * 2.01, 0.3, 'sine', 0.025, w || 0); };
  const hasChart = () => !!(TN.pl && TN.pl.chart) && !!(window.__pl && window.__pl.chartHtml);
  /* die Sternkarte mit dem roten Kreis um den Grossen Wagen und dem kleinen gemalten Fernrohr */
  const MARK = '<svg class="sk-mark" viewBox="0 0 300 300"><ellipse cx="150" cy="151" rx="97" ry="50" transform="rotate(-5 150 151)"/><path d="M198 252l42-19M204 244l-5 9M236 229l5 9"/><path d="M219 244l-9 24M221 243l11 24M220 244v24"/></svg>';
  const chart = () => window.__pl.chartHtml() + MARK;

  /* ===================== Dachboden: die Karte an der Wand ===================== */
  const TX = 1985, MX = 2180, PX = 1968, PY = 232;
  const pin = $('div', 'sk-pin', floors[FA]); pin.style.cssText = `left:${PX - 46}px;top:${PY - 46}px`; pin.dataset.act = 'skkarte'; pin.dataset.x = PX;
  const pinSet = () => { const on = hasChart(); if (on && !pin.firstChild) pin.innerHTML = '<div class="sk-karte">' + chart() + '</div><i></i>'; pin.style.display = on ? '' : 'none'; };
  pinSet(); setInterval(pinSet, 900);
  const KV = GV('karte', null);
  ACT.skkarte = () => scNear(PX, -120, () => {
    if (!free() || G.f !== FA) return;
    KV.open(PX, () => { KV.reset(); const c = $('div', 'sk-karte sk-gross', KV.st); c.innerHTML = chart(); tone(520, 0.08, 'triangle', 0.06); tone(700, 0.1, 'triangle', 0.04, 0.07); });
  });

  /* ===================== Fernrohr: den Grossen Wagen suchen und nachfahren ===================== */
  const SW = 2400, SH = 1400, ER = 300;
  const DIP = { st: [[245, 250], [335, 205], [420, 235], [505, 270], [525, 385], [690, 400], [715, 265]], ed: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]] };
  const DP = DIP.st.map((p) => [Math.round(1560 + p[0] * 0.85), Math.round(40 + p[1] * 0.85)]);
  const FIG = [
    [[400, 170], [610, 190], [462, 330], [505, 318], [548, 306], [430, 480], [640, 460]].map((p) => [Math.round(80 + p[0] * 0.8), Math.round(820 + p[1] * 0.8)]),
    [[0, 0], [70, 90], [150, 30], [230, 110], [310, 20]].map((p) => [1150 + p[0], 1010 + p[1]]),
    [[0, 120], [110, 0], [200, 140]].map((p) => [760 + p[0], 240 + p[1]]),
    [[0, 60], [110, 110], [220, 160], [70, 220], [150, 0]].map((p) => [1880 + p[0], 880 + p[1]]),
    [[0, 0], [120, 50], [60, 150], [190, 190]].map((p) => [230 + p[0], 260 + p[1]]),
  ];
  const FV = GV('fern', null); let pan = [300, 620];
  function fStart() {
    const me = FV.reset(), st = FV.st; let done = false, cur = -1, d = null; const have = {}, stars = [];
    const eye = $('div', 'sk-eye', st), sky = $('div', 'sk-sky', eye); sky.style.width = SW + 'px'; sky.style.height = SH + 'px';
    let seed = 41; const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
    { const dots = []; for (let i = 0; i < 260; i++) dots.push(`${Math.round(rnd() * SW)}px ${Math.round(rnd() * SH)}px 0 ${rnd() < 0.3 ? 1 : 0}px rgba(215,228,255,${(0.35 + rnd() * 0.45).toFixed(2)})`); const e = $('i', 'sk-dust', sky); e.style.boxShadow = dots.join(','); }
    sky.insertAdjacentHTML('beforeend', `<svg class="pl-lines" viewBox="0 0 ${SW} ${SH}"><g></g><line class="rub" x1="0" y1="0" x2="0" y2="0"/></svg>`);
    const grp = sky.querySelector('.pl-lines g'), rub = sky.querySelector('.pl-lines .rub');
    const mk = (x, y, i, big) => { const e = $('div', 'pl-star' + (big ? '' : ' sm'), sky); e.style.left = x + 'px'; e.style.top = y + 'px'; e.style.animationDelay = -rnd() * 3 + 's'; stars.push({ x, y, i, e }); };
    DP.forEach((p, i) => mk(p[0], p[1], i, true));
    FIG.forEach((f) => f.forEach((p) => mk(p[0], p[1], -1, true)));
    { let tries = 0, n = 0; while (n < 30 && tries++ < 900) { const x = 90 + rnd() * (SW - 180), y = 90 + rnd() * (SH - 180); if (stars.every((s) => Math.hypot(s.x - x, s.y - y) > 135)) { mk(Math.round(x), Math.round(y), -1, n % 3 === 0); n++; } } }
    { const h = $('div', 'sk-karte sk-hand', st); h.innerHTML = chart(); }
    let moved = false; const wink = $('i', 'sk-wink', eye);
    const hint = () => {                                                          /* nach 20 Sekunden ohne Wischen funkelt es am Rand, in der Richtung vom Grossen Wagen */
      if (!FV.live(me) || done || moved) return;
      const cx = DP.reduce((a, p) => a + p[0], 0) / DP.length, cy = DP.reduce((a, p) => a + p[1], 0) / DP.length, a = Math.atan2(cy - (pan[1] + ER), cx - (pan[0] + ER));
      wink.style.left = ER + Math.cos(a) * (ER - 64) + 'px'; wink.style.top = ER + Math.sin(a) * (ER - 64) + 'px'; wig(wink, 'wk', 2700); chime(1320, 0.1);
      FV.later(me, 12000, hint);
    };
    FV.later(me, 20000, hint);
    const put = () => { pan[0] = Math.max(0, Math.min(SW - 2 * ER, pan[0])); pan[1] = Math.max(0, Math.min(SH - 2 * ER, pan[1])); sky.style.transform = `translate(${-pan[0]}px,${-pan[1]}px)`; };
    put();
    const pt = (e) => { const r = eye.getBoundingClientRect(), sc = r.width / (2 * ER) || 1; return [(e.clientX - r.left) / sc + pan[0], (e.clientY - r.top) / sc + pan[1], sc]; };
    const near = (x, y, r) => { let b = null, bd = r; stars.forEach((s) => { const q = Math.hypot(s.x - x, s.y - y); if (q < bd) { bd = q; b = s; } }); return b; };
    const key = (a, b) => (a < b ? a + '-' + b : b + '-' + a), valid = (a, b) => DIP.ed.some(([p, q]) => (p === a && q === b) || (p === b && q === a));
    const finish = () => {
      done = true; rub.style.display = 'none'; grp.classList.add('ok'); stars.forEach((s) => { if (s.i >= 0) s.e.classList.add('on'); });
      [523, 659, 784, 1047].forEach((f, k) => chime(f, k * 0.14)); GH.star = 1; keep();
      FV.later(me, 2100, () => closeX());
    };
    const step = (x, y) => {
      if (!cur) return; rub.setAttribute('x1', cur.x); rub.setAttribute('y1', cur.y); rub.setAttribute('x2', x); rub.setAttribute('y2', y);
      const s = near(x, y, 30); if (!s || s === cur) return;
      if (cur.i < 0 || s.i < 0 || !valid(cur.i, s.i)) return;
      const k = key(cur.i, s.i);
      if (!have[k]) { have[k] = 1; grp.insertAdjacentHTML('beforeend', `<line x1="${cur.x}" y1="${cur.y}" x2="${s.x}" y2="${s.y}"/>`); chime(600 + Object.keys(have).length * 45); s.e.classList.add('on'); cur.e.classList.add('on'); }
      cur = s; if (Object.keys(have).length === DIP.ed.length) finish();
    };
    eye.addEventListener('pointerdown', (e) => {
      e.stopPropagation(); if (d || done || !FV.live(me)) return; const p = pt(e), s = near(p[0], p[1], 38);
      d = { id: e.pointerId, x: e.clientX, y: e.clientY, sc: p[2], px: pan[0], py: pan[1] }; cur = s || null; try { eye.setPointerCapture(e.pointerId); } catch (_) {}
      if (s) { pop(s.e); tone(880, 0.05, 'sine', 0.04); rub.style.display = 'block'; step(p[0], p[1]); }
    });
    eye.addEventListener('pointermove', (e) => {
      if (!d || e.pointerId !== d.id || done) return;
      if (cur) { const p = pt(e); step(p[0], p[1]); return; }
      if (Math.hypot(e.clientX - d.x, e.clientY - d.y) > 14) moved = true;
      pan[0] = d.px - (e.clientX - d.x) / d.sc; pan[1] = d.py - (e.clientY - d.y) / d.sc; put();
    });
    const up = (e) => { if (!d || e.pointerId !== d.id) return; d = null; cur = null; rub.style.display = 'none'; try { eye.releasePointerCapture(e.pointerId); } catch (_) {} };
    eye.addEventListener('pointerup', up); eye.addEventListener('pointercancel', up);
  }
  { const tele0 = ACT.at_tele; ACT.at_tele = (x) => { if (!hasChart() || GH.star) return tele0(x); scNear(x, -170, () => { if (free() && G.f === FA) FV.open(x, fStart); }); }; }

  /* ===================== der Spiegel schwingt auf ===================== */
  let mirOpen = false;
  if (typeof scDoor !== 'undefined') scDoor.classList.add('sk');
  const mirSet = (o) => { mirOpen = o; AT.mirror.classList.toggle('scopen', o); if (typeof scDoor !== 'undefined') scDoor.classList.toggle('scopen', o); };
  mirSet(!!GH.star);
  /* nach dem Nachfahren: zurück auf dem Dachboden klickt das Fernrohr ein, dann geht der Spiegel auf (auch wenn sie die Ansicht selber schliesst) */
  setInterval(() => {
    if (!GH.star || mirOpen || G.f !== FA || !free()) return; mirOpen = true;
    setTimeout(() => { clack(); [0.25, 0.37, 0.49, 0.61].forEach((w) => tone(300, 0.04, 'square', 0.04, w)); }, 250);
    setTimeout(() => { mirSet(true); creak(); fx('✨', MX, WALL - 330, FA, 6); }, 1150);
  }, 400);
  {
    const mir0 = ACT.at_mirror;
    ACT.at_mirror = (x) => { if (!GH.star || !mirOpen) return mir0(x); scNear(x, -210, () => { if (!free() || G.f !== FA) return; steps(true); tnGo(FS, 190, () => { G.face = 1; }); }); };
  }

  /* ===================== Etage 31: die Sternenkammer ===================== */
  $('div', 'sk-tag', FL);
  {
    const s = $('div', 'sk-stars', FL);
    [[778, 49], [106, 64], [918, 234], [173, 143], [215, 237], [487, 51], [302, 168], [414, 210], [229, 52], [1046, 238], [673, 258], [733, 249], [672, 194], [964, 55], [820, 197], [537, 223], [830, 274], [911, 162], [809, 138], [403, 154], [328, 234], [457, 245], [668, 63], [731, 155], [1010, 102], [564, 285], [560, 119], [1018, 20], [1001, 199], [349, 87], [465, 169], [154, 201], [1101, 152], [907, 57], [660, 130], [614, 257], [275, 120], [604, 72], [1099, 75], [74, 119], [936, 106], [587, 191], [119, 154], [404, 24], [271, 219], [856, 102]]
      .forEach(([x, y], i) => { const e = $('i', i % 4 === 0 ? 'g' : '', s); e.style.left = x + 'px'; e.style.top = y + 'px'; e.style.animationDelay = -(i * 0.37 % 3) + 's'; });
  }
  const dayNight = () => FL.classList.toggle('nacht', night()); dayNight(); setInterval(dayNight, 500);
  zone(FS, 0, 120, 80, 500, 'skback', 150, 'sk-door');
  ACT.skback = () => walkTo(150, 690, () => { if (!free() || G.f !== FS) return; steps(false); tnGo(FA, 2010, () => { G.face = -1; }); });
  /* nachts: ein Tipp auf die Kuppel lässt eine Sternschnuppe fallen */
  {
    const dz = zone(FS, 84, 0, 1040, 232, 'skdome', 576, 'sk-dome'); let at = [576, 120];
    dz.addEventListener('pointerdown', (e) => { const r = FL.getBoundingClientRect(), sc = stageSc(); at = [(e.clientX - r.left) / sc, (e.clientY - r.top) / sc]; });
    ACT.skdome = () => { if (!night() || !free()) return; const s = $('div', 'pl-shoot', FL); s.style.left = at[0] + 'px'; s.style.top = at[1] + 'px'; chime(1568); tone(1175, 0.4, 'sine', 0.03, 0.12); setTimeout(() => s.remove(), 1300); };
  }

  /* ----- die acht Sachen: ziehen, fallen lassen, antippen ----- */
  const rimY = (x) => 326 - 50 * Math.pow((x - 576) / 500, 2), BENCH = 514, B0 = 110, B1 = 1090, F0 = 630, F1 = 758;
  /* art: 0 liegt am Boden, 1 liegt auf der Bank, 2 hängt unter dem goldenen Rand */
  const IT = {
    fell: { h: 128, lo: 672 }, regal: { h: 300, lo: 632, hi: 652 }, decke: { h: 112, bank: 1 }, kissen: { h: 150, bank: 1 },
    lichter: { h: 150, hang: 1 }, mobile: { h: 214, hang: 1 }, laterne: { h: 128, bank: 1 }, fuchs: { h: 140, bank: 1 } };
  const START = { fell: [600, 750], decke: [486, 716], kissen: [668, 728], lichter: [330, 742], mobile: [900, 744], laterne: [806, 700], fuchs: [582, 686], regal: [1034, 642] };
  if (!GH.sk || typeof GH.sk !== 'object') GH.sk = {};
  const P = {}, EL = {};
  /* nachts liegt über dem Raum der dunkle Schleier: brennen Lichterkette oder Laterne, leuchtet ihr Schein darüber */
  const GL = { lichter: $('div', 'sk-glow', FL), laterne: $('div', 'sk-glow', FL) };
  const glow = (k) => {
    const g = GL[k]; if (!g) return; const p = P[k], [w, h] = size(k, IT[k].hang && p[2] !== 2), gw = k === 'lichter' ? w * 1.5 : 250, gh = k === 'lichter' ? Math.max(120, h * 1.6) : 250;
    g.style.cssText = `left:${p[0] - gw / 2}px;top:${p[1] - h / 2 - gh / 2}px;width:${gw}px;height:${gh}px`; g.classList.toggle('an', !!(k === 'lichter' ? GH.skl : GH.skn));
  };
  /* liegt eine Lichterkette oder das Mobile am Boden, ist ihr Kasten so flach wie das, was man sieht (der Finger greift nur, was da ist) */
  const size = (k, flat) => { const o = IT[k]; return !flat ? [o.w, o.h] : k === 'mobile' ? [o.h * 0.82, o.w * 0.82] : [o.w, o.h * 0.46]; };
  const show = (k) => {
    const o = IT[k], p = P[k], el = EL[k], flat = !!o.hang && p[2] !== 2, [w, h] = size(k, flat);
    el.classList.toggle('lieg', flat); el.style.width = w + 'px'; el.style.height = h + 'px';
    el.style.left = p[0] - w / 2 + 'px'; el.style.top = p[1] - h + 'px'; el.dataset.x = Math.round(p[0]);
    el.style.zIndex = k === 'fell' ? 2 : p[2] === 2 ? 4 : p[2] === 1 ? 520 : Math.round(p[1]);
    glow(k);
  };
  /* wohin fällt das Ding, wenn sie es bei (x, unten) loslässt */
  const land = (k, x, y) => {
    const o = IT[k]; x = Math.max(o.w / 2 + 84, Math.min(1152 - o.w / 2 - 8, x));
    if (o.hang && y - o.h < 400) return [x, rimY(x) - 4 + o.h, 2];
    if (o.bank && y < 572 && x > B0 && x < B1) return [x, BENCH, 1];
    return [x, Math.max(o.lo || F0, Math.min(o.hi || F1, y)), 0];
  };
  Object.keys(IT).forEach((k) => {
    const o = IT[k], m = MAN['sk_' + k]; o.w = o.h * m.w / m.h;
    const s = GH.sk[k]; P[k] = Array.isArray(s) && s.length === 3 ? s.slice() : START[k].concat(0);
    const el = sp(FS, 'sk_' + k, P[k][0], P[k][1], o.h, { act: 'skding', cls: 'sk-it sk-' + k }); el.dataset.k = k; EL[k] = el; el.im.draggable = false;
    if (k === 'mobile') { el.style.setProperty('--w', o.w * 0.82 + 'px'); el.style.setProperty('--h', o.h * 0.82 + 'px'); } show(k);
  });
  EL.lichter.classList.toggle('an', !!GH.skl); EL.laterne.classList.toggle('an', !!GH.skn);
  {
    let d = null;
    /* gegriffen wird das Ding, dessen Umriss unter dem Finger liegt (nicht der leere Kasten eines anderen davor) */
    FL.addEventListener('pointerdown', (e) => {
      if (d || !free() || G.f !== FS) return; const a = window.tapAct ? window.tapAct(e.target, e.clientX, e.clientY) : (e.target.closest && e.target.closest('[data-act]'));
      const k = a && a.dataset.act === 'skding' ? a.dataset.k : null; if (!k) return; const el = EL[k];
      d = { id: e.pointerId, el, k, x: e.clientX, y: e.clientY, sc: stageSc(), p: P[k].slice(), m: 0 }; el.pulled = 0; try { el.setPointerCapture(e.pointerId); } catch (_) {}
    });
    const move = (e) => {
      if (!d || e.pointerId !== d.id) return; const dx = (e.clientX - d.x) / d.sc, dy = (e.clientY - d.y) / d.sc, o = IT[d.k]; d.m = Math.max(d.m, Math.hypot(dx, dy));
      if (d.m < 12) return; e.stopPropagation();
      if (!d.on) { d.on = 1; if (GL[d.k]) GL[d.k].classList.remove('an'); d.el.classList.add('zieh'); d.el.classList.remove('lieg'); d.el.style.width = o.w + 'px'; d.el.style.height = o.h + 'px'; if (G.sit === d.el) G.sit = null; tone(420, 0.05, 'triangle', 0.04); }
      const x = Math.max(o.w / 2, Math.min(1152 - o.w / 2, d.p[0] + dx)), y = Math.max(o.h + 6, Math.min(764, d.p[1] + dy));
      d.cur = [x, y]; d.el.style.left = x - o.w / 2 + 'px'; d.el.style.top = y - o.h + 'px';
    };
    const up = (e) => {
      if (!d || e.pointerId !== d.id) return; const o = d; d = null; try { o.el.releasePointerCapture(e.pointerId); } catch (_) {}
      if (!o.on) return; o.el.pulled = 1; o.el.classList.remove('zieh');
      const t = e.type === 'pointerup' && o.cur ? land(o.k, o.cur[0], o.cur[1]) : o.p; P[o.k] = t; GH.sk[o.k] = t.map(Math.round); keep(); show(o.k);
      if (t[2] === 2) { chime(o.k === 'mobile' ? 1319 : 988); wig(o.el, 'sk-sway', 2400); } else { tone(o.k === 'regal' ? 110 : 150, 0.08, 'triangle', 0.07, 0.2); tone(90, 0.1, 'sine', 0.05, 0.22); }
    };
    Object.values(EL).forEach((el) => { el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); });
  }
  /* ihre Schätze im Regal: was sie schon gefunden hat */
  {
    const TR = [['karte', () => !!GH.star, 'left:22%;top:20%;width:30%'], ['murmeln', () => !!GH.tin, 'left:46%;top:47.5%;width:34%'], ['noten', () => !!GH.sheet, 'left:18%;top:43%;width:22%'], ['key', () => typeof SC !== 'undefined' && !!SC.key, 'left:34%;top:70%;width:30%']];
    const made = {};
    const fill = () => {
      if (G.f !== FS) return;
      TR.forEach(([k, has, css]) => {
        if (!has() || made[k]) return; made[k] = 1; let e;
        if (k === 'karte') { if (!hasChart()) { made[k] = 0; return; } e = $('div', 'sk-karte sk-schatz', EL.regal); e.innerHTML = window.__pl.chartHtml(); }
        else { e = $('img', 'sk-schatz' + (k === 'key' ? ' key' : ''), EL.regal); e.src = 'img/' + (k === 'key' ? 'ab_4' : 'gh_' + k) + '.webp'; e.alt = ''; e.draggable = false; }
        e.style.cssText += ';' + css;
      });
    };
    fill(); setInterval(fill, 1000);
  }
  const by = (k, fn) => { const p = P[k], o = IT[k], side = G.x < p[0] ? -1 : 1, x = Math.max(110, Math.min(1090, p[0] + side * (o.w / 2 + 46))); walkTo(x, Math.max(650, Math.min(740, p[2] === 0 ? p[1] + 4 : 690)), () => { if (!free() || G.f !== FS) return; G.face = -side; fn(); }); };
  ACT.skding = (x, el) => {
    if (el.pulled) { el.pulled = 0; return; } if (!free() || G.f !== FS) return; const k = el.dataset.k, p = P[k];
    if (k === 'lichter') return by(k, () => { GH.skl = GH.skl ? 0 : 1; keep(); el.classList.toggle('an', !!GH.skl); glow(k); tone(GH.skl ? 1319 : 660, 0.08, 'sine', 0.06); if (GH.skl) chime(1760, 0.08); });
    if (k === 'laterne') return by(k, () => { GH.skn = GH.skn ? 0 : 1; keep(); el.classList.toggle('an', !!GH.skn); glow(k); clack(); if (GH.skn) tone(880, 0.3, 'sine', 0.04, 0.1); });
    if (k === 'fuchs') return by(k, () => { wig(el, 'sk-hop', 700); [0, 0.13].forEach((w) => tone(1500 + w * 2400, 0.07, 'sine', 0.05, w)); });
    if (k === 'mobile') return by(k, () => { if (p[2] === 2) { wig(el, 'sk-sway', 2400); [1319, 1568, 1976, 1760, 2093].forEach((f, i) => chime(f, i * 0.17)); } else { wig(el, 'sk-squ', 500); [0, 0.07, 0.14].forEach((w) => tone(1500 + w * 3000, 0.04, 'sine', 0.03, w)); } });
    if (k === 'regal') return by(k, () => { wig(el, 'sk-squ', 500); el.querySelectorAll('.sk-schatz').forEach((e, i) => setTimeout(() => { pop(e); chime(880 + i * 180); }, 150 + i * 170)); tone(140, 0.08, 'triangle', 0.06); });
    if (k === 'kissen') return walkTo(p[0], Math.max(650, Math.min(740, p[2] === 0 ? p[1] - 6 : 660)), () => {
      if (!free() || G.f !== FS) return; wig(el, 'sk-squ', 500); tone(180, 0.12, 'sine', 0.06); tone(130, 0.14, 'sine', 0.05, 0.06);
      el.sx = p[0]; el.sy = p[1] - 34; el.ss = 0.86; G.sy = G.y; G.sit = el; G.face = 1;
    });
    by(k, () => { wig(el, 'sk-squ', 500); tone(170, 0.1, 'sine', 0.05); tone(120, 0.12, 'sine', 0.04, 0.06); });
  };
  /* sitzt sie auf dem Kissen, liegt das Kissen hinter ihr */
  setInterval(() => { const on = G.sit === EL.kissen; if (on !== !!EL.kissen.sat) { EL.kissen.sat = on; if (on) EL.kissen.style.zIndex = Math.round(EL.kissen.sy) - 1; else show('kissen'); } }, 150);

  window.__sk = { FS, GH, P, IT, EL, DP, FIG, SW, SH, land, show, rimY, mirSet, pan: () => pan, isOpen: () => mirOpen, hasChart };
})();
