const CACHE_NAME = "vuon-hoa-3a3-v1";
const PRECACHE = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./img/hoa_cuc.jpg",
  "./img/hoa_hong.jpg",
  "./img/hoa_huong_duong.jpg",
  "./img/hoa_sen.jpg",
  "./audio/bgm.mp3",
  "./audio/f_hoa_cuc.mp3",
  "./audio/f_hoa_hong.mp3",
  "./audio/f_hoa_huong_duong.mp3",
  "./audio/f_hoa_sen.mp3",
  "./audio/g1_ask.mp3",
  "./audio/g2_ask.mp3",
  "./audio/g3_ask.mp3",
  "./audio/g4_ask.mp3",
  "./audio/intro.mp3",
  "./audio/outro.mp3",
  "./audio/p1_ok.mp3",
  "./audio/p2_ok.mp3",
  "./audio/p3_ok.mp3",
  "./audio/p4_ok.mp3",
  "./audio/p_intro.mp3",
  "./audio/q1_ask.mp3",
  "./audio/q1_ok.mp3",
  "./audio/q2_ask.mp3",
  "./audio/q2_ok.mp3",
  "./audio/q3_ask.mp3",
  "./audio/q3_ok.mp3",
  "./audio/q4_ask.mp3",
  "./audio/q4_ok.mp3",
  "./audio/try_again.mp3"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
