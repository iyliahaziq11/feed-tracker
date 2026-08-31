// Minimal service worker — required by iOS/Android to allow "Add to Home Screen"
// to behave like an installed app. Does not cache anything, so the app always
// loads fresh data from Firestore.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', () => self.clients.claim());
self.addEventListener('fetch', () => {}); // no-op, just needs to exist
