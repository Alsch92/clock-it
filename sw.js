// Offline support. Answers from the cache right away and refreshes the cache in the background,
// so the app opens instantly even with no signal, and an update shows up on the next open.
self.oninstall = e => e.waitUntil(caches.open('clockit').then(c => c.add('./'))); // works offline from the first install

self.onfetch = e => {
  if (e.request.method !== 'GET') return;
  const fresh = fetch(e.request).then(async res => {
    if (res.ok) await (await caches.open('clockit')).put(e.request, res.clone());
    return res;
  });
  // ignoreSearch: shortcut URLs (?nuevo, ?start=...) are the same page as ./
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fresh));
  e.waitUntil(fresh.catch(() => {})); // offline: the refresh fails quietly, the cached copy was already served
};
