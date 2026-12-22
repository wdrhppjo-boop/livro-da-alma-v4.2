/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 7, ENTREGA 93: WIZARD DE CRIAÇÃO (6 PASSOS 5.5e)
   Arquivo: js/ui/wizard.js
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
     - data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
     - data/origens/registro-origens.js (LIVRO_ALMA_ORIGENS)
     - data/talentos/registro-talentos.js (LIVRO_ALMA_TALENTOS)
   Correções consolidadas (v4.2):
     - B0.1: Todos os campos possuem `id` e `name` exclusivos (zero DevTools issues)
     - B0.2: Somente ícones compatíveis com Windows 10
     - B2.2: Seleção limpa e validada das 19 classes (incl. Bardo sem bloqueio)
     - B2.5: Escolha real de Perícias, Ferramentas e Instrumentos + inserção física
       de instrumentos musicais (`instrumentId`), ferramentas (`toolId`), armas,
       armaduras e escudos no Inventário ao selar a criação
     - B4.3: Escolhas estruturais de Nível 1 (Sub-raça/Linhagem, Talento extra
       do Humano, Ordem Divina do Clérigo, Ordem Primal do Druida)
   ============================================================================ */

(function (global) {
  "use strict";

  let shellRef = null;

  const STEPS = [
    { id: 1, title: "1. Identidade & Espécie" },
    { id: 2, title: "2. Classe (19)" },
    { id: 3, title: "3. Origem & ASI" },
    { id: 4, title: "4. Atributos" },
    { id: 5, title: "5. Perícias & Kits" },
    { id: 6, title: "6. Equipamento & Selo" }
  ];

  const ATTR_KEYS = ["FOR", "DES", "CON", "INT", "SAB", "CAR"];
  const STANDARD_ARRAY = [15, 14, 13, 12, 10, 8];
  const POINT_BUY_COST = { 8: 0, 9: 1, 10: 2, 11: 3, 12: 4, 13: 5, 14: 7, 15: 9 };
  const ALIGNMENTS = [
    "Leal e Bom", "Neutro e Bom", "Caótico e Bom",
    "Leal e Neutro", "Neutro", "Caótico e Neutro",
    "Leal e Mau", "Neutro e Mau", "Caótico e Mau"
  ];

  let draft = null;

  function createFreshDraft() {
    return {
      step: 1,
      name: "",
      playerName: "",
      alignment: "Neutro e Bom",
      speciesId: "humano",
      subraceId: "",
      speciesSize: "Médio",
      humanBonusFeatId: "alerta",
      classId: "guerreiro",
      classLevel1Choices: {}, // ex.: { clerigo_ordem: "protetor" }
      backgroundId: "soldado",
      asiMode: "2_1",         // "2_1" | "1_1_1"
      asiPlus2: "FOR",
      asiPlus1: "CON",
      asiTriple: ["FOR", "DES", "CON"],
      attrMethod: "standard", // "standard" | "pointbuy" | "roll"
      baseAttrs: { FOR: 15, DES: 14, CON: 13, INT: 12, SAB: 10, CAR: 8 },
      rolledPool: null,
      skillPicksByPool: {},   // { poolId: ["atletismo", ...] }
      toolPicksByPool: {},    // { poolId: ["inst_alaude", ...] }
      classEquipMode: "kit",  // "kit" | "wealth"
      classEquipChoices: {},  // { choiceId: optionId }
      bgEquipMode: "kit"      // "kit" | "wealth"
    };
  }

  /* --------------------------------------------------------------------------
     1. ACESSORES SEGUROS
     -------------------------------------------------------------------------- */
  function getStore()   { return global.LIVRO_ALMA_STORE || null; }
  function getShell()   { return shellRef || global.LIVRO_ALMA_SHELL || null; }
  function getSpecies() { return global.LIVRO_ALMA_ESPECIES || null; }
  function getClasses() { return global.LIVRO_ALMA_CLASSES || null; }
  function getOrigins() { return global.LIVRO_ALMA_ORIGENS || null; }
  function getFeats()   { return global.LIVRO_ALMA_TALENTOS || null; }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getMod(score) {
    return Math.floor(((Number(score) || 10) - 10) / 2);
  }

  function fmtMod(n) {
    const v = Math.round(Number(n) || 0);
    return v >= 0 ? `+${v}` : `${v}`;
  }

  function rollDie(sides) {
    const st = getStore();
    if (st && typeof st.rollDie === "function") return st.rollDie(sides);
    if (global.GRIMORIO_RNG && typeof global.GRIMORIO_RNG.rollDie === "function") return global.GRIMORIO_RNG.rollDie(sides);
    return Math.floor(Math.random() * sides) + 1;
  }

  function playSfx(name) {
    const sh = getShell();
    if (sh && typeof sh.playSfx === "function") sh.playSfx(name);
  }

  function toast(html) {
    const sh = getShell();
    if (sh && typeof sh.toast === "function") sh.toast(html);
  }

  function getOriginFeatsList() {
    const fApi = getFeats();
    if (!fApi) return [];
    if (typeof fApi.getByCategory === "function") return fApi.getByCategory("origem");
    if (Array.isArray(fApi.LIST)) return fApi.LIST.filter((f) => f && f.category === "origem");
    return [];
  }

  function getSpeciesSuboptions(sp) {
    if (!sp) return [];
    if (Array.isArray(sp.subraces) && sp.subraces.length) return sp.subraces;
    if (Array.isArray(sp.lineages) && sp.lineages.length) return sp.lineages;
    if (Array.isArray(sp.ancestries) && sp.ancestries.length) return sp.ancestries;
    return [];
  }

  function syncBackgroundAsiDefaults(bg) {
    if (!bg) return;
    const allowed = Array.isArray(bg.abilityOptions) && bg.abilityOptions.length === 3
      ? bg.abilityOptions.slice()
      : ["FOR", "DES", "CON"];
    if (!allowed.includes(draft.asiPlus2)) draft.asiPlus2 = allowed[0];
    if (!allowed.includes(draft.asiPlus1) || draft.asiPlus1 === draft.asiPlus2) {
      draft.asiPlus1 = allowed.find((a) => a !== draft.asiPlus2) || allowed[1];
    }
    draft.asiTriple = allowed.slice();
  }

  function computeOriginAsiMap() {
    const map = { FOR: 0, DES: 0, CON: 0, INT: 0, SAB: 0, CAR: 0 };
    if (draft.asiMode === "1_1_1") {
      (draft.asiTriple || []).forEach((k) => { if (map[k] !== undefined) map[k] += 1; });
    } else {
      if (map[draft.asiPlus2] !== undefined) map[draft.asiPlus2] += 2;
      if (map[draft.asiPlus1] !== undefined && draft.asiPlus1 !== draft.asiPlus2) map[draft.asiPlus1] += 1;
    }
    return map;
  }

  function computeFinalAttrs() {
    const asi = computeOriginAsiMap();
    const out = {};
    ATTR_KEYS.forEach((k) => {
      out[k] = Math.min(20, (Number(draft.baseAttrs[k]) || 10) + (asi[k] || 0));
    });
    return out;
  }

  function computePointBuySpent() {
    return ATTR_KEYS.reduce((sum, k) => {
      const val = Math.max(8, Math.min(15, Number(draft.baseAttrs[k]) || 8));
      return sum + (POINT_BUY_COST[val] != null ? POINT_BUY_COST[val] : 0);
    }, 0);
  }

  function getClassLevel1ChoiceSteps(cls) {
    if (!cls || !Array.isArray(cls.progression)) return [];
    return cls.progression.filter((p) => p && Number(p.lvl) === 1 && p.choiceKey && Array.isArray(p.choices) && p.choices.length);
  }

  /* --------------------------------------------------------------------------
     2. VALIDAÇÃO POR PASSO
     -------------------------------------------------------------------------- */
  function validateCurrentStep() {
    const clsApi = getClasses();
    const spApi = getSpecies();
    const origApi = getOrigins();

    if (draft.step === 1) {
      if (!draft.name.trim()) return { ok: false, reason: "Informe o nome do personagem para continuar." };
      const sp = spApi && spApi.getById ? spApi.getById(draft.speciesId) : null;
      if (!sp) return { ok: false, reason: "Selecione uma Espécie válida." };
      const subs = getSpeciesSuboptions(sp);
      if (subs.length && !draft.subraceId) return { ok: false, reason: `Escolha uma linhagem/variante de ${sp.name}.` };
      return { ok: true };
    }

    if (draft.step === 2) {
      const cls = clsApi && clsApi.getClassById ? clsApi.getClassById(draft.classId) : null;
      if (!cls) return { ok: false, reason: "Selecione uma das 19 Classes." };
      const lv1Steps = getClassLevel1ChoiceSteps(cls);
      for (let i = 0; i < lv1Steps.length; i++) {
        if (!draft.classLevel1Choices[lv1Steps[i].choiceKey]) {
          return { ok: false, reason: `Conclua a escolha de Nível 1: ${lv1Steps[i].name}.` };
        }
      }
      return { ok: true };
    }

    if (draft.step === 3) {
      const bg = origApi && origApi.getBackgroundById ? origApi.getBackgroundById(draft.backgroundId) : null;
      if (!bg) return { ok: false, reason: "Selecione uma Origem / Antecedente." };
      if (draft.asiMode === "2_1" && draft.asiPlus2 === draft.asiPlus1) {
        return { ok: false, reason: "Os bônus +2 e +1 da Origem devem ir em atributos diferentes." };
      }
      return { ok: true };
    }

    if (draft.step === 4) {
      if (draft.attrMethod === "pointbuy") {
        const spent = computePointBuySpent();
        if (spent > 27) return { ok: false, reason: `Você gastou ${spent}/27 pontos na Compra de Pontos.` };
      }
      return { ok: true };
    }

    if (draft.step === 5 && clsApi && typeof clsApi.getStartingChoicesForCharacter === "function") {
      const pack = clsApi.getStartingChoicesForCharacter(draft.speciesId, draft.classId, draft.backgroundId);
      for (let i = 0; i < pack.skillPools.length; i++) {
        const pool = pack.skillPools[i];
        const picked = draft.skillPicksByPool[pool.id] || [];
        if (picked.length < pool.count) {
          return { ok: false, reason: `Selecione ${pool.count} perícia(s) em "${pool.label}" (${picked.length}/${pool.count}).` };
        }
      }
      for (let i = 0; i < pack.toolChoicePools.length; i++) {
        const pool = pack.toolChoicePools[i];
        const picked = draft.toolPicksByPool[pool.id] || [];
        if (picked.length < pool.count) {
          return { ok: false, reason: `Selecione ${pool.count} opção(ões) em "${pool.label}" (${picked.length}/${pool.count}).` };
        }
      }
      return { ok: true };
    }

    return { ok: true };
  }

  /* --------------------------------------------------------------------------
     3. RENDERIZAÇÃO DOS 6 PASSOS
     -------------------------------------------------------------------------- */
  function renderStep1(bodyEl) {
    const spApi = getSpecies();
    const list = (spApi && Array.isArray(spApi.LIST)) ? spApi.LIST : [];
    const sp = (spApi && spApi.getById ? spApi.getById(draft.speciesId) : null) || list[0];
    if (sp) draft.speciesId = sp.id;
    const subs = getSpeciesSuboptions(sp);
    if (subs.length && !subs.some((s) => s.id === draft.subraceId)) draft.subraceId = subs[0].id;
    if (!subs.length) draft.subraceId = "";

    const originFeats = getOriginFeatsList();
    const isHuman = draft.speciesId === "humano";
    const sizeOpts = (sp && Array.isArray(sp.sizeOptions) && sp.sizeOptions.length) ? sp.sizeOptions : [sp ? (sp.size || "Médio") : "Médio"];
    if (!sizeOpts.includes(draft.speciesSize)) draft.speciesSize = sizeOpts[0];

    bodyEl.innerHTML = `
      <div class="field-pair">
        <label for="wiz-char-name">Nome do Personagem *
          <input type="text" id="wiz-char-name" name="wizardCharName" value="${esc(draft.name)}" placeholder="Ex.: Samael Luciferius">
        </label>
        <label for="wiz-player-name">Nome do Jogador(a)
          <input type="text" id="wiz-player-name" name="wizardPlayerName" value="${esc(draft.playerName)}" placeholder="Opcional">
        </label>
      </div>
      <div class="field-pair" style="margin-top:0.5rem;">
        <label for="wiz-alignment">Tendência (Alinhamento)
          <select id="wiz-alignment" name="wizardAlignment">
            ${ALIGNMENTS.map((al) => `<option value="${al}" ${draft.alignment === al ? "selected" : ""}>${al}</option>`).join("")}
          </select>
        </label>
        <label for="wiz-size">Tamanho da Espécie
          <select id="wiz-size" name="wizardSize">
            ${sizeOpts.map((sz) => `<option value="${sz}" ${draft.speciesSize === sz ? "selected" : ""}>${sz}</option>`).join("")}
          </select>
        </label>
      </div>

      <h3 style="margin:0.8rem 0 0.4rem;">🧬 Escolha sua Espécie (PHB 2024)</h3>
      <div class="card-grid">
        ${list.map((s) => `
          <button type="button" class="service-card ${s.id === draft.speciesId ? "selected" : ""}" data-wiz-species="${esc(s.id)}">
            <div class="service-card-head">
              <strong>${esc(s.icon || "🧬")} ${esc(s.name)}</strong>
              <span class="badge badge-ink">🧭 ${s.speedMeters || 9} m</span>
            </div>
            <p style="font-size:0.78rem;">${esc(s.summary || (s.traits && s.traits[0] ? s.traits[0].name : ""))}</p>
          </button>`).join("")}
      </div>

      ${sp ? `
        <div class="parchment-box" style="margin-top:0.7rem;">
          <div class="box-header">
            <h4>✨ Traços de ${esc(sp.name)}</h4>
            <span class="badge badge-emerald">Deslocamento base: ${sp.speedMeters || 9} m</span>
          </div>
          <div class="tag-list" style="margin-bottom:0.45rem;">
            ${(sp.traits || []).map((tr) => `<span class="tag-chip" title="${esc(tr.desc || "")}"><strong>${esc(tr.name)}</strong></span>`).join("")}
          </div>
          ${subs.length ? `
            <label for="wiz-subrace" class="mini-label">Linhagem / Variante de ${esc(sp.name)}:
              <select id="wiz-subrace" name="wizardSubrace" style="width:100%; margin-top:0.2rem;">
                ${subs.map((sb) => `<option value="${esc(sb.id)}" ${draft.subraceId === sb.id ? "selected" : ""}>${esc(sb.name)} — ${esc(sb.summary || sb.desc || "")}</option>`).join("")}
              </select>
            </label>` : ""}
          ${isHuman && originFeats.length ? `
            <label for="wiz-human-feat" class="mini-label" style="display:block; margin-top:0.5rem;">Versátil (Humano) — Talento de Origem Extra:
              <select id="wiz-human-feat" name="wizardHumanBonusFeat" style="width:100%; margin-top:0.2rem;">
                ${originFeats.map((ft) => `<option value="${esc(ft.id)}" ${draft.humanBonusFeatId === ft.id ? "selected" : ""}>${esc(ft.name)} — ${esc(ft.summary)}</option>`).join("")}
              </select>
            </label>` : ""}
        </div>` : ""}
    `;

    bodyEl.querySelector("#wiz-char-name").oninput = (e) => { draft.name = e.target.value; };
    bodyEl.querySelector("#wiz-player-name").oninput = (e) => { draft.playerName = e.target.value; };
    bodyEl.querySelector("#wiz-alignment").onchange = (e) => { draft.alignment = e.target.value; };
    bodyEl.querySelector("#wiz-size").onchange = (e) => { draft.speciesSize = e.target.value; };
    const subSel = bodyEl.querySelector("#wiz-subrace");
    if (subSel) subSel.onchange = (e) => { draft.subraceId = e.target.value; };
    const hfSel = bodyEl.querySelector("#wiz-human-feat");
    if (hfSel) hfSel.onchange = (e) => { draft.humanBonusFeatId = e.target.value; };

    bodyEl.querySelectorAll("[data-wiz-species]").forEach((btn) => {
      btn.onclick = () => {
        draft.speciesId = btn.dataset.wizSpecies;
        draft.subraceId = "";
        draft.skillPicksByPool = {};
        playSfx("click");
        render();
      };
    });
  }

  function renderStep2(bodyEl) {
    const clsApi = getClasses();
    const allClasses = clsApi && typeof clsApi.getAllClasses === "function" ? clsApi.getAllClasses() : [];
    const phbClasses = allClasses.filter((c) => c.source === "PHB 2024");
    const extraClasses = allClasses.filter((c) => c.source !== "PHB 2024");
    const cur = (clsApi && clsApi.getClassById ? clsApi.getClassById(draft.classId) : null) || allClasses[0];
    if (cur) draft.classId = cur.id;

    const lv1Choices = getClassLevel1ChoiceSteps(cur);
    const renderClassTile = (c) => {
      const theme = clsApi && clsApi.CLASS_THEMES && clsApi.CLASS_THEMES[c.id];
      const icon = (theme && theme.emblem) || (c.panelConfig && c.panelConfig.icon) || "⚔️";
      const isSel = c.id === draft.classId;
      return `
        <button type="button" class="service-card ${isSel ? "selected" : ""}" data-wiz-class="${esc(c.id)}">
          <div class="service-card-head">
            <strong>${icon} ${esc(c.name)}</strong>
            <span class="badge ${c.source === "PHB 2024" ? "badge-steel" : "badge-arcane"}">d${c.hitDie}</span>
          </div>
          <p style="font-size:0.76rem;">Atrib.: ${(c.primaryAttrs || []).join("/")} • TR: ${(c.saves || []).join("/")}</p>
        </button>`;
    };

    bodyEl.innerHTML = `
      <div class="box-header">
        <h3>⚔️ 12 Classes Oficiais (PHB 2024)</h3>
        <span class="badge badge-ink">${phbClasses.length} classes</span>
      </div>
      <div class="card-grid" style="grid-template-columns: repeat(auto-fill, minmax(195px, 1fr));">
        ${phbClasses.map(renderClassTile).join("")}
      </div>

      <div class="box-header" style="margin-top:0.85rem;">
        <h3>✨ 7 Classes Extras da Campanha (PDFs)</h3>
        <span class="badge badge-arcane">${extraClasses.length} classes</span>
      </div>
      <div class="card-grid" style="grid-template-columns: repeat(auto-fill, minmax(195px, 1fr));">
        ${extraClasses.map(renderClassTile).join("")}
      </div>

      ${cur ? `
        <div class="parchment-box" style="margin-top:0.8rem;">
          <div class="box-header">
            <h4>📜 Detalhes — ${esc(cur.name)} (${esc(cur.source)})</h4>
            <span class="badge badge-gold">Dado de Vida: d${cur.hitDie}</span>
          </div>
          <div class="tag-list" style="margin-bottom:0.45rem;">
            <span class="tag-chip">🛡️ Armaduras: ${esc(cur.armorProf)}</span>
            <span class="tag-chip">⚔️ Armas: ${esc(cur.weaponProf)}</span>
            <span class="tag-chip">🎯 Salvaguardas: ${(cur.saves || []).join(", ")}</span>
            ${cur.casterType && cur.casterType !== "none" ? `<span class="tag-chip">🔮 Conjuração (${esc(cur.spellAttr || "INT")})</span>` : ""}
          </div>
          ${lv1Choices.map((st) => `
            <div style="margin-top:0.45rem;">
              <label for="wiz-lv1-${esc(st.choiceKey)}" class="mini-label">${esc(st.name)} (Obrigatória — Nível 1):
                <select id="wiz-lv1-${esc(st.choiceKey)}" name="wizLv1_${esc(st.choiceKey)}" data-lv1-key="${esc(st.choiceKey)}" style="width:100%; margin-top:0.2rem;">
                  <option value="">— Selecione uma opção —</option>
                  ${st.choices.map((ch) => `<option value="${esc(ch.id)}" ${draft.classLevel1Choices[st.choiceKey] === ch.id ? "selected" : ""}>${esc(ch.name)} — ${esc(ch.summary)}</option>`).join("")}
                </select>
              </label>
            </div>`).join("")}
        </div>` : ""}
    `;

    bodyEl.querySelectorAll("[data-wiz-class]").forEach((btn) => {
      btn.onclick = () => {
        const nextId = btn.dataset.wizClass;
        if (nextId !== draft.classId) {
          draft.classId = nextId;
          draft.classLevel1Choices = {};
          draft.skillPicksByPool = {};
          draft.toolPicksByPool = {};
          draft.classEquipChoices = {};
        }
        playSfx("click");
        render();
      };
    });

    bodyEl.querySelectorAll("[data-lv1-key]").forEach((sel) => {
      sel.onchange = (e) => {
        draft.classLevel1Choices[sel.dataset.lv1Key] = e.target.value;
      };
    });
  }

  function renderStep3(bodyEl) {
    const origApi = getOrigins();
    const list = (origApi && Array.isArray(origApi.BACKGROUNDS_55E)) ? origApi.BACKGROUNDS_55E : [];
    const bg = (origApi && origApi.getBackgroundById ? origApi.getBackgroundById(draft.backgroundId) : null) || list[0];
    if (bg) {
      draft.backgroundId = bg.id;
      syncBackgroundAsiDefaults(bg);
    }

    const allowed = (bg && Array.isArray(bg.abilityOptions) && bg.abilityOptions.length === 3) ? bg.abilityOptions : ["FOR", "DES", "CON"];

    bodyEl.innerHTML = `
      <div class="box-header">
        <h3>📜 Escolha sua Origem / Antecedente (16 PHB 2024)</h3>
        <span class="badge badge-gold">Inclui Talento de Origem + ASI (+2/+1 ou +1/+1/+1)</span>
      </div>
      <div class="card-grid" style="grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));">
        ${list.map((b) => `
          <button type="button" class="service-card ${b.id === draft.backgroundId ? "selected" : ""}" data-wiz-bg="${esc(b.id)}">
            <div class="service-card-head">
              <strong>${esc(b.name)}</strong>
              <span class="badge badge-ink">${(b.abilityOptions || []).join("/")}</span>
            </div>
            <p style="font-size:0.76rem;">Talento: <strong>${esc(b.originFeatName || b.originFeat || "")}</strong> • ${(b.skills || []).join(", ")}</p>
          </button>`).join("")}
      </div>

      ${bg ? `
        <div class="parchment-box" style="margin-top:0.75rem;">
          <div class="box-header">
            <h4>⚖️ Distribuição de Bônus de Atributo da Origem (${esc(bg.name)})</h4>
            <div class="segmented">
              <button type="button" class="seg-btn ${draft.asiMode === "2_1" ? "active" : ""}" id="btn-asi-21">+2 / +1</button>
              <button type="button" class="seg-btn ${draft.asiMode === "1_1_1" ? "active" : ""}" id="btn-asi-111">+1 / +1 / +1</button>
            </div>
          </div>
          ${draft.asiMode === "2_1" ? `
            <div class="field-pair">
              <label for="wiz-asi-p2">Atributo que recebe +2
                <select id="wiz-asi-p2" name="wizardAsiPlus2">
                  ${allowed.map((k) => `<option value="${k}" ${draft.asiPlus2 === k ? "selected" : ""}>+2 em ${k}</option>`).join("")}
                </select>
              </label>
              <label for="wiz-asi-p1">Atributo que recebe +1
                <select id="wiz-asi-p1" name="wizardAsiPlus1">
                  ${allowed.map((k) => `<option value="${k}" ${draft.asiPlus1 === k ? "selected" : ""} ${k === draft.asiPlus2 ? "disabled" : ""}>+1 em ${k}</option>`).join("")}
                </select>
              </label>
            </div>` : `
            <p class="muted-note">Todos os 3 atributos da Origem recebem +1: <strong>+1 ${allowed.join(", +1 ")}</strong>.</p>`}
          <p class="muted-note" style="margin-top:0.4rem;"><strong>Talento de Origem incluído:</strong> ${esc(bg.originFeatName || bg.originFeat || "")}</p>
        </div>` : ""}
    `;

    bodyEl.querySelectorAll("[data-wiz-bg]").forEach((btn) => {
      btn.onclick = () => {
        draft.backgroundId = btn.dataset.wizBg;
        draft.skillPicksByPool = {};
        draft.toolPicksByPool = {};
        playSfx("click");
        render();
      };
    });

    const b21 = bodyEl.querySelector("#btn-asi-21");
    const b111 = bodyEl.querySelector("#btn-asi-111");
    if (b21) b21.onclick = () => { draft.asiMode = "2_1"; render(); };
    if (b111) b111.onclick = () => { draft.asiMode = "1_1_1"; render(); };

    const s2 = bodyEl.querySelector("#wiz-asi-p2");
    const s1 = bodyEl.querySelector("#wiz-asi-p1");
    if (s2) {
      s2.onchange = (e) => {
        draft.asiPlus2 = e.target.value;
        if (draft.asiPlus1 === draft.asiPlus2) {
          draft.asiPlus1 = allowed.find((k) => k !== draft.asiPlus2) || allowed[0];
        }
        render();
      };
    }
    if (s1) s1.onchange = (e) => { draft.asiPlus1 = e.target.value; render(); };
  }

  function renderStep4(bodyEl) {
    const asi = computeOriginAsiMap();
    const finals = computeFinalAttrs();
    const cls = getClasses() && getClasses().getClassById ? getClasses().getClassById(draft.classId) : null;
    const hitDie = cls ? cls.hitDie : 8;
    const hpPreview = Math.max(1, hitDie + getMod(finals.CON) + (draft.speciesId === "anao" ? 1 : 0));
    const spent = computePointBuySpent();

    bodyEl.innerHTML = `
      <div class="box-header">
        <div class="segmented">
          <button type="button" class="seg-btn ${draft.attrMethod === "standard" ? "active" : ""}" data-attr-m="standard">📊 Matriz Padrão</button>
          <button type="button" class="seg-btn ${draft.attrMethod === "pointbuy" ? "active" : ""}" data-attr-m="pointbuy">⚖️ Compra de Pontos (27)</button>
          <button type="button" class="seg-btn ${draft.attrMethod === "roll" ? "active" : ""}" data-attr-m="roll">🎲 Rolar 4d6 (−menor)</button>
        </div>
        <span class="badge ${draft.attrMethod === "pointbuy" && spent > 27 ? "badge-wax" : "badge-emerald"}">
          ${draft.attrMethod === "pointbuy" ? `Pontos: ${spent}/27` : `PV Inicial Estimado: ${hpPreview}`}
        </span>
      </div>

      ${draft.attrMethod === "roll" ? `
        <div class="inline-controls wrap" style="margin-bottom:0.55rem;">
          <button type="button" id="btn-wiz-roll-4d6" class="btn btn-gold btn-sm">🎲 Rolar 6 Valores (CSPRNG 4d6−menor)</button>
          ${draft.rolledPool ? `<span class="badge badge-ink">Rolados: ${draft.rolledPool.join(", ")}</span>` : ""}
        </div>` : ""}

      <div class="three-col-layout">
        ${ATTR_KEYS.map((k) => {
          const base = Number(draft.baseAttrs[k]) || 10;
          const add = asi[k] || 0;
          const fin = finals[k];
          return `
            <div class="feature-card" style="border-left-color:var(--wax);">
              <div class="box-header" style="margin-bottom:0.2rem;">
                <strong>${k}</strong>
                <span class="badge badge-gold">Final: ${fin} (${fmtMod(getMod(fin))})</span>
              </div>
              <label for="wiz-attr-${k}" class="inline-field">
                Base:
                ${draft.attrMethod === "pointbuy"
                  ? `<select id="wiz-attr-${k}" name="wizardAttr_${k}" data-attr-inp="${k}">
                       ${[8, 9, 10, 11, 12, 13, 14, 15].map((v) => `<option value="${v}" ${base === v ? "selected" : ""}>${v} (${POINT_BUY_COST[v]} pts)</option>`).join("")}
                     </select>`
                  : `<input type="number" id="wiz-attr-${k}" name="wizardAttr_${k}" data-attr-inp="${k}" min="3" max="18" value="${base}" style="width:76px;">`}
              </label>
              <div class="muted-note">Origem: ${add > 0 ? `<strong>+${add}</strong>` : "+0"}</div>
            </div>`;
        }).join("")}
      </div>
    `;

    bodyEl.querySelectorAll("[data-attr-m]").forEach((btn) => {
      btn.onclick = () => {
        draft.attrMethod = btn.dataset.attrM;
        if (draft.attrMethod === "standard") {
          ATTR_KEYS.forEach((k, i) => { draft.baseAttrs[k] = STANDARD_ARRAY[i]; });
        } else if (draft.attrMethod === "pointbuy") {
          ATTR_KEYS.forEach((k) => { draft.baseAttrs[k] = Math.max(8, Math.min(15, Number(draft.baseAttrs[k]) || 10)); });
        }
        playSfx("click");
        render();
      };
    });

    const btnRoll = bodyEl.querySelector("#btn-wiz-roll-4d6");
    if (btnRoll) {
      btnRoll.onclick = () => {
        const pool = [];
        for (let i = 0; i < 6; i++) {
          const r = [rollDie(6), rollDie(6), rollDie(6), rollDie(6)].sort((a, b) => a - b);
          pool.push(r[1] + r[2] + r[3]);
        }
        pool.sort((a, b) => b - a);
        draft.rolledPool = pool;
        ATTR_KEYS.forEach((k, i) => { draft.baseAttrs[k] = pool[i]; });
        playSfx("dice");
        render();
      };
    }

    bodyEl.querySelectorAll("[data-attr-inp]").forEach((el) => {
      el.onchange = () => {
        const k = el.dataset.attrInp;
        const limMin = draft.attrMethod === "pointbuy" ? 8 : 3;
        const limMax = draft.attrMethod === "pointbuy" ? 15 : 18;
        draft.baseAttrs[k] = Math.max(limMin, Math.min(limMax, parseInt(el.value, 10) || 10));
        render();
      };
    });
  }

  function renderStep5(bodyEl) {
    const clsApi = getClasses();
    const pack = clsApi && typeof clsApi.getStartingChoicesForCharacter === "function"
      ? clsApi.getStartingChoicesForCharacter(draft.speciesId, draft.classId, draft.backgroundId)
      : { fixedSkills: [], skillPools: [], fixedTools: [], toolChoicePools: [] };

    const skillsDb = (clsApi && clsApi.SKILLS_55E) || [];
    const skillName = (sid) => {
      const f = skillsDb.find((s) => s.id === sid);
      return f ? `${f.name} (${f.attr})` : sid;
    };
    const toolName = (tid) => {
      const def = clsApi && clsApi.getToolById ? clsApi.getToolById(tid) : null;
      return def ? def.name : tid;
    };

    bodyEl.innerHTML = `
      <div class="parchment-box" style="margin-bottom:0.65rem;">
        <h4>✅ Proficiências Fixas (Origem, Classe &amp; Espécie)</h4>
        <div class="tag-list" style="margin-top:0.35rem;">
          ${pack.fixedSkills.map((s) => `<span class="badge badge-emerald">🎯 ${esc(skillName(s))}</span>`).join("")}
          ${pack.fixedTools.map((t) => `<span class="badge badge-steel">🛠️ ${esc(toolName(t))}</span>`).join("")}
        </div>
      </div>

      ${pack.skillPools.map((pool) => {
        const picked = draft.skillPicksByPool[pool.id] || [];
        return `
          <div class="parchment-box" style="margin-bottom:0.65rem;">
            <div class="box-header">
              <h4>🎯 ${esc(pool.label)}</h4>
              <span class="badge ${picked.length >= pool.count ? "badge-emerald" : "badge-wax"}">${picked.length} / ${pool.count}</span>
            </div>
            <div class="tactical-checks">
              ${pool.options.map((sid) => {
                const isFixed = pack.fixedSkills.includes(sid);
                const isChecked = picked.includes(sid);
                const disabled = isFixed || (!isChecked && picked.length >= pool.count);
                return `
                  <label class="check-pill" for="wiz-sk-${esc(pool.id)}-${esc(sid)}">
                    <input type="checkbox" id="wiz-sk-${esc(pool.id)}-${esc(sid)}" name="wizSkill_${esc(pool.id)}" data-sk-pool="${esc(pool.id)}" value="${esc(sid)}" ${isChecked || isFixed ? "checked" : ""} ${disabled ? "disabled" : ""}>
                    <span>${esc(skillName(sid))}${isFixed ? " (Fixa)" : ""}</span>
                  </label>`;
              }).join("")}
            </div>
          </div>`;
      }).join("")}

      ${pack.toolChoicePools.map((pool) => {
        const picked = draft.toolPicksByPool[pool.id] || [];
        return `
          <div class="parchment-box" style="margin-bottom:0.65rem;">
            <div class="box-header">
              <h4>🎵🛠️ ${esc(pool.label)}</h4>
              <span class="badge ${picked.length >= pool.count ? "badge-emerald" : "badge-wax"}">${picked.length} / ${pool.count}</span>
            </div>
            <div class="tactical-checks">
              ${(pool.options || []).map((opt) => {
                const tid = opt.id;
                const isFixed = pack.fixedTools.includes(tid);
                const isChecked = picked.includes(tid);
                const disabled = isFixed || (!isChecked && picked.length >= pool.count);
                return `
                  <label class="check-pill" for="wiz-tl-${esc(pool.id)}-${esc(tid)}">
                    <input type="checkbox" id="wiz-tl-${esc(pool.id)}-${esc(tid)}" name="wizTool_${esc(pool.id)}" data-tl-pool="${esc(pool.id)}" value="${esc(tid)}" ${isChecked || isFixed ? "checked" : ""} ${disabled ? "disabled" : ""}>
                    <span>${esc(opt.name)}${isFixed ? " (Fixa)" : ""}</span>
                  </label>`;
              }).join("")}
            </div>
          </div>`;
      }).join("")}
    `;

    bodyEl.querySelectorAll("[data-sk-pool]").forEach((chk) => {
      chk.onchange = () => {
        const pid = chk.dataset.skPool;
        const arr = new Set(draft.skillPicksByPool[pid] || []);
        if (chk.checked) arr.add(chk.value);
        else arr.delete(chk.value);
        draft.skillPicksByPool[pid] = Array.from(arr);
        render();
      };
    });

    bodyEl.querySelectorAll("[data-tl-pool]").forEach((chk) => {
      chk.onchange = () => {
        const pid = chk.dataset.tlPool;
        const arr = new Set(draft.toolPicksByPool[pid] || []);
        if (chk.checked) arr.add(chk.value);
        else arr.delete(chk.value);
        draft.toolPicksByPool[pid] = Array.from(arr);
        render();
      };
    });
  }

  function renderStep6(bodyEl) {
    const clsApi = getClasses();
    const pack = clsApi && typeof clsApi.getStartingChoicesForCharacter === "function"
      ? clsApi.getStartingChoicesForCharacter(draft.speciesId, draft.classId, draft.backgroundId)
      : { classEquipment: { wealthOptionPo: 75, goldWithEquip: 10, fixedItems: [], choices: [] }, backgroundEquipment: { goldPo: 50, items: [] }, backgroundWealthPo: 50 };

    const eq = pack.classEquipment || {};
    (eq.choices || []).forEach((ch) => {
      if (!draft.classEquipChoices[ch.id] && ch.options && ch.options[0]) {
        draft.classEquipChoices[ch.id] = ch.options[0].id;
      }
    });

    const bgEq = pack.backgroundEquipment || { goldPo: 50, items: [] };
    const finals = computeFinalAttrs();

    bodyEl.innerHTML = `
      <div class="two-col-layout">
        <div class="parchment-box">
          <div class="box-header">
            <h4>⚔️ Equipamento da Classe (${esc((pack.cls && pack.cls.name) || draft.classId)})</h4>
            <div class="segmented">
              <button type="button" class="seg-btn ${draft.classEquipMode === "kit" ? "active" : ""}" id="btn-eq-kit">🎒 Kit + ${eq.goldWithEquip || 0} po</button>
              <button type="button" class="seg-btn ${draft.classEquipMode === "wealth" ? "active" : ""}" id="btn-eq-gold">💰 ${eq.wealthOptionPo || 75} po</button>
            </div>
          </div>

          ${draft.classEquipMode === "kit" ? `
            ${(eq.fixedItems || []).length ? `
              <div class="mini-label" style="margin-bottom:0.25rem;">Itens Fixos do Kit:</div>
              <div class="tag-list" style="margin-bottom:0.5rem;">
                ${eq.fixedItems.map((it) => `<span class="tag-chip">${it.qty || 1}× ${esc(it.name)}</span>`).join("")}
              </div>` : ""}
            ${(eq.choices || []).map((ch) => `
              <label for="wiz-eq-${esc(ch.id)}" class="mini-label" style="display:block; margin-top:0.4rem;">${esc(ch.label)}:
                <select id="wiz-eq-${esc(ch.id)}" name="wizEquip_${esc(ch.id)}" data-eq-choice="${esc(ch.id)}" style="width:100%; margin-top:0.2rem;">
                  ${(ch.options || []).map((opt) => `<option value="${esc(opt.id)}" ${draft.classEquipChoices[ch.id] === opt.id ? "selected" : ""}>${esc(opt.label)}</option>`).join("")}
                </select>
              </label>`).join("")}
          ` : `<p class="muted-note">Você iniciará com <strong>${eq.wealthOptionPo || 75} po</strong> adicionais no lugar do kit físico da classe.</p>`}
        </div>

        <div class="parchment-box">
          <div class="box-header">
            <h4>🎒 Equipamento da Origem (${esc((pack.background && pack.background.name) || draft.backgroundId)})</h4>
            <div class="segmented">
              <button type="button" class="seg-btn ${draft.bgEquipMode === "kit" ? "active" : ""}" id="btn-bgeq-kit">🎒 Pacote</button>
              <button type="button" class="seg-btn ${draft.bgEquipMode === "wealth" ? "active" : ""}" id="btn-bgeq-gold">💰 ${pack.backgroundWealthPo || 50} po</button>
            </div>
          </div>
          ${draft.bgEquipMode === "kit" ? `
            <div class="tag-list">
              ${(bgEq.items || []).map((it) => `<span class="tag-chip">${it.qty || 1}× ${esc(it.name)}</span>`).join("")}
              <span class="badge badge-gold">💰 +${bgEq.goldPo || 0} po</span>
            </div>` : `<p class="muted-note">Você recebe <strong>${pack.backgroundWealthPo || 50} po</strong> em moedas no lugar do pacote da origem.</p>`}

          <div class="box-header" style="margin-top:0.8rem;">
            <h4>📜 Resumo do Personagem</h4>
          </div>
          <p><strong>${esc(draft.name || "Sem Nome")}</strong> — ${esc((pack.species && pack.species.name) || draft.speciesId)}, ${esc((pack.cls && pack.cls.name) || draft.classId)} Nv. 1 (${esc((pack.background && pack.background.name) || draft.backgroundId)})</p>
          <div class="tag-list" style="margin-top:0.3rem;">
            ${ATTR_KEYS.map((k) => `<span class="tag-chip"><strong>${k}</strong> ${finals[k]} (${fmtMod(getMod(finals[k]))})</span>`).join("")}
          </div>
        </div>
      </div>
    `;

    bodyEl.querySelector("#btn-eq-kit").onclick = () => { draft.classEquipMode = "kit"; render(); };
    bodyEl.querySelector("#btn-eq-gold").onclick = () => { draft.classEquipMode = "wealth"; render(); };
    bodyEl.querySelector("#btn-bgeq-kit").onclick = () => { draft.bgEquipMode = "kit"; render(); };
    bodyEl.querySelector("#btn-bgeq-gold").onclick = () => { draft.bgEquipMode = "wealth"; render(); };
    bodyEl.querySelectorAll("[data-eq-choice]").forEach((sel) => {
      sel.onchange = (e) => { draft.classEquipChoices[sel.dataset.eqChoice] = e.target.value; };
    });
  }

  /* --------------------------------------------------------------------------
     4. FINALIZAÇÃO: CONSTRÓI E PERSISTE O PERFIL REAL NA v4.2 (FIX B2.5)
     -------------------------------------------------------------------------- */
  function finalizeCharacter() {
    const st = getStore();
    const clsApi = getClasses();
    const spApi = getSpecies();
    const origApi = getOrigins();
    const featApi = getFeats();
    if (!st || !clsApi) { toast("⚠️ Motor de armazenamento indisponível."); return; }

    const pack = clsApi.getStartingChoicesForCharacter(draft.speciesId, draft.classId, draft.backgroundId);
    const cls = pack.cls || clsApi.getClassById(draft.classId);
    const sp = pack.species || (spApi && spApi.getById ? spApi.getById(draft.speciesId) : null);
    const bg = pack.background || (origApi && origApi.getBackgroundById ? origApi.getBackgroundById(draft.backgroundId) : null);

    const finals = computeFinalAttrs();
    const asi = computeOriginAsiMap();

    // Perícias finais
    const skillSet = new Set(pack.fixedSkills || []);
    Object.keys(draft.skillPicksByPool).forEach((pid) => {
      (draft.skillPicksByPool[pid] || []).forEach((sid) => skillSet.add(sid));
    });

    // Ferramentas e Instrumentos finais
    const toolSet = new Set(pack.fixedTools || []);
    Object.keys(draft.toolPicksByPool).forEach((pid) => {
      (draft.toolPicksByPool[pid] || []).forEach((tid) => toolSet.add(tid));
    });
    const allTools = Array.from(toolSet);
    const instIds = allTools.filter((id) => String(id).startsWith("inst_"));

    // Talentos de Origem (Antecedente + Versátil do Humano)
    const feats = [];
    const pushFeatByIdOrName = (ref, sourceLabel) => {
      if (!ref) return;
      const def = featApi && typeof featApi.getById === "function" ? featApi.getById(ref) : null;
      const fid = def ? def.id : String(ref);
      if (feats.some((f) => f.id === fid)) return;
      feats.push({ id: fid, name: def ? def.name : String(ref), source: sourceLabel, level: 1 });
    };
    if (bg) pushFeatByIdOrName(bg.originFeatId || bg.originFeat, `Origem (${bg.name})`);
    if (draft.speciesId === "humano" && draft.humanBonusFeatId) {
      pushFeatByIdOrName(draft.humanBonusFeatId, "Espécie (Humano — Versátil)");
    }

    // PV Inicial Nv. 1
    const hasTough = feats.some((f) => f.id === "vigoroso" || f.id === "tough");
    const hpMax = Math.max(
      1,
      (Number(cls && cls.hitDie) || 8) +
      getMod(finals.CON) +
      (draft.speciesId === "anao" ? 1 : 0) +
      (hasTough ? 2 : 0)
    );

    // Ouro e Itens físicos iniciais (B2.5)
    let startGoldPo = 0;
    const startItems = [];
    const eq = pack.classEquipment || {};
    if (draft.classEquipMode === "wealth") {
      startGoldPo += Number(eq.wealthOptionPo) || 75;
    } else {
      startGoldPo += Number(eq.goldWithEquip) || 0;
      (eq.fixedItems || []).forEach((it) => startItems.push(Object.assign({}, it)));
      (eq.choices || []).forEach((ch) => {
        const pickedId = draft.classEquipChoices[ch.id] || (ch.options && ch.options[0] && ch.options[0].id);
        const opt = (ch.options || []).find((o) => o.id === pickedId);
        if (opt) {
          if (opt.bonusGoldPo) startGoldPo += Number(opt.bonusGoldPo) || 0;
          (opt.items || []).forEach((it) => startItems.push(Object.assign({}, it)));
        }
      });
    }

    const bgEq = pack.backgroundEquipment || { goldPo: 50, items: [] };
    if (draft.bgEquipMode === "wealth") {
      startGoldPo += Number(pack.backgroundWealthPo) || 50;
    } else {
      startGoldPo += Number(bgEq.goldPo) || 0;
      (bgEq.items || []).forEach((it) => startItems.push(Object.assign({}, it)));
    }

    // Cria perfil no store
    const prof = typeof st.createProfile === "function"
      ? st.createProfile({ name: draft.name.trim() })
      : { id: `hero_${Date.now()}`, character: {}, inventory: {}, spells: {}, relics: {}, chronicle: {}, titles: [] };

    prof.character = Object.assign(prof.character || {}, {
      name: draft.name.trim(),
      playerName: draft.playerName.trim(),
      alignment: draft.alignment,
      speciesId: draft.speciesId,
      subraceId: draft.subraceId || "",
      size: draft.speciesSize || (sp && sp.size) || "Médio",
      backgroundId: draft.backgroundId,
      classes: [{ classId: draft.classId, level: 1, subclass: "" }],
      baseAttrs: Object.assign({}, draft.baseAttrs),
      originAsi: asi,
      finalAttrs: finals,
      vitals: {
        hpMax,
        hpCurrent: hpMax,
        hpTemp: 0,
        hitDiceSpent: 0,
        exhaustion: 0,
        heroicInspiration: draft.speciesId === "humano",
        conditions: []
      },
      skillProfs: Array.from(skillSet),
      expertiseSkills: [],
      toolProfs: allTools.slice(),
      proficientTools: allTools.slice(),
      instrumentProfs: instIds.slice(),
      feats,
      sealedDecisions: Object.assign({}, draft.classLevel1Choices),
      preferredThemeClass: draft.classId,
      xp: 0
    });

    if (!prof.inventory) prof.inventory = { currencies: { pc: 0, pp: 0, pe: 0, po: 0, pl: 0 }, items: [], containers: [], herbs: {}, orbs: {} };
    prof.inventory.currencies = { pc: 0, pp: 0, pe: 0, po: Math.round(startGoldPo), pl: 0 };
    prof.inventory.items = [];

    startItems.forEach((rawIt) => {
      const itemObj = Object.assign({
        name: rawIt.name || "Item",
        category: rawIt.category || "equip",
        qty: Math.max(1, Number(rawIt.qty) || 1),
        weightKg: Number(rawIt.weightKg) || 0,
        valuePo: Number(rawIt.valuePo) || 0,
        containerId: "cont_mochila"
      }, rawIt);
      if (typeof st.addItemToInventory === "function") st.addItemToInventory(itemObj, prof);
      else prof.inventory.items.push(Object.assign({ id: `itm_${Date.now()}_${Math.random().toString(36).slice(2, 5)}` }, itemObj));
    });

    if (typeof st.setActiveProfile === "function") st.setActiveProfile(prof.id);
    if (typeof st.save === "function") st.save("wizard:created");
    if (typeof st.notifyVitalsRecalc === "function") st.notifyVitalsRecalc(prof, "wizard:created");

    playSfx("unlock");
    toast(`✨ Personagem <strong>${esc(prof.character.name)}</strong> forjado com sucesso!`);

    const sh = getShell();
    if (sh) {
      sh.switchView("view-ficha");
      sh.switchFichaSub("sub-ficha-status");
    }
  }

  /* --------------------------------------------------------------------------
     5. RENDER PRINCIPAL DO WIZARD & EXPORTAÇÃO
     -------------------------------------------------------------------------- */
  function render() {
    if (!draft) draft = createFreshDraft();

    const stepEl = global.document.getElementById("wizard-stepper");
    const bodyEl = global.document.getElementById("wizard-body");
    const footEl = global.document.getElementById("wizard-footer");
    if (!stepEl || !bodyEl || !footEl) return;

    stepEl.innerHTML = STEPS.map((s) => `
      <button type="button" class="wizard-step-pill ${s.id === draft.step ? "active" : (s.id < draft.step ? "done" : "")}" data-jump-step="${s.id}">
        ${esc(s.title)}
      </button>`).join("");

    stepEl.querySelectorAll("[data-jump-step]").forEach((b) => {
      b.onclick = () => {
        const target = parseInt(b.dataset.jumpStep, 10);
        if (target < draft.step) {
          draft.step = target;
          playSfx("click");
          render();
        }
      };
    });

    if (draft.step === 1) renderStep1(bodyEl);
    else if (draft.step === 2) renderStep2(bodyEl);
    else if (draft.step === 3) renderStep3(bodyEl);
    else if (draft.step === 4) renderStep4(bodyEl);
    else if (draft.step === 5) renderStep5(bodyEl);
    else renderStep6(bodyEl);

    footEl.innerHTML = `
      <button type="button" id="btn-wiz-prev" class="btn btn-ink" ${draft.step <= 1 ? "disabled" : ""}>← Passo Anterior</button>
      <span class="muted-note">Passo ${draft.step} de ${STEPS.length}</span>
      ${draft.step < STEPS.length
        ? `<button type="button" id="btn-wiz-next" class="btn btn-wax">Próximo Passo →</button>`
        : `<button type="button" id="btn-wiz-finish" class="btn btn-gold">✨ Selar &amp; Criar Personagem</button>`}
    `;

    footEl.querySelector("#btn-wiz-prev").onclick = () => {
      if (draft.step > 1) { draft.step -= 1; playSfx("click"); render(); }
    };

    const btnNext = footEl.querySelector("#btn-wiz-next");
    if (btnNext) {
      btnNext.onclick = () => {
        const v = validateCurrentStep();
        if (!v.ok) { playSfx("jam"); toast(`⚠️ ${esc(v.reason)}`); return; }
        draft.step += 1;
        playSfx("page");
        render();
      };
    }

    const btnFin = footEl.querySelector("#btn-wiz-finish");
    if (btnFin) {
      btnFin.onclick = () => {
        const v = validateCurrentStep();
        if (!v.ok) { playSfx("jam"); toast(`⚠️ ${esc(v.reason)}`); return; }
        finalizeCharacter();
      };
    }
  }

  function startNew() {
    draft = createFreshDraft();
    render();
  }

  function init(shell) {
    shellRef = shell || global.LIVRO_ALMA_SHELL || null;
  }

  global.LIVRO_ALMA_WIZARD = {
    init,
    startNew,
    render
  };
})(window);
