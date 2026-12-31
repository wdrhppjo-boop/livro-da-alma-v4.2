import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const rolls = require('../js/core/sheet-rolls-engine.js');
const clock = require('../js/core/clock-deadlines-engine.js');
const sealed = require('../js/core/sealed-letters-engine.js');
const homebrew = require('../js/core/homebrew-engine.js');

/* ============================================================================
   1. SMART 1-CLICK SHEET ROLLS, SPELL ROLLABILITY & SMART CONDITIONS
   ============================================================================ */
test('computeConcentrationDC enforces minimum DC 10 and floor(damage / 2)', () => {
  assert.equal(rolls.computeConcentrationDC(0), 10);
  assert.equal(rolls.computeConcentrationDC(8), 10);
  assert.equal(rolls.computeConcentrationDC(20), 10);
  assert.equal(rolls.computeConcentrationDC(22), 11);
  assert.equal(rolls.computeConcentrationDC(45), 22);
});

test('evaluateSmartConditions detects disadvantage, advantage, cancellation, auto-fail, exhaustion & War Caster', () => {
  const poisonedProf = { character: { conditions: ['Envenenado'], exhaustion: 0 } };
  const evPoison = rolls.evaluateSmartConditions(poisonedProf, { kind: 'attack' });
  assert.equal(evPoison.suggestedMode, 'dis');
  assert.equal(evPoison.exhaustionPenalty, 0);

  const invisibleProf = { character: { conditions: ['Invisível'], exhaustion: 0 } };
  const evInv = rolls.evaluateSmartConditions(invisibleProf, { kind: 'attack' });
  assert.equal(evInv.suggestedMode, 'adv');

  const bothProf = { character: { conditions: ['Envenenado', 'Invisível'], exhaustion: 0 } };
  const evBoth = rolls.evaluateSmartConditions(bothProf, { kind: 'attack' });
  assert.equal(evBoth.suggestedMode, 'normal');

  const paralyzedProf = { character: { conditions: ['Paralisado'], exhaustion: 2 } };
  const evDexSave = rolls.evaluateSmartConditions(paralyzedProf, { kind: 'save', attr: 'DES' });
  assert.equal(evDexSave.autoFail, true);
  assert.equal(evDexSave.incapacitated, true);
  assert.equal(evDexSave.exhaustionPenalty, -4);

  const warCasterProf = { character: { conditions: [], feats: ['Conjurador de Guerra'], exhaustion: 0 } };
  const evConc = rolls.evaluateSmartConditions(warCasterProf, { kind: 'concentration', attr: 'CON' });
  assert.equal(evConc.suggestedMode, 'adv');
});

test('extractDiceExpressions finds unique dice formulas in spell/ability text', () => {
  const found = rolls.extractDiceExpressions('Causa 3d6 de dano flamejante e + 1d4+2 extra (ou 3d6 em área).');
  assert.deepEqual(found, ['3d6', '1d4+2']);
});

test('scaleCantripFormula scales cantrip dice at character levels 5, 11, and 17', () => {
  assert.equal(rolls.scaleCantripFormula('1d8', 1), '1d8');
  assert.equal(rolls.scaleCantripFormula('1d8', 5), '2d8');
  assert.equal(rolls.scaleCantripFormula('1d8', 11), '3d8');
  assert.equal(rolls.scaleCantripFormula('1d8', 17), '4d8');
  assert.equal(rolls.scaleCantripFormula('1d10+3', 11), '3d10+3');
});

test('analyzeSpellRollability hides roll buttons on non-rolling utility/buff spells and smartly classifies attack/damage/healing spells', () => {
  // Utility / buff / control spells without roll
  const consertar = {
    n: 'Consertar', l: 0, s: 'Transmutação',
    desc: 'Repara uma única quebra ou rasgo em um objeto tocado de até 30 cm.'
  };
  assert.equal(rolls.analyzeSpellRollability(consertar, { spellAtk: 5, spellMod: 3, charLevel: 5 }).isRollable, false);

  const escudoDaFe = {
    n: 'Escudo da Fé', l: 1, s: 'Abjuração',
    desc: 'Um campo cintilante envolve uma criatura, concedendo +2 na CA enquanto durar.'
  };
  assert.equal(rolls.analyzeSpellRollability(escudoDaFe, { spellAtk: 5, spellMod: 3, charLevel: 5 }).isRollable, false);

  const amizade = {
    n: 'Amizade', l: 0, s: 'Encantamento', save: 'SAB',
    desc: 'Você emana aura amigável; o alvo realiza um TR de SAB ou fica Enfeitiçado.'
  };
  assert.equal(rolls.analyzeSpellRollability(amizade, { spellAtk: 5, spellMod: 3, charLevel: 5 }).isRollable, false);

  const bordaoMistico = {
    n: 'Bordão Místico', l: 0, s: 'Transmutação',
    desc: 'Imbui seu bordão para usar seu atributo de conjuração e o dado de dano da arma passa a ser 1d8 (1d10 no Nível 5).'
  };
  assert.equal(rolls.analyzeSpellRollability(bordaoMistico, { spellAtk: 5, spellMod: 3, charLevel: 5 }).isRollable, false);

  // Attack + damage cantrip with scaling
  const raioDeFogo = {
    n: 'Raio de Fogo', l: 0, s: 'Evocação', atk: 'distancia', dmg: '1d10', dmgType: 'fogo',
    desc: 'Ataque mágico à distância causando 1d10 de dano de fogo. Escala nos níveis 5, 11 e 17.'
  };
  const rRaio = rolls.analyzeSpellRollability(raioDeFogo, { spellAtk: 6, spellMod: 4, charLevel: 5 });
  assert.equal(rRaio.isRollable, true);
  assert.equal(rRaio.primaryKind, 'spell_attack');
  assert.equal(rRaio.damageExpr, '2d10');
  assert.equal(rRaio.buttonLabel, 'Atq +6');

  // Save + damage spell (damage-only roll button)
  const bolaDeFogo = {
    n: 'Bola de Fogo', l: 3, s: 'Evocação', save: 'DES', dmg: '8d6', dmgType: 'fogo',
    desc: 'Explosão flamejante de 8d6 de dano de fogo (TR de DES para metade).'
  };
  const rBola = rolls.analyzeSpellRollability(bolaDeFogo, { spellAtk: 7, spellMod: 4, charLevel: 5 });
  assert.equal(rBola.isRollable, true);
  assert.equal(rBola.primaryKind, 'spell_damage');
  assert.equal(rBola.damageExpr, '8d6');
  assert.equal(rBola.buttonLabel, 'Dano 8d6');

  // Healing spell automatically appends casting modifier
  const curarFerimentos = {
    n: 'Curar Ferimentos', l: 1, s: 'Abjuração', heal: '2d8',
    desc: 'Uma criatura tocada recupera 2d8 + seu modificador de conjuração PV.'
  };
  const rCura = rolls.analyzeSpellRollability(curarFerimentos, { spellAtk: 6, spellMod: 4, charLevel: 3 });
  assert.equal(rCura.isRollable, true);
  assert.equal(rCura.primaryKind, 'spell_heal');
  assert.equal(rCura.healExpr, '2d8+4');
  assert.equal(rCura.buttonLabel, 'Cura 2d8+4');
});

test('analyzeFeatureRollability detects rollable features vs passive features', () => {
  const passive = { name: 'Sentido do Perigo', desc: 'Você tem vantagem em salvaguardas de Destreza contra efeitos que possa ver.' };
  assert.equal(rolls.analyzeFeatureRollability(passive).isRollable, false);

  const active = { name: 'Ataque Furtivo', desc: 'Adiciona 3d6 de dano extra ao acertar com vantagem.' };
  const rActive = rolls.analyzeFeatureRollability(active);
  assert.equal(rActive.isRollable, true);
  assert.equal(rActive.primaryFormula, '3d6');
});

/* ============================================================================
   2. LIVING ANTIQUE CLOCK (PURE CLOCK — EXPIRY SYSTEM REMOVED)
   ============================================================================ */
test('clock time conversion, decomposition and campaign time work accurately without expiry logic', () => {
  assert.equal(clock.convertToMinutes(30, 'min'), 30);
  assert.equal(clock.convertToMinutes(2, 'hour'), 120);
  assert.equal(clock.convertToMinutes(3, 'day'), 4320);
  assert.equal(clock.convertToMinutes(1, 'week'), 10080);
  assert.equal(clock.convertToMinutes(1, 'month'), 43200);

  const d1 = clock.decomposeMinutes(480); // Day 1, 08:00
  assert.equal(d1.day, 1);
  assert.equal(d1.timeStr, '08:00');
  assert.equal(d1.timeLabel, '08:00');
  assert.equal(d1.dayPart, 'Manhã');
  assert.equal(d1.periodLabel, 'Manhã');

  const d2 = clock.decomposeMinutes(1440 + 1260); // Day 2, 21:00
  assert.equal(d2.day, 2);
  assert.equal(d2.timeStr, '21:00');
  assert.equal(d2.dayPart, 'Noite');

  assert.equal(clock.formatDurationLabel(45), '45 min');
  assert.equal(clock.formatDurationLabel(150), '2h 30min');
  assert.equal(clock.formatDurationLabel(1440), '1 dia(s)');

  // Expiry/Deadlines system must be completely removed
  assert.equal(clock.evaluateDeadlines, undefined);
  assert.equal(clock.isDeadlinesEnabled, undefined);
  assert.equal(clock.showDeadlineAlertsBanner, undefined);
});

/* ============================================================================
   3. SEALED LETTERS & TREASURE DELIVERY
   ============================================================================ */
test('sealed letter delivery and treasure claiming transfers coins, items, title & archives document once', () => {
  const prof = {
    id: 'prof_1',
    character: { name: 'Aelion' },
    inventory: { currencies: { pl: 0, po: 10, pe: 0, pp: 0, pc: 0 }, items: [] },
    titles: [],
    chronicle: { documents: [] },
    sealedLetters: []
  };

  const payload = sealed.createSealedLetterPayload({
    id: 'seal_test_1',
    title: 'Mandado Real',
    sender: 'Chanceler Vance',
    body: 'Apresente-se na torre ao crepúsculo.',
    sealColor: 'gold',
    sealMotif: 'crown',
    coins: { po: 50, pp: 12 },
    items: [{ name: 'Chave de Prata', qty: 1, desc: 'Abre o cofre norte' }],
    titleGrant: { name: 'Emissário da Coroa' },
    createdDay: 3
  });

  const deliv = sealed.deliverLetterToProfile(payload, prof, null);
  assert.equal(deliv.ok, true);
  assert.equal(deliv.duplicate, false);
  assert.equal(sealed.getUnreadCount(prof), 1);

  const dup = sealed.deliverLetterToProfile(payload, prof, null);
  assert.equal(dup.duplicate, true);
  assert.equal(prof.sealedLetters.length, 1);

  const claim = sealed.claimLetterTreasures(deliv.letter, prof, null, null);
  assert.equal(claim.ok, true);
  assert.equal(prof.inventory.currencies.po, 60);
  assert.equal(prof.inventory.currencies.pp, 12);
  assert.equal(prof.inventory.items.length, 1);
  assert.equal(prof.inventory.items[0].name, 'Chave de Prata');
  assert.equal(prof.titles.length, 1);
  assert.equal(prof.titles[0].name, 'Emissário da Coroa');
  assert.equal(prof.chronicle.documents.length, 1);
  assert.equal(prof.chronicle.documents[0].title, 'Mandado Real');
  assert.equal(sealed.getUnreadCount(prof), 0);

  const claim2 = sealed.claimLetterTreasures(deliv.letter, prof, null, null);
  assert.equal(claim2.ok, false);
  assert.equal(claim2.alreadyClaimed, true);
  assert.equal(prof.inventory.currencies.po, 60);
});

/* ============================================================================
   4. HOMEBREW WORKSHOP CRUD & PACK EXPORT/IMPORT
   ============================================================================ */
test('homebrew workshop supports CRUD and pack export/import across spells, feats, items and subclasses', () => {
  const camp = {};

  const sp = homebrew.upsertEntry('spells', {
    n: 'Lança de Obsidiana',
    c: 2,
    s: 'Evocação',
    dmg: '3d8',
    dmgType: 'perfurante',
    atk: true,
    cl: 'Mago, Feiticeiro',
    d: 'Dispara uma lança cristalina.'
  }, camp, null);
  assert.equal(sp.ok, true);
  assert.equal(sp.entry.l, 2);
  assert.equal(sp.entry.c, 2);
  assert.equal(sp.entry.desc, 'Dispara uma lança cristalina.');

  const ft = homebrew.upsertEntry('feats', {
    name: 'Mão Firme do Relojoeiro',
    category: 'geral',
    summary: 'Precisão mecânica sob pressão.',
    benefits: '+1 em Destreza\nVantagem ao desarmar armadilhas'
  }, camp, null);
  assert.equal(ft.ok, true);
  assert.equal(ft.entry.benefits.length, 2);

  const it = homebrew.upsertEntry('items', {
    name: 'Sabre de Latão',
    category: 'weapon',
    damage: '1d8',
    damageType: 'cortante',
    valuePo: 150
  }, camp, null);
  assert.equal(it.ok, true);

  const sub = homebrew.upsertEntry('subclasses', {
    name: 'Ordem da Ampulheta',
    classId: 'mago',
    summary: 'Manipula o fluxo do tempo.',
    featuresText: '3: Dobra Temporal — Ganhe +2 na Iniciativa.\n6: Eco do Minuto — Repita uma jogada.'
  }, camp, null);
  assert.equal(sub.ok, true);
  assert.equal(sub.entry.featuresByLevel['3'][0].name, 'Dobra Temporal');
  assert.equal(sub.entry.featuresByLevel['6'][0].name, 'Eco do Minuto');

  const pack = homebrew.exportHomebrewPack(camp);
  assert.equal(pack.format, 'LIVRO_ALMA_HOMEBREW_PACK');
  assert.equal(pack.spells.length, 1);
  assert.equal(pack.feats.length, 1);
  assert.equal(pack.items.length, 1);
  assert.equal(pack.subclasses.length, 1);

  const targetCamp = {};
  const imp = homebrew.importHomebrewPack(pack, targetCamp, null);
  assert.equal(imp.ok, true);
  assert.equal(imp.imported, 4);
  assert.equal(targetCamp.homebrew.spells[0].n, 'Lança de Obsidiana');

  const deleted = homebrew.deleteEntry('spells', sp.entry.id, camp, null);
  assert.equal(deleted, true);
  assert.equal(camp.homebrew.spells.length, 0);
});

/* ============================================================================
   5. GOOGLE DRIVE BRIDGE — GITHUB PAGES SUBPATH CONFIG RESOLUTION
   ============================================================================ */
test('firebase-drive-bridge resolves firebase-applet-config.json relative to GitHub Pages subpaths', async () => {
  const fs = await import('node:fs');
  const path = await import('node:path');
  const bridgeSrc = fs.readFileSync(path.resolve('js/core/firebase-drive-bridge.mjs'), 'utf8');
  const cfgRaw = fs.readFileSync(path.resolve('firebase-applet-config.json'), 'utf8');
  const cfg = JSON.parse(cfgRaw);

  assert.ok(cfg.apiKey && cfg.authDomain && cfg.projectId, 'firebase-applet-config.json must have apiKey, authDomain and projectId');
  assert.ok(bridgeSrc.includes('new URL("../../firebase-applet-config.json", moduleUrl)'), 'bridge must resolve config relative to module URL');
  assert.ok(bridgeSrc.includes('initPromise = null;'), 'bridge must reset initPromise on failure so retries work');

  // Extract and execute resolveConfigCandidates purely
  const fnMatch = bridgeSrc.match(/function resolveConfigCandidates\([\s\S]*?\n\}/);
  assert.ok(fnMatch, 'resolveConfigCandidates helper must exist');
  const resolveConfigCandidates = new Function(`${fnMatch[0]}; return resolveConfigCandidates;`)();

  const ghPages = resolveConfigCandidates(
    'https://wellington.github.io/livro-da-alma/js/core/firebase-drive-bridge.mjs?v=8.13.1',
    'https://wellington.github.io/livro-da-alma/'
  );
  assert.equal(ghPages[0], 'https://wellington.github.io/livro-da-alma/firebase-applet-config.json');

  const localhost = resolveConfigCandidates(
    'http://localhost:3000/js/core/firebase-drive-bridge.mjs?v=8.13.1',
    'http://localhost:3000/'
  );
  assert.equal(localhost[0], 'http://localhost:3000/firebase-applet-config.json');
});
