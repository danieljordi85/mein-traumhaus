'use strict';
// ---------- Opa-Tag, Teil 1: das Projekt mit Opa. Zusammen bauen sie eine Schaukel am grossen Baum hinter der Scheune ----------
// Ein Projekt in zehn Schritten, wie im echten Leben: Ast aussuchen, Brett holen, messen, sägen, schleifen, Löcher bohren,
// Seil holen, Seil über den Ast werfen, Knoten festziehen, Opa probiert zuerst. Danach hängt die Schaukel für immer am Baum.
// Regeln wie im ganzen Spiel: was man bewegt, zieht man mit dem Finger; Rechnen auf dem Zahlenfeld; Auswählen und mit dem Haken
// bestätigen; Hilfen verraten keine Lösung. Kein Stern (ein Projekt ist keine Alltagsarbeit): das Ergebnis ist die Schaukel.
// Logik der Orte: der Baum ist der grosse Baum, dessen Krone im Hof über dem Scheunendach zu sehen ist. Der Schopf ist die
// Scheune von innen (Tor steht im Hof offen). Zustand: FM().p.sw.s = Schritt 0 bis 10 (bleibt über die Spieltage erhalten).
if (window.__fk && window.__farm && window.__x32 && MAN.op_c_baum && MAN.op_c_schopf && MAN.op_c_bank && MAN.op_sitz) (function () {
  const FK = window.__fk, FA = window.__farm, F = FA.F, FL = floors[F], S = window.ST, bell = S.bell, T = FK.T;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const FM = () => FA.fm(), per = () => { const m = FM(); if (!m.p) m.p = {}; return m.p; };
  const SW = () => { const p = per(); if (!p.sw) p.sw = { s: 0 }; return p.sw; };
  const good = () => { bell(523, 0.03, 0.3); bell(659, 0.03, 0.4, 0.16); }, bad = () => { tone(196, 0.16, 'triangle', 0.05); };
  const OPA = () => (WINTER && MAN.fm_opa_w ? 'fm_opa_w' : 'fm_opa_a'), OPAS = () => (WINTER && MAN.op_opa_sitz_w ? 'op_opa_sitz_w' : 'op_opa_sitz');
  Object.assign(T, {
    w_n: 'Heute bauen wir eine Schaukel! Komm mit zum grossen Baum hinter der Scheune.', w_n2: 'Komm, wir bauen an der Schaukel weiter.',
    w_wait: 'Zuerst die Arbeit: Oma wartet auf die Eier. Danach bauen wir zusammen.',
    w0: 'An welchen Ast hängen wir die Schaukel? Tippe den Ast an.', w0a: 'Der Ast ist zu dünn. Er würde brechen.', w0b: 'Der Ast ist morsch. Er ist grau und schon gebrochen.', w0ok: 'Ja! Der Ast ist dick und gesund. Er trägt dich.',
    w1: 'Jetzt brauchen wir ein Brett für den Sitz. Welches nehmen wir?', w1a: 'Das Brett ist zu kurz. Darauf hast du keinen Platz.', w1b: 'Die Latte ist zu dünn. Sie würde brechen.', w1ok: 'Genau. Das Brett ist dick und lang genug.',
    w2: 'Der Sitz wird 60 Zentimeter lang. Zieh den Stift zur 60.', w2a: 'Das ist zu kurz. Schau auf die Zahlen am Meter.', w2b: 'Das ist zu lang. Schau auf die Zahlen am Meter.',
    w2q: 'Das Brett ist 90 Zentimeter lang. Wie viele Zentimeter sägen wir ab?', w2h: 'Zähl die Zehner hinter dem Strich.',
    w3: 'Säge das Brett durch: zieh die Säge hin und her.', w3ok: 'Durch! Das kurze Stück brauchen wir nicht.',
    w4: 'Die Kanten sind rau. Reibe mit dem Schleifklotz darüber, bis sie glatt sind.', w4ok: 'Schön glatt. So gibt es keine Splitter.',
    w5: 'Links habe ich die Löcher gebohrt: 5 Zentimeter vom Rand. Wo kommen die Löcher rechts hin? Zieh den Stift dorthin.', w5a: 'Rechts muss es gleich weit vom Rand sein wie links.',
    w5b: 'Bohre jetzt die Löcher: dreh die Kurbel im Kreis.', w5ok: 'Der Sitz ist fertig!',
    w6: 'Woran hängen wir den Sitz? Such es aus.', w6a: 'Die Schnur ist viel zu dünn. Sie würde reissen.', w6ok: 'Ja, das dicke Seil hält.',
    w7: 'Wirf das Seil über den Ast: zieh es hoch über die gelbe Marke und lass los.', w7a: 'Noch höher! Das Seil muss über den Ast.', w7c: 'Wirf es dort über den Ast, wo die gelbe Marke ist.', w7b: 'Und jetzt das zweite Seil.',
    w8: 'Ich mache die Knoten. Zieh sie fest: zieh jeden Knoten nach unten.', w8ok: 'Die Knoten sitzen fest.',
    w9: 'Zuerst probiere ich, ob die Schaukel hält.', w9ok: 'Sie hält! Jetzt bist du dran.',
    w10: 'Gib Schwung: tippe auf die Schaukel.', w11: 'Die Schaukel bleibt jetzt für immer an unserem Baum.', w12: 'Bitte lächeln! Ein Foto für dein Erinnerungsbuch.',
  });

  const V = FK.view('swing', FK.WB('op_c_baum')); let me = 0, opa = null, qT = 0;
  const fade = $('div', 'op-fade', V.v);
  const step = (n) => { SW().s = n; tnSave(); FK.sync(); };
  // Opa fragt etwas; nach einem Hinweis kommt die Frage nach ein paar Sekunden wieder
  const ask = (t) => { clearTimeout(qT); V.say(t, 'opa'); }, hint = (t, q) => { clearTimeout(qT); V.say(t, 'opa'); const m = me; qT = setTimeout(() => { if (V.live(m)) V.say(q, 'opa'); }, 4600); };
  const clear = () => { clearTimeout(qT); stopRide(); V.setOk(null); V.padOff(); V.st.innerHTML = ''; V.say(''); };
  function scene(fn) {          /* weich umblenden: Bühne leeren, neues Bild aufbauen */
    const m = me; V.setOk(null); fade.classList.add('on');
    setTimeout(() => { fade.classList.remove('on'); if (!V.live(m)) return; clear(); fn(); }, 430);
  }
  // Ziehen mit dem Finger: move bekommt den Weg seit dem Aufsetzen und den Punkt in der Bühne
  function drag(el, o) {
    let d = null; el.classList.add('tap', 'opd');
    const pt = (e) => ({ x: (e.clientX - d.r.left) / d.sc, y: (e.clientY - d.r.top) / d.sc });
    el.addEventListener('pointerdown', (e) => {
      e.stopPropagation(); if (d || !V.live(me) || (o.can && !o.can())) return; const r = V.st.getBoundingClientRect(), sc = r.width / (V.st.offsetWidth || 1) || 1;
      d = { id: e.pointerId, x: e.clientX, y: e.clientY, r, sc }; try { el.setPointerCapture(e.pointerId); } catch (_) {} el.classList.add('on'); if (o.start) o.start(pt(e));
    });
    el.addEventListener('pointermove', (e) => { if (!d || e.pointerId !== d.id) return; if (!V.live(me)) return; o.move((e.clientX - d.x) / d.sc, (e.clientY - d.y) / d.sc, pt(e)); });
    const up = (e) => { if (!d || e.pointerId !== d.id) return; const p = pt(e); d = null; try { el.releasePointerCapture(e.pointerId); } catch (_) {} el.classList.remove('on'); if (o.end && V.live(me)) o.end(p, e.type === 'pointercancel'); };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  }
  const shake = (e) => { e.classList.remove('no'); void e.offsetWidth; e.classList.add('no'); };
  const dust = (x, y) => { for (let k = 0; k < 3; k++) { const d = $('i', 'op-dust', V.st); d.style.cssText = `left:${x + Math.random() * 30 - 15}px;top:${y}px;animation-delay:${k * 0.05}s`; setTimeout(() => d.remove(), 900); } };

  // ===================== Bild 1: der Baum hinter der Scheune =====================
  const PX = 440, PY = 272, RX = [380, 500], SEATY = 568;          /* Drehpunkt am dicken Ast, die zwei Seile, Höhe des Sitzes */
  function tree() { V.setBg(FK.WB('op_c_baum')); opa = FK.img(V.st, OPA(), 148, 746, 156); opa.style.zIndex = 5; }
  // Schritt 0: welcher Ast trägt die Schaukel?
  function treeBranch() {
    tree(); const Z = [[236, 236, 400, 86], [384, 146, 240, 82], [792, 204, 226, 126]].map((z) => { const e = $('div', 'fv-zone op-br', V.st); e.style.cssText = `left:${z[0]}px;top:${z[1]}px;width:${z[2]}px;height:${z[3]}px`; return e; });
    ask(T.w0);
    FK.choose(V, me, Z, (i) => i === 0, () => { ask(T.w0ok); Z[0].classList.add('ok'); step(1); V.after(me, 3200, () => scene(schopfBoard)); }, (i) => hint(i === 1 ? T.w0a : T.w0b, T.w0));
  }

  // ===================== Bild 2: der Schopf (die Scheune von innen) =====================
  function schopf(o) {
    V.setBg('op_c_schopf'); const e = {};
    FK.img(V.st, 'op_saege', 96, 188, 178); FK.img(V.st, 'op_bohrer', 234, 324, 50);
    FK.img(V.st, 'op_meter', 250, 566, 118); FK.img(V.st, 'op_schleif', 392, 572, 96); FK.img(V.st, 'op_stift', 520, 560, 108);
    e.kurz = FK.img(V.st, 'op_b_kurz', 712, 484, 52); if (o.lang) e.lang = FK.img(V.st, 'op_b_lang', 792, 484, 52); e.latte = FK.img(V.st, 'op_b_latte', 872, 484, 9);
    e.seil = FK.img(V.st, 'op_seil', 733, 292, 110); e.schnur = FK.img(V.st, 'op_schnur', 984, 298, 58);
    if (o.sitz) FK.img(V.st, 'op_sitz', 690, 648, 250);
    return e;
  }
  // Schritt 1: welches Brett?
  function schopfBoard() {
    const e = schopf({ lang: true }), C = [e.kurz, e.lang, e.latte]; e.latte.classList.add('thin'); ask(T.w1);
    FK.choose(V, me, C, (i) => i === 1, () => { ask(T.w1ok); step(2); FK.move(e.lang, 560, 640); V.after(me, 2800, () => scene(() => bench(2))); }, (i) => hint(i === 0 ? T.w1a : T.w1b, T.w1));
  }
  // Schritt 6: Seil oder Schnur?
  function schopfRope() {
    const e = schopf({ sitz: true }), C = [e.seil, e.schnur]; ask(T.w6);
    FK.choose(V, me, C, (i) => i === 0, () => { ask(T.w6ok); step(7); V.after(me, 2600, () => scene(treeThrow)); }, () => hint(T.w6a, T.w6));
  }

  // ===================== Bild 3: die Werkbank von oben =====================
  const BX = 62, BY = 318, BW = 900, BH = 127, CM = 10, AX = 212;   /* Brett: 90 cm lang, 10 Bildpunkte pro Zentimeter; AX = Platz des fertigen Sitz-Bretts (60 cm) */
  let bd = null, pb = null, rl = null;
  function board(x, cut) {
    bd = $('div', 'op-board', V.st); bd.style.cssText = `left:${x}px;top:${BY}px;width:${BW}px;height:${BH}px`; $('i', 'a', bd); pb = cut ? null : $('i', 'b', bd); return bd;
  }
  function ruler(x, cm) {
    if (rl) rl.remove(); rl = $('div', 'op-ruler', V.st); rl.style.cssText = `left:${x - 14}px;top:${BY - 64}px;width:${cm * CM + 28}px`;
    for (let c = 0; c <= cm; c += 5) { const b = $('b', c % 10 ? '' : 'big', rl); b.style.left = 14 + c * CM + 'px'; if (c % 10 === 0) { const n = $('span', '', rl); n.style.left = 14 + c * CM + 'px'; n.textContent = c; } }
    return rl;
  }
  function marker(x0, c0, cMin, cMax, onMove) {       /* der Stift: er läuft dem Meter entlang und rastet alle 5 Zentimeter ein */
    const m = $('div', 'op-mark', V.st), im = $('img', '', m); im.src = 'img/op_stift.webp'; im.draggable = false; let c = c0, c1 = c0;
    const put = () => { m.style.left = x0 + c * CM + 'px'; }; m.style.top = BY - 152 + 'px'; put();
    drag(m, { start: () => { c1 = c; }, move: (dx) => { const n = clamp(Math.round((c1 * CM + dx) / (5 * CM)) * 5, cMin, cMax); if (n !== c) { c = n; put(); tone(880, 0.02, 'sine', 0.03); if (onMove) onMove(c); } } });
    return { el: m, cm: () => c };
  }
  const line = (x) => { const l = $('i', 'op-line', V.st); l.style.cssText = `left:${x - 2}px;top:${BY}px;height:${BH}px`; return l; };
  const hole = (x, y) => { const h = $('i', 'op-hole', V.st); h.style.cssText = `left:${x}px;top:${y}px`; return h; };
  function bench(s) {
    V.setBg('op_c_bank');
    if (s === 2) { board(BX); ruler(BX, 90); return measure(); }
    if (s === 3) { board(BX); ruler(BX, 90); line(BX + 600); return saw(); }
    board(AX, true); if (s === 4) return sand(); return holes();
  }
  // Schritt 2: 60 Zentimeter anzeichnen, dann rechnen, wie viel weg muss
  function measure() {
    ask(T.w2); const mk = marker(BX, 10, 5, 85, () => V.setOk(check));
    function check() {
      const c = mk.cm(); if (c !== 60) { bad(); shake(mk.el); hint(c < 60 ? T.w2a : T.w2b, T.w2); return; }
      good(); V.setOk(null); mk.el.remove(); line(BX + 600); if (pb) pb.classList.add('hl'); ask(T.w2q);
      V.pad(30, () => { if (!V.live(me)) return; good(); V.padOff(); clearTimeout(qT); rl.querySelectorAll('.seg').forEach((x) => x.remove()); if (pb) pb.classList.remove('hl'); step(3); saw(); },
        () => { if (!V.live(me)) return; hint(T.w2h, T.w2q); rl.querySelectorAll('.seg').forEach((x) => x.remove()); [60, 70, 80].forEach((c0, k) => { const g = $('i', 'seg', rl); g.style.cssText = `left:${14 + c0 * CM}px;width:${10 * CM}px;animation-delay:${k * 0.55}s`; }); });
    }
  }
  // Schritt 3: sägen (die Säge hin und her ziehen)
  function saw() {
    ask(T.w3); const x = BX + 600, sw = $('div', 'op-saw', V.st), im = $('img', '', sw); im.src = 'img/op_saege.webp'; im.draggable = false; let y = 0, y1 = 0, trav = 0, tick = 0, fin = false; const NEED = 1400;
    const cut = $('i', 'op-cut', V.st); cut.style.cssText = `left:${x - 3}px;top:${BY}px;height:0`;
    const put = () => { sw.style.left = x + 'px'; sw.style.top = BY + BH / 2 + y + 'px'; }; put();
    drag(im, { can: () => !fin, start: () => { y1 = y; }, move: (dx, dy) => {
      if (fin) return; const n = clamp(y1 + dy, -74, 74), d = Math.abs(n - y); if (!d) return; y = n; put(); trav += d; tick += d;
      if (tick > 34) { tick = 0; tone(140 + Math.random() * 70, 0.06, 'sawtooth', 0.022); dust(x, BY + BH * Math.min(1, trav / NEED)); }
      cut.style.height = Math.min(1, trav / NEED) * BH + 'px';
      if (trav >= NEED) { fin = true; good(); sw.classList.add('off'); if (pb) pb.classList.add('off'); ask(T.w3ok); step(4); V.after(me, 2600, () => { if (rl) { rl.remove(); rl = null; } V.st.querySelectorAll('.op-cut,.op-line,.op-saw').forEach((e) => e.remove()); if (pb) { pb.remove(); pb = null; } bd.style.left = AX + 'px'; V.later(me, 900, sand); }); }
    } });
  }
  // Schritt 4: schleifen (mit dem Klotz über jede raue Kante reiben)
  function sand() {
    ask(T.w4); const E = [];
    const edge = (x, y, w, h, v) => { const e = $('i', 'op-rough' + (v ? ' v' : ''), V.st); e.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px`; e.q = [x, y, w, h]; e.r = 1; E.push(e); };
    for (let k = 0; k < 3; k++) { edge(AX + k * 200, BY - 10, 200, 20); edge(AX + k * 200, BY + BH - 10, 200, 20); } edge(AX - 10, BY, 20, BH, 1); edge(AX + 590, BY, 20, BH, 1);
    const bl = FK.img(V.st, 'op_schleif', 836, 660, 124); bl.style.zIndex = 40; let x1 = 0, y1 = 0, tick = 0, fin = false;
    drag(bl, { can: () => !fin, start: () => { x1 = bl.cx; y1 = bl.by; }, move: (dx, dy) => {
      if (fin) return; const nx = clamp(x1 + dx, 50, 974), ny = clamp(y1 + dy, 200, 750), d = Math.hypot(nx - bl.cx, ny - bl.by); if (!d) return; FK.move(bl, nx, ny); const cx = nx, cy = ny - bl.h / 2; tick += d;
      E.forEach((e) => { const q = e.q; if (e.r > 0 && cx > q[0] - 44 && cx < q[0] + q[2] + 44 && cy > q[1] - 44 && cy < q[1] + q[3] + 44) { e.r = Math.max(0, e.r - d / 230); e.style.opacity = e.r; if (!e.r) bell(700, 0.02, 0.12); if (tick > 30) dust(cx, cy + 10); } });
      if (tick > 30) { tick = 0; tone(420 + Math.random() * 120, 0.05, 'sawtooth', 0.012); }
      if (E.every((e) => !e.r)) { fin = true; good(); ask(T.w4ok); step(5); bl.style.opacity = 0; V.after(me, 2600, () => { bl.remove(); E.forEach((e) => e.remove()); holes(); }); }
    } });
  }
  // Schritt 5: die Löcher rechts gleich weit vom Rand wie links, dann bohren
  function holes() {
    ruler(AX, 60); const HY = [BY + BH * 0.3, BY + BH * 0.7]; hole(AX + 50, HY[0]); hole(AX + 50, HY[1]); ask(T.w5);
    const mk = marker(AX, 30, 10, 60, () => V.setOk(check));
    function check() {
      if (mk.cm() !== 55) { bad(); shake(mk.el); hint(T.w5a, T.w5); return; }
      good(); V.setOk(null); mk.el.remove(); HY.forEach((y) => { const c = $('i', 'op-x', V.st); c.style.cssText = `left:${AX + 550}px;top:${y}px`; }); ask(T.w5b); drill(0);
    }
    function drill(k) {
      const cx = AX + 550, cy = HY[k], dr = FK.img(V.st, 'op_bohrer', cx, cy + 3, 80); dr.style.zIndex = 41; dr.style.transformOrigin = '50% 60%';
      const ring = $('div', 'op-crank', V.st), ccx = cx, ccy = cy - 112; ring.style.cssText = `left:${ccx}px;top:${ccy}px`; ring.innerHTML = '<b>↻</b>';
      let a0 = 0, tot = 0, ang = 0, tick = 0, fin = false; const NEED = Math.PI * 5;
      drag(ring, { can: () => !fin, start: (p) => { a0 = Math.atan2(p.y - ccy, p.x - ccx); }, move: (dx, dy, p) => {
        if (fin || Math.hypot(p.x - ccx, p.y - ccy) < 22) return; const a = Math.atan2(p.y - ccy, p.x - ccx); let d = a - a0; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; a0 = a;
        tot += Math.abs(d); ang += d; tick += Math.abs(d); const c = Math.cos(ang); dr.style.transform = `scaleX(${(c < 0 ? -1 : 1) * (0.35 + 0.65 * Math.abs(c))})`; ring.firstChild.style.transform = `rotate(${ang}rad)`;
        if (tick > 0.9) { tick = 0; tone(250 + Math.random() * 40, 0.04, 'square', 0.014); dust(cx, cy); }
        if (tot >= NEED) { fin = true; bell(660, 0.03, 0.25); hole(cx, cy); V.st.querySelectorAll('.op-x').forEach((x) => { if (Math.abs(parseFloat(x.style.top) - cy) < 2) x.remove(); }); ring.remove(); dr.remove(); if (k === 0) drill(1); else { good(); ask(T.w5ok); step(6); V.after(me, 2800, () => scene(schopfRope)); } }
      } });
    }
  }

  // ===================== wieder am Baum: Seil werfen, Knoten, Probe, schaukeln =====================
  const NS = 'http://www.w3.org/2000/svg';
  function hang(x) { const r = $('i', 'op-rope', V.st); r.style.cssText = `left:${x}px;top:${PY - 10}px;height:${SEATY - PY + 4}px`; const w = $('i', 'op-wrap', V.st); w.style.cssText = `left:${x}px;top:${PY - 24}px`; return r; }
  // Schritt 7: das Seil über den Ast werfen (zweimal)
  function treeThrow() {
    tree(); FK.img(V.st, 'op_sitz', 610, 746, 170); const G0 = [318, 736]; let k = 0, busy = false;
    const sv = document.createElementNS(NS, 'svg'); sv.setAttribute('class', 'op-svg'); sv.setAttribute('viewBox', '0 0 1024 768'); V.st.appendChild(sv);
    const p1 = document.createElementNS(NS, 'path'), p2 = document.createElementNS(NS, 'path'); p1.setAttribute('class', 'r1'); p2.setAttribute('class', 'r2'); sv.appendChild(p1); sv.appendChild(p2);
    const marks = RX.map((x) => { const m = $('i', 'op-tg', V.st); m.style.cssText = `left:${x}px;top:${PY + 2}px`; return m; });
    const end = $('div', 'op-end', V.st), ei = $('img', '', end); ei.src = 'img/op_knoten2.webp'; ei.draggable = false; let ex = 0, ey = 0, x1 = 0, y1 = 0;
    const path = (over) => { const d = over ? `M${G0[0]} ${G0[1]} Q${(G0[0] + over) / 2 - 40} ${PY + 120} ${over} ${PY - 16} Q${over + 4} ${PY - 30} ${ex} ${ey}` : `M${G0[0]} ${G0[1]} Q${(G0[0] + ex) / 2} ${Math.max(G0[1], ey) + 46} ${ex} ${ey}`; p1.setAttribute('d', d); p2.setAttribute('d', d); };
    const put = (x, y, over) => { ex = x; ey = y; end.style.left = x + 'px'; end.style.top = y + 'px'; path(over); };
    const home = () => put(G0[0] + 96, G0[1] - 44);
    const glide = (tx, ty, ms, over, then) => { const x0 = ex, y0 = ey, m = me; let t0 = 0; busy = true; (function f(now) { if (!V.live(m)) return; if (!t0) t0 = now; const q = Math.min(1, (now - t0) / ms), e = q * q * (3 - 2 * q); put(x0 + (tx - x0) * e, y0 + (ty - y0) * e, over); if (q < 1) requestAnimationFrame(f); else { busy = false; if (then) then(); } })(0); };
    home(); ask(T.w7); marks[0].classList.add('on');
    drag(end, { can: () => !busy, start: () => { x1 = ex; y1 = ey; }, move: (dx, dy) => put(clamp(x1 + dx, 70, 960), clamp(y1 + dy, 110, 750)), end: () => {
      if (busy) return; const tx = RX[k];
      if (ey < PY - 26 && Math.abs(ex - tx) < 84) {
        tone(520, 0.2, 'sine', 0.04); glide(tx, SEATY - 30, 620, tx, () => { bell(600 + k * 80, 0.03, 0.2); hang(tx); marks[k].remove(); k++;
          if (k < 2) { home(); marks[1].classList.add('on'); ask(T.w7b); } else { end.remove(); sv.remove(); good(); step(8); V.later(me, 900, () => { clear(); treeKnots(); }); } });
        return;
      }
      bad(); hint(ey >= PY - 26 ? T.w7a : T.w7c, k ? T.w7b : T.w7); glide(G0[0] + 96, G0[1] - 44, 420);
    } });
  }
  // die Schaukel am Ast: zwei Seile, der Sitz, die Knoten. Alles hängt an einem Drehpunkt und schwingt zusammen.
  function swing(tight) {
    RX.forEach((x) => { const w = $('i', 'op-wrap', V.st); w.style.cssText = `left:${x}px;top:${PY - 24}px`; });
    const g = $('div', 'op-swing', V.st); g.style.transformOrigin = PX + 'px ' + PY + 'px';
    g.rp = RX.map((x) => { const r = $('i', 'op-rope', g); r.style.cssText = `left:${x}px;top:${PY - 10}px;height:${SEATY - PY + (tight ? 34 : 62)}px`; return r; });
    FK.img(g, 'op_sitz', PX, SEATY + 30, 142).classList.add('op-seat');
    g.kn = RX.map((x) => { const k = $('img', 'op-kn' + (tight ? ' t' : ''), g); k.src = 'img/' + (tight ? 'op_knoten2' : 'op_knoten1') + '.webp'; k.draggable = false; k.style.left = x + 'px'; k.style.top = SEATY + (tight ? 42 : 50) + 'px'; return k; });
    return g;
  }
  // Schritt 8: Knoten festziehen (jeden Knoten nach unten ziehen)
  function treeKnots() {
    tree(); const g = swing(false); let n = 0; ask(T.w8);
    g.kn.forEach((k) => { let y = 0, fin = false; drag(k, { can: () => !fin, move: (dx, dy) => { if (fin) return; y = clamp(dy, 0, 54); k.style.translate = `0 ${y}px`; if (y >= 50) { fin = true; k.style.translate = ''; k.src = 'img/op_knoten2.webp'; k.classList.add('t'); k.classList.remove('tap'); k.style.top = SEATY + 42 + 'px'; g.rp[g.kn.indexOf(k)].style.height = SEATY - PY + 34 + 'px'; bell(540 + n * 90, 0.03, 0.2); tone(180, 0.08, 'triangle', 0.05); n++; if (n === 2) { good(); ask(T.w8ok); step(9); V.after(me, 2600, () => { clear(); treeTest(); }); } } }, end: () => { if (!fin) k.style.translate = ''; } }); });
  }
  // Schritt 9: Opa probiert zuerst
  function treeTest() {
    tree(); const g = swing(true), m = me; ask(T.w9); let sit = null;
    V.later(me, 1500, () => { if (MAN[OPAS()]) { opa.style.opacity = 0; sit = FK.img(g, OPAS(), PX, SEATY + 168, 196); sit.classList.add('op-rider'); } g.classList.add('test'); [0.4, 1.9, 3.4].forEach((d) => { tone(110, 0.25, 'triangle', 0.035, d); tone(98, 0.25, 'triangle', 0.035, d + 0.75); }); });
    V.later(me, 6400, () => { g.classList.remove('test'); if (sit) sit.remove(); opa.style.opacity = 1; good(); ask(T.w9ok); step(10); if (!Array.isArray(TN.mem)) TN.mem = []; if (!TN.mem.some((x) => x.k === 'swing')) TN.mem.push({ k: 'swing', d: (TN.day && TN.day.n) || 1, w: WINTER ? 1 : 0 }); tnSave(); V.after(m, 2800, () => { clear(); treeDone(true); }); });
  }
  // fertig: sie schaukelt (jeder Tipp gibt Schwung). Beim ersten Mal macht Opa ein Foto für das Erinnerungsbuch.
  let riding = false;
  function poseSwing(on) {           /* auf der Schaukel hält sie die Seile: eigenes Sitz-Bild für den Hof-Look und den Wintermantel */
    const nm = on ? (OUT === '9' ? 'w_swg_o9' : OUT === 'f' ? 'w_swg_of' : '') : ON('w_sit'), mm = MAN[nm]; if (!nm || !mm || typeof gi === 'undefined' || !gi.w_sit) return;
    const b = mm.box, h = (b[3] - b[1]) * K, w = h * mm.w / mm.h, im = gi.w_sit, hl = gh.w_sit;
    im.src = 'img/' + nm + '.webp'; [im, hl].forEach((e) => { e.style.width = w + 'px'; e.style.height = h + 'px'; e.style.left = -w / 2 + 'px'; });
    hl.dataset.h = 'img/h/' + nm + '.webp'; hl.removeAttribute('src');
    const c = typeof gc !== 'undefined' && gc.w_sit; if (c) { c.dataset.c = 'img/c/' + nm + '.webp'; c.removeAttribute('src'); delete c.dataset.bad; c.classList.remove('on'); c.style.width = w + 'px'; c.style.height = h + 'px'; c.style.left = -w / 2 + 'px'; }
    if (typeof hairApply === 'function') hairApply();
  }
  function stopRide() { if (!riding) return; riding = false; FL.appendChild(girl); G.sit = null; if (typeof G.sy === 'number') G.y = G.sy; poseSwing(false); }
  function treeDone(first) {
    tree(); const g = swing(true), m = me, FH = 296; let amp = 0, ph = 0, last = 0, n = 0, shot = !first;
    poseSwing(true); G.sy = G.y; g.appendChild(girl); riding = true;
    const hh = parseFloat(gi.w_sit.style.height) || 300; G.sit = { sx: PX, sy: SEATY + FH * 0.385, ss: FH / hh, sf: 1 };
    const z = $('div', 'fv-zone', V.st); z.style.cssText = `left:${PX - 130}px;top:360px;width:260px;height:390px`;
    z.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (!V.live(m)) return; amp = Math.min(21, amp + 5.5); n++; tone(392 + Math.min(n, 6) * 30, 0.14, 'sine', 0.035);
      if (first && n === 3 && !shot) { shot = true; ask(T.w12); V.later(m, 1700, () => { const f = $('i', 'op-flash', V.v); tone(1400, 0.03, 'square', 0.03); tone(900, 0.05, 'square', 0.03, 0.06); setTimeout(() => f.remove(), 700); V.later(m, 3200, () => ask(T.w11)); }); } });
    V.say(T.w10);
    (function tick(now) { if (!V.live(m) || !riding) return; if (!last) last = now; const dt = Math.min(0.05, (now - last) / 1000); last = now; ph += dt * 2.5; amp = Math.max(0, amp - dt * 1.3); g.style.transform = `rotate(${(amp * Math.sin(ph)).toFixed(2)}deg)`; requestAnimationFrame(tick); })(0);
  }

  function start() {
    me = V.reset(); fade.classList.remove('on'); const s = SW().s;
    if (s <= 0) return treeBranch(); if (s === 1) return schopfBoard(); if (s <= 5) return bench(s); if (s === 6) return schopfRope();
    if (s === 7) return treeThrow(); if (s === 8) return treeKnots(); if (s === 9) return treeTest(); return treeDone(false);
  }
  V.onLeave = () => { clearTimeout(qT); stopRide(); };
  FK.station({ k: 'swing', ic: '🪚', zone: [296, 0, 392, 112], wx: 452, bx: 470, by: 58, V, start, who: 'opa', done: () => SW().s >= 10, can: () => (SW().s >= 10 || FM().st === 2 ? '' : T.w_wait) });
  // Opa sagt nach den Eiern zuerst das Projekt an
  const nj0 = FK.nextJob; FK.nextJob = function () { const j = nj0 ? nj0() : null; if (j && (j[0] === 'goat' || j[0] === 'eggs')) return j; if (SW().s < 10) return ['swing', SW().s ? T.w_n2 : T.w_n]; return j; };
  FK.sync();
  window.__x48 = { V, SW, step, start, PX, PY, RX, SEATY, riding: () => riding };
})();
