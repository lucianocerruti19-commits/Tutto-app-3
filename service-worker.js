self.addEventListener("install", e => {
  e.waitUntil(
    caches.open("tutto").then(cache => {
      return cache.addAll([
        "index.html",
        "style.css",
        "script.js"
      ]);
    })
  );
});