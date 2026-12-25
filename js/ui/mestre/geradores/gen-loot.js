/* ============================================================================
   LIVRO DA ALMA v6.0 — LOTE 6, ENTREGA 6.3A: GERADOR DE LOOT EDITÁVEL
   Arquivo: js/ui/mestre/geradores/gen-loot.js
   Exportação Global: window.LIVRO_ALMA_GEN_LOOT
   Dependências (lidas dinamicamente):
     - js/ui/mestre-hub.js (LIVRO_ALMA_MESTRE_HUB)
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/economy-engine.js (LIVRO_ALMA_ECONOMY — 65 Orbes Tipados)
     - js/core/dice-engine.js (LIVRO_ALMA_DICE — Histórico de Rolagens 5.5e)
     - js/core/glossary-inline.js (LIVRO_ALMA_GLOSSARY_INLINE — Glossário Vivo)
     - data/codex/dmg-itens-magicos.js (LIVRO_ALMA_ITENS_MAGICOS)
     - data/codex/itens-mundanos-tesouros.js (LIVRO_ALMA_ITENS_MUNDANOS)
     - data/oficina/materiais.js (GRIMORIO_MATERIAIS)
     - data/bancadas/venenos.js (LIVRO_ALMA_VENENOS)
     - data/bancadas/herbalismo.js (LIVRO_ALMA_HERBALISMO)
     - data/bancadas/bombas.js (LIVRO_ALMA_BOMBAS)
   Novidades v6.0 (Lote 6):
     - Registro de geração e rerrolagens na Central de Rolagens 5.5e
     - Entrega unificada de Orbes Tipados (5×13) via `deliverLootBundleToActiveHero`
     - Botão "📋 Copiar Espólio" (respeitando o Modo Zero-Spoiler)
     - Glossário Vivo clicável nos cards de recompensa
   ============================================================================ */

(function (global) {
  "use strict";

  const ND_TIERS = [
    { id: "0_4",   num: 1, label: "ND 0–4 (Patamar I)",     gemTier: 50,   artTier: 25,   orbTiers: ["comum", "incomum"],             matTiers: ["C", "B"],      magicRarities: ["Comum", "Incomum"] },
    { id: "5_10",  num: 2, label: "ND 5–10 (Patamar II)",   gemTier: 100,  artTier: 250,  orbTiers: ["incomum", "raro"],              matTiers: ["B", "A"],      magicRarities: ["Incomum", "Raro"] },
    { id: "11_16", num: 3, label: "ND 11–16 (Patamar III)", gemTier: 500,  artTier: 750,  orbTiers: ["raro", "muito_raro"],           matTiers: ["A", "S"],      magicRarities: ["Raro", "Muito Raro"] },
    { id: "17_30", num: 4, label: "ND 17–30 (Patamar IV)",  gemTier: 1000, artTier: 2500, orbTiers: ["muito_raro", "lendario"],       matTiers: ["S"],           magicRarities: ["Muito Raro", "Lendário"] }
  ];

  const THEMES = [
    { id: "all",        label: "🎲 Qualquer Tema" },
    { id: "arcana",     label: "🔮 Arcana" },
    { id: "armaments",  label: "⚔️ Armamentos" },
    { id: "implements", label: "🎒 Implementos" },
    { id: "relics",     label: "☀️ Relíquias" }
  ];

  const HERB_COLORS = [
    { id: "amarelo",  name: "Ramo Amarelo" },
    { id: "verde",    name: "Ramo Verde" },
    { id: "laranja",  name: "Ramo Laranja" },
    { id: "roxo",     name: "Ramo Roxo" },
    { id: "vermelho", name: "Ramo Vermelho" },
    { id: "azul",     name: "Ramo Azul" },
    { id: "branco",   name: "Ramo Branco" },
    { id: "preto",    name: "Ramo Preto" }
  ];

  const ui = {
    scale: "hoard",       // "individual" | "hoard"
    tierId: "0_4",
    theme: "all",
    rarityFilter: "auto", // "auto" | "Comum" | "Incomum" | "Raro" | "Muito Raro" | "Lendário"
    zeroSpoilerMagic: true,
    incCoins: true,
    incGemsArt: true,
    incMagic: true,
    incOrbs: true,
    incHerbs: true,
    incPoisons: false,
    incMaterials: true,
    incRecipes: false,
    currentLoot: null
  };

  /* --------------------------------------------------------------------------
     1. ACESSORES, GLOSSÁRIO VIVO, CENTRAL 5.5e & UTILITÁRIOS DE SORTEIO
     -------------------------------------------------------------------------- */
  function getDice()     { return global.LIVRO_ALMA_DICE || null; }
  function getGlossary() { return global.LIVRO_ALMA_GLOSSARY_INLINE || null; }

  function enhanceScope(el, hub) {
    if (hub && typeof hub.enhanceScope === "function") {
      hub.enhanceScope(el);
      return;
    }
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

  function d(sides, hub) {
    if (hub && typeof hub.rollDie === "function") return hub.rollDie(sides);
    if (global.LIVRO_ALMA_STORE && typeof global.LIVRO_ALMA_STORE.rollDie === "function") return global.LIVRO_ALMA_STORE.rollDie(sides);
    return Math.floor(Math.random() * sides) + 1;
  }

  function rollDiceSum(count, sides, hub) {
    let sum = 0;
    for (let i = 0; i < count; i++) sum += d(sides, hub);
    return sum;
  }

  function pick(arr, hub) {
    if (!Array.isArray(arr) || !arr.length) return null;
    return arr[d(arr.length, hub) - 1] || arr[0];
  }

  function getTierMeta(tierId) {
    return ND_TIERS.find((t) => t.id === tierId) || ND_TIERS[0];
  }

  function formatCoinsSummary(coins) {
    if (!coins) return "";
    return ["pl", "po", "pe", "pp", "pc"]
      .filter((u) => Number(coins[u]) > 0)
      .map((u) => `${Number(coins[u]).toLocaleString("pt-BR")} ${u.toUpperCase()}`)
      .join(", ");
  }

  function rollCoinsForTier(scale, tierId, hub) {
    const coins = { pl: 0, po: 0, pe: 0, pp: 0, pc: 0 };
    if (scale === "individual") {
      if (tierId === "0_4")   { coins.pc = rollDiceSum(4, 6, hub); coins.pp = rollDiceSum(2, 6, hub); coins.po = rollDiceSum(1, 6, hub); }
      if (tierId === "5_10")  { coins.pp = rollDiceSum(4, 6, hub) * 5; coins.po = rollDiceSum(3, 6, hub) * 5; }
      if (tierId === "11_16") { coins.po = rollDiceSum(4, 6, hub) * 20; coins.pl = rollDiceSum(2, 6, hub) * 5; }
      if (tierId === "17_30") { coins.po = rollDiceSum(4, 6, hub) * 100; coins.pl = rollDiceSum(4, 6, hub) * 20; }
    } else {
      if (tierId === "0_4")   { coins.pc = rollDiceSum(6, 6, hub) * 100; coins.pp = rollDiceSum(3, 6, hub) * 100; coins.po = rollDiceSum(2, 6, hub) * 10; }
      if (tierId === "5_10")  { coins.pp = rollDiceSum(2, 6, hub) * 100; coins.po = rollDiceSum(6, 6, hub) * 100; coins.pl = rollDiceSum(3, 6, hub) * 10; }
      if (tierId === "11_16") { coins.po = rollDiceSum(4, 6, hub) * 1000; coins.pl = rollDiceSum(5, 6, hub) * 100; }
      if (tierId === "17_30") { coins.po = rollDiceSum(12, 6, hub) * 1000; coins.pl = rollDiceSum(8, 6, hub) * 1000; }
    }
    return coins;
  }

  /* --------------------------------------------------------------------------
     2. GERADORES INDIVIDUAIS POR CATEGORIA (USADOS NO SORTEIO E NO RERROLAR)
     -------------------------------------------------------------------------- */
  function genSingleEntry(kind, tierMeta, hub) {
    const uid = `lt_${Date.now().toString(36)}_${d(99999, hub).toString(36)}`;
    const mundApi = global.LIVRO_ALMA_ITENS_MUNDANOS || null;
    const dmgApi = global.LIVRO_ALMA_ITENS_MAGICOS || null;
    const econ = global.LIVRO_ALMA_ECONOMY || null;
    const matApi = global.GRIMORIO_MATERIAIS || null;
    const venApi = global.LIVRO_ALMA_VENENOS || null;

    if (kind === "gem_art") {
      const isArt = d(2, hub) === 2;
      if (isArt && mundApi && typeof mundApi.rollArtObject === "function") {
        const art = mundApi.rollArtObject(tierMeta.artTier);
        if (art) {
          return {
            uid, included: true, kind: "gem_art", name: art.name,
            subtitle: `Obra de Arte DMG • ${hub ? hub.fmtPo(art.valuePo) : `${art.valuePo} po`}`,
            qty: 1, badge: "Obra de Arte", badgeCls: "badge-gold",
            payload: { name: art.name, category: "quest", qty: 1, weightKg: art.weightKg || 0.5, valuePo: art.valuePo, desc: art.desc }
          };
        }
      }
      if (mundApi && typeof mundApi.rollGem === "function") {
        const gem = mundApi.rollGem(tierMeta.gemTier);
        if (gem) {
          const qty = d(4, hub);
          return {
            uid, included: true, kind: "gem_art", name: gem.name,
            subtitle: `Gema DMG • ${hub ? hub.fmtPo(gem.valuePo) : `${gem.valuePo} po`} cada`,
            qty, badge: "Gema", badgeCls: "badge-gold",
            payload: { name: gem.name, category: "quest", qty, weightKg: 0.02, valuePo: gem.valuePo, desc: gem.desc }
          };
        }
      }
      return {
        uid, included: true, kind: "gem_art", name: `Gema Lapidada (${tierMeta.gemTier} po)`,
        subtitle: "Tesouro comercial", qty: d(3, hub), badge: "Gema", badgeCls: "badge-gold",
        payload: { name: `Gema Lapidada (${tierMeta.gemTier} po)`, category: "quest", qty: 1, weightKg: 0.02, valuePo: tierMeta.gemTier, desc: "Pedra preciosa negociável pelo valor integral." }
      };
    }

    if (kind === "magic") {
      const wantedRarity = ui.rarityFilter !== "auto" ? ui.rarityFilter : pick(tierMeta.magicRarities, hub);
      const item = dmgApi && typeof dmgApi.rollRandomMagicItem === "function"
        ? dmgApi.rollRandomMagicItem({ rarity: wantedRarity, theme: ui.theme, includeArtifacts: false })
        : null;
      if (!item) return null;
      const rangeLbl = hub ? hub.getRarityPriceRange(item.rarity, item.isConsumable) : item.rarity;
      return {
        uid, included: true, kind: "magic", isMagic: true, name: item.name,
        unidentifiedName: item.unidentifiedName || "Item Mágico Misterioso",
        subtitle: `${item.itemType} • Faixa: ${rangeLbl}${item.attunement ? " • Sintonização" : ""}`,
        desc: item.effect || "", surfaceDesc: item.surfaceDesc || "",
        qty: 1, badge: item.rarity, badgeCls: hub ? hub.getRarityBadgeClass(item.rarity) : "badge-arcane",
        rawItem: item
      };
    }

    if (kind === "orb") {
      const orbTier = pick(tierMeta.orbTiers, hub) || "comum";
      const cats = econ && Array.isArray(econ.ORB_CATEGORY_ORDER) ? econ.ORB_CATEGORY_ORDER : ["universal", "espadas", "escudos", "focos", "roupas"];
      const specificCats = cats.filter((c) => c !== "universal");
      // 12% de chance de vir o raro Orbe Universal; 88% vem subtipo específico
      const orbCat = (d(100, hub) <= 12 || !specificCats.length) ? "universal" : pick(specificCats, hub);
      const tMeta = (econ && econ.ORB_META && econ.ORB_META[orbTier]) || { name: `Orbe ${orbTier}`, badgeClass: "badge-arcane", refPo: 250 };
      const cMeta = (econ && econ.ORB_CATEGORIES && econ.ORB_CATEGORIES[orbCat]) || { icon: "🔮", label: orbCat, short: orbCat };
      return {
        uid, included: true, kind: "orb", orbTier, orbCategory: orbCat,
        name: `${tMeta.name} — ${cMeta.icon} ${cMeta.label}`,
        subtitle: "Orbe de Essência Tipado (1× encantamento na Oficina NPC)",
        qty: 1, badge: tMeta.rarity || orbTier, badgeCls: tMeta.badgeClass || "badge-arcane",
        payload: {
          name: `${tMeta.name} (${cMeta.label})`, category: "material", subType: "essence_orb",
          orbTier, orbCategory: orbCat, qty: 1, weightKg: 0.1, valuePo: tMeta.refPo || 250,
          desc: `Orbe de Essência ${tMeta.rarity || orbTier} para ${cMeta.label}.`
        }
      };
    }

    if (kind === "herb") {
      const pool = tierMeta.num >= 3 ? HERB_COLORS : HERB_COLORS.slice(0, tierMeta.num >= 2 ? 6 : 4);
      const h = pick(pool, hub) || HERB_COLORS[0];
      const qty = d(4, hub);
      return {
        uid, included: true, kind: "herb", herbId: h.id,
        name: h.name, subtitle: "Ingrediente Herbal (vai direto para a Bolsa de Ramos)",
        qty, badge: "Herbalismo", badgeCls: "badge-emerald",
        payload: { name: h.name, category: "material", subType: "herb", herbId: h.id, qty, weightKg: 0.05, valuePo: 5, desc: "Ramo herbáceo colhido." }
      };
    }

    if (kind === "poison_ing") {
      const ings = (venApi && Array.isArray(venApi.SPECIAL_INGREDIENTS)) ? venApi.SPECIAL_INGREDIENTS : [];
      const ing = pick(ings, hub);
      if (!ing) return null;
      const qty = d(2, hub);
      return {
        uid, included: true, kind: "poison_ing",
        name: ing.name, subtitle: `Ingrediente Toxicológico • ${hub ? hub.fmtPo(ing.costPo) : `${ing.costPo} po`}`,
        qty, badge: "Toxicologia", badgeCls: "badge-wax",
        payload: { name: ing.name, category: "material", subType: "poison_ingredient", ingredientId: ing.id, qty, weightKg: 0.1, valuePo: ing.costPo || 25, desc: ing.source || "Ingrediente especial de venenos." }
      };
    }

    if (kind === "material") {
      const mats = (matApi && Array.isArray(matApi.LIST))
        ? matApi.LIST.filter((m) => m && tierMeta.matTiers.includes(String(m.tier).toUpperCase()))
        : [];
      const m = pick(mats.length ? mats : (matApi ? matApi.LIST : []), hub);
      if (!m) return null;
      return {
        uid, included: true, kind: "material", materialId: m.id,
        name: `Lote de ${m.name} (Tier ${m.tier})`,
        subtitle: `Matéria-Prima (${m.family}) • −50% no custo de forja na Oficina NPC`,
        qty: 1, badge: `Tier ${m.tier}`, badgeCls: "badge-steel",
        payload: { name: `Matéria-Prima: ${m.name} (Tier ${m.tier})`, category: "material", subType: "raw_material", materialId: m.id, qty: 1, weightKg: 2, valuePo: Math.max(10, Math.round((m.costMult || 1) * 25)), desc: m.shortDesc || m.description || "" }
      };
    }

    if (kind === "recipe") {
      const poisons = (venApi && Array.isArray(venApi.LIST)) ? venApi.LIST : [];
      const herbApi = global.LIVRO_ALMA_HERBALISMO || null;
      const herbs = herbApi ? (herbApi.LIST || herbApi.RECIPES || herbApi.RECIPES_DB || []) : [];
      const bombApi = global.LIVRO_ALMA_BOMBAS || null;
      const bombs = (bombApi && Array.isArray(bombApi.BOMBS_DB)) ? bombApi.BOMBS_DB : [];
      const pool = [].concat(
        poisons.map((p) => ({ name: `Pergaminho de Fórmula: ${p.name}`, tag: "Veneno", desc: `Permite estudar ou registrar a fórmula de ${p.name} (CD ${p.craftDC}).` })),
        herbs.map((h) => ({ name: `Anotação Herbal: ${h.name}`, tag: "Herbalismo", desc: `Receita de ${h.name} (CD ${h.craftDC || 12}).` })),
        bombs.map((b) => ({ name: `Planta Explosiva: ${b.name}`, tag: "Bombas", desc: `Projeto de engenharia para montar ${b.name} (CD ${b.craftDC}).` }))
      );
      const chosen = pick(pool, hub) || { name: "Pergaminho de Receita Antiga", tag: "Bancada", desc: "Fórmula rara de bancada." };
      return {
        uid, included: true, kind: "recipe", name: chosen.name,
        subtitle: `Pergaminho de ${chosen.tag} • Desbloqueia estudo na bancada`,
        qty: 1, badge: "Receita", badgeCls: "badge-gold",
        payload: { name: chosen.name, category: "quest", qty: 1, weightKg: 0.05, valuePo: 50 * tierMeta.num, desc: chosen.desc }
      };
    }

    return null;
  }

  function generateLootPackage(hub, customOpts) {
    const o = customOpts || {};
    const scale = o.scale || ui.scale;
    const tierMeta = getTierMeta(o.tierId || ui.tierId);
    const coins = (o.incCoins != null ? o.incCoins : ui.incCoins) ? rollCoinsForTier(scale, tierMeta.id, hub) : { pl: 0, po: 0, pe: 0, pp: 0, pc: 0 };
    const entries = [];
    const pushIf = (e) => { if (e) entries.push(e); };

    const isHoard = scale === "hoard";
    if (o.incGemsArt != null ? o.incGemsArt : ui.incGemsArt) {
      const cnt = isHoard ? (1 + d(2, hub)) : (d(100, hub) <= 45 ? 1 : 0);
      for (let i = 0; i < cnt; i++) pushIf(genSingleEntry("gem_art", tierMeta, hub));
    }
    if (o.incMagic != null ? o.incMagic : ui.incMagic) {
      const cnt = isHoard ? d(2, hub) : (d(100, hub) <= 25 ? 1 : 0);
      for (let i = 0; i < cnt; i++) pushIf(genSingleEntry("magic", tierMeta, hub));
    }
    if (o.incOrbs != null ? o.incOrbs : ui.incOrbs) {
      const cnt = isHoard ? (d(100, hub) <= 75 ? d(2, hub) : 0) : (d(100, hub) <= 20 ? 1 : 0);
      for (let i = 0; i < cnt; i++) pushIf(genSingleEntry("orb", tierMeta, hub));
    }
    if (o.incHerbs != null ? o.incHerbs : ui.incHerbs) {
      const cnt = isHoard ? d(2, hub) : (d(100, hub) <= 40 ? 1 : 0);
      for (let i = 0; i < cnt; i++) pushIf(genSingleEntry("herb", tierMeta, hub));
    }
    if (o.incMaterials != null ? o.incMaterials : ui.incMaterials) {
      if (isHoard || d(100, hub) <= 30) pushIf(genSingleEntry("material", tierMeta, hub));
    }
    if (o.incPoisons != null ? o.incPoisons : ui.incPoisons) {
      if (isHoard || d(100, hub) <= 35) pushIf(genSingleEntry("poison_ing", tierMeta, hub));
    }
    if (o.incRecipes != null ? o.incRecipes : ui.incRecipes) {
      if (isHoard || d(100, hub) <= 25) pushIf(genSingleEntry("recipe", tierMeta, hub));
    }

    return {
      title: `${isHoard ? "Tesouro de Covil" : "Saque Individual"} — ${tierMeta.label}`,
      scale,
      tierId: tierMeta.id,
      coins,
      entries,
      createdAt: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
    };
  }

  /* --------------------------------------------------------------------------
     3. HELPER PÚBLICO PARA O GERADOR DE DUNGEON SVG
     -------------------------------------------------------------------------- */
  function rollQuickLootForDungeon(tierNum) {
    const hub = global.LIVRO_ALMA_MESTRE_HUB || null;
    const tObj = ND_TIERS.find((t) => t.num === Number(tierNum)) || ND_TIERS[0];
    const pkg = generateLootPackage(hub, {
      scale: "hoard", tierId: tObj.id,
      incCoins: true, incGemsArt: true, incMagic: true, incOrbs: true, incHerbs: false, incMaterials: true, incPoisons: false, incRecipes: false
    });
    const coinTxt = formatCoinsSummary(pkg.coins);
    const itemNames = pkg.entries.map((e) => `${e.qty > 1 ? `${e.qty}× ` : ""}${e.name}`);
    return {
      pkg,
      summary: [coinTxt, itemNames.join(", ")].filter(Boolean).join(" • ")
    };
  }

  /* --------------------------------------------------------------------------
     4. ENTREGA UNIFICADA (ORBES 5×13), CÓPIA DE RESUMO & EMISSÃO QR
     -------------------------------------------------------------------------- */
  function buildFinalBundleFromCurrent(pkg, zeroSpoiler) {
    const dmgApi = global.LIVRO_ALMA_ITENS_MAGICOS || null;
    const activeEntries = (pkg.entries || []).filter((e) => e.included && (Number(e.qty) || 0) > 0);
    const itemsForQr = [];
    const typedOrbs = [];
    const herbsMap = {};
    const rawMatIds = [];

    activeEntries.forEach((e) => {
      const q = Math.max(1, parseInt(e.qty, 10) || 1);
      if (e.kind === "magic" && e.rawItem) {
        if (zeroSpoiler && dmgApi && typeof dmgApi.toUnidentifiedLootEntry === "function") {
          const u = dmgApi.toUnidentifiedLootEntry(e.rawItem);
          if (u) { u.qty = q; itemsForQr.push(u); return; }
        }
        itemsForQr.push({
          name: e.rawItem.name, category: e.rawItem.isConsumable ? "consumable" : "quest",
          qty: q, weightKg: e.rawItem.weightKg || 0.5, valuePo: 0,
          desc: `[${e.rawItem.rarity}] ${e.rawItem.effect || ""}`
        });
      } else if (e.kind === "orb") {
        typedOrbs.push({ tier: e.orbTier, category: e.orbCategory, qty: q, name: e.name });
        itemsForQr.push(Object.assign({}, e.payload, { qty: q }));
      } else if (e.kind === "herb" && e.herbId) {
        herbsMap[e.herbId] = (herbsMap[e.herbId] || 0) + q;
        itemsForQr.push(Object.assign({}, e.payload, { qty: q }));
      } else if (e.kind === "material" && e.materialId) {
        rawMatIds.push({ matId: e.materialId, qty: q, payload: Object.assign({}, e.payload, { qty: q }) });
        itemsForQr.push(Object.assign({}, e.payload, { qty: q }));
      } else if (e.payload) {
        itemsForQr.push(Object.assign({}, e.payload, { qty: q }));
      }
    });

    const hasCoins = Object.values(pkg.coins || {}).some((v) => Number(v) > 0);
    return { coins: hasCoins ? Object.assign({}, pkg.coins) : null, itemsForQr, typedOrbs, herbsMap, rawMatIds, activeEntries };
  }

  function deliverEditedLootToHero(pkg, prof, hub) {
    if (!prof) { hub.toast("⚠️ Selecione um personagem ativo no Capítulo 0."); return; }
    const st = global.LIVRO_ALMA_STORE || null;
    const sh = global.LIVRO_ALMA_SHELL || null;

    const built = buildFinalBundleFromCurrent(pkg, ui.zeroSpoilerMagic);
    if (!built.coins && !built.activeEntries.length) {
      hub.playSfx("jam"); hub.toast("⚠️ Nenhum item marcado nem moedas para entregar."); return;
    }

    // Filtra itens genéricos p/ não duplicar orbes (entregues em bundle.orbs) e ramos (bundle.herbs)
    const directItems = built.itemsForQr.filter((it) => it.subType !== "essence_orb" && it.subType !== "herb");

    hub.deliverLootBundleToActiveHero({
      coins: built.coins,
      items: directItems,
      herbs: Object.keys(built.herbsMap).length ? built.herbsMap : null,
      orbs: built.typedOrbs.length ? built.typedOrbs : null
    }, prof);

    if (st && typeof st.evaluateBloomUnlocks === "function") st.evaluateBloomUnlocks(prof, { silent: false });
    if (sh) sh.renderHeaderAndChrome();
  }

  function copyLootSummary(pkg, hub) {
    if (!pkg) return;
    const built = buildFinalBundleFromCurrent(pkg, ui.zeroSpoilerMagic);
    const lines = [`💰 *${pkg.title}*`];
    const coinTxt = formatCoinsSummary(built.coins);
    if (coinTxt) lines.push(`🪙 *Moedas:* ${coinTxt}`);
    if (built.activeEntries.length) {
      lines.push("🎁 *Itens:*");
      built.activeEntries.forEach((e) => {
        const displayName = (e.isMagic && ui.zeroSpoilerMagic) ? (e.unidentifiedName || "Item Mágico Misterioso") : e.name;
        lines.push(`• ${e.qty > 1 ? `${e.qty}× ` : ""}${displayName}`);
      });
    }
    const text = lines.join("\n");
    if (global.navigator && global.navigator.clipboard && typeof global.navigator.clipboard.writeText === "function") {
      global.navigator.clipboard.writeText(text).then(() => {
        hub.playSfx("coin");
        hub.toast("📋 Resumo do espólio copiado!");
      }).catch(() => hub.toast("⚠️ Não foi possível copiar automaticamente."));
    } else {
      hub.openExpandedModal("📋 Resumo do Espólio", `<textarea rows="8" style="width:100%;">${hub.esc(text)}</textarea>`);
    }
  }

  /* --------------------------------------------------------------------------
     5. RENDER PRINCIPAL DO GERADOR DE LOOT (v6.0)
     -------------------------------------------------------------------------- */
  function render(ctx) {
    const { prof, container, rootRender, hub } = ctx;
    const pkg = ui.currentLoot;

    container.innerHTML = `
      <div class="feature-card no-glossary" style="border-left-color:var(--gold); margin-bottom:0.6rem;">
        <div class="box-header" style="margin-bottom:0.35rem;">
          <div>
            <h3>💰 Gerador de Loot &amp; Tesouros (DMG 2024 + Campanha)</h3>
            <div class="muted-note" style="font-size:0.77rem;">Combine moedas, gemas, arte, itens mágicos, os <strong>65 Orbes Tipados</strong>, ramos, venenos, materiais e receitas — e edite tudo antes de entregar!</div>
          </div>
          <button type="button" id="btn-lt-generate" class="btn btn-gold">🎲 Gerar Novo Loot</button>
        </div>

        <div class="shelf-controls-row" style="margin-bottom:0.45rem;">
          <div class="segmented">
            <button type="button" class="seg-btn ${ui.scale === "hoard" ? "active" : ""}" data-lt-scale="hoard">🏆 Covil / Baú</button>
            <button type="button" class="seg-btn ${ui.scale === "individual" ? "active" : ""}" data-lt-scale="individual">👛 Individual</button>
          </div>
          <select id="lt-tier">
            ${ND_TIERS.map((t) => `<option value="${t.id}" ${ui.tierId === t.id ? "selected" : ""}>${hub.esc(t.label)}</option>`).join("")}
          </select>
          <select id="lt-theme">
            ${THEMES.map((t) => `<option value="${t.id}" ${ui.theme === t.id ? "selected" : ""}>${hub.esc(t.label)}</option>`).join("")}
          </select>
          <select id="lt-rar">
            <option value="auto" ${ui.rarityFilter === "auto" ? "selected" : ""}>Raridade: Automática (ND)</option>
            ${["Comum", "Incomum", "Raro", "Muito Raro", "Lendário"].map((r) => `<option value="${r}" ${ui.rarityFilter === r ? "selected" : ""}>Forçar: ${r}</option>`).join("")}
          </select>
        </div>

        <div class="tactical-checks">
          <label class="check-pill" for="lt-c-coins"><input type="checkbox" id="lt-c-coins" ${ui.incCoins ? "checked" : ""}><span>🪙 Moedas</span></label>
          <label class="check-pill" for="lt-c-gems"><input type="checkbox" id="lt-c-gems" ${ui.incGemsArt ? "checked" : ""}><span>💎 Gemas &amp; Arte</span></label>
          <label class="check-pill" for="lt-c-mag"><input type="checkbox" id="lt-c-mag" ${ui.incMagic ? "checked" : ""}><span>✨ Mágicos DMG</span></label>
          <label class="check-pill" for="lt-c-orb"><input type="checkbox" id="lt-c-orb" ${ui.incOrbs ? "checked" : ""}><span>🔮 65 Orbes Tipados</span></label>
          <label class="check-pill" for="lt-c-herb"><input type="checkbox" id="lt-c-herb" ${ui.incHerbs ? "checked" : ""}><span>🌿 Ramos</span></label>
          <label class="check-pill" for="lt-c-mat"><input type="checkbox" id="lt-c-mat" ${ui.incMaterials ? "checked" : ""}><span>⚒️ Materiais B–S</span></label>
          <label class="check-pill" for="lt-c-ven"><input type="checkbox" id="lt-c-ven" ${ui.incPoisons ? "checked" : ""}><span>☠️ Ing. Veneno</span></label>
          <label class="check-pill" for="lt-c-rec"><input type="checkbox" id="lt-c-rec" ${ui.incRecipes ? "checked" : ""}><span>📜 Receitas</span></label>
        </div>
      </div>

      ${pkg ? `
        <div id="lt-result-panel" class="gm-stat-panel">
          <div class="box-header no-glossary" style="margin-bottom:0.45rem;">
            <div>
              <h3>📦 ${hub.esc(pkg.title)}</h3>
              <div class="muted-note" style="font-size:0.76rem;">Edite moedas, desmarque ou rerrole qualquer item antes de enviar • Gerado às ${pkg.createdAt}</div>
            </div>
            <div class="inline-controls wrap">
              <button type="button" id="btn-lt-copy" class="btn btn-ink btn-sm" title="Copiar texto pronto para o chat do grupo">📋 Copiar</button>
              <label class="check-pill" for="lt-zero-sp">
                <input type="checkbox" id="lt-zero-sp" ${ui.zeroSpoilerMagic ? "checked" : ""}>
                <span>👁️ Mágicos Zero-Spoiler</span>
              </label>
            </div>
          </div>

          <!-- MOEDAS EDITÁVEIS -->
          <div class="feature-card no-glossary" style="border-left-color:var(--gold); margin-bottom:0.55rem;">
            <div class="mini-label" style="margin-bottom:0.3rem;">🪙 Moedas no Espólio (editáveis)</div>
            <div class="field-pair" style="grid-template-columns: repeat(auto-fit, minmax(84px, 1fr));">
              ${["pl", "po", "pe", "pp", "pc"].map((u) => `
                <label for="lt-coin-${u}">${u.toUpperCase()}
                  <input type="number" id="lt-coin-${u}" data-lt-coin="${u}" min="0" value="${Number(pkg.coins[u]) || 0}">
                </label>`).join("")}
            </div>
          </div>

          <!-- ITENS DO ESPÓLIO (EDITÁVEIS + RERROLAR INDIVIDUAL) -->
          <div class="box-header no-glossary" style="margin-bottom:0.3rem;">
            <span class="mini-label">🎁 Itens Sorteados (${pkg.entries.filter((e) => e.included).length}/${pkg.entries.length} marcados)</span>
            <div class="inline-controls wrap">
              <button type="button" class="btn btn-ink btn-sm" data-lt-add="magic">+ ✨ Mágico</button>
              <button type="button" class="btn btn-ink btn-sm" data-lt-add="orb">+ 🔮 Orbe</button>
              <button type="button" class="btn btn-ink btn-sm" data-lt-add="gem_art">+ 💎 Gema/Arte</button>
              <button type="button" class="btn btn-ink btn-sm" data-lt-add="material">+ ⚒️ Material</button>
            </div>
          </div>

          ${pkg.entries.length ? `
            <div id="lt-entries-list" style="display:flex; flex-direction:column; gap:0.35rem; margin-bottom:0.6rem;">
              ${pkg.entries.map((e, idx) => `
                <div class="vault-item" style="margin:0; opacity:${e.included ? "1" : "0.52"}; border-color:${e.included ? "var(--border-strong)" : "var(--border)"};">
                  <label style="display:flex; align-items:flex-start; gap:0.45rem; flex:1; cursor:pointer; min-width:0;">
                    <input type="checkbox" data-lt-inc="${idx}" ${e.included ? "checked" : ""} style="margin-top:0.2rem;">
                    <div style="min-width:0;">
                      <strong>${hub.esc(e.name)}</strong>
                      <span class="badge ${e.badgeCls} no-glossary" style="margin-left:0.25rem;">${hub.esc(e.badge)}</span>
                      <div class="muted-note" style="font-size:0.75rem;">${hub.esc(e.subtitle)}</div>
                      ${e.desc ? `<div style="font-size:0.75rem; margin-top:0.12rem; opacity:0.88;">${hub.esc(e.desc.slice(0, 170))}${e.desc.length > 170 ? "…" : ""}</div>` : ""}
                      ${e.isMagic && ui.zeroSpoilerMagic ? `<div class="muted-note no-glossary" style="font-size:0.73rem; color:var(--arcane);">👁️ Jogador verá: <em>${hub.esc(e.unidentifiedName)}</em></div>` : ""}
                    </div>
                  </label>
                  <div class="inline-controls no-glossary">
                    <input type="number" data-lt-qty="${idx}" min="1" max="99" value="${e.qty}" style="width:56px;" title="Quantidade">
                    <button type="button" class="btn btn-ink btn-sm" data-lt-reroll="${idx}" title="Rerrolar este item">🎲</button>
                    <button type="button" class="btn btn-wax btn-sm" data-lt-del="${idx}" title="Remover item">✕</button>
                  </div>
                </div>`).join("")}
            </div>` : `<div class="muted-note no-glossary" style="margin-bottom:0.55rem;">Nenhum item sorteado além das moedas. Use os botões <strong>+</strong> acima para acrescentar itens.</div>`}

          <div class="inline-controls wrap no-glossary" style="justify-content:flex-end; padding-top:0.45rem; border-top:1px dashed var(--border);">
            <button type="button" id="btn-lt-qr" class="btn btn-arcane btn-sm">📷 Emitir QR de Loot (LA4:LOOT)</button>
            ${prof ? `<button type="button" id="btn-lt-deliver" class="btn btn-gold btn-sm">🎁 Entregar a ${hub.esc(prof.character.name)}</button>` : ""}
          </div>
        </div>
      ` : `
        <div class="feature-card no-glossary" style="border-left-color:var(--gold); text-align:center; padding:1rem;">
          <p class="muted-note" style="margin:0;">Configure o patamar de ND e os tipos de recompensa acima e clique em <strong>🎲 Gerar Novo Loot</strong>.</p>
        </div>`}
    `;

    // Filtros
    container.querySelectorAll("[data-lt-scale]").forEach((b) => { b.onclick = () => { ui.scale = b.dataset.ltScale; hub.playSfx("click"); rootRender(); }; });
    container.querySelector("#lt-tier").onchange = (e) => { ui.tierId = e.target.value; rootRender(); };
    container.querySelector("#lt-theme").onchange = (e) => { ui.theme = e.target.value; rootRender(); };
    container.querySelector("#lt-rar").onchange = (e) => { ui.rarityFilter = e.target.value; rootRender(); };

    const bindChk = (id, key) => { const el = container.querySelector(id); if (el) el.onchange = (e) => { ui[key] = e.target.checked; }; };
    bindChk("#lt-c-coins", "incCoins");
    bindChk("#lt-c-gems",  "incGemsArt");
    bindChk("#lt-c-mag",   "incMagic");
    bindChk("#lt-c-orb",   "incOrbs");
    bindChk("#lt-c-herb",  "incHerbs");
    bindChk("#lt-c-mat",   "incMaterials");
    bindChk("#lt-c-ven",   "incPoisons");
    bindChk("#lt-c-rec",   "incRecipes");

    container.querySelector("#btn-lt-generate").onclick = () => {
      ui.currentLoot = generateLootPackage(hub);
      const coinTxt = formatCoinsSummary(ui.currentLoot.coins);
      recordInDice({
        label: ui.currentLoot.title,
        source: "Gerador de Loot",
        expression: ui.scale === "hoard" ? "Covil" : "Individual",
        total: `${ui.currentLoot.entries.length} item(ns)`,
        breakdown: [coinTxt, ui.currentLoot.entries.map((e) => `${e.qty > 1 ? `${e.qty}× ` : ""}${e.name}`).join(", ")].filter(Boolean).join(" • ") || "Sem itens"
      });
      hub.playSfx("coin");
      rootRender();
    };

    if (pkg) {
      const bCopy = container.querySelector("#btn-lt-copy");
      if (bCopy) bCopy.onclick = () => copyLootSummary(pkg, hub);

      const zChk = container.querySelector("#lt-zero-sp");
      if (zChk) zChk.onchange = (e) => { ui.zeroSpoilerMagic = e.target.checked; rootRender(); };

      container.querySelectorAll("[data-lt-coin]").forEach((inp) => {
        inp.onchange = () => { pkg.coins[inp.dataset.ltCoin] = Math.max(0, parseInt(inp.value, 10) || 0); };
      });
      container.querySelectorAll("[data-lt-inc]").forEach((chk) => {
        chk.onchange = () => { pkg.entries[parseInt(chk.dataset.ltInc, 10)].included = chk.checked; rootRender(); };
      });
      container.querySelectorAll("[data-lt-qty]").forEach((inp) => {
        inp.onchange = () => { pkg.entries[parseInt(inp.dataset.ltQty, 10)].qty = Math.max(1, parseInt(inp.value, 10) || 1); };
      });
      container.querySelectorAll("[data-lt-reroll]").forEach((b) => {
        b.onclick = () => {
          const i = parseInt(b.dataset.ltReroll, 10);
          const cur = pkg.entries[i];
          if (!cur) return;
          const next = genSingleEntry(cur.kind, getTierMeta(pkg.tierId), hub);
          if (next) {
            pkg.entries[i] = next;
            recordInDice({
              label: `Rerrolagem de Loot (${cur.kind})`,
              source: "Gerador de Loot",
              expression: "Tabela",
              total: next.name,
              breakdown: next.subtitle || ""
            });
          }
          hub.playSfx("dice");
          rootRender();
        };
      });
      container.querySelectorAll("[data-lt-del]").forEach((b) => {
        b.onclick = () => { pkg.entries.splice(parseInt(b.dataset.ltDel, 10), 1); hub.playSfx("click"); rootRender(); };
      });
      container.querySelectorAll("[data-lt-add]").forEach((b) => {
        b.onclick = () => {
          const added = genSingleEntry(b.dataset.ltAdd, getTierMeta(pkg.tierId), hub);
          if (added) { pkg.entries.push(added); hub.playSfx("unlock"); rootRender(); }
        };
      });

      const bQr = container.querySelector("#btn-lt-qr");
      if (bQr) {
        bQr.onclick = () => {
          const built = buildFinalBundleFromCurrent(pkg, ui.zeroSpoilerMagic);
          if (!built.coins && !built.itemsForQr.length) { hub.playSfx("jam"); hub.toast("⚠️ Nada marcado para emitir QR."); return; }
          hub.emitLootQr({ coins: built.coins, items: built.itemsForQr, note: pkg.title });
        };
      }
      const bDeliv = container.querySelector("#btn-lt-deliver");
      if (bDeliv) bDeliv.onclick = () => deliverEditedLootToHero(pkg, prof, hub);

      const entriesListEl = container.querySelector("#lt-entries-list");
      if (entriesListEl) enhanceScope(entriesListEl, hub);
    }
  }

  const API = {
    ND_TIERS,
    generateLootPackage,
    rollQuickLootForDungeon,
    render
  };

  global.LIVRO_ALMA_GEN_LOOT = API;
  if (global.LIVRO_ALMA_MESTRE_GERADORES && typeof global.LIVRO_ALMA_MESTRE_GERADORES.registerGenerator === "function") {
    global.LIVRO_ALMA_MESTRE_GERADORES.registerGenerator("lojas") || null;
    global.LIVRO_ALMA_MESTRE_GERADORES.registerGenerator("loot", API);
  }
})(window);
