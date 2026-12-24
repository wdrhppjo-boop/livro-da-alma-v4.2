/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 2, ENTREGA 2.3: ESPÉCIE — ELFO MARINHO (5e → 5.5e)
   Arquivo: data/especies/elfo-marinho.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   Adaptação 5.5e: Sem bônus de atributo na espécie (valem os da Origem).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de elfo-marinho.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "elfo_marinho",
    name: "Elfo Marinho",
    enName: "Sea Elf",
    source: "Multiverso (5.5e)",
    icon: "🌊",
    creatureType: "Humanoide",
    creatureTags: ["Elfo"],
    lifespan: "750+ anos",
    flavor: "Elfos que se apaixonaram pela beleza selvagem dos oceanos nos primeiros dias do multiverso, navegando correntes e explorando mares profundos.",
    summary: "Natação 9 m, Anfíbio, Resistência a Frio, Percepção, Transe 4h e Visão no Escuro 18 m.",
    size: "Médio",
    sizeOptions: ["Médio"],
    speed: 9,
    darkvision: 18,
    carryMultiplier: 1,
    hpPerLevelBonus: 0,
    longRestHours: 4,
    fixedSkills: ["percepcao"],
    resistances: ["Frio"],
    saveAdvantages: ["Enfeitiçado"],
    mechanics: {
      swim: true
    },
    traits: [
      {
        name: "Amigo do Mar",
        desc: "Você pode comunicar ideias simples a qualquer fera que tenha deslocamento de natação. Elas compreendem o significado de suas palavras, embora você não tenha habilidade especial para entendê-las de volta."
      },
      {
        name: "Ancestralidade Feérica",
        desc: "Você tem Vantagem em salvaguardas para evitar ou encerrar a condição Enfeitiçado em si mesmo."
      },
      {
        name: "Criança do Mar",
        desc: "Você pode respirar ar e água, possui deslocamento de natação igual ao seu deslocamento de caminhada e tem Resistência a dano Gélido (Frio)."
      },
      {
        name: "Sentidos Aguçados",
        desc: "Você tem proficiência na perícia Percepção."
      },
      {
        name: "Transe",
        desc: "Você não precisa dormir e magia não pode colocá-lo para dormir. Conclui um Descanso Longo em 4 horas de meditação consciente e, ao terminar o transe, ganha duas proficiências que ainda não possua em armas ou ferramentas até o próximo Descanso Longo."
      },
      {
        name: "Visão no Escuro",
        desc: "Enxerga até 18 metros na meia-luz como luz plena e na escuridão como meia-luz (em tons de cinza)."
      }
    ],
    innateSpells: [],
    resources: []
  });
})(window);
