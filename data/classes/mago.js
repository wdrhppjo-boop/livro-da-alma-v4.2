/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 3, ENTREGA 39: CLASSE — MAGO (PHB 2024)
   Arquivo: data/classes/mago.js
   Dependência: data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_CLASSES || typeof global.LIVRO_ALMA_CLASSES.registerClass !== "function") {
    console.error("LIVRO_ALMA_CLASSES não encontrado. Carregue registro-classes.js antes de mago.js.");
    return;
  }

  global.LIVRO_ALMA_CLASSES.registerClass({
    id: "mago",
    name: "Mago",
    source: "PHB 2024",
    hitDie: 6,
    primaryAttrs: ["INT", "CON"],
    saves: ["INT", "SAB"],
    multiclassPrereq: { allOf: ["INT"], min: 13 },
    casterType: "full",
    spellAttr: "INT",
    spellListId: "mago",
    spellcastingProfile: {
      mode: "prepared",
      listId: "mago",
      attr: "INT",
      swapOn: "long_rest",
      ritualCasting: true,
      usesSpellbook: true,
      spellbookStart: 6,
      spellbookPerLevel: 2,
      cantripsByLevel:    [3,3,3,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5],
      spellsLimitByLevel: [4,5,6,7,9,10,11,12,14,15,16,16,17,18,19,21,22,23,24,25]
    },
    hasSpellbook: true,
    weaponMasteriesAt: () => 0,
    asiLevels: [4, 8, 12, 16, 19],
    armorProf: "Nenhuma",
    weaponProf: "Simples",
    skillChoices: {
      count: 2,
      options: ["arcanismo", "historia", "intuicao", "investigacao", "medicina", "natureza", "religiao"],
      label: "Perícias de Mago (escolha 2)"
    },
    toolProfsFixed: [],
    toolProfsChoice: null,
    startingEquipment: {
      wealthOptionPo: 55,
      goldWithEquip: 5,
      fixedItems: [
        { name: "Grimório Arcano", category: "quest", qty: 1, weightKg: 1.5 },
        { name: "Manto de Estudioso", category: "quest", qty: 1, weightKg: 2 }
      ],
      choices: [
        {
          id: "mago_foco",
          label: "Arma & Foco Arcano",
          options: [
            { id: "adagas_cajado", label: "2 Adagas + Cajado (Foco Arcano)", items: [{ name: "Adaga", weaponId: "adaga", category: "equip", qty: 2, weightKg: 0.5 }, { name: "Cajado (Foco Arcano)", focusId: "foco_cajado", category: "equip", qty: 1, weightKg: 2 }] },
            { id: "bordao_bolsa",  label: "Bordão + Bolsa de Componentes",    items: [{ name: "Bordão", weaponId: "bordao", category: "equip", qty: 1, weightKg: 2 }, { name: "Bolsa de Componentes", category: "quest", qty: 1, weightKg: 1 }] }
          ]
        },
        {
          id: "mago_pacote",
          label: "Pacote de Equipamento",
          options: [
            { id: "estudioso",  label: "Pacote de Erudito",    items: [{ name: "Pacote de Erudito", category: "quest", qty: 1, weightKg: 11 }] },
            { id: "explorador", label: "Pacote de Explorador", items: [{ name: "Pacote de Explorador", category: "quest", qty: 1, weightKg: 25 }] }
          ]
        }
      ]
    },
    panelType: "mago_arcane",
    panelConfig: {
      id: "mago_arcane",
      title: "Grimório, Recuperação Arcana & Tradição",
      icon: "📖",
      resources: ["res_rec_arcana", "res_protecao_arcana", "res_pressagio"],
      subMechanics: ["arcane_recovery", "diviner_portent", "abjurer_ward"]
    },
    subclasses: [
      "Abjurador",
      "Adivinho",
      "Evocador",
      "Ilusionista"
    ],
    subclassDetails: {
      "Abjurador": [
        { lvl: 3,  name: "Proteção Arcana", desc: "Escudo mágico de 2×nível + INT PV que absorve dano e recarrega ao lançar Abjuração." },
        { lvl: 6,  name: "Proteção Projetada", desc: "Reação usa sua Proteção Arcana para absorver dano de aliado a até 9 m." },
        { lvl: 10, name: "Quebra-Feitiços", desc: "Sempre prepara Contramagia/Dissipar Magia (+BP no teste; recupera slot se falhar)." },
        { lvl: 14, name: "Resistência a Magias", desc: "Vantagem em TR contra magias e Resistência a todo dano de magias!" }
      ],
      "Adivinho": [
        { lvl: 3,  name: "Presságio (2d20)", desc: "Rola 2d20 após Desc. Longo e substitui qualquer d20 visível antes da rolagem!" },
        { lvl: 6,  name: "Adivinhação Experiente", desc: "Ao lançar magia de Adivinhação (2º+), recupera 1 slot menor gasto." },
        { lvl: 10, name: "O Terceiro Olho", desc: "Ação Bônus: Visão no Escuro 36 m, Visão Etérea ou Ver o Invisível." },
        { lvl: 14, name: "Presságio Maior (3d20)", desc: "Passa a rolar 3 dados de Presságio após cada Descanso Longo!" }
      ],
      "Evocador": [
        { lvl: 3,  name: "Truque Potente", desc: "Alvos que passam no TR contra seus truques ainda sofrem metade do dano!" },
        { lvl: 6,  name: "Esculpir Magias", desc: "Protege até (1 + círculo) aliados em suas áreas de Evocação (0 dano!)." },
        { lvl: 10, name: "Evocação Potencializada", desc: "Soma mod. de INT em 1 rolagem de dano de qualquer magia de Evocação." },
        { lvl: 14, name: "Sobrecarga", desc: "Maximiza todo o dano de 1 magia de Mago de 1º–5º círculo (1× grátis/Longo)." }
      ],
      "Ilusionista": [
        { lvl: 3,  name: "Ilusões Aprimoradas", desc: "Lança Ilusão sem V; Ilusão Menor cria som+imagem ao mesmo tempo." },
        { lvl: 6,  name: "Criaturas Fantasmagóricas", desc: "Sempre prepara Invocar Besta/Feérico com versões ilusórias de Conjuração." },
        { lvl: 10, name: "Eu Ilusório", desc: "Reação (1×/Curto ou slot 2º+): ataque inimigo acerta ilusão e erra você!" },
        { lvl: 14, name: "Realidade Ilusória", desc: "Ação Bônus torna 1 objeto inanimado de uma ilusão REAL por 1 minuto!" }
      ]
    },
    progression: [
      { lvl: 1,  name: "Grimório, Conjuração & Recuperação Arcana", desc: "Recupera slots cuja soma ≤ ⌈nível/2⌉ 1×/Longo em Descanso Curto." },
      { lvl: 2,  name: "Erudito", desc: "Especialização em 1 perícia acadêmica (Arcanismo, História, Investigação, Medicina, Natureza ou Religião).", choiceCategory: "mandatory_irreversible" },
      { lvl: 3,  name: "Subclasse de Mago (Tradição)", desc: "Escolhe sua escola de magia (+2 magias gratuitas no Grimório por círculo).", isSubclassMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 4,  name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 5,  name: "Memorizar Magia", desc: "Em Descanso Curto, pode trocar 1 magia preparada por outra do seu Grimório." },
      { lvl: 6,  name: "Característica de Subclasse (Nv. 6)", desc: "Novo poder da sua escola.", isSubclassMilestone: true },
      { lvl: 8,  name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 10, name: "Característica de Subclasse (Nv. 10)", desc: "Poder avançado da escola.", isSubclassMilestone: true },
      { lvl: 12, name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 14, name: "Característica de Subclasse (Nv. 14)", desc: "Ápice da sua escola arcana.", isSubclassMilestone: true },
      { lvl: 16, name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 18, name: "Maestria em Magia", desc: "1 magia de 1º círculo e 1 de 2º círculo conjuráveis à VONTADE (0 slots)!" },
      { lvl: 19, name: "Dádiva Épica (Epic Boon)", desc: "Escolhe 1 Dádiva Épica, Talento ou Despertar Grau V.", isAsiMilestone: true, isEpicBoon: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 20, name: "Magias Assinatura", desc: "2 magias de 3º círculo sempre preparadas e conjuráveis 1×/Curto sem espaço!" }
    ],

    buildResources(lvl, mods, bp, subclass) {
      const pools = [
        { id: "res_rec_arcana", name: "Recuperação Arcana", max: 1, rest: "long" }
      ];
      if (subclass === "Abjurador" && lvl >= 3) {
        pools.push({ id: "res_protecao_arcana", name: "Proteção Arcana (PV)", max: Math.max(1, lvl * 2 + (mods.INT || 0)), rest: "long", isCounter: true });
      }
      if (subclass === "Adivinho" && lvl >= 3) {
        pools.push({ id: "res_pressagio", name: "Dados de Presságio (d20)", max: lvl >= 14 ? 3 : 2, rest: "long" });
      }
      return pools;
    }
  });
})(window);
