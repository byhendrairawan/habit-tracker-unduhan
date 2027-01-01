// Service worker: halaman selalu dicoba dari jaringan dulu (agar versi baru langsung terpakai),
// aset ber-hash dari cache, API tidak pernah di-cache.
// Daftar aset dan nama cache diisi saat build (vite.config.ts): semua layar bisa dibuka offline sejak kunjungan
// pertama, dan aset versi lama dihapus saat versi baru aktif.
const ASSETS = ["./assets/App-Cm932pN_.js","./assets/ExploreDialog-Cx09qj-E.js","./assets/HabitForm-BSBxKec-.js","./assets/Habits-Cl9LOLOq.js","./assets/Journal-DjgDHCJR.js","./assets/Month-CngoE9y8.js","./assets/Onboarding-CyRrOyXX.js","./assets/PackDialog-DbKy-U0L.js","./assets/Progress-D0TL3HpX.js","./assets/ProgressRing-dkY51rdv.js","./assets/Ramadan-Bl-NzznA.js","./assets/Recap-BEx1z-xM.js","./assets/Review-CFPG0_zW.js","./assets/Routine-BqCuQHLR.js","./assets/Salat-BOBpg0WK.js","./assets/ScoreCard-CQYAwxqS.js","./assets/Search-BS0H39X6.js","./assets/Settings-BvoJDTs9.js","./assets/SettingsAccount-Z6Zd3HwH.js","./assets/ShareDialog-DLyBXaEg.js","./assets/Story-Va3c74Ey.js","./assets/SubTabs-D8FBwDvX.js","./assets/TimerDialog-DAPU3JU6.js","./assets/WeekView-BnBm56H5.js","./assets/YearRecap-BVz7IVJ5.js","./assets/browser-H9eus0Zt.js","./assets/cormorant-latin-wght-italic-fK1K6cqR.woff2","./assets/cormorant-latin-wght-normal-TWnWzmap.woff2","./assets/en-DuzA1fDZ.js","./assets/esm-BgYaR86w.js","./assets/esm-CBUqc6DC.js","./assets/esm-D0yty34A.js","./assets/esm-DYbZnBJr.js","./assets/esm-DbSwarve.js","./assets/esm-J7DHtx9C.js","./assets/figtree-latin-wght-normal-BotCrtXF.woff2","./assets/index-DBDP2HxO.js","./assets/index-DCKj_V9G.css","./assets/packs-QF3fUugt.js","./assets/qrcode-o8nLen_f.js","./assets/store-BkzYh1QK.js","./assets/web-0rDI8LAl.js","./assets/web-B8aqR3oX.js","./assets/web-Cje0vw_S.js","./assets/web-ClHh787_.js","./assets/web-DbvfpD-K.js","./assets/web-DoOqSon1.js"];
const CACHE = 'habit-1ee142525b';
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
