// Service worker: halaman selalu dicoba dari jaringan dulu (agar versi baru langsung terpakai),
// aset ber-hash dari cache, API tidak pernah di-cache.
// Daftar aset dan nama cache diisi saat build (vite.config.ts): semua layar bisa dibuka offline sejak kunjungan
// pertama, dan aset versi lama dihapus saat versi baru aktif.
const ASSETS = ["./assets/Habits-DW-vjVz0.js","./assets/Progress-CN9_rD2H.js","./assets/Settings-BlPl2IyX.js","./assets/Strength-wiGpmiiP.js","./assets/SubTabs-Y3SBNqpm.js","./assets/browser-H9eus0Zt.js","./assets/esm-B7Ci6voO.js","./assets/esm-B8srl0By.js","./assets/esm-BuT7osDS.js","./assets/esm-DeVgeD6H.js","./assets/esm-lf1f4V3G.js","./assets/esm-t-1LCwat.js","./assets/index-BRJ-sZhM.js","./assets/index-DIsrbf6Y.css","./assets/plus-jakarta-sans-latin-wght-normal-eXO_dkmS.woff2","./assets/qrcode-o8nLen_f.js","./assets/web-BTwJVVVm.js","./assets/web-BXlknVFJ.js","./assets/web-C4UAbXCb.js","./assets/web-C96X7CBB.js","./assets/web-CvKvQRR9.js","./assets/web-DiJ_XqJu.js"];
const CACHE = 'habit-eaff5eea64';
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
