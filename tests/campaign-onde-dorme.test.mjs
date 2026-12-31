import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const ROOT = process.cwd();
const SRC = "Campanha: Onde dorme o Criador";

function loadSandbox() {
  const sandbox = {
    console,
    Math,
    Date,
    JSON,
    Object,
    Array,
    String,
    Number,
    Boolean,
    RegExp,
    Map,
    Set,
    Error,
    TypeError,
    parseInt,
    parseFloat,
    isNaN,
    isFinite,
    setTimeout,
    clearTimeout,
    localStorage: {
      _m: new Map(),
      getItem(k) { return this._m.has(k) ? this._m.get(k) : null; },
      setItem(k, v) { this._m.set(k, String(v)); },
      removeItem(k) { this._m.delete(k); }
    },
    document: {
      documentElement: { dataset: {} },
      getElementById: () => null,
      querySelector: () => null,
      querySelectorAll: () => [],
      addEventListener: () => {}
    }
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  sandbox.self = sandbox;

  const ctx = vm.createContext(sandbox);
  const scripts = [
    "data/itens-magicos/registro-itens-magicos.js",
    "data/codex/itens-mundanos-tesouros.js",
    "data/armas/registro.js",
    "data/monstros/registro-monstros.js",
    "data/bancadas/registro-bancadas.js",
    "data/bancadas/herbalismo.js",
    "data/bancadas/bombas.js",
    "data/itens-magicos/pocoes-expandidas.js",
    "data/bancadas/alquimia.js",
    "data/bancadas/artifice.js",
    "data/bancadas/xama.js",
    "data/campanha/onde-dorme-criador-criaturas-1.js",
    "data/campanha/onde-dorme-criador-criaturas-2.js",
    "data/campanha/onde-dorme-criador-criaturas-3.js",
    "data/campanha/onde-dorme-criador-criaturas-4.js",
    "data/campanha/onde-dorme-criador-itens.js",
    "data/mestre/extracao-criaturas.js"
  ];

  for (const rel of scripts) {
    const code = fs.readFileSync(path.join(ROOT, rel), "utf8");
    vm.runInContext(code, ctx, { filename: rel });
  }
  return ctx;
}

const ctx = loadSandbox();

test("All 95 campaign creatures are registered with exact source tag and unique IDs", () => {
  const M = ctx.LIVRO_ALMA_MONSTROS;
  assert.ok(M, "LIVRO_ALMA_MONSTROS must exist");
  assert.ok(M.SOURCES.includes(SRC), "SOURCES must include campaign source tag");

  const campaignMonsters = M.LIST.filter((m) => m.source === SRC);
  assert.equal(campaignMonsters.length, 95, `Expected 95 campaign creatures, got ${campaignMonsters.length}`);

  const ids = new Set(campaignMonsters.map((m) => m.id));
  assert.equal(ids.size, 95, "All 95 campaign creature IDs must be unique");

  for (const m of campaignMonsters) {
    assert.ok(m.name && m.name.length > 1, `Creature ${m.id} must have a name`);
    assert.ok(m.hp > 0, `Creature ${m.id} must have positive HP`);
    assert.ok(m.ac > 0, `Creature ${m.id} must have positive AC`);
    assert.ok(m.chapter, `Creature ${m.id} must specify campaign chapter`);
  }

  // Spot check key bosses from every arc
  const bossIds = [
    "odc_lilian_escriba_marionetes",
    "odc_servia_carmim",
    "odc_serpente_abissal_rasurada",
    "odc_malachai_apostata",
    "odc_cassian_valen_apagador",
    "odc_ulitharid_fenda",
    "odc_escorpiao_colosso_rasurado",
    "odc_orin_cacador_palido",
    "odc_helena_corvus_la_senora",
    "odc_eco_reescrito_zaratrusta",
    "odc_colosso_forjado_rasurado",
    "odc_valkor_apaga_chamas",
    "odc_balthazar_orlov_copista_eras",
    "odc_cerebro_anciao_fenda",
    "odc_dragao_cinza_anciao_rasurado",
    "odc_arauto_primeiro_ciclo",
    "odc_leviata_nanquim_primordial",
    "odc_duque_zaratrusta_fase1",
    "odc_duque_zaratrusta_fase2"
  ];
  for (const id of bossIds) {
    const mon = M.getById(id);
    assert.ok(mon, `Boss ${id} must be registered`);
    assert.equal(mon.source, SRC);
  }
});

test("All 7 campaign weapons are registered in GRIMORIO_ARMAS with campaign source tag", () => {
  const W = ctx.GRIMORIO_ARMAS;
  const campWeapons = W.LIST.filter((w) => w.source === SRC);
  assert.equal(campWeapons.length, 7, `Expected 7 campaign weapons, got ${campWeapons.length}`);
  const expectedNames = [
    "Pistola de Pólvora Finamente Gravada",
    "Pistola Pesada",
    "Rifle Steampunk",
    "Carabina de Éter",
    "Balestra de Bronze Naval",
    "Rifle Magitec do Pacto",
    "Rifle de Vapor Pressurizado"
  ];
  for (const name of expectedNames) {
    assert.ok(campWeapons.some((w) => w.name === name), `Missing weapon: ${name}`);
  }
});

test("All 28 magic items/relics/artifacts/boon + potions + recipes are registered, strictly excluding Livro da Alma", () => {
  const R = ctx.LIVRO_ALMA_REGISTRO_ITENS_MAGICOS;
  const campMagic = R.LIST.filter((it) => it.source === SRC);
  // 28 magic items + 4 artificer/shaman magic recipes + 6 potions/elixirs = 38
  assert.equal(campMagic.length, 38, `Expected 38 campaign magic entries, got ${campMagic.length}`);

  // STRICT EXCLUSION: NO item named "Livro da Alma" across ANY registry
  const allCatalogNames = [
    ...ctx.LIVRO_ALMA_REGISTRO_ITENS_MAGICOS.LIST.map((x) => x.name),
    ...ctx.LIVRO_ALMA_ITENS_MUNDANOS.LIST.map((x) => x.name),
    ...ctx.GRIMORIO_ARMAS.LIST.map((x) => x.name),
    ...ctx.LIVRO_ALMA_BOMBAS.BOMBS_DB.map((x) => x.name),
    ...ctx.LIVRO_ALMA_POCOES.LIST.map((x) => x.name),
    ...ctx.LIVRO_ALMA_HERBALISMO.HERB_RECIPES.map((x) => x.name),
    ...ctx.LIVRO_ALMA_ARTIFICE.ARTIFICER_PLANS.map((x) => x.name),
    ...ctx.LIVRO_ALMA_XAMA.SHAMAN_HERB_CASTS.map((x) => x.name)
  ];

  const forbidden = allCatalogNames.filter((n) => String(n || "").trim().toLowerCase() === "livro da alma");
  assert.equal(forbidden.length, 0, "The item 'Livro da Alma' must NOT be registered in any catalog");
});

test("All campaign workbench recipes are registered across Bombas, Alquimia, Herbalismo, Artífice and Xamã", () => {
  const bombs = ctx.LIVRO_ALMA_BOMBAS.BOMBS_DB.filter((b) => b.source === SRC);
  assert.equal(bombs.length, 5, "Expected 5 campaign bombs/detonation recipes");
  assert.ok(ctx.LIVRO_ALMA_BOMBAS.BOMB_POWDERS.some((p) => p.id === "odc_polvora_alquimica_refinada" && p.source === SRC));

  const alquimiaPots = ctx.LIVRO_ALMA_ALQUIMIA.getAlquimiaPotions().filter((p) => p.source === SRC);
  assert.equal(alquimiaPots.length, 4, "Expected 4 campaign Alquimia recipes");

  const herbRecs = ctx.LIVRO_ALMA_HERBALISMO.HERB_RECIPES.filter((r) => r.source === SRC);
  assert.equal(herbRecs.length, 2, "Expected 2 campaign Herbalismo recipes");

  const artPlans = ctx.LIVRO_ALMA_ARTIFICE.ARTIFICER_PLANS.filter((p) => p.source === SRC);
  assert.equal(artPlans.length, 4, "Expected 4 campaign Artífice recipes");

  const xamaCasts = ctx.LIVRO_ALMA_XAMA.SHAMAN_HERB_CASTS.filter((c) => c.source === SRC);
  assert.equal(xamaCasts.length, 2, "Expected 2 campaign Xamã recipes");
});

test("All extraction materials, 2 special equipments, and 10 key items exist and match every creature drop ID", () => {
  const IT = ctx.LIVRO_ALMA_ITENS_MUNDANOS;
  const campItems = IT.LIST.filter((i) => i.source === SRC);
  const mundaneById = new Map(IT.LIST.map((i) => [i.id, i]));

  const specials = campItems.filter((i) => i.group === "Equipamento Especial");
  assert.equal(specials.length, 2, "Expected 2 special equipment items");

  const keys = campItems.filter((i) => i.group === "Item-Chave de Aventura");
  assert.equal(keys.length, 10, "Expected 10 adventure key items");

  const materials = campItems.filter((i) => i.group === "Material de Extração");
  assert.ok(materials.length >= 50, `Expected 50+ extraction materials, got ${materials.length}`);

  // Verify every drop/loot ID referenced in all 95 creatures resolves cleanly
  const M = ctx.LIVRO_ALMA_MONSTROS;
  const R = ctx.LIVRO_ALMA_REGISTRO_ITENS_MAGICOS;
  const campMonsters = M.LIST.filter((m) => m.source === SRC);

  for (const mon of campMonsters) {
    if (!mon.extraction) continue;
    for (const d of mon.extraction.drops || []) {
      if (d.isOrb) continue;
      const found = mundaneById.get(d.id) || ctx.LIVRO_ALMA_BOMBAS.BOMBS_BY_ID[d.id];
      assert.ok(found, `Creature ${mon.id} drop '${d.id}' (${d.name}) must exist in item/bomb registries`);
    }
    for (const l of mon.extraction.loot || []) {
      if (l.magicItemId) {
        assert.ok(R.BY_ID[l.magicItemId], `Creature ${mon.id} magic loot '${l.magicItemId}' must exist in magic item registry`);
      } else {
        assert.ok(mundaneById.get(l.id), `Creature ${mon.id} key/item loot '${l.id}' must exist in mundane/key item registry`);
      }
    }
  }
});

test("Extraction engine honors official campaign drops, orbs, and boss loot", () => {
  const E = ctx.LIVRO_ALMA_EXTRACAO;
  const M = ctx.LIVRO_ALMA_MONSTROS;

  const lilian = M.getById("odc_lilian_escriba_marionetes");
  const lilianProf = E.getExtractionProfile(lilian);
  assert.equal(lilianProf.baseDC, 13);
  assert.equal(lilianProf.skill, "Arcanismo");
  assert.ok(lilianProf.campaignDrops.some((d) => d.id === "odc_mat_essencia_tinta_primordial" && d.qty === 3));
  assert.ok(lilianProf.campaignDrops.some((d) => d.isOrb === true));
  assert.ok(lilianProf.campaignLoot.some((l) => l.magicItemId === "odc_magic_tinteiro_nanquim_nyrmniano"));

  const bundle = E.buildHarvestBundle(lilian, { includeCampaignDrops: true, includeCampaignLoot: true });
  assert.ok(bundle.items.some((it) => it.name === "Essência de Tinta Primordial" && it.qty === 3));
  assert.ok(bundle.items.some((it) => it.name === "Tinteiro de Nanquim Nyrmniano"));
  assert.ok(bundle.orbs.length >= 1, "Lílian harvest bundle must include Orbe de Essência Mágica");

  const zaratrusta = M.getById("odc_duque_zaratrusta_fase1");
  const zaraProf = E.getExtractionProfile(zaratrusta);
  assert.equal(zaraProf.campaignLoot.length, 2);
});

test("Soul Tree fix: jornada.js defines st via getStore() in buildSoulTreeConfig and guards shellEl", () => {
  const jornadaSrc = fs.readFileSync(path.join(ROOT, "js/ui/jornada.js"), "utf8");
  const fnMatch = jornadaSrc.match(/function buildSoulTreeConfig\([\s\S]*?return \{/);
  assert.ok(fnMatch, "buildSoulTreeConfig must exist in js/ui/jornada.js");
  assert.ok(fnMatch[0].includes("const st = getStore();"), "buildSoulTreeConfig must declare const st = getStore();");
  assert.ok(jornadaSrc.includes("if (!shellEl) return;"), "onBindExtraHud must guard null shellEl");

  const engineSrc = fs.readFileSync(path.join(ROOT, "js/core/soul-tree-engine.js"), "utf8");
  assert.ok(engineSrc.includes("root && root.dataset && root.dataset.layoutResolved"), "soul-tree-engine must safely guard root.dataset");
});
