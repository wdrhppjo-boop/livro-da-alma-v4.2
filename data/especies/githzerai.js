/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 2, ENTREGA 2.4: ESPÉCIE — GITHZERAI (5e → 5.5e)
   Arquivo: data/especies/githzerai.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   Adaptação 5.5e: Sem bônus de atributo na espécie (valem os da Origem).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de githzerai.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "githzerai",
    name: "Githzerai",
    enName: "Githzerai",
    source: "Multiverso (5.5e)",
    icon: "🧠",
    creatureType: "Humanoide",
    lifespan: "~100 anos",
    flavor: "Ascetas psiônicos que ergueram fortalezas de ordem em meio ao caos eterno do Limbo, cultivando disciplina mental inabalável.",
    summary: "Disciplina Mental (Vantagem vs Enfeitiçado/Amedrontado), Psionismo (Mãos Mágicas, Égide, Detectar Pensamentos) e Resistência a Psíquico.",
    size: "Médio",
    sizeOptions: ["Médio"],
    speed: 9,
    darkvision: 0,
    carryMultiplier: 1,
    hpPerLevelBonus: 0,
    longRestHours: 8,
    castingAttrChoice: true,
    resistances: ["Psíquico"],
    saveAdvantages: ["Enfeitiçado", "Amedrontado"],
    mechanics: {
      castingAttrChoice: true
    },
    traits: [
      {
        name: "Disciplina Mental",
        desc: "Suas defesas psíquicas inatas concedem Vantagem em salvaguardas para evitar ou encerrar as condições Enfeitiçado e Amedrontado em si mesmo."
      },
      {
        name: "Psionismo Githzerai",
        desc: "Você conhece o truque Mãos Mágicas (a mão é invisível). A partir do 3º nível, conjura Égide / Escudo Arcano (1×/Descanso Longo). A partir do 5º nível, conjura Detectar Pensamentos (1×/Descanso Longo). Nenhuma requer componentes materiais usando este traço e podem ser conjuradas com espaços do círculo apropriado (atributo INT, SAB ou CAR)."
      },
      {
        name: "Resiliência Psíquica",
        desc: "Você tem Resistência a dano Psíquico."
      }
    ],
    innateSpells: [
      { minLevel: 1, circle: 0, name: "Mãos Mágicas", freePerLong: 0 },
      { minLevel: 3, circle: 1, name: "Escudo Arcano", freePerLong: 1 },
      { minLevel: 5, circle: 2, name: "Detectar Pensamentos", freePerLong: 1 }
    ],
    resources: []
  });
})(window);
