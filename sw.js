// Menyimpan aplikasi supaya tetap terbuka tanpa internet.
// Setiap kali file aplikasi diubah: naikkan VERSI di sini DAN angka ?v= di index.html.
// Angka itu mencegah browser mencampur file lama dan baru.
const VERSI = 'menuju2200-4';
const FILE = ['./', 'index.html', 'css/gaya.css', 'js/data-rencana.js', 'js/hitung.js', 'js/gabung.js', 'js/awan.js', 'js/partai.js', 'js/lichess.js', 'js/alat.js', 'js/app.js', 'vendor/buah.js', 'vendor/chess.min.js', 'vendor/firebase-lite.js', 'vendor/stockfish.js', 'vendor/stockfish.wasm', 'fonts/sofia-sans-latin-wght-normal.woff2', 'fonts/sofia-sans-latin-ext-wght-normal.woff2', 'fonts/sofia-sans-extra-condensed-latin-wght-normal.woff2', 'gambar/ikon.svg', 'gambar/ikon-192.png', 'gambar/ikon-512.png', 'manifest.webmanifest'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSI).then(c => c.addAll(FILE.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('menuju2200-') && x !== VERSI).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSI).then(async c => (await c.match(e.request, { ignoreSearch: true })) || fetch(e.request).catch(() => c.match('index.html'))));
});
