// Service worker: halaman selalu dicoba dari jaringan dulu (agar versi baru langsung terpakai),
// aset ber-hash dari cache, API tidak pernah di-cache.
// Daftar aset dan nama cache diisi saat build (vite.config.ts): semua layar bisa dibuka offline sejak kunjungan
// pertama, dan aset versi lama dihapus saat versi baru aktif.
const ASSETS = ["./assets/App-BKTXJSC2.js","./assets/Charts-BN85ScJF.js","./assets/ExploreDialog-D9it9MKr.js","./assets/HabitForm-9BSOEFiS.js","./assets/Habits-CMc8NTS_.js","./assets/MonthView-DPtLzdjx.js","./assets/Onboarding-BScGTROI.js","./assets/PackDialog-Ps1gDvVq.js","./assets/Progress-BVKP5ANx.js","./assets/Ramadan-wyRwhUEr.js","./assets/Recap-7JNWcWEi.js","./assets/Review-DS4v3244.js","./assets/Routine-CQTOaU8z.js","./assets/Salat-BvTHcsLY.js","./assets/ScoreCard-DH44Nb13.js","./assets/Search-kjUv2arK.js","./assets/Settings-DVdjnO5m.js","./assets/SettingsAccount-BmI89hXF.js","./assets/ShareDialog-nqorX81k.js","./assets/Story-1yqqt48K.js","./assets/Strength-D2E6T-Th.js","./assets/SubTabs-sRxSq--1.js","./assets/TimerDialog-BbjOGjmu.js","./assets/WeekView-gAitxf5l.js","./assets/YearRecap-DuYYDhio.js","./assets/browser-H9eus0Zt.js","./assets/en-Bu7urdQv.js","./assets/esm-BN3tSB4T.js","./assets/esm-Bkboy-4D.js","./assets/esm-CIiNS8vq.js","./assets/esm-CdY_oW4N.js","./assets/esm-Dt9NE3aF.js","./assets/esm-q-twCHqp.js","./assets/index-DnDku00y.css","./assets/index-dgaFibC7.js","./assets/packs-Cud5I4f5.js","./assets/plus-jakarta-sans-latin-wght-normal-eXO_dkmS.woff2","./assets/qrcode-o8nLen_f.js","./assets/store-C0L1E1jE.js","./assets/web-BD6zXH36.js","./assets/web-BsNDjjav.js","./assets/web-C_xcU4x3.js","./assets/web-ChRMWLhB.js","./assets/web-CoOBVT2N.js","./assets/web-DS9yeY64.js"];
const CACHE = 'habit-9b34315a8f';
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
