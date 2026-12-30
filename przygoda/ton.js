'use strict';
/* Ton-Werk (29.12.2026): echte, aufgenommene Geräusche und Instrumente statt Pieptöne.
   TONB (ton_bank.js, Musik und Stimmungen in ton_bank2.js, gebaut mit ton-traumhaus/werkzeug/bank.py): Name -> { a: [mp3 als base64, ...], l: [loopStart, loopEnd] oder nichts, g: Lautstärke }
   sfx(name, o)      ein Geräusch; bei mehreren Aufnahmen jedes Mal eine andere. o = { v: Lautstärke, w: später in s, r: Tempo/Höhe, i: feste Aufnahme, d: höchstens so lang }
   sfxLoop(name, o)  läuft, bis stop() gerufen wird; o = { v, f: Einblenden in s, m: höchstens so lang in s, mus: Musik }
                     o.at: wo es klingt, [x, Stock] oder eine Funktion dafür. Ohne Angabe: dort, wo sie steht, wenn es anfängt. at: 0 = überall gleich laut.
                     Je weiter weg sie geht, desto leiser (Daniel 30.12.2026); auf einem anderen Stock ist es still.
   sfxNah(x, f)      dieselbe Rechnung für eigene Melodien: 1 = daneben, 0 = weit weg
   sfxHalt(key, name, o)  Dauergeräusch beim Reiben und Ziehen: solange es immer wieder gerufen wird, läuft es, danach hört es weich auf
   sfxEmo(zeichen)   passendes Geräusch zu einem Bildzeichen, true wenn es eines gibt
   tone(f, d, art, v, when) spielt jetzt echte Instrumente (Marimba mit Celesta, Harfe, Marimba); die Melodien bleiben gleich. */
(function () {
  const B = window.TONB || {}, BUF = new Map(), LAST = {}, SEEN = {};
  let bus = null, soft = null, comp = null, actx = null;
  function on() {
    if (!AC) return false;
    if (actx !== AC) {
      actx = AC; comp = AC.createDynamicsCompressor(); comp.threshold.value = -10; comp.knee.value = 12; comp.ratio.value = 4; comp.attack.value = 0.004; comp.release.value = 0.18; comp.connect(AC.destination);
      bus = AC.createGain(); bus.connect(comp); soft = AC.createGain(); soft.connect(comp); BUF.clear(); warm();
    }
    return true;
  }
  /* nach einem Anruf oder nach dem Sperren des iPads schläft der Ton: beim nächsten Tippen aufwecken */
  document.addEventListener('pointerdown', () => { if (AC && AC.state !== 'running' && AC.state !== 'closed') { try { AC.resume().catch(() => {}); } catch (_) {} } }, true);

  function load(name, i) {
    const k = name + '|' + i; let e = BUF.get(k); if (e) { e.t = performance.now(); return e; }
    e = { t: performance.now(), b: null, p: null, s: 0 }; BUF.set(k, e);
    e.p = new Promise((ok) => {
      try {
        const s = atob(B[name].a[i]), u = new Uint8Array(s.length); for (let q = 0; q < s.length; q++) u[q] = s.charCodeAt(q);
        AC.decodeAudioData(u.buffer, (b) => { e.b = b; e.s = b.length * b.numberOfChannels; trim(); ok(b); }, () => ok(null));
      } catch (_) { ok(null); }
    });
    return e;
  }
  /* Speicher klein halten: lange nicht gebrauchte Aufnahmen vergessen (über etwa 90 MB) */
  function trim() {
    let sum = 0; BUF.forEach((e) => { sum += e.s; }); if (sum < 22e6) return;
    [...BUF].filter(([k, e]) => e.b && !e.use && k.slice(0, 3) !== 'in_').sort((a, b) => a[1].t - b[1].t).forEach(([k, e]) => { if (sum > 15e6) { sum -= e.s; BUF.delete(k); } });
  }
  function warm() {
    const L = []; Object.keys(B).forEach((n) => { if (n.slice(0, 3) === 'in_' || /^(schritt_|hund_wuff|plopp|zauber|schalter|lift_)/.test(n)) B[n].a.forEach((_, i) => L.push([n, i])); });
    (function next() { const q = L.shift(); if (!q || !AC) return; load(q[0], q[1]).p.then(() => setTimeout(next, 15)); })();
  }
  /* Musik und Stimmungen sind gross und kommen erst nach dem Start dazu */
  const more = () => setTimeout(() => { const s = document.createElement('script'); s.src = 'ton_bank2.js'; document.body.appendChild(s); }, 900);
  if (document.readyState === 'complete') more(); else window.addEventListener('load', more);
  const has = (n) => !!(B[n] && B[n].a.length);
  function fire(name, i, o) {
    const e = load(name, i), t0 = AC.currentTime + (o.w || 0);
    const go = (b) => {
      if (!b) return; const now = AC.currentTime; if (now - t0 > 0.6) return;
      const s = AC.createBufferSource(), g = AC.createGain(), t = Math.max(now, t0), v = (o.v === undefined ? 1 : o.v) * (B[name].g || 1);
      s.buffer = b; s.playbackRate.value = o.r || 1; g.gain.setValueAtTime(v, t); s.connect(g).connect(bus); s.start(t);
      if (o.d && o.d < b.duration / (o.r || 1)) { g.gain.setValueAtTime(v, t + o.d); g.gain.linearRampToValueAtTime(0.0001, t + o.d + (o.o || 0.12)); s.stop(t + o.d + (o.o || 0.12) + 0.02); }
      s.onended = () => { try { g.disconnect(); } catch (_) {} };
    };
    if (e.b) go(e.b); else e.p.then(go);
  }
  window.sfx = function (name, o) {
    o = o || {}; try {
      if (!has(name) || !on()) return false;
      const n = B[name].a.length, now = performance.now() + (o.w || 0) * 1000, l = LAST[name] || (LAST[name] = { t: -1e9, i: -1 });
      if (Math.abs(now - l.t) < 32) return true; l.t = now;
      let i = o.i !== undefined ? o.i % n : Math.floor(Math.random() * n); if (o.i === undefined && n > 1 && i === l.i) i = (i + 1) % n; l.i = i;
      if (o.r === undefined) o = Object.assign({ r: 0.97 + Math.random() * 0.06 }, o);
      fire(name, i, o); return true;
    } catch (_) { return false; }
  };
  /* ----- Entfernung: bis 450 Punkte voll, dann immer leiser, nach drei Bildschirmen still ----- */
  const FREI = /^(lift_fahrt|schlitten|kinderauto|heli|wind|mus_laufsteg|amb_)/, LIVE = new Set();
  const nah = window.sfxNah = (x, f) => { if (typeof G === 'undefined' || !G) return 1; if (f !== undefined && f !== G.f) return 0; const d = Math.abs(x - G.x); return d < 450 ? 1 : Math.pow(Math.max(0, 1 - (d - 450) / 2600), 1.8); };
  const seite = (x) => Math.max(-0.7, Math.min(0.7, (x - G.x) / 1500));
  setInterval(() => { if (!AC || !LIVE.size) return; LIVE.forEach((h) => h.fern()); }, 120);
  window.sfxLoop = function (name, o) {
    o = o || {}; let dead = false, s = null, g = null, tm = 0, pan = null;
    let at = o.at; if (at === undefined && !FREI.test(name) && !(typeof XO !== 'undefined' && XO) && typeof G !== 'undefined' && G) at = [G.x, G.f];
    const wo = () => (typeof at === 'function' ? at() : at), nk = () => { const p = at ? wo() : null; return p ? Math.max(o.min || 0, nah(p[0], p[1])) : 1; };
    const h = { name, stop(f) { if (dead) return; dead = true; LIVE.delete(h); clearTimeout(tm); if (e) e.use = Math.max(0, (e.use || 1) - 1); if (!g) return; const t = AC.currentTime, d = f === undefined ? 0.35 : f; try { g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(0, t, d / 3); s.stop(t + d + 0.1); setTimeout(() => { try { g.disconnect(); } catch (_) {} }, d * 1000 + 300); } catch (_) {} },
      vol(v, f) { h.v = v; if (g && !dead) g.gain.setTargetAtTime(v * nk() * (B[name].g || 1), AC.currentTime, f || 0.2); },
      fern() { if (!g || dead) return; const p = wo(), k = nk(); if (Math.abs(k - h.k) > 0.004) { h.k = k; g.gain.setTargetAtTime(h.v * k * (B[name].g || 1), AC.currentTime, 0.12); } if (pan && p) pan.pan.setTargetAtTime(seite(p[0]), AC.currentTime, 0.15); }, setAt(a) { at = a; }, get on() { return !dead; } };
    let e = null; if (!has(name) || !on()) { dead = true; return h; }
    h.v = o.v === undefined ? 1 : o.v; e = load(name, (o.i || 0) % B[name].a.length); e.use = (e.use || 0) + 1;
    e.p.then((b) => {
      if (!b || dead) return; s = AC.createBufferSource(); g = AC.createGain(); s.buffer = b; const l = B[name].l; if (l) { s.loop = true; s.loopStart = l[0]; s.loopEnd = l[1]; } if (o.r) s.playbackRate.value = o.r;
      const t = AC.currentTime; g.gain.setValueAtTime(0.0001, t); h.k = nk(); g.gain.linearRampToValueAtTime(h.v * h.k * (B[name].g || 1), t + (o.f === undefined ? 0.15 : o.f)); s.connect(g);
      if (at && AC.createStereoPanner) { pan = AC.createStereoPanner(); const p = wo(); if (p) pan.pan.value = seite(p[0]); g.connect(pan).connect(soft); } else g.connect(soft);
      if (at) setTimeout(() => { if (!dead) LIVE.add(h); }, (o.f === undefined ? 0.15 : o.f) * 1000 + 40); s.start(t, l ? l[0] : 0);
      if (o.m) tm = setTimeout(() => h.stop(0.6), o.m * 1000);
    });
    return h;
  };
  const HALT = {};
  window.sfxHalt = function (key, name, o) {
    const q = HALT[key]; if (q && q.h.on) { q.t = performance.now(); return; }
    const h = sfxLoop(name, Object.assign({ f: 0.08 }, o)), c = { h, t: performance.now() }; HALT[key] = c;
    const iv = setInterval(() => { if (performance.now() - c.t > (o && o.n || 260)) { clearInterval(iv); h.stop(0.25); } }, 60);
  };

  /* ----- Instrumente: tone() bekommt echte Klänge. Sinus = Marimba mit Celesta, Dreieck = Harfe, Rechteck und Sägezahn = dunkle Marimba (Holz-Klick). Sehr hohe Töne eine Oktave tiefer (nichts Stechendes). ----- */
  const NOTES = {}; Object.keys(B).forEach((n) => { const m = /^in_([a-z]+)_(\d+)$/.exec(n); if (m) (NOTES[m[1]] = NOTES[m[1]] || []).push(+m[2]); }); Object.values(NOTES).forEach((l) => l.sort((a, b) => a - b));
  function play(inst, f, v, when, d) {
    const L = NOTES[inst]; if (!L || !on()) return false; while (f > 2300) f /= 2; while (f < 70) f *= 2;
    const m = 69 + 12 * Math.log2(f / 440); let best = L[0]; L.forEach((n) => { if (Math.abs(n - m) < Math.abs(best - m)) best = n; });
    fire(`in_${inst}_${best}`, 0, { v, w: when || 0, r: Math.pow(2, (m - best) / 12), d, o: 0.25 }); return true;
  }
  window.sfxNote = play;
  const tone0 = tone;
  tone = function (f, d, type, v, when) {
    d = d === undefined ? 0.15 : d; v = v === undefined ? 0.12 : v;
    try {
      if (type === 'triangle') { if (d < 0.13 || f < 200) { if (play('mar', f, Math.min(1, v * 5), when, 0.5)) return; } else if (play('har', f, Math.min(1, v * 5.5), when, Math.max(0.7, d + 0.5))) return; }
      else if (type === 'square' || type === 'sawtooth') { if (play('mar', f > 900 ? f / 2 : f, Math.min(0.8, v * 5), when, 0.35)) return; }
      else if (play('glk', f, Math.min(1, v * 5.5), when, Math.max(0.5, d + 0.4))) return;
    } catch (_) {}
    tone0(f, d, type, v, when);
  };
  window.sfxBell = (f, v, d, when) => play('vib', f, Math.min(1, (v === undefined ? 0.035 : v) * 12), when || 0, Math.max(0.5, (d || 0.55) + 0.5));

  /* ----- Bildzeichen -> Geräusch (kleine Sachen im Zimmer, die man antippen kann) ----- */
  const EMO = {};
  [['💧💦🚿', 'tropfen'], ['🫧', 'blasen'], ['🌿🍃🌱🌲🌴🪴', 'blaetter'], ['🐦🕊️🪺🦜🐤', 'vogel'], ['🐱🐈', 'katze'], ['🦉', 'eule'], ['🐭🐁', 'maus'], ['🐸', 'frosch'], ['🐝', 'biene1'], ['🐴', 'pferd'], ['🐔', 'huhn'], ['🐮', 'kuh'], ['🦆', 'ente'], ['🐶', 'hund_wuff'],
    ['📖📚🗺️💌✉️📰', 'papier'], ['✏️🖍️', 'stift'], ['🪶💤😴🧣👚👖🧦🧤👗🛏️🩰', 'stoff'], ['🪙💰', 'muenzen'], ['🎳', 'bowl_pins'], ['🏀', 'ball_hupf'], ['⚽🎾🏐', 'ball_kick'], ['👠🥿👟', 'schritt_holz'], ['🧗🪜', 'leiter'],
    ['🍿', 'popp'], ['🥤🧃🥛', 'trinken'], ['🍷🥂🫒🥃', 'glas'], ['🍵☕🫖🍽️', 'porzellan'], ['🔥', 'kamin1'], ['⏰🕰️', 'uhr'], ['📸📷', 'kamera'], ['🧸', 'teddy'], ['🚂', 'zug_pfiff'], ['🚗', 'hupe'], ['🔔🛎️', 'ladenklingel'], ['🧩', 'puzzle'], ['🧱🟦', 'kloetze'], ['🔑🗝️', 'schloss_auf'], ['🥄🍴', 'glas'], ['🔪🥕', 'biss'], ['❄️⛄', 'schneeball'], ['💨', 'pusten'], ['🎉🎊', 'zauber'], ['✨⭐🌟💎👑🦋🌸💖', 'zauber']
  ].forEach(([z, n]) => { for (const c of Array.from(z.replace(/\ufe0f/g, ''))) EMO[c] = n; });
  window.sfxEmo = (z, o) => { const n = EMO[(z || '').replace(/\ufe0f/g, '')]; return n ? sfx(n, o) : false; };
  window.sfxHas = has;

  /* ----- Schritte: Holz im Haus, Gras und Schnee draussen, Stein auf der Strasse und im Keller ----- */
  const win = () => typeof WINTER !== 'undefined' && WINTER;
  window.sfxStep = () => {
    const f = G.f, out = f === 0 && G.x > WW; let n = 'schritt_holz';
    if (out || f === 12 || f === 22) n = win() ? 'schritt_schnee' : 'schritt_gras'; else if (f === 11 || f === 5 || f === 23) n = win() ? 'schritt_schnee' : 'schritt_stein'; else if (f >= 25 && f <= 30) n = 'schritt_stein'; else if (f === 42) n = 'schritt_gras';
    return sfx(n, { v: 0.5 });
  };
  /* ----- Stimmung draussen und im Keller: ganz leise, wechselt mit Ort, Tag und Jahreszeit; leiser, wenn jemand spricht ----- */
  let amb = null, ambN = '';
  const talk = () => { try { return typeof voEl !== 'undefined' && voEl && !voEl.paused && !voEl.ended; } catch (_) { return false; } };
  function want() {
    if (document.hidden) return ''; const f = G.f, n = typeof NIGHT !== 'undefined' && NIGHT;
    if (f === 0 && G.x > WW || f === 33) return win() ? 'amb_winter' : n ? 'amb_nacht' : f === 33 ? 'amb_strasse' : 'amb_garten';
    if (f === 11 || f === 5 || f === 23) return win() ? 'amb_winter' : 'amb_strasse'; if (f === 12) return win() ? 'amb_winter' : 'amb_park'; if (f === 22) return win() ? 'amb_winter' : 'amb_hof';
    if (f === 3) return win() ? 'amb_winter' : 'amb_garten'; if (f >= 28 && f <= 30) return 'amb_keller'; if (f === 42) return 'wasserfall';
    return '';
  }
  setInterval(() => {
    if (!AC || !on()) return; const w = AC.state === 'running' ? want() : '';
    if (w !== ambN) { if (amb) amb.stop(1.4); amb = null; ambN = w; if (w && has(w)) amb = sfxLoop(w, w === 'wasserfall' ? { v: 1, f: 2, at: [PW + 480, 42], min: 0.12 } : { v: 1, f: 2, at: 0 }); }
    soft.gain.setTargetAtTime(talk() ? 0.4 : 1, AC.currentTime, 0.15);
    if (amb) { const x = typeof XO !== 'undefined' && XO || G.use && G.use.dataset.inst ? 0.25 : 1; if (amb.v !== x) amb.vol(x, 0.5); }
  }, 400);
  document.addEventListener('visibilitychange', () => { if (document.hidden && amb) { amb.stop(0.2); amb = null; ambN = ''; } });
  window.__ton = { B, BUF, amb: () => ambN, NOTES };
})();
