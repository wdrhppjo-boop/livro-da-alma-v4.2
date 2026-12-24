/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 2, ENTREGA 2.6: ESPÉCIE — SÁTIRO (5e → 5.5e)
   Arquivo: data/especies/satiro.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   Adaptação 5.5e: Sem bônus de atributo na espécie (valem os da Origem).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de satiro.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "satiro",
    name: "Sátiro",
    enName: "Satyr",
    source: "Multiverso (5.5e)",
    icon: "🎶",
    creatureType: "Feérico",
    lifespan: "~100 anos",
    flavor: "Espíritos livres de Faéria com pernas caprinas e chifres curvos, impulsionados pela música, pela celebração e por uma resistência inata a encantamentos.",
    summary: "Feérico, Deslocamento 10,5 m, Resistência à Magia, Aríete (1d6 Concussão), Saltos Alegres (+1d8) e Folia (Atuação, Persuasão e 1 Instrumento).",
    size: "Médio",
    sizeOptions: ["Médio"],
    speed: 10.5,
    darkvision: 0,
    carryMultiplier: 1,
    hpPerLevelBonus: 0,
    longRestHours: 8,
    fixedSkills: ["atuacao", "persuasao"],
    toolProfsChoice: {
      count: 1,
      category: "Instrumento",
      label: "Folia (Sátiro): escolha 1 Instrumento Musical"
    },
    saveAdvantages: ["Magias"],
    mechanics: {
      unarmedAttack: { name: "Aríete (Chifres)", die: "1d6", damageType: "Concussão" }
    },
    traits: [
      {
        name: "Aríete",
        desc: "Você pode usar sua cabeça e chifres para realizar golpes desarmados. Em um acerto, causam dano Contundente (Concussão) igual a 1d6 + seu modificador de Força."
      },
      {
        name: "Folia",
        desc: "Como personificação da festividade, você tem proficiência nas perícias Atuação e Persuasão, além de proficiência com 1 Instrumento Musical à sua escolha."
      },
      {
        name: "Resistência à Magia",
        desc: "Você tem Vantagem em todas as salvaguardas (Testes de Resistência) contra magias."
      },
      {
        name: "Saltos Alegres",
        desc: "Sempre que realizar um salto em distância ou em altura, você pode rolar 1d8 e somar o resultado (em pés, aprox. +0,3 m por ponto) à distância coberta, mesmo em um salto sem impulso. Esse distância extra ainda custa deslocamento normalmente."
      }
    ],
    innateSpells: [],
    resources: []
  });
})(window);
