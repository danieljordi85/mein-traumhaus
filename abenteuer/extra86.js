'use strict';
/* -7 Süssigkeiten (Kern: extra80.js). Bowle mischen (Farben), Gläser auf zehn füllen, Bonbon-Bad, singende Gummibärchen, Waage, Schubladen. */
(function () {
  const U = window.__uh; if (!U || !U.is(40)) return;
  const L = U.L, F = 40, S = U.S;

  /* ===== Bowle: aus Rot, Gelb und Blau die richtige Farbe mischen ===== */
  { const V = U.view('bowle', 'uh_c_bowle'), O = [512, 345, 200, 34]; U.bowO = O;
    const K = ['rot', 'gelb', 'blau'], KR = ['uh_sp_krug_rot', 'uh_sp_krug_gelb', 'uh_sp_krug_blau'], RGB = { '100': '#e8343c', '010': '#ffd21f', '001': '#2f6fe4', '110': '#ff8a1c', '011': '#3fb54a', '101': '#8b3fc9', '210': '#f45a22', '120': '#ffae1a', '021': '#93cc33', '012': '#1f9c8c', '201': '#b8327f', '102': '#5a46dc' };
    const ZIEL = [['110', L('Orange', 'pomarańczowy')], ['011', L('Grün', 'zielony')], ['101', L('Lila', 'fioletowy')], ['210', L('Rotorange', 'czerwonopomarańczowy')], ['120', L('Goldgelb', 'złoty')], ['021', L('Hellgrün', 'jasnozielony')], ['012', L('Türkis', 'turkusowy')], ['201', L('Beerenrot', 'malinowy')], ['102', L('Veilchenblau', 'niebieskofioletowy')]];
    const T = V.T = { misch: (n) => L(`Misch die Farbe ${n}!`, `Wymieszaj kolor ${n}!`), no: L('Diese Farbe passt nicht. Versuch es noch einmal.', 'Ten kolor nie pasuje. Spróbuj jeszcze raz.'), mehr: L('Fast! Von einer Farbe braucht es mehr.', 'Prawie! Jednego koloru trzeba więcej.'), ja: L('Genau die richtige Farbe! Prost!', 'Dokładnie ten kolor! Na zdrowie!') };
    const start = () => { const me = V.begin(), st = V.st; let z = 0, m = [0, 0, 0], lock = false, n = 0, letzt = -1; const saft = $('div', 'uh-saft', st), soll = $('div', 'uh-soll', st), tr = $('div', 'uh-tropf', st); saft.style.cssText = `left:${O[0] - O[2]}px;top:${O[1] - O[3]}px;width:${2 * O[2]}px;height:${2 * O[3]}px`;
      const kr = KR.map((k, i) => { const e = V.img(k, [118, 118, 908][i], [430, 650, 650][i], 178, 'tap'); e.style.zIndex = 12; U.tap(e, () => giess(i)); return e; });
      const zeig = () => { const s = m[0] + m[1] + m[2]; saft.style.opacity = s ? 1 : 0; if (s) { const g = m.filter((q) => q).length === 1 ? m.map((q) => (q ? 1 : 0)) : m; saft.style.setProperty('--c', RGB[g.join('')] || '#7a4a2e'); } };
      const neu = () => { lock = false; m = [0, 0, 0]; zeig(); const top = (S.bowl || 0) < 1 ? 3 : 9; do z = Math.floor(Math.random() * top); while (z === letzt); letzt = z; soll.style.setProperty('--c', RGB[ZIEL[z][0]]); soll.innerHTML = `<i></i><small>${ZIEL[z][1]}</small>`; V.tell(T.misch(ZIEL[z][1])); };
      const giess = (i) => { if (lock) return; lock = true; const e = kr[i], x0 = e.cx, y0 = e.by, hx = O[0] + (x0 < 512 ? -150 : 190), hy = O[1] - 60; e.style.zIndex = 30; e.style.transition = 'transform .3s';
        U.anim(420, (p) => V.put(e, x0 + (hx - x0) * p, y0 + (hy - y0) * p - Math.sin(p * Math.PI) * 60)).then(() => { if (!V.live(me)) return; e.style.transform = 'rotate(-48deg)'; tr.style.cssText = `left:${hx - 96}px;top:${hy - 100}px;height:${O[1] - hy + 100}px;background:${RGB[['100', '010', '001'][i]]};opacity:1`; U.noise(0.6, 0.04, 900);
          V.later(me, 650, () => { tr.style.opacity = 0; e.style.transform = ''; m[i]++; zeig(); U.plop(400 + i * 90); U.anim(420, (p) => V.put(e, hx + (x0 - hx) * p, hy + (y0 - hy) * p - Math.sin(p * Math.PI) * 60)).then(() => { e.style.zIndex = 12; if (V.live(me)) pruef(); }); }); }); };
      const pruef = () => { const w = ZIEL[z][0].split('').map(Number); lock = false; if (m.every((q, i) => q === w[i])) { lock = true; U.good(); V.tell(T.ja); soll.classList.add('ok'); V.fx('🍹', O[0], O[1] - 120, 4); S.bowk = (S.bowk || 0) + 1; if (S.bowk >= 4) S.bowl = 1; U.keep(); if (++n % 3 === 0) doneCalm(V.st); V.later(me, 2800, () => { soll.classList.remove('ok'); neu(); }); return; }
        const zuviel = m.some((q, i) => q > w[i]), s = m[0] + m[1] + m[2], ws = w[0] + w[1] + w[2]; if (zuviel) { lock = true; U.nope(); soll.classList.add('nope'); V.tell(T.no); V.later(me, 1700, () => { soll.classList.remove('nope'); m = [0, 0, 0]; zeig(); U.noise(0.5, 0.04, 400); lock = false; }); } else if (s === ws - 1 && s > 1) V.tell(T.mehr); };
      V.dbg = () => ({ z: ZIEL[z][0], m, lock, giess }); neu(); };
    U.act('uhbowle', (x) => walkTo(x, 700, () => V.go(x, start))); U.bview = V; }

  /* ===== Drei Gläser: auf zehn ergänzen ===== */
  { const V = U.view('glaeser', 'uh_c_glaeser'), GX = [225, 512, 799], GB = 462; U.glasX = GX;
    const T = V.T = { fr: L('Wie viele Bonbons fehlen bis 10?', 'Ilu cukierków brakuje do 10?'), no: L('Zähl die leeren Plätze.', 'Policz puste miejsca.'), ja: L('Genau 10! Das Glas ist voll.', 'Równo 10! Słoik jest pełny.'), alle: L('Alle drei Gläser sind voll!', 'Wszystkie trzy słoiki są pełne!'), fr20: L('Wie viele Bonbons fehlen bis 20?', 'Ilu cukierków brakuje do 20?'), ja20: L('Genau 20! Das Glas ist voll.', 'Równo 20! Słoik jest pełny.') };
    const start = () => { const me = V.begin(), st = V.st; let g = 0, zahl = [], z20 = false, lock = false, n = 0, no = 0; const hold = $('div', '', st), num = $('div', 'gk-num uh-gnum', st);
      const pos = (j, i) => { const s = z20 ? 4 : 2, r = Math.floor(i / s), c = i % s, w = z20 ? 44 : 80, h = 54; return [GX[j] + (c - (s - 1) / 2) * w, GB - r * h]; };
      const bon = (j, i, leer) => { const [x, y] = pos(j, i), e = V.img('uh_sp_bonbon', x, y, z20 ? 24 : 44, leer ? 'uh-leer' : ''); hold.appendChild(e); e.style.zIndex = 6; e.style.setProperty('--h', [0, 100, 215][j] + 'deg'); return e; };
      const neu = () => { z20 = (S.glk || 0) >= 9 && Math.random() < 0.5; hold.innerHTML = ''; g = 0; const top = z20 ? 20 : 10, o = U.shuffle(Array.from({ length: top - 2 }, (_, i) => i + (z20 ? 1 : 1))).filter((v) => !z20 || v >= 8); zahl = o.slice(0, 3); zahl.forEach((v, j) => { for (let i = 0; i < top; i++) { const e = bon(j, i, i >= v); e.dataset.k = j + '_' + i; } }); frage(); };
      const frage = () => { lock = false; const top = z20 ? 20 : 10, r = top - zahl[g]; st.querySelectorAll('.uh-pf').forEach((e) => e.remove()); const p = $('div', 'uh-pf', st); p.textContent = '▼'; p.style.left = GX[g] - 30 + 'px'; V.tell(z20 ? T.fr20 : T.fr); num.innerHTML = ''; const o = new Set([r]); while (o.size < 5) { const q = r + Math.floor(U.rnd(-3, 4)); if (q > 0 && q < top) o.add(q); }
        [...o].sort((a, b) => a - b).forEach((v) => { const e = $('div', '', num); e.textContent = v; e.dataset.v = v === r ? 1 : 0; U.tap(e, () => { if (lock) return; if (v !== r) { U.nope(); e.classList.add('nope'); setTimeout(() => e.classList.remove('nope'), 1300); V.tell(T.no); no++; return; } lock = true; e.classList.add('ok'); for (let i = 0; i < r; i++) V.later(me, 90 * i, () => { const c = hold.querySelector(`[data-k="${g}_${zahl[g] + i}"]`); if (c) { c.classList.remove('uh-leer'); c.classList.add('uh-fall'); U.plop(440 + i * 45); } });
          V.later(me, 90 * r + 250, () => { U.good(); V.fx('🍬', GX[g], 160, 3); if (g < 2) { V.tell(z20 ? T.ja20 : T.ja); V.later(me, 1700, () => { g++; frage(); }); } else { V.tell(T.alle); st.querySelectorAll('.uh-pf').forEach((q) => q.remove()); S.glk = (S.glk || 0) + 3; U.keep(); if (++n % 2 === 0) doneCalm(V.st); V.later(me, 2800, neu); } }); }); }); };
      V.dbg = () => ({ g, zahl, z20, lock }); neu(); };
    U.act('uhglaeser', (x) => walkTo(x, 690, () => V.go(x, start))); U.glview = V; }

  U.css(`
.uh-saft{position:absolute;border-radius:50%;z-index:8;opacity:0;transition:opacity .4s,background .6s;background:radial-gradient(ellipse at 40% 35%,rgba(255,255,255,.55),rgba(255,255,255,0) 45%),var(--c,#fff);box-shadow:inset 0 6px 16px rgba(0,0,0,.25);pointer-events:none}
.uh-tropf{position:absolute;width:16px;border-radius:9px;z-index:29;opacity:0;pointer-events:none}
.uh-soll{position:absolute;left:836px;top:130px;width:152px;height:210px;border-radius:26px;background:#fffdf4;border:5px solid #e9b949;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;z-index:9;box-shadow:0 7px 14px rgba(60,30,0,.28)}.uh-soll i{width:92px;height:112px;border-radius:10px 10px 30px 30px;border:5px solid #d8e6ee;border-top:0;box-sizing:border-box;background:linear-gradient(100deg,rgba(255,255,255,.6) 12%,rgba(255,255,255,0) 32%),linear-gradient(rgba(255,255,255,.75) 14%,var(--c) 14%)}.uh-soll small{font-size:18px;font-weight:800;color:#7a1f3d;text-align:center;line-height:1.1}.uh-soll.ok{background:#d9f7c8;border-color:#58b13c}
.uh-leer{filter:grayscale(1) brightness(1.6) opacity(.28)!important}#gv_uh_glaeser .gk-i{filter:hue-rotate(var(--h)) drop-shadow(0 2px 2px rgba(60,20,0,.3))}.uh-fall{animation:uhfall .38s}@keyframes uhfall{from{transform:translateY(-190px) rotate(120deg)}}
.uh-pf{position:absolute;top:72px;width:60px;text-align:center;font-size:44px;color:#e8408a;z-index:9;text-shadow:0 3px 0 #fff;animation:uhpf .7s infinite alternate;pointer-events:none}@keyframes uhpf{to{transform:translateY(10px)}}
.uh-gnum{bottom:84px}
`);
})();
