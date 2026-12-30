'use strict';
/* Der grosse Garten (Daniel 19.12.2026: "nicht alles so zusammengedrückt, wirklich sehr viel Platz", dazu neue Garten-Ecken).
   Der Garten ist 10 statt 3 Bilder breit (game.js: GW, LAY; alle Stellen: /mnt/project-files/garten/garten_breit.py).
   Diese Datei: gemeinsamer Kern für die neuen Ecken und das Trampolin.
     extra66.js  Ententeich (Füttern, Verstecken zählen, Frosch-Merkspiel)
     extra67.js  Hasenstall (was darf ein Kaninchen fressen, streicheln)
     extra68.js  Gewächshaus (säen, giessen, wachsen lassen, ernten)
   Regeln aus dem Spiel: Lernen = ruhiger Klang ohne Stern (doneCalm), Alltags-Arbeit = Stern (lgStar).
   Alle Sätze stehen in T (eine Tabelle pro Datei), damit eine andere Sprache nur die Tabelle tauscht.
   Stand im Speicher: thpa_gk. Bilder: gk_* (process_gk.py). Haken: window.__gk. */
Object.assign(MAN, {"gk_staw":{"w":1038,"h":420,"box":[0,0,1038,420]},"gk_tramp":{"w":1008,"h":420,"box":[0,0,1008,420]},"gk_klatka":{"w":881,"h":520,"box":[0,0,881,520]},"gk_szklarnia":{"w":602,"h":700,"box":[0,0,602,700]},"gk_kaczka":{"w":348,"h":300,"box":[0,0,348,300]},"gk_kaczatko":{"w":250,"h":215,"box":[0,0,250,215]},"gk_zaba":{"w":245,"h":258,"box":[0,0,245,258]},"gk_lisc":{"w":360,"h":152,"box":[0,0,360,152]},"gk_krolik1":{"w":210,"h":360,"box":[0,0,210,360]},"gk_krolik2":{"w":339,"h":360,"box":[0,0,339,360]},"gk_krolik3":{"w":219,"h":360,"box":[0,0,219,360]},"gk_kosz":{"w":333,"h":360,"box":[0,0,333,360]},"gk_marchew":{"w":247,"h":360,"box":[0,0,247,360]},"gk_salata":{"w":275,"h":360,"box":[0,0,275,360]},"gk_pomidor":{"w":238,"h":360,"box":[0,0,238,360]},"gk_truskawka":{"w":275,"h":360,"box":[0,0,275,360]},"gk_dynia":{"w":304,"h":360,"box":[0,0,304,360]},"gk_slonecznik":{"w":217,"h":360,"box":[0,0,217,360]},"gk_kielek":{"w":189,"h":201,"box":[0,0,189,201]},"gk_mloda":{"w":316,"h":360,"box":[0,0,316,360]},"gk_staw_w":{"w":1022,"h":420,"box":[0,0,1022,420]},"gk_tramp_w":{"w":962,"h":420,"box":[0,0,962,420]},"gk_klatka_w":{"w":872,"h":520,"box":[0,0,872,520]},"gk_szklarnia_w":{"w":619,"h":700,"box":[0,0,619,700]}});
(function () {
  const GHX = window.__gh;
  if (!GHX || !GHX.kit || typeof GW === 'undefined' || GW < PW * 10 || !MAN.gk_staw) { console.warn('Garten: Kern fehlt'); return; }
  const K = window.__gk = {};
  const WIN = typeof WINTER !== 'undefined' && WINTER, W_ = WIN ? '_w' : '';
  K.WIN = WIN; K.X = { staw: 11300, tramp: 13100, klatka: 16300, szklarnia: 16900 };
  let S = {}; try { S = JSON.parse(localStorage.getItem('thpa_gk') || '{}') || {}; } catch (_) {}
  S.inv = S.inv || {}; K.S = S; K.keep = () => { try { localStorage.setItem('thpa_gk', JSON.stringify(S)); } catch (_) {} };
  K.css = (s) => { const st = document.createElement('style'); st.textContent = s; document.head.appendChild(st); };
  K.free = () => GHX.free() && !window.EVON;
  K.say = (t) => { if (typeof voPlay === 'function') voPlay(t); };
  K.wig = (el, c, ms) => { el.classList.remove(c); void el.offsetWidth; el.classList.add(c); if (ms) setTimeout(() => el.classList.remove(c), ms); };
  K.rnd = (a, b) => a + Math.random() * (b - a);
  K.pick = (a) => a[Math.floor(Math.random() * a.length)];
  K.shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  K.today = () => { const d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };
  /* weiche Klänge (Klang-Regel: ruhig, nie schrill) */
  K.plop = (f) => { if (!AC) return; if (sfx('plopp', { r: Math.max(0.75, Math.min(1.4, 0.75 + (f || 520) / 1500)) })) return; const t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(f || 520, t); o.frequency.exponentialRampToValueAtTime((f || 520) * 0.45, t + 0.16); g.gain.setValueAtTime(0.1, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.2); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + 0.22); };
  K.boing = (f0, f1, d) => { if (!AC) return; if (sfx(f0 >= 240 || f1 >= 480 ? 'hopp' : 'trampolin')) return; const t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + d); g.gain.setValueAtTime(0.09, t); g.gain.exponentialRampToValueAtTime(0.001, t + d + 0.05); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d + 0.06); };
  K.quack = (hi) => sfx('ente', { r: hi ? 1.25 : 1 });
  K.munch = () => sfx('hase');
  K.good = () => { tone(659, 0.3, 'sine', 0.06); tone(988, 0.45, 'sine', 0.05, 0.14); };
  K.nope = () => { tone(294, 0.22, 'sine', 0.06); tone(247, 0.3, 'sine', 0.05, 0.16); };

  /* ----- Nahansicht mit Satz-Zeile und runden Knöpfen ----- */
  const { GV, tap } = GHX.kit; K.tap = tap;
  K.view = (name, bg) => {
    const V = GV(name, bg);
    V.begin = () => { const me = V.reset(); V.msg = $('div', 'gk-msg', V.st); V.bar = $('div', 'gk-bar', V.st); return me; };
    V.fit = () => { const m = V.msg; if (!m) return; m.classList.remove('two'); m.style.fontSize = ''; let f = 27; while (m.offsetHeight > 66 && f > 22) { f--; m.style.fontSize = f + 'px'; } m.classList.toggle('two', m.offsetHeight > 66); };   /* lange Sätze: kleinere Schrift, sonst verdecken die Karten die zweite Zeile */
    V.tell = (t) => { if (!V.msg) return; if (V.msg.textContent === t) { if (typeof voSag === 'function') voSag(t, V.msg); return; } V.msg.textContent = t; V.fit(); K.wig(V.msg, 'in'); };
    V.btn = (ic, fn, cls) => { const b = $('div', 'gk-btn ' + (cls || ''), V.bar); b.textContent = ic; tap(b, () => fn(b)); return b; };
    V.img = (n, x, y, h, cls) => { const m = MAN[n], w = h * m.w / m.h, e = $('img', 'gk-i ' + (cls || ''), V.st); e.src = 'img/' + n + '.webp'; e.alt = ''; e.draggable = false; e.style.cssText = `left:${x - w / 2}px;top:${y - h}px;width:${w}px;height:${h}px`; e.w = w; e.h = h; e.cx = x; e.by = y; return e; };
    V.put = (e, x, y) => { e.cx = x; e.by = y; e.style.left = x - e.w / 2 + 'px'; e.style.top = y - e.h + 'px'; };
    V.fx = (ch, x, y, n) => { for (let i = 0; i < (n || 1); i++) setTimeout(() => { if (!V.st.isConnected) return; const e = $('div', 'gk-fx', V.st); e.textContent = ch; e.style.left = x - 20 + (n > 1 ? K.rnd(-46, 46) : 0) + 'px'; e.style.top = y + 'px'; setTimeout(() => e.remove(), 1300); }, i * 150); };
    V.pt = (e) => { const r = V.v.getBoundingClientRect(), k = r.width / 1024 || 1; return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k }; };
    return V;
  };
  K.opener = (V, start, dx) => (x) => walkTo(x + (dx == null ? -60 : dx), 700, () => { if (!K.free() || G.f !== 0) return; G.face = 1; V.open(x, start); });
  /* Stern für eine Alltags-Arbeit, höchstens n Mal am Tag pro Ecke (sonst wird die Ecke zur Sternen-Maschine) */
  K.star = (key, perDay, text) => {
    const d = K.today(), o = S.st = S.st || {}; if (!o[key] || o[key][0] !== d) o[key] = [d, 0];
    if (o[key][1] >= perDay) { if (typeof doneCalm === 'function') doneCalm(); return false; }
    o[key][1]++; K.keep(); if (typeof lgStar === 'function') lgStar(1); if (text) lgToast(text + ' +1 ⭐', 3800); return true;
  };

  /* ----- Im grossen Garten rennt sie, wenn der Weg weit ist (sonst dauert es von der Türe bis zum Gewächshaus zu lange) ----- */
  let ran = false;
  setInterval(() => {
    const inG = G.f === 0 && (G.x > WW || G.tx > WW) && !G.sit && !G.use && !(typeof XO !== 'undefined' && XO);
    if (inG) { const d = Math.abs(G.tx - G.x), v = d > 1500 ? 2.6 : d > 520 ? 1.9 : 1; if (v > 1 || ran) { G.spd = v; ran = v > 1; } }
    else if (ran) { G.spd = 1; ran = false; }
  }, 120);

  /* ----- Die neuen Ecken stehen im Garten ----- */
  K.pond = sp(0, 'gk_staw' + W_, K.X.staw, 694, 228, { act: 'gkstaw', z: 3 });
  if (typeof GLOWY !== 'undefined') GLOWY.push([K.X.staw - 340, K.X.staw + 340]);
  /* Neustart mitten vor dem Teich: sie steht vorne am Ufer, nicht im Wasser */
  if (G.f === 0 && !G.busy && Math.abs(G.x - K.X.staw) < 340 && G.y < 700) G.y = G.ty = 700;
  K.tramp = sp(0, 'gk_tramp' + W_, K.X.tramp, 692, 150, { act: 'gktramp', z: 560 });
  K.hutch = sp(0, 'gk_klatka' + W_, K.X.klatka, WALL + 42, 250, { act: 'gkkroliki' });
  K.green = sp(0, 'gk_szklarnia' + W_, K.X.szklarnia, WALL + 44, 400, { act: 'gkszklarnia' });
  ['gkstaw', 'gkkroliki', 'gkszklarnia'].forEach((a) => { if (!ACT[a]) ACT[a] = (x) => walkTo(x - 60, 700); });   /* bis die eigene Datei geladen ist */

  /* ===================== Trampolin ===================== */
  /* Antippen: sie springt. Noch einmal antippen: Salto. Die Zahl über ihr zählt die Sprünge (ohne Stimme, sonst redet sie pausenlos). */
  {
    const TX = K.X.tramp, TY = 588; let TJ = null;
    const cnt = $('div', 'gk-cnt', floors[0]); cnt.dataset.novo = 1; cnt.style.left = TX - 60 + 'px';
    const stop = () => { if (!TJ) return; TJ.on = false; TJ = null; gin.style.translate = ''; gin.style.rotate = ''; cnt.classList.remove('on'); K.tramp.style.translate = ''; if (window.__po) window.__po.air(false); if (D.goal && D.goal.tag === 'tr') D.goal = null; };
    ACT.gktramp = () => {
      if (TJ && TJ.on) { TJ.flip = true; return; }
      walkTo(TX - 230, 700, () => {
        if (!K.free() || G.f !== 0) return;
        G.busy = true; const x0 = G.x, y0 = G.y, t0 = performance.now(); K.boing(200, 460, 0.28); G.face = 1; D.goal = { x: TX - 262, y: 716, tag: 'tr' };   /* der Hund schaut von unten zu */
        (function up(now) {                                        /* mit einem Satz hinauf auf das Tuch */
          const p = Math.min(1, (now - t0) / 520); G.x = G.tx = x0 + (TX - x0) * p; G.y = G.ty = y0 + (TY - y0) * p; gin.style.translate = `0 ${-Math.sin(p * Math.PI) * 150}px`; if (window.__po) window.__po.air(p > 0.12 && p < 0.88);
          if (p < 1) return requestAnimationFrame(up);
          G.busy = false; gin.style.translate = ''; TJ = { on: true, t0: performance.now(), n: 0, flip: false, fs: -1, c: 0 }; cnt.textContent = ''; cnt.classList.add('on'); requestAnimationFrame(st);
        })(t0);
      });
    };
    function st(now) {
      const J = TJ; if (!J || !J.on) return;
      if (G.f !== 0 || Math.abs(G.x - TX) > 4 || Math.abs(G.y - TY) > 4 || G.sit || G.use || (typeof XO !== 'undefined' && XO)) { stop(); return; }
      const per = 780, k = (now - J.t0) / per, ph = k % 1, j = Math.floor(k);
      if (j !== J.n) {
        J.n = j; J.c++; K.boing(160, 380 + Math.min(4, j) * 28, 0.22); cnt.textContent = J.c; K.wig(cnt, 'pop');
        if (J.flip) { J.fs = j; J.flip = false; fx('🤸', G.x, 150, 0, 1); }
        if (j % 3 === 2) D.hop = 1;
        if (J.c === 20) { fx('🎉', G.x, 160, 0, 3); if (K.note) K.note('tramp'); if (typeof doneCalm === 'function') doneCalm(); }
      }
      const amp = Math.min(170, 80 + j * 20) * (J.fs === j ? 1.3 : 1), s = Math.sin(ph * Math.PI); if (window.__po) window.__po.air(ph > 0.14 && ph < 0.86);
      const fl = J.fs === j, a = fl ? ph * 6.2832 : 0, hh = 168 * (parseFloat(gin.style.scale) || 1);      /* Salto um die Körpermitte, nicht um die Füsse: Drehung plus Ausgleich im Versatz (transform selbst gehört der Atem-Animation) */
      gin.style.translate = `${(-hh * Math.sin(a)).toFixed(1)}px ${(-s * amp - hh * (1 - Math.cos(a))).toFixed(1)}px`; gin.style.rotate = fl ? `${ph * 360}deg` : '';
      K.tramp.style.translate = `0 ${ph < 0.08 || ph > 0.92 ? 5 : 0}px`;      /* das Tuch gibt beim Landen kurz nach */
      requestAnimationFrame(st);
    }
    { const w0 = walkTo; walkTo = function (x, y, then) { if (TJ && TJ.on && !G.busy) { stop(); G.y = G.ty = 700; } return w0(x, y, then); }; }
    /* Neustart, während sie auf dem Trampolin stand: sie steht daneben */
    if (G.f === 0 && Math.abs(G.x - TX) < 150 && G.y < 640) { G.x = G.tx = TX - 230; G.y = G.ty = 700; }
    K.trampState = () => TJ;
  }

  K.css(`
.gk-msg{position:absolute;left:50%;top:14px;transform:translateX(-50%);max-width:800px;width:max-content;z-index:30;background:#fff8e2;border:4px solid #e9b949;border-radius:28px;padding:10px 24px;font-size:27px;font-weight:700;color:#7a1e55;text-align:center;box-shadow:0 6px 18px rgba(0,0,0,.25);pointer-events:none}
.gk-msg:empty{display:none}
.gk-msg.two{top:4px;padding:5px 24px;line-height:1.14}
.gk-msg.in{animation:gkin .35s ease-out 1}
@keyframes gkin{from{transform:translateX(-50%) scale(.9);opacity:.3}to{transform:translateX(-50%) scale(1);opacity:1}}
.gk-bar{position:absolute;right:108px;bottom:16px;display:flex;gap:14px;z-index:31}
.gk-btn{width:84px;height:84px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#ffe9a8 60%,#f4c95a);border:4px solid #fff;box-shadow:0 5px 14px rgba(0,0,0,.3);font-size:46px;line-height:84px;text-align:center;cursor:pointer;transition:transform .15s}
.gk-btn:active{transform:scale(.92)}
.gk-btn.sel{box-shadow:0 0 0 5px #ff7fb5,0 5px 14px rgba(0,0,0,.3)}
.gk-btn.off{display:none}
.gk-i{position:absolute;display:block;user-select:none;-webkit-user-select:none;-webkit-user-drag:none;pointer-events:none}
.gk-i.tap{pointer-events:auto;cursor:pointer}
.gk-fx{position:absolute;font-size:44px;pointer-events:none;z-index:40;animation:gkup 1.25s ease-out forwards}
@keyframes gkup{from{transform:translateY(0) scale(.6);opacity:0}20%{opacity:1;transform:translateY(-14px) scale(1.1)}to{transform:translateY(-110px) scale(1);opacity:0}}
.gk-cnt{position:absolute;top:44px;width:120px;text-align:center;font-size:76px;font-weight:800;color:#fff;-webkit-text-stroke:5px #e2569a;paint-order:stroke fill;text-shadow:0 4px 10px rgba(0,0,0,.25);pointer-events:none;z-index:900;opacity:0;transition:opacity .3s}
.gk-cnt.on{opacity:1}
.gk-cnt.pop{animation:gkpop .3s ease-out 1}
@keyframes gkpop{from{transform:scale(1.5)}to{transform:scale(1)}}
.gk-num{position:absolute;left:0;right:0;bottom:116px;display:flex;justify-content:center;gap:12px;z-index:32}
.gk-num div{width:74px;height:74px;border-radius:20px;background:#fff;border:4px solid #e9b949;font-size:42px;font-weight:800;line-height:66px;text-align:center;color:#7a1e55;box-shadow:0 4px 10px rgba(0,0,0,.25);cursor:pointer}
.gk-num div.ok{background:#c9f5c0;border-color:#49b34a}
.gk-num div.no{animation:fvno .42s ease-in-out 1;background:#ffd9d9}
`);
})();
