/* in the manifest.json when working in localhost add 
fabrhub.github.io/ 
before the name of the subfolder app for the
  "scope": "/fabrhub.github.io/random-picker-pwa/",
  "start_url": "/fabrhub.github.io/random-picker-pwa/",
  values, remove it before deploy*/

importScripts(
  'https://storage.googleapis.com/workbox-cdn/releases/6.4.1/workbox-sw.js'
);

workbox.routing.registerRoute(
  ({request}) => request.destination === 'image',
  new workbox.strategies.CacheFirst({
    cacheName: 'images',
    plugins: [
      new workbox.expiration.ExpirationPlugin({
        maxEntries: 60,
        maxAgeSeconds: 30 * 24 * 60 * 60, // 30 Days
      }),
    ],
  })
);
