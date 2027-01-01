import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

function loadScripts(files) {
  const ctx = {
    window: {},
    console,
    Math,
    Date,
    Set,
    Map,
    Array,
    Object,
    String,
    Number,
    Boolean,
    RegExp,
    JSON,
    Intl,
    localStorage: {
      _m: {},
      getItem(k) { return Object.prototype.hasOwnProperty.call(this._m, k) ? this._m[k] : null; },
      setItem(k, v) { this._m[k] = String(v); },
      removeItem(k) { delete this._m[k]; }
    }
  };
  ctx.window = ctx;
  ctx.globalThis = ctx;
  for (const rel of files) {
    const code = fs.readFileSync(rel, "utf8");
    vm.runInNewContext(code, ctx, { filename: rel });
  }
  return ctx;
}

const CORE_AND_DATA = [
  "js/core/store.js",
  "js/core/economy-engine.js",
  "data/codex/regras-maestrias.js",
  "data/codex/regras-adicionais.js",
  "data/codex/itens-mundanos-tesouros.js",
  "data/itens-magicos/registro-itens-magicos.js",
  "data/armas/registro.js",
  "data/armas/titulos-escudos.js",
  "data/armas/lote-01.js",
  "data/armas/lote-02.js",
  "data/armas/lote-03.js",
  "data/armas/lote-04.js",
  "data/armas/lote-05.js",
  "data/armas/lote-06.js",
  "data/armas/lote-07.js",
  "data/armas/lote-08.js",
  "data/armas/lote-09.js",
  "data/armas/lote-10.js",
  "data/armas/lote-11.js",
  "data/armas/lote-12.js",
  "data/armas/lote-13.js",
  "data/armas/lote-14.js",
  "data/armas/lote-15.js",
  "data/armas/lote-16.js",
  "data/armas/lote-17.js",
  "data/armas/armaduras-leves-medias.js",
  "data/armas/armaduras-pesadas.js",
  "data/armas/focos-conjuracao.js",
  "data/oficina/materiais.js",
  "data/bancadas/registro-bancadas.js",
  "data/bancadas/forja-jogador.js",
  "data/bancadas/herbalismo.js",
  "data/bancadas/venenos.js",
  "data/bancadas/bombas.js",
  "data/bancadas/cozinha.js",
  "data/bancadas/alquimia.js",
  "data/bancadas/cervejeiro.js",
  "data/bancadas/artifice.js",
  "data/bancadas/xama.js",
  "data/campanha/onde-dorme-criador-itens.js",
  "data/classes/registro-classes.js",
  "data/classes/guerreiro.js",
  "data/classes/artifice.js",
  "js/core/prereq-engine.js"
];

test("Mercado de Viagem cobra +150% (2.5x) na compra e paga 25% (0.25x) na venda", () => {
  const ctx = loadScripts(["js/core/economy-engine.js"]);
  const eco = ctx.LIVRO_ALMA_ECONOMY;
  assert.equal(eco.TRAVEL_MARKET_BUY_MULT, 2.5);
  assert.equal(eco.TRAVEL_MARKET_SELL_MULT, 0.25);
  assert.equal(eco.MARKET_PROFILES.travel_market.buyMult, 2.5);
  assert.equal(eco.MARKET_PROFILES.travel_market.sellMult, 0.25);
  assert.equal(eco.quoteTravelBuy(10).totalPo, 25);
  assert.equal(eco.quoteTravelSell(100).totalPo, 25);
});

test("Todas as maestrias de todas as armas (incluindo armas da campanha) resolvem sem pendências", () => {
  const ctx = loadScripts(CORE_AND_DATA);
  const reg = ctx.GRIMORIO_REGRAS;
  const weapons = ctx.GRIMORIO_ARMAS.getAll();
  assert.ok(weapons.length > 50, "Catálogo de armas deve estar carregado");
  assert.equal(Object.keys(reg.MASTERIES_DB).length, 15);
  assert.ok(reg.resolveMastery("Vexar"), "Vexar deve resolver para Afligir");
  assert.equal(reg.resolveMastery("Vexar").id, "Afligir");

  const unresolved = [];
  for (const w of weapons) {
    if (!w.baseMastery) continue;
    if (!reg.resolveMastery(w.baseMastery)) {
      unresolved.push(`${w.name}: ${w.baseMastery}`);
    }
  }
  assert.deepEqual(unresolved, [], `Maestrias não resolvidas: ${unresolved.join(", ")}`);
});

test("Pré-requisitos rigorosos: Guerreiro Nv. 1 bloqueia Grimório, Companheiros, Títulos, Bancadas e Relíquias", () => {
  const ctx = loadScripts(CORE_AND_DATA);
  const prereq = ctx.LIVRO_ALMA_PREREQ;
  const warriorLvl1 = {
    id: "p_war1",
    character: {
      name: "Guerreiro Teste",
      classes: [{ id: "guerreiro", level: 1 }],
      toolProfs: [],
      feats: []
    },
    inventory: {
      items: [{ id: "i1", name: "Espada Longa", category: "arma", qty: 1 }]
    },
    spells: { known: [], prepared: [], innate: [] },
    companions: { list: [] },
    titles: { owned: [] }
  };

  const map1 = prereq.getProgressiveUnlockMap(warriorLvl1, { ignoreGmBypass: true });
  assert.equal(map1.grimorio, false);
  assert.equal(map1.companheiros, false);
  assert.equal(map1.titulos, false);
  assert.equal(map1.bancadas, false);
  assert.equal(map1.reliquias, false);
  assert.deepEqual(Array.from(map1.eligibleWorkbenches), []);

  // Adicionando proficiência + kit físico de Herbalismo desbloqueia APENAS Herbalismo
  warriorLvl1.character.toolProfs = ["kit_herbalismo"];
  warriorLvl1.inventory.items.push({ id: "i2", name: "Kit de Herbalismo", toolId: "kit_herbalismo", category: "ferramenta", qty: 1 });
  const mapHerb = prereq.getProgressiveUnlockMap(warriorLvl1, { ignoreGmBypass: true });
  assert.equal(mapHerb.bancadas, true);
  assert.deepEqual(Array.from(mapHerb.eligibleWorkbenches), ["herbalismo"]);
  assert.equal(mapHerb.reliquias, false);

  // Subindo para Nv. 4 desbloqueia Relíquias
  warriorLvl1.character.classes = [{ id: "guerreiro", level: 4 }];
  const mapLvl4 = prereq.getProgressiveUnlockMap(warriorLvl1, { ignoreGmBypass: true });
  assert.equal(mapLvl4.reliquias, true);
});

test("Códex Sistemas está atualizado sem textos obsoletos e não expõe percentuais do Mercado de Viagem", () => {
  const ctx = loadScripts(["data/codex/regras-adicionais.js"]);
  const chapters = ctx.LIVRO_ALMA_REGRAS_ADICIONAIS.CHAPTERS;
  const fullText = chapters.map((c) => `${c.title} ${c.summary} ${(c.rules || []).join(" ")}`).join("\n");

  assert.doesNotMatch(fullText, /±50%/, "Não deve mais mencionar ±50% no Mercado de Viagem");
  assert.doesNotMatch(fullText, /\+150%|25%|2,5×/, "Não deve expor percentuais de alteração do Mercado de Viagem aos jogadores");
  assert.doesNotMatch(fullText, /expiram em 24h/i, "Não deve mencionar sistema removido de validade/expiração");
  assert.doesNotMatch(fullText, /As 6 Bancadas/i, "Não deve mencionar 6 Bancadas");
  assert.doesNotMatch(fullText, /Oficina NPC v4\.3/i, "Não deve mencionar título legado v4.3");

  assert.match(fullText, /Mercado de Viagem/i, "Deve documentar o Mercado de Viagem");
  assert.match(fullText, /9 Bancadas/i, "Deve documentar as 9 Bancadas");
  assert.match(fullText, /Relógio Vivo/i, "Deve documentar o Relógio Vivo");
  assert.match(fullText, /Oficina Homebrew/i, "Deve documentar a Oficina Homebrew");
});

test("Formatação de moedas usa apenas moedas nativas (pc/pp/po) sem decimais de ouro", () => {
  const ctx = loadScripts(["js/core/store.js", "js/core/economy-engine.js"]);
  const eco = ctx.LIVRO_ALMA_ECONOMY;

  const cases = [
    [0.1, "1 pp"],
    [0.2, "2 pp"],
    [0.3, "3 pp"],
    [0.05, "5 pc"],
    [0.25, "2 pp e 5 pc"],
    [1.5, "1 po e 5 pp"],
    [2.75, "2 po, 7 pp e 5 pc"],
    [10, "10 po"]
  ];
  for (const [val, expected] of cases) {
    assert.equal(eco.formatPo(val), expected);
    assert.equal(eco.formatPoDecimal(val), expected);
    assert.doesNotMatch(eco.formatPo(val), /\d+[.,]\d+\s*po/);
  }

  // Erro de saldo insuficiente no Mercado de Viagem não deve vazar percentuais
  const prof = {
    id: "p_mkt",
    inventory: { currencies: { pl: 0, po: 1, pe: 0, pp: 0, pc: 0 }, items: [] }
  };
  const buyRes = eco.buyFromTravelMarket({ name: "Cestus", costPo: 10 }, 1, prof);
  assert.equal(buyRes.ok, false);
  assert.match(buyRes.reason, /25 po/);
  assert.doesNotMatch(buyRes.reason, /%|2,5×|Mercado de Viagem/i);
});

test("Crônica organiza seções em abas individuais sem colunas estreitas", () => {
  const src = fs.readFileSync("js/ui/cronica-diario.js", "utf8");
  assert.doesNotMatch(src, /two-col-layout/, "Crônica não deve usar .two-col-layout que causava estouro de botões");
  assert.match(src, /data-cr-tab="missoes"/);
  assert.match(src, /data-cr-tab="cartas"/);
  assert.match(src, /data-cr-tab="diario"/);
  assert.match(src, /data-cr-tab="timeline"/);
});

test("Bancadas rastreiam insumos no inventário antes de permitir preparo", () => {
  const ctx = loadScripts([...CORE_AND_DATA, "data/itens-magicos/pocoes-expandidas.js"]);
  const hubData = ctx.LIVRO_ALMA_BANCADAS;
  const venApi = ctx.LIVRO_ALMA_VENENOS;
  const cervApi = ctx.LIVRO_ALMA_CERVEJEIRO;
  const alqApi = ctx.LIVRO_ALMA_ALQUIMIA;

  const prof = {
    id: "p_craft",
    character: {
      name: "Artífice Teste",
      classes: [{ id: "artifice", level: 5 }],
      toolProfs: ["kit_herbalismo", "kit_venenos", "suprimentos_alquimista", "suprimentos_cervejeiro"],
      feats: []
    },
    inventory: {
      currencies: { pl: 0, po: 0, pe: 0, pp: 0, pc: 0 },
      herbs: { verde: 0, vermelho: 0, azul: 0, amarelo: 0, roxo: 0, branco: 0, preto: 0, marrom: 0 },
      brewerPantry: {},
      items: [
        { id: "t1", name: "Kit de Herbalismo", toolId: "kit_herbalismo", category: "tool", qty: 1 },
        { id: "t2", name: "Kit de Venenos", toolId: "kit_venenos", category: "tool", qty: 1 },
        { id: "t3", name: "Suprimentos de Alquimista", toolId: "suprimentos_alquimista", category: "tool", qty: 1 },
        { id: "t4", name: "Suprimentos de Cervejeiro", toolId: "suprimentos_cervejeiro", category: "tool", qty: 1 }
      ]
    },
    recipes: { herbalismo: [], venenos: [], pocoes: [], cervejeiro: [] }
  };

  // Sem ramos/ingredientes: todas as verificações de estoque devem retornar ok=false
  const herbRecipe = ctx.LIVRO_ALMA_HERBALISMO.HERB_RECIPES[0];
  assert.equal(hubData.checkHerbStockForRecipe(prof.inventory.herbs, herbRecipe.ingredients, prof).ok, false);

  const poison = venApi.LIST[0];
  assert.equal(venApi.canCraftPoison(poison.id, prof).ok, false);

  const drink = cervApi.LIST[0];
  assert.equal(cervApi.canBrewDrink(drink.id, prof).ok, false);

  const potion = alqApi.getAlquimiaPotions()[0];
  assert.equal(alqApi.canCraftPotion(potion.id, prof).ok, false);

  // Adicionando os ramos exatos da receita herbal, passa a retornar ok=true
  Object.keys(herbRecipe.ingredients).forEach((color) => {
    prof.inventory.herbs[color] = herbRecipe.ingredients[color];
  });
  assert.equal(hubData.checkHerbStockForRecipe(prof.inventory.herbs, herbRecipe.ingredients, prof).ok, true);
});

test("Fontes de Materiais de todas as bancadas e Orbes estão presentes e integráveis", () => {
  const ctx = loadScripts(CORE_AND_DATA);
  assert.ok(ctx.GRIMORIO_MATERIAIS.LIST.length >= 60, "Materiais de Forja carregados");
  assert.equal(ctx.LIVRO_ALMA_ECONOMY.ORB_ORDER.length, 5, "5 raridades de Orbe");
  assert.equal(ctx.LIVRO_ALMA_ECONOMY.ORB_CATEGORY_ORDER.length, 13, "13 categorias de Orbe");
  assert.ok(ctx.LIVRO_ALMA_HERBALISMO.HERB_BRANCHES.length >= 8, "Ramos Herbais carregados");
  assert.ok(ctx.LIVRO_ALMA_VENENOS.SPECIAL_INGREDIENTS.length >= 50, "Ingredientes de Venenos carregados");
  assert.equal(ctx.GRIMORIO_REGRAS.GUNPOWDER_DB.length, 11, "11 Pólvoras de Armas de Fogo");
  assert.ok(ctx.LIVRO_ALMA_BOMBAS.BOMB_POWDERS.length >= 11, "Pólvoras de Bombas carregadas");
  assert.equal(ctx.LIVRO_ALMA_COZINHA.METAMAGIC_SPICES.length, 11, "11 Temperos Metamágicos");
  assert.equal(ctx.LIVRO_ALMA_CERVEJEIRO.PANTRY_LIST.length, 24, "24 Insumos do Cervejeiro");
  const extracao = ctx.LIVRO_ALMA_ITENS_MUNDANOS.getAll().filter((x) => x.group === "Material de Extração");
  assert.ok(extracao.length >= 50, "Materiais de Extração da Campanha carregados");
});

test("Filtros do Hub do Mestre (Bestiário, Itens, Geradores e Títulos) usam barras adaptativas limpas", () => {
  const bestSrc = fs.readFileSync("js/ui/mestre/mestre-bestiario.js", "utf8");
  const itensSrc = fs.readFileSync("js/ui/mestre/mestre-itens.js", "utf8");
  const genSrc = fs.readFileSync("js/ui/mestre/mestre-geradores.js", "utf8");
  const hubSrc = fs.readFileSync("js/ui/mestre-hub.js", "utf8");
  const cssSrc = fs.readFileSync("css/layout-reorg-v9.css", "utf8");

  assert.match(bestSrc, /la-gm-filter-stack/);
  assert.match(bestSrc, /la-gm-filter-selects/);
  assert.match(bestSrc, /la-gm-filter-toggles/);

  assert.match(itensSrc, /la-gm-filter-stack/);
  assert.match(itensSrc, /la-gm-filter-selects/);
  assert.match(itensSrc, /la-gm-filter-toggles/);
  assert.doesNotMatch(itensSrc, /\(50 Bebidas\)|\(65\)|\(68\)/, "Categorias de Itens não devem ter contagens entre parênteses");

  assert.match(genSrc, /la-gm-seg-row/);
  assert.doesNotMatch(genSrc, /segmented wrap/, "Geradores não devem usar segmented wrap quebrado");
  assert.doesNotMatch(genSrc, /\(d100\)/, "Abas de Geradores não devem exibir (d100)");

  assert.match(hubSrc, /la-gm-tier-strip/);
  assert.match(hubSrc, /la-gm-filter-selects/);
  assert.match(hubSrc, /btn-gm-tit-reset/);

  assert.match(cssSrc, /\.la-gm-filter-stack/);
  assert.match(cssSrc, /\.la-gm-filter-selects/);
  assert.match(cssSrc, /\.la-gm-filter-toggles/);
  assert.match(cssSrc, /\.la-gm-seg-row/);
  assert.match(cssSrc, /\.la-gm-tier-strip/);
});

