'use strict';
/* Die Villa (Abenteuer-Fassung, Daniel 18.12.2026: "baue die Villa, dass es ein unendlicher Spass ist").
   Neue Stockwerke hängen am Lift. Jedes hat fünf Bilder wie die Wohn-Stockwerke: zwei Zimmer links, in der Mitte der gleiche Lift wie im Haus, zwei Zimmer rechts.
   Etagen-Nummern (fest, wegen dem Spielstand): 32 Glamour-Suite (extra62.js), 33 Dachterrasse (extra63.js), 34 Spass-Keller (extra64.js), 35 bis 41 frei für weitere Villa-Stockwerke.
   Höhe im Haus (lv) bestimmt die Reihenfolge im Lift: -1 Keller, 0 bis 2 die alten Stockwerke, 3 und höher die Villa, 9 das Dach.
   Der Lift fährt zwischen den alten Stockwerken wie bisher (Bild fährt mit). Zu einem Villa-Stockwerk geht die Türe zu, innen zählt die Anzeige die Stockwerke, dann geht sie auf.
   Der Hund fährt mit. Bilder: vl_*.jpg (Zimmer), vl_*.webp (Dinge), aus /home/user/vl/tools/process1.py. Stand im Speicher: thpa_vl. */
Object.assign(MAN, {"vl_heli":{"w":477,"h":420,"box":[0,0,477,420]},"vl_pin":{"w":168,"h":420,"box":[0,0,168,420]},"vl_ball":{"w":332,"h":333,"box":[0,0,332,333]},"vl_popcorn":{"w":305,"h":420,"box":[0,0,305,420]},"vl_p_hase":{"w":228,"h":300,"box":[0,0,228,300]},"vl_p_einhorn":{"w":198,"h":300,"box":[0,0,198,300]},"vl_p_baer":{"w":204,"h":300,"box":[0,0,204,300]},"vl_p_dino":{"w":235,"h":300,"box":[0,0,235,300]},"vl_p_katze":{"w":216,"h":300,"box":[0,0,216,300]},"vl_p_panda":{"w":212,"h":300,"box":[0,0,212,300]},"vl_p_krake":{"w":290,"h":300,"box":[0,0,290,300]},"vl_p_pinguin":{"w":211,"h":300,"box":[0,0,211,300]},"vl_cone":{"w":168,"h":300,"box":[0,0,168,300]},"vl_cup":{"w":365,"h":300,"box":[0,0,365,300]},"vl_scoop":{"w":374,"h":300,"box":[0,0,374,300]},"vl_cherry":{"w":177,"h":300,"box":[0,0,177,300]},"vl_sponge":{"w":213,"h":300,"box":[0,0,213,300]},"vl_shower":{"w":132,"h":300,"box":[0,0,132,300]},"vl_towel":{"w":407,"h":300,"box":[0,0,407,300]},"vl_dryer":{"w":213,"h":300,"box":[0,0,213,300]},"vl_hand":{"w":629,"h":760,"box":[0,0,629,760]}});
(function () {
  const V = window.__vl = {};
  const LV = [
    { f: 32, lv: 3, b: '4', ic: '👑', nm: 'Glamour', name: '👑 4 · Apartament Glamour', lay: ['vl_g0', 'vl_g1', 'p_lift0', 'vl_g2', 'vl_g3'] },
    { f: 33, lv: 9, b: '☀', ic: '☀️', nm: 'Taras', name: '☀️ Taras na dachu', lay: ['vl_d0', 'vl_d1', 'p_lift0', 'vl_d2', 'vl_d3'] },
    { f: 34, lv: -1, b: '-1', ic: '🎳', nm: 'Piwnica zabaw', name: '🎳 -1 · Piwnica zabaw', lay: ['vl_k0', 'vl_k1', 'p_lift0', 'vl_k2', 'vl_k3'] },
  ];
  V.LV = LV; V.F = { gl: 32, da: 33, ke: 34 };
  V.is = (f) => LV.some((l) => l.f === f);
  if (floors.length !== 32 || !MAN.vl_heli) { console.warn('Villa: Stockwerke passen nicht', floors.length); return; }
  V.css = (s) => { const st = document.createElement('style'); st.textContent = s; document.head.appendChild(st); };
  let S = {}; try { S = JSON.parse(localStorage.getItem('thpa_vl') || '{}') || {}; } catch (_) {}
  V.S = S; V.keep = () => { try { localStorage.setItem('thpa_vl', JSON.stringify(S)); } catch (_) {} };

  /* ===== Stockwerke bauen (wie game.js: Bilder nebeneinander, Lift in der Mitte, Wände zwischen den Zimmern) ===== */
  LV.forEach((L) => {
    const fl = $('div', 'floor f' + L.f + ' vl-floor', world); fl.style.top = -L.f * PH + 'px'; fl.style.width = PW * 5 + 'px'; floors[L.f] = fl;
    MAXW[L.f] = PW * 5; FNAME[L.f] = L.name;
    [PW * 2, PW * 3].forEach((x) => { const w = $('div', 'divwall', fl); w.style.left = x + 'px'; });
    L.lay.forEach((n, i) => {
      const p = $('div', 'panel', fl); p.style.left = i * PW + 'px'; const im = $('img', '', p); im.src = 'img/' + n + '.jpg';
      if (n === 'p_lift0') {
        const o = $('img', 'open', p); o.src = 'img/p_lift1.jpg'; fl.liftOpen = o;
        [[386, 75, 380, 525], [762, 300, 82, 145]].forEach(([l, t, w, h]) => { const hs = $('div', 'lifthot', p); hs.style.cssText = `position:absolute;left:${l}px;top:${t}px;width:${w}px;height:${h}px`; hs.dataset.act = 'lift'; });
      }
    });
  });

  /* ===== Lift: Knöpfe für alle Stockwerke, nach Höhe geordnet ===== */
  const ALL = [{ f: 2, lv: 2, b: '3', ic: '🎸', nm: 'Zabawa' }, { f: 1, lv: 1, b: '2', ic: '🛏️', nm: 'Sypialnia' }, { f: 0, lv: 0, b: '1', ic: '🛋️', nm: 'Salon' }].concat(LV);
  const lvOf = (f) => (ALL.find((a) => a.f === f) || { lv: 0 }).lv;
  liftSel.innerHTML = ''; liftSel.classList.add('vl-lift');
  ALL.slice().sort((a, b) => b.lv - a.lv).forEach((a) => {
    const b = $('div', 'lbtn', liftSel); b.dataset.f = a.f; b.innerHTML = `<b>${a.b}</b><span>${a.ic}</span><small>${a.nm}</small>`;
    b.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (liftPick) { tone(880, 0.1, 'square', 0.05); liftPick(a.f); } });
  });
  /* die Fahrt zu einem Villa-Stockwerk: innen im Lift, die Anzeige zählt */
  const cab = $('div', '', stage); cab.id = 'vlcab'; cab.innerHTML = '<div class="vl-cab-in"><div class="vl-cab-arrow"></div><div class="vl-cab-no"></div><div class="vl-cab-nm"></div></div>';
  const cabNo = cab.querySelector('.vl-cab-no'), cabNm = cab.querySelector('.vl-cab-nm'), cabAr = cab.querySelector('.vl-cab-arrow');
  const lab = (lv) => (lv >= 9 ? '☀' : String(lv >= 0 ? lv + 1 : lv));
  rideLift = async function () {
    G.busy = true; const from = floors[G.f];
    from.liftOpen.classList.add('on'); ding(); await wait(750);
    girl.style.transition = dog.style.transition = 'opacity .5s'; G.scale = 0.84; G.ty = G.y = 612; await wait(450);
    girl.style.opacity = dog.style.opacity = 0;
    liftSel.querySelectorAll('.lbtn').forEach((b) => b.classList.toggle('here', +b.dataset.f === G.f)); liftSel.classList.add('on');
    const to = await new Promise((r) => { liftPick = r; }); liftPick = null; liftSel.classList.remove('on');
    if (to !== G.f) {
      from.liftOpen.classList.remove('on'); await wait(800);
      const a = lvOf(G.f), z = lvOf(to);
      if (G.f <= 2 && to <= 2) { const n = Math.abs(to - G.f); tone(180, 0.9 + n * 0.8, 'sine', 0.06); camSpeed = 2.6 / n; camYT = to * PH; await wait(900 + n * 800); }
      else {
        const T = ALL.find((x) => x.f === to) || {}; cabNm.textContent = T.ic + ' ' + T.nm; cabAr.textContent = z > a ? '▲' : '▼';
        /* Anzeige: alle Stockwerke dazwischen der Reihe nach (zum Dach über das höchste Villa-Stockwerk) */
        const lvs = ALL.map((x) => x.lv).filter((l) => (z > a ? l > a && l <= z : l < a && l >= z)).sort((p, q) => (z > a ? p - q : q - p));
        cab.classList.add('on'); tone(180, 0.6 + lvs.length * 0.4, 'sine', 0.06); cabNo.textContent = lab(a); await wait(550);
        for (const l of lvs) { cabNo.textContent = lab(l); tone(660, 0.05, 'sine', 0.03); await wait(420); }
        camY = camYT = to * PH; camX = Math.max(0, Math.min(maxX(to) - 1024, LIFTX - 512));
      }
      G.f = D.f = to; floors[to].appendChild(girl); floors[to].appendChild(dog); D.x = LIFTX - 90; D.y = 640;
      setFloorLabel(); save(); if (typeof tnDog === 'function') tnDog();
      await wait(250); cab.classList.remove('on'); floors[to].liftOpen.classList.add('on'); ding(); await wait(600);
    }
    girl.style.opacity = dog.style.opacity = 1; await wait(450);
    G.scale = 1; G.busy = false; walkTo(LIFTX + 40, 700); const fl = floors[G.f]; setTimeout(() => fl.liftOpen.classList.remove('on'), 900);
  };

  /* ===== Hund: in der Villa ist er zu Hause und läuft mit ===== */
  if (typeof tnDog === 'function') {
    const t0 = tnDog;
    tnDog = function () {
      if (!V.is(G.f)) return t0();
      D.goal = null; dog.style.opacity = 1; if (typeof dhDog !== 'undefined') dhDog.style.opacity = 0;
      if (D.f !== G.f || dog.parentNode !== floors[G.f]) { D.f = G.f; floors[G.f].appendChild(dog); D.x = G.x - 130; D.y = 712; }
      stage.classList.remove('intown');
    };
  }
  /* Spielstand: war sie zuletzt in der Villa, steht sie wieder dort (game.js kennt diese Stockwerke beim Laden noch nicht) */
  /* game.js speichert schon beim Laden (dann noch Stockwerk 0): darum merkt sich die Villa ihren Platz zusätzlich selbst */
  const save0 = save;
  save = function () { save0(); try { if (V.is(G.f)) localStorage.setItem('thpa_vlpos', JSON.stringify({ f: G.f, x: Math.round(G.x), y: Math.round(G.y) })); else localStorage.removeItem('thpa_vlpos'); } catch (_) {} };
  try {
    const s = JSON.parse(localStorage.getItem('thpa_vlpos') || localStorage.getItem('thpa_save') || 'null');
    if (s && V.is(s.f)) {
      G.f = D.f = s.f; G.x = G.tx = Math.max(60, Math.min(maxX(s.f) - 60, s.x)); G.y = G.ty = Math.max(640, Math.min(750, s.y)); D.x = G.x - 170; D.goal = null;
      floors[s.f].appendChild(girl); floors[s.f].appendChild(dog); dog.style.opacity = 1; camY = camYT = s.f * PH; camX = Math.max(0, Math.min(maxX(s.f) - 1024, G.x - 512)); setFloorLabel(); stage.classList.remove('intown');
    }
  } catch (_) {}

  /* ===== Werkzeug für die Stockwerke ===== */
  V.hot = (f, l, t, w, h, act, x, data) => { const d = tnHot(f, l, t, w, h, act, x === undefined ? l + w / 2 : x); if (data) Object.assign(d.dataset, data); return d; };
  /* Sitzplatz: sie geht hin und setzt sich (sx, sy = Mitte und Unterkante der Sitz-Figur, ss = Grösse) */
  V.seat = (f, l, t, w, h, sx, sy, ss, after) => { const d = V.hot(f, l, t, w, h, 'vlsit', sx); d.sx = sx; d.sy = sy; d.ss = ss || 0.86; d.vlAfter = after; return d; };
  ACT.vlsit = (x, el) => walkTo(x, 690, () => { G.sit = el; G.sy = G.y; G.face = 1; fx('💗', x, el.sy - 300, G.f, 1); if (el.vlAfter) el.vlAfter(el); });
  /* Geräusche */
  V.noise = (dur, vol, hp) => {
    if (!AC) return; const n = Math.floor(AC.sampleRate * dur), b = AC.createBuffer(1, n, AC.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const s = AC.createBufferSource(), g = AC.createGain(), fl = AC.createBiquadFilter(); fl.type = 'highpass'; fl.frequency.value = hp || 800; g.gain.value = vol || 0.05; s.buffer = b; s.connect(fl).connect(g).connect(AC.destination); s.start();
  };
  V.clap = (n) => { for (let i = 0; i < (n || 14); i++) setTimeout(() => V.noise(0.06, 0.05 + Math.random() * 0.04, 1500), i * 90 + Math.random() * 60); };
  V.chime = (f, w) => { tone(f, 0.5, 'sine', 0.06, w || 0); tone(f * 2.01, 0.3, 'sine', 0.02, w || 0); };
  V.wig = (el, c, ms) => { el.classList.remove(c); void el.offsetWidth; el.classList.add(c); if (ms) setTimeout(() => el.classList.remove(c), ms); };
  V.star = (key, text) => { if (typeof window.jobPay !== 'function' || window.jobPay(key)) { if (typeof lgStar === 'function') lgStar(); lgToast(text + ' +1 ⭐'); } else lgToast(text); };
  V.free = () => !G.busy && !(typeof XO !== 'undefined' && XO) && !window.EVON;
  /* Bild eines Dings in eine Nahansicht oder ins Stockwerk setzen: Mitte x, Unterkante y, Höhe h */
  V.img = (host, n, x, y, h, cls) => { const m = MAN[n], w = h * m.w / m.h, e = $('img', 'vl-spr ' + (cls || ''), host); e.src = 'img/' + n + '.webp'; e.style.cssText = `left:${x - w / 2}px;top:${y - h}px;width:${w}px;height:${h}px`; e.draggable = false; return e; };
  /* Nahansicht mit eigenem Hintergrund */
  V.view = (id, html) => xView(id, '<div class="vl-vbg"></div>' + html);
  /* Ziehen mit dem Finger: pointerdown auf el, move(x, y) in Bühnen-Punkten, up() */
  V.drag = (el, move, up, down) => {
    el.addEventListener('pointerdown', (e) => {
      e.stopPropagation(); e.preventDefault(); if (down && down() === false) return;
      const r = stage.getBoundingClientRect(), s = r.width / 1024; try { el.setPointerCapture(e.pointerId); } catch (_) {}
      const mv = (ev) => move((ev.clientX - r.left) / s, (ev.clientY - r.top) / s, ev); mv(e);
      const end = () => { el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', end); el.removeEventListener('pointercancel', end); if (up) up(); };
      el.addEventListener('pointermove', mv); el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
    });
  };
  V.tap = (el, fn) => el.addEventListener('pointerdown', (e) => { e.stopPropagation(); fn(e); });

  V.css(`
#liftsel.vl-lift{gap:10px;padding:18px}
#liftsel.vl-lift .lbtn{height:84px;width:330px}
#liftsel.vl-lift .lbtn b{font-size:46px;width:64px}#liftsel.vl-lift .lbtn span{font-size:42px}#liftsel.vl-lift .lbtn small{font-size:26px}
#vlcab{position:absolute;inset:0;z-index:44;opacity:0;pointer-events:none;transition:opacity .45s;background:radial-gradient(ellipse at 50% 35%,#ffe9f3,#f3b4cf 60%,#c9789e);display:flex;align-items:center;justify-content:center}
#vlcab.on{opacity:1;pointer-events:auto}
.vl-cab-in{width:360px;padding:26px 0 30px;border-radius:40px;background:linear-gradient(#3a1631,#22091d);box-shadow:inset 0 0 0 6px #e9b949,0 14px 40px rgba(90,20,60,.5);text-align:center;color:#ffd45a;font-weight:800}
.vl-cab-arrow{font-size:46px;color:#ff6fb4;animation:vlblink .8s infinite alternate}.vl-cab-no{font-size:120px;line-height:1.05;text-shadow:0 0 18px rgba(255,200,60,.8)}.vl-cab-nm{font-size:32px;color:#ffe9f3;margin-top:6px}
@keyframes vlblink{from{opacity:.35}to{opacity:1}}
.vl-vbg{position:absolute;inset:0;background:linear-gradient(#ffe9f3,#ffd0e4)}
.vl-msg{position:absolute;left:50%;top:16px;transform:translateX(-50%);background:#fff8e2;border:4px solid #e9b949;border-radius:26px;padding:10px 24px;font-size:28px;font-weight:800;color:#7a1e55;white-space:nowrap;z-index:8;box-shadow:0 6px 16px rgba(0,0,0,.2);pointer-events:none}
.vl-btn{position:absolute;border-radius:22px;background:#fff;box-shadow:0 5px 0 #e7a8c6,0 8px 14px rgba(120,20,70,.25);display:flex;align-items:center;justify-content:center;font-size:40px;font-weight:800;color:#7a2a5a;z-index:7;box-sizing:border-box}
.vl-btn.sel{background:linear-gradient(#fff3b8,#ffd24a)}.vl-btn.off{opacity:.35;pointer-events:none}
.vl-pop{animation:vlpop .45s ease-out}@keyframes vlpop{0%{transform:scale(1)}40%{transform:scale(1.18)}100%{transform:scale(1)}}
.vl-spr{position:absolute;pointer-events:none;-webkit-user-drag:none}
`);
})();
