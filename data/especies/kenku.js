/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 2, ENTREGA 2.5: ESPÉCIE — KENKU (5e → 5.5e)
   Arquivo: data/especies/kenku.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   Adaptação 5.5e: Sem bônus de atributo na espécie (valem os da Origem).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de kenku.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "kenku",
    name: "Kenku",
    enName: "Kenku",
    source: "Multiverso (5.5e)",
    icon: "🪶",
    creatureType: "Humanoide",
    lifespan: "~100 anos",
    flavor: "Povo emplumado de feições corvídeas, célebre por sua memória impecável, imitação sonora perfeita e talento inigualável para replicar obras e perícias.",
    summary: "Médio/Pequeno, +2 Perícias quaisquer, Recordação Kenku (Vantagem em perícia proficiente BP/Longo), Imitação e Duplicação Especializada.",
    size: "Médio",
    sizeOptions: ["Médio", "Pequeno"],
    speed: 9,
    darkvision: 0,
    carryMultiplier: 1,
    hpPerLevelBonus: 0,
    longRestHours: 8,
    skillChoice: {
      count: 2,
      options: "any",
      label: "Recordação Kenku: escolha 2 Perícias quaisquer"
    },
    traits: [
      {
        name: "Duplicação Especializada",
        desc: "Ao copiar escrita ou trabalho artesanal produzido por você ou por outra criatura, você tem Vantagem em todos os testes de atributo realizados para produzir uma duplicata exata."
      },
      {
        name: "Imitação",
        desc: "Você pode imitar com precisão qualquer som que já tenha ouvido, incluindo vozes. Uma criatura que ouça os sons pode perceber que são imitações mediante um teste bem-sucedido de Sabedoria (Intuição) contra CD 8 + seu BP + seu modificador de Carisma."
      },
      {
        name: "Recordação Kenku",
        desc: "Você recebe proficiência em duas perícias à sua escolha. Além disso, sempre que realizar um teste de atributo usando qualquer perícia na qual seja proficiente, você pode se conceder Vantagem no teste (BP usos por Descanso Longo)."
      }
    ],
    innateSpells: [],
    resources: [
      {
        id: "kenku_recordacao",
        name: "Recordação Kenku",
        max: "BP",
        rest: "long",
        desc: "Concede Vantagem em um teste de atributo realizado com uma perícia em que você seja proficiente."
      }
    ]
  });
})(window);
