/* Service worker do Acervo (PWA), no mesmo molde do PDV Tri Lanches.
 * - Página (index.html): rede primeiro (pega a versão nova do Netlify); sem rede ou com rede lenta (mais de 4 s),
 *   usa a cópia salva, e a da rede continua baixando e atualiza a cópia para a próxima vez.
 * - Arquivos do próprio site (app.js, estilo.css, imagens, ícones, manifesto, SDK do Supabase):
 *   usa a cópia salva e atualiza em segundo plano.
 * - Fontes do Google, three.js (cdn.jsdelivr.net) e fotos publicadas (Supabase Storage): idem.
 * - Banco, login e demais APIs do Supabase: passam direto pela rede.
 * Ao mudar a lista de arquivos, ou ao trocar o ?v= de app.js/estilo.css, troque VERSAO.
 */
const VERSAO = 'acervo-v93';
const ARQUIVOS = [
  './',
  './estilo.css?v=93',
  './app.js?v=93',
  './estudos.js?v=93',
  './materiais.js?v=93',
  './cientistas.js?v=93',
  './img/cientistas/ada.png?v=93', './img/cientistas/arquimedes.png?v=93', './img/cientistas/avicena.png?v=93', './img/cientistas/chagas.png?v=93', './img/cientistas/curie.png?v=93', './img/cientistas/darwin.png?v=93', './img/cientistas/einstein.png?v=93', './img/cientistas/fleming.png?v=93', './img/cientistas/franklin.png?v=93', './img/cientistas/funk.png?v=93', './img/cientistas/galileu.png?v=93', './img/cientistas/hawking.png?v=93', './img/cientistas/hipocrates.png?v=93', './img/cientistas/johnson.png?v=93', './img/cientistas/josue.png?v=93', './img/cientistas/lavoisier.png?v=93', './img/cientistas/leonardo.png?v=93', './img/cientistas/mendel.png?v=93', './img/cientistas/mendeleev.png?v=93', './img/cientistas/newton.png?v=93', './img/cientistas/nightingale.png?v=93', './img/cientistas/oswaldo.png?v=93', './img/cientistas/pasteur.png?v=93', './img/cientistas/tesla.png?v=93', './img/cientistas/turing.png?v=93',
  './musica.js?v=93',
  './toca2d.js?v=93',
  './caixa2d.js?v=93',
  './img/toca/caixa-fundo.png?v=93', './img/toca/caixa-frente.png?v=93', './img/toca/vinil.png?v=93', './img/toca/tabua-1.png?v=93', './img/toca/tabua-2.png?v=93', './img/toca/montante.png?v=93', './img/toca/planta.png?v=93', './img/toca/sala.png?v=93',
  './img/toca/base.png?v=93', './img/toca/disco.png?v=93', './img/toca/marcas.png?v=93', './img/toca/braco.png?v=93', './img/toca/volume.png?v=93', './img/toca/frente.png?v=93', './img/toca/botoes.png?v=93', './img/toca/cartao.png?v=93',
  './estante3d.js?v=93',
  './efeitos3d.js?v=93',
  './sons.js?v=93',
  './casa2d.js?v=93',
  './mapa.js?v=93', './ovos.js?v=93',
  './img/mapa/chao_d.png?v=93', './img/mapa/chao_n.png?v=93', './img/mapa/predios_d.png?v=93', './img/mapa/predios_n.png?v=93', './img/ovos/bichinhos.png?v=93', './img/ovos/raros.png?v=93', './img/ovos/ovos.png?v=93',
  './casa3d.js?v=93',
  './rua2d.js?v=93', './img/rua/frente-d.png?v=93', './img/rua/frente-n.png?v=93', './img/rua/ceu-d.png?v=93', './img/rua/ceu-n.png?v=93', './img/rua/nuvem-d.png?v=93', './img/rua/nuvem-n.png?v=93', './img/rua/banco-d.png?v=93', './img/rua/banco-n.png?v=93', './img/rua/mar-d.png?v=93', './img/rua/mar-n.png?v=93', './img/rua/gato.png?v=93', './img/rua/loja-d.webp?v=93', './img/rua/loja-n.webp?v=93', './img/rua/v-fusca.png?v=93', './img/rua/v-kombi.png?v=93', './img/rua/v-picape.png?v=93', './img/rua/v-seda.png?v=93', './img/rua/v-moto1.png?v=93', './img/rua/v-moto2.png?v=93', './img/rua/v-moto3.png?v=93', './img/rua/v-moto4.png?v=93', './img/rua/rodas.png?v=93', './img/rua/rodinhas.png?v=93',
  './oficina2d.js?v=93',
  './nave2d.js?v=93',
  './leitor2d.js?v=93',
  './img/leitor.png?v=93',
  './criaturas3d.js?v=93',
  './criaturas2d.js?v=93',
  './img/criaturas/gnomo.png?v=93',
  './img/criaturas/tomate.png?v=93',
  './img/criaturas/goblin.png?v=93',
  './img/criaturas/raposa.png?v=93',
  './img/criaturas/sapo.png?v=93',
  './img/criaturas/garfo.png?v=93',
  './conversas.js?v=93',
  './historias.js?v=93',
  './aventureiros.js?v=93',
  './missoes.js?v=93',
  './vila.js?v=93',
  './vila3d.js?v=93',
  './arredores3d.js?v=93',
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
  './img/cachalote.png?v=93', './img/sol.webp', './img/lua.webp', './img/oficina/fundo.png?v=93', './img/oficina/frente.png?v=93', './img/oficina/luz.png?v=93', './img/oficina/volante.png?v=93', './img/oficina/carga.png?v=93', './img/oficina/eng-a.png?v=93', './img/oficina/eng-b.png?v=93', './img/oficina/eng-c.png?v=93', './img/oficina/eng-d.png?v=93', './img/oficina/eng-e.png?v=93', './img/oficina/eng-f.png?v=93', './img/oficina/velho.png?v=93', './img/oficina/rapaz.png?v=93', './img/oficina/barbudo.png?v=93', './img/oficina/robo.png?v=93', './img/nave-px.png?v=93', './img/nave-px-longe.png?v=93',
  './img/casa/astro_d.png?v=93', './img/casa/astro_n.png?v=93', './img/casa/casa_d.png?v=93', './img/casa/casa_n.png?v=93', './img/casa/dados.json?v=93', './img/casa/dentro_d.png?v=93', './img/casa/dentro_n.png?v=93', './img/casa/fogao.png?v=93', './img/casa/fogo.png?v=93', './img/casa/forja.png?v=93', './img/casa/frente_d.png?v=93', './img/casa/frente_n.png?v=93', './img/casa/fundo_d.png?v=93', './img/casa/fundo_n.png?v=93', './img/casa/galinha_d.png?v=93', './img/casa/galinha_n.png?v=93', './img/casa/gato_d.png?v=93', './img/casa/gato_n.png?v=93', './img/casa/gente_d.png?v=93', './img/casa/gente_n.png?v=93', './img/casa/ilha_d.png?v=93', './img/casa/ilha_n.png?v=93', './img/casa/mago_d.png?v=93', './img/casa/mago_n.png?v=93', './img/casa/mata_d.png?v=93', './img/casa/mata_n.png?v=93', './img/casa/monte0_d.png?v=93', './img/casa/monte0_n.png?v=93', './img/casa/monte1_d.png?v=93', './img/casa/monte1_n.png?v=93', './img/casa/nuvem0_d.png?v=93', './img/casa/nuvem0_n.png?v=93', './img/casa/nuvem1_d.png?v=93', './img/casa/nuvem1_n.png?v=93', './img/casa/nuvem2_d.png?v=93', './img/casa/nuvem2_n.png?v=93', './img/casa/ovelha_d.png?v=93', './img/casa/ovelha_n.png?v=93', './img/casa/pas_d.png?v=93', './img/casa/pas_n.png?v=93', './img/casa/pato_d.png?v=93', './img/casa/pato_n.png?v=93', './img/casa/vaca_d.png?v=93', './img/casa/vaca_n.png?v=93'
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
