/* Service worker do Acervo (PWA), no mesmo molde do PDV Tri Lanches.
 * - Página (index.html): rede primeiro (pega a versão nova do Netlify); sem rede ou com rede lenta (mais de 4 s),
 *   usa a cópia salva, e a da rede continua baixando e atualiza a cópia para a próxima vez.
 * - Arquivos do próprio site (app.js, estilo.css, imagens, ícones, manifesto, SDK do Supabase):
 *   usa a cópia salva e atualiza em segundo plano.
 * - Fontes do Google, three.js (cdn.jsdelivr.net) e fotos publicadas (Supabase Storage): idem.
 * - Banco, login e demais APIs do Supabase: passam direto pela rede.
 * Ao mudar a lista de arquivos, ou ao trocar o ?v= de app.js/estilo.css, troque VERSAO.
 */
const VERSAO = 'acervo-v78';
const ARQUIVOS = [
  './',
  './estilo.css?v=78',
  './app.js?v=78',
  './estudos.js?v=78',
  './materiais.js?v=78',
  './musica.js?v=78',
  './estante3d.js?v=78',
  './efeitos3d.js?v=78',
  './sons.js?v=78',
  './casa3d.js?v=78',
  './barco3d.js?v=78',
  './oficina2d.js?v=78',
  './nave2d.js?v=78',
  './leitor2d.js?v=78',
  './img/leitor.png?v=78',
  './criaturas3d.js?v=78',
  './conversas.js?v=78',
  './historias.js?v=78',
  './aventureiros.js?v=78',
  './missoes.js?v=78',
  './vila.js?v=78',
  './vila3d.js?v=78',
  './arredores3d.js?v=78',
  './vendor/supabase.js',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-192.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon.png',
  './img/navio.webp', './img/gaivota.webp', './img/baleia.webp', './img/farol.webp',
  './img/foto-ipe.webp', './img/livro-tolkien.webp', './img/filme-seven.webp',
  './img/cachalote.png?v=78', './img/sol.webp', './img/lua.webp', './img/oficina/fundo.png?v=78', './img/oficina/frente.png?v=78', './img/oficina/luz.png?v=78', './img/oficina/volante.png?v=78', './img/oficina/carga.png?v=78', './img/oficina/eng-a.png?v=78', './img/oficina/eng-b.png?v=78', './img/oficina/eng-c.png?v=78', './img/oficina/eng-d.png?v=78', './img/oficina/eng-e.png?v=78', './img/oficina/eng-f.png?v=78', './img/oficina/velho.png?v=78', './img/oficina/rapaz.png?v=78', './img/oficina/barbudo.png?v=78', './img/oficina/robo.png?v=78', './img/nave-px.png?v=78', './img/nave-px-longe.png?v=78'
];
const CDN = ['fonts.googleapis.com', 'fonts.gstatic.com', 'cdn.jsdelivr.net'];
const ESPERA_REDE_MS = 4000;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSAO).then((c) => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k.startsWith('acervo-') && k !== VERSAO).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function paginaRedePrimeiro(req) {
  return caches.open(VERSAO).then((cache) => {
    const daRede = fetch(req).then((res) => {
      if (res && res.ok) cache.put('./', res.clone());
      return res;
    });
    const salvo = cache.match('./');
    // Se a rede demorar, mostra a cópia salva (a da rede continua baixando e atualiza a cópia).
    return new Promise((resolve) => {
      let pronto = false;
      const usa = (r) => { if (!pronto && r) { pronto = true; resolve(r); } };
      daRede.then(
        (r) => (r.ok ? usa(r) : salvo.then((s) => usa(s || r))),
        () => salvo.then((s) => { if (s) usa(s); else if (!pronto) { pronto = true; resolve(Response.error()); } })
      );
      setTimeout(() => salvo.then(usa), ESPERA_REDE_MS);
    });
  });
}

function salvaEAtualiza(req) {
  return caches.open(VERSAO).then((cache) => cache.match(req).then((salvo) => {
    const daRede = fetch(req).then((r) => {
      if (r && (r.ok || r.type === 'opaque')) cache.put(req, r.clone());
      return r;
    }).catch(() => salvo);
    return salvo || daRede;
  }));
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (req.mode === 'navigate' && url.origin === self.location.origin) {
    e.respondWith(paginaRedePrimeiro(req));
    return;
  }
  if (url.origin === self.location.origin || CDN.includes(url.hostname) || url.pathname.includes('/storage/v1/object/public/')) {
    e.respondWith(salvaEAtualiza(req));
  }
  // Todo o resto (banco e login do Supabase) segue direto pela rede.
});

// Toque num aviso: abre (ou traz para a frente) o Acervo na página do aviso.
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || './', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((cs) => {
    for (const c of cs) { if ('focus' in c) { c.navigate(url).catch(() => {}); return c.focus(); } }
    return self.clients.openWindow(url);
  }));
});

// Aviso vindo do servidor (Web Push): chega mesmo com o app fechado.
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Acervo', {
    body: d.body || '', tag: d.tag, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', data: { url: d.url || './' }
  }));
});
