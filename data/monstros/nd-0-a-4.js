/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 5, ENTREGA 64: BESTIÁRIO — ND 0 A 4 (TIER 1)
   Arquivo: data/monstros/nd-0-a-4.js
   Dependência: data/monstros/registro-monstros.js (LIVRO_ALMA_MONSTROS)
   Conteúdo: 14 Criaturas de Tier 1 (ND 1/8 a 4) — visíveis ao Mestre e Arena.
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_MONSTROS || typeof global.LIVRO_ALMA_MONSTROS.registerMonsterPack !== "function") {
    console.error("LIVRO_ALMA_MONSTROS não encontrado. Carregue registro-monstros.js antes de nd-0-a-4.js.");
    return;
  }

  global.LIVRO_ALMA_MONSTROS.registerMonsterPack("Bestiário Tier 1 — ND 0 a 4 (14)", [
    {
      id: "bandido", name: "Bandido", en: "Bandit", size: "Médio", type: "Humanoide", alignment: "Qualquer",
      cr: "1/8", ac: 12, acNote: "Armadura de Couro", hp: 11, hpFormula: "2d8+2", speed: "9 m",
      attrs: { FOR: 11, DES: 12, CON: 12, INT: 10, SAB: 10, CAR: 10 },
      senses: "Percepção passiva 10", languages: "Comum", sprite: "goblin",
      actions: [
        { name: "Cimitarra", atkBonus: 3, dmg: "1d6+1", dmgType: "Cortante", desc: "Ataque CaC: +3, alcance 1,5 m. Acerto: 1d6+1 Cortante." },
        { name: "Besta Leve", atkBonus: 3, dmg: "1d8+1", dmgType: "Perfurante", desc: "Ataque à distância: +3, 24/96 m. Acerto: 1d8+1 Perfurante." }
      ]
    },
    {
      id: "kobold_guerreiro", name: "Kobold Guerreiro", en: "Kobold Warrior", size: "Pequeno", type: "Dragão", alignment: "Neutro",
      cr: "1/8", ac: 14, hp: 7, hpFormula: "3d6-3", speed: "9 m",
      attrs: { FOR: 7, DES: 15, CON: 9, INT: 8, SAB: 7, CAR: 8 },
      senses: "Visão no Escuro 18 m, Percepção passiva 8", languages: "Comum, Dracônico", sprite: "goblin",
      traits: [
        { name: "Táticas de Matilha", desc: "Vantagem em ataques quando um aliado não Incapacitado estiver a 1,5 m do alvo." },
        { name: "Sensibilidade à Luz Solar", desc: "Desvantagem em ataques e Percepção visual sob luz solar direta." }
      ],
      actions: [{ name: "Adaga", atkBonus: 4, dmg: "1d4+2", dmgType: "Perfurante", desc: "Ataque CaC ou Arremesso (6/18 m): +4. Acerto: 1d4+2 Perfurante." }]
    },
    {
      id: "esqueleto", name: "Esqueleto", en: "Skeleton", size: "Médio", type: "Morto-Vivo", alignment: "Leal e Mau",
      cr: "1/4", ac: 14, acNote: "Restos de armadura", hp: 13, hpFormula: "2d8+4", speed: "9 m",
      attrs: { FOR: 10, DES: 16, CON: 15, INT: 6, SAB: 8, CAR: 5 },
      vulnerabilities: "Concussão", immunities: "Veneno; Exaustão, Envenenado",
      senses: "Visão no Escuro 18 m, Percepção passiva 9", languages: "Entende os idiomas que conhecia em vida", sprite: "vampire",
      actions: [
        { name: "Espada Curta", atkBonus: 5, dmg: "1d6+3", dmgType: "Perfurante", desc: "Ataque CaC: +5, alcance 1,5 m. Acerto: 1d6+3 Perfurante." },
        { name: "Arco Curto", atkBonus: 5, dmg: "1d6+3", dmgType: "Perfurante", desc: "Ataque à distância: +5, 24/96 m. Acerto: 1d6+3 Perfurante." }
      ]
    },
    {
      id: "goblin_guerreiro", name: "Goblin Guerreiro", en: "Goblin Warrior", size: "Pequeno", type: "Feérico", alignment: "Caótico e Neutro",
      cr: "1/4", ac: 15, acNote: "Couro + Escudo", hp: 10, hpFormula: "3d6", speed: "9 m",
      attrs: { FOR: 8, DES: 15, CON: 10, INT: 10, SAB: 8, CAR: 8 },
      skills: "Furtividade +6", senses: "Visão no Escuro 18 m, Percepção passiva 9", languages: "Comum, Goblin", sprite: "goblin",
      bonusActions: ["Fuga Ágil: realiza Desengajar ou Esconder-se como Ação Bônus."],
      actions: [
        { name: "Cimitarra", atkBonus: 4, dmg: "1d6+2", dmgType: "Cortante", desc: "Acerto: 1d6+2 Cortante (+1d4 se atacou com Vantagem)." },
        { name: "Arco Curto", atkBonus: 4, dmg: "1d6+2", dmgType: "Perfurante", desc: "Ataque à distância (24/96 m): 1d6+2 Perfurante." }
      ]
    },
    {
      id: "zumbi", name: "Zumbi", en: "Zombie", size: "Médio", type: "Morto-Vivo", alignment: "Neutro e Mau",
      cr: "1/4", ac: 8, hp: 15, hpFormula: "2d8+6", speed: "6 m",
      attrs: { FOR: 13, DES: 6, CON: 16, INT: 3, SAB: 6, CAR: 5 },
      saves: "SAB +0", immunities: "Veneno; Exaustão, Envenenado",
      senses: "Visão no Escuro 18 m, Percepção passiva 8", sprite: "vampire",
      traits: [{ name: "Fortitude Morta-Viva", desc: "Ao cair a 0 PV (exceto dano Radiante ou Crítico), TR CON CD 5 + dano sofrido para permanecer com 1 PV." }],
      actions: [{ name: "Pancada", atkBonus: 3, dmg: "1d8+1", dmgType: "Concussão", desc: "Ataque CaC: +3, alcance 1,5 m. Acerto: 1d8+1 Concussão." }]
    },
    {
      id: "hobgoblin_guerreiro", name: "Hobgoblin Guerreiro", en: "Hobgoblin Warrior", size: "Médio", type: "Feérico", alignment: "Leal e Mau",
      cr: "1/2", ac: 18, acNote: "Cota de Malha + Escudo", hp: 11, hpFormula: "2d8+2", speed: "9 m",
      attrs: { FOR: 13, DES: 12, CON: 12, INT: 10, SAB: 10, CAR: 9 },
      senses: "Visão no Escuro 18 m, Percepção passiva 10", languages: "Comum, Goblin", sprite: "goblin",
      traits: [{ name: "Vantagem Marcial", desc: "1×/turno causa +2d6 extras ao acertar criatura com aliado do hobgoblin a 1,5 m." }],
      actions: [
        { name: "Espada Longa", atkBonus: 3, dmg: "1d8+1", dmgType: "Cortante", desc: "Acerto: 1d8+1 Cortante (+2d6 Vantagem Marcial)." },
        { name: "Arco Longo", atkBonus: 3, dmg: "1d8+1", dmgType: "Perfurante", desc: "Ataque à distância (45/180 m): 1d8+1 Perfurante." }
      ]
    },
    {
      id: "sombra", name: "Sombra", en: "Shadow", size: "Médio", type: "Morto-Vivo", alignment: "Caótico e Mau",
      cr: "1/2", ac: 12, hp: 27, hpFormula: "5d8+5", speed: "12 m",
      attrs: { FOR: 6, DES: 14, CON: 13, INT: 6, SAB: 10, CAR: 8 },
      skills: "Furtividade +6", vulnerabilities: "Radiante", resistances: "Ácido, Elétrico, Fogo, Frio, Trovejante",
      immunities: "Necrótico, Veneno; Agarrado, Amedrontado, Envenenado, Exaustão, Impedido, Paralisado, Petrificado",
      senses: "Visão no Escuro 18 m, Percepção passiva 10", sprite: "vampire",
      traits: [{ name: "Amorfo", desc: "Atravessa frestas de 2,5 cm sem se espremer." }],
      actions: [{ name: "Drenar Força", atkBonus: 4, dmg: "2d6+2", dmgType: "Necrótico", desc: "Acerto: 2d6+2 Necrótico e reduz a Força do alvo em 1d4 (morre se chegar a 0 FOR!)." }]
    },
    {
      id: "bugbear_guerreiro", name: "Bugbear Guerreiro", en: "Bugbear Warrior", size: "Médio", type: "Feérico", alignment: "Caótico e Mau",
      cr: "1", ac: 14, acNote: "Gibão de Peles", hp: 33, hpFormula: "6d8+6", speed: "9 m",
      attrs: { FOR: 15, DES: 14, CON: 13, INT: 8, SAB: 11, CAR: 9 },
      skills: "Furtividade +6, Sobrevivência +2", senses: "Visão no Escuro 18 m, Percepção passiva 10", languages: "Comum, Goblin", sprite: "goblin",
      traits: [{ name: "Abduzir", desc: "Não perde deslocamento arrastando criatura Média− agarrada." }],
      actions: [
        { name: "Agarrar (Alcance 3 m)", atkBonus: 4, dmg: "2d6+2", dmgType: "Concussão", desc: "Acerto: 2d6+2 Concussão e o alvo Médio− fica Agarrado (CD 12)." },
        { name: "Dardo/Machadinha", atkBonus: 4, dmg: "3d6+2", dmgType: "Perfurante", desc: "Acerto: 3d6+2 Perfurante (alcance 9/36 m)." }
      ]
    },
    {
      id: "carnical", name: "Carniçal", en: "Ghoul", size: "Médio", type: "Morto-Vivo", alignment: "Caótico e Mau",
      cr: "1", ac: 12, hp: 22, hpFormula: "5d8", speed: "9 m",
      attrs: { FOR: 13, DES: 15, CON: 10, INT: 7, SAB: 10, CAR: 6 },
      immunities: "Veneno; Enfeitiçado, Exaustão, Envenenado",
      senses: "Visão no Escuro 18 m, Percepção passiva 10", languages: "Comum", sprite: "vampire",
      actions: [
        { name: "Multiataque (2× Garra)", atkBonus: 4, dmg: "1d4+2", dmgType: "Cortante", desc: "2 garras: +4, 1d4+2 Cortante e TR CON CD 10 ou Paralisado até fim do próximo turno!" },
        { name: "Mordida", atkBonus: 4, dmg: "1d6+2", dmgType: "Perfurante", desc: "Acerto: 1d6+2 Perfurante + 1d6 Necrótico." }
      ]
    },
    {
      id: "mimico", name: "Mímico", en: "Mimic", size: "Médio", type: "Monstruosidade", alignment: "Neutro",
      cr: "2", ac: 12, hp: 58, hpFormula: "9d8+18", speed: "4,5 m",
      attrs: { FOR: 17, DES: 12, CON: 15, INT: 5, SAB: 13, CAR: 8 },
      skills: "Furtividade +5", immunities: "Ácido; Caído",
      senses: "Visão no Escuro 18 m, Percepção passiva 11", sprite: "owlbear",
      traits: [{ name: "Adesivo", desc: "Qualquer criatura que toque o Mímico em forma de objeto fica automaticamente Agarrada (escapar CD 13)." }],
      actions: [
        { name: "Mordida", atkBonus: 5, dmg: "1d8+3", dmgType: "Perfurante", desc: "Acerto: 1d8+3 Perfurante + 1d8 Ácido." },
        { name: "Pseudópode", atkBonus: 5, dmg: "1d8+3", dmgType: "Concussão", desc: "Acerto: 1d8+3 Concussão + 1d8 Ácido e Agarrado (CD 13)." }
      ]
    },
    {
      id: "ogro", name: "Ogro", en: "Ogre", size: "Grande", type: "Gigante", alignment: "Caótico e Mau",
      cr: "2", ac: 11, acNote: "Gibão de Peles", hp: 68, hpFormula: "8d10+24", speed: "12 m",
      attrs: { FOR: 19, DES: 8, CON: 16, INT: 5, SAB: 7, CAR: 7 },
      senses: "Visão no Escuro 18 m, Percepção passiva 8", languages: "Comum, Gigante", sprite: "golem",
      actions: [
        { name: "Clava Grande", atkBonus: 6, dmg: "2d8+4", dmgType: "Concussão", desc: "Ataque CaC: +6, alcance 1,5 m. Acerto: 2d8+4 Concussão." },
        { name: "Azagaia", atkBonus: 6, dmg: "2d6+4", dmgType: "Perfurante", desc: "Ataque CaC ou 9/36 m: +6. Acerto: 2d6+4 Perfurante." }
      ]
    },
    {
      id: "urso_coruja", name: "Urso-Coruja", en: "Owlbear", size: "Grande", type: "Monstruosidade", alignment: "Imparcial",
      cr: "3", ac: 13, hp: 59, hpFormula: "7d10+21", speed: "12 m",
      attrs: { FOR: 20, DES: 12, CON: 17, INT: 3, SAB: 12, CAR: 7 },
      skills: "Percepção +5", senses: "Visão no Escuro 18 m, Percepção passiva 15", sprite: "owlbear",
      actions: [{ name: "Multiataque (2× Dilacerar)", atkBonus: 7, dmg: "2d8+5", dmgType: "Cortante", desc: "Faz 2 golpes ferozes (+7, 2d8+5 Cortante cada)." }]
    },
    {
      id: "manticora", name: "Manticora", en: "Manticore", size: "Grande", type: "Monstruosidade", alignment: "Leal e Mau",
      cr: "3", ac: 14, hp: 68, hpFormula: "8d10+24", speed: "9 m, Voo 15 m", hasFly: true,
      attrs: { FOR: 17, DES: 16, CON: 17, INT: 7, SAB: 12, CAR: 8 },
      senses: "Visão no Escuro 18 m, Percepção passiva 11", languages: "Comum", sprite: "owlbear",
      actions: [
        { name: "Multiataque (3× Dilacerar ou Espinhos)", atkBonus: 5, dmg: "1d8+3", dmgType: "Perfurante", desc: "3 ataques de Dilacerar (+5, 1d8+3) ou Espinhos da Cauda (+5, 30/60 m, 1d8+3 Perfurante; 24 espinhos/dia)." }
      ]
    },
    {
      id: "banshee", name: "Banshee", en: "Banshee", size: "Médio", type: "Morto-Vivo", alignment: "Caótico e Mau",
      cr: "4", ac: 12, hp: 54, hpFormula: "12d8", speed: "1,5 m, Voo 12 m (paira)", hasFly: true,
      attrs: { FOR: 1, DES: 14, CON: 10, INT: 12, SAB: 11, CAR: 17 },
      saves: "SAB +2", resistances: "Ácido, Elétrico, Fogo, Trovejante",
      immunities: "Frio, Necrótico, Veneno; Amedrontado, Enfeitiçado, Envenenado, Exaustão, Paralisado, Petrificado",
      senses: "Visão no Escuro 18 m, Percepção passiva 10", languages: "Comum, Élfico", sprite: "vampire",
      traits: [{ name: "Movimento Incorpóreo", desc: "Atravessa criaturas e objetos sólidos (sofre 1d10 Energia se encerrar turno dentro de objeto)." }],
      actions: [
        { name: "Toque Corruptor", atkBonus: 5, dmg: "3d6+3", dmgType: "Necrótico", desc: "Ataque CaC: +5. Acerto: 3d6+3 Necrótico." },
        { name: "Lamento (1×/Dia)", dmg: "3d6", dmgType: "Psíquico", desc: "Criaturas a 9 m que ouvirem fazem TR CON CD 13: em falha caem a 0 PV! (3d6 Psíquico em sucesso)." }
      ]
    }
  ]);
})(window);
