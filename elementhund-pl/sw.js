// Offline-Modus: alles im Speicher halten, zuerst aus dem Speicher laden.
// Bei einer neuen Version werden nur die geänderten Dateien neu geholt, der Rest wird aus dem alten Speicher übernommen.
const CACHE = 'pieszywiolow-40c560e0f3';
const FILES = [["./", "1a617b604a59"], ["app.js", "a6821fc4a85d"], ["fonts/andika-400.woff2", "d3b664e808ca"], ["fonts/andika-700.woff2", "86ae62508c72"], ["fonts/andika-ext-400.woff2", "ba764ac59a68"], ["fonts/andika-ext-700.woff2", "6a5648295265"], ["icon2-180.png", "f13f1e07b1c6"], ["icon2-192.png", "7e28ffcb8437"], ["icon2-512.png", "edf03e406237"], ["img/k_b1_blitz.webp", "7f6d84f81353"], ["img/k_b2_stromkreis.webp", "6fc40900cf78"], ["img/k_b3_leiter.webp", "e63a6d6c421e"], ["img/k_b4_magnet.webp", "e08b3b26139b"], ["img/k_b5_kraftwerk.webp", "6a5492dd3a59"], ["img/k_b6_blitzableiter.webp", "fa42587e7977"], ["img/k_f1_vulkan.webp", "631ed191caf4"], ["img/k_f2_feuerdreieck.webp", "a659c51e729a"], ["img/k_f3_lava_gestein.webp", "02b566c2eb52"], ["img/k_f4_sonne.webp", "95a09b9ef816"], ["img/k_f5_thermometer.webp", "f293d37e3128"], ["img/k_f6_loeschen.webp", "4d4e661663d3"], ["img/k_i1_gletscher.webp", "1128719695f6"], ["img/k_i2_schneeflocke.webp", "9f9abb7d2337"], ["img/k_i3_eisbaer_pinguin.webp", "8558aaf6e5a1"], ["img/k_i4_gefrieren.webp", "a0e32f4f82da"], ["img/k_i5_lawinenhund.webp", "5a5ee86cc358"], ["img/k_i6_polarlicht.webp", "f1317d0f0651"], ["img/k_p1_fliegenpilz.webp", "f6ffb383d02f"], ["img/k_p2_pfeilgiftfrosch.webp", "a6e6ca5d1552"], ["img/k_p3_biene.webp", "b53016cdae9e"], ["img/k_p4_pflanze.webp", "b9df068d0e2d"], ["img/k_p5_nahrungskette.webp", "81cdf6210ef5"], ["img/k_p6_brennnessel.webp", "40d05df1ffe8"], ["img/k_s1_wind.webp", "b0355e3555a0"], ["img/k_s2_windrad.webp", "3c876c8d502d"], ["img/k_s3_kamel.webp", "57318ccc91c5"], ["img/k_s4_kaktus.webp", "d103d5e13abc"], ["img/k_s5_wueste.webp", "4855aaf67b4d"], ["img/k_s6_tornado.webp", "b9fec2cd198e"], ["img/k_s7_pyramide.webp", "c4ad37067593"], ["img/k_w1_wasserkreislauf.webp", "ec428279690e"], ["img/k_w2_eis_wasser_dampf.webp", "8cb617652360"], ["img/k_w3_schwimmen_sinken.webp", "a7e8bd6c3a50"], ["img/k_w4_ebbe_flut.webp", "de6441b44e30"], ["img/k_w5_regenbogen.webp", "0dff138bd1f0"], ["img/k_w6_wal.webp", "57fb2ac64973"], ["img/k_x1_kompass.webp", "90bcc7c7979c"], ["img/k_x2_hundenase.webp", "5ab0260c7b4b"], ["img/k_x3_mond.webp", "3ec6e3a6f0c0"], ["img/k_x4_planeten.webp", "e1ba10523eea"], ["img/k_x5_schweiz.webp", "3645cdd529ba"], ["img/k_x6_schatten.webp", "1948b9fb43cc"], ["img/por_flocke.webp", "7c6830108330"], ["img/por_frostriese.webp", "7a493d60d81e"], ["img/por_kraemer.webp", "a29032aade9e"], ["img/por_professor.webp", "672a5f130e4c"], ["img/por_sandwurm.webp", "746816cd3d69"], ["img/por_schattenkoenig.webp", "7ee6cbfdbaff"], ["img/por_sigma.webp", "42c77ab394da"], ["img/por_sphinx.webp", "1ae927df9123"], ["img/por_welpe.webp", "074d25a11cbc"], ["img/titel.webp", "4b154b402b5a"], ["index.html", "1a617b604a59"], ["manifest.webmanifest", "fd2608b0de03"]];
const abs = (p) => new URL(p, self.registration.scope).href;
self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    let old = null, oldMap = {};
    for (const k of await caches.keys()) {
      if (k === CACHE || k.indexOf('pieszywiolow-') !== 0) continue;
      const oc = await caches.open(k), m = await oc.match(abs('__manifest'));
      if (m) { old = oc; oldMap = await m.json(); }
    }
    let i = 0;
    const work = async () => {
      while (i < FILES.length) {
        const [p, h] = FILES[i++], u = abs(p);
        if (old && oldMap[p] === h) { const r = await old.match(u); if (r) { await c.put(u, r); continue; } }
        const r = await fetch(new Request(u, { cache: 'reload' }));
        if (!r.ok) throw new Error('Laden fehlgeschlagen: ' + p);
        await c.put(u, r);
      }
    };
    await Promise.all([0, 1, 2, 3, 4, 5].map(work));
    const map = {}; FILES.forEach(([p, h]) => { map[p] = h; });
    await c.put(abs('__manifest'), new Response(JSON.stringify(map), { headers: { 'Content-Type': 'application/json' } }));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k.indexOf('pieszywiolow-') === 0).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, {ignoreSearch: true});
    if (hit) return hit;
    return fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
  }));
});
