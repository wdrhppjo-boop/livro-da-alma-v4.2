/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 5, ENTREGA 66: BESTIÁRIO — ND 11 A 16 (TIER 3)
   Arquivo: data/monstros/nd-11-a-16.js
   Dependência: data/monstros/registro-monstros.js (LIVRO_ALMA_MONSTROS)
   Conteúdo: 12 Criaturas de Tier 3 (ND 11 a 16) — visíveis ao Mestre e Arena.
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_MONSTROS || typeof global.LIVRO_ALMA_MONSTROS.registerMonsterPack !== "function") {
    console.error("LIVRO_ALMA_MONSTROS não encontrado. Carregue registro-monstros.js antes de nd-11-a-16.js.");
    return;
  }

  global.LIVRO_ALMA_MONSTROS.registerMonsterPack("Bestiário Tier 3 — ND 11 a 16 (12)", [
    {
      id: "behir", name: "Behir", en: "Behir", size: "Enorme", type: "Monstruosidade", alignment: "Neutro e Mau",
      cr: "11", ac: 17, hp: 168, hpFormula: "16d12+64", speed: "15 m, Escalada 15 m",
      attrs: { FOR: 23, DES: 16, CON: 18, INT: 7, SAB: 14, CAR: 12 },
      skills: "Furtividade +7, Percepção +6", immunities: "Elétrico",
      senses: "Visão no Escuro 27 m, Percepção passiva 16", languages: "Dracônico", sprite: "dragon",
      actions: [
        { name: "Multiataque (Mordida + Constrição)", atkBonus: 10, dmg: "2d12+6", dmgType: "Perfurante", desc: "Mordida (+10, 2d12+6) + Constrição (+10, 4d10+6 Concussão + Agarrado/Engolir)." },
        { name: "Sopro Elétrico (Recarga 5–6)", dmg: "12d10", dmgType: "Elétrico", desc: "Linha de 6 m × 1,5 m: TR DES CD 16 ou 12d10 Elétrico (metade em sucesso)." }
      ]
    },
    {
      id: "diabo_chifres", name: "Diabo de Chifres", en: "Horned Devil", size: "Grande", type: "Corruptor", alignment: "Leal e Mau",
      cr: "11", ac: 18, hp: 199, hpFormula: "19d10+95", speed: "9 m, Voo 18 m", hasFly: true,
      attrs: { FOR: 22, DES: 17, CON: 21, INT: 12, SAB: 16, CAR: 18 },
      saves: "FOR +10, DES +7, SAB +7, CAR +8", resistances: "Frio", immunities: "Fogo, Veneno; Envenenado",
      senses: "Visão no Escuro 36 m (vê em escuridão mágica), Percepção passiva 13", languages: "Infernal, Telepatia 36 m", sprite: "devil",
      traits: [{ name: "Resistência à Magia", desc: "Vantagem em TR contra magias." }],
      actions: [
        { name: "Multiataque (3× Forcado/Cauda/Chama)", atkBonus: 10, dmg: "2d8+6", dmgType: "Perfurante", desc: "2 golpes de Forcado Infernal (+10, 3 m, 2d8+6) + 1 Cauda (+10, 1d8+6 + ferida sangrante 3d6/turno) ou Arremessar Chama (4d8 Fogo)." }
      ]
    },
    {
      id: "arquimago", name: "Arquimago", en: "Archmage", size: "Médio", type: "Humanoide", alignment: "Qualquer",
      cr: "12", ac: 17, acNote: "Armadura Arcana", hp: 170, hpFormula: "31d8+31", speed: "9 m",
      attrs: { FOR: 10, DES: 14, CON: 12, INT: 20, SAB: 15, CAR: 16 },
      saves: "INT +9, SAB +6", skills: "Arcanismo +13, História +9, Percepção +6", resistances: "Psíquico",
      senses: "Percepção passiva 16", languages: "Comum + 5 idiomas", sprite: "boss_custom",
      traits: [{ name: "Resistência à Magia", desc: "Vantagem em TR contra magias." }],
      reactions: ["Escudo Arcano (+5 CA) ou Contramagia (3×/Dia)."],
      actions: [
        { name: "Multiataque (4× Explosão Arcana)", atkBonus: 9, dmg: "4d10+5", dmgType: "Energia", desc: "4 rajadas (+9, 36 m, 4d10+5 Energia cada) OU conjura Cone de Frio / Bola de Fogo / Relâmpago / Parar o Tempo (CD 17)." }
      ]
    },
    {
      id: "erinia", name: "Erínia (Diabo)", en: "Erinyes", size: "Médio", type: "Corruptor", alignment: "Leal e Mau",
      cr: "12", ac: 18, acNote: "Armadura de Placas", hp: 178, hpFormula: "21d8+84", speed: "9 m, Voo 18 m", hasFly: true,
      attrs: { FOR: 18, DES: 16, CON: 18, INT: 14, SAB: 14, CAR: 18 },
      saves: "DES +7, CON +8, CAR +8", resistances: "Frio", immunities: "Fogo, Veneno; Envenenado",
      senses: "Visão Verdadeira 36 m, Percepção passiva 16", languages: "Infernal, Telepatia 36 m", sprite: "devil",
      traits: [{ name: "Resistência à Magia", desc: "Vantagem em TR contra magias." }],
      reactions: ["Aparar: soma +4 na CA contra 1 ataque CaC que a atingiria."],
      actions: [{ name: "Multiataque (3× Espada Envenenada)", atkBonus: 8, dmg: "1d8+4", dmgType: "Cortante", desc: "3 golpes (+8): 1d8+4 Cortante + 3d8 Veneno (ou Corda Enredante que impõe Impedido)." }]
    },
    {
      id: "observador", name: "Observador (Beholder)", en: "Beholder", size: "Grande", type: "Aberração", alignment: "Leal e Mau",
      cr: "13", ac: 18, hp: 190, hpFormula: "20d10+80", speed: "1,5 m, Voo 6 m (paira)", hasFly: true,
      attrs: { FOR: 16, DES: 14, CON: 18, INT: 17, SAB: 15, CAR: 17 },
      saves: "CON +9, SAB +7", skills: "Percepção +12", immunities: "Caído",
      senses: "Visão no Escuro 36 m, Percepção passiva 22", languages: "Subterrâneo, Subcomum", sprite: "beholder",
      traits: [{ name: "Cone Antimagia", desc: "Cone de 45 m à frente do olho central suprime TODA magia como Campo Antimagia!" }],
      actions: [
        { name: "Raios Oculares (3 Raios aleatórios d10)", atkBonus: 8, dmg: "10d8", dmgType: "Energia", desc: "Dispara 3 raios (CD 16): Encanto, Paralisia, Medo, Lentidão, Enervação (8d8 Necrótico), Telecinésia, Sono, Petrificação, Desintegrar (10d8 Energia) ou Morte (10d10 Necrótico)." }
      ],
      legendaryActions: ["Raio Ocular (3×/rodada): dispara 1 raio ocular aleatório ao fim do turno de outro combatente."]
    },
    {
      id: "vampiro", name: "Vampiro", en: "Vampire", size: "Médio", type: "Morto-Vivo", alignment: "Leal e Mau",
      cr: "13", ac: 16, hp: 195, hpFormula: "23d8+92", speed: "12 m, Escalada 12 m",
      attrs: { FOR: 18, DES: 18, CON: 18, INT: 17, SAB: 15, CAR: 18 },
      saves: "DES +9, CON +9, SAB +7, CAR +9", skills: "Furtividade +9, Percepção +7", resistances: "Necrótico",
      senses: "Visão no Escuro 36 m, Percepção passiva 17", languages: "Comum + 2 idiomas", sprite: "vampire",
      traits: [
        { name: "Resistência Lendária (3×/Dia)", desc: "Passa automaticamente em TR falho." },
        { name: "Regeneração Sombria", desc: "Recupera 20 PV no início do turno se não estiver sob Luz Solar ou Água Corrente." }
      ],
      actions: [
        { name: "Multiataque (2× Garra + Mordida)", atkBonus: 9, dmg: "2d4+4", dmgType: "Cortante", desc: "Garras (+9, 2d4+4 + Agarrado CD 14) + Mordida (+9, 1d6+4 + 3d6 Necrótico reduzindo PV Máximos e curando o Vampiro!)." },
        { name: "Encantar (Bônus)", desc: "TR SAB CD 17 ou Enfeitiçado por 24 horas." }
      ],
      legendaryActions: ["Ataque Sombrio / Movimento Sem AdO / Mordida (3 usos/rodada)."]
    },
    {
      id: "dragao_branco_adulto", name: "Dragão Branco Adulto", en: "Adult White Dragon", size: "Enorme", type: "Dragão", alignment: "Caótico e Mau",
      cr: "13", ac: 18, hp: 200, hpFormula: "16d12+96", speed: "12 m, Escavação 9 m, Natação 12 m, Voo 24 m", hasFly: true, hasSwim: true,
      attrs: { FOR: 22, DES: 10, CON: 22, INT: 8, SAB: 12, CAR: 12 },
      saves: "DES +5, SAB +6", skills: "Furtividade +5, Percepção +11", immunities: "Frio",
      senses: "Percepção às Cegas 18 m, Visão no Escuro 36 m, Percepção passiva 21", languages: "Comum, Dracônico", sprite: "dragon",
      traits: [{ name: "Resistência Lendária (3×/Dia)", desc: "Passa automaticamente em TR falho." }],
      actions: [
        { name: "Multiataque (3× Dilacerar)", atkBonus: 11, dmg: "2d6+6", dmgType: "Cortante", desc: "3 ataques (+11, alcance 3 m, 2d6+6 Cortante + 1d8 Frio cada)." },
        { name: "Sopro de Frio (Recarga 5–6)", dmg: "12d8", dmgType: "Frio", desc: "Cone de 18 m: TR CON CD 19 ou 12d8 Frio (metade em sucesso)." }
      ],
      legendaryActions: ["Investida Gélida / Explosão de Geada / Bote (3 usos/rodada)."]
    },
    {
      id: "dragao_negro_adulto", name: "Dragão Negro Adulto", en: "Adult Black Dragon", size: "Enorme", type: "Dragão", alignment: "Caótico e Mau",
      cr: "14", ac: 19, hp: 195, hpFormula: "17d12+85", speed: "12 m, Natação 12 m, Voo 24 m", hasFly: true, hasSwim: true,
      attrs: { FOR: 23, DES: 14, CON: 21, INT: 14, SAB: 13, CAR: 19 },
      saves: "DES +7, SAB +6", skills: "Furtividade +7, Percepção +11", immunities: "Ácido",
      senses: "Percepção às Cegas 18 m, Visão no Escuro 36 m, Percepção passiva 21", languages: "Comum, Dracônico", sprite: "dragon",
      traits: [{ name: "Resistência Lendária (3×/Dia)", desc: "Passa automaticamente em TR falho." }],
      actions: [
        { name: "Multiataque (3× Dilacerar)", atkBonus: 11, dmg: "2d6+6", dmgType: "Cortante", desc: "3 golpes (+11, 2d6+6 Cortante + 1d8 Ácido cada)." },
        { name: "Sopro Ácido (Recarga 5–6)", dmg: "12d8", dmgType: "Ácido", desc: "Linha de 18 m × 1,5 m: TR DES CD 18 ou 12d8 Ácido (metade em sucesso)." }
      ],
      legendaryActions: ["Nuvem de Nulidade / Bote / Rajada Ácida (3 usos/rodada)."]
    },
    {
      id: "dragao_verde_adulto", name: "Dragão Verde Adulto", en: "Adult Green Dragon", size: "Enorme", type: "Dragão", alignment: "Leal e Mau",
      cr: "15", ac: 19, hp: 207, hpFormula: "18d12+90", speed: "12 m, Natação 12 m, Voo 24 m", hasFly: true, hasSwim: true,
      attrs: { FOR: 23, DES: 12, CON: 21, INT: 18, SAB: 15, CAR: 18 },
      saves: "DES +6, SAB +7", skills: "Enganação +9, Furtividade +6, Percepção +12, Persuasão +9", immunities: "Veneno; Envenenado",
      senses: "Percepção às Cegas 18 m, Visão no Escuro 36 m, Percepção passiva 22", languages: "Comum, Dracônico", sprite: "dragon",
      traits: [{ name: "Resistência Lendária (3×/Dia)", desc: "Passa automaticamente em TR falho." }],
      actions: [
        { name: "Multiataque (3× Dilacerar)", atkBonus: 11, dmg: "2d6+6", dmgType: "Cortante", desc: "3 ataques (+11, 2d6+6 Cortante + 2d6 Veneno cada)." },
        { name: "Sopro de Veneno (Recarga 5–6)", dmg: "16d6", dmgType: "Veneno", desc: "Cone de 18 m: TR CON CD 18 ou 16d6 Veneno (metade em sucesso)." }
      ],
      legendaryActions: ["Sussurro Enganoso / Bote / Dardo Venenoso (3 usos/rodada)."]
    },
    {
      id: "golem_ferro", name: "Golem de Ferro", en: "Iron Golem", size: "Grande", type: "Constructo", alignment: "Imparcial",
      cr: "16", ac: 20, acNote: "Placas maciças", hp: 252, hpFormula: "24d10+120", speed: "9 m",
      attrs: { FOR: 24, DES: 9, CON: 20, INT: 3, SAB: 11, CAR: 1 },
      immunities: "Fogo, Psíquico, Veneno; Amedrontado, Enfeitiçado, Envenenado, Exaustão, Paralisado, Petrificado",
      senses: "Visão no Escuro 36 m, Percepção passiva 10", languages: "Entende o idioma do criador", sprite: "construct",
      traits: [
        { name: "Absorção de Fogo", desc: "Sempre que sofreria dano de Fogo, sofre 0 dano e RECUPERA PV iguais ao dano de Fogo!" },
        { name: "Resistência à Magia", desc: "Vantagem em TR contra magias." }
      ],
      actions: [
        { name: "Multiataque (2× Lâmina Ardente)", atkBonus: 12, dmg: "3d8+7", dmgType: "Cortante", desc: "2 golpes (+12, alcance 3 m, 3d8+7 Cortante + 2d10 Fogo cada)." },
        { name: "Sopro Venenoso (Recarga 6)", dmg: "10d10", dmgType: "Veneno", desc: "Cone de 18 m: TR CON CD 18 ou 10d10 Veneno (metade em sucesso)." }
      ]
    },
    {
      id: "dragao_azul_adulto", name: "Dragão Azul Adulto", en: "Adult Blue Dragon", size: "Enorme", type: "Dragão", alignment: "Leal e Mau",
      cr: "16", ac: 19, hp: 212, hpFormula: "17d12+102", speed: "12 m, Escavação 9 m, Voo 24 m", hasFly: true,
      attrs: { FOR: 25, DES: 10, CON: 23, INT: 16, SAB: 15, CAR: 20 },
      saves: "DES +5, SAB +7", skills: "Furtividade +5, Percepção +12", immunities: "Elétrico",
      senses: "Percepção às Cegas 18 m, Visão no Escuro 36 m, Percepção passiva 22", languages: "Comum, Dracônico", sprite: "dragon",
      traits: [{ name: "Resistência Lendária (3×/Dia)", desc: "Passa automaticamente em TR falho." }],
      actions: [
        { name: "Multiataque (3× Dilacerar)", atkBonus: 12, dmg: "2d8+7", dmgType: "Cortante", desc: "3 ataques (+12, 2d8+7 Cortante + 1d10 Elétrico cada)." },
        { name: "Sopro Elétrico (Recarga 5–6)", dmg: "11d10", dmgType: "Elétrico", desc: "Linha de 27 m × 1,5 m: TR DES CD 19 ou 11d10 Elétrico (metade em sucesso)." }
      ],
      legendaryActions: ["Relâmpago / Golpe de Cauda / Bote (3 usos/rodada)."]
    },
    {
      id: "marilith", name: "Marilith (Demônio)", en: "Marilith", size: "Grande", type: "Corruptor", alignment: "Caótico e Mau",
      cr: "16", ac: 16, hp: 220, hpFormula: "21d10+105", speed: "12 m, Escalada 12 m",
      attrs: { FOR: 18, DES: 20, CON: 20, INT: 18, SAB: 16, CAR: 20 },
      saves: "FOR +9, CON +10, SAB +8, CAR +10", resistances: "Elétrico, Fogo, Frio", immunities: "Veneno; Envenenado",
      senses: "Visão Verdadeira 36 m, Percepção passiva 13", languages: "Abissal, Telepatia 36 m", sprite: "devil",
      traits: [{ name: "Reativo", desc: "Possui 1 Reação em TODOS os turnos do combate!" }, { name: "Resistência à Magia", desc: "Vantagem em TR contra magias." }],
      reactions: ["Aparar: soma +5 na CA contra 1 ataque CaC que a atingiria."],
      actions: [
        { name: "Multiataque (6× Lâmina do Pacto + Cauda)", atkBonus: 10, dmg: "2d4+5", dmgType: "Cortante", desc: "Desfere 6 golpes de espada (+10, 2d4+5 Cortante cada) e 1 golpe de Cauda que agarra e esmaga (2d10+4)!" }
      ]
    }
  ]);
})(window);
