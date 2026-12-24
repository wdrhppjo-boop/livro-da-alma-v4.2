/* ============================================================================
   LIVRO DA ALMA v5.0 — BESTIÁRIO OFICIAL: ND 7
   Arquivo: data/monstros/nd-7.js
   [PARCIAL — AGUARDANDO PRÓXIMAS ENTREGAS E RODAPÉ FINAL]
   ============================================================================ */

(function (global) {
  "use strict";

  const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO;
  if (!monApi) return;

  const ND_7_MONSTROS = [
    /* === ENTREGA 01: Monster Manual 2024 (Partes 1 e 2) === */
    {
      "id": "mm24_young_black_dragon",
      "source": "MM2024",
      "priority": 1,
      "name": "Dragão Negro Jovem",
      "en": "Young Black Dragon",
      "size": "Grande",
      "type": "Dragão",
      "tag": "Cromático",
      "alignment": "Caótico e Mau",
      "cr": "7",
      "ac": 18,
      "hp": 127,
      "hpFormula": "15d10 + 45",
      "initBonus": 5,
      "speed": {
        "walk": 12,
        "fly": 24,
        "swim": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 14,
        "CON": 17,
        "INT": 12,
        "SAB": 11,
        "CAR": 15
      },
      "saves": {
        "DES": 5,
        "SAB": 3
      },
      "skills": {
        "Percepção": 6,
        "Furtividade": 5
      },
      "immunities": [
        "Ácido"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 36 m; Percepção passiva 16",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Relíquias",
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
          "dmg": "2d4+4",
          "dmgType": "Cortante",
          "extraDmg": "1d6 Ácido",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 9 (2d4 + 4) Cortante mais 3 (1d6) Ácido."
        },
        {
          "name": "Sopro Ácido (Recarga 5–6)",
          "save": "DES CD 14",
          "dmg": "14d6",
          "dmgType": "Ácido",
          "desc": "TR DES CD 14, linha de 9 m por 1,5 m. Falha: 49 (14d6) Ácido (metade em sucesso)."
        }
      ],
      "lore": "Dragões negros jovens que reivindicam ruínas lúgubres e escravizam servos aterrorizados."
    },
    {
      "id": "mm24_young_copper_dragon",
      "source": "MM2024",
      "priority": 1,
      "name": "Dragão de Cobre Jovem",
      "en": "Young Copper Dragon",
      "size": "Grande",
      "type": "Dragão",
      "tag": "Metálico",
      "alignment": "Caótico e Bom",
      "cr": "7",
      "ac": 17,
      "hp": 119,
      "hpFormula": "14d10 + 42",
      "initBonus": 4,
      "speed": {
        "walk": 12,
        "climb": 12,
        "fly": 24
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
        "Ácido"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 36 m; Percepção passiva 17",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Colina"
      ],
      "treasure": "Arcana",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Dilacerar. Pode substituir um deles por Sopro da Lentidão."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d10+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 15 (2d10 + 4) Cortante."
        },
        {
          "name": "Sopro Ácido (Recarga 5–6)",
          "save": "DES CD 14",
          "dmg": "9d8",
          "dmgType": "Ácido",
          "desc": "TR DES CD 14, linha de 12 m por 1,5 m. Falha: 40 (9d8) Ácido (metade em sucesso)."
        },
        {
          "name": "Sopro da Lentidão",
          "save": "CON CD 14",
          "desc": "TR CON CD 14, cone de 9 m. Falha: sem Reações, deslocamento pela metade e apenas ação OU ação bônus até o fim do próximo turno dele."
        }
      ],
      "lore": "Dragões espirituosos apaixonados por arte e comunidade que colecionam presentes com valor afetivo."
    },
    {
      "id": "mm24_bandit_deceiver",
      "source": "MM2024",
      "priority": 1,
      "name": "Enganador Bandido",
      "en": "Bandit Deceiver",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro",
      "cr": "7",
      "ac": 16,
      "acNote": "Armadura Arcana",
      "hp": 130,
      "hpFormula": "20d8 + 40",
      "initBonus": 6,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 16,
        "CON": 14,
        "INT": 17,
        "SAB": 12,
        "CAR": 16
      },
      "saves": {
        "DES": 6,
        "INT": 6
      },
      "skills": {
        "Acrobacia": 6,
        "Percepção": 4,
        "Furtividade": 9
      },
      "gear": "Adagas (6), Varinha",
      "senses": "Percepção passiva 14",
      "languages": "Comum, Gíria de Ladrões",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Qualquer",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Realiza três ataques de Adaga."
        },
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 6,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "2d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Veneno",
          "desc": "Ataque Corpo a Corpo ou à Distância: +6, alcance 1,5 m ou distância 6/18 m. Acerto: 8 (2d4 + 3) Perfurante mais 10 (3d6) Veneno."
        },
        {
          "name": "Clarão Cegante (Recarga 4–6)",
          "save": "CON CD 14",
          "dmg": "3d6+3",
          "dmgType": "Radiante",
          "desc": "TR CON CD 14, esfera de 3 m de raio a até 36 m. Falha: 13 (3d6 + 3) Radiante e Cego até o início do próximo turno do bandido. Sucesso: apenas metade do dano."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência (CD 14). À vontade: Disfarçar-se, Mãos Mágicas, Ilusão Menor. 1/dia cada: Imobilizar Pessoa (4º círculo), Armadura Arcana (incluída na CA), Imagem Maior."
        }
      ],
      "lore": "Criminosos arcanos que usam ilusões e distrações chamativas para encobrir golpes e fugas."
    },
    {
      "id": "mm24_centaur_warden",
      "source": "MM2024",
      "priority": 1,
      "name": "Guardião Centauro",
      "en": "Centaur Warden",
      "size": "Grande",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "7",
      "ac": 16,
      "hp": 105,
      "hpFormula": "14d10 + 28",
      "initBonus": 2,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 14,
        "INT": 9,
        "SAB": 18,
        "CAR": 11
      },
      "saves": {
        "CON": 5,
        "SAB": 7
      },
      "skills": {
        "Atletismo": 7,
        "Natureza": 5,
        "Percepção": 7
      },
      "senses": "Percepção passiva 17",
      "languages": "Druídico, Élfico, Silvestre",
      "habitats": [
        "Floresta",
        "Pradaria",
        "Planos (Agrestia das Fadas)"
      ],
      "treasure": "Armamentos, Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Cajado da Floresta ou Raio Solar em qualquer combinação."
        },
        {
          "name": "Cajado da Floresta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "extraDmg": "4d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 13 (2d8 + 4) Concussão mais 14 (4d6) Veneno."
        },
        {
          "name": "Raio Solar",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "27 m",
          "dmg": "3d6+4",
          "dmgType": "Radiante",
          "desc": "Ataque à Distância: +7, alcance 27 m. Acerto: 14 (3d6 + 4) Radiante, e o alvo fica Cego até o início do próximo turno do centauro."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria (CD 15). À vontade: Druidismo, Falar com Animais."
        }
      ],
      "bonusActions": [
        {
          "name": "Trilha Enredante (Recarga 5–6)",
          "save": "FOR CD 15",
          "dmg": "2d6+4",
          "dmgType": "Concussão",
          "desc": "Move-se até seu deslocamento sem provocar ataques de oportunidade. Cada criatura a até 1,5 m durante o movimento faz TR FOR CD 15 (1 vez): 11 (2d6 + 4) Concussão e fica Contida até o fim do próximo turno dela."
        }
      ],
      "lore": "Líderes druídicos entre os centauros que protegem santuários naturais e intermediam acordos com invasores."
    },
    {
      "id": "mm24_violet_fungus_necrohulk",
      "source": "MM2024",
      "priority": 1,
      "name": "Necromassa de Fungo Violeta",
      "en": "Violet Fungus Necrohulk",
      "size": "Grande",
      "type": "Planta",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "7",
      "ac": 17,
      "hp": 123,
      "hpFormula": "13d10 + 52",
      "initBonus": 4,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 12,
        "CON": 18,
        "INT": 7,
        "SAB": 14,
        "CAR": 10
      },
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pancada Apodrecedora."
        },
        {
          "name": "Pancada Apodrecedora",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "1d10+4",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Necrótico",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 9 (1d10 + 4) Concussão mais 7 (2d6) Necrótico."
        },
        {
          "name": "Bomba de Esporos (Recarga 5–6)",
          "save": "CON CD 15",
          "dmg": "8d6",
          "dmgType": "Necrótico",
          "desc": "TR CON CD 15, esfera de 6 m de raio a até 18 m. Falha: 28 (8d6) Necrótico e fica Envenenado até o início do próximo turno da necromassa (sem poder recuperar PV). Sucesso: apenas metade do dano."
        }
      ],
      "bonusActions": [
        {
          "name": "Absorver Corpo",
          "save": "FOR CD 15",
          "desc": "TR FOR CD 15, criatura Média ou Pequena visível a até 1,5 m (máx. 1 enxertada). Falha: puxada e enxertada no corpo (Contida, Desvantagem em TR CON, move junto; se morrer enxertada, corpo é destruído e necromassa recupera 10 PV). Soltar exige ação de Atletismo CD 15."
        }
      ],
      "lore": "Colônia de fungos violetas que infesta e anima um monte de cadáveres para espalhar esporos."
    },
    {
      "id": "mm24_tree_blight",
      "source": "MM2024",
      "priority": 1,
      "name": "Árvore Corrupta",
      "en": "Tree Blight",
      "size": "Enorme",
      "type": "Planta",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "7",
      "ac": 15,
      "hp": 115,
      "hpFormula": "10d12 + 50",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 23,
        "DES": 10,
        "CON": 20,
        "INT": 6,
        "SAB": 10,
        "CAR": 3
      },
      "conditionImmunities": [
        "Surdo"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 10",
      "languages": "Entende Comum e Druídico, mas não fala",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Galho e usa Raiz Agarradora."
        },
        {
          "name": "Galho",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "4,5 m",
          "dmg": "3d6+6",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +9, alcance 4,5 m. Acerto: 16 (3d6 + 6) Concussão."
        },
        {
          "name": "Raiz Agarradora",
          "save": "FOR CD 17",
          "desc": "TR FOR CD 17, criatura Grande ou menor visível a até 4,5 m. Falha: puxada até 3 m em direção à árvore e Agarrada (CD 16 para escapar) por uma de seis raízes, sofrendo 13 (2d6 + 6) Concussão no início de cada turno dela."
        }
      ],
      "bonusActions": [
        {
          "name": "Triturar",
          "save": "DES CD 17",
          "dmg": "3d8+6",
          "dmgType": "Perfurante",
          "desc": "TR DES CD 17, uma criatura Agarrada pela árvore. Falha: 19 (3d8 + 6) Perfurante (metade em sucesso)."
        }
      ],
      "lore": "Árvores mortas e retorcidas cheias de sede de sangue que arrastam vítimas com raízes."
    },
    /* === ENTREGA 02: Monster Manual 2024 (Partes 3 e 4) === */
    {
      "id": "mm24_mind_flayer",
      "source": "MM 2024",
      "priority": 1,
      "name": "Devorador de Mentes",
      "en": "Mind Flayer",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "7",
      "ac": 15,
      "acNote": "Peitoral",
      "hp": 99,
      "hpFormula": "18d8 + 18",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "fly": 4.5,
        "hover": true
      },
      "attrs": {
        "FOR": 11,
        "DES": 12,
        "CON": 12,
        "INT": 19,
        "SAB": 17,
        "CAR": 17
      },
      "saves": {
        "DES": 4,
        "INT": 7,
        "SAB": 6,
        "CAR": 6
      },
      "skills": {
        "Arcanismo": 7,
        "Intuição": 6,
        "Percepção": 6,
        "Furtividade": 4
      },
      "resistances": [
        "Psíquico"
      ],
      "gear": [
        "Peitoral"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 16",
      "languages": "Dialeto Obscuro, Subcomum; telepatia 36 m",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Arcana",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Tentáculos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "4d8+4",
          "dmgType": "Psíquico",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 22 (4d8 + 4) Psíquico; se Médio ou menor, fica Agarrado (CD 14 para escapar) por todos os tentáculos e Atordoado até escapar."
        },
        {
          "name": "Extrair Cérebro",
          "save": "CON CD 15",
          "dmg": "10d10",
          "dmgType": "Perfurante",
          "desc": "TR CON CD 15, criatura Agarrada pelos Tentáculos. Falha: 55 (10d10) Perfurante (metade em sucesso). Se reduzir a 0 PV, mata o alvo e devora seu cérebro."
        },
        {
          "name": "Rajada Mental (Recarga 5–6)",
          "save": "INT CD 15",
          "dmg": "6d8+4",
          "dmgType": "Psíquico",
          "desc": "TR INT CD 15, cone de 18 m. Falha: 31 (6d8 + 4) Psíquico e Atordoado até o fim do próximo turno do devorador de mentes. Sucesso: apenas metade do dano."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência (CD 15), sem componentes. À vontade: Detectar Pensamentos. 1/dia cada: Dominar Monstro, Viagem Planar (apenas pessoal)."
        }
      ],
      "lore": "Tiranos psiônicos ilitides do Subterrâneo que escravizam povos inteiros e se alimentam de cérebros."
    },
    {
      "id": "mm24_grick_ancient",
      "source": "MM 2024",
      "priority": 1,
      "name": "Grick Ancião",
      "en": "Grick Ancient",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "7",
      "ac": 18,
      "hp": 135,
      "hpFormula": "18d10 + 36",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 16,
        "CON": 15,
        "INT": 4,
        "SAB": 14,
        "CAR": 9
      },
      "skills": {
        "Furtividade": 6
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Subterrâneo"
      ],
      "treasure": "Qualquer",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Bico, um de Pancada e um de Tentáculos."
        },
        {
          "name": "Bico",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "4d8+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 22 (4d8 + 4) Perfurante."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "1d6+4",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 7 (1d6 + 4) Concussão; se Grande ou menor, fica Caído."
        },
        {
          "name": "Tentáculos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d10+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 15 (2d10 + 4) Cortante; se Grande ou menor, fica Agarrado (CD 14 para escapar) por todos os quatro tentáculos."
        }
      ],
      "lore": "Gricks centenários de proporções monstruosas que caçam ativamente e devoram até gricks menores."
    },
    {
      "id": "mm24_oni",
      "source": "MM 2024",
      "priority": 1,
      "name": "Oni",
      "en": "Oni",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "7",
      "ac": 17,
      "hp": 119,
      "hpFormula": "14d10 + 42",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "fly": 9,
        "hover": true
      },
      "attrs": {
        "FOR": 19,
        "DES": 11,
        "CON": 16,
        "INT": 14,
        "SAB": 12,
        "CAR": 15
      },
      "saves": {
        "DES": 3,
        "CON": 6,
        "SAB": 4,
        "CAR": 5
      },
      "skills": {
        "Arcanismo": 5,
        "Enganação": 8,
        "Percepção": 4
      },
      "resistances": [
        "Frio"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Gigante",
      "habitats": [
        "Floresta",
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Regeneração",
          "desc": "Recupera 10 PV no início de cada turno se tiver pelo menos 1 PV."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garra ou Raio de Pesadelo. Pode substituir um ataque por Conjuração."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "1d12+4",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Necrótico",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 10 (1d12 + 4) Cortante mais 9 (2d8) Necrótico."
        },
        {
          "name": "Raio de Pesadelo",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "18 m",
          "dmg": "2d6+2",
          "dmgType": "Psíquico",
          "desc": "Ataque à Distância: +5, alcance 18 m. Acerto: 9 (2d6 + 2) Psíquico, e o alvo fica Amedrontado até o início do próximo turno do oni."
        },
        {
          "name": "Mudar de Forma",
          "desc": "Transforma-se em Humanoide Pequeno ou Médio, Gigante Grande, ou retorna à forma verdadeira."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 13), sem componentes materiais. 1/dia cada: Enfeitiçar Pessoa (2º círculo), Escuridão, Forma Gasosa, Sono."
        }
      ],
      "bonusActions": [
        {
          "name": "Invisibilidade",
          "desc": "Lança Invisibilidade em si mesmo sem componentes usando Carisma."
        }
      ],
      "lore": "Entidades dissimuladas e regenerativas que se infiltram em vilas disfarçadas ou invisíveis para testar e atormentar mortais."
    },
    {
      "id": "mm24_primeval_owlbear",
      "source": "MM 2024",
      "priority": 1,
      "name": "Urso-Coruja Primevo",
      "en": "Primeval Owlbear",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "7",
      "ac": 16,
      "hp": 126,
      "hpFormula": "12d12 + 48",
      "initBonus": 5,
      "speed": {
        "walk": 12,
        "climb": 12,
        "fly": 1.5
      },
      "attrs": {
        "FOR": 22,
        "DES": 14,
        "CON": 19,
        "INT": 8,
        "SAB": 15,
        "CAR": 7
      },
      "saves": {
        "CON": 7,
        "SAB": 5
      },
      "skills": {
        "Percepção": 8
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 18",
      "languages": "Nenhum",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Devastar."
        },
        {
          "name": "Devastar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d8+6",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 15 (2d8 + 6) Cortante. Se Enorme ou menor e o urso-coruja se moveu 6 m ou mais em linha reta imediatamente antes, sofre 9 (2d8) Cortante extra e fica Caído."
        },
        {
          "name": "Guincho (Recarga 5–6)",
          "save": "CON CD 15",
          "dmg": "6d8",
          "dmgType": "Trovejante",
          "desc": "TR CON CD 15, emanação de 9 m. Falha: 27 (6d8) Trovejante e fica Incapacitado até o fim do próximo turno dele. Sucesso: apenas metade do dano."
        }
      ],
      "lore": "Espécimes gigantescos de florestas ancestrais e da Agrestia das Fadas capazes de emitir guinchos trovejantes."
    },
    /* === ENTREGA 03: Monster Manual 2024 (Parte 5 + Parte 6 Monstros R-Z) === */
    {
      "id": "mm24_yuan_ti_abomination",
      "source": "MM 2024",
      "priority": 1,
      "name": "Abominação Yuan-Ti",
      "en": "Yuan-ti Abomination",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "7",
      "ac": 15,
      "hp": 127,
      "hpFormula": "15d10 + 45",
      "initBonus": 6,
      "speed": {
        "walk": 12,
        "climb": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 16,
        "CON": 17,
        "INT": 17,
        "SAB": 18,
        "CAR": 15
      },
      "skills": {
        "Percepção": 7,
        "Furtividade": 6
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 17",
      "languages": "Abissal, Comum, Dracônico",
      "habitats": [
        "Deserto",
        "Floresta",
        "Pântano",
        "Urbano"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Mordida e pode usar Conjuração para lançar Sugestão, se disponível."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 11 (2d6 + 4) Perfurante mais 10 (3d6) Veneno."
        },
        {
          "name": "Constrição",
          "save": "FOR CD 15",
          "dmg": "7d6+4",
          "dmgType": "Concussão",
          "desc": "TR FOR CD 15, criatura Grande ou menor a até 1,5 m. Falha: 28 (7d6 + 4) Concussão, Agarrada (CD 14 para escapar) e Contida até escapar. Sucesso: apenas metade do dano."
        },
        {
          "name": "Borrifada Venenosa (Recarga 5–6)",
          "save": "CON CD 14",
          "dmg": "6d6",
          "dmgType": "Veneno",
          "desc": "TR CON CD 14, cone de 9 m. Falha: 21 (6d6) Veneno, Envenenado e Cego até o fim do próximo turno da abominação. Sucesso: apenas metade do dano."
        },
        {
          "name": "Conjuração (Apenas Forma Yuan-Ti)",
          "desc": "Sabedoria (CD 15), sem componentes materiais. À vontade: Amizade Animal (apenas serpentes). 3/dia: Sugestão."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar de Forma",
          "desc": "Transforma-se em serpente Grande ou retorna à forma verdadeira."
        }
      ],
      "lore": "Mestres frios e calculistas das células yuan-ti, quase totalmente transformados em serpentes gigantes erguidas."
    },
    {
      "id": "mm24_stone_giant",
      "source": "MM 2024",
      "priority": 1,
      "name": "Gigante da Pedra",
      "en": "Stone Giant",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "",
      "alignment": "Neutro",
      "cr": "7",
      "ac": 17,
      "hp": 126,
      "hpFormula": "11d12 + 55",
      "initBonus": 5,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 23,
        "DES": 15,
        "CON": 20,
        "INT": 10,
        "SAB": 12,
        "CAR": 9
      },
      "saves": {
        "DES": 5,
        "CON": 8,
        "SAB": 4
      },
      "skills": {
        "Atletismo": 12,
        "Percepção": 4,
        "Furtividade": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Gigante",
      "habitats": [
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Clava de Pedra ou Pedregulho em qualquer combinação."
        },
        {
          "name": "Clava de Pedra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "4,5 m",
          "dmg": "3d10+6",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +9, alcance 4,5 m. Acerto: 22 (3d10 + 6) Concussão."
        },
        {
          "name": "Pedregulho",
          "atkType": "À Distância",
          "atkBonus": 9,
          "range": "18/72 m",
          "dmg": "2d8+6",
          "dmgType": "Concussão",
          "desc": "Ataque à Distância: +9, alcance 18/72 m. Acerto: 15 (2d8 + 6) Concussão; se Grande ou menor, fica Caído."
        }
      ],
      "reactions": [
        {
          "name": "Desviar Projétil (Recarga 5–6)",
          "save": "DES CD 17",
          "dmg": "1d10+6",
          "dmgType": "Energia",
          "desc": "Gatilho: atingido por ataque à distância com dano Concussão, Perfurante ou Cortante. Reduz o dano em 11 (1d10 + 6); se zerar, redireciona energia contra criatura visível a até 18 m (TR DES CD 17 ou sofre 11 [1d10 + 6] Energia)."
        }
      ],
      "lore": "Contemplativos gigantes de pele rochosa das montanhas e do Subterrâneo que esculpem maravilhas na pedra."
    },
    {
      "id": "mm24_shield_guardian",
      "source": "MM 2024",
      "priority": 1,
      "name": "Guardião Escudo",
      "en": "Shield Guardian",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "7",
      "ac": 17,
      "hp": 142,
      "hpFormula": "15d10 + 60",
      "initBonus": -1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 8,
        "CON": 18,
        "INT": 7,
        "SAB": 10,
        "CAR": 3
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Paralisado",
        "Petrificado",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Entende comandos em qualquer idioma, mas não fala",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Vinculado",
          "desc": "Ligado a um amuleto de comando no mesmo plano; o portador pode chamá-lo telepaticamente e, a até 18 m, metade de todo dano sofrido pelo portador (arredondado para cima) é transferida ao guardião."
        },
        {
          "name": "Regeneração",
          "desc": "Recupera 10 PV no início de cada turno se tiver pelo menos 1 PV."
        },
        {
          "name": "Armazenar Magia",
          "desc": "O portador do amuleto pode armazenar 1 magia de até 4º círculo no guardião; o guardião pode lançá-la sem componentes usando o atributo do conjurador original."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Punho."
        },
        {
          "name": "Punho",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d6+4",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Energia",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 11 (2d6 + 4) Concussão mais 7 (2d6) Energia."
        }
      ],
      "reactions": [
        {
          "name": "Proteção",
          "desc": "Gatilho: o portador do amuleto é atingido por uma jogada de ataque a até 1,5 m. O portador recebe +5 na CA (inclusive contra o ataque gatilho) até o início do próximo turno do guardião."
        }
      ],
      "lore": "Autômatos guarda-costas controlados por amuleto que absorvem o dano destinado ao seu mestre."
    },
    {
      "id": "mm24_graveyard_revenant",
      "source": "MM 2024",
      "priority": 1,
      "name": "Revenante de Cemitério",
      "en": "Graveyard Revenant",
      "size": "Enorme",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro",
      "cr": "7",
      "ac": 14,
      "hp": 161,
      "hpFormula": "14d12 + 70",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 14,
        "CON": 20,
        "INT": 13,
        "SAB": 16,
        "CAR": 18
      },
      "saves": {
        "FOR": 8,
        "CON": 8,
        "SAB": 6,
        "CAR": 7
      },
      "resistances": [
        "Necrótico",
        "Psíquico"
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
        "Atordoado",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 13",
      "languages": "Comum mais dois outros idiomas",
      "habitats": [
        "Floresta",
        "Pântano",
        "Urbano"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Restauração Morta-Viva",
          "desc": "Se morrer, revive 24 horas depois animando outro grupo de cadáveres no mesmo plano com todos os PV, salvo se Dissipar o Bem e o Mal for lançado sobre seus restos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Sufocar."
        },
        {
          "name": "Sufocar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "1d10+5",
          "dmgType": "Concussão",
          "extraDmg": "3d6 Necrótico",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 10 (1d10 + 5) Concussão mais 10 (3d6) Necrótico; se Grande ou menor, fica Agarrado (CD 15 para escapar; máx. 2 alvos) e sufocando até escapar."
        },
        {
          "name": "Olhar Assombroso (Recarga 5–6)",
          "save": "SAB CD 15",
          "desc": "TR SAB CD 15, emanação de 9 m. Falha: Paralisado (repete TR ao fim de cada turno; encerra em 1 min)."
        }
      ],
      "lore": "Massas grotescas formadas por dezenas de cadáveres que se vingam de responsáveis por massacres e tragédias coletivas."
    },
    {
      "id": "mm24_blue_slaad",
      "source": "MM 2024",
      "priority": 1,
      "name": "Slaad Azul",
      "en": "Blue Slaad",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "7",
      "ac": 15,
      "hp": 133,
      "hpFormula": "14d10 + 56",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 15,
        "CON": 18,
        "INT": 7,
        "SAB": 7,
        "CAR": 9
      },
      "skills": {
        "Percepção": 1
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo",
        "Elétrico",
        "Trovejante"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Slaad; telepatia 18 m",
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
          "desc": "Faz três ataques de Garra Mutagênica."
        },
        {
          "name": "Garra Mutagênica",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "extraDmg": "1d6 Veneno",
          "save": "CON CD 15",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 12 (2d6 + 5) Cortante mais 3 (1d6) Veneno. Se Humanoide não amaldiçoado por slaad, TR CON CD 15 ou sofre praga do caos (não recupera PV e PV máx. cai 10 [3d6] a cada 24h; a 0 PV máx., transforma-se em Slaad Vermelho ou Verde se conjurar 3º+ círculo; apenas Desejo reverte)."
        }
      ],
      "lore": "Brutamontes musculosos do Limbo cujas garras laminadas transmitem a maldição mutagênica praga do caos."
    },
    /* === ENTREGA 04: Monster Manual 2024 (Apêndice A: Animais) === */
    {
      "id": "mm24_giant_ape",
      "source": "MM 2024",
      "priority": 1,
      "name": "Símio Gigante",
      "en": "Giant Ape",
      "size": "Enorme",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "7",
      "ac": 12,
      "hp": 168,
      "hpFormula": "16d12 + 64",
      "initBonus": 5,
      "speed": {
        "walk": 12,
        "climb": 12
      },
      "attrs": {
        "FOR": 23,
        "DES": 14,
        "CON": 18,
        "INT": 5,
        "SAB": 12,
        "CAR": 7
      },
      "skills": {
        "Atletismo": 9,
        "Percepção": 4,
        "Sobrevivência": 4
      },
      "senses": "Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Punho."
        },
        {
          "name": "Punho",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "3d10+6",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +9, alcance 3 m. Acerto: 22 (3d10 + 6) Concussão."
        },
        {
          "name": "Arremesso de Pedregulho (Recarga 6)",
          "save": "DES CD 17",
          "dmg": "7d6",
          "dmgType": "Concussão",
          "desc": "Arremessa pedregulho a ponto visível a até 27 m. TR DES CD 17, esfera de 1,5 m de raio. Falha: 24 (7d6) Concussão e, se Grande ou menor, fica Caído. Sucesso: apenas metade do dano."
        }
      ],
      "bonusActions": [
        {
          "name": "Salto",
          "desc": "Salta até 9 m gastando 3 m de deslocamento."
        }
      ],
      "lore": "Primata colossal das selvas mais remotas, capaz de esmagar inimigos e arremessar pedregulhos."
    },
    /* === ENTREGA 05: Mordenkainen Presents: Monsters of the Multiverse (Parte 1) === */
    {
      "id": "mpmm_black_abishai",
      "source": "MPMM",
      "priority": 2,
      "name": "Abishai Negro",
      "en": "Black Abishai",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "7",
      "ac": 15,
      "hp": 58,
      "hpFormula": "9d8 + 18",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 12
      },
      "attrs": {
        "FOR": 14,
        "DES": 17,
        "CON": 14,
        "INT": 13,
        "SAB": 16,
        "CAR": 11
      },
      "saves": {
        "DES": 6,
        "SAB": 6
      },
      "skills": {
        "Furtividade": 6,
        "Percepção": 6
      },
      "resistances": [
        "Frio",
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "immunities": [
        "Ácido",
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 16",
      "languages": "Dracônico, Infernal, Telepatia 36 m",
      "habitats": [
        "Urbano",
        "Planar (Nove Infernos)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Visão Diabólica",
          "desc": "Escuridão mágica não impede sua visão no escuro."
        },
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e dois de Cimitarra."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d10+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Ácido",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 8 (1d10 + 3) Perfurante mais 9 (2d8) Ácido."
        },
        {
          "name": "Cimitarra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 6 (1d6 + 3) Energia."
        },
        {
          "name": "Escuridão Rastejante (Recarga 6)",
          "desc": "Conjura Escuridão (SAB, sem componentes materiais nem concentração) em ponto a até 36 m; pode mover a área até 18 m com Ação Bônus."
        }
      ],
      "bonusActions": [
        {
          "name": "Furtividade nas Sombras",
          "desc": "Sob meia-luz ou escuridão, realiza a ação Esconder-se."
        }
      ],
      "lore": "Assassino e espião dracônico de Tiamat que tece escuridão móvel para emboscar alvos."
    },
    {
      "id": "mpmm_armanite",
      "source": "MPMM",
      "priority": 2,
      "name": "Armanita",
      "en": "Armanite",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "7",
      "ac": 16,
      "hp": 94,
      "hpFormula": "9d10 + 45",
      "initBonus": 4,
      "speed": {
        "walk": 18
      },
      "attrs": {
        "FOR": 21,
        "DES": 18,
        "CON": 21,
        "INT": 8,
        "SAB": 12,
        "CAR": 13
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
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 11",
      "languages": "Abissal, Telepatia 36 m",
      "habitats": [
        "Subterrâneo",
        "Planar (Abismo)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Garra, um de Cascos e um de Cauda Serrada."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d4+5",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Elétrico",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 10 (2d4 + 5) Cortante mais 9 (2d8) Elétrico."
        },
        {
          "name": "Cascos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Concussão",
          "save": "FOR CD 16",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 12 (2d6 + 5) Concussão; se Grande ou menor, TR FOR CD 16 ou fica Caído."
        },
        {
          "name": "Cauda Serrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d10+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 16 (2d10 + 5) Cortante."
        },
        {
          "name": "Lança Elétrica (Recarga 5–6)",
          "save": "DES CD 15",
          "dmg": "8d8",
          "dmgType": "Elétrico",
          "desc": "Linha de 18 m × 3 m: TR DES CD 15 ou 36 (8d8) Elétrico (metade em sucesso)."
        }
      ],
      "lore": "Cavalaria pesada demoníaca centauróide que rompe formações inimigas com cargas e relâmpagos."
    },
    {
      "id": "mpmm_warlock_of_the_fiend",
      "source": "MPMM",
      "priority": 2,
      "name": "Bruxo do Ínfero",
      "en": "Warlock of the Fiend",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Qualquer Alinhamento",
      "cr": "7",
      "ac": 13,
      "hp": 78,
      "hpFormula": "12d8 + 24",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 15,
        "INT": 12,
        "SAB": 12,
        "CAR": 18
      },
      "saves": {
        "SAB": 4,
        "CAR": 7
      },
      "skills": {
        "Arcanismo": 4,
        "Enganação": 7,
        "Persuasão": 7,
        "Religião": 4
      },
      "resistances": [
        "Fogo"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Quaisquer dois idiomas (normalmente Abissal ou Infernal)",
      "habitats": [
        "Ártico",
        "Deserto",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "A Sorte do Próprio Tenebroso (Recarga DC/DL)",
          "desc": "Soma 1d10 a um teste de atributo ou salvaguarda após rolar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Cimitarra."
        },
        {
          "name": "Cimitarra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "extraDmg": "4d6 Fogo",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 6 (1d6 + 3) Cortante mais 14 (4d6) Fogo."
        },
        {
          "name": "Fogo Infernal",
          "save": "DES CD 15",
          "dmg": "3d10",
          "dmgType": "Fogo",
          "extraDmg": "2d10 Necrótico",
          "desc": "Esfera de 3 m de raio a até 36 m: TR DES CD 15 ou 16 (3d10) Fogo + 11 (2d10) Necrótico (metade em sucesso)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 15. À vontade: Alterar-se, Armadura Arcana (pessoal — CA 16), Ilusão Menor, Mãos Mágicas, Prestidigitação Arcana. 1/dia cada: Banimento, Sugestão, Transição Planar."
        }
      ],
      "reactions": [
        {
          "name": "Repreensão Ínfera (3/Dia)",
          "save": "CON CD 15",
          "dmg": "4d10",
          "dmgType": "Necrótico",
          "desc": "Ao sofrer dano de criatura visível a até 18 m, força TR CON CD 15 ou 22 (4d10) Necrótico (metade em sucesso)."
        }
      ],
      "lore": "Conjurador que extrai chamas infernais e maldições de um pacto com arqui-ínferos dos Planos Inferiores."
    },
    /* === ENTREGA 06: Mordenkainen Presents: Monsters of the Multiverse (Parte 2) === */
    {
      "id": "mpmm_dhergoloth",
      "source": "MPMM",
      "priority": 2,
      "name": "Dhergoloth",
      "en": "Dhergoloth",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Yugoloth",
      "alignment": "Neutro e Mau",
      "cr": "7",
      "ac": 15,
      "hp": 119,
      "hpFormula": "14d8 + 56",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 10,
        "CON": 19,
        "INT": 7,
        "SAB": 10,
        "CAR": 9
      },
      "saves": {
        "FOR": 6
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
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Abissal, Infernal, Telepatia 18 m",
      "habitats": [
        "Subterrâneo",
        "Planar (Gehenna)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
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
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 12 (2d8 + 3) Energia."
        },
        {
          "name": "Garras Chicoteantes (Recarga 5–6)",
          "save": "DES CD 14",
          "dmg": "3d12+3",
          "dmgType": "Energia",
          "desc": "Move-se até seu deslocamento em linha reta; cada criatura que fique a até 1,5 m faz TR DES CD 14 ou sofre 22 (3d12 + 3) Energia."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 10, sem componentes materiais. À vontade: Escuridão, Medo."
        },
        {
          "name": "Teleporte",
          "desc": "Teleporta-se com equipamento para espaço desocupado visível a até 18 m."
        }
      ],
      "lore": "Yugoloth de cinco braços contratado para massacrar multidões e esmagar revoltas em redemoinhos de garras."
    },
    {
      "id": "mpmm_draegloth",
      "source": "MPMM",
      "priority": 2,
      "name": "Draegloth",
      "en": "Draegloth",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "7",
      "ac": 15,
      "hp": 123,
      "hpFormula": "13d10 + 52",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 15,
        "CON": 18,
        "INT": 13,
        "SAB": 11,
        "CAR": 11
      },
      "skills": {
        "Furtividade": 5,
        "Percepção": 3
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
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 13",
      "languages": "Abissal, Élfico, Subcomum",
      "habitats": [
        "Subterrâneo",
        "Planar (Abismo)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Ancestralidade Feérica",
          "desc": "Vantagem em salvaguardas contra ser Enfeitiçado e imune a sono mágico."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e dois de Garra."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d10+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 16 (2d10 + 5) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d10+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 16 (2d10 + 5) Cortante."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 11, sem componentes materiais. À vontade: Escuridão, Luzes Dançantes. 1/dia cada: Confusão, Fogo das Fadas."
        }
      ],
      "lore": "Demônio de quatro braços forjado por sacerdotisas de Lolth a partir de essência élfica e de um glabrezu."
    },
    /* === ENTREGA 07: Mordenkainen Presents: Monsters of the Multiverse (Parte 3) === */
    {
      "id": "mpmm_the_lost",
      "source": "MPMM",
      "priority": 2,
      "name": "Jurado da Angústia Perdido",
      "en": "The Lost",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "7",
      "ac": 15,
      "hp": 78,
      "hpFormula": "12d8 + 24",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 12,
        "CON": 15,
        "INT": 6,
        "SAB": 7,
        "CAR": 5
      },
      "skills": {
        "Atletismo": 6
      },
      "resistances": [
        "Concussão/Perfurante/Cortante sob meia-luz ou escuridão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 8",
      "languages": "Comum",
      "habitats": [
        "Ártico",
        "Deserto",
        "Floresta",
        "Montanha",
        "Pântano",
        "Subterrâneo",
        "Urbano",
        "Planar (Sombral)"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Braço de Espeto."
        },
        {
          "name": "Braço de Espeto",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "2d10+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 3 m. Acerto: 14 (2d10 + 3) Perfurante."
        },
        {
          "name": "Abraçar (Recarga 4–6)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "4d10+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 25 (4d10 + 3) Perfurante; se Médio ou menor, fica Agarrado (CD 14), Amedrontado e sofre 27 (6d8) Psíquico ao fim de cada turno (máx. 1)."
        }
      ],
      "reactions": [
        {
          "name": "Abraço Apertado",
          "desc": "Ao sofrer dano, a criatura agarrada por Abraçar sofre 18 (4d8) Psíquico."
        }
      ],
      "lore": "Personificação da ansiedade e desorientação do Sombral que aperta suas vítimas em um abraço de espinhos."
    },
    {
      "id": "mpmm_korred",
      "source": "MPMM",
      "priority": 2,
      "name": "Korred",
      "en": "Korred",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "7",
      "ac": 17,
      "hp": 93,
      "hpFormula": "11d6 + 55",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "burrow": 9
      },
      "attrs": {
        "FOR": 23,
        "DES": 14,
        "CON": 20,
        "INT": 10,
        "SAB": 15,
        "CAR": 9
      },
      "skills": {
        "Atletismo": 9,
        "Furtividade": 5,
        "Percepção": 5
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "senses": "Sentido Sísmico 36 m, Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Anão, Gnômico, Silvestre, Subcomum, Terran",
      "habitats": [
        "Floresta",
        "Planar (Faéria)"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Camuflagem de Pedra",
          "desc": "Vantagem em Furtividade em terreno rochoso."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Clava Grande ou Rocha."
        },
        {
          "name": "Clava Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "1d8+6",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 10 (1d8 + 6) Concussão, ou 19 (3d8 + 6) se estiver no chão."
        },
        {
          "name": "Rocha",
          "atkType": "À Distância",
          "atkBonus": 9,
          "range": "18/36 m",
          "dmg": "1d8+6",
          "dmgType": "Concussão",
          "desc": "Ataque à Distância: +9, alcance 18/36 m. Acerto: 10 (1d8 + 6) Concussão, ou 19 (3d8 + 6) se estiver no chão."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria, CD 13, sem componentes. À vontade: Comunhão com a Natureza (ação), Mesclar-se às Rochas, Moldar Rochas. 1/dia: Dança Irresistível de Otto."
        }
      ],
      "bonusActions": [
        {
          "name": "Comandar Cabelo",
          "save": "DES CD 13",
          "desc": "Corda de cabelo de 15 m (CA 20, 20 PV, regenera 1 PV/turno) a até 9 m move 6 m e enreda alvo Grande ou menor: TR DES CD 13 ou Agarrado (CD 13) e Contido."
        }
      ],
      "lore": "Feérico telúrico reservado dotado de força colossal em contato com o solo e cabelos mágicos que viram cordas de ferro."
    },
    /* === ENTREGA 08: Mordenkainen Presents: Monsters of the Multiverse (Parte 4) === */
    {
      "id": "mpmm_maurezhi",
      "source": "MPMM",
      "priority": 2,
      "name": "Maurezhi",
      "en": "Maurezhi",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "7",
      "ac": 15,
      "hp": 88,
      "hpFormula": "16d8 + 16",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 17,
        "CON": 12,
        "INT": 11,
        "SAB": 12,
        "CAR": 15
      },
      "skills": {
        "Enganação": 5
      },
      "resistances": [
        "Elétrico",
        "Frio",
        "Fogo",
        "Necrótico",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Envenenado",
        "Exaustão"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 11",
      "languages": "Abissal, Élfico, Telepatia 36 m",
      "habitats": [
        "Pântano",
        "Urbano",
        "Planar (Abismo)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Assumir Forma",
          "desc": "Assume por 1d6 dias a aparência de qualquer Humanoide Médio que devore (10 min), apodrecendo gradualmente até se desfazer."
        },
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um de Garra."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d10+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 14 (2d10 + 3) Perfurante; se Humanoide, reduz CAR em 1d4 até descanso curto/longo (morre a 0 CAR e ergue-se como Carniçal em 24 h)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Cortante",
          "save": "CON CD 12",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 12 (2d8 + 3) Cortante; não-morto-vivo faz TR CON CD 12 ou fica Paralisado por 1 min (repete TR ao fim do turno)."
        },
        {
          "name": "Erguer Carniçal (Recarga 5–6)",
          "desc": "Revive um Carniçal ou Lívido morto visível a até 9 m com PV máximos."
        }
      ],
      "lore": "Demônio necrófago criado por Doresain que assume a aparência apodrecente dos humanoides que devora e comanda hordas de carniçais."
    },
    {
      "id": "mpmm_bheur_hag",
      "source": "MPMM",
      "priority": 2,
      "name": "Megera Bheur",
      "en": "Bheur Hag",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "7",
      "ac": 17,
      "hp": 91,
      "hpFormula": "14d8 + 28",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 15
      },
      "attrs": {
        "FOR": 13,
        "DES": 16,
        "CON": 14,
        "INT": 12,
        "SAB": 13,
        "CAR": 16
      },
      "saves": {
        "SAB": 4
      },
      "skills": {
        "Furtividade": 6,
        "Natureza": 4,
        "Percepção": 4,
        "Sobrevivência": 4
      },
      "immunities": [
        "Frio"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Auran, Comum, Gigante",
      "habitats": [
        "Ártico"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Controlar o Clima (1/Dia)",
          "desc": "Conjura Controlar o Clima (CAR) sem componentes materiais."
        },
        {
          "name": "Magia do Cajado Cinzento",
          "desc": "Só voa (15 m) montada no cajado cinzento; se destruído, leva 1 ano e 1 dia para criar outro."
        },
        {
          "name": "Andar no Gelo",
          "desc": "Escala gelo sem testes e ignora terreno difícil de gelo/neve."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pancada ou Fragmento Congelado."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d8+1",
          "dmgType": "Concussão",
          "extraDmg": "4d8 Frio",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 10 (2d8 + 1) Concussão mais 18 (4d8) Frio."
        },
        {
          "name": "Fragmento Congelado",
          "atkType": "Mágico à Distância",
          "atkBonus": 6,
          "range": "18 m",
          "dmg": "6d8+3",
          "dmgType": "Frio",
          "desc": "Ataque Mágico à Distância: +6, alcance 18 m. Acerto: 30 (6d8 + 3) Frio e reduz deslocamento do alvo em 3 m até o início do próximo turno da megera."
        },
        {
          "name": "Banquete Horripilante",
          "save": "SAB CD 15",
          "desc": "Alimenta-se de inimigo morto há até 1 min ao alcance: criaturas escolhidas visíveis a até 18 m fazem TR SAB CD 15 ou ficam Amedrontadas e Incapacitadas por 1 min (repete TR ao fim do turno; imune 24h após passar)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 14 (com cajado cinzento), sem componentes materiais. À vontade: Imobilizar Pessoa. 1/dia cada: Cone de Frio, Muralha de Gelo, Tempestade Glacial."
        }
      ],
      "lore": "Megera invernal de pele azulada (ND 9 em laia) que voa montada em seu cajado cinzento e provoca invernos cruéis para semear egoísmo."
    },
    {
      "id": "mpmm_earth_elemental_myrmidon",
      "source": "MPMM",
      "priority": 2,
      "name": "Mirmidão Elemental da Terra",
      "en": "Earth Elemental Myrmidon",
      "size": "Médio",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "7",
      "ac": 18,
      "hp": 127,
      "hpFormula": "17d8 + 51",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 10,
        "CON": 17,
        "INT": 8,
        "SAB": 10,
        "CAR": 10
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Caído",
        "Envenenado",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Terran, um idioma do criador",
      "habitats": [
        "Planar (Plano Elemental da Terra)"
      ],
      "treasure": "Armamentos",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Malho."
        },
        {
          "name": "Malho",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 11 (2d6 + 4) Energia."
        },
        {
          "name": "Golpe Trovejante (Recarga 6)",
          "save": "FOR CD 14",
          "dmg": "4d10",
          "dmgType": "Trovão",
          "desc": "Faz um ataque de Malho; se acertar, +22 (4d10) Trovão e TR FOR CD 14 ou Caído."
        }
      ],
      "lore": "Elemental da terra ligado a uma armadura de placas pesada que esmaga inimigos com golpes sísmicos de malho."
    },
    {
      "id": "mpmm_water_elemental_myrmidon",
      "source": "MPMM",
      "priority": 2,
      "name": "Mirmidão Elemental da Água",
      "en": "Water Elemental Myrmidon",
      "size": "Médio",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "7",
      "ac": 18,
      "hp": 127,
      "hpFormula": "17d8 + 51",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "swim": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 15,
        "INT": 8,
        "SAB": 10,
        "CAR": 10
      },
      "resistances": [
        "Ácido",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Caído",
        "Envenenado",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Aquan, um idioma do criador",
      "habitats": [
        "Planar (Plano Elemental da Água)"
      ],
      "treasure": "Armamentos",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Tridente."
        },
        {
          "name": "Tridente",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6+4",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo ou à Distância: +7, alcance 1,5 m ou 6/18 m. Acerto: 7 (1d6 + 4) ou 8 (1d8 + 4) Energia."
        },
        {
          "name": "Golpes Congelantes (Recarga 6)",
          "desc": "Usa Ataques Múltiplos com +5 (1d10) Frio por acerto; alvos atingidos têm deslocamento reduzido em 3 m até o fim do próximo turno."
        }
      ],
      "lore": "Elemental da água confinado em placas rituais armado com tridente gélido."
    },
    {
      "id": "mpmm_air_elemental_myrmidon",
      "source": "MPMM",
      "priority": 2,
      "name": "Mirmidão Elemental do Ar",
      "en": "Air Elemental Myrmidon",
      "size": "Médio",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "7",
      "ac": 18,
      "hp": 117,
      "hpFormula": "18d8 + 36",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 14,
        "INT": 9,
        "SAB": 10,
        "CAR": 10
      },
      "resistances": [
        "Elétrico",
        "Trovão",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Caído",
        "Envenenado",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Auran, um idioma do criador",
      "habitats": [
        "Planar (Plano Elemental do Ar)"
      ],
      "treasure": "Armamentos",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Mangual."
        },
        {
          "name": "Mangual",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 8 (1d8 + 4) Energia."
        },
        {
          "name": "Golpe Elétrico (Recarga 6)",
          "save": "CON CD 13",
          "dmg": "4d8",
          "dmgType": "Elétrico",
          "desc": "Faz um ataque de Mangual; se acertar, +18 (4d8) Elétrico e TR CON CD 13 ou Atordoado até o fim do próximo turno."
        }
      ],
      "lore": "Elemental do ar aprisionado ritualmente em armadura de placas para servir sem memória como guerreiro obediente."
    },
    {
      "id": "mpmm_fire_elemental_myrmidon",
      "source": "MPMM",
      "priority": 2,
      "name": "Mirmidão Elemental do Fogo",
      "en": "Fire Elemental Myrmidon",
      "size": "Médio",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "7",
      "ac": 18,
      "hp": 123,
      "hpFormula": "19d8 + 38",
      "initBonus": 4,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 13,
        "DES": 18,
        "CON": 15,
        "INT": 9,
        "SAB": 10,
        "CAR": 10
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Caído",
        "Envenenado",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Ignan, um idioma do criador",
      "habitats": [
        "Planar (Plano Elemental do Fogo)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Iluminação",
          "desc": "Luz plena 6 m e meia-luz 12 m."
        },
        {
          "name": "Suscetibilidade a Água",
          "desc": "Sofre 2 (1d4) Frio por cada 1,5 m percorrido em água de 30 cm+ de profundidade."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Cimitarra."
        },
        {
          "name": "Cimitarra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 7 (1d6 + 4) Energia."
        },
        {
          "name": "Golpes Ardentes (Recarga 6)",
          "desc": "Usa Ataques Múltiplos com +7 (2d6) Fogo adicionais em cada ataque."
        }
      ],
      "lore": "Elemental do fogo selado em armadura de placas que irradia luz e retalha inimigos com cimitarras incandescentes."
    },
    /* === ENTREGA 09: Mordenkainen Presents: Monsters of the Multiverse (Parte 5 — Final) === */
    {
      "id": "mpmm_shadar_kai_shadow_dancer",
      "source": "MPMM",
      "priority": 2,
      "name": "Shadar-kai Dançarino das Sombras",
      "en": "Shadar-kai Shadow Dancer",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Elfo, Mago",
      "alignment": "Qualquer Alinhamento",
      "cr": "7",
      "ac": 15,
      "hp": 71,
      "hpFormula": "13d8 + 13",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 16,
        "CON": 13,
        "INT": 11,
        "SAB": 12,
        "CAR": 12
      },
      "saves": {
        "DES": 6,
        "CAR": 4
      },
      "skills": {
        "Furtividade": 6
      },
      "resistances": [
        "Necrótico"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum, Élfico",
      "habitats": [
        "Floresta",
        "Subterrâneo",
        "Urbano",
        "Planar (Sombral)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Ancestralidade Feérica",
          "desc": "Vantagem em salvaguardas contra ser Enfeitiçado e imune a sono mágico."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Corrente com Espinhos e pode usar Pulo das Sombras após um deles."
        },
        {
          "name": "Corrente com Espinhos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "2d6+3",
          "dmgType": "Perfurante",
          "save": "DES CD 14",
          "desc": "Ataque Corpo a Corpo: +6, alcance 3 m. Acerto: 10 (2d6 + 3) Perfurante; TR DES CD 14 ou efeito (1d6): 1–2 Putrefação (+22 [4d10] Necrótico); 3–4 Agarrado (CD 14) e Contido se Médio ou menor (máx. 1); 5–6 Caído."
        }
      ],
      "bonusActions": [
        {
          "name": "Pulo das Sombras",
          "desc": "Teleporta-se até 9 m de meia-luz/escuridão para outro espaço visível em meia-luz/escuridão."
        }
      ],
      "lore": "Emboscador acrobático shadar-kai que salta entre sombras golpeando com correntes farpadas."
    },
    {
      "id": "mpmm_venom_troll",
      "source": "MPMM",
      "priority": 2,
      "name": "Troll do Veneno",
      "en": "Venom Troll",
      "size": "Grande",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "7",
      "ac": 15,
      "hp": 94,
      "hpFormula": "9d10 + 45",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 13,
        "CON": 20,
        "INT": 7,
        "SAB": 9,
        "CAR": 7
      },
      "skills": {
        "Percepção": 5
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Gigante",
      "habitats": [
        "Floresta",
        "Pântano",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Espirro de Veneno",
          "desc": "Sempre que sofre dano (exceto Psíquico), cada criatura a até 1,5 m sofre 9 (2d8) Veneno."
        },
        {
          "name": "Regeneração",
          "desc": "Recupera 10 PV no início do turno (bloqueado se sofrer Ácido ou Fogo)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e dois de Garra."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "1d8 Veneno",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 7 (1d6 + 4) Perfurante mais 4 (1d8) Veneno e alvo fica Envenenado até o início do próximo turno."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "extraDmg": "1d8 Veneno",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 11 (2d6 + 4) Cortante mais 4 (1d8) Veneno."
        },
        {
          "name": "Jato Venenoso (Recarga 6)",
          "save": "CON CD 16",
          "dmg": "4d8",
          "dmgType": "Veneno",
          "desc": "Corta-se (sofre 7 [2d6] Cortante irredutível) e jorra veneno em cubo de 4,5 m: TR CON CD 16 ou 18 (4d8) Veneno e Envenenado 1 min (metade sem envenenamento em sucesso)."
        }
      ],
      "lore": "Troll saturado de toxinas que espirra sangue venenoso sempre que ferido em combate corpo a corpo."
    },
    /* === ENTREGA 10: MToF Exclusivo + Tome of Beasts (Parte 1) === */
    {
      "id": "tob_sand_spider",
      "source": "ToB",
      "priority": 4,
      "name": "Aranha da Areia",
      "en": "Sand Spider",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "7",
      "ac": 15,
      "hp": 105,
      "hpFormula": "14d10 + 28",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "burrow": 6
      },
      "attrs": {
        "FOR": 20,
        "DES": 17,
        "CON": 14,
        "INT": 4,
        "SAB": 12,
        "CAR": 4
      },
      "skills": {
        "Furtividade": 6,
        "Percepção": 4
      },
      "senses": "Sentido Sísmico 18 m, Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Escalada Aracnídea",
          "desc": "Pode escalar superfícies difíceis, inclusive tetos, sem teste de atributo."
        },
        {
          "name": "Traiçoeira",
          "desc": "Vantagem em jogadas de ataque contra alvos surpreendidos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Patas Empaladoras e um de Mordida."
        },
        {
          "name": "Patas Empaladoras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "1d12+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 11 (1d12 + 5) Perfurante (crítico 3x dados; se ambas acertarem o mesmo alvo, +11 [1d12 + 5] Perfurante extra)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d10+5",
          "dmgType": "Perfurante",
          "extraDmg": "3d8 Veneno",
          "save": "CON CD 13",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 16 (2d10 + 5) Perfurante mais 13 (3d8) Veneno (TR CON CD 13 metade)."
        }
      ],
      "reactions": [
        {
          "name": "Emboscada com Alçapão",
          "desc": "Quando criatura passa sobre seu esconderijo enterrado, faz 2 Patas Empaladoras (alvo surpreendido); acertando alvo Médio ou menor, teste resistido de FOR para arrastar 9 m ao covil e Agarrar (CD 15)."
        }
      ],
      "lore": "Aranha escavadora do tamanho de um cavalo que embosca viajantes do deserto a partir de alçapões na areia."
    },
    {
      "id": "tob_spider_of_leng",
      "source": "ToB",
      "priority": 4,
      "name": "Aranha de Leng",
      "en": "Spider of Leng",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "7",
      "ac": 15,
      "hp": 144,
      "hpFormula": "17d10 + 51",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "climb": 6
      },
      "attrs": {
        "FOR": 14,
        "DES": 16,
        "CON": 16,
        "INT": 17,
        "SAB": 10,
        "CAR": 10
      },
      "saves": {
        "DES": 6,
        "CON": 6,
        "INT": 6
      },
      "skills": {
        "Atletismo": 5,
        "Furtividade": 6,
        "Percepção": 3
      },
      "resistances": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Envenenado",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 72 m; Percepção passiva 13",
      "languages": "Comum, Dialeto do Vazio",
      "habitats": [
        "Montanha",
        "Subterrâneo",
        "Planar (Planaltos de Leng)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Ódio Ancestral",
          "desc": "Ao cair a 0 PV, dispara um último Cuspe de Veneno antes de morrer."
        },
        {
          "name": "Entendimento Sobrenatural",
          "desc": "Pode ler e usar qualquer pergaminho."
        },
        {
          "name": "Sangue Venenoso",
          "desc": "Quem a acerta em corpo a corpo a 1,5 m faz TR DES CD 15 ou sofre 7 (2d6) Veneno e fica Envenenado até seu próximo turno."
        },
        {
          "name": "Retaliação Chocante",
          "desc": "Ao conjurar Égide, pode fazer um Toque Chocante (9 [2d8] Elétrico) a 1,5 m na mesma Reação."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garras, dois de Cajado de Leng ou um de cada."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d10+3",
          "dmgType": "Cortante",
          "extraDmg": "1d8 Veneno",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 14 (2d10 + 3) Cortante mais 4 (1d8) Veneno."
        },
        {
          "name": "Cuspe de Veneno",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "18 m",
          "dmg": "3d8+3",
          "dmgType": "Veneno",
          "save": "CON CD 14",
          "desc": "Ataque à Distância: +6, alcance 18 m. Acerto: 16 (3d8 + 3) Veneno; TR CON CD 14 ou Envenenado e Cego até o fim do próximo turno."
        },
        {
          "name": "Cajado de Leng",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Concussão",
          "extraDmg": "2d12 Psíquico",
          "save": "SAB CD 15",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 9 (2d6 + 2) Concussão mais 13 (2d12) Psíquico; TR SAB CD 15 ou Atordoado até o início do próximo turno."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Inteligência, CD 14 (+6 ataque), sem componentes materiais. À vontade: Compreender Idiomas, Detectar Magia, Toque Chocante. 3/dia cada: Égide, Silêncio. 1/dia cada: Confusão, Olho Arcano, Padrão Hipnótico, Pele-Rocha."
        }
      ],
      "lore": "Aberração aracnídea púrpura ancestral de inteligência maligna e sangue cáustico que odeia todos os humanoides."
    },
    {
      "id": "tob_herald_of_darkness",
      "source": "ToB",
      "priority": 4,
      "name": "Arauto da Escuridão",
      "en": "Herald of Darkness",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "7",
      "ac": 15,
      "hp": 105,
      "hpFormula": "10d10 + 50",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "swim": 9,
        "fly": 15
      },
      "attrs": {
        "FOR": 20,
        "DES": 14,
        "CON": 20,
        "INT": 12,
        "SAB": 15,
        "CAR": 20
      },
      "saves": {
        "FOR": 8,
        "CON": 8,
        "CAR": 8
      },
      "skills": {
        "Atletismo": 8,
        "Enganação": 8,
        "Percepção": 5
      },
      "resistances": [
        "Concussão",
        "Trovão"
      ],
      "immunities": [
        "Elétrico",
        "Frio",
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 60 m; Percepção passiva 15",
      "languages": "Comum, Élfico, Goblin, Infernal, Silvestre",
      "habitats": [
        "Planar (Sombral / Planos Inferiores)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Dom da Escuridão",
          "desc": "Pode transformar feérico, humano ou goblin voluntário em feérico das sombras."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Majestade do Abismo (se disponível) e faz um ataque corpo a corpo."
        },
        {
          "name": "Escuridão Envolvente",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d12",
          "dmgType": "Necrótico",
          "save": "CON CD 17",
          "desc": "Todas as criaturas a 1,5 m: +8. Acerto: 6 (1d12) Necrótico; TR CON CD 17 ou Paralisado até o início do próximo turno."
        },
        {
          "name": "Majestade do Abismo (Recarga 4–6)",
          "save": "CON CD 17",
          "dmg": "3d12",
          "dmgType": "Necrótico",
          "desc": "Criaturas visíveis a até 9 m sofrem 19 (3d12) Necrótico e fazem TR CON CD 17: falha fica Cega por 2 rodadas; sucesso fica Amedrontada por 2 rodadas."
        },
        {
          "name": "Espada de Sombras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d12+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 18 (2d12 + 5) Cortante."
        }
      ],
      "bonusActions": [
        {
          "name": "Toque Corruptor",
          "desc": "Destrói objeto de madeira, couro, cobre ou ferro ao toque (itens mágicos fazem TR DES CD 16)."
        },
        {
          "name": "Forma de Sombras",
          "desc": "Fica incorpóreo (voo 3 m, Res. dano não mágico, Vantagem em TR físicos, sem atacar/falar) até encerrar com Ação Bônus."
        }
      ],
      "lore": "Corruptor de beleza feérica sombria cercado por chamas verdes pálidas que corrompe feéricos e dissolve matéria com o toque."
    },
    {
      "id": "tob_shadow_beast",
      "source": "ToB",
      "priority": 4,
      "name": "Besta Sombria",
      "en": "Shadow Beast",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "7",
      "ac": 14,
      "hp": 135,
      "hpFormula": "18d8 + 54",
      "initBonus": 5,
      "speed": {
        "walk": 0,
        "fly": 12
      },
      "attrs": {
        "FOR": 6,
        "DES": 20,
        "CON": 17,
        "INT": 14,
        "SAB": 14,
        "CAR": 19
      },
      "saves": {
        "DES": 7,
        "CON": 6
      },
      "skills": {
        "Furtividade": 8
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Dialeto do Vazio, Élfico, Umbralês",
      "habitats": [
        "Subterrâneo",
        "Planar (Sombral)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil; sofre 5 (1d10) Energia se terminar turno em objeto."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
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
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 14 (2d8 + 5) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d10+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 16 (2d10 + 5) Cortante."
        },
        {
          "name": "Empurrão de Sombras (Recarga 5–6)",
          "save": "FOR CD 15",
          "desc": "Cone de 4,5 m: TR FOR CD 15 ou empurrado 3 m e Caído."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 15, sem componentes materiais. 3/dia cada: Medo, Telecinese."
        }
      ],
      "lore": "Massa incorpórea de trevas e garras nascida de feéricos das sombras corrompidos pela magia do Vazio."
    },
    /* === ENTREGA 11: Tome of Beasts (Parte 2) === */
    {
      "id": "tob_spark",
      "source": "ToB",
      "priority": 4,
      "name": "Centelha",
      "en": "Spark",
      "size": "Miúdo",
      "type": "Elemental",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "7",
      "ac": 16,
      "hp": 84,
      "hpFormula": "13d4 + 52",
      "initBonus": 5,
      "speed": {
        "walk": 3,
        "fly": 18
      },
      "attrs": {
        "FOR": 4,
        "DES": 20,
        "CON": 18,
        "INT": 10,
        "SAB": 12,
        "CAR": 17
      },
      "saves": {
        "DES": 8
      },
      "resistances": [
        "Ácido",
        "Energia",
        "Fogo",
        "Trovão",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Elétrico"
      ],
      "conditionImmunities": [
        "Agarrado",
        "Caído",
        "Contido",
        "Envenenado",
        "Exaustão",
        "Inconsciente",
        "Paralisado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum, Primordial",
      "habitats": [
        "Montanha",
        "Planar (Plano Elemental do Ar)"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Habitar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "save": "CAR CD 14",
          "desc": "Alvo faz TR CAR CD 14 ou é dominado (como Dominar Pessoa), ganha +4 DES/CAR, centelha não sofre dano físico e repete TR sempre que conjura (a cada 24 h hospedeiro faz TR CON CD 15 ou sofre 2d6 Elétrico reduzindo PV máx.)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 14 (+6 ataque), sem componentes materiais. À vontade: Toque Chocante. 3/dia: Relâmpago. 1/dia: Convocar Relâmpagos."
        }
      ],
      "lore": "Esfera elemental de eletricidade pura nascida de tempestades colossais que possui corpos fortes e queima lentamente seu sistema nervoso."
    },
    {
      "id": "tob_psoglav_demon",
      "source": "ToB",
      "priority": 4,
      "name": "Demônio Psoglav",
      "en": "Psoglav Demon",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "7",
      "ac": 17,
      "hp": 115,
      "hpFormula": "11d10 + 55",
      "initBonus": 6,
      "speed": {
        "walk": 12,
        "fly": 18
      },
      "attrs": {
        "FOR": 21,
        "DES": 23,
        "CON": 20,
        "INT": 16,
        "SAB": 19,
        "CAR": 18
      },
      "saves": {
        "DES": 9,
        "CON": 8,
        "SAB": 7,
        "CAR": 7
      },
      "skills": {
        "Acrobacia": 9,
        "Furtividade": 9,
        "Intimidação": 7,
        "Percepção": 6
      },
      "resistances": [
        "Elétrico",
        "Frio"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Abissal, Comum, Telepatia 18 m",
      "habitats": [
        "Subterrâneo",
        "Planar (Abismo)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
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
          "dmg": "2d12+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 18 (2d12 + 5) Perfurante."
        },
        {
          "name": "Raio Ladrão de Sombras (Recarga 5–6)",
          "save": "DES CD 15",
          "desc": "Alvo a até 18 m é empurrado 6 m (TR DES CD 15 ou Caído) e tem sua sombra arrancada como uma Sombra morta-viva sob comando do psoglav (1/dia por alvo)."
        },
        {
          "name": "Porta de Sombras (4/Dia)",
          "desc": "Teleporta-se até 27 m entre áreas com ao menos meia-luz."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 15, sem componentes materiais. 1/dia: Invisibilidade Maior."
        }
      ],
      "lore": "Guardião demoníaco ciclópico de elmo totêmico e presas metálicas que arranca as sombras das vítimas com um raio ocular."
    },
    {
      "id": "tob_soul_eater",
      "source": "ToB",
      "priority": 4,
      "name": "Devorador de Almas",
      "en": "Soul Eater",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "7",
      "ac": 16,
      "hp": 104,
      "hpFormula": "16d8 + 32",
      "initBonus": 6,
      "speed": {
        "walk": 9,
        "fly": 30
      },
      "attrs": {
        "FOR": 13,
        "DES": 22,
        "CON": 14,
        "INT": 12,
        "SAB": 11,
        "CAR": 11
      },
      "saves": {
        "DES": 9,
        "CON": 5,
        "CAR": 3
      },
      "skills": {
        "Furtividade": 9,
        "Intimidação": 3,
        "Percepção": 3
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Atordoado",
        "Envenenado",
        "Inconsciente",
        "Paralisado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Abissal",
      "habitats": [
        "Planar (Abismo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Encontrar Alvo / Vínculo",
          "desc": "Localiza infalivelmente no mesmo plano o alvo nomeado pelo invocador; se o alvo morrer antes ou derrotá-lo, volta para matar o invocador."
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
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d6+6",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Psíquico",
          "save": "CON CD 15",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 13 (2d6 + 6) Cortante mais 7 (2d6) Psíquico (TR CON CD 15 metade do psíquico)."
        }
      ],
      "bonusActions": [
        {
          "name": "Drenagem de Alma",
          "save": "CON CD 13",
          "desc": "Ao reduzir alvo a 0 PV, consome sua alma (TR CON CD 13 falha impede Clone/Reviver/Reencarnar; Ressurreição/Desejo exigem teste CD 15; matar o devorador em 1 min a até 36 m devolve a alma)."
        }
      ],
      "lore": "Caçador ectoplásmico invocado do Abismo para rastrear infalivelmente um alvo nomeado e devorar sua alma."
    },
    /* === ENTREGA 12: Tome of Beasts (Parte 3) === */
    {
      "id": "tob_gilded_devil",
      "source": "ToB",
      "priority": 4,
      "name": "Diabo Áurico",
      "en": "Gilded Devil",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "7",
      "ac": 16,
      "hp": 112,
      "hpFormula": "15d8 + 45",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 15,
        "CON": 17,
        "INT": 15,
        "SAB": 18,
        "CAR": 17
      },
      "saves": {
        "FOR": 6,
        "CON": 6,
        "SAB": 7,
        "CAR": 6
      },
      "skills": {
        "Enganação": 9,
        "História": 5,
        "Intuição": 10,
        "Persuasão": 9,
        "Prestidigitação": 8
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Celestial, Comum, Dracônico, Infernal, Telepatia 36 m",
      "habitats": [
        "Urbano",
        "Planar (Nove Infernos)"
      ],
      "treasure": "Qualquer",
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
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Generosidade de Mentiroso",
          "desc": "Quem guardar presente dele sofre -2 em TR contra suas habilidades e -10 contra Vidência (Remover Maldição encerra)."
        },
        {
          "name": "Desprezo por Metais de Base",
          "desc": "Seus ataques ignoram bônus de CA de armaduras não mágicas de ferro, aço, bronze ou cobre."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Mangual Pesado."
        },
        {
          "name": "Mangual Pesado (Flagelo da Avareza)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d10+5",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m (ignora armaduras não mágicas de metais comuns). Acerto: 10 (1d10 + 5) Concussão e Desvantagem em TR SAB até descanso curto."
        },
        {
          "name": "Avareza Voraz",
          "desc": "Consome até 1.000 PO em joias/moedas não mágicas (recupera 5 PV por 200 PO; de alvo agarrado, TR DES CD 13 evita)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Sabedoria, CD 15 (+7 ataque), sem componentes materiais. À vontade: Detectar Pensamentos, Imagem Maior, Sugestão. 3/dia cada: Dominar Pessoa, Polimorfia, Raio Ardente (4 raios), Vidência. 1/dia: Teleporte (pessoal + 23 kg)."
        }
      ],
      "bonusActions": [
        {
          "name": "Riquezas Traidoras (Recarga 5–6)",
          "save": "SAB CD 15",
          "dmg": "3d8",
          "dmgType": "Perfurante",
          "desc": "Joias (100+ PO) em até 2 criaturas visíveis a 18 m viram farpas: TR SAB CD 15 ou 13 (3d8) Perfurante + efeito por local (olhos Cego permanente, pescoço Atordoado 1 rod., mãos larga item, pés metade desloc. 24 h)."
        },
        {
          "name": "Flagelo da Avareza",
          "desc": "Moldando 1.000+ PO em joias, cria Mangual Pesado +2."
        }
      ],
      "lore": "Corruptor de Mammon vestido em cota de moedas que transforma as próprias joias das vítimas em farpas assassinas."
    },
    {
      "id": "tob_dissimortuum",
      "source": "ToB",
      "priority": 4,
      "name": "Dissimortuum",
      "en": "Dissimortuum",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "7",
      "ac": 15,
      "hp": 112,
      "hpFormula": "15d8 + 45",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 10,
        "CON": 16,
        "INT": 8,
        "SAB": 11,
        "CAR": 18
      },
      "saves": {
        "CON": 6
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Envenenado",
        "Exaustão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Comum",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Escalada Aracnídea",
          "desc": "Pode escalar superfícies difíceis, inclusive tetos, sem teste de atributo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Garras."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "3d8+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 15 (3d8 + 2) Cortante."
        },
        {
          "name": "Máscara Aterrorizante",
          "save": "SAB CD 15",
          "desc": "Não-mortos-vivos visíveis a até 18 m: TR SAB CD 15 ou Amedrontados por 1d8 rodadas (imune 24h após passar)."
        }
      ],
      "lore": "Morto-vivo de três braços e máscara óssea indestrutível que domina quem a vestir para construir um novo corpo."
    },
    {
      "id": "tob_elder_shadow_drake",
      "source": "ToB",
      "priority": 4,
      "name": "Draco Ancião das Sombras",
      "en": "Elder Shadow Drake",
      "size": "Grande",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "7",
      "ac": 16,
      "hp": 114,
      "hpFormula": "12d10 + 48",
      "initBonus": 1,
      "speed": {
        "walk": 6,
        "fly": 18
      },
      "attrs": {
        "FOR": 22,
        "DES": 13,
        "CON": 18,
        "INT": 8,
        "SAB": 9,
        "CAR": 13
      },
      "saves": {
        "DES": 4,
        "CON": 7,
        "CAR": 4
      },
      "skills": {
        "Furtividade": 7,
        "Percepção": 5
      },
      "vulnerabilities": [
        "Radiante"
      ],
      "immunities": [
        "Frio"
      ],
      "conditionImmunities": [
        "Inconsciente",
        "Paralisado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Comum, Dracônico, Umbralês",
      "habitats": [
        "Floresta",
        "Subterrâneo",
        "Planar (Sombral)"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Mescla Sombria",
          "desc": "Em meia-luz/escuridão fica Invisível (apenas sol ou Luz do Dia quebram; não usa Bote Rápido nem Sopro enquanto invisível)."
        },
        {
          "name": "Salto das Sombras (3/Dia)",
          "desc": "Teleporta-se até 18 m entre áreas de meia-luz/escuridão."
        },
        {
          "name": "Bote Rápido (3/Dia)",
          "desc": "Faz um movimento adicional em seu turno (1/rodada)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um de Golpe da Cauda."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "3d10+6",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 3 m. Acerto: 22 (3d10 + 6) Perfurante."
        },
        {
          "name": "Golpe da Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "3d8+6",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +9, alcance 3 m. Acerto: 19 (3d8 + 6) Concussão."
        },
        {
          "name": "Sopro Infernal (Recarga 5–6)",
          "save": "CON CD 15",
          "dmg": "12d6",
          "dmgType": "Frio",
          "desc": "Esfera de 6 m a até 18 m: TR CON CD 15 ou 42 (12d6) Frio (metade em sucesso); apaga luzes não mágicas e magias de luz ≤1º círculo."
        }
      ],
      "lore": "Draco solitário e ganancioso de asas sombrias que fica magicamente invisível na penumbra e cospe bolas de bruma negra congelante."
    },
    {
      "id": "tob_reef_drake",
      "source": "ToB",
      "priority": 4,
      "name": "Draco dos Recifes",
      "en": "Reef Drake",
      "size": "Médio",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "7",
      "ac": 16,
      "hp": 127,
      "hpFormula": "15d8 + 60",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "swim": 18
      },
      "attrs": {
        "FOR": 19,
        "DES": 17,
        "CON": 18,
        "INT": 10,
        "SAB": 13,
        "CAR": 10
      },
      "saves": {
        "DES": 6
      },
      "skills": {
        "Acrobacia": 6,
        "Furtividade": 6,
        "Percepção": 4
      },
      "resistances": [
        "Frio"
      ],
      "conditionImmunities": [
        "Caído",
        "Envenenado",
        "Inconsciente",
        "Paralisado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 17",
      "languages": "Dracônico",
      "habitats": [
        "Costa",
        "Subaquático"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Camuflagem",
          "desc": "Vantagem em Furtividade debaixo d'água."
        },
        {
          "name": "Respirar na Água",
          "desc": "Respira apenas debaixo d'água."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida, um de Garras e um de Ferrão."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d10+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 15 (2d10 + 4) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "4d8+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 22 (4d8 + 4) Cortante."
        },
        {
          "name": "Ferrão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d10+4",
          "dmgType": "Perfurante",
          "save": "CON CD 15",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 15 (2d10 + 4) Perfurante; TR CON CD 15 ou sofre 7 (2d6) Veneno no início de cada turno por 4 rodadas (repete TR ao fim do turno)."
        },
        {
          "name": "Arma de Sopro (Recarga 5–6)",
          "save": "DES CD 15",
          "dmg": "6d6",
          "dmgType": "Perfurante",
          "desc": "Cone de 4,5 m de filhotes vorazes: TR DES CD 15 ou 21 (6d6) Perfurante e Cego por 1d4 rodadas (metade sem cegar em sucesso)."
        }
      ],
      "lore": "Draco marinho espinhoso camuflado em corais venenosos que incuba ovos na garganta e cospe enxames de filhotes mordedores."
    },
    /* === ENTREGA 13: Tome of Beasts (Parte 4) === */
    {
      "id": "tob_einherjar",
      "source": "ToB",
      "priority": 4,
      "name": "Einherjar",
      "en": "Einherjar",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "7",
      "ac": 18,
      "hp": 119,
      "hpFormula": "14d8 + 56",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 16,
        "CON": 19,
        "INT": 10,
        "SAB": 14,
        "CAR": 11
      },
      "skills": {
        "Lidar com Animais": 5,
        "Intimidação": 6,
        "Percepção": 5
      },
      "resistances": [
        "Perfurante não mágico"
      ],
      "senses": "Visão no Escuro 18 m, Visão Verdadeira 18 m; Percepção passiva 15",
      "languages": "Celestial, Comum",
      "habitats": [
        "Ártico",
        "Montanha",
        "Planar (Asgard / Valhalla)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Frenesi em Batalha",
          "desc": "Com 30 PV ou menos, faz todos os ataques com Vantagem."
        },
        {
          "name": "Olhar Amedrontador",
          "desc": "Vantagem em testes de Intimidação."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Machado de Batalha Asgardiano e um de Machadinha."
        },
        {
          "name": "Machado de Batalha Asgardiano",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d8+6",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m (mágico +2). Acerto: 15 (2d8 + 6) ou 17 (2d10 + 6) Cortante."
        },
        {
          "name": "Machadinha",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +7, alcance 1,5 m ou 6/18 m. Acerto: 7 (1d6 + 4) Cortante."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Sabedoria, CD 13, sem componentes materiais. À vontade: Acudir os Moribundos, Bênção. 1/dia cada: Guardiões Espirituais, Proteção contra Morte."
        }
      ],
      "lore": "Espírito guerreiro escolhido pelas valquírias que treina em Valhalla para o Ragnarok e combate gigantes com machado rúnico."
    },
    {
      "id": "tob_shadow_fey_enchantress",
      "source": "ToB",
      "priority": 4,
      "name": "Feérica das Sombras Feiticeira",
      "en": "Shadow Fey Enchantress",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Elfo",
      "alignment": "Leal e Mau",
      "cr": "7",
      "ac": 16,
      "hp": 123,
      "hpFormula": "19d8 + 38",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 15,
        "CON": 14,
        "INT": 12,
        "SAB": 17,
        "CAR": 18
      },
      "saves": {
        "DES": 5,
        "SAB": 6,
        "CAR": 7
      },
      "skills": {
        "Arcanismo": 4,
        "Enganação": 7,
        "Furtividade": 5,
        "Percepção": 6,
        "Persuasão": 7
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Comum, Élfico, Umbralês",
      "habitats": [
        "Urbano",
        "Planar (Sombral)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Ancestralidade Feérica",
          "desc": "Vantagem em TR contra Enfeitiçado e imune a sono mágico."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, sem componentes materiais. 4/dia: Passo Nebuloso (apenas em sombras, meia-luz ou escuridão)."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Viajando na Escuridão",
          "desc": "Vantagem em Arcanismo para identificar estradas de sombras, magias ou itens de sombra."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Rapieira."
        },
        {
          "name": "Rapieira",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "extraDmg": "5d6 Psíquico",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d8 + 2) Perfurante mais 17 (5d6) Psíquico."
        },
        {
          "name": "Sussurros Cativantes (Recarga 5–6)",
          "save": "CAR CD 15",
          "desc": "Criatura visível a até 18 m que a ouça: TR CAR CD 15 ou Enfeitiçada 1 min (Desvantagem em TR SAB/CAR contra suas magias)."
        },
        {
          "name": "Liderança (Recarga Descanso Curto)",
          "desc": "Aliado a até 9 m soma 1d4 em ataques e salvaguardas por 1 minuto."
        },
        {
          "name": "Conjuração (Bardo 10º nível)",
          "desc": "Carisma, CD 15 (+7 ataque). Truques: Amigos, Mensagem, Proteção contra Lâminas, Zombaria Perversa. 1º (4): Enfeitiçar Pessoa, Fogo das Fadas, Perdição. 2º (3): Cativar, Imobilizar Pessoa. 3º (3): Invocar Animais, Medo, Padrão Hipnótico. 4º (3): Assassino Fantasmagórico, Confusão, Invisibilidade Maior. 5º (2): Animar Objetos, Imobilizar Monstro."
        }
      ],
      "lore": "Encantadora hipnótica da corte dos feéricos das sombras que domina mentes e infunde lâminas com poder psíquico."
    },
    {
      "id": "tob_fire_dancer_swarm",
      "source": "ToB",
      "priority": 4,
      "name": "Fúria de Fogos-Dançantes",
      "en": "Fire Dancer Swarm",
      "size": "Médio",
      "type": "Elemental",
      "tag": "Enxame de Miúdos",
      "alignment": "Neutro e Mau",
      "cr": "7",
      "ac": 15,
      "hp": 90,
      "hpFormula": "12d8 + 36",
      "initBonus": 5,
      "speed": {
        "walk": 9,
        "fly": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 20,
        "CON": 16,
        "INT": 6,
        "SAB": 10,
        "CAR": 7
      },
      "resistances": [
        "Concussão",
        "Cortante",
        "Perfurante"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Agarrado",
        "Atordoado",
        "Caído",
        "Contido",
        "Envenenado",
        "Exaustão",
        "Inconsciente",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Ignan",
      "habitats": [
        "Montanha",
        "Planar (Plano Elemental do Fogo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Fúria",
          "desc": "Pode ocupar o mesmo espaço que outra criatura e passar por frestas minúsculas; não recupera PV nem ganha PV temporários."
        },
        {
          "name": "Forma de Fogo / Iluminação",
          "desc": "Luz plena 9 m; tocar, acertar a 1,5 m ou ser atravessado causa 5 (1d10) Fogo (e incendeia por 1d10 Fogo/turno até ação para apagar)."
        },
        {
          "name": "Susceptibilidade à Água",
          "desc": "1 Frio por 1,5 m na água ou 3,8 L derramados."
        }
      ],
      "actions": [
        {
          "name": "Fúria",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "0 m",
          "dmg": "6d6",
          "dmgType": "Fogo",
          "desc": "Ataque Corpo a Corpo: +8, alvo no espaço da fúria. Acerto: 21 (6d6) Fogo (10 [3d6] com ≤50% PV)."
        }
      ],
      "lore": "Inferno rodopiante de milhares de minúsculos elementais de fogo azul marcados com silhuetas de crânios."
    },
    /* === ENTREGA 14: Tome of Beasts (Parte 5) === */
    {
      "id": "tob_vine_lord",
      "source": "ToB",
      "priority": 4,
      "name": "Lorde das Vinhas",
      "en": "Vine Lord",
      "size": "Médio",
      "type": "Planta",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "7",
      "ac": 16,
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
        "INT": 14,
        "SAB": 16,
        "CAR": 18
      },
      "saves": {
        "CON": 6,
        "SAB": 6,
        "CAR": 7
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "conditionImmunities": [
        "Cego",
        "Surdo"
      ],
      "senses": "Percepção às Cegas 9 m (18 m na selva natal; cego além); Percepção passiva 13",
      "languages": "Comum",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Andarilho Verde",
          "desc": "Ignora restrições de movimento e danos causados por vegetação rasteira natural."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Regeneração / Mente-Raiz",
          "desc": "Na floresta natal: recupera 10 PV/turno, Percepção às Cegas 18 m, sucesso automático em Percepção e nunca surpreendido."
        },
        {
          "name": "Bolsas de Esporos (1/Semana)",
          "desc": "Planta 1d4 vagens de esporos (TR CON CD 14 ou transforma vítima em Fantoche de Gavinhas em 3 meses)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garras e quatro de Tentáculo (máx. 1 Tentáculo por alvo/turno)."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d6+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 8 (1d6 + 5) Cortante."
        },
        {
          "name": "Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "1d4+5",
          "dmgType": "Cortante",
          "extraDmg": "1d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 7 (1d4 + 5) Cortante mais 3 (1d6) Veneno."
        },
        {
          "name": "Despertar o Verde (1/Dia)",
          "desc": "Anima 1 ou 2 árvores a até 18 m (estatísticas de Ent com INT/CAR 1 e só Pancada) por até 1 dia."
        }
      ],
      "lore": "Soberano vegetal de gavinhas entrelaçadas que expande selvas sobre terras lavradas e converte vítimas em fantoches de gavinhas."
    },
    /* === ENTREGA 15: Tome of Beasts (Parte 6) === */
    {
      "id": "tob_red_hag",
      "source": "ToB",
      "priority": 4,
      "name": "Megera Escarlate",
      "en": "Red Hag",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "7",
      "ac": 15,
      "hp": 119,
      "hpFormula": "14d8 + 56",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 16,
        "CON": 18,
        "INT": 18,
        "SAB": 22,
        "CAR": 15
      },
      "skills": {
        "Arcanismo": 9,
        "Enganação": 5,
        "Intuição": 7,
        "Percepção": 9
      },
      "conditionImmunities": [
        "Enfeitiçado",
        "Envenenado"
      ],
      "senses": "Hemoconsciência 27 m, Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Comum, Druídico, Gigante, Silvestre",
      "habitats": [
        "Costa",
        "Floresta",
        "Pântano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Hemoconsciência",
          "desc": "Sente sangue vivo a 27 m (localização exata a 9 m)."
        }
      ],
      "actions": [
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "3d8+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 17 (3d8 + 4) Cortante."
        },
        {
          "name": "Aura Sifonante (Recarga 5–6)",
          "save": "CON CD 15",
          "dmg": "4d6+4",
          "dmgType": "Necrótico",
          "desc": "Raio 9 m por 3 rodadas: inimigos escolhidos que iniciem turno ali fazem TR CON CD 15 ou sofrem 18 (4d6 + 4) Necrótico (metade em sucesso)."
        },
        {
          "name": "Conjuração (Druida 8º nível)",
          "desc": "Carisma, CD 17 (+9 ataque), sem componentes materiais. Truques: Amizade Animal, Chicote de Espinhos, Rajada de Veneno. 1º (4): Curar Ferimentos, Emaranhar, Falar com Animais. 2º (3): Lâmina Flamejante, Pele-Casca, Restauração Menor. 3º (3): Convocar Relâmpagos, Dissipar Magia, Invocar Animais, Mesclar-se às Rochas. 4º (2): Controlar Água, Dominar Fera, Movimentação Livre, Terreno Alucinatório."
        }
      ],
      "lore": "Ancestral e bela megera milenar praticante de magia druídica de sangue em devoção a Hécate."
    },
    {
      "id": "tob_possessed_pillar",
      "source": "ToB",
      "priority": 4,
      "name": "Pilar Possuído",
      "en": "Possessed Pillar",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "7",
      "ac": 14,
      "hp": 95,
      "hpFormula": "10d10 + 40",
      "initBonus": -1,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 20,
        "DES": 8,
        "CON": 19,
        "INT": 3,
        "SAB": 11,
        "CAR": 1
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
      "senses": "Visão no Escuro 36 m; Percepção passiva 10",
      "languages": "Entende o idioma do criador, mas não fala",
      "habitats": [
        "Deserto",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Armamentos",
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
          "name": "Aparência Falsa",
          "desc": "Imóvel, indistinguível de coluna esculpida."
        },
        {
          "name": "Roubo de Armas",
          "desc": "Acertá-lo com arma metálica corpo a corpo exige TR FOR ou DES CD 15 (atributo do ataque) ou a arma fica magneticamente presa nele."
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
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 18 (3d8 + 5) Concussão."
        }
      ],
      "lore": "Coluna de pedra esculpida com cabeça animal que magnetiza e confisca armas metálicas de invasores de templos."
    },
    {
      "id": "tob_chelicerae",
      "source": "ToB",
      "priority": 4,
      "name": "Quelícera",
      "en": "Chelicerae",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "7",
      "ac": 16,
      "hp": 153,
      "hpFormula": "18d10 + 54",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "climb": 9
      },
      "attrs": {
        "FOR": 22,
        "DES": 17,
        "CON": 17,
        "INT": 14,
        "SAB": 15,
        "CAR": 14
      },
      "saves": {
        "DES": 6,
        "SAB": 5,
        "CAR": 5
      },
      "skills": {
        "Acrobacia": 6,
        "Atletismo": 9,
        "Furtividade": 6,
        "Percepção": 5
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Escalada de Aranha",
          "desc": "Escala paredes e tetos sem teste."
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
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "2d10+6",
          "dmgType": "Perfurante",
          "save": "CON CD 16",
          "desc": "Ataque Corpo a Corpo: +9, alcance 3 m. Acerto: 17 (2d10 + 6) Perfurante, Agarrado (CD 16) e TR CON CD 16 ou Envenenado e Inconsciente perdendo 1d4 FOR/turno por até 4 rodadas (repete TR ao fim do turno)."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "2d8+6",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 3 m. Acerto: 15 (2d8 + 6) Cortante."
        },
        {
          "name": "Conjuração (Mago 8º nível, via Sifão)",
          "desc": "Inteligência, CD 13 (+5 ataque), sem componentes materiais/verbais; gasta espaços de magia (ou 1d4 SAB = +2 espaços/ponto) de vítimas agarradas. Truques: Borrifada Ácida, Golpe Certeiro, Ilusão Menor, Mãos Mágicas. 1º: Detectar Magia, Mãos Flamejantes, Raio Nauseante, Retirada Acelerada. 2º: Imobilizar Pessoa, Invisibilidade, Raio Ardente. 3º: Animar Mortos, Celeridade, Relâmpago. 4º: Assassino Fantasmagórico."
        }
      ],
      "lore": "Aranha aberrante pernalta que caça arcanistas e carrega vítimas agarradas nas mandíbulas como baterias vivas de espaços de magia."
    },
    {
      "id": "tob_risen_reaver",
      "source": "ToB",
      "priority": 4,
      "name": "Salteador Ressuscitado",
      "en": "Risen Reaver",
      "size": "Grande",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "7",
      "ac": 15,
      "hp": 168,
      "hpFormula": "16d10 + 80",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 16,
        "CON": 20,
        "INT": 9,
        "SAB": 7,
        "CAR": 6
      },
      "saves": {
        "DES": 6
      },
      "skills": {
        "Percepção": 1
      },
      "senses": "Visão no Escuro 36 m, Sensor de Vida 36 m; Percepção passiva 11",
      "languages": "Todos os que conhecia em vida",
      "habitats": [
        "Planície",
        "Colina",
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Sensor de Vida",
          "desc": "Detecta automaticamente criaturas vivas a até 36 m (salvo barreiras espessas)."
        },
        {
          "name": "Bote",
          "desc": "Movendo 6 m+ antes de acertar Lâminas, alvo faz TR FOR CD 15 ou Caído (permite ataque extra de Lâminas como Ação Bônus)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Lâminas."
        },
        {
          "name": "Lâminas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d10+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 15 (2d10 + 4) Cortante (+1 por arma absorvida, máx. +3)."
        }
      ],
      "bonusActions": [
        {
          "name": "Arsenal Absorvido / Deslizar",
          "desc": "Absorve arma solta (+1 dano nas Lâminas, máx. +3) ou realiza Correr."
        }
      ],
      "lore": "Guerreiro caído esfolado de quatro pernas laminadas que absorve armas do campo de batalha em sua carne morta."
    },
    /* === ENTREGA 16: Tome of Beasts (Parte 7 + Apêndice A) === */
    {
      "id": "tob_dwarven_ringmage",
      "source": "ToB",
      "priority": 4,
      "name": "Anão Anelomago",
      "en": "Dwarven Ringmage",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Anão",
      "alignment": "Qualquer Alinhamento",
      "cr": "7",
      "ac": 16,
      "hp": 82,
      "hpFormula": "15d8 + 15",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 14,
        "CON": 13,
        "INT": 18,
        "SAB": 12,
        "CAR": 9
      },
      "saves": {
        "CON": 4,
        "INT": 7,
        "SAB": 4
      },
      "skills": {
        "Arcanismo": 7,
        "História": 7
      },
      "resistances": [
        "Veneno"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Anão, Comum",
      "habitats": [
        "Montanha",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Resistência Anã",
          "desc": "Vantagem em salvaguardas contra veneno."
        },
        {
          "name": "Magia Anelar / Cajado Anelar do Foco",
          "desc": "Armazena magias em anéis para aliados ativarem com ação (1/dia armazena magia ≤4º círculo no cajado sem custo extra)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques corpo a corpo."
        },
        {
          "name": "Cajado Anelar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d6",
          "dmgType": "Concussão",
          "desc": "Acerto: 3 (1d6) Concussão."
        },
        {
          "name": "Conjuração (Mago 9º nível)",
          "desc": "Inteligência, CD 15 (+7 ataque). Truques: Golpe Certeiro, Mãos Mágicas, Raio de Fogo, Toque Chocante. 1º (4): Égide, Mísseis Mágicos, Onda Trovejante, Retirada Acelerada. 2º (3): Passo Nebuloso, Teia. 3º (3): Bola de Fogo, Contramagia, Voo. 4º (3): Invisibilidade Maior, Tempestade Glacial. 5º (1): Cone de Frio."
        }
      ],
      "lore": "Mago anão mestre em imbuir feitiços em anéis para armar aliados anões lobos ceifadores em batalha."
    },
    {
      "id": "tob_deathwisp",
      "source": "ToB",
      "priority": 4,
      "name": "Sopro da Morte",
      "en": "Deathwisp",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "7",
      "ac": 15,
      "hp": 82,
      "hpFormula": "11d8 + 33",
      "initBonus": 5,
      "speed": {
        "walk": 0,
        "fly": 18
      },
      "attrs": {
        "FOR": 6,
        "DES": 20,
        "CON": 16,
        "INT": 18,
        "SAB": 16,
        "CAR": 20
      },
      "saves": {
        "DES": 8,
        "CON": 6,
        "SAB": 6
      },
      "skills": {
        "Furtividade": 8,
        "Percepção": 6
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Elétrico",
        "Fogo",
        "Trovão",
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Agarrado",
        "Caído",
        "Contido",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Todos os que conhecia em vida",
      "habitats": [
        "Floresta",
        "Planar (Sombral)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil; sofre 5 (1d10) Energia se terminar turno em objeto."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Tremulação / Salto da Sombra / Aura Antinatural",
          "desc": "Ataques à distância contra ele têm Desvantagem; teleporta até 12 m/dia entre sombras (em múltiplos de 3 m); animais evitam 9 m (Lidar com Animais CD 15)."
        }
      ],
      "actions": [
        {
          "name": "Drenar Vida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "7d8+5",
          "dmgType": "Necrótico",
          "save": "CON CD 15",
          "desc": "Acerto: 36 (7d8 + 5) Necrótico; TR CON CD 15 ou reduz PV máx. igualmente até descanso longo (0 PV máx. mata)."
        },
        {
          "name": "Criar Aparição",
          "desc": "Humanoide morto violentamente há <1 min a até 3 m ergue-se como Aparição sob seu controle (máx. 5)."
        }
      ],
      "lore": "Espírito feérico morto-vivo nascido de morte violenta no Plano das Sombras que se alimenta do fôlego dos vivos."
    },
    {
      "id": "tob_lake_troll",
      "source": "ToB",
      "priority": 4,
      "name": "Troll do Lago",
      "en": "Lake Troll",
      "size": "Grande",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "7",
      "ac": 15,
      "hp": 126,
      "hpFormula": "12d10 + 60",
      "initBonus": 1,
      "speed": {
        "walk": 6,
        "swim": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 13,
        "CON": 20,
        "INT": 8,
        "SAB": 10,
        "CAR": 6
      },
      "skills": {
        "Percepção": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Gigante",
      "habitats": [
        "Costa",
        "Pântano",
        "Subaquático"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Regeneração",
          "desc": "Recupera 10 PV/turno (5 PV se sofreu Frio OU Fogo; 0 PV apenas se sofreu Frio E Fogo)."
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
          "reach": "1,5 m",
          "dmg": "1d8+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 9 (1d8 + 5) Cortante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Perfurante",
          "save": "DES CD 16",
          "desc": "Acerto: 14 (2d8 + 5) Perfurante (2 acertos no mesmo turno: TR DES CD 16 ou arma do alvo sofre -1 cumulativo no dano, destruindo-se em -5)."
        }
      ],
      "lore": "Troll aquático escamoso e astuto cuja regeneração exige dano de Frio e Fogo simultaneamente para ser interrompida."
    },
    {
      "id": "tob_umbral_vampire",
      "source": "ToB",
      "priority": 4,
      "name": "Vampiro do Umbral",
      "en": "Umbral Vampire",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "7",
      "ac": 14,
      "hp": 84,
      "hpFormula": "13d8 + 26",
      "initBonus": 4,
      "speed": {
        "walk": 0,
        "fly": 12
      },
      "attrs": {
        "FOR": 1,
        "DES": 18,
        "CON": 15,
        "INT": 14,
        "SAB": 14,
        "CAR": 19
      },
      "saves": {
        "DES": 7,
        "CAR": 7
      },
      "skills": {
        "Furtividade": 7,
        "Percepção": 5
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
        "Caído",
        "Contido",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Comum, Dialeto do Vazio, Umbralês",
      "habitats": [
        "Subterrâneo",
        "Urbano",
        "Planar (Sombral)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil; sofre 5 (1d10) Energia se terminar turno em objeto."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        }
      ],
      "actions": [
        {
          "name": "Aperto do Umbral",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "4d6+4",
          "dmgType": "Frio",
          "desc": "Acerto: 18 (4d6 + 4) Frio (escondido em sombra/meia-luz: alcance 4,5 m e +4d6 Frio) e reduz FOR em 1d6 até descanso curto/longo (0 FOR mata e cria Sombra em 1d4 h)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 15, sem componentes materiais. À vontade: Reflexos, Transição Planar (Plano das Sombras). 1/dia cada: Perdição (em sombra/meia-luz), Tentáculos Negros."
        }
      ],
      "bonusActions": [
        {
          "name": "Mescla Sombria",
          "desc": "Em meia-luz ou escuridão, realiza Esconder-se mesmo observado."
        }
      ],
      "lore": "Habitante amaldiçoado da Cidade Caída das Sombras incorpóreo que espreita na escuridão drenando força e gerando sombras."
    },
    /* === ENTREGA 17: Tome of Beasts 2 (Parte 1) === */
    {
      "id": "tob2_a_mi_kuk",
      "source": "ToB2",
      "priority": 5,
      "name": "A-mi-kuk",
      "en": "A-mi-kuk",
      "size": "Enorme",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "7",
      "ac": 14,
      "hp": 115,
      "hpFormula": "10d12 + 50",
      "initBonus": -1,
      "speed": {
        "walk": 9,
        "burrow": 6,
        "swim": 12
      },
      "attrs": {
        "FOR": 21,
        "DES": 8,
        "CON": 20,
        "INT": 7,
        "SAB": 14,
        "CAR": 10
      },
      "skills": {
        "Atletismo": 10,
        "Percepção": 5,
        "Furtividade": 2
      },
      "resistances": [
        "Ácido",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Frio"
      ],
      "conditionImmunities": [
        "Paralisado",
        "Contido"
      ],
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 9 m; Percepção passiva 15",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Ártico",
        "Costa",
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Limo Gélido / Prender a Respiração",
          "desc": "Sob Movimentação Livre; tocar/acertar corpo a corpo a 1,5 m ou iniciar turno agarrado causa 7 (2d6) Frio; prende fôlego 30 min."
        },
        {
          "name": "Medo de Fogo",
          "desc": "Não avança para chamas; fogo ou dano ígneo exige TR SAB CD 13 ou Amedrontado até fim do próx. turno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um de Garra Aprisionadora."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 12 (2d6 + 5) Perfurante."
        },
        {
          "name": "Garra Aprisionadora",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "3d8+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 18 (3d8 + 5) Concussão e Agarrado (CD 16; 2 garras)."
        },
        {
          "name": "Estrangular",
          "save": "FOR CD 16",
          "dmg": "6d8",
          "dmgType": "Concussão",
          "desc": "Alvo agarrado faz TR FOR CD 16 ou sofre 27 (6d8) Concussão, sem falar/respirar/conjurar, sufocando e sofrendo 13 (3d8) Concussão/turno (sucesso: metade e solta; máx. 2 Médios ou 1 Grande)."
        }
      ],
      "lore": "Horror viscoso carmesim dos gelos polares coberto de limo congelante que embosca pescadores sob águas geladas, mas teme fogo."
    },
    {
      "id": "tob2_aalpamac",
      "source": "ToB2",
      "priority": 5,
      "name": "Aalpamac",
      "en": "Aalpamac",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "7",
      "ac": 16,
      "hp": 136,
      "hpFormula": "13d12 + 52",
      "initBonus": 0,
      "speed": {
        "walk": 4.5,
        "swim": 15
      },
      "attrs": {
        "FOR": 21,
        "DES": 10,
        "CON": 19,
        "INT": 2,
        "SAB": 16,
        "CAR": 10
      },
      "saves": {
        "CON": 7
      },
      "skills": {
        "Percepção": 6
      },
      "resistances": [
        "Frio"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Nenhum",
      "habitats": [
        "Ártico",
        "Costa",
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Aura de Distorção de Distância",
          "desc": "Iniciar turno a até 18 m exige TR SAB CD 15 ou sofre Desvantagem em ataques e Percepção visual e move no máx. metade do deslocamento até o próx. turno (imune 24h após passar; sentidos cegos/sísmicos/visão verdadeira ignoram)."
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
          "reach": "1,5 m",
          "dmg": "2d10+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 16 (2d10 + 5) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 12 (2d6 + 5) Cortante."
        }
      ],
      "lore": "Predador lacustre quimérico com corpo de truta gigante e cabeça e garras de carcaju que distorce a percepção de distância ao redor."
    },
    {
      "id": "tob2_boreas_chosen",
      "source": "ToB2",
      "priority": 5,
      "name": "Escolhido de Bórea",
      "en": "Boreas' Chosen",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Qualquer Raça",
      "alignment": "Caótico e Mau",
      "cr": "7",
      "ac": 15,
      "hp": 102,
      "hpFormula": "12d8 + 48",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 14,
        "CON": 19,
        "INT": 8,
        "SAB": 14,
        "CAR": 10
      },
      "skills": {
        "Atletismo": 6,
        "Intimidação": 3,
        "Sobrevivência": 5
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Frio"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado"
      ],
      "senses": "Percepção passiva 12",
      "languages": "Comum, Gigante",
      "habitats": [
        "Ártico",
        "Montanha"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Sangue Congelado / Caminhar no Gelo",
          "desc": "Acertá-lo corpo a corpo a 1,5 m causa 4 (1d8) Frio; ignora terreno difícil de neve/gelo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Lança de Gelo."
        },
        {
          "name": "Lança",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 6,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Frio",
          "desc": "Acerto: 6 (1d6 + 3) ou 7 (1d8 + 3) Perfurante + 9 (2d8) Frio (mágica)."
        },
        {
          "name": "Sopro do Vento Norte (Recarga 5–6)",
          "save": "CON CD 15",
          "dmg": "8d6",
          "dmgType": "Frio",
          "desc": "Cone de 4,5 m: TR CON CD 15 ou 28 (8d6) Frio e -3 m deslocamento até fim do próx. turno (falha por 5+ Petrificado em gelo até fim do próx. turno; metade em sucesso)."
        }
      ],
      "lore": "Campeão bárbaro marcado por runas invernais de Bórea cujo sangue congelado fere quem o acerta em combate próximo."
    },
    {
      "id": "tob2_avalanche_screamer",
      "source": "ToB2",
      "priority": 5,
      "name": "Gritador de Avalanche",
      "en": "Avalanche Screamer",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "7",
      "ac": 15,
      "hp": 133,
      "hpFormula": "14d10 + 56",
      "initBonus": -1,
      "speed": {
        "walk": 12,
        "burrow": 6,
        "climb": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 9,
        "CON": 19,
        "INT": 5,
        "SAB": 12,
        "CAR": 8
      },
      "saves": {
        "SAB": 4
      },
      "skills": {
        "Atletismo": 7,
        "Furtividade": 5
      },
      "resistances": [
        "Frio"
      ],
      "immunities": [
        "Concussão",
        "Trovão"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Caído"
      ],
      "senses": "Sentido Sísmico 18 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Ártico",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Camuflagem na Neve",
          "desc": "Vantagem em Furtividade em terreno nevado."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e dois de Perna."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Trovão",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante mais 7 (2d6) Trovão."
        },
        {
          "name": "Perna",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 11 (2d6 + 4) Perfurante (crítico em Médio ou menor empala: Agarrado [CD 15], Contido e 3 [1d6] Perfurante/turno; máx. 4; solta com Ação Bônus)."
        },
        {
          "name": "Grito (Recarga 5–6)",
          "save": "DES CD 15",
          "dmg": "6d8",
          "dmgType": "Trovão",
          "desc": "Cone de 9 m: TR DES CD 15 ou 27 (6d8) Trovão e Surdo 1 h (metade sem surdez em sucesso; pode causar avalanches)."
        }
      ],
      "lore": "Predador primordial de patas de pingente de gelo que provoca avalanches com seus gritos e caça sobreviventes pelas vibrações."
    },
    /* === ENTREGA 18: Tome of Beasts 2 (Parte 2) === */
    {
      "id": "tob2_chatterlome",
      "source": "ToB2",
      "priority": 5,
      "name": "Chatterlome",
      "en": "Chatterlome",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "7",
      "ac": 16,
      "hp": 93,
      "hpFormula": "11d8 + 44",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 18,
        "CON": 18,
        "INT": 11,
        "SAB": 14,
        "CAR": 10
      },
      "saves": {
        "SAB": 5,
        "CAR": 3
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 7
      },
      "resistances": [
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
      "senses": "Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Abissal, Comum, Infernal, Telepatia 18 m",
      "habitats": [
        "Urbano",
        "Planar (Nove Infernos)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz quatro ataques de Formão."
        },
        {
          "name": "Formão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 11 (2d6 + 4) Cortante."
        },
        {
          "name": "Teleporte de Caixa",
          "desc": "Teleporta-se até 36 m para dentro de caixa/baú/armário de madeira (pode Esconder-se como Ação Bônus; ou retorna aos Infernos)."
        }
      ],
      "lore": "Diabo das caixas de quatro braços e ferramentas de carpintaria que atende amantes traídos cobrando corações por vingança."
    },
    {
      "id": "tob2_crystalline_monolith",
      "source": "ToB2",
      "priority": 5,
      "name": "Monólito Cristalino",
      "en": "Crystalline Monolith",
      "size": "Enorme",
      "type": "Aberração",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "7",
      "ac": 15,
      "hp": 123,
      "hpFormula": "13d12 + 39",
      "initBonus": 0,
      "speed": {
        "walk": 0,
        "fly": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 10,
        "CON": 16,
        "INT": 19,
        "SAB": 17,
        "CAR": 17
      },
      "skills": {
        "Arcanismo": 7,
        "História": 7,
        "Intuição": 6,
        "Natureza": 7,
        "Percepção": 6
      },
      "resistances": [
        "Frio",
        "Fogo"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Cego",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído"
      ],
      "senses": "Percepção às Cegas 36 m (cego além disso); Percepção passiva 16",
      "languages": "Dialeto Obscuro, Subcomum, Telepatia 36 m",
      "habitats": [
        "Subterrâneo",
        "Montanha"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Aparência Falsa / Mente Poderosa",
          "desc": "Imóvel parece cristal gigante; Vantagem em testes e TR de Inteligência."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pancada (acertar ambos em Grande ou menor: TR CON CD 14 ou Contido cristalizando, repetindo no próx. turno ou Petrificado) ou dois de Lança Mental."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "2d8+2",
          "dmgType": "Concussão",
          "desc": "Acerto: 11 (2d8 + 2) Concussão."
        },
        {
          "name": "Lança Mental",
          "atkType": "Mágico à Distância",
          "atkBonus": 7,
          "range": "9 m",
          "dmg": "4d6",
          "dmgType": "Psíquico",
          "desc": "Acerto: 14 (4d6) Psíquico."
        },
        {
          "name": "Explosão Psíquica (Recarga 5–6)",
          "save": "INT CD 15",
          "dmg": "8d6",
          "dmgType": "Psíquico",
          "desc": "Cone de 9 m: TR INT CD 15 ou 28 (8d6) Psíquico e Atordoado 1 min (repete TR ao fim do turno)."
        },
        {
          "name": "Conjuração Inata (Psiônica)",
          "desc": "Inteligência, CD 15, sem componentes. À vontade: Detectar Magia, Detectar Pensamentos, Mãos Mágicas, Imagem Silenciosa. 3/dia cada: Clarividência, Padrão Hipnótico, Nuvem Fétida, Telecinese. 1/dia cada: Confusão, Dominar Pessoa, Sugestão."
        }
      ],
      "legendaryActions": [
        {
          "name": "Detectar",
          "cost": 1,
          "desc": "Faz um teste de Percepção."
        },
        {
          "name": "Teleporte (2 Ações)",
          "cost": 2,
          "desc": "Teleporta-se até 36 m para espaço visível."
        },
        {
          "name": "Conjurar Magia (3 Ações)",
          "cost": 3,
          "desc": "Conjura uma de suas magias inatas."
        }
      ],
      "lairActions": [
        "Duplicata Ilusória (Iniciativa 20): cria cópia intangível (11+ no d20 desvia ataques; Investigação CD 15 revela).",
        "Vibração Sísmica: criaturas no chão a 18 m fazem TR DES CD 15 ou caem Caídas.",
        "Estilhaços Cristalinos: dispara 2 ataques à distância (+3, 18 m) causando 1d4 Perfurante + 1d4 Psíquico cada."
      ],
      "lore": "Filósofo silicatado colossal que cultiva jardins subterrâneos de cristal e petrifica ladrões de gemas com poder psiônico."
    },
    /* === ENTREGA 19: Tome of Beasts 2 (Parte 3) === */
    {
      "id": "tob2_vine_drake",
      "source": "ToB2",
      "priority": 5,
      "name": "Draco de Vinhas",
      "en": "Vine Drake",
      "size": "Médio",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro",
      "cr": "7",
      "ac": 16,
      "hp": 105,
      "hpFormula": "14d8 + 42",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "climb": 15
      },
      "attrs": {
        "FOR": 18,
        "DES": 15,
        "CON": 16,
        "INT": 11,
        "SAB": 12,
        "CAR": 14
      },
      "saves": {
        "CON": 6,
        "SAB": 4
      },
      "skills": {
        "Atletismo": 7,
        "Natureza": 3,
        "Percepção": 4,
        "Furtividade": 5
      },
      "resistances": [
        "Concussão/Perfurante não mágicos"
      ],
      "senses": "Visão no Escuro 27 m; Percepção passiva 14",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Pântano",
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Corpo Espinhoso / Falar com Plantas",
          "desc": "Tocar/acertar corpo a corpo a 1,5 m causa 4 (1d8) Perfurante; comunica-se com plantas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida, uma Garra e um Chicote de Vinhas."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "1d8 Veneno",
          "save": "CON CD 14",
          "desc": "Acerto: 8 (1d8 + 4) Perfurante + 4 (1d8) Veneno; TR CON CD 14 ou Envenenado 1 min."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (1d6 + 4) Cortante."
        },
        {
          "name": "Chicote de Vinhas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "1d8+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 8 (1d8 + 4) Concussão; Médio ou menor fica Agarrado (CD 15) e Contido."
        },
        {
          "name": "Sopro Ácido (Recarga 5–6)",
          "save": "DES CD 14",
          "dmg": "5d8",
          "dmgType": "Ácido",
          "desc": "Linha de 9 m × 1,5 m: TR DES CD 14 ou 22 (5d8) Ácido (metade em sucesso)."
        },
        {
          "name": "Conjuração Inata (2/Dia)",
          "desc": "Conjura Emaranhar (Carisma, sem componentes materiais)."
        }
      ],
      "lore": "Draco pantaneiro sem voo coberto de cipós espinhosos que extorque esmeraldas e pedras verdes de viajantes."
    },
    {
      "id": "tob2_fire_infused_water_elemental",
      "source": "ToB2",
      "priority": 5,
      "name": "Elemental de Água Infundida em Fogo",
      "en": "Fire-Infused Water Elemental",
      "size": "Enorme",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "7",
      "ac": 14,
      "hp": 138,
      "hpFormula": "12d12 + 60",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "swim": 27
      },
      "attrs": {
        "FOR": 20,
        "DES": 14,
        "CON": 20,
        "INT": 5,
        "SAB": 10,
        "CAR": 8
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Agarrado",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído",
        "Contido",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Aquan",
      "habitats": [
        "Montanha",
        "Ártico",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Forma de Água",
          "desc": "Entra e para no espaço de inimigos; atravessa frestas de 2,5 cm."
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
          "dmg": "2d10+5",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Fogo",
          "desc": "Acerto: 16 (2d10 + 5) Concussão mais 7 (2d6) Fogo."
        },
        {
          "name": "Escaldar (Recarga 6)",
          "save": "DES CD 12",
          "dmg": "6d6",
          "dmgType": "Fogo",
          "desc": "Cone de 9 m de água fervente: TR DES CD 12 ou 21 (6d6) Fogo e Caído (metade sem cair em sucesso)."
        }
      ],
      "lore": "Pilar de água fervente e vapor nascido na fronteira entre os planos do Fogo e da Água que guarda fontes termais e gêiseres."
    },
    {
      "id": "tob2_ophio_fungus",
      "source": "ToB2",
      "priority": 5,
      "name": "Fungo Ophio",
      "en": "Ophio Fungus",
      "size": "Enorme",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "7",
      "ac": 14,
      "hp": 119,
      "hpFormula": "14d12 + 28",
      "initBonus": -2,
      "speed": {
        "walk": 3
      },
      "attrs": {
        "FOR": 10,
        "DES": 6,
        "CON": 14,
        "INT": 20,
        "SAB": 17,
        "CAR": 17
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Concussão",
        "Perfurante"
      ],
      "immunities": [
        "Veneno",
        "Psíquico"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Amedrontado",
        "Envenenado",
        "Caído"
      ],
      "senses": "Percepção às Cegas 36 m (cego além disso); Percepção passiva 13",
      "languages": "Dialeto do Vazio, Telepatia 36 m",
      "habitats": [
        "Subterrâneo",
        "Planar (Plano Astral)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Secreção Hipnótica",
          "desc": "Iniciar turno a 9 m (se respira) exige TR CAR CD 15 ou Enfeitiçado por 1 h como amigo (ficar 1 h inteiro infecta com Esporos Ophio; imune 24h após passar)."
        }
      ],
      "actions": [
        {
          "name": "Liberar Esporos",
          "save": "CON CD 15",
          "dmg": "4d6",
          "dmgType": "Veneno",
          "desc": "Até 3 alvos que respirem a 9 m: TR CON CD 15 ou 14 (4d6) Veneno e Esporos Ophio (descanso longo: TR CON CD 15 ou +1 exaustão; com 2 níveis entra no estágio 2 e próx. falha vira escravo total do fungo; metade sem infectar)."
        }
      ],
      "lore": "Fungo parasita púrpura das cavernas de Leng dotado de intelecto genial que escraviza humanoides por telepatia planar para se disseminar."
    },
    {
      "id": "tob2_fey_revenant",
      "source": "ToB2",
      "priority": 5,
      "name": "Regresso Feérico",
      "en": "Fey Revenant",
      "size": "Grande",
      "type": "Feérico",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "7",
      "ac": 19,
      "hp": 161,
      "hpFormula": "17d10 + 68",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 18,
        "CON": 18,
        "INT": 10,
        "SAB": 14,
        "CAR": 14
      },
      "saves": {
        "DES": 7
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 7
      },
      "resistances": [
        "Concussão",
        "Perfurante"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Comum, Élfico, Umbral",
      "habitats": [
        "Floresta",
        "Subterrâneo",
        "Planar (Sombral)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Visão Sombria / Corpo Espinhoso",
          "desc": "Enxerga em escuridão mágica; tocar/acertar corpo a corpo a 1,5 m causa 4 (1d8) Perfurante."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Espada Curta ou Arco Longo (pode trocar um por Aperto da Rainha)."
        },
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Veneno",
          "desc": "Acerto: 7 (1d6 + 4) Perfurante mais 3 (1d6) Veneno."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "36/180 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Veneno",
          "desc": "Acerto: 8 (1d8 + 4) Perfurante mais 3 (1d6) Veneno."
        },
        {
          "name": "Aperto da Rainha",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "9/18 m",
          "dmg": "2d6/turno",
          "dmgType": "Frio",
          "desc": "Alvo Contido em sombra gélida sofrendo 7 (2d6) Frio/turno (FOR CD 15 ou destruir [CA 10, 5 PV] solta; variante do Rei da Lua usa Medo do Rei: 18 m, TR SAB CD 13 ou Amedrontado 1 min sofrendo 2d6 Radiante/turno)."
        }
      ],
      "bonusActions": [
        {
          "name": "Viajante das Sombras (4/Dia)",
          "desc": "Em sombra/meia-luz/escuridão, teleporta até 9 m em fumaça negra."
        }
      ],
      "lore": "Feérico sombrio abençoado com corpo inferior de aranha ou inseto e pele espinhosa a serviço da Rainha da Noite ou do Rei da Lua."
    },
    {
      "id": "tob2_eonic_savant",
      "source": "ToB2",
      "priority": 5,
      "name": "Sábio Eônico",
      "en": "Eonic Savant",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Humano",
      "alignment": "Neutro",
      "cr": "7",
      "ac": 13,
      "hp": 115,
      "hpFormula": "16d8 + 43",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 9,
        "DES": 16,
        "CON": 16,
        "INT": 20,
        "SAB": 11,
        "CAR": 15
      },
      "saves": {
        "SAB": 3
      },
      "skills": {
        "Arcanismo": 8,
        "História": 8,
        "Percepção": 3,
        "Persuasão": 5
      },
      "conditionImmunities": [
        "Amedrontado"
      ],
      "senses": "Percepção passiva 13",
      "languages": "Comum, Eônico, Gigante, Silvestre",
      "habitats": [
        "Urbano",
        "Planar (Plano Astral)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Passado e Futuro, Presente",
          "desc": "Concentra-se em 2 magias simultâneas; ao sofrer ataque rola 1d6 (1–4 atinge um eco temporal reduzindo o dano à metade)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Cajado Distorcedor do Tempo."
        },
        {
          "name": "Cajado Distorcedor do Tempo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Energia",
          "desc": "Acerto: 6 (1d6 + 3) Concussão mais 7 (2d6) Energia."
        },
        {
          "name": "Conjuração (Mago 9º nível)",
          "desc": "Inteligência, CD 15 (+8 ataque). Truques: Raio de Fogo, Luz, Mãos Mágicas, Prestidigitação Arcana. 1º (4): Detectar Magia, Armadura Arcana (CA 16), Mísseis Mágicos, Sono. 2º (3): Aumentar/Reduzir, Lufada de Vento, Passo Nebuloso. 3º (3): Contramagia, Bola de Fogo, Voo. 4º (3): Olho Arcano, Confusão, Porta Dimensional. 5º (1): Mão Arcana."
        }
      ],
      "bonusActions": [
        {
          "name": "Emendar o Tempo",
          "save": "CAR CD 15",
          "desc": "Alvo a 9 m: aliado ganha Vantagem no próx. ataque com arma; inimigo faz TR CAR CD 15 ou Desvantagem no próx. ataque com arma."
        }
      ],
      "lore": "Cronomante acompanhado por seus ecos do passado e futuro capaz de manter duas concentrações simultâneas e dividir danos."
    },
    /* === ENTREGA 20: Tome of Beasts 2 (Parte 4) === */
    {
      "id": "tob2_giant_husk",
      "source": "ToB2",
      "priority": 5,
      "name": "Casca Gigante",
      "en": "Giant Husk",
      "size": "Enorme",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "7",
      "ac": 9,
      "hp": 76,
      "hpFormula": "8d12 + 24",
      "initBonus": -1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 8,
        "CON": 16,
        "INT": 5,
        "SAB": 7,
        "CAR": 5
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 8",
      "languages": "Entende os idiomas que conhecia em vida, mas não fala",
      "habitats": [
        "Subterrâneo",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Amorfo / Transferência de Dano",
          "desc": "Passa por 2,5 cm; metade do dano sofrido é dividida entre todas as criaturas agarradas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Sufocar."
        },
        {
          "name": "Sufocar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "3d6+4/turno",
          "dmgType": "Concussão",
          "desc": "Enorme ou menor fica Agarrado (CD 14), Contido, Cego, sufocando e sofre 14 (3d6 + 4) Concussão/turno (segura 1 Enorme, 2 Grandes ou 4 Médios/menores)."
        }
      ],
      "lore": "Pele e musculatura desossadas de um gigante capaz de envolver até quatro aventureiros ao mesmo tempo."
    },
    {
      "id": "tob2_graveyard_dragon",
      "source": "ToB2",
      "priority": 5,
      "name": "Dragão de Cemitério",
      "en": "Graveyard Dragon",
      "size": "Grande",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "7",
      "ac": 16,
      "hp": 127,
      "hpFormula": "15d10 + 45",
      "initBonus": 0,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 16,
        "DES": 10,
        "CON": 17,
        "INT": 10,
        "SAB": 11,
        "CAR": 13
      },
      "saves": {
        "CON": 6,
        "SAB": 3,
        "CAR": 4
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 3
      },
      "resistances": [
        "Necrótico",
        "Tipo elemental do sopro"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 36 m; Percepção passiva 13",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Subterrâneo",
        "Deserto",
        "Montanha"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Aura Elemental / Aparência Falsa",
          "desc": "No início do turno dele, criaturas a 1,5 m sofrem 4 (1d8) do tipo do sopro; imóvel parece pilha de ossos."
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
          "extraDmg": "1d8 Elemental",
          "desc": "Acerto: 14 (2d10 + 3) Perfurante + 4 (1d8) do tipo elemental do sopro."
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
          "name": "Arma de Sopro (Recarga 5–6)",
          "save": "DES CD 14",
          "dmg": "9d8",
          "dmgType": "Variável",
          "desc": "TR DES CD 14 ou 40 (9d8) dano (metade em sucesso): Negro (linha 9 m Ácido), Azul (linha 9 m Elétrico), Verde (cone 9 m Veneno), Vermelho (cone 9 m Fogo) ou Branco (cone 9 m Frio)."
        }
      ],
      "bonusActions": [
        {
          "name": "Reorganizar Ossos",
          "desc": "Comprime-se para passar por espaços de 30 cm sem atacar corpo a corpo, ou remonta-se."
        }
      ],
      "lore": "Esqueleto dracônico envolto em nimbo elemental nascido em cemitérios de dragões que reorganiza seus ossos para passar por frestas."
    },
    {
      "id": "tob2_lambent_witchfyre",
      "source": "ToB2",
      "priority": 5,
      "name": "Fogo-Bruxo Lambente",
      "en": "Lambent Witchfyre",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "7",
      "ac": 15,
      "hp": 110,
      "hpFormula": "13d10 + 39",
      "initBonus": 3,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 17,
        "INT": 2,
        "SAB": 11,
        "CAR": 1
      },
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Exaustão",
        "Amedrontado",
        "Envenenado",
        "Caído"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Absorção de Fogo / Forma de Fogo / Iluminação",
          "desc": "Dano de Fogo a cura igualmente; passa por 2,5 cm, toca/atravessa causando 5 (1d10) Fogo e incendiando; luz plena 9 m + meia-luz 9 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Toque Flamejante."
        },
        {
          "name": "Toque Flamejante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "3d6+3",
          "dmgType": "Fogo",
          "desc": "Acerto: 13 (3d6 + 3) Fogo e incendeia (5 [1d10] Fogo/turno até ação para apagar; matar cura PV igual ao dano e reduz corpo e itens mundanos a cinzas — só Ressurreição/Desejo restaura)."
        }
      ],
      "lore": "Chama azul líquida viva que desliza pelo chão das cavernas devorando matéria orgânica e absorvendo fogo como cura."
    },
    {
      "id": "tob2_haleshi",
      "source": "ToB2",
      "priority": 5,
      "name": "Haleshi",
      "en": "Haleshi",
      "size": "Grande",
      "type": "Feérico",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "7",
      "ac": 17,
      "hp": 123,
      "hpFormula": "13d10 + 52",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "swim": 12
      },
      "attrs": {
        "FOR": 16,
        "DES": 16,
        "CON": 18,
        "INT": 14,
        "SAB": 17,
        "CAR": 19
      },
      "saves": {
        "DES": 6,
        "CAR": 7
      },
      "skills": {
        "Intuição": 9,
        "Natureza": 5,
        "Percepção": 6,
        "Persuasão": 7
      },
      "resistances": [
        "Frio"
      ],
      "conditionImmunities": [
        "Enfeitiçado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Aquan, Comum, Élfico, Silvestre",
      "habitats": [
        "Costa",
        "Subaquático",
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Defesa Encantadora",
          "desc": "Soma modificador de Carisma à CA sem armadura (já incluso)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Toque Estupefaciente."
        },
        {
          "name": "Toque Estupefaciente",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "3d8+3",
          "dmgType": "Psíquico",
          "save": "INT CD 15",
          "desc": "Acerto: 16 (3d8 + 3) Psíquico; TR INT CD 15 ou Incapacitado até fim do próx. turno."
        },
        {
          "name": "Teleporte de Marisco (3/Dia)",
          "desc": "Amplia um molusco a 1,5 m que engole e teleporta o haleshi + até 3 aliados a qualquer corpo d'água já visitado."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 15, sem componentes materiais. 3/dia cada: Enfeitiçar Pessoa, Invisibilidade (pessoal). 1/dia cada: Imagem Maior, Caminhar sobre as Águas, Zona da Verdade."
        }
      ],
      "reactions": [
        {
          "name": "Escudo de Água (Recarga 5–6)",
          "desc": "A 1,5 m de 4 L+ de água: +3 CA contra um ataque ou anula todo dano de Fogo de um ataque/magia."
        }
      ],
      "lore": "Diplomata e juiz feérico incorruptível com cabeça de cavala que media disputas entre feéricos terrestres e aquáticos e adora tortas de frutas."
    },
    /* === ENTREGA 21: Tome of Beasts 2 (Parte 6) === */
    {
      "id": "tob2_mangrove_treant",
      "source": "ToB2",
      "priority": 5,
      "name": "Ente do Mangue",
      "en": "Mangrove Treant",
      "size": "Enorme",
      "type": "Planta",
      "tag": "",
      "alignment": "Neutro",
      "cr": "7",
      "ac": 15,
      "hp": 136,
      "hpFormula": "13d12 + 52",
      "initBonus": -2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 7,
        "CON": 19,
        "INT": 12,
        "SAB": 15,
        "CAR": 12
      },
      "skills": {
        "Atletismo": 8,
        "Natureza": 4
      },
      "senses": "Percepção passiva 12",
      "languages": "Comum, Dracônico, Druídico, Silvestre",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aparência Falsa / Raízes Firmes / Monstro de Cerco / Espiões Miúdos",
          "desc": "Imóvel parece mangue comum; Vantagem contra ficar Caído; dobro de dano a estruturas; comunica-se com mosquitos dando Vantagem em Percepção em 18 m."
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
          "reach": "3 m",
          "dmg": "3d8+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 18 (3d8 + 5) Concussão."
        },
        {
          "name": "Mosquitos do Mangue",
          "desc": "Convoca 1 Enxame de Insetos (voo 9 m) aliado dos galhos por 1 dia (máx. 1 ativo)."
        }
      ],
      "lore": "Conjunto senciente de mangues venerado por povo-lagarto que usa mosquitos espiões para vigiar seu bosque pantaneiro."
    },
    {
      "id": "tob2_swamp_lily",
      "source": "ToB2",
      "priority": 5,
      "name": "Lírio do Pântano",
      "en": "Swamp Lily",
      "size": "Médio",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "7",
      "ac": 15,
      "hp": 136,
      "hpFormula": "16d8 + 64",
      "initBonus": -1,
      "speed": {
        "walk": 4.5
      },
      "attrs": {
        "FOR": 16,
        "DES": 9,
        "CON": 18,
        "INT": 4,
        "SAB": 12,
        "CAR": 17
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Cego",
        "Surdo",
        "Envenenado"
      ],
      "senses": "Sentido Sísmico 18 m (cego além disso); Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Raiz."
        },
        {
          "name": "Raiz",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "2d8+3",
          "dmgType": "Concussão",
          "extraDmg": "3d6 Veneno",
          "save": "CON CD 15",
          "desc": "Acerto: 12 (2d8 + 3) Concussão + 10 (3d6) Veneno (TR CON CD 15 metade)."
        },
        {
          "name": "Discernir Preferências Alimentares",
          "save": "SAB CD 15",
          "desc": "Lê a comida favorita de criaturas a 18 m: TR SAB CD 15 ou Desvantagem contra Banquete Falso."
        },
        {
          "name": "Banquete Falso",
          "save": "SAB CD 15",
          "dmg": "6d6",
          "dmgType": "Veneno",
          "desc": "Ilusão de banquete a 1,5 m (mantida com Ação Bônus): quem vê em 18 m faz TR SAB CD 15 ou fica Enfeitiçado/Incapacitado marchando para comer (iniciar turno a 1,5 m: TR CON CD 15 ou 21 [6d6] Veneno e Envenenado 1 min)."
        }
      ],
      "lore": "Flor alaranjada ambulante que lê mentes para iludir viajantes famintos com um banquete feito de suas raízes venenosas."
    },
    {
      "id": "tob2_repository",
      "source": "ToB2",
      "priority": 5,
      "name": "Repositório",
      "en": "Repository",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "7",
      "ac": 15,
      "hp": 110,
      "hpFormula": "13d8 + 52",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 10,
        "CON": 18,
        "INT": 16,
        "SAB": 12,
        "CAR": 6
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos (exceto adamante)"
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
        "Petrificado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 11",
      "languages": "Todos",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Arcano",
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
          "name": "Autodestruição",
          "desc": "Ao cair a 0 PV explode em 6 m (TR DES CD 15 ou 14 [4d6] Concussão, metade em sucesso), deixando o cofre piramidal."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Talho."
        },
        {
          "name": "Talho",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 13 (2d8 + 4) Concussão."
        },
        {
          "name": "Chicote de Linguagem (Recarga 5–6)",
          "save": "INT CD 15",
          "dmg": "4d6",
          "dmgType": "Psíquico",
          "desc": "Cone de 9 m: TR INT CD 15 ou 14 (4d6) Psíquico e Incapacitado 1 min (metade sem incapacitar)."
        }
      ],
      "lore": "Pirâmide mecânica dourada criada em Leng com uma bolsa extradimensional no peito (dura 1 h após sua destruição) para guardar segredos e ferramentas."
    },
    {
      "id": "tob2_sarsaok",
      "source": "ToB2",
      "priority": 5,
      "name": "Sarsaok",
      "en": "Sarsaok",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "7",
      "ac": 17,
      "hp": 136,
      "hpFormula": "13d12 + 52",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 21,
        "DES": 12,
        "CON": 18,
        "INT": 3,
        "SAB": 12,
        "CAR": 8
      },
      "skills": {
        "Percepção": 4
      },
      "vulnerabilities": [
        "Frio"
      ],
      "resistances": [
        "Perfurante"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Montanha",
        "Colina"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Investida / Chifres Divinos / Corpo Aquecido",
          "desc": "Investida 6 m+ dá +3d8 Perfurante e TR FOR CD 15 ou Caído; Chifrada mágica ignora resistência a Perfurante/Fogo; tocar/acertar a 1,5 m causa 3 (1d6) Fogo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Chifrada e um Casco."
        },
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "3d8+5",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Fogo",
          "desc": "Acerto: 18 (3d8 + 5) Perfurante + 3 (1d6) Fogo (mágica, ignora res. a Perfurante/Fogo; após Investida de 6 m+: +13 [3d8] Perf. e TR FOR CD 15 ou Caído)."
        },
        {
          "name": "Cascos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Concussão",
          "extraDmg": "1d6 Fogo",
          "desc": "Acerto: 12 (2d6 + 5) Concussão mais 3 (1d6) Fogo."
        },
        {
          "name": "Expurgo Imolador (Recarga 5–6)",
          "save": "DES CD 15",
          "dmg": "6d6",
          "dmgType": "Fogo",
          "desc": "Cone de 9 m de sangue fervente: TR DES CD 15 ou 21 (6d6) Fogo (metade em sucesso)."
        }
      ],
      "lore": "Boi vulcânico pacífico de seis chifres e pele metálica descendente do boi celestial Hadhayosh que pasta obsidiana e magma."
    },
    {
      "id": "tob2_shurale",
      "source": "ToB2",
      "priority": 5,
      "name": "Shurale",
      "en": "Shurale",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "7",
      "ac": 14,
      "hp": 105,
      "hpFormula": "14d8 + 42",
      "initBonus": 4,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 19,
        "CON": 16,
        "INT": 12,
        "SAB": 15,
        "CAR": 18
      },
      "saves": {
        "DES": 7,
        "SAB": 5,
        "CAR": 7
      },
      "skills": {
        "Acrobacia": 10,
        "Enganação": 7,
        "Percepção": 5,
        "Persuasão": 7
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Enfeitiçado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Individual",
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
          "name": "Regeneração Alegre",
          "desc": "Cura 5 PV/turno por criatura a 9 m incapacitada por Cócegas (+15 PV temp. se morrer rindo)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Cócegas e faz uma Chifrada e dois Machados de Batalha."
        },
        {
          "name": "Machado de Batalha",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 8 (1d8 + 4) ou 9 (1d10 + 4) Cortante (mágico)."
        },
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante."
        },
        {
          "name": "Cócegas",
          "save": "SAB CD 15",
          "desc": "Alvo a 1,5 m: TR SAB CD 15 ou ri incontrolavelmente por 1 min (Caído, Incapacitado, desl. 0; 3 falhas exigem TR CON CD 15 ou cai a 0 PV morrendo; imune 24h após passar)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 15, sem componentes materiais. À vontade: Luzes Dançantes, Invisibilidade (pessoal), Ilusão Menor. 3/dia cada: Detectar Pensamentos, Imagem Maior, Passo Nebuloso. 1/dia: Confusão."
        }
      ],
      "lore": "Feérico sádico semelhante a um sátiro de um chifre que regenera vida ouvindo vítimas rirem até os órgãos romperem."
    },
    {
      "id": "tob2_silenal",
      "source": "ToB2",
      "priority": 5,
      "name": "Silenal",
      "en": "Silenal",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "7",
      "ac": 14,
      "hp": 117,
      "hpFormula": "18d6 + 54",
      "initBonus": 4,
      "speed": {
        "walk": 7.5
      },
      "attrs": {
        "FOR": 10,
        "DES": 18,
        "CON": 16,
        "INT": 10,
        "SAB": 13,
        "CAR": 19
      },
      "saves": {
        "CAR": 7
      },
      "skills": {
        "Percepção": 4,
        "Persuasão": 7,
        "Furtividade": 7
      },
      "conditionImmunities": [
        "Enfeitiçado",
        "Envenenado"
      ],
      "senses": "Percepção passiva 14",
      "languages": "Comum",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Parceiro de Copo / Clareza Ébria",
          "desc": "Beber com ele dá Vantagem contra Enfeitiçado/Envenenado por 1 h (vira Desv. se o atacar); a 1,5 m de álcool ganha Visão Verdadeira 27 m e vê portas secretas mágicas em 9 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques."
        },
        {
          "name": "Caneca",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Veneno",
          "save": "CON CD 15",
          "desc": "Acerto: 7 (1d6 + 4) Concussão + 7 (2d6) Veneno; TR CON CD 15 ou Envenenado 1 min."
        },
        {
          "name": "Dardos",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "6/12 m",
          "dmg": "4d4+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 14 (4d4 + 4) Perfurante."
        },
        {
          "name": "Causar Tumulto (1/Dia)",
          "desc": "Incita clientes a 18 m em briga de taverna (4d4 Plebeus ou 1 Briga de Taverna) por 10 min sem atacar o silenal."
        }
      ],
      "bonusActions": [
        {
          "name": "Esconder na Briga / Coragem Líquida (Recarga 4–6)",
          "desc": "Esconde-se a 3 m de 2 combatentes; bebe álcool próximo ganhando 10 (3d6) PV temporários por 1 min."
        }
      ],
      "lore": "Espírito travesso adotante de tavernas que dá péssimos conselhos só para ouvir histórias dramáticas depois e ganha Visão Verdadeira perto de álcool."
    },
    {
      "id": "tob2_ulnorya",
      "source": "ToB2",
      "priority": 5,
      "name": "Ulnorya",
      "en": "Ulnorya",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "7",
      "ac": 14,
      "hp": 119,
      "hpFormula": "14d10 + 42",
      "initBonus": 4,
      "speed": {
        "walk": 15,
        "climb": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 18,
        "CON": 17,
        "INT": 12,
        "SAB": 10,
        "CAR": 14
      },
      "saves": {
        "DES": 7,
        "CON": 6
      },
      "skills": {
        "Acrobacia": 7,
        "Atletismo": 5,
        "Percepção": 6,
        "Furtividade": 10
      },
      "resistances": [
        "Concussão"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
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
          "name": "Couro Fotoadaptável",
          "desc": "Fica Invisível se não se moveu no turno anterior."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida, uma Garra e dois Tentáculos."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "save": "CON CD 15",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante; TR CON CD 15 ou 7 (2d6) Veneno (reduzir a 0 PV deixa estável, Envenenado e Paralisado 1 h)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 11 (2d6 + 4) Perfurante."
        },
        {
          "name": "Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "1d4+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 5 (1d4 + 3) Concussão."
        },
        {
          "name": "Replicar (1/Dia)",
          "desc": "Divide-se em 2 cópias idênticas (metade dos PV cada, mesma iniciativa) por 1 h; a 1,5 m podem recombinar como Reação somando PV."
        }
      ],
      "lore": "Aberração híbrida de polvo, aranha e escorpião que fica invisível parada, divide-se em duas e implanta ovos em presas envenenadas."
    },
    {
      "id": "tob2_vallowex",
      "source": "ToB2",
      "priority": 5,
      "name": "Vallowex",
      "en": "Vallowex",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "7",
      "ac": 14,
      "hp": 123,
      "hpFormula": "13d10 + 52",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 10,
        "CON": 18,
        "INT": 5,
        "SAB": 12,
        "CAR": 5
      },
      "saves": {
        "SAB": 4
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 6
      },
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Aura de Sede / Camuflagem Subaquática",
          "desc": "Iniciar turno a 9 m exige TR CON CD 15 ou Desv. próx. ataque/teste (+1 exaustão/min na aura, curada bebendo 500 ml de água); Vantagem em Furtividade submerso."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Língua Espinhosa e uma Cauda."
        },
        {
          "name": "Língua Espinhosa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "4,5 m",
          "dmg": "2d8+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 14 (2d8 + 5) Perfurante, Agarrado (CD 15) e Contido."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d10+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 16 (2d10 + 5) Concussão."
        },
        {
          "name": "Engolir",
          "desc": "Ataca alvo Médio/menor agarrado com Língua Espinhosa engolindo-o: Cego, Contido, 10 (3d6) Ácido/turno (15+ dano interno exige TR CON CD 15 para não regurgitar; máx. 1)."
        },
        {
          "name": "Liberar Ovos (1/Semana)",
          "save": "CON CD 15",
          "desc": "Nuvem de 12 m na água por 1 h: beber exige TR CON CD 15 ou girino parasita (descanso longo: TR CON CD 15 ou -1d4 FOR; 0 FOR mata e nasce novo Vallowex; 3 sucessos ou cura destrói)."
        }
      ],
      "lore": "Anfíbio bizarro de rios florestais que desidrata viajantes com aura de sede para que bebam seus ovos parasitas."
    },
    /* === ENTREGA 22: Tome of Beasts 2 (Parte 5) === */
    {
      "id": "tob2_mei_jiao_shou",
      "source": "ToB2",
      "priority": 5,
      "name": "Mei Jiao Shou",
      "en": "Mei Jiao Shou",
      "size": "Imenso",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "7",
      "ac": 14,
      "hp": 139,
      "hpFormula": "9d20 + 45",
      "initBonus": -2,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 23,
        "DES": 7,
        "CON": 21,
        "INT": 3,
        "SAB": 9,
        "CAR": 6
      },
      "saves": {
        "DES": 1
      },
      "senses": "Percepção passiva 9",
      "languages": "Nenhum",
      "habitats": [
        "Planície",
        "Colina"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Investida Esmagadora",
          "desc": "Mover 6 m+ antes de Cabeçada força TR FOR CD 16 ou Caído (Pisotear bônus)."
        }
      ],
      "actions": [
        {
          "name": "Cabeçada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "3d8+6",
          "dmgType": "Concussão",
          "desc": "Acerto: 19 (3d8 + 6) Concussão (após Investida 6 m+: TR FOR CD 16 ou Caído, permitindo Pisotear como Ação Bônus)."
        },
        {
          "name": "Pisotear",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "4d10+6",
          "dmgType": "Concussão",
          "desc": "Alvo Caído: 28 (4d10 + 6) Concussão."
        },
        {
          "name": "Batida Sísmica (Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "4d10",
          "dmgType": "Concussão",
          "desc": "No solo em 9 m: TR DES CD 16 ou 22 (4d10) Concussão e Caído (metade sem cair); área vira terreno difícil."
        }
      ],
      "lore": "Paraceratério colossal de 6 m de altura criado como gado semisselvagem por gigantes e tribos das estepes."
    },
    /* === ENTREGA 23: Tome of Beasts 2 (Parte 7 + Apêndice) === */
    {
      "id": "tob2_walled_horror",
      "source": "ToB2",
      "priority": 5,
      "name": "Horror Emparedado",
      "en": "Walled Horror",
      "size": "Grande",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "7",
      "ac": 17,
      "hp": 114,
      "hpFormula": "12d8 + 60",
      "initBonus": 4,
      "speed": {
        "walk": 0
      },
      "attrs": {
        "FOR": 18,
        "DES": 1,
        "CON": 20,
        "INT": 5,
        "SAB": 8,
        "CAR": 18
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Elétrico",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Necrótico",
        "Veneno",
        "Psíquico"
      ],
      "conditionImmunities": [
        "Cego",
        "Surdo",
        "Exaustão",
        "Amedrontado",
        "Agarrado",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído",
        "Contido",
        "Atordoado"
      ],
      "senses": "Visão Verdadeira 18 m (cego além disso); Percepção passiva 9",
      "languages": "Entende os idiomas que conhecia em vida, mas não fala",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Estrutura Infundida / Espíritos Vinculados",
          "desc": "Usa CAR para iniciativa; preso a um painel de 3×3 m (não se afasta >36 m; dano no painel original causa metade nele)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garra Espectral."
        },
        {
          "name": "Garra Espectral",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "extraDmg": "1d8 Psíquico",
          "desc": "Acerto: 11 (2d6 + 4) Cortante + 4 (1d8) Psíquico e Agarrado (CD 15)."
        },
        {
          "name": "Grito Espectral",
          "atkType": "Mágico à Distância",
          "atkBonus": 7,
          "range": "18 m",
          "dmg": "4d8",
          "dmgType": "Psíquico",
          "save": "CAR CD 15",
          "desc": "Acerto: 18 (4d8) Psíquico; TR CAR CD 15 ou Amedrontado com desl. 0 até fim do próx. turno."
        },
        {
          "name": "Emparedar",
          "dmg": "2d8/turno",
          "dmgType": "Psíquico",
          "desc": "Ataca alvo Médio/menor agarrado com Garra Espectral emparedando-o: Cego, Contido, 9 (2d8) Psíquico/turno (ação FOR CD 15 liberta; morrer emparedado exige Ressurreição Verdadeira/Desejo; máx. 1)."
        }
      ],
      "bonusActions": [
        {
          "name": "Salto de Parede",
          "desc": "Teleporta-se para outra parede de pedra ou madeira de 3×3 m visível a até 9 m."
        }
      ],
      "lore": "Espíritos de prisioneiros emparedados vivos que saltam entre paredes de pedra ou madeira para puxar novas vítimas para dentro da alvenaria."
    },
    {
      "id": "tob2_yathon",
      "source": "ToB2",
      "priority": 5,
      "name": "Yathon",
      "en": "Yathon",
      "size": "Grande",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro",
      "cr": "7",
      "ac": 15,
      "hp": 152,
      "hpFormula": "16d10 + 64",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 21,
        "DES": 15,
        "CON": 18,
        "INT": 10,
        "SAB": 16,
        "CAR": 7
      },
      "senses": "Percepção às Cegas 36 m (cego além disso); Percepção passiva 13",
      "languages": "Comum, Orc",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Ecolocalização",
          "desc": "Perde Percepção às Cegas enquanto Surdo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques (acertar 2 Garras em Médio/menor agarra [CD 15], Contém e garante acertos automáticos de Garra)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 14 (2d8 + 5) Cortante."
        },
        {
          "name": "Espada Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "4d6+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 19 (4d6 + 5) Cortante."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "45/180 m",
          "dmg": "2d8+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 15 (2d8 + 2) Perfurante."
        }
      ],
      "reactions": [
        {
          "name": "Precognição (Recarga 6)",
          "desc": "Impõe Desvantagem a um ataque corpo a corpo que o acertaria, ou rerrola com Vantagem um ataque corpo a corpo que errou."
        }
      ],
      "lore": "Primo alado dos orcs com asas de morcego, ecolocalização e instinto precognitivo em combate."
    },
    {
      "id": "tob2_zalikum",
      "source": "ToB2",
      "priority": 5,
      "name": "Zalikum",
      "en": "Zalikum",
      "size": "Enorme",
      "type": "Constructo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "7",
      "ac": 16,
      "hp": 103,
      "hpFormula": "9d12 + 45",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "fly": 24
      },
      "attrs": {
        "FOR": 19,
        "DES": 17,
        "CON": 21,
        "INT": 8,
        "SAB": 10,
        "CAR": 15
      },
      "saves": {
        "DES": 6,
        "CAR": 5
      },
      "skills": {
        "Percepção": 3
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Fogo",
        "Necrótico",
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
      "senses": "Visão no Escuro 36 m; Percepção passiva 13",
      "languages": "Entende os idiomas do criador, mas não fala",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Sobrevoo",
          "desc": "Não provoca ataques de oportunidade ao voar para fora do alcance inimigo."
        },
        {
          "name": "Corpo Aquecido Macabro / Rejuvenescimento",
          "desc": "Tocar/acertar a 1,5 m causa 3 (1d6) Fogo + 3 (1d6) Necrótico; guarda até 3 almas e reforma-se em 1d10 dias (água benta + solo consagrado na areia impede)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um Bico e uma Garra."
        },
        {
          "name": "Bico",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Fogo + 1d6 Necrótico",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante + 3 (1d6) Fogo + 3 (1d6) Necrótico (matar reduz corpo a areia e aprisiona alma até o zalikum ser destruído sem rejuvenescer)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "extraDmg": "1d6 Fogo + 1d6 Necrótico",
          "desc": "Acerto: 11 (2d6 + 4) Cortante + 3 (1d6) Fogo + 3 (1d6) Necrótico."
        },
        {
          "name": "Sopro do Deserto Mortal (Recarga 6)",
          "save": "DES CD 16",
          "dmg": "4d6+4d6",
          "dmgType": "Fogo",
          "desc": "Cone de 9 m: TR DES CD 16 ou 14 (4d6) Fogo + 14 (4d6) Necrótico (falha por 5+ dá +1 exaustão; metade em sucesso)."
        }
      ],
      "lore": "Abutre colossal de areia escaldante infundida com almas do Abismo que se reforma enquanto armazenar almas aprisionadas."
    },
    /* === ENTREGA 24: Tome of Beasts 3 (Parte 1) === */
    {
      "id": "tob3_berberoka",
      "source": "ToB3",
      "priority": 6,
      "name": "Berberoka",
      "en": "Berberoka",
      "size": "Grande",
      "type": "Gigante",
      "tag": "",
      "alignment": "Neutro",
      "cr": "7",
      "ac": 16,
      "hp": 114,
      "hpFormula": "12d10 + 48",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "swim": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 10,
        "CON": 18,
        "INT": 6,
        "SAB": 12,
        "CAR": 10
      },
      "saves": {
        "SAB": 4
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 3
      },
      "resistances": [
        "Ácido"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Paralisado",
        "Petrificado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Gigante",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Regeneração Aquosa / Camuflagem e Rastreador",
          "desc": "Regenera 10 PV/turno meio submerso; Vantagem em Furtividade e não deixa rastros em pântanos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Pancadas ou duas Pancadas Lamacentas."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 14 (2d8 + 5) Concussão."
        },
        {
          "name": "Pancada Lamacenta (Saturado)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "3d12+5",
          "dmgType": "Concussão",
          "save": "DES CD 15",
          "desc": "Acerto: 24 (3d12 + 5) Concussão; TR DES CD 15 ou -3 m desl. até ação para limpar lama."
        },
        {
          "name": "Jato d'Água (Saturado, Recarga 4–6)",
          "save": "DES CD 14",
          "dmg": "9d8",
          "dmgType": "Concussão",
          "desc": "Linha 18 m × 1,5 m: TR DES CD 14 ou 40 (9d8) Concussão, empurrado 4,5 m e Caído (metade sem empurrar/cair); encerra Saturado."
        }
      ],
      "bonusActions": [
        {
          "name": "Expansão Saturada",
          "desc": "Absorve cubo 3 m de água virando Enorme (Vant. testes/TR FOR, chão seco vira terreno difícil)."
        }
      ],
      "lore": "Gigante pantaneiro coberto de musgo que bebe lagoas inteiras para inchar ao tamanho Enorme e lançar jatos devastadores contra degradadores do brejo."
    },
    {
      "id": "tob3_caldera_kite",
      "source": "ToB3",
      "priority": 6,
      "name": "Pipa da Caldeira",
      "en": "Caldera Kite",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "7",
      "ac": 17,
      "hp": 119,
      "hpFormula": "14d10 + 42",
      "initBonus": 4,
      "speed": {
        "walk": 0,
        "fly": 18
      },
      "attrs": {
        "FOR": 18,
        "DES": 19,
        "CON": 16,
        "INT": 3,
        "SAB": 12,
        "CAR": 4
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 7
      },
      "immunities": [
        "Ácido",
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Sobrevoo",
          "desc": "Não provoca ataques de oportunidade ao voar para fora do alcance inimigo."
        },
        {
          "name": "Visão no Fogo / Névoa Sulfurosa",
          "desc": "Vê através de fogo/fumaça/névoa; raio 3 m levemente obscurecido exige TR CON CD 14 ou 7 (2d6) Veneno e Envenenado 1 turno (imune 1 min após passar)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Asas, ou uma Asa e uma Probóscide."
        },
        {
          "name": "Probóscide",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 11 (2d6 + 4) Perfurante; Médio/menor fica Agarrado (CD 17), Contido e sofre acertos automáticos."
        },
        {
          "name": "Asas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Veneno",
          "desc": "Acerto: 11 (2d6 + 4) Cortante mais 7 (2d6) Veneno."
        },
        {
          "name": "Nuvem de Poeira (Recarga 4–6)",
          "save": "CON CD 14",
          "dmg": "8d6",
          "dmgType": "Veneno",
          "desc": "Raio 6 m: TR CON CD 14 ou 28 (8d6) Veneno, mudo e sufocando enquanto ficar em 6 m (metade sem sufocar)."
        }
      ],
      "lore": "Inseto vulcânico sem patas movido a bolsas de gás leve que plana sobre rios de lava envolto em névoa sulfurosa."
    },
    /* === ENTREGA 25: Tome of Beasts 3 (Parte 2) === */
    {
      "id": "tob3_cueyatl_warchief",
      "source": "ToB3",
      "priority": 6,
      "name": "Chefe de Guerra Cueyatl",
      "en": "Cueyatl Warchief",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Cueyatl",
      "alignment": "Leal e Mau",
      "cr": "7",
      "ac": 16,
      "hp": 117,
      "hpFormula": "18d6 + 54",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "climb": 6,
        "swim": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 16,
        "INT": 10,
        "SAB": 16,
        "CAR": 12
      },
      "skills": {
        "Atletismo": 7,
        "Acrobacia": 5,
        "Lidar com Animais": 6
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Cueyatl",
      "habitats": [
        "Floresta",
        "Pântano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Sela Travada / Afinidade com Insetos / Escorregadio / Camuflagem na Selva",
          "desc": "Imune a cair/desmontar/mover montado e montaria imune a Enfeitiçado/Amedrontado; comunica-se com insetos; Vantagem para escapar de agarrão e Furtividade na selva; salto 6 m/3 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Lanças de Montaria (se montado, sua montaria faz +1 ataque corpo a corpo)."
        },
        {
          "name": "Lança de Montaria",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "1d12+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "desc": "Acerto: 10 (1d12 + 4) Perfurante mais 7 (2d6) Veneno (após Investida montada 6 m+: Ação Bônus ordena ataque Reação da montaria)."
        },
        {
          "name": "Azagaia",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "1,5 m",
          "range": "9/36 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "desc": "Acerto: 7 (1d6 + 4) Perfurante mais 7 (2d6) Veneno."
        }
      ],
      "reactions": [
        {
          "name": "Aparar Montado",
          "desc": "+3 na CA sua ou de sua montaria contra um ataque corpo a corpo visível."
        }
      ],
      "lore": "Campeão anfíbio escolhido pelos deuses tribais cueyatl que cavalga insetos gigantes (como Mosquitos Carregadores) com sela travada."
    },
    {
      "id": "tob3_dire_wildebeest",
      "source": "ToB3",
      "priority": 6,
      "name": "Gnu Atroz",
      "en": "Dire Wildebeest",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "7",
      "ac": 14,
      "hp": 150,
      "hpFormula": "20d10 + 40",
      "initBonus": 3,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 19,
        "DES": 16,
        "CON": 14,
        "INT": 2,
        "SAB": 10,
        "CAR": 5
      },
      "skills": {
        "Percepção": 3
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Investida Esmagadora",
          "desc": "Mover 6 m+ antes de Chifrada força TR FOR CD 15 ou Caído (Cascos bônus)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Olhar Intimidador e faz uma Chifrada e um Cascos."
        },
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "4d8+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 22 (4d8 + 4) Perfurante (após Investida 6 m+: TR FOR CD 15 ou Caído, Cascos bônus)."
        },
        {
          "name": "Cascos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "4d6+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 18 (4d6 + 4) Concussão."
        },
        {
          "name": "Olhar Intimidador",
          "save": "SAB CD 15",
          "desc": "Alvo a 9 m: TR SAB CD 15 ou Amedrontado 1 min (imune 24h após passar)."
        },
        {
          "name": "Sopro Nocivo (Recarga 5–6)",
          "save": "DES CD 14",
          "dmg": "6d6",
          "dmgType": "Veneno",
          "desc": "Cone de 4,5 m: TR DES CD 14 ou 21 (6d6) Veneno (metade em sucesso)."
        },
        {
          "name": "Incitar Debandada (1/Dia)",
          "save": "DES CD 13",
          "dmg": "4d6",
          "dmgType": "Concussão",
          "desc": "Corre 9 m atravessando Médios/menores (aliados em 36 m podem se juntar com Reação): TR DES CD 13 (+1/aliado até 17) ou 14 (4d6 +1d6/aliado até 8d6) Concussão e Caído."
        }
      ],
      "lore": "Antílope onívoro e necrófago das savanas de hálito pestilento que lidera debandadas esmagadoras contra predadores."
    },
    {
      "id": "tob3_cave_mimic",
      "source": "ToB3",
      "priority": 6,
      "name": "Mímico de Caverna",
      "en": "Cave Mimic",
      "size": "Imenso",
      "type": "Monstruosidade",
      "tag": "Metamorfo",
      "alignment": "Neutro",
      "cr": "7",
      "ac": 13,
      "hp": 174,
      "hpFormula": "12d20 + 48",
      "initBonus": -1,
      "speed": {
        "walk": 3,
        "burrow": 6
      },
      "attrs": {
        "FOR": 20,
        "DES": 8,
        "CON": 18,
        "INT": 5,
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
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 18 m; Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo",
        "Montanha"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Adesivo / Mimetismo de Objetos / Forma Estendida / Escavador",
          "desc": "Gruda ao toque (CD 15, Desv. para escapar; Vant. contra agarrados); cria objetos falsos (Intuição CD 15); ocupa espaços alheios; escava rocha sólida a 3 m deixando túnel de 4,5 m."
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
          "reach": "4,5 m",
          "dmg": "1d10+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 10 (1d10 + 5) Concussão (+ Adesivo em forma de objeto/terreno)."
        },
        {
          "name": "Estalagdentes (Terreno, Recarga 4–6)",
          "save": "DES CD 14",
          "dmg": "7d6",
          "dmgType": "Perfurante",
          "desc": "Alvo no espaço: TR DES CD 14 ou 24 (7d6) Perfurante, arpoado/Contido e sofre 10 (3d6) Ácido/turno (Ação Bônus puxa 9 m ao teto/parede; ação FOR CD 15 solta)."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar Forma",
          "desc": "Alterna entre objeto Imenso, terreno de até 10,5 m de cubo ou forma amorfa."
        }
      ],
      "lore": "Mímico colossal que imita uma sala inteira de caverna ou masmorra de até 10,5 m de cubo com estalactites e tesouros falsos."
    },
    {
      "id": "tob3_lesser_infernal_tutor",
      "source": "ToB3",
      "priority": 6,
      "name": "Tutor Infernal Menor",
      "en": "Lesser Infernal Tutor",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "7",
      "ac": 15,
      "hp": 110,
      "hpFormula": "17d8 + 34",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 15,
        "INT": 14,
        "SAB": 17,
        "CAR": 18
      },
      "saves": {
        "CON": 5,
        "INT": 5,
        "SAB": 6,
        "CAR": 7
      },
      "skills": {
        "Enganação": 7,
        "História": 5,
        "Persuasão": 7,
        "Religião": 5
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
        "Enfeitiçado",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 13",
      "languages": "Comum, Infernal, Telepatia 36 m",
      "habitats": [
        "Montanha",
        "Urbano",
        "Planar (Nove Infernos)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Visão Diabólica / Enfraquecer Resolução",
          "desc": "Vê em escuridão mágica; Vantagem em Enganação/Persuasão contra humanoides (1 min de conversa impõe Desv. contra sua Tutela e encantamentos)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Garras ou Bastões do Tutor (ou 1 Garra + 2 Bastões; pode trocar um por Conjuração)."
        },
        {
          "name": "Garra (Forma Real)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 12 (2d8 + 3) Cortante."
        },
        {
          "name": "Bastão do Tutor",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 10 (2d6 + 3) Concussão."
        },
        {
          "name": "Tutela Corruptora (Recarga 5–6)",
          "save": "CAR CD 15",
          "dmg": "10d6",
          "dmgType": "Psíquico",
          "desc": "Raio 4,5 m que ouça: TR CAR CD 15 ou 35 (10d6) Psíquico (metade em sucesso)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 15, sem materiais. À vontade: Perdição, Acalmar Emoções, Detectar Pensamentos. 3/dia cada: Comando, Cativar, Sugestão. 1/dia: Compulsão."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar Forma",
          "desc": "Alterna entre humanoide Pequeno/Médio e sua forma diabólica."
        }
      ],
      "reactions": [
        {
          "name": "Força de Caráter",
          "save": "SAB CD 15",
          "desc": "Ao passar em TR INT/SAB/CAR, a fonte a 18 m faz TR SAB CD 15 ou 7 (2d6) Psíquico e Desv. no próx. TR contra suas magias."
        }
      ],
      "lore": "Diabo asceta de pele inscrita com leis infernais que posa de sábio eremita para corromper discípulos em nome de um falso 'bem maior'."
    },
    /* === ENTREGA 26: Tome of Beasts 3 (Parte 3) === */
    {
      "id": "tob3_ethereal_drake",
      "source": "ToB3",
      "priority": 6,
      "name": "Draco Etéreo",
      "en": "Ethereal Drake",
      "size": "Grande",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "7",
      "ac": 16,
      "hp": 133,
      "hpFormula": "14d10 + 56",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 19,
        "INT": 8,
        "SAB": 14,
        "CAR": 10
      },
      "saves": {
        "CON": 7,
        "SAB": 5
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 5
      },
      "resistances": [
        "Frio",
        "Necrótico"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Dracônico",
      "habitats": [
        "Planar (Plano Etéreo)",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Visão Etérea",
          "desc": "Enxerga 18 m no Plano Etéreo a partir do Material e vice-versa."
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
          "extraDmg": "2d8 Energia",
          "desc": "Acerto: 15 (2d10 + 4) Perfurante + 9 (2d8) Energia e Agarrado (CD 15; máx. 1)."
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
          "name": "Sopro de Fase (Recarga 5–6)",
          "save": "CON CD 15",
          "dmg": "6d8",
          "dmgType": "Energia",
          "desc": "Cone 9 m: TR CON CD 15 ou 27 (6d8) Energia e deslocado ao Plano Etéreo por 1 min (metade sem deslocar)."
        }
      ],
      "bonusActions": [
        {
          "name": "Passo Etéreo",
          "desc": "Alterna entre Plano Material e Etéreo levando alvo agarrado (não-nativos voltam em 1d4 rodadas)."
        }
      ],
      "lore": "Draco translúcido vivo que habita o Plano Etéreo caçando fantasmas e arrastando presas através da fronteira planar."
    },
    {
      "id": "tob3_firestorm_giant",
      "source": "ToB3",
      "priority": 6,
      "name": "Gigante da Tempestade de Fogo",
      "en": "Firestorm Giant",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "",
      "alignment": "Neutro",
      "cr": "7",
      "ac": 14,
      "hp": 149,
      "hpFormula": "13d12 + 65",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 23,
        "DES": 15,
        "CON": 20,
        "INT": 12,
        "SAB": 16,
        "CAR": 9
      },
      "saves": {
        "DES": 5,
        "CON": 8,
        "SAB": 6
      },
      "skills": {
        "Percepção": 6,
        "Furtividade": 5
      },
      "immunities": [
        "Frio",
        "Fogo"
      ],
      "senses": "Percepção passiva 16",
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
          "desc": "Faz dois Machados de Obsidiana ou dois Raios da Tempestade de Fogo."
        },
        {
          "name": "Machado de Obsidiana",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "3d8+6",
          "dmgType": "Cortante",
          "extraDmg": "1d6 Frio + 1d6 Fogo",
          "desc": "Acerto: 19 (3d8 + 6) Cortante + 3 (1d6) Frio + 3 (1d6) Fogo."
        },
        {
          "name": "Raio da Tempestade de Fogo",
          "atkType": "Mágico à Distância",
          "atkBonus": 6,
          "range": "36 m",
          "dmg": "3d6+3",
          "dmgType": "Fogo",
          "extraDmg": "3d6 Frio",
          "desc": "Acerto: 13 (3d6 + 3) Fogo mais 10 (3d6) Frio."
        },
        {
          "name": "Gêiser de Lava (Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "7d6",
          "dmgType": "Fogo",
          "desc": "Cilindro 3 m raio × 12 m a 18 m (terreno difícil 1 min): TR DES CD 16 ou 24 (7d6) Fogo e coberto de lava (desl. metade até ação para quebrar; metade sem cobrir)."
        }
      ],
      "lore": "Descendente de gigantes do fogo e do gelo que migra por falhas vulcânicas e glaciares protegendo o equilíbrio natural."
    },
    /* === ENTREGA 27: Tome of Beasts 3 (Parte 4) === */
    {
      "id": "tob3_ley_wanderer",
      "source": "ToB3",
      "priority": 6,
      "name": "Andarilho de Linha Ley",
      "en": "Ley Wanderer",
      "size": "Enorme",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro",
      "cr": "7",
      "ac": 15,
      "hp": 136,
      "hpFormula": "16d12 + 32",
      "initBonus": -1,
      "speed": {
        "walk": 3,
        "fly": 12
      },
      "attrs": {
        "FOR": 14,
        "DES": 9,
        "CON": 14,
        "INT": 19,
        "SAB": 11,
        "CAR": 10
      },
      "saves": {
        "FOR": 5,
        "DES": 2,
        "INT": 7
      },
      "skills": {
        "Arcanismo": 7,
        "Percepção": 3
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Psíquico"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Montanha",
        "Planície",
        "Subterrâneo"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Sentir Magia",
          "desc": "Detecta magia permanentemente em 36 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Pancadas ou três Chicotes Psíquicos."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Concussão",
          "extraDmg": "2d8 Psíquico",
          "desc": "Acerto: 6 (1d8 + 2) Concussão mais 9 (2d8) Psíquico."
        },
        {
          "name": "Chicote Psíquico",
          "atkType": "Mágico à Distância",
          "atkBonus": 7,
          "range": "36 m",
          "dmg": "3d8+4",
          "dmgType": "Psíquico",
          "desc": "Acerto: 17 (3d8 + 4) Psíquico."
        },
        {
          "name": "Explosão Dissipadora (Recarga 5–6)",
          "save": "INT CD 15",
          "dmg": "6d8",
          "dmgType": "Psíquico",
          "desc": "Raio 9 m: TR INT CD 15 ou 27 (6d8) Psíquico (metade) e dissipa magias ≤3º círculo (+5 PV temp. por magia encerrada)."
        },
        {
          "name": "Teleporte (3/Dia)",
          "desc": "Teleporta a si e até 6 voluntários de mãos dadas a até 160 km (ou 480 km até uma linha ley)."
        }
      ],
      "bonusActions": [
        {
          "name": "Drenar Item Mágico",
          "desc": "Drena item segurado (-1d6 cargas, -1 uso/dia, destrói consumível ou suprime 1 min; retorna em 24 h) ganhando +5 PV temp."
        }
      ],
      "reactions": [
        {
          "name": "Absorver Magia",
          "desc": "Anula magia a 9 m (teste +7, CD 10 + círculo), ganhando +5 PV temp. por círculo."
        }
      ],
      "lore": "Aberração pacífica de seis braços que pasta energia mágica e aceita itens encantados como pagamento para teletransportar viajantes."
    },
    {
      "id": "tob3_living_soot",
      "source": "ToB3",
      "priority": 6,
      "name": "Fuligem Viva",
      "en": "Living Soot",
      "size": "Grande",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "7",
      "ac": 15,
      "hp": 142,
      "hpFormula": "15d10 + 60",
      "initBonus": 5,
      "speed": {
        "walk": 0,
        "fly": 15
      },
      "attrs": {
        "FOR": 15,
        "DES": 20,
        "CON": 19,
        "INT": 6,
        "SAB": 10,
        "CAR": 8
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Agarrado",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído",
        "Contido",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Auran, Ignan, Terran",
      "habitats": [
        "Urbano",
        "Montanha",
        "Planar (Fogo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Quebradiço / Forma de Ar Sufocante / Aparência Falsa",
          "desc": "Frio reduz desl. em 3 m e CA em 2 por 1 turno; ocupa espaços/passa por 2,5 cm (iniciar turno no espaço: TR CON CD 15 ou 7 [2d6] Veneno e sem respirar); imóvel parece teias queimadas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Pancadas, ou uma Pancada e uma Constrição."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Veneno",
          "desc": "Acerto: 14 (2d8 + 5) Concussão mais 7 (2d6) Veneno."
        },
        {
          "name": "Constrição",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 14 (2d8 + 5) Concussão, Agarrado (CD 15) e Contido (máx. 1)."
        },
        {
          "name": "Tempestade de Fuligem (Recarga 4–6)",
          "save": "DES CD 15",
          "dmg": "6d6",
          "dmgType": "Veneno",
          "desc": "Raio 6 m: TR DES CD 15 ou 21 (6d6) Veneno e desl. metade até ação para limpar (metade sem lentidão)."
        }
      ],
      "lore": "Massa de teias negras de cinza surgida de incêndios mágicos e colisões elementais que sufoca sobreviventes."
    },
    {
      "id": "tob3_origami_golem",
      "source": "ToB3",
      "priority": 6,
      "name": "Golem de Origami",
      "en": "Origami Golem",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "7",
      "ac": 15,
      "hp": 114,
      "hpFormula": "12d10 + 48",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 12
      },
      "attrs": {
        "FOR": 17,
        "DES": 14,
        "CON": 18,
        "INT": 5,
        "SAB": 10,
        "CAR": 5
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 5
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "immunities": [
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
        "Petrificado",
        "Caído"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Entende os idiomas do criador, mas não fala",
      "habitats": [
        "Urbano"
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
          "name": "Aparência Falsa / Salto Parado (Sapo)",
          "desc": "Desdobrado parece tapeçaria; voo 12 m apenas como Dragão/Cisne; como Sapo salta 9 m/4,5 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Golpes Lacerantes ou três Rajadas de Asa."
        },
        {
          "name": "Golpe Lacerante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "3d8+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 16 (3d8 + 3) Cortante."
        },
        {
          "name": "Rajada de Asa (Dragão ou Cisne)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "3d6+3",
          "dmgType": "Concussão",
          "save": "FOR CD 15",
          "desc": "Acerto: 13 (3d6 + 3) Concussão; TR FOR CD 15 ou Caído."
        },
        {
          "name": "Salto Perigoso (Sapo)",
          "save": "DES CD 15",
          "dmg": "6d10",
          "dmgType": "Concussão",
          "desc": "Após saltar ≥4,5 m, raio 3 m faz TR DES CD 15 ou 33 (6d10) Concussão e Caído (metade sem cair)."
        },
        {
          "name": "Sopro Picotado (Dragão, Recarga 5–6)",
          "save": "DES CD 15",
          "dmg": "9d6",
          "dmgType": "Cortante",
          "desc": "Cone 9 m: TR DES CD 15 ou 31 (9d6) Cortante e Cego 1 turno (metade sem cegar)."
        },
        {
          "name": "Trombeteio (Cisne, Recarga 5–6)",
          "save": "CON CD 15",
          "dmg": "7d8",
          "dmgType": "Trovão",
          "desc": "Cone 9 m: TR CON CD 15 ou 31 (7d8) Trovão e Surdo 1 turno (metade sem ensurdecer)."
        }
      ],
      "bonusActions": [
        {
          "name": "Dobrar",
          "desc": "Alterna entre Dragão Grande, Cisne Grande, Sapo Médio ou tapeçaria desdobrada."
        }
      ],
      "lore": "Tapeçaria de pergaminho ou seda que se dobra magicamente em dragão, cisne ou sapo de papel afiado para vigiar ou assassinar."
    },
    {
      "id": "tob3_tar_golem",
      "source": "ToB3",
      "priority": 6,
      "name": "Golem de Piche",
      "en": "Tar Golem",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "7",
      "ac": 14,
      "hp": 119,
      "hpFormula": "14d8 + 56",
      "initBonus": -1,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 9,
        "CON": 18,
        "INT": 7,
        "SAB": 10,
        "CAR": 5
      },
      "vulnerabilities": [
        "Frio"
      ],
      "immunities": [
        "Fogo",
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
        "Petrificado",
        "Caído"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Entende os idiomas do criador, mas não fala",
      "habitats": [
        "Costa",
        "Urbano"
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
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        },
        {
          "name": "Perigo Ígneo / Fumaça Nociva / Piche Endurecido",
          "desc": "Dano Fogo o incendeia (5 [1d10] Fogo ao toque/golpe e raio 1,5 m faz TR CON CD 13 ou Envenenado); zerar PV com Frio na rodada o deixa Paralisado 1 min vivo (Fogo o cura)."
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
          "desc": "Acerto: 13 (2d8 + 4) Concussão (+5 [1d10] Fogo se em chamas)."
        }
      ],
      "bonusActions": [
        {
          "name": "Absorver Chamas / Apagar",
          "desc": "Extingue cubo 3 m de fogo não mágico a 1,5 m acendendo-se; ou apaga a si mesmo."
        }
      ],
      "lore": "Constructo náutico de alcatrão usado para calafetar navios, apagar incêndios ou ser catapultado em chamas sobre conveses inimigos."
    },
    {
      "id": "tob3_karkadann",
      "source": "ToB3",
      "priority": 6,
      "name": "Karkadann",
      "en": "Karkadann",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro",
      "cr": "7",
      "ac": 15,
      "hp": 157,
      "hpFormula": "15d12 + 60",
      "initBonus": 0,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 22,
        "DES": 10,
        "CON": 18,
        "INT": 7,
        "SAB": 12,
        "CAR": 8
      },
      "saves": {
        "CON": 7,
        "SAB": 4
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
      "languages": "Comum",
      "habitats": [
        "Deserto",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Investida Empaladora",
          "desc": "Mover 6 m+ antes de Chifre empala a presa."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Cascos, ou um Chifre e um Cascos."
        },
        {
          "name": "Cascos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d8+6",
          "dmgType": "Concussão",
          "desc": "Acerto: 15 (2d8 + 6) Concussão."
        },
        {
          "name": "Chifre",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "4d8+6",
          "dmgType": "Perfurante",
          "desc": "Acerto: 24 (4d8 + 6) Perfurante (após Investida 6 m+: empala/Agarra [CD 15] Grande/menor, Contido, 18 [4d8] Perf./turno)."
        },
        {
          "name": "Arremessar",
          "save": "DES CD 15",
          "desc": "Lança alvo empalado 9 m em direção aleatória (Caído, 1d6/3 m em impacto; outro alvo atingido faz TR DES CD 15)."
        },
        {
          "name": "Toque Curativo (3/Dia)",
          "desc": "Toca com o chifre curando 22 (4d8 + 2) PV e todas as doenças/venenos."
        }
      ],
      "lore": "O solitário 'Senhor do Deserto', fera unicórnia maior que um elefante que detesta elefantes, mas deita pacificamente ao som do arrulho de pombas."
    },
    {
      "id": "tob3_midnight_sun",
      "source": "ToB3",
      "priority": 6,
      "name": "Sol da Meia-Noite",
      "en": "Midnight Sun",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "7",
      "ac": 16,
      "hp": 136,
      "hpFormula": "16d10 + 48",
      "initBonus": 3,
      "speed": {
        "walk": 0,
        "fly": 18
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 16,
        "INT": 11,
        "SAB": 18,
        "CAR": 15
      },
      "saves": {
        "DES": 6,
        "SAB": 7,
        "CAR": 5
      },
      "skills": {
        "Percepção": 7
      },
      "vulnerabilities": [
        "Necrótico (Dia)",
        "Radiante (Noite)"
      ],
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo",
        "Elétrico",
        "Trovão",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno",
        "Radiante (Dia)",
        "Necrótico (Noite)"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Exaustão",
        "Amedrontado",
        "Agarrado",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído",
        "Contido",
        "Inconsciente"
      ],
      "senses": "Percepção às Cegas 36 m (cego além disso); Percepção passiva 17",
      "languages": "Dialeto Obscuro",
      "habitats": [
        "Ártico"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Forma Mutável / Ser de Energia / Inversão da Realidade",
          "desc": "No escuro=Dia (Radiante), na luz=Noite (Necrótico), metade/metade=Crepúsculo (Energia); atravessa 2,5 cm causando 3 (1d6) ao entrar no espaço; em 1,5 m, Vantagem vira Desvantagem e vice-versa."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Rajada de Energia."
        },
        {
          "name": "Rajada de Energia",
          "atkType": "Mágico Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "1,5 m",
          "range": "36 m",
          "dmg": "3d6+4",
          "dmgType": "Radiante",
          "desc": "Acerto: 14 (3d6 + 4) Radiante (Forma Dia), Necrótico (Forma Noite) ou Energia (Crepúsculo)."
        },
        {
          "name": "Pulso de Energia (Recarga 5–6)",
          "save": "CON CD 15",
          "dmg": "8d6",
          "dmgType": "Radiante",
          "desc": "Raio 4,5 m: TR CON CD 15 ou 28 (8d6) do tipo da forma atual (metade em sucesso)."
        }
      ],
      "lore": "Esfera aberrante polar que se manifesta sob auroras, noites polares e eclipses invertendo Vantagem em Desvantagem ao redor."
    },
    /* === ENTREGA 28: Tome of Beasts 3 (Parte 5) === */
    {
      "id": "tob3_painted_phantasm",
      "source": "ToB3",
      "priority": 6,
      "name": "Fantasma Pintado",
      "en": "Painted Phantasm",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Neutro",
      "cr": "7",
      "ac": 15,
      "hp": 97,
      "hpFormula": "15d8 + 30",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 17,
        "CON": 14,
        "INT": 7,
        "SAB": 14,
        "CAR": 16
      },
      "skills": {
        "Enganação": 6,
        "Percepção": 5,
        "Furtividade": 6
      },
      "resistances": [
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
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Entende os idiomas do criador, mas não fala",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Forma Imutável",
          "desc": "Imune a qualquer magia ou efeito que altere sua forma."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Cortes de Tinta, ou uma Capturar Imagem e um Corte de Tinta."
        },
        {
          "name": "Capturar Imagem",
          "atkType": "Mágico Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "4d10",
          "dmgType": "Energia",
          "save": "CAR CD 15",
          "desc": "Acerto: 22 (4d10) Energia; TR CAR CD 15 ou preso como desenho numa superfície a 18 m (Incapacitado/Contido, sofre metade do dano da superfície; Dissipar Magia CD 15 ou 20+ dano/turno no fantasma com falha TR CAR CD 15 liberta)."
        },
        {
          "name": "Corte de Tinta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Cortante",
          "extraDmg": "3d10 Veneno",
          "desc": "Acerto: 7 (1d8 + 3) Cortante mais 16 (3d10) Veneno."
        },
        {
          "name": "Sensor de Pintura",
          "desc": "Vê e ouve através de outra obra tocada a até 1,5 km."
        }
      ],
      "bonusActions": [
        {
          "name": "Portal Pintado",
          "desc": "Gasta 3 m para entrar numa obra e sair de outra a 30 m (levando até 3 voluntários se Grandes+)."
        }
      ],
      "lore": "Retrato animado por magia proibida que guarda galerias, atravessa quadros como portais e aprisiona ladrões em superfícies planas."
    },
    {
      "id": "tob3_pyrrhic_podthrower",
      "source": "ToB3",
      "priority": 6,
      "name": "Lança-Vagens Pírrico",
      "en": "Pyrrhic Podthrower",
      "size": "Pequeno",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "7",
      "ac": 13,
      "hp": 127,
      "hpFormula": "17d6 + 68",
      "initBonus": 4,
      "speed": {
        "walk": 6,
        "burrow": 6
      },
      "attrs": {
        "FOR": 15,
        "DES": 18,
        "CON": 19,
        "INT": 2,
        "SAB": 10,
        "CAR": 4
      },
      "resistances": [
        "Concussão",
        "Elétrico"
      ],
      "immunities": [
        "Fogo"
      ],
      "conditionImmunities": [
        "Cego",
        "Surdo",
        "Amedrontado"
      ],
      "senses": "Sentido Sísmico 27 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Planície",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aparência Falsa / Regeneração",
          "desc": "Imóvel parece capim; regenera 10 PV/turno (Necrótico ou ser arrancado do solo trava)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Lâminas de Capim, ou usa Vagem Flamejante duas vezes."
        },
        {
          "name": "Lâmina de Capim",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 11 (2d6 + 4) Cortante."
        },
        {
          "name": "Vagem Flamejante (4 Vagens; 5–6/d6 regenera 1d4)",
          "save": "DES CD 15",
          "dmg": "5d4",
          "dmgType": "Fogo",
          "desc": "Raio 3 m a 18 m: TR DES CD 15 ou 12 (5d4) Fogo (metade em sucesso)."
        }
      ],
      "reactions": [
        {
          "name": "Bulbo Instável",
          "save": "DES CD 15",
          "dmg": "5d4",
          "dmgType": "Fogo",
          "desc": "Ao ser arrancado do solo vivo, explode em 3 m (TR DES CD 15 ou 12 [5d4] Fogo)."
        }
      ],
      "lore": "Erva daninha incendiária de quatro folhas cujo bulbo explosivo pode ser extraído após a morte como fogo alquímico superior (5d4 Fogo)."
    },
    {
      "id": "tob3_snow_ooze",
      "source": "ToB3",
      "priority": 6,
      "name": "Limo de Neve",
      "en": "Snow Ooze",
      "size": "Enorme",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "7",
      "ac": 6,
      "hp": 171,
      "hpFormula": "18d12 + 54",
      "initBonus": -4,
      "speed": {
        "walk": 9,
        "burrow": 6
      },
      "attrs": {
        "FOR": 18,
        "DES": 3,
        "CON": 16,
        "INT": 1,
        "SAB": 12,
        "CAR": 5
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Frio"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Exaustão",
        "Amedrontado",
        "Caído"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Ártico"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Amorfo / Aparência Falsa / Cegueira da Neve / Caminhar e Escavar Neve",
          "desc": "Passa por 30 cm; sob luz plena, raio 9 m faz TR CON CD 15 ou Cego 1 turno; escava neve/gelo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pseudópode."
        },
        {
          "name": "Pseudópode",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "4,5 m",
          "dmg": "3d6+4",
          "dmgType": "Concussão",
          "extraDmg": "2d8 Frio",
          "desc": "Acerto: 14 (3d6 + 4) Concussão mais 9 (2d8) Frio."
        },
        {
          "name": "Avalanche (Recarga 4–6)",
          "save": "DES CD 15",
          "dmg": "3d6+4d8",
          "dmgType": "Frio",
          "desc": "Avança 9 m atravessando Grandes/menores: TR DES CD 15 ou 10 (3d6) Concussão + 18 (4d8) Frio e soterrado (Contido, sem ar; ação FOR CD 15 solta; metade sem soterrar)."
        }
      ],
      "lore": "Banco de neve lamacento que ofusca vítimas sob luz clara e desce encostas como avalanche viva."
    },
    {
      "id": "tob3_splinter_matron",
      "source": "ToB3",
      "priority": 6,
      "name": "Matrona das Farpas",
      "en": "Splinter Matron",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "7",
      "ac": 16,
      "hp": 136,
      "hpFormula": "16d8 + 64",
      "initBonus": 4,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 14,
        "DES": 18,
        "CON": 19,
        "INT": 11,
        "SAB": 9,
        "CAR": 14
      },
      "saves": {
        "CON": 7,
        "CAR": 5
      },
      "skills": {
        "Percepção": 2,
        "Furtividade": 5
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Élfico, Silvestre",
      "habitats": [
        "Deserto",
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Frenesi Protetor",
          "desc": "Por 1 min após dano à sua árvore, tem Vantagem e +1d8 Cortante na Garra contra o agressor."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras ou duas Farpas."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "3d6+4",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Veneno",
          "save": "CON CD 15",
          "desc": "Acerto: 14 (3d6 + 4) Cortante + 7 (2d6) Veneno; ser vivo faz TR CON CD 15 ou farpas causam 4 (1d8) Perf./turno (Medicina CD 14 ou cura mágica remove)."
        },
        {
          "name": "Farpa",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "9/36 m",
          "dmg": "4d8+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 22 (4d8 + 4) Perfurante."
        },
        {
          "name": "Rajada de Farpas (Recarga 6)",
          "save": "DES CD 15",
          "dmg": "10d8",
          "dmgType": "Perfurante",
          "desc": "Cone 4,5 m: TR DES CD 15 ou 45 (10d8) Perfurante e Cego 1 min (metade sem cegar)."
        }
      ],
      "lore": "Dríade enlouquecida cuja floresta secou em deserto estéril, odiando outros feéricos e enfurecendo-se se sua árvore retorcida for ferida."
    },
    {
      "id": "tob3_kadag_ogre",
      "source": "ToB3",
      "priority": 6,
      "name": "Ogro Kadag",
      "en": "Kadag Ogre",
      "size": "Grande",
      "type": "Gigante",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "7",
      "ac": 14,
      "hp": 133,
      "hpFormula": "14d10 + 56",
      "initBonus": -1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 8,
        "CON": 18,
        "INT": 10,
        "SAB": 16,
        "CAR": 5
      },
      "skills": {
        "Percepção": 6,
        "Furtividade": 2,
        "Sobrevivência": 9
      },
      "resistances": [
        "Necrótico",
        "Perfurante não mágico"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Comum, Gigante",
      "habitats": [
        "Montanha",
        "Deserto"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Cheiro de Morte / Afinidade com Mortos-Vivos",
          "desc": "Vivos a 1,5 m fazem TR CON CD 15 ou Envenenados 1 turno; Mortos-Vivos têm Desv. contra ele e esqueletos/zumbis livres em 9 m o obedecem."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Lança."
        },
        {
          "name": "Lança",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "3 m",
          "range": "6/18 m",
          "dmg": "2d6+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 12 (2d6 + 5) ou 14 (2d8 + 5) Perfurante."
        },
        {
          "name": "Mestre da Morte (Recarga 5–6)",
          "desc": "Até 3 Mortos-Vivos aliados (INT <10) em 9 m ganham 5 (2d4) PV temp. e usam Reação para mover metade do desl. e atacar."
        }
      ],
      "lore": "Eremita ogro das montanhas que dominou sua gula por meio de ritos mortais, comandando esqueletos e zumbis sem mestre."
    },
    {
      "id": "tob3_puca",
      "source": "ToB3",
      "priority": 6,
      "name": "Púca",
      "en": "Púca",
      "size": "Grande",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "7",
      "ac": 12,
      "hp": 142,
      "hpFormula": "19d10 + 38",
      "initBonus": 2,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 19,
        "DES": 14,
        "CON": 15,
        "INT": 12,
        "SAB": 10,
        "CAR": 18
      },
      "saves": {
        "FOR": 7,
        "CAR": 7
      },
      "skills": {
        "Atletismo": 6,
        "Percepção": 3
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos (exceto ferro frio)"
      ],
      "senses": "Visão no Escuro 9 m; Percepção passiva 13",
      "languages": "Silvestre, Umbral",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aura Sedutora / Cavalgada de Pesadelo",
          "desc": "Em 9 m faz TR SAB CD 15 ou Enfeitiçado tentando montá-lo; montar exige TR CAR CD 15 ou Paralisado/Contido até o amanhecer (some após 30 m, volta ao nascer do sol com +1 exaustão)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Chicotes de Corrente e um Cascos."
        },
        {
          "name": "Chicote de Corrente",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "4,5 m",
          "dmg": "2d10+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 15 (2d10 + 4) Concussão, Agarrado (CD 15) e Contido (máx. 2 Médios/menores)."
        },
        {
          "name": "Cascos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "save": "FOR CD 15",
          "desc": "Acerto: 13 (2d8 + 4) Concussão; TR FOR CD 15 ou Caído."
        }
      ],
      "lore": "Cavalo feérico acorrentado que atrai viajantes noturnos para uma cavalgada aterrorizante pelas estradas sombrias até o amanhecer (pode ser redimido por cavaleiro de coração puro que agradeça o passeio)."
    },
    {
      "id": "tob3_rafflesian",
      "source": "ToB3",
      "priority": 6,
      "name": "Rafflesiano",
      "en": "Rafflesian",
      "size": "Pequeno",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "7",
      "ac": 17,
      "hp": 136,
      "hpFormula": "16d6 + 80",
      "initBonus": -1,
      "speed": {
        "walk": 4.5
      },
      "attrs": {
        "FOR": 18,
        "DES": 8,
        "CON": 20,
        "INT": 14,
        "SAB": 14,
        "CAR": 18
      },
      "skills": {
        "Percepção": 5,
        "Sobrevivência": 5
      },
      "senses": "Percepção às Cegas 36 m (cego além disso); Percepção passiva 17",
      "languages": "Entende idiomas do hospedeiro (não fala), Telepatia com hospedeiro",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Simbionte",
          "desc": "Vínculo (10 min): hospedeiro ganha +2 CA/TR, res. a todo dano (rafflesiano sofre dano igual), escolhe melhor TR e só 1 é afetado por efeitos em área; arrancar com ação mata o hospedeiro (1 h seguro)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Chicotes de Vinha (pode trocar um por Raiz de Sangue)."
        },
        {
          "name": "Chicote de Vinha",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "3d8+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 17 (3d8 + 4) Cortante."
        },
        {
          "name": "Raiz de Sangue",
          "save": "DES CD 15",
          "dmg": "4d6",
          "dmgType": "Necrótico",
          "desc": "Alvo a 9 m: TR DES CD 15 ou 14 (4d6) Necrótico, curando o rafflesiano ou seu hospedeiro igualmente."
        }
      ],
      "reactions": [
        {
          "name": "Último Recurso",
          "desc": "Se hospedeiro morrer intacto, preserva-o e move/fala com o corpo por até 10 dias (ainda pode ser ressuscitado)."
        }
      ],
      "lore": "Flor tropical escarlate longeva que se enraíza nas costas de um hospedeiro humanoide voluntário dando-lhe proteção suprema em simbiose."
    },
    {
      "id": "tob3_niya_atha_raja",
      "source": "ToB3",
      "priority": 6,
      "name": "Rajá Niya-Atha",
      "en": "Niya-Atha Raja",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "7",
      "ac": 17,
      "hp": 117,
      "hpFormula": "18d8 + 36",
      "initBonus": 5,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 21,
        "CON": 14,
        "INT": 10,
        "SAB": 13,
        "CAR": 19
      },
      "saves": {
        "DES": 8,
        "INT": 3,
        "SAB": 4
      },
      "skills": {
        "Acrobacia": 8,
        "Intimidação": 7,
        "Percepção": 4,
        "Persuasão": 7
      },
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado"
      ],
      "senses": "Percepção passiva 14",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Porte Comandante / Evasão e Resistência à Magia",
          "desc": "Normal tem Evasão e Resistência à Magia; aumentado perde-as, mas aliados em 9 m ficam imunes a Enfeitiçado/Amedrontado."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Brado de Guerra e faz três Tulwars ou quatro Dardos."
        },
        {
          "name": "Tulwar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d8+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 9 (1d8 + 5) ou 14 (2d8 + 5) Cortante se aumentado."
        },
        {
          "name": "Dardo",
          "atkType": "À Distância",
          "atkBonus": 8,
          "range": "6/18 m",
          "dmg": "1d4+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 7 (1d4 + 5) ou 10 (2d4 + 5) Perfurante se aumentado."
        },
        {
          "name": "Brado de Guerra",
          "save": "CAR CD 15",
          "desc": "Inimigos em 18 m: TR CAR CD 15 ou Amedrontado (imune 24h após passar)."
        }
      ],
      "bonusActions": [
        {
          "name": "Aumentar",
          "desc": "Vira Grande (dobra dados de arma, Vantagem em testes/TR FOR, ativa Porte Comandante)."
        }
      ],
      "lore": "Monarca duelista dos niya-atha que alterna entre agilidade evasiva resistente à magia e forma gigante inspiradora."
    },
    /* === ENTREGA 29: Tome of Beasts 3 (Parte 6 + Apêndice NPCs) === */
    {
      "id": "tob3_breathstealer",
      "source": "ToB3",
      "priority": 6,
      "name": "Ladrão de Fôlego",
      "en": "Breathstealer",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Qualquer Raça",
      "alignment": "Qualquer Alinhamento Não-Bom",
      "cr": "7",
      "ac": 15,
      "hp": 99,
      "hpFormula": "18d8 + 18",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 18,
        "CON": 13,
        "INT": 10,
        "SAB": 12,
        "CAR": 14
      },
      "saves": {
        "DES": 7,
        "INT": 3
      },
      "skills": {
        "Enganação": 5,
        "Intuição": 3,
        "Percepção": 3,
        "Furtividade": 10
      },
      "senses": "Percepção passiva 13",
      "languages": "Quaisquer dois idiomas",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Espadas Curtas e uma Adaga, ou três Rajadas Psíquicas (pode trocar um por Ofegar para Sobreviver)."
        },
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "extraDmg": "3d6 Psíquico",
          "desc": "Acerto: 7 (1d6 + 4) Cortante mais 10 (3d6) Psíquico (mágica)."
        },
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+4",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Psíquico",
          "desc": "Acerto: 6 (1d4 + 4) Perfurante mais 10 (3d6) Psíquico (mágica)."
        },
        {
          "name": "Rajada Psíquica",
          "atkType": "Mágico à Distância",
          "atkBonus": 5,
          "range": "18 m",
          "dmg": "4d6+2",
          "dmgType": "Psíquico",
          "desc": "Acerto: 16 (4d6 + 2) Psíquico (ou 1 Psíquico se alvo sufocando)."
        },
        {
          "name": "Ofegar para Sobreviver (Recarga 4–6)",
          "save": "SAB CD 15",
          "dmg": "4d6",
          "dmgType": "Psíquico",
          "desc": "Alvo que sofreu Psíquico no último minuto: TR SAB CD 15 ou 14 (4d6) Psíquico e acha que sufoca (TR SAB CD 15/turno [Desv. se sofreu Psíquico]; 3 falhas = Inconsciente 1 h; 3 sucessos encerra)."
        }
      ],
      "bonusActions": [
        {
          "name": "Ação Ardilosa",
          "desc": "Realiza Correr, Desengajar ou Esconder-se."
        }
      ],
      "lore": "Caçador de recompensas psíquico especialista em capturar alvos vivos convencendo suas mentes de que estão sufocando."
    },
    {
      "id": "tob3_rattleback_troll",
      "source": "ToB3",
      "priority": 6,
      "name": "Troll Cascavel",
      "en": "Rattleback Troll",
      "size": "Grande",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "7",
      "ac": 16,
      "hp": 126,
      "hpFormula": "12d10 + 60",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 18,
        "CON": 20,
        "INT": 7,
        "SAB": 12,
        "CAR": 7
      },
      "saves": {
        "CON": 8
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 7
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Gigante",
      "habitats": [
        "Deserto",
        "Montanha"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Chocalho Distrator / Caçador Noturno / Regeneração",
          "desc": "Conjurar magia verbal em 9 m exige TR CON CD 15 ou perde a magia; Vantagem em Percepção no escuro; regenera 10 PV/turno (Fogo trava)."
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
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "save": "CON CD 15",
          "desc": "Acerto: 14 (2d8 + 5) Perfurante + 7 (2d6) Veneno; TR CON CD 15 ou Envenenado 1 min sem poder recuperar PV."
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
          "name": "Borrifo Venenoso (Recarga 5–6)",
          "save": "CON CD 15",
          "dmg": "8d6",
          "dmgType": "Veneno",
          "desc": "Cone 9 m: TR CON CD 15 ou 28 (8d6) Veneno e Envenenado 1 min sem curar PV (metade sem envenenar)."
        }
      ],
      "lore": "Troll ofídico noturno das terras áridas cujo chocalho dorsal interrompe magias verbais e cujo veneno impede cura."
    },
    {
      "id": "tob3_breakwater_troll",
      "source": "ToB3",
      "priority": 6,
      "name": "Troll Quebra-Mar",
      "en": "Breakwater Troll",
      "size": "Grande",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "7",
      "ac": 15,
      "hp": 105,
      "hpFormula": "10d10 + 50",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 20,
        "INT": 7,
        "SAB": 14,
        "CAR": 9
      },
      "skills": {
        "Atletismo": 7,
        "Percepção": 5
      },
      "resistances": [
        "Ácido",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Entende Gigante, mas não fala",
      "habitats": [
        "Costa",
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Regeneração",
          "desc": "Recupera 10 PV/turno (dano Elétrico ou Energia trava a regeneração)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Pancadas (2 acertos em Grande/menor: TR FOR CD 15 ou arremessado 4,5 m e Caído) ou três Rajadas de Água."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "3d6+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 14 (3d6 + 4) Concussão."
        },
        {
          "name": "Rajada de Água",
          "atkType": "Mágico à Distância",
          "atkBonus": 5,
          "range": "18 m",
          "dmg": "2d8+2",
          "dmgType": "Concussão",
          "extraDmg": "1d6 Frio",
          "desc": "Acerto: 11 (2d8 + 2) Concussão mais 3 (1d6) Frio."
        },
        {
          "name": "Maré Violenta (Recarga 5–6)",
          "save": "FOR CD 15",
          "dmg": "8d6",
          "dmgType": "Concussão",
          "desc": "Linha 9×3 m: TR FOR CD 15 (Desv. submerso) ou 28 (8d6) Concussão e empurrado 4,5 m (metade sem empurrar; aproximar-se custa 2× ou 4× submerso)."
        }
      ],
      "lore": "Troll costeiro acorrentado por bruxas do mar a portos litorâneos que briga furiosamente na rebentação durante tempestades."
    },
    {
      "id": "tob3_vampiric_vanguard",
      "source": "ToB3",
      "priority": 6,
      "name": "Vanguarda Vampírica",
      "en": "Vampiric Vanguard",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "7",
      "ac": 14,
      "hp": 127,
      "hpFormula": "15d8 + 60",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "climb": 6
      },
      "attrs": {
        "FOR": 19,
        "DES": 16,
        "CON": 18,
        "INT": 11,
        "SAB": 10,
        "CAR": 8
      },
      "saves": {
        "DES": 6,
        "SAB": 3
      },
      "skills": {
        "Atletismo": 7,
        "Acrobacia": 6,
        "Percepção": 3
      },
      "resistances": [
        "Necrótico",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Os idiomas que conhecia em vida",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        },
        {
          "name": "Sedento de Sangue / Fraquezas de Vampiro",
          "desc": "Abaixo de metade dos PV tem Vantagem em ataques corpo a corpo contra vivos; fraquezas clássicas (proibição, água corrente 20 Ácido, estaca, sol 20 Radiante)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e duas Garras (acertar ambas as Garras no mesmo alvo: TR CON CD 15 ou +7 [2d6] Cortante curando a vanguarda)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Necrótico",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante + 7 (2d6) Necrótico (reduz PV máx. e cura a vanguarda igual ao Necrótico)."
        },
        {
          "name": "Garra",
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
          "name": "Pés Ligeiros",
          "desc": "Realiza a ação Correr."
        }
      ],
      "lore": "Ex-paladino corrompido em tropa de choque vampírica sem regeneração passiva, dependendo do sangue dos inimigos em combate para se curar."
    },
    {
      "id": "tob3_voidclaw_zombie",
      "source": "ToB3",
      "priority": 6,
      "name": "Zumbi Garra-do-Vazio",
      "en": "Voidclaw Zombie",
      "size": "Pequeno",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "7",
      "ac": 14,
      "hp": 143,
      "hpFormula": "26d6 + 52",
      "initBonus": 4,
      "speed": {
        "walk": 12,
        "climb": 6
      },
      "attrs": {
        "FOR": 11,
        "DES": 18,
        "CON": 15,
        "INT": 14,
        "SAB": 6,
        "CAR": 5
      },
      "skills": {
        "Furtividade": 7
      },
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 8",
      "languages": "Comum, Dialeto do Vazio",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Movimento Errático / Resistência à Expulsão / Fortitude de Morto-Vivo",
          "desc": "Oportunidades contra ele têm Desv.; Vantagem contra expulsão; TR CON CD 5+dano fica a 1 PV."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Garras do Vazio ou três Raios do Vazio."
        },
        {
          "name": "Garra do Vazio",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Necrótico",
          "save": "CON CD 15",
          "desc": "Acerto: 8 (1d8 + 4) Cortante + 7 (2d6) Necrótico; vivo faz TR CON CD 15 ou sofre 3 (1d6) Necrótico/turno (Arcanismo CD 12 ou cura mágica purifica)."
        },
        {
          "name": "Raio do Vazio",
          "atkType": "Mágico à Distância",
          "atkBonus": 5,
          "range": "36 m",
          "dmg": "4d6+2",
          "dmgType": "Necrótico",
          "desc": "Acerto: 16 (4d6 + 2) Necrótico."
        }
      ],
      "bonusActions": [
        {
          "name": "Lutador Ágil",
          "desc": "Realiza Correr ou Desengajar."
        }
      ],
      "lore": "Zumbi ágil e inteligente deformado pelo Vazio que fala com autoridade sinistra e comanda mortos-vivos menores para cultos apocalípticos."
    },
    /* === ENTREGA 30: Creature Codex Revised (Parte 1) === */
    {
      "id": "cc_sammael",
      "source": "CC",
      "priority": 7,
      "name": "Anjo, Sammael",
      "en": "Sammael",
      "size": "Médio",
      "type": "Celestial",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "7",
      "ac": 16,
      "hp": 110,
      "hpFormula": "17d8 + 34",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "fly": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 10,
        "CON": 14,
        "INT": 10,
        "SAB": 19,
        "CAR": 12
      },
      "saves": {
        "SAB": 7,
        "CAR": 4
      },
      "skills": {
        "Intuição": 7,
        "Percepção": 7
      },
      "resistances": [
        "Radiante"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 17",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Planar (Planos Superiores)"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Dever Sagrado",
          "desc": "Destruidor (2× dano estruturas); Executor (Vantagem e localização exata da presa designada); Punidor (reduzir a 0 PV causa -1d6 CAR permanente até Restauração Maior)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques corpo a corpo da forma ativa."
        },
        {
          "name": "Machado Grande (Executor)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d12+4",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Radiante",
          "save": "SAB CD 16",
          "desc": "Acerto: 10 (1d12 + 4) Cortante + 9 (2d8) Radiante; TR SAB CD 16 ou Amedrontado 1 turno."
        },
        {
          "name": "Pancada (Destruidor)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Fogo",
          "extraDmg": "2d8 Radiante",
          "save": "FOR CD 16",
          "desc": "Acerto: 11 (2d6 + 4) Fogo + 9 (2d8) Radiante; TR FOR CD 16 ou empurrado 3 m."
        },
        {
          "name": "Chicote (Punidor)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "1d4+4",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Radiante",
          "save": "CON CD 16",
          "desc": "Acerto: 6 (1d4 + 4) Cortante + 9 (2d8) Radiante (reduz PV máx. até descanso); TR CON CD 16 ou Atordoado 1 turno."
        }
      ],
      "bonusActions": [
        {
          "name": "Alternar Propósito",
          "desc": "Alterna entre as formas Destruidor, Executor e Punidor."
        }
      ],
      "lore": "Anjo da severidade divina envolto em névoa negra que alterna entre Executor, Destruidor e Punidor sem perder sua bondade inabalável."
    },
    {
      "id": "cc_chuhaister",
      "source": "CC",
      "priority": 7,
      "name": "Chuhaister",
      "en": "Chuhaister",
      "size": "Grande",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "7",
      "ac": 16,
      "hp": 157,
      "hpFormula": "15d10 + 75",
      "initBonus": -1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 22,
        "DES": 9,
        "CON": 20,
        "INT": 10,
        "SAB": 11,
        "CAR": 12
      },
      "saves": {
        "CON": 8
      },
      "skills": {
        "Atletismo": 9
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 10",
      "languages": "Gigante, Orc, Silvestre",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Ruína-de-Fadas / Sensibilidade à Luz",
          "desc": "Feéricos em 18 m não recuperam magias em descanso longo; vê através de ilusões ≤3º (Vant. ≥4º); Desv. sob luz plena."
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
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "5d6+6",
          "dmgType": "Concussão",
          "desc": "Acerto: 23 (5d6 + 6) Concussão."
        },
        {
          "name": "Rocha",
          "atkType": "À Distância",
          "atkBonus": 9,
          "range": "9/36 m",
          "dmg": "5d10+6",
          "dmgType": "Concussão",
          "desc": "Acerto: 33 (5d10 + 6) Concussão."
        }
      ],
      "reactions": [
        {
          "name": "Escudo de Madeira Morta (Recarga 5–6)",
          "desc": "Anula completamente o dano de um ataque contra si ou aliado em 9 m."
        }
      ],
      "lore": "Gigante florestal de pele de casca de árvore que odeia feéricos, carrega fadas engaioladas na cabeça e anula ilusões."
    },
    {
      "id": "cc_vellso",
      "source": "CC",
      "priority": 7,
      "name": "Demônio, Vellso",
      "en": "Vellso",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "7",
      "ac": 15,
      "hp": 120,
      "hpFormula": "16d8 + 48",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "climb": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 15,
        "CON": 16,
        "INT": 9,
        "SAB": 14,
        "CAR": 7
      },
      "saves": {
        "DES": 5,
        "CON": 6
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 8,
        "Sobrevivência": 5
      },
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
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Abissal, Telepatia 36 m",
      "habitats": [
        "Subterrâneo",
        "Planar (Abismo)"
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
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e uma Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "3d8 Necrótico",
          "save": "CON CD 15",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante; TR CON CD 15 ou 13 (3d8) Necrótico e Maldição da Carniça (sem cura mágica, +1 exaustão/descanso salvo CON CD 13, 2 sucessos ou Restauração Maior cura; morrer tem 75% de virar Zumbi de Sangue)."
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
      "lore": "Caçador abissal cinzento e silencioso que escala tetos e morde presas inteligentes para deixá-las apodrecer sob a Maldição da Carniça."
    },
    /* === ENTREGA 31: Creature Codex Revised (Parte 2) === */
    {
      "id": "cc_dhampir_commander",
      "source": "CC",
      "priority": 7,
      "name": "Comandante Dampiro",
      "en": "Dhampir Commander",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Dampiro",
      "alignment": "Qualquer Alinhamento",
      "cr": "7",
      "ac": 17,
      "hp": 97,
      "hpFormula": "13d8 + 39",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 17,
        "CON": 16,
        "INT": 14,
        "SAB": 12,
        "CAR": 19
      },
      "saves": {
        "FOR": 5,
        "DES": 6,
        "SAB": 4,
        "CAR": 7
      },
      "skills": {
        "Atletismo": 5,
        "Enganação": 7,
        "Intimidação": 7,
        "Persuasão": 7,
        "Furtividade": 6
      },
      "resistances": [
        "Necrótico"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum",
      "habitats": [
        "Urbano",
        "Planície"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Selvageria Inspiradora / Resistência de Morto-Vivo",
          "desc": "Aliados em 9 m que o vejam podem fazer 1 ataque corpo a corpo como Ação Bônus; Vantagem contra doenças."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz quatro Floretes ou quatro Arcos Curtos (pode trocar qualquer um por Agarrar ou Sede Sombria)."
        },
        {
          "name": "Florete",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 7 (1d8 + 3) Perfurante."
        },
        {
          "name": "Arco Curto",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "24/96 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante."
        },
        {
          "name": "Sede Sombria",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Necrótico",
          "desc": "Alvo agarrado/Incapacitado/Contido: 5 (1d4 + 3) Perf. + 7 (2d6) Necrótico (cura o comandante igualmente)."
        },
        {
          "name": "Charme Predatório / Liderança (1/Descanso)",
          "save": "CAR CD 15",
          "desc": "Charme Predatório (TR CAR CD 15); ou Liderança (+1d4 em ataques/TR de aliados em 9 m por 1 min)."
        }
      ],
      "lore": "Oficial dampiro carismático que lidera tropas na linha de frente inspirando ataques bônus em massa."
    },
    {
      "id": "cc_young_light_dragon",
      "source": "CC",
      "priority": 7,
      "name": "Dragão da Luz Jovem",
      "en": "Young Light Dragon",
      "size": "Grande",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "7",
      "ac": 15,
      "hp": 152,
      "hpFormula": "16d10 + 64",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "fly": 24
      },
      "attrs": {
        "FOR": 18,
        "DES": 10,
        "CON": 19,
        "INT": 14,
        "SAB": 16,
        "CAR": 15
      },
      "saves": {
        "DES": 3,
        "CON": 7,
        "SAB": 6,
        "CAR": 5
      },
      "skills": {
        "Percepção": 6,
        "Persuasão": 5
      },
      "immunities": [
        "Radiante"
      ],
      "conditionImmunities": [
        "Cego"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 36 m; Percepção passiva 16",
      "languages": "Dracônico",
      "habitats": [
        "Deserto",
        "Costa",
        "Planar (Plano Astral)"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil (sofre 5 [1d10] Energia se terminar turno dentro de objeto)."
        },
        {
          "name": "Iluminação / Viajante do Vazio",
          "desc": "Luz 4,5 m (+4,5 m); viaja entre estrelas sem ar/comida/sono."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d10+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 15 (2d10 + 4) Perfurante."
        },
        {
          "name": "Sopro (Recarga 5–6)",
          "save": "DES CD 15",
          "dmg": "8d10",
          "dmgType": "Radiante",
          "desc": "Cone 9 m: Radiante (TR DES CD 15 ou 44 [8d10] Radiante, metade em sucesso) OU Clarão (TR CON CD 15 ou Cego; Morto-Vivo TR SAB CD 15 ou expulso 1 min, ND ≤1 destruído)."
        }
      ],
      "lore": "Dragão estelar jovem capaz de deslizar pelos ventos solares entre estrelas sem precisar respirar ou dormir."
    },
    {
      "id": "cc_elf_enchanter",
      "source": "CC",
      "priority": 7,
      "name": "Encantador Elfo",
      "en": "Enchanter",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Elfo",
      "alignment": "Neutro",
      "cr": "7",
      "ac": 15,
      "hp": 58,
      "hpFormula": "13d8",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 14,
        "CON": 10,
        "INT": 19,
        "SAB": 13,
        "CAR": 19
      },
      "saves": {
        "INT": 7,
        "CAR": 7
      },
      "skills": {
        "Arcanismo": 7,
        "História": 7,
        "Percepção": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Élfico, Silvestre",
      "habitats": [
        "Floresta",
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Ancestralidade Feérica",
          "desc": "Vantagem em salvaguardas contra Enfeitiçado e imune a sono mágico."
        },
        {
          "name": "Alcance Feérico",
          "desc": "Magia de Encantamento ≥1º de alvo único pode afetar todas as criaturas em 3 m do alvo."
        }
      ],
      "actions": [
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 4 (1d4 + 2) Perfurante."
        },
        {
          "name": "Olhar Cativante",
          "save": "SAB CD 15",
          "desc": "Alvo a 9 m: TR SAB CD 15 ou Enfeitiçado/Incapacitado/desl. 0 por 1 min olhando só para ele (imune 24h após passar)."
        },
        {
          "name": "Conjuração",
          "desc": "Mago 13º, Inteligência CD 15, +7 ataque. Truques: Globos de Luz, Mãos Mágicas, Mensagem, Ilusão Menor, Prestidigitação. 1º (4): Enfeitiçar Pessoa*, Riso Histérico*, Armadura Arcana. 2º (3): Imobilizar Pessoa*, Invisibilidade, Sugestão*. 3º (3): Padrão Hipnótico, Relâmpago. 4º (3): Confusão*, Conjurar Elementais Menores. 5º (2): Dominar Pessoa*, Imobilizar Monstro*, Despistar, Modificar Memória*. 6º (1): Dança Irresistível*, Relâmpago em Cadeia. 7º (1): Rajada Prismática (*afetam todos em 3 m do alvo via Alcance Feérico)."
        }
      ],
      "reactions": [
        {
          "name": "Aparar Sedutor (Recarga 4–6)",
          "save": "CAR CD 15",
          "desc": "Atacante em 9 m faz TR CAR CD 15 ou interrompe o ataque e não pode atacá-lo 1 turno."
        }
      ],
      "lore": "Diplomata e manipulador arcano élfico que expande encantamentos de alvo único para atingir todos ao redor do alvo."
    },
    /* === ENTREGA 32: Creature Codex Revised (Parte 3) === */
    {
      "id": "cc_goliath_longlegs",
      "source": "CC",
      "priority": 7,
      "name": "Aranha Pernilonga Golias",
      "en": "Goliath Longlegs",
      "size": "Imenso",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "7",
      "ac": 16,
      "hp": 162,
      "hpFormula": "12d20 + 36",
      "initBonus": 2,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 18,
        "DES": 15,
        "CON": 16,
        "INT": 4,
        "SAB": 13,
        "CAR": 3
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 5
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Expansiva / Camuflagem e Aparência Falsa / Pernas Vulneráveis (8)",
          "desc": "Criaturas menores atravessam seu espaço; imóvel parece árvores; cada ≥20 dano/turno destrói 1 perna (acima de 4: imune a Caído/Contido; ao perder a 5ª+: TR CON CD 13 ou cai esmagando raio 1,5 m em 21 [6d6] Conc. TR DES CD 15)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e um ataque de Perna por perna restante (pode trocar 2 Pernas por Puxar)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Veneno",
          "save": "CON CD 15",
          "desc": "Acerto: 8 (1d8 + 4) Perf. + TR CON CD 15 ou 9 (2d8) Veneno (0 PV estabiliza Envenenado e Paralisado 1 h)."
        },
        {
          "name": "Perna",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "4,5 m",
          "dmg": "1d4+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d4 + 4) Perfurante."
        },
        {
          "name": "Teia Paralisante (Recarga 5–6)",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "9/18 m",
          "dmg": "0",
          "dmgType": "Veneno",
          "save": "CON CD 15",
          "desc": "Grande/menor Contido (FOR CD 15 ou teia CA 12, 15 PV, vuln. Fogo) e TR CON CD 15 ou Paralisado 1 min."
        },
        {
          "name": "Puxar",
          "desc": "Puxa alvo na teia 9 m; se ficar a 3 m faz 1 Mordida como Ação Bônus."
        }
      ],
      "lore": "Aranha colossal cujas oito pernas se confundem com troncos de árvores na floresta, tombando sobre intrusos se perder metade delas."
    },
    {
      "id": "cc_armory_golem",
      "source": "CC",
      "priority": 7,
      "name": "Golem de Arsenal",
      "en": "Armory Golem",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "7",
      "ac": 15,
      "hp": 144,
      "hpFormula": "17d10 + 51",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 14,
        "CON": 16,
        "INT": 10,
        "SAB": 10,
        "CAR": 2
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Entende os idiomas do criador, mas não fala",
      "habitats": [
        "Urbano",
        "Planície"
      ],
      "treasure": "Armamentos",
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
          "name": "Fraqueza do Foco / Explorar Arsenal",
          "desc": "Crítico pode desativar 1 arma ou atacar o foco; agarrado pode ter foco arrancado (ação FOR CD 15), forçando TR CON CD 8 (+1/turno) ou desmonta morrendo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz quaisquer dois ataques com armas."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d12+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 11 (1d12 + 5) Concussão."
        },
        {
          "name": "Golpe de Arma de Haste",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "1d12+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 11 (1d12 + 5) Perfurante."
        },
        {
          "name": "Saraivada de Besta",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "24/96 m",
          "dmg": "2d8+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 11 (2d8 + 2) Perfurante."
        },
        {
          "name": "Muralha de Escudos (Recarga 4–6)",
          "desc": "Recupera 10 PV e ganha +2 CA até fim do próx. turno."
        }
      ],
      "lore": "Pilha animada de espadas, escudos, bestas e lanças mantida viva por uma arma-foco central criada por magos de guerra durante cercos."
    },
    {
      "id": "cc_bone_golem",
      "source": "CC",
      "priority": 7,
      "name": "Golem de Ossos",
      "en": "Bone Golem",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "7",
      "ac": 16,
      "hp": 67,
      "hpFormula": "9d8 + 27",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 17,
        "INT": 3,
        "SAB": 10,
        "CAR": 1
      },
      "immunities": [
        "Necrótico",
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Entende os idiomas do criador, mas não fala",
      "habitats": [
        "Subterrâneo",
        "Urbano"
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
          "name": "Frenesi / Absorção Necrótica / Aparência Falsa",
          "desc": "Com ≤30 PV, 6 no d6 entra em frenesi (criador acalma Persuasão CD 15); Necrótico cura PV iguais; imóvel parece esqueleto."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Necrótico",
          "desc": "Acerto: 10 (2d6 + 3) Cortante mais 7 (2d6) Necrótico."
        },
        {
          "name": "Estilhaço Ósseo",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "18/72 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Necrótico",
          "desc": "Acerto: 7 (1d8 + 3) Perfurante mais 7 (2d6) Necrótico."
        }
      ],
      "lore": "Constructo ágil criado por arcanistas carniçais disfarçado de esqueleto (Arcanismo CD 20 nota) para enganar clérigos e absorver dano necrótico."
    },
    {
      "id": "cc_ijiraq",
      "source": "CC",
      "priority": 7,
      "name": "Ijiraq",
      "en": "Ijiraq",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "7",
      "ac": 14,
      "hp": 136,
      "hpFormula": "16d8 + 64",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 13,
        "CON": 19,
        "INT": 11,
        "SAB": 15,
        "CAR": 9
      },
      "skills": {
        "Percepção": 5
      },
      "senses": "Visão no Escuro 18 m, Visão Verdadeira 9 m; Percepção passiva 15",
      "languages": "Silvestre",
      "habitats": [
        "Ártico",
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Perda de Memória",
          "desc": "Após encontrá-lo, alvo faz TR SAB CD 15 ou esquece rapidamente o encontro e sua presença."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras (forma real) ou uma Chifrada e uma Garra (híbrida)."
        },
        {
          "name": "Chifrada (Híbrida)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Veneno",
          "desc": "Acerto: 7 (1d8 + 3) Perfurante mais 9 (2d8) Veneno."
        },
        {
          "name": "Garra (Real/Híbrida)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "extraDmg": "3d8 Veneno",
          "desc": "Acerto: 6 (1d6 + 3) Cortante mais 13 (3d8) Veneno."
        },
        {
          "name": "Invisibilidade (Real) / Mudar Forma",
          "desc": "Fica Invisível (concentração) até atacar; ou polimorfa em Besta ND ≤7 ou híbrido caribu."
        }
      ],
      "lore": "Feérico metamorfo do norte que atrai caçadores na forma de um caribu bípede, apaga a memória do encontro e detesta o mar."
    },
    {
      "id": "cc_jaanavar_jal",
      "source": "CC",
      "priority": 7,
      "name": "Jaanavar Jal",
      "en": "Jaanavar Jal",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "7",
      "ac": 15,
      "hp": 172,
      "hpFormula": "15d12 + 75",
      "initBonus": 2,
      "speed": {
        "walk": 6,
        "swim": 18
      },
      "attrs": {
        "FOR": 20,
        "DES": 14,
        "CON": 20,
        "INT": 6,
        "SAB": 13,
        "CAR": 10
      },
      "saves": {
        "FOR": 8,
        "CON": 8
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 5
      },
      "vulnerabilities": [
        "Frio"
      ],
      "immunities": [
        "Fogo"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Pântano",
        "Costa",
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Regeneração",
          "desc": "Recupera 10 PV/turno (Frio desativa no próx. turno)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e uma Constrição."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "3d10+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 21 (3d10 + 5) Perfurante."
        },
        {
          "name": "Constrição",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d10+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 10 (1d10 + 5) Concussão, Agarrado (CD 16) e Contido (máx. 1 Grande/menor)."
        },
        {
          "name": "Cuspe de Óleo Flamejante (Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "9d6",
          "dmgType": "Fogo",
          "desc": "Linha 12×1,5 m: TR DES CD 16 ou 31 (9d6) Fogo (metade em sucesso)."
        }
      ],
      "lore": "Verme fluvial branco gigantesco cujas glândulas de nafta incendeiam barcos inteiros e valem uma fortuna para alquimistas."
    },
    /* === ENTREGA 33: Creature Codex Revised (Parte 4) === */
    {
      "id": "cc_minotaur_moon_priestess",
      "source": "CC",
      "priority": 7,
      "name": "Minotauro Sacerdotisa Lunar",
      "en": "Moon Priestess",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "7",
      "ac": 14,
      "hp": 153,
      "hpFormula": "18d10 + 54",
      "initBonus": 0,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 11,
        "CON": 16,
        "INT": 10,
        "SAB": 16,
        "CAR": 12
      },
      "skills": {
        "Percepção": 9
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 19",
      "languages": "Abissal",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Investida / Memória Labiríntica",
          "desc": "Investida 3 m+; lembra qualquer caminho percorrido."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques corpo a corpo."
        },
        {
          "name": "Machado Lábris",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d12+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 17 (2d12 + 4) Cortante."
        },
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante (+9 [2d8] e TR FOR CD 15 ou empurrado 3 m e Caído após Investida 3 m+)."
        },
        {
          "name": "Conjuração",
          "desc": "Clériga 10º, Sabedoria CD 14, +6 ataque. Truques: Orientação, Luz, Resistência, Chama Sagrada, Taumaturgia. 1º (4): Perdição, Raio Guiador, Escudo da Fé. 2º (3): Imobilizar Pessoa, Localizar Objeto, Arma Espiritual. 3º (3): Rogar Maldição, Guardiões Espirituais. 4º (3): Banimento, Adivinhação, Moldar Rochas. 5º (2): Coluna de Chamas, Consagrar."
        }
      ],
      "lore": "Sacerdotisa de chifres prateados no coração do labirinto que amaldiçoa intrusos com confusão lunar."
    },
    {
      "id": "cc_ningyo",
      "source": "CC",
      "priority": 7,
      "name": "Ningyo",
      "en": "Ningyo",
      "size": "Pequeno",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "7",
      "ac": 15,
      "hp": 77,
      "hpFormula": "14d6 + 28",
      "initBonus": 5,
      "speed": {
        "walk": 0,
        "fly": 18,
        "swim": 18
      },
      "attrs": {
        "FOR": 8,
        "DES": 21,
        "CON": 15,
        "INT": 14,
        "SAB": 11,
        "CAR": 7
      },
      "saves": {
        "FOR": 2,
        "DES": 8,
        "SAB": 3
      },
      "skills": {
        "Enganação": 1,
        "Intuição": 3,
        "Percepção": 3
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo",
        "Necrótico",
        "Veneno"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 13",
      "languages": "Aquan, Comum, Dialeto Obscuro",
      "habitats": [
        "Subaquático",
        "Costa"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aquático / Maldição do Infortúnio",
          "desc": "Respira água (prende ar 1 h); ataques errados contra ele redirecionam-se automaticamente a outra criatura a 1,5 m dele ou do atacante."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz quatro ataques de Tentáculo Farpado."
        },
        {
          "name": "Tentáculo Farpado",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d6+5",
          "dmgType": "Perfurante",
          "extraDmg": "1d10 Veneno",
          "desc": "Acerto: 8 (1d6 + 5) Perfurante mais 5 (1d10) Veneno."
        }
      ],
      "reactions": [
        {
          "name": "Compartilhar Dor",
          "save": "CON CD 15",
          "desc": "Reduz dano recebido à metade; alvo a 18 m faz TR CON CD 15 ou Desv. em tudo até fim do próx. turno."
        }
      ],
      "lore": "Peixe voador de rosto humano e bigodes tentaculares cuja carne crua concede juventude eterna mas cuja presença traz desgraça."
    },
    {
      "id": "cc_pech_lithlord",
      "source": "CC",
      "priority": 7,
      "name": "Pech Litolorde",
      "en": "Pech Lithlord",
      "size": "Pequeno",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "7",
      "ac": 17,
      "hp": 104,
      "hpFormula": "16d6 + 48",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 11,
        "CON": 16,
        "INT": 11,
        "SAB": 18,
        "CAR": 13
      },
      "skills": {
        "Atletismo": 7,
        "Percepção": 7
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído",
        "Contido",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 17",
      "languages": "Comum, Terran, Subcomum",
      "habitats": [
        "Subterrâneo",
        "Montanha",
        "Planar (Terra)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Sensibilidade à Luz",
          "desc": "Sob luz plena, Desvantagem em jogadas de ataque e testes de Percepção baseados na visão."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Picaretas e um Martelo (acertar 2 no mesmo alvo: TR CON CD 15 ou Atordoado 1 min)."
        },
        {
          "name": "Picareta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 8 (1d8 + 4) Perfurante."
        },
        {
          "name": "Martelo",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 7 (1d6 + 4) Concussão."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria, CD 15, sem materiais. À vontade: Consertar, Onda Trovejante (4d8). 3/dia: Despedaçar (4d8). 1/dia cada: Fundir-se às Pedras, Moldar Rochas."
        }
      ],
      "bonusActions": [
        {
          "name": "Um com a Pedra (1/Descanso)",
          "desc": "Em contato com pedra bruta, ganha resistência a Perfurante e Cortante até fim do próx. turno."
        }
      ],
      "lore": "Sábio iluminado dos pech que viaja entre clãs ensinando a harmonia com a pedra e moldando rochas à vontade."
    },
    {
      "id": "cc_greater_scrag",
      "source": "CC",
      "priority": 7,
      "name": "Scrag Maior",
      "en": "Greater Scrag",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "7",
      "ac": 16,
      "hp": 127,
      "hpFormula": "15d10 + 45",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "swim": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 10,
        "CON": 17,
        "INT": 10,
        "SAB": 10,
        "CAR": 11
      },
      "saves": {
        "FOR": 8,
        "CON": 6
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Abissal, Aquan, Gigante",
      "habitats": [
        "Subaquático",
        "Costa"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Frenesi de Sangue / Regeneração",
          "desc": "Vantagem corpo a corpo contra feridos; regenera 10 PV/turno na água (Ácido/Fogo desativam)."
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
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 14 (2d8 + 5) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "3d4+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 12 (3d4 + 5) Cortante."
        }
      ],
      "lore": "Líder afundador de embarcações dos scrags, movido por frenesi de sangue e regeneração aquática acelerada."
    },
    {
      "id": "cc_sentinel_in_darkness",
      "source": "CC",
      "priority": 7,
      "name": "Sentinela nas Trevas",
      "en": "Sentinel in Darkness",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "7",
      "ac": 13,
      "hp": 136,
      "hpFormula": "16d10 + 48",
      "initBonus": -1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 9,
        "CON": 16,
        "INT": 6,
        "SAB": 18,
        "CAR": 1
      },
      "skills": {
        "Percepção": 7
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Paralisado",
        "Petrificado",
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 18 m; Percepção passiva 17",
      "languages": "Entende os idiomas do criador, mas não fala",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Flagelo dos Buscadores / Guardião de Cofres",
          "desc": "Vantagem contra criaturas com Visão no Escuro, às Cegas ou Verdadeira; +5 na CD para achar portas secretas/paredes ilusórias em 450 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Punhos de Pedra (acertar ambos em Grande/menor: TR SAB CD 15 ou 1 item pequeno não-arma/armadura teleporta aleatoriamente em 60 m)."
        },
        {
          "name": "Punho de Pedra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d12+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 18 (2d12 + 5) Concussão."
        },
        {
          "name": "Maldição do Andarilho (Recarga 6)",
          "save": "SAB CD 15",
          "dmg": "3d6",
          "dmgType": "Psíquico",
          "desc": "Alvo a 9 m: TR SAB CD 15 ou desl. metade, sem recuperar PV e sofre 10 (3d6) Psíquico a cada 24 h sem descobrir segredo novo (até Remover Maldição)."
        }
      ],
      "lore": "Golem de pedra vendado de quatro braços envolto num manto de mapas antigos que oculta passagens secretas e teleporta tesouros."
    },
    {
      "id": "cc_alabaster_tree",
      "source": "CC",
      "priority": 7,
      "name": "Árvore de Alabastro",
      "en": "Alabaster Tree",
      "size": "Enorme",
      "type": "Celestial",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "7",
      "ac": 18,
      "hp": 115,
      "hpFormula": "11d12 + 44",
      "initBonus": 0,
      "speed": {
        "walk": 3
      },
      "attrs": {
        "FOR": 20,
        "DES": 10,
        "CON": 18,
        "INT": 10,
        "SAB": 14,
        "CAR": 10
      },
      "saves": {
        "FOR": 8
      },
      "skills": {
        "Percepção": 5
      },
      "immunities": [
        "Radiante"
      ],
      "conditionImmunities": [
        "Atordoado"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 15",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Floresta",
        "Planar (Planos Superiores)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Nutrir os Juncos / Semelhante Chama Semelhante / Repouso da Alma",
          "desc": "Juncos Sagrados em 18 m têm Vant. em TR; detecta Bons em 18 m; ser Bom descansando curto a 3 m ganha descanso longo."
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
          "reach": "3 m",
          "dmg": "3d4+5",
          "dmgType": "Concussão",
          "extraDmg": "1d8 Radiante",
          "desc": "Acerto: 12 (3d4 + 5) Concussão + 4 (1d8) Radiante e Agarrado (CD 16)."
        },
        {
          "name": "Espécie (Salgueiro/Carvalho/Pinheiro)",
          "save": "DES CD 15",
          "dmg": "4d8",
          "dmgType": "Perfurante",
          "desc": "Salgueiro: Engolfa agarrado em folhas (13 [3d8] Cort./turno; 15+ dano interno TR CON CD 14 solta). Carvalho: Arremessa agarrado 12 m Caído (3 [1d6]/3 m). Pinheiro (Recarga 5–6): Nuvem de Agulhas em 9 m (TR DES CD 15 ou 18 [4d8] Perf.)."
        }
      ],
      "bonusActions": [
        {
          "name": "Avanço Impetuoso (3/Dia)",
          "desc": "Move até 5× seu deslocamento (15 m) deixando rastro de terreno difícil."
        }
      ],
      "lore": "Árvore celestial de tronco duro como aço e folhagem luminosa que guarda bosques purificadores e dá benefícios de descanso longo em descansos curtos a seres Bons."
    },
    /* === ENTREGA 34A: Creature Codex Revised (Parte 5 — Bloco 1/3) === */
    {
      "id": "cc_giant_sloth",
      "source": "CC",
      "priority": 7,
      "name": "Preguiça Gigante",
      "en": "Giant Sloth",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "7",
      "ac": 15,
      "hp": 168,
      "hpFormula": "16d10 + 80",
      "initBonus": 0,
      "speed": {
        "walk": 6,
        "climb": 6
      },
      "attrs": {
        "FOR": 19,
        "DES": 10,
        "CON": 19,
        "INT": 3,
        "SAB": 12,
        "CAR": 10
      },
      "saves": {
        "FOR": 7
      },
      "skills": {
        "Atletismo": 7,
        "Percepção": 4
      },
      "resistances": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Colina",
        "Planície",
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Odor Fétido / Corrida do Caçador (1/Dia)",
          "desc": "Iniciar turno em 4,5 m exige TR CON CD 15 ou Desv. no próx. ataque/teste; 1/dia dobra desl. e ganha Vant. em todos os ataques por 1 rodada."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Garra e uma Mordida (+ Abraço da Preguiça se estiver agarrando)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "3d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 14 (3d6 + 4) Cortante e Agarrado (CD 15; máx. 1 Grande/menor)."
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
          "name": "Abraço da Preguiça",
          "save": "FOR CD 15",
          "dmg": "6d8",
          "dmgType": "Concussão",
          "desc": "Alvo agarrado: TR FOR CD 15 ou 27 (6d8) Concussão e Atordoado 1 turno (metade sem atordoar)."
        }
      ],
      "lore": "Predador carnívoro do tamanho de um elefante de garras como espadas longas que se enterra na lama à beira de rios para emboscar presas."
    },
    /* === ENTREGA 34B: Creature Codex Revised (Parte 5 — Bloco 2/3) === */
    {
      "id": "cc_warlocks_trumpetbloom",
      "source": "CC",
      "priority": 7,
      "name": "Trombeta-Florida do Bruxo",
      "en": "Warlock's Trumpetbloom",
      "size": "Grande",
      "type": "Planta",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "7",
      "ac": 15,
      "hp": 152,
      "hpFormula": "16d10 + 64",
      "initBonus": 0,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 17,
        "DES": 10,
        "CON": 18,
        "INT": 6,
        "SAB": 10,
        "CAR": 6
      },
      "saves": {
        "FOR": 6,
        "CON": 7
      },
      "skills": {
        "Furtividade": 3,
        "Percepção": 3
      },
      "resistances": [
        "Fogo"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Cego",
        "Surdo",
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 13",
      "languages": "Entende Dialeto do Vazio, mas não fala",
      "habitats": [
        "Floresta",
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Mente Alienígena",
          "desc": "Tentar comunicar-se com ela exige TR SAB CD 15 ou Amedrontado 1 min."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um Ferrão e duas Gavinhas."
        },
        {
          "name": "Ferrão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "2d12+3",
          "dmgType": "Perfurante",
          "save": "CON CD 15",
          "desc": "Acerto: 16 (2d12 + 3) Perfurante; TR CON CD 15 ou Envenenado e Paralisado 1 min."
        },
        {
          "name": "Gavinha",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "4,5 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 10 (2d6 + 3) Concussão e Agarrado (CD 14; 2 gavinhas, máx. 1 Médio/menor cada)."
        }
      ],
      "lore": "Planta carnívora alienígena mais alta que um ogro escapada de experimentos arcanos que paralisa vítimas com língua em ferrão."
    },
    {
      "id": "cc_tveirherjar",
      "source": "CC",
      "priority": 7,
      "name": "Tveirherjar",
      "en": "Tveirherjar",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "7",
      "ac": 18,
      "hp": 110,
      "hpFormula": "13d8 + 52",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 12,
        "CON": 19,
        "INT": 10,
        "SAB": 14,
        "CAR": 14
      },
      "skills": {
        "Furtividade": 4
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 18 m; Percepção passiva 12",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Ártico",
        "Montanha",
        "Planície"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Frenesi de Batalha / Espada de Niflheim / Rastreador Infalível",
          "desc": "Com ≤30 PV tem Vant. em todos os ataques; espada reduz luz em 9 m (plena→meia-luz→escuridão); rastreia einherjar em 300 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Espada Longa de Niflheim."
        },
        {
          "name": "Espada Longa de Niflheim",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Cortante",
          "extraDmg": "1d8 Necrótico",
          "desc": "Acerto: 13 (2d8 + 4) Cortante mais 4 (1d8) Necrótico."
        },
        {
          "name": "Lança do Céu do Norte (Recarga 5–6)",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "9/36 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Radiante",
          "desc": "Acerto: 7 (1d6 + 4) Perf. + 10 (3d6) Radiante e contorna alvo em luz (tveirherjar ganha Vant. contra ele 1 turno)."
        },
        {
          "name": "Olhar Aterrorizante (Recarga 5–6)",
          "save": "SAB CD 15",
          "desc": "Alvo a 9 m: TR SAB CD 15 ou Amedrontado e Paralisado 1 min."
        }
      ],
      "bonusActions": [
        {
          "name": "Maldição do Tveirherjar (Recarga 6)",
          "save": "CON CD 15",
          "dmg": "8d8",
          "dmgType": "Necrótico",
          "desc": "Alvo atingido pela Espada nesta rodada: TR CON CD 15 ou 36 (8d8) Necrótico (metade em sucesso; 0 PV transforma einherjar em tveirherjar ao pôr do sol)."
        }
      ],
      "lore": "Guerreiro morto com ódio no coração erguido por Nidhogg para caçar e corromper einherjar com sua espada devoradora de luz."
    },
    {
      "id": "cc_ursa_polaris",
      "source": "CC",
      "priority": 7,
      "name": "Ursa Polaris",
      "en": "Ursa Polaris",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "7",
      "ac": 15,
      "hp": 133,
      "hpFormula": "14d10 + 56",
      "initBonus": 1,
      "speed": {
        "walk": 12,
        "swim": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 12,
        "CON": 18,
        "INT": 4,
        "SAB": 16,
        "CAR": 5
      },
      "skills": {
        "Atletismo": 8,
        "Percepção": 6
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "immunities": [
        "Frio"
      ],
      "senses": "Percepção passiva 16",
      "languages": "Nenhum",
      "habitats": [
        "Ártico"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Camuflagem na Neve",
          "desc": "Vantagem em Furtividade em terreno nevado."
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
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d8+5",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Frio",
          "desc": "Acerto: 9 (1d8 + 5) Perfurante mais 7 (2d6) Frio."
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
          "name": "Sopro Gélido (Recarga 5–6)",
          "save": "DES CD 15",
          "dmg": "4d8+4d6",
          "dmgType": "Frio",
          "desc": "Cone 4,5 m: TR DES CD 15 ou 18 (4d8) Frio + 14 (4d6) Perfurante (metade em sucesso)."
        },
        {
          "name": "Reflexo Hipnótico (Recarga 5–6)",
          "save": "SAB CD 15",
          "dmg": "6d6",
          "dmgType": "Radiante",
          "desc": "Raio 9 m (quem vir): TR SAB CD 15 ou 21 (6d6) Radiante e Atordoado 1 min (dano ou ação acorda; metade sem atordoar)."
        }
      ],
      "lore": "Urso polar gigantesco com cristais de gelo nos ombros que refratam a luz para paralisar presas nas geleiras."
    },
    {
      "id": "cc_war_wyvern",
      "source": "CC",
      "priority": 7,
      "name": "Wyvern de Guerra",
      "en": "War Wyvern",
      "size": "Grande",
      "type": "Dragão",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "7",
      "ac": 15,
      "hp": 119,
      "hpFormula": "14d10 + 42",
      "initBonus": 1,
      "speed": {
        "walk": 6,
        "fly": 24
      },
      "attrs": {
        "FOR": 20,
        "DES": 12,
        "CON": 16,
        "INT": 6,
        "SAB": 14,
        "CAR": 6
      },
      "saves": {
        "SAB": 5
      },
      "skills": {
        "Atletismo": 8,
        "Percepção": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Entende Comum e Dracônico, mas não fala",
      "habitats": [
        "Montanha",
        "Planície",
        "Colina"
      ],
      "treasure": "Armamentos",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Monstro de Cerco",
          "desc": "Causa dobro de dano a objetos e estruturas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e um Ferrão (voando pode trocar 1 por Garras)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d6+5",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Veneno",
          "desc": "Acerto: 12 (2d6 + 5) Perfurante mais 10 (3d6) Veneno."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "3d8+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 18 (3d8 + 5) Cortante, Agarrado (CD 16) e Contido (máx. 1)."
        },
        {
          "name": "Ferrão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d6+5",
          "dmgType": "Perfurante",
          "extraDmg": "7d6 Veneno",
          "save": "CON CD 16",
          "desc": "Acerto: 12 (2d6 + 5) Perf. + TR CON CD 16 ou 24 (7d6) Veneno (metade em sucesso)."
        },
        {
          "name": "Cuspir Veneno (Recarga 5–6)",
          "save": "CON CD 16",
          "dmg": "12d6",
          "dmgType": "Veneno",
          "desc": "Alvo a 18 m: TR CON CD 16 ou 42 (12d6) Veneno (metade em sucesso)."
        }
      ],
      "lore": "Montaria dracônica blindada, leal e adestrada para destruir armas de cerco, cuspir veneno e atacar em sincronia com seu cavaleiro."
    },
    {
      "id": "cc_two_headed_eagle",
      "source": "CC",
      "priority": 7,
      "name": "Águia de Duas Cabeças",
      "en": "Two-Headed Eagle",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "7",
      "ac": 15,
      "hp": 142,
      "hpFormula": "15d12 + 45",
      "initBonus": 5,
      "speed": {
        "walk": 6,
        "fly": 30
      },
      "attrs": {
        "FOR": 20,
        "DES": 21,
        "CON": 16,
        "INT": 6,
        "SAB": 12,
        "CAR": 14
      },
      "skills": {
        "Acrobacia": 8,
        "Atletismo": 8,
        "Percepção": 4
      },
      "conditionImmunities": [
        "Enfeitiçado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 14",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Montanha",
        "Costa",
        "Colina"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Sobrevoo",
          "desc": "Não provoca ataques de oportunidade ao voar para fora do alcance inimigo."
        },
        {
          "name": "Duas Cabeças / Vigília",
          "desc": "Vant. Percepção e contra Cego/Enfeitiçado/Surdo/Amedrontado/Atordoado/Inconsciente; uma cabeça sempre vigia."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Mordidas e uma Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d10+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 16 (2d10 + 5) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 12 (2d6 + 5) Perfurante, Agarrado (CD 16) e Contido (máx. 1)."
        }
      ],
      "lore": "Ave de rapina colossal símbolo de vigilância capaz de enxergar criaturas invisíveis e atraída por armaduras brilhantes."
    },
    /* === ENTREGA 34C (FINAL): Creature Codex Revised (Parte 5 — Bloco 3/3) === */
    {
      "id": "cc_blood_mage",
      "source": "CC",
      "priority": 7,
      "name": "Mago de Sangue",
      "en": "Blood Mage",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Qualquer Raça",
      "alignment": "Qualquer Alinhamento Mau",
      "cr": "7",
      "ac": 16,
      "hp": 65,
      "hpFormula": "10d8 + 20",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 14,
        "INT": 18,
        "SAB": 12,
        "CAR": 13
      },
      "saves": {
        "INT": 7,
        "SAB": 4
      },
      "skills": {
        "Arcanismo": 7,
        "Medicina": 4
      },
      "senses": "Percepção passiva 11",
      "languages": "Comum mais três idiomas quaisquer",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Absorver Impurezas / Erudito do Sangue / Visão de Sangue / Regeneração",
          "desc": "Absorve e cospe venenos/doenças; Evasão de CON contra veneno/doença; beber sangue revela memórias (Atordoado 1 turno); cura 10 PV/turno."
        }
      ],
      "actions": [
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 6,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 5 (1d4 + 3) Perfurante."
        },
        {
          "name": "Banquete de Sangue (Recarga 5–6)",
          "save": "CON CD 15",
          "dmg": "10d6",
          "dmgType": "Necrótico",
          "desc": "Criaturas com sangue em 6 m: TR CON CD 15 ou 35 (10d6) Necrótico (metade em sucesso); ganha PV temp. = maior dano individual."
        },
        {
          "name": "Conjuração",
          "desc": "Mago 10º, Inteligência CD 15, +7 ataque. Truques: Espirro Ácido, Mãos Mágicas, Consertar, Rajada de Veneno, Prestidigitação. 1º (4): Enfeitiçar Pessoa, Vitalidade Falsa, Armadura Arcana (inclusa), Mísseis Mágicos. 2º (3): Flecha Ácida, Imobilizar Pessoa. 3º (3): Dissipar Magia, Medo, Voo, Toque Vampírico. 4º (3): Tentáculos Negros, Malogro. 5º (2): Conjurar Elemental (sangue/água), Vidência."
        }
      ],
      "lore": "Arcanista sanguinário temido em reinos civilizados que regenera ferimentos, lê memórias bebendo sangue e drena vidas ao redor."
    },
    {
      "id": "cc_void_speaker",
      "source": "CC",
      "priority": 7,
      "name": "Orador do Vazio",
      "en": "Void Speaker",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Qualquer Raça",
      "alignment": "Neutro e Mau",
      "cr": "7",
      "ac": 15,
      "hp": 54,
      "hpFormula": "12d8",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 9,
        "DES": 14,
        "CON": 11,
        "INT": 18,
        "SAB": 10,
        "CAR": 8
      },
      "saves": {
        "INT": 7,
        "SAB": 3
      },
      "skills": {
        "Arcanismo": 7,
        "História": 7
      },
      "resistances": [
        "Necrótico",
        "Psíquico"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 10",
      "languages": "Comum, Dialeto do Vazio mais três idiomas",
      "habitats": [
        "Deserto",
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Insano",
          "desc": "Vantagem em salvaguardas contra Enfeitiçado ou Amedrontado."
        }
      ],
      "actions": [
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 5,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 4 (1d4 + 2) Perfurante."
        },
        {
          "name": "Palavra do Vazio (Recarga 5–6)",
          "save": "CON/FOR/SAB CD 15",
          "dmg": "6d6",
          "dmgType": "Necrótico",
          "desc": "Inimigos em 9 m que ouçam: Decadente (TR CON CD 15 ou 21 [6d6] Necr.), Repulsora (TR FOR CD 15 ou 7 [2d6] Trovão, empurrado 4,5 m e Caído) ou Perturbadora (TR SAB CD 15 ou Amedrontado 1 min)."
        },
        {
          "name": "Conjuração",
          "desc": "Mago 9º, Inteligência CD 15, +7 ataque. Truques: Raio de Fogo, Ilusão Menor, Prestidigitação, Toque Chocante. 1º (4): Mãos Flamejantes, Armadura Arcana (inclusa), Mísseis Mágicos. 2º (3): Imobilizar Pessoa, Passo Nebuloso, Sugestão. 3º (3): Contramágica, Dissipar Magia, Medo. 4º (3): Tentáculos Negros, Malogro, Confusão. 5º (1): Cone de Frio."
        }
      ],
      "reactions": [
        {
          "name": "Repreensão do Além",
          "desc": "Atacante visível em 18 m que o acertar sofre 7 (2d6) Necrótico."
        }
      ],
      "lore": "Líder clandestino de cultos do Vazio que altera a realidade sussurrando antipalavras destrutivas."
    }
  ];

  monApi.registerMonsters(ND_7_MONSTROS);
})(typeof window !== "undefined" ? window : globalThis);
