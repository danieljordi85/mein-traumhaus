'use strict';
/* Pony-Puppe für das Springreiten (extra69.js): das Pony läuft wirklich.
   Ein Bild (img/gk_lauf.webp) enthält die Einzelteile: Körper mit Kopf, ein Vorderbein, ein Hinterbein, Schweif, Reiterin, Steigbügel.
   Jedes Teil liegt auf einem feinen Gitter und wird von Gelenken gebogen (WebGL), darum gibt es keine harten Schnitte an Knie und Hüfte.
   Die Hufe stehen beim Auftreten fest auf dem Sand (kein Rutschen): Schrittlänge und Takt kommen aus der Geschwindigkeit.
     Schritt = vier Schläge, Trab = zwei (Beine über Kreuz), Galopp = drei mit Schwebe, Sprung = eigene Haltung über dem Hindernis.
   Bild und Tabelle R macht /mnt/project-files/garten/pony-reiten/werkzeug/puppe.py. Gleiche Datei in abenteuer/ und przygoda/. */
window.PonyLauf = (function () {
  const R = /*TEILE*/{"hind": {"x": 458, "y": 456, "w": 221, "h": 516, "a": [1161, 4, 166, 387]}, "fore": {"x": 939, "y": 496, "w": 156, "h": 476, "a": [1337, 4, 117, 357]}, "tail": {"x": 36, "y": 213, "w": 563, "h": 341, "a": [4, 492, 422, 256]}, "body": {"x": 481, "y": 26, "w": 967, "h": 638, "a": [4, 4, 725, 478]}, "girl": {"x": 376, "y": -145, "w": 550, "h": 776, "a": [739, 4, 412, 582]}, "stir": {"x": 760, "y": 445, "w": 100, "h": 205, "a": [436, 492, 75, 154]}, "rein": {"a": [529, 492, 24, 24]}}/*TEILEEND*/;
  const AW = 2048, AH = 1024, GROUND = 965, CX = 800;           /* Bildmasse, Standlinie und Mitte im Pony-Bild */
  const D2R = Math.PI / 180, TAU = Math.PI * 2;
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v, ss = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, mix = (a, b, t) => a + (b - a) * t;
  /* Gelenke im Pony-Bild: Wurzel, Knie (hinten Sprunggelenk), Fessel, Huf-Mitte unten. Knick: +1 = Knie nach vorne, -1 = nach hinten */
  const HIND = { root: [585, 545], knee: [532, 728], fet: [518, 888], hoof: [524, GROUND], bend: -1, top: [500, 650] };
  const FORE = { root: [1022, 590], knee: [1003, 752], fet: [996, 888], hoof: [1002, GROUND], bend: 1, top: [530, 660] };
  const LEGS = [{ g: 'hind', J: HIND, dx: 0, near: 1 }, { g: 'fore', J: FORE, dx: 0, near: 1 }, { g: 'hind', J: HIND, dx: 104, near: 0 }, { g: 'fore', J: FORE, dx: 92, near: 0 }];

  /* ---------- Gangarten: Auftreten je Bein (Anteil am Takt), Standanteil, Schrittlänge, Hub (Bühnen-Pixel) ---------- */
  const GAIT = [
    { at: [0.5, 0.75, 0, 0.25], duty: 0.62, S: 88, H: [17, 21], bob: 2.2, per: 2, ph: 0.12, pitch: 0.7, neck: 3.2, rise: 0, lean: 0 },
    { at: [0.5, 1.0, 0, 0.5], duty: 0.42, S: 84, H: [25, 34], bob: 6.5, per: 2, ph: 0.46, pitch: 0.5, neck: 1.2, rise: 9, lean: 5 },
    { at: [0.3, 0.55, 0, 0.3], duty: 0.33, S: 104, H: [32, 42], bob: 11, per: 1, ph: 0.93, pitch: 5.6, neck: 4.5, rise: 0, lean: 4 }];
  function gaitAt(k) {                                           /* k: 0 Schritt, 1 Trab, 2 Galopp, dazwischen weicher Übergang */
    const i = k >= 1 ? 1 : 0, a = GAIT[i], b = GAIT[i + 1], t = ss(0, 1, k - i), o = {};
    for (const n of ['duty', 'S', 'rise', 'lean', 'neck']) o[n] = mix(a[n], b[n], t);
    o.at = a.at.map((v, j) => mix(v, b.at[j], t)); o.H = a.H.map((v, j) => mix(v, b.H[j], t)); o.a = a; o.b = b; o.t = t; return o;
  }
  /* Bahn eines Hufs: x vor/zurück, y Höhe, r Hufwinkel (Grad, + = Zehe nach unten hinten) */
  function foot(p, duty, S, H) {
    if (p < duty) { const s = p / duty; return { x: S / 2 - S * s, y: 0, r: s > 0.8 ? (s - 0.8) / 0.2 * 16 : 0, st: 1 }; }
    const q = (p - duty) / (1 - duty), m = -S * (1 - duty) / duty * 0.55, q2 = q * q, q3 = q2 * q;
    const x = (2 * q3 - 3 * q2 + 1) * -S / 2 + (q3 - 2 * q2 + q) * m + (-2 * q3 + 3 * q2) * S / 2 + (q3 - q2) * m;
    const l = Math.sin(Math.PI * Math.pow(q, 0.82));
    return { x, y: H * l, r: 16 * (1 - ss(0, 0.2, q)) + 62 * Math.sin(Math.PI * Math.pow(q, 0.62)) * (1 - ss(0.55, 0.95, q)) - 9 * ss(0.6, 0.9, q) * (1 - ss(0.94, 1, q)), st: 0 };
  }
  /* ---------- Sprung: Stützpunkte über w (-1 Absprung, 0 genau über dem Hindernis, 1 Landung). x, y im Körper, r Hufwinkel, g = Huf steht auf dem Boden ---------- */
  const JF = [[-1.6, -20, 0, 0, 1], [-1.4, -8, 16, 40, 0], [-1.15, 16, 44, 70, 0], [-0.8, 24, 58, 82, 0], [-0.3, 22, 62, 88, 0], [0.1, 24, 56, 80, 0], [0.5, 36, 30, 40, 0], [0.85, 46, 5, 4, 0], [1, 42, 0, 0, 1], [1.3, -14, 0, 0, 1], [1.45, -40, 10, 30, 0], [1.6, -20, 26, 50, 0]];
  const JH = [[-1.6, 10, 14, 20, 0], [-1.42, 40, 0, 0, 1], [-1.02, -36, 0, 14, 1], [-0.85, -50, 8, 36, 0], [-0.4, -46, 24, 60, 0], [0, -26, 42, 78, 0], [0.4, -2, 54, 80, 0], [0.8, 16, 42, 46, 0], [1.05, 32, 14, 6, 0], [1.2, 38, 0, 0, 1], [1.6, -30, 0, 10, 1]];
  const JP = [[-1.6, 0], [-1.35, 6], [-1, 17], [-0.6, 13], [0, 0], [0.5, -9], [0.95, -13], [1.2, -5], [1.6, 0]];            /* Neigung: + = Kopf hoch */
  function key(T, w, j) {                                        /* glatte Kurve durch die Stützpunkte */
    const n = T.length; if (w <= T[0][0]) return T[0][j]; if (w >= T[n - 1][0]) return T[n - 1][j];
    let i = 0; while (w > T[i + 1][0]) i++;
    const a = T[i], b = T[i + 1], h = b[0] - a[0], t = (w - a[0]) / h, d = (b[j] - a[j]) / h;
    const sl = (k) => { if (k <= 0 || k >= n - 1) return 0; const l = (T[k][j] - T[k - 1][j]) / (T[k][0] - T[k - 1][0]), r = (T[k + 1][j] - T[k][j]) / (T[k + 1][0] - T[k][0]); return l * r <= 0 ? 0 : 2 * l * r / (l + r); };
    const m0 = sl(i) * h, m1 = sl(i + 1) * h, t2 = t * t, t3 = t2 * t; void d;
    return (2 * t3 - 3 * t2 + 1) * a[j] + (t3 - 2 * t2 + t) * m0 + (-2 * t3 + 3 * t2) * b[j] + (t3 - t2) * m1;
  }

  /* ---------- WebGL ---------- */
  function mesh(name, cell) {
    const r = R[name], nx = Math.max(1, Math.ceil(r.w / cell)), ny = Math.max(1, Math.ceil(r.h / cell)), P = [], U = [], I = [];
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const u = i / nx, v = j / ny; P.push(r.x + u * r.w, r.y + v * r.h); U.push((r.a[0] + u * r.a[2]) / AW, (r.a[1] + v * r.a[3]) / AH); }
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const k = j * (nx + 1) + i; I.push(k, k + 1, k + nx + 1, k + 1, k + nx + 2, k + nx + 1); }
    return { P: new Float32Array(P), U, I, n: P.length / 2 };
  }
  const rot = (a) => [Math.cos(a), Math.sin(a)];
  /* Umformung: Punkt um Ruhelage p drehen (Winkel a, Bildschirm, y nach unten) und nach q legen */
  const bone = (p, q, a, s) => { const [c, n] = rot(a), k = s || 1; return [c * k, -n * k, n * k, c * k, q[0] - (c * p[0] - n * p[1]) * k, q[1] - (n * p[0] + c * p[1]) * k]; };
  const ap = (m, x, y) => [m[0] * x + m[1] * y + m[4], m[2] * x + m[3] * y + m[5]];

  function create(k) {                                           /* k = Bühnen-Pixel pro Bild-Pixel; Leinwand in Bühnen-Pixeln */
    const CW = 760, CH = 680, FX = 380, FY = 610;               /* Leinwand, Punkt unter dem Pony */
    const cv = document.createElement('canvas'); cv.className = 'gk-i gk-lauf';
    const res = clamp((window.devicePixelRatio || 1) * (window.__ponyRes || Math.min(innerWidth / 1024, innerHeight / 768) || 1), 1, 2);
    cv.width = Math.round(CW * res); cv.height = Math.round(CH * res); cv.style.cssText = `width:${CW}px;height:${CH}px`;
    const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: !!window.__ponyShot });
    if (!gl) return null;
    const A = { cv, CW, CH, FX, FY, ready: false, lost: false };
    const M = { hind: mesh('hind', 13), fore: mesh('fore', 13), tail: mesh('tail', 24), body: mesh('body', 26), girl: mesh('girl', 22), stir: mesh('stir', 60) };
    const REIN = 12;
    /* Reihenfolge von hinten nach vorne */
    const ORDER = [['leg', 2], ['leg', 3], ['tail'], ['body'], ['leg', 0], ['leg', 1], ['girl'], ['stir'], ['rein']];
    let nv = 0; const idx = [], uv = [], sh = [];
    for (const o of ORDER) {
      if (o[0] === 'rein') { o.base = nv; const a = R.rein.a; for (let i = 0; i <= REIN; i++) { uv.push((a[0] + 12) / AW, a[1] / AH, (a[0] + 12) / AW, (a[1] + a[3]) / AH); sh.push(1, 1); if (i < REIN) { const q = nv + i * 2; idx.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } } nv += (REIN + 1) * 2; continue; }
      const m = M[o[0] === 'leg' ? LEGS[o[1]].g : o[0]]; o.m = m; o.base = nv; uv.push(...m.U); m.I.forEach((i) => idx.push(i + nv)); for (let i = 0; i < m.n; i++) sh.push(o[0] === 'leg' && !LEGS[o[1]].near ? 0.74 : 1); nv += m.n;
    }
    const V = new Float32Array(nv * 2);
    /* Gewichte einmal ausrechnen */
    const wLeg = {};
    for (const g of ['hind', 'fore']) {
      const m = M[g], J = g === 'hind' ? HIND : FORE, W = new Float32Array(m.n * 4);
      for (let i = 0; i < m.n; i++) {
        const y = m.P[i * 2 + 1], up = ss(J.top[0], J.top[1], y), lo = ss(J.knee[1] - 42, J.knee[1] + 42, y), ho = ss(J.fet[1] - 26, J.fet[1] + 24, y);
        W[i * 4] = 1 - up; W[i * 4 + 1] = up * (1 - lo); W[i * 4 + 2] = lo * (1 - ho); W[i * 4 + 3] = ho;
      }
      wLeg[g] = W;
    }
    const wBody = new Float32Array(M.body.n * 2);
    for (let i = 0; i < M.body.n; i++) {
      const x = M.body.P[i * 2], y = M.body.P[i * 2 + 1];
      wBody[i * 2] = ss(0, 1, ((x - 960) * 0.62 + (470 - y) * 0.78) / 300);                                                   /* Hals und Kopf */
      const e = 1 - Math.hypot((x - 985) / 140, (y - 330) / 200); wBody[i * 2 + 1] = clamp(e * 1.4, 0, 1) * ss(900, 960, x);     /* Mähne schwingt */
    }
    const wGirl = new Float32Array(M.girl.n * 3);
    for (let i = 0; i < M.girl.n; i++) {
      const x = M.girl.P[i * 2], y = M.girl.P[i * 2 + 1], leg = ss(330, 440, y);                                              /* Unterschenkel bleibt im Bügel */
      const hand = ss(800, 880, x) * ss(210, 240, y) * (1 - ss(290, 320, y)) * 0.55;
      wGirl[i * 3] = Math.max(leg, hand); wGirl[i * 3 + 1] = ss(0, 1, (690 - x) / 300) * (1 - ss(262, 300, y)) * ss(-40, 20, y);  /* Haare */
      wGirl[i * 3 + 2] = ss(300, 120, y);
    }
    let prog, bufV, tex;
    const img = new Image();
    function setup() {
      const s = (t, src) => { const o = gl.createShader(t); gl.shaderSource(o, src); gl.compileShader(o); return o; };
      prog = gl.createProgram();
      gl.attachShader(prog, s(gl.VERTEX_SHADER, 'attribute vec2 p,t;attribute float h;uniform vec2 z;varying vec2 u;varying float d;void main(){u=t;d=h;gl_Position=vec4(p.x*z.x-1.,1.-p.y*z.y,0.,1.);}'));
      gl.attachShader(prog, s(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec2 u;varying float d;uniform sampler2D s;void main(){vec4 c=texture2D(s,u);gl_FragColor=vec4(c.rgb*mix(vec3(.84,.76,.73),vec3(1.),(d-.74)/.26),c.a);}'));
      gl.linkProgram(prog); gl.useProgram(prog);
      const buf = (n, d, c) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, n === 'p' ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW); const l = gl.getAttribLocation(prog, n); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, c, gl.FLOAT, false, 0, 0); return b; };
      buf('t', new Float32Array(uv), 2); buf('h', new Float32Array(sh), 1); bufV = buf('p', V, 2);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
      gl.uniform2f(gl.getUniformLocation(prog, 'z'), 2 / CW, 2 / CH);
      tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0);
      A.ready = !gl.isContextLost();
    }
    cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); A.ready = false; });
    cv.addEventListener('webglcontextrestored', () => { try { setup(); } catch (_) {} });
    let nochmal = false;                                         /* falls der Browser das Bild nicht als Textur nimmt (fremde Herkunft): einmal als Datei holen */
    img.onload = () => { try { setup(); } catch (e) { if (nochmal) { console.warn('Pony', e); return; } nochmal = true; fetch('img/gk_lauf.webp').then((r) => r.blob()).then((b) => { img.src = URL.createObjectURL(b); }).catch(() => {}); } };
    img.src = 'img/gk_lauf.webp';

    /* ---------- Zustand ---------- */
    const st = A.st = { ph: 0.1, k: 0, v: 0, t: 0, amp: 0, windy: 0, last: [0, 0, 0, 0] };
    const px = (sx) => sx / k;                                   /* Bühne -> Bild */
    /* dt Sekunden, v Bühnen-Pixel pro Sekunde, gait Zielwert 0..2, J = null oder {w, h, s} (Sprung-Fortschritt, Höhe, Stärke) */
    A.step = (dt, v, gait, J, onHoof) => {
      st.t += dt; st.v = v; st.k += clamp(gait - st.k, -dt * 1.6, dt * 1.6);
      const g = gaitAt(st.k); st.amp += (clamp(v / 70, 0, 1) - st.amp) * Math.min(1, dt * 6);
      const S = Math.max(g.S * st.amp, 8); st.windy += (clamp(v / 420, 0, 1.15) - st.windy) * Math.min(1, dt * 3);
      const jw = J ? ss(-1.6, -1.38, J.w) * (1 - ss(1.38, 1.6, J.w)) * J.s : 0;
      st.ph += v > 4 ? dt * v * g.duty / S : 0; if (J && J.w > 0.6 && J.w < 1.38) st.ph = 0.82;
      const bobOf = (q) => { const c = (st.ph - q.ph) * TAU * q.per; return [q.bob * Math.cos(c), q.pitch * Math.cos((st.ph - (q.per === 1 ? 0.12 : 0.05)) * TAU * q.per)]; };
      const b0 = bobOf(g.a), b1 = bobOf(g.b), am = st.amp * (1 - jw);
      let up = mix(b0[0], b1[0], g.t) * am, pitch = mix(b0[1], b1[1], g.t) * am;
      const breathe = Math.sin(st.t * 1.9) * (1 - st.amp); up += breathe * 0.7 - 2.5 * st.amp;
      const h = J ? J.h : 0, jp = J ? key(JP, J.w, 1) * J.s : 0;
      if (J) { up += h; pitch = pitch + jp; up -= 7 * jw * (ss(-1.6, -1.25, J.w) * (1 - ss(-1.2, -1, J.w)) + ss(1, 1.15, J.w) * (1 - ss(1.2, 1.5, J.w))); }  /* kurz einknicken beim Absprung und bei der Landung */
      /* Beine */
      const C = [790, 520], bA = -pitch * D2R, B = bone(C, [C[0], C[1] - px(up)], bA); A.lastUp = up; A.lastPitch = pitch;
      const legs = LEGS.map((L, i) => {
        const fore = L.g === 'fore', J0 = L.J; let p = (st.ph - g.at[i]) % 1; if (p < 0) p += 1;
        const f = foot(p, g.duty, S, g.H[fore ? 1 : 0] * (0.25 + 0.75 * st.amp) * (st.amp > 0.03 ? 1 : 0)); let fx = f.x, fy = f.y, fr = f.r * st.amp, gr = 1;
        if (onHoof && !jw && st.amp > 0.4 && f.st && !st.last[i]) onHoof(i); st.last[i] = f.st;
        if (!f.st) gr = 0.45;
        if (jw > 0) { const w = J.w + (L.near ? -0.03 : 0.03), T = fore ? JF : JH, e = L.near ? 4 : -4; fx = mix(fx, key(T, w, 1) + e, jw); fy = mix(fy, key(T, w, 2), jw); fr = mix(fr, key(T, w, 3), jw); gr = mix(gr, clamp(key(T, w, 4), 0, 1), jw); }
        const hx = J0.hoof[0] + px(fx) + (fore ? 0 : 6), hy = J0.hoof[1] - px(fy) - Math.abs(Math.sin(fr * D2R)) * 36;
        const inB = ap(B, hx, hy), T = [mix(inB[0], hx, gr), mix(inB[1], hy, gr)];                         /* in der Luft geht der Huf mit dem Körper mit, am Boden steht er fest */
        if (T[1] > GROUND) T[1] = GROUND;
        const a = -(-fr) * D2R + bA * (1 - gr);                                                              /* Huf abknicken: Zehe nach hinten unten */
        const pv = [J0.fet[0] - J0.hoof[0], J0.fet[1] - J0.hoof[1]], [c, n] = rot(a), F = [T[0] + c * pv[0] - n * pv[1], T[1] + n * pv[0] + c * pv[1]];
        const rs = [J0.root[0] + clamp(px(fx) * 0.2, -26, 26), J0.root[1] - px(fy) * 0.12], r0 = ap(B, rs[0], rs[1]);
        const l1 = Math.hypot(J0.knee[0] - J0.root[0], J0.knee[1] - J0.root[1]), l2 = Math.hypot(J0.fet[0] - J0.knee[0], J0.fet[1] - J0.knee[1]);
        let dx = F[0] - r0[0], dy = F[1] - r0[1], d = Math.hypot(dx, dy); const sc = d > (l1 + l2) * 0.997 ? d / ((l1 + l2) * 0.997) : 1;      /* fehlt ein wenig Länge, streckt sich das Bein leicht */
        const a1 = l1 * sc, a2 = l2 * sc; d = Math.max(d, Math.abs(a1 - a2) + 2);
        const th = Math.atan2(dy, dx), al = Math.acos(clamp((a1 * a1 + d * d - a2 * a2) / (2 * a1 * d), -1, 1)), q = th - al * J0.bend;
        const K = [r0[0] + Math.cos(q) * a1, r0[1] + Math.sin(q) * a1];
        const r1 = Math.atan2(J0.knee[1] - J0.root[1], J0.knee[0] - J0.root[0]), r2 = Math.atan2(J0.fet[1] - J0.knee[1], J0.fet[0] - J0.knee[0]);
        const A1 = q - r1, A2 = Math.atan2(F[1] - K[1], F[0] - K[0]) - r2;
        return { b: B, u: bone(J0.root, r0, A1, sc), l: bone(J0.knee, K, A2, sc), h: bone(J0.fet, F, a), dx: L.dx };
      });
      /* Kopf, Reiterin, Schweif */
      const nk = J ? (-jp * 0.55 - 6 * (1 - J.w * J.w) * (Math.abs(J.w) < 1 ? 1 : 0)) * jw : 0;
      const neck = (g.neck * (g.t > 0.5 && st.k > 1 ? Math.cos((st.ph - 0.62) * TAU) : Math.sin(st.ph * TAU * 2)) * am + breathe * 1.1 + nk) * D2R;
      const two = jw * (J ? ss(-1.25, -0.8, J.w) * (1 - ss(0.75, 1.2, J.w)) : 0);                             /* leichter Sitz im Sprung */
      const rise = g.rise * (0.5 + 0.5 * Math.cos((st.ph - 0.2) * TAU)) * am + 13 * two + (st.k > 1.4 ? 2.5 * (1 + Math.cos((st.ph - 0.05) * TAU)) * am : 0);
      const lean = (g.lean * (st.k > 1 ? 1 + 0.5 * Math.cos((st.ph - 0.1) * TAU) : 1) * st.amp * (1 - jw) + 21 * two + pitch * 0.72 * (1 - two * 0.4)) * D2R;     /* bleibt aufrecht, wenn das Pony sich neigt */
      write(B, bA, legs, neck, rise, lean, J, jw);
      if (A.ready) draw();
    };
    function write(B, bA, legs, neck, rise, lean, J, jw) {
      const X = (x) => FX + (x - CX) * k, Y = (y) => FY + (y - GROUND) * k;
      const lag = st.t, wv = 0.35 + st.windy, spd = 2.2 + st.windy * 6.5;
      for (const o of ORDER) {
        let j = o.base * 2; const m = o.m;
        if (o[0] === 'leg') {
          const L = legs[o[1]], W = wLeg[LEGS[o[1]].g], T = [L.b, L.u, L.l, L.h];
          for (let i = 0; i < m.n; i++) {
            const x = m.P[i * 2], y = m.P[i * 2 + 1]; let ax = 0, ay = 0;
            for (let q = 0; q < 4; q++) { const w = W[i * 4 + q]; if (w) { const t = T[q]; ax += w * (t[0] * x + t[1] * y + t[4]); ay += w * (t[2] * x + t[3] * y + t[5]); } }
            V[j++] = X(ax + L.dx); V[j++] = Y(ay);
          }
        } else if (o[0] === 'body') {
          for (let i = 0; i < m.n; i++) {
            let x = m.P[i * 2], y = m.P[i * 2 + 1]; const w = wBody[i * 2], mw = wBody[i * 2 + 1];
            if (w) { const [c, n] = rot(-neck * w), dx = x - 1010, dy = y - 430; x = 1010 + c * dx - n * dy; y = 430 + n * dx + c * dy; }
            if (mw) { const q = Math.sin(lag * spd - (y - 100) * 0.016 + x * 0.004); x += mw * (-10 * st.windy + 7 * wv * q); y += mw * (4 * wv * Math.sin(lag * spd * 1.1 - y * 0.02 + 1) + (J ? -9 * jw * J.w * -1 : 0)); }
            const p = ap(B, x, y); V[j++] = X(p[0]); V[j++] = Y(p[1]);
          }
        } else if (o[0] === 'tail') {
          for (let i = 0; i < m.n; i++) {
            const dx = m.P[i * 2] - 552, dy = m.P[i * 2 + 1] - 388, s = clamp(Math.hypot(dx, dy) / 500, 0, 1.1);
            const a = s * ((1 - st.windy) * -0.95) + s * s * 0.3 * wv * Math.sin(lag * spd - 3.4 * s) + s * s * 0.1 * Math.sin(lag * spd * 1.7 - 5 * s + 1) + (J ? s * 0.2 * jw * J.w : 0);   /* langsam: der Schweif hängt, schnell: er weht */
            const [c, n] = rot(a), p = ap(B, 552 + c * dx - n * dy, 388 + n * dx + c * dy); V[j++] = X(p[0]); V[j++] = Y(p[1]);
          }
        } else if (o[0] === 'girl' || o[0] === 'stir') {
          const g = o[0] === 'girl';
          for (let i = 0; i < m.n; i++) {
            const x0 = m.P[i * 2] + (g ? 0 : 38), y0 = m.P[i * 2 + 1], fixd = ap(B, x0, y0);
            if (!g) { V[j++] = X(fixd[0]); V[j++] = Y(fixd[1]); continue; }
            let x = x0, y = y0; const hw = wGirl[i * 3 + 1];
            if (hw) { const q = Math.sin(lag * spd * 0.95 - (690 - x) * 0.012 + y * 0.004); y += hw * (15 * wv * q + 34 * (1 - st.windy) * hw + (J ? 26 * jw * J.w : 0)); x += hw * (6 * wv * Math.sin(lag * spd * 0.8 + y * 0.02) + 26 * (1 - st.windy) * hw); }
            const [c, n] = rot(lean), dx = x - 735, dy = y - 345; x = 735 + c * dx - n * dy + px(rise) * 0.35; y = 345 + n * dx + c * dy - px(rise);
            const p = ap(B, x, y), w = wGirl[i * 3]; V[j++] = X(mix(p[0], fixd[0], w)); V[j++] = Y(mix(p[1], fixd[1], w));
          }
        } else {                                                 /* Zügel: von der Faust zum Ring am Halfter, leicht durchhängend */
          const [c, n] = rot(lean), dx = 884 - 735, dy = 262 - 345, f0 = ap(B, 735 + c * dx - n * dy + px(rise) * 0.35, 345 + n * dx + c * dy - px(rise)), f1 = ap(B, 884, 262), a = [mix(f0[0], f1[0], 0.5), mix(f0[1], f1[1], 0.5)];
          const [c2, n2] = rot(-neck), ex = 1331 - 1010, ey = 330 - 430, b = ap(B, 1010 + c2 * ex - n2 * ey, 430 + n2 * ex + c2 * ey), sag = 40 + 8 * Math.sin(lag * spd);
          for (let i = 0; i <= REIN; i++) { const t = i / REIN, x = mix(a[0], b[0], t), y = mix(a[1], b[1], t) + sag * 4 * t * (1 - t), tx = b[0] - a[0], ty = b[1] - a[1] + sag * 4 * (1 - 2 * t), l = Math.hypot(tx, ty); V[j++] = X(x + ty / l * 7); V[j++] = Y(y - tx / l * 7); V[j++] = X(x - ty / l * 7); V[j++] = Y(y + tx / l * 7); }
        }
      }
    }
    function draw() { gl.clear(gl.COLOR_BUFFER_BIT); gl.bindBuffer(gl.ARRAY_BUFFER, bufV); gl.bufferSubData(gl.ARRAY_BUFFER, 0, V); gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0); }
    return A;
  }
  let one = null;
  return { get: (k) => { if (!one) { try { one = create(k); } catch (e) { console.warn('Pony', e); one = null; } } return one; }, GAIT, key };
})();
