'use strict';
// ---------- Kleider, die sie von selbst wechselt ----------
// Winter: draussen (Garten, Pausenplatz, Strasse) trägt sie von selbst Mantel, Schal und Stiefel (Outfit 9), drinnen wieder ihren gewählten Look.
// Nacht: sagt sie beim Bett "Ja", zieht sie den Pyjama an (Outfit 0), bevor sie sich hinlegt. Steht sie nachts auf, ist sie im Pyjama.
// Am Morgen (oder am Kleiderschrank) zieht sie wieder ihr gewähltes Kleid an. Der Kopf bleibt frei, so passen Haarfarbe, Mützen und Schmuck weiter.
{
  const COAT = !!(WINTER && MAN.girl_1_o9 && MAN.w8__o9), PYJ = !!(MAN.girl_1_o0 && MAN.w8__o0), FARM = !!(MAN.girl_1_of && MAN.w8__of);   /* FARM: auf dem Bauernhof (Etage 22) trägt sie von selbst Latzhose und Gummistiefel (Outfit f), im Winter den Mantel */
  let LOOK_IN = OUT;                      /* ihr gewähltes Kleid (aus dem Schrank) */
  let pyj = false, pyjT = 0;
  const isOut = () => (G.f === 0 && G.x > WW - 46) || G.f === 5 || G.f === 6 || (G.f >= 11 && G.f < 19) || G.f === 22 || G.f === 23 || G.f === 24;   /* auch in Bäckerei, Post und den anderen neuen Orten behält sie den Mantel an */
  /* Sitz- und Spielbilder (Sessel, Klavier, WC ...) auf den Look umstellen, den sie gerade trägt. Im Mantel bleibt alles, wie es war. */
  const useLook = () => {
    if (OUT === '9') return;
    Object.keys(SPR).forEach((n) => SPR[n].forEach((d) => {
      const o = d.useO; if (!o || !d.frames || d.dataset.wlook || d.dataset.fx === 'sleep') return;
      const m = o.m, u0 = MAN[ON(o.n[0])], k = o.ku || o.h / (m.box[3] - m.box[1]), l0 = (o.w - (u0.box[2] - u0.box[0]) * k) / 2, t0 = o.h - (u0.box[3] - u0.box[1]) * k;
      o.n.forEach((un, i) => {
        const nm = ON(un), u = MAN[nm], i2 = d.frames[i], src = 'img/' + nm + '.webp'; if (!u || !i2 || i2.getAttribute('src') === src) return;
        const css = { width: (u.box[2] - u.box[0]) * k + 'px', height: (u.box[3] - u.box[1]) * k + 'px', left: (o.ku ? l0 + (u.box[0] - u0.box[0]) * k : (u.box[0] - m.box[0]) * k) + 'px', top: (o.ku ? t0 + (u.box[1] - u0.box[1]) * k : (u.box[1] - m.box[1]) * k) + 'px' };
        i2.src = src; Object.assign(i2.style, css);
        let e = i2.nextElementSibling;
        while (e && (e.classList.contains('hairl') || e.classList.contains('clol') || e.classList.contains('hs2'))) {
          if (e.classList.contains('hairl')) { Object.assign(e.style, css); e.dataset.h = 'img/h/' + nm + '.webp'; e.removeAttribute('src'); }
          if (e.classList.contains('clol')) { Object.assign(e.style, css); e.dataset.c = 'img/c/' + nm + '.webp'; delete e.dataset.bad; e.classList.remove('on'); e.removeAttribute('src'); }
          e = e.nextElementSibling;
        }
      });
    }));
  };
  const setLook = (o, quiet) => {
    if (OUT === o || (o !== '1' && !MAN['girl_1_o' + o])) return; OUT = o;
    ['girl_1', 'w_sit'].forEach((n) => {
      const nm = ON(n), mm = MAN[nm]; if (!mm || (OUT !== '1' && nm === n)) return; const b = mm.box, h = (b[3] - b[1]) * K, w = h * mm.w / mm.h, im = gi[n], hl = gh[n];
      im.src = 'img/' + nm + '.webp'; [im, hl].forEach((e) => { e.style.width = w + 'px'; e.style.height = h + 'px'; e.style.left = -w / 2 + 'px'; });
      hl.dataset.h = 'img/h/' + nm + '.webp'; hl.removeAttribute('src');
      const c = typeof gc !== 'undefined' && gc[n]; if (c) { c.dataset.c = 'img/c/' + nm + '.webp'; c.removeAttribute('src'); delete c.dataset.bad; c.style.width = w + 'px'; c.style.height = h + 'px'; c.style.left = -w / 2 + 'px'; }
    });
    for (let f = 0; f < 8; f++) { gh['w' + f].removeAttribute('src'); const c = typeof gc !== 'undefined' && gc['w' + f]; if (c) { c.removeAttribute('src'); delete c.dataset.bad; } }
    useLook(); hairApply();
    if (!quiet) { fx('✨', G.x, G.y - 200, G.f, 3); tone(1175, 0.12, 'sine', 0.05); tone(1568, 0.18, 'sine', 0.05, 0.09); }
  };
  if (COAT) {
    /* Rutsche, Schaukel und Baumhaus-Leiter stehen nur draussen: dort ist sie im Winter immer im Mantel zu sehen */
    ['slide', 'swing', 'treehouse'].forEach((n) => (SPR[n] || []).forEach((d) => {        /* alle Rutschen und Schaukeln (Garten und Spielplatz) */
      const un = 'u_' + n + '_o9', u = MAN[un], m = MAN[n]; if (!u || !d.frames) return;
      const k = d.base.h / (m.box[3] - m.box[1]), i2 = d.frames[0], css = { width: (u.box[2] - u.box[0]) * k + 'px', height: (u.box[3] - u.box[1]) * k + 'px', left: (u.box[0] - m.box[0]) * k + 'px', top: (u.box[1] - m.box[1]) * k + 'px' };
      i2.src = 'img/' + un + '.webp'; Object.assign(i2.style, css);
      let e = i2.nextElementSibling;
      while (e && (e.classList.contains('hairl') || e.classList.contains('clol') || e.classList.contains('hs2'))) {
        if (e.classList.contains('hairl')) { Object.assign(e.style, css); e.dataset.h = 'img/h/' + un + '.webp'; e.removeAttribute('src'); }
        if (e.classList.contains('clol')) { e.dataset.bad = 1; e.classList.remove('on'); e.removeAttribute('src'); }
        e = e.nextElementSibling;
      }
      d.dataset.wlook = un;
    }));
    hairApply();
  }
  const night = () => typeof NIGHT !== 'undefined' && NIGHT;
  const want = () => ((COAT && isOut()) ? '9' : (FARM && G.f === 22) ? 'f' : (pyj ? '0' : LOOK_IN));
  let first = true;
  if (COAT || PYJ || FARM) setInterval(() => {
    if (G.use || G.busy && !first) return;
    if (pyj && !night() && performance.now() - pyjT > 2500) pyj = false;   /* es ist Morgen (oder sie ist gar nicht eingeschlafen): sie zieht sich wieder an */
    setLook(want(), first); first = false;
  }, 120);
  /* pyjSet(true): Pyjama an (vor dem Hinlegen). pyjSet(false): wieder ihr Kleid (am Kleiderschrank, still). Antwort true = sie hat sich sichtbar umgezogen. */
  const pyjSet = (on) => {
    if (!PYJ || LOOK_IN === '0') return false;
    pyj = !!on; pyjT = performance.now();
    if (COAT && isOut()) return false;
    const o = pyj ? '0' : LOOK_IN; if (OUT === o) return false;
    setLook(o, !on); return OUT === o;
  };
  /* wear(look): neues Kleid aus dem Schrank, sofort und ohne Neuladen. Zuerst die neuen Bilder holen (höchstens 2,5 s), dann alles auf einmal tauschen, so blitzt nichts. */
  const wear = async (o) => {
    LOOK_IN = o; pyj = false; if (COAT && isOut()) return;   /* draussen im Winter bleibt der Mantel, drinnen trägt sie dann das neue Kleid */
    const n = (b) => (o !== '1' && MAN[b + '_o' + o] ? b + '_o' + o : b), hair = (MKS.hair || 0) > 0, col = typeof CLO !== 'undefined' && CLO[o], w = n(hair ? 'wh_' : 'w8_'), L = [n('girl_1')];
    for (let f = 0; f < 8; f++) L.push(w + f);
    const src = []; L.forEach((b) => { src.push('img/' + b + '.webp'); if (hair) src.push('img/h/' + b + '.webp'); if (col) src.push('img/c/' + b + '.webp'); });
    await Promise.race([Promise.all(src.map((u) => new Promise((ok) => { const i = new Image(); i.onload = i.onerror = ok; i.src = u; }))), new Promise((ok) => setTimeout(ok, 2500))]);
    if (LOOK_IN === o && !G.use) setLook(want(), true);      /* sitzt oder schläft sie gerade: der Takt oben zieht es ihr danach an */
  };
  window.__x20 = { setLook, isOut, pyj: pyjSet, pyjOn: () => pyj, wear, get base() { return LOOK_IN; } };
}
// Familie: im Winter warme Kleider (gleiche Bildgrössen wie im Sommer, darum nur die Bilder tauschen; auch später erzeugte)
if (WINTER) {
  const FW = /img\/(n_(mom|dad|boy)|n_(mom|boy)_sleep|table_fam)\.webp$/, FWW = /img\/nw_(mom|dad|boy)(\d)\.webp$/;
  const famW = () => document.querySelectorAll('img').forEach((im) => { const s = im.getAttribute('src') || ''; if (FW.test(s)) im.src = s.replace('.webp', '_w.webp'); else if (FWW.test(s)) im.src = s.replace(FWW, 'img/nw_$1_w$2.webp'); });
  famW(); setInterval(famW, 1500);
}
