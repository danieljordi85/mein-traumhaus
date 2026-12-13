'use strict';
// ---------- Bauernhof, ganzer Hof (Version 2): Baukasten für die Stationen + Kuhstall, Milchküche, Fütterrunde, Tierfamilien, Stallarbeit ----------
// Jede Station ist ein Ort im Hof (Tippfläche mit Abzeichen) und öffnet ein Nah-Bild. Regeln wie im ganzen Spiel:
// Sterne nur für Arbeiten und nur einmal pro Spieltag; Rechnen auf dem Zahlenfeld; Auswählen und mit dem Haken bestätigen;
// Hilfen verraten keine Lösung; Sätze von Opa und Oma stehen mit ihrem Bild im Sprechfeld (eigene Stimme über den Satz).
if (window.__farm && window.__farm.wide && MAN.fm_c_stall && MAN.fm_cowside) (function () {
  const FA = window.__farm, F = FA.F, FL = floors[F], S = window.ST, FW = window.__x32.FW, bell = S.bell, pop = FW.pop, hush = FW.hush;
  const here = () => G.f === F, R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const shuf = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const FM = () => FA.fm(), dn = () => { const m = FM(); if (!m.dn) m.dn = {}; return m.dn; }, per = () => { const m = FM(); if (!m.p) m.p = {}; return m.p; };
  const good = () => { bell(523, 0.03, 0.3); bell(659, 0.03, 0.4, 0.16); }, bad = () => { tone(196, 0.16, 'triangle', 0.05); };
  const K = { ST: {}, T: {} };

  // ----- Nah-Bild: Hintergrund, Bühne, Sprechfeld (mit Bild von Opa oder Oma), Zahlenfeld, Haken
  K.view = function (name, bg, counterH, fit) {
    const v = xView('fv_' + name, '<div class="fv-bg"></div><div class="fv-st"></div><div class="fv-say"><i></i><span></span></div><div class="fv-opts"></div><div class="fv-ok">✓</div>');
    v.classList.add('fv'); const q = (s) => v.querySelector(s);
    q('.fv-bg').style.backgroundImage = 'url(img/' + bg + '.jpg)';
    const V = { name, v, st: q('.fv-st'), opts: q('.fv-opts'), ok: q('.fv-ok'), run: 0, okFn: null, bg: q('.fv-bg') };
    if (counterH) { const c = $('div', 'fv-counter', v); c.style.height = counterH + 'px'; c.style.backgroundImage = 'url(img/' + bg + '.jpg)'; v.insertBefore(c, q('.fv-say')); V.front = $('div', 'fv-st', v); V.front.style.zIndex = 9; V.front.style.pointerEvents = 'none'; v.insertBefore(V.front, q('.fv-say')); }
    if (fit) V.bg.classList.add('fit');
    V.setBg = (n) => { V.bg.style.backgroundImage = 'url(img/' + n + '.jpg)'; };
    const xo = 'f_' + name; V.xo = xo;
    V.live = (me) => V.run === me && XO === xo;
    V.later = (me, ms, fn) => setTimeout(() => { if (V.live(me)) fn(); }, ms);
    V.after = (me, ms, fn) => setTimeout(() => { const go = () => { if (V.live(me)) fn(); }; if (typeof voAfter === 'function') voAfter(go, 0); else go(); }, ms);   /* wie later, wartet aber, bis die Stimme fertig gesprochen hat */
    V.say = (t, who) => { const b = q('.fv-say'), sp2 = b.querySelector('span'); try { if (t && /\?$/.test(t)) voSeen[t] = 0; } catch (_) {} /* eine Frage wird immer gesprochen, auch wenn sie nach kurzer Zeit wieder kommt */ b.className = 'fv-say' + (who ? ' who ' + who : ''); sp2.textContent = ''; sp2.textContent = t || ''; b.style.visibility = t ? 'visible' : 'hidden'; };
    V.reset = () => { V.st.innerHTML = ''; if (V.front) V.front.innerHTML = ''; v.querySelectorAll('.fv-star').forEach((e) => e.remove()); V.opts.innerHTML = ''; V.opts.style.display = 'none'; V.ok.classList.remove('on'); V.okFn = null; V.say(''); return ++V.run; };
    V.pad = (right, onOk, onNo) => { V.opts.style.display = 'flex'; return numPad(V.opts, right, onOk, onNo); };
    V.padOff = () => { V.opts.style.display = 'none'; V.opts.innerHTML = ''; };
    V.setOk = (fn) => { V.okFn = fn; V.ok.classList.toggle('on', !!fn); };
    V.ok.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (V.okFn && V.ok.classList.contains('on')) { pop(V.ok); V.okFn(); } });
    (function watch() { if (XO !== xo && V.run && !V.idle) { V.run++; V.idle = true; if (V.onLeave) V.onLeave(); } if (XO === xo) { V.idle = false; if (!here()) closeX(); } requestAnimationFrame(watch); })();
    return V;
  };
  // Bild in der Bühne: x = Mitte, y = Unterkante, w = Breite
  K.WB = (n) => (WINTER && MAN[n + '_w'] ? n + '_w' : n);   /* Nah-Bild: im Winter die Winter-Fassung, wenn es sie gibt */
  K.img = function (host, n, x, y, w, cls) {
    const m = MAN[n], e = $('img', 'fv-i ' + (cls || ''), host), h = w * m.h / m.w; e.src = 'img/' + n + '.webp'; e.draggable = false;
    e.style.cssText = `left:${x - w / 2}px;top:${y - h}px;width:${w}px`; e.cx = x; e.by = y; e.w = w; e.h = h; return e;
  };
  K.move = (e, x, y) => { e.cx = x; e.by = y; e.style.left = x - e.w / 2 + 'px'; e.style.top = y - e.h + 'px'; };
  K.tap = (e, fn) => { e.classList.add('tap'); e.addEventListener('pointerdown', (ev) => { ev.stopPropagation(); fn(e); }); return e; };
  K.shake = (e) => { e.classList.remove('no'); void e.offsetWidth; e.classList.add('no'); bad(); };
  K.hop = (els) => els.forEach((e, k) => { e.classList.remove('cnt'); void e.offsetWidth; e.style.animationDelay = k * 0.34 + 's'; e.classList.add('cnt'); });
  // Sterne für eine Arbeit: einmal pro Spieltag
  K.pay = function (key, n, V) {
    if (typeof window.jobPay !== 'function' || !window.jobPay(key)) return false;
    if (typeof lgStar === 'function') lgStar(n); if (typeof showStars === 'function') showStars();
    if (V) { const s = $('div', 'fv-star', V.v); s.textContent = '+' + n + ' ⭐'; setTimeout(() => s.remove(), 2200); }
    return true;
  };
  // Auswählen und bestätigen: eine Karte antippen (sie leuchtet), dann der Haken
  K.choose = function (V, me, cards, isRight, onOk, onNo) {
    let sel = -1, lock = false;
    cards.forEach((c, i) => K.tap(c, () => { if (lock || !V.live(me)) return; sel = i; cards.forEach((x, j) => x.classList.toggle('sel', j === i)); bell(700, 0.02, 0.15); V.setOk(confirm); }));
    function confirm() {
      if (lock || sel < 0 || !V.live(me)) return; const i = sel;
      if (isRight(i)) { lock = true; V.setOk(null); good(); onOk(i, cards[i]); return; }
      lock = true; V.setOk(null); K.shake(cards[i]); cards[i].classList.remove('sel'); sel = -1; if (onNo) onNo(i, cards[i]); V.later(me, 1300, () => { lock = false; });
    }
    return { off: () => { lock = true; V.setOk(null); } };
  };
  // Legen: Karten mit dem Finger in einen Platz ziehen; aus dem Platz herausziehen gibt die Karte zurück; auf einen belegten Platz ziehen tauscht.
  // Sind alle Plätze belegt, erscheint der Haken. Falsch: alle falschen Karten gehen zurück, die richtigen bleiben liegen.
  K.place = function (V, me, slots, cards, onOk, onNo) {
    let lock = false, want = -1; const at = slots.map(() => null);
    const home = (c) => { c.classList.remove('in'); c.style.left = c.hx + 'px'; c.style.top = c.hy + 'px'; };
    const put = (c, i) => { at[i] = c; c.classList.add('in'); const s = slots[i]; c.style.left = s.sx + 'px'; c.style.top = s.sy + 'px'; bell(620 + i * 30, 0.02, 0.18); };
    const refresh = () => { slots.forEach((s, i) => s.classList.toggle('want', i === want)); V.setOk(at.every(Boolean) ? check : null); };
    /* Ziehen (Daniel 13.12.2026): die Karte folgt dem Finger und rastet im Platz ein, über dem sie losgelassen wird. Antippen allein legt nichts. */
    const over = (c) => {
      const cl = parseFloat(c.style.left), ct = parseFloat(c.style.top), cw = c.offsetWidth, ch = c.offsetHeight; let best = -1, area = 0;
      slots.forEach((s, i) => {
        if (s.fix) return; const m = 34, w = Math.min(cl + cw, s.sx + s.offsetWidth + m) - Math.max(cl, s.sx - m), h = Math.min(ct + ch, s.sy + s.offsetHeight + m) - Math.max(ct, s.sy - m);
        if (w > 0 && h > 0 && w * h > area) { area = w * h; best = i; }
      });
      return best;
    };
    cards.forEach((c) => {
      c.classList.add('tap', 'drg'); let d = null;
      c.addEventListener('pointerdown', (e) => {
        e.stopPropagation(); if (lock || d || !V.live(me)) return; const cur = at.indexOf(c); if (cur >= 0 && slots[cur].fix) return;
        const hr = c.parentElement.getBoundingClientRect(), sc = hr.width / (c.parentElement.offsetWidth || 1) || 1;
        d = { id: e.pointerId, x: e.clientX, y: e.clientY, l: parseFloat(c.style.left), t: parseFloat(c.style.top), sc, cur, moved: false };
        try { c.setPointerCapture(e.pointerId); } catch (_) {}
      });
      c.addEventListener('pointermove', (e) => {
        if (!d || e.pointerId !== d.id) return; const dx = (e.clientX - d.x) / d.sc, dy = (e.clientY - d.y) / d.sc;
        if (!d.moved) { if (Math.abs(dx) + Math.abs(dy) < 8) return; d.moved = true; c.classList.add('drag'); if (d.cur >= 0) { at[d.cur] = null; c.classList.remove('in'); V.setOk(null); } }
        c.style.left = d.l + dx + 'px'; c.style.top = d.t + dy + 'px'; const w = over(c); if (w !== want) { want = w; slots.forEach((s, i) => s.classList.toggle('want', i === want)); }
      });
      const drop = (e) => {
        if (!d || e.pointerId !== d.id) return; const o = d; d = null; try { c.releasePointerCapture(e.pointerId); } catch (_) {}
        c.classList.remove('drag'); want = -1;
        if (!o.moved) { c.classList.remove('nudge'); void c.offsetWidth; c.classList.add('nudge'); refresh(); return; }
        if (lock || !V.live(me)) { home(c); refresh(); return; }
        const i = e.type === 'pointercancel' ? -1 : over(c);
        if (i < 0) { home(c); refresh(); return; }
        if (at[i] && at[i] !== c) { const old = at[i]; at[i] = null; if (o.cur >= 0 && !slots[o.cur].fix) put(old, o.cur); else home(old); }
        put(c, i); refresh();
      };
      c.addEventListener('pointerup', drop); c.addEventListener('pointercancel', drop);
    });
    function check() {
      if (lock || !V.live(me)) return; const wrong = slots.map((s, i) => at[i].k !== s.k);
      if (!wrong.some(Boolean)) { lock = true; V.setOk(null); good(); onOk(); return; }
      lock = true; V.setOk(null); bad(); wrong.forEach((w, i) => { if (w) { const c = at[i]; c.classList.remove('no'); void c.offsetWidth; c.classList.add('no'); } else slots[i].fix = true; });
      V.later(me, 700, () => { wrong.forEach((w, i) => { if (w) { home(at[i]); at[i] = null; } }); lock = false; refresh(); if (onNo) onNo(); });
    }
    return { off: () => { lock = true; V.setOk(null); } };
  };
  // Karte mit Bild und Wort (für Auswahl und Legen)
  K.card = function (host, pic, word, x, y, w, k) {
    const c = $('div', 'fv-card', host); c.style.cssText = `left:${x}px;top:${y}px;width:${w}px`; c.hx = x; c.hy = y; c.k = k;
    if (pic) { const im = $('img', '', c); im.src = 'img/' + pic + '.webp'; im.draggable = false; }
    if (word) { const b = $('b', '', c); b.textContent = word; }
    return c;
  };
  K.slot = function (host, label, x, y, w, h, k) { const s = $('div', 'fv-slot', host); s.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px`; s.sx = x; s.sy = y; s.k = k; if (label) { const b = $('small', '', s); b.textContent = label; } return s; };

  // ----- Stationen im Hof: Tippfläche + Abzeichen. can() gibt einen Satz zurück, wenn die Station gerade nicht geht (sie sagt ihn selbst).
  const meSay = FA.meSay, free = FA.free;
  K.station = function (o) {
    const z = o.el || $('div', 'fm-zone', FL); if (!o.el) z.style.cssText = `left:${o.zone[0]}px;top:${o.zone[1]}px;width:${o.zone[2]}px;height:${o.zone[3]}px`; z.dataset.act = 'fs_' + o.k; z.dataset.x = o.wx;
    const b = $('div', 'fm-badge', FL); b.style.cssText = `left:${o.bx == null ? o.zone[0] + o.zone[2] / 2 : o.bx}px;top:${o.by == null ? o.zone[1] - 30 : o.by}px`; o.ic0 = o.ic;
    o.zoneEl = z; o.badge = b; K.ST[o.k] = o;
    ACT['fs_' + o.k] = () => walkTo(o.wx, o.wy || 660, () => {
      if (!free() || Math.abs(G.x - o.wx) > 40) return; G.face = o.face || 1;
      if (FM().st === 1) { meSay(FA.T.first); return; }
      if (dn().goat && o.k !== 'stall') { meSay(T.s8); return; }
      const why = (o.off && o.off()) || (o.can && o.can()); if (why) { if (o.who === 'oma') FA.omaSay(why); else if (o.who === 'opa') FA.opaSay(why); else meSay(why); return; }
      hush(); xOpen(o.V.xo, o.V.v, o.wx, o.start);
    });
    return o;
  };
  K.sync = function () { Object.values(K.ST).forEach((o) => { const d = o.done ? o.done() : false, off = o.off && o.off(), g = o.badge.classList.contains('glow'); o.badge.className = 'fm-badge' + (off ? ' off' : d ? ' ok' : ' go') + (g && !off && !d ? ' glow' : ''); o.badge.textContent = off ? '💤' : d ? '✓' : o.ic; }); };
  setInterval(() => { if (here()) K.sync(); }, 1200);
  window.__fk = K;

  // ===================== 1. Kuhstall: melken (Arbeit, 2 Sterne) =====================
  const T = K.T; Object.assign(T, {
    m1: 'Putze zuerst das Euter: tippe auf das Tuch.', m2: 'Stell jetzt den Eimer unter die Kuh.', m3: 'Melke die Kuh: tippe auf das Euter.',
    m4: 'Der Eimer ist voll. Giesse die Milch in die Kanne.', m5: 'Wie viele Liter Milch sind in der Kanne?', m6: 'Kühe werden zweimal am Tag gemolken: am Morgen und am Abend.',
    mdone: 'Die Kuh ist für heute gemolken.',
  });
  (function () {
    const V = K.view('milk', K.WB('fm_c_stall')); let me = 0, ph = 0, n = 0, cow, cloth, bucket, can, udder, gauge, N = 6;
    const UX = 628, UY = 516, CX = 236;                       /* Mitte des Euters im Nah-Bild */
    function start() {
      me = V.reset(); ph = 0; n = 0; N = 4 + (FM().seed % 6);
      cow = K.img(V.st, 'fm_cowside', 500, 640, 640, 'cow'); K.img(V.st, 'fm_stool', 742, 722, 116);
      can = K.img(V.st, 'fm_can', CX, 744, 136); gauge = $('div', 'mk-gauge', V.st); gauge.innerHTML = '<i></i>' + Array.from({ length: 10 }, (_, k) => `<b class="${k === 4 || k === 9 ? 'big' : ''}" style="bottom:${(k + 1) * 10}%"></b>`).join('');
      cloth = K.tap(K.img(V.st, 'fm_cloth', 868, 730, 116), tapCloth); bucket = K.tap(K.img(V.st, 'fm_bucket', 968, 750, 104), tapBucket);
      udder = K.tap($('div', 'mk-udder', V.st), tapUdder); udder.style.cssText = `left:${UX - 70}px;top:${UY - 60}px;width:140px;height:130px`;
      K.tap(cow, () => { if (ph < 5) { pop(cow); tone(147, 0.5, 'triangle', 0.06); } });
      if (dn().milk) { ph = 5; V.say(T.mdone); gauge.firstChild.style.height = N * 10 + '%'; return; }
      V.say(T.m1);
    }
    function tapCloth() {
      if (ph !== 0) { K.shake(cloth); return; } ph = 0.5; bell(600, 0.02, 0.2); const x0 = cloth.cx, y0 = cloth.by; K.move(cloth, UX, UY + 60); cloth.classList.add('wipe');
      V.later(me, 1500, () => { cloth.classList.remove('wipe'); K.move(cloth, x0, y0); ph = 1; V.say(T.m2); });
    }
    function tapBucket() {
      if (ph === 1) { ph = 2; bell(560, 0.02, 0.2); K.move(bucket, UX, 716); V.say(T.m3); return; }
      if (ph === 3) {
        ph = 3.5; K.move(bucket, CX + 96, 596); bucket.classList.add('pour'); tone(520, 0.5, 'sine', 0.03); gauge.firstChild.style.height = N * 10 + '%';
        V.later(me, 1700, () => { bucket.classList.remove('pour'); bucket.src = 'img/fm_bucket.webp'; K.move(bucket, 968, 750); ph = 4; V.say(T.m5); ask(); }); return;
      }
      K.shake(bucket);
    }
    function tapUdder() {
      if (ph !== 2) { if (ph < 2) K.shake(cow); return; }
      n++; tone(880 - n * 20, 0.07, 'sine', 0.04); const s = $('i', 'mk-jet', V.st); s.style.cssText = `left:${UX - 3 + (n % 2 ? -18 : 18)}px;top:${UY + 46}px`; setTimeout(() => s.remove(), 420);
      if (n >= 10) { ph = 3; bucket.src = 'img/fm_bucket_milk.webp'; good(); V.say(T.m4); }
    }
    function ask() {
      V.pad(N, () => { if (!V.live(me)) return; good(); V.padOff(); ph = 5; dn().milk = 1; tnSave(); K.pay('milk', 2, V); V.say(T.m6, 'opa'); K.sync(); V.later(me, 6500, closeX); },
        () => { if (!V.live(me)) return; gauge.querySelectorAll('b').forEach((b, k) => { b.classList.remove('lit'); if (k < N) { void b.offsetWidth; b.style.animationDelay = k * 0.34 + 's'; b.classList.add('lit'); } }); });
    }
    K.milkStation = { V, start };
  })();

  // ===================== 2. Milchküche: Butter aus Rahm (kein Stern, ein Ergebnis) =====================
  Object.assign(T, {
    b0: 'Zuerst brauche ich Milch von der Kuh.', b1: 'Oben auf der Milch schwimmt der Rahm. Daraus machen wir Butter.', b2: 'Schüttle das Glas: tippe schnell darauf.', b3: 'Der Rahm wird dick. Schüttle weiter!',
    b4: 'Jetzt ist Butter im Glas. Die Flüssigkeit heisst Buttermilch.', b5: 'Giesse die Buttermilch ab: tippe auf das Glas.', b6: 'Was war zuerst da? Lege die Karten in die richtige Reihe.',
    b7: 'Für ein Kilo Butter braucht es 21 Liter Milch.', b8: 'Schau noch einmal: Was war zuerst da?', bdone: 'Die Butter für heute ist fertig.',
  });
  (function () {
    const V = K.view('butter', K.WB('fm_c_dairy')); let me = 0, ph = 0, n = 0, jar;
    function start() {
      me = V.reset(); ph = 0; n = 0;
      if (dn().butter) { K.img(V.st, 'fm_butter', 512, 640, 250); K.img(V.st, 'fm_bmilk', 760, 640, 90); V.say(T.bdone); return; }
      jar = K.tap(K.img(V.st, 'fm_jar1', 512, 650, 190, 'jar'), tapJar); V.say(T.b1, 'oma'); V.later(me, 5200, () => { if (ph === 0) { ph = 1; V.say(T.b2); } });
    }
    function tapJar() {
      if (ph === 0) { ph = 1; V.say(T.b2); }
      if (ph === 1) {
        n++; jar.classList.remove('shk'); void jar.offsetWidth; jar.classList.add('shk'); tone(300 + (n % 3) * 40, 0.05, 'triangle', 0.04);
        if (n === 8) { jar.src = 'img/fm_jar2.webp'; V.say(T.b3); }
        if (n === 18) { jar.src = 'img/fm_jar3.webp'; ph = 2; good(); V.say(T.b4, 'oma'); V.later(me, 5200, () => { if (ph === 2) { ph = 3; V.say(T.b5); } }); }
        return;
      }
      if (ph === 2) { ph = 3; V.say(T.b5); return; }
      if (ph === 3) {
        ph = 4; jar.classList.add('tilt'); tone(520, 0.5, 'sine', 0.03);
        V.later(me, 1300, () => { jar.remove(); K.img(V.st, 'fm_bmilk', 800, 650, 86); K.img(V.st, 'fm_butter', 250, 650, 210); cards(); });
      }
    }
    function cards() {
      V.say(T.b6); const order = ['milk', 'cream', 'butter'], pics = { milk: 'fm_bucket_milk', cream: 'fm_jar1', butter: 'fm_butter' }, words = { milk: 'Milch', cream: 'Rahm', butter: 'Butter' };
      const slots = order.map((k, i) => K.slot(V.st, String(i + 1), 262 + i * 172, 150, 150, 176, k));
      const cs = shuf(order).map((k, i) => K.card(V.st, pics[k], words[k], 262 + i * 172, 356, 150, k));
      K.place(V, me, slots, cs, () => { ph = 5; dn().butter = 1; tnSave(); K.sync(); V.say(T.b7, 'oma'); V.later(me, 6000, closeX); }, () => V.say(T.b8));
    }
    K.butterStation = { V, start };
  })();

  // ===================== 3. Fütterrunde (Arbeit, 2 Sterne) =====================
  const AN = {
    cow: { n: 'fm_cow', q: 'Was frisst die Kuh?', ok: ['hay', 'grass'], f: 'Im Sommer frisst die Kuh Gras auf der Weide. Im Winter bekommt sie Heu.', w: 430, snd: [147, 131] },
    pig: { n: 'fm_pig', q: 'Was frisst das Schwein?', ok: ['mash', 'grain'], f: 'Schweine sind Allesfresser. Sie mögen Kartoffeln, Rüben und Getreide.', w: 400, snd: [110, 98] },
    sheep: { n: 'fm_sheep', q: 'Was frisst das Schaf?', ok: ['hay', 'grass'], f: 'Schafe fressen Gras und Heu.', w: 380, snd: [330, 311] },
    goat: { n: 'fm_goat', q: 'Was frisst die Ziege?', ok: ['hay', 'grass'], f: 'Ziegen mögen Gras, Kräuter und Blätter.', w: 330, snd: [440, 415] },
    hen: { n: 'fm_hen', q: 'Was fressen die Hühner?', ok: ['grain'], f: 'Hühner picken Körner, am liebsten Mais und Weizen.', w: 210, snd: [640, 520] },
  };
  K.AN = AN;
  const FEED = [['hay', 'fm_hay', 'Heu'], ['grass', 'fm_grass', 'Gras'], ['grain', 'fm_grain', 'Körner'], ['mash', 'fm_mash', 'Kartoffeln']];
  Object.assign(T, { fno: 'Das mag das Tier nicht. Es dreht sich weg.', fend: 'Alle Tiere sind satt.', fdone: 'Die Tiere sind für heute gefüttert.' });
  Object.values(AN).forEach((a) => { T['q_' + a.n] = a.q; T['f_' + a.n] = a.f; });
  (function () {
    const V = K.view('feed', K.WB('fm_c_pen')); let me = 0, queue = [], ani = null, cur = null;
    function start() {
      me = V.reset(); K.img(V.st, 'fm_trough', 512, 610, 520, 'trough');
      if (dn().feed) { ani = K.img(V.st, 'fm_sheep', 512, 560, 380, 'ani'); V.st.insertBefore(ani, V.st.firstChild); V.say(T.fdone); return; }
      queue = shuf(Object.keys(AN)); next();
    }
    function next() {
      if (!queue.length) { dn().feed = 1; tnSave(); K.pay('feed', 2, V); K.sync(); V.say(T.fend); V.later(me, 3600, closeX); return; }
      cur = queue.shift(); const a = AN[cur]; V.st.querySelectorAll('.ani,.fv-card,.fd-in').forEach((e) => e.remove());
      ani = K.img(V.st, a.n, 512, 560, a.w, 'ani'); V.st.insertBefore(ani, V.st.firstChild); K.tap(ani, () => { pop(ani); tone(a.snd[0], 0.3, 'triangle', 0.06); tone(a.snd[1], 0.4, 'triangle', 0.05, 0.2); });
      V.say(a.q);
      const cs = shuf(FEED).map((f, i) => K.card(V.st, f[1], f[2], 196 + i * 162, 592, 146, f[0]));
      K.choose(V, me, cs, (i) => a.ok.indexOf(cs[i].k) >= 0, (i, c) => {
        cs.forEach((x) => { if (x !== c) x.remove(); }); c.classList.add('fd-in'); c.style.left = '439px'; c.style.top = '470px'; ani.classList.add('eat');
        V.say(a.f, 'opa'); V.after(me, Math.max(4200, a.f.length * 75), next);
      }, () => { ani.classList.add('away'); V.say(T.fno); queue.push(cur); V.after(me, 2600, next); });
    }
    K.feedStation = { V, start };
  })();

  // ===================== 4. Tierfamilien: Wortkarten (kein Stern; danach stehen die Jungen bei ihren Müttern im Hof) =====================
  const FAM = [
    ['fm_cow', 'Kuh', 'fm_bull', 'Stier', 'fm_calf', 'Kalb', 'Die Kuh, der Stier und das Kalb.'],
    ['fm_pig', 'Sau', 'fm_boar', 'Eber', 'fm_piglet', 'Ferkel', 'Die Sau, der Eber und das Ferkel.'],
    ['fm_sheep', 'Schaf', 'fm_ram', 'Widder', 'fm_lamb', 'Lamm', 'Das Schaf, der Widder und das Lamm.'],
    ['fm_goat', 'Ziege', 'fm_billy', 'Bock', 'fm_kid', 'Zicklein', 'Die Ziege, der Bock und das Zicklein.'],
    ['fm_hen', 'Henne', 'fm_rooster', 'Hahn', 'fm_chick', 'Küken', 'Die Henne, der Hahn und das Küken.'],
  ];
  Object.assign(T, { fa1: 'Wie heissen die drei? Lege jedes Wort zum richtigen Tier.', fa2: 'Noch nicht ganz. Lies die Wörter noch einmal.', fa3: 'Alle Familien sind beisammen.' });
  FAM.forEach((f, i) => { T['fam' + i] = f[6]; });
  (function () {
    const V = K.view('fam', WINTER ? K.WB('fm_c_pen') : 'fm_c_weide'); let me = 0, queue = [];
    const SC = { fm_cow: 300, fm_bull: 330, fm_calf: 200, fm_pig: 270, fm_boar: 300, fm_piglet: 170, fm_sheep: 250, fm_ram: 270, fm_lamb: 170, fm_goat: 230, fm_billy: 260, fm_kid: 160, fm_hen: 150, fm_rooster: 170, fm_chick: 90 };
    function start() { me = V.reset(); queue = shuf(FAM.map((_, i) => i)); next(); }
    function next() {
      V.st.innerHTML = '';
      if (!queue.length) {
        per().fam = 1; dn().fam = 1; tnSave(); K.sync(); if (K.youngShow) K.youngShow();
        FAM.forEach((f, i) => K.img(V.st, f[4], 150 + i * 180, 600 + (i % 2) * 40, SC[f[4]] * 0.9)); V.say(T.fa3); V.later(me, 3800, closeX); return;
      }
      const f = FAM[queue.shift()], xs = [200, 512, 824]; V.say(T.fa1);
      const slots = [0, 2, 4].map((j, i) => { K.img(V.st, f[j], xs[i], 500, SC[f[j]]); return K.slot(V.st, '', xs[i] - 90, 512, 180, 64, f[j + 1]); });
      const cs = shuf([1, 3, 5]).map((j, i) => K.card(V.st, null, f[j], xs[i] - 90, 640, 180, f[j]));
      K.place(V, me, slots, cs, () => { V.say(f[6]); V.later(me, 3600, next); }, () => V.say(T.fa2));
    }
    K.famStation = { V, start };
  })();

  // ===================== 5. Stallarbeit: ausmisten, einstreuen, Wasser geben, Gatter schliessen (Arbeit, 2 Sterne) =====================
  Object.assign(T, {
    s1: 'Miste aus: tippe auf das schmutzige Stroh.', s2: 'Streue frisches Stroh ein: tippe auf den Strohballen.', s3: 'Gib den Tieren frisches Wasser: tippe auf den Eimer.',
    s4: 'Fertig! Schliesse das Gatter, wenn du gehst.', s5: 'Der Stall ist für heute sauber. Schliesse das Gatter, wenn du gehst.', s6: 'Oh nein, das Gatter war offen!', s7: 'Komm, zurück in den Stall!', s8: 'Zuerst hole ich die Ziege zurück.',
  });
  (function () {
    const V = K.view('stall', K.WB('fm_c_pen')); let me = 0, ph = 0, left = 0, straw = 0, barrow, bale, water, gate, shut = false;
    function start() {
      me = V.reset(); shut = false; ph = 0; straw = 0;
      if (dn().goat) { V.say(T.s8); return; }
      const gt = K.tap(K.img(V.st, 'fm_goat', 610, 566, 270, 'ani'), () => { pop(gt); tone(440, 0.3, 'triangle', 0.06); tone(415, 0.4, 'triangle', 0.05, 0.2); }); if (per().fam && MAN.fm_kid) K.img(V.st, 'fm_kid', 800, 566, 130, 'ani');
      barrow = K.img(V.st, 'fm_barrow', 150, 720, 230); bale = K.tap(K.img(V.st, 'fm_bale', 560, 738, 170), tapBale); water = K.tap(K.img(V.st, 'fm_water', 760, 738, 96), tapWater);
      gate = K.tap(K.img(V.st, 'fm_gate', 912, 716, 200, 'gate open'), tapGate); K.img(V.st, 'fm_fork', 60, 700, 60);
      if (dn().stall) { ph = 4; V.say(T.s5); return; }
      const spots = shuf([[300, 600], [420, 668], [560, 610], [660, 672], [800, 610], [350, 720]]).slice(0, 4 + (FM().seed % 3)); left = spots.length;
      spots.forEach(([x, y]) => K.tap(K.img(V.st, 'fm_muck', x, y, 130, 'muck'), (e) => {
        if (ph !== 0) return; e.classList.remove('tap'); e.style.pointerEvents = 'none'; K.move(e, 150, 650); e.classList.add('gone'); tone(260, 0.06, 'triangle', 0.04); left--;
        if (!left) V.later(me, 600, () => { barrow.src = 'img/fm_barrow_full.webp'; ph = 1; good(); V.say(T.s2); });
      }));
      V.say(T.s1);
    }
    function tapBale() {
      if (ph !== 1) { K.shake(bale); return; } straw++; tone(500 + straw * 40, 0.06, 'triangle', 0.04);
      const p = $('i', 'st-straw', V.st); p.style.cssText = `left:${150 + straw * 190}px;top:${596 + (straw % 2) * 40}px`; V.st.insertBefore(p, V.st.firstChild);
      if (straw >= 3) { ph = 2; good(); V.say(T.s3); }
    }
    function tapWater() {
      if (ph !== 2) { K.shake(water); return; } ph = 3; water.classList.add('pour'); tone(520, 0.5, 'sine', 0.03);
      V.later(me, 1400, () => { water.classList.remove('pour'); ph = 4; dn().stall = 1; tnSave(); good(); V.say(T.s4); });
    }
    function tapGate() { if (shut) return; shut = true; gate.classList.remove('open'); bell(440, 0.03, 0.25); if (ph === 4 && dn().stall) K.pay('stall', 2, V); K.sync(); V.later(me, 1100, closeX); }
    V.onLeave = () => { if (!shut && here() && !dn().goat && K.goatOut) K.goatOut(); };
    K.stallStation = { V, start };
  })();
  // ===================== Der Hof: Tiere im Stall, Futterwagen, die fünf Stationen =====================
  const SX = [1532, 1690, 1848], SY = 464;                       /* die drei Ställe im Schopf: Schwein, Schaf, Ziege */
  const mk = (n, x, y, h, k) => { const e = sp(F, n, x, y, h, { act: 'fmani', z: 440 }); e.dataset.k = k; e.dataset.x = x; e.classList.add('fm-ani'); return e; };
  const pig = mk('fm_pig', SX[0], SY, 104, 'pig'), sheep = mk('fm_sheep', SX[1], SY, 112, 'sheep'), goat = mk('fm_goat', SX[2], SY, 112, 'goat');
  ACT.fmani = (x, el) => {
    if (!here()) return; const k = el.dataset.k, a = AN[k];
    if (k === 'goat' && dn().goat) { goatBack(); return; }
    pop(el); if (a) { tone(a.snd[0], 0.3, 'triangle', 0.06); tone(a.snd[1], 0.4, 'triangle', 0.05, 0.2); }
  };
  // Die Jungen stehen bei ihren Müttern, sobald sie alle Familien kennt
  let young = false;
  K.youngShow = function () {
    if (young || !per().fam || !MAN.fm_calf) return; young = true;
    [['fm_piglet', SX[0] + 44, SY + 2, 54, 'pig'], ['fm_lamb', SX[1] + 46, SY + 2, 62, 'sheep'], ['fm_kid', SX[2] - 48, SY + 2, 60, 'goat'], ['fm_calf', 318, 492, 104, 'cow']].forEach(([n, x, y, h, k]) => { const e = sp(F, n, x, y, h, { act: 'fmani', z: 441 }); e.dataset.k = k; e.dataset.x = x; });
  };
  K.youngShow();
  // Die Ziege läuft aus dem offenen Gatter in den Hof. Antippen: sie holt sie zurück.
  const goatAt = (x, y, z) => { const w = parseFloat(goat.style.width), h = parseFloat(goat.style.height); goat.style.left = x - w / 2 + 'px'; goat.style.top = y - h + 'px'; goat.style.zIndex = z; };
  K.goatOut = function () {
    dn().goat = 1; tnSave(); goat.classList.add('hopp'); goat.im.style.transform = 'scaleX(-1)'; goatAt(SX[2] - 300, 640, 640); tone(440, 0.3, 'triangle', 0.07); tone(415, 0.4, 'triangle', 0.06, 0.25);
    setTimeout(() => { goat.classList.remove('hopp'); if (free()) meSay(T.s6); }, 2500); K.sync();
  };
  function goatBack() {
    walkTo(SX[2] - 300 + 96, 690, () => {
      if (!free() || !dn().goat) return; G.face = -1; meSay(T.s7); goat.classList.add('hopp'); goat.im.style.transform = ''; goatAt(SX[2], SY, 440);
      setTimeout(() => { goat.classList.remove('hopp'); dn().goat = 0; tnSave(); bell(523, 0.03, 0.3); if (dn().stall && K.pay('stall', 2)) fx('⭐', SX[2], SY - 130, F, 2); K.sync(); }, 2500);
    });
  }
  if (dn().goat) { goat.style.transition = 'none'; goat.im.style.transform = 'scaleX(-1)'; goatAt(SX[2] - 300, 640, 640); setTimeout(() => { goat.style.transition = ''; }, 50); }
  const cart = MAN.fm_haycart ? sp(F, 'fm_haycart', 1196, 590, 132, { act: 'fs_feed', z: 590 }) : null;

  K.station({ k: 'milk', ic: '🥛', el: FA.cow, zone: [140, 320, 150, 170], bx: 212, by: 262, wx: 300, wy: 648, face: -1, V: K.milkStation.V, start: K.milkStation.start, done: () => !!dn().milk });
  K.station({ k: 'butter', ic: '🧈', zone: [1270, 286, 94, 190], wx: 1316, V: K.butterStation.V, start: K.butterStation.start, done: () => !!dn().butter, can: () => (dn().milk ? '' : T.b0) });
  K.station({ k: 'feed', ic: '🌾', el: cart, zone: [1120, 458, 150, 132], bx: 1196, by: 412, wx: 1196 + 150, wy: 664, face: -1, V: K.feedStation.V, start: K.feedStation.start, done: () => !!dn().feed });
  K.station({ k: 'fam', ic: '🐑', zone: WINTER ? [SX[1] - 66, 290, 132, 186] : [558, 286, 84, 190], bx: WINTER ? SX[1] : 600, by: WINTER ? 246 : 250, wx: WINTER ? SX[1] : 600, V: K.famStation.V, start: K.famStation.start, done: () => !!dn().fam });
  K.station({ k: 'stall', ic: '🧹', zone: [SX[2] - 66, 290, 132, 186], bx: SX[2], by: 246, wx: SX[2], V: K.stallStation.V, start: K.stallStation.start, done: () => !!dn().stall });
  K.sync();
})();
