/* ============================================================================
   LIVRO DA ALMA v5.0 — BESTIÁRIO OFICIAL: ND 5
   Arquivo: data/monstros/nd-5.js
   [PARCIAL — AGUARDANDO PRÓXIMAS ENTREGAS E RODAPÉ FINAL]
   ============================================================================ */

(function (global) {
  "use strict";

  const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO;
  if (!monApi) return;

  const ND_5_MONSTROS = [
    /* === ENTREGA 01: Monster Manual 2024 (Partes 1 e 2) === */
    {
      "id": "mm24_barlgura",
      "source": "MM2024",
      "priority": 1,
      "name": "Barlgura",
      "en": "Barlgura",
      "size": "Grande",
      "type": "Ínfero",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "5",
      "ac": 15,
      "hp": 85,
      "hpFormula": "10d10 + 30",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "climb": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 15,
        "CON": 16,
        "INT": 7,
        "SAB": 14,
        "CAR": 9
      },
      "saves": {
        "DES": 5,
        "CON": 6
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 5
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
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Abissal; telepatia 36 m",
      "habitats": [
        "Planos (Abismo)"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Restauração Demoníaca",
          "desc": "Se morrer fora do Abismo, dissolve-se em icor e ganha um novo corpo instantaneamente no Abismo com todos os seus PV."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida Atormentadora e dois ataques de Esmurrar."
        },
        {
          "name": "Mordida Atormentadora",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d12 Psíquico",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 11 (2d6 + 4) Perfurante mais 13 (2d12) Psíquico."
        },
        {
          "name": "Esmurrar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d10+4",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 9 (1d10 + 4) Concussão; se Grande ou menor, fica Caído."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria (CD 13), sem componentes materiais. 2/dia cada: Disfarçar-se, Invisibilidade (apenas pessoal). 1/dia cada: Constrição, Assassino Fantasmagórico (6º círculo)."
        }
      ],
      "bonusActions": [
        {
          "name": "Salto",
          "desc": "Salta até 12 m gastando 3 m de deslocamento."
        }
      ],
      "lore": "Demônios símios brutais movidos por instinto assassino e violência primal."
    },
    {
      "id": "mm24_giant_axe_beak",
      "source": "MM2024",
      "priority": 1,
      "name": "Bico-de-Machado Gigante",
      "en": "Giant Axe Beak",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "5",
      "ac": 15,
      "hp": 84,
      "hpFormula": "8d12 + 32",
      "initBonus": 5,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 21,
        "DES": 14,
        "CON": 19,
        "INT": 3,
        "SAB": 12,
        "CAR": 5
      },
      "skills": {
        "Percepção": 4
      },
      "senses": "Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Ártico",
        "Pradaria",
        "Colina"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Bico Afiado e um ataque de Garras."
        },
        {
          "name": "Bico Afiado",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d12+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 18 (2d12 + 5) Cortante, e outra criatura a até 1,5 m do alvo (à escolha do bico-de-machado) sofre 6 (1d12) Cortante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 14 (2d8 + 5) Perfurante; se Grande ou menor, fica Caído."
        }
      ],
      "lore": "Variedade colossal de bico-de-machado encontrada em ilhas isoladas e ermos primevos, competindo com dinossauros."
    },
    {
      "id": "mm24_bulette",
      "source": "MM2024",
      "priority": 1,
      "name": "Bulette",
      "en": "Bulette",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "5",
      "ac": 17,
      "hp": 94,
      "hpFormula": "9d10 + 45",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "burrow": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 11,
        "CON": 21,
        "INT": 2,
        "SAB": 10,
        "CAR": 5
      },
      "skills": {
        "Percepção": 6
      },
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 36 m; Percepção passiva 16",
      "languages": "Nenhum",
      "habitats": [
        "Pradaria",
        "Colina",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [],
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
          "dmg": "2d12+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 17 (2d12 + 4) Perfurante."
        },
        {
          "name": "Salto Mortal",
          "save": "DES CD 15",
          "dmg": "3d12",
          "dmgType": "Concussão",
          "desc": "Gasta 1,5 m de deslocamento para saltar a um espaço a até 4,5 m contendo criaturas Grandes ou menores. TR DES CD 15. Falha: 19 (3d12) Concussão e fica Caído. Sucesso: metade do dano e empurrado 1,5 m para longe."
        }
      ],
      "bonusActions": [
        {
          "name": "Salto",
          "desc": "Salta até 9 m gastando 3 m de deslocamento."
        }
      ],
      "lore": "Chamados de tubarões-da-terra, predadores subterrâneos blindados que irrompem do solo sobre suas presas."
    },
    {
      "id": "mm24_cambion",
      "source": "MM2024",
      "priority": 1,
      "name": "Cambion",
      "en": "Cambion",
      "size": "Médio",
      "type": "Ínfero",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 19,
      "hp": 105,
      "hpFormula": "14d8 + 42",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 18,
        "DES": 18,
        "CON": 16,
        "INT": 14,
        "SAB": 12,
        "CAR": 16
      },
      "saves": {
        "FOR": 7,
        "CON": 6,
        "INT": 5,
        "CAR": 6
      },
      "skills": {
        "Enganação": 6,
        "Percepção": 4,
        "Furtividade": 7
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Elétrico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 14",
      "languages": "Abissal, Comum, Infernal",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Relíquias",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garra ou Raio de Fogo em qualquer combinação."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Fogo",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 8 (1d8 + 4) Cortante mais 7 (2d6) Fogo."
        },
        {
          "name": "Raio de Fogo",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "36 m",
          "dmg": "3d6+3",
          "dmgType": "Fogo",
          "desc": "Ataque à Distância: +7, alcance 36 m. Acerto: 13 (3d6 + 3) Fogo."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 14), sem componentes materiais. 2/dia cada: Alterar-se, Comando (3º círculo), Detectar Magia. 1/dia cada: Dominar Pessoa (8º círculo), Viagem Planar (apenas pessoal)."
        }
      ],
      "lore": "Antigos mortais infundidos ou corrompidos pela magia dos Planos Inferiores, servindo senhores ínferos ou buscando poder próprio."
    },
    {
      "id": "mm24_barbed_devil",
      "source": "MM2024",
      "priority": 1,
      "name": "Diabo Farpado",
      "en": "Barbed Devil",
      "size": "Médio",
      "type": "Ínfero",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "5",
      "ac": 15,
      "hp": 110,
      "hpFormula": "13d8 + 52",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 17,
        "CON": 18,
        "INT": 12,
        "SAB": 14,
        "CAR": 14
      },
      "saves": {
        "FOR": 6,
        "CON": 7,
        "SAB": 5,
        "CAR": 5
      },
      "skills": {
        "Enganação": 5,
        "Intuição": 5,
        "Percepção": 8
      },
      "resistances": [
        "Frio"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m (não impedida por Escuridão mágica); Percepção passiva 18",
      "languages": "Infernal; telepatia 36 m",
      "habitats": [
        "Planos (Nove Infernos)"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Couro Farpado",
          "desc": "No início de cada turno do diabo, causa 5 (1d10) Perfurante a qualquer criatura que esteja agarrando ou que o esteja agarrando."
        },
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
          "desc": "Faz um ataque de Garras e um de Cauda, ou dois ataques de Arremessar Chama."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 10 (2d6 + 3) Perfurante; se Grande ou menor, fica Agarrado (CD 13 para escapar) por ambas as garras."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "2d10+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 3 m. Acerto: 14 (2d10 + 3) Cortante."
        },
        {
          "name": "Arremessar Chama",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "45 m",
          "dmg": "5d6",
          "dmgType": "Fogo",
          "desc": "Ataque à Distância: +5, alcance 45 m. Acerto: 17 (5d6) Fogo; objetos inflamáveis não vestidos ou carregados entram em combustão."
        }
      ],
      "lore": "Colecionadores infernais (hamatulas) que guardam cofres e barganham por relíquias raras e almas gananciosas."
    },
    {
      "id": "mm24_earth_elemental",
      "source": "MM2024",
      "priority": 1,
      "name": "Elemental da Terra",
      "en": "Earth Elemental",
      "size": "Grande",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "5",
      "ac": 17,
      "hp": 147,
      "hpFormula": "14d10 + 70",
      "initBonus": -1,
      "speed": {
        "walk": 9,
        "burrow": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 8,
        "CON": 20,
        "INT": 5,
        "SAB": 10,
        "CAR": 5
      },
      "vulnerabilities": [
        "Trovejante"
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
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 18 m; Percepção passiva 10",
      "languages": "Primordial (Terran)",
      "habitats": [
        "Montanha",
        "Planos (Plano Elemental da Terra)",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Deslizar na Terra",
          "desc": "Pode escavar terra e pedra não mágicas e não trabalhadas sem perturbar o material."
        },
        {
          "name": "Monstro de Cerco",
          "desc": "Causa o dobro de dano a objetos e estruturas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pancada ou Lançamento de Rocha em qualquer combinação."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d8+5",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 14 (2d8 + 5) Concussão."
        },
        {
          "name": "Lançamento de Rocha",
          "atkType": "À Distância",
          "atkBonus": 8,
          "range": "18 m",
          "dmg": "1d6+5",
          "dmgType": "Concussão",
          "desc": "Ataque à Distância: +8, alcance 18 m. Acerto: 8 (1d6 + 5) Concussão; se Grande ou menor, fica Caído."
        }
      ],
      "lore": "Espíritos primais fundidos a rochas e minérios que deslizam pelo solo e destroem fortificações."
    },
    {
      "id": "mm24_air_elemental",
      "source": "MM2024",
      "priority": 1,
      "name": "Elemental do Ar",
      "en": "Air Elemental",
      "size": "Grande",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "5",
      "ac": 15,
      "hp": 90,
      "hpFormula": "12d10 + 24",
      "initBonus": 5,
      "speed": {
        "walk": 3,
        "fly": 27,
        "hover": true
      },
      "attrs": {
        "FOR": 14,
        "DES": 20,
        "CON": 14,
        "INT": 6,
        "SAB": 10,
        "CAR": 6
      },
      "resistances": [
        "Concussão",
        "Elétrico",
        "Perfurante",
        "Cortante"
      ],
      "immunities": [
        "Veneno",
        "Trovejante"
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
      "languages": "Primordial (Auran)",
      "habitats": [
        "Deserto",
        "Montanha",
        "Planos (Plano Elemental do Ar)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Forma de Ar",
          "desc": "O elemental pode entrar no espaço de outra criatura e parar ali. Pode passar por um espaço de até 2,5 cm sem gastar movimento extra."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "O elemental realiza dois ataques de Pancada Trovejante."
        },
        {
          "name": "Pancada Trovejante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d8+5",
          "dmgType": "Trovejante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 14 (2d8 + 5) Trovejante."
        },
        {
          "name": "Redemoinho (Recarga 4–6)",
          "save": "FOR CD 13",
          "dmg": "4d10+2",
          "dmgType": "Trovejante",
          "desc": "TR FOR CD 13, uma criatura Média ou menor no espaço do elemental. Falha: 24 (4d10 + 2) Trovejante, empurrada até 6 m em linha reta para longe e derrubada Caída. Sucesso: apenas metade do dano."
        }
      ],
      "lore": "Espíritos energéticos do Plano Elemental do Ar que reúnem nuvens e vendavais em corpos mutáveis."
    },
    {
      "id": "mm24_fire_elemental",
      "source": "MM2024",
      "priority": 1,
      "name": "Elemental do Fogo",
      "en": "Fire Elemental",
      "size": "Grande",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "5",
      "ac": 13,
      "hp": 93,
      "hpFormula": "11d10 + 33",
      "initBonus": 3,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 10,
        "DES": 17,
        "CON": 16,
        "INT": 6,
        "SAB": 10,
        "CAR": 7
      },
      "resistances": [
        "Concussão",
        "Perfurante",
        "Cortante"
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
      "languages": "Primordial (Ignan)",
      "habitats": [
        "Deserto",
        "Planos (Plano Elemental do Fogo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aura de Fogo",
          "desc": "Ao final de cada turno do elemental, cada criatura em uma emanação de 3 m sofre 5 (1d10) Fogo, e criaturas e objetos inflamáveis na área começam a queimar."
        },
        {
          "name": "Forma de Fogo",
          "desc": "Passa por espaços de até 2,5 cm sem movimento extra e pode entrar e parar no espaço de outra criatura (causa 5 [1d10] Fogo na primeira entrada por turno)."
        },
        {
          "name": "Iluminação",
          "desc": "Emite luz plena em 9 m de raio e meia-luz por mais 9 m."
        },
        {
          "name": "Suscetibilidade à Água",
          "desc": "Sofre 3 (1d6) Frio para cada 1,5 m que se mover na água ou para cada galão (3,8 L) de água jogado sobre ele."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Queimar."
        },
        {
          "name": "Queimar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Fogo",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 10 (2d6 + 3) Fogo, e o alvo (criatura ou objeto inflamável) começa a queimar."
        }
      ],
      "lore": "Espíritos flamejantes que incendeiam tudo ao redor e emergem de fendas vulcânicas ou conjurações."
    },
    {
      "id": "mm24_flesh_golem",
      "source": "MM2024",
      "priority": 1,
      "name": "Golem de Carne",
      "en": "Flesh Golem",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Neutro",
      "cr": "5",
      "ac": 9,
      "hp": 127,
      "hpFormula": "15d8 + 60",
      "initBonus": -1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 9,
        "CON": 18,
        "INT": 6,
        "SAB": 10,
        "CAR": 5
      },
      "immunities": [
        "Elétrico",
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Entende Comum mais um idioma, mas não fala",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Arcana",
      "traits": [
        {
          "name": "Aversão ao Fogo",
          "desc": "Se sofrer dano de Fogo, tem Desvantagem em ataques e testes de atributo até o fim do próximo turno."
        },
        {
          "name": "Fúria Descontrolada",
          "desc": "Ao iniciar o turno Sangrando, role 1d6; em 6, entra em fúria atacando a criatura/objeto mais próximo até ser destruído ou deixar de estar Sangrando (o criador a até 18 m pode acalmá-lo com ação de Persuasão CD 15 por 1 turno)."
        },
        {
          "name": "Forma Imutável",
          "desc": "Não pode mudar de forma."
        },
        {
          "name": "Absorção Elétrica",
          "desc": "Sempre que submetido a dano Elétrico, recupera PV iguais ao dano Elétrico causado."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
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
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "extraDmg": "1d8 Elétrico",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 13 (2d8 + 4) Concussão mais 4 (1d8) Elétrico."
        }
      ],
      "lore": "Montagens macabras de partes de cadáveres reanimadas por relâmpagos e ciência ou magia profana."
    },
    /* === ENTREGA 02: Monster Manual 2024 (Partes 3 e 4) === */
    {
      "id": "mm24_hill_giant",
      "source": "MM 2024",
      "priority": 1,
      "name": "Gigante da Colina",
      "en": "Hill Giant",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "5",
      "ac": 13,
      "hp": 105,
      "hpFormula": "10d12 + 40",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 21,
        "DES": 8,
        "CON": 19,
        "INT": 5,
        "SAB": 9,
        "CAR": 6
      },
      "skills": {
        "Percepção": 2
      },
      "senses": "Percepção passiva 12",
      "languages": "Gigante",
      "habitats": [
        "Colina"
      ],
      "treasure": "Armamentos",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Clava de Árvore ou Arremesso de Entulho em qualquer combinação."
        },
        {
          "name": "Clava de Árvore",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "3d8+5",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 18 (3d8 + 5) Concussão; se Grande ou menor, fica Caído."
        },
        {
          "name": "Arremesso de Entulho",
          "atkType": "À Distância",
          "atkBonus": 8,
          "range": "18/72 m",
          "dmg": "2d10+5",
          "dmgType": "Concussão",
          "desc": "Ataque à Distância: +8, alcance 18/72 m. Acerto: 16 (2d10 + 5) Concussão, e o alvo fica Envenenado até o fim do próximo turno dele."
        }
      ],
      "lore": "Gigantes rústicos de vales e colinas escarpadas que empunham troncos e arremessam destroços fétidos."
    },
    {
      "id": "mm24_gladiator",
      "source": "MM 2024",
      "priority": 1,
      "name": "Gladiador",
      "en": "Gladiator",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro",
      "cr": "5",
      "ac": 16,
      "acNote": "Couro Batido, Escudo",
      "hp": 112,
      "hpFormula": "15d8 + 45",
      "initBonus": 5,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 15,
        "CON": 16,
        "INT": 10,
        "SAB": 12,
        "CAR": 15
      },
      "saves": {
        "FOR": 7,
        "DES": 5,
        "CON": 6,
        "SAB": 4
      },
      "skills": {
        "Atletismo": 10,
        "Atuação": 5
      },
      "gear": [
        "Escudo",
        "Lanças (3)",
        "Armadura de Couro Batido"
      ],
      "senses": "Percepção passiva 11",
      "languages": "Comum",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Armamentos, Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Lança. Pode substituir um deles por Golpe de Escudo."
        },
        {
          "name": "Lança",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +7, alcance 1,5 m ou distância 6/18 m. Acerto: 11 (2d6 + 4) Perfurante."
        },
        {
          "name": "Golpe de Escudo",
          "save": "FOR CD 15",
          "dmg": "2d4+4",
          "dmgType": "Concussão",
          "desc": "TR FOR CD 15, criatura visível a até 1,5 m. Falha: 9 (2d4 + 4) Concussão; se Média ou menor, fica Caída."
        }
      ],
      "reactions": [
        {
          "name": "Aparar",
          "desc": "Gatilho: atingido por ataque corpo a corpo enquanto empunha uma arma. Adiciona +3 à CA contra aquele ataque."
        }
      ],
      "lore": "Combatentes profissionais de arena que dominam a técnica marcial e o espetáculo diante de multidões."
    },
    {
      "id": "mm24_gorgon",
      "source": "MM 2024",
      "priority": 1,
      "name": "Górgona",
      "en": "Gorgon",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "5",
      "ac": 19,
      "hp": 114,
      "hpFormula": "12d10 + 48",
      "initBonus": 0,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 11,
        "CON": 18,
        "INT": 2,
        "SAB": 12,
        "CAR": 7
      },
      "skills": {
        "Percepção": 7
      },
      "conditionImmunities": [
        "Exaustão",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 17",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planície",
        "Colina"
      ],
      "treasure": "Qualquer",
      "traits": [],
      "actions": [
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d12+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 18 (2d12 + 5) Perfurante; se Grande ou menor e a górgona se moveu 6 m ou mais em linha reta imediatamente antes, fica Caído."
        },
        {
          "name": "Sopro Petrificante (Recarga 5–6)",
          "save": "CON CD 15",
          "desc": "TR CON CD 15, cone de 9 m. 1ª Falha: Contido (repete TR ao fim do próximo turno). 2ª Falha: Petrificado."
        }
      ],
      "bonusActions": [
        {
          "name": "Pisotear",
          "save": "DES CD 16",
          "dmg": "2d10+5",
          "dmgType": "Concussão",
          "desc": "TR DES CD 16, uma criatura Caída a até 1,5 m. Falha: 16 (2d10 + 5) Concussão (metade em sucesso)."
        }
      ],
      "lore": "Autômatos taurinos de placas de ferro criados por magos para guardar territórios com gás petrificante."
    },
    {
      "id": "mm24_night_hag",
      "source": "MM 2024",
      "priority": 1,
      "name": "Megera da Noite",
      "en": "Night Hag",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 17,
      "hp": 112,
      "hpFormula": "15d8 + 45",
      "initBonus": 5,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 15,
        "CON": 16,
        "INT": 16,
        "SAB": 14,
        "CAR": 16
      },
      "skills": {
        "Enganação": 6,
        "Intuição": 5,
        "Percepção": 5,
        "Furtividade": 5
      },
      "resistances": [
        "Frio",
        "Fogo"
      ],
      "conditionImmunities": [
        "Enfeitiçado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Abissal, Comum, Infernal, Primordial",
      "habitats": [
        "Planos (Planos Inferiores)"
      ],
      "treasure": "Arcana",
      "traits": [
        {
          "name": "Magia de Coven",
          "desc": "A até 9 m de pelo menos duas megeras aliadas, pode lançar uma destas magias (1/Descanso Longo cada, sem materiais, INT CD 14): Augúrio, Convocar Familiar, Identificar, Localizar Objeto, Vidência ou Servo Invisível."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        },
        {
          "name": "Bolsa de Almas",
          "desc": "Enquanto carrega sua bolsa (CA 15, 20 PV, Resistência a todo dano), pode usar Assombração de Pesadelo; se destruída, libera as almas (pode criar outra em 7 dias)."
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
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 13 (2d8 + 4) Cortante."
        },
        {
          "name": "Assombração de Pesadelo (1/Dia; Requer Bolsa de Almas)",
          "desc": "No Plano Etéreo, lança Sonho (INT CD 14) em alvo visível no Plano Material (falha se sob Proteção contra o Bem e o Mal ou Círculo Mágico). O dano reduz o PV máximo; se matar, aprisiona a alma na bolsa."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência (CD 14), sem componentes materiais. À vontade: Detectar Magia, Forma Etérea, Mísseis Mágicos (4º círculo). 2/dia cada: Assassino Fantasmagórico, Viagem Planar (apenas pessoal)."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar de Forma",
          "desc": "Transforma-se em Humanoide Pequeno ou Médio ou retorna à forma verdadeira."
        }
      ],
      "lore": "Corruptoras noturnas que atormentam mortais por meio de pesadelos para aprisionar suas almas e negociá-las nos Planos Inferiores."
    },
    {
      "id": "mm24_half_dragon",
      "source": "MM 2024",
      "priority": 1,
      "name": "Meio-Dragão",
      "en": "Half-Dragon",
      "size": "Médio",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro",
      "cr": "5",
      "ac": 18,
      "hp": 105,
      "hpFormula": "14d8 + 42",
      "initBonus": 5,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 14,
        "CON": 16,
        "INT": 10,
        "SAB": 15,
        "CAR": 14
      },
      "saves": {
        "DES": 5,
        "SAB": 5
      },
      "skills": {
        "Atletismo": 7,
        "Percepção": 5,
        "Furtividade": 5
      },
      "resistances": [
        "Tipo de dano escolhido na Origem Dracônica"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Origem Dracônica",
          "desc": "Associado a um tipo de dano dracônico (escolha do Mestre): Ácido, Frio, Fogo, Elétrico ou Veneno, definindo Resistência, Garra e Sopro."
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
          "reach": "3 m",
          "dmg": "1d4+4",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Dracônico",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 6 (1d4 + 4) Cortante mais 7 (2d6) do tipo da Origem Dracônica."
        },
        {
          "name": "Sopro de Dragão (Recarga 5–6)",
          "save": "DES CD 14",
          "dmg": "8d6",
          "dmgType": "Dracônico",
          "desc": "TR DES CD 14, cone de 9 m. Falha: 28 (8d6) do tipo da Origem Dracônica (metade em sucesso)."
        }
      ],
      "bonusActions": [
        {
          "name": "Salto",
          "desc": "Salta até 9 m gastando 3 m de deslocamento."
        }
      ],
      "lore": "Guerreiros criados por rituais com essência dracônica para servir como campeões e agentes de dragões."
    },
    {
      "id": "mm24_mezzoloth",
      "source": "MM 2024",
      "priority": 1,
      "name": "Mezzoloth",
      "en": "Mezzoloth",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Yugoloth",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 18,
      "hp": 75,
      "hpFormula": "10d8 + 30",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 11,
        "CON": 16,
        "INT": 7,
        "SAB": 14,
        "CAR": 10
      },
      "skills": {
        "Percepção": 5
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Elétrico"
      ],
      "immunities": [
        "Ácido",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Abissal, Infernal; telepatia 18 m",
      "habitats": [
        "Planos (Gehenna)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Restauração Infernal",
          "desc": "Se morrer fora de Gehenna, dissolve-se em icor e ganha novo corpo instantaneamente em Gehenna com todos os PV."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garras ou Tridente Mercurial em qualquer combinação."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d4+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 9 (2d4 + 4) Cortante; se Grande ou menor, fica Agarrado (CD 14) por duas de quatro garras e Contido até escapar."
        },
        {
          "name": "Tridente Mercurial",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Energia",
          "desc": "Ataque Corpo a Corpo ou à Distância: +7, alcance 1,5 m ou distância 6/18 m. Acerto: 8 (1d8 + 4) Perfurante mais 10 (3d6) Energia. Acerto ou Erro: retorna magicamente à garra após ataque à distância."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria (CD 13), sem componentes materiais. 1/dia cada: Névoa Mortal, Escuridão, Dissipar Magia."
        }
      ],
      "bonusActions": [
        {
          "name": "Teleporte (Recarga 5–6)",
          "desc": "Teleporta-se até 18 m para um espaço desocupado visível, podendo levar uma criatura que esteja agarrando até 1,5 m do destino."
        }
      ],
      "lore": "Mercenários yugoloths insetoides tenazes que servem quem lhes pagar em almas, relíquias ou portais."
    },
    {
      "id": "mm24_otyugh",
      "source": "MM 2024",
      "priority": 1,
      "name": "Otyugh",
      "en": "Otyugh",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro",
      "cr": "5",
      "ac": 14,
      "hp": 104,
      "hpFormula": "11d10 + 44",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 11,
        "CON": 19,
        "INT": 6,
        "SAB": 13,
        "CAR": 6
      },
      "saves": {
        "CON": 7
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 11",
      "languages": "Otyugh; telepatia 36 m (unidirecional)",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Qualquer",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e dois ataques de Tentáculo."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Perfurante",
          "save": "CON CD 15",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 12 (2d8 + 3) Perfurante e fica Envenenado. Ao terminar Descanso Longo, TR CON CD 15: em falha, PV máximo reduz em 5 (1d10); em sucesso, condição termina."
        },
        {
          "name": "Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "2d8+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 3 m. Acerto: 12 (2d8 + 3) Perfurante; se Médio ou menor, fica Agarrado (CD 13) por um de dois tentáculos."
        },
        {
          "name": "Pancada de Tentáculo",
          "save": "CON CD 14",
          "dmg": "3d8+3",
          "dmgType": "Concussão",
          "desc": "TR CON CD 14, cada criatura Agarrada pelo otyugh. Falha: 16 (3d8 + 3) Concussão e fica Atordoada até o início do próximo turno do otyugh. Sucesso: apenas metade do dano."
        }
      ],
      "lore": "Devoradores subterrâneos de detritos que se escondem em pilhas de lixo e atraem presas com telepatia rudimentar."
    },
    {
      "id": "mm24_pixie_wonderbringer",
      "source": "MM 2024",
      "priority": 1,
      "name": "Pixie Prodígio",
      "en": "Pixie Wonderbringer",
      "size": "Miúdo",
      "type": "Fada",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "5",
      "ac": 15,
      "hp": 60,
      "hpFormula": "24d4",
      "initBonus": 5,
      "speed": {
        "walk": 3,
        "fly": 9
      },
      "attrs": {
        "FOR": 2,
        "DES": 20,
        "CON": 10,
        "INT": 11,
        "SAB": 14,
        "CAR": 18
      },
      "skills": {
        "Arcanismo": 3,
        "Percepção": 5,
        "Furtividade": 8
      },
      "senses": "Percepção passiva 15",
      "languages": "Comum, Élfico, Silvestre",
      "habitats": [
        "Floresta",
        "Planos (Agrestia das Fadas)"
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
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pó de Fada."
        },
        {
          "name": "Pó de Fada",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "1,5 m",
          "range": "18 m",
          "dmg": "2d10+4",
          "dmgType": "Radiante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +7, alcance 1,5 m ou distância 18 m. Acerto: 15 (2d10 + 4) Radiante, e o alvo fica Enfeitiçado ou Envenenado (escolha da pixie) até o início do próximo turno da pixie."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 15), sem componentes materiais. À vontade: Luzes Dançantes, Druidismo, Invisibilidade (apenas pessoal). 1/dia cada: Detectar Pensamentos, Voo, Imagem Maior."
        }
      ],
      "bonusActions": [
        {
          "name": "Explosão de Maravilha (Recarga 5–6)",
          "desc": "Lança Constrição, Metamorfose ou Riso Histérico de Tasha sem componentes materiais usando Carisma (CD 15)."
        }
      ],
      "lore": "Pixies vibrantes que combinam espetáculos feéricos com poderosa magia defensiva das florestas."
    },
    /* === ENTREGA 03: Monster Manual 2024 (Parte 5 + Parte 6 Monstros R-Z) === */
    {
      "id": "mm24_wraith",
      "source": "MM 2024",
      "priority": 1,
      "name": "Aparição",
      "en": "Wraith",
      "size": "Médio ou Pequeno",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 13,
      "hp": 67,
      "hpFormula": "9d8 + 27",
      "initBonus": 3,
      "speed": {
        "walk": 1.5,
        "fly": 18,
        "hover": true
      },
      "attrs": {
        "FOR": 6,
        "DES": 16,
        "CON": 16,
        "INT": 12,
        "SAB": 14,
        "CAR": 15
      },
      "resistances": [
        "Ácido",
        "Concussão",
        "Frio",
        "Fogo",
        "Perfurante",
        "Cortante"
      ],
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Agarrado",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído",
        "Contido",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum mais dois outros idiomas",
      "habitats": [
        "Planos (Pendor das Sombras)",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Pode atravessar criaturas e objetos como terreno difícil; sofre 5 (1d10) Energia se terminar o turno dentro de um objeto."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, tem Desvantagem em testes de atributo e jogadas de ataque."
        }
      ],
      "actions": [
        {
          "name": "Drenar Vida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "4d8+3",
          "dmgType": "Necrótico",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 21 (4d8 + 3) Necrótico, e o PV máximo da criatura reduz no mesmo valor."
        },
        {
          "name": "Criar Espectro",
          "desc": "Alvo: cadáver Humanoide morto há no máximo 1 minuto a até 3 m. O espírito ergue-se como Espectro sob controle da aparição (máx. 7 espectros)."
        }
      ],
      "lore": "Personificações espectrais de malícia e terror que arrancam espíritos de cadáveres recentes como espectros."
    },
    {
      "id": "mm24_sahuagin_baron",
      "source": "MM 2024",
      "priority": 1,
      "name": "Barão Sahuagin",
      "en": "Sahuagin Baron",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "5",
      "ac": 16,
      "acNote": "Peitoral",
      "hp": 76,
      "hpFormula": "9d10 + 27",
      "initBonus": 5,
      "speed": {
        "walk": 9,
        "swim": 15
      },
      "attrs": {
        "FOR": 19,
        "DES": 15,
        "CON": 16,
        "INT": 14,
        "SAB": 13,
        "CAR": 17
      },
      "saves": {
        "DES": 5,
        "CON": 6,
        "SAB": 4
      },
      "skills": {
        "Percepção": 7
      },
      "resistances": [
        "Ácido",
        "Frio"
      ],
      "gear": [
        "Peitoral",
        "Tridente"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 17",
      "languages": "Sahuagin",
      "habitats": [
        "Costa",
        "Subaquático"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Frenesi Sanguinário",
          "desc": "Vantagem em jogadas de ataque contra qualquer criatura sem todos os seus PV."
        },
        {
          "name": "Anfíbio Limitado",
          "desc": "Respira ar e água, mas precisa submergir ao menos uma vez a cada 4 horas."
        },
        {
          "name": "Telepatia com Tubarões",
          "desc": "Controla magicamente tubarões a até 36 m usando telepatia especial."
        }
      ],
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
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +7, alcance 1,5 m ou distância 6/18 m. Acerto: 13 (2d8 + 4) Perfurante."
        }
      ],
      "reactions": [
        {
          "name": "Sangue Profano",
          "save": "CON CD 14",
          "dmg": "3d6",
          "dmgType": "Ácido",
          "desc": "Gatilho: sofre dano Perfurante ou Cortante. TR CON CD 14, criaturas à escolha em emanação de 1,5 m. Falha: 10 (3d6) Ácido e amaldiçoado até terminar Descanso Curto ou Longo (não se beneficia de Invisibilidade, deslocamento -3 m e todo Corruptor a até 36 m sente sua posição)."
        }
      ],
      "lore": "Campeões sahuagin de quatro braços abençoados por Sekolah com porte gigantesco e sangue ácido amaldiçoado."
    },
    {
      "id": "mm24_vampire_spawn",
      "source": "MM 2024",
      "priority": 1,
      "name": "Cria Vampírica",
      "en": "Vampire Spawn",
      "size": "Médio ou Pequeno",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 16,
      "hp": 90,
      "hpFormula": "12d8 + 36",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 16,
        "CON": 16,
        "INT": 11,
        "SAB": 10,
        "CAR": 12
      },
      "saves": {
        "DES": 6,
        "SAB": 3
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 6
      },
      "resistances": [
        "Necrótico"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum mais um outro idioma",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Escalada Aracnídea",
          "desc": "Pode escalar superfícies difíceis, inclusive tetos, sem teste de atributo."
        },
        {
          "name": "Fraqueza Vampírica",
          "desc": "Proibição (não entra em residência sem convite); Água Corrente (20 Ácido ao terminar turno nela); Estaca no Coração (destruído se perfurado no coração enquanto Incapacitado); Luz Solar (20 Radiante ao iniciar turno e Desvantagem em ataques e testes de atributo)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garra e usa Mordida."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 8 (2d4 + 3) Cortante; se Médio ou menor, fica Agarrado (CD 13 para escapar) por uma de duas garras."
        },
        {
          "name": "Mordida",
          "save": "CON CD 14",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Necrótico",
          "desc": "TR CON CD 14, criatura a até 1,5 m voluntária, Agarrada, Incapacitada ou Contida. Falha: 5 (1d4 + 3) Perfurante mais 10 (3d6) Necrótico; PV máximo do alvo reduz pelo dano Necrótico e a cria recupera a mesma quantidade de PV."
        }
      ],
      "bonusActions": [
        {
          "name": "Agilidade Imortal",
          "desc": "Realiza a ação Disparada ou Desengajar."
        }
      ],
      "lore": "Vampiros recém-criados dominados pela sede de sangue que servem seus criadores ou perseguem agendas depravadas."
    },
    {
      "id": "mm24_water_elemental",
      "source": "MM 2024",
      "priority": 1,
      "name": "Elemental da Água",
      "en": "Water Elemental",
      "size": "Grande",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "5",
      "ac": 14,
      "hp": 114,
      "hpFormula": "12d10 + 48",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "swim": 27
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 18,
        "INT": 5,
        "SAB": 10,
        "CAR": 8
      },
      "resistances": [
        "Ácido",
        "Fogo"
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
      "languages": "Primordial (Aquan)",
      "habitats": [
        "Costa",
        "Planos (Plano Elemental da Água)",
        "Pântano",
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Congelar",
          "desc": "Se sofrer dano de Frio, seu deslocamento diminui em 6 m até o fim de seu próximo turno."
        },
        {
          "name": "Forma de Água",
          "desc": "Pode entrar e parar no espaço de inimigos e atravessar espaços de até 2,5 cm sem movimento extra."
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
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 13 (2d8 + 4) Concussão; se Médio ou menor, fica Caído."
        },
        {
          "name": "Submergir (Recarga 4–6)",
          "save": "FOR CD 15",
          "dmg": "4d8+4",
          "dmgType": "Concussão",
          "desc": "TR FOR CD 15, cada criatura no espaço do elemental. Falha: 22 (4d8 + 4) Concussão; se Grande ou menor, fica Agarrada (CD 14; máx. 1 Grande ou 2 Médias/menores), Contida, sufocando se não respirar água e sofre 9 (2d8) Concussão no início de cada turno do elemental (aliado adjacente pode puxar com Atletismo CD 14). Sucesso: apenas metade do dano."
        }
      ],
      "lore": "Espíritos primordiais das ondas e marés capazes de esmagar inimigos com gêiseres e afogá-los em turbilhões."
    },
    {
      "id": "mm24_roper",
      "source": "MM 2024",
      "priority": 1,
      "name": "Estrangulador",
      "en": "Roper",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 20,
      "hp": 93,
      "hpFormula": "11d10 + 33",
      "initBonus": 5,
      "speed": {
        "walk": 3,
        "climb": 6
      },
      "attrs": {
        "FOR": 18,
        "DES": 8,
        "CON": 17,
        "INT": 7,
        "SAB": 16,
        "CAR": 6
      },
      "skills": {
        "Percepção": 6,
        "Furtividade": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Escalada Aracnídea",
          "desc": "Pode escalar superfícies difíceis, inclusive tetos, sem teste de atributo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Tentáculo, usa Puxar e faz dois ataques de Mordida."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "3d8+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 17 (3d8 + 4) Perfurante."
        },
        {
          "name": "Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "15 m",
          "dmg": "0",
          "dmgType": "Nenhum",
          "desc": "Ataque Corpo a Corpo: +7, alcance 15 m. Acerto: fica Agarrado (CD 14 para escapar) por um de seis tentáculos e Envenenado até escapar. Cada tentáculo pode ser atacado (CA 20, 10 PV, Imune a Veneno e Psíquico; dano não afeta o estrangulador e o tentáculo regenera no início do próximo turno)."
        },
        {
          "name": "Puxar",
          "desc": "Puxa cada criatura Agarrada por ele até 9 m em linha reta em sua direção."
        }
      ],
      "lore": "Predadores subterrâneos camuflados como estalagmites que laçam vítimas com longos tentáculos regenerativos."
    },
    {
      "id": "mm24_werebear",
      "source": "MM 2024",
      "priority": 1,
      "name": "Homem-Urso",
      "en": "Werebear",
      "size": "Médio ou Pequeno",
      "type": "Monstruosidade",
      "tag": "Licantropo",
      "alignment": "Neutro e Bom",
      "cr": "5",
      "ac": 15,
      "hp": 135,
      "hpFormula": "18d8 + 54",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "walkAlt": "12 m (forma de urso)",
        "climb": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 10,
        "CON": 17,
        "INT": 11,
        "SAB": 12,
        "CAR": 12
      },
      "skills": {
        "Percepção": 7
      },
      "gear": [
        "Machadinhas (4)"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 17",
      "languages": "Comum (não fala em forma de urso)",
      "habitats": [
        "Ártico",
        "Floresta",
        "Colina"
      ],
      "treasure": "Relíquias",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Machadinha ou Dilacerar em qualquer combinação. Pode substituir um deles por Mordida."
        },
        {
          "name": "Mordida (Apenas Forma de Urso ou Híbrida)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d12+4",
          "dmgType": "Perfurante",
          "save": "CON CD 14",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 17 (2d12 + 4) Perfurante. Se Humanoide, TR CON CD 14 ou é amaldiçoado (se cair a 0 PV, vira Homem-Urso sob controle do Mestre com 10 PV; sucesso garante imunidade por 24h)."
        },
        {
          "name": "Machadinha (Apenas Forma Humanoide ou Híbrida)",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "3d6+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +7, alcance 1,5 m ou distância 6/18 m. Acerto: 14 (3d6 + 4) Cortante."
        },
        {
          "name": "Dilacerar (Apenas Forma de Urso ou Híbrida)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 13 (2d8 + 4) Cortante."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar de Forma",
          "desc": "Transforma-se em híbrido urso-humanoide Grande, urso Grande (12 m, escalada 9 m) ou volta à forma humanoide verdadeira."
        }
      ],
      "lore": "Licantropos protetores dos ermos que frequentemente auxiliam druidas e espíritos da floresta."
    },
    {
      "id": "mm24_umber_hulk",
      "source": "MM 2024",
      "priority": 1,
      "name": "Hulk Umbral",
      "en": "Umber Hulk",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "5",
      "ac": 18,
      "hp": 93,
      "hpFormula": "11d10 + 33",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "burrow": 6
      },
      "attrs": {
        "FOR": 20,
        "DES": 13,
        "CON": 16,
        "INT": 9,
        "SAB": 10,
        "CAR": 10
      },
      "senses": "Visão no Escuro 36 m, Sentido Sísmico 18 m; Percepção passiva 10",
      "languages": "Hulk Umbral",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Escavador de Túneis",
          "desc": "Pode escavar rocha sólida com metade do deslocamento de escavação, deixando um túnel de 3 m de diâmetro."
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
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 12 (2d6 + 5) Cortante."
        }
      ],
      "bonusActions": [
        {
          "name": "Olhar Confuso (Recarga 5–6)",
          "save": "SAB CD 14",
          "desc": "TR SAB CD 14, cone de 9 m. Falha: sem Reações até o início do próximo turno do hulk e rola 1d8 para ação no próximo turno: 1–4 não faz nada; 5–6 sem ação/ação bônus e move tudo em direção aleatória; 7–8 ataque corpo a corpo contra criatura aleatória ao alcance."
        }
      ],
      "lore": "Predadores subterrâneos blindados que atravessam paredes de pedra para emboscar e confundir presas com olhos compostos."
    },
    {
      "id": "mm24_shambling_mound",
      "source": "MM 2024",
      "priority": 1,
      "name": "Monte Errante",
      "en": "Shambling Mound",
      "size": "Grande",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "5",
      "ac": 15,
      "hp": 110,
      "hpFormula": "13d10 + 39",
      "initBonus": -1,
      "speed": {
        "walk": 9,
        "swim": 6
      },
      "attrs": {
        "FOR": 18,
        "DES": 8,
        "CON": 16,
        "INT": 5,
        "SAB": 10,
        "CAR": 5
      },
      "skills": {
        "Furtividade": 3
      },
      "resistances": [
        "Frio",
        "Fogo"
      ],
      "immunities": [
        "Elétrico"
      ],
      "conditionImmunities": [
        "Surdo",
        "Exaustão"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Absorção Elétrica",
          "desc": "Sempre que submetido a dano Elétrico, recupera PV iguais ao dano Elétrico causado."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Gavinha Carregada. Pode substituir um deles por Engolfar."
        },
        {
          "name": "Gavinha Carregada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "1d6+4",
          "dmgType": "Concussão",
          "extraDmg": "2d4 Elétrico",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 7 (1d6 + 4) Concussão mais 5 (2d4) Elétrico; se Médio ou menor, puxa o alvo 1,5 m em linha reta em sua direção."
        },
        {
          "name": "Engolfar",
          "save": "FOR CD 15",
          "dmg": "3d6",
          "dmgType": "Elétrico",
          "desc": "TR FOR CD 15, uma criatura Média ou menor a até 1,5 m (máx. 1 agarrada). Falha: puxada para o espaço do monte, Agarrada (CD 14), Cega, Contida, e sofre 10 (3d6) Elétrico no início de cada turno dela."
        }
      ],
      "lore": "Massas ambulantes de vegetação carregadas de energia elétrica que engolfam presas como composto."
    },
    {
      "id": "mm24_beholder_zombie",
      "source": "MM 2024",
      "priority": 1,
      "name": "Observador Zumbi",
      "en": "Beholder Zombie",
      "size": "Grande",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 15,
      "hp": 93,
      "hpFormula": "11d10 + 33",
      "initBonus": -1,
      "speed": {
        "walk": 1.5,
        "fly": 6,
        "hover": true
      },
      "attrs": {
        "FOR": 14,
        "DES": 8,
        "CON": 16,
        "INT": 3,
        "SAB": 8,
        "CAR": 5
      },
      "saves": {
        "SAB": 2
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado",
        "Caído"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Entende Dialeto Obscuro e Subcomum, mas não fala",
      "habitats": [
        "Planos (Pendor das Sombras)",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Fortitude Morta-Viva",
          "desc": "Se dano reduzi-lo a 0 PV, faz TR CON (CD 5 + dano sofrido), salvo se o dano for Radiante ou de Acerto Crítico; em sucesso, cai a 1 PV."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Raios Oculares duas vezes."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "4d6+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 16 (4d6 + 2) Perfurante."
        },
        {
          "name": "Raios Oculares",
          "desc": "Dispara 1 raio aleatório (1d4, sem repetir no mesmo turno) a até 36 m: (1) Paralisia — TR CON CD 14: Paralisado (repete TR, máx. 1 min); (2) Medo — TR SAB CD 14: 13 (3d8) Psíquico e Amedrontado até o fim do próximo turno; (3) Enervação — TR CON CD 14: 10 (3d6) Necrótico e Envenenado sem recuperar PV (metade em sucesso); (4) Desintegração — TR DES CD 14: 27 (5d10) Energia (metade em sucesso; desintegra cubo de 3 m de objeto/força mágica ou reduz criatura a pó a 0 PV)."
        }
      ],
      "lore": "Cadáveres flutuantes de observadores reanimados que conservam parte de seus raios oculares mortais."
    },
    {
      "id": "mm24_young_remorhaz",
      "source": "MM 2024",
      "priority": 1,
      "name": "Remorhaz Jovem",
      "en": "Young Remorhaz",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "5",
      "ac": 14,
      "hp": 93,
      "hpFormula": "11d10 + 33",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "burrow": 6
      },
      "attrs": {
        "FOR": 18,
        "DES": 13,
        "CON": 17,
        "INT": 3,
        "SAB": 10,
        "CAR": 4
      },
      "immunities": [
        "Frio",
        "Fogo"
      ],
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 18 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Ártico"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aura de Calor",
          "desc": "Ao final de cada turno do remorhaz, cada criatura em uma emanação de 1,5 m sofre 11 (2d10) Fogo."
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
          "extraDmg": "3d8 Fogo",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 15 (2d10 + 4) Perfurante mais 13 (3d8) Fogo."
        }
      ],
      "lore": "Artrópodes árticos superaquecidos que perseguem, queimam e devoram presas na neve e no gelo."
    },
    {
      "id": "mm24_revenant",
      "source": "MM 2024",
      "priority": 1,
      "name": "Revenante",
      "en": "Revenant",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro",
      "cr": "5",
      "ac": 13,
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
        "INT": 13,
        "SAB": 16,
        "CAR": 18
      },
      "saves": {
        "FOR": 7,
        "CON": 7,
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
        "Envenenado",
        "Atordoado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum mais um outro idioma",
      "habitats": [
        "Floresta",
        "Pântano",
        "Urbano"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Regeneração",
          "desc": "Recupera 10 PV no início de cada turno. Não funciona no próximo turno se sofrer dano de Fogo ou Radiante; só é destruído se iniciar o turno com 0 PV sem regenerar."
        },
        {
          "name": "Restauração Morta-Viva",
          "desc": "Se morrer, revive 24 horas depois em outro cadáver Humanoide no mesmo plano com todos os PV, salvo se Dissipar o Bem e o Mal for lançado em seu cadáver."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Olhar Vingativo e faz dois ataques de Pancada."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Necrótico",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 11 (2d6 + 4) Necrótico."
        },
        {
          "name": "Olhar Vingativo",
          "save": "SAB CD 15",
          "desc": "TR SAB CD 15, criatura visível a até 9 m. Falha: Amedrontado (repete TR ao fim de cada turno; encerra em 1 min). Se estiver sob Voto de Vingança, também fica Paralisado pela duração."
        }
      ],
      "bonusActions": [
        {
          "name": "Voto de Vingança (1/Dia)",
          "desc": "Amaldiçoa uma criatura visível a até 9 m; o revenante conhece a distância e direção dela mesmo em outro plano (encerra se usar em outro alvo)."
        }
      ],
      "lore": "Espíritos vingativos implacáveis que possuem corpos para caçar seus algozes até que a vingança seja consumada."
    },
    {
      "id": "mm24_salamander",
      "source": "MM 2024",
      "priority": 1,
      "name": "Salamandra",
      "en": "Salamander",
      "size": "Grande",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 15,
      "hp": 90,
      "hpFormula": "12d10 + 24",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 15,
        "INT": 11,
        "SAB": 10,
        "CAR": 12
      },
      "vulnerabilities": [
        "Frio"
      ],
      "immunities": [
        "Fogo"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Primordial (Ignan)",
      "habitats": [
        "Planos (Plano Elemental do Fogo)",
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Aura de Fogo",
          "desc": "Ao final de cada turno, cada criatura à escolha da salamandra em uma emanação de 1,5 m sofre 7 (2d6) Fogo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Lança Flamejante. Pode substituir um deles por Constrição."
        },
        {
          "name": "Lança Flamejante",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Fogo",
          "desc": "Ataque Corpo a Corpo ou à Distância: +7, alcance 1,5 m ou distância 6/18 m. Acerto: 13 (2d8 + 4) Perfurante mais 7 (2d6) Fogo. Acerto ou Erro: retorna magicamente à mão após ataque à distância."
        },
        {
          "name": "Constrição",
          "save": "FOR CD 15",
          "dmg": "2d6+4",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Fogo",
          "desc": "TR FOR CD 15, criatura Grande ou menor visível a até 3 m. Falha: 11 (2d6 + 4) Concussão mais 7 (2d6) Fogo, Agarrada (CD 14) e Contida até escapar."
        }
      ],
      "lore": "Elementais serpentinos do Fogo que encaram incêndios como arte efêmera e testam como estranhos queimam."
    },
    {
      "id": "mm24_red_slaad",
      "source": "MM 2024",
      "priority": 1,
      "name": "Slaad Vermelho",
      "en": "Red Slaad",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "5",
      "ac": 14,
      "hp": 93,
      "hpFormula": "11d10 + 33",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 12,
        "CON": 16,
        "INT": 6,
        "SAB": 6,
        "CAR": 7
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
          "desc": "Faz três ataques de Garra Injetora."
        },
        {
          "name": "Garra Injetora",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "2d6+3",
          "dmgType": "Perfurante",
          "save": "CON CD 14",
          "desc": "Ataque Corpo a Corpo: +6, alcance 3 m. Acerto: 10 (2d6 + 3) Perfurante. Se Humanoide não amaldiçoado por slaad, TR CON CD 14 ou é amaldiçoado com um ovo de slaad (gesta em 2d4×10 dias; últimas 24h deslocamento pela metade e Desvantagem em Testes d20; eclode como Girino Slaad matando o hospedeiro; remover maldição destrói o ovo)."
        }
      ],
      "lore": "Anfíbios caóticos do Limbo que implantam ovos parasitas em hospedeiros humanoides com suas garras."
    },
    {
      "id": "mm24_troll",
      "source": "MM 2024",
      "priority": 1,
      "name": "Troll",
      "en": "Troll",
      "size": "Grande",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "5",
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Gigante",
      "habitats": [
        "Ártico",
        "Floresta",
        "Colina",
        "Montanha",
        "Pântano",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Membros Repugnantes (4/Dia)",
          "desc": "Se terminar qualquer turno Sangrando após sofrer 15+ dano Cortante naquele turno, um membro é decepado e torna-se um Membro de Troll (age logo após o troll). O troll sofre 1 nível de Exaustão por membro perdido e os regenera na próxima vez que recuperar PV."
        },
        {
          "name": "Regeneração",
          "desc": "Recupera 15 PV no início de cada turno. Não funciona no próximo turno se sofrer dano de Ácido ou Fogo; só morre se iniciar o turno com 0 PV sem regenerar."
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
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 11 (2d6 + 4) Cortante."
        }
      ],
      "bonusActions": [
        {
          "name": "Investida",
          "desc": "Move-se até metade de seu deslocamento em linha reta em direção a um inimigo visível."
        }
      ],
      "lore": "Brutamontes vorazes e regenerativos cujos membros decepados continuam lutando por conta própria."
    },
    {
      "id": "mm24_unicorn",
      "source": "MM 2024",
      "priority": 1,
      "name": "Unicórnio",
      "en": "Unicorn",
      "size": "Grande",
      "type": "Celestial",
      "tag": "",
      "alignment": "Leal e Bom",
      "cr": "5",
      "ac": 12,
      "hp": 97,
      "hpFormula": "13d10 + 26",
      "initBonus": 8,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 15,
        "INT": 11,
        "SAB": 17,
        "CAR": 16
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Paralisado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Celestial, Élfico, Silvestre; telepatia 36 m",
      "habitats": [
        "Floresta",
        "Planos (Agrestia das Fadas)"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em um teste de resistência, pode escolher passar."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Cascos e um ataque de Chifre Radiante."
        },
        {
          "name": "Cascos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 11 (2d6 + 4) Concussão."
        },
        {
          "name": "Chifre Radiante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d10+4",
          "dmgType": "Radiante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 9 (1d10 + 4) Radiante."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 14), sem componentes. À vontade: Detectar o Bem e o Mal, Druidismo. 1/dia cada: Acalmar Emoções, Dissipar o Bem e o Mal, Constrição, Passos sem Pegadas, Palavra de Recordação."
        }
      ],
      "bonusActions": [
        {
          "name": "Bênção do Unicórnio (3/Dia)",
          "desc": "Toca outra criatura com o chifre e lança Curar Ferimentos ou Restauração Menor usando Carisma."
        }
      ],
      "legendary": {
        "uses": 3,
        "desc": "3 usos por rodada.",
        "actions": [
          {
            "name": "Chifre em Investida",
            "desc": "Move-se até metade de seu deslocamento sem provocar ataques de oportunidade e faz um ataque de Chifre Radiante."
          },
          {
            "name": "Escudo Cintilante",
            "desc": "Si mesmo ou criatura visível a até 18 m ganha 10 (3d6) PV temporários e +2 na CA até o fim do próximo turno do unicórnio (1/rodada)."
          }
        ]
      },
      "lair": {
        "desc": "Florestas intocadas e bosques feéricos.",
        "regionEffects": [
          "Folhagem Ocultadora: a até 1,5 km, o unicórnio e aliados têm Vantagem em Furtividade.",
          "Energia Positiva: a até 1,5 km, curas mágicas restauram o máximo de PV possível e efeitos de maldições ficam suprimidos."
        ]
      },
      "lore": "Guardiões celestiais majestosos de bosques sagrados, reverenciados por fadas e defensores da natureza."
    },
    {
      "id": "mm24_xorn",
      "source": "MM 2024",
      "priority": 1,
      "name": "Xorn",
      "en": "Xorn",
      "size": "Médio",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "5",
      "ac": 19,
      "hp": 84,
      "hpFormula": "8d8 + 48",
      "initBonus": 0,
      "speed": {
        "walk": 6,
        "burrow": 6
      },
      "attrs": {
        "FOR": 17,
        "DES": 10,
        "CON": 22,
        "INT": 11,
        "SAB": 10,
        "CAR": 11
      },
      "skills": {
        "Percepção": 6,
        "Furtividade": 6
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Paralisado",
        "Petrificado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 18 m; Percepção passiva 16",
      "languages": "Primordial (Terran)",
      "habitats": [
        "Subterrâneo",
        "Planos (Plano Elemental da Terra)"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Deslizar na Terra",
          "desc": "Escava terra e pedra não mágicas e não trabalhadas sem perturbar o material."
        },
        {
          "name": "Sentir Tesouros",
          "desc": "Detecta a localização exata de metais e pedras preciosas a até 18 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e três ataques de Garra."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "4d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 17 (4d6 + 3) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d10+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 8 (1d10 + 3) Cortante."
        }
      ],
      "bonusActions": [
        {
          "name": "Investida",
          "desc": "Move-se até seu deslocamento ou deslocamento de escavação em linha reta em direção a um inimigo que possa sentir."
        }
      ],
      "lore": "Elementais simétricos de três braços e três olhos que se alimentam de gemas, cristais e metais preciosos."
    },
    /* === ENTREGA 04: Monster Manual 2024 (Apêndice A: Animais) === */
    {
      "id": "mm24_giant_crocodile",
      "source": "MM 2024",
      "priority": 1,
      "name": "Crocodilo Gigante",
      "en": "Giant Crocodile",
      "size": "Enorme",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "5",
      "ac": 14,
      "hp": 85,
      "hpFormula": "9d12 + 27",
      "initBonus": -1,
      "speed": {
        "walk": 9,
        "swim": 15
      },
      "attrs": {
        "FOR": 21,
        "DES": 9,
        "CON": 17,
        "INT": 2,
        "SAB": 10,
        "CAR": 7
      },
      "skills": {
        "Furtividade": 5
      },
      "senses": "Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Costa",
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Prender a Respiração",
          "desc": "Pode prender a respiração por 1 hora."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um ataque de Cauda."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "3d10+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 21 (3d10 + 5) Perfurante; se Grande ou menor, fica Agarrado (CD 15 para escapar) e Contido (não pode ser alvo da Cauda enquanto Agarrado)."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "3d8+5",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 18 (3d8 + 5) Concussão; se Grande ou menor, fica Caído."
        }
      ],
      "lore": "Monstro pantaneiro ancestral cujas mandíbulas esmagam embarcações e presas inteiras."
    },
    {
      "id": "mm24_triceratops",
      "source": "MM 2024",
      "priority": 1,
      "name": "Triceratops",
      "en": "Triceratops",
      "size": "Enorme",
      "type": "Besta",
      "tag": "Dinossauro",
      "alignment": "Sem Alinhamento",
      "cr": "5",
      "ac": 14,
      "hp": 114,
      "hpFormula": "12d12 + 36",
      "initBonus": -1,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 22,
        "DES": 9,
        "CON": 17,
        "INT": 2,
        "SAB": 11,
        "CAR": 5
      },
      "senses": "Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Chifrada."
        },
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d12+6",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 19 (2d12 + 6) Perfurante; se Enorme ou menor e o triceratops se moveu 6 m+ em linha reta antes, causa 9 (2d8) Perfurante extra e fica Caído."
        }
      ],
      "lore": "Dinossauro herbívoro de três chifres e colarinho ósseo que esmaga ameaças em investidas."
    },
    {
      "id": "mm24_giant_shark",
      "source": "MM 2024",
      "priority": 1,
      "name": "Tubarão Gigante",
      "en": "Giant Shark",
      "size": "Enorme",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "5",
      "ac": 13,
      "hp": 92,
      "hpFormula": "8d12 + 40",
      "initBonus": 3,
      "speed": {
        "walk": 1.5,
        "swim": 18
      },
      "attrs": {
        "FOR": 23,
        "DES": 11,
        "CON": 21,
        "INT": 1,
        "SAB": 10,
        "CAR": 5
      },
      "skills": {
        "Percepção": 3
      },
      "senses": "Percepção às Cegas 18 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Respiração Aquática",
          "desc": "Pode respirar apenas debaixo d'água."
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
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "3d10+6",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +9 (com Vantagem se o alvo não tiver todos os PV), alcance 1,5 m. Acerto: 22 (3d10 + 6) Perfurante."
        }
      ],
      "lore": "Tubarão colossal das águas profundas atraído pelo cheiro de sangue."
    },
    /* === ENTREGA 05: Mordenkainen Presents: Monsters of the Multiverse (Parte 1) === */
    {
      "id": "mpmm_allip",
      "source": "MPMM",
      "priority": 2,
      "name": "Allip",
      "en": "Allip",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 13,
      "hp": 40,
      "hpFormula": "9d8",
      "initBonus": 3,
      "speed": {
        "walk": 0,
        "fly": 12
      },
      "attrs": {
        "FOR": 6,
        "DES": 17,
        "CON": 10,
        "INT": 17,
        "SAB": 15,
        "CAR": 16
      },
      "saves": {
        "INT": 6,
        "SAB": 5
      },
      "skills": {
        "Furtividade": 6,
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
        "Amedrontado",
        "Caído",
        "Contido",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Os idiomas que sabia em vida",
      "habitats": [
        "Pântano",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil; sofre 5 (1d10) Energia se terminar o turno dentro de um objeto."
        },
        {
          "name": "Natureza Incomum",
          "desc": "Não precisa comer, beber, dormir ou respirar."
        }
      ],
      "actions": [
        {
          "name": "Toque Enlouquecedor",
          "atkType": "Mágico Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "4d6+3",
          "dmgType": "Psíquico",
          "desc": "Ataque Mágico Corpo a Corpo: +6, alcance 1,5 m. Acerto: 17 (4d6 + 3) Psíquico."
        },
        {
          "name": "Grito Balbuciante (Recarga 6)",
          "save": "SAB CD 14",
          "dmg": "2d8+3",
          "dmgType": "Psíquico",
          "desc": "Criaturas a até 9 m que o ouçam: TR SAB CD 14 ou 12 (2d8 + 3) Psíquico e Atordoadas até o fim do próximo turno (metade em sucesso; Constructos/Mortos-Vivos imunes)."
        },
        {
          "name": "Sussurro de Compulsão",
          "save": "SAB CD 14",
          "dmg": "2d8+3",
          "dmgType": "Psíquico",
          "desc": "Até 3 criaturas visíveis a até 18 m: TR SAB CD 14 ou 12 (2d8 + 3) Psíquico e usam Reação para atacar corpo a corpo alvo escolhido pelo allip (Constructos/Mortos-Vivos imunes)."
        }
      ],
      "lore": "Espectro atormentado formado quando alguém descobre um segredo protegido por maldição cósmica."
    },
    {
      "id": "mpmm_banderhobb",
      "source": "MPMM",
      "priority": 2,
      "name": "Banderhob",
      "en": "Banderhobb",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 15,
      "hp": 84,
      "hpFormula": "8d10 + 40",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 12,
        "CON": 20,
        "INT": 11,
        "SAB": 14,
        "CAR": 8
      },
      "skills": {
        "Atletismo": 8,
        "Furtividade": 7
      },
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 12",
      "languages": "Entende Comum e os idiomas de seu criador, mas não fala",
      "habitats": [
        "Urbano",
        "Planar (Sombral)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Conexão Ressonante",
          "desc": "Com um fragmento da criatura ou objeto (fio de cabelo, lasca), conhece a rota direta se estiver a até 1,5 km."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um de Língua; pode substituir um por Passo da Sombra."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "3d6+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 15 (3d6 + 5) Perfurante; se Grande ou menor, fica Agarrado (CD 16) e Contido."
        },
        {
          "name": "Língua",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "4,5 m",
          "dmg": "3d6",
          "dmgType": "Necrótico",
          "save": "FOR CD 16",
          "desc": "Ataque Corpo a Corpo: +8, alcance 4,5 m. Acerto: 10 (3d6) Necrótico; TR FOR CD 16 ou puxado para até 1,5 m."
        },
        {
          "name": "Passo da Sombra",
          "desc": "Teleporta-se até 9 m para espaço desocupado visível sob meia-luz ou escuridão."
        },
        {
          "name": "Engolir",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "3d6+5",
          "dmgType": "Perfurante",
          "desc": "Contra criatura Média ou menor agarrada: 15 (3d6 + 5) Perfurante e engole o alvo (Cego, Contido, Cobertura Total; 10 [3d6] Necrótico no início do turno do banderhob; a 0 PV fica estável; máx. 1)."
        }
      ],
      "bonusActions": [
        {
          "name": "Furtividade nas Sombras",
          "desc": "Sob meia-luz ou escuridão, realiza a ação Esconder-se."
        }
      ],
      "lore": "Híbrido temporário de carne e sombra com forma de sapo bípede, conjurado por megeras e magos para sequestrar alvos."
    },
    {
      "id": "mpmm_catoblepas",
      "source": "MPMM",
      "priority": 2,
      "name": "Catoblepas",
      "en": "Catoblepas",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "5",
      "ac": 14,
      "hp": 84,
      "hpFormula": "8d10 + 40",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 12,
        "CON": 21,
        "INT": 3,
        "SAB": 14,
        "CAR": 8
      },
      "skills": {
        "Percepção": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Fedor",
          "desc": "Não-catoblepas que inicie turno a até 3 m faz TR CON CD 16 ou fica Envenenado até o início do próximo turno (imune 1 h após passar)."
        }
      ],
      "actions": [
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "5d6+4",
          "dmgType": "Concussão",
          "save": "CON CD 16",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 21 (5d6 + 4) Concussão; TR CON CD 16 ou Atordoado até o início do próximo turno do catoblepas."
        },
        {
          "name": "Raio da Morte (Recarga 5–6)",
          "save": "CON CD 16",
          "dmg": "8d8",
          "dmgType": "Necrótico",
          "desc": "Criatura visível a até 9 m: TR CON CD 16 ou 36 (8d8) Necrótico (64 Necrótico se falhar por 5+; metade em sucesso; morre se reduzido a 0 PV)."
        }
      ],
      "lore": "Besta pantanosa repulsiva que corrompe atoleiros com seu fedor e desintegra carne com seu olhar mortal."
    },
    /* === ENTREGA 06: Mordenkainen Presents: Monsters of the Multiverse (Parte 2) === */
    {
      "id": "mpmm_brontosaurus",
      "source": "MPMM",
      "priority": 2,
      "name": "Brontossauro",
      "en": "Brontosaurus",
      "size": "Imenso",
      "type": "Besta",
      "tag": "Dinossauro",
      "alignment": "Sem Alinhamento",
      "cr": "5",
      "ac": 15,
      "hp": 121,
      "hpFormula": "9d20 + 27",
      "initBonus": -1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 21,
        "DES": 9,
        "CON": 17,
        "INT": 2,
        "SAB": 10,
        "CAR": 7
      },
      "saves": {
        "CON": 6
      },
      "senses": "Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Pisada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "6 m",
          "dmg": "5d8+5",
          "dmgType": "Concussão",
          "save": "FOR CD 14",
          "desc": "Ataque Corpo a Corpo: +8, alcance 6 m. Acerto: 27 (5d8 + 5) Concussão; TR FOR CD 14 ou Caído."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "6 m",
          "dmg": "6d8+5",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +8, alcance 6 m. Acerto: 32 (6d8 + 5) Concussão."
        }
      ],
      "lore": "Dinossauro quadrúpede colossal de pescoço comprido cuja cauda e pisadas esmagam predadores."
    },
    {
      "id": "mpmm_spawn_of_kyuss",
      "source": "MPMM",
      "priority": 2,
      "name": "Descendente de Kyuss",
      "en": "Spawn of Kyuss",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "5",
      "ac": 10,
      "hp": 76,
      "hpFormula": "9d8 + 36",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 11,
        "CON": 18,
        "INT": 5,
        "SAB": 7,
        "CAR": 3
      },
      "saves": {
        "SAB": 1
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado",
        "Exaustão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 8",
      "languages": "Entende os idiomas que sabia em vida, mas não fala",
      "habitats": [
        "Deserto",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Regeneração",
          "desc": "Recupera 10 PV no início do turno se tiver 1+ PV e não estiver sob luz solar ou água corrente (bloqueado por Ácido, Fogo ou Radiante)."
        },
        {
          "name": "Vermes",
          "desc": "Efeitos que curam doenças ou removem maldições secam seus vermes, removendo Verme Escavador."
        },
        {
          "name": "Natureza Incomum",
          "desc": "Não precisa comer, beber, dormir ou respirar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garra e usa Verme Escavador."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Necrótico",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 6 (1d6 + 3) Cortante mais 7 (2d6) Necrótico."
        },
        {
          "name": "Verme Escavador",
          "save": "DES CD 11",
          "dmg": "2d6",
          "dmgType": "Necrótico",
          "desc": "Lança verme em humanoide visível a até 3 m: TR DES CD 11 ou o verme (CA 6, 1 PV) gruda; se não for morto ou raspado (ação), entra na pele ao fim do próx. turno (1 Perfurante) e causa 7 (2d6) Necrótico por verme ao fim de cada turno (máx. 10d6). Morto a 0 PV ergue-se em 10 min como Descendente de Kyuss (curar doença/remover maldição seca os vermes)."
        }
      ],
      "lore": "Cadáver profano repleto de vermes verdes necróticos criados pelos rituais de Kyuss a serviço de Orcus."
    },
    /* === ENTREGA 07: Mordenkainen Presents: Monsters of the Multiverse (Parte 3) === */
    {
      "id": "mpmm_kruthik_hive_lord",
      "source": "MPMM",
      "priority": 2,
      "name": "Krutik Senhor da Colmeia",
      "en": "Kruthik Hive Lord",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "5",
      "ac": 20,
      "hp": 102,
      "hpFormula": "12d10 + 36",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "burrow": 6,
        "climb": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 16,
        "CON": 17,
        "INT": 10,
        "SAB": 14,
        "CAR": 10
      },
      "skills": {
        "Percepção": 8
      },
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 18 m; Percepção passiva 18",
      "languages": "Krutik",
      "habitats": [
        "Deserto",
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Táticas de Grupo",
          "desc": "Vantagem em jogadas de ataque contra uma criatura se ao menos um aliado não Incapacitado estiver a até 1,5 m dela."
        },
        {
          "name": "Tunelador",
          "desc": "Cava através de rocha sólida com metade do deslocamento de escavação, deixando túnel de 3 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Punhalada ou Espinho."
        },
        {
          "name": "Punhalada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "1d10+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 9 (1d10 + 4) Perfurante."
        },
        {
          "name": "Espinho",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "9/36 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +6, alcance 9/36 m. Acerto: 7 (1d6 + 4) Perfurante."
        },
        {
          "name": "Jato Ácido (Recarga 5–6)",
          "save": "DES CD 14",
          "dmg": "4d10",
          "dmgType": "Ácido",
          "desc": "Cone de 4,5 m: TR DES CD 14 ou 22 (4d10) Ácido (metade em sucesso)."
        }
      ],
      "lore": "Monarca blindado que governa uma colmeia krutik e borrifa ácido digestivo contra invasores."
    },
    {
      "id": "mpmm_enchanter_wizard",
      "source": "MPMM",
      "priority": 2,
      "name": "Mago Encantador",
      "en": "Enchanter Wizard",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Qualquer Alinhamento",
      "cr": "5",
      "ac": 12,
      "hp": 49,
      "hpFormula": "11d8",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 9,
        "DES": 14,
        "CON": 11,
        "INT": 17,
        "SAB": 12,
        "CAR": 11
      },
      "saves": {
        "INT": 6,
        "SAB": 4
      },
      "skills": {
        "Arcanismo": 6,
        "História": 6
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
          "atkBonus": 6,
          "reach": "1,5 m",
          "range": "36 m",
          "dmg": "3d10+3",
          "dmgType": "Psíquico",
          "desc": "Ataque Mágico Corpo a Corpo ou à Distância: +6, alcance 1,5 m ou 36 m. Acerto: 19 (3d10 + 3) Psíquico."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência, CD 14. À vontade: Amigos, Mãos Mágicas, Mensagem. 2/dia cada: Armadura Arcana (CA 15), Enfeitiçar Pessoa, Imobilizar Pessoa, Invisibilidade, Línguas, Sugestão."
        }
      ],
      "reactions": [
        {
          "name": "Encanto Instintivo (Recarga 4–6)",
          "save": "SAB CD 14",
          "desc": "Quando criatura visível a até 9 m o ataca, força TR SAB CD 14 ou redireciona o ataque para a criatura mais próxima do atacante."
        }
      ],
      "lore": "Manipulador mental arcano capaz de pacificar conflitos ou dobrar vontades ao seu capricho."
    },
    {
      "id": "mpmm_transmuter_wizard",
      "source": "MPMM",
      "priority": 2,
      "name": "Mago Transmutador",
      "en": "Transmuter Wizard",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Qualquer Alinhamento",
      "cr": "5",
      "ac": 12,
      "hp": 49,
      "hpFormula": "11d8",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 9,
        "DES": 14,
        "CON": 11,
        "INT": 17,
        "SAB": 12,
        "CAR": 11
      },
      "saves": {
        "INT": 6,
        "SAB": 4
      },
      "skills": {
        "Arcanismo": 6,
        "História": 6
      },
      "senses": "Percepção passiva 11",
      "languages": "Quaisquer quatro idiomas",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Pedra do Transmutador",
          "desc": "Escolhe 1 benefício por descanso longo: Visão no Escuro 18 m, proficiência em TR CON, Resistência a 1 dano elemental (Ácido/Elétrico/Fogo/Frio/Trovão) ou +3 m de deslocamento."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Explosão Arcana."
        },
        {
          "name": "Explosão Arcana",
          "atkType": "Mágico Corpo a Corpo ou à Distância",
          "atkBonus": 6,
          "reach": "1,5 m",
          "range": "36 m",
          "dmg": "3d10+3",
          "dmgType": "Ácido",
          "desc": "Ataque Mágico Corpo a Corpo ou à Distância: +6, alcance 1,5 m ou 36 m. Acerto: 19 (3d10 + 3) Ácido."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência, CD 14. À vontade: Luz, Mensagem, Prestidigitação Arcana. 2/dia cada: Armadura Arcana (CA 15), Arrombar, Bola de Fogo, Imobilizar Pessoa, Lentidão, Polimorfar. 1/dia: Telecinese."
        }
      ],
      "bonusActions": [
        {
          "name": "Transmutar (Recarga 4–6)",
          "desc": "Conjura Alterar-se ou troca o benefício ativo da Pedra do Transmutador."
        }
      ],
      "lore": "Mestre da alteração física e alquímica que carrega uma Pedra do Transmutador multifuncional."
    },
    {
      "id": "mpmm_wood_woad",
      "source": "MPMM",
      "priority": 2,
      "name": "Ísatis Silvestre",
      "en": "Wood Woad",
      "size": "Médio",
      "type": "Planta",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "5",
      "ac": 18,
      "hp": 75,
      "hpFormula": "10d8 + 30",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 12,
        "CON": 16,
        "INT": 10,
        "SAB": 13,
        "CAR": 8
      },
      "skills": {
        "Atletismo": 7,
        "Percepção": 4,
        "Furtividade": 4
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Concussão",
        "Perfurante"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Silvestre",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Camuflagem de Planta",
          "desc": "Vantagem em Furtividade em terreno com vegetação densa."
        },
        {
          "name": "Regeneração",
          "desc": "Em contato com o solo, recupera 10 PV no início do turno (bloqueado se sofrer Fogo)."
        },
        {
          "name": "Passo Arbóreo",
          "desc": "1/turno, usa 3 m de deslocamento para entrar numa árvore Grande+ a 1,5 m e emergir de outra visível a até 18 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Clava."
        },
        {
          "name": "Clava",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "4d4+4",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 14 (4d4 + 4) Energia."
        }
      ],
      "lore": "Guardião vegetal eterno criado por um ritual druídico ancestral que planta uma semente no coração de um voluntário."
    },
    /* === ENTREGA 08: Mordenkainen Presents: Monsters of the Multiverse (Parte 4) === */
    {
      "id": "mpmm_oaken_bolter",
      "source": "MPMM",
      "priority": 2,
      "name": "Mecanismo Disparador de Carvalho",
      "en": "Oaken Bolter",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "5",
      "ac": 16,
      "hp": 117,
      "hpFormula": "18d8 + 36",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 18,
        "CON": 15,
        "INT": 3,
        "SAB": 10,
        "CAR": 1
      },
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
      "languages": "Entende um idioma do seu criador, mas não fala",
      "habitats": [
        "Floresta",
        "Planície",
        "Colina",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Natureza Incomum",
          "desc": "Não precisa comer, beber, dormir ou respirar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Seta Pungente, ou um de Seta Pungente e um de Arpão."
        },
        {
          "name": "Seta Pungente",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "1,5 m",
          "range": "30/120 m",
          "dmg": "2d10+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +7, alcance 1,5 m ou 30/120 m. Acerto: 15 (2d10 + 4) Perfurante."
        },
        {
          "name": "Arpão",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "15/60 m",
          "dmg": "1d10+4",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +7, alcance 15/60 m. Acerto: 9 (1d10 + 4) Perfurante e Agarrado (CD 12; só pode se aproximar; sofre 5 [1d10] Cortante ao escapar ou tentar e falhar; máx. 1)."
        },
        {
          "name": "Seta Explosiva (Recarga 5–6)",
          "save": "DES CD 15",
          "dmg": "5d6",
          "dmgType": "Fogo",
          "desc": "Esfera de 6 m de raio a até 36 m: TR DES CD 15 ou 17 (5d6) Fogo (metade em sucesso)."
        }
      ],
      "bonusActions": [
        {
          "name": "Puxada",
          "desc": "Puxa a criatura agarrada por seu Arpão até 6 m para mais perto."
        }
      ],
      "lore": "Balista mecânica autônoma gnômica armada com setas perfurantes, arpões de puxada e projéteis explosivos."
    },
    {
      "id": "mpmm_master_thief",
      "source": "MPMM",
      "priority": 2,
      "name": "Mestre Ladrão",
      "en": "Master Thief",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Qualquer Alinhamento",
      "cr": "5",
      "ac": 16,
      "hp": 84,
      "hpFormula": "13d8 + 26",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 18,
        "CON": 14,
        "INT": 11,
        "SAB": 11,
        "CAR": 12
      },
      "saves": {
        "DES": 7,
        "INT": 3
      },
      "skills": {
        "Acrobacia": 7,
        "Atletismo": 3,
        "Furtividade": 7,
        "Percepção": 3,
        "Prestidigitação": 7
      },
      "senses": "Percepção passiva 13",
      "languages": "Qualquer idioma (geralmente Comum) e Gíria do Ladrão",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Evasão",
          "desc": "Em TR DES para metade do dano, não sofre dano em sucesso e apenas metade em falha."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Espada Curta ou Arco Curto."
        },
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Necrótico",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 7 (1d6 + 4) Perfurante mais 3 (1d6) Necrótico."
        },
        {
          "name": "Arco Curto",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "24/96 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Veneno",
          "desc": "Ataque à Distância: +7, alcance 24/96 m. Acerto: 7 (1d6 + 4) Perfurante mais 3 (1d6) Veneno."
        }
      ],
      "bonusActions": [
        {
          "name": "Ação Ardilosa",
          "desc": "Realiza a ação Disparada, Desengajar ou Esconder-se."
        }
      ],
      "reactions": [
        {
          "name": "Esquiva Sobrenatural",
          "desc": "Reduz pela metade o dano de um ataque visível que o atinja."
        }
      ],
      "lore": "Ladrão lendário especializado em assaltos ousados que costuma deixar um cartão de visita na cena do crime."
    },
    {
      "id": "mpmm_adult_oblex",
      "source": "MPMM",
      "priority": 2,
      "name": "Oblexo Adulto",
      "en": "Adult Oblex",
      "size": "Médio",
      "type": "Gosma",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "5",
      "ac": 14,
      "hp": 75,
      "hpFormula": "10d8 + 30",
      "initBonus": 4,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 8,
        "DES": 19,
        "CON": 16,
        "INT": 19,
        "SAB": 12,
        "CAR": 15
      },
      "saves": {
        "INT": 7,
        "CAR": 5
      },
      "skills": {
        "Enganação": 5,
        "Percepção": 4,
        "Arcanismo": 7
      },
      "conditionImmunities": [
        "Caído",
        "Cego",
        "Enfeitiçado",
        "Exaustão",
        "Surdo"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 14",
      "languages": "Comum mais dois idiomas",
      "habitats": [
        "Pântano",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Amorfo",
          "desc": "Pode atravessar espaços de até 2,5 cm sem se espremer."
        },
        {
          "name": "Aversão ao Fogo",
          "desc": "Ao sofrer dano de Fogo, tem Desvantagem em ataques e testes de atributo até o fim do próximo turno."
        },
        {
          "name": "Natureza Incomum",
          "desc": "Não precisa dormir."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pseudópode e usa Comer Memórias."
        },
        {
          "name": "Pseudópode",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Psíquico",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 11 (2d6 + 4) Concussão mais 7 (2d6) Psíquico."
        },
        {
          "name": "Comer Memórias",
          "save": "SAB CD 15",
          "dmg": "4d8",
          "dmgType": "Psíquico",
          "desc": "Criatura viva visível a até 1,5 m: TR SAB CD 15 ou 18 (4d8) Psíquico e memória drenada (subtrai 1d4 de testes e ataques, escalando d4→d6→d8→d10→d12→d20 Inconsciente 1 h; oblexo copia idiomas e perícias)."
        },
        {
          "name": "Conjuração Inata (Psiônico)",
          "desc": "Inteligência, CD 15, sem componentes. 3/dia cada: Detectar Pensamentos, Enfeitiçar Pessoa (5º círculo), Padrão Hipnótico."
        }
      ],
      "bonusActions": [
        {
          "name": "Personificação Sulfurosa",
          "desc": "Projeta até 1d4 + 1 simulacros de vítimas Médias ou menores ligados por corda de lodo de até 36 m (cheiro leve de enxofre)."
        }
      ],
      "lore": "Lodo psiônico devorador de memórias que projeta até 1d4 + 1 simulacros sulfurosos perfeitos de suas vítimas."
    },
    {
      "id": "mpmm_star_spawn_mangler",
      "source": "MPMM",
      "priority": 2,
      "name": "Prole Estelar Mutiladora",
      "en": "Star Spawn Mangler",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "5",
      "ac": 14,
      "hp": 71,
      "hpFormula": "13d8 + 13",
      "initBonus": 4,
      "speed": {
        "walk": 12,
        "climb": 12
      },
      "attrs": {
        "FOR": 8,
        "DES": 18,
        "CON": 12,
        "INT": 11,
        "SAB": 12,
        "CAR": 7
      },
      "saves": {
        "DES": 7,
        "CON": 4
      },
      "skills": {
        "Furtividade": 7
      },
      "resistances": [
        "Frio"
      ],
      "immunities": [
        "Psíquico"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Caído",
        "Enfeitiçado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Dialeto Obscuro",
      "habitats": [
        "Planar (Reino Distante)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Emboscador",
          "desc": "Vantagem em jogadas de iniciativa."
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
          "dmg": "1d8+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 8 (1d8 + 4) Cortante, mais 7 (2d6) Psíquico se atacou com Vantagem."
        },
        {
          "name": "Saraivada de Garras (Recarga 5–6)",
          "desc": "Faz seis ataques de Garra e pode mover até seu deslocamento antes ou depois sem provocar ataques de oportunidade."
        }
      ],
      "bonusActions": [
        {
          "name": "Furtividade nas Sombras",
          "desc": "Em meia-luz ou escuridão, realiza a ação Esconder-se."
        }
      ],
      "lore": "Assassino aberrante de seis braços esguios que embosca presas das sombras com saraivadas letais de garras."
    },
    /* === ENTREGA 09: Mordenkainen Presents: Monsters of the Multiverse (Parte 5 — Final) === */
    {
      "id": "mpmm_swarm_of_cranium_rats",
      "source": "MPMM",
      "priority": 2,
      "name": "Enxame de Ratos Cranianos",
      "en": "Swarm of Cranium Rats",
      "size": "Médio",
      "type": "Aberração",
      "tag": "Enxame de Miúdos",
      "alignment": "Leal e Mau",
      "cr": "5",
      "ac": 12,
      "hp": 76,
      "hpFormula": "17d8",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 9,
        "DES": 14,
        "CON": 10,
        "INT": 15,
        "SAB": 11,
        "CAR": 14
      },
      "resistances": [
        "Concussão",
        "Cortante",
        "Perfurante"
      ],
      "conditionImmunities": [
        "Agarrado",
        "Amedrontado",
        "Atordoado",
        "Caído",
        "Contido",
        "Enfeitiçado",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 9 m; Percepção passiva 10",
      "languages": "Telepatia 9 m",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Enxame",
          "desc": "Ocupa o espaço de outras criaturas e passa por frestas de um rato Miúdo; não recupera PV nem ganha PV temporários."
        },
        {
          "name": "Manto Telepático",
          "desc": "Imune a leitura de pensamentos, detecção de emoções e magias de adivinhação."
        }
      ],
      "actions": [
        {
          "name": "Mordidas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "0 m",
          "dmg": "4d6+2",
          "dmgType": "Perfurante",
          "extraDmg": "5d8 Psíquico",
          "desc": "Ataque Corpo a Corpo: +5, alvo no espaço do enxame. Acerto: 14 (4d6 + 2) Perfurante (ou 7 [2d6] se com metade ou menos dos PV) mais 22 (5d8) Psíquico."
        },
        {
          "name": "Conjuração (Psiônica)",
          "desc": "Enquanto tiver mais da metade dos PV (INT, CD 13, sem componentes materiais). À vontade: Comando, Compreender Idiomas, Detectar Pensamentos. 1/dia cada: Confusão, Dominar Monstro."
        }
      ],
      "bonusActions": [
        {
          "name": "Iluminação",
          "desc": "Emite meia-luz (1,5 m), luz plena (1,5 a 6 m + meia-luz igual) ou extingue a luz cerebral."
        }
      ],
      "lore": "Mente coletiva telepática de ratos cranianos capaz de conjurar magias psiônicas e transmitir segredos a um Cérebro Ancião."
    },
    {
      "id": "mpmm_kraken_priest",
      "source": "MPMM",
      "priority": 2,
      "name": "Sacerdote Kraken",
      "en": "Kraken Priest",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "5",
      "ac": 15,
      "hp": 75,
      "hpFormula": "10d8 + 30",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 10,
        "CON": 16,
        "INT": 10,
        "SAB": 15,
        "CAR": 14
      },
      "skills": {
        "Percepção": 5
      },
      "senses": "Percepção passiva 15",
      "languages": "Quaisquer dois idiomas",
      "habitats": [
        "Costa",
        "Subaquático"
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
          "desc": "Faz dois ataques de Toque Trovejante ou Trovão."
        },
        {
          "name": "Toque Trovejante",
          "atkType": "Mágico Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "5d10",
          "dmgType": "Trovão",
          "desc": "Ataque Mágico Corpo a Corpo: +5, alcance 1,5 m. Acerto: 27 (5d10) Trovão."
        },
        {
          "name": "Trovão",
          "atkType": "Mágico à Distância",
          "atkBonus": 5,
          "range": "18 m",
          "dmg": "2d10",
          "dmgType": "Elétrico",
          "extraDmg": "2d10 Trovão",
          "desc": "Ataque Mágico à Distância: +5, alcance 18 m. Acerto: 11 (2d10) Elétrico mais 11 (2d10) Trovão e alvo fica Caído."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria, CD 13, sem componentes materiais. À vontade: Comando, Criar ou Destruir Água. 3/dia cada: Caminhar sobre as Águas, Controlar Água, Escuridão, Respirar na Água. 1/dia: Tentáculos Negros de Evard."
        },
        {
          "name": "Voz do Kraken (Recarga DC/DL)",
          "save": "SAB CD 14",
          "desc": "Voz estrondosa audível a 90 m: criaturas escolhidas que ouçam fazem TR SAB CD 14 ou ficam Amedrontadas por 1 min (repete TR ao fim do turno)."
        }
      ],
      "lore": "Devoto mutado de um kraken que canaliza tempestades marinhas e serve de porta-voz possuído de seu mestre abissal."
    },
    {
      "id": "mpmm_tanarukk",
      "source": "MPMM",
      "priority": 2,
      "name": "Tanarukk",
      "en": "Tanarukk",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "5",
      "ac": 14,
      "hp": 95,
      "hpFormula": "10d8 + 50",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 13,
        "CON": 20,
        "INT": 9,
        "SAB": 9,
        "CAR": 9
      },
      "skills": {
        "Intimidação": 2,
        "Percepção": 2
      },
      "resistances": [
        "Fogo",
        "Veneno"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Abissal, Comum, mais um idioma",
      "habitats": [
        "Colina",
        "Montanha",
        "Subterrâneo"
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
          "desc": "Faz um ataque de Mordida e um de Espada Grande."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 8 (1d8 + 4) Perfurante."
        },
        {
          "name": "Espada Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 11 (2d6 + 4) Cortante."
        }
      ],
      "bonusActions": [
        {
          "name": "Agressivo",
          "desc": "Move-se até seu deslocamento em direção a uma criatura hostil visível."
        }
      ],
      "reactions": [
        {
          "name": "Fúria Incontida",
          "desc": "Ao ser atingido em corpo a corpo, faz um ataque de Mordida ou Espada Grande com Vantagem contra o atacante."
        }
      ],
      "lore": "Guerreiro corrompido por magia abissal de Baphomet ou Gruumsh, tão temível na batalha quanto perigoso para seus próprios aliados."
    },
    {
      "id": "mpmm_mindwitness",
      "source": "MPMM",
      "priority": 2,
      "name": "Testemunha Mental",
      "en": "Mindwitness",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "5",
      "ac": 15,
      "hp": 75,
      "hpFormula": "10d10 + 20",
      "initBonus": 2,
      "speed": {
        "walk": 0,
        "fly": 6
      },
      "attrs": {
        "FOR": 10,
        "DES": 14,
        "CON": 14,
        "INT": 15,
        "SAB": 15,
        "CAR": 10
      },
      "saves": {
        "INT": 5,
        "SAB": 5
      },
      "skills": {
        "Percepção": 8
      },
      "conditionImmunities": [
        "Caído"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 18",
      "languages": "Dialeto Obscuro, Subcomum, Telepatia 180 m",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Central Telepática",
          "desc": "Retransmite qualquer mensagem telepática recebida para até sete criaturas visíveis a até 180 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um de Tentáculos, ou usa Raio Ocular três vezes."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "4d6+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 16 (4d6 + 2) Perfurante."
        },
        {
          "name": "Tentáculos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "4d8+2",
          "dmgType": "Psíquico",
          "save": "INT CD 13",
          "desc": "Ataque Corpo a Corpo: +5, alcance 3 m. Acerto: 20 (4d8 + 2) Psíquico; se Grande ou menor, Agarrado (CD 13) e TR INT CD 13 ou Contido até soltar."
        },
        {
          "name": "Raio Ocular",
          "desc": "Dispara 1 raio aleatório distinto por uso no turno (1–6, alcance 36 m, CD 13): 1 Aversão (CAR: Desv. em ataques 1 min); 2 Medo (SAB: Amedrontado 1 min); 3 Psíquico (INT: 27 [6d8] Psíquico); 4 Desacelerador (DES: metade do desloc., sem Reações, só ação ou ação bônus 1 min); 5 Atordoante (CON: Atordoado 1 min); 6 Telecinético (FOR: move 9 m e Contido até próx. turno, ou move objeto até 150 kg)."
        }
      ],
      "lore": "Observador transformado na salmoura de um Cérebro Ancião para servir como central telepática viva de colônias ilitídes."
    },
    {
      "id": "mpmm_tlincalli",
      "source": "MPMM",
      "priority": 2,
      "name": "Tlincalli",
      "en": "Tlincalli",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro",
      "cr": "5",
      "ac": 15,
      "hp": 85,
      "hpFormula": "10d10 + 30",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 16,
        "DES": 13,
        "CON": 16,
        "INT": 8,
        "SAB": 12,
        "CAR": 8
      },
      "skills": {
        "Furtividade": 4,
        "Percepção": 4,
        "Sobrevivência": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Tlincalli",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Armamentos",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Espada Longa ou Corrente com Espinhos e um de Ferrão."
        },
        {
          "name": "Espada Longa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 7 (1d8 + 3) ou 8 (1d10 + 3) Cortante."
        },
        {
          "name": "Corrente com Espinhos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 3 m. Acerto: 6 (1d6 + 3) Perfurante; se Grande ou menor, Agarrado (CD 11) e Contido (máx. 1)."
        },
        {
          "name": "Ferrão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "extraDmg": "4d6 Veneno",
          "save": "CON CD 14",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 6 (1d6 + 3) Perfurante mais 14 (4d6) Veneno; TR CON CD 14 ou Envenenado 1 min (falhando por 5+, também Paralisado; repete TR ao fim do turno)."
        }
      ],
      "lore": "Caçador nômade do deserto com torso humanoide e corpo de escorpião gigante que paralisa presas vivas para alimentar suas crias."
    },
    {
      "id": "mpmm_yuan_ti_pit_master",
      "source": "MPMM",
      "priority": 2,
      "name": "Yuan-ti Mestre do Poço",
      "en": "Yuan-ti Pit Master",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "Bruxo",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 14,
      "hp": 88,
      "hpFormula": "16d8 + 16",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 13,
        "INT": 14,
        "SAB": 12,
        "CAR": 16
      },
      "saves": {
        "SAB": 4,
        "CAR": 6
      },
      "skills": {
        "Enganação": 6,
        "Furtividade": 5
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 11",
      "languages": "Abissal, Comum, Dracônico",
      "habitats": [
        "Deserto",
        "Floresta",
        "Subterrâneo"
      ],
      "treasure": "Relíquias",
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
          "desc": "Faz três ataques de Mordida ou dois de Presas Espectrais."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 5 (1d4 + 3) Perfurante mais 7 (2d6) Veneno."
        },
        {
          "name": "Presas Espectrais",
          "atkType": "Mágico à Distância",
          "atkBonus": 6,
          "range": "36 m",
          "dmg": "3d8+3",
          "dmgType": "Veneno",
          "desc": "Ataque Mágico à Distância: +6, alcance 36 m. Acerto: 16 (3d8 + 3) Veneno."
        },
        {
          "name": "Sono de Merrshaulk (1/Dia)",
          "save": "CON CD 13",
          "desc": "Até cinco criaturas visíveis a até 18 m (imunes a Enfeitiçado ignoram): TR CON CD 13 ou Inconscientes (sono mágico) por 10 min."
        },
        {
          "name": "Conjuração (Forma Yuan-ti)",
          "desc": "Carisma, CD 14, sem componentes materiais. À vontade: Amizade Animal (serpentes), Mãos Mágicas, Mensagem, Orientação. 3/dia: Sugestão. 2/dia cada: Imobilizar Pessoa, Invisibilidade."
        }
      ],
      "bonusActions": [
        {
          "name": "Alterar Forma",
          "desc": "Transforma-se em uma cobra Média ou volta à forma original (estatísticas iguais; equipamento não se transforma)."
        }
      ],
      "lore": "Sacerdote tradicionalista de braços serpentinos pactuado com o deus adormecido Merrshaulk."
    },
    /* === ENTREGA 10: MToF Exclusivo + Tome of Beasts (Parte 1) === */
    {
      "id": "tob_fellforged",
      "source": "ToB",
      "priority": 4,
      "name": "Abforjado",
      "en": "Fellforged",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "5",
      "ac": 15,
      "hp": 135,
      "hpFormula": "18d8 + 54",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 12,
        "CON": 17,
        "INT": 12,
        "SAB": 14,
        "CAR": 15
      },
      "saves": {
        "FOR": 8
      },
      "resistances": [
        "Ácido",
        "Elétrico",
        "Frio",
        "Fogo"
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Todos os que conhecia em vida",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Espírito Expulso",
          "desc": "Expulsar mortos-vivos bem-sucedido exorciza a aparição (PV totais), matando o corpo mecânico."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Aura Antinatural",
          "desc": "Animais a até 9 m sentem sua presença e ficam Amedrontados se forçados a entrar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pancada Necrótica."
        },
        {
          "name": "Pancada Necrótica",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d8+2",
          "dmgType": "Concussão",
          "extraDmg": "1d8 Necrótico",
          "save": "CON CD 14",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 11 (2d8 + 2) Concussão mais 4 (1d8) Necrótico; TR CON CD 14 ou reduz PV máx. igual ao dano total até descanso longo."
        }
      ],
      "bonusActions": [
        {
          "name": "Escapada Violenta",
          "save": "DES CD 14",
          "dmg": "2d6",
          "dmgType": "Perfurante",
          "desc": "Estilhaça engrenagens: inimigos a 1,5 m fazem TR DES CD 14 ou sofrem 7 (2d6) Perfurante; reduz deslocamento em 1,5 m cumulativo (Paralisado a 0 m)."
        }
      ],
      "lore": "Constructo mecânico habitado por uma aparição maligna aprisionada que rasga as próprias engrenagens para ferir vivos."
    },
    {
      "id": "tob_clockwork_abomination",
      "source": "ToB",
      "priority": 4,
      "name": "Abominação Mecânica",
      "en": "Clockwork Abomination",
      "size": "Grande",
      "type": "Constructo",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "5",
      "ac": 16,
      "hp": 76,
      "hpFormula": "8d10 + 32",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 21,
        "DES": 12,
        "CON": 18,
        "INT": 10,
        "SAB": 10,
        "CAR": 12
      },
      "saves": {
        "DES": 4,
        "CON": 7
      },
      "skills": {
        "Atletismo": 9,
        "Furtividade": 4,
        "Percepção": 4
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
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Infernal",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Patas Adicionais",
          "desc": "Ignora terreno difícil."
        },
        {
          "name": "Forma Imutável",
          "desc": "Imune a qualquer magia ou efeito que altere sua forma."
        },
        {
          "name": "Fonte de Poder Infernal",
          "desc": "Ao cair a 0 PV, explode em 3 m: TR DES CD 14 ou 14 (4d6) Fogo (metade em sucesso)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um de Pancada."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "2d8+6",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 3 m. Acerto: 15 (2d8 + 6) Perfurante."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "4,5 m",
          "dmg": "2d6+6",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +9, alcance 4,5 m. Acerto: 13 (2d6 + 6) Concussão."
        },
        {
          "name": "Arma de Sopro (Recarga 5–6)",
          "save": "DES CD 14",
          "dmg": "4d10",
          "dmgType": "Fogo",
          "desc": "Cone de 6 m: TR DES CD 14 ou 22 (4d10) Fogo (metade em sucesso)."
        }
      ],
      "lore": "Autômato insetoide a vapor movido por um diabo aprisionado que se camufla em pilhas de sucata e explode ao ser destruído."
    },
    {
      "id": "tob_fidele_angel",
      "source": "ToB",
      "priority": 4,
      "name": "Anjo Fiel",
      "en": "Fidele Angel",
      "size": "Médio",
      "type": "Celestial",
      "tag": "",
      "alignment": "Leal e Bom",
      "cr": "5",
      "ac": 16,
      "hp": 104,
      "hpFormula": "16d8 + 32",
      "initBonus": 4,
      "speed": {
        "walk": 12,
        "fly": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 18,
        "CON": 14,
        "INT": 14,
        "SAB": 16,
        "CAR": 18
      },
      "saves": {
        "DES": 7,
        "CON": 5,
        "INT": 5,
        "SAB": 6,
        "CAR": 7
      },
      "skills": {
        "Intuição": 6,
        "Percepção": 6
      },
      "resistances": [
        "Elétrico",
        "Fogo",
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Ácido",
        "Frio"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Envenenado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Celestial, Comum, Infernal",
      "habitats": [
        "Urbano",
        "Planar (Planos Superiores)"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Alterar Forma",
          "desc": "Alterna entre forma celestial (12 m / voo 12 m), mortal e águia Média (3 m / voo 24 m)."
        },
        {
          "name": "Sempre em Contato",
          "desc": "Todo dano e efeito sofrido por uma metade é dividido igualmente com seu par."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Ao Lado do Meu Amor",
          "desc": "Separado de seu par, pode usar Teleporte e Transição Planar 1/dia para reencontrá-lo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Espada Longa +1 ou Arco Longo +1 (ou 2 Garras + 1 Bico em forma de águia)."
        },
        {
          "name": "Espada Longa +1 (Mortal/Celestial)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "1d8+6",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 10 (1d8 + 6) ou 11 (1d10 + 6) Cortante."
        },
        {
          "name": "Arco Longo +1 (Mortal/Celestial)",
          "atkType": "À Distância",
          "atkBonus": 8,
          "range": "45/180 m",
          "dmg": "1d8+5",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +8, alcance 45/180 m. Acerto: 9 (1d8 + 5) Perfurante."
        },
        {
          "name": "Bico (Forma de Águia)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d8+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 9 (1d8 + 5) Perfurante."
        },
        {
          "name": "Garras (Forma de Águia)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 12 (2d6 + 5) Cortante."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Sabedoria, CD 14 (+6 ataque), sem componentes materiais. À vontade: Acudir os Moribundos, Luz, Orientação, Purificar Alimentos e Bebidas. 3/dia cada: Curar Ferimentos, Raio Ardente (5 raios). 1/dia cada: Aprimorar Atributo, Bênção, Consagrar, Detectar o Bem e o Mal, Luz do Dia, Proteção contra o Bem e o Mal."
        }
      ],
      "lore": "Dupla de celestiais nascidos de almas gêmeas inseparáveis que protegem amantes e dividem todo dano entre si."
    },
    {
      "id": "tob_aridni",
      "source": "ToB",
      "priority": 4,
      "name": "Aridni",
      "en": "Aridni",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 15,
      "hp": 82,
      "hpFormula": "15d6 + 30",
      "initBonus": 5,
      "speed": {
        "walk": 6,
        "fly": 18
      },
      "attrs": {
        "FOR": 9,
        "DES": 21,
        "CON": 14,
        "INT": 12,
        "SAB": 11,
        "CAR": 16
      },
      "saves": {
        "DES": 8
      },
      "skills": {
        "Acrobacia": 11,
        "Furtividade": 11,
        "Percepção": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Dialeto do Vazio, Gnoll, Silvestre",
      "habitats": [
        "Deserto",
        "Floresta",
        "Planar (Faéria)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Sobrevoo",
          "desc": "Não provoca ataques de oportunidade ao voar para fora do alcance de um inimigo."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d6+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 8 (1d6 + 5) Perfurante."
        },
        {
          "name": "Arco Pixie",
          "atkType": "À Distância",
          "atkBonus": 8,
          "range": "12/48 m",
          "dmg": "1d4+5",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +8, alcance 12/48 m. Acerto: 7 (1d4 + 5) Perfurante + efeito de Flechas Escravizantes (TR SAB CD 14): Confusão (2d4−1 rod.), Medo (2d4 rod.), Gargalhada Nefasta (Incapacitado/Caído 2d4 rod.) ou Sono (2d4 min)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 14. À vontade: Detectar Magia, Invisibilidade, Luzes Dançantes. 3/dia cada: Armadura Arcana, Enfeitiçar Pessoa, Fogo das Fadas. 1/dia: Crescer Espinhos."
        }
      ],
      "lore": "Pixie escravocrata cruel de asas de mariposa que saqueia caravanas com flechas encantadas."
    },
    {
      "id": "tob_asanbosam",
      "source": "ToB",
      "priority": 4,
      "name": "Asanbosam",
      "en": "Asanbosam",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "5",
      "ac": 14,
      "hp": 102,
      "hpFormula": "12d10 + 36",
      "initBonus": 1,
      "speed": {
        "walk": 12,
        "climb": 4.5
      },
      "attrs": {
        "FOR": 18,
        "DES": 13,
        "CON": 17,
        "INT": 11,
        "SAB": 10,
        "CAR": 5
      },
      "skills": {
        "Acrobacia": 4,
        "Furtividade": 4,
        "Percepção": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Gigante",
      "habitats": [
        "Floresta"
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
          "desc": "Faz um ataque de Mordida e um de Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d10+4",
          "dmgType": "Perfurante",
          "save": "CON CD 14",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 15 (2d10 + 4) Perfurante; TR CON CD 14 (doença) ou +11 (2d10) Veneno, Envenenado e perde 5 (1d10) PV máx. a cada 24 h em falhas."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "3d10+4",
          "dmgType": "Perfurante",
          "save": "CON CD 14",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 20 (3d10 + 4) Perfurante, Agarrado (CD 14), Contido (máx. 1) e TR CON CD 14 ou contrai a doença."
        }
      ],
      "bonusActions": [
        {
          "name": "Arbóreos",
          "desc": "Nas árvores, realiza Desengajar ou Esconder-se como Ação Bônus."
        }
      ],
      "lore": "Monstro arbóreo ogroide dotado de presas e garras em gancho feitas de ferro maciço."
    },
    {
      "id": "tob_worm_bishop",
      "source": "ToB",
      "priority": 4,
      "name": "Bispo Vermiculado",
      "en": "Vermiculated Bishop",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "5",
      "ac": 12,
      "hp": 97,
      "hpFormula": "13d8 + 39",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 14,
        "CON": 16,
        "INT": 11,
        "SAB": 16,
        "CAR": 8
      },
      "skills": {
        "Medicina": 6,
        "Religião": 3
      },
      "vulnerabilities": [
        "Radiante"
      ],
      "resistances": [
        "Necrótico",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Compreende todos os idiomas que conhecia em vida",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Relíquias",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Infestação de Helmintos, ou conjura uma magia e faz uma Infestação de Helmintos."
        },
        {
          "name": "Infestação de Helmintos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6",
          "dmgType": "Concussão",
          "extraDmg": "3d6 Necrótico",
          "save": "CON CD 14",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 7 (2d6) Concussão mais 10 (3d6) Necrótico; TR CON CD 14 ou infestado (não recupera PV e perde 10 [3d6] PV máx. a cada 24 h até curar doença)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Sabedoria, CD 14 (+6 ataque), sem componentes materiais. À vontade: Comando, Detectar o Bem e o Mal. 4/dia: Infligir Ferimentos. 2/dia cada: Cegueira/Surdez, Imobilizar Pessoa. 1/dia cada: Animar Mortos, Falar com Mortos."
        }
      ],
      "lore": "Sacerdote corrompido cujo coração foi substituído por um ninho de vermes parasitas a serviço de Qsirgeth."
    },
    {
      "id": "tob_bouda",
      "source": "ToB",
      "priority": 4,
      "name": "Bouda",
      "en": "Bouda",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Metamorfo",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 15,
      "hp": 93,
      "hpFormula": "11d8 + 44",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 14,
        "CON": 18,
        "INT": 10,
        "SAB": 12,
        "CAR": 15
      },
      "saves": {
        "DES": 5,
        "CON": 7,
        "SAB": 4,
        "CAR": 5
      },
      "skills": {
        "Atletismo": 7,
        "Enganação": 5,
        "Furtividade": 5,
        "Intimidação": 5,
        "Percepção": 4
      },
      "resistances": [
        "Ácido",
        "Elétrico",
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Envenenado",
        "Exaustão"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 14",
      "languages": "Celestial, Comum, Infernal, Nuriano, Telepatia 30 m",
      "habitats": [
        "Deserto",
        "Planície",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Detectar o Bem e o Mal / Magia",
          "desc": "Detecta criaturas extraplanares, locais consagrados/profanados e magia a até 9 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um de Garras de Mefit."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 13 (2d8 + 4) Perfurante mais 10 (3d6) Veneno."
        },
        {
          "name": "Garras de Mefit (Híbrida/Hiena)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "save": "CON CD 15",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 11 (2d6 + 4) Cortante; TR CON CD 15 ou Envenenado por 1 rodada."
        },
        {
          "name": "Goela Esfomeada",
          "desc": "Consome órgãos de cadáver em seu espaço, ganhando PV temporários iguais aos DV da criatura por 1 h."
        },
        {
          "name": "Metamorfa",
          "desc": "Assume forma de humanoide, hiena ou híbrida."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 13 (+5 ataque), sem componentes materiais. À vontade: Taumaturgia. 3/dia cada: Escuridão, Retirada Acelerada. 1/dia: Contágio."
        }
      ],
      "bonusActions": [
        {
          "name": "Muco Decrépito (1/Dia)",
          "save": "CON CD 15",
          "desc": "Marca espaço/objeto/criatura adjacente por 1 semana: criaturas vivas a 9 m fazem TR CON CD 15 ou Envenenadas 1d6 rodadas (imune 24h após passar)."
        }
      ],
      "lore": "Corruptor metamorfo com cabeça de hiena cercado de moscas que se infiltra em povoados para devorar crianças."
    },
    /* === ENTREGA 11: Tome of Beasts (Parte 2) === */
    {
      "id": "tob_iron_ghoul",
      "source": "ToB",
      "priority": 4,
      "name": "Carniçal de Ferro",
      "en": "Iron Ghoul",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "5",
      "ac": 16,
      "hp": 143,
      "hpFormula": "22d8 + 44",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "burrow": 6
      },
      "attrs": {
        "FOR": 18,
        "DES": 16,
        "CON": 14,
        "INT": 14,
        "SAB": 14,
        "CAR": 14
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Envenenado",
        "Exaustão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Darakhul, Subcomum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Proteção contra Expulsão",
          "desc": "Ele e qualquer outro carniçal a até 9 m têm Vantagem em TR contra expulsar mortos-vivos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um de Garras, ou três ataques de Glaive."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "3d8+4",
          "dmgType": "Perfurante",
          "save": "CON CD 13",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 17 (3d8 + 4) Perfurante; não-elfo/morto-vivo faz TR CON CD 13 ou Paralisado 1 min; Humanoide faz TR CON CD 13 ou Febre Darakhul."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "4d6+4",
          "dmgType": "Cortante",
          "save": "CON CD 13",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 18 (4d6 + 4) Cortante; não-elfo/morto-vivo faz TR CON CD 13 ou Paralisado 1 min; Humanoide faz TR CON CD 13 ou Febre Darakhul."
        },
        {
          "name": "Glaive",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "1d10+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 9 (1d10 + 4) Cortante."
        },
        {
          "name": "Besta Pesada de Osso",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "30/120 m",
          "dmg": "1d10+3",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +6, alcance 30/120 m. Acerto: 8 (1d10 + 3) Perfurante."
        }
      ],
      "lore": "Oficial de elite da Legião de Ferro darakhul vestido em couraça de ferro negro e armado com glaive e besta de ossos."
    },
    {
      "id": "tob_ravenfolk_doom_croaker",
      "source": "ToB",
      "priority": 4,
      "name": "Corveano Crocitador do Destino",
      "en": "Ravenfolk Doom Croaker",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Kenku",
      "alignment": "Neutro",
      "cr": "5",
      "ac": 14,
      "hp": 88,
      "hpFormula": "16d8 + 16",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 14,
        "CON": 12,
        "INT": 12,
        "SAB": 18,
        "CAR": 14
      },
      "saves": {
        "FOR": 3,
        "DES": 5,
        "SAB": 7
      },
      "skills": {
        "Intimidação": 5,
        "Percepção": 10
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 20",
      "languages": "Comum, Dialeto da Pluma, Huggin",
      "habitats": [
        "Ártico",
        "Floresta",
        "Montanha"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Mimetismo",
          "desc": "Vantagem em Enganação que envolva mimetismo vocal."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Armas Rúnicas",
          "desc": "Seu cajado rúnico conta como arma mágica."
        }
      ],
      "actions": [
        {
          "name": "Asas Fantasmagóricas",
          "save": "DES CD 13",
          "desc": "Criaturas a até 1,5 m fazem TR DES CD 13 ou ficam Cegas até o início do próximo turno."
        },
        {
          "name": "Cajado Rúnico Radiante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d8",
          "dmgType": "Concussão",
          "extraDmg": "1d8 Radiante",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 4 (1d8) Concussão mais 4 (1d8) Radiante (mágico)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Sabedoria, CD 15, sem componentes materiais. À vontade: Compreender Idiomas. 3/dia cada: Contramagia, Medo, Montaria Fantasmagórica. 1/dia cada: Clarividência, Convocar Relâmpagos, Malogro, Praga de Insetos. 1/semana: Lendas e Histórias."
        }
      ],
      "lore": "Oráculo rúnico corveano abençoado com visões de Yggdrasil que renova o poder das armas rúnicas."
    },
    {
      "id": "tob_spawn_of_arbeyach",
      "source": "ToB",
      "priority": 4,
      "name": "Cria de Arbeyach",
      "en": "Spawn of Arbeyach",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "5",
      "ac": 17,
      "hp": 78,
      "hpFormula": "12d8 + 24",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "climb": 6
      },
      "attrs": {
        "FOR": 18,
        "DES": 15,
        "CON": 15,
        "INT": 10,
        "SAB": 13,
        "CAR": 12
      },
      "saves": {
        "SAB": 4
      },
      "skills": {
        "Furtividade": 5,
        "Percepção": 4
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Sentido Sísmico 18 m, Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Infernal",
      "habitats": [
        "Deserto",
        "Floresta",
        "Planar (Nove Infernos)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Consciência Coletiva",
          "desc": "A até 18 m de companheira de colmeia, Vantagem em iniciativa e Percepção; nenhuma é surpreendida salvo se todas forem."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e dois de Ferrão."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "1d8 Veneno",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 11 (2d6 + 4) Perfurante mais 4 (1d8) Veneno."
        },
        {
          "name": "Ferrão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Veneno",
          "save": "CON CD 13",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 7 (1d6 + 4) Perfurante mais 9 (2d8) Veneno; TR CON CD 13 ou Envenenado 1 min (repete TR ao fim do turno)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, sem componentes materiais. 1/dia: Invocar Animais (apenas Enxames de Insetos)."
        }
      ],
      "bonusActions": [
        {
          "name": "Comunicação pelo Olfato",
          "desc": "Controla e ordena enxames de insetos a até 18 m (ou na colmeia inteira)."
        }
      ],
      "lore": "Diabo insetoide de colmeia coberto por máscara mal ajustada de pele que comanda enxames de insetos por feromônios."
    },
    {
      "id": "tob_hound_of_the_night",
      "source": "ToB",
      "priority": 4,
      "name": "Cão da Noite",
      "en": "Hound of the Night",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro",
      "cr": "5",
      "ac": 16,
      "hp": 112,
      "hpFormula": "15d10 + 30",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 16,
        "CON": 14,
        "INT": 9,
        "SAB": 14,
        "CAR": 10
      },
      "saves": {
        "DES": 6,
        "CON": 5,
        "SAB": 5
      },
      "skills": {
        "Intimidação": 3,
        "Furtividade": 6,
        "Percepção": 5
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "immunities": [
        "Frio"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Entende Élfico e Umbralês, mas não fala",
      "habitats": [
        "Ártico",
        "Floresta",
        "Planar (Sombral)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Rastro de Sangue",
          "desc": "Segue rastros através de movimentos etéreos, Portas Dimensionais e passos feéricos."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "3d10+5",
          "dmgType": "Perfurante",
          "save": "FOR CD 15",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 21 (3d10 + 5) Perfurante; TR FOR CD 15 ou Caído."
        },
        {
          "name": "Sopro Gélido (Recarga 5–6)",
          "save": "DES CD 13",
          "dmg": "8d10",
          "dmgType": "Frio",
          "desc": "Cone de 4,5 m: TR DES CD 13 ou 44 (8d10) Frio (metade em sucesso)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Sabedoria, CD 13, sem componentes materiais. À vontade: Porta Dimensional."
        }
      ],
      "lore": "Cão de caça negro gigante criado por feéricos das sombras com sangue de lobo invernal que rastreia presas até pelo Plano Etéreo."
    },
    {
      "id": "tob_temple_dog",
      "source": "ToB",
      "priority": 4,
      "name": "Cão dos Templos",
      "en": "Temple Dog",
      "size": "Médio",
      "type": "Celestial",
      "tag": "",
      "alignment": "Qualquer Bom",
      "cr": "5",
      "ac": 15,
      "hp": 97,
      "hpFormula": "15d8 + 30",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 15,
        "INT": 8,
        "SAB": 14,
        "CAR": 10
      },
      "saves": {
        "FOR": 7,
        "CON": 5,
        "INT": 2,
        "SAB": 5
      },
      "skills": {
        "Percepção": 5
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Entende Celestial e Comum, mas não fala",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Iniciativa de Protetor",
          "desc": "Vantagem na iniciativa contra ameaças claras ao templo que guarda."
        },
        {
          "name": "Pancada Ágil",
          "desc": "Movendo 3 m+ em linha reta e usando Pancada, faz segunda Pancada em outro alvo a 1,5 m como Ação Bônus."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "3d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d4+4 Concussão",
          "save": "CON CD 15",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 17 (3d8 + 4) Perfurante mais 9 (2d4 + 4) Concussão, Agarrado (CD 14) e TR CON CD 15 ou Atordoado até fim do próximo turno."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "3d6+4",
          "dmgType": "Concussão",
          "save": "FOR CD 15",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 14 (3d6 + 4) Concussão; TR FOR CD 15 ou Caído e empurrado 1,5 m (pode avançar no espaço)."
        }
      ],
      "lore": "Guardião celestial de juba leonina frequentemente confundido com estátuas sagradas nas entradas de templos."
    },
    {
      "id": "tob_derro_shadow_antipaladin",
      "source": "ToB",
      "priority": 4,
      "name": "Derro Antipaladino das Sombras",
      "en": "Derro Shadow Antipaladin",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Derro",
      "alignment": "Caótico e Mau",
      "cr": "5",
      "ac": 18,
      "hp": 82,
      "hpFormula": "11d6 + 44",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 18,
        "CON": 18,
        "INT": 11,
        "SAB": 5,
        "CAR": 14
      },
      "saves": {
        "FOR": 3,
        "SAB": 0,
        "CAR": 5
      },
      "skills": {
        "Furtividade": 7,
        "Percepção": 0
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 10",
      "languages": "Derro, Subcomum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Evasivos",
          "desc": "Em TR DES para metade do dano, não sofre dano em sucesso e apenas metade em falha."
        },
        {
          "name": "Insanidade",
          "desc": "Vantagem em salvaguardas contra Amedrontado ou Enfeitiçado."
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
          "desc": "Faz dois ataques de Cimitarra ou dois de Besta Pesada."
        },
        {
          "name": "Cimitarra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Necrótico",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 7 (1d6 + 4) Cortante mais 9 (2d8) Necrótico."
        },
        {
          "name": "Besta Pesada",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "30/120 m",
          "dmg": "1d10+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Necrótico",
          "desc": "Ataque à Distância: +7, alcance 30/120 m. Acerto: 9 (1d10 + 4) Perfurante mais 9 (2d8) Necrótico."
        },
        {
          "name": "Insanidade Contagiosa (Recarga 5–6)",
          "save": "SAB CD 13",
          "desc": "Criatura visível a até 9 m: TR SAB CD 13 ou afetada por Confusão por 1 min (repete TR ao fim do turno)."
        },
        {
          "name": "Conjuração (Paladino 5º nível)",
          "desc": "Carisma, CD 13 (+5 ataque). 1º (4): Destruição Colérica, Escudo da Fé, Infligir Ferimentos, Repreensão Infernal. 2º (2): Arma Mágica, Auxílio, Coroa da Loucura, Escuridão."
        }
      ],
      "lore": "Arauto furtivo da loucura derro que canaliza sombras necróticas e contagia mentes com insanidade."
    },
    {
      "id": "tob_dream_eater",
      "source": "ToB",
      "priority": 4,
      "name": "Devorador de Sonhos",
      "en": "Dream Eater",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "5",
      "ac": 15,
      "hp": 75,
      "hpFormula": "10d8 + 30",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "fly": 6
      },
      "attrs": {
        "FOR": 15,
        "DES": 18,
        "CON": 17,
        "INT": 16,
        "SAB": 13,
        "CAR": 20
      },
      "skills": {
        "Enganação": 8,
        "Intuição": 4,
        "Persuasão": 8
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Celestial, Comum, Dracônico, Infernal, Telepatia 30 m",
      "habitats": [
        "Urbano",
        "Planar (Planos Inferiores)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Carícia do Devorador de Sonhos",
          "desc": "Criatura que termine turno agarrada fica Contida até próx. turno e sofre 5 (1d4 + 3) Psíquico, dando PV temporários iguais ao devorador."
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
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 11 (2d8 + 2) Perfurante e Agarrado (CD 12)."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "4d10+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 24 (4d10 + 2) Cortante."
        },
        {
          "name": "Essência de Lótus (Recarga 6)",
          "save": "CON CD 14",
          "desc": "Criaturas a até 9 m: TR CON CD 14 ou Envenenadas e Atordoadas por 2d4 rodadas (imune 24h após passar)."
        },
        {
          "name": "Sonhos Despertos (1/Dia)",
          "save": "CAR CD 16",
          "desc": "Criaturas a até 6 m: TR CAR CD 16 ou Confusão por 6 rodadas (repete TR nos turnos em que agir normalmente)."
        },
        {
          "name": "Metamorfo",
          "desc": "Transforma-se em qualquer Humanoide Pequeno ou Médio já visto."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 16, sem componentes materiais. À vontade: Comando. 3/dia: Sugestão."
        }
      ],
      "lore": "Corruptor metamorfo de cassinos e bordéis que drena esperanças e aspirações humanas deixando apenas desespero."
    },
    /* === ENTREGA 12: Tome of Beasts (Parte 3) === */
    {
      "id": "tob_drowned_maiden",
      "source": "ToB",
      "priority": 4,
      "name": "Donzela Afogada",
      "en": "Drowned Maiden",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 15,
      "hp": 90,
      "hpFormula": "20d8",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "swim": 12
      },
      "attrs": {
        "FOR": 15,
        "DES": 16,
        "CON": 10,
        "INT": 10,
        "SAB": 12,
        "CAR": 18
      },
      "saves": {
        "DES": 6,
        "CAR": 7
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum",
      "habitats": [
        "Costa",
        "Pântano",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garras e um de Cabelo (pode substituir por Beijo)."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 6 (1d8 + 3) Cortante."
        },
        {
          "name": "Cabelo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "6 m",
          "dmg": "2d10+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 6 m. Acerto: 14 (2d10 + 3) Cortante e Agarrado (CD 16; até 3 alvos; cada madeixa CA 19, 15 PV ou ação FOR CD 15)."
        },
        {
          "name": "Beijo",
          "save": "CAR CD 15",
          "desc": "Em alvo agarrado adjacente: TR CAR CD 15 ou reduz FOR em 1d6 (morre a 0 FOR)."
        },
        {
          "name": "Enrolar",
          "desc": "Puxa criatura agarrada Grande ou menor até 4,5 m em sua direção."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 15, sem componentes materiais. À vontade: Disfarçar-se, Silêncio."
        }
      ],
      "lore": "Espírito trágico de uma mulher morta na água por amor traído que finge se afogar para puxar vítimas com seus longos cabelos."
    },
    {
      "id": "tob_drakon",
      "source": "ToB",
      "priority": 4,
      "name": "Dracônio",
      "en": "Drakon",
      "size": "Grande",
      "type": "Dragão",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "5",
      "ac": 16,
      "hp": 105,
      "hpFormula": "14d10 + 28",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "swim": 12,
        "fly": 18
      },
      "attrs": {
        "FOR": 14,
        "DES": 19,
        "CON": 15,
        "INT": 2,
        "SAB": 12,
        "CAR": 10
      },
      "skills": {
        "Furtividade": 7,
        "Percepção": 4
      },
      "resistances": [
        "Ácido"
      ],
      "conditionImmunities": [
        "Paralisado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Costa",
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Olhar Dissolvente",
          "desc": "Criatura que inicie turno a até 9 m vendo seus olhos faz TR CON CD 13 ou sofre 3 (1d6) Ácido, reduz PV máx. igualmente até descanso longo e fica Paralisada até próx. turno (pode desviar o olhar)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um de Cauda."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "4d4 Ácido",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 11 (2d6 + 4) Perfurante mais 10 (4d4) Ácido."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "1d8+4",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 8 (1d8 + 4) Concussão."
        },
        {
          "name": "Sopro Ácido (Recarga 5–6)",
          "save": "CON CD 13",
          "dmg": "8d6",
          "dmgType": "Ácido",
          "desc": "Cone de 4,5 m: TR CON CD 13 ou 28 (8d6) Ácido (metade em sucesso)."
        }
      ],
      "lore": "Serpente alada costeira de saliva cáustica e olhar paralisante ácido que espreita litorais desertos."
    },
    {
      "id": "tob_young_spinosaurus",
      "source": "ToB",
      "priority": 4,
      "name": "Espinossauro Jovem",
      "en": "Young Spinosaurus",
      "size": "Enorme",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "5",
      "ac": 14,
      "hp": 105,
      "hpFormula": "10d12 + 40",
      "initBonus": 0,
      "speed": {
        "walk": 15,
        "swim": 9
      },
      "attrs": {
        "FOR": 23,
        "DES": 11,
        "CON": 19,
        "INT": 2,
        "SAB": 11,
        "CAR": 8
      },
      "skills": {
        "Percepção": 3
      },
      "senses": "Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Costa",
        "Floresta",
        "Pântano"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Adestrado",
          "desc": "Nunca ataca humanoides reptilianos voluntariamente; comporta até 3 montadores Médios ou 1 Grande."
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
          "dmg": "3d12+6",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 3 m. Acerto: 25 (3d12 + 6) Perfurante; se Médio ou menor, Agarrado (CD 16) e Contido (máx. 1)."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d6+6",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 13 (2d6 + 6) Cortante."
        }
      ],
      "lore": "Exemplar jovem de 6 metros de espinossauro capaz de carregar até 3 montadores Médios ou 1 Grande."
    },
    {
      "id": "tob_ngobou",
      "source": "ToB",
      "priority": 4,
      "name": "Ngobou",
      "en": "Ngobou",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "5",
      "ac": 15,
      "hp": 85,
      "hpFormula": "10d10 + 30",
      "initBonus": -1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 9,
        "CON": 16,
        "INT": 2,
        "SAB": 9,
        "CAR": 6
      },
      "skills": {
        "Percepção": 5
      },
      "senses": "Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Planície",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Atropelar em Investida",
          "desc": "Movendo 6 m+ em linha reta e acertando Chifres, alvo faz TR FOR CD 13 ou Caído (permitindo Pisão como Ação Bônus)."
        },
        {
          "name": "Perdição dos Elefantes",
          "desc": "Vantagem em ataques contra elefantes e fareja sua passagem em 55 m nas últimas 48 h."
        },
        {
          "name": "Cornos",
          "desc": "Quem o agarrar sofre 9 (2d8) Perfurante."
        }
      ],
      "actions": [
        {
          "name": "Chifres",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "6d10+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 38 (6d10 + 5) Perfurante."
        },
        {
          "name": "Pisão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "3d8+5",
          "dmgType": "Concussão",
          "desc": "Contra alvo Caído: +8, alcance 1,5 m. Acerto: 18 (3d8 + 5) Concussão."
        }
      ],
      "lore": "Dinossauro mal-humorado de seis chifres e presas laterais que detesta elefantes e investe contra invasores."
    },
    /* === ENTREGA 13: Tome of Beasts (Parte 4) === */
    {
      "id": "tob_eleinomae",
      "source": "ToB",
      "priority": 4,
      "name": "Eleionoma",
      "en": "Eleinomae",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "5",
      "ac": 18,
      "hp": 112,
      "hpFormula": "15d8 + 45",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 13,
        "DES": 19,
        "CON": 16,
        "INT": 14,
        "SAB": 14,
        "CAR": 19
      },
      "saves": {
        "FOR": 4,
        "DES": 7,
        "CON": 6,
        "INT": 5,
        "SAB": 5,
        "CAR": 7
      },
      "skills": {
        "Enganação": 7,
        "Intuição": 5,
        "Percepção": 5
      },
      "senses": "Percepção passiva 15",
      "languages": "Aquan, Comum, Élfico, Silvestre",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Graça de Outro Mundo",
          "desc": "Soma modificador de CAR à sua CA (já incluído)."
        },
        {
          "name": "Travessia por Nenúfares",
          "desc": "Ignora terreno difícil em vegetação rasteira e rios."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Adaga e um de Rede de Flor de Junco."
        },
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+4",
          "dmgType": "Cortante",
          "extraDmg": "1d6 Veneno",
          "desc": "Ataque Corpo a Corpo ou à Distância: +7, alcance 1,5 m ou 6/18 m. Acerto: 6 (1d4 + 4) Cortante mais 3 (1d6) Veneno."
        },
        {
          "name": "Rede de Flor de Junco",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "1,5/4,5 m",
          "desc": "Alvo Grande ou menor fica Contido e com Desvantagem em testes de SAB por 1 min (ação FOR CD 15 ou 5 Cortante na rede [CA 10] liberta)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 15, sem componentes materiais. À vontade: Luzes Dançantes. 3/dia cada: Enfeitiçar Pessoa, Sugestão. 2/dia cada: Imagem Maior, Terreno Alucinatório."
        }
      ],
      "lore": "Ninfa vaidosa e cruel dos pantanais que captura viajantes com redes florais aromáticas e preserva amantes afogados entre nenúfares."
    },
    {
      "id": "tob_shadow_fey_forest_hunter",
      "source": "ToB",
      "priority": 4,
      "name": "Feérico das Sombras Caçador da Floresta",
      "en": "Shadow Fey Forest Hunter",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Elfo",
      "alignment": "Leal e Mau",
      "cr": "5",
      "ac": 15,
      "hp": 104,
      "hpFormula": "19d8 + 19",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 18,
        "CON": 12,
        "INT": 11,
        "SAB": 12,
        "CAR": 16
      },
      "saves": {
        "DES": 7,
        "CON": 4,
        "CAR": 6
      },
      "skills": {
        "Arcanismo": 3,
        "Furtividade": 10,
        "Percepção": 4,
        "Sobrevivência": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Élfico, Umbralês",
      "habitats": [
        "Floresta",
        "Planar (Sombral)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Ancestralidade Feérica",
          "desc": "Vantagem em TR contra Enfeitiçado e imune a sono mágico."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, sem componentes materiais. 3/dia: Passo Nebuloso (apenas em sombras, meia-luz ou escuridão)."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Viajando na Escuridão",
          "desc": "Vantagem em Arcanismo para identificar estradas de sombras, magias ou itens de sombra."
        },
        {
          "name": "Ataque Furtivo (1/Turno)",
          "desc": "+7 (2d6) de dano quando tem Vantagem ou aliado adjacente ao alvo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques à distância."
        },
        {
          "name": "Rapieira",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 8 (1d8 + 4) Perfurante."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "45/180 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "desc": "Ataque à Distância: +7, alcance 45/180 m. Acerto: 8 (1d8 + 4) Perfurante mais 7 (2d6) Veneno."
        }
      ],
      "lore": "Arqueiro furtivo das estradas de sombras que serve na Caçada Selvagem com flechas envenenadas."
    },
    {
      "id": "tob_boloti_pup",
      "source": "ToB",
      "priority": 4,
      "name": "Filhote Encorpante",
      "en": "Swolbold (Growing Pup)",
      "size": "Enorme",
      "type": "Feérico",
      "tag": "Metamorfo",
      "alignment": "Caótico e Neutro",
      "cr": "5",
      "ac": 15,
      "hp": 94,
      "hpFormula": "9d12 + 36",
      "initBonus": 0,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 21,
        "DES": 10,
        "CON": 18,
        "INT": 7,
        "SAB": 14,
        "CAR": 9
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "senses": "Visão prejudicada 9 m, Audição 18 m; Percepção passiva 12",
      "languages": "Comum, Silvestre (apenas calmo)",
      "habitats": [
        "Floresta",
        "Colina"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Estado de Calma",
          "desc": "Calmo: Pequeno, PV 9, desl. 6 m, FOR 8, CON 6; cresce para Enorme como Reação se tocado, intimidado ou atacado (criaturas adjacentes fazem TR FOR CD 15 ou Caídas; Acalmar Emoções reverte)."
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
          "reach": "4,5 m",
          "dmg": "3d8+5",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +8, alcance 4,5 m. Acerto: 18 (3d8 + 5) Concussão."
        }
      ],
      "reactions": [
        {
          "name": "Passo Rápido",
          "desc": "Ao ser atacado, move-se 6 m sem provocar ataques de oportunidade."
        }
      ],
      "lore": "Feérico canino tímido de 1 metro que se expande instantaneamente para um colosso furioso de 6 metros quando assustado ou tocado."
    },
    {
      "id": "tob_corrupting_ooze",
      "source": "ToB",
      "priority": 4,
      "name": "Gosma Corruptora",
      "en": "Corrupting Ooze",
      "size": "Grande",
      "type": "Gosma",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 12,
      "hp": 115,
      "hpFormula": "10d10 + 60",
      "initBonus": 0,
      "speed": {
        "walk": 6,
        "swim": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 10,
        "CON": 22,
        "INT": 4,
        "SAB": 2,
        "CAR": 1
      },
      "skills": {
        "Furtividade": 3
      },
      "resistances": [
        "Concussão",
        "Cortante"
      ],
      "immunities": [
        "Ácido",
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
      "senses": "Percepção às Cegas 18 m, Sentido Sísmico 18 m; Percepção passiva 5",
      "languages": "Nenhum",
      "habitats": [
        "Pântano",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Toque Corruptor",
          "desc": "Em crítico ou iniciando turno com inimigo agarrado, destrói 1 item mundano de couro/metal/madeira (item mágico resiste com TR DES CD 16)."
        },
        {
          "name": "Poderosas Nadadoras",
          "desc": "Flutua naturalmente e nada mais rápido do que caminha."
        }
      ],
      "actions": [
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Concussão",
          "extraDmg": "1d6 Ácido",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 12 (2d8 + 3) Concussão mais 3 (1d6) Ácido e Agarrado (CD 13)."
        }
      ],
      "lore": "Meleca ácida e fétida de esgotos e pântanos que dissolve armaduras, armas e até ossos em minutos."
    },
    /* === ENTREGA 14: Tome of Beasts (Parte 5) === */
    {
      "id": "tob_spawn_of_akyishigal",
      "source": "ToB",
      "priority": 4,
      "name": "Cria de Akyishigal",
      "en": "Spawn of Akyishigal",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "5",
      "ac": 15,
      "hp": 119,
      "hpFormula": "14d8 + 56",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 13,
        "CON": 19,
        "INT": 10,
        "SAB": 11,
        "CAR": 7
      },
      "saves": {
        "DES": 4
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Abissal, Dialeto das Crias de Akyishigal",
      "habitats": [
        "Subterrâneo",
        "Urbano",
        "Planar (Abismo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Comandar Insetos",
          "desc": "Controla feras Miúdas com INT ≤2 a até 9 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e dois de Ferroada."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d10+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 7 (1d10 + 2) Perfurante."
        },
        {
          "name": "Ferroada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d8+2",
          "dmgType": "Perfurante",
          "extraDmg": "1d10 Veneno",
          "save": "CON CD 15",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 11 (2d8 + 2) Perfurante mais 5 (1d10) Veneno; TR CON CD 15 ou Envenenado por 1d6 rodadas."
        },
        {
          "name": "Expelir Fúria (Recarga 5–6)",
          "desc": "Vomita um Enxame de Insetos sob seu controle por 1 minuto (comanda com Ação Bônus)."
        }
      ],
      "lore": "Abominação demoníaca de cauda bifurcada aferroada que comanda insetos e vomita milhares de baratas sobre inimigos."
    },
    {
      "id": "tob_owl_harpy",
      "source": "ToB",
      "priority": 4,
      "name": "Harpia-Coruja",
      "en": "Owl Harpy",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 14,
      "hp": 112,
      "hpFormula": "15d8 + 45",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "fly": 24
      },
      "attrs": {
        "FOR": 12,
        "DES": 17,
        "CON": 16,
        "INT": 11,
        "SAB": 14,
        "CAR": 18
      },
      "skills": {
        "Atuação": 7,
        "Furtividade": 6
      },
      "vulnerabilities": [
        "Trovão"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 12",
      "languages": "Abissal, Comum, Gigante",
      "habitats": [
        "Deserto",
        "Floresta",
        "Montanha"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Dissonância",
          "desc": "Não pode usar Percepção às Cegas enquanto Surda."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garras das Mãos e dois de Garras dos Pés."
        },
        {
          "name": "Garras das Mãos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 8 (2d4 + 3) Cortante."
        },
        {
          "name": "Garras dos Pés",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 10 (2d6 + 3) Cortante."
        },
        {
          "name": "Escuridão Planante",
          "save": "CON CD 15",
          "desc": "Planando até 6 m acima de um alvo, derrama pó mágico: TR CON CD 15 ou Inconsciente e Envenenado por 10 min (dano/chacoalhão acorda mas mantém Envenenado)."
        },
        {
          "name": "Canção Sedutora",
          "save": "SAB CD 15",
          "desc": "Humanoides e Gigantes a até 90 m que ouçam: TR SAB CD 15 ou Enfeitiçados, Incapacitados e atraídos até 1,5 m (mantém com Ação Bônus; repete TR ao sofrer dano/perigo e ao fim do turno; imune 24h após passar)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, sem componentes materiais. 3/dia: Escuridão."
        }
      ],
      "lore": "Rainha noturna das harpias coroada de penas e devota de Alquam que derrama pó soporífero em voo rasante."
    },
    {
      "id": "tob_kongamato",
      "source": "ToB",
      "priority": 4,
      "name": "Kongamato",
      "en": "Kongamato",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "5",
      "ac": 16,
      "hp": 112,
      "hpFormula": "15d10 + 30",
      "initBonus": 4,
      "speed": {
        "walk": 3,
        "fly": 18
      },
      "attrs": {
        "FOR": 19,
        "DES": 18,
        "CON": 14,
        "INT": 2,
        "SAB": 10,
        "CAR": 7
      },
      "skills": {
        "Percepção": 3
      },
      "senses": "Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Costa",
        "Floresta",
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Sobrevoo",
          "desc": "Não provoca ataques de oportunidade ao voar para fora de alcance."
        },
        {
          "name": "Destroçador de Embarcações",
          "desc": "Causa o dobro de dano a objetos e estruturas de madeira ou materiais mais leves."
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
          "reach": "3 m",
          "dmg": "4d6+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 18 (4d6 + 4) Perfurante; se Médio ou menor, Agarrado (CD 14) e Contido (voa com presa)."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "3d6+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 14 (3d6 + 4) Cortante."
        }
      ],
      "lore": "Pterodáctilo emplumado 'destroçador de embarcações' que despedaça canoas e sequestra aldeões à noite."
    },
    {
      "id": "tob_sarcophagus_slime",
      "source": "ToB",
      "priority": 4,
      "name": "Limo de Sarcófago",
      "en": "Sarcophagus Slime",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 11,
      "hp": 102,
      "hpFormula": "12d8 + 48",
      "initBonus": 1,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 14,
        "DES": 12,
        "CON": 18,
        "INT": 3,
        "SAB": 12,
        "CAR": 12
      },
      "saves": {
        "SAB": 4,
        "CAR": 4
      },
      "skills": {
        "Furtividade": 4
      },
      "resistances": [
        "Ácido",
        "Necrótico"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Caído",
        "Cego",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Surdo"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 11",
      "languages": "Entende o idioma do criador, mas não fala",
      "habitats": [
        "Deserto",
        "Subterrâneo"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Amorfo",
          "desc": "Passa por espaços de 2,5 cm sem se espremer."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Presença Aterradora, Olhar Corruptor e faz dois ataques de Pancada."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Concussão",
          "extraDmg": "4d6 Ácido",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 9 (2d6 + 2) Concussão mais 14 (4d6) Ácido."
        },
        {
          "name": "Presença Aterradora",
          "save": "SAB CD 15",
          "desc": "Criaturas escolhidas a até 18 m: TR SAB CD 15 ou Amedrontadas 1 min (repete TR ao fim do turno; imune 24h após passar)."
        },
        {
          "name": "Olhar Corruptor",
          "save": "CON CD 15",
          "dmg": "4d6",
          "dmgType": "Necrótico",
          "desc": "Criatura visível a até 9 m: TR CON CD 15 ou 14 (4d6) Necrótico e reduz PV máx. igualmente até descanso longo (morrer disso cria novo Limo em 24 h)."
        }
      ],
      "lore": "Massa ectoplásmica ácida com um crânio enegrecido no núcleo nascida de vasos canópicos para punir ladrões de tumbas."
    },
    {
      "id": "tob_vapor_lynx",
      "source": "ToB",
      "priority": 4,
      "name": "Lince Nebulosa",
      "en": "Vapor Lynx",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "5",
      "ac": 14,
      "hp": 127,
      "hpFormula": "15d10 + 45",
      "initBonus": 4,
      "speed": {
        "walk": 15,
        "climb": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 18,
        "CON": 16,
        "INT": 10,
        "SAB": 13,
        "CAR": 14
      },
      "skills": {
        "Furtividade": 7,
        "Percepção": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Pântano",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Constituição de Fumaça",
          "desc": "Imune a magias/ataques de neblina ou gás e enxerga claramente através de névoas."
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
          "reach": "3 m",
          "dmg": "3d8+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 17 (3d8 + 4) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d8+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 13 (2d8 + 4) Cortante."
        },
        {
          "name": "Sopro Venenoso (Recarga 5–6)",
          "save": "CON CD 14",
          "desc": "Esfera de névoa de 12 m centrada nela: criaturas que respirem e terminem turno ali fazem TR CON CD 14 ou ficam Envenenadas por 1d4+1 rodadas."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, sem componentes materiais. 3/dia: Forma Gasosa."
        }
      ],
      "lore": "Grande felino orgulhoso dos charcos que se dissolve em névoa venenosa e tagarela provocando suas presas antes de matá-las."
    },
    {
      "id": "tob_lindwurm",
      "source": "ToB",
      "priority": 4,
      "name": "Lindorme",
      "en": "Lindwurm",
      "size": "Grande",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 15,
      "hp": 136,
      "hpFormula": "16d10 + 48",
      "initBonus": 5,
      "speed": {
        "walk": 12,
        "swim": 6
      },
      "attrs": {
        "FOR": 18,
        "DES": 20,
        "CON": 16,
        "INT": 6,
        "SAB": 12,
        "CAR": 8
      },
      "saves": {
        "FOR": 7,
        "DES": 8,
        "CON": 6
      },
      "skills": {
        "Acrobacia": 8,
        "Atletismo": 8,
        "Furtividade": 9,
        "Percepção": 4
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "immunities": [
        "Frio"
      ],
      "conditionImmunities": [
        "Caído",
        "Inconsciente",
        "Paralisado"
      ],
      "senses": "Sentido Sísmico 36 m (no gelo), Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Dracônico",
      "habitats": [
        "Ártico",
        "Costa"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Esquiador Deslizante",
          "desc": "Ignora terreno difícil no gelo e é imune à magia Graxa."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida, um de Garras e um de Constrição."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "save": "CON CD 14",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 13 (2d8 + 4) Perfurante; TR CON CD 14 ou contrai Febre Lindorme (+1 nível de exaustão em 1 h; repete TR após descanso longo)."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "3d8+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 17 (3d8 + 4) Cortante."
        },
        {
          "name": "Constrição",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 13 (2d8 + 4) Concussão, Agarrado (CD 14) e Contido (máx. 1)."
        }
      ],
      "lore": "Dragão serpenteante ártico que desliza sobre o gelo com garras curvas e transmite uma febre exaustiva."
    },
    /* === ENTREGA 15: Tome of Beasts (Parte 6) === */
    {
      "id": "tob_lorelei",
      "source": "ToB",
      "priority": 4,
      "name": "Lorelei",
      "en": "Lorelei",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "5",
      "ac": 15,
      "hp": 76,
      "hpFormula": "9d8 + 36",
      "initBonus": 5,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 21,
        "CON": 18,
        "INT": 16,
        "SAB": 16,
        "CAR": 23
      },
      "saves": {
        "DES": 8,
        "CAR": 9
      },
      "skills": {
        "Atuação": 9,
        "Enganação": 9,
        "Persuasão": 9
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Costa",
        "Pântano",
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Presença Sedutora",
          "desc": "Humanoides a até 9 m olhando para ela fazem TR CAR CD 17 ou caminham direto até ela (desviar o olhar impõe Desv. contra ela; suprime/reativa com Ação Bônus)."
        },
        {
          "name": "Graça de Outro Mundo / Espírito da Água",
          "desc": "Usa modificador de CAR (+6) em todas as salvaguardas; sob Movimentação Livre em contato com água."
        }
      ],
      "actions": [
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d4+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 7 (1d4 + 5) Perfurante."
        },
        {
          "name": "Feitiço",
          "save": "SAB CD 17",
          "desc": "Humanoide a até 9 m: TR SAB CD 17 ou Enfeitiçado por 24 h tratando-a como amor verdadeiro (repete TR se sofrer dano dela ou aliadas)."
        },
        {
          "name": "Olhar Atordoante",
          "save": "SAB CD 17",
          "desc": "Criatura a até 9 m: TR SAB CD 17 ou Atordoada por 2 rodadas (imune 24h após passar)."
        },
        {
          "name": "Conjuração (Feiticeiro 8º nível)",
          "desc": "Carisma, CD 17 (+9 ataque; CA 18 com Armadura Arcana), sem componentes materiais. Truques: Luz, Orientação, Prestidigitação Arcana, Rajada de Veneno, Reparar. 1º (4): Armadura Arcana, Compreender Idiomas, Detectar Magia, Névoa Obscurecente, Raio Nauseante. 2º (3): Imobilizar Pessoa, Passo Nebuloso, Sugestão. 3º (3): Caminhar sobre as Águas, Forma Gasosa, Padrão Hipnótico. 4º (2): Dominar Fera, Tempestade Glacial."
        }
      ],
      "lore": "Cruel sereia de rios nascida de juramento ao Rei do Rio que seduz e arrasta viajantes para a morte sob as correntes."
    },
    {
      "id": "tob_sand_hag",
      "source": "ToB",
      "priority": 4,
      "name": "Megera da Areia",
      "en": "Sand Hag",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "5",
      "ac": 17,
      "hp": 112,
      "hpFormula": "15d8 + 45",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "burrow": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 15,
        "CON": 16,
        "INT": 16,
        "SAB": 14,
        "CAR": 16
      },
      "skills": {
        "Enganação": 6,
        "Furtividade": 5,
        "Percepção": 5
      },
      "senses": "Visão no Escuro 36 m, Sentido Sísmico 9 m (na areia); Percepção passiva 15",
      "languages": "Anão, Comum, Gigante, Gnômico",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Mimetismo / Passo do Escorpião",
          "desc": "Imita vozes/sons (Intuição CD 14 percebe); na areia ignora terreno difícil, não deixa rastros e ganha Sentido Sísmico 9 m."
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
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Cortante",
          "save": "CON CD 12",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 8 (1d8 + 4) Cortante; TR CON CD 12 ou +1 nível de exaustão."
        },
        {
          "name": "Siroco Devastador (Recarga 5–6)",
          "save": "CON CD 14",
          "dmg": "4d6",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Fogo",
          "desc": "Linha de 9 m ou cone de 4,5 m: TR CON CD 14 ou 14 (4d6) Cortante + 7 (2d6) Fogo e Cego 1 min (metade sem cegar; área fica obscurecida)."
        },
        {
          "name": "Alterar Forma",
          "desc": "Transforma-se em humanoide fêmea Pequena ou Média (ou volta à forma real)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 14, sem componentes materiais. À vontade: Invisibilidade. 2/dia cada: Imagem Maior, Terreno Alucinatório."
        }
      ],
      "lore": "Megera esquelética dos desertos que atrai caravanas a oásis ilusórios e seca viajantes até virarem múmias."
    },
    {
      "id": "tob_mi_go",
      "source": "ToB",
      "priority": 4,
      "name": "Mi-Go",
      "en": "Mi-Go",
      "size": "Médio",
      "type": "Planta",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 17,
      "hp": 76,
      "hpFormula": "8d8 + 40",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 16,
        "DES": 19,
        "CON": 21,
        "INT": 25,
        "SAB": 15,
        "CAR": 13
      },
      "saves": {
        "FOR": 6,
        "CON": 8,
        "CAR": 4
      },
      "skills": {
        "Arcanismo": 10,
        "Enganação": 7,
        "Furtividade": 7,
        "Medicina": 5,
        "Percepção": 5
      },
      "resistances": [
        "Frio",
        "Radiante"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 72 m; Percepção passiva 15",
      "languages": "Comum, Dialeto do Vazio, Mi-Go",
      "habitats": [
        "Montanha",
        "Subterrâneo",
        "Planar (Plano Astral)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Viajantes Astrais / Ataque Furtivo (1/Turno)",
          "desc": "Sobrevive ao vácuo espacial; +7 (2d6) de dano com Garras com Vantagem ou aliado adjacente."
        },
        {
          "name": "Liberação de Esporos",
          "desc": "Ao morrer, criaturas vivas a 3 m fazem TR CON CD 16 ou sofrem 14 (2d8 + 5) Veneno e ficam Envenenadas (metade sem envenenar em sucesso)."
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
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "3d6+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 14 (3d6 + 4) Cortante e Agarrado (CD 13; acertar ambas no mesmo turno causa +13 [2d12] Psíquico)."
        }
      ],
      "lore": "Fungo interestelar vagamente insetoide mestre de cirurgia cerebral e tecnologia biológica alienígena devoto de Shub-Niggurath."
    },
    {
      "id": "tob_kikimora",
      "source": "ToB",
      "priority": 4,
      "name": "Quiquimora",
      "en": "Kikimora",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "5",
      "ac": 15,
      "hp": 65,
      "hpFormula": "10d8 + 20",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 13,
        "DES": 18,
        "CON": 15,
        "INT": 12,
        "SAB": 16,
        "CAR": 21
      },
      "skills": {
        "Enganação": 7,
        "Furtividade": 6,
        "Persuasão": 7
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Urbano",
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Esconderijo",
          "desc": "Grava símbolo doméstico criando toca extradimensional acessível substituindo seu movimento (até 23 kg de objetos)."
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
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 11 (2d6 + 4) Cortante."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 15, sem componentes materiais. À vontade: Ilusão Menor, Invisibilidade (pessoal), Mãos Mágicas, Prestidigitação Arcana, Reparar. 3/dia cada: Amizade Animal, Destruição Cegante, Sono. 1/dia cada: Imagem Maior, Praga de Insetos."
        }
      ],
      "lore": "Espírito doméstico aviário malicioso que atormenta residências com ilusões de sujeira e habita tocas extradimensionais em rodapés."
    },
    {
      "id": "tob_ravenala",
      "source": "ToB",
      "priority": 4,
      "name": "Ravenala",
      "en": "Ravenala",
      "size": "Grande",
      "type": "Planta",
      "tag": "",
      "alignment": "Neutro",
      "cr": "5",
      "ac": 15,
      "hp": 126,
      "hpFormula": "12d10 + 60",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 10,
        "CON": 20,
        "INT": 12,
        "SAB": 16,
        "CAR": 12
      },
      "saves": {
        "SAB": 6,
        "CAR": 4
      },
      "vulnerabilities": [
        "Frio",
        "Fogo"
      ],
      "resistances": [
        "Concussão",
        "Perfurante"
      ],
      "conditionImmunities": [
        "Cego",
        "Surdo"
      ],
      "senses": "Percepção passiva 13",
      "languages": "Comum, Druídico, Élfico, Silvestre",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Passo Verde",
          "desc": "Move-se sem penalidade por vegetação natural ou mágica."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pancada ou dois de Vagem Explosiva."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 12 (2d6 + 5) Concussão."
        },
        {
          "name": "Vagem Explosiva",
          "atkType": "À Distância",
          "atkBonus": 8,
          "range": "9/36 m",
          "dmg": "1d6+5",
          "dmgType": "Concussão",
          "extraDmg": "2d4 Perfurante",
          "save": "DES CD 15",
          "desc": "Acerto: 8 (1d6 + 5) Concussão; alvo e adjacentes a 1,5 m fazem TR DES CD 15 ou +5 (2d4) Perfurante (metade em sucesso)."
        },
        {
          "name": "Engolfada Lamentosa",
          "save": "DES CD 13",
          "desc": "Médio ou menor a 1,5 m faz TR DES CD 13 ou fica preso no tronco (Agarrado e Contido; TR SAB CD 14/turno ou forçado a cantar lamentos sem falar/conjurar verbalmente; ação FOR CD 15 escapa)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Sabedoria, CD 14, sem componentes materiais. À vontade: Emaranhar, Sono. 1/dia cada: Cura Completa, Muralha de Espinhos."
        }
      ],
      "lore": "Guardiã vegetal tropical de 6 metros venerada por tribos que aprisiona invasores no tronco obrigando-os a cantar seus erros."
    },
    {
      "id": "tob_rat_king",
      "source": "ToB",
      "priority": 4,
      "name": "Rei dos Ratos",
      "en": "Rat King",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "5",
      "ac": 14,
      "hp": 76,
      "hpFormula": "9d8 + 36",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "burrow": 6
      },
      "attrs": {
        "FOR": 6,
        "DES": 16,
        "CON": 18,
        "INT": 11,
        "SAB": 15,
        "CAR": 16
      },
      "skills": {
        "Furtividade": 6
      },
      "resistances": [
        "Concussão",
        "Cortante",
        "Perfurante"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Atordoado",
        "Caído",
        "Contido",
        "Enfeitiçado",
        "Envenenado",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Gíria do Ladrão",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Praga de Mau Agouro",
          "desc": "Raio 9 m: inimigos que iniciem turno ali fazem TR CAR CD 14 ou subtraem 1d4 de ataques, testes e salvaguardas até o próximo turno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz quatro ataques de Mordida."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Perfurante",
          "save": "CON CD 15",
          "desc": "Acerto: 10 (2d6 + 3) Perfurante; TR CON CD 15 ou doença (+1 nível de exaustão imediato e a cada descanso longo falho; 2 sucessos ou Restauração Menor curam)."
        },
        {
          "name": "Invocar Fúria (1/Dia)",
          "desc": "Invoca três Enxames de Ratos a até 18 m por 1 hora."
        }
      ],
      "reactions": [
        {
          "name": "Absorção",
          "desc": "Ao causar dano a um rato ou enxame de ratos, absorve-o recuperando igual quantidade de PV."
        }
      ],
      "lore": "Massa bípede insana de dezenas de ratos fundidos pelas caudas que governa esgotos, ladrões e pragas urbanas."
    },
    /* === ENTREGA 16: Tome of Beasts (Parte 7 + Apêndice A) === */
    {
      "id": "tob_black_knight_commander",
      "source": "ToB",
      "priority": 4,
      "name": "Cavaleiro Negro Comandante",
      "en": "Black Knight Commander",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Qualquer Raça",
      "alignment": "Leal e Mau",
      "cr": "5",
      "ac": 18,
      "hp": 78,
      "hpFormula": "12d8 + 24",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 10,
        "CON": 14,
        "INT": 12,
        "SAB": 13,
        "CAR": 15
      },
      "saves": {
        "FOR": 7,
        "SAB": 4,
        "CAR": 5
      },
      "skills": {
        "Atletismo": 7,
        "Intimidação": 5,
        "Lidar com Animais": 4
      },
      "senses": "Percepção passiva 11",
      "languages": "Quaisquer dois idiomas",
      "habitats": [
        "Planície",
        "Urbano",
        "Colina"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Investida / Aura de Ódio",
          "desc": "Montado, mover 9 m+ em linha reta causa +10 (3d6) de dano; aliados a 3 m somam +2 (CAR) ao dano com armas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques corpo a corpo."
        },
        {
          "name": "Maça",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d6+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 8 (1d6 + 5) Concussão (mágica +1; +2 dano da Aura de Ódio)."
        },
        {
          "name": "Lança de Montaria",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "1d12+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 11 (1d12 + 5) Perfurante (+3d6 em Investida montada de 9 m+)."
        },
        {
          "name": "Investida Amedrontadora (Recarga Descanso Curto)",
          "save": "SAB CD 13",
          "desc": "Após investida com ataque, inimigos a 4,5 m do alvo fazem TR SAB CD 13 ou ficam Amedrontados 1 min."
        }
      ],
      "lore": "Cavaleiro tirânico de armadura negra que lidera tropas impiedosas sob uma aura de ódio."
    },
    {
      "id": "tob_subek",
      "source": "ToB",
      "priority": 4,
      "name": "Subek",
      "en": "Subek",
      "size": "Grande",
      "type": "Humanoide",
      "tag": "Subek",
      "alignment": "Leal e Neutro",
      "cr": "5",
      "ac": 17,
      "hp": 76,
      "hpFormula": "8d10 + 32",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "swim": 6
      },
      "attrs": {
        "FOR": 19,
        "DES": 10,
        "CON": 18,
        "INT": 14,
        "SAB": 13,
        "CAR": 13
      },
      "skills": {
        "História": 5,
        "Investigação": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum",
      "habitats": [
        "Costa",
        "Pântano",
        "Deserto",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Prender a Respiração / Demência da Cheia",
          "desc": "Prende o fôlego por 15 min; na época de cheias torna-se Caótico e Mau com Frenesi de Sangue (Vantagem contra feridos), perdendo fala e perícias."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um de Garras (acertando ambos no mesmo alvo, faz Surra como Ação Bônus)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 11 (2d6 + 4) Perfurante."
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
          "name": "Surra (Ação Bônus após 2 acertos)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d10",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 11 (2d10) Cortante."
        }
      ],
      "lore": "Humanoide crocodiliano erudito de 2,7 m que serve como engenheiro e historiador na seca, mas sucumbe à Demência da Cheia quando os rios sobem."
    },
    {
      "id": "tob_rift_swine",
      "source": "ToB",
      "priority": 4,
      "name": "Suíno da Fenda",
      "en": "Rift Swine",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "5",
      "ac": 15,
      "hp": 110,
      "hpFormula": "13d10 + 39",
      "initBonus": 0,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 10,
        "CON": 17,
        "INT": 4,
        "SAB": 12,
        "CAR": 5
      },
      "resistances": [
        "Energia",
        "Veneno"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planície",
        "Colina"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Visão de 360 Graus / Mutações Caóticas",
          "desc": "Vantagem em Percepção visual; 50% possuem 1–2 mutações (Furúnculos Ácidos, Língua Tentacular, +1 CA, Saliva Ácida +1d6 ou Cuspe Venenoso 1d12)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Presas e dois de Tentáculo."
        },
        {
          "name": "Presas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 13 (2d8 + 4) Cortante."
        },
        {
          "name": "Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d6+4",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 11 (2d6 + 4) Concussão, Agarrado (CD 14) e Contido."
        }
      ],
      "lore": "Porco gigantesco corrompido por fendas dimensionais coberto de olhos extras, tentáculos e mutações caóticas."
    },
    {
      "id": "tob_dire_mole_hound",
      "source": "ToB",
      "priority": 4,
      "name": "Touperro Atroz",
      "en": "Dire Mole-Hound",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "5",
      "ac": 15,
      "hp": 126,
      "hpFormula": "12d10 + 60",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "burrow": 3,
        "swim": 3
      },
      "attrs": {
        "FOR": 21,
        "DES": 14,
        "CON": 20,
        "INT": 2,
        "SAB": 10,
        "CAR": 2
      },
      "saves": {
        "CON": 11
      },
      "senses": "Percepção às Cegas 9 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Escavação / Compleição Poderosa",
          "desc": "Abre túneis de 3 m em terra/escombros; conta como Enorme para agarrar/empurrar e tem Vantagem contra empurrões mágicos."
        },
        {
          "name": "Ferocidade (1/Dia) / Fúria Assassina de Vermes",
          "desc": "Ao cair a 0 PV continua vivo até fim do próx. turno; contra insetos/vermes ganha +4 FOR, +4 CON e -2 CA por 6 rodadas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Garras e um de Mordida."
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
          "reach": "1,5 m",
          "dmg": "4d6+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 19 (4d6 + 5) Cortante."
        }
      ],
      "lore": "Touperro mutante de 3,5 metros brutalizado por derros com magia e drogas para servir de montaria e máquina de cerco."
    },
    {
      "id": "tob_tosculi_elite_bow_raider",
      "source": "ToB",
      "priority": 4,
      "name": "Tôsculi Arqueiro de Elite",
      "en": "Tosculi Elite Bow Raider",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Tôsculi",
      "alignment": "Leal e Mau",
      "cr": "5",
      "ac": 16,
      "hp": 97,
      "hpFormula": "13d8 + 39",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 14,
        "DES": 18,
        "CON": 17,
        "INT": 12,
        "SAB": 14,
        "CAR": 12
      },
      "skills": {
        "Furtividade": 7,
        "Percepção": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Gnoll, Infernal, Tôsculi",
      "habitats": [
        "Deserto",
        "Planície"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Evasivos / Precisão Mortal",
          "desc": "Ataques à distância contra ele têm Desvantagem; +2d8 dano à distância (já incluso)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Arco Longo ou dois de Garras."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 7 (1d6 + 4) Cortante."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "45/180 m",
          "dmg": "3d8+4",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +7, alcance 45/180 m. Acerto: 17 (3d8 + 4) Perfurante."
        }
      ],
      "bonusActions": [
        {
          "name": "Atirador",
          "desc": "Realiza Correr."
        }
      ],
      "lore": "Comandante de asas carmesim da guarda de honra tôsculi temido por sua precisão aérea letal."
    },
    {
      "id": "tob_vila",
      "source": "ToB",
      "priority": 4,
      "name": "Vila",
      "en": "Vila",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "5",
      "ac": 15,
      "hp": 77,
      "hpFormula": "14d8 + 14",
      "initBonus": 5,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 20,
        "CON": 13,
        "INT": 11,
        "SAB": 14,
        "CAR": 16
      },
      "saves": {
        "DES": 8,
        "CON": 4,
        "SAB": 5,
        "CAR": 6
      },
      "skills": {
        "Furtividade": 8,
        "Intimidação": 6,
        "Intuição": 5,
        "Lidar com Animais": 8,
        "Percepção": 8
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 18",
      "languages": "Comum, Silvestre, Telepatia 18 m (feras)",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Perspicácia na Floresta / Mescla com a Floresta",
          "desc": "+4 iniciativa em florestas; mescla-se a qualquer árvore como Mesclar-se às Rochas."
        },
        {
          "name": "Dança dos Azarados (1/Dia)",
          "desc": "Dança 1 h criando anel de cogumelos (15 m × nº de vilas, dura 7 dias): quem dormir ali tem Desvantagem em testes por 24 h."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Espada Curta +1 ou dois de Arco Curto +1."
        },
        {
          "name": "Espada Curta +1",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "1d6+6",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m (mágica). Acerto: 9 (1d6 + 6) Perfurante."
        },
        {
          "name": "Arco Curto +1",
          "atkType": "À Distância",
          "atkBonus": 9,
          "range": "24/96 m",
          "dmg": "1d6+6",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +9, alcance 24/96 m (mágico). Acerto: 9 (1d6 + 6) Perfurante."
        },
        {
          "name": "Fascinação (1/Dia)",
          "save": "CAR CD 14",
          "desc": "Criaturas a 18 m que ouçam seu canto: TR CAR CD 14 ou Atordoadas por 1d4 rodadas (imune 24h após passar)."
        },
        {
          "name": "Canção da Floresta (1/Dia)",
          "desc": "Convoca 2d6 Lobos ou 2 Pumarunas (chegam em 1d4 rodadas, duram 1 h)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 14, sem componentes materiais. 3/dia: Sono. 1/semana: Controlar o Clima."
        }
      ],
      "lore": "Protetora feérica montada em cervos que exige juramentos de viajantes e pune crueldade com anéis de má sorte."
    },
    {
      "id": "tob_sandman",
      "source": "ToB",
      "priority": 4,
      "name": "Violador do Sonhar",
      "en": "Sandman (Dream Violator)",
      "size": "Médio",
      "type": "Celestial",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "5",
      "ac": 14,
      "hp": 82,
      "hpFormula": "11d8 + 33",
      "initBonus": 4,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 11,
        "DES": 19,
        "CON": 16,
        "INT": 13,
        "SAB": 14,
        "CAR": 19
      },
      "saves": {
        "DES": 7,
        "CAR": 7
      },
      "resistances": [
        "Elétrico",
        "Frio",
        "Fogo",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Psíquico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Inconsciente"
      ],
      "senses": "Visão Verdadeira 18 m; Percepção passiva 12",
      "languages": "Celestial, Comum, Gigante, Infernal, Umbralês",
      "habitats": [
        "Urbano",
        "Planar (Plano Etéreo)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Matéria dos Sonhos",
          "desc": "Sofre apenas metade do dano total de acertos críticos ou ataques furtivos."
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
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 11 (2d6 + 4) Cortante (+14 [4d6] em Ataque Surpresa na 1ª rodada; crítico ou surpresa cega gravando runas nas pálpebras até Remover Maldição/Restauração Maior)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 15, sem componentes materiais. À vontade: Escuridão, Ilusão Menor, Montaria Fantasmagórica, Prestidigitação Arcana, Sono (11d8), Transição Planar (à noite). 3/dia cada: Imagem Maior, Padrão Hipnótico. 1/dia cada: Assassino Fantasmagórico (5d10), Sonho."
        }
      ],
      "lore": "Portador celestial sinistro dos sonhos e pesadelos que escorre areia estelar pelos dedos e protege ferozmente grandes sonhadores."
    },
    {
      "id": "tob_zmei_hatchling",
      "source": "ToB",
      "priority": 4,
      "name": "Zmei Cabecilhote",
      "en": "Zmei Hatchling",
      "size": "Médio",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "5",
      "ac": 16,
      "hp": 105,
      "hpFormula": "14d8 + 42",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "swim": 6
      },
      "attrs": {
        "FOR": 16,
        "DES": 10,
        "CON": 17,
        "INT": 8,
        "SAB": 16,
        "CAR": 8
      },
      "resistances": [
        "Frio",
        "Fogo"
      ],
      "conditionImmunities": [
        "Inconsciente",
        "Paralisado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Dracônico, Silvestre",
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
          "name": "Regeneração",
          "desc": "Recupera 10 PV/turno (bloqueado por Ácido ou Fogo)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Garras e um de Mordida."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d12+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 16 (2d12 + 3) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 12 (2d8 + 3) Cortante."
        },
        {
          "name": "Sopro de Fogo (Recarga 6)",
          "save": "DES CD 16",
          "dmg": "3d10",
          "dmgType": "Fogo",
          "desc": "Cone de 9 m: TR DES CD 16 ou 16 (3d10) Fogo (metade em sucesso)."
        }
      ],
      "lore": "Cabeça decepada de um zmei que cria patas em minutos e devora tudo em frenesi até regenerar-se em um zmei adulto."
    },
    /* === ENTREGA 17: Tome of Beasts 2 (Parte 1) === */
    {
      "id": "tob2_aniwye",
      "source": "ToB2",
      "priority": 5,
      "name": "Aniwye",
      "en": "Aniwye",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "Metamorfo",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 15,
      "hp": 102,
      "hpFormula": "12d10 + 36",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "burrow": 6,
        "climb": 6
      },
      "attrs": {
        "FOR": 19,
        "DES": 14,
        "CON": 16,
        "INT": 8,
        "SAB": 14,
        "CAR": 9
      },
      "skills": {
        "Percepção": 6,
        "Furtividade": 6
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Comum, Gigante",
      "habitats": [
        "Floresta",
        "Colina"
      ],
      "treasure": "Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Ogro/Gigante: 2 Pancadas. Gambá: 1 Mordida + 2 Garras."
        },
        {
          "name": "Pancada (Ogro/Gigante)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "3d6+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 14 (3d6 + 4) Concussão."
        },
        {
          "name": "Pedregulho (Gigante)",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "18/72 m",
          "dmg": "3d10+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 20 (3d10 + 4) Concussão."
        },
        {
          "name": "Mordida (Gambá)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante."
        },
        {
          "name": "Garra (Gambá)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (1d6 + 4) Cortante."
        },
        {
          "name": "Almíscar Mortal (Recarga 5–6, Gambá)",
          "save": "CON CD 15",
          "dmg": "7d6",
          "dmgType": "Veneno",
          "desc": "Cone de 4,5 m: TR CON CD 15 ou 24 (7d6) Veneno e Atordoado até fim do próx. turno (metade sem atordoar em sucesso)."
        },
        {
          "name": "Metamorfo",
          "desc": "Transforma-se em Ogro Grande ou Gigante da Colina Enorme (volta a gambá imediatamente se sofrer 30+ dano em 1 turno)."
        }
      ],
      "lore": "Híbrido fétido do tamanho de um urso entre gambá e carcaju que se disfarça de ogro ou gigante para caçar humanos e gnomos."
    },
    {
      "id": "tob2_befouled_weird",
      "source": "ToB2",
      "priority": 5,
      "name": "Estranho Imundo",
      "en": "Befouled Weird",
      "size": "Médio",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 14,
      "hp": 75,
      "hpFormula": "10d8 + 30",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "swim": 18
      },
      "attrs": {
        "FOR": 17,
        "DES": 14,
        "CON": 16,
        "INT": 5,
        "SAB": 12,
        "CAR": 7
      },
      "resistances": [
        "Ácido",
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Aquan",
      "habitats": [
        "Pântano",
        "Subterrâneo",
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Forma de Água / Congelar / Impuro",
          "desc": "Passa por 2,5 cm e para no espaço de inimigos; dano Frio reduz desl. em 3 m; Restauração Menor (ataque mágico corpo a corpo) causa 9 (2d8) Radiante e bloqueia infecção por 1 min."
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
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Necrótico",
          "save": "CON CD 13",
          "desc": "Acerto: 10 (2d6 + 3) Concussão + 7 (2d6) Necrótico; TR CON CD 13 ou Amebas Parasitas (vulnerável a Necrótico e -1d4 INT/descanso longo; 0 INT mata; Restauração Menor cura)."
        },
        {
          "name": "Afogar em Imundície (Recarga 4–6)",
          "save": "FOR CD 13",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Necrótico",
          "desc": "Alvo no espaço dele faz TR FOR CD 13 ou sofre 10 (2d6+3) Conc. + 7 (2d6) Necr., Agarrado (CD 13), Contido e sem respirar (repete dano e TR das Amebas no início do turno do estranho)."
        }
      ],
      "lore": "Elemental da água tomado por amebas parasitas devoradoras de cérebros exilado em pântanos pútridos."
    },
    /* === ENTREGA 18: Tome of Beasts 2 (Parte 2) === */
    {
      "id": "tob2_arachnocrat",
      "source": "ToB2",
      "priority": 5,
      "name": "Aracnocrata",
      "en": "Arachnocrat",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "5",
      "ac": 15,
      "hp": 93,
      "hpFormula": "17d8 + 17",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "climb": 12
      },
      "attrs": {
        "FOR": 13,
        "DES": 17,
        "CON": 12,
        "INT": 16,
        "SAB": 14,
        "CAR": 18
      },
      "saves": {
        "DES": 5,
        "INT": 4,
        "CAR": 6
      },
      "skills": {
        "Enganação": 8,
        "Intuição": 4,
        "Persuasão": 6,
        "Furtividade": 5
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
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Infernal, Telepatia 36 m",
      "habitats": [
        "Urbano",
        "Planar (Nove Infernos)"
      ],
      "treasure": "Individual",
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
          "name": "Disfarce Aristocrático / Escalada de Aranha / Falar com Aranhas",
          "desc": "Vantagem em Enganação disfarçado de nobre; escala tetos e fala com aracnídeos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garra (acertar ambos em Médio ou menor o deixa Contido em teia dourada: FOR CD 13 ou destruir [CA 12, 8 PV])."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 12 (2d8 + 3) Cortante."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "extraDmg": "6d6 Veneno",
          "save": "CON CD 14",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante + 21 (6d6) Veneno (TR CON CD 14 metade; 0 PV estabiliza mas deixa Envenenado e Paralisado 1 h; pele fica dourada se morrer)."
        }
      ],
      "lore": "Diabo aracnídeo abençoado por Mammon que vomita gemas falsas para infiltrar-se na alta sociedade e corromper nobres."
    },
    {
      "id": "tob2_scribe_devil",
      "source": "ToB2",
      "priority": 5,
      "name": "Diabo Escriba",
      "en": "Scribe Devil",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "5",
      "ac": 15,
      "hp": 82,
      "hpFormula": "11d8 + 33",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 16,
        "CON": 16,
        "INT": 18,
        "SAB": 14,
        "CAR": 17
      },
      "saves": {
        "CON": 6,
        "INT": 7,
        "SAB": 5,
        "CAR": 6
      },
      "skills": {
        "Enganação": 6,
        "Intuição": 5,
        "Percepção": 4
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
      "senses": "Visão no Escuro 36 m; Percepção passiva 14",
      "languages": "Comum, Infernal, Telepatia 36 m",
      "habitats": [
        "Urbano",
        "Planar (Nove Infernos)"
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
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Garras e um de Cauda."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 10 (2d6 + 3) Cortante."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Perfurante",
          "save": "CON CD 14",
          "desc": "Acerto: 8 (2d4 + 3) Perfurante; TR CON CD 14 ou Cego com olhos cheios de tinta infernal (Restauração Maior ou kit médico + Medicina CD 14 remove; falhar por 5+ arranca os olhos causando 6d6 Perfurante)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Inteligência, CD 15, sem componentes materiais. À vontade: Detectar Magia, Escrita Ilusória. 3/dia cada: Dissipar Magia, Zona da Verdade. 1/dia cada: Glifo de Vigilância, Modificar Memória."
        }
      ],
      "lore": "Redator burocrata de pele amarela tatuada a serviço de Totivillus que escreve contratos infernais cheios de armadilhas."
    },
    {
      "id": "tob2_deathweaver",
      "source": "ToB2",
      "priority": 5,
      "name": "Tecelã da Morte",
      "en": "Deathweaver",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 16,
      "hp": 95,
      "hpFormula": "10d12 + 30",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "climb": 12
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 17,
        "INT": 7,
        "SAB": 12,
        "CAR": 15
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 5
      },
      "resistances": [
        "Necrótico"
      ],
      "senses": "Percepção às Cegas 6 m, Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Dialeto Obscuro",
      "habitats": [
        "Subterrâneo",
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Escalada de Aranha / Sentir e Andar em Teia",
          "desc": "Escala tetos sem teste; sente vibrações e ignora restrições em teias."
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
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Necrótico",
          "save": "CON CD 14",
          "desc": "Acerto: 10 (2d6 + 3) Perfurante + 9 (2d8) Necrótico (TR CON CD 14 metade; 0 PV estabiliza mas deixa Envenenado e Paralisado 1 h)."
        },
        {
          "name": "Teia (Recarga 5–6)",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "12/36 m",
          "dmg": "1d6/rodada",
          "dmgType": "Necrótico",
          "desc": "Alvo Contido sofrendo 3 (1d6) Necrótico/rodada (ação FOR CD 14 ou destruir teia [CA 10, 5 PV, Vuln. Fogo] solta; humanoide morto ergue-se como Zumbi da Teia em 24 h, máx. 12)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 13 (+5 ataque), sem componentes materiais. À vontade: Toque Necrótico. 3/dia cada: Escuridão, Raio do Enfraquecimento. 1/dia: Toque Vampírico."
        }
      ],
      "lore": "Aranha colossal infundida por necromancia cujas teias drenam vida e reanimam cadáveres encasulados como Zumbis da Teia (ND 1, escalada 9 m, +1d6 Necrótico)."
    },
    /* === ENTREGA 19: Tome of Beasts 2 (Parte 3) === */
    {
      "id": "tob2_flayed_wraith",
      "source": "ToB2",
      "priority": 5,
      "name": "Aparição Esfolada",
      "en": "Flayed Wraith",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 12,
      "hp": 67,
      "hpFormula": "9d8 + 27",
      "initBonus": 2,
      "speed": {
        "walk": 0,
        "fly": 18
      },
      "attrs": {
        "FOR": 9,
        "DES": 15,
        "CON": 17,
        "INT": 12,
        "SAB": 9,
        "CAR": 14
      },
      "saves": {
        "SAB": 2
      },
      "resistances": [
        "Frio",
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Paralisado",
        "Envenenado",
        "Caído"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Idiomas que conhecia em vida",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Torturador",
          "desc": "Ao reduzir criatura a 0 PV, deixa-a Inconsciente e estável."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Uivo de Agonia e faz dois ataques de Garra."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Cortante",
          "extraDmg": "2d4 Necrótico",
          "desc": "Acerto: 6 (1d8 + 2) Cortante mais 5 (2d4) Necrótico."
        },
        {
          "name": "Uivo de Agonia",
          "save": "SAB CD 13",
          "dmg": "3d6",
          "dmgType": "Psíquico",
          "desc": "Alvo a 9 m: TR SAB CD 13 ou 10 (3d6) Psíquico e Incapacitado de dor (metade sem incapacitar)."
        }
      ],
      "lore": "Pele humana flutuante de alguém torturado até a morte que mantém suas vítimas vivas e estáveis para prolongar seu suplício."
    },
    {
      "id": "tob2_diminution_drake",
      "source": "ToB2",
      "priority": 5,
      "name": "Draco da Diminuição",
      "en": "Diminution Drake",
      "size": "Médio",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 15,
      "hp": 71,
      "hpFormula": "13d8 + 13",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 14,
        "DES": 18,
        "CON": 12,
        "INT": 6,
        "SAB": 13,
        "CAR": 10
      },
      "saves": {
        "DES": 7,
        "CON": 4,
        "SAB": 4
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 4,
        "Sobrevivência": 4
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Cego",
        "Surdo",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 9 m; Percepção passiva 17",
      "languages": "Entende Comum e Dracônico, mas não fala",
      "habitats": [
        "Floresta",
        "Planície",
        "Colina"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garra e um de Ferrão."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 10 (2d6 + 3) Cortante."
        },
        {
          "name": "Ferrão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d4+4",
          "dmgType": "Perfurante",
          "save": "CON CD 15",
          "desc": "Acerto: 6 (1d4 + 4) Perfurante; TR CON CD 15 ou reduz tamanho em 1 categoria (mín. Miúdo) até descanso curto/longo."
        },
        {
          "name": "De Uma Mordida Só",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "save": "DES CD 15",
          "desc": "Alvo Miúdo: TR DES CD 15 ou Engolido (PV reduzido a 0 estável; morre em 1 min; matar o draco devolve os PV originais)."
        },
        {
          "name": "Sopro Encolhedor (Recarga 5–6)",
          "save": "DES CD 15",
          "dmg": "5d6",
          "dmgType": "Veneno",
          "desc": "Linha de 4,5 m × 1,5 m: TR DES CD 15 ou 17 (5d6) Veneno e reduz tamanho em 1 categoria até descanso (metade sem encolher)."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar Escala",
          "desc": "Altera tamanho para Miúdo ou Pequeno por 1 min (Vantagem no Ferrão contra maiores; não usa De Uma Mordida Só)."
        }
      ],
      "lore": "Caçador sádico de focinho tubular que encolhe aventureiros com veneno e os engole inteiros com sua língua elástica."
    },
    {
      "id": "tob2_ice_elemental",
      "source": "ToB2",
      "priority": 5,
      "name": "Elemental do Gelo",
      "en": "Ice Elemental",
      "size": "Grande",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "5",
      "ac": 15,
      "hp": 114,
      "hpFormula": "12d10 + 48",
      "initBonus": -1,
      "speed": {
        "walk": 9,
        "burrow": 9,
        "climb": 6
      },
      "attrs": {
        "FOR": 18,
        "DES": 9,
        "CON": 19,
        "INT": 5,
        "SAB": 14,
        "CAR": 6
      },
      "saves": {
        "FOR": 7
      },
      "vulnerabilities": [
        "Fogo"
      ],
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
        "Envenenado",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Aquan",
      "habitats": [
        "Ártico",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Deslizar e Caminhar no Gelo / Estilhaçar",
          "desc": "Escava gelo sem perturbar e ignora terreno difícil gelado; golpe de Concussão a 1,5 m dispara estilhaços causando 3 (1d6) Perfurante."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garra de Gelo."
        },
        {
          "name": "Garra de Gelo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 13 (2d8 + 4) Cortante."
        },
        {
          "name": "Encerrar em Gelo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "4d6",
          "dmgType": "Frio",
          "save": "CON CD 14",
          "desc": "Acerto: 14 (4d6) Frio; TR CON CD 14 ou Contido em gelo (repete fim do próx. turno ou Petrificado até 1 h no calor ou sofrer 10+ dano de Fogo)."
        }
      ],
      "lore": "Bloco angular de gelo animado que guarda templos polares e coleciona inimigos congelados como estátuas."
    },
    {
      "id": "tob2_empusa",
      "source": "ToB2",
      "priority": 5,
      "name": "Empusa",
      "en": "Empusa",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "Metamorfo",
      "alignment": "Caótico e Mau",
      "cr": "5",
      "ac": 16,
      "hp": 102,
      "hpFormula": "12d8 + 48",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 13,
        "CON": 18,
        "INT": 10,
        "SAB": 14,
        "CAR": 19
      },
      "saves": {
        "SAB": 6,
        "CAR": 7
      },
      "skills": {
        "Enganação": 7,
        "Percepção": 5,
        "Furtividade": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Comum",
      "habitats": [
        "Planície",
        "Colina",
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Emboscadora",
          "desc": "Vantagem na 1ª rodada contra criaturas surpreendidas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras ou uma Garra e um Coice."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 14 (2d8 + 5) Cortante (mágica)."
        },
        {
          "name": "Coice",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Concussão",
          "save": "FOR CD 15",
          "desc": "Acerto: 12 (2d6 + 5) Concussão (mágico); TR FOR CD 15 ou empurrado 3 m e Caído."
        },
        {
          "name": "Metamorfo",
          "desc": "Polimorfa-se em besta Pequena ou Média de ND ≤5 mantendo um membro cor de cobre."
        }
      ],
      "bonusActions": [
        {
          "name": "Lutadora Ágil",
          "desc": "Realiza Correr ou Desengajar."
        }
      ],
      "lore": "Parente distante das lâmias dotada de garras e cascos de cobre mágico que se disfarça de cabra ou burro para devorar viajantes."
    },
    {
      "id": "tob2_dread_walker_excavator",
      "source": "ToB2",
      "priority": 5,
      "name": "Escavador Errante do Pavor",
      "en": "Dread Walker Excavator",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Neutro",
      "cr": "5",
      "ac": 16,
      "hp": 75,
      "hpFormula": "10d10 + 20",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "climb": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 19,
        "CON": 14,
        "INT": 14,
        "SAB": 16,
        "CAR": 12
      },
      "saves": {
        "DES": 7,
        "SAB": 6
      },
      "skills": {
        "Percepção": 6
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
        "Petrificado",
        "Cego",
        "Surdo"
      ],
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 18 m; Percepção passiva 16",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Subterrâneo",
        "Subaquático"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        },
        {
          "name": "Instabilidade Arcana",
          "desc": "Com metade dos PV ou menos, tocar/acertar corpo a corpo a 1,5 m causa 3 (1d6) Energia."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pata Frontal."
        },
        {
          "name": "Pata Frontal",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante."
        },
        {
          "name": "Feixe de Escavação",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "9/18 m",
          "dmg": "5d6",
          "dmgType": "Energia",
          "desc": "Acerto: 17 (5d6) Energia."
        }
      ],
      "lore": "Aranha metálica coberta de glifos remanescente de antigas guerras mágicas que escava e analisa ruínas com um feixe ocular."
    },
    {
      "id": "tob2_darakhul_spy",
      "source": "ToB2",
      "priority": 5,
      "name": "Espião Darakhul",
      "en": "Darakhul Spy",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 16,
      "hp": 91,
      "hpFormula": "14d8 + 28",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 18,
        "CON": 14,
        "INT": 14,
        "SAB": 12,
        "CAR": 14
      },
      "skills": {
        "Enganação": 5,
        "Percepção": 4,
        "Furtividade": 7,
        "Sobrevivência": 4
      },
      "resistances": [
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Darakhul",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Evasão / Ataque Furtivo (1/Turno) / Mestre do Disfarce",
          "desc": "Evasão em TR DES; +7 (2d6) dano furtivo; Vantagem em Enganação disfarçado (sem Fedor); Fedor a 1,5 m (TR CON CD 13); Desafio à Expulsão em 9 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida, uma Garra e uma Espada Curta."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "save": "CON CD 13",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante; humanoide faz TR CON CD 13 ou Febre Darakhul."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "save": "CON CD 13",
          "desc": "Acerto: 11 (2d6 + 4) Cortante; ser vivo faz TR CON CD 13 ou Paralisado 1 min (>2 rodadas: Febre Darakhul)."
        },
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 7 (1d6 + 4) Perfurante."
        },
        {
          "name": "Besta Leve",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "24/96 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 8 (1d8 + 4) Perfurante."
        }
      ],
      "lore": "Agente infiltrado dos exércitos carniçais que passa décadas disfarçado em cortes, tavernas e favelas da superfície."
    },
    {
      "id": "tob2_far_dorocha",
      "source": "ToB2",
      "priority": 5,
      "name": "Far Dorocha",
      "en": "Far Dorocha",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "5",
      "ac": 14,
      "hp": 82,
      "hpFormula": "15d8 + 15",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 18,
        "CON": 13,
        "INT": 14,
        "SAB": 10,
        "CAR": 18
      },
      "skills": {
        "Enganação": 7,
        "Percepção": 3,
        "Furtividade": 7
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Élfico, Silvestre, Umbral",
      "habitats": [
        "Floresta",
        "Urbano",
        "Planar (Agrestia das Fadas / Sombral)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Sob o Manto da Noite",
          "desc": "Em meia-luz ou escuridão, CA sobe para 18 e ganha Vantagem em todas as salvaguardas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Punhal."
        },
        {
          "name": "Punhal",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "4d6 Veneno",
          "save": "CON CD 15",
          "desc": "Acerto: 7 (1d6 + 4) Perfurante + 14 (4d6) Veneno; TR CON CD 15 ou Envenenado 1 min."
        },
        {
          "name": "Convite Sombrio",
          "save": "CAR CD 15",
          "desc": "Humanoide a 9 m: TR CAR CD 15 ou Enfeitiçado por 1 dia acreditando ter sido convidado pelo mestre feérico (máx. 1; imune 24h após passar)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 15, sem componentes materiais. À vontade: Disfarçar-se, Taumaturgia. 3/dia cada: Comando, Montaria Fantasmagórica. 1/dia cada: Compulsão, Escuridão."
        }
      ],
      "bonusActions": [
        {
          "name": "Viajante das Sombras (3/Dia)",
          "desc": "Em sombra/meia-luz/escuridão, teleporta até 9 m em fumaça negra."
        }
      ],
      "lore": "Mordomo sombrio das cortes feéricas conhecido nos contos populares como o homem escuro que rapta mortais em corcéis noturnos."
    },
    {
      "id": "tob2_fleshdreg",
      "source": "ToB2",
      "priority": 5,
      "name": "Fleshdreg",
      "en": "Fleshdreg",
      "size": "Enorme",
      "type": "Planta",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "5",
      "ac": 15,
      "hp": 115,
      "hpFormula": "10d12 + 50",
      "initBonus": -2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 6,
        "CON": 20,
        "INT": 13,
        "SAB": 16,
        "CAR": 7
      },
      "saves": {
        "CON": 8
      },
      "skills": {
        "Intuição": 6,
        "Natureza": 4
      },
      "resistances": [
        "Fogo"
      ],
      "immunities": [
        "Ácido"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Dialeto Obscuro, Silvestre",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Regeneração",
          "desc": "Recupera 5 PV no início do turno (desativado no turno após usar Regurgitar Entranhas)."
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
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "3d6+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 14 (3d6 + 4) Concussão."
        },
        {
          "name": "Pedregulho",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "18/54 m",
          "dmg": "3d10+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 20 (3d10 + 4) Concussão."
        },
        {
          "name": "Regurgitar Entranhas (Recarga 6)",
          "save": "DES CD 16",
          "dmg": "4d8",
          "dmgType": "Ácido",
          "desc": "Linha de 9 m × 1,5 m: TR DES CD 16 ou 18 (4d8) Ácido + 9 (2d8) Ácido no fim do próx. turno salvo ação para limpar (metade sem dano extra)."
        }
      ],
      "lore": "Árvore carnuda de aparência repulsiva que cospe polpa ácida, mas é na verdade um guia pantaneiro pacífico e hospitaleiro."
    },
    {
      "id": "tob2_ghul",
      "source": "ToB2",
      "priority": 5,
      "name": "Ghul",
      "en": "Ghul",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Qualquer Mau",
      "cr": "5",
      "ac": 15,
      "hp": 105,
      "hpFormula": "14d8 + 42",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 15,
        "CON": 16,
        "INT": 10,
        "SAB": 10,
        "CAR": 15
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Elétrico",
        "Necrótico"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Petrificado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Comum",
      "habitats": [
        "Deserto",
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Agonia Paralisante / Resistência à Expulsão",
          "desc": "Ao morrer explode em fumaça em 1,5 m (TR CON CD 13 ou Paralisado 1 turno); Vantagem contra expulsão."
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
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "save": "CON CD 13",
          "desc": "Acerto: 10 (2d6 + 3) Cortante; não-elfo/morto-vivo faz TR CON CD 13 ou Paralisado 1 min."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 13 (+5 ataque), sem componentes materiais. À vontade: Toque Necrótico, Raio de Fogo, Raio de Gelo, Toque Chocante. 3/dia cada: Névoa Obscurecente, Levitação, Passo Nebuloso, Despedaçar. 1/dia cada: Nuvem Fétida, Bola de Fogo, Forma Gasosa, Tempestade de Granizo."
        }
      ],
      "bonusActions": [
        {
          "name": "Imunidade Variável",
          "desc": "Converte uma de suas resistências de dano em imunidade até o início do próx. turno."
        }
      ],
      "lore": "Genasi ou elemental menor reanimado por mortos-vivos que empunha os quatro elementos e aspira erguer cortes reais de carniçais."
    },
    {
      "id": "tob2_snow_giant",
      "source": "ToB2",
      "priority": 5,
      "name": "Gigante da Neve",
      "en": "Snow Giant",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "",
      "alignment": "Neutro",
      "cr": "5",
      "ac": 11,
      "hp": 138,
      "hpFormula": "12d12 + 60",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 12,
        "CON": 20,
        "INT": 9,
        "SAB": 15,
        "CAR": 6
      },
      "saves": {
        "CON": 8,
        "SAB": 5
      },
      "skills": {
        "Atletismo": 7,
        "Furtividade": 4,
        "Sobrevivência": 5
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "immunities": [
        "Frio"
      ],
      "conditionImmunities": [
        "Agarrado",
        "Contido"
      ],
      "senses": "Percepção passiva 12",
      "languages": "Comum, Gigante",
      "habitats": [
        "Ártico",
        "Montanha"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Camuflagem e Regeneração na Neve",
          "desc": "Vantagem em Furtividade e regenera 5 PV/turno em terreno nevado."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Clava."
        },
        {
          "name": "Clava",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "3d4+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 11 (3d4 + 4) Concussão."
        },
        {
          "name": "Bola de Neve Gigante",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "18/72 m",
          "dmg": "3d6+4",
          "dmgType": "Concussão",
          "extraDmg": "1d8 Frio",
          "save": "DES CD 16",
          "desc": "Acerto: 14 (3d6 + 4) Concussão + 4 (1d8) Frio; TR DES CD 16 ou Cego até fim do próx. turno."
        }
      ],
      "lore": "Gigante brincalhão de corpo nevado que serve gigantes do gelo para sobreviver e regenera feridas aplicando neve."
    },
    {
      "id": "tob2_phase_giant",
      "source": "ToB2",
      "priority": 5,
      "name": "Gigante de Fase",
      "en": "Phase Giant",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "",
      "alignment": "Neutro",
      "cr": "5",
      "ac": 15,
      "hp": 136,
      "hpFormula": "13d12 + 52",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "climb": 6
      },
      "attrs": {
        "FOR": 21,
        "DES": 11,
        "CON": 18,
        "INT": 8,
        "SAB": 15,
        "CAR": 8
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Gigante, Subcomum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Punho Espinhoso (acertar ambos em Grande ou menor exige TR FOR CD 15 ou +7 [2d6] Perfurante empalado nos espinhos)."
        },
        {
          "name": "Punho Espinhoso",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d8+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 14 (2d8 + 5) Perfurante; Grande ou menor fica Agarrado (CD 16; 2 punhos)."
        },
        {
          "name": "Pedregulho",
          "atkType": "À Distância",
          "atkBonus": 8,
          "range": "18/72 m",
          "dmg": "3d10+5",
          "dmgType": "Concussão",
          "save": "FOR CD 15",
          "desc": "Acerto: 21 (3d10 + 5) Concussão; TR FOR CD 15 ou Caído."
        }
      ],
      "bonusActions": [
        {
          "name": "Salto Etéreo",
          "desc": "Alterna entre o Plano Material e o Plano Etéreo (encerra agarrões)."
        }
      ],
      "lore": "Gigante subterrâneo de carapaça quitinosa espinhosa que desliza para o Plano Etéreo para atravessar paredes de pedra."
    },
    /* === ENTREGA 20: Tome of Beasts 2 (Parte 4) === */
    {
      "id": "tob2_knight_ab_errant",
      "source": "ToB2",
      "priority": 5,
      "name": "Cavaleiro Aberrante",
      "en": "Knight Ab-Errant",
      "size": "Grande",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Qualquer Alinhamento",
      "cr": "5",
      "ac": 14,
      "hp": 93,
      "hpFormula": "11d10 + 33",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 12,
        "CON": 17,
        "INT": 10,
        "SAB": 11,
        "CAR": 13
      },
      "saves": {
        "FOR": 7,
        "DES": 4
      },
      "skills": {
        "Atletismo": 7,
        "Intimidação": 4
      },
      "vulnerabilities": [
        "Psíquico"
      ],
      "senses": "Percepção passiva 10",
      "languages": "Um idioma qualquer (geralmente Comum)",
      "habitats": [
        "Deserto",
        "Planície",
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Quanto Maiores / Maior a Queda / Imprudente",
          "desc": "+1 dado de dano 1x/turno contra Médios ou menores; crítico contra ele exige TR DES CD = dano ou Caído; pode atacar com Vantagem dando Vantagem contra si."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Malho Varredor e um de Punho."
        },
        {
          "name": "Malho Varredor",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "4d6+4",
          "dmgType": "Concussão",
          "save": "FOR CD 14",
          "desc": "Acerto: 18 (4d6 + 4) Concussão (+1 dado extra 1x/turno contra Médios ou menores); TR FOR CD 14 ou Caído."
        },
        {
          "name": "Punho",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d4+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 9 (2d4 + 4) Concussão."
        }
      ],
      "lore": "Paladino ou espadachim mutado por magia selvagem em um gigante musculoso coberto de runas errantes."
    },
    {
      "id": "tob2_death_shroud_golem",
      "source": "ToB2",
      "priority": 5,
      "name": "Golem de Mortalha",
      "en": "Death Shroud Golem",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "5",
      "ac": 12,
      "hp": 95,
      "hpFormula": "10d10 + 40",
      "initBonus": 2,
      "speed": {
        "walk": 3,
        "fly": 12
      },
      "attrs": {
        "FOR": 17,
        "DES": 15,
        "CON": 18,
        "INT": 3,
        "SAB": 10,
        "CAR": 1
      },
      "skills": {
        "Furtividade": 5
      },
      "resistances": [
        "Frio",
        "Necrótico",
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
        "Petrificado",
        "Caído"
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
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Forma de Tecido / Aparência Falsa",
          "desc": "Passa por aberturas de criatura Miúda sem se espremer; imóvel parece manto ou mortalha comum."
        }
      ],
      "actions": [
        {
          "name": "Pancada Sufocante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "desc": "Alvo Médio ou menor: 10 (2d6 + 3) Concussão, Agarrado (CD 15), Contido, Cego, sem respirar e acertos automáticos da Pancada (máx. 1)."
        },
        {
          "name": "Direcionar Vítima",
          "desc": "Força a criatura agarrada a mover seu deslocamento e fazer um ataque corpo a corpo (ou desarmado) usando a Reação dela contra alvo escolhido pelo golem."
        }
      ],
      "lore": "Mortalha fúnebre usada animada por necromantes para guardar tumbas ou servir de manto vivo que sufoca e manipula vítimas como marionetes."
    },
    {
      "id": "tob2_kamaitachi",
      "source": "ToB2",
      "priority": 5,
      "name": "Kamaitachi",
      "en": "Kamaitachi",
      "size": "Pequeno",
      "type": "Monstruosidade",
      "tag": "Metamorfo",
      "alignment": "Caótico e Neutro",
      "cr": "5",
      "ac": 14,
      "hp": 84,
      "hpFormula": "13d6 + 39",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "climb": 4.5
      },
      "attrs": {
        "FOR": 12,
        "DES": 19,
        "CON": 16,
        "INT": 9,
        "SAB": 12,
        "CAR": 13
      },
      "skills": {
        "Acrobacia": 6,
        "Intimidação": 3,
        "Furtividade": 6
      },
      "resistances": [
        "Frio"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Entende Comum e Silvestre, mas não fala",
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
          "name": "Redemoinho Disfarçado",
          "desc": "Em redemoinho parece neve soprando (Investigação CD 15) até atacar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pata-Foice."
        },
        {
          "name": "Pata-Foice (Forma Real)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "4d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 18 (4d6 + 4) Cortante."
        },
        {
          "name": "Assalto Invernal (Redemoinho)",
          "save": "DES CD 15",
          "dmg": "2d8",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Frio",
          "desc": "Alvos no seu espaço: TR DES CD 15 ou 9 (2d8) Cortante + 9 (2d8) Frio e Cego até fim do próx. turno (metade sem cegar)."
        },
        {
          "name": "Metamorfo",
          "desc": "Vira redemoinho de neve (voo 12 m, Sobrevoo, Forma de Ar, res. física não mágica, imune Agarrado/Petrificado/Caído/Contido; volta como Ação Bônus)."
        }
      ],
      "bonusActions": [
        {
          "name": "Neve Ocultadora (Forma Real)",
          "desc": "Em terreno nevado, impõe Desvantagem a ataques contra si."
        }
      ],
      "lore": "Doninha ártica de patas em forma de foice óssea que se transforma em redemoinho gélido para fatiar invasores de florestas nevadas."
    },
    {
      "id": "tob2_jack_of_strings",
      "source": "ToB2",
      "priority": 5,
      "name": "Valete das Cordas",
      "en": "Jack of Strings",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "5",
      "ac": 14,
      "hp": 90,
      "hpFormula": "12d8 + 36",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 19,
        "CON": 17,
        "INT": 15,
        "SAB": 14,
        "CAR": 20
      },
      "saves": {
        "DES": 7
      },
      "skills": {
        "Acrobacia": 10,
        "Atuação": 8,
        "Prestidigitação": 7
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos (exceto ferro frio)"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Silvestre, Umbral",
      "habitats": [
        "Urbano",
        "Planar (Sombral)"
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
          "desc": "Faz dois ataques de Tapa Zombeteiro."
        },
        {
          "name": "Tapa Zombeteiro",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "extraDmg": "1d6 Psíquico",
          "desc": "Acerto: 10 (2d6 + 3) Concussão mais 3 (1d6) Psíquico."
        },
        {
          "name": "Animar Fantoche",
          "desc": "Anima até 3 bonecos de madeira a 18 m (estatísticas de objeto Pequeno de Animar Objetos; máx. 5 ativos)."
        },
        {
          "name": "Vínculo de Marionete",
          "save": "SAB CD 15",
          "desc": "Humanoide ou besta a 18 m: TR SAB CD 15 ou ligado à marionete (Valete usa Reação no início do turno do alvo para controlar ações físicas dele com Desv.; morrer ligado transforma o cadáver em fantoche de madeira)."
        }
      ],
      "lore": "Artista e carrasco das cortes feéricas sombrias que transfere os olhos de suas vítimas para marionetes e transforma corpos em bonecos."
    },
    /* === ENTREGA 21: Tome of Beasts 2 (Parte 6) === */
    {
      "id": "tob2_shimmer_seal",
      "source": "ToB2",
      "priority": 5,
      "name": "Foca Cintilante",
      "en": "Shimmer Seal",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "5",
      "ac": 12,
      "hp": 105,
      "hpFormula": "14d8 + 42",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "swim": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 17,
        "INT": 5,
        "SAB": 12,
        "CAR": 9
      },
      "saves": {
        "SAB": 4,
        "CAR": 2
      },
      "skills": {
        "Acrobacia": 8,
        "Atuação": 5,
        "Furtividade": 5
      },
      "resistances": [
        "Frio"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Ártico",
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Invisibilidade Limitada / Nadadeiras Firmes",
          "desc": "Invisível sobre gelo ou submersa (Vantagem em Furtividade no resto; focas e aliados escolhidos a veem); escala/ignora terreno difícil de gelo e neve."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Presa."
        },
        {
          "name": "Presa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "3d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 14 (3d6 + 4) Cortante."
        }
      ],
      "bonusActions": [
        {
          "name": "Propulsão Subaquática",
          "desc": "Submersa, realiza a ação Correr."
        }
      ],
      "lore": "Foca quase transparente nascida de espíritos protetores da fauna ártica que reencarna em outra foca do bando se cair defendendo-o."
    },
    {
      "id": "tob2_quoreq",
      "source": "ToB2",
      "priority": 5,
      "name": "Quoreq",
      "en": "Quoreq",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "5",
      "ac": 15,
      "hp": 93,
      "hpFormula": "11d8 + 44",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 17,
        "DES": 13,
        "CON": 18,
        "INT": 11,
        "SAB": 14,
        "CAR": 8
      },
      "saves": {
        "CON": 7
      },
      "skills": {
        "Percepção": 5
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Amedrontado",
        "Envenenado",
        "Atordoado"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 15",
      "languages": "Entende Comum (não fala), Telepatia 18 m",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Regeneração / Aparência Perturbadora / Mandíbulas Espiraladas",
          "desc": "Regenera 10 PV/turno (Ácido ou Fogo interrompe); iniciar turno a 9 m exige TR SAB CD 14 ou Amedrontado 1 min; sofrer 10+ Perf./Cort. (ou gastar Ação Bônus e 5 PV) abre mandíbulas dando Mordida como Ação Bônus por 1 min."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Garra."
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
          "name": "Mordida (Requer Mandíbulas Espiraladas)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 12 (2d8 + 3) Perfurante (crítico rola dados 3x em vez de 2x)."
        }
      ],
      "lore": "Pesadelo urbano sem rosto nascido da miséria humana que rasga a própria pele para revelar mandíbulas ocultas enquanto pergunta telepaticamente como é sentir dor."
    },
    {
      "id": "tob2_sasquatch",
      "source": "ToB2",
      "priority": 5,
      "name": "Sasquatch",
      "en": "Sasquatch",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "5",
      "ac": 14,
      "hp": 119,
      "hpFormula": "14d10 + 42",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "climb": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 16,
        "INT": 4,
        "SAB": 12,
        "CAR": 7
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 8
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Audição e Olfato Aguçados",
          "desc": "Vantagem em testes de Percepção que dependam da audição ou olfato."
        },
        {
          "name": "Camuflagem Vegetal / Implacável / Imprudente",
          "desc": "Vantagem em Furtividade em folhagens; 1/descanso reduz queda a 0 PV por ≤25 dano para 1 PV; pode atacar com Vantagem dando Vantagem contra si."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e dois Punhos."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 7 (1d6 + 4) Perfurante."
        },
        {
          "name": "Punho",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 11 (2d6 + 4) Concussão."
        },
        {
          "name": "Pedra",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "6/18 m",
          "dmg": "2d10+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 15 (2d10 + 4) Concussão."
        },
        {
          "name": "Fúria Desvanecente (Recarga 5–6)",
          "save": "DES CD 14",
          "dmg": "4d6",
          "dmgType": "Trovão",
          "desc": "Raio 6 m: TR DES CD 14 ou 14 (4d6) Trovão (metade em sucesso); move metade do desl. sem oportunidades e pode Esconder-se como Ação Bônus."
        }
      ],
      "lore": "Primata florestal noturno e esquivo acalmado por canções de ninar, mas feroz quando encurralado."
    },
    {
      "id": "tob2_somberweave",
      "source": "ToB2",
      "priority": 5,
      "name": "Teia-Sombria",
      "en": "Somberweave",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 14,
      "hp": 78,
      "hpFormula": "12d8 + 24",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 19,
        "CON": 14,
        "INT": 10,
        "SAB": 13,
        "CAR": 16
      },
      "skills": {
        "Furtividade": 7
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 36 m; Percepção passiva 14",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Planar (Sombral)",
        "Floresta",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        },
        {
          "name": "Teias Sombrias / Visão Sombria / Sentido e Caminhar na Teia",
          "desc": "Vê 18 m entre Material e Sombral; quem toca sua teia tem meia cobertura e imunidade a viagem planar externa; ignora restrições e sente tudo na teia."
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
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "4d6 Veneno",
          "save": "CON CD 15",
          "desc": "Acerto: 8 (1d8 + 4) Perfurante + 14 (4d6) Veneno (TR CON CD 15 metade)."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d4+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 9 (2d4 + 4) Cortante."
        },
        {
          "name": "Teia (Recarga 5–6)",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "9/18 m",
          "desc": "Acerto: Contido (FOR CD 15 ou destruir [CA 10, 10 PV, vuln. Radiante, imune Conc./Perf./Ven./Psíq.])."
        },
        {
          "name": "Salto Sombrio",
          "save": "CAR CD 14",
          "desc": "Toca criatura contida na teia transportando a si e ao alvo entre Material e Sombral junto à teia (alvo involuntário: TR CAR CD 14 resiste)."
        }
      ],
      "lore": "Feérico aracnídeo de seis braços cujas teias de pura escuridão ancoram-se simultaneamente no Plano Material e no Sombral."
    },
    {
      "id": "tob2_scarlet_ibis",
      "source": "ToB2",
      "priority": 5,
      "name": "Íbis Escarlate",
      "en": "Scarlet Ibis",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro",
      "cr": "5",
      "ac": 14,
      "hp": 135,
      "hpFormula": "18d8 + 54",
      "initBonus": 2,
      "speed": {
        "walk": 6,
        "fly": 12
      },
      "attrs": {
        "FOR": 13,
        "DES": 14,
        "CON": 16,
        "INT": 11,
        "SAB": 15,
        "CAR": 18
      },
      "saves": {
        "SAB": 5
      },
      "skills": {
        "Arcanismo": 3,
        "Intuição": 8
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Maldição da Morte",
          "desc": "Ao morrer, suas maldições tornam-se permanentes e o matador faz TR CAR CD 14 ou sofre TODAS as 4 opções de maldição (Remover Maldição exige TR CAR CD 14 do conjurador ou transfere as maldições)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Bico e dois de Garras."
        },
        {
          "name": "Bico",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d8+2",
          "dmgType": "Perfurante",
          "save": "CAR CD 14",
          "desc": "Acerto: 11 (2d8 + 2) Perfurante; TR CAR CD 14 ou amaldiçoado 24 h (Desv. testes, ataques ou TR, ou inimigos ganham Vantagem contra ele)."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 9 (2d6 + 2) Cortante."
        }
      ],
      "lore": "Ave pantaneira inteligente aliada das harpias-garça que anuncia infortúnios em sonhos e amaldiçoa severamente quem a mata."
    },
    /* === ENTREGA 22: Tome of Beasts 2 (Parte 5) === */
    {
      "id": "tob2_lymarien_swarm",
      "source": "ToB2",
      "priority": 5,
      "name": "Enxame de Lymariens",
      "en": "Lymarien Swarm",
      "size": "Grande",
      "type": "Feérico",
      "tag": "Enxame de Feéricos Miúdos",
      "alignment": "Neutro e Bom",
      "cr": "5",
      "ac": 14,
      "hp": 90,
      "hpFormula": "12d10 + 24",
      "initBonus": 4,
      "speed": {
        "walk": 1.5,
        "fly": 15
      },
      "attrs": {
        "FOR": 8,
        "DES": 19,
        "CON": 14,
        "INT": 7,
        "SAB": 13,
        "CAR": 15
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 7
      },
      "resistances": [
        "Concussão",
        "Perfurante",
        "Cortante"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado",
        "Agarrado",
        "Paralisado",
        "Petrificado",
        "Caído",
        "Contido",
        "Atordoado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Silvestre",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Enxame / Beleza Distratora / Falar com Feras",
          "desc": "Iniciar turno no espaço exige TR SAB CD 15 ou Desv. em Percepção e ataques contra o enxame até próx. turno; comunica-se com bestas."
        }
      ],
      "actions": [
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "0 m",
          "dmg": "6d6",
          "dmgType": "Cortante",
          "desc": "Alvo no enxame: 21 (6d6) Cortante (ou 10 [3d6] com ≤metade dos PV)."
        },
        {
          "name": "Voo das Fadas (Recarga 4–6)",
          "save": "DES CD 15",
          "desc": "Grande ou menor no espaço: TR DES CD 15 ou erguido até 15 m no ar e solto ao final do turno sofrendo dano de queda."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 13, sem componentes materiais. À vontade: Luzes Dançantes, Ilusão Menor. 3/dia cada: Padrão Hipnótico, Sono (9d8 PV)."
        }
      ],
      "lore": "Bando colorido de lymariens reunido para afugentar ameaças maiores erguendo-as aos céus ou adormecendo-as."
    },
    {
      "id": "tob2_wereowl",
      "source": "ToB2",
      "priority": 5,
      "name": "Homem-Coruja",
      "en": "Wereowl",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Elfo, Metamorfo",
      "alignment": "Leal e Mau",
      "cr": "5",
      "ac": 13,
      "hp": 117,
      "hpFormula": "18d8 + 36",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 15,
        "DES": 16,
        "CON": 15,
        "INT": 10,
        "SAB": 13,
        "CAR": 11
      },
      "skills": {
        "Percepção": 7,
        "Furtividade": 6
      },
      "immunities": [
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 17",
      "languages": "Comum (não em coruja), Coruja Gigante (não em humanoide)",
      "habitats": [
        "Floresta",
        "Montanha",
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Sobrevoo / Voo Silencioso / Audição e Visão Aguçadas",
          "desc": "Não provoca oportunidades ao voar; Vantagem em Furtividade voando (híbrido/coruja) e em Percepção visual/auditiva."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Coruja: 2 Garras. Humanoide: 3 Espadas Curtas ou Arcos Curtos. Híbrido: qualquer opção."
        },
        {
          "name": "Espada Curta (Humanoide ou Híbrido)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante."
        },
        {
          "name": "Arco Curto (Humanoide ou Híbrido)",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "24/96 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante."
        },
        {
          "name": "Garra (Híbrido ou Coruja)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Cortante",
          "save": "CON CD 13",
          "desc": "Acerto: 9 (2d6 + 2) Cortante; humanoide faz TR CON CD 13 ou contrai licantropia de homem-coruja."
        },
        {
          "name": "Metamorfo",
          "desc": "Alterna entre humanoide (9 m), híbrido (voo 9 m) e coruja gigante (voo 18 m)."
        }
      ],
      "lore": "Licantropo geralmente élfico silencioso e noturno que caça roedores, homens-rato e povo-rato com obsessão."
    },
    {
      "id": "tob2_wereshark",
      "source": "ToB2",
      "priority": 5,
      "name": "Homem-Tubarão",
      "en": "Wereshark",
      "size": "Grande",
      "type": "Humanoide",
      "tag": "Humano, Metamorfo",
      "alignment": "Caótico e Mau",
      "cr": "5",
      "ac": 12,
      "hp": 90,
      "hpFormula": "12d8 + 36",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "swim": 15
      },
      "attrs": {
        "FOR": 19,
        "DES": 13,
        "CON": 17,
        "INT": 11,
        "SAB": 12,
        "CAR": 8
      },
      "skills": {
        "Percepção": 4
      },
      "immunities": [
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "senses": "Percepção às Cegas 9 m (tubarão/híbrido); Percepção passiva 14",
      "languages": "Comum (não em tubarão)",
      "habitats": [
        "Costa",
        "Subaquático",
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Frenesi de Sangue / Respiração Aquática",
          "desc": "Vantagem corpo a corpo contra feridos; respira água em tubarão/híbrido (híbrido prende fôlego 1 h fora d'água)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Humanoide ou Híbrido: faz três ataques de Tridente."
        },
        {
          "name": "Mordida (Tubarão ou Híbrido)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d10+4",
          "dmgType": "Perfurante",
          "save": "CON CD 14",
          "desc": "Acerto: 15 (2d10 + 4) Perfurante; humanoide faz TR CON CD 14 ou contrai licantropia de homem-tubarão."
        },
        {
          "name": "Tridente (Humanoide ou Híbrido)",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 7 (1d6 + 4) ou 8 (1d8 + 4) Perfurante."
        },
        {
          "name": "Metamorfo",
          "desc": "Alterna entre humano (CA 11, 9 m), híbrido Grande (CA 12, natação 15 m, prende fôlego 1 h) e tubarão caçador Grande (CA 12, só natação 15 m)."
        }
      ],
      "lore": "Licantropo marinho solitário e voraz que persegue por meses qualquer presa que ouse escapar de suas mandíbulas."
    },
    {
      "id": "tob2_eldritch_ooze",
      "source": "ToB2",
      "priority": 5,
      "name": "Limo Místico",
      "en": "Eldritch Ooze",
      "size": "Grande",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "5",
      "ac": 8,
      "hp": 153,
      "hpFormula": "18d10 + 54",
      "initBonus": -2,
      "speed": {
        "walk": 3,
        "climb": 3
      },
      "attrs": {
        "FOR": 16,
        "DES": 6,
        "CON": 16,
        "INT": 1,
        "SAB": 6,
        "CAR": 6
      },
      "immunities": [
        "Ácido",
        "Frio",
        "Elétrico",
        "Cortante"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Exaustão",
        "Amedrontado",
        "Caído"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        },
        {
          "name": "Amorfo / Forma Enlouquecedora",
          "desc": "Passa por 2,5 cm; criatura (INT ≥3) iniciando turno a 9 m vendo-o faz TR SAB CD 14 ou 7 (2d6) Psíquico e Incapacitada até fim do turno (pode desviar o olhar)."
        }
      ],
      "actions": [
        {
          "name": "Pseudópode do Vazio",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Concussão",
          "extraDmg": "3d6 Psíquico",
          "save": "SAB CD 14",
          "desc": "Acerto: 6 (1d6 + 3) Concussão + 10 (3d6) Psíquico; TR SAB CD 14 ou -1d4 INT até descanso curto/longo (0 INT mata)."
        }
      ],
      "reactions": [
        {
          "name": "Dividir",
          "desc": "Ao sofrer dano Elétrico ou Cortante com ≥10 PV (Médio+), divide-se em 2 limos 1 tamanho menor com metade dos PV cada."
        }
      ],
      "lore": "Pudim negro corrompido pelo Vazio atraído por manicômios cuja forma incompreensível incapacita quem o encara."
    },
    {
      "id": "tob2_lunarian",
      "source": "ToB2",
      "priority": 5,
      "name": "Lunariano",
      "en": "Lunarian",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "5",
      "ac": 16,
      "hp": 97,
      "hpFormula": "15d8 + 30",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "climb": 4.5,
        "fly": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 15,
        "CON": 14,
        "INT": 13,
        "SAB": 12,
        "CAR": 15
      },
      "skills": {
        "Acrobacia": 5,
        "História": 4,
        "Furtividade": 5,
        "Sobrevivência": 4
      },
      "resistances": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Envenenado",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Celestial, Comum, Silvestre",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Maldição Maior da Superfície / Descendente da Lua",
          "desc": "Sofre 9 (2d8) Radiante/turno sob luz solar ou lunar direta (0 PV vira poeira lunar); luz mágica criada por ele não se apaga."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Alabarda."
        },
        {
          "name": "Alabarda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "1d10+4",
          "dmgType": "Cortante",
          "extraDmg": "1d8 Radiante",
          "desc": "Acerto: 9 (1d10 + 4) Cortante + 4 (1d8) Radiante (mágica; alvo emite meia-luz 3 m por 1 h)."
        }
      ],
      "bonusActions": [
        {
          "name": "Convocar Feixe Sombrio (Recarga 6)",
          "save": "CON CD 13",
          "dmg": "2d10",
          "dmgType": "Necrótico",
          "desc": "Cilindro 3 m raio × 12 m altura a 18 m por 1 min (move 6 m/turno): entrar/iniciar turno exige TR CON CD 13 ou 11 (2d10) Necrótico e Maldição Menor (Desv. ataques/Percepção sob sol ou luar até descanso longo na escuridão)."
        }
      ],
      "lore": "Feérico-mariposa exilado da lua para o Subterrâneo que resgata exploradores em troca de relíquias da superfície mas queima sob luz solar ou lunar."
    },
    {
      "id": "tob2_moderate_malleable",
      "source": "ToB2",
      "priority": 5,
      "name": "Maleável Moderado",
      "en": "Moderate Malleable",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "5",
      "ac": 12,
      "hp": 136,
      "hpFormula": "16d10 + 48",
      "initBonus": -1,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 8,
        "CON": 16,
        "INT": 17,
        "SAB": 15,
        "CAR": 10
      },
      "saves": {
        "INT": 6,
        "SAB": 5,
        "CAR": 3
      },
      "immunities": [
        "Psíquico"
      ],
      "conditionImmunities": [
        "Cego",
        "Caído"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 12",
      "languages": "Todos, Telepatia 18 m",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        },
        {
          "name": "Amorfo / Mutabilidade Controlada / Absorção Psíquica",
          "desc": "Passa por 2,5 cm; metamorfose dura 1 turno; dano Psíquico o cura igualmente."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Gavinha de Carne."
        },
        {
          "name": "Gavinha de Carne",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "3d6+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 14 (3d6 + 4) Concussão; Grande ou menor fica Agarrado (CD 14)."
        },
        {
          "name": "Dreno Psíquico",
          "save": "INT CD 14",
          "dmg": "5d8",
          "dmgType": "Psíquico",
          "desc": "Alvo agarrado: TR INT CD 14 ou 22 (5d8) Psíquico (metade em sucesso) reduzindo PV máx. igualmente (0 PV máx. vira Maleável Menor)."
        },
        {
          "name": "Unir / Separar Maleáveis",
          "desc": "2/4 Moderados formam 1 Maior/Maciço; ou divide-se em 4 Menores (1/4 PV cada)."
        }
      ],
      "bonusActions": [
        {
          "name": "Absorver Maleável",
          "desc": "Absorve 1 Maleável Menor a 1,5 m recuperando os PV dele."
        }
      ],
      "reactions": [
        {
          "name": "Separação Súbita",
          "desc": "Ao sofrer 10+ dano em 1 ataque, divide-se em 4 Menores repartindo o dano igualmente."
        }
      ],
      "lore": "Fusão de quatro maleáveis menores que absorve semelhantes feridos e se estilhaça ao sofrer golpes pesados."
    },
    {
      "id": "tob2_manggus",
      "source": "ToB2",
      "priority": 5,
      "name": "Manggus",
      "en": "Manggus",
      "size": "Grande",
      "type": "Gigante",
      "tag": "Metamorfo",
      "alignment": "Caótico e Mau",
      "cr": "5",
      "ac": 14,
      "hp": 127,
      "hpFormula": "15d10 + 45",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 16,
        "INT": 8,
        "SAB": 7,
        "CAR": 9
      },
      "saves": {
        "CON": 6
      },
      "skills": {
        "Intimidação": 5
      },
      "conditionImmunities": [
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 8",
      "languages": "Comum, Gigante",
      "habitats": [
        "Floresta",
        "Pântano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Três Cabeças (Hidra)",
          "desc": "15+ dano em 1 turno mata 1 cabeça (todas mortas revertem a gigante até descanso longo); fim do turno brota 2/morta (+5 PV cada) salvo dano de Fogo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Gigante: 2 Machados Grandes. Hidra: 1 Mordida por cabeça (começa com 3)."
        },
        {
          "name": "Machado Grande (Gigante)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d12+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 17 (2d12 + 4) Cortante."
        },
        {
          "name": "Mordida (Hidra)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "1d10+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 9 (1d10 + 4) Perfurante."
        },
        {
          "name": "Metamorfo",
          "save": "SAB CD 15",
          "desc": "Rasga o próprio corpo virando hidra Grande de 3 cabeças: raio 9 m faz TR SAB CD 15 ou Amedrontado 1 turno (falha por 5+: Paralisado 1 turno; imune 24h após passar)."
        }
      ],
      "lore": "Brutamontes metamorfo que usurpa lideranças de tribos de ogros e trolls rasgando o peito em forma de hidra regenerativa."
    },
    {
      "id": "tob2_ophidiotaur",
      "source": "ToB2",
      "priority": 5,
      "name": "Ofidiotauro",
      "en": "Ophidiotaur",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "5",
      "ac": 16,
      "hp": 95,
      "hpFormula": "10d10 + 40",
      "initBonus": 1,
      "speed": {
        "walk": 15,
        "swim": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 13,
        "CON": 18,
        "INT": 8,
        "SAB": 16,
        "CAR": 14
      },
      "saves": {
        "SAB": 5
      },
      "skills": {
        "Atletismo": 7,
        "Percepção": 6,
        "Furtividade": 7
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 27 m; Percepção passiva 16",
      "languages": "Comum, Dracônico, Dialeto do Vazio",
      "habitats": [
        "Deserto",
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
          "name": "Investida",
          "desc": "Mover 9 m+ antes da Glaive causa +5 (1d10) Cortante."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e uma Glaive Envenenada."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Veneno",
          "save": "CON CD 14",
          "desc": "Acerto: 8 (1d6 + 4) Perfurante + 3 (1d6) Veneno; TR CON CD 14 ou Envenenado 1 min."
        },
        {
          "name": "Glaive Envenenada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d10+4",
          "dmgType": "Cortante",
          "extraDmg": "1d6 Veneno",
          "desc": "Acerto: 15 (2d10 + 4) Cortante + 3 (1d6) Veneno (+5 [1d10] Cortante após Investida de 9 m+)."
        },
        {
          "name": "Chamar Serpentes (1/Dia)",
          "desc": "Convoca 1d6 Cobras Venenosas ou Cobras Voadoras aliadas por 1 h."
        }
      ],
      "lore": "Centauro deformado em híbrido de naja usado como tropa de choque e montaria por nagas e povo-serpente."
    },
    {
      "id": "tob2_one_horned_ogre",
      "source": "ToB2",
      "priority": 5,
      "name": "Ogro de Um Chifre",
      "en": "One-Horned Ogre",
      "size": "Grande",
      "type": "Gigante",
      "tag": "",
      "alignment": "Qualquer Mau",
      "cr": "5",
      "ac": 14,
      "hp": 93,
      "hpFormula": "11d10 + 33",
      "initBonus": 0,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 21,
        "DES": 10,
        "CON": 17,
        "INT": 8,
        "SAB": 10,
        "CAR": 18
      },
      "skills": {
        "Intimidação": 7
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Comum, Gigante",
      "habitats": [
        "Colina",
        "Montanha",
        "Deserto"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Chifre Mágico / Armas Impiedosas",
          "desc": "Sem o chifre perde Rajada, Conjuração Inata e CAR cai a 8; +1d6 Psíquico com armas contra Cegos/Enfeitiçados/Amedrontados."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Rajada do Chifre Corruptor e faz uma Espada Grande."
        },
        {
          "name": "Espada Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "4d6+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 19 (4d6 + 5) Cortante (+1d6 Psíquico contra Cegos, Enfeitiçados ou Amedrontados)."
        },
        {
          "name": "Azagaia",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 8,
          "reach": "1,5 m",
          "range": "9/36 m",
          "dmg": "2d6+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 12 (2d6 + 5) Perfurante."
        },
        {
          "name": "Rajada do Chifre Corruptor",
          "save": "SAB CD 15",
          "dmg": "3d6",
          "dmgType": "Psíquico",
          "desc": "Alvo a 9 m: TR SAB CD 15 ou 10 (3d6) Psíquico + condição 1 min pela cor do chifre: Cego (negro/demônio), Enfeitiçado (carmesim/diabo) ou Amedrontado (branco/neutro) (metade sem condição)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 15, sem componentes materiais. 2/dia cada: Escuridão, Passo Nebuloso, Sugestão. 1/dia: Medo."
        }
      ],
      "lore": "Soberano ogro abençoado por um pacto corruptor cuja autoridade tribal desaparece instantaneamente se o chifre frontal for arrancado."
    },
    {
      "id": "tob2_moonkite",
      "source": "ToB2",
      "priority": 5,
      "name": "Pipa-da-Lua",
      "en": "Moonkite",
      "size": "Grande",
      "type": "Celestial",
      "tag": "",
      "alignment": "Leal e Bom",
      "cr": "5",
      "ac": 15,
      "hp": 93,
      "hpFormula": "11d10 + 33",
      "initBonus": 4,
      "speed": {
        "walk": 0,
        "fly": 36
      },
      "attrs": {
        "FOR": 15,
        "DES": 18,
        "CON": 16,
        "INT": 14,
        "SAB": 16,
        "CAR": 19
      },
      "saves": {
        "SAB": 6,
        "CAR": 7
      },
      "skills": {
        "Intuição": 6,
        "Percepção": 6,
        "Religião": 5
      },
      "resistances": [
        "Fogo",
        "Radiante",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Cego",
        "Exaustão",
        "Amedrontado",
        "Envenenado",
        "Caído"
      ],
      "senses": "Percepção às Cegas 36 m (cego além disso); Percepção passiva 16",
      "languages": "Celestial, Telepatia 36 m",
      "habitats": [
        "Planar (Planos Superiores)"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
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
          "name": "Liberdade Celestial / Sobrevoo",
          "desc": "Ignora terreno difícil/restrições de desl. (compartilhável com cavaleiro), Vantagem contra banimento e não provoca oportunidades ao voar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz quatro Golpes de Asa ou duas Flechas Radiantes."
        },
        {
          "name": "Golpe de Asa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 8 (1d8 + 4) Concussão (mágico/prata; crítico força TR CON CD 15 ou Cego 1 min)."
        },
        {
          "name": "Flecha Radiante",
          "atkType": "Mágico à Distância",
          "atkBonus": 7,
          "range": "45 m",
          "dmg": "4d6",
          "dmgType": "Radiante",
          "desc": "Acerto: 14 (4d6) Radiante."
        },
        {
          "name": "Viajante Planar",
          "desc": "Como Viagem Planar apenas para si e um cavaleiro voluntário."
        }
      ],
      "lore": "Esfera celestial circundada por seis pares de asas de falcão prateadas que serve de montaria sagrada a generais angélicos e heróis justos."
    },
    /* === ENTREGA 23: Tome of Beasts 2 (Parte 7 + Apêndice) === */
    {
      "id": "tob2_giant_frilled_lizard",
      "source": "ToB2",
      "priority": 5,
      "name": "Lagarto-de-Gola Gigante",
      "en": "Giant Frilled Lizard",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "5",
      "ac": 16,
      "hp": 105,
      "hpFormula": "14d10 + 28",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 18,
        "CON": 15,
        "INT": 2,
        "SAB": 12,
        "CAR": 10
      },
      "skills": {
        "Atletismo": 8,
        "Percepção": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Investida Intimidadora",
          "desc": "Ao investir corre 15 m na rodada e o alvo faz TR CAR CD 13 ou Amedrontado por 1d6 rodadas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e uma Cauda."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "4d4 Veneno",
          "desc": "Acerto: 11 (2d6 + 4) Perfurante mais 10 (4d4) Veneno."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "1d8+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 8 (1d8 + 4) Concussão."
        }
      ],
      "lore": "Réptil agressivo de climas quentes que corre em duas patas abrindo a gola dentada para aterrorizar invasores."
    },
    {
      "id": "tob2_windy_wailer",
      "source": "ToB2",
      "priority": 5,
      "name": "Lamentador dos Ventos",
      "en": "Windy Wailer",
      "size": "Grande",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 14,
      "hp": 75,
      "hpFormula": "10d10 + 20",
      "initBonus": 4,
      "speed": {
        "walk": 0,
        "fly": 18
      },
      "attrs": {
        "FOR": 10,
        "DES": 18,
        "CON": 15,
        "INT": 11,
        "SAB": 14,
        "CAR": 16
      },
      "saves": {
        "DES": 7
      },
      "skills": {
        "Percepção": 5
      },
      "resistances": [
        "Ácido",
        "Fogo",
        "Elétrico",
        "Trovão",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Frio",
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Amedrontado",
        "Agarrado",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído",
        "Contido"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Comum",
      "habitats": [
        "Costa"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil; sofre 5 (1d10) Energia se terminar turno em objeto."
        },
        {
          "name": "Luz Fantasmagórica",
          "desc": "Iniciar turno a 9 m vendo-o exige TR SAB CD 15 ou Incapacitado com desl. 0 (pode desviar o olhar)."
        }
      ],
      "actions": [
        {
          "name": "Toque Gelado",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Necrótico",
          "extraDmg": "1d6 Frio",
          "desc": "Acerto: 8 (1d8 + 4) Necrótico mais 3 (1d6) Frio."
        },
        {
          "name": "Rajada de Vento",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "36 m",
          "dmg": "4d6",
          "dmgType": "Frio",
          "save": "FOR CD 15",
          "desc": "Acerto: 14 (4d6) Frio; TR FOR CD 15 ou empurrado 3 m e Caído."
        },
        {
          "name": "Vendaval Aterrorizante (Recarga 5–6)",
          "save": "DES CD 15",
          "dmg": "4d6",
          "dmgType": "Frio",
          "desc": "Cone de 9 m: TR DES CD 15 ou 14 (4d6) Frio e Amedrontado 1 min (metade sem amedrontar; cair a 0 PV deixa mecha permanente de cabelo branco)."
        }
      ],
      "lore": "Cometa espectral nascido de marinheiros mortos violentamente à vista da costa que hipnotiza tripulações e vira navios em tempestades."
    },
    {
      "id": "tob2_voidpool",
      "source": "ToB2",
      "priority": 5,
      "name": "Poça do Vazio",
      "en": "Voidpool",
      "size": "Grande",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "5",
      "ac": 8,
      "hp": 112,
      "hpFormula": "15d10 + 30",
      "initBonus": -2,
      "speed": {
        "walk": 4.5,
        "climb": 4.5
      },
      "attrs": {
        "FOR": 15,
        "DES": 6,
        "CON": 14,
        "INT": 2,
        "SAB": 6,
        "CAR": 1
      },
      "vulnerabilities": [
        "Radiante"
      ],
      "immunities": [
        "Energia",
        "Necrótico"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Exaustão",
        "Amedrontado",
        "Caído"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Planar (Plano Astral)",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        },
        {
          "name": "Amorfo / Agarrador / Portal Planar",
          "desc": "Passa por 2,5 cm; Vantagem contra agarrados; iniciar turno agarrado exige TR FOR CD 13 (sucesso: 7 [2d6] Energia sem puxar; 3 falhas: banido ao Vazio como Viagem Planar)."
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
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Necrótico",
          "desc": "Acerto: 5 (1d6 + 2) Concussão + 7 (2d6) Necrótico; Médio/menor fica Agarrado (CD 13) e Contido (máx. 2)."
        }
      ],
      "lore": "Mancha viva de gosma negra contendo um portal para o Vazio em seu núcleo, às vezes usada por viajantes audaciosos para cruzar planos."
    },
    {
      "id": "tob2_willowhaunt",
      "source": "ToB2",
      "priority": 5,
      "name": "Salgueiro Assombrado",
      "en": "Willowhaunt",
      "size": "Enorme",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 14,
      "hp": 90,
      "hpFormula": "12d12 + 12",
      "initBonus": 0,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 17,
        "DES": 10,
        "CON": 12,
        "INT": 9,
        "SAB": 14,
        "CAR": 19
      },
      "saves": {
        "FOR": 6,
        "CAR": 7
      },
      "skills": {
        "Intuição": 5,
        "Intimidação": 7
      },
      "resistances": [
        "Elétrico",
        "Concussão/Perfurante/Cortante não mágicos"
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Entende Comum (não fala), Telepatia 18 m",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Projeção Viva",
          "desc": "Ilusão de salgueiro saudável (Investigação CD 20 ou toque revela ossos; pode dispensar com Ação Bônus)."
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
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "1d12+3",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Necrótico",
          "desc": "Acerto: 9 (1d12 + 3) Concussão mais 7 (2d6) Necrótico."
        },
        {
          "name": "Provocar Assassinato",
          "save": "SAB CD 15",
          "desc": "Até 2 alvos a 9 m: TR SAB CD 15 ou tomados por fúria homicida por 1 min (Vantagem corpo a corpo, atacam o ser mais próximo salvo o salgueiro tentando matar a 9 m dele)."
        },
        {
          "name": "Sussurros de Loucura (Recarga 5–6)",
          "save": "SAB CD 15",
          "dmg": "4d8",
          "dmgType": "Psíquico",
          "desc": "Alvos escolhidos a 9 m: TR SAB CD 15 ou 18 (4d8) Psíquico e loucura de curto prazo (falha por 5+: longo prazo; loucos têm Desv. contra Provocar Assassinato; metade sem loucura)."
        }
      ],
      "lore": "Árvore feita de ossos coberta pela ilusão de um salgueiro vivo que incita viajantes a se matarem para regar suas raízes com sangue."
    },
    /* === ENTREGA 24: Tome of Beasts 3 (Parte 1) === */
    {
      "id": "tob3_alke",
      "source": "ToB3",
      "priority": 6,
      "name": "Alke",
      "en": "Alke",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "5",
      "ac": 14,
      "hp": 114,
      "hpFormula": "12d10 + 48",
      "initBonus": 2,
      "speed": {
        "walk": 15,
        "climb": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 15,
        "CON": 18,
        "INT": 4,
        "SAB": 13,
        "CAR": 12
      },
      "saves": {
        "DES": 5,
        "CAR": 4
      },
      "skills": {
        "Acrobacia": 5,
        "Percepção": 7,
        "Furtividade": 5
      },
      "conditionImmunities": [
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Nenhum",
      "habitats": [
        "Colina",
        "Montanha",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Visão Aguçada",
          "desc": "Vantagem em testes de Percepção que dependam da visão."
        },
        {
          "name": "Espinhos Dorsais / Bote",
          "desc": "Montar contra vontade exige TR DES CD 15/turno ou 14 (4d6) Perf.; mover 9 m+ antes de Garras força TR FOR CD 15 ou Caído (Bico bônus)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um Bico e duas Garras."
        },
        {
          "name": "Bico",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 8 (1d8 + 4) Perfurante."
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
          "name": "Rolamento Perfurante (Recarga 4–6)",
          "save": "FOR CD 15",
          "dmg": "4d6+4d6",
          "dmgType": "Perfurante",
          "desc": "Move 7,5 m em linha atravessando Médios/menores: TR FOR CD 15 ou 14 (4d6) Concussão + 14 (4d6) Perfurante e Caído (metade sem cair)."
        }
      ],
      "reactions": [
        {
          "name": "Espinhos Repulsores",
          "desc": "+3 na CA contra um ataque com arma visível enquanto não Caído."
        }
      ],
      "lore": "Primo feroz sem asas do grifo com espinhos endurecidos no dorso, imune à petrificação e caçador fanático de medusas e górgonas."
    },
    {
      "id": "tob3_amphibolt",
      "source": "ToB3",
      "priority": 6,
      "name": "Anfiraio",
      "en": "Amphibolt",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "5",
      "ac": 15,
      "hp": 85,
      "hpFormula": "9d10 + 36",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "swim": 18
      },
      "attrs": {
        "FOR": 18,
        "DES": 18,
        "CON": 16,
        "INT": 3,
        "SAB": 9,
        "CAR": 5
      },
      "saves": {
        "DES": 7,
        "CON": 7
      },
      "skills": {
        "Percepção": 2,
        "Furtividade": 7
      },
      "resistances": [
        "Fogo"
      ],
      "immunities": [
        "Elétrico"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Aparência Falsa / Salto Relâmpago",
          "desc": "Imóvel parece formação rochosa; salta 9 m forçando quem está no trajeto a TR DES CD 15 ou 7 (2d6) Concussão + 7 (2d6) Elétrico e Caído."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Mordidas, ou uma Língua Elétrica e Engolir."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Elétrico",
          "desc": "Acerto: 11 (2d6 + 4) Perfurante mais 7 (2d6) Elétrico."
        },
        {
          "name": "Língua Elétrica",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "6 m",
          "dmg": "2d4+4",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Elétrico",
          "desc": "Acerto: 9 (2d4 + 4) Concussão + 7 (2d6) Elétrico, Agarrado (CD 15) e Contido."
        },
        {
          "name": "Engolir",
          "desc": "Morde alvo Médio/menor agarrado engolindo-o: Cego, Contido, 10 (3d6) Elétrico/turno (15+ dano interno exige TR CON CD 14 para não regurgitar; máx. 1)."
        }
      ],
      "lore": "Sapo rochoso de cristais verdes eletrizados nascido de lixo arcano que venera bruxas e lhes serve de montaria pantaneira."
    },
    {
      "id": "tob3_brownie_mystic",
      "source": "ToB3",
      "priority": 6,
      "name": "Brownie Místico",
      "en": "Brownie Mystic",
      "size": "Miúdo",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "5",
      "ac": 15,
      "hp": 82,
      "hpFormula": "15d4 + 45",
      "initBonus": 5,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 4,
        "DES": 20,
        "CON": 16,
        "INT": 10,
        "SAB": 17,
        "CAR": 12
      },
      "saves": {
        "SAB": 6,
        "CAR": 4
      },
      "skills": {
        "Medicina": 6,
        "Natureza": 6,
        "Percepção": 6,
        "Furtividade": 8
      },
      "senses": "Percepção passiva 16",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Falar com Feras",
          "desc": "Comunica-se com bestas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Cajados Místicos ou três Rajadas Místicas (pode trocar um por Conjuração)."
        },
        {
          "name": "Cajado Místico",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d4+5",
          "dmgType": "Concussão",
          "extraDmg": "1d6 Psíquico",
          "desc": "Acerto: 7 (1d4 + 5) Concussão mais 3 (1d6) Psíquico."
        },
        {
          "name": "Rajada Mística",
          "atkType": "Mágico à Distância",
          "atkBonus": 6,
          "range": "18 m",
          "dmg": "2d6+3",
          "dmgType": "Psíquico",
          "desc": "Acerto: 10 (2d6 + 3) Psíquico."
        },
        {
          "name": "Invisibilidade / Conjuração",
          "desc": "Invisível (concentração); Sabedoria, CD 13, sem materiais. À vontade: Consertar, Ilusão Menor, Prestidigitação Arcana. 3/dia cada: Emaranhar, Reflexos. 1/dia cada: Confusão, Conjurar Animais, Porta Dimensional."
        }
      ],
      "lore": "Ancião sábio dos brownies respeitado por dríades e sátiros que protege sua floresta contra ogros e dracos."
    },
    {
      "id": "tob3_aural_hunter",
      "source": "ToB3",
      "priority": 6,
      "name": "Caçador Sônico",
      "en": "Aural Hunter",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "5",
      "ac": 15,
      "hp": 127,
      "hpFormula": "15d10 + 45",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "climb": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 16,
        "INT": 7,
        "SAB": 19,
        "CAR": 6
      },
      "skills": {
        "Percepção": 7,
        "Furtividade": 5
      },
      "conditionImmunities": [
        "Cego"
      ],
      "senses": "Percepção às Cegas 18 m (6 m se Surdo; cego além disso); Percepção passiva 17",
      "languages": "Nenhum",
      "habitats": [
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Audição Aguçada / Sensibilidade Sônica",
          "desc": "Vantagem em Percepção auditiva; dano de Trovão o deixa Surdo até fim do próx. turno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras e um Ganchos Costais (pode trocar um por Consumir Som)."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 12 (2d8 + 3) Cortante."
        },
        {
          "name": "Ganchos Costais",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 10 (2d6 + 3) Perfurante; Grande ou menor fica Agarrado (CD 15; máx. 1)."
        },
        {
          "name": "Consumir Som",
          "save": "CON CD 13",
          "dmg": "4d6",
          "dmgType": "Necrótico",
          "desc": "Alvo agarrado: TR CON CD 13 ou 14 (4d6) Necrótico, Surdo e mudo até próx. turno (metade sem silenciar) curando o caçador igualmente."
        }
      ],
      "lore": "Predador extraplanar hexápode sem olhos nem boca que se alimenta exclusivamente de vibrações sonoras de dor e medo."
    },
    {
      "id": "tob3_brain_coral",
      "source": "ToB3",
      "priority": 6,
      "name": "Coral-Cérebro",
      "en": "Brain Coral",
      "size": "Enorme",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 14,
      "hp": 119,
      "hpFormula": "14d12 + 28",
      "initBonus": -2,
      "speed": {
        "walk": 0,
        "swim": 36
      },
      "attrs": {
        "FOR": 16,
        "DES": 6,
        "CON": 14,
        "INT": 18,
        "SAB": 14,
        "CAR": 10
      },
      "saves": {
        "INT": 5
      },
      "skills": {
        "Percepção": 5
      },
      "immunities": [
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
      "senses": "Percepção às Cegas 36 m (cego além disso); Percepção passiva 15",
      "languages": "Comum, Dialeto Obscuro, Telepatia 36 m",
      "habitats": [
        "Subaquático",
        "Costa"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aglomerado Colonial / Respiração Aquática",
          "desc": "Pináculo + 3 aglomerados Pequenos dividem PV e 36 m de natação (15+ dano/turno destrói 1, mas expele 1 novo/15 dano sofrido até 5); respira apenas submerso."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz 1 Pseudópode do pináculo central + 1 Pseudópode por aglomerado ativo (começa com 3)."
        },
        {
          "name": "Pseudópode",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 7 (1d8 + 3) Concussão."
        },
        {
          "name": "Borrifo Venenoso do Recife (Recarga 5–6)",
          "save": "INT CD 15",
          "dmg": "6d6",
          "dmgType": "Veneno",
          "desc": "Raio 4,5 m do pináculo: TR INT CD 15 ou 21 (6d6) Veneno e Incapacitado 1 turno (metade sem incapacitar)."
        },
        {
          "name": "Feras do Mar (1/Dia)",
          "desc": "Submerso, convoca 2d4 Caranguejos Gigantes, 2 Cavalos-Marinhos Gigantes/Tubarões de Recife ou 1 Enxame de Piranhas por 1 h."
        }
      ],
      "lore": "Colônia psíquica de corais rosados que destaca aglomerados móveis (máx. 5) e domina a fauna dos recifes."
    },
    /* === ENTREGA 25: Tome of Beasts 3 (Parte 2) === */
    {
      "id": "tob3_chemosit",
      "source": "ToB3",
      "priority": 6,
      "name": "Chemosit",
      "en": "Chemosit",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 15,
      "hp": 119,
      "hpFormula": "14d8 + 56",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 17,
        "CON": 18,
        "INT": 13,
        "SAB": 14,
        "CAR": 15
      },
      "saves": {
        "FOR": 6,
        "CON": 7,
        "SAB": 5,
        "CAR": 5
      },
      "skills": {
        "Atletismo": 6,
        "Enganação": 5,
        "Percepção": 5
      },
      "resistances": [
        "Fogo",
        "Frio",
        "Elétrico",
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Abissal, Comum, Infernal",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Luz Interior",
          "desc": "Boca aberta emite luz plena vermelha 3 m + meia-luz 3 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um Bico e duas Muletas."
        },
        {
          "name": "Bico",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Fogo",
          "desc": "Acerto: 12 (2d8 + 3) Perfurante mais 7 (2d6) Fogo."
        },
        {
          "name": "Muleta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Concussão",
          "save": "CON CD 14",
          "desc": "Acerto: 7 (1d8 + 3) Concussão; TR CON CD 14 ou contrai Febre do Risinho."
        },
        {
          "name": "Canção Convidativa",
          "save": "SAB CD 15",
          "desc": "Criaturas (INT ≥5) em 90 m que ouçam: TR SAB CD 15 ou Enfeitiçadas marchando até ele (mantido com Ação Bônus; imune 24h após passar)."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar Forma",
          "desc": "Transforma-se em humanoide Pequeno/Médio sempre de uma perna só e muleta."
        }
      ],
      "lore": "Corruptor-cegonha perneta de muleta cuja boca aberta irradia luz infernal avermelhada para atrair aldeões e semear discórdia disfarçado."
    },
    {
      "id": "tob3_div",
      "source": "ToB3",
      "priority": 6,
      "name": "Div",
      "en": "Div",
      "size": "Pequeno",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 17,
      "hp": 99,
      "hpFormula": "18d6 + 36",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 15,
        "INT": 9,
        "SAB": 13,
        "CAR": 16
      },
      "saves": {
        "SAB": 4,
        "CAR": 6
      },
      "skills": {
        "Enganação": 6,
        "Percepção": 4
      },
      "resistances": [
        "Ácido",
        "Fogo"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Primordial",
      "habitats": [
        "Deserto",
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Morte Elemental",
          "desc": "Ao morrer desintegra-se em lodo nocivo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Garra e duas Cimitarras, ou três Rajadas Nocivas (pode trocar um por Conjuração)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Ácido",
          "desc": "Acerto: 11 (2d6 + 4) Cortante mais 9 (2d8) Ácido."
        },
        {
          "name": "Cimitarra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (1d6 + 4) Cortante."
        },
        {
          "name": "Rajada Nociva",
          "atkType": "Mágico à Distância",
          "atkBonus": 6,
          "range": "18 m",
          "dmg": "2d8+3",
          "dmgType": "Ácido",
          "desc": "Acerto: 12 (2d8 + 3) Ácido."
        },
        {
          "name": "Areias Nocivas (Recarga 4–6)",
          "save": "DES CD 13",
          "dmg": "4d6+4d6",
          "dmgType": "Ácido",
          "desc": "Cone de 4,5 m: TR DES CD 13 ou 14 (4d6) Cortante + 14 (4d6) Ácido (metade em sucesso)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 14, sem materiais. À vontade: Disfarçar-se, Ilusão Menor. 3/dia cada: Enfeitiçar Pessoa, Sugestão. 1/dia cada: Sonho, Medo."
        }
      ],
      "lore": "Gênio menor corrompido banido ao Plano Material, inimigo mortal dos peris que caça à noite atraído por conversas de jantar."
    },
    {
      "id": "tob3_corpselight_moth",
      "source": "ToB3",
      "priority": 6,
      "name": "Mariposa Luz-Cadáver",
      "en": "Corpselight Moth",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "5",
      "ac": 15,
      "hp": 136,
      "hpFormula": "16d10 + 48",
      "initBonus": 4,
      "speed": {
        "walk": 4.5,
        "climb": 4.5,
        "fly": 18
      },
      "attrs": {
        "FOR": 16,
        "DES": 19,
        "CON": 16,
        "INT": 2,
        "SAB": 12,
        "CAR": 8
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 7
      },
      "resistances": [
        "Necrótico"
      ],
      "immunities": [
        "Radiante"
      ],
      "senses": "Sentido Sísmico 9 m; Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Pântano",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        },
        {
          "name": "Corrente Descendente / Brilho / Amortecimento Necrótico",
          "desc": "Voando torna 3 m terreno difícil; luz plena 6 m + meia-luz 6 m; aliados em 9 m têm resistência a Necrótico."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Probóscide."
        },
        {
          "name": "Probóscide",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Radiante",
          "desc": "Acerto: 11 (2d6 + 4) Perfurante mais 7 (2d6) Radiante."
        },
        {
          "name": "Vento Radiante (Recarga 4–6)",
          "save": "FOR CD 15",
          "dmg": "6d6",
          "dmgType": "Radiante",
          "desc": "Cone de 9 m: TR FOR CD 15 ou 21 (6d6) Radiante, arremessado 4,5 m e Caído (impacto +1d6/3 m; metade sem arremessar)."
        }
      ],
      "lore": "Mariposa lunar gigante criada pela Mãe Mariposa como montaria (variante Mariposa do Esterco: troca Radiante por Necrótico e escurece luz em 12 m)."
    },
    {
      "id": "tob3_therizinosaurus",
      "source": "ToB3",
      "priority": 6,
      "name": "Terizinossauro",
      "en": "Therizinosaurus",
      "size": "Enorme",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "5",
      "ac": 13,
      "hp": 95,
      "hpFormula": "10d12 + 30",
      "initBonus": -1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 21,
        "DES": 9,
        "CON": 17,
        "INT": 3,
        "SAB": 14,
        "CAR": 7
      },
      "skills": {
        "Atletismo": 8
      },
      "senses": "Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Implacável (1/Descanso)",
          "desc": "Reduz queda a 0 PV por ≤20 dano para 1 PV."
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
          "atkBonus": 8,
          "reach": "4,5 m",
          "dmg": "3d8+5",
          "dmgType": "Cortante",
          "save": "FOR CD 16",
          "desc": "Acerto: 18 (3d8 + 5) Cortante; TR FOR CD 16 ou Caído."
        }
      ],
      "lore": "Terópode herbívoro emplumado com garras-foice gigantescas usado como animal de tração por aldeões e montaria de guerra por kobolds."
    },
    {
      "id": "tob3_dire_owlbear",
      "source": "ToB3",
      "priority": 6,
      "name": "Urso-Coruja Atroz",
      "en": "Dire Owlbear",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "5",
      "ac": 15,
      "hp": 102,
      "hpFormula": "12d8 + 48",
      "initBonus": 1,
      "speed": {
        "walk": 10.5,
        "burrow": 3
      },
      "attrs": {
        "FOR": 20,
        "DES": 12,
        "CON": 18,
        "INT": 3,
        "SAB": 13,
        "CAR": 7
      },
      "skills": {
        "Percepção": 3
      },
      "conditionImmunities": [
        "Cego",
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 9 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Frenesi de Sangue / Visão e Olfato Aguçados",
          "desc": "Vantagem corpo a corpo contra feridos; Vantagem em Percepção visual/olfativa."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um Bico e uma Garras."
        },
        {
          "name": "Bico",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d10+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 10 (1d10 + 5) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 14 (2d8 + 5) Cortante."
        }
      ],
      "lore": "Urso-coruja blindado e escavador criado por anões com traços de bulete que caça exclusivamente à noite."
    },
    /* === ENTREGA 26: Tome of Beasts 3 (Parte 3) === */
    {
      "id": "tob3_giant_mantis_shrimp",
      "source": "ToB3",
      "priority": 6,
      "name": "Camarão-Louva-a-Deus Gigante",
      "en": "Giant Mantis Shrimp",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "5",
      "ac": 14,
      "hp": 110,
      "hpFormula": "13d10 + 39",
      "initBonus": 1,
      "speed": {
        "walk": 4.5,
        "burrow": 4.5,
        "swim": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 12,
        "CON": 16,
        "INT": 1,
        "SAB": 12,
        "CAR": 8
      },
      "skills": {
        "Intimidação": 2,
        "Percepção": 4,
        "Furtividade": 4
      },
      "senses": "Visão Verdadeira 18 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Subaquático",
        "Costa"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Desafio Fluorescente",
          "desc": "Vantagem em Intimidação quando agitado."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garra Sônica."
        },
        {
          "name": "Garra Sônica",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "save": "CON CD 14",
          "desc": "Acerto: 11 (2d6 + 4) Perfurante e Agarrado (CD 14; máx. 1); acertando ou errando, alvo faz TR CON CD 14 ou 5 (1d10) Trovão, Surdo e Atordoado 1 turno."
        }
      ],
      "bonusActions": [
        {
          "name": "Jato d'Água",
          "save": "DES CD 14",
          "desc": "Raio 1,5 m: TR DES CD 14 ou Cego 1 turno; depois nada 4,5 m sem oportunidades."
        }
      ],
      "lore": "Crustáceo fluorescente de visão verdadeira cujo golpe gera ondas de choque atordoantes (variante de Cerco troca por Golpe Sônico único 4d6+4 Concussão, dobro em estruturas, -1 CA de armadura/escudo e 2d10 Trovão em 1,5 m)."
    },
    {
      "id": "tob3_pike_guard_captain",
      "source": "ToB3",
      "priority": 6,
      "name": "Capitão da Guarda Piqueira",
      "en": "Pike Guard Captain",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Anão",
      "alignment": "Leal e Neutro",
      "cr": "5",
      "ac": 18,
      "hp": 93,
      "hpFormula": "11d8 + 44",
      "initBonus": -1,
      "speed": {
        "walk": 7.5
      },
      "attrs": {
        "FOR": 16,
        "DES": 9,
        "CON": 19,
        "INT": 10,
        "SAB": 13,
        "CAR": 12
      },
      "saves": {
        "INT": 3,
        "SAB": 4
      },
      "skills": {
        "Intimidação": 4,
        "Percepção": 4
      },
      "resistances": [
        "Veneno"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Anão",
      "habitats": [
        "Montanha",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Floresta de Piques",
          "desc": "A 1,5 m de outro Piqueiro/Capitão ganha meia cobertura contra ataques à distância."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Nem Um Passo Atrás! (se disponível) e faz dois ataques de Pique."
        },
        {
          "name": "Pique",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "2d10+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 14 (2d10 + 3) Perfurante."
        },
        {
          "name": "Nem Um Passo Atrás! (Recarga 5–6)",
          "desc": "Aliados em 3 m ficam imunes a Enfeitiçado/Amedrontado 1 min, e 1 deles ganha a reação Derrubem-no."
        }
      ],
      "reactions": [
        {
          "name": "Apoiar Pique / Derrubem-no",
          "desc": "Ganha Vantagem no próx. ataque contra quem entrar no alcance; ou faz ataque de oportunidade quando criatura no alcance sofre dano de outro Piqueiro/Capitão."
        }
      ],
      "lore": "Oficial veterano anão que mantém falanges de piqueiros inabaláveis e coordena ataques de oportunidade conjuntos."
    },
    {
      "id": "tob3_shepherd_drake",
      "source": "ToB3",
      "priority": 6,
      "name": "Draco Pastor",
      "en": "Shepherd Drake",
      "size": "Médio",
      "type": "Dragão",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "5",
      "ac": 16,
      "hp": 110,
      "hpFormula": "13d8 + 52",
      "initBonus": 3,
      "speed": {
        "walk": 7.5,
        "fly": 15
      },
      "attrs": {
        "FOR": 12,
        "DES": 16,
        "CON": 18,
        "INT": 12,
        "SAB": 20,
        "CAR": 17
      },
      "skills": {
        "Lidar com Animais": 8,
        "História": 4,
        "Medicina": 8,
        "Natureza": 4,
        "Atuação": 6
      },
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Comum, Dracônico, Halfling",
      "habitats": [
        "Colina",
        "Planície"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Investida / Falar com Feras",
          "desc": "Investida 6 m+ amplia Cabeçada; comunica-se com bestas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Cabeçada e duas Garras."
        },
        {
          "name": "Cabeçada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 12 (2d8 + 3) Concussão (após Investida 6 m+: +9 [2d8] Concussão e TR FOR CD 15 ou Caído)."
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
          "name": "Enfeitiçar Animais",
          "save": "SAB CD 15",
          "desc": "Bestas (INT ≤3) em 9 m: TR SAB CD 15 ou Enfeitiçadas 1 h obedecendo ordens (imune 24h após passar)."
        },
        {
          "name": "Armas de Sopro (Recarga 5–6)",
          "save": "CAR/CON CD 15",
          "dmg": "6d6",
          "dmgType": "Trovão",
          "desc": "Sopro Calmante (9 m: TR CAR CD 15 ou indiferente 1 h; encerra Amedrontado) OU Rugido Protetor (cone 9 m: inimigos TR CON CD 15 ou 21 [6d6] Trovão; bestas aliadas +5 [1d10] ou +11 [2d10] PV temp.)."
        }
      ],
      "reactions": [
        {
          "name": "Salvaguarda do Pastor",
          "desc": "+3 CA a uma Besta visível a 9 m contra um ataque."
        }
      ],
      "lore": "Draco herbívoro lanudo de chifres de carneiro que cria rebanhos, adora halflings e coleciona histórias e receitas em vez de ouro."
    },
    {
      "id": "tob3_faux_garou",
      "source": "ToB3",
      "priority": 6,
      "name": "Falso-Garou",
      "en": "Faux-Garou",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "5",
      "ac": 12,
      "hp": 93,
      "hpFormula": "11d8 + 44",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 11,
        "CON": 18,
        "INT": 4,
        "SAB": 12,
        "CAR": 5
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 6,
        "Sobrevivência": 4
      },
      "resistances": [
        "Frio",
        "Fogo",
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Entende os idiomas do criador, mas não fala",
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
          "name": "Vingança Druídica",
          "desc": "Vantagem em ataques e rastreamento contra os caçadores para os quais foi criado."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Olhar Aterrorizante e faz duas Garras."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Cortante",
          "extraDmg": "3d6 Necrótico",
          "desc": "Acerto: 7 (1d8 + 3) Cortante mais 10 (3d6) Necrótico (mágico)."
        },
        {
          "name": "Olhar Aterrorizante",
          "save": "SAB CD 15",
          "desc": "Alvo a 18 m: TR SAB CD 15 ou Amedrontado 1 min (imune 24h após passar)."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar Forma",
          "desc": "Assume forma construída de uma Besta Grande/menor correspondente ao licantropo imitado."
        }
      ],
      "lore": "Constructo druídico feito de ossos entalhados, tendões e peles de animais caçados que imita um licantropo para vingar a floresta."
    },
    {
      "id": "tob3_gearmass",
      "source": "ToB3",
      "priority": 6,
      "name": "Massa de Engrenagens",
      "en": "Gearmass",
      "size": "Grande",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "5",
      "ac": 15,
      "hp": 115,
      "hpFormula": "11d10 + 55",
      "initBonus": -3,
      "speed": {
        "walk": 6,
        "swim": 6
      },
      "attrs": {
        "FOR": 16,
        "DES": 5,
        "CON": 20,
        "INT": 1,
        "SAB": 6,
        "CAR": 1
      },
      "vulnerabilities": [
        "Frio"
      ],
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Ácido",
        "Fogo"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Exaustão",
        "Amedrontado",
        "Caído"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Amorfo / Massa Barulhenta / Enferrujar Metal",
          "desc": "Passa por 30 cm; Desv. Furtividade ao mover; armas metálicas não mágicas que o atinjam sofrem -1 dano cumulativo (destruídas em -5)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Pancadas de Engrenagem (acertar ambas Agarra [CD 14] e usa Engolfar) ou dois Arremessos de Engrenagem."
        },
        {
          "name": "Pancada de Engrenagem",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "2d8+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 12 (2d8 + 3) Concussão."
        },
        {
          "name": "Arremesso de Engrenagem",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "6/18 m",
          "dmg": "2d8+3",
          "dmgType": "Concussão",
          "save": "FOR CD 14",
          "desc": "Acerto: 12 (2d8 + 3) Concussão; TR FOR CD 14 ou Caído."
        },
        {
          "name": "Engolfar",
          "save": "CON CD 14",
          "dmg": "4d6",
          "dmgType": "Ácido",
          "desc": "Engolfa Médio/menor agarrado (Cego, Contido, sem ar, TR CON CD 14 ou 14 [4d6] Ácido/turno + corrói armadura/escudo/arma metálica não mágica em -1/turno; máx. 1)."
        }
      ],
      "lore": "Limo gorduroso barulhento entupido de sucata metálica que corrói armas e armaduras como um monstro da ferrugem."
    },
    /* === ENTREGA 27: Tome of Beasts 3 (Parte 4) === */
    {
      "id": "tob3_floe_hag",
      "source": "ToB3",
      "priority": 6,
      "name": "Bruxa do Bloco de Gelo",
      "en": "Floe Hag",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 15,
      "hp": 135,
      "hpFormula": "18d8 + 54",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "climb": 6,
        "swim": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 15,
        "CON": 16,
        "INT": 12,
        "SAB": 12,
        "CAR": 14
      },
      "skills": {
        "Enganação": 5,
        "Furtividade": 5
      },
      "immunities": [
        "Frio"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Aquan, Comum, Gigante",
      "habitats": [
        "Ártico",
        "Subaquático"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Caminhar no Gelo",
          "desc": "Move e escala superfícies congeladas sem penalidade."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras ou três Raios de Gelo."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Cortante",
          "extraDmg": "3d6 Frio",
          "desc": "Acerto: 8 (1d8 + 4) Cortante + 10 (3d6) Frio e Agarrado (CD 15; máx. 1)."
        },
        {
          "name": "Raio de Gelo",
          "atkType": "Mágico à Distância",
          "atkBonus": 5,
          "range": "18 m",
          "dmg": "3d6+2",
          "dmgType": "Frio",
          "desc": "Acerto: 12 (3d6 + 2) Frio."
        },
        {
          "name": "Guardar no Bolso",
          "desc": "Enfia Médio/menor agarrado ou Incapacitado a 1,5 m no bolso extradimensional da parca (Cego, Contido, cobertura total; ação FOR CD 15 escapa; máx. 1)."
        },
        {
          "name": "Batida Distratora (Recarga 5–6)",
          "save": "SAB CD 15",
          "dmg": "6d6",
          "dmgType": "Psíquico",
          "desc": "Raio 9 m: TR SAB CD 15 ou 21 (6d6) Psíquico e Incapacitado 1 min marchando até ela (metade sem incapacitar)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 13, sem materiais. À vontade: Ilusão Menor, Prestidigitação Arcana. 3/dia cada: Névoa Obscurecente, Sono. 1/dia: Tempestade de Granizo."
        }
      ],
      "lore": "Bruxa ártica de escamas verdes que bate sob o gelo para atrair pescadores e guardá-los vivos no bolso extradimensional de sua parca."
    },
    {
      "id": "tob3_swarm_of_penguins",
      "source": "ToB3",
      "priority": 6,
      "name": "Enxame de Pinguins",
      "en": "Swarm of Penguins",
      "size": "Enorme",
      "type": "Besta",
      "tag": "Enxame de Bestas Médias",
      "alignment": "Sem Alinhamento",
      "cr": "5",
      "ac": 13,
      "hp": 114,
      "hpFormula": "12d12 + 36",
      "initBonus": 0,
      "speed": {
        "walk": 6,
        "swim": 12
      },
      "attrs": {
        "FOR": 15,
        "DES": 10,
        "CON": 16,
        "INT": 4,
        "SAB": 14,
        "CAR": 12
      },
      "resistances": [
        "Concussão",
        "Frio",
        "Perfurante",
        "Cortante"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado",
        "Agarrado",
        "Paralisado",
        "Petrificado",
        "Caído",
        "Contido",
        "Atordoado"
      ],
      "senses": "Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Ártico",
        "Costa"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Maré de Tobogã / Enxame",
          "desc": "Dobra desl. terrestre sobre gelo e neve; ocupa espaços alheios e não cura PV."
        }
      ],
      "actions": [
        {
          "name": "Bicos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "0 m",
          "dmg": "6d6",
          "dmgType": "Perfurante",
          "desc": "Alvo no enxame: 21 (6d6) Perfurante (ou 10 [3d6] com ≤metade dos PV)."
        },
        {
          "name": "Investida de Tobogã (Recarga 5–6)",
          "save": "FOR CD 14",
          "dmg": "3d6+3d6",
          "dmgType": "Concussão",
          "desc": "Desliza 6 m no gelo/neve atravessando Grandes/menores: TR FOR CD 14 ou 10 (3d6) Concussão + 10 (3d6) Perfurante e Caído (metade sem cair)."
        }
      ],
      "lore": "Colônia militarizada e destemida de pinguins agigantados sob a influência psíquica de um Imperador."
    },
    {
      "id": "tob3_sacred_hippopotamus",
      "source": "ToB3",
      "priority": 6,
      "name": "Hipopótamo Sagrado",
      "en": "Sacred Hippopotamus",
      "size": "Enorme",
      "type": "Celestial",
      "tag": "",
      "alignment": "Qualquer Alinhamento",
      "cr": "5",
      "ac": 16,
      "hp": 114,
      "hpFormula": "12d12 + 36",
      "initBonus": -2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 21,
        "DES": 7,
        "CON": 16,
        "INT": 7,
        "SAB": 18,
        "CAR": 13
      },
      "saves": {
        "SAB": 7,
        "CAR": 4
      },
      "skills": {
        "Atletismo": 8,
        "Intimidação": 7,
        "Percepção": 7
      },
      "resistances": [
        "Necrótico",
        "Radiante"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 17",
      "languages": "Celestial, Telepatia 18 m",
      "habitats": [
        "Pântano",
        "Planície",
        "Planar (Planos Superiores)"
      ],
      "treasure": "Relíquias",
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
          "name": "Percepção Divina / Guardião Sagrado / Prender Respiração",
          "desc": "Reconhece mentiras; localiza inimigos de sua fé/templo em 36 m (1,5 km direção); prende fôlego 30 min."
        }
      ],
      "actions": [
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "4d8+5",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Radiante",
          "desc": "Acerto: 23 (4d8 + 5) Perfurante mais 9 (2d8) Radiante ou Necrótico (escolha)."
        },
        {
          "name": "Cacofonia Divina (Recarga 5–6)",
          "save": "CON CD 15",
          "dmg": "6d6",
          "dmgType": "Radiante",
          "desc": "Cone 9 m: TR CON CD 15 ou 21 (6d6) Radiante ou Necrótico e Atordoado 1 turno (metade sem atordoar)."
        },
        {
          "name": "Rugido Curativo (2/Dia)",
          "desc": "Toca alvo com o focinho curando 10 (3d6) PV e removendo doenças, veneno, cegueira e surdez."
        }
      ],
      "bonusActions": [
        {
          "name": "Passo do Protetor",
          "desc": "Teleporta-se até 36 m dentro de seu sítio sagrado ou até 9 m do exterior dele."
        }
      ],
      "lore": "Hipopótamo ascendido de marcas douradas que protege templos, orienta peregrinos e pune invasores com fúria territorial."
    },
    {
      "id": "tob3_ion_slime",
      "source": "ToB3",
      "priority": 6,
      "name": "Limo Iônico",
      "en": "Ion Slime",
      "size": "Pequeno",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "5",
      "ac": 13,
      "hp": 112,
      "hpFormula": "15d6 + 60",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "swim": 6
      },
      "attrs": {
        "FOR": 10,
        "DES": 17,
        "CON": 18,
        "INT": 2,
        "SAB": 4,
        "CAR": 1
      },
      "skills": {
        "Furtividade": 6
      },
      "vulnerabilities": [
        "Frio"
      ],
      "resistances": [
        "Trovão"
      ],
      "immunities": [
        "Ácido",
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
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 7",
      "languages": "Nenhum",
      "habitats": [
        "Costa",
        "Subaquático",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        },
        {
          "name": "Amorfo / Forma Iônica",
          "desc": "Passa por 2,5 cm; dano Elétrico o cura e recarrega Sobrecarga; Frio tem 1–2/d6 de cortar sobrecarga."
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
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Concussão",
          "extraDmg": "2d8 Elétrico",
          "desc": "Acerto: 6 (1d6 + 3) Concussão mais 9 (2d8) Elétrico."
        },
        {
          "name": "Descarga (Sobrecarregado)",
          "save": "CON CD 15",
          "dmg": "6d8",
          "dmgType": "Elétrico",
          "desc": "Encerra sobrecarga: alvo a 1,5 m faz TR CON CD 15 ou 27 (6d8) Elétrico, e 3 raios saltam para alvos em 6 m (TR CON CD 15 ou 13 [3d8] Elétrico; metade em sucesso)."
        }
      ],
      "bonusActions": [
        {
          "name": "Sobrecarga (Recarga 5–6) / Movimento Carregado",
          "desc": "+2 CA e +1 ação/turno por 3 rodadas (se não usar Descarga até fim da 3ª sofre 18 [4d8] Energia); sobrecarregado pode Correr ou Esquivar."
        }
      ],
      "lore": "Dínamo gelatinoso nascido de água salgada arcana que absorve relâmpagos para se sobrecarregar por três rodadas explosivas."
    },
    {
      "id": "tob3_lakescourge_lotus",
      "source": "ToB3",
      "priority": 6,
      "name": "Lótus Flagelo-do-Lago",
      "en": "Lakescourge Lotus",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "5",
      "ac": 15,
      "hp": 90,
      "hpFormula": "12d8 + 36",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 17,
        "CON": 16,
        "INT": 10,
        "SAB": 14,
        "CAR": 3
      },
      "saves": {
        "DES": 6,
        "SAB": 5
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 6
      },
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
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Pântano",
        "Costa",
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Icor Tóxico / Caminhante das Águas",
          "desc": "Submerso envenena água em 3 m (TR CON CD 15; Purificar Alimentos suprime 1 min); anda sobre água."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras Maculadas ou dois Jatos de Água Venenosa."
        },
        {
          "name": "Garra Maculada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Veneno",
          "save": "CON CD 15",
          "desc": "Acerto: 6 (1d6 + 3) Cortante + 9 (2d8) Veneno; TR CON CD 15 ou Envenenado 1 min."
        },
        {
          "name": "Jato de Água Venenosa",
          "atkType": "Mágico à Distância",
          "atkBonus": 5,
          "range": "18 m",
          "dmg": "3d8+2",
          "dmgType": "Veneno",
          "desc": "Acerto: 15 (3d8 + 2) Veneno."
        },
        {
          "name": "Entrar no Reflexo",
          "desc": "Vira reflexo na água (desl. 1,5 m, sem Garras, imune Conc./Perf./Cort. não mágicos e res. mágicos; dano elemental/mágico força volta à forma real; Ação Bônus reverte)."
        }
      ],
      "lore": "Cadáver afogado com semente floral necrótica no peito que contamina lagos e se esconde como reflexo monstruoso na superfície."
    },
    {
      "id": "tob3_myrmex",
      "source": "ToB3",
      "priority": 6,
      "name": "Myrmex",
      "en": "Myrmex",
      "size": "Médio",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "5",
      "ac": 15,
      "hp": 90,
      "hpFormula": "12d8 + 36",
      "initBonus": 1,
      "speed": {
        "walk": 12,
        "burrow": 12,
        "climb": 12
      },
      "attrs": {
        "FOR": 16,
        "DES": 13,
        "CON": 16,
        "INT": 10,
        "SAB": 14,
        "CAR": 8
      },
      "skills": {
        "Percepção": 5
      },
      "resistances": [
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído",
        "Inconsciente"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 15",
      "languages": "Entende Terran (não fala), Telepatia limitada 36 m",
      "habitats": [
        "Subterrâneo",
        "Planar (Plano Elemental da Terra)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Passo na Pedra",
          "desc": "Ignora terreno difícil de terra ou rocha."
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
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Veneno",
          "desc": "Acerto: 7 (1d8 + 3) Perfurante mais 3 (1d6) Veneno."
        },
        {
          "name": "Deslocar Terra",
          "atkType": "Mágico à Distância",
          "atkBonus": 5,
          "range": "18 m",
          "dmg": "0",
          "dmgType": "Concussão",
          "desc": "Alvo no solo: empurrado 4,5 m e -3 m desl. até fim do próx. turno."
        },
        {
          "name": "Muralha de Terra",
          "desc": "Ergue painel 3×3 m de pedra (CA 13, 15 PV) a 9 m."
        }
      ],
      "bonusActions": [
        {
          "name": "Manipulação da Terra",
          "desc": "Molda cubo 1,5 m de terra a 9 m ou alterna terreno difícil de terra/pedra em 3 m."
        }
      ],
      "lore": "Formiga elemental igualitária de pedra e samambaias vinda do Plano da Terra que explora o mundo sem fronteiras nem rainhas."
    },
    {
      "id": "tob3_peat_mummy",
      "source": "ToB3",
      "priority": 6,
      "name": "Múmia de Turfa",
      "en": "Peat Mummy",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 12,
      "hp": 93,
      "hpFormula": "11d8 + 44",
      "initBonus": -1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 9,
        "CON": 18,
        "INT": 6,
        "SAB": 10,
        "CAR": 10
      },
      "resistances": [
        "Elétrico",
        "Concussão e Perfurante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Paralisado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Os idiomas que conhecia em vida",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Derretimento do Brejo / Lama Nociva",
          "desc": "Maldição impede cura, reduz PV máx. em 7 (2d6)/24 h e dá 50% de fúria contra criatura próxima (0 PV derrete em gosma contagiosa); sofrer Cortante a 1,5 m exige TR CON CD 15 ou Envenenado 1 turno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Mordidas Raivosas (acertar ambas: TR CON CD 15 ou maldição Derretimento do Brejo)."
        },
        {
          "name": "Mordida Raivosa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Necrótico",
          "desc": "Acerto: 11 (2d6 + 4) Perfurante mais 7 (2d6) Necrótico."
        }
      ],
      "lore": "Vítima inocente afogada num pântano preservada em turfa por décadas que desperta em fúria vingativa transmitindo uma maldição derretedora."
    },
    {
      "id": "tob3_mudmutt",
      "source": "ToB3",
      "priority": 6,
      "name": "Vira-Lama",
      "en": "Mudmutt",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "5",
      "ac": 15,
      "hp": 105,
      "hpFormula": "14d10 + 28",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "swim": 6
      },
      "attrs": {
        "FOR": 20,
        "DES": 19,
        "CON": 15,
        "INT": 3,
        "SAB": 12,
        "CAR": 2
      },
      "saves": {
        "FOR": 7
      },
      "skills": {
        "Percepção": 4
      },
      "resistances": [
        "Trovão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Nenhum",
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
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Salto sem Oportunidade / Salto Parado / Camuflagem no Pântano",
          "desc": "Saltar para longe não provoca oportunidades; salta 6 m/3 m; Vantagem em Furtividade no brejo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida (ou Língua Pegajosa) e um Coice."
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
          "name": "Coice",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 14 (2d8 + 5) Concussão."
        },
        {
          "name": "Língua Pegajosa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "6 m",
          "dmg": "2d6+5",
          "dmgType": "Concussão",
          "save": "FOR CD 15",
          "desc": "Acerto: 12 (2d6 + 5) Concussão; TR FOR CD 15 ou puxado 4,5 m."
        },
        {
          "name": "Coaxar Sônico (Recarga 5–6)",
          "save": "CON CD 15",
          "dmg": "4d8",
          "dmgType": "Trovão",
          "desc": "Cone 9 m: TR CON CD 15 ou 18 (4d8) Trovão e Atordoado 1 turno (submersos têm Desv. e sofrem 27 [6d8]; metade sem atordoar)."
        }
      ],
      "lore": "Cão-sapo pantaneiro coberto de lama e hiperativo cujo coaxar ensurdecedor mata peixes à distância."
    },
    /* === ENTREGA 28: Tome of Beasts 3 (Parte 5) === */
    {
      "id": "tob3_shadow_lurker",
      "source": "ToB3",
      "priority": 6,
      "name": "Espreitador de Sombras",
      "en": "Shadow Lurker",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "5",
      "ac": 16,
      "hp": 84,
      "hpFormula": "13d8 + 26",
      "initBonus": 6,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 10,
        "DES": 22,
        "CON": 14,
        "INT": 12,
        "SAB": 14,
        "CAR": 16
      },
      "skills": {
        "Acrobacia": 9,
        "Enganação": 6,
        "Persuasão": 9,
        "Furtividade": 9
      },
      "resistances": [
        "Frio"
      ],
      "immunities": [
        "Necrótico"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Élfico",
      "habitats": [
        "Urbano",
        "Planície"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Névoas Rastejantes / Visão nas Sombras",
          "desc": "Fora do sol reduz luz plena em 18 m para meia-luz; Vantagem em Percepção no escuro."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Golpes Sombrios (pode trocar um por Roubo de Sombra)."
        },
        {
          "name": "Golpe Sombrio",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "1d8+6",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Frio",
          "desc": "Acerto: 10 (1d8 + 6) Cortante mais 7 (2d6) Frio."
        },
        {
          "name": "Roubo de Sombra",
          "save": "CAR CD 15",
          "desc": "Alvo a 9 m: TR CAR CD 15 (Desv. adormecido) ou perde sua sombra (+1 exaustão irremovível até convencer sombra com Persuasão CD 15 ou matar o espreitador); sombra vira Sombra Viva/Sombra sob seu comando."
        }
      ],
      "bonusActions": [
        {
          "name": "Abraço da Sombra",
          "desc": "Esconde-se em meia-luz ou escuridão."
        }
      ],
      "lore": "Ex-mortal de cartola esfarrapada que vendeu a própria sombra em pacto feérico e agora seduz as sombras de cidadãos adormecidos."
    },
    {
      "id": "tob3_savior_lumen",
      "source": "ToB3",
      "priority": 6,
      "name": "Lúmen Salvador",
      "en": "Savior Lumen",
      "size": "Grande",
      "type": "Celestial",
      "tag": "Enxame de Celestiais Miúdos",
      "alignment": "Caótico e Bom",
      "cr": "5",
      "ac": 15,
      "hp": 114,
      "hpFormula": "12d10 + 48",
      "initBonus": 5,
      "speed": {
        "walk": 6,
        "burrow": 6,
        "fly": 15,
        "swim": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 20,
        "CON": 18,
        "INT": 10,
        "SAB": 15,
        "CAR": 16
      },
      "saves": {
        "CON": 7,
        "SAB": 5,
        "CAR": 6
      },
      "skills": {
        "Investigação": 6,
        "Medicina": 8,
        "Percepção": 5,
        "Sobrevivência": 5
      },
      "resistances": [
        "Ácido",
        "Concussão",
        "Frio",
        "Fogo",
        "Perfurante",
        "Radiante",
        "Cortante"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado",
        "Agarrado",
        "Paralisado",
        "Petrificado",
        "Caído",
        "Contido",
        "Atordoado",
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Celestial, Comum, Telepatia 18 m",
      "habitats": [
        "Urbano",
        "Planície"
      ],
      "treasure": "Nenhum",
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
          "name": "Memória Fugaz / Iluminação / Trabalho em Equipe",
          "desc": "Ao sair de vista, observadores fazem TR SAB CD 16 ou lembram apenas luzes suaves; luz 6 m (+6 m); Vantagem em FOR para erguer/quebrar objetos."
        }
      ],
      "actions": [
        {
          "name": "Chuva de Ferramentas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "0 m",
          "dmg": "4d4+4d4+4d4",
          "dmgType": "Concussão",
          "desc": "Alvo no enxame: 10 (4d4) Conc. + 10 (4d4) Perf. + 10 (4d4) Cort. (ou metade com ≤metade PV)."
        },
        {
          "name": "Desmontar",
          "desc": "Destrói cubo de 1,5 m de escombros ou estrutura não mágica livre."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 14, sem materiais. À vontade: Disco Flutuante, Consertar, Estabilizar. 3/dia cada: Repouso Tranquilo, Arrombar, Mensagem. 1/dia cada: Localizar Criatura, Criar Passagem."
        }
      ],
      "lore": "Enxame de dezenas de mini-anjos de asas de corvo que surge após catástrofes para resgatar sobreviventes sob escombros e apagar sua memória."
    },
    {
      "id": "tob3_snatch_bat",
      "source": "ToB3",
      "priority": 6,
      "name": "Morcego Rapinador",
      "en": "Snatch Bat",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "5",
      "ac": 16,
      "hp": 97,
      "hpFormula": "15d8 + 30",
      "initBonus": 5,
      "speed": {
        "walk": 6,
        "fly": 12
      },
      "attrs": {
        "FOR": 16,
        "DES": 20,
        "CON": 14,
        "INT": 6,
        "SAB": 12,
        "CAR": 5
      },
      "skills": {
        "Percepção": 4,
        "Prestidigitação": 8,
        "Furtividade": 8
      },
      "resistances": [
        "Energia",
        "Psíquico"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Exaustão"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 14",
      "languages": "Entende Dialeto Obscuro e Umbral, mas não fala",
      "habitats": [
        "Planar (Plano das Sombras)",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Sobrevoo",
          "desc": "Não provoca ataques de oportunidade ao voar para fora do alcance inimigo."
        },
        {
          "name": "Sentido de Tesouro",
          "desc": "Fareja metais preciosos/gemas/joias em 18 m (1,5 km direção)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Garras, ou duas Garras e uma Mordida Furtiva."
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
          "name": "Mordida Furtiva",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d4+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 10 (2d4 + 5) Perfurante (ou furta item ≤4,5 kg solto não-arma, segurando-o no pescoço-braço)."
        }
      ],
      "lore": "Aberração cleptomaníaca alada com uma mão de seis dedos e boca na palma no lugar da cabeça que fareja joias e ouro."
    },
    {
      "id": "tob3_nullicorn",
      "source": "ToB3",
      "priority": 6,
      "name": "Nulicórnio",
      "en": "Nullicorn",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "5",
      "ac": 12,
      "hp": 105,
      "hpFormula": "14d10 + 28",
      "initBonus": 2,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 15,
        "INT": 11,
        "SAB": 17,
        "CAR": 16
      },
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Paralisado",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 36 m (cego além disso); Percepção passiva 13",
      "languages": "Celestial, Élfico, Silvestre, Telepatia 18 m",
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
          "name": "Evasão Mágica / Imunidade Limitada / Sentir Magia / Praga Nulificadora",
          "desc": "Evasão contra magias; fim do turno encerra efeitos mágicos em si; sente magia em 36 m; Praga faz perder 5 (2d4, +1d4/falha descanso) PV sempre que usa/veste magia (3 sucessos CON CD 13 curam)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Cascos e um Chifre do Vazio."
        },
        {
          "name": "Cascos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 11 (2d6 + 4) Concussão."
        },
        {
          "name": "Chifre do Vazio",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Energia",
          "save": "CON CD 13",
          "desc": "Acerto: 8 (1d8 + 4) Energia; TR CON CD 13 ou Praga Nulificadora."
        },
        {
          "name": "Espalhar Praga (Recarga 5–6)",
          "save": "CON CD 13",
          "dmg": "4d8",
          "dmgType": "Necrótico",
          "desc": "Raio 6 m: TR CON CD 13 ou 18 (4d8) Necrótico e Praga Nulificadora (metade sem praga)."
        }
      ],
      "lore": "Unicórnio corrompido por ermos arcanos que odeia magia, encerra efeitos mágicos sobre si e infecta conjuradores com alergia letal à magia."
    },
    {
      "id": "tob3_obsidian_ophidian",
      "source": "ToB3",
      "priority": 6,
      "name": "Ofídio de Obsidiana",
      "en": "Obsidian Ophidian",
      "size": "Enorme",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "5",
      "ac": 16,
      "hp": 136,
      "hpFormula": "13d12 + 52",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 15,
        "CON": 18,
        "INT": 5,
        "SAB": 12,
        "CAR": 7
      },
      "skills": {
        "Percepção": 4
      },
      "vulnerabilities": [
        "Concussão",
        "Frio"
      ],
      "resistances": [
        "Perfurante e Cortante não mágicos"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Inconsciente",
        "Caído"
      ],
      "senses": "Sentido Sísmico 18 m; Percepção passiva 14",
      "languages": "Ignan, Terran",
      "habitats": [
        "Montanha",
        "Planar (Fogo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Caminhante na Lava / Fragmentos Afiados / Rejuvenescimento Vulcânico",
          "desc": "Anda/nada em lava; sofrer Concussão causa 2 (1d4) Perf. em 1,5 m; regenera 10 PV/turno em contato com lava (Frio trava)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Mordidas, ou uma Mordida e uma Constrição."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "2d8+3",
          "dmgType": "Perfurante",
          "save": "CON CD 15",
          "desc": "Acerto: 12 (2d8 + 3) Perfurante; TR CON CD 15 ou lascas de obsidiana causam 5 (2d4) Perf./turno (Medicina CD 12 ou cura mágica remove)."
        },
        {
          "name": "Constrição",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 8 (2d4 + 3) Concussão; Grande/menor fica Agarrado (CD 15), Contido e sofre 5 (2d4) Cortante/turno (máx. 1)."
        },
        {
          "name": "Respingo de Lava (Recarga 4–6)",
          "save": "DES CD 15",
          "dmg": "6d6",
          "dmgType": "Fogo",
          "desc": "A até 1,5 m de lava, raio 6 m faz TR DES CD 15 ou 21 (6d6) Fogo (metade em sucesso)."
        }
      ],
      "lore": "Serpente elemental de vidro vulcânico que desliza sobre magma, estilhaça-se ao sofrer concussão e odeia qualquer criatura de água ou gelo."
    },
    {
      "id": "tob3_cunning_artisan_ogre",
      "source": "ToB3",
      "priority": 6,
      "name": "Ogro Artesão Astuto",
      "en": "Cunning Artisan Ogre",
      "size": "Grande",
      "type": "Gigante",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 14,
      "hp": 119,
      "hpFormula": "14d10 + 42",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 10,
        "CON": 17,
        "INT": 16,
        "SAB": 12,
        "CAR": 15
      },
      "saves": {
        "CON": 6,
        "INT": 6,
        "SAB": 4
      },
      "skills": {
        "Arcanismo": 8,
        "Enganação": 5,
        "Percepção": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Gigante",
      "habitats": [
        "Montanha",
        "Colina"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Proeza do Artesão / Sentir Magia",
          "desc": "Ativa itens mágicos de ação como Ação Bônus; sente magia em 36 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Machados de Batalha ou três Raios Arcanos."
        },
        {
          "name": "Machado de Batalha",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Cortante",
          "extraDmg": "1d8 Energia",
          "desc": "Acerto: 13 (2d8 + 4) ou 15 (2d10 + 4) Cortante mais 4 (1d8) Energia (mágico)."
        },
        {
          "name": "Raio Arcano",
          "atkType": "Mágico à Distância",
          "atkBonus": 6,
          "range": "18 m",
          "dmg": "2d8+3",
          "dmgType": "Energia",
          "desc": "Acerto: 12 (2d8 + 3) Energia."
        },
        {
          "name": "Amaldiçoar Item (Recarga 5–6)",
          "save": "CAR CD 15",
          "desc": "Item mágico a 18 m (portador faz TR CAR CD 15) fica amaldiçoado 1 min: Armadura (vuln. Conc./Perf./Cort.), Arma (bônus vira penalidade), Cajado/Varinha (efeito rebate em sucesso/25%) ou Anel/Maravilhoso (25%/rodada desliga 1d4 rodadas)."
        }
      ],
      "lore": "Ogro inteligente e artificioso que forja itens mágicos com maldições ocultas e sabota os equipamentos encantados dos adversários."
    },
    {
      "id": "tob3_rockchewer_ogre",
      "source": "ToB3",
      "priority": 6,
      "name": "Ogro Mastiga-Pedras",
      "en": "Rockchewer Ogre",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "5",
      "ac": 14,
      "hp": 126,
      "hpFormula": "12d12 + 48",
      "initBonus": -2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 21,
        "DES": 7,
        "CON": 18,
        "INT": 6,
        "SAB": 9,
        "CAR": 7
      },
      "skills": {
        "Atletismo": 10
      },
      "resistances": [
        "Concussão não mágica"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Gigante",
      "habitats": [
        "Montanha",
        "Colina",
        "Deserto"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Pancadas, ou uma Mordida e uma Pancada."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "3d8+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 18 (3d8 + 5) Concussão (dobro em estruturas de pedra)."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "3d6+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 15 (3d6 + 5) Concussão."
        },
        {
          "name": "Rocha",
          "atkType": "À Distância",
          "atkBonus": 8,
          "range": "18/72 m",
          "dmg": "3d10+5",
          "dmgType": "Concussão",
          "save": "FOR CD 15",
          "desc": "Acerto: 21 (3d10 + 5) Concussão; TR FOR CD 15 ou Caído."
        },
        {
          "name": "Mastigar Pedra / Rajada de Cascalho",
          "save": "DES CD 15",
          "dmg": "6d6",
          "dmgType": "Concussão",
          "desc": "Após Mastigar Pedra (último minuto), cospe cone 4,5 m: TR DES CD 15 ou 21 (6d6) Concussão (metade em sucesso)."
        }
      ],
      "bonusActions": [
        {
          "name": "Mastigada Rápida (Recarga 6)",
          "desc": "Usa Mastigar Pedra."
        }
      ],
      "reactions": [
        {
          "name": "Aparar Rocha",
          "desc": "TR DES CD 10 para apanhar rocha arremessada sem sofrer dano."
        }
      ],
      "lore": "Ogro de pele pétrea devorador de rochas e muralhas que cumprimenta desconhecidos arremessando pedregulhos por brincadeira."
    },
    {
      "id": "tob3_pustakam_rakshasa",
      "source": "ToB3",
      "priority": 6,
      "name": "Rakshasa Pustakam",
      "en": "Pustakam Rakshasa",
      "size": "Pequeno",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "5",
      "ac": 15,
      "hp": 91,
      "hpFormula": "14d6 + 42",
      "initBonus": 2,
      "speed": {
        "walk": 7.5,
        "climb": 6
      },
      "attrs": {
        "FOR": 12,
        "DES": 15,
        "CON": 16,
        "INT": 13,
        "SAB": 16,
        "CAR": 18
      },
      "skills": {
        "Enganação": 7,
        "Intuição": 6,
        "Furtividade": 5
      },
      "vulnerabilities": [
        "Perfurante de armas mágicas empunhadas por criaturas Boas"
      ],
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Infernal, Telepatia 18 m",
      "habitats": [
        "Urbano",
        "Planar (Nove Infernos)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Aparência Falsa (Objeto) / Imunidade Mágica Limitada",
          "desc": "Imóvel como objeto parece comum; imune a magias ≤2º (Vant. nas demais)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras ou usa Falsas Promessas duas vezes (pode trocar uma por Conjuração)."
        },
        {
          "name": "Garra (Corruptor)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d4+2",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Psíquico",
          "desc": "Acerto: 7 (2d4 + 2) Cortante mais 9 (2d8) Psíquico."
        },
        {
          "name": "Falsas Promessas",
          "save": "SAB CD 15",
          "dmg": "4d8",
          "dmgType": "Psíquico",
          "desc": "Alvo a 18 m: TR SAB CD 15 ou 18 (4d8) Psíquico e Enfeitiçado 1 min (Desv. contra encantamentos do pustakam; metade sem enfeitiçar)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 15, sem materiais/somáticos. À vontade: Detectar Pensamentos, Mãos Mágicas, Ilusão Menor. 3/dia cada: Comando, Sugestão."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar Forma",
          "desc": "Alterna entre objeto Miúdo e corruptor Pequeno."
        }
      ],
      "lore": "Rakshasa punido e rebaixado que se disfarça de livro ou estatueta para sussurrar tentações malignas aos mortais até recuperar seu posto."
    },
    {
      "id": "tob3_old_salt",
      "source": "ToB3",
      "priority": 6,
      "name": "Velho Lobo do Mar",
      "en": "Old Salt",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 15,
      "hp": 117,
      "hpFormula": "18d8 + 36",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 13,
        "DES": 16,
        "CON": 15,
        "INT": 10,
        "SAB": 14,
        "CAR": 10
      },
      "saves": {
        "SAB": 3
      },
      "skills": {
        "Atletismo": 4,
        "Acrobacia": 6,
        "Furtividade": 6,
        "Sobrevivência": 5
      },
      "resistances": [
        "Necrótico"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Os idiomas que conhecia em vida",
      "habitats": [
        "Costa",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Rejuvenescimento Costeiro / Marinheiro Experiente",
          "desc": "Ressurge em 13 dias na praia próxima aos acusadores enquanto vivos/nome manchado; Vantagem em Atletismo/Acrobacia em navios."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Pancadas Ressecantes."
        },
        {
          "name": "Pancada Ressecante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Necrótico",
          "save": "CON CD 15",
          "desc": "Acerto: 12 (2d8 + 3) Concussão + 7 (2d6) Necrótico; TR CON CD 15 ou reduz PV máx. pelo Necrótico."
        },
        {
          "name": "Onda de Água Salgada (Recarga 5–6)",
          "save": "DES CD 15",
          "dmg": "6d6",
          "dmgType": "Concussão",
          "desc": "Cone 9 m: TR DES CD 15 ou 21 (6d6) Concussão e sufocando (TR CON CD 15/turno tosse água; metade sem sufocar)."
        }
      ],
      "bonusActions": [
        {
          "name": "Ação Ardilosa",
          "desc": "Realiza Correr, Desengajar ou Esconder-se."
        }
      ],
      "lore": "Marinheiro injustamente condenado à prancha que retorna a cada 13 dias até matar seus falsos acusadores ou ter seu nome limpo em público."
    },
    /* === ENTREGA 29: Tome of Beasts 3 (Parte 6 + Apêndice NPCs) === */
    {
      "id": "tob3_wind_acolyte",
      "source": "ToB3",
      "priority": 6,
      "name": "Acólito do Vento",
      "en": "Wind Acolyte",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Qualquer Raça",
      "alignment": "Neutro",
      "cr": "5",
      "ac": 15,
      "hp": 105,
      "hpFormula": "14d8 + 42",
      "initBonus": 5,
      "speed": {
        "walk": 9,
        "fly": 15
      },
      "attrs": {
        "FOR": 10,
        "DES": 20,
        "CON": 16,
        "INT": 12,
        "SAB": 18,
        "CAR": 10
      },
      "saves": {
        "DES": 8,
        "SAB": 7
      },
      "skills": {
        "Acrobacia": 8,
        "Percepção": 7,
        "Sobrevivência": 7
      },
      "resistances": [
        "Frio",
        "Elétrico"
      ],
      "senses": "Percepção às Cegas 18 m (só no ar); Percepção passiva 17",
      "languages": "Auran + quaisquer dois idiomas",
      "habitats": [
        "Montanha",
        "Planar (Plano Elemental do Ar)"
      ],
      "treasure": "Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Armas de Ar (2 acertos no mesmo alvo: TR FOR CD 15 ou empurrado 4,5 m)."
        },
        {
          "name": "Arma de Ar",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d6+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 12 (2d6 + 5) Concussão, Perfurante ou Cortante (mágica; sem Desv. em alcance longo)."
        },
        {
          "name": "Repreensão do Vento (Recarga 6)",
          "save": "CON CD 15",
          "desc": "Alvo a 18 m: TR CON CD 15 ou tem todo o ar sugado dos pulmões e sufoca por 1 min."
        }
      ],
      "reactions": [
        {
          "name": "Vento Amparador / Deriva",
          "desc": "Amortece queda de até 5 alvos em 18 m (18 m/rodada, sem dano); ou quando alguém entra a 4,5 m, voa 7,5 m."
        }
      ],
      "lore": "Místico de monastérios flutuantes que conjura armas efêmeras de vento, amortece quedas e arranca o ar dos pulmões inimigos."
    },
    {
      "id": "tob3_warlock_of_the_genie_lord",
      "source": "ToB3",
      "priority": 6,
      "name": "Bruxo do Senhor Gênio",
      "en": "Warlock of the Genie Lord",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Qualquer Raça",
      "alignment": "Qualquer Alinhamento",
      "cr": "5",
      "ac": 15,
      "hp": 78,
      "hpFormula": "12d8 + 24",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 14,
        "INT": 12,
        "SAB": 13,
        "CAR": 19
      },
      "saves": {
        "CON": 5,
        "CAR": 7
      },
      "skills": {
        "Acrobacia": 6,
        "Intimidação": 7,
        "Natureza": 4
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo",
        "Elétrico",
        "Trovão"
      ],
      "senses": "Percepção passiva 11",
      "languages": "Comum, Primordial",
      "habitats": [
        "Deserto",
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Explosões Elementais ou duas Adagas (pode trocar uma por Conjuração)."
        },
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 6,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Fogo",
          "desc": "Acerto: 5 (1d4 + 3) Perfurante mais 10 (3d6) Ácido, Frio, Fogo, Elétrico ou Trovão."
        },
        {
          "name": "Explosão Elemental",
          "atkType": "Mágico Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "1,5 m",
          "range": "36 m",
          "dmg": "3d6+4",
          "dmgType": "Fogo",
          "desc": "Acerto: 14 (3d6 + 4) Ácido, Frio, Fogo, Elétrico ou Trovão."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 15. À vontade: Levitação, Respirar na Água. 3/dia cada: Escudo de Fogo, Voo, Lufada de Vento. 1/dia cada: Conjurar Elementais Menores (ação), Muralha de Pedra."
        }
      ],
      "reactions": [
        {
          "name": "Favor do Senhor Gênio",
          "desc": "Ao sofrer Ácido/Frio/Fogo/Elétrico/Trovão ganha Vantagem na próx. Explosão Elemental do mesmo tipo."
        }
      ],
      "lore": "Pactuário altivo de lordes djinni e efreeti resistente aos cinco elementos que devolve danos elementais em explosões com Vantagem."
    },
    {
      "id": "tob3_trollkin_ragecaster",
      "source": "ToB3",
      "priority": 6,
      "name": "Conjurador Furioso Trollkin",
      "en": "Trollkin Ragecaster",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Trollkin",
      "alignment": "Caótico e Neutro",
      "cr": "5",
      "ac": 15,
      "hp": 112,
      "hpFormula": "15d8 + 45",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 17,
        "INT": 9,
        "SAB": 14,
        "CAR": 18
      },
      "saves": {
        "CON": 6
      },
      "skills": {
        "Arcanismo": 2,
        "Percepção": 5,
        "Intimidação": 7
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Comum, Trollkin",
      "habitats": [
        "Ártico",
        "Montanha",
        "Planície"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Garras Brutais / Resistência à Magia (Fora de Fúria) / Regeneração",
          "desc": "Fora de fúria tem +1d8 na Garra e Resistência à Magia; regenera 10 PV/turno (Ácido/Fogo trava); +1 CA (incluso)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras ou duas Rajadas Elementais."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "3d8+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 16 (3d8 + 3) Cortante (ou 12 [2d8 + 3] durante Conjuração Furiosa)."
        },
        {
          "name": "Rajada Elemental (Conjuração Furiosa)",
          "atkType": "Mágico à Distância",
          "atkBonus": 7,
          "range": "36 m",
          "dmg": "3d6+4",
          "dmgType": "Fogo",
          "desc": "Acerto: 14 (3d6 + 4) Frio, Fogo, Elétrico ou Trovão."
        },
        {
          "name": "Conjuração (Conjuração Furiosa)",
          "desc": "Carisma, CD 15, sem materiais. À vontade: Onda Trovejante. 3/dia cada: Convocar Relâmpagos, Bola de Fogo. 1/dia: Escudo de Fogo."
        }
      ],
      "bonusActions": [
        {
          "name": "Conjuração Furiosa (3/Dia)",
          "desc": "Por 1 min ganha voo 18 m, Rajada Elemental e Conjuração, mas tem Desv. em TR SAB."
        }
      ],
      "lore": "Trollkin de temperamento explosivo que levita em fúria elemental sob a lua de sangue disparando relâmpagos e bolas de fogo."
    },
    {
      "id": "tob3_starving_specter",
      "source": "ToB3",
      "priority": 6,
      "name": "Espectro Faminto",
      "en": "Starving Specter",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "5",
      "ac": 13,
      "hp": 90,
      "hpFormula": "12d8 + 36",
      "initBonus": 3,
      "speed": {
        "walk": 0,
        "fly": 12
      },
      "attrs": {
        "FOR": 10,
        "DES": 17,
        "CON": 16,
        "INT": 11,
        "SAB": 14,
        "CAR": 13
      },
      "saves": {
        "CON": 6,
        "SAB": 5
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 6
      },
      "vulnerabilities": [
        "Psíquico"
      ],
      "resistances": [
        "Frio",
        "Fogo",
        "Elétrico",
        "Trovão",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Ácido",
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Cego",
        "Exaustão",
        "Amedrontado",
        "Agarrado",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído",
        "Contido"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Os idiomas que conhecia em vida",
      "habitats": [
        "Urbano",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil (sofre 5 [1d10] Energia se terminar turno dentro de objeto)."
        },
        {
          "name": "Aura dos Esquecidos / Semblante Perturbador / Visão Etérea",
          "desc": "Bestas/Humanoides em 3 m têm Desv. em TR; em 9 m faz TR SAB CD 14 ou 7 (2d6) Psíquico e Amedrontado 1 turno (pode desviar olhar); vê 18 m no Etéreo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e um Braço Laminado."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Necrótico",
          "desc": "Acerto: 8 (2d4 + 3) Perfurante + 3 (1d6) Necrótico (+7 [2d6] Necrótico se viu alguém se curar)."
        },
        {
          "name": "Braço Laminado",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 10 (2d6 + 3) Cortante (atinge alvos no Plano Etéreo ou Material)."
        }
      ],
      "lore": "Espírito de pescoço quebrado com vários rostos atormentados nascido do esquecimento familiar que devora a vitalidade dos vivos."
    },
    {
      "id": "tob3_trollkin_ironmonger",
      "source": "ToB3",
      "priority": 6,
      "name": "Ferreiro de Guerra Trollkin",
      "en": "Trollkin Ironmonger",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Trollkin",
      "alignment": "Neutro",
      "cr": "5",
      "ac": 19,
      "hp": 105,
      "hpFormula": "14d8 + 42",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 13,
        "CON": 17,
        "INT": 11,
        "SAB": 12,
        "CAR": 9
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum, Trollkin",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Regeneração / Pele Grossa",
          "desc": "Recupera 5 PV/turno (Ácido/Fogo trava); +1 CA (incluso)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Espada Grande e duas Pancadas, ou três Machados de Arremesso."
        },
        {
          "name": "Espada Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 11 (2d6 + 4) Cortante."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 8 (1d8 + 4) Concussão."
        },
        {
          "name": "Machado de Arremesso",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 6,
          "reach": "1,5 m",
          "range": "9/18 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (1d6 + 4) Cortante."
        }
      ],
      "reactions": [
        {
          "name": "Contra-Ataque Inabalável",
          "save": "FOR CD 15",
          "desc": "Quem errar ataque corpo a corpo a 1,5 m faz TR FOR CD 15 ou cai Caído."
        }
      ],
      "lore": "Vanguarda blindado dos clãs trollkin do deserto trajando placas forjadas pelas próprias mãos."
    },
    {
      "id": "tob3_vorthropod",
      "source": "ToB3",
      "priority": 6,
      "name": "Vortrópode",
      "en": "Vorthropod",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "5",
      "ac": 15,
      "hp": 127,
      "hpFormula": "15d8 + 60",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "swim": 9,
        "climb": 6
      },
      "attrs": {
        "FOR": 16,
        "DES": 10,
        "CON": 19,
        "INT": 3,
        "SAB": 12,
        "CAR": 3
      },
      "skills": {
        "Furtividade": 6
      },
      "resistances": [
        "Cortante",
        "Perfurante"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Montanha",
        "Planar (Fogo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Preso à Lava / Carapaça Fundida / Camuflagem na Lava",
          "desc": "Fora de lava/sem dano Fogo endurece (CA 18, desl. 6 m, vuln. Concussão; >4 h hiberna em basalto); fundida causa 7 (2d6) Fogo ao toque/golpe a 1,5 m; Vant. Furtividade em lava."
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
          "dmg": "2d4+3",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Fogo",
          "desc": "Acerto: 8 (2d4 + 3) Concussão mais 7 (2d6) Fogo."
        },
        {
          "name": "Tapa Caudal Fundido (Recarga 4–6)",
          "save": "DES CD 14",
          "dmg": "8d6",
          "dmgType": "Fogo",
          "desc": "Raio 4,5 m: TR DES CD 14 ou 28 (8d6) Fogo (metade em sucesso)."
        }
      ],
      "lore": "Lagosta vulcânica couraçada de lava que se finge de pedra segura em rios de magma e endurece em basalto se ficar fria."
    },
    {
      "id": "tob3_waterkledde",
      "source": "ToB3",
      "priority": 6,
      "name": "Waterkledde",
      "en": "Waterkledde",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "5",
      "ac": 14,
      "hp": 123,
      "hpFormula": "13d10 + 52",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "fly": 12,
        "swim": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 15,
        "CON": 18,
        "INT": 10,
        "SAB": 12,
        "CAR": 14
      },
      "saves": {
        "CAR": 5
      },
      "skills": {
        "Atletismo": 7,
        "Enganação": 5,
        "Furtividade": 5
      },
      "resistances": [
        "Frio",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum",
      "habitats": [
        "Costa",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Prender Respiração",
          "desc": "Prende a respiração por 15 minutos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um Bico e duas Garras (acertar ambas as Garras em Médio/menor o Agarra [CD 15] e Contém com acertos automáticos de Bico)."
        },
        {
          "name": "Bico",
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
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 11 (2d6 + 4) Cortante."
        },
        {
          "name": "Chamado Aterrorizante (Recarga 5–6)",
          "save": "SAB CD 15",
          "dmg": "5d8",
          "dmgType": "Psíquico",
          "desc": "Cone 9 m ('Kludde! Kledde! Kleure!'): TR SAB CD 15 ou 22 (5d8) Psíquico e Amedrontado 1 min (metade sem amedrontar)."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar Forma / Velocidade Sobrenatural",
          "desc": "Alterna para Besta Pequena/Média (sempre olhos verdes); ou realiza Correr/Desengajar."
        }
      ],
      "lore": "Corruptor metamorfo de olhos verdes brilhantes que se finge de gatinho ou cavalo perdido à beira de rios para afogar viajantes."
    },
    /* === ENTREGA 30: Creature Codex Revised (Parte 1) === */
    {
      "id": "cc_aatxe",
      "source": "CC",
      "priority": 7,
      "name": "Aatxe",
      "en": "Aatxe",
      "size": "Grande",
      "type": "Celestial",
      "tag": "Metamorfo",
      "alignment": "Leal e Bom",
      "cr": "5",
      "ac": 14,
      "hp": 105,
      "hpFormula": "10d10 + 50",
      "initBonus": 1,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 22,
        "DES": 12,
        "CON": 20,
        "INT": 10,
        "SAB": 12,
        "CAR": 14
      },
      "skills": {
        "Atletismo": 9,
        "Intimidação": 5
      },
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado"
      ],
      "senses": "Percepção passiva 12",
      "languages": "Entende todos (fala frases simples em forma humanoide)",
      "habitats": [
        "Colina",
        "Planície",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Investida / Conhecer Pensamentos / Metamorfo",
          "desc": "Investida 6 m+; lê pensamentos superficiais a 9 m sem limite; polimorfa em humanoide masculino Médio."
        }
      ],
      "actions": [
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "3d8+6",
          "dmgType": "Perfurante",
          "desc": "Acerto: 19 (3d8 + 6) Perfurante (+9 [2d8] e TR FOR CD 15 ou Caído após Investida 6 m+)."
        },
        {
          "name": "Patear o Chão",
          "save": "SAB CD 15",
          "desc": "Raio 9 m: TR SAB CD 15 ou Amedrontado 1 min (imune 24h após passar)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Detectar",
          "cost": 1,
          "desc": "Faz um teste de Sabedoria (Percepção)."
        },
        {
          "name": "Chifrada (2 Ações)",
          "cost": 2,
          "desc": "Faz um ataque de Chifrada."
        },
        {
          "name": "Baluarte (3 Ações)",
          "cost": 3,
          "desc": "O próx. ataque contra um aliado a 1,5 m atinge o aatxe em seu lugar."
        }
      ],
      "lairActions": [
        {
          "name": "Lama Pegajosa",
          "desc": "Raio 6 m a 36 m vira terreno difícil: TR DES CD 15 ou Contido (ação FOR CD 15 liberta)."
        },
        {
          "name": "Vínculo Carmesim",
          "desc": "Alvo a 9 m (TR SAB CD 15): divide dano igualmente entre alvo e aatxe (res. a todo outro dano)."
        },
        {
          "name": "Partículas Celestiais",
          "desc": "Inimigos em 6 m: TR DES CD 15 ou iluminados 3 m (sem invisibilidade, Vantagem em ataques contra eles)."
        }
      ],
      "lore": "Touro celestial carmesim enviado para proteger aldeias piedosas, podendo assumir forma de viajante humanoide e ler pensamentos superficiais."
    },
    {
      "id": "cc_centaur_chieftain",
      "source": "CC",
      "priority": 7,
      "name": "Chefe Centauro",
      "en": "Centaur Chieftain",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "5",
      "ac": 16,
      "hp": 110,
      "hpFormula": "17d8 + 34",
      "initBonus": 1,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 19,
        "DES": 12,
        "CON": 14,
        "INT": 9,
        "SAB": 14,
        "CAR": 14
      },
      "saves": {
        "DES": 4,
        "CON": 5,
        "SAB": 5,
        "CAR": 5
      },
      "skills": {
        "Atletismo": 7,
        "Percepção": 5,
        "Sobrevivência": 5
      },
      "senses": "Percepção passiva 15",
      "languages": "Centauro, Comum, Silvestre",
      "habitats": [
        "Planície",
        "Floresta"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Investida",
          "desc": "+14 (4d6) Perfurante no Pique após mover 9 m em linha reta."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um Pique e um Cascos, ou dois Arcos Longos."
        },
        {
          "name": "Pique",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "1d10+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 9 (1d10 + 4) Perfurante (+14 [4d6] após Investida 9 m+)."
        },
        {
          "name": "Cascos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 11 (2d6 + 4) Concussão."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "45/180 m",
          "dmg": "1d8+1",
          "dmgType": "Perfurante",
          "desc": "Acerto: 5 (1d8 + 1) Perfurante."
        },
        {
          "name": "Liderança (1/Descanso) / Golpe Empinado (Recarga 5–6)",
          "save": "DES CD 15",
          "dmg": "8d6",
          "dmgType": "Concussão",
          "desc": "Liderança (+1d4 a aliados em 9 m por 1 min); ou Golpe Empinado (raio 4,5 m: TR DES CD 15 ou 28 [8d6] Concussão, metade em sucesso; -2 CA 1 turno)."
        }
      ],
      "lore": "Líder impetuoso de tribos centauras apaixonado por saques e bebidas fortes que esmaga linhas inimigas com golpes empinados."
    },
    {
      "id": "cc_cipactli",
      "source": "CC",
      "priority": 7,
      "name": "Demônio, Cipactli",
      "en": "Cipactli",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "5",
      "ac": 15,
      "hp": 78,
      "hpFormula": "12d8 + 24",
      "initBonus": 2,
      "speed": {
        "walk": 6,
        "swim": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 14,
        "INT": 10,
        "SAB": 10,
        "CAR": 10
      },
      "skills": {
        "Furtividade": 5
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Elétrico"
      ],
      "immunities": [
        "Frio",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Primordial",
      "habitats": [
        "Pântano",
        "Subaquático",
        "Planar (Abismo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Camuflagem Subaquática",
          "desc": "Vantagem em Furtividade submerso."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Mordidas (acertar ambas em Médio/menor o Agarra [CD 14] e usa Abraço Devorador)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 7 (1d8 + 3) Perfurante."
        },
        {
          "name": "Abraço Devorador",
          "desc": "Devora alvo agarrado (máx. 1 Médio/menor; Cego, Contido, cobertura total, 14 [4d6] Perf./turno; ação FOR CD 14 retira)."
        },
        {
          "name": "Canção de Ninar Ancestral (Recarga 5–6)",
          "save": "CAR CD 14",
          "desc": "Raio 30 m (exceto Constructos/Mortos-Vivos): TR CAR CD 14 ou adormece Inconsciente 10 min."
        }
      ],
      "bonusActions": [
        {
          "name": "Passo na Água",
          "desc": "Liquefaz-se e teleporta 6 m para espaço conectado por água ou umidade."
        }
      ],
      "lore": "Demônio anfíbio primordial coberto de mandíbulas nas articulações que bota ovos em presas abatidas e canta canções soporíferas."
    },
    {
      "id": "cc_spree_demon",
      "source": "CC",
      "priority": 7,
      "name": "Demônio, Farra Sangrenta",
      "en": "Spree",
      "size": "Pequeno",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "5",
      "ac": 15,
      "hp": 91,
      "hpFormula": "14d6 + 42",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 17,
        "CON": 16,
        "INT": 10,
        "SAB": 8,
        "CAR": 15
      },
      "saves": {
        "DES": 6,
        "SAB": 2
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
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Abissal, Comum, Gnômico",
      "habitats": [
        "Urbano",
        "Planar (Abismo)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Fúria Espumante / Loucura da Farra",
          "desc": "Vant. em ataques se outro Spree acertou no último minuto; alvo confuso que abater alguém faz TR SAB CD 14 ou sofre loucura curta/longa."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras (acertar ambas no mesmo alvo: TR SAB CD 14 ou Amedrontado 1 min acreditando ter encolhido — sofre +7 [2d6] Psíquico e causa metade do dano)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "extraDmg": "3d6 Veneno",
          "save": "CON CD 14",
          "desc": "Acerto: 6 (1d6 + 3) Cortante + 10 (3d6) Veneno; TR CON CD 14 ou sob Confusão 1 min (imune 24h após passar)."
        }
      ],
      "lore": "Gnomo assassino renascido como demônio instigador de carnificina urbana que infecta vítimas com confusão e loucura homicida."
    },
    {
      "id": "cc_cueyatl_moon_priest",
      "source": "CC",
      "priority": 7,
      "name": "Sacerdote da Lua Cueyatl",
      "en": "Cueyatl Moon Priest",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "5",
      "ac": 13,
      "hp": 81,
      "hpFormula": "18d6 + 18",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "climb": 6,
        "swim": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 12,
        "CON": 12,
        "INT": 10,
        "SAB": 16,
        "CAR": 12
      },
      "saves": {
        "CON": 4
      },
      "skills": {
        "Medicina": 6,
        "Percepção": 6,
        "Religião": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Comum, Cueyatl",
      "habitats": [
        "Floresta",
        "Costa",
        "Pântano"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Camuflagem na Selva / Escorregadio / Salto Parado",
          "desc": "Vant. Furtividade na selva e para escapar de agarrões; salta 6 m distância / 3 m altura."
        }
      ],
      "actions": [
        {
          "name": "Maça Estrela",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d8",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "desc": "Acerto: 4 (1d8) Perfurante mais 7 (2d6) Veneno."
        },
        {
          "name": "Frio da Noite (Recarga 5–6)",
          "save": "CON CD 13",
          "dmg": "3d10",
          "dmgType": "Frio",
          "desc": "Dissipa luz mágica em 9 m; inimigos sem cobertura total fazem TR CON CD 13 ou 16 (3d10) Frio (metade em sucesso)."
        },
        {
          "name": "Conjuração",
          "desc": "Clérigo 5º, Sabedoria CD 14, +6 ataque. Truques: Orientação, Resistência, Chama Sagrada, Estabilizar. 1º (4): Perdição, Curar Ferimentos, Proteção contra o Bem e Mal. 2º (3): Imobilizar Pessoa, Silêncio, Arma Espiritual. 3º (2): Rogar Maldição, Guardiões Espirituais."
        }
      ],
      "lore": "Sacerdote lunar de alto escalão da teocracia cueyatl que apaga fontes de luz e congela inimigos com magia lunar."
    },
    {
      "id": "cc_dark_voice",
      "source": "CC",
      "priority": 7,
      "name": "Voz Sombria",
      "en": "Dark Voice",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Povo Sombrio",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 16,
      "hp": 91,
      "hpFormula": "14d8 + 28",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 10,
        "CON": 15,
        "INT": 11,
        "SAB": 16,
        "CAR": 18
      },
      "skills": {
        "Intimidação": 7,
        "Persuasão": 7
      },
      "senses": "Percepção às Cegas 18 m; Percepção passiva 13",
      "languages": "Comum, Umbral",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Devoção Sombria / Regeneração",
          "desc": "Vant. contra Enfeitiçado/Amedrontado; regenera 5 PV/turno na meia-luz ou escuridão."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Maça."
        },
        {
          "name": "Maça",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Frio",
          "desc": "Acerto: 5 (1d6 + 2) Concussão mais 7 (2d6) Frio."
        },
        {
          "name": "Besta Pesada",
          "atkType": "À Distância",
          "atkBonus": 3,
          "range": "30/120 m",
          "dmg": "1d10",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Frio",
          "desc": "Acerto: 5 (1d10) Perfurante mais 7 (2d6) Frio."
        },
        {
          "name": "Sussurros da Sombra (Recarga 5–6)",
          "save": "CAR CD 15",
          "dmg": "3d8",
          "dmgType": "Psíquico",
          "desc": "Raio 9 m vira meia-luz 1 turno (só sol clareia); não-povo sombrio faz TR CAR CD 15 ou 13 (3d8) Psíquico e Amedrontado 1 turno."
        }
      ],
      "lore": "Líder cego do povo sombrio que sacrificou ambos os olhos às trevas para regenerar nas sombras e sussurrar pavor em Umbral."
    },
    /* === ENTREGA 31: Creature Codex Revised (Parte 2) === */
    {
      "id": "cc_dream_wraith",
      "source": "CC",
      "priority": 7,
      "name": "Aparição Onírica",
      "en": "Dream Wraith",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 14,
      "hp": 52,
      "hpFormula": "7d8 + 21",
      "initBonus": 4,
      "speed": {
        "walk": 0,
        "fly": 18
      },
      "attrs": {
        "FOR": 6,
        "DES": 18,
        "CON": 17,
        "INT": 12,
        "SAB": 15,
        "CAR": 16
      },
      "skills": {
        "Furtividade": 7
      },
      "vulnerabilities": [
        "Psíquico"
      ],
      "resistances": [
        "Ácido",
        "Concussão",
        "Frio",
        "Fogo",
        "Elétrico",
        "Perfurante",
        "Cortante",
        "Trovão"
      ],
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum",
      "habitats": [
        "Urbano",
        "Planar (Plano Etéreo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil (sofre 5 [1d10] Energia se terminar turno dentro de objeto)."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Criar Aparição",
          "desc": "Humanoide morto por ela ergue-se em 1 h como Aparição sob seu controle."
        }
      ],
      "actions": [
        {
          "name": "Toque do Sono",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Psíquico",
          "save": "CAR CD 14",
          "desc": "Acerto: 11 (2d6 + 4) Psíquico; TR CAR CD 14 ou cai Inconsciente."
        },
        {
          "name": "Roubar Sonhos",
          "save": "CON CD 14",
          "desc": "Alvo adormecido/Inconsciente a 1,5 m: TR CON CD 14 ou cai a 0 PV (aparição ganha PV perdidos como PV temp. por 1 h)."
        }
      ],
      "reactions": [
        {
          "name": "Olhar do Sonhador",
          "save": "SAB CD 14",
          "desc": "Criatura iniciando turno em 9 m vê seu ente querido falecido: TR SAB CD 14 ou Atordoado 1 turno."
        }
      ],
      "lore": "Espírito nascido de alguém morto durante um sonho intenso que assume a face de entes falecidos para sufocar sonhadores e erguer aparições."
    },
    {
      "id": "cc_shadow_fey_knight_of_the_road",
      "source": "CC",
      "priority": 7,
      "name": "Cavaleiro da Estrada Feérico das Sombras",
      "en": "Knight of the Road",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Elfo",
      "alignment": "Leal e Mau",
      "cr": "5",
      "ac": 16,
      "hp": 117,
      "hpFormula": "18d8 + 36",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 18,
        "CON": 14,
        "INT": 14,
        "SAB": 12,
        "CAR": 16
      },
      "saves": {
        "DES": 7,
        "CON": 5,
        "SAB": 4,
        "CAR": 6
      },
      "skills": {
        "Arcanismo": 5,
        "Natureza": 5,
        "Percepção": 4,
        "Furtividade": 7,
        "Sobrevivência": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Élfico, Umbral",
      "habitats": [
        "Planar (Plano das Sombras)",
        "Floresta"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Ancestralidade Feérica",
          "desc": "Vantagem em salvaguardas contra Enfeitiçado e imune a sono mágico."
        },
        {
          "name": "Visão Aguçada",
          "desc": "Vantagem em testes de Percepção que dependam da visão."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Viajante das Trevas",
          "desc": "Vantagem em Arcanismo sobre estradas/magias das sombras."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Espadas Longas ou dois Arcos Curtos."
        },
        {
          "name": "Espada Longa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 6 (1d8 + 2) ou 7 (1d10 + 2) Cortante."
        },
        {
          "name": "Lança de Montaria",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "1d12+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 8 (1d12 + 2) Perfurante."
        },
        {
          "name": "Arco Curto",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "24/96 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "save": "CON CD 15",
          "desc": "Acerto: 7 (1d6 + 4) Perfurante; TR CON CD 15 ou Envenenado 1 min."
        }
      ],
      "bonusActions": [
        {
          "name": "Viajante das Sombras (3/Dia) / Obscurecer o Caminho (1/Dia)",
          "desc": "Teleporta 9 m nas sombras; ou trava uma Estrada das Sombras em loop para alvo a 30 m por 2d8 dias."
        }
      ],
      "lore": "Nobre menor das sombras que patrulha e cobra pedágios sangrentos nas Estradas das Sombras, fechando portais contra desafetos."
    },
    {
      "id": "cc_spawn_of_parzelon",
      "source": "CC",
      "priority": 7,
      "name": "Cria de Parzelon",
      "en": "Spawn of Parzelon",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "5",
      "ac": 16,
      "hp": 82,
      "hpFormula": "15d8 + 15",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 18,
        "CON": 13,
        "INT": 12,
        "SAB": 10,
        "CAR": 15
      },
      "saves": {
        "DES": 7,
        "CON": 4,
        "SAB": 3,
        "CAR": 5
      },
      "skills": {
        "Enganação": 5,
        "Intuição": 6,
        "Percepção": 6,
        "Furtividade": 10
      },
      "resistances": [
        "Frio"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m, Visão Verdadeira 18 m; Percepção passiva 16",
      "languages": "Infernal, Telepatia 36 m",
      "habitats": [
        "Planar (Nove Infernos)",
        "Urbano"
      ],
      "treasure": "Individual",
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
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Visão Diabólica",
          "desc": "Escuridão mágica não impede sua Visão no Escuro."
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
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 5 (1d6 + 2) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Necrótico",
          "desc": "Acerto: 5 (1d6 + 2) Cortante + 7 (2d6) Necrótico (Bote 6 m+: TR FOR CD 16 ou Caído, Mordida bônus)."
        },
        {
          "name": "Rugido Tranquilo (Recarga 4–6)",
          "save": "CON CD 15",
          "desc": "Não-diabos em 6 m: TR CON CD 15 ou Enfeitiçado 1 min."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 13, sem materiais. À vontade: Disfarçar-se. 3/dia: Recuo Acelerado."
        }
      ],
      "lore": "Filha infernal com feições de leoa nascida de linhagens mortais corrompidas que serve os esquemas de seu pai Parzelon."
    },
    {
      "id": "cc_derro_speaker_to_the_darkness",
      "source": "CC",
      "priority": 7,
      "name": "Derro Arauto da Escuridão",
      "en": "Speaker to the Darkness",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Derro",
      "alignment": "Caótico e Mau",
      "cr": "5",
      "ac": 16,
      "hp": 135,
      "hpFormula": "18d6 + 72",
      "initBonus": 3,
      "speed": {
        "walk": 7.5
      },
      "attrs": {
        "FOR": 11,
        "DES": 16,
        "CON": 18,
        "INT": 10,
        "SAB": 9,
        "CAR": 18
      },
      "saves": {
        "DES": 6,
        "CAR": 7
      },
      "skills": {
        "Percepção": 2
      },
      "vulnerabilities": [
        "Radiante"
      ],
      "conditionImmunities": [
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Abissal, Dialeto Obscuro, Subcomum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Bênção do Morcego",
          "desc": "Alvo atingido por qualquer ataque faz TR SAB CD 15 ou fica Amedrontado até início do próx. turno do arauto."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Cajados ou duas Fundas."
        },
        {
          "name": "Cajado",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d6",
          "dmgType": "Concussão",
          "extraDmg": "2d8 Necrótico",
          "desc": "Acerto: 3 (1d6) ou 4 (1d8) Concussão mais 9 (2d8) Necrótico (+ TR SAB CD 15 ou Amedrontado 1 turno)."
        },
        {
          "name": "Funda",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "9/36 m",
          "dmg": "1d6+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 6 (1d6 + 3) Concussão (+ TR SAB CD 15 ou Amedrontado 1 turno)."
        },
        {
          "name": "Trazidos do Além (Recarga 5–6)",
          "desc": "Conjura até 3 Lívidos a 9 m (imune ao Fedor deles; máx. 3 ativos)."
        },
        {
          "name": "Extinguir Luz (1/Descanso)",
          "desc": "Esfera 4,5 m a 18 m de escuridão mágica impondo Desv. em salvaguardas dentro (ele e lívidos imunes)."
        }
      ],
      "lore": "Sacerdote derro do culto do morcego de Camazotz trajando manto de pele esfolada e invocando lívidos nas trevas."
    },
    {
      "id": "cc_moon_drake",
      "source": "CC",
      "priority": 7,
      "name": "Draco Lunar",
      "en": "Moon Drake",
      "size": "Médio",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro",
      "cr": "5",
      "ac": 15,
      "hp": 76,
      "hpFormula": "9d8 + 36",
      "initBonus": 5,
      "speed": {
        "walk": 7.5,
        "fly": 30
      },
      "attrs": {
        "FOR": 10,
        "DES": 20,
        "CON": 19,
        "INT": 13,
        "SAB": 18,
        "CAR": 14
      },
      "skills": {
        "Arcanismo": 4,
        "Intuição": 7
      },
      "conditionImmunities": [
        "Paralisado",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 14",
      "languages": "Celestial, Comum, Dracônico",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Saliva Curativa / Ligado à Lua",
          "desc": "Saliva cura licantropia; Lua Cheia dá res. não mágica e +1d6 Radiante; Lua Nova dá vuln. Conc./Perf./Cort."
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
          "dmg": "2d6+5",
          "dmgType": "Perfurante",
          "extraDmg": "1d10 Radiante",
          "desc": "Acerto: 12 (2d6 + 5) Perfurante + 5 (1d10) Radiante (reverte metamorfos por 1d4 rodadas)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d6+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 8 (1d6 + 5) Cortante."
        },
        {
          "name": "Mordiscada Lunar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "0",
          "dmgType": "Radiante",
          "save": "CON CD 15",
          "desc": "Licantropo afligido faz TR CON CD 15 (pode falhar) ou é curado instantaneamente da licantropia."
        },
        {
          "name": "Feixe Lunar (Recarga 5–6)",
          "save": "CON CD 15",
          "dmg": "6d10",
          "dmgType": "Radiante",
          "desc": "Linha 18×1,5 m: TR CON CD 15 (Desv. metamorfos) ou 33 (6d10) Radiante e reverte metamorfo 1d4 rodadas (metade sem reverter)."
        }
      ],
      "reactions": [
        {
          "name": "Forma de Luar",
          "desc": "Ao sofrer dano ou ficar Contido vira luz incorpórea 1 turno (res. Frio/Fogo/Elétrico, imune a ataques não mágicos, passa por 2,5 cm e vidro)."
        }
      ],
      "lore": "Draco tímido e etéreo cuja saliva é luar líquido capaz de curar licantropia e que se dissolve em luz pura quando ameaçado."
    },
    {
      "id": "cc_dvarapala",
      "source": "CC",
      "priority": 7,
      "name": "Dvarapala",
      "en": "Dvarapala",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "",
      "alignment": "Qualquer Alinhamento",
      "cr": "5",
      "ac": 14,
      "hp": 136,
      "hpFormula": "13d12 + 52",
      "initBonus": -1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 8,
        "CON": 18,
        "INT": 10,
        "SAB": 16,
        "CAR": 9
      },
      "saves": {
        "FOR": 7,
        "CON": 7,
        "SAB": 6
      },
      "skills": {
        "Percepção": 6,
        "Religião": 3
      },
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 16",
      "languages": "Comum + idioma divino, Telepatia 36 m",
      "habitats": [
        "Urbano",
        "Montanha"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Sentidos Aguçados",
          "desc": "Vantagem em testes de Percepção que dependam da visão, audição ou olfato."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Não Passarás!",
          "desc": "Faz ataque de oportunidade quando inimigo se move dentro ou sai do alcance (3 m) e tem +1 reação extra para oportunidades."
        }
      ],
      "actions": [
        {
          "name": "Gada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "6d6+4",
          "dmgType": "Concussão",
          "save": "FOR CD 16",
          "desc": "Acerto: 25 (6d6 + 4) Concussão; Grande/menor faz TR FOR CD 16 ou empurrado 4,5 m."
        },
        {
          "name": "Azagaia",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "3 m",
          "range": "6/18 m",
          "dmg": "3d6+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 14 (3d6 + 4) Perfurante."
        },
        {
          "name": "Golpe Varredor (Recarga 4–6)",
          "save": "FOR CD 16",
          "dmg": "7d6",
          "dmgType": "Concussão",
          "desc": "Alvos em 3 m: TR FOR CD 16 ou 24 (7d6) Concussão e empurrado 1,5 m (metade sem empurrar)."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria, CD 14, sem materiais. À vontade: Chama Sagrada (2d8). 3/dia: Onda Trovejante. 1/dia cada: Lufada de Vento, Muralha de Vento."
        }
      ],
      "lore": "Gigante guardião semidivino postado em pares diante das portas de templos orientais para barrar invasores."
    },
    {
      "id": "cc_blood_elemental",
      "source": "CC",
      "priority": 7,
      "name": "Elemental de Sangue",
      "en": "Blood Elemental",
      "size": "Grande",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "5",
      "ac": 14,
      "hp": 104,
      "hpFormula": "11d10 + 44",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 13,
        "CON": 18,
        "INT": 5,
        "SAB": 10,
        "CAR": 5
      },
      "vulnerabilities": [
        "Veneno"
      ],
      "resistances": [
        "Ácido",
        "Fogo"
      ],
      "immunities": [
        "Necrótico",
        "Psíquico"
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
      "languages": "Primordial",
      "habitats": [
        "Planar (Abismo)",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Coagular / Destruído pela Água / Forma Líquida",
          "desc": "Dano de Frio reduz desl. em 3 m por 1 turno; submerso em água morre na hora; passa por 2,5 cm/ocupa espaços."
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
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 12 (2d8 + 3) Concussão."
        },
        {
          "name": "Drenar Sangue (Recarga 4–6)",
          "save": "CON CD 15",
          "dmg": "3d6",
          "dmgType": "Necrótico",
          "desc": "No espaço do elemental: TR CON CD 15 ou 10 (3d6) Necrótico, Agarrado (CD 13), Contido, sem ar e 10 (3d6) Necrótico/turno (máx. 1 Grande ou 2 Médios; ≥30 dano total faz elemental aumentar de tamanho até descanso longo)."
        }
      ],
      "lore": "Globo borbulhante de sangue abissal invocado por magos de sangue que cresce ao drenar vítimas e morre se totalmente submerso em água."
    },
    {
      "id": "cc_fierstjerren",
      "source": "CC",
      "priority": 7,
      "name": "Fierstjerren",
      "en": "Fierstjerren",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 14,
      "hp": 105,
      "hpFormula": "14d8 + 42",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 15,
        "CON": 16,
        "INT": 14,
        "SAB": 11,
        "CAR": 12
      },
      "skills": {
        "Percepção": 3
      },
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Paralisado",
        "Envenenado",
        "Inconsciente"
      ],
      "senses": "Percepção passiva 13",
      "languages": "Comum",
      "habitats": [
        "Ártico",
        "Montanha",
        "Planície"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Apoteose / Vigília dos Servos",
          "desc": "Armas somam +1d8 Necrótico com ≤80 PV, +2d8 com ≤60 PV e +3d8 com ≤40 PV; com servos ativos não é surpreso e ataques ocultos não têm Vantagem."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Espada."
        },
        {
          "name": "Espada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 12 (2d8 + 3) Cortante (+1d8/2d8/3d8 Necrótico conforme Apoteose)."
        },
        {
          "name": "Olhar Aterrorizante",
          "save": "SAB CD 15",
          "desc": "Alvo a 9 m: TR SAB CD 15 ou Amedrontado 1 turno."
        },
        {
          "name": "Escravizar Servo",
          "save": "SAB CD 15",
          "desc": "Humanoide ND ≤1/2 a 9 m: TR SAB CD 15 ou Enfeitiçado por 24 h (máx. 12 servos, telepatia 90 m, sem reações)."
        }
      ],
      "lore": "Saqueador morto-vivo tatuado de cultos do norte que fica mais letal conforme é ferido e escraviza fanáticos como escudos humanos."
    },
    {
      "id": "cc_gargoctopus",
      "source": "CC",
      "priority": 7,
      "name": "Gargoctopus",
      "en": "Gargoctopus",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro",
      "cr": "5",
      "ac": 13,
      "hp": 104,
      "hpFormula": "16d10 + 16",
      "initBonus": 1,
      "speed": {
        "walk": 12,
        "swim": 12,
        "climb": 6
      },
      "attrs": {
        "FOR": 18,
        "DES": 13,
        "CON": 12,
        "INT": 19,
        "SAB": 16,
        "CAR": 14
      },
      "skills": {
        "História": 7,
        "Investigação": 7,
        "Percepção": 6,
        "Furtividade": 7
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Telepatia 30 m",
      "habitats": [
        "Subaquático",
        "Costa"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        },
        {
          "name": "Camuflagem Mutável",
          "desc": "Vantagem em Furtividade para se esconder."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz quatro Tentáculos, ou uma Mordida e três Tentáculos."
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
          "name": "Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "4,5 m",
          "dmg": "2d6+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 11 (2d6 + 4) Concussão, Agarrado (CD 15) e Contido (acertos automáticos; máx. 4 Médios/menores)."
        },
        {
          "name": "Arremessar",
          "save": "DES CD 12",
          "dmg": "2d6",
          "dmgType": "Concussão",
          "desc": "Lança agarrado até 6 m Caído (7 [2d6] Concussão em impacto; outro alvo atingido faz TR DES CD 12)."
        },
        {
          "name": "Batida de Tentáculos (Recarga 5–6)",
          "save": "CON CD 15",
          "dmg": "3d6",
          "dmgType": "Concussão",
          "desc": "Todos agarrados batidos numa superfície: TR CON CD 15 ou 10 (3d6) Concussão e Atordoado 1 turno (metade sem atordoar)."
        },
        {
          "name": "Nuvem de Tinta (Recarga 6)",
          "desc": "Raio 6 m fortemente obscurecido 1 turno (submerso faz Correr bônus)."
        }
      ],
      "lore": "Polvo azul erudito e anfíbio que coleciona tabuletas de civilizações afogadas e se defende com quatro tentáculos esmagadores."
    },
    {
      "id": "cc_derro_witch_queen",
      "source": "CC",
      "priority": 7,
      "name": "Rainha Bruxa Derro",
      "en": "Witch Queen",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Derro",
      "alignment": "Caótico e Mau",
      "cr": "5",
      "ac": 15,
      "hp": 77,
      "hpFormula": "14d6 + 28",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 9,
        "DES": 16,
        "CON": 14,
        "INT": 11,
        "SAB": 9,
        "CAR": 16
      },
      "skills": {
        "Arcanismo": 3,
        "Furtividade": 6
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 9",
      "languages": "Comum, Anão, Subcomum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Arcano",
      "traits": [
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
          "name": "Cimitarra Enlouquecedora",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "save": "CAR CD 14",
          "desc": "Acerto: 6 (1d6 + 3) Cortante; TR CAR CD 14 ou usa Reação para mover e atacar o inimigo mais próximo da rainha."
        },
        {
          "name": "Conjuração",
          "desc": "Maga 8º, Carisma CD 14, +6 ataque. Truques: Espirro Ácido, Mãos Mágicas, Mensagem, Raio de Gelo. 1º (4): Mãos Flamejantes, Mísseis Mágicos, Sono. 2º (3): Invisibilidade, Patas de Aranha, Sugestão. 3º (3): Piscar, Medo, Relâmpago. 4º (2): Malogro, Confusão."
        }
      ],
      "bonusActions": [
        {
          "name": "Magia Elevada (3/Dia)",
          "desc": "Impõe Desvantagem ao alvo a 18 m no TR contra sua próxima magia."
        }
      ],
      "lore": "Soberana pálida de cabelos corvos cuja alma louca salta para outra derro ao morrer, canalizando o delírio coletivo do clã."
    },
    /* === ENTREGA 32: Creature Codex Revised (Parte 3) === */
    {
      "id": "cc_iron_sphere",
      "source": "CC",
      "priority": 7,
      "name": "Esfera de Ferro",
      "en": "Iron Sphere",
      "size": "Pequeno",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "5",
      "ac": 16,
      "hp": 67,
      "hpFormula": "9d6 + 36",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "burrow": 3,
        "climb": 6
      },
      "attrs": {
        "FOR": 16,
        "DES": 13,
        "CON": 18,
        "INT": 4,
        "SAB": 10,
        "CAR": 3
      },
      "skills": {
        "Atletismo": 6,
        "Percepção": 3
      },
      "resistances": [
        "Frio",
        "Fogo"
      ],
      "immunities": [
        "Elétrico",
        "Necrótico",
        "Veneno",
        "Psíquico",
        "Radiante"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Envenenado",
        "Caído"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 13",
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
          "name": "Monstro de Cerco / Salto Parado / Escavador",
          "desc": "Dobro dano a estruturas; salta 7,5 m/4,5 m com pistões; escava rocha a 1,5 m deixando túnel 1,5×1,5 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques corpo a corpo."
        },
        {
          "name": "Lâmina / Pistão / Espinho",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (1d8 + 3) Cortante (Lâmina), Concussão (Pistão) ou Perfurante (Espinho)."
        },
        {
          "name": "Canhão de Relâmpago (Recarga 5–6)",
          "save": "DES CD 15",
          "dmg": "4d10",
          "dmgType": "Elétrico",
          "desc": "Linha 6×1,5 m: TR DES CD 15 ou 22 (4d10) Elétrico (metade em sucesso)."
        }
      ],
      "lore": "Esfera metálica de 1,2 m decorativa que desdobra pistões, lâminas, escavadeiras e canhão elétrico sob comando de uma gema oculta."
    },
    {
      "id": "cc_karakura",
      "source": "CC",
      "priority": 7,
      "name": "Karakura",
      "en": "Karakura",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Metamorfo",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 15,
      "hp": 81,
      "hpFormula": "18d8",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "fly": 12
      },
      "attrs": {
        "FOR": 7,
        "DES": 18,
        "CON": 11,
        "INT": 15,
        "SAB": 13,
        "CAR": 20
      },
      "saves": {
        "CAR": 8
      },
      "skills": {
        "Enganação": 8,
        "Percepção": 4,
        "Persuasão": 8,
        "Furtividade": 7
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
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Abissal, Comum, Infernal, Telepatia 18 m",
      "habitats": [
        "Urbano",
        "Planar (Plano das Sombras)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Andarilho Noturno / Metamorfo / Vínculo Telepático",
          "desc": "Luz solar o bane ao Plano das Sombras por 1d4 h; polimorfa em Humanoide Pequeno/Médio; telepatia planar com enfeitiçado."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Garras e pode usar Encantar ou Mortalha de Trevas."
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
          "name": "Encantar",
          "save": "SAB CD 15",
          "desc": "Humanoide a 9 m: TR SAB CD 15 ou Enfeitiçado até o amanhecer (máx. 1; obedece ordens; imune 24h após passar)."
        },
        {
          "name": "Mortalha de Trevas (Recarga 5–6) / Passo das Sombras",
          "save": "CAR CD 15",
          "desc": "Alvo a 9 m: TR CAR CD 15 ou enviado ao Plano das Sombras 1 min (TR CAR CD 15/rodada ou loucura curta; máx. 1); ou alterna entre Material e Plano das Sombras."
        }
      ],
      "lore": "Corruptor vampírico sombrio que seduz mortais à noite, se nutre de devoção e expulsa vítimas ao Plano das Sombras."
    },
    {
      "id": "cc_kryt",
      "source": "CC",
      "priority": 7,
      "name": "Kryt",
      "en": "Kryt",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Kryt",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 15,
      "hp": 120,
      "hpFormula": "16d8 + 48",
      "initBonus": 0,
      "speed": {
        "walk": 7.5
      },
      "attrs": {
        "FOR": 20,
        "DES": 10,
        "CON": 16,
        "INT": 6,
        "SAB": 18,
        "CAR": 6
      },
      "skills": {
        "Intuição": 7,
        "Percepção": 7
      },
      "conditionImmunities": [
        "Exaustão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 17",
      "languages": "Comum",
      "habitats": [
        "Pântano",
        "Costa",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Prender Respiração / Visão Profética (1/Turno)",
          "desc": "Prende ar 15 min; ganha Vantagem em 1 ataque ou TR por turno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e dois Bordões."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 14 (2d8 + 5) Concussão."
        },
        {
          "name": "Bordão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d6+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 8 (1d6 + 5) ou 9 (1d8 + 5) Concussão."
        }
      ],
      "reactions": [
        {
          "name": "Visão Assombrosa",
          "desc": "Impõe Desvantagem no próx. ataque de atacante mortal em 9 m."
        }
      ],
      "lore": "Tartaruga humanoide silenciosa de olhos constelados que pratica adivinhação sacrificial e assombra atacantes com visões da própria morte."
    },
    {
      "id": "cc_wizard_kobold",
      "source": "CC",
      "priority": 7,
      "name": "Mago Kobold",
      "en": "Wizard Kobold",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Kobold",
      "alignment": "Leal e Neutro",
      "cr": "5",
      "ac": 15,
      "hp": 58,
      "hpFormula": "13d6 + 13",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 6,
        "DES": 14,
        "CON": 13,
        "INT": 17,
        "SAB": 10,
        "CAR": 8
      },
      "saves": {
        "INT": 6,
        "SAB": 3
      },
      "skills": {
        "Arcanismo": 6
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Comum, Dracônico, Infernal",
      "habitats": [
        "Subterrâneo",
        "Montanha",
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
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
          "name": "Semblante Dracônico (1/Dia)",
          "save": "SAB CD 14",
          "dmg": "2d6",
          "dmgType": "Fogo",
          "desc": "Invoca cabeça espectral de dragão a 9 m por 1 min: inimigos em 9 m fazem TR SAB CD 14 ou Amedrontados 1 min; mago ganha imunidade ao elemento escolhido e dispara Sopro do Semblante (+6, 36 m, 7 [2d6] elemental) na ativação e como Ação Bônus."
        },
        {
          "name": "Conjuração",
          "desc": "Mago 8º, Inteligência CD 14, +6 ataque. Truques: Raio de Fogo, Ilusão Menor, Rajada de Veneno, Prestidigitação. 1º (4): Mãos Flamejantes, Armadura Arcana (inclusa), Mísseis Mágicos, Escudo Arcano. 2º (3): Imobilizar Pessoa, Reflexos, Passo Nebuloso. 3º (3): Piscar, Contramágica, Bola de Fogo. 4º (2): Escudo de Fogo."
        }
      ],
      "lore": "Erudito escamoso que canaliza sua herança dracônica manifestando uma cabeça espectral elemental acima de si."
    },
    /* === ENTREGA 33: Creature Codex Revised (Parte 4) === */
    {
      "id": "cc_razorleaf",
      "source": "CC",
      "priority": 7,
      "name": "Folha-Navalha",
      "en": "Razorleaf",
      "size": "Médio",
      "type": "Planta",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 14,
      "hp": 112,
      "hpFormula": "15d8 + 45",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 12,
        "CON": 16,
        "INT": 7,
        "SAB": 12,
        "CAR": 10
      },
      "skills": {
        "Percepção": 4
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Frio",
        "Necrótico"
      ],
      "conditionImmunities": [
        "Cego",
        "Surdo",
        "Exaustão"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planar (Plano das Sombras)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Sensibilidade à Luz",
          "desc": "Sob luz plena, Desvantagem em jogadas de ataque e testes de Percepção baseados na visão."
        },
        {
          "name": "Não Toque",
          "desc": "Tocar ou golpear corpo a corpo a 1,5 m causa 3 (1d6) Cortante."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Folhas Lacerantes."
        },
        {
          "name": "Folhas Lacerantes",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "3d6+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 12 (3d6 + 2) Cortante (+3 [1d6] Necrótico se enraizado)."
        },
        {
          "name": "Chuva de Navalhas (Recarga 5–6)",
          "save": "DES CD 14",
          "dmg": "6d6",
          "dmgType": "Cortante",
          "desc": "Raio 3 m: TR DES CD 14 ou 21 (6d6) Cortante (metade em sucesso)."
        },
        {
          "name": "Solo Sombrio",
          "desc": "Enraíza-se (desl. 0, imune a Caído, +3 [1d6] Necrótico): raio 6 m vira terreno difícil, reduz luz mundana à metade e enfeitiça Bestas Pequenas/menores INT ≤3 (Ação Bônus solta)."
        }
      ],
      "lore": "Planta humanoide de folhas negras e roxas afiadas como navalhas brotada onde o Plano das Sombras vaza no solo."
    },
    {
      "id": "cc_mandriano",
      "source": "CC",
      "priority": 7,
      "name": "Mandriano",
      "en": "Mandriano",
      "size": "Grande",
      "type": "Planta",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "5",
      "ac": 13,
      "hp": 67,
      "hpFormula": "9d10 + 18",
      "initBonus": -2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 15,
        "DES": 6,
        "CON": 15,
        "INT": 10,
        "SAB": 10,
        "CAR": 7
      },
      "skills": {
        "Atletismo": 5,
        "Percepção": 3,
        "Furtividade": 1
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Entende Comum e Silvestre, mas não fala",
      "habitats": [
        "Floresta",
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Golpe Cortante."
        },
        {
          "name": "Golpe Cortante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 11 (2d6 + 4) Cortante, Agarrado (CD 14) e Contido (máx. 3 Médios/menores)."
        },
        {
          "name": "Consumir a Centelha",
          "save": "CON CD 14",
          "dmg": "4d6",
          "dmgType": "Necrótico",
          "desc": "Alvo agarrado: TR CON CD 14 ou 13 (4d6) Necrótico (metade em sucesso; reduz PV máx., cura igualmente; 0 PV ergue Zumbi/Esqueleto em 24 h sob controle, máx. 12)."
        }
      ],
      "lore": "Ente corrompido envolto num manto de folhas negras que pastoreia rebanhos de mortos-vivos pelas florestas profanadas."
    },
    {
      "id": "cc_matriarch_serpentine_lamia",
      "source": "CC",
      "priority": 7,
      "name": "Matriarca Lâmia Serpentina",
      "en": "Matriarch Serpentine Lamia",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 15,
      "hp": 90,
      "hpFormula": "12d8 + 36",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "climb": 6,
        "swim": 6
      },
      "attrs": {
        "FOR": 12,
        "DES": 17,
        "CON": 16,
        "INT": 8,
        "SAB": 15,
        "CAR": 19
      },
      "skills": {
        "Enganação": 10,
        "Intimidação": 10,
        "Furtividade": 6
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Abissal, Comum",
      "habitats": [
        "Deserto",
        "Urbano"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Golpe da Serpente / Corpo Ofídico / Falar com Cobras",
          "desc": "Vant. contra surpresos ou enfeitiçados; Vant. contra Caído; conversa com serpentes."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques (máx. 1 Constrição e 1 Toque Debilitante)."
        },
        {
          "name": "Cimitarra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 10 (2d6 + 3) Cortante."
        },
        {
          "name": "Constrição",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d10+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 14 (2d10 + 3) Concussão, Agarrado (CD 14) e Contido (acerto automático; máx. 1 Médio/menor)."
        },
        {
          "name": "Toque Debilitante",
          "atkType": "Mágico Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "0",
          "dmgType": "Necrótico",
          "desc": "Amaldiçoa por 10 min (Desvantagem em testes e TR de FOR e DES)."
        },
        {
          "name": "Seduzir",
          "save": "CAR CD 15",
          "desc": "Humanoide a 9 m: TR CAR CD 15 ou Enfeitiçado por 1 dia obedecendo comandos verbais (máx. 1; imune 24h após passar)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 15, +7 ataque, sem materiais. À vontade: Amizade Animal (cobras), Disfarçar-se, Sugestão. 3/dia cada: Mensageiro Animal (cobras), Enfeitiçar Pessoa, Padrão Hipnótico, Raio Lunar. 1/dia cada: Compulsão, Toque Vampírico."
        }
      ],
      "lore": "Líder sedutora de um conclave lunar de lâmias serpentinas que comanda serpentes e seduz servos com magia."
    },
    {
      "id": "cc_ramag_portal_master",
      "source": "CC",
      "priority": 7,
      "name": "Mestre de Portais Ramag",
      "en": "Ramag Portal Master",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Ramag",
      "alignment": "Neutro",
      "cr": "5",
      "ac": 15,
      "hp": 71,
      "hpFormula": "13d8 + 13",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 14,
        "CON": 12,
        "INT": 18,
        "SAB": 12,
        "CAR": 13
      },
      "skills": {
        "Arcanismo": 7,
        "Investigação": 7,
        "História": 7
      },
      "senses": "Percepção passiva 11",
      "languages": "Abissal, Celestial, Comum, Gigante, Infernal",
      "habitats": [
        "Urbano",
        "Planar (Plano Astral)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Golpe Relampejante."
        },
        {
          "name": "Selo de Portal",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Concussão",
          "extraDmg": "4d6 Energia",
          "desc": "Acerto: 4 (1d4 + 2) Concussão mais 14 (4d6) Energia."
        },
        {
          "name": "Golpe Relampejante",
          "atkType": "Mágico à Distância",
          "atkBonus": 7,
          "range": "36 m",
          "dmg": "4d6",
          "dmgType": "Elétrico",
          "desc": "Acerto: 14 (4d6) Elétrico e alvo perde Reações 1 turno."
        },
        {
          "name": "Selo Dimensional (1/Descanso) / Tecer Dimensões",
          "save": "CAR CD 15",
          "desc": "Selo (conc. 1 h, 18 m): suprime portais/conjurações e exige TR CAR CD 15 para teleportar; ou cria dois portais conectados em 30 m por 1 min."
        },
        {
          "name": "Conjuração",
          "desc": "Mago 7º, Inteligência CD 15, +7 ataque. Truques: Raio de Fogo, Luz, Prestidigitação, Toque Chocante. 1º (4): Mãos Flamejantes, Armadura Arcana (inclusa), Mísseis Mágicos. 2º (3): Tranca Arcana, Imobilizar Pessoa, Levitar, Passo Nebuloso. 3º (3): Contramágica, Dissipar Magia, Bola de Fogo. 4º (1): Banimento."
        }
      ],
      "lore": "Guardião dimensional da raça ramag armado com um anel Selo de Portal que trava teleportes e abre portais táticos em combate."
    },
    {
      "id": "cc_minotaur_labyrinth_keeper",
      "source": "CC",
      "priority": 7,
      "name": "Minotauro Guardião do Labirinto",
      "en": "Labyrinth Keeper",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "5",
      "ac": 15,
      "hp": 119,
      "hpFormula": "14d10 + 42",
      "initBonus": 0,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 11,
        "CON": 16,
        "INT": 10,
        "SAB": 12,
        "CAR": 16
      },
      "skills": {
        "Percepção": 7
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 17",
      "languages": "Abissal",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Investida / Memória Labiríntica / Conjurador Imprudente",
          "desc": "Investida 3 m+; nunca se perde; pode ganhar Vant. em ataques mágicos dando Vant. contra si."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Chifrada e uma Espada Curta."
        },
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante (+9 [2d8] e TR FOR CD 15 ou empurrado 3 m e Caído após Investida 3 m+)."
        },
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 11 (2d6 + 4) Perfurante."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 14, +6 ataque, sem materiais. À vontade: Flecha Ácida, Raio de Fogo, Localizar Objeto, Passo Nebuloso. 2/dia cada: Infligir Ferimentos, Moldar Rochas."
        }
      ],
      "lore": "Arquiteto arcano de clãs minotauros que constrói, repara e estuda invasores de seus labirintos."
    },
    {
      "id": "cc_tusked_crimson_ogre",
      "source": "CC",
      "priority": 7,
      "name": "Ogro Carmesim de Presas",
      "en": "Tusked Crimson Ogre",
      "size": "Grande",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "5",
      "ac": 14,
      "hp": 93,
      "hpFormula": "11d10 + 33",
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
        "CAR": 7
      },
      "saves": {
        "CON": 6,
        "SAB": 1
      },
      "skills": {
        "Atletismo": 7,
        "Intimidação": 4
      },
      "resistances": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 8",
      "languages": "Comum, Gigante",
      "habitats": [
        "Montanha",
        "Deserto",
        "Colina"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Frenesi de Sangue / Fúria",
          "desc": "Vantagem corpo a corpo contra feridos; ao zerar alvo move metade do desl. e faz 1 Mordida como Ação Bônus."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Maça Estrela e uma Mordida."
        },
        {
          "name": "Maça Estrela",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 11 (2d6 + 4) Perfurante."
        },
        {
          "name": "Sangue de Berserker (Recarga 5–6)",
          "save": "CON CD 14",
          "dmg": "6d6",
          "dmgType": "Ácido",
          "desc": "Se ferido, esguicha sangue em 4,5 m: TR CON CD 14 ou 21 (6d6) Ácido e entra em fúria atacando o mais próximo corpo a corpo até curar tudo ou Restauração Menor."
        }
      ],
      "lore": "Ogro de pele escarlate e presas curvadas criado por magos de sangue como tropa de choque impiedosa."
    },
    {
      "id": "cc_quickstep",
      "source": "CC",
      "priority": 7,
      "name": "Passo-Veloz",
      "en": "Quickstep",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 16,
      "hp": 49,
      "hpFormula": "9d6 + 18",
      "initBonus": 4,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 14,
        "DES": 19,
        "CON": 15,
        "INT": 10,
        "SAB": 12,
        "CAR": 14
      },
      "saves": {
        "DES": 7,
        "CON": 5,
        "SAB": 4
      },
      "skills": {
        "Enganação": 5,
        "Intimidação": 5,
        "Percepção": 4
      },
      "conditionImmunities": [
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 18 m, Visão Verdadeira 18 m; Percepção passiva 14",
      "languages": "Comum, Élfico, Umbral",
      "habitats": [
        "Floresta",
        "Urbano",
        "Planar (Agrestia das Fadas)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Ancestralidade Feérica",
          "desc": "Vantagem em salvaguardas contra Enfeitiçado e imune a sono mágico."
        },
        {
          "name": "Evasão / Velocidade Assustadora",
          "desc": "Evasão; se mover ≥3 m no turno, ataques contra ele têm Desvantagem até início do próx. turno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Floretes de Luar e uma Adaga Oculta."
        },
        {
          "name": "Florete de Luar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Frio",
          "desc": "Acerto: 8 (1d8 + 4) Perfurante mais 7 (2d6) Frio."
        },
        {
          "name": "Adaga Oculta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d4+4",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Frio",
          "desc": "Acerto: 6 (1d4 + 4) Perfurante mais 3 (1d6) Frio."
        },
        {
          "name": "Aço Congelante (Recarga 6)",
          "save": "CON CD 15",
          "dmg": "2d8+2d6",
          "dmgType": "Perfurante",
          "desc": "Raio 3 m: TR CON CD 15 ou 9 (2d8) Perf. + 7 (2d6) Frio e Paralisado 1 rodada (metade sem paralisar)."
        }
      ],
      "reactions": [
        {
          "name": "Esquiva Veloz",
          "desc": "Ao ser alvo de ataque, move 1,5 m sem oportunidades (se sair do alcance, ataque erra)."
        }
      ],
      "lore": "Duelista feérico mercenário de roupas listradas estonteantes que se move rápido demais para o olho acompanhar."
    },
    {
      "id": "cc_ratatosk_warlord",
      "source": "CC",
      "priority": 7,
      "name": "Senhor da Guerra Ratatosk",
      "en": "Ratatosk Warlord",
      "size": "Pequeno",
      "type": "Celestial",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "5",
      "ac": 16,
      "hp": 82,
      "hpFormula": "15d6 + 30",
      "initBonus": 4,
      "speed": {
        "walk": 7.5,
        "climb": 7.5
      },
      "attrs": {
        "FOR": 7,
        "DES": 18,
        "CON": 14,
        "INT": 12,
        "SAB": 14,
        "CAR": 12
      },
      "saves": {
        "DES": 7,
        "SAB": 5
      },
      "skills": {
        "Acrobacia": 7,
        "Intimidação": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Celestial, Comum, Telepatia 30 m",
      "habitats": [
        "Floresta",
        "Planar (Planos Superiores)"
      ],
      "treasure": "Armamentos",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Chifrada e uma Lança Curta Ratatosk."
        },
        {
          "name": "Lança Curta Ratatosk",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 11 (2d6 + 4) Perfurante."
        },
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d4+4",
          "dmgType": "Perfurante",
          "extraDmg": "4d6 Psíquico",
          "desc": "Acerto: 6 (1d4 + 4) Perfurante mais 14 (4d6) Psíquico."
        },
        {
          "name": "Tagarelice de Guerra (Recarga 5–6)",
          "save": "CAR CD 15",
          "desc": "Não-ratatosks em 9 m: TR CAR CD 15 ou Desvantagem em ataques até início do próx. turno."
        }
      ],
      "bonusActions": [
        {
          "name": "Porque Sou Maior / Corrida do Senhor da Guerra",
          "desc": "Ordena 1 ratatosk em 9 m a atacar como Reação; ou realiza Correr/Desengajar."
        }
      ],
      "lore": "Esquilo guerreiro celestial vaidoso em peitoral entalhado de madeira que vigia os ramos de Yggdrasil e comanda ratatosks menores."
    },
    {
      "id": "cc_shantak",
      "source": "CC",
      "priority": 7,
      "name": "Shantak",
      "en": "Shantak",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "5",
      "ac": 16,
      "hp": 123,
      "hpFormula": "13d10 + 52",
      "initBonus": 1,
      "speed": {
        "walk": 3,
        "fly": 18
      },
      "attrs": {
        "FOR": 18,
        "DES": 12,
        "CON": 18,
        "INT": 6,
        "SAB": 14,
        "CAR": 8
      },
      "saves": {
        "CON": 7,
        "SAB": 5
      },
      "skills": {
        "Percepção": 5
      },
      "resistances": [
        "Necrótico"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Entende Comum e Dialeto do Vazio, mas não fala",
      "habitats": [
        "Montanha",
        "Planar (Plano Astral)"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Sobrevoo",
          "desc": "Não provoca ataques de oportunidade ao voar para fora do alcance inimigo."
        },
        {
          "name": "Visão e Olfato Aguçados",
          "desc": "Vantagem em testes de Percepção que dependam da visão ou olfato."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Visão Mística / Couro Oleoso / Viajante do Vazio",
          "desc": "Vê em escuridão mágica; cavaleiro faz TR DES CD 15 se empurrado ou derrubado (Ação Bônus sacode); dispensa ar e pressão."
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
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "1d10 Necrótico",
          "desc": "Acerto: 11 (2d6 + 4) Perfurante mais 5 (1d10) Necrótico."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Cortante",
          "extraDmg": "1d10 Necrótico",
          "desc": "Acerto: 13 (2d8 + 4) Cortante mais 5 (1d10) Necrótico."
        },
        {
          "name": "Risada Insana (Recarga 4–6)",
          "save": "CON CD 15",
          "desc": "Não-shantaks em 18 m (pode excluir cavaleiro): TR CON CD 15 ou Amedrontado 1 turno."
        }
      ],
      "lore": "Ave colossal escorregadia com cabeça de cavalo vinda das Montanhas de Leng usada como montaria espacial pelo Povo de Leng."
    },
    /* === ENTREGA 34A: Creature Codex Revised (Parte 5 — Bloco 1/3) === */
    {
      "id": "cc_three_headed_cobra",
      "source": "CC",
      "priority": 7,
      "name": "Naja de Três Cabeças",
      "en": "Three-Headed Cobra",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "5",
      "ac": 16,
      "hp": 127,
      "hpFormula": "15d10 + 45",
      "initBonus": 4,
      "speed": {
        "walk": 12,
        "swim": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 18,
        "CON": 16,
        "INT": 4,
        "SAB": 10,
        "CAR": 6
      },
      "saves": {
        "DES": 7,
        "SAB": 3
      },
      "skills": {
        "Percepção": 3
      },
      "resistances": [
        "Veneno"
      ],
      "senses": "Percepção às Cegas 3 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Floresta",
        "Planície",
        "Urbano"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Cabeças Reativas / Três Cabeças / Vigília",
          "desc": "+2 reações extras só para ataques de oportunidade; Vant. Percepção e contra Cego/Enfeitiçado/Surdo/Amedrontado/Atordoado/Inconsciente; uma cabeça sempre vigia."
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
          "atkBonus": 7,
          "reach": "4,5 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "save": "CON CD 15",
          "desc": "Acerto: 7 (1d6 + 4) Perf. + TR CON CD 15 ou 7 (2d6) Veneno (metade em sucesso)."
        }
      ],
      "lore": "Guardiã silenciosa de cofres, santuários e consorte da Rainha das Serpentes cujas três cabeças garantem vigilância constante e reações extras."
    },
    {
      "id": "cc_oth",
      "source": "CC",
      "priority": 7,
      "name": "Oth",
      "en": "Oth",
      "size": "Grande",
      "type": "Aberração",
      "tag": "Shoth",
      "alignment": "Leal e Neutro",
      "cr": "5",
      "ac": 15,
      "hp": 119,
      "hpFormula": "14d10 + 42",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "climb": 3
      },
      "attrs": {
        "FOR": 16,
        "DES": 10,
        "CON": 16,
        "INT": 11,
        "SAB": 14,
        "CAR": 18
      },
      "skills": {
        "Arcanismo": 3,
        "Percepção": 5,
        "Persuasão": 7,
        "Religião": 3
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 15",
      "languages": "Todos, Telepatia 30 m",
      "habitats": [
        "Planar (Plano Astral)",
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Amorfo",
          "desc": "Passa por frestas de 2,5 cm sem se espremer (incl. equipamento)."
        },
        {
          "name": "Múltiplos Papéis",
          "desc": "Arcanista Gotejante (usa Conjuração) ou Paladino de Shoth (+2 CA e não-shoth iniciando a 1,5 m faz TR CAR CD 15 ou Cego até fim do turno)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Pancadas Viscosas, ou uma Pancada Viscosa e uma Espada Grande."
        },
        {
          "name": "Pancada Viscosa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d10+3",
          "dmgType": "Concussão",
          "extraDmg": "1d4 Ácido",
          "desc": "Acerto: 14 (2d10 + 3) Concussão mais 2 (1d4) Ácido."
        },
        {
          "name": "Espada Grande (Paladino de Shoth)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "4d6+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 17 (4d6 + 3) Cortante."
        },
        {
          "name": "Fusão / Jato Ácido (Recarga 6)",
          "save": "DES CD 15",
          "dmg": "5d8",
          "dmgType": "Ácido",
          "desc": "Fusão com shoth ferido em 3 m (1/24 h); ou cone 9 m: TR DES CD 15 ou 22 (5d8) Ácido (metade em sucesso)."
        },
        {
          "name": "Conjuração (Arcanista Gotejante)",
          "desc": "Carisma, CD 15, +7 ataque, só verbais. À vontade: Raio de Fogo (2d10), Luz, Taumaturgia. 3/dia cada: Comando, Armadura Arcana, Mísseis Mágicos. 2/dia cada: Augúrio, Detectar Pensamentos. 1/dia: Bola de Fogo."
        }
      ],
      "lore": "Diplomata e general shoth centenário de quatro braços e zom pulsante no peito, servindo como Arcanista Gotejante ou Paladino de Shoth."
    },
    {
      "id": "cc_simurg",
      "source": "CC",
      "priority": 7,
      "name": "Simurg",
      "en": "Simurg",
      "size": "Imenso",
      "type": "Celestial",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "5",
      "ac": 15,
      "hp": 108,
      "hpFormula": "8d20 + 24",
      "initBonus": 0,
      "speed": {
        "walk": 6,
        "fly": 24
      },
      "attrs": {
        "FOR": 18,
        "DES": 11,
        "CON": 17,
        "INT": 14,
        "SAB": 17,
        "CAR": 16
      },
      "saves": {
        "DES": 3,
        "CON": 6,
        "SAB": 6,
        "CAR": 6
      },
      "skills": {
        "Percepção": 6
      },
      "resistances": [
        "Radiante"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 16",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Montanha",
        "Deserto",
        "Planar (Planos Superiores)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Sobrevoo",
          "desc": "Não provoca ataques de oportunidade ao voar para fora do alcance inimigo."
        },
        {
          "name": "Visão Aguçada",
          "desc": "Vantagem em testes de Percepção que dependam da visão."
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
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante."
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
          "name": "Vendaval Poderoso (Recarga 5–6)",
          "save": "FOR CD 15",
          "dmg": "6d8",
          "dmgType": "Concussão",
          "desc": "Cone 9 m: TR FOR CD 15 ou 27 (6d8) Concussão, empurrado 3 m e Caído (metade sem empurrar/cair)."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria, CD 14, sem materiais. À vontade: Detectar Veneno e Doença, Detectar Pensamentos, Estabilizar. 2/dia cada: Curar Ferimentos, Restauração Menor, Purificar Alimentos e Bebidas. 1/dia cada: Restauração Maior, Remover Maldição."
        }
      ],
      "lore": "Guardião alado colossal de patas e focinho lupinos e longa cauda emplumada que cura os pobres, renasce em luz e detesta serpentes."
    },
    {
      "id": "cc_sleipnir",
      "source": "CC",
      "priority": 7,
      "name": "Sleipnir",
      "en": "Sleipnir",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "5",
      "ac": 15,
      "hp": 105,
      "hpFormula": "10d10 + 50",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 12,
        "CON": 20,
        "INT": 10,
        "SAB": 15,
        "CAR": 10
      },
      "saves": {
        "CON": 8
      },
      "skills": {
        "Atletismo": 8,
        "Percepção": 5
      },
      "resistances": [
        "Frio"
      ],
      "conditionImmunities": [
        "Exaustão"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Primordial",
      "habitats": [
        "Ártico",
        "Planície",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Investida Atropeladora",
          "desc": "Mover 6 m+ antes de Cascos Rúnicos derruba (TR FOR CD 16) e libera Cascos Rúnicos bônus."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Cascos Rúnicos."
        },
        {
          "name": "Cascos Rúnicos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Concussão",
          "extraDmg": "1d6 Radiante",
          "save": "CAR CD 16",
          "desc": "Acerto: 12 (2d6 + 5) Concussão + 3 (1d6) Radiante (Morto-Vivo faz TR CAR CD 16 ou Contido 1 turno; Investida 6 m+: TR FOR CD 16 ou Caído, Cascos bônus)."
        },
        {
          "name": "Ouro e Gelo (1/Dia)",
          "save": "DES CD 16",
          "dmg": "3d8+3d8",
          "dmgType": "Frio",
          "desc": "Cone 9 m: TR DES CD 16 ou 13 (3d8) Concussão + 13 (3d8) Frio, empurrado 4,5 m e Caído (metade sem empurrar/cair)."
        }
      ],
      "bonusActions": [
        {
          "name": "Salto Heroico (1/Dia)",
          "desc": "Ganha deslocamento de voo 18 m por 1 min."
        }
      ],
      "reactions": [
        {
          "name": "Oito Cascos (3/Dia)",
          "desc": "Quando criatura chega a 1,5 m, move seu deslocamento sem oportunidades."
        }
      ],
      "lore": "Corcel divino de oito patas flagelo dos mortos-vivos que só aceita cavaleiros heroicos e pode galopar pelos céus."
    },
    /* === ENTREGA 34B: Creature Codex Revised (Parte 5 — Bloco 2/3) === */
    {
      "id": "cc_wyvern_knight",
      "source": "CC",
      "priority": 7,
      "name": "Cavaleiro de Wyvern",
      "en": "Wyvern Knight",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Qualquer Raça",
      "alignment": "Leal e Mau",
      "cr": "5",
      "ac": 20,
      "hp": 102,
      "hpFormula": "12d8 + 48",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 10,
        "CON": 18,
        "INT": 10,
        "SAB": 12,
        "CAR": 15
      },
      "saves": {
        "FOR": 6,
        "CON": 7
      },
      "skills": {
        "Lidar com Animais": 4,
        "Percepção": 4
      },
      "resistances": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção passiva 14",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Montanha",
        "Planície",
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Bravura / Anel de Queda Suave",
          "desc": "Vant. contra Amedrontado; cai a 18 m/rodada sem sofrer dano de queda."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Lanças de Montaria (se montado em Wyvern de Guerra, a montaria faz 1 Mordida, Garras ou Ferrão)."
        },
        {
          "name": "Lança de Montaria",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "1d12+3",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Veneno",
          "desc": "Acerto: 9 (1d12 + 3) Perf. + 10 (3d6) Veneno (Desv. a 1,5 m; uma mão se montado)."
        },
        {
          "name": "Besta Pesada",
          "atkType": "À Distância",
          "atkBonus": 3,
          "range": "30/120 m",
          "dmg": "1d10",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Veneno",
          "desc": "Acerto: 5 (1d10) Perfurante mais 10 (3d6) Veneno."
        },
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 6,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Veneno",
          "desc": "Acerto: 5 (1d4 + 3) Perfurante mais 10 (3d6) Veneno."
        }
      ],
      "reactions": [
        {
          "name": "Proteção",
          "desc": "Com escudo, impõe Desvantagem em ataque contra alvo (inclusive sua montaria) a 1,5 m."
        }
      ],
      "lore": "Cavalaria aérea de elite equipada com armas envenenadas e Anel de Queda Suave que estraçalha linhas inimigas montada em wyverns de guerra."
    },
    {
      "id": "cc_undine",
      "source": "CC",
      "priority": 7,
      "name": "Ondina",
      "en": "Undine",
      "size": "Médio",
      "type": "Feérico",
      "tag": "Metamorfo",
      "alignment": "Caótico e Neutro",
      "cr": "5",
      "ac": 15,
      "hp": 85,
      "hpFormula": "10d8 + 40",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "swim": 12
      },
      "attrs": {
        "FOR": 8,
        "DES": 15,
        "CON": 18,
        "INT": 11,
        "SAB": 13,
        "CAR": 19
      },
      "skills": {
        "Enganação": 10,
        "Percepção": 4,
        "Persuasão": 10
      },
      "conditionImmunities": [
        "Enfeitiçado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Aquan, Comum, Silvestre",
      "habitats": [
        "Costa",
        "Subaquático",
        "Pântano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Metamorfo / Telepatia Amaldiçoada / Maldição da Ondina",
          "desc": "Polimorfa em humanoide/sereia; telepatia planar com amaldiçoado; maldição dá Anfíbio + natação 9 m, mas após descanso longo exige TR CON CD 15 ou -1d4 CON (-2d4 e Desv. se mentir/trair; beijo nas últimas 24 h passa auto)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Beijo Amaldiçoado (se disponível) e faz dois Martelos d'Água."
        },
        {
          "name": "Martelo d'Água",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Concussão",
          "extraDmg": "3d6 Frio",
          "save": "CON CD 15",
          "desc": "Acerto: 5 (1d6 + 2) Concussão + 10 (3d6) Frio; TR CON CD 15 ou sofre Maldição da Ondina."
        },
        {
          "name": "Beijo Amaldiçoado (Recarga 5–6)",
          "save": "CON CD 15",
          "dmg": "6d6",
          "dmgType": "Psíquico",
          "desc": "Alvo a 1,5 m: TR CON CD 15 ou 21 (6d6) Psíquico (metade em sucesso; alvo voluntário não sofre dano mas recebe Maldição da Ondina)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 15, só verbais. À vontade: Controlar Água, Ilusão Menor, Zombaria Perversa. 3/dia cada: Enfeitiçar Pessoa, Imagem Silenciosa. 1/dia cada: Padrão Hipnótico, Imagem Maior."
        }
      ],
      "lore": "Feérica aquática sem alma que conquista mortais com um beijo que lhes concede respiração anfíbia mas pune mentira ou infidelidade com perda de Constituição."
    },
    /* === ENTREGA 34C (FINAL): Creature Codex Revised (Parte 5 — Bloco 3/3) === */
    {
      "id": "cc_cleric_of_the_brew",
      "source": "CC",
      "priority": 7,
      "name": "Clérigo da Cerveja",
      "en": "Cleric of the Brew",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Anão",
      "alignment": "Qualquer Alinhamento Bom",
      "cr": "5",
      "ac": 18,
      "hp": 104,
      "hpFormula": "16d8 + 32",
      "initBonus": 0,
      "speed": {
        "walk": 7.5
      },
      "attrs": {
        "FOR": 16,
        "DES": 10,
        "CON": 15,
        "INT": 11,
        "SAB": 18,
        "CAR": 13
      },
      "saves": {
        "CON": 5,
        "SAB": 7
      },
      "skills": {
        "Medicina": 7,
        "Persuasão": 4,
        "Religião": 3
      },
      "resistances": [
        "Veneno"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Anão",
      "habitats": [
        "Montanha",
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Mestre Cervejeiro",
          "desc": "+6 para fabricar cerveja, Vant. em TR contra veneno e imune à embriaguez salvo se quiser."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Arroto Embriagante e faz dois Golpes Divinos."
        },
        {
          "name": "Golpe Divino",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Concussão",
          "extraDmg": "2d8 Radiante",
          "desc": "Acerto: 6 (1d6 + 3) Concussão mais 9 (2d8) Radiante."
        },
        {
          "name": "Cerveja Divina",
          "desc": "Bebe ou dá a aliado (1/descanso por alvo): por 1 min imune a Amedrontado, +7 (2d6) PV temp. e Vant. testes de CAR."
        },
        {
          "name": "Arroto Embriagante",
          "save": "CON CD 15",
          "desc": "Alvo a 1,5 m: TR CON CD 15 ou Envenenado 1 min (imune 24h após passar)."
        },
        {
          "name": "Reanimar a Tropa (1/Descanso)",
          "desc": "Aliados em 9 m Amedrontados/Paralisados/Envenenados/Atordoados ganham Vant. no próx. TR e curam 7 (2d6) PV se passarem."
        },
        {
          "name": "Conjuração",
          "desc": "Clérigo 8º, Sabedoria CD 15, +7 ataque. Truques: Orientação, Luz, Consertar, Chama Sagrada. 1º (4): Curar Ferimentos, Palavra Curativa, Heroísmo, Purificar Alimentos e Bebidas. 2º (3): Imobilizar Pessoa, Oração Curativa, Arma Espiritual. 3º (3): Sinal de Esperança, Dissipar Magia, Guardiões Espirituais. 4º (2): Confusão, Movimentação Livre."
        }
      ],
      "lore": "Sacerdote anão da deusa da cerveja (Ninkash) que luta na vanguarda servindo cervejas abençoadas e revigorando aliados."
    },
    {
      "id": "cc_gnomish_knife_cultist",
      "source": "CC",
      "priority": 7,
      "name": "Cultista da Faca Gnômico",
      "en": "Gnomish Knife Cultist",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Gnomo",
      "alignment": "Caótico e Mau",
      "cr": "5",
      "ac": 16,
      "hp": 97,
      "hpFormula": "15d6 + 45",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 14,
        "CON": 16,
        "INT": 11,
        "SAB": 12,
        "CAR": 20
      },
      "saves": {
        "CON": 6,
        "CAR": 8
      },
      "skills": {
        "Percepção": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Abissal, Comum, Gnômico",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Domador de Demônios",
          "desc": "Seus demônios invocados obedecem sem questionar, são imunes a Enfeitiçado e têm Vant. contra banimento planar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Faca Ritual."
        },
        {
          "name": "Faca Ritual",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Veneno",
          "desc": "Acerto: 4 (1d4 + 2) Cortante mais 7 (2d6) Veneno."
        },
        {
          "name": "Invocações Demoníacas (1/Dia)",
          "desc": "Invoca 1 demônio ND 6 ou 2 demônios ND ≤4 em 15 m por 1 h (leais aos seus comandos)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 16, +8 ataque, só verbais. À vontade: Aumentar/Reduzir, Patas de Aranha. 3/dia cada: Bênção, Mísseis Mágicos, Proteção contra Energia. 1/dia cada: Velocidade, Relâmpago."
        }
      ],
      "bonusActions": [
        {
          "name": "Incitar ou Acalmar (Recarga 5–6)",
          "desc": "Demônio invocado em 15 m ganha Vant. no próximo ataque ou cura 16 (3d10) PV."
        }
      ],
      "lore": "Domador de demônios inquieto e risonho que invoca demônios perfeitamente obedientes para semear caos em dias de feira."
    },
    {
      "id": "cc_yaga_goo",
      "source": "CC",
      "priority": 7,
      "name": "Gosma de Yaga",
      "en": "Yaga Goo",
      "size": "Pequeno",
      "type": "Limo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 14,
      "hp": 85,
      "hpFormula": "10d6 + 50",
      "initBonus": 4,
      "speed": {
        "walk": 6,
        "climb": 6
      },
      "attrs": {
        "FOR": 11,
        "DES": 18,
        "CON": 20,
        "INT": 14,
        "SAB": 12,
        "CAR": 11
      },
      "saves": {
        "SAB": 4
      },
      "skills": {
        "Furtividade": 10
      },
      "immunities": [
        "Necrótico"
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
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Floresta",
        "Urbano",
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Amorfo",
          "desc": "Passa por frestas de 2,5 cm sem se espremer."
        },
        {
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        },
        {
          "name": "Mortal para Feéricos",
          "desc": "Vantagem em ataques contra Feéricos e criaturas com Ancestralidade Feérica."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Pseudópodes (pode trocar 1 por Trânsito Fétido)."
        },
        {
          "name": "Pseudópode",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Concussão",
          "extraDmg": "1d6 Necrótico",
          "desc": "Acerto: 11 (2d6 + 4) Concussão mais 3 (1d6) Necrótico."
        },
        {
          "name": "Trânsito Fétido (Recarga 4–6)",
          "save": "CON CD 16",
          "dmg": "3d6",
          "dmgType": "Necrótico",
          "desc": "Teleporta 15 m deixando poça (1 min): alvos a 1,5 m da saída ou entrando/iniciando na poça fazem TR CON CD 16 ou 10 (3d6) Necrótico e Envenenados 1 turno."
        }
      ],
      "reactions": [
        {
          "name": "Respingo na Poça",
          "save": "CON CD 16",
          "dmg": "3d6",
          "dmgType": "Necrótico",
          "desc": "Ao ser alvo corpo a corpo a 1,5 m, teleporta para uma poça vazia anulando o ataque; atacante faz TR CON CD 16 ou 10 (3d6) Necrótico e Envenenado 1 turno."
        }
      ],
      "lore": "Espião viscoso de Baba Yaga cozido de aventureiros desrespeitosos que cheira a ensopado apetitoso e teleporta-se entre poças."
    },
    {
      "id": "cc_zombie_lord",
      "source": "CC",
      "priority": 7,
      "name": "Senhor Zumbi",
      "en": "Zombie Lord",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "5",
      "ac": 15,
      "hp": 90,
      "hpFormula": "12d8 + 36",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 16,
        "INT": 10,
        "SAB": 13,
        "CAR": 15
      },
      "saves": {
        "CON": 6,
        "SAB": 4
      },
      "skills": {
        "Percepção": 4
      },
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Os idiomas que conhecia em vida",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Fortitude Morta-Viva",
          "desc": "Ao cair a 0 PV (salvo Radiante ou crítico), TR CON CD 5 + dano deixa em 1 PV."
        },
        {
          "name": "Fedor",
          "desc": "Não-mortos-vivos em 9 m fazem TR CON CD 16 ou Envenenados 1 turno (imune 24h após passar)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Pancadas (pode trocar uma por Drenar Vida)."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 7 (1d8 + 3) Concussão."
        },
        {
          "name": "Drenar Vida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Necrótico",
          "save": "CON CD 16",
          "desc": "Acerto: 6 (1d6 + 3) Necrótico; TR CON CD 16 ou reduz PV máx. até descanso longo (morto ergue Zumbi em 24 h sob controle, máx. 20)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Hordas Cambaleantes",
          "cost": 1,
          "desc": "Todos os seus zumbis em 1,5 km movem metade do desl. sem oportunidades."
        },
        {
          "name": "Drenar Vida (2 Ações)",
          "cost": 2,
          "desc": "Faz um ataque de Drenar Vida."
        },
        {
          "name": "Ergam-se (3 Ações)",
          "cost": 3,
          "desc": "Cadáver humanoide em 9 m ergue-se como Zumbi sob seu controle."
        }
      ],
      "lore": "Nobre morto-vivo que conservou memória e ambição, comandando legiões inteiras de zumbis em cemitérios profanados."
    },
    {
      "id": "cc_xiphus",
      "source": "CC",
      "priority": 7,
      "name": "Xiphus",
      "en": "Xiphus",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "5",
      "ac": 15,
      "hp": 55,
      "hpFormula": "10d6 + 20",
      "initBonus": 5,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 14,
        "DES": 21,
        "CON": 15,
        "INT": 10,
        "SAB": 12,
        "CAR": 14
      },
      "saves": {
        "DES": 8
      },
      "skills": {
        "Acrobacia": 8,
        "Percepção": 4,
        "Furtividade": 8
      },
      "immunities": [
        "Elétrico"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Élfico, Umbral",
      "habitats": [
        "Urbano",
        "Floresta",
        "Planar (Agrestia das Fadas)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Evasão",
          "desc": "Em TR de DES para metade do dano, sofre 0 em sucesso e metade em falha."
        },
        {
          "name": "Absorção Elétrica / Velocidade Assustadora",
          "desc": "Elétrico cura PV iguais; mover ≥3 m impõe Desv. em ataques contra ele até o próx. turno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Adaga Oculta."
        },
        {
          "name": "Adaga Oculta",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 8,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+5",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Elétrico",
          "desc": "Acerto: 7 (1d4 + 5) Perfurante mais 7 (2d6) Elétrico."
        }
      ],
      "bonusActions": [
        {
          "name": "Drenar Tempo (Recarga 5–6)",
          "desc": "Escolhe 1 alvo visível: ganha Vant. em ataques contra ele ou Vant. em TR contra suas magias até próx. turno."
        }
      ],
      "reactions": [
        {
          "name": "Tempo Emprestado (1/Descanso)",
          "save": "CON CD 16",
          "dmg": "3d6",
          "dmgType": "Necrótico",
          "desc": "Ao sofrer dano letal, alvo a 9 m faz TR CON CD 16 ou 10 (3d6) Necrótico que cura xiphus (alvo estável se 0 PV; devolve após 2 rodadas)."
        }
      ],
      "lore": "Feérico velocista de coração mecânico cronomântico parente dos passos-velozes que absorve relâmpagos e toma tempo emprestado para enganar a morte."
    }
  ];

  monApi.registerMonsters(ND_5_MONSTROS);
})(typeof window !== "undefined" ? window : globalThis);
