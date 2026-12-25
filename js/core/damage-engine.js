/* ============================================================================
   LIVRO DA ALMA v6.0 — LOTE 2, ENTREGA 2.1: CALCULADORA INTELIGENTE DE DANO
   Arquivo: js/core/damage-engine.js
   Exportação Global: window.LIVRO_ALMA_DAMAGE
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/prereq-engine.js (LIVRO_ALMA_PREREQ)
     - js/core/dice-engine.js (LIVRO_ALMA_DICE)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
     - data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
   Recursos (Item 32 — reutilizável na Ficha e na Arena 2D):
     - 13 tipos oficiais de dano D&D 5.5e com normalização PT/EN
     - Aplica automaticamente Imunidade (0), Resistência (½), Vulnerabilidade (×2)
       e anulação mútua Resistência + Vulnerabilidade
     - Absorve primeiro pelo PV Temporário antes de descontar PV atuais
     - Interações com Condições 5.5e e Regras Adicionais (Petrificado,
       Vulnerável, Ensopado, Inflamável e aviso de 50% / Dano Massivo)
     - Calcula a CD exata de Concentração (min 10, max 30 na 5.5e) com botão
       imediato para rolar o TR de Constituição
     - Editor integrado de Resistências / Imunidades / Vulnerabilidades manuais
   ============================================================================ */

(function (global) {
  "use strict";

  const DAMAGE_TYPES = [
    { id: "cortante",   name: "Cortante",        icon: "🗡️", group: "Físico" },
    { id: "perfurante", name: "Perfurante",      icon: "🏹", group: "Físico" },
    { id: "concussao",  name: "Concussão",       icon: "🔨", group: "Físico" },
    { id: "fogo",       name: "Fogo",            icon: "🔥", group: "Elemental" },
    { id: "frio",       name: "Frio",            icon: "❄️", group: "Elemental" },
    { id: "eletrico",   name: "Elétrico",        icon: "⚡", group: "Elemental" },
    { id: "acido",      name: "Ácido",           icon: "🧪", group: "Elemental" },
    { id: "trovejante", name: "Trovejante",      icon: "💥", group: "Elemental" },
    { id: "veneno",     name: "Veneno",          icon: "☠️", group: "Orgânico" },
    { id: "necrotico",  name: "Necrótico",       icon: "💀", group: "Planar" },
    { id: "radiante",   name: "Radiante",        icon: "☀️", group: "Planar" },
    { id: "psiquico",   name: "Psíquico",        icon: "🧠", group: "Mental" },
    { id: "energia",    name: "Energia (Força)", icon: "🔮", group: "Arcano" }
  ];

  const PHYSICAL_IDS = ["cortante", "perfurante", "concussao"];

  /* --------------------------------------------------------------------------
     1. ACESSORES SEGUROS & NORMALIZAÇÃO DOS 13 TIPOS DE DANO
     -------------------------------------------------------------------------- */
  function getStore()   { return global.LIVRO_ALMA_STORE || null; }
  function getPrereq()  { return global.LIVRO_ALMA_PREREQ || null; }
  function getDice()    { return global.LIVRO_ALMA_DICE || null; }
  function getShell()   { return global.LIVRO_ALMA_SHELL || null; }
  function getSpecies() { return global.LIVRO_ALMA_ESPECIES || null; }
  function getClasses() { return global.LIVRO_ALMA_CLASSES || null; }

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

  function playSfx(name) {
    const sh = getShell();
    if (sh && typeof sh.playSfx === "function") sh.playSfx(name);
  }

  function toast(html, ms) {
    const sh = getShell();
    if (sh && typeof sh.toast === "function") sh.toast(html, ms);
  }

  function normalizeDamageType(raw) {
    const k = norm(raw);
    if (!k) return "cortante";
    if (DAMAGE_TYPES.some((t) => t.id === k)) return k;
    if (k.includes("cort") || k.includes("slash")) return "cortante";
    if (k.includes("perf") || k.includes("pierc")) return "perfurante";
    if (k.includes("conc") || k.includes("contund") || k.includes("bludg")) return "concussao";
    if (k.includes("fog") || k.includes("ign") || k.includes("fire")) return "fogo";
    if (k.includes("fri") || k.includes("gel") || k.includes("cold")) return "frio";
    if (k.includes("elet") || k.includes("relamp") || k.includes("lightn")) return "eletrico";
    if (k.includes("acid")) return "acido";
    if (k.includes("trov") || k.includes("thund")) return "trovejante";
    if (k.includes("ven") || k.includes("pois")) return "veneno";
    if (k.includes("necr")) return "necrotico";
    if (k.includes("rad")) return "radiante";
    if (k.includes("psiq") || k.includes("psych")) return "psiquico";
    if (k.includes("energ") || k.includes("forc")) return "energia";
    return "cortante";
  }

  function getDamageTypeMeta(raw) {
    const id = normalizeDamageType(raw);
    return DAMAGE_TYPES.find((t) => t.id === id) || DAMAGE_TYPES[0];
  }

  function parseDefenseEntries(list) {
    const out = new Set();
    let allFlag = false;
    (Array.isArray(list) ? list : []).forEach((item) => {
      const k = norm(item);
      if (!k) return;
      if (k === "todos" || k === "all" || k.includes("todo dano") || k.includes("todos os danos")) {
        allFlag = true;
        return;
      }
      if (k.includes("fisic") || (k.includes("concuss") && k.includes("cort") && k.includes("perfur"))) {
        PHYSICAL_IDS.forEach((pid) => out.add(pid));
      }
      // Divide listas compostas em strings vindas do Bestiário (ex.: "Fogo, Frio; Concussão")
      k.split(/[,;]+/).forEach((part) => {
        const clean = part.trim();
        if (!clean) return;
        const matched = DAMAGE_TYPES.find((t) =>
          clean.includes(t.id) || clean.includes(norm(t.name)) ||
          (t.id === "concussao" && clean.includes("contund")) ||
          (t.id === "eletrico" && clean.includes("relamp")) ||
          (t.id === "energia" && clean.includes("forc"))
        );
        if (matched) out.add(matched.id);
      });
    });
    return { set: out, all: allFlag };
  }

  /* --------------------------------------------------------------------------
     2. RESOLUÇÃO DE DEFESAS DO PERFIL OU MONSTRO (ESPÉCIE + MANUAL + CONDIÇÕES)
     -------------------------------------------------------------------------- */
  function ensureManualDamageProfile(prof) {
    if (!prof || !prof.character) return { resistances: [], immunities: [], vulnerabilities: [] };
    if (!prof.character.damageProfile || typeof prof.character.damageProfile !== "object") {
      prof.character.damageProfile = { resistances: [], immunities: [], vulnerabilities: [] };
    }
    const dp = prof.character.damageProfile;
    ["resistances", "immunities", "vulnerabilities"].forEach((k) => {
      if (!Array.isArray(dp[k])) dp[k] = [];
    });
    return dp;
  }

  function getProfileDefenseSummary(prof) {
    const resSet = new Set();
    const immSet = new Set();
    const vulSet = new Set();
    const sources = [];

    if (!prof || !prof.character) {
      return {
        resistances: [], immunities: [], vulnerabilities: [],
        flags: { petrified: false, vulnerableAll: false, soaked: false, flammable: false },
        sources
      };
    }

    const ch = prof.character;
    const spApi = getSpecies();
    const manual = ensureManualDamageProfile(prof);

    // 1. Resistências da Espécie (40 Espécies)
    if (spApi && typeof spApi.getResistances === "function") {
      const spRes = spApi.getResistances(ch.speciesId, ch.subraceId) || [];
      const parsedSp = parseDefenseEntries(spRes);
      parsedSp.set.forEach((id) => resSet.add(id));
      if (spRes.length) sources.push(`Espécie: ${spRes.join(", ")}`);
    }

    // 2. Perfil manual salvo na ficha (magias ativas, Fúria, itens mágicos)
    parseDefenseEntries(manual.resistances).set.forEach((id) => resSet.add(id));
    parseDefenseEntries(manual.immunities).set.forEach((id) => immSet.add(id));
    parseDefenseEntries(manual.vulnerabilities).set.forEach((id) => vulSet.add(id));

    // 3. Condições 5.5e
    const conds = (ch.conditions || []).map(norm);
    const petrified = conds.includes("petrificado");
    if (petrified) {
      DAMAGE_TYPES.forEach((t) => resSet.add(t.id));
      immSet.add("veneno");
      sources.push("Petrificado: Resistência a todo dano + Imune a Veneno");
    }

    // 4. Condições Humanoides (Regras Adicionais)
    const humConds = (ch.humanoidConditions || []).map(norm);
    const vulnerableAll = humConds.includes("vulneravel");
    const soaked = humConds.includes("ensopado");
    const flammable = humConds.includes("inflamavel");

    if (vulnerableAll) {
      DAMAGE_TYPES.forEach((t) => vulSet.add(t.id));
      sources.push("Condição Vulnerável: dano dobrado (Resistência anula dobra)");
    }
    if (soaked) {
      vulSet.add("frio");
      vulSet.add("eletrico");
      resSet.add("fogo");
      sources.push("Ensopado: ×2 Frio/Elétrico • ½ Fogo");
    }
    if (flammable) {
      sources.push("Inflamável: Fogo/Elétrico/Radiante adiciona +1d6 Fogo e Queimando");
    }

    return {
      resistances: Array.from(resSet),
      immunities: Array.from(immSet),
      vulnerabilities: Array.from(vulSet),
      flags: { petrified, vulnerableAll, soaked, flammable },
      sources
    };
  }

  function getMonsterDefenseSummary(mon) {
    if (!mon) {
      return { resistances: [], immunities: [], vulnerabilities: [], flags: {}, sources: [] };
    }
    const r = parseDefenseEntries(mon.resistances);
    const im = parseDefenseEntries(mon.immunities);
    const v = parseDefenseEntries(mon.vulnerabilities);

    if (r.all) DAMAGE_TYPES.forEach((t) => r.set.add(t.id));
    if (im.all) DAMAGE_TYPES.forEach((t) => im.set.add(t.id));
    if (v.all) DAMAGE_TYPES.forEach((t) => v.set.add(t.id));

    return {
      resistances: Array.from(r.set),
      immunities: Array.from(im.set),
      vulnerabilities: Array.from(v.set),
      flags: {},
      sources: []
    };
  }

  /* --------------------------------------------------------------------------
     3. CÁLCULO PURO DE DANO (REUTILIZÁVEL NA FICHA E NA ARENA 2D)
     -------------------------------------------------------------------------- */
  function calculateDamage(rawAmount, damageType, defenseSummary, opts) {
    const o = opts || {};
    const raw = Math.max(0, Math.floor(Number(rawAmount) || 0));
    const meta = getDamageTypeMeta(damageType);
    const def = defenseSummary || { resistances: [], immunities: [], vulnerabilities: [], flags: {} };

    const hasImm = !o.ignoreImmunity && (def.immunities || []).includes(meta.id);
    const hasRes = !o.ignoreResistance && (def.resistances || []).includes(meta.id);
    const hasVul = !o.ignoreVulnerability && (def.vulnerabilities || []).includes(meta.id);

    const steps = [`Dano bruto: ${raw} (${meta.name})`];
    let afterDef = raw;
    let relation = "normal"; // normal | immune | resistant | vulnerable | canceled

    if (hasImm) {
      afterDef = 0;
      relation = "immune";
      steps.push(`Imunidade a ${meta.name} → 0`);
    } else if (hasRes && hasVul) {
      afterDef = raw;
      relation = "canceled";
      steps.push(`Resistência e Vulnerabilidade a ${meta.name} se anulam → ${raw}`);
    } else if (hasRes) {
      afterDef = Math.floor(raw / 2);
      relation = "resistant";
      steps.push(`Resistência a ${meta.name} (½) → ${afterDef}`);
    } else if (hasVul) {
      afterDef = raw * 2;
      relation = "vulnerable";
      steps.push(`Vulnerabilidade a ${meta.name} (×2) → ${afterDef}`);
    }

    const hpCur = Math.max(0, Math.floor(Number(o.hpCurrent) || 0));
    const hpMax = Math.max(1, Math.floor(Number(o.hpMax) || 1));
    const hpTemp = Math.max(0, Math.floor(Number(o.hpTemp) || 0));

    const tempAbsorbed = Math.min(hpTemp, afterDef);
    const remainingTemp = Math.max(0, hpTemp - tempAbsorbed);
    const hpLoss = Math.max(0, afterDef - tempAbsorbed);
    const nextHp = Math.max(0, hpCur - hpLoss);
    const overflow = Math.max(0, hpLoss - hpCur);

    if (tempAbsorbed > 0) {
      steps.push(`PV Temporário absorveu ${tempAbsorbed} (resta ${remainingTemp})`);
    }
    steps.push(`PV: ${hpCur} → ${nextHp}/${hpMax}`);

    // CD de Concentração na 5.5e: max(10, floor(dano/2)), teto 30
    const concentrationDC = afterDef > 0 ? Math.min(30, Math.max(10, Math.floor(afterDef / 2))) : 0;
    const becameBloodied = hpCur > Math.floor(hpMax / 2) && nextHp > 0 && nextHp <= Math.floor(hpMax / 2);
    const droppedToZero = hpCur > 0 && nextHp === 0;
    const instantDeathRisk = nextHp === 0 && overflow >= hpMax;

    const sideEffects = [];
    if (def.flags && def.flags.soaked && ["fogo", "frio", "eletrico"].includes(meta.id) && afterDef > 0) {
      sideEffects.push(meta.id === "fogo"
        ? "Ensopado encerra após reduzir este dano de Fogo."
        : "Ensopado dobrou o dano elemental (encerra após o golpe).");
    }
    if (def.flags && def.flags.flammable && ["fogo", "eletrico", "radiante"].includes(meta.id) && afterDef > 0) {
      sideEffects.push("Inflamável acionado! A criatura sofre +1d6 de Fogo e entra em Queimando.");
    }

    return {
      rawAmount: raw,
      damageTypeId: meta.id,
      damageTypeName: meta.name,
      damageTypeIcon: meta.icon,
      relation,
      finalDamage: afterDef,
      tempAbsorbed,
      remainingTemp,
      hpLoss,
      prevHp: hpCur,
      nextHp,
      hpMax,
      overflow,
      concentrationDC,
      becameBloodied,
      droppedToZero,
      instantDeathRisk,
      sideEffects,
      steps
    };
  }

  /* --------------------------------------------------------------------------
     4. APLICAÇÃO DIRETA NA FICHA & TESTE DE CONCENTRAÇÃO (TR CON)
     -------------------------------------------------------------------------- */
  function rollConcentrationSave(prof, dc) {
    const st = getStore();
    const prereq = getPrereq();
    const dice = getDice();
    const clsApi = getClasses();
    if (!prof || !prof.character) return null;

    const ch = prof.character;
    const targetDC = Math.max(10, Math.min(30, parseInt(dc, 10) || 10));
    const eff = prereq && typeof prereq.getEffectiveAttributes === "function"
      ? prereq.getEffectiveAttributes(prof)
      : { mods: { CON: 0 }, bp: 2 };
    const conMod = Number(eff.mods && eff.mods.CON) || 0;
    const bp = Number(eff.bp) || 2;

    const firstClassDef = (clsApi && ch.classes && ch.classes[0]) ? clsApi.getClassById(ch.classes[0].classId) : null;
    const saveProfs = (Array.isArray(ch.saveProfs) && ch.saveProfs.length)
      ? ch.saveProfs
      : ((firstClassDef && Array.isArray(firstClassDef.saves)) ? firstClassDef.saves : []);
    const isProf = saveProfs.includes("CON");
    const exhPen = Math.max(0, Math.min(6, Number(ch.exhaustion) || 0)) * -2;

    const hasWarCaster = prereq && typeof prereq.hasFeat === "function" &&
      (prereq.hasFeat(prof, "conjurador_de_guerra") || prereq.hasFeat(prof, "Conjurador de Guerra"));
    const bonus = conMod + (isProf ? bp : 0) + exhPen;

    const spellName = (prof.spells && prof.spells.concentration) || "Magia";
    let total = 0;
    let d20Text = "";
    if (dice && typeof dice.rollD20 === "function") {
      const res = dice.rollD20({
        mode: hasWarCaster ? "adv" : "normal",
        bonus,
        label: `Concentração (${spellName}) • CD ${targetDC}`,
        source: "Calculadora de Dano",
        triggerBrutalCrit: false,
        silentToast: true
      });
      total = Number(res.total) || 0;
      d20Text = res.breakdown || "";
    } else {
      const r = st && typeof st.rollDie === "function" ? st.rollDie(20) : (Math.floor(Math.random() * 20) + 1);
      total = r + bonus;
      d20Text = `[${r}] ${bonus >= 0 ? "+" : ""}${bonus}`;
    }

    const passed = total >= targetDC;
    if (!passed && prof.spells) {
      prof.spells.concentration = null;
      if (st) {
        st.save("damage:concentration-lost");
        st.emit("spells:changed", { profileId: prof.id });
      }
    }

    playSfx(passed ? "unlock" : "jam");
    toast(
      passed
        ? `🧠 <strong>Concentração mantida</strong> em ${esc(spellName)}! TR CON <strong>${total}</strong> vs CD ${targetDC} <small>(${esc(d20Text)})</small>`
        : `💥 <strong>Concentração perdida</strong> em ${esc(spellName)}! TR CON <strong>${total}</strong> vs CD ${targetDC} <small>(${esc(d20Text)})</small>`,
      5000
    );

    return { passed, total, dc: targetDC, spellName, breakdown: d20Text, hasWarCaster };
  }

  function applyDamageToProfile(prof, rawAmount, damageType, opts) {
    const st = getStore();
    const dice = getDice();
    const sh = getShell();
    if (!prof || !prof.character) return null;

    const ch = prof.character;
    if (st && typeof st.syncCharacterCompatibility === "function") st.syncCharacterCompatibility(prof);

    const def = getProfileDefenseSummary(prof);
    const res = calculateDamage(rawAmount, damageType, def, Object.assign({
      hpCurrent: ch.hpCurrent,
      hpMax: ch.hpMax,
      hpTemp: ch.hpTemp
    }, opts || {}));

    ch.hpTemp = res.remainingTemp;
    ch.hpCurrent = res.nextHp;
    if (ch.vitals) {
      ch.vitals.hpTemp = ch.hpTemp;
      ch.vitals.hpCurrent = ch.hpCurrent;
    }

    // Efeitos automáticos de Ensopado / Inflamável (quando ativos)
    if (res.finalDamage > 0 && Array.isArray(ch.humanoidConditions)) {
      if (def.flags.soaked && ["fogo", "frio", "eletrico"].includes(res.damageTypeId)) {
        ch.humanoidConditions = ch.humanoidConditions.filter((c) => norm(c) !== "ensopado");
      }
      if (def.flags.flammable && ["fogo", "eletrico", "radiante"].includes(res.damageTypeId)) {
        ch.humanoidConditions = ch.humanoidConditions.filter((c) => norm(c) !== "inflamavel");
        if (!ch.humanoidConditions.some((c) => norm(c) === "queimando")) {
          ch.humanoidConditions.push("Queimando");
        }
      }
    }

    const activeConc = (prof.spells && prof.spells.concentration) || null;
    if (res.nextHp === 0 && prof.spells && prof.spells.concentration) {
      prof.spells.concentration = null;
    }

    if (st) {
      st.syncCharacterCompatibility(prof);
      st.save("damage:applied");
      st.notifyVitalsRecalc(prof, "damage:applied");
    }

    if (dice && typeof dice.recordExternalRoll === "function") {
      dice.recordExternalRoll({
        label: `Dano Recebido (${res.damageTypeName})`,
        source: ch.name || "Ficha",
        expression: `${res.rawAmount} ${res.damageTypeName}`,
        total: `−${res.finalDamage} PV`,
        breakdown: res.steps.join(" • "),
        damageType: res.damageTypeId
      });
    }

    playSfx(res.finalDamage === 0 ? "click" : (res.droppedToZero ? "jam" : "hit"));
    if (sh) sh.renderHeaderAndChrome();

    return Object.assign({}, res, {
      activeConcentration: res.nextHp > 0 ? activeConc : null,
      lostConcentrationOnZero: Boolean(res.nextHp === 0 && activeConc)
    });
  }

  /* --------------------------------------------------------------------------
     5. MODAL INTERATIVO DA CALCULADORA INTELIGENTE DE DANO
     -------------------------------------------------------------------------- */
  function openDamageCalculatorModal(prof, opts) {
    const st = getStore();
    const sh = getShell();
    const targetProf = prof || (st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null);
    if (!targetProf || !targetProf.character || !sh) {
      toast("⚠️ Selecione um personagem primeiro.");
      return;
    }

    const o = opts || {};
    const modalState = {
      amount: Math.max(1, parseInt(o.initialAmount, 10) || 10),
      damageType: normalizeDamageType(o.initialType || "cortante"),
      ignoreResistance: false,
      ignoreImmunity: false,
      lastApplied: null,
      concResult: null
    };

    const renderModal = (body) => {
      if (!body) return;
      const ch = targetProf.character;
      const def = getProfileDefenseSummary(targetProf);
      const manual = ensureManualDamageProfile(targetProf);
      const preview = calculateDamage(modalState.amount, modalState.damageType, def, {
        hpCurrent: ch.hpCurrent,
        hpMax: ch.hpMax,
        hpTemp: ch.hpTemp,
        ignoreResistance: modalState.ignoreResistance,
        ignoreImmunity: modalState.ignoreImmunity
      });
      const activeConc = (targetProf.spells && targetProf.spells.concentration) || null;

      const relBadge = preview.relation === "immune"
        ? `<span class="badge badge-steel">⛔ IMUNE (0)</span>`
        : (preview.relation === "resistant"
          ? `<span class="badge badge-emerald">🛡️ RESISTENTE (½)</span>`
          : (preview.relation === "vulnerable"
            ? `<span class="badge badge-wax">⚠️ VULNERÁVEL (×2)</span>`
            : (preview.relation === "canceled"
              ? `<span class="badge badge-gold">⚖️ Resist. + Vuln. (Normal)</span>`
              : `<span class="badge badge-ink">Dano Normal</span>`)));

      body.innerHTML = `
        <div class="no-glossary" style="display:flex; flex-direction:column; gap:0.65rem;">
          <!-- VALOR DO DANO COM CONTROLES TÁTEIS -->
          <div class="parchment-box">
            <div class="box-header" style="margin-bottom:0.35rem;">
              <strong>🩸 Valor do Dano Bruto</strong>
              <span class="badge badge-ink">PV Atual: ${ch.hpCurrent}/${ch.hpMax}${ch.hpTemp > 0 ? ` (+${ch.hpTemp} Temp)` : ""}</span>
            </div>
            <div class="inline-controls wrap" style="justify-content:center; gap:0.35rem;">
              <button type="button" class="btn btn-ink btn-sm" data-dc-delta="-10">−10</button>
              <button type="button" class="btn btn-ink btn-sm" data-dc-delta="-5">−5</button>
              <button type="button" class="btn btn-ink btn-sm" data-dc-delta="-1">−1</button>
              <input type="number" id="dc-raw-amount" min="0" value="${modalState.amount}" style="width:82px; text-align:center; font-weight:800; font-size:1.05rem;">
              <button type="button" class="btn btn-ink btn-sm" data-dc-delta="1">+1</button>
              <button type="button" class="btn btn-ink btn-sm" data-dc-delta="5">+5</button>
              <button type="button" class="btn btn-ink btn-sm" data-dc-delta="10">+10</button>
            </div>
          </div>

          <!-- GRADE DOS 13 TIPOS DE DANO (DESTACANDO DEFESAS DO PERSONAGEM) -->
          <div class="parchment-box">
            <div class="box-header" style="margin-bottom:0.35rem;">
              <strong>🎯 Tipo de Dano (13 Oficiais 5.5e)</strong>
              ${relBadge}
            </div>
            <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(112px, 1fr)); gap:0.32rem;">
              ${DAMAGE_TYPES.map((t) => {
                const isSel = modalState.damageType === t.id;
                const isImm = def.immunities.includes(t.id);
                const isRes = def.resistances.includes(t.id);
                const isVul = def.vulnerabilities.includes(t.id);
                const tag = isImm ? " ⛔" : (isRes && isVul ? " ⚖️" : (isRes ? " 🛡️" : (isVul ? " ⚠️" : "")));
                return `
                  <button type="button" class="btn btn-sm ${isSel ? "btn-wax" : "btn-ink"}" data-dc-type="${t.id}" style="justify-content:flex-start; padding:0.36rem 0.45rem;">
                    <span>${t.icon} ${esc(t.name.replace(" (Força)", ""))}${tag}</span>
                  </button>`;
              }).join("")}
            </div>
            <div class="tactical-checks" style="margin-top:0.45rem;">
              <label class="check-pill" for="dc-ign-res">
                <input type="checkbox" id="dc-ign-res" ${modalState.ignoreResistance ? "checked" : ""}>
                <span>Ignorar Resistência</span>
              </label>
              <label class="check-pill" for="dc-ign-imm">
                <input type="checkbox" id="dc-ign-imm" ${modalState.ignoreImmunity ? "checked" : ""}>
                <span>Ignorar Imunidade</span>
              </label>
            </div>
          </div>

          <!-- PRÉVIA EXATA DO RESULTADO & ALERTA DE CONCENTRAÇÃO -->
          <div class="parchment-box" style="border:2px solid var(--wax); background:rgba(143,29,36,0.06);">
            <div class="box-header" style="margin-bottom:0.25rem;">
              <strong>📊 Prévia: −${preview.finalDamage} PV ${preview.tempAbsorbed > 0 ? `(Temp −${preview.tempAbsorbed} • Vida −${preview.hpLoss})` : ""}</strong>
              <span class="badge ${preview.nextHp === 0 ? "badge-wax" : "badge-emerald"}">${preview.prevHp} → ${preview.nextHp}/${preview.hpMax}</span>
            </div>
            <div class="muted-note" style="font-size:0.78rem;">${esc(preview.steps.join(" • "))}</div>
            ${activeConc && preview.finalDamage > 0 ? `
              <div style="margin-top:0.4rem; padding:0.4rem 0.55rem; border-radius:6px; background:rgba(90,36,122,0.12); border:1px solid var(--arcane); font-size:0.8rem;">
                🧠 <strong>Concentração ativa em ${esc(activeConc)}:</strong> exigirá <strong>TR de Constituição CD ${preview.concentrationDC}</strong>!
              </div>` : ""}
            ${preview.becameBloodied ? `<div class="muted-note" style="color:var(--wax-dark); font-weight:700; margin-top:0.3rem;">🩸 Entrará em Ensanguentado (≤50% PV)!</div>` : ""}
            ${preview.instantDeathRisk ? `<div class="muted-note" style="color:var(--wax-dark); font-weight:800; margin-top:0.3rem;">💀 ALERTA DE DANO MASSIVO! Sobra (${preview.overflow}) ≥ PV Máx (${preview.hpMax})!</div>` : ""}
            ${preview.sideEffects.map((se) => `<div class="muted-note" style="margin-top:0.25rem;">⚡ ${esc(se)}</div>`).join("")}

            <div class="inline-controls wrap" style="margin-top:0.55rem; justify-content:flex-end;">
              <button type="button" id="btn-dc-apply" class="btn btn-wax">🩸 Aplicar −${preview.finalDamage} PV (${esc(preview.damageTypeName)})</button>
            </div>
          </div>

          <!-- ALERTA PÓS-DANO PARA ROLAR CONCENTRAÇÃO EM 1 CLIQUE -->
          ${modalState.lastApplied && modalState.lastApplied.activeConcentration && modalState.lastApplied.finalDamage > 0 ? `
            <div class="parchment-box" style="border:2px solid var(--arcane); background:rgba(90,36,122,0.1);">
              <div class="box-header" style="margin-bottom:0.3rem;">
                <strong>🧠 Teste de Concentração Pendente</strong>
                <span class="badge badge-arcane">CD ${modalState.lastApplied.concentrationDC}</span>
              </div>
              <p style="font-size:0.82rem; margin:0 0 0.45rem;">
                Dano sofrido: <strong>${modalState.lastApplied.finalDamage}</strong> • Magia: <strong>${esc(modalState.lastApplied.activeConcentration)}</strong>.
              </p>
              <div class="inline-controls wrap">
                <button type="button" id="btn-dc-roll-conc" class="btn btn-arcane btn-sm">🎲 Rolar TR CON (CD ${modalState.lastApplied.concentrationDC})</button>
                <button type="button" id="btn-dc-drop-conc" class="btn btn-ink btn-sm">✕ Perder Concentração</button>
              </div>
              ${modalState.concResult ? `
                <div style="margin-top:0.4rem; font-size:0.82rem; font-weight:700; color:${modalState.concResult.passed ? "var(--emerald-dark)" : "var(--wax-dark)"};">
                  ${modalState.concResult.passed ? "✅ Mantida!" : "❌ Perdida!"} TR CON = ${modalState.concResult.total} (${esc(modalState.concResult.breakdown)})
                </div>` : ""}
            </div>` : ""}

          <!-- EDITOR RÁPIDO DE RESISTÊNCIAS, IMUNIDADES & VULNERABILIDADES -->
          <details class="parchment-box">
            <summary style="cursor:pointer; font-weight:700; font-size:0.82rem;">🛡️ Gerenciar Resistências, Imunidades &amp; Vulnerabilidades (${def.resistances.length}R / ${def.immunities.length}I / ${def.vulnerabilities.length}V)</summary>
            <div style="margin-top:0.5rem;">
              ${def.sources.length ? `<div class="muted-note" style="font-size:0.75rem; margin-bottom:0.4rem;"><strong>Automático:</strong> ${esc(def.sources.join(" • "))}</div>` : ""}
              <div class="inline-controls wrap" style="margin-bottom:0.45rem;">
                <button type="button" id="btn-dc-fury-phys" class="btn btn-gold btn-sm">🔥 Alternar Resist. Física (Fúria)</button>
                <button type="button" id="btn-dc-clear-def" class="btn btn-ink btn-sm">Limpar Manuais</button>
              </div>
              <div style="display:flex; flex-direction:column; gap:0.25rem; max-height:210px; overflow-y:auto;">
                ${DAMAGE_TYPES.map((t) => {
                  const isR = manual.resistances.includes(t.id);
                  const isI = manual.immunities.includes(t.id);
                  const isV = manual.vulnerabilities.includes(t.id);
                  return `
                    <div class="vault-item" style="margin:0; padding:0.28rem 0.45rem;">
                      <span style="font-size:0.79rem;"><strong>${t.icon} ${esc(t.name)}</strong></span>
                      <div class="inline-controls">
                        <button type="button" class="btn btn-sm ${isR ? "btn-emerald" : "btn-ink"}" data-dc-def="resistances:${t.id}" title="Resistência (½)">R</button>
                        <button type="button" class="btn btn-sm ${isI ? "btn-steel" : "btn-ink"}" data-dc-def="immunities:${t.id}" title="Imunidade (0)">I</button>
                        <button type="button" class="btn btn-sm ${isV ? "btn-wax" : "btn-ink"}" data-dc-def="vulnerabilities:${t.id}" title="Vulnerabilidade (×2)">V</button>
                      </div>
                    </div>`;
                }).join("")}
              </div>
            </div>
          </details>
        </div>
      `;

      const rawInp = body.querySelector("#dc-raw-amount");
      rawInp.onchange = () => { modalState.amount = Math.max(0, parseInt(rawInp.value, 10) || 0); renderModal(body); };
      body.querySelectorAll("[data-dc-delta]").forEach((btn) => {
        btn.onclick = () => {
          modalState.amount = Math.max(0, modalState.amount + (parseInt(btn.dataset.dcDelta, 10) || 0));
          playSfx("click");
          renderModal(body);
        };
      });

      body.querySelectorAll("[data-dc-type]").forEach((btn) => {
        btn.onclick = () => {
          modalState.damageType = btn.dataset.dcType;
          playSfx("click");
          renderModal(body);
        };
      });

      body.querySelector("#dc-ign-res").onchange = (e) => { modalState.ignoreResistance = e.target.checked; renderModal(body); };
      body.querySelector("#dc-ign-imm").onchange = (e) => { modalState.ignoreImmunity = e.target.checked; renderModal(body); };

      body.querySelector("#btn-dc-apply").onclick = () => {
        const applied = applyDamageToProfile(targetProf, modalState.amount, modalState.damageType, {
          ignoreResistance: modalState.ignoreResistance,
          ignoreImmunity: modalState.ignoreImmunity
        });
        if (!applied) return;
        modalState.lastApplied = applied;
        modalState.concResult = null;

        toast(
          `🩸 <strong>${esc(ch.name)}</strong> sofreu <strong>${applied.finalDamage}</strong> (${esc(applied.damageTypeName)}) → PV <strong>${applied.nextHp}/${applied.hpMax}</strong>` +
          (applied.activeConcentration && applied.finalDamage > 0 ? ` • 🧠 <strong>Concentração CD ${applied.concentrationDC}!</strong>` : ""),
          4800
        );

        if (typeof o.onApplied === "function") o.onApplied(applied);
        if (sh) sh.renderAll();

        // Mantém o modal aberto se houver teste de Concentração pendente; caso contrário, fecha
        if (applied.activeConcentration && applied.finalDamage > 0) {
          renderModal(body);
        } else {
          sh.closeDialog();
        }
      };

      const bRollConc = body.querySelector("#btn-dc-roll-conc");
      if (bRollConc && modalState.lastApplied) {
        bRollConc.onclick = () => {
          modalState.concResult = rollConcentrationSave(targetProf, modalState.lastApplied.concentrationDC);
          if (sh) sh.renderAll();
          renderModal(body);
        };
      }

      const bDropConc = body.querySelector("#btn-dc-drop-conc");
      if (bDropConc) {
        bDropConc.onclick = () => {
          if (targetProf.spells) targetProf.spells.concentration = null;
          if (st) { st.save("damage:concentration-dropped"); st.emit("spells:changed", { profileId: targetProf.id }); }
          modalState.lastApplied.activeConcentration = null;
          playSfx("click");
          toast("🧠 Concentração encerrada.");
          if (sh) sh.renderAll();
          sh.closeDialog();
        };
      }

      const bFury = body.querySelector("#btn-dc-fury-phys");
      if (bFury) {
        bFury.onclick = () => {
          const hasAllPhys = PHYSICAL_IDS.every((id) => manual.resistances.includes(id));
          if (hasAllPhys) {
            manual.resistances = manual.resistances.filter((id) => !PHYSICAL_IDS.includes(id));
          } else {
            PHYSICAL_IDS.forEach((id) => { if (!manual.resistances.includes(id)) manual.resistances.push(id); });
          }
          if (st) st.save("damage:profile-updated");
          playSfx("click");
          renderModal(body);
        };
      }

      const bClrDef = body.querySelector("#btn-dc-clear-def");
      if (bClrDef) {
        bClrDef.onclick = () => {
          manual.resistances = [];
          manual.immunities = [];
          manual.vulnerabilities = [];
          if (st) st.save("damage:profile-cleared");
          playSfx("click");
          renderModal(body);
        };
      }

      body.querySelectorAll("[data-dc-def]").forEach((btn) => {
        btn.onclick = () => {
          const [bucket, tid] = btn.dataset.dcDef.split(":");
          if (!Array.isArray(manual[bucket])) manual[bucket] = [];
          if (manual[bucket].includes(tid)) manual[bucket] = manual[bucket].filter((x) => x !== tid);
          else manual[bucket].push(tid);
          if (st) st.save("damage:profile-updated");
          playSfx("click");
          renderModal(body);
        };
      });
    };

    const body = sh.openDialog("🩸 Calculadora Inteligente de Dano (5.5e)", "", "modal-md");
    renderModal(body);
  }

  global.LIVRO_ALMA_DAMAGE = {
    DAMAGE_TYPES,
    PHYSICAL_IDS,
    normalizeDamageType,
    getDamageTypeMeta,
    getProfileDefenseSummary,
    getMonsterDefenseSummary,
    calculateDamage,
    applyDamageToProfile,
    rollConcentrationSave,
    openDamageCalculatorModal
  };
})(window);
