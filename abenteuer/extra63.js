'use strict';
/* Villa, Etage 33: Dachterrasse (extra61.js baut das Stockwerk).
   Pool und Liege (die gleichen wie im Garten, mit ihren Bildern), Glace-Bar (Glace bauen, Kunden bedienen, selber essen),
   Helikopter (fliegt in den Park, zur Schule, in den Laden, zum Coiffeur), Fernrohr (Sternschnuppen fangen), Bank. */
(function () {
  const V = window.__vl; if (!V || !floors[33] || !V.hot) return;
  const F = 33, FL = floors[F], P1 = PW, P3 = PW * 3, P4 = PW * 4, S = V.S;

  /* ===================== Pool und Liege ===================== */
  sp(F, 'pool', 640, 688, 0, { k: 0.42, z: 3, act: 'use', use: 'u_pool', fx: 'splash' });
  sp(F, 'lounger', 1010, WALL + 60, 0, { k: 0.38, act: 'use', use: 'u_lounger', fx: 'heart' });
  V.hot(F, 60, 100, 280, 360, 'poke', 200, { poke: '🌴' });

  /* ===================== Glace-Bar ===================== */
  V.hot(F, P1 + 270, 90, 600, 505, 'vlice', P1 + 570);
  const FLAV = [['Erdbeere', 'none', '#ff8db5'], ['Vanille', 'saturate(.2) sepia(.45) brightness(1.4)', '#fbe9b9'], ['Schoko', 'sepia(1) saturate(2.4) hue-rotate(-28deg) brightness(.5)', '#7a4a2a'], ['Pistazie', 'hue-rotate(120deg) saturate(.75) brightness(1.2)', '#9fe0a2'],
    ['Heidelbeere', 'hue-rotate(205deg) saturate(1.1) brightness(1.05)', '#7fa0ff'], ['Zitrone', 'hue-rotate(75deg) saturate(1.9) brightness(1.45)', '#ffe66b'], ['Mango', 'hue-rotate(38deg) saturate(1.8) brightness(1.2)', '#ffb04a'], ['Traube', 'hue-rotate(-62deg) saturate(1.1)', '#c48bff']];
  const CUST = ['vl_p_hase', 'vl_p_einhorn', 'vl_p_baer', 'vl_p_dino', 'vl_p_katze', 'vl_p_panda', 'vl_p_krake', 'vl_p_pinguin'];
  const iv = V.view('vliv', '<div class="vl-ic-cust"></div><div class="vl-ic-bub"></div><div class="vl-ic-build"></div><div class="vl-ic-bar"></div><div class="vl-ic-cnt"></div>');
  const cuEl = iv.querySelector('.vl-ic-cust'), bub = iv.querySelector('.vl-ic-bub'), bld = iv.querySelector('.vl-ic-build'), bar = iv.querySelector('.vl-ic-bar'), cnt = iv.querySelector('.vl-ic-cnt');
  let IC = { box: null, sc: [], ch: false, sp: false }, ORD = null, CU = 0;
  const BX = 600, BY = 650;
  function drawIce() {
    bld.innerHTML = ''; if (!IC.box) return;
    const cone = IC.box === 'cone', c = V.img(bld, cone ? 'vl_cone' : 'vl_cup', BX, BY, cone ? 250 : 150); c.style.zIndex = 5;
    let y = cone ? BY - 205 : BY - 105;
    IC.sc.forEach((k, i) => { const s = V.img(bld, 'vl_scoop', BX + (i % 2 ? 6 : -6), y + 34, 118, 'vl-ic-sc'); s.style.filter = FLAV[k][1]; s.style.zIndex = 6 + i; y -= 78; });
    if (IC.sp && IC.sc.length) { const p = $('div', 'vl-ic-spr', bld); p.style.cssText = `left:${BX - 70}px;top:${y + 50}px;width:140px;height:${IC.sc.length * 78 + 20}px;z-index:20`; }
    if (IC.ch) { const ch = V.img(bld, 'vl_cherry', BX + 6, IC.sc.length ? y + 70 : (cone ? BY - 190 : BY - 120), 70); ch.style.zIndex = 21; }
  }
  function orderNew() {
    const n = Math.min(3, 1 + Math.floor(Math.random() * Math.min(3, 1 + Math.floor((S.ice || 0) / 3))));
    ORD = { box: Math.random() < 0.6 ? 'cone' : 'cup', sc: Array.from({ length: n }, () => Math.floor(Math.random() * FLAV.length)), ch: Math.random() < 0.5, sp: (S.ice || 0) > 2 && Math.random() < 0.35 };
    CU = (CU + 1 + Math.floor(Math.random() * 6)) % CUST.length; cuEl.innerHTML = ''; const c = V.img(cuEl, CUST[CU], 120, 300, 230); V.wig(c, 'vl-pop', 450);
    bub.innerHTML = ''; V.img(bub, ORD.box === 'cone' ? 'vl_cone' : 'vl_cup', 40, 120, ORD.box === 'cone' ? 100 : 66);
    ORD.sc.forEach((k) => { const d = $('i', 'vl-ic-dot', bub); d.style.background = FLAV[k][2]; });
    if (ORD.sp) $('i', 'vl-ic-dot spr', bub); if (ORD.ch) V.img(bub, 'vl_cherry', 0, 0, 56, 'vl-ic-bch');
    tone(660, 0.1, 'sine', 0.05); tone(880, 0.12, 'sine', 0.05, 0.1);
  }
  const same = (a, b) => a.box === b.box && a.ch === b.ch && !!a.sp === !!b.sp && a.sc.slice().sort().join() === b.sc.slice().sort().join();
  const btn = (txt, l, t, w, h, fn, cls) => { const b = $('div', 'vl-btn ' + (cls || ''), bar); b.style.cssText = `left:${l}px;top:${t}px;width:${w}px;height:${h}px`; b.innerHTML = txt; V.tap(b, fn); return b; };
  const bCone = btn('', 20, 0, 110, 110, () => { IC = { box: 'cone', sc: [], ch: false, sp: false }; drawIce(); tone(600, 0.06, 'sine', 0.05); });
  V.img(bCone, 'vl_cone', 55, 100, 90);
  const bCup = btn('', 140, 0, 110, 110, () => { IC = { box: 'cup', sc: [], ch: false, sp: false }; drawIce(); tone(600, 0.06, 'sine', 0.05); });
  V.img(bCup, 'vl_cup', 55, 92, 70);
  FLAV.forEach(([nm, f, col], k) => { const b = btn(`<i class="vl-ic-tub" style="background:${col}"></i>`, 270 + (k % 4) * 92, k < 4 ? 0 : 0, 84, 110, () => {
    if (!IC.box) { lgToast('Zuerst ein Cornet oder einen Becher!', 2200); V.wig(bCone, 'vl-pop', 450); V.wig(bCup, 'vl-pop', 450); return; }
    if (IC.sc.length >= 3) { tone(220, 0.15, 'square', 0.04); return; } IC.sc.push(k); drawIce(); tone(500 + IC.sc.length * 120, 0.1, 'sine', 0.06); }); if (k >= 4) b.style.top = '118px'; else b.style.top = '0'; });
  btn('<i class="vl-ic-tub spr"></i>', 650, 0, 100, 110, () => { if (!IC.sc.length) return; IC.sp = !IC.sp; drawIce(); tone(1200, 0.06, 'sine', 0.04); });
  const bCh = btn('', 650, 118, 100, 110, () => { if (!IC.box) return; IC.ch = !IC.ch; drawIce(); tone(1000, 0.08, 'sine', 0.05); }); V.img(bCh, 'vl_cherry', 50, 96, 70);
  btn('🛎️', 770, 0, 110, 110, () => {
    if (!IC.box || !ORD) return;
    if (same(IC, ORD)) {
      S.ice = (S.ice || 0) + 1; V.keep(); cnt.textContent = '🍦 ' + S.ice; [659, 784, 988, 1319].forEach((f, k) => V.chime(f, k * 0.12));
      const c = cuEl.firstChild; if (c) V.wig(c, 'vl-pop', 450); for (let i = 0; i < 4; i++) setTimeout(() => { const e = $('div', 'cfx big', iv); e.textContent = '💖'; e.style.left = 80 + Math.random() * 160 + 'px'; e.style.top = '200px'; setTimeout(() => e.remove(), 1300); }, i * 120);
      IC = { box: null, sc: [], ch: false, sp: false }; drawIce(); setTimeout(orderNew, 1400);
    } else { tone(330, 0.2, 'sine', 0.06); tone(262, 0.25, 'sine', 0.06, 0.2); V.wig(bub, 'vl-no', 500); }
  });
  btn('😋', 770, 118, 110, 110, () => {
    if (!IC.box) return; tone(300 + Math.random() * 80, 0.08, 'triangle', 0.08); V.noise(0.06, 0.04, 600);
    if (IC.ch) IC.ch = false; else if (IC.sp && IC.sc.length) IC.sp = false; else if (IC.sc.length) IC.sc.pop(); else { IC.box = null; fx('😋', G.x, 300, F, 1); lgToast('Mmh, lecker!', 1800); }
    drawIce();
  });
  btn('🗑️', 890, 0, 110, 228, () => { IC = { box: null, sc: [], ch: false, sp: false }; drawIce(); V.noise(0.2, 0.02, 900); });
  ACT.vlice = (x) => walkTo(x, 700, () => { if (!V.free()) return; G.face = 1; xOpen('vlice', iv, x, () => { cnt.textContent = '🍦 ' + (S.ice || 0); IC = { box: null, sc: [], ch: false, sp: false }; drawIce(); orderNew(); }); });

  /* ===================== Helikopter ===================== */
  const HX = P3 + 570, HY = 598, heli = sp(F, 'vl_heli', HX, HY, 330, { act: 'vlheli' }); heli.classList.add('vl-heli');
  const hv = V.view('vlhv', '<div class="vl-msg">Wohin fliegen wir?</div><div class="vl-h-row"></div>');
  const DEST = [['🌳', 'Park', () => tnGo(12, 262)], ['🏫', 'Schule', () => TNPL.school()], ['🛒', 'Laden', () => TNPL.shop()], ['💇', 'Coiffeur', () => TNPL.hair()]];
  DEST.forEach(([ic, nm, go]) => { const b = $('div', 'vl-btn vl-h-b', hv.querySelector('.vl-h-row')); b.innerHTML = `<span>${ic}</span><small>${nm}</small>`; V.tap(b, () => { closeX(); setTimeout(() => fly(go), 500); }); });
  function fly(go) {
    if (G.busy) return; G.busy = true; window.EVON = true;
    girl.style.transition = dog.style.transition = 'opacity .5s'; G.tx = G.x; G.ty = G.y;
    setTimeout(() => { girl.style.opacity = 0; dog.style.opacity = 0; tone(700, 0.1, 'sine', 0.05); }, 200);
    let k = 0; const rot = setInterval(() => { tone(90 + Math.min(60, k * 3), 0.07, 'sawtooth', 0.03); k++; }, 110);
    setTimeout(() => heli.classList.add('go'), 900);
    setTimeout(() => {
      clearInterval(rot); G.busy = false; window.EVON = false; girl.style.opacity = 1; dog.style.opacity = 1;
      try { go(); } catch (e) { console.error(e); tnGo(0, 3306); }
      setTimeout(() => heli.classList.remove('go'), 1200);
    }, 3300);
  }
  ACT.vlheli = (x) => walkTo(HX - 230, 700, () => {
    if (!V.free()) return; G.face = 1;
    if (typeof NIGHT !== 'undefined' && NIGHT) { lgToast('Nachts fliegt der Helikopter nicht. Geh ins Bett, dann wird es Morgen.', 3600); return; }
    if (OUT === '0') { lgToast('Im Pyjama fliegen? Zieh dich zuerst um!', 3600); return; }
    xOpen('vlheli', hv, x, () => {});
  });

  /* ===================== Fernrohr: Sternschnuppen fangen ===================== */
  V.hot(F, P4 + 660, 180, 210, 380, 'vlscope', P4 + 760);
  const tv = V.view('vltv', '<div class="vl-sky"><div class="vl-sky-st"></div><div class="vl-moon"></div></div><div class="vl-msg">Fang die Sternschnuppen!</div><div class="vl-jar"><b></b></div>');
  const sky = tv.querySelector('.vl-sky'), jarN = tv.querySelector('.vl-jar b'), tMsg = tv.querySelector('.vl-msg');
  { const sh = []; for (let i = 0; i < 160; i++) sh.push(`${Math.round(Math.random() * 1024)}px ${Math.round(Math.random() * 768)}px 0 ${Math.random() < 0.25 ? 1 : 0}px rgba(255,255,255,${(0.35 + Math.random() * 0.6).toFixed(2)})`); tv.querySelector('.vl-sky-st').style.boxShadow = sh.join(','); }
  let shT = 0, got = 0;
  function shoot() {
    if (XO !== 'vlscope') return; const s = $('div', 'vl-shoot', sky), x = 120 + Math.random() * 700, y = 60 + Math.random() * 260;
    s.style.left = x + 'px'; s.style.top = y + 'px'; tone(1800 + Math.random() * 600, 0.2, 'sine', 0.02);
    V.tap(s, () => {
      if (s.caught) return; s.caught = 1; got++; S.shoot = (S.shoot || 0) + 1; V.keep(); jarN.textContent = got; V.chime(1047 + got * 40);
      const r = s.getBoundingClientRect(), q = sky.getBoundingClientRect(), sc = q.width / 1024; s.style.animation = 'none'; s.style.left = (r.left - q.left) / sc + 'px'; s.style.top = (r.top - q.top) / sc + 'px';
      requestAnimationFrame(() => { s.classList.add('caught'); s.style.left = '880px'; s.style.top = '600px'; }); setTimeout(() => s.remove(), 800);
      if (got === 7) { tMsg.textContent = 'Sieben Sternschnuppen! Wünsch dir etwas!'; if (typeof doneCalm === 'function') doneCalm(tv); }
    });
    setTimeout(() => { if (!s.caught) s.remove(); }, 1700);
    shT = setTimeout(shoot, 900 + Math.random() * 1300);
  }
  ACT.vlscope = (x) => walkTo(x - 170, 700, () => { if (!V.free()) return; G.face = 1; xOpen('vlscope', tv, x, () => { got = 0; jarN.textContent = 0; tMsg.textContent = 'Fang die Sternschnuppen!'; clearTimeout(shT); shT = setTimeout(shoot, 800); }); });
  V.hot(F, P4 + 880, 260, 180, 330, 'poke', P4 + 960, { poke: '🔭' });

  /* ===================== Bank ===================== */
  V.seat(F, P4 + 145, 380, 265, 170, P4 + 278, 548, 0.84, () => setTimeout(() => fx('☁️', P4 + 380, 120, F, 1), 600));

  V.css(`
.vl-heli{transition:transform 2.4s ease-in}
.vl-heli img{transform-origin:50% 60%}
.vl-heli.go{transform:translate(260px,-820px) rotate(-8deg)}
.vl-heli.go img{animation:vlhov .18s linear infinite alternate}
@keyframes vlhov{from{transform:translateY(0)}to{transform:translateY(-6px)}}
#vliv .vl-vbg{background:url(img/vl_d1.jpg) center/cover;filter:blur(6px) brightness(1.08)}
.vl-ic-cust{position:absolute;left:30px;top:150px;width:240px;height:320px}
.vl-ic-bub{position:absolute;left:230px;top:40px;min-width:200px;height:150px;padding:0 20px 0 90px;box-sizing:border-box;border-radius:40px;background:#fff;border:5px solid #e9b949;box-shadow:0 8px 20px rgba(0,0,0,.25);display:flex;align-items:center;gap:10px}
.vl-ic-bub:after{content:"";position:absolute;left:40px;bottom:-30px;border:18px solid transparent;border-top:24px solid #e9b949}
.vl-ic-bub .vl-spr{position:absolute}
.vl-ic-dot{width:56px;height:56px;border-radius:50%;box-shadow:inset 0 -6px 0 rgba(0,0,0,.12),0 2px 4px rgba(0,0,0,.2);flex:none}
.vl-ic-dot.spr,.vl-ic-tub.spr{background:radial-gradient(circle,#ff4f9a 20%,transparent 24%) 0 0/16px 14px,radial-gradient(circle,#4fc3ff 20%,transparent 24%) 7px 5px/15px 13px,radial-gradient(circle,#ffe14a 20%,transparent 24%) 3px 9px/14px 15px,#fff6fb}
.vl-ic-bch{position:relative!important;left:auto!important;top:auto!important}
.vl-ic-build{position:absolute;inset:0;pointer-events:none}
.vl-ic-spr{position:absolute;pointer-events:none;background:radial-gradient(circle,#ff4f9a 18%,transparent 22%) 0 0/22px 18px,radial-gradient(circle,#4fc3ff 18%,transparent 22%) 9px 7px/20px 19px,radial-gradient(circle,#ffe14a 18%,transparent 22%) 5px 12px/19px 21px;border-radius:40%}
.vl-ic-bar{position:absolute;left:12px;right:12px;bottom:12px;height:230px}
.vl-ic-tub{width:62px;height:62px;border-radius:50%;box-shadow:inset 0 -6px 0 rgba(0,0,0,.12)}
.vl-ic-cnt{position:absolute;right:16px;top:14px;background:linear-gradient(#ffe9a8,#e9b949);border-radius:18px;padding:8px 16px;font-size:24px;color:#6b4a00;font-weight:800;z-index:9}
#vliv .xv-stars{display:none}
.vl-no{animation:vlno .45s}@keyframes vlno{0%,100%{transform:none}25%{transform:translateX(-12px)}75%{transform:translateX(12px)}}
#vlhv .vl-vbg{background:url(img/vl_d2.jpg) center/cover}
.vl-h-row{position:absolute;left:0;right:0;top:300px;display:flex;justify-content:center;gap:26px}
.vl-h-b{position:relative;width:200px;height:200px;flex-direction:column;font-size:90px}.vl-h-b small{font-size:30px}
#vlhv .xv-stars{display:none}
#vltv .vl-vbg{background:#000}
.vl-sky{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 120%,#3b2a6e,#141238 55%,#06061a);-webkit-mask:radial-gradient(circle at 50% 50%,#000 58%,transparent 60%);mask:radial-gradient(circle at 50% 50%,#000 58%,transparent 60%)}
.vl-sky-st{position:absolute;left:0;top:0;width:2px;height:2px;border-radius:50%;animation:vlblink 2.4s infinite alternate}
.vl-moon{position:absolute;left:690px;top:120px;width:90px;height:90px;border-radius:50%;box-shadow:-22px 10px 0 0 #fff4c2;filter:drop-shadow(0 0 12px rgba(255,240,180,.6))}
.vl-shoot{position:absolute;width:150px;height:44px;margin:-22px -20px;animation:vlsh 1.6s linear forwards;z-index:5}
.vl-shoot:before{content:"";position:absolute;right:20px;top:20px;width:130px;height:4px;border-radius:4px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.9));transform-origin:100% 50%}
.vl-shoot:after{content:"★";position:absolute;right:0;top:0;font-size:40px;line-height:44px;color:#fff6b0;text-shadow:0 0 12px #fff}
@keyframes vlsh{from{transform:translate(0,0) rotate(28deg);opacity:0}10%{opacity:1}to{transform:translate(360px,190px) rotate(28deg);opacity:.2}}
.vl-shoot.caught{transition:left .7s ease-in,top .7s ease-in,transform .7s;transform:scale(.4)}
.vl-jar{position:absolute;right:60px;bottom:60px;width:120px;height:150px;border-radius:30px 30px 40px 40px;background:rgba(200,230,255,.25);border:5px solid rgba(255,255,255,.7);box-shadow:inset 0 0 30px rgba(255,240,170,.5);z-index:6}
.vl-jar b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:54px;color:#fff6b0;text-shadow:0 0 14px #ffd45a}
#vltv .xv-stars{display:none}
`);
})();
