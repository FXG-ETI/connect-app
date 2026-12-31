/* eden service worker: makes the site an installable app that opens instantly and works offline.
   Bump VERSION whenever you deploy changes to the app shell. */
const VERSION = "eden-v7";
const SHELL = `${VERSION}-shell`;
const MEDIA = `${VERSION}-media`;
const FONTS = "connect-fonts";

const PAGES = [
  "index.html", "swipe.html", "live.html", "stream.html", "golive.html", "coins.html", "messages.html",
  "groups.html", "redpacket.html", "packet.html", "profile.html", "edit-profile.html", "account.html",
  "login.html", "signup.html", "verify.html", "gallery.html", "reviews.html", "offline.html"
];
const FILES = [
  "./", ...PAGES, "manifest.webmanifest",
  "assets/connect.css", "assets/connect.js", "assets/photos.js",
  "assets/icons/icon.svg", "assets/icons/icon-32.png", "assets/icons/icon-192.png", "assets/icons/apple-touch-icon.png"
];

// The photo list lives in assets/photos.js (it sets window.CX_PHOTOS).
const photoList = () => {
  try {
    self.window = self;
    importScripts("assets/photos.js");
    const p = self.CX_PHOTOS || { people: [], scenes: [] };
    return [
      ...p.people.flatMap(id => [`assets/people/${id}.jpg`, `assets/people/${id}-av.jpg`]),
      ...p.scenes.map(id => `assets/moments/${id}.jpg`)
    ];
  } catch { return []; }
};

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    await (await caches.open(SHELL)).addAll(FILES);
    // Photos are nice to have offline, but one failing shouldn't block the install.
    const media = await caches.open(MEDIA);
    await Promise.allSettled(photoList().map(u => media.add(u)));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key !== SHELL && key !== MEDIA && key !== FONTS) await caches.delete(key);
    await self.clients.claim();
  })());
});

const fresh = async (req, cacheName) => {
  const res = await fetch(req);
  if (res.ok || res.type === "opaque") (await caches.open(cacheName)).put(req, res.clone());
  return res;
};

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // API: always live. Uploaded photos never change, so they're cached; the database switch
  // (api/config) falls back to its last copy when offline. Everything else goes straight to the server.
  if (url.origin === location.origin && url.pathname.startsWith("/api/")) {
    if (url.pathname === "/api/photo") event.respondWith(caches.match(req).then(hit => hit || fresh(req, MEDIA)));
    else if (url.pathname === "/api/config") event.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(SHELL).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req).then(hit => hit || new Response("", { headers: { "Content-Type": "application/javascript" } }))));
    return;
  }

  // Pages: try the network for the newest version, fall back to the cached copy, then the offline page.
  // Query strings (profile.html?id=3) share one cached page; the page reads the id itself.
  if (req.mode === "navigate" && url.origin === location.origin) {
    event.respondWith((async () => {
      try {
        const res = await fetch(req);
        if (res.ok) (await caches.open(SHELL)).put(url.pathname === "/" ? "./" : url.pathname.slice(1), res.clone());
        return res;
      } catch {
        return (await caches.match(req, { ignoreSearch: true })) ||
               (await caches.match(url.pathname.slice(1) || "./", { ignoreSearch: true })) ||
               (await caches.match("offline.html"));
      }
    })());
    return;
  }

  // Photos: cache first.
  if (url.origin === location.origin && /^\/assets\/(people|moments|icons)\//.test(url.pathname)) {
    event.respondWith(caches.match(req).then(hit => hit || fresh(req, MEDIA)));
    return;
  }

  // App code, styles and fonts: serve the cached copy straight away and refresh it in the background.
  const isFont = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if (url.origin === location.origin || isFont) {
    event.respondWith((async () => {
      const cacheName = isFont ? FONTS : SHELL;
      const hit = await caches.match(req);
      const update = fresh(req, cacheName).catch(() => hit);
      return hit || update;
    })());
  }
});
