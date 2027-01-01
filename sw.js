// The app now lives in the ios folder. This removes the older offline copy from the main page.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.registration.unregister()));
