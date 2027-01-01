// Service worker: halaman selalu dicoba dari jaringan dulu (agar versi baru langsung terpakai),
// aset ber-hash dari cache, API tidak pernah di-cache.
// Daftar aset dan nama cache diisi saat build (vite.config.ts): semua layar bisa dibuka offline sejak kunjungan
// pertama, dan aset versi lama dihapus saat versi baru aktif.
const ASSETS = ["./assets/App-FFuFKm0w.js","./assets/ExploreDialog-CLXmX8VQ.js","./assets/HabitForm-DshexKHy.js","./assets/Habits-rZTLIbxW.js","./assets/Journal-CjP8pIY4.js","./assets/Month-CMClwUeT.js","./assets/Onboarding-DGKBESEw.js","./assets/PackDialog-CuFySioa.js","./assets/Progress-CkKEpGoH.js","./assets/ProgressRing-CyPswTEZ.js","./assets/Ramadan-D9eKNpGS.js","./assets/Recap-C8MJv6l7.js","./assets/Review-CHQubfyS.js","./assets/Routine-C5BjbyT5.js","./assets/Salat-DlO2w07U.js","./assets/ScoreCard-Bfbj_Ktw.js","./assets/Search-WH9ZkTDl.js","./assets/Settings-Brz-a0PT.js","./assets/SettingsAccount-WKipi5DT.js","./assets/ShareDialog-B81Emuc_.js","./assets/Story-DkTORDJ7.js","./assets/SubTabs-Dfir3jG1.js","./assets/TallyDialog-C61fq7ag.js","./assets/TimerDialog-B8MHJdfd.js","./assets/WeekView-BhQ2OB88.js","./assets/YearRecap-DMy3ugZK.js","./assets/browser-H9eus0Zt.js","./assets/cormorant-latin-wght-italic-fK1K6cqR.woff2","./assets/cormorant-latin-wght-normal-TWnWzmap.woff2","./assets/en-C6zMwSng.js","./assets/esm-BEP4SGIT.js","./assets/esm-CZ0hHPb9.js","./assets/esm-Ce076ToM.js","./assets/esm-DQwkxN4H.js","./assets/esm-DtWGOnaG.js","./assets/esm-OpldPFYn.js","./assets/figtree-latin-wght-normal-BotCrtXF.woff2","./assets/index-5iZgsl0z.css","./assets/index-DdwSlsc8.js","./assets/packs-BBzREqVa.js","./assets/qrcode-o8nLen_f.js","./assets/store-Bp4_4e2N.js","./assets/wake-CJ14RRQF.js","./assets/web-3eK9giQY.js","./assets/web-Bf8MX_wV.js","./assets/web-BqQzOmw0.js","./assets/web-C_sqmhDD.js","./assets/web-DIAniWT8.js","./assets/web-DbUAFKuL.js"];
const CACHE = 'habit-51d4c31eb5';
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
