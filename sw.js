// MA Estoque: rede obrigatória, sem cache de estoque ou autenticação.
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.mode!=='navigate'||new URL(req.url).origin!==self.location.origin)return;
 event.respondWith(fetch(req,{cache:'no-store'}).catch(()=>new Response('<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>MA Estoque</title><body style="font:16px system-ui;padding:30px"><h1>MA | Estoque</h1><p>Sem conexão com o servidor. Nenhuma movimentação pode ser realizada offline.</p><button onclick="location.reload()">Tentar novamente</button></body></html>',{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})));
});
