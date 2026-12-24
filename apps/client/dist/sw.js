// Service worker: halaman selalu dicoba dari jaringan dulu (agar versi baru langsung terpakai),
// aset ber-hash dari cache, API tidak pernah di-cache.
// Daftar aset dan nama cache diisi saat build (vite.config.ts): semua layar bisa dibuka offline sejak kunjungan
// pertama, dan aset versi lama dihapus saat versi baru aktif.
const ASSETS = ["./assets/HabitForm-C291TtjU.js","./assets/Habits-jI3FY7B7.js","./assets/MonthView-ovEAJgHv.js","./assets/Onboarding-5V1TZXsm.js","./assets/PackDialog-BeWIvvC6.js","./assets/Progress-DRg8fI-C.js","./assets/Recap-BvRhEZuV.js","./assets/Review-amhUDrPb.js","./assets/Routine-BU9k4KOg.js","./assets/ScoreCard-DtEq68-Q.js","./assets/Search-Co8iqwZB.js","./assets/Settings-C55ecCaL.js","./assets/SettingsAccount-CmScWlDY.js","./assets/ShareDialog-CUFIrGbK.js","./assets/Story-Dp8NeKup.js","./assets/Strength-B09yg7p5.js","./assets/SubTabs-D42euGjN.js","./assets/TimerDialog-ZrPrQzGs.js","./assets/WeekView-BhycrzJC.js","./assets/YearRecap-BjbnUjWu.js","./assets/browser-H9eus0Zt.js","./assets/esm-BAgnbABC.js","./assets/esm-BSYAmaW0.js","./assets/esm-D-jMSM-y.js","./assets/esm-DC_-uCqG.js","./assets/esm-DONK_8xC.js","./assets/esm-DPhPKyRc.js","./assets/files-DW2UIZeD.js","./assets/index-CElw_SgD.css","./assets/index-FQNZglkm.js","./assets/plus-jakarta-sans-latin-wght-normal-eXO_dkmS.woff2","./assets/qrcode-o8nLen_f.js","./assets/rolldown-runtime-DRW34idl.js","./assets/web-BZwI2FYq.js","./assets/web-CZNQQbH9.js","./assets/web-DWuRlFj5.js","./assets/web-JMBXBmy0.js","./assets/web-L8YRbONu.js","./assets/web-gJKO3Em8.js"];
const CACHE = 'habit-5b18d70c31';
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
