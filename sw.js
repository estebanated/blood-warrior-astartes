const CACHE_NAME = "blood-warrior-v11";
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./sfx/bolter.wav",
  "./sfx/chainsword.wav",
  "./sfx/dash.wav",
  "./sfx/defeat.wav",
  "./sfx/evaporate.wav",
  "./sfx/gib.wav",
  "./sfx/hit.wav",
  "./sfx/inferno.wav",
  "./sfx/math_correct.wav",
  "./sfx/math_wrong.wav",
  "./sfx/melta.wav",
  "./sfx/ork_death.wav",
  "./sfx/ork_gun.wav",
  "./sfx/parry.wav",
  "./sfx/pickup_big_medkit.wav",
  "./sfx/pickup_medkit.wav",
  "./sfx/pickup_powerup.wav",
  "./sfx/pickup_tank.wav",
  "./sfx/player_hit.wav",
  "./sfx/shield_block.wav",
  "./sfx/tank_aoe.wav",
  "./sfx/tank_fire.wav",
  "./sfx/trapdoor.wav",
  "./sfx/victory.wav"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Navigation requests: network-first so updates arrive when online, offline fallback to cached index.html
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put("./index.html", copy));
          }
          return res;
        })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }

  // Static assets: cache-first, falling back to network and caching successful responses
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return res;
      });
    })
  );
});
