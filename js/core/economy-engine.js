/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 1, ENTREGA 02: MOTOR REAL DE 5 MOEDAS & ORBES
   Arquivo: js/core/economy-engine.js
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
   Responsabilidades:
     - Aritmética inteira exata em Peças de Cobre (PC) para as 5 moedas oficiais:
       PC (1) • PP (10) • PE (50) • PO (100) • PL (1.000)
     - Pagamento com Troco Automático real (quebra a menor moeda superior
       disponível e devolve troco em PO/PP/PC sem gerar Electro artificial)
     - Compactação segura (PC → PP → PO → PL) preservando PE intacto (B6.1)
     - Conversão direta sem perdas entre quaisquer duas denominações
     - Controle de peso das moedas (50 moedas = 0,5 kg) integrado ao barramento
       reativo de Carga e Deslocamento quando `countCoinWeight` estiver ativa
     - Gestão completa dos 5 patamares de Orbes de Essência (Oficina NPC v3.0)
     - Sem emojis problemáticos no Windows 10 (fix B0.2)
   ============================================================================ */

(function (global) {
  "use strict";

  /* --------------------------------------------------------------------------
     1. TABELAS OFICIAIS DE MOEDAS & ORBES DE ESSÊNCIA
     -------------------------------------------------------------------------- */
  const COIN_RATES = {
    pc: 1,
    pp: 10,
    pe: 50,
    po: 100,
    pl: 1000
  };

  const COIN_ORDER = ["pl", "po", "pe", "pp", "pc"];
  const CHANGE_ORDER = ["po", "pp", "pc"]; // Troco padrão não cria Electro
  const COIN_WEIGHT_KG_EACH = 0.01;        // 50 moedas = 0,5 kg (PHB 2024 métrico)

  const COIN_META = {
    pl: { id: "pl", short: "PL", name: "Platina", rate: 1000, badgeClass: "badge-steel" },
    po: { id: "po", short: "PO", name: "Ouro",    rate: 100,  badgeClass: "badge-gold" },
    pe: { id: "pe", short: "PE", name: "Electro", rate: 50,   badgeClass: "badge-arcane" },
    pp: { id: "pp", short: "PP", name: "Prata",   rate: 10,   badgeClass: "badge-ink" },
    pc: { id: "pc", short: "PC", name: "Cobre",   rate: 1,    badgeClass: "badge-wax" }
  };

  const ORB_ORDER = ["comum", "incomum", "raro", "muito_raro", "lendario"];

  const ORB_META = {
    comum:      { id: "comum",      name: "Orbe Comum",      tier: "C",  rarity: "Comum",      icon: "🔮", badgeClass: "badge-ink" },
    incomum:    { id: "incomum",    name: "Orbe Incomum",    tier: "B",  rarity: "Incomum",    icon: "🔮", badgeClass: "badge-emerald" },
    raro:       { id: "raro",       name: "Orbe Raro",       tier: "A",  rarity: "Raro",       icon: "💎", badgeClass: "badge-steel" },
    muito_raro: { id: "muito_raro", name: "Orbe Muito Raro", tier: "S",  rarity: "Muito Raro", icon: "✨", badgeClass: "badge-arcane" },
    lendario:   { id: "lendario",   name: "Orbe Lendário",   tier: "SS", rarity: "Lendário",   icon: "👑", badgeClass: "badge-gold" }
  };

  /* --------------------------------------------------------------------------
     2. ACESSORES & NORMALIZADORES INTERNOS
     -------------------------------------------------------------------------- */
  function getStore() {
    return global.LIVRO_ALMA_STORE || null;
  }

  function resolveProfile(profileOrOpts) {
    if (profileOrOpts && profileOrOpts.inventory) return profileOrOpts;
    if (profileOrOpts && profileOrOpts.profile && profileOrOpts.profile.inventory) {
      return profileOrOpts.profile;
    }
    const store = getStore();
    return store && typeof store.getActiveProfile === "function" ? store.getActiveProfile() : null;
  }

  function normalizeUnit(unit) {
    const u = String(unit || "po").trim().toLowerCase();
    return COIN_RATES[u] ? u : "po";
  }

  function ensureCurrencies(prof) {
    if (!prof || !prof.inventory) return null;
    if (!prof.inventory.currencies || typeof prof.inventory.currencies !== "object") {
      prof.inventory.currencies = { pc: 0, pp: 0, pe: 0, po: 0, pl: 0 };
    }
    const c = prof.inventory.currencies;
    COIN_ORDER.forEach((k) => {
      c[k] = Math.max(0, Math.floor(Number(c[k]) || 0));
    });
    return c;
  }

  function ensureOrbs(prof) {
    if (!prof || !prof.inventory) return null;
    if (!prof.inventory.orbs || typeof prof.inventory.orbs !== "object") {
      prof.inventory.orbs = { comum: 0, incomum: 0, raro: 0, muito_raro: 0, lendario: 0 };
    }
    const o = prof.inventory.orbs;
    ORB_ORDER.forEach((k) => {
      o[k] = Math.max(0, Math.floor(Number(o[k]) || 0));
    });
    return o;
  }

  function commitEconomyChange(prof, reason, meta) {
    const store = getStore();
    if (!store || !prof) return;
    store.save(reason || "economy:changed");
    store.emit("economy:changed", Object.assign({
      profileId: prof.id,
      currencies: Object.assign({}, prof.inventory.currencies),
      orbs: Object.assign({}, prof.inventory.orbs),
      totalCopper: getTotalCopper(prof.inventory.currencies),
      totalGoldPo: getTotalGoldPo(prof)
    }, meta || {}));

    // Se a mesa contabilizar peso de moedas, recalcula carga/velocidade na hora
    if (typeof store.isRuleEnabled === "function" && store.isRuleEnabled("countCoinWeight")) {
      store.notifyVitalsRecalc(prof, reason || "economy:coin-weight");
    }
  }

  /* --------------------------------------------------------------------------
     3. CONVERSÃO PARA COBRE, SALDOS & PESO DAS MOEDAS
     -------------------------------------------------------------------------- */
  function toCopper(amount, unit) {
    const rate = COIN_RATES[normalizeUnit(unit)];
    const val = Number(amount);
    if (!Number.isFinite(val) || val <= 0) return 0;
    return Math.round(val * rate);
  }

  function getTotalCopper(currenciesOrProfile) {
    const cur = currenciesOrProfile && currenciesOrProfile.inventory
      ? currenciesOrProfile.inventory.currencies
      : currenciesOrProfile;
    if (!cur || typeof cur !== "object") return 0;
    return (
      Math.max(0, Math.floor(Number(cur.pc) || 0)) * COIN_RATES.pc +
      Math.max(0, Math.floor(Number(cur.pp) || 0)) * COIN_RATES.pp +
      Math.max(0, Math.floor(Number(cur.pe) || 0)) * COIN_RATES.pe +
      Math.max(0, Math.floor(Number(cur.po) || 0)) * COIN_RATES.po +
      Math.max(0, Math.floor(Number(cur.pl) || 0)) * COIN_RATES.pl
    );
  }

  function getTotalGoldPo(profileOrCurrencies) {
    const target = profileOrCurrencies || resolveProfile();
    const totalCp = getTotalCopper(target);
    return Math.round(totalCp) / 100;
  }

  function getCoinsCount(profileOrCurrencies) {
    const cur = profileOrCurrencies && profileOrCurrencies.inventory
      ? profileOrCurrencies.inventory.currencies
      : (profileOrCurrencies || (resolveProfile() && resolveProfile().inventory.currencies));
    if (!cur) return 0;
    return COIN_ORDER.reduce((sum, k) => sum + Math.max(0, Math.floor(Number(cur[k]) || 0)), 0);
  }

  function getCoinsWeightKg(profile, forceInclude) {
    const prof = resolveProfile(profile);
    if (!prof) return 0;
    const store = getStore();
    const enabled = Boolean(forceInclude || (store && store.isRuleEnabled("countCoinWeight")));
    if (!enabled) return 0;
    const count = getCoinsCount(prof);
    return Math.round(count * COIN_WEIGHT_KG_EACH * 100) / 100;
  }

  function canAfford(amount, unit, profile) {
    const prof = resolveProfile(profile);
    if (!prof) return false;
    const needed = toCopper(amount, unit);
    if (needed <= 0) return true;
    return getTotalCopper(prof) >= needed;
  }

  function canAffordPo(amountPo, profile) {
    return canAfford(amountPo, "po", profile);
  }

  /* --------------------------------------------------------------------------
     4. ENTRADAS DE MOEDAS (UNITÁRIA, FRACIONADA SEGURA, LOTE & DEFINIÇÃO DIRETA)
     -------------------------------------------------------------------------- */
  function distributeCopperIntoPouch(pouch, copperAmount, preferredUnit) {
    let rem = Math.max(0, Math.round(Number(copperAmount) || 0));
    if (rem <= 0) return;

    const u = normalizeUnit(preferredUnit);
    const rate = COIN_RATES[u];
    const whole = Math.floor(rem / rate);
    if (whole > 0) {
      pouch[u] += whole;
      rem -= whole * rate;
    }

    // Eventual fração (ex.: +2,5 po → +2 po e +5 pp) cai em PO/PP/PC inteiros
    CHANGE_ORDER.forEach((k) => {
      if (rem <= 0) return;
      const r = COIN_RATES[k];
      const q = Math.floor(rem / r);
      if (q > 0) {
        pouch[k] += q;
        rem -= q * r;
      }
    });
  }

  function addMoney(amount, unit, opts) {
    const prof = resolveProfile(opts);
    const cur = ensureCurrencies(prof);
    if (!cur) return { ok: false, reason: "Nenhum perfil ativo." };

    const u = normalizeUnit(unit);
    const copperToAdd = toCopper(amount, u);
    if (copperToAdd <= 0) return { ok: false, reason: "Informe um valor maior que zero." };

    distributeCopperIntoPouch(cur, copperToAdd, u);
    commitEconomyChange(prof, (opts && opts.reason) || `economy:add:${u}`, {
      action: "add",
      unit: u,
      copperDelta: copperToAdd
    });

    return {
      ok: true,
      copperAdded: copperToAdd,
      currencies: Object.assign({}, cur),
      totalGoldPo: getTotalGoldPo(prof)
    };
  }

  function addCurrencies(coinMap, profile, reason) {
    const prof = resolveProfile(profile);
    const cur = ensureCurrencies(prof);
    if (!cur || !coinMap || typeof coinMap !== "object") {
      return { ok: false, reason: "Dados de moedas inválidos." };
    }

    let totalAddedCp = 0;
    COIN_ORDER.forEach((k) => {
      const val = Number(coinMap[k]) || 0;
      if (val > 0) {
        const cp = toCopper(val, k);
        distributeCopperIntoPouch(cur, cp, k);
        totalAddedCp += cp;
      }
    });

    if (totalAddedCp <= 0) return { ok: false, reason: "Nenhuma moeda positiva informada." };

    commitEconomyChange(prof, reason || "economy:add-batch", {
      action: "add_batch",
      copperDelta: totalAddedCp
    });

    return {
      ok: true,
      copperAdded: totalAddedCp,
      currencies: Object.assign({}, cur),
      totalGoldPo: getTotalGoldPo(prof)
    };
  }

  function setCurrency(unit, exactCount, profile, reason) {
    const prof = resolveProfile(profile);
    const cur = ensureCurrencies(prof);
    if (!cur) return { ok: false, reason: "Nenhum perfil ativo." };

    const u = normalizeUnit(unit);
    cur[u] = Math.max(0, Math.floor(Number(exactCount) || 0));
    commitEconomyChange(prof, reason || `economy:set:${u}`, {
      action: "set",
      unit: u,
      value: cur[u]
    });

    return { ok: true, currencies: Object.assign({}, cur), totalGoldPo: getTotalGoldPo(prof) };
  }

  /* --------------------------------------------------------------------------
     5. PAGAMENTO COM TROCO REAL AUTOMÁTICO (OU DÉBITO ESTRITO)
     -------------------------------------------------------------------------- */
  function simulateSpend(currencies, costCopper, preferredUnit, autoChange) {
    const pouch = {
      pl: Math.max(0, Math.floor(Number(currencies.pl) || 0)),
      po: Math.max(0, Math.floor(Number(currencies.po) || 0)),
      pe: Math.max(0, Math.floor(Number(currencies.pe) || 0)),
      pp: Math.max(0, Math.floor(Number(currencies.pp) || 0)),
      pc: Math.max(0, Math.floor(Number(currencies.pc) || 0))
    };

    const totalHave = getTotalCopper(pouch);
    if (costCopper <= 0) {
      return { ok: true, next: pouch, brokeCoins: [], changeCopper: 0 };
    }
    if (totalHave < costCopper) {
      return {
        ok: false,
        reason: `Saldo insuficiente. Faltam ${formatCopperSmart(costCopper - totalHave)}.`,
        missingCopper: costCopper - totalHave
      };
    }

    const pref = preferredUnit ? normalizeUnit(preferredUnit) : null;

    // 1. Tentativa direta na moeda escolhida (sem mexer nas outras denominações)
    if (pref) {
      const pRate = COIN_RATES[pref];
      if (costCopper % pRate === 0) {
        const qtyNeeded = costCopper / pRate;
        if (pouch[pref] >= qtyNeeded) {
          pouch[pref] -= qtyNeeded;
          return { ok: true, next: pouch, brokeCoins: [], changeCopper: 0 };
        }
      }
      if (!autoChange) {
        return {
          ok: false,
          reason: `Moedas insuficientes em ${COIN_META[pref].short} (ative "Troco automático" para usar outras denominações).`
        };
      }
    } else if (!autoChange) {
      // Sem moeda preferida e sem troco: tenta pagamento exato apenas com o que tem
      let remExact = costCopper;
      COIN_ORDER.forEach((k) => {
        const r = COIN_RATES[k];
        const take = Math.min(pouch[k], Math.floor(remExact / r));
        if (take > 0) {
          pouch[k] -= take;
          remExact -= take * r;
        }
      });
      if (remExact === 0) {
        return { ok: true, next: pouch, brokeCoins: [], changeCopper: 0 };
      }
      return {
        ok: false,
        reason: "Não há moedas exatas para pagar sem troco. Ative \"Troco automático\"."
      };
    }

    // 2. Pagamento com Troco Automático real:
    //    Primeiro consome denominações <= valor restante (maior para menor)
    let rem = costCopper;
    const brokeCoins = [];
    let changeCopper = 0;

    COIN_ORDER.forEach((k) => {
      const r = COIN_RATES[k];
      if (r <= rem && pouch[k] > 0) {
        const take = Math.min(pouch[k], Math.floor(rem / r));
        if (take > 0) {
          pouch[k] -= take;
          rem -= take * r;
        }
      }
    });

    // 3. Se ainda faltar pagar, quebra a menor moeda disponível estritamente > rem
    if (rem > 0) {
      const ascOrder = ["pc", "pp", "pe", "po", "pl"];
      let brokenKey = null;
      for (let i = 0; i < ascOrder.length; i++) {
        const k = ascOrder[i];
        if (COIN_RATES[k] > rem && pouch[k] > 0) {
          brokenKey = k;
          break;
        }
      }

      if (brokenKey) {
        pouch[brokenKey] -= 1;
        brokeCoins.push(brokenKey);
        changeCopper = COIN_RATES[brokenKey] - rem;
        rem = 0;

        // Devolve o troco físico em PO / PP / PC (sem criar PE)
        let ch = changeCopper;
        CHANGE_ORDER.forEach((k) => {
          const r = COIN_RATES[k];
          const qty = Math.floor(ch / r);
          if (qty > 0) {
            pouch[k] += qty;
            ch -= qty * r;
          }
        });
      }
    }

    // 4. Salvaguarda matemática absoluta (conservação total de cobre)
    if (rem > 0 || getTotalCopper(pouch) !== totalHave - costCopper) {
      const targetRem = totalHave - costCopper;
      const safe = { pl: 0, po: 0, pe: 0, pp: 0, pc: 0 };
      let r = targetRem;
      ["pl", "po", "pp", "pc"].forEach((k) => {
        const rate = COIN_RATES[k];
        safe[k] = Math.floor(r / rate);
        r -= safe[k] * rate;
      });
      return { ok: true, next: safe, brokeCoins, changeCopper };
    }

    return { ok: true, next: pouch, brokeCoins, changeCopper };
  }

  function spendMoney(amount, unit, opts) {
    const prof = resolveProfile(opts);
    const cur = ensureCurrencies(prof);
    if (!cur) return { ok: false, reason: "Nenhum perfil ativo." };

    const u = unit ? normalizeUnit(unit) : "po";
    const costCopper = toCopper(amount, u);
    if (costCopper <= 0) return { ok: true, spentCopper: 0, currencies: Object.assign({}, cur) };

    const autoChange = opts && typeof opts.autoChange === "boolean"
      ? opts.autoChange
      : (prof.inventory.autoChange !== false);

    const sim = simulateSpend(cur, costCopper, u, autoChange);
    if (!sim.ok) return sim;

    prof.inventory.currencies = sim.next;
    commitEconomyChange(prof, (opts && opts.reason) || `economy:spend:${u}`, {
      action: "spend",
      unit: u,
      copperDelta: -costCopper,
      changeCopper: sim.changeCopper,
      brokeCoins: sim.brokeCoins
    });

    return {
      ok: true,
      spentCopper: costCopper,
      changeCopper: sim.changeCopper,
      brokeCoins: sim.brokeCoins,
      currencies: Object.assign({}, prof.inventory.currencies),
      totalGoldPo: getTotalGoldPo(prof)
    };
  }

  function spendPo(amountPo, profile, reason) {
    return spendMoney(amountPo, "po", { profile, reason: reason || "economy:spend-po" });
  }

  /* --------------------------------------------------------------------------
     6. COMPACTAÇÃO (PC → PP → PO → PL PRESERVANDO PE) & CONVERSÃO DIRETA
     -------------------------------------------------------------------------- */
  function compactCurrencies(profile) {
    const prof = resolveProfile(profile);
    const cur = ensureCurrencies(prof);
    if (!cur) return { ok: false, reason: "Nenhum perfil ativo." };

    const before = Object.assign({}, cur);
    const pePreserved = cur.pe;

    const upPp = Math.floor(cur.pc / 10);
    cur.pc = cur.pc % 10;
    cur.pp += upPp;

    const upPo = Math.floor(cur.pp / 10);
    cur.pp = cur.pp % 10;
    cur.po += upPo;

    const upPl = Math.floor(cur.po / 10);
    cur.po = cur.po % 10;
    cur.pl += upPl;

    cur.pe = pePreserved;

    const changed = COIN_ORDER.some((k) => before[k] !== cur[k]);
    if (!changed) {
      return { ok: true, changed: false, message: "Suas moedas já estão compactadas (PE preservado)." };
    }

    commitEconomyChange(prof, "economy:compact", { action: "compact" });
    return {
      ok: true,
      changed: true,
      currencies: Object.assign({}, cur),
      message: `Moedas compactadas (${formatPouchSummary(cur)}).`
    };
  }

  function convertCurrency(fromUnit, toUnit, fromAmount, profile) {
    const prof = resolveProfile(profile);
    const cur = ensureCurrencies(prof);
    if (!cur) return { ok: false, reason: "Nenhum perfil ativo." };

    const from = normalizeUnit(fromUnit);
    const to = normalizeUnit(toUnit);
    if (from === to) return { ok: false, reason: "Escolha duas moedas diferentes para converter." };

    const qtyReq = Math.floor(Number(fromAmount) || 0);
    if (qtyReq <= 0) return { ok: false, reason: "Informe uma quantidade inteira positiva." };
    if (cur[from] < qtyReq) {
      return { ok: false, reason: `Você possui apenas ${cur[from]} ${COIN_META[from].short}.` };
    }

    const fromRate = COIN_RATES[from];
    const toRate = COIN_RATES[to];
    const totalCopperOffered = qtyReq * fromRate;
    const gainedTo = Math.floor(totalCopperOffered / toRate);

    if (gainedTo <= 0) {
      const minNeeded = Math.ceil(toRate / fromRate);
      return {
        ok: false,
        reason: `São necessários pelo menos ${minNeeded} ${COIN_META[from].short} para gerar 1 ${COIN_META[to].short}.`
      };
    }

    const copperUsed = gainedTo * toRate;
    const spentFrom = copperUsed / fromRate; // Sempre inteiro na cadeia 1|10|50|100|1000

    cur[from] -= spentFrom;
    cur[to] += gainedTo;

    commitEconomyChange(prof, `economy:convert:${from}->${to}`, {
      action: "convert",
      from,
      to,
      spentFrom,
      gainedTo
    });

    return {
      ok: true,
      from,
      to,
      spentFrom,
      gainedTo,
      currencies: Object.assign({}, cur),
      message: `Convertido: ${spentFrom} ${COIN_META[from].short} → ${gainedTo} ${COIN_META[to].short}.`
    };
  }

  /* --------------------------------------------------------------------------
     7. MOTOR DE ORBES DE ESSÊNCIA (ENCANTAMENTOS NA OFICINA NPC v3.0)
     -------------------------------------------------------------------------- */
  function getOrbCount(tier, profile) {
    const prof = resolveProfile(profile);
    const orbs = ensureOrbs(prof);
    const key = String(tier || "").toLowerCase();
    return orbs && ORB_META[key] ? orbs[key] : 0;
  }

  function hasOrb(tier, qty, profile) {
    const need = Math.max(1, parseInt(qty, 10) || 1);
    return getOrbCount(tier, profile) >= need;
  }

  function getTotalOrbsCount(profile) {
    const prof = resolveProfile(profile);
    const orbs = ensureOrbs(prof);
    if (!orbs) return 0;
    return ORB_ORDER.reduce((sum, k) => sum + (orbs[k] || 0), 0);
  }

  function adjustOrbs(tier, delta, profile, reason) {
    const prof = resolveProfile(profile);
    const orbs = ensureOrbs(prof);
    if (!orbs) return { ok: false, reason: "Nenhum perfil ativo." };

    const key = String(tier || "").toLowerCase();
    if (!ORB_META[key]) return { ok: false, reason: `Patamar de Orbe inválido: ${tier}` };

    const d = parseInt(delta, 10) || 0;
    const next = (orbs[key] || 0) + d;
    if (next < 0) {
      return { ok: false, reason: `Estoque insuficiente de ${ORB_META[key].name}.` };
    }

    orbs[key] = next;
    commitEconomyChange(prof, reason || `economy:orb:${key}`, {
      action: "orb",
      tier: key,
      delta: d,
      count: next
    });

    return { ok: true, tier: key, count: next, orbs: Object.assign({}, orbs) };
  }

  function consumeOrb(tier, qty, profile) {
    const need = Math.max(1, parseInt(qty, 10) || 1);
    return adjustOrbs(tier, -need, profile, `economy:orb-consume:${tier}`);
  }

  /* --------------------------------------------------------------------------
     8. FORMATADORES DE EXIBIÇÃO (PT-BR, ZERO EMOJIS QUEBRADOS)
     -------------------------------------------------------------------------- */
  function formatPo(val) {
    const num = Math.round((Number(val) || 0) * 100) / 100;
    return `${num.toLocaleString("pt-BR")} po`;
  }

  function formatCopperSmart(copper) {
    const cp = Math.max(0, Math.round(Number(copper) || 0));
    if (cp === 0) return "0 po";
    if (cp >= 100) return formatPo(cp / 100);
    if (cp % 10 === 0) return `${cp / 10} pp`;
    return `${cp} pc`;
  }

  function formatPouchSummary(currenciesOrProfile) {
    const cur = currenciesOrProfile && currenciesOrProfile.inventory
      ? currenciesOrProfile.inventory.currencies
      : currenciesOrProfile;
    if (!cur) return "0 PO";
    const parts = COIN_ORDER
      .filter((k) => (Number(cur[k]) || 0) > 0)
      .map((k) => `${Math.floor(Number(cur[k]))} ${COIN_META[k].short}`);
    return parts.length ? parts.join(" • ") : "0 PO";
  }

  /* --------------------------------------------------------------------------
     9. EXPORTAÇÃO PÚBLICA (LIVRO_ALMA_ECONOMY v4.2)
     -------------------------------------------------------------------------- */
  global.LIVRO_ALMA_ECONOMY = {
    COIN_RATES,
    COIN_ORDER,
    COIN_META,
    COIN_WEIGHT_KG_EACH,
    ORB_ORDER,
    ORB_META,

    // Conversões e leitura
    toCopper,
    getTotalCopper,
    getTotalGoldPo,
    getCoinsCount,
    getCoinsWeightKg,
    canAfford,
    canAffordPo,

    // Operações nas 5 moedas
    addMoney,
    addCurrencies,
    setCurrency,
    simulateSpend,
    spendMoney,
    spendPo,
    compactCurrencies,
    convertCurrency,

    // Operações em Orbes de Essência
    getOrbCount,
    hasOrb,
    getTotalOrbsCount,
    adjustOrbs,
    consumeOrb,

    // Formatadores
    formatPo,
    formatCopperSmart,
    formatPouchSummary
  };
})(window);
