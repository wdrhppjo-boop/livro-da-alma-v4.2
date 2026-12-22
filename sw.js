/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 9, ENTREGA 112: SERVICE WORKER PWA (OFFLINE)
   Arquivo: sw.js
   Responsabilidades (Fix B11):
     - Pré-cache completo de todos os módulos da arquitetura v4.2 (137 arquivos)
     - Limpeza automática de caches antigos (v3.0 / v4.0 / v4.1) na ativação
     - Estratégia Network-First para navegação (HTML) e Stale-While-Revalidate
       para scripts, estilos e dados (carregamento instantâneo em mesa offline)
     - Pré-cache resiliente para ícones opcionais sem abortar a instalação
   ============================================================================ */

const CACHE_NAME = "livro-da-alma-v4.2.0";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./manifest.json",

  /* ==================== ONDA 1: NÚCLEO (js/core/) ==================== */
  "./js/core/store.js",
  "./js/core/economy-engine.js",
  "./js/core/encumbrance-engine.js",
  "./js/core/prereq-engine.js",
  "./js/core/time-engine.js",
  "./js/core/glossary-inline.js",
  "./js/core/audio-ambiente.js",
  "./js/core/qr-engine.js",

  /* ==================== CÓDEX BASE (data/codex/) ==================== */
  "./data/codex/regras-maestrias.js",
  "./data/codex/dmg-regras-tesouros.js",
  "./data/codex/dmg-itens-magicos.js",
  "./data/codex/phb-regras-economia.js",
  "./data/codex/regras-adicionais.js",
  "./data/codex/glossario-iniciante.js",

  /* ==================== ONDA 2: ARMAS, DEFESAS & FOCOS ==================== */
  "./data/armas/registro.js",
  "./data/armas/titulos-escudos.js",
  "./data/armas/lote-01.js",
  "./data/armas/lote-02.js",
  "./data/armas/lote-03.js",
  "./data/armas/lote-04.js",
  "./data/armas/lote-05.js",
  "./data/armas/lote-06.js",
  "./data/armas/lote-07.js",
  "./data/armas/lote-08.js",
  "./data/armas/lote-09.js",
  "./data/armas/lote-10.js",
  "./data/armas/lote-11.js",
  "./data/armas/lote-12.js",
  "./data/armas/lote-13.js",
  "./data/armas/lote-14.js",
  "./data/armas/lote-15.js",
  "./data/armas/lote-16.js",
  "./data/armas/lote-17.js",
  "./data/armas/armaduras-leves-medias.js",
  "./data/armas/armaduras-pesadas.js",
  "./data/armas/focos-conjuracao.js",

  /* ==================== ONDA 2: ESPÉCIES (10 + REG) ==================== */
  "./data/especies/registro-especies.js",
  "./data/especies/humano.js",
  "./data/especies/elfo.js",
  "./data/especies/anao.js",
  "./data/especies/halfling.js",
  "./data/especies/draconato.js",
  "./data/especies/gnomo.js",
  "./data/especies/golias.js",
  "./data/especies/orc.js",
  "./data/especies/tiefling.js",
  "./data/especies/aasimar.js",

  /* ==================== ONDA 2: ORIGENS & TALENTOS ==================== */
  "./data/origens/registro-origens.js",
  "./data/origens/antecedentes.js",
  "./data/origens/ferramentas-instrumentos.js",

  "./data/talentos/registro-talentos.js",
  "./data/talentos/origem.js",
  "./data/talentos/estilos.js",
  "./data/talentos/gerais.js",
  "./data/talentos/guia.js",
  "./data/talentos/epicas.js",

  /* ==================== ONDAS 3 & 4: 19 CLASSES ==================== */
  "./data/classes/registro-classes.js",
  "./data/classes/barbaro.js",
  "./data/classes/bardo.js",
  "./data/classes/bruxo.js",
  "./data/classes/clerigo.js",
  "./data/classes/druida.js",
  "./data/classes/feiticeiro.js",
  "./data/classes/guerreiro.js",
  "./data/classes/ladino.js",
  "./data/classes/mago.js",
  "./data/classes/monge.js",
  "./data/classes/paladino.js",
  "./data/classes/patrulheiro.js",
  "./data/classes/artifice.js",
  "./data/classes/martir.js",
  "./data/classes/xama.js",
  "./data/classes/shinobi.js",
  "./data/classes/curandeiro.js",
  "./data/classes/cozinheiro.js",
  "./data/classes/lutador.js",

  /* ==================== ONDA 5: MAGIAS & BESTIÁRIO ==================== */
  "./data/magias/motor-magias.js",
  "./data/magias/metamagia-invocacoes.js",
  "./data/magias/circulo-0.js",
  "./data/magias/circulo-1.js",
  "./data/magias/circulo-2.js",
  "./data/magias/circulo-3.js",
  "./data/magias/circulo-4.js",
  "./data/magias/circulo-5.js",
  "./data/magias/circulo-6.js",
  "./data/magias/circulo-7.js",
  "./data/magias/circulo-8.js",
  "./data/magias/circulo-9.js",

  "./data/monstros/registro-monstros.js",
  "./data/monstros/companheiros.js",
  "./data/monstros/nd-0-a-4.js",
  "./data/monstros/nd-5-a-10.js",
  "./data/monstros/nd-11-a-16.js",
  "./data/monstros/nd-17-a-30.js",

  /* ==================== ONDA 6: BANCADAS, OFICINA & TÍTULOS ==================== */
  "./data/bancadas/registro-bancadas.js",
  "./data/bancadas/forja-jogador.js",
  "./data/bancadas/herbalismo.js",
  "./data/bancadas/bombas.js",
  "./data/bancadas/venenos.js",
  "./data/bancadas/cozinha.js",
  "./data/bancadas/artifice-xama.js",

  "./data/oficina/registro-oficina.js",
  "./data/oficina/materiais.js",
  "./data/oficina/modificacoes.js",
  "./data/oficina/artesaos-npc.js",
  "./data/oficina/focos-municoes.js",

  "./data/titulos/registro-titulos.js",
  "./data/titulos/harpia.js",
  "./data/titulos/balgura.js",
  "./data/titulos/abolete.js",
  "./data/titulos/verme-purpura.js",
  "./data/titulos/leviata.js",
  "./data/titulos/marut.js",

  /* ==================== ONDA 7: CASCA, CRIAÇÃO & FICHA ==================== */
  "./js/ui/shell.js",
  "./js/ui/wizard.js",
  "./js/ui/personagem-status.js",
  "./js/ui/personagem-grimorio.js",
  "./js/ui/personagem-companheiros.js",
  "./js/ui/jornada.js",
  "./js/ui/cronica-diario.js",

  /* ==================== ONDA 8: INVENTÁRIO, RELÍQUIAS, BANCADAS & OFICINA ==================== */
  "./js/ui/inventario.js",
  "./js/ui/reliquias-ui.js",
  "./js/ui/bancadas/hub-bancadas.js",
  "./js/ui/bancadas/forja-ui.js",
  "./js/ui/bancadas/herbalismo-ui.js",
  "./js/ui/bancadas/venenos-ui.js",
  "./js/ui/bancadas/bombas-ui.js",
  "./js/ui/bancadas/cozinha-ui.js",
  "./js/ui/bancadas/artifice-xama-ui.js",
  "./js/ui/oficina-npc-ui.js",

  /* ==================== ONDA 9: ARENA 2D, CÓDEX & HUB DO MESTRE ==================== */
  "./js/ui/arena-meditacao.js",
  "./js/ui/codex-ui.js",
  "./js/ui/mestre-hub.js"
];

const OPTIONAL_ASSETS = [
  "./icon.svg",
  "./icon-192.png",
  "./icon-512.png"
];

/* ----------------------------------------------------------------------------
   INSTALL — Pré-cache resiliente (loga eventuais faltantes sem travar PWA)
   ---------------------------------------------------------------------------- */
self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const missing = [];

    await Promise.allSettled(
      CORE_ASSETS.map(async (url) => {
        try {
          const res = await fetch(new Request(url, { cache: "reload" }));
          if (res && res.ok) await cache.put(url, res);
          else missing.push(url);
        } catch (_) {
          missing.push(url);
        }
      })
    );

    await Promise.allSettled(
      OPTIONAL_ASSETS.map(async (url) => {
        try {
          const res = await fetch(new Request(url, { cache: "reload" }));
          if (res && res.ok) await cache.put(url, res);
        } catch (_) { /* ícones opcionais não bloqueiam o SW */ }
      })
    );

    if (missing.length) {
      console.warn("[SW Livro da Alma v4.2] Arquivos não encontrados no pré-cache:", missing);
    }

    await self.skipWaiting();
  })());
});

/* ----------------------------------------------------------------------------
   ACTIVATE — Remove caches antigos e assume controle imediato das abas
   ---------------------------------------------------------------------------- */
self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((k) => k !== CACHE_NAME)
        .map((k) => caches.delete(k))
    );
    await self.clients.claim();
  })());
});

/* ----------------------------------------------------------------------------
   FETCH — Network-First para HTML | Stale-While-Revalidate para demais assets
   ---------------------------------------------------------------------------- */
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(req);
        if (fresh && fresh.ok) {
          const cache = await caches.open(CACHE_NAME);
          cache.put("./index.html", fresh.clone());
        }
        return fresh;
      } catch (_) {
        const cached = await caches.match("./index.html");
        return cached || new Response("Livro da Alma v4.2 está offline e index.html não foi encontrado no cache.", {
          status: 503,
          headers: { "Content-Type": "text/plain; charset=utf-8" }
        });
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(req);

    const networkPromise = fetch(req)
      .then((res) => {
        if (res && res.ok) cache.put(req, res.clone());
        return res;
      })
      .catch(() => null);

    if (cached) {
      event.waitUntil(networkPromise);
      return cached;
    }

    const fresh = await networkPromise;
    return fresh || new Response("", { status: 404 });
  })());
});

/* ----------------------------------------------------------------------------
   MESSAGE — Suporte a atualização forçada ou limpeza de cache pelo app
   ---------------------------------------------------------------------------- */
self.addEventListener("message", (event) => {
  const data = event.data || {};
  if (data.type === "SKIP_WAITING") {
    self.skipWaiting();
  } else if (data.type === "CLEAR_CACHES") {
    event.waitUntil(
      caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
    );
  }
});
