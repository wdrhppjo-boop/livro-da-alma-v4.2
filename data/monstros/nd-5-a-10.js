/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 5, ENTREGA 65: BESTIÁRIO — ND 5 A 10 (TIER 2)
   Arquivo: data/monstros/nd-5-a-10.js
   Dependência: data/monstros/registro-monstros.js (LIVRO_ALMA_MONSTROS)
   Conteúdo: 14 Criaturas de Tier 2 (ND 5 a 10) — visíveis ao Mestre e Arena.
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_MONSTROS || typeof global.LIVRO_ALMA_MONSTROS.registerMonsterPack !== "function") {
    console.error("LIVRO_ALMA_MONSTROS não encontrado. Carregue registro-monstros.js antes de nd-5-a-10.js.");
    return;
  }

  global.LIVRO_ALMA_MONSTROS.registerMonsterPack("Bestiário Tier 2 — ND 5 a 10 (14)", [
    {
      id: "troll", name: "Troll", en: "Troll", size: "Grande", type: "Gigante", alignment: "Caótico e Mau",
      cr: "5", ac: 15, hp: 94, hpFormula: "9d10+45", speed: "9 m",
      attrs: { FOR: 18, DES: 13, CON: 20, INT: 7, SAB: 9, CAR: 7 },
      skills: "Percepção +5", senses: "Visão no Escuro 18 m, Percepção passiva 15", languages: "Gigante", sprite: "golem",
      traits: [{ name: "Regeneração", desc: "Recupera 15 PV no início de cada turno, exceto se sofreu dano de Ácido ou Fogo desde o último turno (só morre se começar com 0 PV sem regenerar)." }],
      actions: [{ name: "Multiataque (3× Dilacerar)", atkBonus: 7, dmg: "2d6+4", dmgType: "Cortante", desc: "Realiza 3 ataques de Dilacerar (+7, alcance 3 m, 2d6+4 Cortante cada)." }]
    },
    {
      id: "elemental_fogo", name: "Elemental do Fogo", en: "Fire Elemental", size: "Grande", type: "Elemental", alignment: "Neutro",
      cr: "5", ac: 13, hp: 93, hpFormula: "11d10+33", speed: "15 m",
      attrs: { FOR: 10, DES: 17, CON: 16, INT: 6, SAB: 10, CAR: 7 },
      resistances: "Concussão, Cortante, Perfurante", immunities: "Fogo, Veneno; Agarrado, Caído, Envenenado, Exaustão, Impedido, Inconsciente, Paralisado, Petrificado",
      senses: "Visão no Escuro 18 m, Percepção passiva 10", languages: "Primordial (Ígneo)", sprite: "devil",
      traits: [{ name: "Forma de Fogo", desc: "Atravessa criaturas causando 1d10 Fogo e incendiando (Queimando: 1d10 Fogo/turno); vulnerável a grandes volumes d'água." }],
      actions: [{ name: "Multiataque (2× Queimar)", atkBonus: 6, dmg: "2d6+3", dmgType: "Fogo", desc: "2 golpes flamejantes (+6, 2d6+3 Fogo + Queimando)." }]
    },
    {
      id: "elemental_terra", name: "Elemental da Terra", en: "Earth Elemental", size: "Grande", type: "Elemental", alignment: "Neutro",
      cr: "5", ac: 17, acNote: "Armadura natural", hp: 147, hpFormula: "14d10+70", speed: "9 m, Escavação 9 m",
      attrs: { FOR: 20, DES: 8, CON: 20, INT: 5, SAB: 10, CAR: 5 },
      vulnerabilities: "Trovejante", immunities: "Veneno; Envenenado, Exaustão, Paralisado, Petrificado, Inconsciente",
      senses: "Visão no Escuro 18 m, Sismoconsciência 18 m, Percepção passiva 10", languages: "Primordial (Terran)", sprite: "golem",
      traits: [{ name: "Monstro de Cerco", desc: "Causa dano dobrado a objetos e estruturas." }, { name: "Deslizar na Terra", desc: "Escava através de rocha e terra sem deixar túnel." }],
      actions: [{ name: "Multiataque (2× Pancada)", atkBonus: 8, dmg: "2d8+5", dmgType: "Concussão", desc: "2 golpes sísmicos (+8, alcance 3 m, 2d8+5 Concussão cada)." }]
    },
    {
      id: "aparicao", name: "Aparição (Wraith)", en: "Wraith", size: "Médio", type: "Morto-Vivo", alignment: "Neutro e Mau",
      cr: "5", ac: 13, hp: 67, hpFormula: "9d8+27", speed: "1,5 m, Voo 18 m (paira)", hasFly: true,
      attrs: { FOR: 6, DES: 16, CON: 16, INT: 12, SAB: 14, CAR: 15 },
      resistances: "Ácido, Elétrico, Fogo, Frio, Trovejante; físico não mágico", immunities: "Necrótico, Veneno; Agarrado, Caído, Enfeitiçado, Envenenado, Exaustão, Impedido, Paralisado, Petrificado",
      senses: "Visão no Escuro 18 m, Percepção passiva 12", languages: "Comum + 2 idiomas", sprite: "vampire",
      actions: [{ name: "Drenar Vida", atkBonus: 6, dmg: "4d8+3", dmgType: "Necrótico", desc: "Acerto: 4d8+3 Necrótico e TR CON CD 14 ou reduz PV Máximos no mesmo valor (morre se chegar a 0)." }]
    },
    {
      id: "medusa", name: "Medusa", en: "Medusa", size: "Médio", type: "Monstruosidade", alignment: "Leal e Mau",
      cr: "6", ac: 15, hp: 127, hpFormula: "17d8+51", speed: "9 m",
      attrs: { FOR: 10, DES: 17, CON: 16, INT: 12, SAB: 13, CAR: 15 },
      skills: "Enganação +5, Furtividade +6, Percepção +4", senses: "Visão no Escuro 45 m, Percepção passiva 14", languages: "Comum", sprite: "boss_custom",
      bonusActions: ["Olhar Petrificante: cone de 9 m — TR CON CD 13 ou fica Impedido (falha na 2ª rodada = Petrificado!)."],
      actions: [
        { name: "Multiataque (3× Garras ou Raio Venenoso)", atkBonus: 6, dmg: "2d6+3", dmgType: "Veneno", desc: "3 ataques: Garras (+6, 1d6+3 Cortante + 2d6 Veneno) ou Raio Venenoso (+5, 45 m, 2d8+2 Veneno)." }
      ]
    },
    {
      id: "quimera", name: "Quimera", en: "Chimera", size: "Grande", type: "Monstruosidade", alignment: "Caótico e Mau",
      cr: "6", ac: 14, hp: 114, hpFormula: "12d10+48", speed: "9 m, Voo 18 m", hasFly: true,
      attrs: { FOR: 19, DES: 11, CON: 19, INT: 3, SAB: 14, CAR: 10 },
      skills: "Percepção +8", senses: "Visão no Escuro 18 m, Percepção passiva 18", languages: "Entende Dracônico", sprite: "dragon",
      actions: [
        { name: "Multiataque (Chifrada + Garras + Sopro/Mordida)", atkBonus: 7, dmg: "2d6+4", dmgType: "Cortante", desc: "Realiza 1 Chifrada (1d12+4), 1 Garras (2d6+4) e 1 Mordida (2d6+4) ou Sopro de Fogo." },
        { name: "Sopro de Fogo (Recarga 5–6)", dmg: "7d8", dmgType: "Fogo", desc: "Cone de 4,5 m: TR DES CD 15 ou 7d8 Fogo (metade em sucesso)." }
      ]
    },
    {
      id: "devorador_mentes", name: "Devorador de Mentes", en: "Mind Flayer", size: "Médio", type: "Aberração", alignment: "Leal e Mau",
      cr: "7", ac: 15, acNote: "Peitoral", hp: 99, hpFormula: "18d8+18", speed: "9 m, Voo 4,5 m (paira)", hasFly: true,
      attrs: { FOR: 11, DES: 12, CON: 12, INT: 19, SAB: 17, CAR: 17 },
      saves: "INT +7, SAB +6, CAR +6", skills: "Arcanismo +7, Furtividade +4, Intuição +6, Percepção +6",
      resistances: "Psíquico", senses: "Visão no Escuro 36 m, Percepção passiva 16", languages: "Subterrâneo, Subcomum, Telepatia 36 m", sprite: "mindflayer",
      traits: [{ name: "Resistência à Magia", desc: "Vantagem em TR contra magias." }],
      actions: [
        { name: "Tentáculos", atkBonus: 7, dmg: "4d8+4", dmgType: "Psíquico", desc: "Acerto: 4d8+4 Psíquico e Agarrado + Atordoado (se já agarrado, pode Extrair Cérebro: 10d10 Perfurante!)." },
        { name: "Rajada Mental (Recarga 5–6)", dmg: "6d8+4", dmgType: "Psíquico", desc: "Cone de 18 m: TR INT CD 15 ou 6d8+4 Psíquico e Atordoado por 1 min!" }
      ]
    },
    {
      id: "gigante_pedra", name: "Gigante da Pedra", en: "Stone Giant", size: "Enorme", type: "Gigante", alignment: "Neutro",
      cr: "7", ac: 17, acNote: "Armadura natural", hp: 126, hpFormula: "11d12+55", speed: "12 m",
      attrs: { FOR: 23, DES: 15, CON: 20, INT: 10, SAB: 12, CAR: 9 },
      saves: "DES +5, CON +8, SAB +4", skills: "Atletismo +12, Furtividade +5, Percepção +4",
      senses: "Visão no Escuro 18 m, Percepção passiva 14", languages: "Gigante", sprite: "golem",
      reactions: ["Aparar Pedra: reduz dano de projétil físico em 1d10+6 e pode arremessá-lo de volta!"],
      actions: [
        { name: "Multiataque (2× Clava de Pedra)", atkBonus: 9, dmg: "3d8+6", dmgType: "Concussão", desc: "2 golpes de Clava (+9, alcance 4,5 m, 3d8+6 Concussão) ou Arremesso de Rocha (+9, 18/72 m, 3d10+6 + TR FOR CD 17 ou Caído)." }
      ]
    },
    {
      id: "dragao_negro_jovem", name: "Dragão Negro Jovem", en: "Young Black Dragon", size: "Grande", type: "Dragão", alignment: "Caótico e Mau",
      cr: "7", ac: 18, hp: 127, hpFormula: "15d10+45", speed: "12 m, Natação 12 m, Voo 24 m", hasFly: true, hasSwim: true,
      attrs: { FOR: 19, DES: 14, CON: 17, INT: 12, SAB: 11, CAR: 15 },
      saves: "DES +5, SAB +3", skills: "Furtividade +5, Percepção +6", immunities: "Ácido",
      senses: "Percepção às Cegas 9 m, Visão no Escuro 36 m, Percepção passiva 16", languages: "Comum, Dracônico", sprite: "dragon",
      traits: [{ name: "Anfíbio", desc: "Respira ar e água." }],
      actions: [
        { name: "Multiataque (3× Dilacerar)", atkBonus: 7, dmg: "2d4+4", dmgType: "Cortante", desc: "3 ataques (+7, 2d4+4 Cortante + 1d6 Ácido cada)." },
        { name: "Sopro Ácido (Recarga 5–6)", dmg: "12d8", dmgType: "Ácido", desc: "Linha de 9 m × 1,5 m: TR DES CD 14 ou 12d8 Ácido (metade em sucesso)." }
      ]
    },
    {
      id: "hidra", name: "Hidra", en: "Hydra", size: "Enorme", type: "Monstruosidade", alignment: "Imparcial",
      cr: "8", ac: 15, hp: 184, hpFormula: "16d12+80", speed: "12 m, Natação 12 m", hasSwim: true,
      attrs: { FOR: 20, DES: 12, CON: 20, INT: 2, SAB: 10, CAR: 7 },
      skills: "Percepção +6", immunities: "Amedrontado, Cego, Enfeitiçado, Inconsciente, Surdo, Atordoado",
      senses: "Visão no Escuro 18 m, Percepção passiva 16", sprite: "dragon",
      traits: [{ name: "Múltiplas Cabeças (5)", desc: "A cada 25 de dano num turno perde 1 cabeça; se não sofreu Fogo, nascem 2 cabeças novas (+20 PV cada)!" }],
      actions: [{ name: "Multiataque (1 Mordida/Cabeça)", atkBonus: 8, dmg: "1d10+5", dmgType: "Perfurante", desc: "5 mordidas (+8, alcance 3 m, 1d10+5 Perfurante cada)." }]
    },
    {
      id: "assassino", name: "Assassino", en: "Assassin", size: "Médio", type: "Humanoide", alignment: "Qualquer",
      cr: "8", ac: 16, acNote: "Couro Batido", hp: 97, hpFormula: "15d8+30", speed: "9 m",
      attrs: { FOR: 11, DES: 18, CON: 14, INT: 13, SAB: 11, CAR: 10 },
      saves: "DES +7, INT +4", skills: "Acrobacia +7, Furtividade +10, Percepção +6", resistances: "Veneno",
      senses: "Percepção passiva 16", languages: "Comum, Gíria de Ladrão", sprite: "deathknight",
      traits: [{ name: "Evasão", desc: "0 dano em sucesso de TR DES." }],
      actions: [
        { name: "Multiataque (3× Espada Curta ou Besta Leve)", atkBonus: 7, dmg: "1d6+4", dmgType: "Perfurante", desc: "3 ataques (+7): 1d6+4 Perfurante + 5d6 Veneno (1×/turno; ignora resistência)." }
      ]
    },
    {
      id: "glabrezu", name: "Glabrezu (Demônio)", en: "Glabrezu", size: "Grande", type: "Corruptor", alignment: "Caótico e Mau",
      cr: "9", ac: 17, hp: 189, hpFormula: "18d10+90", speed: "12 m",
      attrs: { FOR: 20, DES: 15, CON: 21, INT: 19, SAB: 17, CAR: 16 },
      saves: "FOR +9, CON +9, SAB +7, CAR +7", resistances: "Elétrico, Fogo, Frio", immunities: "Veneno; Envenenado",
      senses: "Visão Verdadeira 36 m, Percepção passiva 13", languages: "Abissal, Telepatia 36 m", sprite: "devil",
      traits: [{ name: "Resistência à Magia", desc: "Vantagem em TR contra magias." }],
      actions: [
        { name: "Multiataque (2× Pinças + 1 Magia)", atkBonus: 9, dmg: "2d10+5", dmgType: "Concussão", desc: "2 pinçadas (+9, alcance 3 m, 2d10+5 + Agarrado CD 15) + conjura Escuridão/Dissipar/Palavra de Poder Atordoar." }
      ]
    },
    {
      id: "abolete", name: "Aboleth", en: "Aboleth", size: "Grande", type: "Aberração", alignment: "Leal e Mau",
      cr: "10", ac: 17, hp: 150, hpFormula: "20d10+40", speed: "3 m, Natação 12 m", hasSwim: true,
      attrs: { FOR: 21, DES: 9, CON: 15, INT: 18, SAB: 15, CAR: 18 },
      saves: "DEX +3, CON +6, INT +8, SAB +6", skills: "História +12, Percepção +10",
      senses: "Visão no Escuro 36 m, Percepção passiva 20", languages: "Subterrâneo, Telepatia 36 m", sprite: "mindflayer",
      traits: [{ name: "Resistência Lendária (3×/Dia)", desc: "Pode escolher passar em um TR falho." }, { name: "Nuvem de Muco", desc: "Submerso, criaturas a 1,5 m fazem TR CON CD 14 ou só respiram água." }],
      actions: [
        { name: "Multiataque (2× Tentáculo + Drenar)", atkBonus: 9, dmg: "2d6+5", dmgType: "Concussão", desc: "2 tentáculos (+9, alcance 4,5 m, 2d6+5 Concussão + 1d6 Psíquico) + Dominar Mente (TR SAB CD 16)." }
      ],
      legendaryActions: ["Flagelo (1 ação): faz 1 ataque de Tentáculo ou Drenar Psíquico (3d6 Psíquico e recupera PV)."]
    },
    {
      id: "dragao_vermelho_jovem", name: "Dragão Vermelho Jovem", en: "Young Red Dragon", size: "Grande", type: "Dragão", alignment: "Caótico e Mau",
      cr: "10", ac: 18, hp: 178, hpFormula: "17d10+85", speed: "12 m, Escalada 12 m, Voo 24 m", hasFly: true,
      attrs: { FOR: 23, DES: 10, CON: 21, INT: 14, SAB: 11, CAR: 19 },
      saves: "DES +4, SAB +4", skills: "Furtividade +4, Percepção +8", immunities: "Fogo",
      senses: "Percepção às Cegas 9 m, Visão no Escuro 36 m, Percepção passiva 18", languages: "Comum, Dracônico", sprite: "dragon",
      actions: [
        { name: "Multiataque (3× Dilacerar)", atkBonus: 10, dmg: "2d6+6", dmgType: "Cortante", desc: "3 ataques (+10, alcance 3 m, 2d6+6 Cortante + 1d6 Fogo cada)." },
        { name: "Sopro de Fogo (Recarga 5–6)", dmg: "16d6", dmgType: "Fogo", desc: "Cone de 9 m: TR DES CD 17 ou 16d6 Fogo (metade em sucesso)." }
      ]
    }
  ]);
})(window);
