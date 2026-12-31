/* ============================================================================
   LIVRO DA ALMA v7.0 — LOTE 7, ENTREGA 7.9: ÍNDICE GLOBAL & OMNIBOX (CTRL+K)
   Arquivo: js/core/search-engine.js
   Exportação Global: window.LIVRO_ALMA_SEARCH
   Recursos v7.0:
     - Índice em memória normalizado (sem acentos, pontuação ou caixa)
     - Cobertura unificada: Regras/Glossário, Magias, Bestiário (2.373),
       Equipamentos/Materiais/Itens Mágicos Unificados (DMG + 90 Poções +
       Homebrew), 60 Venenos, 50 Bebidas de Cervejeiro, 44 Herbalismo,
       400+ Armadilhas (Simples & Complexas), 90+ Puzzles & Enigmas (incl.
       24 Tabuleiros SVG e Homebrew), Talentos, Classes/Espécies/Origens
       e Mochila do Personagem Ativo
     - Filtro Zero-Spoiler automático (Jogadores veem apenas o que já
       desbloquearam/conhecem; Modo Mestre vê o compêndio integral)
     - Motor reutilizável de listas progressivas (`createProgressiveRenderer`)
     - Navegação direta para Bestiário, Compêndio de Itens, Armadilhas,
       Puzzles & Enigmas, Grimório, Inventário e Verbetes do Glossário
   ============================================================================ */

(function (global) {
  "use strict";

  const BASE_CATEGORIES = [
    { id: "all",         label: "Tudo",         icon: "🔍" },
    { id: "glossario",   label: "Regras",       icon: "📘" },
    { id: "magia",       label: "Magias",       icon: "🔮" },
    { id: "monstro",     label: "Bestiário",    icon: "🐉" },
    { id: "equipamento", label: "Itens/Banc.",  icon: "⚔️" },
    { id: "armadilha",   label: "Armadilhas",   icon: "🪤", gmOnly: true },
    { id: "puzzle",      label: "Puzzles",      icon: "🧩", gmOnly: true },
    { id: "talento",     label: "Talentos",     icon: "🏆" },
    { id: "personagem",  label: "Classes/Esp.", icon: "🧙" },
    { id: "inventario",  label: "Mochila",      icon: "🎒" }
  ];

  const MAX_OMNIBOX_BATCH = 40;

  let indexEntries = [];
  let indexBuilt = false;
  let indexSignature = "";
  let initialized = false;

  const ui = {
    isOpen: false,
    query: "",
    category: "all",
    selectedIdx: 0,
    shownLimit: MAX_OMNIBOX_BATCH,
    previewEntry: null,
    lastResults: []
  };

  let overlayEl = null;

  /* --------------------------------------------------------------------------
     1. ACESSORES SEGUROS & NORMALIZAÇÃO RÁPIDA
     -------------------------------------------------------------------------- */
  function getStore()    { return global.LIVRO_ALMA_STORE || null; }
  function getShell()    { return global.LIVRO_ALMA_SHELL || null; }
  function getGlossary() { return global.LIVRO_ALMA_GLOSSARY_INLINE || null; }
  function getDice()     { return global.LIVRO_ALMA_DICE || null; }
  function getEcon()     { return global.LIVRO_ALMA_ECONOMY || null; }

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
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();
  }

  function fmtPo(val) {
    const econ = getEcon();
    if (econ && typeof econ.formatPo === "function") return econ.formatPo(val);
    const num = Math.round((Number(val) || 0) * 100) / 100;
    return `${num.toLocaleString("pt-BR")} po`;
  }

  function playSfx(name) {
    const sh = getShell();
    if (sh && typeof sh.playSfx === "function") sh.playSfx(name);
  }

  function isGm() {
    const st = getStore();
    return Boolean(st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked());
  }

  function getActiveProf() {
    const st = getStore();
    return st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null;
  }

  function getVisibleCategories() {
    const gm = isGm();
    return BASE_CATEGORIES.filter((c) => !c.gmOnly || gm);
  }

  function readArrayCatalog(api, keys) {
    if (!api) return [];
    if (Array.isArray(api)) return api;
    if (typeof api.getAll === "function") {
      try { const r = api.getAll(); if (Array.isArray(r)) return r; } catch (_) {}
    }
    if (typeof api.getAllClasses === "function") {
      try { const r = api.getAllClasses(); if (Array.isArray(r)) return r; } catch (_) {}
    }
    const listKeys = keys || ["LIST", "ITEMS", "SPELLS", "WEAPONS", "ENTRIES", "TERMS"];
    for (let i = 0; i < listKeys.length; i++) {
      const k = listKeys[i];
      if (Array.isArray(api[k])) return api[k];
    }
    return [];
  }

  function knowsRecipeSafe(domain, id, prof) {
    if (!prof || !prof.character) return false;
    const kr = prof.character.knownRecipes;
    if (kr && Array.isArray(kr[domain]) && kr[domain].includes(id)) return true;
    if (domain === "venenos" && Array.isArray(prof.character.knownPoisonRecipes) && prof.character.knownPoisonRecipes.includes(id)) return true;
    return false;
  }

  function computeContextSignature() {
    const prof = getActiveProf();
    const invCount = (prof && prof.inventory && Array.isArray(prof.inventory.items)) ? prof.inventory.items.length : 0;
    const matCount = (prof && prof.character && Array.isArray(prof.character.unlockedMaterialIds)) ? prof.character.unlockedMaterialIds.length : 0;
    const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO;
    const monCount = monApi && typeof monApi.getAll === "function" ? monApi.getAll().length : 0;
    const trapApi = global.LIVRO_ALMA_ARMADILHAS || global.LIVRO_ALMA_ARMADILHAS_100;
    const trapCount = trapApi && typeof trapApi.getAll === "function" ? trapApi.getAll().length : 0;
    const magReg = global.LIVRO_ALMA_REGISTRO_ITENS_MAGICOS || global.LIVRO_ALMA_ITENS_MAGICOS;
    const magCount = magReg && typeof magReg.getAll === "function" ? magReg.getAll().length : (magReg && Array.isArray(magReg.LIST) ? magReg.LIST.length : 0);
    const puzApi = global.LIVRO_ALMA_PUZZLES;
    const puzCount = puzApi && typeof puzApi.getAll === "function" ? puzApi.getAll().length : 0;
    return `${isGm() ? "GM" : "PL"}|${prof ? prof.id : "none"}|${invCount}|${matCount}|${monCount}|${trapCount}|${magCount}|${puzCount}`;
  }

  function invalidateIndex() {
    indexBuilt = false;
    indexSignature = "";
  }

  /* --------------------------------------------------------------------------
     2. CONSTRUTOR DE ÍNDICE EM MEMÓRIA (NORMALIZADO SEM ACENTOS — v7.0)
     -------------------------------------------------------------------------- */
  function pushEntry(list, raw) {
    if (!raw || !raw.title) return;
    const title = String(raw.title).trim();
    const titleNorm = norm(title);
    if (!titleNorm) return;
    const altNorm = norm(raw.alt || "");
    const metaNorm = norm(raw.meta || "");
    const bodyNorm = norm(raw.body || "");
    list.push({
      id: raw.id || `sr_${list.length}`,
      cat: raw.cat || "glossario",
      icon: raw.icon || "📘",
      title,
      subtitle: raw.subtitle || "",
      badge: raw.badge || "",
      body: raw.body || "",
      extraHtml: raw.extraHtml || "",
      refId: raw.refId || null,
      refKind: raw.refKind || raw.cat,
      titleNorm,
      altNorm,
      haystack: `${titleNorm} ${altNorm} ${metaNorm} ${bodyNorm}`.trim()
    });
  }

  function buildIndex(force) {
    const sig = computeContextSignature();
    if (indexBuilt && !force && sig === indexSignature) return indexEntries;

    const list = [];
    const gmMode = isGm();
    const prof = getActiveProf();

    // 1. Glossário Vivo & Regras Adicionais
    const gl = getGlossary();
    if (gl && typeof gl.getAllTerms === "function") {
      gl.getAllTerms().forEach((t) => {
        pushEntry(list, {
          id: `gl_${t.id || norm(t.term)}`,
          cat: "glossario",
          icon: "📘",
          title: t.term,
          alt: (t.aliases || []).join(" "),
          subtitle: `${t.category || "Regras"} • ${t.badge || "Verbete"}`,
          badge: t.badge || "Regra",
          meta: `${t.category || ""} ${t.badge || ""}`,
          body: `${t.desc || ""}${t.example ? ` Exemplo: ${t.example}` : ""}`,
          extraHtml: t.bodyHtml || "",
          refId: t.term,
          refKind: "glossary"
        });
      });
    }

    const extraRules = global.LIVRO_ALMA_REGRAS_ADICIONAIS || global.LIVRO_ALMA_REGRAS_CAMPANHA;
    if (extraRules && Array.isArray(extraRules.CHAPTERS)) {
      extraRules.CHAPTERS.forEach((ch) => {
        pushEntry(list, {
          id: `cap_${ch.id}`,
          cat: "glossario",
          icon: ch.icon || "📚",
          title: ch.title,
          subtitle: `Capítulo da Campanha • ${ch.tag || "Regras"}`,
          badge: ch.tag || "Campanha",
          meta: ch.tag || "",
          body: `${ch.summary || ""} ${(ch.rules || []).join(" ")}`,
          extraHtml: Array.isArray(ch.rules) && ch.rules.length
            ? `<ul style="margin:0.4rem 0 0; padding-left:1.1rem; font-size:0.82rem;">${ch.rules.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>`
            : "",
          refId: ch.title,
          refKind: "codex"
        });
      });
    }

    // 2. Magias (Truques ao 9º Círculo)
    const spells = readArrayCatalog(global.LIVRO_ALMA_MAGIAS, ["LIST", "SPELLS"]);
    spells.forEach((s) => {
      const lvl = Number(s.l != null ? s.l : (s.level != null ? s.level : 0)) || 0;
      const lvlTxt = lvl === 0 ? "Truque" : `${lvl}º Círculo`;
      const clsStr = Array.isArray(s.cls) ? s.cls.join(", ") : (Array.isArray(s.classes) ? s.classes.join(", ") : "");
      const name = s.n || s.name || "";
      pushEntry(list, {
        id: `sp_${s.id || norm(name)}`,
        cat: "magia",
        icon: lvl === 0 ? "✨" : "🔮",
        title: name,
        alt: s.en || "",
        subtitle: `${lvlTxt} • ${s.s || s.school || "Magia"}${s.conc ? " • Concentração" : ""}${s.rit ? " • Ritual" : ""}`,
        badge: lvl === 0 ? "Truque" : `${lvl}º Círc.`,
        meta: `${lvlTxt} ${s.s || s.school || ""} ${clsStr} ${s.conc ? "concentracao" : ""} ${s.rit ? "ritual" : ""}`,
        body: s.desc || "",
        extraHtml: `
          <div class="tag-list" style="margin:0.35rem 0;">
            <span class="tag-chip">⏱️ ${esc(s.t || s.castingTime || "1 Ação")}</span>
            <span class="tag-chip">📏 ${esc(s.r || s.range || "—")}</span>
            <span class="tag-chip">⏳ ${esc(s.d || s.duration || "Instantânea")}</span>
            ${s.conc ? `<span class="badge badge-gold">Conc.</span>` : ""}
            ${s.rit ? `<span class="badge badge-steel">Ritual</span>` : ""}
          </div>
          ${clsStr ? `<div class="muted-note" style="font-size:0.75rem; margin-bottom:0.25rem;"><strong>Classes:</strong> ${esc(clsStr)}</div>` : ""}
          <p style="font-size:0.83rem; margin:0;">${esc(s.desc || "")}</p>
          ${s.up || s.higherLevel ? `<p class="muted-note" style="font-size:0.76rem; margin-top:0.35rem;"><strong>Círculos superiores:</strong> ${esc(s.up || s.higherLevel)}</p>` : ""}
          ${s.mat ? `<p class="muted-note" style="font-size:0.74rem; margin-top:0.2rem;"><strong>Material:</strong> ${esc(s.mat)}</p>` : ""}`,
        refId: s.id || name,
        refKind: "spell"
      });
    });

    // 3. Bestiário (Zero-Spoiler: 2.373 criaturas p/ Mestre; Companheiros p/ Jogadores)
    const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO;
    const monsters = readArrayCatalog(monApi, ["LIST", "MONSTERS"]);
    monsters.forEach((m) => {
      if (!m || !m.name) return;
      if (!gmMode && !m.isCompanion) return;
      const habs = Array.isArray(m.habitats) ? m.habitats.join(", ") : "";
      const traitNames = (m.traits || []).map((x) => x && x.name).filter(Boolean).join(", ");
      const actNames = (m.actions || []).map((x) => x && x.name).filter(Boolean).join(", ");
      pushEntry(list, {
        id: `mon_${m.id}`,
        cat: "monstro",
        icon: m.isLegendary ? "👑" : (m.isCompanion ? "🐾" : "🐉"),
        title: m.name,
        alt: m.en || "",
        subtitle: `ND ${m.cr} • ${m.size || "Médio"} ${m.type || "Criatura"} • CA ${m.ac} • PV ${m.hp}`,
        badge: `ND ${m.cr}`,
        meta: `nd ${m.cr} ${m.type || ""} ${m.size || ""} ${m.source || ""} ${habs} ${m.isLegendary ? "lendario" : ""} ${m.isSpellcaster ? "conjurador" : ""} ${m.isCompanion ? "companheiro" : ""}`,
        body: `${traitNames} ${actNames} ${m.lore || ""}`,
        extraHtml: `
          <div class="tag-list" style="margin:0.35rem 0;">
            <span class="badge badge-wax">ND ${esc(m.cr)}</span>
            <span class="badge badge-steel">🛡️ CA ${m.ac}</span>
            <span class="badge badge-emerald">❤️ PV ${m.hp}</span>
            <span class="badge badge-ink">🧭 ${esc(m.speed || "9 m")}</span>
            ${m.source ? `<span class="tag-chip">${esc(m.source)}</span>` : ""}
          </div>
          ${habs ? `<div class="muted-note" style="font-size:0.76rem; margin-bottom:0.25rem;"><strong>Habitats:</strong> ${esc(habs)}</div>` : ""}
          ${(m.traits || []).slice(0, 3).map((tr) => `<div style="font-size:0.8rem; margin-bottom:0.2rem;"><strong>${esc(tr.name)}.</strong> ${esc(tr.desc)}</div>`).join("")}
          ${(m.actions || []).slice(0, 4).map((ac) => `<div style="font-size:0.8rem; margin-bottom:0.2rem;"><strong>⚔️ ${esc(ac.name)}.</strong> ${esc(ac.desc)}</div>`).join("")}`,
        refId: m.id,
        refKind: "monster"
      });
    });

    // 4. Equipamentos, Armas, Materiais, Itens Mágicos Unificados & Bancadas v7.0
    const weaponsApi = global.LIVRO_ALMA_ARMAS || global.GRIMORIO_ARMAS;
    const weapons = readArrayCatalog(weaponsApi, ["LIST", "WEAPONS", "ITEMS"]);
    weapons.forEach((w) => {
      if (!w || !w.name) return;
      const props = Array.isArray(w.properties) ? w.properties.join(", ") : (w.props || "");
      const costVal = w.costPo != null ? w.costPo : w.pricePo;
      pushEntry(list, {
        id: `eq_${w.id || norm(w.name)}`,
        cat: "equipamento",
        icon: w.category === "Armaduras" ? "🛡️" : (w.category === "Focos" ? "🔮" : "⚔️"),
        title: w.name,
        subtitle: `${w.group || w.category || "Equipamento"}${w.damageDie || w.damage ? ` • ${w.damageDie || w.damage} ${w.damageType || ""}` : ""}${w.baseMastery || w.mastery ? ` • Maestria: ${w.baseMastery || w.mastery}` : ""}`,
        badge: costVal != null ? fmtPo(costVal) : (w.group || "Equip."),
        meta: `${w.group || ""} ${w.category || ""} ${w.baseMastery || w.mastery || ""} ${props} ${w.source || ""}`,
        body: `${w.desc || ""} ${props}`,
        refId: w.id || w.name,
        refKind: "equipment"
      });
    });

    const matApi = global.GRIMORIO_MATERIAIS;
    if (matApi && Array.isArray(matApi.LIST)) {
      const unlockedIds = (prof && prof.character && Array.isArray(prof.character.unlockedMaterialIds))
        ? prof.character.unlockedMaterialIds : [];
      matApi.LIST.forEach((mat) => {
        if (!mat || !mat.name) return;
        const t = String(mat.tier || "C").toUpperCase();
        if (!gmMode && t !== "D" && t !== "C" && !unlockedIds.includes(mat.id)) return;
        pushEntry(list, {
          id: `mat_${mat.id}`,
          cat: "equipamento",
          icon: "💎",
          title: mat.name,
          subtitle: `Material Tier ${t} • ${mat.family || "Oficina"} • Dureza ${mat.hardness || "d6"}`,
          badge: `Tier ${t}`,
          meta: `material ${mat.family || ""} tier ${t}`,
          body: mat.description || mat.shortDesc || mat.property || "",
          refId: mat.name,
          refKind: "glossary"
        });
      });
    }

    // Itens Mágicos Unificados (DMG 2024 + 90 Poções/Bálsamos/Óleos + Homebrew + futuros lotes)
    const regMagic = global.LIVRO_ALMA_REGISTRO_ITENS_MAGICOS || global.LIVRO_ALMA_ITENS_MAGICOS || global.GRIMORIO_DMG_ITENS;
    const allMagic = readArrayCatalog(regMagic, ["LIST", "ITEMS", "MAGIC_ITEMS"]);
    allMagic.forEach((it) => {
      if (!it || !it.name) return;
      const isKnownPotion = Boolean(it.craftable && knowsRecipeSafe("pocoes", it.id, prof));
      if (!gmMode && !isKnownPotion) return;
      pushEntry(list, {
        id: `magit_${it.id || norm(it.name)}`,
        cat: "equipamento",
        icon: it.isConsumable ? "🧪" : (it.isHomebrew ? "✨" : "🔮"),
        title: it.name,
        alt: it.enName || it.en || "",
        subtitle: `${it.itemType || "Item Mágico"} • ${it.rarity || "Incomum"}${it.valuePo ? ` • ${fmtPo(it.valuePo)}` : ""}${it.attunement ? " • Sintonização" : ""}`,
        badge: it.isHomebrew ? "Homebrew" : (it.rarity || "Mágico"),
        meta: `item magico pocao alquimia ${it.rarity || ""} ${it.itemType || ""} ${it.source || ""} ${(it.treatsConditions || []).join(" ")}`,
        body: it.effect || it.desc || it.summary || "",
        refId: it.id,
        refKind: "magic_item"
      });
    });

    // 60 Venenos (v7.0 — Zero-Spoiler para jogadores)
    const venApi = global.LIVRO_ALMA_VENENOS;
    if (venApi && Array.isArray(venApi.LIST)) {
      venApi.LIST.forEach((v) => {
        if (!v || !v.name) return;
        if (!gmMode && !knowsRecipeSafe("venenos", v.id, prof)) return;
        pushEntry(list, {
          id: `ven_${v.id}`,
          cat: "equipamento",
          icon: v.isIllegal ? "⚠️" : "☠️",
          title: v.name,
          alt: v.enName || "",
          subtitle: `Veneno (${v.type || "Ferimento"}) • ${fmtPo(v.pricePo)} • CD ${v.craftDC}${v.isIllegal ? ` • ILEGAL G${v.illegalDegree}` : ""}`,
          badge: v.isIllegal ? `Ilegal G${v.illegalDegree}` : "Veneno",
          meta: `veneno toxicologia ${v.type || ""} ${v.specialIngredientName || ""} ${v.isIllegal ? "ilegal" : "legal"}`,
          body: v.effect || "",
          refId: `ven:${v.id}`,
          refKind: "compendium_item"
        });
      });
    }

    // 50 Bebidas de Cervejeiro (v7.0 — Zero-Spoiler para jogadores)
    const cervApi = global.LIVRO_ALMA_CERVEJEIRO;
    if (cervApi && Array.isArray(cervApi.LIST)) {
      cervApi.LIST.forEach((dr) => {
        if (!dr || !dr.name) return;
        if (!gmMode && !dr.isStarterDefault && !knowsRecipeSafe("cervejeiro", dr.id, prof)) return;
        pushEntry(list, {
          id: `cerv_${dr.id}`,
          cat: "equipamento",
          icon: "🍺",
          title: dr.name,
          subtitle: `Cervejeiro • Grau ${dr.gradeRoman} (TR CON CD ${dr.saveDC}) • ${fmtPo(dr.pricePo)}`,
          badge: `Grau ${dr.gradeRoman}`,
          meta: `bebida cervejeiro alcool taverna ${dr.category || ""}`,
          body: `Efeito (${dr.duration}): ${dr.effect} | Consequência: ${dr.consequence}`,
          refId: `cerv:${dr.id}`,
          refKind: "compendium_item"
        });
      });
    }

    // 44 Receitas de Herbalismo (v7.0)
    const herbApi = global.LIVRO_ALMA_HERBALISMO;
    const herbList = herbApi ? (herbApi.HERB_RECIPES || herbApi.LIST || []) : [];
    herbList.forEach((hr) => {
      if (!hr || !hr.name) return;
      if (!gmMode && !hr.isStarterDefault && !knowsRecipeSafe("herbalismo", hr.id, prof)) return;
      pushEntry(list, {
        id: `herb_${hr.id}`,
        cat: "equipamento",
        icon: "🌿",
        title: hr.name,
        subtitle: `Herbalismo • ${hr.scope || "Preparo"} • ${fmtPo(hr.pricePo || 25)}`,
        badge: "Herbalismo",
        meta: `herbalismo pocao balsamo ramo ${hr.scope || ""} ${hr.source || ""}`,
        body: hr.effect || "",
        refId: `herb:${hr.id}`,
        refKind: "compendium_item"
      });
    });

    // Bombas & Pólvoras (Campanha / Detonação)
    const bombApi = global.LIVRO_ALMA_BOMBAS;
    if (bombApi && Array.isArray(bombApi.BOMBS_DB)) {
      bombApi.BOMBS_DB.forEach((b) => {
        if (!b || !b.name) return;
        if (!gmMode && !knowsRecipeSafe("bombas", b.id, prof)) return;
        pushEntry(list, {
          id: `bomb_${b.id}`,
          cat: "equipamento",
          icon: "💣",
          title: b.name,
          subtitle: `Detonação • Raio ${b.radiusM} m • ${fmtPo(b.pricePo || 50)}`,
          badge: b.rarity || "Bomba",
          meta: `bomba detonacao explosivo ${b.save || ""} ${b.source || ""}`,
          body: `${b.effect || ""} ${b.recipe || ""}`,
          refId: `bomb:${b.id}`,
          refKind: "compendium_item"
        });
      });
    }

    // Equipamentos Especiais, Materiais de Extração & Itens-Chave de Campanha (Zero-Spoiler p/ jogadores)
    const mundApi = global.LIVRO_ALMA_ITENS_MUNDANOS;
    if (mundApi && Array.isArray(mundApi.LIST)) {
      mundApi.LIST.forEach((it) => {
        if (!it || !it.name || !it.source) return;
        if (!gmMode) return;
        pushEntry(list, {
          id: `mund_${it.id}`,
          cat: "equipamento",
          icon: it.group === "Material de Extração" ? "🧪" : (it.group === "Item-Chave de Aventura" ? "🗝️" : "🎒"),
          title: it.name,
          subtitle: `${it.group || "Campanha"}${it.rarity ? ` • ${it.rarity}` : ""}${it.valuePo ? ` • ${fmtPo(it.valuePo)}` : ""}`,
          badge: it.group === "Material de Extração" ? "Extração" : (it.group === "Item-Chave de Aventura" ? "Missão" : "Campanha"),
          meta: `${it.group || ""} ${it.source || ""} ${it.rarity || ""}`,
          body: it.desc || "",
          refId: `mund:${it.id}`,
          refKind: "compendium_item"
        });
      });
    }

    // 5. 400+ Armadilhas (Apenas Modo Mestre — Zero-Spoiler!)
    if (gmMode) {
      const trapApi = global.LIVRO_ALMA_ARMADILHAS || global.LIVRO_ALMA_ARMADILHAS_100;
      const traps = readArrayCatalog(trapApi, ["LIST"]);
      traps.forEach((tr) => {
        if (!tr || !tr.name) return;
        const locLabel = (trapApi && trapApi.LOCATIONS && trapApi.LOCATIONS[tr.location] && trapApi.LOCATIONS[tr.location].label) || tr.location || "Sala";
        const sevLabel = (trapApi && trapApi.SEVERITIES && trapApi.SEVERITIES[tr.severity] && trapApi.SEVERITIES[tr.severity].label) || tr.severity || "Perigoso";
        pushEntry(list, {
          id: `trap_${tr.id}`,
          cat: "armadilha",
          icon: tr.isComplex ? "⏱️" : "🪤",
          title: `#${String(tr.num).padStart(3, "0")} ${tr.name}`,
          subtitle: `${tr.isComplex ? `Complexa (Inic. ${tr.initiative || 20})` : "Simples"} • ${sevLabel} • ${locLabel} • ${tr.dmgType}`,
          badge: tr.isComplex ? "Complexa" : sevLabel,
          meta: `armadilha #${tr.num} ${tr.isComplex ? "complexa iniciativa" : "simples"} ${sevLabel} ${locLabel} ${tr.dmgType} ${tr.conditionId || ""}`,
          body: `${tr.trigger || ""} ${tr.effect || ""} ${tr.disarm || ""}`,
          extraHtml: `
            <div class="tag-list" style="margin:0.35rem 0;">
              <span class="badge badge-wax">${esc(sevLabel)}</span>
              <span class="badge badge-ink">${esc(locLabel)}</span>
              <span class="badge badge-gold">💥 ${esc(tr.dmgType)} (${esc(tr.mode)})</span>
              ${tr.isComplex ? `<span class="badge badge-arcane">⏱️ Inic. ${tr.initiative || 20}</span>` : ""}
            </div>
            <div style="font-size:0.81rem; margin-bottom:0.25rem;"><strong>⚡ Gatilho:</strong> ${esc(tr.trigger || "")}</div>
            <div style="font-size:0.81rem; margin-bottom:0.25rem;"><strong>💥 Efeito:</strong> ${esc(tr.effect || "")}</div>
            <div style="font-size:0.79rem;"><strong>🛠️ Desarmar:</strong> ${esc(tr.disarm || "")}</div>`,
          refId: tr.id,
          refKind: "trap"
        });
      });
    }

    // 5B. 90+ Puzzles & Enigmas (Apenas Modo Mestre — Zero-Spoiler!)
    if (gmMode && global.LIVRO_ALMA_PUZZLES && typeof global.LIVRO_ALMA_PUZZLES.getAll === "function") {
      const puzApi = global.LIVRO_ALMA_PUZZLES;
      puzApi.getAll().forEach((p) => {
        if (!p || !p.name) return;
        const tMeta = (puzApi.TYPES && puzApi.TYPES[p.type]) || { icon: "🧩", label: p.type };
        const dMeta = (puzApi.DIFFICULTIES && puzApi.DIFFICULTIES[p.difficulty]) || { label: p.difficulty };
        pushEntry(list, {
          id: `puz_${p.id}`,
          cat: "puzzle",
          icon: p.interactiveBoard ? "🎮" : "🧩",
          title: `#${String(p.num).padStart(3, "0")} ${p.name}`,
          subtitle: `${tMeta.label} • ${dMeta.label}${p.interactiveBoard ? " • Tabuleiro Interativo SVG" : ""}${p.isCustom ? " • Homebrew" : ""}`,
          badge: p.interactiveBoard ? "SVG" : dMeta.label,
          meta: `puzzle enigma #${p.num} ${tMeta.label} ${dMeta.label} ${(p.themes || []).join(" ")} ${p.failDmgType || ""}`,
          body: `${p.readAloud || ""} ${p.solution || ""}`,
          extraHtml: `
            <div class="tag-list" style="margin:0.35rem 0;">
              <span class="badge badge-gold">${esc(tMeta.label)}</span>
              <span class="badge badge-ink">${esc(dMeta.label)}</span>
              ${p.interactiveBoard ? `<span class="badge badge-arcane">🎮 Tabuleiro SVG</span>` : ""}
              ${p.isCustom ? `<span class="badge badge-gold">⭐ Homebrew</span>` : ""}
            </div>
            <div style="font-size:0.81rem; font-style:italic; margin-bottom:0.25rem;">“${esc(p.readAloud || "")}”</div>
            <div style="font-size:0.8rem;"><strong>✅ Solução (Mestre):</strong> ${esc(p.solution || "")}</div>`,
          refId: p.id,
          refKind: "puzzle"
        });
      });
    }

    // 6. Talentos
    const feats = readArrayCatalog(global.LIVRO_ALMA_TALENTOS, ["LIST", "FEATS"]);
    feats.forEach((ft) => {
      if (!ft || !ft.name) return;
      pushEntry(list, {
        id: `ft_${ft.id || norm(ft.name)}`,
        cat: "talento",
        icon: ft.category === "epica" ? "👑" : "🏆",
        title: ft.name,
        alt: ft.en || ft.enName || "",
        subtitle: `Talento (${ft.category || "geral"})`,
        badge: ft.category || "Talento",
        meta: `talento ${ft.category || ""} ${ft.prereqText || ""}`,
        body: `${ft.summary || ""} ${ft.desc || ""}`,
        refId: ft.id || ft.name,
        refKind: "feat"
      });
    });

    // 7. Espécies, Origens e Classes
    readArrayCatalog(global.LIVRO_ALMA_CLASSES, ["LIST", "CLASSES"]).forEach((cl) => {
      if (!cl || !cl.name) return;
      pushEntry(list, {
        id: `cls_${cl.id}`,
        cat: "personagem",
        icon: "🛡️",
        title: cl.name,
        subtitle: `Classe • Dado de Vida d${cl.hitDie || 8}${cl.spellAttr ? ` • Conjurador (${cl.spellAttr})` : ""}`,
        badge: `d${cl.hitDie || 8}`,
        meta: `classe ${cl.primaryAttr || ""} ${cl.casterType || ""}`,
        body: cl.summary || cl.desc || "",
        refId: cl.id,
        refKind: "class"
      });
    });

    readArrayCatalog(global.LIVRO_ALMA_ESPECIES, ["LIST", "SPECIES"]).forEach((sp) => {
      if (!sp || !sp.name) return;
      pushEntry(list, {
        id: `sp_${sp.id}`,
        cat: "personagem",
        icon: "🧬",
        title: sp.name,
        subtitle: `Espécie • ${sp.size || "Médio"} • ${sp.speedMeters || sp.speed || 9} m`,
        badge: "Espécie",
        meta: `especie ${sp.source || ""}`,
        body: sp.summary || sp.desc || "",
        refId: sp.id,
        refKind: "species"
      });
    });

    readArrayCatalog(global.LIVRO_ALMA_ORIGENS, ["LIST", "BACKGROUNDS_DB", "BACKGROUNDS", "ORIGINS"]).forEach((bg) => {
      if (!bg || !bg.name) return;
      pushEntry(list, {
        id: `bg_${bg.id}`,
        cat: "personagem",
        icon: "📜",
        title: bg.name,
        subtitle: `Origem • Talento: ${bg.originFeat || bg.featId || "—"}`,
        badge: "Origem",
        meta: `origem antecedente ${bg.originFeat || ""}`,
        body: bg.summary || bg.desc || "",
        refId: bg.id,
        refKind: "origin"
      });
    });

    // 8. Mochila / Inventário do Personagem Ativo
    if (prof && prof.inventory && Array.isArray(prof.inventory.items)) {
      prof.inventory.items.forEach((it) => {
        if (!it || !it.name) return;
        pushEntry(list, {
          id: `inv_${it.id}`,
          cat: "inventario",
          icon: "🎒",
          title: it.name,
          subtitle: `Na mochila de ${prof.character.name} • Qtd: ${it.qty || 1} • ${(Number(it.weightKg) || 0)} kg`,
          badge: `×${it.qty || 1}`,
          meta: `inventario mochila ${it.category || ""}`,
          body: it.desc || "",
          refId: it.id,
          refKind: "inventory"
        });
      });
    }

    indexEntries = list;
    indexBuilt = true;
    indexSignature = sig;
    return indexEntries;
  }

  /* --------------------------------------------------------------------------
     3. MOTOR DE BUSCA COM RANKING DE RELEVÂNCIA
     -------------------------------------------------------------------------- */
  function scoreEntry(entry, qNorm, tokens) {
    if (!qNorm) return 10;
    let score = 0;

    if (entry.titleNorm === qNorm || entry.altNorm === qNorm) score += 200;
    else if (entry.titleNorm.startsWith(qNorm) || (entry.altNorm && entry.altNorm.startsWith(qNorm))) score += 130;
    else if (entry.titleNorm.includes(qNorm) || (entry.altNorm && entry.altNorm.includes(qNorm))) score += 85;

    for (let i = 0; i < tokens.length; i++) {
      const tk = tokens[i];
      if (!entry.haystack.includes(tk)) return 0;
      if (entry.titleNorm.includes(tk)) score += 30;
      else if (entry.altNorm && entry.altNorm.includes(tk)) score += 22;
      else score += 8;
    }
    return score;
  }

  function queryIndex(rawQuery, opts) {
    const entries = buildIndex(false);
    const o = opts || {};
    const cat = o.category || "all";
    const qNorm = norm(rawQuery || "");
    const tokens = qNorm ? qNorm.split(" ").filter(Boolean) : [];
    const limit = Number(o.limit) || 200;

    const countsByCat = { all: 0 };
    BASE_CATEGORIES.forEach((c) => { countsByCat[c.id] = 0; });

    const scored = [];
    for (let i = 0; i < entries.length; i++) {
      const e = entries[i];
      const sc = scoreEntry(e, qNorm, tokens);
      if (sc <= 0) continue;
      countsByCat.all++;
      if (countsByCat[e.cat] != null) countsByCat[e.cat]++;
      if (cat === "all" || e.cat === cat) {
        scored.push({ entry: e, score: sc });
      }
    }

    if (qNorm) {
      scored.sort((a, b) => (b.score - a.score) || a.entry.title.localeCompare(b.entry.title, "pt-BR"));
    }

    return {
      totalMatched: scored.length,
      countsByCat,
      items: scored.slice(0, limit).map((x) => x.entry)
    };
  }

  /* --------------------------------------------------------------------------
     4. MOTOR REUTILIZÁVEL DE LISTAS PROGRESSIVAS (FLUÍDEZ NO MOBILE)
     -------------------------------------------------------------------------- */
  function createProgressiveRenderer(cfg) {
    const o = cfg || {};
    const items = Array.isArray(o.items) ? o.items : [];
    const container = o.container;
    const renderItemHtml = o.renderItemHtml;
    const batchSize = Math.max(20, Number(o.batchSize) || 60);
    const onAfterChunk = o.onAfterChunk;

    if (!container || typeof renderItemHtml !== "function") {
      return { loadMore: () => {}, destroy: () => {} };
    }

    let cursor = 0;
    let sentinel = null;
    let io = null;

    container.innerHTML = "";

    const renderChunk = () => {
      if (cursor >= items.length) {
        if (sentinel) sentinel.remove();
        return;
      }
      const end = Math.min(items.length, cursor + batchSize);
      const htmlParts = [];
      for (let i = cursor; i < end; i++) {
        htmlParts.push(renderItemHtml(items[i], i));
      }
      cursor = end;

      const wrap = global.document.createElement("div");
      wrap.innerHTML = htmlParts.join("");
      const frag = global.document.createDocumentFragment();
      while (wrap.firstChild) frag.appendChild(wrap.firstChild);

      if (sentinel && sentinel.parentNode === container) {
        container.insertBefore(frag, sentinel);
      } else {
        container.appendChild(frag);
      }

      updateSentinel();
      if (typeof onAfterChunk === "function") onAfterChunk(container, cursor, items.length);
    };

    const updateSentinel = () => {
      if (cursor >= items.length) {
        if (sentinel) { sentinel.remove(); sentinel = null; }
        if (io) { io.disconnect(); io = null; }
        return;
      }
      if (!sentinel) {
        sentinel = global.document.createElement("button");
        sentinel.type = "button";
        sentinel.className = "btn btn-ink btn-sm full-width";
        sentinel.style.marginTop = "0.35rem";
        sentinel.onclick = () => renderChunk();
        container.appendChild(sentinel);

        if ("IntersectionObserver" in global) {
          io = new global.IntersectionObserver((entries) => {
            if (entries.some((en) => en.isIntersecting)) renderChunk();
          }, { root: o.scrollRoot || null, rootMargin: "140px" });
          io.observe(sentinel);
        }
      }
      sentinel.textContent = `Carregar mais (+${Math.min(batchSize, items.length - cursor)} • restam ${items.length - cursor})`;
    };

    if (!items.length) {
      container.innerHTML = o.emptyHtml || `<div class="muted-note" style="padding:0.65rem; text-align:center;">Nenhum resultado encontrado.</div>`;
    } else {
      renderChunk();
    }

    return {
      loadMore: renderChunk,
      destroy: () => { if (io) { io.disconnect(); io = null; } }
    };
  }

  /* --------------------------------------------------------------------------
     5. ESTILOS AUTO-INJETADOS & OMNIBOX FLUTUANTE (CTRL+K)
     -------------------------------------------------------------------------- */
  function injectOmniboxStyles() {
    if (!global.document || global.document.getElementById("la-omnibox-v6-style")) return;
    const style = global.document.createElement("style");
    style.id = "la-omnibox-v6-style";
    style.textContent = `
      .omni-backdrop {
        position: fixed;
        inset: 0;
        z-index: 260;
        background: rgba(12, 8, 6, 0.72);
        backdrop-filter: blur(2px);
        display: flex;
        align-items: flex-start;
        justify-content: center;
        padding: min(6vh, 44px) 0.75rem 0.75rem;
      }
      .omni-dialog {
        width: min(820px, 100%);
        max-height: 86vh;
        display: flex;
        flex-direction: column;
        background: linear-gradient(180deg, var(--parchment-light), var(--parchment-base));
        border: 2px solid var(--gold);
        border-radius: var(--radius-lg);
        box-shadow: 0 18px 46px rgba(0, 0, 0, 0.6);
        overflow: hidden;
      }
      .omni-top {
        display: flex;
        align-items: center;
        gap: 0.45rem;
        padding: 0.65rem 0.8rem;
        background: var(--leather-dark);
        border-bottom: 2px solid var(--gold);
      }
      .omni-input {
        flex: 1;
        font-size: 0.96rem !important;
        padding: 0.52rem 0.7rem !important;
        background: var(--parchment-card-strong) !important;
      }
      .omni-cats {
        display: flex;
        flex-wrap: wrap;
        gap: 0.3rem;
        padding: 0.45rem 0.75rem;
        background: var(--parchment-warm);
        border-bottom: 1px solid var(--border);
      }
      .omni-body {
        display: grid;
        grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
        min-height: 300px;
        max-height: 60vh;
        overflow: hidden;
      }
      .omni-results {
        overflow-y: auto;
        padding: 0.5rem;
        border-right: 1px solid var(--border);
        display: flex;
        flex-direction: column;
        gap: 0.3rem;
      }
      .omni-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.45rem;
        width: 100%;
        text-align: left;
        padding: 0.46rem 0.58rem;
        border-radius: var(--radius-sm);
        border: 1px solid var(--border);
        background: var(--parchment-card-strong);
        color: var(--ink);
        cursor: pointer;
      }
      .omni-item:hover, .omni-item.active {
        border-color: var(--wax);
        background: var(--parchment-warm);
        box-shadow: 0 0 0 1px var(--gold);
      }
      .omni-preview {
        overflow-y: auto;
        padding: 0.68rem 0.8rem;
        background: var(--parchment-card);
      }
      .omni-foot {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 0.45rem;
        padding: 0.45rem 0.75rem;
        background: var(--leather-dark);
        color: #dfd2be;
        font-size: 0.74rem;
        border-top: 1px solid var(--leather-edge);
      }
      @media (max-width: 720px) {
        .omni-body { grid-template-columns: minmax(0, 1fr); max-height: 68vh; }
        .omni-results { border-right: none; border-bottom: 1px solid var(--border); max-height: 34vh; }
        .omni-preview { max-height: 32vh; }
      }
      html[data-theme-tone="dark"] .omni-dialog {
        background: linear-gradient(180deg, var(--la-parch-base, #1d1814), var(--la-parch-warm, #16120f));
        color: var(--la-ink, #efe4d1);
      }
      html[data-theme-tone="dark"] .omni-input {
        background: var(--la-card-surface, #241e19) !important;
        color: var(--la-ink, #efe4d1) !important;
      }
      html[data-theme-tone="dark"] .omni-cats {
        background: rgba(18, 14, 11, 0.9);
        border-bottom-color: var(--la-gold-hairline, #7a6032);
      }
      html[data-theme-tone="dark"] .omni-item {
        background: var(--la-card-surface, #231d18);
        color: var(--la-ink, #efe4d1);
        border-color: var(--la-border, rgba(208, 174, 108, 0.24));
      }
      html[data-theme-tone="dark"] .omni-item:hover,
      html[data-theme-tone="dark"] .omni-item.active {
        background: var(--la-card-sub-surface, #2e251e);
        border-color: var(--la-gold-bright, #e0bd6d);
      }
      html[data-theme-tone="dark"] .omni-preview {
        background: var(--la-card-sub-surface, #1b1612);
        color: var(--la-ink, #efe4d1);
      }
    `;
    global.document.head.appendChild(style);
  }

  function jumpToEntry(entry) {
    if (!entry) return;
    const sh = getShell();
    const gl = getGlossary();
    closeOmnibox();

    if (entry.refKind === "monster" && isGm() && global.LIVRO_ALMA_MESTRE_HUB) {
      if (sh) sh.switchView("view-mestre");
      if (global.LIVRO_ALMA_MESTRE_BESTIARIO && typeof global.LIVRO_ALMA_MESTRE_BESTIARIO.applyFocus === "function") {
        global.LIVRO_ALMA_MESTRE_BESTIARIO.applyFocus({ monsterId: entry.refId });
      }
      if (typeof global.LIVRO_ALMA_MESTRE_HUB.switchTab === "function") {
        global.LIVRO_ALMA_MESTRE_HUB.switchTab("bestiario");
      } else if (sh) {
        sh.renderAll();
      }
      return;
    }

    if ((entry.refKind === "magic_item" || entry.refKind === "compendium_item") && isGm() && global.LIVRO_ALMA_MESTRE_HUB) {
      if (sh) sh.switchView("view-mestre");
      if (global.LIVRO_ALMA_MESTRE_ITENS && typeof global.LIVRO_ALMA_MESTRE_ITENS.applyFocus === "function") {
        global.LIVRO_ALMA_MESTRE_ITENS.applyFocus(entry.refKind === "compendium_item" ? { itemUid: entry.refId } : { itemId: entry.refId });
      }
      if (typeof global.LIVRO_ALMA_MESTRE_HUB.switchTab === "function") {
        global.LIVRO_ALMA_MESTRE_HUB.switchTab("itens");
      } else if (sh) {
        sh.renderAll();
      }
      return;
    }

    if (entry.refKind === "trap" && isGm() && global.LIVRO_ALMA_MESTRE_HUB) {
      if (sh) sh.switchView("view-mestre");
      if (global.LIVRO_ALMA_MESTRE_GERADORES && typeof global.LIVRO_ALMA_MESTRE_GERADORES.switchGenerator === "function") {
        global.LIVRO_ALMA_MESTRE_GERADORES.switchGenerator("armadilhas");
      }
      if (typeof global.LIVRO_ALMA_MESTRE_HUB.switchTab === "function") {
        global.LIVRO_ALMA_MESTRE_HUB.switchTab("geradores");
      } else if (sh) {
        sh.renderAll();
      }
      return;
    }

    if (entry.refKind === "puzzle" && isGm() && global.LIVRO_ALMA_MESTRE_HUB) {
      if (sh) sh.switchView("view-mestre");
      if (global.LIVRO_ALMA_GEN_PUZZLES && typeof global.LIVRO_ALMA_GEN_PUZZLES.applyFocus === "function") {
        global.LIVRO_ALMA_GEN_PUZZLES.applyFocus({ puzzleId: entry.refId });
      }
      if (global.LIVRO_ALMA_MESTRE_GERADORES && typeof global.LIVRO_ALMA_MESTRE_GERADORES.switchGenerator === "function") {
        global.LIVRO_ALMA_MESTRE_GERADORES.switchGenerator("puzzles");
      }
      if (typeof global.LIVRO_ALMA_MESTRE_HUB.switchTab === "function") {
        global.LIVRO_ALMA_MESTRE_HUB.switchTab("geradores");
      } else if (sh) {
        sh.renderAll();
      }
      return;
    }

    if (entry.refKind === "spell" && sh) {
      sh.switchView("view-ficha");
      sh.switchFichaSub("sub-ficha-grimorio");
      return;
    }

    if (entry.refKind === "inventory" && sh) {
      sh.switchView("view-ficha");
      sh.switchFichaSub("sub-ficha-inventario");
      return;
    }

    if ((entry.refKind === "glossary" || entry.refKind === "codex") && gl && typeof gl.openTermModal === "function") {
      gl.openTermModal(entry.refId || entry.title);
      return;
    }

    if (sh) sh.switchView("view-codex");
  }

  function renderOmniboxContent() {
    if (!overlayEl) return;
    const visCats = getVisibleCategories();
    if (!visCats.some((c) => c.id === ui.category)) ui.category = "all";

    const res = queryIndex(ui.query, { category: ui.category, limit: Math.max(ui.shownLimit, MAX_OMNIBOX_BATCH) });
    ui.lastResults = res.items;

    if (!res.items.length) {
      ui.selectedIdx = -1;
      ui.previewEntry = null;
    } else {
      ui.selectedIdx = Math.max(0, Math.min(ui.selectedIdx, res.items.length - 1));
      ui.previewEntry = res.items[ui.selectedIdx];
    }

    const catsBar = overlayEl.querySelector("#omni-cats-bar");
    if (catsBar) {
      catsBar.innerHTML = visCats.map((c) => {
        const cnt = res.countsByCat[c.id] || 0;
        const active = ui.category === c.id;
        return `
          <button type="button" class="btn btn-sm ${active ? "btn-wax" : "btn-ink"}" data-omni-cat="${c.id}">
            ${c.icon} ${c.label} <small style="opacity:0.8;">(${cnt})</small>
          </button>`;
      }).join("");
      catsBar.querySelectorAll("[data-omni-cat]").forEach((b) => {
        b.onclick = () => {
          ui.category = b.dataset.omniCat;
          ui.selectedIdx = 0;
          ui.shownLimit = MAX_OMNIBOX_BATCH;
          playSfx("click");
          renderOmniboxContent();
        };
      });
    }

    const resultsEl = overlayEl.querySelector("#omni-results-list");
    if (resultsEl) {
      if (!res.items.length) {
        resultsEl.innerHTML = `<div class="muted-note" style="padding:1rem; text-align:center;">Nenhum resultado para "<strong>${esc(ui.query)}</strong>".</div>`;
      } else {
        resultsEl.innerHTML = res.items.map((item, idx) => `
          <button type="button" class="omni-item ${idx === ui.selectedIdx ? "active" : ""}" data-omni-idx="${idx}">
            <div style="min-width:0; flex:1;">
              <div style="font-weight:700; font-size:0.84rem; overflow-wrap:anywhere;">${esc(item.icon)} ${esc(item.title)}</div>
              <div class="muted-note" style="font-size:0.72rem; overflow-wrap:anywhere;">${esc(item.subtitle)}</div>
            </div>
            ${item.badge ? `<span class="badge badge-ink">${esc(item.badge)}</span>` : ""}
          </button>
        `).join("") + (res.totalMatched > res.items.length ? `
          <button type="button" id="btn-omni-more" class="btn btn-ink btn-sm full-width">
            Carregar mais (+${MAX_OMNIBOX_BATCH} • restam ${res.totalMatched - res.items.length})
          </button>` : "");

        resultsEl.querySelectorAll("[data-omni-idx]").forEach((btn) => {
          btn.onclick = () => {
            ui.selectedIdx = parseInt(btn.dataset.omniIdx, 10) || 0;
            ui.previewEntry = ui.lastResults[ui.selectedIdx] || null;
            playSfx("click");
            renderOmniboxPreview();
            resultsEl.querySelectorAll("[data-omni-idx]").forEach((el, i) => el.classList.toggle("active", i === ui.selectedIdx));
          };
          btn.ondblclick = () => jumpToEntry(ui.lastResults[parseInt(btn.dataset.omniIdx, 10) || 0]);
        });

        const moreBtn = resultsEl.querySelector("#btn-omni-more");
        if (moreBtn) {
          moreBtn.onclick = () => {
            ui.shownLimit += MAX_OMNIBOX_BATCH;
            renderOmniboxContent();
          };
        }
      }
    }

    const countEl = overlayEl.querySelector("#omni-total-count");
    if (countEl) {
      countEl.textContent = `${res.totalMatched.toLocaleString("pt-BR")} resultado(s) • Índice: ${indexEntries.length.toLocaleString("pt-BR")} itens`;
    }

    renderOmniboxPreview();
  }

  function renderOmniboxPreview() {
    if (!overlayEl) return;
    const prevEl = overlayEl.querySelector("#omni-preview-pane");
    if (!prevEl) return;

    const entry = ui.previewEntry;
    if (!entry) {
      prevEl.innerHTML = `<div class="muted-note" style="padding:1rem; text-align:center;">Digite para pesquisar em todo o <strong>Livro da Alma</strong> (Regras, Magias, Poções, Venenos, Bebidas, Talentos, Mochila${isGm() ? ", Armadilhas, Puzzles e Bestiário" : ""}).</div>`;
      return;
    }

    const canJump = ["monster", "spell", "inventory", "glossary", "codex"].includes(entry.refKind)
      || (isGm() && ["magic_item", "compendium_item", "trap", "puzzle"].includes(entry.refKind));

    const jumpLabel = entry.refKind === "monster"
      ? "Abrir no Bestiário"
      : (entry.refKind === "trap"
        ? "Abrir nas Armadilhas"
        : (entry.refKind === "puzzle"
          ? "Abrir nos Puzzles"
          : ((entry.refKind === "magic_item" || entry.refKind === "compendium_item")
            ? "Abrir no Compêndio"
            : (entry.refKind === "spell"
              ? "Ir para o Grimório"
              : (entry.refKind === "inventory" ? "Ir para o Inventário" : "Abrir Verbete")))));

    prevEl.innerHTML = `
      <div class="box-header" style="margin-bottom:0.35rem;">
        <div>
          <h3 style="font-size:1rem;">${esc(entry.title)}</h3>
          <div class="muted-note" style="font-size:0.75rem;">${esc(entry.subtitle)}</div>
        </div>
        ${entry.badge ? `<span class="badge badge-gold">${esc(entry.badge)}</span>` : ""}
      </div>
      <div class="omni-preview-text" style="font-size:0.83rem; line-height:1.48;">
        ${entry.extraHtml || `<p style="margin:0;">${esc(entry.body || "Sem descrição adicional.")}</p>`}
      </div>
      ${canJump ? `
        <div class="inline-controls" style="justify-content:flex-end; margin-top:0.65rem; padding-top:0.45rem; border-top:1px dashed var(--border);">
          <button type="button" id="btn-omni-jump" class="btn btn-gold btn-sm">${jumpLabel}</button>
        </div>` : ""}
    `;

    const jumpBtn = prevEl.querySelector("#btn-omni-jump");
    if (jumpBtn) jumpBtn.onclick = () => jumpToEntry(entry);

    const gl = getGlossary();
    if (gl && typeof gl.enhanceContainer === "function") gl.enhanceContainer(prevEl);
  }

  function closeOmnibox() {
    ui.isOpen = false;
    if (overlayEl) {
      overlayEl.remove();
      overlayEl = null;
    }
  }

  function openOmnibox(initialQuery, initialCategory) {
    injectOmniboxStyles();
    if (initialQuery != null) ui.query = String(initialQuery);
    if (initialCategory) ui.category = initialCategory;
    ui.selectedIdx = 0;
    ui.shownLimit = MAX_OMNIBOX_BATCH;
    ui.isOpen = true;

    if (overlayEl) overlayEl.remove();

    const gl = getGlossary();
    const dice = getDice();

    overlayEl = global.document.createElement("div");
    overlayEl.id = "la-omnibox-backdrop";
    overlayEl.className = "omni-backdrop no-glossary";
    overlayEl.setAttribute("role", "dialog");
    overlayEl.setAttribute("aria-modal", "true");
    overlayEl.setAttribute("aria-label", "Busca Global do Livro da Alma");

    overlayEl.innerHTML = `
      <div class="omni-dialog">
        <div class="omni-top">
          <input type="search" id="omni-search-input" class="omni-input" value="${esc(ui.query)}" placeholder="Buscar magia, regra, poção, veneno, bebida${isGm() ? ", armadilha, puzzle ou criatura" : ""}..." autocomplete="off">
          <button type="button" id="btn-omni-actions" class="btn btn-gold btn-sm" title="Guia Rápido de Ações de Combate">Ações</button>
          <button type="button" id="btn-omni-dice" class="btn btn-emerald btn-sm" title="Central de Rolagens">Dados</button>
          <button type="button" id="btn-omni-close" class="btn btn-ink btn-sm" aria-label="Fechar">✕</button>
        </div>
        <div id="omni-cats-bar" class="omni-cats"></div>
        <div class="omni-body">
          <div id="omni-results-list" class="omni-results"></div>
          <div id="omni-preview-pane" class="omni-preview"></div>
        </div>
        <div class="omni-foot">
          <span id="omni-total-count">Indexando...</span>
          <span>Atalhos: <strong>Ctrl+K</strong> abrir • <strong>↑↓</strong> navegar • <strong>Enter</strong> abrir • <strong>Esc</strong> fechar</span>
        </div>
      </div>
    `;

    global.document.body.appendChild(overlayEl);
    playSfx("click");

    overlayEl.onclick = (e) => { if (e.target === overlayEl) closeOmnibox(); };
    overlayEl.querySelector("#btn-omni-close").onclick = closeOmnibox;

    overlayEl.querySelector("#btn-omni-actions").onclick = () => {
      closeOmnibox();
      if (gl && typeof gl.openActions2024Modal === "function") gl.openActions2024Modal();
      else if (gl && typeof gl.openGlossaryModal === "function") gl.openGlossaryModal("");
    };

    overlayEl.querySelector("#btn-omni-dice").onclick = () => {
      closeOmnibox();
      if (dice && typeof dice.openDrawer === "function") dice.openDrawer();
    };

    const inp = overlayEl.querySelector("#omni-search-input");
    let debounceTimer = null;
    inp.oninput = (e) => {
      ui.query = e.target.value || "";
      ui.selectedIdx = 0;
      ui.shownLimit = MAX_OMNIBOX_BATCH;
      if (debounceTimer) global.clearTimeout(debounceTimer);
      debounceTimer = global.setTimeout(() => renderOmniboxContent(), 55);
    };

    inp.onkeydown = (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (ui.lastResults.length) {
          ui.selectedIdx = Math.min(ui.lastResults.length - 1, ui.selectedIdx + 1);
          ui.previewEntry = ui.lastResults[ui.selectedIdx];
          renderOmniboxPreview();
          const activeBtn = overlayEl.querySelector(`[data-omni-idx="${ui.selectedIdx}"]`);
          overlayEl.querySelectorAll("[data-omni-idx]").forEach((el, i) => el.classList.toggle("active", i === ui.selectedIdx));
          if (activeBtn && activeBtn.scrollIntoView) activeBtn.scrollIntoView({ block: "nearest" });
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (ui.lastResults.length) {
          ui.selectedIdx = Math.max(0, ui.selectedIdx - 1);
          ui.previewEntry = ui.lastResults[ui.selectedIdx];
          renderOmniboxPreview();
          const activeBtn = overlayEl.querySelector(`[data-omni-idx="${ui.selectedIdx}"]`);
          overlayEl.querySelectorAll("[data-omni-idx]").forEach((el, i) => el.classList.toggle("active", i === ui.selectedIdx));
          if (activeBtn && activeBtn.scrollIntoView) activeBtn.scrollIntoView({ block: "nearest" });
        }
      } else if (e.key === "Enter" && ui.previewEntry) {
        e.preventDefault();
        jumpToEntry(ui.previewEntry);
      }
    };

    renderOmniboxContent();
    global.setTimeout(() => { try { inp.focus(); inp.select(); } catch (_) {} }, 35);
  }

  /* --------------------------------------------------------------------------
     6. INICIALIZAÇÃO & ATALHOS GLOBAIS
     -------------------------------------------------------------------------- */
  function init() {
    if (initialized) return;
    initialized = true;
    injectOmniboxStyles();

    const st = getStore();
    if (st && typeof st.on === "function") {
      [
        "gm:changed", "profile:switched", "inventory:changed",
        "store:restored", "material:unlocked", "recipe:learned",
        "mestre:homebrew-items-changed"
      ].forEach((ev) => {
        st.on(ev, () => invalidateIndex());
      });
    }

    global.document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && String(e.key || "").toLowerCase() === "k") {
        e.preventDefault();
        if (ui.isOpen) closeOmnibox();
        else openOmnibox();
        return;
      }
      if (e.key === "Escape" && ui.isOpen) {
        e.preventDefault();
        closeOmnibox();
      }
    });
  }

  global.LIVRO_ALMA_SEARCH = {
    VERSION: "7.0.0",
    init,
    buildIndex,
    invalidateIndex,
    query: queryIndex,
    norm,
    createProgressiveRenderer,
    openOmnibox,
    closeOmnibox,
    isOpen: () => ui.isOpen
  };
})(window);
