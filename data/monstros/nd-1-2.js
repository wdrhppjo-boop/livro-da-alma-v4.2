/* ============================================================================
   LIVRO DA ALMA v5.0 — BESTIÁRIO OFICIAL: ND 1/2
   Arquivo: data/monstros/nd-1-2.js
   [PARCIAL — AGUARDANDO PRÓXIMAS ENTREGAS E RODAPÉ FINAL]
   ============================================================================ */

(function (global) {
  "use strict";

  const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO;
  if (!monApi) return;

  const ND_1_2_MONSTROS = [
    /* === ENTREGA 01: Monster Manual 2024 (Partes 1 e 2) === */
    {
      "id": "mm24_cockatrice",
      "source": "MM2024",
      "priority": 1,
      "name": "Cocatriz",
      "en": "Cockatrice",
      "size": "Pequeno",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/2",
      "ac": 11,
      "hp": 22,
      "hpFormula": "5d6 + 5",
      "initBonus": 1,
      "speed": {
        "walk": 6,
        "fly": 12
      },
      "attrs": {
        "FOR": 6,
        "DES": 12,
        "CON": 12,
        "INT": 2,
        "SAB": 13,
        "CAR": 5
      },
      "conditionImmunities": [
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Pradaria"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Mordida Petrificante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d4+1",
          "dmgType": "Perfurante",
          "save": "CON CD 11",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 3 (1d4 + 1) Perfurante e TR CON CD 11. 1ª Falha: Contido (repete TR ao fim do próximo turno). 2ª Falha: Petrificado por 24 horas."
        }
      ],
      "lore": "Híbridos irascíveis de galo e réptil cuja bicada petrifica presas por um dia inteiro."
    },
    {
      "id": "mm24_gas_spore_fungus",
      "source": "MM2024",
      "priority": 1,
      "name": "Fungo Esporo de Gás",
      "en": "Gas Spore Fungus",
      "size": "Grande",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/2",
      "ac": 8,
      "hp": 13,
      "hpFormula": "9d10 - 36",
      "initBonus": -5,
      "speed": {
        "walk": 1.5,
        "fly": 3,
        "hover": true
      },
      "attrs": {
        "FOR": 5,
        "DES": 1,
        "CON": 3,
        "INT": 1,
        "SAB": 1,
        "CAR": 1
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Amedrontado",
        "Paralisado",
        "Envenenado",
        "Caído"
      ],
      "senses": "Percepção às Cegas 9 m; Percepção passiva 5",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Explosão Mortal",
          "desc": "Explode ao morrer. TR CON CD 10, emanação de 6 m. Falha: 10 (3d6) Veneno e Envenenado por 1d12 horas; se a condição não for removida, o alvo morre ao final e brotam 2d4 Fungos Esporo de Gás Miúdos (1 PV; tornam-se Grandes em 2d6 dias)."
        }
      ],
      "actions": [
        {
          "name": "Gavinha",
          "atkType": "Corpo a Corpo",
          "atkBonus": 0,
          "reach": "1,5 m",
          "dmg": "1d6",
          "dmgType": "Veneno",
          "desc": "Ataque Corpo a Corpo: +0, alcance 1,5 m. Acerto: 3 (1d6) Veneno e fica Envenenado até o fim do próximo turno dele."
        }
      ],
      "lore": "Fungos flutuantes que lembram observadores e explodem em esporos letais quando destruídos."
    },
    {
      "id": "mm24_darkmantle",
      "source": "MM2024",
      "priority": 1,
      "name": "Manto Negro",
      "en": "Darkmantle",
      "size": "Pequeno",
      "type": "Aberração",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/2",
      "ac": 11,
      "hp": 22,
      "hpFormula": "5d6 + 5",
      "initBonus": 3,
      "speed": {
        "walk": 3,
        "fly": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 12,
        "CON": 13,
        "INT": 2,
        "SAB": 10,
        "CAR": 5
      },
      "skills": {
        "Furtividade": 3
      },
      "senses": "Percepção às Cegas 18 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Esmagar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Concussão e prende-se ao alvo. Se o alvo for Médio ou menor e o manto teve Vantagem, cobre sua cabeça (alvo fica Cego e sufocando). Enquanto preso, só ataca o alvo com Vantagem, deslocamento 0 e move-se com ele. Soltar exige ação de Atletismo CD 13 ou 1,5 m de movimento do manto."
        },
        {
          "name": "Aura de Escuridão (1/Dia)",
          "desc": "Escuridão mágica preenche uma emanação de 4,5 m por até 10 minutos (Concentração). Visão no Escuro não penetra e nenhuma luz ilumina."
        }
      ],
      "lore": "Emboscadores subterrâneos disfarçados de estalactites que caem sobre vítimas envoltos em escuridão mágica."
    },
    {
      "id": "mm24_vine_blight",
      "source": "MM2024",
      "priority": 1,
      "name": "Vinha Corrupta",
      "en": "Vine Blight",
      "size": "Médio",
      "type": "Planta",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1/2",
      "ac": 12,
      "hp": 19,
      "hpFormula": "3d8 + 6",
      "initBonus": -1,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 15,
        "DES": 8,
        "CON": 14,
        "INT": 5,
        "SAB": 10,
        "CAR": 3
      },
      "skills": {
        "Furtividade": 1
      },
      "conditionImmunities": [
        "Surdo"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 10",
      "languages": "Comum",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Vinha Constritora",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "3 m",
          "dmg": "1d8+2",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +4, alcance 3 m. Acerto: 6 (1d8 + 2) Concussão; se Grande ou menor, fica Agarrado (CD 12 para escapar) e sofre 4 (1d8) Concussão no início de cada turno dele (a vinha não pode usar este ataque enquanto agarra)."
        },
        {
          "name": "Plantas Enredantes (Recarga 5–6)",
          "save": "FOR CD 12",
          "desc": "Lança Constrição usando Constituição (CD 12)."
        }
      ],
      "lore": "Trepadeiras malignas em forma humanoide capazes de falar com vozes ásperas e enredar intrusos."
    },
    /* === ENTREGA 02: Monster Manual 2024 (Partes 3 e 4) === */
    {
      "id": "mm24_performer",
      "source": "MM 2024",
      "priority": 1,
      "name": "Artista",
      "en": "Performer",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1/2",
      "ac": 13,
      "hp": 27,
      "hpFormula": "5d8 + 5",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 16,
        "CON": 12,
        "INT": 13,
        "SAB": 14,
        "CAR": 16
      },
      "saves": {
        "DES": 5,
        "CAR": 5
      },
      "skills": {
        "Acrobacia": 5,
        "Atletismo": 3,
        "Atuação": 7
      },
      "gear": [
        "Espada Curta"
      ],
      "senses": "Percepção passiva 12",
      "languages": "Comum mais um outro idioma",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Implementos, Individual",
      "traits": [],
      "actions": [
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Perfurante."
        }
      ],
      "reactions": [
        {
          "name": "Esquiva Sobrenatural",
          "desc": "Gatilho: atingido por jogada de ataque. Reduz pela metade (arredondado para baixo) o dano daquele ataque."
        }
      ],
      "lore": "Menestréis, acrobatas, atores e contadores de histórias que alegram tavernas, praças e cortes."
    },
    {
      "id": "mm24_jackalwere",
      "source": "MM 2024",
      "priority": 1,
      "name": "Chacal-Homem",
      "en": "Jackalwere",
      "size": "Pequeno",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "1/2",
      "ac": 12,
      "hp": 18,
      "hpFormula": "4d6 + 4",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 11,
        "DES": 15,
        "CON": 12,
        "INT": 13,
        "SAB": 11,
        "CAR": 10
      },
      "skills": {
        "Enganação": 4,
        "Percepção": 4,
        "Furtividade": 4
      },
      "senses": "Visão no Escuro 27 m; Percepção passiva 14",
      "languages": "Comum",
      "habitats": [
        "Deserto",
        "Planície"
      ],
      "treasure": "Implementos",
      "traits": [
        {
          "name": "Táticas de Matilha",
          "desc": "Vantagem em ataques contra uma criatura se pelo menos um aliado não Incapacitado estiver a até 1,5 m dela."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Dilacerar ou Pancada."
        },
        {
          "name": "Dilacerar (Apenas Forma de Chacal ou Híbrida)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Perfurante."
        },
        {
          "name": "Pancada (Apenas Forma Humana ou Híbrida)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 4 (1d4 + 2) Concussão."
        },
        {
          "name": "Olhar Sonífero (Recarga 5–6)",
          "save": "SAB CD 10",
          "desc": "TR SAB CD 10, criatura visível a até 9 m (Constructos e Mortos-Vivos passam automaticamente). Falha: Inconsciente por 10 min (termina com dano ou ação para acordar). Sucesso: imune por 24 horas."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar de Forma",
          "desc": "Transforma-se em humano Médio, híbrido chacal-humanoide Médio ou volta à forma natural (chacal Pequeno)."
        }
      ],
      "lore": "Trapaceiros metamorfos dos desertos cuja forma natural é a de chacal e que adormecem viajantes com o olhar."
    },
    {
      "id": "mm24_gnoll_warrior",
      "source": "MM 2024",
      "priority": 1,
      "name": "Guerreiro Gnoll",
      "en": "Gnoll Warrior",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "1/2",
      "ac": 15,
      "hp": 27,
      "hpFormula": "6d8",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 12,
        "CON": 11,
        "INT": 6,
        "SAB": 10,
        "CAR": 7
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Gnoll",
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
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Perfurante."
        },
        {
          "name": "Arco de Osso",
          "atkType": "À Distância",
          "atkBonus": 3,
          "range": "45/180 m",
          "dmg": "1d10+1",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +3, alcance 45/180 m. Acerto: 6 (1d10 + 1) Perfurante."
        }
      ],
      "bonusActions": [
        {
          "name": "Frenesi (1/Dia)",
          "desc": "Imediatamente após causar dano a uma criatura que já esteja Sangrando, move-se até metade de seu deslocamento e faz um ataque de Dilacerar."
        }
      ],
      "lore": "Servos vorazes de Yeenoghu que existem para saquear, profanar e devorar."
    },
    {
      "id": "mm24_hobgoblin_warrior",
      "source": "MM 2024",
      "priority": 1,
      "name": "Guerreiro Hobgoblin",
      "en": "Hobgoblin Warrior",
      "size": "Médio",
      "type": "Fada",
      "tag": "Goblinoide",
      "alignment": "Leal e Mau",
      "cr": "1/2",
      "ac": 18,
      "acNote": "Meia-Armadura, Escudo",
      "hp": 11,
      "hpFormula": "2d8 + 2",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 13,
        "DES": 12,
        "CON": 12,
        "INT": 10,
        "SAB": 10,
        "CAR": 9
      },
      "gear": [
        "Meia-Armadura",
        "Arco Longo",
        "Espada Longa",
        "Escudo"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Comum, Goblin",
      "habitats": [
        "Deserto",
        "Floresta",
        "Planície",
        "Colina",
        "Montanha",
        "Planos (Acheron)",
        "Subterrâneo"
      ],
      "treasure": "Armamentos, Individual",
      "traits": [
        {
          "name": "Táticas de Matilha",
          "desc": "Vantagem em ataques contra uma criatura se pelo menos um aliado não Incapacitado estiver a até 1,5 m dela."
        }
      ],
      "actions": [
        {
          "name": "Espada Longa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "2d10+1",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 12 (2d10 + 1) Cortante."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 3,
          "range": "45/180 m",
          "dmg": "1d8+1",
          "dmgType": "Perfurante",
          "extraDmg": "3d4 Veneno",
          "desc": "Ataque à Distância: +3, alcance 45/180 m. Acerto: 5 (1d8 + 1) Perfurante mais 7 (3d4) Veneno."
        }
      ],
      "lore": "Soldados disciplinares goblinoides que exploram formações táticas e conquistam territórios selvagens."
    },
    {
      "id": "mm24_gray_ooze",
      "source": "MM 2024",
      "priority": 1,
      "name": "Limo Cinzento",
      "en": "Gray Ooze",
      "size": "Médio",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/2",
      "ac": 9,
      "hp": 22,
      "hpFormula": "3d8 + 9",
      "initBonus": -2,
      "speed": {
        "walk": 3,
        "climb": 3
      },
      "attrs": {
        "FOR": 12,
        "DES": 6,
        "CON": 16,
        "INT": 1,
        "SAB": 6,
        "CAR": 2
      },
      "skills": {
        "Furtividade": 2
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Exaustão",
        "Amedrontado",
        "Agarrado",
        "Caído",
        "Contido"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Amorfo",
          "desc": "Pode passar por espaços de até 2,5 cm sem gastar movimento extra."
        },
        {
          "name": "Forma Corrosiva",
          "desc": "Munição não mágica é destruída ao acertar. Armas não mágicas acumulam -1 no ataque (destruídas em -5; reparável com Consertar). Corrói 5 cm de metal ou madeira não mágicos em 1 rodada."
        }
      ],
      "actions": [
        {
          "name": "Pseudópode",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "2d8+1",
          "dmgType": "Ácido",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 10 (2d8 + 1) Ácido. Armadura não mágica vestida sofre -1 na CA (destruída se reduzida a 10; reparável com Consertar)."
        }
      ],
      "lore": "Limos corrosivos nascidos de falhas mágicas que se camuflam em rochas subterrâneas."
    },
    {
      "id": "mm24_magmin",
      "source": "MM 2024",
      "priority": 1,
      "name": "Magmin",
      "en": "Magmin",
      "size": "Pequeno",
      "type": "Elemental",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "1/2",
      "ac": 14,
      "hp": 13,
      "hpFormula": "3d6 + 3",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 7,
        "DES": 15,
        "CON": 12,
        "INT": 8,
        "SAB": 11,
        "CAR": 10
      },
      "immunities": [
        "Fogo"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Primordial (Ignan)",
      "habitats": [
        "Planos (Plano Elemental do Fogo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Explosão Mortal",
          "desc": "Explode ao morrer. TR DES CD 11, emanação de 3 m. Falha: 7 (2d6) Fogo (metade em sucesso)."
        }
      ],
      "actions": [
        {
          "name": "Toque",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d4+2",
          "dmgType": "Fogo",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 7 (2d4 + 2) Fogo; criatura ou objeto inflamável não vestido/carregado começa a queimar."
        }
      ],
      "bonusActions": [
        {
          "name": "Iluminação Flamejante",
          "desc": "Acende ou apaga suas chamas; aceso, emite luz plena em 3 m e meia-luz por mais 3 m."
        }
      ],
      "lore": "Elementais de magma do tamanho de halflings que têm entusiasmo incontrolável por incendiar tudo."
    },
    {
      "id": "mm24_dust_mephit",
      "source": "MM 2024",
      "priority": 1,
      "name": "Mephit da Poeira",
      "en": "Dust Mephit",
      "size": "Pequeno",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1/2",
      "ac": 12,
      "hp": 17,
      "hpFormula": "5d6",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 9
      },
      "attrs": {
        "FOR": 5,
        "DES": 14,
        "CON": 10,
        "INT": 9,
        "SAB": 11,
        "CAR": 10
      },
      "skills": {
        "Percepção": 2,
        "Furtividade": 4
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Primordial (Auran, Terran)",
      "habitats": [
        "Planos (Planos Elementais)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Explosão Mortal",
          "desc": "Explode ao morrer. TR DES CD 10, emanação de 1,5 m. Falha: 5 (2d4) Concussão (metade em sucesso)."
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
        },
        {
          "name": "Sopro Cegante (Recarga 6)",
          "save": "DES CD 10",
          "desc": "TR DES CD 10, cone de 4,5 m. Falha: Cego até o fim do próximo turno do mephit."
        },
        {
          "name": "Sono (1/Dia)",
          "desc": "Lança Sono sem componentes usando Carisma (CD 10)."
        }
      ],
      "lore": "Elementais maliciosos de ar e poeira fina atraídos por locais abandonados e fúnebres."
    },
    {
      "id": "mm24_magma_mephit",
      "source": "MM 2024",
      "priority": 1,
      "name": "Mephit de Magma",
      "en": "Magma Mephit",
      "size": "Pequeno",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1/2",
      "ac": 11,
      "hp": 18,
      "hpFormula": "4d6 + 4",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "fly": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 12,
        "CON": 12,
        "INT": 7,
        "SAB": 10,
        "CAR": 10
      },
      "skills": {
        "Furtividade": 3
      },
      "vulnerabilities": [
        "Frio"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Primordial (Ignan, Terran)",
      "habitats": [
        "Planos (Planos Elementais)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Explosão Mortal",
          "desc": "Explode ao morrer. TR DES CD 11, emanação de 1,5 m. Falha: 7 (2d6) Fogo (metade em sucesso)."
        }
      ],
      "actions": [
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d4+1",
          "dmgType": "Cortante",
          "extraDmg": "1d6 Fogo",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 3 (1d4 + 1) Cortante mais 3 (1d6) Fogo."
        },
        {
          "name": "Sopro de Fogo (Recarga 6)",
          "save": "DES CD 11",
          "dmg": "2d6",
          "dmgType": "Fogo",
          "desc": "TR DES CD 11, cone de 4,5 m. Falha: 7 (2d6) Fogo (metade em sucesso)."
        }
      ],
      "lore": "Mephits de terra e fogo que adoram derreter objetos e detestam magmins."
    },
    {
      "id": "mm24_ice_mephit",
      "source": "MM 2024",
      "priority": 1,
      "name": "Mephit do Gelo",
      "en": "Ice Mephit",
      "size": "Pequeno",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1/2",
      "ac": 11,
      "hp": 21,
      "hpFormula": "6d6",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "fly": 9
      },
      "attrs": {
        "FOR": 7,
        "DES": 13,
        "CON": 10,
        "INT": 9,
        "SAB": 11,
        "CAR": 12
      },
      "skills": {
        "Percepção": 2,
        "Furtividade": 3
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "immunities": [
        "Frio",
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Primordial (Aquan, Auran)",
      "habitats": [
        "Planos (Planos Elementais)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Explosão Mortal",
          "desc": "Explode ao morrer. TR CON CD 10, emanação de 1,5 m. Falha: 5 (2d4) Frio (metade em sucesso)."
        }
      ],
      "actions": [
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d4+1",
          "dmgType": "Cortante",
          "extraDmg": "1d4 Frio",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 3 (1d4 + 1) Cortante mais 2 (1d4) Frio."
        },
        {
          "name": "Névoa Obscurecente (1/Dia)",
          "desc": "Lança Névoa Obscurecente sem componentes usando Carisma."
        },
        {
          "name": "Sopro de Gelo (Recarga 6)",
          "save": "CON CD 10",
          "dmg": "2d6",
          "dmgType": "Frio",
          "desc": "TR CON CD 10, cone de 4,5 m. Falha: 7 (2d6) Frio (metade em sucesso)."
        }
      ],
      "lore": "Mephits compostos de ar gélido e água congelada que adoram pregar peças congelantes."
    },
    {
      "id": "mm24_myconid_adult",
      "source": "MM 2024",
      "priority": 1,
      "name": "Miconide Adulto",
      "en": "Myconid Adult",
      "size": "Médio",
      "type": "Planta",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "1/2",
      "ac": 12,
      "hp": 16,
      "hpFormula": "3d8 + 3",
      "initBonus": 0,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 10,
        "DES": 10,
        "CON": 12,
        "INT": 10,
        "SAB": 13,
        "CAR": 7
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 11",
      "languages": "Telepatia 72 m",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Enjoo Solar",
          "desc": "Sob luz solar, tem Desvantagem em Testes d20; morre após mais de 1 hora exposto à luz solar."
        }
      ],
      "actions": [
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 2,
          "reach": "1,5 m",
          "dmg": "1d8",
          "dmgType": "Concussão",
          "extraDmg": "1d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +2, alcance 1,5 m. Acerto: 4 (1d8) Concussão mais 3 (1d6) Veneno."
        },
        {
          "name": "Esporos Pacificadores (1/Dia)",
          "save": "CON CD 11",
          "desc": "TR CON CD 11, criatura visível a até 3 m. Falha: Atordoada (repete TR ao fim de cada turno; passa automaticamente após 1 minuto)."
        },
        {
          "name": "Esporos de Comunhão",
          "desc": "Expele esporos em emanação de 9 m. Criaturas na área com INT 2+ (exceto Constructos, Elementais e Mortos-Vivos) ganham telepatia de 9 m por 1 hora."
        }
      ],
      "lore": "Seres fúngicos pacíficos que defendem seus círculos subterrâneos com esporos atordoantes."
    },
    {
      "id": "mm24_modron_tridrone",
      "source": "MM 2024",
      "priority": 1,
      "name": "Modron Tridrone",
      "en": "Modron Tridrone",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "1/2",
      "ac": 15,
      "hp": 16,
      "hpFormula": "3d8 + 3",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 13,
        "CON": 12,
        "INT": 9,
        "SAB": 10,
        "CAR": 9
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
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Lança Mecânica."
        },
        {
          "name": "Lança Mecânica",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 3,
          "reach": "1,5 m",
          "range": "36 m",
          "dmg": "1d6+1",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo ou à Distância: +3, alcance 1,5 m ou distância 36 m. Acerto: 4 (1d6 + 1) Energia. Acerto ou Erro: retorna magicamente à mão após ataque à distância."
        }
      ],
      "lore": "Oficiais modrons de três faces que lideram unidades de modrons menores em combate."
    },
    {
      "id": "mm24_piercer",
      "source": "MM 2024",
      "priority": 1,
      "name": "Perfurador",
      "en": "Piercer",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/2",
      "ac": 15,
      "hp": 22,
      "hpFormula": "3d8 + 9",
      "initBonus": 3,
      "speed": {
        "walk": 1.5,
        "climb": 4.5
      },
      "attrs": {
        "FOR": 13,
        "DES": 13,
        "CON": 16,
        "INT": 1,
        "SAB": 7,
        "CAR": 3
      },
      "skills": {
        "Furtividade": 5
      },
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 18 m; Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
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
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d8+1",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 5 (1d8 + 1) Perfurante."
        },
        {
          "name": "Queda",
          "save": "DES CD 11",
          "dmg": "3d6",
          "dmgType": "Perfurante",
          "desc": "Despenca do teto. TR DES CD 11, uma criatura diretamente abaixo. Falha: 10 (3d6) Perfurante. Falha ou Sucesso: o perfurador reduz em 20 qualquer dano sofrido pela queda."
        }
      ],
      "lore": "Forma larval dos estranguladores que se disfarça de estalactite e cai sobre exploradores subterrâneos."
    },
    /* === ENTREGA 03: Monster Manual 2024 (Parte 5 + Parte 6 Monstros R-Z) === */
    {
      "id": "mm24_scout",
      "source": "MM 2024",
      "priority": 1,
      "name": "Batedor",
      "en": "Scout",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1/2",
      "ac": 13,
      "acNote": "Armadura de Couro",
      "hp": 16,
      "hpFormula": "3d8 + 3",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 14,
        "CON": 12,
        "INT": 11,
        "SAB": 13,
        "CAR": 11
      },
      "skills": {
        "Natureza": 4,
        "Percepção": 5,
        "Furtividade": 6,
        "Sobrevivência": 5
      },
      "gear": [
        "Armadura de Couro",
        "Arco Longo",
        "Espada Curta"
      ],
      "senses": "Percepção passiva 15",
      "languages": "Comum mais um outro idioma",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Implementos, Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Espada Curta ou Arco Longo em qualquer combinação."
        },
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Perfurante."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "45/180 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +4, alcance 45/180 m. Acerto: 6 (1d8 + 2) Perfurante."
        }
      ],
      "lore": "Exploradores, rastreadores e arqueiros habilidosos treinados para sobreviver e vigiar os ermos."
    },
    {
      "id": "mm24_warhorse_skeleton",
      "source": "MM 2024",
      "priority": 1,
      "name": "Cavalo de Guerra Esqueleto",
      "en": "Warhorse Skeleton",
      "size": "Grande",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "1/2",
      "ac": 13,
      "hp": 22,
      "hpFormula": "3d10 + 6",
      "initBonus": 1,
      "speed": {
        "walk": 18
      },
      "attrs": {
        "FOR": 18,
        "DES": 12,
        "CON": 15,
        "INT": 2,
        "SAB": 8,
        "CAR": 5
      },
      "vulnerabilities": [
        "Concussão"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Nenhum",
      "habitats": [
        "Planos (Pendor das Sombras)",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Cascos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 7 (1d6 + 4) Concussão; se Grande ou menor e o esqueleto se moveu 6 m ou mais em linha reta imediatamente antes, fica Caído."
        }
      ],
      "lore": "Montarias esqueléticas obedientes envoltas em restos de bardas apodrecidas."
    },
    {
      "id": "mm24_sahuagin_warrior",
      "source": "MM 2024",
      "priority": 1,
      "name": "Guerreiro Sahuagin",
      "en": "Sahuagin Warrior",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "1/2",
      "ac": 12,
      "hp": 22,
      "hpFormula": "4d8 + 4",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "swim": 12
      },
      "attrs": {
        "FOR": 13,
        "DES": 11,
        "CON": 12,
        "INT": 12,
        "SAB": 13,
        "CAR": 9
      },
      "skills": {
        "Percepção": 5
      },
      "resistances": [
        "Ácido",
        "Frio"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 15",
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
          "desc": "Respira ar e água, mas precisa submergir ao menos uma vez a cada 4 horas para não sufocar fora d'água."
        },
        {
          "name": "Telepatia com Tubarões",
          "desc": "Controla magicamente tubarões a até 36 m usando telepatia especial."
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
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d6+1",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 4 (1d6 + 1) Cortante."
        }
      ],
      "bonusActions": [
        {
          "name": "Investida Aquática",
          "desc": "Nada até seu deslocamento de natação em linha reta em direção a um inimigo visível."
        }
      ],
      "lore": "Os temidos 'demônios do mar', saqueadores marinhos devotos do deus-tubarão Sekolah."
    },
    {
      "id": "mm24_troll_limb",
      "source": "MM 2024",
      "priority": 1,
      "name": "Membro de Troll",
      "en": "Troll Limb",
      "size": "Pequeno",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "1/2",
      "ac": 13,
      "hp": 14,
      "hpFormula": "4d6",
      "initBonus": 1,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 18,
        "DES": 12,
        "CON": 10,
        "INT": 1,
        "SAB": 9,
        "CAR": 1
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Nenhum",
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
          "name": "Regeneração",
          "desc": "Recupera 5 PV no início de cada turno. Não funciona no próximo turno se sofrer dano de Ácido ou Fogo; só morre se iniciar o turno com 0 PV sem regenerar."
        },
        {
          "name": "Cria de Troll",
          "desc": "Possui os mesmos sentidos de um troll inteiro. Se não destruído em 24 horas, rola 1d12: em 12, cresce e torna-se um Troll completo; caso contrário, murcha e morre."
        }
      ],
      "actions": [
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d4+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 9 (2d4 + 4) Cortante."
        }
      ],
      "lore": "Extremidade decepada de um troll que continua rastejando, atacando e podendo gerar um novo troll completo."
    },
    {
      "id": "mm24_rust_monster",
      "source": "MM 2024",
      "priority": 1,
      "name": "Monstro da Ferrugem",
      "en": "Rust Monster",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/2",
      "ac": 14,
      "hp": 33,
      "hpFormula": "6d8 + 6",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 13,
        "DES": 12,
        "CON": 13,
        "INT": 2,
        "SAB": 13,
        "CAR": 6
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Faro de Ferro",
          "desc": "Detecta a localização exata de metal ferroso a até 9 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e usa Antenas duas vezes."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d8+1",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 5 (1d8 + 1) Perfurante."
        },
        {
          "name": "Antenas",
          "save": "DES CD 11",
          "desc": "Alvo: armadura ou arma de metal não mágica vestida ou carregada a até 1,5 m. TR DES CD 11 do portador. Falha: -1 permanente na CA da armadura (destruída se chegar a 10) ou -1 no ataque da arma (destruída em -5); reparável com Consertar."
        },
        {
          "name": "Destruir Metal",
          "desc": "Toca um objeto de metal não mágico não vestido/carregado a até 1,5 m, destruindo um cubo de 30 cm dele."
        }
      ],
      "reactions": [
        {
          "name": "Antenas Reflexivas",
          "desc": "Gatilho: atingido por uma jogada de ataque. Usa Antenas."
        }
      ],
      "lore": "Catadores quitinosos do Subterrâneo que farejam e corroem ferro e aço com suas antenas plumosas."
    },
    {
      "id": "mm24_shadow",
      "source": "MM 2024",
      "priority": 1,
      "name": "Sombra",
      "en": "Shadow",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "1/2",
      "ac": 12,
      "hp": 27,
      "hpFormula": "5d8 + 5",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 6,
        "DES": 14,
        "CON": 13,
        "INT": 6,
        "SAB": 10,
        "CAR": 8
      },
      "skills": {
        "Furtividade": 6
      },
      "vulnerabilities": [
        "Radiante"
      ],
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo",
        "Elétrico",
        "Trovejante"
      ],
      "immunities": [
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
        "Contido",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Planos (Pendor das Sombras)",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Amorfo",
          "desc": "Pode passar por espaços de até 2,5 cm sem gastar movimento extra."
        },
        {
          "name": "Fraqueza à Luz Solar",
          "desc": "Sob luz solar, tem Desvantagem em Testes d20."
        }
      ],
      "actions": [
        {
          "name": "Golpe Drenante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Necrótico",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Necrótico, e o valor de Força do alvo diminui em 1d4 (morre se chegar a 0). Um Humanoide morto por este ataque ergue-se como Sombra em 1d4 horas."
        }
      ],
      "bonusActions": [
        {
          "name": "Furtividade Sombria",
          "desc": "Em meia-luz ou escuridão, realiza a ação Esconder-se."
        }
      ],
      "lore": "Vultos incorpóreos que drenam a força vital dos vivos e transformam suas vítimas em novas sombras."
    },
    {
      "id": "mm24_satyr",
      "source": "MM 2024",
      "priority": 1,
      "name": "Sátiro",
      "en": "Satyr",
      "size": "Médio",
      "type": "Fada",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "1/2",
      "ac": 13,
      "hp": 31,
      "hpFormula": "7d8",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 12,
        "DES": 16,
        "CON": 11,
        "INT": 12,
        "SAB": 10,
        "CAR": 14
      },
      "skills": {
        "Percepção": 2,
        "Atuação": 6,
        "Furtividade": 5
      },
      "senses": "Percepção passiva 12",
      "languages": "Comum, Élfico, Silvestre",
      "habitats": [
        "Floresta",
        "Planos (Agrestia das Fadas)"
      ],
      "treasure": "Implementos",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Cascos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 5 (1d4 + 3) Concussão; se Médio ou menor, empurrado até 3 m em linha reta para longe."
        },
        {
          "name": "Zombaria",
          "save": "SAB CD 12",
          "dmg": "1d6+2",
          "dmgType": "Psíquico",
          "desc": "TR SAB CD 12, criatura visível a até 27 m. Falha: 5 (1d6 + 2) Psíquico."
        }
      ],
      "lore": "Foliões feéricos de chifres e cascos que celebram a alegria indomada das florestas."
    },
    {
      "id": "mm24_tough",
      "source": "MM 2024",
      "priority": 1,
      "name": "Valentão",
      "en": "Tough",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1/2",
      "ac": 12,
      "acNote": "Armadura de Couro",
      "hp": 32,
      "hpFormula": "5d8 + 10",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 12,
        "CON": 14,
        "INT": 10,
        "SAB": 10,
        "CAR": 11
      },
      "gear": [
        "Besta Pesada",
        "Armadura de Couro",
        "Maça"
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
          "name": "Maça",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Concussão."
        },
        {
          "name": "Besta Pesada",
          "atkType": "À Distância",
          "atkBonus": 3,
          "range": "30/120 m",
          "dmg": "1d10+1",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +3, alcance 30/120 m. Acerto: 6 (1d10 + 1) Perfurante."
        }
      ],
      "lore": "Capangas, guarda-costas e brigões de taverna que impõem sua vontade pela força bruta."
    },
    {
      "id": "mm24_worg",
      "source": "MM 2024",
      "priority": 1,
      "name": "Worg",
      "en": "Worg",
      "size": "Grande",
      "type": "Fada",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1/2",
      "ac": 13,
      "hp": 26,
      "hpFormula": "4d10 + 4",
      "initBonus": 1,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 16,
        "DES": 13,
        "CON": 13,
        "INT": 7,
        "SAB": 11,
        "CAR": 8
      },
      "skills": {
        "Percepção": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Goblin, Worg",
      "habitats": [
        "Floresta",
        "Planície",
        "Colina",
        "Planos (Agrestia das Fadas)"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 7 (1d8 + 3) Perfurante, e a próxima jogada de ataque contra o alvo antes do início do próximo turno do worg tem Vantagem."
        }
      ],
      "lore": "Caçadores lupinos maliciosos e falantes que frequentemente servem de montaria para goblinoides."
    },
    /* === ENTREGA 04: Monster Manual 2024 (Apêndice A: Animais) === */
    {
      "id": "mm24_giant_goat",
      "source": "MM 2024",
      "priority": 1,
      "name": "Bode Gigante",
      "en": "Giant Goat",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/2",
      "ac": 11,
      "hp": 19,
      "hpFormula": "3d10 + 3",
      "initBonus": 1,
      "speed": {
        "walk": 12,
        "climb": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 13,
        "CON": 12,
        "INT": 3,
        "SAB": 12,
        "CAR": 6
      },
      "saves": {
        "FOR": 5
      },
      "skills": {
        "Percepção": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Planície",
        "Colina",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Investida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Concussão; se Grande ou menor e o bode se moveu 6 m+ em linha reta antes, causa 5 (2d4) Concussão extra e fica Caído."
        }
      ],
      "lore": "Caprino colossal de encostas rochosas e montanhas (também usado para representar búfalos)."
    },
    {
      "id": "mm24_warhorse",
      "source": "MM 2024",
      "priority": 1,
      "name": "Cavalo de Guerra",
      "en": "Warhorse",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/2",
      "ac": 11,
      "hp": 19,
      "hpFormula": "3d10 + 3",
      "initBonus": 1,
      "speed": {
        "walk": 18
      },
      "attrs": {
        "FOR": 18,
        "DES": 12,
        "CON": 13,
        "INT": 2,
        "SAB": 12,
        "CAR": 7
      },
      "saves": {
        "SAB": 3
      },
      "senses": "Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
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
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d4+4",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 9 (2d4 + 4) Concussão; se Grande ou menor e o cavalo se moveu 6 m+ em linha reta antes, causa 5 (2d4) Concussão extra e fica Caído."
        }
      ],
      "lore": "Ginete poderoso treinado para resistir ao caos do combate e investir contra formações inimigas."
    },
    {
      "id": "mm24_giant_seahorse",
      "source": "MM 2024",
      "priority": 1,
      "name": "Cavalo-Marinho Gigante",
      "en": "Giant Seahorse",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/2",
      "ac": 14,
      "hp": 16,
      "hpFormula": "3d10",
      "initBonus": 1,
      "speed": {
        "walk": 1.5,
        "swim": 12
      },
      "attrs": {
        "FOR": 15,
        "DES": 12,
        "CON": 11,
        "INT": 2,
        "SAB": 12,
        "CAR": 5
      },
      "senses": "Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Respiração Aquática",
          "desc": "Pode respirar apenas debaixo d'água."
        }
      ],
      "actions": [
        {
          "name": "Investida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 9 (2d6 + 2) Concussão, ou 11 (2d8 + 2) se o cavalo-marinho se moveu 6 m+ em linha reta antes."
        }
      ],
      "bonusActions": [
        {
          "name": "Impulso de Bolhas",
          "desc": "Debaixo d'água, move-se até metade de seu deslocamento de natação sem provocar ataques de oportunidade."
        }
      ],
      "lore": "Montaria aquática ágil frequentemente domada por tritões, elfos marinhos e sereianos."
    },
    {
      "id": "mm24_crocodile",
      "source": "MM 2024",
      "priority": 1,
      "name": "Crocodilo",
      "en": "Crocodile",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/2",
      "ac": 12,
      "hp": 13,
      "hpFormula": "2d10 + 2",
      "initBonus": 0,
      "speed": {
        "walk": 6,
        "swim": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 10,
        "CON": 13,
        "INT": 2,
        "SAB": 10,
        "CAR": 5
      },
      "saves": {
        "CON": 3
      },
      "skills": {
        "Furtividade": 2
      },
      "senses": "Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Costa",
        "Pântano",
        "Urbano"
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
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 6 (1d8 + 2) Perfurante; se Médio ou menor, fica Agarrado (CD 12 para escapar) e Contido até escapar."
        }
      ],
      "lore": "Réptil predador de emboscada que aguarda submerso em rios, pântanos e esgotos."
    },
    {
      "id": "mm24_swarm_of_insects",
      "source": "MM 2024",
      "priority": 1,
      "name": "Enxame de Insetos",
      "en": "Swarm of Insects",
      "size": "Médio",
      "type": "Besta",
      "tag": "Enxame de Miúdos",
      "alignment": "Sem Alinhamento",
      "cr": "1/2",
      "ac": 11,
      "hp": 19,
      "hpFormula": "3d8 + 6",
      "initBonus": 1,
      "speed": {
        "walk": 6,
        "climb": 6,
        "fly": 6
      },
      "attrs": {
        "FOR": 3,
        "DES": 13,
        "CON": 14,
        "INT": 1,
        "SAB": 7,
        "CAR": 1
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
      "senses": "Percepção às Cegas 9 m; Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Floresta",
        "Planície",
        "Colina",
        "Pântano",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Escalada Aracnídea",
          "desc": "Se possuir deslocamento de escalada, pode escalar superfícies difíceis, inclusive tetos, sem teste."
        },
        {
          "name": "Enxame",
          "desc": "Pode ocupar o espaço de outra criatura e passar por aberturas suficientes para um inseto Miúdo. Não recupera PV nem ganha PV temporários."
        }
      ],
      "actions": [
        {
          "name": "Mordidas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "2d4+1",
          "dmgType": "Veneno",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 6 (2d4 + 1) Veneno, ou 3 (1d4 + 1) se o enxame estiver Sangrando."
        }
      ],
      "lore": "Praga rastejante ou voadora de besouros, vespas, aranhas ou centopeias (escalada ou voo 6 m à escolha do Mestre)."
    },
    {
      "id": "mm24_ape",
      "source": "MM 2024",
      "priority": 1,
      "name": "Símio",
      "en": "Ape",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/2",
      "ac": 12,
      "hp": 19,
      "hpFormula": "3d8 + 6",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 14,
        "INT": 6,
        "SAB": 12,
        "CAR": 7
      },
      "skills": {
        "Atletismo": 5,
        "Percepção": 3
      },
      "senses": "Percepção passiva 13",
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
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 5 (1d4 + 3) Concussão."
        },
        {
          "name": "Rocha (Recarga 6)",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "7,5/15 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "desc": "Ataque à Distância: +5, alcance 7,5/15 m. Acerto: 10 (2d6 + 3) Concussão."
        }
      ],
      "lore": "Primata forte e escalador das florestas tropicais, capaz de arremessar pedras contra ameaças."
    },
    {
      "id": "mm24_reef_shark",
      "source": "MM 2024",
      "priority": 1,
      "name": "Tubarão de Recife",
      "en": "Reef Shark",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/2",
      "ac": 12,
      "hp": 22,
      "hpFormula": "4d8 + 4",
      "initBonus": 2,
      "speed": {
        "walk": 1.5,
        "swim": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 15,
        "CON": 13,
        "INT": 1,
        "SAB": 10,
        "CAR": 4
      },
      "skills": {
        "Percepção": 2
      },
      "senses": "Percepção às Cegas 9 m; Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Táticas de Matilha",
          "desc": "Vantagem em ataques contra uma criatura se pelo menos um aliado não Incapacitado estiver a até 1,5 m dela."
        },
        {
          "name": "Respiração Aquática",
          "desc": "Pode respirar apenas debaixo d'água."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d4+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 7 (2d4 + 2) Perfurante."
        }
      ],
      "lore": "Tubarão costeiro de médio porte que patrulha corais e águas rasas em grupo."
    },
    {
      "id": "mm24_black_bear",
      "source": "MM 2024",
      "priority": 1,
      "name": "Urso Negro",
      "en": "Black Bear",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/2",
      "ac": 11,
      "hp": 19,
      "hpFormula": "3d8 + 6",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "climb": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 12,
        "CON": 14,
        "INT": 2,
        "SAB": 12,
        "CAR": 7
      },
      "skills": {
        "Percepção": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Dilacerar."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Cortante."
        }
      ],
      "lore": "Urso onívoro versátil, excelente escalador e nadador de bosques temperados."
    },
    {
      "id": "mm24_giant_wasp",
      "source": "MM 2024",
      "priority": 1,
      "name": "Vespa Gigante",
      "en": "Giant Wasp",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/2",
      "ac": 13,
      "hp": 22,
      "hpFormula": "5d8",
      "initBonus": 2,
      "speed": {
        "walk": 3,
        "fly": 15
      },
      "attrs": {
        "FOR": 10,
        "DES": 14,
        "CON": 10,
        "INT": 1,
        "SAB": 10,
        "CAR": 3
      },
      "senses": "Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planície",
        "Urbano"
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
          "name": "Ferrão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "extraDmg": "2d4 Veneno",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Perfurante mais 5 (2d4) Veneno."
        }
      ],
      "lore": "Inseto voador agressivo do tamanho de um cão armado com ferrão peçonhento."
    },
    /* === ENTREGA 06: Mordenkainen Presents: Monsters of the Multiverse (Parte 2) === */
    {
      "id": "mpmm_swarm_of_rot_grubs",
      "source": "MPMM",
      "priority": 2,
      "name": "Enxame de Larvas Pútridas",
      "en": "Swarm of Rot Grubs",
      "size": "Médio",
      "type": "Besta",
      "tag": "Enxame de Miúdos",
      "alignment": "Sem Alinhamento",
      "cr": "1/2",
      "ac": 8,
      "hp": 22,
      "hpFormula": "5d8",
      "initBonus": -2,
      "speed": {
        "walk": 1.5,
        "climb": 1.5
      },
      "attrs": {
        "FOR": 2,
        "DES": 7,
        "CON": 10,
        "INT": 1,
        "SAB": 2,
        "CAR": 1
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Cortante",
        "Perfurante"
      ],
      "conditionImmunities": [
        "Agarrado",
        "Amedrontado",
        "Caído",
        "Contido",
        "Enfeitiçado",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Percepção às Cegas 3 m; Percepção passiva 6",
      "languages": "Nenhum",
      "habitats": [
        "Pântano",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Enxame",
          "desc": "Pode ocupar o espaço de outra criatura e passar por frestas de uma larva Miúda; não recupera PV nem ganha PV temporários."
        }
      ],
      "actions": [
        {
          "name": "Mordidas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 0,
          "reach": "0 m",
          "dmg": "2d6",
          "dmgType": "Perfurante",
          "save": "CON CD 10",
          "desc": "Ataque Corpo a Corpo: +0, criatura no espaço do enxame. Acerto: 7 (2d6) Perfurante; TR CON CD 10 ou Envenenado sofrendo 3 (1d6) Veneno ao fim de cada turno (sofrer Fogo permite repetir TR; morre se terminar turno a 0 PV)."
        }
      ],
      "lore": "Massa horripilante de vermes necrófagos que escavam para dentro da carne rumo aos órgãos vitais."
    },
    {
      "id": "mpmm_darkling",
      "source": "MPMM",
      "priority": 2,
      "name": "Escurídeo",
      "en": "Darkling",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "1/2",
      "ac": 14,
      "hp": 13,
      "hpFormula": "3d6 + 3",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 9,
        "DES": 16,
        "CON": 12,
        "INT": 10,
        "SAB": 12,
        "CAR": 10
      },
      "skills": {
        "Acrobacia": 5,
        "Enganação": 2,
        "Furtividade": 7,
        "Percepção": 5
      },
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Élfico, Silvestre",
      "habitats": [
        "Floresta",
        "Pântano",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Morte Luminosa",
          "desc": "Ao morrer, corpo e pertences não metálicos/mágicos viram cinzas num clarão de 3 m: TR CON CD 10 ou Cego até o fim do próximo turno."
        },
        {
          "name": "Sensibilidade à Luz",
          "desc": "Sob luz plena, Desvantagem em ataques e Percepção visual."
        }
      ],
      "actions": [
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 5,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Necrótico",
          "desc": "Ataque Corpo a Corpo ou à Distância: +5, alcance 1,5 m ou 6/18 m. Acerto: 5 (1d4 + 3) Perfurante mais 7 (2d6) Necrótico."
        }
      ],
      "lore": "Feérico amaldiçoado pela Rainha do Verão que absorve luz, vive sob cidades como ladrão e explode em clarão ao morrer."
    },
    {
      "id": "mpmm_skulk",
      "source": "MPMM",
      "priority": 2,
      "name": "Esquivo",
      "en": "Skulk",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "1/2",
      "ac": 14,
      "hp": 18,
      "hpFormula": "4d8",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 6,
        "DES": 19,
        "CON": 10,
        "INT": 10,
        "SAB": 7,
        "CAR": 1
      },
      "saves": {
        "CON": 2
      },
      "skills": {
        "Furtividade": 8
      },
      "conditionImmunities": [
        "Cego"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 8",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Costa",
        "Floresta",
        "Pântano",
        "Subterrâneo",
        "Urbano",
        "Planar (Sombral)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Invisibilidade Falível",
          "desc": "Permanentemente Invisível, mas visível por crianças (≤10 anos), em reflexos de espelhos/superfícies ou sob luz de vela sepulcral."
        },
        {
          "name": "Sem Rastro",
          "desc": "Não deixa rastros de passagem."
        }
      ],
      "actions": [
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d4+4",
          "dmgType": "Cortante",
          "extraDmg": "1d6 Necrótico",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 6 (1d4 + 4) Cortante mais 3 (1d6) Necrótico."
        }
      ],
      "lore": "Carcaça sem identidade perdida no Sombral, permanentemente invisível exceto para crianças, espelhos e velas sepulcrais."
    },
    {
      "id": "mpmm_stench_kow",
      "source": "MPMM",
      "priority": 2,
      "name": "Vaka Fétida",
      "en": "Stench Kow",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Gado",
      "alignment": "Sem Alinhamento",
      "cr": "1/2",
      "ac": 10,
      "hp": 15,
      "hpFormula": "2d10 + 4",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 10,
        "CON": 14,
        "INT": 2,
        "SAB": 10,
        "CAR": 4
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Veneno"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Planície",
        "Urbano",
        "Planar (Planos Inferiores)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Fedor",
          "desc": "Não-vaka fétida que inicie turno a até 1,5 m faz TR CON CD 12 ou fica Envenenada até o início do próximo turno (imune 1 h após passar)."
        }
      ],
      "actions": [
        {
          "name": "Chifres",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 7 (1d6 + 4) Perfurante, mais 7 (2d6) Perfurante se moveu 6 m+ em linha reta antes."
        }
      ],
      "lore": "Bisão deformado dos Planos Inferiores que exala um miasma tóxico nauseante."
    },
    /* === ENTREGA 07: Mordenkainen Presents: Monsters of the Multiverse (Parte 3) === */
    {
      "id": "mpmm_gnoll_hunter",
      "source": "MPMM",
      "priority": 2,
      "name": "Gnoll Caçador",
      "en": "Gnoll Hunter",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "1/2",
      "ac": 13,
      "hp": 22,
      "hpFormula": "4d8 + 4",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 14,
        "CON": 12,
        "INT": 8,
        "SAB": 12,
        "CAR": 8
      },
      "skills": {
        "Furtividade": 4,
        "Percepção": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Gnoll",
      "habitats": [
        "Ártico",
        "Floresta",
        "Planície",
        "Colina"
      ],
      "treasure": "Armamentos",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Mordida, Lança ou Arco Longo."
        },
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
          "name": "Lança",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 4,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +4, alcance 1,5 m ou 6/18 m. Acerto: 5 (1d6 + 2) ou 6 (1d8 + 2) Perfurante."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "45/180 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +4, alcance 45/180 m. Acerto: 6 (1d8 + 2) Perfurante e reduz deslocamento do alvo em 3 m até o fim do próximo turno."
        }
      ],
      "bonusActions": [
        {
          "name": "Frenesi",
          "desc": "Quando reduz uma criatura a 0 PV com ataque corpo a corpo em seu turno, move-se até metade do deslocamento e faz um ataque de Mordida."
        }
      ],
      "lore": "Batedor furtivo de bandos gnolls que aleija presas à distância com flechas cruelmente farpadas."
    },
    {
      "id": "mpmm_firenewt_warrior",
      "source": "MPMM",
      "priority": 2,
      "name": "Lagarto Ígneo Guerreiro",
      "en": "Firenewt Warrior",
      "size": "Médio",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1/2",
      "ac": 13,
      "hp": 27,
      "hpFormula": "5d8 + 5",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 13,
        "CON": 12,
        "INT": 7,
        "SAB": 11,
        "CAR": 8
      },
      "immunities": [
        "Fogo"
      ],
      "senses": "Percepção passiva 10",
      "languages": "Dracônico, Ignan",
      "habitats": [
        "Deserto",
        "Colina",
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Cimitarra."
        },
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
          "name": "Cuspe de Fogo (Recarga DC/DL)",
          "save": "DES CD 11",
          "dmg": "2d8",
          "dmgType": "Fogo",
          "desc": "Criatura a até 3 m: TR DES CD 11 ou 9 (2d8) Fogo (metade em sucesso)."
        }
      ],
      "lore": "Combatente anfíbio de regiões vulcânicas que cospe chamas e cavalga andarilhos gigantes."
    },
    /* === ENTREGA 08: Mordenkainen Presents: Monsters of the Multiverse (Parte 4) === */
    {
      "id": "mpmm_nupperibo",
      "source": "MPMM",
      "priority": 2,
      "name": "Nuperibo",
      "en": "Nupperibo",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "1/2",
      "ac": 13,
      "hp": 11,
      "hpFormula": "2d8 + 2",
      "initBonus": 0,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 16,
        "DES": 11,
        "CON": 13,
        "INT": 3,
        "SAB": 8,
        "CAR": 1
      },
      "skills": {
        "Percepção": 1
      },
      "resistances": [
        "Ácido",
        "Frio"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Cego",
        "Enfeitiçado",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 6 m (cego além disso); Percepção passiva 11",
      "languages": "Entende Infernal, mas não fala",
      "habitats": [
        "Planar (Nove Infernos)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Nuvem de Vermes",
          "desc": "Não-diabo que inicie turno a até 6 m faz TR CON CD 11 (Desv. se perto de 2+ nuperibos) ou sofre 5 (2d4) Ácido."
        },
        {
          "name": "Rastreador Guiado",
          "desc": "Nos Nove Infernos, rastreia perfeitamente qualquer criatura ferida pela Nuvem de Vermes nas últimas 24 h."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Perfurante."
        }
      ],
      "lore": "Diabo patético cercado por nuvens corrosivas de vermes que marcha cegamente em bandos nos Nove Infernos."
    },
    {
      "id": "mpmm_gazer",
      "source": "MPMM",
      "priority": 2,
      "name": "Olheiro",
      "en": "Gazer",
      "size": "Miúdo",
      "type": "Aberração",
      "tag": "Observador",
      "alignment": "Neutro e Mau",
      "cr": "1/2",
      "ac": 13,
      "hp": 13,
      "hpFormula": "3d4 + 6",
      "initBonus": 3,
      "speed": {
        "walk": 0,
        "fly": 9
      },
      "attrs": {
        "FOR": 3,
        "DES": 17,
        "CON": 14,
        "INT": 3,
        "SAB": 10,
        "CAR": 7
      },
      "saves": {
        "SAB": 2
      },
      "skills": {
        "Furtividade": 5,
        "Percepção": 4
      },
      "conditionImmunities": [
        "Caído"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Mimetismo",
          "desc": "Imita sons simples de fala em qualquer idioma (Intuição CD 10 para discernir)."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 1 Perfurante."
        },
        {
          "name": "Raios Oculares",
          "desc": "Dispara 2 raios aleatórios distintos (1–4) em 1 ou 2 alvos visíveis a até 18 m (CD 12): 1 Pasmante (SAB: Enfeitiçado até próx. turno, metade do desloc., Desv. em ataques); 2 Medo (SAB: Amedrontado até próx. turno); 3 Congelante (DES: 10 [3d6] Frio); 4 Telecinético (FOR: empurra criatura Média ou menor até 9 m ou move objeto Miúdo)."
        }
      ],
      "bonusActions": [
        {
          "name": "Agressivo",
          "desc": "Move-se até seu deslocamento em direção a uma criatura hostil visível."
        }
      ],
      "lore": "Observador em miniatura nascido dos sonhos de um observador que imita vozes de forma estridente e pode servir como familiar."
    },
    {
      "id": "mpmm_chitine",
      "source": "MPMM",
      "priority": 2,
      "name": "Quitina",
      "en": "Chitine",
      "size": "Pequeno",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "1/2",
      "ac": 14,
      "hp": 18,
      "hpFormula": "4d6 + 4",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 14,
        "CON": 12,
        "INT": 10,
        "SAB": 10,
        "CAR": 7
      },
      "skills": {
        "Atletismo": 4,
        "Furtividade": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Subcomum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Ancestralidade Feérica",
          "desc": "Vantagem em salvaguardas contra ser Enfeitiçado e imune a sono mágico."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Sentido de Teia",
          "desc": "Em contato com uma teia, sabe a posição exata de qualquer outra criatura na mesma teia."
        },
        {
          "name": "Andar na Teia",
          "desc": "Ignora restrições de movimento causadas por teias."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Adaga."
        },
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 4,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +4, alcance 1,5 m ou 6/18 m. Acerto: 4 (1d4 + 2) Perfurante."
        }
      ],
      "lore": "Bípede aracnídeo de quatro braços nascido de rituais profanos de Lolth sobre elfos que tece colônias e armadilhas de teia."
    },
    /* === ENTREGA 10: MToF Exclusivo + Tome of Beasts (Parte 1) === */
    {
      "id": "tob_alseid",
      "source": "ToB",
      "priority": 4,
      "name": "Alseíde",
      "en": "Alseid",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "1/2",
      "ac": 14,
      "hp": 49,
      "hpFormula": "9d8 + 9",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 13,
        "DES": 17,
        "CON": 12,
        "INT": 8,
        "SAB": 16,
        "CAR": 8
      },
      "skills": {
        "Furtividade": 5,
        "Natureza": 3,
        "Percepção": 5,
        "Sobrevivência": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Comum, Élfico, Silvestre",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Amiga da Mata",
          "desc": "Em florestas, não deixa rastros e sempre sabe onde fica o norte."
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
          "desc": "Ataque Corpo a Corpo ou à Distância: +3, alcance 1,5 m ou 6/18 m. Acerto: 4 (1d6 + 1) ou 5 (1d8 + 1) Perfurante."
        },
        {
          "name": "Arco Curto",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "24/96 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +5, alcance 24/96 m. Acerto: 6 (1d6 + 3) Perfurante."
        }
      ],
      "lore": "Prima silvestre dos centauros com torso élfico, galhadas e corpo de cervo que protege clareiras sagradas."
    },
    {
      "id": "tob_library_automaton",
      "source": "ToB",
      "priority": 4,
      "name": "Autômato Bibliotecário",
      "en": "Library Automaton",
      "size": "Pequeno",
      "type": "Constructo",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "1/2",
      "ac": 13,
      "hp": 7,
      "hpFormula": "2d6",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 13,
        "CON": 10,
        "INT": 14,
        "SAB": 12,
        "CAR": 8
      },
      "skills": {
        "História": 4,
        "Investigação": 4
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 18 m, Visão Verdadeira 3 m; Percepção passiva 11",
      "languages": "Comum, Dialeto das Máquinas",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Repositório de Livros Extradimensional",
          "desc": "Estante interna como Bolsa Cabe Tudo exclusiva para materiais escritos."
        }
      ],
      "actions": [
        {
          "name": "Olhar de Confusão",
          "save": "INT CD 12",
          "dmg": "3d4+2",
          "dmgType": "Psíquico",
          "desc": "Criatura visível a até 12 m: TR INT CD 12 ou 9 (3d4 + 2) Psíquico e Desvantagem em testes/TR/ataques de INT até o fim do próximo turno (metade sem penalidade em sucesso)."
        },
        {
          "name": "Bibliotelecinese",
          "desc": "Como Mãos Mágicas apenas para livros, pergaminhos, mapas e escritos."
        }
      ],
      "lore": "Zelador mecânico de bibliotecas equipado com um olho humano doado e uma estante extradimensional interna."
    },
    {
      "id": "tob_clockwork_beetle",
      "source": "ToB",
      "priority": 4,
      "name": "Besouro Mecânico",
      "en": "Clockwork Beetle",
      "size": "Miúdo",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/2",
      "ac": 14,
      "hp": 15,
      "hpFormula": "6d4",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 15
      },
      "attrs": {
        "FOR": 8,
        "DES": 16,
        "CON": 10,
        "INT": 4,
        "SAB": 12,
        "CAR": 7
      },
      "saves": {
        "DES": 5
      },
      "skills": {
        "Furtividade": 5
      },
      "immunities": [
        "Psíquico",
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Entende Comum; Telepatia 30 m (com o criador)",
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
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d4 Veneno",
          "save": "CON CD 10",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Perfurante mais 5 (2d4) Veneno (TR CON CD 10 metade)."
        }
      ],
      "lore": "Inseto mecânico joalheiro altamente valorizado como familiar por aristocratas e magos-de-engrenagem."
    },
    {
      "id": "tob_bucca",
      "source": "ToB",
      "priority": 4,
      "name": "Bucca",
      "en": "Bucca",
      "size": "Miúdo",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1/2",
      "ac": 14,
      "hp": 27,
      "hpFormula": "5d4 + 15",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "fly": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 17,
        "INT": 13,
        "SAB": 9,
        "CAR": 16
      },
      "skills": {
        "Furtividade": 7,
        "Percepção": 1,
        "Prestidigitação": 7
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Anão, Darakhul",
      "habitats": [
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Sobrevoo",
          "desc": "Não provoca ataques de oportunidade ao voar para fora do alcance de um inimigo."
        },
        {
          "name": "Vulnerabilidade à Luz do Sol",
          "desc": "Sofre 1 Radiante por minuto sob luz solar."
        }
      ],
      "actions": [
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "save": "CON CD 13",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 5 (1d4 + 3) Perfurante; TR CON CD 13 (veneno) ou perde 1d2 FOR ao fim de cada turno (máx. 4 rodadas até passar; recupera em descanso longo)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 13, sem componentes materiais. À vontade: Invisibilidade. 3/dia cada: Escuridão, Golpe Constritor, Localizar Objeto."
        }
      ],
      "lore": "Feérico minúsculo de asas de morcego e pele negra que furta minérios de anões e treina morcegos em minas."
    },
    /* === ENTREGA 11: Tome of Beasts (Parte 2) === */
    {
      "id": "tob_bone_crab",
      "source": "ToB",
      "priority": 4,
      "name": "Caranguejo Ósseo",
      "en": "Bone Crab",
      "size": "Pequeno",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/2",
      "ac": 13,
      "hp": 33,
      "hpFormula": "6d6 + 12",
      "initBonus": 2,
      "speed": {
        "walk": 6,
        "swim": 3
      },
      "attrs": {
        "FOR": 10,
        "DES": 14,
        "CON": 14,
        "INT": 1,
        "SAB": 12,
        "CAR": 4
      },
      "skills": {
        "Furtividade": 4,
        "Percepção": 3
      },
      "resistances": [
        "Concussão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Costa"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Camuflagem Óssea",
          "desc": "Vantagem em Furtividade entre ossos."
        },
        {
          "name": "Consciência Coletiva",
          "desc": "Comunica perigos a outros caranguejos ósseos a até 30 m."
        },
        {
          "name": "Salto",
          "desc": "Salta até 3 m como movimento (conta como Desengajar ao afastar-se)."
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
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 9 (2d6 + 2) Cortante (transmite Febre Fantasmagórica: TR CON CD 11 ao fim do encontro ou +2 exaustão após 24 h)."
        }
      ],
      "lore": "Crustáceo necrófago costeiro que habita crânios como conchas e retém memórias dos cérebros que devora."
    },
    {
      "id": "tob_beggar_ghoul",
      "source": "ToB",
      "priority": 4,
      "name": "Carniçal Mendicante",
      "en": "Beggar Ghoul",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "1/2",
      "ac": 12,
      "hp": 13,
      "hpFormula": "3d8",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 15,
        "CON": 10,
        "INT": 12,
        "SAB": 11,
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Subcomum",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Fome Brutal",
          "desc": "Mordida contra criatura que ainda não agiu no combate é acerto crítico automático."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 9 (2d6 + 2) Perfurante (crítico automático contra quem ainda não agiu)."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d4+2",
          "dmgType": "Cortante",
          "save": "CON CD 10",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 7 (2d4 + 2) Cortante; não-elfo/morto-vivo faz TR CON CD 10 ou fica Paralisado por 1 min (repete TR ao fim do turno)."
        }
      ],
      "lore": "A casta mais miserável e faminta do Império Carniçal, usada como bucha de canhão ou mendigos esqueléticos."
    },
    {
      "id": "tob_burrowling",
      "source": "ToB",
      "priority": 4,
      "name": "Cavador",
      "en": "Burrowling",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Cavador",
      "alignment": "Leal e Neutro",
      "cr": "1/2",
      "ac": 13,
      "hp": 27,
      "hpFormula": "6d6 + 6",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "burrow": 3
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 12,
        "INT": 9,
        "SAB": 12,
        "CAR": 13
      },
      "skills": {
        "Percepção": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum",
      "habitats": [
        "Planície",
        "Colina"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Noção de Toca",
          "desc": "Vantagem em Percepção se houver outro cavador acordado a até 3 m."
        },
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques quando alvo está adjacente a outro cavador capaz de atacar."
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
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Cortante."
        },
        {
          "name": "Funda",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "9/36 m",
          "dmg": "1d4+3",
          "dmgType": "Concussão",
          "desc": "Ataque à Distância: +5, alcance 9/36 m. Acerto: 5 (1d4 + 3) Concussão."
        }
      ],
      "lore": "Humanoide escavador sociável de pelagem castanha que vive em tocas cooperativas nas pradarias e morre de solidão se isolado."
    },
    {
      "id": "tob_ravenfolk_scout",
      "source": "ToB",
      "priority": 4,
      "name": "Corveano Batedor",
      "en": "Ravenfolk Scout",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Kenku",
      "alignment": "Neutro",
      "cr": "1/2",
      "ac": 14,
      "hp": 21,
      "hpFormula": "6d8 - 6",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 14,
        "CON": 8,
        "INT": 10,
        "SAB": 15,
        "CAR": 12
      },
      "saves": {
        "DES": 4,
        "CON": 1,
        "SAB": 4,
        "CAR": 3
      },
      "skills": {
        "Enganação": 3,
        "Furtividade": 6,
        "Percepção": 6
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 16",
      "languages": "Comum, Dialeto da Pluma, Huggin",
      "habitats": [
        "Floresta",
        "Montanha",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Mimetismo",
          "desc": "Vantagem em Enganação que envolva mimetismo vocal."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Bicada e outro ataque corpo a corpo ou à distância."
        },
        {
          "name": "Asas Fantasmagóricas",
          "save": "DES CD 12",
          "desc": "Criaturas a até 1,5 m fazem TR DES CD 12 ou ficam Cegas até o início do próximo turno do corveano."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "45/180 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +4, alcance 45/180 m. Acerto: 6 (1d8 + 2) Perfurante."
        },
        {
          "name": "Bicada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 4 (1d4 + 2) Perfurante."
        },
        {
          "name": "Rapieira",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 6 (1d8 + 2) Perfurante."
        }
      ],
      "lore": "Espião e batedor aviário sem asas nascido das penas de Huginn e Muninn que rouba segredos e imita vozes."
    },
    /* === ENTREGA 12: Tome of Beasts (Parte 3) === */
    {
      "id": "tob_alehouse_drake",
      "source": "ToB",
      "priority": 4,
      "name": "Draco de Botequim",
      "en": "Alehouse Drake",
      "size": "Miúdo",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "1/2",
      "ac": 13,
      "hp": 65,
      "hpFormula": "10d4 + 40",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "fly": 24
      },
      "attrs": {
        "FOR": 7,
        "DES": 16,
        "CON": 19,
        "INT": 11,
        "SAB": 12,
        "CAR": 16
      },
      "saves": {
        "DES": 5
      },
      "skills": {
        "Enganação": 5,
        "Intuição": 3,
        "Persuasão": 5
      },
      "conditionImmunities": [
        "Inconsciente",
        "Paralisado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Conjuração de Esquecimento",
          "desc": "Quem falhar em TR mental contra sua magia esquece a origem da conjuração."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 8 (2d4 + 3) Cortante."
        },
        {
          "name": "Arma de Sopro (Recarga 5–6)",
          "save": "CON CD 14",
          "desc": "Cone de 4,5 m de gás intoxicante: Envenenado 1 min e TR CON CD 14 ou Atordoado por 1d6 rodadas."
        },
        {
          "name": "Toque Desconcertante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "save": "CAR CD 13",
          "desc": "TR CAR CD 13 ou Confusão por 1d4 rodadas (com +3 em perícias e ataques corpo a corpo de DES)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 13 (+5 ataque), sem componentes materiais. À vontade: Amigos, Zombaria Perversa. 5/dia cada: Acalmar Emoções, Gargalhada Nefasta, Raio Nauseante, Sussurros Dissonantes. 3/dia cada: Confusão, Invisibilidade."
        }
      ],
      "lore": "Pequeno draco fofoqueiro e bonachão de tavernas que manipula emoções de clientes e exala gás embriagante."
    },
    {
      "id": "tob_lantern_dragonette",
      "source": "ToB",
      "priority": 4,
      "name": "Dragonete-Lamparina",
      "en": "Lantern Dragonette",
      "size": "Miúdo",
      "type": "Dragão",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "1/2",
      "ac": 13,
      "hp": 28,
      "hpFormula": "8d4 + 8",
      "initBonus": 1,
      "speed": {
        "walk": 4.5,
        "fly": 12
      },
      "attrs": {
        "FOR": 7,
        "DES": 12,
        "CON": 13,
        "INT": 16,
        "SAB": 13,
        "CAR": 12
      },
      "saves": {
        "DES": 3,
        "SAB": 3,
        "CAR": 3
      },
      "skills": {
        "Arcanismo": 5,
        "História": 5,
        "Natureza": 5,
        "Percepção": 3,
        "Religião": 5
      },
      "conditionImmunities": [
        "Inconsciente",
        "Paralisado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Dracônico, Élfico, Primordial, Telepatia 18 m",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Lamparina de Ventre (1/Dia)",
          "desc": "Tendo comido 230 g de cera em 24 h, emite Chama Contínua por 3d20 minutos."
        },
        {
          "name": "Vulneráveis à Escuridão Mágica",
          "desc": "Em escuridão mágica, perde voo e lamparina e sofre 1d6 Radiante por minuto."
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
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 3 (1d4 + 1) Perfurante."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Inteligência, CD 13 (+5 ataque), sem componentes materiais. 1/dia cada: Leque Cromático, Mãos Flamejantes, Raio Ardente."
        }
      ],
      "lore": "Pequeno dragão de cera tagarela comedor de velas que ilumina bibliotecas com seu ventre brilhante."
    },
    /* === ENTREGA 13: Tome of Beasts (Parte 4) === */
    {
      "id": "tob_fraughashar",
      "source": "ToB",
      "priority": 4,
      "name": "Fraughashar",
      "en": "Fraughashar",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1/2",
      "ac": 15,
      "hp": 18,
      "hpFormula": "4d6 + 4",
      "initBonus": 2,
      "speed": {
        "walk": 7.5
      },
      "attrs": {
        "FOR": 8,
        "DES": 14,
        "CON": 12,
        "INT": 10,
        "SAB": 11,
        "CAR": 7
      },
      "skills": {
        "Furtividade": 4
      },
      "immunities": [
        "Frio"
      ],
      "senses": "Percepção passiva 10",
      "languages": "Silvestre",
      "habitats": [
        "Ártico",
        "Montanha"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Passo do Gelo",
          "desc": "Ignora terreno difícil rochoso, nevado ou congelado sem escorregar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um de Adaga."
        },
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
          "name": "Adaga",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 4,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +4, alcance 1,5 m ou 6/18 m. Acerto: 4 (1d4 + 2) Perfurante."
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
      "lore": "Feérico gélido de pele azul e nariz com pingentes de gelo que patrulha rios congelados a serviço da Rainha Nevada."
    },
    /* === ENTREGA 14: Tome of Beasts (Parte 5) === */
    {
      "id": "tob_rum_gremlin",
      "source": "ToB",
      "priority": 4,
      "name": "Gremlin do Rum",
      "en": "Rum Gremlin",
      "size": "Miúdo",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "1/2",
      "ac": 13,
      "hp": 22,
      "hpFormula": "5d4 + 10",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "climb": 3,
        "swim": 3
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 14,
        "INT": 12,
        "SAB": 9,
        "CAR": 12
      },
      "skills": {
        "Furtividade": 5
      },
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 10",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Costa",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Aura de Embriaguez",
          "desc": "Raio de 6 m: iniciar turno exige TR CON CD 12 (Desv. se bebeu álcool na última hora) ou Envenenado 1 h (cai Caído ao mover > metade do desloc.)."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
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
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 5 (1d4 + 3) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Cortante."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 11, sem componentes materiais. À vontade: Prestidigitação Arcana. 3/dia: Danação."
        }
      ],
      "lore": "Peste barriguda de cais e porões de navio que irradia aura de embriaguez para derrubar e emboscar marinheiros."
    },
    {
      "id": "tob_miremal",
      "source": "ToB",
      "priority": 4,
      "name": "Lodaçário",
      "en": "Miremal",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "1/2",
      "ac": 13,
      "hp": 22,
      "hpFormula": "5d6 + 5",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 12,
        "INT": 10,
        "SAB": 12,
        "CAR": 8
      },
      "skills": {
        "Furtividade": 5,
        "Percepção": 3,
        "Sobrevivência": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Silvestre, Umbralês",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Camuflagem do Pântano / Movimento Brutal",
          "desc": "Vantagem em Furtividade em pântano; se surpreender, ganha ataque extra como Ação Bônus no 1º turno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques (ao menos um de Garras)."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Cortante."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Perfurante."
        },
        {
          "name": "Vômito do Charco (Recarga 5–6)",
          "save": "CON CD 11",
          "desc": "Alvo a até 6 m: TR CON CD 11 ou Cego por 1d4 rodadas."
        }
      ],
      "reactions": [
        {
          "name": "Fuga Enlameada (1/Dia)",
          "desc": "Ao cair a 0 PV, cai para 1 PV dissolvendo-se em poça de lama móvel e reforma-se no próximo turno com Ação Bônus."
        }
      ],
      "lore": "Feérico amaldiçoado e coberto de fungos dos pântanos que chora lágrimas de sangue e ergue trilhas-armadilha para megeras e dragões negros."
    },
    {
      "id": "tob_skin_bat",
      "source": "ToB",
      "priority": 4,
      "name": "Morcego de Pele",
      "en": "Skin Bat",
      "size": "Pequeno",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1/2",
      "ac": 13,
      "hp": 14,
      "hpFormula": "4d6",
      "initBonus": 3,
      "speed": {
        "walk": 3,
        "fly": 12
      },
      "attrs": {
        "FOR": 12,
        "DES": 16,
        "CON": 10,
        "INT": 2,
        "SAB": 13,
        "CAR": 6
      },
      "skills": {
        "Percepção": 3
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Invocar Fúria de Morcegos",
          "desc": "Em perigo, grito atrai 1d4-1 Enxames de Morcegos em 1d6 rodadas."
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
          "save": "CON CD 10",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 5 (1d4 + 3) Perfurante, gruda (acertos automáticos; remover exige TR FOR CD 11 causando 1d4+3 Cortante à vítima) e TR CON CD 10 ou Paralisado 1d4 rodadas."
        }
      ],
      "lore": "Morcego morto-vivo de 2,4 m de envergadura feito de camadas de pele esfolada invocado por cultistas de Camazotz."
    },
    /* === ENTREGA 15: Tome of Beasts (Parte 6) === */
    {
      "id": "tob_war_ostrich",
      "source": "ToB",
      "priority": 4,
      "name": "Avestruz de Guerra",
      "en": "War Ostrich",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/2",
      "ac": 11,
      "hp": 42,
      "hpFormula": "5d10 + 15",
      "initBonus": 1,
      "speed": {
        "walk": 18
      },
      "attrs": {
        "FOR": 15,
        "DES": 12,
        "CON": 16,
        "INT": 2,
        "SAB": 10,
        "CAR": 5
      },
      "senses": "Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Planície",
        "Deserto"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Salto Parado / Salto de Batalha",
          "desc": "Salta 6 m horizontal ou 3 m vertical sem impulso; sem cavaleiro, saltar 3 m+ junto ao inimigo dá Vantagem nos ataques."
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
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 6 (1d8 + 2) Concussão."
        }
      ],
      "lore": "Ave corredora veloz e saltadora domesticada como montaria de cavalaria nas savanas e usada em cargas pelos nkosis."
    },
    {
      "id": "tob_morphoi",
      "source": "ToB",
      "priority": 4,
      "name": "Morfói",
      "en": "Morphoi",
      "size": "Médio",
      "type": "Planta",
      "tag": "Metamorfo",
      "alignment": "Caótico e Mau",
      "cr": "1/2",
      "ac": 13,
      "hp": 33,
      "hpFormula": "6d8 + 6",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 16,
        "CON": 13,
        "INT": 14,
        "SAB": 10,
        "CAR": 15
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Comum",
      "habitats": [
        "Costa",
        "Subaquático"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Imunidade a Efeitos Temporais",
          "desc": "Imune a todas as magias e efeitos relacionados ao tempo."
        }
      ],
      "actions": [
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 7 (1d8 + 3) Cortante."
        },
        {
          "name": "Tridente",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 2,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d8",
          "dmgType": "Perfurante",
          "desc": "Corpo a Corpo +2 (4 [1d8] duas mãos) ou Arremesso +5, 6/18 m (6 [1d6 + 3] Perfurante)."
        },
        {
          "name": "Arco Curto",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "24/96 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +5, alcance 24/96 m. Acerto: 6 (1d6 + 3) Perfurante."
        },
        {
          "name": "Metamorfo",
          "desc": "Polimorfa-se em qualquer criatura Média mantendo seus quatro olhos (muitas vezes ocultos na nuca ou mãos)."
        }
      ],
      "lore": "Planta metamorfa insular de quatro olhos que se infiltra em navios para sabotagem e assassinato a serviço de Mnemosine."
    },
    {
      "id": "tob_nkosi",
      "source": "ToB",
      "priority": 4,
      "name": "Nkosi",
      "en": "Nkosi",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Metamorfo, Nkosi",
      "alignment": "Leal e Neutro",
      "cr": "1/2",
      "ac": 15,
      "hp": 11,
      "hpFormula": "2d8 + 2",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 16,
        "CON": 12,
        "INT": 10,
        "SAB": 10,
        "CAR": 8
      },
      "skills": {
        "Sobrevivência": 2
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Comum",
      "habitats": [
        "Planície",
        "Deserto"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Mandíbula de Caçador",
          "desc": "Movendo 6 m+ em linha reta antes da Cimitarra, alvo faz TR FOR CD 13 ou Caído (permite Mordida como Ação Bônus)."
        }
      ],
      "actions": [
        {
          "name": "Cimitarra (Nkosi)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Cortante."
        },
        {
          "name": "Faca de Arremesso Mambele (Nkosi)",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "6/18 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +5, alcance 6/18 m. Acerto: 6 (1d6 + 3) Perfurante."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Perfurante."
        },
        {
          "name": "Metamorfo",
          "desc": "Transforma-se em leão Médio (desl. 15 m, sem fala) ou volta à forma humanoide."
        }
      ],
      "lore": "Humanoide leonino metamorfo de juba enfeitada com contas que caça nas savanas usando lâminas curvas."
    },
    /* === ENTREGA 16: Tome of Beasts (Parte 7 + Apêndice A) === */
    {
      "id": "tob_scorpion_cultist",
      "source": "ToB",
      "priority": 4,
      "name": "Cultista Escorpião",
      "en": "Scorpion Cultist",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Qualquer Raça",
      "alignment": "Neutro",
      "cr": "1/2",
      "ac": 13,
      "hp": 19,
      "hpFormula": "3d8 + 6",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 14,
        "CON": 15,
        "INT": 10,
        "SAB": 13,
        "CAR": 10
      },
      "skills": {
        "Enganação": 2,
        "Furtividade": 4,
        "Lidar com Animais": 2,
        "Percepção": 3
      },
      "resistances": [
        "Veneno"
      ],
      "senses": "Percepção passiva 15",
      "languages": "Comum",
      "habitats": [
        "Deserto",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Sentidos Aguçados",
          "desc": "Vantagem em testes de Percepção."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques corpo a corpo ou dois à distância."
        },
        {
          "name": "Cimitarra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Cortante",
          "extraDmg": "1d6 Veneno",
          "desc": "Acerto: 5 (1d6 + 2) Cortante mais 3 (1d6) Veneno."
        },
        {
          "name": "Funda",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "9/36 m",
          "dmg": "1d4+2",
          "dmgType": "Concussão",
          "desc": "Acerto: 4 (1d4 + 2) Concussão."
        }
      ],
      "lore": "Assassina e guardiã devota de Selket que protege nômades do deserto e caça blasfemos com cimitarras envenenadas."
    },
    {
      "id": "tob_clockwork_watchman",
      "source": "ToB",
      "priority": 4,
      "name": "Sentinela Mecânica",
      "en": "Clockwork Watchman",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/2",
      "ac": 14,
      "hp": 55,
      "hpFormula": "10d8 + 10",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 12,
        "CON": 12,
        "INT": 5,
        "SAB": 10,
        "CAR": 1
      },
      "saves": {
        "CON": 3
      },
      "skills": {
        "Atletismo": 4,
        "Percepção": 4
      },
      "immunities": [
        "Psíquico",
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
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
        }
      ],
      "actions": [
        {
          "name": "Alabarda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "3 m",
          "dmg": "1d10+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 3 m. Acerto: 7 (1d10 + 2) Cortante."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Concussão."
        },
        {
          "name": "Canhão de Rede (4 cargas)",
          "atkType": "À Distância",
          "atkBonus": 3,
          "range": "1,5/4,5 m",
          "desc": "Alvo Grande ou menor fica Contido (ação FOR CD 10 ou 5 Cortante na rede [CA 10] liberta)."
        }
      ],
      "lore": "Guarda urbano de bronze e aço que patrulha ruas sem descanso armado com alabarda e canhão de rede peitoral."
    },
    {
      "id": "tob_tosculi_drone",
      "source": "ToB",
      "priority": 4,
      "name": "Tôsculi Zangão",
      "en": "Tosculi Drone",
      "size": "Pequeno",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "1/2",
      "ac": 13,
      "hp": 22,
      "hpFormula": "4d6 + 8",
      "initBonus": 3,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 8,
        "DES": 16,
        "CON": 14,
        "INT": 8,
        "SAB": 12,
        "CAR": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Tôsculi",
      "habitats": [
        "Deserto",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Asas para Planar / Deslizar",
          "desc": "Plana como Queda Suave (1,5 m horizontal por 30 cm queda); divide espaço com outro tôsculi com Vantagem corpo a corpo."
        }
      ],
      "actions": [
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 8 (2d4 + 3) Cortante."
        },
        {
          "name": "Besta Leve",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "24/96 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +5, alcance 24/96 m. Acerto: 7 (1d8 + 3) Perfurante."
        }
      ],
      "lore": "Operário e batedor descartável da colmeia tôsculi cujas asas vestigiais permitem apenas planar."
    },
    {
      "id": "tob_empty_cloak",
      "source": "ToB",
      "priority": 4,
      "name": "Túnica Vazia",
      "en": "Empty Cloak",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1/2",
      "ac": 13,
      "hp": 45,
      "hpFormula": "10d8",
      "initBonus": 2,
      "speed": {
        "walk": 0,
        "fly": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 10,
        "INT": 10,
        "SAB": 10,
        "CAR": 1
      },
      "saves": {
        "DES": 4,
        "CON": 2
      },
      "skills": {
        "Furtividade": 4
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Concussão"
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
      "languages": "Entende Élfico e Umbralês, mas não fala",
      "habitats": [
        "Planar (Sombral)",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Sentinela Diligente / Abraço Envolvente",
          "desc": "Vantagem em Percepção; divide espaço com Médio ou menor com Vantagem nos ataques."
        },
        {
          "name": "Estrutura de Sombras",
          "desc": "Destruída instantaneamente ao sofrer um acerto crítico."
        }
      ],
      "actions": [
        {
          "name": "Túnica Afiada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 8 (1d8 + 4) Cortante."
        },
        {
          "name": "Pancada das Sombras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d4+4",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 6 (1d4 + 4) Concussão."
        },
        {
          "name": "Armadilha das Sombras",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "6/18 m",
          "desc": "Grande ou menor fica Contido (ação FOR CD 14 ou destruir armadilha [CA 12, 15 PV] liberta)."
        }
      ],
      "lore": "Veste élfica animada de fios prateados que serve feéricos das sombras como guarda discreta, mas rasga-se em acertos críticos."
    },
    /* === ENTREGA 17: Tome of Beasts 2 (Parte 1) === */
    {
      "id": "tob2_ahu_nixta_drudge",
      "source": "ToB2",
      "priority": 5,
      "name": "Ahu-Nixta Subalterno",
      "en": "Ahu-Nixta Drudge",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1/2",
      "ac": 13,
      "hp": 26,
      "hpFormula": "4d8 + 8",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "fly": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 12,
        "CON": 14,
        "INT": 12,
        "SAB": 10,
        "CAR": 10
      },
      "skills": {
        "Percepção": 2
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Dialeto Obscuro, Dialeto do Vazio",
      "habitats": [
        "Subterrâneo",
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
          "name": "Lâminas Giratórias",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d4+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (2d4 + 2) Cortante."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Inteligência, CD 11 (+3 ataque), sem componentes materiais. À vontade: Raio de Fogo (1d10). 1/dia: Medo."
        }
      ],
      "lore": "Forma menos evoluída de ahu-nixta selada em carapaça mecânica esférica que morre se a armadura for destruída."
    },
    {
      "id": "tob2_attercroppe",
      "source": "ToB2",
      "priority": 5,
      "name": "Attercroppe",
      "en": "Attercroppe",
      "size": "Miúdo",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "1/2",
      "ac": 14,
      "hp": 21,
      "hpFormula": "6d4 + 6",
      "initBonus": 4,
      "speed": {
        "walk": 6,
        "climb": 6,
        "swim": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 18,
        "CON": 12,
        "INT": 11,
        "SAB": 13,
        "CAR": 15
      },
      "saves": {
        "DES": 6
      },
      "skills": {
        "Acrobacia": 6,
        "Percepção": 5,
        "Furtividade": 6
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Aquan, Comum, Silvestre",
      "habitats": [
        "Pântano",
        "Costa",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aura Venenosa / Invisibilidade Aquática",
          "desc": "Cada hora submerso envenena 38 L de água (beber: TR CON CD 12 ou 10 [3d6] Veneno e Envenenado 1 h); invisível totalmente submerso."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d4+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d4 + 4) Perfurante."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 12, sem componentes materiais. À vontade: Rajada de Veneno. 3/dia cada: Criar ou Destruir Água, Névoa Obscurecente. 1/dia cada: Passo Nebuloso, Sugestão."
        }
      ],
      "lore": "Feérico serpentino de 30 cm com braços humanos que fica invisível debaixo d'água e envenena poços e fontes."
    },
    {
      "id": "tob2_aviere",
      "source": "ToB2",
      "priority": 5,
      "name": "Aviere",
      "en": "Aviere",
      "size": "Miúdo",
      "type": "Celestial",
      "tag": "",
      "alignment": "Qualquer Bom",
      "cr": "1/2",
      "ac": 12,
      "hp": 17,
      "hpFormula": "5d4 + 5",
      "initBonus": 2,
      "speed": {
        "walk": 3,
        "fly": 9
      },
      "attrs": {
        "FOR": 7,
        "DES": 14,
        "CON": 13,
        "INT": 10,
        "SAB": 12,
        "CAR": 14
      },
      "skills": {
        "Atuação": 6,
        "Religião": 4
      },
      "resistances": [
        "Radiante"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção passiva 11",
      "languages": "Celestial, Comum, Telepatia 18 m",
      "habitats": [
        "Urbano",
        "Floresta",
        "Planar (Planos Superiores)"
      ],
      "treasure": "Nenhum",
      "tags": [
        "familiar"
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
          "name": "Iluminação / Rejuvenescimento Divino",
          "desc": "Luz plena 3 m + meia-luz 3 m; ao morrer vira cinzas com 75% de reviver/dia perto de templo/devoto (100% com prece ao amanhecer; água profana impede)."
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
          "extraDmg": "1d8 Fogo",
          "desc": "Acerto: 4 (1d4 + 2) Cortante mais 4 (1d8) Fogo (mágica)."
        },
        {
          "name": "Canção da Vida",
          "desc": "Estabiliza criatura viva com 0 PV a até 9 m."
        },
        {
          "name": "Canção de Cura (1/Dia)",
          "desc": "Criatura viva a até 18 m que ouça recupera 1d4 PV."
        }
      ],
      "lore": "Pássaro canoro celestial de ventre flamejante que serve templos benignos como guia de acólitos e familiar iluminado."
    },
    {
      "id": "tob2_brain_hood",
      "source": "ToB2",
      "priority": 5,
      "name": "Capuz Cerebral",
      "en": "Brain Hood",
      "size": "Miúdo",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1/2",
      "ac": 13,
      "hp": 22,
      "hpFormula": "5d4 + 10",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "fly": 12
      },
      "attrs": {
        "FOR": 4,
        "DES": 16,
        "CON": 14,
        "INT": 17,
        "SAB": 15,
        "CAR": 10
      },
      "saves": {
        "DES": 5
      },
      "resistances": [
        "Concussão"
      ],
      "conditionImmunities": [
        "Caído"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 12",
      "languages": "Comum, Telepatia 18 m",
      "habitats": [
        "Floresta",
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Falar com Feras (Fundido)",
          "desc": "Comunica-se com bestas do mesmo tipo do hospedeiro."
        }
      ],
      "actions": [
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Concussão",
          "save": "INT CD 14",
          "desc": "Acerto: 5 (1d4 + 3) Concussão; contra Besta com INT ≤3, TR INT CD 14 ou funde-se à cabeça controlando o corpo da fera (mantém INT/SAB/CAR e magias; ejetado se fera cair a 0 PV)."
        },
        {
          "name": "Conjuração Inata (Psiônica)",
          "desc": "Inteligência, CD 13 (+5 ataque), sem componentes. À vontade: Borrifada Ácida, Toque Necrótico, Raio de Fogo, Raio de Gelo, Toque Chocante. 3/dia cada: Detectar Magia, Mísseis Mágicos, Sono. 1/dia cada: Mãos Flamejantes, Imobilizar Pessoa."
        }
      ],
      "lore": "Parasita negro viscoso que se acopla à cabeça de ursos e lobos atrozes para lançar magias através do hospedeiro e incriminar druidas."
    },
    {
      "id": "tob2_cadaver_sprite",
      "source": "ToB2",
      "priority": 5,
      "name": "Sprite Cadavérico",
      "en": "Cadaver Sprite",
      "size": "Miúdo",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1/2",
      "ac": 14,
      "hp": 20,
      "hpFormula": "8d4",
      "initBonus": 4,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 5,
        "DES": 18,
        "CON": 10,
        "INT": 14,
        "SAB": 13,
        "CAR": 8
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 8
      },
      "vulnerabilities": [
        "Concussão"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [],
      "actions": [
        {
          "name": "Arco Curto",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "12/48 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "save": "CON CD 10",
          "desc": "Acerto: 7 (1d6 + 4) Perfurante; TR CON CD 10 ou Envenenado 1 min (resultado ≤5 deixa Inconsciente)."
        },
        {
          "name": "Mordida Corruptora",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d4+4",
          "dmgType": "Perfurante",
          "extraDmg": "1d4 Necrótico",
          "save": "CON CD 12",
          "desc": "Acerto: 6 (1d4 + 4) Perfurante + 2 (1d4) Necrótico; TR CON CD 12 ou +2 (1d4) Necrótico no início do próx. turno."
        },
        {
          "name": "Invisibilidade (Concentração)",
          "desc": "Fica Invisível com equipamentos até atacar ou perder concentração."
        }
      ],
      "lore": "Esqueleto minúsculo de sprite punido pelas cortes feéricas com asas reduzidas a osso que patrulha bosques em bandos enlouquecidos."
    },
    /* === ENTREGA 18: Tome of Beasts 2 (Parte 2) === */
    {
      "id": "tob2_derro_guard",
      "source": "ToB2",
      "priority": 5,
      "name": "Derro Guarda",
      "en": "Derro Guard",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Derro",
      "alignment": "Qualquer Não Bom",
      "cr": "1/2",
      "ac": 13,
      "hp": 18,
      "hpFormula": "4d6 + 4",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 14,
        "CON": 12,
        "INT": 11,
        "SAB": 5,
        "CAR": 9
      },
      "skills": {
        "Furtividade": 4
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 7",
      "languages": "Comum, Anão, Subcomum",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Armamentos",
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
          "name": "Aklys",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 4,
          "reach": "1,5 m",
          "range": "3/9 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 5 (1d6 + 2) Perfurante (ao acertar arremesso até 9 m, puxa e ataca de novo o mesmo alvo com Ação Bônus)."
        },
        {
          "name": "Besta Leve",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "24/96 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d8 + 2) Perfurante."
        }
      ],
      "lore": "Sentinela derro armado com clava-arpão amarrada (aklys) que vigia entrepostos subterrâneos e vielas urbanas."
    },
    {
      "id": "tob2_blood_imp",
      "source": "ToB2",
      "priority": 5,
      "name": "Diabrete de Sangue",
      "en": "Blood Imp",
      "size": "Miúdo",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "1/2",
      "ac": 13,
      "hp": 14,
      "hpFormula": "4d4 + 4",
      "initBonus": 2,
      "speed": {
        "walk": 6,
        "fly": 12
      },
      "attrs": {
        "FOR": 6,
        "DES": 14,
        "CON": 13,
        "INT": 12,
        "SAB": 11,
        "CAR": 14
      },
      "skills": {
        "Persuasão": 4,
        "Religião": 5,
        "Furtividade": 4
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
      "senses": "Visão no Escuro 36 m; Percepção passiva 10",
      "languages": "Comum, Infernal",
      "habitats": [
        "Urbano",
        "Planar (Nove Infernos)"
      ],
      "treasure": "Nenhum",
      "tags": [
        "familiar"
      ],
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
          "name": "Ferrão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 4 (1d4 + 2) Perfurante (+1d4 Veneno contra alvos já feridos)."
        },
        {
          "name": "Cuspir Sangue",
          "atkType": "Mágico à Distância",
          "atkBonus": 4,
          "range": "6/18 m",
          "dmg": "2d4",
          "dmgType": "Veneno",
          "save": "CON CD 10",
          "desc": "Acerto: 5 (2d4) Veneno; TR CON CD 10 ou Envenenado até fim do próx. turno."
        }
      ],
      "lore": "Diabrete carmesim devoto de deuses de sangue e morte que profana templos de cura e serve cultistas como familiar."
    },
    {
      "id": "tob2_keyhole_dragonette",
      "source": "ToB2",
      "priority": 5,
      "name": "Dragonete-Fechadura",
      "en": "Keyhole Dragonette",
      "size": "Miúdo",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1/2",
      "ac": 14,
      "hp": 27,
      "hpFormula": "6d4 + 12",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "climb": 6
      },
      "attrs": {
        "FOR": 12,
        "DES": 15,
        "CON": 14,
        "INT": 7,
        "SAB": 10,
        "CAR": 13
      },
      "skills": {
        "Percepção": 2,
        "Furtividade": 4
      },
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 9 m; Percepção passiva 12",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Nenhum",
      "tags": [
        "familiar"
      ],
      "traits": [
        {
          "name": "Comprimir / Língua-Gazua / Caçador de Pragas",
          "desc": "Passa por 2,5 cm; usa língua com proficiência como ferramentas de ladrão; ignora resistência física de enxames de bestas; salta 6 m sem provocar oportunidades."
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
          "desc": "Acerto: 5 (1d6 + 2) Perfurante."
        },
        {
          "name": "Corte de Escamas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 4 (1d4 + 2) Cortante (pode usar como Ação Bônus contra Enxame de Bestas no mesmo espaço)."
        },
        {
          "name": "Sopro Soporífero (Recarga 5–6)",
          "save": "CON CD 12",
          "desc": "Cone de 1,5 m: TR CON CD 12 ou Inconsciente por 1 min (dano ou ação acorda)."
        }
      ],
      "lore": "Pequeno dragão urbano sem asas criado como exterminador de ratos e gazua viva cuja língua destranca fechaduras e desarma armadilhas."
    },
    {
      "id": "tob2_crimson_shambler",
      "source": "ToB2",
      "priority": 5,
      "name": "Errante Carmesim",
      "en": "Crimson Shambler",
      "size": "Médio",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/2",
      "ac": 12,
      "hp": 32,
      "hpFormula": "5d8 + 10",
      "initBonus": 0,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 12,
        "DES": 10,
        "CON": 14,
        "INT": 1,
        "SAB": 11,
        "CAR": 5
      },
      "immunities": [
        "Ácido",
        "Veneno"
      ],
      "conditionImmunities": [
        "Cego",
        "Surdo",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Esporos",
          "desc": "Tocar/acertar libera esporos em 3 m: TR CON CD 10 ou doença (Envenenado após 1 h, mata em 1d10 + CON dias erguendo novo Errante Carmesim; imune 24h após passar)."
        }
      ],
      "actions": [
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d6+1",
          "dmgType": "Concussão",
          "extraDmg": "1d6 Ácido",
          "desc": "Acerto: 4 (1d6 + 1) Concussão mais 3 (1d6) Ácido."
        },
        {
          "name": "Glóbulo de Limo",
          "atkType": "À Distância",
          "atkBonus": 2,
          "range": "6/18 m",
          "dmg": "1d6",
          "dmgType": "Ácido",
          "save": "CON CD 12",
          "desc": "Acerto: 3 (1d6) Ácido; TR CON CD 12 ou infectado pelos Esporos."
        }
      ],
      "lore": "Cadáver animado por bolor limoso carmesim confundido com zumbi (Natureza/Religião CD 14) que libera esporos mortais."
    },
    {
      "id": "tob2_corrupted_pixie",
      "source": "ToB2",
      "priority": 5,
      "name": "Pixie Corrompida",
      "en": "Corrupted Pixie",
      "size": "Miúdo",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "1/2",
      "ac": 15,
      "hp": 5,
      "hpFormula": "2d4",
      "initBonus": 5,
      "speed": {
        "walk": 3,
        "fly": 9
      },
      "attrs": {
        "FOR": 2,
        "DES": 20,
        "CON": 10,
        "INT": 12,
        "SAB": 14,
        "CAR": 15
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 7
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Abissal, Infernal, Primordial, Silvestre",
      "habitats": [
        "Floresta",
        "Pântano"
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
          "name": "Toque da Confusão",
          "save": "SAB CD 12",
          "desc": "Alvo tocado faz TR SAB CD 12 ou usa Reação para atacar aliado a 1,5 m (ou a si mesmo)."
        },
        {
          "name": "Invisibilidade Superior (Concentração)",
          "desc": "Fica Invisível com equipamentos enquanto concentrada."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 12 (+4 ataque), sem componentes materiais. À vontade: Zombaria Perversa. 1/dia cada: Rogar Maldição, Enfeitiçar Pessoa, Confusão, Detectar Pensamentos, Dissipar Magia, Raio de Fogo, Riso Histérico, Raio do Enfraquecimento, Sugestão."
        }
      ],
      "lore": "Pixie torturada por megeras e transformada em corruptora de asas de morcego que destrói tudo que é belo."
    },
    /* === ENTREGA 19: Tome of Beasts 2 (Parte 3) === */
    {
      "id": "tob2_light_drake",
      "source": "ToB2",
      "priority": 5,
      "name": "Draco da Luz",
      "en": "Light Drake",
      "size": "Miúdo",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "1/2",
      "ac": 13,
      "hp": 24,
      "hpFormula": "7d4 + 7",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "fly": 18
      },
      "attrs": {
        "FOR": 7,
        "DES": 16,
        "CON": 13,
        "INT": 8,
        "SAB": 12,
        "CAR": 14
      },
      "skills": {
        "Acrobacia": 5,
        "Percepção": 3
      },
      "resistances": [
        "Radiante"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "tags": [
        "familiar"
      ],
      "traits": [
        {
          "name": "Escamas Refletoras",
          "desc": "Fontes de luz a 1,5 m ganham +3 m de alcance; luz de Luz do Dia carregada por ele vira luz solar em 3 m."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante."
        },
        {
          "name": "Arma de Sopro (Recarga 6)",
          "save": "DES CD 13",
          "dmg": "2d4",
          "dmgType": "Radiante",
          "desc": "Linha de 9 m: TR DES CD 13 ou 5 (2d4) Radiante e Cego 1 min (TR CON CD 13/turno encerra; metade sem cegar)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 12 (+4 ataque), sem componentes materiais. À vontade: Luzes Dançantes, Luz, Localizar Animais ou Plantas, Chama Sagrada. 3/dia cada: Leque Cromático, Fogo das Fadas."
        }
      ],
      "lore": "Pequeno draco dourado social que ilumina cavernas profundas, caça fogos-fátuos e serve conjuradores benignos como familiar."
    },
    {
      "id": "tob2_boomer",
      "source": "ToB2",
      "priority": 5,
      "name": "Fungo Estrondoso",
      "en": "Boomer",
      "size": "Médio",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/2",
      "ac": 7,
      "hp": 22,
      "hpFormula": "4d8 + 4",
      "initBonus": -5,
      "speed": {
        "walk": 0
      },
      "attrs": {
        "FOR": 1,
        "DES": 1,
        "CON": 12,
        "INT": 1,
        "SAB": 3,
        "CAR": 1
      },
      "immunities": [
        "Trovão"
      ],
      "conditionImmunities": [
        "Cego",
        "Surdo",
        "Amedrontado"
      ],
      "senses": "Percepção às Cegas 9 m (cego além disso); Percepção passiva 6",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Estrondo Ensurdecedor / Explosão Mortal / Aparência Falsa",
          "desc": "Acertado corpo a corpo explode em 3 m (TR CON CD 12 ou 5 [2d4] Trovão e Incapacitado 1 turno); ao morrer explode em 9 m (TR CON CD 12 ou 7 [2d6] Trovão e Surdo 1 min); imóvel parece fungo comum."
        }
      ],
      "actions": [],
      "reactions": [
        {
          "name": "Guincho",
          "desc": "Com luz plena ou criatura a 9 m, guincha audível a 90 m até o distúrbio sair + 1d4 turnos."
        }
      ],
      "lore": "Subespécie defensiva do fungo gritador que incha de ar ao guinchar e explode em ondas de trovão incapacitantes."
    },
    /* === ENTREGA 20: Tome of Beasts 2 (Parte 4) === */
    {
      "id": "tob2_husk",
      "source": "ToB2",
      "priority": 5,
      "name": "Casca",
      "en": "Husk",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "1/2",
      "ac": 9,
      "hp": 19,
      "hpFormula": "3d8 + 6",
      "initBonus": -1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 8,
        "CON": 14,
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
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Amorfo / Transferência de Dano",
          "desc": "Passa por 2,5 cm; divide metade de todo dano sofrido com a criatura agarrada."
        }
      ],
      "actions": [
        {
          "name": "Sufocar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2/turno",
          "dmgType": "Concussão",
          "desc": "Alvo Médio ou menor fica Agarrado (CD 12), Contido, Cego, sufocando e sofre 5 (1d6 + 2) Concussão no início dos turnos dele (máx. 1)."
        }
      ],
      "lore": "Carne e pele sem ossos reanimadas do resto de cadáveres usados para criar esqueletos que escorrem por frestas e sufocam vítimas."
    },
    {
      "id": "tob2_greed_swarm",
      "source": "ToB2",
      "priority": 5,
      "name": "Enxame da Ganância",
      "en": "Greed Swarm",
      "size": "Médio",
      "type": "Constructo",
      "tag": "Enxame de Constructos Miúdos",
      "alignment": "Sem Alinhamento",
      "cr": "1/2",
      "ac": 13,
      "hp": 22,
      "hpFormula": "4d8 + 4",
      "initBonus": 3,
      "speed": {
        "walk": 0,
        "fly": 12
      },
      "attrs": {
        "FOR": 6,
        "DES": 16,
        "CON": 12,
        "INT": 1,
        "SAB": 9,
        "CAR": 1
      },
      "vulnerabilities": [
        "Energia"
      ],
      "resistances": [
        "Concussão",
        "Perfurante",
        "Cortante"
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
        "Petrificado",
        "Agarrado",
        "Caído",
        "Contido",
        "Atordoado"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 9",
      "languages": "Nenhum",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Enxame / Tinido Ensurdecedor / Aparência Falsa / Suscetibilidade Antimagia",
          "desc": "Criaturas em seu espaço ficam Surdas; imóvel parece pilha de tesouro; Incapacitado em antimagia (TR CON vs. Dissipar Magia ou Inconsciente 1 min)."
        }
      ],
      "actions": [
        {
          "name": "Pancada de Moedas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "0 m",
          "dmg": "4d4",
          "dmgType": "Concussão",
          "desc": "Alvo no espaço do enxame: 10 (4d4) Concussão (ou 5 [2d4] com ≤metade dos PV)."
        },
        {
          "name": "Rajada de Moedas",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "6/18 m",
          "dmg": "2d6",
          "dmgType": "Concussão",
          "desc": "Acerto: 7 (2d6) Concussão (ou 3 [1d6] com ≤metade dos PV)."
        },
        {
          "name": "Coletar (1/Dia)",
          "save": "DES CD 11",
          "desc": "Puxa até 100 po em moedas/gemas a 18 m (TR DES CD 11 para reter itens carregados), curando 7 (2d6) PV e ganhando Vantagem no próx. ataque."
        }
      ],
      "lore": "Nuvem barulhenta de moedas e joias animada por uma moeda-mestra amaldiçoada que assola cofres, bancos e fontes dos desejos."
    },
    {
      "id": "tob2_kobold_spellclerk",
      "source": "ToB2",
      "priority": 5,
      "name": "Escrivão Arcano Kobold",
      "en": "Kobold Spellclerk",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Kobold",
      "alignment": "Leal e Neutro",
      "cr": "1/2",
      "ac": 12,
      "hp": 21,
      "hpFormula": "6d6",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 6,
        "DES": 14,
        "CON": 10,
        "INT": 16,
        "SAB": 12,
        "CAR": 12
      },
      "saves": {
        "INT": 5
      },
      "skills": {
        "Acrobacia": 4,
        "Arcanismo": 5,
        "Enganação": 5,
        "Investigação": 5,
        "Percepção": 3,
        "Persuasão": 3,
        "Furtividade": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Urbano",
        "Deserto"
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
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques corpo a corpo."
        },
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 4,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 4 (1d4 + 2) Perfurante."
        },
        {
          "name": "Conjuração (Mago 2º nível)",
          "desc": "Inteligência, CD 13 (+5 ataque). Truques: Raio de Fogo, Mensagem, Ilusão Menor. 1º (3): Compreender Idiomas, Queda Suave, Área Escorregadia, Escrita Ilusória, Sono."
        }
      ],
      "bonusActions": [
        {
          "name": "Ação Ardilosa",
          "desc": "Realiza Correr, Desengajar ou Esconder-se."
        }
      ],
      "lore": "Espião e criptógrafo encapuzado do Império dos Dragões especializado em códigos, mensagens secretas e contraespionagem."
    },
    /* === ENTREGA 21: Tome of Beasts 2 (Parte 6) === */
    {
      "id": "tob2_cackling_skeleton",
      "source": "ToB2",
      "priority": 5,
      "name": "Esqueleto Gargalhante",
      "en": "Cackling Skeleton",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1/2",
      "ac": 9,
      "hp": 26,
      "hpFormula": "4d8 + 8",
      "initBonus": -1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 9,
        "CON": 15,
        "INT": 8,
        "SAB": 10,
        "CAR": 14
      },
      "saves": {
        "CAR": 4
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Idiomas que conhecia em vida",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Gargalhada / Vulnerabilidade à Expulsão",
          "desc": "Ser vivo que inicia turno a 9 m ouvindo-o faz TR SAB CD 10 ou fica desmoralizado (Desv. ataques 1 turno); Desvantagem contra expulsar mortos-vivos."
        }
      ],
      "actions": [
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d6+1",
          "dmgType": "Concussão",
          "desc": "Acerto: 4 (1d6 + 1) Concussão (Vantagem contra desmoralizados)."
        },
        {
          "name": "Zombar (Recarga 5–6)",
          "save": "CAR CD 12",
          "dmg": "2d4",
          "dmgType": "Psíquico",
          "desc": "Até 3 seres vivos a 9 m: TR CAR CD 12 (Desv. se desmoralizado) ou 5 (2d4) Psíquico (metade em sucesso)."
        }
      ],
      "lore": "Esqueleto niilista nascido de quem temia obsessivamente a morte que ri da futilidade de curas e armaduras."
    },
    {
      "id": "tob2_valkruung",
      "source": "ToB2",
      "priority": 5,
      "name": "Valkruung",
      "en": "Valkruung",
      "size": "Miúdo",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "1/2",
      "ac": 13,
      "hp": 22,
      "hpFormula": "4d6 + 8",
      "initBonus": 3,
      "speed": {
        "walk": 7.5,
        "climb": 6
      },
      "attrs": {
        "FOR": 8,
        "DES": 16,
        "CON": 14,
        "INT": 5,
        "SAB": 12,
        "CAR": 9
      },
      "skills": {
        "Acrobacia": 5,
        "Prestidigitação": 5,
        "Furtividade": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum, Goblin",
      "habitats": [
        "Urbano",
        "Floresta",
        "Pântano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Gavinhas Preênseis",
          "desc": "10 gavinhas carregam itens Miúdos (ou 1 Pequeno juntas) e dão Vantagem em Prestidigitação."
        }
      ],
      "actions": [
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "save": "CON CD 13",
          "desc": "Acerto: 6 (1d6 + 3) Cortante; TR CON CD 13 ou Envenenado 1 min com coceira (início de cada turno: TR SAB CD 13 ou gasta a ação se coçando)."
        }
      ],
      "reactions": [
        {
          "name": "Gavinhas Desarmadoras",
          "save": "DES CD 13",
          "desc": "Contra ataque corpo a corpo (não pesada/duas mãos), atacante faz TR DES CD 13 ou larga a arma a 1,5 m."
        }
      ],
      "lore": "Macaquinho cleptomaníaco coberto por dez gavinhas preênseis com cheiro de mel queimado que desarma vítimas e empilha furtos em altares."
    },
    /* === ENTREGA 22: Tome of Beasts 2 (Parte 5) === */
    {
      "id": "tob2_mydnari",
      "source": "ToB2",
      "priority": 5,
      "name": "Mydnari",
      "en": "Mydnari",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1/2",
      "ac": 13,
      "hp": 22,
      "hpFormula": "4d8 + 4",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 16,
        "CON": 13,
        "INT": 14,
        "SAB": 16,
        "CAR": 14
      },
      "skills": {
        "Lidar com Animais": 5,
        "Enganação": 4,
        "Intimidação": 4,
        "Percepção": 5
      },
      "immunities": [
        "Ácido"
      ],
      "conditionImmunities": [
        "Paralisado"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 15",
      "languages": "Dialeto Obscuro, Subcomum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Simbiose de Geleia / Empatia com Limos",
          "desc": "Tocar/acertar a 1,5 m causa 2 (1d4) Ácido; limos (INT ≤5) não o atacam salvo provocados e aceitam Lidar com Animais."
        }
      ],
      "actions": [
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante."
        },
        {
          "name": "Glóbulo Ácido",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "9/18 m",
          "dmg": "1d4+3",
          "dmgType": "Ácido",
          "save": "CON CD 12",
          "desc": "Acerto: 5 (1d4 + 3) Ácido; TR CON CD 12 ou Envenenado 1 min."
        }
      ],
      "lore": "Alquimista subterrâneo sem olhos envolto em uma geleia ocre simbiótica que lhe concede visão às cegas e imunidade a ácido."
    },
    {
      "id": "tob2_narshark",
      "source": "ToB2",
      "priority": 5,
      "name": "Nartubarão",
      "en": "Narshark",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/2",
      "ac": 14,
      "hp": 25,
      "hpFormula": "3d10 + 9",
      "initBonus": 1,
      "speed": {
        "walk": 3,
        "fly": 12
      },
      "attrs": {
        "FOR": 16,
        "DES": 12,
        "CON": 15,
        "INT": 2,
        "SAB": 14,
        "CAR": 4
      },
      "skills": {
        "Percepção": 6,
        "Furtividade": 3
      },
      "conditionImmunities": [
        "Caído"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 18",
      "languages": "Nenhum",
      "habitats": [
        "Planície",
        "Colina",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Visão Aguçada / Chifre Mágico",
          "desc": "Vantagem em Percepção visual; chifre atacável (CA 18, 5 PV corta / 15 PV destrói): cortado perde voo, sangra 4 (1d8) PV/turno e entra em frenesi (Vantagem ataques de/contra ele)."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "save": "CON CD 13",
          "desc": "Acerto: 7 (1d8 + 3) Perfurante; ser vivo faz TR CON CD 13 ou sangra 2 (1d4) PV/turno por dente quebrado (ação ou cura mágica remove)."
        }
      ],
      "lore": "Tubarão celeste com chifre mágico de narval que lhe concede voo e é cobiçado por fabricantes de itens mágicos voadores."
    },
    /* === ENTREGA 23: Tome of Beasts 2 (Parte 7 + Apêndice) === */
    {
      "id": "tob2_yowler",
      "source": "ToB2",
      "priority": 5,
      "name": "Miador",
      "en": "Yowler",
      "size": "Miúdo",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "1/2",
      "ac": 12,
      "hp": 22,
      "hpFormula": "4d4 + 12",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "climb": 9
      },
      "attrs": {
        "FOR": 3,
        "DES": 15,
        "CON": 16,
        "INT": 3,
        "SAB": 10,
        "CAR": 5
      },
      "skills": {
        "Percepção": 2,
        "Furtividade": 4
      },
      "resistances": [
        "Necrótico"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Urbano",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Projeção Viva",
          "desc": "Parece gato vivo (Investigação CD 15 ou toque revela cadáver; suspenso 1 min ao atacar ou usar Miado)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida (ou Miado) e uma Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "save": "CON CD 12",
          "desc": "Acerto: 4 (1d4 + 2) Perfurante; TR CON CD 12 ou Envenenado até fim do próx. turno."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 5 (1d6 + 2) Cortante."
        },
        {
          "name": "Miado",
          "save": "SAB CD 12",
          "desc": "Inimigos a 9 m que ouçam: TR SAB CD 12 ou Amedrontados 1 min (imune 24h após passar)."
        }
      ],
      "lore": "Gato doméstico maltratado reanimado por bruxas da noite sob ilusão de gato vivo para vingar-se do antigo dono."
    },
    {
      "id": "tob2_wintergrim",
      "source": "ToB2",
      "priority": 5,
      "name": "Wintergrim",
      "en": "Wintergrim",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Bom",
      "cr": "1/2",
      "ac": 13,
      "hp": 26,
      "hpFormula": "4d6 + 12",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 12,
        "CON": 17,
        "INT": 12,
        "SAB": 16,
        "CAR": 11
      },
      "skills": {
        "Intuição": 5,
        "Natureza": 3,
        "Persuasão": 2,
        "Sobrevivência": 5
      },
      "resistances": [
        "Frio"
      ],
      "conditionImmunities": [
        "Enfeitiçado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Ártico"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Regras Únicas",
          "desc": "Investigação/Intuição CD 12 deduz os tabus da casa; violá-los dá Vantagem em Intimidação e ataques contra o infrator até acalmar com Persuasão CD 14."
        }
      ],
      "actions": [
        {
          "name": "Punho",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d4+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 6 (1d4 + 4) Concussão."
        },
        {
          "name": "Machadinha",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 6,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (1d6 + 4) ou 8 (1d8 + 4) Cortante."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Sabedoria, CD 13, sem componentes materiais. 3/dia cada: Bom Fruto, Falar com Animais. 1/dia cada: Restauração Menor, Proteção contra Veneno."
        }
      ],
      "lore": "Feérico atarracado envolto em peles que abriga viajantes congelados com sopas quentes, mas enfurece-se se quebrarem suas regras silenciosas da casa."
    },
    {
      "id": "tob2_cavefish_zombie",
      "source": "ToB2",
      "priority": 5,
      "name": "Zumbi Peixe-Caverna",
      "en": "Cavefish Zombie",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1/2",
      "ac": 10,
      "hp": 37,
      "hpFormula": "5d8 + 15",
      "initBonus": 0,
      "speed": {
        "walk": 6,
        "swim": 12
      },
      "attrs": {
        "FOR": 15,
        "DES": 10,
        "CON": 16,
        "INT": 3,
        "SAB": 6,
        "CAR": 3
      },
      "saves": {
        "SAB": 0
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
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Fedor / Fortitude Morta-Viva",
          "desc": "Iniciar turno a 1,5 m exige TR CON CD 10 ou Envenenado 1 turno (imune 24h após passar); ao cair a 0 PV (salvo Radiante/crítico) TR CON CD 5+dano deixa com 1 PV."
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
      "lore": "Cadáver inchado de lagos subterrâneos que desenvolveu membranas e barbatanas carnosas fétidas."
    },
    /* === ENTREGA 24: Tome of Beasts 3 (Parte 1) === */
    {
      "id": "tob3_avestruzii",
      "source": "ToB3",
      "priority": 6,
      "name": "Avestruzii",
      "en": "Avestruzii",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Avestruzii",
      "alignment": "Qualquer Alinhamento",
      "cr": "1/2",
      "ac": 14,
      "hp": 22,
      "hpFormula": "3d8 + 9",
      "initBonus": 0,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 14,
        "DES": 10,
        "CON": 16,
        "INT": 8,
        "SAB": 10,
        "CAR": 10
      },
      "skills": {
        "Atletismo": 4,
        "Percepção": 2
      },
      "senses": "Percepção passiva 12",
      "languages": "Comum, Terran",
      "habitats": [
        "Planície",
        "Planar (Plano Elemental da Terra)"
      ],
      "treasure": "Armamentos",
      "traits": [],
      "actions": [
        {
          "name": "Machado de Batalha",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 6 (1d8 + 2) ou 7 (1d10 + 2) Cortante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 4 (1d4 + 2) Cortante."
        },
        {
          "name": "Arco Curto",
          "atkType": "À Distância",
          "atkBonus": 2,
          "range": "24/96 m",
          "dmg": "1d6",
          "dmgType": "Perfurante",
          "desc": "Acerto: 3 (1d6) Perfurante."
        }
      ],
      "reactions": [
        {
          "name": "Fincar Pés",
          "desc": "Se não se moveu no turno anterior, ganha resistência contra um ataque com arma corpo a corpo visível."
        }
      ],
      "lore": "Guerreiro aviano não voador originário do Plano da Terra recrutado como cavalaria veloz em planícies abertas."
    },
    {
      "id": "tob3_aziza",
      "source": "ToB3",
      "priority": 6,
      "name": "Aziza",
      "en": "Aziza",
      "size": "Miúdo",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Bom",
      "cr": "1/2",
      "ac": 15,
      "hp": 21,
      "hpFormula": "6d4 + 6",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "climb": 9,
        "fly": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 18,
        "CON": 13,
        "INT": 10,
        "SAB": 14,
        "CAR": 12
      },
      "skills": {
        "Natureza": 2,
        "Percepção": 4,
        "Furtividade": 6
      },
      "senses": "Percepção passiva 14",
      "languages": "Silvestre",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Falar com Sapos e Rãs",
          "desc": "Comunica-se livremente com anuros."
        }
      ],
      "actions": [
        {
          "name": "Adaga de Espinho",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 6,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d4 + 4) Perfurante."
        },
        {
          "name": "Arco Curto",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "24/96 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "save": "CON CD 11",
          "desc": "Acerto: 7 (1d6 + 4) Perfurante; TR CON CD 11 ou Envenenado 1 min."
        },
        {
          "name": "Aturdir",
          "save": "SAB CD 12",
          "desc": "Alvo a 9 m: TR SAB CD 12 ou afetado por Confusão até fim do próx. turno."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria, CD 12, sem componentes materiais. À vontade: Druidismo, Orientação. 1/dia cada: Mensageiro Animal, Bênção."
        }
      ],
      "reactions": [
        {
          "name": "Brilho Ofuscante",
          "desc": "Impõe Desvantagem a um ataque corpo a corpo visível contra si."
        }
      ],
      "lore": "Feérico benfeitor das selvas (apenas fêmeas voam; machos montam sapos planadores — estatísticas de Sapo Gigante Pequeno com escalada e planagem de 18 m) que ensina medicina e combate valentões."
    },
    {
      "id": "tob3_brumalek",
      "source": "ToB3",
      "priority": 6,
      "name": "Brumalek",
      "en": "Brumalek",
      "size": "Pequeno",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/2",
      "ac": 13,
      "hp": 40,
      "hpFormula": "9d6 + 9",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "burrow": 6,
        "climb": 6
      },
      "attrs": {
        "FOR": 5,
        "DES": 16,
        "CON": 12,
        "INT": 4,
        "SAB": 13,
        "CAR": 7
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 5
      },
      "resistances": [
        "Frio"
      ],
      "immunities": [
        "Trovão"
      ],
      "conditionImmunities": [
        "Surdo"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Ártico",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Passo na Neve",
          "desc": "Escava neve/terra sem perturbar e ignora terreno difícil de neve."
        }
      ],
      "actions": [
        {
          "name": "Cabeçada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 6 (1d6 + 3) Concussão."
        },
        {
          "name": "Uivo Reverberante",
          "save": "DES CD 13",
          "dmg": "2d4",
          "dmgType": "Trovão",
          "desc": "Cone de 9 m (audível a 90 m): TR DES CD 13 ou 5 (2d4) Trovão e Surdo 1 min (metade sem ensurdecer)."
        }
      ],
      "bonusActions": [
        {
          "name": "Arisco",
          "desc": "Realiza Correr ou Desengajar."
        }
      ],
      "lore": "Doninha alpina branca de papo sonoro capaz de desencadear avalanches em bando para defender seus ninhos no cume."
    },
    {
      "id": "tob3_bone_collector",
      "source": "ToB3",
      "priority": 6,
      "name": "Coletor de Ossos",
      "en": "Bone Collector",
      "size": "Pequeno",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1/2",
      "ac": 13,
      "hp": 21,
      "hpFormula": "6d6",
      "initBonus": 2,
      "speed": {
        "walk": 4.5,
        "fly": 18
      },
      "attrs": {
        "FOR": 6,
        "DES": 15,
        "CON": 11,
        "INT": 7,
        "SAB": 14,
        "CAR": 9
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 4
      },
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Pântano",
        "Planície",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Chamado da Tumba / Sentido da Morte",
          "desc": "Todos os ataques em 18 m dele fazem crítico em 19–20; fareja mortos-vivos/cadáveres recentes em 18 m (direção 1,5 km)."
        }
      ],
      "actions": [
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Cortante",
          "save": "CON CD 11",
          "desc": "Acerto: 9 (2d6 + 2) Cortante; TR CON CD 11 ou doença (só cura mágica, -3 [1d6] PV máx./24 h; 0 mata)."
        },
        {
          "name": "Mau Presságio (1/Dia)",
          "save": "SAB CD 10",
          "desc": "Alvo a 6 m: TR SAB CD 10 ou Desv. em ataques contra o coletor por 1 min."
        }
      ],
      "lore": "Carcaça voadora de abutre com um enorme olho na garganta que serve necromantes, liches e deuses da morte como familiar espião."
    },
    {
      "id": "tob3_haladron",
      "source": "ToB3",
      "priority": 6,
      "name": "Haladron",
      "en": "Haladron",
      "size": "Miúdo",
      "type": "Celestial",
      "tag": "",
      "alignment": "Leal e Bom",
      "cr": "1/2",
      "ac": 13,
      "hp": 28,
      "hpFormula": "8d4 + 8",
      "initBonus": 1,
      "speed": {
        "walk": 0,
        "fly": 18
      },
      "attrs": {
        "FOR": 13,
        "DES": 12,
        "CON": 12,
        "INT": 15,
        "SAB": 15,
        "CAR": 10
      },
      "skills": {
        "Investigação": 4
      },
      "resistances": [
        "Radiante"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado",
        "Caído",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Celestial, Comum, Telepatia 9 m",
      "habitats": [
        "Planar (Planos Superiores)",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Sobrevoo",
          "desc": "Não provoca ataques de oportunidade ao voar para fora do alcance inimigo."
        },
        {
          "name": "Forma Imutável",
          "desc": "Imune a qualquer magia ou efeito que altere sua forma."
        }
      ],
      "actions": [
        {
          "name": "Raio da Lei",
          "atkType": "Mágico à Distância",
          "atkBonus": 4,
          "range": "18 m",
          "dmg": "1d8+2",
          "dmgType": "Radiante",
          "extraDmg": "1d8 Trovão",
          "desc": "Acerto: 6 (1d8 + 2) Radiante mais 4 (1d8) Trovão."
        },
        {
          "name": "Remendar (3/Dia)",
          "desc": "Repara uma quebra em um objeto tocado, ou cura 3 (1d6) PV de uma criatura."
        }
      ],
      "lore": "Engrenagem alada de aço com um olho central serva de Hala'ath que auxilia inventores e ativistas."
    },
    /* === ENTREGA 25: Tome of Beasts 3 (Parte 2) === */
    {
      "id": "tob3_moldering_devil",
      "source": "ToB3",
      "priority": 6,
      "name": "Diabo da Podridão",
      "en": "Moldering Devil",
      "size": "Pequeno",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "1/2",
      "ac": 13,
      "hp": 27,
      "hpFormula": "6d6 + 6",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 10,
        "CON": 12,
        "INT": 10,
        "SAB": 14,
        "CAR": 6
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Infernal",
      "habitats": [
        "Planície",
        "Planar (Nove Infernos)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Visão Diabólica / Saltador de Campos / Toque e Morte da Podridão",
          "desc": "Voa 12 m/turno pousando no fim; todo alimento/água que toca (ou em 30 m ao morrer) apodrece (comer exige TR CON CD 11 ou 7 [2d6] Veneno e Envenenado 24 h / metade e 1 h)."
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
          "extraDmg": "1d6 Necrótico",
          "desc": "Acerto: 4 (1d4 + 2) Perfurante mais 3 (1d6) Necrótico."
        }
      ],
      "lore": "Praga suína de asas insetoides que estraga colheitas, água e alimentos ao toque para chantagear fazendeiros em troca de almas."
    },
    {
      "id": "tob3_clockwork_conductor",
      "source": "ToB3",
      "priority": 6,
      "name": "Maestro Mecânico",
      "en": "Clockwork Conductor",
      "size": "Pequeno",
      "type": "Constructo",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "1/2",
      "ac": 13,
      "hp": 28,
      "hpFormula": "8d6",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 7,
        "DES": 12,
        "CON": 10,
        "INT": 9,
        "SAB": 12,
        "CAR": 16
      },
      "skills": {
        "Percepção": 3,
        "Atuação": 7
      },
      "immunities": [
        "Elétrico",
        "Veneno",
        "Psíquico",
        "Trovão"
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
          "name": "Aura Metronômica",
          "desc": "Aliados em 6 m podem tratar o d20 de ataques ou Atuação como 10."
        }
      ],
      "actions": [
        {
          "name": "Batuta Condutiva",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d4+1",
          "dmgType": "Concussão",
          "extraDmg": "1d8 Elétrico",
          "desc": "Acerto: 3 (1d4 + 1) Concussão + 4 (1d8) Elétrico e alvo não pode usar reações até próx. turno."
        },
        {
          "name": "Final em Sobrecarga (1/Descanso)",
          "desc": "Aliados em 9 m ganham +5 em ataques, dano e testes até fim do próx. turno do maestro (1d6: 1–4 perde Esforço Conjunto; 5–6 perde também Aura Metronômica até descanso curto)."
        }
      ],
      "bonusActions": [
        {
          "name": "Esforço Conjunto",
          "desc": "Si mesmo ou aliado a 9 m soma +1d4 a ataques e TR CON de concentração até próx. turno."
        }
      ],
      "lore": "Autômato em forma de gnomo com metrônomo no peito criado por bardos mecânicos para reger orquestras e estabilizar ataques aliados."
    },
    /* === ENTREGA 26: Tome of Beasts 3 (Parte 3) === */
    {
      "id": "tob3_shovel_dragonette",
      "source": "ToB3",
      "priority": 6,
      "name": "Dragãozinho Pá",
      "en": "Shovel Dragonette",
      "size": "Miúdo",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1/2",
      "ac": 12,
      "hp": 33,
      "hpFormula": "6d4 + 18",
      "initBonus": 0,
      "speed": {
        "walk": 6,
        "burrow": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 11,
        "CON": 16,
        "INT": 8,
        "SAB": 13,
        "CAR": 10
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 2
      },
      "senses": "Sentido Sísmico 18 m, Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Dracônico, Silvestre",
      "habitats": [
        "Floresta",
        "Planície",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "tags": [
        "familiar"
      ],
      "traits": [
        {
          "name": "Camuflagem Floral / Escavador Bagunceiro / Corpo Atarracado",
          "desc": "Vantagem em Furtividade em flores/frutas; oportunidades têm Desv. ao escavar; Vantagem contra movimento forçado (Reação reduz 3 m)."
        }
      ],
      "actions": [
        {
          "name": "Cabeçada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Concussão",
          "save": "FOR CD 12",
          "desc": "Acerto: 4 (1d4 + 2) Concussão; Pequeno/menor faz TR FOR CD 12 ou lançado 3 m no ar/para longe."
        },
        {
          "name": "Garras Rasgantes",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 5 (1d6 + 2) Cortante."
        },
        {
          "name": "Língua Pegajosa",
          "save": "FOR/DES CD 13",
          "desc": "Alvo a 4,5 m: Pequeno/menor faz TR FOR CD 13 ou puxado; Médio+ faz TR DES CD 13 ou o dragãozinho se puxa até ele (+ Garras Rasgantes bônus se a 1,5 m)."
        }
      ],
      "lore": "Dragãozinho jardineiro de queixo em formato de pá adorado por nobres feéricos e aliumitas (serve como familiar, compartilhando Corpo Atarracado a 3 m)."
    },
    {
      "id": "tob3_sedge_dragonette",
      "source": "ToB3",
      "priority": 6,
      "name": "Dragãozinho dos Juncos",
      "en": "Sedge Dragonette",
      "size": "Miúdo",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1/2",
      "ac": 13,
      "hp": 27,
      "hpFormula": "5d4 + 15",
      "initBonus": 0,
      "speed": {
        "walk": 6,
        "swim": 15
      },
      "attrs": {
        "FOR": 14,
        "DES": 10,
        "CON": 16,
        "INT": 10,
        "SAB": 14,
        "CAR": 11
      },
      "skills": {
        "Percepção": 4,
        "Natureza": 2,
        "Furtividade": 4
      },
      "resistances": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Nenhum",
      "tags": [
        "familiar"
      ],
      "traits": [
        {
          "name": "Camuflagem no Pântano",
          "desc": "Vantagem em Furtividade em terreno pantanoso."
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
          "desc": "Acerto: 5 (1d6 + 2) Perfurante."
        },
        {
          "name": "Espinhos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 4 (1d4 + 2) Perfurante e espinho finca dando Desv. em ataques até ação para retirar."
        },
        {
          "name": "Sopro Fétido (Recarga 5–6)",
          "save": "CON CD 13",
          "desc": "Cone 4,5 m: TR CON CD 13 ou Envenenado 1 min."
        }
      ],
      "bonusActions": [
        {
          "name": "Presença Lamacenta (1/Dia)",
          "desc": "Raio 3 m vira lama espessa por 10 min (custa 4 m por 1 m para outros)."
        }
      ],
      "reactions": [
        {
          "name": "Defesa Espinhosa",
          "desc": "Ao ser atingido corpo a corpo a 1,5 m, faz um ataque de Espinhos."
        }
      ],
      "lore": "Dragãozinho tímido de brejos e papiros (serve como familiar, concedendo res. a Veneno e imunidade a Envenenado a 3 m)."
    },
    {
      "id": "tob3_pike_guard",
      "source": "ToB3",
      "priority": 6,
      "name": "Guarda Piqueiro",
      "en": "Pike Guard",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Anão",
      "alignment": "Leal e Neutro",
      "cr": "1/2",
      "ac": 16,
      "hp": 30,
      "hpFormula": "4d8 + 12",
      "initBonus": -1,
      "speed": {
        "walk": 7.5
      },
      "attrs": {
        "FOR": 14,
        "DES": 9,
        "CON": 16,
        "INT": 10,
        "SAB": 13,
        "CAR": 9
      },
      "skills": {
        "Intimidação": 1,
        "Percepção": 3
      },
      "resistances": [
        "Veneno"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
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
          "desc": "A 1,5 m de outro Piqueiro ou Capitão ganha meia cobertura contra ataques à distância."
        }
      ],
      "actions": [
        {
          "name": "Pique",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "3 m",
          "dmg": "1d10+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 7 (1d10 + 2) Perfurante."
        }
      ],
      "reactions": [
        {
          "name": "Apoiar Pique",
          "desc": "Quando inimigo entra em seu alcance, firma o pique ganhando Vantagem no próx. ataque contra ele."
        }
      ],
      "lore": "Infante anão de formação cerrada que ancora túneis sitiados atrás de uma floresta de piques."
    },
    /* === ENTREGA 27: Tome of Beasts 3 (Parte 4) === */
    {
      "id": "tob3_harvest_horse",
      "source": "ToB3",
      "priority": 6,
      "name": "Cavalo de Colheita",
      "en": "Harvest Horse",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/2",
      "ac": 13,
      "hp": 37,
      "hpFormula": "5d10 + 10",
      "initBonus": -3,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 15,
        "DES": 5,
        "CON": 14,
        "INT": 1,
        "SAB": 3,
        "CAR": 1
      },
      "saves": {
        "FOR": 4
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
        "Petrificado"
      ],
      "senses": "Percepção passiva 6",
      "languages": "Nenhum",
      "habitats": [
        "Planície",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Besta de Carga / Travessia Ruim / Monstro de Cerco",
          "desc": "Carga de Enorme; terreno difícil custa +2 m por m; dobro de dano a estruturas."
        }
      ],
      "actions": [
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d4+2",
          "dmgType": "Concussão",
          "desc": "Acerto: 7 (2d4 + 2) Concussão."
        },
        {
          "name": "Debandada da Colheita (Recarga 5–6)",
          "save": "DES CD 12",
          "dmg": "2d6",
          "dmgType": "Cortante",
          "desc": "Move 15 m em linha atravessando Grandes/menores sem oportunidades: TR DES CD 12 ou 7 (2d6) Cortante e Caído (metade sem cair)."
        }
      ],
      "lore": "Arado autômato de sucata soldado à metade dianteira de um cavalo de ferro que às vezes confunde seres vivos com colheitas."
    },
    {
      "id": "tob3_light_eater",
      "source": "ToB3",
      "priority": 6,
      "name": "Devorador de Luz",
      "en": "Light Eater",
      "size": "Pequeno",
      "type": "Aberração",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/2",
      "ac": 14,
      "hp": 26,
      "hpFormula": "4d6 + 12",
      "initBonus": 2,
      "speed": {
        "walk": 3,
        "fly": 12
      },
      "attrs": {
        "FOR": 8,
        "DES": 14,
        "CON": 16,
        "INT": 4,
        "SAB": 17,
        "CAR": 8
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 4
      },
      "immunities": [
        "Fogo",
        "Radiante"
      ],
      "conditionImmunities": [
        "Caído"
      ],
      "senses": "Percepção às Cegas 36 m (cego além disso); Percepção passiva 15",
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
          "name": "Aparência Falsa / Absorção e Sentido de Luz",
          "desc": "No escuro parece pedra; apaga luzes/magias ≤2º a 1,5 m (brilha 6 m + 6 m por 1 h); detecta luz em 30 m (1,5 km direção)."
        }
      ],
      "actions": [
        {
          "name": "Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Concussão",
          "desc": "Acerto: 5 (1d6 + 2) Concussão."
        }
      ],
      "reactions": [
        {
          "name": "Clarão de Emergência (1/Descanso)",
          "save": "CON CD 12",
          "desc": "Ao sofrer dano, raio 9 m faz TR CON CD 12 ou Cego 1 min."
        }
      ],
      "lore": "Lesma aberrante prismática atraída por tochas e estrelas cadentes (serve como familiar, dando resistência a Radiante a 3 m)."
    },
    {
      "id": "tob3_swarm_of_meerkats",
      "source": "ToB3",
      "priority": 6,
      "name": "Enxame de Suricates",
      "en": "Swarm of Meerkats",
      "size": "Médio",
      "type": "Besta",
      "tag": "Enxame de Bestas Miúdas",
      "alignment": "Sem Alinhamento",
      "cr": "1/2",
      "ac": 12,
      "hp": 22,
      "hpFormula": "5d8",
      "initBonus": 2,
      "speed": {
        "walk": 6,
        "burrow": 3
      },
      "attrs": {
        "FOR": 9,
        "DES": 14,
        "CON": 10,
        "INT": 2,
        "SAB": 10,
        "CAR": 4
      },
      "resistances": [
        "Concussão",
        "Perfurante",
        "Veneno",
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
      "senses": "Percepção passiva 10",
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
          "name": "Encurralar / Caçador de Cobras / Enxame",
          "desc": "Sair do espaço exige TR DES CD 12 (Vant. se ≤metade PV); Vant. contra Envenenado."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "0 m",
          "dmg": "4d4",
          "dmgType": "Perfurante",
          "desc": "Alvo no enxame: 10 (4d4) Perfurante (ou 5 [2d4] com ≤metade dos PV)."
        }
      ],
      "lore": "Bando coordenado de dezenas de suricates que encurrala cobras e invasores longe de suas tocas."
    },
    {
      "id": "tob3_bilge_gremlin",
      "source": "ToB3",
      "priority": 6,
      "name": "Gremlin de Porão",
      "en": "Bilge Gremlin",
      "size": "Miúdo",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "1/2",
      "ac": 13,
      "hp": 36,
      "hpFormula": "8d4 + 16",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "climb": 3,
        "swim": 6
      },
      "attrs": {
        "FOR": 7,
        "DES": 17,
        "CON": 14,
        "INT": 10,
        "SAB": 9,
        "CAR": 12
      },
      "skills": {
        "Prestidigitação": 5,
        "Furtividade": 5
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 9",
      "languages": "Aquan, Silvestre",
      "habitats": [
        "Costa",
        "Subaquático",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Aura de Falha Mecânica / Morador da Imundície",
          "desc": "Mecanismos não mágicos em 6 m travam (em uso: 5–6 no d6 falha; ação INT CD 13 destrava); imune a doenças."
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
          "save": "CON CD 13",
          "desc": "Acerto: 5 (1d4 + 3) Perfurante; TR CON CD 13 ou Peste dos Esgotos."
        },
        {
          "name": "Arma Improvisada",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 5,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d6 + 3) Concussão, Perfurante ou Cortante."
        }
      ],
      "lore": "Clandestino feérico azulado de escamas e orelhas em barbatana que infesta navios travando mecanismos e espalhando pragas."
    },
    {
      "id": "tob3_air_jinnborn_pirate",
      "source": "ToB3",
      "priority": 6,
      "name": "Pirata Nascido-do-Gênio do Ar",
      "en": "Air Jinnborn Pirate",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Qualquer Alinhamento Não-Leal",
      "cr": "1/2",
      "ac": 14,
      "hp": 26,
      "hpFormula": "4d8 + 8",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 13,
        "DES": 15,
        "CON": 14,
        "INT": 10,
        "SAB": 12,
        "CAR": 14
      },
      "skills": {
        "Acrobacia": 4,
        "Atletismo": 3,
        "Sobrevivência": 3
      },
      "resistances": [
        "Elétrico"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum, Auran",
      "habitats": [
        "Costa",
        "Deserto",
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Defesa Extravagante / Lobo do Mar",
          "desc": "Soma CAR na CA sem armadura; proficiência com aeronaves, navios de areia ou embarcações marítimas (soma proficiência em TR a bordo)."
        }
      ],
      "actions": [
        {
          "name": "Florete",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Elétrico",
          "desc": "Acerto: 6 (1d8 + 2) Perfurante mais 3 (1d6) Elétrico."
        },
        {
          "name": "Arco Curto",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "24/96 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Elétrico",
          "desc": "Acerto: 5 (1d6 + 2) Perfurante mais 3 (1d6) Elétrico."
        }
      ],
      "reactions": [
        {
          "name": "Aparar",
          "desc": "+2 na CA contra um ataque corpo a corpo visível."
        }
      ],
      "lore": "Corsário extravagante de linhagem jinn que pilota aeronaves (variantes: Terra = Terran/Ácido; Água = Aquan/Frio; Fogo = Ignan/Fogo)."
    },
    {
      "id": "tob3_gullkin",
      "source": "ToB3",
      "priority": 6,
      "name": "Povo-Gaivota",
      "en": "Gullkin",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Povo-Gaivota",
      "alignment": "Qualquer Alinhamento",
      "cr": "1/2",
      "ac": 14,
      "hp": 27,
      "hpFormula": "5d8 + 5",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "fly": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 13,
        "INT": 10,
        "SAB": 12,
        "CAR": 8
      },
      "skills": {
        "Natureza": 2,
        "Sobrevivência": 3
      },
      "senses": "Percepção passiva 11",
      "languages": "Aquan, Comum",
      "habitats": [
        "Costa",
        "Planar (Plano Elemental da Água)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Prender Respiração",
          "desc": "Prende a respiração por 15 minutos."
        }
      ],
      "actions": [
        {
          "name": "Bico",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 5 (1d4 + 3) Perfurante."
        },
        {
          "name": "Azagaia",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 5,
          "reach": "1,5 m",
          "range": "9/36 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante."
        },
        {
          "name": "Sopro Tempestuoso (1/Descanso)",
          "save": "FOR CD 11",
          "desc": "Cone 4,5 m: TR FOR CD 11 ou empurrado 4,5 m."
        }
      ],
      "lore": "Humanoide aviano mercador e pescador vindo de aldeias flutuantes do Plano Elemental da Água."
    },
    {
      "id": "tob3_moon_weaver",
      "source": "ToB3",
      "priority": 6,
      "name": "Tecelão da Lua",
      "en": "Moon Weaver",
      "size": "Pequeno",
      "type": "Besta",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1/2",
      "ac": 13,
      "hp": 36,
      "hpFormula": "8d6 + 8",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "climb": 6,
        "fly": 12
      },
      "attrs": {
        "FOR": 11,
        "DES": 16,
        "CON": 13,
        "INT": 10,
        "SAB": 13,
        "CAR": 14
      },
      "saves": {
        "DES": 5,
        "SAB": 3
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Canção Lunar",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Plumagem Oleosa",
          "desc": "Imune a restrições e condição Contido de teias."
        }
      ],
      "actions": [
        {
          "name": "Bico",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 5 (1d4 + 3) Perfurante."
        }
      ],
      "bonusActions": [
        {
          "name": "Canção Encorajadora (2/Dia)",
          "desc": "Aliado a 18 m ganha 1 dado d6 para somar em um teste, ataque ou TR em 10 min."
        }
      ],
      "lore": "Tentilhão inteligente do tamanho de uma águia devoto da lua que saqueia teias de aranhas gigantes para tecer ninhos comunitários."
    },
    {
      "id": "tob3_juniper_sheriff",
      "source": "ToB3",
      "priority": 6,
      "name": "Xerife de Zimbro",
      "en": "Juniper Sheriff",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "1/2",
      "ac": 13,
      "hp": 31,
      "hpFormula": "7d6 + 7",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 7,
        "DES": 16,
        "CON": 13,
        "INT": 12,
        "SAB": 17,
        "CAR": 10
      },
      "skills": {
        "Intuição": 5,
        "Investigação": 3,
        "Percepção": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Colina",
        "Montanha",
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Aura de Honestidade / Dever do Xerife / Memória Infalível",
          "desc": "Entrar/iniciar turno em 3 m exige TR CAR CD 13 ou incapacidade de mentir; reconhece mentiras e nunca esquece ninguém com quem falou."
        }
      ],
      "actions": [
        {
          "name": "Sabre",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (1d8 + 3) Cortante."
        },
        {
          "name": "Verdade Amarga",
          "atkType": "Mágico à Distância",
          "atkBonus": 5,
          "range": "18 m",
          "dmg": "2d4+3",
          "dmgType": "Psíquico",
          "desc": "Acerto: 8 (2d4 + 3) Psíquico e Desv. no próx. TR contra Aura de Honestidade por 1 min."
        }
      ],
      "bonusActions": [
        {
          "name": "Saltar para Longe",
          "desc": "Realiza Correr ou Desengajar."
        }
      ],
      "lore": "Feérico leporino de chapéu e paletó que faz três perguntas a cada viajante e presenteia quem responde com verdade com uma baga de zimbro (garante salvo-conduto de 3 dias frente a feéricos)."
    },
    /* === ENTREGA 28: Tome of Beasts 3 (Parte 5) === */
    {
      "id": "tob3_phoenixborn",
      "source": "ToB3",
      "priority": 6,
      "name": "Nascido da Fênix",
      "en": "Phoenixborn",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Nascido da Fênix",
      "alignment": "Qualquer Alinhamento",
      "cr": "1/2",
      "ac": 13,
      "hp": 33,
      "hpFormula": "6d8 + 6",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "fly": 12
      },
      "attrs": {
        "FOR": 12,
        "DES": 16,
        "CON": 13,
        "INT": 8,
        "SAB": 10,
        "CAR": 14
      },
      "skills": {
        "Percepção": 2
      },
      "resistances": [
        "Fogo"
      ],
      "senses": "Percepção passiva 12",
      "languages": "Comum, Ignan",
      "habitats": [
        "Planar (Plano Elemental do Fogo)",
        "Montanha"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Penas Ígneas / Renascimento (1/Dia)",
          "desc": "Luz 3 m (+3 m meia-luz); ao cair a 0 PV explode em 3 m causando 3 (1d6) Fogo a cada criatura e cura o total causado."
        }
      ],
      "actions": [
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 6 (1d6 + 3) Cortante."
        },
        {
          "name": "Arremessar Chama",
          "atkType": "Mágico à Distância",
          "atkBonus": 4,
          "range": "18 m",
          "dmg": "1d6+2",
          "dmgType": "Fogo",
          "desc": "Acerto: 5 (1d6 + 2) Fogo."
        }
      ],
      "lore": "Humanoide aviano de plumagem flamejante abençoado por fênix que explode em fogo para renascer ao cair a 0 PV."
    },
    {
      "id": "tob3_porcellina",
      "source": "ToB3",
      "priority": 6,
      "name": "Porcelina",
      "en": "Porcellina",
      "size": "Miúdo",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/2",
      "ac": 13,
      "hp": 28,
      "hpFormula": "8d4 + 8",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 8,
        "DES": 16,
        "CON": 12,
        "INT": 3,
        "SAB": 10,
        "CAR": 6
      },
      "saves": {
        "DES": 5
      },
      "skills": {
        "Percepção": 2,
        "Furtividade": 5
      },
      "senses": "Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Colina"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Audição e Olfato Aguçados",
          "desc": "Vantagem em testes de Percepção que dependam da audição ou olfato."
        },
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Carne Venenosa",
          "desc": "Tocar ou comer exige TR CON CD 11 ou Envenenado 1 h."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Perfurante",
          "save": "DES CD 11",
          "desc": "Acerto: 8 (2d4 + 3) Perfurante; TR DES CD 11 (+1/outra porcelina que acertou, máx. 15) ou Caído."
        }
      ],
      "reactions": [
        {
          "name": "Guincho",
          "save": "SAB CD 11",
          "desc": "Ao ser atingida, raio 3 m faz TR SAB CD 11 ou Amedrontado 1 turno."
        }
      ],
      "lore": "Leitãozinho rosa de presas afiadas e carne tóxica que caça em matilhas derrubando presas pelos tornozelos."
    },
    {
      "id": "tob3_puffinfolk",
      "source": "ToB3",
      "priority": 6,
      "name": "Povo-Papagaio-do-Mar",
      "en": "Puffinfolk",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Povo-Papagaio-do-Mar",
      "alignment": "Neutro",
      "cr": "1/2",
      "ac": 15,
      "hp": 22,
      "hpFormula": "4d6 + 8",
      "initBonus": 4,
      "speed": {
        "walk": 6,
        "swim": 9,
        "fly": 12
      },
      "attrs": {
        "FOR": 12,
        "DES": 18,
        "CON": 15,
        "INT": 12,
        "SAB": 14,
        "CAR": 10
      },
      "skills": {
        "Atletismo": 3,
        "Natureza": 3,
        "Furtividade": 6,
        "Sobrevivência": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Aquan, Comum",
      "habitats": [
        "Costa"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Bênção dos Deuses do Mar / Explorador / Memória Oceânica",
          "desc": "Vantagem em TR sobre/no oceano; carga de Médio e prende fôlego 30 min; lembra perfeitamente rotas marítimas."
        }
      ],
      "actions": [
        {
          "name": "Bicada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 7 (1d6 + 4) Perfurante."
        }
      ],
      "reactions": [
        {
          "name": "Rápido e Ágil",
          "desc": "Impõe Desvantagem a um ataque com arma visível contra si."
        }
      ],
      "lore": "Pequeno povo-ave costeiro de bico laranja que mergulha em busca de peixes e tesouros submarinos usando redes mágicas de alívio de peso."
    },
    {
      "id": "tob3_servitor_rakshasa",
      "source": "ToB3",
      "priority": 6,
      "name": "Rakshasa Servidor",
      "en": "Servitor Rakshasa",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "1/2",
      "ac": 13,
      "hp": 32,
      "hpFormula": "5d8 + 10",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 17,
        "CON": 14,
        "INT": 12,
        "SAB": 14,
        "CAR": 11
      },
      "skills": {
        "Intuição": 4,
        "Percepção": 4
      },
      "vulnerabilities": [
        "Perfurante de armas mágicas empunhadas por criaturas Boas"
      ],
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Infernal",
      "habitats": [
        "Urbano",
        "Planar (Nove Infernos)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Imunidade Mágica Limitada",
          "desc": "Imune a truques (Vantagem contra demais magias)."
        }
      ],
      "actions": [
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Veneno",
          "desc": "Acerto: 5 (1d4 + 3) Perfurante mais 3 (1d6) Veneno."
        },
        {
          "name": "Besta de Mão",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "9/36 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Veneno",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante mais 3 (1d6) Veneno."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 11, sem materiais. À vontade: Detectar Pensamentos, Disfarçar-se. 1/dia: Causar Medo."
        }
      ],
      "reactions": [
        {
          "name": "Salto Protetor",
          "desc": "Move 4,5 m até rakshasa atacado a 4,5 m sem oportunidades para assumir o golpe."
        }
      ],
      "lore": "Rakshasa-leopardo da casta mais baixa que se sacrifica na frente dos mestres esperando conquistar suas listras de tigre."
    },
    {
      "id": "tob3_rochade",
      "source": "ToB3",
      "priority": 6,
      "name": "Rochade",
      "en": "Rochade",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1/2",
      "ac": 14,
      "hp": 27,
      "hpFormula": "6d6 + 6",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "climb": 6
      },
      "attrs": {
        "FOR": 10,
        "DES": 18,
        "CON": 12,
        "INT": 6,
        "SAB": 10,
        "CAR": 8
      },
      "skills": {
        "Percepção": 2,
        "Furtividade": 6,
        "Prestidigitação": 6
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 12",
      "languages": "Subcomum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Elusivo",
          "desc": "Vantagem contra redução de deslocamento e ignora terreno difícil rochoso."
        }
      ],
      "actions": [
        {
          "name": "Pancada Ladina",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 7 (1d6 + 4) Concussão (ou furta item ≤4,5 kg solto não-arma)."
        },
        {
          "name": "Pedra",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "6/18 m",
          "dmg": "1d6+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 7 (1d6 + 4) Concussão."
        }
      ],
      "bonusActions": [
        {
          "name": "Repassar / Passo Curto",
          "desc": "Teleporta objeto ≤4,5 kg para mão de aliado a 9 m; ou teleporta-se 4,5 m."
        }
      ],
      "reactions": [
        {
          "name": "Trocar",
          "save": "DES CD 14",
          "desc": "Ao ser atacado, troca de lugar com criatura a 4,5 m (involuntário TR DES CD 14), redirecionando o golpe."
        }
      ],
      "lore": "Feérico ladrão subterrâneo de chifrinhos e braços longos que troca de lugar com inimigos e teleporta pilhagens entre comparsas."
    },
    {
      "id": "tob3_rock_salamander",
      "source": "ToB3",
      "priority": 6,
      "name": "Salamandra de Rocha",
      "en": "Rock Salamander",
      "size": "Miúdo",
      "type": "Elemental",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/2",
      "ac": 13,
      "hp": 27,
      "hpFormula": "6d4 + 12",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "burrow": 6,
        "climb": 6
      },
      "attrs": {
        "FOR": 8,
        "DES": 17,
        "CON": 14,
        "INT": 5,
        "SAB": 13,
        "CAR": 8
      },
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
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 18 m; Percepção passiva 11",
      "languages": "Entende Terran, mas não fala",
      "habitats": [
        "Montanha",
        "Colina",
        "Deserto"
      ],
      "treasure": "Nenhum",
      "tags": [
        "familiar"
      ],
      "traits": [
        {
          "name": "Deslizar e Escalar Pedra / Camuflagem em Pedra",
          "desc": "Escala e atravessa pedra/terra sem perturbar; Vantagem em Furtividade em rochas."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante."
        },
        {
          "name": "Manipular Pedra",
          "save": "DES/FOR CD 12",
          "desc": "Tocando pedra: Terra Estrondosa (alvo em pedra a 3 m faz TR DES CD 12 ou Caído); Terra Amolecida (TR FOR CD 12 ou Contido 1 turno); ou Armadura de Pedra (+2 CA 1 turno)."
        }
      ],
      "lore": "Lagarto elemental que desliza através de rochedos (serve como familiar, compartilhando Camuflagem em Pedra a 3 m)."
    },
    /* === ENTREGA 29: Tome of Beasts 3 (Parte 6 + Apêndice NPCs) === */
    {
      "id": "tob3_torch_mimic",
      "source": "ToB3",
      "priority": 6,
      "name": "Mímico de Tocha",
      "en": "Torch Mimic",
      "size": "Miúdo",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1/2",
      "ac": 12,
      "hp": 21,
      "hpFormula": "6d4 + 6",
      "initBonus": 2,
      "speed": {
        "walk": 0,
        "fly": 9
      },
      "attrs": {
        "FOR": 7,
        "DES": 15,
        "CON": 13,
        "INT": 6,
        "SAB": 12,
        "CAR": 8
      },
      "skills": {
        "Furtividade": 4
      },
      "resistances": [
        "Fogo"
      ],
      "senses": "Percepção passiva 11",
      "languages": "Entende Comum, mas não fala",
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
          "name": "Aparência Falsa / Alma Ígnea / Regeneração",
          "desc": "Imóvel parece tocha; Ação Bônus acende/apaga 6 m (+6 m), apagar à força exige TR CON CD 11 ou Inconsciente; regenera 2 PV/turno (Frio trava)."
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
        },
        {
          "name": "Rajada de Fogo",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "6/18 m",
          "dmg": "2d4+2",
          "dmgType": "Fogo",
          "desc": "Acerto: 7 (2d4 + 2) Fogo."
        }
      ],
      "lore": "Criaturinha flutuante criada por um mago preguiçoso que finge ser tocha comum (serve como familiar, projetando a voz do mestre através dela)."
    },
    {
      "id": "tob3_sunflower_sprite",
      "source": "ToB3",
      "priority": 6,
      "name": "Sprite Girassol",
      "en": "Sunflower Sprite",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "1/2",
      "ac": 12,
      "hp": 14,
      "hpFormula": "4d6",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 14,
        "CON": 10,
        "INT": 10,
        "SAB": 14,
        "CAR": 16
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 4
      },
      "senses": "Percepção passiva 14",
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
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Diurno / Iluminação Variável / Falar com Plantas",
          "desc": "Noite/subsolo dá Desv. iniciativa/Percepção; luz ajustável 1,5–6 m (Ação Bônus); fala com plantas."
        }
      ],
      "actions": [
        {
          "name": "Folha Radiante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Cortante",
          "extraDmg": "2d4 Radiante",
          "desc": "Acerto: 4 (1d4 + 2) Cortante mais 5 (2d4) Radiante."
        },
        {
          "name": "Raio de Luz",
          "atkType": "Mágico à Distância",
          "atkBonus": 5,
          "range": "18 m",
          "dmg": "2d4+3",
          "dmgType": "Radiante",
          "desc": "Acerto: 8 (2d4 + 3) Radiante."
        },
        {
          "name": "Radiância Curativa (1/Descanso, Luz Solar <24 h)",
          "desc": "Aliados em 3 m recuperam 5 (2d4) PV."
        }
      ],
      "lore": "Feérico vegetal otimista coroado por pétalas amarelas (serve como familiar de conjuradores Bons, compartilhando Resistência à Magia a 3 m)."
    },
    /* === ENTREGA 30: Creature Codex Revised (Parte 1) === */
    {
      "id": "cc_boot_grabber",
      "source": "CC",
      "priority": 7,
      "name": "Agarra-Botas",
      "en": "Boot Grabber",
      "size": "Pequeno",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1/2",
      "ac": 11,
      "hp": 22,
      "hpFormula": "4d6 + 8",
      "initBonus": 1,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 17,
        "DES": 12,
        "CON": 14,
        "INT": 4,
        "SAB": 12,
        "CAR": 2
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 3
      },
      "resistances": [
        "Ácido"
      ],
      "conditionImmunities": [
        "Caído"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso), Sentido Sísmico 18 m; Percepção passiva 13",
      "languages": "Entende Dialeto do Vazio, mas não fala",
      "habitats": [
        "Subterrâneo",
        "Planar (Plano das Sombras)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Adesivo / Amorfo / Aparência Falsa",
          "desc": "Cola ao toque (CD 13 Desv.); passa por 2,5 cm; imóvel parece poça suja."
        }
      ],
      "actions": [
        {
          "name": "Mãos Adesivas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 8 (2d4 + 3) Concussão, colado/Agarrado (CD 13 com Desv.) e Contido (máx. 1)."
        },
        {
          "name": "Zumbido Sobrenatural",
          "save": "SAB CD 11",
          "desc": "Alvo a 18 m: TR SAB CD 11 ou marcha direto até ficar a 1,5 m dele."
        }
      ],
      "lore": "Poça transparente protoplasmática criada a partir de shoggoths que atrai presas com um zumbido e agarra suas botas com mãos colantes."
    },
    {
      "id": "cc_alkonost",
      "source": "CC",
      "priority": 7,
      "name": "Alkonost",
      "en": "Alkonost",
      "size": "Pequeno",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1/2",
      "ac": 12,
      "hp": 17,
      "hpFormula": "5d6",
      "initBonus": 2,
      "speed": {
        "walk": 6,
        "fly": 12
      },
      "attrs": {
        "FOR": 11,
        "DES": 14,
        "CON": 10,
        "INT": 7,
        "SAB": 14,
        "CAR": 13
      },
      "resistances": [
        "Elétrico"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum",
      "habitats": [
        "Costa",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "tags": [
        "familiar"
      ],
      "traits": [
        {
          "name": "Um com o Vento",
          "desc": "Imune a ventos naturais/mágicos; +2 (1d4) Elétrico em ataques a ≤1,5 km de tempestade elétrica."
        }
      ],
      "actions": [
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 4 (1d4 + 2) Cortante (+2 [1d4] Elétrico a ≤1,5 km de tempestade)."
        },
        {
          "name": "Melodia Carregada (Recarga 6)",
          "save": "CAR CD 12",
          "dmg": "2d6",
          "dmgType": "Elétrico",
          "desc": "Raio 9 m: TR CAR CD 12 ou sofre 7 (2d6) Elétrico na próxima vez que se mover."
        }
      ],
      "lore": "Ave tempestuosa de rosto humano belo que anuncia furacões e serve druidas ou conjuradores como familiar (compartilhando Um com o Vento a 3 m)."
    },
    {
      "id": "cc_chupacabra",
      "source": "CC",
      "priority": 7,
      "name": "Chupacabra",
      "en": "Chupacabra",
      "size": "Pequeno",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/2",
      "ac": 13,
      "hp": 36,
      "hpFormula": "8d6 + 8",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 15,
        "CON": 12,
        "INT": 3,
        "SAB": 12,
        "CAR": 6
      },
      "skills": {
        "Acrobacia": 4,
        "Percepção": 3,
        "Furtividade": 4
      },
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Colina",
        "Planície",
        "Deserto"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Audição e Olfato Aguçados",
          "desc": "Vantagem em testes de Percepção que dependam da audição ou olfato."
        },
        {
          "name": "Salto em Corrida",
          "desc": "Com 3 m de impulso salta até 7,5 m."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante e gruda drenando 6 (1d6 + 3) PV/turno (ação solta)."
        },
        {
          "name": "Olhar Aterrorizante",
          "save": "SAB CD 11",
          "desc": "Alvo a 3 m: TR SAB CD 11 ou Paralisado 1 min (imune 24h após passar)."
        }
      ],
      "reactions": [
        {
          "name": "Fedor Sulfuroso",
          "save": "CON CD 11",
          "desc": "Ao cair abaixo de metade dos PV, raio 1,5 m faz TR CON CD 11 ou Envenenado 1 turno."
        }
      ],
      "lore": "Predador noturno reptiliano-canino de crista espinhosa que paralisa cabras e viajantes com olhos brilhantes para sugar-lhes o sangue."
    },
    {
      "id": "cc_cueyatl",
      "source": "CC",
      "priority": 7,
      "name": "Cueyatl",
      "en": "Cueyatl",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "1/2",
      "ac": 11,
      "hp": 21,
      "hpFormula": "6d6",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "climb": 6,
        "swim": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 12,
        "CON": 11,
        "INT": 10,
        "SAB": 11,
        "CAR": 10
      },
      "skills": {
        "Furtividade": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Cueyatl",
      "habitats": [
        "Floresta",
        "Costa",
        "Pântano"
      ],
      "treasure": "Individual",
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
          "name": "Lança",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 2,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "desc": "Acerto: 3 (1d6) ou 4 (1d8) Perfurante mais 7 (2d6) Veneno."
        }
      ],
      "lore": "Povo-rã colorido das selvas costeiras que secreta veneno mortal da pele e navega em canoas saqueando tripulações para sacrifícios."
    },
    {
      "id": "cc_corpse_thief",
      "source": "CC",
      "priority": 7,
      "name": "Ladrão de Cadáveres",
      "en": "Corpse Thief",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1/2",
      "ac": 13,
      "hp": 30,
      "hpFormula": "4d8 + 12",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 17,
        "CON": 16,
        "INT": 11,
        "SAB": 13,
        "CAR": 6
      },
      "skills": {
        "Prestidigitação": 5,
        "Furtividade": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Leitura de Objeto",
          "desc": "Em 10 min vê pelos olhos do último dono vivo (10 min; TR SAB CD 13 sente ser observado) ou aprende 5 memórias se morto."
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
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 5 (1d4 + 3) Perfurante."
        },
        {
          "name": "Furtar",
          "save": "DES CD 13",
          "desc": "Alvo a 1,5 m faz TR DES CD 13 ou perde um objeto pequeno não-arma/armadura."
        }
      ],
      "lore": "Humanoide corcunda incapaz de sentir emoções próprias que furta objetos pessoais e túmulos para reviver sentimentos através de psicometria."
    },
    /* === ENTREGA 31: Creature Codex Revised (Parte 2) === */
    {
      "id": "cc_fire_imp",
      "source": "CC",
      "priority": 7,
      "name": "Diabrete de Fogo",
      "en": "Fire Imp",
      "size": "Miúdo",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "1/2",
      "ac": 13,
      "hp": 17,
      "hpFormula": "5d4 + 5",
      "initBonus": 2,
      "speed": {
        "walk": 6,
        "fly": 12
      },
      "attrs": {
        "FOR": 5,
        "DES": 14,
        "CON": 12,
        "INT": 10,
        "SAB": 10,
        "CAR": 14
      },
      "skills": {
        "Enganação": 4,
        "Furtividade": 4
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
      "senses": "Visão no Escuro 36 m; Percepção passiva 10",
      "languages": "Comum, Infernal",
      "habitats": [
        "Planar (Nove Infernos)",
        "Planar (Fogo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Visão Diabólica / Absorção de Fogo",
          "desc": "Vê em escuridão mágica; dano de Fogo cura PV iguais."
        }
      ],
      "actions": [
        {
          "name": "Toque Ígneo",
          "atkType": "Mágico Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d4+2",
          "dmgType": "Fogo",
          "save": "DES CD 12",
          "desc": "Acerto: 7 (2d4 + 2) Fogo (inflama objetos); criatura faz TR DES CD 12 ou +2 (1d4) Fogo no próx. turno."
        },
        {
          "name": "Arremessar Chama",
          "atkType": "Mágico à Distância",
          "atkBonus": 4,
          "range": "45 m",
          "dmg": "2d4",
          "dmgType": "Fogo",
          "desc": "Acerto: 5 (2d4) Fogo (inflama objetos)."
        }
      ],
      "bonusActions": [
        {
          "name": "Esquentar Metal (1/Dia)",
          "desc": "Conjura Esquentar Metal (CD 12) sem materiais."
        }
      ],
      "lore": "Diabrete incendiário de asas flamejantes frequentemente contratado por efreeti como sabotador que se cura com fogo."
    },
    {
      "id": "cc_foxin",
      "source": "CC",
      "priority": 7,
      "name": "Foxin",
      "en": "Foxin",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1/2",
      "ac": 14,
      "hp": 16,
      "hpFormula": "3d6 + 6",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 14,
        "DES": 16,
        "CON": 14,
        "INT": 10,
        "SAB": 14,
        "CAR": 16
      },
      "skills": {
        "Percepção": 4
      },
      "conditionImmunities": [
        "Enfeitiçado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Entende Comum e Silvestre, mas não fala",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Sentidos Aguçados",
          "desc": "Vantagem em testes de Percepção que dependam da visão, audição ou olfato."
        },
        {
          "name": "Presença Neutra",
          "desc": "Todos tratam sua presença como completamente natural e inofensiva."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "save": "FOR CD 12",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante; TR FOR CD 12 ou Caído."
        },
        {
          "name": "Calma Ilusória",
          "save": "SAB CD 13",
          "desc": "Não-foxins em 9 m: TR SAB CD 13 (Vant. se ferido) ou tratados como Enfeitiçados frente a todos os inimigos e perigos por 1 min (imune 24h após passar)."
        }
      ],
      "lore": "Raposa feérica de cores vibrantes criada para consolar moribundos cuja aura perigosa apaga a noção de ameaça."
    },
    {
      "id": "cc_flesh_reaver",
      "source": "CC",
      "priority": 7,
      "name": "Saqueador de Carne",
      "en": "Flesh Reaver",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1/2",
      "ac": 12,
      "hp": 19,
      "hpFormula": "3d8 + 6",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 14,
        "DES": 14,
        "CON": 14,
        "INT": 5,
        "SAB": 10,
        "CAR": 8
      },
      "skills": {
        "Percepção": 2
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
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 12",
      "languages": "Entende Comum e Darakhul, mas não fala",
      "habitats": [
        "Subterrâneo",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Sentidos Aguçados",
          "desc": "Vantagem em testes de Percepção que dependam da visão, audição ou olfato."
        },
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Salto",
          "desc": "Após mover 4,5 m salta 6 m; pousar a 1,5 m exige TR FOR CD 13 ou Caído (+ Consumir Carne bônus)."
        }
      ],
      "actions": [
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 5 (1d6 + 2) Cortante."
        },
        {
          "name": "Consumir Carne",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Necrótico",
          "save": "CON CD 13",
          "desc": "Alvo Caído: 4 (1d4 + 2) Perfurante + TR CON CD 13 ou 7 (2d6) Necrótico (metade em sucesso)."
        }
      ],
      "lore": "Cão de caça morto-vivo sem olhos costurado de membros díspares que salta derrubando presas para devorá-las com língua farpada."
    },
    /* === ENTREGA 32: Creature Codex Revised (Parte 3) === */
    {
      "id": "cc_chaos_spawn_goblin",
      "source": "CC",
      "priority": 7,
      "name": "Goblin Cria-do-Caos",
      "en": "Chaos-Spawn Goblin",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Goblinoide",
      "alignment": "Neutro e Mau",
      "cr": "1/2",
      "ac": 13,
      "hp": 22,
      "hpFormula": "5d6 + 5",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 14,
        "CON": 12,
        "INT": 10,
        "SAB": 10,
        "CAR": 6
      },
      "skills": {
        "Furtividade": 6
      },
      "resistances": [
        "Psíquico"
      ],
      "conditionImmunities": [
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Telepatia 36 m",
      "habitats": [
        "Subterrâneo",
        "Deserto"
      ],
      "treasure": "Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Cimitarra."
        },
        {
          "name": "Cimitarra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 5 (1d6 + 2) Cortante."
        },
        {
          "name": "Punhalada Psíquica (Recarga 6)",
          "save": "INT CD 12",
          "dmg": "2d6",
          "dmgType": "Psíquico",
          "desc": "Alvo em 9 m: TR INT CD 12 ou 7 (2d6) Psíquico (metade em sucesso)."
        }
      ],
      "bonusActions": [
        {
          "name": "Fuga Ágil",
          "desc": "Realiza Desengajar ou Esconder-se."
        }
      ],
      "lore": "Goblin deformado pela presença de Grandes Antigos que se comunica só por imagens telepáticas e captura vítimas para casulos orgânicos."
    },
    {
      "id": "cc_shadow_goblin",
      "source": "CC",
      "priority": 7,
      "name": "Goblin das Sombras",
      "en": "Shadow Goblin",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Goblinoide",
      "alignment": "Neutro e Mau",
      "cr": "1/2",
      "ac": 13,
      "hp": 13,
      "hpFormula": "3d6 + 3",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 12,
        "INT": 13,
        "SAB": 12,
        "CAR": 8
      },
      "skills": {
        "Prestidigitação": 5,
        "Furtividade": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum, Élfico, Goblin, Umbral",
      "habitats": [
        "Planar (Plano das Sombras)",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Camuflagem Sombria / Viajante das Trevas / Bênção Infausta",
          "desc": "Vant. Furtividade na meia-luz/escuridão, Arcanismo de sombras e contra Enfeitiçado/sono mágico."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Faca de Cozinha (o segundo com Desvantagem)."
        },
        {
          "name": "Faca de Cozinha",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 5,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 5 (1d4 + 3) Perfurante."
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
          "name": "Azar Vingativo",
          "desc": "Ao ser atingido, impõe Desvantagem nas jogadas de ataque do atacante até fim do próx. turno."
        }
      ],
      "lore": "Criado mesquinho e rancoroso das cozinhas das cortes feéricas das sombras que roga pragas vingativas contra quem o agride."
    },
    /* === ENTREGA 33: Creature Codex Revised (Parte 4) === */
    {
      "id": "cc_execrable_shrub",
      "source": "CC",
      "priority": 7,
      "name": "Arbusto Execrável",
      "en": "Execrable Shrub",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1/2",
      "ac": 14,
      "hp": 40,
      "hpFormula": "9d8",
      "initBonus": 2,
      "speed": {
        "walk": 3,
        "burrow": 3
      },
      "attrs": {
        "FOR": 12,
        "DES": 14,
        "CON": 10,
        "INT": 7,
        "SAB": 14,
        "CAR": 10
      },
      "skills": {
        "Percepção": 4
      },
      "resistances": [
        "Perfurante",
        "Veneno"
      ],
      "immunities": [
        "Fogo"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Sentido Sísmico 18 m; Percepção passiva 14",
      "languages": "Telepatia limitada 30 m (com Maus)",
      "habitats": [
        "Floresta",
        "Planar (Planos Inferiores)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Curado pelo Sangue / Semelhante Chama Semelhante",
          "desc": "Sempre que criatura em 18 m cai a 0 PV, cura 5 (1d10) PV; detecta Maus em 18 m."
        }
      ],
      "actions": [
        {
          "name": "Corte Ardente",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Cortante",
          "extraDmg": "1d4 Fogo",
          "desc": "Acerto: 4 (1d4 + 2) Cortante mais 2 (1d4) Fogo."
        },
        {
          "name": "Fumegar (Recarga 5–6)",
          "desc": "Nuvem de fumaça raio 3 m acompanhando-o por 1 min (fortemente obscurecido)."
        }
      ],
      "lore": "Arbusto carmesim fumegante e traiçoeiro cultivado como cerca viva em fortalezas infernais que se cura sempre que alguém cai por perto."
    },
    {
      "id": "cc_shard_swarm",
      "source": "CC",
      "priority": 7,
      "name": "Enxame de Estilhaços",
      "en": "Shard Swarm",
      "size": "Médio",
      "type": "Constructo",
      "tag": "Enxame de Constructos Miúdos",
      "alignment": "Sem Alinhamento",
      "cr": "1/2",
      "ac": 13,
      "hp": 22,
      "hpFormula": "5d8",
      "initBonus": 1,
      "speed": {
        "walk": 0,
        "fly": 9
      },
      "attrs": {
        "FOR": 3,
        "DES": 13,
        "CON": 11,
        "INT": 1,
        "SAB": 5,
        "CAR": 1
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
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Exaustão",
        "Amedrontado",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 7",
      "languages": "Nenhum",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Suscetibilidade Antimagia / Aparência Falsa / Enxame",
          "desc": "Incapacitado em Campo Antimagia (Dissipar Magia TR CON ou Inconsciente 1 min); imóvel parece lixo; passa por fresta de pedregulho."
        }
      ],
      "actions": [
        {
          "name": "Estilhaços",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "0 m",
          "dmg": "2d4",
          "dmgType": "Cortante",
          "desc": "Alvo no enxame: 5 (2d4) Cortante (ou 2 [1d4] ≤metade PV)."
        },
        {
          "name": "Fragmento",
          "atkType": "À Distância",
          "atkBonus": 3,
          "range": "9 m",
          "dmg": "1d6",
          "dmgType": "Perfurante",
          "desc": "Acerto: 3 (1d6) Perfurante e deixa fragmento no espaço do alvo."
        },
        {
          "name": "Conter (Recarga 5–6)",
          "save": "DES CD 13",
          "desc": "Médio/menor no espaço: TR DES CD 13 (Desv. se usou Reunir-se ali) ou Contido 1 min sofrendo 5 (2d4) Cortante ao se mover/atacar/gesticular (puxar de fora: FOR CD 13 sofrendo 5 [2d4])."
        }
      ],
      "bonusActions": [
        {
          "name": "Reunir-se (3/Dia)",
          "desc": "Reagrupa todas as peças em 9 m no espaço de qualquer uma delas."
        }
      ],
      "lore": "Tornado de cacos metálicos, cerâmicos e madeira reciclados de constructos destruídos que se reagrupa em torno de intrusos como jaula viva (variante Entulho causa Concussão)."
    },
    {
      "id": "cc_hallowed_reed",
      "source": "CC",
      "priority": 7,
      "name": "Junco Sagrado",
      "en": "Hallowed Reed",
      "size": "Médio",
      "type": "Celestial",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "1/2",
      "ac": 13,
      "hp": 22,
      "hpFormula": "5d8",
      "initBonus": 0,
      "speed": {
        "walk": 3
      },
      "attrs": {
        "FOR": 14,
        "DES": 10,
        "CON": 10,
        "INT": 7,
        "SAB": 14,
        "CAR": 10
      },
      "skills": {
        "Percepção": 4
      },
      "resistances": [
        "Concussão",
        "Perfurante"
      ],
      "immunities": [
        "Radiante"
      ],
      "senses": "Percepção às Cegas 9 m (cego além disso); Percepção passiva 14",
      "languages": "Telepatia limitada 30 m (com Bons)",
      "habitats": [
        "Floresta",
        "Planície",
        "Planar (Planos Superiores)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Renascimento / Semelhante Chama Semelhante",
          "desc": "Rebrota em 1 semana salvo se o solo for queimado ou salgado; detecta Bons em 9 m."
        }
      ],
      "actions": [
        {
          "name": "Aperto Abrasador",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "4,5 m",
          "dmg": "1d4+2",
          "dmgType": "Radiante",
          "desc": "Acerto: 4 (1d4 + 2) Radiante, Agarrado (CD 12; Mortos-Vivos/Corruptores têm Desv.), Contido e +2 (1d4) Radiante/turno (máx. 1)."
        }
      ],
      "lore": "Moita luminescente de juncos que cresce sempre em múltiplos de três atuando como sentinela dos bosques purificadores e brotando de novo em uma semana."
    },
    {
      "id": "cc_mandrake",
      "source": "CC",
      "priority": 7,
      "name": "Mandrágora",
      "en": "Mandrake",
      "size": "Miúdo",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/2",
      "ac": 8,
      "hp": 22,
      "hpFormula": "4d4 + 12",
      "initBonus": -2,
      "speed": {
        "walk": 1.5
      },
      "attrs": {
        "FOR": 10,
        "DES": 6,
        "CON": 16,
        "INT": 1,
        "SAB": 9,
        "CAR": 12
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Sentido Sísmico 18 m (cego além disso); Percepção passiva 9",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 2,
          "reach": "1,5 m",
          "dmg": "2d4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 5 (2d4) Perfurante."
        },
        {
          "name": "Grito (Recarga 4–6)",
          "save": "CON CD 13",
          "dmg": "2d4",
          "dmgType": "Trovão",
          "desc": "Raio 18 m: TR CON CD 13 ou 5 (2d4) Trovão (falha por 5+: Atordoado 1 turno; por 10+: Inconsciente até passar em TR fim do turno)."
        }
      ],
      "lore": "Raiz medicinal brotada sob forcas de inocentes cujo grito ensurdecedor derruba incautos e cujo pó rende um elixir da saúde."
    },
    {
      "id": "cc_nalusa_falaya",
      "source": "CC",
      "priority": 7,
      "name": "Nalusa Falaya",
      "en": "Nalusa Falaya",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1/2",
      "ac": 13,
      "hp": 33,
      "hpFormula": "6d8 + 6",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 15,
        "CON": 13,
        "INT": 11,
        "SAB": 13,
        "CAR": 9
      },
      "skills": {
        "Furtividade": 4
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 11",
      "languages": "Umbral, Dialeto do Vazio",
      "habitats": [
        "Floresta",
        "Pântano",
        "Planar (Plano das Sombras)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Fraqueza à Luz Solar",
          "desc": "Sob sol tem Desvantagem em testes, ataques e salvaguardas."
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
          "save": "FOR CD 12",
          "desc": "Acerto: 5 (1d6 + 2) Perfurante; TR FOR CD 12 ou Caído."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 6 (1d8 + 2) Cortante."
        },
        {
          "name": "Olhar Aterrorizante / Passo Sombrio",
          "save": "SAB CD 12",
          "desc": "Alvo a 9 m: TR SAB CD 12 ou Amedrontado 1 turno; ou teleporta 9 m para uma sombra visível."
        }
      ],
      "bonusActions": [
        {
          "name": "Furtividade Sombria",
          "desc": "Esconde-se em meia-luz ou escuridão."
        }
      ],
      "lore": "Aberração esguia de crânio lupino e costas espinhosas que guarda portais sombrios e rasteja como serpente de sombra em sombra."
    },
    {
      "id": "cc_green_abyss_orc",
      "source": "CC",
      "priority": 7,
      "name": "Orc do Abismo Verde",
      "en": "Green Abyss Orc",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Orc",
      "alignment": "Caótico e Mau",
      "cr": "1/2",
      "ac": 13,
      "hp": 15,
      "hpFormula": "2d8 + 6",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 16,
        "CON": 16,
        "INT": 9,
        "SAB": 11,
        "CAR": 10
      },
      "skills": {
        "Acrobacia": 5,
        "Atletismo": 4,
        "Percepção": 2,
        "Furtividade": 5
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 27 m; Percepção passiva 12",
      "languages": "Orc",
      "habitats": [
        "Floresta",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        }
      ],
      "actions": [
        {
          "name": "Lança Envenenada",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 4,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Veneno",
          "save": "CON CD 13",
          "desc": "Acerto: 5 (1d6 + 2) ou 6 (1d8 + 2) Perf. + TR CON CD 13 ou 9 (2d8) Veneno (0 PV estabiliza Envenenado e Paralisado 1 h)."
        }
      ],
      "bonusActions": [
        {
          "name": "Agressivo",
          "desc": "Move seu desl. em direção a um inimigo visível."
        }
      ],
      "lore": "Orc esguio e escalador das selvas sombrias imune a venenos e aliado de senhores das vinhas que caça das copas das árvores à noite."
    },
    /* === ENTREGA 34A: Creature Codex Revised (Parte 5 — Bloco 1/3) === */
    {
      "id": "cc_storm_spirit",
      "source": "CC",
      "priority": 7,
      "name": "Espírito da Tempestade",
      "en": "Storm Spirit",
      "size": "Médio",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1/2",
      "ac": 14,
      "hp": 22,
      "hpFormula": "5d8",
      "initBonus": 2,
      "speed": {
        "walk": 0,
        "fly": 12
      },
      "attrs": {
        "FOR": 12,
        "DES": 14,
        "CON": 11,
        "INT": 6,
        "SAB": 10,
        "CAR": 6
      },
      "immunities": [
        "Elétrico",
        "Trovão"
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
      "languages": "Auran",
      "habitats": [
        "Montanha",
        "Planície",
        "Costa",
        "Planar (Plano Elemental do Ar)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Forma de Tempestade",
          "desc": "Passa por 2,5 cm; tocar, golpear a 1,5 m, entrar ou encerrar turno no seu espaço causa 2 (1d4) Elétrico + 2 (1d4) Trovão."
        }
      ],
      "actions": [
        {
          "name": "Pancada Trovejante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Trovão",
          "desc": "Acerto: 5 (1d6 + 2) Trovão."
        },
        {
          "name": "Raio Chocante",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "18/72 m",
          "dmg": "1d4+2",
          "dmgType": "Elétrico",
          "desc": "Acerto: 4 (1d4 + 2) Elétrico."
        },
        {
          "name": "Tempestade (Recarga 6)",
          "save": "DES CD 12",
          "dmg": "2d4+2d4",
          "dmgType": "Elétrico",
          "desc": "Raio 3 m: TR DES CD 12 ou 5 (2d4) Elétrico + 5 (2d4) Trovão, arremessado 3 m e Caído."
        }
      ],
      "lore": "Vingador elemental de raios e trovões invocado por druidas furiosos que caça implacavelmente poluidores e profanadores até a morte."
    },
    {
      "id": "cc_kapi",
      "source": "CC",
      "priority": 7,
      "name": "Kapi",
      "en": "Kapi",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Símio",
      "alignment": "Caótico e Bom",
      "cr": "1/2",
      "ac": 14,
      "hp": 13,
      "hpFormula": "3d8",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 18,
        "CON": 10,
        "INT": 11,
        "SAB": 13,
        "CAR": 9
      },
      "skills": {
        "Acrobacia": 6,
        "Prestidigitação": 6,
        "Furtividade": 6
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum, Símio",
      "habitats": [
        "Floresta",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Cauda Preênsil",
          "desc": "Segura e manipula objetos pequenos soltos deixando as mãos livres."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um Bordão e uma Rasteira de Cauda."
        },
        {
          "name": "Bordão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Concussão",
          "desc": "Acerto: 5 (1d6 + 2) ou 6 (1d8 + 2) Concussão."
        },
        {
          "name": "Rasteira de Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "0",
          "dmgType": "Concussão",
          "save": "DES CD 14",
          "desc": "Acerto: TR DES CD 14 ou Caído."
        },
        {
          "name": "Funda",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "9/36 m",
          "dmg": "1d4+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 6 (1d4 + 4) Concussão."
        }
      ],
      "bonusActions": [
        {
          "name": "Pés Ágeis",
          "desc": "Realiza a ação Desengajar."
        }
      ],
      "lore": "Humanoide símio curioso e travesso de cauda preênsil vindo das selvas tropicais que adora pregar peças inofensivas e acompanhar heróis."
    },
    {
      "id": "cc_sooze",
      "source": "CC",
      "priority": 7,
      "name": "Sooze",
      "en": "Sooze",
      "size": "Médio",
      "type": "Aberração",
      "tag": "Shoth",
      "alignment": "Leal e Neutro",
      "cr": "1/2",
      "ac": 12,
      "hp": 49,
      "hpFormula": "11d8",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "climb": 3
      },
      "attrs": {
        "FOR": 14,
        "DES": 10,
        "CON": 10,
        "INT": 10,
        "SAB": 14,
        "CAR": 16
      },
      "skills": {
        "Percepção": 4
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 14",
      "languages": "Todos, Telepatia 30 m",
      "habitats": [
        "Planar (Plano Astral)",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Amorfo",
          "desc": "Passa por frestas de 2,5 cm sem se espremer (incl. equipamento)."
        },
        {
          "name": "Múltiplos Papéis",
          "desc": "Operário (imune Exaustão, Correr Ação Bônus 3/dia) ou Guerreiro (+2 CA e Táticas de Bando)."
        }
      ],
      "actions": [
        {
          "name": "Pancada Viscosa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Concussão",
          "extraDmg": "1d4 Ácido",
          "desc": "Acerto: 4 (1d4 + 2) Concussão mais 2 (1d4) Ácido."
        },
        {
          "name": "Espada Longa (Guerreiro)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 6 (1d8 + 2) ou 7 (1d10 + 2) Cortante."
        },
        {
          "name": "Fusão",
          "desc": "Com menos da metade dos PV pode fundir-se a outro shoth a 3 m somando PV restantes (1/24 h)."
        }
      ],
      "lore": "Recém-dissolvido shoth translúcido que forma a base operária e militar dos exércitos do coletivo."
    },
    /* === ENTREGA 34B: Creature Codex Revised (Parte 5 — Bloco 2/3) === */
    {
      "id": "cc_weirding_scroll",
      "source": "CC",
      "priority": 7,
      "name": "Pergaminho Sinistro",
      "en": "Weirding Scroll",
      "size": "Miúdo",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/2",
      "ac": 10,
      "hp": 31,
      "hpFormula": "7d4 + 14",
      "initBonus": 0,
      "speed": {
        "walk": 0,
        "fly": 3
      },
      "attrs": {
        "FOR": 1,
        "DES": 10,
        "CON": 15,
        "INT": 16,
        "SAB": 10,
        "CAR": 8
      },
      "saves": {
        "SAB": 2
      },
      "skills": {
        "Enganação": 5
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Frio"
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
        "Paralisado",
        "Petrificado",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 10",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Suscetibilidade Antimagia / Aparência Falsa",
          "desc": "Incapacitado em Campo Antimagia (Dissipar Magia TR CON Inconsciente 1 min); imóvel parece pergaminho comum."
        }
      ],
      "actions": [
        {
          "name": "Dominar",
          "save": "SAB CD 13",
          "desc": "Humanoide a 9 m: TR SAB CD 13 ou Enfeitiçado 1 h obedecendo comandos telepáticos (sem concentração; máx. 1)."
        },
        {
          "name": "Gavinha de Luz",
          "atkType": "Mágico Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "1d6+1d6",
          "dmgType": "Psíquico",
          "desc": "Acerto: 3 (1d6) Psíquico mais 3 (1d6) Radiante."
        }
      ],
      "lore": "Constructo feito de pele humana curtida que finge ser um pergaminho comum em bibliotecas para dominar leitores incautos."
    },
    {
      "id": "cc_woodwose",
      "source": "CC",
      "priority": 7,
      "name": "Selvagem do Bosque",
      "en": "Woodwose",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "1/2",
      "ac": 13,
      "hp": 27,
      "hpFormula": "6d8",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "climb": 6
      },
      "attrs": {
        "FOR": 16,
        "DES": 12,
        "CON": 11,
        "INT": 10,
        "SAB": 14,
        "CAR": 8
      },
      "skills": {
        "Natureza": 2,
        "Percepção": 4,
        "Furtividade": 3,
        "Sobrevivência": 4
      },
      "senses": "Percepção passiva 14",
      "languages": "Comum, Élfico, Silvestre",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Tocado pelas Fadas / Falar com Bestas e Plantas",
          "desc": "Vant. contra Enfeitiçado, imune a sono mágico; conversa com animais e plantas."
        }
      ],
      "actions": [
        {
          "name": "Clava",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 5 (1d4 + 3) ou 7 (1d8 + 3 com Bordão Místico) Concussão."
        },
        {
          "name": "Arco Curto",
          "atkType": "À Distância",
          "atkBonus": 3,
          "range": "24/96 m",
          "dmg": "1d6+1",
          "dmgType": "Perfurante",
          "extraDmg": "2d4 Veneno",
          "desc": "Acerto: 4 (1d6 + 1) Perfurante mais 5 (2d4) Veneno."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria, CD 12, sem materiais. À vontade: Bordão Místico. 3/dia: Passos sem Pegadas. 1/dia: Constrição."
        }
      ],
      "lore": "Humano peludo e selvagem vestido de hera aliado de elfos e cavaleiros verdes que vigia florestas antigas do alto das árvores."
    },
    /* === ENTREGA 34C (FINAL): Creature Codex Revised (Parte 5 — Bloco 3/3) === */
    {
      "id": "cc_void_cultist",
      "source": "CC",
      "priority": 7,
      "name": "Cultista do Vazio",
      "en": "Void Cultist",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Qualquer Raça",
      "alignment": "Neutro e Mau",
      "cr": "1/2",
      "ac": 12,
      "hp": 33,
      "hpFormula": "6d8 + 6",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 14,
        "CON": 12,
        "INT": 9,
        "SAB": 13,
        "CAR": 8
      },
      "resistances": [
        "Psíquico"
      ],
      "senses": "Percepção passiva 11",
      "languages": "Comum, Dialeto do Vazio",
      "habitats": [
        "Urbano",
        "Deserto",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Insano",
          "desc": "Vantagem em salvaguardas contra Enfeitiçado ou Amedrontado."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Clava e uma Distorção da Carne."
        },
        {
          "name": "Clava",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Concussão",
          "desc": "Acerto: 4 (1d4 + 2) Concussão."
        },
        {
          "name": "Distorção da Carne",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Veneno",
          "desc": "Mutação escolhida: Cuspe Venenoso (+4, 6/18 m, 5 [1d6+2] Veneno + TR CON CD 11 Envenenado 1 min), Mão Tentáculo (+4, 1,5 m, 4 [1d4+2] Conc., Agarrado CD 12 e Contido, Vant. Atletismo) ou Presas (+4, 1,5 m, 6 [1d8+2] Cortante)."
        }
      ],
      "lore": "Fanático enlouquecido e deformado pelo Vazio que luta usando mutações grotescas na própria carne."
    },
    {
      "id": "cc_elfmarked_human",
      "source": "CC",
      "priority": 7,
      "name": "Humano Marcado pelos Elfos",
      "en": "Elfmarked Human",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Meio-Elfo",
      "alignment": "Neutro",
      "cr": "1/2",
      "ac": 12,
      "hp": 22,
      "hpFormula": "5d8",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 14,
        "CON": 11,
        "INT": 14,
        "SAB": 12,
        "CAR": 13
      },
      "skills": {
        "Arcanismo": 4,
        "Percepção": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Élfico",
      "habitats": [
        "Urbano",
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Ancestralidade Feérica",
          "desc": "Vantagem em salvaguardas contra Enfeitiçado e imune a sono mágico."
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
          "desc": "Acerto: 5 (1d6 + 2) Perfurante."
        },
        {
          "name": "Arco Curto",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "24/96 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 5 (1d6 + 2) Perfurante."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência, CD 12, sem materiais. À vontade: Detectar Magia, Mãos Mágicas. 1/dia: Mísseis Mágicos."
        }
      ],
      "bonusActions": [
        {
          "name": "Ressonância Mágica (5/Dia)",
          "desc": "Ganha Vantagem no próximo ataque com arma (+4 [1d8] Energia se acertar)."
        }
      ],
      "lore": "Meio-elfo sintonizado com linhas ley e magia natural capaz de canalizar energia arcana em seus golpes."
    }
  ];

  monApi.registerMonsters(ND_1_2_MONSTROS);
})(typeof window !== "undefined" ? window : globalThis);
