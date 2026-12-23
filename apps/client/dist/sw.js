// Service worker: halaman selalu dicoba dari jaringan dulu (agar versi baru langsung terpakai),
// aset ber-hash dari cache, API tidak pernah di-cache.
// Daftar aset dan nama cache diisi saat build (vite.config.ts): semua layar bisa dibuka offline sejak kunjungan
// pertama, dan aset versi lama dihapus saat versi baru aktif.
const ASSETS = ["./assets/Charts-BKwFSXhf.js","./assets/Habits-HFQ8kCzI.js","./assets/Progress-BeiBDcI6.js","./assets/Settings-BIVpAp9n.js","./assets/browser-H9eus0Zt.js","./assets/esm-2ZjuxOoz.js","./assets/esm-BTQqxnNo.js","./assets/esm-CAy5joRQ.js","./assets/esm-OXDdkArj.js","./assets/esm-_-tE-rbq.js","./assets/esm-hDdh6smR.js","./assets/index-B38XaTX7.css","./assets/index-BDVS4mxb.js","./assets/plus-jakarta-sans-latin-wght-normal-eXO_dkmS.woff2","./assets/qrcode-o8nLen_f.js","./assets/web-9GtFa7nC.js","./assets/web-Ca2glGrt.js","./assets/web-Ce_VSLbp.js","./assets/web-Cg7zYvBI.js","./assets/web-CrS-htG1.js","./assets/web-DGEkKElT.js"];
const CACHE = 'habit-99ec57f8d0';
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
