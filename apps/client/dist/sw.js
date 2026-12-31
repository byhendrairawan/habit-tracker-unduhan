// Service worker: halaman selalu dicoba dari jaringan dulu (agar versi baru langsung terpakai),
// aset ber-hash dari cache, API tidak pernah di-cache.
// Daftar aset dan nama cache diisi saat build (vite.config.ts): semua layar bisa dibuka offline sejak kunjungan
// pertama, dan aset versi lama dihapus saat versi baru aktif.
const ASSETS = ["./assets/App-BMYaj2Ve.js","./assets/ExploreDialog-7QfoLRny.js","./assets/HabitForm-9UxsM8Rl.js","./assets/Habits-BVieDddY.js","./assets/Journal-DZ6tWV6e.js","./assets/Month-C2LZpcPk.js","./assets/Onboarding-Z-mSQB6Y.js","./assets/PackDialog-C3ZWTnQo.js","./assets/Progress-C-427CUN.js","./assets/ProgressRing-B3qTioIQ.js","./assets/Ramadan-BSkOQG0B.js","./assets/Recap-DXRjdlUl.js","./assets/Review-CSpXEfxV.js","./assets/Routine-CnmemXIc.js","./assets/Salat-uKRlLd3s.js","./assets/ScoreCard-DDRd7fCT.js","./assets/Search-BIbPBkbz.js","./assets/Settings-CijUzqmm.js","./assets/SettingsAccount-gYY2OE8d.js","./assets/ShareDialog-D4NkXXMS.js","./assets/Story-DzBIWb_t.js","./assets/SubTabs-CX01e2Hg.js","./assets/TimerDialog-BXHRCRgC.js","./assets/WeekView-DLkJ2zWw.js","./assets/YearRecap-BMbvWG8q.js","./assets/browser-H9eus0Zt.js","./assets/cormorant-latin-wght-italic-fK1K6cqR.woff2","./assets/cormorant-latin-wght-normal-TWnWzmap.woff2","./assets/en-CKUojl7F.js","./assets/esm-BLMEJcO6.js","./assets/esm-BTk7moNT.js","./assets/esm-C0C9yF1-.js","./assets/esm-CnZnR9_4.js","./assets/esm-DqJGV_d8.js","./assets/esm-q-fabf0o.js","./assets/figtree-latin-wght-normal-BotCrtXF.woff2","./assets/index-BUZvB72C.js","./assets/index-BclPwhYn.css","./assets/packs-BfiiaHaP.js","./assets/qrcode-o8nLen_f.js","./assets/store-B-aCVSgL.js","./assets/web-BD9gPxG7.js","./assets/web-BS90HL0W.js","./assets/web-Bv9YzRVm.js","./assets/web-CELIcqUn.js","./assets/web-CyNixWnA.js","./assets/web-Dzk3XXBy.js"];
const CACHE = 'habit-788b6f7371';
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
