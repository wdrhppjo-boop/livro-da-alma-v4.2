/* ============================================================================
   LIVRO DA ALMA v8.12 — OFICINA DE HOMEBREW INTEGRADA
   Arquivo: js/core/homebrew-engine.js
   Exportação Global: window.LIVRO_ALMA_HOMEBREW (+ module.exports p/ node:test)
   Recursos:
     - Criação, edição e exclusão de Magias, Talentos, Itens/Armas e Subclasses
       personalizados, no mesmo estilo visual do Grimório
     - Integração viva com os catálogos do app (Grimório, Talentos, Mochila e
       Subclasses de Classe) e exportação/importação de Pacotes Homebrew (.json)
     - Salvo automaticamente em `campaign.homebrew` (acompanha backups locais e Drive)
   ============================================================================ */

(function (global) {
  "use strict";

  const KINDS = ["spells", "feats", "items", "subclasses"];

  function getStore()   { return global.LIVRO_ALMA_STORE || null; }
  function getShell()   { return global.LIVRO_ALMA_SHELL || null; }
  function getClasses() { return global.LIVRO_ALMA_CLASSES || null; }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function playSfx(name) {
    const sh = getShell();
    if (sh && typeof sh.playSfx === "function") sh.playSfx(name);
  }

  function toast(html, ms) {
    const sh = getShell();
    if (sh && typeof sh.toast === "function") sh.toast(html, ms);
  }

  /* --------------------------------------------------------------------------
     1. LÓGICA PURA DE CRUD, NORMALIZAÇÃO & PACOTES (TESTÁVEL EM node:test)
     -------------------------------------------------------------------------- */
  function ensureBucket(campaign) {
    if (!campaign || typeof campaign !== "object") {
      return { spells: [], feats: [], items: [], subclasses: [] };
    }
    if (!campaign.homebrew || typeof campaign.homebrew !== "object") {
      campaign.homebrew = { items: [], relics: [], spells: [], recipes: [], titles: [], feats: [], subclasses: [] };
    }
    KINDS.forEach((k) => {
      if (!Array.isArray(campaign.homebrew[k])) campaign.homebrew[k] = [];
    });
    return campaign.homebrew;
  }

  function normalizeSpell(raw) {
    const o = raw || {};
    const name = String(o.n || o.name || "").trim();
    if (!name) return null;
    const classesList = Array.isArray(o.cl)
      ? o.cl
      : String(o.cl || o.classes || "Mago, Feiticeiro, Clérigo, Bardo, Druida, Bruxo, Artífice")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
    const circle = Math.max(0, Math.min(9, parseInt(o.c != null ? o.c : (o.l != null ? o.l : o.circle), 10) || 0));
    const descText = String(o.d || o.desc || "").trim();
    return {
      id: String(o.id || `hb_sp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`),
      n: name,
      c: circle,
      l: circle,
      s: String(o.s || o.school || "Evocação").trim(),
      t: String(o.t || o.castTime || "1 Ação").trim(),
      r: String(o.r || o.range || "18 m").trim(),
      comp: String(o.comp || "V, S").trim(),
      dur: String(o.dur || o.duration || "Instantânea").trim(),
      conc: Boolean(o.conc),
      rit: Boolean(o.rit),
      cl: classesList,
      d: descText,
      desc: descText,
      dmg: String(o.dmg || "").trim(),
      dmgType: String(o.dmgType || "").trim(),
      heal: String(o.heal || "").trim(),
      save: String(o.save || "").trim(),
      atk: Boolean(o.atk),
      up: String(o.up || "").trim(),
      homebrew: true
    };
  }

  function normalizeFeat(raw) {
    const o = raw || {};
    const name = String(o.name || "").trim();
    if (!name) return null;
    return {
      id: String(o.id || `hb_ft_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`),
      name,
      category: String(o.category || "geral").trim(),
      prereq: String(o.prereq || "Nenhum").trim(),
      summary: String(o.summary || "").trim(),
      benefits: Array.isArray(o.benefits)
        ? o.benefits.filter(Boolean)
        : String(o.benefits || "").split("\n").map((s) => s.trim()).filter(Boolean),
      homebrew: true
    };
  }

  function normalizeItem(raw) {
    const o = raw || {};
    const name = String(o.name || "").trim();
    if (!name) return null;
    return {
      id: String(o.id || `hb_it_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`),
      name,
      category: String(o.category || "weapon").trim(),
      rarity: String(o.rarity || "Incomum").trim(),
      damage: String(o.damage || "").trim(),
      damageType: String(o.damageType || "").trim(),
      weightKg: Math.max(0, Number(o.weightKg) || 0),
      valuePo: Math.max(0, Number(o.valuePo) || 0),
      properties: String(o.properties || "").trim(),
      desc: String(o.desc || "").trim(),
      homebrew: true
    };
  }

  function normalizeSubclass(raw) {
    const o = raw || {};
    const name = String(o.name || "").trim();
    const classId = String(o.classId || "guerreiro").trim().toLowerCase();
    if (!name) return null;
    const featuresByLevel = {};
    if (o.featuresByLevel && typeof o.featuresByLevel === "object") {
      Object.keys(o.featuresByLevel).forEach((lvl) => {
        const list = o.featuresByLevel[lvl];
        if (Array.isArray(list) && list.length) featuresByLevel[lvl] = list;
      });
    } else if (o.featuresText) {
      // Formato simples por linha: "3: Nome — Descrição"
      String(o.featuresText).split("\n").forEach((line) => {
        const trimmed = line.trim();
        if (!trimmed) return;
        const m = trimmed.match(/^(\d{1,2})\s*[:\-]\s*(.+)$/);
        const lvl = m ? String(Math.max(1, Math.min(20, parseInt(m[1], 10)))) : "3";
        const content = m ? m[2] : trimmed;
        const parts = content.split(/—| - /);
        const fName = (parts[0] || content).trim();
        const fDesc = parts.slice(1).join(" — ").trim();
        if (!featuresByLevel[lvl]) featuresByLevel[lvl] = [];
        featuresByLevel[lvl].push({ name: fName, desc: fDesc || fName });
      });
    }
    return {
      id: String(o.id || `hb_sub_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`),
      classId,
      name,
      summary: String(o.summary || "").trim(),
      featuresByLevel,
      homebrew: true
    };
  }

  function normalizeByKind(kind, raw) {
    if (kind === "spells") return normalizeSpell(raw);
    if (kind === "feats") return normalizeFeat(raw);
    if (kind === "items") return normalizeItem(raw);
    if (kind === "subclasses") return normalizeSubclass(raw);
    return null;
  }

  function upsertEntry(kind, raw, campaign, store) {
    if (!KINDS.includes(kind)) return { ok: false, reason: "Categoria inválida." };
    const bucket = ensureBucket(campaign);
    const normObj = normalizeByKind(kind, raw);
    if (!normObj) return { ok: false, reason: "Informe o nome do conteúdo homebrew." };

    const list = bucket[kind];
    const idx = list.findIndex((x) => x && x.id === normObj.id);
    if (idx >= 0) list[idx] = normObj;
    else list.unshift(normObj);

    if (store && typeof store.save === "function") store.save(`homebrew:upsert:${kind}`);
    if (store && typeof store.emit === "function") store.emit("homebrew:changed", { kind, entry: normObj });
    return { ok: true, entry: normObj };
  }

  function deleteEntry(kind, id, campaign, store) {
    if (!KINDS.includes(kind)) return false;
    const bucket = ensureBucket(campaign);
    const before = bucket[kind].length;
    bucket[kind] = bucket[kind].filter((x) => x && x.id !== id);
    const removed = bucket[kind].length < before;
    if (removed && store) {
      if (typeof store.save === "function") store.save(`homebrew:delete:${kind}`);
      if (typeof store.emit === "function") store.emit("homebrew:changed", { kind, removedId: id });
    }
    return removed;
  }

  function getCampaignSafe(storeArg) {
    const st = storeArg || getStore();
    return st && typeof st.getCampaign === "function" ? st.getCampaign() : null;
  }

  function getSpells(storeArg) {
    const camp = getCampaignSafe(storeArg);
    return camp ? ensureBucket(camp).spells.map(normalizeSpell).filter(Boolean) : [];
  }

  function getFeats(storeArg) {
    const camp = getCampaignSafe(storeArg);
    return camp ? ensureBucket(camp).feats.map(normalizeFeat).filter(Boolean) : [];
  }

  function getItems(storeArg) {
    const camp = getCampaignSafe(storeArg);
    return camp ? ensureBucket(camp).items.map(normalizeItem).filter(Boolean) : [];
  }

  function getSubclasses(classId, storeArg) {
    const camp = getCampaignSafe(storeArg);
    const all = camp ? ensureBucket(camp).subclasses.map(normalizeSubclass).filter(Boolean) : [];
    if (!classId) return all;
    const cid = String(classId).toLowerCase();
    return all.filter((s) => s.classId === cid);
  }

  function exportHomebrewPack(campaign) {
    const bucket = ensureBucket(campaign);
    return {
      format: "LIVRO_ALMA_HOMEBREW_PACK",
      version: 1,
      exportedAt: new Date().toISOString(),
      spells: bucket.spells || [],
      feats: bucket.feats || [],
      items: bucket.items || [],
      subclasses: bucket.subclasses || []
    };
  }

  function importHomebrewPack(packObj, campaign, store) {
    if (!packObj || typeof packObj !== "object") return { ok: false, imported: 0, reason: "Pacote inválido." };
    let imported = 0;
    KINDS.forEach((k) => {
      if (!Array.isArray(packObj[k])) return;
      packObj[k].forEach((raw) => {
        const r = upsertEntry(k, raw, campaign, null);
        if (r.ok) imported++;
      });
    });
    if (store && typeof store.save === "function") store.save("homebrew:import-pack");
    if (store && typeof store.emit === "function") store.emit("homebrew:changed", { imported });
    return { ok: true, imported };
  }

  /* --------------------------------------------------------------------------
     2. INTERFACE DA OFICINA DE HOMEBREW (INTEGRADA EM ARSENAL & MODAL MESTRE)
     -------------------------------------------------------------------------- */
  const uiState = {
    activeTab: "spells",
    editingId: null
  };

  function getAllClassOptions() {
    const cls = getClasses();
    if (cls && typeof cls.getAllClasses === "function") {
      return cls.getAllClasses().map((c) => ({ id: c.id, name: c.name }));
    }
    return [
      { id: "guerreiro", name: "Guerreiro" }, { id: "mago", name: "Mago" },
      { id: "clerigo", name: "Clérigo" }, { id: "ladino", name: "Ladino" },
      { id: "barbaro", name: "Bárbaro" }, { id: "bardo", name: "Bardo" },
      { id: "bruxo", name: "Bruxo" }, { id: "druida", name: "Druida" },
      { id: "feiticeiro", name: "Feiticeiro" }, { id: "monge", name: "Monge" },
      { id: "paladino", name: "Paladino" }, { id: "patrulheiro", name: "Patrulheiro" },
      { id: "artifice", name: "Artífice" }
    ];
  }

  function renderFormHtml(tab, editObj) {
    const e = editObj || {};
    if (tab === "spells") {
      return `
        <div class="field-pair">
          <label for="hb-sp-name">Nome da Magia
            <input type="text" id="hb-sp-name" value="${esc(e.n || "")}" placeholder="Ex.: Chama do Sepulcro">
          </label>
          <label for="hb-sp-circle">Círculo (0 = Truque)
            <select id="hb-sp-circle">
              ${[0,1,2,3,4,5,6,7,8,9].map((c) => `<option value="${c}" ${Number(e.c || 0) === c ? "selected" : ""}>${c === 0 ? "Truque (0º)" : `${c}º Círculo`}</option>`).join("")}
            </select>
          </label>
        </div>
        <div class="field-pair">
          <label for="hb-sp-school">Escola
            <select id="hb-sp-school">
              ${["Abjuração","Adivinhação","Conjuração","Encantamento","Evocação","Ilusão","Necromancia","Transmutação"].map((s) => `<option value="${s}" ${(e.s || "Evocação") === s ? "selected" : ""}>${s}</option>`).join("")}
            </select>
          </label>
          <label for="hb-sp-time">Tempo de Conjuração
            <input type="text" id="hb-sp-time" value="${esc(e.t || "1 Ação")}">
          </label>
        </div>
        <div class="field-pair">
          <label for="hb-sp-range">Alcance
            <input type="text" id="hb-sp-range" value="${esc(e.r || "18 m")}">
          </label>
          <label for="hb-sp-dur">Duração
            <input type="text" id="hb-sp-dur" value="${esc(e.dur || "Instantânea")}">
          </label>
        </div>
        <div class="field-pair">
          <label for="hb-sp-dmg">Dano / Cura (ex.: 3d6)
            <input type="text" id="hb-sp-dmg" value="${esc(e.dmg || "")}" placeholder="Ex.: 2d8">
          </label>
          <label for="hb-sp-dmgtype">Tipo de Dano / Salvaguarda
            <input type="text" id="hb-sp-dmgtype" value="${esc(e.dmgType || "")}" placeholder="Ex.: necrótico">
          </label>
        </div>
        <div class="field-pair">
          <label for="hb-sp-save">Salvaguarda do Alvo (Opcional)
            <select id="hb-sp-save">
              <option value="">Nenhuma</option>
              ${["FOR","DES","CON","INT","SAB","CAR"].map((a) => `<option value="${a}" ${e.save === a ? "selected" : ""}>TR de ${a}</option>`).join("")}
            </select>
          </label>
          <label for="hb-sp-classes">Classes (separadas por vírgula)
            <input type="text" id="hb-sp-classes" value="${esc(Array.isArray(e.cl) ? e.cl.join(", ") : "Mago, Feiticeiro, Bruxo, Clérigo, Bardo, Druida, Artífice")}">
          </label>
        </div>
        <div class="inline-controls wrap" style="margin:0.25rem 0;">
          <label class="check-pill" for="hb-sp-atk"><input type="checkbox" id="hb-sp-atk" ${e.atk ? "checked" : ""}><span>Requer Ataque Mágico</span></label>
          <label class="check-pill" for="hb-sp-conc"><input type="checkbox" id="hb-sp-conc" ${e.conc ? "checked" : ""}><span>Concentração</span></label>
          <label class="check-pill" for="hb-sp-rit"><input type="checkbox" id="hb-sp-rit" ${e.rit ? "checked" : ""}><span>Ritual</span></label>
        </div>
        <label for="hb-sp-desc">Descrição e Efeito
          <textarea id="hb-sp-desc" rows="3" placeholder="Descreva o efeito da magia...">${esc(e.d || "")}</textarea>
        </label>`;
    }

    if (tab === "feats") {
      return `
        <div class="field-pair">
          <label for="hb-ft-name">Nome do Talento
            <input type="text" id="hb-ft-name" value="${esc(e.name || "")}" placeholder="Ex.: Mestre da Alvorada">
          </label>
          <label for="hb-ft-cat">Categoria
            <select id="hb-ft-cat">
              ${[["origem","Origem"],["geral","Geral"],["estilo","Estilo de Luta"],["epica","Dádiva Épica"]].map(([v, l]) => `<option value="${v}" ${(e.category || "geral") === v ? "selected" : ""}>${l}</option>`).join("")}
            </select>
          </label>
        </div>
        <label for="hb-ft-prereq">Pré-requisito
          <input type="text" id="hb-ft-prereq" value="${esc(e.prereq || "Nenhum")}" placeholder="Ex.: Nível 4+, FOR 13+">
        </label>
        <label for="hb-ft-sum">Resumo
          <input type="text" id="hb-ft-sum" value="${esc(e.summary || "")}" placeholder="Resumo curto do talento...">
        </label>
        <label for="hb-ft-ben">Benefícios (um por linha)
          <textarea id="hb-ft-ben" rows="3" placeholder="+1 em um atributo...\nUma vez por turno...">${esc(Array.isArray(e.benefits) ? e.benefits.join("\n") : "")}</textarea>
        </label>`;
    }

    if (tab === "items") {
      return `
        <div class="field-pair">
          <label for="hb-it-name">Nome do Item / Arma
            <input type="text" id="hb-it-name" value="${esc(e.name || "")}" placeholder="Ex.: Lâmina do Crepúsculo">
          </label>
          <label for="hb-it-cat">Tipo
            <select id="hb-it-cat">
              ${[["weapon","Arma"],["armor","Armadura / Escudo"],["magic","Item Mágico"],["consumable","Consumível"],["quest","Relíquia / Equipamento"]].map(([v, l]) => `<option value="${v}" ${(e.category || "weapon") === v ? "selected" : ""}>${l}</option>`).join("")}
            </select>
          </label>
        </div>
        <div class="field-pair">
          <label for="hb-it-dmg">Dano (se Arma, ex.: 1d8)
            <input type="text" id="hb-it-dmg" value="${esc(e.damage || "")}" placeholder="Ex.: 1d8 + 1d4">
          </label>
          <label for="hb-it-dmgtype">Tipo de Dano
            <input type="text" id="hb-it-dmgtype" value="${esc(e.damageType || "")}" placeholder="Ex.: cortante, radiante">
          </label>
        </div>
        <div class="field-pair">
          <label for="hb-it-rarity">Raridade
            <select id="hb-it-rarity">
              ${["Comum","Incomum","Raro","Muito Raro","Lendário","Artefato"].map((r) => `<option value="${r}" ${(e.rarity || "Incomum") === r ? "selected" : ""}>${r}</option>`).join("")}
            </select>
          </label>
          <label for="hb-it-val">Valor (PO) / Peso (kg)
            <div class="inline-controls" style="gap:0.35rem;">
              <input type="number" id="hb-it-val" min="0" value="${Number(e.valuePo || 0)}" placeholder="PO" style="flex:1;">
              <input type="number" id="hb-it-wt" min="0" step="0.1" value="${Number(e.weightKg || 0)}" placeholder="kg" style="flex:1;">
            </div>
          </label>
        </div>
        <label for="hb-it-props">Propriedades / Maestria
          <input type="text" id="hb-it-props" value="${esc(e.properties || "")}" placeholder="Ex.: Acuidade, Leve, Sintonização">
        </label>
        <label for="hb-it-desc">Descrição e Efeitos
          <textarea id="hb-it-desc" rows="3" placeholder="Descreva propriedades mágicas, cargas ou uso...">${esc(e.desc || "")}</textarea>
        </label>`;
    }

    // Subclasses
    const clsOpts = getAllClassOptions();
    const featLines = [];
    if (e.featuresByLevel && typeof e.featuresByLevel === "object") {
      Object.keys(e.featuresByLevel).sort((a, b) => Number(a) - Number(b)).forEach((lvl) => {
        (e.featuresByLevel[lvl] || []).forEach((f) => {
          featLines.push(`${lvl}: ${f.name}${f.desc && f.desc !== f.name ? ` — ${f.desc}` : ""}`);
        });
      });
    }
    return `
      <div class="field-pair">
        <label for="hb-sub-name">Nome da Subclasse
          <input type="text" id="hb-sub-name" value="${esc(e.name || "")}" placeholder="Ex.: Juramento das Cinzas">
        </label>
        <label for="hb-sub-cls">Classe Base
          <select id="hb-sub-cls">
            ${clsOpts.map((c) => `<option value="${esc(c.id)}" ${(e.classId || "guerreiro") === c.id ? "selected" : ""}>${esc(c.name)}</option>`).join("")}
          </select>
        </label>
      </div>
      <label for="hb-sub-sum">Conceito / Resumo
        <input type="text" id="hb-sub-sum" value="${esc(e.summary || "")}" placeholder="Tema e estilo de jogo da subclasse...">
      </label>
      <label for="hb-sub-feats">Habilidades por Nível (uma por linha, formato "Nível: Nome — Descrição")
        <textarea id="hb-sub-feats" rows="4" placeholder="3: Chama Guardiã — Como ação bônus, envolve sua arma em brasa (+1d4 fogo).\n7: Escudo de Cinzas — Resistência a dano de fogo.">${esc(featLines.join("\n"))}</textarea>
      </label>`;
  }

  function renderWorkshop(container, opts) {
    const st = getStore();
    const sh = getShell();
    if (!container || !st) return;
    const inModal = Boolean(opts && opts.inModal);

    if (typeof st.isGmUnlocked === "function" && !st.isGmUnlocked()) {
      container.innerHTML = `
        <div class="parchment-box no-glossary" style="text-align:center; padding:1.4rem 1rem;" data-testid="homebrew-gm-locked">
          <h3 style="margin:0 0 0.35rem;">Oficina de Homebrew — Exclusivo do Mestre</h3>
          <p class="muted-note" style="font-size:0.84rem; max-width:440px; margin:0 auto 0.75rem;">
            A criação e edição de magias, talentos, itens e subclasses homebrew é exclusiva do Modo Mestre. Destrave o Escudo do Mestre com o PIN para acessar a oficina.
          </p>
          <button type="button" id="btn-hb-unlock-gm" class="btn btn-gold">Destravar Modo Mestre (PIN)</button>
        </div>`;
      const btnUnlock = container.querySelector("#btn-hb-unlock-gm");
      if (btnUnlock) {
        btnUnlock.onclick = () => {
          if (sh && typeof sh.openGmPinModal === "function") sh.openGmPinModal();
        };
      }
      return;
    }

    const camp = st.getCampaign();
    const bucket = ensureBucket(camp);
    const prof = st.getActiveProfile();
    const tab = uiState.activeTab;
    const list = bucket[tab] || [];
    const editObj = uiState.editingId ? list.find((x) => x && x.id === uiState.editingId) : null;

    container.innerHTML = `
      <div class="no-glossary la-homebrew-root">
        <div class="la-split-bar" style="margin-bottom:0.55rem;">
          <div class="la-bar-left">
            ${inModal ? "" : `<h3 style="margin:0;">Oficina de Homebrew</h3>`}
            <span class="muted-note" style="font-size:0.8rem;">Crie magias, talentos, itens e subclasses integrados ao Grimório.</span>
          </div>
          <div class="la-bar-right inline-controls wrap">
            <button type="button" id="btn-hb-export" class="btn btn-ink btn-sm">Exportar Pacote (.json)</button>
            <button type="button" id="btn-hb-import" class="btn btn-gold btn-sm">Importar Pacote</button>
            <input type="file" id="inp-hb-import" accept=".json,application/json" class="hidden">
          </div>
        </div>

        <div class="segmented wrap" style="margin-bottom:0.7rem;" role="tablist">
          <button type="button" class="seg-btn ${tab === "spells" ? "active" : ""}" data-hb-tab="spells">Magias (${bucket.spells.length})</button>
          <button type="button" class="seg-btn ${tab === "feats" ? "active" : ""}" data-hb-tab="feats">Talentos (${bucket.feats.length})</button>
          <button type="button" class="seg-btn ${tab === "items" ? "active" : ""}" data-hb-tab="items">Itens &amp; Armas (${bucket.items.length})</button>
          <button type="button" class="seg-btn ${tab === "subclasses" ? "active" : ""}" data-hb-tab="subclasses">Subclasses (${bucket.subclasses.length})</button>
        </div>

        <div class="two-col-layout">
          <div class="parchment-box">
            <div class="box-header" style="margin-bottom:0.45rem;">
              <strong>${editObj ? "Editando Criação" : "Nova Criação Homebrew"}</strong>
              ${editObj ? `<button type="button" id="btn-hb-cancel-edit" class="btn btn-ink btn-sm">Cancelar Edição</button>` : ""}
            </div>
            <div class="la-hb-form" style="display:flex; flex-direction:column; gap:0.45rem;">
              ${renderFormHtml(tab, editObj)}
              <div style="display:flex; justify-content:flex-end; margin-top:0.3rem;">
                <button type="button" id="btn-hb-save" class="btn btn-wax">${editObj ? "Atualizar Criação" : "Salvar na Oficina"}</button>
              </div>
            </div>
          </div>

          <div class="parchment-box">
            <div class="box-header" style="margin-bottom:0.45rem;">
              <strong>Criações Salvas (${list.length})</strong>
              <span class="badge badge-gold">Integrado ao App</span>
            </div>
            ${list.length ? `
              <div class="la-hb-list">
                ${list.map((entry) => {
                  const title = entry.n || entry.name || "Sem nome";
                  const sub = tab === "spells"
                    ? `${entry.c === 0 ? "Truque" : `${entry.c}º Círculo`} • ${entry.s || ""}${entry.dmg ? ` • ${entry.dmg}` : ""}`
                    : tab === "feats"
                      ? `${entry.category || "geral"} • Prereq: ${entry.prereq || "Nenhum"}`
                      : tab === "items"
                        ? `${entry.rarity || "Incomum"}${entry.damage ? ` • ${entry.damage} ${entry.damageType || ""}` : ""} • ${entry.valuePo || 0} po`
                        : `Classe: ${entry.classId} • ${Object.keys(entry.featuresByLevel || {}).length} patamar(es)`;
                  const bodyText = entry.d || entry.summary || entry.desc || "";
                  return `
                    <div class="la-hb-card">
                      <div class="la-hb-card-head">
                        <div style="min-width:0; flex:1;">
                          <strong>${esc(title)}</strong>
                          <div class="muted-note" style="font-size:0.75rem;">${esc(sub)}</div>
                        </div>
                        <div class="inline-controls" style="gap:0.25rem;">
                          ${(tab === "items" || tab === "spells" || tab === "feats") && prof ? `
                            <button type="button" class="btn btn-emerald btn-sm" data-hb-grant="${esc(entry.id)}" title="Adicionar ao personagem ativo">+ Ficha</button>` : ""}
                          <button type="button" class="btn btn-ink btn-sm" data-hb-edit="${esc(entry.id)}">Editar</button>
                          <button type="button" class="btn btn-ink btn-sm" data-hb-del="${esc(entry.id)}" aria-label="Excluir ${esc(title)}">✕</button>
                        </div>
                      </div>
                      ${bodyText ? `<p class="muted-note" style="font-size:0.79rem; margin:0.3rem 0 0;">${esc(bodyText)}</p>` : ""}
                    </div>`;
                }).join("")}
              </div>` : `
              <p class="muted-note" style="margin:0.4rem 0;">Nenhuma criação nesta categoria ainda. Preencha o formulário ao lado para publicar sua primeira criação homebrew!</p>`}
          </div>
        </div>
      </div>`;

    container.querySelectorAll("[data-hb-tab]").forEach((btn) => {
      btn.onclick = () => {
        uiState.activeTab = btn.dataset.hbTab;
        uiState.editingId = null;
        renderWorkshop(container, opts);
      };
    });

    const cancelBtn = container.querySelector("#btn-hb-cancel-edit");
    if (cancelBtn) {
      cancelBtn.onclick = () => {
        uiState.editingId = null;
        renderWorkshop(container, opts);
      };
    }

    const saveBtn = container.querySelector("#btn-hb-save");
    if (saveBtn) {
      saveBtn.onclick = () => {
        let payload = { id: uiState.editingId || undefined };
        if (tab === "spells") {
          payload = Object.assign(payload, {
            n: (container.querySelector("#hb-sp-name") || {}).value,
            c: (container.querySelector("#hb-sp-circle") || {}).value,
            s: (container.querySelector("#hb-sp-school") || {}).value,
            t: (container.querySelector("#hb-sp-time") || {}).value,
            r: (container.querySelector("#hb-sp-range") || {}).value,
            dur: (container.querySelector("#hb-sp-dur") || {}).value,
            dmg: (container.querySelector("#hb-sp-dmg") || {}).value,
            dmgType: (container.querySelector("#hb-sp-dmgtype") || {}).value,
            save: (container.querySelector("#hb-sp-save") || {}).value,
            cl: (container.querySelector("#hb-sp-classes") || {}).value,
            atk: Boolean((container.querySelector("#hb-sp-atk") || {}).checked),
            conc: Boolean((container.querySelector("#hb-sp-conc") || {}).checked),
            rit: Boolean((container.querySelector("#hb-sp-rit") || {}).checked),
            d: (container.querySelector("#hb-sp-desc") || {}).value
          });
        } else if (tab === "feats") {
          payload = Object.assign(payload, {
            name: (container.querySelector("#hb-ft-name") || {}).value,
            category: (container.querySelector("#hb-ft-cat") || {}).value,
            prereq: (container.querySelector("#hb-ft-prereq") || {}).value,
            summary: (container.querySelector("#hb-ft-sum") || {}).value,
            benefits: (container.querySelector("#hb-ft-ben") || {}).value
          });
        } else if (tab === "items") {
          payload = Object.assign(payload, {
            name: (container.querySelector("#hb-it-name") || {}).value,
            category: (container.querySelector("#hb-it-cat") || {}).value,
            damage: (container.querySelector("#hb-it-dmg") || {}).value,
            damageType: (container.querySelector("#hb-it-dmgtype") || {}).value,
            rarity: (container.querySelector("#hb-it-rarity") || {}).value,
            valuePo: (container.querySelector("#hb-it-val") || {}).value,
            weightKg: (container.querySelector("#hb-it-wt") || {}).value,
            properties: (container.querySelector("#hb-it-props") || {}).value,
            desc: (container.querySelector("#hb-it-desc") || {}).value
          });
        } else if (tab === "subclasses") {
          payload = Object.assign(payload, {
            name: (container.querySelector("#hb-sub-name") || {}).value,
            classId: (container.querySelector("#hb-sub-cls") || {}).value,
            summary: (container.querySelector("#hb-sub-sum") || {}).value,
            featuresText: (container.querySelector("#hb-sub-feats") || {}).value
          });
        }

        const res = upsertEntry(tab, payload, camp, st);
        if (!res.ok) {
          toast(res.reason || "Não foi possível salvar.");
          return;
        }
        playSfx("bloom");
        uiState.editingId = null;
        toast(`Criação homebrew <strong>"${esc(res.entry.n || res.entry.name)}"</strong> salva e integrada!`);
        renderWorkshop(container, opts);
        if (sh && typeof sh.renderAll === "function") sh.renderAll();
      };
    }

    container.querySelectorAll("[data-hb-edit]").forEach((btn) => {
      btn.onclick = () => {
        uiState.editingId = btn.dataset.hbEdit;
        renderWorkshop(container, opts);
      };
    });

    container.querySelectorAll("[data-hb-del]").forEach((btn) => {
      btn.onclick = () => {
        deleteEntry(tab, btn.dataset.hbDel, camp, st);
        if (uiState.editingId === btn.dataset.hbDel) uiState.editingId = null;
        toast("Criação homebrew removida.");
        renderWorkshop(container, opts);
        if (sh && typeof sh.renderAll === "function") sh.renderAll();
      };
    });

    container.querySelectorAll("[data-hb-grant]").forEach((btn) => {
      btn.onclick = () => {
        if (!prof) return;
        const entry = list.find((x) => x && x.id === btn.dataset.hbGrant);
        if (!entry) return;
        if (tab === "items") {
          st.addItemToInventory({
            name: entry.name,
            category: entry.category || "quest",
            qty: 1,
            weightKg: entry.weightKg || 0,
            valuePo: entry.valuePo || 0,
            damage: entry.damage || "",
            damageType: entry.damageType || "",
            desc: `${entry.properties ? `[${entry.properties}] ` : ""}${entry.desc || "Item Homebrew"}`
          }, prof);
          playSfx("coin");
          toast(`"${esc(entry.name)}" adicionado à Mochila de ${esc(prof.character.name)}!`);
        } else if (tab === "spells") {
          if (!Array.isArray(prof.spells.known)) prof.spells.known = [];
          if (!prof.spells.known.includes(entry.n)) prof.spells.known.push(entry.n);
          st.save("homebrew:grant-spell");
          playSfx("focus");
          toast(`Magia "${esc(entry.n)}" adicionada ao Grimório de ${esc(prof.character.name)}!`);
        } else if (tab === "feats") {
          if (!Array.isArray(prof.character.feats)) prof.character.feats = [];
          if (!prof.character.feats.includes(entry.name)) prof.character.feats.push(entry.name);
          st.save("homebrew:grant-feat");
          playSfx("bloom");
          toast(`Talento "${esc(entry.name)}" adicionado à ficha de ${esc(prof.character.name)}!`);
        }
        if (sh && typeof sh.renderAll === "function") sh.renderAll();
      };
    });

    const expBtn = container.querySelector("#btn-hb-export");
    if (expBtn) {
      expBtn.onclick = () => {
        const pack = exportHomebrewPack(camp);
        const blob = new Blob([JSON.stringify(pack, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = global.document.createElement("a");
        a.href = url;
        a.download = `livro-da-alma-homebrew-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        toast("Pacote Homebrew exportado!");
      };
    }

    const impBtn = container.querySelector("#btn-hb-import");
    const impInp = container.querySelector("#inp-hb-import");
    if (impBtn && impInp) {
      impBtn.onclick = () => impInp.click();
      impInp.onchange = (ev) => {
        const f = ev.target.files && ev.target.files[0];
        if (!f) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result || "{}"));
            const r = importHomebrewPack(parsed, camp, st);
            toast(`Pacote Homebrew importado (${r.imported} criação[ões])!`);
            renderWorkshop(container);
            if (sh && typeof sh.renderAll === "function") sh.renderAll();
          } catch (_) {
            toast("Arquivo de pacote Homebrew inválido.");
          }
        };
        reader.readAsText(f);
        impInp.value = "";
      };
    }
  }

  function openWorkshopModal(initialTab) {
    const st = getStore();
    const sh = getShell();
    if (!sh) return;
    if (st && typeof st.isGmUnlocked === "function" && !st.isGmUnlocked()) {
      toast("A Oficina de Homebrew é exclusiva do Modo Mestre. Informe o PIN do Mestre para acessar.");
      if (typeof sh.openGmPinModal === "function") sh.openGmPinModal();
      return;
    }
    if (initialTab && KINDS.includes(initialTab)) uiState.activeTab = initialTab;
    const body = sh.openDialog("Oficina de Homebrew (Mestre)", "", "modal-lg");
    if (body) renderWorkshop(body, { inModal: true });
  }

  const api = {
    KINDS,
    ensureBucket,
    normalizeSpell,
    normalizeFeat,
    normalizeItem,
    normalizeSubclass,
    upsertEntry,
    deleteEntry,
    getSpells,
    getFeats,
    getItems,
    getSubclasses,
    exportHomebrewPack,
    importHomebrewPack,
    renderWorkshop,
    openWorkshopModal
  };

  if (typeof global !== "undefined") global.LIVRO_ALMA_HOMEBREW = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
