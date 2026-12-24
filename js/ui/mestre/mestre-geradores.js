/* ============================================================================
   LIVRO DA ALMA v5.0 — LOTE 4: ORQUESTRADOR CENTRAL DOS 5 GERADORES DO MESTRE
   Arquivo: js/ui/mestre/mestre-geradores.js
   Exportação Global: window.LIVRO_ALMA_MESTRE_GERADORES
   Geradores Modulares (cada um em seu próprio arquivo em js/ui/mestre/geradores/):
     1. encontros  -> gen-encontros.js   (d100 × Terreno × XP 2024 / ND + SVG Biomas)
     2. loot       -> gen-loot.js        (DMG + Campanha + Edição pré-entrega + QR)
     3. lojas      -> gen-lojas.js       (Tipo × Tamanho × Preço + Categorias + Salvos)
     4. dungeon    -> gen-dungeon-svg.js (Mapa SVG 1,5 m + Névoa + Modo Jogador + PNG)
     5. armadilhas -> gen-armadilhas.js  (100 Armadilhas escaláveis por Patamar I–IV)
   ============================================================================ */

(function (global) {
  "use strict";

  const GEN_TABS = [
    { id: "encontros",  icon: "⚔️", label: "Encontros (d100)",  pendingNote: "Carregue js/ui/mestre/geradores/gen-encontros.js (Lote 4 — Parte 1)." },
    { id: "loot",       icon: "💰", label: "Loot & Tesouros",   pendingNote: "Será ativado no Lote 4 — Parte 2 (js/ui/mestre/geradores/gen-loot.js)." },
    { id: "lojas",      icon: "🏪", label: "Lojas & Estoque",   pendingNote: "Será ativado no Lote 4 — Parte 2 (js/ui/mestre/geradores/gen-lojas.js)." },
    { id: "dungeon",    icon: "🗺️", label: "Dungeon SVG",       pendingNote: "Será ativado no Lote 5 (js/ui/mestre/geradores/gen-dungeon-svg.js)." },
    { id: "armadilhas", icon: "🪤", label: "100 Armadilhas",    pendingNote: "Será ativado no Lote 5 (js/ui/mestre/geradores/gen-armadilhas.js)." }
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

    bodyEl.innerHTML = `
      <div class="segmented wrap" style="margin-bottom:0.65rem;">
        ${GEN_TABS.map((t) => {
          const loaded = Boolean(resolveGenerator(t.id));
          return `
            <button type="button" class="seg-btn ${ui.activeGen === t.id ? "active" : ""}" data-gm-gen="${t.id}" style="${!loaded ? "opacity:0.72;" : ""}">
              ${t.icon} ${hub.esc(t.label)}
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
      <div class="feature-card" style="border-left-color:var(--gold); text-align:center; padding:1.25rem;">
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
