/* ============================================================================
   LIVRO DA ALMA v5.0 — BESTIÁRIO OFICIAL: ND 11
   Arquivo: data/monstros/nd-11.js
   [PARCIAL — AGUARDANDO PRÓXIMAS ENTREGAS E RODAPÉ FINAL]
   ============================================================================ */

(function (global) {
  "use strict";

  const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO;
  if (!monApi) return;

  const ND_11_MONSTROS = [
    /* === ENTREGA 01: Monster Manual 2024 (Partes 1 e 2) === */
    {
      "id": "mm24_death_knight_aspirant",
      "source": "MM2024",
      "priority": 1,
      "name": "Aspirante a Cavaleiro da Morte",
      "en": "Death Knight Aspirant",
      "size": "Médio ou Pequeno",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "11",
      "ac": 20,
      "hp": 178,
      "hpFormula": "21d8 + 84",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 10,
        "CON": 18,
        "INT": 10,
        "SAB": 12,
        "CAR": 16
      },
      "saves": {
        "DES": 4,
        "SAB": 5
      },
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 11",
      "languages": "Abissal, Comum",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        },
        {
          "name": "Comandar Mortos-Vivos",
          "desc": "Mortos-vivos à escolha do aspirante (exceto ele) em uma emanação de 18 m têm Vantagem em ataques e TR (salvo se Incapacitado)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Lâmina do Pavor."
        },
        {
          "name": "Lâmina do Pavor",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Cortante",
          "extraDmg": "3d6 Necrótico",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 14 (2d8 + 5) Cortante mais 10 (3d6) Necrótico."
        },
        {
          "name": "Orbe de Fogo Infernal (Recarga 5–6)",
          "save": "DES CD 15",
          "dmg": "6d6",
          "dmgType": "Fogo",
          "extraDmg": "6d6 Necrótico",
          "desc": "TR DES CD 15, esfera de 6 m de raio a até 36 m. Falha: 21 (6d6) Fogo mais 21 (6d6) Necrótico (metade em sucesso)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 15). À vontade: Montaria Fantasmagórica. 1/dia: Onda Destrutiva (Necrótico), Dissipar Magia."
        }
      ],
      "reactions": [
        {
          "name": "Aparar",
          "desc": "Gatilho: atingido por ataque corpo a corpo enquanto empunha uma arma. Adiciona +4 à CA contra aquele ataque."
        }
      ],
      "lore": "Seguidores amaldiçoados que acompanham seu líder na não-vida servindo um Cavaleiro da Morte."
    },
    {
      "id": "mm24_behir",
      "source": "MM2024",
      "priority": 1,
      "name": "Behir",
      "en": "Behir",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "11",
      "ac": 17,
      "hp": 168,
      "hpFormula": "16d12 + 64",
      "initBonus": 3,
      "speed": {
        "walk": 15,
        "climb": 15
      },
      "attrs": {
        "FOR": 23,
        "DES": 16,
        "CON": 18,
        "INT": 7,
        "SAB": 14,
        "CAR": 12
      },
      "skills": {
        "Percepção": 6,
        "Furtividade": 7
      },
      "immunities": [
        "Elétrico"
      ],
      "senses": "Visão no Escuro 27 m; Percepção passiva 16",
      "languages": "Dracônico",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Qualquer",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e usa Constrição."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "2d12+6",
          "dmgType": "Perfurante",
          "extraDmg": "2d10 Elétrico",
          "desc": "Ataque Corpo a Corpo: +10, alcance 3 m. Acerto: 19 (2d12 + 6) Perfurante mais 11 (2d10) Elétrico."
        },
        {
          "name": "Constrição",
          "save": "FOR CD 18",
          "dmg": "5d8+6",
          "dmgType": "Concussão",
          "desc": "TR FOR CD 18, uma criatura Grande ou menor visível a até 1,5 m. Falha: 28 (5d8 + 6) Concussão, Agarrado (CD 16 para escapar) e Contido até o agarramento terminar."
        },
        {
          "name": "Sopro Elétrico (Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "12d10",
          "dmgType": "Elétrico",
          "desc": "TR DES CD 16, linha de 27 m de comprimento e 1,5 m de largura. Falha: 66 (12d10) Elétrico (metade em sucesso)."
        }
      ],
      "bonusActions": [
        {
          "name": "Engolir",
          "save": "DES CD 18",
          "desc": "TR DES CD 18, uma criatura Grande ou menor Agarrada pelo behir (máximo 1 engolida). Falha: engolida (Cega, Contida, Cobertura Total e 21 (6d6) Ácido no início de cada turno do behir). Se sofrer 30+ dano em um turno de dentro, TR CON CD 14 ou regurgita a até 3 m (Caída)."
        }
      ],
      "lore": "Predadores reptilianos de doze patas capazes de escalar cavernas e expelir raios, criados por gigantes contra dragões."
    },
    {
      "id": "mm24_dao",
      "source": "MM2024",
      "priority": 1,
      "name": "Dao",
      "en": "Dao",
      "size": "Grande",
      "type": "Elemental",
      "tag": "Gênio",
      "alignment": "Neutro",
      "cr": "11",
      "ac": 18,
      "hp": 200,
      "hpFormula": "16d10 + 112",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "burrow": 9,
        "fly": 9,
        "hover": true
      },
      "attrs": {
        "FOR": 23,
        "DES": 12,
        "CON": 24,
        "INT": 12,
        "SAB": 13,
        "CAR": 18
      },
      "saves": {
        "DES": 5,
        "SAB": 5
      },
      "conditionImmunities": [
        "Petrificado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 11",
      "languages": "Primordial (Terran)",
      "habitats": [
        "Planos (Plano Elemental da Terra)",
        "Subterrâneo"
      ],
      "treasure": "Implementos",
      "traits": [
        {
          "name": "Deslizar na Terra",
          "desc": "Pode escavar terra e pedra não mágicas e não trabalhadas sem perturbar o material."
        },
        {
          "name": "Restauração Elemental",
          "desc": "Se morrer fora do Plano Elemental da Terra, dissolve-se em terra e ganha novo corpo em 1d4 dias no Plano da Terra com todos os PV."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        },
        {
          "name": "Desejos",
          "desc": "30% de chance de conhecer a magia Desejo (só pode lançar em benefício de um não-gênio, sem sofrer estresse; máx. 3 vezes a cada 365 dias)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Malho Terreno ou dois ataques de Explosão de Terra."
        },
        {
          "name": "Malho Terreno",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "4d6+6",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +10, alcance 1,5 m. Acerto: 20 (4d6 + 6) Concussão; se Grande ou menor, fica Caído."
        },
        {
          "name": "Explosão de Terra",
          "atkType": "À Distância",
          "atkBonus": 10,
          "range": "36 m",
          "dmg": "2d8+6",
          "dmgType": "Concussão",
          "save": "DES CD 16",
          "desc": "Ataque à Distância: +10, alcance 36 m. Acerto: 15 (2d8 + 6) Concussão. Acerto ou Erro: terra explode em emanação de 3 m do alvo (TR DES CD 16 ou 10 [3d6] Trovejante)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 16), sem componentes materiais. À vontade: Detectar o Bem e o Mal, Detectar Magia, Moldar Rochas. 1/dia cada: Forma Gasosa, Invisibilidade, Mover Terra, Criar Passagem, Viagem Planar, Idiomas, Muralha de Pedra."
        }
      ],
      "lore": "Gênios dos minerais e gemas preciosas que habitam a Cidade das Joias no Plano Elemental da Terra."
    },
    {
      "id": "mm24_djinni",
      "source": "MM2024",
      "priority": 1,
      "name": "Djinni",
      "en": "Djinni",
      "size": "Grande",
      "type": "Elemental",
      "tag": "Gênio",
      "alignment": "Neutro",
      "cr": "11",
      "ac": 17,
      "hp": 218,
      "hpFormula": "19d10 + 114",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 27,
        "hover": true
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
        "SAB": 7
      },
      "immunities": [
        "Elétrico",
        "Trovejante"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 13",
      "languages": "Primordial (Auran)",
      "habitats": [
        "Costa",
        "Planos (Plano Elemental do Ar)"
      ],
      "treasure": "Arcana",
      "traits": [
        {
          "name": "Restauração Elemental",
          "desc": "Se morrer fora do Plano Elemental do Ar, dissolve-se em névoa e ganha novo corpo em 1d4 dias no Plano do Ar com todos os PV."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        },
        {
          "name": "Desejos",
          "desc": "30% de chance de conhecer Desejo (apenas para não-gênios, sem estresse; máx. 3 vezes a cada 365 dias)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Lâmina da Tempestade ou Raio da Tempestade em qualquer combinação."
        },
        {
          "name": "Lâmina da Tempestade",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Elétrico",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 12 (2d6 + 5) Cortante mais 7 (2d6) Elétrico."
        },
        {
          "name": "Raio da Tempestade",
          "atkType": "À Distância",
          "atkBonus": 9,
          "range": "36 m",
          "dmg": "3d8",
          "dmgType": "Trovejante",
          "desc": "Ataque à Distância: +9, alcance 36 m. Acerto: 13 (3d8) Trovejante; se Grande ou menor, fica Caído."
        },
        {
          "name": "Criar Redemoinho",
          "save": "FOR CD 17",
          "dmg": "6d6",
          "dmgType": "Trovejante",
          "desc": "Conjura cilindro de 6 m de raio e 18 m de altura a até 36 m (Concentração; move 6 m no início do turno). TR FOR CD 17 (1/turno): Contido, move com o redemoinho e sofre 21 (6d6) Trovejante no início de cada turno dele (repete TR no fim do turno)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 17), sem componentes materiais. À vontade: Detectar o Bem e o Mal, Detectar Magia. 2/dia cada: Criar Alimentos (pode criar vinho), Idiomas, Caminhar no Vento. 1/dia cada: Criação, Forma Gasosa, Invisibilidade, Imagem Maior, Viagem Planar."
        }
      ],
      "lore": "Gênios dos ventos e céus, amantes de histórias e liberdade, senhores da Cidadela de Gelo e Aço."
    },
    {
      "id": "mm24_efreeti",
      "source": "MM2024",
      "priority": 1,
      "name": "Efreeti",
      "en": "Efreeti",
      "size": "Grande",
      "type": "Elemental",
      "tag": "Gênio",
      "alignment": "Neutro",
      "cr": "11",
      "ac": 17,
      "hp": 212,
      "hpFormula": "17d10 + 119",
      "initBonus": 1,
      "speed": {
        "walk": 12,
        "fly": 18,
        "hover": true
      },
      "attrs": {
        "FOR": 22,
        "DES": 12,
        "CON": 24,
        "INT": 16,
        "SAB": 15,
        "CAR": 19
      },
      "saves": {
        "SAB": 6,
        "CAR": 8
      },
      "immunities": [
        "Fogo"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 12",
      "languages": "Primordial (Ignan)",
      "habitats": [
        "Deserto",
        "Planos (Plano Elemental do Fogo)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Restauração Elemental",
          "desc": "Se morrer fora do Plano Elemental do Fogo, dissolve-se em cinzas e ganha novo corpo em 1d4 dias no Plano do Fogo com todos os PV."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        },
        {
          "name": "Desejos",
          "desc": "30% de chance de conhecer Desejo (apenas para não-gênios, sem estresse; máx. 3 vezes a cada 365 dias)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Lâmina Incandescente ou Arremessar Chama em qualquer combinação."
        },
        {
          "name": "Lâmina Incandescente",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "2d6+6",
          "dmgType": "Cortante",
          "extraDmg": "2d12 Fogo",
          "desc": "Ataque Corpo a Corpo: +10, alcance 1,5 m. Acerto: 13 (2d6 + 6) Cortante mais 13 (2d12) Fogo."
        },
        {
          "name": "Arremessar Chama",
          "atkType": "À Distância",
          "atkBonus": 8,
          "range": "36 m",
          "dmg": "7d6",
          "dmgType": "Fogo",
          "desc": "Ataque à Distância: +8, alcance 36 m. Acerto: 24 (7d6) Fogo."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 16), sem componentes materiais. À vontade: Detectar Magia, Elementalismo. 1/dia cada: Forma Gasosa, Invisibilidade, Imagem Maior, Viagem Planar, Idiomas, Muralha de Fogo (7º círculo)."
        }
      ],
      "lore": "Gênios ardentes e voláteis da lendária Cidade de Latão, forjadores de maravilhas entre mares de chamas."
    },
    {
      "id": "mm24_bandit_crime_lord",
      "source": "MM2024",
      "priority": 1,
      "name": "Lorde do Crime Bandido",
      "en": "Bandit Crime Lord",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro",
      "cr": "11",
      "ac": 17,
      "acNote": "Couro Batido",
      "hp": 169,
      "hpFormula": "26d8 + 52",
      "initBonus": 9,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 20,
        "CON": 14,
        "INT": 18,
        "SAB": 14,
        "CAR": 15
      },
      "saves": {
        "DES": 9,
        "CON": 6
      },
      "skills": {
        "Acrobacia": 9,
        "Percepção": 10,
        "Furtividade": 13
      },
      "gear": "Pistolas (2), Cimitarra, Armadura de Couro Batido",
      "senses": "Percepção passiva 20",
      "languages": "Comum, Gíria de Ladrões",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Evasão",
          "desc": "Se submetido a um efeito com TR DES para metade do dano, não sofre dano em sucesso e apenas metade em falha (salvo se Incapacitado)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Realiza três ataques de Cimitarra ou Pistola em qualquer combinação."
        },
        {
          "name": "Cimitarra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "extraDmg": "4d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 12 (2d6 + 5) Cortante mais 14 (4d6) Veneno."
        },
        {
          "name": "Pistola",
          "atkType": "À Distância",
          "atkBonus": 9,
          "range": "9/27 m",
          "dmg": "1d10+5",
          "dmgType": "Perfurante",
          "extraDmg": "4d6 Veneno",
          "desc": "Ataque à Distância: +9, alcance 9/27 m. Acerto: 10 (1d10 + 5) Perfurante mais 14 (4d6) Veneno."
        }
      ],
      "bonusActions": [
        {
          "name": "Mira Mortal",
          "desc": "Concede a si mesmo Vantagem na próxima jogada de ataque neste turno. Se acertar, o alvo sofre 28 (8d6) Veneno extra."
        }
      ],
      "lore": "Chefes do submundo que comandam sindicatos inteiros e colocam sua própria sobrevivência acima de qualquer plano."
    },
    /* === ENTREGA 02: Monster Manual 2024 (Partes 3 e 4) === */
    {
      "id": "mm24_mind_flayer_arcanist",
      "source": "MM 2024",
      "priority": 1,
      "name": "Arcanista Devorador de Mentes",
      "en": "Mind Flayer Arcanist",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "11",
      "ac": 16,
      "acNote": "Peitoral",
      "hp": 143,
      "hpFormula": "26d8 + 26",
      "initBonus": 6,
      "speed": {
        "walk": 9,
        "fly": 9,
        "hover": true
      },
      "attrs": {
        "FOR": 11,
        "DES": 14,
        "CON": 13,
        "INT": 20,
        "SAB": 17,
        "CAR": 17
      },
      "saves": {
        "DES": 6,
        "INT": 9,
        "SAB": 7,
        "CAR": 7
      },
      "skills": {
        "Arcanismo": 13,
        "Intuição": 7,
        "Percepção": 7,
        "Furtividade": 6
      },
      "immunities": [
        "Psíquico"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado"
      ],
      "gear": [
        "Peitoral"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 17",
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
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Tentáculos Arcanos."
        },
        {
          "name": "Tentáculos Arcanos",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 9,
          "reach": "1,5 m",
          "range": "36 m",
          "dmg": "4d10+5",
          "dmgType": "Psíquico",
          "desc": "Ataque Corpo a Corpo ou à Distância: +9, alcance 1,5 m ou distância 36 m. Acerto: 27 (4d10 + 5) Psíquico, e pode teleportar o alvo até 9 m para espaço desocupado visível. Se reduzir a 0 PV, mata e devora magicamente o cérebro."
        },
        {
          "name": "Explosão Mental (Recarga 5–6)",
          "save": "INT CD 17",
          "dmg": "8d8+5",
          "dmgType": "Psíquico",
          "desc": "TR INT CD 17, emanação de 12 m. Falha: 41 (8d8 + 5) Psíquico e Atordoado até o fim do próximo turno do arcanista. Sucesso: apenas metade do dano."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência (CD 17), sem componentes. À vontade: Detectar Magia, Detectar Pensamentos, Disfarçar-se, Mãos Mágicas (invisível). 1/dia cada: Clarividência, Porta Dimensional, Bola de Fogo (5º círculo), Relâmpago (5º círculo), Viagem Planar (pessoal), Remeter."
        }
      ],
      "reactions": [
        {
          "name": "Escudo Arcano (2/Dia)",
          "desc": "Lança Escudo Arcano em resposta ao gatilho usando Inteligência."
        }
      ],
      "lore": "Ilitides temidos até por seus semelhantes por fundirem poder psiônico com magia arcana."
    },
    {
      "id": "mm24_horned_devil",
      "source": "MM 2024",
      "priority": 1,
      "name": "Diabo Chifrudo",
      "en": "Horned Devil",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "11",
      "ac": 18,
      "hp": 199,
      "hpFormula": "19d10 + 95",
      "initBonus": 7,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 22,
        "DES": 17,
        "CON": 21,
        "INT": 12,
        "SAB": 16,
        "CAR": 18
      },
      "saves": {
        "FOR": 10,
        "DES": 7,
        "SAB": 7,
        "CAR": 8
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
      "senses": "Visão no Escuro 45 m (não impedida por Escuridão mágica); Percepção passiva 13",
      "languages": "Infernal; telepatia 36 m",
      "habitats": [
        "Planos (Nove Infernos)"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Restauração Diabólica",
          "desc": "Se morrer fora dos Nove Infernos, desaparece em fumaça sulfurosa e ganha novo corpo instantaneamente nos Nove Infernos com todos os PV."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Forquilha Escaldante ou Arremessar Chama em qualquer combinação. Pode substituir um deles por Cauda Infernal."
        },
        {
          "name": "Forquilha Escaldante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "2d8+6",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Fogo",
          "desc": "Ataque Corpo a Corpo: +10, alcance 3 m. Acerto: 15 (2d8 + 6) Perfurante mais 9 (2d8) Fogo."
        },
        {
          "name": "Arremessar Chama",
          "atkType": "À Distância",
          "atkBonus": 8,
          "range": "45 m",
          "dmg": "5d8+4",
          "dmgType": "Fogo",
          "desc": "Ataque à Distância: +8, alcance 45 m. Acerto: 26 (5d8 + 4) Fogo; objetos inflamáveis não vestidos ou carregados entram em combustão."
        },
        {
          "name": "Cauda Infernal",
          "save": "DES CD 17",
          "dmg": "1d8+6",
          "dmgType": "Necrótico",
          "desc": "TR DES CD 17, criatura visível a até 3 m. Falha: 10 (1d8 + 6) Necrótico e recebe ferida infernal (perde 10 [3d6] PV no início de cada turno dela; fecha após 1 min, cura mágica ou ação de Medicina CD 17)."
        }
      ],
      "lore": "Guerreiros cornugons dos Nove Infernos que lideram legiões diabólicas em batalha com forquilhas ardentes."
    },
    {
      "id": "mm24_marid",
      "source": "MM 2024",
      "priority": 1,
      "name": "Marid",
      "en": "Marid",
      "size": "Grande",
      "type": "Elemental",
      "tag": "Gênio",
      "alignment": "Caótico e Neutro",
      "cr": "11",
      "ac": 17,
      "hp": 229,
      "hpFormula": "17d10 + 136",
      "initBonus": 5,
      "speed": {
        "walk": 9,
        "fly": 18,
        "hover": true,
        "swim": 27
      },
      "attrs": {
        "FOR": 22,
        "DES": 12,
        "CON": 26,
        "INT": 18,
        "SAB": 17,
        "CAR": 18
      },
      "saves": {
        "DES": 5,
        "CAR": 8
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Elétrico"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 36 m; Percepção passiva 13",
      "languages": "Primordial (Aquan)",
      "habitats": [
        "Costa",
        "Planos (Plano Elemental da Água)",
        "Subaquático"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Restauração Elemental",
          "desc": "Se morrer fora do Plano Elemental da Água, dissolve-se em salmoura e ganha novo corpo em 1d4 dias no Plano da Água com todos os PV."
        },
        {
          "name": "Desejos",
          "desc": "30% de chance de conhecer Desejo (apenas para não-gênios, sem estresse; máx. 3 vezes a cada 365 dias)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Chicote Aquático."
        },
        {
          "name": "Chicote Aquático",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "4,5 m",
          "dmg": "2d8+6",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Frio",
          "desc": "Ataque Corpo a Corpo: +10, alcance 4,5 m. Acerto: 15 (2d8 + 6) Cortante mais 9 (2d8) Frio."
        },
        {
          "name": "Jato d'Água",
          "save": "DES CD 18",
          "dmg": "9d6",
          "dmgType": "Frio",
          "desc": "TR DES CD 18, linha de 18 m por 3 m. Falha: 31 (9d6) Frio; se Enorme ou menor, empurrado até 6 m para longe e fica Caído. Sucesso: apenas metade do dano."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 16), sem componentes materiais. À vontade: Criar ou Destruir Água, Detectar o Bem e o Mal, Detectar Magia, Purificar Alimentos. 1/dia cada: Controlar Água, Forma Gasosa, Invisibilidade, Viagem Planar, Idiomas."
        }
      ],
      "bonusActions": [
        {
          "name": "Véu Nebuloso (Recarga 5–6)",
          "desc": "Lança Névoa Obscurecente usando Carisma."
        }
      ],
      "lore": "Gênios dos mares e correntes oceânicas vindos da Cidadela das Dez Mil Pérolas e da Cidade de Vidro."
    },
    /* === ENTREGA 03: Monster Manual 2024 (Parte 5 + Parte 6 Monstros R-Z) === */
    {
      "id": "mm24_sphinx_of_lore",
      "source": "MM 2024",
      "priority": 1,
      "name": "Esfinge do Saber",
      "en": "Sphinx of Lore",
      "size": "Grande",
      "type": "Celestial",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "11",
      "ac": 17,
      "hp": 170,
      "hpFormula": "20d10 + 60",
      "initBonus": 10,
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
        "Arcanismo": 12,
        "História": 12,
        "Percepção": 8,
        "Religião": 12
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
      "senses": "Visão Verdadeira 36 m; Percepção passiva 18",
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
          "name": "Resistência Lendária (3/Dia, ou 4/Dia no Covil)",
          "desc": "Se falhar em um teste de resistência, pode escolher passar."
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
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "3d6+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 14 (3d6 + 4) Cortante."
        },
        {
          "name": "Rugido Rasga-Mentes (Recarga 5–6)",
          "save": "SAB CD 16",
          "dmg": "10d6",
          "dmgType": "Psíquico",
          "desc": "TR SAB CD 16, cada inimigo em emanação de 90 m. Falha: 35 (10d6) Psíquico e Incapacitado até o início do próximo turno da esfinge."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência (CD 16), sem componentes materiais. À vontade: Detectar Magia, Identificar, Mãos Mágicas, Ilusão Menor, Prestidigitação. 1/dia cada: Dissipar Magia, Conhecimento Lendário, Localizar Objeto, Viagem Planar, Remover Maldição, Idiomas."
        }
      ],
      "legendary": {
        "uses": 3,
        "desc": "3 usos por rodada (4 no covil).",
        "actions": [
          {
            "name": "Espreita Arcana",
            "desc": "Teleporta-se até 9 m para espaço desocupado visível e faz um ataque de Garra."
          },
          {
            "name": "Peso dos Anos",
            "save": "CON CD 16",
            "desc": "TR CON CD 16, criatura visível a até 36 m. Falha: ganha 1 nível de Exaustão e aparenta 3d10 anos mais velha enquanto tiver Exaustão (1/rodada)."
          }
        ]
      },
      "lair": {
        "desc": "Santuários de conhecimento e magia profética (ND 12 / 8.400 XP no covil).",
        "regionEffects": [
          "Visão Distante: no covil, pode lançar Clarividência sem componentes com alcance de 1,5 km.",
          "Infusão de Conhecimento: a até 1,5 km, a esfinge e aliados adicionam 1d6 a testes da ação Estudar."
        ]
      },
      "lore": "Oráculos celestiais que guardam verdades ancestrais, textos proibidos ou portais para outros mundos."
    },
    {
      "id": "mm24_remorhaz",
      "source": "MM 2024",
      "priority": 1,
      "name": "Remorhaz",
      "en": "Remorhaz",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "11",
      "ac": 17,
      "hp": 195,
      "hpFormula": "17d12 + 85",
      "initBonus": 5,
      "speed": {
        "walk": 12,
        "burrow": 9
      },
      "attrs": {
        "FOR": 24,
        "DES": 13,
        "CON": 21,
        "INT": 4,
        "SAB": 10,
        "CAR": 5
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
          "desc": "Ao final de cada turno do remorhaz, cada criatura em uma emanação de 1,5 m sofre 16 (3d10) Fogo."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "2d10+7",
          "dmgType": "Perfurante",
          "extraDmg": "4d6 Fogo",
          "desc": "Ataque Corpo a Corpo: +11, alcance 3 m. Acerto: 18 (2d10 + 7) Perfurante mais 14 (4d6) Fogo; se Grande ou menor, fica Agarrado (CD 17 para escapar) e Contido até escapar."
        }
      ],
      "bonusActions": [
        {
          "name": "Engolir",
          "save": "FOR CD 19",
          "desc": "TR FOR CD 19, uma criatura Grande ou menor Agarrada (máx. 2 engolidas). Falha: engolida (Cega, Contida, Cobertura Total, sofre 10 [3d6] Ácido mais 10 [3d6] Fogo no início de cada turno do remorhaz). Se sofrer 30+ dano em 1 turno de dentro, TR CON CD 15 ou regurgita todas a até 1,5 m (Caídas)."
        }
      ],
      "lore": "Predadores árticos semelhantes a centopeias colossais que escavam sob a neve e engolem vítimas inteiras contra seus corpos incandescentes."
    },
    {
      "id": "mm24_roc",
      "source": "MM 2024",
      "priority": 1,
      "name": "Roca",
      "en": "Roc",
      "size": "Imenso",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "11",
      "ac": 15,
      "hp": 248,
      "hpFormula": "16d20 + 80",
      "initBonus": 8,
      "speed": {
        "walk": 6,
        "fly": 36
      },
      "attrs": {
        "FOR": 28,
        "DES": 10,
        "CON": 20,
        "INT": 3,
        "SAB": 10,
        "CAR": 9
      },
      "saves": {
        "DES": 4,
        "SAB": 4
      },
      "skills": {
        "Percepção": 8
      },
      "senses": "Percepção passiva 18",
      "languages": "Nenhum",
      "habitats": [
        "Ártico",
        "Costa",
        "Deserto",
        "Colina",
        "Montanha"
      ],
      "treasure": "Qualquer",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Bico. Pode substituir um deles por Garras."
        },
        {
          "name": "Bico",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "3 m",
          "dmg": "3d12+9",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +13, alcance 3 m. Acerto: 28 (3d12 + 9) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "1,5 m",
          "dmg": "4d6+9",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +13, alcance 1,5 m. Acerto: 23 (4d6 + 9) Cortante; se Enorme ou menor, fica Agarrado (CD 19 para escapar) por ambas as garras e Contido até escapar."
        }
      ],
      "bonusActions": [
        {
          "name": "Rasante (Recarga 5–6)",
          "desc": "Se tiver uma criatura Agarrada, voa até metade do deslocamento de voo sem provocar ataques de oportunidade e a solta."
        }
      ],
      "lore": "Aves de rapina de escala fantástica capazes de erguer elefantes, baleias ou carroças inteiras em suas garras."
    },
    /* === ENTREGA 05: Mordenkainen Presents: Monsters of the Multiverse (Parte 1) === */
    {
      "id": "mpmm_alkilith",
      "source": "MPMM",
      "priority": 2,
      "name": "Alkilith",
      "en": "Alkilith",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "11",
      "ac": 17,
      "hp": 168,
      "hpFormula": "16d8 + 96",
      "initBonus": 4,
      "speed": {
        "walk": 12,
        "climb": 12
      },
      "attrs": {
        "FOR": 12,
        "DES": 19,
        "CON": 22,
        "INT": 6,
        "SAB": 11,
        "CAR": 7
      },
      "saves": {
        "DES": 8,
        "CON": 10
      },
      "skills": {
        "Furtividade": 8
      },
      "resistances": [
        "Ácido",
        "Elétrico",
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
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 10",
      "languages": "Entende Abissal, mas não fala",
      "habitats": [
        "Subterrâneo",
        "Urbano",
        "Planar (Abismo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Fenda Abissal",
          "desc": "Envolver continuamente uma porta, janela ou abertura por 6d6 dias a transforma em portal permanente para uma camada aleatória do Abismo."
        },
        {
          "name": "Amorfo",
          "desc": "Move-se por espaços de até 2,5 cm sem se espremer."
        },
        {
          "name": "Aparência Falsa",
          "desc": "Imóvel no início do combate tem Vantagem na iniciativa; Investigação CD 18 para discernir que não é fungo/muco comum."
        },
        {
          "name": "Fomentar Confusão",
          "desc": "Não-demônio que inicie turno a até 9 m faz TR SAB CD 18 ou sofre Desvantagem na próxima jogada de ataque, teste ou salvaguarda; falhando por 5+, fica sob efeito de Confusão por 1 min."
        },
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Escalada Aracnídea",
          "desc": "Pode escalar superfícies difíceis, inclusive tetos, sem teste de atributo."
        },
        {
          "name": "Natureza Incomum",
          "desc": "Não precisa comer, beber, dormir ou respirar."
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
          "reach": "4,5 m",
          "dmg": "4d6+4",
          "dmgType": "Ácido",
          "desc": "Ataque Corpo a Corpo: +8, alcance 4,5 m. Acerto: 18 (4d6 + 4) Ácido."
        }
      ],
      "lore": "Demônio mucilaginoso nascido de fragmentos de Juiblex que se disfarça de fungo em portais até abrir fendas permanentes para o Abismo."
    },
    {
      "id": "mpmm_balhannoth",
      "source": "MPMM",
      "priority": 2,
      "name": "Balhanoth",
      "en": "Balhannoth",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "11",
      "ac": 17,
      "hp": 114,
      "hpFormula": "12d10 + 48",
      "initBonus": -1,
      "speed": {
        "walk": 7.5,
        "climb": 7.5
      },
      "attrs": {
        "FOR": 17,
        "DES": 8,
        "CON": 18,
        "INT": 6,
        "SAB": 15,
        "CAR": 8
      },
      "saves": {
        "CON": 8
      },
      "skills": {
        "Percepção": 6
      },
      "conditionImmunities": [
        "Cego"
      ],
      "senses": "Percepção às Cegas 150 m (cego além disso); Percepção passiva 16",
      "languages": "Entende Dialeto Obscuro, Telepatia 1,5 km",
      "habitats": [
        "Costa",
        "Montanha",
        "Subterrâneo",
        "Planar (Sombral)"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência Lendária (2/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e dois de Tentáculo."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "3d10+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 19 (3d10 + 3) Perfurante."
        },
        {
          "name": "Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 10 (2d6 + 3) Concussão; alvo fica Agarrado (CD 15 para escapar), puxado 1,5 m e Contido (4 tentáculos)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Mordida",
          "cost": 1,
          "desc": "Faz um ataque de Mordida contra criatura que tenha agarrado."
        },
        {
          "name": "Teleporte",
          "cost": 1,
          "desc": "Teleporta-se até 18 m com equipamento e criaturas agarradas para espaço desocupado visível."
        },
        {
          "name": "Desaparecer",
          "cost": 1,
          "desc": "Fica Invisível por até 10 min ou até fazer uma jogada de ataque."
        }
      ],
      "lairActions": [
        "Desaparecer (Iniciativa 20): criatura a até 150 m faz TR SAB CD 16 ou balhanoth fica Invisível para ela por 1 min.",
        "Distorcer Terreno: altera área de 150 m² em 10 min para imitar local desejado por um humanoide próximo.",
        "Teleporte: criatura a até 150 m faz TR SAB CD 16 ou é teleportada para espaço desocupado a até 18 m do balhanoth."
      ],
      "lore": "Predador do Sombral que lê desejos de viajantes e distorce seu covil em miragens de pousadas ou templos seguros."
    },
    /* === ENTREGA 06: Mordenkainen Presents: Monsters of the Multiverse (Parte 2) === */
    {
      "id": "mpmm_drow_shadowblade",
      "source": "MPMM",
      "priority": 2,
      "name": "Drow Lâmina Sombria",
      "en": "Drow Shadowblade",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Elfo, Mago",
      "alignment": "Qualquer Alinhamento",
      "cr": "11",
      "ac": 17,
      "hp": 150,
      "hpFormula": "20d8 + 60",
      "initBonus": 5,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 21,
        "CON": 16,
        "INT": 12,
        "SAB": 14,
        "CAR": 13
      },
      "saves": {
        "DES": 9,
        "CON": 7,
        "SAB": 6
      },
      "skills": {
        "Furtividade": 9,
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
          "name": "Visão Diabólica",
          "desc": "Escuridão mágica não impede sua visão no escuro."
        },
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
          "desc": "Faz três ataques de Espada Sombria (pode substituir um por Besta de Mão) e pode conjurar Escuridão."
        },
        {
          "name": "Espada Sombria",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 9,
          "reach": "1,5 m",
          "range": "9/18 m",
          "dmg": "7d6+5",
          "dmgType": "Necrótico",
          "desc": "Ataque Corpo a Corpo ou à Distância: +9, alcance 1,5 m ou 9/18 m. Acerto: 27 (7d6 + 5) Necrótico."
        },
        {
          "name": "Besta de Mão",
          "atkType": "À Distância",
          "atkBonus": 9,
          "range": "9/36 m",
          "dmg": "1d6+5",
          "dmgType": "Perfurante",
          "save": "CON CD 13",
          "desc": "Ataque à Distância: +9, alcance 9/36 m. Acerto: 8 (1d6 + 5) Perfurante; TR CON CD 13 ou Envenenado por 1 h (falhando por 5+, fica Inconsciente)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 13, sem componentes materiais. À vontade: Escuridão, Luzes Dançantes. 1/dia cada: Fogo das Fadas, Levitação (pessoal)."
        }
      ],
      "bonusActions": [
        {
          "name": "Passo da Sombra",
          "desc": "De meia-luz ou escuridão, teleporta-se até 18 m para outro espaço em meia-luz/escuridão e ganha Vantagem no primeiro ataque corpo a corpo do turno."
        }
      ],
      "lore": "Assassino drow infundido com a essência de um demônio das sombras que salta entre trevas para eliminar alvos."
    },
    /* === ENTREGA 07: Mordenkainen Presents: Monsters of the Multiverse (Parte 3) === */
    {
      "id": "mpmm_cloud_giant_smiling_one",
      "source": "MPMM",
      "priority": 2,
      "name": "Gigante das Nuvens Sorridente",
      "en": "Cloud Giant Smiling One",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "11",
      "ac": 15,
      "hp": 250,
      "hpFormula": "20d12 + 120",
      "initBonus": 1,
      "speed": {
        "walk": 12,
        "fly": 12
      },
      "attrs": {
        "FOR": 26,
        "DES": 12,
        "CON": 22,
        "INT": 15,
        "SAB": 16,
        "CAR": 17
      },
      "saves": {
        "CON": 10,
        "INT": 6,
        "CAR": 7
      },
      "skills": {
        "Enganação": 11,
        "Intuição": 7,
        "Percepção": 11,
        "Prestidigitação": 9
      },
      "senses": "Percepção passiva 21",
      "languages": "Comum, Gigante",
      "habitats": [
        "Montanha"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Controlar o Clima",
          "desc": "Pode conjurar Controlar o Clima (CAR) sem componentes materiais."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pancada ou dois de Golpe Telecinético."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "3 m",
          "dmg": "3d8+8",
          "dmgType": "Concussão",
          "extraDmg": "1d10 Psíquico",
          "desc": "Ataque Corpo a Corpo: +12, alcance 3 m. Acerto: 21 (3d8 + 8) Concussão mais 5 (1d10) Psíquico."
        },
        {
          "name": "Golpe Telecinético",
          "atkType": "Mágico à Distância",
          "atkBonus": 7,
          "range": "72 m",
          "dmg": "4d10+3",
          "dmgType": "Energia",
          "desc": "Ataque Mágico à Distância: +7, alcance 72 m. Acerto: 25 (4d10 + 3) Energia."
        },
        {
          "name": "Alterar Forma",
          "desc": "Transforma-se em aparência de Besta ou Humanoide já visto (mantendo estatísticas exceto tamanho e deslocamento)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 15, sem componentes materiais. À vontade: Detectar Magia, Ilusão Menor, Luz, Névoa Obscurecente. 3/dia cada: Imagem Silenciosa, Invisibilidade, Línguas, Sugestão. 1/dia cada: Forma Gasosa, Imagem Maior."
        }
      ],
      "bonusActions": [
        {
          "name": "Passo das Nuvens (Recarga 4–6)",
          "desc": "Teleporta-se com equipamento para espaço desocupado visível a até 18 m."
        }
      ],
      "lore": "Gigante das nuvens devoto de Memnor que usa máscara de duas faces, ilusões e trapaças cruéis em busca de riquezas."
    },
    {
      "id": "mpmm_the_hungry",
      "source": "MPMM",
      "priority": 2,
      "name": "Jurado da Angústia Faminto",
      "en": "The Hungry",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "11",
      "ac": 17,
      "hp": 225,
      "hpFormula": "30d8 + 90",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 10,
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
        "Floresta",
        "Subterrâneo",
        "Urbano",
        "Planar (Sombral)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Fome de Vida",
          "desc": "Se uma criatura a até 18 m recuperar PV, ganha Vantagem em ataques e +22 (4d10) Necrótico na Mordida até o fim do seu próximo turno."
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
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "3d8 Necrótico",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 8 (1d8 + 4) Perfurante mais 13 (3d8) Necrótico."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "4d6+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 18 (4d6 + 4) Cortante; se Médio ou menor, fica Agarrado (CD 16) e Contido (não usa Garra enquanto agarra)."
        }
      ],
      "lore": "Encarnação sombria da ganância e fome voraz do Sombral que fica ainda mais letal quando presas se curam por perto."
    },
    /* === ENTREGA 08: Mordenkainen Presents: Monsters of the Multiverse (Parte 4) === */
    {
      "id": "mpmm_morkoth",
      "source": "MPMM",
      "priority": 2,
      "name": "Morkoth",
      "en": "Morkoth",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "11",
      "ac": 17,
      "hp": 165,
      "hpFormula": "22d10 + 44",
      "initBonus": 2,
      "speed": {
        "walk": 7.5,
        "swim": 15
      },
      "attrs": {
        "FOR": 14,
        "DES": 14,
        "CON": 14,
        "INT": 20,
        "SAB": 15,
        "CAR": 13
      },
      "saves": {
        "DES": 6,
        "INT": 9,
        "SAB": 6
      },
      "skills": {
        "Arcanismo": 9,
        "Furtividade": 6,
        "História": 9,
        "Percepção": 10
      },
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 36 m; Percepção passiva 20",
      "languages": "Telepatia 36 m",
      "habitats": [
        "Costa",
        "Subaquático",
        "Planar (Plano Astral)"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Mordida e um de Tentáculos, ou três ataques de Mordida."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Cortante",
          "extraDmg": "3d6 Psíquico",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 9 (2d6 + 2) Cortante mais 10 (3d6) Psíquico."
        },
        {
          "name": "Tentáculos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "4,5 m",
          "dmg": "3d8+2",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +6, alcance 4,5 m. Acerto: 15 (3d8 + 2) Concussão; se Grande ou menor, Agarrado (CD 14), Contido e sofre 15 (3d8 + 2) Concussão no início de cada turno (máx. 1)."
        },
        {
          "name": "Hipnose",
          "save": "SAB CD 17",
          "desc": "Cone de 9 m: TR SAB CD 17 ou Enfeitiçado por 1 min, correndo em direção ao morkoth (repete TR ao fim do turno e ao sofrer dano; Vantagem por 24h após passar)."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência, CD 17, sem componentes materiais. À vontade: Detectar Magia, Mãos Mágicas. 3/dia cada: Escuridão, Dissipar Magia, Porta Dimensional, Relâmpago, Remeter."
        }
      ],
      "reactions": [
        {
          "name": "Deflexão de Magia",
          "desc": "Quando passa em TR contra magia ou ataque mágico erra, redireciona a magia para outra criatura visível a até 36 m."
        }
      ],
      "lairActions": [
        "Conjurar uma Magia (Iniciativa 20): conjura Dissipar Magia, Escuridão ou Passo Nebuloso (INT).",
        "Hipnotizar: usa Hipnose a partir de um ponto a até 36 m."
      ],
      "lore": "Colecionador voraz e antigo que flutua pelos planos em uma ilha móvel acumulando relíquias e prisioneiros (ND 12 no covil)."
    },
    /* === ENTREGA 09: Mordenkainen Presents: Monsters of the Multiverse (Parte 5 — Final) === */
    {
      "id": "mpmm_shadar_kai_soul_monger",
      "source": "MPMM",
      "priority": 2,
      "name": "Shadar-kai Belicista da Alma",
      "en": "Shadar-kai Soul Monger",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Elfo",
      "alignment": "Neutro e Mau",
      "cr": "11",
      "ac": 15,
      "hp": 136,
      "hpFormula": "21d8 + 42",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 17,
        "CON": 14,
        "INT": 19,
        "SAB": 15,
        "CAR": 13
      },
      "saves": {
        "DES": 7,
        "SAB": 7,
        "CAR": 5
      },
      "skills": {
        "Percepção": 7
      },
      "immunities": [
        "Necrótico",
        "Psíquico"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Exaustão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 17",
      "languages": "Comum, Élfico",
      "habitats": [
        "Subterrâneo",
        "Urbano",
        "Planar (Sombral)"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Ancestralidade Feérica",
          "desc": "Vantagem em salvaguardas contra ser Enfeitiçado e imune a sono mágico."
        },
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Sede de Alma",
          "desc": "Ao reduzir criatura a 0 PV, ganha PV temporários iguais a metade dos PV máx. dela (enquanto duram, tem Vantagem em ataques)."
        },
        {
          "name": "Peso da Idade",
          "desc": "Besta ou Humanoide não-elfo que inicie turno a até 1,5 m tem deslocamento reduzido em 6 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Adaga das Sombras."
        },
        {
          "name": "Adaga das Sombras",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "4d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "3d12 Necrótico",
          "desc": "Ataque Corpo a Corpo ou à Distância: +7, alcance 1,5 m ou 6/18 m. Acerto: 13 (4d4 + 3) Perfurante mais 19 (3d12) Necrótico e Desvantagem em salvaguardas até o fim do próximo turno do shadar-kai (retorna à mão)."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência, CD 16, sem componentes materiais. 1/dia cada: Dedo da Morte, Forma Gasosa, Rogar Maldição, Similaridade."
        },
        {
          "name": "Onda de Cansaço (Recarga 4–6)",
          "save": "CON CD 16",
          "dmg": "10d8",
          "dmgType": "Psíquico",
          "desc": "Cubo de 18 m: TR CON CD 16 ou 45 (10d8) Psíquico e +1 nível de exaustão (metade sem exaustão em sucesso)."
        }
      ],
      "lore": "Elfo sombrio devorado pelo vazio do Sombral que drena vitalidade de almas e emite ondas de exaustão."
    },
    {
      "id": "mpmm_spirit_troll",
      "source": "MPMM",
      "priority": 2,
      "name": "Troll Espiritual",
      "en": "Spirit Troll",
      "size": "Grande",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "11",
      "ac": 17,
      "hp": 130,
      "hpFormula": "20d10 + 20",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 1,
        "DES": 17,
        "CON": 13,
        "INT": 8,
        "SAB": 9,
        "CAR": 16
      },
      "skills": {
        "Percepção": 3
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Agarrado",
        "Caído",
        "Contido",
        "Exaustão",
        "Inconsciente",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Gigante",
      "habitats": [
        "Costa",
        "Floresta",
        "Pântano",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil; sofre 5 (1d10) Energia se terminar turno em objeto."
        },
        {
          "name": "Regeneração",
          "desc": "Recupera 10 PV no início do turno (bloqueado se sofrer Psíquico ou Energia)."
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
          "dmg": "3d10+3",
          "dmgType": "Psíquico",
          "save": "SAB CD 15",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 19 (3d10 + 3) Psíquico; TR SAB CD 15 ou Atordoado por 1 min (repete TR ao fim do turno)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "3d10+3",
          "dmgType": "Psíquico",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 19 (3d10 + 3) Psíquico."
        }
      ],
      "lore": "Troll regenerado em forma psíquica incorpórea que atravessa paredes e dilacera mentes."
    },
    {
      "id": "mpmm_yagnoloth",
      "source": "MPMM",
      "priority": 2,
      "name": "Yagnoloth",
      "en": "Yagnoloth",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Yugoloth",
      "alignment": "Neutro e Mau",
      "cr": "11",
      "ac": 17,
      "hp": 147,
      "hpFormula": "14d10 + 70",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 14,
        "CON": 21,
        "INT": 16,
        "SAB": 15,
        "CAR": 18
      },
      "saves": {
        "DES": 6,
        "INT": 7,
        "SAB": 6,
        "CAR": 8
      },
      "skills": {
        "Enganação": 8,
        "Intuição": 6,
        "Percepção": 6,
        "Persuasão": 8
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
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Abissal, Infernal, Telepatia 18 m",
      "habitats": [
        "Urbano",
        "Planar (Gehenna)"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Toque Elétrico e um de Braço Massivo, ou um de Braço Massivo e usa Astúcia de Campo de Batalha ou Teleporte."
        },
        {
          "name": "Toque Elétrico",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "6d8",
          "dmgType": "Elétrico",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 27 (6d8) Elétrico."
        },
        {
          "name": "Braço Massivo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "4,5 m",
          "dmg": "3d12+4",
          "dmgType": "Energia",
          "save": "CON CD 16",
          "desc": "Ataque Corpo a Corpo: +8, alcance 4,5 m. Acerto: 23 (3d12 + 4) Energia; TR CON CD 16 ou Atordoado até o fim do próximo turno."
        },
        {
          "name": "Astúcia de Campo de Batalha (Recarga 4–6)",
          "desc": "Até dois yugoloths aliados a até 18 m que o ouçam usam Reação para fazer um ataque corpo a corpo."
        },
        {
          "name": "Sanguessuga",
          "save": "CON CD 16",
          "dmg": "7d8+4",
          "dmgType": "Necrótico",
          "desc": "Toca criatura Incapacitada a até 4,5 m: 36 (7d8 + 4) Necrótico, ganha PV temp. igual a metade e TR CON CD 16 ou PV máx. reduzidos em metade do dano até descanso longo."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 16, sem componentes materiais. À vontade: Detectar Magia, Dissipar Magia, Escuridão, Invisibilidade (pessoal), Sugestão. 3/dia: Relâmpago."
        },
        {
          "name": "Teleporte",
          "desc": "Teleporta-se com equipamento para espaço desocupado visível a até 18 m."
        }
      ],
      "lore": "Negociador e contratante dos exércitos yugoloths dotado de um braço humano para assinar contratos e um braço gigantesco para esmagar traidores."
    },
    /* === ENTREGA 10: MToF Exclusivo + Tome of Beasts (Parte 1) === */
    {
      "id": "tob_abominable_beauty",
      "source": "ToB",
      "priority": 4,
      "name": "Beldade Abominável",
      "en": "Abominable Beauty",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "11",
      "ac": 18,
      "hp": 187,
      "hpFormula": "22d8 + 88",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 18,
        "CON": 18,
        "INT": 17,
        "SAB": 16,
        "CAR": 26
      },
      "saves": {
        "DES": 8,
        "CON": 8,
        "CAR": 12
      },
      "skills": {
        "Atuação": 12,
        "Enganação": 12,
        "Percepção": 7,
        "Persuasão": 12
      },
      "immunities": [
        "Fogo"
      ],
      "senses": "Percepção passiva 17",
      "languages": "Comum, Dracônico, Élfico, Silvestre",
      "habitats": [
        "Urbano",
        "Planar (Faéria)"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Toque Ardente",
          "desc": "Qualquer criatura que a toque sofre 28 (8d6) Fogo."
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
          "dmg": "1d8+3",
          "dmgType": "Concussão",
          "extraDmg": "8d6 Fogo",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 7 (1d8 + 3) Concussão mais 28 (8d6) Fogo."
        },
        {
          "name": "Olhar Cegante (Recarga 5–6)",
          "save": "CAR CD 17",
          "desc": "Criatura a até 9 m que encare seu olhar: TR CAR CD 17 ou fica Cega (sucesso dá imunidade permanente)."
        },
        {
          "name": "Voz Ensurdecedora (Recarga 5–6)",
          "save": "CON CD 16",
          "desc": "Criaturas a até 27 m que ouçam: TR CON CD 16 ou ficam permanentemente Surdas."
        }
      ],
      "lore": "Feérico de perfeição sobrenatural insuportável e inveja assassina cujo olhar cega, voz ensurdece e toque incinera."
    },
    {
      "id": "tob_grim_jester",
      "source": "ToB",
      "priority": 4,
      "name": "Bufão Macabro",
      "en": "Grim Jester",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "11",
      "ac": 18,
      "hp": 136,
      "hpFormula": "16d8 + 64",
      "initBonus": 6,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 22,
        "CON": 18,
        "INT": 16,
        "SAB": 16,
        "CAR": 20
      },
      "saves": {
        "DES": 10,
        "CON": 8,
        "CAR": 9
      },
      "skills": {
        "Acrobacia": 10,
        "Atuação": 9,
        "Enganação": 9,
        "Furtividade": 10,
        "Percepção": 7,
        "Prestidigitação": 10
      },
      "resistances": [
        "Frio"
      ],
      "immunities": [
        "Necrótico",
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 17",
      "languages": "Abissal, Celestial, Comum, Gnômico, Telepatia 18 m",
      "habitats": [
        "Urbano",
        "Planar (Sombral)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Risada Derradeira",
          "desc": "Retorna à vida em 1d20 dias a menos que seja destruído de forma que divirta seu deus da morte."
        },
        {
          "name": "Zombam de Moribundos",
          "desc": "Salvaguardas contra morte a até 18 m têm Desvantagem."
        },
        {
          "name": "Resistência à Expulsão",
          "desc": "Vantagem contra efeitos de expulsar mortos-vivos."
        }
      ],
      "actions": [
        {
          "name": "Baralho Coringa (Recarga 6)",
          "save": "CAR CD 17",
          "desc": "Humanoide Médio ou Pequeno a até 18 m faz TR CAR CD 17 ou troca de lugar, aparência e voz com o bufão por 1 hora (ilusão CD 17)."
        },
        {
          "name": "Piada Mortal (Recarga 6)",
          "save": "SAB CD 17",
          "desc": "Criaturas vivas a até 18 m: TR SAB CD 17 ou Caídas e Incapacitadas rindo por 1d4 rodadas; ao fim de cada turno fazem TR CON CD 17 ou caem a 0 PV."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 17 (+9 ataque), sem componentes. À vontade: Boca Encantada, Disfarçar-se, Graxa, Infligir Ferimentos, Passo Nebuloso. 3/dia cada: Contágio, Reflexos. 1/dia cada: Bola de Fogo Adiável, Dedo da Morte, Despistar, Similaridade."
        }
      ],
      "reactions": [
        {
          "name": "Esperança Ridícula (Recarga 4–6)",
          "desc": "Converte uma magia de cura conjurada a até 18 m em dano igual ao valor que curaria."
        }
      ],
      "lore": "Bobo da corte morto-vivo criado por um deus da morte que assassina heróis com piadas necromânticas e inverte magias de cura em dano."
    },
    {
      "id": "tob_buraq",
      "source": "ToB",
      "priority": 4,
      "name": "Buraque",
      "en": "Buraq",
      "size": "Médio",
      "type": "Celestial",
      "tag": "",
      "alignment": "Leal e Bom",
      "cr": "11",
      "ac": 17,
      "hp": 152,
      "hpFormula": "16d8 + 80",
      "initBonus": 4,
      "speed": {
        "walk": 18,
        "fly": 27
      },
      "attrs": {
        "FOR": 15,
        "DES": 18,
        "CON": 20,
        "INT": 18,
        "SAB": 18,
        "CAR": 20
      },
      "saves": {
        "CON": 9,
        "SAB": 8,
        "CAR": 9
      },
      "skills": {
        "História": 8,
        "Religião": 8
      },
      "resistances": [
        "Radiante",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Exaustão"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 14",
      "languages": "Celestial, Comum, Primordial, Telepatia 36 m",
      "habitats": [
        "Deserto",
        "Montanha",
        "Planar (Planos Superiores)"
      ],
      "treasure": "Relíquias",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Armas Angélicas",
          "desc": "Seus ataques são mágicos e causam +4d8 Radiante nos Cascos (já incluído)."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Jornada Noturna",
          "desc": "Enxerga em escuridão natural à noite; 1/mês pode usar Teleporte 1/rodada por 24 h para áreas escuras visíveis e retornar ao ponto inicial como Ação Bônus."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Cascos."
        },
        {
          "name": "Cascos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Concussão",
          "extraDmg": "4d8 Radiante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 11 (2d6 + 4) Concussão mais 18 (4d8) Radiante."
        },
        {
          "name": "Teleporte (1/Dia)",
          "desc": "Teleporta-se com montador e equipamento para local conhecido a até 1,6 km."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 17, sem componentes materiais. À vontade: Aura Sagrada, Compreender Idiomas, Detectar o Bem e o Mal, Passo sem Rastro. 3/dia cada: Celeridade, Passos Largos. 1/dia cada: Caminhar no Vento, Transição Planar."
        }
      ],
      "lore": "Corcel celestial equino alado com rosto humano e anel dourado sagrado que serve apenas a paladinos e heróis de coração puro."
    },
    /* === ENTREGA 11: Tome of Beasts (Parte 2) === */
    {
      "id": "tob_baba_yaga_horseman_bright_day",
      "source": "ToB",
      "priority": 4,
      "name": "Cavaleiro da Baba Yaga (Claro Dia)",
      "en": "Baba Yaga's Horseman (Bright Day)",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "11",
      "ac": 20,
      "hp": 171,
      "hpFormula": "18d8 + 90",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 22,
        "DES": 11,
        "CON": 21,
        "INT": 16,
        "SAB": 18,
        "CAR": 18
      },
      "saves": {
        "DES": 4,
        "SAB": 8
      },
      "skills": {
        "Arcanismo": 7,
        "Atletismo": 10,
        "História": 7,
        "Percepção": 8
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos",
        "Frio",
        "Fogo"
      ],
      "immunities": [
        "Elétrico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado",
        "Exaustão",
        "Paralisado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 18",
      "languages": "Celestial, Comum, Infernal, Telepatia 30 m",
      "habitats": [
        "Floresta",
        "Ártico",
        "Planar (Faéria)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Montaria Inigualável",
          "desc": "Ataques contra sua montaria atingem o cavaleiro; ela herda suas imunidades e não sofre dano quando ele passa em TR de área."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Lança de Montaria ou Espada Longa (pode combinar Golpe Temporal com um deles)."
        },
        {
          "name": "Lança de Montaria",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "1d12+6",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +10, alcance 3 m (Desv. a 1,5 m). Acerto: 12 (1d12 + 6) Perfurante."
        },
        {
          "name": "Espada Longa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "1d8+6",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +10, alcance 1,5 m. Acerto: 10 (1d8 + 6) Cortante."
        },
        {
          "name": "Golpe Temporal (Recarga 5–6)",
          "save": "CON CD 17",
          "desc": "Ao acertar corpo a corpo, alvo faz TR CON CD 17 ou envelhece 3d10 anos por 24 h (Desv. em ataques/testes/TR de FOR, DES e CON; morre se passar da idade máxima; imune 24h após passar)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 16 (+8 ataque), sem componentes materiais. À vontade: Chama Sagrada. 2/dia: Luz do Dia. 3/dia cada: Montaria Fantasmagórica, Transição Planar (pessoal + montaria). 1/dia cada: Celeridade, Escudo Ardente, Lentidão, Porta Dimensional."
        }
      ],
      "bonusActions": [
        {
          "name": "Sacada Rápida",
          "desc": "Alterna entre Lança de Montaria e Espada Longa."
        }
      ],
      "lore": "Um dos três lendários cavaleiros atemporais de Baba Yaga — o Cavaleiro Alvo que governa o período entre o alvorecer e o meio-dia."
    },
    {
      "id": "tob_baba_yaga_horseman_black_night",
      "source": "ToB",
      "priority": 4,
      "name": "Cavaleiro da Baba Yaga (Negra Noite)",
      "en": "Baba Yaga's Horseman (Black Night)",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "11",
      "ac": 20,
      "hp": 171,
      "hpFormula": "18d8 + 90",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 22,
        "DES": 11,
        "CON": 21,
        "INT": 16,
        "SAB": 18,
        "CAR": 18
      },
      "saves": {
        "DES": 4,
        "SAB": 8
      },
      "skills": {
        "Arcanismo": 7,
        "Atletismo": 10,
        "História": 7,
        "Percepção": 8
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Elétrico",
        "Veneno",
        "Frio"
      ],
      "conditionImmunities": [
        "Envenenado",
        "Exaustão",
        "Paralisado"
      ],
      "senses": "Visão na Escuridão Natural e Mágica; Percepção passiva 18",
      "languages": "Celestial, Comum, Infernal, Telepatia 30 m",
      "habitats": [
        "Floresta",
        "Ártico",
        "Planar (Faéria)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Montaria Inigualável",
          "desc": "Ataques contra sua montaria atingem o cavaleiro; ela herda suas imunidades e não sofre dano quando ele passa em TR de área."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Lança de Montaria ou Espada Longa (pode combinar Golpe Temporal com um deles)."
        },
        {
          "name": "Lança de Montaria",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "1d12+6",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +10, alcance 3 m (Desv. a 1,5 m). Acerto: 12 (1d12 + 6) Perfurante."
        },
        {
          "name": "Espada Longa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "1d8+6",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +10, alcance 1,5 m. Acerto: 10 (1d8 + 6) Cortante."
        },
        {
          "name": "Golpe Temporal (Recarga 5–6)",
          "save": "CON CD 17",
          "desc": "Ao acertar corpo a corpo, alvo faz TR CON CD 17 ou envelhece 3d10 anos por 24 h (Desv. em ataques/testes/TR de FOR, DES e CON; morre se passar da idade máxima; imune 24h após passar)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 16 (+8 ataque), sem componentes materiais. À vontade: Raio de Gelo. 2/dia: Escuridão. 3/dia cada: Montaria Fantasmagórica, Transição Planar (pessoal + montaria). 1/dia cada: Celeridade, Escudo Ardente, Lentidão, Porta Dimensional."
        }
      ],
      "bonusActions": [
        {
          "name": "Sacada Rápida",
          "desc": "Alterna entre Lança de Montaria e Espada Longa."
        }
      ],
      "lore": "Um dos três lendários cavaleiros atemporais de Baba Yaga — o Cavaleiro Negro que governa o período entre o pôr do sol e o amanhecer."
    },
    {
      "id": "tob_baba_yaga_horseman_red_sun",
      "source": "ToB",
      "priority": 4,
      "name": "Cavaleiro da Baba Yaga (Rubro Sol)",
      "en": "Baba Yaga's Horseman (Red Sun)",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "11",
      "ac": 20,
      "hp": 171,
      "hpFormula": "18d8 + 90",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 22,
        "DES": 11,
        "CON": 21,
        "INT": 16,
        "SAB": 18,
        "CAR": 18
      },
      "saves": {
        "DES": 4,
        "SAB": 8
      },
      "skills": {
        "Arcanismo": 7,
        "Atletismo": 10,
        "História": 7,
        "Percepção": 8
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Elétrico",
        "Veneno",
        "Fogo"
      ],
      "conditionImmunities": [
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Amedrontado",
        "Cego",
        "Enfeitiçado"
      ],
      "senses": "Percepção passiva 18",
      "languages": "Celestial, Comum, Infernal, Telepatia 30 m",
      "habitats": [
        "Floresta",
        "Ártico",
        "Planar (Faéria)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Montaria Inigualável",
          "desc": "Ataques contra sua montaria atingem o cavaleiro; ela herda suas imunidades e não sofre dano quando ele passa em TR de área."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Lança de Montaria ou Espada Longa (pode combinar Golpe Temporal com um deles)."
        },
        {
          "name": "Lança de Montaria",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "1d12+6",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +10, alcance 3 m (Desv. a 1,5 m). Acerto: 12 (1d12 + 6) Perfurante."
        },
        {
          "name": "Espada Longa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "1d8+6",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +10, alcance 1,5 m. Acerto: 10 (1d8 + 6) Cortante."
        },
        {
          "name": "Golpe Temporal (Recarga 5–6)",
          "save": "CON CD 17",
          "desc": "Ao acertar corpo a corpo, alvo faz TR CON CD 17 ou envelhece 3d10 anos por 24 h (Desv. em ataques/testes/TR de FOR, DES e CON; morre se passar da idade máxima; imune 24h após passar)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 16 (+8 ataque), sem componentes materiais. 2/dia cada: Chama Contínua, Raio Ardente. 3/dia cada: Montaria Fantasmagórica, Transição Planar (pessoal + montaria). 1/dia cada: Celeridade, Escudo Ardente, Lentidão, Porta Dimensional."
        }
      ],
      "bonusActions": [
        {
          "name": "Sacada Rápida",
          "desc": "Alterna entre Lança de Montaria e Espada Longa."
        }
      ],
      "lore": "Um dos três lendários cavaleiros atemporais de Baba Yaga — o Cavaleiro Rubro que governa o período entre o meio-dia e o pôr do sol."
    },
    {
      "id": "tob_berstuc_demon",
      "source": "ToB",
      "priority": 4,
      "name": "Demônio Berstuque",
      "en": "Berstuc Demon",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "11",
      "ac": 18,
      "hp": 157,
      "hpFormula": "15d10 + 75",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "burrow": 6
      },
      "attrs": {
        "FOR": 22,
        "DES": 10,
        "CON": 20,
        "INT": 12,
        "SAB": 14,
        "CAR": 19
      },
      "saves": {
        "FOR": 10,
        "SAB": 6,
        "CAR": 8
      },
      "skills": {
        "Enganação": 8,
        "Furtividade": 4,
        "Natureza": 10,
        "Sobrevivência": 6
      },
      "resistances": [
        "Ácido",
        "Fogo",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Elétrico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 12",
      "languages": "Abissal, Comum, Silvestre, Telepatia 36 m",
      "habitats": [
        "Floresta",
        "Planar (Abismo)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Presença Falsa",
          "desc": "Detectado como Feérico por magias; Bestas e Plantas ficam calmas na sua presença."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Rastro Bagunçado",
          "desc": "Não deixa rastros naturais; quem viaja com ele fica perdido após 1 h (Desvantagem para se orientar por 24 h)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Pancada e um de Absorver."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +10, alcance 1,5 m. Acerto: 14 (2d8 + 5) Concussão e Agarrado (CD 16)."
        },
        {
          "name": "Absorver",
          "desc": "Incorpora alvo Médio ou menor agarrado: Cego, Contido, Cobertura Total, 14 (2d8 + 5) Perfurante + 27 (5d10) Veneno no início de cada turno do berstuque (máx. 1; 20+ dano interno força TR CON CD 17 para expelir)."
        }
      ],
      "lore": "Demônio florestal musgoso de 3,6 metros que finge ser um espírito bondoso da mata para extraviar e absorver viajantes."
    },
    /* === ENTREGA 12: Tome of Beasts (Parte 3) === */
    {
      "id": "tob_koralk",
      "source": "ToB",
      "priority": 4,
      "name": "Coralque (Diabo Ceifador)",
      "en": "Koralk (Harvester Devil)",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "11",
      "ac": 15,
      "hp": 136,
      "hpFormula": "16d10 + 48",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 16,
        "DES": 13,
        "CON": 17,
        "INT": 10,
        "SAB": 11,
        "CAR": 13
      },
      "saves": {
        "CON": 7,
        "SAB": 4,
        "CAR": 5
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
      "senses": "Visão no Escuro 36 m; Percepção passiva 10",
      "languages": "Infernal, Telepatia 36 m",
      "habitats": [
        "Planar (Nove Infernos)"
      ],
      "treasure": "Armamentos",
      "tags": [
        "montaria"
      ],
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
          "name": "Resoluto",
          "desc": "Não pode ser Amedrontado enquanto vir um aliado a até 9 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Ferrão e dois de Foice (e também Mordida se tiver alvo agarrado)."
        },
        {
          "name": "Foice",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d12+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 16 (2d12 + 3) Cortante, ou opta por apenas Agarrar alvo Médio ou menor (CD 13)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "3d10+3",
          "dmgType": "Perfurante",
          "desc": "Contra alvo agarrado: +7, alcance 1,5 m. Acerto: 19 (3d10 + 3) Perfurante."
        },
        {
          "name": "Ferrão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Perfurante",
          "save": "CON CD 15",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 12 (2d8 + 3) Perfurante; TR CON CD 15 ou Envenenado sofrendo 10 (3d6) Veneno no início de cada turno (morte enquanto envenenado explode o corpo gerando um Lêmure; sucesso dá imunidade 24 h)."
        }
      ],
      "lore": "Escorpião diabólico de três caudas e foice forjado por Arbeyach cujo veneno converte mortais e até demônios em lêmures."
    },
    {
      "id": "tob_dullahan",
      "source": "ToB",
      "priority": 4,
      "name": "Dullahan",
      "en": "Dullahan",
      "size": "Grande",
      "type": "Feérico",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "11",
      "ac": 17,
      "hp": 178,
      "hpFormula": "17d10 + 85",
      "initBonus": 4,
      "speed": {
        "walk": 18
      },
      "attrs": {
        "FOR": 19,
        "DES": 18,
        "CON": 20,
        "INT": 13,
        "SAB": 15,
        "CAR": 17
      },
      "skills": {
        "Intimidação": 7,
        "Percepção": 6,
        "Persuasão": 7,
        "Sobrevivência": 6
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Necrótico"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Exaustão"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 16",
      "languages": "Comum, Élfico, Silvestre",
      "habitats": [
        "Floresta",
        "Planície",
        "Planar (Faéria / Sombral)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Olhar Funesto",
          "desc": "Quem iniciar turno a até 9 m vendo os olhos da cabeça decepada faz TR SAB CD 15 ou fica Amedrontado e foge (Contido se sob Perdição Mortal; pode desviar o olhar)."
        },
        {
          "name": "Avanço Incansável",
          "desc": "Ignora terreno difícil e cavalga sobre água e outros líquidos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Chicote Vertebral."
        },
        {
          "name": "Chicote Vertebral",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d10+4",
          "dmgType": "Cortante",
          "extraDmg": "3d10 Necrótico",
          "save": "CON CD 15",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 15 (2d10 + 4) Cortante mais 16 (3d10) Necrótico; TR CON CD 15 ou Caído pela dor."
        },
        {
          "name": "Selar a Perdição",
          "save": "CON CD 15",
          "desc": "Alvo marcado por Perdição Mortal visível a até 12 m: TR CON CD 15 ou cai imediatamente a 0 PV (sucesso dá imunidade por 24 h)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 15 (+7 ataque), sem componentes materiais ou somáticos. À vontade: Arrombar, Danação, Perdição, Toque Necrótico. 3/dia cada: Ver o Invisível, Vitalidade Vazia. 1/dia: Malogro."
        }
      ],
      "bonusActions": [
        {
          "name": "Perdição Mortal (1/Dia)",
          "desc": "Amaldiçoa uma criatura sabendo sempre sua direção no mesmo plano."
        }
      ],
      "reactions": [
        {
          "name": "Olhar Intrometido",
          "desc": "Ao ser atingido corpo a corpo, força o atacante a encarar o Olhar Funesto (com Vantagem se estava desviando o olhar)."
        }
      ],
      "lore": "Cavaleiro feérico sem cabeça das cortes mais obscuras que cavalga sobre a água erguendo o próprio crânio e selando mortes inevitáveis."
    },
    /* === ENTREGA 13: Tome of Beasts (Parte 4) === */
    {
      "id": "tob_eye_golem",
      "source": "ToB",
      "priority": 4,
      "name": "Golem Ocular",
      "en": "Eye Golem",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "11",
      "ac": 20,
      "hp": 157,
      "hpFormula": "15d10 + 75",
      "initBonus": -1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 22,
        "DES": 9,
        "CON": 20,
        "INT": 5,
        "SAB": 11,
        "CAR": 1
      },
      "skills": {
        "Percepção": 8
      },
      "immunities": [
        "Fogo",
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
      "senses": "Visão Verdadeira 36 m; Percepção passiva 18",
      "languages": "Entende o idioma do criador, mas não fala",
      "habitats": [
        "Deserto",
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
          "dmg": "4d8+6",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +10, alcance 1,5 m. Acerto: 24 (4d8 + 6) Concussão."
        },
        {
          "name": "Olhar da Luz Ancestral (Recarga 6)",
          "save": "CON CD 17",
          "desc": "Inimigos visíveis a até 9 m ficam Atordoados até próx. turno e fazem TR CON CD 17 ou ficam permanentemente Cegos."
        },
        {
          "name": "Voz Primal da Perdição (1/Dia)",
          "save": "SAB CD 17",
          "desc": "Criaturas a até 9 m que ouçam: TR SAB CD 17 ou Amedrontadas."
        },
        {
          "name": "Disparo até o Sol (1 min/Dia)",
          "desc": "Emite luz cegante impondo Desvantagem a ataques à distância contra ele."
        }
      ],
      "lore": "Gigante de mármore branco de 3 metros cravejado de olhos reais que dispara rajadas solares capazes de cegar permanentemente."
    },
    /* === ENTREGA 15: Tome of Beasts (Parte 6) === */
    {
      "id": "tob_blood_hag",
      "source": "ToB",
      "priority": 4,
      "name": "Megera do Sangue",
      "en": "Blood Hag",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "11",
      "ac": 16,
      "hp": 178,
      "hpFormula": "21d8 + 84",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 16,
        "CON": 18,
        "INT": 19,
        "SAB": 21,
        "CAR": 17
      },
      "saves": {
        "DES": 7,
        "CON": 8,
        "CAR": 7
      },
      "skills": {
        "Enganação": 7,
        "Furtividade": 7,
        "Intimidação": 7,
        "Percepção": 9
      },
      "conditionImmunities": [
        "Enfeitiçado",
        "Envenenado"
      ],
      "senses": "Hemoconsciência 27 m, Visão no Escuro 18 m; Percepção passiva 19",
      "languages": "Comum, Gigante, Infernal, Silvestre, Trolleano",
      "habitats": [
        "Floresta",
        "Pântano",
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Hemoconsciência",
          "desc": "Detecta sangue de criaturas vivas a até 27 m (localização exata a até 9 m)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garras e um de Cabelo Sanguessuga."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "4d6+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 19 (4d6 + 5) Cortante."
        },
        {
          "name": "Cabelo Sanguessuga",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "3d8+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 3 m. Acerto: 18 (3d8 + 5) Perfurante e Agarrado (CD 15; máx. 2; sofre 13 [2d8+3] Necrótico/turno curando a megera em metade)."
        },
        {
          "name": "Chamado Sanguíneo",
          "save": "CON CD 16",
          "desc": "Alvo vivo a até 9 m: TR CON CD 16 ou sofre efeito à escolha (Engasgo sem falar/conjurar 1 min; Cego 1 min; Surdo 1 min; ou Artérias Rompidas: 2d6 Cortante + 1d6 Necrótico/turno até passar no TR)."
        },
        {
          "name": "Remoção de Rosto",
          "save": "DES CD 17",
          "dmg": "8d6+10",
          "dmgType": "Cortante",
          "desc": "Contra alvo agarrado: TR DES CD 17 ou tem o rosto arrancado (38 [8d6 + 10] Cortante e Atordoado até próx. turno; metade sem atordoar em sucesso)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 15, sem componentes materiais. À vontade: Arrombar, Disfarçar-se, Ilusão Menor, Línguas, Passo Nebuloso, Passo sem Rastro, Proteção contra o Bem e o Mal, Respirar na Água. 3/dia cada: Invisibilidade, Reflexos, Rogar Maldição. 1/dia cada: Modificar Memória, Névoa Mortal."
        }
      ],
      "lore": "Megera de origem vampírica com cabelos de vermes ávidos por sangue que arranca rostos de vítimas como troféus animados."
    },
    {
      "id": "tob_naina",
      "source": "ToB",
      "priority": 4,
      "name": "Naina",
      "en": "Naina",
      "size": "Grande",
      "type": "Dragão",
      "tag": "Metamorfo",
      "alignment": "Leal e Mau",
      "cr": "11",
      "ac": 17,
      "hp": 231,
      "hpFormula": "22d10 + 110",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "fly": 36
      },
      "attrs": {
        "FOR": 20,
        "DES": 16,
        "CON": 21,
        "INT": 15,
        "SAB": 18,
        "CAR": 18
      },
      "saves": {
        "DES": 7,
        "CON": 9,
        "INT": 6,
        "SAB": 8,
        "CAR": 8
      },
      "skills": {
        "Arcanismo": 6,
        "Enganação": 8,
        "Intuição": 8,
        "Percepção": 8,
        "Persuasão": 8,
        "Prestidigitação": 7
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Envenenado",
        "Inconsciente",
        "Paralisado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 18",
      "languages": "Comum, Darakhul, Dracônico, Élfico, Silvestre",
      "habitats": [
        "Floresta",
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Sensibilidade à Magia",
          "desc": "Sob efeito permanente de Detectar Magia."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garras e um de Mordida."
        },
        {
          "name": "Mordida (Draco)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "3d12+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 24 (3d12 + 5) Perfurante."
        },
        {
          "name": "Garras (Draco)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "3d12+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 24 (3d12 + 5) Cortante."
        },
        {
          "name": "Sopro Venenoso (Recarga 5–6, Draco)",
          "save": "CON CD 17",
          "dmg": "4d8",
          "dmgType": "Veneno",
          "desc": "Cone de 6 m à escolha: Veneno (18 [4d8] Veneno + Envenenado sofrendo 2d8/turno), Paralisia (Paralisado 2d4 rodadas) ou Sono (Inconsciente 6 rodadas); repete TR ao fim do turno."
        },
        {
          "name": "Metamorfa",
          "desc": "Alterna entre forma de draco emplumado multicolorido e mulher humana/elfa."
        },
        {
          "name": "Conjuração (9º nível)",
          "desc": "Carisma, CD 16 (+8 ataque). Truques: Imagem Silenciosa, Luzes Dançantes, Mãos Mágicas, Raio de Gelo, Reparar, Resistência. 1º (4): Enfeitiçar Pessoa, Onda Trovejante, Raio de Bruxa. 2º (3): Escuridão, Invisibilidade, Localizar Objeto. 3º (3): Dissipar Magia, Padrão Hipnótico. 4º (3): Porta Dimensional. 5º (1): Dominar Pessoa."
        }
      ],
      "lore": "Draco feérico metamorfo infiltrado entre humanos sob disfarce de idosa sábia ou bela elfa."
    },
    {
      "id": "tob_corpse_mound",
      "source": "ToB",
      "priority": 4,
      "name": "Pilha Cadavérica",
      "en": "Corpse Mound",
      "size": "Enorme",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "11",
      "ac": 16,
      "hp": 207,
      "hpFormula": "18d12 + 90",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 24,
        "DES": 11,
        "CON": 21,
        "INT": 8,
        "SAB": 10,
        "CAR": 8
      },
      "saves": {
        "CON": 9,
        "INT": 3,
        "SAB": 4
      },
      "resistances": [
        "Necrótico"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Planície",
        "Pântano",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Absorver os Mortos / Zumbi Solto",
          "desc": "Cura 10 PV quando criatura Pequena+ morre a 6 m; no início do turno gera 1 Zumbi aliado (máx. 10 ativos)."
        },
        {
          "name": "Aura Nociva",
          "desc": "Terminar turno a 6 m exige TR CON CD 17 ou Envenenado até fim do próx. turno (imune 24h após passar)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques com arma ou usa Envelopar uma vez."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "2d10+7",
          "dmgType": "Concussão",
          "extraDmg": "3d6 Necrótico",
          "desc": "Ataque Corpo a Corpo: +11, alcance 1,5 m. Acerto: 18 (2d10 + 7) Concussão mais 10 (3d6) Necrótico, Agarrado (CD 17) e Contido."
        },
        {
          "name": "Estilhaço de Osso",
          "atkType": "À Distância",
          "atkBonus": 11,
          "range": "9/36 m",
          "dmg": "2d6+7",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Necrótico",
          "desc": "Acerto: 14 (2d6 + 7) Perfurante mais 10 (3d6) Necrótico; teste FOR CD 17 ou Caído e Contido preso ao solo (ação Atletismo CD 17 remove)."
        },
        {
          "name": "Envelopar",
          "desc": "Pancada contra alvo contido puxando-o para dentro (máx. 4 alvos): Cego, Contido, Cobertura Total, 21 (6d6) Necrótico/turno (ação FOR CD 17 escapa; 30+ dano interno exige TR CON CD 17 para não expelir)."
        }
      ],
      "lore": "Montanha móvel de corpos nascida de valas coletivas que absorve mortos para se curar e solta zumbis a cada turno."
    },
    /* === ENTREGA 16: Tome of Beasts (Parte 7 + Apêndice A) === */
    {
      "id": "tob_valkyrie",
      "source": "ToB",
      "priority": 4,
      "name": "Valquíria",
      "en": "Valkyrie",
      "size": "Médio",
      "type": "Celestial",
      "tag": "",
      "alignment": "Neutro",
      "cr": "11",
      "ac": 16,
      "hp": 112,
      "hpFormula": "15d8 + 45",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "fly": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 18,
        "CON": 16,
        "INT": 12,
        "SAB": 19,
        "CAR": 18
      },
      "saves": {
        "FOR": 12,
        "DES": 12,
        "CON": 11,
        "INT": 5,
        "SAB": 8,
        "CAR": 12
      },
      "skills": {
        "Percepção": 8
      },
      "resistances": [
        "Ácido",
        "Elétrico",
        "Frio",
        "Fogo",
        "Trovão"
      ],
      "immunities": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Amedrontado"
      ],
      "senses": "Visão Verdadeira 18 m; Percepção passiva 18",
      "languages": "Anão, Comum, Gigante + Dom em Línguas",
      "habitats": [
        "Ártico",
        "Montanha",
        "Planar (Asgard / Valhalla)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Capa da Perdição / Dom em Línguas",
          "desc": "Iniciar turno a 18 m exige TR CAR CD 16 ou Amedrontado 1d4 rodadas (imune 24h após passar; suprimível); aprende qualquer idioma ouvido por 1 min."
        }
      ],
      "actions": [
        {
          "name": "Espada Longa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Cortante",
          "extraDmg": "2d10 Radiante",
          "desc": "Acerto: 8 (1d8 + 4) ou 9 (1d10 + 4) Cortante + 11 (2d10) Radiante (CA 18 com escudo)."
        },
        {
          "name": "Lança",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 8,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d10 Radiante",
          "desc": "Acerto: 7 (1d6 + 4) ou 8 (1d8 + 4) Perfurante + 11 (2d10) Radiante."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Sabedoria, CD 16 (+8 ataque), sem componentes materiais. À vontade: Acudir os Moribundos, Bênção, Chama Sagrada, Falar com Animais, Invisibilidade, Perdição, Taumaturgia. 5/dia cada: Palavra Curativa, Repouso Tranquilo, Vínculo de Proteção. 3/dia cada: Palavra Curativa em Massa, Revivificar, Sinal de Esperança. 1/dia cada: Comunhão, Missão, Movimentação Livre, Proteção contra Morte."
        }
      ],
      "legendaryActions": [
        {
          "name": "Truque / Ataque",
          "cost": 1,
          "desc": "Conjura magia à vontade ou ataca com Espada Longa/Lança."
        },
        {
          "name": "Colher os Caídos (2 Ações)",
          "cost": 2,
          "desc": "Vincula a alma de um recém-morto a arma ou escudo (+1 por 4 níveis, máx. +3; impede ressurreição salvo Desejo)."
        }
      ],
      "lore": "Guerreira celestial de Odin montada em lobo invernal alado que decide batalhas e colhe as almas dos heróis caídos."
    },
    {
      "id": "tob_voidling",
      "source": "ToB",
      "priority": 4,
      "name": "Vazium",
      "en": "Voidling",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "11",
      "ac": 16,
      "hp": 110,
      "hpFormula": "20d10",
      "initBonus": 6,
      "speed": {
        "walk": 0,
        "fly": 15
      },
      "attrs": {
        "FOR": 15,
        "DES": 22,
        "CON": 10,
        "INT": 14,
        "SAB": 16,
        "CAR": 10
      },
      "saves": {
        "CON": 4,
        "INT": 6,
        "SAB": 7,
        "CAR": 4
      },
      "skills": {
        "Furtividade": 10
      },
      "immunities": [
        "Necrótico"
      ],
      "conditionImmunities": [
        "Caído",
        "Exaustão",
        "Petrificado"
      ],
      "senses": "Visão Verdadeira 18 m; Percepção passiva 13",
      "languages": "Telepatia 18 m",
      "habitats": [
        "Subterrâneo",
        "Planar (Plano Astral)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Alimentados pela Escuridão / Invisibilidade Natural",
          "desc": "Cura 5 PV/turno em escuridão mágica; invisível em escuridão total contra visão normal e no escuro."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias/efeitos mágicos (exceto dano Radiante)."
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
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "1d8+6",
          "dmgType": "Cortante",
          "extraDmg": "2d10 Necrótico",
          "desc": "Acerto: 10 (1d8 + 6) Cortante mais 11 (2d10) Necrótico."
        },
        {
          "name": "Explosão Necrótica (Recarga 5–6)",
          "save": "CON CD 17",
          "dmg": "10d6",
          "dmgType": "Necrótico",
          "desc": "Esfera de 6 m centrada nele: TR CON CD 17 ou 35 (10d6) Necrótico (metade em sucesso)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Sabedoria, CD 15 (+7 ataque), sem componentes materiais. À vontade: Detectar Magia, Escuridão, Medo. 3/dia cada: Raio Místico (3 raios), Tentáculos Negros. 1/dia cada: Força Fantasmagórica, Inverter a Gravidade."
        }
      ],
      "lore": "Orbe de tentáculos de sombra sólida invocado do vácuo interestelar que serve dragões do vazio até trair seu invocador."
    },
    {
      "id": "tob_vesiculosa",
      "source": "ToB",
      "priority": 4,
      "name": "Vesiculosa",
      "en": "Vesiculosa",
      "size": "Imenso",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "11",
      "ac": 15,
      "hp": 203,
      "hpFormula": "14d20 + 56",
      "initBonus": 0,
      "speed": {
        "walk": 0,
        "burrow": 1.5
      },
      "attrs": {
        "FOR": 20,
        "DES": 10,
        "CON": 19,
        "INT": 2,
        "SAB": 14,
        "CAR": 2
      },
      "skills": {
        "Percepção": 6
      },
      "resistances": [
        "Concussão",
        "Fogo",
        "Perfurante"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Caído",
        "Cego",
        "Enfeitiçado",
        "Surdo"
      ],
      "senses": "Sentido Sísmico 18 m; Percepção passiva 16",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Subterrâneo"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Aparência Falsa / Fúria de Gavinhas",
          "desc": "Imóvel parece poça d'água; comanda 4 fúrias de gavinhas (25 PV cada, desl. 9 m, Vuln. Fogo; cada destruída reduz 1 Aprisionar)."
        },
        {
          "name": "Água Adocicada / Verdejante",
          "desc": "Fragrância a 18 m exige TR SAB CD 16 ou compulsão de beber (recupera 1d4 PV e 1 exaustão, mas TR CON CD 15 ou Inconsciente 1 min [1 h se falhar por 5+]); gera 3d6 frutos tipo Bom Fruto."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Aprisionar 4x (1 por fúria de gavinhas viva), Enrolar e Engolfar."
        },
        {
          "name": "Aprisionar",
          "save": "DES CD 17",
          "dmg": "4d4",
          "dmgType": "Perfurante",
          "desc": "Grande ou menor a 1,5 m de uma fúria de gavinhas: TR DES CD 17 ou 10 (4d4) Perfurante, Agarrado (CD 15) e Contido com Desv. em FOR (metade sem agarrar em sucesso)."
        },
        {
          "name": "Enrolar",
          "desc": "Cada fúria de gavinhas (alcance máx. 30 m) puxa alvo agarrado 6 m em direção ao corpo principal."
        },
        {
          "name": "Engolfar",
          "desc": "Engolfa Contidos/Inconscientes a 1,5 m (até 2 Grandes, 4 Médios ou 8 Pequenos): Contidos, Cobertura Total, 21 (6d6) Ácido/turno (ação FOR CD 15 escapa)."
        }
      ],
      "lore": "Planta carnívora oásis subterrânea cujo coração vale 1.000 PO e que atrai presas com água soporífera e frutos nutritivos."
    },
    {
      "id": "tob_ychen_bannog",
      "source": "ToB",
      "priority": 4,
      "name": "Ychen Bannog",
      "en": "Ychen Bannog",
      "size": "Imenso",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "11",
      "ac": 17,
      "hp": 231,
      "hpFormula": "14d20 + 84",
      "initBonus": 0,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 28,
        "DES": 10,
        "CON": 23,
        "INT": 3,
        "SAB": 12,
        "CAR": 10
      },
      "resistances": [
        "Concussão"
      ],
      "conditionImmunities": [
        "Exaustão"
      ],
      "senses": "Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Planície",
        "Colina",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Atropelamento / Criatura Pacífica",
          "desc": "Usando Correr atravessa Grandes ou menores fazendo Pisão como Ação Bônus; foge de combates salvo conduzido com Lidar com Animais CD 16."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Chifres e um de Pisão."
        },
        {
          "name": "Chifres",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "3 m",
          "dmg": "4d8+9",
          "dmgType": "Perfurante",
          "desc": "Acerto: 27 (4d8 + 9) Perfurante (crítico rola 3x os dados de dano)."
        },
        {
          "name": "Pisão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "3 m",
          "dmg": "4d10+9",
          "dmgType": "Concussão",
          "save": "FOR CD 21",
          "desc": "Acerto: 31 (4d10 + 9) Concussão; TR FOR CD 21 ou Caído."
        },
        {
          "name": "Berro Destruidor (Recarga 5–6)",
          "save": "CON CD 18",
          "dmg": "5d10",
          "dmgType": "Trovão",
          "desc": "Cone de 18 m (ouvido a 16 km): estruturas sofrem 55 (10d10) Trovão; criaturas fazem TR CON CD 18 ou 27 (5d10) Trovão e Surdas 1 h (metade sem surdez em sucesso)."
        }
      ],
      "lore": "Boi colossal pacífico de 12 metros de cernelha capaz de puxar 670 toneladas e estilhaçar muralhas com seu mugido."
    },
    /* === ENTREGA 17: Tome of Beasts 2 (Parte 1) === */
    {
      "id": "tob2_black_crier",
      "source": "ToB2",
      "priority": 5,
      "name": "Arauto Negro",
      "en": "Black Crier",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro",
      "cr": "11",
      "ac": 16,
      "hp": 150,
      "hpFormula": "20d8 + 60",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "fly": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 19,
        "CON": 16,
        "INT": 11,
        "SAB": 20,
        "CAR": 12
      },
      "saves": {
        "DES": 8,
        "INT": 4,
        "SAB": 9
      },
      "skills": {
        "História": 4,
        "Percepção": 9,
        "Atuação": 9,
        "Religião": 4
      },
      "resistances": [
        "Necrótico",
        "Psíquico",
        "Concussão/Perfurante/Cortante não mágicos"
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 19",
      "languages": "Entende todos os idiomas, mas não fala",
      "habitats": [
        "Urbano",
        "Planície"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Vinculado à Calamidade / Rejuvenescimento",
          "desc": "Ressurge em 1d6 dias dentro da região da catástrofe até que ela ocorra (morre permanentemente se ficar >24 h fora ou após o desastre)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Badalar do Sino e faz dois ataques de Sino."
        },
        {
          "name": "Sino",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Concussão",
          "extraDmg": "4d6 Necrótico",
          "desc": "Acerto: 8 (1d8 + 4) Concussão mais 14 (4d6) Necrótico."
        },
        {
          "name": "Badalar do Sino",
          "save": "SAB CD 17",
          "dmg": "4d6",
          "dmgType": "Necrótico",
          "desc": "Alvo a 18 m: TR SAB CD 17 ou 14 (4d6) Necrótico e Amedrontado até fim do próx. turno (falha por 5+ dá +1 exaustão; metade sem medo em sucesso)."
        },
        {
          "name": "Lamento do Arauto (1/Dia)",
          "save": "CAR CD 16",
          "dmg": "6d6",
          "dmgType": "Psíquico",
          "desc": "Cone de 9 m: TR CAR CD 16 ou cai a 0 PV (sucesso: 21 [6d6] Psíquico e Amedrontado 1 min)."
        }
      ],
      "lore": "Pregoeiro esquelético mudo de sino prateado que aparece dias ou meses antes de grandes catástrofes anunciando o desastre iminente."
    },
    {
      "id": "tob2_broodmother_of_leng",
      "source": "ToB2",
      "priority": 5,
      "name": "Mãe-Progenitora de Leng",
      "en": "Broodmother of Leng",
      "size": "Enorme",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "11",
      "ac": 17,
      "hp": 161,
      "hpFormula": "17d12 + 51",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "climb": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 17,
        "INT": 16,
        "SAB": 10,
        "CAR": 10
      },
      "saves": {
        "DES": 6,
        "CON": 9,
        "INT": 7
      },
      "skills": {
        "Intimidação": 4,
        "Percepção": 4,
        "Furtividade": 6
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Envenenado",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 72 m; Percepção passiva 14",
      "languages": "Comum, Dialeto do Vazio",
      "habitats": [
        "Subterrâneo",
        "Planar (Plano Astral)"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Líder da Ninhada / Entendimento Sobrenatural",
          "desc": "Aranhas de Leng e enxames têm Vantagem a 9 m contra quem a feriu; lê e usa qualquer pergaminho."
        },
        {
          "name": "Sangue Venenoso",
          "desc": "Acertá-la corpo a corpo a 1,5 m causa 7 (2d6) Veneno e TR DES CD 15 ou Envenenado até fim do próx. turno."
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
          "reach": "3 m",
          "dmg": "3d8+4",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Veneno",
          "desc": "Acerto: 20 (3d8 + 4) Cortante mais 9 (2d8) Veneno."
        },
        {
          "name": "Cuspir Veneno",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "18 m",
          "dmg": "4d8+2",
          "dmgType": "Veneno",
          "save": "CON CD 15",
          "desc": "Acerto: 20 (4d8 + 2) Veneno; TR CON CD 15 ou Envenenado e Cego até fim do próx. turno."
        },
        {
          "name": "Convocar Ninhada (1/Dia)",
          "desc": "Invoca 2d4 Enxames de Aranhas ou 3d6 Aranhas-Lobo Gigantes (chegam em 1d4 rodadas, duram 1 h)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Inteligência, CD 15 (+7 ataque), sem componentes materiais. À vontade: Enfeitiçar Pessoa, Toque Necrótico, Compreender Idiomas, Detectar Magia. 3/dia cada: Imobilizar Pessoa, Sugestão, Onda Trovejante. 1/dia cada: Sonho, Lendas e Histórias, Despistar, Vidência."
        }
      ],
      "reactions": [
        {
          "name": "Proteger o Futuro",
          "desc": "Redireciona um ataque contra si para uma Aranha de Leng a até 1,5 m."
        }
      ],
      "lore": "Aranha púrpura colossal coberta de ouro, joias e filhotes que comanda legiões de aranhas de Leng em cavernas repletas de tesouros."
    },
    /* === ENTREGA 18: Tome of Beasts 2 (Parte 2) === */
    {
      "id": "tob2_young_imperial_dragon",
      "source": "ToB2",
      "priority": 5,
      "name": "Dragão Imperial Jovem",
      "en": "Young Imperial Dragon",
      "size": "Grande",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro",
      "cr": "11",
      "ac": 18,
      "hp": 210,
      "hpFormula": "20d10 + 100",
      "initBonus": 1,
      "speed": {
        "walk": 12,
        "fly": 24,
        "swim": 12
      },
      "attrs": {
        "FOR": 23,
        "DES": 12,
        "CON": 21,
        "INT": 16,
        "SAB": 14,
        "CAR": 16
      },
      "saves": {
        "DES": 5,
        "CON": 9,
        "SAB": 6,
        "CAR": 7
      },
      "skills": {
        "Intuição": 6,
        "Percepção": 10,
        "Furtividade": 5
      },
      "immunities": [
        "Elétrico",
        "Trovão"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 36 m; Percepção passiva 20",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Costa",
        "Subaquático",
        "Montanha"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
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
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "2d10+6",
          "dmgType": "Perfurante",
          "desc": "Acerto: 17 (2d10 + 6) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "2d6+6",
          "dmgType": "Cortante",
          "desc": "Acerto: 13 (2d6 + 6) Cortante."
        },
        {
          "name": "Sopro Elétrico (Recarga 5–6)",
          "save": "DES CD 17",
          "dmg": "8d10",
          "dmgType": "Elétrico",
          "desc": "Linha de 18 m × 1,5 m: TR DES CD 17 ou 44 (8d10) Elétrico (metade em sucesso)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 15, sem componentes materiais. 3/dia: Névoa Obscurecente. 1/dia cada: Controlar Água, Lufada de Vento, Nuvem Fétida."
        }
      ],
      "lore": "Jovem dragão imperial de escamas douradas e ágeis que patrulha grandes rios e templos submersos."
    },
    /* === ENTREGA 19: Tome of Beasts 2 (Parte 3) === */
    {
      "id": "tob2_crater_drake",
      "source": "ToB2",
      "priority": 5,
      "name": "Draco de Cratera",
      "en": "Crater Drake",
      "size": "Pequeno",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "11",
      "ac": 17,
      "hp": 187,
      "hpFormula": "25d6 + 100",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "fly": 21
      },
      "attrs": {
        "FOR": 20,
        "DES": 10,
        "CON": 19,
        "INT": 10,
        "SAB": 17,
        "CAR": 10
      },
      "saves": {
        "CON": 8
      },
      "skills": {
        "Percepção": 7,
        "Sobrevivência": 7
      },
      "resistances": [
        "Ácido",
        "Energia"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Paralisado",
        "Envenenado",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 17",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Deserto",
        "Colina"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Anatomia Bizarra / Emissão Mágica",
          "desc": "Críticos contra ele viram acertos normais; iniciar turno a 1,5 m exige TR CON CD 16 ou 5 (1d10) Veneno e Envenenado até próx. turno."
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
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "3d8+5",
          "dmgType": "Perfurante",
          "extraDmg": "5d6 Veneno",
          "desc": "Acerto: 18 (3d8 + 5) Perfurante mais 17 (5d6) Veneno."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "3d6+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 15 (3d6 + 5) Cortante."
        },
        {
          "name": "Sopro Deformador (Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "10d6",
          "dmgType": "Veneno",
          "desc": "Linha de 18 m × 1,5 m: TR DES CD 16 ou 35 (10d6) Veneno (falha por 5+ cria tumores dando Desv. em ataques/testes de FOR e DES até Restauração Maior; metade em sucesso)."
        }
      ],
      "lore": "Pequeno draco mutante de terras devastadas por magia hostil que guarda tesouros no estômago e sofre mutações (1d6: Varredura de Cauda, Imunidade Ácido, +2 CA, Mordida Ácida, Escavar 9 m sem voo ou Fortitude Sobrevivente)."
    },
    {
      "id": "tob2_mountain_dryad",
      "source": "ToB2",
      "priority": 5,
      "name": "Dríade da Montanha",
      "en": "Mountain Dryad",
      "size": "Enorme",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro",
      "cr": "11",
      "ac": 17,
      "hp": 172,
      "hpFormula": "15d12 + 75",
      "initBonus": 1,
      "speed": {
        "walk": 12,
        "burrow": 9
      },
      "attrs": {
        "FOR": 29,
        "DES": 12,
        "CON": 20,
        "INT": 14,
        "SAB": 18,
        "CAR": 18
      },
      "saves": {
        "CON": 9,
        "CAR": 8
      },
      "skills": {
        "Atletismo": 13,
        "Intimidação": 8,
        "Percepção": 8,
        "Furtividade": 5
      },
      "resistances": [
        "Elétrico"
      ],
      "immunities": [
        "Frio",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 18 m; Percepção passiva 18",
      "languages": "Silvestre, Terran",
      "habitats": [
        "Montanha"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Deslizar na Terra / Monstro de Cerco / Aspecto da Montanha",
          "desc": "Escava terra/rocha natural sem perturbar; dobro de dano a estruturas; ao amanhecer escolhe resistência física (Conc./Perf./Cort.), Vantagem em Percepção ou Deslizamento (Ação Bônus 1/dia: terreno difícil em 9 m)."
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
          "atkBonus": 13,
          "reach": "3 m",
          "dmg": "4d8+9",
          "dmgType": "Concussão",
          "desc": "Acerto: 27 (4d8 + 9) Concussão."
        },
        {
          "name": "Pedregulho",
          "atkType": "À Distância",
          "atkBonus": 13,
          "range": "18/72 m",
          "dmg": "4d10+9",
          "dmgType": "Concussão",
          "desc": "Acerto: 31 (4d10 + 9) Concussão."
        },
        {
          "name": "Assombro da Montanha (1/Dia)",
          "save": "CAR CD 16",
          "desc": "Aura de 9 m por 1 min: iniciar turno exige TR CAR CD 16 ou Enfeitiçado e Incapacitado, escalando 6 m sobre ela e se jogando do alto."
        }
      ],
      "lore": "Feérica colossal esculpida em rocha e cristais frequentemente confundida com gigante que detesta anões, kobolds e mineradores."
    },
    /* === ENTREGA 20: Tome of Beasts 2 (Parte 4) === */
    {
      "id": "tob2_herald_of_slaughter",
      "source": "ToB2",
      "priority": 5,
      "name": "Arauto da Carnificina",
      "en": "Herald of Slaughter",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Metamorfo",
      "alignment": "Caótico e Mau",
      "cr": "11",
      "ac": 15,
      "hp": 133,
      "hpFormula": "14d10 + 56",
      "initBonus": 0,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 10,
        "CON": 19,
        "INT": 12,
        "SAB": 12,
        "CAR": 18
      },
      "saves": {
        "FOR": 8,
        "DES": 4,
        "SAB": 5,
        "CAR": 8
      },
      "skills": {
        "Atletismo": 8,
        "Enganação": 8,
        "Percepção": 5,
        "Persuasão": 8
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Elétrico",
        "Cortante"
      ],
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
      "senses": "Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Abissal, Comum, Infernal",
      "habitats": [
        "Urbano",
        "Planar (Abismo)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Aura Corruptora",
          "desc": "Acalmar Emoções falha a 18 m; iniciar turno a 9 m exige TR SAB CD 16 ou ataca o ser mais próximo salvo o arauto (pode ligar/desligar no início do turno)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Chifrada e dois Cutelos, ou usa Acender Ódio duas vezes (acertar 2x no mesmo alvo exige TR CAR CD 16 ou Reação movendo e atacando alvo aleatório)."
        },
        {
          "name": "Acender Ódio",
          "atkType": "Mágico à Distância",
          "atkBonus": 8,
          "range": "36 m",
          "dmg": "4d8",
          "dmgType": "Fogo",
          "save": "CON CD 16",
          "desc": "Acerto: 18 (4d8) Fogo; TR CON CD 16 ou Cego até fim do próx. turno."
        },
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d10+4",
          "dmgType": "Perfurante",
          "save": "FOR CD 16",
          "desc": "Acerto: 15 (2d10 + 4) Perfurante; TR FOR CD 16 ou Caído."
        },
        {
          "name": "Cutelo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d10+4",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Necrótico",
          "desc": "Acerto: 15 (2d10 + 4) Cortante mais 9 (2d8) Necrótico (mágico)."
        },
        {
          "name": "Metamorfo",
          "desc": "Polimorfa-se em humanoide Pequeno ou Médio já visto."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 16, sem componentes materiais. À vontade: Detectar Pensamentos. 3/dia cada: Enfeitiçar Pessoa, Medo, Sugestão. 1/dia cada: Modificar Memória, Similaridade."
        }
      ],
      "lore": "Instigador demoníaco disfarçado de artesão respeitado que incita massacres e revoltas com sua aura de hostilidade cega."
    },
    {
      "id": "tob2_herald_of_the_void",
      "source": "ToB2",
      "priority": 5,
      "name": "Arauto do Vazio",
      "en": "Herald of the Void",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "11",
      "ac": 17,
      "hp": 123,
      "hpFormula": "13d8 + 65",
      "initBonus": 5,
      "speed": {
        "walk": 9,
        "fly": 15
      },
      "attrs": {
        "FOR": 12,
        "DES": 20,
        "CON": 20,
        "INT": 12,
        "SAB": 15,
        "CAR": 19
      },
      "saves": {
        "DES": 9,
        "CON": 9
      },
      "skills": {
        "Furtividade": 9,
        "Percepção": 10
      },
      "resistances": [
        "Fogo",
        "Elétrico",
        "Veneno"
      ],
      "immunities": [
        "Frio",
        "Necrótico",
        "Radiante"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Amedrontado",
        "Caído",
        "Atordoado",
        "Inconsciente"
      ],
      "senses": "Visão Verdadeira 18 m; Percepção passiva 20",
      "languages": "Abissal, Comum, Dialeto do Vazio",
      "habitats": [
        "Planar (Plano Astral)",
        "Deserto",
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Forma Aniquiladora / Zero-Dimensional",
          "desc": "Qualquer objeto que o toque/acerte vaporiza (portador faz TR DES CD 15, Vant. se mágico); passa por qualquer espaço sem se espremer."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garra do Vazio ou dois de Raio do Vazio."
        },
        {
          "name": "Garra do Vazio",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "3d8+5",
          "dmgType": "Frio",
          "extraDmg": "1d8 Energia",
          "desc": "Acerto: 18 (3d8 + 5) Frio mais 4 (1d8) Energia."
        },
        {
          "name": "Raio do Vazio",
          "atkType": "Mágico à Distância",
          "atkBonus": 8,
          "range": "36 m",
          "dmg": "2d8",
          "dmgType": "Frio",
          "extraDmg": "2d8 Energia",
          "desc": "Acerto: 9 (2d8) Frio mais 9 (2d8) Energia."
        },
        {
          "name": "A Canção Final (Recarga 5–6)",
          "save": "SAB CD 17",
          "dmg": "6d8",
          "dmgType": "Psíquico",
          "desc": "Cone de 9 m (ignora quem entende Dialeto do Vazio): TR SAB CD 17 ou 27 (6d8) Psíquico (metade em sucesso)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Mover",
          "cost": 1,
          "desc": "Voa metade do deslocamento sem provocar ataques de oportunidade."
        },
        {
          "name": "Garra do Vazio / Desincorporar (2 Ações)",
          "cost": 2,
          "desc": "Faz uma Garra do Vazio ou até 2 alvos a 9 m fazem TR CON CD 17 ou ficam intangíveis, Incapacitados e largam tudo até fim do próx. turno."
        },
        {
          "name": "Cântico da Ruína (3 Ações)",
          "cost": 3,
          "desc": "Aliados que entendem Dialeto do Vazio a 9 m ganham 10 PV temporários."
        }
      ],
      "lore": "Mensageiro do fim do mundo que dobra o espaço zero-dimensionalmente e vaporiza armas e objetos que o tocam."
    },
    /* === ENTREGA 23: Tome of Beasts 2 (Parte 7 + Apêndice) === */
    {
      "id": "tob2_xing_tian",
      "source": "ToB2",
      "priority": 5,
      "name": "Xing Tian",
      "en": "Xing Tian",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "",
      "alignment": "Neutro",
      "cr": "11",
      "ac": 16,
      "hp": 168,
      "hpFormula": "16d12 + 64",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 23,
        "DES": 12,
        "CON": 18,
        "INT": 10,
        "SAB": 15,
        "CAR": 14
      },
      "saves": {
        "CON": 8,
        "SAB": 6
      },
      "skills": {
        "Intimidação": 6,
        "Percepção": 6
      },
      "conditionImmunities": [
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Comum, Gigante",
      "habitats": [
        "Floresta",
        "Colina"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Indomável / Pés Firmes",
          "desc": "Paralisado, Contido e Atordoado terminam automaticamente no fim do seu próx. turno; Vantagem contra ficar Caído."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um Golpe de Escudo e dois Machados de Batalha (acertar ambos no mesmo alvo exige TR DES CD 16 ou +11 [2d10] Perfurante da mordida abdominal)."
        },
        {
          "name": "Machado de Batalha",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "3d8+6",
          "dmgType": "Cortante",
          "desc": "Acerto: 19 (3d8 + 6) ou 22 (3d10 + 6) Cortante."
        },
        {
          "name": "Golpe de Escudo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "3d6+6",
          "dmgType": "Concussão",
          "save": "FOR CD 16",
          "desc": "Acerto: 16 (3d6 + 6) Concussão; TR FOR CD 16 ou Caído."
        },
        {
          "name": "Dança do Inflexível",
          "desc": "Cura 10 PV e (mantendo com Ação Bônus/turno) regenera 10 PV/turno impondo Desvantagem a ataques corpo a corpo contra si."
        }
      ],
      "lore": "Gigante sem cabeça descendente de um deus decapitado que possui olhos no peito, boca na barriga e determinação inquebrável."
    },
    /* === ENTREGA 24: Tome of Beasts 3 (Parte 1) === */
    {
      "id": "tob3_black_shuck",
      "source": "ToB3",
      "priority": 6,
      "name": "Cão Negro Shuck",
      "en": "Black Shuck",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "11",
      "ac": 17,
      "hp": 157,
      "hpFormula": "15d10 + 75",
      "initBonus": 3,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 19,
        "DES": 16,
        "CON": 21,
        "INT": 14,
        "SAB": 17,
        "CAR": 15
      },
      "saves": {
        "FOR": 8,
        "DES": 7,
        "CON": 9,
        "SAB": 7
      },
      "skills": {
        "Atletismo": 8,
        "Furtividade": 11,
        "Sobrevivência": 7
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Elétrico"
      ],
      "immunities": [
        "Necrótico",
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 27 m, Visão Verdadeira 18 m; Percepção passiva 13",
      "languages": "Entende Abissal e Comum, mas não fala",
      "habitats": [
        "Floresta",
        "Planície",
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Audição e Olfato Aguçados",
          "desc": "Vantagem em testes de Percepção que dependam da audição ou olfato."
        },
        {
          "name": "Frenesi de Sangue / Caminhar na Água",
          "desc": "Vantagem contra feridos; anda sobre água como chão sólido."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Mordidas (≥2 acertos em Médio/menor: TR FOR CD 17 ou +7 [2d6] Cortante, arremessado 4,5 m e Caído) e usa Maldição da Tumba ou Uivo Aterrorizante."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Necrótico",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante mais 10 (3d6) Necrótico."
        },
        {
          "name": "Maldição da Tumba",
          "save": "SAB CD 17",
          "desc": "Alvo a 9 m: TR SAB CD 17 ou Desvantagem nos próximos 2 testes de resistência contra a morte em 7 dias."
        },
        {
          "name": "Uivo Aterrorizante (Recarga 5–6)",
          "save": "SAB CD 17",
          "desc": "Raio 18 m que ouça: TR SAB CD 17 ou Amedrontado 1 turno (concentrados fazem TR CON CD 17 ou perdem concentração)."
        }
      ],
      "bonusActions": [
        {
          "name": "Espreitador da Névoa",
          "desc": "Em meia-luz, névoa ou bruma, realiza Esconder-se."
        }
      ],
      "lore": "Lobo demoníaco peludo do tamanho de um cavalo com um único olho incandescente que anda sobre a água na neblina para assolar estradas rurais."
    },
    {
      "id": "tob3_pelagic_deva",
      "source": "ToB3",
      "priority": 6,
      "name": "Deva Pelágico",
      "en": "Pelagic Deva",
      "size": "Médio",
      "type": "Celestial",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "11",
      "ac": 17,
      "hp": 142,
      "hpFormula": "15d8 + 75",
      "initBonus": 4,
      "speed": {
        "walk": 6,
        "swim": 27
      },
      "attrs": {
        "FOR": 19,
        "DES": 18,
        "CON": 20,
        "INT": 17,
        "SAB": 20,
        "CAR": 22
      },
      "saves": {
        "FOR": 8,
        "SAB": 9,
        "CAR": 10
      },
      "skills": {
        "Natureza": 7,
        "Percepção": 9
      },
      "resistances": [
        "Frio",
        "Radiante",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 19",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Subaquático",
        "Costa"
      ],
      "treasure": "Relíquias",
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
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Armadura de Coral Vivo",
          "desc": "Dano não destrutivo à armadura repara-se totalmente em 1 min."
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
          "atkBonus": 8,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "4d8 Radiante",
          "desc": "Acerto: 7 (1d6 + 4) Perfurante mais 18 (4d8) Radiante (retorna à mão no próx. turno se arremessado)."
        },
        {
          "name": "Toque Transformador (5/Dia)",
          "desc": "Metamorfoseia aliado voluntário em Polvo Gigante, Tubarão Caçador ou Plesiossauro por 8 h."
        }
      ],
      "bonusActions": [
        {
          "name": "Aura Anóxica (1/Dia)",
          "save": "CON CD 17",
          "desc": "Remove oxigênio da água em 6 m por 1 min: seres não poupados que precisem de oxigênio fazem TR CON CD 17 ou começam a sufocar."
        }
      ],
      "lore": "Anjo marinho de armadura de coral vivo que protege marinheiros e comunidades subaquáticas contra aboletes, krakens e tartarugas-dragão."
    },
    /* === ENTREGA 25: Tome of Beasts 3 (Parte 2) === */
    {
      "id": "tob3_leech_demon",
      "source": "ToB3",
      "priority": 6,
      "name": "Demônio Sanguessuga",
      "en": "Leech Demon",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "11",
      "ac": 17,
      "hp": 147,
      "hpFormula": "14d10 + 70",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "swim": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 16,
        "CON": 21,
        "INT": 11,
        "SAB": 12,
        "CAR": 7
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Elétrico",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Ácido",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado",
        "Caído"
      ],
      "senses": "Visão no Escuro 27 m; Percepção passiva 11",
      "languages": "Abissal, Telepatia 36 m",
      "habitats": [
        "Pântano",
        "Planar (Abismo)"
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
          "name": "Sentido de Sangue",
          "desc": "Localiza pelo faro criaturas vivas em 9 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e duas Mordidas Tentaculares, ou duas Mordidas."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "3d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Necrótico",
          "desc": "Acerto: 14 (3d6 + 4) Perfurante mais 9 (2d8) Necrótico."
        },
        {
          "name": "Mordida Tentacular",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "1d8 Necrótico",
          "desc": "Acerto: 11 (2d6 + 4) Perfurante + 4 (1d8) Necrótico e gruda (2 tentáculos; Contido, perde 11 [2d6 + 4] PV/turno dando PV temp. acumulativos até 73 ao demônio; ação FOR CD 17 solta)."
        },
        {
          "name": "Soltar Enxame (Recarga 5–6)",
          "desc": "Gera 1 Enxame de Sanguessugas aliado por 1 min (pode devorá-lo com ação para ganhar PV temp. = PV atuais do enxame)."
        }
      ],
      "lore": "Demônio serpentino de pântanos coberto por centenas de sanguessugas convocado por vingativos desesperados ao preço de seus entes queridos."
    },
    {
      "id": "tob3_clockwork_tactician",
      "source": "ToB3",
      "priority": 6,
      "name": "Estrategista Mecânico",
      "en": "Clockwork Tactician",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "11",
      "ac": 16,
      "hp": 150,
      "hpFormula": "20d8 + 60",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 14,
        "CON": 17,
        "INT": 20,
        "SAB": 15,
        "CAR": 11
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
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 16",
      "languages": "Comum + até 2 idiomas do criador",
      "habitats": [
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
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz quatro ataques de Multi-Arma."
        },
        {
          "name": "Multi-Arma",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 14 (2d8 + 5) Concussão, Perfurante ou Cortante (escolha a cada golpe)."
        },
        {
          "name": "Besta Pesada",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "30/120 m",
          "dmg": "1d10+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 7 (1d10 + 2) Perfurante."
        }
      ],
      "bonusActions": [
        {
          "name": "Ordens de Batalha / Pressionar Ataque",
          "desc": "Até 3 aliados a 18 m ganham Vantagem no próx. ataque/teste; ou após 2 acertos ou crítico no mesmo alvo faz +1 Multi-Arma."
        }
      ],
      "reactions": [
        {
          "name": "Estudo Rápido",
          "desc": "Ao ser atingido, INT CD 13 para ganhar contra o atacante: Vant. corpo a corpo, Desv. dele contra o estrategista, ou resistência ao tipo de dano."
        }
      ],
      "lore": "Tenente prateado gênio de tática militar que coordena tropas com precisão, aceita rendições honradas e se adapta aos inimigos em combate."
    },
    {
      "id": "tob3_thundercall_hadrosaur",
      "source": "ToB3",
      "priority": 6,
      "name": "Hadrossauro Chamador do Trovão",
      "en": "Thundercall Hadrosaur",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "11",
      "ac": 16,
      "hp": 168,
      "hpFormula": "16d12 + 64",
      "initBonus": -1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 24,
        "DES": 9,
        "CON": 18,
        "INT": 4,
        "SAB": 13,
        "CAR": 7
      },
      "saves": {
        "DES": 3,
        "CON": 8,
        "SAB": 5
      },
      "skills": {
        "Percepção": 5
      },
      "resistances": [
        "Trovão"
      ],
      "conditionImmunities": [
        "Surdo"
      ],
      "senses": "Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Monstro de Cerco",
          "desc": "Dobro de dano a objetos e estruturas."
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
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "3d10+7",
          "dmgType": "Concussão",
          "save": "FOR CD 16",
          "desc": "Acerto: 23 (3d10 + 7) Concussão; TR FOR CD 16 ou Caído."
        },
        {
          "name": "Mugido Trovejante (Recarga 5–6)",
          "save": "CON CD 16",
          "dmg": "7d10",
          "dmgType": "Trovão",
          "desc": "Cone de 36 m: TR CON CD 16 ou 38 (7d10) Trovão e Caído (metade sem cair; dobro de dano a estruturas)."
        }
      ],
      "reactions": [
        {
          "name": "Escudo Sônico",
          "desc": "Fora de silêncio mágico, soma +4 na CA contra um ataque à distância visível."
        }
      ],
      "lore": "Hadrossauro bio-encantado como arma de cerco viva cujo mugido sônico estilhaça muralhas de castelos."
    },
    /* === ENTREGA 26: Tome of Beasts 3 (Parte 3) === */
    {
      "id": "tob3_riptide_drake",
      "source": "ToB3",
      "priority": 6,
      "name": "Draco da Ressaca",
      "en": "Riptide Drake",
      "size": "Grande",
      "type": "Dragão",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "11",
      "ac": 17,
      "hp": 231,
      "hpFormula": "22d10 + 110",
      "initBonus": -1,
      "speed": {
        "walk": 6,
        "swim": 18
      },
      "attrs": {
        "FOR": 22,
        "DES": 9,
        "CON": 20,
        "INT": 11,
        "SAB": 16,
        "CAR": 10
      },
      "saves": {
        "DES": 3
      },
      "skills": {
        "Atletismo": 10,
        "Percepção": 7,
        "Sobrevivência": 7
      },
      "resistances": [
        "Frio"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Paralisado",
        "Envenenado",
        "Inconsciente"
      ],
      "senses": "Percepção às Cegas 36 m, Visão no Escuro 18 m; Percepção passiva 17",
      "languages": "Aquan, Dracônico",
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
          "name": "Ecolocalização / Camuflagem Subaquática",
          "desc": "Percepção às Cegas só submerso e sem Surdez; Vantagem em Furtividade na água."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Pulsos Sônicos, ou uma Mordida e duas Pancadas."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "4d8+6",
          "dmgType": "Perfurante",
          "desc": "Acerto: 24 (4d8 + 6) Perfurante."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "4d6+6",
          "dmgType": "Concussão",
          "desc": "Acerto: 20 (4d6 + 6) Concussão."
        },
        {
          "name": "Pulso Sônico (Submerso)",
          "atkType": "Mágico à Distância",
          "atkBonus": 7,
          "range": "18 m",
          "dmg": "4d8+3",
          "dmgType": "Trovão",
          "desc": "Acerto: 21 (4d8 + 3) Trovão."
        },
        {
          "name": "Jato Desorientador (Recarga 5–6)",
          "save": "DES CD 17",
          "dmg": "7d10",
          "dmgType": "Concussão",
          "desc": "Linha 18×1,5 m: TR DES CD 17 ou 38 (7d10) Concussão e desorientado 1 min (move em direção aleatória; metade sem desorientar)."
        }
      ],
      "bonusActions": [
        {
          "name": "Manipular Correntes",
          "save": "FOR CD 17",
          "desc": "Submerso em 18 m: cubo 6 m de correnteza (TR FOR CD 17 ou expulso); linha 18×3 m (TR FOR CD 17 ou empurrado 4,5 m); ou Correr."
        }
      ],
      "lore": "Draco enguia que comanda correntezas violentas para afogar presas e serve fielmente dragões aquáticos ou tartarugas-dragão."
    },
    {
      "id": "tob3_young_sand_dragon",
      "source": "ToB3",
      "priority": 6,
      "name": "Dragão de Areia Jovem",
      "en": "Young Sand Dragon",
      "size": "Grande",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "11",
      "ac": 19,
      "hp": 189,
      "hpFormula": "18d10 + 90",
      "initBonus": 1,
      "speed": {
        "walk": 12,
        "burrow": 6,
        "fly": 24
      },
      "attrs": {
        "FOR": 20,
        "DES": 12,
        "CON": 21,
        "INT": 13,
        "SAB": 16,
        "CAR": 14
      },
      "saves": {
        "DES": 5,
        "CON": 9,
        "SAB": 7,
        "CAR": 6
      },
      "skills": {
        "Natureza": 5,
        "Percepção": 11,
        "Furtividade": 5
      },
      "resistances": [
        "Perfurante"
      ],
      "immunities": [
        "Fogo"
      ],
      "conditionImmunities": [
        "Cego"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 36 m; Percepção passiva 21",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Camuflagem na Areia / Areia Cortante",
          "desc": "Vantagem em Furtividade na areia; 1º acerto corpo a corpo no alvo exige TR CON CD 17 ou Desv. ataques/testes até próx. turno."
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
          "name": "Arma de Sopro (Recarga 5–6)",
          "save": "DES CD 17",
          "dmg": "4d10+4d10",
          "dmgType": "Fogo",
          "desc": "Rajada de Areia (cone 9 m: TR DES CD 17 ou 22 [4d10] Perf. + 22 [4d10] Fogo; falha por 5+: +1 exaustão) OU Areia Cegante (cone 9 m: TR CON CD 17 ou Cego 1 min até ação)."
        }
      ],
      "lore": "Dragão de areia jovem que embosca caravanas sob dunas ardentes com rajadas desidratantes."
    },
    {
      "id": "tob3_goblin_siege_engine",
      "source": "ToB3",
      "priority": 6,
      "name": "Máquina de Cerco Goblin",
      "en": "Goblin Siege Engine",
      "size": "Enorme",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "11",
      "ac": 20,
      "hp": 178,
      "hpFormula": "17d10 + 85",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 22,
        "DES": 10,
        "CON": 20,
        "INT": 3,
        "SAB": 11,
        "CAR": 1
      },
      "resistances": [
        "Ácido",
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
        "Cego"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 10",
      "languages": "Entende os idiomas do criador, mas não fala",
      "habitats": [
        "Subterrâneo",
        "Colina",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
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
          "name": "Locomoção Adaptável / Montaria Defensiva / Monstro de Cerco",
          "desc": "Ignora terreno difícil e tem Vant. contra agarrão/Contido; carrega 1 Grande, 4 Médios ou 6 Pequenos com meia cobertura; dobro de dano a estruturas."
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
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "3d10+6",
          "dmgType": "Concussão",
          "desc": "Acerto: 22 (3d10 + 6) Concussão."
        },
        {
          "name": "Jato Ácido (Recarga 5–6)",
          "save": "DES CD 17",
          "dmg": "9d8",
          "dmgType": "Ácido",
          "desc": "Linha 9×1,5 m: TR DES CD 17 ou 40 (9d8) Ácido (metade em sucesso)."
        }
      ],
      "lore": "Fortim ambulante de seis pernas mecânicas projetado por engenheiros derros para transportar até 6 goblins com meia cobertura."
    },
    {
      "id": "tob3_mother_moth",
      "source": "ToB3",
      "priority": 6,
      "name": "Mãe Mariposa",
      "en": "Mother Moth",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro",
      "cr": "11",
      "ac": 17,
      "hp": 105,
      "hpFormula": "14d8 + 42",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 11,
        "DES": 14,
        "CON": 16,
        "INT": 18,
        "SAB": 20,
        "CAR": 17
      },
      "saves": {
        "CON": 7,
        "SAB": 9,
        "CAR": 7
      },
      "skills": {
        "Arcanismo": 8,
        "Natureza": 8,
        "Percepção": 9
      },
      "vulnerabilities": [
        "Armas de madeira de cedro"
      ],
      "resistances": [
        "Ácido",
        "Concussão/Perfurante/Cortante (exceto ferro frio ou cedro)"
      ],
      "immunities": [
        "Frio",
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 36 m; Percepção passiva 19",
      "languages": "Comum, Druídico, Élfico, Umbral, Silvestre, Telepatia 36 m",
      "habitats": [
        "Floresta",
        "Planar (Plano das Sombras)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Crisálida Rejuvenescedora / Soberania da Seda / Defesa Cintilante",
          "desc": "Morta em floresta do Plano das Sombras renasce de crisálida (CA 10, 30 PV) em 48 h; fala e é imune a bestas de seda/teias; soma SAB na CA."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Cetros Mandarová (2 acertos no mesmo alvo: TR SAB CD 17 ou perde espaço de magia mais baixo e cura Mãe Mariposa em 4× círculo) ou dois Raios Lunares."
        },
        {
          "name": "Cetro Mandarová",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Radiante",
          "desc": "Acerto: 5 (1d6 + 2) Concussão mais 7 (2d6) Radiante."
        },
        {
          "name": "Raio Lunar",
          "atkType": "Mágico à Distância",
          "atkBonus": 9,
          "range": "45 m",
          "dmg": "3d10",
          "dmgType": "Radiante",
          "save": "CAR CD 17",
          "desc": "Acerto: 16 (3d10) Radiante (+5 [1d10] e TR CAR CD 17 ou reverte forma em metamorfos; ilumina meia-luz 1 turno)."
        },
        {
          "name": "Pó de Centenas (Recarga 5–6)",
          "save": "CON CD 17",
          "dmg": "10d6",
          "dmgType": "Veneno",
          "desc": "Raio 6 m: TR CON CD 17 ou 35 (10d6) Veneno e Cego 1 min (metade sem cegar)."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria, CD 17, sem materiais. À vontade: Mensageiro Animal (mariposa), Detectar Magia, Druidismo, Fogo das Fadas, Consertar. 3/dia cada: Curar Ferimentos (5º), Dissipar Magia, Restauração Menor, Praga de Insetos. 1/dia cada: Terreno Alucinógeno (ação), Muralha de Espinhos."
        }
      ],
      "legendaryActions": [
        {
          "name": "Truque / Caminhada ao Luar",
          "cost": 1,
          "desc": "Conjura um truque, ou teleporta 30 m entre áreas de meia-luz."
        },
        {
          "name": "Conjurar Magia (2 Ações)",
          "cost": 2,
          "desc": "Usa Conjuração."
        }
      ],
      "lairActions": [
        {
          "name": "Carta de Censura",
          "desc": "Alvo a 18 m escolhe 1 atributo: sofre 7 (2d6) Psíquico sempre que usá-lo por 1 rodada."
        },
        {
          "name": "Poças de Luar",
          "desc": "Até 3 poças de 3 m a 36 m reduzem luz em 9 m ao redor."
        },
        {
          "name": "Chão Enteiado",
          "desc": "Raio 18 m vira teia (TR FOR CD 17 ou Contido)."
        }
      ],
      "lore": "Duquesa Calpe Belinapter, Senhora Feérica exilada da metamorfose e da seda, venerada por licantropos em busca de cura (ND 12 no Santuário de Seda)."
    },
    {
      "id": "tob3_glacial_crawler",
      "source": "ToB3",
      "priority": 6,
      "name": "Rastejador Glacial",
      "en": "Glacial Crawler",
      "size": "Enorme",
      "type": "Aberração",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "11",
      "ac": 17,
      "hp": 207,
      "hpFormula": "18d12 + 90",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "burrow": 9,
        "climb": 6,
        "swim": 18
      },
      "attrs": {
        "FOR": 21,
        "DES": 16,
        "CON": 20,
        "INT": 3,
        "SAB": 10,
        "CAR": 5
      },
      "saves": {
        "FOR": 9,
        "CON": 9
      },
      "skills": {
        "Percepção": 8,
        "Furtividade": 7
      },
      "immunities": [
        "Ácido",
        "Frio",
        "Fogo"
      ],
      "conditionImmunities": [
        "Cego",
        "Caído"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso), Sentido Sísmico 18 m; Percepção passiva 18",
      "languages": "Nenhum",
      "habitats": [
        "Ártico",
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Revestimento Ácido / Camuflagem na Neve / Escavador",
          "desc": "Tocar/acertar a 1,5 m causa 9 (2d8) Ácido; Vantagem em Furtividade na neve; escava gelo/permafrost deixando túnel 1,5 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Mordidas e um Espinho Caudal, ou três Cuspes de Ácido Superaquecido."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "2d10+5",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Ácido",
          "desc": "Acerto: 16 (2d10 + 5) Perfurante mais 9 (2d8) Ácido."
        },
        {
          "name": "Espinho Caudal",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "4d6+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 19 (4d6 + 5) Perfurante; Grande/menor fica Agarrado (CD 17; máx. 1)."
        },
        {
          "name": "Cuspe de Ácido Superaquecido",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "18 m",
          "dmg": "2d8+3",
          "dmgType": "Ácido",
          "extraDmg": "2d8 Fogo",
          "desc": "Acerto: 12 (2d8 + 3) Ácido mais 9 (2d8) Fogo."
        },
        {
          "name": "Borrifo Ácido (Recarga 5–6)",
          "save": "DES CD 17",
          "dmg": "4d8+4d8",
          "dmgType": "Ácido",
          "desc": "Cone 9 m: TR DES CD 17 ou 18 (4d8) Ácido + 18 (4d8) Fogo e coberto (+4 [1d8] Ácido + 4 [1d8] Fogo/turno até ação; metade sem cobrir)."
        }
      ],
      "lore": "Verme-baleia pré-histórico de quatro patas que derrete túneis através de geleiras usando muco ácido fervente."
    },
    /* === ENTREGA 27: Tome of Beasts 3 (Parte 4) === */
    {
      "id": "tob3_ghost_hunter",
      "source": "ToB3",
      "priority": 6,
      "name": "Caçador de Fantasmas Kobold",
      "en": "Ghost Hunter",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Kobold",
      "alignment": "Leal e Neutro",
      "cr": "11",
      "ac": 18,
      "hp": 176,
      "hpFormula": "32d6 + 64",
      "initBonus": 6,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 22,
        "CON": 15,
        "INT": 14,
        "SAB": 20,
        "CAR": 14
      },
      "skills": {
        "Investigação": 6,
        "Percepção": 9,
        "Religião": 6,
        "Furtividade": 10,
        "Sobrevivência": 9
      },
      "resistances": [
        "Necrótico"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado",
        "Paralisado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 19",
      "languages": "Comum, Dracônico + 2 idiomas",
      "habitats": [
        "Urbano",
        "Subterrâneo",
        "Pântano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Visão Etérea / Caçador Oculto / Caçador de Mortos-Vivos",
          "desc": "Vê 18 m no Plano Etéreo; imóvel é invisível a Mortos-Vivos; Vantagem em rastrear Mortos-Vivos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Espadas Curtas ou Bestas de Mão (pode trocar um por Jato de Chamas)."
        },
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "1d6+6",
          "dmgType": "Perfurante",
          "extraDmg": "3d8 Radiante",
          "desc": "Acerto: 9 (1d6 + 6) Perfurante mais 13 (3d8) Radiante (mágica)."
        },
        {
          "name": "Besta de Mão",
          "atkType": "À Distância",
          "atkBonus": 10,
          "range": "9/36 m",
          "dmg": "1d6+6",
          "dmgType": "Perfurante",
          "extraDmg": "3d8 Radiante",
          "desc": "Acerto: 9 (1d6 + 6) Perfurante mais 13 (3d8) Radiante (mágica)."
        },
        {
          "name": "Jato de Chamas",
          "atkType": "Mágico Corpo a Corpo ou à Distância",
          "atkBonus": 8,
          "reach": "1,5 m",
          "range": "18 m",
          "dmg": "4d6+4",
          "dmgType": "Fogo",
          "desc": "Acerto: 18 (4d6 + 4) Fogo e incendeia (5 [1d10] Fogo/turno até ação)."
        },
        {
          "name": "Golpe Sagrado (Recarga 5–6)",
          "save": "DES CD 17",
          "dmg": "8d8",
          "dmgType": "Radiante",
          "desc": "Levanta o tapa-olho revelando relíquia: raio 9 m faz TR DES CD 17 ou 36 (8d8) Radiante (metade; Mortos-Vivos que falharem ficam Atordoados 1 turno)."
        }
      ],
      "bonusActions": [
        {
          "name": "Arpéu (Recarga 4–6) / Caçador Elusivo",
          "desc": "Puxa-se até objeto Grande+ ou criatura Enorme+ a 18 m sem oportunidades; ou realiza Esquivar/Esconder-se."
        }
      ],
      "reactions": [
        {
          "name": "Explosão de Chamas",
          "save": "DES CD 17",
          "dmg": "2d6",
          "dmgType": "Fogo",
          "desc": "Inimigo entra a 1,5 m: TR DES CD 17 ou 7 (2d6) Fogo e Desv. no próx. ataque contra ele."
        }
      ],
      "lore": "Caçador veterano kobold com braço mecânico lança-chamas e relíquia sagrada oculta sob o tapa-olho especializado em exterminar mortos-vivos."
    },
    {
      "id": "tob3_grivid",
      "source": "ToB3",
      "priority": 6,
      "name": "Grivid",
      "en": "Grivid",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro",
      "cr": "11",
      "ac": 17,
      "hp": 180,
      "hpFormula": "19d10 + 76",
      "initBonus": 3,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 21,
        "DES": 16,
        "CON": 18,
        "INT": 2,
        "SAB": 15,
        "CAR": 5
      },
      "saves": {
        "DES": 7,
        "SAB": 6
      },
      "skills": {
        "Percepção": 6
      },
      "senses": "Sentido Sísmico 18 m; Percepção passiva 16",
      "languages": "Nenhum",
      "habitats": [
        "Planície",
        "Deserto"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Visão Aguçada",
          "desc": "Vantagem em testes de Percepção que dependam da visão."
        },
        {
          "name": "Vermes Parasitas (20/Descanso) / Regeneração de Vermes",
          "desc": "Infestado fica Envenenado e sofre 5 (2d4) Veneno/turno (Medicina CD 12 ou cura doença remove 1; grivid regenera 5 PV/turno por verme em hospedeiros)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e dois Coices, ou três Cuspir Verme."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "3d8+5",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "save": "CON CD 16",
          "desc": "Acerto: 18 (3d8 + 5) Perfurante + 7 (2d6) Veneno; TR CON CD 16 ou infestado por Verme da Bochecha."
        },
        {
          "name": "Coice",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "3d8+5",
          "dmgType": "Concussão",
          "save": "FOR CD 16",
          "desc": "Acerto: 18 (3d8 + 5) Concussão; TR FOR CD 16 ou Caído."
        },
        {
          "name": "Cuspir Verme",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "6/18 m",
          "dmg": "3d6+3",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Veneno",
          "save": "CON CD 16",
          "desc": "Acerto: 13 (3d6 + 3) Concussão + 7 (2d6) Veneno; TR CON CD 16 ou infestado por Verme da Bochecha."
        }
      ],
      "bonusActions": [
        {
          "name": "Consumir Vermes",
          "desc": "Come até 3 vermes da própria bochecha curando 5 (2d4) PV por verme."
        }
      ],
      "lore": "Avestruz aberrante laranja capaz de avistar presas a 4,5 km (embora as esqueça rápido se saírem de vista) com bochechas cheias de vermes parasitas."
    },
    {
      "id": "tob3_imperator",
      "source": "ToB3",
      "priority": 6,
      "name": "Imperador",
      "en": "Imperator",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro",
      "cr": "11",
      "ac": 16,
      "hp": 216,
      "hpFormula": "16d12 + 112",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "swim": 27
      },
      "attrs": {
        "FOR": 20,
        "DES": 10,
        "CON": 24,
        "INT": 7,
        "SAB": 12,
        "CAR": 15
      },
      "saves": {
        "DES": 4,
        "INT": 2,
        "CAR": 6
      },
      "skills": {
        "Percepção": 5
      },
      "immunities": [
        "Frio"
      ],
      "senses": "Percepção passiva 15",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Ártico",
        "Costa",
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Oleosidade / Telepatia com Pinguins / Prender Respiração / Monstro de Cerco",
          "desc": "Vantagem para escapar de agarrão/Contido; comanda pinguins em 36 m; prende fôlego 1 h; dobro de dano a estruturas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um Bico e dois Tapas de Asa."
        },
        {
          "name": "Bico",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "3d12+5",
          "dmgType": "Perfurante",
          "save": "DES CD 17",
          "desc": "Acerto: 24 (3d12 + 5) Perfurante; Grande/menor faz TR DES CD 17 ou Engolido (Cego, Contido, 21 [6d6] Ácido/turno; 30+ dano interno: TR CON CD 17 ou regurgita)."
        },
        {
          "name": "Tapa de Asa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "2d10+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 16 (2d10 + 5) Concussão."
        },
        {
          "name": "Bile Pelágica (Recarga 6)",
          "save": "DES CD 17",
          "dmg": "5d6+5d6",
          "dmgType": "Ácido",
          "desc": "Cone 18 m (regurgita engolidos): TR DES CD 17 ou 17 (5d6) Ácido + 17 (5d6) Veneno e Envenenado 1 min (metade sem envenenar)."
        },
        {
          "name": "Investida de Tobogã (Recarga 5–6)",
          "save": "FOR CD 17",
          "dmg": "8d8",
          "dmgType": "Concussão",
          "desc": "Desliza 9 m no gelo/neve atravessando Grandes/menores: TR FOR CD 17 ou 36 (8d8) Concussão e Caído (metade sem cair)."
        }
      ],
      "reactions": [
        {
          "name": "Convocar as Legiões (1/Dia)",
          "desc": "Ao cair ≤metade dos PV, chama 1d4 Enxames de Pinguins na iniciativa 20 da próx. rodada por 1 h."
        }
      ],
      "lore": "Pinguim-imperador gigantesco dotado de telepatia que comanda legiões inteiras de pinguins marciais e devasta pesqueiros costeiros."
    },
    /* === ENTREGA 30: Creature Codex Revised (Parte 1) === */
    {
      "id": "cc_mouse_king",
      "source": "CC",
      "priority": 7,
      "name": "Rei dos Camundongos",
      "en": "Mouse King",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "Metamorfo",
      "alignment": "Neutro",
      "cr": "11",
      "ac": 17,
      "hp": 157,
      "hpFormula": "21d6 + 84",
      "initBonus": 6,
      "speed": {
        "walk": 12,
        "climb": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 23,
        "CON": 18,
        "INT": 20,
        "SAB": 18,
        "CAR": 18
      },
      "saves": {
        "DES": 10,
        "CON": 8,
        "SAB": 8,
        "CAR": 8
      },
      "skills": {
        "Acrobacia": 14,
        "Enganação": 8,
        "Natureza": 9,
        "Persuasão": 8,
        "Prestidigitação": 14,
        "Furtividade": 14,
        "Sobrevivência": 8
      },
      "resistances": [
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
        "Incapacitado",
        "Envenenado",
        "Atordoado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 14",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Visão Aguçada",
          "desc": "Vantagem em testes de Percepção que dependam da visão."
        },
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Pacifismo Roedor / Rejuvenescimento / Anel de Refletir Magia",
          "desc": "Roedores/ratfolk/homens-rato não o atacam; renasce em 1d6 dias; usa Anel de Refletir Magia."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Mordidas (camundongo), três Lâminas do Rei (humanoide) ou duas Lâminas e uma Mordida (híbrido)."
        },
        {
          "name": "Lâmina do Rei (Humanoide/Híbrido)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "2d8+6",
          "dmgType": "Perfurante",
          "desc": "Acerto: 15 (2d8 + 6) Perfurante."
        },
        {
          "name": "Mordida (Camundongo/Híbrido)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "2d6+6",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "save": "CON CD 16",
          "desc": "Acerto: 13 (2d6 + 6) Perfurante + 7 (2d6) Veneno; TR CON CD 16 ou Envenenado 1 h."
        },
        {
          "name": "Convocar Roedores (2/Dia)",
          "desc": "Chama 2d4 Enxames de Ratos (ou 1d4 Homens-Rato em cidade) por 1 h."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 16, sem materiais. À vontade: Reflexos, Confusão, Detectar o Bem e Mal. 2/dia: Forma Etérea. 1/dia cada: Projeção Astral, Teleporte."
        }
      ],
      "legendaryActions": [
        {
          "name": "Lâmina do Rei / Mover",
          "cost": 1,
          "desc": "Faz 1 ataque de Lâmina do Rei ou move 12 m sem oportunidades."
        },
        {
          "name": "Conjuração Rápida (3 Ações)",
          "cost": 3,
          "desc": "Conjura uma magia inata."
        }
      ],
      "lairActions": [
        {
          "name": "Enxame Rasteiro",
          "desc": "Raio 18 m: TR DES CD 16 ou Caído."
        },
        {
          "name": "Onda de Roedores Espectrais",
          "desc": "Raio 9 m a 36 m: TR CON CD 16 ou 10 (3d6) Veneno e Envenenado 1 min."
        },
        {
          "name": "Maldição do Camundongo",
          "desc": "Alvos em 18 m: TR SAB CD 16 ou Polimorfose em camundongo (imune 24h após passar)."
        }
      ],
      "lore": "Monarca dos roedores e chefe de guildas de ladrões que usa um Anel de Refletir Magia e defende a prosperidade das cidades contra Chittr'k'k."
    },
    /* === ENTREGA 31: Creature Codex Revised (Parte 2) === */
    {
      "id": "cc_dragonborn_ouroban",
      "source": "CC",
      "priority": 7,
      "name": "Draconato Ouroban",
      "en": "Dragonborn Ouroban",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Draconato",
      "alignment": "Neutro e Mau",
      "cr": "11",
      "ac": 18,
      "hp": 209,
      "hpFormula": "38d8 + 38",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 10,
        "CON": 13,
        "INT": 12,
        "SAB": 12,
        "CAR": 18
      },
      "saves": {
        "SAB": 5,
        "CAR": 8
      },
      "skills": {
        "Atletismo": 8,
        "Intimidação": 8
      },
      "immunities": [
        "Fogo"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção passiva 11",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Deserto",
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Absorção de Fogo",
          "desc": "Dano de Fogo cura PV iguais."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Espada Grande."
        },
        {
          "name": "Espada Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "extraDmg": "1d6 Fogo",
          "desc": "Acerto: 11 (2d6 + 4) Cortante mais 3 (1d6) Fogo."
        },
        {
          "name": "Besta Pesada",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "30/120 m",
          "dmg": "1d10+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 9 (1d10 + 4) Perfurante."
        },
        {
          "name": "Sopro de Fogo (1/Descanso) / Fogos Abissais (1/Descanso)",
          "save": "DES CD 17",
          "dmg": "4d8",
          "dmgType": "Fogo",
          "desc": "Sopro cone 4,5 m (TR CON CD 13 ou 14 [4d6] Fogo); ou Fogos Abissais sob até 5 alvos em 9 m (TR DES CD 17 ou 18 [4d8] Fogo e Envenenado 1 min, dando Vantagem ao ouroban)."
        },
        {
          "name": "Conjuração",
          "desc": "Paladino 14º, Carisma CD 16, +8 ataque. 1º (4): Comando, Curar Ferimentos, Detectar o Bem/Mal, Detectar Magia, Favor Divino (Fogo). 2º (3): Golpe Marcante, Restauração Menor, Zona da Verdade. 3º (3): Dissipar Magia, Círculo Mágico. 4º (1): Banimento."
        }
      ],
      "bonusActions": [
        {
          "name": "Devastar (Recarga 5–6)",
          "desc": "Espada Grande causa +10 (3d6) Necrótico por golpe até início do próx. turno."
        }
      ],
      "lore": "Paladino fanático do apocalipse que se cura com fogo e comanda cultos da destruição em nome da Grande Serpente."
    },
    {
      "id": "cc_shadow_fey_poisoner",
      "source": "CC",
      "priority": 7,
      "name": "Envenenador Feérico das Sombras",
      "en": "Shadow Fey Poisoner",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Elfo",
      "alignment": "Neutro",
      "cr": "11",
      "ac": 16,
      "hp": 112,
      "hpFormula": "15d8 + 45",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 18,
        "CON": 16,
        "INT": 13,
        "SAB": 11,
        "CAR": 14
      },
      "saves": {
        "DES": 8,
        "INT": 5,
        "CAR": 6
      },
      "skills": {
        "Acrobacia": 8,
        "Enganação": 6,
        "Percepção": 4,
        "Persuasão": 6,
        "Furtividade": 12
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 14",
      "languages": "Comum, Élfico",
      "habitats": [
        "Urbano",
        "Planar (Plano das Sombras)"
      ],
      "treasure": "Armamentos",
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
          "name": "Assassinar / Nascido das Sombras / Evasão / Ataque Furtivo",
          "desc": "Crítico em surpresos; Invisível na meia-luz/escuridão; Evasão; +21 (6d6) Furtivo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Espadas Curtas ou dois Arcos Longos."
        },
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "8d6 Veneno",
          "save": "CON CD 15",
          "desc": "Acerto: 7 (1d6 + 4) Perfurante + TR CON CD 15 ou 28 (8d6) Veneno (0 PV estabiliza em coma que só o envenenador ou sua morte desfaz)."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 8,
          "range": "45/180 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "8d6 Veneno",
          "save": "CON CD 15",
          "desc": "Acerto: 8 (1d8 + 4) Perfurante + TR CON CD 15 ou 28 (8d6) Veneno (coma a 0 PV)."
        }
      ],
      "bonusActions": [
        {
          "name": "Viajante das Sombras (4/Dia)",
          "desc": "Teleporta 9 m nas sombras."
        }
      ],
      "lore": "Assassino sombrio invisível nas trevas cujo veneno destilado das sombras derruba alvos em coma incurável sem matá-los."
    },
    {
      "id": "cc_flying_polyp",
      "source": "CC",
      "priority": 7,
      "name": "Pólipo Voador",
      "en": "Flying Polyp",
      "size": "Enorme",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "11",
      "ac": 17,
      "hp": 180,
      "hpFormula": "19d12 + 57",
      "initBonus": 1,
      "speed": {
        "walk": 0,
        "fly": 18
      },
      "attrs": {
        "FOR": 20,
        "DES": 12,
        "CON": 17,
        "INT": 22,
        "SAB": 14,
        "CAR": 16
      },
      "saves": {
        "DES": 5,
        "SAB": 6
      },
      "skills": {
        "Arcanismo": 10,
        "História": 10,
        "Percepção": 6
      },
      "vulnerabilities": [
        "Elétrico"
      ],
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo",
        "Trovão"
      ],
      "conditionImmunities": [
        "Caído"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 16",
      "languages": "Dialeto Obscuro, Telepatia 36 m",
      "habitats": [
        "Montanha",
        "Planar (Plano Etéreo)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil (sofre 5 [1d10] Energia se terminar turno dentro de objeto)."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Aura de Vento",
          "desc": "Iniciar turno em 4,5 m exige TR FOR CD 17 ou empurrado 4,5 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques corpo a corpo."
        },
        {
          "name": "Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "4,5 m",
          "dmg": "3d6+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 15 (3d6 + 5) Concussão, Agarrado (CD 17) e Contido (máx. 2 Grandes/menores; imunes à Aura de Vento)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "3d8+5",
          "dmgType": "Perfurante",
          "desc": "Alvo agarrado: 18 (3d8 + 5) Perfurante."
        },
        {
          "name": "Ciclone (Recarga 5–6)",
          "save": "FOR CD 17",
          "dmg": "5d10",
          "dmgType": "Concussão",
          "desc": "Raio 9 m: TR FOR CD 17 ou 27 (5d10) Concussão e Caído (metade sem cair)."
        },
        {
          "name": "Forma Etérea / Conjuração",
          "desc": "Alterna entre Etéreo e Material; Inteligência CD 18 (sem materiais): Invisibilidade (pessoal, à vontade), 3/dia Caminhar no Vento, 1/dia Controlar o Clima."
        }
      ],
      "reactions": [
        {
          "name": "Punho de Vento",
          "save": "FOR CD 17",
          "desc": "Ao ser atacado cria linha de vento 18×3 m (terreno difícil; TR FOR CD 17 ou empurrado 4,5 m)."
        }
      ],
      "lore": "Coluna aberrante de olhos, bocas e ventos banida ao Plano Etéreo por dragões antigos que manipula tempestades e teme relâmpagos."
    },
    /* === ENTREGA 32: Creature Codex Revised (Parte 3) === */
    {
      "id": "cc_herald_of_undeath",
      "source": "CC",
      "priority": 7,
      "name": "Arauto da Morte-Viva",
      "en": "Herald of Undeath",
      "size": "Grande",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "11",
      "ac": 16,
      "hp": 161,
      "hpFormula": "17d10 + 68",
      "initBonus": 4,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 14,
        "DES": 18,
        "CON": 18,
        "INT": 10,
        "SAB": 12,
        "CAR": 16
      },
      "saves": {
        "FOR": 6,
        "DES": 8
      },
      "skills": {
        "Enganação": 7,
        "Percepção": 5,
        "Furtividade": 8
      },
      "vulnerabilities": [
        "Radiante"
      ],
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
        "Paralisado",
        "Envenenado",
        "Atordoado",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Comum, Darakhul, Infernal",
      "habitats": [
        "Deserto",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Morte Rastejante / Resistência à Expulsão",
          "desc": "Iniciar turno em 3 m exige TR CON CD 16 ou 13 (3d8) Necrótico; Vantagem contra Expulsar Mortos-Vivos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Foices Ceifadoras (acertar ambas no mesmo alvo: TR CON CD 14 ou reduzido a 0 PV) ou dois Raios da Aniquilação."
        },
        {
          "name": "Foice Ceifadora",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d10+4",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Necrótico",
          "desc": "Acerto: 15 (2d10 + 4) Cortante mais 9 (2d8) Necrótico."
        },
        {
          "name": "Raio da Aniquilação",
          "atkType": "Mágico à Distância",
          "atkBonus": 7,
          "range": "36 m",
          "dmg": "4d8",
          "dmgType": "Necrótico",
          "save": "CAR CD 16",
          "desc": "Acerto: 18 (4d8) Necrótico; TR CAR CD 16 ou Cego 1 rodada."
        }
      ],
      "lore": "Emissário esquelético colossal dos deuses da morte-viva (Mot) que ergue cemitérios inteiros para fundar cidades-cemitério."
    },
    {
      "id": "cc_ghost_dragon",
      "source": "CC",
      "priority": 7,
      "name": "Dragão Fantasma",
      "en": "Ghost Dragon",
      "size": "Grande",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro",
      "cr": "11",
      "ac": 14,
      "hp": 132,
      "hpFormula": "24d10",
      "initBonus": 4,
      "speed": {
        "walk": 0,
        "fly": 18
      },
      "attrs": {
        "FOR": 10,
        "DES": 19,
        "CON": 10,
        "INT": 14,
        "SAB": 16,
        "CAR": 19
      },
      "saves": {
        "DES": 8,
        "SAB": 7
      },
      "skills": {
        "Percepção": 7,
        "Furtividade": 8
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
      "senses": "Visão no Escuro 36 m; Percepção passiva 17",
      "languages": "Os idiomas que conhecia em vida",
      "habitats": [
        "Montanha",
        "Subterrâneo",
        "Planar (Plano Etéreo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Visão Etérea",
          "desc": "Enxerga 18 m no Plano Etéreo a partir do Plano Material e vice-versa."
        },
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil (sofre 5 [1d10] Energia se terminar turno dentro de objeto)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Garra e uma Mordida Murchante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 11 (2d6 + 4) Cortante."
        },
        {
          "name": "Mordida Murchante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d10+4",
          "dmgType": "Perfurante",
          "extraDmg": "4d8 Necrótico",
          "save": "CON CD 17",
          "desc": "Acerto: 15 (2d10 + 4) Perfurante; TR CON CD 17 ou +18 (4d8) Necrótico."
        },
        {
          "name": "Forma Etérea",
          "desc": "Alterna entre Plano Material e Plano Etéreo."
        },
        {
          "name": "Sopro Horripilante (Recarga 5–6)",
          "save": "SAB CD 16",
          "dmg": "8d10",
          "dmgType": "Psíquico",
          "desc": "Cone 9 m: vivos fazem TR SAB CD 16 ou 44 (8d10) Psíquico e Amedrontado 1 min (metade sem amedrontar)."
        }
      ],
      "lore": "Espírito furioso de um dragão morto por traição que permanece preso ao seu antigo covil sem tesouro soprando terror gélido."
    },
    {
      "id": "cc_void_giant",
      "source": "CC",
      "priority": 7,
      "name": "Gigante do Vazio",
      "en": "Void Giant",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "11",
      "ac": 14,
      "hp": 210,
      "hpFormula": "20d12 + 80",
      "initBonus": 0,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 24,
        "DES": 10,
        "CON": 18,
        "INT": 18,
        "SAB": 10,
        "CAR": 14
      },
      "saves": {
        "CON": 8,
        "SAB": 4,
        "CAR": 6
      },
      "skills": {
        "Arcanismo": 8,
        "História": 8,
        "Investigação": 8
      },
      "senses": "Percepção passiva 10",
      "languages": "Comum, Dracônico, Gigante",
      "habitats": [
        "Montanha",
        "Planar (Plano Astral)"
      ],
      "treasure": "Arcano",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pancada."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "3d8+7",
          "dmgType": "Concussão",
          "desc": "Acerto: 20 (3d8 + 7) Concussão."
        },
        {
          "name": "Conjuração",
          "desc": "Mago 11º, Inteligência CD 16, +8 ataque. Truques: Toque Arrepiante, Luz, Consertar, Toque Chocante. 1º (4): Compreender Idiomas, Mísseis Mágicos, Escudo Arcano. 2º (3): Imobilizar Pessoa, Reflexos, Raio Ardente. 3º (3): Contramágica, Voo, Relâmpago. 4º (3): Confusão, Tempestade de Gelo, Assassino Fantasmagórico. 5º (2): Cone de Frio, Dominar Pessoa. 6º (1): Desintegrar."
        }
      ],
      "bonusActions": [
        {
          "name": "Conjuração do Vazio",
          "desc": "Infunde magia com energia do vazio: 1 criatura atingida/que falhar fica Atordoada 1 turno."
        }
      ],
      "reactions": [
        {
          "name": "Absorção Mágica",
          "desc": "Ao passar num TR contra magia inimiga, anula todo efeito e sua próx. Conjuração do Vazio atordoa TODOS os afetados."
        }
      ],
      "lore": "Gigante das nuvens raptado na infância por dragões do vazio e coberto de tatuagens arcanas vivas para guardar seus tesouros materiais."
    },
    {
      "id": "cc_ichneumon",
      "source": "CC",
      "priority": 7,
      "name": "Icnêumon",
      "en": "Ichneumon",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "11",
      "ac": 18,
      "hp": 133,
      "hpFormula": "14d10 + 56",
      "initBonus": 4,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 22,
        "DES": 18,
        "CON": 18,
        "INT": 6,
        "SAB": 14,
        "CAR": 12
      },
      "saves": {
        "DES": 8,
        "CON": 8,
        "SAB": 6
      },
      "skills": {
        "Acrobacia": 8,
        "Atletismo": 10,
        "Furtividade": 8,
        "Sobrevivência": 6
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo",
        "Elétrico",
        "Veneno"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Montanha",
        "Floresta",
        "Colina"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Audição e Olfato Aguçados",
          "desc": "Vantagem em testes de Percepção que dependam da audição ou olfato."
        },
        {
          "name": "Predador Dracônico / Evasão / Armadura de Lama",
          "desc": "Imune a Presença Aterradora e Vantagem contra sopros de dragões; Evasão; +2 CA por 8 h (incluso)."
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
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "4d6+6",
          "dmgType": "Perfurante",
          "desc": "Acerto: 20 (4d6 + 6) Perfurante, Agarrado (CD 18) e Contido (máx. 1)."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "3d6+6",
          "dmgType": "Cortante",
          "desc": "Acerto: 16 (3d6 + 6) Cortante."
        }
      ],
      "lore": "Doninha do tamanho de um urso que se cobre de armadura de lama endurecida e caça ovos de dragão — ou os próprios dragões."
    },
    /* === ENTREGA 33: Creature Codex Revised (Parte 4) === */
    {
      "id": "cc_ecstatic_bloom",
      "source": "CC",
      "priority": 7,
      "name": "Flor Extática",
      "en": "Ecstatic Bloom",
      "size": "Enorme",
      "type": "Celestial",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "11",
      "ac": 15,
      "hp": 171,
      "hpFormula": "18d12 + 54",
      "initBonus": -1,
      "speed": {
        "walk": 3
      },
      "attrs": {
        "FOR": 10,
        "DES": 9,
        "CON": 16,
        "INT": 20,
        "SAB": 20,
        "CAR": 14
      },
      "saves": {
        "INT": 9,
        "SAB": 9
      },
      "skills": {
        "Intuição": 9,
        "Percepção": 9
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "immunities": [
        "Radiante"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado"
      ],
      "senses": "Visão Verdadeira 36 m (cego além disso); Percepção passiva 19",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Floresta",
        "Planar (Planos Superiores)"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Aura de Vida / Recrescimento Abençoado / Nutrir Árvores",
          "desc": "Mortos-Vivos em 9 m fazem TR SAB CD 17 ou Expulsos; ela e Bons em 3 m regeneram 4 (1d8) PV/turno (Fogo desativa); Árvores de Alabastro em 18 m têm Vant. em TR; detecta Bons em 36 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Feixe Dourado."
        },
        {
          "name": "Feixe Dourado",
          "atkType": "Mágico à Distância",
          "atkBonus": 9,
          "range": "45 m",
          "dmg": "6d8",
          "dmgType": "Radiante",
          "desc": "Acerto: 27 (6d8) Radiante."
        },
        {
          "name": "Castigar (1/Descanso)",
          "save": "SAB CD 17",
          "desc": "Não-Bons com INT ≥5 em 9 m: TR SAB CD 17 ou Atordoado 1 turno."
        }
      ],
      "lore": "Flor branca monumental filósofa no coração dos bosques purificadores cujo orvalho regenera seres Bons e expulsa mortos-vivos."
    },
    {
      "id": "cc_thorned_sulfurlord",
      "source": "CC",
      "priority": 7,
      "name": "Senhor do Enxofre Espinhoso",
      "en": "Thorned Sulfurlord",
      "size": "Enorme",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "11",
      "ac": 17,
      "hp": 171,
      "hpFormula": "18d12 + 54",
      "initBonus": 2,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 20,
        "DES": 14,
        "CON": 16,
        "INT": 10,
        "SAB": 9,
        "CAR": 12
      },
      "saves": {
        "FOR": 9
      },
      "skills": {
        "Atletismo": 9,
        "Percepção": 7
      },
      "vulnerabilities": [
        "Frio"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 17",
      "languages": "Abissal, Infernal, Telepatia 36 m",
      "habitats": [
        "Floresta",
        "Planar (Planos Inferiores)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Emaranhado Ardente / Núcleo Infernal / Semelhante Chama Semelhante",
          "desc": "Raio 3 m é terreno difícil e causa 7 (2d6) Fogo no início do turno dele (Frio desativa 1 turno); detecta Maus em 30 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Pancadas de Enxofre ou dois Espinhos Ígneos."
        },
        {
          "name": "Pancada de Enxofre",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "2d8+5",
          "dmgType": "Concussão",
          "extraDmg": "2d8 Fogo",
          "save": "CON CD 17",
          "desc": "Acerto: 14 (2d8 + 5) Concussão + 9 (2d8) Fogo; TR CON CD 17 ou Cego 1 turno."
        },
        {
          "name": "Espinho Ígneo",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "18/72 m",
          "dmg": "3d6+2",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Fogo",
          "desc": "Acerto: 12 (3d6 + 2) Perfurante mais 9 (2d8) Fogo."
        },
        {
          "name": "O Mundo Conhecerá o Fogo (Recarga 5–6)",
          "save": "DES CD 17",
          "dmg": "10d6",
          "dmgType": "Fogo",
          "desc": "Detona raio 9 m a partir de criatura que sofreu Fogo dele no último minuto: TR DES CD 17 ou 35 (10d6) Fogo (metade em sucesso)."
        }
      ],
      "bonusActions": [
        {
          "name": "Enraizar (3/Dia)",
          "desc": "Por 1 min desl. cai à metade mas fica imune a movimento forçado e Caído."
        }
      ],
      "lore": "Espinheiro infernal colossal com máscara mutável de madeira e núcleo forja-quente que incinera florestas naturais para plantar jardins corrompidos."
    },
    /* === ENTREGA 34B: Creature Codex Revised (Parte 5 — Bloco 2/3) === */
    {
      "id": "cc_vampiric_knight",
      "source": "CC",
      "priority": 7,
      "name": "Cavaleiro Vampírico",
      "en": "Vampiric Knight",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "11",
      "ac": 20,
      "hp": 136,
      "hpFormula": "16d8 + 64",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 14,
        "CON": 18,
        "INT": 13,
        "SAB": 17,
        "CAR": 14
      },
      "saves": {
        "DES": 6,
        "CON": 8,
        "SAB": 7
      },
      "skills": {
        "Atletismo": 9,
        "Percepção": 7
      },
      "resistances": [
        "Necrótico"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 17",
      "languages": "Os idiomas que conhecia em vida",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Regeneração / Fraquezas Vampíricas (Sem Fraqueza Solar)",
          "desc": "Cura 20 PV/turno fora de água corrente (Radiante/água benta desativa); sujeito a Proibição, água corrente 20 Ácido e estaca, mas imune ao sol."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Espada Longa Empaladora."
        },
        {
          "name": "Espada Longa Empaladora",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "1d8+5",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Necrótico",
          "desc": "Acerto: 9 (1d8 + 5) ou 10 (1d10 + 5) Cortante + 9 (2d8) Necrótico; empala Médio/menor Agarrado (CD 17) e Contido sofrendo 9 (2d8) Necr./turno."
        },
        {
          "name": "Canalizar Corrupção (Recarga 5–6)",
          "save": "CON CD 17",
          "dmg": "12d6",
          "dmgType": "Necrótico",
          "desc": "Vivos em 6 m: TR CON CD 17 ou 42 (12d6) Necrótico (metade em sucesso)."
        }
      ],
      "reactions": [
        {
          "name": "Escudo",
          "desc": "Concede +3 CA a um vampiro aliado a 1,5 m contra um ataque."
        }
      ],
      "lore": "Paladino abatido por um vampiro e reerguido em placas negras imune à luz do sol para atuar como emissário diurno e guarda-costas."
    },
    {
      "id": "cc_wendigo",
      "source": "CC",
      "priority": 7,
      "name": "Wendigo",
      "en": "Wendigo",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "11",
      "ac": 16,
      "hp": 157,
      "hpFormula": "21d8 + 63",
      "initBonus": 4,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 21,
        "DES": 18,
        "CON": 16,
        "INT": 11,
        "SAB": 16,
        "CAR": 12
      },
      "skills": {
        "Atletismo": 9,
        "Percepção": 7,
        "Furtividade": 8,
        "Sobrevivência": 7
      },
      "immunities": [
        "Frio",
        "Fogo"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Atordoado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 17",
      "languages": "Comum",
      "habitats": [
        "Ártico",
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
          "name": "Aura de Inanição",
          "desc": "Iniciar turno em 3 m exige TR CON CD 15 ou Paralisado de frio e fome por 1 min (imune 24h após passar)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras Gélidas e uma Mordida, ou dois Cuspes Congelados."
        },
        {
          "name": "Garra Gélida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "extraDmg": "4d6 Frio",
          "desc": "Acerto: 12 (2d6 + 5) Cortante mais 14 (4d6) Frio."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 14 (2d8 + 5) Perfurante."
        },
        {
          "name": "Cuspe Congelado",
          "atkType": "Mágico à Distância",
          "atkBonus": 7,
          "range": "30 m",
          "dmg": "8d6",
          "dmgType": "Frio",
          "save": "DES CD 16",
          "desc": "Acerto: 28 (8d6) Frio; TR DES CD 16 ou Contido 1 turno."
        }
      ],
      "lore": "Horror esquálido de galhada e apetite insaciável nascido da ganância e do canibalismo que devora aldeias inteiras no inverno."
    },
    /* === FECHAMENTO FINAL DO ARQUIVO (LOTE 7 CONCLUÍDO) === */
  ];

  monApi.registerMonsters(ND_11_MONSTROS);
})(typeof window !== "undefined" ? window : globalThis);
