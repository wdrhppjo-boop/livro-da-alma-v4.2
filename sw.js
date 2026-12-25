/* ============================================================================
   LIVRO DA ALMA v6.0.0 — SERVICE WORKER PWA (RELEASE FINAL OFFLINE)
   Arquivo: sw.js
   ============================================================================ */

const SW_VERSION = "6.0.0";
const CACHE_NAME = "livro-da-alma-v6.0.0";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./css/mobile-mode.css",
  "./manifest.json",

  /* ==================== NÚCLEO (js/core/) ==================== */
  "./js/core/store.js",
  "./js/core/economy-engine.js",
  "./js/core/encumbrance-engine.js",
  "./js/core/prereq-engine.js",
  "./js/core/time-engine.js",
  "./js/core/glossary-inline.js",
  "./js/core/search-engine.js",
  "./js/core/dice-engine.js",
  "./js/core/damage-engine.js",
  "./js/core/audio-ambiente.js",
  "./js/core/qr-engine.js",
  "./js/core/svg-tree-engine.js",

  /* ==================== CÓDEX BASE & REGRAS ADICIONAIS ==================== */
  "./data/codex/regras-maestrias.js",
  "./data/codex/dmg-regras-tesouros.js",
  "./data/codex/dmg-itens-magicos.js",
  "./data/codex/itens-mundanos-tesouros.js",
  "./data/codex/phb-regras-economia.js",
  "./data/codex/regras-adicionais.js",
  "./data/codex/glossario-iniciante.js",

  /* ==================== ARMAS, DEFESAS & FOCOS ==================== */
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

  /* ==================== 40 ESPÉCIES ==================== */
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
  "./data/especies/aarakocra.js",
  "./data/especies/bugurso.js",
  "./data/especies/centauro.js",
  "./data/especies/duergar.js",
  "./data/especies/duplicantes.js",
  "./data/especies/eladrin.js",
  "./data/especies/elfo-marinho.js",
  "./data/especies/fada.js",
  "./data/especies/firbolg.js",
  "./data/especies/genasi-agua.js",
  "./data/especies/genasi-ar.js",
  "./data/especies/genasi-fogo.js",
  "./data/especies/genasi-terra.js",
  "./data/especies/githyanki.js",
  "./data/especies/githzerai.js",
  "./data/especies/gnomo-das-profundezas.js",
  "./data/especies/goblin.js",
  "./data/especies/hobgoblin.js",
  "./data/especies/kenku.js",
  "./data/especies/kobold.js",
  "./data/especies/laparlonj.js",
  "./data/especies/minotauro.js",
  "./data/especies/morfos.js",
  "./data/especies/reptante.js",
  "./data/especies/satiro.js",
  "./data/especies/shadar-kai.js",
  "./data/especies/tabaxi.js",
  "./data/especies/tortuga.js",
  "./data/especies/tritao.js",
  "./data/especies/yuan-ti.js",

  /* ==================== 40 ORIGENS & TALENTOS ==================== */
  "./data/origens/registro-origens.js",
  "./data/origens/antecedentes.js",
  "./data/origens/ferramentas-instrumentos.js",

  "./data/talentos/registro-talentos.js",
  "./data/talentos/origem.js",
  "./data/talentos/estilos.js",
  "./data/talentos/gerais.js",
  "./data/talentos/guia.js",
  "./data/talentos/epicas.js",

  /* ==================== 19 CLASSES ==================== */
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

  /* ==================== MAGIAS & BESTIÁRIO (34 NDs + CAMPANHA) ==================== */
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
  "./data/monstros/nd-0.js",
  "./data/monstros/nd-1-8.js",
  "./data/monstros/nd-1-4.js",
  "./data/monstros/nd-1-2.js",
  "./data/monstros/nd-1.js",
  "./data/monstros/nd-2.js",
  "./data/monstros/nd-3.js",
  "./data/monstros/nd-4.js",
  "./data/monstros/nd-5.js",
  "./data/monstros/nd-6.js",
  "./data/monstros/nd-7.js",
  "./data/monstros/nd-8.js",
  "./data/monstros/nd-9.js",
  "./data/monstros/nd-10.js",
  "./data/monstros/nd-11.js",
  "./data/monstros/nd-12.js",
  "./data/monstros/nd-13.js",
  "./data/monstros/nd-14.js",
  "./data/monstros/nd-15.js",
  "./data/monstros/nd-16.js",
  "./data/monstros/nd-17.js",
  "./data/monstros/nd-18.js",
  "./data/monstros/nd-19.js",
  "./data/monstros/nd-20.js",
  "./data/monstros/nd-21.js",
  "./data/monstros/nd-22.js",
  "./data/monstros/nd-23.js",
  "./data/monstros/nd-24.js",
  "./data/monstros/nd-25.js",
  "./data/monstros/nd-26.js",
  "./data/monstros/nd-27.js",
  "./data/monstros/nd-28.js",
  "./data/monstros/nd-29.js",
  "./data/monstros/nd-30.js",
  "./data/monstros/nd-campanha.js",

  /* ==================== 6 BANCADAS, OFICINA NPC & 150 TÍTULOS ==================== */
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

  /* ==================== UI ==================== */
  "./js/ui/shell.js",
  "./js/ui/wizard.js",
  "./js/ui/personagem-status.js",
  "./js/ui/personagem-grimorio.js",
  "./js/ui/personagem-companheiros.js",
  "./js/ui/jornada.js",
  "./js/ui/cronica-diario.js",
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
  "./js/ui/arena-meditacao.js",
  "./js/ui/codex-ui.js",
  "./js/ui/mestre-hub.js",
  "./data/mestre/phb-referencia-mestre.js",
  "./js/ui/mestre/mestre-regras.js",
  "./js/ui/mestre/mestre-geradores.js",
  "./js/ui/mestre/geradores/gen-encontros.js",
  "./js/ui/mestre/geradores/gen-loot.js",
  "./js/ui/mestre/geradores/gen-lojas.js",
  "./data/mestre/armadilhas-100.js",
  "./js/ui/mestre/geradores/gen-armadilhas.js",
  "./js/ui/mestre/geradores/gen-dungeon-svg.js",
  "./js/ui/mestre/mestre-bestiario.js",
  "./js/ui/mestre/mestre-itens.js"
];

const OPTIONAL_ASSETS = [
  "./icon.svg",
  "./icon-192.png",
  "./icon-512.png"
];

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
        } catch (_) {}
      })
    );

    if (missing.length) {
      console.warn(`[SW Livro da Alma ${SW_VERSION}] Arquivos não encontrados no pré-cache:`, missing);
    }

    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)));
    await self.clients.claim();

    const clients = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    clients.forEach((client) => {
      try {
        client.postMessage({
          type: "SW_ACTIVATED",
          cacheName: CACHE_NAME,
          version: SW_VERSION,
          coreAssetCount: CORE_ASSETS.length
        });
      } catch (_) {}
    });
  })());
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isLocalDev = url.hostname === "127.0.0.1" || url.hostname === "localhost";

  if (req.mode === "navigate" || isLocalDev) {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(new Request(req, { cache: "no-store" }));
        if (fresh && fresh.ok) {
          const cache = await caches.open(CACHE_NAME);
          cache.put(req.mode === "navigate" ? "./index.html" : req, fresh.clone());
        }
        return fresh;
      } catch (_) {
        const cached = await caches.match(req.mode === "navigate" ? "./index.html" : req);
        return cached || new Response(`Livro da Alma v${SW_VERSION} offline.`, {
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

self.addEventListener("message", (event) => {
  const data = event.data || {};
  const reply = (payload) => {
    try {
      if (event.ports && event.ports[0]) {
        event.ports[0].postMessage(payload);
      } else if (event.source && typeof event.source.postMessage === "function") {
        event.source.postMessage(payload);
      }
    } catch (_) {}
  };

  if (data.type === "SKIP_WAITING") {
    self.skipWaiting();
  } else if (data.type === "GET_VERSION") {
    reply({
      type: "SW_VERSION_INFO",
      cacheName: CACHE_NAME,
      version: SW_VERSION,
      coreAssetCount: CORE_ASSETS.length
    });
  } else if (data.type === "CLEAR_CACHES") {
    event.waitUntil((async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
      reply({ type: "SW_CACHES_CLEARED", removedCount: keys.length });
    })());
  }
});
