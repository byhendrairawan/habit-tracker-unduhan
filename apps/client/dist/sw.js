// Service worker: halaman selalu dicoba dari jaringan dulu (agar versi baru langsung terpakai),
// aset ber-hash dari cache, API tidak pernah di-cache.
// Daftar aset dan nama cache diisi saat build (vite.config.ts): semua layar bisa dibuka offline sejak kunjungan
// pertama, dan aset versi lama dihapus saat versi baru aktif.
const ASSETS = ["./assets/Habits-CPpfSONw.js","./assets/Progress-CLPdpbab.js","./assets/Settings-DRVw-0iP.js","./assets/Strength-CiMccFNm.js","./assets/SubTabs-zhhdaUxu.js","./assets/browser-H9eus0Zt.js","./assets/esm-B24TqQ60.js","./assets/esm-CTOH0xK2.js","./assets/esm-Cvz-YOTd.js","./assets/esm-DHkWTwWA.js","./assets/esm-DL2sTOGm.js","./assets/esm-jZ1u4Yjx.js","./assets/index-CtEk4G6V.js","./assets/index-Cy_9V26_.css","./assets/plus-jakarta-sans-latin-wght-normal-eXO_dkmS.woff2","./assets/qrcode-o8nLen_f.js","./assets/web-B2You1ct.js","./assets/web-BeDYINRS.js","./assets/web-C7wWxiXm.js","./assets/web-D9k7Hufz.js","./assets/web-Dgsqpo5e.js","./assets/web-L3a2oDc2.js"];
const CACHE = 'habit-15469a6b40';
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
