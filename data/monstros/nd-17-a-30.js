/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 5, ENTREGA 67: BESTIÁRIO — ND 17 A 30 (TIER 4)
   Arquivo: data/monstros/nd-17-a-30.js
   Dependência: data/monstros/registro-monstros.js (LIVRO_ALMA_MONSTROS)
   Conteúdo: 10 Chefes Épicos e Lendários de Tier 4 (ND 17 a 30).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_MONSTROS || typeof global.LIVRO_ALMA_MONSTROS.registerMonsterPack !== "function") {
    console.error("LIVRO_ALMA_MONSTROS não encontrado. Carregue registro-monstros.js antes de nd-17-a-30.js.");
    return;
  }

  global.LIVRO_ALMA_MONSTROS.registerMonsterPack("Bestiário Tier 4 — ND 17 a 30 (10)", [
    {
      id: "cavaleiro_morte", name: "Cavaleiro da Morte", en: "Death Knight", size: "Médio", type: "Morto-Vivo", alignment: "Caótico e Mau",
      cr: "17", ac: 20, acNote: "Placas + Escudo", hp: 199, hpFormula: "21d8+105", speed: "9 m",
      attrs: { FOR: 20, DES: 11, CON: 20, INT: 12, SAB: 16, CAR: 18 },
      saves: "DES +6, SAB +9", immunities: "Necrótico, Veneno; Amedrontado, Envenenado, Exaustão",
      senses: "Visão no Escuro 36 m, Percepção passiva 13", languages: "Abissal, Comum", sprite: "deathknight",
      traits: [
        { name: "Resistência Lendária (3×/Dia)", desc: "Passa automaticamente em TR falho." },
        { name: "Resistência à Magia", desc: "Vantagem em TR contra magias." },
        { name: "Marechal dos Mortos-Vivos", desc: "Mortos-vivos aliados a 18 m têm Vantagem em ataques e TR." }
      ],
      reactions: ["Aparar: soma +6 na CA contra 1 ataque CaC."],
      actions: [
        { name: "Multiataque (3× Espada Profana)", atkBonus: 11, dmg: "2d6+5", dmgType: "Cortante", desc: "3 golpes (+11): 2d6+5 Cortante + 4d6 Necrótico cada!" },
        { name: "Orbe de Fogo Infernal (1×/Dia)", dmg: "10d6+10d6", dmgType: "Fogo", desc: "Esfera de 6 m a 36 m: TR DES CD 18 ou 10d6 Fogo + 10d6 Necrótico (metade em sucesso)!" }
      ],
      legendaryActions: ["Golpe Profano / Comando Sombrio / Avanço (3 usos/rodada)."]
    },
    {
      id: "dragao_vermelho_adulto", name: "Dragão Vermelho Adulto", en: "Adult Red Dragon", size: "Enorme", type: "Dragão", alignment: "Caótico e Mau",
      cr: "17", ac: 19, hp: 256, hpFormula: "19d12+133", speed: "12 m, Escalada 12 m, Voo 24 m", hasFly: true,
      attrs: { FOR: 27, DES: 10, CON: 25, INT: 16, SAB: 13, CAR: 23 },
      saves: "DES +6, SAB +7", skills: "Furtividade +6, Percepção +13", immunities: "Fogo",
      senses: "Percepção às Cegas 18 m, Visão no Escuro 36 m, Percepção passiva 23", languages: "Comum, Dracônico", sprite: "dragon",
      traits: [{ name: "Resistência Lendária (3×/Dia)", desc: "Passa automaticamente em TR falho." }],
      actions: [
        { name: "Multiataque (3× Dilacerar)", atkBonus: 14, dmg: "2d6+8", dmgType: "Cortante", desc: "3 ataques (+14, alcance 3 m, 2d6+8 Cortante + 2d6 Fogo cada)." },
        { name: "Sopro de Fogo (Recarga 5–6)", dmg: "17d6", dmgType: "Fogo", desc: "Cone de 18 m: TR DES CD 21 ou 17d6 Fogo (metade em sucesso)." }
      ],
      legendaryActions: ["Bote / Raio Ardente / Comando de Terror (3 usos/rodada)."]
    },
    {
      id: "demilich", name: "Demilich", en: "Demilich", size: "Miúdo", type: "Morto-Vivo", alignment: "Neutro e Mau",
      cr: "18", ac: 20, hp: 180, hpFormula: "32d4+100", speed: "1,5 m, Voo 9 m (paira)", hasFly: true,
      attrs: { FOR: 1, DES: 20, CON: 10, INT: 20, SAB: 17, CAR: 20 },
      saves: "CON +6, INT +11, SAB +9", resistances: "Físico (Cortante, Perfurante, Concussão)",
      immunities: "Necrótico, Psíquico, Veneno; Amedrontado, Atordoado, Cego, Enfeitiçado, Envenenado, Exaustão, Paralisado, Petrificado, Surdo",
      senses: "Visão Verdadeira 36 m, Percepção passiva 13", sprite: "vampire",
      traits: [{ name: "Resistência Lendária (3×/Dia)", desc: "Passa automaticamente em TR falho." }, { name: "Evasão", desc: "0 dano em sucesso de TR que daria metade." }],
      actions: [
        { name: "Multiataque (2× Explosão Necrótica)", atkBonus: 11, dmg: "4d12", dmgType: "Necrótico", desc: "2 raios (+11, 36 m, 4d12 Necrótico)." },
        { name: "Uivo (Recarga 5–6)", dmg: "20d6", dmgType: "Psíquico", desc: "Emanação de 9 m: TR CON CD 19 ou cai a 0 PV (se passar, fica Amedrontado e sofre 20d6 Psíquico)." }
      ],
      legendaryActions: ["Drenar Energia / Nuvem de Poeira / Voo Maldito (3 usos/rodada)."]
    },
    {
      id: "balor", name: "Balor", en: "Balor", size: "Enorme", type: "Corruptor", alignment: "Caótico e Mau",
      cr: "19", ac: 19, hp: 287, hpFormula: "23d12+138", speed: "12 m, Voo 24 m", hasFly: true,
      attrs: { FOR: 26, DES: 15, CON: 22, INT: 20, SAB: 16, CAR: 22 },
      saves: "CON +12, SAB +9", resistances: "Elétrico, Frio", immunities: "Fogo, Veneno; Envenenado",
      senses: "Visão Verdadeira 36 m, Percepção passiva 13", languages: "Abissal, Telepatia 36 m", sprite: "devil",
      traits: [
        { name: "Aura de Fogo", desc: "No início do turno do Balor, criaturas a 1,5 m sofrem 3d6 Fogo automático." },
        { name: "Morte Explosiva", desc: "Ao morrer, explode em esfera de 9 m (TR DES CD 20 ou 10d6 Fogo + 10d6 Energia!)." },
        { name: "Resistência à Magia", desc: "Vantagem em TR contra magias." }
      ],
      actions: [
        { name: "Multiataque (Espada Relâmpago + Chicote)", atkBonus: 14, dmg: "2d8+8", dmgType: "Elétrico", desc: "Espada (+14, 3 m, 2d8+8 + 3d8 Elétrico) + Chicote (+14, 9 m, 2d6+8 + 3d6 Fogo e puxa 7,5 m!)." }
      ]
    },
    {
      id: "diabo_profundezas", name: "Diabo das Profundezas", en: "Pit Fiend", size: "Grande", type: "Corruptor", alignment: "Leal e Mau",
      cr: "20", ac: 21, hp: 337, hpFormula: "27d10+189", speed: "9 m, Voo 18 m", hasFly: true,
      attrs: { FOR: 26, DES: 14, CON: 24, INT: 22, SAB: 18, CAR: 24 },
      saves: "DES +8, SAB +10", resistances: "Frio", immunities: "Fogo, Veneno; Envenenado",
      senses: "Visão Verdadeira 36 m, Percepção passiva 14", languages: "Infernal, Telepatia 36 m", sprite: "devil",
      traits: [{ name: "Aura de Medo", desc: "Inimigos que iniciam o turno a 6 m fazem TR SAB CD 21 ou ficam Amedrontados." }, { name: "Resistência à Magia", desc: "Vantagem em TR contra magias." }],
      actions: [
        { name: "Multiataque (Mordida + 2× Garra + Maça)", atkBonus: 14, dmg: "2d6+8", dmgType: "Fogo", desc: "Mordida (+14, 4d6+8 + veneno letal), 2 Garras (4d6+8) e Maça Infernal (2d6+8 + 6d6 Fogo) ou Bola de Fogo." }
      ]
    },
    {
      id: "lich", name: "Lich", en: "Lich", size: "Médio", type: "Morto-Vivo", alignment: "Neutro e Mau",
      cr: "21", ac: 20, acNote: "Armadura natural", hp: 315, hpFormula: "42d8+126", speed: "9 m",
      attrs: { FOR: 11, DES: 16, CON: 16, INT: 21, SAB: 14, CAR: 16 },
      saves: "DES +10, CON +10, INT +12, SAB +9", skills: "Arcanismo +19, História +12, Intuição +9, Percepção +9",
      resistances: "Elétrico, Frio", immunities: "Necrótico, Veneno; Amedrontado, Enfeitiçado, Envenenado, Exaustão, Paralisado",
      senses: "Visão Verdadeira 36 m, Percepção passiva 19", languages: "Todos", sprite: "vampire",
      traits: [
        { name: "Resistência Lendária (4×/Dia)", desc: "Passa automaticamente em TR falho." },
        { name: "Rejuvenescimento (Filactério)", desc: "Se o filactério estiver intacto, ganha um novo corpo em 1d10 dias." }
      ],
      actions: [
        { name: "Multiataque (3× Explosão Mística + Conjuração)", atkBonus: 12, dmg: "4d12+5", dmgType: "Energia", desc: "3 Explosões (+12, 36 m, 4d12+5 Energia/Necrótico) + Palavra de Poder Matar, Desintegrar, Dedo da Morte ou Bola de Fogo (CD 20)." }
      ],
      legendaryActions: ["Explosão Mística / Toque Paralisante / Teleporte Sombrio (3 usos/rodada)."]
    },
    {
      id: "solar", name: "Solar", en: "Solar", size: "Grande", type: "Celestial", alignment: "Leal e Bom",
      cr: "21", ac: 21, hp: 297, hpFormula: "22d10+176", speed: "15 m, Voo 45 m", hasFly: true,
      attrs: { FOR: 26, DES: 22, CON: 26, INT: 25, SAB: 25, CAR: 30 },
      saves: "INT +14, SAB +14", skills: "Percepção +14", immunities: "Veneno, Radiante; Amedrontado, Enfeitiçado, Envenenado, Exaustão",
      senses: "Visão Verdadeira 36 m, Percepção passiva 24", languages: "Todos, Telepatia 36 m", sprite: "boss_custom",
      traits: [{ name: "Resistência Lendária (4×/Dia)", desc: "Passa automaticamente em TR falho." }, { name: "Resistência à Magia", desc: "Vantagem em TR contra magias." }],
      actions: [
        { name: "Multiataque (2× Espada Grande / Arco Matador)", atkBonus: 15, dmg: "4d6+8", dmgType: "Radiante", desc: "Espada Grande (+15, 4d6+8 Cortante + 6d8 Radiante) OU Arco Longo (+13, 45/180 m, 2d8+6 + 6d8 Radiante; se ≤100 PV faz TR CON CD 21 ou MORRE!)." }
      ],
      legendaryActions: ["Teleporte 36 m / Explosão Ofuscante / Ataque com Espada Voadora (3 usos/rodada)."]
    },
    {
      id: "dragao_negro_anciao", name: "Dragão Negro Ancião", en: "Ancient Black Dragon", size: "Imenso", type: "Dragão", alignment: "Caótico e Mau",
      cr: "21", ac: 22, hp: 367, hpFormula: "21d20+147", speed: "12 m, Natação 12 m, Voo 24 m", hasFly: true, hasSwim: true,
      attrs: { FOR: 27, DES: 14, CON: 25, INT: 16, SAB: 15, CAR: 22 },
      saves: "DES +9, SAB +9", skills: "Furtividade +9, Percepção +16", immunities: "Ácido",
      senses: "Percepção às Cegas 18 m, Visão no Escuro 36 m, Percepção passiva 26", languages: "Comum, Dracônico", sprite: "dragon",
      traits: [{ name: "Resistência Lendária (4×/Dia)", desc: "Passa automaticamente em TR falho." }],
      actions: [
        { name: "Multiataque (3× Dilacerar)", atkBonus: 15, dmg: "2d8+8", dmgType: "Cortante", desc: "3 ataques (+15, alcance 4,5 m, 2d8+8 Cortante + 2d8 Ácido cada)." },
        { name: "Sopro Ácido (Recarga 5–6)", dmg: "15d8", dmgType: "Ácido", desc: "Linha de 27 m × 3 m: TR DES CD 22 ou 15d8 Ácido (metade em sucesso)." }
      ],
      legendaryActions: ["Nuvem Ácida / Bote / Escuridão (3 usos/rodada)."]
    },
    {
      id: "dragao_vermelho_anciao", name: "Dragão Vermelho Ancião", en: "Ancient Red Dragon", size: "Imenso", type: "Dragão", alignment: "Caótico e Mau",
      cr: "24", ac: 22, hp: 546, hpFormula: "28d20+252", speed: "12 m, Escalada 12 m, Voo 24 m", hasFly: true,
      attrs: { FOR: 30, DES: 10, CON: 29, INT: 18, SAB: 15, CAR: 27 },
      saves: "DES +7, SAB +9", skills: "Furtividade +7, Percepção +16", immunities: "Fogo",
      senses: "Percepção às Cegas 18 m, Visão no Escuro 36 m, Percepção passiva 26", languages: "Comum, Dracônico", sprite: "dragon",
      traits: [{ name: "Resistência Lendária (4×/Dia)", desc: "Passa automaticamente em TR falho." }],
      actions: [
        { name: "Multiataque (3× Dilacerar)", atkBonus: 17, dmg: "2d8+10", dmgType: "Cortante", desc: "3 ataques (+17, alcance 4,5 m, 2d8+10 Cortante + 3d6 Fogo cada)." },
        { name: "Sopro de Fogo (Recarga 5–6)", dmg: "26d6", dmgType: "Fogo", desc: "Cone de 27 m: TR DES CD 24 ou 26d6 Fogo (metade em sucesso)!" }
      ],
      legendaryActions: ["Raio Ardente / Comando de Terror / Bote (3 usos/rodada)."]
    },
    {
      id: "tarrasque", name: "Tarrasque", en: "Tarrasque", size: "Imenso", type: "Monstruosidade", alignment: "Imparcial",
      cr: "30", ac: 25, acNote: "Carapaça Reflexiva", hp: 697, hpFormula: "34d20+340", speed: "18 m, Escavação 12 m",
      attrs: { FOR: 30, DES: 11, CON: 30, INT: 3, SAB: 11, CAR: 11 },
      saves: "DES +9, INT +5, SAB +9", immunities: "Concussão/Cortante/Perfurante não mágico, Fogo, Veneno; Amedrontado, Enfeitiçado, Envenenado, Paralisado",
      senses: "Percepção às Cegas 36 m, Percepção passiva 10", sprite: "dragon",
      traits: [
        { name: "Carapaça Reflexiva", desc: "Imune a Mísseis Mágicos, magias de linha e ataques mágicos à distância (1–5 anula; 6 reflete de volta ao conjurador!)." },
        { name: "Resistência Lendária (6×/Dia)", desc: "Passa automaticamente em TR falho." },
        { name: "Monstro de Cerco", desc: "Causa dano dobrado a objetos e estruturas." }
      ],
      actions: [
        { name: "Multiataque (Mordida + 2× Garra + Cauda)", atkBonus: 19, dmg: "4d12+10", dmgType: "Perfurante", desc: "Mordida (+19, 4d12+10 + Engolir), 2 Garras (4d8+10) e Cauda (3d12+10 + derruba Caído)." },
        { name: "Rugido Trovejante (Recarga 5–6)", dmg: "12d12", dmgType: "Trovejante", desc: "Cone de 45 m: TR CON CD 27 ou 12d12 Trovejante e Surdo + Amedrontado!" }
      ],
      legendaryActions: ["Investida Sísmica / Golpe de Cauda / Ataque de Garra (3 usos/rodada)."]
    }
  ]);
})(window);
