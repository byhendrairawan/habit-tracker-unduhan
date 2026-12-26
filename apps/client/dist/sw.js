// Service worker: halaman selalu dicoba dari jaringan dulu (agar versi baru langsung terpakai),
// aset ber-hash dari cache, API tidak pernah di-cache.
// Daftar aset dan nama cache diisi saat build (vite.config.ts): semua layar bisa dibuka offline sejak kunjungan
// pertama, dan aset versi lama dihapus saat versi baru aktif.
const ASSETS = ["./assets/Charts-v8zMPgRI.js","./assets/ExploreDialog-DXsEX_Mg.js","./assets/HabitForm-BlOphGjh.js","./assets/Habits-Ci1vJj45.js","./assets/MonthView-y1tQAu5M.js","./assets/Onboarding-DJnbO1EF.js","./assets/PackDialog-BW25yQN1.js","./assets/Progress-BVGRfj4c.js","./assets/Recap-Dd1w-w4A.js","./assets/Review-C6Nr4J_d.js","./assets/Routine-B9EZo5Jo.js","./assets/ScoreCard-Y02K_anP.js","./assets/Search-Ca13sMlW.js","./assets/Settings-r5ehIRbZ.js","./assets/SettingsAccount-CpSsCbhb.js","./assets/ShareDialog-CJm7PS-x.js","./assets/Story-Dxtn3yJi.js","./assets/Strength-DoPFuOVe.js","./assets/SubTabs-CoHy3DJO.js","./assets/TimerDialog-D0XRnVS-.js","./assets/WeekView-DIybjEUJ.js","./assets/YearRecap-DDvlNZc-.js","./assets/browser-H9eus0Zt.js","./assets/esm-B1TZQwrY.js","./assets/esm-BRwmOqoK.js","./assets/esm-BY2O6DAs.js","./assets/esm-CM68-Sjn.js","./assets/esm-D1_drl1Y.js","./assets/esm-DnHsXRHH.js","./assets/index-BMdtnyUz.css","./assets/index-CoZls8Fl.js","./assets/packs-oc8xAE3b.js","./assets/plus-jakarta-sans-latin-wght-normal-eXO_dkmS.woff2","./assets/qrcode-o8nLen_f.js","./assets/rolldown-runtime-DRW34idl.js","./assets/web-BNVWHd6Z.js","./assets/web-Bt8EZyhQ.js","./assets/web-CFABqnKt.js","./assets/web-CMfwpqaA.js","./assets/web-CqZdzzrq.js","./assets/web-D56plMsh.js"];
const CACHE = 'habit-6c11b6ca19';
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
