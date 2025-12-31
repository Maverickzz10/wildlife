const CACHE_NAME = 'jacob-wildlife-v1';
const ASSETS = [
    '/',
    '/index.html',
    '/animals.html',
    '/map.html',
    '/help.html',
    '/favourites.html',
    '/css/style.css',
    '/js/app.js',
    '/data/animals.json'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
    );
});

self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => {
            return response || fetch(event.request);
        })
    );
});