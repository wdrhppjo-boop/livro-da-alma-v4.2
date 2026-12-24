/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 2, ENTREGA 2.5: ESPÉCIE — REPTANTE (5e → 5.5e)
   Arquivo: data/especies/reptante.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   Adaptação 5.5e: Sem bônus de atributo na espécie (valem os da Origem).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de reptante.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "reptante",
    name: "Reptante",
    enName: "Lizardfolk",
    source: "Multiverso (5.5e)",
    icon: "🐊",
    creatureType: "Humanoide",
    lifespan: "~60 anos",
    flavor: "Sobreviventes pragmáticos de pântanos e rios antigos, dotados de escamas espessas, mandíbulas ferozes e profunda intuição selvagem.",
    summary: "Armadura Natural (CA 13+DES), Natação 9 m, Mordida 1d6, Mandíbulas Famintas (PV Temp BP/Longo), Prender Respiração 15 min e +2 Perícias.",
    size: "Médio",
    sizeOptions: ["Médio"],
    speed: 9,
    darkvision: 0,
    carryMultiplier: 1,
    hpPerLevelBonus: 0,
    longRestHours: 8,
    skillChoice: {
      count: 2,
      options: ["adestrar_animais", "furtividade", "medicina", "natureza", "percepcao", "sobrevivencia"],
      label: "Intuição da Natureza (Reptante): escolha 2 Perícias"
    },
    mechanics: {
      swim: true,
      naturalAcBase: 13,
      naturalAcAddDex: true,
      unarmedAttack: { name: "Mordida", die: "1d6", damageType: "Perfurante" }
    },
    traits: [
      {
        name: "Armadura Natural",
        desc: "Você possui pele rígida e escamosa. Quando não estiver vestindo armadura, sua CA base é 13 + seu modificador de Destreza (você pode usar sua armadura natural se a armadura vestida conceder CA menor, e benefícios de Escudo se aplicam normalmente)."
      },
      {
        name: "Intuição da Natureza",
        desc: "Você adquire proficiência em duas perícias à sua escolha entre Adestrar Animais, Furtividade, Medicina, Natureza, Percepção ou Sobrevivência."
      },
      {
        name: "Mandíbulas Famintas",
        desc: "Como uma Ação Bônus, você faz um ataque especial com sua Mordida. Se o ataque acertar, causa o dano normal e você ganha Pontos de Vida Temporários iguais ao seu Bônus de Proficiência (BP usos por Descanso Longo)."
      },
      {
        name: "Mordida",
        desc: "Suas mandíbulas são armas naturais usadas em golpes desarmados, causando dano Perfurante igual a 1d6 + seu modificador de Força."
      },
      {
        name: "Prender a Respiração",
        desc: "Você possui deslocamento de natação igual ao seu deslocamento de caminhada e pode prender a respiração por até 15 minutos."
      }
    ],
    innateSpells: [],
    resources: [
      {
        id: "reptante_mandibulas_famintas",
        name: "Mandíbulas Famintas",
        max: "BP",
        rest: "long",
        desc: "Ação Bônus: ataque de Mordida que concede BP Pontos de Vida Temporários ao acertar."
      }
    ]
  });
})(window);
