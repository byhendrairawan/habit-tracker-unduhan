// Service worker: halaman selalu dicoba dari jaringan dulu (agar versi baru langsung terpakai),
// aset ber-hash dari cache, API tidak pernah di-cache.
// Daftar aset dan nama cache diisi saat build (vite.config.ts): semua layar bisa dibuka offline sejak kunjungan
// pertama, dan aset versi lama dihapus saat versi baru aktif.
const ASSETS = ["./assets/ExploreDialog-CyKsMGcG.js","./assets/HabitForm-ZU0gSlAS.js","./assets/Habits-2vKMTUIx.js","./assets/MonthView-CAtUwTm1.js","./assets/Onboarding-CefZ9x4-.js","./assets/PackDialog-BB01OjXz.js","./assets/Progress-BdUwcp7O.js","./assets/Recap-DIjFPuFm.js","./assets/Review-BNKlAZ3M.js","./assets/Routine-CqOJCqq6.js","./assets/ScoreCard-Bnfp9bE9.js","./assets/Search-cH6hS3VW.js","./assets/Settings-BrKOAPes.js","./assets/SettingsAccount-3poS_Kgf.js","./assets/ShareDialog-DSqjrtaJ.js","./assets/Story-XwL81apo.js","./assets/Strength-CEga6YLv.js","./assets/SubTabs-leVYhq1b.js","./assets/TimerDialog-CQiU3l2F.js","./assets/WeekView-BBsXx_uH.js","./assets/YearRecap-BkdcTAt1.js","./assets/browser-H9eus0Zt.js","./assets/esm--Wh_ZntK.js","./assets/esm-Bq5HNRp5.js","./assets/esm-CbkZ-aWr.js","./assets/esm-DWfExSwP.js","./assets/esm-RjmIFE61.js","./assets/esm-VeMWxrZh.js","./assets/index-8ZWlR-Ox.css","./assets/index-BuLt0EXl.js","./assets/packs-oc8xAE3b.js","./assets/plus-jakarta-sans-latin-wght-normal-eXO_dkmS.woff2","./assets/qrcode-o8nLen_f.js","./assets/rolldown-runtime-DRW34idl.js","./assets/web-4SHiL51s.js","./assets/web-Bc0ia2kh.js","./assets/web-Cc-XXBjT.js","./assets/web-DFrNgckS.js","./assets/web-DdRhkgXH.js","./assets/web-Dgk1q7E7.js"];
const CACHE = 'habit-21c6f2df92';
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
