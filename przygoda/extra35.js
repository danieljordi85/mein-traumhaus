// Der Bus (Wunsch 10.12.2026): statt der Stadtkarte als Gratis-Abkürzung gibt es Haltestellen. Sie geht hin und drückt, der Bus kommt bald.
// Im Bus tippt sie an, wo sie hin will (Halt auf Verlangen), und kommt direkt dort an. Eine Fahrt kostet Sterne; ohne Sterne geht sie zu Fuss.
// Der Bus läuft als stilles "Erlebnis" (extra29.js): so ist die Strasse rundum ruhig, und sonst kann nichts angetippt werden.
(function () {
  const S = window.ST, X = window.__x29; if (!S || !X || !X.kit || !MAN.tn_bus || !MAN.tn_shelter) return;
  const K = X.kit, FL = S.FL, F = S.F, PRICE = 2, DOORF = 0.3, wait = K.wait, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const $ = (t, c, p) => { const e = document.createElement(t); if (c) e.className = c; if (p) p.appendChild(e); return e; };
  // ----- Haltestellen: beim Haus, am Marktplatz, bei der Schule. Die Tafeln mit der Stadtkarte werden zu Wartehäuschen.
  // Neu geladen mitten in der Fahrt (Runde 17): sie steht wieder an der Haltestelle, also kommen die Sterne zurück
  if (TN.busPend) { starCount += TN.busPend; try { localStorage.setItem('thpa_probe_stars', starCount); } catch (_) {} delete TN.busPend; tnSave(); if (typeof showStars === 'function') showStars(); }
  const STOPS = [];
  FL.querySelectorAll('.st-board').forEach((b) => { const x = parseFloat(b.style.left); b.remove(); const sh = S.add('tn_shelter', x, 408, 218, { z: 401 }); $('div', 'st-shmap', sh); });
  FL.querySelectorAll('.st-shmap').forEach((f) => {
    const sh = f.parentNode, x = Math.round(parseFloat(sh.style.left) + parseFloat(sh.style.width) / 2);
    f.className = 'st-shmap bus-sign'; f.dataset.act = 'stbus'; f.dataset.x = x; f.innerHTML = '<b>🚌</b><u>⭐' + PRICE + '</u><i></i>';   /* der Preis steht schon an der Haltestelle (Blindtest 3) */ STOPS.push({ x, el: f });
    const z = $('div', 'bus-zone', sh); z.dataset.act = 'stbus'; z.dataset.x = x;                           // das ganze Häuschen ruft den Bus (der Hund steht oft vor dem Schild)
  });
  if (!STOPS.length) return;
  // ----- Ziele: jeder offene Ort. Der Bus hält nie auf einem Fussgängerstreifen: sonst hält er ein Stück davor oder danach, den Rest geht sie.
  const DEST = [['home', 'Dom', 'st_home'], ['shop', 'Sklep', 'tn_h_shop'], ['hair', 'Fryzjer', 'tn_h_salon'], ['bakery', 'Piekarnia', 'tn_h_bakery'], ['post', 'Poczta', 'tn_h_post'],
    ['vet', 'Weterynarz', 'tn_h_vet'], ['library', 'Biblioteka', 'tn_h_library'], ['park', 'Park', 'tn_pgate'], ['police', 'Policja', 'tn_h_police'], ['fire', 'Straż pożarna', 'tn_h_fire'], ['school', 'Szkoła', 'tn_h_school'], ['farm', 'Gospodarstwo', 'fm_icon']];   /* der Bauernhof liegt ausserhalb der Stadt (extra42.js): der Bus fährt hin, zurück geht es von der Haltestelle auf dem Hof */
  const open = (k) => { if (window.__ks && !window.__ks.open(k === 'farm' || k === 'school' ? k : 'street')) return false;   /* klein starten (extra50.js): noch nicht offen */ if (k === 'farm') return !!(window.__farm && MAN.fm_icon); if (S.DOOR[k] == null) return false; const d = [...FL.querySelectorAll('.st-door')].find((e) => e.dataset.k === k); return !d || d.dataset.act !== 'stshut'; };
  const bw = () => 900 * S.LANES[1].k;
  const dropX = (dx) => {                                            // wo die Bustüre hält, damit der Bus keinen Streifen verdeckt
    const w = bw(), sg = S.BSEG[S.segOf(dx)], lo = sg[0] + 40, hi = sg[1] - 40, hit = (d) => S.XS.find((c) => d - w * DOORF < c.x1 + 40 && d + w * (1 - DOORF) > c.x0 - 14);
    const d = clamp(dx, lo, hi); if (!hit(d)) return d;
    let best = d, bd = 1e9;                                         // vor oder nach jedem Streifen probieren, der nächste freie Platz gewinnt (zwei Streifen können nahe beieinander liegen)
    S.XS.forEach((c) => [c.x0 - 14 - w * (1 - DOORF) - 6, c.x1 + 40 + w * DOORF + 6].forEach((v) => { if (v >= lo && v <= hi && !hit(v) && Math.abs(v - dx) < bd) { bd = Math.abs(v - dx); best = v; } }));
    return best;
  };
  // ----- Im Bus: die Haltewunsch-Tafel
  const view = $('div', 'bus-v', stage);
  view.innerHTML = '<div class="bus-win"></div><div class="bus-top"><div class="bus-q"></div><div class="bus-pay"><span>1 przejazd</span><b>⭐ ' + PRICE + '</b></div><div class="bus-mine"></div></div><div class="bus-grid"></div><button class="bus-out"><i>🚪</i><u>Wysiadam</u></button>';
  const q = (s) => view.querySelector(s), grid = q('.bus-grid'), setQ = (t) => { const e = q('.bus-q'); e.textContent = ''; e.textContent = t; };
  let PICK = null;
  function picker(from) {
    return new Promise((res) => {
      grid.innerHTML = ''; q('.bus-mine').textContent = '⭐ ' + starCount; let lock = false, paid = false;   // paid: das Ziel ist gewählt und bezahlt; bis die Tafel zu ist, zählt kein weiterer Tipp (Runde 17: sonst gingen bei jedem Tipp nochmals Sterne weg)
      const fin = (v) => { if (lock) return; lock = true; PICK = null; view.classList.remove('on', 'paid'); res(v); };
      DEST.filter(([k]) => open(k)).forEach(([k, word, img]) => {
        const b = $('button', 'bus-stop', grid), here = k !== 'farm' && Math.abs(S.DOOR[k] - from) < 520; b.dataset.k = k; if (here) b.classList.add('here');
        b.innerHTML = `<img src="img/${S.nm(img)}.webp"><u>${word}</u>`;
        b.addEventListener('pointerdown', (e) => {
          e.stopPropagation(); if (lock || paid) return;
          if (here) { b.classList.remove('boing'); void b.offsetWidth; b.classList.add('boing'); return; }       // hier ist sie schon
          if (starCount < PRICE) { const p = q('.bus-pay'); p.classList.remove('no'); void p.offsetWidth; p.classList.add('no'); setQ('Potrzebujesz ⭐ ' + PRICE + '.'); S.bell(196, 0.03, 0.25); return; }
          paid = true; view.classList.add('paid'); b.classList.add('go'); sfx('muenze'); sfx('muenze', { w: 0.2 }); S.bell(659, 0.03, 0.4, 0.4); starCount -= PRICE; try { localStorage.setItem('thpa_probe_stars', starCount); } catch (_) {} TN.busPend = PRICE; tnSave();   // bezahlt, aber noch nicht angekommen: lädt die Seite jetzt neu, gibt es die Sterne zurück
          if (typeof showStars === 'function') showStars(); q('.bus-mine').textContent = '⭐ ' + starCount; setTimeout(() => fin(k), 650);
        });
      });
      q('.bus-out').onpointerdown = (e) => { e.stopPropagation(); if (paid) return; fin(null); };
      PICK = fin; view.classList.add('on'); setQ('Dokąd chcesz pojechać?');
    });
  }
  const hide = async (on) => { girl.style.transition = dog.style.transition = 'opacity .45s'; girl.style.opacity = dog.style.opacity = on ? '0' : ''; sfx('bus_tuer'); await wait(on ? 700 : 800); if (!on) girl.style.transition = dog.style.transition = ''; };
  // ----- Ablauf: drücken, warten, einsteigen, Ziel wählen, fahren, aussteigen
  X.EV.bus = {
    quiet: true, car: true, ok: () => false,
    run: async (c) => {
      const st = c.stop; c.stay = true;
      st.el.classList.add('call'); sfx('ampel'); G.face = 1; await wait(500);                    // die Lampe am Häuschen leuchtet: der Bus ist gerufen
      const bus = await K.carCome('tn_bus', 900, 1 - DOORF, G.x + 20); st.el.classList.remove('call');
      if (Math.abs(bus.x + bus.w * DOORF - G.x) > 400) { bus.evStop = null; return; }                       // er ist nicht bis zu ihr gekommen (sollte nie vorkommen)
      await K.walk(clamp(bus.x + bus.w * DOORF, S.BSEG[S.segOf(G.x)][0] + 20, S.BSEG[S.segOf(G.x)][1] - 20), S.BY1); G.busy = true; await hide(true);
      const k = await picker(G.x);
      if (!k) { await hide(false); G.busy = false; bus.evStop = null; await wait(600); return; }            // sie steigt wieder aus, das kostet nichts
      if (k === 'farm') {                                               /* der Bus fährt aus der Stadt hinaus: sie kommt auf dem Hof an */
        bus.evStop = null; sfx('bus', { v: 0.8 }); await wait(1700); fade.classList.add('on'); await wait(500); delete TN.busPend; tnSave();
        girl.style.opacity = dog.style.opacity = ''; girl.style.transition = dog.style.transition = ''; G.busy = false; window.__farm.arrive(); await wait(900); return;
      }
      bus.evStop = null; sfx('bus', { v: 0.8 }); await wait(1700); fade.classList.add('on'); await wait(500);
      const dx = dropX(S.DOOR[k]), cx = dx - bus.w * DOORF;
      S.CARS.forEach((v) => { if (v !== bus && v.li === 1 && v.x < cx + bus.w + 900 && v.x + v.w > cx - 200) v.x = -9999; });
      delete TN.busPend; tnSave();
      G.x = G.tx = dx; G.y = G.ty = S.BY1; G.face = -1; D.x = dx + 70; D.y = S.BY1 - 2; camX = clamp(dx - 512, 0, S.WORLD - 1024); if (typeof follow !== 'undefined') follow = true;
      if (typeof save === 'function') save();   // sie ist am Ziel: der Ort ist gespeichert, die Fahrt gilt
      bus.x = cx + 620; bus.v = 190; bus.evStop = cx; await wait(350); fade.classList.remove('on');
      await K.until(() => bus.v < 2 && Math.abs(bus.x - cx) < 8, 9000); await wait(300);
      await hide(false); G.busy = false; bus.evStop = null;
      if (Math.abs(S.DOOR[k] - dx) > 30) await K.walk(S.DOOR[k], 436); else await K.walk(dx, 436);          // hielt der Bus etwas daneben, geht sie das letzte Stück
      await wait(300);
    },
  };
  ACT.stbus = (x) => {
    const st = STOPS.find((s) => s.x === x) || STOPS[0]; if (G.busy || window.EVON) return;
    S.stGoTo(st.x + 66, 436, () => {
      if (G.busy || window.EVON || G.f !== F || Math.abs(G.x - st.x - 66) > 30) return;
      /* zu wenig Sterne: das zeigt schon die Haltestelle, der Bus kommt gar nicht erst (Blindtest 3: sie stieg ein, wählte ein Ziel und erfuhr es erst dann) */
      if (starCount < PRICE) { G.face = 1; st.el.classList.remove('boing'); void st.el.offsetWidth; st.el.classList.add('boing'); S.bell(294, 0.03, 0.25); if (typeof lgToast === 'function') lgToast('Przejazd autobusem kosztuje ⭐ ' + PRICE + '. Masz ⭐ ' + starCount + '.', 3600); return; }
      X.run('bus', Object.assign(X.ctx(), { stop: st }));
    });
  };
  window.__x35 = { STOPS, DEST, dropX, PRICE, open, pick: (k) => { const b = k ? grid.querySelector('.bus-stop[data-k="' + k + '"]') : q('.bus-out'); if (b) b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); }, on: () => view.classList.contains('on') };
})();
