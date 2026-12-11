// package_release.py inserts the exact public assets and revision of this build.
const assets = {
  "index.html": "sha256-qRfkOHKB1GoBAQ36FU+nduDEHQYHR7plFjEHVY+TMUk=",
  "to-the-stars.html": "sha256-M1sIrxg5p1flOStFjKYEgW2ag10eyxRfir2sGq6Eifw=",
  "Moonwake.html": "sha256-+UrI+MjMMgLjSy4ceC5OlLO4tb+elAqAQl70AescJqI=",
  "l/index.html": "sha256-vodQU0EeeXTaYDtAZWjONmbmRmYdT9C5wbZxa4is1PA=",
  "art/lunar-bay.webp": "sha256-x5rOAFgO0PtYgxA+CotuvRTYT4aJ82VwzTo/clSVqfg=",
  "art/lunar-bay-tall.webp": "sha256-yxylNcVbV1NTTVTttraCS2MbrLFHIsniE+sh3zbfeHI=",
  "r/index.html": "sha256-7zIb2HvTAha6f1cPw6gRsLAInwbbSoIfCbkE4Z0gdGs=",
  "art/rosewater.webp": "sha256-/PX2XTz9JIeRMAX7H9/06kotWjvKzOwZcJqC+BDuyvE=",
  "art/rosewater-tall.webp": "sha256-jHK6LJ1+RTBLkfMA8pL6hm6iui2Kx2UaZwzcs7kadJQ=",
  "e/index.html": "sha256-BO725PWxIAKnHi1mHNzY4EYztszH4V968JBRSLV3yRA=",
  "art/evergreen.webp": "sha256-hlVpZl58oBVH9VVcqQjHQ0qJEKKR2149pvqfzvmb6Uc=",
  "art/evergreen-tall.webp": "sha256-SfyRHHaHaTMj7h8UCg1hkIQj6G9r2oR0YN6AV9DOO5M=",
  "app.webmanifest": "sha256-FtqHEGDrndvTNp5yn3GuzSLl+PIRrqro+erI9AXrv1Y=",
  "icons/moonwake-180.png": "sha256-yTCqHh82L/SRQF/YmR5c1uKgO9udclXTJ4EyRy/Kpa4=",
  "icons/moonwake-192.png": "sha256-2LljOI2mHqI5Js+mfpn/Xq1LNm3/yuonVnOZbYrvPIA=",
  "icons/moonwake-512.png": "sha256-KQjqb/+zc92XvXMUP0i4/CiZAM3j+nQ2j61jmMHaPv0=",
  "icons/moonwake-maskable.png": "sha256-nMK0VAB7HJOYr78pDqGnc4WtWQdFoWhAQl8OMGCM2l8="
};
const scope = self.registration.scope;
const prefix = 'moonwake:' + scope + ':';
const revision = prefix + '85d5324e40b7165770b9';

self.addEventListener('install', event => {
  // Install atomically. A partial rollout must never replace a working offline copy.
  const requests = Object.entries(assets).map(([path, integrity]) =>
    new Request(new URL(path, scope), {cache: 'reload', integrity}));
  event.waitUntil(caches.open(revision).then(cache => cache.addAll(requests)));
});

self.addEventListener('activate', event => {
  // Let old sessions finish editing before the browser activates an update.
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(prefix) && key !== revision)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const {request} = event;
  if (request.method !== 'GET' || !request.url.startsWith(scope) || request.headers.has('range')) return;
  let path = new URL(request.url).pathname.slice(new URL(scope).pathname.length);
  if (!path || path.endsWith('/')) path += 'index.html';
  // Only serve the built files. Exclude community data, other Pages projects
  // and user-provided URLs. World redirect pages keep the original fragment.
  if (!Object.hasOwn(assets, path)) return;
  event.respondWith((async () => {
    // Pick up a published fix on the next online navigation. Never reload an
    // open song or replace the last complete offline copy with a partial build.
    if (path.endsWith('.html')) {
      try {
        const response = await fetch(request, {cache: 'no-cache'});
        if (response.ok) return response;
      } catch { /* Offline */ }
    }
    const cache = await caches.open(revision);
    return await cache.match(new URL(path, scope)) || fetch(request);
  })());
});
