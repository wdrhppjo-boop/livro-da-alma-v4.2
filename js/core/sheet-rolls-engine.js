/* ============================================================================
   LIVRO DA ALMA v8.13 — ROLAGENS INTELIGENTES DE 1 CLIQUE, CONCENTRAÇÃO & CONDIÇÕES
   Arquivo: js/core/sheet-rolls-engine.js
   Exportação Global: window.LIVRO_ALMA_ROLLS (+ module.exports p/ node:test)
   Foco:
     - Rolagem simples e inteligente em 1 CLIQUE: ao clicar em Atributo, TR,
       Perícia, Iniciativa, Arma, Magia rolável ou Habilidade com dados, já rola
       imediatamente com todos os bônus da ficha e Condições Inteligentes aplicados
     - Analisador Inteligente de Magias (`analyzeSpellRollability`): exibe botão
       de rolagem APENAS em magias que realmente possuem ataque mágico, dano,
       cura ou efeito com dados (nunca em magias utilitárias sem rolagem)
     - Escalonamento automático de truques por nível (Nv. 5 / 11 / 17) e soma
       automática do modificador de conjuração em curas
     - Bancadas permanecem 100% livres de dados (somente Êxito/Fracasso físico)
     - Concentração Inteligente automática ao sofrer dano mantendo concentração
   ============================================================================ */

(function (global) {
  "use strict";

  const MAX_PLAYER_ROLLS = 35;
  const playerRollHistory = [];

  const INCAPACITATING_CONDITIONS = new Set([
    "incapacitado", "atordoado", "inconsciente", "paralisado", "petrificado"
  ]);

  const AUTO_FAIL_STR_DEX_CONDITIONS = new Set([
    "atordoado", "inconsciente", "paralisado", "petrificado"
  ]);

  function getStore()  { return global.LIVRO_ALMA_STORE || null; }
  function getShell()  { return global.LIVRO_ALMA_SHELL || null; }
  function getSheet()  { return global.LIVRO_ALMA_SHEET || null; }
  function getDice()   { return global.LIVRO_ALMA_DICE || null; }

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

  function fmtMod(n) {
    const v = Math.trunc(Number(n) || 0);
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

  function nowTimeBr() {
    try {
      return new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    } catch (_) {
      return "agora";
    }
  }

  function getCharTotalLevel(prof) {
    if (!prof || !prof.character) return 1;
    const classes = Array.isArray(prof.character.classes) ? prof.character.classes : [];
    const sum = classes.reduce((acc, c) => acc + Math.max(0, parseInt(c && c.level, 10) || 0), 0);
    return Math.max(1, sum || parseInt(prof.character.level, 10) || 1);
  }

  /* --------------------------------------------------------------------------
     1. LÓGICA PURA (TESTÁVEL EM node:test): CONCENTRAÇÃO, CONDIÇÕES & MAGIAS
     -------------------------------------------------------------------------- */
  function computeConcentrationDC(damage) {
    const dmg = Math.max(0, Math.floor(Number(damage) || 0));
    if (dmg <= 0) return 10;
    return Math.max(10, Math.floor(dmg / 2));
  }

  function extractDiceExpressions(text) {
    const raw = String(text || "");
    if (!raw) return [];
    const re = /\b(\d{1,2}d(?:4|6|8|10|12|20|100)(?:\s*[+-]\s*\d{1,3})?)\b/gi;
    const found = [];
    const seen = new Set();
    let m;
    while ((m = re.exec(raw)) !== null) {
      const expr = m[1].replace(/\s+/g, "");
      const key = expr.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        found.push(expr);
      }
    }
    return found;
  }

  function scaleCantripFormula(formula, charLevel) {
    const raw = String(formula || "").trim();
    if (!raw) return "";
    const lvl = Math.max(1, parseInt(charLevel, 10) || 1);
    const mult = lvl >= 17 ? 4 : (lvl >= 11 ? 3 : (lvl >= 5 ? 2 : 1));
    if (mult === 1) return raw;
    return raw.replace(/^(\d{1,2})d(\d+)/i, (_, qty, sides) => `${(parseInt(qty, 10) || 1) * mult}d${sides}`);
  }

  /**
   * Analisa de forma estrita e inteligente se uma magia realmente precisa de rolagem.
   * Magias utilitárias/buff/controle sem ataque mágico, dano ou cura retornam `isRollable: false`.
   */
  function analyzeSpellRollability(spellDef, opts) {
    const o = opts || {};
    if (!spellDef || typeof spellDef !== "object") {
      return { isRollable: false, hasAttack: false, damageExpr: "", healExpr: "", damageType: "", save: "", buttonLabel: "" };
    }

    const lvl = Number(spellDef.l != null ? spellDef.l : (spellDef.c != null ? spellDef.c : 0)) || 0;
    const charLevel = Math.max(1, parseInt(o.charLevel, 10) || 1);
    const spellMod = Number.isFinite(Number(o.spellMod)) ? Math.trunc(Number(o.spellMod)) : null;
    const spellAtk = Number.isFinite(Number(o.spellAtk)) ? Math.trunc(Number(o.spellAtk)) : null;

    const descRaw = String(spellDef.desc || spellDef.d || "");
    const descNorm = norm(descRaw);
    const hasAttack = Boolean(spellDef.atk);
    let damageExpr = String(spellDef.dmg || "").trim();
    let healExpr = String(spellDef.heal || "").trim();
    const damageType = String(spellDef.dmgType || "").trim();
    const save = String(spellDef.save || "").trim();

    // Fallback inteligente apenas quando não há campos estruturados, mas o texto claramente causa dano ou cura com dados
    if (!hasAttack && !damageExpr && !healExpr && descRaw) {
      const isWeaponBuffOnly = /imbui sua clava|bordao|arma nao magica|em vez de usar forca/i.test(descNorm);
      const isDamageOrHealText = /\b(causa|sofre|dano|recupera|restaura|cura|pv temporarios|pontos de vida temporarios)\b/i.test(descNorm);
      if (isDamageOrHealText && !isWeaponBuffOnly) {
        const diceInText = extractDiceExpressions(descRaw);
        if (diceInText.length > 0) {
          if (/\b(recupera|restaura|cura|pv temporarios|pontos de vida temporarios)\b/i.test(descNorm) && !/\b(causa|sofre|dano)\b/i.test(descNorm)) {
            healExpr = diceInText[0];
          } else {
            damageExpr = diceInText[0];
          }
        }
      }
    }

    // Escalonamento automático de truques de dano nos níveis 5 / 11 / 17
    if (lvl === 0 && damageExpr && /(escala|5\/11\/17|nv\.?\s*5|niveis\s*5)/i.test(descNorm)) {
      damageExpr = scaleCantripFormula(damageExpr, charLevel);
    }

    // Soma automática do modificador de conjuração em curas quando aplicável
    let fullHealExpr = healExpr;
    if (healExpr && spellMod !== null && spellMod !== 0 && !/[+-]\s*\d+$/.test(healExpr)) {
      if (descNorm.includes("modificador") || norm(spellDef.n || spellDef.name || "").includes("curar") || norm(spellDef.n || spellDef.name || "").includes("palavra curativa")) {
        fullHealExpr = `${healExpr}${fmtMod(spellMod)}`;
      }
    }

    const isRollable = Boolean(hasAttack || damageExpr || fullHealExpr);
    let primaryKind = null;
    let buttonLabel = "";
    if (hasAttack) {
      primaryKind = "spell_attack";
      buttonLabel = spellAtk !== null ? `Atq ${fmtMod(spellAtk)}` : "Atq Mágico";
    } else if (damageExpr) {
      primaryKind = "spell_damage";
      buttonLabel = `Dano ${damageExpr}`;
    } else if (fullHealExpr) {
      primaryKind = "spell_heal";
      buttonLabel = `Cura ${fullHealExpr}`;
    }

    return {
      isRollable,
      primaryKind,
      hasAttack,
      damageExpr,
      healExpr: fullHealExpr,
      damageType,
      save,
      buttonLabel
    };
  }

  function analyzeFeatureRollability(featObj) {
    if (!featObj || typeof featObj !== "object") return { isRollable: false, primaryFormula: "", allFormulas: [] };
    const explicit = String(featObj.formula || featObj.die || "").trim();
    const fromDesc = extractDiceExpressions(featObj.desc || "");
    const all = [];
    if (explicit && /\d*d\d+/i.test(explicit)) all.push(explicit.replace(/\s+/g, ""));
    fromDesc.forEach((f) => {
      if (!all.some((x) => x.toLowerCase() === f.toLowerCase())) all.push(f);
    });
    return {
      isRollable: all.length > 0,
      primaryFormula: all[0] || "",
      allFormulas: all
    };
  }

  function hasWarCasterOrConcAdvantage(prof) {
    if (!prof || !prof.character) return false;
    const feats = Array.isArray(prof.character.feats) ? prof.character.feats : [];
    const hasFeat = feats.some((f) => {
      const n = norm(typeof f === "string" ? f : (f && (f.name || f.id)));
      return n.includes("conjurador de guerra") || n.includes("war caster") || n.includes("mente focada");
    });
    if (hasFeat) return true;
    const titles = Array.isArray(prof.titles) ? prof.titles : [];
    return titles.some((t) => {
      const n = norm(typeof t === "string" ? t : (t && (t.name || t.id)));
      return n.includes("mente inabalavel") || n.includes("concentracao");
    });
  }

  function evaluateSmartConditions(prof, rollContext) {
    const ctx = rollContext || { kind: "ability" };
    const ch = (prof && prof.character) || {};
    const conds = new Set((Array.isArray(ch.conditions) ? ch.conditions : []).map(norm));
    const humConds = new Set((Array.isArray(ch.humanoidConditions) ? ch.humanoidConditions : []).map(norm));
    const exhaustion = Math.max(0, Math.min(6, parseInt(ch.exhaustion, 10) || 0));

    let advCount = 0;
    let disCount = 0;
    let autoFail = false;
    let incapacitated = false;
    const reasons = [];
    const alerts = [];

    const exhaustionPenalty = exhaustion > 0 ? -(exhaustion * 2) : 0;
    if (exhaustionPenalty < 0) {
      reasons.push(`Exaustão Nv. ${exhaustion}: ${exhaustionPenalty} em Testes d20`);
    }

    for (const c of INCAPACITATING_CONDITIONS) {
      if (conds.has(c)) {
        incapacitated = true;
        alerts.push(`Condição ${c.toUpperCase()}: Incapacitado (sem ações/reações; quebra Concentração).`);
        break;
      }
    }

    if (ctx.kind === "attack" || ctx.kind === "spell_attack") {
      if (conds.has("envenenado")) { disCount++; reasons.push("Envenenado: Desvantagem em ataques"); }
      if (conds.has("amedrontado")) { disCount++; reasons.push("Amedrontado: Desvantagem em ataques vendo a fonte"); }
      if (conds.has("cego")) { disCount++; reasons.push("Cego: Desvantagem em ataques"); }
      if (conds.has("impedido")) { disCount++; reasons.push("Impedido: Desvantagem em ataques"); }
      if (conds.has("caido")) { disCount++; reasons.push("Caído: Desvantagem em ataques"); }
      if (conds.has("invisivel")) { advCount++; reasons.push("Invisível: Vantagem em ataques"); }
      if (humConds.has("visao_prejudicada") || humConds.has("visao prejudicada")) {
        disCount++;
        reasons.push("Visão Prejudicada: Desvantagem em ataques");
      }
    } else if (ctx.kind === "ability" || ctx.kind === "skill") {
      if (conds.has("envenenado")) { disCount++; reasons.push("Envenenado: Desvantagem em testes"); }
      if (conds.has("amedrontado")) { disCount++; reasons.push("Amedrontado: Desvantagem em testes vendo a fonte"); }
      if (conds.has("cego") && (ctx.skillId === "percepcao" || ctx.skillId === "investigacao")) {
        alerts.push("Cego: falha automática em testes que dependam de visão.");
      }
      if (conds.has("surdo") && ctx.skillId === "percepcao") {
        alerts.push("Surdo: falha automática em testes que dependam de audição.");
      }
    } else if (ctx.kind === "save" || ctx.kind === "concentration") {
      const attr = String(ctx.attr || (ctx.kind === "concentration" ? "CON" : "")).toUpperCase();
      if (attr === "FOR" || attr === "DES") {
        for (const c of AUTO_FAIL_STR_DEX_CONDITIONS) {
          if (conds.has(c)) {
            autoFail = true;
            reasons.push(`${c.toUpperCase()}: Falha automática em TR de ${attr}`);
            break;
          }
        }
      }
      if (attr === "DES" && conds.has("impedido")) {
        disCount++;
        reasons.push("Impedido: Desvantagem em TR de Destreza");
      }
      if (ctx.kind === "concentration" && hasWarCasterOrConcAdvantage(prof)) {
        advCount++;
        reasons.push("Conjurador de Guerra / Foco: Vantagem em Concentração");
      }
    } else if (ctx.kind === "initiative") {
      if (conds.has("invisivel")) { advCount++; reasons.push("Invisível: Vantagem na Iniciativa"); }
      if (incapacitated) { disCount++; reasons.push("Incapacitado: Desvantagem na Iniciativa"); }
    }

    let suggestedMode = "normal";
    if (advCount > 0 && disCount === 0) suggestedMode = "adv";
    else if (disCount > 0 && advCount === 0) suggestedMode = "dis";
    else if (advCount > 0 && disCount > 0) {
      suggestedMode = "normal";
      reasons.push("Vantagem e Desvantagem se anulam (Normal)");
    }

    return {
      suggestedMode,
      autoFail,
      incapacitated,
      exhaustion,
      exhaustionPenalty,
      reasons,
      alerts,
      hasEffects: reasons.length > 0 || alerts.length > 0 || autoFail || incapacitated
    };
  }

  function getActiveConditionSummaryBanner(prof) {
    const ch = (prof && prof.character) || {};
    const conds = Array.isArray(ch.conditions) ? ch.conditions : [];
    const hum = Array.isArray(ch.humanoidConditions) ? ch.humanoidConditions : [];
    const exh = Math.max(0, Math.min(6, parseInt(ch.exhaustion, 10) || 0));
    const notes = [];

    if (exh > 0) {
      notes.push(`Exaustão Nv.${exh}: −${exh * 2} em d20 e CD, −${(exh * 1.5).toFixed(1).replace(".0", "")}m desl.`);
    }
    const normSet = new Set(conds.map(norm));
    if (normSet.has("envenenado")) notes.push("Envenenado: Desv. em ataques e perícias");
    if (normSet.has("caido")) notes.push("Caído: Desv. em ataques; inimigos a 1,5m têm Vantagem");
    if (normSet.has("cego")) notes.push("Cego: Desv. ataques; inimigos têm Vantagem");
    if (normSet.has("impedido")) notes.push("Impedido: Desl. 0; Desv. ataques e TR DES");
    if (normSet.has("invisivel")) notes.push("Invisível: Vantagem em ataques e Iniciativa");
    if (normSet.has("amedrontado")) notes.push("Amedrontado: Desv. testes/ataques vendo a fonte");
    if (Array.from(INCAPACITATING_CONDITIONS).some((c) => normSet.has(c))) {
      notes.push("Incapacitado: sem ações/reações (Concentração encerrada)");
    }
    if (hum.length) notes.push(`Cond. Combate: ${hum.join(", ")}`);
    return notes;
  }

  /* --------------------------------------------------------------------------
     2. MOTOR CSPRNG + BANNER INTELIGENTE DE RESULTADO (COM AÇÕES DE 1 CLIQUE)
     -------------------------------------------------------------------------- */
  function rollDieSafe(sides) {
    const dice = getDice();
    if (dice && typeof dice.rollDie === "function") return dice.rollDie(sides);
    return Math.floor(Math.random() * Math.max(2, sides)) + 1;
  }

  function executeD20Roll(opts) {
    const o = opts || {};
    const mode = ["adv", "dis"].includes(o.mode) ? o.mode : "normal";
    const baseBonus = Math.trunc(Number(o.bonus) || 0);
    const extraBonus = Math.trunc(Number(o.extraBonus) || 0);
    const exhPen = Math.trunc(Number(o.exhaustionPenalty) || 0);
    const totalBonus = baseBonus + extraBonus + exhPen;
    const critMin = Math.max(2, Math.min(20, parseInt(o.critMin, 10) || 20));

    const r1 = rollDieSafe(20);
    let kept = r1;
    let dropped = null;
    if (mode === "adv" || mode === "dis") {
      const r2 = rollDieSafe(20);
      kept = mode === "adv" ? Math.max(r1, r2) : Math.min(r1, r2);
      dropped = kept === r1 ? r2 : r1;
    }

    const total = kept + totalBonus;
    const isCrit = kept >= critMin;
    const isFumble = kept === 1;
    const dc = Number.isFinite(Number(o.dc)) && Number(o.dc) > 0 ? Math.trunc(Number(o.dc)) : null;
    const passed = dc !== null ? total >= dc : null;

    const modeLbl = mode === "adv" ? "Vantagem" : (mode === "dis" ? "Desvantagem" : "Normal");
    const dicePart = dropped != null ? `[${kept} ✔, ${dropped} ✕]` : `[${kept}]`;
    const bonusParts = [];
    if (baseBonus !== 0) bonusParts.push(fmtMod(baseBonus));
    if (extraBonus !== 0) bonusParts.push(`${fmtMod(extraBonus)} extra`);
    if (exhPen !== 0) bonusParts.push(`${exhPen} exaustão`);
    const breakdown = `${modeLbl} ${dicePart}${bonusParts.length ? ` ${bonusParts.join(" ")}` : ""}`;

    const entry = {
      id: `proll_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
      time: nowTimeBr(),
      kind: o.kind || "d20",
      label: o.label || "Rolagem d20",
      subtitle: o.subtitle || "",
      conditionNote: o.conditionNote || "",
      autoFail: Boolean(o.autoFail),
      total,
      keptNatural: kept,
      droppedNatural: dropped,
      mode,
      breakdown,
      isCrit,
      isFumble,
      dc,
      passed,
      damageType: o.damageType || null,
      quickActions: Array.isArray(o.quickActions) ? o.quickActions : []
    };

    recordPlayerRoll(entry, o.silentToast);
    return entry;
  }

  function executeFormulaRoll(expr, opts) {
    const o = opts || {};
    const raw = String(expr || "").trim();
    if (!raw) return null;
    const dice = getDice();
    let total = 0;
    let breakdown = raw;
    let isCrit = false;
    let isFumble = false;

    if (dice && typeof dice.rollFormula === "function") {
      const res = dice.rollFormula(raw, {
        doubleDice: Boolean(o.doubleDice),
        label: o.label || `Rolagem ${raw}`,
        source: "Ficha do Jogador",
        damageType: o.damageType || null,
        silent: true,
        silentToast: true
      });
      if (res) {
        total = Number(res.total) || 0;
        breakdown = res.breakdown || raw;
        isCrit = Boolean(res.isCrit);
        isFumble = Boolean(res.isFumble);
      }
    } else {
      const clean = raw.replace(/\s+/g, "");
      const re = /([+-]?)(?:(\d*)d(\d+)|(\d+))/gi;
      const parts = [];
      let m;
      while ((m = re.exec(clean)) !== null) {
        const sign = m[1] === "-" ? -1 : 1;
        if (m[3]) {
          const baseQty = Math.max(1, parseInt(m[2] || "1", 10));
          const qty = o.doubleDice ? baseQty * 2 : baseQty;
          const sides = Math.max(2, parseInt(m[3], 10));
          let sub = 0;
          const rolls = [];
          for (let i = 0; i < qty; i++) {
            const v = rollDieSafe(sides);
            rolls.push(v);
            sub += v;
          }
          total += sign * sub;
          parts.push(`${sign < 0 ? "−" : (parts.length ? "+" : "")}${qty}d${sides}[${rolls.join(",")}]`);
        } else if (m[4]) {
          const v = parseInt(m[4], 10) || 0;
          total += sign * v;
          parts.push(`${sign < 0 ? "−" : (parts.length ? "+" : "")}${v}`);
        }
      }
      breakdown = parts.join(" ");
    }

    const extraBonus = Math.trunc(Number(o.extraBonus) || 0);
    if (extraBonus !== 0) {
      total += extraBonus;
      breakdown += ` ${fmtMod(extraBonus)}`;
    }

    const entry = {
      id: `proll_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
      time: nowTimeBr(),
      kind: o.kind || "formula",
      label: o.label || `Rolagem ${raw}`,
      subtitle: o.subtitle || "",
      conditionNote: o.conditionNote || "",
      total,
      breakdown: `${breakdown}${o.damageType ? ` (${o.damageType})` : ""}`,
      isCrit: Boolean(o.doubleDice) || isCrit,
      isFumble,
      damageType: o.damageType || null,
      quickActions: Array.isArray(o.quickActions) ? o.quickActions : []
    };

    recordPlayerRoll(entry, o.silentToast);
    return entry;
  }

  function recordPlayerRoll(entry, silentToast) {
    playerRollHistory.unshift(entry);
    if (playerRollHistory.length > MAX_PLAYER_ROLLS) playerRollHistory.length = MAX_PLAYER_ROLLS;

    if (!silentToast) {
      playSfx(entry.isCrit ? "crit" : (entry.isFumble ? "jam" : "dice"));
      showFloatingRollResult(entry);
    }
    const st = getStore();
    if (st && typeof st.emit === "function") {
      st.emit("player:rolled", entry);
    }
  }

  function showFloatingRollResult(entry) {
    if (!global.document || !entry) return;
    let host = global.document.getElementById("la-roll-toast-host");
    if (!host) {
      host = global.document.createElement("div");
      host.id = "la-roll-toast-host";
      host.className = "la-roll-toast-host no-glossary";
      global.document.body.appendChild(host);
    }
    const cls = entry.isCrit ? "is-crit" : (entry.isFumble || entry.autoFail ? "is-fumble" : "");
    let statusTag = "";
    if (entry.autoFail) {
      statusTag = `<span class="badge badge-wax">Falha Automática</span>`;
    } else if (entry.dc != null) {
      statusTag = entry.passed
        ? `<span class="badge badge-emerald">Passou (CD ${entry.dc})</span>`
        : `<span class="badge badge-wax">Falhou (CD ${entry.dc})</span>`;
    } else if (entry.isCrit) {
      statusTag = `<span class="badge badge-gold">Crítico!</span>`;
    } else if (entry.isFumble) {
      statusTag = `<span class="badge badge-wax">1 Natural</span>`;
    } else if (entry.mode === "adv") {
      statusTag = `<span class="badge badge-emerald">▲ Vantagem</span>`;
    } else if (entry.mode === "dis") {
      statusTag = `<span class="badge badge-wax">▼ Desvantagem</span>`;
    }

    const actions = Array.isArray(entry.quickActions) ? entry.quickActions : [];

    host.innerHTML = `
      <div class="la-roll-banner ${cls}" role="status" aria-live="polite" data-testid="roll-result-banner">
        <div class="la-roll-banner-top">
          <div class="la-roll-banner-score">${esc(entry.total)}</div>
          <div class="la-roll-banner-info">
            <div class="la-roll-banner-title">
              <strong>${esc(entry.label)}</strong>
              ${statusTag}
            </div>
            <div class="la-roll-banner-sub">${esc(entry.breakdown)}${entry.subtitle ? ` • ${esc(entry.subtitle)}` : ""}</div>
            ${entry.conditionNote ? `<div class="la-roll-banner-cond">${esc(entry.conditionNote)}</div>` : ""}
          </div>
          <button type="button" class="btn btn-ink btn-sm" id="btn-la-roll-banner-close" aria-label="Fechar resultado">✕</button>
        </div>
        <div class="la-roll-banner-bar">
          ${actions.map((act, idx) => `
            <button type="button" class="btn ${act.cls || "btn-ink"} btn-sm" data-roll-quick-act="${idx}">${esc(act.label)}</button>
          `).join("")}
          <button type="button" class="btn btn-ink btn-sm" id="btn-la-roll-hist-open" title="Histórico de Rolagens da Sessão">Histórico (${playerRollHistory.length})</button>
        </div>
      </div>`;

    const closeBtn = host.querySelector("#btn-la-roll-banner-close");
    if (closeBtn) closeBtn.onclick = () => { host.innerHTML = ""; };
    const histBtn = host.querySelector("#btn-la-roll-hist-open");
    if (histBtn) histBtn.onclick = () => { host.innerHTML = ""; openPlayerRollHistoryModal(); };

    host.querySelectorAll("[data-roll-quick-act]").forEach((btn) => {
      btn.onclick = () => {
        const idx = parseInt(btn.dataset.rollQuickAct, 10);
        if (actions[idx] && typeof actions[idx].onClick === "function") {
          actions[idx].onClick();
        }
      };
    });

    clearTimeout(host._hideTimer);
    host._hideTimer = setTimeout(() => {
      if (host) host.innerHTML = "";
    }, 10500);
  }

  function renderConditionHintsHtml(condEval) {
    if (!condEval || !condEval.hasEffects) return "";
    return `
      <div class="la-smart-cond-box ${condEval.autoFail || condEval.incapacitated ? "is-danger" : ""}">
        <div class="mini-label" style="margin-bottom:0.2rem;">Condições Inteligentes Aplicadas</div>
        <ul style="margin:0; padding-left:1.05rem; font-size:0.78rem; line-height:1.42;">
          ${condEval.reasons.map((r) => `<li>${esc(r)}</li>`).join("")}
          ${condEval.alerts.map((a) => `<li><strong>${esc(a)}</strong></li>`).join("")}
        </ul>
      </div>`;
  }

  /* --------------------------------------------------------------------------
     3. ROLAGENS INSTANTÂNEAS INTELIGENTES DE 1 CLIQUE (FICHA + GRIMÓRIO)
     -------------------------------------------------------------------------- */
  function buildCondNote(condEval) {
    if (!condEval) return "";
    const parts = [];
    if (condEval.reasons && condEval.reasons.length) parts.push(condEval.reasons[0]);
    if (condEval.alerts && condEval.alerts.length) parts.push(condEval.alerts[0]);
    return parts.join(" • ");
  }

  function rollAttributeQuick(prof, attrKey, isSave, overrideMode) {
    const sheet = getSheet();
    if (!sheet || !prof) return null;
    const snapFn = sheet.buildSheetSnapshot || sheet.getSheetSnapshot;
    const snap = typeof snapFn === "function" ? snapFn(prof) : null;
    if (!snap) return null;

    const k = String(attrKey || "FOR").toUpperCase();
    const label = (sheet.ATTR_LABELS && sheet.ATTR_LABELS[k]) || k;
    const mod = Number(snap.mods[k]) || 0;
    const sv = snap.saves[k] || { bonus: mod, proficient: false };
    const bonus = isSave ? (Number(sv.bonus) || mod) : mod;
    const ctx = { kind: isSave ? "save" : "ability", attr: k };
    const condEval = evaluateSmartConditions(prof, ctx);
    const mode = overrideMode || condEval.suggestedMode;

    return executeD20Roll({
      kind: ctx.kind,
      label: isSave ? `TR de ${label} (${k})` : `Teste de ${label} (${k})`,
      subtitle: isSave ? (sv.proficient ? "Proficiente em TR" : "Sem proficiência") : `Valor ${snap.finals[k]}`,
      conditionNote: buildCondNote(condEval),
      autoFail: condEval.autoFail,
      bonus,
      exhaustionPenalty: condEval.exhaustionPenalty,
      mode,
      quickActions: [
        { label: "▲ Vant.", onClick: () => rollAttributeQuick(prof, k, isSave, "adv") },
        { label: "▼ Desv.", onClick: () => rollAttributeQuick(prof, k, isSave, "dis") }
      ]
    });
  }

  function rollSkillQuick(prof, skillObj, overrideMode) {
    if (!prof || !skillObj) return null;
    const bonusVal = skillObj.bonus != null ? Number(skillObj.bonus) : Number(skillObj.total);
    const ctx = { kind: "skill", attr: skillObj.attr, skillId: skillObj.id };
    const condEval = evaluateSmartConditions(prof, ctx);
    const mode = overrideMode || condEval.suggestedMode;

    return executeD20Roll({
      kind: "skill",
      label: `${skillObj.name} (${skillObj.attr})`,
      subtitle: skillObj.isExpertise ? "Especialista" : (skillObj.isProficient ? "Proficiente" : "Teste de Perícia"),
      conditionNote: buildCondNote(condEval),
      bonus: Number.isFinite(bonusVal) ? bonusVal : 0,
      exhaustionPenalty: condEval.exhaustionPenalty,
      mode,
      quickActions: [
        { label: "▲ Vant.", onClick: () => rollSkillQuick(prof, skillObj, "adv") },
        { label: "▼ Desv.", onClick: () => rollSkillQuick(prof, skillObj, "dis") }
      ]
    });
  }

  function rollInitiativeQuick(prof, initBonus, overrideMode) {
    if (!prof) return null;
    const condEval = evaluateSmartConditions(prof, { kind: "initiative", attr: "DES" });
    const mode = overrideMode || condEval.suggestedMode;

    return executeD20Roll({
      kind: "initiative",
      label: "Iniciativa",
      subtitle: "Ordem de combate",
      conditionNote: buildCondNote(condEval),
      bonus: Number(initBonus) || 0,
      exhaustionPenalty: condEval.exhaustionPenalty,
      mode,
      quickActions: [
        { label: "▲ Vant.", onClick: () => rollInitiativeQuick(prof, initBonus, "adv") },
        { label: "▼ Desv.", onClick: () => rollInitiativeQuick(prof, initBonus, "dis") }
      ]
    });
  }

  function rollWeaponAttackQuick(prof, atkObj, overrideMode) {
    if (!prof || !atkObj) return null;
    const condEval = evaluateSmartConditions(prof, { kind: "attack", isRanged: Boolean(atkObj.isRanged) });
    const mode = overrideMode || condEval.suggestedMode;
    const dmgFormula = String(atkObj.damage || "1d4").trim();
    const dmgType = String(atkObj.damageType || "cortante").trim();

    const rollDmg = (isCritDmg) => {
      executeFormulaRoll(dmgFormula, {
        kind: "damage",
        label: isCritDmg ? `Dano Crítico — ${atkObj.name}` : `Dano — ${atkObj.name}`,
        doubleDice: Boolean(isCritDmg),
        damageType: dmgType,
        quickActions: [
          { label: `Novo Ataque`, onClick: () => rollWeaponAttackQuick(prof, atkObj) }
        ]
      });
    };

    const entry = executeD20Roll({
      kind: "attack",
      label: `Ataque — ${atkObj.name}`,
      subtitle: atkObj.mastery ? `Maestria: ${atkObj.mastery}` : (atkObj.notProficient ? "Sem proficiência" : `${dmgFormula} ${dmgType}`),
      conditionNote: buildCondNote(condEval),
      bonus: Number(atkObj.attackBonus) || 0,
      exhaustionPenalty: condEval.exhaustionPenalty,
      mode,
      critMin: Number(atkObj.critMin) || 20,
      damageType: dmgType,
      silentToast: true
    });

    // Anexa ações rápidas de 1 clique conforme acerto normal ou crítico
    entry.quickActions = [];
    if (entry.isCrit) {
      entry.quickActions.push({ label: `Dano Crítico 2× (${dmgFormula})`, cls: "btn-gold", onClick: () => rollDmg(true) });
      const dice = getDice();
      if (dice && typeof dice.openBrutalCritModal === "function") {
        entry.quickActions.push({
          label: "Crítico Brutal",
          cls: "btn-wax",
          onClick: () => dice.openBrutalCritModal(dmgType, atkObj.name)
        });
      }
    } else {
      entry.quickActions.push({ label: `Rolar Dano (${dmgFormula})`, cls: "btn-gold", onClick: () => rollDmg(false) });
    }
    entry.quickActions.push({ label: "▲ Vant.", onClick: () => rollWeaponAttackQuick(prof, atkObj, "adv") });
    entry.quickActions.push({ label: "▼ Desv.", onClick: () => rollWeaponAttackQuick(prof, atkObj, "dis") });

    playSfx(entry.isCrit ? "crit" : (entry.isFumble ? "jam" : "dice"));
    showFloatingRollResult(entry);
    return entry;
  }

  function rollSpellQuick(prof, spellDef, castCtx, overrideMode) {
    if (!prof || !spellDef) return null;
    const ctx = castCtx || {};
    const spellName = spellDef.n || spellDef.name || "Magia";
    const spellAtk = Number(ctx.spellAtk) || 0;
    const spellDC = Number(ctx.spellDC) || 10;
    const spellMod = Number(ctx.spellMod) || 0;
    const charLevel = getCharTotalLevel(prof);

    const analysis = analyzeSpellRollability(spellDef, { charLevel, spellMod, spellAtk });
    if (!analysis.isRollable) {
      toast(`<strong>${esc(spellName)}</strong> é uma magia de efeito/utilidade e não requer rolagem de dados.`);
      return null;
    }

    // 1. Magia com Jogada de Ataque Mágico
    if (analysis.hasAttack) {
      const condEval = evaluateSmartConditions(prof, { kind: "spell_attack" });
      const mode = overrideMode || condEval.suggestedMode;
      const entry = executeD20Roll({
        kind: "spell_attack",
        label: `Ataque Mágico — ${spellName}`,
        subtitle: analysis.damageExpr ? `${analysis.damageExpr} ${analysis.damageType}` : `CD ${spellDC}`,
        conditionNote: buildCondNote(condEval),
        bonus: spellAtk,
        exhaustionPenalty: condEval.exhaustionPenalty,
        mode,
        damageType: analysis.damageType || "energia",
        silentToast: true
      });

      entry.quickActions = [];
      if (analysis.damageExpr) {
        if (entry.isCrit) {
          entry.quickActions.push({
            label: `Dano Crítico 2× (${analysis.damageExpr})`,
            cls: "btn-gold",
            onClick: () => executeFormulaRoll(analysis.damageExpr, {
              kind: "spell_damage",
              label: `Dano Crítico — ${spellName}`,
              doubleDice: true,
              damageType: analysis.damageType
            })
          });
        } else {
          entry.quickActions.push({
            label: `Rolar Dano (${analysis.damageExpr})`,
            cls: "btn-gold",
            onClick: () => executeFormulaRoll(analysis.damageExpr, {
              kind: "spell_damage",
              label: `Dano — ${spellName}`,
              damageType: analysis.damageType
            })
          });
        }
      }
      entry.quickActions.push({ label: "▲ Vant.", onClick: () => rollSpellQuick(prof, spellDef, castCtx, "adv") });
      entry.quickActions.push({ label: "▼ Desv.", onClick: () => rollSpellQuick(prof, spellDef, castCtx, "dis") });

      playSfx(entry.isCrit ? "crit" : (entry.isFumble ? "jam" : "dice"));
      showFloatingRollResult(entry);
      return entry;
    }

    // 2. Magia de Dano (Salvaguarda ou Acerto Automático)
    if (analysis.damageExpr) {
      return executeFormulaRoll(analysis.damageExpr, {
        kind: "spell_damage",
        label: `Dano — ${spellName}`,
        subtitle: analysis.save ? `Alvo: TR de ${analysis.save} CD ${spellDC}` : "",
        damageType: analysis.damageType,
        quickActions: [
          { label: `Rolar Novamente`, onClick: () => rollSpellQuick(prof, spellDef, castCtx) }
        ]
      });
    }

    // 3. Magia de Cura
    if (analysis.healExpr) {
      return executeFormulaRoll(analysis.healExpr, {
        kind: "spell_heal",
        label: `Cura — ${spellName}`,
        subtitle: "Pontos de Vida restaurados",
        damageType: "cura",
        quickActions: [
          { label: `Rolar Novamente`, onClick: () => rollSpellQuick(prof, spellDef, castCtx) }
        ]
      });
    }

    return null;
  }

  function rollFeatureQuick(prof, featObj) {
    if (!featObj) return null;
    const analysis = analyzeFeatureRollability(featObj);
    if (!analysis.isRollable) {
      toast(`<strong>${esc(featObj.name || "Habilidade")}</strong> não possui dados para rolar.`);
      return null;
    }
    const extraActions = analysis.allFormulas.slice(1, 3).map((expr) => ({
      label: `Rolar ${expr}`,
      onClick: () => executeFormulaRoll(expr, { kind: "feature", label: featObj.name || "Habilidade" })
    }));
    return executeFormulaRoll(analysis.primaryFormula, {
      kind: "feature",
      label: featObj.name || "Habilidade",
      quickActions: extraActions
    });
  }

  /* --------------------------------------------------------------------------
     4. MODAL DE CONCENTRAÇÃO INTELIGENTE (AO SOFRER DANO MANTENDO MAGIA)
     -------------------------------------------------------------------------- */
  function openConcentrationCheckModal(prof, damage, opts) {
    const sh = getShell();
    const st = getStore();
    const sheet = getSheet();
    if (!sh || !prof || !prof.spells || !prof.spells.concentration) return;

    const o = opts || {};
    const spellName = String(prof.spells.concentration);
    const dc = computeConcentrationDC(damage);
    const snapFn = sheet && (sheet.buildSheetSnapshot || sheet.getSheetSnapshot);
    const snap = typeof snapFn === "function" ? snapFn(prof) : null;
    const conSaveBonus = snap && snap.saves && snap.saves.CON ? Number(snap.saves.CON.bonus) || 0 : 0;
    const condEval = evaluateSmartConditions(prof, { kind: "concentration", attr: "CON" });
    let lastRoll = null;

    const applyOutcome = (kept) => {
      if (!kept && prof.spells) {
        prof.spells.concentration = null;
        if (st && typeof st.save === "function") st.save("concentration:broken");
        if (st && typeof st.emit === "function") st.emit("spells:changed", { profileId: prof.id });
        playSfx("jam");
        toast(`Concentração em <strong>${esc(spellName)}</strong> perdida.`, 3800);
      } else {
        playSfx("focus");
        toast(`Concentração em <strong>${esc(spellName)}</strong> mantida!`, 3200);
      }
      if (typeof o.onResolve === "function") o.onResolve(kept);
      sh.closeDialog();
      if (typeof sh.renderAll === "function") sh.renderAll();
    };

    const renderBody = (body) => {
      if (!body) return;
      const modeLbl = condEval.suggestedMode === "adv" ? " · Vantagem" : (condEval.suggestedMode === "dis" ? " · Desvantagem" : "");
      body.innerHTML = `
        <div class="no-glossary" style="display:flex; flex-direction:column; gap:0.62rem;">
          <div class="parchment-box" style="border-color:var(--la-wax);">
            <div class="box-header" style="margin-bottom:0.25rem;">
              <strong>Teste de Concentração</strong>
              <span class="badge badge-wax">CD ${dc}</span>
            </div>
            <p style="font-size:0.84rem; margin:0.15rem 0 0;">
              Você sofreu <strong>${Math.abs(Number(damage) || 0)} de dano</strong> mantendo <strong>${esc(spellName)}</strong>.
              Salvaguarda de <strong>Constituição (${fmtMod(conSaveBonus + condEval.exhaustionPenalty)}${modeLbl})</strong> contra <strong>CD ${dc}</strong>.
            </p>
          </div>

          ${renderConditionHintsHtml(condEval)}

          ${lastRoll ? `
            <div class="la-roll-result-card ${lastRoll.passed ? "is-pass" : "is-fail"}">
              <div class="la-roll-result-big">${lastRoll.total}</div>
              <div>
                <strong>${lastRoll.passed ? "Concentração Mantida!" : "Concentração Quebrada!"}</strong>
                <div class="muted-note" style="font-size:0.78rem;">${esc(lastRoll.breakdown)} vs CD ${dc}</div>
              </div>
            </div>` : ""}

          <div class="parchment-box">
            <div class="inline-controls wrap" style="justify-content:space-between; gap:0.45rem;">
              <button type="button" id="btn-cc-roll" class="btn btn-gold btn-sm">Rolar TR de CON (${fmtMod(conSaveBonus + condEval.exhaustionPenalty)})</button>
              <div class="inline-controls" style="gap:0.35rem;">
                <button type="button" id="btn-cc-fail" class="btn btn-wax btn-sm">Perdi Concentração</button>
                <button type="button" id="btn-cc-pass" class="btn btn-emerald btn-sm">Mantive Concentração</button>
              </div>
            </div>
          </div>
        </div>`;

      const rollBtn = body.querySelector("#btn-cc-roll");
      if (rollBtn) {
        rollBtn.onclick = () => {
          lastRoll = executeD20Roll({
            kind: "concentration",
            label: `Concentração — ${spellName}`,
            bonus: conSaveBonus,
            exhaustionPenalty: condEval.exhaustionPenalty,
            mode: condEval.suggestedMode,
            dc,
            silentToast: true
          });
          playSfx(lastRoll.passed ? "focus" : "jam");
          renderBody(body);
          if (!lastRoll.passed) {
            if (prof.spells) prof.spells.concentration = null;
            if (st && typeof st.save === "function") st.save("concentration:failed-roll");
            if (st && typeof st.emit === "function") st.emit("spells:changed", { profileId: prof.id });
            if (typeof sh.renderAll === "function") sh.renderAll();
          }
        };
      }
      const bPass = body.querySelector("#btn-cc-pass");
      if (bPass) bPass.onclick = () => applyOutcome(true);
      const bFail = body.querySelector("#btn-cc-fail");
      if (bFail) bFail.onclick = () => applyOutcome(false);
    };

    const body = sh.openDialog("Concentração Inteligente", "", "modal-md");
    renderBody(body);
  }

  /* --------------------------------------------------------------------------
     5. HISTÓRICO DE ROLAGENS DA SESSÃO
     -------------------------------------------------------------------------- */
  function openPlayerRollHistoryModal() {
    const sh = getShell();
    if (!sh) return;
    const html = `
      <div class="no-glossary" style="display:flex; flex-direction:column; gap:0.5rem;">
        <div class="inline-controls" style="justify-content:space-between;">
          <span class="muted-note" style="font-size:0.8rem;">Últimas ${playerRollHistory.length} rolagens opcionais desta sessão</span>
          ${playerRollHistory.length ? `<button type="button" id="btn-prh-clear" class="btn btn-ink btn-sm">Limpar</button>` : ""}
        </div>
        ${playerRollHistory.length ? playerRollHistory.map((e) => `
          <div class="la-clk-row">
            <div>
              <strong>${esc(e.label)}</strong>
              <div class="muted-note" style="font-size:0.74rem;">${esc(e.time)} • ${esc(e.breakdown)}</div>
            </div>
            <span class="badge ${e.isCrit ? "badge-gold" : (e.isFumble ? "badge-wax" : "badge-ink")}" style="font-size:0.9rem;">${esc(e.total)}</span>
          </div>
        `).join("") : `<p class="muted-note">Nenhuma rolagem realizada nesta sessão ainda.</p>`}
      </div>`;
    const body = sh.openDialog("Histórico de Rolagens", html, "modal-md");
    const clr = body && body.querySelector("#btn-prh-clear");
    if (clr) {
      clr.onclick = () => {
        playerRollHistory.length = 0;
        openPlayerRollHistoryModal();
      };
    }
  }

  const api = {
    computeConcentrationDC,
    extractDiceExpressions,
    scaleCantripFormula,
    analyzeSpellRollability,
    analyzeFeatureRollability,
    evaluateSmartConditions,
    getActiveConditionSummaryBanner,
    executeD20Roll,
    executeFormulaRoll,
    openConcentrationCheckModal,
    // Rolagens inteligentes de 1 clique
    rollAttributeQuick,
    rollSkillQuick,
    rollInitiativeQuick,
    rollWeaponAttackQuick,
    rollSpellQuick,
    rollFeatureQuick,
    // Compatibilidade retroativa (todas disparam rolagem inteligente imediata)
    openAttributeRollModal: rollAttributeQuick,
    openSkillRollModal: rollSkillQuick,
    openInitiativeRollModal: rollInitiativeQuick,
    openWeaponAttackRollModal: rollWeaponAttackQuick,
    openSpellRollModal: rollSpellQuick,
    openFeatureRollModal: rollFeatureQuick,
    openPlayerRollHistoryModal,
    getPlayerRollHistory: () => playerRollHistory.slice()
  };

  if (typeof global !== "undefined") global.LIVRO_ALMA_ROLLS = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
