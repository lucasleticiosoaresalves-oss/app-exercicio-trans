/* =====================================================================
   NORTE — service worker

   Existe por dois motivos, nesta ordem:

   1. O app funcionar sem internet. Ele é um arquivo só e todo o seu dado
      já mora no aparelho — não fazia sentido precisar de rede para abrir.
      Quem usa ônibus, metrô, dado contado ou simplesmente está num lugar
      sem sinal passa a conseguir marcar o treino e anotar a comida.

   2. Diminuir o que sai daqui. A tela de privacidade declara, honesta,
      que ao abrir o navegador busca a tipografia no Google e que as
      miniaturas vêm do YouTube. Declarar é melhor que esconder, mas não
      acontecer é melhor que declarar: com o cache, a fonte é buscada uma
      vez e cada miniatura uma vez, em vez de a cada abertura.

   ESTRATÉGIA, e por quê:

   - A PÁGINA vai na rede primeiro, com o cache como rede de segurança.
     É um app que muda toda semana; cache primeiro prenderia a pessoa
     numa versão velha sem ela saber por quê. Sem rede, abre do cache.
   - FONTE, ÍCONE e MINIATURA vêm do cache primeiro. São arquivos que
     nunca mudam de conteúdo para a mesma URL.
   - O RESTO não é tocado. Open Food Facts, PubMed e YouTube de verdade
     passam direto para a rede: são coisas que a pessoa escolheu abrir
     naquele instante, e guardar isso seria guardar o que ela leu.
   ===================================================================== */
/* Subiu para v3 porque o ícone do Norte mudou de novo: o sol perdeu o
   fundo branco. Sem subir, quem já abriu o app uma vez continuaria
   vendo o antigo para sempre — arquivo do app é servido do cache
   primeiro, e cache velho só sai quando o nome muda. */
/* v4: a v3 pode ter um erro do servidor gravado como a cópia offline do
   app (o ramo da página guardava sem conferir se a resposta deu certo).
   Cache velho só sai quando o nome muda, então quem já abriu o app
   continuaria com a página de erro lá dentro para sempre. */
/* v5: paleta nova — o manifesto mudou de cor. */
/* v6: ícones opacos para a tela inicial do iPhone. */
/* v7: abrir outro arquivo do app (um ícone, o manifesto) gravava esse
   arquivo por cima da cópia offline da página. */
const VERSAO = 'norte-v7';
const CASCA = VERSAO + '-casca';
/* As miniaturas NÃO levam a versão no nome, de propósito. Elas não têm
   nada a ver com a versão do app, e amarrar as duas jogaria fora até 220
   imagens já baixadas toda vez que eu trocasse um ícone. */
const MIDIA = 'norte-midia';

/* O mínimo para o app abrir sozinho. */
const ESSENCIAIS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icone-192.png',
  './icone-512.png',
  /* Os ícones dos disfarces entram aqui porque o disfarce é a PRIMEIRA
     tela que aparece para quem o ligou: se o ícone faltar num primeiro
     acesso sem rede, a aba abre com o ícone quebrado — e ícone quebrado
     é exatamente o tipo de detalhe que chama atenção. */
  './icone-notas-192.png',
  './icone-calc-192.png',
  './icone-lista-192.png',
  './apple-norte.png',
  './apple-notas.png',
  './apple-calc.png',
  './apple-lista.png'
];

/* Domínios cujas respostas valem guardar: a tipografia e as miniaturas. */
const GUARDAR = [
  'https://fonts.googleapis.com/',
  'https://fonts.gstatic.com/',
  'https://i.ytimg.com/'
];

/* Teto de miniaturas guardadas. Sem teto, quem rolar todas as telas de
   vídeo acumula centenas de imagens no aparelho sem nunca ter pedido. */
const TETO_MIDIA = 220;

self.addEventListener('install', function (ev) {
  ev.waitUntil(
    caches.open(CASCA)
      .then(function (c) { return c.addAll(ESSENCIAIS); })
      /* Se um dos arquivos faltar, o app ainda instala: melhor um service
         worker parcial do que nenhum. */
      .catch(function () { })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (ev) {
  ev.waitUntil(
    caches.keys().then(function (nomes) {
      return Promise.all(nomes.map(function (n) {
        if (n !== CASCA && n !== MIDIA) return caches.delete(n);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

/* Mantém o cache de mídia dentro do teto, jogando fora o mais antigo. */
function podarMidia() {
  return caches.open(MIDIA).then(function (c) {
    return c.keys().then(function (ks) {
      if (ks.length <= TETO_MIDIA) return;
      return Promise.all(ks.slice(0, ks.length - TETO_MIDIA).map(function (k) {
        return c.delete(k);
      }));
    });
  });
}

function guardavel(url) {
  return GUARDAR.some(function (p) { return url.indexOf(p) === 0; });
}

self.addEventListener('fetch', function (ev) {
  const req = ev.request;
  if (req.method !== 'GET') return;
  const url = req.url;

  /* A página: rede primeiro, cache como rede de segurança. */
  if (req.mode === 'navigate') {
    ev.respondWith(
      fetch(req).then(function (r) {
        /* Só guarda resposta que deu certo. Sem esta conferência, um 404
           ou um 502 da hospedagem — e hospedagem compartilhada soluça —
           era gravado como './index.html', e dali em diante abrir sem
           rede mostrava a página de erro em vez do app, sem sair de lá
           sozinho: é esta entrada que o ramo offline logo abaixo lê.
           O ramo dos outros arquivos já conferia; era só a página que
           não. */
        /* E só se for mesmo a página: a raiz ou o index.html, em HTML. */
        const caminho = url.split(/[?#]/)[0];
        const ehPagina = (caminho === self.registration.scope ||
          caminho === self.registration.scope + 'index.html') &&
          /text\/html/i.test((r && r.headers.get('content-type')) || '');
        if (r && r.ok && ehPagina) {
          const copia = r.clone();
          caches.open(CASCA).then(function (c) { c.put('./index.html', copia); });
        }
        /* Servidor com erro: se há cópia guardada, ela vale mais que a
           página de erro. Só de 400 para cima — redirecionamento chega
           aqui sem 'ok' e tem de passar. */
        if (r && r.status >= 400) {
          return caches.match('./index.html').then(function (c) { return c || r; });
        }
        return r;
      }).catch(function () {
        return caches.match('./index.html').then(function (r) {
          return r || caches.match('./');
        });
      })
    );
    return;
  }

  /* Os próprios arquivos do app: cache primeiro, e atualiza por trás. */
  if (url.indexOf(self.registration.scope) === 0) {
    ev.respondWith(
      caches.match(req).then(function (emCache) {
        const daRede = fetch(req).then(function (r) {
          if (r && r.ok) {
            const copia = r.clone();
            caches.open(CASCA).then(function (c) { c.put(req, copia); });
          }
          return r;
        }).catch(function () { return emCache; });
        return emCache || daRede;
      })
    );
    return;
  }

  /* Tipografia e miniatura: cache primeiro, buscadas uma vez só. */
  if (guardavel(url)) {
    ev.respondWith(
      caches.match(req).then(function (emCache) {
        if (emCache) return emCache;
        return fetch(req).then(function (r) {
          /* 'opaque' é o que volta de outro domínio sem CORS: dá para
             guardar e devolver, só não dá para ler o conteúdo aqui. */
          if (r && (r.ok || r.type === 'opaque')) {
            const copia = r.clone();
            caches.open(MIDIA).then(function (c) {
              c.put(req, copia).then(podarMidia);
            });
          }
          return r;
        }).catch(function () { return emCache; });
      })
    );
    return;
  }

  /* Todo o resto passa direto. Nada do que a pessoa abre fica guardado. */
});

/* A página pede para trocar de versão na hora quando a pessoa aceita. */
self.addEventListener('message', function (ev) {
  if (ev.data === 'assumir') self.skipWaiting();
});

/* Tocar no aviso abre o app, e abre a aba que já estava aberta em vez de
   uma nova — duas abas do mesmo app brigam pelo mesmo armazenamento, e
   a segunda abriria na tela de trava por cima do que a pessoa estava
   fazendo. */
self.addEventListener('notificationclick', function (ev) {
  ev.notification.close();
  ev.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (lista) {
      for (var i = 0; i < lista.length; i++) {
        if (lista[i].url.indexOf(self.registration.scope) === 0 && 'focus' in lista[i]) {
          return lista[i].focus();
        }
      }
      if (self.clients.openWindow) return self.clients.openWindow('./index.html');
    })
  );
});
