// Service worker: halaman selalu dicoba dari jaringan dulu (agar versi baru langsung terpakai),
// aset ber-hash dari cache, API tidak pernah di-cache.
// Daftar aset dan nama cache diisi saat build (vite.config.ts): semua layar bisa dibuka offline sejak kunjungan
// pertama, dan aset versi lama dihapus saat versi baru aktif.
const ASSETS = ["./assets/App-B6bMVsHH.js","./assets/ExploreDialog-CwK-GPb8.js","./assets/HabitForm-BHwGJ21X.js","./assets/Habits-CQTn9SNW.js","./assets/Journal-Zz1a1Eqj.js","./assets/Month-vEv2uwx4.js","./assets/Onboarding-C4MdymUt.js","./assets/PackDialog-DMijWRtM.js","./assets/Progress-piJRoYZ-.js","./assets/ProgressRing-BeHa4Pl9.js","./assets/Ramadan-BZsJ97MZ.js","./assets/Recap-VfQ-mhgQ.js","./assets/Review-CQHBrgb6.js","./assets/Routine-Dpvx0slE.js","./assets/Salat-CucE8b5p.js","./assets/ScoreCard-CDTP27GZ.js","./assets/Search-6eJ5C1Dr.js","./assets/Settings-DnBhgbTw.js","./assets/SettingsAccount-PCE7-CdD.js","./assets/ShareDialog-CcKd2mjr.js","./assets/Story-B9rWhtdn.js","./assets/SubTabs-Cd2avrN1.js","./assets/TimerDialog-D5AihjFL.js","./assets/WeekView-BsQibrfJ.js","./assets/YearRecap-mj83MA9t.js","./assets/browser-H9eus0Zt.js","./assets/cormorant-latin-wght-italic-fK1K6cqR.woff2","./assets/cormorant-latin-wght-normal-TWnWzmap.woff2","./assets/en-NZ8jfANg.js","./assets/esm-B5-CoYmU.js","./assets/esm-BGClq7L4.js","./assets/esm-BJTtEm_Y.js","./assets/esm-BQMSVpkm.js","./assets/esm-Bnrr7rkG.js","./assets/esm-CFo8w5YU.js","./assets/figtree-latin-wght-normal-BotCrtXF.woff2","./assets/index-BZUlfg1y.js","./assets/index-ChAaBLvE.css","./assets/packs-CS0Fd-vQ.js","./assets/qrcode-o8nLen_f.js","./assets/store-CwdNu_sx.js","./assets/web-6PJshjxT.js","./assets/web-COdZJcfK.js","./assets/web-D5mPOLZW.js","./assets/web-DjQJxI5U.js","./assets/web-DzeAyfjh.js","./assets/web-fO4tUh-1.js"];
const CACHE = 'habit-a301b18f41';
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
