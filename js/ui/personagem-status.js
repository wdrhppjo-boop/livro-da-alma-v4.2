/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 3, ENTREGA 3.1: FICHA — STATUS & COMBATE
   Arquivo: js/ui/personagem-status.js
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/prereq-engine.js (LIVRO_ALMA_PREREQ)
     - js/core/time-engine.js (LIVRO_ALMA_TIME)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
     - data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
     - data/talentos/registro-talentos.js (LIVRO_ALMA_TALENTOS)
     - data/armas/registro.js (GRIMORIO_ARMAS)
     - data/oficina/materiais.js (GRIMORIO_MATERIAIS)
     - data/oficina/modificacoes.js (GRIMORIO_MODS)
     - data/titulos/registro-titulos.js (LIVRO_ALMA_TITULOS)
     - data/codex/regras-adicionais.js (LIVRO_ALMA_REGRAS_ADICIONAIS)
   Novidades & Correções v4.3:
     - Sincronização total dos vitais entre campos raiz e `ch.vitals`
     - Padronização da perícia `adestrar_animais` (compatível com origens/espécies)
     - Automação visual e mecânica das 40 Espécies:
         * Modos de deslocamento: Caminhada, Voo (com alerta de bloqueio por
           Armadura Média/Pesada), Natação e Escalada
         * Toggles interativos contextuais: Casco Defensivo (Tortuga +4 CA / 0 m),
           Morfismo (Morfos +1 CA ou +3 m), Agilidade Felina (Tabaxi ×2 desl.)
           e Posturas do Lutador
         * Armas naturais raciais (Garras, Cascos, Chifres, Mordida, Aríete,
           Presas) integradas ao Ataque Desarmado + Monge/Lutador/Talentos
         * Iniciativa unificada via `prereq.computeInitiative()` (incl. Laparlonj)
         * Pools de recursos unificados: Classe + Espécie + Talentos + Títulos
     - Regras Adicionais da Campanha:
         * Alerta de 50% PV (Ensanguentado / Vulnerável)
         * 11 Condições Humanoides Opcionais (quando ativas na campanha),
           com recálculo imediato de deslocamento (Manco / Perna Inutilizada)
         * Modal & Rolador rápido de Críticos Brutais (5 Neutros + 13 Tabelas d100)
           quando habilitado pelo Mestre (ou automático ao tirar Crítico!)
   ============================================================================ */

(function (global) {
  "use strict";

  const ATTR_KEYS = ["FOR", "DES", "CON", "INT", "SAB", "CAR"];
  const ATTR_LABELS = {
    FOR: "Força", DES: "Destreza", CON: "Constituição",
    INT: "Inteligência", SAB: "Sabedoria", CAR: "Carisma"
  };

  const DEFAULT_SKILLS = [
    { id: "acrobacia",       name: "Acrobacia",        attr: "DES" },
    { id: "adestrar_animais",name: "Adestrar Animais", attr: "SAB" },
    { id: "arcanismo",       name: "Arcanismo",        attr: "INT" },
    { id: "atletismo",       name: "Atletismo",        attr: "FOR" },
    { id: "atuacao",         name: "Atuação",          attr: "CAR" },
    { id: "enganacao",       name: "Enganação",        attr: "CAR" },
    { id: "furtividade",     name: "Furtividade",      attr: "DES" },
    { id: "historia",        name: "História",         attr: "INT" },
    { id: "intimidacao",     name: "Intimidação",      attr: "CAR" },
    { id: "intuicao",        name: "Intuição",         attr: "SAB" },
    { id: "investigacao",    name: "Investigação",     attr: "INT" },
    { id: "medicina",        name: "Medicina",         attr: "SAB" },
    { id: "natureza",        name: "Natureza",         attr: "INT" },
    { id: "percepcao",       name: "Percepção",        attr: "SAB" },
    { id: "persuasao",       name: "Persuasão",        attr: "CAR" },
    { id: "prestidigitacao", name: "Prestidigitação",  attr: "DES" },
    { id: "religiao",        name: "Religião",         attr: "INT" },
    { id: "sobrevivencia",   name: "Sobrevivência",    attr: "SAB" }
  ];

  const CONDITIONS_55E = [
    { id: "agarrado",     name: "Agarrado",     hint: "Deslocamento 0; Desvantagem contra outros alvos." },
    { id: "amedrontado",  name: "Amedrontado",  hint: "Desvantagem em testes e ataques enquanto vê a fonte; não se aproxima." },
    { id: "atordoado",    name: "Atordoado",    hint: "Incapacitado; falha automática em TR FOR/DES; ataques contra têm Vantagem." },
    { id: "caido",        name: "Caído",        hint: "Levantar custa metade do desl.; ataques a 1,5 m têm Vantagem, à distância Desvantagem." },
    { id: "cego",         name: "Cego",         hint: "Falha em testes visuais; seus ataques têm Desvantagem; inimigos têm Vantagem." },
    { id: "enfeiticado",  name: "Enfeitiçado",  hint: "Não pode atacar o encantador; encantador tem Vantagem social." },
    { id: "envenenado",   name: "Envenenado",   hint: "Desvantagem em jogadas de ataque e testes de habilidade." },
    { id: "impedido",     name: "Impedido",     hint: "Deslocamento 0; ataques contra têm Vantagem; seus ataques e TR DES têm Desvantagem." },
    { id: "incapacitado", name: "Incapacitado", hint: "Sem Ações, Ações Bônus ou Reações; quebra Concentração; Desvantagem na Iniciativa." },
    { id: "inconsciente", name: "Inconsciente", hint: "Incapacitado e Caído; acertos a 1,5 m são Críticos automáticos." },
    { id: "invisivel",    name: "Invisível",    hint: "Vantagem na Iniciativa e ataques; ataques contra você têm Desvantagem." },
    { id: "paralisado",   name: "Paralisado",   hint: "Incapacitado; falha automática TR FOR/DES; acertos a 1,5 m são Críticos!" },
    { id: "petrificado",  name: "Petrificado",  hint: "Transformado em pedra; Resistência a todo dano; imune a veneno." },
    { id: "surdo",        name: "Surdo",        hint: "Falha automaticamente em testes que dependam de audição." }
  ];

  let rollMode = "normal"; // normal | adv | dis
  const rollLogs = [];

  /* --------------------------------------------------------------------------
     1. ACESSORES SEGUROS & UTILITÁRIOS CSPRNG
     -------------------------------------------------------------------------- */
  function getStore()      { return global.LIVRO_ALMA_STORE || null; }
  function getPrereq()     { return global.LIVRO_ALMA_PREREQ || null; }
  function getShell()      { return global.LIVRO_ALMA_SHELL || null; }
  function getClasses()    { return global.LIVRO_ALMA_CLASSES || null; }
  function getSpecies()    { return global.LIVRO_ALMA_ESPECIES || null; }
  function getFeats()      { return global.LIVRO_ALMA_TALENTOS || null; }
  function getArmas()      { return global.GRIMORIO_ARMAS || null; }
  function getMats()       { return global.GRIMORIO_MATERIAIS || null; }
  function getMods()       { return global.GRIMORIO_MODS || global.GRIMORIO_MODIFICACOES || null; }
  function getTitles()     { return global.LIVRO_ALMA_TITULOS || null; }
  function getExtraRules() { return global.LIVRO_ALMA_REGRAS_ADICIONAIS || global.LIVRO_ALMA_REGRAS_CAMPANHA || null; }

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

  function playSfx(name) {
    const sh = getShell();
    if (sh && typeof sh.playSfx === "function") sh.playSfx(name);
  }

  function toast(html, ms) {
    const sh = getShell();
    if (sh && typeof sh.toast === "function") sh.toast(html, ms);
  }

  function rollDie(sides) {
    const s = Math.max(2, parseInt(sides, 10) || 20);
    const st = getStore();
    if (st && typeof st.rollDie === "function") return st.rollDie(s);
    if (global.GRIMORIO_RNG && typeof global.GRIMORIO_RNG.rollDie === "function") return global.GRIMORIO_RNG.rollDie(s);
    return Math.floor(Math.random() * s) + 1;
  }

  function rollD20WithMode(mode) {
    const r1 = rollDie(20);
    if (mode === "adv") {
      const r2 = rollDie(20);
      return { chosen: Math.max(r1, r2), rolls: [r1, r2], tag: "Vant." };
    }
    if (mode === "dis") {
      const r2 = rollDie(20);
      return { chosen: Math.min(r1, r2), rolls: [r1, r2], tag: "Desv." };
    }
    return { chosen: r1, rolls: [r1], tag: "" };
  }

  function rollDiceExpression(expr, doubleDice) {
    const cleaned = String(expr || "1d4").trim().toLowerCase();
    const match = cleaned.match(/^(\d+)\s*d\s*(\d+)$/);
    if (!match) {
      const flat = parseInt(cleaned, 10);
      return { total: Number.isFinite(flat) ? flat : 1, rolls: [Number.isFinite(flat) ? flat : 1], diceText: cleaned };
    }
    const count = Math.max(1, parseInt(match[1], 10)) * (doubleDice ? 2 : 1);
    const sides = Math.max(2, parseInt(match[2], 10));
    const rolls = [];
    let total = 0;
    for (let i = 0; i < count; i++) {
      const r = rollDie(sides);
      rolls.push(r);
      total += r;
    }
    return { total, rolls, diceText: `${count}d${sides}` };
  }

  function pushLog(html, cls) {
    rollLogs.unshift({
      time: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
      html,
      cls: cls || ""
    });
    if (rollLogs.length > 35) rollLogs.length = 35;
  }

  function normalizeSkillId(sid) {
    const k = norm(sid);
    if (k === "adestrar" || k === "lidar_com_animais") return "adestrar_animais";
    return k;
  }

  /* --------------------------------------------------------------------------
     2. MODAL DE CRÍTICOS BRUTAIS (5 NEUTROS + 13 TABELAS d100)
     -------------------------------------------------------------------------- */
  function openBrutalCritModal(defaultDmgType, attackLabel) {
    const sh = getShell();
    const extra = getExtraRules();
    if (!sh || !extra || typeof extra.rollBrutalCrit !== "function") {
      toast("⚠️ Módulo de Críticos Brutais não carregado.");
      return;
    }

    const types = extra.BRUTAL_CRIT_DAMAGE_TYPES || [];
    const neutrals = extra.NEUTRAL_CRIT_EFFECTS || [];
    let selectedType = extra.resolveDamageTypeKey(defaultDmgType || "cortante");
    let lastResult = null;

    const renderModal = () => {
      const body = sh.openDialog(`💥 Crítico Brutal${attackLabel ? ` — ${attackLabel}` : ""}`, `
        <div class="no-glossary">
          <p class="muted-note" style="margin-bottom:0.5rem;">Em um Acerto Crítico (20 natural), após dobrar os dados de dano, escolha <strong>1 Efeito Neutro</strong> garantido OU role <strong>1d100</strong> na tabela do tipo de dano!</p>

          <div class="parchment-box" style="margin-bottom:0.6rem;">
            <div class="box-header" style="margin-bottom:0.35rem;">
              <strong>🎲 Rolar Tabela d100 (13 Tipos de Dano)</strong>
              <span class="badge badge-wax">Triplo 20 = 0 PV!</span>
            </div>
            <div class="inline-controls wrap">
              <select id="bc-dmg-type" name="brutalCritDmgType" style="flex:1;">
                ${types.map((t) => `<option value="${esc(t.id)}" ${t.id === selectedType ? "selected" : ""}>${t.icon} ${esc(t.name)} (${esc(t.group)})</option>`).join("")}
              </select>
              <button type="button" id="btn-bc-roll" class="btn btn-wax">🎲 Rolar 1d100</button>
            </div>

            ${lastResult ? `
              <div class="feature-card" style="margin-top:0.55rem; border-left-color:var(--wax); background:rgba(143,29,36,0.08);">
                <div class="box-header" style="margin-bottom:0.15rem;">
                  <strong>${lastResult.damageTypeIcon} ${esc(lastResult.title)}</strong>
                  <span class="badge badge-gold">d100 = ${lastResult.roll} (${esc(lastResult.range)})</span>
                </div>
                <p style="margin:0; font-size:0.86rem;">${esc(lastResult.effect)}</p>
                ${lastResult.conditionObj ? `<div class="muted-note" style="margin-top:0.25rem;">🩸 Condição associada: <strong>${lastResult.conditionObj.icon} ${esc(lastResult.conditionObj.name)}</strong></div>` : ""}
              </div>` : ""}
          </div>

          <div class="parchment-box">
            <div class="box-header" style="margin-bottom:0.3rem;">
              <strong>⚔️ Ou escolha 1 Efeito Crítico Neutro (sem rolar d100)</strong>
            </div>
            <div style="display:flex; flex-direction:column; gap:0.3rem;">
              ${neutrals.map((n) => `
                <button type="button" class="vault-item" style="cursor:pointer; text-align:left; margin:0;" data-pick-neutral="${esc(n.id)}">
                  <div>
                    <strong>${esc(n.name)}</strong>
                    <div class="muted-note" style="font-size:0.78rem;">${esc(n.summary)}</div>
                  </div>
                  <span class="badge badge-emerald">Aplicar</span>
                </button>`).join("")}
            </div>
          </div>
        </div>
      `, "modal-md");

      if (!body) return;
      const sel = body.querySelector("#bc-dmg-type");
      if (sel) sel.onchange = (e) => { selectedType = e.target.value; };
      body.querySelector("#btn-bc-roll").onclick = () => {
        lastResult = extra.rollBrutalCrit(selectedType);
        playSfx("crit");
        pushLog(
          `💥 <strong>Crítico Brutal (${esc(lastResult.damageTypeName)} • d100=${lastResult.roll}):</strong> <strong>${esc(lastResult.title)}</strong> — ${esc(lastResult.effect)}`,
          "log-warn"
        );
        renderModal();
      };
      body.querySelectorAll("[data-pick-neutral]").forEach((btn) => {
        btn.onclick = () => {
          const picked = neutrals.find((x) => x.id === btn.dataset.pickNeutral);
          if (!picked) return;
          playSfx("crit");
          pushLog(`💥 <strong>Crítico Neutro (${esc(picked.name)}):</strong> ${esc(picked.summary)}`, "log-hit");
          toast(`💥 Crítico Neutro: <strong>${esc(picked.name)}</strong>!`);
          sh.closeDialog();
        };
      });
    };

    renderModal();
  }

  /* --------------------------------------------------------------------------
     3. CÁLCULOS REATIVOS (ATRIBUTOS, CA, DESLOCAMENTO, ARMAS & RECURSOS)
     -------------------------------------------------------------------------- */
  function getClassLevel(prof, classId) {
    const list = (prof && prof.character && Array.isArray(prof.character.classes)) ? prof.character.classes : [];
    return list
      .filter((c) => c && norm(c.classId) === norm(classId))
      .reduce((acc, c) => acc + Math.max(0, parseInt(c.level, 10) || 0), 0);
  }

  function getTotalLevel(prof) {
    const st = getStore();
    if (st && typeof st.getProfileTotalLevel === "function") return st.getProfileTotalLevel(prof);
    const list = (prof && prof.character && Array.isArray(prof.character.classes)) ? prof.character.classes : [];
    return Math.max(1, Math.min(20, list.reduce((a, c) => a + (parseInt(c && c.level, 10) || 0), 0) || 1));
  }

  function getEffectiveAttrs(prof) {
    const prereq = getPrereq();
    if (prereq && typeof prereq.getEffectiveAttributes === "function") {
      const res = prereq.getEffectiveAttributes(prof);
      if (res && res.finals) return res.finals;
    }
    const ch = prof.character || {};
    return ch.finalAttrs || ch.baseAttrs || { FOR: 10, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 };
  }

  function getTitleBonuses(prof) {
    const titApi = getTitles();
    if (titApi && typeof titApi.computeTitleMechanicalBonuses === "function") {
      return titApi.computeTitleMechanicalBonuses(prof);
    }
    return {
      acFlatBonus: 0, shieldAcBonus: 0, unarmoredBaseAcOverride: null,
      meleeAtkBonus: 0, unarmedDmgBonus: 0, slashingAtkBonus: 0, slashingThunderBonus: 0,
      weaponCritRange: 20, passivePercepBonus: 0, doubleBaseSpeciesSpeed: false,
      climbSpeedEqualWalk: false, flySpeedAddWalk: false, skillBonus: {}, expertiseSkills: [],
      resourcePools: []
    };
  }

  function getRelicForInvItem(prof, itemId) {
    const st = getStore();
    if (st && typeof st.getRelicRecord === "function") return st.getRelicRecord(itemId, prof);
    return (prof && prof.relics && prof.relics.byItemId && prof.relics.byItemId[itemId]) || null;
  }

  function computeReactiveAC(prof, finals, titleBon) {
    const prereq = getPrereq();
    if (prereq && typeof prereq.computeAC === "function") {
      const res = prereq.computeAC(prof);
      if (res && Number.isFinite(Number(res.ac))) {
        const extraTit = Number(titleBon && titleBon.acFlatBonus) || 0;
        return {
          total: Number(res.ac) + extraTit,
          breakdown: extraTit ? `${res.breakdown} • Títulos (+${extraTit})` : res.breakdown
        };
      }
    }
    return { total: 10 + getMod(finals.DES), breakdown: `Base 10 + DES ${fmtMod(getMod(finals.DES))}` };
  }

  function computeReactiveSpeed(prof, titleBon) {
    const prereq = getPrereq();
    if (prereq && typeof prereq.computeSpeed === "function") {
      const res = prereq.computeSpeed(prof);
      if (res && Number.isFinite(Number(res.speed))) {
        return {
          total: Number(res.speed),
          climb: res.climbSpeed || (titleBon.climbSpeedEqualWalk ? Number(res.speed) : 0),
          fly: res.flySpeed || (titleBon.flySpeedAddWalk ? Number(res.speed) : 0),
          swim: res.swimSpeed || 0,
          flyBlocked: Boolean(res.flyBlocked),
          breakdown: res.breakdown || `${res.speed} m`
        };
      }
    }
    return { total: 9, climb: 0, fly: 0, swim: 0, flyBlocked: false, breakdown: "Base 9 m" };
  }

  function buildAttackEntries(prof, finals, bp, titleBon) {
    const items = (prof.inventory && Array.isArray(prof.inventory.items)) ? prof.inventory.items : [];
    const armApi = getArmas();
    const matApi = getMats();
    const modApi = getMods();
    const spApi = getSpecies();
    const featApi = getFeats();
    const ch = prof.character;
    const totalLvl = getTotalLevel(prof);

    const featMech = featApi && typeof featApi.getFeatMechanicalBonuses === "function"
      ? featApi.getFeatMechanicalBonuses(prof)
      : {};

    const entries = [];
    const weaponItems = items.filter((it) => it && (Number(it.qty) || 0) > 0 && (it.weaponId || it.category === "weapon"));
    weaponItems.sort((a, b) => (b.equipped ? 1 : 0) - (a.equipped ? 1 : 0));

    weaponItems.forEach((it) => {
      const def = (armApi && it.weaponId && typeof armApi.resolveItem === "function")
        ? armApi.resolveItem(it.weaponId)
        : (armApi && it.weaponId && typeof armApi.getById === "function" ? armApi.getById(it.weaponId) : null);

      const rel = getRelicForInvItem(prof, it.id);
      const appliedMods = (rel && Array.isArray(rel.modifications) && rel.modifications.length)
        ? rel.modifications
        : (Array.isArray(it.modifications) ? it.modifications : []);
      const matIds = (rel && Array.isArray(rel.materials) && rel.materials.length)
        ? rel.materials
        : (Array.isArray(it.materials) && it.materials.length ? it.materials : (it.materialId ? [it.materialId] : ["ferro"]));

      const props = (modApi && def && typeof modApi.getEffectiveProperties === "function")
        ? modApi.getEffectiveProperties(def, appliedMods)
        : ((def && def.properties) || []);

      const propsNorm = props.map(norm);
      const isFinesse = propsNorm.some((p) => p.includes("acuidade"));
      const isRanged = (def && def.category === "Distância") || propsNorm.some((p) => p.includes("municao"));
      const isTension = propsNorm.some((p) => p.includes("tensao"));
      const isHeavy = propsNorm.some((p) => p.includes("pesada"));

      let attrKey = "FOR";
      if (isRanged && !isTension) attrKey = "DES";
      else if (isFinesse || isTension) attrKey = getMod(finals.DES) >= getMod(finals.FOR) ? "DES" : "FOR";

      const attrMod = getMod(finals[attrKey]);
      const grau = Number((rel && rel.grau) || 0);
      const magicBonus = grau >= 5 ? 3 : (grau >= 3 ? 2 : (grau >= 1 ? 1 : 0));
      const durPen = Number((rel && rel.durabilityPenalty) || it.durabilityPenalty || 0);

      const matCombat = (matApi && typeof matApi.getCombatModifiersForItem === "function")
        ? matApi.getCombatModifiersForItem(matIds, {
            heroLevel: totalLvl,
            isMasterwork: Boolean(it.isMasterwork || (rel && rel.isMasterwork)),
            isHaste: Boolean(rel && rel.isHaste),
            isRangedAmmo: isRanged,
            weaponDmgTypes: [def ? (def.damageType || def.dmgType || "Cortante") : "Cortante"]
          })
        : null;

      const matAtk = matCombat ? Number(matCombat.weapon.attackBonus) || 0 : 0;
      const matDmg = matCombat ? Number(matCombat.weapon.damageBonus) || 0 : 0;
      const dmgType = (matCombat && matCombat.weapon.dmgTypeOverride) || (def && (def.damageType || def.dmgType)) || "Cortante";
      const isSlashing = norm(dmgType).includes("cortant");
      const isSword = def && norm(def.group) === "espadas";

      const extraAttr = (!isRanged && isSword && titleBon.swordDoubleAttrMod) ? attrMod : 0;
      const meleeTitleAtk = !isRanged ? (titleBon.meleeAtkBonus || 0) : 0;
      const slashTitleAtk = isSlashing ? (titleBon.slashingAtkBonus || 0) : 0;
      const rangedFeatAtk = isRanged ? (featMech.rangedAttackBonus || 0) : 0;
      const heavyFeatDmg = (isHeavy && featMech.heavyWeaponDamageAddBP) ? bp : 0;

      const atkBonus = attrMod + extraAttr + bp + magicBonus + matAtk + durPen + meleeTitleAtk + slashTitleAtk + rangedFeatAtk;
      const dmgBonus = attrMod + extraAttr + magicBonus + matDmg + durPen + heavyFeatDmg;

      const baseDie = (modApi && def && typeof modApi.getEffectiveDamageDie === "function")
        ? modApi.getEffectiveDamageDie(def, appliedMods, false)
        : ((def && (def.damageDie || def.dmg)) || it.dmg || "1d6");

      const masteries = (modApi && def && typeof modApi.getEffectiveMasteries === "function")
        ? modApi.getEffectiveMasteries(def, appliedMods, matCombat ? matCombat.weapon.extraMasteries : [])
        : ((def && def.baseMastery) ? [def.baseMastery] : []);

      const extraDice = [];
      if (grau >= 2 && rel && rel.element) extraDice.push({ dice: grau >= 4 ? "1d8" : "1d6", type: rel.element });
      if (matCombat && matCombat.weapon.extraDamageDice) extraDice.push(...matCombat.weapon.extraDamageDice);

      const flatElemental = [];
      if (matCombat && matCombat.weapon.flatElemental) flatElemental.push(...matCombat.weapon.flatElemental);
      if (isSlashing && titleBon.slashingThunderBonus) flatElemental.push({ amount: titleBon.slashingThunderBonus, type: "Trovejante" });

      const critMin = Math.max(16, Math.min(titleBon.weaponCritRange || 20, 20 - ((matCombat && matCombat.weapon.critRangeBonus) || 0)));

      entries.push({
        id: it.id,
        name: (rel && rel.customName) || it.name,
        equipped: Boolean(it.equipped),
        attrKey,
        atkBonus,
        dmgDie: baseDie,
        dmgBonus,
        dmgType,
        extraDice,
        flatElemental,
        critMin,
        props,
        masteries,
        notes: (matCombat && matCombat.weapon.notes) || []
      });
    });

    // Ataque Desarmado + Arma Natural Racial (40 Espécies!) + Monge / Lutador / Talentos
    const monkLvl = getClassLevel(prof, "monge");
    const lutLvl  = getClassLevel(prof, "lutador");
    const martialLvl = Math.max(monkLvl, lutLvl);
    const dieRank = { "1": 1, "1d4": 4, "1d6": 6, "1d8": 8, "1d10": 10, "1d12": 12 };

    let unarmedDie = martialLvl >= 17 ? "1d12" : (martialLvl >= 11 ? "1d10" : (martialLvl >= 5 ? "1d8" : (martialLvl >= 1 ? "1d6" : "1")));
    if (featMech.unarmedMinDie && (dieRank[featMech.unarmedMinDie] || 0) > (dieRank[unarmedDie] || 0)) {
      unarmedDie = featMech.unarmedMinDie;
    }

    const racialNatural = (spApi && typeof spApi.getEffectiveUnarmedAttack === "function")
      ? spApi.getEffectiveUnarmedAttack(ch.speciesId, ch.subraceId)
      : null;

    let unarmedName = "Ataque Desarmado (5.5e)";
    let unarmedDmgType = "Concussão";
    if (racialNatural) {
      unarmedName = `Ataque Natural: ${racialNatural.name}`;
      unarmedDmgType = racialNatural.damageType || "Cortante";
      if ((dieRank[racialNatural.die] || 0) > (dieRank[unarmedDie] || 0)) {
        unarmedDie = racialNatural.die;
      }
    }

    const unarmedAttr = (monkLvl >= 1 && getMod(finals.DES) > getMod(finals.FOR)) ? "DES" : "FOR";
    const uMod = getMod(finals[unarmedAttr]);

    entries.push({
      id: "unarmed_strike",
      name: unarmedName,
      equipped: true,
      attrKey: unarmedAttr,
      atkBonus: uMod + bp + (titleBon.meleeAtkBonus || 0),
      dmgDie: unarmedDie,
      dmgBonus: uMod + (titleBon.unarmedDmgBonus || 0),
      dmgType: unarmedDmgType,
      extraDice: [],
      flatElemental: [],
      critMin: titleBon.weaponCritRange || 20,
      props: [`Agarrar/Empurrar CD ${8 + getMod(finals.FOR) + bp}`],
      masteries: [],
      notes: norm(ch.speciesId) === "bugurso" ? ["Membros Longos: +1,5 m de alcance no seu turno."] : []
    });

    return entries;
  }

  function collectResourcePools(prof, bp, finals, titleBon) {
    const pools = [];
    const ch = prof.character || {};
    const totalLvl = getTotalLevel(prof);
    const spApi = getSpecies();
    const featApi = getFeats();
    const classes = Array.isArray(ch.classes) ? ch.classes : [];
    const seenIds = new Set();

    const addPool = (id, name, max, rest, desc) => {
      const m = Math.max(1, Number(max) || 1);
      if (!id || seenIds.has(id)) return;
      seenIds.add(id);
      pools.push({ id, name, max: m, rest: rest || "Longo", desc: desc || "" });
    };

    // 1. Recursos de Classe
    classes.forEach((c) => {
      if (!c) return;
      const lvl = Math.max(1, Number(c.level) || 1);
      const id = norm(c.classId);
      if (id === "barbaro")    addPool("res_furia", "🔥 Fúria", lvl >= 17 ? 6 : (lvl >= 12 ? 5 : (lvl >= 6 ? 4 : (lvl >= 3 ? 3 : 2))), "Longo (+1 Curto)");
      if (id === "bardo")      addPool("res_insp_bardo", "🎵 Inspiração Bárdica", Math.max(1, getMod(finals.CAR)), lvl >= 5 ? "Curto" : "Longo");
      if (id === "clerigo")    addPool("res_canal_div", "☀️ Canalizar Divindade", lvl >= 18 ? 4 : (lvl >= 6 ? 3 : 2), "Longo (+1 Curto)");
      if (id === "druida")     addPool("res_forma_selv", "🐾 Forma Selvagem", lvl >= 17 ? 4 : (lvl >= 6 ? 3 : 2), "Longo (+1 Curto)");
      if (id === "feiticeiro" && lvl >= 2) addPool("res_pts_feit", "✨ Pontos de Feitiçaria", lvl, "Longo");
      if (id === "guerreiro") {
        addPool("res_retomar", "🛡️ Retomar Fôlego", lvl >= 10 ? 4 : (lvl >= 4 ? 3 : 2), "Longo (+1 Curto)");
        if (lvl >= 2) addPool("res_surto", "⚡ Surto de Ação", lvl >= 17 ? 2 : 1, "Curto");
      }
      if (id === "monge" && lvl >= 2) addPool("res_foco_monge", "🌀 Pontos de Foco (Ki)", lvl, "Curto");
      if (id === "paladino")   addPool("res_imposicao", "✨ Reserva Imposição (×5 PV)", lvl, "Longo");
      if (id === "patrulheiro") addPool("res_marca_cac", "🏹 Marca do Caçador (Grátis)", lvl >= 17 ? 6 : (lvl >= 13 ? 5 : (lvl >= 9 ? 4 : (lvl >= 5 ? 3 : 2))), "Longo");
      if (id === "shinobi")    addPool("res_chakra", "🌀 Pontos de Chakra", Math.max(2, lvl + getMod(finals.SAB)), "Curto");
      if (id === "lutador")    addPool("res_vigor_lut", "🥊 Fôlego de Combate", Math.max(2, bp), "Curto");
      if (id === "martir")     addPool("res_sangue_martir", "🩸 Dados de Sacrifício", Math.max(2, lvl), "Longo");
    });

    // 2. Recursos das 40 Espécies (Passo Feérico, Passo Oculto, Morfismo, Salto de Coelho, etc.)
    if (spApi && typeof spApi.getResourcePools === "function") {
      spApi.getResourcePools(ch.speciesId, ch.subraceId, totalLvl, bp).forEach((rp) => {
        addPool(`sp_${rp.id}`, `🧬 ${rp.name}`, rp.max, rp.rest === "short" ? "Curto" : "Longo", rp.desc);
      });
    }

    // 3. Recursos de Talentos (Sortudo, Sangue de Arena, Desafio Heroico, etc.)
    if (featApi && typeof featApi.getFeatMechanicalBonuses === "function") {
      const fm = featApi.getFeatMechanicalBonuses(prof);
      (fm.extraPools || []).forEach((rp) => {
        const m = rp.max === "BP" ? bp : Number(rp.max) || 1;
        addPool(`ft_${rp.id}`, `🏆 ${rp.name}`, m, rp.rest === "short" ? "Curto" : "Longo");
      });
    }

    // 4. Recursos de Títulos
    (titleBon.resourcePools || []).forEach((rp) => {
      const m = rp.max === "BP" ? bp : (rp.max === "HALF_BP" ? Math.max(1, Math.floor(bp / 2)) : Number(rp.max) || 1);
      addPool(rp.id, `👑 ${rp.name}`, m, rp.rest === "short" ? "Curto" : "Longo");
    });

    return pools.filter((p) => p.max > 0);
  }

  /* --------------------------------------------------------------------------
     4. RENDER PRINCIPAL DA SUB-ABA STATUS & COMBATE (v4.3)
     -------------------------------------------------------------------------- */
  function render(prof, container) {
    const st = getStore();
    const sh = getShell();
    const prereq = getPrereq();
    const clsApi = getClasses();
    const spApi = getSpecies();
    const extraRules = getExtraRules();
    if (!prof || !prof.character || !container || !st) return;

    st.syncCharacterCompatibility(prof);
    const ch = prof.character;
    if (!ch.vitals.deathSaves) ch.vitals.deathSaves = { ok: 0, fail: 0 };
    if (!Array.isArray(ch.conditions)) ch.conditions = [];
    if (!Array.isArray(ch.humanoidConditions)) ch.humanoidConditions = [];
    if (!ch.resourceSpent || typeof ch.resourceSpent !== "object") ch.resourceSpent = {};
    if (!ch.classState || typeof ch.classState !== "object") ch.classState = {};

    const vit = ch.vitals;
    const totalLvl = getTotalLevel(prof);
    const bp = st.getBP(totalLvl);
    const finals = getEffectiveAttrs(prof);
    const titleBon = getTitleBonuses(prof);
    const acInfo = computeReactiveAC(prof, finals, titleBon);
    const spdInfo = computeReactiveSpeed(prof, titleBon);
    const initInfo = prereq && typeof prereq.computeInitiative === "function"
      ? prereq.computeInitiative(prof)
      : { total: getMod(finals.DES), breakdown: `DES ${fmtMod(getMod(finals.DES))}` };

    const exh = Math.max(0, Math.min(6, Number(ch.exhaustion) || 0));
    const exhPen = exh * -2;

    const hpMax = Math.max(1, Number(ch.hpMax) || 10);
    const hpCur = Math.max(0, Math.min(hpMax, Number(ch.hpCurrent) || 0));
    const hpTemp = Math.max(0, Number(ch.hpTemp) || 0);
    const isBloodied = hpCur > 0 && hpCur <= Math.floor(hpMax / 2);

    const optHumConds = st.isRuleEnabled("optCondicoesHumanoides");
    const optBrutalCrits = st.isRuleEnabled("optCriticosBrutais");
    const humCondsDb = (extraRules && Array.isArray(extraRules.HUMANOID_CONDITIONS)) ? extraRules.HUMANOID_CONDITIONS : [];

    const spObj = spApi && spApi.getById ? spApi.getById(ch.speciesId) : null;
    const spId = norm(ch.speciesId);
    const creatureType = titleBon.creatureTypeOverride || (spObj && spObj.creatureType) || "Humanoide";
    const darkvision = spApi && typeof spApi.getEffectiveDarkvision === "function"
      ? spApi.getEffectiveDarkvision(ch.speciesId, ch.subraceId)
      : 0;
    const resistances = spApi && typeof spApi.getResistances === "function"
      ? spApi.getResistances(ch.speciesId, ch.subraceId)
      : [];

    // Salvaguardas proficientes
    const firstClassDef = (clsApi && ch.classes && ch.classes[0]) ? clsApi.getClassById(ch.classes[0].classId) : null;
    const saveProfs = (Array.isArray(ch.saveProfs) && ch.saveProfs.length)
      ? ch.saveProfs
      : ((firstClassDef && Array.isArray(firstClassDef.saves)) ? firstClassDef.saves : []);

    // Perícias normalizadas (fix `adestrar` -> `adestrar_animais`)
    const skillsDb = DEFAULT_SKILLS;
    const skillProfs = new Set((ch.skillProfs || []).map(normalizeSkillId));
    const expSet = new Set([].concat(ch.expertiseSkills || [], titleBon.expertiseSkills || []).map(normalizeSkillId));
    const hasJackOfAllTrades = getClassLevel(prof, "bardo") >= 2;

    const percepAttr = getMod(finals.SAB);
    const percepBonus = percepAttr + (expSet.has("percepcao") ? bp * 2 : (skillProfs.has("percepcao") ? bp : (hasJackOfAllTrades ? Math.floor(bp / 2) : 0))) + ((titleBon.skillBonus && titleBon.skillBonus.percepcao) || 0);
    const passivePercep = 10 + percepBonus + (titleBon.passivePercepBonus || 0);

    const attacks = buildAttackEntries(prof, finals, bp, titleBon);
    const resourcePools = collectResourcePools(prof, bp, finals, titleBon);

    // Controles táticos rápidos por espécie / classe
    const hasTortuga = spId === "tortuga";
    const hasMorfos = spId === "morfos";
    const hasTabaxi = spId === "tabaxi";
    const hasLutador = getClassLevel(prof, "lutador") >= 1;
    const showQuickToggles = hasTortuga || hasMorfos || hasTabaxi || hasLutador;

    container.innerHTML = `
      <!-- BANNER DE IDENTIDADE & VITAIS RÁPIDOS -->
      <div class="parchment-box" style="margin-bottom:0.75rem;">
        <div class="box-header">
          <div>
            <h2>${esc(ch.name || "Sem Nome")} <small class="muted-note">(${esc(sh ? sh.getProfileSpeciesName(prof) : ch.speciesId)} • ${esc(sh ? sh.getProfileClassSummary(prof) : "")})</small></h2>
            <div class="tag-list" style="margin-top:0.25rem;">
              <span class="badge badge-gold">Nv. ${totalLvl} • BP +${bp}</span>
              <span class="badge badge-ink">${esc(ch.alignment || "Neutro")}</span>
              ${creatureType !== "Humanoide" ? `<span class="badge badge-arcane">Tipo: ${esc(creatureType)}</span>` : ""}
              ${darkvision > 0 ? `<span class="badge badge-steel">👁️ Visão no Escuro ${darkvision} m</span>` : ""}
              ${resistances.length ? `<span class="badge badge-emerald">🛡️ Resist.: ${esc(resistances.join(", "))}</span>` : ""}
              ${isBloodied ? `<span class="badge badge-wax" title="≤ 50% PV Máximos (Regra dos 50%: atenção à condição Vulnerável na próxima rodada)">🩸 Ensanguentado (≤50%)</span>` : ""}
              ${hpCur === 0 ? `<span class="badge badge-wax">💀 0 PV (Morrendo)</span>` : ""}
            </div>
          </div>
          <div class="inline-controls wrap">
            <button type="button" id="btn-st-insp" class="btn btn-sm ${ch.inspiration ? "btn-gold" : "btn-ink"}">
              ${ch.inspiration ? "⭐ Inspiração ATIVA" : "☆ Sem Inspiração"}
            </button>
            <button type="button" id="btn-st-init" class="btn btn-wax btn-sm" title="${esc(initInfo.breakdown)}">🎲 Iniciativa (${fmtMod(initInfo.total)})</button>
            ${optBrutalCrits ? `<button type="button" id="btn-st-brutal-crit" class="btn btn-gold btn-sm">💥 Crítico Brutal</button>` : ""}
            <button type="button" id="btn-st-rest" class="btn btn-emerald btn-sm">⛺ Descanso / ⏳ Tempo</button>
          </div>
        </div>

        ${showQuickToggles ? `
          <div class="tactical-checks" style="margin-bottom:0.55rem; padding:0.4rem 0.55rem; background:rgba(184,138,53,0.09); border-radius:8px; border:1px dashed var(--gold);">
            <span class="mini-label" style="align-self:center;">⚡ Estados Ativos:</span>
            ${hasTortuga ? `
              <label class="check-pill" for="st-tog-tortuga">
                <input type="checkbox" id="st-tog-tortuga" name="toggleTortugaShell" ${ch.classState.tortugaShellActive ? "checked" : ""}>
                <span>🐢 Casco Defensivo (+4 CA • 0 m)</span>
              </label>` : ""}
            ${hasMorfos ? `
              <label class="check-pill" for="st-tog-morfos">
                <input type="checkbox" id="st-tog-morfos" name="toggleMorfosShift" ${ch.classState.morfismoActive ? "checked" : ""}>
                <span>🐺 Morfismo Ativo (${esc(ch.subraceId || "Linhagem")})</span>
              </label>` : ""}
            ${hasTabaxi ? `
              <label class="check-pill" for="st-tog-tabaxi">
                <input type="checkbox" id="st-tog-tabaxi" name="toggleTabaxiAgility" ${ch.classState.felineAgilityActive ? "checked" : ""}>
                <span>🐆 Agilidade Felina (×2 Desl.)</span>
              </label>` : ""}
            ${hasLutador ? `
              <label for="st-lut-stance" class="inline-field" style="font-size:0.8rem;">Postura:
                <select id="st-lut-stance" name="lutadorStance">
                  <option value="padrao" ${(!ch.classState.lutadorStance || ch.classState.lutadorStance === "padrao") ? "selected" : ""}>Padrão</option>
                  <option value="defensiva" ${ch.classState.lutadorStance === "defensiva" ? "selected" : ""}>Defensiva (+2 CA)</option>
                  <option value="agil" ${ch.classState.lutadorStance === "agil" ? "selected" : ""}>Ágil (+3 m)</option>
                </select>
              </label>` : ""}
          </div>` : ""}

        <div class="three-col-layout">
          <!-- PONTOS DE VIDA -->
          <div class="feature-card" style="border-left-color:var(--wax);">
            <div class="box-header" style="margin-bottom:0.2rem;">
              <strong>❤️ Pontos de Vida</strong>
              <span class="badge ${hpCur === 0 ? "badge-wax" : (isBloodied ? "badge-gold" : "badge-emerald")}">${hpCur} / ${hpMax}${hpTemp > 0 ? ` (+${hpTemp} Temp)` : ""}</span>
            </div>
            <div class="inline-controls wrap">
              <label for="st-hp-delta" class="inline-field">
                Valor:
                <input type="number" id="st-hp-delta" name="hpDeltaValue" min="1" value="5" style="width:66px;">
              </label>
              <button type="button" id="btn-hp-dmg" class="btn btn-wax btn-sm">− Dano</button>
              <button type="button" id="btn-hp-heal" class="btn btn-emerald btn-sm">+ Cura</button>
              <button type="button" id="btn-hp-temp" class="btn btn-gold btn-sm">+ Temp</button>
            </div>
            <div class="inline-controls wrap" style="margin-top:0.35rem;">
              <label for="st-hp-max" class="inline-field">
                PV Máx:
                <input type="number" id="st-hp-max" name="hpMaxManual" min="1" value="${hpMax}" style="width:68px;">
              </label>
              <span class="muted-note">Dados de Vida: ${Math.max(0, totalLvl - (Number(vit.hitDiceSpent) || 0))}/${totalLvl}</span>
              <button type="button" id="btn-hd-spend" class="btn btn-ink btn-sm" title="Gastar 1 Dado de Vida">🎲 −1 DV</button>
            </div>
          </div>

          <!-- CA REATIVA & DESLOCAMENTO REAL (CAMINHADA / VOO / NATAÇÃO / ESCALADA) -->
          <div class="feature-card" style="border-left-color:var(--steel);">
            <div class="box-header" style="margin-bottom:0.2rem;">
              <strong>🛡️ CA Reativa: ${acInfo.total}</strong>
              <span class="badge badge-steel">Percepção Passiva: ${passivePercep}</span>
            </div>
            <div class="muted-note" style="font-size:0.78rem;">${esc(acInfo.breakdown)}</div>
            <div style="margin-top:0.35rem; padding-top:0.3rem; border-top:1px dashed var(--border);">
              <div class="tag-list">
                <strong>🧭 ${spdInfo.total} m</strong>
                ${spdInfo.fly > 0 ? `<span class="badge badge-arcane">🦅 Voo ${spdInfo.fly} m</span>` : ""}
                ${spdInfo.flyBlocked ? `<span class="badge badge-wax" title="Voo bloqueado enquanto vestir Armadura Média ou Pesada">🚫 Voo Bloqueado</span>` : ""}
                ${spdInfo.swim > 0 ? `<span class="badge badge-steel">🌊 Natação ${spdInfo.swim} m</span>` : ""}
                ${spdInfo.climb > 0 ? `<span class="badge badge-ink">🧗 Escalada ${spdInfo.climb} m</span>` : ""}
              </div>
              <div class="muted-note" style="font-size:0.76rem; margin-top:0.15rem;">${esc(spdInfo.breakdown)}</div>
            </div>
          </div>

          <!-- EXAUSTÃO 5.5e & TESTES CONTRA A MORTE -->
          <div class="feature-card" style="border-left-color:var(--gold);">
            <div class="box-header" style="margin-bottom:0.2rem;">
              <strong>🥵 Exaustão (5.5e)</strong>
              <span class="badge ${exh >= 4 ? "badge-wax" : (exh > 0 ? "badge-gold" : "badge-emerald")}">Nv. ${exh}/6</span>
            </div>
            <div class="inline-controls wrap">
              <button type="button" id="btn-exh-dec" class="btn btn-ink btn-sm">−</button>
              <span class="muted-note">${exh > 0 ? `${exhPen} nos d20 • −${exh * 1.5} m` : "Sem penalidades"}</span>
              <button type="button" id="btn-exh-inc" class="btn btn-wax btn-sm">+</button>
            </div>
            <div style="margin-top:0.35rem; padding-top:0.3rem; border-top:1px dashed var(--border);">
              <div class="inline-controls wrap" style="justify-content:space-between;">
                <span style="font-size:0.78rem;"><strong>💀 Morte:</strong> ✅ ${vit.deathSaves.ok}/3 • ❌ ${vit.deathSaves.fail}/3</span>
                <div class="inline-controls">
                  <button type="button" id="btn-death-roll" class="btn btn-wax btn-sm">🎲 Rolar</button>
                  <button type="button" id="btn-death-reset" class="btn btn-ink btn-sm">↺</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- CORPO EM 2 COLUNAS -->
      <div class="two-col-layout">
        <!-- COLUNA ESQUERDA: ATRIBUTOS & PERÍCIAS -->
        <div style="display:flex; flex-direction:column; gap:0.75rem;">
          <div class="parchment-box">
            <div class="box-header">
              <h3>📊 Atributos &amp; Salvaguardas</h3>
              <div class="segmented" id="st-roll-mode">
                <button type="button" class="seg-btn ${rollMode === "normal" ? "active" : ""}" data-rm="normal">Normal</button>
                <button type="button" class="seg-btn ${rollMode === "adv" ? "active" : ""}" data-rm="adv">Vant.</button>
                <button type="button" class="seg-btn ${rollMode === "dis" ? "active" : ""}" data-rm="dis">Desv.</button>
              </div>
            </div>
            <div class="three-col-layout">
              ${ATTR_KEYS.map((k) => {
                const sc = finals[k];
                const mod = getMod(sc);
                const isProfSave = saveProfs.includes(k);
                const saveBon = mod + (isProfSave ? bp : 0) + exhPen;
                return `
                  <div class="feature-card" style="text-align:center; border-left-color:var(--gold);">
                    <div class="mini-label">${ATTR_LABELS[k]}</div>
                    <div style="font-size:1.35rem; font-weight:800; line-height:1.1;">${fmtMod(mod)}</div>
                    <div class="muted-note">Valor: <strong>${sc}</strong></div>
                    <div class="inline-controls" style="justify-content:center; margin-top:0.25rem;">
                      <button type="button" class="btn btn-ink btn-sm" data-roll-attr="${k}" title="Teste de ${ATTR_LABELS[k]}">🎲 ${k}</button>
                      <button type="button" class="btn ${isProfSave ? "btn-emerald" : "btn-ink"} btn-sm" data-roll-save="${k}" title="Salvaguarda de ${ATTR_LABELS[k]}">🛡️ ${fmtMod(saveBon)}</button>
                    </div>
                  </div>`;
              }).join("")}
            </div>
          </div>

          <div class="parchment-box">
            <div class="box-header">
              <h3>🎯 Perícias (18 — D&amp;D 5.5e)</h3>
              <span class="badge badge-ink">Clique p/ rolar CSPRNG</span>
            </div>
            <div style="display:grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap:0.32rem;">
              ${skillsDb.map((sk) => {
                const isExp = expSet.has(sk.id);
                const isProf = isExp || skillProfs.has(sk.id);
                const profAdd = isExp ? bp * 2 : (isProf ? bp : (hasJackOfAllTrades ? Math.floor(bp / 2) : 0));
                const titAdd = (titleBon.skillBonus && titleBon.skillBonus[sk.id]) || 0;
                const total = getMod(finals[sk.attr]) + profAdd + titAdd + exhPen;
                return `
                  <button type="button" class="vault-item" style="cursor:pointer; margin:0; padding:0.32rem 0.5rem;" data-roll-skill="${esc(sk.id)}" data-skill-bonus="${total}" data-skill-name="${esc(sk.name)}">
                    <span style="font-size:0.8rem; text-align:left;">
                      ${isExp ? "🌟" : (isProf ? "●" : "○")} <strong>${esc(sk.name)}</strong> <small class="muted-note">(${sk.attr})</small>
                    </span>
                    <span class="badge ${isExp ? "badge-gold" : (isProf ? "badge-emerald" : "badge-ink")}">${fmtMod(total)}</span>
                  </button>`;
              }).join("")}
            </div>
          </div>
        </div>

        <!-- COLUNA DIREITA: ATAQUES, RECURSOS, CONDIÇÕES & LOG -->
        <div style="display:flex; flex-direction:column; gap:0.75rem;">
          <div class="parchment-box">
            <div class="box-header">
              <h3>⚔️ Ataques &amp; Ações de Combate</h3>
              <button type="button" id="btn-st-goto-inv" class="btn btn-ink btn-sm">🎒 Gerenciar Armas</button>
            </div>
            <div style="display:flex; flex-direction:column; gap:0.45rem;">
              ${attacks.map((atk) => {
                const extraTxt = atk.extraDice.map((e) => `+ ${e.dice} ${e.type}`).join(" ");
                const flatTxt = atk.flatElemental.map((e) => `+ ${e.amount} ${e.type}`).join(" ");
                return `
                  <div class="feature-card" style="border-left-color:${atk.equipped ? "var(--wax)" : "var(--border-strong)"};">
                    <div class="box-header" style="margin-bottom:0.15rem;">
                      <strong>${atk.equipped ? "⚔️" : "🎒"} ${esc(atk.name)} <small class="muted-note">(${atk.attrKey})</small></strong>
                      <button type="button" class="btn btn-wax btn-sm" data-roll-atk="${esc(atk.id)}">🎲 Atacar ${fmtMod(atk.atkBonus)}</button>
                    </div>
                    <div class="tag-list">
                      <span class="badge badge-gold">💥 ${esc(atk.dmgDie)} ${fmtMod(atk.dmgBonus)} ${esc(atk.dmgType)} ${esc(extraTxt)} ${esc(flatTxt)}</span>
                      ${atk.critMin < 20 ? `<span class="badge badge-wax">Crítico ${atk.critMin}–20</span>` : ""}
                      ${atk.masteries.map((m) => `<span class="badge badge-arcane">Maestria: ${esc(m)}</span>`).join("")}
                    </div>
                    ${atk.props.length ? `<div class="muted-note" style="font-size:0.76rem;">Propriedades: ${esc(atk.props.join(", "))}</div>` : ""}
                    ${atk.notes.length ? `<div class="muted-note" style="font-size:0.74rem;">✨ ${esc(atk.notes.join(" • "))}</div>` : ""}
                  </div>`;
              }).join("")}
            </div>
          </div>

          ${resourcePools.length ? `
            <div class="parchment-box">
              <div class="box-header">
                <h3>⚡ Recursos (Classe, Espécie, Talentos &amp; Títulos)</h3>
                <span class="badge badge-ink">Clique p/ gastar/recuperar</span>
              </div>
              <div style="display:flex; flex-direction:column; gap:0.38rem;">
                ${resourcePools.map((rp) => {
                  const spent = Math.max(0, Math.min(rp.max, Number(ch.resourceSpent[rp.id]) || 0));
                  const avail = rp.max - spent;
                  return `
                    <div class="vault-item" style="margin:0;" title="${esc(rp.desc)}">
                      <div>
                        <strong>${esc(rp.name)}</strong> <small class="muted-note">(${esc(rp.rest)})</small>
                        <div class="muted-note">Disponível: <strong>${avail}/${rp.max}</strong></div>
                      </div>
                      <div class="inline-controls">
                        <button type="button" class="btn btn-wax btn-sm" data-res-spend="${esc(rp.id)}" data-res-max="${rp.max}" ${avail <= 0 ? "disabled" : ""}>−1</button>
                        <button type="button" class="btn btn-emerald btn-sm" data-res-rec="${esc(rp.id)}" ${spent <= 0 ? "disabled" : ""}>+1</button>
                      </div>
                    </div>`;
                }).join("")}
              </div>
            </div>` : ""}

          <!-- CONDIÇÕES 5.5e -->
          <div class="parchment-box">
            <div class="box-header">
              <h3>⚠️ Condições Ativas (D&amp;D 5.5e)</h3>
              <span class="badge ${ch.conditions.length ? "badge-wax" : "badge-emerald"}">${ch.conditions.length} ativa(s)</span>
            </div>
            <div class="tactical-checks">
              ${CONDITIONS_55E.map((c) => {
                const on = ch.conditions.includes(c.id);
                return `
                  <label class="check-pill" for="st-cond-${c.id}" title="${esc(c.hint)}" style="${on ? "border-color:var(--wax); background:rgba(143,29,36,0.14);" : ""}">
                    <input type="checkbox" id="st-cond-${c.id}" name="condition_${c.id}" data-toggle-cond="${c.id}" ${on ? "checked" : ""}>
                    <span>${esc(c.name)}</span>
                  </label>`;
              }).join("")}
            </div>
          </div>

          <!-- 11 CONDIÇÕES HUMANOIDES OPCIONAIS (REGRAS ADICIONAIS) -->
          ${optHumConds && humCondsDb.length ? `
            <div class="parchment-box" style="border-color:var(--wax);">
              <div class="box-header">
                <h3>🩸 11 Condições Humanoides (Regras Adicionais)</h3>
                <span class="badge ${ch.humanoidConditions.length ? "badge-wax" : "badge-emerald"}">${ch.humanoidConditions.length} ativa(s)</span>
              </div>
              <div class="tactical-checks">
                ${humCondsDb.map((hc) => {
                  const on = ch.humanoidConditions.some((x) => norm(x) === norm(hc.name) || norm(x) === norm(hc.id));
                  return `
                    <label class="check-pill" for="st-hcond-${esc(hc.id)}" title="${esc(hc.summary)} • Cura: ${esc(hc.cure)}" style="${on ? "border-color:var(--wax); background:rgba(185,28,28,0.16);" : ""}">
                      <input type="checkbox" id="st-hcond-${esc(hc.id)}" name="humCond_${esc(hc.id)}" data-toggle-hcond="${esc(hc.name)}" ${on ? "checked" : ""}>
                      <span>${hc.icon} ${esc(hc.name)}</span>
                    </label>`;
                }).join("")}
              </div>
              ${ch.humanoidConditions.length ? `
                <div style="margin-top:0.45rem; display:flex; flex-direction:column; gap:0.25rem;">
                  ${ch.humanoidConditions.map((hcName) => {
                    const obj = humCondsDb.find((x) => norm(x.name) === norm(hcName) || norm(x.id) === norm(hcName));
                    return obj ? `<div class="muted-note" style="font-size:0.76rem;"><strong>${obj.icon} ${esc(obj.name)}:</strong> ${esc(obj.summary)}</div>` : "";
                  }).join("")}
                </div>` : ""}
            </div>` : ""}

          <!-- HISTÓRICO DE ROLAGENS CSPRNG -->
          <div class="parchment-box">
            <div class="box-header">
              <h4>🎲 Diário de Rolagens (CSPRNG)</h4>
              <button type="button" id="btn-st-clear-log" class="btn btn-ink btn-sm">Limpar</button>
            </div>
            <div id="status-roll-log" class="combat-log">
              ${rollLogs.length
                ? rollLogs.map((e) => `<div class="log-entry ${e.cls}"><small class="muted-note">[${e.time}]</small> ${e.html}</div>`).join("")
                : `<div class="muted-note">Clique em qualquer atributo, salvaguarda, perícia ou ataque para rolar!</div>`}
            </div>
          </div>
        </div>
      </div>
    `;

    /* ==================== EVENTOS INTERATIVOS ==================== */
    const refresh = () => {
      st.syncCharacterCompatibility(prof);
      st.save("status:updated");
      st.notifyVitalsRecalc(prof, "status:updated");
      if (sh) sh.renderHeaderAndChrome();
      render(prof, container);
    };

    container.querySelector("#btn-st-insp").onclick = () => {
      ch.inspiration = !ch.inspiration;
      vit.heroicInspiration = ch.inspiration;
      playSfx("click");
      refresh();
    };
    container.querySelector("#btn-st-rest").onclick = () => { if (sh) sh.openTimeModal(); };
    container.querySelector("#btn-st-goto-inv").onclick = () => { if (sh) sh.switchFichaSub("sub-ficha-inventario"); };

    const btnBc = container.querySelector("#btn-st-brutal-crit");
    if (btnBc) btnBc.onclick = () => openBrutalCritModal("cortante", "");

    // Toggles de Espécie / Classe
    const togTortuga = container.querySelector("#st-tog-tortuga");
    if (togTortuga) togTortuga.onchange = (e) => { ch.classState.tortugaShellActive = e.target.checked; playSfx("click"); refresh(); };
    const togMorfos = container.querySelector("#st-tog-morfos");
    if (togMorfos) togMorfos.onchange = (e) => { ch.classState.morfismoActive = e.target.checked; playSfx("click"); refresh(); };
    const togTabaxi = container.querySelector("#st-tog-tabaxi");
    if (togTabaxi) togTabaxi.onchange = (e) => { ch.classState.felineAgilityActive = e.target.checked; playSfx("click"); refresh(); };
    const selLut = container.querySelector("#st-lut-stance");
    if (selLut) selLut.onchange = (e) => { ch.classState.lutadorStance = e.target.value; playSfx("click"); refresh(); };

    container.querySelector("#btn-st-init").onclick = () => {
      const r = rollD20WithMode(rollMode);
      const tot = r.chosen + initInfo.total + exhPen;
      playSfx("dice");
      pushLog(`⚡ <strong>Iniciativa:</strong> d20 (${r.rolls.join("/")}) ${fmtMod(initInfo.total + exhPen)} = <strong>${tot}</strong> <small>(${esc(initInfo.breakdown)})</small>`, "log-hit");
      toast(`⚡ Iniciativa: <strong>${tot}</strong>`);
      render(prof, container);
    };

    // Controles de PV (sincronizando ch.hp* e vit.*)
    const readDelta = () => Math.max(1, parseInt(container.querySelector("#st-hp-delta").value, 10) || 1);
    container.querySelector("#btn-hp-dmg").onclick = () => {
      const rawDmg = readDelta();
      let dmg = rawDmg;
      const absorb = Math.min(hpTemp, dmg);
      ch.hpTemp = Math.max(0, hpTemp - absorb);
      dmg -= absorb;
      ch.hpCurrent = Math.max(0, hpCur - dmg);
      vit.hpTemp = ch.hpTemp;
      vit.hpCurrent = ch.hpCurrent;
      playSfx("hit");
      pushLog(`🩸 Sofreu <strong>${rawDmg} de dano</strong>${absorb ? ` (${absorb} absorvido por PV Temp)` : ""} → PV: ${ch.hpCurrent}/${hpMax}`, "log-warn");
      refresh();
    };
    container.querySelector("#btn-hp-heal").onclick = () => {
      const heal = readDelta();
      ch.hpCurrent = Math.min(hpMax, hpCur + heal);
      vit.hpCurrent = ch.hpCurrent;
      if (ch.hpCurrent > 0) vit.deathSaves = { ok: 0, fail: 0 };
      playSfx("heal");
      pushLog(`💚 Recuperou <strong>+${heal} PV</strong> → PV: ${ch.hpCurrent}/${hpMax}`, "log-hit");
      refresh();
    };
    container.querySelector("#btn-hp-temp").onclick = () => {
      ch.hpTemp = Math.max(hpTemp, readDelta());
      vit.hpTemp = ch.hpTemp;
      playSfx("click");
      pushLog(`🛡️ PV Temporários definidos para <strong>+${ch.hpTemp}</strong> (não acumula; mantém o maior).`, "log-hit");
      refresh();
    };
    container.querySelector("#st-hp-max").onchange = (e) => {
      ch.hpMax = Math.max(1, parseInt(e.target.value, 10) || 1);
      vit.hpMax = ch.hpMax;
      if (ch.hpCurrent > ch.hpMax) { ch.hpCurrent = ch.hpMax; vit.hpCurrent = ch.hpMax; }
      refresh();
    };
    container.querySelector("#btn-hd-spend").onclick = () => {
      const spent = Number(vit.hitDiceSpent) || 0;
      if (spent >= totalLvl) { toast("⚠️ Sem Dados de Vida disponíveis (recupere no Descanso Longo)."); return; }
      const die = (firstClassDef && firstClassDef.hitDie) || 8;
      const roll = rollDie(die);
      const heal = Math.max(1, roll + getMod(finals.CON));
      vit.hitDiceSpent = spent + 1;
      ch.hpCurrent = Math.min(hpMax, hpCur + heal);
      vit.hpCurrent = ch.hpCurrent;
      playSfx("heal");
      pushLog(`⛺ Gastou 1d${die} (${roll} ${fmtMod(getMod(finals.CON))}) = <strong>+${heal} PV</strong>!`, "log-hit");
      refresh();
    };

    // Exaustão & Testes contra a Morte
    container.querySelector("#btn-exh-dec").onclick = () => { ch.exhaustion = Math.max(0, exh - 1); vit.exhaustion = ch.exhaustion; playSfx("click"); refresh(); };
    container.querySelector("#btn-exh-inc").onclick = () => { ch.exhaustion = Math.min(6, exh + 1); vit.exhaustion = ch.exhaustion; playSfx("jam"); refresh(); };

    container.querySelector("#btn-death-roll").onclick = () => {
      const r = rollDie(20);
      playSfx("dice");
      if (r === 20) {
        ch.hpCurrent = 1; vit.hpCurrent = 1;
        vit.deathSaves = { ok: 0, fail: 0 };
        pushLog(`🌟 <strong>20 NATURAL no Teste contra a Morte!</strong> Voltou à consciência com 1 PV!`, "log-hit");
      } else if (r === 1) {
        vit.deathSaves.fail = Math.min(3, vit.deathSaves.fail + 2);
        pushLog(`💀 <strong>1 NATURAL no Teste contra a Morte!</strong> (+2 falhas → ${vit.deathSaves.fail}/3)`, "log-warn");
      } else if (r >= 10) {
        vit.deathSaves.ok = Math.min(3, vit.deathSaves.ok + 1);
        pushLog(`✅ Sucesso contra a Morte (d20=${r}) → ${vit.deathSaves.ok}/3`, "log-hit");
      } else {
        vit.deathSaves.fail = Math.min(3, vit.deathSaves.fail + 1);
        pushLog(`❌ Falha contra a Morte (d20=${r}) → ${vit.deathSaves.fail}/3`, "log-warn");
      }
      refresh();
    };
    container.querySelector("#btn-death-reset").onclick = () => { vit.deathSaves = { ok: 0, fail: 0 }; refresh(); };

    // Modo de rolagem
    container.querySelectorAll("#st-roll-mode [data-rm]").forEach((b) => {
      b.onclick = () => { rollMode = b.dataset.rm; playSfx("click"); render(prof, container); };
    });

    // Atributos & Salvaguardas
    container.querySelectorAll("[data-roll-attr]").forEach((b) => {
      b.onclick = () => {
        const k = b.dataset.rollAttr;
        const mod = getMod(finals[k]) + exhPen;
        const r = rollD20WithMode(rollMode);
        const tot = r.chosen + mod;
        playSfx("dice");
        pushLog(`🎲 <strong>Teste de ${ATTR_LABELS[k]}:</strong> d20 (${r.rolls.join("/")}) ${fmtMod(mod)} = <strong>${tot}</strong>`, "");
        toast(`🎲 ${ATTR_LABELS[k]}: <strong>${tot}</strong>`);
        render(prof, container);
      };
    });

    container.querySelectorAll("[data-roll-save]").forEach((b) => {
      b.onclick = () => {
        const k = b.dataset.rollSave;
        const isProf = saveProfs.includes(k);
        const mod = getMod(finals[k]) + (isProf ? bp : 0) + exhPen;
        const r = rollD20WithMode(rollMode);
        const tot = r.chosen + mod;
        playSfx("dice");
        pushLog(`🛡️ <strong>Salvaguarda ${ATTR_LABELS[k]}:</strong> d20 (${r.rolls.join("/")}) ${fmtMod(mod)} = <strong>${tot}</strong>`, "log-hit");
        toast(`🛡️ TR ${k}: <strong>${tot}</strong>`);
        render(prof, container);
      };
    });

    // Perícias
    container.querySelectorAll("[data-roll-skill]").forEach((b) => {
      b.onclick = () => {
        const bon = parseInt(b.dataset.skillBonus, 10) || 0;
        const name = b.dataset.skillName;
        const r = rollD20WithMode(rollMode);
        const tot = r.chosen + bon;
        playSfx("dice");
        pushLog(`🎯 <strong>${esc(name)}:</strong> d20 (${r.rolls.join("/")}) ${fmtMod(bon)} = <strong>${tot}</strong>`, "");
        toast(`🎯 ${esc(name)}: <strong>${tot}</strong>`);
        render(prof, container);
      };
    });

    // Ataques (com gatilho direto p/ Crítico Brutal quando ativo!)
    container.querySelectorAll("[data-roll-atk]").forEach((b) => {
      b.onclick = () => {
        const atk = attacks.find((x) => x.id === b.dataset.rollAtk);
        if (!atk) return;
        const r = rollD20WithMode(rollMode);
        const isCrit = r.chosen >= atk.critMin;
        const isFumble = r.chosen === 1;
        const atkTotal = r.chosen + atk.atkBonus + exhPen;

        const baseRoll = rollDiceExpression(atk.dmgDie, isCrit);
        let dmgTotal = Math.max(1, baseRoll.total + atk.dmgBonus);
        const extraBreakdown = [];

        atk.extraDice.forEach((ed) => {
          const er = rollDiceExpression(ed.dice, isCrit);
          dmgTotal += er.total;
          extraBreakdown.push(`+${er.total} ${ed.type}`);
        });
        atk.flatElemental.forEach((fl) => {
          dmgTotal += Number(fl.amount) || 0;
          extraBreakdown.push(`+${fl.amount} ${fl.type}`);
        });

        playSfx(isCrit ? "crit" : (isFumble ? "jam" : "hit"));
        const tag = isCrit ? "🌟 CRÍTICO! " : (isFumble ? "💥 1 NATURAL! " : "");
        pushLog(
          `⚔️ ${tag}<strong>${esc(atk.name)}:</strong> Acerto <strong>${atkTotal}</strong> (d20=${r.rolls.join("/")}) • Dano <strong>${dmgTotal}</strong> [${baseRoll.diceText}=${baseRoll.total}${fmtMod(atk.dmgBonus)} ${esc(atk.dmgType)} ${esc(extraBreakdown.join(" "))}]`,
          isCrit ? "log-hit" : (isFumble ? "log-warn" : "")
        );
        toast(`⚔️ ${esc(atk.name)}: Acerto <strong>${atkTotal}</strong> • Dano <strong>${dmgTotal}</strong>`);
        render(prof, container);

        if (isCrit && optBrutalCrits) {
          openBrutalCritModal(atk.dmgType, atk.name);
        }
      };
    });

    // Recursos
    container.querySelectorAll("[data-res-spend]").forEach((b) => {
      b.onclick = () => {
        const id = b.dataset.resSpend;
        const max = parseInt(b.dataset.resMax, 10) || 1;
        ch.resourceSpent[id] = Math.min(max, (Number(ch.resourceSpent[id]) || 0) + 1);
        playSfx("click");
        refresh();
      };
    });
    container.querySelectorAll("[data-res-rec]").forEach((b) => {
      b.onclick = () => {
        const id = b.dataset.resRec;
        ch.resourceSpent[id] = Math.max(0, (Number(ch.resourceSpent[id]) || 0) - 1);
        playSfx("heal");
        refresh();
      };
    });

    // Condições 5.5e
    container.querySelectorAll("[data-toggle-cond]").forEach((chk) => {
      chk.onchange = () => {
        const cid = chk.dataset.toggleCond;
        if (chk.checked) {
          if (!ch.conditions.includes(cid)) ch.conditions.push(cid);
        } else {
          ch.conditions = ch.conditions.filter((x) => x !== cid);
        }
        vit.conditions = ch.conditions.slice();
        playSfx("click");
        refresh();
      };
    });

    // 11 Condições Humanoides
    container.querySelectorAll("[data-toggle-hcond]").forEach((chk) => {
      chk.onchange = () => {
        const cname = chk.dataset.toggleHcond;
        if (chk.checked) {
          if (!ch.humanoidConditions.some((x) => norm(x) === norm(cname))) ch.humanoidConditions.push(cname);
        } else {
          ch.humanoidConditions = ch.humanoidConditions.filter((x) => norm(x) !== norm(cname));
        }
        playSfx("click");
        refresh();
      };
    });

    container.querySelector("#btn-st-clear-log").onclick = () => {
      rollLogs.length = 0;
      render(prof, container);
    };
  }

  global.LIVRO_ALMA_STATUS = {
    render,
    openBrutalCritModal
  };
})(window);
