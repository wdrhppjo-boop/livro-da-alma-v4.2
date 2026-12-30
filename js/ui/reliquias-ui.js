/* ============================================================================
   LIVRO DA ALMA v7.2 — LOTE 4, ENTREGA 4.3: DESPERTAR & RELÍQUIAS (GRAUS I–V)
   Arquivo: js/ui/reliquias-ui.js
   Exportação Global: window.LIVRO_ALMA_RELIQUIAS_UI
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/art-engine.js (LIVRO_ALMA_ART — 128×128 HiDPI)
     - js/core/prereq-engine.js (LIVRO_ALMA_PREREQ)
     - js/core/encumbrance-engine.js (LIVRO_ALMA_ENCUMBRANCE)
     - js/core/glossary-inline.js (LIVRO_ALMA_GLOSSARY_INLINE)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - js/ui/inventario.js (LIVRO_ALMA_INVENTARIO)
     - data/armas/registro.js (GRIMORIO_ARMAS)
     - data/oficina/materiais.js (GRIMORIO_MATERIAIS)
     - data/oficina/modificacoes.js (GRIMORIO_MODS / GRIMORIO_MODIFICACOES)
   Novidades v7.2:
     - Arte Procedural HiDPI 128×128 (prateleira, visor evolutivo e Cartão PNG)
       integrada ao motor unificado LIVRO_ALMA_ART
     - Remoção total de vínculos com dice-engine.js e view-oficina do jogador
     - Atalho direto para reparo de desgaste na Forja do Jogador
     - Respeito à trava de mochila largada e à proficiência em Armas de Fogo
   ============================================================================ */

(function (global) {
  "use strict";

  let shellRef = null;
  let initialized = false;

  const ATTRS = ["FOR", "DES", "CON", "INT", "SAB", "CAR"];
  const GRAU_ROMAN = ["0", "I", "II", "III", "IV", "V"];
  const GRAU_META = [
    null,
    { grau: 1, minLvl: 4,  magic: 1, elemDie: "",    charges: 0, title: "Despertar Inicial",  desc: "+1 mágico em ataque/dano (ou CA/CD conforme o tipo), exige Sintonização e concede +1 em 1 Atributo (teto 20)." },
    { grau: 2, minLvl: 8,  magic: 1, elemDie: "1d6", charges: 1, title: "Afinidade Elemental", desc: "Desperta +1d6 de dano/proteção elemental e abre a escolha IRREVERSÍVEL da Trilha Evolutiva (1 Carga/Descanso Curto)." },
    { grau: 3, minLvl: 12, magic: 2, elemDie: "1d6", charges: 2, title: "Maestria Desperta",  desc: "Bônus mágico sobe para +2, +1 Carga de Trilha (2/Curto) e +1 em 1 Atributo (teto 20)." },
    { grau: 4, minLvl: 16, magic: 2, elemDie: "1d8", charges: 2, title: "Poder Elevado",      desc: "Dado elemental evolui para 1d8 e libera a técnica avançada da sua Trilha Evolutiva." },
    { grau: 5, minLvl: 19, magic: 3, elemDie: "1d8", charges: 3, title: "Relíquia Ancestral", desc: "Bônus mágico +3, 3 Cargas de Trilha, +1 em 1 Atributo (teto 30) e Técnica Suprema da Trilha." }
  ];

  const ELEMENTS = [
    { id: "Fogo",       icon: "🔥", color: "#ea580c" },
    { id: "Frio",       icon: "❄️", color: "#0284c7" },
    { id: "Elétrico",   icon: "⚡", color: "#eab308" },
    { id: "Ácido",      icon: "🧪", color: "#65a30d" },
    { id: "Trovejante", icon: "🌩️", color: "#4f46e5" },
    { id: "Radiante",   icon: "☀️", color: "#f59e0b" },
    { id: "Necrótico",  icon: "💀", color: "#7e22ce" },
    { id: "Energia",    icon: "✨", color: "#ec4899" },
    { id: "Psíquico",   icon: "🔮", color: "#9333ea" }
  ];

  const DEFAULT_TRILHAS = [
    {
      id: "vanguarda",
      name: "Trilha da Vanguarda",
      desc: "Impacto direto, quebra de postura e pressão implacável em combate.",
      t2: "1 Carga: adiciona +1d8 elemental extra no acerto e empurra o alvo 3 m.",
      t4: "Ao acertar crítico ou derrubar um alvo, recupera 1 Carga (1×/Curto).",
      t5: "Suprema (2 Cargas): golpe devastador com +4d8 elemental e alvo Caído (TR FOR)."
    },
    {
      id: "tempestade",
      name: "Trilha da Tempestade",
      desc: "Velocidade, golpes encadeados, alcance elemental e mobilidade tática.",
      t2: "1 Carga: +3 m de deslocamento no turno e golpe em arco atingindo 1 alvo adjacente.",
      t4: "Seu primeiro ataque do turno ganha alcance +1,5 m (ou +9 m à distância) com rastro elemental.",
      t5: "Suprema (2 Cargas): investida relâmpago de até 9 m sem provocar ataques de oportunidade com 2 golpes energizados."
    },
    {
      id: "bastiao",
      name: "Trilha do Bastião",
      desc: "Proteção reativa, redução de dano elemental e controle de espaço.",
      t2: "1 Carga (Reação): reduz dano recebido em 1d10 + BP ou concede +2 CA contra 1 ataque.",
      t4: "Enquanto empunhar/vestir a Relíquia, ganha Resistência ao Elemento escolhido.",
      t5: "Suprema (2 Cargas): cúpula de 4,5 m por 1 turno concedendo meia cobertura e Resistência elemental a aliados."
    },
    {
      id: "arcana",
      name: "Trilha do Sábio Arcano",
      desc: "Canalização mística pura, amplificação elemental e controle arcano.",
      t2: "1 Carga: projeta onda elemental de 9 m causando 2d8 + BP do elemento (TR DES ½).",
      t4: "+1 na CD de resistências de efeitos da Relíquia e ignora resistência ao elemento escolhido.",
      t5: "Suprema (2 Cargas): explosão rúnica em raio de 6 m (5d8 elemental + condição do elemento)."
    }
  ];

  const ui = {
    search: "",
    groupFilter: "all",
    activeGrauTab: 1,
    attrDraftByKey: {},
    trilhaDraftByItem: {},
    elemDraftByItem: {}
  };

  /* --------------------------------------------------------------------------
     1. ACESSORES SEGUROS & UTILITÁRIOS
     -------------------------------------------------------------------------- */
  function getStore()    { return global.LIVRO_ALMA_STORE || null; }
  function getArt()      { return global.LIVRO_ALMA_ART || null; }
  function getPrereq()   { return global.LIVRO_ALMA_PREREQ || null; }
  function getEncumb()   { return global.LIVRO_ALMA_ENCUMBRANCE || null; }
  function getGlossary() { return global.LIVRO_ALMA_GLOSSARY_INLINE || null; }
  function getShell()    { return shellRef || global.LIVRO_ALMA_SHELL || null; }
  function getInv()      { return global.LIVRO_ALMA_INVENTARIO || null; }
  function getArmas()    { return global.GRIMORIO_ARMAS || null; }
  function getMats()     { return global.GRIMORIO_MATERIAIS || null; }
  function getMods()     { return global.GRIMORIO_MODS || global.GRIMORIO_MODIFICACOES || null; }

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

  function getMod(score) {
    return Math.floor(((Number(score) || 10) - 10) / 2);
  }

  function playSfx(name) {
    const sh = getShell();
    if (sh && typeof sh.playSfx === "function") sh.playSfx(name);
  }

  function toast(html) {
    const sh = getShell();
    if (sh && typeof sh.toast === "function") sh.toast(html);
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

  function isHighLoot() {
    const st = getStore();
    return Boolean(st && typeof st.isRuleEnabled === "function" ? st.isRuleEnabled("highLoot") : true);
  }

  function grauGrantsAttribute(grau) {
    if (grau === 1 || grau === 3 || grau === 5) return true;
    if ((grau === 2 || grau === 4) && !isHighLoot()) return true;
    return false;
  }

  function isItemDropped(prof, invItem) {
    if (!prof || !invItem) return false;
    const enc = getEncumb();
    if (enc && typeof enc.isItemInDroppedContainer === "function") {
      return enc.isItemInDroppedContainer(invItem, prof);
    }
    const inv = getInv();
    if (inv && typeof inv.isItemInDroppedPack === "function") {
      return inv.isItemInDroppedPack(prof, invItem);
    }
    return false;
  }

  function resolveCatalogDef(invItem) {
    const armApi = getArmas();
    if (!armApi || !invItem) return null;
    const refId = invItem.weaponId || invItem.armorId || invItem.shieldId || invItem.focusId;
    if (!refId) return null;
    if (typeof armApi.resolveItem === "function") return armApi.resolveItem(refId);
    if (typeof armApi.getById === "function") return armApi.getById(refId);
    return null;
  }

  function inferItemKind(invItem, def) {
    if (invItem.armorId || (def && norm(def.group || def.category).includes("armadura"))) return "armor";
    if (invItem.shieldId || (def && norm(def.group || def.category).includes("escudo"))) return "shield";
    if (invItem.focusId || (def && norm(def.group || def.category).includes("foco"))) return "focus";
    return "weapon";
  }

  function inferItemGroup(invItem, def) {
    if (def && def.group) return def.group;
    const kind = inferItemKind(invItem, def);
    if (kind === "armor") return "Armaduras";
    if (kind === "shield") return "Escudos";
    if (kind === "focus") return "Focos";
    return (def && def.category) || "Espadas";
  }

  function getEligibleInventoryEquipment(prof) {
    const items = (prof && prof.inventory && Array.isArray(prof.inventory.items)) ? prof.inventory.items : [];
    return items.filter((it) => {
      if (!it || (Number(it.qty) || 0) <= 0) return false;
      if (it.weaponId || it.armorId || it.shieldId || it.focusId) return true;
      return ["weapon", "armor", "shield", "focus", "equip"].includes(it.category);
    });
  }

  function getTrilhasForDef(def) {
    if (def && Array.isArray(def.trilhas) && def.trilhas.length) return def.trilhas;
    if (def && Array.isArray(def.paths) && def.paths.length) return def.paths;
    return DEFAULT_TRILHAS;
  }

  function isItemEquipped(prof, invItem) {
    if (!prof || !invItem || isItemDropped(prof, invItem)) return false;
    if (invItem.equipped) return true;
    const lo = (prof.inventory && prof.inventory.loadout) || {};
    return Object.values(lo).includes(invItem.id);
  }

  function getMaterialInfo(matId) {
    const matApi = getMats();
    if (!matApi) return { id: matId || "ferro", name: matId || "Ferro", tier: "C", hardness: "d6", palette: { base: "#8b9bb4" } };
    if (typeof matApi.getById === "function") return matApi.getById(matId) || matApi.getById("ferro");
    const hit = (matApi.LIST || []).find((m) => m && m.id === matId);
    return hit || { id: matId || "ferro", name: matId || "Ferro", tier: "C", hardness: "d6", palette: { base: "#8b9bb4" } };
  }

  /* --------------------------------------------------------------------------
     2. ARTE HiDPI 128×128 VIA LIVRO_ALMA_ART & EXPORTAÇÃO DE CARTÃO PNG
     -------------------------------------------------------------------------- */
  function renderRelicCanvas(canvas, invItem, rec, def, grauOverride, elemOverride) {
    if (!canvas) return;
    const artApi = getArt();
    const g = grauOverride != null ? grauOverride : (Number(rec && rec.grau) || 0);
    const elem = elemOverride || (rec && rec.element) || "";

    if (artApi && typeof artApi.renderToCanvas === "function") {
      artApi.renderToCanvas(canvas, invItem, {
        def,
        relic: Object.assign({}, rec, { grau: g, element: elem }),
        grau: g,
        element: elem,
        darkBg: g >= 1
      });
      return;
    }

    // Fallback mínimo caso art-engine.js não tenha sido carregado
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#1b130e";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#dfb14f";
    ctx.font = "bold 28px serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("✨", canvas.width / 2, canvas.height / 2);
  }

  function exportRelicCardPng(prof, invItem, rec, def, statsSummary) {
    const cv = global.document.createElement("canvas");
    cv.width = 620;
    cv.height = 390;
    const ctx = cv.getContext("2d");

    const bg = ctx.createLinearGradient(0, 0, 0, 390);
    bg.addColorStop(0, "#f9f1de");
    bg.addColorStop(1, "#e4cfa3");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 620, 390);

    ctx.strokeStyle = "#8f1d24";
    ctx.lineWidth = 6;
    ctx.strokeRect(10, 10, 600, 370);
    ctx.strokeStyle = "#b58328";
    ctx.lineWidth = 2;
    ctx.strokeRect(18, 18, 584, 354);

    // Arte HiDPI 128×128 do motor unificado
    const iconCv = global.document.createElement("canvas");
    iconCv.width = 128;
    iconCv.height = 128;
    renderRelicCanvas(iconCv, invItem, rec, def);
    ctx.drawImage(iconCv, 32, 32, 112, 112);
    ctx.strokeStyle = "#b58328";
    ctx.lineWidth = 2.5;
    ctx.strokeRect(32, 32, 112, 112);

    const mat = getMaterialInfo((rec.materials && rec.materials[0]) || invItem.materialId || "ferro");
    const title = rec.customName || invItem.name || "Relíquia";
    ctx.fillStyle = "#24180e";
    ctx.font = "bold 24px Georgia, serif";
    ctx.fillText(title.slice(0, 30), 162, 62);

    ctx.fillStyle = "#8f1d24";
    ctx.font = "bold 15px sans-serif";
    const sub = `Grau ${GRAU_ROMAN[rec.grau || 0]}${rec.trilhaName ? ` • ${rec.trilhaName}` : ""}${rec.element ? ` (${rec.element})` : ""}`;
    ctx.fillText(sub.slice(0, 44), 162, 90);

    ctx.fillStyle = "#4c3623";
    ctx.font = "13px sans-serif";
    ctx.fillText(`Portador: ${(prof.character && prof.character.name) || "Herói"}`, 162, 114);
    ctx.fillText(`Material: ${mat.name} (Tier ${mat.tier})`, 162, 134);

    ctx.strokeStyle = "#bfa273";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(32, 162);
    ctx.lineTo(588, 162);
    ctx.stroke();

    ctx.fillStyle = "#24180e";
    ctx.font = "14px sans-serif";
    let y = 192;
    statsSummary.forEach((line) => {
      ctx.fillText(String(line).slice(0, 74), 34, y);
      y += 26;
    });

    ctx.fillStyle = "#6e543b";
    ctx.font = "italic 12px Georgia, serif";
    ctx.fillText("Livro da Alma • Grimório Digital", 34, 356);

    const a = global.document.createElement("a");
    a.href = cv.toDataURL("image/png");
    a.download = `reliquia-${norm(title).replace(/[^a-z0-9]+/g, "-") || "item"}.png`;
    a.click();
    playSfx("coin");
    toast(`Cartão PNG de <strong>${esc(title)}</strong> exportado!`);
  }

  /* --------------------------------------------------------------------------
     3. CÁLCULO DE STATUS REAIS DO ITEM SELECIONADO (INCL. ARMAS DE FOGO)
     -------------------------------------------------------------------------- */
  function computeItemStats(prof, invItem, rec, def) {
    const st = getStore();
    const prereq = getPrereq();
    const matApi = getMats();
    const modApi = getMods();

    const totalLvl = st && typeof st.getProfileTotalLevel === "function" ? st.getProfileTotalLevel(prof) : 1;
    const bp = st && typeof st.getBP === "function" ? st.getBP(totalLvl) : (Math.ceil(totalLvl / 4) + 1);
    const finals = (prereq && typeof prereq.getEffectiveAttributes === "function")
      ? prereq.getEffectiveAttributes(prof).finals
      : ((prof.character && prof.character.baseAttrs) || { FOR: 10, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 });

    const kind = inferItemKind(invItem, def);
    const grau = Number(rec.grau) || 0;
    const meta = GRAU_META[grau] || { magic: 0, elemDie: "", charges: 0 };
    const mods = (Array.isArray(rec.modifications) && rec.modifications.length) ? rec.modifications : (invItem.modifications || []);
    const matIds = (Array.isArray(rec.materials) && rec.materials.length) ? rec.materials : [invItem.materialId || "ferro"];
    const primaryMat = getMaterialInfo(matIds[0]);
    const durPen = Number(rec.durabilityPenalty || invItem.durabilityPenalty || 0);

    const props = (modApi && def && typeof modApi.getEffectiveProperties === "function")
      ? modApi.getEffectiveProperties(def, mods)
      : ((def && def.properties) || []);

    const matCombat = (matApi && typeof matApi.getCombatModifiersForItem === "function")
      ? matApi.getCombatModifiersForItem(matIds, {
          heroLevel: totalLvl,
          isMasterwork: Boolean(rec.isMasterwork || invItem.isMasterwork),
          weaponDmgTypes: [def ? (def.damageType || def.dmgType || "Cortante") : "Cortante"]
        })
      : null;

    const modLabels = mods.map((m) => (typeof m === "object" ? (m.name || m.id) : m)).filter(Boolean);

    if (kind === "weapon") {
      const pNorm = props.map(norm);
      const isFirearm = prereq && typeof prereq.isFirearmItem === "function"
        ? prereq.isFirearmItem(invItem, def)
        : Boolean(def && norm(def.group) === "fogo");
      const proficient = prereq && typeof prereq.isProficientWithItem === "function"
        ? prereq.isProficientWithItem(prof, invItem)
        : !isFirearm;

      const isFinesse = pNorm.some((p) => p.includes("acuidade"));
      const isRanged = isFirearm || (def && def.category === "Distância") || pNorm.some((p) => p.includes("municao"));
      const attrKey = isRanged ? "DES" : (isFinesse && getMod(finals.DES) > getMod(finals.FOR) ? "DES" : "FOR");
      const attrMod = getMod(finals[attrKey]);
      const profAdd = proficient ? bp : 0;
      const matAtk = matCombat ? (Number(matCombat.weapon.attackBonus) || 0) : 0;
      const matDmg = matCombat ? (Number(matCombat.weapon.damageBonus) || 0) : 0;
      const dmgDie = (modApi && def && typeof modApi.getEffectiveDamageDie === "function")
        ? modApi.getEffectiveDamageDie(def, mods, false)
        : ((def && (def.damageDie || def.dmg)) || "1d6");
      const dmgType = (def && (def.damageType || def.dmgType)) || "Cortante";
      const atkTotal = attrMod + profAdd + meta.magic + matAtk + durPen;
      const dmgTotal = attrMod + meta.magic + matDmg + durPen;

      return {
        kind,
        proficient,
        isFirearm,
        primaryMat,
        matIds,
        mods: modLabels,
        props,
        durPen,
        mastery: proficient ? ((def && def.baseMastery) || "") : "",
        badges: [
          { cls: "badge-wax",     text: `🎯 Acerto ${fmtMod(atkTotal)} (${attrKey}${proficient ? "" : " • s/ BP"})` },
          { cls: "badge-gold",    text: `💥 Dano ${dmgDie}${fmtMod(dmgTotal)} ${dmgType}` },
          ...(meta.elemDie && rec.element ? [{ cls: "badge-arcane", text: `+${meta.elemDie} ${rec.element}` }] : []),
          ...(meta.magic > 0 ? [{ cls: "badge-emerald", text: `Mágico +${meta.magic}` }] : []),
          ...(!proficient ? [{ cls: "badge-wax", text: isFirearm ? "⚠️ Sem Prof. (Armas de Fogo)" : "⚠️ Sem Proficiência" }] : [])
        ],
        summaryLines: [
          `Ataque: ${fmtMod(atkTotal)} (${attrKey}${proficient ? ` + BP +${bp}` : " • Sem Proficiência"}${meta.magic ? ` + Mágico +${meta.magic}` : ""})`,
          `Dano: ${dmgDie}${fmtMod(dmgTotal)} ${dmgType}${meta.elemDie && rec.element ? ` + ${meta.elemDie} ${rec.element}` : ""}`,
          `Maestria: ${proficient ? ((def && def.baseMastery) || "—") : "Inativa (Sem Prof.)"} • Propriedades: ${props.join(", ") || "Padrão"}`,
          `Modificações: ${modLabels.length ? modLabels.join(", ") : "Nenhuma"} • Desgaste: ${durPen}`
        ]
      };
    }

    if (kind === "armor" || kind === "shield") {
      const baseAc = Number((def && (def.baseAC || def.acBonus)) || (kind === "shield" ? 2 : 11));
      const acLabel = kind === "shield" ? `+${baseAc + meta.magic} CA` : `CA Base ${baseAc + meta.magic}`;
      return {
        kind,
        proficient: true,
        isFirearm: false,
        primaryMat,
        matIds,
        mods: modLabels,
        props,
        durPen,
        mastery: "",
        badges: [
          { cls: "badge-steel", text: `🛡️ ${acLabel}` },
          ...(meta.magic > 0 ? [{ cls: "badge-emerald", text: `Defesa Mágica +${meta.magic}` }] : []),
          ...(rec.element && grau >= 2 ? [{ cls: "badge-arcane", text: `Afinidade: ${rec.element}` }] : [])
        ],
        summaryLines: [
          `Defesa: ${acLabel}${meta.magic ? ` (inclui +${meta.magic} mágico)` : ""}`,
          `Propriedades: ${props.join(", ") || "Padrão"}`,
          `Modificações: ${modLabels.length ? modLabels.join(", ") : "Nenhuma"} • Desgaste: ${durPen}`
        ]
      };
    }

    return {
      kind: "focus",
      proficient: true,
      isFirearm: false,
      primaryMat,
      matIds,
      mods: modLabels,
      props,
      durPen,
      mastery: "",
      badges: [
        { cls: "badge-arcane", text: `🔮 Ataque/CD Mágica ${fmtMod(meta.magic)}` },
        ...(meta.elemDie && rec.element ? [{ cls: "badge-gold", text: `Canalização +${meta.elemDie} ${rec.element}` }] : [])
      ],
      summaryLines: [
        `Bônus de Foco Arcano/Divino: ${fmtMod(meta.magic)} em ataques e CD de magia`,
        `Elemento Sintonizado: ${rec.element || "Nenhum"}`,
        `Modificações: ${modLabels.length ? modLabels.join(", ") : "Nenhuma"} • Desgaste: ${durPen}`
      ]
    };
  }

  /* --------------------------------------------------------------------------
     4. RENDERIZADOR PRINCIPAL DA SUB-ABA DESPERTAR & RELÍQUIAS
     -------------------------------------------------------------------------- */
  function render(profOverride) {
    const st = getStore();
    const sh = getShell();
    const artApi = getArt();
    const invApi = getInv();
    const prof = profOverride || (st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null);

    const shelfEl    = global.document.getElementById("weapon-shelf");
    const countBadge = global.document.getElementById("shelf-count-badge");
    const vaultEl    = global.document.getElementById("vault-list");
    const antiEl     = global.document.getElementById("anticombo-banner");
    const showEl     = global.document.getElementById("relic-showcase-box");
    const combatEl   = global.document.getElementById("relic-combat-box");
    const physEl     = global.document.getElementById("relic-physical-box");
    const grauPanel  = global.document.getElementById("grau-detail-panel");
    const chargesEl  = global.document.getElementById("charges-panel");
    const btnEquip   = global.document.getElementById("btn-forja-equip-loadout");
    const btnPng     = global.document.getElementById("btn-export-relic-png");
    const btnSaveV   = global.document.getElementById("btn-save-vault");
    if (!shelfEl || !showEl || !grauPanel) return;

    if (!prof || !prof.character) {
      shelfEl.innerHTML = `<div class="muted-note">Selecione um personagem no Capítulo 0.</div>`;
      showEl.innerHTML = "";
      combatEl.innerHTML = "";
      physEl.innerHTML = "";
      grauPanel.innerHTML = "";
      chargesEl.innerHTML = "";
      if (vaultEl) vaultEl.innerHTML = "";
      return;
    }

    const gmMode = isGm();
    const totalLvl = st && typeof st.getProfileTotalLevel === "function" ? st.getProfileTotalLevel(prof) : 1;
    const relBud = st && typeof st.getRelicAwakeningBudget === "function"
      ? st.getRelicAwakeningBudget(prof)
      : { purchasedCredits: 0, usedGraus: 0, reservedAvailable: 0, ascensionRemaining: 0, totalAvailable: 0 };
    const summary = st && typeof st.getAwakenedItemsSummary === "function"
      ? st.getAwakenedItemsSummary(prof)
      : { awakenedIds: [], grau2PlusIds: [], countAwakened: 0, countGrau2Plus: 0 };

    const allEquip = getEligibleInventoryEquipment(prof);
    const q = norm(ui.search);
    const filtered = allEquip.filter((it) => {
      const def = resolveCatalogDef(it);
      const grp = inferItemGroup(it, def);
      if (ui.groupFilter !== "all" && norm(grp) !== norm(ui.groupFilter)) return false;
      if (q && !norm(`${it.name} ${grp} ${(def && def.baseMastery) || ""}`).includes(q)) return false;
      return true;
    });

    if (countBadge) countBadge.textContent = String(filtered.length);

    if (!prof.relics) prof.relics = { activeItemId: null, byItemId: {}, vault: [] };
    if (!prof.relics.activeItemId || !allEquip.some((it) => it.id === prof.relics.activeItemId)) {
      prof.relics.activeItemId = (filtered[0] && filtered[0].id) || (allEquip[0] && allEquip[0].id) || null;
    }

    if (!allEquip.length) {
      shelfEl.innerHTML = `
        <div class="feature-card" style="grid-column:1/-1; border-left-color:var(--gold);">
          <strong>🎒 Nenhum equipamento encontrado</strong>
          <p class="muted-note" style="font-size:0.78rem;">Adicione ou compre uma arma, armadura, escudo ou foco no Inventário para despertá-lo aqui.</p>
          <button type="button" id="btn-rel-goto-inv" class="btn btn-gold btn-sm" style="margin-top:0.3rem;">🎒 Abrir Inventário</button>
        </div>`;
      const bInv = shelfEl.querySelector("#btn-rel-goto-inv");
      if (bInv && sh) bInv.onclick = () => { sh.switchView("view-ficha"); sh.switchFichaSub("sub-ficha-inventario"); };
    } else if (!filtered.length) {
      shelfEl.innerHTML = `<div class="muted-note" style="grid-column:1/-1;">Nenhum equipamento corresponde aos filtros atuais.</div>`;
    } else {
      shelfEl.innerHTML = filtered.map((it) => {
        const def = resolveCatalogDef(it);
        const rec = st && typeof st.getRelicRecord === "function" ? st.getRelicRecord(it.id, prof) : null;
        const g = Number((rec && rec.grau) || 0);
        const isSel = prof.relics.activeItemId === it.id;
        const dropped = isItemDropped(prof, it);
        const eq = isItemEquipped(prof, it);
        const kind = inferItemKind(it, def);
        const fallbackGlyph = kind === "armor" ? "🛡️" : (kind === "shield" ? "🔰" : (kind === "focus" ? "🔮" : "⚔️"));
        const thumbHtml = artApi && typeof artApi.renderThumbHtml === "function"
          ? artApi.renderThumbHtml(it, { def, relic: rec, size: 42, darkBg: g >= 1 })
          : `<span style="font-size:1.25rem;">${fallbackGlyph}</span>`;

        return `
          <button type="button" class="shelf-item ${isSel ? "active" : ""}" data-rel-pick="${esc(it.id)}" style="${dropped ? "opacity:0.65;" : ""}">
            ${thumbHtml}
            <span class="shelf-name">${dropped ? "🔒 " : ""}${esc((rec && rec.customName) || it.name)}</span>
            <span class="shelf-sub">
              ${g > 0 ? `<strong style="color:var(--wax);">Grau ${GRAU_ROMAN[g]}</strong>` : esc(inferItemGroup(it, def))}
              ${dropped ? " • No chão" : (eq ? " • Equip." : "")}
            </span>
          </button>`;
      }).join("");

      shelfEl.querySelectorAll("[data-rel-pick]").forEach((btn) => {
        btn.onclick = () => {
          prof.relics.activeItemId = btn.dataset.relPick;
          const rec = st.getRelicRecord(prof.relics.activeItemId, prof);
          ui.activeGrauTab = Math.min(5, Math.max(1, (Number(rec && rec.grau) || 0) + 1));
          playSfx("click");
          render(prof);
        };
      });
    }

    renderVaultList(prof, vaultEl, st);

    const activeItem = allEquip.find((it) => it.id === prof.relics.activeItemId) || null;
    if (!activeItem) {
      if (antiEl) antiEl.classList.add("hidden");
      showEl.innerHTML = `<div class="muted-note" style="grid-column:1/-1;">Selecione um equipamento à esquerda para inspecionar e despertar.</div>`;
      combatEl.innerHTML = "";
      physEl.innerHTML = "";
      grauPanel.innerHTML = "";
      chargesEl.innerHTML = "";
      if (btnEquip) btnEquip.disabled = true;
      if (btnPng) btnPng.disabled = true;
      if (btnSaveV) btnSaveV.disabled = true;
      return;
    }

    const activeDropped = isItemDropped(prof, activeItem);
    if (btnEquip) btnEquip.disabled = activeDropped;
    if (btnPng) btnPng.disabled = false;
    if (btnSaveV) btnSaveV.disabled = false;

    const def = resolveCatalogDef(activeItem);
    const rec = st.ensureRelicRecord(activeItem.id, prof, activeItem.materialId || "ferro");
    const curGrau = Number(rec.grau) || 0;
    const stats = computeItemStats(prof, activeItem, rec, def);
    const equippedNow = isItemEquipped(prof, activeItem);
    const isAttuned = Array.isArray(prof.inventory.attunedIds) && prof.inventory.attunedIds.includes(activeItem.id);
    const maxAttune = (st && typeof st.getMaxAttunementSlots === "function")
      ? st.getMaxAttunementSlots(prof)
      : (invApi && typeof invApi.getMaxAttunementSlots === "function" ? invApi.getMaxAttunementSlots(prof) : 3);

    if (antiEl) {
      const otherG2Id = summary.grau2PlusIds.find((id) => id !== activeItem.id);
      const otherG2Item = otherG2Id ? allEquip.find((i) => i.id === otherG2Id) : null;
      antiEl.classList.remove("hidden");
      antiEl.innerHTML = `
        <div class="feature-card" style="margin-bottom:0.55rem; border-left-color:${relBud.totalAvailable > 0 || gmMode ? "var(--emerald)" : "var(--gold)"};">
          <div class="la-split-bar" style="font-size:0.8rem;">
            <div class="la-bar-left">
              <strong>Créditos de Despertar:</strong>
              <span class="badge ${relBud.reservedAvailable > 0 ? "badge-emerald" : "badge-ink"}">${relBud.reservedAvailable} reservado(s)</span>
              <span class="badge ${relBud.ascensionRemaining > 0 ? "badge-gold" : "badge-ink"}">${relBud.ascensionRemaining} Ponto(s) de Evolução</span>
              ${gmMode ? `<span class="badge badge-arcane">Livre (Mestre)</span>` : ""}
            </div>
            <div class="la-bar-right">
              <span class="muted-note" style="font-size:0.74rem;">${isHighLoot() ? "High Loot (+1 Atrib. em G. I, III, V)" : "Padrão (+1 Atrib. em G. I–V)"}</span>
            </div>
          </div>
          ${otherG2Item ? `<div style="font-size:0.76rem; color:var(--wax-dark); margin-top:0.25rem;"><strong>Regra Anti-Combo:</strong> <em>${esc(otherG2Item.name)}</em> já está em Grau II+. Este equipamento só pode ir até o Grau I.</div>` : ""}
          ${activeDropped ? `<div style="font-size:0.76rem; color:var(--wax-dark); margin-top:0.25rem;"><strong>Mochila Largada:</strong> este item está inacessível no chão. Recolha a mochila no Inventário para equipar ou sintonizar.</div>` : ""}
        </div>`;
    }

    const previewElem = rec.element || ui.elemDraftByItem[activeItem.id] || "";
    const elemMeta = ELEMENTS.find((e) => e.id === rec.element);
    showEl.innerHTML = `
      <div class="canvas-frame" style="display:flex; flex-direction:column; align-items:center;">
        <canvas id="relic-icon-canvas" width="128" height="128" style="width:92px; height:92px; border-radius:8px; box-shadow:0 2px 6px rgba(0,0,0,0.28);"></canvas>
        <span class="tier-ribbon tier-${esc(stats.primaryMat.tier)}" style="margin-top:0.3rem;">T${esc(stats.primaryMat.tier)}</span>
      </div>
      <div style="display:flex; flex-direction:column; gap:0.38rem; min-width:0;">
        <div class="la-split-bar">
          <div class="la-bar-left" style="flex:1 1 180px;">
            <input type="text" id="relic-custom-name" name="relicCustomName" value="${esc(rec.customName || activeItem.name)}" placeholder="Nome lendário da Relíquia..." style="flex:1; font-weight:700;">
          </div>
          <div class="la-bar-right">
            <span class="badge ${curGrau > 0 ? "badge-wax" : "badge-ink"}">Grau ${GRAU_ROMAN[curGrau]}</span>
          </div>
        </div>
        <div class="tag-list">
          <span class="tag-chip">${esc(inferItemGroup(activeItem, def))}</span>
          <span class="tag-chip">${esc(stats.primaryMat.name)}</span>
          ${rec.trilhaName ? `<span class="badge badge-gold">${esc(rec.trilhaName)}</span>` : ""}
          ${elemMeta ? `<span class="badge badge-arcane">${esc(elemMeta.id)}</span>` : ""}
        </div>
        <div class="la-split-bar">
          <div class="la-bar-left">
            <span class="muted-note" style="font-size:0.75rem;">${activeDropped ? "Na mochila largada" : (equippedNow ? "Equipado no Loadout" : "Na mochila")}</span>
          </div>
          <div class="la-bar-right">
            <button type="button" id="btn-rel-attune" class="btn btn-sm ${isAttuned ? "btn-arcane" : "btn-ink"}" ${activeDropped && !isAttuned ? "disabled title='Recolha a mochila primeiro'" : ""}>
              ${isAttuned ? `Sintonizado (${(prof.inventory.attunedIds || []).length}/${maxAttune})` : `Sintonizar (${(prof.inventory.attunedIds || []).length}/${maxAttune})`}
            </button>
          </div>
        </div>
      </div>`;

    renderRelicCanvas(showEl.querySelector("#relic-icon-canvas"), activeItem, rec, def, curGrau, previewElem);

    const nameInp = showEl.querySelector("#relic-custom-name");
    if (nameInp) {
      nameInp.onchange = (e) => {
        rec.customName = e.target.value.trim() || activeItem.name;
        st.save("relic:rename");
        render(prof);
      };
    }

    const btnAtt = showEl.querySelector("#btn-rel-attune");
    if (btnAtt) {
      btnAtt.onclick = () => {
        if (activeDropped && !isAttuned) {
          playSfx("jam");
          toast("🔒 Recolha a mochila antes de sintonizar este item.");
          return;
        }
        if (invApi && typeof invApi.toggleItemAttunement === "function") {
          invApi.toggleItemAttunement(prof, activeItem.id);
          render(prof);
        } else if (typeof st.toggleAttunement === "function") {
          const res = st.toggleAttunement(activeItem.id, prof);
          if (!res.ok) { playSfx("jam"); toast(`⚠️ ${esc(res.reason)}`); return; }
          playSfx(res.attuned ? "unlock" : "click");
          if (sh) sh.renderHeaderAndChrome();
          render(prof);
        }
      };
    }

    combatEl.innerHTML = `
      <div class="tag-list" style="margin-bottom:0.45rem;">
        ${stats.badges.map((b) => `<span class="badge ${b.cls}">${esc(b.text)}</span>`).join("")}
        ${stats.mastery ? `<span class="tag-chip">Maestria: ${esc(stats.mastery)}</span>` : ""}
      </div>`;

    physEl.innerHTML = `
      <div class="feature-card" style="border-left-color:${stats.durPen < 0 ? "var(--wax)" : "var(--steel)"}; margin-bottom:0.55rem; font-size:0.79rem;">
        <div class="la-split-bar">
          <div class="la-bar-left tag-list">
            <span class="tag-chip">Dureza: ${esc(stats.primaryMat.hardness || "d6")}</span>
            <span class="tag-chip">Desgaste: <strong style="color:${stats.durPen < 0 ? "var(--wax)" : "var(--emerald)"};">${stats.durPen}</strong></span>
            ${rec.isMasterwork || activeItem.isMasterwork ? `<span class="badge badge-gold">Obra-Prima</span>` : ""}
            ${rec.oilProtected || (Number(rec.oilActiveUntilDay) > 0) ? `<span class="badge badge-emerald">Óleo de Linhaça</span>` : ""}
          </div>
          ${stats.durPen < 0 ? `
            <div class="la-bar-right">
              <button type="button" id="btn-rel-goto-forja" class="btn btn-sm btn-wax" title="Ir para a Forja do Jogador para reparo de campanha">
                Reparar na Forja
              </button>
            </div>` : ""}
        </div>
        ${stats.props.length ? `<div class="muted-note" style="margin-top:0.2rem;">Propriedades: ${esc(stats.props.join(", "))}</div>` : ""}
        ${stats.mods.length ? `<div class="muted-note" style="margin-top:0.15rem;">Modificações Estruturais: <strong>${esc(stats.mods.join(", "))}</strong></div>` : ""}
      </div>`;

    const btnForja = physEl.querySelector("#btn-rel-goto-forja");
    if (btnForja && sh) {
      btnForja.onclick = () => {
        playSfx("click");
        sh.switchArsenalSub("sub-arsenal-bancada");
        if (global.LIVRO_ALMA_BANCADAS_UI && typeof global.LIVRO_ALMA_BANCADAS_UI.setActiveBench === "function") {
          global.LIVRO_ALMA_BANCADAS_UI.setActiveBench("forja");
        }
      };
    }

    global.document.querySelectorAll("#grau-tabs .grau-seal").forEach((seal) => {
      const g = parseInt(seal.dataset.grau, 10) || 1;
      seal.classList.toggle("forged", curGrau >= g);
      seal.classList.toggle("active", ui.activeGrauTab === g);
    });

    renderGrauDetailPanel(prof, activeItem, rec, def, stats, grauPanel, totalLvl, relBud, summary, gmMode);
    renderChargesPanel(prof, activeItem, rec, curGrau, chargesEl, st);

    enhanceScope(physEl);
    enhanceScope(grauPanel);

    if (btnEquip) {
      btnEquip.textContent = activeDropped ? "No Chão" : (equippedNow ? "Equipado" : "Equipar");
      btnEquip.className = `btn btn-sm ${activeDropped || equippedNow ? "btn-ink" : "btn-emerald"}`;
      btnEquip.onclick = () => {
        if (activeDropped) {
          playSfx("jam");
          toast("🔒 Recolha a mochila no Inventário para equipar este item.");
          return;
        }
        if (invApi && typeof invApi.equipInventoryItem === "function") {
          invApi.equipInventoryItem(prof, activeItem);
          render(prof);
          return;
        }
        activeItem.equipped = !equippedNow;
        const slot = stats.kind === "armor" ? "armorId" : (stats.kind === "shield" ? "shieldId" : (stats.kind === "focus" ? "focusItemId" : "mainHandId"));
        if (typeof st.equipItemToSlot === "function") st.equipItemToSlot(slot, activeItem.equipped ? activeItem.id : null, prof);
        st.save("relic:equip");
        st.notifyVitalsRecalc(prof, "relic:equip");
        playSfx("click");
        if (sh) sh.renderHeaderAndChrome();
        render(prof);
        toast(activeItem.equipped ? `⚔️ <strong>${esc(rec.customName || activeItem.name)}</strong> equipado!` : `🎒 Item guardado na mochila.`);
      };
    }

    if (btnPng) {
      btnPng.onclick = () => exportRelicCardPng(prof, activeItem, rec, def, stats.summaryLines);
    }

    if (btnSaveV) {
      btnSaveV.onclick = () => {
        if (!Array.isArray(prof.relics.vault)) prof.relics.vault = [];
        prof.relics.vault.unshift({
          id: st.genId("vlt"),
          itemId: activeItem.id,
          name: rec.customName || activeItem.name,
          grau: curGrau,
          trilhaName: rec.trilhaName || "",
          element: rec.element || "",
          savedAt: st.nowShortBr()
        });
        st.save("relic:vault-save");
        playSfx("seal");
        render(prof);
        toast(`💾 <strong>${esc(rec.customName || activeItem.name)}</strong> arquivado no Cofre!`);
      };
    }
  }

  /* --------------------------------------------------------------------------
     5. PAINEL DE DETALHES DO GRAU (DESPERTAR COM ORÇAMENTO + TRILHA RASCUNHO)
     -------------------------------------------------------------------------- */
  function renderGrauDetailPanel(prof, activeItem, rec, def, stats, panelEl, totalLvl, relBud, summary, gmMode) {
    const st = getStore();
    const sh = getShell();
    const g = ui.activeGrauTab;
    const meta = GRAU_META[g] || GRAU_META[1];
    const curGrau = Number(rec.grau) || 0;
    const alreadyForged = curGrau >= g;
    const needsAttr = grauGrantsAttribute(g);
    const attrCap = g >= 5 ? 30 : 20;

    const attrDraftKey = `${activeItem.id}_${g}`;
    const chosenAttr = (rec.evoAttrChoices && rec.evoAttrChoices[g]) || ui.attrDraftByKey[attrDraftKey] || "FOR";
    const lvlOk = totalLvl >= meta.minLvl;
    const stepOk = g === curGrau + 1;
    const antiComboBlocked = g >= 2 && summary.grau2PlusIds.some((id) => id !== activeItem.id);
    const hasCredit = relBud.totalAvailable >= 1;
    const canForgeNow = !alreadyForged && (gmMode || (lvlOk && stepOk && !antiComboBlocked && hasCredit));

    const reasons = [];
    if (!alreadyForged && !gmMode) {
      if (!stepOk) reasons.push(`Desperte primeiro o Grau ${GRAU_ROMAN[g - 1]}`);
      if (!lvlOk) reasons.push(`Exige Nível Total ${meta.minLvl}+ (você está no Nv. ${totalLvl})`);
      if (antiComboBlocked) reasons.push("Regra Anti-Combo: já possui outra Relíquia em Grau II+");
      if (!hasCredit) reasons.push("Sem Crédito de Despertar ou Ponto de Evolução disponível");
    }

    const creditSourceLabel = gmMode
      ? "Modo Mestre"
      : (relBud.reservedAvailable > 0
          ? "Consome 1 Crédito de Despertar reservado"
          : "Consome 1 Ponto de Evolução (ASI/Talento/Relíquia)");

    const trilhas = getTrilhasForDef(def);
    const trilhaSealed = Boolean(rec.sealedTrilhaId || rec.trilhaSealed);
    const draftTrilhaId = trilhaSealed ? (rec.sealedTrilhaId || rec.trilhaId) : (ui.trilhaDraftByItem[activeItem.id] || rec.trilhaId || trilhas[0].id);
    const draftElem = trilhaSealed ? (rec.element || "Fogo") : (ui.elemDraftByItem[activeItem.id] || rec.element || "Fogo");
    const activeTrilhaObj = trilhas.find((t) => norm(t.id) === norm(draftTrilhaId)) || trilhas[0];

    panelEl.innerHTML = `
      <div class="feature-card" style="border-left-color:${alreadyForged ? "var(--emerald)" : "var(--gold)"}; margin-bottom:0.55rem;">
        <div class="la-split-bar" style="margin-bottom:0.25rem;">
          <div class="la-bar-left">
            <strong>Grau ${GRAU_ROMAN[g]} — ${esc(meta.title)} (Nv. ${meta.minLvl}+)</strong>
          </div>
          <div class="la-bar-right">
            <span class="badge ${alreadyForged ? "badge-emerald" : (canForgeNow ? "badge-gold" : "badge-ink")}">
              ${alreadyForged ? "Selado" : (canForgeNow ? "Pronto p/ Despertar" : "Bloqueado")}
            </span>
          </div>
        </div>
        <p style="font-size:0.81rem; margin:0 0 0.4rem;">${esc(meta.desc)}</p>

        ${needsAttr ? `
          <div style="margin-bottom:0.45rem;">
            ${alreadyForged && rec.evoAttrChoices && rec.evoAttrChoices[g] ? `
              <span class="badge badge-gold">Atributo Selado: +1 ${esc(rec.evoAttrChoices[g])}</span>` : `
              <label for="rel-attr-pick" class="inline-field">Atributo (+1 • teto ${attrCap}):
                <select id="rel-attr-pick" name="relicAttrChoice" ${alreadyForged ? "disabled" : ""}>
                  ${ATTRS.map((k) => `<option value="${k}" ${chosenAttr === k ? "selected" : ""}>+1 ${k}</option>`).join("")}
                </select>
              </label>`}
          </div>` : ""}

        ${!alreadyForged ? `
          ${reasons.length ? `<div class="lock-notice" style="margin-bottom:0.45rem; font-size:0.78rem;">${esc(reasons.join(" • "))}</div>` : ""}
          <div class="la-card-footer-split">
            <div class="la-bar-left">
              <span class="muted-note" style="font-size:0.74rem;">${esc(creditSourceLabel)}</span>
            </div>
            <div class="la-bar-right">
              <button type="button" id="btn-rel-seal-grau" class="btn ${canForgeNow ? "btn-wax" : "btn-ink"} btn-sm" ${!canForgeNow ? "disabled" : ""}>
                Selar Grau ${GRAU_ROMAN[g]}
              </button>
            </div>
          </div>` : (gmMode ? `
          <div class="la-card-footer-split">
            <div class="la-bar-left"><span class="muted-note" style="font-size:0.74rem;">Controle do Mestre</span></div>
            <div class="la-bar-right">
              <button type="button" id="btn-rel-gm-revert" class="btn btn-ink btn-sm">Reverter para Grau ${GRAU_ROMAN[g - 1]}</button>
            </div>
          </div>` : "")}
      </div>

      ${g >= 2 ? `
        <div class="feature-card" style="border-left-color:var(--arcane); margin-bottom:0.55rem;">
          <div class="la-split-bar" style="margin-bottom:0.25rem;">
            <div class="la-bar-left">
              <strong>Elemento &amp; Trilha Evolutiva (Grau II — Irreversível)</strong>
            </div>
            <div class="la-bar-right">
              <span class="badge ${trilhaSealed ? "badge-emerald" : "badge-gold"}">${trilhaSealed ? "Trilha Selada" : "Modo Rascunho"}</span>
            </div>
          </div>

          ${curGrau < 2 && !gmMode ? `<p class="muted-note" style="font-size:0.78rem;">Desperte o <strong>Grau II</strong> acima para poder selar sua Trilha definitiva (você já pode pré-visualizar abaixo).</p>` : ""}

          <div class="field-pair" style="margin-top:0.3rem;">
            <label for="rel-elem-sel">Elemento da Relíquia
              <select id="rel-elem-sel" name="relicElementSelect" ${trilhaSealed && !gmMode ? "disabled" : ""}>
                ${ELEMENTS.map((e) => `<option value="${esc(e.id)}" ${draftElem === e.id ? "selected" : ""}>${esc(e.id)}</option>`).join("")}
              </select>
            </label>
            <label for="rel-trilha-sel">Trilha Evolutiva
              <select id="rel-trilha-sel" name="relicTrilhaSelect" ${trilhaSealed && !gmMode ? "disabled" : ""}>
                ${trilhas.map((t) => `<option value="${esc(t.id)}" ${norm(draftTrilhaId) === norm(t.id) ? "selected" : ""}>${esc(t.name)}</option>`).join("")}
              </select>
            </label>
          </div>

          ${activeTrilhaObj ? `
            <div style="margin-top:0.4rem; padding:0.45rem; border-radius:6px; background:rgba(90,36,122,0.08); border:1px solid var(--border); font-size:0.79rem;">
              <strong>${esc(activeTrilhaObj.name)}</strong>
              <p style="margin:0.15rem 0;">${esc(activeTrilhaObj.desc || "")}</p>
              ${activeTrilhaObj.t2 ? `<div><strong>Grau II:</strong> ${esc(activeTrilhaObj.t2)}</div>` : ""}
              ${activeTrilhaObj.t4 ? `<div><strong>Grau IV:</strong> ${esc(activeTrilhaObj.t4)}</div>` : ""}
              ${activeTrilhaObj.t5 ? `<div><strong>Grau V:</strong> ${esc(activeTrilhaObj.t5)}</div>` : ""}
            </div>` : ""}

          <div class="la-card-footer-split">
            <div class="la-bar-left"><span class="muted-note" style="font-size:0.74rem;">${trilhaSealed ? "Selo permanente ativo" : "Pré-visualização livre até selar"}</span></div>
            <div class="la-bar-right">
              ${!trilhaSealed ? `
                <button type="button" id="btn-rel-seal-trilha" class="btn btn-gold btn-sm" ${(curGrau < 2 && !gmMode) ? "disabled" : ""}>
                  Selar Trilha &amp; Elemento
                </button>` : (gmMode ? `
                <button type="button" id="btn-rel-gm-unseal-trilha" class="btn btn-ink btn-sm">Destravar Trilha (Mestre)</button>` : "")}
            </div>
          </div>
        </div>` : ""}
    `;

    const attrSel = panelEl.querySelector("#rel-attr-pick");
    if (attrSel) attrSel.onchange = (e) => { ui.attrDraftByKey[attrDraftKey] = e.target.value; };

    const btnSealGrau = panelEl.querySelector("#btn-rel-seal-grau");
    if (btnSealGrau) {
      btnSealGrau.onclick = () => {
        const attrVal = needsAttr ? (ui.attrDraftByKey[attrDraftKey] || chosenAttr) : null;
        const res = st.sealRelicGrau(activeItem.id, g, attrVal, prof);
        if (!res.ok) { playSfx("jam"); toast(`⚠️ ${esc(res.reason)}`); return; }
        playSfx("ascension");
        if (sh) sh.renderHeaderAndChrome();
        render(prof);
        toast(`✨ <strong>${esc(rec.customName || activeItem.name)}</strong> despertou para o <strong>Grau ${GRAU_ROMAN[g]}</strong>!`);
      };
    }

    const btnRev = panelEl.querySelector("#btn-rel-gm-revert");
    if (btnRev && gmMode) {
      btnRev.onclick = () => {
        const res = st.gmRevertRelicGrau(activeItem.id, g - 1, prof);
        if (!res.ok) { toast(`⚠️ ${esc(res.reason)}`); return; }
        playSfx("click");
        if (sh) sh.renderHeaderAndChrome();
        render(prof);
        toast(`👑 Grau revertido para ${GRAU_ROMAN[g - 1]}.`);
      };
    }

    const elemSel = panelEl.querySelector("#rel-elem-sel");
    if (elemSel) elemSel.onchange = (e) => { ui.elemDraftByItem[activeItem.id] = e.target.value; playSfx("draft"); render(prof); };

    const trSel = panelEl.querySelector("#rel-trilha-sel");
    if (trSel) trSel.onchange = (e) => { ui.trilhaDraftByItem[activeItem.id] = e.target.value; playSfx("draft"); render(prof); };

    const btnSealTr = panelEl.querySelector("#btn-rel-seal-trilha");
    if (btnSealTr) {
      btnSealTr.onclick = () => {
        const res = st.sealRelicTrilha(activeItem.id, activeTrilhaObj.id, activeTrilhaObj.name, draftElem, prof);
        if (!res.ok) { playSfx("jam"); toast(`⚠️ ${esc(res.reason)}`); return; }
        playSfx("seal");
        if (sh) sh.renderHeaderAndChrome();
        render(prof);
        toast(`🔱 Trilha <strong>${esc(activeTrilhaObj.name)} (${esc(draftElem)})</strong> selada na Relíquia!`);
      };
    }

    const btnUnsealTr = panelEl.querySelector("#btn-rel-gm-unseal-trilha");
    if (btnUnsealTr && gmMode) {
      btnUnsealTr.onclick = () => {
        st.unsealDecision(`relic_trilha:${activeItem.id}`, prof);
        playSfx("click");
        render(prof);
        toast("👑 Trilha da Relíquia destravada pelo Mestre.");
      };
    }
  }

  function renderChargesPanel(prof, activeItem, rec, curGrau, chargesEl, st) {
    const maxCh = (GRAU_META[curGrau] && GRAU_META[curGrau].charges) || 0;
    if (maxCh <= 0) {
      chargesEl.innerHTML = "";
      return;
    }
    const spent = Math.max(0, Math.min(maxCh, Number(rec.chargesSpent) || 0));
    const rem = maxCh - spent;

    chargesEl.innerHTML = `
      <div class="feature-card" style="border-left-color:var(--gold);">
        <div class="la-split-bar" style="margin-bottom:0.25rem;">
          <div class="la-bar-left">
            <strong>Cargas da Trilha (Recupera em Descanso Curto)</strong>
          </div>
          <div class="la-bar-right">
            <span class="badge ${rem > 0 ? "badge-emerald" : "badge-wax"}">${rem} / ${maxCh}</span>
          </div>
        </div>
        <div class="la-split-bar">
          <div class="la-bar-left" style="font-size:1.15rem; letter-spacing:0.2rem;">
            ${"◆".repeat(rem)}${"◇".repeat(spent)}
          </div>
          <div class="la-bar-right">
            <button type="button" id="btn-rel-use-chg" class="btn btn-wax btn-sm" ${rem <= 0 ? "disabled" : ""}>−1 Carga</button>
            <button type="button" id="btn-rel-rest-chg" class="btn btn-emerald btn-sm" ${spent <= 0 ? "disabled" : ""}>↺ Recarregar</button>
          </div>
        </div>
      </div>`;

    chargesEl.querySelector("#btn-rel-use-chg").onclick = () => {
      rec.chargesSpent = Math.min(maxCh, spent + 1);
      st.save("relic:charge-use");
      playSfx("focus");
      render(prof);
    };
    chargesEl.querySelector("#btn-rel-rest-chg").onclick = () => {
      rec.chargesSpent = 0;
      st.save("relic:charge-rest");
      playSfx("heal");
      render(prof);
    };
  }

  function renderVaultList(prof, vaultEl, st) {
    if (!vaultEl) return;
    const vault = (prof.relics && Array.isArray(prof.relics.vault)) ? prof.relics.vault : [];
    if (!vault.length) {
      vaultEl.innerHTML = `<div class="muted-note" style="font-size:0.78rem;">Nenhuma relíquia arquivada no Cofre ainda.</div>`;
      return;
    }
    vaultEl.innerHTML = vault.slice(0, 12).map((v, idx) => `
      <div class="vault-item">
        <div>
          <strong>${esc(v.name)}</strong>
          <div class="muted-note" style="font-size:0.74rem;">Grau ${GRAU_ROMAN[v.grau || 0]}${v.trilhaName ? ` • ${esc(v.trilhaName)}` : ""}${v.element ? ` (${esc(v.element)})` : ""}</div>
        </div>
        <button type="button" class="btn btn-ink btn-sm" data-rel-del-vault="${idx}" title="Remover do Cofre">✕</button>
      </div>`).join("");

    vaultEl.querySelectorAll("[data-rel-del-vault]").forEach((btn) => {
      btn.onclick = () => {
        prof.relics.vault.splice(parseInt(btn.dataset.relDelVault, 10), 1);
        st.save("relic:vault-del");
        playSfx("click");
        render(prof);
      };
    });
  }

  /* --------------------------------------------------------------------------
     6. INICIALIZAÇÃO DE EVENTOS ESTÁTICOS DO DOM (`index.html`)
     -------------------------------------------------------------------------- */
  function init(shell) {
    if (initialized) return;
    shellRef = shell || global.LIVRO_ALMA_SHELL || null;
    initialized = true;

    const searchEl = global.document.getElementById("shelf-search");
    if (searchEl) {
      searchEl.oninput = (e) => {
        ui.search = e.target.value;
        render();
      };
    }

    const groupEl = global.document.getElementById("filter-group");
    if (groupEl) {
      groupEl.onchange = (e) => {
        ui.groupFilter = e.target.value;
        render();
      };
    }

    const clearBtn = global.document.getElementById("btn-clear-filters");
    if (clearBtn) {
      clearBtn.onclick = () => {
        ui.search = "";
        ui.groupFilter = "all";
        if (searchEl) searchEl.value = "";
        if (groupEl) groupEl.value = "all";
        playSfx("click");
        render();
      };
    }

    global.document.querySelectorAll("#grau-tabs .grau-seal").forEach((seal) => {
      seal.onclick = () => {
        ui.activeGrauTab = parseInt(seal.dataset.grau, 10) || 1;
        playSfx("click");
        render();
      };
    });
  }

  global.LIVRO_ALMA_RELIQUIAS_UI = {
    init,
    render
  };
})(window);
