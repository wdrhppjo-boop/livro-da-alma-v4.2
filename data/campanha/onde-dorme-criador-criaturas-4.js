/* ============================================================================
   LIVRO DA ALMA v8.15.0 — CAMPANHA: ONDE DORME O CRIADOR (CRIATURAS 4/4)
   Arquivo: data/campanha/onde-dorme-criador-criaturas-4.js
   Fonte: "Campanha: Onde dorme o Criador"
   Escopo: Interlúdio IV (7) + Capítulo 5 (9) = 16 criaturas.
   ============================================================================ */
(function (global) {
  "use strict";
  const M = global.LIVRO_ALMA_MONSTROS;
  if (!M || typeof M.registerCampaignMonsters !== "function") return;

  const SRC = "Campanha: Onde dorme o Criador";
  const c = (o) => Object.assign({ source: SRC, isCampaign: true, speed: "9 m", languages: "Comum" }, o);

  M.registerCampaignMonsters([
    /* --- INTERLÚDIO IV — O VOTO DAS SETE NAÇÕES (7) --- */
    c({
      id: "odc_sombra_ciclo_apagado", name: "Sombra de Ciclo Apagado", size: "Médio", type: "Morto-Vivo", tag: "Aberração — Eco Temporal de Nanquim (Ecos do Núcleo Selado)", alignment: "Caótico e Mau",
      cr: "13", xp: 10000, ac: 18, acNote: "Vulto de Tinta", hp: 195, hpFormula: "26d8+78", speed: "12 m, Voo 12 m (pairar)", initBonus: 9,
      attrs: { FOR: 12, DES: 20, CON: 16, INT: 18, SAB: 16, CAR: 18 }, saves: { DES: 9, INT: 8, SAB: 7 },
      immunities: ["Necrótico", "Psíquico", "Veneno"], conditionImmunities: ["Amedrontado", "Enfeitiçado", "Agarrado", "Impedido", "Exaustão"],
      resistances: ["Fogo", "Frio", "Relâmpago", "Físico não-mágico"], senses: "Visão no Escuro 36 m", languages: "Entende todos os idiomas que conhecia em ciclos apagados",
      habitats: ["Masmorra", "Subterrâneo", "Planar"], chapter: "Interlúdio IV — O Voto das Sete Nações",
      traits: [
        { name: "Movimento Incorpóreo", desc: "Move-se através de criaturas e objetos sólidos como terreno difícil." },
        { name: "Eco de Morte Passada", desc: "Ao acertar, sussurra uma morte de ciclo anterior: TR SAB CD 17 ou o alvo tem Desvantagem em sua próxima jogada de ataque ou TR." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "3 Lâminas do Ciclo Perdido." },
        { name: "Lâmina do Ciclo Perdido", atkBonus: 9, reach: "3 m", dmg: "22 (4d8+4)", dmgType: "necrótico/psíquico", desc: "+9, 3 m, 22 (4d8+4) necrótico/psíquico." },
        { name: "Grito do Reset (Recarga 5–6)", desc: "Esfera 9 m: TR INT CD 18 ou 40 (9d8) psíquico e Atordoado até o fim do próximo turno." }
      ],
      extraction: { skill: "Arcanismo", dc: 17, minutes: 10, drops: [{ id: "odc_mat_fragmento_ciclo_apagado", name: "Fragmento de Ciclo Apagado", qty: 2, weightKg: 0.25, valuePo: 500, desc: "Reagente supremo Grau 5 para evoluções finais e rituais de Xamã." }] }
    }),
    c({
      id: "odc_inquisidor_psiquico_illithid", name: "Inquisidor Psíquico Illithid", size: "Médio", type: "Aberração", tag: "Illithid Caçador de Mentes — Colmeia da Fenda & Littlewing", alignment: "Leal e Mau",
      cr: "14", xp: 11500, ac: 18, acNote: "Armadura Psíquica", hp: 210, hpFormula: "28d8+84", speed: "9 m, Voo 9 m (pairar)", initBonus: 8,
      attrs: { FOR: 12, DES: 18, CON: 16, INT: 22, SAB: 18, CAR: 18 }, saves: { CON: 8, INT: 11, SAB: 9, CAR: 9 },
      resistances: ["Psíquico", "Energia"], senses: "Visão Verdadeira 24 m", languages: "Subterrâneo, Qualicomum, Telepatia 36 m",
      habitats: ["Subterrâneo", "Masmorra", "Urbano"], chapter: "Interlúdio IV — O Voto das Sete Nações", isLegendary: true,
      traits: [
        { name: "Resistência à Magia", desc: "Vantagem em TR contra magias." },
        { name: "Resistência Lendária (2/Dia)", desc: "Se falhar em um TR, pode escolher passar." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "3 ataques de Lâmina Psíquica ou Seta Neural." },
        { name: "Lâmina Psíquica", atkBonus: 11, reach: "1,5 m", dmg: "24 (4d8+6)", dmgType: "psíquico", desc: "+11, 1,5 m, 24 (4d8+6) psíquico + apaga Reação." },
        { name: "Seta Neural", atkBonus: 11, reach: "36 m", dmg: "26 (4d10+4)", dmgType: "psíquico/energia", desc: "+11, 36 m, 26 (4d10+4) psíquico/energia." },
        { name: "Tentáculos", atkBonus: 11, reach: "1,5 m", dmg: "25 (4d8+7)", dmgType: "psíquico", desc: "+11, 25 (4d8+7) psíquico, Agarrado CD 19 e TR INT CD 19 ou Atordoado." },
        { name: "Ruptura Sináptica (Recarga 5–6)", desc: "Cone 18 m: TR INT CD 19 ou 45 (10d8) psíquico, Atordoado 1 min e perde Concentração." }
      ],
      spellcasting: { attr: "INT", dc: 19, atk: 11, perDay: { "2": ["Contramágica (5º nv.)", "Dissipar Magia", "Dominar Pessoa", "Passo Nebuloso"] } },
      extraction: { skill: "Arcanismo", altSkill: "Medicina", dc: 17, minutes: 10, drops: [{ id: "odc_mat_nucleo_sinaptico_illithid", name: "Núcleo Sináptico Illithid", qty: 2, weightKg: 0.25, valuePo: 480, desc: "Reagente supremo Grau 5 para escudos mentais e poções psíquicas." }] }
    }),
    c({
      id: "odc_golem_mitril_rasurado", name: "Golem de Mitril Rasurado", size: "Grande", type: "Construto", tag: "Fera Rasurada de Mitril — Buldenford", alignment: "Sem Alinhamento",
      cr: "14", xp: 11500, ac: 20, acNote: "Mitril Rúnico & Nanquim", hp: 250, hpFormula: "24d10+118", initBonus: 2,
      attrs: { FOR: 24, DES: 14, CON: 20, INT: 6, SAB: 12, CAR: 6 }, saves: { FOR: 12, CON: 10 },
      immunities: ["Fogo", "Veneno", "Psíquico"], conditionImmunities: ["Amedrontado", "Enfeitiçado", "Envenenado", "Exaustão", "Paralisado"],
      resistances: ["Energia", "Necrótico", "Físico não-mágico"], senses: "Visão no Escuro 36 m", languages: "—",
      habitats: ["Urbano", "Masmorra"], chapter: "Interlúdio IV — O Voto das Sete Nações",
      traits: [
        { name: "Absorção Arcana", desc: "Magias de 3º círculo ou menor que o tenham como alvo falham automaticamente." },
        { name: "Tinta Instável (Morte)", desc: "Raio 4,5 m: TR DES CD 17 ou 22 (5d8) necrótico e Cego 1 turno." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "3 Martelos de Mitril Negro." },
        { name: "Martelo de Mitril Negro", atkBonus: 12, reach: "3 m", dmg: "22 (3d10+6) cont. + 7 (2d6) necr.", dmgType: "contundente/necrótico", desc: "+12, 3 m, 22 (3d10+6) contundente + 7 (2d6) necrótico; TR FOR CD 19 ou empurrado 3 m e Caído." },
        { name: "Pulso Anulador (Recarga 5–6)", desc: "Raio 6 m: TR CON CD 18 ou 36 (8d8) energia/necrótico e dissipa 1 magia de até 5º círculo." }
      ],
      reactions: [{ name: "Inversão Breve (Recarga 5–6)", desc: "Reduz dano à metade e converte metade em PV Temp." }],
      extraction: { skill: "Artífice", altSkill: "Arcanismo", dc: 17, minutes: 10, drops: [{ id: "odc_mat_lingote_mitril_primordial", name: "Lingote de Mitril Primordial", qty: 2, weightKg: 8, valuePo: 550, desc: "Reagente supremo Grau 5 para armaduras +3, escudos anti-magia e armas lendárias." }] }
    }),
    c({
      id: "odc_arquiescriba_nucleo", name: "Arquiescriba do Núcleo", size: "Médio", type: "Humanoide", tag: "Mestre dos Quatro Verbos Menores — Guarda de Elite de Zaratrusta", alignment: "Leal e Mau",
      cr: "15", xp: 13000, ac: 18, acNote: "21 c/ Armadura Arcana", hp: 225, hpFormula: "30d8+90", speed: "9 m, Voo 9 m", initBonus: 8,
      attrs: { FOR: 12, DES: 16, CON: 16, INT: 22, SAB: 18, CAR: 18 }, saves: { CON: 8, INT: 11, SAB: 9, CAR: 9 },
      resistances: ["Energia", "Necrótico", "Psíquico"], senses: "Visão Verdadeira 18 m", languages: "Comum, Escrita Nyrmniana",
      habitats: ["Masmorra", "Urbano"], chapter: "Interlúdio IV — O Voto das Sete Nações", isLegendary: true,
      traits: [
        { name: "Resistência à Magia", desc: "Vantagem em TR contra magias." },
        { name: "Resistência Lendária (2/Dia)", desc: "Se falhar em um TR, pode escolher passar." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "3 Lanças de Tinta Primordial ou 2 ataques + magia." },
        { name: "Lança de Tinta Primordial", atkBonus: 11, reach: "36 m", dmg: "26 (4d10+4)", dmgType: "energia/necrótico", desc: "+11, 36 m, 26 (4d10+4) energia/necrótico." },
        { name: "Sentença da Rasura (Recarga 5–6)", desc: "Esfera 6 m em 30 m: TR INT CD 19 ou 45 (10d8) psíquico/necrótico e 1 magia benéfica ≤ 6º nv. no alvo é apagada." }
      ],
      spellcasting: { attr: "INT", dc: 19, atk: 11, perDay: { "2": ["Contramágica (6º nv.)", "Dissipar Magia", "Muralha de Energia", "Passo Nebuloso"], "1": ["Desintegrar", "Palavra de Poder: Dor"] } },
      reactions: [{ name: "Edição Defensiva", desc: "Impõe Desvantagem em 1 ataque ou obriga rerrolagem com -1d6 em 1 TR bem-sucedido a até 18 m." }],
      extraction: { skill: "Arcanismo", dc: 18, minutes: 10, drops: [{ id: "odc_mat_tinta_nucleo_selado", name: "Tinta do Núcleo Selado", qty: 2, weightKg: 0.25, valuePo: 550, desc: "Reagente supremo Grau 5 para evoluções finais e poções épicas." }] }
    }),
    c({
      id: "odc_tita_automato_rasurado", name: "Titã-Autômato Rasurado", size: "Imenso", type: "Construto", tag: "Fera Rasurada de Cerco — Buldenford & Alamelon", alignment: "Sem Alinhamento",
      cr: "16", xp: 15000, ac: 20, acNote: "Blindagem de Mitril & Bronze Negro", hp: 330, hpFormula: "24d12+174", speed: "12 m", initBonus: 4,
      attrs: { FOR: 26, DES: 12, CON: 24, INT: 5, SAB: 14, CAR: 5 }, saves: { FOR: 13, CON: 12, SAB: 7 },
      immunities: ["Fogo", "Veneno", "Psíquico"], conditionImmunities: ["Amedrontado", "Enfeitiçado", "Envenenado", "Exaustão", "Paralisado"],
      resistances: ["Frio", "Relâmpago", "Necrótico", "Físico não-mágico"], senses: "Visão no Escuro 36 m", languages: "—",
      habitats: ["Urbano", "Masmorra"], chapter: "Interlúdio IV — O Voto das Sete Nações", isLegendary: true,
      traits: [
        { name: "Fraqueza Riscada", desc: "Imune ao 1º elemento mais usado contra ele na rodada anterior." },
        { name: "Sangue de Tinta", desc: "Crítico ou falha por 5+ na Barragem impõe 1 nível de Exaustão (2024)." },
        { name: "Tinta Instável (Morte)", desc: "Raio 6 m, TR DES CD 18 ou 6d8 necrótico e Cego 1 turno." },
        { name: "Resistência Lendária (3/Dia)", desc: "Se falhar em um TR, pode escolher passar." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Esmagamentos Sísmicos + 1 Canhão de Éter Rasurado." },
        { name: "Esmagamento Sísmico", atkBonus: 13, reach: "4,5 m", dmg: "26 (3d12+7) cont. + 10 (3d6) necr.", dmgType: "contundente/necrótico", desc: "+13, 4,5 m, 26 (3d12+7) contundente + 10 (3d6) necrótico, TR FOR CD 20 ou Caído." },
        { name: "Canhão de Éter Rasurado", atkBonus: 12, reach: "45 m", dmg: "28 (5d8+6)", dmgType: "energia", desc: "+12, 45 m, 28 (5d8+6) energia." },
        { name: "Barragem Total (Recarga 5–6)", desc: "Cone 18 m: TR DES CD 20 ou 58 (13d8) fogo frio/trovejante e empurrado 4,5 m." }
      ],
      legendary: {
        count: 3, desc: "3/rodada.",
        actions: [
          { name: "Avanço Imparável", cost: 1, desc: "Move metade do deslocamento sem AdO." },
          { name: "Disparo de Canhão", cost: 1, desc: "1 Canhão de Éter Rasurado." },
          { name: "Tremor de Cerco", cost: 2, desc: "Raio 6 m, TR FOR CD 20 ou 4d8 contundente e Caído." }
        ]
      },
      extraction: { skill: "Artífice", altSkill: "Arcanismo", dc: 18, minutes: 10, drops: [{ id: "odc_mat_nucleo_tita_mitril", name: "Núcleo de Titã de Mitril", qty: 2, weightKg: 12, valuePo: 600, desc: "Reagente supremo Grau 5 para armas, armaduras +3 e munições lendárias." }] }
    }),
    c({
      id: "odc_cerebro_anciao_fenda", name: "Cérebro Ancião da Fenda", size: "Enorme", type: "Aberração", tag: "Líder da Invasão Illithid — Continente Devastado", alignment: "Leal e Mau",
      cr: "18", xp: 20000, ac: 16, acNote: "Escudo Telecinético Constante — 19 c/ barreira", hp: 340, hpFormula: "28d12+158 (285 PV p/ 4–5 PJs)", speed: "3 m, Voo 9 m (pairar)", initBonus: 8,
      attrs: { FOR: 16, DES: 16, CON: 20, INT: 26, SAB: 20, CAR: 22 }, saves: { CON: 11, INT: 14, SAB: 11, CAR: 12 },
      immunities: ["Psíquico"], conditionImmunities: ["Amedrontado", "Enfeitiçado", "Caído"],
      resistances: ["Energia", "Frio", "Relâmpago"], senses: "Visão Verdadeira 36 m, Telepatia 8 km", languages: "Subterrâneo, Qualicomum, Telepatia 8 km",
      habitats: ["Subterrâneo", "Masmorra", "Planar"], chapter: "Interlúdio IV — O Voto das Sete Nações", isBoss: true, isLegendary: true,
      traits: [
        { name: "Consciência da Colmeia", desc: "Aliados Illithids em 36 m têm Vantagem em ataques e imunidade a surpresa." },
        { name: "Elo Psíquico", desc: "Criaturas atingidas por Explosão Mental ficam ligadas telepaticamente, sofrendo 2d6 psíquico sempre que falham em TR INT." },
        { name: "Resistência à Magia", desc: "Vantagem em TR contra magias." },
        { name: "Resistência Lendária (3/Dia)", desc: "Se falhar em um TR, pode escolher passar." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "3 Tentáculo Psíquico ou 2 Raios da Fenda + 1 magia." },
        { name: "Tentáculo Psíquico", atkBonus: 14, reach: "9 m", dmg: "24 (3d10+8)", dmgType: "contundente/psíquico", desc: "+14, 9 m, 24 (3d10+8) contundente/psíquico, Agarrado CD 20." },
        { name: "Raio da Fenda", atkBonus: 14, reach: "36 m", dmg: "27 (5d8+5)", dmgType: "psíquico/energia", desc: "+14, 36 m, 27 (5d8+5) psíquico/energia." },
        { name: "Explosão Mental da Colmeia (Recarga 5–6)", desc: "Esfera 18 m: TR INT CD 20 ou 54 (12d8) psíquico e Atordoado 1 min, repete TR no fim do turno." }
      ],
      spellcasting: { attr: "INT", dc: 20, atk: 14, perDay: { "3": ["Contramágica (6º nv.)", "Dissipar Magia", "Muralha de Energia"], "1": ["Dominar Monstro", "Enfraquecer o Intelecto", "Inverter a Gravidade"] } },
      legendary: {
        count: 3, desc: "3/rodada.",
        actions: [
          { name: "Pulso Telecinético", cost: 1, desc: "Empurra alvo 4,5 m e 2d8 energia." },
          { name: "Ordem da Colmeia", cost: 1, desc: "2 Illithids atacam por Reação." },
          { name: "Romper Mente", cost: 2, desc: "Alvo em 36 m faz TR INT CD 20 ou sofre 36 (8d8) psíquico e perde Concentração e Reação." }
        ]
      },
      extraction: {
        skill: "Arcanismo", altSkill: "Medicina", dc: 18, minutes: 10,
        drops: [{ id: "odc_mat_cortex_fenda_cosmica", name: "Córtex da Fenda Cósmica", qty: 3, weightKg: 0.5, valuePo: 650, desc: "Reagente supremo Grau 5 para evoluções finais." }],
        loot: [{ id: "odc_magic_diadema_barreira_zunistra", name: "Diadema da Barreira de Zunistra", qty: 1, magicItemId: "odc_magic_diadema_barreira_zunistra", desc: "Item Lendário / Grau 5 forjado da barreira cósmica." }]
      }
    }),
    c({
      id: "odc_dragao_cinza_anciao_rasurado", name: "Dragão de Cinza Ancião Rasurado", size: "Imenso", type: "Dragão", tag: "Dragão Ancião Corrompido pela Rasura — Sabotagem em Vermillion", alignment: "Caótico e Mau",
      cr: "19", xp: 22000, ac: 21, hp: 385, hpFormula: "22d20+154 (320 PV p/ 4–5 PJs)", speed: "12 m, Voo 24 m, Escavação 12 m", initBonus: 8,
      attrs: { FOR: 26, DES: 12, CON: 26, INT: 16, SAB: 16, CAR: 20 }, saves: { DES: 7, CON: 13, SAB: 9, CAR: 11 },
      immunities: ["Fogo", "Necrótico"], conditionImmunities: ["Amedrontado", "Enfeitiçado"], resistances: ["Ácido", "Veneno", "Físico não-mágico"],
      senses: "Percepção às Cegas 18 m", languages: "Comum, Dracônico",
      habitats: ["Deserto", "Montanha"], chapter: "Interlúdio IV — O Voto das Sete Nações", isBoss: true, isLegendary: true,
      traits: [
        { name: "Sangue de Tinta", desc: "Crítico ou falha por 5+ no Sopro impõe 1 nível de Exaustão (2024)." },
        { name: "Fraqueza Riscada", desc: "Imune ao elemento mais usado contra ele na rodada anterior." },
        { name: "Tinta Instável (Morte)", desc: "Raio 6 m, TR DES CD 19 ou 6d8 necrótico e Cego 1 turno." },
        { name: "Resistência Lendária (3/Dia)", desc: "Se falhar em um TR, pode escolher passar." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "1 Mordida + 2 Garras." },
        { name: "Mordida", atkBonus: 14, reach: "4,5 m", dmg: "24 (2d12+8) perf. + 14 (4d6) fogo frio/necr.", dmgType: "perfurante/necrótico", desc: "+14, 4,5 m, 24 (2d12+8) perfurante + 14 (4d6) fogo frio/necrótico." },
        { name: "Garras", atkBonus: 14, reach: "3 m", dmg: "18 (2d8+8)", dmgType: "cortante", desc: "+14, 3 m, 18 (2d8+8) cortante." },
        { name: "Sopro de Cinza e Nanquim (Recarga 5–6)", desc: "Cone 24 m: TR CON CD 21 ou 72 (16d8) fogo frio/necrótico e Cego 1 turno, metade sem cegueira em sucesso." }
      ],
      legendary: {
        count: 3, desc: "3/rodada.",
        actions: [
          { name: "Golpe de Cauda", cost: 1, desc: "+14, 6 m, 20 (2d10+8) contundente e Caído." },
          { name: "Fagulha de Rasura", cost: 1, desc: "Apaga 1 magia ≤ 4º nv. em 18 m." },
          { name: "Bater de Asas", cost: 2, desc: "Raio 6 m, TR DES CD 21 ou 18 (2d8+8) contundente e Caído, voa metade." }
        ]
      },
      extraction: { skill: "Natureza", altSkill: "Arcanismo", dc: 18, minutes: 10, drops: [{ id: "odc_mat_escama_dragao_anciao_rasurado", name: "Escama de Dragão Ancião Rasurado", qty: 4, weightKg: 8, valuePo: 600, desc: "Reagente supremo Grau 5 para armaduras +3 e evoluções finais." }] }
    }),

    /* --- CAPÍTULO 5 — ONDE DORME O CRIADOR (9) --- */
    c({
      id: "odc_cavaleiro_tinta_abissal", name: "Cavaleiro da Tinta Abissal", size: "Médio", type: "Morto-Vivo", tag: "Humanoide — Eco Blindado de Ciclos Passados", alignment: "Leal e Mau",
      cr: "14", xp: 11500, ac: 20, acNote: "Placas de Obsidiana & Nanquim", hp: 228, hpFormula: "24d8+120", speed: "12 m", initBonus: 7,
      attrs: { FOR: 22, DES: 16, CON: 20, INT: 14, SAB: 16, CAR: 18 }, saves: { FOR: 11, CON: 10, SAB: 8, CAR: 9 },
      resistances: ["Fogo", "Frio", "Relâmpago", "Físico não-mágico"], immunities: ["Necrótico", "Veneno"],
      conditionImmunities: ["Amedrontado", "Enfeitiçado", "Envenenado", "Exaustão"], senses: "Visão Verdadeira 18 m",
      habitats: ["Masmorra", "Subterrâneo"], chapter: "Cap. 5 — Onde Dorme o Criador (Ep. 16)",
      traits: [
        { name: "Lâmina de Memória Cortada", desc: "Ignora resistência a cortante e, 1/turno, força TR INT CD 18 ou o alvo perde Reação e sofre Desvantagem no próximo TR de Concentração." },
        { name: "Determinação do Selo", desc: "Ao cair a 0 PV pela 1ª vez sem dano radiante/crítico, TR CON CD 15 para permanecer com 1 PV e explodir em 3 m (3d8 necrótico)." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "3 Espada Bastarda de Nanquim ou 2 ataques e Avanço de Rasura." },
        { name: "Espada Bastarda de Nanquim", atkBonus: 11, reach: "1,5 m", dmg: "15 (2d8+6) cort. + 14 (4d6) necr./psíq.", dmgType: "cortante/necrótico", desc: "+11, 1,5 m, 15 (2d8+6) cortante + 14 (4d6) necrótico/psíquico." },
        { name: "Avanço de Rasura (Recarga 5–6)", desc: "Teleporta até 9 m numa linha de tinta através de inimigos: TR DES CD 19 ou 36 (8d8) necrótico e Caído." }
      ],
      reactions: [{ name: "Aparar do Ciclo", desc: "+5 à CA contra 1 ataque corpo a corpo; se errar, desfere 1 golpe de Espada Bastarda." }],
      extraction: { skill: "Arcanismo", altSkill: "Artífice", dc: 17, minutes: 10, drops: [{ id: "odc_mat_tinta_primeiro_ciclo", name: "Tinta do Primeiro Ciclo", qty: 2, weightKg: 0.25, valuePo: 550, desc: "Reagente supremo Grau 5 para armas/armaduras lendárias." }] }
    }),
    c({
      id: "odc_beemote_tectonico_rasurado", name: "Beemote Tectônico Rasurado", size: "Imenso", type: "Elemental", tag: "Monstruosidade — Fera Rasurada Magmática", alignment: "Sem Alinhamento",
      cr: "16", xp: 15000, ac: 19, acNote: "Crosta de Basalto & Tinta", hp: 348, hpFormula: "24d12+192", speed: "12 m, Escavação 12 m", initBonus: 4,
      attrs: { FOR: 26, DES: 10, CON: 26, INT: 5, SAB: 14, CAR: 6 }, saves: { FOR: 13, CON: 13, SAB: 7 },
      immunities: ["Fogo", "Veneno"], conditionImmunities: ["Amedrontado", "Enfeitiçado", "Envenenado", "Exaustão", "Caído", "Petrificado"],
      resistances: ["Frio", "Necrótico", "Físico não-mágico"], senses: "Sentido Sísmico 36 m", languages: "—",
      habitats: ["Subterrâneo", "Montanha", "Masmorra"], chapter: "Cap. 5 — Onde Dorme o Criador (Ep. 16)", isLegendary: true,
      traits: [
        { name: "Margem Estendida", desc: "+3 m alcance nos punhos sísmicos e derruba Caído em TR FOR CD 21." },
        { name: "Sangue de Tinta", desc: "Crítico ou falha por 5+ na Erupção impõe 1 nível de Exaustão (2024)." },
        { name: "Corpo de Magma e Nanquim", desc: "Quem o atinge a 1,5 m sofre 10 (3d6) fogo/necrótico." },
        { name: "Tinta Instável (Morte)", desc: "Raio 6 m: TR DES CD 19 ou 36 (8d8) fogo/necrótico e Cego 1 turno." },
        { name: "Resistência Lendária (3/Dia)", desc: "Se falhar em um TR, pode escolher passar." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "2 Punhos Tectônicos + 1 Arremesso de Rocha Fundida." },
        { name: "Punho Tectônico", atkBonus: 13, reach: "6 m", dmg: "26 (3d12+8) cont. + 10 (3d6) fogo/necr.", dmgType: "contundente/fogo", desc: "+13, 6 m, 26 (3d12+8) contundente + 10 (3d6) fogo/necrótico, empurrado 4,5 m em TR FOR CD 21." },
        { name: "Arremesso de Rocha Fundida", atkBonus: 13, reach: "36 m", dmg: "30 (4d10+8)", dmgType: "contundente/fogo", desc: "+13, 36 m, 30 (4d10+8) cont./fogo, raio 3 m." },
        { name: "Erupção da Fissura (Recarga 5–6)", desc: "Esfera 9 m: TR CON CD 21 ou 54 (12d8) fogo/trovejante, empurrado 4,5 m e Caído; metade em sucesso." }
      ],
      legendary: {
        count: 3, desc: "3/rodada.",
        actions: [
          { name: "Tremor", cost: 1, desc: "TR DES CD 20 em 6 m ou Caído." },
          { name: "Golpe Tectônico", cost: 1, desc: "1 Punho Tectônico." },
          { name: "Fenda de Magma", cost: 2, desc: "Linha de 12×1,5 m de magma por 2 rodadas (22 [5d8] fogo TR DES CD 20 metade)." }
        ]
      },
      extraction: { skill: "Natureza", altSkill: "Artífice", dc: 18, minutes: 10, drops: [{ id: "odc_mat_nucleo_tectonico_primordial", name: "Núcleo Tectônico Primordial", qty: 2, weightKg: 10, valuePo: 600, desc: "Reagente supremo Grau 5 resistente a magma e rasura temporal." }] }
    }),
    c({
      id: "odc_arauto_primeiro_ciclo", name: "CHEFE (Ep. 16): Arauto do Primeiro Ciclo", size: "Grande", type: "Morto-Vivo", tag: "Aberração — Campeão Caído do 1º Ciclo Apagado", alignment: "Leal e Mau",
      cr: "18", xp: 20000, ac: 21, acNote: "Armadura Tectônica de Nanquim & Escudo Rúnico", hp: 370, hpFormula: "28d10+216 (310 PV p/ 4–5 PJs)", speed: "12 m, Voo 15 m (asas de páginas)", initBonus: 10,
      attrs: { FOR: 24, DES: 18, CON: 24, INT: 18, SAB: 20, CAR: 22 }, saves: { FOR: 13, CON: 13, INT: 10, SAB: 11, CAR: 12 },
      skills: { Arcanismo: 10, Atletismo: 13, Intimidação: 12, Percepção: 11 },
      immunities: ["Fogo", "Necrótico", "Psíquico", "Veneno"], conditionImmunities: ["Amedrontado", "Enfeitiçado", "Envenenado", "Exaustão"],
      resistances: ["Frio", "Relâmpago", "Energia", "Físico não-mágico"], senses: "Visão Verdadeira 36 m", languages: "Todas",
      habitats: ["Subterrâneo", "Masmorra"], chapter: "Cap. 5 — Onde Dorme o Criador (Ep. 16)", isBoss: true, isLegendary: true,
      traits: [
        { name: "Eco dos Heróis Esquecidos", desc: "Causa +7 (2d6) psíquico extra em críticos contra portadores dos Livros da Alma." },
        { name: "Aura do Primeiro Reset", desc: "Criaturas hostis a até 4,5 m sofrem -2 em TRs contra escrita/tinta e não recuperam mais de 20 PV por turno." },
        { name: "Resistência à Magia", desc: "Vantagem em TR contra magias." },
        { name: "Resistência Lendária (3/Dia)", desc: "3/Dia (2/Dia p/ 4–5 PJs)." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "3 Lâmina do Primeiro Ciclo ou Raio de Tinta Primordial (pode substituir 1 por magia ou 2 por Sentença do Portão)." },
        { name: "Lâmina do Primeiro Ciclo", atkBonus: 13, reach: "3 m", dmg: "20 (2d12+7) cort. + 18 (4d8) necr./energ.", dmgType: "cortante/necrótico", desc: "+13, 3 m, 20 (2d12+7) cortante + 18 (4d8) necrótico/energia; TR CON CD 20 ou 1 Exaustão temporário (máx. 1/turno)." },
        { name: "Raio de Tinta Primordial", atkBonus: 12, reach: "36 m", dmg: "28 (5d8+6)", dmgType: "energia/psíquico", desc: "+12, 36 m, 28 (5d8+6) energia/psíquico e empurra 3 m." },
        { name: "Sentença do Portão (Recarga 5–6)", desc: "Cone 18 m: TR SAB CD 20 ou 63 (14d8) necrótico/psíquico, Atordoado 1 turno e 1 magia benéfica ≤ 6º nv. apagada." }
      ],
      spellcasting: { attr: "CAR", dc: 20, atk: 12, perDay: { "2": ["Contramágica (6º nv.)", "Dissipar Magia", "Passo Nebuloso", "Muralha de Fogo"], "1": ["Desintegrar", "Palavra de Poder: Dor", "Teleporte"] } },
      bonusActions: [
        { name: "Passo do Primeiro Ciclo (Recarga 4–6)", desc: "Teleporta 15 m deixando explosão de 3 m (TR DES CD 20 ou 21 [6d6] fogo/necrótico)." },
        { name: "Reescrever Ferimento", desc: "Transfere 1 condição ativa em si para criatura a 9 m (TR SAB CD 20 nega)." }
      ],
      reactions: [{ name: "Contra-Golpe da Rasura", desc: "Quando criatura em 18 m erra ataque contra o Arauto ou conjura cura, reduz metade da cura ou dispara 1 Raio de Tinta Primordial / 1 golpe de Lâmina se adjacente." }],
      legendary: {
        count: 3, desc: "3/rodada (2 p/ 4–5 PJs).",
        actions: [
          { name: "Voo do Carrasco", cost: 1, desc: "Move metade voando sem AdO." },
          { name: "Golpe do Primeiro Ciclo", cost: 1, desc: "1 Lâmina ou Raio." },
          { name: "Ecos da Queda", cost: 2, desc: "Até 2 alvos em 18 m fazem TR INT CD 20 ou sofrem 36 (8d8) psíquico e perdem Concentração e Reação." }
        ]
      },
      extraction: {
        skill: "Arcanismo", dc: 18, minutes: 10,
        drops: [{ id: "odc_mat_tinta_primeiro_ciclo", name: "Tinta do Primeiro Ciclo", qty: 3, weightKg: 0.25, valuePo: 550, desc: "Reagente supremo Grau 5." }],
        loot: [
          { id: "odc_magic_lamina_primeiro_ciclo", name: "Lâmina do Primeiro Ciclo", qty: 1, magicItemId: "odc_magic_lamina_primeiro_ciclo", desc: "Espada Lendária / Grau 5 do Arauto." },
          { id: "odc_magic_armadura_tectonica_nanquim", name: "Armadura Tectônica de Nanquim", qty: 1, magicItemId: "odc_magic_armadura_tectonica_nanquim", desc: "Armadura Lendária / Grau 5 do Arauto." }
        ]
      }
    }),
    c({
      id: "odc_sentinela_limiar", name: "Sentinela do Limiar", size: "Grande", type: "Construto", tag: "Estátua de Nanquim Petrificado", alignment: "Sem Alinhamento",
      cr: "15", xp: 13000, ac: 21, acNote: "Obsidiana Rúnica", hp: 262, hpFormula: "25d10+125", initBonus: 3,
      attrs: { FOR: 24, DES: 12, CON: 20, INT: 8, SAB: 14, CAR: 8 }, saves: { FOR: 12, CON: 10, SAB: 7 },
      resistances: ["Fogo", "Frio", "Relâmpago", "Energia", "Físico não-mágico"], immunities: ["Necrótico", "Psíquico", "Veneno"],
      conditionImmunities: ["Amedrontado", "Enfeitiçado", "Envenenado", "Exaustão", "Paralisado"], senses: "Visão Verdadeira 24 m", languages: "—",
      habitats: ["Subterrâneo", "Masmorra"], chapter: "Cap. 5 — Onde Dorme o Criador (Ep. 17)",
      traits: [
        { name: "Barreira de Soleira", desc: "Inimigos a até 3 m gastam o dobro do deslocamento para se afastar e não podem usar teleporte ≤ 4º círculo." },
        { name: "Tinta Instável (Morte)", desc: "Raio 4,5 m: TR DES CD 18 ou 27 (6d8) necrótico e Cego 1 turno." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "3 Alabarda do Selo." },
        { name: "Alabarda do Selo", atkBonus: 12, reach: "3 m", dmg: "20 (2d12+7) cort. + 14 (4d6) energ./necr.", dmgType: "cortante/energia", desc: "+12, 3 m, 20 (2d12+7) cortante + 14 (4d6) energia/necrótico; TR FOR CD 20 ou Caído e empurrado 3 m." },
        { name: "Decreto de Imobilidade (Recarga 5–6)", desc: "Cone 9 m: TR CON CD 19 ou 40 (9d8) energia/trovejante e Impedido até Atletismo CD 19." }
      ],
      reactions: [{ name: "Escudo do Ciclo", desc: "Quando aliado a 3 m é alvo de ataque ou magia, absorve metade do dano no lugar dele." }],
      extraction: { skill: "Arcanismo", altSkill: "Artífice", dc: 18, minutes: 10, drops: [{ id: "odc_mat_cristal_memoria_esquecida", name: "Cristal de Memória Esquecida", qty: 2, weightKg: 0.5, valuePo: 600, desc: "Reagente final Grau 5 para proteção contra os Quatro Verbos e elixires supremos." }] }
    }),
    c({
      id: "odc_eco_heroi_apagado", name: "Eco de Herói Apagado", size: "Médio", type: "Morto-Vivo", tag: "Aberração — Reflexo de Portador de Centelha", alignment: "Caótico e Mau",
      cr: "16", xp: 15000, ac: 20, acNote: "Armadura de Memória & Esquiva", hp: 255, hpFormula: "30d8+120", speed: "12 m, Voo 12 m (pairar)", initBonus: 10,
      attrs: { FOR: 20, DES: 20, CON: 18, INT: 16, SAB: 18, CAR: 18 }, saves: { FOR: 10, DES: 10, CON: 9, SAB: 9 },
      skills: { Acrobacia: 10, Furtividade: 10, Percepção: 9 },
      immunities: ["Necrótico", "Psíquico", "Veneno"], conditionImmunities: ["Amedrontado", "Enfeitiçado", "Envenenado", "Exaustão"],
      resistances: ["Fogo", "Frio", "Relâmpago", "Energia", "Físico não-mágico"], senses: "Visão Verdadeira 24 m", languages: "Comum",
      habitats: ["Subterrâneo", "Masmorra"], chapter: "Cap. 5 — Onde Dorme o Criador (Ep. 17)", isLegendary: true,
      traits: [
        { name: "Espelho do Grupo", desc: "Ignora resistência a dano físico e causa +7 (2d6) psíquico extra contra quem falhou em TR de SAB/INT na última rodada." },
        { name: "Movimento Espectral", desc: "Atravessa criaturas e obstáculos como terreno difícil." },
        { name: "Resistência Lendária (2/Dia)", desc: "Se falhar em um TR, pode escolher passar." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "3 Lâmina da Cicatriz ou Seta da Centelha Quebrada." },
        { name: "Lâmina da Cicatriz", atkBonus: 11, reach: "1,5 m", dmg: "18 (3d8+5) cort./energ. + 14 (4d6) psíq.", dmgType: "cortante/psíquico", desc: "+11, 1,5 m, 18 (3d8+5) cortante/energia + 14 (4d6) psíquico, perde Reação." },
        { name: "Seta da Centelha Quebrada", atkBonus: 11, reach: "36 m", dmg: "26 (4d10+4)", dmgType: "energia/necrótico", desc: "+11, 36 m, 26 (4d10+4) energia/necrótico." },
        { name: "Lamento do Reset (Recarga 5–6)", desc: "Esfera 6 m em 24 m: TR INT CD 19 ou 45 (10d8) psíquico/necrótico e Desvantagem em ataques e TRs até o fim do próximo turno." }
      ],
      bonusActions: [{ name: "Passo Rasurado", desc: "Teleporta 9 m e ganha +2 na CA até o início de seu próximo turno." }],
      extraction: { skill: "Arcanismo", dc: 18, minutes: 10, drops: [{ id: "odc_mat_cristal_memoria_esquecida", name: "Cristal de Memória Esquecida", qty: 2, weightKg: 0.5, valuePo: 600, desc: "Reagente final Grau 5." }] }
    }),
    c({
      id: "odc_arquiescriba_quatro_verbos", name: "Arquiescriba dos Quatro Verbos", size: "Médio", type: "Humanoide", tag: "Alto Clero do Núcleo", alignment: "Leal e Mau",
      cr: "16", xp: 15000, ac: 19, acNote: "22 c/ Armadura Arcana", hp: 240, hpFormula: "32d8+96", speed: "9 m, Voo 12 m", initBonus: 9,
      attrs: { FOR: 12, DES: 18, CON: 16, INT: 22, SAB: 18, CAR: 18 }, saves: { CON: 9, INT: 12, SAB: 10, CAR: 10 },
      skills: { Arcanismo: 18, História: 12, Percepção: 10 },
      resistances: ["Energia", "Necrótico", "Psíquico", "Físico não-mágico"], senses: "Visão Verdadeira 24 m", languages: "Todas",
      habitats: ["Subterrâneo", "Masmorra"], chapter: "Cap. 5 — Onde Dorme o Criador (Ep. 17)", isLegendary: true,
      traits: [
        { name: "Resistência à Magia", desc: "Vantagem em TR contra magias." },
        { name: "Resistência Lendária (2/Dia)", desc: "Se falhar em um TR, pode escolher passar." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "3 Estilete dos Quatro Verbos ou 2 ataques + magia." },
        { name: "Estilete dos Quatro Verbos", atkBonus: 12, reach: "36 m", dmg: "27 (5d8+5)", dmgType: "energia/psíquico", desc: "+12, 36 m, 27 (5d8+5) energia/psíquico e impõe 1 efeito: Escrever (puxa 3 m), Apagar (sem Reação), Reescrever (próxima cura pela metade) ou Transcrever (copia 1 resistência até o fim do turno)." },
        { name: "Parágrafo Supremo (Recarga 5–6)", desc: "Esfera 6 m em 30 m: TR INT CD 20 ou 54 (12d8) psíquico/necrótico, Atordoado 1 turno e dissipa 1 magia ≤ 6º nv." }
      ],
      spellcasting: { attr: "INT", dc: 20, atk: 12, perDay: { "3": ["Contramágica (6º nv.)", "Dissipar Magia", "Passo Nebuloso", "Escudo Arcano"], "2": ["Muralha de Energia", "Desintegrar"], "1": ["Palavra de Poder: Atordoar", "Esfera Prismática / Teleporte"] } },
      reactions: [{ name: "Edição de Emergência", desc: "Força rerrolagem com Desvantagem em 1 ataque ou TR bem-sucedido em 18 m, ou copia 1 magia ≤ 5º nv. para disparar na próxima Ação." }],
      extraction: { skill: "Arcanismo", dc: 18, minutes: 10, drops: [{ id: "odc_mat_tinta_nucleo_selado", name: "Tinta do Núcleo Selado", qty: 2, weightKg: 0.25, valuePo: 550, desc: "Reagente supremo Grau 5." }] }
    }),
    c({
      id: "odc_leviata_nanquim_primordial", name: "CHEFE (Ep. 17): Leviatã de Nanquim Primordial", size: "Imenso", type: "Aberração", tag: "Monstruosidade — Guardião do Limiar do Coração da Terra", alignment: "Caótico e Mau",
      cr: "20", xp: 25000, ac: 21, acNote: "Escamas de Obsidiana Líquida & Runas de Rasura", hp: 465, hpFormula: "30d20+150 (390 PV p/ 4–5 PJs)", speed: "12 m, Natação 24 m (tinta), Voo 15 m (pairar)", initBonus: 9,
      attrs: { FOR: 28, DES: 16, CON: 26, INT: 14, SAB: 18, CAR: 18 }, saves: { FOR: 15, CON: 14, INT: 8, SAB: 10, CAR: 10 },
      skills: { Atletismo: 15, Intimidação: 10, Percepção: 16 },
      immunities: ["Necrótico", "Psíquico", "Veneno", "Fogo"], conditionImmunities: ["Amedrontado", "Enfeitiçado", "Envenenado", "Exaustão", "Agarrado", "Impedido", "Caído", "Paralisado"],
      resistances: ["Frio", "Relâmpago", "Energia", "Físico não-mágico"], senses: "Visão Verdadeira 36 m, Sentido Sísmico 36 m", languages: "Entende todos, mas não fala",
      habitats: ["Subterrâneo", "Masmorra", "Aquático"], chapter: "Cap. 5 — Onde Dorme o Criador (Ep. 17)", isBoss: true, isLegendary: true,
      traits: [
        { name: "Maré de Ciclos Apagados", desc: "Iniciar turno no lago de tinta ou a 3 m do Leviatã causa 14 (4d6) necrótico/psíquico e limita cura a 25 PV/turno." },
        { name: "Fraqueza Riscada", desc: "Ao fim de cada rodada, torna-se Imune ao tipo elemental/energético que mais o feriu." },
        { name: "Sangue de Tinta", desc: "Crítico ou falha por 5+ no Dilúvio da Rasura impõe 1 nível de Exaustão (2024)." },
        { name: "Monstro de Cerco", desc: "Causa dano dobrado a objetos e estruturas." },
        { name: "Resistência à Magia", desc: "Vantagem em TR contra magias." },
        { name: "Resistência Lendária (3/Dia)", desc: "3/Dia (2/Dia p/ 4–5 PJs)." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "1 Mandíbula dos Ciclos + 1 Chicote de Tentáculos de Nanquim + 1 Varredura de Cauda (pode substituir 2 por Dilúvio da Rasura ou Engolir Memória)." },
        { name: "Mandíbula dos Ciclos", atkBonus: 15, reach: "4,5 m", dmg: "31 (4d10+9) perf. + 18 (4d8) necr.", dmgType: "perfurante/necrótico", desc: "+15, 4,5 m, 31 (4d10+9) perfurante + 18 (4d8) necrótico; alvo Grande ou menor fica Agarrado e Impedido (CD 22)." },
        { name: "Chicote de Tentáculos de Nanquim", atkBonus: 15, reach: "9 m", dmg: "25 (3d10+9) cont. + 14 (4d6) psíq.", dmgType: "contundente/psíquico", desc: "+15, 9 m, 25 (3d10+9) contundente + 14 (4d6) psíquico, puxa 4,5 m e apaga Reação." },
        { name: "Varredura de Cauda", atkBonus: 15, reach: "7,5 m", dmg: "27 (4d8+9)", dmgType: "contundente", desc: "+15, 7,5 m, 27 (4d8+9) contundente, TR FOR CD 22 ou empurrado 6 m e Caído." },
        { name: "Engolir Memória", desc: "Alvo Grande ou menor agarrado faz TR FOR CD 22 ou é engolido: Cego, Impedido, cobertura total externa, sofre 35 (10d6) necrótico/psíquico no início de cada turno do Leviatã e perde 1 espaço ≤ 4º círculo ou uso de habilidade em falha de TR INT CD 20 (45+ dano interno num turno força regurgitação em 3 m)." },
        { name: "Dilúvio da Rasura (Recarga 5–6)", desc: "Cone 24 m ou linha 30×4,5 m: TR CON CD 22 ou 72 (16d8) necrótico/energia, Cego 1 turno e dissipa magias ≤ 6º círculo." }
      ],
      bonusActions: [{ name: "Mergulho no Lago de Nanquim (Recarga 4–6)", desc: "Submerge e surge em qualquer ponto da tinta em 18 m sem AdO; criaturas a 4,5 m fazem TR DES CD 21 ou 18 (4d8) necrótico e Caídas." }],
      reactions: [{ name: "Inversão de Tinta (1/Rodada)", desc: "Reduz dano de ataque/magia de alvo único em 30 (4d10+8) e ganha metade desse valor em PV Temporários." }],
      legendary: {
        count: 3, desc: "3/rodada (2 p/ 4–5 PJs).",
        actions: [
          { name: "Deslize Abissal", cost: 1, desc: "Nada/voa metade sem AdO." },
          { name: "Chicotada de Tinta", cost: 1, desc: "1 Chicote ou Varredura de Cauda." },
          { name: "Maré dos Esquecidos", cost: 2, desc: "Inimigos em 18 m fazem TR INT CD 21 ou sofrem 31 (7d8) psíquico e deslocamento pela metade." }
        ]
      },
      extraction: {
        skill: "Arcanismo", dc: 18, minutes: 10,
        drops: [{ id: "odc_mat_coracao_nanquim_primordial", name: "Coração de Nanquim Primordial", qty: 3, weightKg: 1, valuePo: 800, desc: "Reagente final Grau 5 antes de Duque Zaratrusta." }],
        loot: [
          { id: "odc_magic_calice_memoria_intacta", name: "Cálice da Memória Intacta", qty: 1, magicItemId: "odc_magic_calice_memoria_intacta", desc: "Artefato Menor / Grau 5 do Vestíbulo." },
          { id: "odc_magic_escudo_vestibulo_selado", name: "Escudo do Vestíbulo Selado", qty: 1, magicItemId: "odc_magic_escudo_vestibulo_selado", desc: "Escudo Lendário / Grau 5." }
        ]
      }
    }),
    c({
      id: "odc_duque_zaratrusta_fase1", name: "CHEFE FINAL (Ep. 18 — Fase 1 / Base): Duque Zaratrusta, o Escriba Eterno", size: "Médio", type: "Celestial", tag: "Humanoide — Nyrmniano Primordial — Juventude Eterna — Escalável pelo Relógio de Absorção", alignment: "Neutro e Mau",
      cr: "24", xp: 62000, ac: 22, acNote: "Manto da Primeira Escrita", hp: 540, hpFormula: "40d8+360 (+100 Emp. / +200 Sob. / +300 Q.-Deus | -90 p/ 4–5 PJs)", speed: "12 m, Voo 18 m (pairar)", initBonus: 13,
      attrs: { FOR: 18, DES: 22, CON: 28, INT: 26, SAB: 22, CAR: 26 }, saves: { CON: 16, INT: 15, SAB: 13, CAR: 15 },
      skills: { Arcanismo: 22, História: 22, Intuição: 13, Percepção: 20, Persuasão: 15 },
      immunities: ["Necrótico", "Psíquico", "Veneno"], conditionImmunities: ["Amedrontado", "Enfeitiçado", "Envenenado", "Exaustão", "Paralisado", "Petrificado"],
      resistances: ["Fogo", "Frio", "Relâmpago", "Energia", "Físico não-mágico"], senses: "Visão Verdadeira 36 m", languages: "Todas (incluindo Escrita Primordial)",
      habitats: ["Subterrâneo", "Masmorra", "Planar"], chapter: "Cap. 5 — Onde Dorme o Criador (Ep. 18)", isBoss: true, isLegendary: true,
      traits: [
        { name: "Juventude Eterna", desc: "Não pode ser envelhecido nem morto por efeitos instantâneos não-divinos; ao atingir 0 PV na faixa 11+ pts do Relógio de Absorção, entra na Fase 2: Quase-Deus da Rasura." },
        { name: "Domínio dos Quatro Verbos Plenos", desc: "CD Base dos 4 Verbos: 20 (Base) / 21 (Empoderado 4–7) / 22 (Soberano 8–10) / 23 (Quase-Deus 11+)." },
        { name: "Resistência à Magia", desc: "Vantagem em TR contra magias." },
        { name: "Resistência Lendária (3/Dia)", desc: "3/Dia (4/Dia se Soberano 8+ pts; 2/Dia p/ 4–5 PJs)." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "3 Traço da Pena Primordial ou 2 ataques e usa 1 Verbo Pleno (na faixa Empoderado 4+ pts, pode combinar 2 Verbos Plenos diferentes no mesmo turno)." },
        { name: "Traço da Pena Primordial", atkBonus: 15, reach: "3 m ou 36 m", dmg: "31 (4d10+9) energ./necr. + 10 (3d6) psíq.", dmgType: "energia/necrótico", desc: "+15, alcance 3 m ou distância 36 m, 31 (4d10+9) energia/necrótico + 10 (3d6) psíquico, ignora cobertura e resistência a energia." },
        { name: "Verbo Escrever — Lei de Arena", desc: "Zona 9 m em 36 m até o próximo turno: Gravidade Escrita (derruba voadores, TR FOR ou Caído/Impedido), Chão de Lâminas (4d10 cortante/energia ao mover) ou Silêncio Absoluto (sem componentes verbais)." },
        { name: "Verbo Reescrever — Inversão de Realidade", desc: "Até 2 alvos em 36 m: TR SAB ou até o fim do próximo turno uma resistência/imunidade converte-se em Vulnerabilidade OU toda cura nele inverte em dano necrótico/radiante equivalente." },
        { name: "Verbo Transcrever — Roubo de Essência", desc: "Copia até 2 magias ≤ 8º círculo vistas em 36 m OU copia 1 habilidade passiva/talento de combate de um PJ (Aura de Proteção, Fúria, Ação Ardilosa) por 1 minuto sem concentração." }
      ],
      spellcasting: { attr: "INT", dc: 20, atk: 15, atWill: ["Dissipar Magia", "Passo Nebuloso", "Telecinese"], perDay: { "3": ["Contramágica (7º nv.)", "Muralha de Energia", "Desintegrar"], "1": ["Parar o Tempo", "Palavra de Poder: Atordoar", "Chuva de Meteoros (nanquim)"] } },
      bonusActions: [{ name: "Deslize entre Linhas", desc: "Teleporta até 18 m deixando frase de tinta (18 [4d8] psíquico em 3 m do ponto de origem)." }],
      reactions: [{ name: "Rasura Tática Suprema (1/Rodada)", desc: "Quando criatura em 24 m acerta crítico ou conjura magia ≤ 7º círculo, força TR INT (CD Base) ou o efeito é apagado (bloqueada pelo Cálice da Memória Intacta ou em 2 rodadas seguidas no mesmo PJ)." }],
      legendary: {
        count: 3, desc: "3/rodada Base; 4 Empoderado (4–7); 5 Quase-Deus (11+).",
        actions: [
          { name: "Passo do Autor", cost: 1, desc: "Teleporta 9 m sem AdO." },
          { name: "Golpe de Pena", cost: 1, desc: "1 Traço da Pena Primordial." },
          { name: "Edição Rápida", cost: 2, desc: "Dispara Escrever, Reescrever ou Transcrever." },
          { name: "Verbo Apagar — Apagar Turno Inteiro (1/Combate)", cost: 3, desc: "Recarrega ao ficar Sangrando se Soberano 8+ pts. Reverte posições, condições e PV perdidos por Zaratrusta para exatamente 1 rodada atrás mantendo-o ciente das ações dos PJs e com Vantagem em todos os TRs até o fim do próximo turno (anulado completamente pela Âncora de Mitril Anti-Apagar)." }
        ]
      },
      extraction: {
        skill: "Arcanismo", dc: 18, minutes: 10,
        drops: [],
        loot: [
          { id: "odc_magic_pena_primordial_realidade", name: "Pena Primordial da Realidade", qty: 1, magicItemId: "odc_magic_pena_primordial_realidade", desc: "Artefato Supremo de Zaratrusta (se purificada/tomada)." },
          { id: "odc_magic_bencao_equilibrio_polaryz", name: "Bênção do Equilíbrio de Polaryz", qty: 1, magicItemId: "odc_magic_bencao_equilibrio_polaryz", desc: "Dádiva Divina (Nv. 20) concedida aos sobreviventes." }
        ]
      }
    }),
    c({
      id: "odc_duque_zaratrusta_fase2", name: "CHEFE FINAL (Ep. 18 — Fase 2 / Ascensão 11+ Pts): Duque Zaratrusta, Quase-Deus da Rasura", size: "Enorme", type: "Aberração", tag: "Celestial — Forma Primordial de Nanquim", alignment: "Caótico e Mau",
      cr: "26", xp: 90000, ac: 23, acNote: "Armadura de Realidade Rasurada", hp: 420, hpFormula: "28d12+238 (340 PV p/ 4–5 PJs)", speed: "15 m, Voo 24 m (pairar)", initBonus: 14,
      attrs: { FOR: 24, DES: 22, CON: 30, INT: 28, SAB: 24, CAR: 28 }, saves: { FOR: 15, CON: 18, INT: 17, SAB: 15, CAR: 17 },
      immunities: ["Fogo", "Frio", "Necrótico", "Psíquico", "Veneno", "Físico não-mágico"], conditionImmunities: ["Amedrontado", "Enfeitiçado", "Envenenado", "Exaustão", "Atordoado", "Paralisado"],
      senses: "Visão Verdadeira 36 m", languages: "Todas (Escrita Primordial)",
      habitats: ["Subterrâneo", "Masmorra", "Planar"], chapter: "Cap. 5 — Onde Dorme o Criador (Ep. 18)", isBoss: true, isLegendary: true,
      traits: [
        { name: "Presença do Fim do Ciclo (CD 23)", desc: "No início de cada rodada, tenta escrever o Apagar Global: 3 rodadas de canalização se não sofrer 80+ de dano ou for interrompido por dano radiante/crítico." },
        { name: "Resistência à Magia", desc: "Vantagem em TR contra magias." },
        { name: "Resistência Lendária (3/Dia)", desc: "Se falhar em um TR, pode escolher passar." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "3 Flagelo de Tinta Cósmica, podendo substituir 2 ataques por Apocalipse da Página em Branco." },
        { name: "Flagelo de Tinta Cósmica", atkBonus: 17, reach: "6 m ou 36 m", dmg: "36 (5d10+9)", dmgType: "energia/necrótico", desc: "+17, 6 m ou 36 m, 36 (5d10+9) energia/necrótico + empurra 4,5 m e apaga 1 magia ≤ 5º nv." },
        { name: "Apocalipse da Página em Branco (Recarga 5–6)", desc: "Esfera 15 m centrada em si ou em ponto a 36 m: TR CON CD 23 ou 81 (18d8) energia/necrótico/psíquico, Atordoado 1 turno e 1 nível de Exaustão (2024) em falha por 5+; metade sem condição em sucesso." }
      ],
      legendary: {
        count: 4, desc: "4 ações lendárias/rodada.",
        actions: [
          { name: "Teleporte Rasurado", cost: 1, desc: "Teleporta 18 m sem AdO." },
          { name: "Flagelo", cost: 1, desc: "1 Flagelo de Tinta Cósmica." },
          { name: "Reescrever Mundo", cost: 2, desc: "Dispara Escrever, Reescrever ou Transcrever com CD 23." }
        ]
      },
      extraction: {
        skill: "Arcanismo", dc: 18, minutes: 10,
        drops: [],
        loot: [
          { id: "odc_magic_pena_primordial_realidade", name: "Pena Primordial da Realidade", qty: 1, magicItemId: "odc_magic_pena_primordial_realidade", desc: "Artefato Supremo de Zaratrusta." },
          { id: "odc_magic_bencao_equilibrio_polaryz", name: "Bênção do Equilíbrio de Polaryz", qty: 1, magicItemId: "odc_magic_bencao_equilibrio_polaryz", desc: "Dádiva Divina (Nv. 20)." }
        ]
      }
    })
  ]);
})(typeof window !== "undefined" ? window : globalThis);
