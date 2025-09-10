// Nama cache unik untuk versi aplikasi ini
const CACHE_NAME = 'image-resizer-v1';

// Daftar file yang akan disimpan di cache untuk penggunaan offline
const urlsToCache = [
  '/',
  '/index.html'
];

// Event 'install': Dipanggil saat service worker pertama kali diinstal
self.addEventListener('install', event => {
  // Tunggu hingga proses caching selesai
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        // Tambahkan semua file yang diperlukan ke dalam cache
        return cache.addAll(urlsToCache);
      })
  );
});

// Event 'fetch': Dipanggil setiap kali halaman meminta sebuah resource (file, gambar, dll.)
self.addEventListener('fetch', event => {
  event.respondWith(
    // Coba cari resource di cache terlebih dahulu
    caches.match(event.request)
      .then(response => {
        // Jika resource ditemukan di cache, kembalikan dari cache
        if (response) {
          return response;
        }
        // Jika tidak ada di cache, ambil dari jaringan (internet)
        return fetch(event.request);
      }
    )
  );
});

