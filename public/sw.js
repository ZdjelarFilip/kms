// Service worker: the site installs to the home screen and the programme opens without a connection.
// scripts/prerender.mjs fills PRECACHE with the built files and VERSION with their hash at build time.
const VERSION = 'dev'
const PRECACHE = []
const CACHE = `kms-${VERSION}`
const RUNTIME = 'kms-runtime'
// A server may answer with Vary: Origin; a module script asks with an Origin, the precache did not.
const MATCH = { ignoreVary: true, ignoreSearch: false }

// A redirected response cannot answer a navigation, so store the final page under the asked address.
async function store(cache, url) {
  const res = await fetch(url, { cache: 'reload' })
  if (!res.ok) throw new Error(`${url}: ${res.status}`)
  await cache.put(url, res.redirected ? new Response(await res.blob(), { status: 200, headers: res.headers }) : res)
}

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => Promise.all(PRECACHE.map((u) => store(c, u)))).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== RUNTIME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const req = event.request
  const url = new URL(req.url)
  if (req.method !== 'GET' || url.origin !== self.location.origin) return

  // Pages: the network first, so the programme is fresh; offline, the saved page or the app shell
  // (every page is the same app, so the shell can show any of them).
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) { const copy = res.clone(); caches.open(RUNTIME).then((c) => c.put(url.pathname, copy)) }
          return res
        })
        .catch(async () => (await caches.match(url.pathname, MATCH)) || (await caches.match('/', MATCH))),
    )
    return
  }

  // Built files have hashed names and never change: cache first. Photos: cache as they are seen.
  if (url.pathname.startsWith('/assets/') || url.pathname.startsWith('/img/') || /\.(png|webmanifest)$/.test(url.pathname)) {
    event.respondWith(
      caches.match(req, MATCH).then((hit) => hit || fetch(req).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(RUNTIME).then((c) => c.put(req, copy)) }
        return res
      })),
    )
  }
})
