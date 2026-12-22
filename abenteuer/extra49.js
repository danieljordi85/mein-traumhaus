'use strict';
// ---------- Opa-Tag, Teil 2: der Tagesablauf ----------
// 1. Wochentage: Spieltag 1 ist ein Freitag. Montag bis Freitag ist Schule, am Samstag ruft Oma an (Opa-Tag), der Sonntag ist frei.
//    So ist nicht jeden Tag alles gleich, und der Hof bleibt etwas Besonderes. Der Bus zum Hof fährt weiter an jedem Tag.
// 2. Wandkalender in der Küche: zwei Wochen, heute ist umrandet, vergangene Tage zeigen, was sie gemacht hat, kommende, was geplant ist.
// 3. Rucksack: am Opa-Tag steht er bei der Haustüre. Sie liest die Liste und zieht die vier Dinge hinein (Haken prüft, Falsches geht zurück).
// 4. Zvieri bei Oma: nach dem Kuchenbacken essen sie den Kuchen. Stücke gerecht auf drei Teller verteilen, Saft bis zum Strich einschenken.
// 5. Erinnerungsbuch auf dem Sofa: neue Fotos (zuerst die Schaukel) zieht sie selbst auf einen freien Platz.
// Regeln wie im ganzen Spiel: ziehen statt tippen, auswählen und mit dem Haken bestätigen, Hilfen verraten keine Lösung, keine Sterne für Spiel und Lernen.
if (window.__fk && window.__farm && window.__x36 && window.__x32 && typeof TN !== 'undefined' && MAN.op_ruck && MAN.op_c_kalender && MAN.op_c_buch && MAN.op_c_tuer && MAN.op_z_glas && MAN.op_z_stueck) (function () {
  const FK = window.__fk, FA = window.__farm, F = FA.F, S = window.ST, FW = window.__x32.FW, bell = S.bell, pop = FW.pop, T = FK.T, X36 = window.__x36;
  const good = () => { bell(523, 0.03, 0.3); bell(659, 0.03, 0.4, 0.16); }, bad = () => { tone(196, 0.16, 'triangle', 0.05); };
  const speak = (t) => { if (typeof voPlay === 'function') (typeof voAfter === 'function' ? voAfter : setTimeout)(() => voPlay(t), 350); };
  const night = () => typeof NIGHT !== 'undefined' && NIGHT, inHouse = () => G.f >= 0 && G.f <= 3, open = () => typeof XO !== 'undefined' && !!XO;
  const FM = () => FA.fm(), dn = () => { const m = FM(); if (!m.dn) m.dn = {}; return m.dn; };
  const shuf = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // ===================== 1. Wochentage =====================
  const WN = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'], WS = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
  const dayN = () => (TN.day && TN.day.n) || 1, wd0 = () => (TN.ks && TN.ks.wd) || 0, WD = (n) => (((n == null ? dayN() : n) + 3 + wd0()) % 7 + 7) % 7;   /* 0 = Montag; Spieltag 1 ist ein Freitag (klein starten, extra50.js: TN.ks.wd verschiebt den Anfang auf einen Montag) */
  const KSX = () => window.__ks || null;   /* klein starten (extra50.js): der Hof und die Schule gehen erst durchs Spielen auf */
  const free = (n) => WD(n) >= 5, opaDay = (n) => { const k = KSX(), sat = WD(n) === 5; return k ? k.opa(n == null ? dayN() : n, sat) : sat; };
  window.__opaDay = () => opaDay();   /* extra45.js fragt hier: ruft Oma heute an? */
  Object.assign(T, { fr5: 'Heute ist Samstag. Du hast frei!', fr6: 'Heute ist Sonntag. Du hast frei!', sc5: 'Heute ist Samstag. Die Schule ist zu.', sc6: 'Heute ist Sonntag. Die Schule ist zu.' });
  const call = $('div', 'day-call', stage); let callT = 0;
  // Was für ein Tag war es? Der Kalender merkt sich für jeden Spieltag das Besonderste, das sie gemacht hat.
  const RANK = { haus: 0, stadt: 1, schule: 2, freund: 3, hof: 4 };
  const kindOf = (f) => (f === 22 ? 'hof' : f >= 19 && f <= 21 ? 'freund' : f === 4 || f === 5 ? 'schule' : f === 6 || f === 7 || (f >= 12 && f <= 18) ? 'stadt' : 'haus');
  const CAL = () => TN.cal || (TN.cal = {});
  const plan = (d) => (opaDay(d) ? 'hof' : free(d) || (KSX() && !KSX().sch()) ? 'haus' : 'schule');
  setInterval(() => {
    if (!TN.day) return; const n = dayN();
    if (free() && TN.day.ph === 0 && !night()) { X36.next(1); TN.day.heard = 1; tnSave(); }   /* kein Schultag: Mama ruft nicht zur Schule */
    if (free() && (!KSX() || KSX().sch(1)) && !night() && TN.frSaid !== n && X36.CALM.free() && inHouse() && !G.busy && !window.EVON && !open() && !document.querySelector('.day-call.on') && !(typeof CK !== 'undefined' && CK)) {
      TN.frSaid = n; X36.CALM.mark(); const t = T['fr' + WD()]; call.innerHTML = '<small>Mama ruft:</small>' + t; call.classList.add('on'); clearTimeout(callT); callT = setTimeout(() => call.classList.remove('on'), 5200);
      speak(t); tone(784, 0.1, 'sine', 0.07); tone(988, 0.14, 'sine', 0.07, 0.11);
    }
    if ((open() || !inHouse()) && call.classList.contains('on')) call.classList.remove('on');
    if (open()) document.querySelectorAll('.day-call.fm-call.on').forEach((e) => e.classList.remove('on'));   /* ein Nah-Bild geht auf: Omas Ruf macht Platz */
    const k = kindOf(G.f), c = CAL(); if (!(c[n] in RANK) || RANK[k] > RANK[c[n]]) { c[n] = k; Object.keys(c).forEach((d) => { if (+d < n - 14) delete c[d]; }); tnSave(); }
    tick();
  }, 400);
  // An freien Tagen ist die Schule zu
  if (typeof ACT.stin === 'function' && S.stGoTo) {
    const stin0 = ACT.stin;
    ACT.stin = function (x, el) {
      if (el && el.dataset.k === 'school' && free()) { S.stGoTo(x, 430, () => { G.face = 1; bell(330, 0.035, 0.22); bell(330, 0.035, 0.22, 0.28); const t = T['sc' + WD()]; lgToast(t, 3600); speak(t); }); return; }
      return stin0.apply(this, arguments);
    };
  }

  // ----- Nah-Bild im Haus (wie FK.view, aber nicht an den Hof gebunden)
  function HV(name, bg) {
    const v = xView('hv_' + name, '<div class="fv-bg"></div><div class="fv-st"></div><div class="fv-say"><i></i><span></span></div><div class="fv-ok">✓</div>');
    v.classList.add('fv'); const q = (s) => v.querySelector(s); q('.fv-bg').style.backgroundImage = 'url(img/' + bg + '.jpg)';
    const xo = 'h_' + name, V = { name, v, xo, st: q('.fv-st'), ok: q('.fv-ok'), run: 0, okFn: null, idle: true };
    V.live = (me) => V.run === me && XO === xo;
    V.later = (me, ms, fn) => setTimeout(() => { if (V.live(me)) fn(); }, ms);
    V.after = (me, ms, fn) => setTimeout(() => { const go = () => { if (V.live(me)) fn(); }; if (typeof voAfter === 'function') voAfter(go, 0); else go(); }, ms);
    V.say = (t) => { const b = q('.fv-say'), s2 = b.querySelector('span'); s2.textContent = ''; s2.textContent = t || ''; b.style.visibility = t ? 'visible' : 'hidden'; };
    V.reset = () => { V.st.innerHTML = ''; V.ok.classList.remove('on'); V.okFn = null; V.say(''); return ++V.run; };
    V.setOk = (fn) => { V.okFn = fn; V.ok.classList.toggle('on', !!fn); };
    V.ok.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (V.okFn && V.ok.classList.contains('on')) { pop(V.ok); V.okFn(); } });
    V.open = (x, start) => { FW.hush(); xOpen(xo, v, x, start); };
    (function watch() { if (XO !== xo && !V.idle) { V.run++; V.idle = true; if (V.onLeave) V.onLeave(); } if (XO === xo) V.idle = false; requestAnimationFrame(watch); })();
    return V;
  }
  // Ziehen mit dem Finger: move(dx, dy) in Bühnen-Pixeln, end(moved)
  function drag(el, V, o) {
    let d = null; el.classList.add('zd');
    el.addEventListener('pointerdown', (e) => {
      e.stopPropagation(); if (d || (o.can && !o.can())) return; const r = V.v.getBoundingClientRect(), sc = r.width / (V.v.offsetWidth || 1) || 1;
      d = { id: e.pointerId, x: e.clientX, y: e.clientY, sc, moved: false }; try { el.setPointerCapture(e.pointerId); } catch (_) {} if (o.start) o.start();
    });
    el.addEventListener('pointermove', (e) => {
      if (!d || e.pointerId !== d.id) return; const dx = (e.clientX - d.x) / d.sc, dy = (e.clientY - d.y) / d.sc;
      if (!d.moved) { if (Math.abs(dx) + Math.abs(dy) < 8) return; d.moved = true; el.classList.add('drag'); }
      o.move(dx, dy);
    });
    const up = (e) => { if (!d || e.pointerId !== d.id) return; const m = d.moved && e.type !== 'pointercancel'; d = null; try { el.releasePointerCapture(e.pointerId); } catch (_) {} el.classList.remove('drag'); o.end(m); };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  }

  // ===================== 2. Wandkalender in der Küche =====================
  Object.assign(T, {
    kd0: 'Heute ist Montag.', kd1: 'Heute ist Dienstag.', kd2: 'Heute ist Mittwoch.', kd3: 'Heute ist Donnerstag.', kd4: 'Heute ist Freitag.', kd5: 'Heute ist Samstag.', kd6: 'Heute ist Sonntag.',
    kn0: 'Heute ruft Oma an.', kn1: 'Morgen ruft Oma an.', kn2: 'Am Samstag ruft Oma an.',
    kt_haus: 'Zuhause', kt_schule: 'Schule', kt_stadt: 'Stadt', kt_freund: 'Freunde', kt_hof: 'Bauernhof',
  });
  const KV = HV('kal', 'op_c_kalender'), KG = [80, 177, 864, 333]; let kme = 0;   /* das Raster im Bild: links, oben, Breite, Höhe */
  function kalStart() {
    kme = KV.reset(); const me = kme, n = dayN(), mon = n - WD(n), c = CAL(), cw = KG[2] / 7, ch = KG[3] / 2;
    for (let i = 0; i < 14; i++) {
      const d = mon + i, did = d <= n && c[d] in RANK ? c[d] : 'haus', pl = plan(d), k = d < n ? did : d === n && RANK[did] >= RANK[pl] ? did : pl, soft = d > n || (d === n && k !== did);
      const q = $('div', 'kl-q' + (d === n ? ' now' : '') + (soft ? ' plan' : ''), KV.st); q.style.cssText = `left:${KG[0] + (i % 7) * cw}px;top:${KG[1] + Math.floor(i / 7) * ch}px;width:${cw}px;height:${ch}px`;
      $('b', '', q).textContent = WS[i % 7]; if (d < 1) continue;
      const im = $('img', '', q); im.src = 'img/op_t_' + k + '.webp'; im.draggable = false;
      q.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (!KV.live(me)) return; pop(im); bell(700, 0.02, 0.15); KV.say(T['kt_' + k]); speak('op:' + T['kt_' + k]); });
    }
    const wd = WD(n); KV.say(T['kd' + wd]);
    KV.after(me, 2600, () => KV.say(wd === 5 && TN.farmSeen !== n ? T.kn0 : wd === 4 ? T.kn1 : T.kn2));
  }
  sp(0, 'op_kal', 4570, 336, 196, { act: 'kal', z: 2 });
  ACT.kal = (x) => walkTo(x, 672, () => { if (G.busy || open() || G.f !== 0) return; G.face = 1; KV.open(x, kalStart); });

  // ===================== 3. Rucksack packen =====================
  const IT = {
    stiefel: ['op_stiefel', 'Gummistiefel'], flasche: ['op_flasche', 'Trinkflasche'], znueni: ['op_znueni', 'Znünibox'], jacke: ['op_jacke', 'Regenjacke'], teddy: ['op_x_teddy', 'Teddy'], ball: ['op_x_ball', 'Ball'],
    schuhe: ['op_x_schuhe', 'Glitzerschuhe'], krone: ['op_x_krone', 'Krone'], schlitt: ['op_x_schlitt', 'Schlittschuhe'],
  };
  Object.assign(T, {
    p1: 'Du gehst zu Oma und Opa. Lies die Liste und pack deinen Rucksack.', p_no: 'Das steht nicht auf der Liste. Lies noch einmal genau.', p_ok: 'Alles dabei! Opa wartet an der Haltestelle.',
    pw_stiefel: 'Gummistiefel', pw_flasche: 'Trinkflasche', pw_znueni: 'Znünibox', pw_jacke: 'Regenjacke', pw_teddy: 'Teddy', pw_ball: 'Ball',
  });
  // Auf der Liste stehen immer Gummistiefel und Trinkflasche und zwei weitere Dinge, je nach Tag (im Winter keine Regenjacke)
  const packList = (n) => { n = n == null ? dayN() : n; const pool = WINTER ? ['teddy', 'ball', 'znueni'] : ['teddy', 'ball', 'jacke', 'znueni'], a = n % pool.length; let b = (n * 7 + 3) % (pool.length - 1); if (b >= a) b++; const l = ['stiefel', pool[a], 'flasche', pool[b]]; return n % 2 ? l.reverse() : l; };
  const packDay = () => opaDay() && TN.farmSeen !== dayN() && TN.pack !== dayN() && !night();
  const PV = HV('pack', WINTER ? 'op_c_tuer_w' : 'op_c_tuer'); let pme = 0, viaDoor = false;
  const PKX = 498, PSY = 300;
  function packStart() {
    pme = PV.reset(); const me = pme, list = packList(), words = {}, at = [null, null, null, null]; let fails = 0, lock = false;
    $('div', 'pk-card', PV.st); const note = $('div', 'pk-list', PV.st); $('h4', '', note).textContent = 'Für den Hof';
    list.forEach((k) => { const w = $('div', 'pk-w', note); w.textContent = IT[k][1]; words[k] = w; w.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (!PV.live(me) || fails < 2) return; pop(w); speak('op:' + T['pw_' + k]); }); });   /* erst nach zwei Fehlversuchen liest die Liste ein Wort vor */
    const pack = FK.img(PV.st, 'op_ruck', PKX, 724, 262);
    const slots = at.map((_, i) => { const s = $('div', 'pk-slot', PV.st); s.sx = PKX + (i - 1.5) * 84; s.sy = PSY; s.style.left = s.sx + 'px'; s.style.top = s.sy + 'px'; return s; });
    const refresh = () => PV.setOk(!lock && at.every(Boolean) ? check : null);
    shuf(Object.keys(IT)).forEach((k, i) => {
      const m = MAN[IT[k][0]], w = Math.min(96, 96 * m.w / m.h), hx = 722 + (i % 3) * 100, hy = 344 + Math.floor(i / 3) * 172, e = FK.img(PV.st, IT[k][0], hx, hy, w, 'pk-it'); e.k = k; let x0 = 0, y0 = 0;
      const home = () => { const j = at.indexOf(e); if (j >= 0) at[j] = null; e.classList.remove('in'); FK.move(e, hx, hy); };
      drag(e, PV, {
        can: () => PV.live(me) && !lock && !e.fix, start: () => { x0 = e.cx; y0 = e.by; },
        move: (dx, dy) => { e.style.left = x0 + dx - e.w / 2 + 'px'; e.style.top = y0 + dy - e.h + 'px'; e.cx = x0 + dx; e.by = y0 + dy; pack.classList.toggle('want', over(e)); },
        end: (moved) => {
          pack.classList.remove('want'); if (!moved) { FK.move(e, x0, y0); pop(e); return; }
          const j = at.indexOf(e), into = over(e), fr = at.indexOf(null);
          if (!into || (j < 0 && fr < 0)) { home(); if (into && fr < 0) FK.shake(pack); refresh(); return; }
          const s = j >= 0 ? j : fr; at[s] = e; e.classList.add('in'); FK.move(e, slots[s].sx, slots[s].sy + e.h / 2); bell(620 + s * 30, 0.02, 0.18); refresh();
        },
      });
    });
    function over(e) { const cx = e.cx, cy = e.by - e.h / 2; return cx > 326 && cx < 670 && cy > 150 && cy < 740; }
    function check() {
      if (lock || !PV.live(me)) return; const wrong = at.filter((e) => !list.includes(e.k)); lock = true; PV.setOk(null);
      at.forEach((e) => { if (list.includes(e.k)) { e.fix = true; e.classList.add('fix'); words[e.k].classList.add('ok'); } });
      if (!wrong.length) {
        good(); TN.pack = dayN(); tnSave(); PV.say(T.p_ok); pack.classList.add('cnt');
        PV.after(me, 2800, () => { const door = viaDoor; closeX(); if (door) setTimeout(() => { if (!G.busy && G.f === 0 && !open() && typeof stEnter === 'function') stEnter(); }, 900); });
        return;
      }
      bad(); fails++; wrong.forEach((e) => FK.shake(e)); PV.say(T.p_no); if (fails >= 2) note.classList.add('hl');
      PV.later(me, 750, () => { wrong.forEach((e) => { at[at.indexOf(e)] = null; e.classList.remove('in'); FK.move(e, e.hx, e.hy); }); lock = false; refresh(); });
    }
    PV.st.querySelectorAll('.pk-it').forEach((e) => { e.hx = e.cx; e.hy = e.by; });
    PV.say(T.p1);
  }
  const openPack = (door) => { viaDoor = door; PV.open(typeof TDX === 'number' ? TDX : 3306, packStart); };
  const rk = sp(0, 'op_ruck', 3206, 618, 104, { act: 'pack', z: 4 }); rk.classList.add('op-pk');
  ACT.pack = (x) => walkTo(x + 70, 672, () => { if (G.busy || open() || G.f !== 0 || !packDay()) return; G.face = -1; openPack(false); });
  const town0 = ACT.town;
  ACT.town = function (x) {   /* am Opa-Tag fragt die Haustüre einmal nach dem Rucksack; schliesst sie die Karte, geht die Türe danach ganz normal auf */
    if (packDay() && TN.packAsk !== dayN() && OUT !== '0') return walkTo(x, 672, () => { if (G.busy || open() || !packDay()) return; TN.packAsk = dayN(); tnSave(); openPack(true); });
    return town0.apply(this, arguments);
  };
  const yb = sp(F, 'op_ruck', 1100, 492, 70, { z: 3 });   /* der gepackte Rucksack steht auf dem Hof vor Omas Haus */

  // ===================== 4. Zvieri bei Oma =====================
  Object.assign(T, {
    z_n: 'Der Kuchen ist fertig. Kommt zum Zvieri!', z1: 'Zvieri! Wir essen deinen Apfelkuchen. Ich schneide ihn in Stücke.',
    z2: 'Verteile den Kuchen gerecht: Alle bekommen gleich viele Stücke. Zieh die Stücke auf die Teller.', z2no: 'Das ist nicht gerecht. Haben alle gleich viele Stücke?', z2ok: 'Gerecht geteilt! Alle haben gleich viel.',
    z3: 'Jetzt der Apfelsaft: Zieh den Krug über ein Glas und halte ihn dort, bis der Saft beim Strich ist.', z3a: 'Da fehlt noch etwas. Giess bis zum Strich.', z3b: 'Hoppla, das ist übergelaufen! Halte beim Strich an.',
    z4: 'En Guete!', z5: 'Das war fein. Danke fürs Backen und fürs Teilen!', z6: 'Das Zvieri ist gegessen. Bis zum nächsten Mal!',
  });
  const ZV = FK.view('zvieri', FK.WB('fm_c_kueche'), 250); let zme = 0;
  const ZP = [[190, 668, 150], [512, 700, 158], [834, 668, 150]], ZPL = [512, 606, 176], ZG = [[306, 664], [626, 696], [718, 664]], ZJ = [944, 628];   /* Teller von Opa, ihr und Oma; Platte; Gläser; Krug */
  const SPOT = [[-34, -4], [0, -16], [34, -4], [-17, 12], [17, 12], [0, 0]];
  function zStart() {
    zme = ZV.reset(); const me = zme, fr = ZV.front;
    FK.img(ZV.st, 'fm_opa_a', 190, 808, 268); FK.img(ZV.st, 'fm_oma_a', 834, 808, 268);
    const plates = ZP.map((p) => { const e = FK.img(fr, 'op_z_teller', p[0], p[1], p[2]); e.n = []; return e; });
    const glasses = ZG.map((g) => { const w = 52, h = w * MAN.op_z_glas.h / MAN.op_z_glas.w, e = $('div', 'zv-glass', fr); e.style.cssText = `left:${g[0] - w / 2}px;top:${g[1] - h}px;width:${w}px;height:${h}px`; e.innerHTML = '<div class="zv-juice"><i></i></div><img src="img/op_z_glas.webp" draggable="false"><u></u>'; e.gx = g[0]; e.top = g[1] - h; e.lvl = 0; e.fill = e.querySelector('i'); return e; });
    if (dn().zv) { ZV.say(T.z6, 'oma'); return; }
    const cake = FK.img(fr, 'fm_cake', ZPL[0], ZPL[1] + 12, 210); ZV.say(T.z1, 'oma');
    ZV.after(me, 2600, () => { cake.remove(); share(me, fr, plates, glasses); });
  }
  function share(me, fr, plates, glasses) {
    const N = dayN() % 4 === 1 ? 9 : 6, plat = FK.img(fr, 'op_z_teller', ZPL[0], ZPL[1], ZPL[2]), sl = []; let fails = 0, lock = false, nums = [];   /* 6 oder 9 Stücke: beides geht auf drei Teller auf */
    const lay = () => {
      let i = 0; sl.forEach((e) => { if (e.at < 0) { const c = i % 3, r = Math.floor(i / 3), rows = Math.ceil(sl.filter((x) => x.at < 0).length / 3); FK.move(e, ZPL[0] + (c - 1) * 46, ZPL[1] - 46 + (r - (rows - 1) / 2) * 24 + 26); e.style.zIndex = 12 + r; i++; } });
      plates.forEach((p, k) => { sl.filter((e) => e.at === k).forEach((e, j) => { const s = SPOT[Math.min(j, 5)], cy = ZP[k][1] - p.h / 2; FK.move(e, ZP[k][0] + s[0], cy + s[1] + 22); e.style.zIndex = 12 + (s[1] > 0 ? 2 : 1); }); });
      ZV.setOk(!lock && sl.every((e) => e.at >= 0) ? check : null);
    };
    for (let i = 0; i < N; i++) {
      const e = FK.img(fr, 'op_z_stueck', ZPL[0], ZPL[1] - 30, 58, 'zv-sl'); e.at = -1; sl.push(e); let x0 = 0, y0 = 0;
      drag(e, ZV, {
        can: () => ZV.live(me) && !lock, start: () => { x0 = e.cx; y0 = e.by; },
        move: (dx, dy) => { e.cx = x0 + dx; e.by = y0 + dy; e.style.left = e.cx - e.w / 2 + 'px'; e.style.top = e.by - e.h + 'px'; },
        end: (moved) => {
          if (moved) { const cx = e.cx, cy = e.by - e.h / 2, k = ZP.findIndex((p, j) => Math.abs(cx - p[0]) < 96 && Math.abs(cy - (p[1] - plates[j].h / 2)) < 74);
            if (k >= 0 && sl.filter((x) => x.at === k).length < 5) { e.at = k; bell(600 + k * 60, 0.02, 0.16); } else if (Math.abs(cx - ZPL[0]) < 110 && Math.abs(cy - (ZPL[1] - 55)) < 80) e.at = -1; }
          nums.forEach((b) => b.remove()); nums = []; lay();
        },
      });
    }
    function check() {
      if (lock || !ZV.live(me)) return; const c = plates.map((_, k) => sl.filter((e) => e.at === k).length);
      if (c[0] === c[1] && c[1] === c[2]) { lock = true; ZV.setOk(null); good(); ZV.say(T.z2ok, 'oma'); ZV.after(me, 2600, () => pour(me, fr, glasses, sl)); return; }
      bad(); fails++; ZV.say(T.z2no, 'oma'); plates.forEach((p) => FK.shake(p));
      if (fails >= 2) { nums.forEach((b) => b.remove()); nums = c.map((n, k) => { const b = $('div', 'zv-n', fr); b.textContent = n; b.style.left = ZP[k][0] + 'px'; b.style.top = ZP[k][1] - plates[k].h - 14 + 'px'; return b; }); }   /* Hilfe: die Zahl über jedem Teller. Vergleichen muss sie selbst. */
    }
    lay(); ZV.say(T.z2, 'oma');
  }
  function pour(me, fr, glasses, sl) {
    const jug = FK.img(fr, 'op_z_krug', ZJ[0], ZJ[1], 88, 'zv-jug'), stream = $('i', 'zv-stream', fr); let cur = null, last = 0, x0 = 0, y0 = 0, fin = false, spill = false;
    const paint = (g) => { g.fill.style.height = Math.min(1, g.lvl) * 90 + '%'; };
    const aim = () => { const sx = jug.cx - 60, sy = jug.by - 40; return glasses.find((g) => !g.done && Math.abs(sx - g.gx) < 34 && sy < g.top + 16 && sy > g.top - 190) || null; };
    const flow = () => { if (!cur) { stream.classList.remove('on'); return; } const sx = jug.cx - 60, sy = jug.by - 40; stream.style.left = cur.gx - 3 + 'px'; stream.style.top = sy + 'px'; stream.style.height = Math.max(8, cur.top + cur.offsetHeight * 0.9 - sy) + 'px'; stream.classList.add('on'); };
    function set(g) {
      if (g === cur) { flow(); return; } const old = cur; cur = g; jug.classList.toggle('zpour', !!g); flow();
      if (old && !old.done) { if (old.lvl >= 0.62) done(old); else if (old.lvl > 0.04) ZV.say(T.z3a, 'oma'); }
      if (g) { last = 0; requestAnimationFrame(tickP); }
    }
    function tickP(now) {
      if (!cur || !ZV.live(me)) return; if (!last) last = now; const dt = Math.min(0.05, (now - last) / 1000); last = now; const g = cur; g.lvl += dt * 0.3; paint(g);
      if (Math.floor(now / 160) % 2 === 0 && !g.snd) { g.snd = 1; tone(520 + g.lvl * 380, 0.05, 'sine', 0.018); } else if (Math.floor(now / 160) % 2) g.snd = 0;
      if (g.lvl >= 1.04) { const p = $('i', 'zv-puddle', fr); p.style.left = g.gx + 'px'; p.style.top = g.top + g.offsetHeight - 9 + 'px'; spill = true; bad(); ZV.say(T.z3b, 'oma'); cur = null; jug.classList.remove('zpour'); flow(); done(g); return; }
      requestAnimationFrame(tickP);
    }
    function done(g) {
      g.done = true; g.classList.add('ok'); bell(784, 0.03, 0.3);
      if (glasses.every((x) => x.done) && !fin) { fin = true; ZV.after(me, spill ? 3000 : 900, () => { FK.move(jug, ZJ[0], ZJ[1]); eat(me, glasses, sl); }); }
    }
    drag(jug, ZV, {
      can: () => ZV.live(me) && !fin, start: () => { x0 = jug.cx; y0 = jug.by; },
      move: (dx, dy) => { jug.cx = x0 + dx; jug.by = y0 + dy; jug.style.left = jug.cx - jug.w / 2 + 'px'; jug.style.top = jug.by - jug.h + 'px'; set(aim()); },
      end: () => { set(null); FK.move(jug, ZJ[0], ZJ[1]); },
    });
    ZV.say(T.z3, 'oma');
  }
  function eat(me, glasses, sl) {
    ZV.say(T.z4, 'oma'); const order = []; for (let r = 0; r < 5; r++) [0, 1, 2].forEach((k) => { const e = sl.filter((x) => x.at === k)[r]; if (e) order.push(e); });
    order.forEach((e, i) => ZV.later(me, 1500 + i * 520, () => { e.classList.add('gone'); tone(300 + (i % 3) * 40, 0.07, 'triangle', 0.04); }));
    ZV.later(me, 1500, () => glasses.forEach((g) => { g.fill.style.transition = 'height ' + (order.length * 0.52 + 0.6) + 's linear'; g.fill.style.height = '0%'; }));
    ZV.later(me, 1500 + order.length * 520 + 1100, () => { dn().zv = 1; tnSave(); FK.sync(); good(); ZV.say(T.z5, 'opa'); ZV.later(me, 5600, closeX); });
  }
  // Das Zvieri gehört zu Omas Küche: zuerst wird der Kuchen gebacken, danach lädt dieselbe Türe zum Zvieri ein
  const ck = FK.ST.cake;
  if (ck) {
    const cV = ck.V, cStart = ck.start;
    Object.defineProperty(ck, 'ic', { get: () => (dn().cake && !dn().zv ? '🧃' : '🍰'), set: () => {}, configurable: true });
    ck.done = () => !!dn().cake && !!dn().zv;
    const a0 = ACT.fs_cake; ACT.fs_cake = function () { const z = !!dn().cake; ck.V = z ? ZV : cV; ck.start = z ? zStart : cStart; return a0.apply(this, arguments); };
    const nj0 = FK.nextJob; FK.nextJob = function () { const j = nj0 ? nj0() : null; if (!j && dn().cake && !dn().zv) return ['cake', T.z_n]; return j; };
  }

  // ===================== 5. Erinnerungsbuch =====================
  Object.assign(T, { b0: 'Das ist dein Erinnerungsbuch. Hier kommen deine Fotos hinein.', b_new: 'Ein neues Foto! Zieh es auf einen freien Platz.', b_swing: 'Opa und ich haben eine Schaukel gebaut.', b_planet: 'Wir waren mit der Klasse im Planetarium.' });
  const PHK = { swing: 'schaukel', planet: 'planetarium' }, BP = [[346, 172, -3], [128, 350, -4], [330, 528, 2], [677, 176, 3], [893, 354, 3], [688, 531, -2]];   /* die sechs Plätze im Buch: Mitte x, Mitte y, Drehung */
  const MEM = () => (Array.isArray(TN.mem) ? TN.mem : (TN.mem = [])).filter((m) => PHK[m.k]);
  const BV = HV('buch', 'op_c_buch'); let bme = 0;
  function bookStart() {
    bme = BV.reset(); const me = bme, mem = MEM(), used = {}; let big = null;
    const setAt = (e, i) => { e.style.left = BP[i][0] + 'px'; e.style.top = BP[i][1] + 'px'; e.style.rotate = BP[i][2] + 'deg'; };
    const photo = (m) => { const e = $('div', 'bk-ph', BV.st), im = $('img', '', e); im.src = 'img/op_foto_' + PHK[m.k] + (m.w ? '_w' : '') + '.jpg'; im.draggable = false; return e; };
    const look = (e, m) => e.addEventListener('pointerdown', (ev) => { ev.stopPropagation(); if (!BV.live(me) || typeof m.p !== 'number') return; if (big && big !== e) big.classList.remove('big'); big = e.classList.toggle('big') ? e : null; bell(700, 0.02, 0.15); if (big) BV.say(T['b_' + m.k]); });
    mem.forEach((m) => { if (typeof m.p === 'number' && BP[m.p]) { used[m.p] = 1; const e = photo(m); setAt(e, m.p); look(e, m); } });
    const nw = mem.filter((m) => typeof m.p !== 'number');
    if (!mem.length) { BV.say(T.b0); return; } if (!nw.length) return;
    const spots = BP.map((p, i) => { const s = $('div', 'bk-spot', BV.st); s.style.left = p[0] + 'px'; s.style.top = p[1] + 'px'; s.style.rotate = p[2] + 'deg'; return s; });
    nw.forEach((m, j) => {
      const e = photo(m), hx = 512 + j * 26, hy = 628; e.classList.add('loose'); e.style.left = hx + 'px'; e.style.top = hy + 'px'; let x0 = 0, y0 = 0, x = hx, y = hy;
      const near = () => { let b = -1, bd = 120; BP.forEach((p, i) => { const d = Math.hypot(x - p[0], y - p[1]); if (!used[i] && d < bd) { bd = d; b = i; } }); return b; };
      drag(e, BV, {
        can: () => BV.live(me) && typeof m.p !== 'number', start: () => { x0 = x; y0 = y; e.classList.remove('loose'); },
        move: (dx, dy) => { x = x0 + dx; y = y0 + dy; e.style.left = x + 'px'; e.style.top = y + 'px'; const b = near(); spots.forEach((s, i) => s.classList.toggle('want', i === b)); },
        end: (moved) => {
          const b = moved ? near() : -1; spots.forEach((s) => s.classList.remove('want'));
          if (b < 0) { x = hx; y = hy; e.style.left = x + 'px'; e.style.top = y + 'px'; e.classList.add('loose'); return; }
          m.p = b; used[b] = 1; tnSave(); setAt(e, b); good(); BV.say(T['b_' + m.k]); look(e, m);
        },
      });
    });
    BV.say(T.b_new);
  }
  const bk = sp(0, 'op_buch', 884, 556, 76, { act: 'mbook', z: 621 });
  ACT.mbook = (x) => walkTo(x - 30, 672, () => { if (G.busy || open() || G.f !== 0) return; G.face = 1; BV.open(x, bookStart); });

  // ----- was gerade gilt: Rucksack bei der Türe und auf dem Hof, neues Foto, Zvieri-Abzeichen
  let zvGlow = false;
  function tick() {
    const pd = packDay(); rk.style.display = pd ? '' : 'none'; rk.classList.toggle('glow', pd && TN.farmCall === dayN());
    yb.style.display = TN.pack === dayN() ? '' : 'none';
    bk.classList.toggle('op-new', MEM().some((m) => typeof m.p !== 'number'));
    if (ck && G.f === F) {
      const z = !!dn().cake && !dn().zv; if (z && !zvGlow && ck.badge) ck.badge.classList.add('glow'); zvGlow = z;
      if (z && !dn().zvn && !open() && FA.free()) { dn().zvn = 1; tnSave(); FA.omaSay(T.z_n, 5200); }
    }
  }
  tick();
  window.__x49 = { WD, WN, free, opaDay, plan, packList, packDay, IT, PV, KV, BV, ZV, packStart, kalStart, bookStart, zStart, CAL, MEM, rk, bk, yb };
})();
