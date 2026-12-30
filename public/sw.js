const CACHE_NAME = 'nepali-unicode-v2'

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      cache.addAll(['/', '/manifest.webmanifest'])
    )
  )

  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  )

  self.clients.claim()
})

self.addEventListener('fetch', (event) => {
  const request = event.request

  if (request.method !== 'GET') return

  const url = new URL(request.url)

  // Do not intercept requests to external websites
  if (url.origin !== self.location.origin) return

  // Network-first strategy
  event.respondWith(
    (async () => {
      try {
        const response = await fetch(request)

        if (response && response.status === 200) {
          const cache = await caches.open(CACHE_NAME)
          await cache.put(request, response.clone())
        }

        return response
      } catch (error) {
        // Use cached content only when network is unavailable
        const cached = await caches.match(request)

        if (cached) return cached

        if (request.mode === 'navigate') {
          const fallback = await caches.match('/')
          if (fallback) return fallback
        }

        throw error
      }
    })()
  )
})
