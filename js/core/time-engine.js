/* ============================================================================
   LIVRO DA ALMA v6.0 — LOTE 3, ENTREGA 3.2: MOTOR DE TEMPO, ASSISTENTE DE
   DESCANSOS GUIADOS (5.5e) & ALERTAS DA OFICINA NPC
   Arquivo: js/core/time-engine.js
   Exportação Global: window.LIVRO_ALMA_TIME (+ ponte LIVRO_ALMA_TEMPO_SYNC)
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/encumbrance-engine.js (LIVRO_ALMA_ENCUMBRANCE)
     - js/core/prereq-engine.js (LIVRO_ALMA_PREREQ)
     - js/core/dice-engine.js (LIVRO_ALMA_DICE)
     - js/core/audio-ambiente.js (LIVRO_ALMA_AUDIO)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
     - data/magias/motor-magias.js (LIVRO_ALMA_MAGIAS)
   Novidades v6.0 (Itens 14 & 33):
     - Assistente Guiado de Descanso Curto (1h) e Descanso Longo (8h/4h/2h)
       com checklist de recuperação, Dados de Vida interativos e resumo final
     - Sincronização bidirecional total com `slotsSpent`/`slotsUsed`,
       `pactSpent`/`pactSlotsUsed`, `resourceSpent` (+1 uso 5.5e no Curto),
       `vitals.hitDiceSpent` e `turnEconomy`
     - Alertas de Encomendas Prontas da Oficina NPC no topo e pós-descanso
     - Registro das rolagens de Dado de Vida e Sobrecarga na Central 5.5e
   ============================================================================ */

(function (global) {
  "use strict";

  /* --------------------------------------------------------------------------
     1. CONSTANTES DE LUA, PERÍODOS DO DIA, CLIMA & RECARGA DE RECURSOS 5.5e
     -------------------------------------------------------------------------- */
  const MOON_PHASES = [
    { idx: 0, icon: "🌑", name: "Lua Nova" },
    { idx: 1, icon: "🌒", name: "Crescente Côncava" },
    { idx: 2, icon: "🌓", name: "Quarto Crescente" },
    { idx: 3, icon: "🌔", name: "Crescente Gibosa" },
    { idx: 4, icon: "🌕", name: "Lua Cheia" },
    { idx: 5, icon: "🌖", name: "Minguante Gibosa" },
    { idx: 6, icon: "🌗", name: "Quarto Minguante" },
    { idx: 7, icon: "🌘", name: "Minguante Côncava" }
  ];

  const WEATHER_OPTIONS = [
    "Limpo",
    "Nublado",
    "Chuva Leve",
    "Tempestade",
    "Neblina Densa",
    "Frio Extremo",
    "Calor Extremo",
    "Vento Forte"
  ];

  // Pools em `ch.resourceSpent` que recarregam 100% em Descanso Curto
  const SHORT_REST_FULL_POOLS = new Set([
    "res_surto",
    "res_foco_monge",
    "res_chakra",
    "res_vigor_lut"
  ]);

  // Pools 5.5e em `ch.resourceSpent` que recuperam +1 uso em Descanso Curto
  const SHORT_REST_PLUS_ONE_POOLS = new Set([
    "res_furia",
    "res_canal_div",
    "res_forma_selv",
    "res_retomar"
  ]);

  const modalState = {
    activeTab: "clock", // clock | short | long
    shortRestRolls: [],
    lastSummaryHtml: "",
    consumeSupplies: true,
    openGrimorioAfterLong: false
  };

  /* --------------------------------------------------------------------------
     2. ACESSORES SEGUROS & UTILITÁRIOS DE RELÓGIO
     -------------------------------------------------------------------------- */
  function getStore()       { return global.LIVRO_ALMA_STORE || null; }
  function getEncumbrance() { return global.LIVRO_ALMA_ENCUMBRANCE || null; }
  function getPrereq()      { return global.LIVRO_ALMA_PREREQ || null; }
  function getDice()        { return global.LIVRO_ALMA_DICE || null; }
  function getShell()       { return global.LIVRO_ALMA_SHELL || null; }
  function getClassesApi()  { return global.LIVRO_ALMA_CLASSES || null; }
  function getMagiasApi()   { return global.LIVRO_ALMA_MAGIAS || null; }
  function getAudio()       { return global.LIVRO_ALMA_AUDIO || global.GRIMORIO_VISUAL_AUDIO || null; }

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
    const a = getAudio();
    if (a && typeof a.playSfx === "function") a.playSfx(name);
  }

  function toast(html, ms) {
    const sh = getShell();
    if (sh && typeof sh.toast === "function") sh.toast(html, ms);
  }

  function rollDie(sides) {
    const s = Math.max(2, Number(sides) || 20);
    const dice = getDice();
    if (dice && typeof dice.rollDie === "function") return dice.rollDie(s);
    if (global.GRIMORIO_RNG && typeof global.GRIMORIO_RNG.rollDie === "function") {
      return global.GRIMORIO_RNG.rollDie(s);
    }
    const store = getStore();
    if (store && typeof store.rollDie === "function") return store.rollDie(s);
    return Math.floor(Math.random() * s) + 1;
  }

  function recordInDice(payload) {
    const dice = getDice();
    if (dice && typeof dice.recordExternalRoll === "function") {
      dice.recordExternalRoll(payload);
    }
  }

  function resolveProfile(profile) {
    if (profile && profile.character) return profile;
    const store = getStore();
    return store && typeof store.getActiveProfile === "function" ? store.getActiveProfile() : null;
  }

  function getClassLevel(prof, classId) {
    if (!prof || !prof.character || !Array.isArray(prof.character.classes)) return 0;
    const t = norm(classId);
    return prof.character.classes
      .filter((c) => c && norm(c.classId) === t)
      .reduce((acc, c) => acc + Math.max(0, parseInt(c.level, 10) || 0), 0);
  }

  function ensureClock() {
    const store = getStore();
    if (!store) return { day: 1, hour: 8, minute: 0, moonPhaseIdx: 0, weather: "Limpo" };
    const camp = store.getCampaign();
    if (!camp.time || typeof camp.time !== "object") {
      camp.time = { day: 1, hour: 8, minute: 0, moonPhaseIdx: 0, weather: "Limpo" };
    }
    camp.time.day = Math.max(1, parseInt(camp.time.day, 10) || 1);
    camp.time.hour = Math.max(0, Math.min(23, parseInt(camp.time.hour, 10) || 0));
    camp.time.minute = Math.max(0, Math.min(59, parseInt(camp.time.minute, 10) || 0));
    if (typeof camp.time.moonPhaseIdx !== "number") {
      camp.time.moonPhaseIdx = calcMoonIndexForDay(camp.time.day);
    }
    if (!camp.time.weather) camp.time.weather = "Limpo";
    return camp.time;
  }

  function calcMoonIndexForDay(day) {
    const d = Math.max(1, parseInt(day, 10) || 1);
    return Math.floor(((d - 1) % 28) / 3.5) % MOON_PHASES.length;
  }

  function getTotalMinutes() {
    const t = ensureClock();
    return (t.day - 1) * 1440 + t.hour * 60 + t.minute;
  }

  function getTotalHours() {
    const t = ensureClock();
    return (t.day - 1) * 24 + t.hour + (t.minute / 60);
  }

  function getPeriodOfDay(hour) {
    const h = hour != null ? Number(hour) : ensureClock().hour;
    if (h >= 0 && h < 5)  return { id: "madrugada", icon: "🌙", label: "Madrugada" };
    if (h >= 5 && h < 7)  return { id: "amanhecer", icon: "🌅", label: "Amanhecer" };
    if (h >= 7 && h < 12) return { id: "manha",     icon: "☀️", label: "Manhã" };
    if (h >= 12 && h < 18)return { id: "tarde",     icon: "☀️", label: "Tarde" };
    if (h >= 18 && h < 20)return { id: "entardecer",icon: "🌇", label: "Entardecer" };
    return { id: "noite", icon: "🌙", label: "Noite" };
  }

  function getMoonPhase() {
    const t = ensureClock();
    return MOON_PHASES[t.moonPhaseIdx % MOON_PHASES.length] || MOON_PHASES[0];
  }

  function getReadyWorkshopOrdersCount(profileId) {
    const store = getStore();
    if (!store || typeof store.getWorkshopOrders !== "function") return 0;
    const orders = store.getWorkshopOrders(profileId || null) || [];
    return orders.filter((o) => o && o.completed).length;
  }

  function getClockState() {
    const t = ensureClock();
    const period = getPeriodOfDay(t.hour);
    const moon = getMoonPhase();
    const hh = String(t.hour).padStart(2, "0");
    const mm = String(t.minute).padStart(2, "0");
    const readyOrders = getReadyWorkshopOrdersCount(null);
    return {
      day: t.day,
      hour: t.hour,
      minute: t.minute,
      weather: t.weather,
      period,
      moon,
      readyOrders,
      totalHours: getTotalHours(),
      totalMinutes: getTotalMinutes(),
      shortLabel: `Dia ${t.day} • ${hh}:${mm}`,
      compactLabel: `Dia ${t.day} • ${hh}h${t.minute ? mm : ""}${readyOrders > 0 ? ` • 🔨${readyOrders}` : ""}`,
      fullLabel: `Dia ${t.day} • ${hh}:${mm} (${period.label}) • ${moon.icon} ${moon.name}`
    };
  }

  function getFormattedClock() {
    const st = getClockState();
    return st.readyOrders > 0 ? `${st.shortLabel} (🔨${st.readyOrders})` : st.shortLabel;
  }

  function setWeather(weather) {
    const store = getStore();
    const t = ensureClock();
    t.weather = String(weather || "Limpo");
    if (store) {
      store.save("time:weather");
      store.emit("time:changed", getClockState());
    }
    return t.weather;
  }

  /* --------------------------------------------------------------------------
     3. MOTOR DE AVANÇO DE TEMPO (OFICINA, VALIDADES 24h, ÓLEO & SOBRECARGA)
     -------------------------------------------------------------------------- */
  function processWorkshopOrders(deltaHours) {
    const store = getStore();
    if (!store || deltaHours <= 0) return [];
    const camp = store.getCampaign();
    if (!Array.isArray(camp.workshopOrders) || !camp.workshopOrders.length) return [];

    const completedNow = [];
    camp.workshopOrders.forEach((ord) => {
      if (!ord || ord.completed) return;
      ord.hoursRemaining = Math.max(0, Math.round(((Number(ord.hoursRemaining) || 0) - deltaHours) * 100) / 100);
      if (ord.hoursRemaining <= 0) {
        ord.completed = true;
        ord.completedAt = store.nowShortBr();
        completedNow.push(ord);
        store.emit("workshop:order-completed", { order: ord });
      }
    });

    if (completedNow.length) {
      store.emit("workshop:orders-changed", { completedNow });
    }
    return completedNow;
  }

  function processExpiringItems(nowTotalHours) {
    const store = getStore();
    if (!store) return [];
    const expiredReport = [];

    store.getProfiles().forEach((prof) => {
      if (!prof || !prof.inventory || !Array.isArray(prof.inventory.items)) return;
      const kept = [];
      let changed = false;

      prof.inventory.items.forEach((it) => {
        if (it && Number(it.expiresAtTotalHours) > 0 && nowTotalHours >= Number(it.expiresAtTotalHours)) {
          expiredReport.push({ profileId: prof.id, profileName: prof.character.name, itemName: it.name });
          changed = true;
        } else {
          kept.push(it);
        }
      });

      if (changed) {
        prof.inventory.items = kept;
        store.emit("inventory:changed", { profileId: prof.id, reason: "time:expired-items" });
      }
    });

    return expiredReport;
  }

  function processOilDecay(currentDay) {
    const store = getStore();
    if (!store) return [];
    const expiredOil = [];

    store.getProfiles().forEach((prof) => {
      if (!prof || !prof.relics || !prof.relics.byItemId) return;
      Object.keys(prof.relics.byItemId).forEach((itemId) => {
        const rec = prof.relics.byItemId[itemId];
        if (rec && Number(rec.oilActiveUntilDay) > 0 && currentDay > Number(rec.oilActiveUntilDay)) {
          rec.oilActiveUntilDay = 0;
          const invItem = ((prof.inventory && prof.inventory.items) || []).find((i) => i && i.id === itemId);
          expiredOil.push({
            profileId: prof.id,
            profileName: prof.character.name,
            itemName: invItem ? invItem.name : itemId
          });
        }
      });
    });

    return expiredOil;
  }

  function evaluateOverloadTravel(profile, hoursTraveled) {
    const prof = resolveProfile(profile);
    const enc = getEncumbrance();
    const prereq = getPrereq();
    if (!prof || !enc || hoursTraveled < 1) return null;

    const encState = enc.getEncumbranceState(prof);
    if (!encState || !encState.isOverloaded || !encState.travelSaveDC) return null;

    const dc = encState.travelSaveDC;
    const eff = prereq ? prereq.getEffectiveAttributes(prof) : { mods: { CON: 0 }, bp: 2 };
    const isProfCon = Array.isArray(prof.character.saveProfs) && prof.character.saveProfs.includes("CON");
    const conBonus = (eff.mods.CON || 0) + (isProfCon ? (eff.bp || 2) : 0);
    const exhPen = (Number(prof.character.exhaustion) || 0) * 2;

    const r1 = rollDie(20);
    const r2 = encState.level >= 3 ? rollDie(20) : r1;
    const d20 = encState.level >= 3 ? Math.min(r1, r2) : r1;
    const total = d20 + conBonus - exhPen;
    const passed = total >= dc;

    if (!passed) {
      prof.character.exhaustion = Math.min(6, (Number(prof.character.exhaustion) || 0) + 1);
      if (prof.character.vitals) prof.character.vitals.exhaustion = prof.character.exhaustion;
    }

    recordInDice({
      label: `TR CON Viagem Sobrecarregada (CD ${dc})`,
      source: prof.character.name || "Relógio",
      expression: encState.level >= 3 ? `2d20↓ ${conBonus - exhPen >= 0 ? "+" : ""}${conBonus - exhPen}` : `1d20 ${conBonus - exhPen >= 0 ? "+" : ""}${conBonus - exhPen}`,
      total,
      breakdown: `${passed ? "Passou!" : "Falhou (+1 Exaustão)"} • d20=${d20}`
    });

    return {
      tested: true,
      passed,
      dc,
      d20,
      conBonus,
      exhPen,
      total,
      disadvantage: encState.level >= 3,
      newExhaustion: prof.character.exhaustion,
      overloadLabel: encState.label
    };
  }

  function advanceMinutes(minutes, opts) {
    const store = getStore();
    const o = opts || {};
    const addMins = Math.max(0, Math.round(Number(minutes) || 0));
    if (addMins <= 0) return { ok: true, clock: getClockState(), completedOrders: [], expiredItems: [], expiredOil: [], overloadCheck: null };

    const t = ensureClock();
    const prevDay = t.day;
    const nextTotalMins = getTotalMinutes() + addMins;

    t.day = Math.floor(nextTotalMins / 1440) + 1;
    t.hour = Math.floor((nextTotalMins % 1440) / 60);
    t.minute = nextTotalMins % 60;
    t.moonPhaseIdx = calcMoonIndexForDay(t.day);

    const deltaHours = addMins / 60;
    const nowTotalHours = getTotalHours();

    const completedOrders = processWorkshopOrders(deltaHours);
    const expiredItems = processExpiringItems(nowTotalHours);
    const expiredOil = t.day > prevDay ? processOilDecay(t.day) : [];
    const overloadCheck = o.isTravel ? evaluateOverloadTravel(o.profile, deltaHours) : null;

    if (store) {
      store.save(o.reason || "time:advanced");
      store.emit("time:changed", {
        clock: getClockState(),
        deltaMinutes: addMins,
        deltaHours,
        dayChanged: t.day > prevDay,
        completedOrders,
        expiredItems,
        expiredOil,
        overloadCheck
      });
      if (overloadCheck && !overloadCheck.passed) {
        store.notifyVitalsRecalc(resolveProfile(o.profile), "time:overload-exhaustion");
      }
    }

    if (completedOrders.length && !o.silentOrders) {
      playSfx("unlock");
    }

    syncHeaderClock();
    return {
      ok: true,
      clock: getClockState(),
      dayChanged: t.day > prevDay,
      completedOrders,
      expiredItems,
      expiredOil,
      overloadCheck
    };
  }

  function advanceHours(hours, opts) {
    return advanceMinutes(Math.round((Number(hours) || 0) * 60), opts);
  }

  function advanceDays(days, opts) {
    return advanceHours((Number(days) || 0) * 24, opts);
  }

  function claimCompletedOrder(orderId) {
    const store = getStore();
    if (!store || !orderId) return false;
    const camp = store.getCampaign();
    const before = (camp.workshopOrders || []).length;
    camp.workshopOrders = (camp.workshopOrders || []).filter((o) => o && o.id !== orderId);
    if (camp.workshopOrders.length === before) return false;
    store.save("workshop:order-claimed");
    store.emit("workshop:orders-changed", { claimedId: orderId });
    syncHeaderClock();
    return true;
  }

  /* --------------------------------------------------------------------------
     4. DADOS DE VIDA, DESCANSO CURTO & DESCANSO LONGO (SINCRONIZADOS v6.0)
     -------------------------------------------------------------------------- */
  function syncHitDiceCounters(prof) {
    if (!prof || !prof.character) return 0;
    const ch = prof.character;
    if (!ch.hitDiceSpent || typeof ch.hitDiceSpent !== "object") ch.hitDiceSpent = {};
    if (!ch.vitals || typeof ch.vitals !== "object") ch.vitals = {};

    const classes = Array.isArray(ch.classes) ? ch.classes : [];
    const sumMap = classes.reduce((acc, c) => acc + Math.max(0, parseInt(ch.hitDiceSpent[c.classId], 10) || 0), 0);
    const vitNum = Math.max(0, parseInt(ch.vitals.hitDiceSpent, 10) || 0);

    // Se a ficha alterou vitals.hitDiceSpent diretamente sem atualizar o mapa por classe, absorve na classe principal
    if (vitNum > sumMap && classes.length) {
      const diff = vitNum - sumMap;
      const primaryId = classes[0].classId;
      ch.hitDiceSpent[primaryId] = (parseInt(ch.hitDiceSpent[primaryId], 10) || 0) + diff;
      return vitNum;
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

    return (prof.character.classes || []).map((c) => {
      const co = clsApi && typeof clsApi.getClassById === "function" ? clsApi.getClassById(c.classId) : null;
      const die = (co && co.hitDie) || Number(c.hitDie) || 8;
      const max = Math.max(1, parseInt(c.level, 10) || 1);
      const spent = Math.max(0, Math.min(max, parseInt(spentMap[c.classId], 10) || 0));
      return {
        classId: c.classId,
        className: (co && co.name) || c.classId,
        die,
        max,
        spent,
        available: Math.max(0, max - spent)
      };
    });
  }

  function spendHitDie(classId, profile) {
    const prof = resolveProfile(profile);
    const store = getStore();
    const prereq = getPrereq();
    if (!prof || !store) return { ok: false, reason: "Nenhum perfil ativo." };

    const list = getHitDiceSummary(prof);
    const target = list.find((h) => h.classId === classId) || list.find((h) => h.available > 0);
    if (!target || target.available <= 0) {
      return { ok: false, reason: "Sem Dados de Vida disponíveis para gastar." };
    }

    if (!prof.character.hitDiceSpent || typeof prof.character.hitDiceSpent !== "object") {
      prof.character.hitDiceSpent = {};
    }
    prof.character.hitDiceSpent[target.classId] = (Number(prof.character.hitDiceSpent[target.classId]) || 0) + 1;
    syncHitDiceCounters(prof);

    const eff = prereq ? prereq.getEffectiveAttributes(prof) : { mods: { CON: 0 } };
    const conMod = Number(eff.mods && eff.mods.CON) || 0;
    const roll = rollDie(target.die);
    const healed = Math.max(1, roll + conMod);
    const beforeHp = Math.max(0, Number(prof.character.hpCurrent) || 0);
    const maxHp = Math.max(1, Number(prof.character.hpMax) || 1);
    prof.character.hpCurrent = Math.min(maxHp, beforeHp + healed);

    if (prof.character.vitals) {
      prof.character.vitals.hpCurrent = prof.character.hpCurrent;
      if (prof.character.hpCurrent > 0) prof.character.vitals.deathSaves = { ok: 0, fail: 0 };
    }
    if (prof.character.hpCurrent > 0 && prof.character.deathSaves) {
      prof.character.deathSaves = { succ: 0, fail: 0 };
    }

    if (typeof store.syncCharacterCompatibility === "function") {
      store.syncCharacterCompatibility(prof);
    }

    recordInDice({
      label: `Descanso Curto — Dado de Vida (${target.className})`,
      source: prof.character.name || "Descanso",
      expression: `1d${target.die}${conMod >= 0 ? "+" : ""}${conMod}`,
      total: `+${healed} PV`,
      breakdown: `[${roll}] ${conMod >= 0 ? "+" : ""}${conMod} → PV ${prof.character.hpCurrent}/${maxHp}`
    });

    store.save("rest:hit-die");
    store.emit("hp:changed", { profileId: prof.id, hpCurrent: prof.character.hpCurrent, hpMax: maxHp });
    store.notifyVitalsRecalc(prof, "rest:hit-die");
    return {
      ok: true,
      className: target.className,
      die: target.die,
      roll,
      conMod,
      healed,
      hpCurrent: prof.character.hpCurrent,
      hpMax: maxHp
    };
  }

  function resetSpellsForRest(prof, restType) {
    if (!prof || !prof.spells) return { pactRecovered: 0, slotsRecovered: 0 };
    const sp = prof.spells;
    const magApi = getMagiasApi();
    if (magApi && typeof magApi.applyRestToSpells === "function") {
      magApi.applyRestToSpells(sp, restType);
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
        Object.keys(sp.slotsSpent).forEach((c) => { slotsRecovered += Math.max(0, Number(sp.slotsSpent[c]) || 0); });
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

    // 1. Formato legado `classResources`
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

    // 2. Formato atual v4.3–v6.0 `resourceSpent` (usado por personagem-status.js)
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

    // 3. Reset de economia de turno e estados temporários
    ch.turnEconomy = { action: false, bonus: false, reaction: false, moveUsed: 0 };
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
        try { co.onShortRest(prof, ce); } catch (err) { console.error("[TIME:onShortRest]", err); }
      }
      if (restType === "long" && typeof co.onLongRest === "function") {
        try { co.onLongRest(prof, ce); } catch (err) { console.error("[TIME:onLongRest]", err); }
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
      const alwaysAwake = prereq && (prereq.hasFeat(prof, "Sempre Ligado") || prereq.hasTitle(prof, "Sempre Ligado"));
      return alwaysAwake ? 2 : 4;
    }
    return 8;
  }

  function consumeMorningSupplies(prof) {
    const store = getStore();
    if (!prof || !prof.inventory || !store || !store.isRuleEnabled("showTravelSupplies")) {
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

  function takeShortRest(profile, opts) {
    const prof = resolveProfile(profile);
    const store = getStore();
    if (!prof || !store) return { ok: false, reason: "Nenhum perfil ativo." };

    const o = opts || {};
    const hours = Number(o.hours) || 1;
    const timeRes = advanceHours(hours, { reason: "rest:short", isTravel: false, profile: prof });

    const spellRes = resetSpellsForRest(prof, "short");
    const resourcesRecovered = resetClassResourcesForRest(prof, "short");
    const relicCharges = rechargeRelicsForRest(prof, "short");

    if (typeof store.syncCharacterCompatibility === "function") {
      store.syncCharacterCompatibility(prof);
    }

    store.save("rest:short-complete");
    store.emit("spells:changed", { profileId: prof.id });
    store.emit("rest:short", { profileId: prof.id, relicCharges, resourcesRecovered, spellRes, timeRes });
    store.notifyVitalsRecalc(prof, "rest:short");
    playSfx("heal");

    return {
      ok: true,
      hours,
      relicCharges,
      resourcesRecovered,
      pactRecovered: spellRes.pactRecovered,
      timeRes
    };
  }

  function takeLongRest(profile, opts) {
    const prof = resolveProfile(profile);
    const store = getStore();
    if (!prof || !store) return { ok: false, reason: "Nenhum perfil ativo." };

    const o = opts || {};
    const hours = Number(o.hours) || getLongRestDurationHours(prof);
    const timeRes = advanceHours(hours, { reason: "rest:long", isTravel: false, profile: prof });

    const ch = prof.character;
    const prevHp = Number(ch.hpCurrent) || 0;
    const maxHp = Math.max(1, Number(ch.hpMax) || 1);
    const prevExh = Math.max(0, Number(ch.exhaustion) || 0);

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

    // Remove condição Manco se ativa após descanso longo (Regras Adicionais)
    if (Array.isArray(ch.humanoidConditions)) {
      ch.humanoidConditions = ch.humanoidConditions.filter((c) => norm(c) !== "manco");
    }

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

    const suppliesRes = o.skipSupplies ? { enabled: false } : consumeMorningSupplies(prof);

    if (typeof store.syncCharacterCompatibility === "function") {
      store.syncCharacterCompatibility(prof);
    }

    store.save("rest:long-complete");
    store.emit("spells:changed", { profileId: prof.id });
    store.emit("rest:long", { profileId: prof.id, hours, relicCharges, resourcesRecovered, spellRes, companionsHealed, suppliesRes, timeRes });
    store.notifyVitalsRecalc(prof, "rest:long");
    playSfx("rest");

    return {
      ok: true,
      hours,
      hpRecovered: Math.max(0, maxHp - prevHp),
      exhaustionReduced: prevExh > (Number(ch.exhaustion) || 0),
      relicCharges,
      resourcesRecovered,
      slotsRecovered: spellRes.slotsRecovered + spellRes.pactRecovered,
      companionsHealed,
      suppliesRes,
      timeRes
    };
  }

  /* --------------------------------------------------------------------------
     5. SINCRONIZAÇÃO DE CABEÇALHO & ASSISTENTE GUIADO `⏳ TEMPO & DESCANSOS`
     -------------------------------------------------------------------------- */
  function syncHeaderClock() {
    const st = getClockState();
    const hdrBtn = global.document && global.document.getElementById("btn-hdr-time");
    if (hdrBtn) {
      hdrBtn.textContent = `⏳ ${getFormattedClock()}`;
      hdrBtn.title = st.readyOrders > 0
        ? `${st.fullLabel} — ${st.readyOrders} encomenda(s) pronta(s) na Oficina NPC!`
        : st.fullLabel;
    }
    const legacyEl = global.document && global.document.getElementById("char-top-clock");
    if (legacyEl) legacyEl.textContent = st.shortLabel;
  }

  function buildReportToast(prefix, timeRes) {
    const notes = [];
    if (timeRes.completedOrders && timeRes.completedOrders.length) {
      notes.push(`🔨 <strong>${timeRes.completedOrders.length} encomenda(s)</strong> pronta(s) na Oficina!`);
    }
    if (timeRes.expiredItems && timeRes.expiredItems.length) {
      notes.push(`🍲 ${timeRes.expiredItems.length} prato(s) expirado(s) (24h).`);
    }
    if (timeRes.expiredOil && timeRes.expiredOil.length) {
      notes.push(`🧪 Óleo de Linhaça venceu em ${timeRes.expiredOil.length} item(ns).`);
    }
    if (timeRes.overloadCheck && timeRes.overloadCheck.tested) {
      const ov = timeRes.overloadCheck;
      notes.push(ov.passed
        ? `⚖️ TR CON Sobrecarga: <strong>${ov.total}</strong> vs CD ${ov.dc} (Passou)`
        : `⚠️ TR CON Sobrecarga: <strong>${ov.total}</strong> vs CD ${ov.dc} (+1 Exaustão → Nv.${ov.newExhaustion})`);
    }
    return `${prefix}${notes.length ? `<br><small>${notes.join(" • ")}</small>` : ""}`;
  }

  function openModal(initialTab) {
    const sh = getShell();
    const store = getStore();
    if (!sh || !store) return;

    if (["clock", "short", "long"].includes(initialTab)) {
      modalState.activeTab = initialTab;
    }
    modalState.lastSummaryHtml = "";

    const renderBody = () => {
      const prof = resolveProfile();
      const prereq = getPrereq();
      const clk = getClockState();
      const enc = getEncumbrance();
      const encState = prof && enc ? enc.getEncumbranceState(prof) : null;
      const orders = store.getWorkshopOrders(prof ? prof.id : null) || [];
      const readyOrders = orders.filter((o) => o && o.completed);
      const hitDice = prof ? getHitDiceSummary(prof) : [];
      const longHrs = prof ? getLongRestDurationHours(prof) : 8;
      const showSupplies = store.isRuleEnabled("showTravelSupplies");
      const sup = (prof && prof.inventory && prof.inventory.supplies) || { rations: 0, water: 0, torches: 0 };
      const isCaster = Boolean(prof && prereq && typeof prereq.hasSpellcastingAccess === "function" && prereq.hasSpellcastingAccess(prof));
      const conMod = prof && prereq ? (prereq.getEffectiveAttributes(prof).mods.CON || 0) : 0;

      const ordersHtml = orders.length
        ? orders.map((ord) => `
            <div class="vault-item" style="${ord.completed ? "border-color:var(--emerald); background:rgba(36,107,71,0.08);" : ""}">
              <div class="vault-item-meta">
                <strong>${ord.completed ? "✅" : "🔨"} ${esc(ord.title)}</strong>
                <div class="muted-note">${esc(ord.npcName)}${ord.targetName ? ` • ${esc(ord.targetName)}` : ""} — ${ord.completed ? "<strong>PRONTO PARA RETIRADA</strong>" : `Faltam ${ord.hoursRemaining}h`}</div>
              </div>
              <div class="inline-controls">
                ${ord.completed
                  ? `<button type="button" class="btn btn-emerald btn-sm" data-claim-order="${esc(ord.id)}">✓ Retirar</button>`
                  : `<span class="badge badge-gold">${ord.hoursRemaining}h</span>`}
              </div>
            </div>`).join("")
        : `<div class="muted-note">Nenhuma encomenda pendente na Oficina NPC.</div>`;

      let tabContentHtml = "";

      if (modalState.activeTab === "clock") {
        tabContentHtml = `
          <div class="parchment-box" style="margin-bottom:0.55rem;">
            <div class="box-header">
              <h3>${clk.period.icon} ${esc(clk.shortLabel)} — ${esc(clk.period.label)}</h3>
              <span class="badge badge-arcane">${clk.moon.icon} ${esc(clk.moon.name)}</span>
            </div>
            <div class="field-pair" style="margin-top:0.35rem;">
              <label for="time-weather-select">Clima Atual
                <select id="time-weather-select" name="timeWeather">
                  ${WEATHER_OPTIONS.map((w) => `<option value="${esc(w)}" ${clk.weather === w ? "selected" : ""}>${esc(w)}</option>`).join("")}
                </select>
              </label>
              <label for="time-custom-hours">Avançar Horas (Manual)
                <div class="inline-controls">
                  <input type="number" id="time-custom-hours" name="timeCustomHours" min="1" max="720" value="4" style="width:74px;">
                  <button type="button" id="btn-time-adv-custom" class="btn btn-gold btn-sm">Avançar</button>
                </div>
              </label>
            </div>
            <div class="inline-controls wrap" style="margin-top:0.45rem;">
              <button type="button" class="btn btn-ink btn-sm" data-time-add-min="10">+10 min</button>
              <button type="button" class="btn btn-ink btn-sm" data-time-add-hr="1">+1h</button>
              <button type="button" class="btn btn-ink btn-sm" data-time-add-hr="4">+4h</button>
              <button type="button" class="btn btn-ink btn-sm" data-time-add-hr="8">+8h</button>
              <button type="button" class="btn btn-gold btn-sm" data-time-add-hr="24">+1 Dia</button>
              <label class="check-pill" for="chk-time-is-travel" style="margin-left:auto;">
                <input type="checkbox" id="chk-time-is-travel" name="timeIsTravel" ${encState && encState.isOverloaded ? "checked" : ""}>
                <span>Em viagem</span>
              </label>
            </div>
            ${encState && encState.isOverloaded ? `<div class="lock-notice" style="margin-top:0.4rem; font-size:0.8rem;">⚠️ <strong>${esc(encState.label)}:</strong> ${esc(encState.travelPenaltyNote)}</div>` : ""}
          </div>

          <div class="parchment-box">
            <div class="box-header">
              <h3>🔨 Fila de Encomendas da Oficina (${orders.length})</h3>
              <button type="button" id="btn-time-goto-oficina" class="btn btn-ink btn-sm">🔨 Abrir Oficina</button>
            </div>
            <div class="features-stack" style="max-height:200px;">
              ${ordersHtml}
            </div>
          </div>`;
      } else if (modalState.activeTab === "short") {
        if (!prof) {
          tabContentHtml = `<div class="parchment-box muted-note">Selecione um personagem ativo no Capítulo 0 para realizar um Descanso Curto.</div>`;
        } else {
          const hpCur = Number(prof.character.hpCurrent) || 0;
          const hpMax = Math.max(1, Number(prof.character.hpMax) || 1);
          const hpPct = Math.max(0, Math.min(100, Math.round((hpCur / hpMax) * 100)));

          tabContentHtml = `
            <div class="parchment-box" style="margin-bottom:0.55rem; border-color:var(--gold);">
              <div class="box-header" style="margin-bottom:0.25rem;">
                <h3>🔥 Assistente de Descanso Curto (1 Hora)</h3>
                <span class="badge ${hpCur < hpMax ? "badge-gold" : "badge-emerald"}">❤️ ${hpCur}/${hpMax} PV</span>
              </div>
              <div class="combat-hp-bar-track"><div class="combat-hp-bar-fill ${hpCur === 0 ? "zero" : (hpCur <= Math.floor(hpMax / 2) ? "bloodied" : "")}" style="width:${hpPct}%;"></div></div>

              <div class="mini-label" style="margin:0.45rem 0 0.25rem;">1. Gastar Dados de Vida para Curar (Mod. CON: ${conMod >= 0 ? "+" : ""}${conMod})</div>
              <div class="inline-controls wrap" style="margin-bottom:0.4rem;">
                ${hitDice.map((h) => `
                  <button type="button" class="btn ${h.available > 0 ? "btn-emerald" : "btn-ink"} btn-sm" data-spend-hd="${esc(h.classId)}" ${h.available <= 0 || hpCur >= hpMax ? "disabled" : ""}>
                    🎲 +1d${h.die} ${esc(h.className)} (${h.available}/${h.max})
                  </button>`).join("")}
              </div>

              ${modalState.shortRestRolls.length ? `
                <div class="combat-log" style="max-height:110px; margin-bottom:0.45rem;">
                  ${modalState.shortRestRolls.map((r) => `<div class="log-entry log-hit">${r}</div>`).join("")}
                </div>` : ""}

              <div class="mini-label" style="margin:0.45rem 0 0.2rem;">2. O que será restaurado ao concluir (+1h no Relógio):</div>
              <ul style="margin:0; padding-left:1.15rem; font-size:0.8rem; line-height:1.45;">
                <li><strong>Magia de Pacto</strong> (Bruxo/Xamã) restaurada integralmente.</li>
                <li><strong>Recursos Curtos</strong> (Surto de Ação, Foco/Ki, Chakra, Fôlego, Insp. Bárdica Nv.5+) restaurados.</li>
                <li><strong>Regra 5.5e (+1 uso):</strong> Fúria, Retomar Fôlego, Canalizar Divindade e Forma Selvagem recuperam +1 uso gasto.</li>
                <li><strong>Relíquias Grau III+:</strong> recuperam +1 carga da Trilha.</li>
                <li><strong>Oficina NPC:</strong> avança 1h na fila de encomendas.</li>
              </ul>

              <div class="inline-controls" style="justify-content:flex-end; margin-top:0.65rem;">
                <button type="button" id="btn-time-short-rest" class="btn btn-gold">🔥 Concluir Descanso Curto (+1h)</button>
              </div>
            </div>`;
        }
      } else if (modalState.activeTab === "long") {
        if (!prof) {
          tabContentHtml = `<div class="parchment-box muted-note">Selecione um personagem ativo no Capítulo 0 para realizar um Descanso Longo.</div>`;
        } else {
          const hpCur = Number(prof.character.hpCurrent) || 0;
          const hpMax = Math.max(1, Number(prof.character.hpMax) || 1);
          const exh = Math.max(0, Number(prof.character.exhaustion) || 0);
          const spentHdTotal = hitDice.reduce((acc, h) => acc + h.spent, 0);

          tabContentHtml = `
            <div class="parchment-box" style="margin-bottom:0.55rem; border-color:var(--emerald);">
              <div class="box-header" style="margin-bottom:0.3rem;">
                <h3>🌙 Assistente de Descanso Longo (${longHrs}h)</h3>
                <span class="badge badge-emerald">${longHrs < 8 ? "✨ Transe Élfico" : "Padrão 5.5e"}</span>
              </div>

              <div class="mini-label" style="margin-bottom:0.25rem;">Checklist Automático ao Acordar:</div>
              <ul style="margin:0 0 0.5rem; padding-left:1.15rem; font-size:0.8rem; line-height:1.48;">
                <li>❤️ <strong>Pontos de Vida:</strong> ${hpCur} → <strong>${hpMax}/${hpMax}</strong> (100% restaurados; PV Temp zerado).</li>
                <li>🎲 <strong>Dados de Vida (5.5e):</strong> 100% recuperados${spentHdTotal > 0 ? ` (+${spentHdTotal} gasto[s])` : " (já cheios)"}.</li>
                <li>🔮 <strong>Magias &amp; Inatas:</strong> todos os espaços de magia, pacto, usos raciais e concentração reiniciados.</li>
                <li>⚡ <strong>Recursos &amp; Relíquias:</strong> 100% das habilidades e cargas de Relíquias recarregadas.</li>
                <li>🥵 <strong>Exaustão:</strong> ${exh > 0 ? `reduz de Nv.${exh} → <strong>Nv.${exh - 1}</strong>` : "0/6 (sem exaustão)"}.</li>
                ${(prof.companions && prof.companions.length) ? `<li>🐾 <strong>Companheiros (${prof.companions.length}):</strong> PV totalmente restaurados.</li>` : ""}
              </ul>

              ${showSupplies ? `
                <label class="check-pill" for="chk-lr-supplies" style="margin-bottom:0.45rem;">
                  <input type="checkbox" id="chk-lr-supplies" name="longRestSupplies" ${modalState.consumeSupplies ? "checked" : ""}>
                  <span>🍞 Ritual da Manhã: consumir 1 Ração (${sup.rations || 0}) e 1 Água (${sup.water || 0})</span>
                </label>` : ""}

              ${isCaster ? `
                <label class="check-pill" for="chk-lr-grimorio" style="margin-bottom:0.45rem;">
                  <input type="checkbox" id="chk-lr-grimorio" name="longRestOpenGrimorio" ${modalState.openGrimorioAfterLong ? "checked" : ""}>
                  <span>🔮 Abrir Grimório ao acordar para revisar Magias Preparadas</span>
                </label>` : ""}

              <div class="inline-controls" style="justify-content:flex-end; margin-top:0.55rem;">
                <button type="button" id="btn-time-long-rest" class="btn btn-emerald">🌙 Concluir Descanso Longo (+${longHrs}h)</button>
              </div>
            </div>`;
        }
      }

      const html = `
        <div class="no-glossary">
          ${readyOrders.length ? `
            <div class="feature-card" style="border-left-color:var(--emerald); background:rgba(36,107,71,0.1); margin-bottom:0.55rem;">
              <div class="inline-controls wrap" style="justify-content:space-between;">
                <span>🔨 <strong>${readyOrders.length} encomenda(s) pronta(s)</strong> na Oficina NPC!</span>
                <button type="button" id="btn-time-banner-oficina" class="btn btn-emerald btn-sm">Ir para Oficina</button>
              </div>
            </div>` : ""}

          <div class="segmented wrap full-width" style="margin-bottom:0.6rem;">
            <button type="button" class="seg-btn ${modalState.activeTab === "clock" ? "active" : ""}" data-tm-tab="clock" style="flex:1;">⏳ Relógio &amp; Fila${readyOrders.length ? ` (${readyOrders.length})` : ""}</button>
            <button type="button" class="seg-btn ${modalState.activeTab === "short" ? "active" : ""}" data-tm-tab="short" style="flex:1;">🔥 Descanso Curto</button>
            <button type="button" class="seg-btn ${modalState.activeTab === "long" ? "active" : ""}" data-tm-tab="long" style="flex:1;">🌙 Descanso Longo</button>
          </div>

          ${modalState.lastSummaryHtml ? `
            <div class="feature-card" style="border-left-color:var(--emerald); margin-bottom:0.55rem; font-size:0.82rem;">
              ${modalState.lastSummaryHtml}
            </div>` : ""}

          ${tabContentHtml}
        </div>
      `;

      const body = sh.openDialog("⏳ Relógio, Descansos & Oficina", html, "modal-md");
      if (!body) return;

      body.querySelectorAll("[data-tm-tab]").forEach((btn) => {
        btn.onclick = () => {
          modalState.activeTab = btn.dataset.tmTab;
          playSfx("click");
          renderBody();
        };
      });

      const goOficina = () => {
        sh.closeDialog();
        sh.switchView("view-oficina");
      };
      const bBannerOf = body.querySelector("#btn-time-banner-oficina");
      if (bBannerOf) bBannerOf.onclick = goOficina;
      const bGotoOf = body.querySelector("#btn-time-goto-oficina");
      if (bGotoOf) bGotoOf.onclick = goOficina;

      const isTravelChecked = () => Boolean(body.querySelector("#chk-time-is-travel") && body.querySelector("#chk-time-is-travel").checked);

      const weatherSel = body.querySelector("#time-weather-select");
      if (weatherSel) weatherSel.onchange = (e) => { setWeather(e.target.value); playSfx("click"); };

      body.querySelectorAll("[data-time-add-min]").forEach((btn) => {
        btn.onclick = () => {
          const m = parseInt(btn.dataset.timeAddMin, 10) || 10;
          const res = advanceMinutes(m, { isTravel: isTravelChecked() });
          playSfx("click");
          toast(buildReportToast(`⏳ +${m} min → <strong>${esc(res.clock.shortLabel)}</strong>`, res));
          if (sh) sh.renderHeaderAndChrome();
          renderBody();
        };
      });

      body.querySelectorAll("[data-time-add-hr]").forEach((btn) => {
        btn.onclick = () => {
          const h = parseInt(btn.dataset.timeAddHr, 10) || 1;
          const res = advanceHours(h, { isTravel: isTravelChecked() });
          playSfx("click");
          toast(buildReportToast(`⏳ +${h}h → <strong>${esc(res.clock.shortLabel)}</strong>`, res));
          if (sh) sh.renderAll();
          renderBody();
        };
      });

      const btnCustom = body.querySelector("#btn-time-adv-custom");
      if (btnCustom) {
        btnCustom.onclick = () => {
          const h = Math.max(1, parseInt(body.querySelector("#time-custom-hours").value, 10) || 1);
          const res = advanceHours(h, { isTravel: isTravelChecked() });
          playSfx("click");
          toast(buildReportToast(`⏳ +${h}h → <strong>${esc(res.clock.shortLabel)}</strong>`, res));
          if (sh) sh.renderAll();
          renderBody();
        };
      }

      body.querySelectorAll("[data-spend-hd]").forEach((btn) => {
        btn.onclick = () => {
          const r = spendHitDie(btn.dataset.spendHd);
          if (!r.ok) { toast(`⚠️ ${esc(r.reason)}`); return; }
          playSfx("heal");
          const line = `🎲 <strong>${esc(r.className)} (1d${r.die}):</strong> rolou ${r.roll} ${r.conMod >= 0 ? "+" : ""}${r.conMod} = <strong>+${r.healed} PV</strong> → ${r.hpCurrent}/${r.hpMax}`;
          modalState.shortRestRolls.unshift(line);
          if (modalState.shortRestRolls.length > 10) modalState.shortRestRolls.length = 10;
          toast(line);
          if (sh) sh.renderAll();
          renderBody();
        };
      });

      const btnShort = body.querySelector("#btn-time-short-rest");
      if (btnShort) {
        btnShort.onclick = () => {
          const r = takeShortRest();
          if (r.ok) {
            modalState.shortRestRolls = [];
            const parts = [`🔥 <strong>Descanso Curto (${r.hours}h) concluído!</strong>`];
            if (r.pactRecovered > 0) parts.push(`+${r.pactRecovered} espaço(s) de Pacto`);
            if (r.resourcesRecovered > 0) parts.push(`${r.resourcesRecovered} uso(s) de recurso recuperado(s)`);
            if (r.relicCharges > 0) parts.push(`+${r.relicCharges} carga(s) de Relíquia`);
            modalState.lastSummaryHtml = parts.join(" • ");
            toast(buildReportToast(modalState.lastSummaryHtml, r.timeRes), 4800);
            if (sh) sh.renderAll();
            renderBody();
          }
        };
      }

      const chkSup = body.querySelector("#chk-lr-supplies");
      if (chkSup) chkSup.onchange = (e) => { modalState.consumeSupplies = e.target.checked; };
      const chkGrim = body.querySelector("#chk-lr-grimorio");
      if (chkGrim) chkGrim.onchange = (e) => { modalState.openGrimorioAfterLong = e.target.checked; };

      const btnLong = body.querySelector("#btn-time-long-rest");
      if (btnLong) {
        btnLong.onclick = () => {
          const r = takeLongRest(prof, { skipSupplies: !modalState.consumeSupplies });
          if (r.ok) {
            const parts = [`🌙 <strong>Descanso Longo (${r.hours}h) concluído!</strong>`];
            if (r.hpRecovered > 0) parts.push(`+${r.hpRecovered} PV`);
            if (r.slotsRecovered > 0) parts.push(`Espaços restaurados`);
            if (r.exhaustionReduced) parts.push(`−1 Exaustão`);
            if (r.companionsHealed > 0) parts.push(`${r.companionsHealed} companheiro(s) curado(s)`);
            let msg = parts.join(" • ");
            if (r.suppliesRes && r.suppliesRes.enabled && r.suppliesRes.missing.length) {
              msg += `<br><small>⚠️ Faltou ${esc(r.suppliesRes.missing.join(" e "))} no Ritual da Manhã (+1 Exaustão).</small>`;
            }
            modalState.lastSummaryHtml = msg;
            toast(buildReportToast(msg, r.timeRes), 5000);
            if (sh) sh.renderAll();
            if (modalState.openGrimorioAfterLong && isCaster) {
              sh.closeDialog();
              sh.switchView("view-ficha");
              sh.switchFichaSub("sub-ficha-grimorio");
              return;
            }
            renderBody();
          }
        };
      }

      body.querySelectorAll("[data-claim-order]").forEach((btn) => {
        btn.onclick = () => {
          claimCompletedOrder(btn.dataset.claimOrder);
          playSfx("coin");
          toast("✅ Encomenda marcada como retirada!");
          if (sh) sh.renderAll();
          renderBody();
        };
      });
    };

    renderBody();
  }

  /* --------------------------------------------------------------------------
     6. INICIALIZAÇÃO & EXPORTAÇÃO GLOBAL (`LIVRO_ALMA_TIME` + PONTE v3.0)
     -------------------------------------------------------------------------- */
  function init() {
    const store = getStore();
    if (store && typeof store.on === "function") {
      store.on("store:ready", syncHeaderClock);
      store.on("profile:switched", syncHeaderClock);
      store.on("time:changed", syncHeaderClock);
      store.on("workshop:orders-changed", syncHeaderClock);
    }
    syncHeaderClock();
  }

  function addCraftingOrder(orderSpec) {
    const store = getStore();
    if (!store || typeof store.addWorkshopOrder !== "function") return null;
    const res = store.addWorkshopOrder(orderSpec);
    syncHeaderClock();
    return res;
  }

  global.LIVRO_ALMA_TIME = {
    MOON_PHASES,
    WEATHER_OPTIONS,
    init,
    getClockState,
    getFormattedClock,
    getReadyWorkshopOrdersCount,
    getTotalHours,
    getTotalMinutes,
    getPeriodOfDay,
    getMoonPhase,
    setWeather,
    advanceMinutes,
    advanceHours,
    advanceDays,
    claimCompletedOrder,
    getHitDiceSummary,
    spendHitDie,
    getLongRestDurationHours,
    takeShortRest,
    takeLongRest,
    performShortRest: takeShortRest,
    performLongRest: takeLongRest,
    syncHeaderClock,
    openModal,
    openTempoModal: openModal,
    addCraftingOrder
  };

  // Ponte de retrocompatibilidade direta para o motor da Oficina NPC v3.0
  global.LIVRO_ALMA_TEMPO_SYNC = {
    addCraftingOrder,
    advanceHours,
    openModal
  };
})(window);
