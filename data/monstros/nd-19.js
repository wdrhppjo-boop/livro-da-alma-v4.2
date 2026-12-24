/* ============================================================================
   LIVRO DA ALMA v5.0 — BESTIÁRIO OFICIAL: ND 19
   Arquivo: data/monstros/nd-19.js
   [PARCIAL — AGUARDANDO PRÓXIMAS ENTREGAS E RODAPÉ FINAL]
   ============================================================================ */

(function (global) {
  "use strict";

  const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO;
  if (!monApi) return;

  const ND_19_MONSTROS = [
    /* === ENTREGA 01: Monster Manual 2024 (Partes 1 e 2) === */
    {
      "id": "mm24_balor",
      "source": "MM2024",
      "priority": 1,
      "name": "Balor",
      "en": "Balor",
      "size": "Enorme",
      "type": "Ínfero",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "19",
      "ac": 19,
      "hp": 300,
      "hpFormula": "24d12 + 144",
      "initBonus": 14,
      "speed": {
        "walk": 12,
        "fly": 24
      },
      "attrs": {
        "FOR": 26,
        "DES": 15,
        "CON": 22,
        "INT": 20,
        "SAB": 16,
        "CAR": 22
      },
      "saves": {
        "CON": 12,
        "SAB": 9
      },
      "skills": {
        "Percepção": 9
      },
      "resistances": [
        "Frio",
        "Elétrico"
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
      "senses": "Visão Verdadeira 36 m; Percepção passiva 19",
      "languages": "Abissal; telepatia 36 m",
      "habitats": [
        "Planos (Abismo)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Agonia Mortal",
          "desc": "O balor explode ao morrer. TR DES CD 20, emanação de 9 m. Falha: 31 (9d6) Fogo mais 31 (9d6) Energia (metade em sucesso). Se morrer fora do Abismo, ganha um novo corpo instantaneamente no Abismo com todos os seus PV."
        },
        {
          "name": "Aura de Fogo",
          "desc": "Ao final de cada turno do balor, cada criatura em uma emanação de 1,5 m sofre 13 (3d8) Fogo."
        },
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
          "desc": "Realiza um ataque de Chicote Flamejante e um de Lâmina Relampejante."
        },
        {
          "name": "Chicote Flamejante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "9 m",
          "dmg": "3d6+8",
          "dmgType": "Energia",
          "extraDmg": "5d6 Fogo",
          "desc": "Ataque Corpo a Corpo: +14, alcance 9 m. Acerto: 18 (3d6 + 8) Energia mais 17 (5d6) Fogo. Se Enorme ou menor, o balor puxa o alvo até 7,5 m em sua direção e o derruba Caído."
        },
        {
          "name": "Lâmina Relampejante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "3 m",
          "dmg": "3d8+8",
          "dmgType": "Energia",
          "extraDmg": "4d10 Elétrico",
          "desc": "Ataque Corpo a Corpo: +14, alcance 3 m. Acerto: 21 (3d8 + 8) Energia mais 22 (4d10) Elétrico, e o alvo não pode usar Reações até o início do próximo turno do balor."
        }
      ],
      "bonusActions": [
        {
          "name": "Teleporte",
          "desc": "Teleporta a si mesmo ou a um demônio voluntário a até 3 m por até 18 m para um espaço desocupado visível."
        }
      ],
      "lore": "Generais demoníacos alados de fúria avassaladora, armados com chicotes de fogo e espadas de relâmpago."
    },
    /* === ENTREGA 05: Mordenkainen Presents: Monsters of the Multiverse (Parte 1) === */
    {
      "id": "mpmm_red_abishai",
      "source": "MPMM",
      "priority": 2,
      "name": "Abishai Vermelho",
      "en": "Red Abishai",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "19",
      "ac": 22,
      "hp": 289,
      "hpFormula": "34d8 + 136",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 15
      },
      "attrs": {
        "FOR": 23,
        "DES": 16,
        "CON": 19,
        "INT": 14,
        "SAB": 15,
        "CAR": 19
      },
      "saves": {
        "FOR": 12,
        "CON": 10,
        "SAB": 8
      },
      "skills": {
        "Intimidação": 10,
        "Percepção": 8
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
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 18",
      "languages": "Dracônico, Infernal, Telepatia 36 m",
      "habitats": [
        "Montanha",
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
          "desc": "Faz um ataque de Mordida e um de Garra, e pode usar Presença Aterradora ou Incitar Fanatismo."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "1,5 m",
          "dmg": "3d10+6",
          "dmgType": "Perfurante",
          "extraDmg": "7d10 Fogo",
          "desc": "Ataque Corpo a Corpo: +12, alcance 1,5 m. Acerto: 22 (3d10 + 6) Perfurante mais 38 (7d10) Fogo."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "1,5 m",
          "dmg": "2d10+6",
          "dmgType": "Energia",
          "extraDmg": "2d10 Fogo",
          "desc": "Ataque Corpo a Corpo: +12, alcance 1,5 m. Acerto: 17 (2d10 + 6) Energia mais 11 (2d10) Fogo."
        },
        {
          "name": "Presença Aterradora",
          "save": "SAB CD 18",
          "desc": "Criaturas à escolha a até 36 m: TR SAB CD 18 ou Amedrontadas por 1 min (repete TR ao fim do turno; imune 24h após passar)."
        },
        {
          "name": "Incitar Fanatismo",
          "desc": "Até quatro criaturas a até 18 m que o vejam ganham Vantagem em ataques e imunidade a Amedrontado até o início do próximo turno do abishai."
        },
        {
          "name": "Poder da Rainha dos Dragões",
          "save": "CAR CD 18",
          "desc": "Alveja um dragão visível a até 36 m: TR CAR CD 18 (Desvantagem para dragões cromáticos) ou fica Enfeitiçado por 1 hora."
        }
      ],
      "lore": "Comandante supremo entre os abishais, capaz de liderar exércitos infernais e submeter dragões cromáticos."
    },
    {
      "id": "mpmm_bael",
      "source": "MPMM",
      "priority": 2,
      "name": "Bael",
      "en": "Bael",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "19",
      "ac": 18,
      "hp": 189,
      "hpFormula": "18d10 + 90",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 24,
        "DES": 17,
        "CON": 20,
        "INT": 21,
        "SAB": 24,
        "CAR": 24
      },
      "saves": {
        "DES": 9,
        "CON": 11,
        "INT": 11,
        "CAR": 13
      },
      "skills": {
        "Intimidação": 13,
        "Percepção": 13,
        "Persuasão": 13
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
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 23",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Planar (Nove Infernos)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Pavor",
          "desc": "Não-diabo que inicie turno a até 3 m faz TR SAB CD 22 ou fica Amedrontado até o início do próximo turno."
        },
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Regeneração",
          "desc": "Recupera 20 PV no início do turno (bloqueado se sofrer Frio ou Radiante; só morre iniciando turno com 0 PV sem regenerar)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Maça Estrela Infernal."
        },
        {
          "name": "Maça Estrela Infernal",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "6 m",
          "dmg": "2d8+7",
          "dmgType": "Energia",
          "extraDmg": "2d8 Necrótico",
          "desc": "Ataque Corpo a Corpo: +13, alcance 6 m. Acerto: 16 (2d8 + 7) Energia mais 9 (2d8) Necrótico."
        },
        {
          "name": "Comando Infernal",
          "desc": "Aliados a até 18 m não podem ser Enfeitiçados ou Amedrontados até o fim do próximo turno de Bael."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 21, sem componentes materiais. À vontade: Alterar-se (Médio), Detectar Magia, Enfeitiçar Pessoa, Invisibilidade, Imagem Maior. 3/dia cada: Dissipar Magia, Muralha de Fogo, Sugestão, Voo. 1/dia: Dominar Monstro."
        },
        {
          "name": "Teleporte",
          "desc": "Teleporta-se com equipamento para espaço desocupado visível a até 36 m."
        }
      ],
      "legendaryActions": [
        {
          "name": "Magia dos Ínferos",
          "cost": 1,
          "desc": "Usa Conjuração ou Teleporte."
        },
        {
          "name": "Comando Infernal",
          "cost": 1,
          "desc": "Usa Comando Infernal."
        },
        {
          "name": "Ataque (2 Ações)",
          "cost": 2,
          "desc": "Faz um ataque de Maça Estrela Infernal."
        }
      ],
      "lore": "O General de Bronze, duque infernal vassalo de Mammon e gênio estratégico da Guerra de Sangue."
    },
    /* === ENTREGA 13: Tome of Beasts (Parte 4) === */
    {
      "id": "tob_hraesvelgr",
      "source": "ToB",
      "priority": 4,
      "name": "Hraesvelgr, o Engolidor de Cadáveres",
      "en": "Hraesvelgr, the Corpse Swallower",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "Metamorfo, Titã",
      "alignment": "Neutro",
      "cr": "19",
      "ac": 19,
      "hp": 241,
      "hpFormula": "21d12 + 105",
      "initBonus": 0,
      "speed": {
        "walk": 15,
        "fly": 36
      },
      "attrs": {
        "FOR": 25,
        "DES": 10,
        "CON": 20,
        "INT": 16,
        "SAB": 17,
        "CAR": 20
      },
      "saves": {
        "DES": 6,
        "INT": 9,
        "SAB": 9,
        "CAR": 11
      },
      "skills": {
        "Atletismo": 13,
        "Percepção": 9,
        "Sobrevivência": 9
      },
      "resistances": [
        "Elétrico",
        "Trovão"
      ],
      "immunities": [
        "Frio",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Exaustão"
      ],
      "senses": "Percepção passiva 19",
      "languages": "Auran, Comum, Gigante (não fala como roca)",
      "habitats": [
        "Ártico",
        "Montanha"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Visão Aguçada (Roca)",
          "desc": "Vantagem em Percepção que dependa da visão."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques."
        },
        {
          "name": "Punho (Forma de Gigante)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "3 m",
          "dmg": "3d8+7",
          "dmgType": "Concussão",
          "save": "CON CD 21",
          "desc": "Ataque Corpo a Corpo: +13, alcance 3 m. Acerto: 20 (3d8 + 7) Concussão; TR CON CD 21 ou Atordoado até o próximo turno de Hraesvelgr."
        },
        {
          "name": "Bico (Forma de Roca)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "3 m",
          "dmg": "4d8+7",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +13, alcance 3 m. Acerto: 25 (4d8 + 7) Perfurante."
        },
        {
          "name": "Garras (Forma de Roca)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "1,5 m",
          "dmg": "4d6+7",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +13, alcance 1,5 m. Acerto: 21 (4d6 + 7) Cortante, Agarrado (CD 17) e Contido."
        },
        {
          "name": "Ventania Destruidora (Recarga 5–6)",
          "save": "FOR CD 19",
          "dmg": "10d6",
          "dmgType": "Concussão",
          "desc": "Linha de 18 m × 3 m: TR FOR CD 19 ou 35 (10d6) Concussão e empurrado 4,5 m (metade sem empurrar em sucesso)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 19, sem componentes materiais ou somáticos. À vontade: Luz, Queda Suave. 3/dia: Controlar o Clima."
        }
      ],
      "bonusActions": [
        {
          "name": "Metamorfo",
          "desc": "Alterna entre Gigante (desl. 15 m) e Pássaro Roca (desl. 6 m, voo 36 m)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Atacar (2 ações máx./rodada)",
          "cost": 1,
          "desc": "Faz um ataque de Punho ou Garras."
        },
        {
          "name": "Movimento (2 Ações)",
          "cost": 2,
          "desc": "Move metade do deslocamento; como Roca, criaturas a 3 m fazem TR DES CD 15 ou 10 (3d6) Concussão e Caídas."
        },
        {
          "name": "Engolir (3 Ações, Roca)",
          "cost": 3,
          "desc": "Morde e engole alvo agarrado: Cego, Contido, 14 (4d6) Ácido/turno (40+ dano interno ou voltar a Gigante exige TR CON CD 20 para não expelir)."
        }
      ],
      "lairActions": [
        "Explosão de Vento (Iniciativa 20): cone de 18 m — TR DES CD 15 ou Caído.",
        "Pilar de Vento: alvo a até 18 m faz TR FOR CD 15 ou fica Contido 4,5 m no ar (ação FOR CD 15 liberta).",
        "Grito Estrondoso: criaturas a até 9 m fazem TR CON CD 15 ou ficam Amedrontadas 1 min (repete TR ao fim do turno)."
      ],
      "lore": "Titã metamorfo dos confins do mundo que cria os ventos da terra batendo suas asas imensas na forma de pássaro roca."
    },
    /* === ENTREGA 16: Tome of Beasts (Parte 7 + Apêndice A) === */
    {
      "id": "tob_shoggoth",
      "source": "ToB",
      "priority": 4,
      "name": "Shoggoth",
      "en": "Shoggoth",
      "size": "Enorme",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "19",
      "ac": 18,
      "hp": 387,
      "hpFormula": "25d12 + 225",
      "initBonus": 2,
      "speed": {
        "walk": 15,
        "climb": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 26,
        "DES": 14,
        "CON": 28,
        "INT": 12,
        "SAB": 16,
        "CAR": 13
      },
      "skills": {
        "Percepção": 9
      },
      "resistances": [
        "Concussão",
        "Fogo",
        "Perfurante"
      ],
      "immunities": [
        "Cortante",
        "Frio",
        "Trovão"
      ],
      "conditionImmunities": [
        "Atordoado",
        "Caído",
        "Cego",
        "Inconsciente",
        "Surdo"
      ],
      "senses": "Sentido Sísmico 18 m, Visão no Escuro 36 m; Percepção passiva 19",
      "languages": "Dialeto do Vazio",
      "habitats": [
        "Ártico",
        "Subterrâneo",
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Natureza Anaeróbica / Amorfo / Absorção de Carne",
          "desc": "Sobrevive no vácuo ou fundo do mar; passa por 30 cm; absorve totalmente cadáveres agarrados."
        },
        {
          "name": "Assovios Horrendos",
          "desc": "Ouvir no início do turno a 36 m exige TR SAB CD 15 ou Confusão por 1d4 rodadas (20 natural dá imunidade 24 h)."
        },
        {
          "name": "Ataque Rolante",
          "desc": "Movendo 6 m+ em linha reta antes da Pancada, alvo faz TR DES CD 20 ou Caído e esmagado (Ação Bônus: sem respirar, Contido, 11 [2d10] Concussão/turno; ação FOR CD 19 escapa)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz 1d4+1 ataques de Pancada (rolado no início de cada turno)."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "4,5 m",
          "dmg": "4d10+8",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +14, alcance 4,5 m. Acerto: 30 (4d10 + 8) Concussão, Agarrado (CD 18) e Contido (sem limite de alvos; morrer agarrado destrói o corpo completamente)."
        }
      ],
      "lore": "Massa protoplasmática amorfa cheia de olhos e bocas mutantes que se rebelou contra criadores ancestrais e assovia melodias enlouquecedoras."
    },
    /* === ENTREGA 18: Tome of Beasts 2 (Parte 2) === */
    {
      "id": "tob2_poena",
      "source": "ToB2",
      "priority": 5,
      "name": "Poena, Duquesa da Retribuição",
      "en": "Poena, Duke of Retribution",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "19",
      "ac": 18,
      "hp": 231,
      "hpFormula": "22d10 + 110",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 24,
        "DES": 18,
        "CON": 20,
        "INT": 21,
        "SAB": 20,
        "CAR": 24
      },
      "saves": {
        "DES": 11,
        "CON": 12,
        "SAB": 12,
        "CAR": 13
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
      "senses": "Visão Verdadeira 36 m; Percepção passiva 15",
      "languages": "Infernal, Telepatia 36 m",
      "habitats": [
        "Planar (Nove Infernos)"
      ],
      "treasure": "Armamentos",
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
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Chicote Laminado e dois de Espada Longa (ou três de Arco Longo)."
        },
        {
          "name": "Chicote Laminado",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "4,5 m",
          "dmg": "2d8+7",
          "dmgType": "Cortante",
          "save": "CON CD 19",
          "desc": "Acerto: 16 (2d8 + 7) Cortante; ser vivo faz TR CON CD 19 ou sangra 14 (4d6) PV/turno por lâmina cravada (Medicina CD 16 ou cura mágica remove)."
        },
        {
          "name": "Espada Longa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "1,5 m",
          "dmg": "2d8+7",
          "dmgType": "Cortante",
          "desc": "Acerto: 16 (2d8 + 7) ou 18 (2d10 + 7) Cortante."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 10,
          "range": "45/180 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 21, sem componentes materiais. À vontade: Alterar-se (pode ficar Média), Perdição, Imobilizar Pessoa, Localizar Criatura. 3/dia cada: Coluna de Chamas, Assassino Fantasmagórico. 1/dia: Dedo da Morte."
        }
      ],
      "bonusActions": [
        {
          "name": "Face dos Caídos",
          "save": "SAB CD 19",
          "desc": "Criaturas a 9 m que a vejam enxergam quem injustiçaram: TR SAB CD 19 ou Desvantagem contra ela até fim do próx. turno."
        }
      ],
      "legendaryActions": [
        {
          "name": "Marcar para a Morte / Asas Velozes",
          "cost": 1,
          "desc": "Marca presa (+2d6 dano e Vantagem para rastrear) ou voa metade do deslocamento."
        },
        {
          "name": "Ataque (2 Ações)",
          "cost": 2,
          "desc": "Faz um ataque de Espada Longa."
        }
      ],
      "lore": "Arquidiaba mãe das erínias obcecada em punir abusadores e assassinos que assume no rosto a face das vítimas de seus inimigos."
    },
    /* === ENTREGA 19: Tome of Beasts 2 (Parte 3) === */
    {
      "id": "tob2_felid_dragon",
      "source": "ToB2",
      "priority": 5,
      "name": "Dragão Felino",
      "en": "Felid Dragon",
      "size": "Enorme",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro",
      "cr": "19",
      "ac": 18,
      "hp": 275,
      "hpFormula": "22d12 + 132",
      "initBonus": 8,
      "speed": {
        "walk": 12,
        "fly": 24
      },
      "attrs": {
        "FOR": 18,
        "DES": 26,
        "CON": 23,
        "INT": 16,
        "SAB": 17,
        "CAR": 19
      },
      "saves": {
        "FOR": 10,
        "CON": 12,
        "SAB": 9,
        "CAR": 10
      },
      "skills": {
        "Acrobacia": 14,
        "Percepção": 9,
        "Furtividade": 16
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado",
        "Caído"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 19",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Floresta",
        "Montanha",
        "Planície"
      ],
      "treasure": "Qualquer",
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
          "name": "Sobrevoo / Bote",
          "desc": "Não provoca oportunidades ao voar; mover 6 m+ antes da Garra força TR FOR CD 20 ou Caído (Mordida como Ação Bônus)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Rugido Ensurdecedor e faz uma Mordida e duas Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "1,5 m",
          "dmg": "2d10+8",
          "dmgType": "Perfurante",
          "desc": "Acerto: 19 (2d10 + 8) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "1,5 m",
          "dmg": "2d6+8",
          "dmgType": "Cortante",
          "save": "CON CD 20",
          "desc": "Acerto: 15 (2d6 + 8) Cortante; ser vivo faz TR CON CD 20 ou sangra 2 (1d4) Cortante/turno por fragmento de garra (+1d6/acerto extra; Medicina CD 16 ou cura mágica remove)."
        },
        {
          "name": "Rugido Ensurdecedor",
          "save": "CON CD 18",
          "desc": "Criaturas a 18 m: TR CON CD 18 ou Surdas 1 min (imune 24h após passar)."
        },
        {
          "name": "Bile Nauseante (Recarga 5–6)",
          "save": "CON CD 20",
          "dmg": "20d6",
          "dmgType": "Veneno",
          "desc": "Cone de 27 m: TR CON CD 20 ou 70 (20d6) Veneno e Envenenado até gastar ação limpando a bile (metade sem envenenar)."
        }
      ],
      "lore": "Dragão tigrado ágil e curioso que brinca cruelmente com suas presas e crava lascas de garra nos ferimentos."
    },
    /* === ENTREGA 24: Tome of Beasts 3 (Parte 1) === */
    {
      "id": "tob3_bone_lord",
      "source": "ToB3",
      "priority": 6,
      "name": "Senhor dos Ossos",
      "en": "Bone Lord",
      "size": "Enorme",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "19",
      "ac": 20,
      "hp": 285,
      "hpFormula": "30d12 + 90",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 21,
        "DES": 15,
        "CON": 16,
        "INT": 14,
        "SAB": 18,
        "CAR": 18
      },
      "saves": {
        "DES": 8,
        "SAB": 10,
        "CAR": 10
      },
      "skills": {
        "Atletismo": 11,
        "Percepção": 10
      },
      "resistances": [
        "Frio",
        "Elétrico"
      ],
      "immunities": [
        "Necrótico",
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Paralisado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 27 m; Percepção passiva 20",
      "languages": "Comum",
      "habitats": [
        "Subterrâneo",
        "Planície",
        "Urbano"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Mestre Tático / Desafio à Expulsão / Rejuvenescimento",
          "desc": "Ele e mortos-vivos aliados em 18 m ganham Táticas de Bando e Vantagem contra expulsão; reforma-se em 1d10 dias se restar ≥1 osso."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz quatro Garras (pode trocar uma por Cauda)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "2d8+5",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Necrótico",
          "desc": "Acerto: 14 (2d8 + 5) Cortante + 9 (2d8) Necrótico, Agarrado (CD 19) e Contido (4 garras)."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "4,5 m",
          "dmg": "2d10+5",
          "dmgType": "Concussão",
          "extraDmg": "2d8 Necrótico",
          "save": "FOR CD 19",
          "desc": "Acerto: 16 (2d10 + 5) Concussão + 9 (2d8) Necrótico; TR FOR CD 19 ou empurrado 4,5 m."
        },
        {
          "name": "Arremessar",
          "save": "DES CD 19",
          "desc": "Lança Médio/menor agarrado até 18 m (Caído, 1d6/3 m em impacto; outro alvo faz TR DES CD 19 ou sofre igual)."
        },
        {
          "name": "Servos da Morte",
          "desc": "Convoca 3d6 Esqueletos/Zumbis, 2d4 Carniçais ou 2 Inumanos aliados por 1 h (ND combinado máx. 8)."
        },
        {
          "name": "Padrão da Morte (Recarga 6)",
          "save": "CON CD 19",
          "dmg": "12d8",
          "dmgType": "Necrótico",
          "desc": "Seres vivos em 9 m: TR CON CD 19 ou 54 (12d8) Necrótico (metade em sucesso); mortos-vivos aliados em 9 m curam metade do maior dano."
        }
      ],
      "legendaryActions": [
        {
          "name": "Avanço / Represália do Soberano",
          "cost": 1,
          "desc": "Até 4 mortos-vivos em 18 m movem sem oportunidades, ou 1 em 9 m faz 1 ataque."
        },
        {
          "name": "Chamar Servos / Arremessar (2 Ações)",
          "cost": 2,
          "desc": "Usa Servos da Morte ou Arremessar."
        }
      ],
      "lairActions": [
        {
          "name": "Erupção de Ossos",
          "desc": "Raio 9 m vira terreno difícil por 1 min (ignorado por ele)."
        },
        {
          "name": "Reformação Óssea",
          "desc": "Sobre Erupção de Ossos, cura 27 (6d8) PV."
        },
        {
          "name": "Lamentos Mortais",
          "desc": "Até 3 alvos a 36 m: TR SAB CD 16 ou Atordoados 1 rodada."
        }
      ],
      "lore": "Amálgama esquelético caprino de quatro braços nascido de valas comuns que odeia toda vida e se refaz em 1d10 dias enquanto restar um único osso seu."
    },
    /* === ENTREGA 25: Tome of Beasts 3 (Parte 2) === */
    {
      "id": "tob3_dawnfly",
      "source": "ToB3",
      "priority": 6,
      "name": "Libélula da Alvorada",
      "en": "Dawnfly",
      "size": "Imenso",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "19",
      "ac": 21,
      "hp": 261,
      "hpFormula": "18d20 + 72",
      "initBonus": 5,
      "speed": {
        "walk": 6,
        "climb": 6,
        "fly": 27
      },
      "attrs": {
        "FOR": 23,
        "DES": 20,
        "CON": 19,
        "INT": 1,
        "SAB": 14,
        "CAR": 18
      },
      "immunities": [
        "Frio",
        "Fogo",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado",
        "Paralisado",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 27 m; Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Pântano",
        "Planície",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Sobrevoo",
          "desc": "Não provoca ataques de oportunidade ao voar para fora do alcance inimigo."
        },
        {
          "name": "Monstro de Cerco / Zumbido Perturbador",
          "desc": "Dobro de dano a estruturas; iniciar turno a 3 m exige TR CON CD 19 (Vant. Surdos) ou Incapacitado 1 turno (imune 24h após passar)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e três Caudas."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "1,5 m",
          "dmg": "3d8+6",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "desc": "Acerto: 19 (3d8 + 6) Perfurante mais 7 (2d6) Veneno."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "4,5 m",
          "dmg": "3d10+6",
          "dmgType": "Concussão",
          "desc": "Acerto: 22 (3d10 + 6) Concussão."
        },
        {
          "name": "Corte de Asa (Recarga 4–6)",
          "save": "DES CD 19",
          "dmg": "12d8",
          "dmgType": "Cortante",
          "desc": "Voa 12 m em linha atravessando Enormes/menores: TR DES CD 19 ou 54 (12d8) Cortante (+14 [4d6] Fogo se Inferno Alado ativo) e Atordoado 1 turno (metade sem atordoar)."
        }
      ],
      "bonusActions": [
        {
          "name": "Inferno Alado",
          "save": "DES CD 19",
          "desc": "Incendeia asas voando até próx. turno: tocar/acertar a 1,5 m causa 7 (2d6) Fogo e iniciar turno a 1,5 m exige TR DES CD 19 ou 7 (2d6) Fogo."
        }
      ],
      "legendaryActions": [
        {
          "name": "Explosão de Poeira",
          "cost": 1,
          "desc": "Raio 3 m: TR CON CD 19 ou Cego até fim do próx. turno."
        },
        {
          "name": "Corrente Ígnea (2 Ações)",
          "cost": 2,
          "desc": "Cone 4,5 m: TR FOR CD 19 ou 9 (2d8) Concussão + 7 (2d6) Fogo, empurrado 4,5 m e Caído."
        },
        {
          "name": "Agarrar e Soltar (3 Ações)",
          "cost": 3,
          "desc": "Voa 13,5 m fazendo uma Cauda; se acertar carrega o alvo e o larga no final."
        }
      ],
      "lore": "Forma adulta rara e efêmera (vive apenas uma semana após décadas como Ninfa da Desolação) capaz de arrasar civilizações inteiras."
    },
    /* === ENTREGA 31: Creature Codex Revised (Parte 2) === */
    {
      "id": "cc_chemosh",
      "source": "CC",
      "priority": 7,
      "name": "Chemosh, Lorde Demônio da Conquista",
      "en": "Chemosh, Demon Lord of Conquest",
      "size": "Enorme",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "19",
      "ac": 18,
      "hp": 187,
      "hpFormula": "15d12 + 90",
      "initBonus": 0,
      "speed": {
        "walk": 15,
        "swim": 30
      },
      "attrs": {
        "FOR": 26,
        "DES": 11,
        "CON": 23,
        "INT": 23,
        "SAB": 16,
        "CAR": 21
      },
      "saves": {
        "FOR": 14,
        "INT": 12
      },
      "skills": {
        "Atletismo": 14,
        "Enganação": 17,
        "História": 12,
        "Persuasão": 11
      },
      "immunities": [
        "Frio",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 13",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Planar (Abismo)",
        "Subaquático"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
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
          "name": "Aura de Fúria",
          "desc": "Acalmar Emoções falha em 18 m; iniciar turno em 9 m exige TR SAB CD 19 ou ataca a criatura mais próxima em fúria (pode desligar)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Espadas Longas e uma Espada Curta, ou três Arcos Longos."
        },
        {
          "name": "Espada Longa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "3 m",
          "dmg": "3d8+8",
          "dmgType": "Cortante",
          "desc": "Acerto: 21 (3d8 + 8) ou 24 (3d10 + 8) Cortante."
        },
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "1,5 m",
          "dmg": "3d6+8",
          "dmgType": "Perfurante",
          "desc": "Acerto: 18 (3d6 + 8) Perfurante."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "45/180 m",
          "dmg": "3d8",
          "dmgType": "Perfurante",
          "desc": "Acerto: 13 (3d8) Perfurante (não sofre penalidade submerso)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 19, +11 ataque, sem materiais. À vontade: Alterar-se, Criar ou Destruir Água. 3/dia cada: Medo, Imobilizar Pessoa. 1/dia cada: Invisibilidade Maior, Teleporte."
        }
      ],
      "legendaryActions": [
        {
          "name": "Espada Longa / Nadar",
          "cost": 1,
          "desc": "Faz 1 Espada Longa ou nada 30 m sem oportunidades."
        },
        {
          "name": "Chamar Carniceiro (2 Ações)",
          "cost": 2,
          "desc": "Invoca 1 Vrock com natação igual ao voo a 18 m por 1 min (3/dia)."
        }
      ],
      "lairActions": [
        {
          "name": "Redemoinho",
          "desc": "Raio 18 m a 36 m: TR FOR CD 19 ou puxado ao centro (FOR CD 19 sai)."
        },
        {
          "name": "Águas Venenosas",
          "desc": "Esfera de água raio 18 m a 36 m: TR CON CD 19 ou 22 (4d10) Veneno (metade em sucesso)."
        },
        {
          "name": "Muralha de Lâminas",
          "desc": "Muralha 30×6 m (ou anel Ø18 m) a 27 m: entrar/iniciar faz TR DES CD 19 ou 44 (8d10) Cortante (metade em sucesso)."
        }
      ],
      "lore": "Lorde demônio de nove metros com cabeça de tubarão e escamas rubras que inspira guerras eternas e novas armas de cerco de seu palácio no Mar Ensanguentado."
    },
    /* === ENTREGA 33: Creature Codex Revised (Parte 4) === */
    {
      "id": "cc_living_star",
      "source": "CC",
      "priority": 7,
      "name": "Estrela Viva",
      "en": "Living Star",
      "size": "Enorme",
      "type": "Celestial",
      "tag": "",
      "alignment": "Neutro",
      "cr": "19",
      "ac": 19,
      "hp": 218,
      "hpFormula": "19d12 + 95",
      "initBonus": 6,
      "speed": {
        "walk": 0,
        "fly": 18
      },
      "attrs": {
        "FOR": 24,
        "DES": 22,
        "CON": 21,
        "INT": 21,
        "SAB": 19,
        "CAR": 22
      },
      "saves": {
        "DES": 12,
        "CON": 11,
        "SAB": 10
      },
      "skills": {
        "Acrobacia": 12,
        "Intuição": 10,
        "Percepção": 10,
        "Persuasão": 12
      },
      "immunities": [
        "Necrótico",
        "Veneno",
        "Radiante"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado",
        "Envenenado",
        "Atordoado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 20",
      "languages": "Celestial, Comum",
      "habitats": [
        "Planar (Plano Astral)",
        "Planar (Planos Superiores)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Brilho Estelar / Supernova",
          "desc": "Iniciar em 9 m exige TR INT CD 19 ou Cego 1 min (imune 24h após passar); ao morrer explode em 9 m (TR DES CD 19 ou 56 [16d6] Radiante, 0 PV mata)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Labaredas Estelares (pode trocar 1 por Raio Prateado)."
        },
        {
          "name": "Labareda Estelar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "3 m",
          "dmg": "3d8+7",
          "dmgType": "Concussão",
          "extraDmg": "4d6 Radiante",
          "desc": "Acerto: 20 (3d8 + 7) Concussão mais 14 (4d6) Radiante."
        },
        {
          "name": "Raio Prateado",
          "atkType": "Mágico à Distância",
          "atkBonus": 12,
          "range": "45 m",
          "dmg": "4d10+6",
          "dmgType": "Radiante",
          "save": "CAR CD 19",
          "desc": "Acerto: 28 (4d10 + 6) Radiante; TR CAR CD 19 ou Atordoado 1 turno."
        }
      ],
      "bonusActions": [
        {
          "name": "Redimensionar",
          "desc": "Aumenta ou reduz tamanho (como Aumentar/Reduzir, mas ±2d4 de dano)."
        }
      ],
      "lore": "Fragmento solar consciente de energia pura que vaga pelos céus assumindo domínios quase divinos e detona em supernova ao morrer."
    },
    /* === FECHAMENTO FINAL DO ARQUIVO (LOTE 7 CONCLUÍDO) === */
  ];

  monApi.registerMonsters(ND_19_MONSTROS);
})(typeof window !== "undefined" ? window : globalThis);
