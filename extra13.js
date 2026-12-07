'use strict';
// ---------- Für Eltern: Stockwerk-Schild oben rechts 4 Sekunden gedrückt halten = Spiel neu anfangen ----------
{
  const lab = document.getElementById('floorno'), box = $('div', '', stage); box.id = 'rsbox';
  box.innerHTML = '<div>Spiel wirklich neu anfangen?<br><small style="font-size:19px;font-weight:600">Alle Sterne, Sticker und Möbel gehen verloren.</small><br><b class="n">Nein, weiterspielen</b><b class="y">Ja, alles löschen</b></div>';
  let t = 0; const stop = () => clearTimeout(t);
  lab.style.pointerEvents = 'auto';
  lab.addEventListener('pointerdown', (e) => { e.stopPropagation(); stop(); t = setTimeout(() => box.classList.add('on'), 4000); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => lab.addEventListener(ev, stop));
  box.addEventListener('pointerdown', (e) => e.stopPropagation());
  box.querySelector('.n').addEventListener('pointerdown', (e) => { e.stopPropagation(); box.classList.remove('on'); });
  box.querySelector('.y').addEventListener('pointerdown', (e) => { e.stopPropagation(); window.thReset(); });
}
