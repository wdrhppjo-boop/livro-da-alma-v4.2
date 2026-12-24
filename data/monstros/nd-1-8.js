/* ============================================================================
   LIVRO DA ALMA v5.0 — BESTIÁRIO OFICIAL: ND 1/8
   Arquivo: data/monstros/nd-1-8.js
   [PARCIAL — AGUARDANDO PRÓXIMAS ENTREGAS E RODAPÉ FINAL]
   ============================================================================ */

(function (global) {
  "use strict";

  const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO;
  if (!monApi) return;

  const ND_1_8_MONSTROS = [
    /* === ENTREGA 01: Monster Manual 2024 (Partes 1 e 2) === */
    {
      "id": "mm24_bandit",
      "source": "MM2024",
      "priority": 1,
      "name": "Bandido",
      "en": "Bandit",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1/8",
      "ac": 12,
      "acNote": "Armadura de Couro",
      "hp": 11,
      "hpFormula": "2d8 + 2",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 12,
        "CON": 12,
        "INT": 10,
        "SAB": 10,
        "CAR": 10
      },
      "gear": "Armadura de Couro, Besta Leve, Cimitarra",
      "senses": "Percepção passiva 10",
      "languages": "Comum, Gíria de Ladrões",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Qualquer",
      "traits": [],
      "actions": [
        {
          "name": "Cimitarra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d6+1",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 4 (1d6 + 1) Cortante."
        },
        {
          "name": "Besta Leve",
          "atkType": "À Distância",
          "atkBonus": 3,
          "range": "24/96 m",
          "dmg": "1d8+1",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +3, alcance 24/96 m. Acerto: 5 (1d8 + 1) Perfurante."
        }
      ],
      "lore": "Salteadores e membros de gangues que usam a ameaça de violência para sobreviver ou enriquecer."
    },
    {
      "id": "mm24_cultist",
      "source": "MM2024",
      "priority": 1,
      "name": "Cultista",
      "en": "Cultist",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1/8",
      "ac": 12,
      "acNote": "Armadura de Couro",
      "hp": 9,
      "hpFormula": "2d8",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 12,
        "CON": 10,
        "INT": 10,
        "SAB": 11,
        "CAR": 10
      },
      "saves": {
        "SAB": 2
      },
      "skills": {
        "Enganação": 2,
        "Religião": 2
      },
      "gear": "Armadura de Couro, Foice Curta",
      "senses": "Percepção passiva 10",
      "languages": "Comum",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Individual, Relíquias",
      "traits": [],
      "actions": [
        {
          "name": "Foice Ritual",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d4+1",
          "dmgType": "Cortante",
          "extraDmg": "1 Necrótico",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 3 (1d4 + 1) Cortante mais 1 Necrótico."
        }
      ],
      "lore": "Devotos fanáticos de seitas radicais e patronos sobrenaturais."
    },
    {
      "id": "mm24_flumph",
      "source": "MM2024",
      "priority": 1,
      "name": "Flumph",
      "en": "Flumph",
      "size": "Pequeno",
      "type": "Aberração",
      "tag": "",
      "alignment": "Leal e Bom",
      "cr": "1/8",
      "ac": 12,
      "hp": 7,
      "hpFormula": "2d6",
      "initBonus": 2,
      "speed": {
        "walk": 1.5,
        "fly": 9,
        "hover": true
      },
      "attrs": {
        "FOR": 6,
        "DES": 15,
        "CON": 10,
        "INT": 14,
        "SAB": 14,
        "CAR": 11
      },
      "skills": {
        "Arcanismo": 4,
        "História": 4,
        "Religião": 4
      },
      "vulnerabilities": [
        "Psíquico"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Entende Subcomum, mas não fala; telepatia 18 m",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Arcana",
      "traits": [
        {
          "name": "Telepatia Avançada",
          "desc": "Percebe o conteúdo de qualquer comunicação telepática a até 18 m."
        },
        {
          "name": "Deficiência ao Cair",
          "desc": "Se ficar Caído, role um dado; em ímpar, fica Incapacitado (TR DES CD 10 ao fim de cada turno para encerrar)."
        },
        {
          "name": "Mortalha Telepática",
          "desc": "Seus pensamentos não podem ser lidos e magia não pode detectar sua localização nem observá-lo remotamente."
        }
      ],
      "actions": [
        {
          "name": "Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Ácido",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 4 (1d4 + 2) Ácido."
        },
        {
          "name": "Borrifo Fétido (1/Dia)",
          "save": "DES CD 10",
          "desc": "TR DES CD 10, criatura visível a até 4,5 m. Falha: coberta de líquido fétido por 1d4 horas, ficando Envenenada e envenenando criaturas a até 1,5 m (removido ao tomar banho em Descanso Curto ou Longo)."
        }
      ],
      "lore": "Aberrações benevolentes e telepáticas do Subterrâneo que se alimentam de energia psíquica e ajudam aventureiros."
    },
    {
      "id": "mm24_twig_blight",
      "source": "MM2024",
      "priority": 1,
      "name": "Galho Corrupto",
      "en": "Twig Blight",
      "size": "Pequeno",
      "type": "Planta",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1/8",
      "ac": 14,
      "hp": 7,
      "hpFormula": "2d6",
      "initBonus": 2,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 6,
        "DES": 14,
        "CON": 11,
        "INT": 4,
        "SAB": 8,
        "CAR": 3
      },
      "skills": {
        "Furtividade": 4
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "conditionImmunities": [
        "Surdo"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 9",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Táticas de Matilha",
          "desc": "Vantagem em ataques contra uma criatura se pelo menos um aliado não Incapacitado estiver a até 1,5 m dela."
        }
      ],
      "actions": [
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 4 (1d4 + 2) Cortante."
        }
      ],
      "lore": "Feixes de gravetos secos animados por corrupção vegetal que emboscam viajantes em bandos."
    },
    /* === ENTREGA 02: Monster Manual 2024 (Partes 3 e 4) === */
    {
      "id": "mm24_merfolk_skirmisher",
      "source": "MM 2024",
      "priority": 1,
      "name": "Escaramuçador Tritão",
      "en": "Merfolk Skirmisher",
      "size": "Médio",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1/8",
      "ac": 11,
      "hp": 11,
      "hpFormula": "2d8 + 2",
      "initBonus": 1,
      "speed": {
        "walk": 3,
        "swim": 12
      },
      "attrs": {
        "FOR": 10,
        "DES": 13,
        "CON": 12,
        "INT": 11,
        "SAB": 14,
        "CAR": 12
      },
      "senses": "Percepção passiva 12",
      "languages": "Comum, Primordial (Aquan)",
      "habitats": [
        "Costa",
        "Subaquático"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        }
      ],
      "actions": [
        {
          "name": "Lança Oceânica",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 2,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6",
          "dmgType": "Perfurante",
          "extraDmg": "1d4 Frio",
          "desc": "Ataque Corpo a Corpo ou à Distância: +2, alcance 1,5 m ou distância 6/18 m. Acerto: 3 (1d6) Perfurante mais 2 (1d4) Frio, e o deslocamento do alvo diminui em 3 m até o fim do próximo turno dele. Acerto ou Erro: retorna magicamente à mão após ataque à distância."
        }
      ],
      "lore": "Defensores dos mares que protegem assentamentos subaquáticos contra monstros marinhos e invasores."
    },
    {
      "id": "mm24_guard",
      "source": "MM 2024",
      "priority": 1,
      "name": "Guarda",
      "en": "Guard",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1/8",
      "ac": 16,
      "acNote": "Camisão de Malha, Escudo",
      "hp": 11,
      "hpFormula": "2d8 + 2",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 13,
        "DES": 12,
        "CON": 12,
        "INT": 10,
        "SAB": 11,
        "CAR": 10
      },
      "skills": {
        "Percepção": 2
      },
      "gear": [
        "Camisão de Malha",
        "Escudo",
        "Lança"
      ],
      "senses": "Percepção passiva 12",
      "languages": "Comum",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Armamentos, Individual",
      "traits": [],
      "actions": [
        {
          "name": "Lança",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 3,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6+1",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +3, alcance 1,5 m ou distância 6/18 m. Acerto: 4 (1d6 + 1) Perfurante."
        }
      ],
      "lore": "Sentinelas, vigias de cidade e seguranças atentos encarregados de proteger pessoas e locais."
    },
    {
      "id": "mm24_kobold_warrior",
      "source": "MM 2024",
      "priority": 1,
      "name": "Guerreiro Kobold",
      "en": "Kobold Warrior",
      "size": "Pequeno",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1/8",
      "ac": 14,
      "hp": 7,
      "hpFormula": "3d6 - 3",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 7,
        "DES": 15,
        "CON": 9,
        "INT": 8,
        "SAB": 7,
        "CAR": 8
      },
      "gear": [
        "Adagas (3)"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 8",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Ártico",
        "Costa",
        "Deserto",
        "Floresta",
        "Colina",
        "Montanha",
        "Pântano",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Táticas de Matilha",
          "desc": "Vantagem em ataques contra uma criatura se pelo menos um aliado não Incapacitado estiver a até 1,5 m dela."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, tem Desvantagem em testes de atributo e jogadas de ataque."
        }
      ],
      "actions": [
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 4,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +4, alcance 1,5 m ou distância 6/18 m. Acerto: 4 (1d4 + 2) Perfurante."
        }
      ],
      "lore": "Primos diminutos e engenhosos de dragões cromáticos, especialistas em armadilhas improvisadas e emboscadas."
    },
    {
      "id": "mm24_goblin_minion",
      "source": "MM 2024",
      "priority": 1,
      "name": "Lacaio Goblin",
      "en": "Goblin Minion",
      "size": "Pequeno",
      "type": "Fada",
      "tag": "Goblinoide",
      "alignment": "Caótico e Neutro",
      "cr": "1/8",
      "ac": 12,
      "hp": 7,
      "hpFormula": "2d6",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 15,
        "CON": 10,
        "INT": 10,
        "SAB": 8,
        "CAR": 8
      },
      "skills": {
        "Furtividade": 6
      },
      "gear": [
        "Adagas (3)"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Comum, Goblin",
      "habitats": [
        "Floresta",
        "Planície",
        "Colina",
        "Planos (Acheron, Agrestia das Fadas)",
        "Subterrâneo"
      ],
      "treasure": "Implementos, Individual",
      "traits": [],
      "actions": [
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 4,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +4, alcance 1,5 m ou distância 6/18 m. Acerto: 4 (1d4 + 2) Perfurante."
        }
      ],
      "bonusActions": [
        {
          "name": "Fuga Ágil",
          "desc": "Realiza a ação Desengajar ou Esconder-se."
        }
      ],
      "lore": "Goblins agitadores que seguem planos mirabolantes de líderes mais fortes, mas fogem rapidamente do perigo."
    },
    {
      "id": "mm24_manes",
      "source": "MM 2024",
      "priority": 1,
      "name": "Manes",
      "en": "Manes",
      "size": "Pequeno",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "1/8",
      "ac": 9,
      "hp": 9,
      "hpFormula": "2d6 + 2",
      "initBonus": -1,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 10,
        "DES": 9,
        "CON": 13,
        "INT": 3,
        "SAB": 8,
        "CAR": 4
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
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Entende Abissal, mas não fala",
      "habitats": [
        "Planos (Abismo)"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 2,
          "reach": "1,5 m",
          "dmg": "2d4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +2, alcance 1,5 m. Acerto: 5 (2d4) Cortante."
        }
      ],
      "lore": "A forma mais baixa de demônio, nascida de almas condenadas consumidas por pânico e fúria cega."
    },
    {
      "id": "mm24_modron_monodrone",
      "source": "MM 2024",
      "priority": 1,
      "name": "Modron Monodrone",
      "en": "Modron Monodrone",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "1/8",
      "ac": 15,
      "hp": 5,
      "hpFormula": "1d8 + 1",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 14,
        "CON": 12,
        "INT": 4,
        "SAB": 10,
        "CAR": 5
      },
      "conditionImmunities": [
        "Enfeitiçado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 10",
      "languages": "Modron",
      "habitats": [
        "Planos (Mechanus)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Desintegração",
          "desc": "Ao morrer, desintegra-se em pó, deixando para trás tudo que vestia ou carregava."
        }
      ],
      "actions": [
        {
          "name": "Engrenagem",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 6 (1d8 + 2) Energia."
        },
        {
          "name": "Lançador de Engrenagem",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "36 m",
          "dmg": "1d8+2",
          "dmgType": "Energia",
          "desc": "Ataque à Distância: +4, alcance 36 m. Acerto: 6 (1d8 + 2) Energia."
        }
      ],
      "lore": "Os mais numerosos habitantes de Mechanus, executando uma única tarefa simples por vez com literalidade absoluta."
    },
    {
      "id": "mm24_noble",
      "source": "MM 2024",
      "priority": 1,
      "name": "Nobre",
      "en": "Noble",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1/8",
      "ac": 15,
      "acNote": "Peitoral",
      "hp": 9,
      "hpFormula": "2d8",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 12,
        "CON": 11,
        "INT": 12,
        "SAB": 14,
        "CAR": 16
      },
      "skills": {
        "Enganação": 5,
        "Intuição": 4,
        "Persuasão": 5
      },
      "gear": [
        "Peitoral",
        "Rapieira"
      ],
      "senses": "Percepção passiva 12",
      "languages": "Comum mais dois outros idiomas",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Individual",
      "traits": [],
      "actions": [
        {
          "name": "Rapieira",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d8+1",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 5 (1d8 + 1) Perfurante."
        }
      ],
      "reactions": [
        {
          "name": "Aparar",
          "desc": "Gatilho: atingido por ataque corpo a corpo enquanto empunha uma arma. Adiciona +2 à CA contra aquele ataque."
        }
      ],
      "lore": "Aristocratas, governantes e mercadores influentes treinados em diplomacia e esgrima."
    },
    /* === ENTREGA 03: Monster Manual 2024 (Parte 5 + Parte 6 Monstros R-Z) === */
    {
      "id": "mm24_slaad_tadpole",
      "source": "MM 2024",
      "priority": 1,
      "name": "Girino Slaad",
      "en": "Slaad Tadpole",
      "size": "Miúdo",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "1/8",
      "ac": 12,
      "hp": 7,
      "hpFormula": "3d4",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "burrow": 3
      },
      "attrs": {
        "FOR": 7,
        "DES": 15,
        "CON": 10,
        "INT": 3,
        "SAB": 5,
        "CAR": 3
      },
      "skills": {
        "Furtividade": 4
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo",
        "Elétrico",
        "Trovejante"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 7",
      "languages": "Entende Slaad, mas não fala",
      "habitats": [
        "Planos (Limbo)"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Perfurante."
        }
      ],
      "lore": "Slaadi recém-nascidos famintos que se transformam em slaadi azuis ou verdes em 2d12 horas."
    },
    {
      "id": "mm24_warrior_infantry",
      "source": "MM 2024",
      "priority": 1,
      "name": "Soldado de Infantaria",
      "en": "Warrior Infantry",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1/8",
      "ac": 13,
      "acNote": "Camisão de Malha",
      "hp": 9,
      "hpFormula": "2d8",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 13,
        "DES": 11,
        "CON": 11,
        "INT": 8,
        "SAB": 11,
        "CAR": 8
      },
      "gear": [
        "Camisão de Malha",
        "Lança"
      ],
      "senses": "Percepção passiva 10",
      "languages": "Comum",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Táticas de Matilha",
          "desc": "Vantagem em ataques contra uma criatura se pelo menos um aliado não Incapacitado estiver a até 1,5 m dela."
        }
      ],
      "actions": [
        {
          "name": "Lança",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 3,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6+1",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +3, alcance 1,5 m ou distância 6/18 m. Acerto: 4 (1d6 + 1) Perfurante."
        }
      ],
      "lore": "Soldados rasos e recrutas que lutam em formação contra ameaças cotidianas."
    },
    {
      "id": "mm24_stirge",
      "source": "MM 2024",
      "priority": 1,
      "name": "Stirge",
      "en": "Stirge",
      "size": "Miúdo",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/8",
      "ac": 13,
      "hp": 5,
      "hpFormula": "2d4",
      "initBonus": 3,
      "speed": {
        "walk": 3,
        "fly": 12
      },
      "attrs": {
        "FOR": 4,
        "DES": 16,
        "CON": 11,
        "INT": 2,
        "SAB": 8,
        "CAR": 6
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Floresta",
        "Planície",
        "Colina",
        "Montanha",
        "Pântano",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Probóscide",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Perfurante e gruda no alvo (não pode repetir Probóscide; alvo sofre 5 [2d4] Necrótico no início de cada turno do stirge; alvo ou aliado adjacente pode soltá-lo com uma ação)."
        }
      ],
      "lore": "Pragas voadoras sugadoras de sangue do tamanho de morcegos com probóscides longas como adagas."
    },
    /* === ENTREGA 04: Monster Manual 2024 (Apêndice A: Animais) === */
    {
      "id": "mm24_camel",
      "source": "MM 2024",
      "priority": 1,
      "name": "Camelo",
      "en": "Camel",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/8",
      "ac": 10,
      "hp": 17,
      "hpFormula": "2d10 + 6",
      "initBonus": -1,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 15,
        "DES": 8,
        "CON": 17,
        "INT": 2,
        "SAB": 11,
        "CAR": 5
      },
      "saves": {
        "CON": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 4 (1d4 + 2) Concussão."
        }
      ],
      "lore": "Animal de carga e montaria resistente adaptado a travessias áridas no deserto."
    },
    {
      "id": "mm24_giant_crab",
      "source": "MM 2024",
      "priority": 1,
      "name": "Caranguejo Gigante",
      "en": "Giant Crab",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/8",
      "ac": 15,
      "hp": 13,
      "hpFormula": "3d8",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 13,
        "DES": 13,
        "CON": 11,
        "INT": 1,
        "SAB": 9,
        "CAR": 3
      },
      "skills": {
        "Furtividade": 3
      },
      "senses": "Percepção às Cegas 9 m; Percepção passiva 9",
      "languages": "Nenhum",
      "habitats": [
        "Costa",
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        }
      ],
      "actions": [
        {
          "name": "Pinça",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d6+1",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 4 (1d6 + 1) Concussão; se Médio ou menor, fica Agarrado (CD 11 para escapar) por uma de duas pinças."
        }
      ],
      "lore": "Crustáceo gigante de praias e grutas marinhas com carapaça blindada e pinças fortes."
    },
    {
      "id": "mm24_venomous_snake",
      "source": "MM 2024",
      "priority": 1,
      "name": "Cobra Venenosa",
      "en": "Venomous Snake",
      "size": "Miúdo",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/8",
      "ac": 12,
      "hp": 5,
      "hpFormula": "2d4",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 2,
        "DES": 15,
        "CON": 11,
        "INT": 1,
        "SAB": 10,
        "CAR": 3
      },
      "senses": "Percepção às Cegas 3 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Costa",
        "Deserto",
        "Floresta",
        "Planície",
        "Colina",
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 4 (1d4 + 2) Perfurante mais 3 (1d6) Veneno."
        }
      ],
      "lore": "Víbora pequena e veloz cuja picada peçonhenta pode abater viajantes descuidados."
    },
    {
      "id": "mm24_giant_weasel",
      "source": "MM 2024",
      "priority": 1,
      "name": "Doninha Gigante",
      "en": "Giant Weasel",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/8",
      "ac": 13,
      "hp": 9,
      "hpFormula": "2d8",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "climb": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 17,
        "CON": 10,
        "INT": 4,
        "SAB": 12,
        "CAR": 5
      },
      "skills": {
        "Acrobacia": 5,
        "Percepção": 3,
        "Furtividade": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planície",
        "Colina"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 5 (1d4 + 3) Perfurante."
        }
      ],
      "lore": "Mustelídeo ágil e esguio de bosques e campos, às vezes treinado como montaria por povos pequenos."
    },
    {
      "id": "mm24_blood_hawk",
      "source": "MM 2024",
      "priority": 1,
      "name": "Falcão de Sangue",
      "en": "Blood Hawk",
      "size": "Pequeno",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/8",
      "ac": 12,
      "hp": 7,
      "hpFormula": "2d6",
      "initBonus": 2,
      "speed": {
        "walk": 3,
        "fly": 18
      },
      "attrs": {
        "FOR": 6,
        "DES": 14,
        "CON": 10,
        "INT": 3,
        "SAB": 14,
        "CAR": 5
      },
      "skills": {
        "Percepção": 6
      },
      "senses": "Percepção passiva 16",
      "languages": "Nenhum",
      "habitats": [
        "Ártico",
        "Costa",
        "Floresta",
        "Planície",
        "Colina",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Táticas de Matilha",
          "desc": "Vantagem em ataques contra uma criatura se pelo menos um aliado não Incapacitado estiver a até 1,5 m dela."
        }
      ],
      "actions": [
        {
          "name": "Bico",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 4 (1d4 + 2) Perfurante, ou 6 (1d8 + 2) se o alvo estiver Sangrando."
        }
      ],
      "lore": "Ave de rapina excessivamente agressiva conhecida por roubar gemas e atacar em bando presas feridas."
    },
    {
      "id": "mm24_mastiff",
      "source": "MM 2024",
      "priority": 1,
      "name": "Mastim",
      "en": "Mastiff",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/8",
      "ac": 12,
      "hp": 5,
      "hpFormula": "1d8 + 1",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 13,
        "DES": 14,
        "CON": 12,
        "INT": 3,
        "SAB": 12,
        "CAR": 7
      },
      "saves": {
        "SAB": 3
      },
      "skills": {
        "Percepção": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Colina",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d6+1",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 4 (1d6 + 1) Perfurante; se Médio ou menor, fica Caído."
        }
      ],
      "lore": "Cão de guarda e caça leal e forte, também usado como montaria por povos pequenos."
    },
    {
      "id": "mm24_mule",
      "source": "MM 2024",
      "priority": 1,
      "name": "Mula",
      "en": "Mule",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/8",
      "ac": 10,
      "hp": 11,
      "hpFormula": "2d8 + 2",
      "initBonus": 0,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 14,
        "DES": 10,
        "CON": 13,
        "INT": 2,
        "SAB": 10,
        "CAR": 5
      },
      "saves": {
        "FOR": 4
      },
      "senses": "Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Colina",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Besta de Carga",
          "desc": "Conta como um tamanho maior para determinar sua capacidade de carga."
        }
      ],
      "actions": [
        {
          "name": "Cascos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 4 (1d4 + 2) Concussão."
        }
      ],
      "lore": "Animal de carga incansável e de passo firme indispensável em expedições."
    },
    {
      "id": "mm24_pony",
      "source": "MM 2024",
      "priority": 1,
      "name": "Pônei",
      "en": "Pony",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/8",
      "ac": 10,
      "hp": 11,
      "hpFormula": "2d8 + 2",
      "initBonus": 0,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 15,
        "DES": 10,
        "CON": 13,
        "INT": 2,
        "SAB": 11,
        "CAR": 7
      },
      "saves": {
        "FOR": 4
      },
      "senses": "Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Planície",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [],
      "actions": [
        {
          "name": "Cascos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 4 (1d4 + 2) Concussão."
        }
      ],
      "lore": "Equino de menor estatura muito usado como montaria por povos pequenos e viajantes."
    },
    {
      "id": "mm24_giant_rat",
      "source": "MM 2024",
      "priority": 1,
      "name": "Rato Gigante",
      "en": "Giant Rat",
      "size": "Pequeno",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/8",
      "ac": 13,
      "hp": 7,
      "hpFormula": "2d6",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 7,
        "DES": 16,
        "CON": 11,
        "INT": 2,
        "SAB": 10,
        "CAR": 4
      },
      "saves": {
        "DES": 5
      },
      "skills": {
        "Percepção": 2
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Pântano",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Táticas de Matilha",
          "desc": "Vantagem em ataques contra uma criatura se pelo menos um aliado não Incapacitado estiver a até 1,5 m dela."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 5 (1d4 + 3) Perfurante."
        }
      ],
      "lore": "Roedor do tamanho de um cão que infesta porões, esgotos e masmorras em grupos."
    },
    {
      "id": "mm24_flying_snake",
      "source": "MM 2024",
      "priority": 1,
      "name": "Serpente Voadora",
      "en": "Flying Snake",
      "size": "Miúdo",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/8",
      "ac": 14,
      "hp": 5,
      "hpFormula": "2d4",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 18,
        "swim": 9
      },
      "attrs": {
        "FOR": 4,
        "DES": 15,
        "CON": 11,
        "INT": 2,
        "SAB": 12,
        "CAR": 5
      },
      "senses": "Percepção às Cegas 3 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Sobrevoo",
          "desc": "Não provoca ataques de oportunidade ao voar para fora do alcance de um inimigo."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1",
          "dmgType": "Perfurante",
          "extraDmg": "2d4 Veneno",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 1 Perfurante mais 5 (2d4) Veneno."
        }
      ],
      "lore": "Serpente alada e venenosa frequentemente treinada como mensageira rápida."
    },
    /* === ENTREGA 05: Mordenkainen Presents: Monsters of the Multiverse (Parte 1) === */
    {
      "id": "mpmm_boggle",
      "source": "MPMM",
      "priority": 2,
      "name": "Boggle",
      "en": "Boggle",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "1/8",
      "ac": 14,
      "hp": 18,
      "hpFormula": "4d6 + 4",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 18,
        "CON": 13,
        "INT": 6,
        "SAB": 12,
        "CAR": 7
      },
      "skills": {
        "Furtividade": 6,
        "Percepção": 5,
        "Prestidigitação": 6
      },
      "resistances": [
        "Fogo"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Silvestre",
      "habitats": [
        "Floresta",
        "Colina",
        "Subterrâneo",
        "Urbano",
        "Planar (Faéria)"
      ],
      "treasure": "Individual",
      "traits": [],
      "actions": [
        {
          "name": "Soco",
          "atkType": "Corpo a Corpo",
          "atkBonus": 1,
          "reach": "1,5 m",
          "dmg": "1d6-1",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +1, alcance 1,5 m. Acerto: 2 (1d6 − 1) Concussão."
        },
        {
          "name": "Poça de Óleo",
          "desc": "Cria poça de óleo não inflamável (terreno difícil 1 h) no espaço: Escorregadio (TR DES CD 11 ou Caído) ou Pegajoso (TR FOR CD 11 ou Contido; ação FOR CD 11 para soltar)."
        }
      ],
      "bonusActions": [
        {
          "name": "Óleo de Boggle",
          "desc": "Excreta Óleo Escorregadio (Vantagem em Acrobacia p/ escapar e passa por frestas Miúdas) ou Óleo Pegajoso (Vantagem em Atletismo p/ agarrar e Escalada Aracnídea)."
        },
        {
          "name": "Fenda Dimensional",
          "desc": "Cria fenda invisível em moldura/abertura (até 3 m) a 1,5 m ligando a ponto a até 9 m até o fim do próximo turno; só o boggle pode atravessá-la ou alcançar através dela."
        }
      ],
      "lore": "Feérico travesso nascido da solidão que excreta óleos escorregadios ou pegajosos e abre fendas espaciais em molduras."
    },
    /* === ENTREGA 07: Mordenkainen Presents: Monsters of the Multiverse (Parte 3) === */
    {
      "id": "mpmm_dolphin",
      "source": "MPMM",
      "priority": 2,
      "name": "Golfinho",
      "en": "Dolphin",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/8",
      "ac": 12,
      "hp": 11,
      "hpFormula": "2d8 + 2",
      "initBonus": 1,
      "speed": {
        "walk": 0,
        "swim": 18
      },
      "attrs": {
        "FOR": 14,
        "DES": 13,
        "CON": 13,
        "INT": 6,
        "SAB": 12,
        "CAR": 7
      },
      "skills": {
        "Percepção": 3
      },
      "senses": "Percepção às Cegas 18 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Costa",
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Prender a Respiração",
          "desc": "Pode prender a respiração por 20 minutos."
        }
      ],
      "actions": [
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Concussão, mais 3 (1d6) se nadou 9 m+ em linha reta antes."
        }
      ],
      "lore": "Mamífero marinho inteligente e sociável que frequentemente protege náufragos e nadadores de tubarões."
    },
    {
      "id": "mpmm_young_kruthik",
      "source": "MPMM",
      "priority": 2,
      "name": "Krutik Jovem",
      "en": "Young Kruthik",
      "size": "Pequeno",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/8",
      "ac": 16,
      "hp": 9,
      "hpFormula": "2d6 + 2",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "burrow": 3,
        "climb": 9
      },
      "attrs": {
        "FOR": 13,
        "DES": 16,
        "CON": 13,
        "INT": 4,
        "SAB": 10,
        "CAR": 6
      },
      "skills": {
        "Percepção": 4
      },
      "senses": "Visão no Escuro 9 m, Sentido Sísmico 18 m; Percepção passiva 14",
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
          "desc": "Cava através de rocha sólida com metade do deslocamento de escavação, deixando túnel de 70 cm."
        }
      ],
      "actions": [
        {
          "name": "Punhalada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 5 (1d4 + 3) Perfurante."
        }
      ],
      "lore": "Réptil quitinoso escavador atraído por fontes de calor que caça em colmeias subterrâneas."
    },
    /* === ENTREGA 08: Mordenkainen Presents: Monsters of the Multiverse (Parte 4) === */
    {
      "id": "mpmm_neogi_hatchling",
      "source": "MPMM",
      "priority": 2,
      "name": "Filhote de Neogi",
      "en": "Neogi Hatchling",
      "size": "Miúdo",
      "type": "Aberração",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "1/8",
      "ac": 11,
      "hp": 7,
      "hpFormula": "3d4",
      "initBonus": 1,
      "speed": {
        "walk": 6,
        "climb": 6
      },
      "attrs": {
        "FOR": 3,
        "DES": 13,
        "CON": 10,
        "INT": 6,
        "SAB": 10,
        "CAR": 9
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Colina",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Fortitude Mental",
          "desc": "Vantagem em salvaguardas contra ser Enfeitiçado ou Amedrontado e imune a sono mágico."
        },
        {
          "name": "Escalada Aracnídea",
          "desc": "Pode escalar superfícies difíceis, inclusive tetos, sem teste de atributo."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d4+1",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Veneno",
          "save": "CON CD 10",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 3 (1d4 + 1) Perfurante mais 3 (1d6) Veneno; TR CON CD 10 ou Envenenado por 1 min (repete TR ao fim do turno)."
        }
      ],
      "lore": "Recém-nascido voraz e canibal dos escravocratas aracnídeos neogi."
    },
    /* === ENTREGA 09: Mordenkainen Presents: Monsters of the Multiverse (Parte 5 — Final) === */
    {
      "id": "mpmm_xvart",
      "source": "MPMM",
      "priority": 2,
      "name": "Xavarte",
      "en": "Xvart",
      "size": "Pequeno",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "1/8",
      "ac": 13,
      "hp": 7,
      "hpFormula": "2d6",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 14,
        "CON": 10,
        "INT": 8,
        "SAB": 7,
        "CAR": 7
      },
      "skills": {
        "Furtividade": 4
      },
      "senses": "Visão no Escuro 9 m; Percepção passiva 8",
      "languages": "Abissal",
      "habitats": [
        "Colina",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Língua de Raxivort",
          "desc": "Comunica-se com ratos e morcegos (comuns e gigantes)."
        }
      ],
      "actions": [
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Perfurante (se aliado estiver a 1,5 m do alvo Médio ou menor, pode empurrar 1,5 m)."
        },
        {
          "name": "Funda",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "9/36 m",
          "dmg": "1d4+2",
          "dmgType": "Concussão",
          "desc": "Ataque à Distância: +4, alcance 9/36 m. Acerto: 4 (1d4 + 2) Concussão."
        }
      ],
      "bonusActions": [
        {
          "name": "Astúcia Baixa",
          "desc": "Realiza a ação Desengajar."
        }
      ],
      "lore": "Criatura azulada, covarde e gananciosa gerada à imagem do semideus fugitivo Raxivort que conversa com ratos e morcegos."
    },
    /* === ENTREGA 10: MToF Exclusivo + Tome of Beasts (Parte 1) === */
    {
      "id": "tob_wharfling",
      "source": "ToB",
      "priority": 4,
      "name": "Besta do Cais",
      "en": "Wharfling",
      "size": "Miúdo",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/8",
      "ac": 13,
      "hp": 6,
      "hpFormula": "4d4 - 4",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "climb": 9,
        "swim": 6
      },
      "attrs": {
        "FOR": 4,
        "DES": 16,
        "CON": 8,
        "INT": 2,
        "SAB": 12,
        "CAR": 8
      },
      "skills": {
        "Percepção": 3,
        "Prestidigitação": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Costa",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 5 (1d4 + 3) Perfurante e Agarrado (CD 10; Mordida acerta automaticamente enquanto agarrado)."
        }
      ],
      "bonusActions": [
        {
          "name": "Larápio",
          "desc": "Com alvo agarrado, faz Prestidigitação CD 10 + mod. DES do alvo para roubar pequeno objeto metálico e fugir."
        }
      ],
      "lore": "Caçador costeiro noturno sem pelos e ladrão compulsivo de quinquilharias metálicas."
    },
    /* === ENTREGA 11: Tome of Beasts (Parte 2) === */
    {
      "id": "tob_cikavak",
      "source": "ToB",
      "priority": 4,
      "name": "Cicavaque",
      "en": "Cikavak",
      "size": "Miúdo",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1/8",
      "ac": 12,
      "hp": 17,
      "hpFormula": "7d4",
      "initBonus": 2,
      "speed": {
        "walk": 3,
        "fly": 12
      },
      "attrs": {
        "FOR": 4,
        "DES": 15,
        "CON": 10,
        "INT": 12,
        "SAB": 12,
        "CAR": 4
      },
      "skills": {
        "Furtividade": 6,
        "Percepção": 5
      },
      "resistances": [
        "Ácido",
        "Fogo",
        "Veneno"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Entende Comum, Telepatia (toque)",
      "habitats": [
        "Floresta",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 4 (1d4 + 2) Perfurante."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Sabedoria, CD 11, sem componentes materiais. À vontade: Falar com Animais. 1/dia: Silêncio."
        }
      ],
      "lore": "Pássaro feérico desajeitado invocado por ritual folclórico com bolsa ventral capaz de transportar até 2 litros de poções ou ácido."
    },
    /* === ENTREGA 13: Tome of Beasts (Parte 4) === */
    {
      "id": "tob_stryx",
      "source": "ToB",
      "priority": 4,
      "name": "Estrigídea",
      "en": "Stryx",
      "size": "Miúdo",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1/8",
      "ac": 13,
      "hp": 10,
      "hpFormula": "4d4",
      "initBonus": 3,
      "speed": {
        "walk": 3,
        "fly": 18
      },
      "attrs": {
        "FOR": 3,
        "DES": 17,
        "CON": 11,
        "INT": 8,
        "SAB": 15,
        "CAR": 6
      },
      "skills": {
        "Furtividade": 5,
        "Percepção": 4
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 14",
      "languages": "Comum, Élfico",
      "habitats": [
        "Floresta",
        "Urbano",
        "Planar (Sombral)"
      ],
      "treasure": "Nenhum",
      "tags": [
        "familiar"
      ],
      "traits": [
        {
          "name": "Aparência Falsa",
          "desc": "Indistinguível de coruja comum até abrir o bico."
        },
        {
          "name": "Sobrevoo",
          "desc": "Não provoca ataques de oportunidade ao voar para fora de alcance."
        },
        {
          "name": "Audição e Visão Aguçadas",
          "desc": "Vantagem em Percepção por audição ou visão."
        }
      ],
      "actions": [
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 1 Cortante."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Sabedoria, sem componentes. 3/dia: Compreender Idiomas."
        }
      ],
      "lore": "Coruja sombria de dentes humanos criada pelo Rei Enluarado que atua como espiã, tradutora e familiar de conjuradores."
    },
    /* === ENTREGA 15: Tome of Beasts (Parte 6) === */
    {
      "id": "tob_shroud",
      "source": "ToB",
      "priority": 4,
      "name": "Mortalha",
      "en": "Shroud",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1/8",
      "ac": 13,
      "hp": 9,
      "hpFormula": "2d8",
      "initBonus": 1,
      "speed": {
        "walk": 0,
        "fly": 9
      },
      "attrs": {
        "FOR": 4,
        "DES": 13,
        "CON": 10,
        "INT": 2,
        "SAB": 10,
        "CAR": 8
      },
      "skills": {
        "Furtividade": 3
      },
      "vulnerabilities": [
        "Radiante"
      ],
      "resistances": [
        "Ácido",
        "Elétrico",
        "Frio",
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
        "Amedrontado",
        "Caído",
        "Contido",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Comum",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Amorfo / Evolução para Sombra",
          "desc": "Passa por 2,5 cm; ao causar 12 de dano acumulado transforma-se imediatamente em uma Sombra."
        },
        {
          "name": "Fraqueza pela Luz Solar",
          "desc": "Sob luz solar, Desvantagem em ataques, testes e salvaguardas."
        }
      ],
      "actions": [
        {
          "name": "Dreno de Força",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d4+1",
          "dmgType": "Necrótico",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 3 (1d4 + 1) Necrótico e reduz FOR em metade do dano (0 FOR mata e ergue Sombra em 1d4 h)."
        }
      ],
      "bonusActions": [
        {
          "name": "Furtividade de Mortalha",
          "desc": "Em meia-luz ou escuridão, realiza Esconder-se."
        }
      ],
      "lore": "Espírito sombrio fraco que evolui imediatamente para uma Sombra completa ao causar 12 pontos de dano acumulados."
    },
    /* === ENTREGA 17: Tome of Beasts 2 (Parte 1) === */
    {
      "id": "tob2_sniffer_beetle",
      "source": "ToB2",
      "priority": 5,
      "name": "Besouro Farejador",
      "en": "Sniffer Beetle",
      "size": "Pequeno",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/8",
      "ac": 12,
      "hp": 5,
      "hpFormula": "1d6 + 2",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "fly": 3
      },
      "attrs": {
        "FOR": 13,
        "DES": 10,
        "CON": 14,
        "INT": 3,
        "SAB": 12,
        "CAR": 7
      },
      "skills": {
        "Percepção": 5
      },
      "senses": "Visão no Escuro 9 m; Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "tags": [
        "familiar"
      ],
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d4+1",
          "dmgType": "Perfurante",
          "desc": "Acerto: 3 (1d4 + 1) Perfurante."
        }
      ],
      "lore": "Besouro dócil de antenas emplumadas treinado no Submundo e invocado como familiar por seu olfato excepcional."
    },
    /* === ENTREGA 18: Tome of Beasts 2 (Parte 2) === */
    {
      "id": "tob2_compsognathus",
      "source": "ToB2",
      "priority": 5,
      "name": "Compsognato",
      "en": "Compsognathus",
      "size": "Miúdo",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/8",
      "ac": 12,
      "hp": 10,
      "hpFormula": "3d4 + 3",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 6,
        "DES": 14,
        "CON": 12,
        "INT": 4,
        "SAB": 10,
        "CAR": 5
      },
      "skills": {
        "Percepção": 2,
        "Furtividade": 6
      },
      "senses": "Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "tags": [
        "familiar"
      ],
      "traits": [
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Camuflagem em Planícies",
          "desc": "Vantagem em Furtividade em grama alta."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 4 (1d4 + 2) Perfurante."
        }
      ],
      "lore": "Pequeno dinossauro carnívoro ágil criado em bandos por kobolds e procurado como familiar de camuflagem na relva."
    },
    /* === ENTREGA 19: Tome of Beasts 2 (Parte 3) === */
    {
      "id": "tob2_pixies_umbrella",
      "source": "ToB2",
      "priority": 5,
      "name": "Guarda-Chuva de Pixie",
      "en": "Pixie's Umbrella",
      "size": "Pequeno",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/8",
      "ac": 7,
      "hp": 10,
      "hpFormula": "4d4",
      "initBonus": -3,
      "speed": {
        "walk": 1.5
      },
      "attrs": {
        "FOR": 1,
        "DES": 5,
        "CON": 10,
        "INT": 1,
        "SAB": 5,
        "CAR": 1
      },
      "conditionImmunities": [
        "Cego",
        "Surdo",
        "Amedrontado"
      ],
      "senses": "Percepção às Cegas 9 m (cego além disso); Percepção passiva 7",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aparência Falsa",
          "desc": "Imóvel parece fungo comum."
        }
      ],
      "actions": [
        {
          "name": "Piruetar",
          "save": "CON CD 10",
          "dmg": "2d4",
          "dmgType": "Veneno",
          "desc": "Raio 1,5 m: TR CON CD 10 ou 5 (2d4) Veneno (falha por 5+: Envenenado até fim do próx. turno; metade em sucesso)."
        }
      ],
      "reactions": [
        {
          "name": "Flutuar",
          "desc": "Ao sentir movimento a 9 m, infla o chapéu e voa 6 m para longe sem provocar oportunidades."
        }
      ],
      "lore": "Cogumelo subterrâneo de chapéu púrpura achatado que infla de ar para planar em colônias migratórias."
    },
    /* === ENTREGA 20: Tome of Beasts 2 (Parte 4) === */
    {
      "id": "tob2_ice_bogie",
      "source": "ToB2",
      "priority": 5,
      "name": "Duende do Gelo",
      "en": "Ice Bogie",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "1/8",
      "ac": 12,
      "hp": 10,
      "hpFormula": "3d6",
      "initBonus": 2,
      "speed": {
        "walk": 7.5
      },
      "attrs": {
        "FOR": 7,
        "DES": 14,
        "CON": 10,
        "INT": 8,
        "SAB": 7,
        "CAR": 12
      },
      "saves": {
        "DES": 4
      },
      "skills": {
        "Prestidigitação": 4,
        "Furtividade": 4
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "immunities": [
        "Frio",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Petrificado",
        "Envenenado",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 9 m; Percepção passiva 8",
      "languages": "Primordial",
      "habitats": [
        "Ártico",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        }
      ],
      "actions": [
        {
          "name": "Punho de Pingente",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+1",
          "dmgType": "Frio",
          "desc": "Acerto: 1 Concussão mais 2 (1d4) Frio."
        },
        {
          "name": "Granizo Rancoroso",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "9/36 m",
          "dmg": "1d4",
          "dmgType": "Frio",
          "desc": "Acerto: 2 (1d4) Frio e -3 m deslocamento até fim do próx. turno."
        }
      ],
      "bonusActions": [
        {
          "name": "Fuga Ágil",
          "desc": "Realiza Desengajar ou Esconder-se."
        }
      ],
      "reactions": [
        {
          "name": "Auxílio Gelado (1/Dia)",
          "desc": "Quando outro duende do gelo a 9 m cai a 0 PV, perde 3 (1d6) PV e cura o aliado no mesmo valor."
        }
      ],
      "lore": "Feérico travesso coberto de geada que vandaliza aldeias invernais em bandos e doa parte de sua vida para reerguer companheiros."
    },
    {
      "id": "tob2_gorao_ka",
      "source": "ToB2",
      "priority": 5,
      "name": "Gorao-ka",
      "en": "Gorao-ka",
      "size": "Miúdo",
      "type": "Feérico",
      "tag": "Kami",
      "alignment": "Neutro e Bom",
      "cr": "1/8",
      "ac": 13,
      "hp": 17,
      "hpFormula": "5d4 + 5",
      "initBonus": 0,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 13,
        "DES": 11,
        "CON": 13,
        "INT": 15,
        "SAB": 17,
        "CAR": 15
      },
      "senses": "Percepção passiva 13",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Urbano",
        "Planície"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Ouro de Tolo / Fonte de Prata",
          "desc": "Quem rouba suas bolsas perde 1d20 po/bolsa a cada descanso longo até doar o dobro; ao morrer explode em prata (1,5 m, TR DES CD 12 ou 2d6 Concussão nos atacantes)."
        }
      ],
      "actions": [
        {
          "name": "Saco de Moedas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d4+1",
          "dmgType": "Concussão",
          "desc": "Acerto: 3 (1d4 + 1) Concussão."
        },
        {
          "name": "Achar uma Moeda (Recarga 5–6)",
          "desc": "Joga moeda de cobre a 1,5 m: aliado que pega ganha +1d6 em 1 rolagem em 1 h (ou passa a outro concedendo o maior de 2d6 em 8 h)."
        }
      ],
      "lore": "Pequeno kami benevolente da boa fortuna que recompensa oferendas em santuários de bairro e amaldiçoa ladrões fazendo seu ouro sumir."
    },
    /* === ENTREGA 22: Tome of Beasts 2 (Parte 5) === */
    {
      "id": "tob2_lymarien",
      "source": "ToB2",
      "priority": 5,
      "name": "Lymarien",
      "en": "Lymarien",
      "size": "Miúdo",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "1/8",
      "ac": 13,
      "hp": 5,
      "hpFormula": "2d4",
      "initBonus": 3,
      "speed": {
        "walk": 1.5,
        "fly": 15
      },
      "attrs": {
        "FOR": 1,
        "DES": 17,
        "CON": 10,
        "INT": 7,
        "SAB": 13,
        "CAR": 11
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Silvestre",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "tags": [
        "familiar"
      ],
      "traits": [
        {
          "name": "Mergulho Distrator / Falar com Feras",
          "desc": "Mover 6 m+ antes de Garra distrai o alvo (TR SAB CD 11); comunica-se com bestas."
        }
      ],
      "actions": [
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 5 (1d4 + 3) Cortante (após mover 6 m+: TR SAB CD 11 ou Desv. no próx. ataque/teste)."
        }
      ],
      "lore": "Minúsculo feérico com corpo de falcão, asas de borboleta e cabeça élfica que protege filhotes e pode servir conjuradores benignos como familiar."
    },
    /* === ENTREGA 23: Tome of Beasts 2 (Parte 7 + Apêndice) === */
    {
      "id": "tob2_wicked_skull",
      "source": "ToB2",
      "priority": 5,
      "name": "Crânio Travesso",
      "en": "Wicked Skull",
      "size": "Miúdo",
      "type": "Monstruosidade",
      "tag": "Metamorfo",
      "alignment": "Caótico e Neutro",
      "cr": "1/8",
      "ac": 13,
      "hp": 7,
      "hpFormula": "2d4 + 2",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 6,
        "DES": 16,
        "CON": 13,
        "INT": 11,
        "SAB": 12,
        "CAR": 14
      },
      "skills": {
        "Enganação": 4,
        "Intuição": 3,
        "Persuasão": 4,
        "Furtividade": 5
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 11",
      "languages": "Comum",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "tags": [
        "familiar"
      ],
      "traits": [
        {
          "name": "Aparência Falsa / Piadista",
          "desc": "Imóvel como objeto parece comum; Vantagem em Enganação/Persuasão quando inclui piada, enigma ou escárnio (compartilhado com mestre familiar a 3 m)."
        }
      ],
      "actions": [
        {
          "name": "Pseudópode",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 5 (1d4 + 3) Concussão."
        },
        {
          "name": "Zombaria Mesquinha",
          "save": "SAB CD 11",
          "desc": "Alvo a 18 m que o ouça: TR SAB CD 11 ou Desvantagem no próx. ataque até fim do próx. turno."
        },
        {
          "name": "Metamorfo",
          "desc": "Alterna entre um objeto Miúdo (geralmente um crânio) e sua forma amorfa real."
        }
      ],
      "lore": "Metamorfo brincalhão que se disfarça de crânio falante para pregar peças, dar instruções erradas e servir conjuradores bem-humorados como familiar."
    },
    {
      "id": "tob2_fennec_fox",
      "source": "ToB2",
      "priority": 5,
      "name": "Raposa-Feneco",
      "en": "Fennec Fox",
      "size": "Miúdo",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/8",
      "ac": 11,
      "hp": 7,
      "hpFormula": "2d4 + 2",
      "initBonus": 1,
      "speed": {
        "walk": 12,
        "burrow": 1.5
      },
      "attrs": {
        "FOR": 6,
        "DES": 12,
        "CON": 12,
        "INT": 2,
        "SAB": 14,
        "CAR": 10
      },
      "skills": {
        "Furtividade": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "tags": [
        "familiar"
      ],
      "traits": [
        {
          "name": "Audição e Visão Aguçadas",
          "desc": "Vantagem em testes de Percepção que dependam da audição ou visão."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d4+1",
          "dmgType": "Perfurante",
          "desc": "Acerto: 3 (1d4 + 1) Perfurante."
        }
      ],
      "lore": "Pequeno canídeo orelhudo de desertos e cavernas rasas disponível como familiar."
    },
    /* === ENTREGA 25: Tome of Beasts 3 (Parte 2) === */
    {
      "id": "tob3_climbing_vine",
      "source": "ToB3",
      "priority": 6,
      "name": "Vinha Escaladora",
      "en": "Climbing Vine",
      "size": "Médio",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/8",
      "ac": 11,
      "hp": 13,
      "hpFormula": "2d8 + 4",
      "initBonus": -2,
      "speed": {
        "walk": 3,
        "climb": 3
      },
      "attrs": {
        "FOR": 13,
        "DES": 7,
        "CON": 15,
        "INT": 1,
        "SAB": 7,
        "CAR": 1
      },
      "skills": {
        "Atletismo": 3,
        "Furtividade": 0
      },
      "immunities": [
        "Psíquico"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Exaustão",
        "Amedrontado",
        "Caído"
      ],
      "senses": "Percepção às Cegas 6 m; Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Orvalho Digestivo / Forma Flexível",
          "desc": "2 (1d4) Ácido no início do turno de quem está agarrado; passa por frestas de 15 cm."
        }
      ],
      "actions": [
        {
          "name": "Vinha de Orvalho",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "0",
          "dmgType": "Ácido",
          "desc": "Acerto: Agarrado (CD 11; 2 vinhas; 2 [1d4] Ácido no início do turno agarrado)."
        },
        {
          "name": "Espremer",
          "save": "FOR CD 11",
          "dmg": "2d4",
          "dmgType": "Concussão",
          "desc": "Cada criatura agarrada faz TR FOR CD 11 ou sofre 5 (2d4) Concussão."
        }
      ],
      "reactions": [
        {
          "name": "Retaliação Agarradora",
          "desc": "Ao ser atingida corpo a corpo a 1,5 m, faz uma Vinha de Orvalho contra o atacante."
        }
      ],
      "lore": "Planta carnívora alpina de orvalho ácido cultivada como armadilha viva e colhida por alquimistas."
    },
    /* === ENTREGA 30: Creature Codex Revised (Parte 1) === */
    {
      "id": "cc_bookkeeper",
      "source": "CC",
      "priority": 7,
      "name": "Guarda-Livros",
      "en": "Bookkeeper",
      "size": "Miúdo",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/8",
      "ac": 12,
      "hp": 7,
      "hpFormula": "3d4",
      "initBonus": 2,
      "speed": {
        "walk": 6,
        "fly": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 14,
        "CON": 10,
        "INT": 6,
        "SAB": 8,
        "CAR": 3
      },
      "skills": {
        "Percepção": 1,
        "Furtividade": 4
      },
      "immunities": [
        "Frio ou Fogo (criação)",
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
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 11",
      "languages": "Entende os idiomas do criador, mas não fala",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Vinculado ao Livro / Desintegrar",
          "desc": "Vantagem em tudo com criador a 18 m; perde 1 PV máx./min a >18 m do livro; se morrer destrói o livro."
        }
      ],
      "actions": [
        {
          "name": "Respingo de Tinta",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "6 m",
          "dmg": "1d6",
          "dmgType": "Veneno",
          "save": "DES CD 13",
          "desc": "Acerto: 3 (1d6) Veneno; TR DES CD 13 ou Cego 1 turno."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1",
          "dmgType": "Perfurante",
          "extraDmg": "1 Veneno",
          "desc": "Acerto: 1 Perfurante mais 1 Veneno."
        },
        {
          "name": "Páginas Elusivas",
          "desc": "Dentro do livro, torna livro e si mesmo Invisíveis (concentração)."
        }
      ],
      "bonusActions": [
        {
          "name": "Entrelinhas",
          "desc": "Salta para dentro do livro a até 9 m (voo 9 m nas páginas, parece tinta comum)."
        }
      ],
      "lore": "Constructo minúsculo de tinta vinculado a um grimório que espirra tinta nos olhos de intrusos e se desintegra junto com o livro ao morrer."
    },
    {
      "id": "cc_clockwork_servant",
      "source": "CC",
      "priority": 7,
      "name": "Servo Mecânico",
      "en": "Clockwork Servant",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/8",
      "ac": 11,
      "hp": 22,
      "hpFormula": "4d8 + 4",
      "initBonus": 1,
      "speed": {
        "walk": 7.5
      },
      "attrs": {
        "FOR": 14,
        "DES": 12,
        "CON": 13,
        "INT": 8,
        "SAB": 12,
        "CAR": 7
      },
      "skills": {
        "Adestrar Animais": 3,
        "Investigação": 3,
        "Percepção": 5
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Comum",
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
          "name": "Criado Doméstico",
          "desc": "Conjura Consertar e Prestidigitação Arcana à vontade sem componentes."
        }
      ],
      "actions": [
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Concussão",
          "desc": "Acerto: 5 (1d6 + 2) Concussão."
        }
      ],
      "lore": "Mordomo autômato equipado com engrenagens de etiqueta que serve bebidas, conversa educadamente e desenvolve emoções se não for reiniciado."
    },
    /* === ENTREGA 32: Creature Codex Revised (Parte 3) === */
    {
      "id": "cc_giant_moth",
      "source": "CC",
      "priority": 7,
      "name": "Mariposa Gigante",
      "en": "Giant Moth",
      "size": "Pequeno",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/8",
      "ac": 11,
      "hp": 7,
      "hpFormula": "2d6",
      "initBonus": 1,
      "speed": {
        "walk": 7.5,
        "fly": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 12,
        "CON": 10,
        "INT": 3,
        "SAB": 10,
        "CAR": 7
      },
      "skills": {
        "Percepção": 2,
        "Furtividade": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Antenas",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        }
      ],
      "actions": [
        {
          "name": "Probóscide",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d6+1",
          "dmgType": "Perfurante",
          "desc": "Acerto: 4 (1d6 + 1) Perfurante."
        },
        {
          "name": "Asas Empoeiradas (1/Dia)",
          "save": "CON CD 10",
          "desc": "Raio 3 m: TR CON CD 10 ou Cego 1 turno."
        }
      ],
      "lore": "Mariposa do tamanho de um cão com estampas intimidadoras nas asas que libera nuvens cegantes de pó."
    },
    /* === ENTREGA 33: Creature Codex Revised (Parte 4) === */
    {
      "id": "cc_leonino",
      "source": "CC",
      "priority": 7,
      "name": "Leonino",
      "en": "Leonino",
      "size": "Miúdo",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/8",
      "ac": 13,
      "hp": 13,
      "hpFormula": "3d4 + 6",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 12
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 14,
        "INT": 8,
        "SAB": 8,
        "CAR": 12
      },
      "saves": {
        "DES": 5,
        "SAB": 1
      },
      "skills": {
        "Percepção": 1,
        "Persuasão": 3,
        "Furtividade": 5
      },
      "senses": "Visão no Escuro 9 m; Percepção passiva 11",
      "languages": "Élfico",
      "habitats": [
        "Urbano",
        "Costa",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "tags": [
        "familiar"
      ],
      "traits": [
        {
          "name": "Sobrevoo",
          "desc": "Não provoca ataques de oportunidade ao voar para fora do alcance inimigo."
        },
        {
          "name": "Evasão / Asas Silenciosas",
          "desc": "Evasão; Vantagem em Furtividade voando em florestas e áreas urbanas."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Cortante",
          "save": "SAB CD 10",
          "desc": "Acerto: 5 (1d4 + 3) Cortante; 1ª vez em 24 h força TR SAB CD 10 ou Enfeitiçado 1 h."
        }
      ],
      "lore": "Gato de asas de coruja sarcástico e altivo muito apreciado em cortes élficas e portos, podendo servir como familiar (compartilha Evasão a 3 m)."
    },
    /* === FECHAMENTO FINAL DO ARQUIVO (LOTE 7 CONCLUÍDO) === */
  ];

  monApi.registerMonsters(ND_1_8_MONSTROS);
})(typeof window !== "undefined" ? window : globalThis);
