// Türkçe Practice offline copy, build 921d508. Generated; do not edit.
const CACHE = "tp-921d508";
const FILES = ["./","apple-touch-icon.png","assets/Inter-C2S99t-D.woff2","assets/ankara-Bf0fpLEV.mp3","assets/anki-bXuOz3m0.js","assets/anne-D0U1ITzj.mp3","assets/araba-CuJhcoSA.mp3","assets/cocuk-BZfoVClr.mp3","assets/degil-B-IcafOH.mp3","assets/ev-BfjHkLAb.mp3","assets/evet-mPnpsyCm.mp3","assets/gece-0UMUwIDR.mp3","assets/gule-gule-Dt3tV8my.mp3","assets/gunaydin-Cxmwuf8S.mp3","assets/guzel-Dzq4DfWh.mp3","assets/index-BXZc316V.js","assets/index-Ba2PLx3K.css","assets/istanbul-CyeeIFcL.mp3","assets/item-bamboo-Wt3ygtpL.webp","assets/item-bamboo-large-SoAxgezx.webp","assets/item-book-B68TiqCj.webp","assets/item-lamp-BtPLd3a_.webp","assets/item-rug-CndRLPh4.webp","assets/item-sunflower-D0yldgYc.webp","assets/iyi-CyHjHEsm.mp3","assets/kapi-DsJIpFuz.mp3","assets/kitap-BXkL4U6O.mp3","assets/lutfen-CEAqkUan.mp3","assets/merhaba-DyfjbGAc.mp3","assets/nasilsin-CXnGIx_u.mp3","assets/ogrenci-BLRay0M2.mp3","assets/ogretmen-BPDbaXTZ.mp3","assets/okul-DiLvEPYr.mp3","assets/panda-asking-DPf7jvwv.webp","assets/panda-cheering-saTSwJ3Y.webp","assets/panda-comfort-Dtiqb9Um.webp","assets/panda-eating-x1-Og8Jb.webp","assets/panda-grateful-DDwyIUbE.webp","assets/panda-happy-hello-DZZRgY_q.webp","assets/panda-head-BDdT7Wz_.webp","assets/panda-head-sleepy-tdoK5RlP.webp","assets/panda-receiving-OrCCjRMW.webp","assets/panda-sleeping-CW9fkba5.webp","assets/panda-waking-up-IOLrikRC.webp","assets/plaj-BHu_u6rH.mp3","assets/register-m8D1FiiE.js","assets/sag-ol-Cjxl9prb.mp3","assets/sehir-BQTtdt1c.mp3","assets/sql-wasm-browser--z45xsJK.js","assets/sql-wasm-browser-B-9ndiyM.wasm","assets/sql-wasm-browser-BBY04LvK.js","favicon-16.png","favicon-32.png","favicon.ico","icons/start-192.png","icons/start-512.png","icons/start-maskable-512.png","manifest.webmanifest"];
const PICTURES = ["pictures-a-e/Abend-DMFyo3mj.webp","pictures-a-e/Apfel-DMb9w9en.webp","pictures-a-e/Arbeit-CmzlPCFV.webp","pictures-a-e/Arzt-DKYQnjfB.webp","pictures-a-e/Auge-evWfTOGk.webp","pictures-a-e/Auto-ZYCkZJdK.webp","pictures-a-e/Bahnhof-DvCdwpla.webp","pictures-a-e/Blume-DdCAfFVQ.webp","pictures-a-e/Brief-DvnJTEoi.webp","pictures-a-e/Brot-CTp93tpE.webp","pictures-a-e/Buch-C3dzirbS.webp","pictures-a-e/Bus-DmohqkRR.webp","pictures-a-e/Ding-ku1Zm2sq.webp","pictures-a-e/Ei-CQyHXeu8.webp","pictures-a-e/acmak-5ee98vUL.webp","pictures-a-e/anlamak-NC4x4NuD.webp","pictures-a-e/ben-BRhSkNWP.webp","pictures-a-e/benimAdim-C0o4azU8.webp","pictures-a-e/burada-DPJ6fUEN.webp","pictures-a-e/buyuk-BFqeiglC.webp","pictures-a-e/cay-7_eGgmQO.webp","pictures-a-e/corba-C0O8cOdc.webp","pictures-a-e/dinlemek-BIM35MaM.webp","pictures-a-e/eski-D5ECHqb6.webp","pictures-a-e/evet-BDBHvKQz.webp","pictures-f-k/Fenster-D3IDUrWe.webp","pictures-f-k/Film-CxPbsJDQ.webp","pictures-f-k/Frau-WZSyk4mv.webp","pictures-f-k/Freund-BIfx79m4.webp","pictures-f-k/Fruehstueck-BDXsU1Bo.webp","pictures-f-k/Geld-Dm-sd-yx.webp","pictures-f-k/Handy-C1x9gucQ.webp","pictures-f-k/Haus-BTExbFVQ.webp","pictures-f-k/Hotel-XbjoVvUy.webp","pictures-f-k/Hund-BpIolRnZ.webp","pictures-f-k/Kaese-CehkqJIK.webp","pictures-f-k/Kaffee-bPsXtkp1.webp","pictures-f-k/Kalender-_JWIWGz2.webp","pictures-f-k/Katze-zElXcd53.webp","pictures-f-k/Kind-CRcgfXzN.webp","pictures-f-k/Kino-CzqYFnq0.webp","pictures-f-k/gelmek-DB1-II5X.webp","pictures-f-k/gitmek-BqlkAvMk.webp","pictures-f-k/gorusuruz-CB-QvboT.webp","pictures-f-k/guleGule-Dw1RfRe1.webp","pictures-f-k/hasta-CXcuGQ0P.webp","pictures-f-k/hastane-EnBDlrg1.webp","pictures-f-k/hayir-DZ-SI_8F.webp","pictures-f-k/hosGeldin-CBuKHDlG.webp","pictures-f-k/hoscaKal-DtllWJdU.webp","pictures-f-k/icmek-Bf9yfqK_.webp","pictures-f-k/iyiyim-FllXLAuL.webp","pictures-f-k/konusmak-BKkWyJEx.webp","pictures-f-k/kucuk-Cq4o3eAr.webp","pictures-l-r/Lehrer-BZla5dHU.webp","pictures-l-r/Mann-CrDrqyHu.webp","pictures-l-r/Milch-DVbPtxHg.webp","pictures-l-r/Morgen-CQWi8MyX.webp","pictures-l-r/Musik-CI1qehta.webp","pictures-l-r/Mutter-CBlFU0bs.webp","pictures-l-r/Nacht-D75eyDp6.webp","pictures-l-r/Park-DDl4_jhi.webp","pictures-l-r/Person-9YzpPI18.webp","pictures-l-r/merhaba--nKiJb-F.webp","pictures-l-r/mutlu-OBBKpFBn.webp","pictures-l-r/nasilsin-NxFA4qN1.webp","pictures-l-r/ogrenmek-b4xru-is.webp","pictures-l-r/okumak-De2MpKMB.webp","pictures-l-r/orada-CMt6L54j.webp","pictures-l-r/oturmak-CZMTi-zo.webp","pictures-s-z/Schule-CyNAkfXi.webp","pictures-s-z/Stadt-BCCxIgW3.webp","pictures-s-z/Stift-7koR1E9A.webp","pictures-s-z/Student-Cyx34kIc.webp","pictures-s-z/Stuhl-CRJ0AN7A.webp","pictures-s-z/Supermarkt-Bmm__vfS.webp","pictures-s-z/Tag-DX7KDDmG.webp","pictures-s-z/Tasche-CFNstiRV.webp","pictures-s-z/Tisch-CbnRSdbb.webp","pictures-s-z/Tuer-nwjk5MqK.webp","pictures-s-z/Uhr-Dr4n2X2T.webp","pictures-s-z/Vater-QV3X5fht.webp","pictures-s-z/Wasser-CVmgIPNE.webp","pictures-s-z/Zeitung-D77yEXCZ.webp","pictures-s-z/Zimmer-BGBXlCGf.webp","pictures-s-z/Zug-Ch2HIA3s.webp","pictures-s-z/sen-ikW4KZ3I.webp","pictures-s-z/sevmek-rV-TGkOG.webp","pictures-s-z/sicak-BVMTas2G.webp","pictures-s-z/siz-Dq1WRRqh.webp","pictures-s-z/soguk--lFRyYvC.webp","pictures-s-z/tamam-CWCzlxph.webp","pictures-s-z/tesekkurEderim-CdWCNwnp.webp","pictures-s-z/turkce-DJuvPbUs.webp","pictures-s-z/uyumak-B-ivpxOn.webp","pictures-s-z/vermek-CkrO9sYE.webp","pictures-s-z/yazmak-D2XxiCI-.webp","pictures-s-z/yemekFiil-VUGxR77j.webp","pictures-s-z/yeni-BbmFXpuQ.webp","pictures-s-z/yorgun-DES6mbES.webp"];
const PICTURE_CACHE = "turkce-pictures";
let wanted;
const isPicture = (url) => (wanted = wanted || new Set(PICTURES.map((f) => new URL(f, self.registration.scope).href))).has(url);
const loadPicture = (req) => fetch(req, { signal: AbortSignal.timeout(30000) });
async function fetchPictures() {
  if (!PICTURES.length && !(await caches.has(PICTURE_CACHE))) return;   // an app without pictures makes no store
  const cache = await caches.open(PICTURE_CACHE);
  const have = new Set();
  for (const { url } of await cache.keys()) {
    if (isPicture(url)) have.add(url);
    else if (url.startsWith(self.registration.scope)) await cache.delete(url);
  }
  const rest = PICTURES.map((f) => new URL(f, self.registration.scope).href).filter((url) => !have.has(url));
  const some = async () => {
    for (let url = rest.shift(); url; url = rest.shift()) {
      try {
        const res = await loadPicture(url);
        if (res.ok) await cache.put(url, res);
      } catch {
        rest.length = 0;
      }
    }
  };
  await Promise.all([some(), some(), some()]);
}
let fetching = null;
self.addEventListener('message', (event) => {
  if (event.data !== 'pictures') return;
  fetching = fetching || fetchPictures().catch(() => {}).then(() => { fetching = null; });
  event.waitUntil(fetching);
});
async function answerPicture(req, event) {
  const cache = await caches.open(PICTURE_CACHE);
  const hit = await cache.match(req.url);
  if (hit) return hit;
  const res = await loadPicture(req);
  if (res.ok) {
    const copy = res.clone();
    event.waitUntil(cache.put(req.url, copy).catch(() => {}));
  }
  return res;
}
const scope = () => self.registration.scope;
const abs = (f) => new URL(f, scope()).href;
const OVER = () => abs('__took-over');

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => Promise.all(FILES.map(async (f) => {
    let res = await fetch(abs(f), { cache: 'reload' });
    if (!res.ok) throw new Error('offline copy: ' + f + ' ' + res.status);
    // A response the host redirected cannot answer a page load; keep a clean copy instead.
    if (res.redirected) res = new Response(res.body, { status: res.status, statusText: res.statusText, headers: res.headers });
    await cache.put(abs(f), res);
  }))).then(() => self.skipWaiting()));
});

async function tidy() {
  const others = (await caches.keys()).filter((k) => k.startsWith('tp-') && k !== CACHE);
  let before = others[0], last = 0;
  for (const k of others) {
    const mark = await caches.match(OVER(), { cacheName: k });
    const at = mark ? Number(await mark.text()) : 0;
    if (at > last) { before = k; last = at; }
  }
  await (await caches.open(CACHE)).put(OVER(), new Response(String(Date.now())));
  await Promise.all(others.filter((k) => k !== before).map((k) => caches.delete(k)));
}
self.addEventListener('activate', (event) => {
  event.waitUntil(tidy().then(() => self.clients.claim()));
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  if (new URL(req.url).origin !== self.location.origin) return;
  if (isPicture(req.url)) { event.respondWith(answerPicture(req, event)); return; }
  if (req.mode === 'navigate') {
    event.respondWith(caches.match(abs('./'), { cacheName: CACHE, ignoreVary: true }).then((hit) => hit || fetch(req)));
    return;
  }
  const how = { ignoreSearch: true, ignoreVary: true };
  event.respondWith(caches.match(req, { cacheName: CACHE, ...how }).then((hit) => hit || caches.match(req, how)).then((hit) => hit || fetch(req)));
});
