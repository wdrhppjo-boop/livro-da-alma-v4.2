/* ============================================================================
   LIVRO DA ALMA v8.15.0 — CAMPANHA: ONDE DORME O CRIADOR (CRIATURAS 1/4)
   Arquivo: data/campanha/onde-dorme-criador-criaturas-1.js
   Fonte: "Campanha: Onde dorme o Criador"
   Escopo: Capítulo 1 (9) + Interlúdio I (7) + Capítulo 2 (17) = 33 criaturas.
   ============================================================================ */
(function (global) {
  "use strict";
  const M = global.LIVRO_ALMA_MONSTROS;
  if (!M || typeof M.registerCampaignMonsters !== "function") return;

  const SRC = "Campanha: Onde dorme o Criador";
  const c = (o) => Object.assign({ source: SRC, isCampaign: true, speed: "9 m", languages: "Comum" }, o);

  M.registerCampaignMonsters([
    /* --- CAPÍTULO 1 — O DESPERTAR NA BALANÇA (9) --- */
    c({
      id: "odc_civil_marcado", name: "Civil Marcado", size: "Médio", type: "Humanoide", tag: "Qualquer Espécie", alignment: "Neutro",
      cr: "1/4", xp: 50, ac: 11, hp: 11, hpFormula: "2d8+2", initBonus: 0,
      attrs: { FOR: 12, DES: 11, CON: 12, INT: 10, SAB: 10, CAR: 10 },
      conditionImmunities: ["Amedrontado (enquanto marcado)", "Enfeitiçado (enquanto marcado)"],
      senses: "Percepção passiva 10", habitats: ["Urbano", "Masmorra"], chapter: "Cap. 1 — O Despertar na Balança",
      traits: [{ name: "Escudo Vivo", desc: "Posiciona-se entre o controlador e o grupo; libertado ao raspar a marca na nuca (Ação, Prestidigitação/Medicina CD 14), Dissipar Magia (CD 14) ou dano Radiante." }],
      actions: [{ name: "Ferramenta Improvisada", atkBonus: 3, reach: "1,5 m", dmg: "3 (1d4+1)", dmgType: "perfurante ou contundente", desc: "Corpo a Corpo: +3 para acertar, 1,5 m. Acerto: 3 (1d4+1) perfurante ou contundente." }]
    }),
    c({
      id: "odc_guarda_marcado", name: "Guarda Marcado", size: "Médio", type: "Humanoide", alignment: "Neutro",
      cr: "1", xp: 200, ac: 16, acNote: "Cota de Malha", hp: 27, hpFormula: "5d8+5", initBonus: 1,
      attrs: { FOR: 14, DES: 12, CON: 12, INT: 10, SAB: 11, CAR: 10 },
      conditionImmunities: ["Amedrontado (marcado)", "Enfeitiçado (marcado)"],
      senses: "Percepção passiva 10", habitats: ["Urbano", "Masmorra"], chapter: "Cap. 1 — O Despertar na Balança",
      traits: [{ name: "Marca na Nuca", desc: "Libertado com CD 14, Dissipar Magia ou dano Radiante; sai de combate em pânico ao ser libertado." }],
      actions: [{ name: "Espada Longa / Lança", atkBonus: 4, reach: "1,5 m", dmg: "6 (1d8+2)", dmgType: "cortante ou perfurante", desc: "Corpo a Corpo: +4 para acertar, 1,5 m. Acerto: 6 (1d8+2) cortante ou perfurante." }]
    }),
    c({
      id: "odc_borrao_rastejante", name: "Borrão Rastejante", size: "Pequeno", type: "Limo", tag: "Construto de Tinta", alignment: "Sem Alinhamento",
      cr: "1", xp: 200, ac: 12, hp: 32, hpFormula: "5d8+10", speed: "9 m, Escalada 9 m", initBonus: 2,
      attrs: { FOR: 14, DES: 14, CON: 14, INT: 3, SAB: 8, CAR: 3 },
      resistances: ["Cortante", "Necrótico", "Perfurante"], conditionImmunities: ["Amedrontado", "Cego", "Enfeitiçado", "Caído"],
      senses: "Percepção às Cegas 18 m", languages: "—", habitats: ["Urbano", "Masmorra", "Subterrâneo"], chapter: "Cap. 1 — O Despertar na Balança",
      traits: [
        { name: "Escalar Aranhas", desc: "Escala superfícies verticais e tetos sem testes." },
        { name: "Estouro de Tinta", desc: "A 0 PV, raio 1,5 m, TR DES CD 12 ou 3 (1d6) necrótico e Cego até o fim do próximo turno." }
      ],
      actions: [{ name: "Chicote Viscoso", atkBonus: 4, reach: "3 m", dmg: "6 (1d8+2)", dmgType: "necrótico", desc: "Corpo a Corpo: +4, 3 m. Acerto: 6 (1d8+2) necrótico e puxa alvo Médio ou menor 1,5 m." }],
      extraction: { skill: "Arcanismo", dc: 12, minutes: 10, drops: [{ id: "odc_mat_resina_nanquim", name: "Resina de Nanquim", qty: 1, weightKg: 0.25, valuePo: 25, desc: "Detonação (bombas de fumaça/cegueira) ou Alquimia (+1d4 necrótico em 5 munições ou 1 arma por 10 min)." }] }
    }),
    c({
      id: "odc_agente_sem_nome", name: "Agente dos Sem-Nome", size: "Médio", type: "Humanoide", alignment: "Neutro e Mau",
      cr: "2", xp: 450, ac: 15, acNote: "Couro Batido", hp: 45, hpFormula: "7d8+14", initBonus: 5,
      attrs: { FOR: 10, DES: 16, CON: 14, INT: 12, SAB: 12, CAR: 11 },
      skills: { Enganação: 4, Furtividade: 7, Percepção: 3 }, senses: "Percepção passiva 13", habitats: ["Urbano", "Masmorra"], chapter: "Cap. 1 — O Despertar na Balança",
      traits: [
        { name: "Ação Ardilosa", desc: "Bônus: Disparada, Desengajar ou Esconder." },
        { name: "Golpe Furtivo (1/Turno)", desc: "+7 (2d6) com Vantagem ou aliado a 1,5 m." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Adagas ou 2 Besta Leve." },
        { name: "Adaga", atkBonus: 5, reach: "1,5 m", dmg: "5 (1d4+3)", dmgType: "perfurante", desc: "+5, 5 (1d4+3) perfurante." },
        { name: "Besta Leve", atkBonus: 5, reach: "24/96 m", dmg: "7 (1d8+3)", dmgType: "perfurante", desc: "+5, 24/96 m, 7 (1d8+3) perfurante." },
        { name: "Bomba de Nanquim (1/Combate)", desc: "Alcance 9 m, raio 3 m, TR CON CD 13 ou Cego até o fim do próximo turno." }
      ]
    }),
    c({
      id: "odc_caligrafo_sem_nome", name: "Calígrafo dos Sem-Nome", size: "Médio", type: "Humanoide", tag: "Conjurador", alignment: "Neutro e Mau",
      cr: "3", xp: 700, ac: 14, acNote: "17 c/ Armadura Arcana", hp: 52, hpFormula: "8d8+16", initBonus: 4,
      attrs: { FOR: 9, DES: 14, CON: 14, INT: 17, SAB: 12, CAR: 13 }, saves: { INT: 5, SAB: 3 }, resistances: ["Necrótico"],
      senses: "Percepção passiva 11", languages: "Comum, Escrita Nyrmniana", habitats: ["Urbano", "Masmorra"], chapter: "Cap. 1 — O Despertar na Balança",
      actions: [
        { name: "Raio de Tinta", atkBonus: 5, reach: "24 m", dmg: "12 (2d8+3)", dmgType: "necrótico", desc: "+5, 24 m, 12 (2d8+3) necrótico." },
        { name: "Glifo de Travamento (Recarga 5–6)", desc: "Quadrado 3 m em 18 m, TR DES CD 13 ou 7 (2d6) necrótico e Impedido 1 turno." }
      ],
      spellcasting: { attr: "INT", dc: 13, atk: 5, atWill: ["Mãos Mágicas", "Toque Arrepiante"], perDay: { "2": ["Armadura Arcana", "Despedaçar", "Passo Nebuloso"] } },
      bonusActions: [{ name: "Ordem Sussurrada", desc: "1 marionete ou Borrão em 18 m move metade do deslocamento e faz 1 ataque por Reação." }]
    }),
    c({
      id: "odc_veterano_marcado", name: "Veterano Marcado", size: "Médio", type: "Humanoide", alignment: "Neutro",
      cr: "3", xp: 700, ac: 17, acNote: "Meia-Armadura", hp: 58, hpFormula: "9d8+18", initBonus: 2,
      attrs: { FOR: 16, DES: 14, CON: 14, INT: 10, SAB: 12, CAR: 10 }, conditionImmunities: ["Amedrontado (marcado)", "Enfeitiçado (marcado)"],
      senses: "Percepção passiva 11", habitats: ["Urbano", "Masmorra"], chapter: "Cap. 1 — O Despertar na Balança",
      traits: [{ name: "Marca Reforçada", desc: "CD 15 para raspar a nuca ou Dissipar Magia / dano Radiante." }],
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Espada Longa ou 2 Pistola." },
        { name: "Espada Longa", atkBonus: 5, reach: "1,5 m", dmg: "7 (1d8+3)", dmgType: "cortante", desc: "+5, 1d8+3 cortante." },
        { name: "Pistola", atkBonus: 4, reach: "9/27 m", dmg: "7 (1d10+2)", dmgType: "perfurante", desc: "+4, 1d10+2 perfurante." }
      ]
    }),
    c({
      id: "odc_escriba_vesper", name: "Escriba Vesper, Capataz dos Sem-Nome", size: "Médio", type: "Humanoide", alignment: "Leal e Mau",
      cr: "4", xp: 1100, ac: 16, acNote: "Couro Batido Reforçado", hp: 91, hpFormula: "14d8+28 (78 PV p/ 4–5 PJs)", initBonus: 5,
      attrs: { FOR: 11, DES: 17, CON: 14, INT: 14, SAB: 12, CAR: 15 }, saves: { DES: 5, INT: 4 }, resistances: ["Necrótico"],
      senses: "Percepção passiva 11", languages: "Comum, Escrita Nyrmniana", habitats: ["Urbano", "Masmorra"], chapter: "Cap. 1 — O Despertar na Balança",
      traits: [{ name: "Olhar de Palco", desc: "Sem Desvantagem com pistola a 1,5 m de alvo Cego, Amedrontado ou Enfeitiçado." }],
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Florete de Tinta ou 2 Pistola Steampunk." },
        { name: "Florete de Tinta", atkBonus: 5, reach: "1,5 m", dmg: "7 (1d8+3) perf. + 3 (1d6) necr.", dmgType: "perfurante/necrótico", desc: "+5, 7 (1d8+3) perfurante + 3 (1d6) necrótico." },
        { name: "Pistola Steampunk", atkBonus: 5, reach: "9/27 m", dmg: "8 (1d10+3)", dmgType: "perfurante", desc: "+5, 9/27 m, 8 (1d10+3) perfurante." },
        { name: "Bomba de Nanquim (2/Dia)", desc: "Raio 3 m em 9 m, TR CON CD 13 ou 7 (2d6) necrótico e Cego 1 turno." }
      ],
      bonusActions: [{ name: "Comando Menor (Recarga 5–6)", desc: "Até 2 marionetes/Borrões em 18 m movem metade e atacam por Reação." }],
      reactions: [{ name: "Véu de Fumaça (2/Dia)", desc: "Reduz dano recebido em 1d10+3 e desliza 3 m sem AdO." }]
    }),
    c({
      id: "odc_automato_nanquim", name: "Autômato de Nanquim", size: "Médio", type: "Construto", tag: "Magitec Corrompido", alignment: "Sem Alinhamento",
      cr: "4", xp: 1100, ac: 16, hp: 85, hpFormula: "10d8+40", initBonus: 0,
      attrs: { FOR: 18, DES: 10, CON: 18, INT: 3, SAB: 10, CAR: 3 },
      resistances: ["Necrótico", "Contundente e Perfurante não-mágicos"], immunities: ["Psíquico", "Veneno"],
      conditionImmunities: ["Amedrontado", "Enfeitiçado", "Envenenado", "Exaustão", "Paralisado"],
      senses: "Visão no Escuro 18 m", languages: "—", habitats: ["Urbano", "Masmorra"], chapter: "Cap. 1 — O Despertar na Balança",
      traits: [{ name: "Vazamento Instável", desc: "Ao ficar Sangrando ou a 0 PV, raio 1,5 m, TR DES CD 13 ou 2d6 necrótico e Cego 1 turno." }],
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Punho de Engrenagem." },
        { name: "Punho de Engrenagem", atkBonus: 6, reach: "1,5 m", dmg: "9 (1d10+4) cont. + 3 (1d6) necr.", dmgType: "contundente/necrótico", desc: "+6, 9 (1d10+4) contundente + 3 (1d6) necrótico; TR FOR CD 14 ou empurrado 1,5 m." },
        { name: "Jato de Tinta Pressurizado (Recarga 5–6)", desc: "Cone 4,5 m, TR CON CD 14 ou 13 (3d8) necrótico e Cego 1 turno; metade sem cegueira." }
      ],
      extraction: {
        skill: "Arcanismo", altSkill: "Artífice", dc: 13, minutes: 10,
        drops: [
          { id: "odc_mat_nucleo_magitec_danificado", name: "Núcleo Magitec Danificado", qty: 1, weightKg: 4, valuePo: 60, desc: "Melhoria Grau 1 / Detonação." },
          { id: "odc_mat_resina_nanquim", name: "Resina de Nanquim", qty: 1, weightKg: 0.25, valuePo: 25, desc: "Detonação ou Alquimia." }
        ]
      }
    }),
    c({
      id: "odc_lilian_escriba_marionetes", name: "CHEFE: Lílian, a Escriba das Marionetes", size: "Pequeno", type: "Humanoide", tag: "Criança / Encarnação Nyrmniana — Verbo Escrever", alignment: "Caótico e Mau",
      cr: "8", xp: 3900, ac: 16, acNote: "Armadura de Tinta", hp: 156, hpFormula: "24d6+72 (117 PV p/ 4–5 PJs)", initBonus: 6,
      attrs: { FOR: 8, DES: 16, CON: 16, INT: 14, SAB: 13, CAR: 18 }, saves: { CON: 6, SAB: 4, CAR: 7 },
      resistances: ["Necrótico", "Psíquico"], conditionImmunities: ["Amedrontado", "Enfeitiçado"],
      senses: "Percepção passiva 11", languages: "Comum, Escrita Nyrmniana", habitats: ["Urbano", "Masmorra"], chapter: "Cap. 1 — O Despertar na Balança",
      isBoss: true, isLegendary: true,
      traits: [
        { name: "Aparência Inocente", desc: "Desvantagem em Intuição antes de manifestar tinta." },
        { name: "Fios de Tinta", desc: "Mantém até 8 civis ou 3 combatentes marcados em 36 m; libertação CD 14/15, Dissipar ou Radiante." },
        { name: "Resistência Lendária (3/Dia)", desc: "Se falhar em um TR, pode escolher passar." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Chicote de Tinta ou Lança de Caligrafia; pode substituir 1 por Selo de Ordem ou magia." },
        { name: "Chicote de Tinta", atkBonus: 7, reach: "4,5 m", dmg: "14 (3d6+4)", dmgType: "necrótico", desc: "+7, 4,5 m, 14 (3d6+4) necrótico, TR FOR CD 15 ou puxa 3 m." },
        { name: "Lança de Caligrafia", atkBonus: 7, reach: "24 m", dmg: "13 (2d8+4)", dmgType: "psíquico", desc: "+7, 24 m, 13 (2d8+4) psíquico + Desvantagem no próximo ataque." },
        { name: "Selo de Ordem (Recarga 5–6)", desc: "Até 3 alvos em 18 m, TR SAB CD 15 (CD 14 Nv. 3–4) ou Enfeitiçado cumprindo comando de 1 palavra." }
      ],
      spellcasting: { attr: "CAR", dc: 15, atk: 7, atWill: ["Ilusão Menor", "Mãos Mágicas", "Zombaria Perversa"], perDay: { "2": ["Cegueira/Surdez", "Névoa Obscurecente", "Passo Nebuloso"], "1": ["Medo", "Contramágica 2024"] } },
      bonusActions: [
        { name: "Puxar os Fios", desc: "Até 3 marionetes movem metade e atacam por Reação." },
        { name: "Riso Cortante (Recarga 5–6)", desc: "Até 2 alvos em 9 m, TR SAB CD 15 ou 2d6 psíquico e sem Reações." }
      ],
      reactions: [{ name: "Escudo de Marionete", desc: "Puxa marionete em 9 m para absorver dano de ataque/área (ignorado por dano psíquico)." }],
      legendary: {
        count: 3, desc: "3 ações lendárias/rodada.",
        actions: [
          { name: "Deslizar nas Sombras", cost: 1, desc: "Move metade sem AdO." },
          { name: "Gesto da Pena", cost: 1, desc: "1 Lança de Caligrafia ou Puxar os Fios em 1 marionete." },
          { name: "Tinta Viva", cost: 2, desc: "Quadrado 4,5 m, TR FOR CD 15 ou Impedido." }
        ]
      },
      extraction: {
        skill: "Arcanismo", altSkill: "Investigação", dc: 13, minutes: 10,
        drops: [
          { id: "odc_mat_essencia_tinta_primordial", name: "Essência de Tinta Primordial", qty: 3, weightKg: 0.25, valuePo: 80, desc: "Reagente raro de Alquimia/Artífice Grau 1–2." },
          { id: "odc_orb_essencia_magica", name: "Orbe de Essência Mágica", qty: 1, isOrb: true, orbTier: "padrao", orbCategory: "arcano", desc: "Catalisador central do Livro da Alma." }
        ],
        loot: [{ id: "odc_magic_tinteiro_nanquim_nyrmniano", name: "Tinteiro de Nanquim Nyrmniano", qty: 1, magicItemId: "odc_magic_tinteiro_nanquim_nyrmniano", desc: "Relíquia evolutiva Grau 1–2." }]
      }
    }),

    /* --- INTERLÚDIO I — CONTRATOS DA BALANÇA (7) --- */
    c({
      id: "odc_borrao_venenoso", name: "Borrão Venenoso", size: "Pequeno", type: "Limo", tag: "Variante Tóxica do Borrão Rastejante", alignment: "Sem Alinhamento",
      cr: "2", xp: 450, ac: 12, hp: 45, hpFormula: "7d8+14", speed: "9 m, Escalada 9 m", initBonus: 2,
      attrs: { FOR: 14, DES: 14, CON: 14, INT: 3, SAB: 8, CAR: 3 }, resistances: ["Cortante", "Necrótico", "Perfurante"], immunities: ["Veneno"],
      conditionImmunities: ["Amedrontado", "Cego", "Enfeitiçado", "Envenenado", "Caído"], senses: "Percepção às Cegas 18 m", languages: "—",
      habitats: ["Urbano", "Masmorra", "Pântano"], chapter: "Interlúdio I — Contratos da Balança",
      actions: [{ name: "Chicote Tóxico", atkBonus: 5, reach: "3 m", dmg: "9 (2d6+2)", dmgType: "veneno", desc: "+5 para acertar, 2d6+2 veneno." }],
      extraction: { skill: "Arcanismo", altSkill: "Natureza", dc: 12, minutes: 10, drops: [{ id: "odc_mat_resina_nanquim", name: "Resina de Nanquim", qty: 1, weightKg: 0.25, valuePo: 25, desc: "Reagente de Detonação/Alquimia." }] }
    }),
    c({
      id: "odc_atirador_steampunk", name: "Atirador Steampunk", size: "Médio", type: "Humanoide", tag: "Desertor de Buldenford", alignment: "Neutro e Mau",
      cr: "3", xp: 700, ac: 15, hp: 58, hpFormula: "9d8+18", initBonus: 3,
      attrs: { FOR: 12, DES: 16, CON: 14, INT: 12, SAB: 12, CAR: 10 }, senses: "Percepção passiva 11", habitats: ["Urbano", "Colina"], chapter: "Interlúdio I — Contratos da Balança",
      actions: [
        { name: "Ataques Múltiplos", desc: "2 disparos." },
        { name: "Disparo Steampunk", atkBonus: 5, reach: "24/72 m", dmg: "8 (1d10+3)", dmgType: "perfurante", desc: "+5 para acertar, 1d10+3 perfurante." }
      ]
    }),
    c({
      id: "odc_guardiao_eter", name: "Guardião de Éter", size: "Médio", type: "Construto", tag: "Littlewing", alignment: "Sem Alinhamento",
      cr: "3", xp: 700, ac: 16, hp: 65, hpFormula: "10d8+20", initBonus: 1,
      attrs: { FOR: 16, DES: 12, CON: 14, INT: 6, SAB: 10, CAR: 5 }, immunities: ["Veneno", "Psíquico"], conditionImmunities: ["Amedrontado", "Enfeitiçado", "Envenenado", "Exaustão"],
      senses: "Visão no Escuro 18 m", languages: "—", habitats: ["Urbano", "Masmorra"], chapter: "Interlúdio I — Contratos da Balança",
      actions: [
        { name: "Ataques Múltiplos", desc: "2 golpes de energia." },
        { name: "Golpe de Energia", atkBonus: 6, reach: "1,5 m", dmg: "8 (1d8+4)", dmgType: "energia", desc: "+6 para acertar, 1d8+4 energia." }
      ]
    }),
    c({
      id: "odc_sargento_desertor_buldenford", name: "Sargento Desertor de Buldenford", size: "Médio", type: "Humanoide", alignment: "Neutro e Mau",
      cr: "5", xp: 1800, ac: 17, acNote: "Meia-Armadura", hp: 97, hpFormula: "13d8+39", initBonus: 5,
      attrs: { FOR: 16, DES: 16, CON: 16, INT: 12, SAB: 12, CAR: 12 }, saves: { FOR: 6, DES: 5, CON: 6 }, senses: "Percepção passiva 11", habitats: ["Urbano", "Colina"], chapter: "Interlúdio I — Contratos da Balança",
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Sabre ou 2 Rifle Steampunk." },
        { name: "Sabre", atkBonus: 6, reach: "1,5 m", dmg: "7 (1d8+3)", dmgType: "cortante", desc: "+6, 1d8+3 cortante." },
        { name: "Rifle Steampunk", atkBonus: 6, reach: "24/72 m", dmg: "12 (2d8+3)", dmgType: "perfurante", desc: "+6, 24/72 m, 2d8+3 perfurante." },
        { name: "Granada de Fumaça (Recarga 5–6)", desc: "Esfera 4,5 m em 12 m, TR CON CD 14 ou 3d6 fogo e Cego 1 turno." }
      ]
    }),
    c({
      id: "odc_arcanista_renegado", name: "Arcanista Renegado", size: "Médio", type: "Humanoide", alignment: "Neutro e Mau",
      cr: "5", xp: 1800, ac: 13, acNote: "16 c/ Armadura Arcana", hp: 78, hpFormula: "12d8+24", initBonus: 3,
      attrs: { FOR: 10, DES: 14, CON: 14, INT: 18, SAB: 12, CAR: 12 }, senses: "Percepção passiva 11", habitats: ["Urbano", "Masmorra"], chapter: "Interlúdio I — Contratos da Balança",
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Raio de Éter." },
        { name: "Raio de Éter", atkBonus: 7, reach: "24 m", dmg: "15 (2d10+4)", dmgType: "energia", desc: "+7, 24 m, 2d10+4 energia." }
      ],
      spellcasting: { attr: "INT", dc: 15, atk: 7, perDay: { "2": ["Passo Nebuloso", "Relâmpago (8d6)", "Escudo Arcano"], "1": ["Contramágica"] } }
    }),
    c({
      id: "odc_alquimista_toxinas", name: "Alquimista de Toxinas", size: "Médio", type: "Humanoide", alignment: "Neutro e Mau",
      cr: "5", xp: 1800, ac: 15, hp: 85, hpFormula: "11d8+33", initBonus: 4,
      attrs: { FOR: 10, DES: 16, CON: 16, INT: 16, SAB: 12, CAR: 10 }, immunities: ["Veneno"], conditionImmunities: ["Envenenado"],
      senses: "Percepção passiva 11", habitats: ["Urbano", "Masmorra", "Pântano"], chapter: "Interlúdio I — Contratos da Balança",
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Frascos Ácidos." },
        { name: "Frasco Ácido", atkBonus: 6, reach: "12 m", dmg: "10 (2d6+3) ácido + 3 (1d6) veneno", dmgType: "ácido/veneno", desc: "+6, 12 m, 2d6+3 ácido + 1d6 veneno." },
        { name: "Nuvem de Nanquim Tóxico (Recarga 5–6)", desc: "Raio 4,5 m, TR CON CD 15 ou 5d6 veneno e Envenenado 1 min." }
      ]
    }),
    c({
      id: "odc_dragao_cinzento_jovem_instavel", name: "Dragão Cinzento Jovem Instável", size: "Grande", type: "Dragão", alignment: "Caótico e Neutro",
      cr: "8", xp: 3900, ac: 17, hp: 142, hpFormula: "15d10+60", speed: "12 m, Voo 18 m", initBonus: 4,
      attrs: { FOR: 20, DES: 14, CON: 18, INT: 12, SAB: 12, CAR: 14 }, immunities: ["Ácido", "Necrótico"],
      senses: "Percepção às Cegas 9 m, Visão no Escuro 36 m", languages: "Comum, Dracônico", habitats: ["Montanha", "Colina"], chapter: "Interlúdio I — Contratos da Balança",
      actions: [
        { name: "Ataques Múltiplos", desc: "1 Mordida + 2 Garras." },
        { name: "Mordida", atkBonus: 8, reach: "3 m", dmg: "16 (2d10+5) perf. + 3 (1d6) necr.", dmgType: "perfurante/necrótico", desc: "+8, 3 m, 2d10+5 perfurante + 1d6 necrótico." },
        { name: "Garras", atkBonus: 8, reach: "1,5 m", dmg: "12 (2d6+5)", dmgType: "cortante", desc: "+8, 1,5 m, 2d6+5 cortante." },
        { name: "Sopro de Cinza Ácida (Recarga 5–6)", desc: "Cone 9 m, TR DES CD 15 ou 45 (10d8) ácido/necrótico, metade em sucesso." }
      ],
      extraction: { skill: "Natureza", altSkill: "Arcanismo", dc: 13, minutes: 10, drops: [{ id: "odc_mat_escamas_draconicas_cinzentas", name: "Escamas Dracônicas Cinzentas", qty: 3, weightKg: 4, valuePo: 150, desc: "Melhorias de armadura/arma Grau 2." }] }
    }),

    /* --- CAPÍTULO 2 — SANGUE E CINZAS (17) --- */
    c({
      id: "odc_mastim_sangue_menor", name: "Mastim de Sangue Menor", size: "Médio", type: "Monstruosidade", alignment: "Sem Alinhamento",
      cr: "2", xp: 450, ac: 13, hp: 39, hpFormula: "6d8+12", speed: "12 m", initBonus: 3,
      attrs: { FOR: 16, DES: 14, CON: 14, INT: 4, SAB: 12, CAR: 6 }, resistances: ["Necrótico"], senses: "Visão no Escuro 18 m", languages: "—",
      habitats: ["Urbano", "Masmorra", "Floresta"], chapter: "Cap. 2 — Sangue e Cinzas",
      traits: [
        { name: "Táticas de Matilha", desc: "Vantagem em ataques se aliado não incapacitado estiver a 1,5 m do alvo." },
        { name: "Estouro Coagulado", desc: "Ao morrer, cria 1,5 m de terreno difícil por 1 rodada." }
      ],
      actions: [{ name: "Mordida Rubra", atkBonus: 5, reach: "1,5 m", dmg: "10 (2d6+3) perf. + 3 (1d6) necr.", dmgType: "perfurante/necrótico", desc: "+5, 1,5 m, 10 (2d6+3) perfurante + 3 (1d6) necrótico; TR FOR CD 12 ou Caído." }],
      extraction: { skill: "Natureza", altSkill: "Medicina", dc: 12, minutes: 10, drops: [{ id: "odc_mat_icor_coagulado", name: "Icor Coagulado", qty: 1, weightKg: 0.25, valuePo: 75, desc: "75 PO ou +1d4 necrótico em munições." }] }
    }),
    c({
      id: "odc_mastim_hemomantico", name: "Mastim Hemomântico", size: "Médio", type: "Monstruosidade", tag: "Construto de Sangue", alignment: "Sem Alinhamento",
      cr: "3", xp: 700, ac: 14, hp: 68, hpFormula: "8d8+32", speed: "12 m", initBonus: 3,
      attrs: { FOR: 16, DES: 14, CON: 18, INT: 5, SAB: 12, CAR: 6 }, resistances: ["Necrótico", "Contundente e Perfurante não-mágicos"],
      conditionImmunities: ["Amedrontado", "Enfeitiçado", "Envenenado"], senses: "Visão no Escuro 18 m", languages: "—",
      habitats: ["Urbano", "Masmorra"], chapter: "Cap. 2 — Sangue e Cinzas",
      traits: [
        { name: "Faro de Feridas", desc: "Rastreia feridos em 36 m; Vantagem contra Sangrando." },
        { name: "Salto Predatório", desc: "Mover 6 m + Presas Rubras = +2d6 perfurante e TR FOR CD 13 ou Caído." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Presas Rubras." },
        { name: "Presas Rubras", atkBonus: 5, reach: "1,5 m", dmg: "7 (1d8+3) perf. + 3 (1d6) necr.", dmgType: "perfurante/necrótico", desc: "+5, 1,5 m, 7 (1d8+3) perfurante + 3 (1d6) necrótico." }
      ],
      reactions: [{ name: "Avanço de Sangue", desc: "Move metade sem AdO quando uma criatura em 9 m cai a 0 PV ou sofre crítico." }],
      extraction: { skill: "Natureza", altSkill: "Medicina", dc: 12, minutes: 10, drops: [{ id: "odc_mat_icor_coagulado", name: "Icor Coagulado", qty: 1, weightKg: 0.25, valuePo: 75, desc: "75 PO ou +1d4 necrótico em munições." }] }
    }),
    c({
      id: "odc_abordador_rasura", name: "Abordador da Rasura", size: "Médio", type: "Humanoide", alignment: "Neutro e Mau",
      cr: "3", xp: 700, ac: 15, hp: 58, hpFormula: "9d8+18", initBonus: 5,
      attrs: { FOR: 14, DES: 16, CON: 14, INT: 10, SAB: 12, CAR: 10 }, senses: "Percepção passiva 11", habitats: ["Costa", "Aquático"], chapter: "Cap. 2 — Sangue e Cinzas",
      traits: [{ name: "Passo Marinheiro", desc: "Ignora terreno difícil em navios/cais." }],
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Cimitarra de Tinta ou 1 Gancho de Abordagem." },
        { name: "Cimitarra de Tinta", atkBonus: 5, reach: "1,5 m", dmg: "6 (1d6+3) cort. + 2 (1d4) necr.", dmgType: "cortante/necrótico", desc: "+5, 1d6+3 cortante + 1d4 necrótico." },
        { name: "Gancho de Abordagem", atkBonus: 5, reach: "9 m", dmg: "7 (1d8+3)", dmgType: "perfurante", desc: "+5, 9 m, 1d8+3 perfurante, TR FOR CD 13 ou puxado 3 m." }
      ]
    }),
    c({
      id: "odc_escriba_campo", name: "Escriba de Campo", size: "Médio", type: "Humanoide", tag: "Sabotador", alignment: "Neutro e Mau",
      cr: "4", xp: 1100, ac: 15, hp: 65, hpFormula: "10d8+20", initBonus: 5,
      attrs: { FOR: 10, DES: 16, CON: 14, INT: 16, SAB: 12, CAR: 12 }, saves: { DES: 5, INT: 5 }, resistances: ["Necrótico", "Psíquico"],
      senses: "Percepção passiva 11", languages: "Comum, Escrita Nyrmniana", habitats: ["Urbano", "Masmorra"], chapter: "Cap. 2 — Sangue e Cinzas",
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Agulha de Nanquim." },
        { name: "Agulha de Nanquim", atkBonus: 5, reach: "24 m", dmg: "10 (2d6+3) necr. + 3 (1d6) perf.", dmgType: "necrótico/perfurante", desc: "+5, 24 m, 10 (2d6+3) necrótico + 3 (1d6) perfurante." },
        { name: "Selo de Contenção (Recarga 5–6)", desc: "Raio 3 m em 18 m, TR DES CD 13 ou 10 (3d6) necrótico e Impedido." }
      ],
      spellcasting: { attr: "INT", dc: 13, atk: 5, perDay: { "2": ["Escudo Arcano", "Passo Nebuloso", "Teia de tinta"] } },
      bonusActions: [{ name: "Borrão Tático", desc: "Ganha meia cobertura e usa Desengajar." }],
      extraction: { skill: "Arcanismo", dc: 13, minutes: 10, drops: [{ id: "odc_mat_resina_nanquim", name: "Resina de Nanquim", qty: 1, weightKg: 0.25, valuePo: 25, desc: "Reagente de Detonação ou Alquimia." }] }
    }),
    c({
      id: "odc_sentinela_marmore_corrompida", name: "Sentinela de Mármore Corrompida", size: "Grande", type: "Construto", alignment: "Sem Alinhamento",
      cr: "4", xp: 1100, ac: 16, hp: 76, hpFormula: "8d10+32", initBonus: 0,
      attrs: { FOR: 18, DES: 10, CON: 18, INT: 3, SAB: 10, CAR: 3 }, resistances: ["Necrótico", "Físico não-mágico"], immunities: ["Veneno", "Psíquico"],
      conditionImmunities: ["Amedrontado", "Enfeitiçado", "Exaustão"], senses: "Visão no Escuro 18 m", languages: "—",
      habitats: ["Urbano", "Masmorra"], chapter: "Cap. 2 — Sangue e Cinzas",
      traits: [{ name: "Explosão de Poeira", desc: "Ao morrer, cria nuvem de 3 m fortemente obscurecida por 1 rodada." }],
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Espada de Pedra." },
        { name: "Espada de Pedra", atkBonus: 6, reach: "1,5 m", dmg: "11 (2d6+4) cort. + 3 (1d6) necr.", dmgType: "cortante/necrótico", desc: "+6, 1,5 m, 11 (2d6+4) cortante + 3 (1d6) necrótico." }
      ],
      extraction: { skill: "Arcanismo", altSkill: "Artífice", dc: 14, minutes: 10, drops: [{ id: "odc_mat_fragmento_marmore_runico", name: "Fragmento de Mármore Rúnico", qty: 1, weightKg: 4, valuePo: 90, desc: "Artífice e melhorias Grau 2–3." }] }
    }),
    c({
      id: "odc_arauto_sangue", name: "Arauto de Sangue", size: "Médio", type: "Humanoide", tag: "Conjurador Hemomântico", alignment: "Leal e Mau",
      cr: "5", xp: 1800, ac: 15, hp: 82, hpFormula: "11d8+33", initBonus: 2,
      attrs: { FOR: 10, DES: 14, CON: 16, INT: 12, SAB: 14, CAR: 18 }, saves: { CON: 6, CAR: 7 }, resistances: ["Necrótico"],
      senses: "Percepção passiva 12", habitats: ["Urbano", "Masmorra"], chapter: "Cap. 2 — Sangue e Cinzas",
      traits: [{ name: "Tributo Rubro", desc: "Recupera 5 PV 1/rodada quando uma criatura em 9 m sofre dano necrótico." }],
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Seta Hemomântica." },
        { name: "Seta Hemomântica", atkBonus: 7, reach: "24 m", dmg: "13 (2d8+4)", dmgType: "necrótico", desc: "+7, 24 m, 13 (2d8+4) necrótico e bloqueia recuperação de PV até o próximo turno." },
        { name: "Erupção de Coágulo (Recarga 5–6)", desc: "Raio 3 m em 18 m, TR CON CD 15 ou 18 (4d8) necrótico e Envenenado." }
      ],
      spellcasting: { attr: "CAR", dc: 15, atk: 7, perDay: { "2": ["Cegueira/Surdez", "Passo Nebuloso", "Dissipar Magia"], "1": ["Contramágica 2024"] } },
      bonusActions: [{ name: "Estancar a Cura", desc: "Alvo ferido em 18 m faz TR CON CD 15 ou perde 1 Dado de Vida utilizável ou sofre 2d6 necrótico." }]
    }),
    c({
      id: "odc_rastejador_cinzas", name: "Rastejador das Cinzas", size: "Grande", type: "Aberração", tag: "Terras Devastadas", alignment: "Sem Alinhamento",
      cr: "5", xp: 1800, ac: 15, hp: 95, hpFormula: "10d10+40", speed: "12 m, Escalada 9 m", initBonus: 3,
      attrs: { FOR: 18, DES: 16, CON: 18, INT: 5, SAB: 12, CAR: 6 }, resistances: ["Fogo", "Necrótico"], conditionImmunities: ["Amedrontado", "Envenenado"],
      senses: "Visão no Escuro 18 m", languages: "—", habitats: ["Deserto", "Masmorra"], chapter: "Cap. 2 — Sangue e Cinzas",
      traits: [
        { name: "Pele de Cinza Sufocante", desc: "Criatura agarrada sofre 2d6 necrótico/turno e Desvantagem em Concentração." },
        { name: "Fome de Fé", desc: "Vantagem contra quem usou magia divina/cura." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Garra Calcificada + 1 Mordida de Brasa." },
        { name: "Garra Calcificada", atkBonus: 7, reach: "3 m", dmg: "11 (2d6+4)", dmgType: "cortante", desc: "+7, 3 m, 11 (2d6+4) cortante (2 acertos agarram, CD 15)." },
        { name: "Mordida de Brasa", atkBonus: 7, reach: "1,5 m", dmg: "13 (2d8+4) perf. + 7 (2d6) necr.", dmgType: "perfurante/necrótico", desc: "+7, 1,5 m, 13 (2d8+4) perfurante + 7 (2d6) necrótico." },
        { name: "Nuvem de Cinzas (Recarga 5–6)", desc: "Cone 6 m, TR CON CD 15 ou 18 (4d8) necrótico e Cego 1 turno." }
      ],
      extraction: { skill: "Medicina", altSkill: "Natureza", dc: 14, minutes: 10, drops: [{ id: "odc_mat_cinza_palida", name: "Cinza Pálida", qty: 1, weightKg: 0.25, valuePo: 80, desc: "Alquimia, antídotos e melhorias Grau 2–3." }] }
    }),
    c({
      id: "odc_inquisidor_rasurado", name: "Inquisidor Rasurado", size: "Médio", type: "Humanoide", tag: "Paladino Caído", alignment: "Leal e Mau",
      cr: "5", xp: 1800, ac: 18, hp: 91, hpFormula: "12d8+36", initBonus: 4,
      attrs: { FOR: 18, DES: 12, CON: 16, INT: 12, SAB: 14, CAR: 14 }, saves: { FOR: 7, SAB: 5 }, resistances: ["Necrótico"], conditionImmunities: ["Amedrontado", "Enfeitiçado"],
      senses: "Percepção passiva 12", habitats: ["Urbano", "Masmorra"], chapter: "Cap. 2 — Sangue e Cinzas",
      traits: [{ name: "Corrente da Confissão", desc: "Alvos da Maça não podem usar Desengajar até o próximo turno." }],
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Maça de Ferro Pesada." },
        { name: "Maça de Ferro Pesada", atkBonus: 7, reach: "1,5 m", dmg: "8 (1d8+4) cont. + 9 (2d8) necr.", dmgType: "contundente/necrótico", desc: "+7, 1,5 m, 8 (1d8+4) contundente + 9 (2d8) necrótico." },
        { name: "Chicote de Corrente (Recarga 5–6)", desc: "6 m, TR FOR CD 15 ou 13 (3d8) contundente, puxado 4,5 m e Caído." }
      ],
      reactions: [{ name: "Punição Herética", desc: "Realiza 1 ataque de Maça contra conjurador a 1,5 m." }]
    }),
    c({
      id: "odc_guarda_silencio_rasurado", name: "Guarda do Silêncio [Rasurado]", size: "Médio", type: "Humanoide", tag: "Sentinela de Memória Apagada", alignment: "Leal e Mau",
      cr: "5", xp: 1800, ac: 18, hp: 97, hpFormula: "13d8+39", initBonus: 2,
      attrs: { FOR: 18, DES: 14, CON: 16, INT: 10, SAB: 12, CAR: 10 }, saves: { FOR: 7, CON: 6 }, resistances: ["Necrótico", "Psíquico"], conditionImmunities: ["Amedrontado", "Enfeitiçado"],
      senses: "Percepção passiva 11", habitats: ["Urbano", "Masmorra"], chapter: "Cap. 2 — Sangue e Cinzas",
      traits: [{ name: "Aura de Mudez", desc: "Desvantagem em Concentração a 1,5 m." }],
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Alabarda de Prata Fria." },
        { name: "Alabarda de Prata Fria", atkBonus: 7, reach: "3 m", dmg: "9 (1d10+4) cort. + 7 (2d6) psíq.", dmgType: "cortante/psíquico", desc: "+7, 3 m, 9 (1d10+4) cortante + 7 (2d6) psíquico; TR SAB CD 14 ou Silenciado 1 turno." }
      ],
      reactions: [{ name: "Escudo Obediente", desc: "Impõe Desvantagem em ataque contra aliado adjacente." }],
      extraction: { skill: "Arcanismo", altSkill: "Artífice", dc: 14, minutes: 10, drops: [{ id: "odc_mat_po_rasura_branca", name: "Pó de Rasura Branca", qty: 1, weightKg: 0.25, valuePo: 100, desc: "Melhorias Grau 3, Poções de Invisibilidade Maior e Detonação." }] }
    }),
    c({
      id: "odc_capitao_hemomantico", name: "Capitão Hemomântico", size: "Médio", type: "Humanoide", tag: "Oficial dos Algozes", alignment: "Leal e Mau",
      cr: "6", xp: 2300, ac: 17, hp: 112, hpFormula: "15d8+45", initBonus: 5,
      attrs: { FOR: 18, DES: 14, CON: 16, INT: 12, SAB: 12, CAR: 14 }, saves: { FOR: 7, CON: 6 }, resistances: ["Necrótico"],
      senses: "Percepção passiva 11", habitats: ["Urbano", "Masmorra"], chapter: "Cap. 2 — Sangue e Cinzas",
      traits: [{ name: "Faro de Sangue", desc: "Vantagem corpo a corpo contra criaturas feridas." }],
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Alabarda Dentada ou 2 Pistola Pesada." },
        { name: "Alabarda Dentada", atkBonus: 7, reach: "3 m", dmg: "9 (1d10+4) cort. + 7 (2d6) necr.", dmgType: "cortante/necrótico", desc: "+7, 3 m, 9 (1d10+4) cortante + 7 (2d6) necrótico." },
        { name: "Pistola Pesada", atkBonus: 5, reach: "12/36 m", dmg: "9 (1d12+2)", dmgType: "perfurante", desc: "+5, 12/36 m, 9 (1d12+2) perfurante." },
        { name: "Grito de Cerco (1/Combate)", desc: "Até 4 aliados em 9 m ganham 10 PV Temp. e movem 3 m por Reação." }
      ],
      reactions: [{ name: "Contra-Ataque Disciplinado", desc: "1 golpe de Alabarda quando inimigo a 3 m erra ataque corpo a corpo." }]
    }),
    c({
      id: "odc_mestre_escriba", name: "Mestre-Escriba", size: "Médio", type: "Humanoide", tag: "Comandante Arcano", alignment: "Leal e Mau",
      cr: "6", xp: 2300, ac: 15, acNote: "18 c/ Armadura Arcana", hp: 97, hpFormula: "15d8+30", initBonus: 5,
      attrs: { FOR: 10, DES: 14, CON: 14, INT: 18, SAB: 14, CAR: 14 }, saves: { INT: 7, SAB: 5 }, resistances: ["Necrótico", "Psíquico"],
      senses: "Percepção passiva 12", languages: "Comum, Escrita Nyrmniana", habitats: ["Urbano", "Masmorra"], chapter: "Cap. 2 — Sangue e Cinzas",
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Estilete de Caligrafia." },
        { name: "Estilete de Caligrafia", atkBonus: 7, reach: "24 m", dmg: "15 (2d10+4)", dmgType: "necrótico/psíquico", desc: "+7, 24 m, 15 (2d10+4) necrótico/psíquico." },
        { name: "Parágrafo de Chumbo (Recarga 5–6)", desc: "Quadrado 6 m em 24 m, TR FOR CD 15 ou 22 (5d8) necrótico e Impedido." }
      ],
      spellcasting: { attr: "INT", dc: 15, atk: 7, perDay: { "2": ["Armadura Arcana", "Imobilizar Pessoa", "Passo Nebuloso"], "1": ["Contramágica", "Dissipar Magia", "Muralha de Tinta"] } },
      bonusActions: [{ name: "Revisão Tática", desc: "Aliado em 18 m ganha Vantagem no próximo ataque e move 3 m sem AdO." }],
      extraction: { skill: "Arcanismo", dc: 14, minutes: 10, drops: [{ id: "odc_mat_resina_nanquim_refinada", name: "Resina de Nanquim Refinada", qty: 2, weightKg: 0.25, valuePo: 60, desc: "Detonação ou Alquimia avançada." }] }
    }),
    c({
      id: "odc_arauto_cinzas", name: "Arauto das Cinzas", size: "Médio", type: "Humanoide", tag: "Clérigo Herético", alignment: "Leal e Mau",
      cr: "6", xp: 2300, ac: 16, hp: 97, hpFormula: "13d8+39", initBonus: 2,
      attrs: { FOR: 12, DES: 14, CON: 16, INT: 12, SAB: 18, CAR: 14 }, saves: { CON: 6, SAB: 7 }, resistances: ["Necrótico", "Radiante"],
      senses: "Percepção passiva 14", languages: "Comum, Celestial", habitats: ["Urbano", "Masmorra"], chapter: "Cap. 2 — Sangue e Cinzas",
      traits: [{ name: "Aura de Fé Seca", desc: "Inimigos a 3 m recuperam apenas metade dos PV por curas." }],
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Chama de Cinza." },
        { name: "Chama de Cinza", atkBonus: 7, reach: "24 m", dmg: "15 (2d10+4)", dmgType: "necrótico", desc: "+7, 24 m, 15 (2d10+4) necrótico + Desvantagem em Concentração." },
        { name: "Sopro de Sudário (Recarga 5–6)", desc: "Cone 6 m, TR CON CD 15 ou 22 (5d8) necrótico e Silenciado 1 turno." }
      ],
      spellcasting: { attr: "SAB", dc: 15, atk: 7, perDay: { "2": ["Dissipar Magia", "Imobilizar Pessoa", "Silêncio"], "1": ["Contramágica"] } },
      bonusActions: [{ name: "Absorver Prece", desc: "+12 PV Temp. se alguém em 18 m foi curado." }],
      extraction: { skill: "Religião", altSkill: "Medicina", dc: 14, minutes: 10, drops: [{ id: "odc_mat_po_incenso_negro", name: "Pó de Incenso Negro", qty: 1, weightKg: 0.25, valuePo: 90, desc: "Alquimia, antídotos e Poções de Restauração Maior." }] }
    }),
    c({
      id: "odc_agente_vazio_casa_valen", name: "Agente do Vazio [Casa Valen]", size: "Médio", type: "Humanoide", tag: "Assassino", alignment: "Leal e Mau",
      cr: "7", xp: 2900, ac: 17, hp: 110, hpFormula: "17d8+34", speed: "12 m", initBonus: 8,
      attrs: { FOR: 11, DES: 20, CON: 14, INT: 16, SAB: 14, CAR: 14 }, saves: { DES: 8, INT: 6 }, resistances: ["Necrótico", "Psíquico"],
      senses: "Percepção passiva 12", habitats: ["Urbano", "Masmorra"], chapter: "Cap. 2 — Sangue e Cinzas",
      traits: [
        { name: "Golpe Esquecido (1/Turno)", desc: "+14 (4d6) psíquico com Vantagem ou aliado a 1,5 m." },
        { name: "Passos sem Rastro", desc: "Ação Bônus: Disparada, Desengajar ou Esconder." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Adaga de Obsidiana ou 2 Besta de Mão Silenciosa." },
        { name: "Adaga de Obsidiana", atkBonus: 8, reach: "1,5 m", dmg: "7 (1d4+5) perf. + 7 (2d6) necr.", dmgType: "perfurante/necrótico", desc: "+8, 7 (1d4+5) perfurante + 7 (2d6) necrótico." },
        { name: "Besta de Mão Silenciosa", atkBonus: 8, reach: "9/36 m", dmg: "8 (1d6+5) perf. + 7 (2d6) psíq.", dmgType: "perfurante/psíquico", desc: "+8, 9/36 m, 8 (1d6+5) perfurante + 7 (2d6) psíquico." },
        { name: "Véu em Branco (1/Combate)", desc: "Invisível até atacar ou fim do próximo turno." }
      ],
      extraction: { skill: "Arcanismo", altSkill: "Investigação", dc: 15, minutes: 10, drops: [{ id: "odc_mat_frasco_eter_silente", name: "Frasco de Éter Silente", qty: 1, weightKg: 0.25, valuePo: 120, desc: "Melhorias Grau 3, Invisibilidade Maior, Venenos e Detonação." }] }
    }),
    c({
      id: "odc_servia_carmim", name: "CHEFE: Sérvia, a Carmim", size: "Médio", type: "Humanoide", tag: "Humana / 1ª dos Quatro Algozes do Selo", alignment: "Leal e Má",
      cr: "10", xp: 5900, ac: 18, hp: 204, hpFormula: "24d8+96 (165 PV p/ 4–5 PJs)", initBonus: 6,
      attrs: { FOR: 20, DES: 14, CON: 18, INT: 12, SAB: 14, CAR: 16 }, saves: { FOR: 9, CON: 8, SAB: 6 },
      resistances: ["Necrótico", "Físico não-mágico"], conditionImmunities: ["Amedrontado", "Enfeitiçado"],
      senses: "Percepção passiva 12", habitats: ["Urbano", "Masmorra"], chapter: "Cap. 2 — Sangue e Cinzas", isBoss: true, isLegendary: true,
      traits: [
        { name: "Determinação dos Lordes de Sangue", desc: "Sangrando = +1d6 necrótico nos golpes corpo a corpo." },
        { name: "Lâmina Infundida em Tinta", desc: "Ignora resistência cortante." },
        { name: "Resistência Lendária (3/Dia)", desc: "Se falhar em um TR, pode escolher passar." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "3 Montante da Rasura Carmim ou Lança de Coágulo." },
        { name: "Montante da Rasura Carmim", atkBonus: 9, reach: "1,5 m", dmg: "12 (2d6+5) cort. + 7 (2d6) necr.", dmgType: "cortante/necrótico", desc: "+9, 1,5 m, 12 (2d6+5) cortante + 7 (2d6) necrótico, TR CON CD 16 ou Hemorragia (1d8 necrótico + bloqueio de cura)." },
        { name: "Lança de Coágulo", atkBonus: 7, reach: "18 m", dmg: "16 (3d8+3)", dmgType: "necrótico", desc: "+7, 18 m, 16 (3d8+3) necrótico, TR FOR CD 16 ou puxa 3 m." },
        { name: "Onda Carmim (Recarga 5–6)", desc: "Cone 9 m ou linha 12×1,5 m, TR DES CD 16 ou 27 (6d8) necrótico e empurra/puxa 3 m." }
      ],
      bonusActions: [
        { name: "Passo de Sangue (Recarga 4–6)", desc: "Teleporte 9 m junto a ferido/poça de sangue + Vantagem no 1º ataque." },
        { name: "Sede de Vingança", desc: "+15 PV Temp. ao zerar inimigo ou acertar crítico." }
      ],
      reactions: [{ name: "Aparar e Rasgar", desc: "+4 CA contra golpe corpo a corpo; se errar, contra-ataca com a Montante." }],
      legendary: {
        count: 3, desc: "3 ações lendárias/rodada.",
        actions: [
          { name: "Avanço Implacável", cost: 1, desc: "Move metade do deslocamento." },
          { name: "Golpe Carmim", cost: 1, desc: "1 golpe com a Montante da Rasura Carmim." },
          { name: "Sentença de Sangue", cost: 2, desc: "Até 2 feridos em 12 m, TR CON CD 16 ou 3d8 necrótico e -3 m deslocamento." }
        ]
      },
      extraction: {
        skill: "Arcanismo", altSkill: "Medicina", dc: 14, minutes: 10,
        drops: [{ id: "odc_mat_essencia_carmim", name: "Essência Carmim", qty: 3, weightKg: 0.25, valuePo: 120, desc: "Reagente Grau 2 / Poções de Vitalidade." }],
        loot: [{ id: "odc_magic_montante_rasura_carmim", name: "Montante (ou Espada Longa) da Rasura Carmim", qty: 1, magicItemId: "odc_magic_montante_rasura_carmim", desc: "Relíquia evolutiva Grau 2." }]
      }
    }),
    c({
      id: "odc_serpente_abissal_rasurada", name: "CHEFE: Serpente Abissal Rasurada", size: "Imenso", type: "Monstruosidade", tag: "1ª Fera Rasurada", alignment: "Sem Alinhamento",
      cr: "10", xp: 5900, ac: 16, hp: 210, hpFormula: "16d12+106 (165 PV p/ 4–5 PJs)", speed: "6 m, Natação 18 m", initBonus: 5,
      attrs: { FOR: 22, DES: 13, CON: 20, INT: 5, SAB: 12, CAR: 8 }, saves: { FOR: 10, CON: 9, SAB: 5 },
      resistances: ["Frio", "Necrótico", "Contundente e Perfurante não-mágicos"], conditionImmunities: ["Amedrontado", "Enfeitiçado", "Caído"],
      senses: "Visão no Escuro 36 m", languages: "—", habitats: ["Aquático", "Costa"], chapter: "Cap. 2 — Sangue e Cinzas", isBoss: true, isLegendary: true,
      traits: [
        { name: "Anfíbia", desc: "Respira ar e água." },
        { name: "Margem Estendida", desc: "+3 m alcance; Cauda derruba em TR FOR CD 17." },
        { name: "Tinta Instável (Morte)", desc: "Raio 3 m, TR DES CD 16 ou 3d8 necrótico e Cego 1 turno." },
        { name: "Resistência Lendária (2/Dia)", desc: "Se falhar em um TR, pode escolher passar." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "1 Mordida Rasurada + 1 Varredura de Cauda ou Constrição de Tinta." },
        { name: "Mordida Rasurada", atkBonus: 10, reach: "6 m", dmg: "19 (2d12+6) perf. + 9 (2d8) necr.", dmgType: "perfurante/necrótico", desc: "+10, 6 m, 19 (2d12+6) perfurante + 9 (2d8) necrótico, Agarrado/Impedido CD 17." },
        { name: "Varredura de Cauda", atkBonus: 10, reach: "7,5 m", dmg: "17 (2d10+6)", dmgType: "contundente", desc: "+10, 7,5 m, 17 (2d10+6) contundente, empurra 3 m e Caído." },
        { name: "Jato de Maré Negra (Recarga 5–6)", desc: "Linha 18×3 m, TR CON CD 17 ou 31 (7d8) necrótico, Cego e empurrado 3 m." }
      ],
      reactions: [{ name: "Espasmo de Tinta", desc: "Ao sofrer 25+ de dano único, raio 3 m, TR DES CD 16 ou 2d8 necrótico e sem Reação." }],
      legendary: {
        count: 2, desc: "2 ações lendárias/rodada.",
        actions: [
          { name: "Mergulho e Reemergência", cost: 1, desc: "Move metade nadando sem AdO." },
          { name: "Golpe de Cauda", cost: 1, desc: "1 ataque de Varredura de Cauda." },
          { name: "Bater no Casco", cost: 2, desc: "TR FOR CD 16 ou Caído e desliza 1,5 m." }
        ]
      },
      extraction: {
        skill: "Arcanismo", altSkill: "Natureza", dc: 15, minutes: 10,
        drops: [
          { id: "odc_mat_tinta_abissal_concentrada", name: "Tinta Abissal Concentrada", qty: 2, weightKg: 0.5, valuePo: 150, desc: "Imbui arma Grau 2 com +1,5 m alcance ou +1d6 necrótico." },
          { id: "odc_mat_escama_tinta_viva", name: "Escama de Tinta Viva", qty: 2, weightKg: 4, valuePo: 150, desc: "Artífice/Armadura Grau 2." }
        ]
      }
    }),
    c({
      id: "odc_malachai_apostata", name: "CHEFE: Malachai, o Apóstata", size: "Médio", type: "Humanoide", tag: "Humano / 2º dos Quatro Algozes do Selo", alignment: "Leal e Mau",
      cr: "12", xp: 8400, ac: 18, hp: 225, hpFormula: "26d8+108 (195 PV p/ 4–5 PJs)", initBonus: 6,
      attrs: { FOR: 16, DES: 14, CON: 18, INT: 16, SAB: 20, CAR: 17 }, saves: { CON: 8, SAB: 9, CAR: 7 },
      resistances: ["Necrótico", "Radiante"], conditionImmunities: ["Amedrontado", "Enfeitiçado", "Silenciado"],
      senses: "Visão Verdadeira 18 m", languages: "Comum, Celestial, Escrita Nyrmniana", habitats: ["Urbano", "Masmorra"], chapter: "Cap. 2 — Sangue e Cinzas", isBoss: true, isLegendary: true,
      traits: [
        { name: "Anátema das Cinzas", desc: "4,5 m: Desvantagem em Concentração e metade da cura." },
        { name: "Resistência à Magia", desc: "Vantagem em TR contra magias." },
        { name: "Resistência Lendária (3/Dia)", desc: "Se falhar em um TR, pode escolher passar." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "3 Báculo da Rasura ou Brasa Profana." },
        { name: "Báculo da Rasura", atkBonus: 8, reach: "3 m", dmg: "11 (1d10+4) cont. + 13 (3d8) necr.", dmgType: "contundente/necrótico", desc: "+8, 3 m, 11 (1d10+4) contundente + 13 (3d8) necrótico, TR SAB CD 17 ou 1 nível Exaustão temporário." },
        { name: "Brasa Profana", atkBonus: 9, reach: "27 m", dmg: "19 (3d8+5)", dmgType: "necrótico/fogo", desc: "+9, 27 m, 19 (3d8+5) necrótico/fogo + bloqueio de cura." },
        { name: "Incenso do Apóstata (Recarga 5–6)", desc: "Cone 9 m ou esfera 4,5 m, TR CON CD 17 ou 36 (8d8) necrótico, Cego e Silenciado." }
      ],
      spellcasting: { attr: "SAB", dc: 17, atk: 9, perDay: { "2": ["Cegueira/Surdez", "Dissipar Magia", "Espíritos Guardiões (4º nv.)", "Passo Nebuloso"], "1": ["Contramágica", "Coluna de Chamas", "Palavra Divina"] } },
      bonusActions: [
        { name: "Passo de Cinzas", desc: "Teleporte 9 m." },
        { name: "Confissão Forçada (Recarga 4–6)", desc: "18 m, TR SAB CD 17 ou 2d10 psíquico e perde Reação/bônus de Concentração." }
      ],
      reactions: [{ name: "Voto Quebrado", desc: "Contra cura em 18 m: TR SAB CD 17 ou cura reduzida à metade e outra metade vira dano necrótico." }],
      legendary: {
        count: 3, desc: "3 ações lendárias/rodada.",
        actions: [
          { name: "Balançar o Turíbulo", cost: 1, desc: "1 Brasa Profana ou reposiciona cinzas." },
          { name: "Báculo Pesado", cost: 1, desc: "1 ataque de Báculo da Rasura." },
          { name: "Sino da Heresia", cost: 2, desc: "Até 2 alvos em 18 m, TR CON CD 17 ou 3d10 trovejante e perde Concentração." }
        ]
      },
      extraction: {
        skill: "Arcanismo", altSkill: "Religião", dc: 15, minutes: 10,
        drops: [{ id: "odc_mat_cinza_sacralizada", name: "Cinza Sacralizada", qty: 3, weightKg: 0.25, valuePo: 150, desc: "Alquimia, antídotos, melhorias Grau 2–3 e Poções de Restauração Maior." }],
        loot: [{ id: "odc_magic_turibulo_cinzas_silentes", name: "Turíbulo das Cinzas Silentes", qty: 1, magicItemId: "odc_magic_turibulo_cinzas_silentes", desc: "Relíquia evolutiva Grau 2–3." }]
      }
    }),
    c({
      id: "odc_cassian_valen_apagador", name: "CHEFE: Lord Cassian Valen, o Apagador", size: "Médio", type: "Humanoide", tag: "Encarnação Nyrmniana — Verbo Apagar", alignment: "Leal e Mau",
      cr: "13", xp: 10000, ac: 18, hp: 238, hpFormula: "28d8+112 (204 PV p/ 4–5 PJs)", initBonus: 9,
      attrs: { FOR: 12, DES: 20, CON: 18, INT: 18, SAB: 16, CAR: 20 }, saves: { DES: 10, INT: 9, SAB: 8, CAR: 10 },
      resistances: ["Necrótico", "Psíquico", "Físico não-mágico"], conditionImmunities: ["Amedrontado", "Enfeitiçado"],
      senses: "Visão Verdadeira 18 m", languages: "Comum, Escrita Nyrmniana", habitats: ["Urbano", "Masmorra"], chapter: "Cap. 2 — Sangue e Cinzas", isBoss: true, isLegendary: true,
      traits: [
        { name: "Presença Esquecível", desc: "Imune a Adivinhação; sem AdO sob invisibilidade/fumaça." },
        { name: "Resistência à Magia", desc: "Vantagem em TR contra magias." },
        { name: "Resistência Lendária (3/Dia)", desc: "Se falhar em um TR, pode escolher passar." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "3 Florete-Bengala de Obsidiana ou Lâmina do Vazio." },
        { name: "Florete-Bengala de Obsidiana", atkBonus: 10, reach: "1,5 m", dmg: "9 (1d8+5) perf. + 14 (4d6) necr./psíq.", dmgType: "perfurante/psíquico", desc: "+10, 1,5 m, 9 (1d8+5) perfurante + 14 (4d6) necrótico/psíquico + anula Reação." },
        { name: "Lâmina do Vazio", atkBonus: 10, reach: "24 m", dmg: "22 (4d8+4)", dmgType: "psíquico", desc: "+10, 24 m, 22 (4d8+4) psíquico, ignora cobertura." },
        { name: "Corte de Memória — Verbo Apagar (Recarga 5–6)", desc: "Até 3 alvos em 18 m, TR INT CD 17 ou 27 (6d8) psíquico + Amnésia Tática bloqueando última habilidade usada." }
      ],
      spellcasting: { attr: "CAR", dc: 17, atk: 10, perDay: { "2": ["Dissipar Magia", "Invisibilidade Maior", "Passo Nebuloso", "Silêncio"], "1": ["Contramágica", "Modificar Memória", "Teleporte"] } },
      bonusActions: [{ name: "Apagar Vestígio (Recarga 4–6)", desc: "Encerra 1 condição, fica Invisível e move 6 m sem AdO." }],
      reactions: [{ name: "Rasura Tática", desc: "Converte crítico em acerto normal com metade do dano; ou força TR INT CD 17 para apagar um ataque comum." }],
      legendary: {
        count: 3, desc: "3 ações lendárias/rodada.",
        actions: [
          { name: "Passo em Branco", cost: 1, desc: "Move metade sem AdO." },
          { name: "Estocada Cirúrgica", cost: 1, desc: "1 golpe de Florete-Bengala de Obsidiana." },
          { name: "Apagar Aliado", cost: 2, desc: "1 alvo em 18 m, TR INT CD 17 ou aliados esquecem sua presença até o fim do próximo turno." }
        ]
      },
      extraction: {
        skill: "Arcanismo", dc: 16, minutes: 10,
        drops: [{ id: "odc_mat_essencia_vazio_branco", name: "Essência do Vazio Branco", qty: 3, weightKg: 0.25, valuePo: 200, desc: "Melhorias Grau 3, Invisibilidade Maior, Venenos e Detonação." }],
        loot: [{ id: "odc_magic_florete_bengala_esquecimento", name: "Florete-Bengala do Esquecimento", qty: 1, magicItemId: "odc_magic_florete_bengala_esquecimento", desc: "Relíquia evolutiva Grau 3." }]
      }
    })
  ]);
})(window);
