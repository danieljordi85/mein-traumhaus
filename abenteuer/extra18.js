'use strict';
// ---------- Jahreszeit: Sommer oder Winter. Knopf neben Tag und Nacht; ohne Wahl gilt der Kalender (Dezember bis Februar = Winter). ----------
// WINTER steht schon in extra17.js fest. Hier wird der Garten und alles Sommerliche passend umgestellt.
const seBtn = $('div', '', stage); seBtn.id = 'seasonbtn'; seBtn.innerHTML = (WINTER ? '❄️' : '🌻'); seBtn.dataset.act = 'season'; seBtn.dataset.x = 0;
/* Knopf ohne das Pfeil-Zeichen (Daniel 10.12.). Der Kommentar stand vorher mitten in der Zeile und schaltete das Antippen ab (Blindtest Runde 1, A1). */
ACT.season = () => {
  if (G.use || G.sit || G.busy) return; try { localStorage.setItem('tha_season', WINTER ? 's' : 'w'); } catch (_) {}
  tone(880, 0.12, 'sine', 0.09); tone(1320, 0.2, 'sine', 0.08, 0.1); lgToast(WINTER ? 'Der Sommer kommt!' : 'Der Winter kommt!', 1500);
  const f = $('div', 'sefade', stage); f.textContent = WINTER ? '🌻' : '❄️'; requestAnimationFrame(() => f.classList.add('on')); setTimeout(() => location.reload(), 900);
};
if (WINTER) {
  stage.classList.add('winter');
  // Hintergründe: verschneiter Garten, Winterblick aus den Fenstern
  document.querySelectorAll('.panel img').forEach((im) => { const s = im.getAttribute('src'); ['g_lawn', 'p_window', 'p_tree'].forEach((n) => { if (s === 'img/' + n + '.jpg') im.src = 'img/' + n + '_w.jpg'; }); });
  // Gartensachen: verschneites Bild über dem Sommerbild, beim Benutzen eine Schnee-Schicht über dem Benutz-Bild
  const lay = (d, m, name, cls) => { const w = MAN[name], k = d.base.h / (m.box[3] - m.box[1]), im = $('img', cls, d); im.src = 'img/' + name + '.webp'; im.style.cssText = `position:absolute;max-width:none;pointer-events:none;left:${(w.box[0] - m.box[0]) * k}px;top:${(w.box[1] - m.box[1]) * k}px;width:${(w.box[2] - w.box[0]) * k}px;height:${(w.box[3] - w.box[1]) * k}px`; return im; };
  ['tree', 'pool', 'doghouse', 'lounger', 'bbq', 'slide', 'swing', 'treehouse', 'flowerbed'].forEach((n) => {
    const m = MAN[n]; if (!MAN[n + '_w']) return;
    (SPR[n] || []).slice(0, n === 'slide' || n === 'swing' ? 9 : 1).forEach((d) => {       // Rutsche und Schaukel stehen auch auf dem Spielplatz im Park
      const wi = lay(d, m, n + '_w', 'winl'); d.insertBefore(wi, d.im.nextSibling); d.im.style.visibility = 'hidden';
      if (MAN[n + '_ws']) lay(d, m, n + '_ws', 'snowl');
    });
  });
  // Was im Winter Pause hat: sagt es freundlich, statt Sommer zu spielen
  const pause = (n, msg, ic) => { const d = (SPR[n] || [])[0]; if (!d) return; d.dataset.act = 'wint'; d.dataset.msg = msg; d.dataset.ic = ic; };
  pause('pool', 'Der Pool ist gefroren. Im Sommer kannst du wieder baden.', '🧊'); pause('lounger', 'Brr! Auf der Liege liegt Schnee.', '❄️');
  pause('bbq', 'Der Grill macht Winterpause.', '❄️'); pause('flowerbed', 'Die Blumen schlafen unter dem Schnee.', '🌱');
  ACT.wint = (x, el) => walkTo(x - 150, 700, () => { G.face = 1; lgToast(el.dataset.msg, 3600); fx(el.dataset.ic, x, WALL - 160, 0, 3); tone(1320, 0.2, 'sine', 0.07); tone(990, 0.3, 'sine', 0.06, 0.15); });
  if (SPR.picnic) SPR.picnic.forEach((d) => { d.style.display = 'none'; });            // kein Picknick im Schnee
  document.querySelectorAll('.nfly').forEach((e) => { e.style.display = 'none'; });     // keine Glühwürmchen
  // Papa steht im Winter nicht am Grill, sondern in der Küche (er trägt ja die Schürze); nachts bleibt er dort
  if (typeof NPC !== 'undefined' && NPC.dad) { const n = NPC.dad; npcPut(n, 3900); n.home = 3900; NWR.dad = [3780, 4230]; }
  if (typeof nzSleep === 'function') { const z0 = nzSleep; nzSleep = (k) => { if (k !== 'dad') z0(k); }; }
}
/* Sommer: der Kamin brennt nicht (Blindtest 3: Feuer im Hochsommer). Eigenes Raumbild ohne Feuer, die gemalten Flammen und der Schein sind aus. */
if (!WINTER) { document.querySelectorAll('.panel img').forEach((im) => { if (im.getAttribute('src') === 'img/p_fire.jpg') im.src = 'img/p_fire_s.jpg'; }); stage.classList.add('nofire'); }
/* Nacht: im Wohnzimmer und im Schlafzimmer zeigt die Glastüre nachts den Nachthimmel (Blindtest 3: nachts war draussen heller Tag).
   Ein Bild nur von den Scheiben liegt über dem Raumbild und blendet mit der Nacht ein. Zahlen: Ort und Grösse im Raumbild (1536 x 1024). */
{
  const NW = { 'img/p_window.jpg': ['p_window_n', 577, 152, 379, 612], 'img/p_window_w.jpg': ['p_window_w_n', 577, 149, 379, 615] };
  document.querySelectorAll('.panel > img').forEach((im) => {
    const w = NW[im.getAttribute('src')]; if (!w) return;
    const k = 1153 / 1536, o = $('img', 'nwin', im.parentNode); o.src = 'img/' + w[0] + '.webp';
    o.style.cssText = `left:${w[1] * k}px;top:${w[2] * 0.75}px;width:${w[3] * k}px;height:${w[4] * 0.75}px`;
  });
}
