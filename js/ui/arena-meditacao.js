/* ============================================================================
   LIVRO DA ALMA v6.0 — LOTE 5, ENTREGA 5.1: ARENA TÁTICA 2D & MEDITAÇÃO
   Arquivo: js/ui/arena-meditacao.js
   Exportação Global: window.LIVRO_ALMA_ARENA
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/prereq-engine.js (LIVRO_ALMA_PREREQ)
     - js/core/damage-engine.js (LIVRO_ALMA_DAMAGE — Resist./Imun./Vuln.)
     - js/core/dice-engine.js (LIVRO_ALMA_DICE — Histórico CSPRNG & Críticos)
     - js/core/glossary-inline.js (LIVRO_ALMA_GLOSSARY_INLINE — Glossário Vivo)
     - js/core/time-engine.js (LIVRO_ALMA_TIME)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
     - data/talentos/registro-talentos.js (LIVRO_ALMA_TALENTOS)
     - data/armas/registro.js (GRIMORIO_ARMAS)
     - data/oficina/materiais.js (GRIMORIO_MATERIAIS)
     - data/oficina/modificacoes.js (GRIMORIO_MODS)
     - data/monstros/registro-monstros.js (LIVRO_ALMA_MONSTROS)
     - data/titulos/registro-titulos.js (LIVRO_ALMA_TITULOS)
     - data/codex/regras-adicionais.js (LIVRO_ALMA_REGRAS_ADICIONAIS)
   Novidades v6.0 (Lote 5):
     - Aplicação automática de Resistências, Imunidades e Vulnerabilidades
       tanto no alvo da Arena quanto no Herói via `damage-engine.js`
     - Alerta automático de Concentração (CD exata 5.5e) quando o Herói sofre
       dano com magia de concentração ativa
     - Rolador de ⚡ Iniciativa do Duelo (Herói vs. Alvo) + registro de todas as
       rolagens da Arena e Dureza na Central de Rolagens 5.5e
     - Método público `openWithMonster(monsterId)` para receber criaturas
       direto do Bestiário do Mestre
     - Glossário Vivo clicável e atalho para a Calculadora Inteligente de Dano
   ============================================================================ */

(function (global) {
  "use strict";

  let shellRef = null;
  let initialized = false;

  const GRID_COLS = 12;
  const GRID_ROWS = 7;
  const CELL_PX = 48;
  const CELL_METERS = 1.5;

  const TRAINING_DUMMY = {
    id: "dummy_treino",
    name: "Boneco de Treino (Armadura Ajustável)",
    size: "Médio",
    type: "Constructo",
    cr: "0",
    ac: 14,
    hp: 120,
    speed: "0 m",
    initBonus: 0,
    resistances: [],
    immunities: ["Veneno", "Psíquico"],
    vulnerabilities: [],
    actions: [
      { name: "Contra-Golpe Mecânico", atkBonus: 4, dmg: "1d6+2", dmgType: "Concussão", desc: "Braço de mola articulado para treinar esquiva e bloqueio." }
    ]
  };

  const state = {
    mode: "arena", // "arena" | "meditacao"
    selectedWeaponId: null,
    selectedTargetId: "dummy_treino",
    dummyAc: 14,
    rollMode: "normal", // "normal" | "adv" | "dis"
    usePowerAttack: false,
    syncHeroHp: false,

    tacticalOptsInitialized: false,
    useGlancingBlow: true,
    useRule50: false,
    useBrutalCrits: true,

    round: 1,
    initiativeSummary: "",
    heroPos: { x: 2, y: 3 },
    enemyPos: { x: 8, y: 3 },
    heroSimHp: 20,
    heroSimHpMax: 20,
    heroSimTemp: 0,
    heroBloodiedRound: null,
    enemyHp: 120,
    enemyHpMax: 120,
    enemyBloodiedRound: null,
    enemyConditions: [], // [{ id, name, icon }]
    heroMovedM: 0,

    stats: { attacks: 0, hits: 0, glancing: 0, crits: 0, totalDmg: 0, maxHit: 0 },
    floaters: [],
    logs: [],

    meditationPulse: 0,
    meditationRunning: false,
    meditationTimerId: null
  };

  /* --------------------------------------------------------------------------
     1. ACESSORES SEGUROS & CSPRNG
     -------------------------------------------------------------------------- */
  function getStore()      { return global.LIVRO_ALMA_STORE || null; }
  function getPrereq()     { return global.LIVRO_ALMA_PREREQ || null; }
  function getDamage()     { return global.LIVRO_ALMA_DAMAGE || null; }
  function getDice()       { return global.LIVRO_ALMA_DICE || null; }
  function getGlossary()   { return global.LIVRO_ALMA_GLOSSARY_INLINE || null; }
  function getTime()       { return global.LIVRO_ALMA_TIME || null; }
  function getShell()      { return shellRef || global.LIVRO_ALMA_SHELL || null; }
  function getSpecies()    { return global.LIVRO_ALMA_ESPECIES || null; }
  function getFeats()      { return global.LIVRO_ALMA_TALENTOS || null; }
  function getArmas()      { return global.GRIMORIO_ARMAS || null; }
  function getMats()       { return global.GRIMORIO_MATERIAIS || null; }
  function getMods()       { return global.GRIMORIO_MODS || global.GRIMORIO_MODIFICACOES || null; }
  function getMonsters()   { return global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO || null; }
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

  function enhanceScope(el) {
    const gl = getGlossary();
    if (gl && el && typeof gl.enhanceContainer === "function") {
      gl.enhanceContainer(el);
    }
  }

  function recordInDice(payload) {
    const dice = getDice();
    if (dice && typeof dice.recordExternalRoll === "function") {
      dice.recordExternalRoll(payload);
    }
  }

  function isGm() {
    const st = getStore();
    return Boolean(st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked());
  }

  function rollDie(sides) {
    const s = Math.max(2, parseInt(sides, 10) || 20);
    const dice = getDice();
    if (dice && typeof dice.rollDie === "function") return dice.rollDie(s);
    const st = getStore();
    if (st && typeof st.rollDie === "function") return st.rollDie(s);
    if (global.GRIMORIO_RNG && typeof global.GRIMORIO_RNG.rollDie === "function") return global.GRIMORIO_RNG.rollDie(s);
    return Math.floor(Math.random() * s) + 1;
  }

  function rollD20Mode(mode) {
    const r1 = rollDie(20);
    if (mode === "adv") {
      const r2 = rollDie(20);
      return { chosen: Math.max(r1, r2), rolls: [r1, r2] };
    }
    if (mode === "dis") {
      const r2 = rollDie(20);
      return { chosen: Math.min(r1, r2), rolls: [r1, r2] };
    }
    return { chosen: r1, rolls: [r1] };
  }

  function rollExpr(expr, isCrit) {
    const raw = String(expr || "1d4").trim();
    const parts = raw.split("+").map((p) => p.trim()).filter(Boolean);
    let total = 0;
    const chunks = [];
    parts.forEach((p) => {
      const m = p.match(/^(\d+)d(\d+)$/i);
      if (m) {
        const cnt = parseInt(m[1], 10) * (isCrit ? 2 : 1);
        const sides = parseInt(m[2], 10);
        let sub = 0;
        for (let i = 0; i < cnt; i++) sub += rollDie(sides);
        total += sub;
        chunks.push(`${cnt}d${sides}=${sub}`);
      } else {
        const n = parseInt(p, 10);
        if (Number.isFinite(n)) {
          total += n;
          chunks.push(String(n));
        }
      }
    });
    return { total: Math.max(1, total), text: chunks.join("+") };
  }

  function pushLog(html, cls) {
    state.logs.unshift({
      r: state.round,
      html,
      cls: cls || ""
    });
    if (state.logs.length > 35) state.logs.length = 35;
  }

  function addFloater(gridX, gridY, text, color) {
    state.floaters.push({
      x: gridX * CELL_PX + CELL_PX / 2,
      y: gridY * CELL_PX + 10,
      text,
      color: color || "#ffd700",
      ttl: 18
    });
  }

  function syncTacticalDefaultsFromStore() {
    if (state.tacticalOptsInitialized) return;
    const st = getStore();
    if (!st || typeof st.isRuleEnabled !== "function") return;
    state.tacticalOptsInitialized = true;
    state.useBrutalCrits = Boolean(st.isRuleEnabled("optCriticosBrutais"));
    state.useGlancingBlow = Boolean(st.isRuleEnabled("optAtaqueRaspao"));
    state.useRule50 = Boolean(st.isRuleEnabled("optRegra50"));
  }

  function addEnemyCondition(condObj) {
    if (!condObj || !condObj.id) return;
    if (!state.enemyConditions.some((c) => c.id === condObj.id)) {
      state.enemyConditions.push({
        id: condObj.id,
        name: condObj.name || condObj.id,
        icon: condObj.icon || "⚠️"
      });
    }
  }

  function enemyHasCondition(condId) {
    return state.enemyConditions.some((c) => c.id === condId);
  }

  /* --------------------------------------------------------------------------
     2. MODAL DE CRÍTICO BRUTAL INTEGRADO AO ALVO DA ARENA & CENTRAL 5.5e
     -------------------------------------------------------------------------- */
  function openArenaBrutalCritModal(defaultDmgType, weaponName, prof, target) {
    const sh = getShell();
    const extra = getExtraRules();
    if (!sh || !extra || typeof extra.rollBrutalCrit !== "function") {
      toast("⚠️ Tabela de Críticos Brutais não carregada.");
      return;
    }

    const types = extra.BRUTAL_CRIT_DAMAGE_TYPES || [];
    const neutrals = extra.NEUTRAL_CRIT_EFFECTS || [];
    let selectedType = extra.resolveDamageTypeKey(defaultDmgType || "cortante");
    let lastResult = null;

    const renderModal = () => {
      const body = sh.openDialog(`💥 Crítico Brutal — ${weaponName || "Arena"}`, `
        <div class="no-glossary">
          <p class="muted-note" style="margin-bottom:0.5rem;">Escolha <strong>1 Efeito Crítico Neutro</strong> ou role <strong>1d100</strong> na tabela do tipo de dano causado. Condições roladas podem ser aplicadas diretamente ao alvo da Arena.</p>

          <div class="parchment-box" style="margin-bottom:0.6rem;">
            <div class="box-header" style="margin-bottom:0.35rem;">
              <strong>🎲 Rolar Tabela d100 (13 Tipos de Dano)</strong>
              <span class="badge badge-wax">Alvo: ${esc(target ? target.name : "Alvo")}</span>
            </div>
            <div class="inline-controls wrap">
              <select id="ar-bc-dmg-type" name="arenaBrutalCritType" style="flex:1;">
                ${types.map((t) => `<option value="${esc(t.id)}" ${t.id === selectedType ? "selected" : ""}>${t.icon} ${esc(t.name)} (${esc(t.group)})</option>`).join("")}
              </select>
              <button type="button" id="btn-ar-bc-roll" class="btn btn-wax">🎲 Rolar 1d100</button>
            </div>

            ${lastResult ? `
              <div class="feature-card" style="margin-top:0.55rem; border-left-color:var(--wax); background:rgba(143,29,36,0.08);">
                <div class="box-header" style="margin-bottom:0.15rem;">
                  <strong>${lastResult.damageTypeIcon} ${esc(lastResult.title)}</strong>
                  <span class="badge badge-gold">d100 = ${lastResult.roll} (${esc(lastResult.range)})</span>
                </div>
                <p style="margin:0; font-size:0.86rem;">${esc(lastResult.effect)}</p>
                ${lastResult.conditionObj ? `
                  <div class="inline-controls wrap" style="margin-top:0.4rem; justify-content:space-between;">
                    <span class="muted-note">🩸 Condição: <strong>${lastResult.conditionObj.icon} ${esc(lastResult.conditionObj.name)}</strong></span>
                    <button type="button" id="btn-ar-bc-apply-cond" class="btn btn-emerald btn-sm">+ Aplicar no Alvo</button>
                  </div>` : ""}
              </div>` : ""}
          </div>

          <div class="parchment-box">
            <div class="box-header" style="margin-bottom:0.3rem;">
              <strong>⚔️ Ou escolha 1 Efeito Crítico Neutro</strong>
            </div>
            <div style="display:flex; flex-direction:column; gap:0.3rem;">
              ${neutrals.map((n) => `
                <button type="button" class="vault-item" style="cursor:pointer; text-align:left; margin:0;" data-ar-bc-neutral="${esc(n.id)}">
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
      const sel = body.querySelector("#ar-bc-dmg-type");
      if (sel) sel.onchange = (e) => { selectedType = e.target.value; };

      body.querySelector("#btn-ar-bc-roll").onclick = () => {
        lastResult = extra.rollBrutalCrit(selectedType);
        playSfx("crit");
        pushLog(
          `💥 <strong>Crítico Brutal (${esc(lastResult.damageTypeName)} • d100=${lastResult.roll}):</strong> <strong>${esc(lastResult.title)}</strong> — ${esc(lastResult.effect)}`,
          "log-warn"
        );
        recordInDice({
          label: `Crítico Brutal (${lastResult.damageTypeName})`,
          source: "Arena 2D",
          expression: "1d100",
          total: lastResult.roll,
          breakdown: `${lastResult.title} (${lastResult.range}) — ${lastResult.effect}`,
          isCrit: true,
          damageType: lastResult.damageTypeId
        });
        renderModal();
        render(prof);
      };

      const btnApply = body.querySelector("#btn-ar-bc-apply-cond");
      if (btnApply && lastResult && lastResult.conditionObj) {
        btnApply.onclick = () => {
          addEnemyCondition(lastResult.conditionObj);
          playSfx("seal");
          pushLog(`🩸 Condição <strong>${esc(lastResult.conditionObj.name)}</strong> aplicada a ${esc(target ? target.name : "Alvo")}!`, "log-warn");
          toast(`🩸 ${esc(lastResult.conditionObj.name)} aplicada no alvo!`);
          sh.closeDialog();
          render(prof);
        };
      }

      body.querySelectorAll("[data-ar-bc-neutral]").forEach((btn) => {
        btn.onclick = () => {
          const picked = neutrals.find((x) => x.id === btn.dataset.arBcNeutral);
          if (!picked) return;
          playSfx("crit");
          pushLog(`💥 <strong>Crítico Neutro (${esc(picked.name)}):</strong> ${esc(picked.summary)}`, "log-hit");
          recordInDice({
            label: `Crítico Neutro: ${picked.name}`,
            source: "Arena 2D",
            expression: "Crítico",
            total: picked.name,
            breakdown: picked.summary,
            isCrit: true
          });
          toast(`💥 Crítico Neutro: <strong>${esc(picked.name)}</strong>!`);
          sh.closeDialog();
          render(prof);
        };
      });
    };

    renderModal();
  }

  /* --------------------------------------------------------------------------
     3. RESOLUÇÃO DE HERÓI, ARMAS REAIS (INCL. 40 ESPÉCIES) & ALVOS
     -------------------------------------------------------------------------- */
  function getClassLevel(prof, classId) {
    const list = (prof && prof.character && Array.isArray(prof.character.classes)) ? prof.character.classes : [];
    return list
      .filter((c) => c && norm(c.classId) === norm(classId))
      .reduce((acc, c) => acc + Math.max(0, parseInt(c.level, 10) || 0), 0);
  }

  function getHeroCombatContext(prof) {
    const st = getStore();
    const prereq = getPrereq();
    const spApi = getSpecies();
    const featApi = getFeats();
    const armApi = getArmas();
    const matApi = getMats();
    const modApi = getMods();
    const titApi = getTitles();
    const ch = prof.character || {};

    const totalLvl = (st && typeof st.getProfileTotalLevel === "function") ? st.getProfileTotalLevel(prof) : 1;
    const bp = (st && typeof st.getBP === "function") ? st.getBP(totalLvl) : (Math.ceil(totalLvl / 4) + 1);
    const finals = (prereq && typeof prereq.getEffectiveAttributes === "function")
      ? prereq.getEffectiveAttributes(prof).finals
      : (ch.finalAttrs || ch.baseAttrs || { FOR: 10, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 });

    const titleBon = (titApi && typeof titApi.computeTitleMechanicalBonuses === "function")
      ? titApi.computeTitleMechanicalBonuses(prof)
      : { acFlatBonus: 0, meleeAtkBonus: 0, unarmedDmgBonus: 0, slashingAtkBonus: 0, slashingThunderBonus: 0, weaponCritRange: 20, swordDoubleAttrMod: false };

    const featMech = (featApi && typeof featApi.getFeatMechanicalBonuses === "function")
      ? featApi.getFeatMechanicalBonuses(prof)
      : {};

    let ac = 10 + getMod(finals.DES);
    if (prereq && typeof prereq.computeAC === "function") {
      const r = prereq.computeAC(prof);
      if (r && Number.isFinite(Number(r.ac))) ac = Number(r.ac) + (Number(titleBon.acFlatBonus) || 0);
    } else if (prereq && typeof prereq.computeArmorClass === "function") {
      const r = prereq.computeArmorClass(prof);
      if (r && Number.isFinite(Number(r.total))) ac = Number(r.total);
    }

    const initInfo = (prereq && typeof prereq.computeInitiative === "function")
      ? prereq.computeInitiative(prof)
      : { total: getMod(finals.DES), breakdown: `DES ${fmtMod(getMod(finals.DES))}` };

    let speedM = 9;
    let flySpeed = 0;
    let swimSpeed = 0;
    let climbSpeed = 0;
    let flyBlocked = false;
    if (prereq && typeof prereq.computeSpeed === "function") {
      const r = prereq.computeSpeed(prof);
      if (r && Number.isFinite(Number(r.speed))) {
        speedM = Number(r.speed);
        flySpeed = Number(r.flySpeed) || 0;
        swimSpeed = Number(r.swimSpeed) || 0;
        climbSpeed = Number(r.climbSpeed) || 0;
        flyBlocked = Boolean(r.flyBlocked);
      }
    } else if (prereq && typeof prereq.computeSpeedMeters === "function") {
      const r = prereq.computeSpeedMeters(prof);
      if (r && Number.isFinite(Number(r.total))) speedM = Number(r.total);
    }

    const vit = ch.vitals || {};
    const hpMax = Math.max(1, Number(ch.hpMax != null ? ch.hpMax : vit.hpMax) || 10);
    const hpRealRaw = ch.hpCurrent != null ? ch.hpCurrent : vit.hpCurrent;
    const hpReal = Math.max(0, Math.min(hpMax, hpRealRaw != null ? Number(hpRealRaw) : hpMax));
    const hpTemp = Math.max(0, Number(ch.hpTemp != null ? ch.hpTemp : vit.hpTemp) || 0);

    const isBugbear = norm(ch.speciesId) === "bugurso";
    const invItems = (prof.inventory && Array.isArray(prof.inventory.items)) ? prof.inventory.items : [];
    const weaponItems = invItems.filter((it) => it && (Number(it.qty) || 0) > 0 && (it.weaponId || it.category === "weapon"));
    const equippedWeaponCount = weaponItems.filter((it) => it.equipped).length;
    const weapons = [];

    weaponItems.forEach((it) => {
      const def = (armApi && it.weaponId && typeof armApi.resolveItem === "function")
        ? armApi.resolveItem(it.weaponId)
        : (armApi && it.weaponId && typeof armApi.getById === "function" ? armApi.getById(it.weaponId) : null);

      const rel = (prof.relics && prof.relics.byItemId && prof.relics.byItemId[it.id]) || null;
      const mods = (rel && Array.isArray(rel.modifications) && rel.modifications.length) ? rel.modifications : (it.modifications || []);
      const matIds = (rel && Array.isArray(rel.materials) && rel.materials.length) ? rel.materials : (it.materials || [it.materialId || "ferro"]);
      const props = (modApi && def && typeof modApi.getEffectiveProperties === "function")
        ? modApi.getEffectiveProperties(def, mods)
        : ((def && def.properties) || []);

      const propsNorm = props.map(norm);
      const isFinesse = propsNorm.some((p) => p.includes("acuidade"));
      const isRanged = (def && def.category === "Distância") || propsNorm.some((p) => p.includes("municao"));
      const isReach = propsNorm.some((p) => p.includes("alcance"));
      const isThrown = propsNorm.some((p) => p.includes("arremesso"));
      const isTension = propsNorm.some((p) => p.includes("tensao"));
      const isHeavy = propsNorm.some((p) => p.includes("pesada"));
      const isTwoHanded = propsNorm.some((p) => p.includes("duas maos"));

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
      const rangedFeatAtk = isRanged ? (Number(featMech.rangedAttackBonus) || 0) : 0;
      const heavyFeatDmg = (isHeavy && featMech.heavyWeaponDamageAddBP) ? bp : 0;
      const duelFeatDmg = (!isRanged && !isTwoHanded && equippedWeaponCount <= 1 && featMech.duelingDamageBonus)
        ? Number(featMech.duelingDamageBonus)
        : 0;
      const thrownFeatDmg = (isThrown && featMech.thrownDamageBonus) ? Number(featMech.thrownDamageBonus) : 0;

      const atkBonus = attrMod + extraAttr + bp + magicBonus + matAtk + durPen +
        (!isRanged ? (titleBon.meleeAtkBonus || 0) : 0) +
        (isSlashing ? (titleBon.slashingAtkBonus || 0) : 0) +
        rangedFeatAtk;

      const dmgBonus = attrMod + extraAttr + magicBonus + matDmg + durPen + heavyFeatDmg + duelFeatDmg + thrownFeatDmg;
      const dmgDie = (modApi && def && typeof modApi.getEffectiveDamageDie === "function")
        ? modApi.getEffectiveDamageDie(def, mods, false)
        : ((def && (def.damageDie || def.dmg)) || "1d6");

      const extraDice = [];
      if (grau >= 2 && rel && rel.element) extraDice.push({ dice: grau >= 4 ? "1d8" : "1d6", type: rel.element });
      if (matCombat && matCombat.weapon.extraDamageDice) extraDice.push(...matCombat.weapon.extraDamageDice);

      const flatElem = [];
      if (matCombat && matCombat.weapon.flatElemental) flatElem.push(...matCombat.weapon.flatElemental);
      if (isSlashing && titleBon.slashingThunderBonus) flatElem.push({ amount: titleBon.slashingThunderBonus, type: "Trovejante" });

      const critMin = Math.max(16, Math.min(titleBon.weaponCritRange || 20, 20 - ((matCombat && matCombat.weapon.critRangeBonus) || 0)));
      const baseMeleeRange = isReach ? 3 : 1.5;
      const rangeM = isRanged ? 18 : (isThrown ? 6 : baseMeleeRange + (isBugbear ? 1.5 : 0));

      weapons.push({
        id: it.id,
        name: (rel && rel.customName) || it.name,
        equipped: Boolean(it.equipped),
        attrKey,
        atkBonus,
        dmgDie,
        dmgBonus,
        dmgType,
        extraDice,
        flatElem,
        critMin,
        rangeM,
        isRanged,
        hasPowerAttack: Boolean(matCombat && matCombat.resolved && matCombat.resolved.flags && matCombat.resolved.flags.powerAttack),
        hardness: (matCombat && matCombat.resolved && matCombat.resolved.hardness) || "d6",
        oilProtected: Boolean(rel && rel.oilProtected),
        materials: matIds,
        grau
      });
    });

    weapons.sort((a, b) => (b.equipped ? 1 : 0) - (a.equipped ? 1 : 0));

    // Ataque Desarmado / Arma Natural das 40 Espécies
    const monkLvl = getClassLevel(prof, "monge");
    const lutLvl = getClassLevel(prof, "lutador");
    const martialLvl = Math.max(monkLvl, lutLvl);
    const dieRank = { "1": 1, "1d4": 4, "1d6": 6, "1d8": 8, "1d10": 10, "1d12": 12 };

    let unarmedDie = martialLvl >= 17 ? "1d12" : (martialLvl >= 11 ? "1d10" : (martialLvl >= 5 ? "1d8" : (martialLvl >= 1 ? "1d6" : "1d4")));
    if (featMech.unarmedMinDie && (dieRank[featMech.unarmedMinDie] || 0) > (dieRank[unarmedDie] || 0)) {
      unarmedDie = featMech.unarmedMinDie;
    }

    const racialNatural = (spApi && typeof spApi.getEffectiveUnarmedAttack === "function")
      ? spApi.getEffectiveUnarmedAttack(ch.speciesId, ch.subraceId)
      : null;

    let unarmedName = "Ataque Desarmado (5.5e)";
    let unarmedDmgType = "Concussão";
    if (racialNatural) {
      unarmedName = `Natural: ${racialNatural.name}`;
      unarmedDmgType = racialNatural.damageType || "Cortante";
      if ((dieRank[racialNatural.die] || 0) > (dieRank[unarmedDie] || 0)) {
        unarmedDie = racialNatural.die;
      }
    }

    const unarmedAttr = (monkLvl >= 1 && getMod(finals.DES) > getMod(finals.FOR)) ? "DES" : "FOR";
    const uMod = getMod(finals[unarmedAttr]);

    weapons.push({
      id: "unarmed_arena",
      name: unarmedName,
      equipped: true,
      attrKey: unarmedAttr,
      atkBonus: uMod + bp + (titleBon.meleeAtkBonus || 0),
      dmgDie: unarmedDie,
      dmgBonus: uMod + (titleBon.unarmedDmgBonus || 0),
      dmgType: unarmedDmgType,
      extraDice: [],
      flatElem: [],
      critMin: titleBon.weaponCritRange || 20,
      rangeM: 1.5 + (isBugbear ? 1.5 : 0),
      isRanged: false,
      hasPowerAttack: false,
      hardness: "∞",
      oilProtected: false,
      materials: [],
      grau: 0
    });

    return {
      totalLvl, bp, finals, ac, initInfo,
      speedM, flySpeed, swimSpeed, climbSpeed, flyBlocked,
      hpMax, hpReal, hpTemp, weapons,
      isBugbear
    };
  }

  function getAvailableTargets(prof) {
    const list = [Object.assign({}, TRAINING_DUMMY, { ac: state.dummyAc })];
    const monApi = getMonsters();
    const st = getStore();
    if (!monApi) return list;

    const camp = st && typeof st.getCampaign === "function" ? st.getCampaign() : null;
    const custom = (camp && Array.isArray(camp.customCreatures)) ? camp.customCreatures : [];

    if (isGm() && typeof monApi.getAll === "function") {
      monApi.getAll(custom).forEach((m) => list.push(m));
    } else if (typeof monApi.filterCreatures === "function") {
      monApi.filterCreatures({}, prof, custom).forEach((m) => list.push(m));
    }
    return list;
  }

  function getDistanceMeters() {
    const dx = Math.abs(state.heroPos.x - state.enemyPos.x);
    const dy = Math.abs(state.heroPos.y - state.enemyPos.y);
    return Math.max(dx, dy) * CELL_METERS;
  }

  function getMonsterEffectiveDefense(target, enemyIsVuln) {
    const dmgApi = getDamage();
    const base = (dmgApi && typeof dmgApi.getMonsterDefenseSummary === "function")
      ? dmgApi.getMonsterDefenseSummary(target)
      : { resistances: [], immunities: [], vulnerabilities: [], flags: {} };

    const res = new Set(base.resistances || []);
    const imm = new Set(base.immunities || []);
    const vul = new Set(base.vulnerabilities || []);

    if (enemyIsVuln && dmgApi && Array.isArray(dmgApi.DAMAGE_TYPES)) {
      dmgApi.DAMAGE_TYPES.forEach((t) => vul.add(t.id));
    }
    if (enemyHasCondition("ensopado")) {
      vul.add("frio");
      vul.add("eletrico");
      res.add("fogo");
    }

    return {
      resistances: Array.from(res),
      immunities: Array.from(imm),
      vulnerabilities: Array.from(vul),
      flags: Object.assign({}, base.flags || {}, {
        soaked: enemyHasCondition("ensopado"),
        flammable: enemyHasCondition("inflamavel")
      })
    };
  }

  function applyTypedDamageThroughEngine(rawAmount, damageType, defSummary) {
    const dmgApi = getDamage();
    if (dmgApi && typeof dmgApi.calculateDamage === "function") {
      const calc = dmgApi.calculateDamage(rawAmount, damageType, defSummary, { hpCurrent: 9999, hpMax: 9999, hpTemp: 0 });
      return {
        finalDamage: calc.finalDamage,
        relation: calc.relation,
        typeName: calc.damageTypeName
      };
    }
    return { finalDamage: Math.max(0, Math.floor(Number(rawAmount) || 0)), relation: "normal", typeName: damageType || "Físico" };
  }

  /* --------------------------------------------------------------------------
     4. DESENHO DO CANVAS TÁTICO 2D (12×7 CASAS = 18 m × 10,5 m)
     -------------------------------------------------------------------------- */
  function drawArenaCanvas(canvas, heroCtx, weapon, target) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = GRID_COLS * CELL_PX;
    const H = GRID_ROWS * CELL_PX;
    if (canvas.width !== W || canvas.height !== H) {
      canvas.width = W;
      canvas.height = H;
    }

    for (let y = 0; y < GRID_ROWS; y++) {
      for (let x = 0; x < GRID_COLS; x++) {
        ctx.fillStyle = (x + y) % 2 === 0 ? "#241b16" : "#2b201a";
        ctx.fillRect(x * CELL_PX, y * CELL_PX, CELL_PX, CELL_PX);

        const distHeroM = Math.max(Math.abs(x - state.heroPos.x), Math.abs(y - state.heroPos.y)) * CELL_METERS;
        const remMove = Math.max(0, heroCtx.speedM - state.heroMovedM);
        if (distHeroM > 0 && distHeroM <= remMove && !(x === state.enemyPos.x && y === state.enemyPos.y)) {
          ctx.fillStyle = (heroCtx.flySpeed > 0 && !heroCtx.flyBlocked)
            ? "rgba(168, 85, 247, 0.14)"
            : "rgba(46, 160, 100, 0.14)";
          ctx.fillRect(x * CELL_PX + 1, y * CELL_PX + 1, CELL_PX - 2, CELL_PX - 2);
        }

        if (weapon && distHeroM > 0 && distHeroM <= weapon.rangeM) {
          ctx.strokeStyle = "rgba(223, 177, 79, 0.35)";
          ctx.lineWidth = 1;
          ctx.strokeRect(x * CELL_PX + 2, y * CELL_PX + 2, CELL_PX - 4, CELL_PX - 4);
        }

        ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
        ctx.lineWidth = 1;
        ctx.strokeRect(x * CELL_PX, y * CELL_PX, CELL_PX, CELL_PX);
      }
    }

    const hx = state.heroPos.x * CELL_PX + CELL_PX / 2;
    const hy = state.heroPos.y * CELL_PX + CELL_PX / 2;
    const ex = state.enemyPos.x * CELL_PX + CELL_PX / 2;
    const ey = state.enemyPos.y * CELL_PX + CELL_PX / 2;
    const distM = getDistanceMeters();
    const inRange = weapon && distM <= weapon.rangeM;

    ctx.save();
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = inRange ? "#dfb14f" : "#d9534f";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(hx, hy);
    ctx.lineTo(ex, ey);
    ctx.stroke();
    ctx.restore();

    const mx = (hx + ex) / 2;
    const my = (hy + ey) / 2;
    ctx.fillStyle = "rgba(18, 12, 8, 0.85)";
    ctx.fillRect(mx - 26, my - 10, 52, 18);
    ctx.fillStyle = inRange ? "#ffd700" : "#ff8a8a";
    ctx.font = "bold 11px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`${distM.toFixed(1)} m`, mx, my + 3);

    const heroBloodied = state.heroSimHp > 0 && state.heroSimHp <= Math.floor(state.heroSimHpMax / 2);
    const enemyBloodied = state.enemyHp > 0 && state.enemyHp <= Math.floor(state.enemyHpMax / 2);
    const enemyVuln = enemyHasCondition("vulneravel") || (state.useRule50 && state.enemyBloodiedRound != null && state.round > state.enemyBloodiedRound);

    drawToken(
      ctx, hx, hy,
      "#266b47",
      heroBloodied ? "#ef4444" : "#dfb14f",
      (heroCtx.flySpeed > 0 && !heroCtx.flyBlocked) ? "🦅" : "🧙",
      state.heroSimHp, state.heroSimHpMax, "Herói"
    );

    const enemyAlive = state.enemyHp > 0;
    drawToken(
      ctx, ex, ey,
      enemyAlive ? "#8f1d24" : "#444444",
      enemyVuln ? "#ff5252" : (enemyBloodied ? "#f97316" : "#f5d08a"),
      enemyAlive ? (enemyVuln ? "💥" : "🎯") : "💀",
      state.enemyHp, state.enemyHpMax,
      target ? target.name.slice(0, 14) : "Alvo"
    );

    state.floaters.forEach((fl) => {
      ctx.save();
      ctx.font = "bold 14px sans-serif";
      ctx.textAlign = "center";
      ctx.fillStyle = "#000000";
      ctx.fillText(fl.text, fl.x + 1, fl.y + 1);
      ctx.fillStyle = fl.color;
      ctx.fillText(fl.text, fl.x, fl.y);
      ctx.restore();
    });
  }

  function drawToken(ctx, cx, cy, fill, stroke, glyph, hp, hpMax, label) {
    ctx.beginPath();
    ctx.arc(cx, cy, 17, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = stroke;
    ctx.stroke();

    ctx.font = "16px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(glyph, cx, cy + 1);

    const pct = Math.max(0, Math.min(1, hp / Math.max(1, hpMax)));
    const bw = 38;
    ctx.fillStyle = "rgba(0,0,0,0.75)";
    ctx.fillRect(cx - bw / 2, cy - 26, bw, 6);
    ctx.fillStyle = pct > 0.5 ? "#2ecc71" : (pct > 0.25 ? "#f1c40f" : "#e74c3c");
    ctx.fillRect(cx - bw / 2 + 1, cy - 25, Math.round((bw - 2) * pct), 4);

    ctx.font = "bold 10px sans-serif";
    ctx.fillStyle = "#f9f1de";
    ctx.textBaseline = "alphabetic";
    ctx.fillText(label, cx, cy + 28);
  }

  /* --------------------------------------------------------------------------
     5. INICIATIVA DO DUELO & COMBATE INTEGRADO AO DAMAGE-ENGINE + DICE-ENGINE
     -------------------------------------------------------------------------- */
  function rollDuelInitiative(prof, heroCtx, target) {
    const heroD20 = rollDie(20);
    const heroInit = heroD20 + (Number(heroCtx.initInfo && heroCtx.initInfo.total) || 0);

    const targetBonus = target && target.initBonus != null
      ? Number(target.initBonus)
      : (target && target.attrs && target.attrs.DES != null ? getMod(target.attrs.DES) : 0);
    const enemyD20 = rollDie(20);
    const enemyInit = enemyD20 + targetBonus;

    const heroFirst = heroInit >= enemyInit;
    state.initiativeSummary = heroFirst
      ? `⚡ Herói age primeiro (${heroInit} vs ${enemyInit})`
      : `🎯 ${target.name.slice(0, 18)} age primeiro (${enemyInit} vs ${heroInit})`;

    playSfx("dice");
    pushLog(
      `⚡ <strong>Iniciativa do Duelo:</strong> ${esc(prof.character.name)} <strong>${heroInit}</strong> (d20=${heroD20}${fmtMod(heroCtx.initInfo.total)}) vs ${esc(target.name)} <strong>${enemyInit}</strong> (d20=${enemyD20}${fmtMod(targetBonus)}) → <strong>${heroFirst ? "Herói começa!" : `${esc(target.name)} começa!`}</strong>`,
      heroFirst ? "log-hit" : "log-warn"
    );

    recordInDice({
      label: `Iniciativa Arena (${prof.character.name} vs ${target.name})`,
      source: "Arena 2D",
      expression: `1d20${fmtMod(heroCtx.initInfo.total)}`,
      total: heroInit,
      breakdown: `Herói ${heroInit} vs Alvo ${enemyInit} (${heroFirst ? "Herói primeiro" : "Alvo primeiro"})`
    });

    toast(state.initiativeSummary);
  }

  function relationTag(rel) {
    if (rel === "immune") return " ⛔IMUNE";
    if (rel === "resistant") return " 🛡️½";
    if (rel === "vulnerable") return " ⚠️×2";
    if (rel === "canceled") return " ⚖️Normal";
    return "";
  }

  function performHeroAttack(prof, heroCtx, weapon, target) {
    if (!weapon || !target) return null;
    const distM = getDistanceMeters();
    if (distM > weapon.rangeM) {
      playSfx("jam");
      toast(`📏 Alvo fora de alcance (${distM.toFixed(1)} m > ${weapon.rangeM} m). Clique no grid para aproximar-se!`);
      return null;
    }

    const r = rollD20Mode(state.rollMode);
    const paAtk = (state.usePowerAttack && weapon.hasPowerAttack) ? -5 : 0;
    const paDmg = (state.usePowerAttack && weapon.hasPowerAttack) ? 10 : 0;
    const isCrit = r.chosen >= weapon.critMin;
    const isFumble = r.chosen === 1;
    const atkTotal = r.chosen + weapon.atkBonus + paAtk;
    const targetAc = target.id === "dummy_treino" ? state.dummyAc : (Number(target.ac) || 12);
    const isGlancing = !isCrit && !isFumble && state.useGlancingBlow && atkTotal === targetAc;
    const hit = isCrit || (!isFumble && atkTotal >= targetAc);

    state.stats.attacks += 1;
    state.floaters = [];

    if (!hit) {
      playSfx(isFumble ? "jam" : "click");
      addFloater(state.enemyPos.x, state.enemyPos.y, isFumble ? "FALHA CRÍTICA!" : "ERROU", "#ff8a8a");
      pushLog(
        `💨 <strong>${esc(weapon.name)}</strong> errou ${esc(target.name)} (Acerto ${atkTotal} vs CA ${targetAc} • d20=${r.rolls.join("/")}).`,
        "log-warn"
      );
      recordInDice({
        label: `Arena: ${weapon.name} → ${target.name}`,
        source: "Arena 2D",
        expression: `1d20${fmtMod(weapon.atkBonus + paAtk)}`,
        total: atkTotal,
        breakdown: `Errou (CA ${targetAc}) • d20[${r.rolls.join("/")}]`,
        mode: state.rollMode,
        isFumble
      });
      return null;
    }

    state.stats.hits += 1;
    if (isCrit) state.stats.crits += 1;
    if (isGlancing) state.stats.glancing += 1;

    const enemyIsVuln = enemyHasCondition("vulneravel") || (state.useRule50 && state.enemyBloodiedRound != null && state.round > state.enemyBloodiedRound);
    const targetDef = getMonsterEffectiveDefense(target, enemyIsVuln);

    // 1. Dano base da arma (já passando por Resistência/Imunidade/Vulnerabilidade)
    const baseRoll = rollExpr(weapon.dmgDie, isCrit);
    const rawBase = Math.max(1, baseRoll.total + weapon.dmgBonus + paDmg);
    const baseApplied = applyTypedDamageThroughEngine(rawBase, weapon.dmgType, targetDef);

    let dmgTotal = baseApplied.finalDamage;
    const breakdownParts = [
      `${baseRoll.text}${fmtMod(weapon.dmgBonus + paDmg)} ${weapon.dmgType}${relationTag(baseApplied.relation)}`
    ];

    // 2. Dados elementais extras (Relíquia / Material)
    (weapon.extraDice || []).forEach((ed) => {
      const er = rollExpr(ed.dice, isCrit);
      const resE = applyTypedDamageThroughEngine(er.total, ed.type, targetDef);
      dmgTotal += resE.finalDamage;
      breakdownParts.push(`+${resE.finalDamage} ${ed.type}${relationTag(resE.relation)}`);
    });

    // 3. Dano elemental fixo (Títulos / Materiais)
    (weapon.flatElem || []).forEach((fl) => {
      const resF = applyTypedDamageThroughEngine(Number(fl.amount) || 0, fl.type, targetDef);
      dmgTotal += resF.finalDamage;
      breakdownParts.push(`+${resF.finalDamage} ${fl.type}${relationTag(resF.relation)}`);
    });

    const tags = [];
    if (isCrit) tags.push("🌟 <strong>CRÍTICO!</strong>");
    if (isGlancing && dmgTotal > 0) {
      dmgTotal = Math.max(1, Math.floor(dmgTotal / 2));
      tags.push("⚡ <strong>RASPÃO (½)</strong>");
    }
    if (enemyIsVuln) tags.push("🎯 <strong>ALVO VULNERÁVEL</strong>");

    state.stats.totalDmg += dmgTotal;
    if (dmgTotal > state.stats.maxHit) state.stats.maxHit = dmgTotal;
    state.enemyHp = Math.max(0, state.enemyHp - dmgTotal);

    const floaterLabel = dmgTotal === 0
      ? "IMUNE (0)!"
      : (isCrit ? `CRÍTICO −${dmgTotal}!` : (isGlancing ? `RASPÃO −${dmgTotal}` : `−${dmgTotal}`));
    const floaterCol = dmgTotal === 0 ? "#94a3b8" : (isCrit ? "#ffd700" : (isGlancing ? "#f5c26b" : "#ff6b6b"));

    playSfx(dmgTotal === 0 ? "click" : (isCrit ? "crit" : "hit"));
    addFloater(state.enemyPos.x, state.enemyPos.y, floaterLabel, floaterCol);
    pushLog(
      `⚔️ ${tags.join(" ")}${tags.length ? " " : ""}<strong>${esc(weapon.name)}</strong> acertou ${esc(target.name)} (${atkTotal} vs CA ${targetAc}) → <strong>${dmgTotal} de dano</strong> [${esc(breakdownParts.join(" "))}]!`,
      "log-hit"
    );

    recordInDice({
      label: `Arena: ${weapon.name} → ${target.name}`,
      source: "Arena 2D",
      expression: `1d20${fmtMod(weapon.atkBonus + paAtk)}`,
      total: atkTotal,
      breakdown: `CA ${targetAc} • Dano ${dmgTotal} [${breakdownParts.join(" ")}]`,
      mode: state.rollMode,
      isCrit,
      damageType: weapon.dmgType
    });

    if (state.enemyHp > 0 && state.enemyHp <= Math.floor(state.enemyHpMax / 2) && state.enemyBloodiedRound == null) {
      state.enemyBloodiedRound = state.round;
      pushLog(`🩸 <strong>${esc(target.name)}</strong> ficou <strong>Ensanguentado (≤50% PV)</strong>${state.useRule50 ? " — ficará Vulnerável (×2 dano) na próxima rodada!" : "!"}`, "log-warn");
    }

    if (state.enemyHp === 0) {
      pushLog(`🏆 <strong>${esc(target.name)}</strong> caiu a 0 PV na Rodada ${state.round}!`, "log-hit");
    }

    return isCrit ? { dmgType: weapon.dmgType, name: weapon.name } : null;
  }

  function performEnemyTurn(prof, heroCtx, target) {
    if (!target || state.enemyHp <= 0) {
      toast("ℹ️ O alvo já está a 0 PV — reinicie a Arena para novo duelo.");
      return;
    }

    let dotTotal = 0;
    if (enemyHasCondition("hemorragia")) { dotTotal += 3; pushLog(`🩸 <strong>Hemorragia:</strong> ${esc(target.name)} perde 3 PV.`, "log-hit"); }
    if (enemyHasCondition("queimando"))  { dotTotal += 3; pushLog(`🔥 <strong>Queimando:</strong> ${esc(target.name)} sofre 3 de dano de Fogo.`, "log-hit"); }
    if (dotTotal > 0) {
      state.enemyHp = Math.max(0, state.enemyHp - dotTotal);
      if (state.enemyHp === 0) {
        pushLog(`🏆 <strong>${esc(target.name)}</strong> caiu a 0 PV pelos ferimentos contínuos!`, "log-hit");
        return;
      }
    }

    const distCells = Math.max(Math.abs(state.heroPos.x - state.enemyPos.x), Math.abs(state.heroPos.y - state.enemyPos.y));
    if (distCells > 1) {
      const moveSteps = Math.min(distCells - 1, 4);
      for (let i = 0; i < moveSteps; i++) {
        const nx = state.enemyPos.x + (state.heroPos.x > state.enemyPos.x ? 1 : (state.heroPos.x < state.enemyPos.x ? -1 : 0));
        const ny = state.enemyPos.y + (state.heroPos.y > state.enemyPos.y ? 1 : (state.heroPos.y < state.enemyPos.y ? -1 : 0));
        if (!(nx === state.heroPos.x && ny === state.heroPos.y)) {
          state.enemyPos.x = nx;
          state.enemyPos.y = ny;
        }
      }
    }

    const act = (Array.isArray(target.actions) && target.actions.find((a) => a && (a.atkBonus != null || a.dmg))) || TRAINING_DUMMY.actions[0];
    const d20 = rollDie(20);
    const isCrit = d20 === 20;
    const atkBonus = Number(act.atkBonus) || 4;
    const atkTotal = d20 + atkBonus;
    const isGlancing = !isCrit && d20 !== 1 && state.useGlancingBlow && atkTotal === heroCtx.ac;
    state.floaters = [];

    if (isCrit || (d20 !== 1 && atkTotal >= heroCtx.ac)) {
      const dr = rollExpr(act.dmg || "1d6+2", isCrit);
      const dmgType = act.dmgType || "Concussão";
      const dmgApi = getDamage();
      const heroDef = (dmgApi && typeof dmgApi.getProfileDefenseSummary === "function")
        ? dmgApi.getProfileDefenseSummary(prof)
        : { resistances: [], immunities: [], vulnerabilities: [], flags: {} };

      const heroVuln50 = state.useRule50 && state.heroBloodiedRound != null && state.round > state.heroBloodiedRound;
      if (heroVuln50 && dmgApi && Array.isArray(dmgApi.DAMAGE_TYPES)) {
        const vulSet = new Set(heroDef.vulnerabilities || []);
        dmgApi.DAMAGE_TYPES.forEach((t) => vulSet.add(t.id));
        heroDef.vulnerabilities = Array.from(vulSet);
      }

      const applied = applyTypedDamageThroughEngine(dr.total, dmgType, heroDef);
      let dmg = applied.finalDamage;
      const tags = [];
      if (isCrit) tags.push("🌟 CRÍTICO!");
      if (isGlancing && dmg > 0) { dmg = Math.max(1, Math.floor(dmg / 2)); tags.push("Raspão ½"); }
      if (applied.relation !== "normal") tags.push(relationTag(applied.relation).trim());

      const tempAbsorb = Math.min(state.heroSimTemp, dmg);
      state.heroSimTemp = Math.max(0, state.heroSimTemp - tempAbsorb);
      const hpDmg = Math.max(0, dmg - tempAbsorb);
      state.heroSimHp = Math.max(0, state.heroSimHp - hpDmg);

      if (state.heroSimHp > 0 && state.heroSimHp <= Math.floor(state.heroSimHpMax / 2) && state.heroBloodiedRound == null) {
        state.heroBloodiedRound = state.round;
      }

      if (state.syncHeroHp && prof && prof.character) {
        const ch = prof.character;
        const st = getStore();
        const absReal = Math.min(Number(ch.hpTemp) || 0, dmg);
        ch.hpTemp = Math.max(0, (Number(ch.hpTemp) || 0) - absReal);
        ch.hpCurrent = Math.max(0, (Number(ch.hpCurrent) || 0) - Math.max(0, dmg - absReal));
        if (!ch.vitals) ch.vitals = {};
        ch.vitals.hpTemp = ch.hpTemp;
        ch.vitals.hpCurrent = ch.hpCurrent;
        if (st) {
          if (typeof st.syncCharacterCompatibility === "function") st.syncCharacterCompatibility(prof);
          st.save("arena:sync-hp");
          if (typeof st.notifyVitalsRecalc === "function") st.notifyVitalsRecalc(prof, "arena:sync-hp");
        }
        if (getShell()) getShell().renderHeaderAndChrome();
      }

      const activeConc = (prof && prof.spells && prof.spells.concentration) || null;
      const concDC = dmg > 0 ? Math.min(30, Math.max(10, Math.floor(dmg / 2))) : 0;

      playSfx(dmg === 0 ? "click" : "hit");
      addFloater(state.heroPos.x, state.heroPos.y, dmg === 0 ? "IMUNE (0)" : `−${dmg}`, dmg === 0 ? "#94a3b8" : "#ff6b6b");
      pushLog(
        `🎯 <strong>${esc(target.name)}</strong> usou ${esc(act.name)} (${atkTotal} vs CA ${heroCtx.ac})${tags.length ? ` [${esc(tags.join(", "))}]` : ""} → <strong>${dmg} ${esc(dmgType)}</strong>!` +
        (activeConc && dmg > 0 ? ` • 🧠 <strong>Concentração (${esc(activeConc)}) CD ${concDC}</strong>` : ""),
        "log-warn"
      );

      recordInDice({
        label: `Arena: ${target.name} (${act.name}) → ${prof.character.name}`,
        source: "Arena 2D",
        expression: `1d20${fmtMod(atkBonus)}`,
        total: atkTotal,
        breakdown: `CA ${heroCtx.ac} • Dano ${dmg} ${dmgType}${applied.relation !== "normal" ? ` (${applied.relation})` : ""}`,
        isCrit,
        damageType: dmgType
      });

      if (activeConc && dmg > 0) {
        toast(`🧠 <strong>Concentração (${esc(activeConc)}):</strong> faça TR CON <strong>CD ${concDC}</strong>!`, 4500);
      }
    } else {
      playSfx("click");
      addFloater(state.heroPos.x, state.heroPos.y, "BLOQUEADO!", "#66d9ef");
      pushLog(`🛡️ <strong>${esc(target.name)}</strong> errou ${esc(act.name)} (${atkTotal} vs sua CA ${heroCtx.ac})!`, "log-hit");
    }

    state.round += 1;
    state.heroMovedM = 0;
  }

  function resetArenaCombat(heroCtx, target) {
    state.round = 1;
    state.initiativeSummary = "";
    state.heroPos = { x: 2, y: 3 };
    state.enemyPos = { x: 8, y: 3 };
    state.heroMovedM = 0;
    state.heroSimHpMax = heroCtx.hpMax;
    state.heroSimHp = heroCtx.hpReal;
    state.heroSimTemp = heroCtx.hpTemp;
    state.heroBloodiedRound = heroCtx.hpReal <= Math.floor(heroCtx.hpMax / 2) ? 0 : null;
    state.enemyHpMax = Number(target && target.hp) || 120;
    state.enemyHp = state.enemyHpMax;
    state.enemyBloodiedRound = null;
    state.enemyConditions = [];
    state.stats = { attacks: 0, hits: 0, glancing: 0, crits: 0, totalDmg: 0, maxHit: 0 };
    state.floaters = [];
    state.logs = [];
  }

  /* --------------------------------------------------------------------------
     6. SALA DE MEDITAÇÃO (SINTONIZAÇÃO 1H, DEEP CRYSTAL & DUREZA)
     -------------------------------------------------------------------------- */
  function renderMeditationHtml(prof, heroCtx) {
    const activeWeapon = heroCtx.weapons.find((w) => w.id === state.selectedWeaponId) || heroCtx.weapons[0];
    return `
      <div class="two-col-layout">
        <div class="parchment-box" style="text-align:center;">
          <h3>🧘 Círculo de Meditação &amp; Vínculo</h3>
          <p class="muted-note">Concentre sua energia para concluir Sintonização (1h), meditar em cristais psiônicos (10 min) ou inspecionar a integridade de uma Relíquia.</p>
          <canvas id="meditation-canvas" width="320" height="240" style="margin:0.65rem auto; display:block; border-radius:10px; border:2px solid var(--gold); background:#18101c; max-width:100%;"></canvas>
          <div class="inline-controls wrap no-glossary" style="justify-content:center;">
            <button type="button" id="btn-med-toggle" class="btn ${state.meditationRunning ? "btn-wax" : "btn-arcane"} btn-sm">
              ${state.meditationRunning ? "⏸️ Pausar Respiração" : "✨ Iniciar Meditação Guiada"}
            </button>
            <button type="button" id="btn-med-attune" class="btn btn-gold btn-sm">⏳ Concluir Sintonização (+1h)</button>
            <button type="button" id="btn-med-crystal" class="btn btn-emerald btn-sm">🔮 Meditar 10 min (Deep Crystal)</button>
          </div>
        </div>

        <div class="parchment-box">
          <div class="box-header">
            <h3>⚒️ Inspeção &amp; Teste de Dureza</h3>
            <span class="badge badge-steel">CSPRNG</span>
          </div>
          <label for="med-weapon-sel" class="mini-label no-glossary" style="display:block; margin-bottom:0.5rem;">Equipamento em Foco:
            <select id="med-weapon-sel" name="meditationWeaponSelect" style="width:100%; margin-top:0.2rem;">
              ${heroCtx.weapons.map((w) => `<option value="${esc(w.id)}" ${activeWeapon && w.id === activeWeapon.id ? "selected" : ""}>${esc(w.name)} (Dureza ${esc(w.hardness)})</option>`).join("")}
            </select>
          </label>
          ${activeWeapon ? `
            <div class="feature-card" style="border-left-color:var(--gold); margin-bottom:0.55rem;">
              <strong>${esc(activeWeapon.name)}</strong>
              <div class="tag-list" style="margin-top:0.25rem;">
                <span class="badge badge-steel">Dureza: ${esc(activeWeapon.hardness)}</span>
                <span class="badge badge-arcane">Grau ${activeWeapon.grau}</span>
                ${activeWeapon.oilProtected ? `<span class="badge badge-emerald">🧴 Óleo de Linhaça ATIVO</span>` : ""}
                <span class="badge badge-ink">Materiais: ${esc((activeWeapon.materials || []).join(", ") || "Padrão")}</span>
              </div>
            </div>
            <div class="inline-controls wrap no-glossary">
              <button type="button" id="btn-med-hardness" class="btn btn-wax" style="flex:1;">🎲 Rolar Teste de Dureza (${esc(activeWeapon.hardness)})</button>
              <button type="button" id="btn-med-goto-relics" class="btn btn-gold btn-sm">✨ Abrir Relíquias</button>
            </div>` : ""}
        </div>
      </div>`;
  }

  function startMeditationLoop() {
    stopMeditationLoop();
    const tick = () => {
      const cv = global.document.getElementById("meditation-canvas");
      if (!cv || !state.meditationRunning) { stopMeditationLoop(); return; }
      const ctx = cv.getContext("2d");
      state.meditationPulse += 0.04;
      const s = (Math.sin(state.meditationPulse) + 1) / 2;
      const W = cv.width, H = cv.height;
      ctx.clearRect(0, 0, W, H);

      const grad = ctx.createRadialGradient(W / 2, H / 2, 10, W / 2, H / 2, 120);
      grad.addColorStop(0, `rgba(180, 120, 255, ${0.25 + s * 0.45})`);
      grad.addColorStop(1, "rgba(24, 16, 28, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      ctx.beginPath();
      ctx.arc(W / 2, H / 2, 34 + s * 42, 0, Math.PI * 2);
      ctx.strokeStyle = "#dfb14f";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = "#f9f1de";
      ctx.font = "bold 14px Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText(Math.cos(state.meditationPulse) >= 0 ? "Inspire..." : "Expire...", W / 2, H / 2 + 5);

      state.meditationTimerId = global.requestAnimationFrame(tick);
    };
    state.meditationTimerId = global.requestAnimationFrame(tick);
  }

  function stopMeditationLoop() {
    if (state.meditationTimerId) {
      global.cancelAnimationFrame(state.meditationTimerId);
      state.meditationTimerId = null;
    }
  }

  /* --------------------------------------------------------------------------
     7. PONTE DIRETA DO BESTIÁRIO -> ARENA 2D (`openWithMonster`)
     -------------------------------------------------------------------------- */
  function openWithMonster(monsterId) {
    const st = getStore();
    const sh = getShell();
    const prof = st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null;
    if (!prof || !prof.character) {
      toast("⚠️ Selecione ou crie um personagem no Capítulo 0 antes de abrir a Arena 2D.");
      return false;
    }
    state.mode = "arena";
    state.selectedTargetId = monsterId || "dummy_treino";
    const heroCtx = getHeroCombatContext(prof);
    const targets = getAvailableTargets(prof);
    const target = targets.find((t) => t.id === state.selectedTargetId) || targets[0];
    resetArenaCombat(heroCtx, target);

    if (sh && typeof sh.switchView === "function") {
      sh.switchView("view-arena");
    } else {
      render(prof);
    }
    toast(`⚔️ <strong>${esc(target.name)}</strong> posicionado na Arena 2D!`);
    return true;
  }

  /* --------------------------------------------------------------------------
     8. RENDER PRINCIPAL DA VISÃO ARENA 2D & MEDITAÇÃO (v6.0)
     -------------------------------------------------------------------------- */
  function render(profOverride) {
    const root = global.document.getElementById("arena-root");
    const st = getStore();
    const sh = getShell();
    const dmgApi = getDamage();
    const prof = profOverride || (st && st.getActiveProfile ? st.getActiveProfile() : null);
    if (!root) return;

    if (!prof || !prof.character) {
      stopMeditationLoop();
      root.innerHTML = `<div style="text-align:center; padding:1rem;"><h3>🎯 Arena 2D &amp; Meditação</h3><p class="muted-note">Selecione ou crie um personagem no Capítulo 0 para entrar na Arena.</p></div>`;
      return;
    }

    syncTacticalDefaultsFromStore();
    const heroCtx = getHeroCombatContext(prof);
    if (!state.selectedWeaponId || !heroCtx.weapons.some((w) => w.id === state.selectedWeaponId)) {
      state.selectedWeaponId = heroCtx.weapons[0] ? heroCtx.weapons[0].id : null;
    }
    const activeWeapon = heroCtx.weapons.find((w) => w.id === state.selectedWeaponId) || heroCtx.weapons[0];

    const targets = getAvailableTargets(prof);
    if (!targets.some((t) => t.id === state.selectedTargetId)) state.selectedTargetId = "dummy_treino";
    const activeTarget = targets.find((t) => t.id === state.selectedTargetId) || targets[0];

    if (state.heroSimHpMax !== heroCtx.hpMax) {
      state.heroSimHpMax = heroCtx.hpMax;
      state.heroSimHp = heroCtx.hpReal;
      state.heroSimTemp = heroCtx.hpTemp;
    }

    const distM = getDistanceMeters();
    const avgDps = state.stats.attacks > 0 ? (state.stats.totalDmg / Math.max(1, state.round)).toFixed(1) : "0.0";
    const enemyBloodied = state.enemyHp > 0 && state.enemyHp <= Math.floor(state.enemyHpMax / 2);
    const targetDef = dmgApi && typeof dmgApi.getMonsterDefenseSummary === "function"
      ? dmgApi.getMonsterDefenseSummary(activeTarget)
      : { resistances: [], immunities: [], vulnerabilities: [] };

    root.innerHTML = `
      <div class="box-header no-glossary">
        <div>
          <h2>🎯 Arena Tática 2D &amp; Meditação</h2>
          <div class="tag-list" style="margin-top:0.2rem;">
            <span class="badge badge-emerald">🧙 ${esc(prof.character.name)} • CA ${heroCtx.ac} • ${heroCtx.speedM} m</span>
            ${heroCtx.flySpeed > 0 ? `<span class="badge badge-arcane">🦅 Voo ${heroCtx.flySpeed} m</span>` : ""}
            ${heroCtx.flyBlocked ? `<span class="badge badge-wax">🚫 Voo Bloqueado</span>` : ""}
            ${heroCtx.swimSpeed > 0 ? `<span class="badge badge-steel">🌊 Natação ${heroCtx.swimSpeed} m</span>` : ""}
            ${heroCtx.climbSpeed > 0 ? `<span class="badge badge-ink">🧗 Escalada ${heroCtx.climbSpeed} m</span>` : ""}
            ${heroCtx.isBugbear ? `<span class="badge badge-gold">Membros Longos (+1,5 m)</span>` : ""}
            <span class="badge badge-ink">Rodada ${state.round} • Distância: ${distM.toFixed(1)} m</span>
            ${state.initiativeSummary ? `<span class="badge badge-gold">${esc(state.initiativeSummary)}</span>` : ""}
          </div>
        </div>
        <div class="inline-controls wrap">
          <button type="button" id="btn-ar-init" class="btn btn-emerald btn-sm" title="Rolar Iniciativa do Duelo (Herói vs Alvo)">⚡ Iniciativa</button>
          <button type="button" id="btn-ar-dmgcalc" class="btn btn-wax btn-sm" title="Abrir Calculadora Inteligente de Dano para o Herói">🩸 Calc. Dano</button>
          <button type="button" id="btn-ar-brutal-manual" class="btn btn-gold btn-sm">💥 Crítico Brutal</button>
          <div class="segmented">
            <button type="button" class="seg-btn ${state.mode === "arena" ? "active" : ""}" id="btn-ar-mode-arena">⚔️ Arena 2D</button>
            <button type="button" class="seg-btn ${state.mode === "meditacao" ? "active" : ""}" id="btn-ar-mode-med">🧘 Meditação</button>
          </div>
        </div>
      </div>

      ${state.mode === "meditacao" ? renderMeditationHtml(prof, heroCtx) : `
        <div class="two-col-layout">
          <!-- ESQUERDA: GRID TÁTICO 2D CLICÁVEL -->
          <div>
            <div style="overflow-x:auto; border:2px solid var(--gold); border-radius:8px; background:#1c1410;">
              <canvas id="arena-grid-canvas" style="display:block; cursor:crosshair;"></canvas>
            </div>
            <div class="inline-controls wrap no-glossary" style="margin-top:0.45rem; justify-content:space-between;">
              <span class="muted-note" style="font-size:0.78rem;">Clique em qualquer casa destacada para mover (movido: ${state.heroMovedM.toFixed(1)}/${heroCtx.speedM} m).</span>
              <div class="inline-controls">
                <button type="button" id="btn-ar-next-turn" class="btn btn-gold btn-sm">⏭️ Turno do Alvo</button>
                <button type="button" id="btn-ar-reset" class="btn btn-ink btn-sm">↺ Reiniciar</button>
              </div>
            </div>

            <div class="tag-list no-glossary" style="margin-top:0.5rem;">
              <span class="badge badge-ink">Ataques: ${state.stats.attacks} (${state.stats.hits} acertos • ${state.stats.glancing} raspões • ${state.stats.crits} críticos)</span>
              <span class="badge badge-wax">Dano Total: ${state.stats.totalDmg}</span>
              <span class="badge badge-gold">Maior Golpe: ${state.stats.maxHit} • Média/Rod.: ${avgDps}</span>
            </div>

            ${(enemyBloodied || state.enemyConditions.length || targetDef.resistances.length || targetDef.immunities.length || targetDef.vulnerabilities.length) ? `
              <div class="tag-list" style="margin-top:0.4rem;">
                ${enemyBloodied ? `<span class="badge badge-wax">🩸 Alvo Ensanguentado (${state.enemyHp}/${state.enemyHpMax})</span>` : ""}
                ${targetDef.resistances.length ? `<span class="badge badge-emerald">🛡️ Alvo Resist.: ${esc(targetDef.resistances.join(", "))}</span>` : ""}
                ${targetDef.immunities.length ? `<span class="badge badge-steel">⛔ Alvo Imune: ${esc(targetDef.immunities.join(", "))}</span>` : ""}
                ${targetDef.vulnerabilities.length ? `<span class="badge badge-wax">⚠️ Alvo Vuln.: ${esc(targetDef.vulnerabilities.join(", "))}</span>` : ""}
                ${state.enemyConditions.map((c) => `
                  <button type="button" class="badge badge-gold" style="cursor:pointer; border:none;" data-ar-rm-econd="${esc(c.id)}" title="Clique para remover condição do alvo">
                    ${esc(c.icon)} ${esc(c.name)} ✕
                  </button>`).join("")}
              </div>` : ""}
          </div>

          <!-- DIREITA: CONTROLES TÁTICOS, REGRAS ADICIONAIS, ARMA, ALVO & LOG -->
          <div style="display:flex; flex-direction:column; gap:0.55rem;">
            <div class="field-pair no-glossary">
              <label for="ar-weapon-sel">Arma / Ataque Real
                <select id="ar-weapon-sel" name="arenaWeaponSelect">
                  ${heroCtx.weapons.map((w) => `<option value="${esc(w.id)}" ${activeWeapon && w.id === activeWeapon.id ? "selected" : ""}>${w.equipped ? "⚔️ " : ""}${esc(w.name)} (${fmtMod(w.atkBonus)} • ${w.rangeM} m)</option>`).join("")}
                </select>
              </label>
              <label for="ar-target-sel">Alvo na Arena (${isGm() ? "Bestiário GM" : "Treino & Elegíveis"})
                <select id="ar-target-sel" name="arenaTargetSelect">
                  ${targets.map((t) => `<option value="${esc(t.id)}" ${activeTarget.id === t.id ? "selected" : ""}>${esc(t.name)} (CA ${t.id === "dummy_treino" ? state.dummyAc : t.ac} • ND ${t.cr})</option>`).join("")}
                </select>
              </label>
            </div>

            ${activeTarget.id === "dummy_treino" ? `
              <label for="ar-dummy-ac" class="inline-field no-glossary">CA do Boneco de Treino:
                <input type="number" id="ar-dummy-ac" name="arenaDummyAc" min="8" max="26" value="${state.dummyAc}" style="width:72px;">
              </label>` : ""}

            <div class="tactical-checks no-glossary">
              <div class="segmented">
                <button type="button" class="seg-btn ${state.rollMode === "normal" ? "active" : ""}" data-ar-rm="normal">Normal</button>
                <button type="button" class="seg-btn ${state.rollMode === "adv" ? "active" : ""}" data-ar-rm="adv">Vant.</button>
                <button type="button" class="seg-btn ${state.rollMode === "dis" ? "active" : ""}" data-ar-rm="dis">Desv.</button>
              </div>
              ${activeWeapon && activeWeapon.hasPowerAttack ? `
                <label class="check-pill" for="ar-power-atk">
                  <input type="checkbox" id="ar-power-atk" name="arenaPowerAttack" ${state.usePowerAttack ? "checked" : ""}>
                  <span>💥 −5/+10</span>
                </label>` : ""}
              <label class="check-pill" for="ar-opt-glance" title="Igualar exatamente a CA causa metade do dano">
                <input type="checkbox" id="ar-opt-glance" name="arenaGlancingBlow" ${state.useGlancingBlow ? "checked" : ""}>
                <span>⚡ Raspão (½)</span>
              </label>
              <label class="check-pill" for="ar-opt-r50" title="≤ 50% PV aplica Vulnerável (×2 dano) na rodada seguinte">
                <input type="checkbox" id="ar-opt-r50" name="arenaRule50" ${state.useRule50 ? "checked" : ""}>
                <span>🩸 Regra 50%</span>
              </label>
              <label class="check-pill" for="ar-opt-bc" title="20 natural abre as 13 Tabelas d100 de Críticos Brutais">
                <input type="checkbox" id="ar-opt-bc" name="arenaBrutalCrits" ${state.useBrutalCrits ? "checked" : ""}>
                <span>💥 Brutal</span>
              </label>
              <label class="check-pill" for="ar-sync-hp" title="Se desmarcado, a Arena funciona em modo simulação seguro">
                <input type="checkbox" id="ar-sync-hp" name="arenaSyncHeroHp" ${state.syncHeroHp ? "checked" : ""}>
                <span>❤️ Sync PV</span>
              </label>
            </div>

            <button type="button" id="btn-ar-attack" class="btn btn-wax full-width">
              ⚔️ Atacar ${esc(activeTarget.name)} com ${esc(activeWeapon ? activeWeapon.name : "Arma")} (${fmtMod(activeWeapon ? activeWeapon.atkBonus : 0)})
            </button>

            <div class="combat-log no-glossary" style="max-height:195px;">
              ${state.logs.length
                ? state.logs.map((l) => `<div class="log-entry ${l.cls}"><small class="muted-note">[R${l.r}]</small> ${l.html}</div>`).join("")
                : `<div class="muted-note">Clique no grid para posicionar seu herói e pressione <strong>⚔️ Atacar</strong> para testar suas armas reais (com Resistências/Imunidades aplicadas automaticamente)!</div>`}
            </div>
          </div>
        </div>`}
    `;

    root.querySelector("#btn-ar-init").onclick = () => {
      rollDuelInitiative(prof, heroCtx, activeTarget);
      render(prof);
    };

    root.querySelector("#btn-ar-dmgcalc").onclick = () => {
      if (dmgApi && typeof dmgApi.openDamageCalculatorModal === "function") {
        dmgApi.openDamageCalculatorModal(prof, { onApplied: () => render(prof) });
      } else {
        toast("⚠️ Calculadora de Dano não carregada.");
      }
    };

    root.querySelector("#btn-ar-brutal-manual").onclick = () => {
      openArenaBrutalCritModal(activeWeapon ? activeWeapon.dmgType : "cortante", activeWeapon ? activeWeapon.name : "", prof, activeTarget);
    };
    root.querySelector("#btn-ar-mode-arena").onclick = () => { state.mode = "arena"; stopMeditationLoop(); playSfx("click"); render(prof); };
    root.querySelector("#btn-ar-mode-med").onclick = () => { state.mode = "meditacao"; playSfx("click"); render(prof); };

    if (state.mode === "meditacao") {
      const btnToggle = root.querySelector("#btn-med-toggle");
      if (btnToggle) {
        btnToggle.onclick = () => {
          state.meditationRunning = !state.meditationRunning;
          if (state.meditationRunning) startMeditationLoop();
          else stopMeditationLoop();
          render(prof);
        };
      }
      if (state.meditationRunning) startMeditationLoop();

      const btnAtt = root.querySelector("#btn-med-attune");
      if (btnAtt) {
        btnAtt.onclick = () => {
          const tApi = getTime();
          if (tApi && typeof tApi.advanceHours === "function") tApi.advanceHours(1, { reason: "meditation:attune" });
          playSfx("unlock");
          if (sh) sh.renderHeaderAndChrome();
          toast("✨ <strong>1 hora de Meditação</strong> concluída — Sintonização / Descanso sincronizado com o Relógio!");
        };
      }
      const btnCry = root.querySelector("#btn-med-crystal");
      if (btnCry) {
        btnCry.onclick = () => {
          const tApi = getTime();
          if (tApi && typeof tApi.advanceMinutes === "function") tApi.advanceMinutes(10, { reason: "meditation:crystal" });
          playSfx("focus");
          if (sh) sh.renderHeaderAndChrome();
          toast("🔮 <strong>10 min de Meditação Psiônica</strong> concluídos (Deep Crystal recarregado)!");
        };
      }
      const medSel = root.querySelector("#med-weapon-sel");
      if (medSel) medSel.onchange = (e) => { state.selectedWeaponId = e.target.value; render(prof); };

      const btnRel = root.querySelector("#btn-med-goto-relics");
      if (btnRel && sh) {
        btnRel.onclick = () => {
          sh.switchView("view-arsenal");
          sh.switchArsenalSub("sub-arsenal-forja");
        };
      }

      const btnHard = root.querySelector("#btn-med-hardness");
      if (btnHard && activeWeapon) {
        btnHard.onclick = () => {
          const matApi = getMats();
          const res = (matApi && typeof matApi.rollHardnessDie === "function")
            ? matApi.rollHardnessDie(activeWeapon.hardness)
            : { immune: false, die: activeWeapon.hardness, roll: rollDie(6), failedLow: false };
          recordInDice({
            label: `Teste de Dureza: ${activeWeapon.name}`,
            source: "Meditação",
            expression: res.immune ? "∞" : `1${res.die}`,
            total: res.immune ? "Indestrutível" : res.roll,
            breakdown: res.immune ? "Imune a desgaste" : (res.failedLow ? "Sofreu −1 de Desgaste!" : "Equipamento intacto")
          });
          playSfx(res.failedLow ? "jam" : "anvil");
          toast(res.immune
            ? `✨ <strong>${esc(activeWeapon.name)}</strong> é INDESTRUTÍVEL (∞)!`
            : `🎲 Dureza (${res.die}): tirou <strong>${res.roll}</strong>${res.failedLow ? " — ⚠️ Sofreu −1 de Desgaste!" : " — ✅ Intacto!"}`);
        };
      }
      enhanceScope(root);
      return;
    }

    const cv = root.querySelector("#arena-grid-canvas");
    drawArenaCanvas(cv, heroCtx, activeWeapon, activeTarget);

    if (cv) {
      cv.onclick = (ev) => {
        const rect = cv.getBoundingClientRect();
        const scaleX = cv.width / rect.width;
        const scaleY = cv.height / rect.height;
        const gx = Math.floor(((ev.clientX - rect.left) * scaleX) / CELL_PX);
        const gy = Math.floor(((ev.clientY - rect.top) * scaleY) / CELL_PX);
        if (gx < 0 || gx >= GRID_COLS || gy < 0 || gy >= GRID_ROWS) return;
        if (gx === state.enemyPos.x && gy === state.enemyPos.y) return;

        const stepM = Math.max(Math.abs(gx - state.heroPos.x), Math.abs(gy - state.heroPos.y)) * CELL_METERS;
        if (state.heroMovedM + stepM > heroCtx.speedM + 0.01) {
          playSfx("jam");
          toast(`🧭 Movimento excede seu deslocamento restante (${(heroCtx.speedM - state.heroMovedM).toFixed(1)} m). Avance o turno!`);
          return;
        }
        state.heroPos = { x: gx, y: gy };
        state.heroMovedM += stepM;
        playSfx("click");
        render(prof);
      };
    }

    root.querySelector("#ar-weapon-sel").onchange = (e) => { state.selectedWeaponId = e.target.value; render(prof); };
    root.querySelector("#ar-target-sel").onchange = (e) => {
      state.selectedTargetId = e.target.value;
      const nextT = targets.find((t) => t.id === state.selectedTargetId) || targets[0];
      state.enemyHpMax = Number(nextT.hp) || 120;
      state.enemyHp = state.enemyHpMax;
      state.enemyBloodiedRound = null;
      state.enemyConditions = [];
      state.floaters = [];
      state.initiativeSummary = "";
      playSfx("click");
      render(prof);
    };

    const dumInp = root.querySelector("#ar-dummy-ac");
    if (dumInp) dumInp.onchange = (e) => { state.dummyAc = Math.max(8, Math.min(26, parseInt(e.target.value, 10) || 14)); render(prof); };

    root.querySelectorAll("[data-ar-rm]").forEach((b) => {
      b.onclick = () => { state.rollMode = b.dataset.arRm; playSfx("click"); render(prof); };
    });
    root.querySelectorAll("[data-ar-rm-econd]").forEach((b) => {
      b.onclick = () => {
        state.enemyConditions = state.enemyConditions.filter((c) => c.id !== b.dataset.arRmEcond);
        playSfx("click");
        render(prof);
      };
    });

    const paChk = root.querySelector("#ar-power-atk");
    if (paChk) paChk.onchange = (e) => { state.usePowerAttack = e.target.checked; };
    const glChk = root.querySelector("#ar-opt-glance");
    if (glChk) glChk.onchange = (e) => { state.useGlancingBlow = e.target.checked; };
    const r50Chk = root.querySelector("#ar-opt-r50");
    if (r50Chk) r50Chk.onchange = (e) => { state.useRule50 = e.target.checked; render(prof); };
    const bcChk = root.querySelector("#ar-opt-bc");
    if (bcChk) bcChk.onchange = (e) => { state.useBrutalCrits = e.target.checked; };
    const syChk = root.querySelector("#ar-sync-hp");
    if (syChk) syChk.onchange = (e) => { state.syncHeroHp = e.target.checked; };

    root.querySelector("#btn-ar-attack").onclick = () => {
      const critInfo = performHeroAttack(prof, heroCtx, activeWeapon, activeTarget);
      render(prof);
      if (critInfo && state.useBrutalCrits) {
        openArenaBrutalCritModal(critInfo.dmgType, critInfo.name, prof, activeTarget);
      }
    };
    root.querySelector("#btn-ar-next-turn").onclick = () => {
      performEnemyTurn(prof, heroCtx, activeTarget);
      render(prof);
    };
    root.querySelector("#btn-ar-reset").onclick = () => {
      resetArenaCombat(heroCtx, activeTarget);
      playSfx("click");
      render(prof);
    };

    enhanceScope(root);
  }

  function init(shell) {
    if (initialized) return;
    shellRef = shell || global.LIVRO_ALMA_SHELL || null;
    initialized = true;
  }

  global.LIVRO_ALMA_ARENA = {
    init,
    render,
    openWithMonster
  };
})(window);
