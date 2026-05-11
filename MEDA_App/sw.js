// Simple Service Worker for app installability
self.addEventListener('install', (event) => {
    // Force the waiting service worker to become the active service worker.
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    // Optional: Clean up old caches here.
});

self.addEventListener('fetch', (event) => {
    // Required to be installable, even if it does nothing yet.
});