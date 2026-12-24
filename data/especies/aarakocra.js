/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 2, ENTREGA 2.2: ESPÉCIE — AARAKOCRA (5e → 5.5e)
   Arquivo: data/especies/aarakocra.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   Adaptação 5.5e: Sem bônus de atributo na espécie (valem os da Origem).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de aarakocra.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "aarakocra",
    name: "Aarakocra",
    enName: "Aarakocra",
    source: "Multiverso (5.5e)",
    icon: "🦅",
    creatureType: "Humanoide",
    lifespan: "~100 anos",
    flavor: "Povo alado originário do Plano Elemental do Ar, herdeiro de uma fração do domínio sobre os ventos dos Duques do Vento de Aaqa.",
    summary: "Voo 9 m (sem armadura média/pesada), Garras 1d6 Cortante e Lufada de Vento (Nv. 3).",
    size: "Médio",
    sizeOptions: ["Médio"],
    speed: 9,
    darkvision: 0,
    carryMultiplier: 1,
    hpPerLevelBonus: 0,
    longRestHours: 8,
    castingAttrChoice: true,
    mechanics: {
      fly: true,
      flyNoMedHeavy: true,
      castingAttrChoice: true,
      unarmedAttack: { name: "Garras", die: "1d6", damageType: "Cortante" }
    },
    traits: [
      {
        name: "Garras",
        desc: "Você possui garras que podem ser usadas para golpes desarmados. Em um acerto, causam dano Cortante igual a 1d6 + seu modificador de Força."
      },
      {
        name: "Manipulador de Vento",
        minLevel: 3,
        desc: "A partir do 3º nível, você pode conjurar Lufada de Vento sem componentes materiais 1× por Descanso Longo (ou usando espaços de 2º círculo+). Escolha INT, SAB ou CAR como atributo de conjuração ao criar o personagem."
      },
      {
        name: "Voo",
        desc: "Você possui deslocamento de voo igual ao seu deslocamento de caminhada. Você não pode usar esse deslocamento de voo se estiver usando armadura média ou pesada."
      }
    ],
    innateSpells: [
      { minLevel: 3, circle: 2, name: "Lufada de Vento", freePerLong: 1 }
    ],
    resources: []
  });
})(window);
