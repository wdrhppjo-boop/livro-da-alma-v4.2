/* ============================================================================
   LIVRO DA ALMA v5.0 — BESTIÁRIO OFICIAL: ND 9
   Arquivo: data/monstros/nd-9.js
   [PARCIAL — AGUARDANDO PRÓXIMAS ENTREGAS E RODAPÉ FINAL]
   ============================================================================ */

(function (global) {
  "use strict";

  const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO;
  if (!monApi) return;

  const ND_9_MONSTROS = [
    /* === ENTREGA 01: Monster Manual 2024 (Partes 1 e 2) === */
    {
      "id": "mm24_bone_devil",
      "source": "MM2024",
      "priority": 1,
      "name": "Diabo dos Ossos",
      "en": "Bone Devil",
      "size": "Grande",
      "type": "Ínfero",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "9",
      "ac": 16,
      "hp": 161,
      "hpFormula": "17d10 + 68",
      "initBonus": 7,
      "speed": {
        "walk": 12,
        "fly": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 16,
        "CON": 18,
        "INT": 13,
        "SAB": 14,
        "CAR": 16
      },
      "saves": {
        "FOR": 8,
        "INT": 5,
        "SAB": 6,
        "CAR": 7
      },
      "skills": {
        "Enganação": 7,
        "Intuição": 6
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
      "senses": "Visão no Escuro 36 m (não impedida por Escuridão mágica); Percepção passiva 12",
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
          "desc": "Faz dois ataques de Garra e um ataque de Ferrão Infernal."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d8+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 13 (2d8 + 4) Cortante."
        },
        {
          "name": "Ferrão Infernal",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d10+4",
          "dmgType": "Perfurante",
          "extraDmg": "4d8 Veneno",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 15 (2d10 + 4) Perfurante mais 18 (4d8) Veneno, e o alvo fica Envenenado até o início do próximo turno do diabo; enquanto Envenenado, não pode recuperar PV."
        }
      ],
      "lore": "Oficiais osyluths dos Nove Infernos que comandam diabos menores e caçam mortais que quebram pactos."
    },
    {
      "id": "mm24_young_blue_dragon",
      "source": "MM2024",
      "priority": 1,
      "name": "Dragão Azul Jovem",
      "en": "Young Blue Dragon",
      "size": "Grande",
      "type": "Dragão",
      "tag": "Cromático",
      "alignment": "Leal e Mau",
      "cr": "9",
      "ac": 18,
      "hp": 152,
      "hpFormula": "16d10 + 64",
      "initBonus": 4,
      "speed": {
        "walk": 12,
        "burrow": 6,
        "fly": 24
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
        "DES": 4,
        "SAB": 5
      },
      "skills": {
        "Percepção": 9,
        "Furtividade": 4
      },
      "immunities": [
        "Elétrico"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 36 m; Percepção passiva 19",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Costa",
        "Deserto"
      ],
      "treasure": "Relíquias",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Dilacerar."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "extraDmg": "1d10 Elétrico",
          "desc": "Ataque Corpo a Corpo: +9, alcance 3 m. Acerto: 12 (2d6 + 5) Cortante mais 5 (1d10) Elétrico."
        },
        {
          "name": "Sopro Elétrico (Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "10d10",
          "dmgType": "Elétrico",
          "desc": "TR DES CD 16, linha de 18 m por 1,5 m. Falha: 55 (10d10) Elétrico (metade em sucesso)."
        }
      ],
      "lore": "Dragões azuis jovens que reivindicam comunidades isoladas e ruínas desérticas para estabelecer domínios."
    },
    {
      "id": "mm24_cloud_giant",
      "source": "MM2024",
      "priority": 1,
      "name": "Gigante das Nuvens",
      "en": "Cloud Giant",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "",
      "alignment": "Neutro",
      "cr": "9",
      "ac": 14,
      "hp": 200,
      "hpFormula": "16d12 + 96",
      "initBonus": 4,
      "speed": {
        "walk": 12,
        "fly": 6,
        "hover": true
      },
      "attrs": {
        "FOR": 27,
        "DES": 10,
        "CON": 22,
        "INT": 12,
        "SAB": 16,
        "CAR": 16
      },
      "saves": {
        "CON": 10,
        "SAB": 7
      },
      "skills": {
        "Intuição": 7,
        "Percepção": 11
      },
      "senses": "Percepção passiva 21",
      "languages": "Comum, Gigante",
      "habitats": [
        "Montanha"
      ],
      "treasure": "Arcana",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Maça Trovejante ou Nuvem de Trovão em qualquer combinação. Pode substituir um deles por Conjuração para lançar Névoa Obscurecente."
        },
        {
          "name": "Maça Trovejante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "3 m",
          "dmg": "3d8+8",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Trovejante",
          "desc": "Ataque Corpo a Corpo: +12, alcance 3 m. Acerto: 21 (3d8 + 8) Concussão mais 7 (2d6) Trovejante."
        },
        {
          "name": "Nuvem de Trovão",
          "atkType": "À Distância",
          "atkBonus": 12,
          "range": "72 m",
          "dmg": "3d6+8",
          "dmgType": "Trovejante",
          "desc": "Ataque à Distância: +12, alcance 72 m. Acerto: 18 (3d6 + 8) Trovejante, e o alvo fica Incapacitado até o fim do próximo turno dele."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 15), sem componentes materiais. À vontade: Detectar Magia, Névoa Obscurecente, Luz. 1/dia cada: Controlar o Clima, Forma Gasosa, Telecinese."
        }
      ],
      "bonusActions": [
        {
          "name": "Passo Nebuloso",
          "desc": "Lança Passo Nebuloso usando Carisma."
        }
      ],
      "lore": "Gigantes aristocráticos de palácios flutuantes que observam o mundo abaixo e manejam nuvens de tempestade."
    },
    {
      "id": "mm24_fire_giant",
      "source": "MM2024",
      "priority": 1,
      "name": "Gigante do Fogo",
      "en": "Fire Giant",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "9",
      "ac": 18,
      "hp": 162,
      "hpFormula": "13d12 + 78",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 25,
        "DES": 9,
        "CON": 23,
        "INT": 10,
        "SAB": 14,
        "CAR": 13
      },
      "saves": {
        "DES": 3,
        "CON": 10,
        "CAR": 5
      },
      "skills": {
        "Atletismo": 11,
        "Percepção": 6
      },
      "immunities": [
        "Fogo"
      ],
      "senses": "Percepção passiva 16",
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
          "desc": "Faz dois ataques de Espada Flamejante ou Arremesso de Martelo em qualquer combinação."
        },
        {
          "name": "Espada Flamejante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "4d6+7",
          "dmgType": "Cortante",
          "extraDmg": "3d6 Fogo",
          "desc": "Ataque Corpo a Corpo: +11, alcance 3 m. Acerto: 21 (4d6 + 7) Cortante mais 10 (3d6) Fogo."
        },
        {
          "name": "Arremesso de Martelo",
          "atkType": "À Distância",
          "atkBonus": 11,
          "range": "18/72 m",
          "dmg": "3d10+7",
          "dmgType": "Concussão",
          "extraDmg": "1d8 Fogo",
          "desc": "Ataque à Distância: +11, alcance 18/72 m. Acerto: 23 (3d10 + 7) Concussão mais 4 (1d8) Fogo, empurrado até 4,5 m para longe e Desvantagem no próximo ataque antes do fim do próximo turno dele."
        }
      ],
      "lore": "Mestres forjadores de fortalezas vulcânicas que produzem armas titânicas e marcham para conquista."
    },
    {
      "id": "mm24_clay_golem",
      "source": "MM2024",
      "priority": 1,
      "name": "Golem de Barro",
      "en": "Clay Golem",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "9",
      "ac": 14,
      "hp": 123,
      "hpFormula": "13d10 + 52",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 9,
        "CON": 18,
        "INT": 3,
        "SAB": 8,
        "CAR": 1
      },
      "resistances": [
        "Concussão",
        "Perfurante",
        "Cortante"
      ],
      "immunities": [
        "Ácido",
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Comum mais um outro idioma",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Absorção de Ácido",
          "desc": "Sempre que submetido a dano de Ácido, não sofre dano e recupera PV iguais ao dano de Ácido causado."
        },
        {
          "name": "Fúria Descontrolada",
          "desc": "Sempre que iniciar o turno Sangrando, role 1d6; em 6, entra em fúria e ataca a criatura (ou objeto) mais próxima até ser destruído ou deixar de estar Sangrando."
        },
        {
          "name": "Forma Imutável",
          "desc": "Não pode mudar de forma."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pancada, ou três se tiver usado Acelerar neste turno."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "1d10+5",
          "dmgType": "Concussão",
          "extraDmg": "1d12 Ácido",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 10 (1d10 + 5) Concussão mais 6 (1d12) Ácido, e o PV máximo do alvo diminui pelo dano de Ácido sofrido."
        }
      ],
      "bonusActions": [
        {
          "name": "Acelerar (Recarga 5–6)",
          "desc": "Realiza as ações Disparada e Desengajar."
        }
      ],
      "lore": "Guardiões moldados em argila sagrada ou local para proteger famílias, templos e oficinas."
    },
    /* === ENTREGA 02: Monster Manual 2024 (Partes 3 e 4) === */
    {
      "id": "mm24_glabrezu",
      "source": "MM 2024",
      "priority": 1,
      "name": "Glabrezu",
      "en": "Glabrezu",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "9",
      "ac": 17,
      "hp": 189,
      "hpFormula": "18d10 + 90",
      "initBonus": 6,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 15,
        "CON": 21,
        "INT": 19,
        "SAB": 17,
        "CAR": 16
      },
      "saves": {
        "FOR": 9,
        "CON": 9,
        "SAB": 7,
        "CAR": 7
      },
      "skills": {
        "Enganação": 7,
        "Percepção": 7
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
      "senses": "Visão Verdadeira 36 m; Percepção passiva 17",
      "languages": "Abissal; telepatia 36 m",
      "habitats": [
        "Planos (Abismo)"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Restauração Demoníaca",
          "desc": "Se morrer fora do Abismo, dissolve-se em icor e ganha novo corpo instantaneamente no Abismo com todos os PV."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pinça e usa Espancar ou Conjuração."
        },
        {
          "name": "Pinça",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "2d10+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 3 m. Acerto: 16 (2d10 + 5) Cortante; se Médio ou menor, fica Agarrado (CD 15 para escapar) por uma de duas pinças."
        },
        {
          "name": "Espancar",
          "save": "DES CD 17",
          "dmg": "3d6+5",
          "dmgType": "Concussão",
          "desc": "TR DES CD 17, uma criatura Agarrada pelo glabrezu. Falha: 15 (3d6 + 5) Concussão (metade em sucesso)."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência (CD 16), sem componentes materiais. À vontade: Escuridão, Detectar Magia, Dissipar Magia. 1/dia cada: Confusão, Voo, Palavra de Poder Atordoar."
        }
      ],
      "lore": "Demônios astutos de quatro braços que tentam mortais à traição e à ruína antes de devorá-los."
    },
    {
      "id": "mm24_brazen_gorgon",
      "source": "MM 2024",
      "priority": 1,
      "name": "Górgona de Bronze",
      "en": "Brazen Gorgon",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "9",
      "ac": 19,
      "hp": 161,
      "hpFormula": "17d10 + 68",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 19,
        "INT": 2,
        "SAB": 14,
        "CAR": 7
      },
      "skills": {
        "Percepção": 10
      },
      "immunities": [
        "Fogo"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 20",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planície",
        "Colina"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Aura de Chamas",
          "desc": "Ao final de cada turno da górgona, cada criatura em uma emanação de 1,5 m sofre 13 (3d8) Fogo."
        },
        {
          "name": "Iluminação",
          "desc": "Emite luz plena em 3 m de raio e meia-luz por mais 3 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Chifrada."
        },
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Fogo",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 11 (2d6 + 4) Perfurante mais 10 (3d6) Fogo."
        },
        {
          "name": "Investida Fundente (Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "3d8 Fogo",
          "desc": "Move-se até seu deslocamento sem provocar ataques de oportunidade, podendo atravessar espaços de criaturas Médias ou menores. TR DES CD 16 na 1ª entrada: 13 (2d8 + 4) Perfurante mais 13 (3d8) Fogo, puxada para o espaço da górgona, Agarrada (CD 14) e Contida (ou Caída se já houver 1 agarrada)."
        }
      ],
      "lore": "Górgonas infernais ocas e incandescentes forjadas por devotos de Moloch para aprisionar e assar invasores."
    },
    {
      "id": "mm24_nycaloth",
      "source": "MM 2024",
      "priority": 1,
      "name": "Nycaloth",
      "en": "Nycaloth",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Yugoloth",
      "alignment": "Neutro e Mau",
      "cr": "9",
      "ac": 18,
      "hp": 152,
      "hpFormula": "16d10 + 64",
      "initBonus": 4,
      "speed": {
        "walk": 12,
        "fly": 18
      },
      "attrs": {
        "FOR": 20,
        "DES": 11,
        "CON": 19,
        "INT": 12,
        "SAB": 10,
        "CAR": 15
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 4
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
      "senses": "Percepção às Cegas 18 m; Percepção passiva 14",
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
          "desc": "Faz dois ataques de Machado Mercurial."
        },
        {
          "name": "Machado Mercurial",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 9,
          "reach": "3 m",
          "range": "9/27 m",
          "dmg": "2d12+5",
          "dmgType": "Cortante",
          "extraDmg": "3d6 Energia",
          "desc": "Ataque Corpo a Corpo ou à Distância: +9, alcance 3 m ou distância 9/27 m. Acerto: 18 (2d12 + 5) Cortante mais 10 (3d6) Energia. Acerto ou Erro: retorna magicamente à mão após ataque à distância."
        }
      ],
      "bonusActions": [
        {
          "name": "Teleporte Sombrio",
          "desc": "Fica Invisível por 1 minuto e teleporta-se até 9 m para um espaço desocupado visível (Invisibilidade termina logo após causar dano)."
        }
      ],
      "lore": "Guerreiros alados mercenários de Gehenna que se teleportam pelo campo de batalha empunhando machados mercuriais."
    },
    /* === ENTREGA 03: Monster Manual 2024 (Parte 5 + Parte 6 Monstros R-Z) === */
    {
      "id": "mm24_young_silver_dragon",
      "source": "MM 2024",
      "priority": 1,
      "name": "Dragão Prateado Jovem",
      "en": "Young Silver Dragon",
      "size": "Grande",
      "type": "Dragão",
      "tag": "Metálico",
      "alignment": "Leal e Bom",
      "cr": "9",
      "ac": 18,
      "hp": 168,
      "hpFormula": "16d10 + 80",
      "initBonus": 4,
      "speed": {
        "walk": 12,
        "fly": 24
      },
      "attrs": {
        "FOR": 23,
        "DES": 10,
        "CON": 21,
        "INT": 14,
        "SAB": 11,
        "CAR": 19
      },
      "saves": {
        "DES": 4,
        "SAB": 4
      },
      "skills": {
        "História": 6,
        "Percepção": 8,
        "Furtividade": 4
      },
      "immunities": [
        "Frio"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 36 m; Percepção passiva 18",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Montanha",
        "Urbano"
      ],
      "treasure": "Arcana",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Dilacerar. Pode substituir um deles por Sopro Paralisante."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "2d8+6",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +10, alcance 3 m. Acerto: 15 (2d8 + 6) Cortante."
        },
        {
          "name": "Sopro Gélido (Recarga 5–6)",
          "save": "CON CD 17",
          "dmg": "11d8",
          "dmgType": "Frio",
          "desc": "TR CON CD 17, cone de 9 m. Falha: 49 (11d8) Frio (metade em sucesso)."
        },
        {
          "name": "Sopro Paralisante",
          "save": "CON CD 17",
          "desc": "TR CON CD 17, cone de 9 m. 1ª Falha: Incapacitado até o fim do próximo turno (repete TR). 2ª Falha: Paralisado (repete TR ao fim de cada turno; encerra em 1 min)."
        }
      ],
      "lore": "Jovens aliados de heróis mortais que atuam como mensageiros e defensores da justiça."
    },
    {
      "id": "mm24_treant",
      "source": "MM 2024",
      "priority": 1,
      "name": "Ente",
      "en": "Treant",
      "size": "Enorme",
      "type": "Planta",
      "tag": "",
      "alignment": "Caótico e Bom",
      "cr": "9",
      "ac": 16,
      "hp": 138,
      "hpFormula": "12d12 + 60",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 23,
        "DES": 8,
        "CON": 21,
        "INT": 12,
        "SAB": 16,
        "CAR": 12
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Concussão",
        "Perfurante"
      ],
      "senses": "Percepção passiva 13",
      "languages": "Comum, Druídico, Élfico, Silvestre",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Monstro de Cerco",
          "desc": "Causa o dobro de dano a objetos e estruturas."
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
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "3d6+6",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +10, alcance 1,5 m. Acerto: 16 (3d6 + 6) Concussão."
        },
        {
          "name": "Saraivada de Casca",
          "atkType": "À Distância",
          "atkBonus": 10,
          "range": "54 m",
          "dmg": "4d10+6",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +10, alcance 54 m. Acerto: 28 (4d10 + 6) Perfurante."
        },
        {
          "name": "Animar Árvores (1/Dia)",
          "desc": "Anima magicamente até duas árvores visíveis a até 18 m por 1 dia (usam bloco de Ente com INT/CAR 1, sem fala e sem esta ação; agem logo após o ente; enraízam se afastadas além de 36 m ou se o ente morrer)."
        }
      ],
      "lore": "Árvores sencientes ancestrais que guardam os segredos das florestas e despertam bosques inteiros quando provocadas."
    },
    {
      "id": "mm24_gray_slaad",
      "source": "MM 2024",
      "priority": 1,
      "name": "Slaad Cinzento",
      "en": "Gray Slaad",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "9",
      "ac": 18,
      "hp": 150,
      "hpFormula": "20d8 + 60",
      "initBonus": 7,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 17,
        "CON": 16,
        "INT": 13,
        "SAB": 8,
        "CAR": 18
      },
      "skills": {
        "Arcanismo": 5,
        "Percepção": 7
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo",
        "Elétrico",
        "Trovejante"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 18 m; Percepção passiva 17",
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
          "desc": "Faz dois ataques de Garra do Caos."
        },
        {
          "name": "Garra do Caos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "1d10+4",
          "dmgType": "Cortante",
          "extraDmg": "2d10 Necrótico",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 9 (1d10 + 4) Cortante mais 11 (2d10) Necrótico e condição aleatória (1d4) até o início do próximo turno do slaad: 1 Enfeitiçado, 2 Amedrontado, 3 Envenenado, 4 Incapacitado."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 16), sem componentes materiais. À vontade: Detectar Magia, Detectar Pensamentos, Invisibilidade (pessoal), Mãos Mágicas, Imagem Maior. 1/dia cada: Névoa Mortal, Voo, Viagem Planar (pessoal), Idiomas."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar de Forma",
          "desc": "Transforma-se em Humanoide Pequeno ou Médio ou retorna à forma verdadeira."
        }
      ],
      "lore": "Exploradores planares transformados pela Pedra da Desova que buscam comunidades mortais para invasões."
    },
    {
      "id": "mm24_abominable_yeti",
      "source": "MM 2024",
      "priority": 1,
      "name": "Yeti Abominável",
      "en": "Abominable Yeti",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "9",
      "ac": 15,
      "hp": 137,
      "hpFormula": "11d12 + 66",
      "initBonus": 4,
      "speed": {
        "walk": 12,
        "climb": 12
      },
      "attrs": {
        "FOR": 24,
        "DES": 10,
        "CON": 22,
        "INT": 9,
        "SAB": 13,
        "CAR": 9
      },
      "skills": {
        "Percepção": 9,
        "Furtividade": 8
      },
      "immunities": [
        "Frio"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 19",
      "languages": "Yeti",
      "habitats": [
        "Ártico"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Medo do Fogo",
          "desc": "Se sofrer dano de Fogo, tem Desvantagem em jogadas de ataque e testes de atributo até o fim de seu próximo turno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Pode usar Olhar Gélido e faz dois ataques de Garra ou Arremesso de Gelo em qualquer combinação."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "2d6+7",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Frio",
          "desc": "Ataque Corpo a Corpo: +11, alcance 1,5 m. Acerto: 14 (2d6 + 7) Cortante mais 7 (2d6) Frio."
        },
        {
          "name": "Arremesso de Gelo",
          "atkType": "À Distância",
          "atkBonus": 11,
          "range": "18/72 m",
          "dmg": "2d4+7",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Frio",
          "desc": "Ataque à Distância: +11, alcance 18/72 m. Acerto: 12 (2d4 + 7) Concussão mais 7 (2d6) Frio."
        },
        {
          "name": "Olhar Gélido",
          "save": "CON CD 18",
          "dmg": "6d6",
          "dmgType": "Frio",
          "desc": "TR CON CD 18, criatura visível a até 9 m. Falha: 21 (6d6) Frio e Paralisada até o início do próximo turno do yeti (exceto se imune a Frio). Sucesso: imune por 1 hora."
        },
        {
          "name": "Sopro Gélido (Recarga 6)",
          "save": "CON CD 18",
          "dmg": "10d8",
          "dmgType": "Frio",
          "desc": "TR CON CD 18, cone de 9 m. Falha: 45 (10d8) Frio (metade em sucesso)."
        }
      ],
      "lore": "Gigantes entre os yetis que reivindicam cadeias montanhosas inteiras e exalam rajadas de frio ártico."
    },
    /* === ENTREGA 05: Mordenkainen Presents: Monsters of the Multiverse (Parte 1) === */
    {
      "id": "mpmm_champion",
      "source": "MPMM",
      "priority": 2,
      "name": "Campeão",
      "en": "Champion",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Qualquer Alinhamento",
      "cr": "9",
      "ac": 18,
      "hp": 143,
      "hpFormula": "22d8 + 44",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 15,
        "CON": 14,
        "INT": 10,
        "SAB": 14,
        "CAR": 12
      },
      "saves": {
        "FOR": 9,
        "CON": 6
      },
      "skills": {
        "Atletismo": 9,
        "Intimidação": 5,
        "Percepção": 6
      },
      "senses": "Percepção passiva 16",
      "languages": "Um idioma qualquer (geralmente Comum)",
      "habitats": [
        "Deserto",
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Indomável (2/Dia)",
          "desc": "Rola novamente uma salvaguarda em que tenha falhado."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Espada Grande ou Arco Curto."
        },
        {
          "name": "Espada Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 12 (2d6 + 5) Cortante, mais 7 (2d6) se tiver mais da metade dos PV."
        },
        {
          "name": "Arco Curto",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "24/96 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +6, alcance 24/96 m. Acerto: 5 (1d6 + 2) Perfurante, mais 7 (2d6) se tiver mais da metade dos PV."
        }
      ],
      "bonusActions": [
        {
          "name": "Recuperar o Fôlego (Recarga DC/DL)",
          "desc": "Recupera 20 pontos de vida."
        }
      ],
      "lore": "Guerreiro lendário de arenas e guerras cujo brasão inspira temor e respeito entre nobres e soldados."
    },
    /* === ENTREGA 06: Mordenkainen Presents: Monsters of the Multiverse (Parte 2) === */
    {
      "id": "mpmm_drow_house_captain",
      "source": "MPMM",
      "priority": 2,
      "name": "Drow Capitão de Casa",
      "en": "Drow House Captain",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Elfo, Mago",
      "alignment": "Qualquer Alinhamento",
      "cr": "9",
      "ac": 16,
      "hp": 162,
      "hpFormula": "25d8 + 50",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 19,
        "CON": 15,
        "INT": 12,
        "SAB": 14,
        "CAR": 13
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
      "senses": "Visão no Escuro 36 m; Percepção passiva 16",
      "languages": "Élfico, Subcomum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Ancestralidade Feérica",
          "desc": "Vantagem em salvaguardas contra ser Enfeitiçado e imune a sono mágico."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Cimitarra e um de Chicote ou Besta de Mão."
        },
        {
          "name": "Cimitarra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "extraDmg": "4d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 7 (1d6 + 4) Cortante mais 14 (4d6) Veneno."
        },
        {
          "name": "Chicote",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "1d4+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 6 (1d4 + 4) Cortante."
        },
        {
          "name": "Besta de Mão",
          "atkType": "À Distância",
          "atkBonus": 8,
          "range": "9/36 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "save": "CON CD 13",
          "desc": "Ataque à Distância: +8, alcance 9/36 m. Acerto: 7 (1d6 + 4) Perfurante; TR CON CD 13 ou Envenenado por 1 h (falhando por 5+, fica Inconsciente)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 13, sem componentes materiais. À vontade: Luzes Dançantes. 1/dia cada: Escuridão, Fogo das Fadas, Levitação (pessoal)."
        }
      ],
      "bonusActions": [
        {
          "name": "Comandos de Batalha",
          "desc": "Um aliado visível a até 9 m pode usar Reação para fazer ataque corpo a corpo, Esquivar ou Esconder-se."
        }
      ],
      "reactions": [
        {
          "name": "Aparar",
          "desc": "Ganha +3 na CA contra um ataque corpo a corpo visível enquanto empunha arma corpo a corpo."
        }
      ],
      "lore": "Comandante militar tático que lidera tropas de uma casa nobre ou facção drow no Subterrâneo."
    },
    {
      "id": "mpmm_flind",
      "source": "MPMM",
      "priority": 2,
      "name": "Flind",
      "en": "Flind",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Gnoll",
      "alignment": "Caótico e Mau",
      "cr": "9",
      "ac": 16,
      "hp": 127,
      "hpFormula": "15d8 + 60",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 14,
        "CON": 19,
        "INT": 11,
        "SAB": 13,
        "CAR": 12
      },
      "saves": {
        "CON": 8,
        "SAB": 5
      },
      "skills": {
        "Intimidação": 5,
        "Percepção": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Abissal, Gnoll",
      "habitats": [
        "Costa",
        "Floresta",
        "Planície",
        "Colina"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Aura de Sanguinolência",
          "desc": "Criaturas com o traço Frenesi a até 3 m podem fazer um ataque de Mordida como Ação Bônus."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mangual do Caos, um de Mangual da Dor e um de Mangual da Paralisia, ou três ataques de Arco Longo."
        },
        {
          "name": "Mangual do Caos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "1d10+5",
          "dmgType": "Concussão",
          "save": "SAB CD 16",
          "desc": "Ataque Corpo a Corpo: +9, alcance 3 m. Acerto: 10 (1d10 + 5) Concussão; TR SAB CD 16 ou usa Reação para atacar criatura aleatória ao alcance (ou move metade do deslocamento em direção aleatória)."
        },
        {
          "name": "Mangual da Dor",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "1d10+5",
          "dmgType": "Concussão",
          "extraDmg": "3d10 Psíquico",
          "desc": "Ataque Corpo a Corpo: +9, alcance 3 m. Acerto: 10 (1d10 + 5) Concussão mais 16 (3d10) Psíquico."
        },
        {
          "name": "Mangual da Paralisia",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "1d10+5",
          "dmgType": "Concussão",
          "save": "CON CD 16",
          "desc": "Ataque Corpo a Corpo: +9, alcance 3 m. Acerto: 10 (1d10 + 5) Concussão; TR CON CD 16 ou Paralisado até o fim do próximo turno."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "45/180 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +6, alcance 45/180 m. Acerto: 6 (1d8 + 2) Perfurante."
        }
      ],
      "lore": "Campeão gnoll abençoado por Yeenoghu que lidera bandos de guerra com um mangual profano de três cabeças."
    },
    /* === ENTREGA 07: Mordenkainen Presents: Monsters of the Multiverse (Parte 3) === */
    {
      "id": "mpmm_hydroloth",
      "source": "MPMM",
      "priority": 2,
      "name": "Hidroloth",
      "en": "Hydroloth",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Yugoloth",
      "alignment": "Neutro e Mau",
      "cr": "9",
      "ac": 15,
      "hp": 135,
      "hpFormula": "18d8 + 54",
      "initBonus": 5,
      "speed": {
        "walk": 6,
        "swim": 12
      },
      "attrs": {
        "FOR": 12,
        "DES": 21,
        "CON": 16,
        "INT": 19,
        "SAB": 10,
        "CAR": 14
      },
      "skills": {
        "Intuição": 4,
        "Percepção": 4
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Elétrico",
        "Frio",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Ácido",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Abissal, Infernal, Telepatia 18 m",
      "habitats": [
        "Planar (Gehenna)"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Memória Segura",
          "desc": "Imune às águas do Estige e a efeitos que leiam, roubem ou modifiquem suas memórias/pensamentos."
        },
        {
          "name": "Vantagem Aquática",
          "desc": "Vantagem em jogadas de ataque enquanto submerso em líquido."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Mordida ou Garra; pode substituir um por Conjuração."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d10+5",
          "dmgType": "Energia",
          "extraDmg": "2d10 Psíquico",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 16 (2d10 + 5) Energia mais 11 (2d10) Psíquico."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Energia",
          "extraDmg": "2d10 Psíquico",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 14 (2d8 + 5) Energia mais 11 (2d10) Psíquico."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência, CD 16, sem componentes. À vontade: Detectar Magia, Dissipar Magia, Escuridão, Invisibilidade (pessoal). 3/dia cada: Controlar Água, Coroa da Loucura, Medo, Sugestão."
        },
        {
          "name": "Roubar Memória (1/Dia)",
          "save": "INT CD 16",
          "dmg": "4d6",
          "dmgType": "Psíquico",
          "desc": "Criatura visível a até 18 m sofre 14 (4d6) Psíquico e faz TR INT CD 16: falha perde proficiências, magias, idiomas e tem INT/CAR reduzidos a 5 (repete TR após descanso longo; Restauração Maior/Remover Maldição cura)."
        },
        {
          "name": "Teleporte",
          "desc": "Teleporta-se para espaço desocupado visível a até 18 m."
        }
      ],
      "lore": "Yugoloth anfíbio do Rio Estige que rouba memórias de suas presas e domina combates aquáticos."
    },
    {
      "id": "mpmm_the_lonely",
      "source": "MPMM",
      "priority": 2,
      "name": "Jurado da Angústia Solitário",
      "en": "The Lonely",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "9",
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
        "CON": 17,
        "INT": 6,
        "SAB": 11,
        "CAR": 6
      },
      "resistances": [
        "Concussão/Perfurante/Cortante sob meia-luz ou escuridão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Comum",
      "habitats": [
        "Costa",
        "Deserto",
        "Montanha",
        "Subterrâneo",
        "Urbano",
        "Planar (Sombral)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Dreno Psíquico",
          "desc": "No início de seu turno, criaturas a até 1,5 m fazem TR SAB CD 15 ou sofrem 10 (3d6) Psíquico."
        },
        {
          "name": "Triunfa Quando Acompanhado",
          "desc": "Vantagem em ataques se houver 2+ criaturas a até 9 m; caso contrário, Desvantagem."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Braço de Arpão e usa Abraço Angustiante."
        },
        {
          "name": "Braço de Arpão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "18 m",
          "dmg": "4d8+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 18 m. Acerto: 21 (4d8 + 3) Perfurante; se Grande ou menor, fica Agarrado (CD 15; máx. 2)."
        },
        {
          "name": "Abraço Angustiante",
          "save": "SAB CD 15",
          "dmg": "4d8",
          "dmgType": "Psíquico",
          "desc": "Cada criatura agarrada faz TR SAB CD 15 ou sofre 18 (4d8) Psíquico (metade em sucesso) e é puxada até 9 m em sua direção."
        }
      ],
      "lore": "Encarnação do isolamento do Sombral que dispara braços de arpão para arrastar companhia desesperadamente para perto."
    },
    {
      "id": "mpmm_abjurer_wizard",
      "source": "MPMM",
      "priority": 2,
      "name": "Mago Abjurador",
      "en": "Abjurer Wizard",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Qualquer Alinhamento",
      "cr": "9",
      "ac": 12,
      "hp": 104,
      "hpFormula": "16d8 + 32",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 9,
        "DES": 14,
        "CON": 14,
        "INT": 18,
        "SAB": 12,
        "CAR": 11
      },
      "saves": {
        "INT": 8,
        "SAB": 5
      },
      "skills": {
        "Arcanismo": 8,
        "História": 8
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
          "atkBonus": 8,
          "reach": "1,5 m",
          "range": "36 m",
          "dmg": "3d10+4",
          "dmgType": "Energia",
          "desc": "Ataque Mágico Corpo a Corpo ou à Distância: +8, alcance 1,5 m ou 36 m. Acerto: 20 (3d10 + 4) Energia."
        },
        {
          "name": "Raio de Força",
          "save": "CON CD 16",
          "dmg": "8d8",
          "dmgType": "Energia",
          "desc": "Cubo de 6 m originado no abjurador: TR CON CD 16 ou 36 (8d8) Energia e empurrado 3 m (metade em sucesso)."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência, CD 16. À vontade: Luzes Dançantes, Mãos Mágicas, Mensagem, Prestidigitação Arcana. 2/dia cada: Armadura Arcana (CA 15), Dissipar Magia, Relâmpago. 1/dia cada: Banimento, Globo de Invulnerabilidade, Invisibilidade, Muralha de Energia, Tranca Arcana."
        }
      ],
      "reactions": [
        {
          "name": "Proteção Arcana (Recarga 4–6)",
          "desc": "Quando ele ou criatura visível a até 9 m sofre dano, reduz o dano em 26 (4d10 + 4)."
        }
      ],
      "lore": "Especialista em magias protetoras e barreiras arcanas contratado por monarcas e guildas."
    },
    {
      "id": "mpmm_evoker_wizard",
      "source": "MPMM",
      "priority": 2,
      "name": "Mago Evocador",
      "en": "Evoker Wizard",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Qualquer Alinhamento",
      "cr": "9",
      "ac": 12,
      "hp": 121,
      "hpFormula": "22d8 + 22",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 9,
        "DES": 14,
        "CON": 12,
        "INT": 17,
        "SAB": 12,
        "CAR": 11
      },
      "saves": {
        "INT": 7,
        "SAB": 5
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
          "dmg": "4d10+3",
          "dmgType": "Energia",
          "desc": "Ataque Mágico Corpo a Corpo ou à Distância: +7, alcance 1,5 m ou 36 m. Acerto: 25 (4d10 + 3) Energia."
        },
        {
          "name": "Explosão Esculpida (Recarga 4–6)",
          "save": "DES CD 15",
          "dmg": "9d8",
          "dmgType": "Elemental",
          "desc": "Esfera de 6 m de raio a até 45 m (Frio, Fogo, Elétrico ou Trovão; pode poupar até 3 criaturas visíveis): TR DES CD 15 ou 40 (9d8) e Caído (metade em sucesso)."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência, CD 15. À vontade: Luz, Mãos Mágicas, Mensagem, Prestidigitação Arcana. 2/dia cada: Armadura Arcana (CA 15), Relâmpago, Tempestade Glacial. 1/dia: Muralha de Gelo."
        }
      ],
      "lore": "Artilheiro arcano de exércitos capaz de esculpir explosões elementais devastadoras ao redor de aliados."
    },
    {
      "id": "mpmm_necromancer_wizard",
      "source": "MPMM",
      "priority": 2,
      "name": "Mago Necromante",
      "en": "Necromancer Wizard",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Qualquer Alinhamento",
      "cr": "9",
      "ac": 12,
      "hp": 110,
      "hpFormula": "20d8 + 20",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 9,
        "DES": 14,
        "CON": 12,
        "INT": 17,
        "SAB": 12,
        "CAR": 11
      },
      "saves": {
        "INT": 7,
        "SAB": 5
      },
      "skills": {
        "Arcanismo": 7,
        "História": 7
      },
      "resistances": [
        "Necrótico"
      ],
      "senses": "Percepção passiva 11",
      "languages": "Quaisquer quatro idiomas",
      "habitats": [
        "Deserto",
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
          "dmg": "4d10+3",
          "dmgType": "Necrótico",
          "desc": "Ataque Mágico Corpo a Corpo ou à Distância: +7, alcance 1,5 m ou 36 m. Acerto: 25 (4d10 + 3) Necrótico."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência, CD 15. À vontade: Luzes Dançantes, Mãos Mágicas, Prestidigitação Arcana. 2/dia cada: Armadura Arcana (CA 15), Porta Dimensional, Rogar Maldição, Teia. 1/dia: Círculo da Morte."
        }
      ],
      "bonusActions": [
        {
          "name": "Invocar Morto-Vivo (1/Dia)",
          "desc": "Convoca cinco Esqueletos ou Zumbis obedientes a até 18 m por 1 hora."
        }
      ],
      "reactions": [
        {
          "name": "Colheita Sinistra",
          "desc": "Ao matar uma criatura com dano Necrótico, recupera 9 (2d8) PV."
        }
      ],
      "lore": "Estudioso das fronteiras entre vida e morte que drena vitalidade de vítimas e comanda servos mortos-vivos."
    },
    /* === ENTREGA 09: Mordenkainen Presents: Monsters of the Multiverse (Parte 5 — Final) === */
    {
      "id": "mpmm_war_priest",
      "source": "MPMM",
      "priority": 2,
      "name": "Sacerdote da Guerra",
      "en": "War Priest",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Clérigo",
      "alignment": "Qualquer Alinhamento",
      "cr": "9",
      "ac": 18,
      "hp": 117,
      "hpFormula": "18d8 + 36",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 10,
        "CON": 14,
        "INT": 11,
        "SAB": 17,
        "CAR": 13
      },
      "saves": {
        "CON": 6,
        "SAB": 7
      },
      "skills": {
        "Intimidação": 5,
        "Religião": 4
      },
      "senses": "Percepção passiva 13",
      "languages": "Quaisquer dois idiomas",
      "habitats": [
        "Deserto",
        "Urbano"
      ],
      "treasure": "Relíquias",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Malho e usa Fogo Sagrado."
        },
        {
          "name": "Malho",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "extraDmg": "3d6 Radiante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 10 (2d6 + 3) Concussão mais 10 (3d6) Radiante."
        },
        {
          "name": "Fogo Sagrado",
          "save": "SAB CD 15",
          "dmg": "2d8+3",
          "dmgType": "Radiante",
          "desc": "Criatura visível a até 18 m: TR SAB CD 15 ou 12 (2d8 + 3) Radiante e Cega até o início do próximo turno (metade sem cegueira em sucesso)."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria, CD 15. À vontade: Acudir os Moribundos, Luz, Taumaturgia. 1/dia cada: Banimento, Coluna de Chamas, Comando, Defensor da Fé, Dissipar Magia, Imobilizar Pessoa, Restauração Menor, Revivificar."
        }
      ],
      "bonusActions": [
        {
          "name": "Luz Curativa (Recarga 4–6)",
          "desc": "O sacerdote ou uma criatura escolhida a até 18 m recupera 12 (2d8 + 3) PV."
        }
      ],
      "lore": "Clérigo estrategista de divindades da guerra que comanda batalhões, cura feridos e golpeia inimigos com fogo sagrado."
    },
    {
      "id": "mpmm_frost_salamander",
      "source": "MPMM",
      "priority": 2,
      "name": "Salamandra de Gelo",
      "en": "Frost Salamander",
      "size": "Enorme",
      "type": "Elemental",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "9",
      "ac": 17,
      "hp": 168,
      "hpFormula": "16d12 + 64",
      "initBonus": 1,
      "speed": {
        "walk": 18,
        "burrow": 12,
        "climb": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 12,
        "CON": 18,
        "INT": 7,
        "SAB": 11,
        "CAR": 7
      },
      "saves": {
        "CON": 8,
        "SAB": 4
      },
      "skills": {
        "Percepção": 4
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "immunities": [
        "Frio"
      ],
      "senses": "Sentido Sísmico 18 m, Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Primordial",
      "habitats": [
        "Ártico",
        "Planar (Plano do Gelo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Fúria Ardente",
          "desc": "Ao sofrer dano de Fogo, recarrega automaticamente Sopro Congelante."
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
          "atkBonus": 9,
          "reach": "4,5 m",
          "dmg": "1d8+5",
          "dmgType": "Perfurante",
          "extraDmg": "1d10 Frio",
          "desc": "Ataque Corpo a Corpo: +9, alcance 4,5 m. Acerto: 9 (1d8 + 5) Perfurante mais 5 (1d10) Frio."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "1d6+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 3 m. Acerto: 8 (1d6 + 5) Perfurante."
        },
        {
          "name": "Sopro Congelante (Recarga 6)",
          "save": "CON CD 17",
          "dmg": "8d10",
          "dmgType": "Frio",
          "desc": "Cone de 18 m: TR CON CD 17 ou 44 (8d10) Frio (metade em sucesso)."
        }
      ],
      "lore": "Predador elemental escavador de cavernas glaciais atraído por fontes de calor e cujo sopro recarrega quando ferido por fogo."
    },
    {
      "id": "mpmm_shadar_kai_gloom_weaver",
      "source": "MPMM",
      "priority": 2,
      "name": "Shadar-kai Tecelão das Trevas",
      "en": "Shadar-kai Gloom Weaver",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Elfo",
      "alignment": "Neutro e Mau",
      "cr": "9",
      "ac": 14,
      "hp": 104,
      "hpFormula": "16d8 + 32",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 18,
        "CON": 14,
        "INT": 15,
        "SAB": 12,
        "CAR": 18
      },
      "saves": {
        "DES": 8,
        "CON": 6
      },
      "immunities": [
        "Necrótico"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum, Élfico",
      "habitats": [
        "Subterrâneo",
        "Urbano",
        "Planar (Sombral)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Fardo do Tempo",
          "desc": "Bestas e Humanoides não-elfos a até 3 m têm Desvantagem em salvaguardas."
        },
        {
          "name": "Ancestralidade Feérica",
          "desc": "Vantagem em salvaguardas contra ser Enfeitiçado e imune a sono mágico."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Lança Sombria; pode substituir um por Conjuração."
        },
        {
          "name": "Lança Sombria",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 8,
          "reach": "1,5 m",
          "range": "9/36 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "4d12 Necrótico",
          "desc": "Ataque Corpo a Corpo ou à Distância: +8, alcance 1,5 m ou 9/36 m. Acerto: 7 (1d6 + 4) Perfurante mais 26 (4d12) Necrótico (retorna à mão)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 16, sem componentes materiais. À vontade: Armadura Arcana (CA 17), Falar com Mortos, Ilusão Menor, Olho Arcano, Prestidigitação Arcana. 1/dia cada: Banimento, Confusão, Escuridão, Imagem Maior, Medo, Portais Arcanos, Visão da Verdade."
        }
      ],
      "reactions": [
        {
          "name": "Fuga Enevoada (Recarga 6)",
          "desc": "Ao sofrer dano, fica Invisível e teleporta-se até 18 m para espaço desocupado visível (até início do próximo turno ou atacar/conjurar)."
        }
      ],
      "lore": "Conjurador sombrio da Rainha Corvo cuja aura oprime a alma dos vivos e enfraquece sua resistência."
    },
    {
      "id": "mpmm_rot_troll",
      "source": "MPMM",
      "priority": 2,
      "name": "Troll da Podridão",
      "en": "Rot Troll",
      "size": "Grande",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "9",
      "ac": 16,
      "hp": 138,
      "hpFormula": "12d10 + 72",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 13,
        "CON": 22,
        "INT": 5,
        "SAB": 8,
        "CAR": 4
      },
      "skills": {
        "Percepção": 3
      },
      "immunities": [
        "Necrótico"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Gigante",
      "habitats": [
        "Deserto",
        "Floresta",
        "Pântano",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Degeneração Rançosa",
          "desc": "No fim de cada turno do troll, criaturas a até 1,5 m sofrem 11 (2d10) Necrótico (exceto se o troll sofreu Ácido ou Fogo desde seu último turno)."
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
          "dmg": "1d10+4",
          "dmgType": "Perfurante",
          "extraDmg": "3d10 Necrótico",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 9 (1d10 + 4) Perfurante mais 16 (3d10) Necrótico."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Necrótico",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 11 (2d6 + 4) Cortante mais 7 (2d6) Necrótico."
        }
      ],
      "lore": "Troll consumido por simbiose necrótica cuja carne em decomposição irradia energia mortal contínua."
    },
    {
      "id": "mpmm_ulitharid",
      "source": "MPMM",
      "priority": 2,
      "name": "Ulitharid",
      "en": "Ulitharid",
      "size": "Grande",
      "type": "Aberração",
      "tag": "Devorador de Mentes",
      "alignment": "Leal e Mau",
      "cr": "9",
      "ac": 15,
      "hp": 127,
      "hpFormula": "17d10 + 34",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 12,
        "CON": 15,
        "INT": 21,
        "SAB": 19,
        "CAR": 21
      },
      "saves": {
        "INT": 9,
        "SAB": 8,
        "CAR": 9
      },
      "skills": {
        "Arcanismo": 9,
        "Furtividade": 5,
        "Intuição": 8,
        "Percepção": 8
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 18",
      "languages": "Dialeto Obscuro, Subcomum, Telepatia 3 km",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Sentir Criatura",
          "desc": "Detecta distância, direção e valor de INT de criaturas com INT 4+ em 3 km."
        },
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Rede Psiônica",
          "desc": "Estende o elo psíquico de um Cérebro Ancião a qualquer criatura detectada por Sentir Criatura."
        }
      ],
      "actions": [
        {
          "name": "Tentáculos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "4d10+5",
          "dmgType": "Psíquico",
          "save": "INT CD 17",
          "desc": "Ataque Corpo a Corpo: +9, alcance 3 m. Acerto: 27 (4d10 + 5) Psíquico; se Grande ou menor, Agarrado (CD 14) e TR INT CD 17 ou Atordoado até soltar."
        },
        {
          "name": "Extrair Cérebro",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "10d10",
          "dmgType": "Perfurante",
          "desc": "Contra Humanoide Incapacitado agarrado: +9, 55 (10d10) Perfurante (a 0 PV, mata e devora o cérebro)."
        },
        {
          "name": "Rajada Mental (Recarga 5–6)",
          "save": "INT CD 17",
          "dmg": "4d12+5",
          "dmgType": "Psíquico",
          "desc": "Cone de 18 m: TR INT CD 17 ou 31 (4d12 + 5) Psíquico e Atordoado por 1 min (repete TR ao fim do turno)."
        },
        {
          "name": "Conjuração (Psiônico)",
          "desc": "Inteligência, CD 17, sem componentes. À vontade: Detectar Pensamentos, Levitação. 1/dia cada: Dominar Monstro, Enfraquecer Intelecto, Projetar Imagem, Sugestão em Massa, Telecinese, Transição Planar (pessoal), Vidência."
        }
      ],
      "lore": "Devorador de mentes nobre de seis tentáculos destinado a fundar novas colônias e tornar-se um novo Cérebro Ancião."
    },
    /* === ENTREGA 10: MToF Exclusivo + Tome of Beasts (Parte 1) === */
    {
      "id": "tob_spectral_spider",
      "source": "ToB",
      "priority": 4,
      "name": "Aranha Espectral",
      "en": "Spectral Spider",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "9",
      "ac": 15,
      "hp": 119,
      "hpFormula": "14d10 + 42",
      "initBonus": 5,
      "speed": {
        "walk": 15,
        "climb": 15
      },
      "attrs": {
        "FOR": 15,
        "DES": 20,
        "CON": 17,
        "INT": 9,
        "SAB": 14,
        "CAR": 8
      },
      "saves": {
        "DES": 9,
        "CAR": 3
      },
      "skills": {
        "Percepção": 6
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Entende Subcomum, mas não fala",
      "habitats": [
        "Subterrâneo",
        "Planar (Plano Etéreo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Movimento Incorpóreo (Passo Espectral)",
          "desc": "Atravessa criaturas e objetos como terreno difícil; sofre 5 (1d10) Energia se terminar turno em objeto."
        },
        {
          "name": "Escalada Aracnídea",
          "desc": "Pode escalar superfícies difíceis, inclusive tetos, sem teste de atributo."
        },
        {
          "name": "Passo da Teia",
          "desc": "Ignora restrições de movimento causadas por teias."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Mordida (pode substituir um por Laço Fantasmagórico)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d10+5",
          "dmgType": "Perfurante",
          "extraDmg": "3d8 Veneno",
          "save": "CON CD 15",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 16 (2d10 + 5) Perfurante mais 13 (3d8) Veneno (TR CON CD 15 metade; caindo a 0 PV fica estável, Envenenado e Paralisado 1 h; metade do dano sob Passo Espectral)."
        },
        {
          "name": "Laço Fantasmagórico (Passo Espectral; Recarga 5–6)",
          "atkType": "À Distância",
          "atkBonus": 9,
          "range": "12/48 m",
          "desc": "Ataque à Distância: +9. Acerto: Contido (ação FOR CD 14 ou destruir teia CA 10, 5 PV) e Invisível para todos exceto aranhas espectrais."
        }
      ],
      "bonusActions": [
        {
          "name": "Passo Espectral",
          "desc": "Fica Invisível e incorpórea (atacar não quebra; Vantagem em Furtividade, Res. dano elemental e não mágico, imune Atordoado/Caído/Contido/Paralisado/Petrificado) até encerrar com Ação Bônus."
        }
      ],
      "lore": "Aranha pálida espectral que se torna invisível e incorpórea para capturar presas em teias fantasmagóricas."
    },
    {
      "id": "tob_bukavac",
      "source": "ToB",
      "priority": 4,
      "name": "Bucavaque",
      "en": "Bukavac",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "9",
      "ac": 16,
      "hp": 199,
      "hpFormula": "21d10 + 84",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "swim": 6
      },
      "attrs": {
        "FOR": 20,
        "DES": 17,
        "CON": 18,
        "INT": 7,
        "SAB": 15,
        "CAR": 12
      },
      "saves": {
        "DES": 7,
        "CON": 8
      },
      "skills": {
        "Furtividade": 11,
        "Percepção": 10
      },
      "immunities": [
        "Trovão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 20",
      "languages": "Silvestre",
      "habitats": [
        "Floresta",
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Prender a Respiração",
          "desc": "Pode prender a respiração por até 20 minutos."
        },
        {
          "name": "Saltar",
          "desc": "Salta até 6 m por cima de obstáculos e inimigos (inclusive ao Desengajar)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz 4 ataques de Garras, ou 2 Garras + 1 Mordida, ou 2 Garras + 1 Chifres, ou 1 Mordida + 1 Chifres."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "3d10+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 3 m. Acerto: 21 (3d10 + 5) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "1d12+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 11 (1d12 + 5) Cortante e Agarrado (CD 15; até 2 alvos Médios ou menores)."
        },
        {
          "name": "Chifres",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "3d10+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 3 m. Acerto: 21 (3d10 + 5) Perfurante."
        },
        {
          "name": "Coaxar Destruidor (Recarga 5–6)",
          "save": "CON CD 17",
          "dmg": "8d8",
          "dmgType": "Trovão",
          "desc": "Raio de 4,5 m: TR CON CD 17 ou 36 (8d8) Trovão e permanentemente Surdo (metade sem surdez em sucesso; Restauração Menor cura)."
        }
      ],
      "lore": "Monstro anfíbio de seis patas e chifres retorcidos que espreita lagoas florestais e ensurdece presas com seu coaxar trovejante."
    },
    /* === ENTREGA 11: Tome of Beasts (Parte 2) === */
    {
      "id": "tob_malakbel_demon",
      "source": "ToB",
      "priority": 4,
      "name": "Demônio Malakbel",
      "en": "Malakbel Demon",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "9",
      "ac": 14,
      "hp": 102,
      "hpFormula": "12d8 + 48",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 14,
        "DES": 17,
        "CON": 19,
        "INT": 13,
        "SAB": 16,
        "CAR": 20
      },
      "saves": {
        "DES": 7,
        "SAB": 7
      },
      "skills": {
        "Percepção": 7
      },
      "resistances": [
        "Elétrico",
        "Frio",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Fogo",
        "Radiante",
        "Veneno"
      ],
      "conditionImmunities": [
        "Cego",
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 9 m; Percepção passiva 17",
      "languages": "Abissal, Telepatia 36 m",
      "habitats": [
        "Deserto",
        "Planar (Abismo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Radiância Intensa",
          "desc": "Aura de 9 m (luz plena 9 m + meia-luz 9 m; dissipa escuridão mágica ≤3º): entrar ou iniciar turno causa 11 (2d10) Radiante."
        },
        {
          "name": "Distorção",
          "desc": "Ataques à distância contra ele têm Desvantagem."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Raio Ardente."
        },
        {
          "name": "Raio Ardente",
          "atkType": "Mágico à Distância",
          "atkBonus": 9,
          "range": "36 m",
          "dmg": "3d8+5",
          "dmgType": "Fogo",
          "desc": "Ataque Mágico à Distância: +9, alcance 36 m. Acerto: 18 (3d8 + 5) Fogo."
        },
        {
          "name": "Luz Abrasadora (Recarga 5–6)",
          "save": "CON CD 16",
          "dmg": "7d8",
          "dmgType": "Radiante",
          "desc": "Criaturas na aura (9 m): TR CON CD 16 ou 31 (7d8) Radiante e +1 nível de exaustão (metade sem exaustão em sucesso)."
        },
        {
          "name": "Teleporte",
          "desc": "Teleporta-se para espaço desocupado visível a até 30 m."
        }
      ],
      "lore": "Mensageiro demoníaco envolto em calor e luz ofuscante que entrega mensagens profanas e incinera sua audiência."
    },
    {
      "id": "tob_yakat_shi",
      "source": "ToB",
      "priority": 4,
      "name": "Devorador de Detritos (Yakat-Shi)",
      "en": "Yakat-Shi (Rubble Eater)",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "9",
      "ac": 17,
      "hp": 114,
      "hpFormula": "12d8 + 60",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 14,
        "CON": 20,
        "INT": 10,
        "SAB": 15,
        "CAR": 17
      },
      "saves": {
        "FOR": 9,
        "CON": 9,
        "CAR": 7
      },
      "skills": {
        "Atletismo": 9,
        "Intimidação": 7,
        "Percepção": 6
      },
      "resistances": [
        "Ácido",
        "Frio"
      ],
      "immunities": [
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Cego",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 16",
      "languages": "Entende Abissal, Comum, Dialeto do Vazio e Infernal; Telepatia 30 m",
      "habitats": [
        "Planar (Planos Inferiores)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Regeneração",
          "desc": "Recupera 5 PV no início do turno (bloqueado por Fogo)."
        },
        {
          "name": "Arma Vinculada",
          "desc": "A Lâmina-Boca é parte de seu corpo, supera resistências de material e é sempre localizável (se perdida, morre de fome)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Lâmina-Boca, ou uma Lâmina-Boca e conjura Infligir Ferimentos."
        },
        {
          "name": "Lâmina-Boca",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "4d6+5",
          "dmgType": "Perfurante",
          "save": "CON CD 17",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 19 (4d6 + 5) Perfurante (mágica, supera todas resistências/imunidades de material); TR CON CD 17 ou +1 nível de exaustão."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 15 (+7 ataque), sem componentes materiais. 3/dia cada: Golpe Certeiro, Infligir Ferimentos, Movimentação Livre. 1/dia cada: Arma Mágica (6º), Curar Ferimentos (3º), Passo Nebuloso."
        }
      ],
      "lore": "Aberração mercenária em carapaça barroca de resina que empunha uma espada viva cheia de bocas famintas por itens mágicos e carne."
    },
    /* === ENTREGA 12: Tome of Beasts (Parte 3) === */
    {
      "id": "tob_deep_drake",
      "source": "ToB",
      "priority": 4,
      "name": "Draco das Profundezas",
      "en": "Deep Drake",
      "size": "Grande",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "9",
      "ac": 17,
      "hp": 150,
      "hpFormula": "20d10 + 40",
      "initBonus": 4,
      "speed": {
        "walk": 15,
        "climb": 9,
        "fly": 30
      },
      "attrs": {
        "FOR": 21,
        "DES": 19,
        "CON": 14,
        "INT": 11,
        "SAB": 14,
        "CAR": 12
      },
      "saves": {
        "DES": 8,
        "CON": 6
      },
      "skills": {
        "Atletismo": 9,
        "Intuição": 6,
        "Percepção": 6
      },
      "immunities": [
        "Necrótico"
      ],
      "conditionImmunities": [
        "Inconsciente",
        "Paralisado"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 16",
      "languages": "Comum, Darakhul, Dracônico, Subcomum",
      "habitats": [
        "Subterrâneo"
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
          "desc": "Faz um ataque de Mordida, dois de Garras e um de Ferrão."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "2d10+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 3 m. Acerto: 16 (2d10 + 5) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 12 (2d6 + 5) Cortante."
        },
        {
          "name": "Ferrão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "2d10+5",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "save": "CON CD 16",
          "desc": "Ataque Corpo a Corpo: +9, alcance 3 m. Acerto: 16 (2d10 + 5) Perfurante mais 7 (2d6) Veneno; TR CON CD 16 ou Envenenado 4 rodadas (repete TR no início do turno sofrendo 10 [3d6] Veneno em falha)."
        },
        {
          "name": "Arma de Sopro (Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "10d6",
          "dmgType": "Necrótico",
          "desc": "Linha de 24 m: TR DES CD 16 ou 35 (10d6) Necrótico (metade em sucesso; quem falha faz TR CON CD 16 ou fica Atordoado 1d4 rodadas)."
        }
      ],
      "lore": "Draco subterrâneo esguio de escamas negro-púrpuras aliado de darakhuls que cospe energia necrótica atordoante."
    },
    {
      "id": "tob_young_flame_dragon",
      "source": "ToB",
      "priority": 4,
      "name": "Dragão das Chamas Jovem",
      "en": "Young Flame Dragon",
      "size": "Grande",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "9",
      "ac": 18,
      "hp": 161,
      "hpFormula": "17d10 + 68",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "climb": 12,
        "fly": 24
      },
      "attrs": {
        "FOR": 15,
        "DES": 14,
        "CON": 19,
        "INT": 15,
        "SAB": 13,
        "CAR": 18
      },
      "saves": {
        "DES": 6,
        "CON": 8,
        "SAB": 5,
        "CAR": 8
      },
      "skills": {
        "Enganação": 8,
        "Furtividade": 6,
        "Intuição": 5,
        "Percepção": 9,
        "Persuasão": 8
      },
      "immunities": [
        "Fogo"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 36 m; Percepção passiva 19",
      "languages": "Comum, Dracônico, Gigante, Ignan, Infernal, Orc",
      "habitats": [
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Fogo Encarnado",
          "desc": "Todo dano de Fogo causado ignora resistência a Fogo (mas não imunidade)."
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
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "2d10+2",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Fogo",
          "desc": "Ataque Corpo a Corpo: +6, alcance 3 m. Acerto: 13 (2d10 + 2) Perfurante mais 3 (1d6) Fogo."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 9 (2d6 + 2) Cortante."
        },
        {
          "name": "Sopro de Fogo (Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "16d6",
          "dmgType": "Fogo",
          "desc": "Cone de 9 m: TR DES CD 16 ou 56 (16d6) Fogo (metade em sucesso; ignora resistência)."
        }
      ],
      "lore": "Dragão das chamas jovem e impulsivo que se diverte arruinando assentamentos com chamas imparáveis."
    },
    {
      "id": "tob_young_void_dragon",
      "source": "ToB",
      "priority": 4,
      "name": "Dragão do Vazio Jovem",
      "en": "Young Void Dragon",
      "size": "Grande",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "9",
      "ac": 18,
      "hp": 157,
      "hpFormula": "15d10 + 75",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "fly": 24
      },
      "attrs": {
        "FOR": 20,
        "DES": 10,
        "CON": 21,
        "INT": 14,
        "SAB": 11,
        "CAR": 19
      },
      "saves": {
        "DES": 4,
        "CON": 9,
        "SAB": 4,
        "CAR": 8
      },
      "skills": {
        "Arcanismo": 10,
        "Furtividade": 4,
        "História": 10,
        "Percepção": 8,
        "Persuasão": 8
      },
      "immunities": [
        "Frio"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 36 m; Percepção passiva 18",
      "languages": "Comum, Dialeto do Vazio, Dracônico",
      "habitats": [
        "Montanha",
        "Planar (Plano Astral)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Frio do Vazio",
          "desc": "Todo dano de Frio causado ignora resistência a Frio (mas não imunidade)."
        },
        {
          "name": "Habitantes do Vazio",
          "desc": "Não precisa respirar, comer, beber ou dormir; desliza pelos ventos solares entre as estrelas."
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
          "dmg": "2d10+5",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Frio",
          "desc": "Ataque Corpo a Corpo: +9, alcance 3 m. Acerto: 16 (2d10 + 5) Perfurante mais 3 (1d6) Frio."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 12 (2d6 + 5) Cortante."
        },
        {
          "name": "Armas de Sopro (Recarga 5–6)",
          "save": "DES CD 17",
          "desc": "Sopro de Gravidade (cubo 9 m: TR DES CD 17 ou Contido) ou Sopro de Flama Estelar (cone 9 m: TR DES CD 17 ou 28 [8d6] Fogo + 28 [8d6] Radiante, metade em sucesso)."
        }
      ],
      "reactions": [
        {
          "name": "Torção do Vazio",
          "desc": "+4 na CA contra ataque à distância; fazendo-o errar, redireciona para outra criatura a até 9 m."
        }
      ],
      "lore": "Dragão do vazio jovem que domina campos gravitacionais e chamas estelares."
    },
    {
      "id": "tob_young_sea_dragon",
      "source": "ToB",
      "priority": 4,
      "name": "Dragão dos Mares Jovem",
      "en": "Young Sea Dragon",
      "size": "Grande",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "9",
      "ac": 18,
      "hp": 152,
      "hpFormula": "16d10 + 64",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "swim": 15,
        "fly": 24
      },
      "attrs": {
        "FOR": 21,
        "DES": 10,
        "CON": 19,
        "INT": 15,
        "SAB": 13,
        "CAR": 17
      },
      "saves": {
        "DES": 4,
        "CON": 8,
        "SAB": 5,
        "CAR": 7
      },
      "skills": {
        "Furtividade": 4,
        "Percepção": 9
      },
      "immunities": [
        "Frio"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 36 m; Percepção passiva 19",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Costa",
        "Subaquático"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Monstro de Cerco",
          "desc": "Causa o dobro de dano a objetos e estruturas."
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
          "dmg": "2d10+5",
          "dmgType": "Perfurante",
          "extraDmg": "1d10 Frio",
          "desc": "Ataque Corpo a Corpo: +9, alcance 3 m. Acerto: 16 (2d10 + 5) Perfurante mais 5 (1d10) Frio."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 12 (2d6 + 5) Cortante."
        },
        {
          "name": "Sopro de Maré (Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "5d10",
          "dmgType": "Concussão",
          "extraDmg": "5d10 Frio",
          "desc": "Cone de 9 m: TR DES CD 16 ou 27 (5d10) Concussão + 27 (5d10) Frio, empurrado 9 m e Caído (metade em sucesso)."
        }
      ],
      "lore": "Dragão marinho jovem capaz de destroçar cascos de navios com seu sopro de maré gélida."
    },
    /* === ENTREGA 13: Tome of Beasts (Parte 4) === */
    {
      "id": "tob_desert_giant",
      "source": "ToB",
      "priority": 4,
      "name": "Giganta do Deserto",
      "en": "Desert Giant",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "",
      "alignment": "Neutro",
      "cr": "9",
      "ac": 17,
      "hp": 175,
      "hpFormula": "14d12 + 84",
      "initBonus": 0,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 27,
        "DES": 10,
        "CON": 22,
        "INT": 13,
        "SAB": 18,
        "CAR": 15
      },
      "saves": {
        "FOR": 12,
        "CON": 10,
        "CAR": 6
      },
      "skills": {
        "Furtividade": 4,
        "Percepção": 8,
        "Sobrevivência": 8
      },
      "immunities": [
        "Fogo"
      ],
      "senses": "Percepção passiva 18",
      "languages": "Comum, Gigante",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Camuflagem na Areia",
          "desc": "Vantagem em Furtividade em terreno arenoso."
        },
        {
          "name": "Passo dos Ermos",
          "desc": "Ignora terreno difícil de areia, cascalho ou rochas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Falquione."
        },
        {
          "name": "Falquione",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "3 m",
          "dmg": "6d4+8",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +12, alcance 3 m. Acerto: 23 (6d4 + 8) Cortante."
        },
        {
          "name": "Pedregulho",
          "atkType": "À Distância",
          "atkBonus": 12,
          "range": "18/72 m",
          "dmg": "4d10+8",
          "dmgType": "Concussão",
          "desc": "Ataque à Distância: +12, alcance 18/72 m. Acerto: 30 (4d10 + 8) Concussão."
        }
      ],
      "lore": "Giganta nômade das dunas cuja pele tatuada registra séculos de história, segredos de ruínas e pergaminhos mágicos."
    },
    {
      "id": "tob_oozasis",
      "source": "ToB",
      "priority": 4,
      "name": "Gosmoásis",
      "en": "Oozasis",
      "size": "Imenso",
      "type": "Gosma",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "9",
      "ac": 7,
      "hp": 217,
      "hpFormula": "14d20 + 70",
      "initBonus": -3,
      "speed": {
        "walk": 6,
        "climb": 6,
        "swim": 6
      },
      "attrs": {
        "FOR": 18,
        "DES": 5,
        "CON": 20,
        "INT": 12,
        "SAB": 22,
        "CAR": 18
      },
      "saves": {
        "INT": 5,
        "SAB": 10,
        "CAR": 8
      },
      "skills": {
        "Enganação": 8,
        "História": 5,
        "Intuição": 10,
        "Percepção": 10
      },
      "vulnerabilities": [
        "Trovão"
      ],
      "resistances": [
        "Elétrico",
        "Fogo",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Ácido"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Caído",
        "Cego",
        "Enfeitiçado",
        "Exaustão",
        "Surdo"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso), Sentido Sísmico 36 m; Percepção passiva 20",
      "languages": "Entende todos os idiomas, mas não fala; Telepatia 36 m",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Amorfo",
          "desc": "Passa por espaços de até 2,5 cm sem se espremer."
        },
        {
          "name": "Águas da Compulsão Insondável",
          "desc": "Beber sua água ou comer seus frutos impõe Sonho e Missão (7º círculo, CD 16) no próximo sono."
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
          "atkBonus": 8,
          "reach": "4,5 m",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "extraDmg": "3d6 Ácido",
          "desc": "Ataque Corpo a Corpo: +8, alcance 4,5 m. Acerto: 13 (2d8 + 4) Concussão mais 10 (3d6) Ácido; alvo Grande ou menor fica Agarrado (CD 16) e Contido (2 pseudópodes)."
        },
        {
          "name": "Engolfar",
          "desc": "Engolfa criaturas agarradas: sem respirar, Contidas, Cobertura Total, 21 (6d6) Ácido no início do turno do gosmoásis (opcional) e sujeitas a Águas da Compulsão Insondável (ação FOR CD 16 escapa)."
        },
        {
          "name": "Vapores de Tranquilidade ou Agitação (Recarga Descanso Curto)",
          "save": "CAR/SAB CD 16",
          "desc": "Disco de 18 m de raio × 3 m de altura: todas as criaturas sofrem Acalmar Emoções ou Confusão (CD 16)."
        }
      ],
      "bonusActions": [
        {
          "name": "Miragem",
          "desc": "Cria ilusão não mágica e indissipável idêntica a Miragem Arcana (CD 16)."
        }
      ],
      "lore": "Gosma colossal inteligente que se disfarça de oásis perfeito no deserto para implantar missões enigmáticas nos sonhos dos viajantes."
    },
    {
      "id": "tob_al_aeshma_genie",
      "source": "ToB",
      "priority": 4,
      "name": "Gênio Al-Aeshma",
      "en": "Al-Aeshma Genie",
      "size": "Grande",
      "type": "Elemental",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "9",
      "ac": 17,
      "hp": 172,
      "hpFormula": "15d10 + 90",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 27
      },
      "attrs": {
        "FOR": 21,
        "DES": 15,
        "CON": 22,
        "INT": 15,
        "SAB": 16,
        "CAR": 20
      },
      "saves": {
        "DES": 6,
        "SAB": 7,
        "CAR": 9
      },
      "immunities": [
        "Elétrico",
        "Trovão"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 13",
      "languages": "Auran, Comum, Ignan",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Aversão ao Ar / Vínculo",
          "desc": "Vantagem contra inimigos voando; altitude máx. 15 m e precisa tocar o solo (senão perde imunidades e ganha vulnerabilidade a Elétrico/Trovão)."
        },
        {
          "name": "Regeneração",
          "desc": "Recupera 10 PV no início do turno (bloqueado por Fogo ou Radiante)."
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
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "extraDmg": "1d6 Necrótico",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 12 (2d6 + 5) Cortante mais 3 (1d6) Necrótico."
        },
        {
          "name": "Furacão de Areia (Concentração)",
          "save": "FOR CD 18",
          "dmg": "2d6",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Necrótico",
          "desc": "Cilindro 1,5 m × 9 m a até 36 m (move 18 m com ação): entrar exige TR FOR CD 18 ou Contido, sofrendo 7 (2d6) Cortante + 7 (2d6) Necrótico no início do turno (ação FOR CD 18 liberta)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 17, sem componentes materiais. À vontade: Detectar Magia, Detectar o Bem e o Mal, Onda Trovejante. 3/dia cada: Caminhar no Vento, Destruir Comida e Água, Línguas. 1/dia cada: Criação, Forma Gasosa, Imagem Maior, Invisibilidade, Praga de Insetos."
        }
      ],
      "bonusActions": [
        {
          "name": "Vento Doentio",
          "desc": "Em Forma Gasosa, atravessar criatura força TR CON CD 18 ou Incapacitada até fim do próximo turno."
        }
      ],
      "lore": "Djinni enlouquecido e banido após 1.001 anos de tortura por recusar conceder um desejo, condenado a manter-se preso às areias do deserto."
    },
    /* === ENTREGA 14: Tome of Beasts (Parte 5) === */
    {
      "id": "tob_horakh",
      "source": "ToB",
      "priority": 4,
      "name": "Horaque",
      "en": "Horakh",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro",
      "cr": "9",
      "ac": 17,
      "hp": 161,
      "hpFormula": "19d8 + 76",
      "initBonus": 4,
      "speed": {
        "walk": 12,
        "climb": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 19,
        "CON": 19,
        "INT": 8,
        "SAB": 15,
        "CAR": 10
      },
      "saves": {
        "DES": 12
      },
      "skills": {
        "Atletismo": 8,
        "Furtividade": 8,
        "Percepção": 6
      },
      "senses": "Sentido Sísmico 9 m, Visão no Escuro 18 m; Percepção passiva 20",
      "languages": "Entende Subcomum, mas não fala",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Salto Parado",
          "desc": "Salta até 6 m horizontal ou 3 m vertical sem precisar de impulso."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garras e um de Mordida."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "4d8+4",
          "dmgType": "Cortante",
          "save": "DES CD 16",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 22 (4d8 + 4) Cortante; contra alvo agarrado, TR DES CD 16 ou arranca um olho (sem olhos = Cego; reduzindo a 0 PV implanta ovo que eclode em 2 semanas causando 1d10 Conc./Cort./Perf.; Restauração Menor remove)."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "3d8+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 17 (3d8 + 4) Perfurante (2 acertos no mesmo alvo Médio ou menor o deixam Agarrado, CD 14)."
        }
      ],
      "bonusActions": [
        {
          "name": "Furtividade nas Sombras",
          "desc": "Em meia-luz ou escuridão, realiza Esconder-se."
        }
      ],
      "lore": "Predador insetoide subterrâneo com abdômen translúcido cheio de olhos devorados que cega exploradores e implanta ovos nas órbitas."
    },
    /* === ENTREGA 16: Tome of Beasts (Parte 7 + Apêndice A) === */
    {
      "id": "tob_devilbound_gnomish_prince",
      "source": "ToB",
      "priority": 4,
      "name": "Príncipe Gnômico Endiabrado",
      "en": "Devilbound Gnomish Prince",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Gnomo",
      "alignment": "Qualquer Mau",
      "cr": "9",
      "ac": 12,
      "hp": 104,
      "hpFormula": "19d6 + 38",
      "initBonus": 2,
      "speed": {
        "walk": 7.5
      },
      "attrs": {
        "FOR": 10,
        "DES": 14,
        "CON": 15,
        "INT": 16,
        "SAB": 12,
        "CAR": 22
      },
      "saves": {
        "CON": 6,
        "INT": 7,
        "CAR": 10
      },
      "skills": {
        "Arcanismo": 7,
        "Enganação": 10,
        "História": 7,
        "Persuasão": 10
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum, Infernal, Gnômico",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Vínculo Infernal / Bênção do Inferno",
          "desc": "Usa sentidos e fala através de seu diabrete no mesmo plano; ganha 21 PV temporários ao reduzir inimigo a 0 PV."
        }
      ],
      "actions": [
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 6,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 4 (1d4 + 2) Perfurante."
        },
        {
          "name": "Palavra de Banimento (1/Dia)",
          "dmg": "10d10",
          "dmgType": "Psíquico",
          "desc": "Ao acertar ataque, bane alvo aos Infernos até fim do próx. turno do príncipe, retornando com 55 (10d10) Psíquico."
        },
        {
          "name": "Conjuração Inata / Bruxo (15º nível)",
          "desc": "Carisma, CD 18 (+10 ataque; CA 15 com Armadura Arcana). Inatas — À vontade: Armadura Arcana, Detectar Magia, Vitalidade Vazia; 1/descanso: Cárcere de Energia, Criar Mortos-Vivos, Palavra de Poder: Atordoar. Bruxo — Truques: Ilusão Menor, Prestidigitação Arcana, Raio Místico, Toque Necrótico; 5º (3 espaços): Banimento, Bola de Fogo, Coluna de Fogo, Comando, Consagrar, Contato Extraplanar, Contramagia, Danação, Imobilizar Monstro, Invisibilidade, Muralha de Fogo, Porta Dimensional, Raio Ardente, Raio de Bruxa, Vidência, Voo."
        }
      ],
      "lore": "Nobre gnomo de sorriso cortês acompanhado de um familiar diabrete que mercadeja almas pelos Onze Infernos."
    },
    {
      "id": "tob_vine_troll_skeleton",
      "source": "ToB",
      "priority": 4,
      "name": "Troll Esqueleto das Vinhas",
      "en": "Vine Troll Skeleton",
      "size": "Grande",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "9",
      "ac": 16,
      "hp": 119,
      "hpFormula": "14d10 + 42",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 12,
        "CON": 16,
        "INT": 6,
        "SAB": 8,
        "CAR": 5
      },
      "saves": {
        "CON": 11
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado",
        "Surdo"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Nenhum",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Regeneração",
          "desc": "Recupera 5 PV/turno a até 3 m da vinha-mãe (bloqueado por Ácido ou Fogo; morre imediatamente se a árvore/coração ou dríade for destruída)."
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
          "reach": "1,5 m",
          "dmg": "3d10+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 21 (3d10 + 5) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "3d8+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 18 (3d8 + 5) Cortante."
        }
      ],
      "lore": "Esqueleto de troll tomado por vinhas florescentes vinculado ao coração encantado da árvore de uma dríade do espinho crepuscular."
    },
    {
      "id": "tob_ushabti",
      "source": "ToB",
      "priority": 4,
      "name": "Ushabti",
      "en": "Ushabti",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "9",
      "ac": 18,
      "hp": 105,
      "hpFormula": "10d10 + 50",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 21,
        "DES": 17,
        "CON": 20,
        "INT": 11,
        "SAB": 19,
        "CAR": 9
      },
      "saves": {
        "DES": 7,
        "CAR": 3
      },
      "skills": {
        "Arcanismo": 4,
        "História": 4,
        "Percepção": 8
      },
      "immunities": [
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 18",
      "languages": "Um idioma antigo",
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
        },
        {
          "name": "Aura Dinástica",
          "desc": "Iniciar turno a 4,5 m exige TR CON CD 17 ou sofre 9 (2d8) Necrótico e fica sem voz/componentes verbais até fim do próx. turno (imune 24h após passar)."
        },
        {
          "name": "Sanguessuga de Cura",
          "desc": "Qualquer cura mágica a até 9 m é dividida ao meio entre o alvo e o ushabti."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Cetro de Medjai e um de Khopesh."
        },
        {
          "name": "Cetro de Medjai",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Concussão",
          "extraDmg": "3d6 Veneno",
          "desc": "Acerto: 12 (2d6 + 5) Concussão mais 10 (3d6) Veneno."
        },
        {
          "name": "Khopesh",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 12 (2d6 + 5) Cortante."
        }
      ],
      "lore": "Estátua guardiã funerária de máscara mortuária dourada que rouba o fôlego e drena metade de qualquer cura mágica próxima."
    },
    /* === ENTREGA 17: Tome of Beasts 2 (Parte 1) === */
    {
      "id": "tob2_anzu",
      "source": "ToB2",
      "priority": 5,
      "name": "Anzu",
      "en": "Anzu",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro",
      "cr": "9",
      "ac": 16,
      "hp": 152,
      "hpFormula": "16d10 + 64",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "fly": 24
      },
      "attrs": {
        "FOR": 20,
        "DES": 14,
        "CON": 18,
        "INT": 7,
        "SAB": 15,
        "CAR": 10
      },
      "skills": {
        "Percepção": 6
      },
      "resistances": [
        "Fogo",
        "Elétrico"
      ],
      "senses": "Visão no Escuro 27 m; Percepção passiva 16",
      "languages": "Comum, Primordial",
      "habitats": [
        "Deserto",
        "Montanha",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Visão Aguçada",
          "desc": "Vantagem em Percepção baseada na visão."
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
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Elétrico",
          "desc": "Acerto: 14 (2d8 + 5) Perfurante mais 7 (2d6) Elétrico."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 12 (2d6 + 5) Cortante."
        },
        {
          "name": "Armas de Sopro (Recarga 5–6)",
          "save": "DES CD 16",
          "desc": "Cone de 18 m à escolha: Sopro de Fogo (45 [10d8] Fogo, TR DES CD 16 metade) ou Sopro de Água (38 [11d6] Concussão, empurrado 9 m e Caído; metade sem empurrar)."
        },
        {
          "name": "Relocação Relâmpago",
          "save": "DES CD 16",
          "dmg": "4d6",
          "dmgType": "Elétrico",
          "desc": "Teleporta-se até 18 m em forma de raio; criaturas a 1,5 m da origem ou destino fazem TR DES CD 16 ou 14 (4d6) Elétrico (metade em sucesso)."
        }
      ],
      "lore": "Ave de rapina elemental descendente do vento sul capaz de expelir fogo e torrentes de monção enquanto se teleporta em relâmpagos."
    },
    {
      "id": "tob2_aurora_horribilis",
      "source": "ToB2",
      "priority": 5,
      "name": "Aurora Horribilis",
      "en": "Aurora Horribilis",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "9",
      "ac": 15,
      "hp": 119,
      "hpFormula": "14d10 + 42",
      "initBonus": 5,
      "speed": {
        "walk": 0,
        "fly": 18
      },
      "attrs": {
        "FOR": 8,
        "DES": 20,
        "CON": 17,
        "INT": 7,
        "SAB": 14,
        "CAR": 21
      },
      "saves": {
        "SAB": 5,
        "CAR": 8
      },
      "skills": {
        "Acrobacia": 8,
        "Atuação": 8
      },
      "vulnerabilities": [
        "Energia"
      ],
      "immunities": [
        "Frio",
        "Psíquico",
        "Radiante"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Agarrado",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído",
        "Contido"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 12",
      "languages": "Dialeto do Vazio",
      "habitats": [
        "Ártico",
        "Montanha",
        "Planar (Plano Astral)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil; sofre 5 (1d10) Energia se terminar turno em objeto."
        },
        {
          "name": "Adjacente à Realidade",
          "desc": "Evasão contra qualquer salvaguarda de metade do dano; ataques contra ela têm Desvantagem (criaturas com Visão Verdadeira atacam normal mas fazem TR SAB CD 16 ou Incapacitadas com desl. 0 por 1 min)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Toque Escaldante."
        },
        {
          "name": "Toque Escaldante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "3d6+5",
          "dmgType": "Frio",
          "extraDmg": "3d6 Radiante",
          "desc": "Acerto: 15 (3d6 + 5) Frio mais 10 (3d6) Radiante."
        },
        {
          "name": "Canção do Vazio",
          "save": "SAB CD 16",
          "desc": "Criaturas vivas (sem Dialeto do Vazio) a 30 m que ouçam: TR SAB CD 16 ou Enfeitiçadas sob Confusão enquanto canta com Ação Bônus (>1 min causa loucura de longo prazo; imune 24h após passar)."
        }
      ],
      "lore": "Faixa luminosa aberrante escondida nas auroras polares que anuncia catástrofes cósmicas com melodias enlouquecedoras."
    },
    {
      "id": "tob2_ash_phoenix",
      "source": "ToB2",
      "priority": 5,
      "name": "Fênix de Cinzas",
      "en": "Ash Phoenix",
      "size": "Grande",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "9",
      "ac": 15,
      "hp": 105,
      "hpFormula": "14d10 + 28",
      "initBonus": 5,
      "speed": {
        "walk": 0,
        "fly": 27
      },
      "attrs": {
        "FOR": 17,
        "DES": 20,
        "CON": 15,
        "INT": 8,
        "SAB": 14,
        "CAR": 9
      },
      "saves": {
        "SAB": 5
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 8
      },
      "vulnerabilities": [
        "Radiante"
      ],
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Planície",
        "Colina",
        "Deserto"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aparência Falsa / Rejuvenescimento / Fraqueza ao Vento",
          "desc": "Imóvel parece fumaça; renasce em 1d10 dias no local da pira salvo ritual de Consagrar; Desvantagem em ataques/testes em vento forte."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garras de Cinzas (acertar ambos no mesmo alvo exige TR FOR CD 16 ou +7 [2d6] Necrótico curando a fênix em metade)."
        },
        {
          "name": "Garras de Cinzas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Fogo",
          "desc": "Acerto: 14 (2d8 + 5) Cortante mais 7 (2d6) Fogo."
        },
        {
          "name": "Tempestade de Cinzas (Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "8d6",
          "dmgType": "Necrótico",
          "desc": "Cone de 9 m: TR DES CD 16 ou 28 (8d6) Necrótico e Cego até fim do próx. turno (metade sem cegar)."
        }
      ],
      "bonusActions": [
        {
          "name": "Furtividade nas Sombras",
          "desc": "Em meia-luz ou escuridão, realiza Esconder-se."
        }
      ],
      "lore": "Ave de rapina morta-viva nascida de piras funerárias em massa manchadas com sangue de ave mágica que renasce em 1d10 dias até o local ser consagrado."
    },
    /* === ENTREGA 18: Tome of Beasts 2 (Parte 2) === */
    {
      "id": "tob2_dimensional_shambler",
      "source": "ToB2",
      "priority": 5,
      "name": "Errante Dimensional",
      "en": "Dimensional Shambler",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "9",
      "ac": 16,
      "hp": 102,
      "hpFormula": "12d10 + 36",
      "initBonus": 5,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 22,
        "DES": 21,
        "CON": 17,
        "INT": 21,
        "SAB": 16,
        "CAR": 13
      },
      "saves": {
        "DES": 9,
        "CON": 7,
        "INT": 9,
        "SAB": 7
      },
      "skills": {
        "Arcanismo": 9,
        "Atletismo": 10,
        "Percepção": 7,
        "Furtividade": 9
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
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 17",
      "languages": "Abissal, Infernal, Dialeto do Vazio",
      "habitats": [
        "Subterrâneo",
        "Urbano",
        "Planar (Planos Inferiores)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Forma Enlouquecedora",
          "desc": "Iniciar turno a 9 m vendo-o exige TR CON CD 16 ou Amedrontado até próx. turno e TR CON CD 16 para manter concentração (pode desviar o olhar)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garra (acertar ambos no mesmo alvo o deixa Agarrado, CD 16)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "2d10+6",
          "dmgType": "Cortante",
          "desc": "Acerto: 17 (2d10 + 6) Cortante."
        },
        {
          "name": "Arrastar Entre Planos",
          "save": "SAB CD 16",
          "dmg": "6d6",
          "dmgType": "Psíquico",
          "desc": "Arrasta alvo agarrado por múltiplas dimensões: TR SAB CD 16 ou 21 (6d6) Psíquico (metade em sucesso)."
        }
      ],
      "bonusActions": [
        {
          "name": "Olhar Entre / Passo Entre",
          "desc": "Enxerga 18 m dentro dos Planos Inferiores (ou vice-versa), ou desloca-se sozinho entre o Plano Material e um Plano Inferior."
        }
      ],
      "lore": "Caçador solitário símeo-insetoide que espreita e salta entre o Plano Material e os Planos Inferiores para emboscar alvos em locais fechados."
    },
    /* === ENTREGA 19: Tome of Beasts 2 (Parte 3) === */
    {
      "id": "tob2_darakhul_captain",
      "source": "ToB2",
      "priority": 5,
      "name": "Capitão Darakhul",
      "en": "Darakhul Captain",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "9",
      "ac": 16,
      "hp": 165,
      "hpFormula": "22d8 + 66",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 16,
        "CON": 17,
        "INT": 14,
        "SAB": 14,
        "CAR": 18
      },
      "skills": {
        "Lidar com Animais": 6,
        "Intuição": 6,
        "Intimidação": 8,
        "Percepção": 6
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Comum, Darakhul, Subcomum",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Mestre do Disfarce / Fedor / Desafio à Expulsão",
          "desc": "Vantagem em Enganação disfarçado (perde Fedor); iniciar turno a 1,5 m exige TR CON CD 15 ou Envenenado 1 turno; Vantagem contra expulsão em 9 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz Mordida, Garra e Espada Longa (ou quatro ataques de Espada Longa)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Necrótico",
          "save": "CON CD 15",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante + 7 (2d6) Necrótico; humanoide faz TR CON CD 15 ou Febre Darakhul."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Necrótico",
          "save": "CON CD 15",
          "desc": "Acerto: 11 (2d6 + 4) Cortante + 7 (2d6) Necrótico; ser vivo faz TR CON CD 15 ou Paralisado 1 min (>2 rodadas contrai Febre Darakhul)."
        },
        {
          "name": "Espada Longa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Necrótico",
          "desc": "Acerto: 8 (1d8 + 4) ou 9 (1d10 + 4) Cortante + 7 (2d6) Necrótico (mágica)."
        },
        {
          "name": "Besta Pesada",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "30/120 m",
          "dmg": "1d10+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Necrótico",
          "desc": "Acerto: 8 (1d10 + 3) Perfurante + 7 (2d6) Necrótico."
        },
        {
          "name": "Recrutamento Imperial (Recarga 6)",
          "save": "SAB CD 15",
          "dmg": "5d10",
          "dmgType": "Necrótico",
          "desc": "Alvo Incapacitado a 9 m: TR SAB CD 15 ou 27 (5d10) Necrótico reduzindo PV máx. igualmente (0 PV máx. ergue Lívido sob seu controle em 1d4 h; máx. 4)."
        },
        {
          "name": "Liderança (Recarga Descanso Curto)",
          "desc": "Por 1 min, aliados a 9 m somam +1d4 a ataques e salvaguardas."
        }
      ],
      "lore": "Oficial da guarda das cidades mortas-vivas que comanda patrulhas darakhul e recruta inimigos caídos como lívidos."
    },
    {
      "id": "tob2_thin_giant",
      "source": "ToB2",
      "priority": 5,
      "name": "Gigante Esguio",
      "en": "Thin Giant",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "9",
      "ac": 16,
      "hp": 168,
      "hpFormula": "16d12 + 64",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 23,
        "DES": 16,
        "CON": 18,
        "INT": 11,
        "SAB": 13,
        "CAR": 9
      },
      "saves": {
        "DES": 7,
        "CON": 8,
        "SAB": 5
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 11
      },
      "resistances": [
        "Concussão",
        "Necrótico"
      ],
      "conditionImmunities": [
        "Exaustão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Comum, Dialeto Obscuro, Gigante",
      "habitats": [
        "Subterrâneo",
        "Urbano",
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Contorcionista",
          "desc": "Passa facilmente por aberturas Médias e espreme-se por aberturas Pequenas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques corpo a corpo (no máximo uma Mordida Consumidora)."
        },
        {
          "name": "Mordida Consumidora",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "2d8+6",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Necrótico",
          "desc": "Acerto: 15 (2d8 + 6) Perfurante + 7 (2d6) Necrótico reduzindo PV máx. e curando o gigante igualmente (0 PV máx. mata)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "6 m",
          "dmg": "2d6+6",
          "dmgType": "Cortante",
          "desc": "Acerto: 13 (2d6 + 6) Cortante."
        }
      ],
      "lore": "Bicho-papão esquelético de braços longuíssimos que se contorce por poços e frestas Pequenas para emboscar vítimas."
    },
    /* === ENTREGA 20: Tome of Beasts 2 (Parte 4) === */
    {
      "id": "tob2_gulper_behemoth",
      "source": "ToB2",
      "priority": 5,
      "name": "Beemote Engolidor",
      "en": "Gulper Behemoth",
      "size": "Imenso",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "9",
      "ac": 16,
      "hp": 188,
      "hpFormula": "13d20 + 52",
      "initBonus": 0,
      "speed": {
        "walk": 0,
        "swim": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 10,
        "CON": 19,
        "INT": 4,
        "SAB": 10,
        "CAR": 5
      },
      "vulnerabilities": [
        "Perfurante"
      ],
      "resistances": [
        "Ácido",
        "Trovão"
      ],
      "conditionImmunities": [
        "Cego"
      ],
      "senses": "Percepção às Cegas 36 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Explosão Mortal / Ecolocalização / Respiração Aquática",
          "desc": "Ao morrer explode em 12 m (TR CON CD 16 ou 21 [6d6] Ácido); Vantagem em Percepção auditiva; respira só na água."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "6d10+7",
          "dmgType": "Perfurante",
          "desc": "Acerto: 40 (6d10 + 7) Perfurante, Agarrado (CD 16) e Contido."
        },
        {
          "name": "Engolir",
          "desc": "Morde alvo Grande ou menor agarrado engolindo-o: Cego, Contido, Cobertura Total, 14 (4d6) Ácido/turno (20+ dano interno exige TR CON CD 15 para não regurgitar)."
        },
        {
          "name": "Pulso Sônico (Recarga 5–6)",
          "save": "CON CD 16",
          "dmg": "6d6",
          "dmgType": "Trovão",
          "desc": "Cone de 18 m: TR CON CD 16 ou 21 (6d6) Trovão e Atordoado até fim do próx. turno (metade sem atordoar)."
        }
      ],
      "lairActions": [
        "Enguias e Algas (Iniciativa 20): alvo a 18 m faz TR FOR CD 15 ou fica Contido até próx. iniciativa 20.",
        "Jatos Ferventes: até 3 alvos a 18 m fazem TR CON CD 15 ou 10 (3d6) Fogo (ignora resistência aquática; metade em sucesso)."
      ],
      "lore": "Enguia abissal translúcida de mandíbula inflável e luzes bioluminescentes vulnerável a perfurações que explode em ácido ao morrer."
    },
    {
      "id": "tob2_keelbreaker_crab",
      "source": "ToB2",
      "priority": 5,
      "name": "Caranguejo Quebra-Quilha",
      "en": "Keelbreaker Crab",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "9",
      "ac": 16,
      "hp": 157,
      "hpFormula": "15d12 + 60",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "swim": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 10,
        "CON": 18,
        "INT": 3,
        "SAB": 12,
        "CAR": 10
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 4
      },
      "senses": "Percepção às Cegas 18 m; Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Costa",
        "Subaquático"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Carrancas Vivas / Monstro de Cerco",
          "desc": "3 carrancas (CA 15, 20 PV cada, dano não fere o caranguejo): enquanto ≥1 intacta, Vantagem em Percepção e pode usar Lamento; dobro de dano a estruturas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Lamento (se houver carranca viva) e faz dois ataques de Pinça."
        },
        {
          "name": "Pinça",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "3d8+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 17 (3d8 + 4) Concussão; Grande ou menor fica Agarrado (CD 16; 2 pinças)."
        },
        {
          "name": "Lamento",
          "save": "SAB/CON CD 16",
          "desc": "Role 1d6 (raio 18 m): 1–2 Aterrorizante (TR SAB CD 16 ou Amedrontado 1 min); 3–4 Enlouquecedor (TR SAB CD 16 ou 18 [4d8] Psíquico); 5–6 Atordoante (TR CON CD 16 ou 9 [2d8] Trovão e Atordoado 1 turno, metade sem atordoar)."
        }
      ],
      "lore": "Crustáceo colossal de águas rasas que afunda navios mágicos e decora a carapaça com três carrancas encantadas chorosas."
    },
    {
      "id": "tob2_huli_jing",
      "source": "ToB2",
      "priority": 5,
      "name": "Huli Jing",
      "en": "Huli Jing",
      "size": "Médio",
      "type": "Feérico",
      "tag": "Metamorfo",
      "alignment": "Neutro",
      "cr": "9",
      "ac": 14,
      "hp": 130,
      "hpFormula": "20d8 + 40",
      "initBonus": 4,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 15,
        "DES": 18,
        "CON": 14,
        "INT": 16,
        "SAB": 16,
        "CAR": 20
      },
      "saves": {
        "SAB": 7,
        "CAR": 9
      },
      "skills": {
        "Percepção": 11,
        "Persuasão": 9
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos (exceto ferro frio)"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 21",
      "languages": "Comum, Élfico, Silvestre",
      "habitats": [
        "Urbano",
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Maldição da Sorte e faz 2 Mordidas (raposa) ou 3 Adagas de Jade (humana)."
        },
        {
          "name": "Mordida (Raposa)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "4d6 Psíquico",
          "desc": "Acerto: 11 (2d6 + 4) Perfurante mais 14 (4d6) Psíquico."
        },
        {
          "name": "Adaga de Jade (Humana)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d4+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Psíquico",
          "desc": "Acerto: 6 (1d4 + 4) Perfurante mais 7 (2d6) Psíquico."
        },
        {
          "name": "Maldição da Sorte",
          "save": "SAB CD 16",
          "desc": "Inimigos a 18 m fazem TR SAB CD 16 ou sofrem Desvantagem em ataques/TR por 1 min (ou abençoa até 3 aliados com Vantagem em ataques/TR por 1 min)."
        },
        {
          "name": "Olhar Drenante (Recarga 5–6)",
          "save": "SAB CD 16",
          "dmg": "8d6",
          "dmgType": "Psíquico",
          "desc": "Cone de 9 m em seres vivos: TR SAB CD 16 ou 28 (8d6) Psíquico (metade em sucesso); cura PV igual ao maior dano causado."
        },
        {
          "name": "Metamorfo",
          "desc": "Alterna entre mulher humana de beleza sobrenatural e raposa branca de nove caudas."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 17 (+9 ataque), sem componentes materiais. À vontade: Enfeitiçar Pessoa, Invisibilidade (pessoal), Imagem Maior. 3/dia cada: Curar Ferimentos, Disfarçar-se, Medo. 2/dia cada: Rogar Maldição, Confusão. 1/dia cada: Adivinhação, Modificar Memória."
        }
      ],
      "lore": "Espírito raposa de nove caudas que vive entre mortais concedendo sorte ou infortúnio enquanto se alimenta de energia vital."
    },
    {
      "id": "tob2_kirikari",
      "source": "ToB2",
      "priority": 5,
      "name": "Kirikari",
      "en": "Kirikari",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "9",
      "ac": 16,
      "hp": 142,
      "hpFormula": "15d12 + 45",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 21,
        "DES": 17,
        "CON": 16,
        "INT": 4,
        "SAB": 14,
        "CAR": 4
      },
      "skills": {
        "Percepção": 6,
        "Furtividade": 11
      },
      "immunities": [
        "Ácido",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Sentido Sísmico 18 m; Percepção passiva 16",
      "languages": "Nenhum",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Bolor Corrosivo / Véu de Névoa",
          "desc": "Iniciar turno agarrado exige TR CON CD 15 ou 9 (2d8) Ácido; emite névoa de 9 m levemente obscurecida; causa +7 (2d6) dano quando escondida."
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
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d10+5",
          "dmgType": "Concussão",
          "extraDmg": "2d8 Ácido",
          "desc": "Acerto: 16 (2d10 + 5) Concussão mais 9 (2d8) Ácido."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "4d12+5",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Veneno",
          "desc": "Acerto: 31 (4d12 + 5) Perfurante + 10 (3d6) Veneno, Agarrado (CD 15) e Contido."
        },
        {
          "name": "Véu Cegante (Recarga 5–6)",
          "desc": "Intensifica a névoa em 9 m tornando a área fortemente obscurecida até o fim do próx. turno."
        }
      ],
      "bonusActions": [
        {
          "name": "Atacante Oculto",
          "desc": "Realiza a ação Esconder-se."
        }
      ],
      "lore": "Centopeia pantaneira gigante coberta por bolor emissor de névoa ácida que caça serpes para nutrir seu fungo simbiótico."
    },
    {
      "id": "tob2_kobold_war_machine",
      "source": "ToB2",
      "priority": 5,
      "name": "Máquina de Guerra Kobold",
      "en": "Kobold War Machine",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "9",
      "ac": 16,
      "hp": 114,
      "hpFormula": "12d10 + 48",
      "initBonus": 2,
      "speed": {
        "walk": 7.5
      },
      "attrs": {
        "FOR": 21,
        "DES": 14,
        "CON": 19,
        "INT": 2,
        "SAB": 7,
        "CAR": 1
      },
      "saves": {
        "DES": 6,
        "CON": 8
      },
      "skills": {
        "Atletismo": 9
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
        "Surdo",
        "Caído",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo",
        "Montanha",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Forma Imutável",
          "desc": "Imune a qualquer magia ou efeito que altere sua forma."
        },
        {
          "name": "Operadores / Monstro de Cerco",
          "desc": "Sem piloto faz apenas ação ou movimento; 1–3 Pequenos dentro (imunes a dano salvo crítico contra a máquina) destravam ação+movimento (1+), Investida (2+) e Correr/Desengajar bônus (3); dobro de dano a estruturas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Roda Espinhosa ou três de Cuspir Fogo."
        },
        {
          "name": "Roda Espinhosa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d10+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 16 (2d10 + 5) Perfurante (com 2+ operadores após mover 4,5 m+: +11 [2d10] Perfurante e TR FOR CD 16 ou Caído)."
        },
        {
          "name": "Cuspir Fogo",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "36 m",
          "dmg": "4d6",
          "dmgType": "Fogo",
          "desc": "Acerto: 14 (4d6) Fogo."
        },
        {
          "name": "Sopro de Fogo (Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "10d6",
          "dmgType": "Fogo",
          "desc": "Cone de 9 m: TR DES CD 16 ou 35 (10d6) Fogo (metade em sucesso)."
        }
      ],
      "lore": "Veículo blindado dracônico operado por até três kobolds que ganha investida com 2 pilotos e Correr/Desengajar bônus com 3."
    },
    {
      "id": "tob2_sasori_fukurowashi",
      "source": "ToB2",
      "priority": 5,
      "name": "Sasori Fukurowashi",
      "en": "Sasori Fukurowashi",
      "size": "Médio",
      "type": "Feérico",
      "tag": "Kami",
      "alignment": "Neutro e Bom",
      "cr": "9",
      "ac": 17,
      "hp": 123,
      "hpFormula": "19d8 + 38",
      "initBonus": 4,
      "speed": {
        "walk": 12,
        "climb": 6,
        "fly": 24
      },
      "attrs": {
        "FOR": 17,
        "DES": 19,
        "CON": 15,
        "INT": 11,
        "SAB": 21,
        "CAR": 19
      },
      "saves": {
        "DES": 8,
        "SAB": 9
      },
      "skills": {
        "Percepção": 9,
        "Furtividade": 8
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo",
        "Elétrico",
        "Trovão",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 18 m; Percepção passiva 19",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Floresta",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Sobrevoo / Audição e Visão Aguçadas",
          "desc": "Não provoca oportunidades ao voar; Vantagem em Percepção (visão/audição)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Garra, um de Ferrão e um de Garras Aviárias."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 13 (2d8 + 4) Concussão e Agarrado (CD 14; 2 garras)."
        },
        {
          "name": "Ferrão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d10+4",
          "dmgType": "Perfurante",
          "extraDmg": "4d10 Veneno",
          "save": "CON CD 14",
          "desc": "Acerto: 9 (1d10 + 4) Perfurante + 22 (4d10) Veneno (TR CON CD 14 metade)."
        },
        {
          "name": "Garras Aviárias",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (1d6 + 4) Cortante."
        }
      ],
      "bonusActions": [
        {
          "name": "Salto Etéreo",
          "desc": "Alterna entre o Plano Material e o Plano Etéreo."
        }
      ],
      "lore": "Kami protetor noturno com forma híbrida de coruja e escorpião que patrulha florestas transitando pelo Plano Etéreo."
    },
    /* === ENTREGA 21: Tome of Beasts 2 (Parte 6) === */
    {
      "id": "tob2_thornheart_guardian",
      "source": "ToB2",
      "priority": 5,
      "name": "Guardião Coração-de-Espinhos",
      "en": "Thornheart Guardian",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "9",
      "ac": 18,
      "hp": 133,
      "hpFormula": "14d10 + 56",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 10,
        "CON": 18,
        "INT": 7,
        "SAB": 14,
        "CAR": 1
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
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Entende os idiomas do criador, mas não fala",
      "habitats": [
        "Floresta",
        "Pântano"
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
          "name": "Passo Silvestre",
          "desc": "Ignora terreno difícil e espinhos de plantas não mágicas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Espadas Grandes Farpadas e um Chicote Espinhoso."
        },
        {
          "name": "Espada Grande Farpada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Perfurante",
          "desc": "Acerto: 13 (2d8 + 4) Cortante mais 7 (2d6) Perfurante."
        },
        {
          "name": "Chicote Espinhoso",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "4,5 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 11 (2d6 + 4) Perfurante; Médio ou menor fica Agarrado (CD 16), Contido e sofre acertos automáticos do Chicote."
        },
        {
          "name": "Aperto da Sarça (Recarga 5–6)",
          "save": "FOR CD 16",
          "dmg": "2d6/turno",
          "dmgType": "Necrótico",
          "desc": "Raio 6 m vira terreno difícil por 1 min: entrar/iniciar turno exige TR FOR CD 16 ou Contido sofrendo 7 (2d6) Necrótico/turno (ação FOR CD 16 liberta)."
        }
      ],
      "lore": "Cavaleiro seduzido por bruxas e fundido a uma armadura negra do Sombral com coração de espinhos."
    },
    {
      "id": "tob2_shriekbat",
      "source": "ToB2",
      "priority": 5,
      "name": "Morcego-Gritador",
      "en": "Shriekbat",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "9",
      "ac": 15,
      "hp": 178,
      "hpFormula": "17d12 + 68",
      "initBonus": 1,
      "speed": {
        "walk": 6,
        "fly": 30
      },
      "attrs": {
        "FOR": 24,
        "DES": 12,
        "CON": 18,
        "INT": 3,
        "SAB": 10,
        "CAR": 7
      },
      "saves": {
        "DES": 5,
        "CON": 8
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 5
      },
      "immunities": [
        "Trovão"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Ecolocalização",
          "desc": "Perde Percepção às Cegas enquanto Surdo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e uma Garra."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "3d8+7",
          "dmgType": "Perfurante",
          "desc": "Acerto: 20 (3d8 + 7) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "3d6+7",
          "dmgType": "Cortante",
          "desc": "Acerto: 17 (3d6 + 7) Cortante, Agarrado (CD 19) e Contido (máx. 1)."
        },
        {
          "name": "Guincho (Recarga 5–6)",
          "save": "CON CD 16",
          "dmg": "12d6",
          "dmgType": "Trovão",
          "desc": "Cone de 9 m: TR CON CD 16 ou 42 (12d6) Trovão (falha por 5+ fica Atordoado 1 min; metade em sucesso)."
        }
      ],
      "lore": "Morcego subterrâneo colossal de ecolocalização subsônica ocasionalmente criado na juventude por adestradores kobolds."
    },
    {
      "id": "tob2_righteous_sentinel",
      "source": "ToB2",
      "priority": 5,
      "name": "Sentinela Justo",
      "en": "Righteous Sentinel",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Leal e Bom",
      "cr": "9",
      "ac": 15,
      "hp": 104,
      "hpFormula": "11d10 + 44",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 21,
        "DES": 10,
        "CON": 18,
        "INT": 8,
        "SAB": 11,
        "CAR": 3
      },
      "skills": {
        "Percepção": 6
      },
      "vulnerabilities": [
        "Trovão"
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
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 16",
      "languages": "Celestial, Comum",
      "habitats": [
        "Urbano",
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
        },
        {
          "name": "Agressão Reflexiva / Espelho Defletor",
          "desc": "Desvantagem contra quem não o atingiu no último min; Vantagem contra quem o feriu na rodada anterior; em ataque mágico à distância rola 1d6 (5 anula; 6 reflete ao conjurador)."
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
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d10+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 16 (2d10 + 5) Concussão."
        },
        {
          "name": "Distorcer Reflexo (Recarga 6)",
          "save": "SAB CD 15",
          "dmg": "4d10",
          "dmgType": "Psíquico",
          "desc": "Alvo a 9 m que veja o escudo: TR SAB CD 15 (Desv. se Mau) ou 22 (4d10) Psíquico e Amedrontado 1 min sofrendo 11 (2d10) Psíquico/turno (metade sem amedrontar)."
        }
      ],
      "reactions": [
        {
          "name": "Retribuição Reflexiva",
          "desc": "+3 na CA contra um ataque corpo a corpo visível; se o ataque errar, o atacante sofre 11 (2d10) Psíquico."
        }
      ],
      "lore": "Guardião prateado criado por deuses da paz para selar relíquias malignas com escudo espelhado que reflete magias e a alma de intrusos."
    },
    {
      "id": "tob2_shukankor",
      "source": "ToB2",
      "priority": 5,
      "name": "Shukankor",
      "en": "Shukankor",
      "size": "Enorme",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "9",
      "ac": 17,
      "hp": 115,
      "hpFormula": "11d12 + 44",
      "initBonus": 1,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 22,
        "DES": 12,
        "CON": 18,
        "INT": 8,
        "SAB": 12,
        "CAR": 6
      },
      "skills": {
        "Atletismo": 10,
        "Percepção": 9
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
      "senses": "Visão no Escuro 36 m; Percepção passiva 19",
      "languages": "Dialeto Obscuro",
      "habitats": [
        "Deserto",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Muitos Olhos / Bando Próprio",
          "desc": "Vantagem em Percepção visual e contra Cego; Vantagem em ataques se uma réplica estiver a 1,5 m do alvo."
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
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "2d8+6",
          "dmgType": "Perfurante",
          "desc": "Acerto: 15 (2d8 + 6) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "2d6+6",
          "dmgType": "Cortante",
          "desc": "Acerto: 13 (2d6 + 6) Cortante."
        },
        {
          "name": "Terror Duplicante (1/Dia)",
          "desc": "Cria 4 réplicas (estatísticas de Bico-de-Machado com Muitos Olhos e Bando Próprio; sobreviver 24 h torna-as independentes e viram Shukankors em 1 mês)."
        }
      ],
      "reactions": [
        {
          "name": "Sacrificar Réplica",
          "desc": "Redireciona um ataque visível para uma réplica a até 1,5 m."
        }
      ],
      "lore": "Aberração emplumada verde-e-púrpura de múltiplos pedúnculos oculares que gera clones descartáveis para flanquear e absorver golpes."
    },
    /* === ENTREGA 22: Tome of Beasts 2 (Parte 5) === */
    {
      "id": "tob2_plague_spirit",
      "source": "ToB2",
      "priority": 5,
      "name": "Espírito da Peste",
      "en": "Plague Spirit",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "9",
      "ac": 14,
      "hp": 150,
      "hpFormula": "20d8 + 60",
      "initBonus": 4,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 10,
        "DES": 18,
        "CON": 17,
        "INT": 2,
        "SAB": 18,
        "CAR": 16
      },
      "saves": {
        "DES": 8,
        "SAB": 8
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
        "Doente",
        "Exaustão",
        "Amedrontado",
        "Envenenado",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Pântano",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Névoa Decrépita / Caçador dos Vivos",
          "desc": "Névoa de 1,5 km × 18 m: cada dia dentro exige TR CON CD 16 ou envelhece 5% da expectativa de vida; sente a maior concentração de vida em 80 km."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um Toque Debilitante e dois Incensários."
        },
        {
          "name": "Incensário",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Necrótico",
          "desc": "Acerto: 13 (2d8 + 4) Concussão mais 7 (2d6) Necrótico."
        },
        {
          "name": "Toque Debilitante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "4d6",
          "dmgType": "Necrótico",
          "desc": "Acerto: 14 (4d6) Necrótico e -1d6 FOR até descanso curto/longo (0 FOR mata)."
        },
        {
          "name": "Dança da Morte (Recarga 5–6)",
          "save": "CON CD 16",
          "dmg": "8d6",
          "dmgType": "Necrótico",
          "desc": "Raio 6 m que o veja: TR CON CD 16 ou 28 (8d6) Necrótico e Amedrontado 1 min (metade sem amedrontar)."
        }
      ],
      "lore": "Figura mascarada dançante de incensário de obsidiana cercada por 1,5 km de névoa verde que envelhece e seca cidades e florestas inteiras."
    },
    {
      "id": "tob2_oasis_keeper",
      "source": "ToB2",
      "priority": 5,
      "name": "Guardião do Oásis",
      "en": "Oasis Keeper",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "9",
      "ac": 15,
      "hp": 123,
      "hpFormula": "13d12 + 39",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 14,
        "CON": 16,
        "INT": 3,
        "SAB": 12,
        "CAR": 8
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
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 6 m, Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Secreções Pacificadoras / Camuflagem / Prender Respiração",
          "desc": "1 h de ferrão na água envenena o oásis (beber exige TR CON CD 15 ou compelido a ficar 24 h com Desv. em Percepção); Vantagem em Furtividade na areia; prende fôlego 30 min."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um Ferrão e uma Mordida."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "3d10+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 21 (3d10 + 5) Perfurante."
        },
        {
          "name": "Ferrão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "2d8+5",
          "dmgType": "Perfurante",
          "extraDmg": "4d6 Veneno",
          "save": "CON CD 15",
          "desc": "Acerto: 14 (2d8 + 5) Perfurante; TR CON CD 15 ou 14 (4d6) Veneno e Incapacitado 1 min (metade sem incapacitar)."
        }
      ],
      "lore": "Serpente colossal cor de areia que impregna a água de oásis com sedativo para compelir caravanas a permanecerem e desaparecerem aos poucos."
    },
    {
      "id": "tob2_murgrik",
      "source": "ToB2",
      "priority": 5,
      "name": "Murgrik",
      "en": "Murgrik",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "9",
      "ac": 18,
      "hp": 152,
      "hpFormula": "16d10 + 64",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "fly": 6,
        "swim": 12
      },
      "attrs": {
        "FOR": 23,
        "DES": 10,
        "CON": 18,
        "INT": 6,
        "SAB": 14,
        "CAR": 9
      },
      "skills": {
        "Atletismo": 10,
        "Percepção": 6
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Entende Dialeto Obscuro, mas não fala",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Frenesi de Sangue / Voo Tentacular / Olfato Aguçado / Prender Respiração",
          "desc": "Vantagem contra feridos; voo cai à metade se agarrando; prende fôlego 30 min."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e dois Tentáculos."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "2d8+6",
          "dmgType": "Perfurante",
          "desc": "Acerto: 15 (2d8 + 6) Perfurante."
        },
        {
          "name": "Tentáculos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "1d6+6",
          "dmgType": "Concussão",
          "desc": "Acerto: 9 (1d6 + 6) Concussão; Médio ou menor fica Agarrado (CD 18) e Contido (máx. 2)."
        },
        {
          "name": "Bocarra Estomacal",
          "desc": "Morde alvo Médio/menor agarrado engolindo-o: Cego, Contido, 14 (4d6) Ácido/turno (20+ dano interno exige TR CON CD 14 para não regurgitar; máx. 1)."
        },
        {
          "name": "Ululações Perturbadoras (Recarga 6)",
          "save": "SAB CD 14",
          "dmg": "6d6",
          "dmgType": "Psíquico",
          "desc": "Raio 9 m que ouça: TR SAB CD 14 ou 21 (6d6) Psíquico e Amedrontado 1 min (metade sem amedrontar)."
        }
      ],
      "lore": "Jacaré mutado pelo Abismo com boca na barriga e cauda-hélice de tentáculos que recua inexplicavelmente diante de garças reais ou ilusórias."
    },
    {
      "id": "tob2_nharyth",
      "source": "ToB2",
      "priority": 5,
      "name": "Nharyth",
      "en": "Nharyth",
      "size": "Enorme",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "9",
      "ac": 17,
      "hp": 168,
      "hpFormula": "16d12 + 64",
      "initBonus": 2,
      "speed": {
        "walk": 0,
        "fly": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 15,
        "CON": 18,
        "INT": 5,
        "SAB": 14,
        "CAR": 7
      },
      "skills": {
        "Percepção": 6,
        "Furtividade": 6
      },
      "resistances": [
        "Concussão",
        "Psíquico"
      ],
      "conditionImmunities": [
        "Cego",
        "Surdo",
        "Paralisado"
      ],
      "senses": "Percepção às Cegas 36 m (cego além disso); Percepção passiva 16",
      "languages": "Entende Dialeto Obscuro, mas não fala",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Armadilha de Espinhos",
          "desc": "10 min cria cubo 6 m de teia de 24 espinhos (Percepção CD 20): entrar/iniciar turno exige TR DES CD 16 ou crava 1d4 espinhos (1d4 Perf./espinho/turno; >4 espinhos: TR CON CD 16 ou Paralisado 1 min; ação remove 1d4)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Tapas Espinhosos ou dois Tiros de Espinho."
        },
        {
          "name": "Tapa Espinhoso",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "1d8+5",
          "dmgType": "Concussão",
          "extraDmg": "1d6+5 Perfurante",
          "save": "CON CD 16",
          "desc": "Acerto: 9 (1d8 + 5) Concussão + 8 (1d6 + 5) Perfurante; TR CON CD 16 ou Paralisado até fim do próx. turno."
        },
        {
          "name": "Tiro de Espinho",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "9/36 m",
          "dmg": "3d6+2",
          "dmgType": "Perfurante",
          "save": "CON CD 16",
          "desc": "Acerto: 12 (3d6 + 2) Perfurante; TR CON CD 16 ou desl. metade até fim do próx. turno (crítico paralisa sem TR)."
        }
      ],
      "lore": "Emaranhado flutuante de intestinos que ignora antimagia e tece armadilhas quase invisíveis de espinhos paralisantes."
    },
    {
      "id": "tob2_pine_doom",
      "source": "ToB2",
      "priority": 5,
      "name": "Pinheiro da Ruína",
      "en": "Pine Doom",
      "size": "Enorme",
      "type": "Planta",
      "tag": "",
      "alignment": "Neutro",
      "cr": "9",
      "ac": 16,
      "hp": 172,
      "hpFormula": "15d12 + 75",
      "initBonus": -2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 7,
        "CON": 21,
        "INT": 11,
        "SAB": 16,
        "CAR": 12
      },
      "skills": {
        "Natureza": 8,
        "Percepção": 7
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Concussão",
        "Perfurante"
      ],
      "senses": "Percepção passiva 17",
      "languages": "Druídico, Silvestre",
      "habitats": [
        "Ártico",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aparência Falsa / Resina Pegajosa / Monstro de Cerco",
          "desc": "Imóvel parece pinheiro comum; tocá-lo agarra (CD 16) e Contém, e armas Conc./Perf. a 1,5 m fazem TR FOR CD 16 ou grudam (4 L de álcool limpa e suprime 1 min); dobro de dano a estruturas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Pancadas ou duas Pinhas de Seiva."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "3d6+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 15 (3d6 + 5) Concussão."
        },
        {
          "name": "Pinha de Seiva",
          "atkType": "À Distância",
          "atkBonus": 9,
          "range": "9/36 m",
          "dmg": "2d4+5",
          "dmgType": "Cortante",
          "save": "DES CD 16",
          "desc": "Acerto: 10 (2d4 + 5) Cortante; alvo e raio 1,5 m fazem TR DES CD 16 ou Contidos em seiva (ação FOR CD 16 liberta)."
        },
        {
          "name": "Saraivada de Pinhas (Recarga 6)",
          "save": "DES CD 16",
          "dmg": "6d4",
          "dmgType": "Cortante",
          "desc": "Raio 9 m: TR DES CD 16 ou 15 (6d4) Cortante (metade em sucesso)."
        }
      ],
      "lore": "Pinheiro colossal de pinhas cortantes e resina ultra-adesiva que protege bosques do norte e prende armas inimigas."
    },
    /* === ENTREGA 23: Tome of Beasts 2 (Parte 7 + Apêndice) === */
    {
      "id": "tob2_warmth_thief",
      "source": "ToB2",
      "priority": 5,
      "name": "Ladrão de Calor",
      "en": "Warmth Thief",
      "size": "Miúdo",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "9",
      "ac": 16,
      "hp": 112,
      "hpFormula": "15d4 + 75",
      "initBonus": 4,
      "speed": {
        "walk": 3,
        "fly": 12
      },
      "attrs": {
        "FOR": 11,
        "DES": 18,
        "CON": 20,
        "INT": 17,
        "SAB": 15,
        "CAR": 18
      },
      "saves": {
        "DES": 8,
        "SAB": 6,
        "CAR": 8
      },
      "skills": {
        "Enganação": 8,
        "Prestidigitação": 8,
        "Furtividade": 8
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos (exceto ferro frio)"
      ],
      "immunities": [
        "Frio"
      ],
      "conditionImmunities": [
        "Paralisado",
        "Caído"
      ],
      "senses": "Visão Verdadeira 18 m; Percepção passiva 12",
      "languages": "Comum, Silvestre, Umbral",
      "habitats": [
        "Ártico"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Aura Rouba-Calor / Fisiologia Gélida",
          "desc": "Início do turno dele: criaturas a 1,5 m fazem TR CON CD 16 ou 7 (2d6) Frio (cura o maior dano); cada hora acima de 4 °C exige TR CON CD 15 ou +1 exaustão."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garra Congelante."
        },
        {
          "name": "Garra Congelante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "extraDmg": "4d6 Frio",
          "save": "CON CD 16",
          "desc": "Acerto: 7 (1d6 + 4) Cortante + 14 (4d6) Frio (cura metade do Frio); TR CON CD 16 ou enregelado 1 min sofrendo 7 (2d6) Frio/turno (humanoide morto enregelado vira Assombração Gélida em 24 h)."
        }
      ],
      "lore": "Fada azul amaldiçoada pela Rainha da Noite a roubar calor corporal de mortais para sobreviver sem suportar temperaturas acima de 4 °C."
    },
    {
      "id": "tob2_wraith_bear",
      "source": "ToB2",
      "priority": 5,
      "name": "Urso Aparição",
      "en": "Wraith Bear",
      "size": "Grande",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "9",
      "ac": 13,
      "hp": 133,
      "hpFormula": "14d10 + 56",
      "initBonus": 3,
      "speed": {
        "walk": 0,
        "fly": 18
      },
      "attrs": {
        "FOR": 18,
        "DES": 16,
        "CON": 18,
        "INT": 10,
        "SAB": 16,
        "CAR": 15
      },
      "skills": {
        "Percepção": 7,
        "Sobrevivência": 7
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo",
        "Elétrico",
        "Trovão",
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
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
        "Contido"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 17",
      "languages": "Idiomas que conhecia em vida",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil; sofre 5 (1d10) Energia se terminar turno em objeto."
        },
        {
          "name": "Detectar Parentes / Regeneração Drenante",
          "desc": "Sabe direção do parente vivo mais próximo no plano; regenera 10 PV/turno matando toda vegetação viva a 1,5 m."
        }
      ],
      "actions": [
        {
          "name": "Dreno de Vida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "6d8+4",
          "dmgType": "Necrótico",
          "save": "CON CD 16",
          "desc": "Acerto: 31 (6d8 + 4) Necrótico; TR CON CD 16 ou PV máx. reduzido igualmente até descanso longo (0 PV máx. mata)."
        },
        {
          "name": "Rugido Funesto (Recarga 6)",
          "save": "SAB CD 15",
          "desc": "Cone de 9 m que ouça: TR SAB CD 15 ou Incapacitado 1 min (sucesso ainda fica Amedrontado até fim do próx. turno)."
        }
      ],
      "lore": "Espírito ancestral urso corrompido por necromantes para caçar e exterminar a própria linhagem familiar enquanto murcha a mata ao redor."
    },
    /* === ENTREGA 24: Tome of Beasts 3 (Parte 1) === */
    {
      "id": "tob3_ursan_archon",
      "source": "ToB3",
      "priority": 6,
      "name": "Arconte Ursino",
      "en": "Ursan Archon",
      "size": "Grande",
      "type": "Celestial",
      "tag": "",
      "alignment": "Caótico e Bom",
      "cr": "9",
      "ac": 16,
      "hp": 142,
      "hpFormula": "15d10 + 60",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 21,
        "DES": 14,
        "CON": 18,
        "INT": 13,
        "SAB": 17,
        "CAR": 16
      },
      "saves": {
        "CON": 8,
        "SAB": 7,
        "CAR": 7
      },
      "skills": {
        "Atletismo": 9,
        "Intimidação": 7
      },
      "resistances": [
        "Radiante",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Frio"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Caído"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 13",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Ártico",
        "Planar (Planos Superiores)"
      ],
      "treasure": "Armamentos",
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
          "name": "Imprudente / Implacável",
          "desc": "Pode atacar com Vantagem dando Vantagem contra si; 1/descanso reduz queda a 0 PV por ≤30 dano para 1 PV."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Machados Grandes (pode trocar um por Rugido Trovejante)."
        },
        {
          "name": "Machado Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d12+5",
          "dmgType": "Cortante",
          "extraDmg": "3d8 Energia",
          "desc": "Acerto: 18 (2d12 + 5) Cortante mais 13 (3d8) Energia."
        },
        {
          "name": "Rugido Trovejante (Recarga 5–6)",
          "save": "CON CD 16",
          "dmg": "8d8",
          "dmgType": "Trovão",
          "desc": "Cone de 9 m: TR CON CD 16 ou 36 (8d8) Trovão (metade em sucesso); inimigos em 18 m que ouçam fazem TR SAB CD 15 (Desv. no cone) ou Amedrontados 1 min."
        }
      ],
      "reactions": [
        {
          "name": "Rugido Revigorante",
          "desc": "Ao reduzir inimigo a 0 PV, aliados a 18 m ganham 14 (4d6) PV temp. e Vantagem no próx. TR (se debilitados) ou próx. ataque."
        }
      ],
      "lore": "Herói povo-urso elevado a urso polar alado celestial que combate o mal com fúria imprudente e rugidos inspiradores."
    },
    {
      "id": "tob3_arcane_scavenger",
      "source": "ToB3",
      "priority": 6,
      "name": "Catador Arcano",
      "en": "Arcane Scavenger",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Neutro",
      "cr": "9",
      "ac": 17,
      "hp": 127,
      "hpFormula": "17d10 + 34",
      "initBonus": 4,
      "speed": {
        "walk": 3,
        "fly": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 18,
        "CON": 14,
        "INT": 16,
        "SAB": 16,
        "CAR": 13
      },
      "saves": {
        "DES": 8,
        "SAB": 7
      },
      "skills": {
        "Arcanismo": 7,
        "Percepção": 7
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Energia",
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
      "senses": "Visão Verdadeira 18 m; Percepção passiva 17",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo",
        "Deserto",
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Sobrecarga Mística / Detonação Ruinosa",
          "desc": "Com ≤metade dos PV dobra desl. e ganha 1 ação extra/turno por 3 rodadas (sofre 3d6 Fogo ao final); ao morrer explode em 9 m (TR DES CD 16 ou 21 [6d6] Energia, arremessado 12 m e Caído)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Garras Agarradoras ou três Feixes de Escavação."
        },
        {
          "name": "Garra Agarradora",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "4,5 m",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Energia",
          "desc": "Acerto: 13 (2d8 + 4) Concussão + 7 (2d6) Energia e Agarrado (CD 16; 8 garras)."
        },
        {
          "name": "Feixe de Escavação",
          "atkType": "Mágico à Distância",
          "atkBonus": 7,
          "range": "18 m",
          "dmg": "5d6+3",
          "dmgType": "Fogo",
          "desc": "Acerto: 20 (5d6 + 3) Fogo."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência, CD 15, sem componentes materiais. À vontade: Detectar Magia, Localizar Objeto. 3/dia cada: Contramagia, Dissipar Magia."
        }
      ],
      "lore": "Polvo metálico alienígena de oito garras que vasculha ruínas em busca de itens mágicos e explode violentamente ao ser destruído."
    },
    {
      "id": "tob3_animated_offal",
      "source": "ToB3",
      "priority": 6,
      "name": "Vísceras Animadas",
      "en": "Animated Offal",
      "size": "Enorme",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "9",
      "ac": 8,
      "hp": 207,
      "hpFormula": "18d12 + 90",
      "initBonus": -2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 6,
        "CON": 20,
        "INT": 1,
        "SAB": 7,
        "CAR": 1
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
      "senses": "Percepção às Cegas 36 m (cego além disso); Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Carne Fluida / Sentido de Cura",
          "desc": "Passa por 15 cm; sente curas/poções em 36 m e ao ser curado ganha +2 CA, Vant. TR DES e Pseudópode como Ação Bônus por 1 min."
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
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d6+4",
          "dmgType": "Concussão",
          "extraDmg": "4d8 Necrótico",
          "desc": "Acerto: 11 (2d6 + 4) Concussão + 18 (4d8) Necrótico, Agarrado (CD 16; máx. 2) e 25% de quebrar uma poção de cura carregada absorvendo-a."
        }
      ],
      "bonusActions": [
        {
          "name": "Absorver",
          "save": "CON CD 17",
          "dmg": "4d8",
          "dmgType": "Necrótico",
          "desc": "Alvo agarrado: TR CON CD 17 ou 18 (4d8) Necrótico (cura metade ou ganha PV temp. até 48; acima de 48 cria novo Limo Pequeno de 10 PV; morto assim exige Ressurreição)."
        }
      ],
      "lore": "Massa nauseante de restos cirúrgicos animada por sobras de magia de cura que sente poções e feitiços curativos a 36 m e se fortalece com eles."
    },
    /* === ENTREGA 25: Tome of Beasts 3 (Parte 2) === */
    {
      "id": "tob3_coastline_reaper",
      "source": "ToB3",
      "priority": 6,
      "name": "Ceifador Costeiro",
      "en": "Coastline Reaper",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "9",
      "ac": 16,
      "hp": 144,
      "hpFormula": "17d10 + 51",
      "initBonus": 4,
      "speed": {
        "walk": 3,
        "swim": 12
      },
      "attrs": {
        "FOR": 10,
        "DES": 18,
        "CON": 17,
        "INT": 4,
        "SAB": 14,
        "CAR": 8
      },
      "saves": {
        "DES": 8,
        "CON": 7
      },
      "skills": {
        "Atletismo": 4,
        "Furtividade": 8,
        "Sobrevivência": 6
      },
      "resistances": [
        "Frio",
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Costa",
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Órgãos Brilhantes / Respiração Aquática",
          "desc": "Submerso emite meia-luz azul 3 m; prende fôlego 30 min fora d'água."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Chicotes Tentaculares e um Tentáculo Urticante."
        },
        {
          "name": "Chicote Tentacular",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "4,5 m",
          "dmg": "3d6+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 14 (3d6 + 4) Concussão."
        },
        {
          "name": "Tentáculo Urticante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "4,5 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Veneno",
          "save": "CON CD 16",
          "desc": "Acerto: 7 (1d6 + 4) Perfurante + 9 (2d8) Veneno; TR CON CD 16 (Desv. se Amedrontado) ou Paralisado 1 min."
        },
        {
          "name": "Semblante Aterrorizante (Recarga 5–6)",
          "save": "SAB CD 16",
          "dmg": "6d6",
          "dmgType": "Psíquico",
          "desc": "Humanoides em 9 m que o vejam: TR SAB CD 16 ou 21 (6d6) Psíquico e Amedrontado 1 min (metade sem amedrontar)."
        }
      ],
      "lore": "Água-viva costeira monstruosa que contrai a carne ao redor dos órgãos azulados formando um crânio coroado de espinhos."
    },
    {
      "id": "tob3_clockwork_scorpion",
      "source": "ToB3",
      "priority": 6,
      "name": "Escorpião Mecânico",
      "en": "Clockwork Scorpion",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "9",
      "ac": 16,
      "hp": 95,
      "hpFormula": "10d10 + 40",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 13,
        "CON": 19,
        "INT": 3,
        "SAB": 12,
        "CAR": 1
      },
      "skills": {
        "Percepção": 5
      },
      "resistances": [
        "Fogo",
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
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 18 m; Percepção passiva 15",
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
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um Ferrão e duas Garras."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d12+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 10 (1d12 + 4) Concussão e Agarrado (CD 16; 2 garras)."
        },
        {
          "name": "Ferrão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d10+4",
          "dmgType": "Perfurante",
          "extraDmg": "4d10 Veneno",
          "save": "CON CD 16",
          "desc": "Acerto: 9 (1d10 + 4) Perfurante + 22 (4d10) Veneno + solução (TR CON CD 16): Elixir Alucinógeno (1 min ataca criatura mais próxima; sucesso: Enfeitiçado 1 turno); Solução Sonífera (Inconsciente 1 min; sucesso: Incapacitado 1 turno); ou Paralítico Vocal (Envenenado mudo 1 min; sucesso: 1 turno)."
        },
        {
          "name": "Jato Ácido (Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "12d6",
          "dmgType": "Ácido",
          "desc": "Cone de 4,5 m: TR DES CD 16 ou 42 (12d6) Ácido (metade em sucesso)."
        }
      ],
      "reactions": [
        {
          "name": "Bicos de Gás",
          "desc": "Ao sofrer dano, criaturas a 1,5 m sofrem 5 (1d10) Veneno (+5 [1d10] Fogo se o golpe foi de Fogo)."
        }
      ],
      "lore": "Obra-prima de engenharia e alquimia cheia de frascos coloridos na cauda e bicos de gás inflamável sob a armadura."
    },
    {
      "id": "tob3_chaos_creeper",
      "source": "ToB3",
      "priority": 6,
      "name": "Trepadeira do Caos",
      "en": "Chaos Creeper",
      "size": "Médio",
      "type": "Planta",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "9",
      "ac": 16,
      "hp": 150,
      "hpFormula": "20d8 + 60",
      "initBonus": 4,
      "speed": {
        "walk": 4.5,
        "climb": 3
      },
      "attrs": {
        "FOR": 13,
        "DES": 18,
        "CON": 16,
        "INT": 10,
        "SAB": 12,
        "CAR": 17
      },
      "skills": {
        "Enganação": 7,
        "Persuasão": 7
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Cego",
        "Surdo",
        "Envenenado",
        "Caído"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 10",
      "languages": "Silvestre, Telepatia 18 m",
      "habitats": [
        "Colina",
        "Montanha"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Cornucópia Maravilhosa (1d8)",
          "desc": "1 Nuvem de borboletas (9 m cegante); 2 Restauração Menor; 3 Gás venenoso (6 m, TR CON CD 16 ou 22 [5d8] Veneno); 4 Cura 22 (5d8) PV; 5 2d4 Enxames de Insetos; 6 Resistência elemental 8 h; 7 Esquilo 10 min (TR CON CD 16); 8 Remove maldições/doenças."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Chicotes de Vinha ou duas Bombas de Fruta."
        },
        {
          "name": "Chicote de Vinha",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "4d6+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 18 (4d6 + 4) Concussão."
        },
        {
          "name": "Bomba de Fruta",
          "atkType": "À Distância",
          "atkBonus": 8,
          "range": "9/36 m",
          "dmg": "5d10+4",
          "dmgType": "Ácido",
          "desc": "Acerto: 31 (5d10 + 4) Ácido/Frio/Fogo/Elétrico/Veneno/Trovão (escolha) OU ativa efeito aleatório de Cornucópia Maravilhosa."
        }
      ],
      "lore": "Planta feérica de folhas douradas que negocia frutos mágicos de efeitos imprevisíveis (gastar espaço 3º+ ou 2 Dados de Vida permite escolher o efeito)."
    },
    /* === ENTREGA 26: Tome of Beasts 3 (Parte 3) === */
    {
      "id": "tob3_garmvvolf",
      "source": "ToB3",
      "priority": 6,
      "name": "Garmvvolf",
      "en": "Garmvvolf",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "9",
      "ac": 14,
      "hp": 189,
      "hpFormula": "18d12 + 72",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 15,
        "CON": 19,
        "INT": 5,
        "SAB": 12,
        "CAR": 7
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 6
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Ártico",
        "Montanha",
        "Planar (Submundo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Audição e Olfato Aguçados",
          "desc": "Vantagem em testes de Percepção que dependam da audição ou olfato."
        },
        {
          "name": "Múltiplas Cabeças / Investida Esmagadora / Vigília",
          "desc": "25+ dano num turno decepa 1 cabeça (sem Fogo nascem 2 novas +10 PV cada no fim do turno); Vantagem contra controle mental; sempre 1 cabeça acordada."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz tantas Mordidas quantas cabeças possuir (começa com 3)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "1d6+5",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Veneno",
          "desc": "Acerto: 8 (1d6 + 5) Perfurante + 10 (3d6) Veneno (após Investida 6 m+: TR FOR CD 16 ou Caído, Mordida bônus)."
        },
        {
          "name": "Uivo Tripartite (Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "5d6+5d6",
          "dmgType": "Veneno",
          "desc": "Cone 9 m: TR DES CD 16 ou 17 (5d6) Veneno + 17 (5d6) Trovão e Amedrontado 1 min (metade sem amedrontar)."
        }
      ],
      "lore": "Cão de guarda do tamanho de um elefante com três cabeças regenerativas como hidra, fiel a deuses da morte e do submundo."
    },
    {
      "id": "tob3_hellfire_giant",
      "source": "ToB3",
      "priority": 6,
      "name": "Gigante do Fogo Infernal",
      "en": "Hellfire Giant",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "9",
      "ac": 16,
      "hp": 168,
      "hpFormula": "16d12 + 64",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 23,
        "DES": 15,
        "CON": 19,
        "INT": 10,
        "SAB": 12,
        "CAR": 17
      },
      "saves": {
        "DES": 5,
        "CON": 6,
        "SAB": 4
      },
      "skills": {
        "Atletismo": 10,
        "Percepção": 5,
        "Sobrevivência": 5
      },
      "resistances": [
        "Fogo"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Gigante, Infernal",
      "habitats": [
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Maldição da Morte / Camuflagem em Pedra",
          "desc": "Ao morrer explode runas em 6 m: TR CON CD 16 (Desv. Corruptores) ou amaldiçoado 7 dias (Desv. TR e 1º ataque/turno); Vantagem em Furtividade em rochas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Clavas Grandes ou duas Rajadas Rúnicas."
        },
        {
          "name": "Clava Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "4,5 m",
          "dmg": "3d8+6",
          "dmgType": "Concussão",
          "extraDmg": "2d8 Fogo",
          "desc": "Acerto: 19 (3d8 + 6) Concussão mais 9 (2d8) Fogo (mágica)."
        },
        {
          "name": "Rajada Rúnica",
          "atkType": "Mágico à Distância",
          "atkBonus": 7,
          "range": "18 m",
          "dmg": "4d10+3",
          "dmgType": "Energia",
          "save": "CON CD 16",
          "desc": "Acerto: 25 (4d10 + 3) Energia; TR CON CD 16 (Desv. Corruptores) ou desl. metade 1 turno."
        },
        {
          "name": "Runa de Invisibilidade",
          "desc": "Fica Invisível (concentração) até atacar."
        }
      ],
      "reactions": [
        {
          "name": "Escudo Rúnico",
          "desc": "+4 na CA contra um ataque visível enquanto não Invisível."
        }
      ],
      "lore": "Gigante da pedra marcado por runas de malaquita infernais que se rebelou contra seus escravizadores e agora caça corruptores."
    },
    /* === ENTREGA 27: Tome of Beasts 3 (Parte 4) === */
    {
      "id": "tob3_wood_hag",
      "source": "ToB3",
      "priority": 6,
      "name": "Bruxa da Mata",
      "en": "Wood Hag",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "9",
      "ac": 16,
      "hp": 170,
      "hpFormula": "20d8 + 80",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 18,
        "INT": 12,
        "SAB": 21,
        "CAR": 15
      },
      "saves": {
        "FOR": 7,
        "CON": 8,
        "SAB": 9
      },
      "skills": {
        "Enganação": 6,
        "Percepção": 9,
        "Furtividade": 6,
        "Sobrevivência": 9
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 19",
      "languages": "Comum, Élfico, Silvestre",
      "habitats": [
        "Floresta",
        "Pântano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Una com a Mata / Passo Florestal / Falar com Feras e Plantas",
          "desc": "Imóvel parece tronco podre; atravessa plantas/espinhos sem dano; comunica-se com bestas e plantas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras ou duas Farpas Tóxicas."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "extraDmg": "4d8 Veneno",
          "desc": "Acerto: 10 (2d6 + 3) Cortante mais 18 (4d8) Veneno."
        },
        {
          "name": "Farpa Tóxica",
          "atkType": "Mágico à Distância",
          "atkBonus": 9,
          "range": "18 m",
          "dmg": "1d4+5",
          "dmgType": "Perfurante",
          "extraDmg": "4d8 Veneno",
          "save": "CON CD 16",
          "desc": "Acerto: 7 (1d4 + 5) Perfurante + 18 (4d8) Veneno; TR CON CD 16 ou Envenenado e Paralisado 1 min (ação Medicina CD 13 remove farpa)."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria, CD 17, sem materiais. À vontade: Enfeitiçar Pessoa, Emaranhar. 3/dia: Ampliar Plantas. 1/dia: Praga."
        }
      ],
      "bonusActions": [
        {
          "name": "Palavra Urticante",
          "save": "CAR CD 16",
          "desc": "Alvo a 9 m que a entenda: TR CAR CD 16 ou enfurecido 1 turno (Vant. corpo a corpo, ataques contra ele têm Vant., ataca criatura mais próxima exceto a bruxa)."
        }
      ],
      "lore": "Anciã coberta de musgos, cogumelos e lesmas que habita selvas enevoadas e provoca inimigos até que ataquem os próprios amigos."
    },
    {
      "id": "tob3_brine_hag",
      "source": "ToB3",
      "priority": 6,
      "name": "Bruxa da Salmoura",
      "en": "Brine Hag",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "9",
      "ac": 16,
      "hp": 150,
      "hpFormula": "20d8 + 60",
      "initBonus": 1,
      "speed": {
        "walk": 4.5,
        "swim": 12
      },
      "attrs": {
        "FOR": 17,
        "DES": 12,
        "CON": 16,
        "INT": 14,
        "SAB": 16,
        "CAR": 19
      },
      "skills": {
        "Enganação": 8,
        "Intuição": 7,
        "Percepção": 7,
        "Intimidação": 8,
        "Persuasão": 8
      },
      "conditionImmunities": [
        "Enfeitiçado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 17",
      "languages": "Aquan, Comum, Silvestre",
      "habitats": [
        "Costa",
        "Subaquático"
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
          "name": "Aura Poluída / Submarinista / Falar com Criaturas Aquáticas",
          "desc": "Submersa, seres na mesma água em 6 m fazem TR CON CD 16 ou Envenenados; Vantagem em Percepção/Sobrevivência/Furtividade submersa; fala com feras/monstros nadadores."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras e um Tapa de Cauda."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Veneno",
          "save": "CON CD 16",
          "desc": "Acerto: 12 (2d8 + 3) Cortante + 7 (2d6) Veneno; TR CON CD 16 ou Incapacitado 1 turno (falha por 5+: Paralisado 1 turno)."
        },
        {
          "name": "Tapa de Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d12+3",
          "dmgType": "Concussão",
          "save": "FOR CD 16",
          "desc": "Acerto: 16 (2d12 + 3) Concussão; TR FOR CD 16 ou empurrado 3 m."
        },
        {
          "name": "Guinchado (Recarga 5–6)",
          "save": "CON CD 16",
          "dmg": "6d10",
          "dmgType": "Trovão",
          "desc": "Cone 9 m: TR CON CD 16 ou 33 (6d10) Trovão e Atordoado 1 turno (metade sem atordoar)."
        },
        {
          "name": "Habitantes das Profundezas (1/Dia)",
          "desc": "Convoca 4 Tubarões de Recife, 2 Enxames de Piranhas ou 1 Besta nadadora ND ≤2 por 1 h."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 16, sem materiais. À vontade: Ilusão Menor. 3/dia cada: Enfeitiçar Pessoa, Imagem Maior. 1/dia: Controlar Água."
        }
      ],
      "lore": "Feérica marinha corrompida de cauda de enguia e cracas que manipula náufragos e polui as águas ao redor."
    },
    {
      "id": "tob3_khargi",
      "source": "ToB3",
      "priority": 6,
      "name": "Khargi",
      "en": "Khargi",
      "size": "Enorme",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "9",
      "ac": 16,
      "hp": 147,
      "hpFormula": "14d12 + 56",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "fly": 6
      },
      "attrs": {
        "FOR": 20,
        "DES": 12,
        "CON": 18,
        "INT": 10,
        "SAB": 15,
        "CAR": 9
      },
      "saves": {
        "DES": 5,
        "CON": 8,
        "SAB": 6
      },
      "resistances": [
        "Fogo",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado",
        "Caído"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Entende Abissal e Infernal, mas não fala",
      "habitats": [
        "Deserto",
        "Colina",
        "Planar (Planos Inferiores)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Infestação Mortal / Enxames da Morte",
          "desc": "Tocar/acertar a 1,5 m causa 7 (2d6) Veneno; ao morrer libera 2d4 Enxames de Insetos adjacentes."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e duas Patas."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "2d8+5",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "desc": "Acerto: 14 (2d8 + 5) Perfurante mais 7 (2d6) Veneno."
        },
        {
          "name": "Patas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d4+5",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Veneno",
          "desc": "Acerto: 10 (2d4 + 5) Concussão mais 7 (2d6) Veneno."
        },
        {
          "name": "Sopro Enxameante (Recarga 5–6)",
          "save": "CON CD 16",
          "dmg": "9d6",
          "dmgType": "Veneno",
          "desc": "Cone 9 m: TR CON CD 16 ou 31 (9d6) Veneno (metade em sucesso)."
        }
      ],
      "reactions": [
        {
          "name": "Carapaça Adaptativa",
          "desc": "Ao sofrer Ácido/Frio/Energia/Elétrico/Trovão ganha resistência e +7 (2d6) desse tipo nos ataques até fim do próx. turno."
        }
      ],
      "lore": "Besouro corruptor colossal coberto de insetos peçonhentos venerado por cultos de pragas que explode em enxames ao morrer."
    },
    {
      "id": "tob3_myrmex_speaker",
      "source": "ToB3",
      "priority": 6,
      "name": "Orador Myrmex",
      "en": "Myrmex Speaker",
      "size": "Grande",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "9",
      "ac": 16,
      "hp": 119,
      "hpFormula": "14d10 + 42",
      "initBonus": 1,
      "speed": {
        "walk": 12,
        "burrow": 12,
        "climb": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 13,
        "CON": 17,
        "INT": 12,
        "SAB": 16,
        "CAR": 10
      },
      "skills": {
        "Percepção": 7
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
      "senses": "Percepção às Cegas 18 m; Percepção passiva 17",
      "languages": "Entende Comum, Terran e Subcomum (não fala), Telepatia 36 m",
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
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante mais 7 (2d6) Veneno."
        },
        {
          "name": "Deslocar Terra",
          "atkType": "Mágico à Distância",
          "atkBonus": 7,
          "range": "18 m",
          "dmg": "0",
          "dmgType": "Concussão",
          "desc": "Alvo no solo: empurrado 4,5 m e desl. metade 1 turno."
        },
        {
          "name": "Barragem de Estática (Recarga 5–6)",
          "save": "INT CD 15",
          "dmg": "4d8",
          "dmgType": "Psíquico",
          "desc": "Alvos escolhidos em 9 m: TR INT CD 15 ou 18 (4d8) Psíquico (metade em sucesso)."
        },
        {
          "name": "Muralha de Terra",
          "desc": "Ergue painel 3×3 m de pedra (CA 13, 15 PV) a 9 m."
        }
      ],
      "bonusActions": [
        {
          "name": "Manipulação da Terra",
          "desc": "Molda cubo 1,5 m de terra a 9 m ou alterna terreno difícil em 3 m."
        }
      ],
      "lore": "Representante democraticamente elevado por uma colônia de 12+ myrmex para falar telepaticamente com outras culturas."
    },
    {
      "id": "tob3_incandescent_one",
      "source": "ToB3",
      "priority": 6,
      "name": "Ser Incandescente",
      "en": "Incandescent One",
      "size": "Médio",
      "type": "Celestial",
      "tag": "",
      "alignment": "Caótico e Bom",
      "cr": "9",
      "ac": 16,
      "hp": 144,
      "hpFormula": "17d8 + 68",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "fly": 18,
        "swim": 18
      },
      "attrs": {
        "FOR": 16,
        "DES": 18,
        "CON": 18,
        "INT": 11,
        "SAB": 17,
        "CAR": 18
      },
      "saves": {
        "CON": 8,
        "SAB": 7,
        "CAR": 8
      },
      "skills": {
        "Intuição": 7,
        "Percepção": 7
      },
      "resistances": [
        "Frio",
        "Radiante",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Agarrado",
        "Envenenado",
        "Caído",
        "Contido"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 17",
      "languages": "Todos, Telepatia 36 m",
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
          "name": "Sobrevoo",
          "desc": "Não provoca ataques de oportunidade ao voar para fora do alcance inimigo."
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
          "name": "Forma Aquosa / Luminoso",
          "desc": "Ocupa espaços inimigos e passa por 30 cm; emite meia-luz 1,5 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Pancadas ou três Raios Astrais."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Concussão",
          "extraDmg": "4d8 Frio",
          "desc": "Acerto: 11 (2d6 + 4) Concussão mais 18 (4d8) Frio."
        },
        {
          "name": "Raio Astral",
          "atkType": "Mágico à Distância",
          "atkBonus": 8,
          "range": "36 m",
          "dmg": "4d6+4",
          "dmgType": "Radiante",
          "desc": "Acerto: 18 (4d6 + 4) Radiante e próx. ataque contra o alvo até próx. turno tem Vantagem."
        }
      ],
      "bonusActions": [
        {
          "name": "Inspiração Celestial",
          "desc": "Alvo a 18 m soma +1d4 a ataques e TR até início do próx. turno do celestial."
        }
      ],
      "lore": "Celestial de água oceânica luminescente formado em torno de um meteorito celestial caído que protege náufragos e combate piratas."
    },
    /* === ENTREGA 28: Tome of Beasts 3 (Parte 5) === */
    {
      "id": "tob3_bonecage_constrictor",
      "source": "ToB3",
      "priority": 6,
      "name": "Constritora Gaiola-de-Ossos",
      "en": "Bonecage Constrictor",
      "size": "Enorme",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "9",
      "ac": 16,
      "hp": 175,
      "hpFormula": "14d12 + 84",
      "initBonus": 3,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 19,
        "DES": 16,
        "CON": 22,
        "INT": 6,
        "SAB": 8,
        "CAR": 5
      },
      "saves": {
        "FOR": 8,
        "DES": 7
      },
      "vulnerabilities": [
        "Concussão",
        "Trovão"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado",
        "Caído"
      ],
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 9 m; Percepção passiva 9",
      "languages": "Entende Comum e Darakhul, mas não fala",
      "habitats": [
        "Subterrâneo",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Prisão Necrótica",
          "desc": "Catívos engaiolados estabilizam automaticamente a 0 PV e deixam de sofrer dano de Engaiolar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Mordidas e um Engaiolar."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Necrótico",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante mais 7 (2d6) Necrótico."
        },
        {
          "name": "Engaiolar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "save": "DES CD 16",
          "desc": "Acerto: 11 (2d6 + 4) Perfurante; Médio/menor faz TR DES CD 16 ou preso na gaiola (máx. 6; Contido, 10 [3d6] Necrótico/turno, sem atacar/fugir para fora; 20+ dano/turno exige TR CON CD 16 [Desv. se Trovão] ou solta todos)."
        },
        {
          "name": "Esmagar",
          "save": "FOR CD 16",
          "dmg": "2d6+4",
          "dmgType": "Concussão",
          "desc": "Todos engaiolados: TR FOR CD 16 ou 11 (2d6 + 4) Concussão."
        }
      ],
      "lore": "Serpente necrotecnológica de dezenas de caixas torácicas criada pelos darakhul para transportar até seis prisioneiros estabilizados à beira da morte."
    },
    {
      "id": "tob3_star_nosed_diopsid",
      "source": "ToB3",
      "priority": 6,
      "name": "Diópsido Nariz-de-Estrela",
      "en": "Star-Nosed Diopsid",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "9",
      "ac": 16,
      "hp": 153,
      "hpFormula": "18d10 + 54",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "burrow": 4.5,
        "fly": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 14,
        "CON": 17,
        "INT": 17,
        "SAB": 16,
        "CAR": 15
      },
      "saves": {
        "CON": 7,
        "INT": 7,
        "SAB": 7
      },
      "skills": {
        "Percepção": 7,
        "Furtividade": 6
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 18 m; Percepção passiva 17",
      "languages": "Dialeto Obscuro, Subcomum, Telepatia 30 m (90 m própria espécie)",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Veneno Mutagênico",
          "desc": "Envenenado trata diópsidos como Enfeitiçado; a cada 24 h faz TR CON CD 16 ou -5 (2d4) PV máx. (0 PV vira novo Diópsido; só Restauração Maior cura)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um Ferrão e dois Tentáculos."
        },
        {
          "name": "Ferrão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "4d10+4",
          "dmgType": "Perfurante",
          "save": "CON CD 16",
          "desc": "Acerto: 26 (4d10 + 4) Perfurante; Humanoide faz TR CON CD 16 ou Veneno Mutagênico."
        },
        {
          "name": "Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "3d8+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 17 (3d8 + 4) Concussão e Agarrado (CD 16; máx. 2 Grandes/menores)."
        },
        {
          "name": "Compartilhar Sentidos / Controlar Envenenado (3/Dia)",
          "save": "SAB CD 16",
          "desc": "A 90 m de envenenado: vê/ouve pelos sentidos dele (Ação Bônus mantém); ou impõe Sugestão (TR SAB CD 16; sucesso sofre 11 [2d10] Psíquico e Desv. próx. TR)."
        }
      ],
      "lore": "Aberração insetoide inteligente de hastes oculares que usa humanoides envenenados como espiões inconscientes até transformá-los em novos diópsidos."
    },
    {
      "id": "tob3_sinoper_ooze",
      "source": "ToB3",
      "priority": 6,
      "name": "Limo Sinople",
      "en": "Sinoper Ooze",
      "size": "Médio",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "9",
      "ac": 7,
      "hp": 170,
      "hpFormula": "20d8 + 80",
      "initBonus": -3,
      "speed": {
        "walk": 6,
        "climb": 6
      },
      "attrs": {
        "FOR": 21,
        "DES": 5,
        "CON": 19,
        "INT": 3,
        "SAB": 14,
        "CAR": 4
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Ácido",
        "Frio",
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Exaustão",
        "Amedrontado",
        "Caído",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        },
        {
          "name": "Amorfo / Aparência Falsa",
          "desc": "Passa por 2,5 cm; imóvel numa parede imita qualquer pintura que já tocou."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Respingo de Tinta."
        },
        {
          "name": "Respingo de Tinta",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 9,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "3d8+5",
          "dmgType": "Ácido",
          "desc": "Acerto: 18 (3d8 + 5) Ácido e cobre de tinta (par = cor quente; ímpar = cor fria; ação limpa)."
        },
        {
          "name": "Fomentar Pigmento (Recarga 4–6)",
          "save": "CON CD 16",
          "dmg": "10d6",
          "dmgType": "Fogo",
          "desc": "Criaturas pintadas em 18 m: TR CON CD 16 ou 35 (10d6) Fogo (quente) ou Frio (fria) e Envenenado 1 min, limpando a tinta (metade sem envenenar)."
        }
      ],
      "lore": "Tinta viva nascida de quadros saturados de magia que imita afrescos por anos até queimar ou congelar intrusos cobertos de pigmento."
    },
    {
      "id": "tob3_stargazer",
      "source": "ToB3",
      "priority": 6,
      "name": "Mira-Estrelas",
      "en": "Stargazer",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "9",
      "ac": 17,
      "hp": 168,
      "hpFormula": "16d12 + 64",
      "initBonus": 0,
      "speed": {
        "walk": 4.5,
        "burrow": 6
      },
      "attrs": {
        "FOR": 20,
        "DES": 10,
        "CON": 18,
        "INT": 3,
        "SAB": 14,
        "CAR": 4
      },
      "saves": {
        "FOR": 9
      },
      "skills": {
        "Percepção": 6,
        "Furtividade": 8
      },
      "conditionImmunities": [
        "Caído"
      ],
      "senses": "Sentido Sísmico 18 m; Percepção passiva 16",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Costa"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Mordidas ou Pancadas (pode trocar 1 Mordida por Armadilha de Asas) e dois Chicotes de Gavinha."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "3d8+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 18 (3d8 + 5) Perfurante."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "3d6+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 15 (3d6 + 5) Concussão."
        },
        {
          "name": "Chicote de Gavinha (12/Descanso)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "6 m",
          "dmg": "0",
          "dmgType": "Concussão",
          "desc": "Agarra (CD 16) e Contém (gavinha CA 10, 20 PV)."
        },
        {
          "name": "Armadilha de Asas",
          "save": "DES CD 16",
          "dmg": "4d6",
          "dmgType": "Concussão",
          "desc": "Raio 1,5 m: TR DES CD 16 (Desv. se agarrado) ou 14 (4d6) Concussão e preso (máx. 2; Cego, Contido, cobertura total, 10 [3d6] Conc./turno; ação FOR CD 16 escapa)."
        }
      ],
      "bonusActions": [
        {
          "name": "Puxar",
          "desc": "Puxa até 2 alvos agarrados até 4,5 m na sua direção."
        }
      ],
      "reactions": [
        {
          "name": "Fechar Armadilha",
          "save": "DES CD 16",
          "desc": "Quando alguém pisa até 3 m acima dele enterrado, emerge prendendo ocupantes como Armadilha de Asas."
        }
      ],
      "lore": "Predador arenoso híbrido de arraia, crocodilo e planta carnívora que se enterra e fecha suas asas sobre quem pisar acima."
    },
    {
      "id": "tob3_slayer_rakshasa",
      "source": "ToB3",
      "priority": 6,
      "name": "Rakshasa Matador",
      "en": "Slayer Rakshasa",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "9",
      "ac": 18,
      "hp": 142,
      "hpFormula": "19d8 + 57",
      "initBonus": 5,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 20,
        "CON": 16,
        "INT": 13,
        "SAB": 14,
        "CAR": 18
      },
      "skills": {
        "Enganação": 8,
        "Intuição": 6,
        "Percepção": 6,
        "Furtividade": 9
      },
      "vulnerabilities": [
        "Perfurante de armas mágicas empunhadas por criaturas Boas"
      ],
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Comum, Infernal",
      "habitats": [
        "Urbano",
        "Planar (Nove Infernos)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Imunidade Mágica Limitada",
          "desc": "Imune a magias ≤4º círculo (Vantagem contra as demais)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Floretes ou três Bestas Leves."
        },
        {
          "name": "Florete",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "1d8+5",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "save": "CON CD 16",
          "desc": "Acerto: 9 (1d8 + 5) Perfurante + 7 (2d6) Veneno; TR CON CD 16 ou Envenenado 1 turno."
        },
        {
          "name": "Besta Leve",
          "atkType": "À Distância",
          "atkBonus": 9,
          "range": "24/96 m",
          "dmg": "1d8+5",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "save": "CON CD 16",
          "desc": "Acerto: 9 (1d8 + 5) Perfurante + 7 (2d6) Veneno; TR CON CD 16 ou Envenenado 1 turno."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 16, sem materiais. À vontade: Detectar Pensamentos, Disfarçar-se. 3/dia: Invisibilidade. 1/dia: Despistar."
        }
      ],
      "bonusActions": [
        {
          "name": "Ação Ardilosa / Levar Vantagem",
          "desc": "Correr/Desengajar/Esconder-se; ou estuda alvo a 9 m ganhando Vantagem e +9 (2d8) Perfurante no próx. ataque."
        }
      ],
      "reactions": [
        {
          "name": "Salto Sombrio",
          "desc": "Quando alguém entra a 1,5 m na meia-luz/escuridão, teleporta-se até 9 m para outra sombra."
        }
      ],
      "lore": "Espião e assassino de elite dos rakshasas que assume dezenas de identidades e salta entre sombras quando encurralado."
    },
    {
      "id": "tob3_pelagic_blush_worm",
      "source": "ToB3",
      "priority": 6,
      "name": "Verme Rubro Pelágico",
      "en": "Pelagic Blush Worm",
      "size": "Imenso",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "9",
      "ac": 17,
      "hp": 188,
      "hpFormula": "13d20 + 52",
      "initBonus": 2,
      "speed": {
        "walk": 0,
        "swim": 15
      },
      "attrs": {
        "FOR": 23,
        "DES": 14,
        "CON": 19,
        "INT": 1,
        "SAB": 12,
        "CAR": 4
      },
      "saves": {
        "DES": 6,
        "CON": 8,
        "SAB": 5
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 6
      },
      "immunities": [
        "Ácido",
        "Frio"
      ],
      "senses": "Percepção às Cegas 36 m; Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Ecolocalização / Monstro de Cerco / Respiração Aquática",
          "desc": "Perde Percepção às Cegas se Surdo; dobro de dano a estruturas; respira só submerso."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e uma Barbatana Caudal."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "3d8+6",
          "dmgType": "Perfurante",
          "save": "DES CD 16",
          "desc": "Acerto: 19 (3d8 + 6) Perfurante; Grande/menor faz TR DES CD 16 ou Engolido (Cego, Contido, 14 [4d6] Ácido/turno; 25+ dano interno: TR CON CD 18 ou regurgita)."
        },
        {
          "name": "Barbatana Caudal",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "3d6+6",
          "dmgType": "Cortante",
          "extraDmg": "3d6+6 Concussão",
          "desc": "Acerto: 16 (3d6 + 6) Cortante mais 16 (3d6 + 6) Concussão."
        },
        {
          "name": "Espuma Ácida Rubra (Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "9d6",
          "dmgType": "Ácido",
          "desc": "Cone 9 m (submerso) ou linha 15×1,5 m (acima d'água): TR DES CD 16 ou 31 (9d6) Ácido (metade em sucesso)."
        }
      ],
      "lore": "Primo marinho translúcido do verme púrpura que cora de carmesim antes de vomitar ácido estomacal."
    },
    /* === ENTREGA 29: Tome of Beasts 3 (Parte 6 + Apêndice NPCs) === */
    {
      "id": "tob3_truant_devourer",
      "source": "ToB3",
      "priority": 6,
      "name": "Devorador de Apóstatas",
      "en": "Truant Devourer",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Qualquer Alinhamento",
      "cr": "9",
      "ac": 16,
      "hp": 156,
      "hpFormula": "24d8 + 48",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 12,
        "DES": 17,
        "CON": 14,
        "INT": 16,
        "SAB": 18,
        "CAR": 13
      },
      "skills": {
        "Percepção": 8,
        "Religião": 7,
        "Furtividade": 7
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
        "Exaustão",
        "Amedrontado",
        "Paralisado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 27 m; Percepção passiva 18",
      "languages": "Comum + até 3 idiomas",
      "habitats": [
        "Planar (Submundo)",
        "Deserto"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Sentido de Herege / Resistência à Expulsão",
          "desc": "Detecta hereges da sua fé em 18 m (1,5 km direção); Vantagem contra expulsão."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Cutelos ou três Raios Necróticos (pode trocar um por Drenar Vida)."
        },
        {
          "name": "Cutelo do Devorador",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Necrótico",
          "desc": "Acerto: 10 (2d6 + 3) Cortante mais 9 (2d8) Necrótico."
        },
        {
          "name": "Drenar Vida",
          "atkType": "Mágico Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "3d8+4",
          "dmgType": "Necrótico",
          "save": "CON CD 16",
          "desc": "Acerto: 17 (3d8 + 4) Necrótico; TR CON CD 16 ou reduz PV máx. pelo dano."
        },
        {
          "name": "Raio Necrótico",
          "atkType": "Mágico à Distância",
          "atkBonus": 8,
          "range": "36 m",
          "dmg": "3d8+4",
          "dmgType": "Necrótico",
          "desc": "Acerto: 17 (3d8 + 4) Necrótico."
        },
        {
          "name": "Invisibilidade / Garras Agarradoras (Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "7d8",
          "dmgType": "Necrótico",
          "desc": "Fica Invisível; ou raio 4,5 m a 18 m faz TR DES CD 16 ou 31 (7d8) Necrótico e Contido 1 min (metade sem conter)."
        }
      ],
      "bonusActions": [
        {
          "name": "Passo Empoeirado",
          "desc": "Teleporta-se até 18 m numa nuvem de poeira."
        }
      ],
      "lore": "Gnoll morto-vivo executor dos deuses da morte enviado para caçar hereges, fugitivos do além e sacerdotes desertores."
    },
    {
      "id": "tob3_infested_duelist",
      "source": "ToB3",
      "priority": 6,
      "name": "Duelista Infestado",
      "en": "Infested Duelist",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Qualquer Raça",
      "alignment": "Caótico e Neutro",
      "cr": "9",
      "ac": 18,
      "hp": 144,
      "hpFormula": "32d8",
      "initBonus": 6,
      "speed": {
        "walk": 12,
        "climb": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 22,
        "CON": 10,
        "INT": 10,
        "SAB": 16,
        "CAR": 15
      },
      "saves": {
        "CON": 4,
        "SAB": 7,
        "CAR": 6
      },
      "skills": {
        "Acrobacia": 10,
        "Furtividade": 10
      },
      "resistances": [
        "Ácido"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Contido",
        "Envenenado"
      ],
      "senses": "Percepção passiva 13",
      "languages": "Qualquer um idioma (geralmente Comum)",
      "habitats": [
        "Floresta",
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Evasão / Sentido Parasita / Mobilidade Vegetal",
          "desc": "Evasão em TR DES; Vantagem em ataques contra Envenenados; oportunidades contra ele têm Desv. e levanta de Caído sem gastar movimento."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Pancada e duas Espadas Curtas, ou dois Disparos de Espinho."
        },
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "1d6+6",
          "dmgType": "Perfurante",
          "desc": "Acerto: 9 (1d6 + 6) Perfurante."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "2d8+6",
          "dmgType": "Concussão",
          "save": "CON CD 15",
          "desc": "Acerto: 15 (2d8 + 6) Concussão; TR CON CD 15 ou 14 (4d6) Veneno e Envenenado 1 min (metade sem envenenar)."
        },
        {
          "name": "Disparo de Espinho",
          "atkType": "À Distância",
          "atkBonus": 10,
          "range": "9/36 m",
          "dmg": "2d4+6",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "desc": "Acerto: 10 (2d4 + 5 no bloco) Perfurante mais 7 (2d6) Veneno."
        }
      ],
      "reactions": [
        {
          "name": "Nuvem de Esporos",
          "desc": "Ao sofrer ataque à distância, libera nuvem fortemente obscurecida em 1,5 m até próx. turno."
        }
      ],
      "lore": "Esgrimista desesperado que cultivou deliberadamente um fungo terminal no próprio corpo trocando a longevidade por agilidade sobre-humana."
    },
    {
      "id": "tob3_psychophant",
      "source": "ToB3",
      "priority": 6,
      "name": "Psicofante",
      "en": "Psychophant",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Qualquer Raça",
      "alignment": "Qualquer Alinhamento Não-Bom",
      "cr": "9",
      "ac": 15,
      "hp": 149,
      "hpFormula": "23d8 + 46",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 12,
        "CON": 14,
        "INT": 12,
        "SAB": 15,
        "CAR": 18
      },
      "skills": {
        "Enganação": 8,
        "Intimidação": 8,
        "Atuação": 8,
        "Persuasão": 8
      },
      "resistances": [
        "Psíquico"
      ],
      "senses": "Percepção passiva 12",
      "languages": "Quaisquer dois idiomas",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Ego Impenetrável",
          "desc": "Soma CAR na CA (sem armadura) e em todas as salvaguardas; Vantagem contra Enfeitiçado e Amedrontado."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Golpes Psíquicos (2 acertos no mesmo alvo: TR INT CD 16 ou Atordoado 1 turno)."
        },
        {
          "name": "Golpe Psíquico",
          "atkType": "Mágico Corpo a Corpo ou à Distância",
          "atkBonus": 8,
          "reach": "1,5 m",
          "range": "18 m",
          "dmg": "4d6+4",
          "dmgType": "Psíquico",
          "desc": "Acerto: 18 (4d6 + 4) Psíquico."
        },
        {
          "name": "Tempestade Cerebral (Recarga 6)",
          "save": "INT CD 16",
          "dmg": "9d6",
          "dmgType": "Psíquico",
          "desc": "Raio 9 m: TR INT CD 16 ou 31 (9d6) Psíquico e Envenenado de enxaqueca 1 min (metade sem envenenar)."
        },
        {
          "name": "Conjuração (Psiônica)",
          "desc": "Carisma, CD 16, sem componentes. À vontade: Detectar Pensamentos, Mãos Mágicas (invisível), Taumaturgia. 3/dia cada: Enfeitiçar Pessoa, Sugestão. 1/dia cada: Levitação, Telecinese."
        }
      ],
      "bonusActions": [
        {
          "name": "Entortar a Colher",
          "save": "SAB CD 16",
          "desc": "Arma não mágica em 9 m (TR SAB CD 16 evita) entorta causando metade do dano com Desv. até Consertar/descanso curto."
        }
      ],
      "reactions": [
        {
          "name": "Apelar aos Fervorosos",
          "desc": "Troca de lugar com aliado a 1,5 m fazendo-o assumir o ataque."
        }
      ],
      "lore": "Líder de culto ou político carismático de mente expandida que entorta armas com o olhar e joga seguidores na frente de golpes."
    },
    /* === ENTREGA 30: Creature Codex Revised (Parte 1) === */
    {
      "id": "cc_ammut",
      "source": "CC",
      "priority": 7,
      "name": "Ammut",
      "en": "Ammut",
      "size": "Grande",
      "type": "Celestial",
      "tag": "",
      "alignment": "Neutro",
      "cr": "9",
      "ac": 17,
      "hp": 172,
      "hpFormula": "15d10 + 90",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 12,
        "CON": 23,
        "INT": 6,
        "SAB": 16,
        "CAR": 12
      },
      "saves": {
        "FOR": 9,
        "CON": 10
      },
      "skills": {
        "Percepção": 11
      },
      "resistances": [
        "Frio",
        "Radiante"
      ],
      "immunities": [
        "Necrótico"
      ],
      "conditionImmunities": [
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 21",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Planar (Submundo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Aura Julgadora / Ventre Prisão",
          "desc": "Morto-Vivo iniciando turno em 3 m faz TR CAR CD 16 ou Atordoado 1 turno (imune 24h após passar); ventre mantém 1 prisioneiro vivo indefinidamente."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "5d10+5",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Radiante",
          "desc": "Acerto: 32 (5d10 + 5) Perfurante + 10 (3d6) Radiante, Agarrado (CD 17) e Contido (máx. 1)."
        },
        {
          "name": "Engolir",
          "desc": "Faz Mordida em alvo agarrado; em acerto Engole (1 Médio/menor; Cego, Contido, sustentado vivo sem precisar comer/respirar; 30+ dano interno: TR CON CD 14 ou regurgita)."
        },
        {
          "name": "Sopro Fantasma (1/Dia)",
          "save": "SAB CD 17",
          "desc": "Inala Mortos-Vivos em 9 m: ND ≤1 destruídos; outros fazem TR SAB CD 17 ou Incapacitados 1 min."
        },
        {
          "name": "Absorver Espírito (1/Dia)",
          "save": "SAB CD 16",
          "desc": "Morto ou Morto-Vivo na barriga faz TR SAB CD 16 ou é destruído sem reanimação (só Ressurreição), curando Ammut pelo PV máx. do alvo."
        }
      ],
      "lore": "Devoradora de mortos celestial com cabeça de crocodilo, corpo de leão e traseira de hipopótamo que engole mortos-vivos para dar paz final às suas almas."
    },
    {
      "id": "cc_alnaar",
      "source": "CC",
      "priority": 7,
      "name": "Demônio, Alnaar",
      "en": "Alnaar",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "9",
      "ac": 17,
      "hp": 221,
      "hpFormula": "26d10 + 78",
      "initBonus": 6,
      "speed": {
        "walk": 12,
        "burrow": 6,
        "fly": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 22,
        "CON": 17,
        "INT": 9,
        "SAB": 12,
        "CAR": 12
      },
      "saves": {
        "DES": 10,
        "CON": 7
      },
      "skills": {
        "Acrobacia": 10,
        "Percepção": 5
      },
      "vulnerabilities": [
        "Frio"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Abissal",
      "habitats": [
        "Planar (Abismo)",
        "Deserto",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Pele da Forja / Ira Faminta",
          "desc": "Não Faminto: iniciar em 1,5 m faz TR CON CD 16 ou 14 (4d6) Fogo, tocar/golpear causa 7 (2d6) Fogo e destrói armas/objetos não mágicos CA ≤15; se >12 h sem comer ou após Labareda fica Faminto (-2 CA, Vantagem em feridos, sem Pele da Forja)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Presas Ígneas."
        },
        {
          "name": "Presas Ígneas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "2d8+5",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Fogo",
          "desc": "Acerto: 14 (2d8 + 5) Perfurante mais 3 (1d6) Fogo."
        },
        {
          "name": "Labareda (Sem Fome)",
          "save": "DES CD 17",
          "dmg": "4d10+4d10",
          "dmgType": "Fogo",
          "desc": "Raio 6 m: TR DES CD 17 ou 22 (4d10) Fogo + 22 (4d10) Energia e Caído (metade sem cair); depois fica Faminto."
        }
      ],
      "reactions": [
        {
          "name": "À Caça",
          "desc": "Quando criatura visível se move, avança 6 m até ela e faz 1 Presas Ígneas se ficar a 3 m."
        }
      ],
      "lore": "Áspide demoníaca voadora superaquecida usada como montaria por lordes do Abismo que consome rebanhos inteiros."
    },
    {
      "id": "cc_fulad_zereh",
      "source": "CC",
      "priority": 7,
      "name": "Demônio, Fulad-Zereh",
      "en": "Fulad-Zereh",
      "size": "Enorme",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "9",
      "ac": 18,
      "hp": 126,
      "hpFormula": "11d12 + 55",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "fly": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 11,
        "CON": 20,
        "INT": 17,
        "SAB": 15,
        "CAR": 17
      },
      "saves": {
        "FOR": 8,
        "CON": 9,
        "SAB": 6,
        "CAR": 7
      },
      "skills": {
        "Intuição": 6,
        "Intimidação": 7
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
      "senses": "Visão Verdadeira 36 m; Percepção passiva 12",
      "languages": "Abissal, Telepatia 36 m",
      "habitats": [
        "Planar (Abismo)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Olhar Petrificante / Ácido Lacrimejante",
          "desc": "Iniciar turno em 9 m olhando-o exige TR CON CD 16 ou Contido/Petrificado (falha por 5+: instantâneo; pode desviar olhar); tocar/golpear a 1,5 m exige TR DES CD 16 ou 9 (2d8) Ácido."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um Chicote Farpado e um Machado de Batalha."
        },
        {
          "name": "Chicote Farpado",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "9 m",
          "dmg": "3d6+4",
          "dmgType": "Cortante",
          "save": "CON CD 16",
          "desc": "Acerto: 14 (3d6 + 4) Cortante, puxa Grande/menor 7,5 m; TR CON CD 16 ou farpa causa +5 (1d10) Necrótico/turno cumulativo (Medicina CD 14 ou cura mágica remove)."
        },
        {
          "name": "Machado de Batalha",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "3d8+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 17 (3d8 + 4) Cortante."
        }
      ],
      "lore": "Tenente abissal couraçado em placas vermelhas enegrecidas que verte ácido, petrifica com o olhar e puxa vítimas com seu chicote farpado."
    },
    {
      "id": "cc_alpha_yek",
      "source": "CC",
      "priority": 7,
      "name": "Demônio, Yek Alfa",
      "en": "Alpha Yek",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "9",
      "ac": 16,
      "hp": 127,
      "hpFormula": "17d8 + 51",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 16,
        "CON": 16,
        "INT": 15,
        "SAB": 13,
        "CAR": 10
      },
      "saves": {
        "FOR": 7,
        "DES": 7,
        "CON": 7,
        "INT": 6
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 7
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
      "senses": "Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Abissal, Telepatia 36 m",
      "habitats": [
        "Planar (Abismo)",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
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
          "desc": "Faz uma Mordida e duas Garras (pode trocar 1 Garra por Estilhaço Ósseo)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "4d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 17 (4d6 + 3) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "4d4+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 13 (4d4 + 3) Cortante."
        },
        {
          "name": "Estilhaço Ósseo (3 Estilhaços)",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "2d4+3",
          "dmgType": "Perfurante",
          "save": "CON CD 17",
          "desc": "Acerto: 8 (2d4 + 3) Perfurante; TR CON CD 17 ou osso alojado causa 5 (2d4) Perf./turno (Medicina CD 15 ou cura mágica remove; ação arranca novo de cadáver)."
        }
      ],
      "lore": "Líder astuto e implacável de uma matilha de yeks que arremessa estilhaços de ossos arrancados de cadáveres."
    },
    /* === ENTREGA 31: Creature Codex Revised (Parte 2) === */
    {
      "id": "cc_spider_drake",
      "source": "CC",
      "priority": 7,
      "name": "Draco Aranha",
      "en": "Spider Drake",
      "size": "Grande",
      "type": "Dragão",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "9",
      "ac": 18,
      "hp": 136,
      "hpFormula": "16d10 + 48",
      "initBonus": 1,
      "speed": {
        "walk": 12,
        "fly": 24,
        "climb": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 13,
        "CON": 17,
        "INT": 7,
        "SAB": 16,
        "CAR": 15
      },
      "saves": {
        "DES": 5,
        "CON": 7,
        "SAB": 7,
        "CAR": 6
      },
      "skills": {
        "Percepção": 7,
        "Furtividade": 5,
        "Sobrevivência": 7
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
        "Subterrâneo",
        "Floresta"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Secreções Pegajosas",
          "desc": "Acertá-lo corpo a corpo cola a arma (ou Contém atacante desarmado em falha FOR CD 16; ação FOR CD 16 solta)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida (ou Teia) e duas Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d10+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "desc": "Acerto: 15 (2d10 + 4) Perfurante mais 7 (2d6) Veneno."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 11 (2d6 + 4) Cortante."
        },
        {
          "name": "Teia (Recarga 5–6)",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "18/36 m",
          "dmg": "0",
          "dmgType": "Concussão",
          "desc": "Grande/menor fica Contido (ação FOR CD 16 ou destruir teia CA 10, 5 PV, vuln. Fogo)."
        },
        {
          "name": "Sopro Venenoso (Recarga 5–6)",
          "save": "CON CD 15",
          "dmg": "12d6",
          "dmgType": "Veneno",
          "desc": "Cone 9 m: TR CON CD 15 ou 42 (12d6) Veneno e Envenenado (metade sem envenenar)."
        }
      ],
      "lore": "Híbrido aracnídeo-dracônico de escamas pegajosas que embrulha seus tesouros junto com os cadáveres das presas em casulos de seda."
    },
    {
      "id": "cc_young_wasteland_dragon",
      "source": "CC",
      "priority": 7,
      "name": "Dragão das Terras Desoladas Jovem",
      "en": "Young Wasteland Dragon",
      "size": "Grande",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "9",
      "ac": 18,
      "hp": 178,
      "hpFormula": "17d10 + 85",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "burrow": 6,
        "climb": 12,
        "fly": 21
      },
      "attrs": {
        "FOR": 21,
        "DES": 10,
        "CON": 21,
        "INT": 12,
        "SAB": 11,
        "CAR": 12
      },
      "saves": {
        "DES": 4,
        "CON": 9,
        "SAB": 4,
        "CAR": 5
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 4
      },
      "immunities": [
        "Energia"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 36 m; Percepção passiva 14",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Arcano",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e duas Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "2d10+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 16 (2d10 + 5) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 12 (2d6 + 5) Cortante."
        },
        {
          "name": "Sopro de Energia Distorcida (Recarga 6)",
          "save": "DES CD 15",
          "dmg": "11d8",
          "dmgType": "Energia",
          "desc": "Linha 12×1,5 m: TR DES CD 15 ou 49 (11d8) Energia (metade em sucesso)."
        }
      ],
      "lore": "Predador territorial de ermos arcanos que acumula relíquias proibidas em cidades mortas."
    },
    {
      "id": "cc_shadow_fey_ambassador",
      "source": "CC",
      "priority": 7,
      "name": "Embaixador Feérico das Sombras",
      "en": "Shadow Fey Ambassador",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Elfo",
      "alignment": "Leal e Mau",
      "cr": "9",
      "ac": 16,
      "hp": 161,
      "hpFormula": "19d8 + 76",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 13,
        "DES": 18,
        "CON": 18,
        "INT": 16,
        "SAB": 16,
        "CAR": 20
      },
      "saves": {
        "DES": 8,
        "SAB": 7
      },
      "skills": {
        "Arcanismo": 7,
        "Enganação": 13,
        "Intuição": 7,
        "Intimidação": 9,
        "Percepção": 7,
        "Persuasão": 13
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 17",
      "languages": "Comum, Élfico, Umbral",
      "habitats": [
        "Urbano",
        "Planar (Plano das Sombras)"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Ancestralidade Feérica",
          "desc": "Vantagem em salvaguardas contra Enfeitiçado e imune a sono mágico."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Viajante das Trevas",
          "desc": "Vantagem em Arcanismo sobre estradas e magias das sombras."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Olhar Definhador e faz três ataques de Florete."
        },
        {
          "name": "Florete",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Frio",
          "desc": "Acerto: 8 (1d8 + 4) Perfurante mais 10 (3d6) Frio."
        },
        {
          "name": "Olhar Definhador",
          "save": "SAB CD 16",
          "desc": "Alvo a 9 m: TR SAB CD 16 ou Amedrontado 1 min (imune 24h após passar)."
        },
        {
          "name": "Palavras Melífluas (1/Descanso Longo)",
          "save": "SAB CD 16",
          "desc": "Raio 9 m: TR SAB CD 16 ou Enfeitiçado (concentração até 8 h, trata o embaixador como aliado sábio)."
        }
      ],
      "bonusActions": [
        {
          "name": "Viajante das Sombras (5/Dia)",
          "desc": "Na meia-luz/escuridão teleporta-se até 9 m em fumaça negra."
        }
      ],
      "lore": "Diplomata implacável das cortes das sombras que instala embaixadas ocultas em cidades mortais para impor tratados por suborno ou terror."
    },
    {
      "id": "cc_fulminar",
      "source": "CC",
      "priority": 7,
      "name": "Fulminar",
      "en": "Fulminar",
      "size": "Grande",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "9",
      "ac": 15,
      "hp": 120,
      "hpFormula": "16d10 + 32",
      "initBonus": 5,
      "speed": {
        "walk": 0,
        "fly": 27
      },
      "attrs": {
        "FOR": 10,
        "DES": 20,
        "CON": 14,
        "INT": 8,
        "SAB": 17,
        "CAR": 10
      },
      "saves": {
        "DES": 9,
        "CAR": 4
      },
      "skills": {
        "Percepção": 7,
        "Furtividade": 9
      },
      "resistances": [
        "Elétrico",
        "Trovão"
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
      "senses": "Visão no Escuro 36 m; Percepção passiva 17",
      "languages": "Auran",
      "habitats": [
        "Montanha",
        "Planar (Plano Elemental do Ar)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Sobrevoo",
          "desc": "Não provoca ataques de oportunidade ao voar para fora do alcance inimigo."
        },
        {
          "name": "Essência e Forma Elétrica",
          "desc": "Luz ajustável 1,5–6 m (Ação Bônus); passa por 2,5 cm/ocupa espaços; tocar/golpear a 1,5 m causa 7 (2d6) Elétrico."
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
          "dmg": "2d8+5",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Elétrico",
          "desc": "Acerto: 14 (2d8 + 5) Perfurante + 7 (2d6) Elétrico e alvo perde Reações 1 turno."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Elétrico",
          "desc": "Acerto: 12 (2d6 + 5) Cortante mais 7 (2d6) Elétrico."
        },
        {
          "name": "Grilhões de Relâmpago (Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "4d8",
          "dmgType": "Elétrico",
          "desc": "Até 3 alvos a 18 m: TR DES CD 16 ou 18 (4d8) Elétrico e Contido 1 min (metade sem conter)."
        }
      ],
      "lore": "Felino tempestuoso de nuvem e relâmpago aliado de gigantes das nuvens e djinnis que aprisiona alvos em grilhões elétricos."
    },
    {
      "id": "cc_flame_scourged_scion",
      "source": "CC",
      "priority": 7,
      "name": "Rebento Flagelado pelas Chamas",
      "en": "Flame-Scourged Scion",
      "size": "Enorme",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "9",
      "ac": 16,
      "hp": 137,
      "hpFormula": "11d12 + 66",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 17,
        "CON": 22,
        "INT": 16,
        "SAB": 6,
        "CAR": 15
      },
      "saves": {
        "CON": 10,
        "SAB": 2,
        "CAR": 6
      },
      "skills": {
        "Intuição": 6,
        "Percepção": 6
      },
      "resistances": [
        "Fogo"
      ],
      "conditionImmunities": [
        "Agarrado",
        "Paralisado",
        "Contido"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Comum, Dialeto Obscuro, Silvestre",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Fúria Ardente / Visão no Fogo / Rompe-Solo",
          "desc": "Sofrer Fogo dá Vantagem em ataques por 1 rodada (2 se >5 dano); vê através de fumaça/fogo; ignora terreno difícil e redução de desl."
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
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d10+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 15 (2d10 + 4) Concussão, Agarrado (CD 16) e Contido (acertos automáticos; máx. 2 Grandes/menores)."
        },
        {
          "name": "Brasas (Recarga 6)",
          "save": "CON CD 18",
          "dmg": "8d6",
          "dmgType": "Fogo",
          "desc": "Raio 3 m: TR CON CD 18 ou 28 (8d6) Fogo (metade em sucesso)."
        }
      ],
      "lore": "Árvore profana sobrevivente de bosques incendiados por cruzados que se fortalece com fogo e esmaga intrusos em tentáculos carbonizados."
    },
    /* === ENTREGA 32: Creature Codex Revised (Parte 3) === */
    {
      "id": "cc_darakhul_high_priestess",
      "source": "CC",
      "priority": 7,
      "name": "Alta Sacerdotisa Darakhul",
      "en": "Darakhul High Priestess",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "9",
      "ac": 17,
      "hp": 112,
      "hpFormula": "15d8 + 45",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 16,
        "INT": 12,
        "SAB": 18,
        "CAR": 15
      },
      "saves": {
        "SAB": 8,
        "CAR": 6
      },
      "skills": {
        "Enganação": 6,
        "Intuição": 8,
        "Religião": 5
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
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Mestre do Disfarce / Fedor / Desafio à Expulsão",
          "desc": "Vant. Enganação disfarçada (perde Fedor); iniciar turno em 1,5 m exige TR CON CD 15 ou Envenenado 1 turno; Vant. contra expulsar carniçais em 9 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras e uma Mordida."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Necrótico",
          "save": "CON CD 16",
          "desc": "Acerto: 6 (1d6 + 3) Perf. + 9 (2d8) Necrótico; Humanoide faz TR CON CD 16 ou contrai Febre Darakhul (CD 17, 14 [4d6] Necrótico/dia)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "save": "CON CD 16",
          "desc": "Acerto: 10 (2d6 + 3) Cortante; TR CON CD 16 ou Paralisado 1 min (>2 rodadas contrai Febre Darakhul)."
        },
        {
          "name": "Conjuração",
          "desc": "Clériga 15º, Sabedoria CD 16, +8 ataque. Truques: Orientação, Consertar, Resistência, Chama Sagrada, Estabilizar, Taumaturgia. 1º (4): Perdição, Comando, Infligir Ferimentos, Proteção Bem/Mal, Escudo da Fé. 2º (3): Cegueira/Surdez, Imobilizar Pessoa, Arma Espiritual. 3º (3): Animar Mortos, Rogar Maldição, Proteção contra Energia, Guardiões Espirituais. 4º (3): Banimento, Moldar Rochas. 5º (2): Praga, Praga de Insetos. 6º (1): Criar Mortos-Vivos. 7º (1): Regeneração. 8º (1): Campo Antimagia."
        }
      ],
      "bonusActions": [
        {
          "name": "Frenesi",
          "desc": "Faz três Mordidas extras (se alguma errar, ataques contra ela têm Vantagem até fim do próx. turno)."
        }
      ],
      "lore": "Sacerdotisa do Deus da Fome do Império Carniçal que conduz rituais de banquete e propaga a Febre Darakhul."
    },
    {
      "id": "cc_alchemical_golem",
      "source": "CC",
      "priority": 7,
      "name": "Golem Alquímico",
      "en": "Alchemical Golem",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "9",
      "ac": 15,
      "hp": 157,
      "hpFormula": "15d10 + 75",
      "initBonus": -2,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 18,
        "DES": 7,
        "CON": 21,
        "INT": 7,
        "SAB": 10,
        "CAR": 1
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo",
        "Elétrico"
      ],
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
          "name": "Infusão Alquímica",
          "desc": "Início do turno pode injetar: Enxofre (sofre 7 [2d6] Necr.; libera Sopro e aura 1,5 m TR CON CD 16 Envenenado), Mercúrio (sofre 14 [4d6] Necr.; desl. 12 m e res. a todo dano não-imune) ou Sal (sofre 17 [5d6] Necr.; +3 CA, +4d6 Perf. na Pancada, raio 6 m terreno difícil 1 h). Forçar seringa agarrando (FOR CD 25) anula e causa 35 (10d6) Perf."
        },
        {
          "name": "Expulsão Elemental",
          "desc": "Ao sofrer Ácido/Frio/Fogo/Elétrico, raio 6 m faz TR DES CD 16 ou sofre dano igual (metade em sucesso)."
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
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 13 (2d8 + 4) Concussão (+14 [4d6] Perf. sob Sal)."
        },
        {
          "name": "Sopro Venenoso (Enxofre; Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "9d6",
          "dmgType": "Veneno",
          "desc": "Cone 9 m: TR DES CD 16 ou 31 (9d6) Veneno (metade em sucesso)."
        }
      ],
      "lore": "Colosso de prata de três metros e meio com três tanques de seringas de adamante nas costas injetando Enxofre, Mercúrio ou Sal."
    },
    {
      "id": "cc_lotus_golem",
      "source": "CC",
      "priority": 7,
      "name": "Golem de Lótus",
      "en": "Lotus Golem",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "9",
      "ac": 14,
      "hp": 90,
      "hpFormula": "12d10 + 24",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 19,
        "CON": 14,
        "INT": 6,
        "SAB": 12,
        "CAR": 4
      },
      "saves": {
        "FOR": 6,
        "DES": 8
      },
      "skills": {
        "Atletismo": 6,
        "Percepção": 9
      },
      "immunities": [
        "Frio",
        "Fogo",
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 19",
      "languages": "Entende os idiomas do criador, mas não fala",
      "habitats": [
        "Costa",
        "Pântano",
        "Deserto"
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
          "name": "Reserva Arcana / Caminhar nas Águas",
          "desc": "Guarda 1–4 cargas (mestre a 1,5 m gasta cargas = círculo para conjurar sem espaço); anda sobre a água."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Água Arcana."
        },
        {
          "name": "Água Arcana",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d12+2",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Energia",
          "desc": "Acerto: 15 (2d12 + 2) Concussão mais 7 (2d6) Energia."
        }
      ],
      "reactions": [
        {
          "name": "Absorção Arcana",
          "desc": "Quando magia é conjurada em 9 m: reduz CD em 2 (ou impõe Desv. no ataque), cura 20 PV e ganha +1 carga."
        }
      ],
      "lore": "Bateria arcana viva tecida de plantas aquáticas e flores de lótus que enfraquece magias inimigas para alimentar espaços de magia de seu mestre."
    },
    {
      "id": "cc_jinmenju",
      "source": "CC",
      "priority": 7,
      "name": "Jinmenju",
      "en": "Jinmenju",
      "size": "Enorme",
      "type": "Planta",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "9",
      "ac": 14,
      "hp": 123,
      "hpFormula": "13d12 + 52",
      "initBonus": -5,
      "speed": {
        "walk": 0
      },
      "attrs": {
        "FOR": 16,
        "DES": 1,
        "CON": 19,
        "INT": 17,
        "SAB": 8,
        "CAR": 22
      },
      "saves": {
        "CON": 8,
        "CAR": 10
      },
      "skills": {
        "Percepção": 3,
        "Persuasão": 14
      },
      "conditionImmunities": [
        "Exaustão",
        "Caído"
      ],
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 36 m (cego além disso); Percepção passiva 13",
      "languages": "Todos os idiomas conhecidos em 36 m",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Raízes Escavadoras (5) / Fruto Risonho",
          "desc": "Cada Raiz fica exposta (CA 15, 45 PV, res. não mágica, +1 reação de oportunidade; máx. 5); comer fruto (INT ≥5) exige TR SAB CD 16 ou Caído e Incapacitado rindo 1 min."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Raiz."
        },
        {
          "name": "Raiz",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d10+3",
          "dmgType": "Concussão",
          "extraDmg": "4d6 Psíquico",
          "desc": "Origina-se em qualquer ponto do solo a 36 m: 14 (2d10 + 3) Concussão mais 14 (4d6) Psíquico."
        }
      ],
      "legendaryActions": [
        {
          "name": "Raiz / Revitalizar Raízes",
          "cost": 1,
          "desc": "Faz 1 ataque de Raiz; ou cura 10 (3d6) PV em cada raiz exposta."
        },
        {
          "name": "Miasma Alegre (2 Ações)",
          "cost": 2,
          "desc": "Raio 3 m de cada raiz (INT ≥5): TR CON CD 16 ou Caído e Incapacitado rindo 1 turno."
        }
      ],
      "lairActions": [
        {
          "name": "Melodia dos Frutos",
          "desc": "Raio 18 m: TR SAB CD 16 ou sob Enfeitiçar Pessoa 1 rodada."
        },
        {
          "name": "Tagarelice Caótica",
          "desc": "Raio 18 m: TR SAB CD 16 ou sob Confusão 1 rodada."
        },
        {
          "name": "Cacofonia Hilária",
          "desc": "Raio 18 m: TR SAB CD 16 ou sob Riso Histérico 1 rodada."
        }
      ],
      "lore": "Macieira branca coberta de frutos com rostos humanos gargalhantes que atrai plateias em sonhos e mata visitantes de fome entre risadas."
    },
    {
      "id": "cc_kulmking",
      "source": "CC",
      "priority": 7,
      "name": "Külmking",
      "en": "Külmking",
      "size": "Grande",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "9",
      "ac": 14,
      "hp": 136,
      "hpFormula": "16d10 + 48",
      "initBonus": 2,
      "speed": {
        "walk": 18
      },
      "attrs": {
        "FOR": 17,
        "DES": 15,
        "CON": 16,
        "INT": 12,
        "SAB": 18,
        "CAR": 17
      },
      "skills": {
        "Percepção": 8
      },
      "resistances": [
        "Frio",
        "Elétrico"
      ],
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 18",
      "languages": "Comum",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil (sofre 5 [1d10] Energia se terminar turno dentro de objeto)."
        },
        {
          "name": "Investida Atropeladora",
          "desc": "Investida 6 m+ com Cascos derruba (TR FOR CD 16) e libera Cascos bônus."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras e uma Mordida ou Cascos."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d8+3 Necrótico",
          "save": "CON CD 16",
          "desc": "Acerto: 12 (2d8 + 3) Perfurante; não-morto-vivo faz TR CON CD 16 ou +12 (2d8 + 3) Necrótico (cura igualmente)."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "save": "CON CD 16",
          "desc": "Acerto: 10 (2d6 + 3) Cortante; não-morto-vivo faz TR CON CD 16 ou Paralisado 1 min."
        },
        {
          "name": "Cascos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "3d6+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 13 (3d6 + 3) Concussão (Investida 6 m+: TR FOR CD 16 ou Caído, Cascos bônus)."
        }
      ],
      "bonusActions": [
        {
          "name": "Corrupção",
          "save": "CAR CD 16",
          "desc": "Ao atravessar criatura, força TR CAR CD 16 (Desv. se Paralisada) ou muda alinhamento para Caótico e Mau em 2d4 dias (morrer ergue como külmking em 24 h; Remover Maldição cura)."
        }
      ],
      "lore": "Profanador de florestas amaldiçoado por feéricos em morto-vivo equino de múltiplos braços que corrompe almas ao atravessá-las."
    },
    /* === ENTREGA 33: Creature Codex Revised (Parte 4) === */
    {
      "id": "cc_hierophant_lich",
      "source": "CC",
      "priority": 7,
      "name": "Lich Hierofante",
      "en": "Hierophant Lich",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Qualquer Alinhamento Mau",
      "cr": "9",
      "ac": 14,
      "hp": 97,
      "hpFormula": "15d8 + 30",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 13,
        "CON": 15,
        "INT": 12,
        "SAB": 20,
        "CAR": 17
      },
      "saves": {
        "CON": 6,
        "INT": 5,
        "SAB": 9
      },
      "skills": {
        "Religião": 5,
        "Intuição": 9,
        "Percepção": 9
      },
      "resistances": [
        "Frio",
        "Elétrico",
        "Necrótico"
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
      "senses": "Visão Verdadeira 18 m; Percepção passiva 19",
      "languages": "Comum, Abissal, Infernal, Dialeto do Vazio",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Rejuvenescimento / Resistência à Expulsão",
          "desc": "Renasce em 1d10 dias junto ao altar/relíquia; Vantagem contra Expulsar Mortos-Vivos."
        }
      ],
      "actions": [
        {
          "name": "Golpe Profano",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+1",
          "dmgType": "Concussão",
          "extraDmg": "2d8 Necrótico",
          "save": "SAB CD 17",
          "desc": "Acerto: 8 (2d6 + 1) Concussão + 9 (2d8) Necrótico; TR SAB CD 17 ou Enfeitiçado 1 min defendendo-o (Morto-Vivo: 24 h)."
        },
        {
          "name": "Conjuração",
          "desc": "Clérigo 9º, Sabedoria CD 17, +9 ataque. Truques: Orientação, Consertar, Chama Sagrada, Taumaturgia. 1º (4): Comando, Detectar Magia, Proteção Bem/Mal, Santuário. 2º (3): Cegueira/Surdez, Imobilizar Pessoa, Silêncio. 3º (3): Animar Mortos, Dissipar Magia, Guardiões Espirituais. 4º (3): Banimento, Movimentação Livre, Guardião da Fé. 5º (1): Coluna de Chamas."
        }
      ],
      "bonusActions": [
        {
          "name": "Levitar",
          "desc": "Sobe ou desce 6 m flutuando sem limite nem concentração."
        }
      ],
      "legendaryActions": [
        {
          "name": "Truque",
          "cost": 1,
          "desc": "Conjura um truque."
        },
        {
          "name": "Golpe Profano / Danação (2 Ações)",
          "cost": 2,
          "desc": "Usa Golpe Profano; ou alvo a 3 m faz TR SAB CD 17 ou Amedrontado 1 min (imune 24h após passar)."
        }
      ],
      "lairActions": [
        {
          "name": "Halo Profano",
          "desc": "Ganha 20 PV temporários até a próxima iniciativa 20."
        },
        {
          "name": "Punição Sombria",
          "desc": "Alvo a 18 m faz TR SAB CD 17 ou 21 (6d6) Radiante e Envenenado 1 rodada (metade sem envenenar)."
        },
        {
          "name": "Bênção da Escuridão",
          "desc": "Até 5 aliados ganham Vantagem na próxima jogada de ataque."
        }
      ],
      "lore": "Sumo sacerdote morto-vivo abençoado por um deus sombrio cujo receptáculo sagrado (altar ou relíquia) o ressuscita em 1d10 dias."
    },
    {
      "id": "cc_mantik",
      "source": "CC",
      "priority": 7,
      "name": "Mantik, Rei Farpado das Mantícoras",
      "en": "Mantik",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "9",
      "ac": 16,
      "hp": 168,
      "hpFormula": "16d12 + 64",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 14,
        "CON": 18,
        "INT": 10,
        "SAB": 14,
        "CAR": 16
      },
      "saves": {
        "FOR": 8,
        "CON": 8
      },
      "skills": {
        "Atletismo": 8,
        "Intimidação": 7,
        "Percepção": 6
      },
      "resistances": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 16",
      "languages": "Comum, Dracônico, Anão",
      "habitats": [
        "Deserto",
        "Montanha"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência Lendária (2/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Amaldiçoado / Ferocidade Impiedosa / Saraivada Penetrante",
          "desc": "Não pode voar/levitar/polimorfar; Vant. ataques de oportunidade e vítimas a 0 PV têm Desv. no 1º TR de morte; correr 6 m+ dá Vant. e derruba com Espinhos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras e uma Mordida, ou três Espinhos de Cauda."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 11 (2d6 + 4) Cortante."
        },
        {
          "name": "Espinho de Cauda (36/Descanso)",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "30/60 m",
          "dmg": "2d8+2",
          "dmgType": "Perfurante",
          "save": "CON CD 16",
          "desc": "Acerto: 11 (2d8 + 2) Perf.; TR CON CD 16 ou Envenenado 1 turno (desl. metade e sem Correr; mover 6 m+ dá Vant. e TR FOR CD 16 ou Caído)."
        },
        {
          "name": "Rugido do Rei Farpado (Recarga 5–6)",
          "save": "SAB CD 14",
          "desc": "Raio 18 m: TR SAB CD 14 ou Incapacitado por 1d4 rodadas."
        }
      ],
      "legendaryActions": [
        {
          "name": "Mover",
          "cost": 1,
          "desc": "Move seu desl. sem oportunidades."
        },
        {
          "name": "Rosnado / Espinho de Cauda (2 Ações)",
          "cost": 2,
          "desc": "Raio 18 m faz TR SAB CD 14 ou Amedrontado 1 turno; ou faz 1 Espinho de Cauda."
        }
      ],
      "lore": "O colossal monarca carmesim das mantícoras de asas murchas amaldiçoadas venerado como um deus por kobolds farpados."
    },
    {
      "id": "cc_mytholabe",
      "source": "CC",
      "priority": 7,
      "name": "Mitolábio",
      "en": "Mytholabe",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "9",
      "ac": 18,
      "hp": 161,
      "hpFormula": "17d10 + 68",
      "initBonus": 1,
      "speed": {
        "walk": 0,
        "fly": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 13,
        "CON": 18,
        "INT": 6,
        "SAB": 16,
        "CAR": 1
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo",
        "Radiante",
        "Trovão"
      ],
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
        "Envenenado",
        "Caído"
      ],
      "senses": "Percepção passiva 13",
      "languages": "Entende todos, mas não fala",
      "habitats": [
        "Planar (Planos Superiores)",
        "Urbano",
        "Subterrâneo"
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
          "name": "Recarga Melódica / Chave nas Engrenagens / Ranger Insuportável",
          "desc": "Arma mágica recarrega Ressonância; crítico de arma não mágica quadruplica dados; golpe corpo a corpo não mágico exige TR CON CD 16 em 4,5 m ou Surdo 1 min."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Estocadas Heroicas (pode trocar 1 por Ressonância Purificadora)."
        },
        {
          "name": "Estocada Heroica",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "1d8+5",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Radiante",
          "desc": "Acerto: 9 (1d8 + 5) Perfurante mais 7 (2d6) Radiante."
        },
        {
          "name": "Ressonância Purificadora (Recarga 5–6)",
          "save": "CON CD 16",
          "desc": "Raio 9 m: TR CON CD 16 ou encerra todas as condições, efeitos mágicos e concentrações."
        },
        {
          "name": "Conjuração",
          "desc": "1/dia: Viagem Planar (pessoal, sem materiais)."
        }
      ],
      "lore": "Engrenagem divina flutuante construída com armas lendárias de heróis caídos que recarrega sua ressonância ao sofrer golpes mágicos mas cede a armas mundanas."
    },
    {
      "id": "cc_shadow_river_lord",
      "source": "CC",
      "priority": 7,
      "name": "Senhor do Rio Sombrio",
      "en": "Shadow River Lord",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "9",
      "ac": 16,
      "hp": 142,
      "hpFormula": "19d8 + 57",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "swim": 18
      },
      "attrs": {
        "FOR": 14,
        "DES": 18,
        "CON": 16,
        "INT": 12,
        "SAB": 16,
        "CAR": 18
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Necrótico"
      ],
      "immunities": [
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
        "Contido"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum",
      "habitats": [
        "Pântano",
        "Costa",
        "Planar (Plano das Sombras)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Amorfo",
          "desc": "Passa por frestas de 2,5 cm sem se espremer."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Cajados de Fogo Verde ou dois Raios de Geada Sombria (acertar ambos no mesmo alvo: TR CON CD 16 ou Cego 1 turno)."
        },
        {
          "name": "Cajado de Fogo Verde",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Fogo",
          "desc": "Acerto: 7 (1d6 + 4) Concussão mais 7 (2d6) Fogo."
        },
        {
          "name": "Raio de Geada Sombria",
          "atkType": "Mágico à Distância",
          "atkBonus": 8,
          "range": "45 m",
          "dmg": "2d8+2d6",
          "dmgType": "Necrótico",
          "desc": "Acerto: 9 (2d8) Necrótico mais 7 (2d6) Frio."
        },
        {
          "name": "Gêiser Sombrio (Recarga 6)",
          "save": "DES CD 16",
          "dmg": "6d6+6d6",
          "dmgType": "Necrótico",
          "desc": "Cone 9 m: TR DES CD 16 ou 21 (6d6) Necrótico + 21 (6d6) Frio (metade em sucesso)."
        }
      ],
      "lore": "Espírito fluvial morto-vivo de água negra e crânio azulado que ceifa almas de afogados como moeda para cortes feéricas sombrias."
    },
    /* === ENTREGA 34A: Creature Codex Revised (Parte 5 — Bloco 1/3) === */
    {
      "id": "cc_monarch_skeleton",
      "source": "CC",
      "priority": 7,
      "name": "Esqueleto Monarca",
      "en": "Monarch Skeleton",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "9",
      "ac": 16,
      "hp": 152,
      "hpFormula": "16d8 + 80",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 21,
        "DES": 14,
        "CON": 20,
        "INT": 12,
        "SAB": 14,
        "CAR": 8
      },
      "saves": {
        "SAB": 6
      },
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Paralisado",
        "Petrificado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 12",
      "languages": "Os idiomas que conhecia em vida",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Mestre Estrategista / Desafio à Expulsão",
          "desc": "Ele e esqueletos em 9 m ganham Táticas de Bando e Vantagem contra Expulsar Mortos-Vivos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Lâmina do Pavor."
        },
        {
          "name": "Lâmina do Pavor",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Necrótico",
          "save": "CON CD 17",
          "desc": "Acerto: 14 (2d8 + 5) Cortante + 7 (2d6) Necrótico; TR CON CD 17 ou reduz PV máx. pelo dano necrótico até descanso longo."
        },
        {
          "name": "Aperto da Tumba (Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "3d6",
          "dmgType": "Necrótico",
          "desc": "Não-esqueletos em 9 m: TR DES CD 16 ou Contidos por mãos espectrais 1 min sofrendo 10 (3d6) Necrótico/turno (ação FOR CD 16 rompe)."
        }
      ],
      "bonusActions": [
        {
          "name": "Comando do Soberano",
          "desc": "Ordena 1 esqueleto em 9 m a atacar como Reação uma criatura que o monarca atacou nesta rodada."
        }
      ],
      "lore": "Soberano esquelético de coroa torta e lâmina amaldiçoada que coordena legiões de esqueletos com precisão militar."
    },
    /* === ENTREGA 34B: Creature Codex Revised (Parte 5 — Bloco 2/3) === */
    {
      "id": "cc_wickerman",
      "source": "CC",
      "priority": 7,
      "name": "Homem de Vime",
      "en": "Wickerman",
      "size": "Enorme",
      "type": "Constructo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "9",
      "ac": 8,
      "hp": 149,
      "hpFormula": "13d12 + 65",
      "initBonus": -2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 7,
        "CON": 21,
        "INT": 3,
        "SAB": 14,
        "CAR": 1
      },
      "saves": {
        "FOR": 8,
        "CON": 9
      },
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Paralisado",
        "Petrificado",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 36 m (cego além disso); Percepção passiva 12",
      "languages": "Entende os idiomas do criador, mas não fala",
      "habitats": [
        "Planície",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Frenesi / Fúria Ardente / Suscetibilidade à Água",
          "desc": "Sem cajado entra em frenesi; tocar/golpear a 1,5 m causa 5 (1d10) Fogo; 1 Frio/1,5 m na água ou galão; ≥100 Frio em 1 min apaga deixando Incapacitado até ≥10 Fogo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pancada."
        },
        {
          "name": "Raio Ardente",
          "atkType": "Mágico à Distância",
          "atkBonus": 6,
          "range": "36 m",
          "dmg": "5d10",
          "dmgType": "Fogo",
          "desc": "Acerto: 27 (5d10) Fogo."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d10+4",
          "dmgType": "Concussão",
          "extraDmg": "1d10 Fogo",
          "desc": "Acerto: 15 (2d10 + 4) Concussão + 5 (1d10) Fogo e Agarrado (CD 16; 2 punhos, máx. 1 cada)."
        },
        {
          "name": "Aprisionar",
          "desc": "Faz 1 Pancada em agarrado: em acerto tranca na jaula flamejante interna (Cego, Contido, cobertura total, 17 [5d6] Fogo/turno; cabem 6 Médios; ≥25 dano interno TR CON CD 14 solta)."
        }
      ],
      "lore": "Efígie ardente de vime preenchida com almas furiosas de sacrifícios controlada por um cajado de salgueiro a 36 m."
    },
    /* === FECHAMENTO FINAL DO ARQUIVO (LOTE 7 CONCLUÍDO) === */
  ];

  monApi.registerMonsters(ND_9_MONSTROS);
})(typeof window !== "undefined" ? window : globalThis);
