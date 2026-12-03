/* HolidayHub service worker: offline app shell + runtime asset cache.
   v2: never caches API traffic (cloud or self-hosted), and always asks the
   network first for pages and config.js so updates arrive straight away. */
const CACHE = 'holidayhub-v2';
const SHELL = [
  './', 'index.html', 'planner.html', 'corfu2026.html', 'config.js', 'manifest.webmanifest',
  'icon-192.png', 'icon-512.png', 'apple-touch-icon.png',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js',
  'https://unpkg.com/leaflet.markercluster@1.5.3/dist/MarkerCluster.css',
  'https://unpkg.com/leaflet.markercluster@1.5.3/dist/MarkerCluster.Default.css',
  'https://unpkg.com/leaflet.markercluster@1.5.3/dist/leaflet.markercluster.js',
  'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js',
  'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Hanken+Grotesk:wght@300;400;500;600;700&display=swap'
];
/* Supabase API paths when the API is served from the app's own address (self-hosted). */
const API_PATHS = ['/auth/v1/', '/rest/v1/', '/realtime/v1/', '/storage/v1/', '/functions/v1/'];

function isApiRequest(url) {
  if (url.hostname.indexOf('supabase.co') > -1) return true;           // Supabase cloud
  if (url.origin !== self.location.origin) return false;
  return API_PATHS.some(p => url.pathname.indexOf(p) === 0);           // self-hosted, same address
}

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c =>
    Promise.allSettled(SHELL.map(u => c.add(new Request(u, { mode: u.startsWith('http') ? 'no-cors' : 'same-origin' }))))
  ));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (isApiRequest(url)) return;   // live database, sign-in, files, live sync: never intercept
  const isHTML = req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html');
  const isConfig = url.origin === self.location.origin && /\/config\.js$/.test(url.pathname);
  if (isHTML || isConfig) {
    /* network first, so a new version or new settings are picked up at once;
       the cached copy is only the offline fallback */
    e.respondWith(
      fetch(req).then(r => { if (r && r.ok) { const c = r.clone(); caches.open(CACHE).then(ca => ca.put(req, c)); } return r; })
        .catch(() => caches.match(req, { ignoreSearch: true }).then(m => m || (isHTML ? caches.match('index.html') : undefined)))
    );
    return;
  }
  e.respondWith(
    caches.match(req).then(m => m || fetch(req).then(r => {
      if (r && (r.ok || r.type === 'opaque')) { const c = r.clone(); caches.open(CACHE).then(ca => ca.put(req, c)); }
      return r;
    }).catch(() => m))
  );
});
