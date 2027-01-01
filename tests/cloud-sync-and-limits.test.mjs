import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const ROOT = process.cwd();

function createStorageMock() {
  const map = new Map();
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => { map.set(String(k), String(v)); },
    removeItem: (k) => { map.delete(k); },
    clear: () => { map.clear(); }
  };
}

function loadStoreSandbox(initialRawState = null) {
  const localStorage = createStorageMock();
  if (initialRawState !== null) {
    localStorage.setItem("livro_alma_v4_state", JSON.stringify(initialRawState));
  }
  const sandbox = {
    window: null,
    globalThis: null,
    localStorage,
    console,
    Date,
    Math,
    JSON,
    setTimeout,
    clearTimeout,
    addEventListener: () => {}
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;

  const storeCode = fs.readFileSync(path.join(ROOT, "js/core/store.js"), "utf8");
  vm.runInNewContext(storeCode, sandbox, { filename: "js/core/store.js" });
  const cloudCode = fs.readFileSync(path.join(ROOT, "js/core/cloud-sync-engine.js"), "utf8");
  vm.runInNewContext(cloudCode, sandbox, { filename: "js/core/cloud-sync-engine.js" });

  if (sandbox.LIVRO_ALMA_STORE && typeof sandbox.LIVRO_ALMA_STORE.init === "function") {
    sandbox.LIVRO_ALMA_STORE.init();
  }

  return {
    store: sandbox.LIVRO_ALMA_STORE,
    cloud: sandbox.LIVRO_ALMA_CLOUD,
    localStorage,
    sandbox
  };
}

test("GM PIN defaults to 1973, rejects 1234, and auto-migrates legacy 1234 state", () => {
  const fresh = loadStoreSandbox();
  assert.equal(fresh.store.unlockGm("1234").ok, false);
  assert.equal(fresh.store.isGmUnlocked(), false);
  assert.equal(fresh.store.unlockGm("1973").ok, true);
  assert.equal(fresh.store.isGmUnlocked(), true);
  fresh.store.lockGm();
  assert.equal(fresh.store.isGmUnlocked(), false);

  // Legacy saved state with gmPin === "1234" should migrate silently to "1973"
  const legacy = loadStoreSandbox({
    schemaVersion: 4,
    gmPin: "1234",
    profiles: [],
    activeProfileId: null,
    campaign: {}
  });
  assert.equal(legacy.store.unlockGm("1234").ok, false);
  assert.equal(legacy.store.unlockGm("1973").ok, true);
});

test("Player account enforces strict 5-character cap; unlocking GM Hub removes cap", () => {
  const { store } = loadStoreSandbox();
  assert.equal(store.MAX_PLAYER_PROFILES, 5);

  for (let i = 1; i <= 5; i++) {
    assert.equal(store.canCreateProfile().ok, true, `slot ${i} should be allowed`);
    const created = store.createProfile({ name: `Heroi ${i}` });
    assert.ok(created && created.id, `Heroi ${i} should be created`);
  }

  assert.equal(store.getProfiles().length, 5);
  const checkAtFive = store.canCreateProfile();
  assert.equal(checkAtFive.ok, false);
  assert.equal(checkAtFive.unlimited, false);
  assert.equal(checkAtFive.limit, 5);

  // 6th creation and duplication must be blocked
  const sixthBlocked = store.createProfile({ name: "Heroi 6" });
  assert.equal(sixthBlocked, null);
  const dupBlocked = store.duplicateProfile(store.getProfiles()[0].id);
  assert.equal(dupBlocked, null);
  assert.equal(store.getProfiles().length, 5);

  // Unlocking Hub do Mestre lifts the cap
  assert.equal(store.unlockGm("1973").ok, true);
  assert.equal(store.canCreateProfile().ok, true);
  assert.equal(store.canCreateProfile().unlimited, true);

  const sixthAllowed = store.createProfile({ name: "Heroi 6 GM" });
  assert.ok(sixthAllowed && sixthAllowed.id);
  const dupAllowed = store.duplicateProfile(sixthAllowed.id);
  assert.ok(dupAllowed && dupAllowed.id);
  assert.equal(store.getProfiles().length, 7);
});

test("Cloud slot assignment caps non-GM players at slot_0..slot_4 and allows unlimited slots for GM", () => {
  const { cloud } = loadStoreSandbox();
  const profiles = Array.from({ length: 7 }, (_, i) => ({
    id: `prof_${i}`,
    character: { name: `Herói ${i + 1}` }
  }));

  const playerAssigned = cloud.assignProfileSlots(profiles, {}, false);
  const playerIds = Object.keys(playerAssigned);
  assert.equal(playerIds.length, 5);
  assert.deepEqual(
    playerIds.map((pid) => playerAssigned[pid].docId),
    ["slot_0", "slot_1", "slot_2", "slot_3", "slot_4"]
  );

  const gmAssigned = cloud.assignProfileSlots(profiles, {}, true);
  assert.equal(Object.keys(gmAssigned).length, 7);
});

test("extractCharacterSummary produces zero-PII summary within Firestore rule limits", () => {
  const { store, cloud } = loadStoreSandbox();
  const prof = store.createProfile({ name: "Kael", species: "Elfo", classId: "mago" });
  prof.vitals = prof.vitals || {};
  prof.vitals.hpCurrent = 14;
  prof.vitals.hpMax = 18;
  prof.vitals.ac = 15;
  prof.inventory.currencies = { pl: 1, po: 42, pe: 0, pp: 5, pc: 12 };
  store.addItemToInventory({ name: "Grimório Arcano", qty: 1, weightKg: 1.5, valuePo: 50 }, prof);

  const summary = cloud.extractCharacterSummary(prof, "Jogador Teste");

  assert.equal(summary.ownerName, "Jogador Teste");
  assert.equal("email" in summary, false, "must never expose email in public table_characters summary");
  assert.equal(summary.charName, "Kael");
  assert.equal(summary.hpMax >= 1, true);
  assert.equal(summary.currencies.po, 42);
  assert.equal(summary.inventoryCount >= 1, true);
  assert.ok(Array.isArray(summary.conditions) && summary.conditions.length <= 20);
  assert.ok(Array.isArray(summary.inventoryPreview) && summary.inventoryPreview.length <= 40);
});

test("applyTransferPayloadToProfile handles items, coins, loot, xp, titles, letters, unlocks, and player trade refunds", () => {
  const { store, cloud } = loadStoreSandbox();
  const sender = store.createProfile({ name: "Aeloria" });
  const receiver = store.createProfile({ name: "Bram" });

  // 1. Item transfer
  const itemRes = cloud.applyTransferPayloadToProfile(receiver, {
    kind: "player_trade",
    payloadType: "item",
    title: "Adaga de Prata",
    payload: { item: { name: "Adaga de Prata", qty: 1, weightKg: 0.5, valuePo: 100 } }
  }, store);
  assert.equal(itemRes.ok, true);
  assert.ok(receiver.inventory.items.some((it) => it.name === "Adaga de Prata"));

  // 2. Coin deduction & transfer
  sender.inventory.currencies = { pl: 0, po: 20, pe: 0, pp: 5, pc: 0 };
  const deduct = cloud.deductCoinsFromProfile(sender, { po: 10, pp: 2 }, store);
  assert.equal(deduct.ok, true);
  assert.equal(sender.inventory.currencies.po, 10);
  assert.equal(sender.inventory.currencies.pp, 3);

  const coinsRes = cloud.applyTransferPayloadToProfile(receiver, {
    kind: "player_trade",
    payloadType: "coins",
    title: "10 po, 2 pp",
    payload: { coins: { po: 10, pp: 2 } }
  }, store);
  assert.equal(coinsRes.ok, true);
  assert.equal(receiver.inventory.currencies.po >= 10, true);

  // 3. Refund cancelled player trade back to sender
  const refundRes = cloud.refundTransferToProfile(sender, {
    kind: "player_trade",
    payloadType: "coins",
    title: "10 po, 2 pp",
    payload: { coins: { po: 10, pp: 2 } }
  }, store);
  assert.equal(refundRes.ok, true);
  assert.equal(sender.inventory.currencies.po, 20);
  assert.equal(sender.inventory.currencies.pp, 5);

  // 4. GM loot (with orbs & herbs), XP, Title, Unlock (material & companion)
  const lootRes = cloud.applyTransferPayloadToProfile(receiver, {
    kind: "gm_grant",
    payloadType: "loot",
    title: "Baú Antigo",
    payload: {
      coins: { po: 50 },
      items: [{ name: "Poção de Cura", qty: 2 }],
      orbs: { comum: 1 },
      herbs: { verde: 2 }
    }
  }, store);
  assert.equal(lootRes.ok, true);
  assert.equal(receiver.inventory.orbs.comum, 1);
  assert.equal(receiver.inventory.herbs.verde, 2);

  const xpRes = cloud.applyTransferPayloadToProfile(receiver, {
    kind: "gm_grant",
    payloadType: "xp",
    title: "+450 XP",
    payload: { xp: 450 }
  }, store);
  assert.equal(xpRes.ok, true);
  assert.equal(receiver.character.xp >= 450, true);

  const titRes = cloud.applyTransferPayloadToProfile(receiver, {
    kind: "gm_grant",
    payloadType: "title",
    title: "Escudo da Aurora",
    payload: { titleId: "tit_aurora", name: "Escudo da Aurora", tier: "harpia" }
  }, store);
  assert.equal(titRes.ok, true);

  const unlkComp = cloud.applyTransferPayloadToProfile(receiver, {
    kind: "gm_grant",
    payloadType: "unlock",
    title: "Lobo Cinzento",
    payload: { kind: "companion", targetId: "lobo_cinzento", label: "Lobo Cinzento" }
  }, store);
  assert.equal(unlkComp.ok, true);
  assert.ok(Array.isArray(receiver.companions) && receiver.companions.some((c) => c.name === "Lobo Cinzento"));
});

test("Security & UI Hygiene: zero PIN hints in UI, active UI buttons retired from QR, hardened firestore.rules present", () => {
  const indexHtml = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  assert.equal(/Central QR|data-la-icon="qr"|Sincronizar Google Drive/i.test(indexHtml), false, "index.html must not expose QR buttons or old Drive CTA");
  assert.ok(indexHtml.includes("Entrar com Google"), "index.html must show Google Sign-In CTA");
  assert.ok(indexHtml.includes("cloud-sync-engine.js"), "index.html must load cloud-sync-engine.js");
  assert.ok(indexHtml.includes("firebase-cloud-bridge.mjs"), "index.html must load firebase-cloud-bridge.mjs");

  const shellSrc = fs.readFileSync(path.join(ROOT, "js/ui/shell.js"), "utf8");
  const pinModalIdx = shellSrc.indexOf("function openGmPinModal");
  assert.ok(pinModalIdx >= 0);
  const pinModalSlice = shellSrc.slice(pinModalIdx, pinModalIdx + 2200);
  assert.equal(/padrão|1234|dica/i.test(pinModalSlice), false, "openGmPinModal must contain zero PIN hints");
  assert.equal(/Central QR/i.test(shellSrc), false, "shell.js must not show Central QR");

  const invSrc = fs.readFileSync(path.join(ROOT, "js/ui/inventario.js"), "utf8");
  assert.equal(/Enviar QR|Receber QR/i.test(invSrc), false, "inventario.js must replace Enviar QR / Receber QR");

  const cronSrc = fs.readFileSync(path.join(ROOT, "js/ui/cronica-diario.js"), "utf8");
  assert.equal(/Ler QR/i.test(cronSrc), false, "cronica-diario.js must replace Ler QR");

  const hubSrc = fs.readFileSync(path.join(ROOT, "js/ui/mestre-hub.js"), "utf8");
  assert.ok(hubSrc.includes('id: "mesa_vivo"'), "mestre-hub.js must define Mesa ao Vivo tab");
  assert.equal(/label: "Emissor QR"/i.test(hubSrc), false, "mestre-hub.js must retire Emissor QR tab");

  // Verify firestore.rules enforces 5-character slot cap & default deny & terminal locking
  const rules = fs.readFileSync(path.join(ROOT, "firestore.rules"), "utf8");
  assert.ok(rules.includes("slot_[0-4]"), "firestore.rules must enforce 5-character slot cap");
  assert.ok(rules.includes("allow read, write: if false;"), "firestore.rules must include default deny");
  assert.ok(rules.includes("email_verified == true"), "firestore.rules must require verified Google auth");
  assert.ok(rules.includes("'refunded'"), "firestore.rules must enforce terminal refunded state");
  assert.ok(rules.includes("wdr.hppjo@gmail.com"), "firestore.rules must include bootstrapped GM email");
});
