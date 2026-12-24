// Service worker: halaman selalu dicoba dari jaringan dulu (agar versi baru langsung terpakai),
// aset ber-hash dari cache, API tidak pernah di-cache.
// Daftar aset dan nama cache diisi saat build (vite.config.ts): semua layar bisa dibuka offline sejak kunjungan
// pertama, dan aset versi lama dihapus saat versi baru aktif.
const ASSETS = ["./assets/ExploreDialog-CANrHCJh.js","./assets/HabitForm-CgMiT8Vo.js","./assets/Habits-nIjXvk7N.js","./assets/MonthView-6EuKIfEd.js","./assets/Onboarding-CVVOmGsW.js","./assets/PackDialog-BtjxuOiW.js","./assets/Progress-CefJwT1J.js","./assets/Recap-DhKtwMLU.js","./assets/Review-ccsOYVPx.js","./assets/Routine-Ctw5zy0p.js","./assets/ScoreCard-9CmTRmiz.js","./assets/Search-HtPrKmhX.js","./assets/Settings-DgJ7W7uA.js","./assets/SettingsAccount-CMfUG97I.js","./assets/ShareDialog-BBEuyqQR.js","./assets/Story-Bo9dsc6q.js","./assets/Strength-B93e3Zgp.js","./assets/SubTabs-DMRcSldV.js","./assets/TimerDialog-6779rYne.js","./assets/WeekView-BhnA7LB1.js","./assets/YearRecap-D8KRRrL5.js","./assets/browser-H9eus0Zt.js","./assets/esm-BCenLX7m.js","./assets/esm-BpZvse9X.js","./assets/esm-CbK7crNQ.js","./assets/esm-CgHtUSwC.js","./assets/esm-MF2UPCbZ.js","./assets/esm-WH4AdIJ4.js","./assets/index-CMptgNBY.js","./assets/index-D8wNVmjf.css","./assets/packs-oc8xAE3b.js","./assets/plus-jakarta-sans-latin-wght-normal-eXO_dkmS.woff2","./assets/qrcode-o8nLen_f.js","./assets/rolldown-runtime-DRW34idl.js","./assets/web-4D706PqQ.js","./assets/web-B08aXl3q.js","./assets/web-CXFB9MN_.js","./assets/web-DCtE6_wL.js","./assets/web-DmTro5Lj.js","./assets/web-d2p9avHn.js"];
const CACHE = 'habit-17ed1cad98';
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
