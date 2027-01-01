/* ============================================================================
   LIVRO DA ALMA v7.2 — LOTE 4, ENTREGA 4.5a: INVENTÁRIO BLINDADO COM ARTE
   PROCEDURAL HiDPI, SINTONIZAÇÃO, 65 ORBES (12+1), MOCHILA LARGADA & FAVORITOS
   Arquivo: js/ui/inventario.js
   Exportação Global: window.LIVRO_ALMA_INVENTARIO
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/art-engine.js (LIVRO_ALMA_ART — Miniaturas HiDPI em Cache)
     - js/core/economy-engine.js (LIVRO_ALMA_ECONOMY — 65 Orbes 12+1)
     - js/core/encumbrance-engine.js (LIVRO_ALMA_ENCUMBRANCE)
     - js/core/prereq-engine.js (LIVRO_ALMA_PREREQ)
     - js/core/qr-engine.js (LIVRO_ALMA_QR)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - data/itens-magicos/registro-itens-magicos.js (LIVRO_ALMA_REGISTRO_ITENS_MAGICOS)
     - data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
     - data/armas/registro.js (GRIMORIO_ARMAS)
     - data/origens/registro-origens.js (LIVRO_ALMA_ORIGENS)
     - data/codex/phb-regras-economia.js (LIVRO_ALMA_PHB_REGRAS)
     - data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
     - data/bancadas/venenos.js (LIVRO_ALMA_VENENOS)
     - data/oficina/materiais.js (GRIMORIO_MATERIAIS)
   Novidades Lote 4:
     - Miniaturas procedurais HiDPI (128×128 em cache RAM via LIVRO_ALMA_ART)
       em Itens, Mercado de Viagem, Ramos, Orbes, Matérias-Primas e Recipientes
     - Mantidas todas as travas de Mochila Largada e correções v7.2
   ============================================================================ */

(function (global) {
  "use strict";

  const GRAU_ROMAN = ["0", "I", "II", "III", "IV", "V"];

  const CATEGORY_META = {
    all:        { id: "all",        label: "Todos",           icon: "📦" },
    weapon:     { id: "weapon",     label: "Armas",           icon: "⚔️" },
    armor:      { id: "armor",      label: "Armaduras/Esc.",  icon: "🛡️" },
    clothing:   { id: "clothing",   label: "Roupas/Vestes",   icon: "🧥" },
    focus:      { id: "focus",      label: "Focos",           icon: "🔮" },
    tool:       { id: "tool",       label: "Ferram./Inst.",   icon: "🛠️" },
    consumable: { id: "consumable", label: "Consumíveis",     icon: "🧪" },
    ammo:       { id: "ammo",       label: "Munição/Pólv.",   icon: "🏹" },
    material:   { id: "material",   label: "Matéria-Prima",   icon: "💎" },
    quest:      { id: "quest",      label: "Geral/Aventura",  icon: "🎒" }
  };

  const DEFAULT_CONTAINERS = [
    { id: "cont_mochila", name: "Mochila",      icon: "🎒", capacityKg: 35,  weightKg: 2.5, ownWeightKg: 2.5, extradimensional: false, weightless: false, carried: true },
    { id: "cont_cinto",   name: "Cinto Tático", icon: "💼", capacityKg: 10,  weightKg: 0.5, ownWeightKg: 0.5, extradimensional: false, weightless: false, carried: true },
    { id: "cont_corpo",   name: "No Corpo",     icon: "🛡️", capacityKg: 999, weightKg: 0,   ownWeightKg: 0,   extradimensional: false, weightless: false, carried: true }
  ];

  const ui = {
    activeSub: "itens", // itens | mercado | ramos | estoque | recipientes
    catFilter: "all",
    contFilter: "all",
    favoritesOnly: false,
    search: "",
    marketMode: "buy",  // buy | sell
    marketGroup: "ALL",
    marketSearch: "",
    addOrbTier: "comum",
    addOrbCat: "universal",
    showOrbGuide: false,
    addPackId: "pk_explorador"
  };

  /* --------------------------------------------------------------------------
     1. ACESSORES SEGUROS, ARTE PROCEDURAL & ACESSIBILIDADE ESTRITA
     -------------------------------------------------------------------------- */
  function getStore()    { return global.LIVRO_ALMA_STORE || null; }
  function getArt()      { return global.LIVRO_ALMA_ART || null; }
  function getEconomy()  { return global.LIVRO_ALMA_ECONOMY || null; }
  function getEncumb()   { return global.LIVRO_ALMA_ENCUMBRANCE || null; }
  function getPrereq()   { return global.LIVRO_ALMA_PREREQ || null; }
  function getQr()       { return global.LIVRO_ALMA_QR || null; }
  function getShell()    { return global.LIVRO_ALMA_SHELL || null; }
  function getMagicReg() { return global.LIVRO_ALMA_REGISTRO_ITENS_MAGICOS || global.LIVRO_ALMA_ITENS_MAGICOS || null; }
  function getSpecies()  { return global.LIVRO_ALMA_ESPECIES || null; }
  function getArmas()    { return global.GRIMORIO_ARMAS || null; }
  function getOrigins()  { return global.LIVRO_ALMA_ORIGENS || null; }
  function getMats()     { return global.GRIMORIO_MATERIAIS || null; }
  function getVenenos()  { return global.LIVRO_ALMA_VENENOS || null; }
  function getHubBan()   { return global.LIVRO_ALMA_BANCADAS || null; }
  function getPhb()      { return global.LIVRO_ALMA_PHB_REGRAS || null; }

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

  function fmtPo(val) {
    const econ = getEconomy();
    if (econ && typeof econ.formatPo === "function") return econ.formatPo(val);
    const cp = Math.round((Number(val) || 0) * 100);
    if (!Number.isFinite(cp) || cp === 0) return "0 po";
    const abs = Math.abs(cp);
    const po = Math.floor(abs / 100);
    const rem = abs % 100;
    const pp = Math.floor(rem / 10);
    const pc = rem % 10;
    const parts = [];
    if (po > 0) parts.push(`${po.toLocaleString("pt-BR")} po`);
    if (pp > 0) parts.push(`${pp} pp`);
    if (pc > 0) parts.push(`${pc} pc`);
    return (cp < 0 ? "−" : "") + (parts.length <= 2 ? parts.join(" e ") : `${parts[0]}, ${parts[1]} e ${parts[2]}`);
  }

  function playSfx(name) {
    const sh = getShell();
    if (sh && typeof sh.playSfx === "function") sh.playSfx(name);
  }

  function toast(html) {
    const sh = getShell();
    if (sh && typeof sh.toast === "function") sh.toast(html);
  }

  function renderThumb(itemObj, opts) {
    const art = getArt();
    if (art && typeof art.renderThumbHtml === "function") {
      return art.renderThumbHtml(itemObj, opts || { size: 40 });
    }
    return "";
  }

  function getActiveProfile(override) {
    if (override && override.character) return override;
    const st = getStore();
    return st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null;
  }

  function ensureInventory(prof) {
    const p = getActiveProfile(prof);
    if (!p) return null;
    if (!p.inventory || typeof p.inventory !== "object") p.inventory = {};
    const inv = p.inventory;
    if (!inv.currencies || typeof inv.currencies !== "object") {
      inv.currencies = { pc: 0, pp: 0, pe: 0, po: 0, pl: 0 };
    }
    if (!Array.isArray(inv.items)) inv.items = [];
    if (!Array.isArray(inv.attunedIds)) inv.attunedIds = [];
    if (!Array.isArray(inv.droppedPackIds)) inv.droppedPackIds = [];
    if (!Array.isArray(inv.containers) || !inv.containers.length) {
      inv.containers = DEFAULT_CONTAINERS.map((c) => Object.assign({}, c));
    }
    if (!inv.loadout || typeof inv.loadout !== "object") {
      inv.loadout = {
        armorId: null, armorItemId: null,
        shieldId: null, shieldItemId: null,
        mainHandId: null, offHandId: null, focusItemId: null
      };
    }
    if (!inv.herbs || typeof inv.herbs !== "object") {
      inv.herbs = { amarelo: 0, verde: 0, laranja: 0, roxo: 0, vermelho: 0, azul: 0, branco: 0, preto: 0, marrom: 0 };
    }
    const econ = getEconomy();
    const st = getStore();
    if (econ && typeof econ.ensureOrbs === "function") {
      econ.ensureOrbs(p);
    } else if (st && typeof st.normalizeOrbsMap === "function") {
      inv.orbs = st.normalizeOrbsMap(inv.orbs);
    } else if (!inv.orbs || typeof inv.orbs !== "object") {
      inv.orbs = {};
    }
    if (!inv.rawMaterials || typeof inv.rawMaterials !== "object") {
      inv.rawMaterials = {};
    }
    if (st && typeof st.unpackPendingPackItems === "function") {
      st.unpackPendingPackItems(p);
    }

    const validIds = new Set(inv.items.filter((x) => x && (Number(x.qty) || 0) > 0).map((x) => x.id));
    inv.attunedIds = Array.from(new Set(inv.attunedIds.filter((id) => validIds.has(id))));
    const validContIds = new Set(inv.containers.map((c) => c && c.id));
    inv.droppedPackIds = Array.from(new Set(inv.droppedPackIds.filter((cid) => validContIds.has(cid))));

    return inv;
  }

  function isItemInDroppedPack(prof, itemOrId) {
    const p = getActiveProfile(prof);
    if (!p || !itemOrId) return false;
    const enc = getEncumb();
    if (enc && typeof enc.isItemInDroppedContainer === "function") {
      return enc.isItemInDroppedContainer(itemOrId, p);
    }
    const st = getStore();
    if (st && typeof st.isItemInDroppedContainer === "function") {
      return st.isItemInDroppedContainer(itemOrId, p);
    }
    const inv = ensureInventory(p);
    const it = typeof itemOrId === "string" ? inv.items.find((x) => x && x.id === itemOrId) : itemOrId;
    if (!it) return false;
    return (inv.droppedPackIds || []).includes(it.containerId || "cont_mochila");
  }

  function resolveDefaultAccessibleContainerId(prof) {
    const inv = ensureInventory(prof);
    if (!inv) return "cont_mochila";
    const droppedSet = new Set(inv.droppedPackIds || []);
    const prefOrder = ["cont_mochila", "cont_cinto", "cont_corpo"];
    for (let i = 0; i < prefOrder.length; i++) {
      const id = prefOrder[i];
      if (!droppedSet.has(id) && inv.containers.some((c) => c && c.id === id)) return id;
    }
    const fallback = inv.containers.find((c) => c && !droppedSet.has(c.id));
    return fallback ? fallback.id : "cont_corpo";
  }

  function classifyItemCategory(it) {
    if (!it) return "quest";
    if (it.weaponId || it.category === "weapon") return "weapon";
    if (it.armorId || it.shieldId || it.category === "armor" || it.category === "shield") return "armor";
    if (it.focusId || it.category === "focus") return "focus";
    if (it.toolId || it.instrumentId || it.category === "tool") return "tool";
    if (it.category === "ammo" || it.powderId || it.ammoTypeId) return "ammo";
    if (it.category === "material" || it.subType === "poison_ingredient" || it.subType === "raw_material") return "material";
    if (it.category === "consumable" || it.category === "bomb" || it.poisonId || it.isConsumable) return "consumable";
    const econ = getEconomy();
    if (it.category === "clothing" || (econ && typeof econ.isClothingItem === "function" && econ.isClothingItem(it))) {
      return "clothing";
    }
    return "quest";
  }

  function getItemOrbHint(it) {
    if (!it) return null;
    const econ = getEconomy();
    if (econ && typeof econ.checkItemEnchantable === "function") {
      const chk = econ.checkItemEnchantable(it);
      if (chk && chk.ok && chk.category) return chk.category;
      return null;
    }
    const reg = getMagicReg();
    if (reg && typeof reg.resolveEssenceOrbCategory === "function") {
      const res = reg.resolveEssenceOrbCategory(it);
      if (res && res.eligible && res.category) return res.category;
    }
    return null;
  }

  function isItemShield(it) {
    return Boolean(it && (it.shieldId || it.category === "shield" || norm(it.name).includes("escudo")));
  }

  function isItemArmorOnly(it) {
    return Boolean(it && (it.armorId || it.category === "armor") && !isItemShield(it));
  }

  function syncLoadoutFromEquipped(prof) {
    const inv = ensureInventory(prof);
    if (!inv) return;

    inv.items.forEach((it) => {
      if (it && it.equipped && isItemInDroppedPack(prof, it)) {
        it.equipped = false;
      }
    });

    const eqArmor   = inv.items.find((x) => x && x.equipped && isItemArmorOnly(x));
    const eqShield  = inv.items.find((x) => x && x.equipped && isItemShield(x));
    const eqFocus   = inv.items.find((x) => x && x.equipped && classifyItemCategory(x) === "focus");
    const eqWeapons = inv.items.filter((x) => x && x.equipped && classifyItemCategory(x) === "weapon");

    const armorVal  = eqArmor  ? eqArmor.id  : null;
    const shieldVal = eqShield ? eqShield.id : null;

    inv.loadout.armorId      = armorVal;
    inv.loadout.armorItemId  = armorVal;
    inv.loadout.shieldId     = shieldVal;
    inv.loadout.shieldItemId = shieldVal;
    inv.loadout.focusItemId  = eqFocus ? eqFocus.id : null;
    inv.loadout.mainHandId   = eqWeapons[0] ? eqWeapons[0].id : null;
    inv.loadout.offHandId    = eqWeapons[1] ? eqWeapons[1].id : null;
  }

  /* --------------------------------------------------------------------------
     2. SINTONIZAÇÃO (3 SLOTS; ARTÍFICE 4/5/6) & RELÍQUIAS EQUIPADAS
     -------------------------------------------------------------------------- */
  function getMaxAttunementSlots(prof) {
    const p = getActiveProfile(prof);
    if (!p || !p.character) return 3;
    const prereq = getPrereq();
    const artLvl = prereq && typeof prereq.getClassLevel === "function"
      ? prereq.getClassLevel(p, "artifice")
      : ((p.character.classes || [])
          .filter((c) => c && norm(c.classId) === "artifice")
          .reduce((a, c) => a + (parseInt(c.level, 10) || 0), 0));

    if (artLvl >= 18) return 6;
    if (artLvl >= 14) return 5;
    if (artLvl >= 10) return 4;
    return 3;
  }

  function getItemRelicRecord(prof, itemId) {
    const st = getStore();
    if (st && typeof st.getRelicRecord === "function") return st.getRelicRecord(itemId, prof);
    return (prof && prof.relics && prof.relics.byItemId && prof.relics.byItemId[itemId]) || null;
  }

  function isItemAttunable(prof, item) {
    if (!item) return false;
    const econ = getEconomy();
    if (econ && typeof econ.isConsumableItem === "function" && econ.isConsumableItem(item)) return false;
    if (item.requiresAttunement || item.isMagic || item.magicItemId) return true;
    if (Array.isArray(item.enchantments) && item.enchantments.length > 0) return true;
    const rel = getItemRelicRecord(prof, item.id);
    if (rel && Number(rel.grau) > 0) return true;
    const cat = classifyItemCategory(item);
    return ["weapon", "armor", "focus", "clothing"].includes(cat);
  }

  function toggleItemAttunement(prof, itemId) {
    const p = getActiveProfile(prof);
    const inv = ensureInventory(p);
    const st = getStore();
    if (!p || !inv || !st || !itemId) return { ok: false };

    const item = inv.items.find((x) => x && x.id === itemId);
    if (!item) return { ok: false, reason: "Item não encontrado." };

    const isGm = Boolean(typeof st.isGmUnlocked === "function" && st.isGmUnlocked());
    const maxSlots = getMaxAttunementSlots(p);
    const isAlready = inv.attunedIds.includes(itemId);

    if (isAlready) {
      inv.attunedIds = inv.attunedIds.filter((attId) => attId !== itemId);
      st.save("inventory:unattune");
      st.notifyVitalsRecalc(p, "inventory:unattune");
      playSfx("click");
      if (getShell()) getShell().renderHeaderAndChrome();
      toast(`🔓 Sintonização encerrada com <strong>${esc(item.name)}</strong>.`);
      return { ok: true, attuned: false };
    }

    if (isItemInDroppedPack(p, item)) {
      playSfx("jam");
      toast(`🔒 <strong>${esc(item.name)}</strong> está numa mochila largada no chão. Recolha a mochila para sintonizar.`);
      return { ok: false, reason: "Item inacessível em mochila largada." };
    }

    if (!isGm && inv.attunedIds.length >= maxSlots) {
      playSfx("jam");
      toast(`🔒 Limite de Sintonização atingido (${inv.attunedIds.length}/${maxSlots}). Encerre um vínculo antes de sintonizar <strong>${esc(item.name)}</strong>.`);
      return { ok: false, reason: "Limite de sintonização atingido." };
    }

    inv.attunedIds.push(itemId);
    st.save("inventory:attune");
    st.notifyVitalsRecalc(p, "inventory:attune");
    playSfx("unlock");
    if (getShell()) getShell().renderHeaderAndChrome();
    toast(`✨ <strong>${esc(item.name)}</strong> sintonizado (${inv.attunedIds.length}/${maxSlots})!`);
    return { ok: true, attuned: true };
  }

  function renderAttunementAndRelicsBarHtml(prof, inv) {
    const maxSlots = getMaxAttunementSlots(prof);
    const attunedItems = inv.attunedIds
      .map((id) => inv.items.find((x) => x && x.id === id))
      .filter(Boolean);

    const awakenedRelics = inv.items
      .map((it) => {
        const rec = getItemRelicRecord(prof, it.id);
        return rec && Number(rec.grau) > 0 ? { item: it, rec } : null;
      })
      .filter(Boolean);

    const slotPills = [];
    for (let i = 0; i < maxSlots; i++) {
      const it = attunedItems[i] || null;
      if (it) {
        const locked = isItemInDroppedPack(prof, it);
        slotPills.push(`
          <span class="check-pill" style="border-color:var(--arcane); background:rgba(90,36,122,0.12); gap:0.32rem;">
            <span>${locked ? "🔒" : "✨"} <strong>${esc(it.name)}</strong></span>
            <button type="button" class="btn btn-ink btn-sm" style="padding:0.08rem 0.32rem; min-height:24px;" data-toggle-attune="${esc(it.id)}" title="Encerrar Sintonização">✕</button>
          </span>`);
      } else {
        slotPills.push(`<span class="tag-chip" style="border-style:dashed; opacity:0.75;">◇ Espaço ${i + 1} Livre</span>`);
      }
    }

    return `
      <div class="feature-card" style="border-left-color:var(--arcane); margin-bottom:0.55rem; padding:0.48rem 0.6rem;">
        <div class="box-header" style="margin-bottom:0.28rem;">
          <strong style="font-size:0.84rem;">✨ Sintonização (${attunedItems.length}/${maxSlots}) &amp; Relíquias Despertadas (${awakenedRelics.length})</strong>
          ${awakenedRelics.length ? `<button type="button" id="btn-inv-goto-relics" class="btn btn-ink btn-sm">✨ Abrir Relíquias</button>` : ""}
        </div>
        <div class="tag-list" style="gap:0.35rem;">
          ${slotPills.join("")}
        </div>
        ${awakenedRelics.length ? `
          <div class="tag-list" style="margin-top:0.35rem; padding-top:0.3rem; border-top:1px dashed var(--border);">
            ${awakenedRelics.map(({ item, rec }) => `
              <span class="badge ${Number(rec.grau) >= 2 ? "badge-wax" : "badge-gold"}">
                ${item.equipped ? "⚔️ " : ""}✨ ${esc(rec.customName || item.name)} (Grau ${GRAU_ROMAN[rec.grau] || rec.grau})
              </span>`).join("")}
          </div>` : ""}
      </div>`;
  }

  /* --------------------------------------------------------------------------
     3. CÁLCULO DE CARGA (UNIFICADO COM ENCUMBRANCE-ENGINE & LARGAR MOCHILA)
     -------------------------------------------------------------------------- */
  function computeWeightSummary(prof) {
    const enc = getEncumb();
    if (enc && typeof enc.computeProfileEncumbrance === "function") {
      const r = enc.computeProfileEncumbrance(prof);
      if (r && Number.isFinite(Number(r.maxKg))) return r;
    }

    const inv = ensureInventory(prof);
    const st = getStore();
    const prereq = getPrereq();
    const spApi = getSpecies();
    const ch = (prof && prof.character) || {};

    const eff = prereq && typeof prereq.getEffectiveAttributes === "function"
      ? prereq.getEffectiveAttributes(prof)
      : null;
    const attrs = (eff && eff.finals) || ch.finalAttrs || ch.baseAttrs || { FOR: 10, CON: 10 };

    const sp = spApi && spApi.getById ? spApi.getById(ch.speciesId) : null;
    const sizeMultMap = { "Miúdo": 0.5, "Pequeno": 1, "Médio": 1, "Grande": 2, "Enorme": 4, "Imenso": 8 };
    const sizeMult = sizeMultMap[ch.size || "Médio"] || 1;
    const spCarryMult = (sp && Number(sp.carryMultiplier) > 1) ? Number(sp.carryMultiplier) : 1;
    const maxKg = Math.max(10, Math.round(10 * ((Number(attrs.FOR) || 10) + (Number(attrs.CON) || 10)) * sizeMult * spCarryMult));

    const extraDimIds = new Set(inv.containers.filter((c) => c && (c.extradimensional || c.weightless)).map((c) => c.id));
    const uncarriedIds = new Set(inv.containers.filter((c) => c && c.carried === false).map((c) => c.id));
    const droppedIds = new Set(inv.droppedPackIds || []);

    let itemsKg = 0;
    let lockedItemCount = 0;
    inv.items.forEach((it) => {
      if (!it || (Number(it.qty) || 0) <= 0) return;
      const cid = it.containerId || "cont_mochila";
      if (droppedIds.has(cid)) { lockedItemCount++; return; }
      if (!it.equipped && (extraDimIds.has(cid) || uncarriedIds.has(cid))) return;
      itemsKg += (Number(it.weightKg) || 0) * Math.max(1, Number(it.qty) || 1);
    });

    const cur = inv.currencies || {};
    const coinCount = (Number(cur.pc) || 0) + (Number(cur.pp) || 0) + (Number(cur.pe) || 0) + (Number(cur.po) || 0) + (Number(cur.pl) || 0);
    const countCoinWeight = !st || typeof st.isRuleEnabled !== "function" || st.isRuleEnabled("optPesoMoedas") !== false;
    const coinsKg = countCoinWeight ? Math.round((coinCount / 100) * 100) / 100 : 0;
    const currentKg = Math.round((itemsKg + coinsKg) * 100) / 100;
    const pct = Math.round((currentKg / maxKg) * 100);

    return {
      currentKg,
      itemsKg: Math.round(itemsKg * 100) / 100,
      coinsKg,
      maxKg,
      pct,
      powerfulBuild: spCarryMult > 1,
      overloaded: currentKg > maxKg,
      droppedInCombat: droppedIds.size > 0,
      droppedKg: 0,
      droppedNames: [],
      lockedItemCount
    };
  }

  /* --------------------------------------------------------------------------
     4. PONTE ECONÔMICA & ESTOQUE (65 ORBES 12+1 & MATERIAIS)
     -------------------------------------------------------------------------- */
  function getTotalGoldPo(profOverride) {
    const p = getActiveProfile(profOverride);
    const inv = ensureInventory(p);
    if (!inv) return 0;
    const econ = getEconomy();
    if (econ && typeof econ.getTotalGoldPo === "function") return econ.getTotalGoldPo(p);
    const c = inv.currencies;
    const copper = (Number(c.pc) || 0) + (Number(c.pp) || 0) * 10 + (Number(c.pe) || 0) * 50 + (Number(c.po) || 0) * 100 + (Number(c.pl) || 0) * 1000;
    return Math.round((copper / 100) * 100) / 100;
  }

  function canAffordPo(costPo, profOverride) {
    const p = getActiveProfile(profOverride);
    const econ = getEconomy();
    if (econ && typeof econ.canAffordPo === "function") return econ.canAffordPo(costPo, p);
    return getTotalGoldPo(p) + 0.0001 >= (Number(costPo) || 0);
  }

  function spendPo(costPo, profOverride, label) {
    const p = getActiveProfile(profOverride);
    const econ = getEconomy();
    if (econ && typeof econ.spendMoney === "function") {
      return econ.spendMoney(Number(costPo) || 0, "po", { profile: p, reason: "inventory:spend", label: label || "Compra no Inventário" });
    }
    const st = getStore();
    if (!p || !st) return { ok: false, reason: "Nenhum perfil ativo." };
    const inv = ensureInventory(p);
    const needCopper = Math.round((Number(costPo) || 0) * 100);
    const cur = inv.currencies;
    const haveCopper = (Number(cur.pc) || 0) + (Number(cur.pp) || 0) * 10 + (Number(cur.pe) || 0) * 50 + (Number(cur.po) || 0) * 100 + (Number(cur.pl) || 0) * 1000;
    if (haveCopper < needCopper) return { ok: false, reason: "Moedas insuficientes." };
    let rem = haveCopper - needCopper;
    cur.pl = Math.floor(rem / 1000); rem %= 1000;
    cur.po = Math.floor(rem / 100);  rem %= 100;
    cur.pp = Math.floor(rem / 10);   rem %= 10;
    cur.pe = 0;
    cur.pc = rem;
    st.save("inventory:spend");
    return { ok: true };
  }

  function setCurrency(coinKey, amount, profOverride) {
    const p = getActiveProfile(profOverride);
    const econ = getEconomy();
    if (econ && typeof econ.setCurrency === "function") return econ.setCurrency(coinKey, amount, p);
    const inv = ensureInventory(p);
    if (!inv || !["pc", "pp", "pe", "po", "pl"].includes(coinKey)) return false;
    inv.currencies[coinKey] = Math.max(0, parseInt(amount, 10) || 0);
    if (getStore()) getStore().save("inventory:set-currency");
    return true;
  }

  function addCurrency(deltaObj, profOverride) {
    const p = getActiveProfile(profOverride);
    const econ = getEconomy();
    if (econ && typeof econ.addCurrencies === "function") return econ.addCurrencies(deltaObj, p, "inventory:add-currency");
    const inv = ensureInventory(p);
    if (!inv || !deltaObj) return false;
    ["pc", "pp", "pe", "po", "pl"].forEach((k) => {
      if (deltaObj[k]) inv.currencies[k] = Math.max(0, (Number(inv.currencies[k]) || 0) + Number(deltaObj[k]));
    });
    if (getStore()) getStore().save("inventory:add-currency");
    return true;
  }

  function addItem(itemObj, profOverride) {
    const p = getActiveProfile(profOverride);
    const st = getStore();
    if (!p || !st || !itemObj) return null;

    const spec = Object.assign({}, itemObj);
    if (!spec.containerId) {
      spec.containerId = resolveDefaultAccessibleContainerId(p);
    }

    const res = typeof st.addItemToInventory === "function" ? st.addItemToInventory(spec, p) : null;
    if (res && res.ok === false) {
      playSfx("jam");
      toast(`⚠️ ${esc(res.reason || "Não foi possível guardar o item neste recipiente.")}`);
      return null;
    }
    if (!res) {
      const inv = ensureInventory(p);
      const entry = Object.assign({
        id: `itm_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
        qty: 1, weightKg: 0.5, valuePo: 0, containerId: spec.containerId
      }, spec);
      inv.items.unshift(entry);
      st.save("inventory:add-item");
      st.evaluateBloomUnlocks(p, { silent: false });
      return entry;
    }
    st.evaluateBloomUnlocks(p, { silent: false });
    return res.item || res;
  }

  function getMaterialStockCount(matId, profOverride) {
    const p = getActiveProfile(profOverride);
    const inv = ensureInventory(p);
    if (!inv || !matId) return 0;
    const direct = Math.max(0, parseInt(inv.rawMaterials[matId], 10) || 0);
    const fromItems = inv.items
      .filter((it) => it && it.subType === "raw_material" && it.materialId === matId && !isItemInDroppedPack(p, it))
      .reduce((acc, it) => acc + Math.max(0, parseInt(it.qty, 10) || 0), 0);
    return direct + fromItems;
  }

  function hasMaterialStock(matId, qty, profOverride) {
    return getMaterialStockCount(matId, profOverride) >= Math.max(1, parseInt(qty, 10) || 1);
  }

  function consumeMaterialStock(matId, qty, profOverride) {
    const p = getActiveProfile(profOverride);
    const inv = ensureInventory(p);
    let rem = Math.max(1, parseInt(qty, 10) || 1);
    if (!inv || getMaterialStockCount(matId, p) < rem) return false;

    const direct = Math.max(0, parseInt(inv.rawMaterials[matId], 10) || 0);
    if (direct > 0) {
      const take = Math.min(direct, rem);
      inv.rawMaterials[matId] = direct - take;
      rem -= take;
    }
    for (let i = 0; i < inv.items.length && rem > 0; i++) {
      const it = inv.items[i];
      if (it && it.subType === "raw_material" && it.materialId === matId && !isItemInDroppedPack(p, it) && (Number(it.qty) || 0) > 0) {
        const take = Math.min(Number(it.qty), rem);
        it.qty -= take;
        rem -= take;
      }
    }
    inv.items = inv.items.filter((x) => x && (Number(x.qty) || 0) > 0);
    if (getStore()) getStore().save("inventory:consume-mat");
    return rem === 0;
  }

  function getOrbStockCount(rarityId, categoryOrProf, profOverride) {
    const econ = getEconomy();
    if (econ && typeof econ.getOrbCount === "function") {
      if (categoryOrProf && typeof categoryOrProf === "object") return econ.getOrbCount(rarityId, "all", categoryOrProf);
      return econ.getOrbCount(rarityId, categoryOrProf || "all", profOverride);
    }
    return 0;
  }

  function hasOrbStock(rarityId, categoryOrProf, profOverride) {
    const econ = getEconomy();
    if (econ) {
      if (typeof categoryOrProf === "string") return econ.hasOrbForCategory(rarityId, categoryOrProf, 1, profOverride);
      return econ.hasOrb(rarityId, 1, categoryOrProf);
    }
    return false;
  }

  function consumeOrbStock(rarityId, categoryOrProf, profOverride) {
    const econ = getEconomy();
    if (econ && typeof econ.consumeOrb === "function") {
      if (typeof categoryOrProf === "string") return econ.consumeOrb(rarityId, 1, profOverride, categoryOrProf).ok;
      return econ.consumeOrb(rarityId, 1, profOverride).ok;
    }
    return false;
  }

  function getPowderCount(powderId, profOverride) {
    const p = getActiveProfile(profOverride);
    const inv = ensureInventory(p);
    if (!inv) return 0;
    return inv.items
      .filter((it) => it && it.subType === "powder" && it.powderId === powderId && !isItemInDroppedPack(p, it))
      .reduce((acc, it) => acc + Math.max(0, parseInt(it.qty, 10) || 0), 0);
  }

  function equipInventoryItem(prof, item) {
    const p = getActiveProfile(prof);
    const inv = ensureInventory(p);
    const st = getStore();
    const spApi = getSpecies();
    if (!p || !inv || !item || !st) return;

    const target = typeof item === "string" ? inv.items.find((x) => x && x.id === item) : item;
    if (!target) return;

    if (isItemInDroppedPack(p, target)) {
      playSfx("jam");
      toast(`🔒 <strong>${esc(target.name)}</strong> está numa mochila largada no chão e está inacessível. Recolha a mochila primeiro.`);
      return;
    }

    const nextEquipped = !target.equipped;

    if (nextEquipped && isItemArmorOnly(target)) {
      const sp = spApi && spApi.getById ? spApi.getById(p.character.speciesId) : null;
      const blocksArmor = Boolean((sp && sp.mechanics && sp.mechanics.blocksArmor) || norm(p.character.speciesId) === "tortuga");
      if (blocksArmor) {
        playSfx("jam");
        toast("🐢 <strong>Tortugas não podem vestir armaduras</strong> devido ao casco natural (CA 17 fixa). Escudos e Roupas/Capas são permitidos!");
        return;
      }
    }

    if (nextEquipped && (isItemArmorOnly(target) || isItemShield(target))) {
      const targetIsShield = isItemShield(target);
      inv.items.forEach((other) => {
        if (!other || other.id === target.id || !other.equipped) return;
        if (targetIsShield && isItemShield(other)) other.equipped = false;
        if (!targetIsShield && isItemArmorOnly(other)) other.equipped = false;
      });
    }

    target.equipped = nextEquipped;
    if (nextEquipped) {
      target.containerId = "cont_corpo";
    } else if (target.containerId === "cont_corpo") {
      target.containerId = resolveDefaultAccessibleContainerId(p);
    }

    syncLoadoutFromEquipped(p);
    st.save("inventory:equip");
    st.notifyVitalsRecalc(p, "inventory:equip");
    playSfx("click");
    if (getShell()) getShell().renderHeaderAndChrome();
    toast(`${nextEquipped ? "⚔️ Equipou" : "🎒 Guardou"} <strong>${esc(target.name)}</strong>!`);
  }

  /* --------------------------------------------------------------------------
     5. MODAL DE TRANSFERÊNCIA QR ENTRE JOGADORES (`LA4:XFER`)
     -------------------------------------------------------------------------- */
  function openTransferQrModal(prof, container) {
    const sh = getShell();
    const qr = getQr();
    const st = getStore();
    if (!sh || !qr || !st) { toast("⚠️ Motor QR indisponível."); return; }

    const inv = ensureInventory(prof);
    const cur = inv.currencies || {};
    const sendableItems = inv.items.filter((it) => it && (Number(it.qty) || 0) > 0 && !it.equipped && !isItemInDroppedPack(prof, it));
    const lockedCount = inv.items.filter((it) => it && (Number(it.qty) || 0) > 0 && isItemInDroppedPack(prof, it)).length;

    const body = sh.openDialog("Transferir Itens / Moedas via QR", `
      <div class="no-glossary">
        <p class="muted-note" style="margin-bottom:0.5rem;">Escolha moedas e/ou itens acessíveis (não equipados) para enviar a outro jogador na mesa.</p>
        ${lockedCount > 0 ? `<div class="lock-notice" style="margin-bottom:0.5rem; font-size:0.76rem;">${lockedCount} item(ns) dentro de mochila largada não aparecem aqui até a mochila ser recolhida.</div>` : ""}
        <div class="parchment-box" style="margin-bottom:0.55rem;">
          <div class="mini-label" style="margin-bottom:0.3rem;">Moedas a Enviar</div>
          <div class="field-pair" style="grid-template-columns: repeat(auto-fit, minmax(84px, 1fr));">
            <label for="xf-pl">PL (${cur.pl || 0})<input type="number" id="xf-pl" min="0" max="${cur.pl || 0}" value="0"></label>
            <label for="xf-po">PO (${cur.po || 0})<input type="number" id="xf-po" min="0" max="${cur.po || 0}" value="0"></label>
            <label for="xf-pe">PE (${cur.pe || 0})<input type="number" id="xf-pe" min="0" max="${cur.pe || 0}" value="0"></label>
            <label for="xf-pp">PP (${cur.pp || 0})<input type="number" id="xf-pp" min="0" max="${cur.pp || 0}" value="0"></label>
            <label for="xf-pc">PC (${cur.pc || 0})<input type="number" id="xf-pc" min="0" max="${cur.pc || 0}" value="0"></label>
          </div>
        </div>
        <div class="parchment-box" style="margin-bottom:0.55rem;">
          <div class="mini-label" style="margin-bottom:0.3rem;">📦 Itens a Enviar</div>
          ${sendableItems.length ? `
            <div style="display:flex; flex-direction:column; gap:0.25rem;">
              ${sendableItems.map((it) => `
                <label class="vault-item" for="xf-it-${esc(it.id)}" style="margin:0; cursor:pointer;">
                  <span><input type="checkbox" id="xf-it-${esc(it.id)}" name="xferItem" value="${esc(it.id)}"> <strong>${esc(it.name)}</strong> (disp.: ${it.qty})</span>
                  <input type="number" id="xf-qty-${esc(it.id)}" min="1" max="${it.qty}" value="1" style="width:60px;" onclick="event.stopPropagation();">
                </label>`).join("")}
            </div>` : `<div class="muted-note">Nenhum item acessível disponível para envio.</div>`}
        </div>
        <label for="xf-note" class="mini-label" style="display:block;">Bilhete / Motivo (opcional)
          <input type="text" id="xf-note" placeholder="Ex.: Divisão do saque" style="width:100%; margin-top:0.2rem;">
        </label>
        <div style="text-align:right; margin-top:0.7rem;">
          <button type="button" id="btn-xf-generate" class="btn btn-gold">📷 Gerar QR de Transferência</button>
        </div>
      </div>
    `, "modal-md");
    if (!body) return;

    body.querySelector("#btn-xf-generate").onclick = () => {
      const coins = {
        pl: Math.min(cur.pl || 0, Math.max(0, parseInt(body.querySelector("#xf-pl").value, 10) || 0)),
        po: Math.min(cur.po || 0, Math.max(0, parseInt(body.querySelector("#xf-po").value, 10) || 0)),
        pe: Math.min(cur.pe || 0, Math.max(0, parseInt(body.querySelector("#xf-pe").value, 10) || 0)),
        pp: Math.min(cur.pp || 0, Math.max(0, parseInt(body.querySelector("#xf-pp").value, 10) || 0)),
        pc: Math.min(cur.pc || 0, Math.max(0, parseInt(body.querySelector("#xf-pc").value, 10) || 0))
      };
      const hasCoins = Object.values(coins).some((v) => v > 0);
      const pickedItems = [];
      body.querySelectorAll("input[name='xferItem']:checked").forEach((chk) => {
        const it = inv.items.find((x) => x && x.id === chk.value);
        if (!it || isItemInDroppedPack(prof, it)) return;
        const qEl = body.querySelector(`#xf-qty-${it.id}`);
        pickedItems.push({ ref: it, qty: Math.min(Number(it.qty) || 1, Math.max(1, parseInt(qEl && qEl.value, 10) || 1)) });
      });

      if (!hasCoins && !pickedItems.length) { playSfx("jam"); toast("⚠️ Selecione moedas ou itens."); return; }

      ["pl", "po", "pe", "pp", "pc"].forEach((k) => { cur[k] = Math.max(0, (Number(cur[k]) || 0) - coins[k]); });
      const payloadItems = [];
      pickedItems.forEach(({ ref, qty }) => {
        const cleanCopy = Object.assign({}, ref, { id: undefined, qty, equipped: false, containerId: "cont_mochila" });
        delete cleanCopy.id;
        payloadItems.push(cleanCopy);
        ref.qty = (Number(ref.qty) || 1) - qty;
      });
      inv.items = inv.items.filter((x) => x && (Number(x.qty) || 0) > 0);
      const validIds = new Set(inv.items.map((x) => x.id));
      inv.attunedIds = inv.attunedIds.filter((attId) => validIds.has(attId));

      syncLoadoutFromEquipped(prof);
      st.save("inventory:xfer-out");
      st.emit("economy:changed", { profileId: prof.id });
      playSfx("coin");

      const rawCode = qr.buildTransferPacket({
        from: prof.character.name || "Aliado",
        coins: hasCoins ? coins : null,
        items: payloadItems,
        note: body.querySelector("#xf-note").value.trim()
      });

      sh.closeDialog();
      sh.renderHeaderAndChrome();
      render(prof, container);
      qr.showQrModal({ type: "XFER", rawCode, title: `🤝 Transferência de ${prof.character.name}`, subtitle: "Peça ao destinatário para ler pelo botão 📷 no topo." });
    };
  }

  /* --------------------------------------------------------------------------
     6. MODAL "+ ADICIONAR ITEM" (COM PEÇAS-BASE DE ORBES & 7 PACOTES PHB)
     -------------------------------------------------------------------------- */
  function mergeGearCatalog(phbApi, econ) {
    const out = [];
    const seen = new Set();
    const pushList = (arr) => {
      if (!Array.isArray(arr)) return;
      arr.forEach((g) => {
        if (!g || !g.name) return;
        const key = norm(g.name);
        if (seen.has(key)) return;
        seen.add(key);
        out.push(g);
      });
    };
    if (econ && Array.isArray(econ.ADVENTURING_GEAR_DB)) pushList(econ.ADVENTURING_GEAR_DB);
    if (phbApi && Array.isArray(phbApi.ADVENTURING_GEAR_DB)) pushList(phbApi.ADVENTURING_GEAR_DB);
    return out;
  }

  function openAddItemModal(prof, container) {
    const sh = getShell();
    const st = getStore();
    const armApi = getArmas();
    const origApi = getOrigins();
    const phbApi = getPhb();
    const econ = getEconomy();
    if (!sh || !st) return;

    const weaponsAll = armApi && typeof armApi.getAll === "function" ? armApi.getAll() : [];
    const toolsAll = [].concat(
      (origApi && Array.isArray(origApi.TOOLS_DB)) ? origApi.TOOLS_DB : [],
      (origApi && Array.isArray(origApi.INSTRUMENTS_DB)) ? origApi.INSTRUMENTS_DB : []
    );
    const gearAll = mergeGearCatalog(phbApi, econ);
    const packsAll = Array.isArray(st.EQUIPMENT_PACKS_DB) ? st.EQUIPMENT_PACKS_DB : [];

    const body = sh.openDialog("🎒 Adicionar Item ou Pacote", `
      <div class="segmented wrap" id="inv-add-tabs" style="margin-bottom:0.65rem;">
        <button type="button" class="seg-btn active" data-add-mode="equip">⚔️ Armas e Defesas</button>
        <button type="button" class="seg-btn" data-add-mode="pack">🎒 Pacotes</button>
        <button type="button" class="seg-btn" data-add-mode="tool">🛠️ Ferramentas</button>
        <button type="button" class="seg-btn" data-add-mode="gear">⛺ Aventura e Bases</button>
        <button type="button" class="seg-btn" data-add-mode="custom">✏️ Livre</button>
      </div>
      <div id="inv-add-body"></div>
    `, "modal-md");
    if (!body) return;

    let mode = "equip";
    const renderModalBody = () => {
      const box = body.querySelector("#inv-add-body");
      body.querySelectorAll("#inv-add-tabs [data-add-mode]").forEach((b) => b.classList.toggle("active", b.dataset.addMode === mode));

      if (mode === "equip") {
        box.innerHTML = `
          <label for="inv-pick-equip" class="mini-label" style="display:block;">Equipamento:
            <select id="inv-pick-equip" style="width:100%; margin-top:0.2rem;">
              ${weaponsAll.map((w) => `<option value="${esc(w.id)}">[${esc(w.group)}] ${esc(w.name)} (${fmtPo(w.costPo || w.pricePo || 0)} • ${w.weightKg || 1} kg)</option>`).join("")}
            </select>
          </label>
          <div style="text-align:right; margin-top:0.75rem;">
            <button type="button" id="btn-inv-confirm-equip" class="btn btn-gold">+ Adicionar ao Inventário</button>
          </div>`;
        box.querySelector("#btn-inv-confirm-equip").onclick = () => {
          const wid = box.querySelector("#inv-pick-equip").value;
          const w = weaponsAll.find((x) => x.id === wid);
          if (!w) return;
          const kind = w.itemKind || (w.group === "Armaduras" ? "armor" : (w.group === "Escudos" ? "shield" : (w.group === "Focos" ? "focus" : "weapon")));
          const added = addItem({
            name: w.name, category: kind,
            weaponId: kind === "weapon" ? w.id : null, armorId: kind === "armor" ? w.id : null,
            shieldId: kind === "shield" ? w.id : null, focusId: kind === "focus" ? w.id : null,
            armorCategory: w.armorCategory || "", baseAC: w.baseAC || null, acBonus: w.acBonus || null,
            materials: [w.defaultMaterial || "ferro"], qty: 1, weightKg: Number(w.weightKg) || 1,
            valuePo: Number(w.costPo || w.pricePo) || 5, nonStackable: true,
            desc: w.damageDie ? `${w.damageDie} ${w.damageType || ""}${w.baseMastery ? ` • Maestria: ${w.baseMastery}` : ""}` : (w.desc || "")
          }, prof);
          if (!added) return;
          playSfx("coin"); sh.closeDialog(); sh.renderHeaderAndChrome(); render(prof, container);
          toast(`⚔️ <strong>${esc(w.name)}</strong> adicionado!`);
        };
      } else if (mode === "pack") {
        box.innerHTML = `
          <p class="muted-note" style="margin-bottom:0.45rem;">O Pacote escolhido vira um <strong>Recipiente separado</strong> que divide a carga total com a Mochila, com todos os seus itens já listados individualmente dentro dele.</p>
          <label for="inv-pick-pack" class="mini-label" style="display:block;">Pacote de Equipamento:
            <select id="inv-pick-pack" style="width:100%; margin-top:0.2rem;">
              ${packsAll.map((pk) => `<option value="${esc(pk.id)}">${esc(pk.name)} (${fmtPo(pk.valuePo)} • ${pk.contents.length} itens)</option>`).join("")}
            </select>
          </label>
          <div id="inv-pack-preview" class="feature-card" style="margin-top:0.5rem; font-size:0.78rem;"></div>
          <div style="text-align:right; margin-top:0.75rem;">
            <button type="button" id="btn-inv-confirm-pack" class="btn btn-gold">+ Adicionar como Recipiente</button>
          </div>`;

        const renderPrev = () => {
          const pk = packsAll.find((p) => p.id === box.querySelector("#inv-pick-pack").value) || packsAll[0];
          const prevEl = box.querySelector("#inv-pack-preview");
          if (pk && prevEl) {
            prevEl.innerHTML = `<strong>${pk.icon} Conteúdo de ${esc(pk.name)}:</strong><br>${pk.contents.map((c) => `${c.qty}× ${esc(c.name)}`).join(" • ")}`;
          }
        };
        box.querySelector("#inv-pick-pack").onchange = renderPrev;
        renderPrev();

        box.querySelector("#btn-inv-confirm-pack").onclick = () => {
          const pkId = box.querySelector("#inv-pick-pack").value;
          const res = st.unpackEquipmentPack(pkId, prof);
          if (res && res.ok) {
            playSfx("unlock");
            sh.closeDialog();
            sh.renderHeaderAndChrome();
            render(prof, container);
            toast(`${res.packDef.icon} <strong>${esc(res.container.name)}</strong> criado como recipiente com ${res.items.length} tipos de item!`);
          }
        };
      } else if (mode === "tool") {
        box.innerHTML = `
          <label for="inv-pick-tool" class="mini-label" style="display:block;">Ferramenta ou Instrumento Musical:
            <select id="inv-pick-tool" style="width:100%; margin-top:0.2rem;">
              ${toolsAll.map((t) => `<option value="${esc(t.id)}">${esc(t.name)} (${fmtPo(t.costPo || 10)} • ${t.weightKg || 1} kg)</option>`).join("")}
            </select>
          </label>
          <div style="text-align:right; margin-top:0.75rem;">
            <button type="button" id="btn-inv-confirm-tool" class="btn btn-gold">+ Adicionar Kit / Instrumento</button>
          </div>`;
        box.querySelector("#btn-inv-confirm-tool").onclick = () => {
          const tid = box.querySelector("#inv-pick-tool").value;
          const t = toolsAll.find((x) => x.id === tid);
          if (!t) return;
          const isInst = String(t.id).startsWith("inst_");
          const added = addItem({
            name: t.name, category: "tool", subType: isInst ? "instrument" : "tool",
            toolId: isInst ? null : t.id, instrumentId: isInst ? t.id : null,
            qty: 1, weightKg: Number(t.weightKg) || 1, valuePo: Number(t.costPo) || 10,
            desc: t.desc || (isInst ? "Instrumento Musical físico." : "Ferramenta de ofício.")
          }, prof);
          if (!added) return;
          playSfx("coin"); sh.closeDialog(); sh.renderHeaderAndChrome(); render(prof, container);
          toast(`🛠️ <strong>${esc(t.name)}</strong> guardado!`);
        };
      } else if (mode === "gear") {
        box.innerHTML = `
          <label for="inv-pick-gear" class="mini-label" style="display:block;">Equipamento de Aventura, Roupas &amp; Bases para Orbes:
            <select id="inv-pick-gear" style="width:100%; margin-top:0.2rem;">
              ${gearAll.map((g) => {
                const orbCat = getItemOrbHint(g);
                const prefix = orbCat ? `${orbCat.icon} ` : (g.category === "consumable" ? "🧪 " : "🎒 ");
                return `<option value="${esc(g.id)}">${prefix}${esc(g.name)} (${fmtPo(g.costPo)} • ${g.weightKg} kg)</option>`;
              }).join("")}
            </select>
          </label>
          <div id="inv-gear-orb-hint" class="muted-note" style="font-size:0.76rem; margin-top:0.35rem;"></div>
          <div style="text-align:right; margin-top:0.75rem;">
            <button type="button" id="btn-inv-confirm-gear" class="btn btn-gold">+ Adicionar Item</button>
          </div>`;
        const renderGearHint = () => {
          const g = gearAll.find((x) => x.id === box.querySelector("#inv-pick-gear").value);
          const hintEl = box.querySelector("#inv-gear-orb-hint");
          if (!g || !hintEl) return;
          const orbCat = getItemOrbHint(g);
          hintEl.innerHTML = orbCat
            ? `🔮 Elegível para encantamento com <strong>${orbCat.icon} ${esc(orbCat.label)}</strong> (ou 🌟 Universal). ${esc(g.desc || "")}`
            : `🧪 Item consumível (não encantável com Orbes). ${esc(g.desc || "")}`;
        };
        box.querySelector("#inv-pick-gear").onchange = renderGearHint;
        renderGearHint();

        box.querySelector("#btn-inv-confirm-gear").onclick = () => {
          const gid = box.querySelector("#inv-pick-gear").value;
          const g = gearAll.find((x) => x.id === gid);
          if (!g) return;
          const isCloth = g.category === "clothing" || (econ && econ.isClothingItem(g));
          const isCons = g.category === "consumable" ||
            /\b(pocao|antitoxina|acido|fogo alquimico|agua benta|racao|racoes|tocha|estrepes|esferas de metal)\b/.test(norm(g.name));
          const added = addItem({
            name: g.name,
            category: isCloth ? "clothing" : (isCons ? "consumable" : "quest"),
            isConsumable: isCons,
            qty: 1, weightKg: Number(g.weightKg) || 0.5, valuePo: Number(g.costPo) || 1,
            nonStackable: !isCons, desc: g.desc || ""
          }, prof);
          if (!added) return;
          playSfx("coin"); sh.closeDialog(); render(prof, container);
          toast(`🎒 <strong>${esc(g.name)}</strong> adicionado!`);
        };
      } else {
        box.innerHTML = `
          <div class="field-pair">
            <label for="inv-c-name">Nome do Item *<input type="text" id="inv-c-name" placeholder="Ex.: Tapete Persa, Anel de Prata, Máscara"></label>
            <label for="inv-c-cat">Categoria
              <select id="inv-c-cat">
                <option value="quest">Geral / Maravilhoso (Encantável)</option>
                <option value="clothing">🧥 Roupas &amp; Vestes (Robe/Capa/Bota)</option>
                <option value="consumable">🧪 Consumível / Poção (Sem Orbe)</option>
                <option value="weapon">⚔️ Arma</option>
                <option value="armor">🛡️ Armadura / Escudo</option>
                <option value="focus">🔮 Foco de Conjuração</option>
                <option value="tool">🛠️ Ferramenta / Instrumento</option>
                <option value="ammo">🏹 Munição / Pólvora (Sem Orbe)</option>
              </select>
            </label>
          </div>
          <div class="three-col-layout" style="margin-top:0.45rem;">
            <label for="inv-c-qty" class="mini-label">Qtd.<input type="number" id="inv-c-qty" min="1" value="1" style="width:100%;"></label>
            <label for="inv-c-kg" class="mini-label">Peso (kg)<input type="number" id="inv-c-kg" min="0" step="0.1" value="0.5" style="width:100%;"></label>
            <label for="inv-c-po" class="mini-label">Valor (po)<input type="number" id="inv-c-po" min="0" step="0.5" value="1" style="width:100%;"></label>
          </div>
          <label for="inv-c-desc" class="mini-label" style="display:block; margin-top:0.45rem;">Descrição
            <input type="text" id="inv-c-desc" placeholder="Efeito, notas ou origem..." style="width:100%; margin-top:0.2rem;">
          </label>
          <div style="text-align:right; margin-top:0.75rem;">
            <button type="button" id="btn-inv-confirm-custom" class="btn btn-gold">+ Salvar Item</button>
          </div>`;
        box.querySelector("#btn-inv-confirm-custom").onclick = () => {
          const name = box.querySelector("#inv-c-name").value.trim();
          if (!name) { toast("⚠️ Informe o nome do item."); return; }
          const cat = box.querySelector("#inv-c-cat").value;
          const isCons = cat === "consumable" || cat === "ammo";
          const added = addItem({
            name, category: cat,
            isConsumable: isCons,
            qty: Math.max(1, parseInt(box.querySelector("#inv-c-qty").value, 10) || 1),
            weightKg: Math.max(0, Number(box.querySelector("#inv-c-kg").value) || 0),
            valuePo: Math.max(0, Number(box.querySelector("#inv-c-po").value) || 0),
            nonStackable: cat === "clothing",
            desc: box.querySelector("#inv-c-desc").value.trim()
          }, prof);
          if (!added) return;
          playSfx("coin"); sh.closeDialog(); render(prof, container);
          toast(`📦 <strong>${esc(name)}</strong> adicionado!`);
        };
      }
    };

    body.querySelectorAll("#inv-add-tabs [data-add-mode]").forEach((b) => {
      b.onclick = () => { mode = b.dataset.addMode; renderModalBody(); };
    });
    renderModalBody();
  }

  /* --------------------------------------------------------------------------
     7. SUB-ABA: MERCADO DE VIAGEM (±50% FIXO + ARTE HiDPI)
     -------------------------------------------------------------------------- */
  function renderTravelMarketSub(prof, inv, body, rootContainer) {
    const econ = getEconomy();
    const st = getStore();
    const sh = getShell();
    const catalog = econ && typeof econ.getMundaneShopCatalog === "function" ? econ.getMundaneShopCatalog() : [];
    const groups = ["ALL"].concat(Array.from(new Set(catalog.map((c) => c.shopGroup))));
    const buyMult = (econ && econ.TRAVEL_MARKET_BUY_MULT) || 2.5;
    const sellMult = (econ && econ.TRAVEL_MARKET_SELL_MULT) || 0.25;
    const totalGold = getTotalGoldPo(prof);
    const q = norm(ui.marketSearch);

    const filteredBuy = catalog.filter((c) => {
      if (ui.marketGroup !== "ALL" && c.shopGroup !== ui.marketGroup) return false;
      if (q && !norm(`${c.name} ${c.shopGroup} ${c.subGroup} ${c.desc}`).includes(q)) return false;
      return true;
    });

    const sellableItems = inv.items.filter((it) => {
      if (!it || (Number(it.qty) || 0) <= 0) return false;
      if (q && !norm(`${it.name} ${it.desc || ""}`).includes(q)) return false;
      return true;
    });

    body.innerHTML = `
      <div class="parchment-box">
        <div class="la-split-bar" style="margin-bottom:0.55rem;">
          <div class="la-bar-left" style="flex-direction:column; align-items:flex-start; gap:0.15rem;">
            <h3 style="margin:0;">Mercado de Viagem</h3>
            <p class="muted-note" style="margin:0; font-size:0.78rem;">Mercado emergencial de campanha.</p>
          </div>
          <div class="la-bar-right">
            <div class="segmented">
              <button type="button" class="seg-btn ${ui.marketMode === "buy" ? "active" : ""}" data-mkt-mode="buy">Comprar</button>
              <button type="button" class="seg-btn ${ui.marketMode === "sell" ? "active" : ""}" data-mkt-mode="sell">Vender</button>
            </div>
          </div>
        </div>

        <div class="la-filter-strip" style="margin-bottom:0.6rem;">
          <input type="text" id="mkt-search-inp" placeholder="Buscar no Mercado de Viagem..." value="${esc(ui.marketSearch)}">
          ${ui.marketMode === "buy" ? `
            <select id="mkt-group-sel">
              ${groups.map((g) => `<option value="${esc(g)}" ${ui.marketGroup === g ? "selected" : ""}>${g === "ALL" ? "Todas Categorias" : esc(g)}</option>`).join("")}
            </select>` : `<span class="badge badge-gold">Saldo: ${fmtPo(totalGold)}</span>`}
        </div>

        ${ui.marketMode === "buy" ? `
          <div style="display:flex; flex-direction:column; gap:0.35rem;">
            ${filteredBuy.slice(0, 120).map((cat) => {
              const tablePo = Number(cat.costPo) || 0;
              const buyPo = Math.round(tablePo * buyMult * 100) / 100;
              const canBuy = canAffordPo(buyPo, prof);
              const thumb = renderThumb(cat, { size: 38 });
              return `
                <div class="vault-item" style="margin:0; gap:0.5rem; align-items:center;">
                  ${thumb}
                  <div style="min-width:0; flex:1;">
                    <strong>${esc(cat.name)}</strong> <span class="badge badge-ink" style="font-size:0.68rem;">${esc(cat.shopGroup)}</span>
                    <div class="muted-note" style="font-size:0.75rem;">${esc(cat.desc || "")}${cat.desc ? " • " : ""}<strong>${fmtPo(buyPo)}</strong> • ${cat.weightKg || 0} kg</div>
                  </div>
                  <button type="button" class="btn btn-sm ${canBuy ? "btn-emerald" : "btn-ink"}" data-mkt-buy="${esc(cat.id)}" ${!canBuy ? "disabled" : ""}>🛒 ${fmtPo(buyPo)}</button>
                </div>`;
            }).join("")}
          </div>
        ` : `
          <div style="display:flex; flex-direction:column; gap:0.35rem;">
            ${sellableItems.length ? sellableItems.map((it) => {
              const unitVal = Math.max(0, Number(it.valuePo) || 0);
              const sellUnit = Math.round(unitVal * sellMult * 100) / 100;
              const sellAll = Math.round(sellUnit * (Number(it.qty) || 1) * 100) / 100;
              const isDropped = isItemInDroppedPack(prof, it);
              const rel = getItemRelicRecord(prof, it.id);
              const thumb = renderThumb(it, { relic: rel, size: 38, darkBg: Boolean(rel && Number(rel.grau) >= 1) });
              return `
                <div class="vault-item" style="margin:0; gap:0.5rem; align-items:center; ${isDropped ? "opacity:0.7;" : ""}">
                  ${thumb}
                  <div style="min-width:0; flex:1;">
                    <strong>${isDropped ? "🔒 " : (it.equipped ? "⚔️ " : "")}${it.qty}× ${esc(it.name)}</strong>
                    <div class="muted-note" style="font-size:0.75rem;">Oferta por unidade: <strong>${fmtPo(sellUnit)}</strong></div>
                  </div>
                  <div class="inline-controls">
                    ${unitVal <= 0
                      ? `<span class="badge badge-ink">Sem valor</span>`
                      : (isDropped
                          ? `<button type="button" class="btn btn-ink btn-sm" disabled>🔒 Mochila Largada</button>`
                          : (it.equipped
                              ? `<button type="button" class="btn btn-ink btn-sm" disabled>🔒 Equipado</button>`
                              : `
                                ${it.qty > 1 ? `<button type="button" class="btn btn-ink btn-sm" data-mkt-sell-one="${esc(it.id)}" title="Vender 1 unidade por ${fmtPo(sellUnit)}">Vender 1</button>` : ""}
                                <button type="button" class="btn btn-gold btn-sm" data-mkt-sell-all="${esc(it.id)}">💰 +${fmtPo(sellAll)}</button>
                              `))}
                  </div>
                </div>`;
            }).join("") : `<div class="muted-note" style="text-align:center; padding:1rem;">Nenhum item para venda.</div>`}
          </div>`}
      </div>`;

    body.querySelectorAll("[data-mkt-mode]").forEach((b) => {
      b.onclick = () => { ui.marketMode = b.dataset.mktMode; playSfx("click"); render(prof, rootContainer); };
    });

    const mSearch = body.querySelector("#mkt-search-inp");
    if (mSearch) {
      mSearch.oninput = (e) => {
        const pos = e.target.selectionStart;
        ui.marketSearch = e.target.value;
        renderTravelMarketSub(prof, inv, body, rootContainer);
        const again = body.querySelector("#mkt-search-inp");
        if (again) {
          again.focus();
          try { again.setSelectionRange(pos, pos); } catch (_) {}
        }
      };
    }

    const mGrp = body.querySelector("#mkt-group-sel");
    if (mGrp) mGrp.onchange = (e) => { ui.marketGroup = e.target.value; renderTravelMarketSub(prof, inv, body, rootContainer); };

    body.querySelectorAll("[data-mkt-buy]").forEach((btn) => {
      btn.onclick = () => {
        const cat = catalog.find((c) => c.id === btn.dataset.mktBuy);
        if (!cat) return;
        const buyPo = Math.round((Number(cat.costPo) || 0) * buyMult * 100) / 100;
        const paid = spendPo(buyPo, prof, `Mercado de Viagem: ${cat.name}`);
        if (!paid || !paid.ok) { playSfx("jam"); toast(`⚠️ ${esc((paid && paid.reason) || "Saldo insuficiente.")}`); return; }
        const itemObj = econ && typeof econ.buildInventoryItemFromCatalog === "function"
          ? econ.buildInventoryItemFromCatalog(cat, 1)
          : { name: cat.name, category: cat.invCategory || "quest", qty: Number(cat.packQty) || 1, weightKg: Number(cat.weightKg) || 0.5, valuePo: Number(cat.costPo) || 0, desc: cat.desc || "" };
        const added = addItem(itemObj, prof);
        if (!added) {
          if (econ && typeof econ.addMoney === "function") econ.addMoney(buyPo, "po", { profile: prof, reason: "travel_market:refund" });
          else addCurrency({ po: Math.floor(buyPo) }, prof);
          return;
        }
        playSfx("coin");
        if (sh) sh.renderHeaderAndChrome();
        render(prof, rootContainer);
        toast(`🛒 Comprou <strong>${esc(cat.name)}</strong> por <strong>${fmtPo(buyPo)}</strong>!`);
      };
    });

    const doSell = (itemId, qtyToSell) => {
      const it = inv.items.find((x) => x && x.id === itemId);
      if (!it || it.equipped) return;
      if (isItemInDroppedPack(prof, it)) {
        playSfx("jam");
        toast(`🔒 <strong>${esc(it.name)}</strong> está numa mochila largada no chão e não pode ser vendido agora.`);
        return;
      }
      const qSell = Math.min(Number(it.qty) || 1, Math.max(1, qtyToSell));
      const gainPo = Math.round((Number(it.valuePo) || 0) * sellMult * qSell * 100) / 100;
      if (gainPo <= 0) return;
      if (econ && typeof econ.addMoney === "function") econ.addMoney(gainPo, "po", { profile: prof, reason: "travel_market:sell", label: `Venda: ${qSell}× ${it.name}` });
      else addCurrency({ po: Math.floor(gainPo) }, prof);
      it.qty = (Number(it.qty) || 1) - qSell;
      if (it.qty <= 0) {
        inv.items = inv.items.filter((x) => x && x.id !== it.id);
        inv.attunedIds = inv.attunedIds.filter((attId) => attId !== it.id);
      }
      syncLoadoutFromEquipped(prof);
      st.save("travel_market:sell");
      st.notifyVitalsRecalc(prof, "travel_market:sell");
      playSfx("coin");
      if (sh) sh.renderHeaderAndChrome();
      render(prof, rootContainer);
      toast(`💰 Vendeu <strong>${qSell}× ${esc(it.name)}</strong> por <strong>+${fmtPo(gainPo)}</strong>!`);
    };

    body.querySelectorAll("[data-mkt-sell-one]").forEach((b) => { b.onclick = () => doSell(b.dataset.mktSellOne, 1); });
    body.querySelectorAll("[data-mkt-sell-all]").forEach((b) => {
      b.onclick = () => { const it = inv.items.find((x) => x && x.id === b.dataset.mktSellAll); if (it) doSell(it.id, Number(it.qty) || 1); };
    });
  }

  /* --------------------------------------------------------------------------
     8. RENDER PRINCIPAL DA SUB-ABA INVENTÁRIO (v7.2)
     -------------------------------------------------------------------------- */
  function toggleDropPacksAction(prof) {
    const enc = getEncumb();
    const st = getStore();
    const sh = getShell();
    if (!prof || !st) return;

    if (enc && typeof enc.toggleDropPacksInCombat === "function") {
      const res = enc.toggleDropPacksInCombat(prof);
      if (!res || !res.ok) {
        playSfx("jam");
        toast(`⚠️ ${esc((res && res.reason) || "Não foi possível alterar o estado das mochilas.")}`);
        return;
      }
      syncLoadoutFromEquipped(prof);
      playSfx(res.dropped ? "click" : "unlock");
      if (sh) sh.renderHeaderAndChrome();
      if (res.dropped) {
        const unEqNote = res.unequippedNames && res.unequippedNames.length
          ? ` Desequipado(s) automaticamente: ${esc(res.unequippedNames.join(", "))}.`
          : "";
        toast(`🏃 <strong>Mochila largada em combate!</strong> −${res.freedKg} kg (${esc(res.containerNames.join(", "))}). ${res.lockedItemCount || 0} item(ns) ficaram inacessíveis até recolher.${unEqNote}`);
      } else {
        toast(`🎒 <strong>Mochila recolhida</strong> (${res.count} recipiente[s] de volta às costas — todos os itens acessíveis novamente).`);
      }
      return;
    }

    const inv = ensureInventory(prof);
    if (inv.droppedPackIds.length > 0) {
      inv.droppedPackIds = [];
      toast("🎒 Mochila recolhida.");
    } else {
      const dropIds = inv.containers
        .filter((c) => c && c.carried !== false && c.id !== "cont_corpo" && c.id !== "cont_cinto")
        .map((c) => c.id);
      inv.droppedPackIds = dropIds;
      const dropSet = new Set(dropIds);
      inv.items.forEach((it) => {
        if (it && it.equipped && dropSet.has(it.containerId || "cont_mochila")) it.equipped = false;
      });
      syncLoadoutFromEquipped(prof);
      toast("🏃 Mochila largada em combate! Itens guardados nela ficaram inacessíveis.");
    }
    st.save("inventory:toggle-drop-packs");
    st.notifyVitalsRecalc(prof, "inventory:toggle-drop-packs");
    playSfx("click");
    if (sh) sh.renderHeaderAndChrome();
  }

  function render(prof, container) {
    const st = getStore();
    const sh = getShell();
    const qr = getQr();
    const econ = getEconomy();
    const venApi = getVenenos();
    const hubBan = getHubBan();
    const matApi = getMats();
    if (!prof || !container || !st) return;

    const inv = ensureInventory(prof);
    syncLoadoutFromEquipped(prof);
    const weight = computeWeightSummary(prof);
    const totalPo = getTotalGoldPo(prof);
    const totalOrbs = econ && typeof econ.getTotalOrbsCount === "function" ? econ.getTotalOrbsCount(prof) : 0;
    const illegalAudit = (venApi && typeof venApi.auditIllegalPossession === "function")
      ? venApi.auditIllegalPossession(prof)
      : { hasIllegal: false };

    if (ui.activeSub === "ramos" || ui.activeSub === "estoque") {
      ui.activeSub = "itens";
    }

    container.innerHTML = `
      <div class="parchment-box" style="margin-bottom:0.75rem;">
        <div class="la-split-bar" style="margin-bottom:0.55rem;">
          <div class="la-bar-left" style="flex-direction:column; align-items:flex-start; gap:0.25rem;">
            <div class="tag-list">
              <span class="badge ${weight.overloaded ? "badge-wax" : "badge-emerald"}">Carga: ${weight.currentKg} / ${weight.maxKg} kg (${weight.pct}%)${weight.powerfulBuild ? " • ×2 Porte" : ""}</span>
              <span class="badge badge-ink">Itens/Pacotes: ${weight.itemsKg} kg • Moedas: ${weight.coinsKg} kg</span>
              <span class="badge badge-gold">${fmtPo(totalPo)}</span>
              ${totalOrbs > 0 ? `<span class="badge badge-arcane">${totalOrbs} Orbe(s)</span>` : ""}
              ${weight.droppedInCombat ? `<span class="badge badge-wax">Mochila no Chão (−${weight.droppedKg} kg • ${weight.lockedItemCount || 0} inacess.)</span>` : ""}
            </div>
          </div>
          <div class="la-bar-right">
            <button type="button" id="btn-inv-drop-packs" class="btn btn-sm ${weight.droppedInCombat ? "btn-emerald" : "btn-gold"}" title="Desconta o peso das mochilas/pacotes ao iniciar o combate; todos os itens dentro delas ficam inacessíveis até recolher">
              ${weight.droppedInCombat ? "Recolher Mochila" : "Largar Mochila"}
            </button>
            <button type="button" id="btn-inv-gold" class="btn btn-gold btn-sm">5 Moedas</button>
            <button type="button" id="btn-inv-xfer" class="btn btn-ink btn-sm">Enviar</button>
            <button type="button" id="btn-inv-scan-qr" class="btn btn-ink btn-sm">Entregas</button>
            <button type="button" id="btn-inv-add" class="btn btn-wax btn-sm">+ Adicionar Item</button>
          </div>
        </div>

        ${weight.overloaded && weight.summary ? `
          <div class="lock-notice" style="margin-bottom:0.45rem; font-size:0.79rem;">
            <strong>${esc(weight.label || "Sobrecarregado")}:</strong> ${esc(weight.summary)}
          </div>` : ""}

        ${weight.droppedInCombat ? `
          <div class="feature-card" style="border-left-color:var(--wax); background:rgba(143,29,36,0.08); margin-bottom:0.45rem; padding:0.42rem 0.58rem; font-size:0.79rem;">
            <strong>Modo Combate Leve ativo:</strong> ${esc((weight.droppedNames || []).join(", ") || "Mochilas")} no chão (−${weight.droppedKg} kg). Todos os <strong>${weight.lockedItemCount || 0}</strong> item(ns) guardados lá dentro estão <strong>estritamente inacessíveis</strong> (não podem ser equipados, sintonizados, usados, movidos ou vendidos). Itens no corpo e no Cinto permanecem disponíveis. Clique em <strong>Recolher Mochila</strong> ao fim do combate.
          </div>` : ""}

        <div class="la-split-bar" style="margin-bottom:0.55rem;">
          <div class="la-bar-left">
            <div class="segmented wrap">
              <button type="button" class="seg-btn ${ui.activeSub === "itens" ? "active" : ""}" data-inv-sub="itens">Itens</button>
              <button type="button" class="seg-btn ${ui.activeSub === "mercado" ? "active" : ""}" data-inv-sub="mercado">Mercado de Viagem</button>
              <button type="button" class="seg-btn ${ui.activeSub === "recipientes" ? "active" : ""}" data-inv-sub="recipientes">Recipientes</button>
            </div>
          </div>
          <div class="la-bar-right">
            <div class="tag-list">
              <span class="tag-chip">PL: <strong>${inv.currencies.pl || 0}</strong></span>
              <span class="tag-chip">PO: <strong>${inv.currencies.po || 0}</strong></span>
              <span class="tag-chip">PE: <strong>${inv.currencies.pe || 0}</strong></span>
              <span class="tag-chip">PP: <strong>${inv.currencies.pp || 0}</strong></span>
              <span class="tag-chip">PC: <strong>${inv.currencies.pc || 0}</strong></span>
            </div>
          </div>
        </div>

        ${renderAttunementAndRelicsBarHtml(prof, inv)}

        ${illegalAudit.hasIllegal ? `
          <div class="lock-notice" style="margin-bottom:0.5rem;">
            <strong>${esc(illegalAudit.verdict)}</strong>
            <div style="font-size:0.76rem; margin-top:0.15rem;">${esc(illegalAudit.cautionHint)}</div>
          </div>` : ""}
      </div>

      <div id="inv-sub-body"></div>
    `;

    container.querySelector("#btn-inv-drop-packs").onclick = () => {
      toggleDropPacksAction(prof);
      render(prof, container);
    };
    container.querySelector("#btn-inv-gold").onclick = () => { if (sh) sh.openGoldModal(); };
    container.querySelector("#btn-inv-xfer").onclick = () => {
      if (global.LIVRO_ALMA_CLOUD && typeof global.LIVRO_ALMA_CLOUD.openPlayerSendModal === "function") {
        global.LIVRO_ALMA_CLOUD.openPlayerSendModal(prof);
      } else {
        openTransferQrModal(prof, container);
      }
    };
    container.querySelector("#btn-inv-scan-qr").onclick = () => {
      if (global.LIVRO_ALMA_CLOUD && typeof global.LIVRO_ALMA_CLOUD.openInboxModal === "function") {
        global.LIVRO_ALMA_CLOUD.openInboxModal();
      } else if (qr && typeof qr.openScannerModal === "function") {
        qr.openScannerModal();
      }
    };
    container.querySelector("#btn-inv-add").onclick = () => openAddItemModal(prof, container);

    const bGotoRel = container.querySelector("#btn-inv-goto-relics");
    if (bGotoRel && sh) {
      bGotoRel.onclick = () => {
        sh.switchView("view-ficha");
        sh.switchFichaSub("sub-arsenal-forja");
      };
    }

    container.querySelectorAll("[data-toggle-attune]").forEach((btn) => {
      btn.onclick = () => {
        toggleItemAttunement(prof, btn.dataset.toggleAttune);
        render(prof, container);
      };
    });

    container.querySelectorAll("[data-inv-sub]").forEach((b) => {
      b.onclick = () => { ui.activeSub = b.dataset.invSub; playSfx("click"); render(prof, container); };
    });

    const body = container.querySelector("#inv-sub-body");
    if (ui.activeSub === "itens") renderItemsSub(prof, inv, body, container, hubBan, matApi);
    else if (ui.activeSub === "mercado") renderTravelMarketSub(prof, inv, body, container);
    else renderRecipientesSub(prof, inv, body, container);
  }

  /* --------------------------------------------------------------------------
     9. SUB-ABA: ITENS (ARTE HiDPI, FAVORITOS, SINTONIZAÇÃO & TRAVA REAL)
     -------------------------------------------------------------------------- */
  function renderItemsSub(prof, inv, body, rootContainer, hubBan, matApi) {
    const st = getStore();
    const sh = getShell();
    const enc = getEncumb();
    const hubBanRef = hubBan || getHubBan();
    const matApiRef = matApi || getMats();

    const favCount = inv.items.filter((it) => it && (Number(it.qty) || 0) > 0 && it.favorite).length;
    const attunedSet = new Set(inv.attunedIds || []);
    const droppedSet = new Set(inv.droppedPackIds || []);

    const filtered = inv.items.filter((it) => {
      if (!it || (Number(it.qty) || 0) <= 0) return false;
      if (ui.favoritesOnly && !it.favorite) return false;
      const cat = classifyItemCategory(it);
      if (ui.catFilter !== "all" && cat !== ui.catFilter) return false;
      if (ui.contFilter !== "all" && (it.containerId || "cont_mochila") !== ui.contFilter) return false;
      if (ui.search.trim()) {
        const q = norm(ui.search);
        const orbCat = getItemOrbHint(it);
        const orbTxt = orbCat ? `${orbCat.label} ${orbCat.short}` : "";
        if (!norm(`${it.name} ${it.desc || ""} ${orbTxt} ${(it.materials || []).join(" ")}`).includes(q)) return false;
      }
      return true;
    }).sort((a, b) => {
      const aDrop = isItemInDroppedPack(prof, a) ? 1 : 0;
      const bDrop = isItemInDroppedPack(prof, b) ? 1 : 0;
      if (aDrop !== bDrop) return aDrop - bDrop;
      const favDiff = (b.favorite ? 1 : 0) - (a.favorite ? 1 : 0);
      if (favDiff !== 0) return favDiff;
      const eqDiff = (b.equipped ? 1 : 0) - (a.equipped ? 1 : 0);
      if (eqDiff !== 0) return eqDiff;
      return String(a.name || "").localeCompare(String(b.name || ""), "pt-BR");
    });

    const contMap = {};
    inv.containers.forEach((c) => { contMap[c.id] = `${c.icon || "🎒"} ${c.name}`; });

    body.innerHTML = `
      <div class="parchment-box">
        <div class="la-split-bar" style="margin-bottom:0.65rem;">
          <div class="la-filter-strip" style="flex:1;">
            <input type="text" id="inv-search-inp" placeholder="Filtrar itens por nome, material ou essência..." value="${esc(ui.search)}">
            <select id="inv-cat-sel">
              ${Object.keys(CATEGORY_META).map((k) => `<option value="${k}" ${ui.catFilter === k ? "selected" : ""}>${CATEGORY_META[k].label}</option>`).join("")}
            </select>
            <select id="inv-cont-sel">
              <option value="all">Todos Recipientes</option>
              ${inv.containers.map((c) => `<option value="${esc(c.id)}" ${ui.contFilter === c.id ? "selected" : ""}>${droppedSet.has(c.id) ? "[No chão] " : ""}${esc(c.name)}${c.isPackContainer ? " [Pacote]" : ""}</option>`).join("")}
            </select>
          </div>
          <div class="la-bar-right">
            <button type="button" id="btn-inv-fav-filter" class="btn btn-sm ${ui.favoritesOnly ? "btn-gold" : "btn-ink"}" title="${favCount} item(ns) marcado(s) como favorito(s)">
              ★ Favoritos
            </button>
          </div>
        </div>

        ${filtered.length ? `
          <div style="display:flex; flex-direction:column; gap:0.46rem;">
            ${filtered.map((it) => {
              const cat = classifyItemCategory(it);
              const isDropped = isItemInDroppedPack(prof, it);
              const canEquip = ["weapon", "armor", "focus", "clothing"].includes(cat);
              const canAttune = isItemAttunable(prof, it);
              const isAttuned = attunedSet.has(it.id);
              const rel = getItemRelicRecord(prof, it.id);
              const grau = Number((rel && rel.grau) || 0);
              const orbCat = getItemOrbHint(it);
              const thumb = renderThumb(it, { relic: rel, size: 46, darkBg: grau >= 1 });
              const borderCol = isDropped
                ? "var(--border-strong)"
                : (it.isIllegal ? "var(--wax)" : (isAttuned ? "var(--arcane)" : (it.equipped ? "var(--emerald)" : (cat === "clothing" ? "var(--arcane)" : "var(--gold)"))));

              return `
                <div class="feature-card" style="border-left-color:${borderCol}; ${isDropped ? "opacity:0.68; border-style:dashed;" : ""}">
                  <div style="display:flex; gap:0.55rem; align-items:flex-start;">
                    ${thumb}
                    <div style="flex:1; min-width:0;">
                      <div class="la-split-bar" style="margin-bottom:0.2rem;">
                        <div class="la-bar-left" style="gap:0.3rem;">
                          <button type="button" class="btn btn-ink btn-sm" style="padding:0.08rem 0.36rem; min-height:28px;" data-fav-item="${esc(it.id)}" title="${it.favorite ? "Remover dos Favoritos" : "Marcar como Favorito"}">${it.favorite ? "★" : "☆"}</button>
                          <strong>${esc((rel && rel.customName) || it.name)}</strong>
                          <span class="badge badge-ink">×${it.qty}</span>
                          <span class="badge badge-ink">${Math.round((Number(it.weightKg) || 0) * (Number(it.qty) || 1) * 100) / 100} kg</span>
                          ${it.equipped ? `<span class="badge badge-emerald">Equipado</span>` : ""}
                          ${isDropped ? `<span class="badge badge-wax">Inacessível</span>` : ""}
                          ${grau > 0 ? `<span class="badge ${grau >= 2 ? "badge-wax" : "badge-gold"}">Relíquia G.${GRAU_ROMAN[grau] || grau}</span>` : ""}
                          ${isAttuned ? `<span class="badge badge-arcane">Sintonizado</span>` : ""}
                          ${it.isMasterwork ? `<span class="badge badge-gold">★ Obra-Prima</span>` : ""}
                        </div>
                        <div class="la-bar-right">
                          ${canEquip ? `<button type="button" class="btn btn-sm ${isDropped ? "btn-ink" : (it.equipped ? "btn-emerald" : "btn-gold")}" data-equip-id="${esc(it.id)}" ${isDropped ? "disabled title='Recolha a mochila primeiro'" : ""}>${it.equipped ? "Guardar" : (cat === "clothing" ? "Vestir" : "Equipar")}</button>` : ""}
                          ${canAttune ? `<button type="button" class="btn btn-sm ${isAttuned ? "btn-arcane" : "btn-ink"}" data-attune-item="${esc(it.id)}" ${isDropped && !isAttuned ? "disabled title='Recolha a mochila para sintonizar'" : `title="${isAttuned ? "Encerrar sintonização" : "Sintonizar item"}"`}>${isAttuned ? "Sintonizado" : "Sintonizar"}</button>` : ""}
                          <button type="button" class="btn btn-ink btn-sm" data-qty-dec="${esc(it.id)}" ${isDropped ? "disabled title='Item inacessível'" : ""}>−</button>
                          <button type="button" class="btn btn-ink btn-sm" data-qty-inc="${esc(it.id)}" ${isDropped ? "disabled title='Item inacessível'" : ""}>+</button>
                          <button type="button" class="btn btn-wax btn-sm" data-del-item="${esc(it.id)}" ${isDropped ? "disabled title='Recolha a mochila para descartar'" : `title="Descartar"`}>✕</button>
                        </div>
                      </div>
                      ${it.desc ? `<div style="font-size:0.79rem;">${esc(it.desc)}</div>` : ""}
                      <div class="la-card-footer-split">
                        <span class="muted-note" style="font-size:0.74rem;">
                          Local: <strong>${esc((contMap[it.containerId] || "Mochila").replace(/^[^\wÀ-ú]+/u, ""))}</strong>${isDropped ? " [no chão]" : ""}${it.valuePo ? ` • Tabela: ${fmtPo(it.valuePo)}` : ""}${orbCat ? ` • Orbe: <strong>${esc(orbCat.short)}</strong>` : ""}
                        </span>
                        <div class="la-bar-right">
                          <select id="inv-mv-${esc(it.id)}" data-move-item="${esc(it.id)}" style="padding:0.15rem 0.35rem; font-size:0.74rem;" ${isDropped ? "disabled title='Recolha a mochila para mover este item'" : ""}>
                            ${inv.containers.map((c) => {
                              const cDrop = droppedSet.has(c.id);
                              return `<option value="${esc(c.id)}" ${(it.containerId || "cont_mochila") === c.id ? "selected" : ""} ${cDrop && (it.containerId || "cont_mochila") !== c.id ? "disabled" : ""}>Mover p/ ${esc(c.name)}${cDrop ? " [No chão]" : ""}</option>`;
                            }).join("")}
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>`;
            }).join("")}
          </div>` : `<div class="muted-note" style="text-align:center; padding:1rem;">Nenhum item encontrado neste filtro.</div>`}
      </div>`;

    const sInp = body.querySelector("#inv-search-inp");
    if (sInp) {
      sInp.oninput = (e) => {
        const pos = e.target.selectionStart;
        ui.search = e.target.value;
        renderItemsSub(prof, inv, body, rootContainer);
        const again = body.querySelector("#inv-search-inp");
        if (again) {
          again.focus();
          try { again.setSelectionRange(pos, pos); } catch (_) {}
        }
      };
    }
    body.querySelector("#inv-cat-sel").onchange = (e) => { ui.catFilter = e.target.value; renderItemsSub(prof, inv, body, rootContainer); };
    body.querySelector("#inv-cont-sel").onchange = (e) => { ui.contFilter = e.target.value; renderItemsSub(prof, inv, body, rootContainer); };

    const favFilterBtn = body.querySelector("#btn-inv-fav-filter");
    if (favFilterBtn) {
      favFilterBtn.onclick = () => {
        ui.favoritesOnly = !ui.favoritesOnly;
        playSfx("click");
        renderItemsSub(prof, inv, body, rootContainer);
      };
    }

    body.querySelectorAll("[data-fav-item]").forEach((b) => {
      b.onclick = () => {
        const it = inv.items.find((x) => x && x.id === b.dataset.favItem);
        if (!it) return;
        it.favorite = !it.favorite;
        st.save("inventory:favorite");
        playSfx("click");
        renderItemsSub(prof, inv, body, rootContainer);
      };
    });

    body.querySelectorAll("[data-attune-item]").forEach((b) => {
      b.onclick = () => {
        toggleItemAttunement(prof, b.dataset.attuneItem);
        render(prof, rootContainer);
      };
    });

    body.querySelectorAll("[data-equip-id]").forEach((b) => {
      b.onclick = () => { equipInventoryItem(prof, b.dataset.equipId); render(prof, rootContainer); };
    });

    body.querySelectorAll("[data-qty-inc]").forEach((b) => {
      b.onclick = () => {
        const it = inv.items.find((x) => x && x.id === b.dataset.qtyInc);
        if (!it) return;
        if (isItemInDroppedPack(prof, it)) {
          playSfx("jam");
          toast(`🔒 <strong>${esc(it.name)}</strong> está inacessível dentro de uma mochila largada.`);
          return;
        }
        const nextQ = (Number(it.qty) || 1) + 1;
        if (enc && typeof enc.canChangeItemQty === "function") {
          const chk = enc.canChangeItemQty(prof, it.id, nextQ);
          if (chk && !chk.ok) { playSfx("jam"); toast(`⚠️ ${esc(chk.reason)}`); return; }
        }
        it.qty = nextQ;
        st.save("inventory:qty");
        st.notifyVitalsRecalc(prof, "inventory:qty");
        if (sh) sh.renderHeaderAndChrome();
        render(prof, rootContainer);
      };
    });

    body.querySelectorAll("[data-qty-dec]").forEach((b) => {
      b.onclick = () => {
        const it = inv.items.find((x) => x && x.id === b.dataset.qtyDec);
        if (!it) return;
        if (isItemInDroppedPack(prof, it)) {
          playSfx("jam");
          toast(`🔒 <strong>${esc(it.name)}</strong> está inacessível dentro de uma mochila largada.`);
          return;
        }
        it.qty = (Number(it.qty) || 1) - 1;
        if (it.qty <= 0) {
          inv.items = inv.items.filter((x) => x && x.id !== it.id);
          inv.attunedIds = inv.attunedIds.filter((attId) => attId !== it.id);
        }
        syncLoadoutFromEquipped(prof);
        st.save("inventory:qty");
        st.notifyVitalsRecalc(prof, "inventory:qty");
        if (sh) sh.renderHeaderAndChrome();
        render(prof, rootContainer);
      };
    });

    body.querySelectorAll("[data-del-item]").forEach((b) => {
      b.onclick = () => {
        const itemId = b.dataset.delItem;
        const targetItem = inv.items.find((x) => x && x.id === itemId);
        if (!targetItem) return;
        if (isItemInDroppedPack(prof, targetItem)) {
          playSfx("jam");
          toast(`🔒 <strong>${esc(targetItem.name)}</strong> está inacessível dentro de uma mochila largada.`);
          return;
        }
        inv.items = inv.items.filter((x) => x && x.id !== itemId);
        inv.attunedIds = inv.attunedIds.filter((attId) => attId !== itemId);
        syncLoadoutFromEquipped(prof);
        st.save("inventory:del");
        st.notifyVitalsRecalc(prof, "inventory:del");
        playSfx("click");
        if (sh) sh.renderHeaderAndChrome();
        render(prof, rootContainer);
      };
    });

    body.querySelectorAll("[data-move-item]").forEach((sel) => {
      sel.onchange = () => {
        const itemId = sel.dataset.moveItem;
        const targetContId = sel.value;
        if (enc && typeof enc.moveItemToContainer === "function") {
          const res = enc.moveItemToContainer(itemId, targetContId, prof);
          if (res && !res.ok) {
            playSfx("jam");
            toast(`⚠️ ${esc(res.reason)}`);
            render(prof, rootContainer);
            return;
          }
          playSfx("click");
          if (sh) sh.renderHeaderAndChrome();
          render(prof, rootContainer);
          return;
        }
        const it = inv.items.find((x) => x && x.id === itemId);
        if (!it || isItemInDroppedPack(prof, it) || droppedSet.has(targetContId)) {
          playSfx("jam");
          toast("🔒 Recolha a mochila antes de mover itens para/de um recipiente no chão.");
          render(prof, rootContainer);
          return;
        }
        it.containerId = targetContId;
        st.save("inventory:move");
        st.notifyVitalsRecalc(prof, "inventory:move");
        if (sh) sh.renderHeaderAndChrome();
        render(prof, rootContainer);
      };
    });

    // Integrar Ramos Herbáceos, Orbes de Essência e Matérias-Primas diretamente dentro da aba Itens
    const extrasWrap = global.document.createElement("div");
    extrasWrap.style.marginTop = "0.75rem";
    extrasWrap.style.display = "flex";
    extrasWrap.style.flexDirection = "column";
    extrasWrap.style.gap = "0.75rem";

    const ramosHost = global.document.createElement("div");
    const estoqueHost = global.document.createElement("div");
    extrasWrap.appendChild(estoqueHost);
    extrasWrap.appendChild(ramosHost);
    body.appendChild(extrasWrap);

    renderEstoqueSub(prof, inv, estoqueHost, rootContainer, matApiRef);
    renderRamosSub(prof, inv, ramosHost, rootContainer, hubBanRef);
  }

  /* --------------------------------------------------------------------------
     10. SUB-ABAS: RAMOS, 65 ORBES (12+1) & MATÉRIAS, RECIPIENTES & PACOTES
     -------------------------------------------------------------------------- */
  function renderRamosSub(prof, inv, body, rootContainer, hubBan) {
    const st = getStore();
    const visibleBranches = (hubBan && typeof hubBan.getVisibleHerbBranches === "function")
      ? hubBan.getVisibleHerbBranches(prof)
      : [
          { id: "amarelo",  name: "Ramo Amarelo",  color: "#e6c229", pricePo: 5 },
          { id: "verde",    name: "Ramo Verde",    color: "#3aa655", pricePo: 5 },
          { id: "laranja",  name: "Ramo Laranja",  color: "#e67e22", pricePo: 5 },
          { id: "roxo",     name: "Ramo Roxo",     color: "#8e44ad", pricePo: 5 },
          { id: "vermelho", name: "Ramo Vermelho", color: "#c0392b", pricePo: 50 },
          { id: "azul",     name: "Ramo Azul",     color: "#2980b9", pricePo: 50 },
          { id: "branco",   name: "Ramo Branco",   color: "#ecf0f1", pricePo: 150 },
          { id: "preto",    name: "Ramo Preto",    color: "#2c2c34", pricePo: 150 }
        ];

    body.innerHTML = `
      <div class="parchment-box">
        <div class="box-header"><h3>🌿 Bolsa de Ramos Herbáceos</h3><span class="badge badge-emerald">Usados nas Bancadas</span></div>
        <div class="card-grid">
          ${visibleBranches.map((b) => {
            const qty = Math.max(0, parseInt(inv.herbs[b.id], 10) || 0);
            const thumb = renderThumb({ name: b.name, subType: "herb" }, { size: 42 });
            return `
              <div class="feature-card" style="border-left-color:${b.color};">
                <div style="display:flex; gap:0.5rem; align-items:center;">
                  ${thumb}
                  <div style="flex:1; min-width:0;">
                    <div class="box-header" style="margin-bottom:0.15rem;">
                      <strong>${esc(b.name)}</strong>
                      <span class="badge badge-gold">×${qty}</span>
                    </div>
                    <div class="la-card-footer-split" style="margin-top:0.35rem;">
                      <div class="muted-note" style="font-size:0.75rem;">${b.buyable === false ? "Exclusivo Curandeiro Nv.10+" : `Ref.: ${fmtPo(b.pricePo)}/ramo`}</div>
                      <div class="la-bar-right">
                        <button type="button" class="btn btn-ink btn-sm" data-herb-adj="${esc(b.id)}:-1" ${qty <= 0 ? "disabled" : ""}>−1</button>
                        <button type="button" class="btn btn-emerald btn-sm" data-herb-adj="${esc(b.id)}:+1">+1</button>
                        <button type="button" class="btn btn-gold btn-sm" data-herb-adj="${esc(b.id)}:+4">+4</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>`;
          }).join("")}
        </div>
      </div>`;

    body.querySelectorAll("[data-herb-adj]").forEach((btn) => {
      btn.onclick = () => {
        const [id, dStr] = btn.dataset.herbAdj.split(":");
        inv.herbs[id] = Math.max(0, (parseInt(inv.herbs[id], 10) || 0) + parseInt(dStr, 10));
        st.save("inventory:herbs"); playSfx("click"); render(prof, rootContainer);
      };
    });
  }

  function renderEstoqueSub(prof, inv, body, rootContainer, matApi) {
    const st = getStore();
    const econ = getEconomy();
    const isGm = Boolean(st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked());
    const unlockedIds = (prof.character && Array.isArray(prof.character.unlockedMaterialIds)) ? prof.character.unlockedMaterialIds : [];
    const allMats = (matApi && Array.isArray(matApi.LIST))
      ? matApi.LIST.filter((m) => isGm || m.tier === "D" || m.tier === "C" || unlockedIds.includes(m.id))
      : [];
    const ownedMatKeys = Object.keys(inv.rawMaterials || {}).filter((k) => (parseInt(inv.rawMaterials[k], 10) || 0) > 0);

    const orbTiers = econ ? econ.ORB_ORDER : ["comum", "incomum", "raro", "muito_raro", "lendario"];
    const orbMeta = econ ? econ.ORB_META : {};
    const orbCats = econ ? econ.ORB_CATEGORY_ORDER : ["universal"];
    const orbCatMeta = econ ? econ.ORB_CATEGORIES : {};
    if (!orbCats.includes(ui.addOrbCat)) ui.addOrbCat = "universal";
    const selectedCatMeta = orbCatMeta[ui.addOrbCat] || { icon: "🔮", label: ui.addOrbCat, desc: "" };
    const ownedOrbs = econ && typeof econ.getOwnedOrbsList === "function" ? econ.getOwnedOrbsList(prof) : [];

    body.innerHTML = `
      <div class="two-col-layout">
        <div class="parchment-box">
          <div class="box-header">
            <h3>🔮 Orbes de Essência</h3>
            <div class="inline-controls">
              <span class="badge badge-arcane">${ownedOrbs.reduce((s, o) => s + o.qty, 0)} na bolsa</span>
              <button type="button" id="btn-inv-orb-guide" class="btn btn-ink btn-sm">${ui.showOrbGuide ? "▲ Ocultar Guia" : "📖 Guia"}</button>
            </div>
          </div>
          <p class="muted-note" style="font-size:0.78rem; margin-bottom:0.45rem;">
            As <strong>12 Essências</strong> cobrem todos os itens mágicos permanentes (incluindo Tapetes, Vassouras, Instrumentos, Espelhos, Máscaras e Estatuetas). <strong>Consumíveis e Artefatos não podem ser encantados com Orbes.</strong> Fornecer 1 Orbe numa encomenda reduz o custo base de 3× para 1× na Oficina (orçada pelo Mestre).
          </p>

          ${ui.showOrbGuide ? `
            <div class="feature-card" style="border-left-color:var(--arcane); margin-bottom:0.55rem; font-size:0.75rem;">
              <div style="display:flex; flex-direction:column; gap:0.25rem;">
                ${orbCats.map((cId) => {
                  const cm = orbCatMeta[cId];
                  if (!cm) return "";
                  const prefix = cm.d12 ? `<strong>[d12=${cm.d12}]</strong> ` : `<strong>[Coringa]</strong> `;
                  return `<div>${prefix}${cm.icon} <strong>${esc(cm.label)}</strong>: ${esc(cm.desc)}</div>`;
                }).join("")}
              </div>
            </div>` : ""}

          <div class="inline-controls wrap" style="margin-bottom:0.35rem; gap:0.35rem;">
            <select id="inv-orb-tier-sel" style="flex:1; min-width:120px;">
              ${orbTiers.map((t) => `<option value="${t}" ${ui.addOrbTier === t ? "selected" : ""}>${esc((orbMeta[t] && orbMeta[t].name) || t)}</option>`).join("")}
            </select>
            <select id="inv-orb-cat-sel" style="flex:1.4; min-width:165px;">
              ${orbCats.map((c) => {
                const cm = orbCatMeta[c] || { icon: "🔮", label: c };
                const tag = cm.d12 ? `${cm.d12}. ` : "";
                return `<option value="${c}" ${ui.addOrbCat === c ? "selected" : ""}>${cm.icon} ${tag}${esc(cm.label)}</option>`;
              }).join("")}
            </select>
            <button type="button" id="btn-inv-orb-add" class="btn btn-emerald btn-sm">+1 Orbe</button>
          </div>
          <div id="inv-orb-cat-desc" class="muted-note" style="font-size:0.74rem; margin-bottom:0.5rem;">
            ${selectedCatMeta.icon} <strong>${esc(selectedCatMeta.label)}:</strong> ${esc(selectedCatMeta.desc || "")}
          </div>

          ${ownedOrbs.length ? `
            <div style="display:flex; flex-direction:column; gap:0.3rem;">
              ${ownedOrbs.map((o) => {
                const thumb = renderThumb({ name: "Orbe de Essência", subType: "orb", rarity: o.tierMeta.name }, { size: 34 });
                return `
                  <div class="vault-item" style="margin:0; gap:0.45rem; align-items:center;" title="${esc(o.categoryMeta.desc || "")}">
                    ${thumb}
                    <div class="inline-controls wrap" style="gap:0.3rem; flex:1; min-width:0;">
                      <span class="badge ${o.tierMeta.badgeClass}">${esc(o.tierMeta.name)}</span>
                      <span class="tag-chip">${o.categoryMeta.icon} ${esc(o.categoryMeta.label)}</span>
                    </div>
                    <div class="inline-controls">
                      <strong>×${o.qty}</strong>
                      <button type="button" class="btn btn-ink btn-sm" data-orb-adj="${o.tier}:${o.category}:-1">−1</button>
                      <button type="button" class="btn btn-emerald btn-sm" data-orb-adj="${o.tier}:${o.category}:+1">+1</button>
                    </div>
                  </div>`;
              }).join("")}
            </div>` : `<div class="muted-note">Nenhum Orbe de Essência na bolsa. Use os seletores acima para adicionar (ou receba via Entregas do Mestre).</div>`}
        </div>

        <div class="parchment-box">
          <div class="box-header">
            <h3>💎 Matérias-Primas Brutas</h3>
          </div>
          <div class="inline-controls wrap" style="margin-bottom:0.55rem;">
            <select id="inv-raw-mat-sel" style="flex:1;">
              ${allMats.map((m) => `<option value="${esc(m.id)}">[T${m.tier}] ${esc(m.name)} (${esc(m.family)})</option>`).join("")}
            </select>
            <button type="button" id="btn-inv-add-raw" class="btn btn-emerald btn-sm">+1 Lote</button>
          </div>
          ${ownedMatKeys.length ? ownedMatKeys.map((mid) => {
            const m = matApi && matApi.getById ? matApi.getById(mid) : { name: mid, tier: "C" };
            const q = inv.rawMaterials[mid];
            const thumb = renderThumb({ name: m.name, subType: "raw_material", materialId: mid }, { size: 34 });
            return `
              <div class="vault-item" style="gap:0.45rem; align-items:center;">
                ${thumb}
                <strong style="flex:1; min-width:0;">[T${m.tier}] ${esc(m.name)}</strong>
                <div class="inline-controls">
                  <span>×${q}</span>
                  <button type="button" class="btn btn-ink btn-sm" data-raw-adj="${esc(mid)}:-1">−1</button>
                  <button type="button" class="btn btn-emerald btn-sm" data-raw-adj="${esc(mid)}:+1">+1</button>
                </div>
              </div>`;
          }).join("") : `<div class="muted-note">Nenhuma matéria-prima bruta estocada.</div>`}
        </div>
      </div>`;

    const btnGuide = body.querySelector("#btn-inv-orb-guide");
    if (btnGuide) btnGuide.onclick = () => { ui.showOrbGuide = !ui.showOrbGuide; playSfx("click"); renderEstoqueSub(prof, inv, body, rootContainer, matApi); };

    const selT = body.querySelector("#inv-orb-tier-sel");
    if (selT) selT.onchange = (e) => { ui.addOrbTier = e.target.value; };
    const selC = body.querySelector("#inv-orb-cat-sel");
    if (selC) {
      selC.onchange = (e) => {
        ui.addOrbCat = e.target.value;
        const cm = orbCatMeta[ui.addOrbCat] || { icon: "🔮", label: ui.addOrbCat, desc: "" };
        const descEl = body.querySelector("#inv-orb-cat-desc");
        if (descEl) descEl.innerHTML = `${cm.icon} <strong>${esc(cm.label)}:</strong> ${esc(cm.desc || "")}`;
      };
    }
    const btnAddOrb = body.querySelector("#btn-inv-orb-add");
    if (btnAddOrb && econ) {
      btnAddOrb.onclick = () => {
        econ.adjustOrbs(ui.addOrbTier, 1, prof, "inventory:orb-add", ui.addOrbCat);
        st.evaluateBloomUnlocks(prof, { silent: false });
        playSfx("unlock");
        render(prof, rootContainer);
      };
    }

    body.querySelectorAll("[data-orb-adj]").forEach((b) => {
      b.onclick = () => {
        const [tier, cat, dStr] = b.dataset.orbAdj.split(":");
        if (econ) econ.adjustOrbs(tier, parseInt(dStr, 10), prof, "inventory:orb-adj", cat);
        playSfx("click");
        render(prof, rootContainer);
      };
    });

    const btnAddRaw = body.querySelector("#btn-inv-add-raw");
    if (btnAddRaw) {
      btnAddRaw.onclick = () => {
        const mid = body.querySelector("#inv-raw-mat-sel").value;
        if (!mid) return;
        inv.rawMaterials[mid] = (parseInt(inv.rawMaterials[mid], 10) || 0) + 1;
        st.save("inventory:raw-mat"); playSfx("coin"); render(prof, rootContainer);
      };
    }

    body.querySelectorAll("[data-raw-adj]").forEach((b) => {
      b.onclick = () => {
        const [mid, dStr] = b.dataset.rawAdj.split(":");
        inv.rawMaterials[mid] = Math.max(0, (parseInt(inv.rawMaterials[mid], 10) || 0) + parseInt(dStr, 10));
        if (inv.rawMaterials[mid] <= 0) delete inv.rawMaterials[mid];
        st.save("inventory:raw-mat"); render(prof, rootContainer);
      };
    });
  }

  function renderRecipientesSub(prof, inv, body, rootContainer) {
    const st = getStore();
    const sh = getShell();
    const enc = getEncumb();
    const hasBagHolding = inv.containers.some((c) => c && (c.extradimensional || c.weightless));
    const packsAll = Array.isArray(st.EQUIPMENT_PACKS_DB) ? st.EQUIPMENT_PACKS_DB : [];
    const baseIds = new Set(["cont_mochila", "cont_cinto", "cont_corpo"]);
    const droppedSet = new Set(inv.droppedPackIds || []);

    body.innerHTML = `
      <div class="parchment-box">
        <div class="la-split-bar" style="margin-bottom:0.55rem;">
          <div class="la-bar-left" style="flex-direction:column; align-items:flex-start; gap:0.15rem;">
            <h3 style="margin:0;">Recipientes &amp; Pacotes de Equipamento</h3>
            <div class="muted-note" style="font-size:0.78rem;">Cada Pacote forma um recipiente separado que divide a carga total com a Mochila, preservando todos os seus itens individualizados.</div>
          </div>
          <div class="la-bar-right">
            ${!hasBagHolding ? `<button type="button" id="btn-inv-add-boh" class="btn btn-arcane btn-sm">+ Mochila de Carga</button>` : ""}
          </div>
        </div>

        <div class="la-split-bar" style="margin-bottom:0.65rem; padding:0.45rem 0.55rem; border-radius:7px; background:rgba(184,138,53,0.1); border:1px dashed var(--gold);">
          <div class="la-bar-left" style="flex:1;">
            <select id="inv-rec-pack-sel" style="flex:1; min-width:180px;">
              ${packsAll.map((pk) => `<option value="${esc(pk.id)}" ${ui.addPackId === pk.id ? "selected" : ""}>${esc(pk.name)} (${pk.contents.length} itens • ${fmtPo(pk.valuePo)})</option>`).join("")}
            </select>
          </div>
          <div class="la-bar-right">
            <button type="button" id="btn-inv-unpack-new" class="btn btn-gold btn-sm">+ Adicionar Pacote como Recipiente</button>
          </div>
        </div>

        ${inv.containers.map((c, idx) => {
          const itemsInside = inv.items.filter((it) => it && (Number(it.qty) || 0) > 0 && (it.containerId || "cont_mochila") === c.id);
          const usedKg = Math.round(itemsInside.reduce((acc, it) => acc + (Number(it.weightKg) || 0) * Math.max(1, Number(it.qty) || 1), 0) * 100) / 100;
          const isRemovable = !baseIds.has(c.id);
          const isExtraDim = Boolean(c.extradimensional || c.weightless);
          const isDropped = droppedSet.has(c.id);
          const isCarried = c.carried !== false;
          const ownKg = c.ownWeightKg != null ? c.ownWeightKg : (c.weightKg || 0);
          const thumb = renderThumb({
            name: c.id === "cont_corpo" ? "Armadura" : c.name,
            category: c.id === "cont_corpo" ? "armor" : "quest",
            rarity: isExtraDim ? "raro" : "comum",
            isMagic: isExtraDim
          }, { size: 38, spriteType: c.id === "cont_corpo" ? "armor_medium" : "container_pack" });

          return `
            <div class="vault-item" style="gap:0.5rem; align-items:center; ${isDropped ? "border-color:var(--wax); background:rgba(143,29,36,0.08);" : ""}">
              ${thumb}
              <div style="min-width:0; flex:1;">
                <strong>${esc(c.name)}</strong>
                ${c.isPackContainer ? `<span class="badge badge-gold">Pacote</span>` : ""}
                ${isExtraDim ? `<span class="badge badge-arcane">Extradimensional</span>` : ""}
                ${isDropped ? `<span class="badge badge-wax">Inacessível (No Chão)</span>` : (!isCarried ? `<span class="badge badge-steel">Fora do Corpo</span>` : "")}
                <div class="muted-note">
                  Itens: <strong>${itemsInside.length}</strong> • Conteúdo: <strong>${usedKg} / ${c.capacityKg} kg</strong> • Recipiente: ${ownKg} kg
                </div>
              </div>
              <div class="inline-controls wrap">
                ${isDropped ? `<button type="button" class="btn btn-emerald btn-sm" data-recover-pack="1">🎒 Recolher</button>` : ""}
                ${c.id !== "cont_corpo" && !isDropped ? `
                  <button type="button" class="btn btn-sm ${isCarried ? "btn-ink" : "btn-emerald"}" data-toggle-carried="${esc(c.id)}" title="Alternar entre carregado no corpo ou deixado em montaria/acampamento">
                    ${isCarried ? "🏕️ Deixar" : "🎒 Carregar"}
                  </button>` : ""}
                <button type="button" class="btn btn-ink btn-sm" data-open-cont="${esc(c.id)}">📦 Ver Itens</button>
                ${isRemovable ? `<button type="button" class="btn btn-wax btn-sm" data-del-cont="${idx}" ${isDropped ? "disabled title='Recolha a mochila antes de remover'" : `title="Remover recipiente (itens vão para recipiente acessível)"`}>✕</button>` : ""}
              </div>
            </div>`;
        }).join("")}
      </div>`;

    const selPk = body.querySelector("#inv-rec-pack-sel");
    if (selPk) selPk.onchange = (e) => { ui.addPackId = e.target.value; };
    const btnPk = body.querySelector("#btn-inv-unpack-new");
    if (btnPk) {
      btnPk.onclick = () => {
        const res = st.unpackEquipmentPack(ui.addPackId, prof);
        if (res && res.ok) {
          playSfx("unlock");
          if (sh) sh.renderHeaderAndChrome();
          render(prof, rootContainer);
          toast(`${res.packDef.icon} <strong>${esc(res.container.name)}</strong> adicionado com ${res.items.length} tipos de item!`);
        }
      };
    }

    const btnBoh = body.querySelector("#btn-inv-add-boh");
    if (btnBoh) {
      btnBoh.onclick = () => {
        inv.containers.push({ id: "cont_mochila_carga", name: "Mochila de Carga (450 kg)", icon: "✨", capacityKg: 450, weightKg: 7.5, ownWeightKg: 7.5, extradimensional: true, weightless: true, carried: true });
        st.save("inventory:add-boh");
        st.notifyVitalsRecalc(prof, "inventory:add-boh");
        playSfx("unlock");
        if (sh) sh.renderHeaderAndChrome();
        render(prof, rootContainer);
        toast("✨ <strong>Mochila de Carga (450 kg)</strong> adicionada!");
      };
    }

    body.querySelectorAll("[data-recover-pack]").forEach((b) => {
      b.onclick = () => {
        toggleDropPacksAction(prof);
        render(prof, rootContainer);
      };
    });

    body.querySelectorAll("[data-toggle-carried]").forEach((b) => {
      b.onclick = () => {
        const cid = b.dataset.toggleCarried;
        if (enc && typeof enc.toggleContainerCarried === "function") {
          enc.toggleContainerCarried(cid, prof);
        } else {
          const cont = inv.containers.find((c) => c && c.id === cid);
          if (cont) cont.carried = !(cont.carried !== false);
          st.save("inventory:toggle-carried");
          st.notifyVitalsRecalc(prof, "inventory:toggle-carried");
        }
        playSfx("click");
        if (sh) sh.renderHeaderAndChrome();
        render(prof, rootContainer);
      };
    });

    body.querySelectorAll("[data-open-cont]").forEach((b) => {
      b.onclick = () => {
        ui.contFilter = b.dataset.openCont;
        ui.activeSub = "itens";
        playSfx("click");
        render(prof, rootContainer);
      };
    });

    body.querySelectorAll("[data-del-cont]").forEach((b) => {
      b.onclick = () => {
        const idx = parseInt(b.dataset.delCont, 10);
        const target = inv.containers[idx];
        if (!target) return;
        if (droppedSet.has(target.id)) {
          playSfx("jam");
          toast("🔒 Recolha a mochila antes de removê-la.");
          return;
        }
        const removed = inv.containers.splice(idx, 1)[0];
        if (removed) {
          const fallbackCid = resolveDefaultAccessibleContainerId(prof);
          inv.items.forEach((it) => { if (it && it.containerId === removed.id) it.containerId = fallbackCid; });
          inv.droppedPackIds = (inv.droppedPackIds || []).filter((id) => id !== removed.id);
        }
        st.save("inventory:del-cont");
        st.notifyVitalsRecalc(prof, "inventory:del-cont");
        if (sh) sh.renderHeaderAndChrome();
        render(prof, rootContainer);
      };
    });
  }

  /* --------------------------------------------------------------------------
     11. EXPORTAÇÃO PÚBLICA (`LIVRO_ALMA_INVENTARIO` v7.2)
     -------------------------------------------------------------------------- */
  global.LIVRO_ALMA_INVENTARIO = {
    VERSION: "7.2.0",
    render,
    ensureInventory,
    syncLoadoutFromEquipped,
    computeWeightSummary,
    getMaxAttunementSlots,
    isItemInDroppedPack,
    resolveDefaultAccessibleContainerId,
    toggleItemAttunement,
    toggleDropPacksAction,
    getTotalGoldPo,
    canAffordPo,
    spendPo,
    setCurrency,
    addCurrency,
    addItem,
    getMaterialStockCount,
    hasMaterialStock,
    consumeMaterialStock,
    getOrbStockCount,
    hasOrbStock,
    consumeOrbStock,
    getPowderCount,
    equipInventoryItem
  };
})(window);
