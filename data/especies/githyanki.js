/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 2, ENTREGA 2.4: ESPÉCIE — GITHYANKI (5e → 5.5e)
   Arquivo: data/especies/githyanki.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   Adaptação 5.5e: Sem bônus de atributo na espécie (valem os da Origem).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de githyanki.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "githyanki",
    name: "Githyanki",
    enName: "Githyanki",
    source: "Multiverso (5.5e)",
    icon: "☄️",
    creatureType: "Humanoide",
    lifespan: "~100 anos (eternos no Plano Astral)",
    flavor: "Guerreiros psiônicos forjados no Plano Astral após se libertarem dos devoradores de mentes, capazes de acessar memórias ancestrais nas nuvens prateadas.",
    summary: "Conhecimento Astral (1 perícia + 1 arma/ferramenta por Descanso Longo), Psionismo (Mãos Mágicas, Salto, Passo Nebuloso) e Resistência a Psíquico.",
    size: "Médio",
    sizeOptions: ["Médio"],
    speed: 9,
    darkvision: 0,
    carryMultiplier: 1,
    hpPerLevelBonus: 0,
    longRestHours: 8,
    castingAttrChoice: true,
    resistances: ["Psíquico"],
    mechanics: {
      castingAttrChoice: true
    },
    traits: [
      {
        name: "Conhecimento Astral",
        desc: "Sempre que terminar um Descanso Longo, você acessa misticamente o Plano Astral e ganha proficiência em 1 perícia à escolha e em 1 arma ou ferramenta do Livro do Jogador, mantendo-as até o fim do seu próximo Descanso Longo."
      },
      {
        name: "Psionismo Githyanki",
        desc: "Você conhece o truque Mãos Mágicas (a mão é invisível). A partir do 3º nível, conjura Salto (1×/Descanso Longo). A partir do 5º nível, conjura Passo Nebuloso (1×/Descanso Longo). Nenhuma requer componentes materiais usando este traço e podem ser conjuradas com espaços do círculo apropriado (atributo INT, SAB ou CAR)."
      },
      {
        name: "Resiliência Psíquica",
        desc: "Você tem Resistência a dano Psíquico."
      }
    ],
    innateSpells: [
      { minLevel: 1, circle: 0, name: "Mãos Mágicas", freePerLong: 0 },
      { minLevel: 3, circle: 1, name: "Salto", freePerLong: 1 },
      { minLevel: 5, circle: 2, name: "Passo Nebuloso", freePerLong: 1 }
    ],
    resources: []
  });
})(window);
