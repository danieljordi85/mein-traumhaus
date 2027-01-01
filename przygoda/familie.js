'use strict';
/* Mit Mama, Papa und dem Bruder etwas unternehmen (Daniel 30.12.2026: "dieses Mädchen soll zu Mama gehen können, auf Mama drücken und dann gibt es
   verschiedene Optionen"). Ein Tipp auf Mama, Papa oder den Bruder öffnet die Auswahl. Wer mitkommt, geht sichtbar mit (extra39.js: 4 Mama, 5 Papa, 6 Bruder),
   ist so lange zu Hause nicht zu sehen und kommt am Schluss mit ihr zur Türe herein. Mama ruft nicht mehr wegen dem Bäcker (extra36.js, extra50.js).
   Gleiche Datei in abenteuer/ und przygoda/, Sprache aus <html lang>. Der Ausflug steht im Spielstand (TN.fa), ein Neustart unterwegs ist erlaubt. */
(function () {
  if (typeof NPC === 'undefined' || !NPC.mom || !NPC.mom.el || typeof TN === 'undefined' || !window.__x39 || !window.__x36 || !window.ST) return;
  const PL = document.documentElement.lang === 'pl' || /przygoda/.test(location.pathname), L = (d, p) => (PL ? p : d);
  const V = window.__vl, X39 = window.__x39, X36 = window.__x36, X31 = window.__x31, S = window.ST, FM = window.__farm, KSX = () => window.__ks;
  const WIN = typeof WINTER !== 'undefined' && WINTER, DX = typeof TDX === 'number' ? TDX : 3306, MX = DX - 190, NR = { mom: 4, dad: 5, boy: 6 };
  const $ = (t, c, p) => { const e = document.createElement(t); if (c) e.className = c; if (p) p.appendChild(e); return e; };
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), mix = (a) => a.map((v) => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map((x) => x[1]), wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const until = async (f, ms) => { const t = performance.now(); while (!f() && performance.now() - t < ms) await wait(80); return !!f(); };
  const FA = TN.fa && typeof TN.fa === 'object' ? TN.fa : (TN.fa = { w: '', k: '', car: 0, did: 0 }), keep = () => tnSave();
  const night = () => typeof NIGHT !== 'undefined' && NIGHT, ks = () => KSX(), open = (k) => !ks() || ks().open(k);
  const inHouse = () => (G.f >= 0 && G.f <= 3) || (G.f >= 8 && G.f <= 10) || (G.f >= 25 && G.f <= 31);
  const speak = (t, noch) => {   // sofort als gesprochen merken: sonst liest der Vorleser (voice.js) den gleichen Satz danach noch einmal vom Bildschirm ab. noch(): steht der Satz noch da?
    if (typeof voPlay !== 'function') return; const k = typeof voRein === 'function' ? voRein(t) : t; if (typeof voMerk === 'function') voMerk(k);
    voAfter(() => { if ((noch && !noch()) || (voLastT === k && Date.now() - voLastAt < 2500)) return; voPlay(t); }, 350);
  };
  const lvl = () => (window.RW ? RW.lv() : 2), pic = (n) => (WIN && MAN[n + '_w'] ? n + '_w' : n), src = (n) => 'img/' + pic(n) + '.webp';
  const NAME = { mom: L('Mama', 'Mama'), dad: L('Papa', 'Tata'), boy: L('Dein Bruder', 'Twój brat') };
  const tell = (w, t, h) => { npcSay(NPC[w], t, NAME[w] + (h || L(' sagt:', ' mówi:'))); speak(t); };
  const star = (key, n, x, y) => { if (typeof jobPay === 'function' && !jobPay(key)) return false; lgStar(n); fx('⭐', x, y, G.f, n); if (typeof showStars === 'function') showStars(); return true; };

  const chime = () => { V.chime(784); V.chime(1047, 0.12); };
  Object.assign(MAN, {"fk5_wk_0":{"w":265,"h":430,"box":[0,0,407,661],"ax":0.442},"fk5_wk_1":{"w":146,"h":430,"box":[0,0,225,661],"ax":0.486},"fk5_wk_2":{"w":273,"h":430,"box":[0,0,420,661],"ax":0.469},"fk5_wk_3":{"w":134,"h":430,"box":[0,0,206,661],"ax":0.488},"fk5_cf_0":{"w":147,"h":430,"box":[0,0,239,700],"ax":0.484},"fk5_cf_1":{"w":146,"h":430,"box":[0,0,238,700],"ax":0.494},"fk5_cf_2":{"w":141,"h":430,"box":[0,0,230,700],"ax":0.487},"fk5_cf_3":{"w":148,"h":430,"box":[0,0,242,700],"ax":0.494},"fk5_cb_0":{"w":155,"h":430,"box":[0,0,252,700],"ax":0.536},"fk5_cb_1":{"w":134,"h":430,"box":[0,0,218,700],"ax":0.497},"fk5_cb_2":{"w":150,"h":430,"box":[0,0,244,700],"ax":0.525},"fk5_cb_3":{"w":131,"h":430,"box":[0,0,214,700],"ax":0.498},"fk5w_wk_0":{"w":259,"h":430,"box":[0,0,400,664],"ax":0.425},"fk5w_wk_1":{"w":148,"h":430,"box":[0,0,229,664],"ax":0.472},"fk5w_wk_2":{"w":269,"h":430,"box":[0,0,415,664],"ax":0.451},"fk5w_wk_3":{"w":130,"h":430,"box":[0,0,200,664],"ax":0.472},"fk5w_cf_0":{"w":157,"h":430,"box":[0,0,256,700],"ax":0.509},"fk5w_cf_1":{"w":158,"h":430,"box":[0,0,257,700],"ax":0.504},"fk5w_cf_2":{"w":156,"h":430,"box":[0,0,254,700],"ax":0.506},"fk5w_cf_3":{"w":158,"h":430,"box":[0,0,257,700],"ax":0.499},"fk5w_cb_0":{"w":156,"h":430,"box":[0,0,253,700],"ax":0.5},"fk5w_cb_1":{"w":149,"h":430,"box":[0,0,242,700],"ax":0.5},"fk5w_cb_2":{"w":151,"h":430,"box":[0,0,245,700],"ax":0.5},"fk5w_cb_3":{"w":146,"h":430,"box":[0,0,237,700],"ax":0.498},"fk6_cf_0":{"w":143,"h":430,"box":[0,0,233,700],"ax":0.487},"fk6_cf_1":{"w":141,"h":430,"box":[0,0,230,700],"ax":0.507},"fk6_cf_2":{"w":146,"h":430,"box":[0,0,237,700],"ax":0.503},"fk6_cf_3":{"w":136,"h":430,"box":[0,0,222,700],"ax":0.498},"fk6_cb_0":{"w":144,"h":430,"box":[0,0,235,700],"ax":0.522},"fk6_cb_1":{"w":129,"h":430,"box":[0,0,210,700],"ax":0.498},"fk6_cb_2":{"w":146,"h":430,"box":[0,0,238,700],"ax":0.52},"fk6_cb_3":{"w":129,"h":430,"box":[0,0,210,700],"ax":0.498},"fk6w_wk_0":{"w":226,"h":430,"box":[0,0,355,675],"ax":0.436},"fk6w_wk_1":{"w":119,"h":430,"box":[0,0,187,675],"ax":0.534},"fk6w_wk_2":{"w":233,"h":430,"box":[0,0,366,675],"ax":0.452},"fk6w_wk_3":{"w":118,"h":430,"box":[0,0,186,675],"ax":0.538},"fk6w_cf_0":{"w":136,"h":430,"box":[0,0,221,700],"ax":0.497},"fk6w_cf_1":{"w":136,"h":430,"box":[0,0,221,700],"ax":0.502},"fk6w_cf_2":{"w":135,"h":430,"box":[0,0,220,700],"ax":0.497},"fk6w_cf_3":{"w":135,"h":430,"box":[0,0,219,700],"ax":0.493},"fk6w_cb_0":{"w":150,"h":430,"box":[0,0,244,700],"ax":0.512},"fk6w_cb_1":{"w":143,"h":430,"box":[0,0,233,700],"ax":0.502},"fk6w_cb_2":{"w":149,"h":430,"box":[0,0,242,700],"ax":0.51},"fk6w_cb_3":{"w":143,"h":430,"box":[0,0,233,700],"ax":0.502},"fk6_sit":{"w":201,"h":430,"box":[0,0,420,900]},"fk6w_sit":{"w":217,"h":430,"box":[0,0,455,900]},"fk6_wk_0":{"w":251,"h":430,"box":[0,0,275,471],"ax":0.487},"fk6_wk_1":{"w":138,"h":430,"box":[0,0,151,471],"ax":0.483},"fk6_wk_2":{"w":256,"h":430,"box":[0,0,280,471],"ax":0.483},"fk6_wk_3":{"w":129,"h":430,"box":[0,0,141,471],"ax":0.436},"fa_auto_mama":{"w":470,"h":198,"box":[0,0,1100,463]},"fa_auto_papa":{"w":470,"h":197,"box":[0,0,1100,462]},"fa_land":{"w":1152,"h":768,"box":[0,0,1536,1024]},"fa_land_w":{"w":1152,"h":768,"box":[0,0,1536,1024]},"fa_b1":{"w":270,"h":660,"box":[0,0,270,660]},"fa_b2":{"w":169,"h":660,"box":[0,0,169,660]},"fa_b3":{"w":197,"h":660,"box":[0,0,197,660]},"fa_b4":{"w":286,"h":660,"box":[0,0,286,660]},"fa_b5":{"w":236,"h":660,"box":[0,0,236,660]},"fa_b6":{"w":192,"h":660,"box":[0,0,192,660]},"fa_b7":{"w":216,"h":660,"box":[0,0,216,660]},"fa_b8":{"w":190,"h":660,"box":[0,0,190,660]},"fa_bahn":{"w":1152,"h":768,"box":[0,0,1536,1024]},"fa_bahn_w":{"w":1152,"h":768,"box":[0,0,1536,1024]},"fa_hoehle":{"w":1300,"h":655,"box":[0,0,1300,655]},"fa_hoehle0":{"w":1300,"h":655,"box":[0,0,1300,655]},"fa_hoehle_kinder":{"w":900,"h":586,"box":[0,0,900,586]},"fa_ht1":{"w":260,"h":202,"box":[0,0,260,202]},"fa_ht2":{"w":260,"h":259,"box":[0,0,260,259]},"fa_ht3":{"w":260,"h":251,"box":[0,0,260,251]},"fa_ht4":{"w":260,"h":245,"box":[0,0,260,245]},"fa_ht5":{"w":260,"h":228,"box":[0,0,260,228]},"fa_ht6":{"w":260,"h":229,"box":[0,0,260,229]},"fa_kiste1":{"w":476,"h":72,"box":[0,0,476,72]},"fa_kiste2":{"w":476,"h":264,"box":[0,0,476,264]},"fa_kiste3":{"w":476,"h":426,"box":[0,0,476,426]},"fa_kiste_er":{"w":820,"h":580,"box":[0,0,820,580]},"fa_kiste_sie":{"w":900,"h":624,"box":[0,0,900,624]},"fa_kiste_sie_w":{"w":900,"h":627,"box":[0,0,900,627]},"fa_laden":{"w":1152,"h":768,"box":[0,0,1536,1024]},"fa_m1":{"w":305,"h":860,"box":[0,0,305,860]},"fa_m2":{"w":308,"h":860,"box":[0,0,308,860]},"fa_m3":{"w":305,"h":860,"box":[0,0,305,860]},"fa_m4":{"w":306,"h":860,"box":[0,0,306,860]},"fa_m5":{"w":303,"h":860,"box":[0,0,303,860]},"fa_m6":{"w":309,"h":860,"box":[0,0,309,860]},"fa_m7":{"w":312,"h":860,"box":[0,0,312,860]},"fa_m8":{"w":305,"h":860,"box":[0,0,305,860]},"fa_rad1":{"w":293,"h":300,"box":[0,0,293,300]},"fa_rad2":{"w":181,"h":300,"box":[0,0,181,300]},"fa_rad3":{"w":286,"h":300,"box":[0,0,286,300]},"fa_rad4":{"w":299,"h":300,"box":[0,0,299,300]},"fa_tf1":{"w":220,"h":235,"box":[0,0,220,235]},"fa_tf2":{"w":220,"h":233,"box":[0,0,220,233]},"fa_tf3":{"w":220,"h":233,"box":[0,0,220,233]},"fa_tf4":{"w":220,"h":237,"box":[0,0,220,237]},"fa_tf5":{"w":220,"h":236,"box":[0,0,220,236]},"fa_tf6":{"w":220,"h":236,"box":[0,0,220,236]},"fa_tor":{"w":420,"h":302,"box":[0,0,420,302]},"fa_brett":{"w":110,"h":42,"box":[0,0,110,42]}});   /* Bilder: Papa (fk5) und Bruder (fk6) draussen, Autos, Landschaft */
  const T = {
    ask: L('Was machen wir zusammen?', 'Co robimy razem?'),
    come: { mom: L('Schön, ich komme mit.', 'Dobrze, idę z tobą.'), dad: L('Super Idee! Ich komme mit.', 'Świetny pomysł! Idę z tobą.'), boy: L('Au ja! Los geht es!', 'O tak! Ruszamy!') },
    back: { mom: L('Das war schön mit dir!', 'Miło było z tobą!'), dad: L('Das machen wir bald wieder!', 'Niedługo zrobimy to znowu!'), boy: L('Das hat Spass gemacht!', 'Ale było fajnie!') },
    bag: L('Danke für deine Hilfe! Die Tasche kommt jetzt in den Kühlschrank.', 'Dziękuję za pomoc! Teraz rozpakuj torbę do lodówki.'),
    full: L('Die Tasche ist noch voll. Räum sie zuerst in den Kühlschrank.', 'Torba jest jeszcze pełna. Najpierw rozpakuj ją do lodówki.'),
    pyj: L('Du hast noch den Pyjama an. Zieh dich zuerst um!', 'Masz jeszcze piżamę. Najpierw się przebierz!'),
    home: L('Möchtet ihr nach Hause fahren?', 'Chcecie jechać do domu?'),
  };

  /* ===================== Auswahl ===================== */
  V.css(`
  .fa-menu{position:absolute;inset:0;z-index:89;background:rgba(60,20,70,.34);opacity:0;pointer-events:none;transition:opacity .25s}
  .fa-menu.on{opacity:1;pointer-events:auto}
  .fa-who{position:absolute;left:26px;bottom:14px;height:560px;filter:drop-shadow(0 8px 14px rgba(60,20,60,.35))}
  .fa-box{position:absolute;left:292px;right:26px;top:50%;transform:translateY(-50%) scale(.92);transition:transform .25s;background:#fffaf2;border:5px solid #f0c75e;border-radius:34px;padding:20px 20px 24px;box-shadow:0 12px 34px rgba(80,20,70,.4)}
  .fa-menu.on .fa-box{transform:translateY(-50%)}
  .fa-due{margin:0 0 14px;padding:10px 18px;border-radius:22px;background:#ffeef6;border:3px solid #f6b3d3;font-size:25px;font-weight:700;color:#7a1f5c;line-height:1.2}
  .fa-q{font-size:32px;font-weight:800;color:#7a1f5c;text-align:center;margin:0 0 16px}
  .fa-cards{display:flex;flex-wrap:wrap;gap:16px;justify-content:center}
  .fa-card{position:relative;width:196px;height:178px;border-radius:26px;border:4px solid #e9b949;background:#fff8e2;box-shadow:0 6px 16px rgba(80,20,70,.22);overflow:hidden}
  .fa-card:active{transform:translateY(3px)}
  .fa-card img{position:absolute;left:8%;top:5%;width:84%;height:62%;object-fit:contain}
  .fa-card img.f{left:0;top:0;width:100%;height:68%;object-fit:cover}
  .fa-card b{position:absolute;left:6px;right:6px;bottom:0;height:54px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:21px;line-height:1.05;color:#7a1e55;font-weight:800}
  .fa-menu .cbtn{position:absolute;right:26px;top:14px}
  .fa-chip{position:absolute;left:50%;top:70px;transform:translate(-50%,-10px);z-index:46;width:max-content;max-width:600px;display:flex;align-items:center;gap:14px;padding:10px 14px 10px 20px;border-radius:28px;background:#fffaf2;border:4px solid #f0c75e;box-shadow:0 8px 20px rgba(60,20,60,.3);font-size:25px;font-weight:700;color:#5b2a4a;line-height:1.2;opacity:0;pointer-events:none;transition:opacity .3s,transform .3s}
  .fa-chip.on{opacity:1;transform:translate(-50%,0);pointer-events:auto}
  .fa-chip .h{flex:0 0 54px;height:54px;border-radius:18px;background:linear-gradient(#fff3b8,#ffd24a);display:flex;align-items:center;justify-content:center;font-size:30px}
  .fa-chip .x{flex:0 0 40px;height:40px;border-radius:14px;background:#f1e6ee;display:flex;align-items:center;justify-content:center;font-size:20px;color:#7a1f5c}
  .fa-chip.no{animation:wdno .4s}
  `);
  const mv = $('div', 'fa-menu', stage); mv.innerHTML = '<img class="fa-who"><div class="fa-box"><div class="fa-due"></div><div class="fa-q"></div><div class="fa-cards"></div></div><div class="cbtn fa-x"><span>✕</span><small>' + L('Zurück', 'Wróć') + '</small></div>';
  let mOpen = false, mT = 0;
  const mClose = () => { if (!mOpen) return; mOpen = false; mv.classList.remove('on'); };
  mv.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (performance.now() - mT > 450 && (e.target === mv || e.target.closest('.fa-x'))) mClose(); });
  { const A = window.__x41, o0 = A && A.open; if (o0) A.open = () => mOpen || o0(); }        /* solange die Auswahl offen ist, ruft Mama nicht dazwischen */

  // [Schlüssel, Bild, Text, geht es gerade?, was dann passiert]
  const OPT = {
    mom: [
      ['shop', 'tn_h_shop', L('Einkaufen', 'Zakupy'), () => open('street'), () => (TN.shop && TN.shop.bag ? tell('mom', T.full) : trip('mom', 'shop'))],
      ['bak', 'tn_h_bakery', L('Zum Bäcker', 'Do piekarni'), () => true, () => baker()],
      ['farm', 'fm_h', L('Zu Opa und Oma', 'Do babci i dziadka'), () => !!FM, () => trip('mom', 'farm', 1)],
      ['mode', 'fa_laden', L('Kleider kaufen', 'Kupić ubrania'), () => !!X.mode, () => X.mode()],
      ['cook', 'stove', L('Zusammen backen', 'Razem piec'), () => !!SPR.stove, () => cookWith()],
      ['wish', '', L('Mama helfen', 'Pomóc mamie'), () => true, () => wish('mom')],
    ],
    dad: [
      ['park', 'tn_pgate', L('In den Park', 'Do parku'), () => !!X31, () => trip('dad', 'park', 1)],
      ['farm', 'fm_h', L('Zu Opa und Oma', 'Do babci i dziadka'), () => !!FM, () => trip('dad', 'farm', 1)],
      ['kiste', 'fa_kiste3', L('Seifenkiste bauen', 'Budować gokart'), () => !!X.kiste, () => X.kiste()],
      ['race', 'fa_kiste_sie', L('Rennen fahren', 'Wyścig'), () => !!X.race, () => X.race('dad')],
      ['wish', '', L('Papa helfen', 'Pomóc tacie'), () => true, () => wish('dad')],
    ],
    boy: [
      ['park', 'tn_pgate', L('In den Park', 'Do parku'), () => !!X31 && open('street'), () => trip('boy', 'park')],
      ['hide', '', L('Verstecken spielen', 'Zabawa w chowanego'), () => true, () => hideStart()],
      ['hoehle', 'fa_hoehle', L('Eine Höhle bauen', 'Zbudować bazę'), () => !!X.hoehle, () => X.hoehle()],
      ['race', 'fa_kiste_sie', L('Rennen fahren', 'Wyścig'), () => !!X.race, () => X.race('boy')],
      ['toys', 'toybox', L('Paare suchen', 'Szukać par'), () => !!SPR.toybox && NPC.boy.f === 2, () => toysWith()],
      ['wish', '', L('Etwas für ihn tun', 'Zrobić coś dla niego'), () => true, () => wish('boy')],
    ],
  };
  const X = {};                                                          // was mit den bestellten Bildern dazukommt
  const cardPic = (k, n, w) => {
    if (k === 'farm') return ['img/fm_bg0' + (WIN ? '_w' : '') + '.jpg', 1]; if (k === 'mode') return ['img/fa_laden.jpg', 1];
    if (k === 'hide') return ['img/teepee.webp', 0]; if (k === 'wish') return ({ cook: 'x_cake_pink', aqua: 'aquarium', drawer: 'dresser', teeth: 'sink_bath', books: 'bookshelf', fridge: 'fridge', wash: 'washer', piano: 'piano', toys: 'toybox', logic: 'treehouse', learn: 'desk' }[NPC[w].q[NPC[w].i % NPC[w].q.length][1]] || 'teddy').replace(/^/, 'img/').concat('.webp').split('|').concat(0);
    return [src(n), 0];
  };
  const npc1 = ACT.npc;                                                  // die kleinen Wünsche und Mamas Tagesruf von früher
  const wish = (w) => { const n = NPC[w], x = n.x; npc5(x, n.el); };
  const npc5 = (x, el) => {                                              // der kleine Wunsch zum Lesen (extra5.js), ohne Umweg über Mamas Tagesruf
    const k = el.dataset.npc, n = NPC[k], q = n.q[n.i % n.q.length];
    n.on = true; QS[k] = { i: n.i, on: true }; qSave(); n.bub.textContent = q[2]; npcSay(n, q[0], n.name + L(' fragt:', ' pyta:')); setTimeout(() => voPlay(q[0]), 350); tone(784, 0.1, 'sine', 0.07); tone(988, 0.14, 'sine', 0.07, 0.11);
  };
  function menu(w) {
    const n = NPC[w], K = ks(), inv = w === 'mom' && K ? K.inv() : null, due = w === 'mom' && !inv && X36.mine() && X36.DY.ph !== 1;
    const list = X36.DY.ph === 1 && X36.DY.q && w === 'mom';
    if (list && X36.complete()) { X36.tell(); return; }                  // sie bringt die Sachen vom Bäcker: zuerst nimmt Mama sie
    const dt = inv ? inv.ic + ' ' + inv.text : due ? X36.IC[X36.DY.ph] + ' ' + X36.SAY[X36.DY.ph] : '', de = mv.querySelector('.fa-due'); de.textContent = dt; de.style.display = dt ? '' : 'none';
    mv.querySelector('.fa-who').src = n.el.im.src; mv.querySelector('.fa-q').textContent = T.ask;
    const cs = mv.querySelector('.fa-cards'); cs.innerHTML = '';
    let L_ = OPT[w].filter((o) => o[3]()); if (inv && K.KS.st === 3) L_ = [['school', 'tn_h_school', L('Zur Schule', 'Do szkoły'), 0, () => ACT.town(DX)]].concat(L_).filter((o) => o[0] !== 'shop').slice(0, 6);
    L_.forEach((o) => {
      const c = $('div', 'fa-card', cs), [s, f] = cardPic(o[0], o[1], w); c.dataset.k = o[0]; c.innerHTML = `<img class="${f ? 'f' : ''}" src="${s}"><b>${o[2]}</b>`;
      c.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (!mOpen || performance.now() - mT < 450) return; mClose(); tone(880, 0.1, 'sine', 0.07); o[4](); });
    });
    if (due) { X36.DY.heard = X36.DY.ph; X36.DY.cl = X36.DY.ph; X36.CALM.mark(); keep(); }
    mOpen = true; mT = performance.now(); mv.classList.add('on'); tone(784, 0.1, 'sine', 0.07); tone(988, 0.14, 'sine', 0.07, 0.11);
    speak(inv ? inv.text : due ? X36.SAY[X36.DY.ph] : T.ask);
  }
  ACT.npc = (x, el) => {
    const w = el.dataset.npc, n = NPC[w]; if (!n || !OPT[w] || night() || n.task || SK || BUSY) return npc1(x, el);
    walkTo(x - 150, 690, () => { G.face = 1; if (n.task || night() || SK || BUSY || (typeof XO !== 'undefined' && XO)) return; menu(w); });
  };

  /* ===================== Ausflug: los, unterwegs, wieder heim ===================== */
  const on = () => !!FA.w;
  let BUSY = false, homeN = 0;                                           // BUSY: sie gehen gerade los
  const dressed = () => { if (OUT !== '0') return true; lgToast(T.pyj, 4200); speak(T.pyj); fx('👗', G.x, G.y - 260, G.f, 2); return false; };
  // beide gehen zur Haustüre oder zum Lift. Ist es weit (Papa im Garten), gehen sie ein Stück, dann blendet das Bild über
  async function walkOut(w) {
    const n = NPC[w], up = n.f === 2, gx = up ? LIFTX - 40 : DX, nx = up ? LIFTX + 90 : MX, d = Math.max(Math.abs(G.x - gx), Math.abs(n.x - nx)), dir = gx > n.x ? 1 : -1;
    n.task = 'fa'; n.el.style.pointerEvents = 'none'; const far = d > 2300, a = far ? n.x + dir * 560 : nx, b = far ? G.x + dir * 560 : gx;
    npcGo(w, a, 330); walkTo(b, 676); G.busy = true;
    await until(() => Math.abs(G.x - b) < 12 && (n.go == null || Math.abs(n.x - a) < 160), 9000);
    if (up && !far) { const fl = floors[2]; fl.liftOpen.classList.add('on'); if (typeof ding === 'function') ding(); await wait(650); setTimeout(() => fl.liftOpen.classList.remove('on'), 1500); } else G.face = -1;
    G.busy = false;
  }
  const gone = (w) => { const n = NPC[w]; n.go = null; n.cb = null; n.el.classList.remove('walking'); n.task = 'fa'; npcShow(n, false); };
  async function trip(w, k, car) {
    if (on() || BUSY || !dressed()) return; const n = NPC[w]; BUSY = true;
    tell(w, T.come[w]); await wait(1300); await walkOut(w);
    FA.w = w; FA.k = k; FA.car = car ? 1 : 0; FA.did = 0; keep(); homeN = 0;
    if (car) { await drive(w, k); arrive(k); } else window.stEnter();
    setTimeout(() => gone(w), 480); await wait(1200); BUSY = false;
  }
  function arrive(k) { if (k === 'farm') FM.arrive(); else tnGo(12, 262, () => { G.face = 1; }); }
  function baker() {
    const K = ks();
    if (K && !K.off() && K.KS.st < 2) { if (K.KS.st === 0) K.set(1); ACT.town(DX); return; }      // das erste Mal: Mama begleitet sie und gibt ihr den Hausschlüssel (extra50.js)
    if (!dressed()) return; X36.baker(); trip('mom', 'bak');
  }
  function end(home) {                                                   // wieder zu Hause: sie kommen zusammen herein
    const w = FA.w, k = FA.k, n = NPC[w]; FA.w = ''; FA.k = ''; FA.car = 0; keep(); if (X39.K.n > 3) X39.leave(); offSpy();
    n.go = null; n.el.style.pointerEvents = ''; const door = home && G.f === 0 && Math.abs(G.x - DX) < 900;
    const rest = () => { if (n.f !== n.f0) npcFloor(n, n.f0); npcPut(n, n.home); npcShow(n, true); n.task = null; };
    if (!door) { rest(); return; }
    if (n.f !== 0) npcFloor(n, 0); npcPut(n, G.x < MX + 60 ? DX + 60 : MX); npcShow(n, true); n.el.style.pointerEvents = 'none';
    if (k === 'bak' && X36.complete()) X36.tell(); else tell(w, k === 'shop' && TN.shop && TN.shop.bag ? T.bag : T.back[w]);
    setTimeout(() => {
      n.el.style.pointerEvents = ''; n.task = 'back';
      if (n.f0 !== 0) npcGo(w, LIFTX, 150, () => { npcFloor(n, n.f0); npcPut(n, LIFTX); npcGo(w, n.home, 120, () => { n.task = null; }); }); else npcGo(w, n.home, 130, () => { n.task = null; });
    }, 3600);
  }
  // Mit dem Auto gekommen: durchs Parktor, beim Schild auf dem Hof und mit dem Haus-Knopf fahren sie auch wieder mit dem Auto heim
  setInterval(() => { if (typeof sayEl === 'undefined' || !sayEl) return; ['mom', 'dad', 'boy'].forEach((k) => { const n = NPC[k]; if (n.task === 'fa' && n.go != null && sayEl.parentNode === floors[n.f] && Math.abs(parseFloat(sayEl.style.left) - n.x) < 60) sayEl.style.left = n.x + 'px'; }); }, 50);   /* die Sprechblase geht mit */
  setTimeout(() => ['mom', 'dad', 'boy'].forEach((k) => { if (!NPC[k].wf.length) nwFrames(NPC[k], k); }), 4000);   /* die Lauf-Bilder (auch die Winterkleider) sind da, bevor jemand losgeht */
  const st0 = window.stEnter;
  window.stEnter = function () {
    if (!(on() && FA.car && (G.f === 12 || G.f === 22))) return st0.apply(this, arguments);
    const w = FA.w; if (BUSY) return; BUSY = true; if (X31 && X31.drop) X31.drop();
    drive(w, 'home').then(() => { tnGo(0, DX, () => { G.face = -1; }); setTimeout(() => { BUSY = false; }, 700); });
  };
  if (FM) { const b0 = ACT.fmbus; ACT.fmbus = (x, el) => {
    if (!(on() && FA.car)) return b0(x, el);
    walkTo(128, 664, () => { if (G.busy || Math.abs(G.x - 128) > 40) return; if (FM.homeWhy()) { FM.homeGo(); return; } window.__x41.ask({ pic: '🚗', q: T.home, yes: ['🚗', L('Ja', 'Tak')], no: ['✕', L('Nein', 'Nie')], ms: 12000, then: (v) => { if (v && G.f === 22) window.stEnter(); } }); });
  }; }
  setInterval(() => {
    if (!on()) return; const w = FA.w, n = NPC[w]; if (!n || !NR[w]) { FA.w = ''; return; }
    if (BUSY || G.busy || XO) return;
    if (inHouse()) { if (++homeN >= 2) end(true); return; } homeN = 0;
    if (n.task !== 'fa' || n.el.style.opacity !== '0') gone(w);
    if (!X39.K.n && [6, 7, 11, 12, 13, 14, 15, 16, 17, 18, 22].includes(G.f)) X39.join(NR[w]);
    if (!FA.did && ((FA.k === 'park' && G.f === 12) || (FA.k === 'farm' && G.f === 22))) { FA.did = 1; keep(); }
    spyTick();
  }, 500);
  const goal = () => (!on() || FA.car ? null : FA.k === 'shop' ? (TN.shop && TN.shop.bag ? 'home' : 'shop') : FA.k === 'park' ? (FA.did ? 'home' : 'park') : null);

  /* ===================== Autofahrt: Tiere auf der Wiese zählen ===================== */
  const dv = xView('fadv', '<div class="fd-w"></div><div class="fd-car"><img></div><div class="fd-say"></div><div class="fd-q"><div class="fd-t"></div><div class="fd-p"></div></div>');
  V.css(`
  #fadv{background:#bfe3ff;overflow:hidden}#fadv .xv-stars{display:none}
  #fadv .fd-w{position:absolute;left:0;top:0;height:768px;width:0;will-change:transform}
  #fadv .fd-w>.g{position:absolute;top:0;width:1153px;height:768px}
  #fadv .fd-a{position:absolute;transform-origin:50% 100%}
  #fadv .fd-car{position:absolute;left:230px;bottom:40px;width:500px;z-index:3}#fadv .fd-car>img{display:block;width:100%}
  #fadv .fd-car::before{content:'';position:absolute;left:5%;right:3%;bottom:-9px;height:26px;border-radius:50%;background:radial-gradient(closest-side,rgba(20,18,30,.55),rgba(20,18,30,0));z-index:-1}
  #fadv .fd-wh{position:absolute}#fadv .fd-wh i{display:block;width:100%;height:100%;border-radius:50%;background-repeat:no-repeat;will-change:transform}
  #fadv .fd-say{position:absolute;left:50%;top:74px;transform:translateX(-50%);max-width:760px;padding:14px 26px;border-radius:26px;background:#fffaf2;border:4px solid #f0c75e;font-size:30px;font-weight:800;color:#7a1f5c;text-align:center;box-shadow:0 8px 20px rgba(60,20,60,.25)}
  #fadv .fd-q{position:absolute;left:112px;right:112px;top:60px;padding:18px 24px 20px;border-radius:32px;background:#fffaf2;border:5px solid #f0c75e;box-shadow:0 10px 26px rgba(60,20,60,.3);display:none}
  #fadv .fd-q.on{display:block}#fadv .fd-t{font-size:30px;font-weight:800;color:#7a1f5c;text-align:center;margin-bottom:14px;line-height:1.25}
  #fadv .fd-t img{height:46px;vertical-align:-12px;margin:0 4px}#fadv .fd-p{position:relative;height:150px}
  `);
  const ANI = { cow: { im: 'fm_cowside', h: 132, d: 'Kühe', p: 'krowy' }, sheep: { im: 'fm_sheep', h: 92, d: 'Schafe', p: 'owce' }, goat: { im: 'fm_goat', h: 96, d: 'Ziegen', p: 'kozy' } };
  const CARN = (w) => 'fa_auto_' + (w === 'mom' ? 'mama' : 'papa');
  let DR = null;
  function drive(w, k) {
    return new Promise((res) => {
      const home = k === 'home', plain = home || k === 'stadt', land = MAN.fa_land ? pic('fa_land') : 'fm_bg3' + (WIN ? '_w' : ''), W = dv.querySelector('.fd-w'), say = dv.querySelector('.fd-say'), qb = dv.querySelector('.fd-q'), car = dv.querySelector('.fd-car');
      const l = lvl(), two = mix(['cow', 'sheep', 'goat']).slice(0, 2), mx = l <= 2 ? 7 : 9, a = R(3, mx), b = R(4, mx), typ = l <= 2 ? 0 : R(0, 2);   // 0 zusammen, 1 wie viele mehr, 2 Beine
      const A = ANI[two[0]], B = ANI[two[1]], nm = (o) => L(o.d, o.p), pi = (o) => `<img src="img/${o.im}.webp">`;
      const big = a >= b ? [A, a, B, b] : [B, b, A, a], same = a === b, t = typ === 1 && same ? 0 : typ;
      const Q = t === 0 ? { q: L('Wie viele Tiere hast du gesehen?', 'Ile zwierząt było razem?') + `<br>${pi(A)} + ${pi(B)}`, num: a + b, help: [`${a} + ${b}`] }
        : t === 1 ? { q: L(`Wie viele ${nm(big[0])} waren es mehr als ${nm(big[2])}?`, 'O ile więcej?') + `<br>${pi(big[0])} − ${pi(big[2])}`, num: big[1] - big[3], help: [`${big[1]} − ${big[3]}`] }
          : { q: L(`Wie viele Beine haben alle ${nm(A)} zusammen?`, 'Ile nóg mają razem?') + `<br>${pi(A)}`, num: a * 4, help: [`${a} · 4`, Array(a).fill(4).join(' + ')] };
      const say1 = home ? L('Wir fahren nach Hause.', 'Jedziemy do domu.') : plain ? L('Wir fahren in die Stadt.', 'Jedziemy do miasta.') : L('Zähle die Tiere auf der Wiese!', 'Policz zwierzęta na łące!');
      W.innerHTML = ''; qb.classList.remove('on'); say.textContent = say1; say.style.display = '';
      const tiles = [0, 1, 2].map(() => { const i = $('img', 'g', W); i.src = 'img/' + land + '.jpg'; return i; });
      const cn = MAN[CARN(w)] ? CARN(w) : pic('tn_car_dad'), cm = MAN[cn]; car.firstChild.src = 'img/' + cn + '.webp'; car.style.transform = home ? 'scaleX(-1)' : ''; const wh = wheels(cn, car);
      let x = 0, v = 0, last = performance.now(), asked = false, dead = false, AN = [], endX = 1e9, gen = 0;
      const put = () => {                                                // die Herden stehen weiter vorne an der Strasse, Gruppe nach Gruppe
        AN.forEach((e) => e.remove()); AN = []; let px = x + 1180;
        [[A, a], [B, b]].forEach(([o, n]) => { for (let i = 0; i < n; i++) { const e = $('img', 'fd-a', W), row = i % 2, h = o.h * (row ? 1 : 0.82); e.src = 'img/' + o.im + '.webp'; e.style.height = h + 'px'; e.style.left = px + 'px'; e.style.top = (row ? 508 : 436) - h + R(-8, 8) + 'px'; e.style.zIndex = row + 1; if (R(0, 1)) e.style.transform = 'scaleX(-1)'; px += R(98, 124); AN.push(e); } px += 200; });
        endX = px - 250;
      };
      XO = 'fadrive'; dv.classList.add('on'); sfx('autotuer'); const eng = sfxLoop('motor', { v: 0.5, f: 0.4 }); speak(say1); if (!plain) setTimeout(() => { if (!dead) put(); }, 900);
      const fin = () => { if (dead) return; dead = true; DR = null; if (eng) eng.stop(0.8); sfx('autotuer', { w: 0.2 }); fade.classList.add('on'); setTimeout(() => { XO = null; dv.classList.remove('on'); qb.classList.remove('on'); fade.classList.remove('on'); res(); }, 480); };
      const ask = () => {
        asked = true; say.style.display = 'none'; qb.classList.add('on'); qb.querySelector('.fd-t').innerHTML = Q.q; speak(Q.q.replace(/<.*/, ''));
        RW.pad(qb.querySelector('.fd-p'), { num: Q.num, help: Q.help }, () => { if (typeof jobPay === 'function' && jobPay('auto')) lgStar(1); chime(); fx('⭐', 0, 0, G.f, 0); setTimeout(fin, 1300); }, () => {
          const g = ++gen; setTimeout(() => { if (dead || g !== gen) return; qb.classList.remove('on'); say.textContent = L('Schau noch einmal genau hin!', 'Popatrz jeszcze raz!'); say.style.display = ''; put(); asked = false; Q.again = 1; }, 2600);   /* falsch: die Herden kommen noch einmal */
        });
      };
      DR = { fin, Q, state: () => ({ x, asked, a, b, t }) };
      (function run(now) {
        if (dead) return; const dt = Math.min(0.05, (now - last) / 1000); last = now; v += ((asked ? 170 : 300) - v) * Math.min(1, dt * 1.4); x += v * dt;
        W.style.transform = `translateX(${home ? x : -x}px)`;
        const base = home ? -Math.ceil(x / 1152) : Math.floor(x / 1152); tiles.forEach((i, j) => { const q = base + j; i.style.left = q * 1152 + 'px'; i.style.transform = (q % 2 + 2) % 2 ? 'scaleX(-1)' : ''; });
        wh.forEach((e) => { e.style.transform = `rotate(${(x / 40 * 57.3 % 360).toFixed(1)}deg)`; });
        car.style.marginBottom = Math.sin(now / 170) * 1.6 + 'px';
        if (plain ? x > 1150 : !asked && x > endX) { if (plain) { fin(); return; } ask(); }
        requestAnimationFrame(run);
      })(last);
    });
  }
  /* die Räder drehen sich: ein runder Ausschnitt aus dem Auto-Bild liegt genau auf jeder Felge (Mitte x, Mitte y, Radius in Anteilen der Bildbreite, Höhe : Breite) */
  const WHL = {'fa_auto_mama': [[0.2086, 0.3355, 0.0605, 1.023], [0.8118, 0.3355, 0.061, 1.015]], 'fa_auto_papa': [[0.2032, 0.3341, 0.0615, 1.015], [0.8114, 0.3336, 0.0615, 1.023]]};
  function wheels(n, car) {
    car.querySelectorAll('.fd-wh').forEach((e) => e.remove()); const cw = 500, m = MAN[n];
    return (WHL[n] || []).map(([x, y, r, q]) => {
      const b = $('div', 'fd-wh', car), i = $('i', '', b), R0 = r * cw; b.style.cssText = `left:${x * cw - R0}px;top:${y * cw - R0}px;width:${2 * R0}px;height:${2 * R0}px;transform:scaleY(${q})`;
      i.style.cssText = `background-image:url(img/${n}.webp);background-size:${cw}px ${cw * m.h / m.w / q}px;background-position:${R0 - x * cw}px ${R0 - y * cw / q}px`; return i;
    });
  }
  dv.querySelector('.xv-x').addEventListener('pointerdown', (e) => { e.stopImmediatePropagation(); if (DR) DR.fin(); }, true);

  /* ===================== Zusammen backen, Paare suchen ===================== */
  async function beside(w, x, run, busy) {                               // jemand geht mit zu einem Ding im gleichen Stock, wartet dort und geht nachher heim
    const n = NPC[w]; if (n.task) return; n.task = 'fa'; tell(w, T.come[w]); await wait(1100); npcGo(w, x, 300); run(); const ok = await until(busy, 14000); if (ok) while (busy()) await wait(400);
    await wait(700); n.task = 'back'; npcGo(w, n.home, 120, () => { n.task = null; });
  }
  const cookWith = () => { const s = SPR.stove[0]; beside('mom', +s.dataset.x + 215, () => ACT.use(+s.dataset.x, s), () => !!CK); };
  const toysWith = () => { const s = SPR.toybox[0]; beside('boy', +s.dataset.x + 190, () => ACT.toys(+s.dataset.x, s), () => !!TY); };

  /* ===================== Verstecken im Haus ===================== */
  let SK = null;
  // Stock, Ding, Mitte des Jungen neben der Mitte des Dings, Oberkante seines Kopfes, bis wohin man ihn sieht (Unterkante), Rätsel
  const SPOT = [
    [0, 'sofa', 60, 334, 570, 'Hier sitzt am Abend die ganze Familie.', 'Tu wieczorem siedzi cała rodzina.'],
    [0, 'armchair', -40, 292, 560, 'Es hat zwei Arme, aber keine Hände. Ich bin dahinter.', 'Ma dwa ramiona, ale nie ma rąk. Jestem z tyłu.'],
    [0, 'fridge', -76, 276, 626, 'Drinnen ist immer Winter, auch im Sommer. Ich stehe daneben.', 'W środku zawsze jest zima, nawet latem. Stoję obok.'],
    [0, 'doghouse', 40, 356, 620, 'Hier wohnt jemand mit vier Pfoten.', 'Tu mieszka ktoś, kto ma cztery łapy.'],
    [1, 'bed_canopy', 160, 330, 622, 'Hier träumst du jede Nacht.', 'Tutaj śnisz każdej nocy.'],
    [1, 'wardrobe', 128, 282, 632, 'Hier hängen Röcke, Hosen und Kleider.', 'Tu wiszą spódnice, spodnie i sukienki.'],
    [1, 'bathtub', 62, 366, 560, 'Zuerst kommt Wasser hinein, dann Schaum, dann du.', 'Najpierw wlewasz wodę, potem pianę, a potem wchodzisz ty.'],
    [1, 'washer', 52, 284, 634, 'Hier drehen sich deine Socken im Kreis.', 'Tutaj twoje skarpetki kręcą się w kółko.'],
    [2, 'toybox', 0, 392, 600, 'Teddys und Puppen schlafen hier unter einem Deckel.', 'Misie i lalki śpią tu pod wieczkiem.'],
    [2, 'teepee', 118, 300, 636, 'Es ist ein Haus aus Stoff, ganz ohne Türe.', 'To domek z materiału, zupełnie bez drzwi.'],
    [2, 'piano', 108, 288, 636, 'Es hat schwarze und weisse Zähne, aber es beisst nicht.', 'Ma czarne i białe zęby, ale nie gryzie.'],
    [2, 'beanbag', 20, 350, 620, 'Es ist weich, rund und lila. Wer sich setzt, sinkt ein.', 'Jest miękki, okrągły i fioletowy. Kto usiądzie, ten się zapada.'],
    [2, 'bookshelf', 68, 284, 634, 'Hier wohnen tausend Geschichten, ganz oben im Haus.', 'Tu mieszka tysiąc historii, na samej górze domu.'],
  ];
  const HT = {
    eyes: L('Augen zu und zählen!', 'Zamknij oczy i licz!'), step: (s, d) => (d < 0 ? L(`Zähle rückwärts, immer ${s} weniger:`, `Licz do tyłu, zawsze o ${s} mniej:`) : L(`Zähle immer ${s} dazu:`, `Dodawaj zawsze ${s}:`)),
    come: L('Ich komme!', 'Szukam!'), none: L('Hier ist niemand.', 'Tu nikogo nie ma.'), hihi: 'Hihi!', found: L('Du hast mich gefunden!', 'Znalazłaś mnie!'), again: L('Noch einmal! Augen zu!', 'Jeszcze raz! Zamknij oczy!'),
    all: L('Du findest mich überall! Das hat Spass gemacht.', 'Wszędzie mnie znajdziesz! Ale było fajnie.'),
    fl: [L('Er ist unten beim Wohnzimmer, in der Küche oder im Garten.', 'Jest na dole: w salonie, w kuchni albo w ogrodzie.'), L('Er ist im Stock mit dem Schlafzimmer und dem Bad.', 'Jest na piętrze z sypialnią i łazienką.'), L('Er ist ganz oben bei den Spielsachen und der Musik.', 'Jest na samej górze, przy zabawkach i muzyce.')],
  };
  const chip = $('div', 'fa-chip', stage); chip.innerHTML = '<span class="t"></span><div class="h">💡</div><div class="x">✕</div>';
  chip.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (e.target.closest('.h')) { if (SK) SK.hint(); else if (SPY) SPY.hint(); } else if (e.target.closest('.x')) { if (SK) hideEnd(false); else offSpy(); } else if (chip.dataset.t) speak(chip.dataset.t); });
  const chipOn = (ic, t) => { chip.querySelector('.t').textContent = ic + ' ' + t; chip.dataset.t = t; chip.classList.add('on'); }, chipOff = () => chip.classList.remove('on');
  const spotEl = (s) => (window.__wach && __wach(s[0]), [].concat(SPR[s[1]] || []).find((d) => d.parentNode === floors[s[0]] && d.offsetWidth));

  // Zählen mit geschlossenen Augen: die Zahlen in der richtigen Reihenfolge antippen
  const zv = xView('fazv', '<div class="fz-t"></div><div class="fz-s"></div><div class="fz-n"></div>');
  V.css(`
  #fazv{background:radial-gradient(circle at 50% 40%,#5a3b86,#2a1748 75%)}#fazv .xv-stars{display:none}
  #fazv .fz-t{position:absolute;left:0;right:0;top:64px;text-align:center;font-size:44px;font-weight:800;color:#fff}
  #fazv .fz-s{position:absolute;left:0;right:0;top:128px;text-align:center;font-size:32px;font-weight:700;color:#ffe48a}
  #fazv .fz-n b{position:absolute;width:112px;height:112px;margin:-56px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:50px;font-weight:800;color:#7a1f5c;background:radial-gradient(circle at 35% 30%,#fff,#ffe9a8);box-shadow:0 6px 18px rgba(0,0,0,.35);transition:opacity .3s,scale .3s}
  #fazv .fz-n b.ok{opacity:.28;scale:.8;background:#a9efb0}#fazv .fz-n b.no{animation:wdno .4s;background:#ffb3b3}
  `);
  function count() {
    const l = lvl(), s = l <= 1 ? 2 : l === 2 ? R(0, 1) ? 5 : 2 : l === 3 ? [3, 5, 10][R(0, 2)] : l === 4 ? [3, 4, 6][R(0, 2)] : [4, 6, 7, 8][R(0, 3)], dn = l >= 2 && R(0, 2) === 0, n = 10;
    const seq = Array.from({ length: n }, (_, i) => (i + 1) * s); if (l === 2 && !dn && s === 2) seq.forEach((v, i) => { seq[i] = v + 10; }); if (dn) seq.reverse();
    zv.querySelector('.fz-t').textContent = '🙈 ' + HT.eyes; zv.querySelector('.fz-s').textContent = HT.step(s, dn ? -1 : 1) + '  ' + seq[0] + ', ' + seq[1] + ' …';
    const host = zv.querySelector('.fz-n'); host.innerHTML = ''; let at = 0, miss = 0; const pos = mix(Array.from({ length: 10 }, (_, i) => i));
    seq.forEach((v, i) => {
      const p = pos[i], b = $('b', '', host); b.textContent = v; b.dataset.v = v; b.style.left = 172 + (p % 5) * 170 + R(-22, 22) + 'px'; b.style.top = 330 + Math.floor(p / 5) * 210 + R(-34, 34) + 'px';
      b.addEventListener('pointerdown', (e) => {
        e.stopPropagation(); if (b.classList.contains('ok') || !SK) return;
        if (v !== seq[at]) { miss++; b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); sfx('ruetteln', { v: 0.4 }); if (miss % 2 === 0) { const h = host.querySelector(`b[data-v="${seq[at]}"]`); h.classList.remove('boing'); void h.offsetWidth; h.classList.add('boing'); } return; }
        b.classList.add('ok'); at++; tone(523 * Math.pow(2, at / 12), 0.12, 'sine', 0.07);
        if (at === n) { if (window.RW) RW.done(miss === 0); SK.counted = true; zv.querySelector('.fz-t').textContent = HT.come; zv.querySelector('.fz-s').textContent = ''; setTimeout(() => { if (XO === 'fazv') closeX(); }, 900); }
      });
    });
    speak(HT.eyes);
  }
  function hideStart() {
    if (SK || on()) return; const n = NPC.boy; n.task = 'fa'; tell('boy', HT.eyes);
    SK = { r: 0, used: [], counted: false, el: null, spot: null, hot: [], hints: 0, hint };
    setTimeout(round, 1500);
  }
  function round() {
    if (!SK) return; const n = NPC.boy; SK.counted = false; SK.hints = 0;
    const L0 = SPOT.filter((s) => spotEl(s) && !SK.used.includes(s[1])), far = L0.filter((s) => s[0] !== G.f || Math.abs(+spotEl(s).dataset.x - G.x) > 900); SK.spot = (far.length ? far : L0)[R(0, (far.length ? far : L0).length - 1)]; SK.used.push(SK.spot[1]);
    xOpen('fazv', zv, G.x, count);
    setTimeout(() => { if (!SK) return; n.go = null; n.cb = null; n.el.classList.remove('walking'); npcShow(n, false); place(); }, 700);
    (async () => { await wait(900); while (SK && XO === 'fazv') await wait(200); if (!SK) return; if (!SK.counted) { hideEnd(false); return; } chipOn('🙈', L(SK.spot[5], SK.spot[6])); speak(L(SK.spot[5], SK.spot[6])); SK.t = performance.now(); })();
  }
  function place() {                                                     // der Junge steht hinter dem Ding: es verdeckt ihn, und unter seiner Unterkante ist er abgeschnitten
    if (window.__wach) __wach(NPC.boy.f);
    const s = SK.spot, o = spotEl(s), cx = o.offsetLeft + o.offsetWidth / 2 + s[2], h = 350, w = h * NPC.boy.el.offsetWidth / NPC.boy.el.offsetHeight, z = (parseInt(getComputedStyle(o).zIndex, 10) || 600) - 1;
    const e = SK.el = $('div', 'fa-hid', floors[s[0]]); e.style.cssText = `position:absolute;left:${cx - w / 2}px;top:${s[3]}px;width:${w}px;height:${s[4] - s[3]}px;overflow:hidden;z-index:${z}`; e.innerHTML = `<img src="${NPC.boy.el.im.src}" style="position:absolute;left:0;top:0;width:${w}px;height:${h}px">`;
    SPOT.forEach((q) => {                                                // über jedem Versteck liegt ein Tippfeld: dort schaut sie nach
      const d = spotEl(q); if (!d) return; const me = q === s, a = $('div', 'fa-hot', floors[q[0]]), ex = me ? 34 : 0;
      a.style.cssText = `position:absolute;left:${d.offsetLeft - (q[2] < 0 ? ex : 0)}px;top:${Math.min(d.offsetTop, me ? s[3] : 9999)}px;width:${d.offsetWidth + ex}px;height:${d.offsetTop + d.offsetHeight - Math.min(d.offsetTop, me ? s[3] : 9999)}px;z-index:880`; a.dataset.act = 'fahid'; a.dataset.x = d.offsetLeft + d.offsetWidth / 2; a.dataset.s = q[1]; SK.hot.push(a);
    });
  }
  const unplace = () => { if (!SK) return; if (SK.el) SK.el.remove(); SK.el = null; SK.hot.splice(0).forEach((e) => e.remove()); };
  function hint() { SK.hints++; const t = HT.fl[SK.spot[0]]; if (G.f === SK.spot[0]) { const d = +spotEl(SK.spot).dataset.x || SK.spot[2]; const dx = SK.el.offsetLeft - G.x; lgToast(dx > 0 ? L('Geh nach rechts ➜', 'Idź w prawo ➜') : L('⬅ Geh nach links', '⬅ Idź w lewo'), 3000); return; } lgToast(t, 4600); speak(t); }
  ACT.fahid = (x, el) => {
    if (!SK || !SK.counted) return; const me = el.dataset.s === SK.spot[1], cx = me ? SK.el.offsetLeft + SK.el.offsetWidth / 2 : x, side = G.x < cx ? -1 : 1;
    walkTo(cx + side * 175, 690, () => {
      if (!SK || !SK.counted) return; G.face = -side; if (!me) { sfx('stoff', { v: 0.5 }); fx('❔', x, WALL - 260, G.f, 1); lgToast(HT.none, 2200); if (++SK.wrong % 3 === 0) hint(); return; }
      found(side);
    });
  };
  function found(side) {
    const n = NPC.boy, s = SK.spot, o = SK.el, cx = o.offsetLeft + o.offsetWidth / 2; SK.counted = false; SK.r++; chipOff();
    o.style.transition = 'top .35s ease-out,height .35s ease-out'; const up = Math.max(0, s[3] - 40); o.style.height = s[4] - up + 'px'; o.style.top = up + 'px'; sfx('stoff');
    fx('💗', cx, up - 10, s[0], 3); chime();
    setTimeout(() => {
      if (!SK) return; if (n.f !== s[0]) npcFloor(n, s[0]); npcPut(n, cx - side * 70); n.el.style.zIndex = 660; npcShow(n, true); unplace(); const last = SK.r >= 3, t = last ? HT.all : HT.found; tell('boy', t);
      if (last) { star('hide', 2, cx, WALL - 330); setTimeout(() => hideEnd(true), 3800); } else setTimeout(() => { if (SK) { tell('boy', HT.again); setTimeout(round, 1700); } }, 2900);
    }, 900);
  }
  function hideEnd(done) {
    if (!SK) return; unplace(); SK = null; chipOff(); const n = NPC.boy; n.go = null; n.cb = null; n.el.style.zIndex = 638;
    const home = () => { if (n.f !== n.f0) npcFloor(n, n.f0); npcPut(n, n.f === G.f ? n.home : n.home); npcShow(n, true); n.task = null; };
    if (!done || n.f === n.f0 && Math.abs(n.x - n.home) < 20) { home(); return; }
    n.task = 'back'; if (n.f !== n.f0) npcGo('boy', LIFTX, 170, () => { npcFloor(n, n.f0); npcPut(n, LIFTX); npcGo('boy', n.home, 120, () => { n.task = null; }); }); else npcGo('boy', n.home, 120, () => { n.task = null; });
  }
  let hiT = 0;
  setInterval(() => {
    if (!SK) return; SK.wrong = SK.wrong || 0;
    if (night() || !(G.f >= 0 && G.f <= 2 || G.f === 3)) { if (XO === 'fazv') closeX(); hideEnd(false); return; }        // sie geht hinaus oder schlafen: das Spiel ist zu Ende
    if (SK.counted && !XO && SK.el && G.f === SK.spot[0] && ++hiT % 9 === 0) { const cx = SK.el.offsetLeft + SK.el.offsetWidth / 2; if (Math.abs(cx - G.x) < 1100) { fx('🤭', cx, SK.spot[3] - 20, G.f, 1); SK.el.classList.remove('boing'); void SK.el.offsetWidth; SK.el.classList.add('boing'); } }
  }, 1000);

  /* ===================== Unterwegs: "Ich sehe etwas, das du nicht siehst" ===================== */
  let SPY = null, spyT = 0, spyDone = '';
  const at = (f, act, x0, x1) => (el) => { const a = el.closest && el.closest('[data-act="' + act + '"]'); if (!a || G.f !== f) return false; const x = a.offsetLeft + a.offsetWidth / 2; return x >= (x0 || 0) && x <= (x1 || 1e9); };
  const SP = {
    12: [
      ['pksee', at(12, 'pksee'), 'Es macht nur zu zweit Spass. Einer ist oben, der andere unten.', 'Bawi tylko we dwoje. Jeden jest na górze, drugi na dole.'],
      ['slide', at(12, 'use', 3800, 4120), 'Du kletterst langsam hinauf und kommst ganz schnell wieder herunter.', 'Wchodzisz powoli do góry, a zjeżdżasz bardzo szybko.'],
      ['swing', at(12, 'use', 4121, 4420), 'Es fliegt vor und zurück, aber es hat keine Flügel.', 'Lata do przodu i do tyłu, ale nie ma skrzydeł.'],
      ['bench', at(12, 'sit'), 'Es hat vier Beine, aber es kann nicht gehen.', 'Ma cztery nogi, ale nie umie chodzić.'],
      ['birds', at(12, 'pkseed', 1000, 1230), 'Ein kleines Haus auf einem Bein. Zum Essen kommen die Gäste geflogen.', 'Mały domek na jednej nodze. Goście przylatują tu jeść.'],
      ['sand', at(12, 'pksand'), 'Hier kannst du einen Kuchen backen, den niemand essen will.', 'Tutaj upieczesz babkę, której nikt nie zje.'],
      ['ride', at(12, 'pkride'), 'Es hat ein Horn auf der Stirn und steht auf einer Feder.', 'Ma róg na czole i stoi na sprężynie.'],
      ['gate', at(12, 'pkout'), 'Durch mich kommst du hinein und wieder hinaus.', 'Przeze mnie wchodzisz i wychodzisz.'],
    ],
    22: [
      ['cow', at(22, 'fs_milk'), 'Aus mir kommt, was du am Morgen über die Flocken giesst.', 'Daję to, co rano wlewasz do płatków.'],
      ['sheep', at(22, 'fmani', 1640, 1760), 'Aus meinem Fell macht man warme Pullover.', 'Z mojej wełny robi się ciepłe swetry.'],
      ['pig', at(22, 'fmani', 1400, 1600), 'Ich bin rosa und mein Schwanz ist gekringelt.', 'Jestem różowa i mam zakręcony ogonek.'],
      ['goat', at(22, 'fmani', 1780, 1950), 'Ich habe Hörner und einen Bart, aber ich bin kein Opa.', 'Mam rogi i brodę, ale nie jestem dziadkiem.'],
      ['hen', at(22, 'fmhen'), 'Wer hier wohnt, legt jeden Tag dein Frühstück ins Stroh.', 'Kto tu mieszka, codziennie znosi ci śniadanie.'],
      ['bus', at(22, 'fmbus'), 'Hier wartest du, bis jemand kommt und dich mitnimmt.', 'Tutaj czekasz, aż coś przyjedzie i cię zabierze.'],
    ],
  };
  const SPT = { q: L('Ich sehe etwas, das du nicht siehst!', 'Widzę coś, czego ty nie widzisz!'), ok: L('Genau, das habe ich gemeint!', 'Tak, o to mi chodziło!'), no: L('Nein, das ist es nicht. Schau weiter!', 'Nie, to nie to. Szukaj dalej!'), all: L('Du hast alles gefunden!', 'Wszystko znalazłaś!') };
  const kSay = (t, ms) => { if (X39.K.n) X39.say(t, ms || 3600); };
  function offSpy() { if (SPY) { spyDone = FA.w + FA.k + G.f; SPY = null; if (!SK) chipOff(); } }
  function spyTick() {
    const list = SP[G.f]; if (SPY && G.f !== SPY.f) offSpy(); if (!list || SPY || SK || X39.K.n < 4) { if (!list) spyT = 0; return; }
    if (spyDone === FA.w + FA.k + G.f) return; const v = window.__x41 && window.__x41.open && window.__x41.open(); if (v || window.EVON) return;
    if (++spyT < 24) return; spyT = 0;                                   // zuerst zwölf Sekunden ankommen und schauen
    SPY = { f: G.f, r: 0, L: mix(list).slice(0, 3), miss: 0, hint: () => { const s = SPY.L[SPY.r], e = [...floors[SPY.f].querySelectorAll('[data-act]')].find((d) => s[1](d)); if (!e) return; const x = e.offsetLeft + e.offsetWidth / 2; lgToast(Math.abs(x - G.x) < 420 ? L('Ganz in deiner Nähe!', 'Całkiem blisko ciebie!') : x > G.x ? L('Geh nach rechts ➜', 'Idź w prawo ➜') : L('⬅ Geh nach links', '⬅ Idź w lewo'), 2800); } };
    kSay(SPT.q, 3400); speak(SPT.q); setTimeout(spyShow, 3300);
  }
  const spyShow = () => { if (!SPY) return; const s = SPY.L[SPY.r], t = L(s[2], s[3]); chipOn('👀', t); speak(t); };
  const tap0 = window.tapAct, spyEl = $('i', '');                          // tapAct fragt nur, was getroffen ist (auch erst.js fragt so): die Antwort kommt erst in ACT.faspy
  spyEl.dataset.act = 'faspy';
  window.tapAct = function (t, cx, cy) {
    const a = tap0 ? tap0(t, cx, cy) : (t.closest && t.closest('[data-act]')); if (!SPY || !a || a === dog || !chip.classList.contains('on') || G.f !== SPY.f) return a;
    if (!SP[SPY.f].some((q) => q[1](a))) return a;                          // etwas anderes: ganz normal benutzen
    spyEl.at = a; return spyEl;
  };
  ACT.faspy = (_, e) => {
    const a = e.at; if (!SPY || !a) return; const s = SPY.L[SPY.r], x = a.offsetLeft + a.offsetWidth / 2, y = Math.max(150, a.offsetTop + 10);
    if (s[1](a)) {
      fx('✨', x, y, G.f, 3); chime(); chipOff(); SPY.r++;
      if (SPY.r >= SPY.L.length) { kSay(SPT.all); speak(SPT.all); star('spy', 2, G.x, G.y - 360); offSpy(); } else { kSay(SPT.ok, 2600); voSag(SPT.ok, null, true); setTimeout(spyShow, 2800); }
      return;
    }
    SPY.miss++; chip.classList.remove('no'); void chip.offsetWidth; chip.classList.add('no'); fx('❌', x, y, G.f, 1); sfx('ruetteln', { v: 0.35 }); kSay(SPT.no, 2600); if (SPY.miss % 3 === 0) SPY.hint();
  };

  window.__fa = { L, R, mix, wait, until, speak, tell, star, lvl, pic, src, chime, walkOut, gone, dressed, NAME, busy: (v) => { BUSY = v; }, FA, on, goal, menu, trip, end, drive, X, OPT, T, SPOT, SP, HT, close: mClose, isOpen: () => mOpen, SK: () => SK, SPY: () => SPY, DR: () => DR, hideStart, hideEnd, spy: () => { spyT = 99; }, CARN, WHL };
})();
