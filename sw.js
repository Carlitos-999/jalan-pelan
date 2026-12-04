var C="jalan-pelan-v7",A=["./","index.html","css/style.css","js/state.js","js/data.js","js/engine.js","js/weather.js","js/areas.js","js/ui.js","js/main.js","manifest.json","icon.svg","icon-192.png","icon-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(A)}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET")return;var u=new URL(r.url);
if(u.origin!==location.origin&&!/fonts\.(googleapis|gstatic)\.com$/.test(u.host))return;
e.respondWith(caches.match(r).then(function(h){var n=fetch(r).then(function(x){if(x&&(x.ok||x.type==="opaque")){var cp=x.clone();caches.open(C).then(function(c){c.put(r,cp)})}return x}).catch(function(){return h||caches.match("index.html")});return h||n}))});
