// Keeps a copy of the app on the device, so it opens without internet. The name changes with every update.
const NAME='logmill-f6f9d0a4d0',FILES=["./", "manifest.webmanifest", "icon-192.png", "icon-512.png", "fonts/work-sans-400.woff2", "fonts/work-sans-600.woff2", "fonts/zilla-slab-600.woff2", "fonts/zilla-slab-700.woff2"];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('logmill-')&&n!==NAME).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(caches.open(NAME).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
