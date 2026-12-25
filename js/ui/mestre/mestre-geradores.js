/* ============================================================================
   LIVRO DA ALMA v6.0 — LOTE 6, ENTREGA 6.2A: ORQUESTRADOR DOS 5 GERADORES
   Arquivo: js/ui/mestre/mestre-geradores.js
   Exportação Global: window.LIVRO_ALMA_MESTRE_GERADORES
   Geradores Modulares (js/ui/mestre/geradores/):
     1. encontros  -> gen-encontros.js   (d100 × Terreno × XP 2024 / ND + SVG Biomas)
     2. loot       -> gen-loot.js        (DMG + Campanha + Edição pré-entrega + QR)
     3. lojas      -> gen-lojas.js       (Tipo × Tamanho × Preço + Categorias + Salvos)
     4. dungeon    -> gen-dungeon-svg.js (Mapa SVG 1,5 m + Névoa + Modo Jogador + PNG)
     5. armadilhas -> gen-armadilhas.js  (100 Armadilhas escaláveis por Patamar I–IV)
   Novidades v6.0 (Lote 6):
     - Contadores dinâmicos de Lojas e Dungeons salvas na barra de abas
     - Proteção `no-glossary` nos seletores de geradores
   ============================================================================ */

(function (global) {
  "use strict";

  const GEN_TABS = [
    { id: "encontros",  icon: "⚔️", label: "Encontros (d100)",  pendingNote: "Módulo js/ui/mestre/geradores/gen-encontros.js não carregado." },
    { id: "loot",       icon: "💰", label: "Loot & Tesouros",   pendingNote: "Módulo js/ui/mestre/geradores/gen-loot.js não carregado." },
    { id: "lojas",      icon: "🏪", label: "Lojas & Estoque",   pendingNote: "Módulo js/ui/mestre/geradores/gen-lojas.js não carregado." },
    { id: "dungeon",    icon: "🗺️", label: "Dungeon SVG",       pendingNote: "Módulo js/ui/mestre/geradores/gen-dungeon-svg.js não carregado." },
    { id: "armadilhas", icon: "🪤", label: "100 Armadilhas",    pendingNote: "Módulo js/ui/mestre/geradores/gen-armadilhas.js não carregado." }
  ];

  const registry = {};
  const ui = {
    activeGen: "encontros"
  };

  function registerGenerator(genId, modObj) {
    if (!genId || !modObj) return;
    registry[String(genId).trim().toLowerCase()] = modObj;
  }

  function resolveGenerator(genId) {
    const key = String(genId || "").trim().toLowerCase();
    if (registry[key]) return registry[key];
    if (key === "encontros"  && global.LIVRO_ALMA_GEN_ENCONTROS)  return global.LIVRO_ALMA_GEN_ENCONTROS;
    if (key === "loot"       && global.LIVRO_ALMA_GEN_LOOT)       return global.LIVRO_ALMA_GEN_LOOT;
    if (key === "lojas"      && global.LIVRO_ALMA_GEN_LOJAS)      return global.LIVRO_ALMA_GEN_LOJAS;
    if (key === "dungeon"    && global.LIVRO_ALMA_GEN_DUNGEON)    return global.LIVRO_ALMA_GEN_DUNGEON;
    if (key === "armadilhas" && global.LIVRO_ALMA_GEN_ARMADILHAS) return global.LIVRO_ALMA_GEN_ARMADILHAS;
    return null;
  }

  function switchGenerator(genId) {
    if (GEN_TABS.some((t) => t.id === genId)) ui.activeGen = genId;
  }

  function applyFocus(opts) {
    if (opts && opts.generator) switchGenerator(opts.generator);
  }

  function render(ctx) {
    const { prof, bodyEl, rootRender, hub } = ctx;
    const savedStoresCount = hub && typeof hub.getSavedStores === "function" ? hub.getSavedStores().length : 0;
    const savedDungeonsCount = hub && typeof hub.getSavedDungeons === "function" ? hub.getSavedDungeons().length : 0;

    const getTabSuffix = (id) => {
      if (id === "lojas" && savedStoresCount > 0) return ` (${savedStoresCount})`;
      if (id === "dungeon" && savedDungeonsCount > 0) return ` (${savedDungeonsCount})`;
      return "";
    };

    bodyEl.innerHTML = `
      <div class="segmented wrap no-glossary" style="margin-bottom:0.65rem;">
        ${GEN_TABS.map((t) => {
          const loaded = Boolean(resolveGenerator(t.id));
          return `
            <button type="button" class="seg-btn ${ui.activeGen === t.id ? "active" : ""}" data-gm-gen="${t.id}" style="${!loaded ? "opacity:0.72;" : ""}">
              ${t.icon} ${hub.esc(t.label)}${getTabSuffix(t.id)}
            </button>`;
        }).join("")}
      </div>
      <div id="mestre-gerador-host"></div>
    `;

    bodyEl.querySelectorAll("[data-gm-gen]").forEach((b) => {
      b.onclick = () => {
        ui.activeGen = b.dataset.gmGen;
        hub.playSfx("click");
        rootRender();
      };
    });

    const hostEl = bodyEl.querySelector("#mestre-gerador-host");
    const activeMod = resolveGenerator(ui.activeGen);

    if (activeMod && typeof activeMod.render === "function") {
      activeMod.render({ prof, container: hostEl, rootRender, hub, manager: API });
      return;
    }

    const meta = GEN_TABS.find((t) => t.id === ui.activeGen) || GEN_TABS[0];
    hostEl.innerHTML = `
      <div class="feature-card no-glossary" style="border-left-color:var(--gold); text-align:center; padding:1.25rem;">
        <h3>${meta.icon} ${hub.esc(meta.label)}</h3>
        <p class="muted-note" style="margin-top:0.35rem;">${hub.esc(meta.pendingNote)}</p>
      </div>`;
  }

  const API = {
    GEN_TABS,
    registerGenerator,
    getGenerator: resolveGenerator,
    switchGenerator,
    applyFocus,
    render
  };

  global.LIVRO_ALMA_MESTRE_GERADORES = API;
  if (global.LIVRO_ALMA_MESTRE_HUB && typeof global.LIVRO_ALMA_MESTRE_HUB.registerTabModule === "function") {
    global.LIVRO_ALMA_MESTRE_HUB.registerTabModule("geradores", API);
  }
})(window);
