'use strict';
// ---------- Kleiderschrank: Outfit wählen. Neue Outfits gehen mit gesammelten Sternen auf. ----------
const WD = [['1', 'Jeansjacke', 0, 'girl_1'], ['6', 'Sport', 5, 'girl_1_o6'], ['5', 'Sommerkleid', 12, 'girl_1_o5'], ['2', 'Ballkleid', 25, 'girl_1_o2']];
const wdv = xView('wdv', '<div class="wd-msg"></div><div class="wd-row"></div>');
function wdStart() {
  const row = wdv.querySelector('.wd-row'), msg = wdv.querySelector('.wd-msg'); row.innerHTML = '';
  msg.textContent = 'Was ziehst du heute an?';
  WD.forEach(([id, name, need, img]) => {
    const open = starCount >= need, c = $('div', 'wd-card' + (id === OUT ? ' sel' : '') + (open ? '' : ' lock'), row);
    c.innerHTML = `<img src="img/${img}.webp"><b>${name}</b>` + (open ? (id === OUT ? '<small>Das trägst du</small>' : '<small>Anziehen</small>') : `<small>🔒 ab ⭐ ${need}</small>`);
    c.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      if (!open) { msg.textContent = 'Dafür brauchst du ' + need + ' Sterne. Du hast ' + starCount + '.'; tone(220, 0.15, 'square', 0.05); c.classList.remove('no'); void c.offsetWidth; c.classList.add('no'); return; }
      if (id === OUT) { msg.textContent = 'Das trägst du schon.'; return; }
      row.querySelectorAll('.wd-card').forEach((x) => x.classList.remove('sel')); c.classList.add('sel'); msg.textContent = 'Schick! ✨';
      tone(1047, 0.12, 'sine', 0.09); tone(1319, 0.12, 'sine', 0.09, 0.12); tone(1568, 0.25, 'sine', 0.09, 0.24);
      try { localStorage.setItem('th_outfit', id); } catch (_) {}
      save(); document.getElementById('fade').classList.add('on'); document.getElementById('fade').style.zIndex = 99;
      setTimeout(() => location.reload(), 650);
    });
  });
}
ACT.outfit = (x) => walkTo(x + 150, 700, () => xOpen('outfit', wdv, x, wdStart));
window.__x4 = { WD };
