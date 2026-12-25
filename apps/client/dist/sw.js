// Service worker: halaman selalu dicoba dari jaringan dulu (agar versi baru langsung terpakai),
// aset ber-hash dari cache, API tidak pernah di-cache.
// Daftar aset dan nama cache diisi saat build (vite.config.ts): semua layar bisa dibuka offline sejak kunjungan
// pertama, dan aset versi lama dihapus saat versi baru aktif.
const ASSETS = ["./assets/Charts-35drPaiC.js","./assets/ExploreDialog-DN0P5hkh.js","./assets/HabitForm-Bpd1xYTA.js","./assets/Habits-CXxBm_5n.js","./assets/MonthView-4HYcpnf7.js","./assets/Onboarding-C_ziilkM.js","./assets/PackDialog-DCTRBDRR.js","./assets/Progress-Dd2kHFvT.js","./assets/Recap-NGzzjukv.js","./assets/Review-BJp4rYf6.js","./assets/Routine-COvaq4vF.js","./assets/ScoreCard-Mzd-Yngg.js","./assets/Search-DFu6JA6x.js","./assets/Settings-B4uR9sfk.js","./assets/SettingsAccount-XG8QbR4Y.js","./assets/ShareDialog-QirH--Q0.js","./assets/Story-9HVzqF3O.js","./assets/Strength-nU1M7c7q.js","./assets/SubTabs-DEfSo5CH.js","./assets/TimerDialog-BDxyUtls.js","./assets/WeekView-tBY_QgQB.js","./assets/YearRecap-DvochiiM.js","./assets/browser-H9eus0Zt.js","./assets/esm-BVI_QqmX.js","./assets/esm-C8XOCn0k.js","./assets/esm-JbYXWi5o.js","./assets/esm-LC-RPhMF.js","./assets/esm-XoGjCTDw.js","./assets/esm-cjMtcxBn.js","./assets/index-BMdtnyUz.css","./assets/index-BXN0U8cp.js","./assets/packs-oc8xAE3b.js","./assets/plus-jakarta-sans-latin-wght-normal-eXO_dkmS.woff2","./assets/qrcode-o8nLen_f.js","./assets/rolldown-runtime-DRW34idl.js","./assets/web-BCH4JsfW.js","./assets/web-CGGEt48h.js","./assets/web-Cy04GC6X.js","./assets/web-i4465fCw.js","./assets/web-l8Z9YD8l.js","./assets/web-y8aWt_7N.js"];
const CACHE = 'habit-d64159d99c';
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
