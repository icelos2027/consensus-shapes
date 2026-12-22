// 离线缓存：页面先走网络（拿到最新版），断网时用缓存；页面用到的字体在第一次打开时全部存好。
// VERSION 和 FONTS 两行由 build.py 按内容写入，不要手改。
// 同一个 github.io 域名下还有别的 app，它们的缓存也在这里，所以只清理本 app 自己的旧版本（前缀相同的）。
const PREFIX = 'consensus-shapes-';
const VERSION = 'bce0de7716';
const FONTS = ["body-0.woff2", "body-10.woff2", "body-11.woff2", "body-12.woff2", "body-13.woff2", "body-256.woff2", "body-257.woff2", "body-26.woff2", "body-27.woff2", "body-28.woff2", "body-29.woff2", "body-3.woff2", "body-30.woff2", "body-31.woff2", "body-32.woff2", "body-36.woff2", "body-4.woff2", "body-5.woff2", "body-6.woff2", "body-7.woff2", "body-71.woff2", "body-8.woff2", "body-9.woff2", "mono-0.woff2"];
const CACHE = PREFIX + VERSION;
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icons/apple-touch-icon.png', 'icons/icon-192.png', ...FONTS.map(f => 'fonts/' + f)];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (!new URL(req.url).pathname.startsWith(new URL(self.registration.scope).pathname)) return;
  if (req.mode === 'navigate' || req.url.endsWith('.html')) {
    e.respondWith(fetch(req).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)); } return r; })
      .catch(() => caches.match(req, { cacheName: CACHE }).then(r => r || caches.match('./', { cacheName: CACHE }))));
    return;
  }
  e.respondWith(caches.match(req, { cacheName: CACHE }).then(hit => hit || fetch(req).then(r => {
    if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)); }
    return r;
  })));
});
