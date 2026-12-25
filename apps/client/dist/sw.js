// Service worker: halaman selalu dicoba dari jaringan dulu (agar versi baru langsung terpakai),
// aset ber-hash dari cache, API tidak pernah di-cache.
// Daftar aset dan nama cache diisi saat build (vite.config.ts): semua layar bisa dibuka offline sejak kunjungan
// pertama, dan aset versi lama dihapus saat versi baru aktif.
const ASSETS = ["./assets/ExploreDialog-DAxh6rg5.js","./assets/HabitForm-C4Kl-Hzw.js","./assets/Habits-BcJ7Y93J.js","./assets/MonthView-DboXZVyY.js","./assets/Onboarding-CPH-_731.js","./assets/PackDialog-CNrRm-lo.js","./assets/Progress-CrdroLzw.js","./assets/Recap-CgeY416q.js","./assets/Review-UUSFSMaA.js","./assets/Routine-sTULEe1V.js","./assets/ScoreCard-DVX-A8Gi.js","./assets/Search-CB_f0J9G.js","./assets/Settings-BmQh61s8.js","./assets/SettingsAccount-DumQhXcf.js","./assets/ShareDialog-CnJFTWlG.js","./assets/Story-DLtuFBi1.js","./assets/Strength-BMjqa_3g.js","./assets/SubTabs-wHpT9HwW.js","./assets/TimerDialog-l3fTURf2.js","./assets/WeekView-LTqdf3s3.js","./assets/YearRecap-CWqC_xOu.js","./assets/browser-H9eus0Zt.js","./assets/esm-B3m-EfoR.js","./assets/esm-BbJic5tu.js","./assets/esm-CCQFR2DO.js","./assets/esm-DqW18aOC.js","./assets/esm-RodUOZMB.js","./assets/esm-wK8ymI7D.js","./assets/index-8ZWlR-Ox.css","./assets/index-BizMiNZ7.js","./assets/packs-oc8xAE3b.js","./assets/plus-jakarta-sans-latin-wght-normal-eXO_dkmS.woff2","./assets/qrcode-o8nLen_f.js","./assets/rolldown-runtime-DRW34idl.js","./assets/web-B8r5zOZE.js","./assets/web-CNxpZiTM.js","./assets/web-CW_9kbiN.js","./assets/web-DCA2X-Nk.js","./assets/web-DZXZb4es.js","./assets/web-JXgbRI3u.js"];
const CACHE = 'habit-6e1622a282';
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
