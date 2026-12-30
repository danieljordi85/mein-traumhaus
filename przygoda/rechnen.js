'use strict';
// ---------- Rechnen und Knobeln auf dem Niveau 1. bis 2. Klasse (Daniel 30.12.2026) ----------
// Eine Datei für beide Sprachen, in abenteuer/ und przygoda/ gleich. window.RW:
//   RW.task({ text: true })  neue Aufgabe { q, qc, num, help: [erste Hilfe, zweite Hilfe] }; text: auch Sachaufgaben
//   RW.expr(n)               Rechnung mit dem Ergebnis n als Text, höchstens 7 Zeichen, z. B. "63 − 58" für 5 (statt der nackten Zahl auf Schildern und Zetteln)
//   RW.pad(feld, aufgabe, richtig, falsch, hilfsfeld)   Zahlen-Feld mit Hilfe nach einem Fehler; zählt mit, wie gut es läuft
//   RW.riddle(), RW.logic()  Leserätsel und Knobelaufgaben
// Die Stufe (1 bis 6) wächst mit dem Kind und liegt unter <Vorsilbe>rl. Sie steigt nach einigen Aufgaben, die beim ersten Mal stimmen, und sinkt nach mehreren Fehlern.
window.RW = (() => {
  const PL = document.documentElement.lang === 'pl' || /przygoda/.test(location.pathname), KEY = (PL ? 'thpa_' : 'tha_') + 'rl', T = (d, p) => (PL ? p : d);
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), one = (a) => a[R(0, a.length - 1)], mix = (a) => a.map((v) => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
  const MAX = 6; let S = { l: 2, s: 0 }; try { const o = JSON.parse(localStorage.getItem(KEY) || 'null'); if (o && o.l >= 1 && o.l <= MAX) S = { l: o.l | 0, s: o.s | 0 }; } catch (_) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (_) {} };
  function done(ok) { S.s += ok ? 1 : -1; if (S.s >= 7) { S.s = 0; if (S.l < MAX) S.l++; } else if (S.s <= -3) { S.s = 0; if (S.l > 1) S.l--; } save(); return S.l; }

  // ----- Hilfe: die Rechnung in kleine Schritte zerlegt -----
  function hAdd(a, b) {
    if (b > a) [a, b] = [b, a]; const u = a % 10, v = b % 10, z = b - v;
    if (z && v) return `${a} + ${z} + ${v}`;
    if (!v) return a % 10 ? `${a - u} + ${z} + ${u}` : `${a / 10} + ${b / 10} = ${(a + b) / 10}`;
    if (u + v > 10) return `${a} + ${10 - u} + ${v - 10 + u}`;
    return a > 10 && u ? `${a - u} + ${u} + ${v}` : `${a} + ${b}`;
  }
  function hSub(a, b) {
    if (a - b <= 9 && b > 9) return `${b} + ? = ${a}`;
    const u = a % 10, v = b % 10, z = b - v;
    if (z && v) return `${a} − ${z} − ${v}`;
    if (!v) return u ? `${a - u} − ${b} + ${u}` : `${a / 10} − ${b / 10} = ${(a - b) / 10}`;
    if (v > u) return u ? `${a} − ${u} − ${v - u}` : `${a - 10} + ${10 - v}`;
    return u && a > 10 ? `${a - u} + ${u} − ${v}` : `${a} − ${b}`;
  }
  const hMul = (a, b) => (a <= 5 ? Array(a).fill(b).join(' + ') : `5 · ${b} + ${a - 5 === 1 ? b : (a - 5) + ' · ' + b}`);

  // ----- Zahlenpaare je Stufe: 1 bis 20 mit Zehnerübergang, 2 bis 100 ohne Übergang, 3 mit Übergang, 4 zweistellig ohne, 5 und 6 zweistellig mit Übergang -----
  function plus(l) {
    if (l <= 1) { const a = R(6, 9); return [a, R(11 - a, 9)]; }
    if (l === 2) { if (R(0, 2) === 0) { const a = R(1, 8); return [a * 10, R(1, 9 - a) * 10]; } const u = R(1, 7); return [R(2, 9) * 10 + u, R(2, 9 - u)]; }
    if (l === 3) { const u = R(3, 9); return [R(1, 8) * 10 + u, R(Math.max(3, 11 - u), 9)]; }
    if (l === 4) { const u = R(1, 7), z = R(1, 7); return [z * 10 + u, R(1, 8 - z) * 10 + R(1, 9 - u)]; }
    const u = R(3, 9), z = R(1, 7); return [z * 10 + u, R(1, Math.max(1, 8 - z)) * 10 + R(11 - u, 9)];
  }
  function minus(l) {
    if (l <= 1) { const a = R(11, 18); return [a, R(a - 9, 9)]; }
    if (l === 2) { if (R(0, 2) === 0) { const a = R(3, 10); return [a * 10, R(1, a - 1) * 10]; } const u = R(3, 9); return [R(2, 9) * 10 + u, R(2, u - 1)]; }
    if (l === 3) { const u = R(0, 6); return [R(2, 9) * 10 + u, R(Math.max(3, u + 1), 9)]; }
    if (l === 4) { const u = R(2, 9), z = R(3, 9); return [z * 10 + u, R(1, z - 1) * 10 + R(1, u - 1)]; }
    const u = R(1, 7), z = R(3, 9); return [z * 10 + u, R(1, z - 2) * 10 + R(u + 1, 9)];
  }
  const TAB = { 3: [2, 5, 10], 4: [2, 3, 4, 5, 10], 5: [3, 4, 5, 6], 6: [3, 4, 6, 7, 8, 9] };
  function mal(l) { const t = one(TAB[Math.min(MAX, Math.max(3, l))]), k = R(2, 9); return Math.random() < 0.5 ? [k, t] : [t, k]; }
  const lvl = () => (Math.random() < 0.3 ? Math.max(1, S.l - 1) : S.l);
  const D = (t) => String(t).replace(/([\d?]) : (?=[\d?])/g, '$1 ∶ ');   // eigenes Zeichen fürs Geteilt: der normale Doppelpunkt trennt beim Vorlesen Sätze
  function calc() {
    const l = lvl(), k = Math.random(), Q = (q, num, ...help) => ({ q: D(q), qc: 'calc' + (q.length > 13 ? ' l3' : q.length > 10 ? ' l2' : ''), num, help: help.map(D) });
    if (l === 2 && k < 0.2) { const n = R(6, 25); return Q(`${n} + ${n} = ?`, 2 * n, hAdd(n, n)); }
    if (l >= 3 && k < 0.3) { const [a, b] = mal(l); return Q(`${a} · ${b} = ?`, a * b, hMul(a, b)); }
    if (l >= 3 && k < 0.45) { const r = l === 3 ? R(2, 9) * 10 : R(4, 10) * 10, b = R(3, l === 3 ? 9 : r - 12); return Q(`${r - b} + ? = ${r}`, b, `${r} − ${r - b}`); }
    if (l >= 5 && k < 0.58) { const [a, b] = mal(l); return R(0, 1) ? Q(`? · ${b} = ${a * b}`, a, a > 4 ? `${b}, ${2 * b}, ${3 * b} … ${a * b}` : Array.from({ length: a }, (_, i) => (i + 1) * b).join(', ')) : Q(`${a * b} : ${b} = ?`, a, `? · ${b} = ${a * b}`); }
    if (l >= 6 && k < 0.72) { const [a, b] = mal(5), c = R(2, 9); return Q(`${a} · ${b} + ${c} = ?`, a * b + c, `${a * b} + ${c}`); }
    if (l >= 4 && k < 0.7) { const u = R(2, 8), a = R(1, 5) * 10 + u, c = R(1, 3) * 10 + 10 - u, b = R(3, 9); return Q(`${a} + ${b} + ${c} = ?`, a + b + c, `${a} + ${c} = ${a + c}`, `${a + c} + ${b}`); }
    if (Math.random() < 0.5) { const [a, b] = plus(l); return Q(`${a} + ${b} = ?`, a + b, hAdd(a, b)); }
    const [a, b] = minus(l); return Q(`${a} − ${b} = ?`, a - b, hSub(a, b));
  }

  // ----- Sachaufgaben: kurz, zum Selberlesen -----
  const STORY = [
    [1, (l) => { const [a, b] = plus(l); return [`Du hast ${a} Sticker. Oma schenkt dir noch ${b}. Wie viele hast du jetzt?`, a + b, `${a} + ${b}`, hAdd(a, b)]; }],
    [1, (l) => { const [a, b] = minus(l); return [`Im Zug sitzen ${a} Kinder. ${b} steigen aus. Wie viele Kinder sind noch im Zug?`, a - b, `${a} − ${b}`, hSub(a, b)]; }],
    [1, (l) => { const [a, b] = minus(l); return [`Dein Buch hat ${a} Seiten. Du hast schon ${b} gelesen. Wie viele Seiten fehlen noch?`, a - b, `${a} − ${b}`, hSub(a, b)]; }],
    [1, (l) => { const [a, b] = minus(l); return [`Du hast ${a} Muscheln. Dein Freund hat ${b}. Wie viele Muscheln hast du mehr?`, a - b, `${a} − ${b}`, hSub(a, b)]; }],
    [1, (l) => { const [a, b] = plus(l); return [`Im Stall sind ${a} Hühner. Auf der Wiese sind ${b}. Wie viele Hühner sind es zusammen?`, a + b, `${a} + ${b}`, hAdd(a, b)]; }],
    [2, () => { const a = 2 * R(6, 20); return [`In der Schachtel sind ${a} Farbstifte. Die Hälfte ist gespitzt. Wie viele sind gespitzt?`, a / 2, `${a} : 2`, `? + ? = ${a}`]; }],
    [2, () => { const a = R(2, 9); return [`${a} Ponys brauchen neue Hufeisen. Jedes Pony hat 4 Hufe. Wie viele Hufeisen brauchst du?`, a * 4, `${a} · 4`, hMul(a, 4)]; }],
    [2, () => { const a = R(3, 9), b = one([2, 5]); return [`Ein Eis kostet ${b} Franken. Du kaufst ${a} Eis. Wie viel bezahlst du?`, a * b, `${a} · ${b}`, hMul(a, b)]; }],
    [3, () => { const a = R(3, 6), b = R(2, 6); return [`Du verteilst ${a * b} Kekse an ${b} Kinder. Alle bekommen gleich viele. Wie viele Kekse bekommt jedes Kind?`, a, `${a * b} : ${b}`, `? · ${b} = ${a * b}`]; }],
    [3, () => { const b = R(6, 9), a = R(4, 8); return [`Du bist ${b} Jahre alt. Deine Cousine ist ${a} Jahre älter. Wie alt ist sie in 10 Jahren?`, a + b + 10, `${b} + ${a}`, `${a + b} + 10`]; }],
    [4, () => { const a = R(3, 8), n = 2, r = one([20, 30, 50]); return [`Du hast ${r} Franken. Du kaufst ${n} Hefte. Ein Heft kostet ${a} Franken. Wie viel Geld bleibt übrig?`, r - n * a, `${n} · ${a} = ${n * a}`, `${r} − ${n * a}`]; }],
    [4, () => { const a = R(2, 7), b = R(2, 5); return [`Auf der Wiese sind ${a} Enten und ${b} Hunde. Wie viele Beine sind das zusammen?`, a * 2 + b * 4, `${a} · 2 + ${b} · 4`, `${a * 2} + ${b * 4}`]; }],
    [5, () => { const a = R(4, 9), b = R(3, 6), c = R(2, 9); return [`${b} Körbe sind voll. In jedem sind ${a} Äpfel. ${c} Äpfel liegen noch im Gras. Wie viele Äpfel sind es?`, a * b + c, `${b} · ${a} = ${a * b}`, `${a * b} + ${c}`]; }],
  ];
  // Polnisch: das Kind hört die Aufgabe, darum feste Sätze. Eine Aufgabe kommt erst dran, wenn ihr Satz aufgenommen ist.
  const STORY_PL = [
    [1, 'Masz 8 naklejek. Babcia daje ci jeszcze 7. Ile masz teraz?', 15, '8 + 7', '8 + 2 + 5'],
    [1, 'W pociągu siedzi 15 dzieci. Wysiada 8. Ile dzieci zostaje?', 7, '15 − 8', '15 − 5 − 3'],
    [2, 'Masz 34 naklejki. Dostajesz jeszcze 5. Ile masz teraz?', 39, '34 + 5', '30 + 4 + 5'],
    [2, 'Cztery kucyki potrzebują nowych podków. Każdy ma 4 kopyta. Ile podków potrzebujesz?', 16, '4 · 4', '4 + 4 + 4 + 4'],
    [2, 'Jedna porcja lodów kosztuje 5 złotych. Kupujesz trzy porcje. Ile płacisz?', 15, '3 · 5', '5 + 5 + 5'],
    [2, 'W pudełku jest 18 kredek. Połowa jest zatemperowana. Ile kredek jest zatemperowanych?', 9, '18 : 2', '? + ? = 18'],
    [3, 'Twoja książka ma 50 stron. Przeczytałaś już 36. Ile stron jeszcze zostało?', 14, '50 − 36', '36 + ? = 50'],
    [3, 'Rozdzielasz 12 ciastek po równo między troje dzieci. Ile ciastek dostaje każde dziecko?', 4, '12 : 3', '? · 3 = 12'],
    [3, 'Masz 38 muszelek i znajdujesz jeszcze 7. Ile masz muszelek?', 45, '38 + 7', '38 + 2 + 5'],
    [4, 'Masz 20 złotych. Kupujesz dwa zeszyty po 4 złote. Ile pieniędzy ci zostaje?', 12, '2 · 4 = 8', '20 − 8'],
    [4, 'Na łące są 3 kaczki i 2 psy. Ile nóg mają razem?', 14, '3 · 2 + 2 · 4', '6 + 8'],
    [5, 'W czterech koszykach jest po 6 jabłek. W trawie leżą jeszcze 3. Ile jest jabłek?', 27, '4 · 6 = 24', '24 + 3'],
  ];
  const voiced = (t) => { try { return !!voKey(voNorm(t)); } catch (_) { return false; } };
  let last = null;
  function story() {
    if (PL) { const P = STORY_PL.filter((s) => s[0] <= S.l && s[0] >= S.l - 2 && s !== last && voiced(s[1])); if (!P.length) return calc(); last = one(P); return { q: last[1], qc: 'satz', num: last[2], help: last.slice(3).map(D) }; }
    const l = lvl(), P = STORY.filter((s) => s[0] <= l && s !== last), s = last = one(P), [q, num, ...help] = s[1](l); return { q, qc: 'satz', num, help: help.map(D) };
  }
  let tn = 0;
  const task = (o) => (o && o.text && ++tn % 3 === 0 ? story() : calc());

  // ----- Rechnung zu einem festen Ergebnis -----
  function expr(n, o) {
    const l = Math.max(1, (o && o.l) || S.l), C = [], add = (w, f) => { for (let i = 0; i < w; i++) C.push(f); };
    if (l >= 3 && n > 3) for (let a = 2; a <= 10; a++) if (n % a === 0 && n / a >= 2 && n / a <= 10) add(1, () => `${a} · ${n / a}`);
    if (l >= 5 && n >= 2 && n <= 10) add(2, () => { const b = R(2, 6); return `${n * b} : ${b}`; });
    if (n < 11) {   // kleine Ergebnisse: Minus ist spannender als Plus
      add(3, () => { const a = l <= 2 ? R(Math.max(11, n + 2), Math.max(12, n + 9)) : l === 3 ? R(21, 50) : R(31, 99); return `${a} − ${a - n}`; });
      if (n >= 5 && o && o.long) add(2, () => { const c = R(3, 9), a = n + c > 12 ? R(4, n + c - 4) : R(2, n + c - 2); return `${a} + ${n + c - a} − ${c}`; });
    } else {
      add(2, () => { const b = l <= 3 ? R(3, Math.min(9, n - 3)) : R(3, n - 4); return `${n - b} + ${b}`; });
      add(2, () => { const b = l <= 3 ? R(3, 9) : R(3, Math.max(4, 99 - n)); return `${n + b} − ${b}`; });
    }
    return D(one(C)());
  }

  // ----- Zahlen-Feld mit Hilfe -----
  function pad(host, t, onOk, onNo, helpEl) {   // ohne hilfsfeld erscheint die Hilfe als Blase über den Tasten
    let miss = 0, el = helpEl || null; const H = t.help || [], clear = () => { if (!el) return; if (helpEl) { el.textContent = ''; el.classList.remove('rwh'); } else { el.remove(); el = null; } }; clear();
    return numPad(host, t.num, (b) => { done(miss === 0); clear(); if (onOk) onOk(b); }, (b) => {
      miss++; if (H.length) { if (!el) el = $('div', 'rw-tip', host); el.textContent = '💡 ' + H[Math.min(H.length, miss) - 1]; el.classList.add('rwh'); } if (onNo) onNo(b); });
  }
  const help = (a, op, b) => (op === '+' ? hAdd(a, b) : op === '·' ? hMul(a, b) : op === '∶' ? `? · ${b} = ${a}` : hSub(a, b));   // Hilfe zu einer fertigen Rechnung

  // ----- Leserätsel: zuerst das richtige Bild, dann drei, die auch passen könnten -----
  const RID = [
    ['🕷️ 🐜 🐝 🦋', 'Ich habe acht Beine und baue ein Netz.', 'Mam osiem nóg i tkam sieć.'],
    ['🐌 🐇 🐍 🦔', 'Ich trage mein Haus auf dem Rücken und bin sehr langsam.', 'Noszę swój domek na plecach i jestem bardzo powolny.'],
    ['🐧 🦉 🦜 🦅', 'Ich bin ein Vogel, aber ich kann nicht fliegen. Dafür schwimme ich gut.', 'Jestem ptakiem, ale nie umiem latać. Za to dobrze pływam.'],
    ['🦋 🐝 🐞 🐦', 'Zuerst war ich eine Raupe. Jetzt habe ich bunte Flügel.', 'Najpierw byłem gąsienicą. Teraz mam kolorowe skrzydła.'],
    ['🦔 🐿️ 🐭 🐰', 'Bei Gefahr rolle ich mich zu einer Kugel mit Stacheln.', 'Gdy się boję, zwijam się w kulkę z kolcami.'],
    ['🐿️ 🦔 🦊 🐰', 'Ich klettere auf Bäume und sammle Nüsse für den Winter.', 'Wspinam się na drzewa i zbieram orzechy na zimę.'],
    ['🦉 🐓 🦆 🕊️', 'Ich schlafe am Tag und jage in der Nacht. Ich habe grosse Augen.', 'Śpię w dzień, a poluję w nocy. Mam duże oczy.'],
    ['🐓 🐷 🐑 🐮', 'Ich wecke am Morgen den ganzen Bauernhof.', 'Rano budzę całe gospodarstwo.'],
    ['☂️ 🧤 🎩 🕶️', 'Du spannst mich auf, wenn es regnet.', 'Otwierasz mnie, gdy pada deszcz.'],
    ['⏰ 🌡️ 📅 🔔', 'Ich habe Zeiger, aber keine Finger.', 'Mam wskazówki, ale nie mam palców.'],
    ['🔑 🔨 ✂️ 🔦', 'Ich bin klein, aber ich kann eine grosse Türe öffnen.', 'Jestem mały, ale potrafię otworzyć duże drzwi.'],
    ['⛵ 🚂 🚲 🚌', 'Ich fahre ohne Räder. Der Wind schiebt mich.', 'Płynę bez kół. Popycha mnie wiatr.'],
    ['🚲 🏍️ 🚗 🚜', 'Ich habe zwei Räder, aber keinen Motor.', 'Mam dwa koła, ale nie mam silnika.'],
    ['🚂 🚌 🚚 ✈️', 'Ich fahre auf Schienen und ziehe viele Wagen.', 'Jadę po szynach i ciągnę wiele wagonów.'],
    ['✈️ 🦅 🦋 🚀', 'Ich habe zwei Flügel, aber ich bin kein Tier.', 'Mam dwa skrzydła, ale nie jestem zwierzęciem.'],
    ['🥕 🍊 🎃 🍅', 'Ich bin orange und wachse unter der Erde.', 'Jestem pomarańczowa i rosnę pod ziemią.'],
    ['🍓 🍒 🍎 🍉', 'Ich bin rot. Meine kleinen Kerne sind aussen.', 'Jestem czerwona. Moje małe pestki są na zewnątrz.'],
    ['🍉 🍎 🥒 🍓', 'Aussen bin ich grün und innen rot.', 'Na zewnątrz jestem zielony, a w środku czerwony.'],
    ['🧅 🥔 🍌 🥕', 'Wer mich schneidet, muss manchmal weinen.', 'Kto mnie kroi, czasem musi płakać.'],
    ['🥔 🥕 🍅 🌽', 'Aus mir macht man Pommes und Püree.', 'Robi się ze mnie frytki i purée.'],
    ['⛄ 🧸 🎅 🐰', 'Ich stehe im Garten. Wenn die Sonne warm scheint, werde ich immer kleiner.', 'Stoję w ogrodzie. Gdy słońce mocno grzeje, robię się coraz mniejszy.'],
    ['🌈 ☀️ ⭐ 🌙', 'Ich habe viele Farben. Du siehst mich, wenn Regen und Sonne zusammenkommen.', 'Mam wiele kolorów. Widać mnie, gdy spotkają się deszcz i słońce.'],
    ['🌙 ☀️ ⭐ ☁️', 'Manchmal bin ich ganz rund, manchmal nur eine schmale Sichel.', 'Czasem jestem okrągły, a czasem tylko wąski jak rogalik.'],
    ['🦒 🐘 🦓 🐪', 'Mit meinem langen Hals fresse ich Blätter von hohen Bäumen.', 'Dzięki długiej szyi jem liście z wysokich drzew.'],
    ['🐘 🦏 🦛 🐋', 'Ich bin das grösste Tier an Land. Mit meiner Nase kann ich trinken und duschen.', 'Jestem największym zwierzęciem na lądzie. Nosem nabieram wodę.'],
    ['🐋 🦈 🐙 🐟', 'Ich lebe im Meer, aber ich bin kein Fisch. Zum Atmen tauche ich auf.', 'Żyję w morzu, ale nie jestem rybą. Wypływam, żeby oddychać.'],
    ['🐙 🦀 🐠 🕷️', 'Ich habe acht Arme und lebe im Meer.', 'Mam osiem ramion i żyję w morzu.'],
    ['🦀 🐙 🐢 ✂️', 'Ich laufe seitwärts und habe zwei Scheren.', 'Chodzę bokiem i mam dwa szczypce.'],
    ['🦘 🐇 🐒 🐻', 'Mein Baby wohnt in einem Beutel an meinem Bauch.', 'Moje dziecko mieszka w torbie na moim brzuchu.'],
    ['🦓 🐼 🐄 🐎', 'Ich sehe aus wie ein Pferd mit Streifen.', 'Wyglądam jak koń w paski.'],
    ['🐸 🦆 🐟 🦎', 'Zuerst war ich eine Kaulquappe ohne Beine. Heute hüpfe ich.', 'Najpierw byłam kijanką bez nóg. Dziś skaczę.'],
    ['🐝 🦋 🐞 🐻', 'Ich fliege von Blüte zu Blüte und mache Honig.', 'Latam z kwiatka na kwiatek i robię miód.'],
    ['📖 🌳 🍁 ✏️', 'Ich habe viele Blätter, aber ich bin kein Baum.', 'Mam dużo kartek i opowiadam historie, ale nie mówię.'],
    ['✏️ 📖 📏 🖌️', 'Wenn du mich spitzt, werde ich kürzer.', 'Gdy mnie temperujesz, robię się krótszy.'],
    ['📏 ⚖️ ⏰ ✏️', 'Mit mir findest du heraus, wie lang etwas ist.', 'Dzięki mnie wiesz, jak długa jest jakaś rzecz.'],
    ['⚖️ 📏 🌡️ ⏰', 'Mit mir findest du heraus, wie schwer etwas ist.', 'Dzięki mnie wiesz, ile waży jakaś rzecz.'],
    ['🌡️ ⏰ 📏 ⚖️', 'Bei Fieber zeige ich eine hohe Zahl.', 'Gdy masz gorączkę, pokazuję wysoką liczbę.'],
    ['🍦 🍰 🍪 🍎', 'Iss mich schnell, sonst tropfe ich auf deine Hand.', 'Jedz mnie szybko, bo zacznę kapać na rękę.'],
    ['🧊 🔥 🪨 🧂', 'Zuerst war ich Wasser. Dann wurde es sehr kalt.', 'Najpierw byłem wodą. Potem zrobiło się bardzo zimno.'],
    ['🪞 🖼️ 🪟 📷', 'Du schaust mich an und siehst dich selber.', 'Patrzysz na mnie i widzisz siebie.'],
  ];
  let ridBag = [];
  function riddle() {   // Polnisch: nur Rätsel, deren Satz aufgenommen ist, sonst null
    if (!ridBag.length) ridBag = mix(RID.map((_, i) => i).filter((i) => !PL || voiced(RID[i][2]))); if (!ridBag.length) return null;
    const r = RID[ridBag.pop()], a = r[0].split(' '), o = mix(a); return { q: r[PL ? 2 : 1], qc: 'satz', opts: o, oc: 'pic', ok: o.indexOf(a[0]) };
  }

  // ----- Knobeln im Baumhaus: Muster, Zahlenreihen, Zahlenmauern, fehlende Zahlen, was passt nicht dazu -----
  const SH = ['🔴', '🔵', '🟡', '🟢', '🟣', '⭐', '❤️', '🌸', '🦋', '🍎'], LM = T('Welche Zahl fehlt? Tippe sie ein.', 'Której liczby brakuje? Wpisz ją.');
  const ODD = [['🍎🍌🍓🍒🍐', '🥕🥦🧅'], ['🥕🥦🧅🌽🥒', '🍓🍌🍒'], ['🐦🦆🦉🐧🦜', '🦋🐝'], ['🐟🐙🐋🦀🐬', '🐿️🦊🐓'], ['🚗🚌🚲🚚🚜', '⛵✈️'], ['🎸🎹🥁🎺🎻', '📖⏰'], ['⛄🧣🧤❄️⛸️', '🌻🍉🏖️'], ['✏️📏✂️📐🖍️', '🥄🔑🧦'], ['🐮🐷🐑🐴🐐', '🦁🐘🐧']];
  const cut = (s) => (typeof Intl !== 'undefined' && Intl.Segmenter ? [...new Intl.Segmenter('de', { granularity: 'grapheme' }).segment(s)].map((x) => x.segment) : Array.from(s).reduce((a, c) => { if (c === '\uFE0F' && a.length) a[a.length - 1] += c; else a.push(c); return a; }, []));
  let lk = -1;
  function logic() {
    let k; do { k = R(0, 4); } while (k === lk); lk = k; const l = S.l;
    if (k === 0) {   // Muster: vier oder fünf Teile, zweimal ganz zu sehen
      const [a, b, c, d] = mix(SH), p = one(l < 3 ? [[a, b, b, c], [a, a, b, c], [a, b, c, b], [a, b, a, c]] : [[a, b, b, c], [a, b, a, c], [a, b, c, b], [a, a, b, b, c], [a, b, a, c, b]]), n = p.length === 4 ? R(8, 9) : 10, row = []; for (let i = 0; i < n; i++) row.push(p[i % p.length]);
      return { msg: T('Was kommt als Nächstes?', 'Co będzie następne?'), row: row.concat('❓'), opts: mix([a, b, c, d]), ok: p[n % p.length] };
    }
    if (k === 1) {   // Zahlenreihe, die Lücke kann überall sein
      let s, q = R(0, 9);
      if (l >= 3 && q < 2) { let a = R(1, 5); s = []; for (let i = 0; i < 5; i++) { s.push(a); a *= 2; } }
      else if (l >= 4 && q < 5) { let a = R(1, 20); const e = R(1, 3), f = e + R(1, 4); s = []; for (let i = 0; i < 6; i++) { s.push(a); a += i % 2 ? f : e; } }
      else { const st = one(l <= 2 ? [3, 4, 5, 10] : l <= 4 ? [3, 4, 6, 8, 9] : [6, 7, 8, 9, 11, 12]), up = R(0, 1), a = up ? R(1, 99 - 5 * st) : R(5 * st, 100); s = [0, 1, 2, 3, 4].map((i) => a + (up ? i : -i) * st); }
      const h = R(0, 2) ? s.length - 1 : R(1, s.length - 2), ok = s[h]; s[h] = '❓'; return { msg: LM, row: s.map(String), num: true, ok: String(ok), opts: [] };
    }
    if (k === 2) {   // Zahlenmauer: zwei Steine nebeneinander ergeben den Stein darüber
      const m = l <= 2 ? 9 : l <= 4 ? 16 : 25, a = R(2, m), b = R(1, m), c = R(2, m), W = [a + 2 * b + c, a + b, b + c, a, b, c];
      const [hide, ok] = one(l <= 2 ? [[[0, 1], 0], [[0, 2], 0], [[3, 0], 3], [[5, 0], 5]] : [[[0, 1, 2], 0], [[1, 4, 0], 0], [[0, 3], 3], [[2, 4], 4], [[1, 3], 1]]);
      const cell = (i) => `<b class="${i === ok ? 'q' : hide.includes(i) ? 'e' : ''}">${i === ok ? '❓' : hide.includes(i) ? '' : W[i]}</b>`;
      return { msg: LM, html: `<div class="rw-wall"><p>${cell(0)}</p><p>${cell(1)}${cell(2)}</p><p>${cell(3)}${cell(4)}${cell(5)}</p></div>`, row: [], num: true, ok: String(W[ok]), opts: [] };
    }
    if (k === 3) {   // Zahl in der Mitte fehlt
      const [a, b] = l <= 2 ? (R(0, 1) ? [R(1, 9) * 10, 0] : plus(3)) : plus(Math.min(5, l + 1)); let e, ok;
      if (!b) { const u = R(2, 8); ok = u; e = [a - u, '+', '❓', '=', a]; } else if (R(0, 1)) { ok = b; e = [a, '+', '❓', '=', a + b]; } else { ok = b; e = [a + b, '−', '❓', '=', a]; }
      return { msg: LM, row: e.map(String), num: true, ok: String(ok), opts: [] };
    }
    const M = T('Was passt nicht dazu? Tippe es an!', 'Co tu nie pasuje? Dotknij tego!');
    if (R(0, 1)) {   // Zahlen: gerade und ungerade oder eine Malreihe
      const f = l <= 2 ? one([2, 5, 10]) : one([2, 3, 4, 5]), S0 = new Set(); while (S0.size < 4) S0.add(f * R(f === 10 ? 1 : 3, f === 10 ? 9 : f === 2 ? 40 : 10));
      let x; do { x = R(11, 60); } while (x % f === 0 || (f === 10 && x % 5 === 0) || S0.has(x)); const o = mix([...S0].concat(x)).map(String); return { msg: M, row: [], opts: o, ok: String(x), odd: true };
    }
    const g = one(ODD), x = one(cut(g[1])), o = mix(mix(cut(g[0])).slice(0, 4).concat(x)); return { msg: M, row: [], opts: o, ok: x, odd: true };
  }

  return { PL, task, calc, story, expr, done, pad, riddle, logic, help, R, one, mix, lv: () => S.l, set: (l) => { S = { l, s: 0 }; }, RID, STORY, STORY_PL, ODD, cut };
})();
