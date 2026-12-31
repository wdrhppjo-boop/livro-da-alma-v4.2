/* ============================================================================
   LIVRO DA ALMA v7.2 — LOTE 2, ENTREGA 2.1: MOTOR DE DESCANSOS (D&D 5.5e 2024)
   Arquivo: js/core/time-engine.js
   Exportação Global: window.LIVRO_ALMA_TIME
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/prereq-engine.js (LIVRO_ALMA_PREREQ)
     - js/core/audio-ambiente.js (LIVRO_ALMA_AUDIO)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
     - data/magias/motor-magias.js (LIVRO_ALMA_MAGIAS)
   Mudanças v7.2:
     - Removidos relógio complexo (horas/minutos/lua/clima), fila cronometrada
       da Oficina NPC, validade de perecíveis (24h), decaimento de óleo,
       testes automáticos de viagem e economia de turno
     - Descanso Curto adaptado para mesa presencial (jogador rola seus Dados
       de Vida físicos e informa o gasto e a cura; suporta multiclasse)
     - Descanso Longo (regras 5.5e 2024): 100% PV, 100% Dados de Vida, −1
       Exaustão, limpeza de Manco, recarga total de magias, recursos, relíquias
       e companheiros, além de avanço opcional de +1 Dia na Crônica
   ============================================================================ */

(function (global) {
  "use strict";

  // Pools em `ch.resourceSpent` que recarregam 100% em Descanso Curto
  const SHORT_REST_FULL_POOLS = new Set([
    "res_surto",
    "res_foco_monge",
    "res_chakra",
    "res_vigor_lut"
  ]);

  // Pools 5.5e (2024) em `ch.resourceSpent` que recuperam +1 uso em Descanso Curto
  const SHORT_REST_PLUS_ONE_POOLS = new Set([
    "res_furia",
    "res_canal_div",
    "res_forma_selv",
    "res_retomar"
  ]);

  const restUiPrefs = {
    consumeSupplies: true,
    advanceDayOnLong: true,
    openGrimorioAfterLong: false
  };

  /* --------------------------------------------------------------------------
     1. ACESSORES SEGUROS & UTILITÁRIOS
     -------------------------------------------------------------------------- */
  function getStore()      { return global.LIVRO_ALMA_STORE || null; }
  function getPrereq()     { return global.LIVRO_ALMA_PREREQ || null; }
  function getShell()      { return global.LIVRO_ALMA_SHELL || null; }
  function getClassesApi() { return global.LIVRO_ALMA_CLASSES || null; }
  function getMagiasApi()  { return global.LIVRO_ALMA_MAGIAS || null; }
  function getAudio()      { return global.LIVRO_ALMA_AUDIO || global.GRIMORIO_VISUAL_AUDIO || null; }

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

  function clamp(n, min, max) {
    const v = Number(n);
    if (Number.isNaN(v)) return min;
    return Math.max(min, Math.min(max, v));
  }

  function playSfx(name) {
    const a = getAudio();
    if (a && typeof a.playSfx === "function") a.playSfx(name);
  }

  function toast(html, ms) {
    const sh = getShell();
    if (sh && typeof sh.toast === "function") sh.toast(html, ms);
  }

  function resolveProfile(profile) {
    if (profile && profile.character) return profile;
    const st = getStore();
    return st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null;
  }

  function getClassLevel(prof, classId) {
    if (!prof || !prof.character || !Array.isArray(prof.character.classes)) return 0;
    const t = norm(classId);
    return prof.character.classes
      .filter((c) => c && norm(c.classId) === t)
      .reduce((acc, c) => acc + Math.max(0, parseInt(c.level, 10) || 0), 0);
  }

  function getConMod(prof) {
    const prereq = getPrereq();
    if (prereq && typeof prereq.getEffectiveAttributes === "function") {
      const eff = prereq.getEffectiveAttributes(prof);
      if (eff && eff.mods && Number.isFinite(Number(eff.mods.CON))) return Number(eff.mods.CON);
    }
    const conScore = Number(prof && prof.character && prof.character.baseAttrs && prof.character.baseAttrs.CON) || 10;
    return Math.floor((conScore - 10) / 2);
  }

  function getCurrentDay() {
    const st = getStore();
    const camp = st && typeof st.getCampaign === "function" ? st.getCampaign() : null;
    if (!camp) return 1;
    if (!camp.time || typeof camp.time !== "object") camp.time = { day: 1 };
    camp.time.day = Math.max(1, parseInt(camp.time.day, 10) || 1);
    return camp.time.day;
  }

  function advanceCampaignDay(deltaDays) {
    const st = getStore();
    const camp = st && typeof st.getCampaign === "function" ? st.getCampaign() : null;
    if (!camp) return 1;
    if (!camp.time || typeof camp.time !== "object") camp.time = { day: 1 };
    const add = Math.max(0, parseInt(deltaDays, 10) || 0);
    camp.time.day = Math.max(1, (parseInt(camp.time.day, 10) || 1) + add);
    return camp.time.day;
  }

  function getClockState() {
    const clk = global.LIVRO_ALMA_CLOCK;
    if (clk && typeof clk.getNowInfo === "function") {
      const info = clk.getNowInfo();
      return {
        day: info.day,
        totalMinutes: info.totalMinutes,
        timeLabel: info.timeLabel,
        periodLabel: info.periodLabel,
        shortLabel: `Dia ${info.day} • ${info.timeLabel}`,
        compactLabel: `D${info.day} ${info.timeLabel}`,
        fullLabel: `Dia ${info.day} da Crônica • ${info.timeLabel} (${info.periodLabel})`
      };
    }
    const day = getCurrentDay();
    return {
      day,
      shortLabel: `Dia ${day}`,
      compactLabel: `Dia ${day}`,
      fullLabel: `Dia ${day} da Crônica`
    };
  }

  function getFormattedClock() {
    const clk = global.LIVRO_ALMA_CLOCK;
    if (clk && typeof clk.getNowInfo === "function") {
      const info = clk.getNowInfo();
      return `Dia ${info.day} • ${info.timeLabel}`;
    }
    return `Dia ${getCurrentDay()}`;
  }

  /* --------------------------------------------------------------------------
     2. DADOS DE VIDA (MULTICLASSE), RECARGA DE MAGIAS, RECURSOS & RELÍQUIAS
     -------------------------------------------------------------------------- */
  function syncHitDiceCounters(prof) {
    if (!prof || !prof.character) return 0;
    const ch = prof.character;
    if (!ch.hitDiceSpent || typeof ch.hitDiceSpent !== "object") ch.hitDiceSpent = {};
    if (!ch.vitals || typeof ch.vitals !== "object") ch.vitals = {};

    const classes = Array.isArray(ch.classes) ? ch.classes : [];
    const totalMax = Math.max(1, classes.reduce((s, c) => s + Math.max(1, parseInt(c && c.level, 10) || 1), 0));

    let sumMap = 0;
    classes.forEach((c) => {
      if (!c || !c.classId) return;
      const maxForClass = Math.max(1, parseInt(c.level, 10) || 1);
      const clampedSpent = clamp(parseInt(ch.hitDiceSpent[c.classId], 10) || 0, 0, maxForClass);
      ch.hitDiceSpent[c.classId] = clampedSpent;
      sumMap += clampedSpent;
    });

    const vitNum = clamp(parseInt(ch.vitals.hitDiceSpent, 10) || 0, 0, totalMax);
    if (vitNum > sumMap && classes.length) {
      let diff = vitNum - sumMap;
      for (let i = 0; i < classes.length && diff > 0; i++) {
        const cid = classes[i].classId;
        const cap = Math.max(1, parseInt(classes[i].level, 10) || 1);
        const cur = ch.hitDiceSpent[cid] || 0;
        const add = Math.min(diff, cap - cur);
        ch.hitDiceSpent[cid] = cur + add;
        diff -= add;
      }
      sumMap = vitNum;
    }

    ch.vitals.hitDiceSpent = sumMap;
    return sumMap;
  }

  function getHitDiceSummary(profile) {
    const prof = resolveProfile(profile);
    if (!prof || !prof.character) return [];
    syncHitDiceCounters(prof);

    const clsApi = getClassesApi();
    const spentMap = prof.character.hitDiceSpent || {};
    const classes = Array.isArray(prof.character.classes) && prof.character.classes.length
      ? prof.character.classes
      : [{ classId: "aventureiro", level: 1, hitDie: 8 }];

    return classes.map((c) => {
      const co = clsApi && typeof clsApi.getClassById === "function" ? clsApi.getClassById(c.classId) : null;
      const die = Number((co && co.hitDie) || c.hitDie) || 8;
      const max = Math.max(1, parseInt(c.level, 10) || 1);
      const spent = clamp(parseInt(spentMap[c.classId], 10) || 0, 0, max);
      return {
        classId: c.classId,
        className: (co && co.name) || c.classId,
        die,
        max,
        spent,
        available: Math.max(0, max - spent),
        avgHealBase: Math.floor(die / 2) + 1
      };
    });
  }

  function resetSpellsForRest(prof, restType) {
    if (!prof || !prof.spells) return { pactRecovered: 0, slotsRecovered: 0 };
    const sp = prof.spells;
    const magApi = getMagiasApi();
    if (magApi && typeof magApi.applyRestToSpells === "function") {
      try { magApi.applyRestToSpells(sp, restType); } catch (_) {}
    }

    let pactRecovered = 0;
    let slotsRecovered = 0;

    if (restType === "short") {
      pactRecovered = Math.max(Number(sp.pactSpent) || 0, Number(sp.pactSlotsUsed) || 0);
      sp.pactSpent = 0;
      sp.pactSlotsUsed = 0;
      if (sp.byClass && typeof sp.byClass === "object") {
        Object.keys(sp.byClass).forEach((cid) => {
          if (sp.byClass[cid]) {
            sp.byClass[cid].pactSlotsUsed = 0;
            sp.byClass[cid].pactSpent = 0;
          }
        });
      }
    } else if (restType === "long") {
      pactRecovered = Math.max(Number(sp.pactSpent) || 0, Number(sp.pactSlotsUsed) || 0);
      if (sp.slotsSpent && typeof sp.slotsSpent === "object") {
        Object.keys(sp.slotsSpent).forEach((c) => {
          slotsRecovered += Math.max(0, Number(sp.slotsSpent[c]) || 0);
        });
      }
      if (Array.isArray(sp.slotsUsed)) {
        const arrSum = sp.slotsUsed.reduce((a, b) => a + Math.max(0, Number(b) || 0), 0);
        slotsRecovered = Math.max(slotsRecovered, arrSum);
      }

      sp.slotsUsed = [0, 0, 0, 0, 0, 0, 0, 0, 0];
      sp.slotsSpent = {};
      sp.pactSlotsUsed = 0;
      sp.pactSpent = 0;
      sp.arcanumUsed = {};
      sp.innateUsesSpent = {};
      sp.innateSpent = {};
      sp.concentration = null;

      if (sp.byClass && typeof sp.byClass === "object") {
        Object.keys(sp.byClass).forEach((cid) => {
          const entry = sp.byClass[cid];
          if (!entry) return;
          entry.slotsUsed = [0, 0, 0, 0, 0, 0, 0, 0, 0];
          entry.slotsSpent = {};
          entry.pactSlotsUsed = 0;
          entry.pactSpent = 0;
        });
      }
    }

    return { pactRecovered, slotsRecovered };
  }

  function resetClassResourcesForRest(prof, restType) {
    if (!prof || !prof.character) return 0;
    const ch = prof.character;
    let recoveredCount = 0;

    // 1. Formato `classResources`
    const resMap = ch.classResources || {};
    Object.keys(resMap).forEach((k) => {
      const r = resMap[k];
      if (!r || typeof r !== "object") return;
      if (restType === "long") {
        if (Number(r.spent) > 0) recoveredCount += Number(r.spent);
        r.spent = 0;
      } else if (restType === "short" && (r.recharge === "short" || r.shortRest)) {
        if (Number(r.spent) > 0) recoveredCount += Number(r.spent);
        r.spent = 0;
      }
    });

    // 2. Formato `resourceSpent` (usado na Ficha)
    if (ch.resourceSpent && typeof ch.resourceSpent === "object") {
      if (restType === "long") {
        Object.keys(ch.resourceSpent).forEach((k) => {
          recoveredCount += Math.max(0, Number(ch.resourceSpent[k]) || 0);
        });
        ch.resourceSpent = {};
      } else if (restType === "short") {
        const bardLvl = getClassLevel(prof, "bardo");
        Object.keys(ch.resourceSpent).forEach((k) => {
          const spent = Math.max(0, Number(ch.resourceSpent[k]) || 0);
          if (spent <= 0) return;
          if (SHORT_REST_FULL_POOLS.has(k) || (k === "res_insp_bardo" && bardLvl >= 5)) {
            recoveredCount += spent;
            ch.resourceSpent[k] = 0;
          } else if (SHORT_REST_PLUS_ONE_POOLS.has(k)) {
            ch.resourceSpent[k] = Math.max(0, spent - 1);
            recoveredCount += 1;
          }
        });
      }
    }

    // 3. Estados temporários de classe
    if (ch.classState && typeof ch.classState === "object") {
      ch.classState.felineAgilityActive = false;
      if (restType === "long") ch.classState.tempAcBonus = 0;
    }

    // 4. Hooks modulares de cada classe
    const clsApi = getClassesApi();
    (ch.classes || []).forEach((ce) => {
      const co = clsApi && typeof clsApi.getClassById === "function" ? clsApi.getClassById(ce && ce.classId) : null;
      if (!co) return;
      if (restType === "short" && typeof co.onShortRest === "function") {
        try { co.onShortRest(prof, ce); } catch (err) { console.error("[REST:onShortRest]", err); }
      }
      if (restType === "long" && typeof co.onLongRest === "function") {
        try { co.onLongRest(prof, ce); } catch (err) { console.error("[REST:onLongRest]", err); }
      }
    });

    return recoveredCount;
  }

  function rechargeRelicsForRest(prof, restType) {
    if (!prof || !prof.relics || !prof.relics.byItemId) return 0;
    let recharged = 0;
    Object.keys(prof.relics.byItemId).forEach((itemId) => {
      const rec = prof.relics.byItemId[itemId];
      if (!rec) return;
      const spent = Math.max(0, Number(rec.chargesSpent) || 0);
      if (restType === "long") {
        if (spent > 0) recharged += spent;
        rec.chargesSpent = 0;
      } else if (restType === "short" && Number(rec.grau) >= 3 && spent > 0) {
        rec.chargesSpent = Math.max(0, spent - 1);
        recharged += 1;
      }
    });
    return recharged;
  }

  function getLongRestDurationHours(profile) {
    const prof = resolveProfile(profile);
    if (!prof || !prof.character) return 8;
    const sp = norm(prof.character.speciesId);
    const prereq = getPrereq();
    const isElf = sp === "elfo" || sp.includes("elf") || sp === "eladrin" || sp === "shadar_kai" || sp === "shadar-kai";
    if (isElf) {
      const alwaysAwake = prereq && (
        (typeof prereq.hasFeat === "function" && prereq.hasFeat(prof, "Sempre Ligado")) ||
        (typeof prereq.hasTitle === "function" && prereq.hasTitle(prof, "Sempre Ligado"))
      );
      return alwaysAwake ? 2 : 4;
    }
    return 8;
  }

  function consumeMorningSupplies(prof) {
    const st = getStore();
    if (!prof || !prof.inventory || !st || !st.isRuleEnabled("showTravelSupplies")) {
      return { enabled: false };
    }
    if (!prof.inventory.supplies) prof.inventory.supplies = { rations: 5, water: 2, torches: 5 };
    const sup = prof.inventory.supplies;
    const missing = [];

    if ((Number(sup.rations) || 0) > 0) sup.rations -= 1;
    else missing.push("Ração");

    if ((Number(sup.water) || 0) > 0) sup.water -= 1;
    else missing.push("Água");

    if (missing.length) {
      prof.character.exhaustion = Math.min(6, (Number(prof.character.exhaustion) || 0) + 1);
      if (prof.character.vitals) prof.character.vitals.exhaustion = prof.character.exhaustion;
    }

    return {
      enabled: true,
      consumed: missing.length === 0,
      missing,
      remaining: Object.assign({}, sup)
    };
  }

  /* --------------------------------------------------------------------------
     3. EXECUÇÃO DOS DESCANSOS (CURTO & LONGO — REGRAS 5.5e 2024)
     -------------------------------------------------------------------------- */
  function takeShortRest(profile, opts) {
    const prof = resolveProfile(profile);
    const st = getStore();
    if (!prof || !st) return { ok: false, reason: "Nenhum perfil ativo." };

    const o = opts || {};
    const ch = prof.character;
    syncHitDiceCounters(prof);

    // 1. Aplica gasto manual de Dados de Vida por classe (rolados fisicamente na mesa)
    let totalHdSpentNow = 0;
    const hdByClass = o.hitDiceByClass && typeof o.hitDiceByClass === "object" ? o.hitDiceByClass : null;
    if (hdByClass) {
      const summary = getHitDiceSummary(prof);
      summary.forEach((h) => {
        const spend = clamp(parseInt(hdByClass[h.classId], 10) || 0, 0, h.available);
        if (spend > 0) {
          ch.hitDiceSpent[h.classId] = (parseInt(ch.hitDiceSpent[h.classId], 10) || 0) + spend;
          totalHdSpentNow += spend;
        }
      });
      syncHitDiceCounters(prof);
    } else if (Number(o.hitDiceSpent) > 0) {
      let rem = Math.max(0, parseInt(o.hitDiceSpent, 10) || 0);
      const summary = getHitDiceSummary(prof);
      for (let i = 0; i < summary.length && rem > 0; i++) {
        const take = Math.min(rem, summary[i].available);
        if (take > 0) {
          ch.hitDiceSpent[summary[i].classId] = (parseInt(ch.hitDiceSpent[summary[i].classId], 10) || 0) + take;
          totalHdSpentNow += take;
          rem -= take;
        }
      }
      syncHitDiceCounters(prof);
    }

    // 2. Aplica cura informada pelo jogador
    const prevHp = Math.max(0, Number(ch.hpCurrent) || 0);
    const maxHp = Math.max(1, Number(ch.hpMax) || 1);
    const healInput = Math.max(0, parseInt(o.hpHealed, 10) || 0);
    let hpRecovered = 0;
    if (healInput > 0) {
      ch.hpCurrent = Math.min(maxHp, prevHp + healInput);
      hpRecovered = Math.max(0, ch.hpCurrent - prevHp);
      if (ch.hpCurrent > 0) {
        ch.deathSaves = { succ: 0, fail: 0 };
        if (ch.vitals) ch.vitals.deathSaves = { ok: 0, fail: 0 };
      }
    }

    // 3. Restaura recursos de Descanso Curto (5.5e)
    const spellRes = resetSpellsForRest(prof, "short");
    const resourcesRecovered = resetClassResourcesForRest(prof, "short");
    const relicCharges = rechargeRelicsForRest(prof, "short");

    if (typeof st.syncCharacterCompatibility === "function") {
      st.syncCharacterCompatibility(prof);
    }

    const summaryParts = [];
    if (hpRecovered > 0) summaryParts.push(`+${hpRecovered} PV`);
    if (totalHdSpentNow > 0) summaryParts.push(`${totalHdSpentNow} DV gasto(s)`);
    if (spellRes.pactRecovered > 0) summaryParts.push(`+${spellRes.pactRecovered} Pacto`);
    if (resourcesRecovered > 0) summaryParts.push(`${resourcesRecovered} recurso(s)`);
    if (relicCharges > 0) summaryParts.push(`+${relicCharges} carga(s) Relíquia`);

    if (typeof st.recordRestHistory === "function") {
      st.recordRestHistory({
        kind: "short",
        profileId: prof.id,
        profileName: ch.name || "",
        day: getCurrentDay(),
        summary: summaryParts.join(" • ") || "Recursos de descanso curto revisados"
      });
    } else {
      st.save("rest:short-complete");
    }

    st.emit("hp:changed", { profileId: prof.id, hpCurrent: ch.hpCurrent, hpMax: maxHp });
    st.emit("spells:changed", { profileId: prof.id });
    st.emit("rest:short", {
      profileId: prof.id,
      hpRecovered,
      hitDiceSpentNow: totalHdSpentNow,
      pactRecovered: spellRes.pactRecovered,
      resourcesRecovered,
      relicCharges
    });
    st.notifyVitalsRecalc(prof, "rest:short");

    // Avança o Relógio Vivo em +1 hora (60 min)
    let clockRes = null;
    if (!o.skipClockAdvance && global.LIVRO_ALMA_CLOCK && typeof global.LIVRO_ALMA_CLOCK.advanceTimeMinutes === "function") {
      clockRes = global.LIVRO_ALMA_CLOCK.advanceTimeMinutes(60, { source: "short_rest" });
    }

    if (!o.silentAudio) playSfx("rest_short");

    return {
      ok: true,
      hpRecovered,
      hpCurrent: ch.hpCurrent,
      hpMax: maxHp,
      hitDiceSpentNow: totalHdSpentNow,
      pactRecovered: spellRes.pactRecovered,
      resourcesRecovered,
      relicCharges,
      clockRes,
      summaryText: summaryParts.join(" • ")
    };
  }

  function takeLongRest(profile, opts) {
    const prof = resolveProfile(profile);
    const st = getStore();
    if (!prof || !st) return { ok: false, reason: "Nenhum perfil ativo." };

    const o = opts || {};
    const ch = prof.character;
    const prevHp = Math.max(0, Number(ch.hpCurrent) || 0);
    const maxHp = Math.max(1, Number(ch.hpMax) || 1);
    const prevExh = Math.max(0, Number(ch.exhaustion) || 0);
    const prevSpentHd = syncHitDiceCounters(prof);

    // 1. PV 100%, PV Temp zerado, Todos os Dados de Vida recuperados (regra 5.5e 2024) e −1 Exaustão
    ch.hpCurrent = maxHp;
    ch.hpTemp = 0;
    ch.hitDiceSpent = {};
    ch.deathSaves = { succ: 0, fail: 0 };
    if (prevExh > 0) ch.exhaustion = Math.max(0, prevExh - 1);

    if (ch.vitals) {
      ch.vitals.hpCurrent = maxHp;
      ch.vitals.hpTemp = 0;
      ch.vitals.hitDiceSpent = 0;
      ch.vitals.deathSaves = { ok: 0, fail: 0 };
      ch.vitals.exhaustion = ch.exhaustion;
    }

    // Remove condição Manco se ativa
    if (Array.isArray(ch.humanoidConditions)) {
      ch.humanoidConditions = ch.humanoidConditions.filter((c) => norm(c) !== "manco");
    }

    // 2. Magias, Recursos de Classe, Relíquias e Companheiros
    const spellRes = resetSpellsForRest(prof, "long");
    const resourcesRecovered = resetClassResourcesForRest(prof, "long");
    const relicCharges = rechargeRelicsForRest(prof, "long");

    let companionsHealed = 0;
    (prof.companions || []).forEach((comp) => {
      if (comp && comp.hpMax) {
        if (Number(comp.hpCurrent) < Number(comp.hpMax)) companionsHealed++;
        comp.hpCurrent = comp.hpMax;
        comp.hpTemp = 0;
      }
    });

    // 3. Suprimentos opcionais e avanço no Relógio Vivo / contador de dias da Crônica
    const suppliesRes = o.skipSupplies ? { enabled: false } : consumeMorningSupplies(prof);
    const longHrs = getLongRestDurationHours(prof);
    let clockRes = null;
    let newDay = getCurrentDay();
    if (!o.skipClockAdvance && global.LIVRO_ALMA_CLOCK && typeof global.LIVRO_ALMA_CLOCK.advanceTimeMinutes === "function") {
      clockRes = global.LIVRO_ALMA_CLOCK.advanceTimeMinutes(longHrs * 60, { source: "long_rest" });
      newDay = (clockRes && clockRes.info && clockRes.info.day) || getCurrentDay();
    } else if (o.advanceDay) {
      newDay = advanceCampaignDay(1);
    }

    if (typeof st.syncCharacterCompatibility === "function") {
      st.syncCharacterCompatibility(prof);
    }

    const hpRecovered = Math.max(0, maxHp - prevHp);
    const exhaustionReduced = prevExh > (Number(ch.exhaustion) || 0);
    const slotsRecovered = spellRes.slotsRecovered + spellRes.pactRecovered;

    const summaryParts = [];
    if (hpRecovered > 0) summaryParts.push(`+${hpRecovered} PV`);
    if (prevSpentHd > 0) summaryParts.push(`+${prevSpentHd} DV`);
    if (slotsRecovered > 0) summaryParts.push(`${slotsRecovered} espaço(s)`);
    if (resourcesRecovered > 0) summaryParts.push(`${resourcesRecovered} recurso(s)`);
    if (relicCharges > 0) summaryParts.push(`+${relicCharges} Relíquia`);
    if (exhaustionReduced) summaryParts.push(`Exaustão → ${ch.exhaustion}`);
    if (companionsHealed > 0) summaryParts.push(`${companionsHealed} companheiro(s)`);

    if (typeof st.recordRestHistory === "function") {
      st.recordRestHistory({
        kind: "long",
        profileId: prof.id,
        profileName: ch.name || "",
        day: newDay,
        summary: summaryParts.join(" • ") || `PV cheios (${maxHp}) e recursos restaurados`
      });
    } else {
      st.save("rest:long-complete");
    }

    st.emit("hp:changed", { profileId: prof.id, hpCurrent: maxHp, hpMax: maxHp });
    st.emit("spells:changed", { profileId: prof.id });
    st.emit("rest:long", {
      profileId: prof.id,
      hours: getLongRestDurationHours(prof),
      hpRecovered,
      hitDiceRecovered: prevSpentHd,
      exhaustionReduced,
      slotsRecovered,
      resourcesRecovered,
      relicCharges,
      companionsHealed,
      suppliesRes,
      day: newDay
    });
    st.notifyVitalsRecalc(prof, "rest:long");

    if (!o.silentAudio) playSfx("rest_long");

    return {
      ok: true,
      hours: getLongRestDurationHours(prof),
      hpRecovered,
      hitDiceRecovered: prevSpentHd,
      exhaustionReduced,
      slotsRecovered,
      resourcesRecovered,
      relicCharges,
      companionsHealed,
      suppliesRes,
      day: newDay,
      summaryText: summaryParts.join(" • ")
    };
  }

  /* --------------------------------------------------------------------------
     4. MODAIS LIMPOS DE DESCANSO CURTO & DESCANSO LONGO (MESA PRESENCIAL)
     -------------------------------------------------------------------------- */
  function renderRecentRestHistoryHtml(prof) {
    const st = getStore();
    if (!st || typeof st.getRestHistory !== "function") return "";
    const list = st.getRestHistory()
      .filter((r) => r && (!prof || !r.profileId || r.profileId === prof.id))
      .slice(0, 4);
    if (!list.length) return "";

    return `
      <details class="parchment-box" style="margin-top:0.55rem;">
        <summary style="cursor:pointer; font-size:0.78rem; font-weight:700;">📜 Últimos Descansos (${list.length})</summary>
        <div style="display:flex; flex-direction:column; gap:0.25rem; margin-top:0.4rem; font-size:0.76rem;">
          ${list.map((r) => `
            <div style="padding:0.25rem 0.4rem; border-radius:5px; border:1px solid var(--border);">
              <strong>${r.kind === "long" ? "🌙 Longo" : "⛺ Curto"}</strong>
              <span class="muted-note"> (Dia ${r.day || 1} • ${esc(r.at || "")})</span> — ${esc(r.summary || "")}
            </div>`).join("")}
        </div>
      </details>`;
  }

  function openShortRestModal(profile) {
    const sh = getShell();
    const prof = resolveProfile(profile);
    if (!sh) return;
    if (!prof || !prof.character) {
      toast("⚠️ Selecione ou crie um personagem primeiro.");
      return;
    }

    const ch = prof.character;
    const hitDice = getHitDiceSummary(prof);
    const conMod = getConMod(prof);
    const hpCur = Math.max(0, Number(ch.hpCurrent) || 0);
    const hpMax = Math.max(1, Number(ch.hpMax) || 1);
    const missingHp = Math.max(0, hpMax - hpCur);
    const hpPct = clamp(Math.round((hpCur / hpMax) * 100), 0, 100);

    const spendByClass = {};
    hitDice.forEach((h) => { spendByClass[h.classId] = 0; });
    let manualHeal = 0;

    const renderBody = (body) => {
      if (!body) return;
      const totalSelectedHd = Object.values(spendByClass).reduce((a, b) => a + (Number(b) || 0), 0);
      const suggestedAvgHeal = hitDice.reduce((acc, h) => {
        const cnt = Number(spendByClass[h.classId]) || 0;
        if (cnt <= 0) return acc;
        return acc + cnt * Math.max(1, h.avgHealBase + conMod);
      }, 0);
      const previewNextHp = Math.min(hpMax, hpCur + Math.max(0, Number(manualHeal) || 0));

      body.innerHTML = `
        <div class="no-glossary">
          <div class="parchment-box" style="margin-bottom:0.55rem; border-color:var(--emerald);">
            <div class="box-header" style="margin-bottom:0.25rem;">
              <strong>❤️ ${esc(ch.name)}</strong>
              <span class="badge ${hpCur < hpMax ? "badge-gold" : "badge-emerald"}">${hpCur}/${hpMax} PV${ch.hpTemp > 0 ? ` (+${ch.hpTemp} Temp)` : ""}</span>
            </div>
            <div class="combat-hp-bar-track">
              <div class="combat-hp-bar-fill ${hpCur === 0 ? "zero" : (hpCur <= Math.floor(hpMax / 2) ? "bloodied" : "")}" style="width:${hpPct}%;"></div>
            </div>
            <p class="muted-note" style="font-size:0.78rem; margin:0.4rem 0 0;">
              Role seus <strong>Dados de Vida</strong> fisicamente na mesa, marque quantos gastou abaixo e informe o total de PV curados (soma dos dados + <strong>${conMod >= 0 ? "+" : ""}${conMod} CON</strong> por dado).
            </p>
          </div>

          <div class="parchment-box" style="margin-bottom:0.55rem;">
            <div class="mini-label" style="margin-bottom:0.35rem;">1. Dados de Vida Gastos (Mod. CON: ${conMod >= 0 ? "+" : ""}${conMod})</div>
            <div style="display:flex; flex-direction:column; gap:0.35rem;">
              ${hitDice.map((h) => {
                const curSpend = spendByClass[h.classId] || 0;
                return `
                  <div class="vault-item" style="margin:0; padding:0.35rem 0.5rem;">
                    <div style="min-width:0; flex:1;">
                      <strong>d${h.die} — ${esc(h.className)}</strong>
                      <div class="muted-note" style="font-size:0.74rem;">Disponíveis: <strong>${h.available}/${h.max}</strong> • Média/dado: +${Math.max(1, h.avgHealBase + conMod)} PV</div>
                    </div>
                    <div class="inline-controls">
                      <button type="button" class="btn btn-ink btn-sm" data-sr-hd-dec="${esc(h.classId)}" ${curSpend <= 0 ? "disabled" : ""}>−</button>
                      <span class="badge ${curSpend > 0 ? "badge-emerald" : "badge-ink"}" style="min-width:34px; text-align:center;">${curSpend}</span>
                      <button type="button" class="btn btn-emerald btn-sm" data-sr-hd-inc="${esc(h.classId)}" ${curSpend >= h.available ? "disabled" : ""}>+</button>
                    </div>
                  </div>`;
              }).join("")}
            </div>

            <div class="field-pair" style="margin-top:0.55rem; align-items:end;">
              <label for="sr-inp-heal">PV Curados na Mesa (Total)
                <input type="number" id="sr-inp-heal" name="shortRestHealTotal" min="0" max="${missingHp}" value="${manualHeal}">
              </label>
              <div style="display:flex; flex-direction:column; gap:0.25rem;">
                <button type="button" id="btn-sr-use-avg" class="btn btn-ink btn-sm" ${totalSelectedHd <= 0 || missingHp <= 0 ? "disabled" : ""}>
                  📊 Usar Média (+${Math.min(missingHp, suggestedAvgHeal)} PV)
                </button>
                <span class="muted-note" style="font-size:0.74rem; text-align:center;">
                  Prévia: ${hpCur} → <strong>${previewNextHp}/${hpMax} PV</strong>
                </span>
              </div>
            </div>
          </div>

          <div class="parchment-box" style="margin-bottom:0.65rem;">
            <div class="mini-label" style="margin-bottom:0.25rem;">2. Recuperação Automática</div>
            <ul style="margin:0; padding-left:1.15rem; font-size:0.79rem; line-height:1.48;">
              <li><strong>Magia de Pacto</strong> (Bruxo/Xamã) restaurada integralmente.</li>
              <li><strong>Recursos Curtos</strong> (Surto de Ação, Foco/Ki, Chakra, Vigor, Insp. Bárdica Nv. 5+) restaurados.</li>
              <li><strong>+1 uso:</strong> Fúria, Retomar Fôlego, Canalizar Divindade e Forma Selvagem.</li>
              <li><strong>Relíquias Grau III+:</strong> +1 carga da Trilha recuperada.</li>
            </ul>
          </div>

          <div class="inline-controls" style="justify-content:space-between;">
            <button type="button" id="btn-sr-cancel" class="btn btn-ink btn-sm">Cancelar</button>
            <button type="button" id="btn-sr-confirm" class="btn btn-emerald">Concluir Descanso Curto</button>
          </div>

          ${renderRecentRestHistoryHtml(prof)}
        </div>
      `;

      body.querySelectorAll("[data-sr-hd-dec]").forEach((btn) => {
        btn.onclick = () => {
          const cid = btn.dataset.srHdDec;
          spendByClass[cid] = Math.max(0, (spendByClass[cid] || 0) - 1);
          playSfx("click");
          renderBody(body);
        };
      });

      body.querySelectorAll("[data-sr-hd-inc]").forEach((btn) => {
        btn.onclick = () => {
          const cid = btn.dataset.srHdInc;
          const info = hitDice.find((x) => x.classId === cid);
          if (!info) return;
          spendByClass[cid] = Math.min(info.available, (spendByClass[cid] || 0) + 1);
          playSfx("click");
          renderBody(body);
        };
      });

      const healInp = body.querySelector("#sr-inp-heal");
      if (healInp) {
        healInp.oninput = (e) => {
          manualHeal = clamp(parseInt(e.target.value, 10) || 0, 0, missingHp);
        };
      }

      const avgBtn = body.querySelector("#btn-sr-use-avg");
      if (avgBtn) {
        avgBtn.onclick = () => {
          manualHeal = Math.min(missingHp, suggestedAvgHeal);
          playSfx("click");
          renderBody(body);
        };
      }

      body.querySelector("#btn-sr-cancel").onclick = () => sh.closeDialog();
      body.querySelector("#btn-sr-confirm").onclick = () => {
        const curVal = body.querySelector("#sr-inp-heal");
        const finalHeal = curVal ? clamp(parseInt(curVal.value, 10) || 0, 0, missingHp) : manualHeal;
        const res = takeShortRest(prof, { hitDiceByClass: spendByClass, hpHealed: finalHeal });
        if (res.ok) {
          sh.closeDialog();
          sh.renderAll();
          toast(`<strong>Descanso Curto concluído!</strong>${res.summaryText ? ` (${esc(res.summaryText)})` : ""}`, 4200);
        }
      };
    };

    const body = sh.openDialog("Descanso Curto", "", "modal-md");
    renderBody(body);
  }

  function openLongRestModal(profile) {
    const sh = getShell();
    const st = getStore();
    const prereq = getPrereq();
    const prof = resolveProfile(profile);
    if (!sh) return;
    if (!prof || !prof.character) {
      toast("⚠️ Selecione ou crie um personagem primeiro.");
      return;
    }

    const ch = prof.character;
    const hpCur = Math.max(0, Number(ch.hpCurrent) || 0);
    const hpMax = Math.max(1, Number(ch.hpMax) || 1);
    const exh = Math.max(0, Number(ch.exhaustion) || 0);
    const hitDice = getHitDiceSummary(prof);
    const spentHdTotal = hitDice.reduce((acc, h) => acc + h.spent, 0);
    const longHrs = getLongRestDurationHours(prof);
    const showSupplies = Boolean(st && typeof st.isRuleEnabled === "function" && st.isRuleEnabled("showTravelSupplies"));
    const sup = (prof.inventory && prof.inventory.supplies) || { rations: 0, water: 0, torches: 0 };
    const isCaster = Boolean(prereq && typeof prereq.hasSpellcastingAccess === "function" && prereq.hasSpellcastingAccess(prof));
    const curDay = getCurrentDay();

    const body = sh.openDialog(`Descanso Longo (${longHrs}h)`, `
      <div class="no-glossary">
        <div class="parchment-box" style="margin-bottom:0.6rem; border-color:var(--gold);">
          <div class="box-header" style="margin-bottom:0.3rem;">
            <strong>${esc(ch.name)} — Recuperação Completa</strong>
            <span class="badge badge-gold">${longHrs < 8 ? `Transe (${longHrs}h)` : `${longHrs}h`}</span>
          </div>
          <ul style="margin:0.2rem 0 0; padding-left:1.15rem; font-size:0.81rem; line-height:1.52;">
            <li><strong>Pontos de Vida:</strong> ${hpCur} → <strong>${hpMax}/${hpMax}</strong> (PV Temp e Testes contra Morte zerados).</li>
            <li><strong>Dados de Vida:</strong> <strong>todos recuperados</strong>${spentHdTotal > 0 ? ` (+${spentHdTotal} gasto[s])` : " (já cheios)"}.</li>
            <li><strong>Magias &amp; Concentração:</strong> todos os espaços, Magia de Pacto, usos inatos e concentração reiniciados.</li>
            <li><strong>Recursos &amp; Relíquias:</strong> todas as habilidades de classe e cargas de Relíquias recarregadas.</li>
            <li><strong>Exaustão:</strong> ${exh > 0 ? `reduz de Nv. ${exh} → <strong>Nv. ${exh - 1}</strong>` : "0/6 (sem exaustão)"}.</li>
            ${(prof.companions && prof.companions.length) ? `<li><strong>Companheiros (${prof.companions.length}):</strong> PV totalmente restaurados.</li>` : ""}
          </ul>
        </div>

        <div class="tactical-checks" style="flex-direction:column; align-items:stretch; gap:0.35rem; margin-bottom:0.65rem;">
          <label class="check-pill" for="chk-lr-adv-day" style="justify-content:flex-start;">
            <input type="checkbox" id="chk-lr-adv-day" ${restUiPrefs.advanceDayOnLong ? "checked" : ""}>
            <span>Avançar dia da Crônica (Dia ${curDay} → Dia ${curDay + 1})</span>
          </label>
          ${showSupplies ? `
            <label class="check-pill" for="chk-lr-supplies" style="justify-content:flex-start;">
              <input type="checkbox" id="chk-lr-supplies" ${restUiPrefs.consumeSupplies ? "checked" : ""}>
              <span>🍞 Consumir 1 Ração (${sup.rations || 0}) e 1 Água (${sup.water || 0})</span>
            </label>` : ""}
          ${isCaster ? `
            <label class="check-pill" for="chk-lr-grimorio" style="justify-content:flex-start;">
              <input type="checkbox" id="chk-lr-grimorio" ${restUiPrefs.openGrimorioAfterLong ? "checked" : ""}>
              <span>🔮 Abrir Grimório ao acordar para ajustar Magias Preparadas</span>
            </label>` : ""}
        </div>

        <div class="inline-controls" style="justify-content:space-between;">
          <button type="button" id="btn-lr-cancel" class="btn btn-ink btn-sm">Cancelar</button>
          <button type="button" id="btn-lr-confirm" class="btn btn-gold">🌙 Concluir Descanso Longo</button>
        </div>

        ${renderRecentRestHistoryHtml(prof)}
      </div>
    `, "modal-md");

    if (!body) return;

    const chkDay = body.querySelector("#chk-lr-adv-day");
    if (chkDay) chkDay.onchange = (e) => { restUiPrefs.advanceDayOnLong = e.target.checked; };
    const chkSup = body.querySelector("#chk-lr-supplies");
    if (chkSup) chkSup.onchange = (e) => { restUiPrefs.consumeSupplies = e.target.checked; };
    const chkGrim = body.querySelector("#chk-lr-grimorio");
    if (chkGrim) chkGrim.onchange = (e) => { restUiPrefs.openGrimorioAfterLong = e.target.checked; };

    body.querySelector("#btn-lr-cancel").onclick = () => sh.closeDialog();
    body.querySelector("#btn-lr-confirm").onclick = () => {
      const res = takeLongRest(prof, {
        advanceDay: restUiPrefs.advanceDayOnLong,
        skipSupplies: !restUiPrefs.consumeSupplies
      });
      if (!res.ok) return;

      let msg = `🌙 <strong>Descanso Longo concluído!</strong>${res.summaryText ? ` (${esc(res.summaryText)})` : ""}`;
      if (res.suppliesRes && res.suppliesRes.enabled && res.suppliesRes.missing.length) {
        msg += `<br><small>⚠️ Faltou ${esc(res.suppliesRes.missing.join(" e "))} (+1 Exaustão).</small>`;
      }

      sh.closeDialog();
      sh.renderAll();
      toast(msg, 4800);

      if (restUiPrefs.openGrimorioAfterLong && isCaster) {
        sh.switchView("view-ficha");
        sh.switchFichaSub("sub-ficha-grimorio");
      }
    };
  }

  function openModal(initialTab) {
    if (initialTab === "long") openLongRestModal();
    else openShortRestModal();
  }

  function init() {
    // Sem relógio de topo para sincronizar na v7.2
  }

  /* --------------------------------------------------------------------------
     5. EXPORTAÇÃO PÚBLICA (`LIVRO_ALMA_TIME` v7.2)
     -------------------------------------------------------------------------- */
  global.LIVRO_ALMA_TIME = {
    init,
    getCurrentDay,
    advanceCampaignDay,
    getClockState,
    getFormattedClock,
    getHitDiceSummary,
    syncHitDiceCounters,
    getLongRestDurationHours,
    takeShortRest,
    takeLongRest,
    performShortRest: takeShortRest,
    performLongRest: takeLongRest,
    openShortRestModal,
    openLongRestModal,
    openModal,
    openTempoModal: openModal
  };
})(window);
