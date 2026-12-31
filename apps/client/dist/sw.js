// Service worker: halaman selalu dicoba dari jaringan dulu (agar versi baru langsung terpakai),
// aset ber-hash dari cache, API tidak pernah di-cache.
// Daftar aset dan nama cache diisi saat build (vite.config.ts): semua layar bisa dibuka offline sejak kunjungan
// pertama, dan aset versi lama dihapus saat versi baru aktif.
const ASSETS = ["./assets/App-DdibiBJW.js","./assets/ExploreDialog-CdBJYgSJ.js","./assets/HabitForm-DHmqQvVn.js","./assets/Habits-D6b1r8kI.js","./assets/Journal-BXSCJlUl.js","./assets/Month-NF6uF7QU.js","./assets/Onboarding-CsYl81hl.js","./assets/PackDialog-CDMa7R4b.js","./assets/Progress-GNw0Pu7U.js","./assets/ProgressRing-Dmh-w5o3.js","./assets/Ramadan-Cp6dwHR3.js","./assets/Recap-BrC1TXkj.js","./assets/Review-D7RdfvUk.js","./assets/Routine-Dm26cdFh.js","./assets/Salat-D8Whug1L.js","./assets/ScoreCard-CdIqvgTH.js","./assets/Search-CohcFVMV.js","./assets/Settings-DZ2RQP1J.js","./assets/SettingsAccount-BjupRKEt.js","./assets/ShareDialog-C4qKQmWN.js","./assets/Story-Dhihqj5f.js","./assets/SubTabs-CBIdgdQJ.js","./assets/TimerDialog-BpsAnM6D.js","./assets/WeekView-3WX5XNlx.js","./assets/YearRecap-C3te1n9r.js","./assets/browser-H9eus0Zt.js","./assets/cormorant-latin-wght-italic-fK1K6cqR.woff2","./assets/cormorant-latin-wght-normal-TWnWzmap.woff2","./assets/en-DuzA1fDZ.js","./assets/esm-Bnn_CaWa.js","./assets/esm-BwAn-mK7.js","./assets/esm-CGnfRfSl.js","./assets/esm-D3rqh5xN.js","./assets/esm-RryfYJur.js","./assets/esm-h4D20ahC.js","./assets/figtree-latin-wght-normal-BotCrtXF.woff2","./assets/index-BsfpmBgW.js","./assets/index-ChAaBLvE.css","./assets/packs-D5kaTSAW.js","./assets/qrcode-o8nLen_f.js","./assets/store-D0rWhWCT.js","./assets/web-B2uTHeOd.js","./assets/web-BFZ29kmu.js","./assets/web-D-Zp8AXd.js","./assets/web-DOqg0_pU.js","./assets/web-Dc4DM2E5.js","./assets/web-fqJo5vMt.js"];
const CACHE = 'habit-6dfe6d76e8';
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
