/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 2, ENTREGA 2.3: ESPÉCIE — FADA (5e → 5.5e)
   Arquivo: data/especies/fada.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   Adaptação 5.5e: Sem bônus de atributo na espécie (valem os da Origem).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de fada.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "fada",
    name: "Fada",
    enName: "Fairy",
    source: "Multiverso (5.5e)",
    icon: "🦋",
    creatureType: "Feérico",
    lifespan: "~100 anos",
    flavor: "Povo pequenino infundido com a magia de Faéria, semelhante a elfos diminutos com asas cintilantes e traços feéricos únicos.",
    summary: "Feérico Pequeno, Voo 9 m (sem armadura média/pesada) e Magia das Fadas (Arte Druídica, Fogo das Fadas, Aumentar/Reduzir).",
    size: "Pequeno",
    sizeOptions: ["Pequeno"],
    speed: 9,
    darkvision: 0,
    carryMultiplier: 1,
    hpPerLevelBonus: 0,
    longRestHours: 8,
    castingAttrChoice: true,
    mechanics: {
      fly: true,
      flyNoMedHeavy: true,
      castingAttrChoice: true
    },
    traits: [
      {
        name: "Magia das Fadas",
        desc: "Você conhece o truque Arte Druídica. A partir do 3º nível, pode conjurar Fogo das Fadas (1×/Descanso Longo). A partir do 5º nível, pode conjurar Aumentar/Reduzir (1×/Descanso Longo). Também pode conjurar essas magias usando quaisquer espaços de magia do círculo apropriado (atributo INT, SAB ou CAR)."
      },
      {
        name: "Voo",
        desc: "Devido às suas asas, você tem deslocamento de voo igual ao seu deslocamento de caminhada. Você não pode usar esse deslocamento de voo se estiver usando uma armadura média ou pesada."
      },
      {
        name: "Característica Feérica",
        desc: "Cada fada possui uma marca física singular de Faéria (ex.: asas de pássaro, pele brilhante multicolorida, orelhas longas, névoa cintilante, pequeno chifre espectral, pernas de inseto, aroma de brownies frescos ou frio inofensivo)."
      }
    ],
    innateSpells: [
      { minLevel: 1, circle: 0, name: "Arte Druídica", freePerLong: 0 },
      { minLevel: 3, circle: 1, name: "Fogo das Fadas", freePerLong: 1 },
      { minLevel: 5, circle: 2, name: "Aumentar/Reduzir", freePerLong: 1 }
    ],
    resources: []
  });
})(window);
