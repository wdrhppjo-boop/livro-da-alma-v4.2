/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 9, ENTREGA 109: ARENA TÁTICA 2D & MEDITAÇÃO
   Arquivo: js/ui/arena-meditacao.js
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/prereq-engine.js (LIVRO_ALMA_PREREQ)
     - js/core/time-engine.js (LIVRO_ALMA_TIME)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - data/armas/registro.js (GRIMORIO_ARMAS)
     - data/oficina/materiais.js (GRIMORIO_MATERIAIS)
     - data/oficina/modificacoes.js (GRIMORIO_MODS)
     - data/monstros/registro-monstros.js (LIVRO_ALMA_MONSTROS)
     - data/titulos/registro-titulos.js (LIVRO_ALMA_TITULOS)
   Correções consolidadas:
     - B0.1: Todos os inputs/selects possuem `id` e `name` exclusivos
     - B0.2: Apenas ícones 100% compatíveis com Windows 10
     - B9: Arena 2D totalmente conectada aos motores modulares (92 armas,
       Relíquias, Materiais, CA reativa, Deslocamento real e Bestiário)
     - Modo Simulação Seguro por padrão (não altera PV real da ficha salvo
       se marcado), grid clicável 12×7 (1,5 m/casa), números flutuantes e
       Sala de Meditação (Sintonização 1h, Deep Crystal 10 min e Dureza)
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
    round: 1,

    heroPos: { x: 2, y: 3 },
    enemyPos: { x: 8, y: 3 },
    heroSimHp: 20,
    heroSimHpMax: 20,
    enemyHp: 120,
    enemyHpMax: 120,
    heroMovedM: 0,

    stats: { attacks: 0, hits: 0, crits: 0, totalDmg: 0, maxHit: 0 },
    floaters: [],
    logs: [],

    meditationPulse: 0,
    meditationRunning: false,
    meditationTimerId: null
  };

  /* --------------------------------------------------------------------------
     1. ACESSORES SEGUROS & CSPRNG
     -------------------------------------------------------------------------- */
  function getStore()    { return global.LIVRO_ALMA_STORE || null; }
  function getPrereq()   { return global.LIVRO_ALMA_PREREQ || null; }
  function getTime()     { return global.LIVRO_ALMA_TIME || null; }
  function getShell()    { return shellRef || global.LIVRO_ALMA_SHELL || null; }
  function getArmas()    { return global.GRIMORIO_ARMAS || null; }
  function getMats()     { return global.GRIMORIO_MATERIAIS || null; }
  function getMods()     { return global.GRIMORIO_MODS || global.GRIMORIO_MODIFICACOES || null; }
  function getMonsters() { return global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO || null; }
  function getTitles()   { return global.LIVRO_ALMA_TITULOS || null; }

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

  function toast(html) {
    const sh = getShell();
    if (sh && typeof sh.toast === "function") sh.toast(html);
  }

  function isGm() {
    const st = getStore();
    return Boolean(st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked());
  }

  function rollDie(sides) {
    const s = Math.max(2, parseInt(sides, 10) || 20);
    const st = getStore();
    if (st && typeof st.rollDie === "function") return st.rollDie(s);
    if (global.GRIMORIO_RNG && typeof global.GRIMORIO_RNG.rollDie === "function") return global.GRIMORIO_RNG.rollDie(s);
    return Math.floor(Math.random() * s) + 1;
  }

  function rollD20Mode(mode) {
    const r1 = rollDie(20);
    if (mode === "adv") { const r2 = rollDie(20); return { chosen: Math.max(r1, r2), rolls: [r1, r2] }; }
    if (mode === "dis") { const r2 = rollDie(20); return { chosen: Math.min(r1, r2), rolls: [r1, r2] }; }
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
        if (Number.isFinite(n)) { total += n; chunks.push(String(n)); }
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
    if (state.logs.length > 30) state.logs.length = 30;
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

  /* --------------------------------------------------------------------------
     2. RESOLUÇÃO DE HERÓI, ARMAS REAIS & ALVOS DO BESTIÁRIO
     -------------------------------------------------------------------------- */
  function getHeroCombatContext(prof) {
    const st = getStore();
    const prereq = getPrereq();
    const armApi = getArmas();
    const matApi = getMats();
    const modApi = getMods();
    const titApi = getTitles();

    const totalLvl = (st && typeof st.getProfileTotalLevel === "function") ? st.getProfileTotalLevel(prof) : 1;
    const bp = Math.ceil(totalLvl / 4) + 1;
    const finals = (prereq && typeof prereq.getEffectiveAttributes === "function")
      ? prereq.getEffectiveAttributes(prof).finals
      : ((prof.character && (prof.character.finalAttrs || prof.character.baseAttrs)) || { FOR: 10, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 });

    const titleBon = (titApi && typeof titApi.computeTitleMechanicalBonuses === "function")
      ? titApi.computeTitleMechanicalBonuses(prof)
      : { meleeAtkBonus: 0, unarmedDmgBonus: 0, slashingAtkBonus: 0, slashingThunderBonus: 0, weaponCritRange: 20, swordDoubleAttrMod: false };

    let ac = 10 + getMod(finals.DES);
    if (prereq && typeof prereq.computeArmorClass === "function") {
      const r = prereq.computeArmorClass(prof);
      if (r && Number.isFinite(Number(r.total))) ac = Number(r.total);
    }

    let speedM = 9;
    if (prereq && typeof prereq.computeSpeedMeters === "function") {
      const r = prereq.computeSpeedMeters(prof);
      if (r && Number.isFinite(Number(r.total))) speedM = Number(r.total);
    }

    const vit = (prof.character && prof.character.vitals) || {};
    const hpMax = Math.max(1, Number(vit.hpMax) || 10);
    const hpReal = Math.max(0, Math.min(hpMax, vit.hpCurrent != null ? Number(vit.hpCurrent) : hpMax));

    // Armas reais do Inventário + Ataque Desarmado
    const invItems = (prof.inventory && Array.isArray(prof.inventory.items)) ? prof.inventory.items : [];
    const weapons = [];

    invItems.filter((it) => it && (Number(it.qty) || 0) > 0 && (it.weaponId || it.category === "weapon")).forEach((it) => {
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
      const dmgType = (matCombat && matCombat.weapon.dmgTypeOverride) || (def && (def.damageType || def.dmgType)) || "Físico";
      const isSlashing = norm(dmgType).includes("cortant");
      const isSword = def && norm(def.group) === "espadas";

      const extraAttr = (!isRanged && isSword && titleBon.swordDoubleAttrMod) ? attrMod : 0;
      const atkBonus = attrMod + extraAttr + bp + magicBonus + matAtk + durPen + (!isRanged ? (titleBon.meleeAtkBonus || 0) : 0) + (isSlashing ? (titleBon.slashingAtkBonus || 0) : 0);
      const dmgBonus = attrMod + extraAttr + magicBonus + matDmg + durPen;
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
      const rangeM = isRanged ? 18 : (isThrown ? 6 : (isReach ? 3 : 1.5));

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
        materials: matIds,
        grau
      });
    });

    weapons.sort((a, b) => (b.equipped ? 1 : 0) - (a.equipped ? 1 : 0));

    weapons.push({
      id: "unarmed_arena",
      name: "Ataque Desarmado (5.5e)",
      equipped: true,
      attrKey: "FOR",
      atkBonus: getMod(finals.FOR) + bp + (titleBon.meleeAtkBonus || 0),
      dmgDie: "1d4",
      dmgBonus: getMod(finals.FOR) + (titleBon.unarmedDmgBonus || 0),
      dmgType: "Concussão",
      extraDice: [],
      flatElem: [],
      critMin: titleBon.weaponCritRange || 20,
      rangeM: 1.5,
      isRanged: false,
      hasPowerAttack: false,
      hardness: "∞",
      materials: [],
      grau: 0
    });

    return { totalLvl, bp, finals, ac, speedM, hpMax, hpReal, weapons };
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

  /* --------------------------------------------------------------------------
     3. DESENHO DO CANVAS TÁTICO 2D (12×7 CASAS = 18 m × 10,5 m)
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

    // Piso da arena (pedra tática com leve variação xadrez)
    for (let y = 0; y < GRID_ROWS; y++) {
      for (let x = 0; x < GRID_COLS; x++) {
        ctx.fillStyle = (x + y) % 2 === 0 ? "#241b16" : "#2b201a";
        ctx.fillRect(x * CELL_PX, y * CELL_PX, CELL_PX, CELL_PX);

        // Destaque de alcance de movimento restante do herói
        const distHeroM = Math.max(Math.abs(x - state.heroPos.x), Math.abs(y - state.heroPos.y)) * CELL_METERS;
        const remMove = Math.max(0, heroCtx.speedM - state.heroMovedM);
        if (distHeroM > 0 && distHeroM <= remMove && !(x === state.enemyPos.x && y === state.enemyPos.y)) {
          ctx.fillStyle = "rgba(46, 160, 100, 0.14)";
          ctx.fillRect(x * CELL_PX + 1, y * CELL_PX + 1, CELL_PX - 2, CELL_PX - 2);
        }

        // Destaque de alcance da arma selecionada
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

    // Linha de distância tática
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

    // Etiqueta de distância no ponto médio
    const mx = (hx + ex) / 2;
    const my = (hy + ey) / 2;
    ctx.fillStyle = "rgba(18, 12, 8, 0.85)";
    ctx.fillRect(mx - 26, my - 10, 52, 18);
    ctx.fillStyle = inRange ? "#ffd700" : "#ff8a8a";
    ctx.font = "bold 11px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`${distM.toFixed(1)} m`, mx, my + 3);

    // Token do Herói
    drawToken(ctx, hx, hy, "#266b47", "#dfb14f", "🧙", state.heroSimHp, state.heroSimHpMax, "Herói");

    // Token do Alvo
    const enemyAlive = state.enemyHp > 0;
    drawToken(ctx, ex, ey, enemyAlive ? "#8f1d24" : "#444444", "#f5d08a", enemyAlive ? "🎯" : "💀", state.enemyHp, state.enemyHpMax, target ? target.name.slice(0, 14) : "Alvo");

    // Textos flutuantes recentes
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

    // Barra de PV acima
    const pct = Math.max(0, Math.min(1, hp / Math.max(1, hpMax)));
    const bw = 38;
    ctx.fillStyle = "rgba(0,0,0,0.75)";
    ctx.fillRect(cx - bw / 2, cy - 26, bw, 6);
    ctx.fillStyle = pct > 0.5 ? "#2ecc71" : (pct > 0.25 ? "#f1c40f" : "#e74c3c");
    ctx.fillRect(cx - bw / 2 + 1, cy - 25, Math.round((bw - 2) * pct), 4);

    // Legenda abaixo
    ctx.font = "bold 10px sans-serif";
    ctx.fillStyle = "#f9f1de";
    ctx.textBaseline = "alphabetic";
    ctx.fillText(label, cx, cy + 28);
  }

  /* --------------------------------------------------------------------------
     4. AÇÕES DE COMBATE (GOLPE DO HERÓI, TURNO DO INIMIGO & RESET)
     -------------------------------------------------------------------------- */
  function performHeroAttack(prof, heroCtx, weapon, target) {
    if (!weapon || !target) return;
    const distM = getDistanceMeters();
    if (distM > weapon.rangeM) {
      playSfx("jam");
      toast(`📏 Alvo fora de alcance (${distM.toFixed(1)} m > ${weapon.rangeM} m). Clique no grid para aproximar-se!`);
      return;
    }

    const r = rollD20Mode(state.rollMode);
    const paAtk = (state.usePowerAttack && weapon.hasPowerAttack) ? -5 : 0;
    const paDmg = (state.usePowerAttack && weapon.hasPowerAttack) ? 10 : 0;
    const isCrit = r.chosen >= weapon.critMin;
    const isFumble = r.chosen === 1;
    const atkTotal = r.chosen + weapon.atkBonus + paAtk;
    const targetAc = target.id === "dummy_treino" ? state.dummyAc : (Number(target.ac) || 12);
    const hit = isCrit || (!isFumble && atkTotal >= targetAc);

    state.stats.attacks += 1;
    state.floaters = [];

    if (!hit) {
      playSfx(isFumble ? "jam" : "click");
      addFloater(state.enemyPos.x, state.enemyPos.y, isFumble ? "FALHA CRÍTICA!" : "ERROU", "#ff8a8a");
      pushLog(`💨 <strong>${esc(weapon.name)}</strong> errou ${esc(target.name)} (Acerto ${atkTotal} vs CA ${targetAc} • d20=${r.rolls.join("/")}).`, "log-warn");
      return;
    }

    state.stats.hits += 1;
    if (isCrit) state.stats.crits += 1;

    const baseRoll = rollExpr(weapon.dmgDie, isCrit);
    let dmgTotal = Math.max(1, baseRoll.total + weapon.dmgBonus + paDmg);
    const extras = [];

    (weapon.extraDice || []).forEach((ed) => {
      const er = rollExpr(ed.dice, isCrit);
      dmgTotal += er.total;
      extras.push(`+${er.total} ${ed.type}`);
    });
    (weapon.flatElem || []).forEach((fl) => {
      dmgTotal += Number(fl.amount) || 0;
      extras.push(`+${fl.amount} ${fl.type}`);
    });

    state.stats.totalDmg += dmgTotal;
    if (dmgTotal > state.stats.maxHit) state.stats.maxHit = dmgTotal;
    state.enemyHp = Math.max(0, state.enemyHp - dmgTotal);

    playSfx(isCrit ? "crit" : "hit");
    addFloater(state.enemyPos.x, state.enemyPos.y, isCrit ? `CRÍTICO −${dmgTotal}!` : `−${dmgTotal}`, isCrit ? "#ffd700" : "#ff6b6b");
    pushLog(
      `⚔️ ${isCrit ? "🌟 <strong>CRÍTICO!</strong> " : ""}<strong>${esc(weapon.name)}</strong> acertou ${esc(target.name)} (${atkTotal} vs CA ${targetAc}) → <strong>${dmgTotal} de dano</strong> [${baseRoll.text}${fmtMod(weapon.dmgBonus + paDmg)} ${esc(weapon.dmgType)} ${esc(extras.join(" "))}]!`,
      "log-hit"
    );

    if (state.enemyHp === 0) {
      pushLog(`🏆 <strong>${esc(target.name)}</strong> caiu a 0 PV na Rodada ${state.round}!`, "log-hit");
    }
  }

  function performEnemyTurn(prof, heroCtx, target) {
    if (!target || state.enemyHp <= 0) { toast("ℹ️ O alvo já está a 0 PV — reinicie a Arena para novo duelo."); return; }

    // Aproxima-se automaticamente se fora de 1,5 m
    const dx = state.heroPos.x - state.enemyPos.x;
    const dy = state.heroPos.y - state.enemyPos.y;
    const distCells = Math.max(Math.abs(dx), Math.abs(dy));
    if (distCells > 1) {
      const stepX = dx === 0 ? 0 : (dx > 0 ? 1 : -1);
      const stepY = dy === 0 ? 0 : (dy > 0 ? 1 : -1);
      const moveSteps = Math.min(distCells - 1, 4);
      for (let i = 0; i < moveSteps; i++) {
        const nx = state.enemyPos.x + (state.heroPos.x > state.enemyPos.x ? 1 : (state.heroPos.x < state.enemyPos.x ? -1 : 0));
        const ny = state.enemyPos.y + (state.heroPos.y > state.enemyPos.y ? 1 : (state.heroPos.y < state.enemyPos.y ? -1 : 0));
        if (!(nx === state.heroPos.x && ny === state.heroPos.y)) {
          state.enemyPos.x = nx;
          state.enemyPos.y = ny;
        }
      }
      void stepX; void stepY;
    }

    const act = (Array.isArray(target.actions) && target.actions.find((a) => a && (a.atkBonus != null || a.dmg))) || TRAINING_DUMMY.actions[0];
    const d20 = rollDie(20);
    const isCrit = d20 === 20;
    const atkBonus = Number(act.atkBonus) || 4;
    const atkTotal = d20 + atkBonus;
    state.floaters = [];

    if (isCrit || (d20 !== 1 && atkTotal >= heroCtx.ac)) {
      const dr = rollExpr(act.dmg || "1d6+2", isCrit);
      state.heroSimHp = Math.max(0, state.heroSimHp - dr.total);

      if (state.syncHeroHp && prof && prof.character && prof.character.vitals) {
        prof.character.vitals.hpCurrent = Math.max(0, (Number(prof.character.vitals.hpCurrent) || 0) - dr.total);
        if (getStore()) getStore().save("arena:sync-hp");
        if (getShell()) getShell().renderHeaderAndChrome();
      }

      playSfx("hit");
      addFloater(state.heroPos.x, state.heroPos.y, `−${dr.total}`, "#ff6b6b");
      pushLog(`🎯 <strong>${esc(target.name)}</strong> usou ${esc(act.name)} (${atkTotal} vs CA ${heroCtx.ac}) → <strong>${dr.total} ${esc(act.dmgType || "")}</strong>!`, "log-warn");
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
    state.heroPos = { x: 2, y: 3 };
    state.enemyPos = { x: 8, y: 3 };
    state.heroMovedM = 0;
    state.heroSimHpMax = heroCtx.hpMax;
    state.heroSimHp = heroCtx.hpReal;
    state.enemyHpMax = Number(target && target.hp) || 120;
    state.enemyHp = state.enemyHpMax;
    state.stats = { attacks: 0, hits: 0, crits: 0, totalDmg: 0, maxHit: 0 };
    state.floaters = [];
    state.logs = [];
  }

  /* --------------------------------------------------------------------------
     5. SALA DE MEDITAÇÃO (SINTONIZAÇÃO 1H, DEEP CRYSTAL & DUREZA)
     -------------------------------------------------------------------------- */
  function renderMeditationHtml(prof, heroCtx) {
    const activeWeapon = heroCtx.weapons.find((w) => w.id === state.selectedWeaponId) || heroCtx.weapons[0];
    return `
      <div class="two-col-layout">
        <div class="parchment-box" style="text-align:center;">
          <h3>🧘 Círculo de Meditação &amp; Vínculo</h3>
          <p class="muted-note">Concentre sua energia para concluir Sintonização (1h), meditar em cristais psiônicos (10 min) ou inspecionar a integridade de uma Relíquia.</p>
          <canvas id="meditation-canvas" width="320" height="240" style="margin:0.65rem auto; display:block; border-radius:10px; border:2px solid var(--gold); background:#18101c; max-width:100%;"></canvas>
          <div class="inline-controls wrap" style="justify-content:center;">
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
          <label for="med-weapon-sel" class="mini-label" style="display:block; margin-bottom:0.5rem;">Equipamento em Foco:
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
                <span class="badge badge-ink">Materiais: ${esc((activeWeapon.materials || []).join(", ") || "Padrão")}</span>
              </div>
            </div>
            <button type="button" id="btn-med-hardness" class="btn btn-wax full-width">🎲 Rolar Teste de Dureza (${esc(activeWeapon.hardness)})</button>` : ""}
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
     6. RENDER PRINCIPAL DA VISÃO ARENA 2D & MEDITAÇÃO
     -------------------------------------------------------------------------- */
  function render(profOverride) {
    const root = global.document.getElementById("arena-root");
    const st = getStore();
    const prof = profOverride || (st && st.getActiveProfile ? st.getActiveProfile() : null);
    if (!root) return;

    if (!prof || !prof.character) {
      stopMeditationLoop();
      root.innerHTML = `<div style="text-align:center; padding:1rem;"><h3>🎯 Arena 2D &amp; Meditação</h3><p class="muted-note">Selecione ou crie um personagem no Capítulo 0 para entrar na Arena.</p></div>`;
      return;
    }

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
    }

    const distM = getDistanceMeters();
    const avgDps = state.stats.attacks > 0 ? (state.stats.totalDmg / Math.max(1, state.round)).toFixed(1) : "0.0";

    root.innerHTML = `
      <div class="box-header">
        <div>
          <h2>🎯 Arena Tática 2D &amp; Meditação</h2>
          <div class="tag-list" style="margin-top:0.2rem;">
            <span class="badge badge-emerald">🧙 ${esc(prof.character.name)} • CA ${heroCtx.ac} • Desl. ${heroCtx.speedM} m</span>
            <span class="badge badge-ink">Rodada ${state.round} • Distância: ${distM.toFixed(1)} m</span>
          </div>
        </div>
        <div class="segmented">
          <button type="button" class="seg-btn ${state.mode === "arena" ? "active" : ""}" id="btn-ar-mode-arena">⚔️ Arena 2D</button>
          <button type="button" class="seg-btn ${state.mode === "meditacao" ? "active" : ""}" id="btn-ar-mode-med">🧘 Meditação</button>
        </div>
      </div>

      ${state.mode === "meditacao" ? renderMeditationHtml(prof, heroCtx) : `
        <div class="two-col-layout">
          <!-- ESQUERDA: GRID TÁTICO 2D CLICÁVEL -->
          <div>
            <div style="overflow-x:auto; border:2px solid var(--gold); border-radius:8px; background:#1c1410;">
              <canvas id="arena-grid-canvas" style="display:block; cursor:crosshair;"></canvas>
            </div>
            <div class="inline-controls wrap" style="margin-top:0.45rem; justify-content:space-between;">
              <span class="muted-note" style="font-size:0.78rem;">Clique em qualquer casa verde para mover seu herói (movido: ${state.heroMovedM.toFixed(1)}/${heroCtx.speedM} m).</span>
              <div class="inline-controls">
                <button type="button" id="btn-ar-next-turn" class="btn btn-gold btn-sm">⏭️ Turno do Alvo</button>
                <button type="button" id="btn-ar-reset" class="btn btn-ink btn-sm">↺ Reiniciar</button>
              </div>
            </div>

            <div class="tag-list" style="margin-top:0.5rem;">
              <span class="badge badge-ink">Ataques: ${state.stats.attacks} (${state.stats.hits} acertos • ${state.stats.crits} críticos)</span>
              <span class="badge badge-wax">Dano Total: ${state.stats.totalDmg}</span>
              <span class="badge badge-gold">Maior Golpe: ${state.stats.maxHit} • Média/Rod.: ${avgDps}</span>
            </div>
          </div>

          <!-- DIREITA: CONTROLES TÁTICOS, ARMA, ALVO & LOG -->
          <div style="display:flex; flex-direction:column; gap:0.55rem;">
            <div class="field-pair">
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
              <label for="ar-dummy-ac" class="inline-field">CA do Boneco de Treino:
                <input type="number" id="ar-dummy-ac" name="arenaDummyAc" min="8" max="26" value="${state.dummyAc}" style="width:72px;">
              </label>` : ""}

            <div class="inline-controls wrap">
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
              <label class="check-pill" for="ar-sync-hp" title="Se desmarcado, a Arena funciona em modo simulação seguro">
                <input type="checkbox" id="ar-sync-hp" name="arenaSyncHeroHp" ${state.syncHeroHp ? "checked" : ""}>
                <span>🩸 Sincronizar PV real</span>
              </label>
            </div>

            <button type="button" id="btn-ar-attack" class="btn btn-wax full-width">
              ⚔️ Atacar ${esc(activeTarget.name)} com ${esc(activeWeapon ? activeWeapon.name : "Arma")} (${fmtMod(activeWeapon ? activeWeapon.atkBonus : 0)})
            </button>

            <div class="combat-log" style="max-height:195px;">
              ${state.logs.length
                ? state.logs.map((l) => `<div class="log-entry ${l.cls}"><small class="muted-note">[R${l.r}]</small> ${l.html}</div>`).join("")
                : `<div class="muted-note">Clique no grid para posicionar seu herói e pressione <strong>⚔️ Atacar</strong> para testar suas armas reais!</div>`}
            </div>
          </div>
        </div>`}
    `;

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
          if (getShell()) getShell().renderHeaderAndChrome();
          toast("✨ <strong>1 hora de Meditação</strong> concluída — Sintonização / Descanso sincronizado com o Relógio!");
        };
      }
      const btnCry = root.querySelector("#btn-med-crystal");
      if (btnCry) {
        btnCry.onclick = () => {
          const tApi = getTime();
          if (tApi && typeof tApi.advanceMinutes === "function") tApi.advanceMinutes(10, { reason: "meditation:crystal" });
          playSfx("focus");
          if (getShell()) getShell().renderHeaderAndChrome();
          toast("🔮 <strong>10 min de Meditação Psiônica</strong> concluídos (Deep Crystal recarregado)!");
        };
      }
      const medSel = root.querySelector("#med-weapon-sel");
      if (medSel) medSel.onchange = (e) => { state.selectedWeaponId = e.target.value; render(prof); };
      const btnHard = root.querySelector("#btn-med-hardness");
      if (btnHard && activeWeapon) {
        btnHard.onclick = () => {
          const matApi = getMats();
          const res = (matApi && typeof matApi.rollHardnessDie === "function")
            ? matApi.rollHardnessDie(activeWeapon.hardness)
            : { immune: false, die: activeWeapon.hardness, roll: rollDie(6), failedLow: false };
          playSfx(res.failedLow ? "jam" : "anvil");
          toast(res.immune
            ? `✨ <strong>${esc(activeWeapon.name)}</strong> é INDESTRUTÍVEL (∞)!`
            : `🎲 Dureza (${res.die}): tirou <strong>${res.roll}</strong>${res.failedLow ? " — ⚠️ Sofreu −1 de Desgaste!" : " — ✅ Intacto!"}`);
        };
      }
      return;
    }

    // Bindings Arena 2D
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
      state.floaters = [];
      playSfx("click");
      render(prof);
    };

    const dumInp = root.querySelector("#ar-dummy-ac");
    if (dumInp) dumInp.onchange = (e) => { state.dummyAc = Math.max(8, Math.min(26, parseInt(e.target.value, 10) || 14)); render(prof); };

    root.querySelectorAll("[data-ar-rm]").forEach((b) => {
      b.onclick = () => { state.rollMode = b.dataset.arRm; playSfx("click"); render(prof); };
    });

    const paChk = root.querySelector("#ar-power-atk");
    if (paChk) paChk.onchange = (e) => { state.usePowerAttack = e.target.checked; };
    const syChk = root.querySelector("#ar-sync-hp");
    if (syChk) syChk.onchange = (e) => { state.syncHeroHp = e.target.checked; };

    root.querySelector("#btn-ar-attack").onclick = () => {
      performHeroAttack(prof, heroCtx, activeWeapon, activeTarget);
      render(prof);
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
  }

  function init(shell) {
    if (initialized) return;
    shellRef = shell || global.LIVRO_ALMA_SHELL || null;
    initialized = true;
  }

  global.LIVRO_ALMA_ARENA = {
    init,
    render
  };
})(window);
