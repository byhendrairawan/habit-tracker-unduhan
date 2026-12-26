// Service worker: halaman selalu dicoba dari jaringan dulu (agar versi baru langsung terpakai),
// aset ber-hash dari cache, API tidak pernah di-cache.
// Daftar aset dan nama cache diisi saat build (vite.config.ts): semua layar bisa dibuka offline sejak kunjungan
// pertama, dan aset versi lama dihapus saat versi baru aktif.
const ASSETS = ["./assets/Charts-BHYnnKFz.js","./assets/ExploreDialog-BeCuDwG_.js","./assets/HabitForm-DlHzI-TT.js","./assets/Habits-DwbI_zCb.js","./assets/MonthView-CL0hIOic.js","./assets/Onboarding-4GJbCnx5.js","./assets/PackDialog-B-41pBgF.js","./assets/Progress-thBxw_RO.js","./assets/Recap-B-axhaKW.js","./assets/Review-C4wMcKQX.js","./assets/Routine-BZcDlSHy.js","./assets/ScoreCard-DrGTgM5s.js","./assets/Search-DKtBFgJq.js","./assets/Settings-C_xXEEMU.js","./assets/SettingsAccount-BulMx4sC.js","./assets/ShareDialog-BR-GLG6K.js","./assets/Story-BjWQAwpn.js","./assets/Strength-Dv04dfso.js","./assets/SubTabs-Ik9QfbhL.js","./assets/TimerDialog-B-_6-rGe.js","./assets/WeekView-DVxLU1Lq.js","./assets/YearRecap-DtC2BxNp.js","./assets/browser-H9eus0Zt.js","./assets/esm-CKAsD9lz.js","./assets/esm-Cj-D1mOH.js","./assets/esm-DUQ9PhwK.js","./assets/esm-DZXQJp1E.js","./assets/esm-LZ3GEzRy.js","./assets/esm-WV4zNiBL.js","./assets/index-Byt1h5f2.js","./assets/index-CZAGM-NE.css","./assets/packs-oc8xAE3b.js","./assets/plus-jakarta-sans-latin-wght-normal-eXO_dkmS.woff2","./assets/qrcode-o8nLen_f.js","./assets/rolldown-runtime-DRW34idl.js","./assets/web-8IE16Rnc.js","./assets/web-B5iEV5BA.js","./assets/web-CCFg-_9z.js","./assets/web-D-M-4Hr7.js","./assets/web-VRtztiBB.js","./assets/web-b8sZ1QhA.js"];
const CACHE = 'habit-cec0ee030e';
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
