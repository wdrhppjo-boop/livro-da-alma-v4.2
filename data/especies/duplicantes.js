/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 2, ENTREGA 2.2: ESPÉCIE — DUPLICANTES (5e → 5.5e)
   Arquivo: data/especies/duplicantes.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   Adaptação 5.5e: Sem bônus de atributo na espécie (valem os da Origem).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de duplicantes.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "duplicantes",
    name: "Duplicante",
    enName: "Changeling",
    source: "Multiverso (5.5e)",
    icon: "🎭",
    creatureType: "Feérico",
    lifespan: "~100 anos",
    flavor: "Metamorfos oriundos de Faéria cuja essência mutável permite adotar máscaras casuais ou personas completas entre qualquer sociedade.",
    summary: "Feérico, Médio ou Pequeno, Metamorfo à vontade (Ação) e 2 perícias sociais.",
    size: "Médio",
    sizeOptions: ["Médio", "Pequeno"],
    speed: 9,
    darkvision: 0,
    carryMultiplier: 1,
    hpPerLevelBonus: 0,
    longRestHours: 8,
    skillChoice: {
      count: 2,
      options: ["atuacao", "enganacao", "intimidacao", "intuicao", "persuasao"],
      label: "Instinto Duplicante: escolha 2 Perícias"
    },
    traits: [
      {
        name: "Instinto Duplicante",
        desc: "Você ganha proficiência em duas perícias à sua escolha entre Atuação, Enganação, Intimidação, Intuição ou Persuasão."
      },
      {
        name: "Metamorfo",
        desc: "Como uma Ação, você altera sua aparência, voz, coloração, cabelo, sexo, altura, peso e tamanho (Médio ↔ Pequeno) para qualquer forma com a mesma disposição básica de membros (não pode copiar alguém que nunca viu; estatísticas e roupas não mudam). Permanece até usar uma Ação para retornar ou até morrer."
      }
    ],
    innateSpells: [],
    resources: []
  });
})(window);
