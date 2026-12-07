'use strict';
// ---------- Kleiderschrank: Look wählen (geht mit Sternen auf) und die Farbe des Looks ändern ----------
const WD = [['1', 'Jeansjacke', 0, 'girl_1'], ['7', 'Hoodie', 3, 'girl_1_o7'], ['6', 'Sport', 6, 'girl_1_o6'], ['8', 'Cool', 10, 'girl_1_o8'], ['5', 'Sommerkleid', 15, 'girl_1_o5'], ['2', 'Ballkleid', 25, 'girl_1_o2']];
const wdv = xView('wdv', '<div class="wd-msg"></div><div class="wd-row"></div><div class="wd-lab">Farbe:</div><div class="wd-cols"></div>');
function wdShow(text) { closeX(); setTimeout(() => { lgToast(text, 3400); for (let i = 0; i < 4; i++) setTimeout(() => fx('✨', G.x + (i - 1.5) * 50, G.y - 150 - (i % 2) * 120, G.f, 1), i * 200); tone(1047, 0.12, 'sine', 0.08); tone(1568, 0.25, 'sine', 0.08, 0.12); }, 650); }
function wdStart() {
  const row = wdv.querySelector('.wd-row'), msg = wdv.querySelector('.wd-msg'), cols = wdv.querySelector('.wd-cols'); row.innerHTML = ''; cols.innerHTML = '';
  msg.textContent = 'Was ziehst du heute an?';
  WD.forEach(([id, name, need, img]) => {
    const open = starCount >= need, c = $('div', 'wd-card' + (id === OUT ? ' sel' : '') + (open ? '' : ' lock'), row);
    c.innerHTML = `<div class="wd-pic"><img src="img/${img}.webp"></div><b>${name}</b>` + (open ? (id === OUT ? '<small>Das trägst du</small>' : '<small>Anziehen</small>') : `<small>🔒 ab ${need} ⭐</small>`);
    if (id === OUT && cloIdx()) { const l = $('img', 'wd-cl', c.querySelector('.wd-pic')); l.src = 'img/c/' + img + '.webp'; l.style.filter = cloF(cloIdx()); }
    c.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      if (!open) { msg.textContent = 'Noch zu! Dafür brauchst du ' + need + ' Sterne, du hast ' + starCount + '.'; tone(220, 0.15, 'square', 0.05); c.classList.remove('no'); void c.offsetWidth; c.classList.add('no'); return; }
      if (id === OUT) { msg.textContent = 'Das trägst du schon. Unten kannst du die Farbe ändern.'; return; }
      row.querySelectorAll('.wd-card').forEach((x) => x.classList.remove('sel')); c.classList.add('sel'); msg.textContent = 'Schick! ✨';
      tone(1047, 0.12, 'sine', 0.09); tone(1319, 0.12, 'sine', 0.09, 0.12); tone(1568, 0.25, 'sine', 0.09, 0.24);
      try { localStorage.setItem('th_outfit', id); } catch (_) {}
      save(); document.getElementById('fade').classList.add('on'); document.getElementById('fade').style.zIndex = 99;
      setTimeout(() => location.reload(), 650);
    });
  });
  CLO_T.forEach((t, i) => {
    const s = $('div', 'wd-col' + (i === cloIdx() ? ' sel' : ''), cols); s.innerHTML = `<i style="background:${CLO_BASE[OUT]};filter:${cloF(i)}"></i>`;
    s.addEventListener('pointerdown', (e) => { e.stopPropagation(); cloSet(i); wdShow(i ? 'Schau! Dein Look hat eine neue Farbe.' : 'Schau! Dein Look hat wieder die erste Farbe.'); });
  });
}
ACT.outfit = (x) => walkTo(x + 150, 700, () => xOpen('outfit', wdv, x, wdStart));
window.__x4 = { WD };
