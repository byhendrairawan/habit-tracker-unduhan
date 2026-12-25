// Service worker: halaman selalu dicoba dari jaringan dulu (agar versi baru langsung terpakai),
// aset ber-hash dari cache, API tidak pernah di-cache.
// Daftar aset dan nama cache diisi saat build (vite.config.ts): semua layar bisa dibuka offline sejak kunjungan
// pertama, dan aset versi lama dihapus saat versi baru aktif.
const ASSETS = ["./assets/Charts-CRKcrPwo.js","./assets/ExploreDialog-C8Df2vHY.js","./assets/HabitForm-AXtl0DfX.js","./assets/Habits-Ch8BZGYy.js","./assets/MonthView-DYMe5gil.js","./assets/Onboarding-CrfoAwtb.js","./assets/PackDialog-CgAAW-G-.js","./assets/Progress-l1SKmrPn.js","./assets/Recap-9mpBxvNB.js","./assets/Review-D89umlzR.js","./assets/Routine-B3cEW4py.js","./assets/ScoreCard-Wr-F1Tdi.js","./assets/Search-CxFKPLir.js","./assets/Settings-BQOtt-m7.js","./assets/SettingsAccount-dW3lmJbn.js","./assets/ShareDialog-B4YpG8vQ.js","./assets/Story-CsBxEiNk.js","./assets/Strength-qNh_eG5M.js","./assets/SubTabs-BW-wQBth.js","./assets/TimerDialog-CDe-A5iZ.js","./assets/WeekView-FeqpQqEk.js","./assets/YearRecap-BmkIb8Wt.js","./assets/browser-H9eus0Zt.js","./assets/esm-BBJ97opn.js","./assets/esm-BzCcDU09.js","./assets/esm-C-q1HnnU.js","./assets/esm-CsCK8NjO.js","./assets/esm-NhOhAW_X.js","./assets/esm-zEoYTdaE.js","./assets/index-BNKOjZAy.css","./assets/index-Ckyx5hvN.js","./assets/packs-oc8xAE3b.js","./assets/plus-jakarta-sans-latin-wght-normal-eXO_dkmS.woff2","./assets/qrcode-o8nLen_f.js","./assets/rolldown-runtime-DRW34idl.js","./assets/web-1p7I4pNY.js","./assets/web-BXqidyU3.js","./assets/web-Bi_gHbhg.js","./assets/web-D4-2FRIE.js","./assets/web-DKB-Ihqb.js","./assets/web-ktpaCFdi.js"];
const CACHE = 'habit-f8366d7da9';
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
