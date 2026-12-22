/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 8, ENTREGA 99: INVENTÁRIO UNIFICADO & ESTOQUES
   Arquivo: js/ui/inventario.js
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/economy-engine.js (LIVRO_ALMA_ECONOMY)
     - js/core/encumbrance-engine.js (LIVRO_ALMA_ENCUMBRANCE)
     - js/core/time-engine.js (LIVRO_ALMA_TIME)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - data/armas/registro.js (GRIMORIO_ARMAS)
     - data/origens/registro-origens.js (LIVRO_ALMA_ORIGENS)
     - data/codex/phb-regras-economia.js (LIVRO_ALMA_PHB_REGRAS)
     - data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
     - data/bancadas/venenos.js (LIVRO_ALMA_VENENOS)
     - data/oficina/materiais.js (GRIMORIO_MATERIAIS)
   Responsabilidades (v4.2):
     - Gestão completa de equipamentos (Equipar/Desequipar com recálculo de CA),
       consumíveis (com aviso de validade 24h), munições, pólvoras, ferramentas,
       instrumentos musicais, Ramos (trava Ramo Marrom Curandeiro Nv.10+),
       Matérias-Primas (desconto −50% na Oficina) e Orbes de Essência (1×)
     - Barra de Carga real: 10 × (FOR + CON) × multiplicador + Mochila de Carga
       450 kg (sem somar peso interno) + peso físico de moedas (100 = 1 kg)
     - Alerta preventivo para porte dos 8 Venenos Ilegais (mesa presencial)
     - API completa de ponte (`LIVRO_ALMA_INVENTARIO`) para Oficina NPC v3.0
   ============================================================================ */

(function (global) {
  "use strict";

  const CATEGORY_META = {
    all:        { id: "all",        label: "Todos",           icon: "📦" },
    weapon:     { id: "weapon",     label: "Armas",           icon: "⚔️" },
    armor:      { id: "armor",      label: "Armaduras/Esc.",  icon: "🛡️" },
    focus:      { id: "focus",      label: "Focos",           icon: "🔮" },
    tool:       { id: "tool",       label: "Ferram./Inst.",   icon: "🛠️" },
    consumable: { id: "consumable", label: "Consumíveis",     icon: "🧪" },
    ammo:       { id: "ammo",       label: "Munição/Pólv.",   icon: "🏹" },
    material:   { id: "material",   label: "Matéria-Prima",   icon: "💎" },
    quest:      { id: "quest",      label: "Geral/Aventura",  icon: "🎒" }
  };

  const ORB_TIERS = [
    { id: "comum",      label: "Orbe Comum",      badge: "badge-ink" },
    { id: "incomum",    label: "Orbe Incomum",    badge: "badge-emerald" },
    { id: "raro",       label: "Orbe Raro",       badge: "badge-steel" },
    { id: "muito_raro", label: "Orbe Muito Raro", badge: "badge-arcane" },
    { id: "lendario",   label: "Orbe Lendário",   badge: "badge-gold" }
  ];

  const DEFAULT_CONTAINERS = [
    { id: "cont_mochila", name: "Mochila",      capacityKg: 30,  weightKg: 2.5, extradimensional: false },
    { id: "cont_cinto",   name: "Cinto Tático", capacityKg: 6,   weightKg: 0.5, extradimensional: false },
    { id: "cont_corpo",   name: "No Corpo",     capacityKg: 999, weightKg: 0,   extradimensional: false }
  ];

  const ui = {
    activeSub: "itens", // itens | ramos | estoque | recipientes
    catFilter: "all",
    contFilter: "all",
    search: ""
  };

  /* --------------------------------------------------------------------------
     1. ACESSORES SEGUROS & NORMALIZAÇÃO DE ESTRUTURA
     -------------------------------------------------------------------------- */
  function getStore()   { return global.LIVRO_ALMA_STORE || null; }
  function getEconomy() { return global.LIVRO_ALMA_ECONOMY || null; }
  function getEncumb()  { return global.LIVRO_ALMA_ENCUMBRANCE || null; }
  function getShell()   { return global.LIVRO_ALMA_SHELL || null; }
  function getArmas()   { return global.GRIMORIO_ARMAS || null; }
  function getOrigins() { return global.LIVRO_ALMA_ORIGENS || null; }
  function getMats()    { return global.GRIMORIO_MATERIAIS || null; }
  function getVenenos() { return global.LIVRO_ALMA_VENENOS || null; }
  function getHubBan()  { return global.LIVRO_ALMA_BANCADAS || null; }
  function getPhb()     { return global.LIVRO_ALMA_PHB_REGRAS || null; }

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

  function playSfx(name) {
    const sh = getShell();
    if (sh && typeof sh.playSfx === "function") sh.playSfx(name);
  }

  function toast(html) {
    const sh = getShell();
    if (sh && typeof sh.toast === "function") sh.toast(html);
  }

  function getActiveProfile(override) {
    if (override && override.character) return override;
    const st = getStore();
    return st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null;
  }

  function ensureInventory(prof) {
    const p = getActiveProfile(prof);
    if (!p) return null;
    if (!p.inventory || typeof p.inventory !== "object") {
      p.inventory = {};
    }
    const inv = p.inventory;
    if (!inv.currencies || typeof inv.currencies !== "object") {
      inv.currencies = { pc: 0, pp: 0, pe: 0, po: 0, pl: 0 };
    }
    if (!Array.isArray(inv.items)) inv.items = [];
    if (!Array.isArray(inv.containers) || !inv.containers.length) {
      inv.containers = DEFAULT_CONTAINERS.map((c) => Object.assign({}, c));
    }
    if (!inv.herbs || typeof inv.herbs !== "object") {
      inv.herbs = { amarelo: 0, verde: 0, laranja: 0, roxo: 0, vermelho: 0, azul: 0, branco: 0, preto: 0, marrom: 0 };
    }
    if (!inv.orbs || typeof inv.orbs !== "object") {
      inv.orbs = { comum: 0, incomum: 0, raro: 0, muito_raro: 0, lendario: 0 };
    }
    if (!inv.rawMaterials || typeof inv.rawMaterials !== "object") {
      inv.rawMaterials = {};
    }
    return inv;
  }

  function classifyItemCategory(it) {
    if (!it) return "quest";
    if (it.weaponId || it.category === "weapon") return "weapon";
    if (it.armorId || it.shieldId || it.category === "armor" || it.category === "shield") return "armor";
    if (it.focusId || it.category === "focus") return "focus";
    if (it.toolId || it.instrumentId || it.category === "tool") return "tool";
    if (it.category === "ammo" || it.powderId || it.ammoTypeId) return "ammo";
    if (it.category === "material" || it.subType === "poison_ingredient" || it.subType === "raw_material") return "material";
    if (it.category === "consumable" || it.category === "bomb" || it.poisonId) return "consumable";
    return "quest";
  }

  /* --------------------------------------------------------------------------
     2. CÁLCULO DE CARGA (10 × (FOR + CON), MOCHILA 450 KG & MOEDAS)
     -------------------------------------------------------------------------- */
  function computeWeightSummary(prof) {
    const enc = getEncumb();
    if (enc && typeof enc.computeProfileEncumbrance === "function") {
      const r = enc.computeProfileEncumbrance(prof);
      if (r && Number.isFinite(Number(r.maxKg))) return r;
    }

    const inv = ensureInventory(prof);
    const ch = (prof && prof.character) || {};
    const attrs = ch.finalAttrs || ch.baseAttrs || { FOR: 10, CON: 10 };
    const sizeMultMap = { "Miúdo": 0.5, "Pequeno": 1, "Médio": 1, "Grande": 2, "Enorme": 4, "Imenso": 8 };
    const mult = sizeMultMap[ch.size || "Médio"] || 1;
    const maxKg = Math.max(10, Math.round(10 * ((Number(attrs.FOR) || 10) + (Number(attrs.CON) || 10)) * mult));

    const extraDimIds = new Set(
      inv.containers.filter((c) => c && c.extradimensional).map((c) => c.id)
    );

    let itemsKg = 0;
    inv.items.forEach((it) => {
      if (!it || (Number(it.qty) || 0) <= 0) return;
      if (it.containerId && extraDimIds.has(it.containerId)) return; // Conteúdo extradimensional não pesa
      itemsKg += (Number(it.weightKg) || 0) * Math.max(1, Number(it.qty) || 1);
    });

    // Peso próprio dos recipientes extradimensionais (ex.: Mochila de Carga = 7,5 kg)
    inv.containers.forEach((c) => {
      if (c && c.extradimensional) itemsKg += Number(c.weightKg) || 7.5;
    });

    const cur = inv.currencies || {};
    const coinCount = (Number(cur.pc) || 0) + (Number(cur.pp) || 0) + (Number(cur.pe) || 0) + (Number(cur.po) || 0) + (Number(cur.pl) || 0);
    const coinsKg = Math.round((coinCount / 100) * 100) / 100;
    const currentKg = Math.round((itemsKg + coinsKg) * 100) / 100;
    const pct = Math.round((currentKg / maxKg) * 100);

    return {
      currentKg,
      itemsKg: Math.round(itemsKg * 100) / 100,
      coinsKg,
      maxKg,
      pct,
      overloaded: currentKg > maxKg
    };
  }

  /* --------------------------------------------------------------------------
     3. PONTE ECONÔMICA & ESTOQUE PARA OFICINA NPC v3.0 & RELÍQUIAS
     -------------------------------------------------------------------------- */
  function getTotalGoldPo(profOverride) {
    const p = getActiveProfile(profOverride);
    const inv = ensureInventory(p);
    if (!inv) return 0;
    const econ = getEconomy();
    if (econ && typeof econ.getTotalGoldPo === "function") return econ.getTotalGoldPo(inv.currencies);
    const c = inv.currencies;
    const copper = (Number(c.pc) || 0) + (Number(c.pp) || 0) * 10 + (Number(c.pe) || 0) * 50 + (Number(c.po) || 0) * 100 + (Number(c.pl) || 0) * 1000;
    return Math.round((copper / 100) * 100) / 100;
  }

  function canAffordPo(costPo, profOverride) {
    return getTotalGoldPo(profOverride) + 0.0001 >= (Number(costPo) || 0);
  }

  function spendPo(costPo, profOverride) {
    const p = getActiveProfile(profOverride);
    const st = getStore();
    if (!p || !st) return { ok: false, reason: "Nenhum perfil ativo." };
    if (typeof st.spendMoney === "function") {
      return st.spendMoney(Number(costPo) || 0, "po", { profile: p, reason: "oficina:spend" });
    }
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
    const inv = ensureInventory(p);
    if (!inv || !["pc", "pp", "pe", "po", "pl"].includes(coinKey)) return false;
    inv.currencies[coinKey] = Math.max(0, parseInt(amount, 10) || 0);
    if (getStore()) getStore().save("inventory:set-currency");
    return true;
  }

  function addCurrency(deltaObj, profOverride) {
    const p = getActiveProfile(profOverride);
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
    if (!p || !st) return null;
    if (typeof st.addItemToInventory === "function") {
      return st.addItemToInventory(itemObj, p);
    }
    const inv = ensureInventory(p);
    const entry = Object.assign({
      id: `itm_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
      qty: 1,
      weightKg: 0.5,
      valuePo: 0,
      containerId: "cont_mochila"
    }, itemObj);
    inv.items.unshift(entry);
    st.save("inventory:add-item");
    return entry;
  }

  function getMaterialStockCount(matId, profOverride) {
    const inv = ensureInventory(profOverride);
    if (!inv || !matId) return 0;
    const direct = Math.max(0, parseInt(inv.rawMaterials[matId], 10) || 0);
    const fromItems = inv.items
      .filter((it) => it && it.subType === "raw_material" && it.materialId === matId)
      .reduce((acc, it) => acc + Math.max(0, parseInt(it.qty, 10) || 0), 0);
    return direct + fromItems;
  }

  function hasMaterialStock(matId, qty, profOverride) {
    return getMaterialStockCount(matId, profOverride) >= Math.max(1, parseInt(qty, 10) || 1);
  }

  function consumeMaterialStock(matId, qty, profOverride) {
    const inv = ensureInventory(profOverride);
    let rem = Math.max(1, parseInt(qty, 10) || 1);
    if (!inv || getMaterialStockCount(matId, profOverride) < rem) return false;

    const direct = Math.max(0, parseInt(inv.rawMaterials[matId], 10) || 0);
    if (direct > 0) {
      const take = Math.min(direct, rem);
      inv.rawMaterials[matId] = direct - take;
      rem -= take;
    }
    for (let i = 0; i < inv.items.length && rem > 0; i++) {
      const it = inv.items[i];
      if (it && it.subType === "raw_material" && it.materialId === matId && (Number(it.qty) || 0) > 0) {
        const take = Math.min(Number(it.qty), rem);
        it.qty -= take;
        rem -= take;
      }
    }
    inv.items = inv.items.filter((x) => x && (Number(x.qty) || 0) > 0);
    if (getStore()) getStore().save("inventory:consume-mat");
    return rem === 0;
  }

  function getOrbStockCount(rarityId, profOverride) {
    const inv = ensureInventory(profOverride);
    return inv ? Math.max(0, parseInt(inv.orbs[rarityId], 10) || 0) : 0;
  }

  function hasOrbStock(rarityId, profOverride) {
    return getOrbStockCount(rarityId, profOverride) >= 1;
  }

  function consumeOrbStock(rarityId, profOverride) {
    const inv = ensureInventory(profOverride);
    if (!inv || getOrbStockCount(rarityId, profOverride) < 1) return false;
    inv.orbs[rarityId] = Math.max(0, (parseInt(inv.orbs[rarityId], 10) || 0) - 1);
    if (getStore()) getStore().save("inventory:consume-orb");
    return true;
  }

  function getPowderCount(powderId, profOverride) {
    const inv = ensureInventory(profOverride);
    if (!inv) return 0;
    return inv.items
      .filter((it) => it && it.subType === "powder" && it.powderId === powderId)
      .reduce((acc, it) => acc + Math.max(0, parseInt(it.qty, 10) || 0), 0);
  }

  function equipInventoryItem(prof, item) {
    const p = getActiveProfile(prof);
    const inv = ensureInventory(p);
    const st = getStore();
    if (!p || !inv || !item || !st) return;

    const target = typeof item === "string" ? inv.items.find((x) => x && x.id === item) : item;
    if (!target) return;

    const nextEquipped = !target.equipped;
    const cat = classifyItemCategory(target);

    // Somente 1 Armadura e 1 Escudo equipados por vez (mantém CA reativa B3.1 sempre coerente)
    if (nextEquipped && cat === "armor") {
      const isShield = Boolean(target.shieldId || target.category === "shield");
      inv.items.forEach((other) => {
        if (!other || other.id === target.id || !other.equipped) return;
        const otherIsShield = Boolean(other.shieldId || other.category === "shield");
        const otherIsArmor = Boolean(other.armorId || other.category === "armor");
        if (isShield && otherIsShield) other.equipped = false;
        if (!isShield && otherIsArmor) other.equipped = false;
      });
    }

    target.equipped = nextEquipped;
    if (nextEquipped) target.containerId = "cont_corpo";
    else if (target.containerId === "cont_corpo") target.containerId = "cont_mochila";

    st.save("inventory:equip");
    if (typeof st.notifyVitalsRecalc === "function") st.notifyVitalsRecalc(p, "inventory:equip");
    playSfx("click");
    if (getShell()) getShell().renderHeaderAndChrome();
    toast(`${nextEquipped ? "⚔️ Equipou" : "🎒 Guardou"} <strong>${esc(target.name)}</strong>!`);
  }

  /* --------------------------------------------------------------------------
     4. MODAL "+ ADICIONAR ITEM DO CATÁLOGO OU CUSTOM"
     -------------------------------------------------------------------------- */
  function openAddItemModal(prof, container) {
    const sh = getShell();
    const st = getStore();
    const armApi = getArmas();
    const origApi = getOrigins();
    const phbApi = getPhb();
    if (!sh || !st) return;

    const weaponsAll = armApi && typeof armApi.getAll === "function" ? armApi.getAll() : [];
    const toolsAll = [].concat(
      (origApi && Array.isArray(origApi.TOOLS_DB)) ? origApi.TOOLS_DB : [],
      (origApi && Array.isArray(origApi.INSTRUMENTS_DB)) ? origApi.INSTRUMENTS_DB : []
    );
    const gearAll = (phbApi && Array.isArray(phbApi.ADVENTURING_GEAR_DB)) ? phbApi.ADVENTURING_GEAR_DB : [];

    const body = sh.openDialog("🎒 Adicionar Item ao Inventário", `
      <div class="segmented wrap" id="inv-add-tabs" style="margin-bottom:0.65rem;">
        <button type="button" class="seg-btn active" data-add-mode="equip">⚔️ Armas, Armaduras &amp; Focos (${weaponsAll.length})</button>
        <button type="button" class="seg-btn" data-add-mode="tool">🛠️ Ferram. &amp; Inst. (${toolsAll.length})</button>
        <button type="button" class="seg-btn" data-add-mode="gear">⛺ Aventura (${gearAll.length})</button>
        <button type="button" class="seg-btn" data-add-mode="custom">✏️ Item Livre</button>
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
          <label for="inv-pick-equip" class="mini-label" style="display:block;">Equipamento (Catálogo Completo 5.5e + Guia):
            <select id="inv-pick-equip" name="invAddEquip" style="width:100%; margin-top:0.2rem;">
              ${weaponsAll.map((w) => `<option value="${esc(w.id)}">[${esc(w.group)}] ${esc(w.name)} (${w.costPo || w.pricePo || 0} po • ${w.weightKg || 1} kg)</option>`).join("")}
            </select>
          </label>
          <div style="text-align:right; margin-top:0.75rem;">
            <button type="button" id="btn-inv-confirm-equip" class="btn btn-gold">+ Adicionar à Mochila</button>
          </div>`;
        box.querySelector("#btn-inv-confirm-equip").onclick = () => {
          const wid = box.querySelector("#inv-pick-equip").value;
          const w = weaponsAll.find((x) => x.id === wid);
          if (!w) return;
          const kind = w.itemKind || (w.group === "Armaduras" ? "armor" : (w.group === "Escudos" ? "shield" : (w.group === "Focos" ? "focus" : "weapon")));
          addItem({
            name: w.name,
            category: kind,
            weaponId: kind === "weapon" ? w.id : null,
            armorId: kind === "armor" ? w.id : null,
            shieldId: kind === "shield" ? w.id : null,
            focusId: kind === "focus" ? w.id : null,
            armorCategory: w.armorCategory || "",
            baseAC: w.baseAC || null,
            acBonus: w.acBonus || null,
            materials: [w.defaultMaterial || "ferro"],
            qty: 1,
            weightKg: Number(w.weightKg) || 1,
            valuePo: Number(w.costPo || w.pricePo) || 5,
            nonStackable: true,
            desc: w.damageDie ? `${w.damageDie} ${w.damageType || ""}${w.baseMastery ? ` • Maestria: ${w.baseMastery}` : ""}` : (w.desc || "")
          }, prof);
          playSfx("coin");
          sh.closeDialog();
          render(prof, container);
          toast(`⚔️ <strong>${esc(w.name)}</strong> adicionado ao Inventário!`);
        };
      } else if (mode === "tool") {
        box.innerHTML = `
          <label for="inv-pick-tool" class="mini-label" style="display:block;">Ferramenta ou Instrumento Musical:
            <select id="inv-pick-tool" name="invAddTool" style="width:100%; margin-top:0.2rem;">
              ${toolsAll.map((t) => `<option value="${esc(t.id)}">${esc(t.name)} (${t.costPo || 10} po • ${t.weightKg || 1} kg)</option>`).join("")}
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
          addItem({
            name: t.name,
            category: "tool",
            subType: isInst ? "instrument" : "tool",
            toolId: isInst ? null : t.id,
            instrumentId: isInst ? t.id : null,
            qty: 1,
            weightKg: Number(t.weightKg) || 1,
            valuePo: Number(t.costPo) || 10,
            desc: t.desc || (isInst ? "Instrumento Musical físico." : "Ferramenta de ofício (habilita Bancada correspondente).")
          }, prof);
          playSfx("coin");
          sh.closeDialog();
          render(prof, container);
          toast(`🛠️ <strong>${esc(t.name)}</strong> guardado no Inventário!`);
        };
      } else if (mode === "gear") {
        box.innerHTML = `
          <label for="inv-pick-gear" class="mini-label" style="display:block;">Equipamento de Aventura (PHB 2024):
            <select id="inv-pick-gear" name="invAddGear" style="width:100%; margin-top:0.2rem;">
              ${gearAll.map((g) => `<option value="${esc(g.id)}">${esc(g.name)} (${g.costPo} po • ${g.weightKg} kg)</option>`).join("")}
            </select>
          </label>
          <div style="text-align:right; margin-top:0.75rem;">
            <button type="button" id="btn-inv-confirm-gear" class="btn btn-gold">+ Adicionar Item</button>
          </div>`;
        box.querySelector("#btn-inv-confirm-gear").onclick = () => {
          const gid = box.querySelector("#inv-pick-gear").value;
          const g = gearAll.find((x) => x.id === gid);
          if (!g) return;
          addItem({
            name: g.name,
            category: norm(g.name).includes("pocao") || norm(g.name).includes("antitoxina") || norm(g.name).includes("acido") || norm(g.name).includes("fogo") ? "consumable" : "quest",
            qty: 1,
            weightKg: Number(g.weightKg) || 0.5,
            valuePo: Number(g.costPo) || 1,
            desc: g.desc || ""
          }, prof);
          playSfx("coin");
          sh.closeDialog();
          render(prof, container);
          toast(`🎒 <strong>${esc(g.name)}</strong> adicionado!`);
        };
      } else {
        box.innerHTML = `
          <div class="field-pair">
            <label for="inv-c-name">Nome do Item *<input type="text" id="inv-c-name" name="invCustomName" placeholder="Ex.: Chave de Prata"></label>
            <label for="inv-c-cat">Categoria
              <select id="inv-c-cat" name="invCustomCat">
                <option value="quest">Geral / Missão</option>
                <option value="consumable">Consumível / Poção</option>
                <option value="weapon">Arma</option>
                <option value="armor">Armadura / Escudo</option>
                <option value="tool">Ferramenta / Kit</option>
                <option value="ammo">Munição / Pólvora</option>
              </select>
            </label>
          </div>
          <div class="three-col-layout" style="margin-top:0.45rem;">
            <label for="inv-c-qty" class="mini-label">Qtd.<input type="number" id="inv-c-qty" name="invCustomQty" min="1" value="1" style="width:100%;"></label>
            <label for="inv-c-kg" class="mini-label">Peso (kg)<input type="number" id="inv-c-kg" name="invCustomKg" min="0" step="0.1" value="0.5" style="width:100%;"></label>
            <label for="inv-c-po" class="mini-label">Valor (po)<input type="number" id="inv-c-po" name="invCustomPo" min="0" step="0.5" value="1" style="width:100%;"></label>
          </div>
          <label for="inv-c-desc" class="mini-label" style="display:block; margin-top:0.45rem;">Descrição
            <input type="text" id="inv-c-desc" name="invCustomDesc" placeholder="Efeito, notas ou origem..." style="width:100%; margin-top:0.2rem;">
          </label>
          <div style="text-align:right; margin-top:0.75rem;">
            <button type="button" id="btn-inv-confirm-custom" class="btn btn-gold">+ Salvar Item</button>
          </div>`;
        box.querySelector("#btn-inv-confirm-custom").onclick = () => {
          const name = box.querySelector("#inv-c-name").value.trim();
          if (!name) { toast("⚠️ Informe o nome do item."); return; }
          addItem({
            name,
            category: box.querySelector("#inv-c-cat").value,
            qty: Math.max(1, parseInt(box.querySelector("#inv-c-qty").value, 10) || 1),
            weightKg: Math.max(0, Number(box.querySelector("#inv-c-kg").value) || 0),
            valuePo: Math.max(0, Number(box.querySelector("#inv-c-po").value) || 0),
            desc: box.querySelector("#inv-c-desc").value.trim()
          }, prof);
          playSfx("coin");
          sh.closeDialog();
          render(prof, container);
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
     5. RENDER PRINCIPAL DA SUB-ABA INVENTÁRIO
     -------------------------------------------------------------------------- */
  function render(prof, container) {
    const st = getStore();
    const sh = getShell();
    const venApi = getVenenos();
    const hubBan = getHubBan();
    const matApi = getMats();
    if (!prof || !container || !st) return;

    const inv = ensureInventory(prof);
    const weight = computeWeightSummary(prof);
    const totalPo = getTotalGoldPo(prof);
    const illegalAudit = (venApi && typeof venApi.auditIllegalPossession === "function")
      ? venApi.auditIllegalPossession(prof)
      : { hasIllegal: false };

    container.innerHTML = `
      <!-- CABEÇALHO ECONÔMICO & BARRA DE CARGA REAL -->
      <div class="parchment-box" style="margin-bottom:0.75rem;">
        <div class="box-header">
          <div>
            <h2>🎒 Inventário Unificado &amp; Estoques</h2>
            <div class="tag-list" style="margin-top:0.2rem;">
              <span class="badge ${weight.overloaded ? "badge-wax" : "badge-emerald"}">⚖️ Carga: ${weight.currentKg} / ${weight.maxKg} kg (${weight.pct}%)</span>
              <span class="badge badge-ink">Itens: ${weight.itemsKg} kg • Moedas: ${weight.coinsKg} kg</span>
              <span class="badge badge-gold">💰 ${totalPo.toLocaleString("pt-BR")} po</span>
            </div>
          </div>
          <div class="inline-controls wrap">
            <button type="button" id="btn-inv-gold" class="btn btn-gold btn-sm">💰 5 Moedas</button>
            <button type="button" id="btn-inv-add" class="btn btn-wax btn-sm">+ Adicionar Item</button>
          </div>
        </div>

        <div class="tag-list" style="margin-bottom:0.5rem;">
          <span class="tag-chip">PL: <strong>${inv.currencies.pl || 0}</strong></span>
          <span class="tag-chip">PO: <strong>${inv.currencies.po || 0}</strong></span>
          <span class="tag-chip">PE: <strong>${inv.currencies.pe || 0}</strong></span>
          <span class="tag-chip">PP: <strong>${inv.currencies.pp || 0}</strong></span>
          <span class="tag-chip">PC: <strong>${inv.currencies.pc || 0}</strong></span>
        </div>

        ${illegalAudit.hasIllegal ? `
          <div class="lock-notice" style="margin-bottom:0.5rem;">
            <strong>${esc(illegalAudit.verdict)}</strong>
            <div style="font-size:0.76rem; margin-top:0.15rem;">${esc(illegalAudit.cautionHint)}</div>
          </div>` : ""}

        <div class="segmented wrap">
          <button type="button" class="seg-btn ${ui.activeSub === "itens" ? "active" : ""}" data-inv-sub="itens">📦 Itens (${inv.items.length})</button>
          <button type="button" class="seg-btn ${ui.activeSub === "ramos" ? "active" : ""}" data-inv-sub="ramos">🌿 Bolsa de Ramos</button>
          <button type="button" class="seg-btn ${ui.activeSub === "estoque" ? "active" : ""}" data-inv-sub="estoque">💎 Matérias-Primas &amp; Orbes</button>
          <button type="button" class="seg-btn ${ui.activeSub === "recipientes" ? "active" : ""}" data-inv-sub="recipientes">🎒 Recipientes (${inv.containers.length})</button>
        </div>
      </div>

      <div id="inv-sub-body"></div>
    `;

    container.querySelector("#btn-inv-gold").onclick = () => { if (sh) sh.openGoldModal(); };
    container.querySelector("#btn-inv-add").onclick = () => openAddItemModal(prof, container);
    container.querySelectorAll("[data-inv-sub]").forEach((b) => {
      b.onclick = () => { ui.activeSub = b.dataset.invSub; playSfx("click"); render(prof, container); };
    });

    const body = container.querySelector("#inv-sub-body");
    if (ui.activeSub === "itens") renderItemsSub(prof, inv, body, container);
    else if (ui.activeSub === "ramos") renderRamosSub(prof, inv, body, container, hubBan);
    else if (ui.activeSub === "estoque") renderEstoqueSub(prof, inv, body, container, matApi);
    else renderRecipientesSub(prof, inv, body, container);
  }

  function renderItemsSub(prof, inv, body, rootContainer) {
    const st = getStore();
    const nowHrs = (global.LIVRO_ALMA_TIME && typeof global.LIVRO_ALMA_TIME.getTotalHours === "function")
      ? global.LIVRO_ALMA_TIME.getTotalHours()
      : 0;

    const filtered = inv.items.filter((it) => {
      if (!it || (Number(it.qty) || 0) <= 0) return false;
      const cat = classifyItemCategory(it);
      if (ui.catFilter !== "all" && cat !== ui.catFilter) return false;
      if (ui.contFilter !== "all" && (it.containerId || "cont_mochila") !== ui.contFilter) return false;
      if (ui.search.trim()) {
        const q = norm(ui.search);
        if (!norm(`${it.name} ${it.desc || ""} ${(it.materials || []).join(" ")}`).includes(q)) return false;
      }
      return true;
    });

    const contMap = {};
    inv.containers.forEach((c) => { contMap[c.id] = c.name; });

    body.innerHTML = `
      <div class="parchment-box">
        <div class="shelf-controls-row">
          <input type="text" id="inv-search-inp" name="inventorySearch" placeholder="🔍 Filtrar itens por nome ou material..." value="${esc(ui.search)}">
          <select id="inv-cat-sel" name="inventoryCategoryFilter" aria-label="Filtrar categoria">
            ${Object.keys(CATEGORY_META).map((k) => `<option value="${k}" ${ui.catFilter === k ? "selected" : ""}>${CATEGORY_META[k].icon} ${CATEGORY_META[k].label}</option>`).join("")}
          </select>
          <select id="inv-cont-sel" name="inventoryContainerFilter" aria-label="Filtrar recipiente">
            <option value="all">Todos Recipientes</option>
            ${inv.containers.map((c) => `<option value="${esc(c.id)}" ${ui.contFilter === c.id ? "selected" : ""}>${esc(c.name)}</option>`).join("")}
          </select>
        </div>

        ${filtered.length ? `
          <div style="display:flex; flex-direction:column; gap:0.42rem;">
            ${filtered.map((it) => {
              const cat = classifyItemCategory(it);
              const canEquip = ["weapon", "armor", "focus"].includes(cat);
              const expRem = it.expiresAtTotalHours != null ? Math.round(it.expiresAtTotalHours - nowHrs) : null;
              const isExpired = expRem != null && expRem <= 0;
              return `
                <div class="feature-card" style="border-left-color:${it.isIllegal ? "var(--wax)" : (it.equipped ? "var(--emerald)" : "var(--gold)")};">
                  <div class="box-header" style="margin-bottom:0.15rem;">
                    <div>
                      <strong>${it.equipped ? "✅ " : ""}${it.isIllegal ? "☠️ " : ""}${esc(it.name)}</strong>
                      <span class="badge badge-ink">×${it.qty}</span>
                      <span class="badge badge-ink">⚖️ ${Math.round((Number(it.weightKg) || 0) * (Number(it.qty) || 1) * 100) / 100} kg</span>
                      ${it.isMasterwork ? `<span class="badge badge-gold">★ Obra-Prima</span>` : ""}
                      ${expRem != null ? `<span class="badge ${isExpired ? "badge-wax" : "badge-gold"}">${isExpired ? "⚠️ Estragado" : `⏳ ${expRem}h`}</span>` : ""}
                    </div>
                    <div class="inline-controls wrap">
                      ${canEquip ? `<button type="button" class="btn btn-sm ${it.equipped ? "btn-emerald" : "btn-gold"}" data-equip-id="${esc(it.id)}">${it.equipped ? "Guard." : "⚔️ Equipar"}</button>` : ""}
                      <button type="button" class="btn btn-ink btn-sm" data-qty-dec="${esc(it.id)}">−</button>
                      <button type="button" class="btn btn-ink btn-sm" data-qty-inc="${esc(it.id)}">+</button>
                      <button type="button" class="btn btn-wax btn-sm" data-del-item="${esc(it.id)}" title="Descartar item">🗑️</button>
                    </div>
                  </div>
                  ${it.desc ? `<div style="font-size:0.79rem;">${esc(it.desc)}</div>` : ""}
                  <div class="inline-controls wrap" style="margin-top:0.2rem; justify-content:space-between;">
                    <span class="muted-note" style="font-size:0.74rem;">Local: <strong>${esc(contMap[it.containerId] || "Mochila")}</strong>${it.valuePo ? ` • Valor unit.: ${it.valuePo} po` : ""}</span>
                    <select id="inv-mv-${esc(it.id)}" name="invMove_${esc(it.id)}" data-move-item="${esc(it.id)}" style="padding:0.15rem 0.35rem; font-size:0.74rem;">
                      ${inv.containers.map((c) => `<option value="${esc(c.id)}" ${(it.containerId || "cont_mochila") === c.id ? "selected" : ""}>Mover p/ ${esc(c.name)}</option>`).join("")}
                    </select>
                  </div>
                </div>`;
            }).join("")}
          </div>` : `<div class="muted-note" style="text-align:center; padding:1rem;">Nenhum item encontrado neste filtro.</div>`}
      </div>
    `;

    body.querySelector("#inv-search-inp").oninput = (e) => { ui.search = e.target.value; render(prof, rootContainer); };
    body.querySelector("#inv-cat-sel").onchange = (e) => { ui.catFilter = e.target.value; render(prof, rootContainer); };
    body.querySelector("#inv-cont-sel").onchange = (e) => { ui.contFilter = e.target.value; render(prof, rootContainer); };

    body.querySelectorAll("[data-equip-id]").forEach((b) => {
      b.onclick = () => { equipInventoryItem(prof, b.dataset.equipId); render(prof, rootContainer); };
    });
    body.querySelectorAll("[data-qty-inc]").forEach((b) => {
      b.onclick = () => {
        const it = inv.items.find((x) => x && x.id === b.dataset.qtyInc);
        if (it) { it.qty = (Number(it.qty) || 1) + 1; st.save("inventory:qty"); render(prof, rootContainer); }
      };
    });
    body.querySelectorAll("[data-qty-dec]").forEach((b) => {
      b.onclick = () => {
        const it = inv.items.find((x) => x && x.id === b.dataset.qtyDec);
        if (it) {
          it.qty = (Number(it.qty) || 1) - 1;
          if (it.qty <= 0) inv.items = inv.items.filter((x) => x && x.id !== it.id);
          st.save("inventory:qty");
          render(prof, rootContainer);
        }
      };
    });
    body.querySelectorAll("[data-del-item]").forEach((b) => {
      b.onclick = () => {
        inv.items = inv.items.filter((x) => x && x.id !== b.dataset.delItem);
        st.save("inventory:del");
        if (typeof st.notifyVitalsRecalc === "function") st.notifyVitalsRecalc(prof, "inventory:del");
        playSfx("click");
        render(prof, rootContainer);
      };
    });
    body.querySelectorAll("[data-move-item]").forEach((sel) => {
      sel.onchange = () => {
        const it = inv.items.find((x) => x && x.id === sel.dataset.moveItem);
        if (it) { it.containerId = sel.value; st.save("inventory:move"); render(prof, rootContainer); }
      };
    });
  }

  function renderRamosSub(prof, inv, body, rootContainer, hubBan) {
    const st = getStore();
    const visibleBranches = (hubBan && typeof hubBan.getVisibleHerbBranches === "function")
      ? hubBan.getVisibleHerbBranches(prof)
      : [
          { id: "amarelo", name: "Ramo Amarelo", color: "#e6c229", pricePo: 5 },
          { id: "verde", name: "Ramo Verde", color: "#3aa655", pricePo: 5 },
          { id: "laranja", name: "Ramo Laranja", color: "#e67e22", pricePo: 5 },
          { id: "roxo", name: "Ramo Roxo", color: "#8e44ad", pricePo: 5 },
          { id: "vermelho", name: "Ramo Vermelho", color: "#c0392b", pricePo: 50 },
          { id: "azul", name: "Ramo Azul", color: "#2980b9", pricePo: 50 },
          { id: "branco", name: "Ramo Branco", color: "#ecf0f1", pricePo: 150 },
          { id: "preto", name: "Ramo Preto", color: "#2c2c34", pricePo: 150 }
        ];

    body.innerHTML = `
      <div class="parchment-box">
        <div class="box-header">
          <h3>🌿 Bolsa de Ramos Herbáceos</h3>
          <span class="badge badge-emerald">Usados em Herbalismo, Venenos, Bombas, Cozinha &amp; Xamã</span>
        </div>
        <div class="card-grid">
          ${visibleBranches.map((b) => {
            const qty = Math.max(0, parseInt(inv.herbs[b.id], 10) || 0);
            return `
              <div class="feature-card" style="border-left-color:${b.color};">
                <div class="box-header" style="margin-bottom:0.15rem;">
                  <strong><span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${b.color};border:1px solid #222;margin-right:5px;"></span>${esc(b.name)}</strong>
                  <span class="badge badge-gold">×${qty}</span>
                </div>
                <div class="muted-note" style="font-size:0.75rem;">${b.buyable === false ? "Exclusivo Curandeiro Nv.10+" : `Ref.: ${b.pricePo} po/ramo`}</div>
                <div class="inline-controls" style="margin-top:0.25rem;">
                  <button type="button" class="btn btn-ink btn-sm" data-herb-adj="${esc(b.id)}:-1" ${qty <= 0 ? "disabled" : ""}>−1</button>
                  <button type="button" class="btn btn-emerald btn-sm" data-herb-adj="${esc(b.id)}:+1">+1</button>
                  <button type="button" class="btn btn-gold btn-sm" data-herb-adj="${esc(b.id)}:+4">+4</button>
                </div>
              </div>`;
          }).join("")}
        </div>
      </div>
    `;

    body.querySelectorAll("[data-herb-adj]").forEach((btn) => {
      btn.onclick = () => {
        const [id, dStr] = btn.dataset.herbAdj.split(":");
        inv.herbs[id] = Math.max(0, (parseInt(inv.herbs[id], 10) || 0) + parseInt(dStr, 10));
        st.save("inventory:herbs");
        playSfx("click");
        render(prof, rootContainer);
      };
    });
  }

  function renderEstoqueSub(prof, inv, body, rootContainer, matApi) {
    const st = getStore();
    const allMats = (matApi && Array.isArray(matApi.LIST)) ? matApi.LIST : [];
    const ownedMatKeys = Object.keys(inv.rawMaterials || {}).filter((k) => (parseInt(inv.rawMaterials[k], 10) || 0) > 0);

    body.innerHTML = `
      <div class="two-col-layout">
        <div class="parchment-box">
          <div class="box-header">
            <h3>🔮 Orbes de Essência (Encantamento 1× na Oficina)</h3>
          </div>
          <p class="muted-note" style="margin-bottom:0.45rem;">Consumir 1 Orbe na Oficina NPC elimina o multiplicador de 3× em moedas ao encantar equipamentos.</p>
          ${ORB_TIERS.map((o) => {
            const q = getOrbStockCount(o.id, prof);
            return `
              <div class="vault-item">
                <span><span class="badge ${o.badge}">${esc(o.label)}</span></span>
                <div class="inline-controls">
                  <strong>×${q}</strong>
                  <button type="button" class="btn btn-ink btn-sm" data-orb-adj="${o.id}:-1" ${q <= 0 ? "disabled" : ""}>−1</button>
                  <button type="button" class="btn btn-emerald btn-sm" data-orb-adj="${o.id}:+1">+1</button>
                </div>
              </div>`;
          }).join("")}
        </div>

        <div class="parchment-box">
          <div class="box-header">
            <h3>💎 Matérias-Primas Brutas (−50% na Oficina NPC)</h3>
          </div>
          <div class="inline-controls wrap" style="margin-bottom:0.55rem;">
            <select id="inv-raw-mat-sel" name="inventoryRawMaterial" style="flex:1;">
              ${allMats.map((m) => `<option value="${esc(m.id)}">[T${m.tier}] ${esc(m.name)} (${esc(m.family)})</option>`).join("")}
            </select>
            <button type="button" id="btn-inv-add-raw" class="btn btn-emerald btn-sm">+1 Lote</button>
          </div>
          ${ownedMatKeys.length ? ownedMatKeys.map((mid) => {
            const m = matApi && matApi.getById ? matApi.getById(mid) : { name: mid, tier: "C" };
            const q = inv.rawMaterials[mid];
            return `
              <div class="vault-item">
                <strong>[T${m.tier}] ${esc(m.name)}</strong>
                <div class="inline-controls">
                  <span>×${q}</span>
                  <button type="button" class="btn btn-ink btn-sm" data-raw-adj="${esc(mid)}:-1">−1</button>
                  <button type="button" class="btn btn-emerald btn-sm" data-raw-adj="${esc(mid)}:+1">+1</button>
                </div>
              </div>`;
          }).join("") : `<div class="muted-note">Nenhuma matéria-prima bruta estocada.</div>`}
        </div>
      </div>
    `;

    body.querySelectorAll("[data-orb-adj]").forEach((b) => {
      b.onclick = () => {
        const [oid, dStr] = b.dataset.orbAdj.split(":");
        inv.orbs[oid] = Math.max(0, (parseInt(inv.orbs[oid], 10) || 0) + parseInt(dStr, 10));
        st.save("inventory:orbs");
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
        st.save("inventory:raw-mat");
        playSfx("coin");
        render(prof, rootContainer);
      };
    }

    body.querySelectorAll("[data-raw-adj]").forEach((b) => {
      b.onclick = () => {
        const [mid, dStr] = b.dataset.rawAdj.split(":");
        inv.rawMaterials[mid] = Math.max(0, (parseInt(inv.rawMaterials[mid], 10) || 0) + parseInt(dStr, 10));
        if (inv.rawMaterials[mid] <= 0) delete inv.rawMaterials[mid];
        st.save("inventory:raw-mat");
        render(prof, rootContainer);
      };
    });
  }

  function renderRecipientesSub(prof, inv, body, rootContainer) {
    const st = getStore();
    const hasBagHolding = inv.containers.some((c) => c && c.extradimensional);

    body.innerHTML = `
      <div class="parchment-box">
        <div class="box-header">
          <h3>🎒 Recipientes &amp; Mochila de Carga (450 kg)</h3>
          ${!hasBagHolding ? `<button type="button" id="btn-inv-add-boh" class="btn btn-arcane btn-sm">✨ + Mochila de Carga (450 kg)</button>` : ""}
        </div>
        ${inv.containers.map((c, idx) => {
          const usedKg = inv.items
            .filter((it) => it && (it.containerId || "cont_mochila") === c.id)
            .reduce((acc, it) => acc + (Number(it.weightKg) || 0) * Math.max(1, Number(it.qty) || 1), 0);
          return `
            <div class="vault-item">
              <div>
                <strong>${c.extradimensional ? "✨ " : "🎒 "}${esc(c.name)}</strong>
                ${c.extradimensional ? `<span class="badge badge-arcane">Extradimensional (conteúdo não pesa!)</span>` : ""}
                <div class="muted-note">Uso: ${Math.round(usedKg * 100) / 100} / ${c.capacityKg} kg • Peso próprio: ${c.weightKg} kg</div>
              </div>
              ${idx >= 3 ? `<button type="button" class="btn btn-ink btn-sm" data-del-cont="${idx}">✕</button>` : ""}
            </div>`;
        }).join("")}
      </div>
    `;

    const btnBoh = body.querySelector("#btn-inv-add-boh");
    if (btnBoh) {
      btnBoh.onclick = () => {
        inv.containers.push({
          id: "cont_mochila_carga",
          name: "Mochila de Carga (450 kg)",
          capacityKg: 450,
          weightKg: 7.5,
          extradimensional: true
        });
        st.save("inventory:add-boh");
        playSfx("unlock");
        render(prof, rootContainer);
        toast("✨ <strong>Mochila de Carga (450 kg)</strong> adicionada! Itens movidos para ela não somam na sua sobrecarga.");
      };
    }

    body.querySelectorAll("[data-del-cont]").forEach((b) => {
      b.onclick = () => {
        const idx = parseInt(b.dataset.delCont, 10);
        const removed = inv.containers.splice(idx, 1)[0];
        if (removed) {
          inv.items.forEach((it) => { if (it && it.containerId === removed.id) it.containerId = "cont_mochila"; });
        }
        st.save("inventory:del-cont");
        render(prof, rootContainer);
      };
    });
  }

  /* --------------------------------------------------------------------------
     6. EXPORTAÇÃO PÚBLICA (`LIVRO_ALMA_INVENTARIO`)
     -------------------------------------------------------------------------- */
  global.LIVRO_ALMA_INVENTARIO = {
    render,
    ensureInventory,
    computeWeightSummary,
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
