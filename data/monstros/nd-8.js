/* ============================================================================
   LIVRO DA ALMA v5.0 — BESTIÁRIO OFICIAL: ND 8
   Arquivo: data/monstros/nd-8.js
   [PARCIAL — AGUARDANDO PRÓXIMAS ENTREGAS E RODAPÉ FINAL]
   ============================================================================ */

(function (global) {
  "use strict";

  const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO;
  if (!monApi) return;

  const ND_8_MONSTROS = [
    /* === ENTREGA 01: Monster Manual 2024 (Partes 1 e 2) === */
    {
      "id": "mm24_assassin",
      "source": "MM2024",
      "priority": 1,
      "name": "Assassino",
      "en": "Assassin",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro",
      "cr": "8",
      "ac": 16,
      "acNote": "Couro Batido",
      "hp": 97,
      "hpFormula": "15d8 + 30",
      "initBonus": 10,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 18,
        "CON": 14,
        "INT": 16,
        "SAB": 11,
        "CAR": 10
      },
      "saves": {
        "DES": 7,
        "INT": 6
      },
      "skills": {
        "Acrobacia": 7,
        "Percepção": 6,
        "Furtividade": 10
      },
      "resistances": [
        "Veneno"
      ],
      "gear": "Besta Leve, Espada Curta, Armadura de Couro Batido",
      "senses": "Percepção passiva 16",
      "languages": "Comum, Gíria de Ladrões",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Implementos, Individual",
      "traits": [
        {
          "name": "Evasão",
          "desc": "Se submetido a um efeito que permita TR DES para metade do dano, não sofre dano em sucesso e apenas metade em falha (salvo se Incapacitado)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "O assassino realiza três ataques de Espada Curta ou Besta Leve em qualquer combinação."
        },
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "5d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 7 (1d6 + 4) Perfurante mais 17 (5d6) Veneno, e o alvo fica Envenenado até o início do próximo turno do assassino."
        },
        {
          "name": "Besta Leve",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "24/96 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "6d6 Veneno",
          "desc": "Ataque à Distância: +7, alcance 24/96 m. Acerto: 8 (1d8 + 4) Perfurante mais 21 (6d6) Veneno."
        }
      ],
      "bonusActions": [
        {
          "name": "Ação Ardilosa",
          "desc": "Realiza a ação Disparada, Desengajar ou Esconder-se."
        }
      ],
      "lore": "Matadores profissionais especializados em infiltração silenciosa e venenos letais."
    },
    {
      "id": "mm24_berserker_commander",
      "source": "MM2024",
      "priority": 1,
      "name": "Comandante Berserker",
      "en": "Berserker Commander",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro",
      "cr": "8",
      "ac": 16,
      "hp": 136,
      "hpFormula": "16d8 + 64",
      "initBonus": 5,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 14,
        "CON": 19,
        "INT": 10,
        "SAB": 14,
        "CAR": 9
      },
      "saves": {
        "FOR": 7,
        "CON": 7
      },
      "skills": {
        "Atletismo": 7,
        "Percepção": 5
      },
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado"
      ],
      "gear": "Machado Grande, Azagaias (6)",
      "senses": "Percepção passiva 15",
      "languages": "Comum",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Armamentos, Individual",
      "traits": [
        {
          "name": "Frenesi Ensanguentado",
          "desc": "Enquanto Sangrando (metade dos PV ou menos), tem Vantagem em jogadas de ataque e testes de resistência."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Machado Grande ou Azagaia em qualquer combinação."
        },
        {
          "name": "Machado Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d12+4",
          "dmgType": "Cortante",
          "extraDmg": "3d6 Trovejante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 10 (1d12 + 4) Cortante, mais 10 (3d6) Trovejante no alvo ou em outra criatura a até 1,5 m do alvo."
        },
        {
          "name": "Azagaia",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "1,5 m",
          "range": "9/36 m",
          "dmg": "4d6+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +7, alcance 1,5 m ou distância 9/36 m. Acerto: 18 (4d6 + 4) Perfurante, e o deslocamento do alvo diminui em 1,5 m até o início do próximo turno do berserker."
        }
      ],
      "bonusActions": [
        {
          "name": "Investida Frenética",
          "desc": "Cada aliado a até 9 m pode usar uma Reação para se mover metade do seu deslocamento sem provocar ataques de oportunidade; o berserker também se move metade do seu deslocamento sem provocar ataques de oportunidade."
        }
      ],
      "lore": "Chefes de guerra marcados por cicatrizes que canalizam magia primal e conduzem bandos em fúria."
    },
    {
      "id": "mm24_aberrant_cultist",
      "source": "MM2024",
      "priority": 1,
      "name": "Cultista Aberrante",
      "en": "Aberrant Cultist",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "8",
      "ac": 14,
      "hp": 137,
      "hpFormula": "25d8 + 25",
      "initBonus": 7,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 19,
        "CON": 12,
        "INT": 16,
        "SAB": 18,
        "CAR": 15
      },
      "saves": {
        "INT": 6,
        "SAB": 7
      },
      "skills": {
        "Arcanismo": 6,
        "Percepção": 7,
        "Religião": 6
      },
      "senses": "Visão no Escuro 27 m; Percepção passiva 17",
      "languages": "Comum, Dialeto Obscuro; telepatia 9 m",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Individual, Relíquias",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Chicote Tentacular. Pode substituir qualquer ataque por Podridão Mental."
        },
        {
          "name": "Chicote Tentacular",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "extraDmg": "4d6 Psíquico",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 7 (1d6 + 4) Cortante mais 14 (4d6) Psíquico; se Grande ou menor, fica Agarrado (CD 14) por um de dois tentáculos e Contido até escapar."
        },
        {
          "name": "Podridão Mental",
          "save": "SAB CD 15",
          "dmg": "6d8",
          "dmgType": "Psíquico",
          "desc": "TR SAB CD 15, criatura visível a até 27 m. Falha: 27 (6d8) Psíquico e fica Envenenado até o início do próximo turno do cultista. Sucesso: apenas metade do dano."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria (CD 15). À vontade: Detectar Pensamentos, Ilusão Menor."
        }
      ],
      "reactions": [
        {
          "name": "Contramágica (2/Dia)",
          "desc": "Lança Contramágica em resposta ao gatilho usando Sabedoria."
        }
      ],
      "lore": "Fanáticos devotados a entidades do Reino Distante, aboletes ou devoradores de mentes."
    },
    {
      "id": "mm24_elemental_cultist",
      "source": "MM2024",
      "priority": 1,
      "name": "Cultista Elemental",
      "en": "Elemental Cultist",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "8",
      "ac": 16,
      "acNote": "Cota de Malha",
      "hp": 135,
      "hpFormula": "18d8 + 54",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 12,
        "CON": 16,
        "INT": 14,
        "SAB": 18,
        "CAR": 12
      },
      "saves": {
        "CON": 6,
        "SAB": 7
      },
      "skills": {
        "Arcanismo": 5,
        "Percepção": 7,
        "Religião": 5
      },
      "gear": "Cota de Malha",
      "senses": "Percepção passiva 17",
      "languages": "Comum, Primordial",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Individual, Relíquias",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Mangual Elemental ou Garra Elemental em qualquer combinação."
        },
        {
          "name": "Mangual Elemental",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "6d6+4",
          "dmgType": "Elemental",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 25 (6d6 + 4) de um tipo escolhido pelo cultista: Ácido, Frio, Fogo, Elétrico ou Trovejante."
        },
        {
          "name": "Garra Elemental",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "36 m",
          "dmg": "4d10",
          "dmgType": "Elemental",
          "desc": "Ataque à Distância: +7, alcance 36 m. Acerto: 22 (4d10) de Ácido, Frio, Fogo, Elétrico ou Trovejante; se Médio ou menor, move o alvo até 3 m na direção ou para longe do cultista."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria (CD 15). À vontade: Elementalismo, Mãos Mágicas."
        }
      ],
      "reactions": [
        {
          "name": "Absorção Elemental (1/Dia)",
          "desc": "Gatilho: sofre dano de Ácido, Frio, Fogo, Elétrico ou Trovejante. Concede a si mesmo Resistência àquela instância de dano e ganha 10 PV temporários."
        }
      ],
      "lore": "Servos dos Príncipes do Mal Elemental que canalizam forças destrutivas da natureza para purgar a civilização."
    },
    {
      "id": "mm24_fiend_cultist",
      "source": "MM2024",
      "priority": 1,
      "name": "Cultista Infernal",
      "en": "Fiend Cultist",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "8",
      "ac": 16,
      "acNote": "Peitoral",
      "hp": 127,
      "hpFormula": "17d8 + 51",
      "initBonus": 5,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 15,
        "CON": 16,
        "INT": 12,
        "SAB": 18,
        "CAR": 10
      },
      "saves": {
        "CON": 6,
        "SAB": 7
      },
      "skills": {
        "Percepção": 7,
        "Religião": 4
      },
      "gear": "Peitoral",
      "senses": "Visão no Escuro 27 m (não impedida por Escuridão mágica); Percepção passiva 17",
      "languages": "Abissal, Comum, Infernal",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Individual, Relíquias",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Machado do Pacto."
        },
        {
          "name": "Machado do Pacto",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d12+4",
          "dmgType": "Cortante",
          "extraDmg": "3d8 Fogo",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 10 (1d12 + 4) Cortante mais 13 (3d8) Fogo."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria (CD 15, +7 ataque mágico). À vontade: Raio Ardente (5º círculo), Taumaturgia. 2/dia: Bola de Fogo (6º círculo)."
        }
      ],
      "reactions": [
        {
          "name": "Repreensão Infernal",
          "desc": "Lança Repreensão Infernal em resposta ao gatilho usando Sabedoria."
        }
      ],
      "lore": "Adoradores de arquidiabos e lordes demoníacos que espalham ruína e fogo infernal para invocar seus mestres."
    },
    {
      "id": "mm24_death_cultist",
      "source": "MM2024",
      "priority": 1,
      "name": "Cultista da Morte",
      "en": "Death Cultist",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "8",
      "ac": 17,
      "acNote": "Armadura de Talas",
      "hp": 127,
      "hpFormula": "15d8 + 60",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 12,
        "CON": 18,
        "INT": 12,
        "SAB": 16,
        "CAR": 14
      },
      "saves": {
        "CON": 7,
        "SAB": 6
      },
      "skills": {
        "Intuição": 6,
        "Percepção": 6,
        "Religião": 4
      },
      "gear": "Armadura de Talas",
      "senses": "Percepção passiva 16",
      "languages": "Comum",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Individual, Relíquias",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Foice do Pavor ou Raio Mortal em qualquer combinação."
        },
        {
          "name": "Foice do Pavor",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "1d10+4",
          "dmgType": "Cortante",
          "extraDmg": "2d10 Necrótico",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 9 (1d10 + 4) Cortante mais 11 (2d10) Necrótico, e o alvo não pode recuperar PV até o fim do próximo turno dele."
        },
        {
          "name": "Raio Mortal",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "36 m",
          "dmg": "4d10",
          "dmgType": "Necrótico",
          "desc": "Ataque à Distância: +6, alcance 36 m. Acerto: 22 (4d10) Necrótico."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria (CD 14). À vontade: Falar com os Mortos, Taumaturgia."
        }
      ],
      "bonusActions": [
        {
          "name": "Lamento Espiritual (Recarga 5–6)",
          "save": "SAB CD 14",
          "dmg": "4d6",
          "dmgType": "Psíquico",
          "desc": "TR SAB CD 14, emanação de 6 m. Falha: 14 (4d6) Psíquico e fica Amedrontado até o fim do próximo turno dela. Sucesso: apenas metade do dano."
        }
      ],
      "lore": "Niilistas devotos de mortos-vivos poderosos e divindades da morte como Orcus ou Vecna."
    },
    {
      "id": "mm24_chain_devil",
      "source": "MM2024",
      "priority": 1,
      "name": "Diabo das Correntes",
      "en": "Chain Devil",
      "size": "Médio",
      "type": "Ínfero",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "8",
      "ac": 15,
      "hp": 85,
      "hpFormula": "10d8 + 40",
      "initBonus": 5,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 15,
        "CON": 18,
        "INT": 11,
        "SAB": 12,
        "CAR": 14
      },
      "saves": {
        "CON": 7,
        "SAB": 4
      },
      "resistances": [
        "Concussão",
        "Frio",
        "Perfurante",
        "Cortante"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m (não impedida por Escuridão mágica); Percepção passiva 11",
      "languages": "Infernal; telepatia 36 m",
      "habitats": [
        "Planos (Nove Infernos)"
      ],
      "treasure": "Implementos",
      "traits": [
        {
          "name": "Restauração Diabólica",
          "desc": "Se morrer fora dos Nove Infernos, desaparece em fumaça sulfurosa e ganha um novo corpo instantaneamente nos Nove Infernos com todos os seus PV."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Corrente e usa Conjurar Corrente Infernal."
        },
        {
          "name": "Corrente",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 11 (2d6 + 4) Cortante. Se Grande ou menor, fica Agarrado (CD 14 para escapar) por uma de duas correntes e Contido até o agarramento terminar."
        },
        {
          "name": "Conjurar Corrente Infernal",
          "save": "DES CD 15",
          "dmg": "2d4+4",
          "dmgType": "Fogo",
          "desc": "TR DES CD 15, criatura visível a até 18 m. Falha: 9 (2d4 + 4) Fogo e fica Contida até o fim do próximo turno do diabo; se Grande ou menor, é puxada até 9 m em direção ao diabo. Sucesso: a corrente desaparece."
        }
      ],
      "reactions": [
        {
          "name": "Olhar Perturbador",
          "save": "SAB CD 15",
          "desc": "Gatilho: criatura visível inicia o turno a até 9 m e pode ver o diabo. TR SAB CD 15. Falha: Amedrontado até o fim do turno dela. Sucesso: imune a este efeito deste diabo por 24 horas."
        }
      ],
      "lore": "Torturadores kytons dos Nove Infernos envoltos em correntes animadas que assumem a forma dos piores medos de suas vítimas."
    },
    {
      "id": "mm24_young_bronze_dragon",
      "source": "MM2024",
      "priority": 1,
      "name": "Dragão de Bronze Jovem",
      "en": "Young Bronze Dragon",
      "size": "Grande",
      "type": "Dragão",
      "tag": "Metálico",
      "alignment": "Leal e Bom",
      "cr": "8",
      "ac": 17,
      "hp": 142,
      "hpFormula": "15d10 + 60",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "fly": 24,
        "swim": 12
      },
      "attrs": {
        "FOR": 21,
        "DES": 10,
        "CON": 19,
        "INT": 14,
        "SAB": 13,
        "CAR": 17
      },
      "saves": {
        "DES": 3,
        "SAB": 4
      },
      "skills": {
        "Intuição": 4,
        "Percepção": 7,
        "Furtividade": 3
      },
      "immunities": [
        "Elétrico"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 36 m; Percepção passiva 17",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Costa"
      ],
      "treasure": "Implementos",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Dilacerar. Pode substituir um deles por Sopro Repulsor."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d10+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 16 (2d10 + 5) Cortante."
        },
        {
          "name": "Sopro Elétrico (Recarga 5–6)",
          "save": "DES CD 15",
          "dmg": "9d10",
          "dmgType": "Elétrico",
          "desc": "TR DES CD 15, linha de 18 m por 1,5 m. Falha: 49 (9d10) Elétrico (metade em sucesso)."
        },
        {
          "name": "Sopro Repulsor",
          "save": "FOR CD 15",
          "desc": "TR FOR CD 15, cone de 9 m. Falha: empurrado até 12 m em linha reta para longe do dragão e derrubado Caído."
        }
      ],
      "lore": "Dragões costeiros especialistas em proteger portos contra piratas e tempestades."
    },
    {
      "id": "mm24_fomorian",
      "source": "MM2024",
      "priority": 1,
      "name": "Fomoriano",
      "en": "Fomorian",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "8",
      "ac": 14,
      "hp": 172,
      "hpFormula": "15d12 + 75",
      "initBonus": 0,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 23,
        "DES": 10,
        "CON": 20,
        "INT": 9,
        "SAB": 14,
        "CAR": 6
      },
      "skills": {
        "Percepção": 8,
        "Furtividade": 3
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 18",
      "languages": "Gigante, Subcomum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Qualquer",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Clava Grande. Pode substituir um deles por Maldição Deformante, se disponível."
        },
        {
          "name": "Clava Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "4,5 m",
          "dmg": "4d8+6",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +9, alcance 4,5 m. Acerto: 24 (4d8 + 6) Concussão."
        },
        {
          "name": "Maldição Deformante (Recarga 4–6)",
          "save": "SAB CD 16",
          "dmg": "6d6",
          "dmgType": "Psíquico",
          "desc": "TR SAB CD 16, criatura visível a até 36 m. Falha: 21 (6d6) Psíquico e ganha 1 nível de Exaustão. Sucesso: apenas metade do dano."
        }
      ],
      "lore": "Gigantes outrora belos e mágicos deformados por uma maldição feérica e exilados nas profundezas do Subterrâneo."
    },
    {
      "id": "mm24_frost_giant",
      "source": "MM2024",
      "priority": 1,
      "name": "Gigante do Gelo",
      "en": "Frost Giant",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "8",
      "ac": 15,
      "hp": 149,
      "hpFormula": "13d12 + 65",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 23,
        "DES": 9,
        "CON": 21,
        "INT": 9,
        "SAB": 10,
        "CAR": 12
      },
      "saves": {
        "CON": 8,
        "SAB": 3,
        "CAR": 4
      },
      "skills": {
        "Atletismo": 9,
        "Percepção": 3
      },
      "immunities": [
        "Frio"
      ],
      "senses": "Percepção passiva 13",
      "languages": "Gigante",
      "habitats": [
        "Ártico",
        "Montanha"
      ],
      "treasure": "Armamentos",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Machado Gélido ou Arco Grande em qualquer combinação."
        },
        {
          "name": "Machado Gélido",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "2d12+6",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Frio",
          "desc": "Ataque Corpo a Corpo: +9, alcance 3 m. Acerto: 19 (2d12 + 6) Cortante mais 9 (2d8) Frio."
        },
        {
          "name": "Arco Grande",
          "atkType": "À Distância",
          "atkBonus": 9,
          "range": "45/180 m",
          "dmg": "2d10+6",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Frio",
          "desc": "Ataque à Distância: +9, alcance 45/180 m. Acerto: 17 (2d10 + 6) Perfurante mais 7 (2d6) Frio, e o deslocamento do alvo diminui em 3 m até o fim do próximo turno dele."
        }
      ],
      "bonusActions": [
        {
          "name": "Grito de Guerra (Recarga 5–6)",
          "desc": "O gigante ou uma criatura à escolha que possa vê-lo ou ouvi-lo ganha 16 (2d10 + 5) PV temporários e tem Vantagem em jogadas de ataque até o início do próximo turno do gigante."
        }
      ],
      "lore": "Saqueadores e caçadores titânicos das tundras e picos glaciais imunes ao frio extremo."
    },
    {
      "id": "mm24_cloaker",
      "source": "MM2024",
      "priority": 1,
      "name": "Manto Sombrio",
      "en": "Cloaker",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "8",
      "ac": 14,
      "hp": 91,
      "hpFormula": "14d10 + 14",
      "initBonus": 5,
      "speed": {
        "walk": 3,
        "fly": 12
      },
      "attrs": {
        "FOR": 17,
        "DES": 15,
        "CON": 12,
        "INT": 13,
        "SAB": 14,
        "CAR": 7
      },
      "skills": {
        "Furtividade": 5
      },
      "conditionImmunities": [
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 12",
      "languages": "Dialeto Obscuro, Subcomum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Implementos",
      "traits": [
        {
          "name": "Sensibilidade à Luz",
          "desc": "Sob luz plena, tem Desvantagem em jogadas de ataque."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Prender-se e dois ataques de Cauda."
        },
        {
          "name": "Prender-se",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "3d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 13 (3d6 + 3) Perfurante. Se Grande ou menor, o manto prende-se ao alvo (alvo fica Cego; o manto reduz à metade o dano sofrido e o alvo sofre a mesma quantia). Soltar exige ação de Atletismo CD 14 ou 1,5 m de movimento do manto."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "1d10+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 3 m. Acerto: 8 (1d10 + 3) Cortante."
        }
      ],
      "bonusActions": [
        {
          "name": "Fantasmas (Recarga após Descanso Curto ou Longo)",
          "desc": "Lança Reflexos sem componentes (Sabedoria). Termina cedo se iniciar ou terminar o turno sob luz plena."
        },
        {
          "name": "Gemido",
          "save": "SAB CD 13",
          "desc": "TR SAB CD 13, emanação de 18 m. Falha: Amedrontado até o fim do próximo turno do manto. Sucesso: imune por 24 horas."
        }
      ],
      "lore": "Predadores enigmáticos do Subterrâneo que se camuflam como mantos pendurados e envolvem presas em suas asas."
    },
    {
      "id": "mm24_cockatrice_regent",
      "source": "MM2024",
      "priority": 1,
      "name": "Regente Cocatriz",
      "en": "Cockatrice Regent",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "8",
      "ac": 15,
      "hp": 136,
      "hpFormula": "16d10 + 48",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 19,
        "DES": 14,
        "CON": 16,
        "INT": 3,
        "SAB": 16,
        "CAR": 5
      },
      "saves": {
        "SAB": 6
      },
      "conditionImmunities": [
        "Petrificado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Pradaria"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Sobrevoo",
          "desc": "Não provoca ataque de oportunidade ao voar para fora do alcance de um inimigo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida Petrificante e dois ataques de Garras."
        },
        {
          "name": "Mordida Petrificante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "save": "CON CD 14",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 13 (2d8 + 4) Perfurante e TR CON CD 14. 1ª Falha: Contido (repete TR ao fim do próximo turno). 2ª Falha: Petrificado."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "4d6+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 18 (4d6 + 4) Cortante."
        }
      ],
      "reactions": [
        {
          "name": "Rebate Mágico",
          "save": "DES CD 14",
          "dmg": "3d6+3",
          "dmgType": "Energia",
          "desc": "Gatilho: uma criatura a até 36 m causa dano à cocatriz. TR DES CD 14 da criatura. Falha: 13 (3d6 + 3) Energia."
        }
      ],
      "lore": "Cocatrizes maiores e transbordantes de energia arcana instável que punem atacantes à distância."
    },
    /* === ENTREGA 02: Monster Manual 2024 (Partes 3 e 4) === */
    {
      "id": "mm24_githyanki_knight",
      "source": "MM 2024",
      "priority": 1,
      "name": "Cavaleiro Githyanki",
      "en": "Githyanki Knight",
      "size": "Médio",
      "type": "Aberração",
      "tag": "Gith",
      "alignment": "Leal e Mau",
      "cr": "8",
      "ac": 18,
      "acNote": "Armadura de Placas",
      "hp": 117,
      "hpFormula": "18d8 + 36",
      "initBonus": 5,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 15,
        "INT": 14,
        "SAB": 14,
        "CAR": 15
      },
      "saves": {
        "DES": 5,
        "CON": 5,
        "INT": 5
      },
      "gear": [
        "Armadura de Placas"
      ],
      "senses": "Percepção passiva 12",
      "languages": "Comum, Gith",
      "habitats": [
        "Planos (Plano Astral)"
      ],
      "treasure": "Armamentos",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Espada de Prata. Pode substituir um deles por Conjuração para lançar Telecinese, se disponível."
        },
        {
          "name": "Espada de Prata",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "extraDmg": "4d6 Psíquico",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 10 (2d6 + 3) Cortante mais 14 (4d6) Psíquico. Crítico: se o alvo estiver em corpo astral (Projeção Astral), pode cortar o cordão prateado em vez de causar dano."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência (CD 13), sem componentes. À vontade: Mãos Mágicas (invisível). 2/dia cada: Indetectabilidade (pessoal), Idiomas. 1/dia cada: Viagem Planar, Telecinese."
        }
      ],
      "bonusActions": [
        {
          "name": "Passo Nebuloso (2/Dia)",
          "desc": "Lança Passo Nebuloso sem componentes usando Inteligência."
        }
      ],
      "lore": "Guerreiros de elite portadores de espadas de prata sagradas que caçam invasores astrais."
    },
    {
      "id": "mm24_young_green_dragon",
      "source": "MM 2024",
      "priority": 1,
      "name": "Dragão Verde Jovem",
      "en": "Young Green Dragon",
      "size": "Grande",
      "type": "Dragão",
      "tag": "Cromático",
      "alignment": "Leal e Mau",
      "cr": "8",
      "ac": 18,
      "hp": 136,
      "hpFormula": "16d10 + 48",
      "initBonus": 4,
      "speed": {
        "walk": 12,
        "fly": 24,
        "swim": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 12,
        "CON": 17,
        "INT": 16,
        "SAB": 13,
        "CAR": 15
      },
      "saves": {
        "DES": 4,
        "SAB": 4
      },
      "skills": {
        "Enganação": 5,
        "Percepção": 7,
        "Furtividade": 4
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 36 m; Percepção passiva 17",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Arcana",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Dilacerar."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 11 (2d6 + 4) Cortante mais 7 (2d6) Veneno."
        },
        {
          "name": "Sopro Venenoso (Recarga 5–6)",
          "save": "CON CD 14",
          "dmg": "12d6",
          "dmgType": "Veneno",
          "desc": "TR CON CD 14, cone de 9 m. Falha: 42 (12d6) Veneno (metade em sucesso)."
        }
      ],
      "lore": "Manipuladores florestais que controlam bandos de ettercaps, kobolds e ladrões."
    },
    {
      "id": "mm24_gnoll_demoniac",
      "source": "MM 2024",
      "priority": 1,
      "name": "Gnoll Demoníaco",
      "en": "Gnoll Demoniac",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "8",
      "ac": 16,
      "hp": 135,
      "hpFormula": "18d8 + 54",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 12,
        "CON": 17,
        "INT": 14,
        "SAB": 15,
        "CAR": 17
      },
      "saves": {
        "FOR": 6,
        "CON": 6,
        "SAB": 5,
        "CAR": 6
      },
      "skills": {
        "Percepção": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Abissal, Comum, Gnoll",
      "habitats": [
        "Deserto",
        "Floresta",
        "Planície",
        "Colina"
      ],
      "treasure": "Armamentos, Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Golpe Abissal."
        },
        {
          "name": "Golpe Abissal",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 6,
          "reach": "1,5 m",
          "range": "18 m",
          "dmg": "5d6+3",
          "dmgType": "Veneno",
          "desc": "Ataque Corpo a Corpo ou à Distância: +6, alcance 1,5 m ou distância 18 m. Acerto: 20 (5d6 + 3) Veneno."
        },
        {
          "name": "Fome de Yeenoghu (Recarga 5–6)",
          "save": "DES CD 14",
          "dmg": "8d6",
          "dmgType": "Necrótico",
          "desc": "Conjura um cubo de 9 m de Escuridão mágica (terreno difícil) a até 18 m por 1 min (Concentração). TR DES CD 14 ao iniciar turno ou entrar pela 1ª vez no turno. Falha: 28 (8d6) Necrótico, e o gnoll ou aliado visível ganha 10 PV temporários. Sucesso: apenas metade do dano."
        }
      ],
      "bonusActions": [
        {
          "name": "Frenesi (2/Dia)",
          "desc": "Imediatamente após causar dano a uma criatura já Sangrando, move-se até metade de seu deslocamento e faz um ataque de Golpe Abissal."
        }
      ],
      "lore": "Berserkers gnolls imbuídos da fome abissal de Yeenoghu que devoram até aliados em fúria."
    },
    {
      "id": "mm24_hezrou",
      "source": "MM 2024",
      "priority": 1,
      "name": "Hezrou",
      "en": "Hezrou",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "8",
      "ac": 18,
      "hp": 157,
      "hpFormula": "15d10 + 75",
      "initBonus": 6,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 17,
        "CON": 20,
        "INT": 5,
        "SAB": 12,
        "CAR": 13
      },
      "saves": {
        "FOR": 7,
        "CON": 8,
        "SAB": 4
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Elétrico"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 11",
      "languages": "Abissal; telepatia 36 m",
      "habitats": [
        "Planos (Abismo)"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Restauração Demoníaca",
          "desc": "Se morrer fora do Abismo, dissolve-se em icor e ganha novo corpo instantaneamente no Abismo com todos os PV."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        },
        {
          "name": "Fedor",
          "desc": "TR CON CD 16 para qualquer criatura que inicie o turno em uma emanação de 3 m. Falha: Envenenado até o início do próximo turno dela."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Dilacerar."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d4+4",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Veneno",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 6 (1d4 + 4) Cortante mais 9 (2d8) Veneno."
        }
      ],
      "bonusActions": [
        {
          "name": "Salto",
          "desc": "Salta até 9 m gastando 3 m de deslocamento."
        }
      ],
      "lore": "Brutamontes abissais fétidos e viscosos que compõem a linha de frente das hordas demoníacas."
    },
    {
      "id": "mm24_hydra",
      "source": "MM 2024",
      "priority": 1,
      "name": "Hidra",
      "en": "Hydra",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "8",
      "ac": 15,
      "hp": 184,
      "hpFormula": "16d12 + 80",
      "initBonus": 4,
      "speed": {
        "walk": 12,
        "swim": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 12,
        "CON": 20,
        "INT": 2,
        "SAB": 10,
        "CAR": 7
      },
      "skills": {
        "Percepção": 6
      },
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Amedrontado",
        "Atordoado",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Nenhum",
      "habitats": [
        "Costa",
        "Pântano"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Prender a Respiração",
          "desc": "Pode prender a respiração por 1 hora."
        },
        {
          "name": "Múltiplas Cabeças",
          "desc": "Possui 5 cabeças. Ao sofrer 25+ dano em um único turno, uma cabeça morre (morre se todas morrerem). No fim de seu turno com pelo menos 1 cabeça viva, brotam 2 cabeças por cabeça morta desde o último turno e recupera 20 PV, salvo se sofreu dano de Fogo nesse intervalo."
        },
        {
          "name": "Cabeças Reativas",
          "desc": "Para cada cabeça além da primeira, ganha 1 Reação extra usável apenas para Ataques de Oportunidade."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz tantos ataques de Mordida quanto o número de cabeças que possui."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "1d10+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 10 (1d10 + 5) Perfurante."
        }
      ],
      "lore": "Serpentes lendárias de cinco cabeças regenerativas que assolam pântanos e litorais."
    },
    /* === ENTREGA 03: Monster Manual 2024 (Parte 5 + Parte 6 Monstros R-Z) === */
    {
      "id": "mm24_sphinx_of_secrets",
      "source": "MM 2024",
      "priority": 1,
      "name": "Esfinge dos Segredos",
      "en": "Sphinx of Secrets",
      "size": "Grande",
      "type": "Celestial",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "8",
      "ac": 16,
      "hp": 136,
      "hpFormula": "16d10 + 48",
      "initBonus": 5,
      "speed": {
        "walk": 12,
        "fly": 18
      },
      "attrs": {
        "FOR": 18,
        "DES": 15,
        "CON": 16,
        "INT": 18,
        "SAB": 18,
        "CAR": 18
      },
      "skills": {
        "História": 7,
        "Percepção": 7,
        "Religião": 7
      },
      "resistances": [
        "Necrótico",
        "Radiante"
      ],
      "immunities": [
        "Psíquico"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado"
      ],
      "senses": "Visão Verdadeira 18 m; Percepção passiva 17",
      "languages": "Celestial, Comum",
      "habitats": [
        "Deserto",
        "Planos (Planos Superiores)"
      ],
      "treasure": "Arcana",
      "traits": [
        {
          "name": "Inescrutável",
          "desc": "Nenhuma magia pode observá-la remotamente ou ler seus pensamentos sem permissão; testes de Intuição contra ela têm Desvantagem."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Garra. Pode substituir um deles por Maldição do Enigma."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Radiante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 13 (2d8 + 4) Cortante mais 7 (2d6) Radiante."
        },
        {
          "name": "Maldição do Enigma",
          "save": "INT CD 15",
          "dmg": "6d6",
          "dmgType": "Psíquico",
          "desc": "TR INT CD 15, criatura visível a até 18 m. Falha: 21 (6d6) Psíquico e amaldiçoada (Desvantagem em testes de atributo e ataques; ao realizar ação Magia, precisa passar em TR INT CD 15 ou desperdiça a ação; encerra com ação Estudar + INT CD 15 ou se a esfinge amaldiçoar outro alvo)."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência (CD 15), sem componentes materiais. À vontade: Detectar Magia, Identificar, Prestidigitação. 1/dia cada: Localizar Objeto, Remover Maldição."
        }
      ],
      "lore": "Guardiãs imortais de bibliotecas antigas e ruínas arcanas que testam intrusos com enigmas amaldiçoados."
    },
    {
      "id": "mm24_spirit_naga",
      "source": "MM 2024",
      "priority": 1,
      "name": "Naga Espiritual",
      "en": "Spirit Naga",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "8",
      "ac": 17,
      "hp": 135,
      "hpFormula": "18d10 + 36",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 17,
        "CON": 14,
        "INT": 16,
        "SAB": 15,
        "CAR": 16
      },
      "saves": {
        "DES": 6,
        "CON": 5,
        "SAB": 5,
        "CAR": 6
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Abissal, Comum",
      "habitats": [
        "Planos (Planos Inferiores)",
        "Subterrâneo"
      ],
      "treasure": "Arcana",
      "traits": [
        {
          "name": "Restauração Infernal",
          "desc": "Se morrer, retorna à vida em 1d6 dias com todos os PV; apenas a magia Desejo impede este traço."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Mordida ou Raio Necrótico em qualquer combinação."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "4d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 7 (1d6 + 4) Perfurante mais 14 (4d6) Veneno."
        },
        {
          "name": "Raio Necrótico",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "18 m",
          "dmg": "6d6",
          "dmgType": "Necrótico",
          "desc": "Ataque à Distância: +6, alcance 18 m. Acerto: 21 (6d6) Necrótico."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência (CD 14), sem componentes somáticos ou materiais. À vontade: Detectar Magia, Mãos Mágicas, Ilusão Menor, Respirar na Água. 2/dia cada: Detectar Pensamentos, Porta Dimensional, Imobilizar Pessoa (3º círculo), Relâmpago (4º círculo)."
        }
      ],
      "lore": "Serpentes imortais vingativas de memória perfeita que guardam rancores eternos em covis sombrios."
    },
    {
      "id": "mm24_thri_kreen_psion",
      "source": "MM 2024",
      "priority": 1,
      "name": "Psiônico Thri-Kreen",
      "en": "Thri-kreen Psion",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro",
      "cr": "8",
      "ac": 16,
      "hp": 149,
      "hpFormula": "23d8 + 46",
      "initBonus": 5,
      "speed": {
        "walk": 12,
        "fly": 6,
        "hover": true
      },
      "attrs": {
        "FOR": 18,
        "DES": 15,
        "CON": 14,
        "INT": 19,
        "SAB": 12,
        "CAR": 11
      },
      "saves": {
        "FOR": 7,
        "DES": 5,
        "CON": 5,
        "INT": 7
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 8
      },
      "resistances": [
        "Psíquico"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Thri-kreen; telepatia 36 m",
      "habitats": [
        "Deserto",
        "Planície"
      ],
      "treasure": "Armamentos",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Lança Psiônica."
        },
        {
          "name": "Lança Psiônica",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "3 m",
          "range": "36 m",
          "dmg": "4d6+4",
          "dmgType": "Psíquico",
          "desc": "Ataque Corpo a Corpo ou à Distância: +7, alcance 3 m ou distância 36 m. Acerto: 18 (4d6 + 4) Psíquico."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência (CD 15), sem componentes. À vontade: Mãos Mágicas (invisível). 1/dia cada: Detectar Pensamentos, Remeter, Estática Sináptica."
        }
      ],
      "lore": "Místicos thri-kreen que levitam e disparam lanças mentais em defesa de sua ninhada."
    },
    {
      "id": "mm24_green_slaad",
      "source": "MM 2024",
      "priority": 1,
      "name": "Slaad Verde",
      "en": "Green Slaad",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "8",
      "ac": 16,
      "hp": 144,
      "hpFormula": "17d10 + 51",
      "initBonus": 5,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 15,
        "CON": 16,
        "INT": 11,
        "SAB": 8,
        "CAR": 18
      },
      "skills": {
        "Arcanismo": 3,
        "Percepção": 2
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo",
        "Elétrico",
        "Trovejante"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Slaad; telepatia 18 m",
      "habitats": [
        "Planos (Limbo)"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        },
        {
          "name": "Regeneração",
          "desc": "Recupera 10 PV no início de cada turno se tiver pelo menos 1 PV."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Cajado do Caos."
        },
        {
          "name": "Cajado do Caos",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "3 m",
          "range": "18 m",
          "dmg": "1d8+4",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo ou à Distância: +7, alcance 3 m ou distância 18 m. Acerto: 8 (1d8 + 4) Energia e condição aleatória (1d4) até o início do próximo turno do slaad: 1 Enfeitiçado, 2 Amedrontado, 3 Envenenado, 4 Incapacitado."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 14, +6 ataque mágico), sem componentes materiais. À vontade: Detectar Magia, Detectar Pensamentos, Mãos Mágicas. 1/dia cada: Bola de Fogo, Invisibilidade (apenas pessoal)."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar de Forma",
          "desc": "Transforma-se em Humanoide Pequeno ou Médio ou retorna à forma verdadeira."
        }
      ],
      "lore": "Slaadi conjuradores mais inteligentes que lideram bandos vermelhos e azuis através de portais planares."
    },
    {
      "id": "mm24_vampire_nightbringer",
      "source": "MM 2024",
      "priority": 1,
      "name": "Vampiro Portador da Noite",
      "en": "Vampire Nightbringer",
      "size": "Médio ou Pequeno",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "8",
      "ac": 16,
      "hp": 142,
      "hpFormula": "19d8 + 57",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "fly": 9,
        "hover": true
      },
      "attrs": {
        "FOR": 16,
        "DES": 18,
        "CON": 16,
        "INT": 13,
        "SAB": 14,
        "CAR": 15
      },
      "saves": {
        "DES": 7,
        "SAB": 5
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 7
      },
      "immunities": [
        "Frio",
        "Necrótico"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Comum mais um outro idioma",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Hipersensibilidade à Luz Solar",
          "desc": "Sofre 10 Radiante ao iniciar o turno sob luz solar e tem Desvantagem em ataques e testes de atributo enquanto na luz solar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um ataque de Golpe Sombrio."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Necrótico",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 7 (1d6 + 4) Perfurante mais 10 (3d6) Necrótico; PV máximo do alvo reduz pelo dano Necrótico e o vampiro recupera a mesma quantidade de PV."
        },
        {
          "name": "Golpe Sombrio",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "extraDmg": "4d6 Frio",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 7 (1d6 + 4) Cortante mais 14 (4d6) Frio."
        }
      ],
      "bonusActions": [
        {
          "name": "Furtividade Sombria",
          "desc": "Em meia-luz ou escuridão, realiza a ação Esconder-se."
        }
      ],
      "lore": "Vampiros forjados em rituais de energia negativa que flutuam nas sombras e drenam a força vital."
    },
    /* === ENTREGA 04: Monster Manual 2024 (Apêndice A: Animais) === */
    {
      "id": "mm24_tyrannosaurus_rex",
      "source": "MM 2024",
      "priority": 1,
      "name": "Tiranossauro Rex",
      "en": "Tyrannosaurus Rex",
      "size": "Enorme",
      "type": "Besta",
      "tag": "Dinossauro",
      "alignment": "Sem Alinhamento",
      "cr": "8",
      "ac": 13,
      "hp": 136,
      "hpFormula": "13d12 + 52",
      "initBonus": 3,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 25,
        "DES": 10,
        "CON": 19,
        "INT": 2,
        "SAB": 12,
        "CAR": 9
      },
      "saves": {
        "FOR": 10,
        "SAB": 4
      },
      "skills": {
        "Percepção": 4
      },
      "senses": "Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um ataque de Cauda."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "4d12+7",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +10, alcance 3 m. Acerto: 33 (4d12 + 7) Perfurante; se Grande ou menor, fica Agarrado (CD 17 para escapar) e Contido (não pode ser alvo da Cauda enquanto Agarrado)."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "4,5 m",
          "dmg": "4d8+7",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +10, alcance 4,5 m. Acerto: 25 (4d8 + 7) Concussão; se Enorme ou menor, fica Caído."
        }
      ],
      "lore": "O rei absoluto dos predadores pré-históricos, temido em todas as selvas e vales perdidos."
    },
    /* === ENTREGA 05: Mordenkainen Presents: Monsters of the Multiverse (Parte 1) === */
    {
      "id": "mpmm_deathlock_mastermind",
      "source": "MPMM",
      "priority": 2,
      "name": "Bruxo-Cadáver Comandante",
      "en": "Deathlock Mastermind",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "Bruxo",
      "alignment": "Neutro e Mau",
      "cr": "8",
      "ac": 13,
      "hp": 110,
      "hpFormula": "20d8 + 20",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 16,
        "CON": 12,
        "INT": 15,
        "SAB": 12,
        "CAR": 17
      },
      "saves": {
        "INT": 5,
        "CAR": 6
      },
      "skills": {
        "Arcanismo": 5,
        "História": 5,
        "Percepção": 4
      },
      "resistances": [
        "Necrótico",
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado",
        "Exaustão"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 14",
      "languages": "Os idiomas que sabia em vida",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Visão Diabólica",
          "desc": "Escuridão mágica não impede sua visão no escuro."
        },
        {
          "name": "Resistência à Expulsão",
          "desc": "Vantagem em salvaguardas contra qualquer efeito que expulse mortos-vivos."
        },
        {
          "name": "Natureza Incomum",
          "desc": "Não precisa comer, beber, dormir ou respirar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garra Mortífera ou Raio da Cova."
        },
        {
          "name": "Garra Mortífera",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "3d6+3",
          "dmgType": "Necrótico",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 13 (3d6 + 3) Necrótico."
        },
        {
          "name": "Raio da Cova",
          "atkType": "Mágico à Distância",
          "atkBonus": 6,
          "range": "36 m",
          "dmg": "3d8",
          "dmgType": "Necrótico",
          "save": "FOR CD 16",
          "desc": "Ataque Mágico à Distância: +6, alcance 36 m. Acerto: 13 (3d8) Necrótico; se Grande ou menor, TR FOR CD 16 ou Contido por 1 min (ação para repetir TR)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 14. À vontade: Armadura Arcana (CA 16), Detectar Magia, Disfarçar-se, Ilusão Menor. 1/dia cada: Dissipar Magia, Escuridão, Invisibilidade, Porta Dimensional, Voo."
        }
      ],
      "lore": "Mentor morto-vivo de conspirações sinistras que orquestra lacaios para cumprir os desígnios de seu patrono."
    },
    {
      "id": "mpmm_canoloth",
      "source": "MPMM",
      "priority": 2,
      "name": "Canoloth",
      "en": "Canoloth",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Yugoloth",
      "alignment": "Neutro e Mau",
      "cr": "8",
      "ac": 16,
      "hp": 120,
      "hpFormula": "16d8 + 48",
      "initBonus": 0,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 18,
        "DES": 10,
        "CON": 17,
        "INT": 5,
        "SAB": 17,
        "CAR": 12
      },
      "skills": {
        "Investigação": 3,
        "Percepção": 9
      },
      "resistances": [
        "Elétrico",
        "Frio",
        "Fogo",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Ácido",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 19",
      "languages": "Abissal, Infernal, Telepatia 18 m",
      "habitats": [
        "Costa",
        "Subterrâneo",
        "Urbano",
        "Planar (Gehenna)"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Tranca Dimensional",
          "desc": "Outras criaturas não podem teleportar de ou para espaços a até 18 m do canoloth."
        },
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Sentidos Sobrenaturais",
          "desc": "Não pode ser surpreendido enquanto não estiver Incapacitado."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida ou Língua e um de Garra."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "4d8 Energia",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 7 (1d6 + 4) Perfurante mais 18 (4d8) Energia."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Energia",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 7 (1d6 + 4) Cortante mais 9 (2d8) Energia."
        },
        {
          "name": "Língua",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "9 m",
          "dmg": "1d12+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Ácido",
          "desc": "Ataque Corpo a Corpo: +7, alcance 9 m. Acerto: 10 (1d12 + 4) Perfurante mais 7 (2d6) Ácido; se Médio ou menor, fica Agarrado (CD 15), puxado até 9 m e Contido (máx. 1)."
        }
      ],
      "lore": "Yugoloth rastreador e guardião contratado para proteger cofres e impedir fugas por teleporte."
    },
    /* === ENTREGA 06: Mordenkainen Presents: Monsters of the Multiverse (Parte 2) === */
    {
      "id": "mpmm_sword_wraith_commander",
      "source": "MPMM",
      "priority": 2,
      "name": "Espectro da Espada Comandante",
      "en": "Sword Wraith Commander",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "8",
      "ac": 18,
      "hp": 127,
      "hpFormula": "15d8 + 60",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 18,
        "INT": 11,
        "SAB": 12,
        "CAR": 14
      },
      "skills": {
        "Percepção": 4
      },
      "resistances": [
        "Necrótico",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Inconsciente",
        "Envenenado",
        "Exaustão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Os idiomas que sabia em vida",
      "habitats": [
        "Planície",
        "Pântano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Desafiar a Expulsão",
          "desc": "Ele e espectros da espada a até 9 m têm Vantagem contra efeitos de expulsar mortos-vivos."
        },
        {
          "name": "Natureza Incomum",
          "desc": "Não precisa comer, beber, dormir ou respirar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Espada Longa ou Arco Longo."
        },
        {
          "name": "Espada Longa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 8 (1d8 + 4) ou 9 (1d10 + 4) Cortante."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "45/180 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +5, alcance 45/180 m. Acerto: 6 (1d8 + 2) Perfurante."
        },
        {
          "name": "Chamado da Honra (1/Dia)",
          "desc": "Se já sofreu dano no combate, ganha Vantagem em ataques até o fim do próximo turno e convoca 1d4 + 1 Espectros da Espada Guerreiros a até 9 m."
        }
      ],
      "bonusActions": [
        {
          "name": "Fúria Marcial",
          "desc": "Faz um ataque de Espada Longa ou Arco Longo com +9 (2d8) Necrótico extra, mas ataques contra ele têm Vantagem até o início do próximo turno."
        }
      ],
      "lore": "Comandante morto-vivo obcecado por glória que assombra campos de batalha e convoca seus soldados caídos."
    },
    {
      "id": "mpmm_corpse_flower",
      "source": "MPMM",
      "priority": 2,
      "name": "Flor-Cadáver",
      "en": "Corpse Flower",
      "size": "Grande",
      "type": "Planta",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "8",
      "ac": 12,
      "hp": 127,
      "hpFormula": "15d10 + 45",
      "initBonus": 2,
      "speed": {
        "walk": 6,
        "climb": 6
      },
      "attrs": {
        "FOR": 14,
        "DES": 14,
        "CON": 16,
        "INT": 7,
        "SAB": 15,
        "CAR": 3
      },
      "conditionImmunities": [
        "Cego",
        "Envenenado",
        "Surdo"
      ],
      "senses": "Percepção às Cegas 36 m (cego além disso); Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Pântano",
        "Urbano"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Cadáveres",
          "desc": "Armazena 1d6 + 3 (máx. 9) corpos humanoides com Cobertura Total."
        },
        {
          "name": "Escalada Aracnídea",
          "desc": "Pode escalar superfícies difíceis, inclusive tetos, sem teste de atributo."
        },
        {
          "name": "Cheiro de Morte",
          "desc": "Criatura viva que inicie turno a até 3 m da flor ou de seus zumbis faz TR CON CD 14 ou fica Envenenada até o início do próximo turno (imune 24h após passar)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Tentáculo."
        },
        {
          "name": "Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "2d6+2",
          "dmgType": "Concussão",
          "extraDmg": "3d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +5, alcance 3 m. Acerto: 9 (2d6 + 2) Concussão mais 10 (3d6) Veneno."
        },
        {
          "name": "Colheita dos Mortos",
          "desc": "Engole um cadáver humanoide desprotegido a até 3 m (junto com seu equipamento)."
        }
      ],
      "bonusActions": [
        {
          "name": "Digerir",
          "desc": "Digere um cadáver interno, recuperando 11 (2d10) PV e expelindo o equipamento."
        },
        {
          "name": "Reanimar",
          "desc": "Anima um cadáver interno como Zumbi aliado a até 1,5 m (que também exala Cheiro de Morte)."
        }
      ],
      "lore": "Planta carnívora necrófaga brotada sobre túmulos vis que coleta cadáveres para digeri-los ou reanimá-los como zumbis."
    },
    /* === ENTREGA 07: Mordenkainen Presents: Monsters of the Multiverse (Parte 3) === */
    {
      "id": "mpmm_blackguard",
      "source": "MPMM",
      "priority": 2,
      "name": "Guardião Sombrio",
      "en": "Blackguard",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Paladino",
      "alignment": "Neutro e Mau",
      "cr": "8",
      "ac": 18,
      "hp": 119,
      "hpFormula": "14d8 + 56",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 11,
        "CON": 18,
        "INT": 11,
        "SAB": 14,
        "CAR": 15
      },
      "saves": {
        "SAB": 5,
        "CAR": 5
      },
      "skills": {
        "Atletismo": 7,
        "Enganação": 5,
        "Intimidação": 5
      },
      "senses": "Percepção passiva 12",
      "languages": "Um idioma qualquer (geralmente Comum)",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Glaive ou Arco Curto."
        },
        {
          "name": "Glaive",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "1d10+4",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Necrótico",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 9 (1d10 + 4) Cortante mais 9 (2d8) Necrótico."
        },
        {
          "name": "Arco Curto",
          "atkType": "À Distância",
          "atkBonus": 3,
          "range": "24/96 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +3, alcance 24/96 m. Acerto: 5 (1d6 + 2) Perfurante."
        },
        {
          "name": "Aspecto Medonho (Recarga DC/DL)",
          "save": "SAB CD 13",
          "desc": "Inimigos a até 9 m: TR SAB CD 13 ou Amedrontados por 1 min (repete TR se terminar turno a mais de 9 m)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 13. 2/dia cada: Comando, Convocar Montaria, Dissipar Magia."
        }
      ],
      "bonusActions": [
        {
          "name": "Castigar",
          "save": "CON CD 13",
          "desc": "Logo após acertar um ataque, força TR CON CD 13 ou Cega por 1 min (repete TR ao fim do turno) ou Empurra 3 m e derruba (Caído)."
        }
      ],
      "lore": "Paladino perjuro que quebrou seus juramentos sagrados e se aliou a corruptores e mortos-vivos."
    },
    {
      "id": "mpmm_diviner_wizard",
      "source": "MPMM",
      "priority": 2,
      "name": "Mago Adivinhador",
      "en": "Diviner Wizard",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Qualquer Alinhamento",
      "cr": "8",
      "ac": 12,
      "hp": 90,
      "hpFormula": "20d8",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 9,
        "DES": 14,
        "CON": 11,
        "INT": 18,
        "SAB": 12,
        "CAR": 11
      },
      "saves": {
        "INT": 7,
        "SAB": 4
      },
      "skills": {
        "Arcanismo": 7,
        "História": 7
      },
      "senses": "Percepção passiva 11",
      "languages": "Quaisquer quatro idiomas",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Explosão Arcana."
        },
        {
          "name": "Explosão Arcana",
          "atkType": "Mágico Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "1,5 m",
          "range": "36 m",
          "dmg": "3d10+4",
          "dmgType": "Radiante",
          "desc": "Ataque Mágico Corpo a Corpo ou à Distância: +7, alcance 1,5 m ou 36 m. Acerto: 20 (3d10 + 4) Radiante."
        },
        {
          "name": "Revelação Arrebatadora (Recarga 5–6)",
          "save": "SAB CD 15",
          "dmg": "10d8",
          "dmgType": "Psíquico",
          "desc": "Esfera de 3 m de raio a até 36 m: TR SAB CD 15 ou 45 (10d8) Psíquico e Atordoado até o fim do próximo turno (metade em sucesso)."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência, CD 15. À vontade: Luz, Mãos Mágicas, Mensagem, Prestidigitação Arcana. 2/dia cada: Armadura Arcana (CA 15), Detectar Magia, Detectar Pensamentos, Ligação Telepática de Rary, Localizar Objeto, Olho Arcano, Relâmpago, Voo. 1/dia: Visão da Verdade."
        }
      ],
      "reactions": [
        {
          "name": "Presságio (3/Dia)",
          "desc": "Quando ele ou criatura visível rola ataque, salvaguarda ou teste, rola um d20 e escolhe se substitui a jogada original."
        }
      ],
      "lore": "Oráculo arcano que perscruta futuros possíveis e manipula o destino com presságios."
    },
    /* === ENTREGA 09: Mordenkainen Presents: Monsters of the Multiverse (Parte 5 — Final) === */
    {
      "id": "mpmm_shoosuva",
      "source": "MPMM",
      "priority": 2,
      "name": "Shoosuva",
      "en": "Shoosuva",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "8",
      "ac": 14,
      "hp": 136,
      "hpFormula": "16d10 + 48",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 13,
        "CON": 17,
        "INT": 7,
        "SAB": 14,
        "CAR": 9
      },
      "saves": {
        "DES": 4,
        "CON": 6,
        "SAB": 5
      },
      "resistances": [
        "Elétrico",
        "Frio",
        "Fogo"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Abissal, Gnoll, Telepatia 36 m",
      "habitats": [
        "Costa",
        "Floresta",
        "Planície",
        "Colina",
        "Planar (Abismo)"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um de Cauda Espicular."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "4d10+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 26 (4d10 + 4) Perfurante."
        },
        {
          "name": "Cauda Espicular",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "4,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "save": "CON CD 14",
          "desc": "Ataque Corpo a Corpo: +7, alcance 4,5 m. Acerto: 13 (2d8 + 4) Perfurante; TR CON CD 14 ou Envenenado e Paralisado (repete TR ao fim do turno)."
        }
      ],
      "bonusActions": [
        {
          "name": "Frenesi",
          "desc": "Quando reduz uma criatura a 0 PV com ataque corpo a corpo em seu turno, move-se até metade do deslocamento e faz um ataque de Mordida."
        }
      ],
      "lore": "Hiena demoníaca de cauda venenosa paralisante presenteada por Yeenoghu aos seus campeões gnolls favoritos."
    },
    {
      "id": "mpmm_howler",
      "source": "MPMM",
      "priority": 2,
      "name": "Uivador",
      "en": "Howler",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "8",
      "ac": 16,
      "hp": 90,
      "hpFormula": "12d10 + 24",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 17,
        "DES": 16,
        "CON": 15,
        "INT": 5,
        "SAB": 14,
        "CAR": 6
      },
      "skills": {
        "Percepção": 5
      },
      "resistances": [
        "Elétrico",
        "Frio",
        "Fogo",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Entende Abissal, mas não fala",
      "habitats": [
        "Deserto",
        "Planície",
        "Colina",
        "Subterrâneo",
        "Planar (Pandemônio)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Táticas de Grupo",
          "desc": "Vantagem em ataques se ao menos um aliado não Incapacitado estiver a até 1,5 m do alvo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Mordida Dilaceradora."
        },
        {
          "name": "Mordida Dilaceradora",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 10 (2d6 + 3) Perfurante, mais 22 (4d10) Psíquico se alvo estiver Amedrontado (ignora resistências a dano)."
        },
        {
          "name": "Uivo Destruidor de Mentes (Recarga 4–6)",
          "save": "SAB CD 13",
          "dmg": "3d10",
          "dmgType": "Psíquico",
          "desc": "Cone de 18 m: TR SAB CD 13 ou 16 (3d10) Psíquico, Amedrontado, Incapacitado e deslocamento reduzido à metade até o fim do próximo turno (imune 24h após passar)."
        }
      ],
      "lore": "Cão infernal de Pandemônio treinado em matilhas para estraçalhar a sanidade de tropas na Guerra de Sangue."
    },
    /* === ENTREGA 10: MToF Exclusivo + Tome of Beasts (Parte 1) === */
    {
      "id": "tob_bone_collective",
      "source": "ToB",
      "priority": 4,
      "name": "Aglomerado Ósseo",
      "en": "Bone Collective",
      "size": "Pequeno",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "8",
      "ac": 17,
      "hp": 120,
      "hpFormula": "16d6 + 64",
      "initBonus": 5,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 20,
        "CON": 18,
        "INT": 14,
        "SAB": 10,
        "CAR": 16
      },
      "saves": {
        "DES": 8
      },
      "skills": {
        "Arcanismo": 5,
        "Enganação": 6,
        "Furtividade": 11,
        "Percepção": 3
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado",
        "Exaustão"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 13",
      "languages": "Comum, Darakhul",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Consciência Coletiva",
          "desc": "Comunicação em 80 km; abaixo de 30 PV perde a mente coletiva (INT 0) e Conjuração Inata."
        },
        {
          "name": "Fúria",
          "desc": "Com 1 ação, alterna entre forma individual (conjura/furtivo) e enxame (ocupa espaço alheio e passa por frestas de 30 cm)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garras, ou um de Garras e um de Mordida, ou um ataque de Fúria."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "4d12+5",
          "dmgType": "Perfurante",
          "save": "CON CD 16",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 31 (4d12 + 5) Perfurante; TR CON CD 16 ou Veneno de Viperídeo Sanguíneo (Envenenado e -1d6 CAR a cada 4 h por até 24 h até 2 sucessos seguidos)."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "3d12+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 25 (3d12 + 5) Cortante."
        },
        {
          "name": "Fúria",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "0 m",
          "dmg": "8d12+5",
          "dmgType": "Perfurante",
          "save": "CON CD 15",
          "desc": "Ataque Corpo a Corpo: +8, alvo no espaço da fúria. Acerto: 57 (8d12 + 5) Perfurante (ou 31 [4d12 + 5] com ≤50% PV) + TR CON CD 15 ou Veneno de Viperídeo Sanguíneo."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 14 (+6 ataque), sem componentes materiais (requer 30+ PV). À vontade: Toque Necrótico. 3/dia: Animar Mortos (até 5 esqueletos/zumbis)."
        }
      ],
      "lore": "Enxame inteligente de milhares de ossos diminutos que se reorganizam em forma humanoide para espionar e envenenar vítimas."
    },
    {
      "id": "tob_ala",
      "source": "ToB",
      "priority": 4,
      "name": "Ala",
      "en": "Ala",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "8",
      "ac": 17,
      "hp": 127,
      "hpFormula": "15d8 + 60",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 16,
        "CON": 18,
        "INT": 10,
        "SAB": 16,
        "CAR": 8
      },
      "skills": {
        "Atletismo": 8,
        "Furtividade": 6,
        "Percepção": 9
      },
      "immunities": [
        "Elétrico",
        "Trovão",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 19",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Floresta",
        "Montanha"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Sobrevoo",
          "desc": "Não provoca ataques de oportunidade ao voar para fora do alcance de um inimigo."
        },
        {
          "name": "Carne Envenenada",
          "desc": "Quem morder a ala faz TR CON CD 16 ou sofre 10 (3d6) Veneno."
        },
        {
          "name": "Força da Tempestade",
          "desc": "Sob tempestade elétrica, alvos têm Desvantagem contra Beijo Elétrico."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garras, ou um de Garras e um de Mordida."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d10+5",
          "dmgType": "Perfurante",
          "save": "CON CD 16",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 10 (1d10 + 5) Perfurante; TR CON CD 16 ou +10 (3d6) Veneno."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 14 (2d8 + 5) Cortante."
        },
        {
          "name": "Beijo Elétrico (Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "8d6",
          "dmgType": "Veneno",
          "desc": "Criatura a até 15 m: TR DES CD 16 (Desv. sob tempestade elétrica) ou 28 (8d6) Veneno (metade em sucesso)."
        }
      ],
      "lore": "Feérico parasítico nascido da morte de entes que surge como redemoinho escuro cercado de trovoadas."
    },
    {
      "id": "tob_chained_angel",
      "source": "ToB",
      "priority": 4,
      "name": "Anjo Acorrentado",
      "en": "Chained Angel",
      "size": "Médio",
      "type": "Celestial",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "8",
      "ac": 16,
      "hp": 88,
      "hpFormula": "16d8 + 16",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 18,
        "DES": 16,
        "CON": 12,
        "INT": 12,
        "SAB": 18,
        "CAR": 20
      },
      "saves": {
        "DES": 6,
        "SAB": 7,
        "CAR": 8
      },
      "skills": {
        "Percepção": 7
      },
      "resistances": [
        "Perfurante"
      ],
      "immunities": [
        "Fogo",
        "Radiante"
      ],
      "senses": "Visão no Escuro 60 m; Percepção passiva 17",
      "languages": "Celestial, Comum, Infernal",
      "habitats": [
        "Planar (Planos Inferiores)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Redenção",
          "desc": "Conjurar Arrombar nele expõe o conjurador a 3d10 Fogo + 3d10 Radiante (TR DES CD 16 metade), mas permite ao anjo fazer TR SAB CD 20 para quebrar as correntes e voltar ao Bem."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Espada Grande Flamejante."
        },
        {
          "name": "Espada Grande Flamejante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "extraDmg": "3d10 Fogo",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 11 (2d6 + 4) Cortante mais 16 (3d10) Fogo."
        },
        {
          "name": "Glória Caída (Recarga 5–6)",
          "save": "FOR CD 15",
          "dmg": "3d12",
          "dmgType": "Radiante",
          "desc": "Criaturas visíveis a até 15 m: TR FOR CD 15 ou 19 (3d12) Radiante e Caídas (metade sem cair em sucesso)."
        }
      ],
      "reactions": [
        {
          "name": "Astúcia Ínfera",
          "desc": "Quando magia divina é conjurada a até 18 m, pode anulá-la com teste de CAR CD 10 + círculo da magia."
        }
      ],
      "lore": "Celestial capturado e torturado por corruptores que serve ao mal contra a vontade, podendo ser redimido por Arrombar."
    },
    {
      "id": "tob_deep_one_archimandrite",
      "source": "ToB",
      "priority": 4,
      "name": "Arquimandrita Abissal",
      "en": "Deep One Archimandrite",
      "size": "Grande",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "8",
      "ac": 15,
      "hp": 153,
      "hpFormula": "18d10 + 54",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "swim": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 15,
        "CON": 17,
        "INT": 12,
        "SAB": 17,
        "CAR": 19
      },
      "saves": {
        "DES": 5,
        "SAB": 6,
        "CAR": 7
      },
      "skills": {
        "Arcanismo": 4,
        "Percepção": 6
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Frio",
        "Trovão"
      ],
      "senses": "Visão no Escuro 72 m; Percepção passiva 16",
      "languages": "Comum, Dialeto do Vazio",
      "habitats": [
        "Costa",
        "Subaquático"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Fúria Frenética",
          "desc": "Após sofrer 10+ dano em um único ataque, ganha Vantagem, +4 de dano e um ataque extra de Tridente Profano no próximo turno."
        },
        {
          "name": "Resistência Lendária (1/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Profundezas Eufóticas",
          "desc": "Imune à pressão oceânica."
        },
        {
          "name": "Voz do Arquimandrita",
          "desc": "Zumbido alto convoca todos os abissais a até 1,6 km."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Garras e um de Tridente Profano."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 14 (2d8 + 5) Cortante."
        },
        {
          "name": "Tridente Profano",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d8+5",
          "dmgType": "Perfurante",
          "extraDmg": "2d12 Necrótico",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 14 (2d8 + 5) Perfurante mais 13 (2d12) Necrótico."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 15 (+7 ataque), sem componentes materiais. À vontade: Bênção, Chama Sagrada, Revivificar, Sugestão, Toque Chocante. 3/dia cada: Enfeitiçar Pessoa, Despedaçar, Relâmpago, Santuário. 1/dia cada: Cone de Frio, Corrente de Relâmpagos, Tempestade Glacial."
        }
      ],
      "lore": "Sumo sacerdote colossal dos abissais que comanda tempestades e convoca todos os abissais em 1,6 km."
    },
    {
      "id": "tob_blemmyes",
      "source": "ToB",
      "priority": 4,
      "name": "Blêmio",
      "en": "Blemmyes",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "8",
      "ac": 15,
      "hp": 168,
      "hpFormula": "16d10 + 80",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 13,
        "CON": 20,
        "INT": 7,
        "SAB": 12,
        "CAR": 5
      },
      "skills": {
        "Intimidação": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Gigante",
      "habitats": [
        "Deserto",
        "Colina",
        "Montanha"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Compulsão Carnívora",
          "desc": "Ao ver uma criatura Incapacitada, faz TR SAB CD 11 ou é compelido a avançar e atacá-la."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pancada e um de Mordida."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "4d6+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 19 (4d6 + 5) Perfurante; se alvo Incapacitado Médio ou menor, é Engolido (Cego, Contido, Cobertura Total, 14 [4d6] Ácido/turno; máx. 1; 20+ dano interno força TR CON CD 16 para vomitar)."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Concussão",
          "save": "SAB CD 16",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 14 (2d8 + 5) Concussão; TR SAB CD 16 ou Atordoado até o fim do próximo turno."
        },
        {
          "name": "Pedregulho",
          "atkType": "À Distância",
          "atkBonus": 8,
          "range": "9/36 m",
          "dmg": "4d10+5",
          "dmgType": "Concussão",
          "save": "SAB CD 16",
          "desc": "Ataque à Distância: +8, alcance 9/36 m. Acerto: 27 (4d10 + 5) Concussão; TR SAB CD 16 ou Amedrontado até o fim do próximo turno."
        }
      ],
      "lore": "Gigante sem cabeça com olhos e bocarra voraz no peito que atordoa e devora humanoides vivos."
    },
    {
      "id": "tob_brutalizer",
      "source": "ToB",
      "priority": 4,
      "name": "Brutalizador",
      "en": "Brutalizer",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "8",
      "ac": 17,
      "hp": 115,
      "hpFormula": "10d10 + 60",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "climb": 6
      },
      "attrs": {
        "FOR": 22,
        "DES": 14,
        "CON": 22,
        "INT": 2,
        "SAB": 10,
        "CAR": 13
      },
      "saves": {
        "DES": 5,
        "CON": 9
      },
      "skills": {
        "Percepção": 3
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Ginga Poderosa",
          "desc": "Atacando sem se mover no turno, faz Garras com Vantagem."
        },
        {
          "name": "Espinhos",
          "desc": "Criatura que o agarre sofre 4 (1d8) Perfurante no início do próprio turno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um de Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d12+6",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 19 (2d12 + 6) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "5d12+6",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 3 m. Acerto: 38 (5d12 + 6) Cortante."
        }
      ],
      "lore": "Urso monstruoso de pelagem espinhosa movido por espíritos sombrios da floresta que dilacera tudo que encontra."
    },
    {
      "id": "tob_dragonleaf_tree",
      "source": "ToB",
      "priority": 4,
      "name": "Árvore Folha-de-Dragão",
      "en": "Dragonleaf Tree",
      "size": "Grande",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "8",
      "ac": 16,
      "hp": 152,
      "hpFormula": "16d10 + 64",
      "initBonus": 0,
      "speed": {
        "walk": 1.5
      },
      "attrs": {
        "FOR": 16,
        "DES": 10,
        "CON": 19,
        "INT": 3,
        "SAB": 12,
        "CAR": 17
      },
      "immunities": [
        "Conforme a cor dracônica (Ácido, Elétrico, Fogo ou Frio)"
      ],
      "conditionImmunities": [
        "Cego",
        "Surdo"
      ],
      "senses": "Percepção às Cegas 36 m; Percepção passiva 11",
      "languages": "Entende o idioma de seu criador/mestre",
      "habitats": [
        "Floresta",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Leais aos Mestres Dragões",
          "desc": "Vantagem em TR contra compulsão/enfeitiçar e contra Enganação/Persuasão/Intimidação para trair seu mestre."
        },
        {
          "name": "Fraquezas",
          "desc": "Árvores imunes a Fogo têm Vulnerabilidade a Frio, e vice-versa."
        }
      ],
      "actions": [
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "10d10+3",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +6, alcance 3 m. Acerto: 58 (10d10 + 3) Concussão."
        },
        {
          "name": "Folhas",
          "atkType": "À Distância",
          "atkBonus": 3,
          "range": "9/18 m",
          "dmg": "10d8",
          "dmgType": "Cortante",
          "desc": "Ataque à Distância: +3, alcance 9/18 m. Acerto: 45 (10d8) Cortante."
        },
        {
          "name": "Arma de Sopro (Recarga 6)",
          "save": "DES CD 15",
          "dmg": "14d6",
          "dmgType": "Elemental",
          "desc": "Linha de 18 m (Ácido/Elétrico) ou cone de 9 m (Fogo/Frio) conforme o dragão patrono: TR DES CD 15 ou 49 (14d6) dano elemental (metade em sucesso)."
        }
      ],
      "lore": "Carvalho místico imbuído de poder dracônico que guarda bosques sagrados de lordes dragões."
    },
    /* === ENTREGA 11: Tome of Beasts (Parte 2) === */
    {
      "id": "tob_monolith_champion",
      "source": "ToB",
      "priority": 4,
      "name": "Campeão Monolítico",
      "en": "Monolith Champion",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Neutro",
      "cr": "8",
      "ac": 17,
      "hp": 102,
      "hpFormula": "12d10 + 36",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 12,
        "CON": 16,
        "INT": 10,
        "SAB": 10,
        "CAR": 10
      },
      "immunities": [
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos (exceto adamante)"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Élfico, Umbralês",
      "habitats": [
        "Planar (Faéria / Sombral)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Destituição Flagrante",
          "desc": "Em corte/castelo feérico, acertando Espada Grande força TR CAR CD 14 ou alvo fica Invisível, inaudível e Paralisado enquanto cópia ilusória controlada pelo campeão ocupa seu lugar."
        },
        {
          "name": "Chama Feérica",
          "desc": "Infunde ataques com dano Frio ou Fogo à escolha (já incluído)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Espada Grande ou dois de Pancada."
        },
        {
          "name": "Espada Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "3d6+4",
          "dmgType": "Cortante",
          "extraDmg": "2d10 Frio ou Fogo",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 14 (3d6 + 4) Cortante mais 11 (2d10) Frio ou Fogo."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Concussão",
          "extraDmg": "2d10 Frio ou Fogo",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 11 (2d6 + 4) Concussão mais 11 (2d10) Frio ou Fogo."
        }
      ],
      "lore": "Armadura monolítica ornamentada dos feéricos das sombras com crânio decorativo que substitui invasores por ilusões sombrias."
    },
    {
      "id": "tob_chronalmental",
      "source": "ToB",
      "priority": 4,
      "name": "Cronomental",
      "en": "Chronalmental",
      "size": "Grande",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "8",
      "ac": 17,
      "hp": 152,
      "hpFormula": "16d10 + 64",
      "initBonus": 5,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 20,
        "CON": 19,
        "INT": 9,
        "SAB": 13,
        "CAR": 6
      },
      "immunities": [
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Envenenado",
        "Exaustão",
        "Inconsciente",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Celestial, Infernal",
      "habitats": [
        "Planar (Plano Astral)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Corpo Temporal",
          "desc": "Sucesso automático contra Lentidão, Celeridade ou similares, recuperando 13 (3d8) PV."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz 1d4 + 1 ataques de Pancada (+1 enquanto usando Roubar Tempo)."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d10+5",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 16 (2d10 + 5) Concussão."
        },
        {
          "name": "Roubar Tempo (1/Dia)",
          "save": "SAB CD 16",
          "desc": "Criatura visível a até 9 m: TR SAB CD 16 ou cronomental ganha +10 iniciativa, +9 m deslocamento e +1 Pancada, enquanto alvo perde metade do desloc., sem Reações e só ação ou ação bônus (repete TR ao fim do turno)."
        },
        {
          "name": "Deslocar (Recarga 5–6)",
          "save": "SAB CD 16",
          "desc": "Criatura visível a até 9 m: TR SAB CD 16 ou removida do tempo por 1 min (ação para repetir TR e retornar)."
        }
      ],
      "reactions": [
        {
          "name": "Passo Entre Segundos (Recarga 4–6)",
          "desc": "Quando criatura visível entra a 1,5 m, teleporta-se até 18 m para um espaço que ocupava antes."
        }
      ],
      "lore": "Elemental feito de energia temporal pura atraído por campos de batalha e calamidades históricas."
    },
    {
      "id": "tob_kishi_demon",
      "source": "ToB",
      "priority": 4,
      "name": "Demônio Kishi",
      "en": "Kishi Demon",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "8",
      "ac": 18,
      "hp": 119,
      "hpFormula": "14d8 + 56",
      "initBonus": 5,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 19,
        "DES": 20,
        "CON": 19,
        "INT": 15,
        "SAB": 11,
        "CAR": 22
      },
      "saves": {
        "DES": 8,
        "CON": 7,
        "SAB": 3
      },
      "skills": {
        "Atuação": 9,
        "Enganação": 9,
        "Percepção": 3
      },
      "resistances": [
        "Elétrico",
        "Frio",
        "Fogo",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 13",
      "languages": "Abissal, Celestial, Comum, Dracônico, Telepatia 36 m",
      "habitats": [
        "Deserto",
        "Planície",
        "Urbano",
        "Planar (Abismo)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Duas Cabeças",
          "desc": "Vantagem em Percepção e TR contra Amedrontado, Atordoado, Cego, Enfeitiçado, Inconsciente ou Surdo."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e três de Lança."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 12 (2d6 + 5) Perfurante."
        },
        {
          "name": "Lança",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +7, alcance 1,5 m ou 6/18 m. Acerto: 7 (1d6 + 4) ou 8 (1d8 + 4) Perfurante."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 17, sem componentes materiais. À vontade: Detectar Magia, Detectar o Bem e o Mal, Sugestão. 3/dia: Loquacidade. 1/dia: Dominar Pessoa."
        }
      ],
      "bonusActions": [
        {
          "name": "Escudo de Troféus",
          "desc": "Ao matar inimigo no próprio turno, eleva CA para 20 por 24 h e impõe Desvantagem em ataques de criaturas da mesma raça da vítima."
        }
      ],
      "lore": "Demônio sedutor de duas faces — guerreiro belo à frente e focinho de hiena atrás da cabeça — que decora seu escudo com troféus."
    },
    /* === ENTREGA 12: Tome of Beasts (Parte 3) === */
    {
      "id": "tob_lunar_devil",
      "source": "ToB",
      "priority": 4,
      "name": "Diabo Lunar",
      "en": "Lunar Devil",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "8",
      "ac": 16,
      "hp": 94,
      "hpFormula": "9d10 + 45",
      "initBonus": 5,
      "speed": {
        "walk": 12,
        "fly": 18
      },
      "attrs": {
        "FOR": 21,
        "DES": 21,
        "CON": 20,
        "INT": 16,
        "SAB": 15,
        "CAR": 18
      },
      "saves": {
        "FOR": 8,
        "DES": 8,
        "CON": 8,
        "SAB": 5
      },
      "skills": {
        "Percepção": 5
      },
      "resistances": [
        "Frio",
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Celestial, Dracônico, Élfico, Infernal, Silvestre, Telepatia 36 m",
      "habitats": [
        "Floresta",
        "Planar (Sombral / Nove Infernos)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Visão Diabólica",
          "desc": "Escuridão mágica não impede sua visão no escuro."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Incorporeidade da Luz",
          "desc": "Sob o luar, é imune a ataques não mágicos e sofre apenas metade do dano de armas mágicas corpóreas (exceto Energia)."
        },
        {
          "name": "Passo da Luz",
          "desc": "1/rodada, gasta metade do deslocamento para teleportar-se até 24 m entre raios de luar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz Mordida, Garras e Cauda, ou dois ataques de Projétil de Luar."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d12+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 11 (1d12 + 5) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 12 (2d6 + 5) Cortante."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "1d8+5",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 9 (1d8 + 5) Concussão."
        },
        {
          "name": "Projétil de Luar",
          "atkType": "Mágico à Distância",
          "atkBonus": 7,
          "range": "45 m",
          "dmg": "3d12",
          "dmgType": "Frio",
          "save": "CON CD 15",
          "desc": "Ataque Mágico à Distância: +7, alcance 45 m. Acerto: 19 (3d12) Frio; TR CON CD 15 ou Cego por 4 rodadas."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 15, sem componentes materiais. À vontade: Âncora Planar, Imagem Maior, Voo. 3/dia: Invisibilidade Maior. 1/dia: Muralha de Gelo."
        }
      ],
      "lore": "Diabo alado vaidoso ligado ao luar e aliado de feéricos das sombras e lobisomens, semi-incorpóreo sob a luz da lua."
    },
    {
      "id": "tob_idolic_deity",
      "source": "ToB",
      "priority": 4,
      "name": "Divindade Idólica",
      "en": "Idolic Deity",
      "size": "Pequeno",
      "type": "Constructo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "8",
      "ac": 17,
      "hp": 90,
      "hpFormula": "12d6 + 48",
      "initBonus": 5,
      "speed": {
        "walk": 0,
        "fly": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 20,
        "CON": 18,
        "INT": 10,
        "SAB": 11,
        "CAR": 20
      },
      "saves": {
        "SAB": 3
      },
      "skills": {
        "Enganação": 8,
        "Furtividade": 8
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Frio",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Telepatia 18 m",
      "habitats": [
        "Deserto",
        "Subterrâneo"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Aura de Apostasia",
          "desc": "Clérigos e paladinos vendo-a precisam passar em TR SAB CD 16 ao conjurar magia ou usar característica de classe, ou a gastam sem efeito."
        },
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil; sofre 5 (1d10) Energia se terminar turno em objeto."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Seduzir os Justos e faz dois ataques de Pancada."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d6+5",
          "dmgType": "Concussão",
          "extraDmg": "4d8 Psíquico",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 8 (1d6 + 5) Concussão mais 18 (4d8) Psíquico."
        },
        {
          "name": "Seduzir os Justos",
          "desc": "Criatura visível a até 9 m tem Desvantagem em ataques, salvaguardas ou testes de atributo (à escolha) até fim do próximo turno (Proteção contra o Bem e o Mal / Círculo Mágico previnem)."
        }
      ],
      "bonusActions": [
        {
          "name": "Furtividade nas Sombras",
          "desc": "Em meia-luz ou sombras, realiza Esconder-se."
        }
      ],
      "lore": "Ídolo demoníaco flutuante habitado por resquícios sombrios de falsos deuses que abala a fé de clérigos e paladinos."
    },
    {
      "id": "tob_rust_drake",
      "source": "ToB",
      "priority": 4,
      "name": "Draco da Ferrugem",
      "en": "Rust Drake",
      "size": "Médio",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "8",
      "ac": 17,
      "hp": 161,
      "hpFormula": "19d8 + 76",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "burrow": 1.5,
        "fly": 30
      },
      "attrs": {
        "FOR": 20,
        "DES": 15,
        "CON": 19,
        "INT": 12,
        "SAB": 8,
        "CAR": 8
      },
      "skills": {
        "Furtividade": 5,
        "Percepção": 3
      },
      "vulnerabilities": [
        "Ácido"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado",
        "Paralisado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Montanha",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um de Golpe de Cauda."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "3d8+5",
          "dmgType": "Perfurante",
          "save": "CON CD 16",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 18 (3d8 + 5) Perfurante; TR CON CD 16 ou contrai Tétano do Draco da Ferrugem (após 1d4 dias, falha pós-descanso reduz DES em 1d3 e Paralisado 24 h)."
        },
        {
          "name": "Golpe de Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 14 (2d8 + 5) Concussão."
        },
        {
          "name": "Vômito de Sucata (Recarga 5–6)",
          "save": "DES CD 15",
          "dmg": "10d10",
          "dmgType": "Cortante",
          "desc": "Cone de 4,5 m: TR DES CD 15 ou 55 (10d10) Cortante (metade em sucesso) + TR CON CD 15 ou contrai Tétano do Draco da Ferrugem."
        }
      ],
      "lore": "Draco corrompido feito de lascas metálicas enferrujadas que vomita cones de sucata cortante e transmite tétano paralisante."
    },
    {
      "id": "tob_young_cave_dragon",
      "source": "ToB",
      "priority": 4,
      "name": "Dragão das Cavernas Jovem",
      "en": "Young Cave Dragon",
      "size": "Grande",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "8",
      "ac": 17,
      "hp": 157,
      "hpFormula": "15d10 + 75",
      "initBonus": 1,
      "speed": {
        "walk": 12,
        "climb": 6,
        "fly": 6,
        "burrow": 12
      },
      "attrs": {
        "FOR": 22,
        "DES": 12,
        "CON": 20,
        "INT": 10,
        "SAB": 12,
        "CAR": 18
      },
      "saves": {
        "DES": 4,
        "CON": 8,
        "SAB": 4,
        "CAR": 7
      },
      "skills": {
        "Furtividade": 4,
        "Percepção": 4
      },
      "immunities": [
        "Ácido",
        "Trovão",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 36 m; Percepção passiva 14",
      "languages": "Comum, Darakhul, Dracônico",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Escavador de Túneis",
          "desc": "Escava rocha sólida a metade do deslocamento deixando túnel de 3 m × 1,5 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e dois de Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d6+6",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 13 (2d6 + 6) Perfurante mais 3 (1d6) Veneno."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d6+6",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 13 (2d6 + 6) Cortante."
        },
        {
          "name": "Sopro Venenoso (Recarga 5–6)",
          "save": "CON CD 16",
          "dmg": "13d6",
          "dmgType": "Veneno",
          "desc": "Cone de 9 m: TR CON CD 16 ou 45 (13d6) Veneno e Envenenado até descanso curto/longo (metade sem envenenar em sucesso)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 15, sem componentes materiais. 3/dia: Escuridão. 1/dia cada: Contramagia, Teia, Turvar."
        }
      ],
      "reactions": [
        {
          "name": "Rufo de Espinhos",
          "save": "DES CD 16",
          "dmg": "1d8",
          "dmgType": "Perfurante",
          "desc": "Criatura tentando entrar adjacente faz TR DES CD 16 ou sofre 4 (1d8) Perfurante e não entra a 1,5 m."
        }
      ],
      "lore": "Dragão subterrâneo jovem que embosca presas de chaminés verticais usando seu rufo de espinhos."
    },
    {
      "id": "tob_dune_mimic",
      "source": "ToB",
      "priority": 4,
      "name": "Duna Mímica",
      "en": "Dune Mimic",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "Metamorfo",
      "alignment": "Neutro",
      "cr": "8",
      "ac": 13,
      "hp": 168,
      "hpFormula": "16d12 + 64",
      "initBonus": -1,
      "speed": {
        "walk": 3
      },
      "attrs": {
        "FOR": 20,
        "DES": 8,
        "CON": 18,
        "INT": 9,
        "SAB": 13,
        "CAR": 10
      },
      "skills": {
        "Percepção": 4
      },
      "immunities": [
        "Ácido"
      ],
      "conditionImmunities": [
        "Caído"
      ],
      "senses": "Sentido Sísmico 9 m, Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Adesiva (Objeto/Terreno)",
          "desc": "Quem a tocar fica Agarrado (CD 15 com Desvantagem para escapar)."
        },
        {
          "name": "Aparência Falsa",
          "desc": "Imóvel, indistinguível de uma duna ou ruína comum."
        },
        {
          "name": "Imobilizadora",
          "desc": "Vantagem em ataques contra criaturas agarradas por ela."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz quatro ataques de Pseudópode."
        },
        {
          "name": "Pseudópode",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d8+5",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 14 (2d8 + 5) Concussão (aplica Adesiva se em forma de objeto/terreno)."
        },
        {
          "name": "Engolfar",
          "desc": "Engolfa todas as criaturas agarradas: sem respirar, Contidas, Cobertura Total, 18 (4d8) Ácido no início de cada turno da duna (ação FOR CD 15 escapa)."
        },
        {
          "name": "Metamorfa",
          "desc": "Polimorfa-se em objeto Enorme ou trecho de paisagem de até 7,5 m × 7,5 m."
        }
      ],
      "lore": "Mímico colossal do deserto que assume a forma de dunas, oásis ou ruínas para aderir e engolfar caravanas inteiras."
    },
    /* === ENTREGA 13: Tome of Beasts (Parte 4) === */
    {
      "id": "tob_spectral_guardian_arcane",
      "source": "ToB",
      "priority": 4,
      "name": "Égide Espectral (Guardião Arcano)",
      "en": "Spectral Guardian (Arcane Guardian)",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "8",
      "ac": 14,
      "hp": 110,
      "hpFormula": "13d8 + 52",
      "initBonus": 4,
      "speed": {
        "walk": 0,
        "fly": 18
      },
      "attrs": {
        "FOR": 6,
        "DES": 18,
        "CON": 18,
        "INT": 11,
        "SAB": 16,
        "CAR": 18
      },
      "saves": {
        "DES": 7,
        "SAB": 6
      },
      "resistances": [
        "Ácido",
        "Elétrico",
        "Fogo",
        "Trovão",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Frio",
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Agarrado",
        "Amedrontado",
        "Caído",
        "Contido",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Entende os idiomas que conhecia em vida, mas não fala",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil; sofre 5 (1d10) Energia se terminar turno em objeto."
        },
        {
          "name": "Vinculados à Tumba",
          "desc": "Não pode se afastar mais de 30 m do local que protege."
        },
        {
          "name": "Miasma Definhante",
          "desc": "Criatura que inicie turno no espaço do guardião faz TR CON CD 15 ou sofre 18 (4d8) Necrótico e reduz PV máx. igualmente até descanso longo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Rasgo Espectral."
        },
        {
          "name": "Rasgo Espectral",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Necrótico",
          "save": "SAB CD 14",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 13 (2d8 + 4) Necrótico; TR SAB CD 14 ou Amedrontado com desl. 0 até o fim do próximo turno."
        },
        {
          "name": "Conjuração (Feiticeiro 9º nível)",
          "desc": "Carisma, CD 15 (+7 ataque), sem componentes materiais. Truques: Bolha Ácida, Ilusão Menor, Luzes Dançantes, Raio de Gelo, Toque Necrótico. 1º (4): Armadura Arcana, Raio Nauseante. 2º (3): Escuridão, Raio Ardente. 3º (3): Lentidão, Medo, Nuvem Fétida. 4º (3): Malogro, Tempestade Glacial. 5º (1): Cone de Frio."
        }
      ],
      "lore": "Variante conjuradora da égide espectral: antigo feiticeiro amaldiçoado que defende sua tumba com feitiços mortais."
    },
    /* === ENTREGA 14: Tome of Beasts (Parte 5) === */
    {
      "id": "tob_liosalfar",
      "source": "ToB",
      "priority": 4,
      "name": "Liosalfar",
      "en": "Liosalfar",
      "size": "Grande",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "8",
      "ac": 17,
      "hp": 110,
      "hpFormula": "20d10",
      "initBonus": 7,
      "speed": {
        "walk": 0,
        "fly": 18
      },
      "attrs": {
        "FOR": 10,
        "DES": 25,
        "CON": 10,
        "INT": 18,
        "SAB": 18,
        "CAR": 12
      },
      "saves": {
        "DES": 10,
        "CON": 3,
        "INT": 7,
        "SAB": 7,
        "CAR": 4
      },
      "skills": {
        "Arcanismo": 7,
        "Intuição": 7,
        "Percepção": 7
      },
      "resistances": [
        "Ácido",
        "Elétrico",
        "Frio",
        "Fogo",
        "Trovão",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Psíquico",
        "Radiante",
        "Veneno"
      ],
      "conditionImmunities": [
        "Agarrado",
        "Caído",
        "Cego",
        "Contido",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Inconsciente",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Percepção às Cegas 36 m, Visão Verdadeira 18 m; Percepção passiva 17",
      "languages": "Celestial, Comum, Élfico, Gigante",
      "habitats": [
        "Ártico",
        "Planar (Plano Astral)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil; sofre 5 (1d10) Energia se terminar turno em objeto."
        },
        {
          "name": "Mentalidade Alienígena / Luziforme",
          "desc": "Imune a efeitos psicológicos, polimorfia e redução de atributo; ler sua mente impõe Confusão por 1 rodada."
        },
        {
          "name": "Vulnerabilidade à Escuridão",
          "desc": "Iniciar turno em escuridão mágica causa 11 (2d10) Necrótico (TR CON CD 14 metade)."
        },
        {
          "name": "Brilho Prismático",
          "desc": "Emana iluminação equivalente a Luz do Dia (pode reduzir até brilho de tocha)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Toque Disruptivo."
        },
        {
          "name": "Toque Disruptivo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "4d12",
          "dmgType": "Radiante",
          "save": "SAB CD 15",
          "desc": "Ataque Corpo a Corpo: +10, alcance 1,5 m. Acerto: 26 (4d12) Radiante; TR SAB CD 15 ou Atordoado por 1 rodada."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Inteligência, CD 15 (+7 ataque), sem componentes materiais. À vontade: Acudir os Moribundos, Augúrio, Detectar Magia, Imagem Silenciosa, Leque Cromático, Luz, Luzes Dançantes. 2/dia cada: Alterar-se, Padrão Hipnótico, Presságio, Rajada Prismática, Raio Ardente, Turvar. 1/dia cada: Raio Solar, Terreno Alucinatório, Transição Planar."
        }
      ],
      "lore": "Enigmático 'elfo da luz' das auroras boreais composto inteiramente de cores oscilantes que reorganiza os padrões do destino."
    },
    /* === ENTREGA 15: Tome of Beasts (Parte 6) === */
    {
      "id": "tob_mallqui",
      "source": "ToB",
      "priority": 4,
      "name": "Mallqui",
      "en": "Mallqui",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "8",
      "ac": 14,
      "hp": 120,
      "hpFormula": "16d8 + 48",
      "initBonus": -1,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 16,
        "DES": 9,
        "CON": 16,
        "INT": 11,
        "SAB": 16,
        "CAR": 14
      },
      "saves": {
        "INT": 3,
        "CAR": 5
      },
      "skills": {
        "História": 3,
        "Intuição": 6,
        "Religião": 3
      },
      "resistances": [
        "Elétrico",
        "Frio",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Todos os que conhecia em vida",
      "habitats": [
        "Montanha",
        "Deserto"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Regeneração / Sensibilidade à Água",
          "desc": "Recupera 10 PV/turno (bloqueado por dano de água: 1d10 respingo, 2d10/rodada na chuva, 4d10/rodada submersa)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Aura Árida e faz dois ataques de Toque Dissecante."
        },
        {
          "name": "Toque Dissecante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "5d6+3",
          "dmgType": "Necrótico",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 20 (5d6 + 3) Necrótico."
        },
        {
          "name": "Explosão Árida",
          "atkType": "Mágico à Distância",
          "atkBonus": 7,
          "range": "9/27 m",
          "dmg": "3d6+3",
          "dmgType": "Necrótico",
          "desc": "Ataque Mágico à Distância: +7, alcance 9/27 m. Acerto: 13 (3d6 + 3) Necrótico."
        },
        {
          "name": "Aura Árida",
          "save": "CON CD 15",
          "dmg": "2d10",
          "dmgType": "Necrótico",
          "desc": "Criaturas a até 6 m: TR CON CD 15 ou 11 (2d10) Necrótico e +1 nível de exaustão (imune 24h após passar)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Sabedoria, CD 15 (+7 ataque), sem componentes materiais. À vontade: Criar Chamas, Arte Druídica. 4/dia cada: Criar ou Destruir Água, Emaranhar. 2/dia: Localizar Animais ou Plantas. 1/dia cada: Crescimento de Plantas, Dissipar Magia, Muralha de Vento."
        }
      ],
      "lore": "Múmia ancestral venerada dos platôs gelados que julga transgressores drenando toda a umidade do ar, mas apodrece ao contato com água."
    },
    {
      "id": "tob_qwyllion",
      "source": "ToB",
      "priority": 4,
      "name": "Qwyllion",
      "en": "Qwyllion",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "8",
      "ac": 16,
      "hp": 110,
      "hpFormula": "13d8 + 52",
      "initBonus": 5,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 20,
        "CON": 19,
        "INT": 12,
        "SAB": 13,
        "CAR": 16
      },
      "saves": {
        "DES": 8,
        "CAR": 6
      },
      "skills": {
        "Acrobacia": 11,
        "Percepção": 4
      },
      "resistances": [
        "Ácido",
        "Elétrico",
        "Frio",
        "Fogo",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Dialeto do Vazio, Goblin, Infernal, Silvestre",
      "habitats": [
        "Floresta",
        "Pântano",
        "Deserto"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Disruptivas",
          "desc": "Conjuradores a até 12 m têm Desvantagem em testes de concentração."
        },
        {
          "name": "Aura Nauseabunda",
          "desc": "Iniciar turno a até 6 m exige TR CON CD 14 ou Envenenado 1d8 rodadas (2ª falha: Incapacitado; 3ª falha: cai a 0 PV; sucesso dá imunidade 24 h)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Encarada Mortal (se disponível) e faz dois ataques de Garras."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "3d12+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 24 (3d12 + 5) Cortante."
        },
        {
          "name": "Encarada Mortal (Recarga 5–6)",
          "save": "CON CD 14",
          "dmg": "3d8+3",
          "dmgType": "Necrótico",
          "desc": "Alvo a até 6 m: TR CON CD 14 ou 16 (3d8 + 3) Necrótico e Incapacitado até próx. turno (humanoide morto ergue-se como Espectro sob seu controle em 2d4 h)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 14, sem componentes materiais. 3/dia: Despedaçar, Dominar Pessoa (alcance 6 m)."
        }
      ],
      "lore": "Ninfa corrompida por mana selvagem cujo olhar mata e escraviza espectros e cuja aura nauseante derruba até 0 PV."
    },
    /* === ENTREGA 16: Tome of Beasts (Parte 7 + Apêndice A) === */
    {
      "id": "tob_emerald_order_cult_leader",
      "source": "ToB",
      "priority": 4,
      "name": "Líder do Culto da Ordem Esmeralda",
      "en": "Emerald Order Cult Leader",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Qualquer Raça",
      "alignment": "Leal e Mau",
      "cr": "8",
      "ac": 14,
      "hp": 117,
      "hpFormula": "18d8 + 36",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 10,
        "CON": 14,
        "INT": 15,
        "SAB": 20,
        "CAR": 15
      },
      "saves": {
        "INT": 5,
        "SAB": 8,
        "CAR": 5
      },
      "skills": {
        "Arcanismo": 5,
        "Enganação": 5,
        "História": 5,
        "Religião": 5
      },
      "resistances": [
        "Elétrico",
        "Frio",
        "Fogo"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Quaisquer três idiomas",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Chave da Profecia",
          "desc": "+3 em iniciativa e sempre age em rodadas surpresa."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque corpo a corpo e conjura um truque."
        },
        {
          "name": "Maça",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d6",
          "dmgType": "Concussão",
          "desc": "Acerto: 3 (1d6) Concussão."
        },
        {
          "name": "Conjuração Inata / Clérigo (10º nível)",
          "desc": "Sabedoria, CD 16 (+8 ataque). Inatas — 2/dia cada: Celeridade, Detectar Pensamentos, Lentidão, Porta Dimensional; 1/dia cada: Sugestão, Teleporte. Clérigo — Truques: Acudir os Moribundos, Chama Sagrada, Luz, Orientação, Taumaturgia; 1º (4): Curar Ferimentos, Identificar, Raio Guia; 2º (3): Arma Espiritual, Restauração Menor, Silêncio; 3º (3): Cura Completa em Massa, Dissipar Magia, Guardiões Espirituais; 4º (3): Banimento, Defensor da Fé, Proteção contra Morte; 5º (2): Coluna de Chamas."
        }
      ],
      "reactions": [
        {
          "name": "Vingança Esotérica",
          "dmg": "3d6",
          "dmgType": "Necrótico",
          "desc": "Ao sofrer ataque corpo a corpo, gasta espaço de magia para causar 10 (3d6) Necrótico no atacante (+1d6 por círculo acima do 1º)."
        }
      ],
      "lore": "Hierofante esotérico devoto da Tábua Esmeralda disposto a empregar métodos letais na busca por segredos alquímicos."
    },
    {
      "id": "tob_feyward_tree",
      "source": "ToB",
      "priority": 4,
      "name": "Sentinela Anti-Feéricos",
      "en": "Feyward Tree",
      "size": "Enorme",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "8",
      "ac": 17,
      "hp": 94,
      "hpFormula": "9d12 + 36",
      "initBonus": 0,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 26,
        "DES": 10,
        "CON": 18,
        "INT": 2,
        "SAB": 11,
        "CAR": 6
      },
      "saves": {
        "CON": 7,
        "SAB": 3,
        "CAR": 1
      },
      "skills": {
        "Percepção": 3
      },
      "immunities": [
        "Psíquico",
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos (exceto adamante)"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Forma Imutável",
          "desc": "Imune a qualquer magia ou efeito que altere sua forma."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Contratibilidade e Condutividade",
          "desc": "Dano Frio mágico impõe Lentidão por 3 rodadas; Elétrico mágico cancela Lentidão e cura 1 PV para cada 3 de dano (excesso vira PV temporários)."
        },
        {
          "name": "Alcance da Guarda",
          "desc": "Criaturas a até 4,5 m provocam ataques de oportunidade mesmo usando Desengajar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Ramo de Folhas-Lâmina e pode usar Folhas Esfoladoras como Ação Bônus (se disponível)."
        },
        {
          "name": "Ramo de Folhas-Lâmina",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "4,5 m",
          "dmg": "3d8+8",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +11, alcance 4,5 m (ferro frio mágico). Acerto: 21 (3d8 + 8) Cortante."
        },
        {
          "name": "Folhas Esfoladoras (Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "6d6",
          "dmgType": "Cortante",
          "desc": "Explosão de 6 m de raio: TR DES CD 16 ou 21 (6d6) Cortante (metade em sucesso)."
        }
      ],
      "lore": "Árvore constructo de ferro frio forjada para caçar e exterminar feéricos em bosques sagrados."
    },
    {
      "id": "tob_shabti",
      "source": "ToB",
      "priority": 4,
      "name": "Shabti",
      "en": "Shabti",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "8",
      "ac": 17,
      "hp": 102,
      "hpFormula": "12d8 + 48",
      "initBonus": 5,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 14,
        "DES": 20,
        "CON": 18,
        "INT": 6,
        "SAB": 11,
        "CAR": 6
      },
      "immunities": [
        "Psíquico",
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos (exceto adamante)"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Entende o idioma do criador, mas não fala",
      "habitats": [
        "Deserto",
        "Subterrâneo"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Forma Imutável",
          "desc": "Imune a qualquer magia ou efeito que altere sua forma."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Telecinese e faz dois ataques de Nabute."
        },
        {
          "name": "Nabute",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d4+5",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Necrótico",
          "save": "CON CD 15",
          "desc": "Acerto: 7 (1d4 + 5) Concussão + 7 (2d6) Necrótico; TR CON CD 15 ou maldição (desl. metade e -3 [1d6] PV máx./dia até Remover Maldição)."
        },
        {
          "name": "Telecinese",
          "save": "FOR CD 15",
          "desc": "Alvo a até 18 m: teste FOR CD 15 ou movido 9 m em qualquer direção e Contido até fim do próx. turno."
        }
      ],
      "bonusActions": [
        {
          "name": "Braceletes de Serpente",
          "desc": "Transforma seus braceletes em duas Cobras Venenosas Gigantes sob controle mental (1 semana para recarregar se mortas)."
        }
      ],
      "lore": "Constructo funerário mecânico de tumbas ancestrais que solta braceletes transformados em serpentes venenosas."
    },
    {
      "id": "tob_degenerate_titan",
      "source": "ToB",
      "priority": 4,
      "name": "Titã Degenerado",
      "en": "Degenerate Titan",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "8",
      "ac": 12,
      "hp": 161,
      "hpFormula": "14d12 + 70",
      "initBonus": -2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 24,
        "DES": 6,
        "CON": 20,
        "INT": 6,
        "SAB": 9,
        "CAR": 7
      },
      "skills": {
        "Intimidação": 1,
        "Percepção": 2
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Titânico",
      "habitats": [
        "Deserto",
        "Montanha",
        "Colina"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Clava Grande."
        },
        {
          "name": "Clava Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "3d8+7",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +10, alcance 1,5 m. Acerto: 20 (3d8 + 7) Concussão."
        },
        {
          "name": "Pedregulho",
          "atkType": "À Distância",
          "atkBonus": 10,
          "range": "18/72 m",
          "dmg": "4d10+7",
          "dmgType": "Concussão",
          "desc": "Ataque à Distância: +10, alcance 18/72 m. Acerto: 29 (4d10 + 7) Concussão."
        },
        {
          "name": "Golpe no Solo (Recarga 4–6)",
          "save": "DES CD 18",
          "dmg": "10d6",
          "dmgType": "Energia",
          "desc": "Linha de 18 m × 3 m: TR DES CD 18 ou 35 (10d6) Energia, arremessado 6 m (+1d6/3 m em colisão) e Caído (metade sem arremessar em sucesso)."
        },
        {
          "name": "Berro do Vazio (Recarga 4–6)",
          "desc": "Cone de 9 m: encerra magias ≤3º círculo (≥4º círculo: teste de CON vs. CD 10 + círculo)."
        }
      ],
      "lore": "Descendente insano e territorial dos antigos titãs que ronda ruínas acumulando lixo e relíquias e rasga magias com berros geomânticos."
    },
    {
      "id": "tob_tophet",
      "source": "ToB",
      "priority": 4,
      "name": "Tofete",
      "en": "Tophet",
      "size": "Enorme",
      "type": "Constructo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "8",
      "ac": 16,
      "hp": 184,
      "hpFormula": "16d12 + 80",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 24,
        "DES": 10,
        "CON": 20,
        "INT": 6,
        "SAB": 10,
        "CAR": 10
      },
      "saves": {
        "FOR": 10,
        "DES": 3,
        "CON": 8
      },
      "skills": {
        "Percepção": 3
      },
      "resistances": [
        "Necrótico"
      ],
      "immunities": [
        "Frio",
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 60 m; Percepção passiva 13",
      "languages": "Comum",
      "habitats": [
        "Deserto",
        "Urbano"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Cerne Ardente",
          "desc": "Criaturas a até 9 m ganham resistência a Frio enquanto a fornalha está acesa."
        },
        {
          "name": "Fornalha na Barriga",
          "desc": "Criaturas dentro da barriga sofrem 21 (6d6) Fogo no início do turno do tofete (Acrobacia CD 16 + 3 m de movimento escapa)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques (no máximo uma Gota de Fogo)."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "1d10+7",
          "dmgType": "Concussão",
          "desc": "Acerto: 12 (1d10 + 7) Concussão (crítico joga o alvo dentro de sua barriga flamejante)."
        },
        {
          "name": "Gota de Fogo",
          "save": "DES CD 16",
          "dmg": "4d10",
          "dmgType": "Fogo",
          "desc": "Raio 3 m a até 30 m: TR DES CD 16 ou 22 (4d10) Fogo (metade em sucesso)."
        }
      ],
      "lore": "Estátua gigante de bronze com fornalha escancarada no ventre alimentada por cultos de fogo com sacrifícios vivos."
    },
    {
      "id": "tob_xhkarsh",
      "source": "ToB",
      "priority": 4,
      "name": "Xhkarsh",
      "en": "Xhkarsh",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "8",
      "ac": 19,
      "hp": 133,
      "hpFormula": "14d10 + 56",
      "initBonus": 5,
      "speed": {
        "walk": 15,
        "climb": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 21,
        "CON": 18,
        "INT": 15,
        "SAB": 16,
        "CAR": 15
      },
      "saves": {
        "CAR": 5
      },
      "skills": {
        "Furtividade": 8,
        "Intuição": 6,
        "Percepção": 6
      },
      "senses": "Sentido Sísmico 36 m, Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Comum, Dialeto Obscuro, Subcomum",
      "habitats": [
        "Subterrâneo",
        "Planar (Plano Astral)"
      ],
      "treasure": "Arcano",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garras e dois de Ferrão."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 12 (2d6 + 5) Cortante."
        },
        {
          "name": "Ferrão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Perfurante",
          "save": "CAR CD 15",
          "desc": "Acerto: 12 (2d6 + 5) Perfurante; TR CAR CD 15 ou destino corrompido (Desv. em testes/TR CAR e imune a adivinhação/leitura mental até Dissipar o Bem e o Mal)."
        },
        {
          "name": "Controle Tomado",
          "save": "CAR CD 15",
          "desc": "Em alvo a 1,5 m de destino corrompido: TR CAR CD 15 ou implanta consciência nele (controla 1 min/dia e usa Modificar Memória CD 15 como Ação Bônus; máx. 4 hospedeiros)."
        },
        {
          "name": "Invisibilidade (Concentração)",
          "desc": "Fica Invisível com equipamentos até atacar, conjurar ou perder concentração."
        }
      ],
      "lore": "Louva-a-deus aberrante de outro ciclo cósmico que adulterou a sina de mortais e guerreia eternamente contra moiras e valquírias."
    },
    /* === ENTREGA 17: Tome of Beasts 2 (Parte 1) === */
    {
      "id": "tob2_ahu_nixta_cataphract",
      "source": "ToB2",
      "priority": 5,
      "name": "Ahu-Nixta Catafractário",
      "en": "Ahu-Nixta Cataphract",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "8",
      "ac": 17,
      "hp": 135,
      "hpFormula": "18d10 + 36",
      "initBonus": -1,
      "speed": {
        "walk": 9,
        "fly": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 8,
        "CON": 14,
        "INT": 19,
        "SAB": 13,
        "CAR": 10
      },
      "skills": {
        "Percepção": 4
      },
      "immunities": [
        "Veneno",
        "Psíquico"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado",
        "Caído"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Dialeto Obscuro, Dialeto do Vazio",
      "habitats": [
        "Subterrâneo",
        "Planar (Plano Astral)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Forma Imutável",
          "desc": "Imune a qualquer magia ou efeito que altere sua forma."
        },
        {
          "name": "Invólucro Mecânico",
          "desc": "Ao cair a 0 PV a armadura quebra e a massa sai com CA 12, 37 (5d10+10) PV, FOR 9, desl. 6 m, sem ataques físicos (mantém magias e imunidades a Psíquico/Caído)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques corpo a corpo (pode trocar dois por uma magia à vontade) ou dispara o Canhão Arcano duas vezes."
        },
        {
          "name": "Lâminas Giratórias",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "3d4+5",
          "dmgType": "Cortante",
          "save": "DES CD 15",
          "desc": "Acerto: 12 (3d4 + 5) Cortante; TR DES CD 15 ou +5 (2d4) Cortante no início do próx. turno."
        },
        {
          "name": "Cetro Dentado",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d6+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 12 (2d6 + 5) Perfurante."
        },
        {
          "name": "Bastão Esmagador",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d10+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 16 (2d10 + 5) Concussão."
        },
        {
          "name": "Canhão Arcano",
          "atkType": "Mágico à Distância",
          "atkBonus": 7,
          "range": "30 m",
          "dmg": "4d8",
          "dmgType": "Energia",
          "save": "FOR CD 15",
          "desc": "Acerto: 18 (4d8) Energia; TR FOR CD 15 ou Caído."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Inteligência, CD 15 (+7 ataque), sem componentes materiais. À vontade: Medo, Raio de Fogo (2d10), Telecinese."
        }
      ],
      "lore": "Aberração estelar amorfa evoluída artificialmente que pilota uma armadura mecânica voadora armada com lâminas e canhões arcanos."
    },
    {
      "id": "tob2_astri",
      "source": "ToB2",
      "priority": 5,
      "name": "Astri",
      "en": "Astri",
      "size": "Pequeno",
      "type": "Celestial",
      "tag": "",
      "alignment": "Caótico e Bom",
      "cr": "8",
      "ac": 15,
      "hp": 112,
      "hpFormula": "15d6 + 60",
      "initBonus": 5,
      "speed": {
        "walk": 9,
        "burrow": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 21,
        "CON": 18,
        "INT": 15,
        "SAB": 16,
        "CAR": 20
      },
      "saves": {
        "SAB": 6,
        "CAR": 8
      },
      "skills": {
        "Percepção": 6,
        "Furtividade": 8,
        "Sobrevivência": 9
      },
      "resistances": [
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão"
      ],
      "senses": "Visão no Escuro 27 m; Percepção passiva 16",
      "languages": "Comum, Telepatia 36 m",
      "habitats": [
        "Deserto",
        "Colina"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Impor Boas Ações",
          "desc": "Quem recebe auxílio do astri faz TR SAB CD 16 ou fica sob Missão por 30 dias obrigado a socorrer feridos e exaustos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Mordida."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d8+5",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Radiante",
          "desc": "Acerto: 9 (1d8 + 5) Perfurante mais 7 (2d6) Radiante (mágica)."
        },
        {
          "name": "Toque Curativo (3/Dia)",
          "desc": "Alvo tocado recupera 14 (3d8 + 1) PV e cura doença, veneno, cegueira ou surdez."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 16 (+8 ataque), sem componentes materiais. À vontade: Criar ou Destruir Água, Detectar Veneno e Doença, Produzir Chama, Purificar Alimentos. 3/dia cada: Bênção, Criar Alimentos, Restauração Menor. 1/dia: Remover Maldição."
        }
      ],
      "bonusActions": [
        {
          "name": "Mão Amiga",
          "desc": "Realiza a ação Ajudar."
        }
      ],
      "reactions": [
        {
          "name": "Contra-Ataque Defensivo",
          "desc": "Quando criatura a 1,5 m ataca um aliado do astri, faz uma Mordida contra o atacante."
        }
      ],
      "lore": "Celestial benevolente com cabeça de guaxinim e mãos humanas que socorre viajantes nos ermos exigindo boas ações em troca."
    },
    {
      "id": "tob2_avulzor",
      "source": "ToB2",
      "priority": 5,
      "name": "Avulzor",
      "en": "Avulzor",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "8",
      "ac": 17,
      "hp": 135,
      "hpFormula": "18d10 + 36",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 17,
        "CON": 14,
        "INT": 18,
        "SAB": 16,
        "CAR": 15
      },
      "saves": {
        "CAR": 5
      },
      "skills": {
        "Arcanismo": 7,
        "Intuição": 6,
        "Intimidação": 8,
        "Medicina": 6,
        "Percepção": 6
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Necrótico"
      ],
      "conditionImmunities": [
        "Paralisado",
        "Atordoado"
      ],
      "senses": "Visão no Escuro 27 m; Percepção passiva 16",
      "languages": "Comum, Dialeto Obscuro, Dialeto do Vazio",
      "habitats": [
        "Subterrâneo",
        "Planar (Planos Exteriores)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Desafio à Expulsão / Kilt de Ossos",
          "desc": "Mortos-vivos aliados a 9 m têm Vantagem contra expulsão; kilt dá +3 CA (já incluso)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garra e dois de Mordida Sincronizada."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 8 (1d8 + 4) Cortante."
        },
        {
          "name": "Mordida Sincronizada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "4d4+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 14 (4d4 + 4) Perfurante."
        },
        {
          "name": "Animar Ossos (Recarga 5–6)",
          "desc": "Anima pilha de ossos ou cadáver Grande ou menor a 3 m como Esqueleto de ND ≤1 sob seu controle (máx. 3; ou usa Ação Bônus no próprio Kilt de Ossos criando Esqueleto ND ≤2 e perdendo -3 CA)."
        }
      ],
      "bonusActions": [
        {
          "name": "Moldar Ossos",
          "desc": "Toca esqueleto aliado concedendo até o fim do próx. turno dele +2 CA, +1,5 m alcance, +1d4 dano ou +3 m deslocamento."
        }
      ],
      "lore": "Aberração de três olhos peitorais e pescoço de lampreias vinda de dimensão necrótica que esculpe ossos como argila e fortalece esqueletos."
    },
    {
      "id": "tob2_astral_devourer",
      "source": "ToB2",
      "priority": 5,
      "name": "Devorador Astral",
      "en": "Astral Devourer",
      "size": "Médio",
      "type": "Aberração",
      "tag": "Enxame de Aberrações Miúdas",
      "alignment": "Caótico e Mau",
      "cr": "8",
      "ac": 16,
      "hp": 90,
      "hpFormula": "12d8 + 36",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 13,
        "DES": 16,
        "CON": 17,
        "INT": 14,
        "SAB": 16,
        "CAR": 12
      },
      "saves": {
        "DES": 6,
        "INT": 5
      },
      "skills": {
        "Percepção": 6,
        "Furtividade": 6
      },
      "resistances": [
        "Concussão",
        "Perfurante",
        "Cortante"
      ],
      "immunities": [
        "Veneno",
        "Psíquico"
      ],
      "conditionImmunities": [
        "Agarrado",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído",
        "Contido",
        "Atordoado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Dialeto Obscuro, Dialeto do Vazio",
      "habitats": [
        "Planar (Plano Astral)",
        "Deserto"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Mente Coletiva / Enxame",
          "desc": "Não pode ser surpreendido; ocupa espaço de outras criaturas e passa por frestas de serpente Miúda."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Serpentes Famintas."
        },
        {
          "name": "Serpentes Famintas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "0 m",
          "dmg": "2d8",
          "dmgType": "Perfurante",
          "extraDmg": "4d6 Veneno",
          "desc": "Alvo no espaço do enxame: 8 (2d8) Perfurante (ou 4 [1d8] com ≤metade dos PV) + 14 (4d6) Veneno."
        },
        {
          "name": "Rajada de Serpentes (Recarga 6)",
          "save": "DES CD 16",
          "dmg": "4d6",
          "dmgType": "Perfurante",
          "extraDmg": "4d6 Veneno",
          "desc": "Raio 6 m: TR DES CD 16 ou 14 (4d6) Perfurante + 14 (4d6) Veneno (metade em sucesso); cura PV igual ao maior dano perfurante causado."
        }
      ],
      "reactions": [
        {
          "name": "Dividir / Recombinar",
          "desc": "Ao sofrer dano físico com ≥10 PV, divide-se em dois enxames menores com metade dos PV cada; enxames a 1,5 m podem recombinar-se somando PV."
        }
      ],
      "lore": "Enxame coletivo de serpentes astrais sem rosto cheias de olhos leitosos que caça viajantes planares através de portais."
    },
    {
      "id": "tob2_bloodstone_sentinel",
      "source": "ToB2",
      "priority": 5,
      "name": "Sentinela de Pedra-Sangue",
      "en": "Bloodstone Sentinel",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "8",
      "ac": 15,
      "hp": 114,
      "hpFormula": "12d10 + 48",
      "initBonus": -2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 7,
        "CON": 18,
        "INT": 8,
        "SAB": 10,
        "CAR": 16
      },
      "immunities": [
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos (exceto adamante)"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Entende os idiomas dos criadores, mas não fala",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Atração Sanguínea",
          "desc": "Ser vivo a até 3 m sofrendo dano Perfurante/Cortante faz TR CON CD 15 ou sofre +7 (2d6) extra, abastecendo o Reservatório de Sangue da sentinela (máx. 114)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garra."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 13 (2d8 + 4) Cortante."
        }
      ],
      "bonusActions": [
        {
          "name": "Reservatório de Sangue (Gasta 10)",
          "desc": "Alvo a 9 m: Fortalecer Sangue (Vant. no próx. ataque de aliado), Inspirar Fúria (TR CAR CD 15 ou ataca aliado mais próximo como Reação) ou Sustentar (cura 10 PV em morto-vivo não hostil)."
        }
      ],
      "lore": "Estátua verde de veios rubros animada por sacrifícios de sangue que absorve sangue derramado perto dela para potencializar aliados."
    },
    /* === ENTREGA 18: Tome of Beasts 2 (Parte 2) === */
    {
      "id": "tob2_young_boreal_dragon",
      "source": "ToB2",
      "priority": 5,
      "name": "Dragão Boreal Jovem",
      "en": "Young Boreal Dragon",
      "size": "Grande",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "8",
      "ac": 18,
      "hp": 142,
      "hpFormula": "15d10 + 60",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "fly": 24,
        "swim": 9
      },
      "attrs": {
        "FOR": 21,
        "DES": 10,
        "CON": 19,
        "INT": 13,
        "SAB": 15,
        "CAR": 14
      },
      "saves": {
        "DES": 3,
        "CON": 7,
        "SAB": 5,
        "CAR": 5
      },
      "skills": {
        "Atletismo": 8,
        "Percepção": 8,
        "Furtividade": 3
      },
      "resistances": [
        "Frio"
      ],
      "immunities": [
        "Fogo"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 36 m; Percepção passiva 18",
      "languages": "Dracônico, Gigante",
      "habitats": [
        "Ártico",
        "Montanha"
      ],
      "treasure": "Qualquer",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e duas Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d10+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 16 (2d10 + 5) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 12 (2d6 + 5) Cortante."
        },
        {
          "name": "Sopro de Brasas (Recarga 5–6)",
          "save": "DES CD 15",
          "dmg": "6d10",
          "dmgType": "Fogo",
          "desc": "Cone de 9 m: TR DES CD 15 ou 33 (6d10) Fogo (metade em sucesso)."
        }
      ],
      "lore": "Jovem dragão boreal agressivo que disputa fontes geotérmicas no extremo norte."
    },
    {
      "id": "tob2_tzepharion",
      "source": "ToB2",
      "priority": 5,
      "name": "Tzepharion",
      "en": "Tzepharion",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "8",
      "ac": 16,
      "hp": 110,
      "hpFormula": "13d10 + 39",
      "initBonus": 2,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 19,
        "DES": 14,
        "CON": 16,
        "INT": 5,
        "SAB": 18,
        "CAR": 13
      },
      "skills": {
        "Lidar com Animais": 7,
        "Atletismo": 10,
        "Percepção": 7,
        "Sobrevivência": 7
      },
      "resistances": [
        "Frio",
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 17",
      "languages": "Entende Infernal, mas não fala",
      "habitats": [
        "Floresta",
        "Planície",
        "Planar (Nove Infernos)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Visão Diabólica",
          "desc": "Escuridão mágica não impede sua visão no escuro."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e quatro de Garra."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 8 (1d8 + 4) Cortante."
        },
        {
          "name": "Choque da Alma (Recarga 6)",
          "save": "SAB CD 15",
          "desc": "Salta 6 m e ataca com Garra; acerto exige TR SAB CD 15 ou ejeta a alma do alvo a 6 m por 1 min (corpo Inconsciente; alma invisível precisa retornar a 1,5 m do corpo ou passar no TR, senão morre em 1 min)."
        }
      ],
      "bonusActions": [
        {
          "name": "Olho da Fúria",
          "save": "SAB CD 15",
          "desc": "Até 3 bestas/monstruosidades (INT ≤5) a 18 m: TR SAB CD 15 ou enfurecidas (Vantagem mas atacam o ser mais próximo salvo o tzepharion)."
        }
      ],
      "lore": "Diabo primal quadrúpede de penas carmesins e olho no peito que caça em matilhas disciplinadas e arranca almas de corpos."
    },
    /* === ENTREGA 19: Tome of Beasts 2 (Parte 3) === */
    {
      "id": "tob2_hoard_drake",
      "source": "ToB2",
      "priority": 5,
      "name": "Draco do Tesouro",
      "en": "Hoard Drake",
      "size": "Grande",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "8",
      "ac": 16,
      "hp": 147,
      "hpFormula": "14d10 + 70",
      "initBonus": -2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 7,
        "CON": 20,
        "INT": 16,
        "SAB": 10,
        "CAR": 12
      },
      "saves": {
        "FOR": 7,
        "CON": 8
      },
      "skills": {
        "Arcanismo": 6,
        "História": 6,
        "Natureza": 6,
        "Percepção": 3
      },
      "immunities": [
        "Fogo"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 13",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Subterrâneo",
        "Montanha",
        "Urbano"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Fúria do Avarento / Sentido de Tesouro",
          "desc": "Vantagem em Percepção/Sobrevivência para rastrear seu tesouro e em ataques contra quem carregar parte dele; fareja metais/gemas e magia a 18 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e dois de Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "3d8+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 17 (3d8 + 4) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "3d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 14 (3d6 + 4) Cortante."
        },
        {
          "name": "Sopro de Midas (Recarga 6)",
          "save": "DES CD 16",
          "dmg": "8d8",
          "dmgType": "Fogo",
          "desc": "Cone de 9 m de ouro derretido: TR DES CD 16 ou 36 (8d8) Fogo e ouro gruda reduzindo desl. à metade até ação para raspar (metade sem grudar; gera ~50 po de raspas)."
        }
      ],
      "lore": "Draco rechonchudo sem asas de escamas polidas que conversa pacificamente com visitantes, mas persegue até a morte quem tocar em uma única moeda sua."
    },
    {
      "id": "tob2_greater_ghast_of_leng",
      "source": "ToB2",
      "priority": 5,
      "name": "Lívido Maior de Leng",
      "en": "Greater Ghast of Leng",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "8",
      "ac": 17,
      "hp": 153,
      "hpFormula": "18d10 + 54",
      "initBonus": 4,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 17,
        "DES": 19,
        "CON": 16,
        "INT": 12,
        "SAB": 10,
        "CAR": 8
      },
      "saves": {
        "CON": 6,
        "SAB": 3
      },
      "vulnerabilities": [
        "Radiante"
      ],
      "resistances": [
        "Concussão",
        "Frio"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Dialeto do Vazio",
      "habitats": [
        "Subterrâneo",
        "Planar (Plano Astral)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Frenesi de Sangue / Hipersensibilidade à Luz Solar",
          "desc": "Vantagem corpo a corpo contra feridos; sofre 20 Radiante ao iniciar turno sob sol (e Desv. ataques/testes)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e duas Garras (acertar ambas em Médio ou menor agarra [CD 15], deixa Contido e garante acertos automáticos de Garra)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Necrótico",
          "desc": "Acerto: 8 (1d8 + 4) Perfurante mais 7 (2d6) Necrótico."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 11 (2d6 + 4) Cortante."
        }
      ],
      "bonusActions": [
        {
          "name": "Comandar Lívidos de Leng",
          "desc": "Ordena a um Lívido de Leng a 9 m fazer 1 ataque como Reação contra alvo que o lívido maior atacou nesta rodada."
        }
      ],
      "lore": "Líder carniceiro de matilhas de lívidos de Leng que sobreviveu a inúmeros frenesis alimentares e comanda seus inferiores."
    },
    {
      "id": "tob2_tarkun_the_desiccated",
      "source": "ToB2",
      "priority": 5,
      "name": "Tarkun, o Ressecado",
      "en": "Tarkun the Desiccated",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "8",
      "ac": 16,
      "hp": 85,
      "hpFormula": "10d8 + 40",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 14,
        "CON": 18,
        "INT": 17,
        "SAB": 13,
        "CAR": 18
      },
      "saves": {
        "DES": 5,
        "SAB": 4,
        "CAR": 7
      },
      "skills": {
        "Enganação": 7,
        "Intuição": 4,
        "Percepção": 4
      },
      "resistances": [
        "Ácido",
        "Necrótico",
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos (exceto ferro frio)"
      ],
      "immunities": [
        "Fogo"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 18 m; Percepção passiva 14",
      "languages": "Abissal, Comum, Élfico, Infernal, Umbral",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Rejuvenescimento / Passo na Areia",
          "desc": "Morto no deserto, reforma-se em 24 h (salvo se o corpo for removido do deserto); escava areia a 9 m sem perturbar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques."
        },
        {
          "name": "Punho Ressecante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Concussão",
          "extraDmg": "3d6 Fogo",
          "save": "CON CD 14",
          "desc": "Acerto: 7 (1d6 + 4) Concussão + 10 (3d6) Fogo; TR CON CD 14 ou amaldiçoado sem curar PV e perdendo 10 (3d6) PV máx./24 h (0 PV máx. transforma em Apaxrusl sob seu controle)."
        },
        {
          "name": "Raio de Areia Abrasadora",
          "atkType": "Mágico à Distância",
          "atkBonus": 7,
          "range": "36 m",
          "dmg": "4d6",
          "dmgType": "Fogo",
          "desc": "Acerto: 14 (4d6) Fogo."
        },
        {
          "name": "Onda de Areia Engolfante (Recarga 5–6)",
          "save": "DES CD 15",
          "dmg": "6d6",
          "dmgType": "Concussão",
          "desc": "Raio 6 m: TR DES CD 15 ou 21 (6d6) Concussão, Caído e enterrado (Contido, sem respirar; ação FOR CD 15 liberta; área vira terreno difícil)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Mover",
          "cost": 1,
          "desc": "Move seu deslocamento sem provocar ataques de oportunidade."
        },
        {
          "name": "Toque Ressecante (2 Ações)",
          "cost": 2,
          "desc": "Faz um ataque de Punho Ressecante."
        },
        {
          "name": "Tempestade de Areia Cegante (3 Ações)",
          "cost": 3,
          "desc": "Cilindro 3 m raio × 12 m altura a 18 m por 1 min: entrar/iniciar turno exige TR DES CD 15 (Desv. voando) ou Cego 1 min."
        }
      ],
      "lore": "Senhor feérico exilado que vinculou sua essência às linhas ley do deserto e expande as dunas comandando legiões de apaxrusls."
    },
    /* === ENTREGA 20: Tome of Beasts 2 (Parte 4) === */
    {
      "id": "tob2_hantu_penanggal",
      "source": "ToB2",
      "priority": 5,
      "name": "Hantu Penanggal",
      "en": "Hantu Penanggal",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Qualquer Mau",
      "cr": "8",
      "ac": 14,
      "hp": 123,
      "hpFormula": "19d8 + 38",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 12
      },
      "attrs": {
        "FOR": 14,
        "DES": 16,
        "CON": 14,
        "INT": 11,
        "SAB": 10,
        "CAR": 18
      },
      "saves": {
        "DES": 6,
        "SAB": 3
      },
      "skills": {
        "Enganação": 10,
        "Furtividade": 6
      },
      "resistances": [
        "Frio",
        "Elétrico",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 18 m (Corpo: Percepção às Cegas 18 m); Percepção passiva 10",
      "languages": "Abissal, Comum, Infernal",
      "habitats": [
        "Urbano",
        "Floresta",
        "Pântano"
      ],
      "treasure": "Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Inteira: 3 Rapieiras. Separada: Cabeça faz 1 Mordida + 1 Entranhas; Corpo faz 2 Garras."
        },
        {
          "name": "Rapieira (Inteira)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Necrótico",
          "desc": "Acerto: 7 (1d8 + 3) Perfurante mais 7 (2d6) Necrótico."
        },
        {
          "name": "Garra (Corpo)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Cortante",
          "extraDmg": "1d6 Necrótico",
          "desc": "Acerto: 7 (1d8 + 3) Cortante mais 3 (1d6) Necrótico."
        },
        {
          "name": "Mordida (Cabeça)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Necrótico",
          "desc": "Acerto: 12 (2d8 + 3) Perfurante + 7 (2d6) Necrótico reduzindo PV máx. e curando igualmente (humanoide morto vira novo corpo ou ergue novo Hantu em 24 h)."
        },
        {
          "name": "Entranhas (Cabeça)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 10 (2d6 + 3) Concussão, Agarrado (CD 15) e Contido."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 15 (+7 ataque), sem componentes materiais. À vontade: Escuridão, Detectar o Bem e o Mal. 2/dia cada: Proteção contra o Bem e o Mal, Raio Ardente. 1/dia: Forma Gasosa."
        }
      ],
      "bonusActions": [
        {
          "name": "Cabeça Destacável",
          "save": "SAB CD 14",
          "desc": "Separa cabeça (voo 12 m) e corpo (metade dos PV cada, agem na mesma iniciativa; testemunhas a 9 m: TR SAB CD 14 ou Amedrontadas 1 min) ou reconecta a 1,5 m."
        }
      ],
      "lore": "Corruptor amaldiçoado por quebrar pactos infernais cuja cabeça voa arrastando entranhas separada do corpo sem cabeça."
    },
    {
      "id": "tob2_hebi_doku",
      "source": "ToB2",
      "priority": 5,
      "name": "Hebi-doku",
      "en": "Hebi-doku",
      "size": "Médio",
      "type": "Feérico",
      "tag": "Kami",
      "alignment": "Caótico e Mau",
      "cr": "8",
      "ac": 15,
      "hp": 123,
      "hpFormula": "13d8 + 65",
      "initBonus": 5,
      "speed": {
        "walk": 12,
        "climb": 12
      },
      "attrs": {
        "FOR": 17,
        "DES": 21,
        "CON": 21,
        "INT": 15,
        "SAB": 13,
        "CAR": 17
      },
      "skills": {
        "Percepção": 4
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção passiva 14",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Floresta",
        "Deserto",
        "Pântano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Mente Serpentina",
          "desc": "Comanda telepaticamente qualquer serpente a até 36 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Chocalho Hipnótico e faz 1 Mordida + 1 Picada Incapacitante (ou 2 Cuspes Tóxicos)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Perfurante",
          "extraDmg": "4d6 Veneno",
          "desc": "Acerto: 14 (2d8 + 5) Perfurante mais 14 (4d6) Veneno."
        },
        {
          "name": "Picada Incapacitante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "3d4+5",
          "dmgType": "Perfurante",
          "save": "CON CD 16",
          "desc": "Acerto: 12 (3d4 + 5) Perfurante; TR CON CD 16 ou sem Ação Bônus e Reação até fim do próx. turno."
        },
        {
          "name": "Cuspe Tóxico",
          "atkType": "À Distância",
          "atkBonus": 8,
          "range": "9/27 m",
          "dmg": "3d6",
          "dmgType": "Veneno",
          "save": "CON CD 16",
          "desc": "Acerto: 10 (3d6) Veneno; TR CON CD 16 ou Paralisado 1 min (sucesso ainda fica Envenenado 1 min)."
        },
        {
          "name": "Chocalho Hipnótico",
          "save": "SAB CD 14",
          "desc": "Alvo a 9 m: TR SAB CD 14 ou Incapacitado com desl. 0 até fim do próx. turno."
        }
      ],
      "lore": "Kami ofídico venerado por assassinos e exploradores de ruínas que comanda todas as serpentes em um raio de 36 m."
    },
    {
      "id": "tob2_hongaek",
      "source": "ToB2",
      "priority": 5,
      "name": "Hongaek",
      "en": "Hongaek",
      "size": "Grande",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "8",
      "ac": 15,
      "hp": 105,
      "hpFormula": "14d10 + 28",
      "initBonus": 5,
      "speed": {
        "walk": 0,
        "fly": 12
      },
      "attrs": {
        "FOR": 5,
        "DES": 20,
        "CON": 14,
        "INT": 12,
        "SAB": 15,
        "CAR": 13
      },
      "skills": {
        "Medicina": 5,
        "Percepção": 5,
        "Furtividade": 8
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Elétrico",
        "Trovão",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Cego",
        "Exaustão",
        "Agarrado",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído",
        "Contido",
        "Inconsciente"
      ],
      "senses": "Percepção às Cegas 27 m (cego além disso); Percepção passiva 15",
      "languages": "Auran, Comum, Dialeto Obscuro",
      "habitats": [
        "Pântano",
        "Urbano",
        "Planar (Plano Elemental do Ar)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Forma Gasosa / Exacerbar e Prolongar Aflição",
          "desc": "Atravessa 2,5 cm (não atravessa líquidos); Vantagem contra doentes/envenenados, localiza-os e impõe Desvantagem em seus TR contra doenças/venenos em 9 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Tentáculo Vaporoso."
        },
        {
          "name": "Tentáculo Vaporoso",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "4d8",
          "dmgType": "Veneno",
          "save": "CON CD 14",
          "desc": "Acerto: 18 (4d8) Veneno; TR CON CD 14 ou Envenenado 1 min."
        },
        {
          "name": "Invisibilidade (Concentração)",
          "desc": "Fica Invisível até atacar, conjurar ou perder concentração."
        },
        {
          "name": "Conjuração Inata (1/Dia)",
          "desc": "Conjura Contágio (Carisma, sem componentes materiais)."
        }
      ],
      "lore": "Miasma elemental maligno de múltiplos olhos rubros que agrava doenças e venenos em áreas de peste e fome."
    },
    {
      "id": "tob2_huecambra",
      "source": "ToB2",
      "priority": 5,
      "name": "Huecambra",
      "en": "Huecambra",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "8",
      "ac": 17,
      "hp": 136,
      "hpFormula": "13d10 + 65",
      "initBonus": 1,
      "speed": {
        "walk": 12,
        "swim": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 12,
        "CON": 20,
        "INT": 8,
        "SAB": 13,
        "CAR": 17
      },
      "saves": {
        "CON": 8
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 4
      },
      "immunities": [
        "Veneno",
        "Trovão"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Petrificado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Pântano"
      ],
      "treasure": "Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida, uma Garra e uma Cauda."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "save": "CON CD 16",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante; TR CON CD 16 ou amaldiçoado (crescem gemas na pele que explodem em 1,5 m por 7 [2d6] Trovão sempre que sofre dano não Veneno/Psíquico; Remover Maldição encerra)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d10+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 9 (1d10 + 4) Cortante."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d6+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 11 (2d6 + 4) Concussão."
        },
        {
          "name": "Explosão de Gemas (Recarga 6)",
          "save": "DES CD 16",
          "dmg": "7d6",
          "dmgType": "Trovão",
          "desc": "Raio 6 m: TR DES CD 16 (Desv. se amaldiçoado) ou 24 (7d6) Trovão e Atordoado até fim do próx. turno (metade sem atordoar)."
        }
      ],
      "lore": "Tritão gigante selvagem incrustado de verrugas de gemas explosivas caçado por nobres e artesãos de itens contra petrificação."
    },
    {
      "id": "tob2_ikuchi",
      "source": "ToB2",
      "priority": 5,
      "name": "Ikuchi",
      "en": "Ikuchi",
      "size": "Imenso",
      "type": "Elemental",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "8",
      "ac": 16,
      "hp": 116,
      "hpFormula": "8d20 + 32",
      "initBonus": 1,
      "speed": {
        "walk": 6,
        "swim": 15
      },
      "attrs": {
        "FOR": 20,
        "DES": 13,
        "CON": 18,
        "INT": 6,
        "SAB": 12,
        "CAR": 8
      },
      "skills": {
        "Percepção": 4
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Aquan",
      "habitats": [
        "Subaquático",
        "Costa"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Óleo de Ikuchi / Respiração Aquática",
          "desc": "Água a 9 m é terreno difícil e mover >3 m exige TR FOR CD 15 ou Contido 1 turno (Movimentação Livre ignora); respira só na água."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um de Constrição."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "4,5 m",
          "dmg": "2d10+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 16 (2d10 + 5) Perfurante."
        },
        {
          "name": "Constrição",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "6 m",
          "dmg": "2d8+5",
          "dmgType": "Concussão",
          "desc": "Enorme ou menor: 14 (2d8 + 5) Concussão, Agarrado (CD 16) e Contido (máx. 2)."
        },
        {
          "name": "Esmagar (Recarga 4–6)",
          "save": "FOR CD 16",
          "dmg": "4d8+5",
          "dmgType": "Concussão",
          "desc": "Alvos agarrados: TR FOR CD 16 ou 23 (4d8 + 5) Concussão (metade em sucesso)."
        }
      ],
      "lore": "Enguia elemental marinha de 30 m cravejada de olhos que afunda embarcações cobrindo-as com seu óleo espesso e paralisante."
    },
    {
      "id": "tob2_kachlian",
      "source": "ToB2",
      "priority": 5,
      "name": "Kachlian",
      "en": "Kachlian",
      "size": "Enorme",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "8",
      "ac": 16,
      "hp": 157,
      "hpFormula": "15d12 + 60",
      "initBonus": 0,
      "speed": {
        "walk": 0,
        "fly": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 10,
        "CON": 19,
        "INT": 16,
        "SAB": 15,
        "CAR": 9
      },
      "resistances": [
        "Concussão"
      ],
      "conditionImmunities": [
        "Atordoado",
        "Paralisado",
        "Caído"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 12",
      "languages": "Dialeto Obscuro, Subcomum",
      "habitats": [
        "Subterrâneo",
        "Planar (Plano Astral)"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Consumir Alma",
          "desc": "Quem morre para o kachlian não pode reviver salvo matando o kachlian em 24 h (após 24 h, apenas Desejo)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Tentáculo."
        },
        {
          "name": "Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "3d8+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 17 (3d8 + 4) Concussão; Grande ou menor fica Agarrado (CD 16; 3 tentáculos)."
        },
        {
          "name": "Conjuração (Mago 7º nível)",
          "desc": "Inteligência, CD 14 (+6 ataque). Truques: Toque Necrótico, Ilusão Menor, Raio de Gelo, Toque Chocante. 1º (4): Detectar Magia, Riso Histérico, Identificação, Mísseis Mágicos. 2º (3): Cegueira/Surdez, Escuridão, Ver o Invisível. 3º (3): Contramagia, Lentidão. 4º (1): Confusão."
        }
      ],
      "lore": "Aberração flutuante de concha extradimensional cheia de tesouros que rasga almas (os restos geram Fantasmas Quiméricos)."
    },
    /* === ENTREGA 21: Tome of Beasts 2 (Parte 6) === */
    {
      "id": "tob2_snow_terror",
      "source": "ToB2",
      "priority": 5,
      "name": "Terror da Neve",
      "en": "Snow Terror",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Metamorfo",
      "alignment": "Caótico e Mau",
      "cr": "8",
      "ac": 16,
      "hp": 127,
      "hpFormula": "15d10 + 45",
      "initBonus": 6,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 22,
        "CON": 17,
        "INT": 12,
        "SAB": 9,
        "CAR": 16
      },
      "saves": {
        "CON": 6
      },
      "skills": {
        "Enganação": 6,
        "Furtividade": 9
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Ácido",
        "Frio",
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Abissal, Comum",
      "habitats": [
        "Ártico",
        "Planar (Abismo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aparência Falsa",
          "desc": "Imóvel como boneco de neve, indistinguível de um boneco comum."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "3d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "4d6 Ácido",
          "save": "DES CD 15",
          "desc": "Acerto: 14 (3d6 + 4) Perfurante + 14 (4d6) Ácido; Médio ou menor faz TR DES CD 15 ou Engolido (Cego, Contido, 14 [4d6] Ácido/turno; 15+ dano interno exige TR CON CD 16 para não regurgitar; máx. 1)."
        },
        {
          "name": "Semblante Horrível",
          "save": "SAB CD 13",
          "desc": "Seres vivos a 18 m que o vejam: TR SAB CD 13 (Desv. se disfarçado como vítima conhecida) ou Amedrontados 1 min (imune 24h após passar)."
        },
        {
          "name": "Metamorfo",
          "desc": "Alterna entre boneco de neve Grande, cópia nevada da última vítima que matou e forma real dentuça."
        }
      ],
      "lore": "Demônio ártico sádico que posa de boneco de neve inofensivo até engolir vítimas em ácido e imitar sua aparência para atrair parentes."
    },
    {
      "id": "tob2_tetomatli",
      "source": "ToB2",
      "priority": 5,
      "name": "Tetomatli",
      "en": "Tetomatli",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "8",
      "ac": 16,
      "hp": 152,
      "hpFormula": "16d10 + 64",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 10,
        "CON": 18,
        "INT": 5,
        "SAB": 11,
        "CAR": 3
      },
      "skills": {
        "Atletismo": 8,
        "Percepção": 3
      },
      "resistances": [
        "Ácido",
        "Fogo",
        "Elétrico",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno",
        "Psíquico"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado",
        "Cego",
        "Surdo"
      ],
      "senses": "Sentido Sísmico 27 m (cego além disso); Percepção passiva 13",
      "languages": "Entende os idiomas do criador, mas não fala",
      "habitats": [
        "Floresta",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Voador Pesado / Mergulho de Cabeça / Monstro de Cerco",
          "desc": "Voa 9 m/rodada (precisa pousar ao final); voar 6 m+ e acertar Cabeçada permite Tremor como Ação Bônus; dobro de dano a estruturas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Cabeçada e um Golpe de Asa."
        },
        {
          "name": "Cabeçada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "3d10+5",
          "dmgType": "Concussão",
          "save": "FOR CD 15",
          "desc": "Acerto: 21 (3d10 + 5) Concussão (crítico contra armadura metálica: TR FOR CD 15 [Vant. mágica, imune adamante] ou armadura destruída)."
        },
        {
          "name": "Golpe de Asa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 12 (2d6 + 5) Concussão."
        },
        {
          "name": "Tremor (Recarga 6)",
          "save": "DES CD 15",
          "desc": "Raio 6 m: TR DES CD 15 ou Caído com Desvantagem em ataques e testes de DES até fim do próx. turno."
        }
      ],
      "lore": "Constructo de basalto com corpo de símios, asas de morcego e cabeça em martelo forjado pelos cultistas do lorde demônio Mechuiti."
    },
    /* === ENTREGA 22: Tome of Beasts 2 (Parte 5) === */
    {
      "id": "tob2_locksmith",
      "source": "ToB2",
      "priority": 5,
      "name": "Chaveiro",
      "en": "Locksmith",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "8",
      "ac": 18,
      "hp": 102,
      "hpFormula": "12d8 + 48",
      "initBonus": 4,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 18,
        "CON": 18,
        "INT": 16,
        "SAB": 10,
        "CAR": 6
      },
      "skills": {
        "Intuição": 4,
        "Prestidigitação": 8,
        "Furtividade": 8
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Fogo",
        "Veneno",
        "Psíquico"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Percepção às Cegas 27 m; Percepção passiva 10",
      "languages": "Comum",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Arrombador Especialista",
          "desc": "Todo o corpo funciona como ferramentas de ladrão com proficiência e Vantagem para abrir trancas e desarmar armadilhas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Lâmina-Chave."
        },
        {
          "name": "Lâmina-Chave",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "3d8+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 18 (3d8 + 5) Cortante."
        },
        {
          "name": "Banho Ácido (Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "10d6",
          "dmgType": "Ácido",
          "desc": "Cone de 18 m de nuvem de ferrugem: TR DES CD 16 ou 35 (10d6) Ácido (metade em sucesso)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Inteligência, CD 15, sem componentes materiais. À vontade: Consertar. 3/dia cada: Tranca Arcana, Arrombar. 1/dia: Prisão de Força."
        }
      ],
      "lore": "Constructo mecânico coberto de chaves com uma fechadura no lugar do nariz, mestre absoluto em cofres e rival obcecado de outros chaveiros."
    },
    {
      "id": "tob2_marsh_dire",
      "source": "ToB2",
      "priority": 5,
      "name": "Horrendo do Pântano",
      "en": "Marsh Dire",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "8",
      "ac": 15,
      "hp": 142,
      "hpFormula": "15d8 + 75",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 13,
        "CON": 20,
        "INT": 7,
        "SAB": 11,
        "CAR": 8
      },
      "skills": {
        "Percepção": 3
      },
      "resistances": [
        "Fogo",
        "Necrótico"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Entende os idiomas que conhecia em vida, mas não fala",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Fedor Enjoativo",
          "desc": "Iniciar turno a 3 m exige TR CON CD 16 ou Envenenado até fim do próx. turno (passar concede Vantagem por 24h)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras e uma Vinha Estranguladora."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 11 (2d6 + 4) Cortante."
        },
        {
          "name": "Vinha Estranguladora",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Necrótico",
          "desc": "Acerto: 13 (2d8 + 4) Concussão + 7 (2d6) Necrótico; Médio/menor fica Agarrado (CD 15), Contido, sem respirar/falar/conjurar verbal e sofre 7 (2d6) Necrótico/turno (3 vinhas)."
        }
      ],
      "lore": "Afogado pantaneiro encharcado e fundido a cipós necróticos cujas vítimas submersas erguem-se como novos horrendos após dois meses."
    },
    {
      "id": "tob2_onyx_magistrate",
      "source": "ToB2",
      "priority": 5,
      "name": "Magistrado de Ônix",
      "en": "Onyx Magistrate",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "8",
      "ac": 16,
      "hp": 123,
      "hpFormula": "13d10 + 52",
      "initBonus": 0,
      "speed": {
        "walk": 0,
        "fly": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 10,
        "CON": 18,
        "INT": 16,
        "SAB": 20,
        "CAR": 20
      },
      "skills": {
        "Intuição": 8,
        "Intimidação": 8,
        "Percepção": 8,
        "Persuasão": 8,
        "Religião": 6
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Psíquico"
      ],
      "immunities": [
        "Necrótico",
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos (exceto adamante)"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado",
        "Caído"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 18",
      "languages": "Comum, Infernal",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Forma Imutável",
          "desc": "Imune a qualquer magia ou efeito que altere sua forma."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Cetro ou dois Raios Necróticos."
        },
        {
          "name": "Cetro",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d10+4",
          "dmgType": "Concussão",
          "save": "FOR CD 15",
          "desc": "Acerto: 15 (2d10 + 4) Concussão; TR FOR CD 15 ou Caído."
        },
        {
          "name": "Raio Necrótico",
          "atkType": "Mágico à Distância",
          "atkBonus": 8,
          "range": "9/36 m",
          "dmg": "3d8+4",
          "dmgType": "Necrótico",
          "desc": "Acerto: 17 (3d8 + 4) Necrótico."
        },
        {
          "name": "Julgamento Severo (1/Dia)",
          "save": "SAB CD 16",
          "desc": "Alvos escolhidos a 9 m: TR SAB CD 16 ou amaldiçoados sem cura mágica e subtraindo 1d4 de todos os ataques e TR até Remover Maldição."
        }
      ],
      "reactions": [
        {
          "name": "Pender a Balança (Recarga 5–6)",
          "desc": "+3 na CA contra um ataque, ou converte uma salvaguarda fracassada em sucesso."
        }
      ],
      "lore": "Estátua flutuante de juiz em trono de ônix vinculada a um diabo farpado que supervisiona tribunais e grandes bibliotecas tirânicas."
    },
    {
      "id": "tob2_pal_rai_yuk",
      "source": "ToB2",
      "priority": 5,
      "name": "Pal-Rai-Yuk",
      "en": "Pal-Rai-Yuk",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "8",
      "ac": 16,
      "hp": 133,
      "hpFormula": "14d12 + 42",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "burrow": 12,
        "swim": 18
      },
      "attrs": {
        "FOR": 21,
        "DES": 11,
        "CON": 16,
        "INT": 10,
        "SAB": 13,
        "CAR": 18
      },
      "saves": {
        "CON": 6
      },
      "skills": {
        "Atletismo": 8,
        "Furtividade": 3
      },
      "resistances": [
        "Frio"
      ],
      "conditionImmunities": [
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 18 m; Percepção passiva 11",
      "languages": "Aquan, Comum, Dracônico",
      "habitats": [
        "Ártico",
        "Subterrâneo",
        "Subaquático"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Presa Esquecida / Duas Cabeças / Prender Respiração",
          "desc": "Iniciar turno agarrado exige TR CAR CD 16 ou fica invisível/inaudível aos outros; engolir força aliados a 1,5 km a TR SAB CD 16 ou esquecerem a vítima; Vantagem em Percepção e contra controle mental; prende fôlego 1 h."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Mordida."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "4d10+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 27 (4d10 + 5) Perfurante, Agarrado (CD 16) e Contido (2 cabeças)."
        },
        {
          "name": "Engolir",
          "desc": "Morde alvo Médio/menor agarrado engolindo-o (até 3 simultâneos): Contido, vê para fora mas não pode mirar/escapar por magia, 18 (4d8) Ácido/turno (20+ dano interno exige TR CON CD 16 para regurgitar todos)."
        }
      ],
      "lore": "Ex-dragão marinho amaldiçoado de duas cabeças e seis patas que apaga suas vítimas agarradas e engolidas da percepção e memória dos aliados."
    },
    {
      "id": "tob2_parzzval",
      "source": "ToB2",
      "priority": 5,
      "name": "Parzz'val",
      "en": "Parzz'val",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "8",
      "ac": 14,
      "hp": 115,
      "hpFormula": "11d10 + 55",
      "initBonus": 3,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 21,
        "DES": 16,
        "CON": 20,
        "INT": 5,
        "SAB": 10,
        "CAR": 7
      },
      "saves": {
        "CON": 8
      },
      "skills": {
        "Furtividade": 6
      },
      "vulnerabilities": [
        "Trovão"
      ],
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Ácido"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Inconsciente"
      ],
      "senses": "Percepção às Cegas 36 m; Percepção passiva 10",
      "languages": "Dialeto do Vazio",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Espancar / Regeneração",
          "desc": "Acertar 3 golpes corpo a corpo no mesmo alvo dá Vantagem contra ele na próx. rodada; regenera 10 PV/turno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Bocarra Gigante e dois Punhos Gigantes."
        },
        {
          "name": "Punho Gigante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d4+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 10 (2d4 + 5) Concussão."
        },
        {
          "name": "Bocarra Gigante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d6+5",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Ácido",
          "save": "DES CD 16",
          "desc": "Acerto: 12 (2d6 + 5) Perfurante + 9 (2d8) Ácido; Médio ou menor faz TR DES CD 16 ou Engolido (Cego, Contido, 18 [4d8] Ácido/turno; 15+ dano interno exige TR CON CD 18 para não regurgitar; máx. 1)."
        }
      ],
      "bonusActions": [
        {
          "name": "Teia Cáustica (Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "2d8",
          "dmgType": "Ácido",
          "desc": "Cubo de 6 m a 18 m por 1 min (terreno difícil, levemente obscurecido): entrar/iniciar turno exige TR DES CD 16 ou 9 (2d8) Ácido (metade em sucesso)."
        }
      ],
      "lore": "Torso equino sem cabeça sobre seis mãos humanas gigantes com bocarra ácida tripartida e teias cáusticas."
    },
    {
      "id": "tob2_magma_octopus",
      "source": "ToB2",
      "priority": 5,
      "name": "Polvo de Magma",
      "en": "Magma Octopus",
      "size": "Grande",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "8",
      "ac": 16,
      "hp": 147,
      "hpFormula": "14d10 + 70",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 21,
        "DES": 17,
        "CON": 21,
        "INT": 5,
        "SAB": 9,
        "CAR": 7
      },
      "skills": {
        "Atletismo": 8,
        "Furtividade": 6
      },
      "immunities": [
        "Fogo"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Nenhum",
      "habitats": [
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Vinculado à Lava / Nadador de Lava",
          "desc": "Nada em lava a 18 m; >1 min fora da lava endurece (desl. 6 m, CA 18, vuln. Frio); >1 h petrifica em basalto até submergir na lava 1 rodada."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz quatro ataques de Tentáculo."
        },
        {
          "name": "Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "4,5 m",
          "dmg": "1d6+5",
          "dmgType": "Concussão",
          "extraDmg": "1d4 Fogo",
          "desc": "Acerto: 8 (1d6 + 5) Concussão + 2 (1d4) Fogo, Agarrado (CD 16), Contido e 2 (1d4) Fogo/turno (máx. 2 alvos)."
        },
        {
          "name": "Rajada de Magma (Recarga 6)",
          "save": "DES CD 16",
          "dmg": "8d6",
          "dmgType": "Fogo",
          "desc": "Cone de 9 m: TR DES CD 16 ou 28 (8d6) Fogo (falha por 5+ incendeia por 5 [1d10] Fogo/turno até ação; metade em sucesso)."
        }
      ],
      "lore": "Cefalópode elemental curioso que nada em fluxos vulcânicos e petrifica em basalto se passar mais de 1 h fora da lava."
    },
    /* === ENTREGA 23: Tome of Beasts 2 (Parte 7 + Apêndice) === */
    {
      "id": "tob2_wanyudo",
      "source": "ToB2",
      "priority": 5,
      "name": "Wanyudo",
      "en": "Wanyudo",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "8",
      "ac": 16,
      "hp": 115,
      "hpFormula": "11d10 + 55",
      "initBonus": 2,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 20,
        "DES": 15,
        "CON": 20,
        "INT": 8,
        "SAB": 13,
        "CAR": 14
      },
      "saves": {
        "DES": 5,
        "SAB": 4
      },
      "skills": {
        "Intimidação": 5,
        "Percepção": 7,
        "Religião": 5
      },
      "resistances": [
        "Frio",
        "Elétrico",
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Fogo"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 17",
      "languages": "Comum, Infernal",
      "habitats": [
        "Planar (Nove Infernos)",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Queimar os Justos / Investida Ígnea / Duas Cabeças",
          "desc": "Vantagem contra portadores de símbolo sagrado ou conjuradores divinos; Investida 6 m+ amplia Mordida; Vantagem em Percepção e contra controle mental."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Mordida."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d10+5",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Fogo",
          "desc": "Acerto: 10 (1d10 + 5) Perfurante + 7 (2d6) Fogo (após Investida 6 m+: +7 [2d6] Fogo e TR FOR CD 15 ou Caído)."
        },
        {
          "name": "Sopro Flamejante (Recarga 5–6)",
          "save": "DES CD 15",
          "dmg": "7d6",
          "dmgType": "Fogo",
          "desc": "Cone de 6 m: TR DES CD 15 ou 24 (7d6) Fogo (metade em sucesso)."
        }
      ],
      "lore": "Roda flamejante diabólica com dois rostos atormentados de nobres hereges que incendeia templos e caça clérigos e paladinos."
    },
    /* === ENTREGA 24: Tome of Beasts 3 (Parte 1) === */
    {
      "id": "tob3_abaasy",
      "source": "ToB3",
      "priority": 6,
      "name": "Abaasy",
      "en": "Abaasy",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "8",
      "ac": 18,
      "hp": 126,
      "hpFormula": "11d12 + 55",
      "initBonus": 0,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 10,
        "CON": 20,
        "INT": 9,
        "SAB": 14,
        "CAR": 8
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 3
      },
      "resistances": [
        "Frio"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Comum, Gigante",
      "habitats": [
        "Colina",
        "Montanha",
        "Ártico"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Berserker Blindado / Escudos Duplos / Visão sem Profundidade",
          "desc": "Com ≤60 PV rola 1d6 no início do turno (6: frenesi com res. Conc./Perf./Cort.); +3 CA de dois escudos (incluso); Desv. em ataques a >9 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques corpo a corpo (máx. um Empurrão de Escudo; Lança a duas mãos impede Machado de Ferro)."
        },
        {
          "name": "Machado de Ferro",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "3d8+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 18 (3d8 + 5) Cortante."
        },
        {
          "name": "Empurrão de Escudo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "4d4+5",
          "dmgType": "Concussão",
          "save": "FOR CD 16",
          "desc": "Acerto: 15 (4d4 + 5) Concussão; TR FOR CD 16 ou Caído ou empurrado 4,5 m."
        },
        {
          "name": "Lança",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 8,
          "reach": "4,5 m",
          "range": "6/18 m",
          "dmg": "3d6+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 15 (3d6 + 5) ou 18 (3d8 + 5) Perfurante."
        },
        {
          "name": "Raio Ocular (Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "5d10",
          "dmgType": "Radiante",
          "desc": "Linha de 27 m × 1,5 m: TR DES CD 16 ou 27 (5d10) Radiante (metade em sucesso)."
        }
      ],
      "lore": "Ogro ciclope de quatro braços com placas metálicas parafusadas à própria carne que caça gigantes com dois escudos e raio ocular."
    },
    {
      "id": "tob3_blestsessebe",
      "source": "ToB3",
      "priority": 6,
      "name": "Tsessebe Abençoado",
      "en": "Blestsessebe",
      "size": "Grande",
      "type": "Celestial",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "8",
      "ac": 16,
      "hp": 144,
      "hpFormula": "17d10 + 51",
      "initBonus": 4,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 21,
        "DES": 18,
        "CON": 16,
        "INT": 11,
        "SAB": 17,
        "CAR": 18
      },
      "saves": {
        "SAB": 6,
        "CAR": 7
      },
      "skills": {
        "Atletismo": 8,
        "Persuasão": 7,
        "Furtividade": 7,
        "Sobrevivência": 6
      },
      "resistances": [
        "Veneno",
        "Radiante"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Celestial, Comum",
      "habitats": [
        "Planície",
        "Planar (Planos Superiores)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Borrão de Movimento / Movimentação Livre / Investida",
          "desc": "Mover 9 m+ impõe Desv. a ataques à distância; ignora terreno difícil/restrições de desl.; Investida 9 m+ amplia Chifrada."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Chifrada e dois Cascos."
        },
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "3d8+5",
          "dmgType": "Perfurante",
          "extraDmg": "3d8 Radiante",
          "desc": "Acerto: 18 (3d8 + 5) Perfurante + 13 (3d8) Radiante (após Investida 9 m+: TR FOR CD 15 ou Caído, Cascos bônus)."
        },
        {
          "name": "Cascos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 12 (2d6 + 5) Concussão."
        },
        {
          "name": "Brilho Distrator (Recarga 6)",
          "save": "SAB CD 15",
          "desc": "Inimigos em 18 m que vejam seus chifres: TR SAB CD 15 ou Desv. em ataques contra outros que não o tsessebe até próx. turno."
        },
        {
          "name": "Pisoteio Acelerador (Recarga 5–6)",
          "desc": "Aliados em 18 m ganham +3 m deslocamento e Correr como Ação Bônus por 1 min."
        }
      ],
      "bonusActions": [
        {
          "name": "Corredor Livre",
          "desc": "Realiza a ação Correr."
        }
      ],
      "lore": "Antílope celestial de chifres dourados e rival amigável dos cyonaxin que liberta povos oprimidos e acelera fugitivos."
    },
    /* === ENTREGA 25: Tome of Beasts 3 (Parte 2) === */
    {
      "id": "tob3_cyonaxin",
      "source": "ToB3",
      "priority": 6,
      "name": "Cyonaxin",
      "en": "Cyonaxin",
      "size": "Médio",
      "type": "Celestial",
      "tag": "",
      "alignment": "Caótico e Bom",
      "cr": "8",
      "ac": 16,
      "hp": 117,
      "hpFormula": "18d8 + 36",
      "initBonus": 6,
      "speed": {
        "walk": 15,
        "swim": 6
      },
      "attrs": {
        "FOR": 15,
        "DES": 22,
        "CON": 14,
        "INT": 10,
        "SAB": 15,
        "CAR": 19
      },
      "saves": {
        "SAB": 5,
        "CAR": 7
      },
      "skills": {
        "Acrobacia": 9,
        "Atletismo": 5,
        "Enganação": 7,
        "Furtividade": 9,
        "Sobrevivência": 5
      },
      "resistances": [
        "Veneno",
        "Radiante"
      ],
      "conditionImmunities": [
        "Paralisado",
        "Envenenado",
        "Atordoado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Celestial, Comum",
      "habitats": [
        "Planície",
        "Planar (Planos Superiores)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Quebra-Correntes / Evasão / Movimentação Livre / Borrão",
          "desc": "Dobro de dano a grilhões/algemas; Evasão em TR DES; ignora terreno difícil e restrições; mover 9 m+ dá Desv. contra ataques à distância."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e duas Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "3d6+6",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Radiante",
          "desc": "Acerto: 16 (3d6 + 6) Perfurante mais 10 (3d6) Radiante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "3d4+6",
          "dmgType": "Cortante",
          "desc": "Acerto: 13 (3d4 + 6) Cortante (após mover 6 m+: TR FOR CD 15 ou Caído, Mordida bônus)."
        },
        {
          "name": "Uivo Aterrorizante (Recarga 6)",
          "save": "SAB CD 15",
          "desc": "Inimigos em 18 m que ouçam: TR SAB CD 15 (Desv. se agarrando/contendo alguém) ou Amedrontados 1 min."
        },
        {
          "name": "Trinado Libertador (Recarga 5–6)",
          "desc": "Aliados em 27 m ganham Movimentação Livre e garras desarmadas de 1d6 + FOR Cortante até próx. turno."
        }
      ],
      "bonusActions": [
        {
          "name": "Corredor Livre",
          "desc": "Realiza a ação Correr."
        }
      ],
      "lore": "Guepardo celestial de pintas azuis luminosas que rompe correntes e liberta escravos em rivalidade amistosa com os tsessebes abençoados."
    },
    {
      "id": "tob3_young_prismatic_dragon",
      "source": "ToB3",
      "priority": 6,
      "name": "Dragão Prismático Jovem",
      "en": "Young Prismatic Dragon",
      "size": "Grande",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro",
      "cr": "8",
      "ac": 17,
      "hp": 142,
      "hpFormula": "15d10 + 60",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "climb": 6
      },
      "attrs": {
        "FOR": 18,
        "DES": 10,
        "CON": 19,
        "INT": 16,
        "SAB": 14,
        "CAR": 15
      },
      "saves": {
        "DES": 3,
        "CON": 7,
        "SAB": 5,
        "CAR": 5
      },
      "skills": {
        "Arcanismo": 6,
        "Percepção": 8,
        "Furtividade": 3
      },
      "immunities": [
        "Radiante"
      ],
      "conditionImmunities": [
        "Cego"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 36 m; Percepção passiva 18",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Qualquer",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e duas Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d10+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 15 (2d10 + 4) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 11 (2d6 + 4) Cortante."
        },
        {
          "name": "Feixe de Luz (Recarga 5–6)",
          "save": "DES CD 15",
          "dmg": "8d8",
          "dmgType": "Radiante",
          "desc": "Linha 18×1,5 m: TR DES CD 15 ou 36 (8d8) Radiante (metade em sucesso)."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência, CD 14, sem materiais. À vontade: Luzes Dançantes. 3/dia cada: Enfeitiçar Pessoa, Leque Cromático. 1/dia: Rajada Prismática."
        }
      ],
      "lore": "Dragão prismático jovem em plena expansão de cores e cultivo de seu primeiro jardim de cristais."
    },
    {
      "id": "tob3_copperkill_slime",
      "source": "ToB3",
      "priority": 6,
      "name": "Limo Verde-Arsênico",
      "en": "Copperkill Slime",
      "size": "Enorme",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "8",
      "ac": 10,
      "hp": 142,
      "hpFormula": "15d12 + 45",
      "initBonus": 0,
      "speed": {
        "walk": 6,
        "climb": 6
      },
      "attrs": {
        "FOR": 18,
        "DES": 10,
        "CON": 17,
        "INT": 4,
        "SAB": 8,
        "CAR": 2
      },
      "resistances": [
        "Perfurante",
        "Cortante"
      ],
      "immunities": [
        "Ácido",
        "Veneno"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Exaustão",
        "Amedrontado",
        "Caído"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 9",
      "languages": "Nenhum",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        },
        {
          "name": "Amorfo / Aparência Patinada",
          "desc": "Passa por 2,5 cm; imóvel parece tinta verde ou oxidação sobre o objeto coberto."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Pseudópodes (2 acertos no mesmo alvo o Agarra [CD 15], Contém e causa 9 [2d8] Veneno/turno)."
        },
        {
          "name": "Pseudópode",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Concussão",
          "extraDmg": "2d8 Veneno",
          "desc": "Acerto: 7 (1d6 + 4) Concussão mais 9 (2d8) Veneno."
        },
        {
          "name": "Estalo Venenoso (Esticado, Recarga 5–6)",
          "save": "DES CD 15",
          "dmg": "6d8",
          "dmgType": "Veneno",
          "desc": "Retrai de golpe: raio 3 m da área coberta faz TR DES CD 15 ou 27 (6d8) Veneno e coberto de muco (9 [2d8] Veneno/turno até ação para limpar; metade sem muco)."
        }
      ],
      "bonusActions": [
        {
          "name": "Esticar Corpo",
          "desc": "Cobre objeto Imenso/menor ou parede de até 6×6 m (ou retrai para espaço adjacente)."
        }
      ],
      "lore": "Limo nascido de tintas aristocráticas à base de arsênico que se estica fino como tinta verde ou azinhavre sobre paredes e estátuas."
    },
    {
      "id": "tob3_vetala",
      "source": "ToB3",
      "priority": 6,
      "name": "Vetala",
      "en": "Vetala",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "8",
      "ac": 15,
      "hp": 114,
      "hpFormula": "12d8 + 60",
      "initBonus": 5,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 10,
        "DES": 20,
        "CON": 20,
        "INT": 14,
        "SAB": 16,
        "CAR": 17
      },
      "saves": {
        "DES": 8,
        "SAB": 6
      },
      "skills": {
        "Intuição": 6,
        "Percepção": 6,
        "Furtividade": 8
      },
      "vulnerabilities": [
        "Radiante"
      ],
      "resistances": [
        "Frio",
        "Fogo",
        "Elétrico"
      ],
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Abissal, Comum, Telepatia 36 m",
      "habitats": [
        "Urbano",
        "Subterrâneo",
        "Planar (Abismo)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Passo Cadavérico / Andarilho de Cemitério / Pastor da Morte",
          "desc": "Gasta 3 m para teleportar entre dois cadáveres/mortos-vivos em 18 m; atravessa lápides/mausoléus; seus mortos-vivos (máx. 20; ergue quem matam em 1 min) ganham +4 (1d8) Necrótico."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garras."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Necrótico",
          "desc": "Acerto: 12 (2d6 + 5) Cortante mais 9 (2d8) Necrótico."
        },
        {
          "name": "Erguer Cadáver",
          "desc": "Anima 1 cadáver humanoide a 9 m como Esqueleto ou Zumbi sob seu controle (máx. 20)."
        }
      ],
      "bonusActions": [
        {
          "name": "Comandar Cadáver",
          "desc": "Ordena a 1 morto-vivo controlado fazer 1 ataque com Vantagem como Reação."
        }
      ],
      "reactions": [
        {
          "name": "Detonação Cadavérica",
          "save": "DES CD 15",
          "dmg": "3d6+2d4",
          "dmgType": "Veneno",
          "desc": "Morto-vivo controlado reduzido a 0 PV explode em 1,5 m: TR DES CD 15 ou 10 (3d6) Concussão/Cortante + 5 (2d4) Veneno."
        }
      ],
      "lore": "Demônio vaidoso de cemitérios de caixa torácica flamejante que atravessa túmulos e cadáveres e detona seus servos mortos-vivos."
    },
    /* === ENTREGA 26: Tome of Beasts 3 (Parte 3) === */
    {
      "id": "tob3_shadow_fey_executioner",
      "source": "ToB3",
      "priority": 6,
      "name": "Carrasco Feérico das Sombras",
      "en": "Shadow Fey Executioner",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Elfo",
      "alignment": "Leal e Mau",
      "cr": "8",
      "ac": 16,
      "hp": 172,
      "hpFormula": "23d8 + 69",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 15,
        "CON": 17,
        "INT": 10,
        "SAB": 14,
        "CAR": 14
      },
      "saves": {
        "FOR": 8,
        "CON": 6
      },
      "skills": {
        "Atletismo": 8,
        "Percepção": 5,
        "Intuição": 5,
        "Sobrevivência": 5
      },
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Comum, Élfico, Umbral",
      "habitats": [
        "Planar (Plano das Sombras)",
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Ancestralidade Feérica / Caçador Implacável / Armas Necróticas",
          "desc": "Imune a sono mágico; Vantagem em rastrear alvos da nobreza; armas +2d8 Necrótico (incluso)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Animar Cabeça Decepada e faz dois Machados Barbados ou dois Machados de Arremesso."
        },
        {
          "name": "Machado Barbado",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Necrótico",
          "desc": "Acerto: 12 (2d6 + 5) Cortante mais 9 (2d8) Necrótico."
        },
        {
          "name": "Machado de Arremesso",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 8,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6+5",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Necrótico",
          "desc": "Acerto: 8 (1d6 + 5) Cortante mais 9 (2d8) Necrótico."
        },
        {
          "name": "Animar Cabeça Decepada",
          "desc": "Cabeça do cinto voa e morde alvo a 9 m (máx. 4 cabeças): dá vuln. a Necrótico, Desv. em concentração e 5 (2d4) Perf./turno até ação para arrancar."
        }
      ],
      "bonusActions": [
        {
          "name": "Recolher Cabeças / Viajante das Sombras (3/Dia)",
          "desc": "Traz cabeças de volta ao cinto; ou teleporta 9 m nas sombras."
        }
      ],
      "lore": "Carrasco chifrudo das cortes feéricas sombrias cujo cinto carrega cabeças decepadas falantes que voam para morder infratores."
    },
    {
      "id": "tob3_venom_drake",
      "source": "ToB3",
      "priority": 6,
      "name": "Draco Peçonhento",
      "en": "Venom Drake",
      "size": "Grande",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "8",
      "ac": 16,
      "hp": 142,
      "hpFormula": "15d10 + 60",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "climb": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 16,
        "CON": 18,
        "INT": 10,
        "SAB": 16,
        "CAR": 6
      },
      "saves": {
        "DES": 6,
        "CON": 7
      },
      "skills": {
        "Percepção": 6,
        "Furtividade": 6
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 16",
      "languages": "Dracônico",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Veneno Doloroso / Camuflagem Mutável",
          "desc": "Atingidos pelo veneno fazem TR CON CD 16 sempre que sofrem Conc./Perf./Cort. ou ficam Incapacitados 1 turno (até descanso longo ou Restauração Maior); Vantagem em Furtividade em terreno natural."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e duas Garras, ou três Cuspir Peçonha (2 acertos no mesmo alvo: TR CON CD 16 ou Veneno Doloroso)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "3d8 Veneno",
          "save": "CON CD 16",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante + 13 (3d8) Veneno; TR CON CD 16 ou Veneno Doloroso."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 11 (2d6 + 4) Cortante."
        },
        {
          "name": "Cuspir Peçonha",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "6/18 m",
          "dmg": "3d8+3",
          "dmgType": "Veneno",
          "desc": "Acerto: 16 (3d8 + 3) Veneno."
        },
        {
          "name": "Sopro Peçonhento (Recarga 5–6)",
          "save": "CON CD 16",
          "dmg": "8d8",
          "dmgType": "Veneno",
          "desc": "Linha 18×1,5 m: TR CON CD 16 ou 36 (8d8) Veneno e Veneno Doloroso (metade sem veneno)."
        }
      ],
      "lore": "Draco serpentino camaleônico das florestas tropicais cujo veneno torna o menor toque insuportavelmente doloroso."
    },
    {
      "id": "tob3_rockslide_elemental",
      "source": "ToB3",
      "priority": 6,
      "name": "Elemental do Deslizamento",
      "en": "Rockslide Elemental",
      "size": "Grande",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "8",
      "ac": 14,
      "hp": 147,
      "hpFormula": "14d10 + 70",
      "initBonus": -1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 22,
        "DES": 8,
        "CON": 20,
        "INT": 5,
        "SAB": 10,
        "CAR": 5
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 9 m; Percepção passiva 10",
      "languages": "Terran",
      "habitats": [
        "Montanha",
        "Colina",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Investida / Camuflagem em Pedra",
          "desc": "Investida 6 m+ amplia Pancada; Vantagem em Furtividade em rochas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Pancadas ou duas Pedras Quicantes."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "2d8+6",
          "dmgType": "Concussão",
          "desc": "Acerto: 15 (2d8 + 6) Concussão (após Investida 6 m+: +9 [2d8] e TR FOR CD 16 ou Caído, Desv. se usou Separação Ágil)."
        },
        {
          "name": "Pedra Quicante",
          "atkType": "À Distância",
          "atkBonus": 9,
          "range": "6/18 m",
          "dmg": "2d8+6",
          "dmgType": "Concussão",
          "save": "DES CD 16",
          "desc": "Acerto: 15 (2d8 + 6) Concussão e quica em outro alvo a 3 m (TR DES CD 16 ou 9 [2d8] Concussão)."
        }
      ],
      "bonusActions": [
        {
          "name": "Separação Ágil",
          "desc": "Desmonta-se temporariamente para Correr com Desv. em ataques de oportunidade contra si."
        }
      ],
      "lore": "Elemental de terra frenético formado por pedregulhos soltos que se dispersa em avalanches rolantes para esmagar invasores."
    },
    {
      "id": "tob3_shire_giant",
      "source": "ToB3",
      "priority": 6,
      "name": "Gigante do Condado",
      "en": "Shire Giant",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "8",
      "ac": 14,
      "hp": 138,
      "hpFormula": "12d12 + 60",
      "initBonus": -1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 8,
        "CON": 20,
        "INT": 9,
        "SAB": 10,
        "CAR": 9
      },
      "skills": {
        "Lidar com Animais": 3,
        "Atletismo": 7,
        "Intimidação": 2,
        "Sobrevivência": 3
      },
      "senses": "Percepção passiva 10",
      "languages": "Comum, Gigante",
      "habitats": [
        "Colina",
        "Planície"
      ],
      "treasure": "Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Forcados, ou um Forcado e usa Agarrar e Arremessar."
        },
        {
          "name": "Forcado",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "3d10+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 20 (3d10 + 4) Perfurante."
        },
        {
          "name": "Rocha",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "18/72 m",
          "dmg": "3d10+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 20 (3d10 + 4) Concussão."
        },
        {
          "name": "Agarrar / Arremessar",
          "save": "DES CD 15",
          "dmg": "4d6",
          "dmgType": "Concussão",
          "desc": "Agarra Médio/menor a 3 m (TR DES CD 15, Contido); Arremessa até 9 m (14 [4d6] Concussão + TR DES CD 15 ou Caído, igual se acertar outra criatura)."
        }
      ],
      "lore": "Gigante da colina sedentário e fazendeiro que cria mamutes, ovelhas e às vezes aldeias inteiras como 'gado' tributário."
    },
    {
      "id": "tob3_chain_golem",
      "source": "ToB3",
      "priority": 6,
      "name": "Golem de Correntes",
      "en": "Chain Golem",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "8",
      "ac": 16,
      "hp": 119,
      "hpFormula": "14d10 + 42",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 12,
        "CON": 16,
        "INT": 5,
        "SAB": 11,
        "CAR": 1
      },
      "immunities": [
        "Veneno",
        "Psíquico",
        "Trovão",
        "Concussão/Perfurante/Cortante não mágicos (exceto adamante)"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado",
        "Caído"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Entende Infernal, mas não fala",
      "habitats": [
        "Planar (Nove Infernos)",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Forma Imutável",
          "desc": "Imune a qualquer magia ou efeito que altere sua forma."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Tétano Infernal",
          "desc": "Manifesta em 2d4 dias: fim do descanso longo TR CON CD 16 (falha: -1d4 DES e Paralisado 24 h, 0 mata; sucesso: +1 exaustão e TR CON CD 16 para magia verbal; 3 sucessos curam)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Corrente."
        },
        {
          "name": "Corrente",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "4,5 m",
          "dmg": "4d6+4",
          "dmgType": "Cortante",
          "save": "CON CD 16",
          "desc": "Acerto: 18 (4d6 + 4) Cortante, Agarrado (CD 14; Grande/menor, máx. 1) e TR CON CD 16 ou Tétano Infernal."
        },
        {
          "name": "Aprisionar",
          "desc": "Enjaula Médio/menor agarrado: Contido sofrendo 14 (4d6) Perfurante/turno (ação FOR CD 16 liberta sofrendo 7 [2d6] Perf.)."
        }
      ],
      "lore": "Massa humanoide de elos farpados enferrujados forjada em ritual por diabos das correntes para capturar almas fugitivas."
    },
    /* === ENTREGA 27: Tome of Beasts 3 (Parte 4) === */
    {
      "id": "tob3_ice_golem",
      "source": "ToB3",
      "priority": 6,
      "name": "Golem de Gelo",
      "en": "Ice Golem",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "8",
      "ac": 16,
      "hp": 114,
      "hpFormula": "12d10 + 48",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 11,
        "CON": 18,
        "INT": 3,
        "SAB": 10,
        "CAR": 1
      },
      "skills": {
        "Percepção": 3,
        "Sobrevivência": 3
      },
      "immunities": [
        "Frio",
        "Veneno",
        "Psíquico",
        "Concussão/Perfurante/Cortante não mágicos (exceto adamante)"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Entende os idiomas do criador, mas não fala",
      "habitats": [
        "Ártico",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Forma Imutável",
          "desc": "Imune a qualquer magia ou efeito que altere sua forma."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Cavidade de Gelo",
          "desc": "15+ Fogo num turno liquefaz; congelada causa 9 (2d8) Frio a quem tocar/acertar a 1,5 m; líquida permite puxar cativo com FOR CD 16 (sofrendo 9 [2d8] Frio)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Pancadas, ou uma Pancada e usa Preservar Criatura."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "3d6+5",
          "dmgType": "Concussão",
          "extraDmg": "2d8 Frio",
          "desc": "Acerto: 15 (3d6 + 5) Concussão + 9 (2d8) Frio e Agarrado (CD 16; Médio/menor, máx. 1)."
        },
        {
          "name": "Preservar Criatura",
          "save": "CON CD 16",
          "dmg": "4d8",
          "dmgType": "Frio",
          "desc": "Prende Médio/menor agarrado na Cavidade (líquida): sem ar e Contido; fim do próx. turno TR CON CD 16 ou 18 (4d8) Frio (estabiliza a 0 PV) e Petrificado no gelo (cobertura total; descongela em 1d4 rodadas ou dano Fogo se puxado; sucesso sofre metade e é ejetado Caído)."
        }
      ],
      "reactions": [
        {
          "name": "Congelar ou Liquefazer Cavidade",
          "desc": "Alterna sua Cavidade de Gelo entre sólida e líquida."
        }
      ],
      "lore": "Constructo de tiras metálicas e torso de gelo criado para capturar alvos vivos e preservá-los congelados até entregá-los ao mestre."
    },
    {
      "id": "tob3_grolar_bear_alpha",
      "source": "ToB3",
      "priority": 6,
      "name": "Urso Grolar Alfa",
      "en": "Grolar Bear Alpha",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "8",
      "ac": 16,
      "hp": 152,
      "hpFormula": "16d10 + 64",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "swim": 9,
        "climb": 6
      },
      "attrs": {
        "FOR": 24,
        "DES": 10,
        "CON": 18,
        "INT": 2,
        "SAB": 13,
        "CAR": 8
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 3
      },
      "resistances": [
        "Frio"
      ],
      "senses": "Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Ártico",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Golpe Desmembrador / Camuflagem Floresta e Neve",
          "desc": "Acerto crítico contra alvo Atordoado arranca 1 membro; Vantagem em Furtividade combinando o pelo com o terreno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e duas Garras (2 acertos no mesmo alvo: +14 [4d6] Concussão e TR CON CD 15 ou Atordoado 1 turno)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "1d8+7",
          "dmgType": "Perfurante",
          "desc": "Acerto: 11 (1d8 + 7) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "2d6+7",
          "dmgType": "Cortante",
          "desc": "Acerto: 14 (2d6 + 7) Cortante."
        }
      ],
      "bonusActions": [
        {
          "name": "Pelagem Versátil",
          "desc": "Muda a cor da pelagem entre branco e marrom."
        }
      ],
      "lore": "Urso grolar aprimorado por experimentos arcanos capaz de mudar a cor do pelo entre marrom e branco e arrancar membros de presas atordoadas."
    },
    /* === ENTREGA 28: Tome of Beasts 3 (Parte 5) === */
    {
      "id": "tob3_sewer_weird",
      "source": "ToB3",
      "priority": 6,
      "name": "Esquisito de Esgoto",
      "en": "Sewer Weird",
      "size": "Grande",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "8",
      "ac": 15,
      "hp": 136,
      "hpFormula": "16d10 + 48",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "swim": 18
      },
      "attrs": {
        "FOR": 19,
        "DES": 10,
        "CON": 17,
        "INT": 5,
        "SAB": 10,
        "CAR": 3
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Inconsciente",
        "Agarrado",
        "Caído",
        "Contido"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Aquan",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Gases Inflamáveis / Forma de Água",
          "desc": "Ao sofrer Fogo sofre +5 (2d4) Trovão e raio 3 m faz TR DES CD 15 ou 3 (1d6) Trovão + 7 (2d6) Fogo; passa por 2,5 cm/ocupa espaços."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Pancada."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "save": "CON CD 15",
          "desc": "Acerto: 13 (2d8 + 4) Concussão; TR CON CD 15 ou Envenenado 1 turno."
        },
        {
          "name": "Transbordamento de Esgoto (Recarga 5–6)",
          "save": "CON CD 15",
          "dmg": "4d8+4d8",
          "dmgType": "Veneno",
          "desc": "Cubo 4,5 m: TR CON CD 15 ou 18 (4d8) Concussão + 18 (4d8) Veneno e Peste dos Esgotos (metade sem doença)."
        }
      ],
      "lore": "Elemental da água corrompido pela decadência urbana que dissemina epidemias e explode em gases inflamáveis ao tocar fogo."
    },
    {
      "id": "tob3_black_sun_ogre",
      "source": "ToB3",
      "priority": 6,
      "name": "Ogro do Sol Negro",
      "en": "Black Sun Ogre",
      "size": "Grande",
      "type": "Gigante",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "8",
      "ac": 17,
      "hp": 152,
      "hpFormula": "16d10 + 64",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 13,
        "CON": 18,
        "INT": 10,
        "SAB": 12,
        "CAR": 14
      },
      "saves": {
        "CON": 7,
        "SAB": 4,
        "CAR": 5
      },
      "skills": {
        "Religião": 4,
        "Percepção": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Gigante, Orc",
      "habitats": [
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Runas Infernais",
          "desc": "+2 CA (incluso) e Vantagem em salvaguardas contra magias e efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Espada Grande."
        },
        {
          "name": "Espada Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "4d6+5",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Necrótico",
          "desc": "Acerto: 19 (4d6 + 5) Cortante mais 7 (2d6) Necrótico (mágica)."
        },
        {
          "name": "Palavra Sombria",
          "save": "CON CD 16",
          "dmg": "5d8",
          "dmgType": "Necrótico",
          "desc": "Até 2 alvos a 36 m: TR CON CD 16 ou 22 (5d8) Necrótico."
        }
      ],
      "reactions": [
        {
          "name": "Revés de Manopla",
          "save": "DES CD 16",
          "desc": "Quem errar ataque corpo a corpo a 1,5 m faz TR DES CD 16 ou cai Caído."
        }
      ],
      "lore": "Cavaleiro ogro disciplinado com metade do corpo blindado e a outra metade tatuada com glifos infernais da ordem do Sol Negro."
    },
    {
      "id": "tob3_sazakan",
      "source": "ToB3",
      "priority": 6,
      "name": "Sazakan",
      "en": "Sazakan",
      "size": "Médio",
      "type": "Elemental",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "8",
      "ac": 16,
      "hp": 142,
      "hpFormula": "19d8 + 57",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 14,
        "CON": 16,
        "INT": 11,
        "SAB": 18,
        "CAR": 9
      },
      "saves": {
        "SAB": 4
      },
      "skills": {
        "Percepção": 7
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Frio",
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Paralisado",
        "Petrificado",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 18 m; Percepção passiva 17",
      "languages": "Aquan, Comum, Gigante",
      "habitats": [
        "Ártico"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Coração de Nevasca / Aura Invernal",
          "desc": "Muda temperatura/precipitação em 1,5 km por hora (nunca quente); início do turno em 1,5 m causa 7 (2d6) Frio."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Chicote de Vento Gélido."
        },
        {
          "name": "Chicote de Vento Gélido",
          "atkType": "Mágico Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "1,5 m",
          "range": "18 m",
          "dmg": "1d8+4",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Frio",
          "desc": "Acerto: 8 (1d8 + 4) Cortante + 7 (2d6) Frio (crítico deixa Contido em gelo 1 turno)."
        },
        {
          "name": "Redemoinho de Gelo (Recarga 5–6)",
          "save": "FOR CD 15",
          "dmg": "8d6",
          "dmgType": "Frio",
          "desc": "Raio 3 m: TR FOR CD 15 ou 28 (8d6) Frio, empurrado 4,5 m e Caído (falha por 5+: Contido em gelo até FOR CD 15 ou dano Fogo; metade sem cair)."
        }
      ],
      "lore": "Elemental de aparência anã esculpido em gelo glacial que controla o clima frio em 1,5 km para proteger a tundra."
    },
    {
      "id": "tob3_necrotech_thunderer",
      "source": "ToB3",
      "priority": 6,
      "name": "Trovejante Necrotec",
      "en": "Necrotech Thunderer",
      "size": "Enorme",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "8",
      "ac": 14,
      "hp": 126,
      "hpFormula": "11d12 + 55",
      "initBonus": -3,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 20,
        "DES": 5,
        "CON": 21,
        "INT": 5,
        "SAB": 14,
        "CAR": 9
      },
      "saves": {
        "DES": 0,
        "SAB": 5
      },
      "skills": {
        "Percepção": 5
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Cego",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 36 m; Percepção passiva 15",
      "languages": "Entende Comum e Darakhul, mas não fala",
      "habitats": [
        "Subterrâneo",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Monstro de Cerco / Resistência à Expulsão",
          "desc": "Dobro de dano a estruturas; Vantagem em TR contra expulsão."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Atropelar."
        },
        {
          "name": "Atropelar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "3d10+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 21 (3d10 + 5) Concussão."
        },
        {
          "name": "Disparo de Balista",
          "save": "CON CD 15",
          "dmg": "4d6",
          "dmgType": "Necrótico",
          "desc": "Até 2 pontos entre 3–36 m: raio 1,5 m faz TR CON CD 15 (Desv. se em ambos) ou 14 (4d6) Necrótico (metade em sucesso)."
        },
        {
          "name": "Disparo Concentrado (Recarga 5–6)",
          "save": "CON CD 15",
          "dmg": "10d6",
          "dmgType": "Necrótico",
          "desc": "Raio 6 m a 36 m: TR CON CD 15 ou 35 (10d6) Necrótico e +1 exaustão (metade sem exaustão)."
        }
      ],
      "lore": "Artilharia viva construída a partir de um elefante ou tricerátops morto-vivo com uma enorme balista necrótica embutida na espinha."
    },
    /* === ENTREGA 30: Creature Codex Revised (Parte 1) === */
    {
      "id": "cc_zoryas",
      "source": "CC",
      "priority": 7,
      "name": "Anjo, Zoryas",
      "en": "Zoryas",
      "size": "Médio",
      "type": "Celestial",
      "tag": "",
      "alignment": "Leal e Bom",
      "cr": "8",
      "ac": 14,
      "hp": 110,
      "hpFormula": "17d8 + 34",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "fly": 12
      },
      "attrs": {
        "FOR": 16,
        "DES": 10,
        "CON": 14,
        "INT": 10,
        "SAB": 18,
        "CAR": 18
      },
      "saves": {
        "CAR": 7
      },
      "skills": {
        "Intuição": 7,
        "Percepção": 7
      },
      "resistances": [
        "Fogo",
        "Radiante"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Exaustão",
        "Amedrontado"
      ],
      "senses": "Visão Verdadeira 18 m; Percepção passiva 17",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Planar (Planos Superiores)"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Fogo e Luz / Regeneração / Guia Solar (3/Dia)",
          "desc": "+3d8 Radiante/Fogo; regenera 10 PV/turno (Necrótico trava); ganha Vantagem em ataques corpo a corpo 1 turno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Maça Estrela."
        },
        {
          "name": "Maça Estrela",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "extraDmg": "3d8 Radiante",
          "desc": "Acerto: 7 (1d8 + 3) Perfurante mais 13 (3d8) Radiante ou Fogo (mágica)."
        },
        {
          "name": "Luz da Aurora (1/Descanso Longo)",
          "save": "SAB CD 16",
          "dmg": "3d8",
          "dmgType": "Fogo",
          "desc": "Raio 9 m: TR SAB CD 16 ou Cego 1d4 rodadas (Morto-Vivo também sofre 13 [3d8] Fogo); dissipa até 3 magias ≤3º círculo."
        },
        {
          "name": "Chegada do Crepúsculo (1/Descanso Longo)",
          "save": "CON CD 16",
          "dmg": "4d8",
          "dmgType": "Frio",
          "desc": "Raio 9 m: TR CON CD 16 ou 18 (4d8) Frio (metade em sucesso) e cobre área com Escuridão por 1 turno."
        },
        {
          "name": "Abrir Portal Celestial",
          "desc": "Abre portal para plano celestial por 1 h; ao fechar cai a 0 PV e dorme por 6 dias."
        }
      ],
      "lore": "Portadora das chaves do amanhecer e do crepúsculo que escolta avatares divinos e regula o ciclo entre luz e escuridão."
    },
    {
      "id": "cc_ankou_soul_seeker",
      "source": "CC",
      "priority": 7,
      "name": "Ankou Buscador de Almas",
      "en": "Ankou Soul Seeker",
      "size": "Grande",
      "type": "Dragão",
      "tag": "Celestial",
      "alignment": "Neutro",
      "cr": "8",
      "ac": 15,
      "hp": 171,
      "hpFormula": "18d10 + 72",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "fly": 24
      },
      "attrs": {
        "FOR": 17,
        "DES": 10,
        "CON": 19,
        "INT": 13,
        "SAB": 14,
        "CAR": 16
      },
      "saves": {
        "DES": 3,
        "CON": 7,
        "SAB": 5,
        "CAR": 6
      },
      "skills": {
        "Percepção": 8,
        "Persuasão": 6,
        "Furtividade": 3
      },
      "immunities": [
        "Frio",
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 18 m; Percepção passiva 18",
      "languages": "Todos",
      "habitats": [
        "Planar (Submundo)",
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Aura Ruína da Necromancia / Ascensão da Morte",
          "desc": "Mortos-Vivos iniciando em 9 m fazem TR CON CD 15 ou 7 (2d6) Radiante (metade em sucesso); conta como Dragão e Celestial."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e duas Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "2d10+3",
          "dmgType": "Perfurante",
          "extraDmg": "1d8 Frio",
          "desc": "Acerto: 14 (2d10 + 3) Perfurante mais 4 (1d8) Frio."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 10 (2d6 + 3) Cortante."
        },
        {
          "name": "Sopro do Ceifador (Recarga 5–6)",
          "save": "DES CD 15",
          "dmg": "8d10",
          "dmgType": "Frio",
          "desc": "Linha 9×1,5 m: TR DES CD 15 ou 44 (8d10) Frio (metade em sucesso; Mortos-Vivos falham automático e sofrem Radiante)."
        },
        {
          "name": "Mudar Forma / Guia de Almas",
          "desc": "Polimorfa em Besta/Humanoide/Morto-Vivo ND ≤8; transporta até 8 criaturas entre planos."
        }
      ],
      "bonusActions": [
        {
          "name": "Manto de Sombras",
          "desc": "Fica Invisível na meia-luz ou escuridão."
        }
      ],
      "lore": "O primeiro dragão a morrer em cada século, renascido como guia de almas para caçar mortos-vivos e conduzir espíritos ao além."
    },
    {
      "id": "cc_arborcyte",
      "source": "CC",
      "priority": 7,
      "name": "Arborcito",
      "en": "Arborcyte",
      "size": "Grande",
      "type": "Planta",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "8",
      "ac": 16,
      "hp": 127,
      "hpFormula": "15d10 + 45",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 21,
        "DES": 12,
        "CON": 16,
        "INT": 5,
        "SAB": 10,
        "CAR": 3
      },
      "saves": {
        "CON": 6
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Concussão",
        "Perfurante"
      ],
      "conditionImmunities": [
        "Surdo"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Cisalhamento",
          "desc": "Cada ataque que causar ≥10 de dano desprende um Tentáculo Animado (CA 14, 10 PV, desl. 3 m)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Vinhas Espinhosas mais um Tentáculo Animado para cada tentáculo gerado por Cisalhamento."
        },
        {
          "name": "Vinha Espinhosa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "3d8+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 18 (3d8 + 5) Perfurante, Agarrado (CD 16), 7 (2d6) Ácido/turno e Tentáculos têm Vantagem contra alvo (máx. 2)."
        },
        {
          "name": "Tentáculo Animado",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "1d8+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 9 (1d8 + 5) Perfurante."
        }
      ],
      "lore": "Alma corrompida de um druida morto num monte de vinhas ácidas e ossos que gera tentáculos animados cada vez que sofre golpes fortes."
    },
    {
      "id": "cc_simhamukha",
      "source": "CC",
      "priority": 7,
      "name": "Dakini, Simhamukha",
      "en": "Simhamukha",
      "size": "Enorme",
      "type": "Celestial",
      "tag": "Dakini",
      "alignment": "Caótico e Bom",
      "cr": "8",
      "ac": 16,
      "hp": 126,
      "hpFormula": "12d12 + 48",
      "initBonus": 2,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 21,
        "DES": 15,
        "CON": 19,
        "INT": 12,
        "SAB": 17,
        "CAR": 19
      },
      "saves": {
        "FOR": 8,
        "CAR": 7
      },
      "skills": {
        "Percepção": 6
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Elétrico",
        "Psíquico"
      ],
      "immunities": [
        "Necrótico",
        "Veneno",
        "Radiante"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 16",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Planar (Planos Superiores)",
        "Montanha"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Destruição Divina (3/Dia)",
          "desc": "Soma +9 (2d8) Radiante a um golpe corpo a corpo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Kartika, ou um Kartika e uma Mordida."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d10+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 16 (2d10 + 5) Perfurante (decapita e mata se reduzir a 0 PV)."
        },
        {
          "name": "Kartika",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "3d8+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 18 (3d8 + 5) Cortante."
        },
        {
          "name": "Varredura de Cajado (Recarga 5–6)",
          "save": "FOR CD 16",
          "dmg": "3d8",
          "dmgType": "Concussão",
          "desc": "Raio 4,5 m: TR FOR CD 16 ou 13 (3d8) Concussão e Caído (metade sem cair)."
        },
        {
          "name": "Encarnação Fantasmagórica (Recarga 6)",
          "save": "CAR CD 15",
          "dmg": "2d10",
          "dmgType": "Psíquico",
          "desc": "Raio 12 m: TR CAR CD 15 ou Amedrontado 1 min (TR fim do turno falha sofre 11 [2d10] Psíquico)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 15, +7 ataque, sem materiais. À vontade: Ajuda, Orientação, Arma Espiritual. 2/dia cada: Confusão, Favor Divino, Onda Trovejante."
        }
      ],
      "lore": "Deusa menor vingativa da iluminação com pele azul-negra e cabeça de leão branco de três olhos que pune severamente malfeitores."
    },
    {
      "id": "cc_neophron",
      "source": "CC",
      "priority": 7,
      "name": "Demônio, Neofron",
      "en": "Neophron",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Demônio, Metamorfo",
      "alignment": "Caótico e Mau",
      "cr": "8",
      "ac": 16,
      "hp": 123,
      "hpFormula": "13d8 + 65",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "fly": 27
      },
      "attrs": {
        "FOR": 19,
        "DES": 16,
        "CON": 20,
        "INT": 8,
        "SAB": 16,
        "CAR": 14
      },
      "saves": {
        "DES": 6,
        "CON": 8,
        "SAB": 6
      },
      "skills": {
        "Sobrevivência": 6
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Elétrico"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 13",
      "languages": "Abissal, Telepatia 36 m",
      "habitats": [
        "Deserto",
        "Planície",
        "Planar (Abismo)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Visão e Olfato Aguçados",
          "desc": "Vantagem em testes de Percepção que dependam da visão ou olfato."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Metamorfo",
          "desc": "Alterna entre forma real (desl. 12 m) e Abutre Gigante Grande (desl. 3 m, voo 27 m)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e duas Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d10+4",
          "dmgType": "Perfurante",
          "save": "DES CD 16",
          "desc": "Acerto: 15 (2d10 + 4) Perfurante; Médio/menor faz TR DES CD 16 ou Engolido (14 [4d6] Ácido/turno; morrer vira Lívido sob seu controle regurgitado; 20+ dano interno: TR CON CD 20 ou regurgita)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "save": "CON CD 16",
          "desc": "Acerto: 11 (2d6 + 4) Cortante; TR CON CD 16 ou Envenenado 1 turno."
        }
      ],
      "lore": "Demônio carniceiro que se transforma em abutre gigante, desloca a mandíbula até a cintura e vomita lívidos das vítimas que engole."
    },
    /* === ENTREGA 31: Creature Codex Revised (Parte 2) === */
    {
      "id": "cc_one_headed_clockwork_dragon",
      "source": "CC",
      "priority": 7,
      "name": "Dragão Mecânico de Uma Cabeça",
      "en": "One-Headed Clockwork Dragon",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "8",
      "ac": 16,
      "hp": 178,
      "hpFormula": "17d10 + 85",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "fly": 15
      },
      "attrs": {
        "FOR": 22,
        "DES": 10,
        "CON": 20,
        "INT": 10,
        "SAB": 10,
        "CAR": 1
      },
      "saves": {
        "FOR": 9,
        "CON": 8
      },
      "skills": {
        "Atletismo": 9,
        "Percepção": 6
      },
      "immunities": [
        "Veneno",
        "Psíquico"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Paralisado",
        "Petrificado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Urbano",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Forma Imutável",
          "desc": "Imune a qualquer magia ou efeito que altere sua forma."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Vinculado (3 Tiaras) / Monstro de Cerco",
          "desc": "Operado por até 3 portadores em 1,5 km (se nenhum ativo, ataca tudo); dobro de dano a objetos e estruturas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Jato de Óleo e faz uma Mordida e dois Punhos."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "2d10+6",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Fogo",
          "desc": "Acerto: 17 (2d10 + 6) Perfurante mais 3 (1d6) Fogo."
        },
        {
          "name": "Punho",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d6+6",
          "dmgType": "Concussão",
          "desc": "Acerto: 13 (2d6 + 6) Concussão."
        },
        {
          "name": "Jato de Óleo / Sopro de Fogo (Recarga 6)",
          "save": "DES CD 16",
          "dmg": "10d6",
          "dmgType": "Fogo",
          "desc": "Jato de Óleo em cone 9 m (TR DES CD 16 ou vulnerável a Fogo 1 turno); Sopro em cone 9 m (TR DES CD 16 ou 35 [10d6] Fogo, metade em sucesso)."
        },
        {
          "name": "Varredura de Cauda",
          "save": "DES CD 17",
          "dmg": "2d8+6",
          "dmgType": "Cortante",
          "desc": "Raio 3 m: TR DES CD 17 ou 15 (2d8 + 6) Cortante (metade em sucesso)."
        }
      ],
      "lore": "Máquina de cerco dracônica pilotada telepaticamente por três engenheiros usando tiaras ligadas que borrifa óleo antes de cuspir chamas."
    },
    /* === ENTREGA 32: Creature Codex Revised (Parte 3) === */
    {
      "id": "cc_hound_of_tindalos",
      "source": "CC",
      "priority": 7,
      "name": "Cão de Tíndalos",
      "en": "Hound of Tindalos",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "8",
      "ac": 17,
      "hp": 93,
      "hpFormula": "11d8 + 44",
      "initBonus": 6,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 22,
        "CON": 18,
        "INT": 14,
        "SAB": 16,
        "CAR": 18
      },
      "saves": {
        "CON": 7,
        "SAB": 6
      },
      "skills": {
        "Acrobacia": 9,
        "Percepção": 6
      },
      "resistances": [
        "Necrótico"
      ],
      "immunities": [
        "Frio",
        "Psíquico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 16",
      "languages": "Dialeto do Vazio",
      "habitats": [
        "Planar (Plano Astral)",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Escorregadio / Bote",
          "desc": "Vantagem para escapar de agarrões; Bote 4,5 m+ derruba (TR FOR CD 16)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras e uma Mordida (pode trocar as 2 Garras por 1 Língua)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "3d6+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 14 (3d6 + 4) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 11 (2d6 + 4) Cortante (Bote 4,5 m+: TR FOR CD 16 ou Caído, Língua bônus)."
        },
        {
          "name": "Língua",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Necrótico",
          "desc": "Acerto: 7 (1d6 + 4) Perf. + 7 (2d6) Necrótico (reduz PV máx. até descanso longo)."
        },
        {
          "name": "Caçador dos Perdidos",
          "desc": "Usa Viagem Planar em si mesmo sem componentes."
        }
      ],
      "bonusActions": [
        {
          "name": "Entrada pelas Quinas",
          "desc": "Teleporta-se de um canto angular para outro visível."
        }
      ],
      "lore": "Caçador implacável do Vazio coberto de icor azul que atravessa ângulos e quinas de paredes para drenar viajantes planares e temporais."
    },
    {
      "id": "cc_gaki",
      "source": "CC",
      "priority": 7,
      "name": "Fantasma Faminto, Gaki",
      "en": "Gaki",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "8",
      "ac": 14,
      "hp": 82,
      "hpFormula": "11d8 + 33",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 7,
        "DES": 18,
        "CON": 17,
        "INT": 10,
        "SAB": 12,
        "CAR": 16
      },
      "saves": {
        "SAB": 4,
        "CAR": 6
      },
      "skills": {
        "Percepção": 4
      },
      "resistances": [
        "Ácido",
        "Fogo",
        "Elétrico",
        "Trovão"
      ],
      "immunities": [
        "Frio",
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Agarrado",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído",
        "Contido"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Os idiomas que conhecia em vida",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil (sofre 5 [1d10] Energia se terminar turno dentro de objeto)."
        },
        {
          "name": "Aura da Fome / Atração Glutona / Frenesi Faminto",
          "desc": "Iniciar em 3 m faz TR CON CD 14 ou 11 (2d10) Necrótico (metade em sucesso); vê-lo exige TR SAB CD 14 ou aproxima-se querendo devorá-lo; Vantagem contra feridos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Mordida."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Ácido",
          "desc": "Acerto: 7 (1d6 + 4) Perfurante mais 7 (2d6) Ácido."
        },
        {
          "name": "Cuspir Ácido",
          "atkType": "Mágico à Distância",
          "atkBonus": 6,
          "range": "9 m",
          "dmg": "6d6",
          "dmgType": "Ácido",
          "desc": "Acerto: 21 (6d6) Ácido."
        }
      ],
      "lore": "Espírito avarento de ventre inchado amaldiçoado a devorar imundície eternamente cuja aura atrofia músculos (variante Jikininki ND 9 cura na Mordida e é imune a armas não mágicas)."
    },
    {
      "id": "cc_blood_giant",
      "source": "CC",
      "priority": 7,
      "name": "Gigante de Sangue",
      "en": "Blood Giant",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "8",
      "ac": 15,
      "hp": 126,
      "hpFormula": "12d12 + 48",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 23,
        "DES": 12,
        "CON": 18,
        "INT": 8,
        "SAB": 16,
        "CAR": 5
      },
      "saves": {
        "DES": 4,
        "CON": 7,
        "SAB": 6
      },
      "skills": {
        "História": 2,
        "Religião": 2,
        "Percepção": 6
      },
      "resistances": [
        "Necrótico"
      ],
      "immunities": [
        "Frio",
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Gigante",
      "habitats": [
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Sentido de Sangue",
          "desc": "Localiza vivos exatos em 18 m e direção geral em 1,5 km."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Lança de Sangue."
        },
        {
          "name": "Lança de Sangue",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "4,5 m",
          "dmg": "3d8+6",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Frio",
          "desc": "Acerto: 19 (3d8 + 6) Perfurante mais 7 (2d6) Frio."
        },
        {
          "name": "Rocha",
          "atkType": "À Distância",
          "atkBonus": 9,
          "range": "18/72 m",
          "dmg": "4d10+6",
          "dmgType": "Concussão",
          "desc": "Acerto: 28 (4d10 + 6) Concussão."
        },
        {
          "name": "Magia de Sangue (Recarga 5–6)",
          "save": "DES/CON CD 15",
          "dmg": "4d12+2d6",
          "dmgType": "Perfurante",
          "desc": "Empalar (15 pés/4,5 m: TR DES CD 15 ou 26 [4d12] Perf. + 7 [2d6] Frio), Afogar (alvo a 9 m TR CON CD 15 ou Incapacitado 1 turno + Envenenado 1 min) ou Vaporizar (esfera 6 m fortemente obscurecida por 1d4 rodadas)."
        }
      ],
      "lore": "Esqueleto colossal envolto em veias de sangue divino congelado juramentado a proteger santuários primordiais pela eternidade."
    },
    {
      "id": "cc_fractal_golem",
      "source": "CC",
      "priority": 7,
      "name": "Golem Fractal",
      "en": "Fractal Golem",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "8",
      "ac": 18,
      "hp": 8,
      "hpFormula": "1d10 + 3",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 12,
        "CON": 16,
        "INT": 6,
        "SAB": 8,
        "CAR": 1
      },
      "skills": {
        "Percepção": 2,
        "Furtividade": 4,
        "Sobrevivência": 5
      },
      "immunities": [
        "Veneno",
        "Psíquico",
        "Concussão/Perfurante/Cortante não mágicos (salvo adamante)"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Paralisado",
        "Petrificado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Entende os idiomas do criador, mas não fala",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Forma Imutável",
          "desc": "Imune a qualquer magia ou efeito que altere sua forma."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Fractalizar",
          "desc": "A 0 PV explode em 1,5 m (TR DES CD 14 ou 4 [1d8] Energia e empurrado 1,5 m) e gera 2 cópias um tamanho menor com mesmas estatísticas (Miúdo não divide)."
        }
      ],
      "actions": [
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "3d6+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 13 (3d6 + 3) Concussão."
        }
      ],
      "lore": "Estátua rastreadora de granito de apenas 8 PV que explode a cada morte dividindo-se em duas cópias menores até chegar a oito golens Miúdos com a mesma força."
    },
    {
      "id": "cc_manastorm_golem",
      "source": "CC",
      "priority": 7,
      "name": "Golem Tempestade de Mana",
      "en": "Manastorm Golem",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "8",
      "ac": 14,
      "hp": 97,
      "hpFormula": "15d8 + 30",
      "initBonus": 2,
      "speed": {
        "walk": 18,
        "fly": 18
      },
      "attrs": {
        "FOR": 6,
        "DES": 14,
        "CON": 14,
        "INT": 16,
        "SAB": 8,
        "CAR": 1
      },
      "immunities": [
        "Ácido",
        "Frio",
        "Fogo",
        "Elétrico",
        "Necrótico",
        "Veneno",
        "Psíquico",
        "Radiante",
        "Trovão"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Paralisado",
        "Petrificado",
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 9",
      "languages": "Entende os idiomas do criador, mas não fala",
      "habitats": [
        "Urbano",
        "Planar (Plano Astral)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Amorfo / Mutabilidade Limitada / Mensagens Místicas",
          "desc": "Passa por 2,5 cm; alteração de forma dura só 1 rodada; sussurra ao mestre a 36 m através de obstáculos finos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Pancadas (acertar ambas em vivo o deixa Atordoado 1 turno)."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d10+3",
          "dmgType": "Energia",
          "desc": "Acerto: 14 (2d10 + 3) Energia."
        },
        {
          "name": "Raio de Energia",
          "atkType": "Mágico à Distância",
          "atkBonus": 6,
          "range": "36/144 m",
          "dmg": "4d10+3",
          "dmgType": "Energia",
          "desc": "Acerto: 25 (4d10 + 3) Energia."
        }
      ],
      "lore": "Constructo inteligente de pura magia prismática imune a quase todo tipo de dano que serve como batedor telepático de arquimagos."
    },
    /* === ENTREGA 33: Creature Codex Revised (Parte 4) === */
    {
      "id": "cc_giant_shark_bowl",
      "source": "CC",
      "priority": 7,
      "name": "Limo Aquário de Tubarão Gigante",
      "en": "Giant Shark Bowl",
      "size": "Enorme",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "8",
      "ac": 6,
      "hp": 172,
      "hpFormula": "15d12 + 75",
      "initBonus": -4,
      "speed": {
        "walk": 6,
        "swim": 6
      },
      "attrs": {
        "FOR": 23,
        "DES": 3,
        "CON": 20,
        "INT": 1,
        "SAB": 10,
        "CAR": 5
      },
      "resistances": [
        "Ácido",
        "Fogo",
        "Cortante"
      ],
      "immunities": [
        "Elétrico"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Exaustão",
        "Amedrontado",
        "Caído"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Frenesi de Sangue / Carga Elétrica / Simbiose",
          "desc": "Vantagem contra feridos; Elétrico o carrega 1 min (+2 [1d4] Elétrico); entrar voluntariamente dá Desv. contra Engolfar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e um Pseudópode."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "3d10+6",
          "dmgType": "Perfurante",
          "desc": "Acerto: 22 (3d10 + 6) Perfurante."
        },
        {
          "name": "Pseudópode",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "3d10+6",
          "dmgType": "Concussão",
          "desc": "Acerto: 22 (3d10 + 6) Concussão."
        },
        {
          "name": "Engolfar",
          "save": "DES CD 16",
          "dmg": "3d10+6",
          "dmgType": "Perfurante",
          "desc": "Entra no espaço de Grandes/menores: TR DES CD 16 ou 22 (3d10 + 6) Perf., Contido sem ar e +22 (3d10 + 6) Perf./turno (FOR CD 15 escapa; puxar de fora sofre 22 [3d10 + 6]; cabem 1 Grande ou 6 Médios)."
        }
      ],
      "lore": "Limo transparente em forma de aquário gigante simbioticamente fundido a um tubarão gigante e decorado com um baú falso para atrair ladrões."
    },
    {
      "id": "cc_ancient_mandriano",
      "source": "CC",
      "priority": 7,
      "name": "Mandriano Ancião",
      "en": "Ancient Mandriano",
      "size": "Enorme",
      "type": "Planta",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "8",
      "ac": 14,
      "hp": 110,
      "hpFormula": "13d12 + 26",
      "initBonus": -1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 21,
        "DES": 8,
        "CON": 15,
        "INT": 12,
        "SAB": 10,
        "CAR": 7
      },
      "skills": {
        "Atletismo": 8,
        "Percepção": 3,
        "Furtividade": 2
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Necrótico"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Percepção passiva 13",
      "languages": "Entende Comum e Silvestre, mas não fala",
      "habitats": [
        "Floresta",
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Monstro de Cerco",
          "desc": "Causa dobro de dano a objetos e estruturas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Golpe Cortante."
        },
        {
          "name": "Golpe Cortante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "4,5 m",
          "dmg": "3d6+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 15 (3d6 + 5) Cortante, Agarrado (CD 16) e Contido (máx. 3 Médios/menores)."
        },
        {
          "name": "Consumir a Centelha",
          "save": "CON CD 16",
          "dmg": "6d6",
          "dmgType": "Necrótico",
          "desc": "Alvo agarrado: TR CON CD 16 ou 21 (6d6) Necrótico (metade em sucesso; reduz PV máx., cura igualmente)."
        },
        {
          "name": "Chamar os Mortos (3/Dia)",
          "desc": "Anima cadáver humanoide em 18 m como Zumbi obediente (máx. 20 ativos)."
        }
      ],
      "lore": "Pastor arbóreo gigantesco capaz de derrubar fortificações e comandar até vinte zumbis simultaneamente."
    },
    {
      "id": "cc_lost_minotaur",
      "source": "CC",
      "priority": 7,
      "name": "Minotauro Perdido",
      "en": "Lost Minotaur",
      "size": "Grande",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "8",
      "ac": 16,
      "hp": 114,
      "hpFormula": "12d10 + 48",
      "initBonus": 0,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 10,
        "CON": 18,
        "INT": 5,
        "SAB": 12,
        "CAR": 8
      },
      "saves": {
        "DES": 3,
        "SAB": 4
      },
      "skills": {
        "Atletismo": 8,
        "Percepção": 4,
        "Sobrevivência": 4
      },
      "vulnerabilities": [
        "Radiante"
      ],
      "resistances": [
        "Necrótico"
      ],
      "immunities": [
        "Frio",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Paralisado",
        "Envenenado",
        "Atordoado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Entende os idiomas que conhecia em vida, mas não fala",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Investida / Sentir Vida",
          "desc": "Investida 3 m+; sente direção de seres vivos a até 1,5 km."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Machado Grande Crepuscular."
        },
        {
          "name": "Machado Grande Crepuscular",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d12+5",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Necrótico",
          "desc": "Acerto: 18 (2d12 + 5) Cortante mais 9 (2d8) Necrótico."
        },
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 14 (2d8 + 5) Perfurante (+13 [3d8] e TR FOR CD 16 ou empurrado 3 m e Caído após Investida 3 m+)."
        }
      ],
      "lore": "Cadáver erguido de um minotauro morto de fome preso num labirinto desabado, movido por ódio implacável contra os vivos."
    },
    {
      "id": "cc_nachzehrer",
      "source": "CC",
      "priority": 7,
      "name": "Nachzehrer",
      "en": "Nachzehrer",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "8",
      "ac": 15,
      "hp": 136,
      "hpFormula": "16d8 + 64",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "burrow": 4.5
      },
      "attrs": {
        "FOR": 20,
        "DES": 12,
        "CON": 18,
        "INT": 10,
        "SAB": 15,
        "CAR": 9
      },
      "skills": {
        "Furtividade": 7
      },
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Os idiomas que conhecia em vida",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Sombra Enfraquecedora",
          "desc": "Não-constructos/mortos-vivos a 1,5 m têm Desvantagem em ataques, testes e TR baseados em FOR."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Punhos e uma Mordida."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d4+5",
          "dmgType": "Perfurante",
          "extraDmg": "3d8 Necrótico",
          "save": "CON CD 16",
          "desc": "Acerto: 7 (1d4 + 5) Perf. + 13 (3d8) Necrótico (reduz PV máx. e cura igualmente); TR CON CD 16 ou Varíola da Tumba (vuln. Necrótico, +1 exaustão irremovível +1/descanso longo salvo CON CD 16, contagiosa a 3 m CD 12; 2 sucessos curam)."
        },
        {
          "name": "Punho",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 12 (2d6 + 5) Concussão."
        }
      ],
      "lore": "Primeiro morto de uma grande peste que se ergue coberto de pústulas contagiosas para caçar e devorar seus próprios familiares vivos."
    },
    {
      "id": "cc_moon_nymph",
      "source": "CC",
      "priority": 7,
      "name": "Ninfa Lunar",
      "en": "Moon Nymph",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "8",
      "ac": 13,
      "hp": 110,
      "hpFormula": "20d8 + 20",
      "initBonus": 3,
      "speed": {
        "walk": 0,
        "fly": 12
      },
      "attrs": {
        "FOR": 5,
        "DES": 17,
        "CON": 12,
        "INT": 13,
        "SAB": 15,
        "CAR": 17
      },
      "skills": {
        "Percepção": 5,
        "Persuasão": 6,
        "Furtividade": 6
      },
      "resistances": [
        "Necrótico",
        "Radiante"
      ],
      "immunities": [
        "Psíquico"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Urbano",
        "Floresta",
        "Planar (Plano Etéreo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Invisibilidade",
          "desc": "Invisível sob luz plena ou escuridão total; visível apenas em meia-luz."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Toques Sedutores ou dois Raios Lunares."
        },
        {
          "name": "Toque Sedutor",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "4d6+3",
          "dmgType": "Psíquico",
          "save": "CAR CD 14",
          "desc": "Acerto: 17 (4d6 + 3) Psíquico; TR CAR CD 14 ou Atordoado 1 turno."
        },
        {
          "name": "Raio Lunar",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "36 m",
          "dmg": "4d8+3",
          "dmgType": "Radiante",
          "desc": "Acerto: 21 (4d8 + 3) Radiante e Cego até fim do próx. turno."
        },
        {
          "name": "Véu de Pesadelos (1/Dia)",
          "save": "SAB CD 14",
          "dmg": "8d8",
          "dmgType": "Psíquico",
          "desc": "Raio 1,5 m: TR SAB CD 14 ou 36 (8d8) Psíquico e Amedrontado (TR SAB CD 10 encerra; 2ª falha Incapacitado 1 rodada e início do próx. turno TR SAB CD 12 ou cai a 0 PV)."
        }
      ],
      "lore": "Entidade etérea que desliza por raios de luar assumindo a forma dos sonhos de cada vítima, mais forte na Lua Cheia (+1 ND, +30 PV, +1 CD) e fraca na Lua Nova."
    },
    {
      "id": "cc_oliphaunt",
      "source": "CC",
      "priority": 7,
      "name": "Olifante",
      "en": "Oliphaunt",
      "size": "Imenso",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "8",
      "ac": 14,
      "hp": 148,
      "hpFormula": "9d20 + 54",
      "initBonus": -1,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 27,
        "DES": 9,
        "CON": 23,
        "INT": 3,
        "SAB": 11,
        "CAR": 6
      },
      "saves": {
        "DES": 2
      },
      "senses": "Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Planície",
        "Deserto",
        "Ártico"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Investida Atropeladora",
          "desc": "Investida 6 m+ com Chifrada derruba (TR FOR CD 16) e libera Pisoteio bônus."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Tromba e faz uma Chifrada ou um Pisoteio."
        },
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "5d8+8",
          "dmgType": "Perfurante",
          "desc": "Acerto: 30 (5d8 + 8) Perfurante (Investida 6 m+: TR FOR CD 16 ou Caído, Pisoteio bônus)."
        },
        {
          "name": "Pisoteio",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "5d10+8",
          "dmgType": "Concussão",
          "desc": "Acerto: 35 (5d10 + 8) Concussão."
        },
        {
          "name": "Tromba",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "4,5 m",
          "dmg": "0",
          "dmgType": "Concussão",
          "desc": "Agarra Grande/menor (CD 17) e Contido (máx. 1)."
        },
        {
          "name": "Varredura de Presas (Recarga 5–6)",
          "save": "DES CD 17",
          "dmg": "10d6",
          "dmgType": "Concussão",
          "desc": "Cubo 6 m: TR DES CD 17 ou 35 (10d6) Concussão (metade em sucesso)."
        }
      ],
      "bonusActions": [
        {
          "name": "Esmagamento de Tromba",
          "save": "CON CD 17",
          "dmg": "2d10",
          "dmgType": "Concussão",
          "desc": "Bate alvo agarrado no chão: TR CON CD 17 ou 11 (2d10) Concussão (metade em sucesso)."
        }
      ],
      "lore": "Paquiderme titânico de nove metros de altura com dois pares de presas usado como fortaleza ambulante ou montaria de gigantes."
    },
    {
      "id": "cc_ring_servant",
      "source": "CC",
      "priority": 7,
      "name": "Servo do Anel",
      "en": "Ring Servant",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Neutro",
      "cr": "8",
      "ac": 15,
      "hp": 123,
      "hpFormula": "13d10 + 52",
      "initBonus": 0,
      "speed": {
        "walk": 0,
        "fly": 18
      },
      "attrs": {
        "FOR": 20,
        "DES": 10,
        "CON": 18,
        "INT": 8,
        "SAB": 13,
        "CAR": 10
      },
      "saves": {
        "FOR": 8,
        "SAB": 4
      },
      "skills": {
        "Atletismo": 8,
        "Percepção": 4
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Elétrico"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Atordoado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Entende o idioma do criador, mas não fala",
      "habitats": [
        "Urbano",
        "Planar (Plano Astral)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Forma Imutável",
          "desc": "Imune a qualquer magia ou efeito que altere sua forma."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pancada."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "3d8+5",
          "dmgType": "Concussão",
          "save": "FOR CD 16",
          "desc": "Acerto: 18 (3d8 + 5) Concussão; TR FOR CD 16 ou Caído."
        },
        {
          "name": "Anel de Destruição (Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "10d8",
          "dmgType": "Energia",
          "desc": "Raio 6 m: TR DES CD 16 ou 45 (10d8) Energia (metade em sucesso)."
        }
      ],
      "lore": "Constructo temporário de três metros feito de placas metálicas e energia pura invocado a partir de dois anéis rúnicos nos punhos."
    },
    /* === ENTREGA 34B: Creature Codex Revised (Parte 5 — Bloco 2/3) === */
    {
      "id": "cc_vampire_priestess",
      "source": "CC",
      "priority": 7,
      "name": "Sacerdotisa Vampira",
      "en": "Vampire Priestess",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "8",
      "ac": 16,
      "hp": 112,
      "hpFormula": "15d8 + 45",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 12,
        "CON": 16,
        "INT": 13,
        "SAB": 20,
        "CAR": 15
      },
      "saves": {
        "DES": 4,
        "SAB": 8,
        "CAR": 5
      },
      "skills": {
        "Religião": 4,
        "Percepção": 8
      },
      "resistances": [
        "Necrótico"
      ],
      "conditionImmunities": [
        "Enfeitiçado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 18",
      "languages": "Os idiomas que conhecia em vida",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Fuga Nebulosa / Regeneração / Fraquezas Vampíricas",
          "desc": "A 0 PV vira névoa (2 h para repouso); cura 15 PV/turno (Radiante/água benta desativa); Proibição, água corrente 20 Ácido, estaca e sol 20 Radiante."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Olhar Enfeitiçante e faz dois ataques (máx. uma Mordida)."
        },
        {
          "name": "Flagelo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Cortante",
          "save": "CON CD 16",
          "desc": "Acerto: 7 (1d8 + 3) Cortante; TR CON CD 16 ou sangramento (+7 [2d6] Cortante/turno até Medicina CD 12 ou cura mágica)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Necrótico",
          "desc": "Alvo voluntário/agarrado/Incapacitado/Contido: 6 (1d6 + 3) Perf. + 7 (2d6) Necrótico (reduz PV máx. e cura igualmente; enterrado ergue Cria Vampírica)."
        },
        {
          "name": "Olhar Enfeitiçante",
          "save": "SAB CD 16",
          "desc": "Humanoide a 9 m: TR SAB CD 16 ou Enfeitiçado, Incapacitado e desl. 0 por 1 min (dano ou ação repete TR)."
        },
        {
          "name": "Conjuração",
          "desc": "Clériga 9º, Sabedoria CD 16, +8 ataque. Truques: Luz, Orientação, Rajada de Veneno, Taumaturgia. 1º (4): Perdição, Comando, Infligir Ferimentos, Proteção Bem/Mal. 2º (3): Cegueira/Surdez, Silêncio, Arma Espiritual. 3º (3): Rogar Maldição, Dissipar Magia, Guardiões Espirituais. 4º (3): Banimento, Movimentação Livre. 5º (1): Praga, Coluna de Chamas."
        }
      ],
      "lore": "Membra vampírica das temidas Irmãs Vermelhas devotas da Deusa do Sangue armada com flagelo farpado e magias clericais."
    },
    {
      "id": "cc_vines_of_nemthyr",
      "source": "CC",
      "priority": 7,
      "name": "Vinhas de Nemthyr",
      "en": "Vines of Nemthyr",
      "size": "Grande",
      "type": "Planta",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "8",
      "ac": 15,
      "hp": 133,
      "hpFormula": "14d10 + 56",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "burrow": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 12,
        "CON": 19,
        "INT": 5,
        "SAB": 13,
        "CAR": 5
      },
      "saves": {
        "FOR": 7,
        "CON": 7
      },
      "skills": {
        "Percepção": 4,
        "Sobrevivência": 4
      },
      "resistances": [
        "Frio",
        "Veneno"
      ],
      "conditionImmunities": [
        "Cego",
        "Surdo",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planície",
        "Pântano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Aparência Falsa",
          "desc": "Imóvel parece vegetação comum."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Pancadas e um Chicote Espinhoso."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 11 (2d6 + 4) Concussão."
        },
        {
          "name": "Chicote Espinhoso",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "4,5 m",
          "dmg": "2d10+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 15 (2d10 + 4) Cortante, Agarrado (CD 15) e Contido (2 chicotes, máx. 1 alvo cada)."
        },
        {
          "name": "Jato de Espinhos (Recarga 6)",
          "save": "CON CD 15",
          "dmg": "10d6",
          "dmgType": "Veneno",
          "desc": "Cone 9 m: TR CON CD 15 ou 35 (10d6) Veneno (metade em sucesso)."
        }
      ],
      "bonusActions": [
        {
          "name": "Dispersão",
          "desc": "Separa-se em vinhas distintas passando por frestas de 7,5 cm (sem atacar) ou reagrupa-se."
        }
      ],
      "lore": "Massa ambulante de cipós, ossos e armaduras quebradas nascida em campos de batalha ensanguentados sempre faminta por nova carnificina."
    },
    /* === ENTREGA 34C (FINAL): Creature Codex Revised (Parte 5 — Bloco 3/3) === */
    {
      "id": "cc_scorpion_assassin",
      "source": "CC",
      "priority": 7,
      "name": "Assassino Escorpião",
      "en": "Scorpion Assassin",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Qualquer Raça",
      "alignment": "Neutro e Mau",
      "cr": "8",
      "ac": 17,
      "hp": 105,
      "hpFormula": "14d8 + 42",
      "initBonus": 5,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 20,
        "CON": 16,
        "INT": 10,
        "SAB": 18,
        "CAR": 16
      },
      "saves": {
        "DES": 8,
        "SAB": 7
      },
      "skills": {
        "Enganação": 6,
        "Percepção": 7,
        "Furtividade": 8
      },
      "resistances": [
        "Frio",
        "Necrótico"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Cego",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 3 m; Percepção passiva 17",
      "languages": "Dois idiomas quaisquer",
      "habitats": [
        "Deserto",
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Evasão",
          "desc": "Em TR de DES para metade do dano, sofre 0 em sucesso e metade em falha."
        },
        {
          "name": "Assassinar / Ataque Furtivo",
          "desc": "Vant. contra quem não agiu e crítico automático em surpresos; +17 (5d6) Furtivo 1×/turno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Estilete Escorpião."
        },
        {
          "name": "Estilete Escorpião",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d4+5",
          "dmgType": "Perfurante",
          "extraDmg": "7d6 Veneno",
          "save": "CON CD 14",
          "desc": "Acerto: 7 (1d4 + 5) Perf. + TR CON CD 14 ou 24 (7d6) Veneno e Envenenado 1 min (metade sem envenenar)."
        },
        {
          "name": "Conjuração",
          "desc": "Clérigo 5º, Sabedoria CD 15, +7 ataque. Truques: Orientação, Luz, Consertar, Taumaturgia. 1º (4): Perdição, Comando, Infligir Ferimentos, Escudo da Fé. 2º (3): Cegueira/Surdez, Imobilizar Pessoa, Silêncio. 3º (2): Rogar Maldição, Fundir-se às Pedras."
        }
      ],
      "reactions": [
        {
          "name": "Esquiva Sobrenatural",
          "desc": "Reduz à metade o dano de um ataque visível contra si."
        }
      ],
      "lore": "Sobrevivente sem calor nem emoção dos cultos da morte do escorpião que mescla venenos fulminantes, ataques furtivos e magia divina."
    },
    {
      "id": "cc_voidwracked_mage",
      "source": "CC",
      "priority": 7,
      "name": "Mago Devastado pelo Vazio",
      "en": "Voidwracked Mage",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Qualquer Raça",
      "alignment": "Caótico e Mau",
      "cr": "8",
      "ac": 15,
      "hp": 71,
      "hpFormula": "11d8 + 22",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 14,
        "INT": 20,
        "SAB": 8,
        "CAR": 11
      },
      "saves": {
        "INT": 8,
        "SAB": 2
      },
      "skills": {
        "Arcanismo": 8,
        "História": 8
      },
      "resistances": [
        "Frio",
        "Necrótico"
      ],
      "senses": "Percepção passiva 9",
      "languages": "Dialeto do Vazio mais quatro idiomas",
      "habitats": [
        "Deserto",
        "Subterrâneo",
        "Planar (Plano Astral)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Insano",
          "desc": "Vantagem em salvaguardas contra Enfeitiçado ou Amedrontado."
        },
        {
          "name": "Horizonte de Eventos / Colapso do Horizonte",
          "desc": "Presos no vazio não respiram nem falam e sofrem 14 (4d6) Necr. + 9 (2d8) Frio/turno (resgate com corda/vara Atletismo CD 15); 1 min após 0 PV o portal colapsa perdendo presos até Desejo/Ressurreição Verdadeira."
        }
      ],
      "actions": [
        {
          "name": "Toque do Vazio",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "4d6",
          "dmgType": "Necrótico",
          "desc": "Acerto: 14 (4d6) Necrótico."
        },
        {
          "name": "Acreção (Recarga 5–6)",
          "save": "FOR CD 15",
          "dmg": "8d6",
          "dmgType": "Energia",
          "desc": "Cone 6 m: TR FOR CD 15 ou 28 (8d6) Energia e puxado ao Horizonte de Eventos (sucesso: metade e Caído)."
        },
        {
          "name": "Conjuração",
          "desc": "Mago 9º, Inteligência CD 16, +8 ataque. Truques: Toque Arrepiante, Mãos Mágicas, Prestidigitação, Raio de Gelo. 1º (4): Leque Cromático, Vitalidade Falsa, Mísseis Mágicos, Escudo Arcano. 2º (3): Escuridão, Passo Nebuloso, Raio Ardente. 3º (3): Contramágica, Dissipar Magia, Bola de Fogo. 4º (3): Tentáculos Negros, Malogro. 5º (1): Cone de Frio."
        }
      ],
      "lore": "Conjurador fundido acidentalmente a um portal gravitacional do Vazio que suga vítimas para um horizonte de eventos mortal."
    },
    {
      "id": "cc_thief_lord",
      "source": "CC",
      "priority": 7,
      "name": "Senhor dos Ladrões",
      "en": "Thief Lord",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Qualquer Raça",
      "alignment": "Leal e Mau",
      "cr": "8",
      "ac": 17,
      "hp": 66,
      "hpFormula": "12d8 + 12",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 18,
        "CON": 12,
        "INT": 14,
        "SAB": 14,
        "CAR": 16
      },
      "saves": {
        "DES": 7,
        "INT": 5
      },
      "skills": {
        "Acrobacia": 7,
        "Enganação": 9,
        "Investigação": 5,
        "Percepção": 5,
        "Persuasão": 6,
        "Furtividade": 10
      },
      "resistances": [
        "Veneno"
      ],
      "senses": "Percepção passiva 15",
      "languages": "Gíria de Ladrão mais dois idiomas quaisquer",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Evasão",
          "desc": "Em TR de DES para metade do dano, sofre 0 em sucesso e metade em falha."
        },
        {
          "name": "Ataque Furtivo",
          "desc": "+14 (4d6) de dano extra 1×/turno com Vantagem ou aliado a 1,5 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Florete."
        },
        {
          "name": "Florete",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "7d6 Veneno",
          "save": "CON CD 15",
          "desc": "Acerto: 8 (1d8 + 4) Perf. + TR CON CD 15 ou 24 (7d6) Veneno (metade em sucesso)."
        },
        {
          "name": "Besta de Mão",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "9/36 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 7 (1d6 + 4) Perfurante."
        }
      ],
      "bonusActions": [
        {
          "name": "Ação Ardilosa",
          "desc": "Realiza Correr, Desengajar ou Esconder-se."
        }
      ],
      "reactions": [
        {
          "name": "Protejam-me!",
          "desc": "Desliza atrás de aliado a 1,5 m, redirecionando o ataque para o aliado."
        }
      ],
      "lore": "Chefe carismático e paranoico de guildas criminosas resistente a venenos que usa capangas como escudo humano."
    },
    {
      "id": "cc_ziphius",
      "source": "CC",
      "priority": 7,
      "name": "Zífio",
      "en": "Ziphius",
      "size": "Imenso",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro",
      "cr": "8",
      "ac": 16,
      "hp": 148,
      "hpFormula": "11d20 + 33",
      "initBonus": 1,
      "speed": {
        "walk": 3,
        "swim": 18
      },
      "attrs": {
        "FOR": 19,
        "DES": 13,
        "CON": 16,
        "INT": 9,
        "SAB": 13,
        "CAR": 4
      },
      "saves": {
        "FOR": 7
      },
      "skills": {
        "Percepção": 4
      },
      "resistances": [
        "Frio"
      ],
      "conditionImmunities": [
        "Caído"
      ],
      "senses": "Percepção às Cegas 36 m; Percepção passiva 14",
      "languages": "Aquan, Telepatia 36 m",
      "habitats": [
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Investida / Monstro de Cerco / Respiração Aquática",
          "desc": "Investida 6 m+ com Barbatana soma +27 (5d10); 2× dano a estruturas; respira só submerso."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um Bico e uma Garra."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "3d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 14 (3d6 + 4) Cortante."
        },
        {
          "name": "Bico",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "save": "FOR CD 15",
          "desc": "Acerto: 13 (2d8 + 4) Perf.; Grande/menor TR FOR CD 15 ou engolido (Cego, Contido, 14 [4d6] Ácido/turno, máx. 1; ≥20 dano interno TR CON CD 13 regurgita)."
        },
        {
          "name": "Barbatana Dorsal",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "3d10+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 20 (3d10 + 4) Cortante (+27 [5d10] Cortante após Investida 6 m+)."
        }
      ],
      "bonusActions": [
        {
          "name": "Previsão Telepática",
          "save": "SAB CD 15",
          "desc": "Início do turno, alvo a 36 m: TR SAB CD 15 ou lê pensamentos 1 turno (escolhe Vant. contra alvo ou Desv. do alvo contra si)."
        }
      ],
      "lore": "Baleia-demônio colossal de rosto corujino capaz de partir fragatas ao meio que marinheiros subornam lançando gado ao mar."
    }
  ];

  monApi.registerMonsters(ND_8_MONSTROS);
})(typeof window !== "undefined" ? window : globalThis);
