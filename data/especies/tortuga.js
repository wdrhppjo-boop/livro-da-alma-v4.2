/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 2, ENTREGA 2.6: ESPÉCIE — TORTUGA (5e → 5.5e)
   Arquivo: data/especies/tortuga.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   Adaptação 5.5e: Sem bônus de atributo na espécie (valem os da Origem).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de tortuga.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "tortuga",
    name: "Tortuga",
    enName: "Tortle",
    source: "Multiverso (5.5e)",
    icon: "🐢",
    creatureType: "Humanoide",
    lifespan: "~50 anos",
    flavor: "Nômades quelônios que carregam sua própria casa nas costas, combinando serenidade, proteção natural impenetrável e grande espírito viajante.",
    summary: "Médio/Pequeno, Armadura Natural (CA fixa 17, sem armadura, escudo ok), Casco Defensivo (+4 CA), Garras 1d6, 1h de fôlego e 1 perícia.",
    size: "Médio",
    sizeOptions: ["Médio", "Pequeno"],
    speed: 9,
    darkvision: 0,
    carryMultiplier: 1,
    hpPerLevelBonus: 0,
    longRestHours: 8,
    skillChoice: {
      count: 1,
      options: ["adestrar_animais", "furtividade", "medicina", "natureza", "percepcao", "sobrevivencia"],
      label: "Instinto Natural (Tortuga): escolha 1 Perícia"
    },
    mechanics: {
      blocksArmor: true,
      naturalAcBase: 17,
      naturalAcAddDex: false,
      unarmedAttack: { name: "Garras", die: "1d6", damageType: "Cortante" }
    },
    traits: [
      {
        name: "Armadura Natural",
        desc: "Seu casco confere Classe de Armadura base fixa igual a 17 (seu modificador de Destreza não afeta esse valor). Você não pode vestir armaduras leves, médias ou pesadas, mas se estiver empunhando um Escudo, aplica o bônus dele normalmente."
      },
      {
        name: "Casco Defensivo",
        desc: "Como uma Ação, você se recolhe para dentro do casco: ganha +4 na CA e Vantagem em salvaguardas de Força e Constituição. Enquanto recolhido, fica Caído, seu deslocamento cai para 0 (não podendo aumentar), sofre Desvantagem em salvaguardas de Destreza, não pode usar Reações e a única ação possível é emergir usando uma Ação Bônus."
      },
      {
        name: "Garras",
        desc: "Você possui garras que podem ser usadas em golpes desarmados, causando dano Cortante igual a 1d6 + seu modificador de Força."
      },
      {
        name: "Instinto Natural",
        desc: "Você recebe proficiência em 1 perícia à escolha entre Adestrar Animais, Furtividade, Medicina, Natureza, Percepção ou Sobrevivência."
      },
      {
        name: "Prender a Respiração",
        desc: "Você consegue prender a respiração por até 1 hora."
      }
    ],
    innateSpells: [],
    resources: []
  });
})(window);
