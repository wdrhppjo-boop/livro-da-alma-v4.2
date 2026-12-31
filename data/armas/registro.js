/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 2, ENTREGA 08: REGISTRADOR & 92 ARMAS BASE
   Arquivo: data/armas/registro.js
   Dependências: Nenhuma (carregado antes de lote-01..17, titulos-escudos,
                 armaduras-leves-medias, armaduras-pesadas e focos-conjuracao)
   Correções consolidadas (v4.2 — Fix B3.7):
     - Catálogo integral das 92 armas do Guia de Xyleff Sualky (Págs. 155–159)
     - Remoção do fallback silencioso para WEAPONS_LIST[0] em `getById(id)`
       (retorna `null` se não existir, impedindo que itens virem Cestus)
     - Aliases normalizados de IDs e nomes (`malho` → `marreta`, `escudo` →
       `escudo_padrao`, busca sem acentos via `findByName` e `resolveItem`)
     - Campos canônicos + aliases sincronizados (`dmg`, `dmgType`, `masteries`,
       `pricePo`, `itemKind`) garantindo estatísticas reais em toda a UI
     - Resolvedor `getCombatStats()` com suporte a Versátil (2 mãos), bônus de
       Material/Obra-Prima, modificações (`GRIMORIO_MODS`) e Graus I–V
   ============================================================================ */

(function (global) {
  "use strict";

  const ID_ALIASES = {
    malho: "marreta",
    escudo: "escudo_padrao",
    escudo_madeira: "escudo_padrao",
    placas: "armadura_placas",
    couro: "armadura_couro",
    acolchoada: "armadura_acolchoada",
    peitoral: "peitoral_aco"
  };

  function norm(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  /* --------------------------------------------------------------------------
     1. CONSTRUTOR AUXILIAR DE ARMA / ITEM EQUIPÁVEL (NORMALIZA TODOS OS CAMPOS)
     -------------------------------------------------------------------------- */
  function defWeapon(cfg) {
    const props = Array.isArray(cfg.properties) ? cfg.properties.slice() : [];
    const joined = props.join(" | ");

    // Extrai dado versátil: "Versátil (1d10)"
    let hasVersatile = false;
    let versatileDie = null;
    const versMatch = joined.match(/Versátil\s*\(([^)]+)\)/i);
    if (versMatch) {
      hasVersatile = true;
      versatileDie = versMatch[1].trim();
    }

    // Extrai distância normal/longa e tipo de munição:
    // "Munição (45/180: Flecha)" ou "Arremesso (6/18)"
    let rangeNormal = null;
    let rangeLong = null;
    let ammoType = null;
    const ammoMatch = joined.match(/Munição\s*\(\s*([\d.,]+)\s*\/\s*([\d.,]+)\s*:\s*([^)]+)\)/i);
    if (ammoMatch) {
      rangeNormal = parseFloat(ammoMatch[1].replace(",", "."));
      rangeLong = parseFloat(ammoMatch[2].replace(",", "."));
      ammoType = ammoMatch[3].trim();
    } else {
      const throwMatch = joined.match(/Arremesso\s*\(\s*([\d.,]+)(?:\s*\/\s*([\d.,]+))?\s*\)/i);
      if (throwMatch) {
        rangeNormal = parseFloat(throwMatch[1].replace(",", "."));
        rangeLong = throwMatch[2] ? parseFloat(throwMatch[2].replace(",", ".")) : rangeNormal;
      }
    }

    // Extrai capacidade de Recarga: "Recarga (12)" ou "Recarga" (= 1)
    let hasReload = false;
    let reloadCapacity = null;
    const reloadMatch = joined.match(/Recarga(?:\s*\((\d+)\))?/i);
    if (reloadMatch) {
      hasReload = true;
      reloadCapacity = reloadMatch[1] ? parseInt(reloadMatch[1], 10) : 1;
    }

    const hasProp = (regex) => props.some((p) => regex.test(p));

    const isRanged = cfg.combatMode === "Distância";
    const isMelee = !isRanged;
    const hasAcuidade = hasProp(/^Acuidade$/i);
    const hasTensao = hasProp(/^Tensão$/i);
    const hasAlcance = hasProp(/^Alcance$/i);
    const isHeavy = hasProp(/^Pesada$/i);
    const isLight = hasProp(/^Leve$/i);
    const isTwoHanded = hasProp(/^Duas Mãos$/i);
    const isDuplo = hasProp(/^Dupl[oa]$/i);
    const isColossal = hasProp(/^Colossal$/i);
    const isFlexible = hasProp(/^Flexível$/i);
    const isCorporal = hasProp(/^Corporal$/i);
    const hasAmmo = hasProp(/^Munição/i);
    const hasThrown = hasProp(/^Arremesso/i);
    const hasIgnition = hasProp(/^Ignição$/i);
    const hasRajada = hasProp(/^Rajada$/i);
    const hasEmperrado = hasProp(/^Emperrado$/i) || hasRajada;
    const hasQuebraGuarda = hasProp(/^Quebra-Guarda$/i);
    const hasPuxao = hasProp(/^Puxão$/i);
    const hasRetorno = hasProp(/^Retorno$/i);
    const hasMontaria = hasProp(/^Montaria$/i);
    const hasCoberturaMassiva = hasProp(/^Cobertura Massiva$/i);
    const hasEspecial = hasProp(/^Especial$/i);

    // Atributos nativos de ataque conforme regras do PDF
    let attackAttrs = cfg.attackAttrs;
    if (!attackAttrs) {
      if (isRanged) {
        attackAttrs = (hasTensao || hasAcuidade) ? ["FOR", "DES"] : ["DES"];
      } else {
        attackAttrs = hasAcuidade ? ["FOR", "DES"] : ["FOR"];
      }
    }

    const dcAttrs = cfg.dcAttrs || (attackAttrs.length > 1 ? attackAttrs.slice() : [attackAttrs[0], "CON"]);
    const evoAttrs = cfg.evoAttrs || Array.from(new Set([...attackAttrs, "CON"]));
    const dmgTypes = Array.isArray(cfg.damageTypes) ? cfg.damageTypes.slice() : [cfg.damageType || "Cortante"];
    const baseMastery = cfg.baseMastery || null;
    const costPo = Number(cfg.costPo) || 1;
    const itemKind = cfg.itemKind || (
      cfg.group === "Armaduras" ? "armor" :
      cfg.group === "Escudos" ? "shield" :
      cfg.group === "Focos" ? "focus" : "weapon"
    );

    return {
      id: cfg.id,
      name: cfg.name,
      group: cfg.group,                  // Corporais, Sutis, Espadas, Colossais, Haste, Outras, Distância, Fogo, Escudos, Armaduras, Focos
      itemKind,
      proficiency: cfg.proficiency,      // Simples | Marcial | Arma de Fogo | Escudo | Armadura ...
      combatMode: cfg.combatMode,        // Corpo a Corpo | Distância
      spriteType: cfg.spriteType || "sword",

      // Campos canônicos + aliases sincronizados (Fix B3.7)
      damageDie: cfg.damageDie,          // ex.: "1d8", "2d6", "1", "Desarmado", "Especial"
      dmg: cfg.damageDie,
      damageType: dmgTypes[0],
      dmgType: dmgTypes[0],
      damageTypes: dmgTypes,
      properties: props,
      baseMastery,
      masteries: baseMastery ? [baseMastery] : [],
      weightKg: Number(cfg.weightKg) || 0,
      costPo,
      pricePo: costPo,
      defaultMaterial: cfg.defaultMaterial || "ferro",

      // Flags pré-calculadas para os motores
      reach: isMelee ? (hasAlcance ? 3 : 1.5) : 1.5,
      rangeNormal,
      rangeLong,
      ammoType,
      hasVersatile,
      versatileDie,
      hasReload,
      reloadCapacity,
      isRanged,
      isMelee,
      hasAcuidade,
      hasTensao,
      hasAlcance,
      isHeavy,
      isLight,
      isTwoHanded,
      isDuplo,
      isColossal,
      isFlexible,
      isCorporal,
      hasAmmo,
      hasThrown,
      hasIgnition,
      hasEmperrado,
      hasRajada,
      hasQuebraGuarda,
      hasPuxao,
      hasRetorno,
      hasMontaria,
      hasCoberturaMassiva,
      hasEspecial,

      attackAttrs,
      dcAttrs,
      evoAttrs,

      // Dados de Evolução (preenchidos pelos lotes lote-01.js .. lote-17.js e expansões defensivas)
      hasEvolution: false,
      lotName: null,
      flavor: cfg.flavor || "",
      desc: cfg.desc || "",
      source: cfg.source || null,
      rarity: cfg.rarity || null,
      grau: cfg.grau != null ? cfg.grau : null,
      graus: null
    };
  }

  /* --------------------------------------------------------------------------
     2. CATÁLOGO COMPLETO DAS 92 ARMAS DO PDF (Páginas 155–159)
     -------------------------------------------------------------------------- */
  const WEAPONS_LIST = [
    /* ==================== 1. ARMAS CORPORAIS (8) — Pág. 155 ==================== */
    defWeapon({
      id: "cestus", name: "Cestus", group: "Corporais", proficiency: "Simples", combatMode: "Corpo a Corpo",
      spriteType: "fist", damageDie: "Desarmado", damageTypes: ["Concussão"],
      properties: ["Leve", "Corporal"], baseMastery: "Ágil", weightKg: 0.5, costPo: 10, defaultMaterial: "couro_escamas_c"
    }),
    defWeapon({
      id: "katar", name: "Katar", group: "Corporais", proficiency: "Simples", combatMode: "Corpo a Corpo",
      spriteType: "katar", damageDie: "Desarmado", damageTypes: ["Perfurante"],
      properties: ["Leve", "Corporal"], baseMastery: "Afligir", weightKg: 0.5, costPo: 10, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "bagh_nakh", name: "Bagh Nakh", group: "Corporais", proficiency: "Simples", combatMode: "Corpo a Corpo",
      spriteType: "claw", damageDie: "Desarmado", damageTypes: ["Cortante"],
      properties: ["Leve", "Corporal"], baseMastery: "Drenar", weightKg: 0.5, costPo: 10, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "tonfa", name: "Tonfa", group: "Corporais", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "tonfa", damageDie: "Desarmado", damageTypes: ["Concussão"],
      properties: ["Leve", "Corporal", "Acuidade"], baseMastery: "Aparar", weightKg: 1, costPo: 20, defaultMaterial: "carvalho"
    }),
    defWeapon({
      id: "tekko_kagi", name: "Tekko-kagi", group: "Corporais", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "claw", damageDie: "Desarmado", damageTypes: ["Cortante"],
      properties: ["Leve", "Corporal", "Acuidade"], baseMastery: "Desarmar", weightKg: 1, costPo: 20, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "lu_jiao_dao", name: "Lu Jiao Dao", group: "Corporais", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "crescent", damageDie: "Desarmado", damageTypes: ["Cortante"],
      properties: ["Leve", "Corporal", "Acuidade"], baseMastery: "Ágil", weightKg: 1, costPo: 20, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "nunchaku", name: "Nunchaku", group: "Corporais", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "nunchaku", damageDie: "Desarmado", damageTypes: ["Concussão"],
      properties: ["Leve", "Corporal", "Acuidade", "Flexível"], baseMastery: "Drenar", weightKg: 1, costPo: 20, defaultMaterial: "carvalho"
    }),
    defWeapon({
      id: "sansetsukon", name: "Sansetsukon", group: "Corporais", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "nunchaku", damageDie: "Desarmado", damageTypes: ["Concussão"],
      properties: ["Corporal", "Acuidade", "Duplo", "Duas Mãos", "Flexível"], baseMastery: "Desarmar", weightKg: 1, costPo: 40, defaultMaterial: "carvalho"
    }),

    /* ==================== 2. ARMAS SUTIS (9) — Pág. 155 ==================== */
    defWeapon({
      id: "agulha", name: "Agulha", group: "Sutis", proficiency: "Simples", combatMode: "Corpo a Corpo",
      spriteType: "needle", damageDie: "1", damageTypes: ["Perfurante"],
      properties: ["Leve", "Acuidade", "Arremesso (6/6)"], baseMastery: "Forma", weightKg: 0.05, costPo: 1, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "jitte", name: "Jitte", group: "Sutis", proficiency: "Simples", combatMode: "Corpo a Corpo",
      spriteType: "sai", damageDie: "1d4", damageTypes: ["Concussão"],
      properties: ["Leve", "Acuidade"], baseMastery: "Desarmar", weightKg: 0.5, costPo: 25, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "adaga", name: "Adaga", group: "Sutis", proficiency: "Simples", combatMode: "Corpo a Corpo",
      spriteType: "dagger", damageDie: "1d4", damageTypes: ["Perfurante"],
      properties: ["Leve", "Acuidade", "Arremesso (6/18)"], baseMastery: "Ágil", weightKg: 0.5, costPo: 30, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "kunai", name: "Kunai", group: "Sutis", proficiency: "Simples", combatMode: "Corpo a Corpo",
      spriteType: "kunai", damageDie: "1d4", damageTypes: ["Perfurante"],
      properties: ["Leve", "Acuidade", "Arremesso (6/18)"], baseMastery: "Lentidão", weightKg: 0.5, costPo: 20, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "punhal", name: "Punhal", group: "Sutis", proficiency: "Simples", combatMode: "Corpo a Corpo",
      spriteType: "dagger", damageDie: "1d4", damageTypes: ["Perfurante"],
      properties: ["Leve", "Acuidade"], baseMastery: "Forma", weightKg: 1, costPo: 25, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "adaga_kris", name: "Adaga Kris", group: "Sutis", proficiency: "Simples", combatMode: "Corpo a Corpo",
      spriteType: "kris", damageDie: "1d4", damageTypes: ["Perfurante"],
      properties: ["Leve", "Acuidade"], baseMastery: "Sangramento", weightKg: 1, costPo: 25, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "sai", name: "Sai", group: "Sutis", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "sai", damageDie: "1d4", damageTypes: ["Perfurante"],
      properties: ["Leve", "Acuidade"], baseMastery: "Aparar", weightKg: 0.5, costPo: 25, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "hunga_munga", name: "Hunga-munga", group: "Sutis", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "throwing_blade", damageDie: "1d4", damageTypes: ["Perfurante", "Cortante"],
      properties: ["Leve", "Acuidade", "Quebra-Guarda", "Arremesso (6/18)"], baseMastery: "Aparar", weightKg: 1, costPo: 35, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "kpinga", name: "Kpinga", group: "Sutis", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "throwing_blade", damageDie: "1d4", damageTypes: ["Perfurante"],
      properties: ["Leve", "Acuidade", "Quebra-Guarda", "Arremesso (6/18)"], baseMastery: "Desarmar", weightKg: 1, costPo: 30, defaultMaterial: "ferro"
    }),

    /* ==================== 3. ESPADAS (14) — Pág. 156 ==================== */
    defWeapon({
      id: "urumi", name: "Urumi", group: "Espadas", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "whip_sword", damageDie: "1d4", damageTypes: ["Cortante"],
      properties: ["Leve", "Acuidade", "Alcance", "Flexível"], baseMastery: "Sangramento", weightKg: 0.5, costPo: 35, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "espada_curta", name: "Espada Curta", group: "Espadas", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "shortsword", damageDie: "1d6", damageTypes: ["Perfurante"],
      properties: ["Acuidade", "Leve"], baseMastery: "Afligir", weightKg: 1, costPo: 40, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "cimitarra", name: "Cimitarra", group: "Espadas", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "scimitar", damageDie: "1d6", damageTypes: ["Cortante"],
      properties: ["Acuidade", "Leve"], baseMastery: "Ágil", weightKg: 1, costPo: 40, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "kopesh", name: "Kopesh", group: "Espadas", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "khopesh", damageDie: "1d6", damageTypes: ["Cortante"],
      properties: ["Leve", "Acuidade", "Quebra-Guarda"], baseMastery: "Drenar", weightKg: 2, costPo: 45, defaultMaterial: "bronze"
    }),
    defWeapon({
      id: "espada_gancho", name: "Espada Gancho", group: "Espadas", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "hooksword", damageDie: "1d6", damageTypes: ["Cortante"],
      properties: ["Leve", "Acuidade", "Quebra-Guarda"], baseMastery: "Desarmar", weightKg: 2, costPo: 40, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "lamina_gemea", name: "Lâmina Gêmea", group: "Espadas", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "twinblade", damageDie: "1d6", damageTypes: ["Cortante"],
      properties: ["Duas Mãos", "Acuidade", "Duplo"], baseMastery: "Ágil", weightKg: 2, costPo: 80, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "falchion", name: "Falchion", group: "Espadas", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "scimitar", damageDie: "1d8", damageTypes: ["Cortante"],
      properties: ["Acuidade"], baseMastery: "Garantido", weightKg: 1, costPo: 50, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "rapieira", name: "Rapieira", group: "Espadas", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "rapier", damageDie: "1d8", damageTypes: ["Perfurante"],
      properties: ["Acuidade"], baseMastery: "Afligir", weightKg: 1, costPo: 50, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "estoc", name: "Estoc", group: "Espadas", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "rapier", damageDie: "1d8", damageTypes: ["Perfurante"],
      properties: ["Acuidade"], baseMastery: "Drenar", weightKg: 1, costPo: 50, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "espada_longa", name: "Espada Longa", group: "Espadas", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "longsword", damageDie: "1d8", damageTypes: ["Cortante"],
      properties: ["Versátil (1d10)"], baseMastery: "Drenar", weightKg: 2, costPo: 50, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "flamberge", name: "Flamberge", group: "Espadas", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "flamberge", damageDie: "1d8", damageTypes: ["Cortante"],
      properties: ["Versátil (1d10)"], baseMastery: "Sangramento", weightKg: 2, costPo: 50, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "espada_bastarda", name: "Espada Bastarda", group: "Espadas", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "longsword", damageDie: "1d8", damageTypes: ["Cortante"],
      properties: ["Versátil (1d10)"], baseMastery: "Garantido", weightKg: 1, costPo: 50, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "katana", name: "Katana", group: "Espadas", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "katana", damageDie: "1d8", damageTypes: ["Cortante"],
      properties: ["Acuidade", "Versátil (1d10)"], baseMastery: "Afligir", weightKg: 1, costPo: 60, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "espada_grande", name: "Espada Grande", group: "Espadas", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "greatsword", damageDie: "2d6", damageTypes: ["Cortante"],
      properties: ["Pesada", "Duas Mãos"], baseMastery: "Garantido", weightKg: 3, costPo: 55, defaultMaterial: "ferro"
    }),

    /* ==================== 4. ARMAS COLOSSAIS (7) — Pág. 156 ==================== */
    defWeapon({
      id: "clava_colossal", name: "Clava Colossal", group: "Colossais", proficiency: "Simples", combatMode: "Corpo a Corpo",
      spriteType: "colossal_club", damageDie: "1d12", damageTypes: ["Concussão"],
      properties: ["Pesada", "Duas Mãos", "Alcance", "Colossal", "Cobertura Massiva"], baseMastery: "Derrubar", weightKg: 30, costPo: 85, defaultMaterial: "carvalho"
    }),
    defWeapon({
      id: "espada_colossal", name: "Espada Colossal", group: "Colossais", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "colossal_sword", damageDie: "1d12", damageTypes: ["Cortante"],
      properties: ["Pesada", "Duas Mãos", "Alcance", "Colossal", "Cobertura Massiva"], baseMastery: "Trespassar", weightKg: 30, costPo: 85, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "machado_colossal", name: "Machado Colossal", group: "Colossais", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "colossal_axe", damageDie: "1d12", damageTypes: ["Cortante"],
      properties: ["Pesada", "Duas Mãos", "Alcance", "Colossal", "Cobertura Massiva"], baseMastery: "Crítico", weightKg: 30, costPo: 85, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "martelo_colossal", name: "Martelo Colossal", group: "Colossais", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "colossal_hammer", damageDie: "1d12", damageTypes: ["Concussão"],
      properties: ["Pesada", "Duas Mãos", "Alcance", "Colossal", "Cobertura Massiva"], baseMastery: "Drenar", weightKg: 30, costPo: 85, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "shuriken_gigante", name: "Shuriken Gigante", group: "Colossais", proficiency: "Marcial", combatMode: "Distância",
      spriteType: "giant_shuriken", damageDie: "1d12", damageTypes: ["Cortante"],
      properties: ["Acuidade", "Retorno", "Arremesso (9/24)", "Colossal", "Pesada"], baseMastery: "Trespassar", weightKg: 10, costPo: 75, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "arco_colossal", name: "Arco Colossal", group: "Colossais", proficiency: "Marcial", combatMode: "Distância",
      spriteType: "colossal_bow", damageDie: "1d12", damageTypes: ["Perfurante"],
      properties: ["Munição (30/120: Flecha)", "Pesada", "Duas Mãos", "Colossal", "Tensão"], baseMastery: "Trespassar", weightKg: 30, costPo: 80, defaultMaterial: "carvalho"
    }),
    defWeapon({
      id: "besta_colossal", name: "Besta Colossal", group: "Colossais", proficiency: "Marcial", combatMode: "Distância",
      spriteType: "colossal_crossbow", damageDie: "1d12", damageTypes: ["Perfurante"],
      properties: ["Munição (30/120: Flecha)", "Recarga", "Pesada", "Duas Mãos", "Colossal", "Tensão"], baseMastery: "Empurrar", weightKg: 30, costPo: 80, defaultMaterial: "carvalho"
    }),

    /* ==================== 5. ARMAS DE HASTE (7) — Pág. 157 ==================== */
    defWeapon({
      id: "azagaia", name: "Azagaia", group: "Haste", proficiency: "Simples", combatMode: "Corpo a Corpo",
      spriteType: "spear", damageDie: "1d6", damageTypes: ["Perfurante"],
      properties: ["Arremesso (9/36)"], baseMastery: "Lentidão", weightKg: 1, costPo: 35, defaultMaterial: "carvalho"
    }),
    defWeapon({
      id: "lanca", name: "Lança", group: "Haste", proficiency: "Simples", combatMode: "Corpo a Corpo",
      spriteType: "spear", damageDie: "1d6", damageTypes: ["Perfurante"],
      properties: ["Arremesso (6/18)", "Versátil (1d8)"], baseMastery: "Drenar", weightKg: 1.5, costPo: 40, defaultMaterial: "carvalho"
    }),
    defWeapon({
      id: "tridente", name: "Tridente", group: "Haste", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "trident", damageDie: "1d8", damageTypes: ["Perfurante"],
      properties: ["Arremesso (6/18)", "Versátil (1d10)"], baseMastery: "Derrubar", weightKg: 2, costPo: 55, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "glaive", name: "Glaive", group: "Haste", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "glaive", damageDie: "1d10", damageTypes: ["Cortante"],
      properties: ["Pesada", "Alcance", "Duas Mãos"], baseMastery: "Garantido", weightKg: 3, costPo: 50, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "alabarda", name: "Alabarda", group: "Haste", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "halberd", damageDie: "1d10", damageTypes: ["Cortante"],
      properties: ["Pesada", "Alcance", "Duas Mãos"], baseMastery: "Trespassar", weightKg: 3, costPo: 50, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "lanca_montaria", name: "Lança de Montaria", group: "Haste", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "lance", damageDie: "1d10", damageTypes: ["Perfurante"],
      properties: ["Pesada", "Alcance", "Duas Mãos", "Montaria"], baseMastery: "Derrubar", weightKg: 3, costPo: 55, defaultMaterial: "carvalho"
    }),
    defWeapon({
      id: "lanca_longa", name: "Lança Longa", group: "Haste", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "pike", damageDie: "1d10", damageTypes: ["Perfurante"],
      properties: ["Pesada", "Alcance", "Duas Mãos"], baseMastery: "Empurrar", weightKg: 3, costPo: 50, defaultMaterial: "carvalho"
    }),

    /* ==================== 6. OUTRAS ARMAS (23) — Pág. 157 ==================== */
    defWeapon({
      id: "clava", name: "Clava", group: "Outras", proficiency: "Simples", combatMode: "Corpo a Corpo",
      spriteType: "club", damageDie: "1d4", damageTypes: ["Concussão"],
      properties: ["Leve"], baseMastery: "Lentidão", weightKg: 1, costPo: 15, defaultMaterial: "carvalho"
    }),
    defWeapon({
      id: "foice_curta", name: "Foice Curta", group: "Outras", proficiency: "Simples", combatMode: "Corpo a Corpo",
      spriteType: "sickle", damageDie: "1d4", damageTypes: ["Cortante"],
      properties: ["Leve"], baseMastery: "Ágil", weightKg: 1, costPo: 15, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "martelo_leve", name: "Martelo Leve", group: "Outras", proficiency: "Simples", combatMode: "Corpo a Corpo",
      spriteType: "hammer", damageDie: "1d4", damageTypes: ["Concussão"],
      properties: ["Leve", "Arremesso (6/18)"], baseMastery: "Ágil", weightKg: 1, costPo: 20, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "maca", name: "Maça", group: "Outras", proficiency: "Simples", combatMode: "Corpo a Corpo",
      spriteType: "mace", damageDie: "1d6", damageTypes: ["Concussão"],
      properties: [], baseMastery: "Drenar", weightKg: 2, costPo: 25, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "bordao", name: "Bordão", group: "Outras", proficiency: "Simples", combatMode: "Corpo a Corpo",
      spriteType: "staff", damageDie: "1d6", damageTypes: ["Concussão"],
      properties: ["Versátil (1d8)"], baseMastery: "Derrubar", weightKg: 2, costPo: 35, defaultMaterial: "carvalho"
    }),
    defWeapon({
      id: "bastao", name: "Bastão", group: "Outras", proficiency: "Simples", combatMode: "Corpo a Corpo",
      spriteType: "staff", damageDie: "1d6", damageTypes: ["Concussão"],
      properties: ["Duas Mãos", "Duplo", "Acuidade"], baseMastery: "Empurrar", weightKg: 1, costPo: 80, defaultMaterial: "carvalho"
    }),
    defWeapon({
      id: "machadinha", name: "Machadinha", group: "Outras", proficiency: "Simples", combatMode: "Corpo a Corpo",
      spriteType: "axe", damageDie: "1d6", damageTypes: ["Cortante"],
      properties: ["Leve", "Arremesso (6/18)"], baseMastery: "Afligir", weightKg: 1, costPo: 35, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "clava_grande", name: "Clava Grande", group: "Outras", proficiency: "Simples", combatMode: "Corpo a Corpo",
      spriteType: "greatclub", damageDie: "1d8", damageTypes: ["Concussão"],
      properties: ["Duas Mãos"], baseMastery: "Empurrar", weightKg: 4.5, costPo: 30, defaultMaterial: "carvalho"
    }),
    defWeapon({
      id: "chicote", name: "Chicote", group: "Outras", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "whip", damageDie: "1d4", damageTypes: ["Cortante"],
      properties: ["Acuidade", "Alcance", "Puxão", "Flexível"], baseMastery: "Desarmar", weightKg: 1, costPo: 35, defaultMaterial: "couro_escamas_c"
    }),
    defWeapon({
      id: "peso_corrente", name: "Peso com Corrente", group: "Outras", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "chain", damageDie: "1d4", damageTypes: ["Concussão"],
      properties: ["Duas Mãos", "Duplo", "Acuidade", "Alcance", "Flexível"], baseMastery: "Forma", weightKg: 2, costPo: 70, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "kusarigama", name: "Kusarigama", group: "Outras", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "kusarigama", damageDie: "1d4", damageTypes: ["Cortante", "Concussão"],
      properties: ["Duas Mãos", "Duplo", "Acuidade", "Alcance", "Quebra-Guarda", "Puxão", "Flexível"], baseMastery: "Desarmar", weightKg: 2, costPo: 80, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "foice_media", name: "Foice Média", group: "Outras", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "sickle", damageDie: "1d6", damageTypes: ["Cortante"],
      properties: ["Leve", "Acuidade", "Quebra-Guarda"], baseMastery: "Afligir", weightKg: 2, costPo: 45, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "foice_dupla", name: "Foice Dupla", group: "Outras", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "double_scythe", damageDie: "1d6", damageTypes: ["Cortante"],
      properties: ["Pesada", "Duas Mãos", "Acuidade", "Quebra-Guarda", "Duplo"], baseMastery: "Ágil", weightKg: 2, costPo: 90, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "mangual_atroz", name: "Mangual Atroz", group: "Outras", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "double_flail", damageDie: "1d6", damageTypes: ["Concussão"],
      properties: ["Duas Mãos", "Duplo", "Flexível"], baseMastery: "Garantido", weightKg: 4, costPo: 80, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "foice_grande", name: "Foice Grande", group: "Outras", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "scythe", damageDie: "1d8", damageTypes: ["Cortante"],
      properties: ["Duas Mãos", "Pesada", "Acuidade", "Quebra-Guarda"], baseMastery: "Derrubar", weightKg: 2, costPo: 40, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "mangual", name: "Mangual", group: "Outras", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "flail", damageDie: "1d8", damageTypes: ["Concussão"],
      properties: ["Flexível"], baseMastery: "Drenar", weightKg: 1, costPo: 40, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "maca_estrela", name: "Maça-Estrela", group: "Outras", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "morningstar", damageDie: "1d8", damageTypes: ["Perfurante"],
      properties: [], baseMastery: "Drenar", weightKg: 2, costPo: 40, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "machado_batalha", name: "Machado de Batalha", group: "Outras", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "axe", damageDie: "1d8", damageTypes: ["Cortante"],
      properties: ["Versátil (1d10)"], baseMastery: "Derrubar", weightKg: 2, costPo: 50, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "martelo_guerra", name: "Martelo de Guerra", group: "Outras", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "hammer", damageDie: "1d8", damageTypes: ["Concussão"],
      properties: ["Versátil (1d10)"], baseMastery: "Empurrar", weightKg: 2, costPo: 50, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "picareta_guerra", name: "Picareta de Guerra", group: "Outras", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "warpick", damageDie: "1d8", damageTypes: ["Perfurante"],
      properties: ["Versátil (1d10)"], baseMastery: "Drenar", weightKg: 1, costPo: 50, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "kanabo", name: "Kanabo", group: "Outras", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "kanabo", damageDie: "2d6", damageTypes: ["Concussão"],
      properties: ["Pesada", "Duas Mãos"], baseMastery: "Derrubar", weightKg: 5, costPo: 55, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "marreta", name: "Marreta", group: "Outras", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "maul", damageDie: "2d6", damageTypes: ["Concussão"],
      properties: ["Pesada", "Duas Mãos"], baseMastery: "Crítico", weightKg: 5, costPo: 55, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "machado_grande", name: "Machado Grande", group: "Outras", proficiency: "Marcial", combatMode: "Corpo a Corpo",
      spriteType: "greataxe", damageDie: "1d12", damageTypes: ["Cortante"],
      properties: ["Pesada", "Duas Mãos"], baseMastery: "Trespassar", weightKg: 3, costPo: 55, defaultMaterial: "ferro"
    }),

    /* ==================== 7. ARMAS À DISTÂNCIA (19) — Pág. 158 ==================== */
    defWeapon({
      id: "estilingue", name: "Estilingue", group: "Distância", proficiency: "Simples", combatMode: "Distância",
      spriteType: "slingshot", damageDie: "1d4", damageTypes: ["Concussão"],
      properties: ["Munição (9/36: Bala)", "Leve", "Tensão", "Duas Mãos"], baseMastery: "Afligir", weightKg: 0.5, costPo: 15, defaultMaterial: "carvalho"
    }),
    defWeapon({
      id: "dardo", name: "Dardo", group: "Distância", proficiency: "Simples", combatMode: "Distância",
      spriteType: "dart", damageDie: "1d4", damageTypes: ["Perfurante"],
      properties: ["Acuidade", "Arremesso (6/18)"], baseMastery: "Afligir", weightKg: 0.1, costPo: 1, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "funda", name: "Funda", group: "Distância", proficiency: "Simples", combatMode: "Distância",
      spriteType: "sling", damageDie: "1d4", damageTypes: ["Concussão"],
      properties: ["Munição (9/36: Bala)"], baseMastery: "Lentidão", weightKg: 0.1, costPo: 15, defaultMaterial: "couro_escamas_c"
    }),
    defWeapon({
      id: "arpao", name: "Arpão", group: "Distância", proficiency: "Simples", combatMode: "Distância",
      spriteType: "harpoon", damageDie: "1d6", damageTypes: ["Perfurante"],
      properties: ["Puxão", "Arremesso (6/18)"], baseMastery: "Drenar", weightKg: 2, costPo: 35, defaultMaterial: "ferro",
      attackAttrs: ["FOR", "DES"]
    }),
    defWeapon({
      id: "bumerangue", name: "Bumerangue", group: "Distância", proficiency: "Simples", combatMode: "Distância",
      spriteType: "boomerang", damageDie: "1d6", damageTypes: ["Concussão"],
      properties: ["Acuidade", "Arremesso (9/36)", "Retorno"], baseMastery: "Afligir", weightKg: 1, costPo: 50, defaultMaterial: "carvalho"
    }),
    defWeapon({
      id: "arco_curto", name: "Arco Curto", group: "Distância", proficiency: "Simples", combatMode: "Distância",
      spriteType: "bow", damageDie: "1d6", damageTypes: ["Perfurante"],
      properties: ["Munição (24/96: Flecha)", "Duas Mãos"], baseMastery: "Afligir", weightKg: 1, costPo: 25, defaultMaterial: "carvalho"
    }),
    defWeapon({
      id: "besta_leve", name: "Besta Leve", group: "Distância", proficiency: "Simples", combatMode: "Distância",
      spriteType: "crossbow", damageDie: "1d8", damageTypes: ["Perfurante"],
      properties: ["Munição (24/96: Virote)", "Recarga", "Duas Mãos"], baseMastery: "Lentidão", weightKg: 2.5, costPo: 40, defaultMaterial: "carvalho"
    }),
    defWeapon({
      id: "boleadeira", name: "Boleadeira", group: "Distância", proficiency: "Marcial", combatMode: "Distância",
      spriteType: "bolas", damageDie: "Especial", damageTypes: ["Concussão"],
      properties: ["Especial", "Arremesso (9/18)"], baseMastery: null, weightKg: 1, costPo: 10, defaultMaterial: "couro_escamas_c",
      attackAttrs: ["DES", "FOR"]
    }),
    defWeapon({
      id: "rede", name: "Rede", group: "Distância", proficiency: "Marcial", combatMode: "Distância",
      spriteType: "net", damageDie: "Especial", damageTypes: ["Concussão"],
      properties: ["Especial", "Arremesso (1.5/4.5)"], baseMastery: null, weightKg: 1, costPo: 10, defaultMaterial: "couro_escamas_c",
      attackAttrs: ["DES", "FOR"]
    }),
    defWeapon({
      id: "zarabatana", name: "Zarabatana", group: "Distância", proficiency: "Marcial", combatMode: "Distância",
      spriteType: "blowgun", damageDie: "1", damageTypes: ["Perfurante"],
      properties: ["Munição (7.5/30: Agulha)", "Recarga"], baseMastery: "Afligir", weightKg: 0.5, costPo: 1, defaultMaterial: "carvalho"
    }),
    defWeapon({
      id: "shuriken", name: "Shuriken", group: "Distância", proficiency: "Marcial", combatMode: "Distância",
      spriteType: "shuriken", damageDie: "1d4", damageTypes: ["Perfurante"],
      properties: ["Acuidade", "Arremesso (6/18)"], baseMastery: "Drenar", weightKg: 0.1, costPo: 1, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "cartao_metal", name: "Cartão de Metal", group: "Distância", proficiency: "Marcial", combatMode: "Distância",
      spriteType: "card", damageDie: "1d4", damageTypes: ["Cortante"],
      properties: ["Acuidade", "Arremesso (6/18)"], baseMastery: "Sangramento", weightKg: 0.1, costPo: 1, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "besta_mao", name: "Besta de Mão", group: "Distância", proficiency: "Marcial", combatMode: "Distância",
      spriteType: "hand_crossbow", damageDie: "1d6", damageTypes: ["Perfurante"],
      properties: ["Munição (9/36: Virote)", "Leve", "Recarga"], baseMastery: "Afligir", weightKg: 1.5, costPo: 35, defaultMaterial: "carvalho"
    }),
    defWeapon({
      id: "besta_dupla", name: "Besta Dupla", group: "Distância", proficiency: "Marcial", combatMode: "Distância",
      spriteType: "double_crossbow", damageDie: "1d6", damageTypes: ["Perfurante"],
      properties: ["Munição (9/36: Virote)", "Duplo", "Duas Mãos", "Recarga (2)"], baseMastery: "Ágil", weightKg: 1.5, costPo: 70, defaultMaterial: "carvalho"
    }),
    defWeapon({
      id: "besta_repeticao", name: "Besta de Repetição", group: "Distância", proficiency: "Marcial", combatMode: "Distância",
      spriteType: "repeat_crossbow", damageDie: "1d6", damageTypes: ["Perfurante"],
      properties: ["Munição (9/24: Virote)", "Duplo", "Duas Mãos", "Recarga (12)", "Emperrado", "Rajada"], baseMastery: "Drenar", weightKg: 1.5, costPo: 85, defaultMaterial: "carvalho"
    }),
    defWeapon({
      id: "besta_automatica", name: "Besta Automática", group: "Distância", proficiency: "Marcial", combatMode: "Distância",
      spriteType: "auto_crossbow", damageDie: "1d8", damageTypes: ["Perfurante"],
      properties: ["Munição (9/36: Virote)", "Duas Mãos", "Recarga (30)", "Emperrado", "Rajada"], baseMastery: "Afligir", weightKg: 1.5, costPo: 50, defaultMaterial: "carvalho"
    }),
    defWeapon({
      id: "arco_longo", name: "Arco Longo", group: "Distância", proficiency: "Marcial", combatMode: "Distância",
      spriteType: "longbow", damageDie: "1d8", damageTypes: ["Perfurante"],
      properties: ["Munição (45/180: Flecha)", "Pesada", "Duas Mãos", "Tensão"], baseMastery: "Lentidão", weightKg: 1, costPo: 40, defaultMaterial: "carvalho"
    }),
    defWeapon({
      id: "arco_composto", name: "Arco Composto", group: "Distância", proficiency: "Marcial", combatMode: "Distância",
      spriteType: "compound_bow", damageDie: "1d8", damageTypes: ["Perfurante"],
      properties: ["Munição (45/180: Flecha)", "Pesada", "Duas Mãos", "Tensão"], baseMastery: "Estender", weightKg: 1, costPo: 40, defaultMaterial: "carvalho"
    }),
    defWeapon({
      id: "besta_pesada", name: "Besta Pesada", group: "Distância", proficiency: "Marcial", combatMode: "Distância",
      spriteType: "heavy_crossbow", damageDie: "1d10", damageTypes: ["Perfurante"],
      properties: ["Munição (30/120: Virote)", "Pesada", "Recarga", "Duas Mãos"], baseMastery: "Empurrar", weightKg: 8, costPo: 50, defaultMaterial: "carvalho"
    }),

    /* ==================== 8. ARMAS DE FOGO (5) — Pág. 159 ==================== */
    defWeapon({
      id: "mosquete", name: "Mosquete", group: "Fogo", proficiency: "Arma de Fogo", combatMode: "Distância",
      spriteType: "musket", damageDie: "1d12", damageTypes: ["Perfurante"],
      properties: ["Munição (12/36: Bala)", "Recarga", "Duas Mãos", "Emperrado", "Ignição"], baseMastery: "Lentidão", weightKg: 5, costPo: 95, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "pistola", name: "Pistola", group: "Fogo", proficiency: "Arma de Fogo", combatMode: "Distância",
      spriteType: "pistol", damageDie: "1d10", damageTypes: ["Perfurante"],
      properties: ["Munição (9/27: Bala)", "Recarga", "Emperrado", "Ignição"], baseMastery: "Afligir", weightKg: 1.5, costPo: 95, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "bacamarte", name: "Bacamarte", group: "Fogo", proficiency: "Arma de Fogo", combatMode: "Distância",
      spriteType: "blunderbuss", damageDie: "2d6", damageTypes: ["Perfurante"],
      properties: ["Munição (12/36: Bala)", "Recarga", "Duas Mãos", "Emperrado", "Ignição"], baseMastery: "Drenar", weightKg: 5, costPo: 95, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "canhao", name: "Canhão", group: "Fogo", proficiency: "Arma de Fogo", combatMode: "Distância",
      spriteType: "cannon", damageDie: "1d12", damageTypes: ["Concussão"],
      properties: ["Munição (18/36: Bala)", "Recarga", "Duas Mãos", "Emperrado", "Ignição", "Pesada", "Colossal"], baseMastery: "Empurrar", weightKg: 20, costPo: 100, defaultMaterial: "ferro"
    }),
    defWeapon({
      id: "arcabuz", name: "Arcabuz", group: "Fogo", proficiency: "Arma de Fogo", combatMode: "Distância",
      spriteType: "arquebus", damageDie: "1d10", damageTypes: ["Perfurante"],
      properties: ["Munição (9/18: Bala)", "Recarga", "Duas Mãos", "Emperrado", "Ignição"], baseMastery: "Garantido", weightKg: 6, costPo: 85, defaultMaterial: "ferro"
    })
  ];

  const BY_ID = {};
  const BY_NORM_NAME = {};
  WEAPONS_LIST.forEach((w) => {
    BY_ID[w.id] = w;
    BY_NORM_NAME[norm(w.name)] = w;
  });

  const LOADED_LOTS = [];

  /* --------------------------------------------------------------------------
     3. REGISTRADOR MODULAR DE LOTES (lote-01.js .. lote-17.js)
     -------------------------------------------------------------------------- */
  function attachEvolution(weaponId, evoData, lotName) {
    const w = BY_ID[weaponId];
    if (!w || !evoData) return false;

    w.hasEvolution = true;
    w.lotName = lotName || w.lotName || "Personalizado";
    if (evoData.flavor) w.flavor = evoData.flavor;
    if (Array.isArray(evoData.evoAttrs) && evoData.evoAttrs.length) w.evoAttrs = evoData.evoAttrs;
    if (Array.isArray(evoData.dcAttrs) && evoData.dcAttrs.length) w.dcAttrs = evoData.dcAttrs;
    if (Array.isArray(evoData.grau1AttackAttrs)) w.grau1AttackAttrs = evoData.grau1AttackAttrs;
    if (evoData.graus) {
      w.graus = evoData.graus;
      w.masteries = getWeaponAllMasteries(w);
    }
    return true;
  }

  function registerLot(lotName, entries) {
    const attached = [];
    (entries || []).forEach((item) => {
      if (item && item.id && attachEvolution(item.id, item, lotName)) {
        attached.push(item.id);
      }
    });
    LOADED_LOTS.push({
      name: lotName || `Lote ${LOADED_LOTS.length + 1}`,
      weaponIds: attached,
      count: attached.length
    });
    return attached.length;
  }

  /* --------------------------------------------------------------------------
     4. BUSCA SEGURA & RESOLVEDOR DE ESTATÍSTICAS REAIS DE COMBATE (FIX B3.7)
     -------------------------------------------------------------------------- */
  function resolveAliasId(rawId) {
    if (!rawId) return null;
    const key = norm(rawId);
    return ID_ALIASES[key] || rawId;
  }

  function getById(id) {
    if (!id) return null;
    const resolved = resolveAliasId(id);
    if (BY_ID[resolved]) return BY_ID[resolved];
    const n = norm(resolved);
    if (BY_ID[n]) return BY_ID[n];
    return null;
  }

  function findByName(name) {
    if (!name) return null;
    const key = norm(name);
    if (BY_NORM_NAME[key]) return BY_NORM_NAME[key];
    // Varre também itens adicionados depois por titulos-escudos / armaduras / focos
    const found = WEAPONS_LIST.find((w) => w && norm(w.name) === key);
    if (found) {
      BY_NORM_NAME[key] = found;
      return found;
    }
    // Tenta correspondência sem sufixo entre parênteses, ex.: "Machadinha (Cutelo)"
    const stripped = norm(String(name).replace(/\s*\([^)]*\)\s*/g, " "));
    if (stripped && stripped !== key) {
      return WEAPONS_LIST.find((w) => w && norm(w.name) === stripped) || null;
    }
    return null;
  }

  function resolveItem(invItemOrId) {
    if (!invItemOrId) return null;
    if (typeof invItemOrId === "string") {
      return getById(invItemOrId) || findByName(invItemOrId);
    }
    const idCandidates = [
      invItemOrId.weaponId,
      invItemOrId.armorId,
      invItemOrId.shieldId,
      invItemOrId.focusId,
      invItemOrId.catalogId,
      invItemOrId.id
    ].filter(Boolean);

    for (let i = 0; i < idCandidates.length; i++) {
      const hit = getById(idCandidates[i]);
      if (hit) return hit;
    }
    if (invItemOrId.name) {
      return findByName(invItemOrId.name);
    }
    return null;
  }

  function getWeaponAllMasteries(w) {
    if (!w) return [];
    const set = new Set();
    if (w.baseMastery) set.add(w.baseMastery);
    if (w.graus && w.graus[1] && Array.isArray(w.graus[1].extraMasteries)) {
      w.graus[1].extraMasteries.forEach((m) => set.add(m));
    }
    if (w.graus && w.graus[2] && Array.isArray(w.graus[2].trilhas)) {
      w.graus[2].trilhas.forEach((t) => {
        (t.extraMasteries || []).forEach((m) => set.add(m));
      });
    }
    return Array.from(set);
  }

  function getTrilhasForItem(itemOrId) {
    const w = resolveItem(itemOrId);
    if (!w || !w.graus || !w.graus[2] || !Array.isArray(w.graus[2].trilhas)) return [];
    return w.graus[2].trilhas;
  }

  /**
   * Calcula estatísticas reais de combate de uma arma do inventário ou catálogo,
   * respeitando dado exato, Versátil (2 mãos), modificações (`GRIMORIO_MODS`),
   * Trilha evolutiva e alcance/distância reais (Fix B3.7).
   */
  function getCombatStats(itemOrId, options) {
    const opts = options || {};
    const w = resolveItem(itemOrId);
    if (!w) return null;

    const twoHanded = Boolean(opts.twoHanded && w.hasVersatile);
    const relicRec = opts.relic || null;
    const grau = Number(relicRec && relicRec.grau) || 0;
    const mods = (relicRec && Array.isArray(relicRec.modifications)) ? relicRec.modifications : (opts.modifications || []);
    const modsApi = global.GRIMORIO_MODS || null;

    // 1. Dado de dano efetivo
    let damageDie = w.damageDie || "1d4";
    if (twoHanded && w.versatileDie) {
      damageDie = (grau >= 1 && w.graus && w.graus[1] && w.graus[1].versatileUpgradeDie)
        ? w.graus[1].versatileUpgradeDie
        : w.versatileDie;
    }
    if (modsApi && typeof modsApi.getEffectiveDamageDie === "function") {
      damageDie = modsApi.getEffectiveDamageDie(w, mods, twoHanded);
    }
    if (damageDie === "Desarmado" && opts.unarmedDie) {
      damageDie = opts.unarmedDie;
    }

    // 2. Propriedades & Maestrias efetivas
    const properties = modsApi && typeof modsApi.getEffectiveProperties === "function"
      ? modsApi.getEffectiveProperties(w, mods)
      : w.properties.slice();

    const extraMasteries = [];
    if (grau >= 2 && relicRec && relicRec.trilhaId) {
      const tr = getTrilhasForItem(w).find((t) => t && t.id === relicRec.trilhaId);
      if (tr && Array.isArray(tr.extraMasteries)) extraMasteries.push(...tr.extraMasteries);
    }
    if (twoHanded && grau >= 1 && w.graus && w.graus[1] && w.graus[1].twoHandedExtraMastery) {
      extraMasteries.push(w.graus[1].twoHandedExtraMastery);
    }

    const masteries = modsApi && typeof modsApi.getEffectiveMasteries === "function"
      ? modsApi.getEffectiveMasteries(w, mods, extraMasteries)
      : Array.from(new Set([w.baseMastery].concat(extraMasteries).filter(Boolean)));

    // 3. Tipos de dano (inclui modificação Dano Extra e override de Trilha)
    const damageTypes = w.damageTypes.slice();
    mods.forEach((m) => {
      if (m && m.id === "dano_extra" && m.dmgType && !damageTypes.includes(m.dmgType)) {
        damageTypes.push(m.dmgType);
      }
    });

    // 4. Atributos de ataque (inclui grau1AttackAttrs e Trilha)
    let attackAttrs = w.attackAttrs.slice();
    if (grau >= 1 && Array.isArray(w.grau1AttackAttrs)) {
      attackAttrs = Array.from(new Set(attackAttrs.concat(w.grau1AttackAttrs)));
    }
    if (grau >= 2 && relicRec && relicRec.trilhaId) {
      const tr = getTrilhasForItem(w).find((t) => t && t.id === relicRec.trilhaId);
      if (tr && Array.isArray(tr.overrideAttackAttrs)) attackAttrs = tr.overrideAttackAttrs.slice();
    }
    if (properties.some((p) => /^Tensão$/i.test(p)) && !attackAttrs.includes("FOR")) {
      attackAttrs.unshift("FOR");
    }

    // 5. Alcance e distância (inclui Maestria Estender)
    const hasEstender = masteries.includes("Estender");
    const reach = w.isMelee ? (w.reach + (hasEstender ? 1.5 : 0)) : w.reach;
    const rangeNormal = w.rangeNormal != null
      ? (hasEstender && w.rangeLong ? w.rangeLong : w.rangeNormal)
      : null;
    const rangeLong = w.rangeLong;

    const rangeLabel = rangeNormal != null
      ? `${rangeNormal}/${rangeLong || rangeNormal} m`
      : `${reach} m`;

    return {
      id: w.id,
      name: w.name,
      group: w.group,
      itemKind: w.itemKind,
      proficiency: w.proficiency,
      combatMode: w.combatMode,
      isMelee: w.isMelee,
      isRanged: w.isRanged,
      damageDie,
      damageType: damageTypes[0],
      damageTypes,
      properties,
      masteries,
      baseMastery: masteries[0] || null,
      attackAttrs,
      reach,
      rangeNormal,
      rangeLong,
      rangeLabel,
      hasVersatile: w.hasVersatile,
      versatileDie: w.versatileDie,
      isTwoHanded: w.isTwoHanded,
      isLight: w.isLight,
      isHeavy: w.isHeavy,
      isColossal: w.isColossal,
      ammoType: w.ammoType
    };
  }

  function getAll() {
    return WEAPONS_LIST;
  }

  function getWeaponsOnly() {
    return WEAPONS_LIST.filter((w) => w && w.itemKind === "weapon");
  }

  function getEvolvedList() {
    return WEAPONS_LIST.filter((w) => w && w.hasEvolution);
  }

  function getGroupsSummary() {
    const map = {};
    WEAPONS_LIST.forEach((w) => {
      if (!w) return;
      map[w.group] = (map[w.group] || 0) + 1;
    });
    return map;
  }

  function registerWeapon(cfg) {
    if (!cfg || !cfg.id || !cfg.name) return null;
    if (BY_ID[cfg.id]) return BY_ID[cfg.id];
    const w = defWeapon(cfg);
    WEAPONS_LIST.push(w);
    BY_ID[w.id] = w;
    BY_NORM_NAME[norm(w.name)] = w;
    return w;
  }

  function registerWeapons(list) {
    if (!Array.isArray(list)) return 0;
    let added = 0;
    list.forEach((cfg) => {
      if (cfg && !BY_ID[cfg.id] && registerWeapon(cfg)) added += 1;
    });
    return added;
  }

  /* --------------------------------------------------------------------------
     5. EXPORTAÇÃO NO ESCOPO GLOBAL (GRIMORIO_ARMAS v4.2)
     -------------------------------------------------------------------------- */
  global.GRIMORIO_ARMAS = {
    LIST: WEAPONS_LIST,
    BY_ID,
    BY_NORM_NAME,
    ID_ALIASES,
    LOADED_LOTS,
    defWeapon,
    registerWeapon,
    registerWeapons,
    attachEvolution,
    registerLot,
    getById,
    findByName,
    resolveItem,
    getAll,
    getWeaponsOnly,
    getEvolvedList,
    getWeaponAllMasteries,
    getTrilhasForItem,
    getCombatStats,
    getGroupsSummary
  };
})(window);
