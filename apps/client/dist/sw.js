// Service worker: halaman selalu dicoba dari jaringan dulu (agar versi baru langsung terpakai),
// aset ber-hash dari cache, API tidak pernah di-cache.
// Daftar aset dan nama cache diisi saat build (vite.config.ts): semua layar bisa dibuka offline sejak kunjungan
// pertama, dan aset versi lama dihapus saat versi baru aktif.
const ASSETS = ["./assets/ExploreDialog-BZCR-SF-.js","./assets/HabitForm-9SJDmNJ9.js","./assets/Habits-WsuZwLrx.js","./assets/MonthView--Ck0aYWD.js","./assets/Onboarding-CsxWJ3TK.js","./assets/PackDialog-CDxva_Fr.js","./assets/Progress-BhG9pqMc.js","./assets/Recap-D-g0IYrg.js","./assets/Review-9IMKzIZL.js","./assets/Routine-Cm9kLo6k.js","./assets/ScoreCard-B-Is-sjY.js","./assets/Search-DYKzfPap.js","./assets/Settings-KxzZ9osD.js","./assets/SettingsAccount-CiHs5mIl.js","./assets/ShareDialog-BQvgLRv8.js","./assets/Story-Clj2Kyii.js","./assets/Strength-B7YHi77k.js","./assets/SubTabs-Czz8xKk5.js","./assets/TimerDialog-Cn9TGWtf.js","./assets/WeekView-Clq54Vfa.js","./assets/YearRecap-Dl_1fZk3.js","./assets/browser-H9eus0Zt.js","./assets/esm--dqm_d_X.js","./assets/esm-6jypn8xk.js","./assets/esm-Ck7Vr_k5.js","./assets/esm-D9jL0EBc.js","./assets/esm-cOSCN2Nm.js","./assets/esm-u6B40y-L.js","./assets/files-D5F7rMkV.js","./assets/index-B2-G1p5k.css","./assets/index-BYlpazyj.js","./assets/packs-oc8xAE3b.js","./assets/plus-jakarta-sans-latin-wght-normal-eXO_dkmS.woff2","./assets/qrcode-o8nLen_f.js","./assets/rolldown-runtime-DRW34idl.js","./assets/web-BFBH6AOs.js","./assets/web-CTwtk07n.js","./assets/web-Cne64anV.js","./assets/web-D23UJyLx.js","./assets/web-DsJb-vbj.js","./assets/web-Khs5TE9V.js"];
const CACHE = 'habit-0122f97851';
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
