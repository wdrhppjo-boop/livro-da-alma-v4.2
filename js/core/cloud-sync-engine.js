/* ============================================================================
   LIVRO DA ALMA v8.19 — MOTOR DE NUVEM FIRESTORE, TROCAS ONLINE & MESA AO VIVO
   Arquivo: js/core/cloud-sync-engine.js
   Exportação Global: window.LIVRO_ALMA_CLOUD (+ alias LIVRO_ALMA_DRIVE)
   Recursos:
     - Sincronização automática de perfis com Cloud Firestore (debounce >= 1.8s)
     - Limite de 5 personagens por conta Google (ilimitado com Hub do Mestre)
     - Envio e recebimento direto de itens e moedas entre jogadores (sem QR)
     - Caixa de Entregas em tempo real (Aceitar / Recusar / Cancelar / Recuperar)
     - Painel Mesa ao Vivo para o Mestre com resumo em tempo real e envio em 1 clique
   ============================================================================ */

(function (global) {
  "use strict";

  const MAX_PLAYER_PROFILES = 5;
  const SYNC_DEBOUNCE_MS = 1800;

  const state = {
    syncing: false,
    lastSyncLabel: "",
    error: null,
    pendingTransfers: [],
    knownPendingIds: new Set(),
    tableCharacters: [],
    slotMap: {},       // localProfileId -> { docId, slotIndex }
    lastHashes: {},    // localProfileId -> last synced JSON hash
    unsubIncoming: null,
    unsubTable: null,
    debounceTimer: null,
    suppressNextSync: false,
    initialized: false
  };

  function getBridge()  { return global.LIVRO_ALMA_CLOUD_BRIDGE || null; }
  function getStore()   { return global.LIVRO_ALMA_STORE || null; }
  function getShell()   { return global.LIVRO_ALMA_SHELL || null; }
  function getSheet()   { return global.LIVRO_ALMA_SHEET || null; }
  function getEconomy() { return global.LIVRO_ALMA_ECONOMY || null; }
  function getSealed()  { return global.LIVRO_ALMA_SEALED || null; }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function toast(html, ms) {
    const sh = getShell();
    if (sh && typeof sh.toast === "function") sh.toast(html, ms || 3800);
  }

  function playSfx(name) {
    const sh = getShell();
    if (sh && typeof sh.playSfx === "function") sh.playSfx(name);
  }

  function formatNowBr() {
    try {
      return new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
    } catch (_) {
      return "";
    }
  }

  function formatTimestampBr(ts) {
    if (!ts) return "";
    try {
      const d = typeof ts.toDate === "function" ? ts.toDate() : new Date(ts);
      return d.toLocaleString("pt-BR", {
        day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit"
      });
    } catch (_) {
      return "";
    }
  }

  function formatCoinsSummary(coins) {
    const c = coins && typeof coins === "object" ? coins : {};
    const parts = [];
    if (Number(c.pl) > 0) parts.push(`${Math.floor(c.pl)} pl`);
    if (Number(c.po) > 0) parts.push(`${Math.floor(c.po)} po`);
    if (Number(c.pe) > 0) parts.push(`${Math.floor(c.pe)} pe`);
    if (Number(c.pp) > 0) parts.push(`${Math.floor(c.pp)} pp`);
    if (Number(c.pc) > 0) parts.push(`${Math.floor(c.pc)} pc`);
    return parts.length ? parts.join(", ") : "0 pc";
  }

  function isUnlimitedProfiles() {
    const st = getStore();
    const bridge = getBridge();
    const localGm = Boolean(st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked());
    const cloudGm = Boolean(bridge && typeof bridge.isCloudGm === "function" && bridge.isCloudGm());
    return localGm || cloudGm;
  }

  function fastHash(obj) {
    try {
      const str = JSON.stringify(obj);
      let h = 2166136261;
      for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      return `${str.length}:${(h >>> 0).toString(36)}`;
    } catch (_) {
      return String(Date.now());
    }
  }

  /* --------------------------------------------------------------------------
     1. FUNÇÕES PURAS DE RESUMO, SLOTS E APLICAÇÃO DE ENTREGAS (TESTÁVEIS)
     -------------------------------------------------------------------------- */
  function assignProfileSlots(profiles, existingSlotMap, unlimited) {
    const list = Array.isArray(profiles) ? profiles.filter(Boolean) : [];
    const maxSlots = unlimited ? 999 : MAX_PLAYER_PROFILES;
    const result = {};
    const usedSlots = new Set();

    // Preserva slots já atribuídos quando ainda válidos
    list.forEach((p) => {
      const prev = existingSlotMap && existingSlotMap[p.id];
      if (prev && Number.isInteger(prev.slotIndex) && prev.slotIndex >= 0 && prev.slotIndex < maxSlots && !usedSlots.has(prev.slotIndex)) {
        usedSlots.add(prev.slotIndex);
        result[p.id] = { docId: `slot_${prev.slotIndex}`, slotIndex: prev.slotIndex };
      }
    });

    // Atribui primeiro slot livre aos perfis restantes
    let cursor = 0;
    list.forEach((p) => {
      if (result[p.id]) return;
      while (usedSlots.has(cursor) && cursor < maxSlots) cursor++;
      if (cursor >= maxSlots) return; // Acima do limite para conta de jogador
      usedSlots.add(cursor);
      result[p.id] = { docId: `slot_${cursor}`, slotIndex: cursor };
      cursor++;
    });

    return result;
  }

  function extractCharacterSummary(profile, ownerName) {
    const p = profile || {};
    const ch = p.character || {};
    const vit = p.vitals || {};
    const inv = p.inventory || {};
    const sheet = getSheet();

    let level = 1;
    let classSummary = "Aventureiro";
    if (Array.isArray(ch.classes) && ch.classes.length) {
      level = ch.classes.reduce((acc, c) => acc + Math.max(1, parseInt(c && c.level, 10) || 1), 0);
      classSummary = ch.classes.map((c) => `${c.name || c.id || "Classe"} ${c.level || 1}`).join(" / ");
    } else if (Number(ch.level) > 0) {
      level = Math.max(1, parseInt(ch.level, 10) || 1);
      classSummary = `${ch.className || "Aventureiro"} ${level}`;
    }

    let computedAc = Number(vit.acOverride) || Number(vit.ac) || 10;
    let computedHpMax = Number(vit.hpMaxOverride) || Number(vit.hpMax) || 10;
    if (sheet && typeof sheet.computeSheet === "function") {
      try {
        const calc = sheet.computeSheet(p);
        if (calc) {
          if (Number(calc.ac) > 0) computedAc = Math.round(calc.ac);
          if (Number(calc.hpMax) > 0) computedHpMax = Math.round(calc.hpMax);
        }
      } catch (_) {}
    }

    const hpMax = Math.max(1, Math.min(10000, Math.round(computedHpMax || 10)));
    const hpRaw = vit.hpCurrent !== undefined && vit.hpCurrent !== null ? Number(vit.hpCurrent) : hpMax;
    const hp = Math.max(0, Math.min(10000, Math.round(Number.isFinite(hpRaw) ? hpRaw : hpMax)));
    const hpTemp = Math.max(0, Math.min(10000, Math.round(Number(vit.hpTemp) || 0)));
    const ac = Math.max(0, Math.min(100, Math.round(computedAc || 10)));
    const xp = Math.max(0, Math.min(10000000, Math.round(Number(ch.xp) || 0)));
    const inspired = Boolean(vit.heroicInspiration || ch.inspired);

    const activeTitles = Array.isArray(p.titles) ? p.titles.filter((t) => t && !t.revoked) : [];
    const activeTitle = activeTitles.length ? String(activeTitles[0].name || "") : "";

    const rawConds = Array.isArray(vit.conditions) ? vit.conditions : [];
    const conditions = rawConds
      .map((c) => (typeof c === "string" ? c : (c && (c.name || c.id || ""))))
      .filter(Boolean)
      .slice(0, 20);

    const cur = inv.currencies || {};
    const currencies = {
      pl: Math.max(0, Math.floor(Number(cur.pl) || 0)),
      po: Math.max(0, Math.floor(Number(cur.po) || 0)),
      pe: Math.max(0, Math.floor(Number(cur.pe) || 0)),
      pp: Math.max(0, Math.floor(Number(cur.pp) || 0)),
      pc: Math.max(0, Math.floor(Number(cur.pc) || 0))
    };

    const items = Array.isArray(inv.items) ? inv.items.filter(Boolean) : [];
    const inventoryPreview = items.slice(0, 40).map((it) => ({
      name: String(it.name || "Item").slice(0, 80),
      qty: Math.max(1, Math.floor(Number(it.qty) || 1)),
      category: String(it.category || "gear").slice(0, 32)
    }));

    return {
      ownerName: String(ownerName || "Jogador").trim().slice(0, 80) || "Jogador",
      charName: String(ch.name || "Sem Nome").trim().slice(0, 120) || "Sem Nome",
      race: String(ch.raceName || ch.race || "").trim().slice(0, 80),
      classSummary: String(classSummary || "").trim().slice(0, 120),
      level: Math.max(1, Math.min(30, level)),
      hp,
      hpMax,
      hpTemp,
      ac,
      xp,
      inspired,
      activeTitle: activeTitle.slice(0, 120),
      conditions,
      currencies,
      inventoryCount: items.length,
      inventoryPreview
    };
  }

  function addCoinsToProfile(profile, coinsObj) {
    if (!profile || !coinsObj) return false;
    if (!profile.inventory) profile.inventory = {};
    if (!profile.inventory.currencies) {
      profile.inventory.currencies = { pl: 0, po: 0, pe: 0, pp: 0, pc: 0 };
    }
    let added = false;
    ["pl", "po", "pe", "pp", "pc"].forEach((k) => {
      const v = Math.max(0, Math.floor(Number(coinsObj[k]) || 0));
      if (v > 0) {
        profile.inventory.currencies[k] = (Number(profile.inventory.currencies[k]) || 0) + v;
        added = true;
      }
    });
    return added;
  }

  function deductCoinsFromProfile(profile, coinsObj) {
    if (!profile || !profile.inventory || !profile.inventory.currencies || !coinsObj) {
      return { ok: false, reason: "Bolsa indisponível." };
    }
    const cur = profile.inventory.currencies;
    let totalCount = 0;
    for (const k of ["pl", "po", "pe", "pp", "pc"]) {
      const req = Math.max(0, Math.floor(Number(coinsObj[k]) || 0));
      totalCount += req;
      if (req > (Number(cur[k]) || 0)) {
        return { ok: false, reason: `Saldo insuficiente em ${k.toUpperCase()}.` };
      }
    }
    if (totalCount <= 0) return { ok: false, reason: "Informe ao menos uma moeda para enviar." };
    for (const k of ["pl", "po", "pe", "pp", "pc"]) {
      const req = Math.max(0, Math.floor(Number(coinsObj[k]) || 0));
      if (req > 0) cur[k] = Math.max(0, (Number(cur[k]) || 0) - req);
    }
    return { ok: true };
  }

  function applyTransferPayloadToProfile(profile, transfer, storeApi) {
    const st = storeApi || getStore();
    if (!profile || !transfer) return { ok: false, reason: "Perfil ou transferência inválida." };
    const pType = String(transfer.payloadType || "item");
    const pay = transfer.payload && typeof transfer.payload === "object" ? transfer.payload : {};

    if (pType === "item") {
      const itemSpec = Object.assign({}, pay.item || pay);
      delete itemSpec.id; // Gera novo ID limpo na mochila destino
      if (!itemSpec.name) itemSpec.name = transfer.title || "Item Recebido";
      if (st && typeof st.addItemToInventory === "function") {
        const res = st.addItemToInventory(itemSpec, profile);
        if (res && !res.ok) return res;
      } else {
        if (!profile.inventory) profile.inventory = { items: [] };
        if (!Array.isArray(profile.inventory.items)) profile.inventory.items = [];
        profile.inventory.items.unshift(Object.assign({ id: `itm_${Date.now().toString(36)}`, qty: 1 }, itemSpec));
      }
      return { ok: true, summary: `Item "${itemSpec.name}" adicionado à Mochila.` };
    }

    if (pType === "coins") {
      const coins = pay.coins || pay;
      const ok = addCoinsToProfile(profile, coins);
      if (!ok) return { ok: false, reason: "Nenhuma moeda válida encontrada." };
      if (st && typeof st.save === "function") {
        st.save("cloud:coins-received");
        if (typeof st.emit === "function") st.emit("economy:changed", { profileId: profile.id });
      }
      return { ok: true, summary: `Moedas recebidas: ${formatCoinsSummary(coins)}.` };
    }

    if (pType === "loot") {
      const pieces = [];
      if (pay.coins && addCoinsToProfile(profile, pay.coins)) {
        pieces.push(formatCoinsSummary(pay.coins));
      }
      const items = Array.isArray(pay.items) ? pay.items : [];
      items.forEach((it) => {
        if (!it || !it.name) return;
        const spec = Object.assign({}, it);
        delete spec.id;
        if (st && typeof st.addItemToInventory === "function") st.addItemToInventory(spec, profile);
        pieces.push(`${spec.qty > 1 ? `${spec.qty}x ` : ""}${spec.name}`);
      });
      if (pay.orbs && typeof pay.orbs === "object") {
        profile.inventory.orbs = profile.inventory.orbs || {};
        Object.keys(pay.orbs).forEach((tier) => {
          const qty = Math.max(0, parseInt(pay.orbs[tier], 10) || 0);
          if (qty > 0) profile.inventory.orbs[tier] = (Number(profile.inventory.orbs[tier]) || 0) + qty;
        });
        pieces.push("Orbes");
      }
      if (pay.herbs && typeof pay.herbs === "object") {
        profile.inventory.herbs = profile.inventory.herbs || {};
        Object.keys(pay.herbs).forEach((hk) => {
          const qty = Math.max(0, parseInt(pay.herbs[hk], 10) || 0);
          if (qty > 0) profile.inventory.herbs[hk] = (Number(profile.inventory.herbs[hk]) || 0) + qty;
        });
        pieces.push("Ramos");
      }
      if (st && typeof st.save === "function") st.save("cloud:loot-received");
      return { ok: true, summary: `Tesouro recebido: ${pieces.join(", ") || transfer.title}.` };
    }

    if (pType === "xp") {
      const xpAmt = Math.max(0, parseInt(pay.xp, 10) || 0);
      const mlAmt = Math.max(0, parseInt(pay.milestoneLevels, 10) || 0);
      const reason = transfer.message || pay.reason || `Enviado por ${transfer.fromCharName || "Mestre"}`;
      if (xpAmt > 0 && st && typeof st.addXp === "function") {
        st.addXp(xpAmt, reason, profile);
      } else if (xpAmt > 0) {
        profile.character = profile.character || {};
        profile.character.xp = (Number(profile.character.xp) || 0) + xpAmt;
      }
      if (mlAmt > 0 && st && typeof st.grantMilestoneLevel === "function") {
        st.grantMilestoneLevel(mlAmt, reason, profile);
      }
      return {
        ok: true,
        summary: mlAmt > 0
          ? `Marco de Nível (+${mlAmt}) concedido!`
          : `+${xpAmt} XP adicionados à ficha!`
      };
    }

    if (pType === "title") {
      const tid = String(pay.titleId || pay.id || `tit_cloud_${Date.now().toString(36)}`);
      const meta = {
        name: String(pay.name || transfer.title || "Título"),
        tier: String(pay.tier || "harpia"),
        nature: String(pay.nature || "recompensa"),
        reason: String(transfer.message || pay.reason || "Concedido pelo Mestre")
      };
      if (st && typeof st.grantTitle === "function") {
        const res = st.grantTitle(tid, meta, profile);
        if (res && !res.ok) return res;
      } else {
        if (!Array.isArray(profile.titles)) profile.titles = [];
        profile.titles.unshift(Object.assign({ id: tid, revoked: false }, meta));
      }
      return { ok: true, summary: `Título "${meta.name}" gravado na Crônica!` };
    }

    if (pType === "letter") {
      const sealed = getSealed();
      const letterSpec = Object.assign({
        title: transfer.title || "Carta Selada",
        sender: transfer.fromCharName || transfer.fromName || "Mestre",
        body: transfer.message || ""
      }, pay.letter || pay);
      if (sealed && typeof sealed.deliverLetterToProfile === "function") {
        sealed.deliverLetterToProfile(letterSpec, profile, st);
      } else {
        if (!profile.chronicle) profile.chronicle = {};
        if (!Array.isArray(profile.chronicle.sealedLetters)) profile.chronicle.sealedLetters = [];
        profile.chronicle.sealedLetters.unshift(letterSpec);
        if (st && typeof st.save === "function") st.save("cloud:letter-received");
      }
      return { ok: true, summary: `Carta Selada "${letterSpec.title}" entregue em Crônica!` };
    }

    if (pType === "unlock") {
      const kind = String(pay.kind || "");
      const targetId = String(pay.targetId || pay.materialId || pay.recipeId || "");
      const label = String(pay.label || transfer.title || targetId);

      if ((kind === "material" || pay.materialId) && st) {
        const mid = pay.materialId || targetId;
        if (typeof st.unlockMaterial === "function") st.unlockMaterial(mid, profile);
        else {
          profile.unlocks = profile.unlocks || {};
          if (!Array.isArray(profile.unlocks.materials)) profile.unlocks.materials = [];
          if (!profile.unlocks.materials.includes(mid)) profile.unlocks.materials.push(mid);
          if (typeof st.save === "function") st.save("cloud:unlock-material");
        }
        return { ok: true, summary: `Material "${label}" desbloqueado!` };
      }

      if (kind === "formula" || (pay.domain && pay.recipeId)) {
        const dom = pay.domain || pay.formulaDomain;
        const rid = pay.recipeId || pay.formulaId || targetId;
        const qrApi = global.LIVRO_ALMA_QR;
        if (qrApi && typeof qrApi.forceLearnRecipeViaQr === "function") {
          qrApi.forceLearnRecipeViaQr(dom, rid, label, profile, "Recebida online do Mestre");
          if (st && typeof st.save === "function") st.save("cloud:unlock-formula");
        } else if (st && typeof st.learnRecipe === "function") {
          st.learnRecipe(dom, rid, label, profile);
        }
        return { ok: true, summary: `Fórmula "${label}" aprendida na bancada!` };
      }

      if (kind === "companion" && targetId) {
        const monApi = global.GRIMORIO_MONSTROS;
        const mon = monApi && typeof monApi.getById === "function" ? monApi.getById(targetId) : null;
        if (!Array.isArray(profile.companions)) profile.companions = [];
        const compEntry = mon
          ? Object.assign({}, mon, {
              id: `comp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
              sourceMonsterId: mon.id,
              role: "gm_granted",
              hpMax: Math.max(1, parseInt(mon.hp, 10) || 10),
              hpCurrent: Math.max(1, parseInt(mon.hp, 10) || 10),
              hpTemp: 0,
              conditions: []
            })
          : {
              id: `comp_${Date.now().toString(36)}`,
              name: label || "Companheiro",
              role: "gm_granted",
              cr: "1/4",
              ac: 12,
              hpMax: 10,
              hpCurrent: 10,
              hpTemp: 0,
              conditions: []
            };
        profile.companions.push(compEntry);
        if (st && typeof st.save === "function") st.save("cloud:unlock-companion");
        return { ok: true, summary: `Companheiro "${compEntry.name}" vinculado à ficha!` };
      }

      if (st && typeof st.save === "function") st.save("cloud:unlock-generic");
      return { ok: true, summary: `Desbloqueio "${label}" registrado!` };
    }

    return { ok: false, reason: "Tipo de entrega não suportado." };
  }

  function refundTransferToProfile(profile, transfer, storeApi) {
    if (!profile || !transfer || transfer.kind !== "player_trade") {
      return { ok: false, reason: "Transferência não reembolsável." };
    }
    return applyTransferPayloadToProfile(profile, transfer, storeApi);
  }

  /* --------------------------------------------------------------------------
     2. SINCRONIZAÇÃO COM FIRESTORE (PULL + MERGE + DEBOUNCED PUSH)
     -------------------------------------------------------------------------- */
  function updateInboxBadges() {
    const count = state.pendingTransfers.length;
    const ids = ["la-sb-inbox-badge", "la-tb-inbox-badge", "la-hdr-inbox-badge"];
    ids.forEach((id) => {
      const el = global.document && global.document.getElementById(id);
      if (!el) return;
      if (count > 0) {
        el.textContent = count > 9 ? "9+" : String(count);
        el.classList.remove("hidden");
      } else {
        el.textContent = "";
        el.classList.add("hidden");
      }
    });
    const homeBtn = global.document && global.document.getElementById("btn-home-drive-sync");
    const bridge = getBridge();
    const user = bridge && typeof bridge.getUser === "function" ? bridge.getUser() : null;
    if (homeBtn) {
      homeBtn.textContent = user ? "Conta Google & Mesa" : "Entrar com Google";
    }
  }

  async function pullAndMergeCloudProfiles() {
    const bridge = getBridge();
    const st = getStore();
    if (!bridge || !st) return;
    const user = bridge.getUser();
    if (!user) return;

    state.syncing = true;
    state.error = null;
    try {
      const active = st.getActiveProfile();
      await bridge.ensureUserDoc(active ? active.id : "");
      const cloudDocs = await bridge.loadMyProfiles();
      const unlimited = isUnlimitedProfiles();
      const localList = st.getProfiles();
      const localById = new Map(localList.map((p) => [p.id, p]));

      state.suppressNextSync = true;
      let changedLocal = false;

      // 1. Mescla perfis vindos da nuvem para o dispositivo local
      cloudDocs.forEach((cd) => {
        if (!cd || !cd.profileData || typeof cd.profileData !== "object") return;
        const localId = cd.localProfileId || cd.profileData.id || cd.docId;
        state.slotMap[localId] = { docId: cd.docId, slotIndex: Number(cd.slotIndex) || 0 };

        const existingLocal = localById.get(localId);
        const mergedRaw = Object.assign({}, cd.profileData, { id: localId });
        // Preserva foto local em alta resolução caso a nuvem tenha omitido base64 grande
        if (existingLocal && existingLocal.character && existingLocal.character.portraitPhoto && (!mergedRaw.character || !mergedRaw.character.portraitPhoto)) {
          mergedRaw.character = Object.assign({}, mergedRaw.character || {}, {
            portraitPhoto: existingLocal.character.portraitPhoto
          });
        }

        const cloudMs = cd.updatedAt && typeof cd.updatedAt.toMillis === "function" ? cd.updatedAt.toMillis() : 0;
        const localMs = existingLocal && existingLocal._cloudSyncedAt ? Number(existingLocal._cloudSyncedAt) : 0;

        if (!existingLocal) {
          // Adiciona se dentro do limite (ou ilimitado para Mestre)
          if (unlimited || st.getState().profiles.length < MAX_PLAYER_PROFILES) {
            const norm = typeof st.normalizeProfile === "function" ? st.normalizeProfile(mergedRaw) : mergedRaw;
            norm._cloudSyncedAt = cloudMs || Date.now();
            st.getState().profiles.push(norm);
            localById.set(norm.id, norm);
            changedLocal = true;
          }
        } else if (cloudMs > localMs) {
          const idx = st.getState().profiles.findIndex((p) => p && p.id === localId);
          if (idx >= 0) {
            const norm = typeof st.normalizeProfile === "function" ? st.normalizeProfile(mergedRaw) : mergedRaw;
            norm._cloudSyncedAt = cloudMs;
            st.getState().profiles[idx] = norm;
            localById.set(norm.id, norm);
            changedLocal = true;
          }
        }
      });

      if (changedLocal) {
        if (!st.getState().activeProfileId && st.getState().profiles.length) {
          st.getState().activeProfileId = st.getState().profiles[0].id;
        }
        st.save("cloud:merged");
        const sh = getShell();
        if (sh && typeof sh.renderAll === "function") sh.renderAll();
      }

      // 2. Sobe perfis locais ainda não sincronizados (respeitando limite 5 para jogadores)
      await pushAllDirtyProfiles({ force: false });
      state.lastSyncLabel = formatNowBr();
    } catch (err) {
      state.error = formatFriendlyCloudError(err);
    } finally {
      state.suppressNextSync = false;
      state.syncing = false;
      updateInboxBadges();
    }
  }

  async function pushAllDirtyProfiles(opts) {
    const bridge = getBridge();
    const st = getStore();
    if (!bridge || !st) return;
    const user = bridge.getUser();
    if (!user) return;

    const force = Boolean(opts && opts.force);
    const profiles = st.getProfiles();
    const unlimited = isUnlimitedProfiles();
    state.slotMap = assignProfileSlots(profiles, state.slotMap, unlimited);

    const active = st.getActiveProfile();
    await bridge.ensureUserDoc(active ? active.id : "");

    for (let i = 0; i < profiles.length; i++) {
      const prof = profiles[i];
      const slotInfo = state.slotMap[prof.id];
      if (!slotInfo) continue; // Acima de 5 perfis em conta de jogador
      const summary = extractCharacterSummary(prof, user.displayName || "Jogador");
      const digest = fastHash({ prof: Object.assign({}, prof, { _cloudSyncedAt: 0 }), summary });
      if (!force && state.lastHashes[prof.id] === digest) continue;
      await bridge.saveProfileAndTableDoc(slotInfo.docId, slotInfo.slotIndex, prof, summary);
      state.lastHashes[prof.id] = digest;
      prof._cloudSyncedAt = Date.now();
    }
    state.lastSyncLabel = formatNowBr();
  }

  function scheduleDebouncedSync() {
    const bridge = getBridge();
    if (!bridge || !bridge.getUser() || state.suppressNextSync) return;
    if (state.debounceTimer) global.clearTimeout(state.debounceTimer);
    state.debounceTimer = global.setTimeout(() => {
      state.debounceTimer = null;
      pushAllDirtyProfiles({ force: false }).catch((err) => {
        state.error = formatFriendlyCloudError(err);
      });
    }, SYNC_DEBOUNCE_MS);
  }

  function startIncomingListener() {
    stopIncomingListener();
    const bridge = getBridge();
    if (!bridge || !bridge.getUser()) return;
    state.unsubIncoming = bridge.subscribeIncomingTransfers((list) => {
      const prevIds = state.knownPendingIds;
      const newOnes = list.filter((t) => !prevIds.has(t.id));
      state.pendingTransfers = list;
      state.knownPendingIds = new Set(list.map((t) => t.id));
      updateInboxBadges();

      if (newOnes.length > 0 && prevIds.size >= 0) {
        const latest = newOnes[0];
        playSfx("bloom");
        toast(
          `Nova entrega de <strong>${esc(latest.fromCharName || latest.fromName)}</strong>: ${esc(latest.title)}! Abra a Caixa de Entregas para receber.`,
          5200
        );
      }
    });
  }

  function stopIncomingListener() {
    if (typeof state.unsubIncoming === "function") {
      try { state.unsubIncoming(); } catch (_) {}
    }
    state.unsubIncoming = null;
    state.pendingTransfers = [];
    state.knownPendingIds = new Set();
    updateInboxBadges();
  }

  function formatFriendlyCloudError(err) {
    const code = err && err.code ? String(err.code) : "";
    const msg = err && err.message ? err.message : String(err || "Erro desconhecido");
    const low = `${code} ${msg}`.toLowerCase();
    const bridge = getBridge();
    if (msg === "CONFIG_NOT_FOUND") {
      return "Arquivo firebase-applet-config.json não encontrado neste ambiente.";
    }
    if (low.includes("unauthorized-domain")) {
      const host = (typeof window !== "undefined" && window.location && window.location.hostname) ? window.location.hostname : "este domínio";
      const proj = bridge && typeof bridge.getProjectId === "function" && bridge.getProjectId() ? ` (projeto ${bridge.getProjectId()})` : "";
      return `O domínio "${host}" ainda não está autorizado no Firebase Authentication${proj}. Adicione "${host}" em Firebase Console → Authentication → Configurações → Domínios autorizados.`;
    }
    if (low.includes("popup-blocked")) {
      return "O navegador bloqueou a janela de login do Google. Permita pop-ups para este site e tente novamente.";
    }
    if (low.includes("popup-closed-by-user") || low.includes("cancelled-popup-request")) {
      return "Janela de login fechada antes da conclusão.";
    }
    if (low.includes("quota exceeded")) {
      return "Cota diária gratuita do Firestore atingida hoje. A cota é renovada automaticamente no dia seguinte.";
    }
    if (low.includes("permission-denied") || low.includes("insufficient permissions")) {
      return "Permissão negada nas regras do Firebase. Verifique se está conectado com a conta Google correta.";
    }
    return msg;
  }

  /* --------------------------------------------------------------------------
     3. UI: BOTÃO OFICIAL GOOGLE & MODAL DE CONTA / SINCRONIZAÇÃO
     -------------------------------------------------------------------------- */
  function renderOfficialGoogleButtonHtml(id, labelText) {
    return `
      <button type="button" id="${esc(id)}" class="gsi-material-button">
        <div class="gsi-material-button-state"></div>
        <div class="gsi-material-button-content-wrapper">
          <div class="gsi-material-button-icon" aria-hidden="true">
            <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" style="display:block;">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
              <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
              <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
              <path fill="none" d="M0 0h48v48H0z"></path>
            </svg>
          </div>
          <span class="gsi-material-button-contents">${esc(labelText || "Entrar com o Google")}</span>
        </div>
      </button>`;
  }

  function openCloudAccountModal() {
    const sh = getShell();
    const st = getStore();
    const bridge = getBridge();
    if (!sh || !st) return;

    const user = bridge && typeof bridge.getUser === "function" ? bridge.getUser() : null;
    const profiles = st.getProfiles();
    const unlimited = isUnlimitedProfiles();
    const pendingCount = state.pendingTransfers.length;

    const body = sh.openDialog("Conta Google & Mesa Online", "", "modal-md");
    if (!body) return;

    if (!user) {
      body.innerHTML = `
        <div class="no-glossary la-drive-root">
          <div class="parchment-box" style="text-align:center; padding:1.2rem 1rem;">
            <div class="mini-label" style="margin-bottom:0.25rem;">Mesa Online em Tempo Real</div>
            <h3 style="margin:0 0 0.45rem;">Campanha: Onde Dorme o Criador</h3>
            <p class="muted-note" style="font-size:0.86rem; max-width:460px; margin:0 auto 0.9rem;">
              Entre com sua conta Google para sincronizar automaticamente até <strong>${MAX_PLAYER_PROFILES} personagens</strong> entre dispositivos, trocar itens e moedas diretamente com outros jogadores e receber entregas ao vivo do Mestre.
            </p>
            ${state.error ? `<div class="la-smart-cond-box is-danger" style="text-align:left; margin-bottom:0.75rem;">${esc(state.error)}</div>` : ""}
            <div style="display:flex; justify-content:center;">
              ${renderOfficialGoogleButtonHtml("btn-cloud-signin", "Entrar com o Google")}
            </div>
          </div>
        </div>`;

      const btn = body.querySelector("#btn-cloud-signin");
      if (btn) {
        btn.onclick = async () => {
          if (!bridge) {
            toast("Módulo da nuvem ainda carregando. Tente novamente em um instante.");
            return;
          }
          btn.disabled = true;
          state.error = null;
          try {
            await bridge.signInGoogle();
            await pullAndMergeCloudProfiles();
            startIncomingListener();
            playSfx("bloom");
            toast("Conectado à mesa online com sucesso!");
            openCloudAccountModal();
          } catch (err) {
            state.error = formatFriendlyCloudError(err);
            toast(esc(state.error), 5500);
            openCloudAccountModal();
          }
        };
      }
      return;
    }

    body.innerHTML = `
      <div class="no-glossary la-drive-root" style="display:flex; flex-direction:column; gap:0.65rem;">
        <div class="parchment-box">
          <div class="box-header" style="margin-bottom:0.25rem;">
            <div>
              <strong>${esc(user.displayName || "Conta Google Conectada")}</strong>
              <div class="muted-note" style="font-size:0.78rem;">${esc(user.email || "")}${user.isCloudGm ? " • Conta do Mestre" : ""}</div>
            </div>
            <div class="inline-controls" style="gap:0.35rem;">
              <button type="button" id="btn-cloud-sync-now" class="btn btn-gold btn-sm" ${state.syncing ? "disabled" : ""}>Sincronizar Agora</button>
              <button type="button" id="btn-cloud-signout" class="btn btn-ink btn-sm">Sair</button>
            </div>
          </div>
          <div class="muted-note" style="font-size:0.77rem;">
            Personagens sincronizados: <strong>${profiles.length}${unlimited ? " (ilimitado)" : ` / ${MAX_PLAYER_PROFILES}`}</strong>
            ${state.lastSyncLabel ? ` • Última sincronização: <strong>${esc(state.lastSyncLabel)}</strong>` : ""}
          </div>
        </div>

        ${state.error ? `<div class="la-smart-cond-box is-danger">${esc(state.error)}</div>` : ""}

        <div class="parchment-box">
          <div class="box-header" style="margin-bottom:0.35rem;">
            <strong>Trocas & Entregas da Mesa</strong>
            <span class="badge ${pendingCount > 0 ? "badge-gold" : "badge-ink"}">${pendingCount} pendente(s)</span>
          </div>
          <p class="muted-note" style="margin:0 0 0.55rem; font-size:0.82rem;">
            Receba itens, moedas, XP, títulos e cartas seladas enviados pelo Mestre ou por outros jogadores em tempo real.
          </p>
          <div class="inline-controls" style="gap:0.45rem;">
            <button type="button" id="btn-cloud-open-inbox" class="btn btn-emerald btn-sm">Abrir Caixa de Entregas</button>
            ${st.getActiveProfile() ? `<button type="button" id="btn-cloud-open-send" class="btn btn-ink btn-sm">Enviar Item ou Moedas</button>` : ""}
          </div>
        </div>
      </div>`;

    body.querySelector("#btn-cloud-sync-now").onclick = async () => {
      const btn = body.querySelector("#btn-cloud-sync-now");
      if (btn) { btn.disabled = true; btn.textContent = "Sincronizando..."; }
      try {
        await pullAndMergeCloudProfiles();
        await pushAllDirtyProfiles({ force: true });
        playSfx("bloom");
        toast("Personagens sincronizados na nuvem!");
      } catch (err) {
        state.error = formatFriendlyCloudError(err);
        toast(esc(state.error), 5000);
      }
      openCloudAccountModal();
    };

    body.querySelector("#btn-cloud-signout").onclick = async () => {
      stopIncomingListener();
      await bridge.signOutGoogle();
      state.slotMap = {};
      state.lastHashes = {};
      state.error = null;
      toast("Conta Google desconectada.");
      openCloudAccountModal();
    };

    body.querySelector("#btn-cloud-open-inbox").onclick = () => openInboxModal();
    const sendBtn = body.querySelector("#btn-cloud-open-send");
    if (sendBtn) {
      sendBtn.onclick = () => openPlayerSendModal(st.getActiveProfile());
    }
  }

  /* --------------------------------------------------------------------------
     4. UI: CAIXA DE ENTREGAS ONLINE (RECEBIDOS & ENVIADOS)
     -------------------------------------------------------------------------- */
  async function openInboxModal(initialTab) {
    const sh = getShell();
    const st = getStore();
    const bridge = getBridge();
    if (!sh || !st) return;

    const user = bridge && typeof bridge.getUser === "function" ? bridge.getUser() : null;
    if (!user) {
      openCloudAccountModal();
      return;
    }

    const body = sh.openDialog("Caixa de Entregas Online", `<p class="muted-note">Carregando entregas da mesa...</p>`, "modal-md");
    if (!body) return;

    let activeTab = initialTab === "sent" ? "sent" : "received";
    let data = { received: [], sent: [] };

    try {
      data = await bridge.fetchMyTransfers();
    } catch (err) {
      body.innerHTML = `<div class="la-smart-cond-box is-danger">${esc(formatFriendlyCloudError(err))}</div>`;
      return;
    }

    const renderInbox = () => {
      const profiles = st.getProfiles();
      const activeProf = st.getActiveProfile();
      const pendingIn = data.received.filter((t) => t.status === "pending");
      const historyIn = data.received.filter((t) => t.status !== "pending").slice(0, 15);
      const sentList = data.sent.slice(0, 20);

      const statusBadge = (s) => {
        if (s === "pending") return `<span class="badge badge-gold">Pendente</span>`;
        if (s === "accepted") return `<span class="badge badge-emerald">Recebido</span>`;
        if (s === "declined") return `<span class="badge badge-wax">Recusado</span>`;
        if (s === "cancelled") return `<span class="badge badge-ink">Cancelado</span>`;
        if (s === "refunded") return `<span class="badge badge-ink">Devolvido</span>`;
        return `<span class="badge badge-ink">${esc(s)}</span>`;
      };

      const kindLabel = (t) => (t.kind === "gm_delivery" ? "Mestre" : (t.fromCharName || t.fromName || "Jogador"));

      body.innerHTML = `
        <div class="no-glossary" style="display:flex; flex-direction:column; gap:0.65rem;">
          <div class="segmented" style="width:100%;">
            <button type="button" class="seg-btn ${activeTab === "received" ? "active" : ""}" data-inb-tab="received" style="flex:1;">Recebidos</button>
            <button type="button" class="seg-btn ${activeTab === "sent" ? "active" : ""}" data-inb-tab="sent" style="flex:1;">Enviados</button>
          </div>

          ${activeTab === "received" ? `
            ${pendingIn.length ? `
              <div style="display:flex; flex-direction:column; gap:0.55rem;">
                ${pendingIn.map((t) => {
                  const targetMatch = profiles.find((p) => p.character && p.character.name === t.toCharName) || activeProf || profiles[0];
                  return `
                    <div class="parchment-box" style="border-color:var(--la-gold);">
                      <div class="box-header" style="margin-bottom:0.25rem;">
                        <div>
                          <strong>${esc(t.title)}</strong>
                          <div class="muted-note" style="font-size:0.77rem;">De: <strong>${esc(kindLabel(t))}</strong> • Para: <strong>${esc(t.toCharName)}</strong> • ${esc(formatTimestampBr(t.createdAt))}</div>
                        </div>
                        ${statusBadge(t.status)}
                      </div>
                      ${t.message ? `<p class="muted-note" style="margin:0.25rem 0 0.45rem; font-size:0.83rem;">"${esc(t.message)}"</p>` : ""}
                      <div class="inline-controls wrap" style="justify-content:space-between; margin-top:0.45rem; gap:0.4rem;">
                        <select class="la-inb-target-sel" data-inb-sel="${esc(t.id)}" style="flex:1; min-width:160px;">
                          ${profiles.map((p) => `<option value="${esc(p.id)}" ${targetMatch && targetMatch.id === p.id ? "selected" : ""}>Receber em: ${esc(p.character.name)}</option>`).join("")}
                        </select>
                        <div class="inline-controls" style="gap:0.35rem;">
                          <button type="button" class="btn btn-emerald btn-sm" data-inb-accept="${esc(t.id)}">Aceitar</button>
                          <button type="button" class="btn btn-ink btn-sm" data-inb-decline="${esc(t.id)}">Recusar</button>
                        </div>
                      </div>
                    </div>`;
                }).join("")}
              </div>
            ` : `
              <div class="parchment-box" style="text-align:center;">
                <p class="muted-note" style="margin:0;">Nenhuma entrega pendente no momento.</p>
              </div>
            `}

            ${historyIn.length ? `
              <div class="parchment-box">
                <div class="mini-label" style="margin-bottom:0.35rem;">Histórico Recente</div>
                <div style="display:flex; flex-direction:column; gap:0.3rem;">
                  ${historyIn.map((t) => `
                    <div class="la-clk-row">
                      <div style="min-width:0; flex:1;">
                        <strong>${esc(t.title)}</strong>
                        <div class="muted-note" style="font-size:0.74rem;">De ${esc(kindLabel(t))} • ${esc(formatTimestampBr(t.createdAt))}</div>
                      </div>
                      ${statusBadge(t.status)}
                    </div>`).join("")}
                </div>
              </div>
            ` : ""}
          ` : `
            ${sentList.length ? `
              <div style="display:flex; flex-direction:column; gap:0.45rem;">
                ${sentList.map((t) => `
                  <div class="parchment-box">
                    <div class="box-header" style="margin-bottom:0.2rem;">
                      <div>
                        <strong>${esc(t.title)}</strong>
                        <div class="muted-note" style="font-size:0.77rem;">Para: <strong>${esc(t.toCharName)}</strong> • ${esc(formatTimestampBr(t.createdAt))}</div>
                      </div>
                      ${statusBadge(t.status)}
                    </div>
                    <div class="inline-controls" style="justify-content:flex-end; margin-top:0.35rem; gap:0.35rem;">
                      ${t.status === "pending" ? `<button type="button" class="btn btn-ink btn-sm" data-inb-cancel="${esc(t.id)}">Cancelar Envio</button>` : ""}
                      ${t.kind === "player_trade" && (t.status === "declined" || t.status === "cancelled") ? `<button type="button" class="btn btn-gold btn-sm" data-inb-refund="${esc(t.id)}">Recuperar para Mochila</button>` : ""}
                    </div>
                  </div>`).join("")}
              </div>
            ` : `
              <div class="parchment-box" style="text-align:center;">
                <p class="muted-note" style="margin:0;">Você ainda não enviou nenhum item ou moeda.</p>
              </div>
            `}
          `}
        </div>`;

      body.querySelectorAll("[data-inb-tab]").forEach((b) => {
        b.onclick = () => { activeTab = b.dataset.inbTab; renderInbox(); };
      });

      body.querySelectorAll("[data-inb-accept]").forEach((btn) => {
        btn.onclick = async () => {
          const tid = btn.dataset.inbAccept;
          const tr = data.received.find((x) => x.id === tid);
          if (!tr) return;
          const sel = body.querySelector(`[data-inb-sel="${CSS.escape(tid)}"]`);
          const targetProf = (sel && st.getProfileById(sel.value)) || st.getActiveProfile() || st.getProfiles()[0];
          if (!targetProf) { toast("Crie um personagem antes de receber entregas."); return; }
          btn.disabled = true;
          try {
            const res = applyTransferPayloadToProfile(targetProf, tr, st);
            if (!res || !res.ok) {
              toast(esc((res && res.reason) || "Não foi possível aplicar a entrega."));
              btn.disabled = false;
              return;
            }
            await bridge.updateTransferStatus(tid, "accepted");
            tr.status = "accepted";
            await pushAllDirtyProfiles({ force: true });
            playSfx("ascension");
            toast(`<strong>Recebido!</strong> ${esc(res.summary || tr.title)}`, 4500);
            if (typeof sh.renderAll === "function") sh.renderAll();
            renderInbox();
          } catch (err) {
            toast(esc(formatFriendlyCloudError(err)), 5000);
            btn.disabled = false;
          }
        };
      });

      body.querySelectorAll("[data-inb-decline]").forEach((btn) => {
        btn.onclick = async () => {
          const tid = btn.dataset.inbDecline;
          const tr = data.received.find((x) => x.id === tid);
          if (!tr) return;
          btn.disabled = true;
          try {
            await bridge.updateTransferStatus(tid, "declined");
            tr.status = "declined";
            toast("Entrega recusada.");
            renderInbox();
          } catch (err) {
            toast(esc(formatFriendlyCloudError(err)), 5000);
            btn.disabled = false;
          }
        };
      });

      body.querySelectorAll("[data-inb-cancel]").forEach((btn) => {
        btn.onclick = async () => {
          const tid = btn.dataset.inbCancel;
          const tr = data.sent.find((x) => x.id === tid);
          if (!tr) return;
          btn.disabled = true;
          try {
            await bridge.updateTransferStatus(tid, "cancelled");
            tr.status = "cancelled";
            toast("Envio cancelado. Clique em Recuperar para devolver à sua mochila.");
            renderInbox();
          } catch (err) {
            toast(esc(formatFriendlyCloudError(err)), 5000);
            btn.disabled = false;
          }
        };
      });

      body.querySelectorAll("[data-inb-refund]").forEach((btn) => {
        btn.onclick = async () => {
          const tid = btn.dataset.inbRefund;
          const tr = data.sent.find((x) => x.id === tid);
          if (!tr) return;
          const targetProf = st.getProfiles().find((p) => p.character && p.character.name === tr.fromCharName) || st.getActiveProfile() || st.getProfiles()[0];
          if (!targetProf) return;
          btn.disabled = true;
          try {
            await bridge.updateTransferStatus(tid, "refunded");
            refundTransferToProfile(targetProf, tr, st);
            tr.status = "refunded";
            await pushAllDirtyProfiles({ force: true });
            playSfx("coin");
            toast(`Devolvido para a mochila de <strong>${esc(targetProf.character.name)}</strong>!`);
            if (typeof sh.renderAll === "function") sh.renderAll();
            renderInbox();
          } catch (err) {
            toast(esc(formatFriendlyCloudError(err)), 5000);
            btn.disabled = false;
          }
        };
      });
    };

    renderInbox();
  }

  /* --------------------------------------------------------------------------
     5. UI: ENVIAR ITEM OU MOEDAS PARA OUTRO JOGADOR DA MESA
     -------------------------------------------------------------------------- */
  async function openPlayerSendModal(prof, preselectedItemId) {
    const sh = getShell();
    const st = getStore();
    const bridge = getBridge();
    if (!sh || !st) return;

    const p = prof || st.getActiveProfile();
    if (!p) { toast("Selecione um personagem primeiro."); return; }

    const user = bridge && typeof bridge.getUser === "function" ? bridge.getUser() : null;
    if (!user) {
      toast("Entre com sua conta Google para enviar itens ou moedas aos jogadores da mesa.");
      openCloudAccountModal();
      return;
    }

    const body = sh.openDialog("Enviar para Jogador da Mesa", `<p class="muted-note">Carregando personagens da mesa...</p>`, "modal-md");
    if (!body) return;

    let roster = [];
    try {
      await pushAllDirtyProfiles({ force: false });
      roster = await bridge.fetchTableCharacters();
    } catch (err) {
      body.innerHTML = `<div class="la-smart-cond-box is-danger">${esc(formatFriendlyCloudError(err))}</div>`;
      return;
    }

    const mySlot = state.slotMap[p.id];
    const myCharId = mySlot ? `${user.uid}__${mySlot.docId}` : "";
    const recipients = roster.filter((c) => c && c.id !== myCharId);
    const items = (p.inventory && Array.isArray(p.inventory.items) ? p.inventory.items : []).filter(Boolean);
    const cur = (p.inventory && p.inventory.currencies) || { pl: 0, po: 0, pe: 0, pp: 0, pc: 0 };

    if (!recipients.length) {
      body.innerHTML = `
        <div class="parchment-box no-glossary" style="text-align:center;">
          <p class="muted-note" style="margin:0 0 0.6rem;">Ainda não há outros personagens sincronizados na mesa. Assim que os outros jogadores entrarem com o Google, eles aparecerão aqui automaticamente.</p>
          <button type="button" id="btn-ps-close" class="btn btn-ink btn-sm">Fechar</button>
        </div>`;
      body.querySelector("#btn-ps-close").onclick = () => sh.closeDialog();
      return;
    }

    let mode = preselectedItemId ? "item" : (items.length ? "item" : "coins");

    const renderSendForm = () => {
      body.innerHTML = `
        <div class="no-glossary" style="display:flex; flex-direction:column; gap:0.6rem;">
          <div class="parchment-box">
            <label class="mini-label" for="ps-recipient" style="display:block; margin-bottom:0.25rem;">Destinatário na Mesa</label>
            <select id="ps-recipient" style="width:100%;">
              ${recipients.map((c) => `<option value="${esc(c.id)}">${esc(c.charName)} (${esc(c.classSummary || `Nv. ${c.level}`)} — ${esc(c.ownerName)})</option>`).join("")}
            </select>
          </div>

          <div class="segmented" style="width:100%;">
            <button type="button" class="seg-btn ${mode === "item" ? "active" : ""}" data-ps-mode="item" style="flex:1;">Item da Mochila</button>
            <button type="button" class="seg-btn ${mode === "coins" ? "active" : ""}" data-ps-mode="coins" style="flex:1;">Moedas</button>
          </div>

          ${mode === "item" ? `
            <div class="parchment-box" style="display:flex; flex-direction:column; gap:0.45rem;">
              ${items.length ? `
                <label class="mini-label" for="ps-item-sel">Escolha o Item</label>
                <select id="ps-item-sel" style="width:100%;">
                  ${items.map((it) => `<option value="${esc(it.id)}" ${preselectedItemId === it.id ? "selected" : ""}>${esc(it.name)} (x${Math.max(1, Number(it.qty) || 1)})</option>`).join("")}
                </select>
                <div class="inline-controls">
                  <label for="ps-item-qty" class="inline-field">Quantidade:
                    <input type="number" id="ps-item-qty" min="1" value="1" style="width:88px;">
                  </label>
                </div>
              ` : `<p class="muted-note" style="margin:0;">Sua mochila está vazia no momento.</p>`}
            </div>
          ` : `
            <div class="parchment-box">
              <div class="mini-label" style="margin-bottom:0.35rem;">Saldo atual: ${esc(formatCoinsSummary(cur))}</div>
              <div style="display:grid; grid-template-columns:repeat(5, minmax(0,1fr)); gap:0.35rem;">
                ${["pl", "po", "pe", "pp", "pc"].map((k) => `
                  <label style="display:flex; flex-direction:column; gap:0.15rem; font-size:0.75rem; text-align:center;">
                    <span>${k.toUpperCase()} (${Math.floor(Number(cur[k]) || 0)})</span>
                    <input type="number" id="ps-coin-${k}" min="0" max="${Math.floor(Number(cur[k]) || 0)}" value="0" style="text-align:center;">
                  </label>`).join("")}
              </div>
            </div>
          `}

          <div class="parchment-box">
            <label class="mini-label" for="ps-msg" style="display:block; margin-bottom:0.2rem;">Recado Opcional</label>
            <input type="text" id="ps-msg" maxlength="240" placeholder="Ex.: Toma esta poção para o próximo combate..." style="width:100%;">
          </div>

          <div class="inline-controls" style="justify-content:space-between;">
            <button type="button" id="btn-ps-cancel" class="btn btn-ink btn-sm">Cancelar</button>
            <button type="button" id="btn-ps-submit" class="btn btn-gold">Enviar Agora</button>
          </div>
        </div>`;

      body.querySelectorAll("[data-ps-mode]").forEach((b) => {
        b.onclick = () => { mode = b.dataset.psMode; renderSendForm(); };
      });
      body.querySelector("#btn-ps-cancel").onclick = () => sh.closeDialog();

      const itemSel = body.querySelector("#ps-item-sel");
      const qtyInp = body.querySelector("#ps-item-qty");
      if (itemSel && qtyInp) {
        const syncMax = () => {
          const it = items.find((x) => x.id === itemSel.value);
          const maxQ = Math.max(1, Number(it && it.qty) || 1);
          qtyInp.max = String(maxQ);
          if (Number(qtyInp.value) > maxQ) qtyInp.value = String(maxQ);
        };
        itemSel.onchange = syncMax;
        syncMax();
      }

      body.querySelector("#btn-ps-submit").onclick = async () => {
        const recSel = body.querySelector("#ps-recipient");
        const target = recipients.find((c) => c.id === (recSel && recSel.value));
        if (!target) { toast("Escolha um destinatário válido."); return; }
        if (!myCharId) { toast("Sincronize seu personagem primeiro."); return; }

        const msg = String((body.querySelector("#ps-msg") && body.querySelector("#ps-msg").value) || "").trim();
        const submitBtn = body.querySelector("#btn-ps-submit");
        submitBtn.disabled = true;
        submitBtn.textContent = "Enviando...";

        try {
          if (mode === "item") {
            const it = items.find((x) => x.id === (itemSel && itemSel.value));
            if (!it) { toast("Selecione um item válido."); submitBtn.disabled = false; submitBtn.textContent = "Enviar Agora"; return; }
            const ownedQty = Math.max(1, Math.floor(Number(it.qty) || 1));
            const sendQty = Math.max(1, Math.min(ownedQty, parseInt(qtyInp && qtyInp.value, 10) || 1));

            const itemCopy = JSON.parse(JSON.stringify(it));
            itemCopy.qty = sendQty;
            delete itemCopy.id;

            // Remove da mochila do remetente antes de disparar
            if (sendQty >= ownedQty) {
              st.removeItemFromInventory(it.id, p);
            } else {
              it.qty = ownedQty - sendQty;
              st.save("cloud:item-sent");
              st.emit("inventory:changed", { profileId: p.id });
            }

            await bridge.createTransfer({
              kind: "player_trade",
              fromName: user.displayName || "Jogador",
              fromCharId: myCharId,
              fromCharName: p.character.name,
              toUid: target.ownerUid,
              toCharId: target.id,
              toCharName: target.charName,
              payloadType: "item",
              title: sendQty > 1 ? `${sendQty}x ${itemCopy.name}` : itemCopy.name,
              message: msg,
              payload: { item: itemCopy }
            });
          } else {
            const coins = {};
            ["pl", "po", "pe", "pp", "pc"].forEach((k) => {
              const inp = body.querySelector(`#ps-coin-${k}`);
              const v = Math.max(0, Math.floor(Number(inp && inp.value) || 0));
              if (v > 0) coins[k] = v;
            });
            const deduct = deductCoinsFromProfile(p, coins);
            if (!deduct.ok) {
              toast(esc(deduct.reason));
              submitBtn.disabled = false;
              submitBtn.textContent = "Enviar Agora";
              return;
            }
            st.save("cloud:coins-sent");
            st.emit("economy:changed", { profileId: p.id });

            await bridge.createTransfer({
              kind: "player_trade",
              fromName: user.displayName || "Jogador",
              fromCharId: myCharId,
              fromCharName: p.character.name,
              toUid: target.ownerUid,
              toCharId: target.id,
              toCharName: target.charName,
              payloadType: "coins",
              title: formatCoinsSummary(coins),
              message: msg,
              payload: { coins }
            });
          }

          await pushAllDirtyProfiles({ force: true });
          playSfx("bloom");
          sh.closeDialog();
          if (typeof sh.renderAll === "function") sh.renderAll();
          toast(`Enviado para <strong>${esc(target.charName)}</strong> em tempo real!`, 4200);
        } catch (err) {
          toast(esc(formatFriendlyCloudError(err)), 5500);
          submitBtn.disabled = false;
          submitBtn.textContent = "Enviar Agora";
        }
      };
    };

    renderSendForm();
  }

  /* --------------------------------------------------------------------------
     6. UI: ENVIO RÁPIDO DO MESTRE PARA JOGADOR (1 CLIQUE SEM QR)
     -------------------------------------------------------------------------- */
  async function openGmQuickSendModal(preset) {
    const sh = getShell();
    const bridge = getBridge();
    if (!sh) return;

    const user = bridge && typeof bridge.getUser === "function" ? bridge.getUser() : null;
    if (!user) {
      toast("Conecte sua conta Google de Mestre para enviar entregas online aos jogadores.");
      openCloudAccountModal();
      return;
    }

    const body = sh.openDialog("Enviar ao Jogador Online", `<p class="muted-note">Carregando personagens da mesa...</p>`, "modal-md");
    if (!body) return;

    let roster = [];
    try {
      roster = await bridge.fetchTableCharacters();
    } catch (err) {
      body.innerHTML = `<div class="la-smart-cond-box is-danger">${esc(formatFriendlyCloudError(err))}</div>`;
      return;
    }

    if (!roster.length) {
      body.innerHTML = `
        <div class="parchment-box no-glossary" style="text-align:center;">
          <p class="muted-note" style="margin:0 0 0.6rem;">Nenhum personagem sincronizado na mesa ainda. Peça para os jogadores entrarem com o Google.</p>
          <button type="button" id="btn-gqs-close" class="btn btn-ink btn-sm">Fechar</button>
        </div>`;
      body.querySelector("#btn-gqs-close").onclick = () => sh.closeDialog();
      return;
    }

    const pre = preset || {};
    const targetInitial = pre.toCharId || roster[0].id;
    let pType = pre.payloadType || "item";

    const renderForm = () => {
      body.innerHTML = `
        <div class="no-glossary" style="display:flex; flex-direction:column; gap:0.55rem;">
          <div class="parchment-box">
            <label class="mini-label" for="gqs-target" style="display:block; margin-bottom:0.2rem;">Personagem Destino</label>
            <select id="gqs-target" style="width:100%;">
              <option value="__ALL__">★ Todos os Personagens da Mesa (${roster.length})</option>
              ${roster.map((c) => `<option value="${esc(c.id)}" ${c.id === targetInitial ? "selected" : ""}>${esc(c.charName)} (${esc(c.classSummary || `Nv. ${c.level}`)} — ${esc(c.ownerName)})</option>`).join("")}
            </select>
          </div>

          ${pre.lockedPayload ? `
            <div class="parchment-box">
              <div class="mini-label">Conteúdo Selecionado</div>
              <strong>${esc(pre.title || "Recompensa do Mestre")}</strong>
              ${pre.previewHtml ? `<div class="muted-note" style="font-size:0.82rem; margin-top:0.25rem;">${pre.previewHtml}</div>` : ""}
            </div>
          ` : `
            <div class="segmented" style="width:100%;">
              <button type="button" class="seg-btn ${pType === "item" ? "active" : ""}" data-gqs-t="item" style="flex:1;">Item</button>
              <button type="button" class="seg-btn ${pType === "coins" ? "active" : ""}" data-gqs-t="coins" style="flex:1;">Moedas</button>
              <button type="button" class="seg-btn ${pType === "xp" ? "active" : ""}" data-gqs-t="xp" style="flex:1;">XP / Marco</button>
              <button type="button" class="seg-btn ${pType === "letter" ? "active" : ""}" data-gqs-t="letter" style="flex:1;">Carta</button>
            </div>

            ${pType === "item" ? `
              <div class="parchment-box" style="display:flex; flex-direction:column; gap:0.4rem;">
                <input type="text" id="gqs-item-name" placeholder="Nome do item..." value="${esc((pre.payload && pre.payload.item && pre.payload.item.name) || pre.title || "")}">
                <div class="inline-controls">
                  <label class="inline-field">Qtd: <input type="number" id="gqs-item-qty" min="1" value="1" style="width:76px;"></label>
                  <label class="inline-field">Peso (kg): <input type="number" id="gqs-item-wt" min="0" step="0.1" value="0.5" style="width:80px;"></label>
                  <label class="inline-field">Valor (po): <input type="number" id="gqs-item-val" min="0" step="1" value="0" style="width:84px;"></label>
                </div>
                <textarea id="gqs-item-desc" rows="2" placeholder="Descrição ou efeito do item..."></textarea>
              </div>
            ` : pType === "coins" ? `
              <div class="parchment-box">
                <div style="display:grid; grid-template-columns:repeat(5, minmax(0,1fr)); gap:0.35rem;">
                  ${["pl", "po", "pe", "pp", "pc"].map((k) => `
                    <label style="display:flex; flex-direction:column; gap:0.15rem; font-size:0.75rem; text-align:center;">
                      <span>${k.toUpperCase()}</span>
                      <input type="number" id="gqs-coin-${k}" min="0" value="0" style="text-align:center;">
                    </label>`).join("")}
                </div>
              </div>
            ` : pType === "xp" ? `
              <div class="parchment-box" style="display:flex; flex-direction:column; gap:0.4rem;">
                <div class="inline-controls">
                  <label class="inline-field">XP: <input type="number" id="gqs-xp-amt" min="0" step="50" value="300" style="width:110px;"></label>
                  <label class="inline-field">Marco de Nível (+): <input type="number" id="gqs-ml-amt" min="0" max="5" value="0" style="width:76px;"></label>
                </div>
              </div>
            ` : `
              <div class="parchment-box" style="display:flex; flex-direction:column; gap:0.4rem;">
                <input type="text" id="gqs-let-title" placeholder="Título da Carta Selada..." value="Missiva Real">
                <input type="text" id="gqs-let-sender" placeholder="Remetente..." value="Mestre">
                <textarea id="gqs-let-body" rows="3" placeholder="Texto manuscrito da carta..."></textarea>
              </div>
            `}
          `}

          <div class="parchment-box">
            <label class="mini-label" for="gqs-msg" style="display:block; margin-bottom:0.2rem;">Nota do Mestre (Opcional)</label>
            <input type="text" id="gqs-msg" maxlength="400" placeholder="Mensagem exibida na caixa de entregas..." value="${esc(pre.message || "")}" style="width:100%;">
          </div>

          <div class="inline-controls" style="justify-content:space-between;">
            <button type="button" id="btn-gqs-cancel" class="btn btn-ink btn-sm">Cancelar</button>
            <button type="button" id="btn-gqs-send" class="btn btn-gold">Enviar Online</button>
          </div>
        </div>`;

      body.querySelectorAll("[data-gqs-t]").forEach((b) => {
        b.onclick = () => { pType = b.dataset.gqsT; renderForm(); };
      });
      body.querySelector("#btn-gqs-cancel").onclick = () => sh.closeDialog();

      body.querySelector("#btn-gqs-send").onclick = async () => {
        const selVal = body.querySelector("#gqs-target").value;
        const targets = selVal === "__ALL__" ? roster : roster.filter((c) => c.id === selVal);
        if (!targets.length) { toast("Selecione um destino."); return; }

        let title = pre.title || "Entrega do Mestre";
        let payload = pre.payload || {};
        const msg = String((body.querySelector("#gqs-msg") && body.querySelector("#gqs-msg").value) || "").trim();

        if (!pre.lockedPayload) {
          if (pType === "item") {
            const name = String((body.querySelector("#gqs-item-name") && body.querySelector("#gqs-item-name").value) || "").trim();
            if (!name) { toast("Informe o nome do item."); return; }
            const qty = Math.max(1, parseInt(body.querySelector("#gqs-item-qty").value, 10) || 1);
            const weightKg = Math.max(0, Number(body.querySelector("#gqs-item-wt").value) || 0);
            const valuePo = Math.max(0, Number(body.querySelector("#gqs-item-val").value) || 0);
            const desc = String(body.querySelector("#gqs-item-desc").value || "").trim();
            title = qty > 1 ? `${qty}x ${name}` : name;
            payload = { item: { name, qty, weightKg, valuePo, category: "quest", desc } };
          } else if (pType === "coins") {
            const coins = {};
            let total = 0;
            ["pl", "po", "pe", "pp", "pc"].forEach((k) => {
              const v = Math.max(0, Math.floor(Number(body.querySelector(`#gqs-coin-${k}`).value) || 0));
              if (v > 0) { coins[k] = v; total += v; }
            });
            if (total <= 0) { toast("Informe ao menos uma moeda."); return; }
            title = formatCoinsSummary(coins);
            payload = { coins };
          } else if (pType === "xp") {
            const xp = Math.max(0, parseInt(body.querySelector("#gqs-xp-amt").value, 10) || 0);
            const ml = Math.max(0, parseInt(body.querySelector("#gqs-ml-amt").value, 10) || 0);
            if (xp <= 0 && ml <= 0) { toast("Informe XP ou Marco de Nível."); return; }
            title = ml > 0 ? `Marco de Nível (+${ml})` : `+${xp} XP`;
            payload = { xp, milestoneLevels: ml, reason: msg || "Recompensa do Mestre" };
          } else if (pType === "letter") {
            const lTitle = String(body.querySelector("#gqs-let-title").value || "").trim() || "Carta Selada";
            const lSender = String(body.querySelector("#gqs-let-sender").value || "").trim() || "Mestre";
            const lBody = String(body.querySelector("#gqs-let-body").value || "").trim();
            title = `Carta: ${lTitle}`;
            payload = { letter: { title: lTitle, sender: lSender, body: lBody, sealColor: "crimson", sealMotif: "crown" } };
          }
        }

        const sendBtn = body.querySelector("#btn-gqs-send");
        sendBtn.disabled = true;
        sendBtn.textContent = "Enviando...";

        try {
          for (const target of targets) {
            await bridge.createTransfer({
              kind: "gm_delivery",
              fromName: user.displayName || "Mestre",
              fromCharId: "",
              fromCharName: "Mestre",
              toUid: target.ownerUid,
              toCharId: target.id,
              toCharName: target.charName,
              payloadType: pType,
              title,
              message: msg,
              payload
            });
          }
          playSfx("bloom");
          sh.closeDialog();
          toast(
            targets.length > 1
              ? `<strong>${esc(title)}</strong> enviado para toda a mesa (${targets.length} personagens)!`
              : `<strong>${esc(title)}</strong> enviado para <strong>${esc(targets[0].charName)}</strong>!`,
            4500
          );
        } catch (err) {
          toast(esc(formatFriendlyCloudError(err)), 5500);
          sendBtn.disabled = false;
          sendBtn.textContent = "Enviar Online";
        }
      };
    };

    renderForm();
  }

  /* --------------------------------------------------------------------------
     7. UI: PAINEL "MESA AO VIVO" DO MESTRE (RESUMO EM TEMPO REAL + ENVIO)
     -------------------------------------------------------------------------- */
  function stopLiveTableListener() {
    if (typeof state.unsubTable === "function") {
      try { state.unsubTable(); } catch (_) {}
    }
    state.unsubTable = null;
  }

  function renderGmLiveTableTab(bodyEl) {
    if (!bodyEl) return;
    stopLiveTableListener();
    const bridge = getBridge();
    const user = bridge && typeof bridge.getUser === "function" ? bridge.getUser() : null;

    if (!user) {
      bodyEl.innerHTML = `
        <div class="parchment-box no-glossary" style="text-align:center; padding:1.4rem 1rem;">
          <div class="mini-label" style="margin-bottom:0.25rem;">Mesa ao Vivo • Firebase Firestore</div>
          <h3 style="margin:0 0 0.45rem;">Conecte sua Conta Google do Mestre</h3>
          <p class="muted-note" style="max-width:480px; margin:0 auto 0.9rem;">
            Faça login com a conta Google do Mestre para acompanhar o resumo em tempo real de todos os jogadores na mesa e enviar itens, moedas, XP, títulos e cartas seladas diretamente em 1 clique.
          </p>
          <div style="display:flex; justify-content:center;">
            ${renderOfficialGoogleButtonHtml("btn-gm-live-signin", "Entrar com o Google")}
          </div>
        </div>`;
      const btn = bodyEl.querySelector("#btn-gm-live-signin");
      if (btn) {
        btn.onclick = async () => {
          if (!bridge) return;
          btn.disabled = true;
          try {
            await bridge.signInGoogle();
            await pullAndMergeCloudProfiles();
            startIncomingListener();
            renderGmLiveTableTab(bodyEl);
          } catch (err) {
            toast(esc(formatFriendlyCloudError(err)), 5500);
            btn.disabled = false;
          }
        };
      }
      return;
    }

    bodyEl.innerHTML = `
      <div class="no-glossary" style="display:flex; flex-direction:column; gap:0.75rem;">
        <div class="parchment-box">
          <div class="box-header" style="margin-bottom:0.35rem;">
            <div>
              <h3 style="margin:0;">Mesa ao Vivo — Onde Dorme o Criador</h3>
              <div class="muted-note" style="font-size:0.8rem;">Resumo em tempo real de cada personagem sincronizado e envio direto em 1 clique.</div>
            </div>
            <div class="inline-controls" style="gap:0.35rem;">
              <button type="button" id="btn-gm-live-send-all" class="btn btn-gold btn-sm">Enviar à Mesa</button>
              <button type="button" id="btn-gm-live-refresh" class="btn btn-ink btn-sm">Atualizar</button>
            </div>
          </div>
          ${!user.isCloudGm ? `<div class="la-smart-cond-box" style="font-size:0.8rem;">Conectado como <strong>${esc(user.email)}</strong>. Envios exclusivos de Mestre exigem a conta autorizada nas regras do banco.</div>` : ""}
        </div>

        <div id="gm-live-roster-grid" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(310px, 1fr)); gap:0.75rem;">
          <div class="parchment-box" style="grid-column:1/-1; text-align:center;">
            <p class="muted-note" style="margin:0;">Sincronizando resumo dos jogadores...</p>
          </div>
        </div>
      </div>`;

    bodyEl.querySelector("#btn-gm-live-send-all").onclick = () => openGmQuickSendModal({});
    bodyEl.querySelector("#btn-gm-live-refresh").onclick = async () => {
      try {
        const list = await bridge.fetchTableCharacters();
        paintRoster(list);
      } catch (err) {
        toast(esc(formatFriendlyCloudError(err)), 5000);
      }
    };

    const paintRoster = (list) => {
      state.tableCharacters = Array.isArray(list) ? list : [];
      const grid = bodyEl.querySelector("#gm-live-roster-grid");
      if (!grid) return;

      if (!state.tableCharacters.length) {
        grid.innerHTML = `
          <div class="parchment-box" style="grid-column:1/-1; text-align:center;">
            <p class="muted-note" style="margin:0;">Nenhum personagem sincronizado ainda. Assim que os jogadores entrarem com o Google, o resumo de cada ficha aparecerá aqui ao vivo.</p>
          </div>`;
        return;
      }

      const sorted = state.tableCharacters.slice().sort((a, b) => String(a.charName || "").localeCompare(String(b.charName || ""), "pt-BR"));
      grid.innerHTML = sorted.map((c) => {
        const hpPct = Math.max(0, Math.min(100, Math.round(((Number(c.hp) || 0) / Math.max(1, Number(c.hpMax) || 1)) * 100)));
        const conds = Array.isArray(c.conditions) && c.conditions.length ? c.conditions : [];
        const invPrev = Array.isArray(c.inventoryPreview) ? c.inventoryPreview.slice(0, 6) : [];
        return `
          <div class="parchment-box" style="display:flex; flex-direction:column; gap:0.45rem;">
            <div class="box-header" style="margin-bottom:0;">
              <div style="min-width:0;">
                <strong style="font-size:1rem;">${esc(c.charName)}</strong>
                <div class="muted-note" style="font-size:0.77rem;">${esc(c.race ? `${c.race} • ` : "")}${esc(c.classSummary || `Nv. ${c.level}`)} • Jogador: <strong>${esc(c.ownerName)}</strong></div>
              </div>
              <span class="badge badge-gold">Nv. ${Math.max(1, Number(c.level) || 1)}</span>
            </div>

            ${c.activeTitle ? `<div class="muted-note" style="font-size:0.76rem;">Título ativo: <strong>${esc(c.activeTitle)}</strong></div>` : ""}

            <div>
              <div style="display:flex; justify-content:space-between; font-size:0.78rem; margin-bottom:0.15rem;">
                <span>PV: <strong>${c.hp}/${c.hpMax}</strong>${c.hpTemp > 0 ? ` (+${c.hpTemp} temp)` : ""}</span>
                <span>CA: <strong>${c.ac}</strong> • XP: <strong>${c.xp || 0}</strong></span>
              </div>
              <div style="height:6px; border-radius:4px; background:rgba(45,30,18,0.14); overflow:hidden;">
                <div style="width:${hpPct}%; height:100%; background:${hpPct <= 25 ? "var(--la-wax)" : "var(--la-emerald)"};"></div>
              </div>
            </div>

            <div style="display:flex; flex-wrap:wrap; gap:0.3rem; font-size:0.74rem;">
              ${c.inspired ? `<span class="badge badge-gold">Inspirado</span>` : ""}
              ${conds.length ? conds.map((cd) => `<span class="badge badge-wax">${esc(cd)}</span>`).join("") : `<span class="badge badge-ink">Sem condições</span>`}
            </div>

            <div class="muted-note" style="font-size:0.78rem;">
              <strong>Bolsa:</strong> ${esc(formatCoinsSummary(c.currencies))} • <strong>Mochila:</strong> ${c.inventoryCount || 0} item(ns)
            </div>

            ${invPrev.length ? `
              <div class="muted-note" style="font-size:0.74rem; line-height:1.35;">
                ${invPrev.map((it) => `${esc(it.name)}${it.qty > 1 ? ` ×${it.qty}` : ""}`).join(" · ")}${c.inventoryCount > invPrev.length ? ` … (+${c.inventoryCount - invPrev.length})` : ""}
              </div>` : ""}

            <div class="inline-controls" style="justify-content:space-between; margin-top:auto; padding-top:0.25rem; border-top:1px solid rgba(110,82,45,0.18);">
              <span class="muted-note" style="font-size:0.72rem;">${esc(formatTimestampBr(c.updatedAt) || "Ao vivo")}</span>
              <button type="button" class="btn btn-gold btn-sm" data-gm-live-send="${esc(c.id)}">Enviar</button>
            </div>
          </div>`;
      }).join("");

      grid.querySelectorAll("[data-gm-live-send]").forEach((btn) => {
        btn.onclick = () => openGmQuickSendModal({ toCharId: btn.dataset.gmLiveSend });
      });
    };

    state.unsubTable = bridge.subscribeTableCharacters(paintRoster);
  }

  /* --------------------------------------------------------------------------
     8. INICIALIZAÇÃO & HOOKS DO STORE
     -------------------------------------------------------------------------- */
  function init() {
    if (state.initialized) return;
    state.initialized = true;

    const st = getStore();
    if (st && typeof st.on === "function") {
      st.on("store:saved", () => scheduleDebouncedSync());
      st.on("profile:created", () => scheduleDebouncedSync());
      st.on("profile:switched", () => scheduleDebouncedSync());
      st.on("gm:changed", () => scheduleDebouncedSync());
      st.on("profile:deleted", (ev) => {
        const pid = ev && ev.profileId;
        const bridge = getBridge();
        if (!pid || !bridge || !bridge.getUser()) return;
        const slotInfo = state.slotMap[pid];
        if (slotInfo && slotInfo.docId) {
          delete state.slotMap[pid];
          delete state.lastHashes[pid];
          bridge.deleteProfileAndTableDoc(slotInfo.docId).catch(() => {});
        }
      });
    }

    if (typeof global.addEventListener === "function") {
      global.addEventListener("livro-alma:cloud-auth-changed", (ev) => {
        const detail = (ev && ev.detail) || {};
        if (detail.user) {
          pullAndMergeCloudProfiles();
          startIncomingListener();
        } else {
          stopIncomingListener();
          stopLiveTableListener();
        }
        updateInboxBadges();
      });
    }
  }

  const API = {
    MAX_PLAYER_PROFILES,
    init,
    openCloudAccountModal,
    openInboxModal,
    openPlayerSendModal,
    openGmQuickSendModal,
    renderGmLiveTableTab,
    stopLiveTableListener,
    pullAndMergeCloudProfiles,
    pushAllDirtyProfiles,
    getPendingCount: () => state.pendingTransfers.length,
    isUnlimitedProfiles,
    // Exportações puras para testes automatizados
    assignProfileSlots,
    extractCharacterSummary,
    applyTransferPayloadToProfile,
    refundTransferToProfile,
    deductCoinsFromProfile,
    formatCoinsSummary
  };

  global.LIVRO_ALMA_CLOUD = API;
  // Alias de compatibilidade para botões que chamavam LIVRO_ALMA_DRIVE
  global.LIVRO_ALMA_DRIVE = {
    openDriveSyncModal: openCloudAccountModal,
    getStatusSummary: () => {
      const b = getBridge();
      const u = b && typeof b.getUser === "function" ? b.getUser() : null;
      return { connected: Boolean(u), email: u ? u.email : "" };
    }
  };

  if (typeof global.addEventListener === "function") {
    global.addEventListener("DOMContentLoaded", init);
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = API;
  }
})(typeof window !== "undefined" ? window : globalThis);
