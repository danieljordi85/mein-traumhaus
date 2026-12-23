// Offline-Modus: alles im Speicher halten, zuerst aus dem Speicher laden.
// Bei einer neuen Version werden nur die geänderten Dateien neu geholt, der Rest wird aus dem alten Speicher übernommen.
const CACHE = 'pieszywiolow-ab2dd6d07d';
const FILES = [["./", "42cd725c3314"], ["app.js", "9cf45ef5032a"], ["fonts/andika-400.woff2", "d3b664e808ca"], ["fonts/andika-700.woff2", "86ae62508c72"], ["fonts/andika-ext-400.woff2", "ba764ac59a68"], ["fonts/andika-ext-700.woff2", "6a5648295265"], ["icon2-180.png", "f13f1e07b1c6"], ["icon2-192.png", "7e28ffcb8437"], ["icon2-512.png", "edf03e406237"], ["img/k_b1_blitz.webp", "7f6d84f81353"], ["img/k_b2_stromkreis.webp", "6fc40900cf78"], ["img/k_b3_leiter.webp", "e63a6d6c421e"], ["img/k_b4_magnet.webp", "e08b3b26139b"], ["img/k_b5_kraftwerk.webp", "6a5492dd3a59"], ["img/k_b6_blitzableiter.webp", "fa42587e7977"], ["img/k_f1_vulkan.webp", "631ed191caf4"], ["img/k_f2_feuerdreieck.webp", "a659c51e729a"], ["img/k_f3_lava_gestein.webp", "02b566c2eb52"], ["img/k_f4_sonne.webp", "95a09b9ef816"], ["img/k_f5_thermometer.webp", "f293d37e3128"], ["img/k_f6_loeschen.webp", "4d4e661663d3"], ["img/k_h1_flugsaurier.webp", "251c632de673"], ["img/k_h2_spiegel.webp", "dc1355b940ff"], ["img/k_h3_mondsprung.webp", "ed853373c932"], ["img/k_h4_walgesang.webp", "ee60a80ad689"], ["img/k_h5_donner.webp", "911dd1f6abd5"], ["img/k_h6_bergluft.webp", "0bf092c5660c"], ["img/k_i1_gletscher.webp", "1128719695f6"], ["img/k_i2_schneeflocke.webp", "9f9abb7d2337"], ["img/k_i3_eisbaer_pinguin.webp", "8558aaf6e5a1"], ["img/k_i4_gefrieren.webp", "a0e32f4f82da"], ["img/k_i5_lawinenhund.webp", "5a5ee86cc358"], ["img/k_i6_polarlicht.webp", "f1317d0f0651"], ["img/k_p1_fliegenpilz.webp", "f6ffb383d02f"], ["img/k_p2_pfeilgiftfrosch.webp", "a6e6ca5d1552"], ["img/k_p3_biene.webp", "b53016cdae9e"], ["img/k_p4_pflanze.webp", "b9df068d0e2d"], ["img/k_p5_nahrungskette.webp", "81cdf6210ef5"], ["img/k_p6_brennnessel.webp", "40d05df1ffe8"], ["img/k_s1_wind.webp", "b0355e3555a0"], ["img/k_s2_windrad.webp", "3c876c8d502d"], ["img/k_s3_kamel.webp", "57318ccc91c5"], ["img/k_s4_kaktus.webp", "d103d5e13abc"], ["img/k_s5_wueste.webp", "4855aaf67b4d"], ["img/k_s6_tornado.webp", "b9fec2cd198e"], ["img/k_s7_pyramide.webp", "c4ad37067593"], ["img/k_w1_wasserkreislauf.webp", "ec428279690e"], ["img/k_w2_eis_wasser_dampf.webp", "8cb617652360"], ["img/k_w3_schwimmen_sinken.webp", "a7e8bd6c3a50"], ["img/k_w4_ebbe_flut.webp", "de6441b44e30"], ["img/k_w5_regenbogen.webp", "0dff138bd1f0"], ["img/k_w6_wal.webp", "57fb2ac64973"], ["img/k_x1_kompass.webp", "90bcc7c7979c"], ["img/k_x2_hundenase.webp", "5ab0260c7b4b"], ["img/k_x3_mond.webp", "3ec6e3a6f0c0"], ["img/k_x4_planeten.webp", "e1ba10523eea"], ["img/k_x5_schweiz.webp", "3645cdd529ba"], ["img/k_x6_schatten.webp", "1948b9fb43cc"], ["img/por_drache.webp", "542d54285821"], ["img/por_drachenmutter.webp", "71b1ccc35aad"], ["img/por_flocke.webp", "7c6830108330"], ["img/por_frostriese.webp", "7a493d60d81e"], ["img/por_kraemer.webp", "a29032aade9e"], ["img/por_professor.webp", "672a5f130e4c"], ["img/por_sandwurm.webp", "746816cd3d69"], ["img/por_schattenkoenig.webp", "7ee6cbfdbaff"], ["img/por_sigma.webp", "42c77ab394da"], ["img/por_sphinx.webp", "1ae927df9123"], ["img/por_sturmdrache.webp", "e7b724119ed0"], ["img/por_wal.webp", "017292904a8d"], ["img/por_welpe.webp", "074d25a11cbc"], ["img/titel.webp", "4b154b402b5a"], ["index.html", "42cd725c3314"], ["manifest.webmanifest", "fd2608b0de03"], ["vo/man.json", "a6a72ade4b09"]];
const LAZY = [["vo/p00.mp3", "91a89c09ef33"], ["vo/p01.mp3", "6a92ea0a0bd7"], ["vo/p02.mp3", "9c4537fcdc6f"], ["vo/p03.mp3", "7c817a7c89d4"], ["vo/p04.mp3", "c6a92bea167e"], ["vo/p05.mp3", "3932714627f0"], ["vo/p06.mp3", "e844190243ca"], ["vo/p07.mp3", "382661b5648a"], ["vo/p08.mp3", "c74162980604"], ["vo/p09.mp3", "6278340578d4"], ["vo/p10.mp3", "5403c0076617"], ["vo/p11.mp3", "019db1d3adbd"], ["vo/p12.mp3", "444ad899132f"], ["vo/p13.mp3", "b7c9ea525f2e"], ["vo/p14.mp3", "54d77e229efb"], ["vo/p15.mp3", "731ed7f5df45"], ["vo/p16.mp3", "4ccb624c765e"], ["vo/p17.mp3", "52b924e94b65"], ["vo/p18.mp3", "3453d2999b3a"], ["vo/p19.mp3", "7d1c09a2eede"], ["vo/p20.mp3", "7969526801cc"], ["vo/p21.mp3", "b96199ef3be4"], ["vo/p22.mp3", "d2dfb0cc3866"], ["vo/p23.mp3", "48f57d8c5e25"], ["vo/p24.mp3", "e870305263fe"], ["vo/p25.mp3", "92cd9b4ec712"], ["vo/p26.mp3", "82dac083edda"], ["vo/p27.mp3", "5959d4beae49"], ["vo/p28.mp3", "97635d611e76"], ["vo/p29.mp3", "ce07265bb9cd"], ["vo/p30.mp3", "87051aa80db7"], ["vo/p31.mp3", "782ffdb8e8fd"], ["vo/p32.mp3", "38dc2a92c16e"], ["vo/p33.mp3", "3739e721c8ee"], ["vo/p34.mp3", "110e9556ce2a"], ["vo/p35.mp3", "6a81623b728f"], ["vo/p36.mp3", "e12ba5752df5"], ["vo/p37.mp3", "2864c868f2d2"], ["vo/p38.mp3", "64b665da87dc"], ["vo/p39.mp3", "51a026827290"], ["vo/p40.mp3", "2ed2992373c5"], ["vo/p41.mp3", "ddda4fc0f813"], ["vo/p42.mp3", "6917afd52e7e"], ["vo/p43.mp3", "63fae840c85f"], ["vo/p44.mp3", "b9a70e55e0c0"], ["vo/p45.mp3", "e7c8f9027a70"], ["vo/p46.mp3", "0942d2d3fee1"], ["vo/p47.mp3", "23730dfd0f5f"], ["vo/p48.mp3", "bb7a4597046e"], ["vo/p49.mp3", "813dcae7fe8e"], ["vo/p50.mp3", "f371f76d9aca"], ["vo/p51.mp3", "2192cf345a74"], ["vo/p52.mp3", "416bdd4b307e"], ["vo/p53.mp3", "e26463700a8c"], ["vo/p54.mp3", "7cb54d5f5ef6"], ["vo/p55.mp3", "469fe81c062d"], ["vo/p56.mp3", "302f989e9335"], ["vo/p57.mp3", "1fee783d9834"], ["vo/p58.mp3", "efc9c53b6f14"], ["vo/p59.mp3", "4f64965ad6e8"]]; // voice packs: taken over from the old cache when unchanged, otherwise cached when first fetched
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
    if (old) for (const [p, h] of LAZY) { if (oldMap[p] !== h) continue; const u = abs(p), r = await old.match(u); if (r) await c.put(u, r); }
    const map = {}; FILES.concat(LAZY).forEach(([p, h]) => { map[p] = h; });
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
    const lazy = LAZY.some(([p]) => abs(p) === e.request.url);
    return fetch(lazy ? new Request(e.request.url, { cache: 'reload' }) : e.request).then(r => { if (r.ok && r.status === 200) c.put(e.request, r.clone()); return r; });
  }));
});
