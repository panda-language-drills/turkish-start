// Türkçe Practice offline copy, build ec627f8. Generated; do not edit.
const CACHE = "tp-ec627f8";
const FILES = ["./","apple-touch-icon.png","assets/Inter-C2S99t-D.woff2","assets/ankara-Bf0fpLEV.mp3","assets/anki-z3kKLZTX.js","assets/anne-D0U1ITzj.mp3","assets/araba-CuJhcoSA.mp3","assets/cocuk-BZfoVClr.mp3","assets/degil-B-IcafOH.mp3","assets/ev-BfjHkLAb.mp3","assets/evet-mPnpsyCm.mp3","assets/gece-0UMUwIDR.mp3","assets/gule-gule-Dt3tV8my.mp3","assets/gunaydin-Cxmwuf8S.mp3","assets/guzel-Dzq4DfWh.mp3","assets/index-8Q9gEDe0.css","assets/index-B_xFKfdQ.js","assets/istanbul-CyeeIFcL.mp3","assets/item-bamboo-Wt3ygtpL.webp","assets/item-bamboo-large-SoAxgezx.webp","assets/item-book-B68TiqCj.webp","assets/item-lamp-BtPLd3a_.webp","assets/item-rug-CndRLPh4.webp","assets/item-sunflower-D0yldgYc.webp","assets/iyi-CyHjHEsm.mp3","assets/kapi-DsJIpFuz.mp3","assets/kitap-BXkL4U6O.mp3","assets/lutfen-CEAqkUan.mp3","assets/merhaba-DyfjbGAc.mp3","assets/nasilsin-CXnGIx_u.mp3","assets/ogrenci-BLRay0M2.mp3","assets/ogretmen-BPDbaXTZ.mp3","assets/okul-DiLvEPYr.mp3","assets/panda-asking-DPf7jvwv.webp","assets/panda-cheering-saTSwJ3Y.webp","assets/panda-comfort-Dtiqb9Um.webp","assets/panda-eating-x1-Og8Jb.webp","assets/panda-grateful-DDwyIUbE.webp","assets/panda-happy-hello-DZZRgY_q.webp","assets/panda-head-BDdT7Wz_.webp","assets/panda-head-sleepy-tdoK5RlP.webp","assets/panda-receiving-OrCCjRMW.webp","assets/panda-sleeping-CW9fkba5.webp","assets/panda-waking-up-IOLrikRC.webp","assets/plaj-BHu_u6rH.mp3","assets/register-wh9_5Umb.js","assets/sag-ol-Cjxl9prb.mp3","assets/sehir-BQTtdt1c.mp3","assets/sql-wasm-browser-B-9ndiyM.wasm","assets/sql-wasm-browser-BBY04LvK.js","assets/sql-wasm-browser-gpkRa3Tc.js","favicon-16.png","favicon-32.png","favicon.ico","icons/start-192.png","icons/start-512.png","icons/start-maskable-512.png","manifest.webmanifest"];
const scope = () => self.registration.scope;
const abs = (f) => new URL(f, scope()).href;

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => Promise.all(FILES.map(async (f) => {
    let res = await fetch(abs(f), { cache: 'reload' });
    if (!res.ok) throw new Error('offline copy: ' + f + ' ' + res.status);
    // A response the host redirected cannot answer a page load; keep a clean copy instead.
    if (res.redirected) res = new Response(res.body, { status: res.status, statusText: res.statusText, headers: res.headers });
    await cache.put(abs(f), res);
  }))));
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('tp-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  if (new URL(req.url).origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    event.respondWith(caches.match(abs('./'), { ignoreVary: true }).then((hit) => hit || fetch(req)));
    return;
  }
  event.respondWith(caches.match(req, { ignoreSearch: true, ignoreVary: true }).then((hit) => hit || fetch(req)));
});
