'use strict';
// ---------- Bauernhof: Bienenhaus "Imkern mit Opa" (Wunsch 12.12.2026) ----------
// Baukasten aus extra43.js (window.__fk). Das Bienenhaus steht im fünften Hofbild, ganz rechts hinter dem Feld.
// Station "bee" ist eine Arbeit (2 Sterne, einmal pro Spieltag): Imkerhut, Rauch, Deckel, Königin finden (auswählen und bestätigen),
// dann im Honigraum: Wachs abkratzen, schleudern, Gläser füllen, auf dem Zahlenfeld zusammenzählen.
// Station "beefly" ist Entdecken (kein Stern): eine Biene fliegt von Blüte zu Blüte und dann heim. Im Winter ruhen beide.
if (window.__fk && MAN.fm_c_bee && MAN.fm_hive && MAN.fm_bee_q && MAN.fm_bg && MAN.fm_bg.xs && MAN.fm_bg.xs[3]) (function () {
  const K = window.__fk, FA = window.__farm, S = window.ST, bell = S.bell, T = K.T, X4 = MAN.fm_bg.xs[3];
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const shuf = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const FM = () => FA.fm(), dn = () => { const m = FM(); if (!m.dn) m.dn = {}; return m.dn; };
  const good = () => { bell(523, 0.03, 0.3); bell(659, 0.03, 0.4, 0.16); };
  const DAY = () => (TN.day && TN.day.n) || 1;
  const div = (host, cls, css) => { const e = $('div', cls, host); if (css) e.style.cssText = css; return e; };

  Object.assign(T, {
    ib1: 'Ohne Imkerhut gehen wir nicht zu den Bienen. Tippe auf den Hut.', ib1x: 'Halt! Zuerst den Imkerhut aufsetzen.',
    ib2: 'Der Schleier schützt dein Gesicht. Jetzt der Rauch: tippe dreimal auf den Smoker.', ib2x: 'Zuerst der Rauch, dann der Deckel.',
    ib3: 'Der Rauch beruhigt die Bienen. Nimm jetzt den Deckel ab: tippe auf den Bienenkasten.',
    ib4: 'In diesem Kasten lebt ein ganzes Bienenvolk: viele tausend Arbeiterinnen und eine einzige Königin.',
    ib5: 'Finde die Königin. Tippe sie an und bestätige mit dem Haken.', ib5h: 'Das ist eine Arbeiterin. Die Königin hat einen längeren Hinterleib.',
    ib6: 'Gefunden! Die Königin legt alle Eier im Bienenvolk.',
    h0: 'Diese Wabe ist voll Honig. Die Bienen haben sie mit Wachs verschlossen.', h1: 'Kratz das Wachs ab: tippe auf die Gabel.', h1b: 'Jetzt die zweite Wabe. Kratz das Wachs ab: tippe auf die Gabel.', h1x: 'Zuerst das Wachs abkratzen.',
    h2: 'Stell die Wabe in die Schleuder: tippe auf die Wabe.', h3: 'Dreh die Kurbel: tippe viermal auf die Schleuder.',
    h4: 'Beim schnellen Drehen fliegt der Honig aus der Wabe.', h5: 'Öffne den Hahn: tippe auf die Schleuder, bis kein Honig mehr kommt.',
    h6: 'Wie viele Gläser Honig sind es zusammen?', h7: 'Die Bienen brauchen selber viel Honig. Wir nehmen nur, was übrig bleibt.',
    ibdone: 'Der Honig ist für heute geschleudert.', ibw: 'Im Winter bleiben die Bienen im Kasten. Sie wärmen sich gegenseitig.',
    y1: 'Die Biene braucht deine Hilfe: tippe eine Blüte an, dann fliegt sie hin.', y2: 'Diese Blüte ist schon leer.', y1x: 'Die Biene ist noch nicht fertig. Es hat noch volle Blüten.',
    y3: 'Die Biene ist voll beladen. Tippe auf den Bienenkasten, dann fliegt sie heim.', y4: 'Wie viele Blüten hat die Biene besucht?',
    yf0: 'Die Biene sammelt Nektar und Blütenstaub. Aus dem Nektar machen die Bienen Honig.', yf1: 'Ohne Bienen gäbe es viel weniger Äpfel, Kirschen und Beeren.',
    yf2: 'Im Bienenkasten tanzt die Biene. So zeigt sie den anderen den Weg zu den Blüten.', yw: 'Im Winter blühen keine Blumen. Die Bienen bleiben im Kasten.',
    n_bee: 'Schauen wir nach den Bienen. Das Bienenhaus steht ganz rechts, hinter dem Feld.',
  });
  K.BEE = { opa: [150, 756, 236], hive: [560, 716, 290], hat: [800, 734, 150], smk: [935, 734, 110], ex: [170, 648, 230], frame: [520, 648, 230], fork: [770, 648, 74], jar: [374, 544, 60, 64, 332], fill: [170, 654] };

  // ===================== Imkern mit Opa (Arbeit, 2 Sterne) =====================
  (function () {
    const V = K.view('bee', 'fm_c_bee'), P = K.BEE; let me = 0;
    const veilOn = () => { div(V.st, 'bee-veil'); div(V.st, 'bee-brim'); };
    const opaFig = (hat) => { const n = hat && MAN.fm_opa_imker ? 'fm_opa_imker' : WINTER && MAN.fm_opa_w ? 'fm_opa_w' : 'fm_opa_a'; return K.img(V.st, n, P.opa[0], P.opa[1], P.opa[2] * MAN[n].w / MAN.fm_opa_a.w); };
    function start() {
      me = V.reset();
      if (dn().bee) { room(); for (let k = 0; k < 6; k++) K.img(V.st, 'fm_jar_h', P.jar[0] + k * P.jar[3], P.jar[1], P.jar[2]).style.zIndex = 12; V.say(T.ibdone); return; }
      if (dn().beeq) { honey(); return; }
      hive();
    }
    function puff(smk) {
      const p = div(V.st, 'bee-puff', `left:${smk.cx - 70}px;top:${smk.by - smk.h - 30}px`); tone(150, 0.14, 'sine', 0.03); setTimeout(() => p.remove(), 1500);
    }
    // ----- vor dem Bienenhaus: Hut, Rauch, Deckel
    function hive() {
      V.setBg('fm_c_bee'); opaFig(true);
      const hv = K.img(V.st, 'fm_hive', P.hive[0], P.hive[1], P.hive[2]), hat = K.img(V.st, 'fm_bhat', P.hat[0], P.hat[1], P.hat[2]), smk = K.img(V.st, 'fm_smoker', P.smk[0], P.smk[1], P.smk[2]);
      const top = hv.by - hv.h, bees = [0, 1, 2, 3, 4].map((i) => { const b = K.img(V.st, 'fm_bee_fly', hv.cx - 150 + i * 75, top + 30 - (i % 2) * 70, 50, 'bee-buzz'); b.style.animationDelay = -i * 0.37 + 's'; b.style.zIndex = 20; return b; });
      let step = 0, puffs = 0;
      K.tap(hat, () => {
        if (!V.live(me) || step !== 0) return; step = 1; bell(700, 0.02, 0.2); hat.style.pointerEvents = 'none'; K.move(hat, 512, 170); hat.style.opacity = 0;
        V.later(me, 520, () => { veilOn(); V.say(T.ib2, 'opa'); });
      });
      K.tap(smk, () => {
        if (!V.live(me)) return; if (step === 0) { K.shake(smk); V.say(T.ib1x, 'opa'); return; } if (step !== 1) return;
        if (!puffs) { K.move(smk, hv.cx + hv.w / 2 + 70, P.smk[1]); puffs = 1; V.later(me, 520, () => puff(smk)); } else { puffs++; puff(smk); }
        if (puffs === 3) {
          step = 2; smk.style.pointerEvents = 'none';
          V.later(me, 1100, () => { bees.forEach((b) => { b.classList.remove('bee-buzz'); b.classList.add('slow'); K.move(b, hv.cx, hv.by - 12); b.style.opacity = 0; }); V.say(T.ib3, 'opa'); step = 3; });
        }
      });
      K.tap(hv, () => {
        if (!V.live(me)) return; if (step < 3) { K.shake(hv); V.say(step === 0 ? T.ib1x : T.ib2x, 'opa'); return; } if (step !== 3) return; step = 4;
        const w2 = hv.w * MAN.fm_hive_open.w / MAN.fm_hive.w; K.img(V.st, 'fm_hive_open', hv.cx, hv.by, w2); hv.remove(); bell(440, 0.03, 0.25); V.say(T.ib4, 'opa');
        const fr = K.img(V.st, 'fm_frame', hv.cx, hv.by - 150, 180, 'slow'); fr.style.opacity = 0; fr.style.zIndex = 22;
        V.later(me, 1500, () => { fr.style.opacity = 1; K.move(fr, hv.cx, hv.by - 290); });
        V.later(me, 8200, comb);
      });
      V.say(T.ib1, 'opa');
    }
    // ----- die Wabe aus der Nähe: neun Arbeiterinnen und eine Königin
    function comb() {
      V.st.innerHTML = ''; V.setBg('fm_c_wabe'); veilOn(); V.say(T.ib5);
      const qi = R(0, 9), LW = 112, LQ = 160, bees = [];
      for (let i = 0; i < 10; i++) {
        const q = i === qi, n = q ? 'fm_bee_q' : 'fm_bee_w', L = q ? LQ : LW, w = L * MAN[n].w / MAN[n].h;
        const hx = 150 + (i % 5) * 172 + R(-16, 16), hy = 262 + Math.floor(i / 5) * 222 + R(-16, 16), e = K.img(V.st, n, hx, hy + L / 2, w, 'slow bee-crawl');
        e.hx = hx; e.hy = hy + L / 2; e.style.rotate = R(-150, 150) + 'deg'; e.style.animationDelay = -R(0, 900) / 1000 + 's'; e.style.zIndex = 20; bees.push(e);
      }
      let found = false;
      (function crawl() { if (!V.live(me) || found) return; shuf(bees).slice(0, 4).forEach((e) => K.move(e, e.hx + R(-20, 20), e.hy + R(-20, 20))); V.later(me, 1700, crawl); })();
      K.choose(V, me, bees, (i) => i === qi, () => {
        found = true; dn().beeq = 1; tnSave(); V.say(T.ib6, 'opa'); V.later(me, 6200, honey);
      }, () => { V.say(T.ib5h, 'opa'); V.later(me, 6000, () => { if (!found) V.say(T.ib5); }); });
    }
    // ----- im Honigraum: zwei Waben, zwei Reihen Gläser
    function room() {
      V.st.innerHTML = ''; V.setBg('fm_c_honig'); const o = opaFig(false); K.move(o, 905, 800);
      div(V.st, 'fv-counter bee-table', 'height:250px;background-image:url(img/fm_c_honig.jpg)');
      const ex = K.img(V.st, 'fm_extractor', P.ex[0], P.ex[1], P.ex[2]); ex.style.zIndex = 12; return ex;
    }
    function honey() {
      const ex = room(), N = [R(2, 5), R(2, 5)], jars = []; let r = 0, ph = '', turns = 0, filled = 0, fr = null, fork = null, cur = null, busy = false;
      const round = () => {
        ph = 'fork'; turns = 0; filled = 0;
        fr = K.tap(K.img(V.st, 'fm_frame', P.frame[0], P.frame[1], P.frame[2]), () => {
          if (!V.live(me) || busy) return; if (ph === 'fork') { K.shake(fr); V.say(T.h1x, 'opa'); return; } if (ph !== 'frame') return;
          ph = 'in'; fr.style.pointerEvents = 'none'; fr.classList.add('bee-small'); K.move(fr, ex.cx, ex.by - ex.h + 70); bell(500, 0.02, 0.2);
          V.later(me, 700, () => { fr.style.opacity = 0; ph = 'spin'; V.say(T.h3); });
        }); fr.style.zIndex = 14;
        if (!fork) {
          fork = K.tap(K.img(V.st, 'fm_bfork', P.fork[0], P.fork[1], P.fork[2]), () => {
            if (!V.live(me) || busy || ph !== 'fork') return; busy = true; K.move(fork, fr.cx + 20, fr.by - fr.h * 0.35); V.later(me, 520, () => fork.classList.add('wipe'));
            V.later(me, 1300, () => fr.classList.add('bee-open'));
            V.later(me, 2100, () => { fork.classList.remove('wipe'); K.move(fork, P.fork[0], P.fork[1]); if (r === 1) { fork.style.opacity = 0; fork.style.pointerEvents = 'none'; } busy = false; ph = 'frame'; V.say(T.h2); });
          }); fork.style.zIndex = 15;
        }
      };
      const emptyJar = () => { cur = K.img(V.st, 'fm_jar_e', P.fill[0], P.fill[1], P.jar[2] + 6); cur.style.zIndex = 16; };
      K.tap(ex, () => {
        if (!V.live(me) || busy) return;
        if (ph === 'spin') {
          turns++; ex.classList.remove('bee-spin'); void ex.offsetWidth; ex.classList.add('bee-spin'); tone(110 + turns * 14, 0.3, 'sawtooth', 0.03);
          if (turns === 4) { ph = 'wait'; V.later(me, 700, () => V.say(T.h4, 'opa')); V.later(me, 5600, () => { ph = 'fill'; emptyJar(); V.say(T.h5); }); }
          return;
        }
        if (ph === 'fill') {
          busy = true; const s = div(V.st, 'bee-flow', `left:${P.fill[0] - 5}px;top:${P.fill[1] - 96}px`), j = cur; bell(560 + filled * 30, 0.02, 0.3);
          V.later(me, 700, () => {
            s.remove(); const f = K.img(V.st, 'fm_jar_h', j.cx, j.by, P.jar[2] + 6); f.style.zIndex = 16; j.remove(); jars.push(f); filled++;
            V.later(me, 260, () => { f.style.width = P.jar[2] + 'px'; f.w = P.jar[2]; f.h = f.w * MAN.fm_jar_h.h / MAN.fm_jar_h.w; f.style.zIndex = 12; K.move(f, P.jar[0] + r * P.jar[4] + (filled - 1) * P.jar[3], P.jar[1]); });
            V.later(me, 800, () => {
              busy = false;
              if (filled < N[r]) { emptyJar(); return; }
              if (r === 0) { r = 1; fr.remove(); round(); V.say(T.h1b, 'opa'); return; }
              ph = 'count'; V.say(T.h6);
              V.pad(N[0] + N[1], () => {
                if (!V.live(me)) return; good(); V.padOff(); dn().bee = 1; tnSave(); K.sync(); K.pay('bee', 2, V); V.say(T.h7, 'opa'); V.later(me, 7000, closeX);
              }, () => { if (V.live(me)) K.hop(jars); });
            });
          });
          return;
        }
        if (ph === 'fork' || ph === 'frame') K.shake(ex);
      });
      round(); V.say(T.h0, 'opa'); V.later(me, 6200, () => { if (ph === 'fork' && !busy) V.say(T.h1); });
    }
    K.beeStation = { V, start };
  })();

  // ===================== Der Bienenflug (Entdecken, kein Stern) =====================
  (function () {
    const V = K.view('beefly', 'fm_c_weide'); let me = 0;
    function start() {
      me = V.reset(); const N = R(5, 8), hv = K.img(V.st, 'fm_hive', 118, 590, 176), drops = [];
      const cells = shuf(Array.from({ length: 15 }, (_, i) => i)).slice(0, N), bee = K.img(V.st, 'fm_bee_fly', hv.cx + 110, hv.by - hv.h * 0.55, 84, 'bee-fly'); bee.style.zIndex = 40;
      let busy = false, seen = 0, full = false, home = false;
      const fly = (x, y, fn) => { bee.style.scale = x < bee.cx ? '-1 1' : '1 1'; K.move(bee, x, y); V.later(me, 980, fn); };
      const fl = cells.map((c) => {
        const x = 330 + (c % 5) * 148 + R(-22, 22), y = 480 + Math.floor(c / 5) * 118 + R(-10, 10), e = K.img(V.st, 'fm_fl_' + R(0, 4), x, y, 78); e.style.zIndex = 10 + Math.floor(c / 5);
        return K.tap(e, () => {
          if (!V.live(me) || busy || home) return;
          if (e.done) { K.shake(e); V.say(T.y2); return; }
          busy = true;
          fly(e.cx, e.by - e.h + 62, () => {
            bee.classList.add('bee-sip'); bell(700 + seen * 26, 0.02, 0.2);
            V.later(me, 850, () => {
              bee.classList.remove('bee-sip'); e.done = true; e.classList.add('bee-done'); seen++;
              const d = div(V.st, 'fv-i bee-drop', `left:${30 + ((seen - 1) % 4) * 72}px;top:${622 + Math.floor((seen - 1) / 4) * 68}px`); drops.push(d);
              if (seen === 2 && MAN.fm_bee_pollen) bee.src = 'img/fm_bee_pollen.webp';
              busy = false; if (seen === N) { full = true; V.say(T.y3, 'opa'); }
            });
          });
        });
      });
      K.tap(hv, () => {
        if (!V.live(me) || busy || home) return;
        if (!full) { K.shake(hv); V.say(T.y1x); return; }
        home = true; fly(hv.cx + 10, hv.by - 6, () => {
          bee.style.opacity = 0; V.say(T.y4);
          V.pad(N, () => {
            if (!V.live(me)) return; good(); V.padOff(); dn().fly = 1; tnSave(); K.sync(); V.say(T['yf' + DAY() % 3], 'opa'); V.later(me, 7600, closeX);
          }, () => { if (V.live(me)) K.hop(drops); });
        });
      });
      void fl; V.say(T.y1, 'opa');
    }
    K.flyStation = { V, start };
  })();

  // ===================== Die zwei Stationen im Hof (fünftes Bild) =====================
  K.BEEZ = { bee: [415, 335, 300, 150, 650, 560, 262], bee2: [715, 172, 350, 290], fly: [104, 252, 310, 190, 262, 256, 208], fly2: [414, 252, 300, 82] };
  const Z = K.BEEZ;
  K.station({ k: 'bee', ic: '🐝', zone: [X4 + Z.bee[0], Z.bee[1], Z.bee[2], Z.bee[3]], wx: X4 + Z.bee[4], bx: X4 + Z.bee[5], by: Z.bee[6], V: K.beeStation.V, start: K.beeStation.start, done: () => !!dn().bee, off: () => (WINTER ? T.ibw : '') });
  K.station({ k: 'beefly', ic: '🌼', zone: [X4 + Z.fly[0], Z.fly[1], Z.fly[2], Z.fly[3]], wx: X4 + Z.fly[4], bx: X4 + Z.fly[5], by: Z.fly[6], V: K.flyStation.V, start: K.flyStation.start, done: () => !!dn().fly, off: () => (WINTER ? T.yw : '') });

  // zweite Tippfläche je Station: das Bienenhaus selbst und der Wiesenstreifen über den Kästen
  [['bee', Z.bee2], ['beefly', Z.fly2]].forEach((q) => { const z = $('div', 'fm-zone', floors[FA.F]); z.style.cssText = `left:${X4 + q[1][0]}px;top:${q[1][1]}px;width:${q[1][2]}px;height:${q[1][3]}px`; z.dataset.act = 'fs_' + q[0]; z.dataset.x = K.ST[q[0]].wx; });

  // Opa nennt die Bienen nach dem Garten und vor dem Hofladen (nur im Sommer)
  const nj0 = K.nextJob;
  if (nj0) K.nextJob = function () { const j = nj0(); if (!WINTER && !dn().bee && (!j || j[0] === 'stand' || j[0] === 'cake')) return ['bee', T.n_bee]; return j; };
})();
