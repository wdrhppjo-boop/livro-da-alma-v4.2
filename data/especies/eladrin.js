/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 2, ENTREGA 2.2: ESPÉCIE — ELADRIN (5e → 5.5e)
   Arquivo: data/especies/eladrin.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   Adaptação 5.5e: Sem bônus de atributo na espécie (valem os da Origem).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de eladrin.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "eladrin",
    name: "Eladrin",
    enName: "Eladrin",
    source: "Multiverso (5.5e)",
    icon: "🍂",
    creatureType: "Humanoide",
    creatureTags: ["Elfo"],
    lifespan: "750+ anos",
    flavor: "Elfos de Faéria impregnados de magia feérica que ressoam emocional e fisicamente com as quatro estações do ano.",
    summary: "Passo Feérico (BP/Longo com efeito da Estação no Nv. 3), Transe 4h, Percepção e Visão no Escuro 18 m.",
    size: "Médio",
    sizeOptions: ["Médio"],
    speed: 9,
    darkvision: 18,
    carryMultiplier: 1,
    hpPerLevelBonus: 0,
    longRestHours: 4,
    castingAttrChoice: true,
    fixedSkills: ["percepcao"],
    saveAdvantages: ["Enfeitiçado"],
    subraceLabel: "Estação Atual (trocável no Transe)",
    mechanics: {
      castingAttrChoice: true
    },
    subraces: [
      {
        id: "outono",
        name: "Outono (Paz e Benevolência)",
        desc: "Nv. 3+ Passo Feérico: até 2 criaturas visíveis a até 3 m após o teleporte fazem TR de Sabedoria ou ficam Enfeitiçadas por 1 min (ou até sofrerem dano)."
      },
      {
        id: "inverno",
        name: "Inverno (Contemplação e Pesar)",
        desc: "Nv. 3+ Passo Feérico: 1 criatura visível a 1,5 m antes do teleporte faz TR de Sabedoria ou fica Amedrontada até o fim do seu próximo turno."
      },
      {
        id: "primavera",
        name: "Primavera (Entusiasmo e Celebração)",
        desc: "Nv. 3+ Passo Feérico: ao usar Passo Feérico, você pode tocar 1 criatura voluntária a 1,5 m para teleportá-la até 9 m em seu lugar."
      },
      {
        id: "verao",
        name: "Verão (Ousadia e Agressão)",
        desc: "Nv. 3+ Passo Feérico: imediatamente após o teleporte, cada criatura à sua escolha a até 1,5 m sofre dano de Fogo igual ao seu Bônus de Proficiência."
      }
    ],
    traits: [
      {
        name: "Ancestralidade Feérica",
        desc: "Vantagem em salvaguardas para evitar ou encerrar a condição Enfeitiçado em si mesmo."
      },
      {
        name: "Passo Feérico",
        desc: "Como Ação Bônus, teleporta magicamente até 9 m para um espaço desocupado visível (BP usos por Descanso Longo). A partir do 3º nível, aplica o efeito adicional da sua Estação (CD 8 + BP + INT/SAB/CAR)."
      },
      {
        name: "Sentidos Aguçados",
        desc: "Você tem proficiência na perícia Percepção."
      },
      {
        name: "Transe",
        desc: "Magia não faz você dormir. Conclui um Descanso Longo em 4 horas de meditação consciente; ao terminar, pode mudar de Estação e ganha 2 proficiências em armas ou ferramentas até o próximo Descanso Longo."
      },
      {
        name: "Visão no Escuro",
        desc: "Enxerga até 18 metros na meia-luz como luz plena e na escuridão como meia-luz (em tons de cinza)."
      }
    ],
    innateSpells: [],
    resources: [
      {
        id: "eladrin_passo_feerico",
        name: "Passo Feérico",
        max: "BP",
        rest: "long",
        desc: "Ação Bônus: teleporte de 9 m (+ efeito da Estação a partir do Nv. 3)."
      }
    ]
  });
})(window);
