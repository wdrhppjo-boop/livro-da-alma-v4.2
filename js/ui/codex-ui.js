/* ============================================================================
   LIVRO DA ALMA v7.4.0 — LOTE 4: GRANDE CÓDEX VIVO (MESA PRESENCIAL,
   SUÍTE DE ARTE PROCEDURAL HiDPI 256×256, MARCADORES & GLOSSÁRIO VIVO)
   Arquivo: js/ui/codex-ui.js
   Exportação Global: window.LIVRO_ALMA_CODEX_UI
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/art-engine.js (LIVRO_ALMA_ART v7.4.0 + 3 Packs de Itens)
     - js/core/creature-art-engine.js (LIVRO_ALMA_CREATURE_ART v7.4.0 + 8 Packs)
     - js/core/emblem-art-engine.js (LIVRO_ALMA_EMBLEM_ART v7.4.0)
     - js/core/search-engine.js (LIVRO_ALMA_SEARCH — Listas Progressivas & Omnibox)
     - js/core/glossary-inline.js (LIVRO_ALMA_GLOSSARY_INLINE — Glossário & Ações 2024)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - data/codex/glossario-iniciante.js (LIVRO_ALMA_GLOSSARIO)
     - data/codex/phb-regras-economia.js (LIVRO_ALMA_PHB_REGRAS)
     - data/codex/regras-adicionais.js (LIVRO_ALMA_REGRAS_ADICIONAIS / CAMPANHA)
     - data/codex/regras-maestrias.js (GRIMORIO_REGRAS)
     - data/oficina/materiais.js (GRIMORIO_MATERIAIS)
     - data/armas/registro.js (GRIMORIO_ARMAS)
     - data/magias/motor-magias.js (LIVRO_ALMA_MAGIAS)
     - data/talentos/registro-talentos.js (LIVRO_ALMA_TALENTOS)
     - data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
     - data/origens/registro-origens.js (LIVRO_ALMA_ORIGENS)
   Novidades v7.4.0:
     - Retratos anatômicos HiDPI (256×256) clicáveis nas 40 Espécies (Packs 4 & 8)
     - Medalhões heráldicos procedurais (`guild_medallion`) nas 50 Origens
     - Miniaturas HiDPI dos 133+ itens em Equipamentos de Aventura (PHB 2024),
       além de Materiais e Armas & Defesas
     - Preservada consulta presencial d100 nas 13 Tabelas de Críticos Brutais
   ============================================================================ */

(function (global) {
  "use strict";

  const BOOKMARKS_KEY = "livro_alma_v6_codex_bookmarks";
  const CODEX_BATCH_SIZE = 36;

  let shellRef = null;
  let initialized = false;
  let activeProgressiveRenderers = [];
  let pendingProgressiveMounts = [];
  let currentRenderBmMap = {};
  let bookmarksCache = null;

  const ui = {
    activeTab: "glossario", // glossario | phb | campanha | combate | materiais | equipamentos | consultas | marcadores
    query: "",
    glossaryCat: "all",
    matCategory: "all", // all | forja | orbes | ramos | venenos | polvoras | cozinha | cervejeiro | extracao
    matFamily: "all",
    matTier: "all",
    equipGroup: "all",
    consultaMode: "magias", // magias | talentos | maestrias | propriedades | especies | origens | classes
    spellCircle: "all",
    featCategory: "all",
    bcDamageType: "cortante",
    bcLookupD100: ""
  };

  /* --------------------------------------------------------------------------
     1. ACESSORES SEGUROS, SUÍTE DE ARTE PROCEDURAL v7.4 & UTILITÁRIOS
     -------------------------------------------------------------------------- */
  function getStore()       { return global.LIVRO_ALMA_STORE || null; }
  function getArt()         { return global.LIVRO_ALMA_ART || null; }
  function getCreatureArt() { return global.LIVRO_ALMA_CREATURE_ART || null; }
  function getEmblemArt()   { return global.LIVRO_ALMA_EMBLEM_ART || null; }
  function getShell()       { return shellRef || global.LIVRO_ALMA_SHELL || null; }
  function getSearch()      { return global.LIVRO_ALMA_SEARCH || null; }
  function getGlossary()    { return global.LIVRO_ALMA_GLOSSARY_INLINE || null; }
  function getGloss()       { return global.LIVRO_ALMA_GLOSSARIO || null; }
  function getPhb()         { return global.LIVRO_ALMA_PHB_REGRAS || null; }
  function getCamp()        { return global.LIVRO_ALMA_REGRAS_ADICIONAIS || global.LIVRO_ALMA_REGRAS_CAMPANHA || null; }
  function getRegras()      { return global.GRIMORIO_REGRAS || null; }
  function getMats()        { return global.GRIMORIO_MATERIAIS || null; }
  function getArmas()       { return global.GRIMORIO_ARMAS || null; }
  function getSpells()      { return global.LIVRO_ALMA_MAGIAS || null; }
  function getFeats()       { return global.LIVRO_ALMA_TALENTOS || null; }
  function getSpecies()     { return global.LIVRO_ALMA_ESPECIES || null; }
  function getOrigins()     { return global.LIVRO_ALMA_ORIGENS || null; }
  function getClassesApi()  { return global.LIVRO_ALMA_CLASSES || global.LIVRO_ALMA_SHEET || null; }
  function getEconomy()     { return global.LIVRO_ALMA_ECONOMY || null; }
  function fmtPrice(val) {
    const econ = getEconomy();
    if (econ && typeof econ.formatPo === "function") return econ.formatPo(val);
    const cp = Math.round((Number(val) || 0) * 100);
    if (!Number.isFinite(cp) || cp === 0) return "0 po";
    const sign = cp < 0 ? "−" : "";
    const abs = Math.abs(cp);
    const po = Math.floor(abs / 100);
    const rem = abs % 100;
    const pp = Math.floor(rem / 10);
    const pc = rem % 10;
    const parts = [];
    if (po > 0) parts.push(`${po.toLocaleString("pt-BR")} po`);
    if (pp > 0) parts.push(`${pp} pp`);
    if (pc > 0) parts.push(`${pc} pc`);
    if (parts.length === 1) return `${sign}${parts[0]}`;
    if (parts.length === 2) return `${sign}${parts[0]} e ${parts[1]}`;
    return `${sign}${parts[0]}, ${parts[1]} e ${parts[2]}`;
  }
  function getPrereq()      { return global.LIVRO_ALMA_PREREQ || null; }
  function getHerbalismo()  { return global.LIVRO_ALMA_HERBALISMO || null; }
  function getVenenos()     { return global.LIVRO_ALMA_VENENOS || null; }
  function getBombas()      { return global.LIVRO_ALMA_BOMBAS || null; }
  function getCozinha()     { return global.LIVRO_ALMA_COZINHA || null; }
  function getCervejeiro()  { return global.LIVRO_ALMA_CERVEJEIRO || null; }
  function getMundanos()    { return global.LIVRO_ALMA_ITENS_MUNDANOS || null; }

  function ico(name, size) {
    if (global.LIVRO_ALMA_ICONS && typeof global.LIVRO_ALMA_ICONS.get === "function") {
      return global.LIVRO_ALMA_ICONS.get(name, { size: size || 14 });
    }
    return "";
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function norm(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  function fmtMod(n) {
    const v = Math.round(Number(n) || 0);
    return v >= 0 ? `+${v}` : `${v}`;
  }

  function playSfx(name) {
    const sh = getShell();
    if (sh && typeof sh.playSfx === "function") sh.playSfx(name);
  }

  function toast(html, ms) {
    const sh = getShell();
    if (sh && typeof sh.toast === "function") sh.toast(html, ms);
  }

  function renderThumb(itemObj, opts) {
    const art = getArt();
    if (art && typeof art.renderThumbHtml === "function") {
      return art.renderThumbHtml(itemObj, opts || { size: 40 });
    }
    return "";
  }

  function buildSpeciesPortraitDescriptor(sp, modes) {
    const spIdNorm = norm((sp && sp.id) || (sp && sp.name) || "");
    const spName = (sp && sp.name) || "Espécie";
    const enName = (sp && sp.enName) || "";
    const walk = (modes && modes.walk) || (sp && sp.speed) || 9;
    const fly = (modes && modes.fly) || 0;
    const swim = (modes && modes.swim) || 0;

    let resolvedName = spName;
    let resolvedType = (sp && sp.creatureType) || "Humanoide";

    if (spIdNorm === "humano") {
      resolvedName = "guerreiro aventureiro";
    } else if (spIdNorm === "aasimar") {
      resolvedName = "anjo deva";
      resolvedType = "Celestial";
    } else if (spIdNorm === "fada") {
      resolvedName = "pixie sprite";
      resolvedType = "Fada";
    } else if (spIdNorm === "tortuga") {
      resolvedName = "tartaruga";
    } else if (spIdNorm === "laparlonj") {
      resolvedName = "lebre coelho";
    } else if (spIdNorm === "morfos") {
      resolvedName = "lobisomem licantropo";
    } else if (spIdNorm === "duplicantes") {
      resolvedName = "doppelganger";
      resolvedType = "Monstruosidade";
    } else if (spIdNorm === "reptante") {
      resolvedName = "homem-lagarto lizardfolk";
    } else if (spIdNorm === "bugurso") {
      resolvedName = "bugbear bugurso";
    } else if (spIdNorm === "gnomo-das-profundezas") {
      resolvedName = "svirfneblin gnomo";
    } else if (spIdNorm === "elfo-marinho") {
      resolvedName = "elfo marinho tritao";
    } else if (spIdNorm === "shadar-kai") {
      resolvedName = "shadar-kai elfo sombrio";
    }

    const speedParts = [`${walk} m`];
    if (fly > 0) speedParts.push(`Voo ${fly} m`);
    if (swim > 0) speedParts.push(`Natação ${swim} m`);

    return {
      id: `cdx_sp_${spIdNorm || "esp"}`,
      name: resolvedName,
      en: enName,
      type: resolvedType,
      size: (sp && sp.size) || "Médio",
      cr: 2,
      ac: 14,
      speed: speedParts.join(", ")
    };
  }

  function renderSpeciesPortrait(sp, modes, sizePx) {
    const cApi = getCreatureArt();
    if (!cApi || typeof cApi.renderThumbHtml !== "function" || !sp) return "";
    return cApi.renderThumbHtml(buildSpeciesPortraitDescriptor(sp, modes), { size: sizePx || 48 });
  }

  function openSpeciesPortraitModal(sp) {
    const sh = getShell();
    const cApi = getCreatureArt();
    const spApi = getSpecies();
    if (!sh || !cApi || typeof cApi.renderToCanvas !== "function" || !sp) return;

    const modes = spApi && typeof spApi.getMovementModes === "function"
      ? spApi.getMovementModes(sp.id)
      : { walk: sp.speed || 9, fly: 0, swim: 0, climb: 0 };
    const desc = buildSpeciesPortraitDescriptor(sp, modes);

    let archLbl = "";
    if (typeof cApi.extractCreatureTraits === "function") {
      const tr = cApi.extractCreatureTraits(desc);
      if (tr) {
        const map = cApi.ARCHETYPE_LABELS || {};
        archLbl = (typeof cApi.getArchetypeLabel === "function" ? cApi.getArchetypeLabel(tr.archetype) : map[tr.archetype])
          || String(tr.archetype || "").replace(/_/g, " ");
      }
    }

    const body = sh.openDialog(`${sp.name}`, `
      <div class="no-glossary" style="display:flex; flex-direction:column; align-items:center; gap:0.55rem; text-align:center; padding:0.25rem 0;">
        <canvas id="cdx-sp-zoom-cv" width="256" height="256" style="width:220px; height:220px; border-radius:14px; box-shadow:0 8px 22px rgba(0,0,0,0.42); background:#18100c;"></canvas>
        <div>
          <h3 style="margin:0;">${esc(sp.name)}</h3>
          <div class="muted-note" style="font-size:0.8rem;">
            ${sp.enName ? `<em>${esc(sp.enName)}</em> • ` : ""}${esc(sp.creatureType || "Humanoide")}
          </div>
        </div>
        ${archLbl ? `<span class="badge badge-ink">${esc(archLbl)}</span>` : ""}
        ${(sp.summary || sp.flavor) ? `<p style="font-size:0.81rem; margin:0; text-align:left;">${esc(sp.summary || sp.flavor)}</p>` : ""}
      </div>
    `, "modal-sm");
    if (!body) return;
    const cv = body.querySelector("#cdx-sp-zoom-cv");
    if (cv) cApi.renderToCanvas(cv, desc);
  }

  function renderOriginEmblem(o, sizePx) {
    const emb = getEmblemArt();
    if (!emb || typeof emb.renderThumbHtml !== "function" || !o) return "";
    const toolTxt = (o.toolProfsChoice && o.toolProfsChoice.label) || o.tool || "";
    return emb.renderThumbHtml({
      id: `cdx_orig_${o.id || norm(o.name)}`,
      name: o.name || "Origem",
      kind: "guilda",
      subtitle: `${(o.skills || []).join(" ")} ${toolTxt} ${o.originFeat || ""}`,
      desc: o.flavor || ""
    }, { frame: "guild_medallion", laurel: false, ribbon: false, size: sizePx || 44 });
  }

  function enhanceScope(el) {
    const gl = getGlossary();
    if (gl && el && typeof gl.enhanceContainer === "function") {
      gl.enhanceContainer(el);
    }
  }

  function isGm() {
    const st = getStore();
    return Boolean(st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked());
  }

  function isRuleOn(ruleKey) {
    const st = getStore();
    return Boolean(st && typeof st.isRuleEnabled === "function" && st.isRuleEnabled(ruleKey));
  }

  function destroyProgressiveRenderers() {
    activeProgressiveRenderers.forEach((inst) => {
      if (inst && typeof inst.destroy === "function") {
        try { inst.destroy(); } catch (_) {}
      }
    });
    activeProgressiveRenderers = [];
  }

  function queueProgressiveMount(spec) {
    pendingProgressiveMounts.push(spec);
  }

  function mountPendingProgressiveLists(rootEl) {
    const sr = getSearch();
    pendingProgressiveMounts.forEach((spec) => {
      const container = rootEl.querySelector(spec.selector);
      if (!container) return;

      if (sr && typeof sr.createProgressiveRenderer === "function") {
        const inst = sr.createProgressiveRenderer({
          items: spec.items,
          container,
          batchSize: spec.batchSize || CODEX_BATCH_SIZE,
          emptyHtml: spec.emptyHtml || `<div class="muted-note" style="grid-column:1/-1;">Nenhum item encontrado.</div>`,
          renderItemHtml: spec.renderItemHtml,
          onAfterChunk: (el) => {
            const sent = el.querySelector(":scope > button.full-width");
            if (sent) sent.style.gridColumn = "1 / -1";
            enhanceScope(el);
          }
        });
        activeProgressiveRenderers.push(inst);
      } else {
        container.innerHTML = spec.items.length
          ? spec.items.map(spec.renderItemHtml).join("")
          : (spec.emptyHtml || `<div class="muted-note">Nenhum item encontrado.</div>`);
        enhanceScope(container);
      }
    });
    pendingProgressiveMounts = [];
  }

  function getAllSpeciesList() {
    const spApi = getSpecies();
    if (!spApi) return [];
    if (typeof spApi.getAll === "function") return spApi.getAll();
    if (Array.isArray(spApi.LIST)) return spApi.LIST;
    return [];
  }

  function getAllOriginsList() {
    const origApi = getOrigins();
    if (!origApi) return [];
    if (typeof origApi.getAllBackgrounds === "function") return origApi.getAllBackgrounds();
    if (typeof origApi.getAll === "function") return origApi.getAll();
    if (Array.isArray(origApi.BACKGROUNDS_55E)) return origApi.BACKGROUNDS_55E;
    if (Array.isArray(origApi.BACKGROUNDS)) return origApi.BACKGROUNDS;
    if (Array.isArray(origApi.LIST)) return origApi.LIST;
    return [];
  }

  function getAllFeatsList() {
    const featsApi = getFeats();
    if (!featsApi) return [];
    if (typeof featsApi.getAll === "function") return featsApi.getAll();
    if (Array.isArray(featsApi.LIST)) return featsApi.LIST;
    return [];
  }

  function getFeatPrereqLabel(f) {
    if (!f) return "";
    if (f.prereqText) return String(f.prereqText);
    if (typeof f.prereq === "string") return f.prereq;
    return "";
  }

  function isChapterUnlocked(ch, prof) {
    if (!ch || !ch.codexKey || isGm()) return true;
    const st = getStore();
    if (st && typeof st.isCodexChapterUnlocked === "function") {
      return Boolean(st.isCodexChapterUnlocked(ch.codexKey, prof));
    }
    return true;
  }

  /* --------------------------------------------------------------------------
     2. SISTEMA DE MARCADORES DO CÓDEX (PERSISTIDO EM localStorage)
     -------------------------------------------------------------------------- */
  function loadBookmarks() {
    if (Array.isArray(bookmarksCache)) return bookmarksCache;
    try {
      const raw = global.localStorage.getItem(BOOKMARKS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          bookmarksCache = parsed.filter((b) => b && b.id && b.title);
          return bookmarksCache;
        }
      }
    } catch (_) {}
    bookmarksCache = [];
    return bookmarksCache;
  }

  function saveBookmarks() {
    try {
      global.localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(loadBookmarks()));
    } catch (_) {}
  }

  function isBookmarked(bmId) {
    return loadBookmarks().some((b) => b.id === bmId);
  }

  function toggleBookmark(payload) {
    if (!payload || !payload.id) return false;
    const list = loadBookmarks();
    const idx = list.findIndex((b) => b.id === payload.id);
    if (idx >= 0) {
      list.splice(idx, 1);
      saveBookmarks();
      return false;
    }
    list.unshift({
      id: payload.id,
      tab: payload.tab || ui.activeTab,
      badge: payload.badge || "Códex",
      icon: payload.icon || "",
      title: String(payload.title || "Regra Salva"),
      subtitle: String(payload.subtitle || ""),
      body: String(payload.body || ""),
      savedAt: new Date().toLocaleDateString("pt-BR")
    });
    if (list.length > 150) list.length = 150;
    saveBookmarks();
    return true;
  }

  function removeBookmarkById(bmId) {
    const list = loadBookmarks();
    bookmarksCache = list.filter((b) => b.id !== bmId);
    saveBookmarks();
  }

  function makeBookmarkBtnHtml(payload) {
    if (!payload || !payload.id) return "";
    currentRenderBmMap[payload.id] = payload;
    const saved = isBookmarked(payload.id);
    return `<button type="button" class="btn btn-ink btn-sm" style="padding:0.08rem 0.34rem; min-height:28px;" data-cdx-bm-id="${esc(payload.id)}" title="${saved ? "Remover dos Marcadores do Códex" : "Salvar nos Marcadores do Códex"}">${saved ? "★" : "☆"}</button>`;
  }

  /* --------------------------------------------------------------------------
     3. SUB-RENDERIZADORES — PARTE A (MARCADORES, GLOSSÁRIO, PHB, CAMPANHA, COMBATE)
     -------------------------------------------------------------------------- */
  function renderMarcadoresHtml() {
    const list = loadBookmarks();
    const q = norm(ui.query);
    const filtered = list.filter((b) =>
      !q || norm(`${b.title} ${b.badge} ${b.subtitle} ${b.body}`).includes(q)
    );

    return `
      <div class="shelf-controls-row no-glossary">
        <input type="text" id="cdx-search" name="codexSearch" placeholder="Filtrar seus marcadores salvos..." value="${esc(ui.query)}">
        ${list.length ? `<button type="button" id="btn-cdx-clear-bm" class="btn btn-ink btn-sm">Limpar Todos</button>` : ""}
      </div>

      ${filtered.length ? `
        <div class="card-grid">
          ${filtered.map((b) => `
            <article class="feature-card" style="border-left-color:var(--gold);">
              <div class="spell-card-head">
                <strong>${esc(b.title)}</strong>
                <div class="inline-controls">
                  <span class="badge badge-gold">${esc(b.badge || "Salvo")}</span>
                  <button type="button" class="btn btn-ink btn-sm" data-cdx-del-bm="${esc(b.id)}" title="Remover marcador">✕</button>
                </div>
              </div>
              ${b.subtitle ? `<div class="muted-note" style="font-size:0.74rem;">${esc(b.subtitle)}</div>` : ""}
              <p style="font-size:0.8rem; margin:0.2rem 0 0; white-space:pre-line;">${esc(b.body || "")}</p>
            </article>`).join("")}
        </div>` : `
        <div class="parchment-box" style="text-align:center; padding:1.25rem;">
          <h3>Seu Escudo Pessoal de Consulta</h3>
          <p class="muted-note" style="margin:0.3rem 0 0;">
            ${list.length ? "Nenhum marcador corresponde a esta busca." : "Toque na estrela <strong>☆</strong> em qualquer regra, condição, material, equipamento, magia ou talento nas outras abas do Códex para fixá-lo aqui!"}
          </p>
        </div>`}
    `;
  }

  function renderGlossarioHtml() {
    const gl = getGloss();
    if (!gl) return `<div class="muted-note">Glossário não carregado.</div>`;
    const cats = Array.isArray(gl.CATEGORIES) ? gl.CATEGORIES : [];
    const results = typeof gl.search === "function" ? gl.search(ui.query, ui.glossaryCat) : (gl.LIST || []);

    queueProgressiveMount({
      selector: "#cdx-glossario-grid",
      items: results,
      batchSize: CODEX_BATCH_SIZE,
      emptyHtml: `<div class="muted-note" style="grid-column:1/-1;">Nenhum termo encontrado para esta busca.</div>`,
      renderItemHtml: (g) => {
        const bmId = `gl_${norm(g.term)}`;
        const bmBtn = makeBookmarkBtnHtml({
          id: bmId,
          tab: "glossario",
          badge: g.category || "Glossário",
          icon: "",
          title: g.term,
          subtitle: g.aliases && g.aliases.length ? `Também: ${g.aliases.join(", ")}` : "",
          body: `${g.summary || ""}${g.example ? `\nExemplo: ${g.example}` : ""}`
        });
        return `
          <article class="feature-card" style="border-left-color:var(--gold);">
            <div class="spell-card-head">
              <div class="inline-controls" style="gap:0.25rem;">
                ${bmBtn}
                <strong>${esc(g.term)}</strong>
              </div>
              <span class="badge badge-ink">${esc(g.category || "Geral")}</span>
            </div>
            ${(g.aliases && g.aliases.length) ? `<div class="muted-note" style="font-size:0.74rem;">Também: ${esc(g.aliases.join(", "))}</div>` : ""}
            <p style="font-size:0.81rem;">${esc(g.summary)}</p>
            ${g.example ? `<div class="muted-note" style="font-size:0.76rem; margin-top:0.2rem;"><strong>Exemplo:</strong> ${esc(g.example)}</div>` : ""}
          </article>`;
      }
    });

    return `
      <div class="shelf-controls-row no-glossary">
        <input type="text" id="cdx-search" name="codexSearch" placeholder="Buscar termo (ex.: CA, BP, Concentração, PDE, High Loot)..." value="${esc(ui.query)}">
        <select id="cdx-gl-cat" name="codexGlossaryCategory" aria-label="Filtrar categoria do glossário">
          <option value="all">Todas Categorias</option>
          ${cats.map((c) => `<option value="${esc(c)}" ${ui.glossaryCat === c ? "selected" : ""}>${esc(c)}</option>`).join("")}
        </select>
        <span class="badge badge-ink">${results.length} termo(s)</span>
      </div>
      <div id="cdx-glossario-grid" class="card-grid"></div>`;
  }

  function renderPhbHtml() {
    const phb = getPhb();
    if (!phb) return `<div class="muted-note">Regras de referência não carregadas.</div>`;
    const q = norm(ui.query);

    const actions = (phb.COMBAT_ACTIONS_55E || []).filter((a) => !q || norm(`${a.name} ${a.summary}`).includes(q));
    const coreRules = (phb.CORE_RULES_55E || []).filter((r) => !q || norm(`${r.title} ${(r.bullets || []).join(" ")}`).includes(q));
    const isMaterialOverlap = (item) => {
      const n = norm(`${item && item.id || ""} ${item && item.name || ""} ${item && item.group || ""}`);
      return n.includes("orbe de essencia") || n.includes("ramo ") || n.includes("polvora") || n.includes("material de extracao") || n.includes("oleo de linhaca");
    };
    const gear = (phb.ADVENTURING_GEAR_DB || []).filter((g) => !isMaterialOverlap(g) && (!q || norm(`${g.name} ${g.desc}`).includes(q)));
    const services = (phb.MOUNTS_AND_SERVICES || []).filter((s) => !q || norm(`${s.name} ${s.kind} ${s.note}`).includes(q));

    return `
      <div class="shelf-controls-row no-glossary">
        <input type="text" id="cdx-search" name="codexSearch" placeholder="Filtrar ações, regras, moedas, serviços ou itens..." value="${esc(ui.query)}">
      </div>

      <h3 style="margin:0.5rem 0 0.35rem;">Ações de Combate</h3>
      <div class="card-grid" style="margin-bottom:0.8rem;">
        ${actions.map((a) => {
          const bmBtn = makeBookmarkBtnHtml({
            id: `phb_act_${norm(a.name)}`,
            tab: "phb",
            badge: `Ação • ${a.cost}`,
            icon: "",
            title: a.name,
            body: a.summary
          });
          return `
            <article class="feature-card" style="border-left-color:var(--wax);">
              <div class="spell-card-head">
                <div class="inline-controls" style="gap:0.25rem;">${bmBtn}<strong>${esc(a.name)}</strong></div>
                <span class="badge badge-wax">${esc(a.cost)}</span>
              </div>
              <p style="font-size:0.8rem;">${esc(a.summary)}</p>
            </article>`;
        }).join("")}
      </div>

      <h3 style="margin:0.5rem 0 0.35rem;">Regras Essenciais de Mesa</h3>
      <div class="card-grid" style="margin-bottom:0.8rem;">
        ${coreRules.map((r) => {
          const bmBtn = makeBookmarkBtnHtml({
            id: `phb_rule_${norm(r.title)}`,
            tab: "phb",
            badge: "Regra",
            icon: r.icon || "",
            title: r.title,
            body: (r.bullets || []).map((b) => `• ${b}`).join("\n")
          });
          return `
            <article class="feature-card" style="border-left-color:var(--steel);">
              <div class="inline-controls" style="gap:0.25rem;">${bmBtn}<strong>${esc(r.title)}</strong></div>
              <ul style="margin:0.3rem 0 0; padding-left:1.1rem; font-size:0.79rem;">
                ${(r.bullets || []).map((b) => `<li style="margin-bottom:0.18rem;">${esc(b)}</li>`).join("")}
              </ul>
            </article>`;
        }).join("")}
      </div>

      <div class="two-col-layout">
        <div class="parchment-box">
          <h4 style="margin-bottom:0.35rem;">5 Moedas &amp; Estilo de Vida</h4>
          <div class="tag-list" style="margin-bottom:0.5rem;">
            ${(phb.CURRENCY_CONVERSION || []).map((c) => `<span class="tag-chip"><strong>${esc(c.name)}</strong>: ${esc(c.summary)}</span>`).join("")}
          </div>
          ${(phb.LIFESTYLE_EXPENSES || []).map((l) => `
            <div class="vault-item" style="margin-bottom:0.25rem;">
              <span><strong>${esc(l.name)}</strong> <small class="muted-note">— ${esc(l.desc)}</small></span>
              <span class="badge badge-gold">${esc(l.costPerDay)}</span>
            </div>`).join("")}
        </div>

        <div class="parchment-box">
          <h4 style="margin-bottom:0.35rem;">Montarias, Serviços &amp; Equipamentos</h4>
          <div>
            ${services.map((s) => `
              <div class="vault-item" style="margin-bottom:0.25rem;">
                <div><strong>[${esc(s.kind)}] ${esc(s.name)}</strong><div class="muted-note" style="font-size:0.74rem;">${esc(s.note)}</div></div>
                <span class="badge badge-gold">${esc(fmtPrice(s.costPo))}</span>
              </div>`).join("")}
            ${gear.map((g) => {
              const gThumb = renderThumb({ name: g.name, category: "aventura", desc: g.desc || "" }, { size: 32 });
              return `
                <div class="vault-item" style="margin-bottom:0.25rem; gap:0.45rem;">
                  <div style="display:flex; align-items:center; gap:0.4rem; min-width:0; flex:1;">
                    ${gThumb ? `<div class="no-glossary" style="flex-shrink:0;">${gThumb}</div>` : ""}
                    <div style="min-width:0; flex:1;">
                      <strong>${esc(g.name)}</strong> <small class="muted-note">(${esc(g.weightKg)} kg)</small>
                      <div class="muted-note" style="font-size:0.74rem;">${esc(g.desc)}</div>
                    </div>
                  </div>
                  <span class="badge badge-ink">${esc(fmtPrice(g.costPo))}</span>
                </div>`;
            }).join("")}
          </div>
        </div>
      </div>`;
  }

  function renderCampanhaHtml(prof) {
    const camp = getCamp();
    const chapters = (camp && Array.isArray(camp.CHAPTERS)) ? camp.CHAPTERS : [];
    const q = norm(ui.query);

    const visible = [];
    let lockedCount = 0;
    chapters.forEach((ch) => {
      if (!isChapterUnlocked(ch, prof)) {
        lockedCount += 1;
        return;
      }
      if (!q || norm(`${ch.title} ${ch.summary} ${(ch.rules || []).join(" ")}`).includes(q)) {
        visible.push(ch);
      }
    });

    return `
      ${!isGm() && lockedCount > 0 ? `
        <div class="feature-card" style="border-left-color:var(--steel); margin-bottom:0.55rem;">
          <strong>Desabrochar Progressivo:</strong> ${lockedCount} capítulo(s) de regra ainda serão revelados conforme você evoluir ou desbloquear os respectivos sistemas na campanha.
        </div>` : ""}

      <div class="shelf-controls-row no-glossary">
        <input type="text" id="cdx-search" name="codexSearch" placeholder="Filtrar sistemas do aplicativo e da campanha..." value="${esc(ui.query)}">
      </div>
      <div style="display:flex; flex-direction:column; gap:0.6rem;">
        ${visible.length ? visible.map((ch) => {
          const bmBtn = makeBookmarkBtnHtml({
            id: `camp_${norm(ch.title)}`,
            tab: "campanha",
            badge: ch.tag || "Campanha",
            icon: ch.icon || "",
            title: ch.title,
            subtitle: ch.summary || "",
            body: (ch.rules || []).map((r) => `• ${r}`).join("\n")
          });
          return `
            <article class="feature-card" style="border-left-color:var(--arcane);">
              <div class="box-header" style="margin-bottom:0.2rem;">
                <div class="inline-controls" style="gap:0.25rem;">${bmBtn}<strong>${esc(ch.title)}</strong></div>
                <span class="badge badge-arcane">${esc(ch.tag || "Campanha")}</span>
              </div>
              <p class="muted-note" style="margin-bottom:0.3rem;">${esc(ch.summary)}</p>
              <ul style="margin:0; padding-left:1.15rem; font-size:0.81rem;">
                ${(ch.rules || []).map((r) => `<li style="margin-bottom:0.22rem;">${esc(r)}</li>`).join("")}
              </ul>
            </article>`;
        }).join("") : `<div class="muted-note">Nenhum capítulo encontrado para esta busca.</div>`}
      </div>`;
  }

  function renderCombateECriticosHtml() {
    const extra = getCamp();
    if (!extra || !Array.isArray(extra.TACTICAL_COMBAT_RULES)) {
      return `<div class="muted-note">Módulo de Regras Adicionais (Combate Tático &amp; Críticos Brutais) não carregado.</div>`;
    }

    const q = norm(ui.query);
    const tactical = (extra.TACTICAL_COMBAT_RULES || []).filter((r) =>
      !q || norm(`${r.name} ${r.cost} ${r.category} ${r.summary} ${r.detail}`).includes(q)
    );
    const stdRef = global.LIVRO_ALMA_MESTRE_REGRAS_DATA;
    const stdRaw = (stdRef && Array.isArray(stdRef.STANDARD_CONDITIONS))
      ? stdRef.STANDARD_CONDITIONS
      : ((global.LIVRO_ALMA_SHEET && Array.isArray(global.LIVRO_ALMA_SHEET.CONDITIONS_55E))
          ? global.LIVRO_ALMA_SHEET.CONDITIONS_55E.map((c) => ({ id: c.id, name: c.name, effect: c.hint || "", icon: "warning" }))
          : []);
    const allUnifiedConds = [];
    const seenCondNames = new Set();
    stdRaw.concat(extra.HUMANOID_CONDITIONS || []).forEach((c) => {
      const k = norm(c.name || c.id);
      if (!k || seenCondNames.has(k)) return;
      seenCondNames.add(k);
      allUnifiedConds.push({
        id: c.id || k,
        name: c.name || c.label || "Condição",
        effect: c.effect || c.desc || c.summary || "",
        cure: c.cure || c.tratamento || "",
        severity: c.severity || "",
        icon: c.icon || "warning"
      });
    });
    allUnifiedConds.sort((a, b) => String(a.name || "").localeCompare(String(b.name || ""), "pt-BR"));
    const conditions = allUnifiedConds.filter((c) =>
      !q || norm(`${c.name} ${c.severity} ${c.effect} ${c.cure}`).includes(q)
    );
    const neutrals = (extra.NEUTRAL_CRIT_EFFECTS || []).filter((n) =>
      !q || norm(`${n.name} ${n.summary}`).includes(q)
    );

    const dmgTypes = extra.BRUTAL_CRIT_DAMAGE_TYPES || [];
    const activeTable = typeof extra.getBrutalCritTable === "function"
      ? extra.getBrutalCritTable(ui.bcDamageType)
      : { id: "cortante", meta: { name: "Cortante", icon: "", group: "Físico" }, rows: [] };

    const d100Val = ui.bcLookupD100 !== "" ? Math.max(1, Math.min(100, parseInt(ui.bcLookupD100, 10) || 0)) : 0;
    const hitRow = d100Val > 0
      ? (activeTable.rows || []).find((row) => d100Val >= row.min && d100Val <= row.max) || null
      : null;
    const hitCondObj = hitRow && hitRow.condition
      ? allUnifiedConds.find((c) => norm(c.id) === norm(hitRow.condition) || norm(c.name) === norm(hitRow.condition)) || null
      : null;

    const optHum = isRuleOn("optCondicoesHumanoides");
    const optCrit = isRuleOn("optCriticosBrutais");
    const optRasp = isRuleOn("optAtaqueRaspao");
    const optR50 = isRuleOn("optRegra50");

    return `
      <div class="parchment-box no-glossary" style="margin-bottom:0.65rem;">
        <div class="box-header" style="margin-bottom:0.35rem;">
          <strong>Regras Ativas na Mesa</strong>
          <div class="tag-list">
            <span class="badge ${optR50 ? "badge-emerald" : "badge-ink"}">Regra 50%: ${optR50 ? "Ativa" : "Inativa"}</span>
            <span class="badge ${optRasp ? "badge-emerald" : "badge-ink"}">Raspão: ${optRasp ? "Ativo" : "Inativo"}</span>
            <span class="badge ${optHum ? "badge-emerald" : "badge-ink"}">Condições Expandidas: ${optHum ? "Ativas" : "Inativas"}</span>
            <span class="badge ${optCrit ? "badge-emerald" : "badge-ink"}">Críticos Brutais: ${optCrit ? "Ativos" : "Inativos"}</span>
          </div>
        </div>
        <div class="shelf-controls-row" style="margin-bottom:0;">
          <input type="text" id="cdx-search" name="codexSearch" placeholder="Filtrar ações táticas, condições ou efeitos..." value="${esc(ui.query)}">
        </div>
      </div>

      <!-- TABELAS d100 DE CRÍTICOS BRUTAIS -->
      <div class="parchment-box" style="border-color:var(--wax); margin-bottom:0.75rem;">
        <div class="la-split-bar no-glossary" style="margin-bottom:0.45rem;">
          <div class="la-bar-left" style="flex-direction:column; align-items:flex-start; gap:0.12rem;">
            <h3 style="margin:0;">Tabelas de Críticos Brutais</h3>
            <p class="muted-note" style="font-size:0.77rem; margin:0;">Em um 20 natural, escolha um Efeito Neutro ou role 1d100 na mesa e informe o valor abaixo para localizar o efeito.</p>
          </div>
          <div class="la-bar-right">
            <select id="cdx-bc-type" name="codexBrutalCritType" aria-label="Escolher tipo de dano">
              ${dmgTypes.map((t) => `<option value="${esc(t.id)}" ${t.id === activeTable.id ? "selected" : ""}>${esc(t.name)} (${esc(t.group)})</option>`).join("")}
            </select>
            <label for="cdx-bc-d100-inp" class="inline-field" style="font-size:0.78rem;">d100:
              <input type="number" id="cdx-bc-d100-inp" name="codexBrutalCritD100" min="1" max="100" value="${esc(ui.bcLookupD100)}" placeholder="1–100" style="width:74px; text-align:center;">
            </label>
            ${ui.bcLookupD100 !== "" ? `<button type="button" id="btn-cdx-clear-bc" class="btn btn-ink btn-sm" title="Limpar número">${ico("close", 13)}</button>` : ""}
          </div>
        </div>

        <div class="tag-list no-glossary" style="margin-bottom:0.5rem;">
          ${dmgTypes.map((t) => `
            <button type="button" class="btn btn-sm ${t.id === activeTable.id ? "btn-gold" : "btn-ink"}" data-cdx-pick-bc="${esc(t.id)}">
              ${esc(t.name)}
            </button>`).join("")}
        </div>

        ${hitRow ? `
          <div class="feature-card" style="border-left-color:var(--wax); background:rgba(143,29,36,0.1); margin-bottom:0.55rem;">
            <div class="box-header" style="margin-bottom:0.15rem;">
              <strong>${esc(hitRow.title)}</strong>
              <span class="badge badge-gold">d100 = ${d100Val} (${String(hitRow.min).padStart(2, "0")}–${String(hitRow.max).padStart(2, "0")})</span>
            </div>
            <p style="font-size:0.84rem; margin:0;">${esc(hitRow.effect)}</p>
            ${hitCondObj ? `<div class="muted-note" style="font-size:0.76rem; margin-top:0.2rem;">Condição associada: <strong>${esc(hitCondObj.name)}</strong> — ${esc(hitCondObj.effect || "")}</div>` : ""}
          </div>` : ""}

        <div style="display:flex; flex-direction:column; gap:0.28rem;">
          ${(activeTable.rows || []).map((row) => {
            const isHit = d100Val > 0 && d100Val >= row.min && d100Val <= row.max;
            const rangeTxt = `${String(row.min).padStart(2, "0")}–${String(row.max).padStart(2, "0")}`;
            return `
              <div class="vault-item" style="margin:0; align-items:flex-start; ${isHit ? "border-color:var(--wax); background:rgba(184,138,53,0.18);" : ""}">
                <div style="flex:1;">
                  <strong><span class="badge ${isHit ? "badge-wax" : "badge-ink"}" style="margin-right:0.35rem;">${esc(rangeTxt)}</span>${esc(row.title)}</strong>
                  <div class="muted-note" style="font-size:0.78rem; margin-top:0.12rem;">${esc(row.effect)}</div>
                </div>
                ${row.condition ? `<span class="badge badge-gold">${esc(row.condition.replace(/_/g, " "))}</span>` : ""}
              </div>`;
          }).join("")}
        </div>
      </div>

      <!-- EFEITOS CRÍTICOS NEUTROS -->
      <h3 style="margin:0.5rem 0 0.35rem;">Efeitos Críticos Neutros</h3>
      <div class="card-grid" style="margin-bottom:0.8rem;">
        ${neutrals.map((n) => `
          <article class="feature-card" style="border-left-color:var(--emerald);">
            <strong>${esc(n.name)}</strong>
            <p style="font-size:0.8rem; margin:0.2rem 0 0;">${esc(n.summary)}</p>
          </article>`).join("")}
      </div>

      <!-- CONDIÇÕES UNIFICADAS -->
      <h3 style="margin:0.5rem 0 0.35rem;">Condições</h3>
      <div class="card-grid" style="margin-bottom:0.8rem;">
        ${conditions.length ? conditions.map((c) => {
          const bmBtn = makeBookmarkBtnHtml({
            id: `cond_${c.id || norm(c.name)}`,
            tab: "combate",
            badge: "Condição",
            icon: "",
            title: c.name,
            body: `${c.effect || ""}${c.cure ? `\nCura/Remoção: ${c.cure}` : ""}`
          });
          return `
            <article class="feature-card" style="border-left-color:${c.severity === "crítica" ? "var(--wax)" : (c.severity === "alta" ? "#d97706" : "var(--steel)")};">
              <div class="spell-card-head">
                <div class="inline-controls" style="gap:0.25rem;">${bmBtn}<strong>${esc(c.name)}</strong></div>
                ${c.severity ? `<span class="badge ${c.severity === "crítica" ? "badge-wax" : (c.severity === "alta" ? "badge-gold" : "badge-steel")}">${esc(c.severity)}</span>` : ""}
              </div>
              <p style="font-size:0.8rem; margin:0.2rem 0;">${esc(c.effect)}</p>
              ${c.cure ? `<div class="muted-note" style="font-size:0.75rem;"><strong>Cura / Remoção:</strong> ${esc(c.cure)}</div>` : ""}
            </article>`;
        }).join("") : `<div class="muted-note">Nenhuma condição encontrada para esta busca.</div>`}
      </div>

      <!-- AÇÕES & REGRAS TÁTICAS -->
      <h3 style="margin:0.5rem 0 0.35rem;">Combate Tático &amp; Ações Opcionais</h3>
      <div class="card-grid">
        ${tactical.length ? tactical.map((r) => {
          const bmBtn = makeBookmarkBtnHtml({
            id: `tact_${norm(r.name)}`,
            tab: "combate",
            badge: r.cost || "Tática",
            icon: "",
            title: r.name,
            subtitle: r.category || "",
            body: r.detail || r.summary || ""
          });
          return `
            <article class="feature-card" style="border-left-color:var(--gold);">
              <div class="spell-card-head">
                <div class="inline-controls" style="gap:0.25rem;">${bmBtn}<strong>${esc(r.name)}</strong></div>
                <span class="badge badge-ink">${esc(r.cost)}</span>
              </div>
              <div class="muted-note" style="font-size:0.73rem;">${esc(r.category)}</div>
              <p style="font-size:0.8rem; margin:0.2rem 0 0;">${esc(r.detail)}</p>
            </article>`;
        }).join("") : `<div class="muted-note">Nenhuma ação tática encontrada para esta busca.</div>`}
      </div>`;
  }

  /* --------------------------------------------------------------------------
     4. SUB-RENDERIZADORES — PARTE B (MATERIAIS UNIFICADOS, EQUIPAMENTOS & ACERVO)
     -------------------------------------------------------------------------- */
  function buildUnifiedMaterialsCatalog(prof) {
    const entries = [];
    let hiddenForgeCount = 0;

    // 1. Materiais de Forja (68 materiais com respeito a Zero-Spoiler)
    const matApi = getMats();
    if (matApi) {
      const access = typeof matApi.getAccessibleMaterialsForPlayer === "function"
        ? matApi.getAccessibleMaterialsForPlayer(prof, { context: "codex", gmUnlocked: isGm() })
        : { visible: matApi.LIST || [], hiddenCount: 0 };
      hiddenForgeCount = Number(access.hiddenCount) || 0;
      (access.visible || []).forEach((m) => {
        entries.push({
          cat: "forja",
          catLabel: "Forja",
          id: `forja_${m.id || norm(m.name)}`,
          name: m.name,
          family: m.family || "",
          tier: m.tier || "",
          borderColor: (m.palette && m.palette.base) || "var(--gold)",
          searchText: `${m.name} ${m.family || ""} Tier ${m.tier || ""} ${m.shortDesc || ""} ${m.description || ""} ${(m.effects || []).map((e) => `${e.scope} ${e.text}`).join(" ")}`,
          raw: m
        });
      });
    }

    // 2. Orbes de Essência (5 Raridades + 13 Essências)
    const eco = getEconomy();
    if (eco) {
      const orbOrder = Array.isArray(eco.ORB_ORDER) ? eco.ORB_ORDER : [];
      const orbMeta = eco.ORB_META || {};
      orbOrder.forEach((rid) => {
        const meta = orbMeta[rid];
        if (!meta) return;
        entries.push({
          cat: "orbes",
          catLabel: "Orbes",
          orbKind: "rarity",
          id: `orb_rar_${rid}`,
          name: meta.name || `Orbe ${rid}`,
          borderColor: "var(--arcane)",
          searchText: `orbe essencia raridade ${meta.name || ""} ${meta.rarity || ""} ${meta.tier || ""} ${meta.refPo || ""}`,
          raw: meta
        });
      });

      const catOrder = Array.isArray(eco.ORB_CATEGORY_ORDER) ? eco.ORB_CATEGORY_ORDER : [];
      const catMeta = eco.ORB_CATEGORIES || {};
      catOrder.forEach((cid) => {
        const c = catMeta[cid];
        if (!c) return;
        entries.push({
          cat: "orbes",
          catLabel: "Orbes",
          orbKind: "essence",
          id: `orb_cat_${cid}`,
          name: `Orbe — ${c.label || c.short || cid}`,
          borderColor: "var(--arcane)",
          searchText: `orbe essencia categoria ${c.label || ""} ${c.short || ""} ${c.desc || ""} ${c.d12 || ""}`,
          raw: c
        });
      });
    }

    // 3. Ramos Herbais (Herbalismo — respeita Zero-Spoiler do Ramo Marrom)
    const herbApi = getHerbalismo();
    if (herbApi) {
      const prereq = getPrereq();
      const canBrown = isGm() || Boolean(prereq && typeof prereq.canUseBrownBranch === "function" && prereq.canUseBrownBranch(prof));
      const branches = typeof herbApi.getVisibleHerbBranches === "function"
        ? herbApi.getVisibleHerbBranches(prof, isGm())
        : (Array.isArray(herbApi.HERB_BRANCHES) ? herbApi.HERB_BRANCHES.filter((b) => canBrown || (!b.exclusive && b.buyable !== false)) : []);
      branches.forEach((b) => {
        entries.push({
          cat: "ramos",
          catLabel: "Herbalismo",
          id: `ramo_${b.id || norm(b.name)}`,
          name: b.name,
          borderColor: b.color || "var(--emerald)",
          searchText: `ramo herbalismo erva ${b.name || ""} ${b.desc || ""}`,
          raw: b
        });
      });
    }

    // 4. Ingredientes Especiais de Venenos (60 ingredientes)
    const venApi = getVenenos();
    if (venApi && Array.isArray(venApi.SPECIAL_INGREDIENTS)) {
      venApi.SPECIAL_INGREDIENTS.forEach((ing) => {
        entries.push({
          cat: "venenos",
          catLabel: "Venenos",
          id: `ven_ing_${ing.id || norm(ing.name)}`,
          name: ing.name,
          borderColor: "#4d7c0f",
          searchText: `veneno ingrediente extracao ${ing.name || ""} ${ing.source || ""} ${ing.crHint || ""} ${(ing.creatures || []).join(" ")} ${ing.desc || ""}`,
          raw: ing
        });
      });
    }

    // 5. Pólvoras Unificadas (Armas de Fogo + Bombas, sem duplicatas)
    const regApi = getRegras();
    const bombApi = getBombas();
    const gpList = (regApi && Array.isArray(regApi.GUNPOWDER_DB)) ? regApi.GUNPOWDER_DB : [];
    const bpList = (bombApi && Array.isArray(bombApi.BOMB_POWDERS)) ? bombApi.BOMB_POWDERS : [];
    const bpByNormId = {};
    bpList.forEach((bp) => {
      const k = norm(bp.id || bp.name);
      bpByNormId[k] = bp;
      if (k === "poderosa") bpByNormId["potente"] = bp;
    });
    const usedBombIds = new Set();
    gpList.forEach((gp) => {
      const k = norm(gp.id || gp.name);
      const matchBp = bpByNormId[k] || bpByNormId[norm((gp.name || "").replace(/^polvora\s+/i, ""))] || null;
      if (matchBp) usedBombIds.add(norm(matchBp.id || matchBp.name));
      entries.push({
        cat: "polvoras",
        catLabel: "Pólvoras",
        id: `polv_${gp.id || k}`,
        name: gp.name,
        borderColor: "var(--wax)",
        searchText: `polvora bomba arma de fogo ${gp.name || ""} ${gp.summary || ""} ${matchBp ? matchBp.effect || "" : ""}`,
        raw: Object.assign({}, gp, { bombEffect: matchBp ? matchBp.effect : "" })
      });
    });
    bpList.forEach((bp) => {
      const k = norm(bp.id || bp.name);
      if (usedBombIds.has(k)) return;
      entries.push({
        cat: "polvoras",
        catLabel: "Pólvoras",
        id: `polv_b_${bp.id || k}`,
        name: bp.name,
        borderColor: "var(--wax)",
        searchText: `polvora bomba ${bp.name || ""} ${bp.effect || ""}`,
        raw: { id: bp.id, name: bp.name, bombEffect: bp.effect || "" }
      });
    });

    // 6. Temperos Metamágicos da Cozinha
    const cozApi = getCozinha();
    if (cozApi && Array.isArray(cozApi.METAMAGIC_SPICES)) {
      cozApi.METAMAGIC_SPICES.forEach((sp) => {
        entries.push({
          cat: "cozinha",
          catLabel: "Cozinha",
          id: `coz_sp_${sp.id || norm(sp.name)}`,
          name: sp.name,
          borderColor: "#d97706",
          searchText: `tempero cozinha metamagico ${sp.name || ""} ${sp.ingredients || ""} ${sp.effect || ""}`,
          raw: sp
        });
      });
    }

    // 7. Insumos do Cervejeiro (Frutas & Despensa)
    const cervApi = getCervejeiro();
    if (cervApi && Array.isArray(cervApi.PANTRY_LIST)) {
      cervApi.PANTRY_LIST.forEach((item) => {
        entries.push({
          cat: "cervejeiro",
          catLabel: "Cervejeiro",
          id: `cerv_${item.id || norm(item.name)}`,
          name: item.name,
          borderColor: "#b45309",
          searchText: `cervejeiro insumo fruta despensa bebida ${item.name || ""} ${item.kind || ""} ${item.desc || ""}`,
          raw: item
        });
      });
    }

    // 8. Materiais de Extração & Manutenção (Campanha + Óleo de Linhaça)
    const oil = regApi && regApi.OIL_ITEM ? regApi.OIL_ITEM : null;
    if (oil) {
      entries.push({
        cat: "extracao",
        catLabel: "Extração",
        id: `ext_${oil.id || "oleo_linhaca"}`,
        name: oil.name,
        borderColor: "var(--steel)",
        searchText: `oleo linhaca manutencao forja dureza ${oil.name || ""} ${oil.description || ""}`,
        raw: {
          id: oil.id,
          name: oil.name,
          valuePo: oil.costPo,
          desc: oil.description || "",
          source: "Manutenção de Equipamentos"
        }
      });
    }
    const mundApi = getMundanos();
    const allMund = (mundApi && typeof mundApi.getAll === "function") ? mundApi.getAll() : [];
    allMund.forEach((it) => {
      if (it && it.group === "Material de Extração") {
        entries.push({
          cat: "extracao",
          catLabel: "Extração",
          id: `ext_${it.id || norm(it.name)}`,
          name: it.name,
          borderColor: "var(--steel)",
          searchText: `extracao campanha material ${it.name || ""} ${it.rarity || ""} ${it.source || ""} ${it.desc || ""}`,
          raw: it
        });
      }
    });

    return { entries, hiddenForgeCount };
  }

  function renderUnifiedMaterialCard(entry) {
    const r = entry.raw || {};

    if (entry.cat === "forja") {
      const m = r;
      const effTxt = (m.effects || []).map((ef) => `${ef.scope}: ${ef.text}`).join("\n");
      const thumb = renderThumb({ name: m.name, subType: "raw_material", materialId: m.id, desc: m.shortDesc || m.description || "" }, { size: 40 });
      const bmBtn = makeBookmarkBtnHtml({
        id: `mat_${m.id || norm(m.name)}`,
        tab: "materiais",
        badge: `Forja • Tier ${m.tier} ${fmtMod(m.bonus)}`,
        icon: "",
        title: m.name,
        subtitle: `${m.family} • Dureza ${m.hardness} • ${m.costMult}× PDE`,
        body: `${m.description || m.shortDesc || ""}${effTxt ? `\n${effTxt}` : ""}`
      });
      return `
        <article class="feature-card" style="border-left-color:${esc(entry.borderColor)};">
          <div style="display:flex; gap:0.5rem; align-items:flex-start;">
            ${thumb}
            <div style="flex:1; min-width:0;">
              <div class="spell-card-head">
                <div class="inline-controls" style="gap:0.25rem;">${bmBtn}<strong>${esc(m.name)}</strong></div>
                <span class="tier-ribbon tier-${esc(m.tier)}">T${esc(m.tier)} ${fmtMod(m.bonus)}</span>
              </div>
              <div class="tag-list">
                <span class="tag-chip">${esc(m.family)}</span>
                <span class="tag-chip">Dureza: ${esc(m.hardness)}</span>
                <span class="tag-chip">${esc(m.costMult)}× PDE</span>
                ${m.isLiving ? `<span class="badge badge-emerald">Vivo</span>` : ""}
              </div>
              <p style="font-size:0.79rem;">${esc(m.description || m.shortDesc)}</p>
              <div style="font-size:0.76rem; margin-top:0.2rem;">
                ${(m.effects || []).map((ef) => `<div><strong>${esc(ef.scope)}:</strong> ${esc(ef.text)}</div>`).join("")}
              </div>
            </div>
          </div>
        </article>`;
    }

    if (entry.cat === "orbes") {
      if (entry.orbKind === "rarity") {
        const bmBtn = makeBookmarkBtnHtml({
          id: entry.id,
          tab: "materiais",
          badge: `Orbe • ${r.rarity || "Essência"}`,
          title: entry.name,
          subtitle: `Grau ${r.tier || "—"} • Ref. ${fmtPrice(r.refPo || 0)}`,
          body: `Orbe de Essência de raridade ${r.rarity || ""}. Usado na Oficina para encantamento (1× em vez de 3× o custo em moedas) e evolução de equipamentos.`
        });
        return `
          <article class="feature-card" style="border-left-color:var(--arcane);">
            <div class="spell-card-head">
              <div class="inline-controls" style="gap:0.25rem;">${bmBtn}<strong>${esc(entry.name)}</strong></div>
              <span class="badge ${esc(r.badgeClass || "badge-arcane")}">${esc(r.rarity || "Orbe")}</span>
            </div>
            <div class="tag-list">
              <span class="tag-chip">Orbe de Essência</span>
              ${r.tier ? `<span class="tag-chip">Escala ${esc(r.tier)}</span>` : ""}
              ${r.refPo ? `<span class="badge badge-gold">${esc(fmtPrice(r.refPo))}</span>` : ""}
            </div>
            <p style="font-size:0.79rem;">Catalisador arcano de raridade <strong>${esc(r.rarity || "")}</strong> usado para encantamentos na Oficina e aprimoramentos de itens mágicos.</p>
          </article>`;
      }
      const bmBtn = makeBookmarkBtnHtml({
        id: entry.id,
        tab: "materiais",
        badge: "Essência de Orbe",
        title: entry.name,
        subtitle: r.d12 ? `Tabela d12: ${r.d12}` : "Essência Universal",
        body: r.desc || ""
      });
      return `
        <article class="feature-card" style="border-left-color:var(--arcane);">
          <div class="spell-card-head">
            <div class="inline-controls" style="gap:0.25rem;">${bmBtn}<strong>${esc(entry.name)}</strong></div>
            <span class="badge badge-arcane">${r.d12 ? `d12: ${esc(r.d12)}` : "Universal"}</span>
          </div>
          <div class="tag-list">
            <span class="tag-chip">Orbe de Essência</span>
            ${r.requiresMetalTier ? `<span class="tag-chip">Requer Liga Superior</span>` : ""}
          </div>
          <p style="font-size:0.79rem;">${esc(r.desc || "")}</p>
        </article>`;
    }

    if (entry.cat === "ramos") {
      const d20Txt = (r.d20Min && r.d20Max) ? (r.d20Min === r.d20Max ? `d20: ${r.d20Min}` : `d20: ${r.d20Min}–${r.d20Max}`) : "";
      const bmBtn = makeBookmarkBtnHtml({
        id: entry.id,
        tab: "materiais",
        badge: "Herbalismo",
        title: entry.name,
        subtitle: [d20Txt, r.pricePo ? fmtPrice(r.pricePo) : ""].filter(Boolean).join(" • "),
        body: r.desc || ""
      });
      return `
        <article class="feature-card" style="border-left-color:${esc(entry.borderColor)};">
          <div class="spell-card-head">
            <div class="inline-controls" style="gap:0.25rem;">${bmBtn}<strong>${esc(entry.name)}</strong></div>
            <span class="badge badge-emerald">Herbalismo</span>
          </div>
          <div class="tag-list">
            ${d20Txt ? `<span class="tag-chip">${esc(d20Txt)}</span>` : ""}
            ${r.pricePo ? `<span class="badge badge-gold">${esc(fmtPrice(r.pricePo))}</span>` : ""}
            ${r.wildcard ? `<span class="badge badge-arcane">Coringa</span>` : ""}
          </div>
          <p style="font-size:0.79rem;">${esc(r.desc || "")}</p>
        </article>`;
    }

    if (entry.cat === "venenos") {
      const bmBtn = makeBookmarkBtnHtml({
        id: entry.id,
        tab: "materiais",
        badge: "Venenos",
        title: entry.name,
        subtitle: [r.source || "", r.crHint ? `ND ${r.crHint}` : "", r.costPo != null ? fmtPrice(r.costPo) : ""].filter(Boolean).join(" • "),
        body: `${r.desc || ""}${Array.isArray(r.creatures) && r.creatures.length ? `\nCriaturas: ${r.creatures.join(", ")}` : ""}`
      });
      return `
        <article class="feature-card" style="border-left-color:#4d7c0f;">
          <div class="spell-card-head">
            <div class="inline-controls" style="gap:0.25rem;">${bmBtn}<strong>${esc(entry.name)}</strong></div>
            ${r.costPo != null ? `<span class="badge badge-gold">${esc(fmtPrice(r.costPo))}</span>` : `<span class="badge badge-ink">Venenos</span>`}
          </div>
          <div class="tag-list">
            <span class="tag-chip">Ingrediente de Veneno</span>
            ${r.source ? `<span class="tag-chip">${esc(r.source)}</span>` : ""}
            ${r.crHint ? `<span class="tag-chip">ND ${esc(r.crHint)}</span>` : ""}
          </div>
          <p style="font-size:0.79rem;">${esc(r.desc || "")}</p>
          ${(Array.isArray(r.creatures) && r.creatures.length) ? `<div class="muted-note" style="font-size:0.74rem; margin-top:0.15rem;"><strong>Extração:</strong> ${esc(r.creatures.join(", "))}</div>` : ""}
        </article>`;
    }

    if (entry.cat === "polvoras") {
      const bmBtn = makeBookmarkBtnHtml({
        id: entry.id,
        tab: "materiais",
        badge: "Pólvoras",
        title: entry.name,
        subtitle: r.costPo10 != null ? `${fmtPrice(r.costPo10)} / 10 cargas` : "Pólvora de Bancada",
        body: [r.summary ? `Armas de Fogo: ${r.summary}` : "", r.bombEffect ? `Bombas: ${r.bombEffect}` : ""].filter(Boolean).join("\n")
      });
      return `
        <article class="feature-card" style="border-left-color:var(--wax);">
          <div class="spell-card-head">
            <div class="inline-controls" style="gap:0.25rem;">${bmBtn}<strong>${esc(entry.name)}</strong></div>
            ${r.costPo10 != null ? `<span class="badge badge-gold">${esc(fmtPrice(r.costPo10))} / 10</span>` : `<span class="badge badge-wax">Pólvora</span>`}
          </div>
          <div class="tag-list">
            <span class="tag-chip">Armas de Fogo &amp; Bombas</span>
            ${r.atkBonus ? `<span class="tag-chip">Ataque ${fmtMod(r.atkBonus)}</span>` : ""}
            ${r.extraDmgDice ? `<span class="tag-chip">+${esc(r.extraDmgDice)} dano</span>` : ""}
            ${r.silent ? `<span class="badge badge-steel">Silenciosa</span>` : ""}
            ${r.underwater ? `<span class="badge badge-steel">Subaquática</span>` : ""}
          </div>
          ${r.summary ? `<p style="font-size:0.79rem; margin:0.15rem 0;"><strong>Armas de Fogo:</strong> ${esc(r.summary)}</p>` : ""}
          ${r.bombEffect ? `<p style="font-size:0.79rem; margin:0.15rem 0 0;"><strong>Bombas:</strong> ${esc(r.bombEffect)}</p>` : ""}
        </article>`;
    }

    if (entry.cat === "cozinha") {
      const bmBtn = makeBookmarkBtnHtml({
        id: entry.id,
        tab: "materiais",
        badge: "Cozinha",
        title: entry.name,
        subtitle: `CD ${r.craftDC || "—"} • ${r.ingredients || ""}`,
        body: r.effect || ""
      });
      return `
        <article class="feature-card" style="border-left-color:#d97706;">
          <div class="spell-card-head">
            <div class="inline-controls" style="gap:0.25rem;">${bmBtn}<strong>${esc(entry.name)}</strong></div>
            ${r.craftDC ? `<span class="badge badge-gold">CD ${esc(r.craftDC)}</span>` : `<span class="badge badge-gold">Cozinha</span>`}
          </div>
          <div class="tag-list">
            <span class="tag-chip">Tempero Metamágico</span>
            ${r.d12 ? `<span class="tag-chip">d12: ${esc(r.d12)}</span>` : ""}
          </div>
          ${r.ingredients ? `<div class="muted-note" style="font-size:0.75rem; margin-bottom:0.15rem;"><strong>Ingredientes:</strong> ${esc(r.ingredients)}</div>` : ""}
          <p style="font-size:0.79rem;">${esc(r.effect || "")}</p>
        </article>`;
    }

    if (entry.cat === "cervejeiro") {
      const kindLabel = r.kind === "fruit" ? "Fruta" : "Insumo Comum";
      const bmBtn = makeBookmarkBtnHtml({
        id: entry.id,
        tab: "materiais",
        badge: `Cervejeiro • ${kindLabel}`,
        title: entry.name,
        subtitle: r.costPo != null ? fmtPrice(r.costPo) : "",
        body: r.desc || ""
      });
      return `
        <article class="feature-card" style="border-left-color:#b45309;">
          <div class="spell-card-head">
            <div class="inline-controls" style="gap:0.25rem;">${bmBtn}<strong>${esc(entry.name)}</strong></div>
            ${r.costPo != null ? `<span class="badge badge-gold">${esc(fmtPrice(r.costPo))}</span>` : `<span class="badge badge-ink">Cervejeiro</span>`}
          </div>
          <div class="tag-list">
            <span class="tag-chip">Cervejeiro</span>
            <span class="tag-chip">${esc(kindLabel)}</span>
          </div>
          <p style="font-size:0.79rem;">${esc(r.desc || "")}</p>
        </article>`;
    }

    // extracao
    const thumb = renderThumb({ name: entry.name, subType: "raw_material", desc: r.desc || "" }, { size: 38 });
    const bmBtn = makeBookmarkBtnHtml({
      id: entry.id,
      tab: "materiais",
      badge: r.rarity ? `Extração • ${r.rarity}` : "Extração",
      title: entry.name,
      subtitle: [r.valuePo != null ? fmtPrice(r.valuePo) : "", r.weightKg != null ? `${r.weightKg} kg` : "", r.source || ""].filter(Boolean).join(" • "),
      body: r.desc || ""
    });
    return `
      <article class="feature-card" style="border-left-color:var(--steel);">
        <div style="display:flex; gap:0.5rem; align-items:flex-start;">
          ${thumb}
          <div style="flex:1; min-width:0;">
            <div class="spell-card-head">
              <div class="inline-controls" style="gap:0.25rem;">${bmBtn}<strong>${esc(entry.name)}</strong></div>
              ${r.valuePo != null ? `<span class="badge badge-gold">${esc(fmtPrice(r.valuePo))}</span>` : ""}
            </div>
            <div class="tag-list">
              <span class="tag-chip">Material de Extração</span>
              ${r.rarity ? `<span class="badge badge-steel">${esc(r.rarity)}</span>` : ""}
              ${r.weightKg != null ? `<span class="tag-chip">${esc(r.weightKg)} kg</span>` : ""}
            </div>
            <p style="font-size:0.79rem;">${esc(r.desc || "")}</p>
            ${r.source ? `<div class="muted-note" style="font-size:0.73rem; margin-top:0.15rem;">${esc(r.source)}</div>` : ""}
          </div>
        </div>
      </article>`;
  }

  function renderMateriaisHtml(prof) {
    const { entries, hiddenForgeCount } = buildUnifiedMaterialsCatalog(prof);
    const q = norm(ui.query);

    const list = entries.filter((entry) => {
      if (ui.matCategory !== "all" && entry.cat !== ui.matCategory) return false;
      if (entry.cat === "forja") {
        if (ui.matFamily !== "all" && entry.family !== ui.matFamily) return false;
        if (ui.matTier !== "all" && entry.tier !== ui.matTier) return false;
      }
      if (q && !norm(entry.searchText).includes(q)) return false;
      return true;
    });

    queueProgressiveMount({
      selector: "#cdx-materiais-grid",
      items: list,
      batchSize: CODEX_BATCH_SIZE,
      emptyHtml: `<div class="muted-note" style="grid-column:1/-1;">Nenhum material ou insumo encontrado para estes filtros.</div>`,
      renderItemHtml: renderUnifiedMaterialCard
    });

    const catButtons = [
      { id: "all",        label: "Todos" },
      { id: "forja",      label: "Forja" },
      { id: "orbes",      label: "Orbes" },
      { id: "ramos",      label: "Ramos" },
      { id: "venenos",    label: "Venenos" },
      { id: "polvoras",   label: "Pólvoras" },
      { id: "cozinha",    label: "Cozinha" },
      { id: "cervejeiro", label: "Cervejeiro" },
      { id: "extracao",   label: "Extração" }
    ];
    const showForgeSelects = ui.matCategory === "all" || ui.matCategory === "forja";

    return `
      ${!isGm() && hiddenForgeCount > 0 && showForgeSelects ? `
        <div class="feature-card no-glossary" style="border-left-color:var(--steel); margin-bottom:0.55rem;">
          <strong>Modo Zero-Spoiler Ativo:</strong> ligas exóticas de Forja ainda não descobertas permanecem ocultas (${hiddenForgeCount} a revelar na campanha).
        </div>` : ""}

      <div class="segmented wrap no-glossary" style="margin-bottom:0.5rem;">
        ${catButtons.map((cb) => `<button type="button" class="seg-btn ${ui.matCategory === cb.id ? "active" : ""}" data-cdx-matcat="${cb.id}">${cb.label}</button>`).join("")}
      </div>

      <div class="la-filter-strip no-glossary">
        <div class="la-bar-left">
          <input type="text" id="cdx-search" name="codexSearch" placeholder="Filtrar materiais, orbes, ramos, pólvoras e ingredientes..." value="${esc(ui.query)}">
          ${showForgeSelects ? `
            <select id="cdx-mat-fam" name="codexMatFamily" aria-label="Filtrar família de forja">
              <option value="all">Todas Famílias</option>
              <option value="Metal" ${ui.matFamily === "Metal" ? "selected" : ""}>Metal</option>
              <option value="Vegetal" ${ui.matFamily === "Vegetal" ? "selected" : ""}>Vegetal</option>
              <option value="Geológico" ${ui.matFamily === "Geológico" ? "selected" : ""}>Geológico</option>
              <option value="Orgânico" ${ui.matFamily === "Orgânico" ? "selected" : ""}>Orgânico</option>
            </select>
            <select id="cdx-mat-tier" name="codexMatTier" aria-label="Filtrar tier de forja">
              <option value="all">Todos Tiers</option>
              ${["D", "C", "B", "A", "S", "SS", "SA"].map((t) => `<option value="${t}" ${ui.matTier === t ? "selected" : ""}>Tier ${t}</option>`).join("")}
            </select>` : ""}
        </div>
        <div class="la-bar-right">
          <span class="badge badge-ink">${list.length} item(ns)</span>
        </div>
      </div>

      <div id="cdx-materiais-grid" class="card-grid"></div>`;
  }

  function renderEquipamentosHtml() {
    const armApi = getArmas();
    const rawAll = (armApi && typeof armApi.getAll === "function") ? armApi.getAll() : [];
    const all = rawAll.filter((w) => {
      const grp = norm(w && w.group);
      return grp !== "material de extracao" && grp !== "material" && grp !== "materiais" && grp !== "orbe" && grp !== "orbes";
    });
    const groups = Array.from(new Set(all.map((w) => w.group).filter(Boolean))).sort();
    const q = norm(ui.query);

    const list = all.filter((w) => {
      if (ui.equipGroup !== "all" && w.group !== ui.equipGroup) return false;
      if (q && !norm(`${w.name} ${w.group} ${w.baseMastery || ""} ${(w.properties || []).join(" ")}`).includes(q)) return false;
      return true;
    });

    queueProgressiveMount({
      selector: "#cdx-equip-grid",
      items: list,
      batchSize: CODEX_BATCH_SIZE,
      emptyHtml: `<div class="muted-note" style="grid-column:1/-1;">Nenhum equipamento encontrado para estes filtros.</div>`,
      renderItemHtml: (w) => {
        const price = w.costPo != null ? w.costPo : (w.pricePo || 0);
        const thumb = renderThumb(w, { def: w, size: 42 });
        const bmBtn = makeBookmarkBtnHtml({
          id: `eq_${w.id || norm(w.name)}`,
          tab: "equipamentos",
          badge: `${w.group || "Equip."} • ${fmtPrice(price)}`,
          icon: "",
          title: w.name,
          subtitle: [
            w.damageDie ? `${w.damageDie} ${w.damageType || ""}`.trim() : "",
            w.baseAC ? `CA ${w.baseAC}` : "",
            w.acBonus ? `+${w.acBonus} CA` : "",
            `${w.weightKg || 1} kg`
          ].filter(Boolean).join(" • "),
          body: [
            w.baseMastery ? `Maestria: ${w.baseMastery}` : "",
            w.properties && w.properties.length ? `Propriedades: ${w.properties.join(", ")}` : ""
          ].filter(Boolean).join("\n")
        });
        return `
          <article class="feature-card" style="border-left-color:var(--wax);">
            <div style="display:flex; gap:0.5rem; align-items:flex-start;">
              ${thumb}
              <div style="flex:1; min-width:0;">
                <div class="spell-card-head">
                  <div class="inline-controls" style="gap:0.25rem;">${bmBtn}<strong>${esc(w.name)}</strong></div>
                  <span class="badge badge-gold">${esc(fmtPrice(price))}</span>
                </div>
                <div class="tag-list">
                  <span class="tag-chip">${esc(w.group || "Equip.")}</span>
                  ${w.damageDie ? `<span class="badge badge-wax">${esc(w.damageDie)} ${esc(w.damageType || "")}</span>` : ""}
                  ${w.baseAC ? `<span class="badge badge-steel">CA ${esc(w.baseAC)}</span>` : ""}
                  ${w.acBonus ? `<span class="badge badge-steel">+${esc(w.acBonus)} CA</span>` : ""}
                  <span class="tag-chip">${esc(w.weightKg || 1)} kg</span>
                </div>
                ${w.baseMastery ? `<div class="muted-note" style="font-size:0.76rem;"><strong>Maestria:</strong> ${esc(w.baseMastery)}</div>` : ""}
                ${(w.properties && w.properties.length) ? `<div class="muted-note" style="font-size:0.75rem;">Propriedades: ${esc(w.properties.join(", "))}</div>` : ""}
              </div>
            </div>
          </article>`;
      }
    });

    return `
      <div class="la-filter-strip no-glossary">
        <div class="la-bar-left">
          <input type="text" id="cdx-search" name="codexSearch" placeholder="Filtrar armas, armas de fogo, armaduras, escudos e focos..." value="${esc(ui.query)}">
          <select id="cdx-eq-grp" name="codexEquipGroup" aria-label="Filtrar grupo de equipamento">
            <option value="all">Todos Grupos</option>
            ${groups.map((g) => `<option value="${esc(g)}" ${ui.equipGroup === g ? "selected" : ""}>${esc(g)}</option>`).join("")}
          </select>
        </div>
        <div class="la-bar-right">
          <span class="badge badge-ink">${list.length} item(ns)</span>
        </div>
      </div>

      <div id="cdx-equip-grid" class="card-grid"></div>`;
  }

  function renderConsultasHtml() {
    const q = norm(ui.query);
    const spellsApi = getSpells();
    const featsApi = getFeats();
    const regApi = getRegras();
    const spApi = getSpecies();

    const allSp = (spellsApi && (typeof spellsApi.getAll === "function" ? spellsApi.getAll() : spellsApi.LIST)) || [];
    const allF = getAllFeatsList();
    const allSpecies = getAllSpeciesList();
    const allOrigins = getAllOriginsList();

    let countLabel = "";

    if (ui.consultaMode === "magias") {
      const filtered = allSp.filter((s) => {
        const lvl = Number(s.l != null ? s.l : s.level) || 0;
        if (ui.spellCircle !== "all" && String(lvl) !== String(ui.spellCircle)) return false;
        if (q && !norm(`${s.n || s.name} ${s.en || ""} ${s.s || ""} ${s.desc || ""}`).includes(q)) return false;
        return true;
      });
      countLabel = `${filtered.length} magia(s)`;

      queueProgressiveMount({
        selector: "#cdx-consultas-grid",
        items: filtered,
        batchSize: CODEX_BATCH_SIZE,
        emptyHtml: `<div class="muted-note" style="grid-column:1/-1;">Nenhuma magia encontrada para este filtro.</div>`,
        renderItemHtml: (s) => {
          const lvl = Number(s.l != null ? s.l : s.level) || 0;
          const nm = s.n || s.name || "Magia";
          const bmBtn = makeBookmarkBtnHtml({
            id: `sp_${s.id || norm(nm)}`,
            tab: "consultas",
            badge: lvl === 0 ? "Truque" : `${lvl}º Círc.`,
            icon: lvl === 0 ? "" : "",
            title: nm,
            subtitle: [s.s || "", s.t || "", s.r || "", s.conc ? "Concentração" : "", s.rit ? "Ritual" : ""].filter(Boolean).join(" • "),
            body: `${s.desc || ""}${s.up ? `\nEm círculos superiores: ${s.up}` : ""}`
          });
          return `
            <article class="spell-card" style="border-left-color:var(--arcane);">
              <div class="spell-card-head">
                <div class="inline-controls" style="gap:0.25rem;">${bmBtn}<strong>${lvl === 0 ? "" : ""} ${esc(nm)}</strong></div>
                <span class="badge badge-arcane">${lvl === 0 ? "Truque" : `${lvl}º Círc.`}</span>
              </div>
              <div class="tag-list">
                <span class="tag-chip">${esc(s.s || "")}</span>
                <span class="tag-chip">${esc(s.t || "")}</span>
                <span class="tag-chip">${esc(s.r || "")}</span>
                ${s.conc ? `<span class="badge badge-gold">Conc.</span>` : ""}
                ${s.rit ? `<span class="badge badge-steel">Ritual</span>` : ""}
              </div>
              <p style="font-size:0.79rem;">${esc(s.desc || "")}</p>
              ${s.up ? `<div class="muted-note" style="font-size:0.74rem;"><strong>Em círculos superiores:</strong> ${esc(s.up)}</div>` : ""}
            </article>`;
        }
      });
    } else if (ui.consultaMode === "talentos") {
      const filtered = allF.filter((f) => {
        if (ui.featCategory !== "all" && norm(f.category) !== ui.featCategory) return false;
        if (q && !norm(`${f.name} ${f.enName || ""} ${f.category} ${f.source || ""} ${getFeatPrereqLabel(f)} ${f.summary || ""} ${(f.benefits || []).join(" ")}`).includes(q)) return false;
        return true;
      });
      countLabel = `${filtered.length} talento(s)`;

      queueProgressiveMount({
        selector: "#cdx-consultas-grid",
        items: filtered,
        batchSize: CODEX_BATCH_SIZE,
        emptyHtml: `<div class="muted-note" style="grid-column:1/-1;">Nenhum talento encontrado para este filtro.</div>`,
        renderItemHtml: (f) => {
          const catMeta = (featsApi && featsApi.CATEGORIES && featsApi.CATEGORIES[f.category]) || { icon: "", label: f.category || "geral", badgeClass: "badge-ink" };
          const prereqTxt = getFeatPrereqLabel(f);
          const bmBtn = makeBookmarkBtnHtml({
            id: `ft_${f.id || norm(f.name)}`,
            tab: "consultas",
            badge: catMeta.label,
            icon: catMeta.icon || "",
            title: f.name,
            subtitle: prereqTxt ? `Prérreq.: ${prereqTxt}` : "",
            body: `${f.summary || f.desc || ""}${Array.isArray(f.benefits) && f.benefits.length ? `\n• ${f.benefits.join("\n• ")}` : ""}`
          });
          return `
            <article class="feat-card" style="border-left-color:var(--gold);">
              <div class="spell-card-head">
                <div class="inline-controls" style="gap:0.25rem;">${bmBtn}<strong>${esc(f.name)}</strong></div>
                <span class="badge ${catMeta.badgeClass}">${esc(catMeta.label)}</span>
              </div>
              ${prereqTxt ? `<div class="muted-note" style="font-size:0.73rem;">Prérreq.: <strong>${esc(prereqTxt)}</strong></div>` : ""}
              <p style="font-size:0.8rem; margin:0.2rem 0;">${esc(f.summary || f.desc || "")}</p>
              ${(Array.isArray(f.benefits) && f.benefits.length) ? `
                <ul style="margin:0.2rem 0 0; padding-left:1.05rem; font-size:0.76rem;">
                  ${f.benefits.map((b) => `<li>${esc(b)}</li>`).join("")}
                </ul>` : ""}
            </article>`;
        }
      });
    } else if (ui.consultaMode === "maestrias") {
      const masteries = (regApi && regApi.MASTERIES_DB) ? regApi.MASTERIES_DB : {};
      const armApi = getArmas();
      const allWeapons = (armApi && typeof armApi.getAll === "function") ? armApi.getAll() : [];
      const weaponsByMastery = {};
      allWeapons.forEach((w) => {
        if (!w || !w.baseMastery) return;
        const resolved = regApi && typeof regApi.resolveMastery === "function" ? regApi.resolveMastery(w.baseMastery) : null;
        const mKey = resolved ? resolved.id : w.baseMastery;
        if (!weaponsByMastery[mKey]) weaponsByMastery[mKey] = [];
        weaponsByMastery[mKey].push(w.name);
      });

      const keys = Object.keys(masteries)
        .sort((a, b) => a.localeCompare(b, "pt-BR"))
        .filter((k) => {
          const obj = masteries[k];
          const wList = (weaponsByMastery[k] || []).join(" ");
          return !q || norm(`${k} ${typeof obj === "string" ? obj : `${obj.name || ""} ${(obj.aliases || []).join(" ")} ${obj.trigger || ""} ${obj.summary || ""} ${obj.fullText || ""}`} ${wList}`).includes(q);
        });
      countLabel = `${keys.length} maestria(s)`;

      queueProgressiveMount({
        selector: "#cdx-consultas-grid",
        items: keys,
        batchSize: CODEX_BATCH_SIZE,
        emptyHtml: `<div class="muted-note" style="grid-column:1/-1;">Nenhuma maestria encontrada.</div>`,
        renderItemHtml: (k) => {
          const m = masteries[k];
          const isObj = m && typeof m === "object";
          const fullText = isObj ? (m.fullText || m.desc || m.summary || "") : String(m || "");
          const trigger = isObj && m.trigger ? m.trigger : "";
          const aliases = isObj && Array.isArray(m.aliases) && m.aliases.length ? m.aliases : [];
          const wNames = weaponsByMastery[k] || [];
          const previewWeapons = wNames.slice(0, 8);
          const extraWeapons = Math.max(0, wNames.length - previewWeapons.length);
          const bmBtn = makeBookmarkBtnHtml({
            id: `mst_${norm(k)}`,
            tab: "consultas",
            badge: trigger ? `Maestria • ${trigger}` : "Maestria",
            icon: "",
            title: `Maestria: ${k}`,
            subtitle: aliases.length ? `Também: ${aliases.join(", ")}` : "",
            body: fullText
          });
          return `
            <article class="feature-card" style="border-left-color:var(--wax);">
              <div class="spell-card-head">
                <div class="inline-controls" style="gap:0.25rem;">${bmBtn}<strong>${esc(k)}</strong></div>
                ${trigger ? `<span class="badge badge-wax">${esc(trigger)}</span>` : ""}
              </div>
              <div class="tag-list" style="margin-bottom:0.2rem;">
                ${aliases.length ? `<span class="tag-chip">Também: ${esc(aliases.join(", "))}</span>` : ""}
                ${isObj && m.isReaction ? `<span class="badge badge-gold">Reação</span>` : ""}
                ${isObj && m.requiresSave && m.saveAttr ? `<span class="badge badge-steel">TR ${esc(m.saveAttr)}</span>` : ""}
              </div>
              <p style="font-size:0.8rem; margin:0.18rem 0 0;">${esc(fullText)}</p>
              ${previewWeapons.length ? `
                <div class="muted-note" style="font-size:0.74rem; margin-top:0.25rem;">
                  <strong>Armas:</strong> ${esc(previewWeapons.join(", "))}${extraWeapons > 0 ? ` e mais ${extraWeapons}` : ""}
                </div>` : ""}
            </article>`;
        }
      });
    } else if (ui.consultaMode === "propriedades") {
      const propsDb = (regApi && regApi.PROPERTIES_DB) ? regApi.PROPERTIES_DB : {};
      const keys = Object.keys(propsDb)
        .sort((a, b) => a.localeCompare(b, "pt-BR"))
        .filter((k) => {
          const p = propsDb[k];
          return !q || norm(`${k} ${p && p.name || ""} ${p && p.category || ""} ${p && p.summary || ""} ${p && p.fullText || ""}`).includes(q);
        });
      countLabel = `${keys.length} propriedade(s)`;

      queueProgressiveMount({
        selector: "#cdx-consultas-grid",
        items: keys,
        batchSize: CODEX_BATCH_SIZE,
        emptyHtml: `<div class="muted-note" style="grid-column:1/-1;">Nenhuma propriedade encontrada.</div>`,
        renderItemHtml: (k) => {
          const p = propsDb[k] || {};
          const text = p.fullText || p.summary || "";
          const bmBtn = makeBookmarkBtnHtml({
            id: `prop_${norm(k)}`,
            tab: "consultas",
            badge: p.category || "Propriedade",
            icon: "",
            title: p.name || k,
            body: text
          });
          return `
            <article class="feature-card" style="border-left-color:var(--steel);">
              <div class="spell-card-head">
                <div class="inline-controls" style="gap:0.25rem;">${bmBtn}<strong>${esc(p.name || k)}</strong></div>
                ${p.category ? `<span class="badge badge-steel">${esc(p.category)}</span>` : ""}
              </div>
              <p style="font-size:0.8rem; margin:0.2rem 0 0;">${esc(text)}</p>
            </article>`;
        }
      });
    } else if (ui.consultaMode === "classes") {
      const clsApi = getClassesApi();
      const allClasses = (clsApi && typeof clsApi.getAllClasses === "function") ? clsApi.getAllClasses() : [];
      const filtered = allClasses
        .filter((c) => {
          if (!q) return true;
          const subTxt = (c.subclasses || []).map((s) => (typeof s === "string" ? s : s.name || "")).join(" ");
          return norm(`${c.name} ${c.source || ""} ${(c.primaryAttrs || []).join(" ")} ${(c.saves || []).join(" ")} ${subTxt}`).includes(q);
        })
        .sort((a, b) => String(a.name || "").localeCompare(String(b.name || ""), "pt-BR"));
      countLabel = `${filtered.length} classe(s)`;

      const casterLabels = {
        full: "Conjurador Pleno",
        half: "Meio Conjurador",
        pact: "Magia de Pacto",
        third: "Conjurador Parcial",
        none: "Marcial"
      };

      queueProgressiveMount({
        selector: "#cdx-consultas-grid",
        items: filtered,
        batchSize: CODEX_BATCH_SIZE,
        emptyHtml: `<div class="muted-note" style="grid-column:1/-1;">Nenhuma classe encontrada.</div>`,
        renderItemHtml: (c) => {
          const subs = (c.subclasses || []).map((s) => (typeof s === "string" ? s : (s && s.name) || "")).filter(Boolean);
          const casterLbl = casterLabels[c.casterType] || "Marcial";
          const bmBtn = makeBookmarkBtnHtml({
            id: `cls_${c.id || norm(c.name)}`,
            tab: "consultas",
            badge: `Classe • d${c.hitDie || 8}`,
            title: c.name,
            subtitle: `TR: ${(c.saves || []).join(", ")} • ${casterLbl}`,
            body: [
              c.primaryAttrs && c.primaryAttrs.length ? `Atributos principais: ${c.primaryAttrs.join(", ")}` : "",
              subs.length ? `Subclasses: ${subs.join(", ")}` : ""
            ].filter(Boolean).join("\n")
          });
          return `
            <article class="feature-card" style="border-left-color:var(--gold);">
              <div class="spell-card-head">
                <div class="inline-controls" style="gap:0.25rem;">${bmBtn}<strong>${esc(c.name)}</strong></div>
                <span class="badge badge-gold">d${esc(c.hitDie || 8)}</span>
              </div>
              <div class="tag-list" style="margin-bottom:0.2rem;">
                <span class="tag-chip">${esc(casterLbl)}</span>
                ${(c.primaryAttrs && c.primaryAttrs.length) ? `<span class="tag-chip">Atrib.: ${esc(c.primaryAttrs.join(" / "))}</span>` : ""}
                ${(c.saves && c.saves.length) ? `<span class="tag-chip">TR: ${esc(c.saves.join(" / "))}</span>` : ""}
                ${c.spellAttr ? `<span class="badge badge-arcane">Magia: ${esc(c.spellAttr)}</span>` : ""}
              </div>
              ${(c.armorProf && c.armorProf.length) ? `<div class="muted-note" style="font-size:0.75rem;"><strong>Armaduras:</strong> ${esc(c.armorProf.join(", "))}</div>` : ""}
              ${(c.weaponProf && c.weaponProf.length) ? `<div class="muted-note" style="font-size:0.75rem;"><strong>Armas:</strong> ${esc(c.weaponProf.join(", "))}</div>` : ""}
              ${subs.length ? `<div class="muted-note" style="font-size:0.74rem; margin-top:0.18rem;"><strong>Subclasses:</strong> ${esc(subs.join(" • "))}</div>` : ""}
            </article>`;
        }
      });
    } else if (ui.consultaMode === "especies") {
      const filtered = allSpecies.filter((sp) => {
        if (!q) return true;
        const subTxt = (sp.subraces || []).map((sb) => `${sb.name} ${sb.desc || ""}`).join(" ");
        const trTxt = (sp.traits || []).map((tr) => `${tr.name} ${tr.desc || ""}`).join(" ");
        return norm(`${sp.name} ${sp.enName || ""} ${sp.creatureType || ""} ${sp.source || ""} ${sp.summary || ""} ${sp.flavor || ""} ${subTxt} ${trTxt}`).includes(q);
      }).sort((a, b) => String(a.name || "").localeCompare(String(b.name || ""), "pt-BR"));
      countLabel = `${filtered.length} espécie(s)`;

      queueProgressiveMount({
        selector: "#cdx-consultas-grid",
        items: filtered,
        batchSize: CODEX_BATCH_SIZE,
        emptyHtml: `<div class="muted-note" style="grid-column:1/-1;">Nenhuma espécie encontrada.</div>`,
        renderItemHtml: (sp) => {
          const modes = spApi && typeof spApi.getMovementModes === "function"
            ? spApi.getMovementModes(sp.id)
            : { walk: sp.speed || 9, fly: 0, swim: 0, climb: 0 };
          const dv = spApi && typeof spApi.getEffectiveDarkvision === "function"
            ? spApi.getEffectiveDarkvision(sp.id)
            : (Number(sp.darkvision) || 0);
          const spPortrait = renderSpeciesPortrait(sp, modes, 48);
          const spKey = sp.id || norm(sp.name);
          const bmBtn = makeBookmarkBtnHtml({
            id: `sp_race_${spKey}`,
            tab: "consultas",
            badge: sp.creatureType || "Espécie",
            icon: sp.icon || "",
            title: sp.name,
            subtitle: `Desl. ${modes.walk} m${modes.fly ? ` • Voo ${modes.fly} m` : ""}${dv ? ` • Visão ${dv} m` : ""}`,
            body: `${sp.summary || sp.flavor || ""}${sp.traits && sp.traits.length ? `\nTraços: ${sp.traits.map((t) => t.name).join(" • ")}` : ""}`
          });
          return `
            <article class="feature-card" style="border-left-color:var(--emerald);">
              <div style="display:flex; gap:0.55rem; align-items:flex-start;">
                ${spPortrait ? `
                  <button type="button" class="no-glossary" data-cdx-sp-zoom="${esc(spKey)}" title="Ampliar retrato de ${esc(sp.name)}" style="padding:0; border:none; background:transparent; cursor:zoom-in; border-radius:8px; flex-shrink:0;">
                    ${spPortrait}
                  </button>` : ""}
                <div style="flex:1; min-width:0;">
                  <div class="spell-card-head">
                    <div class="inline-controls" style="gap:0.25rem;">${bmBtn}<strong>${esc(sp.name)}</strong></div>
                    <span class="badge badge-emerald">${esc(sp.creatureType || "Humanoide")}</span>
                  </div>
                  <div class="tag-list" style="margin-bottom:0.25rem;">
                    <span class="tag-chip">${esc((sp.sizeOptions || [sp.size || "Médio"]).join(" / "))}</span>
                    <span class="tag-chip">${esc(modes.walk)} m</span>
                    ${modes.fly > 0 ? `<span class="badge badge-arcane">Voo ${esc(modes.fly)} m</span>` : ""}
                    ${modes.swim > 0 ? `<span class="badge badge-steel">Natação ${esc(modes.swim)} m</span>` : ""}
                    ${modes.climb > 0 ? `<span class="badge badge-ink">Escalada ${esc(modes.climb)} m</span>` : ""}
                    ${dv > 0 ? `<span class="tag-chip">${dv} m</span>` : ""}
                    ${(sp.resistances && sp.resistances.length) ? `<span class="badge badge-gold">Resist.: ${esc(sp.resistances.join(", "))}</span>` : ""}
                  </div>
                  <p style="font-size:0.79rem; margin:0 0 0.25rem;">${esc(sp.summary || sp.flavor || "")}</p>
                  ${(sp.traits && sp.traits.length) ? `
                    <div style="font-size:0.75rem; margin-top:0.2rem;">
                      <strong>Traços:</strong> ${esc(sp.traits.map((t) => t.name).join(" • "))}
                    </div>` : ""}
                  ${(sp.subraces && sp.subraces.length) ? `
                    <div class="muted-note" style="font-size:0.74rem; margin-top:0.15rem;">
                      <strong>${esc(sp.subraceLabel || "Linhagens")}:</strong> ${esc(sp.subraces.map((s) => s.name).join(" • "))}
                    </div>` : ""}
                </div>
              </div>
            </article>`;
        }
      });
    } else {
      const filtered = allOrigins.filter((o) => {
        if (!q) return true;
        return norm(`${o.name} ${o.enName || ""} ${o.source || ""} ${o.flavor || ""} ${o.originFeat || ""} ${o.tool || ""} ${(o.skills || []).join(" ")}`).includes(q);
      });
      countLabel = `${filtered.length} origem(ns)`;

      queueProgressiveMount({
        selector: "#cdx-consultas-grid",
        items: filtered,
        batchSize: CODEX_BATCH_SIZE,
        emptyHtml: `<div class="muted-note" style="grid-column:1/-1;">Nenhuma origem encontrada.</div>`,
        renderItemHtml: (o) => {
          const origEmblem = renderOriginEmblem(o, 44);
          const bmBtn = makeBookmarkBtnHtml({
            id: `orig_${o.id || norm(o.name)}`,
            tab: "consultas",
            badge: "Origem",
            icon: o.icon || "",
            title: o.name,
            subtitle: `${(o.attrs || []).join(" / ")}${o.originFeat ? ` • Talento: ${o.originFeat}` : ""}`,
            body: `${o.flavor || ""}${o.skills && o.skills.length ? `\nPerícias: ${o.skills.join(", ")}` : ""}`
          });
          return `
            <article class="feature-card" style="border-left-color:var(--steel);">
              <div style="display:flex; gap:0.5rem; align-items:flex-start;">
                ${origEmblem ? `<div class="no-glossary" style="flex-shrink:0;">${origEmblem}</div>` : ""}
                <div style="flex:1; min-width:0;">
                  <div class="spell-card-head">
                    <div class="inline-controls" style="gap:0.25rem;">${bmBtn}<strong>${esc(o.name)}</strong></div>
                  </div>
                  <div class="tag-list" style="margin-bottom:0.25rem;">
                    ${(o.attrs && o.attrs.length) ? `<span class="tag-chip">${esc(o.attrs.join(" / "))}</span>` : ""}
                    ${o.originFeat ? `<span class="badge badge-gold">${esc(o.originFeat)}</span>` : ""}
                    ${o.gold ? `<span class="tag-chip">${esc(fmtPrice(o.gold))}</span>` : ""}
                  </div>
                  <p style="font-size:0.79rem; margin:0 0 0.2rem;">${esc(o.flavor || "")}</p>
                  ${(o.skills && o.skills.length) ? `<div class="muted-note" style="font-size:0.75rem;"><strong>Perícias:</strong> ${esc(o.skills.join(", "))}</div>` : ""}
                  ${(o.tool || (o.toolProfsChoice && o.toolProfsChoice.label)) ? `<div class="muted-note" style="font-size:0.74rem;"><strong>Ferramenta:</strong> ${esc((o.toolProfsChoice && o.toolProfsChoice.label) || o.tool)}</div>` : ""}
                </div>
              </div>
            </article>`;
        }
      });
    }

    return `
      <div class="la-split-bar no-glossary" style="margin-bottom:0.45rem;">
        <div class="la-bar-left">
          <div class="segmented wrap">
            <button type="button" class="seg-btn ${ui.consultaMode === "magias" ? "active" : ""}" data-cdx-cm="magias">Magias</button>
            <button type="button" class="seg-btn ${ui.consultaMode === "talentos" ? "active" : ""}" data-cdx-cm="talentos">Talentos</button>
            <button type="button" class="seg-btn ${ui.consultaMode === "maestrias" ? "active" : ""}" data-cdx-cm="maestrias">Maestrias</button>
            <button type="button" class="seg-btn ${ui.consultaMode === "propriedades" ? "active" : ""}" data-cdx-cm="propriedades">Propriedades</button>
            <button type="button" class="seg-btn ${ui.consultaMode === "classes" ? "active" : ""}" data-cdx-cm="classes">Classes</button>
            <button type="button" class="seg-btn ${ui.consultaMode === "especies" ? "active" : ""}" data-cdx-cm="especies">Espécies</button>
            <button type="button" class="seg-btn ${ui.consultaMode === "origens" ? "active" : ""}" data-cdx-cm="origens">Origens</button>
          </div>
        </div>
        <div class="la-bar-right">
          ${ui.consultaMode === "magias" ? `
            <select id="cdx-sp-circ" name="codexSpellCircle" aria-label="Filtrar círculo de magia">
              <option value="all">Todos Círculos</option>
              <option value="0" ${ui.spellCircle === "0" ? "selected" : ""}>Truques</option>
              ${[1,2,3,4,5,6,7,8,9].map((c) => `<option value="${c}" ${ui.spellCircle === String(c) ? "selected" : ""}>${c}º Círculo</option>`).join("")}
            </select>` : ""}
          ${ui.consultaMode === "talentos" ? `
            <select id="cdx-ft-cat" name="codexFeatCategory" aria-label="Filtrar categoria de talento">
              <option value="all" ${ui.featCategory === "all" ? "selected" : ""}>Todas Categorias</option>
              <option value="origem" ${ui.featCategory === "origem" ? "selected" : ""}>Origem</option>
              <option value="estilo" ${ui.featCategory === "estilo" ? "selected" : ""}>Estilos de Luta</option>
              <option value="geral" ${ui.featCategory === "geral" ? "selected" : ""}>Gerais</option>
              <option value="epica" ${ui.featCategory === "epica" ? "selected" : ""}>Dádivas Épicas</option>
            </select>` : ""}
        </div>
      </div>
      <div class="la-filter-strip no-glossary">
        <div class="la-bar-left">
          <input type="text" id="cdx-search" name="codexSearch" placeholder="Pesquisar no acervo..." value="${esc(ui.query)}">
        </div>
        <div class="la-bar-right">
          <span class="badge badge-ink">${esc(countLabel)}</span>
        </div>
      </div>
      <div id="cdx-consultas-grid" class="card-grid"></div>`;
  }

  /* --------------------------------------------------------------------------
     5. RENDER PRINCIPAL DO CÓDEX VIVO (v7.4.0)
     -------------------------------------------------------------------------- */
  function syncBookmarksTabBadge(root) {
    const btn = root && root.querySelector('[data-cdx-tab="marcadores"]');
    if (btn) btn.innerHTML = `${ico("bookmark", 14)} <span>Marcadores</span>`;
  }

  function render(profOverride) {
    const root = global.document.getElementById("codex-root");
    const st = getStore();
    const sh = getShell();
    const prof = profOverride || (st && st.getActiveProfile ? st.getActiveProfile() : null);
    if (!root) return;

    destroyProgressiveRenderers();
    pendingProgressiveMounts = [];
    currentRenderBmMap = {};

    const tabs = [
      { id: "glossario",    icon: "codex",    label: "Glossário" },
      { id: "phb",          icon: "scroll",   label: "Regras" },
      { id: "campanha",     icon: "sparkle",  label: "Sistemas" },
      { id: "combate",      icon: "swords",   label: "Combate" },
      { id: "materiais",    icon: "anvil",    label: "Materiais" },
      { id: "equipamentos", icon: "shield",   label: "Equipamentos" },
      { id: "consultas",    icon: "magic",    label: "Acervo" },
      { id: "marcadores",   icon: "bookmark", label: "Marcadores" }
    ];

    let bodyHtml = "";
    if (ui.activeTab === "glossario") bodyHtml = renderGlossarioHtml();
    else if (ui.activeTab === "phb") bodyHtml = renderPhbHtml();
    else if (ui.activeTab === "campanha") bodyHtml = renderCampanhaHtml(prof);
    else if (ui.activeTab === "combate") bodyHtml = renderCombateECriticosHtml();
    else if (ui.activeTab === "materiais") bodyHtml = renderMateriaisHtml(prof);
    else if (ui.activeTab === "equipamentos") bodyHtml = renderEquipamentosHtml();
    else if (ui.activeTab === "marcadores") bodyHtml = renderMarcadoresHtml();
    else bodyHtml = renderConsultasHtml();

    root.innerHTML = `
      <div class="la-split-bar no-glossary" style="margin-bottom:0.6rem;">
        <div class="la-bar-left" style="flex-direction:column; align-items:flex-start; gap:0.15rem;">
          <h2 style="display:inline-flex; align-items:center; gap:0.4rem; margin:0;">${ico("codex", 20)} Códex</h2>
          <p class="muted-note" style="margin:0;">Consulta rápida de regras, sistemas, combate, materiais, equipamentos, acervo e marcadores.</p>
        </div>
        <div class="la-bar-right">
          <button type="button" id="btn-cdx-open-omni" class="btn btn-gold btn-sm" title="Busca Global (Ctrl+K)">${ico("search", 13)} Busca Global</button>
          <button type="button" id="btn-cdx-open-act24" class="btn btn-ink btn-sm" title="Abrir Guia Rápido de Ações de Combate">${ico("swords", 13)} Ações de Combate</button>
        </div>
      </div>

      <div class="segmented wrap no-glossary" style="margin-bottom:0.65rem;">
        ${tabs.map((tb) => `<button type="button" class="seg-btn ${ui.activeTab === tb.id ? "active" : ""}" data-cdx-tab="${tb.id}" style="display:inline-flex; align-items:center; gap:0.32rem;">${ico(tb.icon, 14)} <span>${tb.label}</span></button>`).join("")}
      </div>

      <div id="codex-body">${bodyHtml}</div>
    `;

    const codexBody = root.querySelector("#codex-body");
    const hasProgressive = pendingProgressiveMounts.length > 0;
    mountPendingProgressiveLists(root);
    if (!hasProgressive && codexBody) enhanceScope(codexBody);

    const bOmni = root.querySelector("#btn-cdx-open-omni");
    if (bOmni) {
      bOmni.onclick = () => {
        if (sh && typeof sh.openOmnibox === "function") sh.openOmnibox(ui.query || "");
        else if (getSearch() && typeof getSearch().openOmnibox === "function") getSearch().openOmnibox(ui.query || "");
      };
    }

    const bAct24 = root.querySelector("#btn-cdx-open-act24");
    if (bAct24) {
      bAct24.onclick = () => {
        if (sh && typeof sh.openActions2024Modal === "function") sh.openActions2024Modal();
        else if (getGlossary() && typeof getGlossary().openActions2024Modal === "function") getGlossary().openActions2024Modal();
      };
    }

    root.querySelectorAll("[data-cdx-tab]").forEach((btn) => {
      btn.onclick = () => {
        ui.activeTab = btn.dataset.cdxTab;
        ui.query = "";
        playSfx("page");
        render(prof);
      };
    });

    const inp = root.querySelector("#cdx-search");
    if (inp) {
      inp.oninput = (e) => {
        const pos = e.target.selectionStart;
        ui.query = e.target.value;
        render(prof);
        const re = root.querySelector("#cdx-search");
        if (re) {
          re.focus();
          try { re.setSelectionRange(pos, pos); } catch (_) {}
        }
      };
    }

    const bindSel = (id, key) => {
      const el = root.querySelector(id);
      if (el) el.onchange = (e) => { ui[key] = e.target.value; render(prof); };
    };
    bindSel("#cdx-gl-cat", "glossaryCat");
    bindSel("#cdx-mat-fam", "matFamily");
    bindSel("#cdx-mat-tier", "matTier");
    bindSel("#cdx-eq-grp", "equipGroup");
    bindSel("#cdx-sp-circ", "spellCircle");
    bindSel("#cdx-ft-cat", "featCategory");

    root.querySelectorAll("[data-cdx-matcat]").forEach((b) => {
      b.onclick = () => {
        ui.matCategory = b.dataset.cdxMatcat || "all";
        playSfx("click");
        render(prof);
      };
    });

    root.querySelectorAll("[data-cdx-cm]").forEach((b) => {
      b.onclick = () => {
        ui.consultaMode = b.dataset.cdxCm;
        ui.query = "";
        playSfx("click");
        render(prof);
      };
    });

    if (codexBody) {
      codexBody.onclick = (ev) => {
        const spZoom = ev.target && ev.target.closest ? ev.target.closest("[data-cdx-sp-zoom]") : null;
        if (spZoom) {
          const key = spZoom.dataset.cdxSpZoom;
          const spObj = getAllSpeciesList().find((s) => s && (s.id === key || norm(s.name) === key));
          if (spObj) {
            playSfx("page");
            openSpeciesPortraitModal(spObj);
          }
          return;
        }

        const bmBtn = ev.target && ev.target.closest ? ev.target.closest("[data-cdx-bm-id]") : null;
        if (bmBtn) {
          const bmId = bmBtn.dataset.cdxBmId;
          const payload = currentRenderBmMap[bmId];
          if (!payload) return;
          const added = toggleBookmark(payload);
          bmBtn.textContent = added ? "★" : "☆";
          bmBtn.title = added ? "Remover dos Marcadores do Códex" : "Salvar nos Marcadores do Códex";
          syncBookmarksTabBadge(root);
          playSfx("click");
          toast(added ? `<strong>${esc(payload.title)}</strong> salvo nos Marcadores!` : `Marcador removido.`);
          return;
        }

        const delBm = ev.target && ev.target.closest ? ev.target.closest("[data-cdx-del-bm]") : null;
        if (delBm) {
          removeBookmarkById(delBm.dataset.cdxDelBm);
          playSfx("click");
          render(prof);
        }
      };
    }

    const clrBm = root.querySelector("#btn-cdx-clear-bm");
    if (clrBm) {
      clrBm.onclick = () => {
        bookmarksCache = [];
        saveBookmarks();
        playSfx("click");
        toast("Todos os marcadores do Códex foram limpos.");
        render(prof);
      };
    }

    // Eventos da Consulta Presencial das 13 Tabelas de Críticos Brutais (d100 físico)
    const bcSel = root.querySelector("#cdx-bc-type");
    if (bcSel) {
      bcSel.onchange = (e) => {
        ui.bcDamageType = e.target.value;
        playSfx("click");
        render(prof);
      };
    }

    root.querySelectorAll("[data-cdx-pick-bc]").forEach((b) => {
      b.onclick = () => {
        ui.bcDamageType = b.dataset.cdxPickBc;
        playSfx("click");
        render(prof);
      };
    });

    const bcD100Inp = root.querySelector("#cdx-bc-d100-inp");
    if (bcD100Inp) {
      bcD100Inp.oninput = (e) => {
        const pos = e.target.selectionStart;
        ui.bcLookupD100 = e.target.value;
        render(prof);
        const re = root.querySelector("#cdx-bc-d100-inp");
        if (re) {
          re.focus();
          try { re.setSelectionRange(pos, pos); } catch (_) {}
        }
      };
    }

    const bcClr = root.querySelector("#btn-cdx-clear-bc");
    if (bcClr) {
      bcClr.onclick = () => {
        ui.bcLookupD100 = "";
        playSfx("click");
        render(prof);
      };
    }
  }

  function openTab(tabId, queryText) {
    if (tabId) ui.activeTab = tabId;
    if (typeof queryText === "string") ui.query = queryText;
    const sh = getShell();
    if (sh && typeof sh.switchView === "function") sh.switchView("view-codex");
    else render();
  }

  function init(shell) {
    if (initialized) return;
    shellRef = shell || global.LIVRO_ALMA_SHELL || null;
    initialized = true;
  }

  global.LIVRO_ALMA_CODEX_UI = {
    VERSION: "8.3.0",
    init,
    render,
    openTab,
    openSpeciesPortraitModal,
    getBookmarks: loadBookmarks
  };
})(window);
