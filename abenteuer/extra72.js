'use strict';
/* Optik-Prüfung (20.12.2026, Daniels Wunsch: "visuell muss das absolut perfekt sein").
   1. Alles, was vorher vom Computer gezeichnet in der Welt stand (Rätsel-Sachen, Türen, Falltüre, Zettel, Tafeln), ist jetzt ein gemaltes Bild im Spielstil (img/ez_o_*).
      Positionen und Ebenen der Rätsel-Sachen stehen in extra58/59/60.js (Werkzeug optik_patch.py), hier nur das Aussehen.
   2. Villa: gemalte Marmorsäulen decken die Kanten zwischen den Zimmerbildern ab.
   3. Startbildschirm mit grossem Titelbild (wie beim Element-Hund), sprachabhängig über den Ordnernamen. */
(function () {
  const PL = document.documentElement.lang === 'pl' || /przygoda/.test(location.pathname);
  const css = document.createElement('style');
  css.textContent = `
.ez-glsm{gap:5px!important}
.ez-glsm img{height:32px;width:auto;display:block;filter:drop-shadow(0 2px 1px rgba(80,30,40,.22));pointer-events:none}
.ez-gl img,.ez-lan img,.ez-duck img,.ez-alock img,.ez-mag img,.ez-lamp img,.ez-jar img{width:100%;height:100%;object-fit:contain;display:block;pointer-events:none}
.ez-gl img{filter:drop-shadow(0 10px 8px rgba(80,30,60,.22))}
.ez-lan{width:42px!important}
.ez-alock{display:block!important;background:none!important;box-shadow:none!important;border-radius:0!important;filter:drop-shadow(0 3px 3px rgba(0,0,0,.3))}
.ez-mag{font-size:0!important;line-height:0!important}
.ez-jar img{filter:drop-shadow(0 3px 2px rgba(60,30,20,.3))}
.ez-dk-top .jar{transform:none!important;left:40px!important;top:30px!important;width:330px;font-size:0!important}
.ez-dk-top .jar img{width:330px;display:block}
.ez-note,.ez-tabm{background:url(img/ez_o_zettel.webp) center/100% 100% no-repeat!important;box-shadow:none!important;border-radius:0!important;filter:drop-shadow(0 3px 3px rgba(0,0,0,.28))}
.ez-tabm{padding-top:15px!important}
.ez-tabm i{display:none!important}
.ez-shb{background:url(img/ez_o_tafel.webp) center/100% 100% no-repeat!important;box-shadow:none!important;border-radius:0!important;filter:drop-shadow(0 5px 6px rgba(0,0,0,.28))}
.fi-list{background:url(img/ez_o_tafel.webp) center/100% 100% no-repeat!important;border:0!important;box-shadow:none!important;padding:44px 26px 22px!important;filter:drop-shadow(0 6px 8px rgba(0,0,0,.3))}
.ke-tdoor{border:0!important;border-radius:0!important;background:url(img/ez_o_tunneltuer.webp) center bottom/contain no-repeat!important;box-shadow:none!important;filter:drop-shadow(0 0 16px rgba(255,206,120,.45))}
.ke-tdoor:after{display:none!important}
.gh-ahole .f,.gh-ahole .h,.gh-ahole b{display:none!important}
.gh-ahole .op-luke{position:absolute;left:-12px;bottom:-12px;width:220px;pointer-events:none}
.exitsign{background:url(img/ez_o_baumhaustuer.webp) center bottom/contain no-repeat!important;box-shadow:none!important;border-radius:0!important;font-size:0!important;top:304px!important;width:166px!important;height:296px!important;filter:drop-shadow(0 6px 10px rgba(60,30,0,.3))}
.exitsign small{position:absolute;left:50%;top:57%;transform:translateX(-50%);font-size:21px!important;line-height:30px;padding:0 14px;border-radius:15px;background:#fff8ea;color:#7a4a1e;box-shadow:0 3px 8px rgba(60,30,0,.3);white-space:nowrap}
.pl-exit .pe-frame,.pl-exit .pe-out,.pl-exit .pe-step{display:none!important}
.pl-exit .pe-img{position:absolute;left:0;bottom:8px;height:610px;width:auto;display:block;filter:drop-shadow(4px 0 10px rgba(60,30,40,.25))}
.vl-pil{position:absolute;top:0;height:768px;z-index:2;pointer-events:none;filter:drop-shadow(0 0 10px rgba(90,40,60,.25))}
#op-title{position:fixed;inset:0;z-index:100000;background:#f6d8e6 url(img/ez_o_titel.webp) center/cover no-repeat;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:4vh 0 7vh;box-sizing:border-box;transition:opacity .7s ease;touch-action:manipulation;cursor:pointer}
#op-title.out{opacity:0;pointer-events:none}
#op-title .op-h{text-align:center;animation:opPop .9s cubic-bezier(.2,1.5,.4,1) both}
#op-title h1{margin:0;font:900 min(13vw,15vh)/1 'Trebuchet MS',-apple-system,system-ui,sans-serif;letter-spacing:.01em;color:#fff;-webkit-text-stroke:min(.5vw,.6vh) #c2185b;paint-order:stroke fill;text-shadow:0 .6vh 0 #8e1048,0 1.2vh 2.4vh rgba(90,10,50,.45)}
#op-title h2{margin:1vh 0 0;font:800 min(6.4vw,7.6vh)/1 'Trebuchet MS',-apple-system,system-ui,sans-serif;color:#ffe08a;-webkit-text-stroke:min(.35vw,.42vh) #8a4b00;paint-order:stroke fill;text-shadow:0 .4vh 0 #6b3a00,0 .8vh 1.8vh rgba(80,40,0,.45);letter-spacing:.06em}
#op-title .op-b{display:flex;align-items:center;gap:1.4vh;font:900 min(5vw,6vh)/1 'Trebuchet MS',-apple-system,system-ui,sans-serif;color:#fff;padding:2.2vh 7vh;border-radius:99px;background:linear-gradient(#ff7eb6,#e2337f);box-shadow:0 .9vh 0 #a3135a,0 1.6vh 3vh rgba(120,10,60,.45),inset 0 .5vh 0 rgba(255,255,255,.45);animation:opPulse 1.8s ease-in-out infinite;text-shadow:0 .3vh 0 rgba(120,10,60,.5)}
#op-title .op-sp{position:absolute;width:2.2vh;height:2.2vh;background:radial-gradient(circle,#fff 0 22%,rgba(255,255,255,.6) 30%,transparent 62%);animation:opTw 2.6s ease-in-out infinite;pointer-events:none}
@keyframes opPop{from{transform:scale(.4) translateY(-6vh);opacity:0}to{transform:none;opacity:1}}
@keyframes opPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@keyframes opTw{0%,100%{opacity:0;transform:scale(.3) rotate(0)}50%{opacity:1;transform:scale(1.4) rotate(45deg)}}
/* Rätsel-Nahansichten: gemalte Waschmaschine, Spiegel und Waage statt gezeichneter Formen */
.ez-wm{left:276px!important;top:34px!important;width:473px!important;height:700px!important;border-radius:0!important;background:url(img/ez_o_waschmaschine.webp) center/100% 100% no-repeat!important;box-shadow:none!important;filter:drop-shadow(0 14px 22px rgba(30,60,80,.3))}
.ez-wm .pan{left:30px!important;right:30px!important;top:36px!important;height:112px!important;background:none!important;box-shadow:none!important}
.ez-wm .dk img{width:100%;height:100%;object-fit:contain;display:block}
.ez-wm .sl{top:154px!important}.ez-wm .sl i{width:38px!important;height:38px!important}
.ez-wm .por{left:66px!important;top:203px!important;width:336px!important;height:336px!important;background:none!important;box-shadow:none!important}
.ez-wm .por .in{inset:30px!important}
.ez-wm .dr{inset:0!important;background:url(img/ez_o_waschmaschine.webp) -66px -203px/473px 700px no-repeat!important;box-shadow:none!important}
.ez-wm .dr i{display:none!important}
.ez-mirror{left:298px!important;top:64px!important;width:429px!important;height:640px!important;border-radius:0!important;background:url(img/ez_o_spiegel.webp) center/100% 100% no-repeat!important;box-shadow:none!important;filter:drop-shadow(0 14px 22px rgba(0,60,80,.3))}
.ez-mirror .gl,.ez-mirror canvas{left:43px!important;top:64px!important;width:343px!important;height:544px!important;border-radius:172px 172px 10px 10px!important}
.ez-sc .base{left:416px!important;top:183px!important;width:192px!important;height:420px!important;background:url(img/ez_o_waage_stand.webp) center/contain no-repeat}
.ez-sc .base *{display:none}
.ez-sc .beam{left:242px!important;top:192px!important;width:540px!important;height:37px!important;border-radius:0!important;background:url(img/ez_o_waage_balken.webp) center/100% 100% no-repeat!important;z-index:2;clip-path:none!important;mix-blend-mode:normal!important;animation:none!important;opacity:1!important}
.ez-sc .beam i{display:none}
#stage .ez-sc .beam{opacity:1!important}
.ez-abox{left:304px!important;top:190px!important;width:416px!important;height:520px!important;background:url(img/ez_o_pfeilschloss.webp) center/contain no-repeat;filter:drop-shadow(0 14px 22px rgba(60,20,40,.35));transition:filter .6s}
.ez-abox.ez-open{filter:drop-shadow(0 0 30px #fff3a0) brightness(1.08)}
.ez-abox .lid{display:none!important}
.ez-abox .body{inset:0!important;background:none!important;box-shadow:none!important;border-radius:0!important}
.ez-abox .pl{left:0!important;top:0!important;transform:none!important;width:416px!important;height:520px!important;background:none!important;box-shadow:none!important}
.ez-abox .sl{top:-104px!important}
.ez-abox .pad{left:0!important;top:0!important;width:416px!important;height:520px!important}
.ez-abox .k{width:76px!important;height:76px!important;border-radius:50%!important;background:rgba(255,255,255,0)!important;box-shadow:none!important;font-size:0!important}
.ez-abox .k:nth-child(1){left:170px!important;top:227px!important}.ez-abox .k:nth-child(2){left:91px!important;top:290px!important}.ez-abox .k:nth-child(3){left:249px!important;top:290px!important}.ez-abox .k:nth-child(4){left:170px!important;top:352px!important}
.ez-wm .bt{gap:12px!important}.ez-wm .b{width:62px!important;height:62px!important}.ez-wm .dk{width:72px!important}
.ez-sc .pan::before{left:-98px!important;top:-8px!important;width:196px!important;height:232px!important;background:url(img/ez_o_waage_schale.webp) center/contain no-repeat!important;box-shadow:none!important}
.ez-sc .pan .in{left:-92px!important;top:168px!important;width:184px!important;background:none!important;box-shadow:none!important}
.ez-sc .pan{z-index:3}
.ez-sc .drw{left:474px!important;top:566px!important;width:76px!important;height:30px!important;border-radius:6px!important;background:linear-gradient(#ffd9e8,#f2a9c8)!important;box-shadow:inset 0 0 0 3px #d9a53a,0 2px 4px rgba(0,0,0,.25)!important}
.ez-sc .drw b{left:28px!important;top:11px!important;width:20px!important;height:7px!important;background:#d9a53a!important}
`;
  document.head.appendChild(css);

  /* ---- Bilder statt Zeichnungen, wo das Element schon von anderen Dateien gebaut wurde ---- */
  document.querySelectorAll('.gh-ahole').forEach((h) => { if (!h.querySelector('.op-luke')) { const i = document.createElement('img'); i.className = 'op-luke'; i.src = 'img/ez_o_luke.webp'; i.draggable = false; h.appendChild(i); } });
  document.querySelectorAll('.pl-exit').forEach((w) => { const i = document.createElement('img'); i.className = 'pe-img'; i.src = 'img/ez_o_ausgang.webp'; i.draggable = false; w.insertBefore(i, w.querySelector('.pe-tap')); });

  /* ---- Villa: Säulen über den Kanten zwischen den Zimmerbildern ---- */
  if (window.__vl && window.__vl.LV && typeof PW !== 'undefined') {
    window.__vl.LV.forEach((L) => {
      const fl = floors[L.f]; if (!fl) return;
      for (let i = 1; i < L.lay.length; i++) { const p = document.createElement('img'); p.className = 'vl-pil'; p.src = 'img/ez_o_saeule.webp'; p.draggable = false; p.style.left = (i * PW - 52) + 'px'; p.style.width = '104px'; fl.appendChild(p); }
    });
  }

  /* ---- Startbildschirm ---- */
  if (navigator.webdriver && !window.__opTitle) return;   // automatische Tests starten direkt im Spiel
  /* Lädt das Spiel mitten im Spielen neu (Jahreszeit, neue Version, zu wenig Speicher), geht es ohne Startbild dort weiter, wo sie war. Beim normalen Öffnen kommt das Startbild. */
  const DA = (PL ? 'thpa_' : 'tha_') + 'da', da = () => { try { sessionStorage.setItem(DA, Date.now()); } catch (_) {} }, wach = () => { da(); setInterval(() => { if (!document.hidden) da(); }, 5000); addEventListener('pagehide', da); };
  try { if (Date.now() - (+sessionStorage.getItem(DA) || 0) < 900000) { wach(); return; } } catch (_) {}
  const t = document.createElement('div'); t.id = 'op-title';
  t.innerHTML = '<div class="op-h"><h1>' + (PL ? 'Dom marzeń' : 'Mein Traumhaus') + '</h1><h2>' + (PL ? 'PRZYGODA' : 'ABENTEUER') + '</h2></div>'
    + '<div class="op-b"><span>▶</span>' + (PL ? 'Graj' : 'Spielen') + '</div>';
  [[12, 18], [24, 9], [78, 14], [88, 26], [64, 8], [40, 20], [8, 44], [93, 52]].forEach(([x, y], i) => { const s = document.createElement('i'); s.className = 'op-sp'; s.style.left = x + '%'; s.style.top = y + '%'; s.style.animationDelay = (i * 0.37) + 's'; t.appendChild(s); });
  document.body.appendChild(t);
  let gone = false;
  const go = (e) => {
    e.preventDefault(); e.stopPropagation(); if (gone) return; gone = true; wach();
    try { if (typeof tone === 'function') [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.28, 'sine', 0.06, i * 0.09)); } catch (_) {}
    t.classList.add('out'); setTimeout(() => t.remove(), 800);
  };
  ['pointerdown', 'pointerup', 'click', 'touchstart'].forEach((ev) => t.addEventListener(ev, (e) => { e.stopPropagation(); if (ev === 'pointerdown') go(e); }, { passive: false }));
})();
