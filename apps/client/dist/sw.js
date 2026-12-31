// Service worker: halaman selalu dicoba dari jaringan dulu (agar versi baru langsung terpakai),
// aset ber-hash dari cache, API tidak pernah di-cache.
// Daftar aset dan nama cache diisi saat build (vite.config.ts): semua layar bisa dibuka offline sejak kunjungan
// pertama, dan aset versi lama dihapus saat versi baru aktif.
const ASSETS = ["./assets/App-pJ6VVszv.js","./assets/ExploreDialog-DmZN2Kjq.js","./assets/HabitForm-CllL7O0P.js","./assets/Habits-Cm5NXILS.js","./assets/Journal-DPJ7-5-N.js","./assets/Month-DDZbHbDz.js","./assets/Onboarding-Bav1w7i8.js","./assets/PackDialog-CkOTQFuu.js","./assets/Progress-BmsEE_Tw.js","./assets/ProgressRing-DtuTha-g.js","./assets/Ramadan-BWmrgN9n.js","./assets/Recap-C_1khQSn.js","./assets/Review-C_1e92Yb.js","./assets/Routine-iNKNjU2R.js","./assets/Salat-BpiAQZg1.js","./assets/ScoreCard-CMlGXDbM.js","./assets/Search-OrZhTJ8k.js","./assets/Settings-Nnly2ME9.js","./assets/SettingsAccount-Dhua10NY.js","./assets/ShareDialog-BN3dibua.js","./assets/Story-CO2roZ-u.js","./assets/SubTabs-DcW-r-WJ.js","./assets/TimerDialog-DlqwZ_HI.js","./assets/WeekView-XpcS2cD-.js","./assets/YearRecap-DRSjWia4.js","./assets/browser-H9eus0Zt.js","./assets/cormorant-latin-wght-italic-fK1K6cqR.woff2","./assets/cormorant-latin-wght-normal-TWnWzmap.woff2","./assets/en-076fNM7a.js","./assets/esm-B8IfDx8L.js","./assets/esm-ByvmJfQx.js","./assets/esm-C3oVayFm.js","./assets/esm-Co71yvw5.js","./assets/esm-DKZtlMPO.js","./assets/esm-G3q2wowa.js","./assets/figtree-latin-wght-normal-BotCrtXF.woff2","./assets/index-BclPwhYn.css","./assets/index-Dw48VuKH.js","./assets/packs-f9Fs8Fam.js","./assets/qrcode-o8nLen_f.js","./assets/store-DXVaOUzX.js","./assets/web-BCNsFxFl.js","./assets/web-BVbaZsj0.js","./assets/web-BqL_kWAU.js","./assets/web-C3H7SdY7.js","./assets/web-CSJtREhl.js","./assets/web-D4IeI8S8.js"];
const CACHE = 'habit-99bed369d4';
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
