// Service worker: halaman selalu dicoba dari jaringan dulu (agar versi baru langsung terpakai),
// aset ber-hash dari cache, API tidak pernah di-cache.
// Daftar aset dan nama cache diisi saat build (vite.config.ts): semua layar bisa dibuka offline sejak kunjungan
// pertama, dan aset versi lama dihapus saat versi baru aktif.
const ASSETS = ["./assets/App-C0fjZsCE.js","./assets/ExploreDialog-DMqqDx1f.js","./assets/HabitForm-C9Nh9V0y.js","./assets/Habits-CYTtOHLe.js","./assets/Journal-T0bJK6LM.js","./assets/Month-D9-yFVpV.js","./assets/Onboarding-DLmYLYxJ.js","./assets/PackDialog-DHUlZuiI.js","./assets/Progress-GQqnpr2M.js","./assets/ProgressRing-B-DPNYdx.js","./assets/Ramadan-zjq8cPDN.js","./assets/Recap-DfouDhvt.js","./assets/Review-B3YZpsPs.js","./assets/Routine-CxWmd0Hc.js","./assets/Salat-DaI9z3Og.js","./assets/ScoreCard-DtXTPoVf.js","./assets/Search-BPPCBDBg.js","./assets/Settings-CPaiwLJA.js","./assets/SettingsAccount-DecrJff9.js","./assets/ShareDialog-BTkf_cZX.js","./assets/Story-DcBJVCmm.js","./assets/SubTabs-DS2WgU7l.js","./assets/TimerDialog-7WKw593Y.js","./assets/WeekView-CW0apyZf.js","./assets/YearRecap-BHRAKaP3.js","./assets/browser-H9eus0Zt.js","./assets/cormorant-latin-wght-italic-fK1K6cqR.woff2","./assets/cormorant-latin-wght-normal-TWnWzmap.woff2","./assets/en-076fNM7a.js","./assets/esm-8f5BHAWm.js","./assets/esm-A6SmwRhz.js","./assets/esm-BFj_-5Sv.js","./assets/esm-BMpUmzPI.js","./assets/esm-CKaCPRfH.js","./assets/esm-DdKnpv3Z.js","./assets/figtree-latin-wght-normal-BotCrtXF.woff2","./assets/index-BbbRRWIE.css","./assets/index-CKwe-_FP.js","./assets/packs-DM5cr1sn.js","./assets/qrcode-o8nLen_f.js","./assets/store-Cdxu7A7M.js","./assets/web-B1EOmxRv.js","./assets/web-B8pcEudJ.js","./assets/web-DANTw48T.js","./assets/web-DBHha1oo.js","./assets/web-DdDhovtQ.js","./assets/web-DpZ_PaJA.js"];
const CACHE = 'habit-85ccac1e59';
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(['./', './index.html', './icon.svg', './manifest.webmanifest', ...ASSETS])));
  self.skipWaiting();
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});
const put = (req, res) => {
  if (res.ok) {
    const copy = res.clone();
    caches.open(CACHE).then((c) => c.put(req, copy));
  }
  return res;
};
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.pathname.includes('/api/') || url.origin !== location.origin) return;
  if (e.request.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('.html')) {
    e.respondWith(fetch(e.request).then((res) => put(e.request, res)).catch(() => caches.match(e.request).then((hit) => hit || caches.match('./index.html'))));
    return;
  }
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => put(e.request, res))));
});
