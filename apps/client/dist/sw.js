// Service worker: halaman selalu dicoba dari jaringan dulu (agar versi baru langsung terpakai),
// aset ber-hash dari cache, API tidak pernah di-cache.
// Daftar aset dan nama cache diisi saat build (vite.config.ts): semua layar bisa dibuka offline sejak kunjungan
// pertama, dan aset versi lama dihapus saat versi baru aktif.
const ASSETS = ["./assets/ExploreDialog-DPN2dRMS.js","./assets/HabitForm-DTU3P055.js","./assets/Habits-DzrB_v-P.js","./assets/MonthView-bRhwVKGq.js","./assets/Onboarding-Dt1yoNnk.js","./assets/PackDialog-BAbeWPi8.js","./assets/Progress-C0Pod0mT.js","./assets/Recap-qu7V1CXD.js","./assets/Review-B2JCpYZ_.js","./assets/Routine-D07FDS2s.js","./assets/ScoreCard-ChDrtU6w.js","./assets/Search-D7WMtS6U.js","./assets/Settings-hq3RWcdD.js","./assets/SettingsAccount-Cud0Uebf.js","./assets/ShareDialog-Cy7SY6s2.js","./assets/Story-BF1PbZO5.js","./assets/Strength-Di-hCLMw.js","./assets/SubTabs-C6wK4eho.js","./assets/TimerDialog-C0sz5oqN.js","./assets/WeekView-BO2ylwzw.js","./assets/YearRecap-CjhKZAbH.js","./assets/browser-H9eus0Zt.js","./assets/esm-Bd_I1rJp.js","./assets/esm-C-kA90g6.js","./assets/esm-CFTpwM3f.js","./assets/esm-D-k5Q9vl.js","./assets/esm-FQZjfD-l.js","./assets/esm-pPwt6Z8z.js","./assets/index-B2-G1p5k.css","./assets/index-Bg4sGQwR.js","./assets/packs-oc8xAE3b.js","./assets/plus-jakarta-sans-latin-wght-normal-eXO_dkmS.woff2","./assets/qrcode-o8nLen_f.js","./assets/rolldown-runtime-DRW34idl.js","./assets/web-BRYy24pe.js","./assets/web-CFTIPy4e.js","./assets/web-D0v_aHKP.js","./assets/web-DBZ9iD05.js","./assets/web-DGp6Jye0.js","./assets/web-ZywmVwgX.js"];
const CACHE = 'habit-abde45c402';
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
