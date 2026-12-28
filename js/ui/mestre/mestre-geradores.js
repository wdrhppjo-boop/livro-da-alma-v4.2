/* ============================================================================
   LIVRO DA ALMA v7.2 — LOTE 7, ENTREGA 7.2: ORQUESTRADOR & BARRAMENTO DE
   INTEGRAÇÃO CRUZADA DOS 7 GERADORES DO MESTRE
   Arquivo: js/ui/mestre/mestre-geradores.js
   Exportação Global: window.LIVRO_ALMA_MESTRE_GERADORES
   Geradores Modulares (js/ui/mestre/geradores/):
     1. encontros  -> gen-encontros.js   (d100 × Terreno × XP 2024 + Extração + Loot)
     2. loot       -> gen-loot.js        (DMG + 90 Poções + Homebrew + 65 Orbes + QR)
     3. lojas      -> gen-lojas.js       (Tipo × Tamanho × Preço + Estoque Cruzado)
     4. tavernas   -> gen-tavernas.js    (50 Bebidas Cervejeiro + Hospedagem + QR)
     5. dungeon    -> gen-dungeon-svg.js (Masmorras HiDPI Canvas 2D: 12 Biomas • 1–5 Andares)
     6. armadilhas -> gen-armadilhas.js  (400+ Armadilhas Simples/Complexas)
     7. puzzles    -> gen-puzzles.js     (90 Puzzles + 24 Tabuleiros + Projeção + QR)
   ============================================================================ */

(function (global) {
  "use strict";

  const GEN_TABS = [
    { id: "encontros",  icon: "⚔️", label: "Encontros (d100)",  pendingNote: "Módulo js/ui/mestre/geradores/gen-encontros.js não carregado." },
    { id: "loot",       icon: "💰", label: "Loot & Tesouros",   pendingNote: "Módulo js/ui/mestre/geradores/gen-loot.js não carregado." },
    { id: "lojas",      icon: "🏪", label: "Lojas & Estoque",   pendingNote: "Módulo js/ui/mestre/geradores/gen-lojas.js não carregado." },
    { id: "tavernas",   icon: "🍺", label: "Tavernas & Menus",  pendingNote: "Módulo js/ui/mestre/geradores/gen-tavernas.js não carregado." },
    { id: "dungeon",    icon: "🗺️", label: "Masmorras HiDPI",   pendingNote: "Módulo js/ui/mestre/geradores/gen-dungeon-svg.js não carregado." },
    { id: "armadilhas", icon: "🪤", label: "400+ Armadilhas",   pendingNote: "Módulo js/ui/mestre/geradores/gen-armadilhas.js não carregado." },
    { id: "puzzles",    icon: "🧩", label: "Puzzles & Enigmas", pendingNote: "Módulo js/ui/mestre/geradores/gen-puzzles.js não carregado." }
  ];

  const registry = {};
  const ui = {
    activeGen: "encontros"
  };

  // Contexto compartilhado de sessão entre geradores (Lote 7 — Integração Cruzada)
  const sharedCtx = {
    terrainId: "floresta",
    tierNum: 1,
    partyLevel: 3,
    lastEncounter: null
  };

  /* --------------------------------------------------------------------------
     1. REGISTRO, RESOLUÇÃO & CONTEXTO COMPARTILHADO
     -------------------------------------------------------------------------- */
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
    if (key === "tavernas"   && global.LIVRO_ALMA_GEN_TAVERNAS)   return global.LIVRO_ALMA_GEN_TAVERNAS;
    if (key === "dungeon"    && global.LIVRO_ALMA_GEN_DUNGEON)    return global.LIVRO_ALMA_GEN_DUNGEON;
    if (key === "armadilhas" && global.LIVRO_ALMA_GEN_ARMADILHAS) return global.LIVRO_ALMA_GEN_ARMADILHAS;
    if (key === "puzzles"    && global.LIVRO_ALMA_GEN_PUZZLES)    return global.LIVRO_ALMA_GEN_PUZZLES;
    return null;
  }

  function switchGenerator(genId) {
    if (GEN_TABS.some((t) => t.id === genId)) ui.activeGen = genId;
  }

  function applyFocus(opts) {
    if (opts && opts.generator) switchGenerator(opts.generator);
  }

  function getSharedContext() {
    return Object.assign({}, sharedCtx);
  }

  function setSharedContext(patch) {
    if (!patch || typeof patch !== "object") return;
    Object.assign(sharedCtx, patch);
  }

  function getHub(hubOverride) {
    return hubOverride || global.LIVRO_ALMA_MESTRE_HUB || null;
  }

  /* --------------------------------------------------------------------------
     2. BARRAMENTO DE INTEGRAÇÃO CRUZADA ENTRE OS 7 GERADORES & COMPÊNDIO
     -------------------------------------------------------------------------- */
  function sendToLoot(payload, hubOverride) {
    const hub = getHub(hubOverride);
    const lootMod = resolveGenerator("loot");
    if (!lootMod) {
      if (hub) hub.toast("⚠️ Gerador de Loot não carregado.");
      return false;
    }

    const p = payload || {};
    if (typeof lootMod.appendEntriesToCurrent === "function" && Array.isArray(p.entries) && p.entries.length) {
      lootMod.appendEntriesToCurrent(p.entries, {
        sourceLabel: p.note || p.sourceLabel || "Integração",
        tierId: p.tierId || null,
        coins: p.coins || null
      });
    } else if (typeof lootMod.generateForContext === "function") {
      lootMod.generateForContext(p, hub);
    }

    if (hub) {
      hub.playSfx("coin");
      hub.toast(p.toastMsg || `💰 ${p.note ? hub.esc(p.note) : "Espólio enviado ao Gerador de Loot!"}`);
    }

    if (p.openTab !== false) {
      switchGenerator("loot");
      if (hub && typeof hub.switchTab === "function") {
        hub.switchTab("geradores", { generator: "loot" });
      }
    }
    return true;
  }

  function sendEncounterToLoot(encPayload, hubOverride) {
    const hub = getHub(hubOverride);
    const lootMod = resolveGenerator("loot");
    if (!lootMod) {
      if (hub) hub.toast("⚠️ Gerador de Loot não carregado.");
      return false;
    }

    const p = encPayload || {};
    const lvl = Math.max(1, Math.min(20, Number(p.partyLevel) || sharedCtx.partyLevel || 3));
    const tierId = lvl <= 4 ? "0_4" : (lvl <= 10 ? "5_10" : (lvl <= 16 ? "11_16" : "17_30"));
    setSharedContext({ partyLevel: lvl, tierNum: lvl <= 4 ? 1 : (lvl <= 10 ? 2 : (lvl <= 16 ? 3 : 4)) });

    if (typeof lootMod.generateForContext === "function") {
      lootMod.generateForContext({
        scale: p.scale || (Number(p.totalXp) >= 1200 ? "hoard" : "individual"),
        tierId,
        title: p.title ? `Espólio — ${p.title}` : undefined,
        extraEntries: Array.isArray(p.extraEntries) ? p.extraEntries : []
      }, hub);
    }

    if (hub) {
      hub.playSfx("coin");
      hub.toast(`💰 Loot gerado para <strong>${hub.esc(p.title || "Encontro")}</strong>!`);
    }

    switchGenerator("loot");
    if (hub && typeof hub.switchTab === "function") {
      hub.switchTab("geradores", { generator: "loot" });
    }
    return true;
  }

  function sendToShop(payload, hubOverride) {
    const hub = getHub(hubOverride);
    const shopMod = resolveGenerator("lojas");
    if (!shopMod || typeof shopMod.addExternalItemToStore !== "function") {
      if (hub) hub.toast("ℹ️ Abra ou gere uma Loja em Geradores → Lojas & Estoque para receber itens.");
      return false;
    }

    const p = payload || {};
    const ok = shopMod.addExternalItemToStore(p.item || p);
    if (!ok) {
      if (hub) hub.toast("⚠️ Gere ou carregue uma Loja primeiro para adicionar este item ao estoque.");
      return false;
    }

    if (hub) {
      hub.playSfx("coin");
      hub.toast(`🏪 <strong>${hub.esc((p.item && p.item.name) || "Item")}</strong> adicionado ao estoque da Loja ativa!`);
    }

    if (p.openTab !== false) {
      switchGenerator("lojas");
      if (hub && typeof hub.switchTab === "function") {
        hub.switchTab("geradores", { generator: "lojas" });
      }
    }
    return true;
  }

  /**
   * Abre o modal de Extração Pós-Combate para uma ou mais criaturas de um Encontro
   * (integrando `data/mestre/extracao-criaturas.js` com o Gerador de Loot e Inventário).
   */
  function openExtractionForMonsters(membersList, hubOverride) {
    const hub = getHub(hubOverride);
    const extApi = global.LIVRO_ALMA_EXTRACAO || null;
    if (!hub) return false;
    if (!extApi || typeof extApi.getExtractionProfileForMonster !== "function") {
      hub.toast("⚠️ Módulo de Extração de Criaturas (extracao-criaturas.js) não carregado.");
      return false;
    }

    const list = (Array.isArray(membersList) ? membersList : [])
      .map((mb) => (mb && mb.monster ? { monster: mb.monster, qty: Number(mb.qty) || 1 } : (mb ? { monster: mb, qty: 1 } : null)))
      .filter((x) => x && x.monster);

    if (!list.length) {
      hub.toast("⚠️ Nenhuma criatura válida para extração.");
      return false;
    }

    const profiles = list.map((item) => ({
      monster: item.monster,
      qty: item.qty,
      profile: extApi.getExtractionProfileForMonster(item.monster)
    }));

    const html = `
      <div class="no-glossary" style="display:flex; flex-direction:column; gap:0.55rem;">
        <p class="muted-note" style="margin:0; font-size:0.8rem;">
          Materiais, componentes alquímicos, venenos e partes anatômicas extraíveis após o combate (testes de Natureza, Sobrevivência, Medicina ou Ferramenta adequada).
        </p>

        ${profiles.map(({ monster, qty, profile }, idx) => {
          const items = (profile && Array.isArray(profile.items)) ? profile.items : [];
          return `
            <div class="feature-card" style="border-left-color:var(--emerald);">
              <div class="box-header" style="margin-bottom:0.25rem;">
                <div>
                  <strong>🧪 ${qty}× ${hub.esc(monster.name)}</strong>
                  <span class="badge badge-ink" style="margin-left:0.25rem;">ND ${hub.esc(monster.cr)}</span>
                </div>
                <span class="badge badge-emerald">${hub.esc((profile && profile.skill) || "Sobrevivência")} CD ${(profile && profile.dc) || 12}</span>
              </div>
              ${items.length ? `
                <div style="display:flex; flex-direction:column; gap:0.22rem;">
                  ${items.map((ex, eIdx) => `
                    <div class="vault-item" style="margin:0; font-size:0.79rem;">
                      <div style="flex:1;">
                        <strong>${hub.esc(ex.name)}</strong>
                        ${ex.valuePo ? `<span class="badge badge-gold" style="margin-left:0.25rem;">${hub.fmtPo(ex.valuePo)}</span>` : ""}
                        <div class="muted-note" style="font-size:0.74rem;">${hub.esc(ex.desc || ex.use || "")}</div>
                      </div>
                      <button type="button" class="btn btn-gold btn-sm" data-ext-send-loot="${idx}:${eIdx}" title="Adicionar este material ao Gerador de Loot">💰 + Loot</button>
                    </div>`).join("")}
                </div>` : `<div class="muted-note" style="font-size:0.77rem;">Nenhum componente especial catalogado para esta criatura.</div>`}
            </div>`;
        }).join("")}

        <div class="inline-controls wrap" style="justify-content:flex-end; padding-top:0.35rem; border-top:1px dashed var(--border);">
          <button type="button" id="btn-ext-all-loot" class="btn btn-gold btn-sm">💰 Enviar Tudo para o Gerador de Loot</button>
        </div>
      </div>`;

    const buildEntryFromExt = (monster, ex) => ({
      uid: `ext_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
      included: true,
      kind: "material",
      name: ex.name,
      subtitle: `Extraído de ${monster.name} (ND ${monster.cr})${ex.valuePo ? ` • ${hub.fmtPo(ex.valuePo)}` : ""}`,
      desc: ex.desc || ex.use || "Material extraído de criatura.",
      qty: 1,
      badge: "🧪 Extração",
      badgeCls: "badge-emerald",
      payload: {
        name: ex.name,
        category: "material",
        subType: ex.subType || "creature_extract",
        qty: 1,
        weightKg: Number(ex.weightKg) || 0.5,
        valuePo: Number(ex.valuePo) || 10,
        desc: `[Extraído de ${monster.name}] ${ex.desc || ex.use || ""}`
      }
    });

    hub.openExpandedModal("🧪 Extração Pós-Combate do Encontro", html, (mBody) => {
      mBody.querySelectorAll("[data-ext-send-loot]").forEach((btn) => {
        btn.onclick = () => {
          const [pIdx, eIdx] = btn.dataset.extSendLoot.split(":").map((n) => parseInt(n, 10));
          const rec = profiles[pIdx];
          const ex = rec && rec.profile && rec.profile.items && rec.profile.items[eIdx];
          if (!rec || !ex) return;
          sendToLoot({
            entries: [buildEntryFromExt(rec.monster, ex)],
            note: `Extraído de ${rec.monster.name}`,
            openTab: false
          }, hub);
        };
      });

      const bAll = mBody.querySelector("#btn-ext-all-loot");
      if (bAll) {
        bAll.onclick = () => {
          const allEntries = [];
          profiles.forEach(({ monster, profile }) => {
            ((profile && profile.items) || []).forEach((ex) => {
              allEntries.push(buildEntryFromExt(monster, ex));
            });
          });
          if (!allEntries.length) {
            hub.toast("⚠️ Nenhum componente disponível para enviar.");
            return;
          }
          if (global.LIVRO_ALMA_SHELL) global.LIVRO_ALMA_SHELL.closeDialog();
          sendToLoot({
            entries: allEntries,
            note: `Extração de ${profiles.map((p) => p.monster.name).join(", ")}`,
            openTab: true
          }, hub);
        };
      }
    });
    return true;
  }

  /* --------------------------------------------------------------------------
     3. RENDER PRINCIPAL DA ABA GERADORES DO MESTRE
     -------------------------------------------------------------------------- */
  function render(ctx) {
    const { prof, bodyEl, rootRender, hub } = ctx;
    const savedStoresCount = hub && typeof hub.getSavedStores === "function" ? hub.getSavedStores().length : 0;
    const savedDungeonsCount = hub && typeof hub.getSavedDungeons === "function" ? hub.getSavedDungeons().length : 0;
    const savedTavernsCount = global.LIVRO_ALMA_GEN_TAVERNAS && typeof global.LIVRO_ALMA_GEN_TAVERNAS.getSavedTaverns === "function"
      ? global.LIVRO_ALMA_GEN_TAVERNAS.getSavedTaverns().length
      : 0;
    const savedPuzzlesCount = global.LIVRO_ALMA_PUZZLES && typeof global.LIVRO_ALMA_PUZZLES.getSavedPuzzles === "function"
      ? global.LIVRO_ALMA_PUZZLES.getSavedPuzzles().length
      : 0;

    const getTabSuffix = (id) => {
      if (id === "lojas" && savedStoresCount > 0) return ` (${savedStoresCount})`;
      if (id === "tavernas" && savedTavernsCount > 0) return ` (${savedTavernsCount})`;
      if (id === "dungeon" && savedDungeonsCount > 0) return ` (${savedDungeonsCount})`;
      if (id === "puzzles" && savedPuzzlesCount > 0) return ` (+${savedPuzzlesCount})`;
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
    VERSION: "7.2.0",
    GEN_TABS,
    registerGenerator,
    getGenerator: resolveGenerator,
    switchGenerator,
    applyFocus,
    getSharedContext,
    setSharedContext,
    sendToLoot,
    sendEncounterToLoot,
    sendToShop,
    openExtractionForMonsters,
    render
  };

  global.LIVRO_ALMA_MESTRE_GERADORES = API;
  if (global.LIVRO_ALMA_MESTRE_HUB && typeof global.LIVRO_ALMA_MESTRE_HUB.registerTabModule === "function") {
    global.LIVRO_ALMA_MESTRE_HUB.registerTabModule("geradores", API);
  }
})(window);
