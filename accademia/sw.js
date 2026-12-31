const C='accademia-v2';
const CORE=['./','index.html','manifest.webmanifest','apple-touch-icon.png','icon-192.png','icon-512.png'];
const IMG=["../img/cardio-0.jpg", "../img/cardio-1.jpg", "../img/mob-spalle-0.jpg", "../img/mob-spalle-1.jpg", "../img/mob-torace-0.jpg", "../img/mob-torace-1.jpg", "../img/mob-anche-0.jpg", "../img/mob-anche-1.jpg", "../img/mob-caviglie-0.jpg", "../img/mob-caviglie-1.jpg", "../img/plank-0.jpg", "../img/plank-1.jpg", "../img/pallof-0.jpg", "../img/pallof-1.jpg", "../img/squat-leva-0.jpg", "../img/squat-leva-1.jpg", "../img/panca-0.jpg", "../img/panca-1.jpg", "../img/lat-0.jpg", "../img/lat-1.jpg", "../img/iperestensioni-0.jpg", "../img/iperestensioni-1.jpg", "../img/military-0.jpg", "../img/military-1.jpg", "../img/rematore-0.jpg", "../img/rematore-1.jpg", "../img/pushdown-0.jpg", "../img/pushdown-1.jpg", "../img/affondi-0.jpg", "../img/affondi-1.jpg", "../img/st-petto-0.jpg", "../img/st-petto-1.jpg", "../img/st-tricipite-0.jpg", "../img/st-tricipite-1.jpg", "../img/st-quad-0.jpg", "../img/st-quad-1.jpg", "../img/st-femorali-0.jpg", "../img/st-femorali-1.jpg", "../img/st-glutei-0.jpg", "../img/st-glutei-1.jpg", "../img/st-flessori-0.jpg", "../img/st-flessori-1.jpg", "../img/st-dorsali-0.jpg", "../img/st-dorsali-1.jpg", "img/push-0.jpg", "img/push-1.jpg", "img/sit-0.jpg", "img/sit-1.jpg", "img/hip-0.jpg", "img/hip-1.jpg", "img/polpacci-0.jpg", "img/polpacci-1.jpg", "img/presa-0.jpg", "img/presa-1.jpg"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE).then(()=>Promise.allSettled(IMG.map(u=>c.add(u))))).then(()=>self.skipWaiting()))});
// Si cancellano solo le copie vecchie di questa app: l'altra app dello stesso sito ha le sue.
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('accademia-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// Pagina: prima la rete (gli aggiornamenti arrivano subito), dopo 4 secondi o senza rete la copia salvata. Immagini e caratteri: prima la copia.
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 const same=r.url.startsWith(self.location.origin),font=r.url.includes('fonts.g');if(!same&&!font)return;
 const save=res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res};
 if(font||/\.(jpg|png)(\?|$)/.test(r.url)){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(save)));return}
 const net=fetch(r,{cache:'no-cache'}).then(save);
 const old=()=>caches.match(r,{ignoreSearch:true}).then(h=>h||(r.mode==='navigate'?caches.match('index.html'):undefined));
 e.respondWith(Promise.race([net,new Promise(ok=>setTimeout(ok,4000))]).catch(()=>null).then(x=>x&&x.ok?x:old().then(h=>h||x||net)));   // anche se il sito risponde con un errore vale la copia salvata
});
