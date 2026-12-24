/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 2, ENTREGA 2.4: ESPÉCIE — GENASI DA TERRA (5e → 5.5e)
   Arquivo: data/especies/genasi-terra.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   Adaptação 5.5e: Sem bônus de atributo na espécie (valem os da Origem).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de genasi-terra.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "genasi_terra",
    name: "Genasi da Terra",
    enName: "Earth Genasi",
    source: "Multiverso (5.5e)",
    icon: "🪨",
    creatureType: "Humanoide",
    lifespan: "~120 anos",
    flavor: "Descendentes dos dao do Plano Elemental da Terra, herdeiros de uma firmeza inabalável e do controle místico sobre pedra e solo.",
    summary: "Médio/Pequeno, Caminhada Telúrica, Proteção contra Lâminas (Ação Bônus BP/Longo), Passo sem Rastro (Nv. 5) e Visão no Escuro 18 m.",
    size: "Médio",
    sizeOptions: ["Médio", "Pequeno"],
    speed: 9,
    darkvision: 18,
    carryMultiplier: 1,
    hpPerLevelBonus: 0,
    longRestHours: 8,
    castingAttrChoice: true,
    mechanics: {
      castingAttrChoice: true
    },
    traits: [
      {
        name: "Caminhada Telúrica",
        desc: "Você pode se mover através de Terreno Difícil sem gastar movimentação extra se estiver usando seu deslocamento de caminhada no solo ou no chão."
      },
      {
        name: "Fundir-se à Pedra",
        desc: "Você conhece o truque Proteção contra Lâminas e pode conjurá-lo normalmente ou como Ação Bônus (BP usos por Descanso Longo). A partir do 5º nível, conjura Passo sem Rastro sem componentes materiais 1× por Descanso Longo (ou com espaços de 2º círculo+). Atributo de conjuração: INT, SAB ou CAR."
      },
      {
        name: "Visão no Escuro",
        desc: "Enxerga até 18 metros na meia-luz como luz plena e na escuridão como meia-luz (em tons de cinza)."
      }
    ],
    innateSpells: [
      { minLevel: 1, circle: 0, name: "Proteção contra Lâminas", freePerLong: 0 },
      { minLevel: 5, circle: 2, name: "Passo sem Rastro", freePerLong: 1 }
    ],
    resources: [
      {
        id: "genasi_terra_protecao_bonus",
        name: "Fundir-se à Pedra (Ação Bônus)",
        max: "BP",
        rest: "long",
        desc: "Conjura o truque Proteção contra Lâminas como uma Ação Bônus."
      }
    ]
  });
})(window);
