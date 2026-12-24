/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 2, ENTREGA 2.6: ESPÉCIE — SHADAR-KAI (5e → 5.5e)
   Arquivo: data/especies/shadar-kai.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   Adaptação 5.5e: Sem bônus de atributo na espécie (valem os da Origem).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de shadar-kai.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "shadar_kai",
    name: "Shadar-kai",
    enName: "Shadar-kai",
    source: "Multiverso (5.5e)",
    icon: "🪶",
    creatureType: "Humanoide",
    creatureTags: ["Elfo"],
    lifespan: "750+ anos",
    flavor: "Elfos outrora feéricos atraídos ao Pendor das Sombras pela Rainha Corvo, marcados por uma frieza melancólica e pelo passo entre névoas sombrias.",
    summary: "Bênção da Rainha Corvo (teleporte 9 m BP/Longo + Resistência a todo dano no Nv. 3), Resistência Necrótica, Transe 4h, Percepção e Visão no Escuro 18 m.",
    size: "Médio",
    sizeOptions: ["Médio"],
    speed: 9,
    darkvision: 18,
    carryMultiplier: 1,
    hpPerLevelBonus: 0,
    longRestHours: 4,
    fixedSkills: ["percepcao"],
    resistances: ["Necrótico"],
    saveAdvantages: ["Enfeitiçado"],
    traits: [
      {
        name: "Ancestralidade Feérica",
        desc: "Você tem Vantagem em salvaguardas para evitar ou encerrar a condição Enfeitiçado em si mesmo."
      },
      {
        name: "Bênção da Rainha Corvo",
        desc: "Como uma Ação Bônus, você se teleporta magicamente até 9 metros para um espaço desocupado que possa ver (BP usos por Descanso Longo). A partir do 3º nível, você também ganha Resistência a TODOS os tipos de dano ao se teleportar, durando até o início do seu próximo turno (durante esse tempo, parece translúcido e fantasmagórico)."
      },
      {
        name: "Resistência Necrótica",
        desc: "Você tem Resistência a dano Necrótico."
      },
      {
        name: "Sentidos Aguçados",
        desc: "Você tem proficiência na perícia Percepção."
      },
      {
        name: "Transe",
        desc: "Você não precisa dormir e magia não pode colocá-lo para dormir. Conclui um Descanso Longo em 4 horas de meditação consciente; ao terminar, ganha 2 proficiências que ainda não possua em armas ou ferramentas até o próximo Descanso Longo."
      },
      {
        name: "Visão no Escuro",
        desc: "Enxerga até 18 metros na meia-luz como luz plena e na escuridão como meia-luz (em tons de cinza)."
      }
    ],
    innateSpells: [],
    resources: [
      {
        id: "shadar_kai_bencao_corvo",
        name: "Bênção da Rainha Corvo",
        max: "BP",
        rest: "long",
        desc: "Ação Bônus: teleporte de 9 m (+ Resistência a todos os danos até seu próximo turno no Nv. 3+)."
      }
    ]
  });
})(window);
