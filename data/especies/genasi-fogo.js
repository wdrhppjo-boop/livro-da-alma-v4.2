/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 2, ENTREGA 2.3: ESPÉCIE — GENASI DO FOGO (5e → 5.5e)
   Arquivo: data/especies/genasi-fogo.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   Adaptação 5.5e: Sem bônus de atributo na espécie (valem os da Origem).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de genasi-fogo.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "genasi_fogo",
    name: "Genasi do Fogo",
    enName: "Fire Genasi",
    source: "Multiverso (5.5e)",
    icon: "🔥",
    creatureType: "Humanoide",
    lifespan: "~120 anos",
    flavor: "Descendentes dos ifriti do Plano Elemental do Fogo, cuja pele guarda brasas vivas e canaliza a natureza ardente das chamas.",
    summary: "Médio/Pequeno, Resistência a Fogo, Abarcar a Chama (Criar Chamas, Mãos Flamejantes, Lâmina Flamejante) e Visão no Escuro 18 m.",
    size: "Médio",
    sizeOptions: ["Médio", "Pequeno"],
    speed: 9,
    darkvision: 18,
    carryMultiplier: 1,
    hpPerLevelBonus: 0,
    longRestHours: 8,
    castingAttrChoice: true,
    resistances: ["Fogo"],
    mechanics: {
      castingAttrChoice: true
    },
    traits: [
      {
        name: "Abarcar a Chama",
        desc: "Você conhece o truque Criar Chamas. A partir do 3º nível, conjura Mãos Flamejantes (1×/Descanso Longo). A partir do 5º nível, conjura Lâmina Flamejante sem componentes materiais (1×/Descanso Longo). Também pode conjurá-las com espaços apropriados (atributo INT, SAB ou CAR)."
      },
      {
        name: "Resistência ao Fogo",
        desc: "Você tem Resistência a dano Ígneo (Fogo)."
      },
      {
        name: "Visão no Escuro",
        desc: "Enxerga até 18 metros na meia-luz como luz plena e na escuridão como meia-luz (em tons de cinza)."
      }
    ],
    innateSpells: [
      { minLevel: 1, circle: 0, name: "Criar Chamas", freePerLong: 0 },
      { minLevel: 3, circle: 1, name: "Mãos Flamejantes", freePerLong: 1 },
      { minLevel: 5, circle: 2, name: "Lâmina Flamejante", freePerLong: 1 }
    ],
    resources: []
  });
})(window);
