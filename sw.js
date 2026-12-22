// Offline support. Answers from the cache right away and refreshes the cache in the background,
// so the app opens instantly even with no signal, and an update shows up on the next open.
// no-cache: GitHub Pages sends max-age=600, so a plain fetch can get the browser's own copy, up to 10 minutes
// old, instead of a new version. This asks the server every time (a tiny 304 when nothing changed).
self.oninstall = e => e.waitUntil(caches.open('clockit').then(c => c.add(new Request('./', { cache: 'no-cache' })))); // works offline from the first install

self.onfetch = e => {
  if (e.request.method !== 'GET') return;
  // The key drops the query: shortcut URLs (?nuevo, ?start=...) are the same page as ./ and share one entry.
  // Separate entries went stale: a lookup that ignored the query could keep returning an old ./?nuevo copy.
  const key = e.request.url.split('?')[0];
  const fresh = fetch(e.request, { cache: 'no-cache' }).then(async res => {
    if (res.ok) await (await caches.open('clockit')).put(key, res.clone());
    return res;
  });
  e.respondWith(caches.match(key).then(hit => hit || fresh));
  e.waitUntil(fresh.catch(() => {})); // offline: the refresh fails quietly, the cached copy was already served
};
