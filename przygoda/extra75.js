'use strict';
/* Überall, wo etwas so aussieht, als könnte man es benutzen, passiert auch etwas (Daniel 28.12.2026): Zuhause, Bibliothek, Feuerwehr, Schule und die Zimmer der Freunde.
   Gleiche Datei in abenteuer/ und przygoda/, Sprache aus <html lang>. Braucht extra61.js (Werkzeug V) und extra74.js (Sachen in der Hand, Figur vor dem Spiegel). */
(function () {
  const V = window.__vl, AS = window.__as; if (!V || !V.hot || !AS || !AS.hold) return;
  const PL = document.documentElement.lang === 'pl' || /przygoda/.test(location.pathname), PRE = PL ? 'thpa_' : 'tha_', T = (d, p) => (PL ? p : d);
  const rnd2 = (n) => Math.floor(Math.random() * n), pop = (e) => { e.classList.remove('boing'); void e.offsetWidth; e.classList.add('boing'); };
  /* Tippfläche ganz unten im Stockwerk: Personen und Dinge, die davor stehen, gehen vor */
  const under = (d) => { const fl = d.parentNode, a = Array.from(fl.children).find((c) => c.dataset && c.dataset.act && !c.classList.contains('panel')); if (a) fl.insertBefore(d, a); return d; };
  const MP = (n, w, h) => { MAN[n] = { w, h, box: [0, 0, w, h] }; };

  /* ===================== Zuhause: Kamin ===================== */
  {
    const F_ = floors[0], im = Array.from(F_.querySelectorAll('.panel img')).find((i) => /p_fire(_s)?\.jpg$/.test(i.getAttribute('src') || ''));
    if (im) {
      const snd = () => { if (G.f !== 0 || stage.classList.contains('nofire') || Math.abs(G.x - 1660) > 700 || document.hidden) return; V.noise(0.03 + Math.random() * 0.03, 0.05, 2200); if (Math.random() < 0.4) setTimeout(() => V.noise(0.02, 0.04, 3200), 90); };
      let until = 0; setInterval(() => { if (Date.now() < until) snd(); }, 170);
      ACT.atfire = (x) => walkTo(G.x < 1660 ? 1500 : 1820, 706, () => {
        G.face = G.x < 1660 ? 1 : -1; const off = !stage.classList.contains('nofire');
        if (off) { stage.classList.add('nofire'); im.src = 'img/p_fire_s.jpg'; until = 0; V.noise(0.6, 0.06, 1200); for (let i = 0; i < 3; i++) setTimeout(() => fx('💨', 1640 + i * 20, 560, 0, 1), i * 160); lgToast(T('Das Feuer ist aus.', 'Ogień zgasł.'), 2200); }
        else { stage.classList.remove('nofire'); im.src = 'img/p_fire.jpg'; tone(180, 0.25, 'sawtooth', 0.03); V.noise(0.4, 0.07, 900); until = Date.now() + 9000; fx('✨', 1648, 560, 0, 4); lgToast(T('Das Feuer knistert. So schön warm!', 'Ogień wesoło trzaska. Jak ciepło!'), 2600); }
      });
      const d = under(V.hot(0, 1446, 336, 396, 290, 'atfire', 1650)); d.style.zIndex = 600;
    }
  }

  /* ===================== Zuhause: kleine Sachen, die vorher nur gewackelt haben ===================== */
  {
    const near = (x, then) => walkTo(x + (x > G.x ? -120 : 120), 700, () => { if (!V.free()) return; G.face = x > G.x ? 1 : -1; then(); });
    const eat = (n, w, g, txt) => { AS.hold(`img/at_${n}.webp`, w, 5200, g); lgToast(txt, 2600); for (let i = 0; i < 3; i++) setTimeout(() => { V.noise(0.05, 0.06, 1400); tone(300 + i * 40, 0.06, 'triangle', 0.05); }, 1500 + i * 1100); setTimeout(() => { if (G.f === 0) fx('😋', G.x, G.y - 300, 0, 1); }, 5000); };
    const mach = (n, fn) => (SPR[n] || []).forEach((e) => { if (e.dataset.act !== 'poke') return; e.dataset.act = 'at_' + n; ACT['at_' + n] = fn; });
    const wupp = (e) => { pop(e); };
    mach('vase', (x, e) => near(x, () => { wupp(e); V.chime(1175); AS.hold('img/at_blume.webp', 34, 15000, 34); fx('🌸', x, WALL - 160, 0, 4); lgToast(T('Eine Blume für dich. Mmm, sie duftet fein!', 'Kwiatek dla ciebie. Mmm, jak pięknie pachnie!'), 2800); }));
    mach('kitchen_counter', (x, e) => near(x, () => { wupp(e); for (let i = 0; i < 6; i++) tone(150 + (i % 2) * 18, 0.16, 'sawtooth', 0.02, i * 0.13); setTimeout(() => { V.chime(1568); eat('muffin', 42, 14, T('Ein Muffin für dich. Lecker!', 'Babeczka dla ciebie. Pycha!')); }, 850); }));
    mach('picnic', (x, e) => near(x, () => { wupp(e); V.chime(1319); eat('erdbeere', 32, 14, T('Mmm, süsse Erdbeeren!', 'Mmm, słodkie truskawki!')); }));
    mach('x_canes', (x, e) => near(x, () => { wupp(e); V.chime(1568); eat('zucker', 28, 16, T('Eine Zuckerstange! Mmm!', 'Laska cukrowa! Mmm!')); }));
    /* der zweite Stuhl am Tisch: hinsetzen */
    (SPR.chair || []).forEach((e) => { if (e.dataset.act !== 'poke') return; const l = parseFloat(e.style.left), w = parseFloat(e.style.width), x = l + w / 2; e.dataset.act = 'vlsit'; e.sx = x + 6; e.sy = WALL + 46; e.ss = 0.86; });
    /* Geschenke und Schlitten: schütteln, dann springt eine Überraschung heraus */
    const UEB = [['op_x_teddy', 110], ['ball', 70], ['doll2', 110], ['ac_tiara', 60], ['op_x_ball', 80], ['doll4', 110]]; let un = rnd2(6), run = false;
    const surprise = (x, y, e) => {
      if (run) return; run = true; [0, 200, 400].forEach((w) => setTimeout(() => { wupp(e); V.noise(0.08, 0.05, 700); }, w));
      setTimeout(() => {
        const [n, h] = UEB[un++ % UEB.length], m = MAN[n] || (typeof ACCM !== 'undefined' && ACCM[n] && { w: ACCM[n][0], h: ACCM[n][1] }) || { w: 1, h: 1 }, i = $('img', 'at-ueb', floors[0]); i.src = `img/${n}.webp`; i.style.cssText = `height:${h}px;left:${x - h * m.w / m.h / 2}px;top:${y - h}px;z-index:${e.style.zIndex * 1 + 1}`;
        [784, 988, 1319].forEach((f, q) => V.chime(f, q * 0.1)); fx('✨', x, y - 60, 0, 5); lgToast(T('Überraschung!', 'Niespodzianka!'), 2200); setTimeout(() => { i.remove(); run = false; }, 3300);
      }, 750);
    };
    mach('x_gifts', (x, e) => near(x, () => surprise(x, WALL - 40, e)));
    mach('x_sleigh', (x, e) => near(x, () => { for (let i = 0; i < 5; i++) tone(2093 + (i % 2) * 260, 0.09, 'sine', 0.04, i * 0.13); surprise(x, 660, e); }));
    /* Nussknacker: tanzt zu seinem Marsch (Tschaikowski) und knackt eine Nuss */
    let nk = false;
    mach('x_nutcracker', (x, e) => near(x, () => {
      if (nk) return; nk = true; const q = 0.17, M = [[587, 1], [587, 0.33], [587, 0.33], [587, 0.34], [659, 1], [587, 1], [740, 1], [587, 1], [784, 1], [587, 2]]; let t = 0;
      M.forEach(([f, l]) => { tone(f, l * q * 1.1, 'triangle', 0.08, t); t += l * q * 1.35; }); e.style.transformOrigin = '50% 100%'; const t0 = performance.now(), T1 = t * 1000 + 300;
      (function tanz(n) { const d = n - t0; if (d > T1) { e.style.transform = ''; nk = false; tone(1200, 0.03, 'square', 0.12); V.noise(0.05, 0.12, 1800); fx('🌰', x, WALL - 120, 0, 3); lgToast(T('Knack! Der Nussknacker hat eine Nuss geknackt.', 'Trzask! Dziadek do orzechów rozłupał orzech.'), 2800); return; } e.style.transform = `translateY(${-Math.abs(Math.sin(d / 115)) * 14}px) rotate(${Math.sin(d / 230) * 7}deg)`; requestAnimationFrame(tanz); })(t0);
    }));
    /* Schneemann: Schneeballschlacht */
    let sb = false; const ball = (x0, y0, x1, y1, ms, then) => { const b = $('div', 'at-schnee', floors[0]), t0 = performance.now(); (function f(n) { const k = Math.min(1, (n - t0) / ms); b.style.transform = `translate(${x0 + (x1 - x0) * k - 13}px,${y0 + (y1 - y0) * k - Math.sin(k * Math.PI) * 90 - 13}px)`; if (k < 1) requestAnimationFrame(f); else { b.remove(); V.noise(0.12, 0.09, 1500); for (let i = 0; i < 7; i++) { const s = $('div', 'at-flock', floors[0]); s.style.cssText = `left:${x1}px;top:${y1}px;--x:${(i - 3) * 16}px;--y:${-30 - (i * 37) % 40}px`; setTimeout(() => s.remove(), 700); } then(); } })(t0); };
    mach('x_snowman', (x, e) => { const s = x > G.x ? -1 : 1; walkTo(x + s * 290, 706, () => {
      if (sb || !V.free()) return; sb = true; G.face = -s; const gy = G.y - 190; tone(500, 0.1, 'sine', 0.05);
      ball(G.x - s * 30, gy, x, WALL - 60, 620, () => { pop(e); tone(620, 0.1, 'triangle', 0.07); setTimeout(() => ball(x + s * 40, WALL - 70, G.x, G.y - 170, 640, () => { fx('❄️', G.x, G.y - 200, 0, 4); [659, 784, 988].forEach((f, i) => tone(f, 0.12, 'sine', 0.06, i * 0.09)); lgToast(T('Schneeballschlacht! Der Schneemann wirft zurück.', 'Bitwa na śnieżki! Bałwan odrzuca śnieżkę.'), 2800); sb = false; }), 500); });
    }); });
    /* Rentier: mit einer Karotte füttern */
    mach('x_reindeer', (x, e) => near(x, () => { AS.hold('img/at_karotte.webp', 44, 2300, 20); lgToast(T('Eine Karotte für das Rentier!', 'Marchewka dla renifera!'), 2600); [900, 1350, 1800].forEach((w) => setTimeout(() => { V.noise(0.06, 0.09, 1300); wupp(e); }, w)); setTimeout(() => { fx('❤️', x, 560, 0, 4); for (let i = 0; i < 4; i++) tone(2093 + (i % 2) * 260, 0.09, 'sine', 0.04, i * 0.13); }, 2350); }));
  }

  /* ===================== Bücher und Globus (Schule, Bibliothek, Zimmer vom Freund) ===================== */
  const FAKT = PL ? ['Na globusie jest dużo niebieskiego. To woda: morza i oceany.', 'Ziemia obraca się w jeden dzień dookoła. Dlatego jest dzień i noc.', 'Na samej górze jest biegun północny. Tam mieszkają niedźwiedzie polarne.', 'Pingwiny żyją na południu Ziemi, a niedźwiedzie polarne na północy.', 'Największy ocean to Ocean Spokojny.', 'Afryka to ląd, na którym żyją dzikie słonie, lwy i żyrafy.']
    : ['Auf dem Globus ist ganz viel blau. Das ist Wasser: Meere und Ozeane.', 'Die Erde dreht sich in einem Tag einmal rundherum. Darum gibt es Tag und Nacht.', 'Ganz oben ist der Nordpol. Dort leben die Eisbären.', 'Pinguine leben im Süden der Erde, Eisbären im Norden.', 'Das grösste Meer heisst Pazifik.', 'In Afrika leben wilde Elefanten, Löwen und Giraffen.'];
  let fk = rnd2(6);
  ACT.atglob = (x, el) => walkTo(x + (el.dataset.dx * 1 || 0), 700, () => { if (!V.free()) return; for (let i = 0; i < 6; i++) tone(520 + i * 60, 0.05, 'triangle', 0.04, i * 0.07); fx('🌍', x, el.offsetTop + 20, G.f, 3); lgToast(FAKT[fk++ % FAKT.length], 5200); });
  ACT.atbooks = (x) => walkTo(x, 690, () => { if (V.free()) openBooks(x); });
  /* Schulzimmer */
  under(V.hot(4, 1868, 306, 330, 270, 'atbooks', 2030)); under(V.hot(4, 1888, 146, 122, 160, 'atglob', 1950));
  /* Bibliothek: alle Regale */
  under(V.hot(14, 576, 130, 56, 78, 'atglob', 604)); under(V.hot(14, 168, 56, 174, 330, 'atbooks', 330)); under(V.hot(14, 364, 56, 282, 300, 'atbooks', 500)); under(V.hot(14, 660, 56, 150, 290, 'atbooks', 730));
  /* Zimmer vom Freund */
  under(V.hot(21, 680, 46, 110, 118, 'atglob', 734)); under(V.hot(21, 208, 296, 128, 70, 'atbooks', 280));

  V.css(`
.at-ueb{position:absolute;pointer-events:none;animation:atueb 3.3s ease-out forwards}
@keyframes atueb{0%{transform:translateY(60px) scale(.2);opacity:0}10%{opacity:1}22%{transform:translateY(-130px) scale(1.1) rotate(-8deg)}34%{transform:translateY(-96px) scale(1) rotate(5deg)}80%{transform:translateY(-100px) scale(1);opacity:1}100%{transform:translateY(-120px) scale(.9);opacity:0}}
.at-schnee{position:absolute;left:0;top:0;width:26px;height:26px;border-radius:50%;z-index:800;pointer-events:none;background:radial-gradient(circle at 35% 30%,#fff 0 40%,#dcebfa 75%,#b9d3ec);box-shadow:0 3px 5px rgba(60,90,130,.3)}
.at-flock{position:absolute;width:11px;height:11px;border-radius:50%;background:#fff;z-index:801;pointer-events:none;box-shadow:0 1px 2px rgba(60,90,130,.35);animation:atflock .7s ease-out forwards}
@keyframes atflock{40%{opacity:1}100%{transform:translate(var(--x),var(--y));opacity:0}}
`);
  /* ===================== Bei den Freunden: Plätze zum Sitzen und Teleskop ===================== */
  under(V.seat(19, 330, 340, 114, 110, 386, 486, 0.72)); under(V.seat(19, 762, 340, 108, 110, 816, 486, 0.72));   /* gelb: Hocker am Tisch */
  under(V.seat(20, 512, 300, 250, 155, 640, 500, 0.72));                                                        /* lila: Fensterbank */
  { const d = under(V.hot(21, 925, 206, 120, 152, 'attele', 985)); d.style.zIndex = 4; ACT.attele = (x) => walkTo(x - 120, 690, () => { if (!V.free()) return; G.face = 1; xOpen('tele', stv, x, stStart); }); }

  /* ===================== Lila Zimmer: auf der Bühne singen ===================== */
  {
    const Q = { c: 262, d: 294, e: 330, f: 349, g: 392, a: 440, h: 494, C: 523 };
    /* Lieder: alte Volkslieder und Beethoven. Zeile = [Text, Noten "Ton+Länge"] */
    const JAK = (t) => [[t[0], 'c1 d1 e1 c1'], [t[1], 'c1 d1 e1 c1'], [t[2], 'e1 f1 g2'], [t[3], 'e1 f1 g2'], [t[4], 'g.5 a.5 g.5 f.5 e1 c1'], [t[5], 'g.5 a.5 g.5 f.5 e1 c1'], [t[6], 'd1 g1 c2'], [t[7], 'd1 g1 c2']];
    const SONG = PL ? [
      ['Wlazł kotek na płotek', [['Wlazł kotek', 'g1 e1 e1'], ['na płotek', 'f1 d1 d1'], ['i mruga,', 'c1 e1 g2'], ['ładna to', 'g1 e1 e1'], ['piosenka,', 'f1 d1 d1'], ['niedługa.', 'c1 e1 c2']]],
      ['Panie Janie', JAK(['Panie Janie,', 'Panie Janie,', 'rano wstań,', 'rano wstań!', 'Wszystkie dzwony biją,', 'wszystkie dzwony biją:', 'bim, bam, bom,', 'bim, bam, bom!'])],
      ['Oda do radości', [['La la la la, la la la la,', 'e1 e1 f1 g1 g1 f1 e1 d1'], ['la la la la, la la la!', 'c1 c1 d1 e1 e1.5 d.5 d2'], ['La la la la, la la la la,', 'e1 e1 f1 g1 g1 f1 e1 d1'], ['la la la la, la la la!', 'c1 c1 d1 e1 d1.5 c.5 c2']]],
    ] : [
      ['Alle meine Entchen', [['Alle meine Entchen', 'c1 d1 e1 f1 g2 g2'], ['schwimmen auf dem See,', 'a1 a1 a1 a1 g3'], ['schwimmen auf dem See,', 'a1 a1 a1 a1 g3'], ['Köpfchen in das Wasser,', 'f1 f1 f1 f1 e2 e2'], ['Schwänzchen in die Höh!', 'd1 d1 d1 d1 c3']]],
      ['Bruder Jakob', JAK(['Bruder Jakob,', 'Bruder Jakob,', 'schläfst du noch?', 'Schläfst du noch?', 'Hörst du nicht die Glocken?', 'Hörst du nicht die Glocken?', 'Ding, dang, dong,', 'ding, dang, dong!'])],
      ['Ode an die Freude', [['La la la la, la la la la,', 'e1 e1 f1 g1 g1 f1 e1 d1'], ['la la la la, la la la!', 'c1 c1 d1 e1 e1.5 d.5 d2'], ['La la la la, la la la la,', 'e1 e1 f1 g1 g1 f1 e1 d1'], ['la la la la, la la la!', 'c1 c1 d1 e1 d1.5 c.5 c2']]],
    ];
    const SF = 20, SX = 952, SY = 452, F_ = floors[SF], lt = $('div', 'at-licht', F_), tx = $('div', 'at-karaoke', F_), men = $('div', 'at-lieder', F_); let on = 0;
    lt.style.cssText = 'left:778px;top:60px;width:278px;height:410px';
    men.innerHTML = SONG.map(([n], i) => `<div data-i="${i}">🎵 ${n}</div>`).join(''); men.addEventListener('pointerdown', (e) => { e.stopPropagation(); const b = e.target.closest('[data-i]'); men.classList.remove('on'); if (b) sing(+b.dataset.i); });
    under(V.hot(SF, 778, 40, 290, 440, 'atbuehne', 890));
    ACT.atbuehne = () => { if (on) return; walkTo(840, 668, () => { if (!V.free() || G.f !== SF) return; G.face = 1; men.classList.add('on'); V.chime(784); }); };
    const sc = (s) => { G.scale = s / (0.9 + (G.y - 640) / 110 * 0.14); };
    const go = (x0, y0, x1, y1, s0, s1, ms) => new Promise((ok) => { const t0 = performance.now(); (function f(n) { const k = Math.min(1, (n - t0) / ms), q = k * k * (3 - 2 * k); G.x = G.tx = x0 + (x1 - x0) * q; G.y = G.ty = y0 + (y1 - y0) * q; sc(s0 + (s1 - s0) * q); if (k < 1) requestAnimationFrame(f); else ok(); })(t0); });
    const s0f = () => 0.9 + (G.y - 640) / 110 * 0.14;
    async function sing(i) {
      if (on || !V.free() || G.f !== SF) return; on = 1; G.sit = null; G.busy = true; const me = ++rid, S0 = s0f(), kid = F_.querySelector('.sp[data-act=frkid]');
      await go(G.x, G.y, SX, 640, S0, 0.86, 420); await go(SX, 640, SX, SY, 0.86, 0.66, 420); G.face = -1; lt.classList.add('on'); V.clap(6); await wait(700);
      for (const [t, m] of SONG[i][1]) {
        tx.textContent = t; tx.classList.add('on'); let w = 0; const B = 0.36;
        m.split(' ').forEach((q) => { const l = +q.slice(1), f = Q[q[0]]; tone(f, l * B * 1.05, 'triangle', 0.09, w); tone(f * 2, l * B * 0.8, 'sine', 0.025, w); setTimeout(() => { if (me === rid && on) { const n = $('div', 'at-note', F_); n.textContent = '♪♫♬'[rnd2(3)]; n.style.cssText = `left:${SX - 70 + rnd2(130)}px;top:${200 + rnd2(50)}px;color:hsl(${rnd2(360)},80%,62%)`; setTimeout(() => n.remove(), 1500); if (kid) pop(kid); } }, w * 1000); w += l * B; });
        await wait(w * 1000 + 60);
      }
      tx.classList.remove('on'); V.clap(26); fx('👏', SX - 120, 330, SF, 3); fx('🌹', SX, 420, SF, 3); await wait(1500);
      lt.classList.remove('on'); await go(SX, SY, 900, 650, 0.66, 0.9, 600); G.scale = 1; G.busy = false; on = 0; walkTo(860, 690); V.star('atsing', T('Bravo! Alle klatschen für dich.', 'Brawo! Wszyscy biją ci brawo.'));
    }
    let rid = 0;
    { const w0 = walkTo; walkTo = function (...a) { men.classList.remove('on'); return w0(...a); }; }
  }
  V.css(`
.at-licht{position:absolute;pointer-events:none;opacity:0;transition:opacity .5s;z-index:300;background:radial-gradient(ellipse 60% 100% at 62% 100%,rgba(255,240,170,.55),rgba(255,200,240,.25) 55%,transparent 75%);mix-blend-mode:screen}
.at-licht.on{opacity:1;animation:atlicht 1.4s infinite alternate}
@keyframes atlicht{from{filter:hue-rotate(-25deg)}to{filter:hue-rotate(45deg) brightness(1.15)}}
.at-karaoke{position:absolute;left:560px;top:84px;transform:translateX(-50%);padding:10px 26px;border-radius:26px;background:#fff8e2;border:4px solid #e9b949;color:#7a1e55;font-size:32px;font-weight:800;white-space:nowrap;z-index:900;opacity:0;transition:opacity .2s;pointer-events:none}.at-karaoke.on{opacity:1}
.at-note{position:absolute;font-size:44px;z-index:880;pointer-events:none;text-shadow:0 2px 0 #fff;animation:atnote 1.5s ease-out forwards}
@keyframes atnote{0%{transform:scale(.3);opacity:0}20%{opacity:1;transform:scale(1.1)}100%{transform:translate(-30px,-130px) rotate(-14deg);opacity:0}}
.at-lieder{position:absolute;left:560px;top:150px;transform:translateX(-50%);z-index:910;display:none;flex-direction:column;gap:14px;padding:20px;border-radius:30px;background:#fff8e2;border:5px solid #e9b949;box-shadow:0 10px 26px rgba(80,20,70,.35)}
.at-lieder.on{display:flex}.at-lieder div{padding:16px 28px;border-radius:20px;background:linear-gradient(#c78be8,#a05ad8);color:#fff;font-size:31px;font-weight:800;white-space:nowrap;box-shadow:0 5px 0 #7a3bb0;touch-action:manipulation}
`);
  /* ===================== Lila Zimmer: Kostümtruhe (Hüte und Brille bleiben auf, bis man sie zurücklegt) ===================== */
  {
    /* n: [Breite in Gesichtsbreiten, Anker x, y, Ort x, y] von vorne (f), von der Seite (s) und von hinten (b) */
    const K = { krone: { f: [1.0, 0.5, 1, 0, -0.5], s: [1.0, 0.5, 1, -0.22, -0.46], b: [1.0, 0.5, 1, 0, -0.5] }, einhorn: { f: [1.15, 0.5, 1, 0, -0.02], s: [0.6, 0.5, 1, -0.24, -0.22] }, zauber: { f: [1.75, 0.5, 1, 0, -0.26], s: [1.75, 0.5, 1, -0.22, -0.18], b: [1.75, 0.5, 1, 0, -0.26] },
      prinz: { f: [1.05, 0.5, 1, 0, -0.42], s: [1.15, 0.5, 1, -0.3, -0.36], b: [1.05, 0.5, 1, 0, -0.42] }, pirat: { f: [1.75, 0.5, 1, 0, -0.24], s: [1.6, 0.5, 1, -0.2, -0.18], b: [1.75, 0.5, 1, 0, -0.24] }, sternbr: { f: [1.1, 0.5, 0.5, 0, -0.04], s: [1.25, 0.93, 0.5, 0.19, -0.1] }, helm: { f: [1.5, 0.5, 1, 0, -0.16], s: [1.6, 0.5, 1, -0.3, -0.1], b: [1.5, 0.5, 1, 0, -0.16] } };
    const M = {"ac_krone":[230,235],"ac_einhorn":[211,250],"ac_zauber":[230,221],"ac_prinz":[224,250],"ac_pirat":[230,202],"ac_sternbr":[230,122],"ac_krone_s":[187,250],"ac_einhorn_s":[94,250],"ac_zauber_s":[223,250],"ac_prinz_s":[202,250],"ac_pirat_s":[230,237],"ac_sternbr_s":[230,150],"ac_helm":[200,136],"ac_helm_s":[200,112]}, NAME = { krone: T('Eine Königskrone', 'Korona króla'), einhorn: T('Ein Einhorn-Haarreif', 'Opaska jednorożca'), zauber: T('Ein Zauberhut', 'Kapelusz czarodzieja'), prinz: T('Ein Prinzessinnenhut', 'Czapka księżniczki'), pirat: T('Ein Piratenhut', 'Kapelusz pirata'), sternbr: T('Eine Sternenbrille', 'Okulary gwiazdki'), helm: T('Ein Feuerwehrhelm', 'Hełm strażacki') };
    Object.assign(ACCM, M);
    Object.keys(K).forEach((n) => {
      if (!M['ac_' + n]) return; ACC_N.push(n); ACCP.item[n] = K[n]; AS.DN[n] = NAME[n]; if (n === 'sternbr') ACC_EYE.add(n); else if (n !== 'krone' && n !== 'einhorn') ACC_HAT.add(n);
      mkFaces.forEach((L) => { const i = $('img', 'mk-l', L.hair.parentNode); i.src = `img/mk_${n}.webp`; L['mk_' + n] = i; });
      MK_DECO.push(['mk_' + n, '', n === 'sternbr' ? 'eye' : 'head']); document.querySelectorAll('.acc').forEach((d) => { if (!d.L || d.L[n]) return; const i = $('img', '', d); i.dataset.n = ''; d.L[n] = i; });
    });
    mkApply();
    if (M.ac_krone) {
      const X = [463, 662, 862], Y = [344, 551], L = ['krone', 'einhorn', 'zauber', 'prinz', 'pirat', 'sternbr'];
      const kv = AS.wearView('atkv', 'at_kiste', L.map((n, i) => ['dek', n, X[i % 3], Y[i > 2 ? 1 : 0], 178, 178]), T('Verkleide dich! Tippe etwas an.', 'Przebierz się! Dotknij czegoś.'));
      ACT.attruhe = (x) => walkTo(930, 660, () => { if (V.free()) { G.face = 1; V.noise(0.25, 0.05, 500); tone(196, 0.2, 'triangle', 0.06); xOpen('attruhe', kv.v, x, kv.start); } });
      V.hot(20, 962, 322, 190, 178, 'attruhe', 1050);
    }
    /* Feuerwehr: Helm vom Haken nehmen; draussen hängt er wieder dort, und der alte Hut ist zurück */
    if (M.ac_helm) {
      const hs = PRE + 'helm'; const ab = () => { let w = null; try { w = localStorage.getItem(hs); localStorage.removeItem(hs); } catch (_) {} if (AS.has('helm')) AS.deco('helm', false); if (w) AS.deco(w, true); };
      ACT.athelm = (x) => walkTo(Math.max(300, x - 20), 668, () => {
        if (!V.free()) return; if (AS.has('helm')) { ab(); tone(660, 0.12, 'sine', 0.08); lgToast(T('Der Helm hängt wieder am Haken.', 'Hełm wisi znowu na haczyku.'), 2400); return; }
        const old = MK_DECO.filter((d) => d[2] === 'head').map((d) => d[0].slice(3)).find((n) => AS.has(n)) || ''; try { localStorage.setItem(hs, old); } catch (_) {} AS.deco('helm', true); V.chime(784); V.chime(1175, 0.12); fx('✨', G.x, G.y - 300, 18, 4); lgToast(T('Helm auf! Jetzt bist du bei der Feuerwehr.', 'Hełm na głowę! Teraz jesteś strażaczką.'), 2800);
      });
      under(V.hot(18, 196, 310, 530, 176, 'athelm', 420)); setInterval(() => { if (G.f !== 18 && AS.has('helm')) ab(); }, 600);
    }
  }

  /* ===================== Gelbes Zimmer: Schachteln im Regal (Memory) ===================== */
  {
    const CX = [187, 409, 631, 851], CY = [276, 431, 588], BWD = 158, IT = [['teddy', 1], ['doll2', 1], ['ball', 1], ['ac_tiara', 1], ['ac_sunhat', 1], ['at_muffin', 1], ['at_blume', 1], ['as_tasche1', 1], ['as_b6_p', 1], ['gh_buch', 1]];
    const v = V.view('atmv', '<img class="as-bg" src="img/at_regal.jpg" draggable="false"><div class="at-m"></div><div class="vl-msg"></div>'), host = v.querySelector('.at-m'), msg = v.querySelector('.vl-msg'); let open = [], lock = false, left = 0, rn = 0;
    function start() {
      rn++; open = []; lock = false; left = 6; host.innerHTML = ''; msg.textContent = T('Finde immer zwei gleiche Sachen!', 'Znajdź zawsze dwie takie same rzeczy!');
      const p = shuf(IT).slice(0, 6), c = shuf(p.concat(p)); c.forEach(([n], i) => {
        const e = $('div', 'at-box', host); e.style.cssText = `left:${CX[i % 4] - BWD / 2}px;top:${CY[i >> 2] - 134}px`; e.innerHTML = `<img class="o" src="img/at_box_o.webp" draggable="false"><img class="s" src="img/${n}.webp" draggable="false"><img class="z" src="img/at_box_z.webp" draggable="false">`; e.n = n;
        V.tap(e, () => {
          if (lock || e.classList.contains('auf')) return; e.classList.add('auf'); tone(520, 0.08, 'triangle', 0.07); V.noise(0.06, 0.04, 900); open.push(e); if (open.length < 2) return;
          const [a, b] = open, me = rn; open = [];
          if (a.n === b.n) { left--; V.chime(784, 0.15); V.chime(1175, 0.3); [a, b].forEach((q) => setTimeout(() => q.classList.add('gut'), 260)); msg.textContent = left ? T('Ein Paar!', 'Para!') : T('Alle Paare gefunden! Super!', 'Wszystkie pary znalezione! Super!'); if (!left) { lock = true; setTimeout(() => { if (me === rn && XO === 'atmem') doneCalm(v); }, 500); setTimeout(() => { if (me === rn && XO === 'atmem') { closeX(); setTimeout(() => V.star('atmem', T('Alle Schachteln sind aufgeräumt!', 'Wszystkie pudełka uporządkowane!')), 600); } }, 2600); } }
          else { lock = true; msg.textContent = T('Nicht gleich. Merk dir, wo sie sind!', 'Nie takie same. Zapamiętaj, gdzie są!'); setTimeout(() => { if (me !== rn) return; a.classList.remove('auf'); b.classList.remove('auf'); tone(330, 0.08, 'triangle', 0.05); lock = false; }, 1150); }
        });
      });
    }
    ACT.atmem = (x) => walkTo(x - 150, 668, () => { if (V.free()) { G.face = 1; xOpen('atmem', v, x, start); } }); V.hot(19, 874, 60, 270, 320, 'atmem', 1000);
  }

  /* ===================== Blaues Zimmer: Turm aus Klötzen nachbauen ===================== */
  {
    const FB = ['rot', 'orange', 'gelb', 'gruen', 'blau', 'lila'], FL = 640, H = 65, v = V.view('atkl', '<img class="as-bg" src="img/at_wand.jpg" style="transform:scaleX(-1)" draggable="false"><div class="at-plan"><b></b><div></div></div><div class="at-turm"></div><div class="at-wahl"></div><div class="vl-msg"></div>');
    const plan = v.querySelector('.at-plan div'), pt = v.querySelector('.at-plan b'), turm = v.querySelector('.at-turm'), wahl = v.querySelector('.at-wahl'), msg = v.querySelector('.vl-msg'); let P = [], k = 0, lv = 0, lock = false, rn = 0; pt.textContent = 'Plan';
    FB.forEach((c, i) => { const b = $('div', 'at-kb', wahl); b.innerHTML = `<img src="img/at_kl_${c}.webp" draggable="false">`; V.tap(b, () => legen(i, b)); });
    function runde() {
      P = []; k = 0; lock = false; turm.innerHTML = ''; turm.className = 'at-turm'; const n = 3 + lv; while (P.length < n) { const c = rnd(6); if (c !== P[P.length - 1]) P.push(c); }
      plan.innerHTML = P.slice().reverse().map((c, i) => `<img style="z-index:${9 - i}" src="img/at_kl_${FB[c]}.webp" draggable="false">`).join(''); wahl.querySelectorAll('.nope').forEach((e) => e.classList.remove('nope')); msg.textContent = T('Bau den Turm wie auf dem Plan. Fang unten an!', 'Zbuduj wieżę jak na planie. Zacznij od dołu!');
    }
    function legen(c, b) {
      if (lock) return; if (c !== P[k]) { nope(b); setTimeout(() => b.classList.remove('nope'), 900); msg.textContent = T('Fast! Schau genau auf den Plan. Probier es nochmal.', 'Prawie! Przyjrzyj się planowi. Spróbuj jeszcze raz.'); return; }
      const e = $('img', 'at-kt', turm); e.src = `img/at_kl_${FB[c]}.webp`; e.style.bottom = k * H + 'px'; e.style.setProperty('--r', (rnd(5) - 2) * 0.8 + 'deg'); k++; tone(260 + k * 60, 0.1, 'triangle', 0.1); V.noise(0.04, 0.06, 700); msg.textContent = '';
      if (k < P.length) return; lock = true; const me = rn; [659, 784, 1047].forEach((f, i) => V.chime(f, 0.2 + i * 0.1)); msg.textContent = lv < 3 ? T('Der Turm steht! Jetzt kommt ein höherer.', 'Wieża stoi! Teraz będzie wyższa.') : T('Super gebaut! Und jetzt: umwerfen!', 'Świetnie zbudowane! A teraz: burzymy!');
      setTimeout(() => { if (me !== rn || XO !== 'atklotz') return; if (lv < 3) { lv++; runde(); return; } turm.querySelectorAll('.at-kt').forEach((q, i) => { q.style.setProperty('--x', (i % 2 ? 1 : -1) * (90 + i * 26) + 'px'); q.style.setProperty('--y', i * H + 'px'); }); turm.classList.add('weg'); for (let i = 0; i < 7; i++) setTimeout(() => { tone(120 + rnd(80), 0.09, 'triangle', 0.13); V.noise(0.05, 0.08, 600); }, 350 + i * 80); setTimeout(() => { if (me === rn && XO === 'atklotz') { closeX(); setTimeout(() => V.star('atklotz', T('Vier Türme gebaut!', 'Zbudowane cztery wieże!')), 600); } }, 2200); }, 1700);
    }
    ACT.atklotz = (x) => walkTo(x, 668, () => { if (V.free()) xOpen('atklotz', v, x, () => { rn++; lv = 0; runde(); }); }); under(V.hot(21, 500, 170, 345, 105, 'atklotz', 770));
  }

  /* ===================== Blaues Zimmer: Basketball (ziehen und loslassen, dann die Punkte rechnen) ===================== */
  {
    const RX = 250, RY = 330, RR = 108, BX = 800, BY = 560, R = 46, GRA = 1500, N = 5;   /* Ring: Mitte, halbe Breite; Ball: Startplatz, Radius */
    const v = V.view('atbb', `<img class="as-bg" src="img/at_wand.jpg" style="transform:scaleX(-1)" draggable="false"><img class="at-korb" src="img/at_korb.webp" draggable="false"><div class="at-pkt"></div><div class="at-netz"></div><img class="at-bball" src="img/at_bball.webp" draggable="false"><div class="at-griff"></div><div class="at-stand"></div><div class="at-pad"></div><div class="vl-msg"></div>`);
    const B = v.querySelector('.at-bball'), pk = v.querySelector('.at-pkt'), st = v.querySelector('.at-stand'), pad = v.querySelector('.at-pad'), msg = v.querySelector('.vl-msg'), gr = v.querySelector('.at-griff'); let hit = 0, thr = 0, fly = false, rn = 0, px = 0, py = 0, rot = 0;
    const put = (x, y) => { B.style.transform = `translate(${x - R}px,${y - R}px) rotate(${rot}deg)`; }, show = () => { st.innerHTML = '🏀'.repeat(N - thr) + `<b>${hit} ✓</b>`; };
    const vel = () => { const d = Math.hypot(px, py), m = Math.min(d, 175), q = d ? m / d : 0; return [-px * q * 8, -py * q * 8]; };
    function start() { rn++; B.style.opacity = 1; hit = thr = 0; fly = false; pad.innerHTML = ''; px = py = 0; put(BX, BY); show(); pk.innerHTML = ''; gr.style.display = 'block'; msg.textContent = T('Zieh den Ball nach hinten und lass los!', 'Pociągnij piłkę do tyłu i puść!'); }
    V.drag(gr, (x, y) => { if (fly) return; px = x - BX; py = y - BY; const d = Math.hypot(px, py), m = Math.min(d, 110); put(BX + (d ? px / d * m : 0), BY + (d ? py / d * m : 0)); const [a, b] = vel(); let s = ''; for (let i = 1; i < 12; i++) { const t = i * 0.055; s += `<i style="left:${BX + a * t}px;top:${BY + b * t + GRA * t * t / 2}px;opacity:${1 - i * 0.07}"></i>`; } pk.innerHTML = d > 26 ? s : ''; },
      () => { pk.innerHTML = ''; if (fly || Math.hypot(px, py) < 26) { put(BX, BY); return; } wurf(); }, () => !fly && thr < N);
    function wurf() {
      fly = true; const me = rn; let [vx, vy] = vel(), x = BX, y = BY, t = performance.now(), sc = false, flo = 0; tone(300, 0.08, 'sine', 0.06);
      (function f(n) {
        if (me !== rn) return; let dt = Math.min(0.04, (n - t) / 1000 || 0.016); t = n;
        for (let s = 0; s < 4; s++) {
          const h = dt / 4, y0 = y; vy += GRA * h; x += vx * h; y += vy * h; rot += vx * h * 0.5;
          if (!sc) [[RX - RR, RY], [RX + RR, RY]].forEach(([a, b]) => { const dx = x - a, dy = y - b, d = Math.hypot(dx, dy), m = R * 0.72; if (d < m && d > 0) { const nx = dx / d, ny = dy / d, vn = vx * nx + vy * ny; x = a + nx * m; y = b + ny * m; if (vn < 0) { vx -= 1.55 * vn * nx; vy -= 1.55 * vn * ny; tone(210, 0.07, 'square', 0.05); } } });
          if (!sc && vy > 0 && y0 < RY && y >= RY && Math.abs(x - RX) < RR * 0.8) { sc = true; hit++; B.style.zIndex = 0; vx *= 0.15; vy *= 0.45; x += (RX - x) * 0.6; V.noise(0.18, 0.09, 1800); [784, 988, 1319].forEach((q, i) => V.chime(q, i * 0.08)); V.clap(8); V.wig(v.querySelector('.at-korb'), 'at-wipp', 500); show(); msg.textContent = T('Treffer!', 'Trafiony!'); }
          if (y > FLB && vy > 0) { y = FLB; vy *= -0.55; vx *= 0.7; flo++; if (Math.abs(vy) > 60) tone(130, 0.08, 'triangle', 0.12); }
          if (x < R && vx < 0) { x = R; vx *= -0.6; tone(150, 0.06, 'triangle', 0.08); }
        }
        put(x, y); if (flo < 3 && x < 1090) { requestAnimationFrame(f); return; }
        thr++; show(); if (!sc) msg.textContent = T('Knapp daneben! Nochmal.', 'Prawie! Jeszcze raz.');
        setTimeout(() => { if (me !== rn) return; fly = false; rot = 0; B.style.zIndex = 3; put(BX, BY); if (thr >= N) frage(); }, 500);
      })(t);
    }
    const FLB = 650;
    function frage() {
      gr.style.display = 'none'; const me = rn; if (hit) B.style.opacity = 0; if (!hit) { msg.textContent = T('Heute wollte der Ball nicht. Versuch es nochmal!', 'Dziś piłka nie chciała wpaść. Spróbuj jeszcze raz!'); setTimeout(() => { if (me === rn && XO === 'atbasket') start(); }, 2200); return; }
      msg.textContent = PL ? `Trafienia: ${hit}. Każde to 2 punkty. Ile punktów masz?` : `${hit} Treffer. Jeder gibt 2 Punkte. Wie viele Punkte hast du?`;
      numPad(pad, hit * 2, () => { msg.textContent = PL ? `Dobrze! ${hit} razy 2 to ${hit * 2}.` : `Richtig! ${hit} mal 2 gibt ${hit * 2}.`; doneCalm(v); setTimeout(() => { if (me === rn && XO === 'atbasket') { closeX(); setTimeout(() => V.star('atbasket', T('Tolles Spiel!', 'Świetny mecz!')), 600); } }, 2000); }, (b) => { nope(b); setTimeout(() => b.classList.remove('nope'), 750); msg.textContent = PL ? `Prawie! Policz: ${Array(hit).fill(2).join(' + ')}` : `Fast! Rechne: ${Array(hit).fill(2).join(' + ')}`; });
    }
    ACT.atbasket = (x) => walkTo(960, 668, () => { if (V.free()) { G.face = 1; xOpen('atbasket', v, x, start); } }); V.hot(21, 1015, 362, 130, 126, 'atbasket', 1070);
  }
  V.css(`
.at-box{position:absolute;width:158px;height:134px;cursor:pointer}.at-box img{position:absolute;left:50%;bottom:0;transform:translateX(-50%);max-width:none;pointer-events:none;transition:opacity .18s,transform .28s}
.at-box .o,.at-box .z{height:134px}.at-box .o{height:120px}.at-box .o,.at-box .s{opacity:0}.at-box .s{max-width:92px;max-height:84px;bottom:50px;transform:translateX(-50%) translateY(50px) scale(.5);filter:drop-shadow(0 3px 3px rgba(90,40,20,.35))}
.at-box.auf .z{opacity:0;transform:translateX(-50%) translateY(-30px)}.at-box.auf .o{opacity:1}.at-box.auf .s{opacity:1;transform:translateX(-50%)}
.at-box.gut{animation:atgut .5s}.at-box.gut::after{content:'✓';position:absolute;right:4px;bottom:2px;width:38px;height:38px;border-radius:50%;background:linear-gradient(#5fd68a,#27b060);border:3px solid #fff;color:#fff;font:800 24px/38px sans-serif;text-align:center}
@keyframes atgut{40%{transform:translateY(-14px)}}
.at-plan{position:absolute;left:60px;top:120px;width:190px;height:470px;border-radius:24px;background:#fff;border:6px solid #e9b949;box-shadow:0 10px 24px rgba(30,40,80,.35);text-align:center}.at-plan b{display:block;font-size:30px;color:#2a4f8a;padding:12px 0 0}
.at-plan div{position:absolute;left:0;right:0;bottom:22px;display:flex;flex-direction:column;align-items:center}.at-plan img{width:120px;display:block;position:relative;margin-top:-10px}
.at-turm{position:absolute;left:512px;bottom:110px;width:0;height:0}.at-kt{position:absolute;width:170px;left:-85px;max-width:none;filter:drop-shadow(0 4px 4px rgba(20,30,60,.35));transform:rotate(var(--r));animation:atkt .28s ease-in}
@keyframes atkt{from{transform:translateY(-160px)}80%{transform:translateY(0)}90%{transform:translateY(-8px)}}
.at-turm.weg .at-kt{transition:transform .8s cubic-bezier(.4,0,.9,.6);transform:translate(var(--x),var(--y)) rotate(200deg)}
.at-wahl{position:absolute;left:760px;top:150px;width:230px;display:grid;grid-template-columns:1fr 1fr;gap:16px}.at-kb{position:relative;height:118px;border-radius:22px;background:rgba(255,255,255,.88);border:4px solid #cfe0f5;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 14px rgba(20,40,80,.3);box-sizing:border-box}.at-kb img{width:94px;pointer-events:none}.at-kb:active{transform:scale(.95)}
#atkl .vl-msg,#atbb .vl-msg{max-width:none}
.at-korb{position:absolute;z-index:1;left:87px;top:121px;width:330px;transform-origin:50% 0}.at-wipp{animation:atwipp .5s}@keyframes atwipp{30%{transform:scaleY(1.05)}60%{transform:scaleY(.98)}}
.at-bball{position:absolute;left:0;top:0;width:92px;height:92px;max-width:none;pointer-events:none;filter:drop-shadow(0 8px 6px rgba(20,30,60,.35));z-index:3}
.at-griff{position:absolute;left:720px;top:480px;width:160px;height:160px;border-radius:50%;z-index:4;touch-action:none}
.at-pkt i{position:absolute;width:14px;height:14px;margin:-7px;border-radius:50%;background:#fff;box-shadow:0 0 6px rgba(20,60,140,.6);z-index:2}
.at-stand{position:absolute;right:24px;top:92px;font-size:34px;background:rgba(255,255,255,.88);border-radius:20px;padding:8px 18px;color:#1f7a3c;font-weight:800}.at-stand b{margin-left:10px}
.at-pad{position:absolute;left:50%;top:430px;width:760px;display:flex;justify-content:center;transform:translateX(-50%);z-index:6}
`);
  /* ===================== Schulzimmer: Kleiderhaken (Reihenfolge, links und rechts, Farben) ===================== */
  {
    const HX = [176, 311, 444, 579, 716, 847], HY = 244;
    const S6 = PL ? [['plecak', 'różowy plecak'], ['jacke', 'fioletową kurtkę'], ['tasche', 'białą torbę'], ['college', 'biało-różową kurtkę'], ['regen', 'żółty płaszcz'], ['turn', 'niebieski worek']] : [['plecak', 'den rosa Rucksack'], ['jacke', 'die lila Jacke'], ['tasche', 'die weisse Tasche'], ['college', 'die weiss-rosa Jacke'], ['regen', 'den gelben Regenmantel'], ['turn', 'den blauen Turnsack']];
    const OR = PL ? ['pierwszym', 'drugim', 'trzecim', 'czwartym', 'piątym', 'szóstym'] : ['ersten', 'zweiten', 'dritten', 'vierten', 'fünften', 'sechsten'], CO = PL ? ['różowym', 'żółtym', 'fioletowym', 'turkusowym', 'zielonym', 'czerwonym'] : ['rosa', 'gelben', 'lila', 'türkisen', 'grünen', 'roten'];
    const v = V.view('athk', '<img class="as-bg" src="img/at_haken.jpg" draggable="false"><div class="at-hs"></div><div class="at-hi"></div><div class="at-frage"></div>'), hs = v.querySelector('.at-hs'), hi = v.querySelector('.at-hi'), q = v.querySelector('.at-frage'); let rn = 0, zi = -1, ho = -1, frei = [], rest = [], art = 0, lock = false, qs = '', qt = 0;
    const hk = HX.map((x) => { const e = $('div', 'at-hz', hs); e.style.cssText = `left:${x - 58}px;top:${HY - 60}px`; return e; });
    function satz() {
      art++; const [, nm] = S6[zi], a = art % 3; let w;
      if (PL) w = a === 1 ? `na ${OR[ho]} haczyku od lewej` : a === 2 ? `na ${CO[ho]} haczyku` : `na ${OR[5 - ho]} haczyku od prawej`; else w = a === 1 ? `an den ${OR[ho]} Haken von links` : a === 2 ? `an den ${CO[ho]} Haken` : `an den ${OR[5 - ho]} Haken von rechts`;
      qs = q.textContent = PL ? `Powieś ${nm} ${w}!` : `Häng ${nm} ${w}!`;
    }
    function next() { const me = rn; if (!rest.length) { lock = true; q.textContent = T('Alles hängt am richtigen Haken!', 'Wszystko wisi na swoim miejscu!'); doneCalm(v); setTimeout(() => { if (me === rn && XO === 'athaken') { closeX(); setTimeout(() => V.star('athaken', T('Die Garderobe ist aufgeräumt!', 'Szatnia jest uporządkowana!')), 600); } }, 2200); return; } zi = rest.shift(); ho = frei.splice(rnd(frei.length), 1)[0]; lock = false; satz(); }
    function start() {
      rn++; hi.innerHTML = ''; frei = [0, 1, 2, 3, 4, 5]; rest = shuf([0, 1, 2, 3, 4, 5]); art = rnd(3); hk.forEach((e) => e.classList.remove('nope'));
      shuf([0, 1, 2, 3, 4, 5]).forEach((n, i) => {
        const e = $('img', 'at-hd', hi), hx = 122 + i * 156, hy = 484; e.src = `img/at_h_${S6[n][0]}.webp`; e.draggable = false; const at = (x, y, s) => { e.style.transform = `translate(${x}px,${y}px) translateX(-50%) scale(${s})`; }; at(hx, hy, 0.86); let X = 0, Y = 0;
        V.drag(e, (x, y) => { X = x; Y = y; at(x, y - 40, 1); }, () => {
          e.classList.remove('zug'); if (e.fest) return; let b = -1, bd = 1e9; HX.forEach((x, j) => { const d = Math.abs(X - x); if (d < bd) { bd = d; b = j; } });
          if (Y > 500 || bd > 90) { at(hx, hy, 0.86); return; }
          if (n === zi && b === ho) { e.fest = 1; lock = true; e.style.pointerEvents = 'none'; at(HX[b], HY, 1); tone(420, 0.06, 'triangle', 0.1); V.chime(784, 0.1); V.chime(1175, 0.22); const me = rn; setTimeout(() => { if (me === rn) next(); }, 700); return; }
          at(hx, hy, 0.86); nope(hk[b]); const z = hk[b]; setTimeout(() => z.classList.remove('nope'), 1000); q.classList.remove('boing'); void q.offsetWidth; q.classList.add('boing');
q.textContent = n !== zi ? T('Fast! Lies nochmal, was du aufhängen sollst.', 'Prawie! Przeczytaj jeszcze raz, co masz powiesić.') : T('Fast! Zähle die Haken nochmal.', 'Prawie! Policz haczyki jeszcze raz.'); const me = rn; clearTimeout(qt); qt = setTimeout(() => { if (me === rn && !lock) q.textContent = qs; }, 2200);
        }, () => { if (lock || e.fest) return false; e.classList.add('zug'); });
      });
      next();
    }
    ACT.athaken = (x) => walkTo(x, 690, () => { if (V.free()) xOpen('athaken', v, x, start); }); under(V.hot(4, 1415, 130, 430, 330, 'athaken', 1560));
  }

  /* ===================== Schulzimmer: Wanduhr (lesen und stellen) ===================== */
  {
    const CX = 330, CY = 420, RA = 250, ZR = 0.72;                      /* Zifferblatt: Mitte, halbe Bildbreite, Radius der Zahlen */
    const F = ['pierwsza', 'druga', 'trzecia', 'czwarta', 'piąta', 'szósta', 'siódma', 'ósma', 'dziewiąta', 'dziesiąta', 'jedenasta', 'dwunasta'], Fg = ['pierwszej', 'drugiej', 'trzeciej', 'czwartej', 'piątej', 'szóstej', 'siódmej', 'ósmej', 'dziewiątej', 'dziesiątej', 'jedenastej', 'dwunastej'], h12 = (h) => (h + 11) % 12 + 1;
    const say = (h, m) => { const n = h12(h + 1); return PL ? (m === 0 ? F[h - 1] : m === 30 ? 'wpół do ' + Fg[n - 1] : m === 15 ? 'kwadrans po ' + Fg[h - 1] : 'za kwadrans ' + F[n - 1]) : (m === 0 ? h + ' Uhr' : m === 30 ? 'halb ' + n : m === 15 ? 'Viertel nach ' + h : 'Viertel vor ' + n); };
    const num = Array.from({ length: 12 }, (_, i) => { const a = (i + 1) * Math.PI / 6; return `<text x="${Math.sin(a) * 100 * ZR}" y="${-Math.cos(a) * 100 * ZR}">${i + 1}</text>`; }).join(''), tick = Array.from({ length: 60 }, (_, i) => `<line x1="0" y1="${-100 * (ZR + 0.115)}" x2="0" y2="${-100 * (ZR + (i % 5 ? 0.135 : 0.15))}" transform="rotate(${i * 6})" stroke-width="${i % 5 ? 0.7 : 1.8}"/>`).join('');
    const v = V.view('atuh', `<div class="at-ubg"></div><img class="at-uhr" src="img/at_uhr.webp" draggable="false"><svg class="at-usv" viewBox="-100 -100 200 200"><g stroke="#8a5a2a">${tick}</g><g class="n">${num}</g><g class="hh"><path d="M-3.4 8L-2.6 -38L0 -44L2.6 -38L3.4 8Z"/></g><g class="mm"><path d="M-2.5 11L-1.8 -58L0 -65L1.8 -58L2.5 11Z"/></g><circle r="5"/></svg><div class="at-ug"></div><div class="at-uo"></div><div class="vl-msg"></div><div class="at-uq"></div>`);
    const hh = v.querySelector('.hh'), mm = v.querySelector('.mm'), ug = v.querySelector('.at-ug'), uo = v.querySelector('.at-uo'), q = v.querySelector('.at-uq'), msg = v.querySelector('.vl-msg'); let min = 0, h = 3, m = 0, nr = 0, set = false, lock = false, rn = 0, la = null;
    v.querySelector('.at-uhr').style.cssText = `left:${CX - RA}px;top:${CY - 302}px;width:${RA * 2}px`; v.querySelector('.at-usv').style.cssText = `left:${CX - RA}px;top:${CY - RA}px;width:${RA * 2}px;height:${RA * 2}px`; ug.style.cssText = `left:${CX - RA}px;top:${CY - RA}px;width:${RA * 2}px;height:${RA * 2}px`;
    const draw = () => { hh.setAttribute('transform', `rotate(${min / 2})`); mm.setAttribute('transform', `rotate(${min * 6})`); };
    function auf() {
      nr++; lock = false; const o = h, M = nr < 3 ? [0, 30] : [0, 30, 15, 45]; do { h = 1 + rnd(12); m = M[rnd(M.length)]; } while (h === o); set = nr % 2 === 0; uo.innerHTML = ''; ug.style.display = set ? 'block' : 'none'; const me = rn;
      const ok = () => { if (lock) return; lock = true; [784, 988, 1319].forEach((f, i) => V.chime(f, i * 0.1)); msg.textContent = PL ? 'Dobrze! Jest ' + say(h, m) + '.' : 'Richtig! Es ist ' + say(h, m) + '.'; setTimeout(() => { if (me !== rn || XO !== 'atuhr') return; if (nr < 6) { auf(); return; } doneCalm(v); setTimeout(() => { if (me === rn && XO === 'atuhr') { closeX(); setTimeout(() => V.star('atuhr', T('Du kannst die Uhr lesen!', 'Umiesz odczytać zegar!')), 600); } }, 1500); }, 1500); };
      if (!set) {
        min = h % 12 * 60 + m; draw(); q.textContent = T('Wie spät ist es?', 'Która godzina?'); msg.textContent = T('Der kurze Zeiger zeigt die Stunde.', 'Krótka wskazówka pokazuje godzinę.'); const s = say(h, m), a = new Set([s]), c = shuf([[h12(h + 1), m], [h, (m + 30) % 60], [h12(h + 11), m], [h12(h + 1), (m + 30) % 60]]); while (a.size < 3) a.add(say(...c.pop()));
        shuf([...a]).forEach((t) => { const b = $('div', 'at-ub', uo); b.textContent = t; V.tap(b, () => { if (lock || b.classList.contains('nope')) return; if (t === s) { b.classList.add('ok'); ok(); } else { nope(b); msg.textContent = T('Fast! Probier es nochmal.', 'Prawie! Spróbuj jeszcze raz.'); } }); });
      } else {
        min = 720; draw(); q.innerHTML = T('Stell die Uhr auf', 'Ustaw zegar:') + `<br><b>${say(h, m)}</b>`; msg.textContent = T('Dreh den langen Zeiger mit dem Finger!', 'Kręć długą wskazówką!'); const b = $('div', 'at-ub ok', uo); b.textContent = '✓ ' + T('Fertig', 'Gotowe');
        V.tap(b, () => { if (lock) return; if (((min % 720) + 720) % 720 === h % 12 * 60 + m) ok(); else { nope(b); setTimeout(() => b.classList.remove('nope'), 900); msg.textContent = T('Fast! Schau beide Zeiger genau an.', 'Prawie! Przyjrzyj się obu wskazówkom.'); } });
        [[-60, '−1'], [60, '+1']].forEach(([d, t]) => { const p = $('div', 'at-ub kl', uo); p.innerHTML = `${t} <small>${T('Stunde', 'godzina')}</small>`; V.tap(p, () => { if (lock) return; min += d; draw(); tone(880, 0.04, 'square', 0.04); }); });
      }
    }
    let roh = 0; V.drag(ug, (x, y) => { if (lock) return; const a = Math.atan2(x - CX, CY - y) * 30 / Math.PI; if (la === null) { la = a; roh = min; return; } let d = a - la; if (d > 30) d -= 60; if (d < -30) d += 60; la = a; roh += d; const n = Math.round(roh / 5) * 5; if (n !== min) { min = n; draw(); tone(1200, 0.02, 'square', 0.03); } }, () => { la = null; }, () => { la = null; return set && !lock; });
    ACT.atuhr = (x) => walkTo(150, 690, () => { if (V.free()) { G.face = -1; xOpen('atuhr', v, 90, () => { rn++; nr = 0; h = 0; auf(); }); } }); under(V.hot(4, 0, 92, 136, 172, 'atuhr', 90));
  }
  V.css(`
.at-hz{position:absolute;width:116px;height:96px;border-radius:26px}.at-hz:not(.nope){background:none}
.at-hd{position:absolute;left:0;top:0;height:175px;max-width:none;transform-origin:50% 0;touch-action:none;filter:drop-shadow(0 6px 5px rgba(60,40,60,.3));transition:transform .22s}.at-hd.zug{transition:none;z-index:9}
.at-frage{position:absolute;left:50%;top:14px;transform:translateX(-50%);padding:12px 26px;border-radius:26px;background:#fff8e2;border:4px solid #e9b949;color:#7a1e55;font-size:30px;line-height:1.2;font-weight:800;width:max-content;max-width:640px;text-align:center;box-sizing:border-box;z-index:8}.at-frage.boing{animation:none}
.at-ubg{position:absolute;inset:0;background:linear-gradient(#c9ecd4,#a8dcb9 70%,#8fcaa3)}
.at-uhr,.at-usv,.at-ug{position:absolute;max-width:none}.at-usv,.at-uhr{pointer-events:none}.at-ug{border-radius:50%;touch-action:none;z-index:3}
.at-usv text{font:800 15px sans-serif;fill:#6b2a4d;text-anchor:middle;dominant-baseline:central}.at-usv .hh path{fill:#d6418a}.at-usv .mm path{fill:#3c6fd0}.at-usv circle{fill:#e9b949;stroke:#8a5a2a;stroke-width:1}
.at-uq{position:absolute;left:630px;top:120px;width:360px;text-align:center;font-size:36px;font-weight:800;color:#2f5a44}.at-uq b{font-size:42px;color:#a81f66}
.at-uo{position:absolute;left:640px;top:262px;width:340px;display:flex;flex-direction:column;gap:20px}.at-ub{position:relative;padding:22px 10px;border-radius:24px;background:#fff;border:4px solid #e7b7cf;box-shadow:0 6px 0 #d99bbb;text-align:center;font-size:33px;font-weight:800;color:#7a1e55}.at-ub.ok{background:linear-gradient(#5fd68a,#27b060);border-color:#fff;color:#fff;box-shadow:0 6px 0 #1c8a49}.at-ub.kl{padding:12px;font-size:30px}.at-ub small{font-size:24px}
`);
})();
