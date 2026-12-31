// Service worker: halaman selalu dicoba dari jaringan dulu (agar versi baru langsung terpakai),
// aset ber-hash dari cache, API tidak pernah di-cache.
// Daftar aset dan nama cache diisi saat build (vite.config.ts): semua layar bisa dibuka offline sejak kunjungan
// pertama, dan aset versi lama dihapus saat versi baru aktif.
const ASSETS = ["./assets/App-Dq6b861S.js","./assets/ExploreDialog-D2DxRFbZ.js","./assets/HabitForm-BXahYPOI.js","./assets/Habits-gQtpeBjS.js","./assets/Journal-CfohYUtc.js","./assets/Month-B_OK6Q65.js","./assets/Onboarding-BDBxux8u.js","./assets/PackDialog-DihAYSf2.js","./assets/Progress-Va2dBgTH.js","./assets/ProgressRing-C2EYsuI7.js","./assets/Ramadan-De22fI8k.js","./assets/Recap-DE5Rxu-t.js","./assets/Review-QQEnrsKs.js","./assets/Routine-Bano_kTZ.js","./assets/Salat-CzG9iF69.js","./assets/ScoreCard-BP2-DStq.js","./assets/Search-UU5D023y.js","./assets/Settings-qrcp7zME.js","./assets/SettingsAccount-RvmIx-lI.js","./assets/ShareDialog-BV6991qf.js","./assets/Story-BnlMkV85.js","./assets/SubTabs-C-piUZqx.js","./assets/TimerDialog-CboAUo8W.js","./assets/WeekView-IFySZHdw.js","./assets/YearRecap-CCdz0paq.js","./assets/browser-H9eus0Zt.js","./assets/cormorant-latin-wght-italic-fK1K6cqR.woff2","./assets/cormorant-latin-wght-normal-TWnWzmap.woff2","./assets/en-Bl11IUXV.js","./assets/esm-A4f7jz_x.js","./assets/esm-B7EcJfne.js","./assets/esm-Bu7dVOZQ.js","./assets/esm-C8Fybe5a.js","./assets/esm-Cied7tP7.js","./assets/esm-LgG4IqMS.js","./assets/figtree-latin-wght-normal-BotCrtXF.woff2","./assets/index-CL4u6Bto.js","./assets/index-DHZ8Zd39.css","./assets/packs-B2chfc49.js","./assets/qrcode-o8nLen_f.js","./assets/store-CNZcQyx1.js","./assets/web-01ri903w.js","./assets/web-B5E0_5eU.js","./assets/web-C3QDfSy9.js","./assets/web-CARXC7M8.js","./assets/web-CwlT2AQN.js","./assets/web-DyFFMnJi.js"];
const CACHE = 'habit-83a22ea3d9';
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
