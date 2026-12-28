/* ============================================================================
   LIVRO DA ALMA v7.4.0 — LOTE 4, ENTREGA 4.1: PONTE UNIFICADA DE INTEGRAÇÃO
   & DIAGNÓSTICO DOS 3 MOTORES PROCEDURAIS (ITENS, CRIATURAS & EMBLEMAS)
   Arquivo: js/core/art-integration-v74.js
   Exportação Global: window.LIVRO_ALMA_ART_SUITE
   ============================================================================ */

(function (global) {
  "use strict";

  const VERSION = "7.4.0";

  const EXPECTED_CREATURE_PACKS = [
    "creatures_pack_1_mamiferos",
    "creatures_pack_2_repteis_aves_dinos",
    "creatures_pack_3_marinhos_insetos",
    "creatures_pack_4_humanoides_povos",
    "creatures_pack_5_npcs_papeis",
    "creatures_pack_6_dragoes_gigantes_monstros",
    "creatures_pack_7_mortos_vivos_corruptores",
    "creatures_pack_8_extraplanares_constructos"
  ];

  const EXPECTED_CREATURE_TOTAL = 180; // 20 base + 8 packs × 20

  function getItemEngine() {
    return global.LIVRO_ALMA_ART || null;
  }

  function getCreatureEngine() {
    return global.LIVRO_ALMA_CREATURE_ART || null;
  }

  function getEmblemEngine() {
    return global.LIVRO_ALMA_EMBLEM_ART || null;
  }

  /* --------------------------------------------------------------------------
     1. ATALHOS SEGUROS DE RENDERIZAÇÃO (HTML <img> HiDPI)
     -------------------------------------------------------------------------- */
  function itemThumb(item, opts) {
    const api = getItemEngine();
    if (!api || typeof api.renderThumbHtml !== "function") return "";
    return api.renderThumbHtml(item, opts);
  }

  function creatureThumb(monster, opts) {
    const api = getCreatureEngine();
    if (!api || typeof api.renderThumbHtml !== "function") return "";
    return api.renderThumbHtml(monster, opts);
  }

  function emblemThumb(entity, opts) {
    const api = getEmblemEngine();
    if (!api || typeof api.renderThumbHtml !== "function") return "";
    return api.renderThumbHtml(entity, opts);
  }

  function tavernSign(tavern, opts) {
    return emblemThumb(tavern, Object.assign({ frame: "tavern_sign", size: 64 }, opts));
  }

  function shopSign(shop, opts) {
    return emblemThumb(shop, Object.assign({ frame: "shop_sign", size: 64 }, opts));
  }

  function factionCrest(faction, opts) {
    return emblemThumb(faction, Object.assign({ frame: "shield_heater", size: 64 }, opts));
  }

  function guildMedallion(guild, opts) {
    return emblemThumb(guild, Object.assign({ frame: "guild_medallion", size: 64 }, opts));
  }

  function waxSeal(entity, opts) {
    return emblemThumb(entity, Object.assign({ frame: "wax_seal", size: 56 }, opts));
  }

  /* --------------------------------------------------------------------------
     2. HIDRATAÇÃO DECLARATIVA DE CONTAINERS DOM (data-art-*)
        Ex.: <div data-art-emblem="O Javali Caolho" data-art-frame="tavern_sign" data-art-size="72"></div>
     -------------------------------------------------------------------------- */
  function parseSize(el, fallback) {
    const n = parseInt(el.getAttribute("data-art-size"), 10);
    return Number.isFinite(n) && n >= 24 ? n : fallback;
  }

  function hydrateElements(root) {
    const scope = root && typeof root.querySelectorAll === "function" ? root : global.document;
    if (!scope || typeof scope.querySelectorAll !== "function") return 0;

    let rendered = 0;

    scope.querySelectorAll("[data-art-item]:not([data-art-ready])").forEach((el) => {
      const name = el.getAttribute("data-art-item");
      if (!name) return;
      const html = itemThumb(
        {
          name,
          category: el.getAttribute("data-art-category") || "",
          rarity: el.getAttribute("data-art-rarity") || "",
          desc: el.getAttribute("data-art-desc") || ""
        },
        { size: parseSize(el, 48) }
      );
      if (html) {
        el.innerHTML = html;
        el.setAttribute("data-art-ready", "1");
        rendered++;
      }
    });

    scope.querySelectorAll("[data-art-creature]:not([data-art-ready])").forEach((el) => {
      const name = el.getAttribute("data-art-creature");
      if (!name) return;
      const crRaw = el.getAttribute("data-art-cr");
      const html = creatureThumb(
        {
          name,
          type: el.getAttribute("data-art-type") || "",
          cr: crRaw != null && crRaw !== "" ? crRaw : 1,
          ac: parseInt(el.getAttribute("data-art-ac"), 10) || undefined
        },
        {
          size: parseSize(el, 56),
          round: el.getAttribute("data-art-round") === "1"
        }
      );
      if (html) {
        el.innerHTML = html;
        el.setAttribute("data-art-ready", "1");
        rendered++;
      }
    });

    scope.querySelectorAll("[data-art-emblem]:not([data-art-ready])").forEach((el) => {
      const name = el.getAttribute("data-art-emblem");
      if (!name) return;
      const frame = el.getAttribute("data-art-frame") || undefined;
      const division = el.getAttribute("data-art-division") || undefined;
      const charge = el.getAttribute("data-art-charge") || undefined;
      const motto = el.getAttribute("data-art-motto") || undefined;
      const html = emblemThumb(
        {
          name,
          kind: el.getAttribute("data-art-kind") || "",
          motto: motto || ""
        },
        {
          frame,
          division,
          charge,
          motto,
          size: parseSize(el, 64)
        }
      );
      if (html) {
        el.innerHTML = html;
        el.setAttribute("data-art-ready", "1");
        rendered++;
      }
    });

    return rendered;
  }

  /* --------------------------------------------------------------------------
     3. LIMPEZA DE CACHES & DIAGNÓSTICO DE INTEGRIDADE v7.4.0
     -------------------------------------------------------------------------- */
  function clearAllCaches() {
    const iApi = getItemEngine();
    const cApi = getCreatureEngine();
    const eApi = getEmblemEngine();
    if (iApi && typeof iApi.clearCache === "function") iApi.clearCache();
    if (cApi && typeof cApi.clearCache === "function") cApi.clearCache();
    if (eApi && typeof eApi.clearCache === "function") eApi.clearCache();
  }

  function runDiagnostics(options) {
    const opts = options || {};
    const silent = Boolean(opts.silent);

    const iApi = getItemEngine();
    const cApi = getCreatureEngine();
    const eApi = getEmblemEngine();

    const itemStats = iApi && typeof iApi.getStats === "function" ? iApi.getStats() : null;
    const creatureStats = cApi && typeof cApi.getStats === "function" ? cApi.getStats() : null;
    const emblemStats = eApi && typeof eApi.getStats === "function" ? eApi.getStats() : null;

    const loadedPackIds = creatureStats && Array.isArray(creatureStats.packs)
      ? creatureStats.packs.map((p) => p.id)
      : [];
    const missingCreaturePacks = EXPECTED_CREATURE_PACKS.filter((id) => !loadedPackIds.includes(id));

    const creatureCount = creatureStats ? creatureStats.archetypeCount : 0;
    const ok = Boolean(
      iApi &&
      cApi &&
      eApi &&
      missingCreaturePacks.length === 0 &&
      creatureCount === EXPECTED_CREATURE_TOTAL &&
      emblemStats &&
      emblemStats.creatureBridgeActive
    );

    const report = {
      version: VERSION,
      ok,
      items: {
        loaded: Boolean(iApi),
        stats: itemStats
      },
      creatures: {
        loaded: Boolean(cApi),
        archetypeCount: creatureCount,
        expectedCount: EXPECTED_CREATURE_TOTAL,
        packsLoaded: loadedPackIds.length,
        expectedPacks: EXPECTED_CREATURE_PACKS.length,
        missingPacks: missingCreaturePacks,
        cacheSize: creatureStats ? creatureStats.cacheSize : 0
      },
      emblems: {
        loaded: Boolean(eApi),
        frameCount: emblemStats ? emblemStats.frameCount : 0,
        divisionCount: emblemStats ? emblemStats.divisionCount : 0,
        nativeChargeCount: emblemStats ? emblemStats.nativeChargeCount : 0,
        creatureBridgeActive: emblemStats ? emblemStats.creatureBridgeActive : false,
        cacheSize: emblemStats ? emblemStats.cacheSize : 0
      }
    };

    if (!silent && global.console) {
      const log = ok ? global.console.info : global.console.warn;
      log.call(
        global.console,
        `[Livro da Alma Art Suite v${VERSION}] ${ok ? "OK" : "ATENÇÃO"} — ` +
        `Itens: ${report.items.loaded ? "ativo" : "ausente"} | ` +
        `Criaturas: ${creatureCount}/${EXPECTED_CREATURE_TOTAL} (${loadedPackIds.length}/8 packs) | ` +
        `Emblemas: ${report.emblems.frameCount} molduras / ${report.emblems.nativeChargeCount} cargas / ` +
        `ponte criaturas: ${report.emblems.creatureBridgeActive ? "ativa" : "inativa"}`
      );
      if (missingCreaturePacks.length > 0 && typeof global.console.warn === "function") {
        global.console.warn("[Art Suite] Packs de criaturas ausentes ou carregados antes do motor base:", missingCreaturePacks);
      }
    }

    return report;
  }

  /* --------------------------------------------------------------------------
     4. EXPORTAÇÃO PÚBLICA
     -------------------------------------------------------------------------- */
  global.LIVRO_ALMA_ART_SUITE = {
    VERSION,
    itemThumb,
    creatureThumb,
    emblemThumb,
    tavernSign,
    shopSign,
    factionCrest,
    guildMedallion,
    waxSeal,
    hydrateElements,
    clearAllCaches,
    runDiagnostics
  };

  if (global.__LIVRO_ALMA_DEBUG_ART__ && global.document) {
    if (global.document.readyState === "loading") {
      global.document.addEventListener("DOMContentLoaded", () => runDiagnostics({ silent: false }));
    } else {
      runDiagnostics({ silent: false });
    }
  }
})(window);
