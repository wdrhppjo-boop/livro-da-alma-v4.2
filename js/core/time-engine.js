/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 1, ENTREGA 05: MOTOR DE TEMPO, DESCANSOS & ROTINAS
   Arquivo: js/core/time-engine.js
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/encumbrance-engine.js (LIVRO_ALMA_ENCUMBRANCE)
     - js/core/prereq-engine.js (LIVRO_ALMA_PREREQ)
     - js/core/audio-ambiente.js (LIVRO_ALMA_AUDIO)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
     - data/magias/motor-magias.js (LIVRO_ALMA_MAGIAS)
   Responsabilidades:
     - Relógio contínuo da campanha (Dia, Hora, Minuto, Período, Clima e 8 Fases
       da Lua em ciclo de 28 dias)
     - Avanço de tempo conectado à Fila de Encomendas da Oficina NPC v3.0 (B8)
       com ponte de compatibilidade `LIVRO_ALMA_TEMPO_SYNC`
     - Expiração automática de pratos da Cozinha (24h) e proteção de 7 dias do
       Óleo de Linhaça Fervido nas Relíquias
     - Teste automático de CON contra Exaustão ao viajar Sobrecarregado
     - Descanso Curto (1h, Pacto em `spells.byClass`, Dados de Vida, recursos
       curtos e +1 carga de Relíquia Grau III+)
     - Descanso Longo (8h padrão / 4h Elfo / 2h Elfo + Sempre Ligado; 100% PV,
       100% Dados de Vida 5.5e, todos os espaços de magia, −1 Exaustão, zero
       penalidade por dormir de armadura e Ritual da Manhã opcional)
     - Modal interativo `⏳ Tempo` com `id` e `name` em todos os campos (B0.1)
       e ícones compatíveis com Windows 10 (B0.2)
   ============================================================================ */

(function (global) {
  "use strict";

  /* --------------------------------------------------------------------------
     1. CONSTANTES DE LUA, PERÍODOS DO DIA & CLIMA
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

  /* --------------------------------------------------------------------------
     2. ACESSORES SEGUROS & UTILITÁRIOS DE RELÓGIO
     -------------------------------------------------------------------------- */
  function getStore()       { return global.LIVRO_ALMA_STORE || null; }
  function getEncumbrance() { return global.LIVRO_ALMA_ENCUMBRANCE || null; }
  function getPrereq()      { return global.LIVRO_ALMA_PREREQ || null; }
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

  function toast(html) {
    const sh = getShell();
    if (sh && typeof sh.toast === "function") sh.toast(html);
  }

  function rollDie(sides) {
    if (global.GRIMORIO_RNG && typeof global.GRIMORIO_RNG.rollDie === "function") {
      return global.GRIMORIO_RNG.rollDie(sides);
    }
    const store = getStore();
    if (store && typeof store.rollDie === "function") return store.rollDie(sides);
    return Math.floor(Math.random() * Math.max(2, Number(sides) || 20)) + 1;
  }

  function resolveProfile(profile) {
    if (profile && profile.character) return profile;
    const store = getStore();
    return store && typeof store.getActiveProfile === "function" ? store.getActiveProfile() : null;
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

  function getClockState() {
    const t = ensureClock();
    const period = getPeriodOfDay(t.hour);
    const moon = getMoonPhase();
    const hh = String(t.hour).padStart(2, "0");
    const mm = String(t.minute).padStart(2, "0");
    return {
      day: t.day,
      hour: t.hour,
      minute: t.minute,
      weather: t.weather,
      period,
      moon,
      totalHours: getTotalHours(),
      totalMinutes: getTotalMinutes(),
      shortLabel: `Dia ${t.day} • ${hh}h${t.minute ? mm : ""}`,
      fullLabel: `Dia ${t.day} • ${hh}:${mm} (${period.label}) • ${moon.icon} ${moon.name}`
    };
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
          const invItem = (prof.inventory && prof.inventory.items || []).find((i) => i && i.id === itemId);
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
    }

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
    return true;
  }

  /* --------------------------------------------------------------------------
     4. DADOS DE VIDA, DESCANSO CURTO & DESCANSO LONGO (5.5e + REGRAS DA MESA)
     -------------------------------------------------------------------------- */
  function getHitDiceSummary(profile) {
    const prof = resolveProfile(profile);
    if (!prof || !prof.character) return [];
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

    if (!prof.character.hitDiceSpent) prof.character.hitDiceSpent = {};
    prof.character.hitDiceSpent[target.classId] = (Number(prof.character.hitDiceSpent[target.classId]) || 0) + 1;

    const eff = prereq ? prereq.getEffectiveAttributes(prof) : { mods: { CON: 0 } };
    const roll = rollDie(target.die);
    const healed = Math.max(1, roll + (eff.mods.CON || 0));
    const beforeHp = Number(prof.character.hpCurrent) || 0;
    const maxHp = Math.max(1, Number(prof.character.hpMax) || 1);
    prof.character.hpCurrent = Math.min(maxHp, beforeHp + healed);

    if (prof.character.hpCurrent > 0 && prof.character.deathSaves) {
      prof.character.deathSaves = { succ: 0, fail: 0 };
    }

    store.save("rest:hit-die");
    store.emit("hp:changed", { profileId: prof.id, hpCurrent: prof.character.hpCurrent, hpMax: maxHp });
    return { ok: true, die: target.die, roll, conMod: eff.mods.CON || 0, healed, hpCurrent: prof.character.hpCurrent, hpMax: maxHp };
  }

  function resetSpellsForRest(prof, restType) {
    if (!prof || !prof.spells) return;
    const magApi = getMagiasApi();
    if (magApi && typeof magApi.applyRestToSpells === "function") {
      magApi.applyRestToSpells(prof.spells, restType);
    }

    if (restType === "short") {
      prof.spells.pactSlotsUsed = 0;
      if (prof.spells.byClass && typeof prof.spells.byClass === "object") {
        Object.keys(prof.spells.byClass).forEach((cid) => {
          if (prof.spells.byClass[cid]) prof.spells.byClass[cid].pactSlotsUsed = 0;
        });
      }
    } else if (restType === "long") {
      prof.spells.slotsUsed = [0, 0, 0, 0, 0, 0, 0, 0, 0];
      prof.spells.pactSlotsUsed = 0;
      prof.spells.arcanumUsed = {};
      prof.spells.innateUsesSpent = {};
      prof.spells.concentration = null;
      if (prof.spells.byClass && typeof prof.spells.byClass === "object") {
        Object.keys(prof.spells.byClass).forEach((cid) => {
          const entry = prof.spells.byClass[cid];
          if (!entry) return;
          entry.slotsUsed = [0, 0, 0, 0, 0, 0, 0, 0, 0];
          entry.pactSlotsUsed = 0;
        });
      }
    }
  }

  function resetClassResourcesForRest(prof, restType) {
    if (!prof || !prof.character) return;
    const resMap = prof.character.classResources || {};

    Object.keys(resMap).forEach((k) => {
      const r = resMap[k];
      if (!r || typeof r !== "object") return;
      if (restType === "long") {
        r.spent = 0;
      } else if (restType === "short" && (r.recharge === "short" || r.shortRest)) {
        r.spent = 0;
      }
    });

    // Hooks modulares de cada classe (Ondas 3 e 4)
    const clsApi = getClassesApi();
    (prof.character.classes || []).forEach((ce) => {
      const co = clsApi && typeof clsApi.getClassById === "function" ? clsApi.getClassById(ce && ce.classId) : null;
      if (!co) return;
      if (restType === "short" && typeof co.onShortRest === "function") {
        try { co.onShortRest(prof, ce); } catch (err) { console.error("[TIME:onShortRest]", err); }
      }
      if (restType === "long" && typeof co.onLongRest === "function") {
        try { co.onLongRest(prof, ce); } catch (err) { console.error("[TIME:onLongRest]", err); }
      }
    });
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
        // Grau III+: recupera 1 carga da Trilha em cada Descanso Curto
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
    const isElf = sp === "elfo" || sp.includes("elf");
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

    resetSpellsForRest(prof, "short");
    resetClassResourcesForRest(prof, "short");
    const relicCharges = rechargeRelicsForRest(prof, "short");

    store.save("rest:short-complete");
    store.emit("rest:short", { profileId: prof.id, relicCharges, timeRes });
    store.notifyVitalsRecalc(prof, "rest:short");
    playSfx("heal");

    return {
      ok: true,
      hours,
      relicCharges,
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

    // Restaura PV, Dados de Vida (100% na 5.5e), Testes contra a Morte e Exaustão (−1)
    prof.character.hpCurrent = Math.max(1, Number(prof.character.hpMax) || 1);
    prof.character.hpTemp = 0;
    prof.character.hitDiceSpent = {};
    prof.character.deathSaves = { succ: 0, fail: 0 };
    if ((Number(prof.character.exhaustion) || 0) > 0) {
      prof.character.exhaustion = Math.max(0, Number(prof.character.exhaustion) - 1);
    }

    // Restaura magias, recursos, relíquias e companheiros
    resetSpellsForRest(prof, "long");
    resetClassResourcesForRest(prof, "long");
    const relicCharges = rechargeRelicsForRest(prof, "long");

    (prof.companions || []).forEach((comp) => {
      if (comp && comp.hpMax) comp.hpCurrent = comp.hpMax;
    });

    // Ritual da Manhã (somente se suprimentos de viagem estiverem ativos)
    const suppliesRes = o.skipSupplies ? { enabled: false } : consumeMorningSupplies(prof);

    store.save("rest:long-complete");
    store.emit("rest:long", { profileId: prof.id, hours, relicCharges, suppliesRes, timeRes });
    store.notifyVitalsRecalc(prof, "rest:long");
    playSfx("rest");

    return {
      ok: true,
      hours,
      relicCharges,
      suppliesRes,
      timeRes
    };
  }

  /* --------------------------------------------------------------------------
     5. SINCRONIZAÇÃO DE CABEÇALHO & MODAL INTERATIVO `⏳ TEMPO` (FIX B0.1/B0.2)
     -------------------------------------------------------------------------- */
  function syncHeaderClock() {
    const st = getClockState();
    const el = global.document && global.document.getElementById("char-top-clock");
    if (el) el.textContent = st.shortLabel;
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

  function openModal() {
    const sh = getShell();
    const store = getStore();
    if (!sh || !store) return;

    const renderBody = () => {
      const prof = resolveProfile();
      const clk = getClockState();
      const enc = getEncumbrance();
      const encState = prof && enc ? enc.getEncumbranceState(prof) : null;
      const orders = store.getWorkshopOrders(prof ? prof.id : null);
      const hitDice = prof ? getHitDiceSummary(prof) : [];
      const longHrs = prof ? getLongRestDurationHours(prof) : 8;
      const showSupplies = store.isRuleEnabled("showTravelSupplies");
      const sup = (prof && prof.inventory && prof.inventory.supplies) || { rations: 0, water: 0, torches: 0 };

      const ordersHtml = orders.length
        ? orders.map((ord) => `
            <div class="vault-item">
              <div class="vault-item-meta">
                <strong>${ord.completed ? "✅" : "🔨"} ${esc(ord.title)}</strong>
                <div class="muted-note">${esc(ord.npcName)}${ord.targetName ? ` • ${esc(ord.targetName)}` : ""} — ${ord.completed ? "<strong>PRONTO PARA RETIRADA</strong>" : `Faltam ${ord.hoursRemaining}h`}</div>
              </div>
              ${ord.completed ? `<button type="button" class="btn btn-emerald btn-sm" data-claim-order="${esc(ord.id)}">Retirar</button>` : `<span class="badge badge-gold">${ord.hoursRemaining}h</span>`}
            </div>`).join("")
        : `<div class="muted-note">Nenhuma encomenda pendente na Oficina NPC.</div>`;

      const html = `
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

        ${prof ? `
          <div class="parchment-box" style="margin-bottom:0.55rem;">
            <div class="box-header">
              <h3>🏕️ Descansos — ${esc(prof.character.name)}</h3>
              <span class="badge badge-emerald">❤️ ${prof.character.hpCurrent}/${prof.character.hpMax} • 😵 Exaustão ${prof.character.exhaustion || 0}/6</span>
            </div>
            <div class="inline-controls wrap" style="margin-top:0.35rem; justify-content:space-between;">
              <button type="button" id="btn-time-short-rest" class="btn btn-gold">🔥 Descanso Curto (1h)</button>
              <button type="button" id="btn-time-long-rest" class="btn btn-emerald">🌙 Descanso Longo (${longHrs}h)</button>
            </div>
            ${hitDice.length ? `
              <div style="margin-top:0.45rem; padding-top:0.4rem; border-top:1px dashed var(--border);">
                <div class="mini-label" style="margin-bottom:0.25rem;">🎲 Gastar Dado de Vida (+CON):</div>
                <div class="inline-controls wrap">
                  ${hitDice.map((h) => `<button type="button" class="btn btn-ink btn-sm" data-spend-hd="${esc(h.classId)}" ${h.available <= 0 ? "disabled" : ""}>d${h.die} (${h.available}/${h.max})</button>`).join("")}
                </div>
              </div>` : ""}
            ${showSupplies ? `
              <div class="meta-strip" style="margin-top:0.4rem;">
                <span>🍞 Rações: <strong>${sup.rations || 0}</strong></span>
                <span>💧 Água: <strong>${sup.water || 0}</strong></span>
                <span>🔥 Tochas: <strong>${sup.torches || 0}</strong></span>
              </div>` : ""}
          </div>` : ""}

        <div class="parchment-box">
          <div class="box-header">
            <h3>🔨 Fila de Encomendas da Oficina (${orders.length})</h3>
          </div>
          <div class="features-stack" style="max-height:180px;">
            ${ordersHtml}
          </div>
        </div>
      `;

      const body = sh.openDialog("⏳ Relógio, Descansos & Oficina", html, "modal-md");
      if (!body) return;

      const isTravelChecked = () => Boolean(body.querySelector("#chk-time-is-travel")?.checked);

      const weatherSel = body.querySelector("#time-weather-select");
      if (weatherSel) weatherSel.onchange = (e) => { setWeather(e.target.value); playSfx("click"); };

      body.querySelectorAll("[data-time-add-min]").forEach((btn) => {
        btn.onclick = () => {
          const m = parseInt(btn.dataset.timeAddMin, 10) || 10;
          const res = advanceMinutes(m, { isTravel: isTravelChecked() });
          playSfx("click");
          toast(buildReportToast(`⏳ +${m} min → <strong>${esc(res.clock.shortLabel)}</strong>`, res));
          renderBody();
        };
      });

      body.querySelectorAll("[data-time-add-hr]").forEach((btn) => {
        btn.onclick = () => {
          const h = parseInt(btn.dataset.timeAddHr, 10) || 1;
          const res = advanceHours(h, { isTravel: isTravelChecked() });
          playSfx("click");
          toast(buildReportToast(`⏳ +${h}h → <strong>${esc(res.clock.shortLabel)}</strong>`, res));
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
          renderBody();
        };
      }

      const btnShort = body.querySelector("#btn-time-short-rest");
      if (btnShort) {
        btnShort.onclick = () => {
          const r = takeShortRest();
          if (r.ok) {
            toast(buildReportToast(`🔥 Descanso Curto concluído (${r.hours}h)!`, r.timeRes));
            renderBody();
          }
        };
      }

      const btnLong = body.querySelector("#btn-time-long-rest");
      if (btnLong) {
        btnLong.onclick = () => {
          const r = takeLongRest();
          if (r.ok) {
            let msg = `🌙 Descanso Longo concluído (${r.hours}h)! PV e espaços restaurados.`;
            if (r.suppliesRes && r.suppliesRes.enabled && r.suppliesRes.missing.length) {
              msg += `<br><small>⚠️ Faltou ${esc(r.suppliesRes.missing.join(" e "))} no Ritual da Manhã (+1 Exaustão).</small>`;
            }
            toast(buildReportToast(msg, r.timeRes));
            renderBody();
          }
        };
      }

      body.querySelectorAll("[data-spend-hd]").forEach((btn) => {
        btn.onclick = () => {
          const r = spendHitDie(btn.dataset.spendHd);
          if (!r.ok) { toast(`⚠️ ${esc(r.reason)}`); return; }
          playSfx("heal");
          toast(`🎲 Dado de Vida d${r.die}: rolou ${r.roll} + CON (${r.conMod >= 0 ? "+" : ""}${r.conMod}) = <strong>+${r.healed} PV</strong>!`);
          renderBody();
        };
      });

      body.querySelectorAll("[data-claim-order]").forEach((btn) => {
        btn.onclick = () => {
          claimCompletedOrder(btn.dataset.claimOrder);
          playSfx("coin");
          toast("✅ Encomenda marcada como retirada!");
          renderBody();
        };
      });
    };

    renderBody();
  }

  /* --------------------------------------------------------------------------
     6. INICIALIZAÇÃO & EXPORTAÇÃO GLOBAL (LIVRO_ALMA_TIME + PONTE v3.0)
     -------------------------------------------------------------------------- */
  function init() {
    const store = getStore();
    if (store && typeof store.on === "function") {
      store.on("store:ready", syncHeaderClock);
      store.on("profile:switched", syncHeaderClock);
      store.on("time:changed", syncHeaderClock);
    }
    syncHeaderClock();
  }

  function addCraftingOrder(orderSpec) {
    const store = getStore();
    if (!store || typeof store.addWorkshopOrder !== "function") return null;
    return store.addWorkshopOrder(orderSpec);
  }

  global.LIVRO_ALMA_TIME = {
    MOON_PHASES,
    WEATHER_OPTIONS,
    init,
    getClockState,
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
    syncHeaderClock,
    openModal,
    addCraftingOrder
  };

  // Ponte de retrocompatibilidade direta para o motor da Oficina NPC v3.0 (B8)
  global.LIVRO_ALMA_TEMPO_SYNC = {
    addCraftingOrder,
    advanceHours,
    openModal
  };
})(window);
