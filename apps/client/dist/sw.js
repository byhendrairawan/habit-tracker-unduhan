// Service worker: halaman selalu dicoba dari jaringan dulu (agar versi baru langsung terpakai),
// aset ber-hash dari cache, API tidak pernah di-cache.
// Daftar aset dan nama cache diisi saat build (vite.config.ts): semua layar bisa dibuka offline sejak kunjungan
// pertama, dan aset versi lama dihapus saat versi baru aktif.
const ASSETS = ["./assets/App-Kwteutj9.js","./assets/ExploreDialog-D-TM4gni.js","./assets/HabitForm-CPKkIqCr.js","./assets/Habits-B0FbxEeV.js","./assets/Journal-BMwwnPqe.js","./assets/Month-Da9AdAYs.js","./assets/Onboarding-BeHgBFBF.js","./assets/PackDialog-hmQY0J61.js","./assets/Progress-J7_AtZR-.js","./assets/ProgressRing-B6IRQS_z.js","./assets/Ramadan-BqVIobXU.js","./assets/Recap-BghYeDtC.js","./assets/Review-DYnbO2V2.js","./assets/Routine-DbKYNPxB.js","./assets/Salat-B7oy-kg7.js","./assets/ScoreCard-YYdapXUn.js","./assets/Search-D-OpDmNT.js","./assets/Settings-B7vNrYbJ.js","./assets/SettingsAccount-QnJCi1nT.js","./assets/ShareDialog-DBZ2lGqg.js","./assets/Story-Bh_Mwb6z.js","./assets/SubTabs-BKYTgbVT.js","./assets/TimerDialog-B9CJFwMS.js","./assets/WeekView-CdK6IOVl.js","./assets/YearRecap-DE-RdgDB.js","./assets/browser-H9eus0Zt.js","./assets/cormorant-latin-wght-italic-fK1K6cqR.woff2","./assets/cormorant-latin-wght-normal-TWnWzmap.woff2","./assets/en-076fNM7a.js","./assets/esm-BFeb8Ru9.js","./assets/esm-BovcAnw0.js","./assets/esm-BpntQqfs.js","./assets/esm-DJDKmj0q.js","./assets/esm-DZtzYWmE.js","./assets/esm-cByMG4u6.js","./assets/figtree-latin-wght-normal-BotCrtXF.woff2","./assets/index-CDsNZb2L.css","./assets/index-D9jFPuyv.js","./assets/packs-DxQoU7RM.js","./assets/qrcode-o8nLen_f.js","./assets/store-CeezzC7P.js","./assets/web-7rLetsmB.js","./assets/web-7ujeGARu.js","./assets/web-BF6qTtN1.js","./assets/web-BSgmkT5-.js","./assets/web-CNfeDXNN.js","./assets/web-DBOB_L_P.js"];
const CACHE = 'habit-fdcf6bd77f';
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
