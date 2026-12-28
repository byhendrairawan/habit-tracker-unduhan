// Service worker: halaman selalu dicoba dari jaringan dulu (agar versi baru langsung terpakai),
// aset ber-hash dari cache, API tidak pernah di-cache.
// Daftar aset dan nama cache diisi saat build (vite.config.ts): semua layar bisa dibuka offline sejak kunjungan
// pertama, dan aset versi lama dihapus saat versi baru aktif.
const ASSETS = ["./assets/App-CLbvVMIk.js","./assets/Charts-BTS0n9oz.js","./assets/ExploreDialog-DI_h7Mwj.js","./assets/HabitForm-Bstuv9Hh.js","./assets/Habits-C11nh9Th.js","./assets/MonthView-BkInZhET.js","./assets/Onboarding-5pPf025y.js","./assets/PackDialog-DIonT7Ik.js","./assets/Progress-D9kCZAwE.js","./assets/Ramadan-BxzwWUo2.js","./assets/Recap-Be7whs83.js","./assets/Review-Dq6WBO1G.js","./assets/Routine-C9vPxtn7.js","./assets/Salat-DTGgqIqR.js","./assets/ScoreCard-Bt2LZa6F.js","./assets/Search-Ba9KwWMt.js","./assets/Settings-D85qXnRt.js","./assets/SettingsAccount-BqhGaCiL.js","./assets/ShareDialog-DsAxfa-h.js","./assets/Story-DYNVw-52.js","./assets/Strength-DLIeQRoa.js","./assets/SubTabs-BtBy5kcN.js","./assets/TimerDialog-BK7FSajO.js","./assets/WeekView-CbWQ9fUX.js","./assets/YearRecap-DrVdpEWm.js","./assets/browser-H9eus0Zt.js","./assets/en-Bu7urdQv.js","./assets/esm-BI5qSTby.js","./assets/esm-BJMJ8qnU.js","./assets/esm-C5f_Os2_.js","./assets/esm-CckhED-T.js","./assets/esm-PLjToCEJ.js","./assets/esm-SkPCrE0b.js","./assets/index-BTfJj4fC.js","./assets/index-DnDku00y.css","./assets/packs-Ddy30RRO.js","./assets/plus-jakarta-sans-latin-wght-normal-eXO_dkmS.woff2","./assets/qrcode-o8nLen_f.js","./assets/store-C2baIO7B.js","./assets/web-Bz_Ft_f2.js","./assets/web-Cbnk0BQh.js","./assets/web-D0EF6exh.js","./assets/web-DymHPA-t.js","./assets/web-lPtfYXGd.js","./assets/web-sshYLusK.js"];
const CACHE = 'habit-83cda0b5d6';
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
