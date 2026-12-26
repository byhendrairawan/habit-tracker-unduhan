// Service worker: halaman selalu dicoba dari jaringan dulu (agar versi baru langsung terpakai),
// aset ber-hash dari cache, API tidak pernah di-cache.
// Daftar aset dan nama cache diisi saat build (vite.config.ts): semua layar bisa dibuka offline sejak kunjungan
// pertama, dan aset versi lama dihapus saat versi baru aktif.
const ASSETS = ["./assets/App-Cg3J7rFs.js","./assets/Charts-Bxe9vXkc.js","./assets/ExploreDialog-BfFDbpHv.js","./assets/HabitForm-DgpY-lWf.js","./assets/Habits-B6_bE4lF.js","./assets/MonthView-Bf0op5yP.js","./assets/Onboarding-BYt82vFK.js","./assets/PackDialog-Bcckqp-5.js","./assets/Progress-B6O0u__t.js","./assets/Ramadan-CwPJe1vZ.js","./assets/Recap-BVWpH93c.js","./assets/Review-BvS4UhRN.js","./assets/Routine-C64571hY.js","./assets/Salat-BVP6kXo4.js","./assets/ScoreCard-yZYXD6hz.js","./assets/Search-DauIL1W9.js","./assets/Settings-aOzBYrcS.js","./assets/SettingsAccount-Ww-1ZSP4.js","./assets/ShareDialog-ChArZaO4.js","./assets/Story--ap-4HMc.js","./assets/Strength-CfhIbezi.js","./assets/SubTabs-mDHeUG0K.js","./assets/TimerDialog-CR8V0b9m.js","./assets/WeekView-8kkIyzzQ.js","./assets/YearRecap-IMgNRV9o.js","./assets/browser-H9eus0Zt.js","./assets/en-DZvPXMyZ.js","./assets/esm-BSdx1vJ3.js","./assets/esm-CghEA49P.js","./assets/esm-D49GN-7Z.js","./assets/esm-Dervp1XS.js","./assets/esm-DlchrHWP.js","./assets/esm-UAEDUntt.js","./assets/index-B3YNt2cz.js","./assets/index-kGK8UxSt.css","./assets/packs-Bks9ILDM.js","./assets/plus-jakarta-sans-latin-wght-normal-eXO_dkmS.woff2","./assets/qrcode-o8nLen_f.js","./assets/store-Cd4TXReX.js","./assets/web-0q7lA4O0.js","./assets/web-CVl5M8N7.js","./assets/web-DdJLFKK8.js","./assets/web-DliPfnQ4.js","./assets/web-M6OdbEo0.js","./assets/web-zOvS_yN6.js"];
const CACHE = 'habit-d6134f6c43';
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
