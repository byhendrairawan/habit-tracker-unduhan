// Service worker: halaman selalu dicoba dari jaringan dulu (agar versi baru langsung terpakai),
// aset ber-hash dari cache, API tidak pernah di-cache.
// Daftar aset dan nama cache diisi saat build (vite.config.ts): semua layar bisa dibuka offline sejak kunjungan
// pertama, dan aset versi lama dihapus saat versi baru aktif.
const ASSETS = ["./assets/ExploreDialog-apUn43_2.js","./assets/HabitForm-BXMOHvBm.js","./assets/Habits-DeowrYUy.js","./assets/MonthView-D9esAe8l.js","./assets/Onboarding-Bl46dYVk.js","./assets/PackDialog-DoZ19sHX.js","./assets/Progress-B7y73Zwm.js","./assets/Recap-aPAh_wSC.js","./assets/Review-lckdr_C2.js","./assets/Routine-DhUKjW4A.js","./assets/ScoreCard-qXRLYH4J.js","./assets/Search-CsbMsRoi.js","./assets/Settings-DhIcaKp8.js","./assets/SettingsAccount-ByJjUA4x.js","./assets/ShareDialog-BI2D27Ow.js","./assets/Story-BhsJ3c6M.js","./assets/Strength-Dd9YYhqE.js","./assets/SubTabs-Dguq1ilw.js","./assets/TimerDialog-DgT4xrit.js","./assets/WeekView-cvMpz0VN.js","./assets/YearRecap-B_khj0Nl.js","./assets/browser-H9eus0Zt.js","./assets/esm-BT2KIdWP.js","./assets/esm-CR996O8w.js","./assets/esm-Corgj4sE.js","./assets/esm-DSpnffGF.js","./assets/esm-DyO0el-A.js","./assets/esm-_-F7vBjb.js","./assets/files-Bpki7wZj.js","./assets/index-B2-G1p5k.css","./assets/index-DNRKANjs.js","./assets/packs-oc8xAE3b.js","./assets/plus-jakarta-sans-latin-wght-normal-eXO_dkmS.woff2","./assets/qrcode-o8nLen_f.js","./assets/rolldown-runtime-DRW34idl.js","./assets/web-B1cm2Tl2.js","./assets/web-C0K0hBjj.js","./assets/web-C6ym14eq.js","./assets/web-CMmVym06.js","./assets/web-CgCo1CO7.js","./assets/web-g_sZzlAH.js"];
const CACHE = 'habit-643e5efbe2';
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
