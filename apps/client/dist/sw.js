// Service worker: halaman selalu dicoba dari jaringan dulu (agar versi baru langsung terpakai),
// aset ber-hash dari cache, API tidak pernah di-cache.
// Daftar aset dan nama cache diisi saat build (vite.config.ts): semua layar bisa dibuka offline sejak kunjungan
// pertama, dan aset versi lama dihapus saat versi baru aktif.
const ASSETS = ["./assets/Habits-P3b8iECf.js","./assets/Progress-C9sNDEJr.js","./assets/Settings-CLlrXCr1.js","./assets/Strength-CKvLOy6S.js","./assets/SubTabs-bG2bdPW_.js","./assets/browser-H9eus0Zt.js","./assets/esm-BvyUpkCK.js","./assets/esm-CC7TOZ7m.js","./assets/esm-CPWDnhO-.js","./assets/esm-Co1Q5qml.js","./assets/esm-NmvKu9Sh.js","./assets/esm-nVTHCAcf.js","./assets/index-CUzImXoH.css","./assets/index-DsR7RZTX.js","./assets/plus-jakarta-sans-latin-wght-normal-eXO_dkmS.woff2","./assets/qrcode-o8nLen_f.js","./assets/web-B6ewWS3H.js","./assets/web-Cd-1LCSB.js","./assets/web-D2CKyhE6.js","./assets/web-DVX4MjDb.js","./assets/web-Dmc9LYDg.js","./assets/web-g4TTfrDn.js"];
const CACHE = 'habit-1a4b94f5db';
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
