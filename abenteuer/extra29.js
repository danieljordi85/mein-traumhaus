'use strict';
// ---------- Erlebnisse aus dem richtigen Leben auf der Strasse (ganze Stadt, Schritt 2, 9.12.2026) ----------
// Ab und zu passiert unterwegs etwas. Das Kind wählt aus zwei oder drei Bildern. Falsch gewählt: sie bleibt stehen, sagt in einem Satz
// warum, und das Kind wählt nochmals. Nie ein Unfall, nie ein schlimmes Bild, keine Sterne (Lernen). Höchstens ein Erlebnis pro Weg.
// Die Sätze stehen wortgleich in voice.js (Stimme liest sie vor, sobald ein Element genau diesen Text zeigt).
if (window.ST && MAN.tn_car_str && MAN.tn_ev_child) (function () {
  const S = window.ST, F = S.F, FL = S.FL, wait = (ms) => new Promise((r) => setTimeout(r, ms)), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const dayNo = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
  let LOG = {}; try { LOG = JSON.parse(localStorage.getItem('tha_ev') || '{}') || {}; } catch (_) {}
  LOG.seen = LOG.seen || {}; const keep = () => { try { localStorage.setItem('tha_ev', JSON.stringify(LOG)); } catch (_) {} };
  const shield = $('div', 'ev-shield', stage), cardsEl = $('div', 'ev-cards', stage);
  let RUN = null, sayEl = null; const actors = [], walkers = [];
  const until = async (fn, max = 15000) => { const t0 = performance.now(); while (!fn() && performance.now() - t0 < max) await wait(80); };
  const hG = () => S.hAt(G.y), hAd = (y, k = 1) => 362 * k * S.SC(y);          // ihre Grösse und die eines Erwachsenen an dieser Stelle

  // ----- Sprechblase: der Text wird erst nach dem Einhängen gesetzt, damit die Stimme ihn findet
  async function say(who, text, fl = FL) {
    if (sayEl) sayEl.remove();
    const p = who === 'g' ? { x: G.x - (fl === FL ? 0 : 70), y: G.y - (fl === FL ? hG() : 322) - 12 } : who, e = sayEl = $('div', 'ev-say' + (who === 'g' ? ' me' : '') + (p.dn ? ' dn' : ''), fl);
    e.style.left = clamp(p.x, camX + 190, camX + 1024 - 190) + 'px'; e.style.top = p.y + 'px'; e.textContent = text;
    await wait(750);
    const a = typeof voEl !== 'undefined' ? voEl : null;
    if (a && !a.paused && !a.ended) { await Promise.race([new Promise((r) => a.addEventListener('ended', r, { once: true })), wait(8000)]); await wait(420); }
    else await wait(Math.max(1500, 400 + text.length * 62));
    if (sayEl === e) { e.remove(); sayEl = null; }
  }
  const toast = async (text) => { lgToast(text, 4200); await wait(Math.max(2600, 900 + text.length * 62)); };
  const top = (el, dy = 8) => ({ x: parseFloat(el.style.left) + parseFloat(el.style.width) / 2, y: parseFloat(el.style.top) - dy });   // über dem Kopf einer Figur

  // ----- Bild-Karten zum Wählen
  const pic = (n, em, t) => `<img src="img/${S.nm(n)}.webp" alt=""><i>${em}</i><u>${t}</u>`;
  const me = (em, t) => `<span class="ev-me" style="background-image:url(img/${ON('girl_1')}.webp)"></span><i>${em}</i><u>${t}</u>`;
  function choose(cards) {
    return new Promise((res) => {
      cardsEl.innerHTML = ''; cardsEl.classList.add('on'); let lock = false;
      cards.forEach((c, i) => {
        const b = $('button', 'ev-card', cardsEl); b.innerHTML = c.h;
        b.addEventListener('pointerdown', async (e) => {
          e.stopPropagation(); if (lock || b.classList.contains('off')) return;
          if (c.ok) { lock = true; cardsEl.classList.remove('on'); S.bell(523, 0.03, 0.5); S.bell(659, 0.03, 0.6, 0.14); res(i); return; }
          lock = true; b.classList.add('off'); nope(b); await say('g', c.no); lock = false;       // kein Fehlerton: sie sagt selber, warum nicht
        });
      });
    });
  }

  // ----- Figuren und Dinge eines Erlebnisses
  function actor(n, x, y, h, o) { const e = S.add(n, x, y, h, o || {}); e.classList.add('ev-act'); e.style.opacity = '0'; actors.push(e); requestAnimationFrame(() => { e.style.opacity = '1'; }); return e; }
  const gone = async (e) => { e.style.opacity = '0'; await wait(520); e.remove(); };
  async function slide(e, x, y, v = 95) {                             // eine Figur geht mit kleinen Schritten (wippt) an einen anderen Ort
    const w = parseFloat(e.style.width), h = parseFloat(e.style.height), x0 = parseFloat(e.style.left) + w / 2, y0 = parseFloat(e.style.top) + h, d = Math.hypot(x - x0, y - y0), ms = d / v * 1000;
    if (d < 4) return;
    if (e.im) e.im.style.transform = x < x0 ? 'scaleX(-1)' : ''; e.classList.add('ev-walk');
    e.style.transition = `left ${ms}ms linear, top ${ms}ms linear, opacity .5s`; e.style.left = x - w / 2 + 'px'; e.style.top = y - h + 'px'; e.style.zIndex = Math.round(y);
    await wait(ms + 40); e.classList.remove('ev-walk'); e.style.transition = '';
  }
  function walker(kind, x, y, k = 1) {                                 // ein Mensch mit echten Geh-Bildern
    const el = $('div', 'st-ppl', FL), hh = hAd(y, k), sc = hh / 430, ims = [];
    for (let i = 0; i < 4; i++) { const m = MAN[kind + '_' + i], im = $('img', '', el); im.src = 'img/' + kind + '_' + i + '.webp'; im.style.cssText = `width:${m.w * sc}px;height:${m.h * sc}px;left:${-m.ax * m.w * sc}px;bottom:0;display:${i ? 'none' : 'block'}`; ims.push(im); }
    const p = { el, ims, x, y, hh, dir: 1, dist: 0, tx: null, res: null, op: 0, fade: 1 }; el.style.zIndex = Math.round(y); el.style.pointerEvents = 'none'; walkers.push(p);
    p.go = (tx) => new Promise((r) => { p.tx = tx; p.res = r; p.dir = tx >= p.x ? 1 : -1; });
    p.out = async () => { p.fade = -1; await wait(450); };
    return p;
  }
  function stepWalkers(dt) {
    walkers.forEach((p) => {
      p.op = clamp(p.op + p.fade * dt * 2.6, 0, 1);
      if (p.tx !== null) { const st = 105 * S.SC(p.y) / 0.53 * 0.62 * dt; p.x += p.dir * st; p.dist += st; if ((p.tx - p.x) * p.dir <= 0) { p.x = p.tx; p.tx = null; const r = p.res; p.res = null; if (r) r(); } }
      const k = p.tx === null ? 0 : Math.floor(p.dist / (30 * S.SC(p.y))) % 4; p.ims.forEach((im, j) => { im.style.display = j === k ? 'block' : 'none'; });
      p.el.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) scaleX(${p.dir})`; p.el.style.opacity = p.op;
    });
  }
  const walk = (x, y) => new Promise((res) => {
    if (Math.hypot(x - G.x, y - G.y) < 7) return res();
    let done = false; const fin = () => { if (!done) { done = true; res(); } }; S.stGoTo(x, y, fin); setTimeout(fin, 30000);
  });
  // Was sie trägt, ist in ihrer Hand: das Ding folgt bei jedem Schritt ihrer Hand (hang: es hängt unter der Hand, sonst liegt es in der Hand)
  const CARRY = [];
  const place = (c) => { const h = hG(), w = parseFloat(c.e.style.width), hh = parseFloat(c.e.style.height), hx = G.x + (G.face >= 0 ? 1 : -1) * c.dx * h, hy = G.y - c.dy * h;
    c.e.style.left = hx - w / 2 + 'px'; c.e.style.top = (c.hang ? hy - hh * 0.08 : hy - hh / 2) + 'px'; c.e.style.zIndex = Math.round(G.y) + 2; };
  function carry(n, hpx, o = {}) { const e = actor(n, G.x, G.y, hpx, { z: 999 }), c = { e, dx: o.dx === undefined ? 0.15 : o.dx, dy: o.dy === undefined ? 0.46 : o.dy, hang: !!o.hang }; e.style.transition = 'opacity .3s'; CARRY.push(c); place(c); return c; }
  async function give(c, x, y, ms = 650) {                             // sie gibt es aus der Hand: es wandert an eine Stelle (x = Mitte, y = Unterkante)
    const i = CARRY.indexOf(c); if (i >= 0) CARRY.splice(i, 1); const e = c.e, w = parseFloat(e.style.width), hh = parseFloat(e.style.height);
    e.style.transition = `left ${ms}ms ease-in-out, top ${ms}ms ease-in-out, opacity .5s`; e.style.left = x - w / 2 + 'px'; e.style.top = y - hh + 'px'; e.style.zIndex = Math.round(y) + 3; await wait(ms + 40); return e;
  }
  // Die hohen Laternen vorne verdecken hinten einen Streifen: dort soll keine Figur und kein Ding stehen
  const LAMPS = [1120, 2700, 4350, 5950, 7500, 9100, 10650, 12250];
  const lampAt = (x, r = 80) => LAMPS.some((l) => Math.abs(l - x) < r);
  const offLamp = (x, dir, r = 80) => { for (let i = 0; i < 5 && lampAt(x, r); i++) x += dir * 45; return x; };
  const step = async (x, y) => { G.tx = x; G.ty = y; G.then = null; await until(() => Math.hypot(G.x - x, G.y - y) < 3, 4000); };   // ein paar Schritte ohne Wegsuche

  // ----- Ein Auto hält neben ihr auf der hinteren Spur (es kommt von rechts). dw: wo die Fahrerin oder der Fahrer im Bild sitzt
  async function carCome(n, w, dw, at) {
    const ln = S.LANES[1], cw = w * ln.k; let x = Math.max(camX + 1024 + 30, G.x + 600);
    // Es kommt sofort: gleich rechts neben dem Bild, und wenn dort gerade ein Auto fährt, direkt dahinter. Autos, die vor ihm fahren, fahren
    // einfach weiter weg (die anderen warten weiter hinten, siehe calm). Nur wenn gar kein Platz ist, wartet es kurz. Sie schaut dem Auto entgegen.
    const inWay = () => S.CARS.filter((v) => v.li === 1 && v.x < x + cw + 70 && v.x + v.w > x - 70);
    for (let i = 0; i < 4; i++) { const bl = inWay(); if (!bl.length) break; x = Math.max(...bl.map((v) => v.x + v.w)) + 80; }
    if (x + cw > ZB.x1 - 30) { x = Math.max(camX + 1024 + 30, G.x + 600); await until(() => !inWay().length, 8000); }
    G.face = 1; sfx(n === 'tn_bus' ? 'bus' : 'auto_vorbei', { v: 0.7 }); const car = S.spawn(1, x, { n, w, p: 0 }); car.noEZ = true; car.dw = 1 - dw; car.evStop = (at === undefined ? G.x - 36 : at) - cw * car.dw;
    await until(() => car.v < 2 && Math.abs(car.x - car.evStop) < 8, 20000); return car;
  }
  const drv = (car) => ({ x: car.x + car.w * car.dw, y: S.LANES[1].y + 16, dn: 1 });   // Blase unter dem Auto, damit sie das Mädchen nicht verdeckt
  // Während eines Erlebnisses ist die Strasse rund um sie ruhig: die Autos warten ausserhalb des Bildes (hinten mit Platz für das Auto, das zu ihr kommt)
  const ZA = { x0: 0, x1: 0, li: 0 }, ZB = { x0: 0, x1: 0, li: 1 };
  let ZF = null;                                                    // feste Mitte der Haltezonen (Ball: die Zonen wandern nicht mit ihr, sonst fahren wartende Autos wieder los)
  const calm = () => { const x = ZF != null ? ZF : G.x; ZA.x0 = ZB.x0 = x - 660; ZA.x1 = x + 660; ZB.x1 = x + (RUN && EV[RUN].car ? 1120 : 660); };
  // frei heisst: kein Auto mehr in der Nähe und keines, das noch auf sie zufährt (vorne kommen sie von links, hinten von rechts)
  const clear = (x, r = 600, max = 22000) => until(() => !S.CARS.some((v) => !v.noEZ && (v.li === 0 ? v.x + v.w > ZA.x0 + 20 && v.x < x + r : v.x < ZB.x1 - 20 && v.x + v.w > x - r)), max);

  // Papa nimmt sie mit: sie steigt ein, das Auto fährt los, und sie steigt vor dem Ziel wieder aus
  async function ride(car, destX) {
    await walk(car.x + car.w * 0.7, S.BY1); G.busy = true;
    girl.style.transition = dog.style.transition = 'opacity .45s'; girl.style.opacity = dog.style.opacity = '0'; sfx('autotuer'); await wait(700);
    car.evStop = null; sfx('motor', { v: 0.8 }); await wait(1900); fade.classList.add('on'); await wait(500);
    const seg = S.segOf(destX), dx = clamp(destX + 90, S.BSEG[seg][0] + 40, S.BSEG[seg][1] - 40), cx = dx - 36 - car.w * car.dw;
    S.CARS.forEach((v) => { if (v !== car && v.li === 1 && v.x < cx + car.w + 900 && v.x + v.w > cx - 200) v.x = -9999; });
    G.x = G.tx = dx; G.y = G.ty = S.BY1; G.face = -1; D.x = dx + 70; D.y = S.BY1 - 2; camX = clamp(dx - 512, 0, S.WORLD - 1024); if (typeof follow !== 'undefined') follow = true;
    car.x = cx + 620; car.v = 190; car.evStop = cx; await wait(350); fade.classList.remove('on');
    await until(() => car.v < 2 && Math.abs(car.x - cx) < 8, 9000); await wait(300);
    girl.style.opacity = dog.style.opacity = ''; sfx('autotuer'); await wait(800); girl.style.transition = dog.style.transition = '';
    G.busy = false; await walk(dx, 436); car.evStop = null; await wait(500);
  }

  // ----- Die Erlebnisse. ok(c): passt es hier? run(c): Ablauf
  const SHOPS = () => [S.DOOR.shop, S.DOOR.hair];
  const NB = [1330, 2150, 2850, 10700, 12150];                         // Türen der Nachbarhäuser
  const rideTo = (c) => (c.dest ? c.dest.x : c.dir > 0 ? S.DOOR.school : S.DOOR.home);   // hat sie ein Ziel, fährt Papa dorthin; sonst zur Schule oder nach Hause
  const EV = {
    dad: {
      car: 1, ok: (c) => c.inB && Math.abs(rideTo(c) - c.x) > 2200,
      run: async (c) => {
        const car = await carCome(S.nm('tn_car_dad'), 470, 0.56); await say(drv(car), 'Hallo! Soll ich dich mitnehmen?');
        const i = await choose([{ h: pic('tn_car_dad', '➡️', 'Mitfahren'), ok: 1 }, { h: me('👟', 'Zu Fuss gehen'), ok: 1 }]);
        if (i === 0) { await say('g', 'Ja, gern, Papa!'); const d = c.dest; await ride(car, rideTo(c)); c.stay = true; if (d) c.after = () => S.stGoTo(d.x, d.y, d.then); }   // Papa fährt sie dorthin, wo sie hin wollte (Park, Laden, Schule ...); das letzte Stück geht sie selbst
        else { await say('g', 'Nein danke, ich laufe gern.'); car.evStop = null; await wait(900); }
        await toast('Bei Mama und Papa darfst du einsteigen.');
      },
    },
    str: {                                                             // selten: frühestens am 4. Tag in der Stadt, höchstens einmal pro Woche
      car: 1, ok: (c) => c.inB && dayNo() - (LOG.first || dayNo()) >= 3 && (!LOG.seen.str || dayNo() - LOG.seen.str.d >= 7),
      run: async (c) => {
        const car = await carCome('tn_car_str', 404, 0.47); await say(drv(car), 'Coole Haare! Steig ein, ich fahre dich.');
        const i = await choose([{ h: pic('tn_car_str', '➡️', 'Einsteigen'), no: 'Nein. Ich steige nie bei Fremden ein.' }, { h: me('✋', 'Nein sagen'), ok: 1 }, { h: pic('tn_h_shop', '🏃', 'Zum Laden gehen'), ok: 1 }]);
        await say('g', 'Nein! Ich gehe nicht mit.');
        if (i === 2) { const d = SHOPS().reduce((a, b) => (Math.abs(b - G.x) < Math.abs(a - G.x) ? b : a)); await walk(G.x + clamp(d - G.x, -520, 520), 434); c.stay = true; }
        car.evStop = null; await wait(1600);
        await toast('Gut gemacht. Erzähl es zu Hause Mama oder Papa.'); LOG.tell = 1; keep();
      },
    },
    ball: {
      ok: (c) => c.inB && !!MAN[S.nm('tn_kid2')] && (!WINTER || !!MAN.tn_kid2_w),
      run: async (c) => {
        let kx = c.x + c.dir * 250; for (let i = 0; i < 5 && (lampAt(kx) || lampAt(kx - c.dir * 120, 60)); i++) kx += c.dir * 40;
        const bx = kx - c.dir * 120, kid = actor('tn_kid2', kx, 438, hG() * 0.97), ball = actor('tn_ball', kx - c.dir * 46, 444, 24, { z: 470 });
        ZF = c.x; calm();
        const L1 = S.LANES[1], coming = (v) => v.li === 1 && !v.noEZ && (L1.dir > 0 ? v.x < bx + 30 && v.x + v.w > ZB.x0 + 20 : v.x + v.w > bx - 30 && v.x < ZB.x1 - 20);
        await wait(500); await until(() => !S.CARS.some(coming), 9000);                                     // der Ball rollt erst, wenn kein Auto mehr an der Stelle vorbeikommt (sonst führe es durch den Ball)
        ball.style.transition = 'left 1.2s ease-out, top 1.2s ease-out, rotate 1.2s ease-out'; ball.style.left = bx - 12 + 'px'; ball.style.top = 470 - 24 + 'px'; ball.style.rotate = -c.dir * 540 + 'deg';
        await say(top(kid), 'Oh nein, mein Ball!');
        await choose([{ h: pic('tn_ball', '🏃', 'Nachrennen'), no: 'Stopp. Ich renne nie auf die Strasse.' }, { h: me('👀', 'Warten und schauen'), ok: 1 }]);
        await walk(bx + c.dir * 4, S.BY1); S.dogStay = true; G.face = c.dir;
        fx('👀', G.x, G.y - hG() - 40, F, 1); await wait(1500); await clear(bx, 560);
        await say('g', 'Ich warte und schaue. Jetzt ist frei.');
        ball.style.transition = 'opacity .3s'; await step(bx + c.dir * 4, 462); ball.style.opacity = '0'; await wait(300); await step(bx + c.dir * 4, S.BY1);
        S.dogStay = false; await walk(kx - c.dir * 74, 438); G.face = c.dir;
        ball.style.left = kx - c.dir * 40 - 12 + 'px'; ball.style.top = 438 - 24 + 'px'; ball.style.zIndex = 439; ball.style.rotate = '0deg'; ball.style.opacity = '1';
        await say(top(kid), 'Danke für den Ball!'); fx('💛', kx, 438 - hG(), F, 2); await wait(700);
      },
    },
    wallet: {
      ok: (c) => c.inB && c.seg === 1 && Math.abs(S.DOOR.police - c.x) < 1500 && Math.abs(S.DOOR.police - c.x) > 300,
      run: async (c) => {
        const wx = offLamp(c.x + c.dir * 130, c.dir, 60), w = actor('tn_wallet', wx, 442, 27);
        await wait(400); fx('✨', wx, 420, F, 2); await say('g', 'Da liegt ein Portemonnaie.');
        await choose([{ h: pic('tn_wallet', '🎒', 'Behalten'), no: 'Das gehört nicht mir.' }, { h: pic('tn_h_police', '➡️', 'Zur Polizei bringen'), ok: 1 }]);
        await walk(wx - c.dir * 26, 438); G.face = c.dir; await wait(250); w.style.opacity = '0'; const cw = carry('tn_wallet', 21); sfx('stoff'); await wait(450);   // sie hebt es auf und trägt es in der Hand
        const px = offLamp(S.DOOR.police - 6, 1, 78), ph = hAd(430, 0.97);                                  // die Polizistin steht nicht hinter der Laterne
        await walk(px + 76, 434); G.face = -1;
        const pol = actor('tn_ev_police', px, 430, ph); await wait(600);
        const g = say('g', 'Das habe ich gefunden.'); await wait(900); const we = await give(cw, px + ph * 0.13, 430 - ph * 0.44); await g;   // sie gibt es der Polizistin
        await say(top(pol), 'Danke! Das war ehrlich von dir.'); fx('💙', px, 430 - hAd(430), F, 2); await wait(700); await Promise.all([gone(pol), gone(we)]);
      },
    },
    child: {
      ok: (c) => c.inB && Math.abs(S.DOOR.shop - c.x) < 1300 && Math.abs(S.DOOR.shop - c.x) > 260,
      run: async (c) => {
        const d = S.DOOR.shop, side = c.x > d ? 1 : -1, kx = d + side * 170, kid = actor('tn_ev_child', kx, 438, hG() * 0.62);
        fx('💧', kx, 438 - hG() * 0.6, F, 2); await walk(kx + side * 82, 436); G.face = -side;
        await say(top(kid), 'Ich finde meine Mama nicht.');
        await choose([{ h: pic('st_home', '🏠', 'Mit nach Hause nehmen'), no: 'Nein. Wir fragen im Laden.' }, { h: me('👋', 'Weitergehen'), no: 'Das Kind braucht Hilfe.' }, { h: pic('tn_h_shop', '➡️', 'In den Laden gehen'), ok: 1 }]);
        await say('g', 'Komm, wir gehen in den Laden. Dort hilft man uns.');
        const a = slide(kid, d + side * 34, 434, 80); await walk(d + side * 96, 436); await a; G.face = -side;
        const mom = actor('tn_ev_woman', d - side * 22, 430, hAd(430, 0.95), side > 0 ? {} : { flip: 1 }); S.bell(784, 0.025, 0.4); await wait(800);
        await say(top(mom), 'Da bist du ja! Danke für deine Hilfe.'); fx('💗', d, 430 - hAd(430), F, 3); await wait(800); await Promise.all([gone(mom), gone(kid)]);
      },
    },
    fall: {
      car: 1, ok: (c) => c.inB && !WINTER && !!MAN.tn_p1_0,
      run: async (c) => {
        const fxp = offLamp(c.x + c.dir * 250, c.dir), man = actor('tn_ev_fall', fxp, 446, hG() * 0.62, c.dir > 0 ? {} : { flip: 1 });
        await wait(500); await say('g', 'Oh! Der Velofahrer ist gestürzt.');
        await choose([{ h: me('👋', 'Weitergehen'), no: 'Er braucht Hilfe.' }, { h: pic('tn_p1_0', '🙋', 'Einen Erwachsenen holen'), ok: 1 }]);
        const ds = Object.values(S.DOOR).concat(NB).filter((x) => S.segOf(x) === c.seg && Math.abs(x - fxp) > 200), dx = ds.reduce((a, b) => (Math.abs(b - fxp) < Math.abs(a - fxp) ? b : a), ds[0]);
        const ad = walker('tn_p1', clamp(dx, camX + 30, camX + 994), 432), go = ad.go(fxp - c.dir * 150);
        G.face = ad.x > G.x ? 1 : -1; await say('g', 'Bitte helfen Sie! Da ist jemand gestürzt.'); await go;
        const amb = await carCome('tn_car_amb', 420, 0.5, fxp + 20); sfx('martinshorn', { d: 2.6 });
        await toast('Der Krankenwagen hat die Nummer 144.'); await gone(man); amb.evStop = null; await ad.out(); await wait(600);
      },
    },
    tourist: {
      ok: (c) => c.inB && !WINTER && c.seg === 0 && c.x > 2600 && c.x < 4400,
      run: async (c) => {
        const tx = offLamp(c.x + c.dir * 215, c.dir), t = actor('tn_ev_tourist', tx, 438, hAd(438, 0.98));
        await walk(tx - c.dir * 120, 436); G.face = c.dir; await say(top(t), 'Excuse me. Where is the school?');
        await choose([{ h: '<b class="ev-arr">⬅️</b><u>left</u>', no: 'No. The school is not there.' }, { h: '<b class="ev-arr">➡️</b><u>right</u>', ok: 1 }]);
        await say('g', 'Go right. The school is there.'); await say(top(t), 'Thank you very much!');
        slide(t, tx + 420, 438, 110).then(() => gone(t)); await wait(1500);
      },
    },
    bags: {
      ok: (c) => c.inB && !!MAN[S.nm('tn_nb_lady')] && (!WINTER || !!MAN.tn_nb_lady_w) && NB.some((x) => S.segOf(x) === c.seg && Math.abs(x - (c.x + c.dir * 220)) < 900 && Math.abs(x - (c.x + c.dir * 220)) > 150),
      run: async (c) => {
        const lx = offLamp(c.x + c.dir * 220, c.dir), home = NB.filter((x) => S.segOf(x) === c.seg && Math.abs(x - lx) > 150).reduce((a, b) => (Math.abs(b - lx) < Math.abs(a - lx) ? b : a)), lady = actor('tn_nb_lady', lx, 438, hAd(438, 0.9));
        const bh = hAd(438, 0.9) * 0.34, b3x = lx - c.dir * 58, b3 = MAN.tn_ev_bag ? actor('tn_ev_bag', b3x, 441, bh, { z: 442 }) : null;   // die dritte Tasche steht am Boden: die schafft sie nicht mehr
        await walk(lx - c.dir * 118, 436); G.face = c.dir; await say(top(lady), 'Uff, die Taschen sind schwer.');
        const i = await choose([{ h: pic('tn_nb_lady', '🤝', 'Tragen helfen'), ok: 1 }, { h: me('👟', 'Weitergehen'), ok: 1 }]);
        if (i === 0) {
          await say('g', 'Ich helfe Ihnen tragen.'); const sd = home > lx ? 1 : -1; let cb = null;
          if (b3) { await walk(b3x - c.dir * 26, 438); G.face = c.dir; await wait(250); b3.style.opacity = '0'; cb = carry('tn_ev_bag', bh * 0.92, { hang: 1, dx: 0.17 }); sfx('stoff'); await wait(400); }   // sie nimmt die Tasche in die Hand
          if (Math.sign(G.x - lx) === sd) { await walk(G.x, S.BY1); G.face = -sd; }                         // steht sie der Nachbarin im Weg, macht sie zuerst Platz
          const a = slide(lady, home - sd * 10, 426, 105); await wait(Math.sign(G.x - lx) === sd ? 1500 : 500); await walk(home - sd * 104, 438); await a; G.face = sd;
          let be = null; if (cb) be = await give(cb, home - sd * 58, 437);                              // vor der Türe stellt sie die Tasche ab
          await say(top(lady), 'Danke, du bist lieb!'); fx('💗', home, 432 - hAd(432), F, 3); await wait(700);
          await Promise.all([gone(lady)].concat(be ? [gone(be)] : []));
        } else { await wait(500); await Promise.all([gone(lady)].concat(b3 ? [gone(b3)] : [])); }
      },
    },
    poop: {
      ok: (c) => c.inB && D.f === F && !!bin(c),
      run: async (c) => {
        const px = D.x - D.face * 34 * S.SC(D.y) / 0.9, p = $('div', 'ev-poop ev-act', FL); p.textContent = '💩'; p.style.left = px + 'px'; p.style.top = D.y + 'px'; actors.push(p);
        await wait(600); await say('g', 'Der Hund hat ein Häufchen gemacht.');
        await choose([{ h: me('👟', 'Weitergehen'), no: 'Das Häufchen muss weg.' }, { h: pic('tn_poop', '🗑️', 'Säckli und Kübel'), ok: 1 }]);
        const side = G.x > px ? 1 : -1; await walk(px + side * 30, clamp(D.y, S.BY0, S.BY1)); G.face = -side; await wait(350);
        p.remove(); const bag = carry('tn_poop', 21, { hang: 1 }); sfx('papier');                // das Säckli bleibt in ihrer Hand, bis sie beim Kübel ist
        lgToast('Säckli nehmen und in den Kübel damit.', 4200); await wait(900);
        const b = bin(c); await walk(b + (G.x > b ? 42 : -42), 438); G.face = G.x > b ? -1 : 1; await wait(200);
        const be = await give(bag, b, 412 - 52, 450); be.style.opacity = '0'; sfx('eimer', { v: 0.6 }); fx('✨', b, 400, F, 2); await wait(900);
      },
    },
  };
  // Abfallkübel am hinteren Trottoir in der Nähe
  function bin(c) {
    const xs = [].concat(SPR.tn_bin || [], SPR.tn_bin_w || []).filter((d) => d.isConnected && d.base.t + d.base.h < 460).map((d) => d.base.l + parseFloat(d.style.width) / 2).filter((x) => S.segOf(x) === c.seg && Math.abs(x - c.x) < 1300);
    return xs.length ? xs.reduce((a, b) => (Math.abs(b - c.x) < Math.abs(a - c.x) ? b : a)) : 0;
  }

  const ctx = () => {
    const side = S.sideOf(G.y), seg = S.segOf(G.x), dir = G.face >= 0 ? 1 : -1, a = S.BSEG[seg][0] + 420, e = S.BSEG[seg][1] - 420;
    const near = S.XS.some((c) => G.x + dir * 250 > c.x0 - 430 && G.x < c.x1 + 430 && G.x + dir * 250 < c.x1 + 430 && G.x > c.x0 - 430) || S.XS.some((c) => Math.abs(G.x + dir * 250 - (c.x0 + c.x1) / 2) < 480);
    const d = S.dest ? S.dest() : null;
    return { x: G.x, side, seg, dir, dest: d && Math.abs(d.x - G.x) > 60 ? d : null, inB: side === 'b' && G.x > a && G.x < e && G.x + dir * 300 > a && G.x + dir * 300 < e && !near };
  };
  function cleanup() {
    ZF = null; CARRY.length = 0; actors.splice(0).forEach((e) => e.remove()); walkers.splice(0).forEach((p) => p.el.remove()); S.EZ.length = 0; S.dogStay = false; S.CARS.forEach((c) => { c.noEZ = false; }); S.CARS.forEach((c) => { c.evStop = null; });
    cardsEl.classList.remove('on'); cardsEl.innerHTML = ''; if (sayEl) { sayEl.remove(); sayEl = null; } shield.classList.remove('on');
    girl.style.opacity = dog.style.opacity = ''; girl.style.transition = dog.style.transition = ''; fade.classList.remove('on'); RUN = null; window.EVON = false;
  }
  async function run(id, c) {
    if (RUN || !EV[id]) return false; RUN = id; window.EVON = true; shield.classList.add('on'); c = c || ctx();
    const back = S.snap(), far = Math.hypot(G.tx - G.x, G.ty - G.y) > 60;                             // wohin sie gerade wollte
    S.halt(); calm(); S.EZ.push(ZA, ZB);
    try { await EV[id].run(c); if (!EV[id].quiet) { LOG.seen[id] = { d: dayNo(), n: ((LOG.seen[id] || {}).n || 0) + 1 }; LOG.last = Date.now(); keep(); } }   // quiet: kein Erlebnis im engeren Sinn (Bus), zählt nicht mit
    catch (e) { console.error('Erlebnis', id, e); }
    const busy = G.busy; cleanup(); if (busy) G.busy = false;
    if (G.f === F && far && !c.stay) back();
    else if (G.f === F && c.after) c.after();                              // danach geht sie weiter, wohin sie wollte
    return true;
  }

  // ----- Wann kommt eines? Pro Besuch der Strasse höchstens eines, frühestens drei Minuten nach dem letzten, jedes höchstens einmal am Tag
  let plan = null, walked = 0, lastX = null, lastTick = 0;
  function pickEv(c) {
    const ids = Object.keys(EV).filter((id) => EV[id].ok(c) && !(LOG.seen[id] && LOG.seen[id].d === dayNo())); if (!ids.length) return null;
    const w = ids.map((id) => (LOG.seen[id] ? 1 : 3)); let r = Math.random() * w.reduce((a, b) => a + b, 0);
    for (let i = 0; i < ids.length; i++) { r -= w[i]; if (r <= 0) return ids[i]; } return ids[0];
  }
  S.TK.push((dt) => {
    stepWalkers(dt); if (CARRY.length && G.f === F) CARRY.forEach(place);
    const now = performance.now();
    if (now - lastTick > 1500) {                                       // sie ist neu auf die Strasse gekommen
      walked = 0; lastX = G.x; if (!LOG.first) { LOG.first = dayNo(); keep(); }
      const never = !Object.keys(LOG.seen).length;
      plan = !window.EVOFF && !localStorage.getItem('tha_evoff') && Date.now() - (LOG.last || 0) > 180000 && (never || Math.random() < 0.7) ? { after: 250 + Math.random() * 700 } : null;
    }
    lastTick = now; if (RUN) { if (G.f === F) calm(); return; }
    const d = Math.abs(G.x - lastX); if (d < 200) walked += d; lastX = G.x;
    if (!plan || !S.free() || (typeof XO !== 'undefined' && XO) || Math.hypot(G.tx - G.x, G.ty - G.y) < 200) return;   // nur mitten im Gehen
    const c = ctx(); if (!c.inB) return;
    if (d < 200) plan.on = (plan.on || 0) + d;                         // es zählt nur der Weg, auf dem etwas passieren kann (hinten, weg von den Übergängen)
    if (plan.on < plan.after) return;
    const id = pickEv(c); if (id) { plan = null; run(id, c); }
  });

  // ----- Zu Hause erzählen: nach dem Erlebnis mit dem Fremden wartet bei Mama eine kleine Blase
  if (typeof NPC !== 'undefined' && NPC.mom && NPC.mom.el) {
    const n = NPC.mom, tell = $('div', 'ev-tell', floors[n.f]); tell.textContent = '🚗'; tell.dataset.act = 'evtell'; let told = false;
    const mx = () => parseFloat(n.el.style.left) + n.el.offsetWidth / 2;
    setInterval(() => { const on = !!LOG.tell && !told && !(typeof NIGHT !== 'undefined' && NIGHT); tell.style.display = on ? 'flex' : 'none'; if (on) { tell.style.left = mx() + 96 + 'px'; tell.style.top = WALL + 40 - n.h - 30 + 'px'; tell.dataset.x = mx(); } }, 500);
    ACT.evtell = () => {
      if (told || !LOG.tell) return; const x = mx();
      walkTo(x - 185, 690, async () => {
        told = true; G.face = 1; shield.classList.add('on');
        try { await say('g', 'Mama, ein Fremder wollte mich mitnehmen.', floors[n.f]); await say({ x, y: WALL + 40 - n.h - 10 }, 'Gut, dass du es mir erzählst. Du hast es richtig gemacht.', floors[n.f]); fx('💗', x, WALL - n.h + 60, n.f, 3); LOG.tell = 0; keep(); }
        finally { shield.classList.remove('on'); told = false; }
      });
    };
  }
  window.__x29 = { EV, run: (id, c) => run(id, c), kit: { say, walk, wait, until, carCome, drv, top }, ctx, cand: () => { const c = ctx(); return Object.keys(EV).filter((id) => EV[id].ok(c)); }, pickEv: () => pickEv(ctx()), state: () => ({ run: RUN, plan, walked: Math.round(walked), log: LOG, cards: [...cardsEl.querySelectorAll('.ev-card')].map((b) => b.textContent), say: sayEl ? sayEl.textContent : '' }), pick: (i) => { const b = cardsEl.querySelectorAll('.ev-card')[i]; if (b) b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); } };
})();
