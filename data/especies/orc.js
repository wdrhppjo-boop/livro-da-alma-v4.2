/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 2, ENTREGA 18: ESPÉCIE — ORC (PHB 2024)
   Arquivo: data/especies/orc.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de orc.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "orc",
    name: "Orc",
    enName: "Orc",
    source: "PHB 2024",
    icon: "🐗",
    flavor: "Incansáveis e impetuosos — avançam na linha de frente com adrenalina explosiva e recusam-se a cair facilmente.",
    size: "Médio",
    sizeOptions: ["Médio"],
    speed: 9,
    darkvision: 36,
    carryMultiplier: 1,
    hpPerLevelBonus: 0,
    longRestHours: 8,
    traits: [
      {
        name: "Impulso de Adrenalina",
        desc: "Ação Bônus (BP vezes por Descanso Curto ou Longo): realiza a ação Disparada e ganha Pontos de Vida Temporários iguais ao seu Bônus de Proficiência."
      },
      {
        name: "Resistência Implacável",
        desc: "1× por Descanso Longo, quando você cair a 0 Pontos de Vida sem morrer instantaneamente, você cai para 1 Ponto de Vida no lugar."
      }
    ],
    innateSpells: [],
    resources: [
      {
        id: "res_sp_adrenalina_orc",
        name: "Impulso de Adrenalina",
        max: "BP",
        rest: "short",
        minLevel: 1,
        desc: "Ação Bônus: Disparada + BP em PV Temporários."
      },
      {
        id: "res_sp_resistencia_implacavel",
        name: "Resistência Implacável",
        max: 1,
        rest: "long",
        minLevel: 1,
        desc: "Ao cair a 0 PV sem morte instantânea, permanece com 1 PV."
      }
    ]
  });
})(window);
