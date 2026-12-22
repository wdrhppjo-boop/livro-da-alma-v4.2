/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 9, ENTREGA 110: GRANDE CÓDEX VIVO (UI)
   Arquivo: js/ui/codex-ui.js
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - data/codex/glossario-iniciante.js (LIVRO_ALMA_GLOSSARIO)
     - data/codex/phb-regras-economia.js (LIVRO_ALMA_PHB_REGRAS)
     - data/codex/regras-adicionais.js (LIVRO_ALMA_REGRAS_CAMPANHA)
     - data/codex/regras-maestrias.js (GRIMORIO_REGRAS)
     - data/oficina/materiais.js (GRIMORIO_MATERIAIS)
     - data/armas/registro.js (GRIMORIO_ARMAS)
     - data/magias/motor-magias.js (LIVRO_ALMA_MAGIAS)
     - data/talentos/registro-talentos.js (LIVRO_ALMA_TALENTOS)
   Correções consolidadas:
     - B0.1: Todos os inputs/selects possuem `id` e `name` exclusivos
     - B0.2: Apenas ícones 100% compatíveis com Windows 10
     - B0.4: Integrado ao Glossário Vivo Inline e ao Modo Alto Contraste
     - Respeito estrito ao Zero-Spoiler nos 68 Materiais (jogadores veem
       apenas materiais acessíveis/forjados; Mestre vê todos os 68)
   ============================================================================ */

(function (global) {
  "use strict";

  let shellRef = null;
  let initialized = false;

  const ui = {
    activeTab: "glossario", // glossario | phb | campanha | materiais | equipamentos | consultas
    query: "",
    glossaryCat: "all",
    matFamily: "all",
    matTier: "all",
    equipGroup: "all",
    consultaMode: "magias", // magias | talentos | maestrias
    spellCircle: "all"
  };

  /* --------------------------------------------------------------------------
     1. ACESSORES SEGUROS
     -------------------------------------------------------------------------- */
  function getStore()    { return global.LIVRO_ALMA_STORE || null; }
  function getShell()    { return shellRef || global.LIVRO_ALMA_SHELL || null; }
  function getGloss()    { return global.LIVRO_ALMA_GLOSSARIO || null; }
  function getPhb()      { return global.LIVRO_ALMA_PHB_REGRAS || null; }
  function getCamp()     { return global.LIVRO_ALMA_REGRAS_CAMPANHA || null; }
  function getRegras()   { return global.GRIMORIO_REGRAS || null; }
  function getMats()     { return global.GRIMORIO_MATERIAIS || null; }
  function getArmas()    { return global.GRIMORIO_ARMAS || null; }
  function getSpells()   { return global.LIVRO_ALMA_MAGIAS || null; }
  function getFeats()    { return global.LIVRO_ALMA_TALENTOS || null; }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function norm(str) {
    return String(str || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
  }

  function fmtMod(n) {
    const v = Math.round(Number(n) || 0);
    return v >= 0 ? `+${v}` : `${v}`;
  }

  function playSfx(name) {
    const sh = getShell();
    if (sh && typeof sh.playSfx === "function") sh.playSfx(name);
  }

  function isGm() {
    const st = getStore();
    return Boolean(st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked());
  }

  /* --------------------------------------------------------------------------
     2. SUB-RENDERIZADORES DAS 6 SEÇÕES DO CÓDEX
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

      <h3 style="margin:0.5rem 0 0.35rem;">⚔️ 12 Ações de Combate (D&amp;D 5.5e)</h3>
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
            ${(phb.CURRENCY_CONVERSION || []).map((c) => `<span class="tag-chip"><strong>${esc(c.name)}</strong>:${esc(c.summary)}</span>`).join("")}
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
                <div><strong>[${esc(s.kind)}]${esc(s.name)}</strong><div class="muted-note" style="font-size:0.74rem;">${esc(s.note)}</div></div>
                <span class="badge badge-gold">${s.costPo} po</span>
              </div>`).join("")}
            ${gear.map((g) => `
              <div class="vault-item" style="margin-bottom:0.25rem;">
                <div><strong>${esc(g.name)}</strong> <small class="muted-note">(${g.weightKg} kg)</small><div class="muted-note" style="font-size:0.74rem;">${esc(g.desc)}</div></div>
                <span class="badge badge-ink">${g.costPo} po</span>
              </div>`).join("")}
          </div>
        </div>
      </div>`;
  }

  function renderCampanhaHtml() {
    const camp = getCamp();
    const chapters = (camp && Array.isArray(camp.CHAPTERS)) ? camp.CHAPTERS : [];
    const q = norm(ui.query);
    const filtered = chapters.filter((c) => !q || norm(`${c.title} ${c.summary} ${(c.rules || []).join(" ")}`).includes(q));

    return `
      <div class="shelf-controls-row">
        <input type="text" id="cdx-search" name="codexSearch" placeholder="🔍 Filtrar regras exclusivas da campanha (Relíquias, Oficina, Bancadas, Venenos, Títulos)..." value="${esc(ui.query)}">
      </div>
      <div style="display:flex; flex-direction:column; gap:0.6rem;">
        ${filtered.map((ch) => `
          <article class="feature-card" style="border-left-color:var(--arcane);">
            <div class="box-header" style="margin-bottom:0.2rem;">
              <strong>${esc(ch.icon || "✨")} ${esc(ch.title)}</strong>
              <span class="badge badge-arcane">${esc(ch.tag || "Campanha")}</span>
            </div>
            <p class="muted-note" style="margin-bottom:0.3rem;">${esc(ch.summary)}</p>
            <ul style="margin:0; padding-left:1.15rem; font-size:0.81rem;">
              ${(ch.rules || []).map((r) => `<li style="margin-bottom:0.22rem;">${esc(r)}</li>`).join("")}
            </ul>
          </article>`).join("")}
      </div>`;
  }

  function renderMateriaisHtml(prof) {
    const matApi = getMats();
    if (!matApi) return `<div class="muted-note">Catálogo de 68 Materiais não carregado.</div>`;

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
          ${["D", "C", "B", "A", "S"].map((t) => `<option value="${t}" ${ui.matTier === t ? "selected" : ""}>Tier ${t}</option>`).join("")}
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
              <span class="tag-chip">${m.costMult}× PDE</span>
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
        <input type="text" id="cdx-search" name="codexSearch" placeholder="🔍 Filtrar 92+ armas, armaduras, escudos e focos..." value="${esc(ui.query)}">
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
              ${w.baseAC ? `<span class="badge badge-steel">CA ${w.baseAC}</span>` : ""}
              ${w.acBonus ? `<span class="badge badge-steel">+${w.acBonus} CA</span>` : ""}
              <span class="tag-chip">⚖️ ${w.weightKg || 1} kg</span>
            </div>
            ${w.baseMastery ? `<div class="muted-note" style="font-size:0.76rem;"><strong>Maestria:</strong> ${esc(w.baseMastery)}</div>` : ""}
            ${(w.properties && w.properties.length) ? `<div class="muted-note" style="font-size:0.75rem;">Propriedades: ${esc(w.properties.join(", "))}</div>` : ""}
          </article>`).join("")}
      </div>`;
  }

  function renderConsultasHtml() {
    const q = norm(ui.query);
    const spellsApi = getSpells();
    const featsApi = getFeats();
    const regApi = getRegras();

    let listHtml = "";
    if (ui.consultaMode === "magias") {
      const allSp = (spellsApi && (typeof spellsApi.getAll === "function" ? spellsApi.getAll() : spellsApi.LIST)) || [];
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
      const allF = (featsApi && (typeof featsApi.getAll === "function" ? featsApi.getAll() : featsApi.LIST)) || [];
      const filtered = allF.filter((f) => !q || norm(`${f.name} ${f.category} ${f.summary || ""} ${f.desc || ""}`).includes(q));
      listHtml = `
        <div class="card-grid">
          ${filtered.map((f) => `
            <article class="feat-card" style="border-left-color:var(--gold);">
              <div class="spell-card-head">
                <strong>🏆 ${esc(f.name)}</strong>
                <span class="badge badge-ink">${esc(f.category || "geral")}</span>
              </div>
              ${f.prereq ? `<div class="muted-note" style="font-size:0.74rem;">Prérreq.: ${esc(f.prereq)}</div>` : ""}
              <p style="font-size:0.8rem;">${esc(f.summary || f.desc || "")}</p>
            </article>`).join("")}
        </div>`;
    } else {
      const masteries = (regApi && regApi.MASTERIES_DB) ? regApi.MASTERIES_DB : {};
      const keys = Object.keys(masteries).filter((k) => !q || norm(`${k} ${masteries[k]}`).includes(q));
      listHtml = `
        <div class="card-grid">
          ${keys.length ? keys.map((k) => `
            <article class="feature-card" style="border-left-color:var(--wax);">
              <strong>⚔️ Maestria: ${esc(k)}</strong>
              <p style="font-size:0.8rem;">${esc(typeof masteries[k] === "string" ? masteries[k] : (masteries[k].desc || masteries[k].summary || ""))}</p>
            </article>`).join("") : `<div class="muted-note">Nenhuma maestria encontrada.</div>`}
        </div>`;
    }

    return `
      <div class="inline-controls wrap" style="margin-bottom:0.45rem; justify-content:space-between;">
        <div class="segmented">
          <button type="button" class="seg-btn ${ui.consultaMode === "magias" ? "active" : ""}" data-cdx-cm="magias">🔮 Magias</button>
          <button type="button" class="seg-btn ${ui.consultaMode === "talentos" ? "active" : ""}" data-cdx-cm="talentos">🏆 Talentos (106)</button>
          <button type="button" class="seg-btn ${ui.consultaMode === "maestrias" ? "active" : ""}" data-cdx-cm="maestrias">⚔️ Maestrias</button>
        </div>
        ${ui.consultaMode === "magias" ? `
          <select id="cdx-sp-circ" name="codexSpellCircle" aria-label="Filtrar círculo de magia">
            <option value="all">Todos Círculos</option>
            <option value="0" ${ui.spellCircle === "0" ? "selected" : ""}>Truques (0)</option>
            ${[1,2,3,4,5,6,7,8,9].map((c) => `<option value="${c}" ${ui.spellCircle === String(c) ? "selected" : ""}>${c}º Círculo</option>`).join("")}
          </select>` : ""}
      </div>
      <div class="shelf-controls-row">
        <input type="text" id="cdx-search" name="codexSearch" placeholder="🔍 Pesquisar no acervo..." value="${esc(ui.query)}">
      </div>
      ${listHtml}`;
  }

  /* --------------------------------------------------------------------------
     3. RENDER PRINCIPAL DO CÓDEX VIVO
     -------------------------------------------------------------------------- */
  function render(profOverride) {
    const root = global.document.getElementById("codex-root");
    const st = getStore();
    const prof = profOverride || (st && st.getActiveProfile ? st.getActiveProfile() : null);
    if (!root) return;

    const tabs = [
      { id: "glossario",    label: "📘 Glossário (40)" },
      { id: "phb",          label: "📜 PHB 2024 & Economia" },
      { id: "campanha",     label: "✨ Regras da Campanha" },
      { id: "materiais",    label: "💎 68 Materiais" },
      { id: "equipamentos", label: "⚔️ Armas & Defesas" },
      { id: "consultas",    label: "🔮 Magias & Talentos" }
    ];

    let bodyHtml = "";
    if (ui.activeTab === "glossario") bodyHtml = renderGlossarioHtml();
    else if (ui.activeTab === "phb") bodyHtml = renderPhbHtml();
    else if (ui.activeTab === "campanha") bodyHtml = renderCampanhaHtml();
    else if (ui.activeTab === "materiais") bodyHtml = renderMateriaisHtml(prof);
    else if (ui.activeTab === "equipamentos") bodyHtml = renderEquipamentosHtml();
    else bodyHtml = renderConsultasHtml();

    root.innerHTML = `
      <div class="box-header">
        <div>
          <h2>📚 Grande Códex Vivo (D&amp;D 5.5e + Guia da Campanha)</h2>
          <p class="muted-note">Consulta rápida de regras, termos para iniciantes, equipamentos, magias e materiais.</p>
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
        if (re) { re.focus(); try { re.setSelectionRange(pos, pos); } catch (_) {} }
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

    root.querySelectorAll("[data-cdx-cm]").forEach((b) => {
      b.onclick = () => { ui.consultaMode = b.dataset.cdxCm; playSfx("click"); render(prof); };
    });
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
