/* ============================================================================
   LIVRO DA ALMA v5.0 — BESTIÁRIO OFICIAL: ND 26
   Arquivo: data/monstros/nd-26.js
   [NOVO ARQUIVO — PARCIAL — AGUARDANDO PRÓXIMAS ENTREGAS E RODAPÉ FINAL]
   ============================================================================ */

(function (global) {
  "use strict";

  const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO;
  if (!monApi) return;

  const ND_26_MONSTROS = [
    /* === ENTREGA 05: Mordenkainen Presents: Monsters of the Multiverse (Parte 1) === */
    {
      "id": "mpmm_demogorgon",
      "source": "MPMM",
      "priority": 2,
      "name": "Demogorgon",
      "en": "Demogorgon",
      "size": "Enorme",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "26",
      "ac": 22,
      "hp": 464,
      "hpFormula": "32d12 + 256",
      "initBonus": 2,
      "speed": {
        "walk": 15,
        "swim": 15
      },
      "attrs": {
        "FOR": 29,
        "DES": 14,
        "CON": 26,
        "INT": 20,
        "SAB": 17,
        "CAR": 25
      },
      "saves": {
        "DES": 10,
        "CON": 16,
        "SAB": 11,
        "CAR": 15
      },
      "skills": {
        "Intuição": 11,
        "Percepção": 19
      },
      "resistances": [
        "Elétrico",
        "Frio",
        "Fogo"
      ],
      "immunities": [
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 29",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Planar (Abismo)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Duas Cabeças",
          "desc": "Vantagem em salvaguardas contra Atordoado, Cego, Surdo ou Inconsciente."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Tentáculo; pode substituir um por Olhar."
        },
        {
          "name": "Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 17,
          "reach": "3 m",
          "dmg": "3d12+9",
          "dmgType": "Energia",
          "save": "CON CD 23",
          "desc": "Ataque Corpo a Corpo: +17, alcance 3 m. Acerto: 28 (3d12 + 9) Energia; TR CON CD 23 ou reduz PV máx. igual ao dano até descanso longo (morre a 0 PV máx.)."
        },
        {
          "name": "Olhar",
          "save": "SAB CD 23",
          "desc": "Criatura visível a até 36 m: TR SAB CD 23 ou sofre 1 efeito (1–2 Seduzente: Atordoado até próx. turno/fora de vista; 3–4 Confusão: sob Confusão sem TR até próx. turno; 5–6 Hipnótico: Enfeitiçado e controlado por Demogorgon até próx. turno)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 23, sem componentes materiais. À vontade: Detectar Magia, Imagem Maior. 3/dia cada: Dissipar Magia, Medo, Telecinese. 1/dia cada: Enfraquecer Intelecto, Projetar Imagem."
        }
      ],
      "legendaryActions": [
        {
          "name": "Olhar",
          "cost": 1,
          "desc": "Usa Olhar (escolhendo Olhar Seduzente ou Olhar da Confusão)."
        },
        {
          "name": "Cauda",
          "cost": 1,
          "desc": "Ataque Corpo a Corpo: +17, alcance 4,5 m. Acerto: 20 (2d10 + 9) Concussão mais 11 (2d10) Necrótico."
        },
        {
          "name": "Conjurar uma Magia (2 Ações)",
          "cost": 2,
          "desc": "Usa Conjuração."
        }
      ],
      "lairActions": [
        "Duplicata Ilusória (Iniciativa 20): cria cópia móvel no espaço (50% de chance de absorver primeiro ataque/interação física).",
        "Escuridão: conjura Escuridão quatro vezes em áreas diferentes sem concentração até a próxima iniciativa 20."
      ],
      "lore": "O Príncipe dos Demônios de duas cabeças (Aameul e Hathradiah), personificação da loucura, dualidade e destruição no Abismo."
    },
    /* === ENTREGA 08: Mordenkainen Presents: Monsters of the Multiverse (Parte 4) === */
    {
      "id": "mpmm_orcus",
      "source": "MPMM",
      "priority": 2,
      "name": "Orcus",
      "en": "Orcus",
      "size": "Enorme",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "26",
      "ac": 20,
      "hp": 405,
      "hpFormula": "30d12 + 210",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "fly": 12
      },
      "attrs": {
        "FOR": 27,
        "DES": 14,
        "CON": 25,
        "INT": 20,
        "SAB": 20,
        "CAR": 25
      },
      "saves": {
        "DES": 10,
        "CON": 15,
        "SAB": 13
      },
      "skills": {
        "Arcanismo": 12,
        "Percepção": 12
      },
      "resistances": [
        "Elétrico",
        "Frio",
        "Fogo"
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
        "Exaustão"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 22",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Planar (Abismo)"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Mestre da Não-Morte",
          "desc": "Conjura Animar Mortos (à vontade) e Criar Morto-Vivo (3/dia, mesmo de dia) mantendo controle indefinido."
        },
        {
          "name": "Equipamento Especial",
          "desc": "Empunha a Varinha de Orcus (+3 na CA já incluído)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Varinha de Orcus, Cauda ou Raio Necrótico."
        },
        {
          "name": "Varinha de Orcus",
          "atkType": "Corpo a Corpo",
          "atkBonus": 19,
          "reach": "3 m",
          "dmg": "3d8+11",
          "dmgType": "Concussão",
          "extraDmg": "2d12 Necrótico",
          "desc": "Ataque Corpo a Corpo: +19, alcance 3 m. Acerto: 24 (3d8 + 11) Concussão mais 13 (2d12) Necrótico."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "3 m",
          "dmg": "3d8+8",
          "dmgType": "Energia",
          "extraDmg": "2d8 Veneno",
          "desc": "Ataque Corpo a Corpo: +16, alcance 3 m. Acerto: 21 (3d8 + 8) Energia mais 9 (2d8) Veneno."
        },
        {
          "name": "Raio Necrótico",
          "atkType": "Mágico à Distância",
          "atkBonus": 15,
          "range": "36 m",
          "dmg": "5d8+7",
          "dmgType": "Necrótico",
          "desc": "Ataque Mágico à Distância: +15, alcance 36 m. Acerto: 29 (5d8 + 7) Necrótico."
        },
        {
          "name": "Conjurar Morto-Vivo (1/Dia)",
          "desc": "Com a Varinha de Orcus, invoca até 500 PV combinados de mortos-vivos obedientes a até 90 m."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 23, sem componentes materiais. À vontade: Detectar Magia. 3/dia: Dissipar Magia. 1/dia: Parar o Tempo."
        },
        {
          "name": "Conjuração com Varinha (7 cargas, rec. 1d4+3/dia)",
          "desc": "CD 18. À vontade: Animar Mortos (ação), Malogro, Falar com Mortos. 1 carga: Círculo da Morte, Dedo da Morte. 2 cargas: Palavra de Poder: Matar."
        }
      ],
      "legendaryActions": [
        {
          "name": "Atacar",
          "cost": 1,
          "desc": "Faz dois ataques de Cauda ou Raio Necrótico."
        },
        {
          "name": "Morte Horripilante (2 Ações)",
          "cost": 2,
          "desc": "Cilindro de 3 m de raio × 18 m de altura a até 30 m até fim do próximo turno: criaturas na área ganham Vulnerabilidade a Necrótico."
        }
      ],
      "lairActions": [
        "Aperto dos Mortos (Iniciativa 20): quadrado de 6 m no covil, TR FOR CD 23 ou Contido por braços esqueléticos até próxima iniciativa 20.",
        "Enunciado Mortal: submete uma criatura ciente no covil à magia Palavra de Poder: Matar.",
        "Serviçais Mortos-Vivos: ergue até 6 cadáveres no covil como Esqueletos, Zumbis ou Carniçais."
      ],
      "lore": "O Príncipe Demônio dos Mortos-Vivos e Senhor do Sangue, portador da lendária Varinha de Orcus (CA 17 sem varinha, 20 com ela)."
    },
    /* === ENTREGA 09: Mordenkainen Presents: Monsters of the Multiverse (Parte 5 — Final) === */
    {
      "id": "mpmm_zariel",
      "source": "MPMM",
      "priority": 2,
      "name": "Zariel",
      "en": "Zariel",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "26",
      "ac": 21,
      "hp": 420,
      "hpFormula": "29d10 + 261",
      "initBonus": 7,
      "speed": {
        "walk": 15,
        "fly": 45
      },
      "attrs": {
        "FOR": 27,
        "DES": 24,
        "CON": 28,
        "INT": 26,
        "SAB": 27,
        "CAR": 30
      },
      "saves": {
        "INT": 16,
        "SAB": 16,
        "CAR": 18
      },
      "skills": {
        "Intimidação": 18,
        "Percepção": 16
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Radiante",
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
        "Exaustão"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 26",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Planar (Nove Infernos)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Visão Diabólica",
          "desc": "Escuridão mágica não impede sua visão no escuro."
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
          "desc": "Recupera 20 PV no início do turno (bloqueado se sofrer Radiante)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Mangual ou Espada Longa; pode substituir um por Toque Horrendo (se disponível)."
        },
        {
          "name": "Mangual",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "3 m",
          "dmg": "2d8+8",
          "dmgType": "Energia",
          "extraDmg": "8d8 Fogo",
          "desc": "Ataque Corpo a Corpo: +16, alcance 3 m. Acerto: 17 (2d8 + 8) Energia mais 36 (8d8) Fogo."
        },
        {
          "name": "Espada Longa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "3 m",
          "dmg": "2d8+8",
          "dmgType": "Radiante",
          "extraDmg": "8d8 Fogo",
          "desc": "Ataque Corpo a Corpo: +16, alcance 3 m. Acerto: 17 (2d8 + 8) ou 19 (2d10 + 8) Radiante mais 36 (8d8) Fogo."
        },
        {
          "name": "Toque Horrendo (Recarga 5–6)",
          "save": "CON CD 26",
          "dmg": "8d10",
          "dmgType": "Necrótico",
          "desc": "Criatura a até 3 m: TR CON CD 26 ou 44 (8d10) Necrótico, Envenenada, Cega e Surda por 1 min (repete TR ao fim do turno)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 26, sem componentes materiais. À vontade: Alterar-se (Médio), Bola de Fogo, Detectar o Bem e o Mal, Imagem Maior, Invisibilidade (pessoal), Muralha de Fogo. 3/dia cada: Barreira de Lâminas, Dedo da Morte, Dissipar o Bem e o Mal."
        },
        {
          "name": "Teleporte",
          "desc": "Teleporta-se com equipamento para espaço desocupado visível a até 36 m."
        }
      ],
      "legendaryActions": [
        {
          "name": "Teleporte",
          "cost": 1,
          "desc": "Usa Teleporte."
        },
        {
          "name": "Olhar Imolante (2 Ações)",
          "cost": 2,
          "desc": "Criatura visível a até 36 m faz TR SAB CD 26 ou sofre 22 (4d10) Fogo."
        }
      ],
      "lairActions": [
        "Bola de Fogo (Iniciativa 20): conjura Bola de Fogo.",
        "Ilusões Infernais: conjura 4× Imagem Maior sem concentração (entes queridos queimando vivos); TR SAB CD 26 ou Amedrontado por 1 min."
      ],
      "lore": "Anjo caído transformado por Asmodeus na implacável Arquidiabo de Avernus e comandante suprema da Guerra de Sangue."
    },
    /* === ENTREGA 18: Tome of Beasts 2 (Parte 2) === */
    {
      "id": "tob2_ancient_imperial_dragon",
      "source": "ToB2",
      "priority": 5,
      "name": "Dragão Imperial Ancião",
      "en": "Ancient Imperial Dragon",
      "size": "Imenso",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro",
      "cr": "26",
      "ac": 22,
      "hp": 546,
      "hpFormula": "28d20 + 252",
      "initBonus": 1,
      "speed": {
        "walk": 12,
        "fly": 24,
        "swim": 12
      },
      "attrs": {
        "FOR": 30,
        "DES": 12,
        "CON": 29,
        "INT": 20,
        "SAB": 18,
        "CAR": 20
      },
      "saves": {
        "DES": 9,
        "CON": 17,
        "SAB": 12,
        "CAR": 13
      },
      "skills": {
        "Arcanismo": 13,
        "História": 13,
        "Intuição": 12,
        "Percepção": 20,
        "Furtividade": 9
      },
      "immunities": [
        "Elétrico",
        "Trovão"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 30",
      "languages": "Todos (Fala Verdadeira)",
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
        },
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Fala Verdadeira",
          "desc": "Comunica-se com qualquer criatura viva como se compartilhassem idioma."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Presença Hipnotizante e faz uma Mordida e duas Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 18,
          "reach": "4,5 m",
          "dmg": "2d10+10",
          "dmgType": "Perfurante",
          "desc": "Acerto: 21 (2d10 + 10) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 18,
          "reach": "3 m",
          "dmg": "2d6+10",
          "dmgType": "Cortante",
          "desc": "Acerto: 17 (2d6 + 10) Cortante."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 18,
          "reach": "6 m",
          "dmg": "2d8+10",
          "dmgType": "Concussão",
          "desc": "Acerto: 19 (2d8 + 10) Concussão."
        },
        {
          "name": "Presença Hipnotizante",
          "save": "SAB CD 24",
          "desc": "Criaturas a 36 m: TR SAB CD 24 ou Enfeitiçadas 1 min (imune 24h após passar)."
        },
        {
          "name": "Sopro Elétrico (Recarga 5–6)",
          "save": "DES CD 25",
          "dmg": "16d10",
          "dmgType": "Elétrico",
          "desc": "Linha de 36 m × 3 m: TR DES CD 25 ou 88 (16d10) Elétrico (metade em sucesso)."
        },
        {
          "name": "Mudar de Forma",
          "desc": "Polimorfa-se em humanoide ou besta de ND ≤26 (ou volta à forma real)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 21, sem componentes materiais. À vontade: Controlar Água, Névoa Obscurecente, Lufada de Vento, Nuvem Fétida. 3/dia cada: Névoa Mortal, Controlar o Clima. 1/dia cada: Lendas e Histórias, Tempestade da Vingança."
        }
      ],
      "legendaryActions": [
        {
          "name": "Detectar / Cauda",
          "cost": 1,
          "desc": "Faz teste de Percepção ou um ataque de Cauda."
        },
        {
          "name": "Conjurar Magia (3 Ações)",
          "cost": 3,
          "desc": "Conjura uma de suas magias inatas."
        }
      ],
      "lairActions": [
        "Relâmpago (Iniciativa 20): raio 1,5 m a 36 m, TR DES CD 15 ou 21 (6d6) Elétrico (metade em sucesso).",
        "Prisão de Coral: alvo a 36 m faz TR DES CD 15 ou Contido sofrendo 10 (3d6) Cortante/turno (FOR CD 15 ou destruir coral [CA 10, 15 PV] liberta).",
        "Redemoinho: raio 9 m a 36 m, TR FOR CD 15 ou puxado 7,5 m e Caído."
      ],
      "lore": "Dragão serpentino sem asas de escamas opalescentes, senhor dos ventos, mares e espíritos que governa palácios submarinos de coral."
    },
    /* === FECHAMENTO FINAL DO ARQUIVO (LOTE 7 CONCLUÍDO) === */
  ];

  monApi.registerMonsters(ND_26_MONSTROS);
})(typeof window !== "undefined" ? window : globalThis);
