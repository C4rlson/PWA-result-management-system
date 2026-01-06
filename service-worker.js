self.addEventListener("install", e => {
    e.waitUntil(
        caches.open("teacher-cache").then(cache =>
            cache.addAll([
                "./",
                "./index.html",
                "./style.css",
                "./app.js",
                "./db.js",
                "./sync.js"
            ])
        )
    );
});
