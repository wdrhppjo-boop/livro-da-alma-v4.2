/* ============================================================================
   LIVRO DA ALMA v8.15.0 — CAMPANHA: ONDE DORME O CRIADOR (CRIATURAS 3/4)
   Arquivo: data/campanha/onde-dorme-criador-criaturas-3.js
   Fonte: "Campanha: Onde dorme o Criador"
   Escopo: Interlúdio III (10) + Capítulo 4 (11) = 21 criaturas.
   ============================================================================ */
(function (global) {
  "use strict";
  const M = global.LIVRO_ALMA_MONSTROS;
  if (!M || typeof M.registerCampaignMonsters !== "function") return;

  const SRC = "Campanha: Onde dorme o Criador";
  const c = (o) => Object.assign({ source: SRC, isCampaign: true, speed: "9 m", languages: "Comum" }, o);

  M.registerCampaignMonsters([
    /* --- INTERLÚDIO III — ECOS DA GUERRA OCULTA (10) --- */
    c({
      id: "odc_atirador_elite_rasurado", name: "Atirador de Elite Rasurado", size: "Médio", type: "Humanoide", tag: "Desertor Rasurado — Buldenford / Escribas", alignment: "Leal e Mau",
      cr: "8", xp: 3900, ac: 17, acNote: "Couro Reforçado de Mitril", hp: 130, hpFormula: "20d8+40", initBonus: 8,
      attrs: { FOR: 12, DES: 20, CON: 14, INT: 14, SAB: 14, CAR: 10 }, saves: { DES: 8, INT: 5 }, resistances: ["Necrótico"],
      senses: "Percepção passiva 12", habitats: ["Urbano", "Colina"], chapter: "Interlúdio III — Ecos da Guerra Oculta",
      traits: [{ name: "Mira de Rasura", desc: "Ignora meia e três-quartos de cobertura; +3d6 necrótico 1/turno contra alvo com Concentração ou sem cobertura." }],
      actions: [
        { name: "Ataques Múltiplos", desc: "2 disparos de Fuzil Steampunk de Tinta." },
        { name: "Fuzil Steampunk de Tinta", atkBonus: 8, reach: "36/144 m", dmg: "14 (2d8+5) perf. + 10 (3d6) necr.", dmgType: "perfurante/necrótico", desc: "+8, 36/144 m, 14 (2d8+5) perfurante + 10 (3d6) necrótico; TR CON CD 15 ou perde Reação." },
        { name: "Bala Perfurante de Chumbo (Recarga 5–6)", desc: "Linha 18 m × 1,5 m: TR DES CD 16 ou 31 (7d8) perfurante/necrótico." }
      ]
    }),
    c({
      id: "odc_sabotador_magitec", name: "Sabotador Magitec", size: "Médio", type: "Humanoide", tag: "Artífice Renegado — Tropa de Valkor", alignment: "Neutro e Mau",
      cr: "8", xp: 3900, ac: 17, acNote: "Peitoral Magitec", hp: 127, hpFormula: "15d8+60", initBonus: 6,
      attrs: { FOR: 12, DES: 16, CON: 18, INT: 18, SAB: 12, CAR: 10 }, saves: { CON: 7, INT: 7 }, resistances: ["Fogo", "Energia"],
      senses: "Percepção passiva 11", habitats: ["Urbano", "Masmorra"], chapter: "Interlúdio III — Ecos da Guerra Oculta",
      traits: [{ name: "Chama Fria", desc: "Ignora resistência a dano de fogo." }],
      actions: [
        { name: "Ataques Múltiplos", desc: "2 disparos de Carabina de Chama Negra." },
        { name: "Carabina de Chama Negra", atkBonus: 7, reach: "24/72 m", dmg: "15 (2d10+4)", dmgType: "fogo/necrótico", desc: "+7, 24/72 m, 15 (2d10+4) fogo/necrótico." },
        { name: "Mina de Sobrecarga (Recarga 5–6)", desc: "Raio 4,5 m em 18 m: TR DES CD 16 ou 27 (6d8) elétrico/necrótico e 1 item mágico não-artefato do alvo oscila por 1 turno." }
      ],
      bonusActions: [{ name: "Descarga de Éter", desc: "Desengaja e cria fumaça negra de 3 m por 1 rodada." }]
    }),
    c({
      id: "odc_guarda_espelho_dominado", name: "Guarda-Espelho Dominado", size: "Médio", type: "Humanoide", tag: "Arcanista-Guardião da Capital — Littlewing", alignment: "Neutro",
      cr: "9", xp: 5000, ac: 18, acNote: "Placas Espelhadas", hp: 150, hpFormula: "20d8+60", initBonus: 6,
      attrs: { FOR: 18, DES: 14, CON: 16, INT: 18, SAB: 16, CAR: 12 }, saves: { CON: 7, INT: 8, SAB: 7 }, resistances: ["Energia", "Psíquico"],
      conditionImmunities: ["Amedrontado", "Enfeitiçado"], senses: "Percepção passiva 13", habitats: ["Urbano", "Masmorra"], chapter: "Interlúdio III — Ecos da Guerra Oculta",
      traits: [{ name: "Mente Refém", desc: "Dano não-letal ou Dissipar o Bem e o Mal liberta sem matar." }],
      actions: [
        { name: "Ataques Múltiplos", desc: "3 golpes de Alabarda Prismática." },
        { name: "Alabarda Prismática", atkBonus: 8, reach: "3 m", dmg: "10 (1d10+4) cort. + 10 (3d6) energ./psíq.", dmgType: "cortante/energia", desc: "+8, 3 m, 10 (1d10+4) cortante + 10 (3d6) energia/psíquico." }
      ],
      spellcasting: { attr: "INT", dc: 16, atk: 8, perDay: { "2": ["Escudo Arcano", "Passo Nebuloso", "Dissipar Magia"] } },
      reactions: [{ name: "Reflexo Arcano", desc: "Ao resistir a uma magia de alvo único, reflete metade do dano como energia ao conjurador." }]
    }),
    c({
      id: "odc_canhao_automato_rasurado", name: "Canhão-Autômato Rasurado", size: "Enorme", type: "Construto", tag: "Fera Rasurada — Buldenford", alignment: "Sem Alinhamento",
      cr: "10", xp: 5900, ac: 18, acNote: "Blindagem de Latão e Tinta", hp: 195, hpFormula: "17d12+85", initBonus: 1,
      attrs: { FOR: 22, DES: 12, CON: 20, INT: 4, SAB: 10, CAR: 4 }, saves: { FOR: 10, CON: 9 },
      resistances: ["Fogo", "Necrótico", "Físico não-mágico"], immunities: ["Veneno", "Psíquico"],
      conditionImmunities: ["Amedrontado", "Enfeitiçado", "Exaustão"], senses: "Visão no Escuro 24 m", languages: "—",
      habitats: ["Urbano", "Masmorra"], chapter: "Interlúdio III — Ecos da Guerra Oculta",
      traits: [{ name: "Tinta Instável (Morte)", desc: "Raio 4,5 m, TR DES CD 16 ou 4d8 necrótico e Cego 1 turno." }],
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Martelo Hidráulico ou 2 Disparos de Canhão de Nanquim." },
        { name: "Martelo Hidráulico", atkBonus: 10, reach: "3 m", dmg: "19 (2d12+6) cont. + 7 (2d6) necr.", dmgType: "contundente/necrótico", desc: "+10, 3 m, 19 (2d12+6) contundente + 7 (2d6) necrótico." },
        { name: "Disparo de Canhão de Nanquim", atkBonus: 7, reach: "36/144 m", dmg: "22 (4d8+4)", dmgType: "contundente/necrótico", desc: "+7, 36/144 m, 22 (4d8+4) contundente/necrótico." },
        { name: "Salva de Artilharia Negra (Recarga 5–6)", desc: "Esfera 6 m em 36 m: TR DES CD 17 ou 42 (12d6) fogo/necrótico e Caído." }
      ],
      reactions: [{ name: "Inversão Breve (Recarga 5–6)", desc: "Reduz dano recebido pela metade e converte metade em PV Temp." }],
      extraction: {
        skill: "Artífice", altSkill: "Arcanismo", dc: 16, minutes: 10,
        drops: [
          { id: "odc_mat_nucleo_magitec_purificado", name: "Núcleo Magitec Purificado", qty: 2, weightKg: 6, valuePo: 300, desc: "Evolução e melhorias magitec Grau 4." },
          { id: "odc_mat_placa_mitril_purificado", name: "Placa de Mitril Purificado", qty: 2, weightKg: 8, valuePo: 350, desc: "Melhorias de armadura/escudo Grau 4 (resistência fogo/necrótico ou +1 CA)." }
        ]
      }
    }),
    c({
      id: "odc_arquiescriba_copista", name: "Arquiescriba Copista", size: "Médio", type: "Humanoide", tag: "Conjurador — Verbo Transcrever — Discípulo de Balthazar Orlov", alignment: "Caótico e Mau",
      cr: "10", xp: 5900, ac: 16, acNote: "19 c/ Armadura Arcana", hp: 143, hpFormula: "22d8+44", initBonus: 6,
      attrs: { FOR: 10, DES: 14, CON: 14, INT: 20, SAB: 16, CAR: 14 }, saves: { INT: 9, SAB: 7 }, resistances: ["Necrótico", "Psíquico"],
      senses: "Percepção passiva 13", languages: "Comum, Escrita Nyrmniana", habitats: ["Urbano", "Masmorra"], chapter: "Interlúdio III — Ecos da Guerra Oculta",
      traits: [{ name: "Resistência à Magia", desc: "Vantagem em TR contra magias." }],
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Lança de Pergaminho." },
        { name: "Lança de Pergaminho", atkBonus: 9, reach: "27 m", dmg: "21 (3d10+5)", dmgType: "energia/necrótico", desc: "+9, 27 m, 21 (3d10+5) energia/necrótico." }
      ],
      spellcasting: { attr: "INT", dc: 17, atk: 9, perDay: { "2": ["Relâmpago", "Dissipar Magia", "Passo Nebuloso", "Invisibilidade Maior"], "1": ["Contramágica", "Cone de Frio"] } },
      reactions: [{ name: "Cópia Rápida (1/Rodada)", desc: "Ao ver magia de até 5º círculo em 27 m, copia-a em página flutuante (máx. 2 armazenadas) e pode conjurá-la na próxima Ação com CD 17 sem espaço de magia." }],
      extraction: { skill: "Arcanismo", dc: 16, minutes: 10, drops: [{ id: "odc_mat_tinta_transcricao", name: "Tinta de Transcrição", qty: 2, weightKg: 0.25, valuePo: 250, desc: "Reagente Grau 4 de Artífice, Alquimia e Detonação." }] }
    }),
    c({
      id: "odc_piroclasta_chama_negra", name: "Piroclasta da Chama Negra", size: "Médio", type: "Humanoide", tag: "Conjurador de Forja — Guarda de Valkor", alignment: "Leal e Mau",
      cr: "10", xp: 5900, ac: 18, acNote: "Armadura de Forja Obsidiana", hp: 165, hpFormula: "22d8+66", initBonus: 5,
      attrs: { FOR: 18, DES: 12, CON: 16, INT: 18, SAB: 12, CAR: 16 }, saves: { CON: 7, INT: 8, CAR: 7 }, immunities: ["Fogo"], resistances: ["Frio", "Necrótico"],
      senses: "Percepção passiva 11", habitats: ["Urbano", "Masmorra", "Subterrâneo"], chapter: "Interlúdio III — Ecos da Guerra Oculta",
      traits: [{ name: "Fogo Devorador de Luz", desc: "Suas chamas negras ignoram resistência a fogo, apagam luzes não-mágicas em 9 m e impedem recuperação de PV até o próximo turno em falha de TR CON CD 16." }],
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Martelo de Brasa Negra ou 2 Jatos de Chama Negra." },
        { name: "Martelo de Brasa Negra", atkBonus: 8, reach: "1,5 m", dmg: "11 (1d12+4) cont. + 14 (4d6) fogo frio", dmgType: "contundente/fogo frio", desc: "+8, 1,5 m, 11 (1d12+4) contundente + 14 (4d6) fogo frio." },
        { name: "Jato de Chama Negra", atkBonus: 8, reach: "27 m", dmg: "22 (4d8+4)", dmgType: "fogo/necrótico", desc: "+8, 27 m, 22 (4d8+4) fogo/necrótico." },
        { name: "Detonação de Fornalha (Recarga 5–6)", desc: "Esfera 6 m em 24 m: TR DES CD 16 ou 36 (8d8) fogo/necrótico e apaga 1 magia de luz/fogo ativa na área." }
      ],
      extraction: { skill: "Arcanismo", altSkill: "Alquimia", dc: 16, minutes: 10, drops: [{ id: "odc_mat_brasa_chama_negra", name: "Brasa de Chama Negra", qty: 2, weightKg: 0.5, valuePo: 250, desc: "Reagente Grau 4 de Alquimia, Artífice e Detonação." }] }
    }),
    c({
      id: "odc_comandante_sabotador_rasura", name: "Comandante-Sabotador da Rasura", size: "Médio", type: "Humanoide", tag: "Oficial Desertor — Buldenford / Escribas", alignment: "Leal e Mau",
      cr: "12", xp: 8400, ac: 19, acNote: "Placas Steampunk de Mitril", hp: 204, hpFormula: "24d8+96", initBonus: 8,
      attrs: { FOR: 18, DES: 18, CON: 18, INT: 14, SAB: 14, CAR: 14 }, saves: { FOR: 8, DES: 8, CON: 8 },
      resistances: ["Fogo", "Necrótico", "Físico não-mágico"], senses: "Percepção passiva 12", habitats: ["Urbano", "Masmorra"], chapter: "Interlúdio III — Ecos da Guerra Oculta", isLegendary: true,
      traits: [{ name: "Resistência Lendária (2/Dia)", desc: "Se falhar em um TR, pode escolher passar." }],
      actions: [
        { name: "Ataques Múltiplos", desc: "3 Sabre de Mitril ou 3 Escopeta Magitec." },
        { name: "Sabre de Mitril", atkBonus: 9, reach: "1,5 m", dmg: "10 (1d8+5) cort. + 10 (3d6) energia", dmgType: "cortante/energia", desc: "+9, 1,5 m, 10 (1d8+5) cortante + 10 (3d6) energia." },
        { name: "Escopeta Magitec", atkBonus: 9, reach: "12/36 m", dmg: "16 (2d10+5) perf. + 7 (2d6) necr.", dmgType: "perfurante/necrótico", desc: "+9, 12/36 m, 16 (2d10+5) perfurante + 7 (2d6) necrótico." },
        { name: "Carga Demolidora de Tinta (Recarga 5–6)", desc: "Esfera 6 m em 18 m: TR DES CD 17 ou 45 (10d8) fogo/trovejante e Surdo/Caído." }
      ],
      bonusActions: [{ name: "Ordem de Fogo", desc: "Até 2 aliados em 18 m realizam 1 ataque à distância por Reação." }]
    }),
    c({
      id: "odc_arcanista_illithid_fenda", name: "Arcanista Illithid da Fenda", size: "Médio", type: "Aberração", tag: "Devorador de Mentes Arcano — Littlewing / Invasão Illithid", alignment: "Leal e Mau",
      cr: "13", xp: 10000, ac: 17, acNote: "Manto Espelhado", hp: 195, hpFormula: "26d8+78", speed: "9 m, Voo 9 m (pairar)", initBonus: 7,
      attrs: { FOR: 12, DES: 16, CON: 16, INT: 20, SAB: 16, CAR: 16 }, saves: { INT: 10, SAB: 8, CAR: 8 },
      resistances: ["Energia", "Psíquico"], senses: "Visão Verdadeira 18 m", languages: "Subterrâneo, Qualicomum, Telepatia 36 m",
      habitats: ["Urbano", "Subterrâneo", "Masmorra"], chapter: "Interlúdio III — Ecos da Guerra Oculta", isLegendary: true,
      traits: [
        { name: "Resistência à Magia", desc: "Vantagem em TR contra magias." },
        { name: "Resistência Lendária (2/Dia)", desc: "Se falhar em um TR, pode escolher passar." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Tentáculos Arcanos ou 2 Lanças do Vazio." },
        { name: "Tentáculos Arcanos", atkBonus: 10, reach: "1,5 m", dmg: "22 (4d8+5)", dmgType: "psíquico", desc: "+10, 1,5 m, 22 (4d8+5) psíquico, Agarrado CD 18 e TR INT CD 18 ou Atordoado." },
        { name: "Lança do Vazio", atkBonus: 10, reach: "36 m", dmg: "24 (4d8+6)", dmgType: "energia/psíquico", desc: "+10, 36 m, 24 (4d8+6) energia/psíquico." },
        { name: "Extrair Cérebro", atkBonus: 10, reach: "1,5 m", dmg: "55 (10d10)", dmgType: "perfurante", desc: "+10, 55 (10d10) perfurante contra alvo incapacitado e agarrado." },
        { name: "Explosão Mental Arcana (Recarga 5–6)", desc: "Cone 18 m: TR INT CD 18 ou 36 (8d8) psíquico, Atordoado 1 min e dissipa 1 magia de até 5º círculo." }
      ],
      spellcasting: { attr: "INT", dc: 18, atk: 10, perDay: { "2": ["Contramágica", "Dissipar Magia", "Invisibilidade Maior", "Relâmpago (5º nv.)"], "1": ["Muralha de Energia", "Desintegrar"] } },
      extraction: { skill: "Arcanismo", altSkill: "Medicina", dc: 17, minutes: 10, drops: [{ id: "odc_mat_glandula_psiquica_arcanista", name: "Glândula Psíquica de Arcanista", qty: 2, weightKg: 0.25, valuePo: 280, desc: "Reagente Grau 4 para poções psíquicas e melhorias arcanas." }] }
    }),
    c({
      id: "odc_esfinge_ferro_rasurada", name: "Esfinge de Ferro Rasurada", size: "Grande", type: "Monstruosidade", tag: "Construto/Fera Rasurada — Cripta Nyrmniana", alignment: "Sem Alinhamento",
      cr: "13", xp: 10000, ac: 18, acNote: "Ferro Antigo e Tinta", hp: 247, hpFormula: "26d10+104", speed: "12 m, Voo 15 m", initBonus: 5,
      attrs: { FOR: 22, DES: 14, CON: 18, INT: 18, SAB: 18, CAR: 14 }, saves: { FOR: 11, CON: 9, INT: 9, SAB: 9 },
      immunities: ["Psíquico", "Veneno"], conditionImmunities: ["Amedrontado", "Enfeitiçado"], resistances: ["Necrótico", "Físico não-mágico"],
      senses: "Visão Verdadeira 18 m", languages: "Comum, Escrita Nyrmniana", habitats: ["Masmorra", "Deserto"], chapter: "Interlúdio III — Ecos da Guerra Oculta", isLegendary: true,
      traits: [
        { name: "Fraqueza Riscada", desc: "Imune ao 1º tipo elemental mais usado contra ela no turno anterior." },
        { name: "Tinta Instável (Morte)", desc: "Raio 4,5 m, TR DES CD 17 ou 4d8 necrótico e Cego 1 turno." },
        { name: "Resistência Lendária (2/Dia)", desc: "Se falhar em um TR, pode escolher passar." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "3 Garras de Ferro Rúnico." },
        { name: "Garras de Ferro Rúnico", atkBonus: 11, reach: "3 m", dmg: "17 (2d10+6) cort. + 7 (2d6) energ./necr.", dmgType: "cortante/necrótico", desc: "+11, 3 m, 17 (2d10+6) cortante + 7 (2d6) energia/necrótico." },
        { name: "Rugido da Era Esquecida (Recarga 5–6)", desc: "Esfera 12 m: TR SAB CD 18 ou 40 (9d8) trovejante/psíquico e Atordoado até o fim do próximo turno." }
      ],
      extraction: { skill: "Arcanismo", altSkill: "Artífice", dc: 17, minutes: 10, drops: [{ id: "odc_mat_engrenagem_nyrmniana", name: "Engrenagem Nyrmniana", qty: 2, weightKg: 4, valuePo: 320, desc: "Reagente Grau 4 de Artífice, Alquimia e Detonação." }] }
    }),
    c({
      id: "odc_dragao_obsidian_adulto_enfurecido", name: "Dragão de Obsidiana Adulto Enfurecido [Transcrito]", size: "Enorme", type: "Dragão", tag: "Sob Glifos de Transcrição — Conselho Estelar", alignment: "Caótico e Neutro",
      cr: "14", xp: 11500, ac: 19, hp: 256, hpFormula: "19d12+133", speed: "12 m, Voo 24 m", initBonus: 6,
      attrs: { FOR: 24, DES: 12, CON: 24, INT: 16, SAB: 14, CAR: 18 }, saves: { DES: 6, CON: 12, SAB: 7, CAR: 9 }, immunities: ["Fogo", "Necrótico"],
      senses: "Percepção às Cegas 18 m", languages: "Comum, Dracônico", habitats: ["Montanha", "Deserto"], chapter: "Interlúdio III — Ecos da Guerra Oculta", isLegendary: true,
      traits: [
        { name: "Glifos de Transcrição", desc: "Enquanto os 3 Totens estiverem ativos, sofre dor constante e ataca qualquer criatura visível; destruir os 3 Totens encerra sua fúria e permite negociação/libertação imediata." },
        { name: "Resistência Lendária (3/Dia)", desc: "Se falhar em um TR, pode escolher passar." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "1 Mordida + 2 Garras." },
        { name: "Mordida", atkBonus: 12, reach: "3 m", dmg: "19 (2d10+7) perf. + 10 (3d6) fogo", dmgType: "perfurante/fogo", desc: "+12, 3 m, 19 (2d10+7) perfurante + 10 (3d6) fogo." },
        { name: "Garras", atkBonus: 12, reach: "1,5 m", dmg: "14 (2d6+7)", dmgType: "cortante", desc: "+12, 1,5 m, 14 (2d6+7) cortante." },
        { name: "Sopro de Obsidiana Fundida (Recarga 5–6)", desc: "Cone 18 m: TR DES CD 19 ou 56 (16d6) fogo/cortante, metade em sucesso." }
      ],
      legendary: {
        count: 3, desc: "3 ações lendárias/rodada.",
        actions: [
          { name: "Golpe de Cauda", cost: 1, desc: "+12, 4,5 m, 16 (2d8+7) contundente." },
          { name: "Bater de Asas", cost: 2, desc: "Raio 4,5 m, TR DES CD 19 ou 14 (2d6+7) contundente e Caído." }
        ]
      },
      extraction: { skill: "Natureza", altSkill: "Arcanismo", dc: 17, minutes: 10, drops: [{ id: "odc_mat_escama_obsidiana_estelar", name: "Escama de Obsidiana Estelar", qty: 3, weightKg: 6, valuePo: 400, desc: "Melhorias de armadura/escudo Grau 4 (resistência a fogo/necrótico ou +1 CA)." }] }
    }),

    /* --- CAPÍTULO 4 — A RUPTURA ARCANA (11) --- */
    c({
      id: "odc_sentinela_vapor_rasurada", name: "Sentinela de Vapor Rasurada", size: "Grande", type: "Construto", tag: "Fera Rasurada Magitec", alignment: "Sem Alinhamento",
      cr: "9", xp: 5000, ac: 18, acNote: "Chapas de Latão e Tinta", hp: 168, hpFormula: "16d10+80", initBonus: 2,
      attrs: { FOR: 20, DES: 12, CON: 20, INT: 4, SAB: 10, CAR: 4 }, saves: { FOR: 9, CON: 9 },
      resistances: ["Fogo", "Necrótico", "Físico não-mágico"], immunities: ["Veneno", "Psíquico"],
      conditionImmunities: ["Amedrontado", "Enfeitiçado", "Envenenado", "Exaustão"], senses: "Visão no Escuro 18 m", languages: "—",
      habitats: ["Urbano", "Masmorra", "Subterrâneo"], chapter: "Cap. 4 — A Ruptura Arcana (Ep. 13)",
      traits: [
        { name: "Margem Estendida (Edição de Rasura)", desc: "+3 m de alcance nos pistões e derruba Caído em falha de TR FOR CD 17." },
        { name: "Tinta Instável (Morte)", desc: "Raio 3 m: TR DES CD 16 ou 13 (3d8) necrótico e Cego 1 turno." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "2 golpes de Pistão Escaldante." },
        { name: "Pistão Escaldante", atkBonus: 9, reach: "4,5 m", dmg: "16 (2d10+5) cont. + 10 (3d6) fogo frio/necr.", dmgType: "contundente/fogo frio", desc: "+9, 4,5 m, 16 (2d10+5) contundente + 10 (3d6) fogo frio/necrótico." },
        { name: "Nuvem de Vapor Negro (Recarga 5–6)", desc: "Esfera 4,5 m ao redor de si: TR CON CD 16 ou 27 (6d8) fogo/necrótico; área Fortemente Obscurecida até o próximo turno." }
      ],
      extraction: {
        skill: "Artífice", altSkill: "Arcanismo", dc: 16, minutes: 10,
        drops: [
          { id: "odc_mat_valvula_eter_puro", name: "Válvula de Éter Puro", qty: 1, weightKg: 4, valuePo: 250, desc: "Melhorias Grau 4 de Artífice/Alquimia." },
          { id: "odc_mat_liga_bronze_negro", name: "Liga de Bronze Negro", qty: 1, weightKg: 6, valuePo: 250, desc: "Proteção contra fogo frio e sobrecarga arcana (Grau 4)." }
        ]
      }
    }),
    c({
      id: "odc_forjador_chefe_chama_negra", name: "Forjador-Chefe da Chama Negra", size: "Médio", type: "Humanoide", tag: "Artífice-Conjurador dos Algozes — Oficial de Valkor", alignment: "Leal e Mau",
      cr: "12", xp: 8400, ac: 19, acNote: "Armadura de Forja Obsidiana Reforçada", hp: 195, hpFormula: "26d8+78", initBonus: 6,
      attrs: { FOR: 18, DES: 14, CON: 16, INT: 20, SAB: 14, CAR: 15 }, saves: { CON: 7, INT: 9, SAB: 6 },
      skills: { Arcanismo: 9, "Ferramentas de Artífice": 9, Percepção: 6 }, immunities: ["Fogo"], resistances: ["Frio", "Energia", "Necrótico"],
      senses: "Percepção passiva 16", habitats: ["Urbano", "Masmorra", "Subterrâneo"], chapter: "Cap. 4 — A Ruptura Arcana (Ep. 13)", isLegendary: true,
      traits: [
        { name: "Chama Fria Devoradora", desc: "Seu dano de fogo ignora resistência, trata imunidade a fogo como resistência e apaga fontes de luz não-mágicas em 9 m." },
        { name: "Resistência Lendária (2/Dia)", desc: "Se falhar em um TR, pode escolher passar." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "3 ataques com Marreta de Forja Negra ou Lança-Chamas de Éter Negro (pode substituir 1 por magia)." },
        { name: "Marreta de Forja Negra", atkBonus: 8, reach: "1,5 m", dmg: "11 (1d12+4) cont. + 14 (4d6) fogo frio/necr.", dmgType: "contundente/fogo frio", desc: "+8, 1,5 m, 11 (1d12+4) contundente + 14 (4d6) fogo frio/necrótico, TR FOR CD 17 ou empurrado 3 m." },
        { name: "Lança-Chamas de Éter Negro", atkBonus: 9, reach: "27 m", dmg: "23 (4d8+5)", dmgType: "fogo frio/necrótico", desc: "+9, 27 m, 23 (4d8+5) fogo frio/necrótico e 1 item mágico não-artefato oscila em falha de TR CON CD 17." }
      ],
      spellcasting: { attr: "INT", dc: 17, atk: 9, perDay: { "2": ["Dissipar Magia", "Muralha de Fogo (chama negra)", "Passo Nebuloso", "Escudo Arcano"], "1": ["Contramágica 2024", "Cone de Frio (chama fria)"] } },
      bonusActions: [{ name: "Sobrecarga de Construto", desc: "1 construto ou Fera Rasurada em 18 m recupera 22 (4d8+4) PV e ganha Vantagem no próximo ataque." }],
      extraction: {
        skill: "Artífice", altSkill: "Alquimia", dc: 16, minutes: 10,
        drops: [
          { id: "odc_mat_brasa_chama_negra", name: "Brasa de Chama Negra", qty: 2, weightKg: 0.5, valuePo: 250, desc: "Reagente Grau 4 de Alquimia/Artífice." },
          { id: "odc_mat_liga_bronze_negro", name: "Liga de Bronze Negro", qty: 1, weightKg: 6, valuePo: 250, desc: "Melhoria Grau 4 contra fogo frio." }
        ]
      }
    }),
    c({
      id: "odc_colosso_forjado_rasurado", name: "CHEFE (Ep. 13): Colosso Forjado Rasurado", size: "Imenso", type: "Construto", tag: "Fera Rasurada de Forja dos Dutos", alignment: "Sem Alinhamento",
      cr: "15", xp: 13000, ac: 19, acNote: "Blindagem de Bronze Negro & Nanquim", hp: 310, hpFormula: "23d12+161 (255 PV p/ 4–5 PJs)", speed: "12 m", initBonus: 5,
      attrs: { FOR: 26, DES: 10, CON: 24, INT: 5, SAB: 12, CAR: 5 }, saves: { FOR: 13, CON: 12, SAB: 6 },
      resistances: ["Frio", "Energia", "Necrótico", "Físico não-mágico"], immunities: ["Fogo", "Veneno", "Psíquico"],
      conditionImmunities: ["Amedrontado", "Enfeitiçado", "Envenenado", "Exaustão", "Paralisado"],
      senses: "Visão no Escuro 36 m, Sentido Sísmico 18 m", languages: "—", habitats: ["Urbano", "Masmorra", "Subterrâneo"], chapter: "Cap. 4 — A Ruptura Arcana (Ep. 13)", isBoss: true, isLegendary: true,
      traits: [
        { name: "Fraqueza Riscada", desc: "Ao final de cada rodada, torna-se Imune ao tipo de dano elemental/energético que mais lhe causou dano naquela rodada até o fim da seguinte." },
        { name: "Sangue de Tinta", desc: "Crítico ou falha por 5+ contra Sopro de Fornalha Negra impõe 1 nível de Exaustão (2024)." },
        { name: "Fornalha Exposta", desc: "Ao sofrer crítico ou dano de frio/trovão ≥ 35 num único turno, sua CA cai para 17 até o início do próximo turno dele." },
        { name: "Tinta Instável (Morte)", desc: "Raio 6 m: TR DES CD 18 ou 27 (6d8) necrótico/fogo e Cego 1 turno." },
        { name: "Resistência Lendária (3/Dia)", desc: "3/Dia (2/Dia p/ 4–5 PJs)." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Martelo-Pilão de Nanquim + 1 Jato de Éter Pressurizado, ou substitui 2 por Sopro de Fornalha Negra." },
        { name: "Martelo-Pilão de Nanquim", atkBonus: 13, reach: "4,5 m", dmg: "24 (3d10+8) cont. + 10 (3d6) fogo frio/necr.", dmgType: "contundente/fogo frio", desc: "+13, 4,5 m, 24 (3d10+8) contundente + 10 (3d6) fogo frio/necrótico; TR FOR CD 20 ou empurrado 4,5 m e Caído." },
        { name: "Jato de Éter Pressurizado", atkBonus: 12, reach: "30 m", dmg: "25 (4d8+7)", dmgType: "energia/fogo frio", desc: "+12, 30 m, 25 (4d8+7) energia/fogo frio e alvo perde Reação até o próximo turno." },
        { name: "Sopro de Fornalha Negra (Recarga 5–6)", desc: "Cone 12 m: TR CON CD 20 ou 54 (12d8) fogo frio/necrótico e Cego 1 turno (metade sem cegueira)." }
      ],
      bonusActions: [{ name: "Válvula de Choque (Recarga 4–6)", desc: "Pulso em raio 4,5 m: TR FOR CD 19 ou 14 (4d6) trovejante e arremessado 3 m." }],
      reactions: [{ name: "Blindagem Reativa", desc: "Ao sofrer dano de fonte visível em 18 m, reduz dano em 18 (3d8+5) e espirra chamas negras (9 [2d8] fogo frio) em todos a 3 m." }],
      legendary: {
        count: 3, desc: "3/rodada (2 p/ 4–5 PJs).",
        actions: [
          { name: "Avanço Blindado", cost: 1, desc: "Move metade esmagando terreno difícil sem AdO." },
          { name: "Golpe de Pilão", cost: 1, desc: "1 Martelo-Pilão de Nanquim." },
          { name: "Sobrecarga da Escotilha", cost: 2, desc: "Até 2 grelhas em 18 m irrompem em chamas negras (raio 3 m, TR DES CD 19 ou 27 [6d8] fogo frio/necrótico)." }
        ]
      },
      extraction: {
        skill: "Artífice", altSkill: "Arcanismo", dc: 17, minutes: 10,
        drops: [
          { id: "odc_mat_nucleo_colosso_forjado", name: "Núcleo de Colosso Forjado", qty: 2, weightKg: 10, valuePo: 450, desc: "Evolução Grau 4 de arma/armadura magitec ou bomba sísmica de Detonação." },
          { id: "odc_mat_liga_bronze_negro", name: "Liga de Bronze Negro", qty: 3, weightKg: 6, valuePo: 250, desc: "Melhorias Grau 4 de Artífice/Alquimia." }
        ]
      }
    }),
    c({
      id: "odc_enxame_belico_desperto", name: "Enxame Bélico Desperto [Alamelon]", size: "Grande", type: "Construto", tag: "Enxame de Construtos Miúdos — Drones de Guerra do Pacto", alignment: "Sem Alinhamento",
      cr: "8", xp: 3900, ac: 17, acNote: "Blindagem de Bronze", hp: 135, hpFormula: "18d10+36", speed: "0 m, Voo 15 m (pairar)", initBonus: 7,
      attrs: { FOR: 10, DES: 18, CON: 14, INT: 4, SAB: 12, CAR: 3 }, saves: { DES: 7, CON: 5 },
      resistances: ["Contundente", "Cortante", "Perfurante", "Fogo"], immunities: ["Veneno", "Psíquico"],
      conditionImmunities: ["Agarrado", "Amedrontado", "Caído", "Enfeitiçado", "Envenenado", "Exaustão", "Impedido", "Paralisado", "Petrificado"],
      senses: "Visão no Escuro 24 m", languages: "—", habitats: ["Urbano", "Masmorra"], chapter: "Cap. 4 — A Ruptura Arcana (Ep. 14)",
      traits: [
        { name: "Enxame", desc: "Ocupa espaço de outra criatura; não recupera PV nem ganha PV Temp." },
        { name: "Sobrecarga de Colmeia", desc: "Com mais da metade dos PV, ignora meia cobertura e causa +2d6 elétrico no 1º acerto de cada turno." }
      ],
      actions: [
        { name: "Rajada Sincronizada de Lâminas e Éter", atkBonus: 7, reach: "0 m ou 18 m", dmg: "28 (8d6) ou 14 (4d6)", dmgType: "perfurante/energia", desc: "+7, 0 m ou 18 m, 28 (8d6) perfurante/energia — ou 14 (4d6) com metade dos PV ou menos." },
        { name: "Rede de Choque Coordenada (Recarga 5–6)", desc: "No espaço do Enxame ou a 1,5 m: TR DES CD 15 ou 27 (6d8) elétrico e perde Reação até o próximo turno." }
      ],
      extraction: { skill: "Artífice", altSkill: "Arcanismo", dc: 16, minutes: 10, drops: [{ id: "odc_mat_nucleo_enxame_belico", name: "Núcleo de Enxame Bélico", qty: 2, weightKg: 4, valuePo: 260, desc: "Armaduras/escudos Grau 4, drones de Artífice ou bombas de sobrecarga." }] }
    }),
    c({
      id: "odc_carcereiro_forja_rasurado", name: "Carcereiro de Forja Rasurado", size: "Grande", type: "Construto", tag: "Fera Rasurada de Contenção", alignment: "Sem Alinhamento",
      cr: "11", xp: 7200, ac: 19, acNote: "Placas de Fornalha & Nanquim", hp: 210, hpFormula: "20d10+100", initBonus: 2,
      attrs: { FOR: 22, DES: 10, CON: 20, INT: 6, SAB: 12, CAR: 6 }, saves: { FOR: 10, CON: 9 },
      resistances: ["Frio", "Energia", "Necrótico", "Físico não-mágico"], immunities: ["Fogo", "Veneno", "Psíquico"],
      conditionImmunities: ["Amedrontado", "Enfeitiçado", "Envenenado", "Exaustão", "Paralisado"],
      senses: "Visão no Escuro 24 m", languages: "—", habitats: ["Urbano", "Masmorra", "Subterrâneo"], chapter: "Cap. 4 — A Ruptura Arcana (Ep. 14)",
      traits: [
        { name: "Margem Estendida", desc: "+3 m de alcance nas correntes e derruba Caído em falha de TR FOR CD 18." },
        { name: "Tinta Instável (Morte)", desc: "Raio 4,5 m: TR DES CD 17 ou 18 (4d8) fogo frio/necrótico e Cego 1 turno." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "3 Corrente de Brasa Negra ou 2 ataques e Gaiola Peitoral se tiver 1 alvo agarrado." },
        { name: "Corrente de Brasa Negra", atkBonus: 10, reach: "6 m", dmg: "17 (2d10+6) cont. + 10 (3d6) fogo frio/necr.", dmgType: "contundente/fogo frio", desc: "+10, 6 m, 17 (2d10+6) contundente + 10 (3d6) fogo frio/necrótico, Agarrado (CD 18) e puxado 3 m." },
        { name: "Gaiola Peitoral", desc: "Alvo Médio ou menor agarrado faz TR FOR CD 18 ou é trancado na fornalha peitoral: Impedido, Cego, cobertura total externa e sofre 21 (6d6) fogo frio/necrótico no início de cada turno até Atletismo CD 18 ou 30+ dano no Carcereiro num turno." }
      ],
      extraction: { skill: "Artífice", altSkill: "Arcanismo", dc: 16, minutes: 10, drops: [{ id: "odc_mat_placa_fornalha_rasurada", name: "Placa de Fornalha Rasurada", qty: 2, weightKg: 8, valuePo: 300, desc: "Armaduras pesadas/escudos Grau 4." }] }
    }),
    c({
      id: "odc_incinerador_vazio", name: "Incinerador do Vazio [Guarda de Valkor]", size: "Médio", type: "Humanoide", tag: "Arcanista-Carrasco da Chama Negra", alignment: "Leal e Mau",
      cr: "12", xp: 8400, ac: 18, acNote: "Meia-Armadura Obsidiana", hp: 187, hpFormula: "25d8+75", speed: "9 m, Voo 9 m (chamas frias)", initBonus: 7,
      attrs: { FOR: 14, DES: 16, CON: 16, INT: 20, SAB: 14, CAR: 16 }, saves: { CON: 7, INT: 9, SAB: 6 },
      skills: { Arcanismo: 9, Intimidação: 7, Percepção: 6 }, immunities: ["Fogo"], resistances: ["Frio", "Energia", "Necrótico"],
      senses: "Percepção passiva 16", habitats: ["Urbano", "Masmorra", "Subterrâneo"], chapter: "Cap. 4 — A Ruptura Arcana (Ep. 14)", isLegendary: true,
      traits: [
        { name: "Chama que Devora Magia", desc: "Ignora resistência a fogo, trata imunidade como resistência e impõe Desvantagem em Concentração." },
        { name: "Aura de Brasa Fria", desc: "Inimigos que iniciam o turno a 3 m sofrem 7 (2d6) fogo frio e luzes mágicas ≤ 3º círculo se apagam." },
        { name: "Resistência Lendária (2/Dia)", desc: "Se falhar em um TR, pode escolher passar." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "3 Lança de Chama Morta, podendo substituir 1 por magia." },
        { name: "Lança de Chama Morta", atkBonus: 9, reach: "36 m", dmg: "23 (4d8+5)", dmgType: "fogo frio/necrótico", desc: "+9, 36 m, 23 (4d8+5) fogo frio/necrótico, bloqueia cura até o próximo turno." },
        { name: "Colapso Térmico (Recarga 5–6)", desc: "Esfera 6 m em 27 m: TR CON CD 17 ou 40 (9d8) fogo frio/necrótico e dissipa 1 magia ≤ 5º círculo." }
      ],
      spellcasting: { attr: "INT", dc: 17, atk: 9, perDay: { "2": ["Contramágica 2024", "Dissipar Magia", "Passo Nebuloso", "Escudo Arcano"], "1": ["Muralha de Fogo (chama negra)", "Globo de Invulnerabilidade"] } },
      extraction: { skill: "Arcanismo", altSkill: "Alquimia", dc: 16, minutes: 10, drops: [{ id: "odc_mat_brasa_chama_negra", name: "Brasa de Chama Negra", qty: 2, weightKg: 0.5, valuePo: 250, desc: "Reagente Grau 4 de Alquimia/Artífice." }] }
    }),
    c({
      id: "odc_valkor_apaga_chamas", name: "CHEFE (Ep. 14): Valkor, o Apaga-Chamas", size: "Médio", type: "Humanoide", tag: "Humano Infundido / 4º e Último dos Quatro Algozes do Selo", alignment: "Leal e Mau",
      cr: "16", xp: 15000, ac: 20, acNote: "Armadura de Forja Obsidiana & Escudo de Éter Negro", hp: 315, hpFormula: "30d8+180 (275 PV p/ 4–5 PJs)", speed: "12 m, Voo 9 m (chama negra)", initBonus: 8,
      attrs: { FOR: 22, DES: 16, CON: 22, INT: 20, SAB: 16, CAR: 18 }, saves: { FOR: 11, CON: 11, INT: 10, SAB: 8 },
      skills: { Arcanismo: 10, Atletismo: 11, Intimidação: 9, Percepção: 8 },
      immunities: ["Fogo", "Veneno"], conditionImmunities: ["Amedrontado", "Enfeitiçado", "Envenenado", "Exaustão"],
      resistances: ["Frio", "Energia", "Necrótico", "Físico não-mágico"], senses: "Visão Verdadeira 24 m",
      habitats: ["Urbano", "Masmorra", "Subterrâneo"], chapter: "Cap. 4 — A Ruptura Arcana (Ep. 14)", isBoss: true, isLegendary: true,
      traits: [
        { name: "Apaga-Chamas", desc: "Todo dano de fogo é Fogo Frio/Negro: ignora resistência, trata imunidade como resistência, apaga luz mágica ≤ 5º círculo em 9 m e impede cura por 1 turno em falha de TR CON CD 19." },
        { name: "Dreno de Magia Ativa", desc: "Sempre que dissipa/anula uma magia, recupera 15 PV e soma +1d8 fogo frio no próximo golpe." },
        { name: "Resistência à Magia", desc: "Vantagem em TR contra magias." },
        { name: "Resistência Lendária (3/Dia)", desc: "3/Dia (2/Dia p/ 4–5 PJs)." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "3 ataques com Machado-Fornalha ou Raio de Cinza Arcana (pode substituir 1 por magia ou 2 por Erupção de Chama Morta)." },
        { name: "Machado-Fornalha do Apaga-Chamas", atkBonus: 12, reach: "3 m", dmg: "15 (1d12+9) cort. + 18 (4d8) fogo frio/necr.", dmgType: "cortante/fogo frio", desc: "+12, 3 m, 15 (1d12+9) cortante + 18 (4d8) fogo frio/necrótico; TR CON CD 20 ou bônus de 1 item mágico não-artefato apagado até o fim do próximo turno." },
        { name: "Raio de Cinza Arcana", atkBonus: 10, reach: "36 m", dmg: "27 (5d8+5)", dmgType: "fogo frio/energia", desc: "+10, 36 m, 27 (5d8+5) fogo frio/energia e força teste de Concentração com Desvantagem." },
        { name: "Erupção de Chama Morta (Recarga 5–6)", desc: "Cilindro 6 m × 12 m em 30 m: TR CON CD 20 ou 54 (12d8) fogo frio/necrótico, Cego 1 turno e encerra magias ≤ 5º círculo (sobe Medidor dos Enxames em +1)." }
      ],
      spellcasting: { attr: "INT", dc: 18, atk: 10, perDay: { "2": ["Dissipar Magia (5º nv.)", "Muralha de Fogo (chama negra)", "Passo Nebuloso"], "1": ["Contramágica (5º nv.)", "Desintegrar (chama negra)", "Campo Antimagia (pulso focado)"] } },
      bonusActions: [
        { name: "Salto de Fornalha (Recarga 4–6)", desc: "Teleporta 12 m para chama negra ou sombra, causando 14 (4d6) fogo frio em 3 m do destino." },
        { name: "Sifão de Enxame", desc: "Até 2 Enxames Bélicos ou construtos em 24 m movem metade e atacam por Reação." }
      ],
      reactions: [{ name: "Beber a Faísca", desc: "Contra magia de 1º a 6º círculo elemental/luz/fogo em 24 m: ganha Resistência ao dano dela até o fim do turno e dispara 1 Raio de Cinza Arcana contra o conjurador." }],
      legendary: {
        count: 3, desc: "3/rodada (2 p/ 4–5 PJs).",
        actions: [
          { name: "Avanço de Cinzas", cost: 1, desc: "Move metade voando sem AdO." },
          { name: "Golpe de Fornalha", cost: 1, desc: "1 Machado-Fornalha ou Raio de Cinza." },
          { name: "Pulso Apaga-Magia", cost: 2, desc: "Ponto em 18 m (raio 4,5 m): suprime magias ≤ 5º círculo até o próximo turno de Valkor e causa 22 (5d8) necrótico a conjuradores (TR CON CD 19); contra o Cristal Arcano, sobe Enxames em +2." }
        ]
      },
      extraction: {
        skill: "Arcanismo", altSkill: "Artífice", dc: 17, minutes: 10,
        drops: [{ id: "odc_mat_coracao_chama_fria", name: "Coração de Chama Fria", qty: 3, weightKg: 0.5, valuePo: 450, desc: "Evolução Grau 4–5 de armas/focos." }],
        loot: [
          { id: "odc_magic_machado_fornalha_apaga_chamas", name: "Machado-Fornalha do Apaga-Chamas", qty: 1, magicItemId: "odc_magic_machado_fornalha_apaga_chamas", desc: "Arma Lendária / Grau 4–5 de Valkor." },
          { id: "odc_magic_manto_contencao_forjas", name: "Manto de Contenção das Forjas", qty: 1, magicItemId: "odc_magic_manto_contencao_forjas", desc: "Manto Grau 4 de Valkor." }
        ]
      }
    }),
    c({
      id: "odc_copista_mestre_vazio", name: "Copista-Mestre do Vazio", size: "Médio", type: "Humanoide", tag: "Arquiescriba — Verbo Transcrever", alignment: "Caótico e Mau",
      cr: "12", xp: 8400, ac: 17, acNote: "20 c/ Armadura Arcana", hp: 180, hpFormula: "24d8+72", speed: "9 m, Voo 9 m (páginas flutuantes)", initBonus: 7,
      attrs: { FOR: 10, DES: 16, CON: 16, INT: 21, SAB: 16, CAR: 15 }, saves: { CON: 7, INT: 9, SAB: 7 },
      skills: { Arcanismo: 13, História: 9, Percepção: 7 }, resistances: ["Energia", "Necrótico", "Psíquico"],
      senses: "Percepção passiva 17", languages: "Comum, Escrita Nyrmniana", habitats: ["Urbano", "Masmorra"], chapter: "Cap. 4 — A Ruptura Arcana (Ep. 15)", isLegendary: true,
      traits: [
        { name: "Resistência à Magia", desc: "Vantagem em TR contra magias." },
        { name: "Resistência Lendária (2/Dia)", desc: "Se falhar em um TR, pode escolher passar." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "3 Lâmina de Pergaminho Rúnico (pode substituir 1 por magia ou magia transcrita)." },
        { name: "Lâmina de Pergaminho Rúnico", atkBonus: 9, reach: "36 m", dmg: "24 (4d8+6)", dmgType: "cortante/energia", desc: "+9, 36 m, 24 (4d8+6) cortante/energia e Desvantagem no próximo teste de Concentração." },
        { name: "Rajada de Folhas Cortantes (Recarga 5–6)", desc: "Cone 12 m: TR DES CD 18 ou 40 (9d8) cortante/psíquico e Cego 1 turno." }
      ],
      spellcasting: { attr: "INT", dc: 18, atk: 9, perDay: { "2": ["Contramágica (5º nv.)", "Dissipar Magia", "Invisibilidade Maior", "Passo Nebuloso"], "1": ["Muralha de Energia", "Desintegrar"] } },
      reactions: [{ name: "Cópia Superior (1/Rodada)", desc: "Ao ver criatura em 36 m conjurar magia ≤ 6º círculo ou habilidade mágica, transcreve em páginas flutuantes (máx. 3) e conjura com CD 18 sem espaço de magia usando 1 Ação." }],
      extraction: { skill: "Arcanismo", dc: 17, minutes: 10, drops: [{ id: "odc_mat_pergaminho_transcricao_primordial", name: "Pergaminho de Transcrição Primordial", qty: 2, weightKg: 0.25, valuePo: 400, desc: "Melhorias e evoluções Grau 5 de focos e grimórios." }] }
    }),
    c({
      id: "odc_golem_paginas_rasurado", name: "Golem de Páginas Rasurado", size: "Grande", type: "Construto", tag: "Fera Rasurada de Papel e Tinta", alignment: "Sem Alinhamento",
      cr: "12", xp: 8400, ac: 18, acNote: "Lombadas Rúnicas Endurecidas", hp: 225, hpFormula: "22d10+104", speed: "9 m, Voo 9 m (pairar)", initBonus: 4,
      attrs: { FOR: 22, DES: 14, CON: 20, INT: 8, SAB: 12, CAR: 6 }, saves: { FOR: 10, CON: 9, INT: 3 },
      resistances: ["Contundente", "Perfurante", "Energia", "Necrótico"], immunities: ["Veneno", "Psíquico"],
      conditionImmunities: ["Amedrontado", "Enfeitiçado", "Envenenado", "Exaustão", "Paralisado"], senses: "Visão Verdadeira 18 m", languages: "—",
      habitats: ["Urbano", "Masmorra"], chapter: "Cap. 4 — A Ruptura Arcana (Ep. 15)",
      traits: [
        { name: "Fraqueza Riscada", desc: "Remove vulnerabilidade a fogo e torna-se Imune ao tipo elemental que mais o feriu na rodada anterior." },
        { name: "Enxame de Páginas", desc: "Atravessa espaços ocupados e quem o atinge em corpo a corpo sofre 7 (2d6) cortante." },
        { name: "Tinta Instável (Morte)", desc: "Raio 4,5 m: TR DES CD 17 ou 22 (5d8) necrótico e Cego 1 turno." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "3 Esmagamento de Grimório ou 2 ataques e Envolver em Capítulos." },
        { name: "Esmagamento de Grimório", atkBonus: 10, reach: "3 m", dmg: "19 (3d8+6) cont./cort. + 7 (2d6) psíq.", dmgType: "contundente/psíquico", desc: "+10, 3 m, 19 (3d8+6) cont./cort. + 7 (2d6) psíquico, TR FOR CD 18 ou Caído." },
        { name: "Envolver em Capítulos (Recarga 5–6)", desc: "Alvo Grande ou menor a 3 m: TR DES CD 18 ou Agarrado, Impedido, Silenciado (sem componentes verbais!) e sofre 21 (6d6) cortante/psíquico no início de cada turno do Golem (Atletismo CD 18)." }
      ],
      extraction: { skill: "Arcanismo", altSkill: "Artífice", dc: 17, minutes: 10, drops: [{ id: "odc_mat_nucleo_tinta_copista", name: "Núcleo de Tinta Copista", qty: 2, weightKg: 0.5, valuePo: 400, desc: "Melhorias e evoluções Grau 5 de focos e grimórios." }] }
    }),
    c({
      id: "odc_horror_nanquim_terras_devastadas", name: "Horror de Nanquim das Terras Devastadas", size: "Imenso", type: "Aberração", tag: "Fera Rasurada da Era do Sangue", alignment: "Caótico e Mau",
      cr: "13", xp: 10000, ac: 18, acNote: "Carapaça de Basalto e Tinta", hp: 265, hpFormula: "21d12+129", speed: "12 m, Escalada 12 m", initBonus: 6,
      attrs: { FOR: 24, DES: 14, CON: 22, INT: 6, SAB: 14, CAR: 8 }, saves: { FOR: 12, CON: 11, SAB: 7 },
      resistances: ["Fogo", "Frio", "Relâmpago", "Físico não-mágico"], immunities: ["Necrótico", "Veneno"],
      conditionImmunities: ["Amedrontado", "Enfeitiçado", "Envenenado"], senses: "Percepção às Cegas 18 m, Visão no Escuro 36 m", languages: "—",
      habitats: ["Deserto", "Montanha", "Masmorra"], chapter: "Cap. 4 — A Ruptura Arcana (Ep. 15)", isLegendary: true,
      traits: [
        { name: "Margem Estendida", desc: "+3 m alcance nos tentáculos e derruba Caído em falha de TR FOR CD 19." },
        { name: "Linha Duplicada", desc: "1/combate, ao ficar Sangrando, cria cópia de tinta com 65 PV e metade do dano que age logo após ela." },
        { name: "Tinta Instável (Morte)", desc: "Raio 4,5 m: TR DES CD 17 ou 22 (5d8) necrótico e Cego 1 turno." },
        { name: "Resistência Lendária (2/Dia)", desc: "Se falhar em um TR, pode escolher passar." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Tentáculo de Basalto e Tinta + 1 Mordida Devoradora." },
        { name: "Tentáculo de Basalto e Tinta", atkBonus: 12, reach: "6 m", dmg: "20 (3d8+7) cont. + 7 (2d6) necr.", dmgType: "contundente/necrótico", desc: "+12, 6 m, 20 (3d8+7) contundente + 7 (2d6) necrótico, Agarrado CD 19." },
        { name: "Mordida Devoradora", atkBonus: 12, reach: "3 m", dmg: "25 (4d8+7) perf. + 10 (3d6) ácido/necr.", dmgType: "perfurante/ácido", desc: "+12, 3 m, 25 (4d8+7) perfurante + 10 (3d6) ácido/necrótico." },
        { name: "Vômito da Era do Sangue (Recarga 5–6)", desc: "Cone 12 m: TR CON CD 19 ou 45 (10d8) ácido/necrótico e 1 nível de Exaustão (2024) em falha por 5+." }
      ],
      extraction: { skill: "Natureza", altSkill: "Arcanismo", dc: 17, minutes: 10, drops: [{ id: "odc_mat_carapaca_terra_devastada", name: "Carapaça da Terra Devastada", qty: 2, weightKg: 8, valuePo: 420, desc: "Armaduras pesadas/escudos Grau 4–5." }] }
    }),
    c({
      id: "odc_balthazar_orlov_copista_eras", name: "CHEFE (Ep. 15): Balthazar Orlov, o Copista das Eras", size: "Médio", type: "Humanoide", tag: "Humano / 1ª Encarnação Mais Forte — Verbo Transcrever", alignment: "Caótico e Mau",
      cr: "17", xp: 18000, ac: 19, acNote: "22 c/ Armadura Arcana e Manto do Observatório", hp: 310, hpFormula: "31d8+170 (270 PV p/ 4–5 PJs; 285 PV se Nv. 15)", speed: "9 m, Voo 12 m (páginas)", initBonus: 9,
      attrs: { FOR: 10, DES: 18, CON: 20, INT: 24, SAB: 18, CAR: 18 }, saves: { CON: 11, INT: 13, SAB: 10, CAR: 10 },
      skills: { Arcanismo: 19, História: 13, Investigação: 13, Intuição: 10, Percepção: 10 },
      resistances: ["Fogo", "Frio", "Relâmpago", "Energia", "Físico não-mágico"], immunities: ["Necrótico", "Psíquico"],
      conditionImmunities: ["Amedrontado", "Enfeitiçado"], senses: "Visão Verdadeira 36 m", languages: "Todas",
      habitats: ["Urbano", "Masmorra"], chapter: "Cap. 4 — A Ruptura Arcana (Ep. 15)", isBoss: true, isLegendary: true,
      traits: [
        { name: "Mente Fragmentada pela Voz", desc: "Imune a leitura de pensamentos ou obrigação de dizer a verdade; Vantagem em Concentração." },
        { name: "Resistência à Magia", desc: "Vantagem em TR contra magias." },
        { name: "Resistência Lendária (3/Dia)", desc: "3/Dia (2/Dia p/ 4–5 PJs)." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "3 Estilete de Tinta Copista ou 2 ataques e conjura 1 magia de sua Conjuração ou armazenada via Devolução do Escriba." },
        { name: "Estilete de Tinta Copista", atkBonus: 13, reach: "36 m", dmg: "25 (4d8+7)", dmgType: "energia/psíquico", desc: "+13, 36 m, 25 (4d8+7) energia/psíquico, ignora meia cobertura e apaga Reação em falha de TR INT CD 19." },
        { name: "Devolução do Escriba", desc: "Conjura 1 magia ou habilidade sobrenatural armazenada pela Pena do Copista usando CD 19 / +13 sem gastar espaço (consome a página)." },
        { name: "Grimório das Eras Roubadas (Recarga 5–6)", desc: "Dispara 2 magias de 3º a 5º círculo simultaneamente (das transcritas ou acervo: Bola de Fogo 5º, Relâmpago 5º, Cone de Frio, Imobilizar Pessoa 5º ou Passo Dimensional — CD 19)." }
      ],
      spellcasting: { attr: "INT", dc: 19, atk: 13, atWill: ["Mãos Mágicas", "Raio de Gelo", "Zombaria Perversa"], perDay: { "3": ["Contramágica (5º nv.)", "Dissipar Magia", "Escudo Arcano", "Passo Nebuloso"], "2": ["Invisibilidade Maior", "Muralha de Energia", "Desintegrar", "Telecinese"], "1": ["Palavra de Poder: Atordoar", "Corrente de Relâmpagos", "Teleporte"] } },
      bonusActions: [{ name: "Folhear o Caos", desc: "Teleporta até 12 m trocando de lugar com 1 Golem de Páginas ou para junto de 1 Pilar de Transcrição, criando nuvem de 3 m de papel cortante (2d6 cortante) na origem." }],
      reactions: [{ name: "Pena do Copista — Verbo Transcrever (1/Rodada)", desc: "Quando vê criatura em 36 m conjurar magia ≤ 7º círculo ou habilidade mágica/sobrenatural, transcreve numa página flutuante (armazena até 4). Contrajogada: obscuridade pesada, cobertura total, cegueira ou ataques puramente marciais/armas de fogo/detonação." }],
      legendary: {
        count: 3, desc: "3/rodada (2 p/ 4–5 PJs).",
        actions: [
          { name: "Voo do Erudito", cost: 1, desc: "Move metade voando sem AdO." },
          { name: "Traço de Pena", cost: 1, desc: "1 Estilete de Tinta Copista." },
          { name: "Recitar Página Roubada", cost: 2, desc: "Usa Devolução do Escriba (≤ 5º círculo) — ou ativa 1 Pilar de Transcrição para curar 30 PV de si ou de um Golem." }
        ]
      },
      extraction: {
        skill: "Arcanismo", dc: 17, minutes: 10,
        drops: [{ id: "odc_mat_pergaminho_transcricao_primordial", name: "Pergaminho de Transcrição Primordial", qty: 3, weightKg: 0.25, valuePo: 400, desc: "Melhorias e evoluções Grau 5 de focos/grimórios." }],
        loot: [
          { id: "odc_magic_pena_copista_eras", name: "Pena do Copista das Eras", qty: 1, magicItemId: "odc_magic_pena_copista_eras", desc: "Foco Lendário / Grau 5 de Balthazar Orlov." },
          { id: "odc_magic_manto_observatorio_fraturado", name: "Manto do Observatório Fraturado", qty: 1, magicItemId: "odc_magic_manto_observatorio_fraturado", desc: "Manto Lendário / Grau 4–5 de Balthazar Orlov." },
          { id: "odc_key_mapa_coracao_terra", name: "Mapa do Coração da Terra (Página Selada de Balthazar)", qty: 1, desc: "Item-Chave de Aventura." }
        ]
      }
    })
  ]);
})(window);
