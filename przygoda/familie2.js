'use strict';
/* Neue Erlebnisse mit der Familie (Daniel 30.12.2026): Kleider kaufen mit Mama, Seifenkiste bauen mit Papa, Rennen gegen den Bruder, Höhle bauen mit dem Bruder.
   Braucht familie.js (Auswahl, Autofahrt) und rechnen.js. Gleiche Datei in abenteuer/ und przygoda/, Sprache aus <html lang>. */
(function () {
  const A = window.__fa, V = window.__vl; if (!A || !V || !window.RW) return;
  const { L, R, mix, wait, until, speak, tell, star, lvl, pic, chime } = A, FA = A.FA;
  const $ = (t, c, p) => { const e = document.createElement(t); if (c) e.className = c; if (p) p.appendChild(e); return e; };
  const has = (...n) => n.every((x) => MAN[x]), ds = (el, n) => { el.src = 'img/' + n + '.webp'; };
  const wig = (el, c) => { el.classList.remove(c); void el.offsetWidth; el.classList.add(c); };
  V.css(`
  .fx-v{overflow:hidden;background:#3a2438}.fx-v .xv-stars{display:none}
  .fx-v .bg{position:absolute;left:-64px;top:0;width:1152px;height:768px}
  .fx-v .say{position:absolute;left:112px;right:26px;top:16px;min-height:62px;display:flex;align-items:center;justify-content:center;padding:10px 24px;border-radius:26px;background:#fffaf2;border:4px solid #f0c75e;font-size:28px;font-weight:800;color:#7a1f5c;text-align:center;line-height:1.2;box-shadow:0 8px 20px rgba(60,20,60,.25);z-index:20}
  .fx-v .say:empty{display:none}
  .fx-v .pan{position:absolute;left:112px;right:112px;bottom:26px;padding:16px 24px 20px;border-radius:32px;background:#fffaf2;border:5px solid #f0c75e;box-shadow:0 10px 26px rgba(60,20,60,.3);display:none;z-index:21}
  .fx-v .pan.on{display:block}.fx-v .pan .q{font-size:29px;font-weight:800;color:#7a1f5c;text-align:center;margin-bottom:12px;line-height:1.2}.fx-v .pan .p{position:relative;height:146px}
  .fx-v .sp1{position:absolute;filter:drop-shadow(0 8px 10px rgba(40,10,40,.3))}
  .fx-no{animation:wdno .4s}
  .fx-no::after{content:"✗";position:absolute;left:50%;top:40%;transform:translate(-50%,-50%);font-size:120px;font-weight:900;color:#e5383b;text-shadow:0 0 12px #fff,0 0 4px #fff;pointer-events:none}
  .fx-pop{animation:fxpop .5s ease-out}@keyframes fxpop{0%{transform:scale(.6);opacity:.2}70%{transform:scale(1.08)}100%{transform:scale(1);opacity:1}}
  `);
  // Ansicht mit Überblendung öffnen und schliessen; alive(): das Kind ist noch in dieser Ansicht
  const show = async (id, v, start) => { fade.classList.add('on'); await wait(450); XO = id; v.querySelector('.say').textContent = ''; start(); v.classList.add('on'); await wait(250); fade.classList.remove('on'); };
  const hide = async (id) => { if (XO === id) { fade.classList.add('on'); await wait(450); if (XO === id) closeX(); await wait(150); fade.classList.remove('on'); } };
  const view = (id, html) => { const v = xView(id, '<img class="bg"><div class="say"></div>' + html + '<div class="pan"><div class="q"></div><div class="p"></div></div>'); v.classList.add('fx-v'); return v; };
  const sayIn = (v, t) => { const e = v.querySelector('.say'); e.textContent = t; e.style.display = t ? '' : 'none'; if (t) speak(t, () => e.textContent === t); };
  // Zahlen-Frage unten im Bild; das Versprechen erfüllt sich, wenn sie stimmt
  const ask = (v, q, num, help) => new Promise((res) => { const p = v.querySelector('.pan'); p.querySelector('.q').textContent = q; p.classList.add('on'); speak(q); RW.pad(p.querySelector('.p'), { num, help }, () => { chime(); setTimeout(() => { p.classList.remove('on'); res(); }, 1000); }); });

  /* ===================== Kleider kaufen mit Mama ===================== */
  if (has('fa_laden', 'fa_m1', 'fa_b1', 'fa_m8', 'fa_b8')) {
    const OC = [   // Anlass zum Lesen; die Kleider stehen in der gleichen Reihenfolge wie die Bilder fa_m1..8 (auf Mama) und fa_b1..8 (am Bügel)
      ['Es regnet den ganzen Tag. Mama will trotzdem mit dem Hund hinaus.', 'Cały dzień pada deszcz. Mama i tak chce wyjść z psem.'],
      ['Am Abend geht Mama in die Oper. Dort ist alles sehr festlich.', 'Wieczorem mama idzie do opery. Tam jest bardzo uroczyście.'],
      ['Mama trainiert für einen Lauf. Sie muss schnell sein.', 'Mama trenuje do biegu. Musi być szybka.'],
      ['Mama fährt im Juli ans Meer. Es wird sehr heiss.', 'W lipcu mama jedzie nad morze. Będzie bardzo gorąco.'],
      ['Draussen sind zehn Grad unter null. Mama wartet auf den Bus.', 'Na dworze jest dziesięć stopni mrozu. Mama czeka na autobus.'],
      ['Mama hat morgen ein wichtiges Gespräch im Büro.', 'Jutro mama ma ważną rozmowę w biurze.'],
      ['Mama wandert auf einen Berg. Der Weg ist steil und voller Steine.', 'Mama idzie w góry. Droga jest stroma i pełna kamieni.'],
      ['Mama will Blumen pflanzen. Dabei wird sie bestimmt schmutzig.', 'Mama chce sadzić kwiaty. Na pewno się przy tym pobrudzi.'],
    ];
    const v = view('famv', '<img class="sp1 mum"><div class="rail"></div>');
    V.css(`
    #famv .bg{left:-80px;top:-40px;width:1313px;height:875px}#famv .mum{left:248px;top:112px;height:470px;translate:-50% 0}#famv .hg{position:absolute;top:186px;height:316px;width:110px}#famv .hg img{position:absolute;left:50%;top:0;height:100%;transform:translateX(-50%);filter:drop-shadow(0 6px 8px rgba(40,10,40,.3))}
    #famv .hg b{position:absolute;left:50%;top:100%;transform:translateX(-50%);margin-top:6px;white-space:nowrap;padding:5px 12px;border-radius:14px;background:#fffaf2;border:3px solid #e9b949;font-size:21px;color:#7a1f5c}
    `);
    const run = async () => {
      const on = () => XO === 'famv', mum = v.querySelector('.mum'), rail = v.querySelector('.rail'); v.querySelector('.bg').src = 'img/fa_laden.jpg'; v.querySelector('.pan').classList.remove('on'); mum.src = NPC.mom.el.im.src;
      const todo = mix(OC.map((_, i) => i)).slice(0, 3); let n = 0;
      for (const i of todo) {
        if (!on()) return false; const l = lvl(), price = l <= 1 ? R(6, 18) : l <= 3 ? R(12, 46) : R(23, 88), note = price < 20 ? 20 : price < 50 ? 50 : 100;
        const other = mix(OC.map((_, j) => j).filter((j) => j !== i)).slice(0, 3), set = mix([i].concat(other)); rail.innerHTML = ''; sayIn(v, L(OC[i][0], OC[i][1]));
        await new Promise((res) => {
          const iv = setInterval(() => { if (!on()) { clearInterval(iv); res(); } }, 300);
          set.forEach((j, k) => {
            const h = $('div', 'hg', rail); h.style.left = 517 + k * 111 + 'px'; const im = $('img', '', h); ds(im, 'fa_b' + (j + 1)); h.dataset.j = j; h.dataset.ok = j === i ? 1 : 0;
            h.addEventListener('pointerdown', (e) => {
              e.stopPropagation(); if (rail.lock) return; sfx('buegel');
              if (j !== i) { wig(h, 'fx-no'); setTimeout(() => h.classList.remove('fx-no'), 900); sfx('ruetteln', { v: 0.3 }); return; }
              rail.lock = 1; clearInterval(iv); h.style.transition = 'opacity .4s'; h.style.opacity = 0; sfx('stoff'); mum.classList.remove('fx-pop'); setTimeout(() => { ds(mum, 'fa_m' + (i + 1)); wig(mum, 'fx-pop'); sfx('zauber'); chime(); }, 350);
              setTimeout(() => { rail.lock = 0; rail.innerHTML = ''; res(); }, 1700);
            });
          });
        });
        if (!on()) return false; n++;
        await ask(v, L(`Das kostet ${price} Franken. Mama gibt ${note} Franken. Wie viel bekommt sie zurück?`, `To kosztuje ${price} złotych. Mama daje ${note} złotych. Ile dostanie reszty?`), note - price, [`${note} − ${price}`, `${price} + ? = ${note}`]);
        sfx('kasse'); sfx('muenzen', { w: 0.3 });
      }
      sayIn(v, L('Danke! Mit dir macht Einkaufen Spass.', 'Dziękuję! Zakupy z tobą to przyjemność.')); star('mode', 2, G.x, 300); await wait(2600); return n;
    };
    A.X.mode = async () => {
      if (A.on() || !A.dressed()) return; A.busy(true); const n = NPC.mom; tell('mom', A.T.come.mom); await wait(1300); await A.walkOut('mom'); A.gone('mom');
      await A.drive('mom', 'stadt'); await show('famv', v, run2); await until(() => XO !== 'famv', 3600000); A.busy(true); await wait(300);
      await A.drive('mom', 'home'); npcShow(n, true); npcPut(n, NPC.mom.f === 0 ? 3116 : n.home); n.el.style.pointerEvents = ''; G.x = G.tx = 3306; A.busy(false); tell('mom', A.T.back.mom); await wait(3000); n.task = 'back'; npcGo('mom', n.home, 130, () => { n.task = null; });
    };
    const run2 = () => { run().then((ok) => { if (ok) hide('famv'); }); };
  }

  /* ===================== Seifenkiste bauen mit Papa (in der Werkstatt im Keller) ===================== */
  if (has('fa_brett', 'fa_kiste1', 'fa_kiste2', 'fa_kiste3', 'fa_rad1', 'fa_rad4', 'fa_tf6', 'fa_kiste_sie')) {
    const v = view('fakv', '<img class="sp1 pa"><img class="sp1 ka"><div class="wk"></div>');
    V.css(`
    #fakv .bg{left:-128px}#fakv .pa{left:26px;bottom:40px;height:520px}#fakv .ka{left:330px;bottom:70px;width:520px}#fakv .pan{left:236px;right:80px;top:96px;bottom:auto}
    #fakv .wk>*{position:absolute}#fakv .saw{left:720px;width:300px;transform-origin:130px 118px;touch-action:none;filter:drop-shadow(0 8px 8px rgba(40,10,20,.35))}
    #fakv .scr{width:104px;height:104px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#ffe9a8);border:4px solid #e9b949;display:flex;align-items:center;justify-content:center;font-size:27px;font-weight:800;color:#7a1f5c;box-shadow:0 6px 12px rgba(40,10,20,.35);transition:transform .7s}
    #fakv .scr.ok{background:radial-gradient(circle at 35% 30%,#f1ffee,#7fce86 60%,#3c8a47);border-color:#2f7a3a;transform:rotate(360deg)}#fakv .wh{height:150px}#fakv .wh img{height:150px;display:block}
    #fakv .wh.ok{outline:6px solid #58c26a;border-radius:50%}
    #fakv .pot{width:112px;height:112px;display:flex;align-items:center;justify-content:center;border-radius:26px}#fakv .pot img{max-width:100%;max-height:100%;filter:drop-shadow(0 6px 8px rgba(40,10,20,.4))}#fakv .pot.on{outline:6px solid #58c26a;background:rgba(255,250,242,.7)}
    #fakv .rest{left:850px;top:620px;width:120px;transition:transform .5s ease-in,opacity .4s .35s}#fakv .rest.ab{transform:translate(12px,34px) rotate(16deg);opacity:0}#fakv .ritz{left:847px;top:620px;width:5px;height:0;background:#4a230d;border-radius:0 0 3px 3px}
    #fakv .bar{left:380px;bottom:30px;width:440px;height:20px;border-radius:12px;background:rgba(255,250,242,.7);overflow:hidden}#fakv .bar i{display:block;height:100%;width:0;background:linear-gradient(#8fe08a,#4fbf5a)}
    `);
    const run = async () => {
      const on = () => XO === 'fakv', ka = v.querySelector('.ka'), wk = v.querySelector('.wk'), say = (t) => sayIn(v, t); v.querySelector('.bg').src = 'img/ke_bg1.jpg'; v.querySelector('.pa').src = NPC.dad.el.im.src; v.querySelector('.pan').classList.remove('on'); wk.innerHTML = '<img class="rest" src="img/fa_brett.webp"><div class="ritz"></div>'; ds(ka, 'fa_kiste1');
      const l = lvl(), need = R(6, 9) * 10, cut = l <= 1 ? R(3, 9) : l <= 3 ? R(6, 24) : R(18, 47);
      await ask(v, L(`Das Brett ist ${need + cut} Zentimeter lang. Wir brauchen ${need} Zentimeter. Wie viel sägen wir ab?`, `Deska ma ${need + cut} centymetrów. Potrzebujemy ${need} centymetrów. Ile odcinamy?`), cut, [`${need + cut} − ${need}`, `${need} + ? = ${need + cut}`]); if (!on()) return false;
      say(L('Jetzt sägen! Schieb die Säge hin und her.', 'Teraz piłujemy! Przesuwaj piłę tam i z powrotem.'));
      await new Promise((res) => {
        const s = $('img', 'saw', wk), b = $('div', 'bar', wk), i = $('i', '', b), rz = wk.querySelector('.ritz'), rest = wk.querySelector('.rest'); ds(s, 'op_saege'); s.draggable = false; let d = 0, sum = 0, lx = null, dir = 0, done = false;
        const put = () => { const t = Math.min(1, sum / 2000) * 46; rz.style.height = t + 'px'; s.style.top = 502 + t + 'px'; s.style.transform = `rotate(-42deg) translateX(${d.toFixed(1)}px)`; }; put();   // die Säge steht schräg im Brett und schneidet sich nach unten
        const iv = setInterval(() => { if (!on()) { clearInterval(iv); res(); } }, 300);
        V.drag(s, (x) => { if (done) return; if (lx !== null) { const n = Math.max(-95, Math.min(55, d + (x - lx) / 0.74)), q = n - d; d = n; if (q) { sum += Math.abs(q); const nd = Math.sign(q); if (nd !== dir) { dir = nd; sfx('saege', { v: 0.6 }); } } } lx = x; put(); i.style.width = Math.min(100, sum / 20) + '%'; if (sum > 2000) { done = true; clearInterval(iv); s.style.opacity = 0; rz.style.opacity = 0; rest.classList.add('ab'); setTimeout(() => sfx('kloetze'), 400); chime(); setTimeout(() => { wk.innerHTML = ''; res(); }, 1300); } }, () => { lx = null; });
      }); if (!on()) return false;
      // Sitz anschrauben: die Schrauben nach der Grösse der Ergebnisse, die kleinste zuerst
      ds(ka, 'fa_kiste2'); wig(ka, 'fx-pop'); say(L('Der Sitz muss halten. Dreh die Schrauben fest: zuerst die kleinste Zahl.', 'Siedzenie musi się trzymać. Dokręć śruby, zaczynając od najmniejszej liczby.'));
      await new Promise((res) => {
        const mx = l <= 1 ? 20 : l <= 3 ? 40 : 80, set = new Set(); while (set.size < 5) set.add(R(5, mx)); const nums = [...set], sorted = [...nums].sort((a, b) => a - b); let at = 0; const iv = setInterval(() => { if (!on()) { clearInterval(iv); res(); } }, 300);
        nums.forEach((n, k) => { const e = $('div', 'scr', wk); e.textContent = l <= 1 ? n : RW.expr(n); e.dataset.n = n; e.style.left = 340 + k * 122 + 'px'; e.style.top = 180 + (k % 2) * 60 + 'px'; e.addEventListener('pointerdown', (ev) => { ev.stopPropagation(); if (e.classList.contains('ok')) return; if (n !== sorted[at]) { wig(e, 'fx-no'); setTimeout(() => e.classList.remove('fx-no'), 800); sfx('ruetteln', { v: 0.3 }); return; } e.classList.add('ok'); e.textContent = n; sfx('bohrer', { v: 0.5 }); if (++at === 5) { clearInterval(iv); chime(); setTimeout(() => { wk.innerHTML = ''; res(); }, 1200); } }); });
      }); if (!on()) return false;
      say(L('Such vier Räder, die gleich gross und ganz sind.', 'Znajdź cztery koła, które są tak samo duże i całe.'));
      await new Promise((res) => {
        const set = mix([1, 1, 1, 1, 2, 2, 3, 4]); let ok = 0; const iv = setInterval(() => { if (!on()) { clearInterval(iv); res(); } }, 300);
        set.forEach((n, k) => { const e = $('div', 'wh', wk), m = $('img', '', e); ds(m, 'fa_rad' + n); const h = 150; m.style.height = h + 'px'; e.style.height = h + 'px'; e.style.left = 330 + (k % 4) * 168 + (150 - h) / 2 + 'px'; e.style.top = 106 + Math.floor(k / 4) * 156 + (150 - h) / 2 + 'px'; e.dataset.n = n; e.addEventListener('pointerdown', (ev) => { ev.stopPropagation(); if (e.classList.contains('ok')) return; if (n !== 1) { wig(e, 'fx-no'); setTimeout(() => e.classList.remove('fx-no'), 800); sfx('ruetteln', { v: 0.3 }); return; } e.classList.add('ok'); sfx('schleifen', { v: 0.4 }); if (++ok === 4) { clearInterval(iv); chime(); setTimeout(() => { wk.innerHTML = ''; res(); }, 900); } }); });
      }); if (!on()) return false;
      ds(ka, 'fa_kiste3'); wig(ka, 'fx-pop'); sfx('hammer'); say(L('Sie soll rosa werden. Welche zwei Farben mischen wir?', 'Ma być różowy. Które dwie farby zmieszamy?'));
      await new Promise((res) => {
        const P = mix(['r', 'w', 'b', 'y', 'k', 'g'].map((c, i) => [c, i + 1])), pick = []; const iv = setInterval(() => { if (!on()) { clearInterval(iv); res(); } }, 300);
        P.forEach(([c, h], k) => { const e = $('div', 'pot', wk); ds($('img', '', e), 'fa_tf' + h); e.dataset.c = c; e.style.left = 350 + k * 108 + 'px'; e.style.top = '112px'; e.addEventListener('pointerdown', (ev) => {
          ev.stopPropagation(); if (pick.length > 1 || pick.includes(e)) return; pick.push(e); e.classList.add('on'); sfx('pinsel'); if (pick.length < 2) return; const g = pick.map((x) => x.dataset.c).sort().join('');
          if (g !== 'rw') setTimeout(() => { pick.forEach((x) => { x.classList.remove('on'); wig(x, 'fx-no'); setTimeout(() => x.classList.remove('fx-no'), 800); }); sfx('ruetteln', { v: 0.3 }); pick.length = 0; }, 450); else { clearInterval(iv); chime(); setTimeout(() => { wk.innerHTML = ''; res(); }, 800); }
        }); });
      }); if (!on()) return false;
      ds(ka, 'fa_kiste_sie'); wig(ka, 'fx-pop'); sfx('fanfare'); say(L('Deine Seifenkiste ist fertig! Jetzt kannst du Rennen fahren.', 'Twój gokart jest gotowy! Teraz możesz się ścigać.')); FA.kiste = 1; tnSave(); star('kiste', 3, G.x, 300); await wait(4200); return true;
    };
    A.X.kiste = async () => {
      const n = NPC.dad; if (n.task) return; n.task = 'fa'; A.busy(true); tell('dad', L('Komm, wir gehen in die Werkstatt!', 'Chodź, idziemy do warsztatu!')); await wait(1700); G.busy = true;
      await show('fakv', v, () => { G.busy = false; run().then((ok) => { if (ok) hide('fakv'); }); }); await until(() => XO !== 'fakv', 3600000); A.busy(false); n.task = null;
    };
  }

  /* ===================== Seifenkisten-Rennen gegen den Bruder: drei Spuren, durch das richtige Tor fahren ===================== */
  if (has('fa_kiste_sie', 'fa_kiste_er', 'fa_bahn', 'fa_tor')) {
    const v = view('farv', '<div class="trk"></div><div class="k er"><img></div><div class="k sie"><img></div><div class="prog"><i class="a"></i><i class="b"></i></div><div class="end"></div>');
    V.css(`
    #farv .bg{display:none}#farv .trk{position:absolute;inset:0;overflow:hidden;touch-action:none}#farv .trk .g{position:absolute;top:0;width:1153px;height:768px}
    #farv .k{position:absolute;left:0;top:0;width:250px;pointer-events:none;filter:drop-shadow(0 8px 6px rgba(40,10,40,.3))}#farv .er{width:228px}#farv .k img{display:block;width:100%}#farv .k i{position:absolute;border-radius:50%;background-repeat:no-repeat}
    #farv .tor{position:absolute;width:170px;height:124px;margin-left:-85px;background-position:center;background-size:contain;background-repeat:no-repeat;display:flex;align-items:center;justify-content:center;padding-bottom:14px;box-sizing:border-box;font-size:46px;font-weight:800;color:#7a1f5c}
    #farv .tor.ok{color:#1f8a3b;filter:drop-shadow(0 0 10px #4fbf5a) drop-shadow(0 0 4px #4fbf5a)}#farv .tor.no{color:#e5383b;filter:drop-shadow(0 0 10px #e5383b)}
    #farv .say{font-size:42px}#farv .prog{position:absolute;left:300px;right:220px;top:104px;height:18px;border-radius:12px;background:rgba(255,250,242,.85);z-index:20}#farv .prog::after{content:"🏁";position:absolute;right:-34px;top:-12px;font-size:30px}
    #farv .prog i{position:absolute;top:-8px;width:34px;height:34px;margin-left:-17px;border-radius:50%;border:4px solid #fff;background:#ff5fa8}#farv .prog .a{z-index:1}#farv .prog .b{background:#3d7be0}#farv .tor.sz{font-size:34px;width:200px;height:146px;margin-left:-100px;padding-bottom:18px;top:276px}
    #farv .end{position:absolute;left:50%;top:27%;transform:translate(-50%,-50%);display:none;gap:24px;z-index:900}#farv .end.on{display:flex}#farv .end b{min-width:190px;padding:18px 26px;border-radius:26px;text-align:center;font-size:30px;color:#fff;background:linear-gradient(#8fe08a,#4fbf5a);box-shadow:0 6px 0 #3f9a49}#farv .end b.x{background:linear-gradient(#fff,#f1e6ee);color:#7a1f5c;box-shadow:0 6px 0 #d9c4d2}
    `);
    const LY = [492, 600, 716], trk = v.querySelector('.trk'), me = v.querySelector('.sie'), he = v.querySelector('.er'), CUT = [508, 614];   // LY: Fahrbahn unter den Rädern je Spur
    let RC = null; const TOR = 'background-image:url(img/fa_tor.webp)';
    trk.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (!RC || RC.over) return; const r = stage.getBoundingClientRect(), y = (e.clientY - r.top) / (r.height / 768); RC.lane = y < CUT[0] ? 0 : y < CUT[1] ? 1 : 2; });
    const WH = { fa_kiste_sie: [[173.3, 508.5, 79], [720, 508.5, 79]], fa_kiste_sie_w: [[173.3, 508.5, 79], [720, 508.5, 79]], fa_kiste_er: [[124.4, 485.5, 65], [688.5, 484, 65]] };   // Felgen im Bild (Mitte x, y, Radius): ein runder Ausschnitt dreht sich genau darüber
    const kart = (k, n) => { const m = MAN[n], z = (k === me ? 250 : 228) / m.w; k.H = m.h * z; ds(k.firstChild, n); k.querySelectorAll('i').forEach((e) => e.remove()); k.R = WH[n][0][2] * z * 1.3; k.W = WH[n].map(([x, y, r]) => { const i = $('i', '', k); i.style.cssText = `left:${(x - r) * z}px;top:${(y - r) * z}px;width:${2 * r * z}px;height:${2 * r * z}px;background-image:url(img/${n}.webp);background-size:${m.w * z}px ${m.h * z}px;background-position:${(r - x) * z}px ${(r - y) * z}px`; return i; }); };
    const turn = (k, x) => k.W.forEach((i) => { i.style.transform = `rotate(${(x / k.R).toFixed(3)}rad)`; });
    function start() {
      const land = pic('fa_bahn'), N = 8, LEN = 1500 + N * 1050, end = v.querySelector('.end'); end.classList.remove('on'); trk.innerHTML = ''; v.querySelector('.pan').classList.remove('on');
      const tiles = [0, 1, 2].map(() => { const i = $('img', 'g', trk); i.src = 'img/' + land + '.jpg'; return i; }), GT = [];
      const C = RC = { x: 0, v: 0, boost: 0, slow: 0, lane: 1, y: LY[1], ox: 60, ov: 0, ol: 0, oy: LY[0], over: false, ok: 0, at: -1, t0: performance.now(), N, GT };
      for (let i = 0; i < N; i++) {
        const l = lvl(), k = l >= 3 && R(0, 2) === 0; let a, b, n, q; if (k) { a = R(2, 9); b = [2, 5, 10, 3, 4][R(0, l >= 4 ? 4 : 2)]; n = a * b; q = `${a} · ${b}`; } else if (R(0, 1)) { a = l <= 1 ? R(4, 9) : R(12, l <= 3 ? 48 : 68); b = R(3, l <= 3 ? 9 : 27); n = a + b; q = `${a} + ${b}`; } else { a = l <= 1 ? R(11, 18) : R(21, l <= 3 ? 60 : 95); b = R(3, l <= 3 ? 9 : 19); n = a - b; q = `${a} − ${b}`; }
        const w = mix([n + 10, n - 10, n + 1, n - 1, n + 2, n - 2].filter((z) => z > 0 && z !== n)).slice(0, 2), o = mix([n, w[0], w[1]]), x = 1500 + i * 1050;
        GT.push({ x, q, n, els: o.map((z, j) => { const e = $('div', 'tor', trk); e.style.cssText = TOR; e.textContent = z; e.dataset.v = z; e.style.top = LY[j] - 118 + 'px'; return e; }), o });
      }
      const SZ = [[270, L('START', 'START')], [LEN + 440, L('ZIEL', 'META')]].map(([x, t]) => { const e = $('div', 'tor sz', trk); e.style.cssText = TOR; e.textContent = t; return [x, e]; });
      const head = v.querySelector('.say'); head.style.display = ''; head.textContent = L('Tippe auf die Spur mit der richtigen Zahl!', 'Dotknij toru z dobrym wynikiem!'); head.style.fontSize = '28px'; const t0 = head.textContent; speak(t0, () => head.textContent === t0);
      let last = performance.now(), go = false; setTimeout(() => { go = true; sfx('fanfare', { v: 0.6 }); }, 2600); const roll = sfxLoop('kinderauto', { v: 0.35, f: 0.6 }); let shown = -1;
      const finish = () => {
        C.over = true; if (roll) roll.stop(0.6); const win = C.x >= C.ox; head.style.fontSize = '28px'; head.textContent = win ? L('Gewonnen! Du warst schneller als dein Bruder!', 'Wygrana! Twój brat był wolniejszy!') : L('Dein Bruder war ein wenig schneller. Willst du noch einmal?', 'Twój brat był trochę szybszy. Chcesz jeszcze raz?'); speak(head.textContent); sfx(win ? 'applaus' : 'applaus_klein');
        if (win) star('rennen', 2, G.x, 300); setTimeout(() => { if (XO !== 'farv') return; end.innerHTML = ''; [[L('Noch einmal', 'Jeszcze raz'), '', start], [L('Fertig', 'Koniec'), 'x', () => hide('farv')]].forEach(([t, c, f]) => { const b = $('b', c, end); b.textContent = t; b.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (!end.classList.contains('on')) return; end.classList.remove('on'); f(); }); }); end.classList.add('on'); }, 1500);
      };
      (function run(now) {
        if (XO !== 'farv' || RC !== C) { if (roll) roll.stop(0.3); return; } const dt = Math.min(0.05, (now - last) / 1000); last = now;
        C.boost = Math.max(0, C.boost - dt); C.slow = Math.max(0, C.slow - dt); const vt = !go ? 0 : C.over ? 120 : C.slow ? 150 : C.boost ? 430 : 290; C.v += (vt - C.v) * Math.min(1, dt * 2.4); C.x += C.v * dt;
        const ot = !go ? 0 : C.over ? 120 : 300 + Math.max(-70, Math.min(60, (C.x - C.ox) * 0.1)); C.ov += (ot - C.ov) * Math.min(1, dt * 2); C.ox += C.ov * dt;                                   // der Bruder bleibt immer in der Nähe
        C.y += (LY[C.lane] - C.y) * Math.min(1, dt * 7); if (Math.abs(C.x - C.ox) < 260 && C.ol === C.lane) C.ol = (C.lane + (C.lane === 2 ? 2 : 1)) % 3; C.oy += (LY[C.ol] - C.oy) * Math.min(1, dt * 3);
        const base = Math.floor(C.x / 1152); tiles.forEach((i, j) => { const q = base + j; i.style.transform = `translateX(${(q * 1152 - C.x).toFixed(1)}px)` + ((q % 2 + 2) % 2 ? ' scaleX(-1)' : ''); });
        SZ.forEach(([x, e]) => { const px = x - C.x; e.style.left = px + 'px'; e.style.display = px > -200 && px < 1300 ? '' : 'none'; });
        GT.forEach((t, i) => {
          const px = t.x - C.x + 180; t.els.forEach((e) => { e.style.left = px + 'px'; e.style.display = px > -200 && px < 1300 ? '' : 'none'; });
          if (i > C.at && px < 330) { C.at = i; const e = t.els[C.lane], ok = t.o[C.lane] === t.n; e.classList.add(ok ? 'ok' : 'no'); if (window.RW) RW.done(ok); if (ok) { C.ok++; C.boost = 1.5; chime(); sfx('muenze'); } else { C.slow = 1.3; sfx('ruetteln', { v: 0.5 }); t.els[t.o.indexOf(t.n)].classList.add('ok'); } }
        });
        const nx = C.at + 1; if (go && nx < N && nx !== shown && GT[nx].x - C.x < 1100) { shown = nx; head.style.fontSize = ''; head.textContent = GT[nx].q + ' = ?'; } else if (go && nx >= N && !C.over && shown < N) { shown = N; head.textContent = '🏁'; }
        const b = C.v > 20 ? Math.sin(now / 60) * 1.4 : 0; me.style.transform = `translate(180px,${(C.y - me.H + b).toFixed(1)}px)`; me.style.zIndex = Math.round(C.y); he.style.transform = `translate(${(180 + C.ox - C.x).toFixed(1)}px,${(C.oy - he.H - b).toFixed(1)}px)`; he.style.zIndex = Math.round(C.oy); turn(me, C.x); turn(he, C.ox);
        v.querySelector('.prog .a').style.left = Math.min(100, C.x / LEN * 100) + '%'; v.querySelector('.prog .b').style.left = Math.min(100, C.ox / LEN * 100) + '%';
        if (!C.over && Math.max(C.x, C.ox) >= LEN) finish(); requestAnimationFrame(run);
      })(last);
    }
    A.X.race = async (w) => {
      const n = NPC[w]; if (n.task) return; if (!FA.kiste) { tell(w, L('Zuerst brauchst du eine Seifenkiste. Bau sie mit Papa!', 'Najpierw potrzebujesz gokarta. Zbuduj go z tatą!')); return; }
      n.task = 'fa'; A.busy(true); tell(w, w === 'dad' ? L('Auf zum Rennen! Dein Bruder wartet schon am Start.', 'Czas na wyścig! Twój brat czeka już na starcie.') : A.T.come[w]); await wait(w === 'dad' ? 2800 : 1500); kart(me, pic('fa_kiste_sie')); kart(he, 'fa_kiste_er'); await show('farv', v, start); await until(() => XO !== 'farv', 3600000); A.busy(false); n.task = null; tell(w, A.T.back[w]);
    };
    A.RC = () => RC;
  }

  /* ===================== Höhle bauen mit dem Bruder ===================== */
  if (has('fa_hoehle', 'fa_hoehle0', 'fa_hoehle_kinder', 'fa_ht1', 'fa_ht6')) {
    const v = view('fahv', '<div class="dk"></div><img class="sp1 ho"><img class="sp1 br"><img class="sp1 ki"><div class="put"></div><div class="tl"></div><div class="op"></div>');
    V.css(`
    #fahv .dk{position:absolute;inset:0;background:#160a2e;opacity:0;transition:opacity 1.6s;pointer-events:none}#fahv.dark .dk{opacity:.62}
    #fahv .ho{left:160px;bottom:40px;width:700px;opacity:0;transition:opacity .8s,filter 1.2s;filter:brightness(.72)}#fahv .ho.on{opacity:1}#fahv .ho.lit{filter:brightness(1.08) drop-shadow(0 0 26px rgba(255,210,110,.75))}
    #fahv .br{left:16px;bottom:30px;height:400px;transition:opacity .5s}#fahv .ki{left:332px;bottom:52px;width:380px;opacity:0;transition:opacity .8s}#fahv .ki.on{opacity:1}
    #fahv .put img{position:absolute;transition:all .8s ease-in-out;filter:drop-shadow(0 5px 6px rgba(20,5,30,.4))}
    #fahv .tl{position:absolute;right:14px;top:108px;width:150px;display:flex;flex-direction:column;gap:6px}#fahv .tl div{height:76px;border-radius:22px;background:#fffaf2;border:4px solid #e9b949;display:flex;align-items:center;justify-content:center;position:relative}#fahv .tl img{max-width:116px;max-height:70px}#fahv .tl .weg{opacity:0;pointer-events:none;transition:opacity .4s}
    #fahv .pan{top:104px;bottom:auto}#fahv .op{position:absolute;left:50%;top:122px;transform:translateX(-50%);display:none;gap:18px;z-index:21}#fahv .op.on{display:flex}#fahv .op b{width:130px;height:130px;border-radius:30px;background:#fffaf2;border:5px solid #f0c75e;display:flex;align-items:center;justify-content:center;font-size:74px;position:relative}#fahv .op b.ok{background:#c9f7cc;border-color:#4fbf5a}
    `);
    const PT = [   // Bild fa_ht1..6, wohin es kommt (Mitte x, Unterkante, Höhe; 0 = wird Teil der Höhle), Hinweis zum Lesen
      [1, 0, 0, 0, 'Zuerst das Dach. Es ist weich und voller Sterne.', 'Najpierw dach. Jest miękki i pełen gwiazd.'],
      [2, 420, 690, 78, 'Zum Sitzen: etwas Weiches ohne Ecken.', 'Do siedzenia: coś miękkiego bez rogów.'],
      [3, 588, 690, 78, 'Noch etwas Weiches. Es hat vier Ecken.', 'Jeszcze coś miękkiego. Ma cztery rogi.'],
      [4, 0, 0, 0, 'Viele kleine Lichter hängen an einer langen Schnur.', 'Dużo małych światełek wisi na długim sznurku.'],
      [5, 352, 716, 60, 'Dieses Licht hältst du in der Hand.', 'To światło trzymasz w ręce.'],
      [6, 700, 716, 70, 'Zum Knabbern: Zuerst war es Mais, dann hat es geknallt.', 'Do chrupania: najpierw to była kukurydza, potem strzeliła.'],
    ];
    const run = async () => {
      const on = () => XO === 'fahv', q = (s) => v.querySelector(s), ho = q('.ho'), ki = q('.ki'), tl = q('.tl'), put = q('.put'), op = q('.op'); q('.bg').src = 'img/p_fire.jpg'; q('.br').src = NPC.boy.el.im.src; q('.br').style.opacity = ''; ds(ho, 'fa_hoehle0'); ds(ki, 'fa_hoehle_kinder');
      ho.className = 'sp1 ho'; ki.className = 'sp1 ki'; v.classList.remove('dark'); tl.innerHTML = put.innerHTML = ''; op.classList.remove('on'); tl.style.display = ''; const E = {}; mix(PT).forEach((p) => { const d = $('div', '', tl), m = $('img', '', d); ds(m, 'fa_ht' + p[0]); d.dataset.n = p[0]; E[p[0]] = d; });
      for (const p of PT) {
        if (!on()) return false; sayIn(v, L(p[4], p[5]));
        await new Promise((res) => { const iv = setInterval(() => { if (!on()) { clearInterval(iv); res(); } }, 300); Object.values(E).forEach((d) => { d.onpointerdown = (e) => { e.stopPropagation(); if (d.classList.contains('weg') || tl.lock) return; if (d !== E[p[0]]) { wig(d, 'fx-no'); setTimeout(() => d.classList.remove('fx-no'), 800); sfx('ruetteln', { v: 0.3 }); return; } tl.lock = 1; clearInterval(iv); d.classList.add('weg'); sfx('stoff');
          if (p[1]) { const m = $('img', '', put), k = MAN['fa_ht' + p[0]], w = p[3] * k.w / k.h; ds(m, 'fa_ht' + p[0]); m.style.cssText = 'left:880px;top:300px;height:80px'; requestAnimationFrame(() => requestAnimationFrame(() => { m.style.left = p[1] - w / 2 + 'px'; m.style.top = p[2] - p[3] + 'px'; m.style.height = p[3] + 'px'; })); } else if (p[0] === 1) ho.classList.add('on'); else { ds(ho, 'fa_hoehle'); ho.classList.add('lit'); v.classList.add('dark'); sfx('schalter'); }
          setTimeout(() => { chime(); tl.lock = 0; res(); }, 950); }; }); });
      }
      if (!on()) return false; tl.style.display = 'none'; sayIn(v, L('Schnell hinein! Jetzt erzählen wir uns Rätsel.', 'Szybko do środka! Teraz opowiadamy sobie zagadki.')); q('.br').style.opacity = 0; put.innerHTML = ''; ki.classList.add('on'); await wait(3200);
      for (let r = 0; r < 3; r++) {
        if (!on()) return false; if (r) await wait(700); const z = RW.riddle(); if (!z) { const a = R(3, 9), b = R(3, 9); await ask(v, L('Rechne im Dunkeln:', 'Policz w ciemności:') + ` ${a} + ${b} + 10`, a + b + 10, [`${a} + ${b}`]); continue; }
        sayIn(v, z.q); op.innerHTML = ''; op.classList.add('on'); let miss = 0;
        await new Promise((res) => { const iv = setInterval(() => { if (!on()) { clearInterval(iv); res(); } }, 300); z.opts.forEach((o, i) => { const b = $('b', '', op); b.textContent = o; b.dataset.ok = i === z.ok ? 1 : 0; b.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (op.lock) return; if (i !== z.ok) { miss++; wig(b, 'fx-no'); setTimeout(() => b.classList.remove('fx-no'), 900); sfx('ruetteln', { v: 0.3 }); return; } op.lock = 1; clearInterval(iv); b.classList.add('ok'); chime(); setTimeout(() => { op.lock = 0; op.classList.remove('on'); res(); }, 1200); }); }); });
      }
      if (!on()) return false; sayIn(v, L('Das ist die beste Höhle der Welt!', 'To najlepsza baza na świecie!')); star('hoehle', 2, G.x, 300); await wait(3000); return true;
    };
    A.X.hoehle = async () => {
      const n = NPC.boy; if (n.task) return; n.task = 'fa'; A.busy(true); tell('boy', L('Au ja! Wir bauen sie im Wohnzimmer vor dem Kamin.', 'O tak! Zbudujemy ją w salonie przy kominku.')); await wait(2600);
      await show('fahv', v, () => { run().then((ok) => { if (ok) hide('fahv'); }); }); await until(() => XO !== 'fahv', 3600000); v.classList.remove('dark'); A.busy(false); n.task = null; tell('boy', A.T.back.boy);
    };
  }
})();
