/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 2, ENTREGA 2.6: ESPÉCIE — TRITÃO (5e → 5.5e)
   Arquivo: data/especies/tritao.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   Adaptação 5.5e: Sem bônus de atributo na espécie (valem os da Origem).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de tritao.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "tritao",
    name: "Tritão",
    enName: "Triton",
    source: "Multiverso (5.5e)",
    icon: "🔱",
    creatureType: "Humanoide",
    lifespan: "~200 anos",
    flavor: "Nobres guardiões oriundos do Plano Elemental da Água que patrulham as fossas abissais contra ameaças extraplanares e dominam marés e ventos.",
    summary: "Natação 9 m, Anfíbio, Resistência a Frio, Emissário do Mar, Controlar Ar e Água (Névoa, Lufada, Muralha de Água) e Visão no Escuro 18 m.",
    size: "Médio",
    sizeOptions: ["Médio"],
    speed: 9,
    darkvision: 18,
    carryMultiplier: 1,
    hpPerLevelBonus: 0,
    longRestHours: 8,
    castingAttrChoice: true,
    resistances: ["Frio"],
    mechanics: {
      swim: true,
      castingAttrChoice: true
    },
    traits: [
      {
        name: "Anfíbio",
        desc: "Você pode respirar ar e água, e possui deslocamento de natação igual ao seu deslocamento de caminhada."
      },
      {
        name: "Controlar Ar e Água",
        desc: "Você pode conjurar Névoa Obscurecente (1×/Descanso Longo). A partir do 3º nível, conjura Lufada de Vento (1×/Descanso Longo). A partir do 5º nível, conjura Muralha de Água (1×/Descanso Longo). Também pode conjurá-las usando quaisquer espaços de magia do círculo apropriado (atributo INT, SAB ou CAR)."
      },
      {
        name: "Emissário do Mar",
        desc: "Você pode comunicar ideias simples a qualquer fera, elemental ou monstruosidade que possua deslocamento de natação. Elas compreendem o significado de suas palavras, embora você não tenha habilidade especial para entendê-las de volta."
      },
      {
        name: "Guardião das Profundezas",
        desc: "Adaptado às pressões e ao frio abissal das fossas oceânicas, você tem Resistência a dano Gélido (Frio)."
      },
      {
        name: "Visão no Escuro",
        desc: "Enxerga até 18 metros na meia-luz como luz plena e na escuridão como meia-luz (em tons de cinza)."
      }
    ],
    innateSpells: [
      { minLevel: 1, circle: 1, name: "Névoa Obscurecente", freePerLong: 1 },
      { minLevel: 3, circle: 2, name: "Lufada de Vento", freePerLong: 1 },
      { minLevel: 5, circle: 3, name: "Muralha de Água", freePerLong: 1 }
    ],
    resources: []
  });
})(window);
