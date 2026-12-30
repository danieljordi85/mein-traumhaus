'use strict';
/* Ankleidezimmer (Etage 32) und Sachen in der Villa, die vorher nur so aussahen, als könnte man sie benutzen (Daniel 28.12.2026).
   Gleiche Datei in abenteuer/ und przygoda/: Sprache und Speicher-Schlüssel kommen aus <html lang>.
   - Schrank: jede Tasche, jedes Paar Schuhe und jede Hutschachtel lässt sich einzeln anziehen. Gespeichert in <tha_|thpa_>as.
   - Schuhe an der Figur: img/nf/ = gleiche Bilder ohne Schuhe, darüber liegen img/as_<schuh>_s (Seite) und _v (vorne). Lage pro Bild steht in GEO: [x, y, Winkel, hinteres Bein].
   - Schubladen: Schmuck, Brillen und Hüte. Pullover und Kleider: öffnen den Kleiderschrank mit dem passenden Look in dieser Farbe.
   - Hunde-Schleifen, Kletterwand, Sternwarte, Bowlingschuhe, Palmen. */
(function () {
  const V = window.__vl; if (!V || !floors[32] || !V.hot || typeof gi === 'undefined') return;
  const PL = document.documentElement.lang === 'pl' || /przygoda/.test(location.pathname), PRE = PL ? 'thpa_' : 'tha_', T = (d, p) => (PL ? p : d);
  const GEO = {"w8__o00":[[[-87,17,24,0],[73.4,-1.9,-22,0]],0],"w8__o01":[[[-80.4,46.1,56,0],[14.8,1,0,0]],0],"w8__o02":[[[-54.2,50.6,54,1],[-12.1,1,0,0]],0],"w8__o03":[[[-68.7,10.2,14,0],[-5.9,71,43,0]],0],"w8__o04":[[[-85.1,17.5,24,0],[74.8,-0.3,-20,0]],0],"w8__o05":[[[-78.8,48.6,56,0],[15.8,1.3,0,0]],0],"w8__o06":[[[-55.1,45.6,46,1],[-13.7,1.3,0,0]],0],"w8__o07":[[[-69.8,11.5,16,0],[-7.6,67.4,45,0]],0],"girl_1_o0":[[[-39.5,1,3,0],[18.5,1,0,0]],0],"w_sit_o0":[[[-10.1,1,0,0],[16.9,1,0,0]],0],"wh__o00":[[[-88.9,17.4,24,0],[73,-1.3,-22,0]],0],"wh__o01":[[[-81.1,47.2,56,0],[14.1,0.7,0,0]],0],"wh__o02":[[[-55.1,50.6,54,1],[-13.4,0.7,0,0]],0],"wh__o03":[[[-70.2,9.2,14,0],[-6.3,70.9,43,0]],0],"wh__o04":[[[-86.6,16.8,24,0],[74.2,-1.3,-20,0]],0],"wh__o05":[[[-80.9,50,56,0],[14.1,0.6,0,0]],0],"wh__o06":[[[-55.8,45.4,46,1],[-13.6,1,0,0]],0],"wh__o07":[[[-71.2,10.8,16,0],[-7,66.8,45,0]],0],"w8_0":[[[-82.8,18.7,24,0],[73.5,-0.3,-22,0]],0],"w8_1":[[[-70.2,47.1,56,0],[16,1,0,0]],0],"w8_2":[[[-49.7,52.2,54,1],[-14.1,1,0,0]],0],"w8_3":[[[-62.7,9.4,14,0],[-3.1,71.2,43,0]],0],"w8_4":[[[-81.4,18.1,24,0],[77.1,0.9,-20,0]],0],"w8_5":[[[-69.1,49,56,0],[14.7,1,0,0]],0],"w8_6":[[[-45.4,45.2,46,1],[-16.1,1.3,0,0]],0],"w8_7":[[[-65.4,11.2,16,0],[-7,68.7,45,0]],0],"girl_1":[[[-39.5,1,3,0],[18.5,1,0,0]],0],"w_sit":[[[-14.6,1,0,0],[12.4,1,0,0]],1],"wh_0":[[[-87.3,18.1,24,0],[71.1,-0.9,-22,0]],0],"wh_1":[[[-67.1,48.4,56,0],[22.7,1.3,0,0]],0],"wh_2":[[[-48.9,54.5,54,1],[-5.3,1.7,0,0]],1],"wh_3":[[[-62.6,9.1,14,0],[-2.8,71.3,43,0]],0],"wh_4":[[[-86.6,18.3,24,0],[73.5,1,-20,0]],1],"wh_5":[[[-69.3,50.6,56,0],[20.5,1.7,0,0]],1],"wh_6":[[[-45.4,48,46,1],[-8.5,1.3,0,0]],0],"wh_7":[[[-65.1,10.5,16,0],[-5.7,68.3,45,0]],0],"w8__o20":[[[-79,18.1,24,0],[66.8,-0.2,-22,0]],1],"w8__o21":[[[-68.2,44.8,56,0],[19.5,1.3,0,0]],1],"w8__o22":[[[-46.7,46.6,54,1],[-15.3,1.3,0,0]],1],"w8__o23":[[[-64.3,8.8,14,0],[-4.8,65.4,43,0]],1],"w8__o24":[[[-79.1,16.3,24,0],[69.3,0.2,-20,0]],1],"w8__o25":[[[-68.6,46.7,56,0],[11.7,1.3,0,0]],1],"w8__o26":[[[-48.8,43.4,46,1],[-19.5,1.3,0,0]],1],"w8__o27":[[[-65.2,11.2,16,0],[-5.9,65.6,45,0]],1],"girl_1_o2":[[[-39.5,1,3,0],[18.5,1,0,0]],1],"w_sit_o2":[[[-15.8,1,0,0],[11.2,1,0,0]],1],"wh__o20":[[[-79.5,18.4,24,0],[67.4,0,-22,0]],1],"wh__o21":[[[-69.4,44.8,56,0],[19.2,1.7,0,0]],1],"wh__o22":[[[-48.1,48.9,54,1],[-14.9,1.7,0,0]],1],"wh__o23":[[[-63.2,8.9,14,0],[-2.7,65.7,43,0]],1],"wh__o24":[[[-79.5,16.9,24,0],[69.9,0.4,-20,0]],1],"wh__o25":[[[-69.1,46.1,56,0],[11.9,1,0,0]],1],"wh__o26":[[[-49,43.1,46,1],[-18.4,1,0,0]],1],"wh__o27":[[[-63.3,10.7,16,0],[-3.3,66.8,45,0]],1],"w8__o30":[[[-85.2,18.3,24,0],[77.6,1.2,-22,0]],1],"w8__o31":[[[-73.7,51.7,56,0],[21.8,1.3,0,0]],1],"w8__o32":[[[-58.3,57.3,54,1],[-10.7,1.7,0,0]],1],"w8__o33":[[[-64.1,10.1,14,0],[-0.5,73.3,43,0]],1],"w8__o34":[[[-83.2,18.2,24,0],[79.4,2,-20,0]],1],"w8__o35":[[[-72,52.2,56,0],[22.2,1.3,0,0]],1],"w8__o36":[[[-51.4,44.6,46,1],[-9.7,1,0,0]],1],"w8__o37":[[[-64.2,11.6,16,0],[-1.1,71.2,45,0]],1],"girl_1_o3":[[[-39.5,1,3,0],[18.5,1,0,0]],1],"w_sit_o3":[[[-7.6,1,0,0],[19.4,1,0,0]],1],"wh__o30":[[[-87.2,18.5,24,0],[76.2,1.1,-22,0]],1],"wh__o31":[[[-74.5,51.1,56,0],[20.7,1,0,0]],1],"wh__o32":[[[-59.7,56.6,54,1],[-11.7,0.7,0,0]],1],"wh__o33":[[[-65.9,9.2,14,0],[-1.5,72.7,43,0]],1],"wh__o34":[[[-85,18.6,24,0],[77.6,2.1,-20,0]],1],"wh__o35":[[[-73.5,52,56,0],[20.2,1,0,0]],1],"wh__o36":[[[-54.2,46.5,46,1],[-10,0.7,0,0]],1],"wh__o37":[[[-66.7,10.9,16,0],[-3,70.8,45,0]],1],"w8__o40":[[[-83.2,17.8,24,0],[73.2,3.1,-22,0]],0],"w8__o41":[[[-75.3,48.6,56,0],[18,1.7,0,0]],0],"w8__o42":[[[-45.7,51.8,54,1],[-6.2,1,0,0]],0],"w8__o43":[[[-65.4,10.5,14,0],[-0.7,79.9,43,0]],0],"w8__o44":[[[-83.1,18.9,24,0],[74.4,5.2,-20,0]],0],"w8__o45":[[[-73.5,50.2,56,0],[16.5,1.3,0,0]],0],"w8__o46":[[[-45.7,46.4,46,1],[-12.3,1.3,0,0]],0],"w8__o47":[[[-67.4,12.2,16,0],[-1.6,77.9,45,0]],0],"girl_1_o4":[[[-39.5,1,3,0],[18.5,1,0,0]],0],"w_sit_o4":[[[-13.1,1,0,0],[13.9,1,0,0]],0],"wh__o40":[[[-82.5,17.2,24,0],[74.5,2.9,-22,0]],0],"wh__o41":[[[-76.4,48.1,56,0],[16.5,1,0,0]],0],"wh__o42":[[[-47.9,51.4,54,1],[-8.3,1,0,0]],0],"wh__o43":[[[-66.9,8.7,14,0],[-1.4,79.1,43,0]],0],"wh__o44":[[[-84.7,18.5,24,0],[73.3,5.2,-20,0]],0],"wh__o45":[[[-75.2,49.8,56,0],[15,1,0,0]],0],"wh__o46":[[[-46.8,45.7,46,1],[-13.2,1,0,0]],0],"wh__o47":[[[-69.1,11.6,16,0],[-2.7,77.6,45,0]],0],"w8__o50":[[[-84.3,16.9,24,0],[73.4,-1.8,-22,0]],1],"w8__o51":[[[-72.2,49.4,56,0],[18.2,1.3,0,0]],1],"w8__o52":[[[-54.4,55.8,54,1],[-12.8,1.7,0,0]],1],"w8__o53":[[[-65.8,9.9,14,0],[-5.8,71.8,43,0]],1],"w8__o54":[[[-86.4,16,24,0],[76.3,1.3,-20,0]],1],"w8__o55":[[[-76.2,51.8,56,0],[14,1,0,0]],1],"w8__o56":[[[-50,52.8,46,1],[-19.6,1.7,0,0]],1],"w8__o57":[[[-67.2,11.1,16,0],[-9.9,72.9,45,0]],1],"girl_1_o5":[[[-39.5,1,3,0],[18.5,1,0,0]],1],"w_sit_o5":[[[-14.6,1,0,0],[12.4,1,0,0]],1],"wh__o50":[[[-84.5,16.5,24,0],[73.6,-2.1,-22,0]],1],"wh__o51":[[[-71.9,48.9,56,0],[18.6,0.7,0,0]],1],"wh__o52":[[[-52.9,55.5,54,1],[-11.4,1,0,0]],1],"wh__o53":[[[-64.5,9.2,14,0],[-4.2,71.8,43,0]],1],"wh__o54":[[[-86.1,15.8,24,0],[77,1.2,-20,0]],1],"wh__o55":[[[-75.3,52.3,56,0],[14.7,1,0,0]],1],"wh__o56":[[[-48.1,52.8,46,1],[-17.5,1,0,0]],1],"wh__o57":[[[-67.6,11.2,16,0],[-10.6,73.2,45,0]],1],"w8__o60":[[[-84.4,17.9,24,0],[72.8,-0.3,-22,0]],1],"w8__o61":[[[-74.4,50.2,56,0],[16.8,1.7,0,0]],1],"w8__o62":[[[-51.7,55,54,1],[-14.9,2,0,0]],1],"w8__o63":[[[-67.2,8.8,14,0],[-6.1,72.1,43,0]],1],"w8__o64":[[[-85.8,17.2,24,0],[72.2,0.6,-20,0]],1],"w8__o65":[[[-71.8,51.3,56,0],[15.8,1.7,0,0]],1],"w8__o66":[[[-49.6,49,46,1],[-16,1.3,0,0]],1],"w8__o67":[[[-65.3,10.5,16,0],[-6.5,70,45,0]],1],"girl_1_o6":[[[-39.5,1,3,0],[18.5,1,0,0]],1],"w_sit_o6":[[[-6,1,0,0],[21,1,0,0]],1],"wh__o60":[[[-81.6,18.2,24,0],[65.2,-0.2,-22,0]],1],"wh__o61":[[[-70.4,48.1,56,0],[13.5,1.3,0,0]],1],"wh__o62":[[[-50.7,50.3,54,1],[-16.5,1,0,0]],1],"wh__o63":[[[-66.9,8,14,0],[-8.7,67.7,43,0]],1],"wh__o64":[[[-83,16.6,24,0],[64.4,-0.5,-20,0]],1],"wh__o65":[[[-68.3,48.5,56,0],[13.3,1,0,0]],1],"wh__o66":[[[-48.5,46,46,1],[-17.3,1,0,0]],1],"wh__o67":[[[-63.7,9.7,16,0],[-7.4,66.3,45,0]],1],"w8__o70":[[[-84,18.9,24,0],[81.8,0.5,-22,0]],0],"w8__o71":[[[-72.4,49.2,56,0],[23.8,1.3,0,0]],0],"w8__o72":[[[-50.9,53.3,54,1],[-4.8,1,0,0]],0],"w8__o73":[[[-58.1,9.3,14,0],[3.4,74.2,43,0]],0],"w8__o74":[[[-85,17.9,24,0],[80.1,1.7,-20,0]],0],"w8__o75":[[[-71.6,51.6,56,0],[20.5,1.3,0,0]],0],"w8__o76":[[[-50,42.2,46,1],[-9.8,1.3,0,0]],0],"w8__o77":[[[-59.4,10.9,16,0],[0.1,72.8,45,0]],0],"girl_1_o7":[[[-39.5,1,3,0],[18.5,1,0,0]],0],"w_sit_o7":[[[-6.3,1,0,0],[20.7,1,0,0]],0],"wh__o70":[[[-85.3,18.4,24,0],[81,-0.2,-22,0]],0],"wh__o71":[[[-73.7,49.7,56,0],[23,1,0,0]],0],"wh__o72":[[[-50.6,53.6,54,1],[-4.2,1,0,0]],0],"wh__o73":[[[-59,8.8,14,0],[3.2,74.4,43,0]],0],"wh__o74":[[[-85.4,18.1,24,0],[80.5,2.1,-20,0]],0],"wh__o75":[[[-72,51.6,56,0],[19.5,1.3,0,0]],0],"wh__o76":[[[-50.7,42.5,46,1],[-9.9,1,0,0]],0],"wh__o77":[[[-59.5,10.5,16,0],[-0.1,72.6,45,0]],0],"w8__o80":[[[-81.9,18.3,24,0],[72.8,-0.3,-22,0]],0],"w8__o81":[[[-68.1,49.9,56,0],[17.7,1.3,0,0]],0],"w8__o82":[[[-53.1,54.1,54,1],[-13.3,1.3,0,0]],0],"w8__o83":[[[-62.8,8.4,14,0],[-3.1,71,43,0]],0],"w8__o84":[[[-83.2,17.5,24,0],[76.7,1.1,-20,0]],0],"w8__o85":[[[-67.5,49.8,56,0],[17.5,1,0,0]],0],"w8__o86":[[[-48.2,47.6,46,1],[-11.6,1,0,0]],0],"w8__o87":[[[-66,9.7,16,0],[-5.7,71.6,45,0]],0],"girl_1_o8":[[[-39.5,1,3,0],[18.5,1,0,0]],0],"w_sit_o8":[[[-5.9,1,0,0],[21.1,1,0,0]],0],"wh__o80":[[[-82.3,17.8,24,0],[72.4,-0.8,-22,0]],0],"wh__o81":[[[-65.2,49.2,56,0],[20,1,0,0]],0],"wh__o82":[[[-51.8,53.4,54,1],[-12,0,0,0]],0],"wh__o83":[[[-61.8,8.2,14,0],[-1.6,70.7,43,0]],0],"wh__o84":[[[-84.8,16.7,24,0],[75.2,0.2,-20,0]],0],"wh__o85":[[[-65.1,49.2,56,0],[18.2,0.3,0,0]],0],"wh__o86":[[[-47.7,48.5,46,1],[-11.9,1.3,0,0]],0],"wh__o87":[[[-66.2,10.1,16,0],[-4.8,72.1,45,0]],0]}, SHR = {"b1":{"s":33.6,"sl":51.5,"v":46.3,"vl":59.4},"b2":{"s":33.6,"sl":51.5,"v":46.3,"vl":59.4},"b3":{"s":33.6,"sl":51.5,"v":46.3,"vl":59.4},"b4":{"s":33.6,"sl":51.5,"v":46.3,"vl":59.4},"b5":{"s":33.6,"sl":51.5,"v":46.3,"vl":59.4},"b6":{"s":33.6,"sl":51.5,"v":46.3,"vl":59.4},"b7":{"s":33.6,"sl":51.5,"v":46.3,"vl":59.4},"b8":{"s":33.6,"sl":51.5,"v":46.3,"vl":59.4},"b9":{"s":33.6,"sl":51.5,"v":46.3,"vl":59.4},"b10":{"s":33.6,"sl":51.5,"v":46.3,"vl":59.4},"b11":{"s":33.6,"sl":51.5,"v":46.3,"vl":59.4},"b12":{"s":33.6,"sl":51.5,"v":46.3,"vl":59.4},"s1":{"s":43,"sl":60.9,"v":43.8,"vl":56.9},"s2":{"s":43,"sl":60.9,"v":43.8,"vl":56.9},"s3":{"s":43,"sl":60.9,"v":43.8,"vl":56.9},"s4":{"s":43,"sl":60.9,"v":43.8,"vl":56.9},"s5":{"s":43,"sl":60.9,"v":43.8,"vl":56.9},"s6":{"s":41.9,"sl":59.9,"v":44.2,"vl":57.1},"w1":{"s":27.8,"sl":45.9,"v":44.6,"vl":57.5}}, SIZ = {"as_b2_p":[240,216],"as_s2_p":[256,262],"as_s3_p":[256,262],"as_kle":[1024,1536],"as_b8_p":[240,216],"as_s1_p":[256,262],"as_b4_p":[240,216],"as_tasche3":[285,330],"as_kl_a":[218,640],"as_b12_p":[240,216],"as_b10_p":[240,216],"as_tasche1":[278,330],"as_kl_b":[215,640],"as_s5_p":[256,262],"as_b5_p":[240,216],"as_b7_p":[240,216],"as_box6":[300,270],"as_b9_p":[240,216],"as_tasche4":[283,330],"as_b1_p":[240,216],"as_box1":[300,263],"as_box2":[300,227],"as_tasche2":[280,330],"as_s6_p":[256,210],"as_b11_p":[240,216],"as_box4":[300,266],"as_box5":[300,265],"as_tasche6":[280,330],"as_s4_p":[256,262],"as_b6_p":[240,216],"as_box3":[300,282],"as_tasche5":[296,330],"as_b3_p":[240,216]};
  Object.keys(SIZ).forEach((n) => { MAN[n] = { w: SIZ[n][0], h: SIZ[n][1], box: [0, 0, SIZ[n][0], SIZ[n][1]] }; });
  const AS = { s: '', t: '' }; try { Object.assign(AS, JSON.parse(localStorage.getItem(PRE + 'as') || '{}')); } catch (_) {}
  const keep = () => { try { localStorage.setItem(PRE + 'as', JSON.stringify(AS)); } catch (_) {} };

  /* ===================== Schuhe und Tasche an der Figur ===================== */
  const SL = 48, SW = { b: 25.5, s: 21.5, f: 27, w: 23 }, HOSE = '037';      /* HOSE: lange Hosen, der Schuh steckt darunter */
  const HAND = { girl_1: [61, 170], w0: [83, 180], w1: [81, 170], w2: [61, 164], w3: [80, 188], w4: [75, 180], w5: [74, 179], w6: [67, 164], w7: [84, 188] };
  const BW = 54, BH = 64;                                                   /* Tasche in der Hand */
  const look = (nm) => { const m = nm.match(/_o(\w)/); return m ? m[1] : '1'; };
  const typ = (s) => (s === 's6' ? 'f' : s[0]);
  function putShoes(beh, fr, nm, shoe, k) {                                  /* k = Punkte pro Figur-Einheit (Figur stehend = 335 Einheiten) */
    beh.innerHTML = fr.innerHTML = ''; const g = shoe && GEO[nm]; if (!g) return false;
    const side = !/^(girl_1|w_sit)/.test(nm), long = HOSE.includes(look(nm)), v = (side ? 's' : 'v') + (long ? 'l' : ''), w = side ? SL : SW[typ(shoe)], h = SHR[shoe][v];
    g[0].forEach(([x, y, t, far]) => {
      const e = $('img', '', far || long ? beh : fr); e.src = `img/as_${shoe}_${v}.webp`; e.draggable = false;
      e.style.cssText = `display:block;position:absolute;max-width:none;top:auto;width:${w * k}px;height:${h * k}px;bottom:${y * k}px;left:${(side ? x + 1.5 : x - w / 2) * k}px;transform-origin:${side ? -1.5 * k + 'px' : '50%'} 100%;transform:rotate(${t}deg)`;
    });
    return true;
  }
  const beh = $('div', 'as-l'), fr = $('div', 'as-l'), bagG = $('img', 'as-bag'); gin.insertBefore(beh, gin.firstChild);
  { const a = gin.querySelector('.acc') || null; gin.insertBefore(fr, a); gin.appendChild(bagG); }
  const shoeNow = () => { const X = window.__x20; return AS.s && '012345678'.includes(OUT) && !(X && X.pyjOn && X.pyjOn()) ? AS.s : ''; };
  let CUP = false, sig = '', bsig = '', carry = false, cN = 0;
  const nfSrc = (e, on, attr) => {                                           /* Bild mit oder ohne Schuhe */
    const s = e.getAttribute('src'); if (!s || e['as' + attr] === s + on) return;
    const m = s.match(/^img\/(nf\/)?((?:h\/|c\/)?)(\w+)\.webp$/); if (!m) return; const g = GEO[m[3]], want = on && g && (attr !== 'c' || g[1]);
    if (want && !m[1]) e.src = `img/nf/${m[2]}${m[3]}.webp`; else if (!want && m[1]) e.src = `img/${m[2]}${m[3]}.webp`;
    e['as' + attr] = e.getAttribute('src') + on;
  };
  const other = () => Array.from(gin.children).some((e) => e.tagName !== 'IMG' && e !== beh && e !== fr && !e.classList.contains('acc') && getComputedStyle(e).display !== 'none' && e.getBoundingClientRect().width > 0);
  function tick() {
    requestAnimationFrame(tick);
    const shoe = shoeNow(), on = shoe ? 1 : 0;
    Object.keys(gi).forEach((k) => { nfSrc(gi[k], on, 'g'); if (typeof gc !== 'undefined' && gc[k]) nfSrc(gc[k], on, 'c'); });
    const m = (gi[shown].getAttribute('src') || '').match(/(\w+)\.webp$/), nm = m ? m[1] : '', s2 = nm + shoe;
    if (s2 !== sig) { sig = s2; putShoes(beh, fr, nm, shoe, 1); }
    if (++cN % 12 === 0) carry = other();
    const X = window.__x20, h = AS.t && !CUP && OUT !== 'f' && !carry && !(X && X.pyjOn && X.pyjOn()) ? (shown === 'w_sit' ? [0, 176] : HAND[shown]) : null, s3 = shown + AS.t + (h ? 1 : 0);
    if (s3 !== bsig) {
      bsig = s3; bagG.style.display = h ? 'block' : 'none';
      if (h) { const n = `img/as_tasche${AS.t}.webp`; if (bagG.getAttribute('src') !== n) bagG.src = n; bagG.style.left = h[0] - BW / 2 + 'px'; bagG.style.bottom = h[1] - BH + 5 + 'px'; }
    }
  }
  requestAnimationFrame(tick);

  /* Grosse Figur in einer Nahansicht: gleicher Look, gleiche Haare, Farbe, Schmuck, Schuhe und Tasche wie im Spiel */
  function figure(host) {
    const e = $('div', 'as-fig', host), be = $('div', 'as-l', e), b = $('img', '', e), h = $('img', '', e), c = $('img', '', e), f = $('div', 'as-l', e), ac = accMake(e), bg = $('img', 'as-fb', e);
    const o = { e, H: 0, draw(H, lk) {
      const nm = !lk || lk === '1' ? 'girl_1' : 'girl_1_o' + lk, m = MAN[nm], w = H * m.w / m.h, k = H / 335, hi = MKS.hair || 0, ci = CLO[lk] || 0, sh = AS.s, g = GEO[nm];
      e.style.width = w + 'px'; e.style.height = H + 'px'; b.src = `img/${sh ? 'nf/' : ''}${nm}.webp`;
      h.style.display = hi ? 'block' : 'none'; if (hi) { h.src = `img/h/${nm}.webp`; h.style.filter = MK.hair[2][hi - 1][0]; }
      c.style.display = ci ? 'block' : 'none'; if (ci) { c.src = `img/${sh && g && g[1] ? 'nf/' : ''}c/${nm}.webp`; c.style.filter = cloF(ci); }
      putShoes(be, f, nm, sh, k); accPut(ac, 0, 0, w, H, accAny() ? HEADS[nm] : null, 'girl_1');
      bg.style.display = AS.t ? 'block' : 'none'; if (AS.t) { bg.src = `img/as_tasche${AS.t}.webp`; bg.style.width = BW * k + 'px'; bg.style.left = w / 2 + (HAND.girl_1[0] - BW / 2) * k + 'px'; bg.style.bottom = (HAND.girl_1[1] - BH + 5) * k + 'px'; }
    } };
    return o;
  }
  /* Kleiderschrank: die Vorschau zeigt auch ihre Schuhe und ihre Tasche */
  {
    const fg = document.querySelector('#wdv .wd-fig'), be = $('div', 'as-l'), f = $('div', 'as-l'), bg = $('img', 'as-fb'); fg.insertBefore(be, fg.firstChild); fg.insertBefore(f, fg.querySelector('.wd-c').nextSibling); fg.appendChild(bg);
    const p0 = wdPrev; wdPrev = function () {
      p0(); const nm = WD.find((w) => w[0] === wdSel)[3], g = GEO[nm], k = WD_H / 335, w = parseFloat(fg.style.width), sh = g ? AS.s : '';
      if (sh) { fg.querySelector('.wd-b').src = `img/nf/${nm}.webp`; if (wdCol && g[1]) fg.querySelector('.wd-c').src = `img/nf/c/${nm}.webp`; }
      putShoes(be, f, nm, sh, k); bg.style.cssText = AS.t ? `display:block;width:${BW * k}px;height:auto;top:auto;left:${w / 2 + (HAND.girl_1[0] - BW / 2) * k}px;bottom:${(HAND.girl_1[1] - BH + 5) * k}px` : 'display:none';
      if (AS.t) bg.src = `img/as_tasche${AS.t}.webp`;
    };
  }

  /* ===================== Schrank und Schublade ===================== */
  const FAR = T(['Rosa', 'Silberne', 'Goldene', 'Lila', 'Fliederblaue', 'Rote', 'Hellblaue', 'Zartrosa', 'Weisse', 'Cremefarbene', 'Bronzene', 'Pinke'], ['Różowe', 'Srebrne', 'Złote', 'Fioletowe', 'Liliowe', 'Czerwone', 'Błękitne', 'Jasnoróżowe', 'Białe', 'Kremowe', 'Brązowe', 'Malinowe']);
  const STI = T(['Weisse Stiefel', 'Rosa Stiefel', 'Lila Stiefel', 'Goldene Stiefel', 'Blaue Stiefel', 'Kuschelige Stiefel mit Fell'], ['Białe botki', 'Różowe botki', 'Fioletowe botki', 'Złote botki', 'Niebieskie botki', 'Ciepłe botki z futerkiem']);
  const TAS = T(['Die Glitzertasche', 'Die pinke Tasche', 'Die Perlmutt-Tasche', 'Die weinrote Tasche', 'Die goldene Tasche', 'Die Tasche mit der Schleife'], ['Błyszcząca torebka', 'Malinowa torebka', 'Perłowa torebka', 'Bordowa torebka', 'Złota torebka', 'Torebka z kokardą']);
  const DN = { sunhat: T('Ein Sonnenhut', 'Kapelusz na słońce'), bow: T('Eine Haarschleife', 'Kokarda do włosów'), tiara: T('Ein Krönchen', 'Diadem'), flowers: T('Ein Blumenkranz', 'Wianek z kwiatów'), beanie: T('Eine warme Mütze', 'Ciepła czapka'), catears: T('Katzenohren', 'Kocie uszy'), cap: T('Eine Kappe', 'Czapka z daszkiem'), santa: T('Eine Weihnachtsmütze', 'Czapka Mikołaja'), glasses: T('Eine Herzbrille', 'Okulary serduszka'), shades: T('Eine Sonnenbrille', 'Okulary przeciwsłoneczne'), necklace: T('Eine Kette', 'Naszyjnik') };
  const BOX = ['sunhat', 'bow', 'tiara', 'flowers', 'beanie', 'catears'];
  const has = (n) => !!(MKS.deco && MKS.deco['mk_' + n]);
  function deco(n, on) {                                                      /* wie am Schminktisch: nur ein Teil auf dem Kopf, nur eine Brille */
    const grp = MK_DECO.find((d) => d[0] === 'mk_' + n)[2]; if (on && grp) MK_DECO.forEach(([m, , g]) => { if (g === grp) MKS.deco[m] = false; });
    MKS.deco['mk_' + n] = !!on; mkApply(); document.querySelectorAll('.mk-deco').forEach((b, i) => { if (MK_DECO[i]) b.classList.toggle('sel', !!MKS.deco[MK_DECO[i][0]]); });
  }
  const ITEM = {
    box: { on: (i) => has(BOX[i - 1]), set: (i, v) => deco(BOX[i - 1], v), src: (i) => `as_box${i}`, fly: (i) => 'ac_' + BOX[i - 1], nm: (i) => DN[BOX[i - 1]], y: 300 },
    tas: { on: (i) => AS.t === String(i), set: (i, v) => { AS.t = v ? String(i) : ''; keep(); }, src: (i) => `as_tasche${i}`, nm: (i) => TAS[i - 1], y: 170 },
    sch: { on: (i) => AS.s === i, set: (i, v) => { AS.s = v ? i : ''; keep(); }, src: (i) => `as_${i}_p`, nm: (i) => (i[0] === 'b' ? FAR[i.slice(1) - 1] + T(' Schuhe', ' buciki') : STI[i.slice(1) - 1]), y: 20 },
    dek: { on: has, set: deco, src: (n) => 'ac_' + n, nm: (n) => DN[n], y: 270 },
  };
  const FX = 163, FY = 706, FH = 560;                                         /* Mitte, Boden und Höhe der Figur vor dem Spiegel */
  function wearView(id, bg, cells, hint) {
    const v = V.view(id, `<img class="as-bg" src="img/${bg}.jpg" draggable="false"><div class="as-fh"></div><div class="as-its"></div><div class="vl-msg"></div><div class="as-ok">✓<small>${T('Fertig', 'Gotowe')}</small></div>`);
    const fig = figure(v.querySelector('.as-fh')), its = v.querySelector('.as-its'), msg = v.querySelector('.vl-msg'), E = [];
    const lk = () => (typeof wdCur === 'function' ? wdCur() : OUT);
    const draw = () => { fig.draw(FH, lk()); E.forEach(([e, k, i]) => e.classList.toggle('on', !!ITEM[k].on(i))); };
    cells.forEach(([k, i, x, y, w, h]) => {                                   /* Mitte x, Standhöhe y, Platz w x h */
      const I = ITEM[k], n = I.src(i), m = MAN[n] || (ACCM[n] && { w: ACCM[n][0], h: ACCM[n][1] }), q = Math.min((w - 10) / m.w, (h - 6) / m.h), e = $('div', 'as-it', its);
      e.style.cssText = `left:${x - w / 2}px;top:${y - h}px;width:${w}px;height:${h}px`; const im = $('img', '', e); im.src = `img/${n}.webp`; im.draggable = false; im.style.width = m.w * q + 'px'; im.style.height = m.h * q + 'px'; if (k === 'dek') im.style.bottom = (h - m.h * q) / 2 + 'px';
      $('i', '', e).textContent = '✓'; E.push([e, k, i]);
      V.tap(e, () => {
        const on = !I.on(i); I.set(i, on); if (!on) { tone(660, 0.12, 'sine', 0.08); msg.textContent = T('Wieder zurückgelegt.', 'Odłożone na miejsce.'); draw(); return; }
        tone(784, 0.1, 'sine', 0.07); tone(1175, 0.16, 'sine', 0.07, 0.1); msg.textContent = I.nm(i) + '!';
        const f = $('img', 'as-fly', v), fn = I.fly ? I.fly(i) : n, fm = MAN[fn] || { w: ACCM[fn][0], h: ACCM[fn][1] }, fw = Math.min(110, 96 * fm.w / fm.h); f.src = `img/${fn}.webp`; f.style.cssText = `width:${fw}px;left:${x - fw / 2}px;top:${y - h}px`;
        E.forEach(([a, b, c]) => a.classList.toggle('on', !!ITEM[b].on(c)));
        requestAnimationFrame(() => requestAnimationFrame(() => { f.style.left = FX + (k === 'tas' ? 60 : -fw / 2) + 'px'; f.style.top = FY - I.y / 335 * FH - 40 + 'px'; }));
        setTimeout(() => { f.remove(); draw(); fig.e.classList.remove('pop'); void fig.e.offsetWidth; fig.e.classList.add('pop'); for (let q2 = 0; q2 < 4; q2++) { const s = $('div', 'cfx', v); s.textContent = '✨'; s.style.left = FX - 90 + Math.random() * 180 + 'px'; s.style.top = FY - I.y / 335 * FH - 60 + Math.random() * 80 + 'px'; setTimeout(() => s.remove(), 1000); } }, 430);
      });
    });
    V.tap(v.querySelector('.as-ok'), () => { closeX(); tone(1047, 0.12, 'sine', 0.08); tone(1568, 0.25, 'sine', 0.08, 0.12); setTimeout(() => { fx('✨', G.x, G.y - 200, G.f, 4); }, 500); });
    return { v, start() { const X = window.__x20; if (X && X.pyjOn && X.pyjOn()) X.pyj(false); msg.textContent = hint; draw(); } };
  }
  const cx = (i) => 379 + (i + 0.5) * 107.5, SY = [188, 302, 418, 525, 640];
  const CEL = [];
  for (let i = 0; i < 6; i++) CEL.push(['box', i + 1, cx(i), SY[0], 106, 100], ['tas', i + 1, cx(i), SY[1], 106, 100], ['sch', 'b' + (i + 1), cx(i), SY[2], 106, 88], ['sch', 'b' + (i + 7), cx(i), SY[3], 106, 84], ['sch', 's' + (i + 1), cx(i), SY[4], 106, 92]);
  const kast = wearView('askv', 'as_schrank', CEL, T('Tippe auf Taschen, Schuhe und Schachteln!', 'Dotknij torebek, butów i pudełek!'));
  ACT.askast = (x) => walkTo(x, 700, () => { if (V.free()) { G.face = -1; xOpen('askast', kast.v, x, kast.start); } });
  const LX = [455, 613, 770, 927], LY = [185, 355, 516], LD = ['tiara', 'bow', 'flowers', 'catears', 'sunhat', 'cap', 'beanie', 'santa', 'glasses', 'shades', 'necklace'];
  const lade = wearView('aslv', 'as_lade', LD.map((n, i) => ['dek', n, LX[i % 4], LY[i >> 2] + 60, 132, 120]), T('Such dir Schmuck und Hüte aus!', 'Wybierz ozdoby i nakrycia głowy!'));
  { const e = $('div', 'as-it as-weg', lade.v.querySelector('.as-its')); e.style.cssText = `left:${LX[3] - 50}px;top:${LY[2] - 50}px;width:100px;height:100px`; e.innerHTML = `<b>↺</b><small>${T('Alles weg', 'Zdejmij')}</small>`;
    V.tap(e, () => { MK_DECO.forEach(([m]) => { const n = m.slice(3); if (n !== 'earrings' && n !== 'stars' && has(n)) deco(n, false); }); tone(660, 0.14, 'sine', 0.08); lade.start(); }); }
  ACT.aslade = (x) => walkTo(x, 700, () => { if (V.free()) { sfx('schublade'); xOpen('aslade', lade.v, x, lade.start); } });

  /* ===================== Tippflächen im Ankleidezimmer ===================== */
  Array.from(floors[32].querySelectorAll('.tnhot')).forEach((d) => { if ((d.dataset.act === 'outfit' && parseFloat(d.style.left) === 490) || d.dataset.poke === '👠') d.remove(); });
  V.hot(32, 20, 84, 436, 420, 'askast', 235);
  [33, 180, 322, 520, 710, 920].forEach((l, i) => V.hot(32, l - 4, 508, [126, 126, 128, 168, 188, 164][i], 66, 'aslade', l + 60));
  /* Pullover und Kleider: [links, Breite, Look, Farbe]. Der Kleiderschrank geht mit diesem Look in dieser Farbe auf. */
  let pre = null;
  ACT.aswahl = (x, el) => { const w = [el.dataset.o, +el.dataset.c]; if (!V.free()) return; el.classList.remove('boing'); pre = w; ACT.outfit(Math.min(x, 1000) - 150); };
  { const s0 = wdStart; wdStart = function () { s0(); if (!pre) return; const [o, c] = pre; pre = null; if (!WD.some((w) => w[0] === o)) return; wdSel = o; wdCol = c; const need = WD.find((w) => w[0] === o)[2]; const m = document.querySelector('#wdv .wd-msg'); if (ownHas('o' + o, need)) m.textContent = T('Probier es an! Der grüne Knopf zieht es an.', 'Przymierz! Dotknij zielonego przycisku, żeby założyć ubranie.'); wdPrev(); }; }
  [[536, 70, '7', 5], [614, 72, '7', 3], [690, 72, '7', 2], [768, 72, '7', 1], [844, 72, '7', 5], [919, 72, '7', 6], [992, 74, '7', 4]].forEach(([l, w, o, c]) => { const d = V.hot(32, l, 172, w, 52, 'aswahl', l + w / 2); d.dataset.o = o; d.dataset.c = c; });
  [[492, 58, '1', 0], [550, 38, '1', 1], [588, 28, '8', 0], [616, 42, '2', 2], [658, 40, '2', 6], [698, 40, '2', 5], [738, 54, '2', 0], [792, 44, '5', 0], [836, 32, '2', 1], [868, 28, '5', 3], [896, 44, '2', 4], [940, 44, '5', 5], [984, 52, '1', 0], [1036, 58, '1', 7]].forEach(([l, w, o, c]) => { const d = V.hot(32, l, 256, w, 220, 'aswahl', l + w / 2); d.dataset.o = o; d.dataset.c = c; });
  const drop = (f, poke) => Array.from(floors[f].querySelectorAll('.tnhot')).forEach((d) => { if (d.dataset.poke === poke) d.remove(); });

  /* ===================== Hunde-Schleifen (Etage 32, Regal im Hunde-Spa) ===================== */
  const P4 = PW * 4, HUE = ['0deg', '60deg', '140deg', '200deg', '260deg', '320deg'];
  const DB = [[0.64, 0.15]].concat([[197, 45], [198, 45], [199, 47], [197, 46], [198, 48], [195, 52], [200, 50], [198, 48]].map(([x, y]) => [x / 290, y / 257]));   /* Ohr-Ansatz: Hund steht, dann 8 Laufbilder */
  const dBow = $('img', 'as-dbow', dog); dBow.src = 'img/ac_bow.webp'; let dSig = '';
  (function bowTick() {
    requestAnimationFrame(bowTick); const im = dShown >= 0 ? dfr[dShown] : dIdle.style.visibility !== 'hidden' ? dIdle : null, s = (im && V.S.bow && im.offsetWidth ? dShown + V.S.bow : '-');
    if (s === dSig) return; dSig = s; if (s === '-') { dBow.style.display = 'none'; return; }
    const w = im === dIdle ? im.offsetWidth : parseFloat(im.style.width), h = im === dIdle ? im.offsetHeight : parseFloat(im.style.height), l = im === dIdle ? im.offsetLeft : parseFloat(im.style.left), tp = im === dIdle ? im.offsetTop : dog.offsetHeight - h, q = DB[dShown + 1], bw = 0.2 * dw;
    dBow.style.cssText = `display:block;width:${bw}px;left:${l + q[0] * w - bw / 2}px;top:${tp + q[1] * h - bw * 0.45}px;filter:hue-rotate(${V.S.bow})`;
  })();
  {
    const v = V.view('asdv', `<div class="as-dbg"></div><div class="as-dst"></div><div class="vl-msg"></div><div class="as-dbs"></div><div class="as-ok">✓<small>${T('Fertig', 'Gotowe')}</small></div>`), st = v.querySelector('.as-dst'), row = v.querySelector('.as-dbs'), msg = v.querySelector('.vl-msg');
    const dgH = 430, dgW = dgH * MAN.dog_1.w / MAN.dog_1.h, di = V.img(st, 'dog_1', 512, 560, dgH), bw = $('img', 'vl-spr', st); bw.src = 'img/ac_bow.webp'; bw.style.cssText = `width:${dgW * 0.2}px;height:auto;left:${512 - dgW / 2 + DB[0][0] * dgW - dgW * 0.1}px;top:${560 - dgH + DB[0][1] * dgH - dgW * 0.09}px`;
    const show = () => { bw.style.display = V.S.bow ? 'block' : 'none'; bw.style.filter = `hue-rotate(${V.S.bow || '0deg'}) drop-shadow(0 3px 3px rgba(60,20,40,.35))`; row.querySelectorAll('.vl-btn').forEach((b) => b.classList.toggle('sel', (b.dataset.h || '') === (V.S.bow || ''))); };
    [''].concat(HUE).forEach((h) => { const b = $('div', 'vl-btn', row); b.dataset.h = h; if (h) { const i = $('img', '', b); i.src = 'img/ac_bow.webp'; i.style.filter = `hue-rotate(${h})`; } else b.textContent = '✕';
      V.tap(b, () => { V.S.bow = h; V.keep(); show(); if (h) { V.chime(784); V.chime(1175, 0.12); bark(); V.wig(di, 'vl-pop', 500); msg.textContent = T('Wau! Die Schleife steht ihm gut!', 'Hau! Ładnie mu w tej kokardzie!'); } else { tone(660, 0.12, 'sine', 0.08); msg.textContent = T('Ohne Schleife.', 'Bez kokardy.'); } }); });
    V.tap(v.querySelector('.as-ok'), () => { closeX(); D.hop = 1; });
    ACT.asbow = (x) => walkTo(x + 160, 700, () => { if (V.free()) xOpen('asbow', v, x, () => { msg.textContent = T('Welche Schleife bekommt dein Hund?', 'Jaką kokardę dostanie twój pies?'); show(); }); });
    drop(32, '🎀'); V.hot(32, P4 + 30, 90, 310, 210, 'asbow', P4 + 190);
  }

  /* ===================== Bowlingschuhe (Etage 34): anziehen und wieder zurückgeben ===================== */
  V.hot(34, PW + 396, 446, 120, 60, 'asbowl', PW + 460);
  const bowlOff = () => { AS.s = AS.p || ''; delete AS.p; keep(); };
  ACT.asbowl = (x) => walkTo(x, 690, () => { if (!V.free()) return; if (AS.s === 'w1') { bowlOff(); lgToast(T('Die Bowlingschuhe stehen wieder auf der Bank.', 'Buty do kręgli wróciły na ławkę.'), 2600); tone(660, 0.12, 'sine', 0.08); return; }
    AS.p = AS.s; AS.s = 'w1'; keep(); fx('✨', G.x, G.y - 60, G.f, 4); V.chime(784); V.chime(1175, 0.12); lgToast(T('Bowlingschuhe an! Jetzt rollt die Kugel.', 'Buty do kręgli założone! Teraz potoczy się kula.'), 2800); });
  setInterval(() => { if (AS.s === 'w1' && G.f !== 34) bowlOff(); }, 700);

  /* ===================== Palmen (Etage 33): eine Kokosnuss fällt herunter ===================== */
  const cup = $('img', 'as-bag', gin); cup.style.zIndex = 5;
  drop(33, '🌴'); V.hot(33, 60, 60, 300, 400, 'aspalm', 330);
  let nut = false;
  ACT.aspalm = (x) => walkTo(400, 700, async () => {
    if (nut || !V.free()) return; nut = true; G.face = -1; const n = $('img', 'as-nut', floors[33]); n.src = 'img/as_kokos.webp'; let y = 190, vy = 0, xx = 215, r = 0, k = 0, t = performance.now();
    sfx('blaetter');
    await new Promise((ok) => { (function fall(q) { const dt = Math.min(0.04, (q - t) / 1000 || 0.016); t = q; vy += 1500 * dt; y += vy * dt; if (k) xx += 70 * dt; r += (k ? 260 : 60) * dt; if (y > 690 && vy > 0) { y = 690; vy *= -0.42; k++; sfx('landen'); if (k > 3) return ok(); } n.style.transform = `translate(${xx - 29}px,${y - 60}px) rotate(${r}deg)`; requestAnimationFrame(fall); })(t); });
    await wait(350); sfx('nuss'); n.remove(); fx('✨', xx, 640, 33, 3); hold('img/as_kokosd.webp', 40, 14000);
    lgToast(T('Eine Kokosnuss! Mmm, süsse Kokosmilch.', 'Kokos! Mmm, słodkie mleko kokosowe.'), 3000); sfx('trinken', { w: 0.9 }); nut = false;
  });
  let cupT = 0;                                                              /* etwas in der Hand (Kokosnuss, Muffin, Blume ...): window.__as.hold(bild, breite, ms, griff) */
  const hold = (src, w, ms, g) => { cup.src = src; cup.style.width = w + 'px'; cup.g = g || 20; cup.f = G.f; cupT = Date.now() + ms; };
  (function cupTick() { requestAnimationFrame(cupTick); const h = Date.now() < cupT && G.f === cup.f && !carry && !G.use ? (shown === 'w_sit' ? [0, 160] : HAND[shown]) : null; CUP = !!h; cup.style.display = h ? 'block' : 'none'; if (h) { cup.style.left = h[0] - cup.offsetWidth / 2 + 2 + 'px'; cup.style.bottom = h[1] - cup.g + 'px'; } })();
  const AShold = hold, ASdrop = () => { cupT = 0; };

  /* ===================== Kletterwand (Etage 34) ===================== */
  {
    /* Rechnen beim Klettern (Daniel 30.12.2026: Niveau 1. bis 2. Klasse statt Farben suchen). Aufgaben und Stufe aus rechnen.js */
    const WW2 = 760, WHH = 1140, X0 = 132, ROWS = 8, v = V.view('askl', '<div class="as-kbg"></div><div class="as-kw"><img class="as-kwi" src="img/as_klet.jpg" draggable="false"></div><div class="vl-msg"></div><div class="as-kq"><b></b><small></small></div>');
    const kq = v.querySelector('.as-kq'), kqb = kq.firstChild, kqs = kq.lastChild; let job = null, used = [], miss = 0;
    const wall = v.querySelector('.as-kw'), msg = v.querySelector('.vl-msg'), girlK = $('div', 'as-kg', wall), ka = $('img', '', girlK), kb = $('img', '', girlK); ka.src = 'img/as_kl_a.webp'; kb.src = 'img/as_kl_b.webp'; ka.draggable = kb.draggable = false;
    const KH = 280, KWa = KH * MAN.as_kl_a.w / MAN.as_kl_a.h, KWb = KH * MAN.as_kl_b.w / MAN.as_kl_b.h; ka.style.width = KWa + 'px'; kb.style.width = KWb + 'px';
    const bell = $('div', 'as-kbell', wall); let row = 0, busy = false, holds = [];
    const rowY = (r) => 722 - r * 66, cam = (y) => { wall.style.transform = `translateY(${Math.max(768 - WHH, Math.min(0, 430 - y))}px)`; };
    const put = (x, y, left, ms) => { ka.style.display = left ? 'block' : 'none'; kb.style.display = left ? 'none' : 'block'; girlK.style.transition = ms ? `transform ${ms}ms ease-in-out` : 'none'; const w = left ? KWa : KWb, hand = left ? 18 / 218 * KWa : 195 / 215 * KWb; girlK.style.transform = `translate(${x - hand}px,${y - 6}px)`; void w; cam(y + 60); };
    const shuf = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const wrong = (n) => { const near = shuf([n - 1, n + 1, n + 2, n - 2, n + 10, n - 10].filter((k) => k > 0 && (Math.abs(k - n) < 10 || n > 12))); return near.slice(0, 2); };
    const ask = () => {
      if (row >= ROWS) { kq.classList.remove('on'); msg.textContent = T('Fast oben! Läute die Glocke!', 'Prawie na szczycie! Zadzwoń dzwonkiem!'); bell.classList.add('go'); return; }
      for (let k = 0; k < 20; k++) { job = RW.task(); if (!used.includes(job.q)) break; } used.push(job.q); miss = 0; kqb.textContent = job.q; kqs.textContent = ''; kq.classList.add('on');
      const good = Math.floor(Math.random() * 3), w = wrong(job.num);
      holds.forEach((h) => { const now = +h.dataset.r === row; h.classList.toggle('now', now); if (now) { h.ok = h.i === good; h.lastChild.textContent = h.ok ? job.num : w.pop(); } });
      if (!row) msg.textContent = T('Rechne und greif den Griff mit dem richtigen Ergebnis!', 'Policz i złap uchwyt z dobrym wynikiem!');
    };
    function start() {
      holds.forEach((h) => h.remove()); holds = []; row = 0; used = []; busy = false; bell.classList.remove('go', 'ring');
      for (let r = 0; r < ROWS; r++) { const cs = shuf([0, 1, 2, 3, 4, 5]).slice(0, 3); cs.forEach((c, i) => { const h = $('div', 'as-kh', wall), im = $('img', '', h); im.src = `img/as_gr${c + 1}.webp`; im.draggable = false; $('b', '', h); h.dataset.r = r; h.i = i; h.X = 238 + i * 142 + (r % 2 ? 26 : -26) + (Math.random() * 16 - 8); h.Y = rowY(r); h.style.left = h.X - 32 + 'px'; h.style.top = h.Y - 28 + 'px'; V.tap(h, () => grab(h)); holds.push(h); }); }
      wall.appendChild(girlK); wall.style.transition = 'none'; put(380, 780, true, 0); girlK.style.transform = `translate(${380 - KWa / 2}px,${1058 - KH}px)`; cam(1100); void wall.offsetWidth; wall.style.transition = ''; ask();
    }
    async function grab(h) {
      if (busy || XO !== 'askl' || +h.dataset.r !== row) return;
      if (!h.ok) { if (miss++ < 9 && job.help && job.help.length) kqs.textContent = '💡 ' + job.help[Math.min(job.help.length, miss) - 1]; tone(220, 0.16, 'square', 0.05); V.wig(h, 'as-no', 500); const x = $('div', 'as-x', wall); x.textContent = '✗'; x.style.left = h.X - 24 + 'px'; x.style.top = h.Y - 34 + 'px'; setTimeout(() => x.remove(), 800); return; }
      busy = true; RW.done(!miss); kqb.textContent = job.q.replace('?', job.num); kqs.textContent = ''; holds.forEach((o) => o.classList.remove('now')); h.classList.add('got'); sfx('leiter'); V.chime(523 + row * 60); put(h.X, h.Y, h.X < 380, 480); await wait(900); busy = false; row++; if (XO === 'askl') ask();
    }
    V.tap(bell, async () => {
      if (busy || row < ROWS || XO !== 'askl') { sfx('ladenklingel'); return; } busy = true; bell.classList.remove('go'); bell.classList.add('ring'); msg.textContent = T('Du bist ganz oben! Bravo, Kletterkönigin!', 'Jesteś na samej górze! Brawo, królowo wspinaczki!');
      sfx('schulglocke'); V.clap(18); for (let i = 0; i < 14; i++) setTimeout(() => { const s = $('div', 'cfx', v); s.textContent = ['✨', '⭐', '💖'][i % 3]; s.style.left = 260 + Math.random() * 480 + 'px'; s.style.top = 120 + Math.random() * 360 + 'px'; setTimeout(() => s.remove(), 1000); }, i * 110);
      await wait(2300); if (XO !== 'askl') return; girlK.style.transition = 'transform 1.6s cubic-bezier(.4,0,.6,1)'; girlK.style.transform = `translate(${380 - KWa / 2}px,${1058 - KH}px)`; wall.style.transition = 'transform 1.6s cubic-bezier(.4,0,.6,1)'; cam(1100); await wait(1750); if (XO !== 'askl') return; closeX(); V.star('asklet', T('Du hast die Glocke geläutet!', 'Zadzwoniłaś dzwonkiem na szczycie!'));
    });
    ACT.asklet = (x) => walkTo(x, 690, () => { if (V.free()) xOpen('askl', v, x, start); });
    drop(34, '🧗'); V.hot(34, P4 + 100, 190, 140, 370, 'asklet', P4 + 170);
  }

  /* ===================== Sternwarte (Etage 33): Sternbilder Stern für Stern zeichnen ===================== */
  {
    /* Sterne [x, y] in 0 bis 100; Kanten nach jedem Stern: von welchen Sternen eine Linie kommt (sonst vom Stern davor) */
    const SB = [
      { n: T('Der Kleine Wagen', 'Mały Wóz'), t: T('Der erste Stern ist der Polarstern. Er zeigt nach Norden.', 'Pierwsza gwiazda to Gwiazda Polarna. Wskazuje północ.'), p: [[8, 12], [24, 20], [40, 32], [56, 46], [60, 72], [84, 70], [84, 42]], e: { 6: [5, 3] } },
      { n: T('Der Schwan', 'Łabędź'), t: T('Der Schwan fliegt im Sommer über den Himmel.', 'Łabędź leci po niebie latem.'), p: [[36, 6], [46, 34], [66, 94], [80, 20], [16, 56]], e: { 3: [1], 4: [1] } },
      { n: T('Orion, der Jäger', 'Orion, myśliwy'), t: T('Du siehst ihn im Winter. In der Mitte ist sein Gürtel.', 'Widzisz go zimą. Pośrodku ma pas.'), p: [[26, 10], [68, 16], [56, 48], [72, 88], [32, 92], [40, 56], [48, 52]], e: { 5: [4, 0], 6: [5, 2] } },
      { n: T('Die Nördliche Krone', 'Korona Północna'), t: T('Sieben Sterne sehen aus wie eine kleine Krone.', 'Siedem gwiazd wygląda jak mała korona.'), p: [[8, 24], [14, 50], [30, 70], [50, 76], [70, 68], [85, 48], [92, 22]], e: {} },
      { n: T('Der Löwe', 'Lew'), t: T('Der Löwe steht im Frühling am Himmel.', 'Lew jest na niebie wiosną.'), p: [[92, 26], [82, 12], [66, 22], [62, 42], [72, 56], [70, 78], [28, 66], [6, 66], [26, 44]], e: { 8: [7, 3, 6] } },
      { n: T('Der Delfin', 'Delfin'), t: T('Der Delfin ist klein. Er springt im Sommer über den Himmel.', 'Delfin jest mały. Latem skacze po niebie.'), p: [[84, 84], [60, 42], [42, 46], [20, 20], [46, 14]], e: { 4: [3, 1] } },
    ];
    const v = V.view('asst', `<img class="as-bg" src="img/as_stern.jpg" draggable="false"><i class="as-sky"></i><svg class="as-svg" viewBox="0 0 1024 768"></svg><div class="as-sts"></div><div class="vl-msg"></div><div class="as-stn"></div><div class="as-ok">➜<small>${T('Nächstes', 'Dalej')}</small></div>`);
    const sky = v.querySelector('.as-sky'), svg = v.querySelector('.as-svg'), sts = v.querySelector('.as-sts'), msg = v.querySelector('.vl-msg'), nmE = v.querySelector('.as-stn'), nx = v.querySelector('.as-ok'); let I = 0, n = 0, done = 0;
    { const sh = []; for (let i = 0; i < 150; i++) { const x = 190 + Math.random() * 680, y = 40 + Math.random() * 520, q = ((x - 528) / 350) ** 2 + ((y - 330) / 300) ** 2; if (q < 0.9 && !(x < 330 && y > 340)) sh.push(`${Math.round(x)}px ${Math.round(y)}px 0 ${Math.random() < 0.2 ? 1 : 0}px rgba(255,255,255,${(0.25 + Math.random() * 0.5).toFixed(2)})`); } sky.style.boxShadow = sh.join(','); }
    const P = (i) => { const [x, y] = SB[I].p[i]; return [350 + x * 4.3, 130 + y * 3.7]; };
    const line = (a, b) => { const [x1, y1] = P(a), [x2, y2] = P(b), l = document.createElementNS('http://www.w3.org/2000/svg', 'line'); Object.entries({ x1, y1, x2, y2, pathLength: 1 }).forEach(([k, w]) => l.setAttribute(k, w)); svg.appendChild(l); };
    const say = () => { msg.textContent = n ? T(`Weiter zu Stern ${n + 1}!`, `Teraz gwiazda ${n + 1}!`) : T('Verbinde die Sterne! Fang bei Stern 1 an.', 'Połącz gwiazdy! Zacznij od gwiazdy 1.'); sts.querySelectorAll('.as-st').forEach((s, i) => s.classList.toggle('next', i === n)); };
    function begin() {
      svg.innerHTML = sts.innerHTML = ''; svg.classList.remove('fin'); nmE.classList.remove('on'); nx.style.display = 'none'; n = 0;
      SB[I].p.forEach((_, i) => { const [x, y] = P(i), s = $('div', 'as-st', sts); s.style.left = x + 'px'; s.style.top = y + 'px'; s.innerHTML = `<b></b><i>${i + 1}</i>`;
        V.tap(s, () => { if (s.classList.contains('ok')) return; if (i !== n) { tone(220, 0.14, 'square', 0.04); V.wig(s, 'as-no2', 450); return; } s.classList.add('ok'); V.chime(523 * 1.12 ** n); if (i) (SB[I].e[i] || [i - 1]).forEach((a) => line(a, i)); n++; if (n < SB[I].p.length) say(); else fin(); }); });
      say();
    }
    function fin() { svg.classList.add('fin'); sts.querySelectorAll('.next').forEach((s) => s.classList.remove('next')); msg.textContent = SB[I].n; nmE.textContent = SB[I].t; nmE.classList.add('on'); [784, 988, 1175, 1568].forEach((f, k) => V.chime(f, 0.2 + k * 0.13)); done++; setTimeout(() => { if (XO === 'asstern') nx.style.display = 'flex'; }, 900); if (done === 3) V.star('asstern', T('Drei Sternbilder gefunden!', 'Trzy gwiazdozbiory znalezione!')); }
    V.tap(nx, () => { I = (I + 1) % SB.length; begin(); });
    ACT.asstern = (x) => walkTo(x, 690, () => { if (V.free()) { sfx('leiter', { v: 0.6 }); xOpen('asstern', v, x, () => { done = 0; begin(); }); } });
    drop(33, '🔭'); V.hot(33, P4 + 880, 260, 180, 330, 'asstern', P4 + 960);
  }

  V.css(`
.as-weg{border-radius:50%;background:linear-gradient(#fff,#ffe3ef);border:4px solid #e9b949;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#7a1e55;box-shadow:0 5px 10px rgba(110,30,50,.35)}.as-weg b{font-size:40px;line-height:1}.as-weg small{font-size:16px;font-weight:800}
.as-dbow{position:absolute;pointer-events:none;height:auto;max-width:none}
.as-dbg{position:absolute;inset:-20px;background:url(img/vl_g3.jpg) 0 60%/1700px;filter:blur(5px) brightness(1.06)}
.as-dst{position:absolute;inset:0;filter:drop-shadow(0 12px 10px rgba(60,20,60,.35))}
.as-dbs{position:absolute;left:50%;top:588px;transform:translateX(-50%);display:flex;gap:12px;padding:10px 14px;border-radius:28px;background:rgba(255,255,255,.75)}.as-dbs .vl-btn{position:relative;width:84px;height:76px;border:5px solid transparent;color:#b0478a;flex:none}.as-dbs .vl-btn.sel{border-color:#e9b949;background:#fff8e2}.as-dbs img{width:64px;pointer-events:none}
#asdv .as-ok{left:387px;top:696px;height:60px}
.as-nut{position:absolute;left:0;top:0;width:58px;height:auto;z-index:720;pointer-events:none;filter:drop-shadow(0 4px 4px rgba(60,30,10,.35))}
.as-kbg{position:absolute;inset:-20px;background:url(img/vl_k3.jpg) 40% 50%/1600px;filter:blur(7px)}
.as-kw{position:absolute;left:132px;top:0;width:760px;height:1140px;transition:transform .6s ease-in-out;box-shadow:0 0 40px rgba(40,10,50,.5)}.as-kwi{position:absolute;inset:0;width:760px;height:1140px;pointer-events:none}
.as-kh{position:absolute;width:64px;cursor:pointer;transform:scale(.86);filter:drop-shadow(0 5px 4px rgba(0,60,70,.4));transition:transform .3s}.as-kh.now{animation:askh .8s ease-in-out infinite alternate}@keyframes askh{from{transform:scale(1.05)}to{transform:scale(1.2)}}
.as-kh img{display:block;width:100%;height:auto;pointer-events:none}.as-kh b{display:none;position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);min-width:34px;padding:1px 7px;border-radius:14px;background:#fff;color:#5a1846;font:800 25px/30px sans-serif;text-align:center;box-shadow:0 2px 5px rgba(60,10,50,.45);pointer-events:none}.as-kh.now{z-index:3}.as-kh.now b{display:block}
.as-kq{position:absolute;left:50%;top:92px;transform:translateX(-50%);display:none;background:#fff;border:4px solid #e9b949;border-radius:24px;padding:6px 30px;text-align:center;color:#7a1e55;white-space:nowrap;z-index:8;box-shadow:0 6px 16px rgba(0,0,0,.25);pointer-events:none}.as-kq.on{display:block}.as-kq b{display:block;font-size:44px;line-height:1.2}.as-kq small{display:block;font-size:26px;font-weight:700;color:#2f6f5e}.as-kq small:empty{display:none}
.as-kh.as-no{animation:asno .45s}@keyframes asno{25%{transform:translateX(-9px)}50%{transform:translateX(9px)}75%{transform:translateX(-6px)}}
.as-x{position:absolute;width:48px;text-align:center;font-size:46px;font-weight:800;color:#e0245e;text-shadow:0 0 5px #fff,0 0 5px #fff;pointer-events:none;z-index:9}
.as-kg{position:absolute;left:0;top:0;pointer-events:none;z-index:5;filter:drop-shadow(0 9px 7px rgba(0,60,70,.4))}.as-kg img{position:absolute;left:0;top:0;height:auto;max-width:none}
.as-kbell{position:absolute;left:300px;top:20px;width:160px;height:170px;border-radius:50%;cursor:pointer}.as-kbell.go,.as-kbell.ring{background:radial-gradient(rgba(255,244,170,.85),rgba(255,240,150,.35) 45%,transparent 70%)}.as-kbell.go{animation:asbell .7s ease-in-out infinite alternate}@keyframes asbell{from{opacity:.35}to{opacity:1}}
#askl .vl-msg{top:20px}#askl .xv-stars,#asst .xv-stars,#asdv .xv-stars{display:none}
.as-sky{position:absolute;left:0;top:0;width:1px;height:1px;border-radius:50%}
.as-svg{position:absolute;inset:0;width:1024px;height:768px;pointer-events:none}.as-svg line{stroke:#ffe79a;stroke-width:4;stroke-linecap:round;stroke-dasharray:1;animation:asln .45s ease-out both;filter:drop-shadow(0 0 5px #ffd45a)}@keyframes asln{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}.as-svg.fin line{stroke:#fff3c0;stroke-width:5;filter:drop-shadow(0 0 9px #ffd45a)}
.as-st{position:absolute;width:76px;height:76px;margin:-38px;cursor:pointer}.as-st b{position:absolute;left:50%;top:50%;width:18px;height:18px;margin:-9px;border-radius:50%;background:radial-gradient(#fff 35%,#bcd4ff);box-shadow:0 0 12px 4px rgba(190,215,255,.8)}.as-st i{position:absolute;left:46px;top:40px;font:800 24px sans-serif;color:#dfe9ff;text-shadow:0 1px 4px #001}.as-st.next b{animation:asstn .7s ease-in-out infinite alternate}@keyframes asstn{to{transform:scale(1.6);box-shadow:0 0 20px 9px rgba(255,235,160,.9)}}.as-st.ok b{background:radial-gradient(#fff 40%,#ffe08a);box-shadow:0 0 16px 7px rgba(255,225,130,.85)}.as-st.ok i{color:#ffe79a}.as-st.as-no2{animation:asno .4s}
.as-stn{position:absolute;left:50%;top:596px;transform:translateX(-50%);max-width:800px;text-align:center;background:rgba(30,18,70,.88);border:3px solid #e9b949;color:#fff6d8;border-radius:24px;padding:10px 24px;font-size:27px;line-height:1.25;font-weight:700;opacity:0;transition:opacity .4s;pointer-events:none;width:max-content}.as-stn.on{opacity:1}
#asst .as-ok{left:387px;top:692px;height:62px}
`);

  V.css(`
.as-l{position:absolute;left:0;bottom:0;width:0;height:0}
.as-fig .as-l{left:50%}
#wdv .wd-fig .as-l{left:50%;bottom:0}
#girl img.as-bag{width:${BW}px;height:auto;max-width:none;z-index:4;pointer-events:none;filter:drop-shadow(0 2px 2px rgba(0,0,0,.25))}
.as-bg{position:absolute;inset:0;width:1024px;height:768px;pointer-events:none}
.as-fh{position:absolute;left:${FX}px;top:${FY}px;width:0;height:0}
.as-fig{position:absolute;bottom:0;transform:translateX(-50%);transform-origin:50% 100%;filter:drop-shadow(0 6px 5px rgba(120,40,60,.35))}
.as-fig>img{position:absolute;left:0;top:0;width:100%;height:100%;max-width:none;pointer-events:none}
.as-fig>img.as-fb,.wd-fig>img.as-fb{position:absolute;top:auto;height:auto;max-width:none}
.as-fig.pop{animation:aspop .45s ease-out}@keyframes aspop{0%{transform:translateX(-50%) scale(1)}40%{transform:translateX(-50%) scale(1.03,.98)}70%{transform:translateX(-50%) scale(.99,1.02)}100%{transform:translateX(-50%) scale(1)}}
.as-it{position:absolute;cursor:pointer}
.as-it img{position:absolute;left:50%;bottom:0;transform:translateX(-50%);max-width:none;pointer-events:none;filter:drop-shadow(0 3px 3px rgba(110,30,50,.35));transition:opacity .25s}
.as-it:active img{transform:translateX(-50%) scale(1.06);transform-origin:50% 100%}
.as-it.on img{opacity:.2;filter:none}
.as-it i{position:absolute;left:50%;top:50%;width:40px;height:40px;margin:-20px;border-radius:50%;background:linear-gradient(#5fd68a,#27b060);border:3px solid #fff;color:#fff;font:800 24px/40px sans-serif;text-align:center;box-shadow:0 3px 7px rgba(90,20,50,.4);opacity:0;transform:scale(.4);transition:.25s;pointer-events:none}
.as-it.on i{opacity:1;transform:none}
.as-fly{position:absolute;z-index:8;max-width:none;pointer-events:none;transition:left .42s ease-in,top .42s cubic-bezier(.3,-.4,.8,1);filter:drop-shadow(0 6px 8px rgba(90,20,50,.4))}
.as-ok{position:absolute;left:576px;top:690px;width:250px;height:66px;border-radius:26px;background:linear-gradient(#5fd68a,#27b060);color:#fff;font-size:34px;font-weight:800;display:flex;align-items:center;justify-content:center;gap:12px;box-shadow:0 5px 0 #1b8747,0 10px 16px rgba(90,20,50,.35);z-index:7}.as-ok small{font-size:28px}
#askv .xv-stars,#aslv .xv-stars{display:none}
`);
  window.__as = { wearView, DN, has, hold: AShold, drop: ASdrop,  AS, GEO, figure, putShoes, deco, keep, kast };
  /* ===================== Schuhe auf den Möbeln ===================== */
  /* Pro Möbel-Bild ein kleiner Flicken ohne Schuhe (img/nf/u/, Ort in UB: links, oben, rechts, unten in Bildpunkten) und zwei Füsse (UF): [Mitte x %, Sohle y %, Breite des alten Schuhs in % der Bildbreite,
     Winkel, Art (v von vorne, s Zehen rechts, l Zehen links), Höhe des alten Schuhs (Vielfache der Breite), Breite des neuen Schuhs (Vielfache), Saum bei langen Hosen (Anteil der Höhe)] */
  const UF = {"u_armchair": [[44.4, 99.8, 9.4, 0, "v", 1.62, 1.12], [54.2, 99.8, 9.4, 0, "v", 1.62, 1.12]], "u_chair": [[44, 99.8, 14.2, 0, "v", 1.9, 1.05], [57.4, 99.8, 14.2, 0, "v", 1.9, 1.05]], "u_swing": [[50.1, 98.6, 9, -10, "v", 1.55, 1.12, 0, 0.08], [62.9, 98.6, 9, 6, "v", 1.55, 1.12, 0, -0.05]], "u_lounger": [[27.5, 86, 8.3, 40, "v", 1.6, 1.1], [31.8, 90, 8.3, 38, "v", 1.6, 1.1]], "u_slide": [[15.5, 89.4, 8.7, 18, "v", 1.5, 1.05], [23.4, 90, 8.7, 22, "v", 1.5, 1.05]], "u_beanbag": [[36, 98.4, 11, -8, "v", 1.5, 1.05], [23.5, 97, 11, 19, "v", 1.5, 1.05]], "u_toilet": [[49.6, 87.6, 10.5, 0, "v", 2.4, 1.1], [60.4, 87.6, 10.5, 0, "v", 2.4, 1.1]], "u_teepee": [[39.4, 92.6, 12, 5, "l", 0.5, 1.05, 0, 0.2, -0.08], [56.5, 92.6, 10.5, 0, "s", 0.5, 1.05, 0, -0.2, -0.08]], "u_unicorn": [[31.4, 71.8, 13.3, 28, "s", 1.2, 1.08, 0, -0.13]], "u_guitar": [[16.5, 99.2, 13.5, 0, "v", 1.4, 1], [46.8, 99.2, 12, 0, "v", 1.5, 1]], "u_guitar_b": [[16.5, 99.2, 13.5, 0, "v", 1.4, 1], [46.8, 99.2, 12, 0, "v", 1.5, 1]], "u_guitar_c": [[16.5, 99.2, 13.5, 0, "v", 1.4, 1], [46.8, 99.2, 12, 0, "v", 1.5, 1]], "u_guitar_o2": [[25.6, 99.7, 12, 0, "v", 1.5, 1.1], [51.7, 99.7, 12, 0, "v", 1.5, 1.1]], "u_guitar_b_o2": [[28.3, 99.1, 12, 0, "v", 1.65, 1.1], [54.4, 99.1, 12, 0, "v", 1.65, 1.1]], "u_guitar_c_o2": [[27, 99.7, 12, 0, "v", 1.5, 1.1], [53.3, 99.7, 12, 0, "v", 1.5, 1.1]]}, UB = {"u_armchair":[308,769,501,900],"c/u_armchair":[308,736,501,900],"u_armchair_o0":[241,649,445,760],"u_armchair_o2":[260,649,425,760],"c/u_armchair_o2":[260,621,425,760],"u_armchair_o3":[260,649,425,760],"c/u_armchair_o3":[260,621,425,760],"u_armchair_o4":[260,649,425,760],"c/u_armchair_o4":[260,621,425,760],"u_armchair_o5":[259,649,424,760],"c/u_armchair_o5":[259,621,424,760],"u_armchair_o6":[260,649,425,760],"c/u_armchair_o6":[260,621,425,760],"u_armchair_o7":[259,649,424,760],"c/u_armchair_o7":[259,621,424,760],"u_armchair_o8":[259,649,424,760],"c/u_armchair_o8":[259,621,424,760],"u_chair":[141,640,288,760],"c/u_chair":[141,631,288,760],"u_chair_o0":[125,639,309,760],"u_chair_o2":[141,640,288,760],"c/u_chair_o2":[141,631,288,760],"u_chair_o3":[142,640,288,760],"c/u_chair_o3":[142,631,288,760],"u_chair_o4":[143,639,291,760],"c/u_chair_o4":[143,630,291,760],"u_chair_o5":[142,640,289,760],"c/u_chair_o5":[142,631,289,760],"u_chair_o6":[142,640,288,760],"c/u_chair_o6":[142,631,288,760],"u_chair_o7":[142,640,289,760],"c/u_chair_o7":[142,631,289,760],"u_chair_o8":[143,639,290,760],"c/u_chair_o8":[143,630,290,760],"u_swing":[317,631,547,760],"c/u_swing":[311,597,551,760],"u_swing_o0":[299,627,572,760],"u_swing_o2":[318,631,549,760],"c/u_swing_o2":[312,597,553,760],"u_swing_o3":[318,631,549,760],"c/u_swing_o3":[312,597,553,760],"u_swing_o4":[319,631,550,760],"c/u_swing_o4":[313,596,554,760],"u_swing_o5":[319,631,550,760],"c/u_swing_o5":[313,596,554,760],"u_swing_o6":[319,631,550,760],"c/u_swing_o6":[313,596,554,760],"u_swing_o7":[318,631,549,760],"c/u_swing_o7":[312,597,553,760],"u_swing_o8":[318,631,549,760],"c/u_swing_o8":[312,597,553,760],"u_lounger":[130,564,280,722],"c/u_lounger":[130,547,294,722],"u_lounger_o0":[119,554,293,731],"u_lounger_o2":[130,564,280,722],"c/u_lounger_o2":[130,547,294,722],"u_lounger_o3":[132,563,282,722],"c/u_lounger_o3":[132,546,297,722],"u_lounger_o4":[132,563,283,722],"c/u_lounger_o4":[132,545,297,722],"u_lounger_o5":[131,564,281,722],"c/u_lounger_o5":[131,546,295,722],"u_lounger_o6":[131,564,280,721],"c/u_lounger_o6":[131,546,294,721],"u_lounger_o7":[131,564,280,721],"c/u_lounger_o7":[131,546,294,721],"u_lounger_o8":[131,564,280,721],"c/u_lounger_o8":[131,546,294,721],"u_slide":[54,585,218,717],"c/u_slide":[54,556,229,717],"u_slide_o0":[38,580,234,723],"u_slide_o2":[54,585,219,717],"c/u_slide_o2":[54,556,230,717],"u_slide_o3":[54,585,219,717],"c/u_slide_o3":[54,556,230,717],"u_slide_o4":[54,584,220,718],"c/u_slide_o4":[54,555,232,718],"u_slide_o5":[54,585,219,717],"c/u_slide_o5":[54,556,230,717],"u_slide_o6":[54,585,219,717],"c/u_slide_o6":[54,556,231,717],"u_slide_o7":[54,585,219,717],"c/u_slide_o7":[54,556,231,717],"u_slide_o8":[54,585,219,717],"c/u_slide_o8":[54,556,231,717],"u_beanbag":[134,707,397,900],"c/u_beanbag":[134,656,397,900],"u_beanbag_o0":[89,589,360,760],"u_beanbag_o2":[113,596,338,760],"c/u_beanbag_o2":[113,552,338,760],"u_beanbag_o3":[112,597,335,760],"c/u_beanbag_o3":[112,554,335,760],"u_beanbag_o4":[112,597,335,760],"c/u_beanbag_o4":[112,554,335,760],"u_beanbag_o5":[113,596,337,760],"c/u_beanbag_o5":[113,553,337,760],"u_beanbag_o6":[113,596,338,760],"c/u_beanbag_o6":[113,552,338,760],"u_beanbag_o7":[113,596,337,760],"c/u_beanbag_o7":[113,553,337,760],"u_beanbag_o8":[112,597,334,760],"c/u_beanbag_o8":[112,554,334,760],"u_toilet":[209,535,343,686],"c/u_toilet":[209,535,343,686],"u_toilet_o0":[193,536,358,686],"u_toilet_o2":[211,534,346,686],"c/u_toilet_o2":[211,534,346,686],"u_toilet_o3":[208,536,341,685],"c/u_toilet_o3":[208,536,341,685],"u_toilet_o4":[208,536,341,685],"c/u_toilet_o4":[208,536,341,685],"u_toilet_o5":[213,533,348,686],"c/u_toilet_o5":[213,533,348,686],"u_toilet_o6":[209,536,342,686],"c/u_toilet_o6":[209,536,342,686],"u_toilet_o7":[209,536,342,686],"c/u_toilet_o7":[209,536,342,686],"u_toilet_o8":[211,534,346,686],"c/u_toilet_o8":[211,534,346,686],"u_teepee":[238,651,464,738],"c/u_teepee":[238,651,464,738],"u_teepee_o0":[238,651,465,738],"u_teepee_o2":[238,651,465,738],"c/u_teepee_o2":[238,651,465,738],"u_teepee_o3":[238,651,465,738],"c/u_teepee_o3":[238,651,465,738],"u_teepee_o4":[238,651,465,739],"c/u_teepee_o4":[238,651,465,739],"u_teepee_o5":[238,651,465,738],"c/u_teepee_o5":[238,651,465,738],"u_teepee_o6":[238,651,465,738],"c/u_teepee_o6":[238,651,465,738],"u_teepee_o7":[239,651,467,739],"c/u_teepee_o7":[239,651,467,739],"u_teepee_o8":[239,651,468,739],"c/u_teepee_o8":[239,651,468,739],"u_unicorn":[142,425,306,598],"c/u_unicorn":[142,425,306,598],"u_unicorn_o0":[142,424,306,598],"u_unicorn_o2":[142,424,307,598],"c/u_unicorn_o2":[142,424,307,598],"u_unicorn_o3":[142,424,307,598],"c/u_unicorn_o3":[142,424,307,598],"u_unicorn_o4":[142,425,306,598],"c/u_unicorn_o4":[142,425,306,598],"u_unicorn_o5":[142,425,306,598],"c/u_unicorn_o5":[142,425,306,598],"u_unicorn_o6":[142,424,306,598],"c/u_unicorn_o6":[142,424,306,598],"u_unicorn_o7":[142,424,306,598],"c/u_unicorn_o7":[142,424,306,598],"u_unicorn_o8":[142,424,307,598],"c/u_unicorn_o8":[142,424,307,598],"u_guitar":[39,778,325,900],"c/u_guitar":[39,727,325,900],"u_guitar_o0":[12,656,294,760],"u_guitar_o2":[93,653,339,760],"c/u_guitar_o2":[93,653,339,760],"u_guitar_o3":[32,656,276,760],"c/u_guitar_o3":[32,613,276,760],"u_guitar_o4":[32,656,276,760],"c/u_guitar_o4":[32,613,276,760],"u_guitar_o5":[32,657,274,760],"c/u_guitar_o5":[32,614,274,760],"u_guitar_o6":[32,656,277,760],"c/u_guitar_o6":[32,613,277,760],"u_guitar_o7":[32,656,276,760],"c/u_guitar_o7":[32,613,276,760],"u_guitar_o8":[32,657,275,760],"c/u_guitar_o8":[32,613,275,760],"u_guitar_b":[39,778,325,900],"c/u_guitar_b":[39,727,325,900],"u_guitar_b_o0":[12,656,295,760],"u_guitar_b_o2":[112,635,364,760],"c/u_guitar_b_o2":[112,635,364,760],"u_guitar_b_o3":[32,657,275,760],"c/u_guitar_b_o3":[32,613,275,760],"u_guitar_b_o4":[32,656,276,760],"c/u_guitar_b_o4":[32,613,276,760],"u_guitar_b_o5":[32,657,275,760],"c/u_guitar_b_o5":[32,613,275,760],"u_guitar_b_o6":[32,657,276,760],"c/u_guitar_b_o6":[32,613,276,760],"u_guitar_b_o7":[32,657,274,760],"c/u_guitar_b_o7":[32,614,274,760],"u_guitar_b_o8":[32,657,276,760],"c/u_guitar_b_o8":[32,613,276,760],"u_guitar_c":[39,779,324,900],"c/u_guitar_c":[39,727,324,900],"u_guitar_c_o0":[12,656,294,760],"u_guitar_c_o2":[102,652,350,760],"c/u_guitar_c_o2":[102,652,350,760],"u_guitar_c_o3":[32,656,276,760],"c/u_guitar_c_o3":[32,613,276,760],"u_guitar_c_o4":[32,656,277,760],"c/u_guitar_c_o4":[32,613,277,760],"u_guitar_c_o5":[32,656,277,760],"c/u_guitar_c_o5":[32,612,277,760],"u_guitar_c_o6":[32,656,277,760],"c/u_guitar_c_o6":[32,613,277,760],"u_guitar_c_o7":[32,656,276,760],"c/u_guitar_c_o7":[32,613,276,760],"u_guitar_c_o8":[32,656,276,760],"c/u_guitar_c_o8":[32,613,276,760]};
  const uImg = {}, uPic = (n) => uImg[n] || (uImg[n] = new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => { delete uImg[n]; no(new Error(n)); }; i.src = 'img/' + n + '.webp'; }));
  async function uDraw(rel, shoe) {                                          /* rel = u_chair_o3 oder c/u_chair_o3 (Farbe der Kleider) */
    const nm = rel.replace(/^c\//, ''), F = UF[nm] || UF[nm.replace(/_o\w$/, '')], b = UB[rel]; if (!F || !b) return null;
    const v = (q) => `as_${shoe}_${q[4] === 'v' ? 'v' : 's'}`;
    const [im, fl, ...sh] = await Promise.all([uPic(rel), uPic('nf/u/' + rel.replace('/', '_'))].concat(F.map((q) => uPic(v(q)))));
    const W = im.naturalWidth, H = im.naturalHeight, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.drawImage(im, 0, 0); g.clearRect(b[0], b[1], b[2] - b[0], b[3] - b[1]); g.drawImage(fl, b[0], b[1]);
    if (rel !== nm) g.globalCompositeOperation = 'destination-out';           /* die Kleiderfarbe liegt über dem Bild: dort, wo der Schuh ist, wegnehmen */
    sh.forEach((i, n) => {
      const q = F[n], w = q[2] / 100 * W, sw = w * q[6] * (q[4] === 'v' ? Math.max(0.96, SW[typ(shoe)] / 25.5) : 1), sH = sw * i.naturalHeight / i.naturalWidth;
      g.save(); g.translate(q[0] / 100 * W, q[1] / 100 * H); g.rotate(q[3] * Math.PI / 180);
      if (q[4] === 'l') g.scale(-1, 1); g.drawImage(i, -sw / 2, -sH, sw, sH); g.restore();
    });
    return c;
  }
  window.__as.uDraw = uDraw; window.__as.UF = UF;
  V.css('.used .usedimg.cur+.hairl+.clol.on+canvas.clol{opacity:1}');
  const uDone = {}, uMake = (rel, shoe) => { const k = rel + '|' + shoe; return uDone[k] || (uDone[k] = uDraw(rel, shoe).catch(() => { delete uDone[k]; return null; })); };
  const uTake = (e) => { if (e.asC) { e.asC.remove(); e.asC = null; e.style.clipPath = ''; } };
  (function uTick() {                                                        /* über dem Möbel-Bild liegt eine Leinwand mit den neuen Schuhen; das Bild selbst bleibt unsichtbar darunter (sein Name wird anderswo gebraucht) */
    requestAnimationFrame(uTick); const u = G.use; if (!u || !u.frames) return;
    const shoe = shoeNow(); if (!shoe && !u.asU) return; u.asU = 1;
    u.querySelectorAll('img').forEach((e) => {
      const m = (e.getAttribute('src') || '').match(/^img\/((?:c\/)?u_\w+)\.webp$/), rel = m && UB[m[1]] && shoe ? m[1] : '', key = rel && rel + '|' + shoe;
      if ((e.asK || '') !== key) { e.asK = key; uTake(e); if (key) uMake(rel, shoe).then((c) => { if (!c || e.asK !== key || !e.parentNode) return; uTake(e); const n = e.asC = document.createElement('canvas'); n.width = c.width; n.height = c.height; n.getContext('2d').drawImage(c, 0, 0); e.parentNode.insertBefore(n, e.classList.contains('clol') ? e.nextSibling : e); });   /* die Regeln im Stil brauchen Bild, Haare und Kleiderfarbe direkt hintereinander */ }
      const n = e.asC; if (!n) return; if (e.style.clipPath !== 'inset(100%)') e.style.clipPath = 'inset(100%)';
      if (n.className !== e.className) n.className = e.className; if (n.asT !== e.style.cssText) { n.asT = e.style.cssText; n.style.cssText = n.asT; n.style.clipPath = 'none'; }
    });
  })();
  /* vorarbeiten: die Möbel im Stockwerk bekommen die Schuhe schon, bevor sie sich setzt */
  let uSig = '', uRun = 0;
  setInterval(() => {
    const shoe = shoeNow(), g = shoe + '|' + G.f + '|' + OUT; if (g === uSig || G.busy) return; uSig = g; const me = ++uRun, L = [];
    Object.keys(uDone).forEach((k) => delete uDone[k]); if (!shoe) return;
    floors[G.f].querySelectorAll('.usedimg').forEach((e) => { const m = (e.getAttribute('src') || '').match(/^img\/(u_\w+)\.webp$/); if (m && UB[m[1]] && !L.includes(m[1])) { L.push(m[1]); if (CLO[OUT] && UB['c/' + m[1]]) L.push('c/' + m[1]); } });
    (async () => { for (const r of L) { if (me !== uRun) return; await uMake(r, shoe); await wait(60); } })();
  }, 900);
})();
