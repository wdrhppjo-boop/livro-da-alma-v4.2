/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 8, ENTREGA 100: DESPERTAR & RELÍQUIAS (GRAUS I–V)
   Arquivo: js/ui/reliquias-ui.js
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/prereq-engine.js (LIVRO_ALMA_PREREQ)
     - js/core/audio-ambiente.js (LIVRO_ALMA_AUDIO)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - js/ui/inventario.js (LIVRO_ALMA_INVENTARIO)
     - data/armas/registro.js (GRIMORIO_ARMAS)
     - data/oficina/materiais.js (GRIMORIO_MATERIAIS)
   Correções consolidadas:
     - B0.1: Todos os inputs/selects possuem `id` e `name` exclusivos
     - B3.1: Despertar individual por ID do item (`relics.byItemId`) + Trilha
       Evolutiva IRREVERSÍVEL após selagem (somente o Mestre destrava) + CA
       reativa sincronizada ao evoluir armaduras/escudos
     - Regra Anti-Combo (máx. 1 equipamento desperto em Grau II+) e Modo High
       Loot ativo por padrão (sem +1 Atributo nos Graus II e IV)
     - Terminologia oficial: "Patente de Maestria" (nunca "Título")
     - Modificações estruturais exibidas em modo somente leitura com atalho
       direto para a Oficina de Artesãos NPC
   ============================================================================ */

(function (global) {
  "use strict";

  let shellRef = null;
  let initialized = false;
  let selectedGrauTab = 1;
  let shelfSearch = "";
  let shelfGroup = "all";

  const GRAU_MIN_LEVEL = { 1: 4, 2: 8, 3: 12, 4: 16, 5: 19 };
  const GRAU_ROMAN = ["0", "I", "II", "III", "IV", "V"];
  const PATENTES = [
    "Comum",
    "Patente I — Desperta",
    "Patente II — Forjada em Combate",
    "Patente III — Renomada",
    "Patente IV — Soberana",
    "Patente V — Relíquia Ancestral"
  ];
  const ATTR_KEYS = ["FOR", "DES", "CON", "INT", "SAB", "CAR"];
  const ELEMENTS_LIST = ["Fogo", "Frio", "Elétrico", "Ácido", "Veneno", "Trovejante", "Necrótico", "Radiante", "Psíquico", "Energia"];

  const TRILHAS_FALLBACK = [
    { id: "vanguarda",  name: "Trilha da Vanguarda",   desc: "Foco em impacto consistente, postura firme e quebra de defesa." },
    { id: "tempestade", name: "Trilha da Tempestade",  desc: "Foco em velocidade, golpes encadeados, alcance elemental e mobilidade." },
    { id: "bastiao",    name: "Trilha do Bastião",     desc: "Foco em proteção, redução de dano, guarda reativa e controle de área." },
    { id: "arcana",     name: "Trilha do Sábio Arcano",desc: "Foco em canalização mística, CD ampliada e efeitos elementais puros." }
  ];

  function getStore()  { return global.LIVRO_ALMA_STORE || null; }
  function getPrereq() { return global.LIVRO_ALMA_PREREQ || null; }
  function getShell()  { return shellRef || global.LIVRO_ALMA_SHELL || null; }
  function getArmas()  { return global.GRIMORIO_ARMAS || null; }
  function getMats()   { return global.GRIMORIO_MATERIAIS || null; }
  function getAudio()  { return global.LIVRO_ALMA_AUDIO || global.GRIMORIO_VISUAL_AUDIO || null; }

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

  function getMod(score) {
    return Math.floor(((Number(score) || 10) - 10) / 2);
  }

  function fmtMod(n) {
    const v = Math.round(Number(n) || 0);
    return v >= 0 ? `+${v}` : `${v}`;
  }

  function isGm() {
    const st = getStore();
    return Boolean(st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked());
  }

  function playSfx(name) {
    const sh = getShell();
    if (sh && typeof sh.playSfx === "function") sh.playSfx(name);
  }

  function toast(html) {
    const sh = getShell();
    if (sh && typeof sh.toast === "function") sh.toast(html);
  }

  function ensureRelicsContainer(prof) {
    if (!prof.relics || typeof prof.relics !== "object") {
      prof.relics = { activeItemId: null, byItemId: {}, vault: [] };
    }
    if (!prof.relics.byItemId || typeof prof.relics.byItemId !== "object") prof.relics.byItemId = {};
    if (!Array.isArray(prof.relics.vault)) prof.relics.vault = [];
    return prof.relics;
  }

  function getOrCreateRelicRecord(prof, item) {
    const rels = ensureRelicsContainer(prof);
    if (!item) return null;
    if (!rels.byItemId[item.id]) {
      rels.byItemId[item.id] = {
        itemInstanceId: item.id,
        customName: item.name,
        grau: 0,
        trilhaId: null,
        trilhaSealed: false,
        element: null,
        dcAttr: "FOR",
        grauAttrs: {},
        materials: Array.isArray(item.materials) && item.materials.length ? item.materials.slice() : [item.materialId || "ferro"],
        modifications: Array.isArray(item.modifications) ? item.modifications.slice() : [],
        isMasterwork: Boolean(item.isMasterwork),
        durabilityPenalty: Number(item.durabilityPenalty) || 0,
        oilProtected: false,
        oilHoursLeft: 0,
        charges: { trilha: 0, supreme: 0 }
      };
    }
    return rels.byItemId[item.id];
  }

  function getAwakenableItems(prof) {
    const prereq = getPrereq();
    if (prereq && typeof prereq.getAwakenableInventoryItems === "function") {
      return prereq.getAwakenableInventoryItems(prof);
    }
    const items = (prof && prof.inventory && Array.isArray(prof.inventory.items)) ? prof.inventory.items : [];
    return items.filter((it) => it && (Number(it.qty) || 0) > 0 && (
      it.weaponId || it.armorId || it.shieldId || it.focusId ||
      ["weapon", "armor", "shield", "focus"].includes(it.category)
    ));
  }

  function resolveItemDef(invItem) {
    const armApi = getArmas();
    const refId = invItem && (invItem.weaponId || invItem.armorId || invItem.shieldId || invItem.focusId);
    if (armApi && refId) {
      if (typeof armApi.resolveItem === "function") {
        const f = armApi.resolveItem(refId);
        if (f) return f;
      }
      if (typeof armApi.getById === "function") {
        const f = armApi.getById(refId);
        if (f) return f;
      }
    }
    return {
      id: refId || invItem.id,
      name: invItem.name,
      group: invItem.armorId || invItem.category === "armor" ? "Armaduras" : (invItem.shieldId || invItem.category === "shield" ? "Escudos" : (invItem.focusId || invItem.category === "focus" ? "Focos" : "Outras")),
      damageDie: invItem.dmg || "1d6",
      damageType: "Físico",
      weightKg: Number(invItem.weightKg) || 1,
      costPo: Number(invItem.valuePo) || 10,
      properties: [],
      baseMastery: ""
    };
  }

  function getTrilhasForDef(wDef) {
    if (wDef && Array.isArray(wDef.trilhas) && wDef.trilhas.length) return wDef.trilhas;
    if (wDef && Array.isArray(wDef.paths) && wDef.paths.length) return wDef.paths;
    return TRILHAS_FALLBACK;
  }

  function getAntiComboOthers(prof, excludeItemId) {
    const rels = ensureRelicsContainer(prof);
    const out = [];
    Object.keys(rels.byItemId).forEach((iid) => {
      if (iid === excludeItemId) return;
      const r = rels.byItemId[iid];
      if (r && Number(r.grau) >= 2) out.push(r);
    });
    return out;
  }

  /* --------------------------------------------------------------------------
     RENDER PRINCIPAL DA VITRINE DE RELÍQUIAS
     -------------------------------------------------------------------------- */
  function render(profOverride) {
    const st = getStore();
    const sh = getShell();
    const matApi = getMats();
    const audio = getAudio();
    const prof = profOverride || (st && st.getActiveProfile ? st.getActiveProfile() : null);

    const shelfEl = global.document.getElementById("weapon-shelf");
    const countBadge = global.document.getElementById("shelf-count-badge");
    const showcaseEl = global.document.getElementById("relic-showcase-box");
    const physEl = global.document.getElementById("relic-physical-box");
    const combatEl = global.document.getElementById("relic-combat-box");
    const antiBanner = global.document.getElementById("anticombo-banner");
    const grauDetailEl = global.document.getElementById("grau-detail-panel");
    const chargesEl = global.document.getElementById("charges-panel");
    if (!prof || !shelfEl || !st) return;

    const rels = ensureRelicsContainer(prof);
    const eligible = getAwakenableItems(prof);
    const totalLvl = typeof st.getProfileTotalLevel === "function" ? st.getProfileTotalLevel(prof) : 1;
    const bp = Math.ceil(totalLvl / 4) + 1;
    const prereq = getPrereq();
    const finals = (prereq && typeof prereq.getEffectiveAttributes === "function")
      ? prereq.getEffectiveAttributes(prof).finals
      : ((prof.character && (prof.character.finalAttrs || prof.character.baseAttrs)) || { FOR: 10, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 });
    const highLoot = typeof st.isRuleEnabled === "function" ? st.isRuleEnabled("highLoot") : true;
    const gmMode = isGm();

    if (eligible.length && (!rels.activeItemId || !eligible.some((x) => x.id === rels.activeItemId))) {
      rels.activeItemId = eligible[0].id;
    }

    const q = norm(shelfSearch);
    const filtered = eligible.filter((it) => {
      const wDef = resolveItemDef(it);
      if (shelfGroup !== "all" && wDef.group !== shelfGroup) return false;
      if (q && !norm(`${it.name} ${wDef.name} ${wDef.group}`).includes(q)) return false;
      return true;
    });

    if (countBadge) countBadge.textContent = `${filtered.length} no Inventário`;

    if (!filtered.length) {
      shelfEl.innerHTML = `
        <div class="muted-note" style="grid-column:1/-1; text-align:center; padding:0.75rem;">
          <strong>Nenhum equipamento encontrado no Inventário.</strong><br>
          Adicione uma arma, armadura, escudo ou foco no Inventário para despertar sua Relíquia.
        </div>`;
    } else {
      shelfEl.innerHTML = filtered.map((it) => {
        const rec = getOrCreateRelicRecord(prof, it);
        const g = Number(rec && rec.grau) || 0;
        return `
          <button type="button" class="shelf-item ${rels.activeItemId === it.id ? "active" : ""}" data-rel-pick="${esc(it.id)}">
            <canvas class="pixel-canvas" width="64" height="64" style="width:44px;height:44px;" data-rel-cv="${esc(it.id)}"></canvas>
            <div class="shelf-name">${esc(rec.customName || it.name)}</div>
            <div class="shelf-sub">${g > 0 ? `✨ Grau ${GRAU_ROMAN[g]}` : "Grau 0"}</div>
          </button>`;
      }).join("");

      shelfEl.querySelectorAll("[data-rel-pick]").forEach((btn) => {
        btn.onclick = () => { rels.activeItemId = btn.dataset.relPick; playSfx("click"); render(prof); };
      });

      if (audio && typeof audio.drawWeapon64 === "function") {
        shelfEl.querySelectorAll("[data-rel-cv]").forEach((cv) => {
          const it = filtered.find((x) => x.id === cv.dataset.relCv);
          if (!it) return;
          const rec = getOrCreateRelicRecord(prof, it);
          audio.drawWeapon64(cv, {
            weapon: resolveItemDef(it),
            materialIds: rec.materials || ["ferro"],
            grau: Number(rec.grau) || 0,
            element: rec.element,
            isMasterwork: Boolean(it.isMasterwork || rec.isMasterwork),
            durabilityPenalty: Number(rec.durabilityPenalty) || 0
          });
        });
      }
    }

    const selectedItem = eligible.find((x) => x.id === rels.activeItemId) || null;
    const relic = selectedItem ? getOrCreateRelicRecord(prof, selectedItem) : null;

    if (!selectedItem || !relic) {
      if (showcaseEl) showcaseEl.innerHTML = `<div class="muted-note" style="grid-column:1/-1; text-align:center;">Selecione ou adicione um equipamento no Inventário.</div>`;
      if (combatEl) combatEl.innerHTML = "";
      if (physEl) physEl.innerHTML = "";
      if (grauDetailEl) grauDetailEl.innerHTML = "";
      if (chargesEl) chargesEl.innerHTML = "";
      renderVault(prof);
      return;
    }

    const wDef = resolveItemDef(selectedItem);
    const curGrau = Math.max(0, Math.min(5, Number(relic.grau) || 0));
    const othersG2 = getAntiComboOthers(prof, selectedItem.id);

    // 1. Banner Anti-Combo & High Loot
    if (antiBanner) {
      antiBanner.classList.remove("hidden");
      antiBanner.innerHTML = `
        <div class="box-header" style="margin-bottom:0.4rem;">
          <span style="font-size:0.8rem;">
            ${othersG2.length
              ? `🔒 <strong>Anti-Combo:</strong> "${esc(othersG2[0].customName)}" já ocupa seu espaço de Grau II+ (Grau ${GRAU_ROMAN[othersG2[0].grau]}).`
              : `✅ <strong>Anti-Combo Regular:</strong> ${curGrau >= 2 ? "1/1" : "0/1"} equipamento em Grau II+.`}
          </span>
          <span class="badge ${highLoot ? "badge-gold" : "badge-ink"}">${highLoot ? "⚡ High Loot ATIVO" : "Padrão"}</span>
        </div>`;
    }

    // 2. Vitrine Principal
    if (showcaseEl) {
      const matNames = (relic.materials || ["ferro"]).map((mid) => {
        const m = matApi && matApi.getById ? matApi.getById(mid) : null;
        return m ? `${m.name} (T${m.tier})` : mid;
      }).join(" + ");

      showcaseEl.innerHTML = `
        <div class="canvas-frame">
          <canvas id="relic-main-canvas" class="pixel-canvas" width="64" height="64"></canvas>
          <span class="tier-ribbon tier-${curGrau >= 5 ? "SS" : curGrau >= 4 ? "S" : curGrau >= 3 ? "A" : curGrau >= 2 ? "B" : curGrau >= 1 ? "C" : "D"}">GRAU ${GRAU_ROMAN[curGrau]}</span>
        </div>
        <div style="display:flex; flex-direction:column; gap:0.35rem; min-width:0;">
          <div class="field-pair">
            <label for="rel-custom-name">Nome &amp; ${esc(PATENTES[curGrau])}
              <input type="text" id="rel-custom-name" name="relicCustomName" value="${esc(relic.customName || selectedItem.name)}">
            </label>
            <label for="rel-dc-attr">Atributo de CD
              <select id="rel-dc-attr" name="relicDcAttr">
                ${ATTR_KEYS.map((k) => `<option value="${k}" ${(relic.dcAttr || "FOR") === k ? "selected" : ""}>${k} (${fmtMod(getMod(finals[k]))})</option>`).join("")}
              </select>
            </label>
          </div>
          <div class="tag-list">
            <span class="tag-chip">💎 ${esc(matNames)}</span>
            <span class="tag-chip">⚖️ ${selectedItem.weightKg || wDef.weightKg || 1} kg</span>
            ${(selectedItem.isMasterwork || relic.isMasterwork) ? `<span class="badge badge-gold">★ Obra-Prima</span>` : ""}
            ${relic.oilProtected ? `<span class="badge badge-emerald">🧴 Óleo (7d)</span>` : ""}
          </div>
        </div>`;

      if (audio && typeof audio.drawWeapon64 === "function") {
        audio.drawWeapon64(showcaseEl.querySelector("#relic-main-canvas"), {
          weapon: wDef,
          materialIds: relic.materials || ["ferro"],
          grau: curGrau,
          element: relic.element,
          isMasterwork: Boolean(selectedItem.isMasterwork || relic.isMasterwork),
          durabilityPenalty: Number(relic.durabilityPenalty) || 0
        });
      }

      showcaseEl.querySelector("#rel-custom-name").onchange = (e) => {
        const nv = e.target.value.trim() || selectedItem.name;
        relic.customName = nv;
        selectedItem.name = nv;
        st.save("relic:rename");
        render(prof);
      };
      showcaseEl.querySelector("#rel-dc-attr").onchange = (e) => {
        relic.dcAttr = e.target.value;
        st.save("relic:attr");
        render(prof);
      };
    }

    // 3. Estatísticas de Combate ao Vivo
    if (combatEl) {
      const magicBonus = curGrau >= 5 ? 3 : (curGrau >= 3 ? 2 : (curGrau >= 1 ? 1 : 0));
      const durPen = Number(relic.durabilityPenalty) || 0;
      const dcAttr = relic.dcAttr || "FOR";
      const relicDC = 8 + bp + getMod(finals[dcAttr]) + magicBonus;
      const isArmor = Boolean(selectedItem.armorId || selectedItem.shieldId || selectedItem.category === "armor" || selectedItem.category === "shield");
      const isFocus = Boolean(selectedItem.focusId || selectedItem.category === "focus");

      combatEl.innerHTML = `
        <div class="tag-list" style="margin-bottom:0.45rem;">
          ${isArmor
            ? `<span class="badge badge-steel">🛡️ Bônus Relíquia: +${magicBonus} CA</span>`
            : isFocus
              ? `<span class="badge badge-arcane">🔮 Bônus Mágico Foco: +${magicBonus}</span>`
              : `<span class="badge badge-wax">⚔️ Ataque (${dcAttr}): ${fmtMod(getMod(finals[dcAttr]) + bp + magicBonus + durPen)}</span>
                 <span class="badge badge-gold">💥 ${esc(wDef.damageDie || "1d8")} ${fmtMod(getMod(finals[dcAttr]) + magicBonus + durPen)} ${esc(wDef.damageType || "")}${curGrau >= 2 && relic.element ? ` + 1d${curGrau >= 4 ? 8 : 6} ${relic.element}` : ""}</span>`}
          <span class="badge badge-arcane">🎯 CD Relíquia (${dcAttr}): ${relicDC}</span>
          ${wDef.baseMastery ? `<span class="badge badge-ink">Maestria: ${esc(wDef.baseMastery)}</span>` : ""}
        </div>`;
    }

    // 4. Integridade, Óleo & Modificações NPC (Somente Leitura aqui)
    if (physEl) {
      const durPen = Math.max(-5, Math.min(0, Number(relic.durabilityPenalty) || 0));
      const modsList = (Array.isArray(selectedItem.modifications) && selectedItem.modifications.length)
        ? selectedItem.modifications
        : (Array.isArray(relic.modifications) ? relic.modifications : []);
      const modTxt = modsList.length
        ? modsList.map((m) => (typeof m === "string" ? m : (m.name || m.id))).join(" • ")
        : "Nenhuma (exclusivo dos Artesãos NPC na Oficina)";

      physEl.innerHTML = `
        <div class="feature-card" style="border-left-color:var(--steel); margin-bottom:0.5rem;">
          <div class="inline-controls wrap" style="justify-content:space-between;">
            <div class="inline-controls">
              <span class="mini-label">Desgaste:</span>
              <button type="button" id="btn-rel-dur-dec" class="btn btn-ink btn-sm">−</button>
              <strong>${durPen}</strong>
              <button type="button" id="btn-rel-dur-inc" class="btn btn-ink btn-sm">+</button>
            </div>
            <div class="inline-controls wrap">
              <button type="button" id="btn-rel-oil" class="btn btn-sm ${relic.oilProtected ? "btn-emerald" : "btn-ink"}">${relic.oilProtected ? "🧴 Óleo ATIVO" : "🧴 Óleo de Linhaça"}</button>
              <button type="button" id="btn-rel-oficina" class="btn btn-gold btn-sm">🔨 Oficina NPC</button>
            </div>
          </div>
          <div class="muted-note" style="font-size:0.78rem; margin-top:0.25rem;"><strong>Modificações NPC:</strong> ${esc(modTxt)}</div>
        </div>`;

      physEl.querySelector("#btn-rel-dur-dec").onclick = () => {
        relic.durabilityPenalty = Math.max(-5, durPen - 1);
        selectedItem.durabilityPenalty = relic.durabilityPenalty;
        st.save("relic:durability");
        playSfx("jam");
        render(prof);
      };
      physEl.querySelector("#btn-rel-dur-inc").onclick = () => {
        relic.durabilityPenalty = Math.min(0, durPen + 1);
        selectedItem.durabilityPenalty = relic.durabilityPenalty;
        st.save("relic:durability");
        playSfx("anvil");
        render(prof);
      };
      physEl.querySelector("#btn-rel-oil").onclick = () => {
        relic.oilProtected = !relic.oilProtected;
        relic.oilHoursLeft = relic.oilProtected ? 168 : 0;
        st.save("relic:oil");
        playSfx("herb");
        render(prof);
      };
      physEl.querySelector("#btn-rel-oficina").onclick = () => {
        if (sh) sh.switchView("view-oficina");
      };
    }

    // 5. Selos Graus I–V
    global.document.querySelectorAll("#grau-tabs .grau-seal").forEach((seal) => {
      const g = parseInt(seal.dataset.grau, 10) || 1;
      seal.classList.toggle("active", g === selectedGrauTab);
      seal.classList.toggle("forged", curGrau >= g);
    });

    // 6. Painel do Grau Selecionado + Trilha IRREVERSÍVEL (B3.1)
    if (grauDetailEl) {
      const g = selectedGrauTab;
      const isForged = curGrau >= g;
      const minLvl = GRAU_MIN_LEVEL[g];
      const reasons = [];
      if (!gmMode) {
        if (totalLvl < minLvl) reasons.push(`Exige Nível Total ${minLvl}+ (atual: ${totalLvl}).`);
        if (g > curGrau + 1) reasons.push(`Desperte primeiro o Grau ${GRAU_ROMAN[g - 1]}.`);
        if (g >= 2 && othersG2.length) reasons.push(`Regra Anti-Combo: "${othersG2[0].customName}" já ocupa seu espaço Grau II+.`);
      }
      const canAwaken = reasons.length === 0;
      const skipAttrHighLoot = highLoot && (g === 2 || g === 4);
      const trilhas = getTrilhasForDef(wDef);
      const trilhaLocked = Boolean(relic.trilhaSealed && relic.trilhaId) && !gmMode;
      const curAttrPick = (relic.grauAttrs && relic.grauAttrs[g]) || "";

      const grauDescMap = {
        1: "Despertar Inicial: +1 mágico, exige Sintonização e +1 em 1 Atributo (teto 20).",
        2: "Afinidade Elemental: +1d6 elemental nos golpes e escolha IRREVERSÍVEL da Trilha Evolutiva.",
        3: "Maestria Desperta: +2 mágico e +1 Carga de Trilha recuperada em Descanso Curto.",
        4: "Poder Elevado: dano elemental sobe para 1d8 e técnica avançada da Trilha.",
        5: "Relíquia Ancestral: +3 mágico, +1 Atributo (teto 30) e Técnica Suprema (1×/Curto)."
      };

      grauDetailEl.innerHTML = `
        <div class="feature-card" style="border-left-color:var(--gold);">
          <div class="box-header" style="margin-bottom:0.2rem;">
            <strong>✨ Grau ${GRAU_ROMAN[g]} — ${esc(PATENTES[g])} (Nv. ${minLvl}+)</strong>
            <span class="badge ${isForged ? "badge-emerald" : (canAwaken ? "badge-gold" : "badge-wax")}">
              ${isForged ? "✓ Desperto" : (canAwaken ? "Disponível" : "🔒 Bloqueado")}
            </span>
          </div>
          <p style="font-size:0.82rem;">${esc(grauDescMap[g])}</p>

          ${skipAttrHighLoot
            ? `<div class="muted-note">⚡ <strong>High Loot ativo:</strong> o +1 de Atributo dos Graus II e IV fica desativado.</div>`
            : `<label for="rel-grau-attr" class="inline-field" style="margin-top:0.3rem;">+1 Atributo do Grau ${GRAU_ROMAN[g]}:
                 <select id="rel-grau-attr" name="relicGrauAttr">
                   <option value="">— Escolher —</option>
                   ${ATTR_KEYS.map((k) => `<option value="${k}" ${curAttrPick === k ? "selected" : ""}>+1 ${k}${g === 5 ? " (teto 30)" : ""}</option>`).join("")}
                 </select>
               </label>`}

          ${g >= 2 ? `
            <div class="field-pair" style="margin-top:0.4rem;">
              <label for="rel-trilha-sel">Trilha Evolutiva ${trilhaLocked ? "🔒 (Irreversível)" : ""}
                <select id="rel-trilha-sel" name="relicTrilhaSelect" ${trilhaLocked ? "disabled" : ""}>
                  <option value="">— Escolher Trilha —</option>
                  ${trilhas.map((tr) => `<option value="${esc(tr.id)}" ${relic.trilhaId === tr.id ? "selected" : ""}>${esc(tr.name)}</option>`).join("")}
                </select>
              </label>
              <label for="rel-elem-sel">Elemento Desperto
                <select id="rel-elem-sel" name="relicElementSelect">
                  <option value="">— Escolher Elemento —</option>
                  ${ELEMENTS_LIST.map((el) => `<option value="${el}" ${relic.element === el ? "selected" : ""}>${el}</option>`).join("")}
                </select>
              </label>
            </div>
            ${relic.trilhaId && !relic.trilhaSealed ? `
              <div class="inline-controls wrap" style="margin-top:0.35rem;">
                <button type="button" id="btn-rel-seal-trilha" class="btn btn-arcane btn-sm">🔒 Selar Trilha Definitivamente</button>
                <span class="muted-note" style="font-size:0.75rem;">Após selar, apenas o Mestre pode alterar a Trilha.</span>
              </div>` : ""}
            ${relic.trilhaSealed && gmMode ? `
              <div style="margin-top:0.3rem;">
                <button type="button" id="btn-rel-unseal-gm" class="btn btn-gold btn-sm">👑 Destravar Trilha (GM)</button>
              </div>` : ""}` : ""}

          ${!isForged && !canAwaken ? `<div class="lock-notice" style="margin-top:0.35rem;">${esc(reasons.join(" • "))}</div>` : ""}

          <div class="inline-controls wrap" style="margin-top:0.5rem; justify-content:space-between;">
            ${isForged
              ? `<button type="button" id="btn-rel-down" class="btn btn-ink btn-sm" ${!gmMode && curGrau >= 2 && relic.trilhaSealed && g <= 2 ? "disabled" : ""}>↩️ Reduzir p/ Grau ${GRAU_ROMAN[g - 1]}</button>`
              : `<button type="button" id="btn-rel-up" class="btn btn-wax btn-sm" ${!canAwaken ? "disabled" : ""}>✨ Despertar Grau ${GRAU_ROMAN[g]}</button>`}
            ${curGrau > 0 ? `<span class="badge badge-arcane">🔮 Requer Sintonização</span>` : ""}
          </div>
        </div>`;

      const attrSel = grauDetailEl.querySelector("#rel-grau-attr");
      if (attrSel) {
        attrSel.onchange = () => {
          if (!relic.grauAttrs) relic.grauAttrs = {};
          relic.grauAttrs[g] = attrSel.value;
          st.save("relic:grau-attr");
          if (typeof st.notifyVitalsRecalc === "function") st.notifyVitalsRecalc(prof, "relic:grau-attr");
          if (sh) sh.renderHeaderAndChrome();
        };
      }
      const trSel = grauDetailEl.querySelector("#rel-trilha-sel");
      if (trSel) {
        trSel.onchange = () => {
          relic.trilhaId = trSel.value || null;
          st.save("relic:trilha");
          render(prof);
        };
      }
      const elSel = grauDetailEl.querySelector("#rel-elem-sel");
      if (elSel) {
        elSel.onchange = () => {
          relic.element = elSel.value || null;
          st.save("relic:element");
          render(prof);
        };
      }

      const btnSeal = grauDetailEl.querySelector("#btn-rel-seal-trilha");
      if (btnSeal) {
        btnSeal.onclick = () => {
          relic.trilhaSealed = true;
          st.save("relic:seal-trilha");
          playSfx("unlock");
          toast("🔒 Trilha Evolutiva selada definitivamente neste equipamento!");
          render(prof);
        };
      }
      const btnUnseal = grauDetailEl.querySelector("#btn-rel-unseal-gm");
      if (btnUnseal) {
        btnUnseal.onclick = () => {
          relic.trilhaSealed = false;
          st.save("relic:unseal-trilha-gm");
          playSfx("click");
          render(prof);
        };
      }

      const btnUp = grauDetailEl.querySelector("#btn-rel-up");
      if (btnUp) {
        btnUp.onclick = () => {
          relic.grau = g;
          if (g >= 2 && relic.trilhaId) relic.trilhaSealed = true;
          selectedItem.relicGrau = g;
          st.save("relic:awaken");
          if (typeof st.notifyVitalsRecalc === "function") st.notifyVitalsRecalc(prof, "relic:awaken");
          playSfx("unlock");
          if (sh) sh.renderHeaderAndChrome();
          toast(`✨ <strong>${esc(relic.customName)}</strong> despertou para o <strong>Grau ${GRAU_ROMAN[g]}</strong>!`);
          render(prof);
        };
      }
      const btnDown = grauDetailEl.querySelector("#btn-rel-down");
      if (btnDown) {
        btnDown.onclick = () => {
          relic.grau = Math.max(0, g - 1);
          selectedItem.relicGrau = relic.grau;
          st.save("relic:downgrade");
          if (typeof st.notifyVitalsRecalc === "function") st.notifyVitalsRecalc(prof, "relic:downgrade");
          playSfx("click");
          if (sh) sh.renderHeaderAndChrome();
          render(prof);
        };
      }
    }

    // 7. Cargas da Relíquia
    if (chargesEl) {
      if (!relic.charges) relic.charges = { trilha: 0, supreme: 0 };
      const maxTrilha = curGrau >= 4 ? 4 : (curGrau >= 3 ? 3 : (curGrau >= 2 ? 2 : 0));
      const maxSup = curGrau >= 5 ? 1 : 0;

      if (!maxTrilha && !maxSup) {
        chargesEl.innerHTML = `<div class="muted-note" style="margin-top:0.45rem;">Cargas de Trilha despertam no Grau II; Técnica Suprema no Grau V.</div>`;
      } else {
        const usedT = Math.max(0, Math.min(maxTrilha, Number(relic.charges.trilha) || 0));
        const usedS = Math.max(0, Math.min(maxSup, Number(relic.charges.supreme) || 0));
        chargesEl.innerHTML = `
          <div class="inline-controls wrap" style="margin-top:0.5rem;">
            ${maxTrilha ? `
              <div class="check-pill">
                <strong>⚡ Cargas Trilha: ${maxTrilha - usedT}/${maxTrilha}</strong>
                <button type="button" class="btn btn-wax btn-sm" id="btn-rel-ch-t-use" ${usedT >= maxTrilha ? "disabled" : ""}>−1</button>
                <button type="button" class="btn btn-emerald btn-sm" id="btn-rel-ch-t-rec" ${usedT <= 0 ? "disabled" : ""}>+1</button>
              </div>` : ""}
            ${maxSup ? `
              <div class="check-pill">
                <strong>👑 Suprema: ${maxSup - usedS}/${maxSup}</strong>
                <button type="button" class="btn btn-wax btn-sm" id="btn-rel-ch-s-use" ${usedS >= maxSup ? "disabled" : ""}>−1</button>
                <button type="button" class="btn btn-emerald btn-sm" id="btn-rel-ch-s-rec" ${usedS <= 0 ? "disabled" : ""}>+1</button>
              </div>` : ""}
          </div>`;

        const bindCh = (id, fn) => { const el = chargesEl.querySelector(id); if (el) el.onclick = () => { fn(); st.save("relic:charges"); playSfx("click"); render(prof); }; };
        bindCh("#btn-rel-ch-t-use", () => { relic.charges.trilha = Math.min(maxTrilha, usedT + 1); });
        bindCh("#btn-rel-ch-t-rec", () => { relic.charges.trilha = Math.max(0, usedT - 1); });
        bindCh("#btn-rel-ch-s-use", () => { relic.charges.supreme = Math.min(maxSup, usedS + 1); });
        bindCh("#btn-rel-ch-s-rec", () => { relic.charges.supreme = Math.max(0, usedS - 1); });
      }
    }

    renderVault(prof);
  }

  function renderVault(prof) {
    const vaultEl = global.document.getElementById("vault-list");
    const st = getStore();
    if (!vaultEl || !st) return;
    const rels = ensureRelicsContainer(prof);
    if (!rels.vault.length) {
      vaultEl.innerHTML = `<span class="muted-note">Nenhuma relíquia arquivada no Cofre.</span>`;
      return;
    }

    vaultEl.innerHTML = rels.vault.map((v, idx) => `
      <div class="vault-item">
        <div>
          <strong>⚔️ ${esc(v.customName || "Relíquia")}</strong>
          <span class="badge badge-gold">Grau ${GRAU_ROMAN[Number(v.grau) || 0]}</span>
        </div>
        <div class="inline-controls">
          ${v.itemInstanceId ? `<button type="button" class="btn btn-emerald btn-sm" data-vault-open="${esc(v.itemInstanceId)}">Abrir</button>` : ""}
          <button type="button" class="btn btn-ink btn-sm" data-vault-del="${idx}">✕</button>
        </div>
      </div>`).join("");

    vaultEl.querySelectorAll("[data-vault-open]").forEach((b) => {
      b.onclick = () => { rels.activeItemId = b.dataset.vaultOpen; playSfx("click"); render(prof); };
    });
    vaultEl.querySelectorAll("[data-vault-del]").forEach((b) => {
      b.onclick = () => { rels.vault.splice(parseInt(b.dataset.vaultDel, 10), 1); st.save("relic:vault-del"); renderVault(prof); };
    });
  }

  function openExportPngModal() {
    const sh = getShell();
    const st = getStore();
    const audio = getAudio();
    const prof = st && st.getActiveProfile ? st.getActiveProfile() : null;
    if (!sh || !prof) return;
    const rels = ensureRelicsContainer(prof);
    const items = getAwakenableItems(prof);
    const sel = items.find((x) => x.id === rels.activeItemId);
    const relic = sel ? getOrCreateRelicRecord(prof, sel) : null;
    if (!sel || !relic) { toast("ℹ️ Selecione um equipamento primeiro."); return; }

    const body = sh.openDialog(`🖼️ Cartão da Relíquia — ${relic.customName}`, `
      <div style="text-align:center;">
        <canvas id="relic-png-cv" width="760" height="440" style="max-width:100%; height:auto; border-radius:8px; border:2px solid var(--gold);"></canvas>
        <div style="margin-top:0.65rem;">
          <button type="button" id="btn-rel-dl-png" class="btn btn-gold">⬇️ Baixar Cartão (.png)</button>
        </div>
      </div>`, "modal-lg");
    if (!body) return;

    const cv = body.querySelector("#relic-png-cv");
    const wDef = resolveItemDef(sel);
    if (audio && typeof audio.renderRelicCardPNG === "function") {
      audio.renderRelicCardPNG(cv, {
        weapon: wDef,
        customName: relic.customName || sel.name,
        bearerName: (prof.character && prof.character.name) || "Aventureiro",
        classLabel: sh.getProfileClassSummary(prof),
        grau: Number(relic.grau) || 0,
        grauLabel: PATENTES[Number(relic.grau) || 0],
        materialIds: relic.materials || ["ferro"],
        materialLabel: (relic.materials || ["ferro"]).join(" + "),
        element: relic.element,
        isMasterwork: Boolean(sel.isMasterwork || relic.isMasterwork),
        durabilityPenalty: Number(relic.durabilityPenalty) || 0,
        weightText: `${sel.weightKg || wDef.weightKg || 1} kg`,
        valueText: `${sel.valuePo || wDef.costPo || 0} po`,
        masteries: wDef.baseMastery ? [wDef.baseMastery] : [],
        props: wDef.properties || [],
        dmgText: wDef.damageDie ? `${wDef.damageDie} ${wDef.damageType || ""}` : ""
      });
    } else {
      const ctx = cv.getContext("2d");
      ctx.fillStyle = "#2c1810";
      ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = "#dfb14f";
      ctx.font = "bold 32px Georgia, serif";
      ctx.fillText(relic.customName || sel.name, 40, 80);
      ctx.fillStyle = "#f9f1de";
      ctx.font = "20px sans-serif";
      ctx.fillText(`${PATENTES[Number(relic.grau) || 0]} • Portador: ${(prof.character && prof.character.name) || "Aventureiro"}`, 40, 130);
    }

    body.querySelector("#btn-rel-dl-png").onclick = () => {
      const a = global.document.createElement("a");
      a.download = `reliquia-${norm(relic.customName || "item").replace(/[^a-z0-9]+/g, "-")}.png`;
      a.href = cv.toDataURL("image/png");
      a.click();
      playSfx("coin");
      toast("🖼️ Cartão PNG baixado!");
    };
  }

  function init(shell) {
    if (initialized) return;
    shellRef = shell || global.LIVRO_ALMA_SHELL || null;
    initialized = true;

    const bind = (id, ev, fn) => { const el = global.document.getElementById(id); if (el) el[ev] = fn; };
    bind("shelf-search", "oninput", (e) => { shelfSearch = e.target.value; render(); });
    bind("filter-group", "onchange", (e) => { shelfGroup = e.target.value; render(); });
    bind("btn-clear-filters", "onclick", () => {
      shelfSearch = "";
      shelfGroup = "all";
      const s = global.document.getElementById("shelf-search"); if (s) s.value = "";
      const g = global.document.getElementById("filter-group"); if (g) g.value = "all";
      render();
    });

    global.document.querySelectorAll("#grau-tabs .grau-seal").forEach((seal) => {
      seal.onclick = () => { selectedGrauTab = parseInt(seal.dataset.grau, 10) || 1; playSfx("click"); render(); };
    });

    bind("btn-forja-equip-loadout", "onclick", () => {
      const st = getStore();
      const prof = st && st.getActiveProfile ? st.getActiveProfile() : null;
      if (!prof) return;
      const rels = ensureRelicsContainer(prof);
      if (rels.activeItemId && global.LIVRO_ALMA_INVENTARIO) {
        global.LIVRO_ALMA_INVENTARIO.equipInventoryItem(prof, rels.activeItemId);
        render(prof);
      }
    });

    bind("btn-export-relic-png", "onclick", openExportPngModal);

    bind("btn-save-vault", "onclick", () => {
      const st = getStore();
      const prof = st && st.getActiveProfile ? st.getActiveProfile() : null;
      if (!prof) return;
      const rels = ensureRelicsContainer(prof);
      const sel = getAwakenableItems(prof).find((x) => x.id === rels.activeItemId);
      if (!sel) { toast("ℹ️ Selecione um equipamento primeiro."); return; }
      const copy = JSON.parse(JSON.stringify(getOrCreateRelicRecord(prof, sel)));
      const idx = rels.vault.findIndex((v) => v && v.itemInstanceId === sel.id);
      if (idx >= 0) rels.vault[idx] = copy;
      else rels.vault.unshift(copy);
      st.save("relic:vault-save");
      playSfx("coin");
      renderVault(prof);
      toast(`💾 <strong>${esc(copy.customName)}</strong> arquivada no Cofre!`);
    });
  }

  global.LIVRO_ALMA_RELIQUIAS_UI = {
    init,
    render
  };
})(window);
