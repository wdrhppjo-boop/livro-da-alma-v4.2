/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 4, ENTREGA 4.3: GRANDE CÓDEX VIVO (UI)
   Arquivo: js/ui/codex-ui.js
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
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
   Evoluções & Correções v4.3:
     - Nova aba "Combate & Críticos": 11 Ações/Regras Táticas (Regra dos 50%,
       Ataque de Raspão, Empréstimo de Poder, Último Suspiro, Escudo Vivo,
       etc.), 11 Condições Humanoides, 5 Efeitos Críticos Neutros e Rolador
       interativo 1d100 com destaque visual nas 13 Tabelas de Críticos Brutais
     - Correção nos Talentos: exibe `prereqText` em vez de `[object Object]`,
       mostra `source`, `summary`, `benefits` e inclui filtro por categoria
       (`origem`, `estilo`, `geral`, `epica`) sincronizado ao registrador
     - Acervo ampliado em "Consultas": além de Magias, Talentos e Maestrias,
       agora exibe consultas completas às 40 Espécies e às 40 Origens
     - Contadores dinâmicos nas abas, filtro de Tiers ampliado (D–SA),
       suporte defensivo a Desabrochar nos capítulos da Campanha e
       preservação do foco/cursor no campo de busca
   ============================================================================ */

(function (global) {
  "use strict";

  let shellRef = null;
  let initialized = false;

  const ui = {
    activeTab: "glossario", // glossario | phb | campanha | combate | materiais | equipamentos | consultas
    query: "",
    glossaryCat: "all",
    matFamily: "all",
    matTier: "all",
    equipGroup: "all",
    consultaMode: "magias", // magias | talentos | maestrias | especies | origens
    spellCircle: "all",
    featCategory: "all",
    bcDamageType: "cortante",
    bcLastResult: null
  };

  /* --------------------------------------------------------------------------
     1. ACESSORES SEGUROS & UTILITÁRIOS
     -------------------------------------------------------------------------- */
  function getStore()      { return global.LIVRO_ALMA_STORE || null; }
  function getShell()      { return shellRef || global.LIVRO_ALMA_SHELL || null; }
  function getGloss()      { return global.LIVRO_ALMA_GLOSSARIO || null; }
  function getPhb()        { return global.LIVRO_ALMA_PHB_REGRAS || null; }
  function getCamp()       { return global.LIVRO_ALMA_REGRAS_ADICIONAIS || global.LIVRO_ALMA_REGRAS_CAMPANHA || null; }
  function getRegras()     { return global.GRIMORIO_REGRAS || null; }
  function getMats()       { return global.GRIMORIO_MATERIAIS || null; }
  function getArmas()      { return global.GRIMORIO_ARMAS || null; }
  function getSpells()     { return global.LIVRO_ALMA_MAGIAS || null; }
  function getFeats()      { return global.LIVRO_ALMA_TALENTOS || null; }
  function getSpecies()    { return global.LIVRO_ALMA_ESPECIES || null; }
  function getOrigins()    { return global.LIVRO_ALMA_ORIGENS || null; }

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

  function toast(html) {
    const sh = getShell();
    if (sh && typeof sh.toast === "function") sh.toast(html);
  }

  function isGm() {
    const st = getStore();
    return Boolean(st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked());
  }

  function isRuleOn(ruleKey) {
    const st = getStore();
    return Boolean(st && typeof st.isRuleEnabled === "function" && st.isRuleEnabled(ruleKey));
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
    if (typeof origApi.getAll === "function") return origApi.getAll();
    if (typeof origApi.getAllBackgrounds === "function") return origApi.getAllBackgrounds();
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
     2. SUB-RENDERIZADORES DAS 7 SEÇÕES DO CÓDEX
     -------------------------------------------------------------------------- */
  function renderGlossarioHtml() {
    const gl = getGloss();
    if (!gl) return `<div class="muted-note">Glossário não carregado.</div>`;
    const cats = Array.isArray(gl.CATEGORIES) ? gl.CATEGORIES : [];
    const results = typeof gl.search === "function" ? gl.search(ui.query, ui.glossaryCat) : (gl.LIST || []);

    return `
      <div class="shelf-controls-row">
        <input type="text" id="cdx-search" name="codexSearch" placeholder="🔍 Buscar termo (ex.: CA, BP, Concentração, PDE, High Loot)..." value="${esc(ui.query)}">
        <select id="cdx-gl-cat" name="codexGlossaryCategory" aria-label="Filtrar categoria do glossário">
          <option value="all">Todas Categorias (${(gl.LIST || []).length})</option>
          ${cats.map((c) => `<option value="${esc(c)}" ${ui.glossaryCat === c ? "selected" : ""}>${esc(c)}</option>`).join("")}
        </select>
      </div>
      <div class="card-grid">
        ${results.length ? results.map((g) => `
          <article class="feature-card" style="border-left-color:var(--gold);">
            <div class="spell-card-head">
              <strong>📘 ${esc(g.term)}</strong>
              <span class="badge badge-ink">${esc(g.category || "Geral")}</span>
            </div>
            ${(g.aliases && g.aliases.length) ? `<div class="muted-note" style="font-size:0.74rem;">Também: ${esc(g.aliases.join(", "))}</div>` : ""}
            <p style="font-size:0.81rem;">${esc(g.summary)}</p>
            ${g.example ? `<div class="muted-note" style="font-size:0.76rem; margin-top:0.2rem;"><strong>Exemplo:</strong> ${esc(g.example)}</div>` : ""}
          </article>`).join("") : `<div class="muted-note">Nenhum termo encontrado para esta busca.</div>`}
      </div>`;
  }

  function renderPhbHtml() {
    const phb = getPhb();
    if (!phb) return `<div class="muted-note">Regras PHB 2024 não carregadas.</div>`;
    const q = norm(ui.query);

    const actions = (phb.COMBAT_ACTIONS_55E || []).filter((a) => !q || norm(`${a.name} ${a.summary}`).includes(q));
    const coreRules = (phb.CORE_RULES_55E || []).filter((r) => !q || norm(`${r.title} ${(r.bullets || []).join(" ")}`).includes(q));
    const gear = (phb.ADVENTURING_GEAR_DB || []).filter((g) => !q || norm(`${g.name} ${g.desc}`).includes(q));
    const services = (phb.MOUNTS_AND_SERVICES || []).filter((s) => !q || norm(`${s.name} ${s.kind} ${s.note}`).includes(q));

    return `
      <div class="shelf-controls-row">
        <input type="text" id="cdx-search" name="codexSearch" placeholder="🔍 Filtrar ações, regras 5.5e, moedas, serviços ou itens..." value="${esc(ui.query)}">
      </div>

      <h3 style="margin:0.5rem 0 0.35rem;">⚔️ Ações de Combate (D&amp;D 5.5e)</h3>
      <div class="card-grid" style="margin-bottom:0.8rem;">
        ${actions.map((a) => `
          <article class="feature-card" style="border-left-color:var(--wax);">
            <div class="spell-card-head">
              <strong>${esc(a.name)}</strong>
              <span class="badge badge-wax">${esc(a.cost)}</span>
            </div>
            <p style="font-size:0.8rem;">${esc(a.summary)}</p>
          </article>`).join("")}
      </div>

      <h3 style="margin:0.5rem 0 0.35rem;">📜 Regras Essenciais de Mesa</h3>
      <div class="card-grid" style="margin-bottom:0.8rem;">
        ${coreRules.map((r) => `
          <article class="feature-card" style="border-left-color:var(--steel);">
            <strong>${esc(r.icon || "📜")} ${esc(r.title)}</strong>
            <ul style="margin:0.3rem 0 0; padding-left:1.1rem; font-size:0.79rem;">
              ${(r.bullets || []).map((b) => `<li style="margin-bottom:0.18rem;">${esc(b)}</li>`).join("")}
            </ul>
          </article>`).join("")}
      </div>

      <div class="two-col-layout">
        <div class="parchment-box">
          <h4 style="margin-bottom:0.35rem;">💰 5 Moedas &amp; Estilo de Vida</h4>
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
          <h4 style="margin-bottom:0.35rem;">🐎 Montarias, Serviços &amp; Equipamentos</h4>
          <div style="max-height:310px; overflow-y:auto;">
            ${services.map((s) => `
              <div class="vault-item" style="margin-bottom:0.25rem;">
                <div><strong>[${esc(s.kind)}] ${esc(s.name)}</strong><div class="muted-note" style="font-size:0.74rem;">${esc(s.note)}</div></div>
                <span class="badge badge-gold">${esc(s.costPo)} po</span>
              </div>`).join("")}
            ${gear.map((g) => `
              <div class="vault-item" style="margin-bottom:0.25rem;">
                <div><strong>${esc(g.name)}</strong> <small class="muted-note">(${esc(g.weightKg)} kg)</small><div class="muted-note" style="font-size:0.74rem;">${esc(g.desc)}</div></div>
                <span class="badge badge-ink">${esc(g.costPo)} po</span>
              </div>`).join("")}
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
          <strong>🌸 Desabrochar Progressivo:</strong> ${lockedCount} capítulo(s) de regra ainda serão revelados conforme você evoluir ou desbloquear os respectivos sistemas na campanha.
        </div>` : ""}

      <div class="shelf-controls-row">
        <input type="text" id="cdx-search" name="codexSearch" placeholder="🔍 Filtrar regras da campanha (Relíquias, Oficina, Ajudante, Entregador, Mercado, Títulos)..." value="${esc(ui.query)}">
      </div>
      <div style="display:flex; flex-direction:column; gap:0.6rem;">
        ${visible.length ? visible.map((ch) => `
          <article class="feature-card" style="border-left-color:var(--arcane);">
            <div class="box-header" style="margin-bottom:0.2rem;">
              <strong>${esc(ch.icon || "✨")} ${esc(ch.title)}</strong>
              <span class="badge badge-arcane">${esc(ch.tag || "Campanha")}</span>
            </div>
            <p class="muted-note" style="margin-bottom:0.3rem;">${esc(ch.summary)}</p>
            <ul style="margin:0; padding-left:1.15rem; font-size:0.81rem;">
              ${(ch.rules || []).map((r) => `<li style="margin-bottom:0.22rem;">${esc(r)}</li>`).join("")}
            </ul>
          </article>`).join("") : `<div class="muted-note">Nenhum capítulo encontrado para esta busca.</div>`}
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
    const conditions = (extra.HUMANOID_CONDITIONS || []).filter((c) =>
      !q || norm(`${c.name} ${c.severity} ${c.summary} ${c.effect} ${c.cure}`).includes(q)
    );
    const neutrals = (extra.NEUTRAL_CRIT_EFFECTS || []).filter((n) =>
      !q || norm(`${n.name} ${n.summary}`).includes(q)
    );

    const dmgTypes = extra.BRUTAL_CRIT_DAMAGE_TYPES || [];
    const activeTable = typeof extra.getBrutalCritTable === "function"
      ? extra.getBrutalCritTable(ui.bcDamageType)
      : { id: "cortante", meta: { name: "Cortante", icon: "🗡️", group: "Físico" }, rows: [] };

    const optHum = isRuleOn("optCondicoesHumanoides");
    const optCrit = isRuleOn("optCriticosBrutais");
    const optRasp = isRuleOn("optAtaqueRaspao");
    const optR50 = isRuleOn("optRegra50");

    return `
      <div class="parchment-box" style="margin-bottom:0.65rem;">
        <div class="box-header" style="margin-bottom:0.35rem;">
          <strong>⚙️ Status das Regras Opcionais nesta Campanha</strong>
          <div class="tag-list">
            <span class="badge ${optR50 ? "badge-emerald" : "badge-ink"}">Regra 50%: ${optR50 ? "ATIVA" : "Inativa"}</span>
            <span class="badge ${optRasp ? "badge-emerald" : "badge-ink"}">Raspão (½): ${optRasp ? "ATIVO" : "Inativo"}</span>
            <span class="badge ${optHum ? "badge-emerald" : "badge-ink"}">11 Condições: ${optHum ? "ATIVAS" : "Inativas"}</span>
            <span class="badge ${optCrit ? "badge-emerald" : "badge-ink"}">Críticos Brutais: ${optCrit ? "ATIVOS" : "Inativos"}</span>
          </div>
        </div>
        <div class="shelf-controls-row" style="margin-bottom:0;">
          <input type="text" id="cdx-search" name="codexSearch" placeholder="🔍 Filtrar ações táticas, condições humanoides ou efeitos neutros..." value="${esc(ui.query)}">
        </div>
      </div>

      <!-- ROLADOR INTERATIVO DAS 13 TABELAS d100 DE CRÍTICOS BRUTAIS -->
      <div class="parchment-box" style="border-color:var(--wax); margin-bottom:0.75rem;">
        <div class="box-header" style="margin-bottom:0.4rem;">
          <div>
            <h3>💥 Rolador das ${dmgTypes.length || 13} Tabelas de Críticos Brutais (1d100)</h3>
            <p class="muted-note" style="font-size:0.77rem;">Em um 20 natural, escolha 1 Efeito Neutro ou role 1d100 na tabela do tipo de dano causado.</p>
          </div>
          <div class="inline-controls wrap">
            <select id="cdx-bc-type" name="codexBrutalCritType" aria-label="Escolher tipo de dano">
              ${dmgTypes.map((t) => `<option value="${esc(t.id)}" ${t.id === activeTable.id ? "selected" : ""}>${t.icon} ${esc(t.name)} (${esc(t.group)})</option>`).join("")}
            </select>
            <button type="button" id="btn-cdx-roll-bc" class="btn btn-wax btn-sm">🎲 Rolar 1d100</button>
          </div>
        </div>

        <div class="tag-list" style="margin-bottom:0.5rem;">
          ${dmgTypes.map((t) => `
            <button type="button" class="btn btn-sm ${t.id === activeTable.id ? "btn-gold" : "btn-ink"}" data-cdx-pick-bc="${esc(t.id)}">
              ${t.icon} ${esc(t.name)}
            </button>`).join("")}
        </div>

        ${ui.bcLastResult && ui.bcLastResult.damageTypeId === activeTable.id ? `
          <div class="feature-card" style="border-left-color:var(--wax); background:rgba(143,29,36,0.1); margin-bottom:0.55rem;">
            <div class="box-header" style="margin-bottom:0.15rem;">
              <strong>${ui.bcLastResult.damageTypeIcon} ${esc(ui.bcLastResult.title)}</strong>
              <span class="badge badge-gold">d100 = ${ui.bcLastResult.roll} (${esc(ui.bcLastResult.range)})</span>
            </div>
            <p style="font-size:0.84rem; margin:0;">${esc(ui.bcLastResult.effect)}</p>
            ${ui.bcLastResult.conditionObj ? `<div class="muted-note" style="font-size:0.76rem; margin-top:0.2rem;">Condição associada: <strong>${ui.bcLastResult.conditionObj.icon} ${esc(ui.bcLastResult.conditionObj.name)}</strong></div>` : ""}
          </div>` : ""}

        <div style="display:flex; flex-direction:column; gap:0.28rem;">
          ${activeTable.rows.map((row) => {
            const isHit = ui.bcLastResult &&
              ui.bcLastResult.damageTypeId === activeTable.id &&
              ui.bcLastResult.roll >= row.min &&
              ui.bcLastResult.roll <= row.max;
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

      <!-- 5 EFEITOS CRÍTICOS NEUTROS -->
      <h3 style="margin:0.5rem 0 0.35rem;">🛡️ Efeitos Críticos Neutros (Escolha Garantida)</h3>
      <div class="card-grid" style="margin-bottom:0.8rem;">
        ${neutrals.map((n) => `
          <article class="feature-card" style="border-left-color:var(--emerald);">
            <strong>${esc(n.name)}</strong>
            <p style="font-size:0.8rem; margin:0.2rem 0 0;">${esc(n.summary)}</p>
          </article>`).join("")}
      </div>

      <!-- 11 CONDIÇÕES HUMANOIDES -->
      <h3 style="margin:0.5rem 0 0.35rem;">🩸 11 Condições Humanoides Opcionais</h3>
      <div class="card-grid" style="margin-bottom:0.8rem;">
        ${conditions.length ? conditions.map((c) => `
          <article class="feature-card" style="border-left-color:${c.severity === "crítica" ? "var(--wax)" : (c.severity === "alta" ? "#d97706" : "var(--steel)")};">
            <div class="spell-card-head">
              <strong>${c.icon} ${esc(c.name)}</strong>
              <span class="badge ${c.severity === "crítica" ? "badge-wax" : (c.severity === "alta" ? "badge-gold" : "badge-steel")}">${esc(c.severity)}</span>
            </div>
            <p style="font-size:0.8rem; margin:0.2rem 0;">${esc(c.effect)}</p>
            <div class="muted-note" style="font-size:0.75rem;"><strong>Cura / Remoção:</strong> ${esc(c.cure)}</div>
          </article>`).join("") : `<div class="muted-note">Nenhuma condição encontrada para esta busca.</div>`}
      </div>

      <!-- AÇÕES & REGRAS TÁTICAS -->
      <h3 style="margin:0.5rem 0 0.35rem;">⚔️ Combate Tático &amp; Ações Opcionais</h3>
      <div class="card-grid">
        ${tactical.length ? tactical.map((r) => `
          <article class="feature-card" style="border-left-color:var(--gold);">
            <div class="spell-card-head">
              <strong>${esc(r.name)}</strong>
              <span class="badge badge-ink">${esc(r.cost)}</span>
            </div>
            <div class="muted-note" style="font-size:0.73rem;">${esc(r.category)}</div>
            <p style="font-size:0.8rem; margin:0.2rem 0 0;">${esc(r.detail)}</p>
          </article>`).join("") : `<div class="muted-note">Nenhuma ação tática encontrada para esta busca.</div>`}
      </div>`;
  }

  function renderMateriaisHtml(prof) {
    const matApi = getMats();
    if (!matApi) return `<div class="muted-note">Catálogo de Materiais não carregado.</div>`;

    const access = typeof matApi.getAccessibleMaterialsForPlayer === "function"
      ? matApi.getAccessibleMaterialsForPlayer(prof, { context: "codex", gmUnlocked: isGm() })
      : { visible: matApi.LIST || [], hiddenCount: 0 };

    const q = norm(ui.query);
    const list = (access.visible || []).filter((m) => {
      if (ui.matFamily !== "all" && m.family !== ui.matFamily) return false;
      if (ui.matTier !== "all" && m.tier !== ui.matTier) return false;
      if (q && !norm(`${m.name} ${m.shortDesc} ${m.description} ${m.family}`).includes(q)) return false;
      return true;
    });

    return `
      ${!isGm() && access.hiddenCount > 0 ? `
        <div class="feature-card" style="border-left-color:var(--steel); margin-bottom:0.55rem;">
          <strong>🔒 Modo Zero-Spoiler Ativo:</strong> exibindo <strong>${access.visible.length}</strong> material(is) conhecido(s) ou já forjado(s) pelo personagem (${access.hiddenCount} materiais exóticos ainda por descobrir na campanha).
        </div>` : ""}

      <div class="shelf-controls-row">
        <input type="text" id="cdx-search" name="codexSearch" placeholder="🔍 Filtrar materiais por nome ou efeito..." value="${esc(ui.query)}">
        <select id="cdx-mat-fam" name="codexMatFamily" aria-label="Filtrar família">
          <option value="all">Todas Famílias</option>
          <option value="Metal" ${ui.matFamily === "Metal" ? "selected" : ""}>⛏️ Metal</option>
          <option value="Vegetal" ${ui.matFamily === "Vegetal" ? "selected" : ""}>🌿 Vegetal</option>
          <option value="Geológico" ${ui.matFamily === "Geológico" ? "selected" : ""}>🪨 Geológico</option>
          <option value="Orgânico" ${ui.matFamily === "Orgânico" ? "selected" : ""}>🦴 Orgânico</option>
        </select>
        <select id="cdx-mat-tier" name="codexMatTier" aria-label="Filtrar tier">
          <option value="all">Todos Tiers</option>
          ${["D", "C", "B", "A", "S", "SS", "SA"].map((t) => `<option value="${t}" ${ui.matTier === t ? "selected" : ""}>Tier ${t}</option>`).join("")}
        </select>
      </div>

      <div class="card-grid">
        ${list.length ? list.map((m) => `
          <article class="feature-card" style="border-left-color:${(m.palette && m.palette.base) || "var(--gold)"};">
            <div class="spell-card-head">
              <strong>${esc(m.name)}</strong>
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
          </article>`).join("") : `<div class="muted-note">Nenhum material visível encontrado para estes filtros.</div>`}
      </div>`;
  }

  function renderEquipamentosHtml() {
    const armApi = getArmas();
    const all = (armApi && typeof armApi.getAll === "function") ? armApi.getAll() : [];
    const groups = Array.from(new Set(all.map((w) => w.group).filter(Boolean))).sort();
    const q = norm(ui.query);

    const list = all.filter((w) => {
      if (ui.equipGroup !== "all" && w.group !== ui.equipGroup) return false;
      if (q && !norm(`${w.name} ${w.group} ${w.baseMastery || ""} ${(w.properties || []).join(" ")}`).includes(q)) return false;
      return true;
    });

    return `
      <div class="shelf-controls-row">
        <input type="text" id="cdx-search" name="codexSearch" placeholder="🔍 Filtrar armas, armaduras, escudos e focos..." value="${esc(ui.query)}">
        <select id="cdx-eq-grp" name="codexEquipGroup" aria-label="Filtrar grupo de equipamento">
          <option value="all">Todos Grupos (${all.length})</option>
          ${groups.map((g) => `<option value="${esc(g)}" ${ui.equipGroup === g ? "selected" : ""}>${esc(g)}</option>`).join("")}
        </select>
        <span class="badge badge-ink">${list.length} item(ns)</span>
      </div>

      <div class="card-grid">
        ${list.slice(0, 120).map((w) => `
          <article class="feature-card" style="border-left-color:var(--wax);">
            <div class="spell-card-head">
              <strong>${esc(w.name)}</strong>
              <span class="badge badge-gold">${w.costPo != null ? w.costPo : (w.pricePo || 0)} po</span>
            </div>
            <div class="tag-list">
              <span class="tag-chip">${esc(w.group || "Equip.")}</span>
              ${w.damageDie ? `<span class="badge badge-wax">${esc(w.damageDie)} ${esc(w.damageType || "")}</span>` : ""}
              ${w.baseAC ? `<span class="badge badge-steel">CA ${esc(w.baseAC)}</span>` : ""}
              ${w.acBonus ? `<span class="badge badge-steel">+${esc(w.acBonus)} CA</span>` : ""}
              <span class="tag-chip">⚖️ ${esc(w.weightKg || 1)} kg</span>
            </div>
            ${w.baseMastery ? `<div class="muted-note" style="font-size:0.76rem;"><strong>Maestria:</strong> ${esc(w.baseMastery)}</div>` : ""}
            ${(w.properties && w.properties.length) ? `<div class="muted-note" style="font-size:0.75rem;">Propriedades: ${esc(w.properties.join(", "))}</div>` : ""}
          </article>`).join("")}
      </div>
      ${list.length > 120 ? `<p class="muted-note" style="margin-top:0.45rem;">Mostrando 120 de ${list.length} equipamentos — use a busca ou o filtro de grupo para refinar.</p>` : ""}`;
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

    let listHtml = "";
    if (ui.consultaMode === "magias") {
      const filtered = allSp.filter((s) => {
        const lvl = Number(s.l != null ? s.l : s.level) || 0;
        if (ui.spellCircle !== "all" && String(lvl) !== String(ui.spellCircle)) return false;
        if (q && !norm(`${s.n || s.name} ${s.s || ""} ${s.desc || ""}`).includes(q)) return false;
        return true;
      });
      listHtml = `
        <div class="card-grid">
          ${filtered.slice(0, 90).map((s) => {
            const lvl = Number(s.l != null ? s.l : s.level) || 0;
            return `
              <article class="spell-card" style="border-left-color:var(--arcane);">
                <div class="spell-card-head">
                  <strong>${lvl === 0 ? "✨" : "🔮"} ${esc(s.n || s.name)}</strong>
                  <span class="badge badge-arcane">${lvl === 0 ? "Truque" : `${lvl}º Círc.`}</span>
                </div>
                <div class="tag-list">
                  <span class="tag-chip">${esc(s.s || "")}</span>
                  <span class="tag-chip">⏱️ ${esc(s.t || "")}</span>
                  <span class="tag-chip">📏 ${esc(s.r || "")}</span>
                  ${s.conc ? `<span class="badge badge-gold">Conc.</span>` : ""}
                  ${s.rit ? `<span class="badge badge-steel">Ritual</span>` : ""}
                </div>
                <p style="font-size:0.79rem;">${esc(s.desc || "")}</p>
              </article>`;
          }).join("")}
        </div>
        ${filtered.length > 90 ? `<p class="muted-note" style="margin-top:0.45rem;">Mostrando 90 de ${filtered.length} magias — use a busca ou o filtro de círculo para refinar.</p>` : ""}`;
    } else if (ui.consultaMode === "talentos") {
      const filtered = allF.filter((f) => {
        if (ui.featCategory !== "all" && norm(f.category) !== ui.featCategory) return false;
        if (q && !norm(`${f.name} ${f.enName || ""} ${f.category} ${f.source || ""} ${getFeatPrereqLabel(f)} ${f.summary || ""} ${(f.benefits || []).join(" ")}`).includes(q)) return false;
        return true;
      });
      listHtml = `
        <div class="card-grid">
          ${filtered.length ? filtered.map((f) => {
            const catMeta = (featsApi && featsApi.CATEGORIES && featsApi.CATEGORIES[f.category]) || { icon: "🏆", label: f.category || "geral", badgeClass: "badge-ink" };
            const prereqTxt = getFeatPrereqLabel(f);
            return `
              <article class="feat-card" style="border-left-color:var(--gold);">
                <div class="spell-card-head">
                  <strong>${catMeta.icon} ${esc(f.name)}</strong>
                  <span class="badge ${catMeta.badgeClass}">${esc(catMeta.label)}</span>
                </div>
                <div class="muted-note" style="font-size:0.73rem;">
                  ${esc(f.source || "PHB 2024")}${prereqTxt ? ` • Prérreq.: <strong>${esc(prereqTxt)}</strong>` : ""}
                </div>
                <p style="font-size:0.8rem; margin:0.2rem 0;">${esc(f.summary || f.desc || "")}</p>
                ${(Array.isArray(f.benefits) && f.benefits.length) ? `
                  <ul style="margin:0.2rem 0 0; padding-left:1.05rem; font-size:0.76rem;">
                    ${f.benefits.map((b) => `<li>${esc(b)}</li>`).join("")}
                  </ul>` : ""}
              </article>`;
          }).join("") : `<div class="muted-note">Nenhum talento encontrado para este filtro.</div>`}
        </div>`;
    } else if (ui.consultaMode === "maestrias") {
      const masteries = (regApi && regApi.MASTERIES_DB) ? regApi.MASTERIES_DB : {};
      const keys = Object.keys(masteries).filter((k) => !q || norm(`${k} ${typeof masteries[k] === "string" ? masteries[k] : JSON.stringify(masteries[k])}`).includes(q));
      listHtml = `
        <div class="card-grid">
          ${keys.length ? keys.map((k) => `
            <article class="feature-card" style="border-left-color:var(--wax);">
              <strong>⚔️ Maestria: ${esc(k)}</strong>
              <p style="font-size:0.8rem;">${esc(typeof masteries[k] === "string" ? masteries[k] : (masteries[k].desc || masteries[k].summary || ""))}</p>
            </article>`).join("") : `<div class="muted-note">Nenhuma maestria encontrada.</div>`}
        </div>`;
    } else if (ui.consultaMode === "especies") {
      const filtered = allSpecies.filter((sp) => {
        if (!q) return true;
        const subTxt = (sp.subraces || []).map((sb) => `${sb.name} ${sb.desc || ""}`).join(" ");
        const trTxt = (sp.traits || []).map((tr) => `${tr.name} ${tr.desc || ""}`).join(" ");
        return norm(`${sp.name} ${sp.enName || ""} ${sp.creatureType || ""} ${sp.source || ""} ${sp.summary || ""} ${sp.flavor || ""} ${subTxt} ${trTxt}`).includes(q);
      }).sort((a, b) => String(a.name || "").localeCompare(String(b.name || ""), "pt-BR"));

      listHtml = `
        <div class="card-grid">
          ${filtered.length ? filtered.map((sp) => {
            const modes = spApi && typeof spApi.getMovementModes === "function"
              ? spApi.getMovementModes(sp.id)
              : { walk: sp.speed || 9, fly: 0, swim: 0, climb: 0 };
            const dv = spApi && typeof spApi.getEffectiveDarkvision === "function"
              ? spApi.getEffectiveDarkvision(sp.id)
              : (Number(sp.darkvision) || 0);
            return `
              <article class="feature-card" style="border-left-color:var(--emerald);">
                <div class="spell-card-head">
                  <strong>${esc(sp.icon || "🧬")} ${esc(sp.name)}</strong>
                  <span class="badge badge-emerald">${esc(sp.creatureType || "Humanoide")}</span>
                </div>
                <div class="tag-list" style="margin-bottom:0.25rem;">
                  <span class="tag-chip">${esc((sp.sizeOptions || [sp.size || "Médio"]).join(" / "))}</span>
                  <span class="tag-chip">🧭 ${esc(modes.walk)} m</span>
                  ${modes.fly > 0 ? `<span class="badge badge-arcane">🦅 Voo ${esc(modes.fly)} m</span>` : ""}
                  ${modes.swim > 0 ? `<span class="badge badge-steel">🌊 Natação ${esc(modes.swim)} m</span>` : ""}
                  ${modes.climb > 0 ? `<span class="badge badge-ink">🧗 Escalada ${esc(modes.climb)} m</span>` : ""}
                  ${dv > 0 ? `<span class="tag-chip">👁️ ${dv} m</span>` : ""}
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
              </article>`;
          }).join("") : `<div class="muted-note">Nenhuma espécie encontrada.</div>`}
        </div>`;
    } else {
      const filtered = allOrigins.filter((o) => {
        if (!q) return true;
        return norm(`${o.name} ${o.enName || ""} ${o.source || ""} ${o.flavor || ""} ${o.originFeat || ""} ${(o.skills || []).join(" ")}`).includes(q);
      });

      listHtml = `
        <div class="card-grid">
          ${filtered.length ? filtered.map((o) => `
            <article class="feature-card" style="border-left-color:var(--steel);">
              <div class="spell-card-head">
                <strong>${esc(o.icon || "📜")} ${esc(o.name)}</strong>
                <span class="badge badge-ink">${esc(o.source || "PHB 2024")}</span>
              </div>
              <div class="tag-list" style="margin-bottom:0.25rem;">
                ${(o.attrs && o.attrs.length) ? `<span class="tag-chip">${esc(o.attrs.join(" / "))}</span>` : ""}
                ${o.originFeat ? `<span class="badge badge-gold">🌱 ${esc(o.originFeat)}</span>` : ""}
                ${o.gold ? `<span class="tag-chip">💰 ${esc(o.gold)} po</span>` : ""}
              </div>
              <p style="font-size:0.79rem; margin:0 0 0.2rem;">${esc(o.flavor || "")}</p>
              ${(o.skills && o.skills.length) ? `<div class="muted-note" style="font-size:0.75rem;"><strong>Perícias:</strong> ${esc(o.skills.join(", "))}</div>` : ""}
              ${(o.tool || (o.toolProfsChoice && o.toolProfsChoice.label)) ? `<div class="muted-note" style="font-size:0.74rem;"><strong>Ferramenta:</strong> ${esc((o.toolProfsChoice && o.toolProfsChoice.label) || o.tool)}</div>` : ""}
            </article>`).join("") : `<div class="muted-note">Nenhuma origem encontrada.</div>`}
        </div>`;
    }

    return `
      <div class="inline-controls wrap" style="margin-bottom:0.45rem; justify-content:space-between;">
        <div class="segmented wrap">
          <button type="button" class="seg-btn ${ui.consultaMode === "magias" ? "active" : ""}" data-cdx-cm="magias">🔮 Magias</button>
          <button type="button" class="seg-btn ${ui.consultaMode === "talentos" ? "active" : ""}" data-cdx-cm="talentos">🏆 Talentos (${allF.length})</button>
          <button type="button" class="seg-btn ${ui.consultaMode === "maestrias" ? "active" : ""}" data-cdx-cm="maestrias">⚔️ Maestrias</button>
          <button type="button" class="seg-btn ${ui.consultaMode === "especies" ? "active" : ""}" data-cdx-cm="especies">🧬 Espécies (${allSpecies.length})</button>
          <button type="button" class="seg-btn ${ui.consultaMode === "origens" ? "active" : ""}" data-cdx-cm="origens">🌱 Origens (${allOrigins.length})</button>
        </div>
        ${ui.consultaMode === "magias" ? `
          <select id="cdx-sp-circ" name="codexSpellCircle" aria-label="Filtrar círculo de magia">
            <option value="all">Todos Círculos</option>
            <option value="0" ${ui.spellCircle === "0" ? "selected" : ""}>Truques (0)</option>
            ${[1,2,3,4,5,6,7,8,9].map((c) => `<option value="${c}" ${ui.spellCircle === String(c) ? "selected" : ""}>${c}º Círculo</option>`).join("")}
          </select>` : ""}
        ${ui.consultaMode === "talentos" ? `
          <select id="cdx-ft-cat" name="codexFeatCategory" aria-label="Filtrar categoria de talento">
            <option value="all" ${ui.featCategory === "all" ? "selected" : ""}>Todas Categorias</option>
            <option value="origem" ${ui.featCategory === "origem" ? "selected" : ""}>🌱 Origem</option>
            <option value="estilo" ${ui.featCategory === "estilo" ? "selected" : ""}>⚔️ Estilos de Luta</option>
            <option value="geral" ${ui.featCategory === "geral" ? "selected" : ""}>🏅 Gerais (Nv. 4+)</option>
            <option value="epica" ${ui.featCategory === "epica" ? "selected" : ""}>👑 Dádivas Épicas</option>
          </select>` : ""}
      </div>
      <div class="shelf-controls-row">
        <input type="text" id="cdx-search" name="codexSearch" placeholder="🔍 Pesquisar no acervo..." value="${esc(ui.query)}">
      </div>
      ${listHtml}`;
  }

  /* --------------------------------------------------------------------------
     3. RENDER PRINCIPAL DO CÓDEX VIVO (v4.3)
     -------------------------------------------------------------------------- */
  function render(profOverride) {
    const root = global.document.getElementById("codex-root");
    const st = getStore();
    const gl = getGloss();
    const mats = getMats();
    const prof = profOverride || (st && st.getActiveProfile ? st.getActiveProfile() : null);
    if (!root) return;

    const glossCount = (gl && Array.isArray(gl.LIST)) ? gl.LIST.length : 0;
    const matCount = (mats && Array.isArray(mats.LIST)) ? mats.LIST.length : 0;

    const tabs = [
      { id: "glossario",    label: glossCount ? `📘 Glossário (${glossCount})` : "📘 Glossário" },
      { id: "phb",          label: "📜 PHB 2024 & Economia" },
      { id: "campanha",     label: "✨ Regras da Campanha" },
      { id: "combate",      label: "💥 Combate & Críticos" },
      { id: "materiais",    label: matCount ? `💎 Materiais (${matCount})` : "💎 Materiais" },
      { id: "equipamentos", label: "⚔️ Armas & Defesas" },
      { id: "consultas",    label: "🔮 Acervo (Magias/Raças)" }
    ];

    let bodyHtml = "";
    if (ui.activeTab === "glossario") bodyHtml = renderGlossarioHtml();
    else if (ui.activeTab === "phb") bodyHtml = renderPhbHtml();
    else if (ui.activeTab === "campanha") bodyHtml = renderCampanhaHtml(prof);
    else if (ui.activeTab === "combate") bodyHtml = renderCombateECriticosHtml();
    else if (ui.activeTab === "materiais") bodyHtml = renderMateriaisHtml(prof);
    else if (ui.activeTab === "equipamentos") bodyHtml = renderEquipamentosHtml();
    else bodyHtml = renderConsultasHtml();

    root.innerHTML = `
      <div class="box-header">
        <div>
          <h2>📚 Grande Códex Vivo (D&amp;D 5.5e + Guia da Campanha v4.3)</h2>
          <p class="muted-note">Consulta rápida de regras, termos para iniciantes, 11 condições, 13 tabelas de críticos brutais, espécies, origens e materiais.</p>
        </div>
        <div class="segmented wrap">
          ${tabs.map((tb) => `<button type="button" class="seg-btn ${ui.activeTab === tb.id ? "active" : ""}" data-cdx-tab="${tb.id}">${tb.label}</button>`).join("")}
        </div>
      </div>
      <div id="codex-body">${bodyHtml}</div>
    `;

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

    root.querySelectorAll("[data-cdx-cm]").forEach((b) => {
      b.onclick = () => {
        ui.consultaMode = b.dataset.cdxCm;
        ui.query = "";
        playSfx("click");
        render(prof);
      };
    });

    // Eventos do Rolador das 13 Tabelas de Críticos Brutais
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

    const btnRollBc = root.querySelector("#btn-cdx-roll-bc");
    if (btnRollBc) {
      btnRollBc.onclick = () => {
        const extra = getCamp();
        if (!extra || typeof extra.rollBrutalCrit !== "function") return;
        ui.bcLastResult = extra.rollBrutalCrit(ui.bcDamageType);
        playSfx("crit");
        toast(`💥 ${esc(ui.bcLastResult.damageTypeName)} — d100 = <strong>${ui.bcLastResult.roll}</strong>: <strong>${esc(ui.bcLastResult.title)}</strong>`);
        render(prof);
      };
    }
  }

  function init(shell) {
    if (initialized) return;
    shellRef = shell || global.LIVRO_ALMA_SHELL || null;
    initialized = true;
  }

  global.LIVRO_ALMA_CODEX_UI = {
    init,
    render
  };
})(window);
