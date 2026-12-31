import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

function loadPrereqEnvironment(opts = {}) {
  const root = process.cwd();
  let gmUnlocked = Boolean(opts.gmUnlocked);
  const ctx = {
    console,
    setTimeout,
    clearTimeout,
    LIVRO_ALMA_STORE: {
      isGmUnlocked: () => gmUnlocked,
      setGmUnlocked: (v) => { gmUnlocked = Boolean(v); },
      getActiveProfile: () => null,
      getProfileTotalLevel: (p) => {
        const list = (p && p.character && Array.isArray(p.character.classes)) ? p.character.classes : [];
        return Math.max(1, list.reduce((acc, c) => acc + (parseInt(c && c.level, 10) || 0), 0));
      },
      getAwakenedItemsSummary: () => ({ countAwakened: 0, grau2PlusIds: [] }),
      isItemInDroppedContainer: () => false,
      on: () => {}
    }
  };
  ctx.window = ctx;
  ctx.globalThis = ctx;
  vm.createContext(ctx);

  const runFile = (relPath) => {
    const abs = path.join(root, relPath);
    vm.runInContext(fs.readFileSync(abs, 'utf8'), ctx, { filename: relPath });
  };

  // Load real classes registry + all class definitions
  runFile('data/classes/registro-classes.js');
  for (const f of fs.readdirSync(path.join(root, 'data/classes')).filter((x) => x.endsWith('.js') && x !== 'registro-classes.js').sort()) {
    runFile(path.join('data/classes', f));
  }

  // Load real species registry + all species definitions
  runFile('data/especies/registro-especies.js');
  for (const f of fs.readdirSync(path.join(root, 'data/especies')).filter((x) => x.endsWith('.js') && x !== 'registro-especies.js').sort()) {
    runFile(path.join('data/especies', f));
  }

  // Load real feats registry + all feat definitions
  runFile('data/talentos/registro-talentos.js');
  for (const f of fs.readdirSync(path.join(root, 'data/talentos')).filter((x) => x.endsWith('.js') && x !== 'registro-talentos.js').sort()) {
    runFile(path.join('data/talentos', f));
  }

  // Load real prereq engine
  runFile('js/core/prereq-engine.js');
  return ctx.LIVRO_ALMA_PREREQ;
}

function makeProfile(overrides = {}) {
  return {
    id: 'test-hero',
    character: Object.assign({
      name: 'Aldric',
      speciesId: 'humano',
      subraceId: '',
      classes: [{ classId: 'guerreiro', level: 1, subclass: '' }],
      feats: [],
      toolProfs: [],
      infusions: [],
      gmOverrides: {}
    }, overrides.character || {}),
    spells: Object.assign({
      manualCaster: false,
      cantripIds: [],
      preparedIds: [],
      spellbookIds: [],
      extraAlwaysPrepared: [],
      invocationIds: [],
      byClass: {}
    }, overrides.spells || {}),
    inventory: Object.assign({ items: [] }, overrides.inventory || {}),
    companions: overrides.companions || [],
    titles: overrides.titles || []
  };
}

const prereq = loadPrereqEnvironment();

test('Level 1 Human Fighter without spells, mounts, or titles keeps Grimoire, Companions, and Titles locked', () => {
  const hero = makeProfile();
  const map = prereq.getProgressiveUnlockMap(hero);
  assert.equal(map.grimorio, false);
  assert.equal(map.companheiros, false);
  assert.equal(map.titulos, false);
});

test('Species innate spellcasting respects level and subrace gates accurately', () => {
  // Aarakocra and Duergar only gain innate spells at Level 3
  assert.equal(prereq.hasSpellcastingAccess(makeProfile({ character: { speciesId: 'aarakocra', classes: [{ classId: 'guerreiro', level: 1 }] } })), false);
  assert.equal(prereq.hasSpellcastingAccess(makeProfile({ character: { speciesId: 'aarakocra', classes: [{ classId: 'guerreiro', level: 3 }] } })), true);
  assert.equal(prereq.hasSpellcastingAccess(makeProfile({ character: { speciesId: 'duergar', classes: [{ classId: 'barbaro', level: 2 }] } })), false);
  assert.equal(prereq.hasSpellcastingAccess(makeProfile({ character: { speciesId: 'duergar', classes: [{ classId: 'barbaro', level: 3 }] } })), true);

  // Kobold: Astúcia has no innate spells, Feitiçaria Dracônica has 1 cantrip at Level 1
  assert.equal(prereq.hasSpellcastingAccess(makeProfile({ character: { speciesId: 'kobold', subraceId: 'astucia' } })), false);
  assert.equal(prereq.hasSpellcastingAccess(makeProfile({ character: { speciesId: 'kobold', subraceId: 'feiticaria_draconica' } })), true);

  // Tiefling has innate cantrip at Level 1
  assert.equal(prereq.hasSpellcastingAccess(makeProfile({ character: { speciesId: 'tiefling', subraceId: 'infernal' } })), true);
});

test('Spellcasting feats and casting subclasses unlock Grimoire without false positives', () => {
  // Atirador Mágico / Atirador de Magias does NOT grant spellcasting
  assert.equal(prereq.hasSpellcastingAccess(makeProfile({ character: { feats: ['atirador_magico', 'atirador_de_magias'] } })), false);

  // Real spell-granting feats DO unlock Grimoire
  for (const featId of ['iniciado_em_magia', 'aprendiz_de_magia', 'ritualista', 'tocado_pelas_fadas', 'tocado_pelas_sombras', 'telecinetico', 'telepatico']) {
    assert.equal(
      prereq.hasSpellcastingAccess(makeProfile({ character: { feats: [featId] } })),
      true,
      `Expected feat ${featId} to unlock Grimoire`
    );
  }

  // Non-casting subclasses stay locked; casting subclasses at Level 3+ unlock
  assert.equal(prereq.hasSpellcastingAccess(makeProfile({ character: { classes: [{ classId: 'guerreiro', level: 3, subclass: 'Campeão' }] } })), false);
  assert.equal(prereq.hasSpellcastingAccess(makeProfile({ character: { classes: [{ classId: 'guerreiro', level: 3, subclass: 'Cavaleiro Arcano' }] } })), true);
  assert.equal(prereq.hasSpellcastingAccess(makeProfile({ character: { classes: [{ classId: 'ladino', level: 3, subclass: 'Assassino' }] } })), false);
  assert.equal(prereq.hasSpellcastingAccess(makeProfile({ character: { classes: [{ classId: 'ladino', level: 3, subclass: 'Trapaceiro Arcano' }] } })), true);
  assert.equal(prereq.hasSpellcastingAccess(makeProfile({ character: { classes: [{ classId: 'monge', level: 3, subclass: 'Guerreiro das Sombras' }] } })), true);
});

test('Wizard does not unlock Companions automatically until learning a familiar or summon spell', () => {
  const wizardNoFamiliar = makeProfile({
    character: { classes: [{ classId: 'mago', level: 1, subclass: '' }] },
    spells: { preparedIds: ['Mísseis Mágicos', 'Escudo Arcano'] }
  });
  const map1 = prereq.getProgressiveUnlockMap(wizardNoFamiliar);
  assert.equal(map1.grimorio, true);
  assert.equal(map1.companheiros, false);

  const wizardWithFamiliar = makeProfile({
    character: { classes: [{ classId: 'mago', level: 1, subclass: '' }] },
    spells: { spellbookIds: ['Encontrar Familiar'] }
  });
  const map2 = prereq.getProgressiveUnlockMap(wizardWithFamiliar);
  assert.equal(map2.companheiros, true);
});

test('Mount tack/services/vehicles do NOT unlock Companions, while buying an actual mount DOES', () => {
  const fighterWithTack = makeProfile({
    inventory: {
      items: [
        { id: 'mt_sela_montaria', name: 'Sela de Montaria + Freio', category: 'equip', subCategory: 'Arreio', qty: 1 },
        { id: 'mt_barda', name: 'Armadura de Montaria (Barda)', category: 'equip', subCategory: 'Arreio', qty: 1 },
        { id: 'sv_estabulo', name: 'Estábulo & Forragem (1 dia)', category: 'service', subCategory: 'Serviço', qty: 1 },
        { id: 'vh_carruagem', name: 'Carruagem Fechada', category: 'vehicle', subCategory: 'Veículo', qty: 1 }
      ]
    }
  });
  assert.equal(prereq.hasMountInInventory(fighterWithTack), false);
  assert.equal(prereq.getProgressiveUnlockMap(fighterWithTack).companheiros, false);

  const fighterWithHorse = makeProfile({
    inventory: {
      items: [
        { id: 'mt_cavalo_montaria', name: 'Cavalo de Montaria', category: 'gear', subCategory: 'Montaria', qty: 1 }
      ]
    }
  });
  assert.equal(prereq.hasMountInInventory(fighterWithHorse), true);
  assert.equal(prereq.getProgressiveUnlockMap(fighterWithHorse).companheiros, true);

  // Camel & Mastiff also recognized
  assert.equal(prereq.hasMountInInventory(makeProfile({ inventory: { items: [{ id: 'mt_camelo', name: 'Camelo', qty: 1 }] } })), true);
  assert.equal(prereq.hasMountInInventory(makeProfile({ inventory: { items: [{ id: 'mt_mastim', name: 'Mastim de Guarda', qty: 1 }] } })), true);

  // Common mount creature cards stay hidden until the player actually owns a mount
  const horseCreature = { id: 'cavalo_montaria', name: 'Cavalo de Montaria', playerTags: ['mount_common'] };
  assert.equal(prereq.isCreatureVisibleToPlayer(horseCreature, fighterWithTack), false);
  assert.equal(prereq.isCreatureVisibleToPlayer(horseCreature, fighterWithHorse), true);
});

test('Subclass and spell-based companion rules avoid false positives for Artificer, Ranger, Druid, Warlock, and non-creature spells', () => {
  // Artificer Alchemist Lv.3 -> false; Battle Smith Lv.3 -> true
  assert.equal(prereq.getProgressiveUnlockMap(makeProfile({ character: { classes: [{ classId: 'artifice', level: 3, subclass: 'Alquimista' }] } })).companheiros, false);
  assert.equal(prereq.getProgressiveUnlockMap(makeProfile({ character: { classes: [{ classId: 'artifice', level: 3, subclass: 'Ferreiro de Batalha' }] } })).companheiros, true);

  // Ranger Hunter Lv.3 -> false; Beast Master Lv.3 -> true
  assert.equal(prereq.getProgressiveUnlockMap(makeProfile({ character: { classes: [{ classId: 'patrulheiro', level: 3, subclass: 'Caçador' }] } })).companheiros, false);
  assert.equal(prereq.getProgressiveUnlockMap(makeProfile({ character: { classes: [{ classId: 'patrulheiro', level: 3, subclass: 'Mestre das Feras' }] } })).companheiros, true);

  // Druid Lv.1 -> false; Druid Lv.2 (Wild Shape & Wild Companion) -> true
  assert.equal(prereq.getProgressiveUnlockMap(makeProfile({ character: { classes: [{ classId: 'druida', level: 1, subclass: '' }] } })).companheiros, false);
  assert.equal(prereq.getProgressiveUnlockMap(makeProfile({ character: { classes: [{ classId: 'druida', level: 2, subclass: '' }] } })).companheiros, true);

  // Warlock without Pact of the Chain -> false; with Pact of the Chain -> true
  assert.equal(prereq.getProgressiveUnlockMap(makeProfile({ character: { classes: [{ classId: 'bruxo', level: 1 }] } })).companheiros, false);
  assert.equal(prereq.getProgressiveUnlockMap(makeProfile({ character: { classes: [{ classId: 'bruxo', level: 1 }] }, spells: { invocationIds: ['Pacto da Corrente'] } })).companheiros, true);

  // Non-creature spells containing "Conjurar" / "Invocar" do NOT trigger Companions
  assert.equal(prereq.isCreatureSummonSpellName('Conjurar Saraivada'), false);
  assert.equal(prereq.isCreatureSummonSpellName('Conjurar Rajada'), false);
  assert.equal(prereq.isCreatureSummonSpellName('Invocar Relâmpagos'), false);
  assert.equal(prereq.isCreatureSummonSpellName('Conjurar Alimentos e Água'), false);

  // Real creature-summoning spells DO trigger Companions
  assert.equal(prereq.isCreatureSummonSpellName('Invocar Besta'), true);
  assert.equal(prereq.isCreatureSummonSpellName('Conjurar Animais'), true);
  assert.equal(prereq.isCreatureSummonSpellName('Encontrar Familiar'), true);
  assert.equal(prereq.isCreatureSummonSpellName('Animar Mortos'), true);
});

test('Titles tab unlocks ONLY when the character has at least one active (non-revoked) Title', () => {
  assert.equal(prereq.getProgressiveUnlockMap(makeProfile({ titles: [] })).titulos, false);
  assert.equal(prereq.getProgressiveUnlockMap(makeProfile({ titles: [{ id: 't1', name: 'Caçador de Sombras', revoked: true }] })).titulos, false);
  assert.equal(prereq.getProgressiveUnlockMap(makeProfile({ titles: [{ id: 't1', name: 'Caçador de Sombras', revoked: false }] })).titulos, true);
});

test('Modo Mestre unlocked keeps GM Hub active without force-unlocking Grimoire, Companions, Titles, or Arsenal for a Level 1 Minotauro Fighter', () => {
  const gmPrereq = loadPrereqEnvironment({ gmUnlocked: true });
  const minotauroFighter = makeProfile({
    character: {
      name: 'teste 2',
      speciesId: 'minotauro',
      subraceId: '',
      backgroundId: 'cavaleiro_errante',
      classes: [{ classId: 'guerreiro', level: 1, subclass: '' }],
      feats: ['coracao_inabalavel']
    },
    inventory: {
      items: [
        { name: 'Lança', weaponId: 'lanca', category: 'equip', qty: 1 },
        { name: 'Estandarte & Brasão Pessoal', category: 'quest', qty: 1 },
        { name: 'Traje Fino', category: 'quest', qty: 1 },
        { name: 'Óleo de Linhaça Fervido', category: 'consumable', qty: 5 }
      ]
    }
  });
  const map = gmPrereq.getProgressiveUnlockMap(minotauroFighter);
  assert.equal(map.mestre, true);
  assert.equal(map.grimorio, false);
  assert.equal(map.companheiros, false);
  assert.equal(map.titulos, false);
  assert.equal(map.arsenal, false);
  assert.equal(map.bancadas, false);
  assert.equal(map.reliquias, false);

  // Explicit per-character GM override STILL works when granted intentionally
  minotauroFighter.character.gmOverrides['tab:grimorio'] = { ruleId: 'tab:grimorio' };
  assert.equal(gmPrereq.getProgressiveUnlockMap(minotauroFighter).grimorio, true);
});
