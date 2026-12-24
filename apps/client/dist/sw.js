// Service worker: halaman selalu dicoba dari jaringan dulu (agar versi baru langsung terpakai),
// aset ber-hash dari cache, API tidak pernah di-cache.
// Daftar aset dan nama cache diisi saat build (vite.config.ts): semua layar bisa dibuka offline sejak kunjungan
// pertama, dan aset versi lama dihapus saat versi baru aktif.
const ASSETS = ["./assets/Habits-BMmk5JdK.js","./assets/Progress-D87aOtLG.js","./assets/Settings-CGWHIefl.js","./assets/Strength-BoDlQJ0C.js","./assets/SubTabs-DLMLQDxx.js","./assets/browser-H9eus0Zt.js","./assets/esm-9vZOMCPC.js","./assets/esm-BaJjr1mZ.js","./assets/esm-BqiRrjMr.js","./assets/esm-CRJESiOo.js","./assets/esm-CSJxaMq7.js","./assets/esm-ioybrCXY.js","./assets/index-hT733QRl.js","./assets/index-rAUTcLvo.css","./assets/plus-jakarta-sans-latin-wght-normal-eXO_dkmS.woff2","./assets/qrcode-o8nLen_f.js","./assets/web-B2yUfEfk.js","./assets/web-BK3It7wd.js","./assets/web-BQrDBZ8U.js","./assets/web-BupSRo_6.js","./assets/web-BxZ2sGwf.js","./assets/web-DGU3Yq38.js"];
const CACHE = 'habit-b60beab7a8';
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
