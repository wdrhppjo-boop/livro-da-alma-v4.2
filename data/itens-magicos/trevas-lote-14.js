/* ============================================================================
   LIVRO DA ALMA v7.0 — LOTE 8, ENTREGA 8.14: ITENS MÁGICOS TREVAS / ARKANUM
   Lote 14 (Relíquias de Zuppani até Sino de Despertar — 45 Itens)
   Arquivo: data/itens-magicos/trevas-lote-14.js
   Dependência: data/itens-magicos/registro-itens-magicos.js
   Padrão de Conversão D&D 5.5e (Priority 3 — Zero Duplicatas vs DMG/Poções):
     - Fusão de lore original (Trevas/Arkanum) + mecânicas limpas de D&D 5.5e
     - 100% com `unidentifiedName` e `surfaceDesc` (Zero-Spoiler obrigatório)
     - Raridades e preços calibrados à economia oficial do Livro da Alma
   ============================================================================ */

(function (global) {
  "use strict";

  function trv(cfg) {
    return Object.assign({
      source: "Trevas/Arkanum",
      priority: 3,
      packId: "trevas_lote_14",
      priceFixed: true,
      attunement: false,
      cursed: false,
      isConsumable: false,
      weightKg: 0.5
    }, cfg);
  }

  const TREVAS_LOTE_14 = [
    /* ===================== AS 4 RELÍQUIAS DE ZUPPANI (CASA DE CHRONOS) ===================== */
    trv({
      id: "trv_zuppani_lanca_safira",
      name: "Lança de Safira (Relíquia de Zuppani)",
      rarity: "Lendário",
      itemType: "Arma",
      themes: ["armaments", "arcana"],
      attunement: "Requer Sintonização por criatura não-Maligna e sem pactos demoníacos",
      valuePo: 115000,
      weightKg: 2.2,
      magicBonus: 3,
      unidentifiedName: "Lança de Ferro Frio com Grande Safira na Junção da Lâmina",
      surfaceDesc: "Uma das oito lanças forjadas por Ekllik da Casa de Chronos para o assalto ao Castelo de Chax; rejeita mãos profanas.",
      effect: "Lança mágica de ferro frio +3 (Arremesso 9/24 m; retorna magicamente à mão no fim do turno). Qualquer criatura Maligna ou Corruptor que a toque sofre 3d6 de dano Radiante/Energia. RAJADA AZULADA (1×/amanhecer, Ação): dispara um feixe da safira a até 24 m causando 5d6 Energia (TR DES CD 17 metade). SAFIRA FLAMEJANTE (1× a cada 7 dias, Ação): arremessa uma esfera de energia azul a até 30 m (raio 3 m) causando 8d6 de dano de Energia + Frio (TR DES CD 18 metade)."
    }),
    trv({
      id: "trv_zuppani_martelo_esmeralda",
      name: "Martelo de Esmeralda (Relíquia de Zuppani)",
      rarity: "Lendário",
      itemType: "Arma",
      themes: ["armaments", "relics"],
      attunement: "Requer Sintonização por criatura não-Maligna e sem pactos demoníacos",
      valuePo: 120000,
      weightKg: 4,
      magicBonus: 3,
      unidentifiedName: "Malho Pesado de Ferro Frio Cravejado com Esmeraldas",
      surfaceDesc: "Um dos seis martelos forjados por Jonua, o Ruivo, para guerreiros nórdicos enfrentarem as legiões do Sétimo Círculo.",
      effect: "Martelo de Guerra/Malho mágico de ferro frio +3 (dano +1d6 adicional contra Corruptores). RAJADA ESMERALDA (1×/amanhecer, Ação): dispara feixe verde a até 18 m causando 5d6 Energia (TR CON CD 17 metade). TERREMOTO ESMERALDA (1× a cada 7 dias, Ação): golpeia o chão gerando um pulso sísmico de 18 metros de raio (exceto o portador) — criaturas na área fazem TR de Força CD 18 ou sofrem 6d6 Concussão e caem Caídas, enquanto estruturas e muros sofrem dano dobrado."
    }),
    trv({
      id: "trv_zuppani_arco_rubi",
      name: "Arco de Rubi (Relíquia de Zuppani)",
      rarity: "Lendário",
      itemType: "Arma",
      themes: ["armaments", "arcana"],
      attunement: "Requer Sintonização por criatura não-Maligna e sem pactos demoníacos",
      valuePo: 120000,
      weightKg: 1.2,
      magicBonus: 3,
      unidentifiedName: "Arco Longo Élfico de Ferro Frio com Rubi Engastado na Lateral",
      surfaceDesc: "Um dos quatro arcos forjados por Petrus Melagon; qualquer flecha apoiada em sua corda acende em fogo rubro.",
      effect: "Arco Longo mágico +3. Toda flecha disparada incendeia-se magicamente ao deixar a corda causando +1d6 de dano de Fogo mágico extra (ignora Resistência a Fogo de Corruptores). EXPLOSÃO DE RUBI (1× a cada 7 dias, Ação): dispara uma saraivada de 10 flechas incandescentes contra até 5 alvos visíveis a até 30 m (cada flecha causa 2d6+3 Fogo mágico; TR DES CD 18 reduz metade do dano sofrido)."
    }),
    trv({
      id: "trv_zuppani_espada_diamante",
      name: "Espada de Diamante (Relíquia de Zuppani)",
      rarity: "Lendário",
      itemType: "Arma",
      themes: ["armaments", "relics"],
      attunement: "Requer Sintonização por Paladino ou criatura Boa",
      valuePo: 135000,
      weightKg: 1.8,
      magicBonus: 3,
      unidentifiedName: "Espada Longa de Ferro Frio com Diamante Puro na Guarda",
      surfaceDesc: "Uma das duas lâminas supremas forjadas por Ebron, o Antigo, irradiando claridade pura contra demônios e mortos-vivos.",
      effect: "Espada Longa mágica +3 (causa +1d8 Radiante contra Corruptores e Mortos-Vivos). AURA BENDITA: qualquer criatura Maligna que comece seu turno a até 4,5 metros da lâmina desembainhada sofre 1d6 de dano Radiante automático. LUZ SAGRADA (1× a cada 7 dias, Ação): libera uma onda solar de 9 metros de raio causando 8d6 de dano Radiante a todos os Mortos-Vivos e criaturas Malignas na área (TR CON CD 18 metade; criaturas sensíveis à luz ficam Cegas por 1 minuto)."
    }),

    /* ===================== RELÓGIOS & REVÓLVER ===================== */
    trv({
      id: "trv_relogio_dimensional",
      name: "Relógio Dimensional de Deveraux",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      valuePo: 350,
      weightKg: 0.2,
      unidentifiedName: "Relógio Mecânico Complexo com Múltiplos Ponteiros Coloridos",
      surfaceDesc: "Desenvolvido pelo explorador interplanar Andrew Deveraux; cada ponteiro gira num ritmo ligeiramente distinto.",
      effect: "Indica com precisão absoluta a hora exata e a dilatação temporal simultânea no Plano Material (em qualquer fuso), no Plano Etéreo/Astral, nos Nove Infernos, na Feywild e nos Planos Celestiais. Concede Vantagem em testes de Inteligência (Arcanismo) para calcular janelas de abertura de portais e sincronizar travessias planares."
    }),
    trv({
      id: "trv_relogio_portal",
      name: "Relógios Portais (Par de Bolso)",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      attunement: true,
      valuePo: 28000,
      weightKg: 0.3,
      unidentifiedName: "Par de Relógios de Bolso de Ouro com Botão Dourado Lateral",
      surfaceDesc: "Dois relógios idênticos rodeados de runas espaciais cujo tique-taque permanece sempre em perfeita sincronia.",
      effect: "1×/amanhecer (Ação): desde que ambos os relógios estejam no mesmo plano a até 10 km de distância (50 km em exemplares raros), pressionar o botão dourado de um dos relógios teleporta instantaneamente quem pressionou (junto ao equipamento que carrega) para um espaço desocupado adjacente ao relógio-irmão."
    }),
    trv({
      id: "trv_revolver_diabo",
      name: "Revólver Abençoado pelo Diabo",
      rarity: "Muito Raro",
      itemType: "Arma",
      themes: ["armaments", "arcana"],
      attunement: true,
      cursed: true,
      valuePo: 24000,
      weightKg: 1.4,
      magicBonus: 2,
      unidentifiedName: "Revólver Antigo de 1897 Gravado com Pentagramas e 6 Balas Negras",
      surfaceDesc: "Arma de fogo sinistra acompanhada por um tambor de munições profanas gravadas com o nome do alvo.",
      effect: "Funciona apenas com suas 1d6 Balas Abençoadas pelo Diabo (não-recarregáveis facilmente; alcance 18/54 m). Cada disparo com uma bala infernal NUNCA ERRA um alvo visível dentro do alcance (acerto automático, ignorando CA e cobertura parcial!), causando 3d6 + 2 de dano Perfurante + Necrótico. Role 1d20 mesmo assim: num resultado de 16 a 20, o tiro é Acerto Crítico (causando 5d6 + 2 e aplicando Ferimento Interno)!"
    }),

    /* ===================== ROBES MÁGICOS ===================== */
    trv({
      id: "trv_robe_astral",
      name: "Robe Astral",
      rarity: "Muito Raro",
      itemType: "Vestimenta",
      themes: ["arcana"],
      attunement: true,
      valuePo: 24000,
      weightKg: 1.5,
      unidentifiedName: "Robe Cinzento Bordado com Estrelas Prateadas",
      surfaceDesc: "Pode ser vestido discretamente sob mantos comuns, mas exige que todas as estrelas fiquem expostas para despertar.",
      effect: "Ação (1×/amanhecer, com todas as estrelas expostas): projeta sua consciência ao Plano Astral por até 1 hora enquanto seu corpo físico repousa em transe conectado pelo Cordão de Prata (como Projeção Astral pessoal). RITUAL PROLONGADO: se deixar o robe inativo por 7 dias contínuos, na próxima ativação você pode permanecer no Plano Astral por até 24 horas seguidas."
    }),
    trv({
      id: "trv_robe_aranha",
      name: "Robe da Aranha de Andrus",
      rarity: "Raro",
      itemType: "Vestimenta",
      themes: ["implements", "armaments"],
      attunement: true,
      valuePo: 4000,
      weightKg: 1.5,
      unidentifiedName: "Robe Negro com Ampulheta Rubra Bordada nas Costas",
      surfaceDesc: "Confeccionado originalmente para o ladrão Andrus sob bênção de Anansi; adere firmemente à pele quando ativado.",
      effect: "Ação Bônus: recitando as palavras de Anansi, o robe ajusta-se ao corpo e faz brotar oito patas aracnídeas articuladas das costas por até 1 hora. Enquanto transformado: (1) Escala paredes e tetos com deslocamento igual ao de caminhada usando apenas as patas traseiras — mantendo ambos os braços livres para atacar ou conjurar; (2) 3×/amanhecer (Ação), dispara Teia (CD 15) ou cria fio de seda de 18 m (suporta 150 kg); (3) 1×/amanhecer (Ação Bônus), realiza um golpe peçonhento com as patas (+PB+DES; 1d6 Perfurante + 2d6 Veneno, TR CON CD 15 metade)."
    }),
    trv({
      id: "trv_robe_batalha_hassam",
      name: "Robe de Batalha (Sociedade de Hassam)",
      rarity: "Muito Raro",
      itemType: "Armadura",
      themes: ["armaments", "implements"],
      attunement: true,
      valuePo: 24000,
      weightKg: 2.5,
      magicBonus: 1,
      unidentifiedName: "Robe de Viagem Claro Coberto por Sobretudo Marrom com Runa Árabe",
      surfaceDesc: "Projetado para infiltradores da Sociedade de Hassam que precisavam entrar desarmados e resistir a cercos súbitos.",
      effect: "No modo furtivo (padrão), abafa completamente o som dos seus passos, respiração e armas carregadas (concedendo +5 e Vantagem em Furtividade). MODO DE BATALHA (Ação Bônus): ao tocar a runa árabe bordada, as camadas acolchoadas endurecem instantaneamente como placas de aço — sua CA torna-se 18 (ou +1 na CA mágica, com redução de 3 pontos em dano físico não-mágico), impondo porém Desvantagem em Furtividade e Acrobacia enquanto rígido."
    }),
    trv({
      id: "trv_robe_misterios",
      name: "Robe de Mistérios",
      rarity: "Raro",
      itemType: "Vestimenta",
      themes: ["arcana", "implements"],
      attunement: true,
      valuePo: 3200,
      weightKg: 1.2,
      unidentifiedName: "Robe Negro de Capuz Fundo Sem Qualquer Adorno",
      surfaceDesc: "Manto sombrio cujo capuz parece mergulhar o rosto do usuário em penumbra impenetrável.",
      effect: "Possui dois poderes de ocultação identitária: (1) Faces Múltiplas (3×/amanhecer, Ação Bônus, dura 1 minuto): cada criatura que olha para você vê um rosto, sexo, etnia e cabelo totalmente diferentes e aleatórios, tornando impossível descrevê-lo ou reconhecê-lo (Investigação CD 17); (2) Capuz de Sombras (1×/amanhecer, dura 10 min): erguer o capuz cobre seu rosto em escuridão mágica sem atrapalhar sua visão, protegendo sua identidade e concedendo Vantagem em Intimidação."
    }),
    trv({
      id: "trv_robe_pedra",
      name: "Robe de Pedra",
      rarity: "Raro",
      itemType: "Vestimenta",
      themes: ["armaments", "arcana"],
      attunement: true,
      valuePo: 3600,
      weightKg: 2,
      unidentifiedName: "Robe Vistoso de Seda com Textura de Mármore Polido",
      surfaceDesc: "Peça elegante com veios de mármore branco e cinzento que mantém a maciez da seda mesmo sob encanto.",
      effect: "Ação Bônus (1×/amanhecer, dura 1 minuto): o tecido adquire a resistência do granito sem perder a leveza ou flexibilidade (sem penalidade em Destreza ou Furtividade). Enquanto ativo, sua CA mínima torna-se 17 + modificador de Destreza (máx. +2) e você ganha Resistência a dano Cortante, Perfurante, Concussão não-mágicos e Ácido."
    }),
    trv({
      id: "trv_robe_protecao_malek",
      name: "Robe de Proteção de Malek",
      rarity: "Raro",
      itemType: "Vestimenta",
      themes: ["armaments", "implements"],
      attunement: true,
      valuePo: 3000,
      weightKg: 1.2,
      unidentifiedName: "Robe Negro Elegante de Corte Nobre",
      surfaceDesc: "Concebido pelo alquimista Malek para espiões e guerreiros infiltrados em cortes onde armaduras são proibidas.",
      effect: "3 cargas (recupera todas ao amanhecer): Ação Bônus, gastando 1 carga para ativar o tecido por 10 minutos. Enquanto ativo, você ganha +2 em Destreza (máx. 20), +1 na Classe de Armadura (CA) e Resistência a dano de Fogo não-mágico e ataques físicos mundanos."
    }),
    trv({
      id: "trv_robe_estrelado",
      name: "Robe Estrelado (Travessia Astral)",
      rarity: "Lendário",
      itemType: "Vestimenta",
      themes: ["arcana"],
      attunement: true,
      valuePo: 110000,
      weightKg: 1.5,
      unidentifiedName: "Robe Escuro Salpicado de Estrelas Brancas Bordadas",
      surfaceDesc: "Versão superior do Robe Astral cujas estrelas brancas brilham fracamente como constelações vivas.",
      effect: "Ação (até 6 horas por semana): transfere você FISICAMENTE (sem Cordão de Prata — indistinguível de um espírito nativo, levando todo seu equipamento convertido em matéria astral) diretamente para o Plano Astral ou Etéreo e de volta ao ponto de origem. Variante Antiga (15 estrelas consumíveis): permite gastar 1 estrela por pessoa para levar aliados voluntários junto na travessia por 6 horas!"
    }),
    trv({
      id: "trv_robe_ironsilk",
      name: "Robe de Ironsilk (Ordem do Graal)",
      rarity: "Muito Raro",
      itemType: "Vestimenta",
      themes: ["armaments", "relics"],
      attunement: true,
      valuePo: 28000,
      weightKg: 1.2,
      unidentifiedName: "Túnica de Seda Cinza-Prateada Extraordinariamente Macia",
      surfaceDesc: "Uma das apenas 32 peças tecidas pela Ordem do Graal desde os dias de Sir Lancelot; macia como seda e firme como aço.",
      effect: "Pode ser vestida discretamente como roupa comum ou sob armaduras leves sem penalidade de peso ou Furtividade. Enquanto a veste, você possui Resistência permanente a todo dano Cortante e Perfurante (mágico ou não-mágico), reduzindo pela metade o dano final desses golpes."
    }),

    /* ===================== RODA, RUBIS, RUNIZAG, RURIG & RYTHON ===================== */
    trv({
      id: "trv_roda_zoroastro",
      name: "Roda de Zoroastro",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "relics"],
      valuePo: 0,
      weightKg: 420,
      unidentifiedName: "Disco de Pedra de 2 Metros Coberto por Cálculos Celestes Antigos",
      surfaceDesc: "Primeira representação monumental da Roda dos Mundos esculpida por sacerdotes de Zaratustra; absolutamente indestrutível.",
      effect: "ARTEFATO DE SANTUÁRIO (indestrutível). Qualquer conjurador ou artífice que estude a Roda por 8 horas (Arcanismo CD 16) descobre as conjunções planares exatas dos próximos 12 meses: rituais de alta magia, viagens planares e criação de itens mágicos realizados no momento previsto pela Roda têm custo em ouro reduzido em 25%, tempo de execução reduzido pela metade e +2 na CD ou nos testes de criação."
    }),
    trv({
      id: "trv_rubi_fogueiras",
      name: "Rubi das Fogueiras",
      rarity: "Comum",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      valuePo: 90,
      weightKg: 0.1,
      unidentifiedName: "Rubi Bruto Quente ao Toque Com Centelha Interna",
      surfaceDesc: "Gema procurada por exploradores de cavernas onde não existe lenha seca para acampar.",
      effect: "Ação (1×/amanhecer, dura até 8 horas ou até desativar): colocado sobre o chão pronunciando o comando, transforma-se em uma fogueira estável e aconchegante (aquece até 4 pessoas e ilumina 6 m) sem exigir lenha nem produzir fumaça densa. Não pode ser usado como arma em combate; se apoiado sobre madeira seca ou palha, pode incendiar lentamente a superfície sob ele."
    }),
    trv({
      id: "trv_rubi_furias",
      name: "Rubi das Fúrias (Isca Amaldiçoada)",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      cursed: true,
      valuePo: 15000,
      weightKg: 0.15,
      unidentifiedName: "Rubi Deslumbrante de Grande Valor Aparente",
      surfaceDesc: "Gema impecável frequentemente oferecida como pagamento generoso por benfeitores misteriosos.",
      effect: "ARMADILHA AMALDIÇOADA DAS FÚRIAS. Inerte enquanto portado por criaturas de coração verdadeiramente puro (Bondoso impecável) ou na presença de testemunhas. Na primeira vez em que um portador com culpa, ganância ou pecados ocultos ficar totalmente SOZINHO em um aposento fechado com o rubi, a gema acende e o teleporta (TR CAR CD 18) com tudo o que carrega direto para a masmorra sacrificial preparada pelas bruxas!"
    }),
    trv({
      id: "trv_rubi_vida",
      name: "Rubi de Vida (e Rubi Salvador)",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "relics"],
      valuePo: 2400,
      weightKg: 0.1,
      unidentifiedName: "Rubi Polido com Sulco Fino para Uma Gota de Sangue",
      surfaceDesc: "Gema escarlate que pulsa em ritmo vital assim que absorve uma gota de sangue fresco.",
      effect: "Ao pingar 1 gota de sangue de uma criatura voluntária sobre o rubi, ele vincula-se à sua aura por 6 meses: seu brilho indica em tempo real a saúde do vinculado a qualquer distância (brilhante = saudável; fraco = ferido; apagado = morto; cinzento = petrificado). Variante Muito Rara (Rubi Salvador, 12.000 po): se o vinculado cair a 5 PV ou menos (ou 0 PV), o rubi estilhaça-se teleportando-o instantaneamente de volta ao santuário onde o ritual foi feito!"
    }),
    trv({
      id: "trv_runizag",
      name: "Runizag (Arco de Allatu)",
      rarity: "Artefato",
      itemType: "Arma",
      themes: ["armaments", "arcana"],
      attunement: true,
      cursed: true,
      valuePo: 0,
      weightKg: 2,
      magicBonus: 3,
      unidentifiedName: "Arco Pesado de Ferro Negro com Aljava Selada de Seis Flechas",
      surfaceDesc: "Relíquia da deusa do submundo babilônico Allatu; dispara pesadas flechas de ferro que exalam fumaça negra.",
      effect: "ARTEFATO INFERNAL. Arco Longo +3 (alcance 60/180 m; acompanha aljava selada com 6 flechas de ferro que explodem após 6 dias se retiradas sem disparar). PENETRAÇÃO DE MURALHAS: suas flechas de ferro perfuram portões de madeira e muros de pedra de até 1,5 m de espessura (ignorando cobertura física) causando 1d10 + 3 + DES Perfurante. BOLA DE FOGO NEGRO: 1 rodada após o impacto, cada flecha detona em esfera de 4,5 m de raio causando 8d6 de dano de Fogo + Necrótico (TR DES CD 19 metade)."
    }),
    trv({
      id: "trv_pedra_rurig",
      name: "Pedra de Rurig (Cristal Senciente de Atlântida)",
      rarity: "Lendário",
      itemType: "Foco",
      themes: ["arcana", "relics"],
      attunement: true,
      valuePo: 110000,
      weightKg: 0.8,
      unidentifiedName: "Aglomerado de Cristais Azulados do Tamanho de um Punho",
      surfaceDesc: "Abriga o espírito preservado do pacificador atlante Rurig; oculto magicamente da visão de Anjos.",
      effect: "Item Senciente (INT 17, SAB 15; telepatia com o portador; busca unificar ordens místicas em paz — recusa-se a lançar ataques letais). Enquanto empunhado: (1) Detecta automaticamente todos os seres vivos em 18 m (mesmo Invisíveis); (2) Revela ilusões e espíritos hostis a até 9 m tornando-os translúcidos (Arcanismo/Percepção CD 12); (3) 6 cargas (recupera 1d6 ao amanhecer) para magias defensivas de Água/Espírito: Escudo Arcano (1), Proteção contra o Bem e Mal (1), Dissipar Magia (3), Controlar Água (4), Esfera Resiliente (4)."
    }),
    trv({
      id: "trv_rython",
      name: "Rython (Chifre Sagrado dos Juramentos)",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["relics"],
      valuePo: 3000,
      weightKg: 0.6,
      unidentifiedName: "Chifre-Taça Romano Gravado com Selos do Destino",
      surfaceDesc: "Taça ritualística antiga de onde provém a palavra 'Ritual'; aquece quando duas pessoas selam uma promessa.",
      effect: "Quando duas ou mais partes acordam termos explícitos de um pacto, casamento ou aliança e bebem vinho da mesma taça (ritual de 10 minutos), o juramento fica selado pelos deuses do Destino (como Missão 5º círculo sem TR). Qualquer participante que quebre deliberadamente o juramento sofre 8d8 de dano Psíquico/Energia e fica amaldiçoado com infortúnio severo (Desvantagem em todos os testes de atributo e ataque) até reparar a quebra ou receber Remover Maldição de 7º+ círculo."
    }),

    /* ===================== SACOS, RELÍQUIAS SAGRADAS & SAFIRAS ===================== */
    trv({
      id: "trv_saco_arroz_chines",
      name: "Saco de Arroz Chinês Abençoado (8 Doses)",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["relics", "arcana"],
      valuePo: 180,
      weightKg: 0.8,
      isConsumable: true,
      unidentifiedName: "Saco de Pano Vermelho Cheio de Grãos Brancos Brilhantes",
      surfaceDesc: "Arroz ritualístico oriental que crepita suavemente diante de espíritos inquietos e vampiros Kiang-Shi.",
      effect: "Contém 8 punhados (consumível). Ação (1 punhado): (1) Selo de Soleira — espalhado em portas e janelas de uma sala, impede Espíritos, Fantasmas e Mortos-Vivos Incorpóreos de cruzarem por 24 horas; (2) Exorcismo Rápido — arremessado sobre uma criatura Possuída ou sob domínio de Espíritos/Vampiros, expulsa a possessão e protege a vítima por 7 dias; (3) Bênção Ritual — jogado sobre um ritual em conjuração, soma +1 dado de cura/dano ou +2 na CD."
    }),
    trv({
      id: "trv_saco_bolinhas_gude",
      name: "Saco de Bolinhas de Gude",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      valuePo: 300,
      weightKg: 0.6,
      unidentifiedName: "Saquinho de Couro Tilintante com Bolinhas Coloridas",
      surfaceDesc: "Ferramenta predileta de fugitivos e batedores; reabastece-se magicamente quando mantido fechado.",
      effect: "Ação (1× a cada 3 dias): despeje no solo para cobrir uma área de 4,5 metros de raio com dezenas de bolinhas mágicas (duram até 3 dias antes de evaporar). Toda criatura que entrar ou mover-se na área deve passar em um TR de Destreza CD 16 (CD 13 se já estiver ciente delas e andando em meia velocidade) ou sofre 1d4 de dano de Concussão, cai Caída e derruba o que segurava (outro TR DES CD 14 para manter a arma na mão)."
    }),
    trv({
      id: "trv_saco_bolinhas_piche",
      name: "Saco de Bolinhas de Piche",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements", "armaments"],
      valuePo: 380,
      weightKg: 0.8,
      unidentifiedName: "Saco de Tecido Escuro Cheio de Esferas Negras de Vidro",
      surfaceDesc: "Esferas frágeis cheias de alcatrão alquímico espesso que se regeneram no saco após 12 horas fechado.",
      effect: "Ação (1×/amanhecer): vire o saco sobre o chão (alcance até 4,5 m) estourando as esferas em uma poça pegajosa de piche de 3 metros de raio por 1 minuto (Terreno Difícil). Qualquer criatura na área faz TR de Força CD 14 ao tentar se mover; se falhar (ou se cair Caída no piche), fica Impedida e precisa gastar uma Ação com Atletismo CD 15 para se desgrudar."
    }),
    trv({
      id: "trv_saco_coisas_velhas",
      name: "Saco de Coisas Velhas",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      attunement: true,
      valuePo: 2400,
      weightKg: 20,
      unidentifiedName: "Saco Pesado de 20 kg Cheio de Sucata Enferrujada",
      surfaceDesc: "Aos olhos de estranhos, contém apenas entulho quebrado e inútil — mas nas mãos do dono esconde soluções práticas.",
      effect: "Peso fixo e irredutível de 20 kg. Ação Utilizar (até 3×/amanhecer): o dono sintonizado enfia a mão e saca qualquer objeto mundano comum (até 15 po de valor — incluindo espadas, machados, cordas, lamparinas, pés de cabra, ferramentas ou cantis com água). O item sempre parece velho e enferrujado, mas funciona perfeitamente (nunca produz moedas, gemas ou itens mágicos; qualquer objeto vendido desmancha-se em sucata minutos depois)."
    }),
    trv({
      id: "trv_saco_feijoes_magicos",
      name: "Saco de Feijões Mágicos Caóticos (12 Grãos)",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      valuePo: 2000,
      weightKg: 0.25,
      isConsumable: true,
      unidentifiedName: "Bolsinha com Doze Feijões Coloridos de Texturas Variadas",
      surfaceDesc: "Cada grão possui um padrão diferente — listrado, prateado, rubi ou viscoso — e pulsa com magia imprevisível.",
      effect: "Ação (consome 1 feijão; arremesso até 9 m ou ingestão arriscada): dispara um efeito caótico aleatório (role 1d8): (1) Bola de Fogo 3d6 em 3 m (CD 14); (2) Cresce ou encolhe o alvo mais próximo (como Aumentar/Reduzir 10 min); (3) Nuvem colorida de fumaça/confusão; (4) Globo de cristal prende 1 criatura (TR DES CD 14 ou Impedida 1 min); (5) Piso de 3 m fica super escorregadio ou grudento; (6) Concede Falar com Animais/Plantas por 1h; (7) Visão de Raio-X por 10 min; (8) Petrificação breve por 1 rodada (TR CON CD 14)."
    }),
    trv({
      id: "trv_saco_folhas",
      name: "Saco de Folhas (Saco de Ignovich)",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      cursed: true,
      valuePo: 3000,
      weightKg: 0.2,
      unidentifiedName: "Saco de Veludo Negro com Costura Dourada",
      surfaceDesc: "Diz-se barganhado pelo Diabo ao alquimista russo Ignovich; cheira discretamente a outono e ouro recente.",
      effect: "Colocando até 66 folhas secas ou verdes de árvore dentro do saco por 1 hora (1×/amanhecer), elas transformam-se em até 66 moedas de ouro correntes da região — autênticas sob qualquer inspeção mundana (apenas Detectar Magia nota aura de Transmutação). MALDIÇÃO DO CONTRATO: exatamente 72 horas (3 dias) após retiradas do saco, TODAS as moedas revertem subitamente a folhas comuns, deixando mercadores e guardas furiosos atrás do usuário!"
    }),
    trv({
      id: "trv_saco_guideon",
      name: "Saco de Guideon",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      cursed: true,
      valuePo: 16000,
      weightKg: 3,
      unidentifiedName: "Enorme Saco de Estopa Grossa Coberto por Costuras Antigas",
      surfaceDesc: "Relíquia sombria do folclore parisiense do século XV; permanece estranhamente silencioso quando fechado.",
      effect: "Saco extradimensional sinistro capaz de conter até 4 criaturas vivas de tamanho Pequeno ou menor (ou 1 Média) sem aumentar de peso externo (3 kg) e mantendo-as em silêncio absoluto (como a magia Silêncio restrita ao interior — nenhum som ou pedido de socorro escapa do tecido). As criaturas presas têm ar suficiente para 1 hora e podem tentar rasgar a estopa por dentro (CA 14, 25 PV, mas o saco se autorepara se costurado após o uso). Item profano repudiado por ordens boas."
    }),
    trv({
      id: "trv_saco_ossos_kivutar",
      name: "Saco de Ossos (Invocador de Kivutar)",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      attunement: true,
      cursed: true,
      valuePo: 24000,
      weightKg: 12,
      unidentifiedName: "Saco de Estopa Grande e Barulhento Cheio de Ossos",
      surfaceDesc: "Incomoda ao carregar, mas quando despejado no solo os ossos multiplicam-se reorganizando-se em abominações.",
      effect: "Ação (1× a cada 7 dias, dura até 1 hora): despeje os ossos no chão para erguer leais servos mortos-vivos — escolha entre: (A) 6 Esqueletos comuns; (B) 3 Esqueletos Gigantes (Tamanho Grande, CA 14, 38 PV, 2 ataques +6 para 1d8+4); OU (C) 1 Kivutar único (aberração de múltiplos braços e crânios — Tamanho Grande, CA 15, 75 PV, 4 ataques de garras +7 para 1d8+4 Cortante, Resistência a Fogo e dano não-mágico). Ossos intactos podem ser recolhidos ao saco após o combate."
    }),
    trv({
      id: "trv_saco_santa_klaus",
      name: "Saco de Santa Klaus",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["relics", "implements"],
      attunement: "Requer Sintonização por criatura Bondosa e generosa",
      valuePo: 0,
      weightKg: 2,
      unidentifiedName: "Saco Amplo de Veludo Vermelho com Cordão Branco",
      surfaceDesc: "Conectado diretamente aos estoques da Oficina do Polo Norte em Arcádia; cheira a pinho, canela e madeira recém-entalhada.",
      effect: "ARTEFATO FEÉRICO-SAGRADO. Ação: ao pensar em qualquer criança ou pessoa merecedora próxima e enfiar a mão no saco, você saca o brinquedo, presente artesanal ou pequeno bem mundano (até 25 po) que traria maior alegria genuína àquele destinatário — concedendo a quem recebe o presente 2d6 PV Temporários e Inspiração Heroica (1×/semana por pessoa). Se usado por ganância própria, produz apenas carvão."
    }),
    trv({
      id: "trv_santo_graal",
      name: "Santo Graal (O Cálice Sagrado)",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["relics"],
      attunement: "Requer Sintonização exclusiva por criatura de coração puro e honrado",
      valuePo: 0,
      weightKg: 0.6,
      unidentifiedName: "Cálice Humilde de Madeira (Que Brilha Como Ouro Puro aos Justos)",
      surfaceDesc: "Esculpido em madeira simples, mas diante de almas honradas resplandece com fulgor dourado incomparável.",
      effect: "ARTEFATO SUPREMO. Qualquer água ou vinho bebido deste cálice por uma criatura digna (Ação): (1) Restaura 100% dos PV e cura absolutamente qualquer doença, veneno, mutilação ou maldição (inclusive revertendo permanentemente o Vampirismo ou Licantropia!); (2) Derramado sobre um morto (1× por mês), age como Ressurreição Verdadeira; (3) O guardião sintonizado para de envelhecer e seus exércitos/aliados em 30 m recebem +2 em ataques/TR e Imunidade a Amedrontado."
    }),
    trv({
      id: "trv_santo_sudario",
      name: "Santo Sudário",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["relics"],
      attunement: "Requer Sintonização por Clérigo ou Paladino de fé inabalável",
      valuePo: 0,
      weightKg: 1.2,
      unidentifiedName: "Mortalha Antiga de Linho Claro com Impressão Sagrada",
      surfaceDesc: "Relíquia de devoção suprema que irradia paz profunda, repelindo trevas e corrupção ao seu redor.",
      effect: "ARTEFATO SUPREMO. Enquanto exibido ou guardado em santuário: Corruptores e Mortos-Vivos em 18 m têm Desvantagem em ataques e sofrem 2d8 Radiante por turno se invadirem o recinto. MILAGRE DA RESSURREIÇÃO (1× por ano, ritual de 1 hora): envolver o corpo de uma criatura boa morta há até 1 século neste linho traz a pessoa de volta à vida plena (como Ressurreição Verdadeira, sem custo material)."
    }),
    trv({
      id: "trv_safira_predizer_tempo",
      name: "Safira de Predizer o Tempo",
      rarity: "Comum",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      valuePo: 60,
      weightKg: 0.05,
      unidentifiedName: "Pequena Safira Lapidada Que Muda de Matiz ao Entardecer",
      surfaceDesc: "Gema portátil muito popular entre capitães e caravaneiros pela sua leitura simples do clima.",
      effect: "Indica infalivelmente a previsão climática das próximas 24 horas através da sua cor: azul cristalino para sol/céu limpo, cinza-azulado para nublado, rosa-claro para chuva e rosa-escuro vibrante para tempestade severa ou nevasca."
    }),
    trv({
      id: "trv_safira_raios",
      name: "Safira de Raios",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "armaments"],
      valuePo: 3000,
      weightKg: 0.2,
      unidentifiedName: "Safira Gigante Lapidada (Com Aparência de Gema Falsa)",
      surfaceDesc: "Originária dos reinos árabes; um joalheiro experiente juraria tratar-se de vidro azulado barato até ela faiscar.",
      effect: "Ação (1×/amanhecer): segure a gema, mentalize 1 alvo visível a até 24 metros e profira a palavra de ativação. Arcos elétricos disparam da safira diretamente contra o alvo causando 6d6 de dano Elétrico mágico (TR de Constituição ou Destreza CD 15 metade)."
    }),
    trv({
      id: "trv_safira_resistencia_raios",
      name: "Safira de Resistência a Raios (Acumuladora)",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["armaments", "arcana"],
      valuePo: 1800,
      weightKg: 0.1,
      isConsumable: true,
      unidentifiedName: "Safira Azul-Escura Que Atrai Estática Próxima",
      surfaceDesc: "Escurece progressivamente rumo ao negro sólido conforme absorve descargas elétricas.",
      effect: "Efeito passivo automático (não pode ser desligado): sempre que você ou qualquer criatura em 9 metros sofrer dano Elétrico (natural ou mágico), a safira puxa e absorve o dano integralmente até um limite cumulativo vitalício de 66 pontos de dano! Ao atingir ou exceder 66 pontos, a gema enegrecida explode destruindo-se (causando 1d6 Concussão + o dano excedente em 1,5 m — aventureiros astutos deixam a gema quase cheia perto de inimigos!)."
    }),
    trv({
      id: "trv_safira_silencio",
      name: "Safira de Silêncio Perpétuo",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      valuePo: 3200,
      weightKg: 0.15,
      unidentifiedName: "Safira Fria Guardada em Caixa Forrada de Madeira Nobre",
      surfaceDesc: "Assim que a tampa da caixa especial é aberta, todos os ruídos do aposento cessam de imediato.",
      effect: "Irradia PERMANENTEMENTE uma esfera da magia Silêncio com 4,5 metros de raio centrada na gema (impedindo qualquer som ou magia com componente Verbal na área). O poder NÃO pode ser desligado por palavras de comando — a única maneira de contê-lo é fechando a gema dentro de sua caixa especial de madeira nobre (Ação Utilizar para abrir ou fechar)."
    }),
    trv({
      id: "trv_safira_voo",
      name: "Safira de Voo",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["implements", "arcana"],
      valuePo: 3600,
      weightKg: 0.15,
      unidentifiedName: "Safira Grande com Sulcos Para Segurar Com Ambas as Mãos",
      surfaceDesc: "Gema curiosamente resistente ao vento que dispara em alta velocidade assim que ativada.",
      effect: "Ação: ao proferir o comando segurando a pedra firmemente, a safira alça voo sozinha a impressionantes 27 metros por rodada (velocidade constante — não desacelera no ar!), carregando quem estiver agarrado a ela por até 1 hora/amanhecer. Enquanto segura a gema em voo, você jamais escorrega dela (sem teste de Força/Destreza), mas precisa usar ambas as mãos e toda sua atenção para guiá-la — ficando incapaz de atacar ou conjurar enquanto voa."
    }),

    /* ===================== CALÇADOS, SCROLLS, SIMBIONTE & SINO ===================== */
    trv({
      id: "trv_sapatilhas_dancar",
      name: "Sapatilhas de Dançar de Priscilla",
      rarity: "Comum",
      itemType: "Vestimenta",
      themes: ["implements"],
      valuePo: 100,
      weightKg: 0.3,
      unidentifiedName: "Sapatilhas de Cetim Brilhante com Fitas Longas",
      surfaceDesc: "Encomendadas para um grande baile em Arcádia; brilham suavemente sob a luz da lua.",
      effect: "Funcionam apenas à noite ou sob luz lunar. Com uma Ação Bônus, mudam de cor para combinar perfeitamente com qualquer vestido ou traje. Enquanto as veste à noite, você nunca se cansa ao dançar, recebe proficiência (ou +2/Vantagem) em Atuação (Dança) e Acrobacia, e tem Vantagem em TR de Constituição contra fadiga noturna."
    }),
    trv({
      id: "trv_sapatos_cimento",
      name: "Sapatos de Cimento",
      rarity: "Incomum",
      itemType: "Vestimenta",
      themes: ["armaments", "implements"],
      cursed: true,
      valuePo: 350,
      weightKg: 1,
      unidentifiedName: "Sapatos Comuns Que Ficam Acinzentados sob Comando",
      surfaceDesc: "Levíssimos ao caminhar normalmente, mas adquirem a densidade do granito quando acionados.",
      effect: "Ação Bônus (ativar/desativar): enquanto ativados, seus pés adquirem peso e dureza de concreto apenas contra alvos externos — você tem Vantagem contra ser empurrado/derrubado, trava portas com força equivalente a FOR 18 e desfere chutes mágicos causando 1d8 + FOR Concussão (dano dobrado contra portas/objetos). PERIGO MORTAL NA ÁGUA: se entrar em água funda usando estes sapatos, eles travam afundando-o imediatamente (Atletismo CD 20 para descalçá-los antes de afogar!)."
    }),
    trv({
      id: "trv_scroll_protecao_criaturas",
      name: "Scroll de Proteção contra Criaturas",
      rarity: "Raro",
      itemType: "Pergaminho",
      themes: ["arcana", "relics"],
      valuePo: 1000,
      weightKg: 0.05,
      isConsumable: true,
      unidentifiedName: "Pergaminho Ritualístico Selado com Símbolo de Círculo",
      surfaceDesc: "Ritual semipronto utilizável por qualquer pessoa treinada em Arcanismo ou Religião; queima em cinzas ao ativar.",
      effect: "1 minuto para traçar o círculo no chão e queimar o pergaminho (consumível; falha se a linha do círculo for interrompida). Cria por 10 minutos uma cúpula impenetrável (raio até 3 m) contra 1 categoria de criatura gravada no scroll (Dragões, Vampiros, Corruptores, Celestiais, Espíritos ou Fadas): criaturas daquela categoria não podem entrar nem atingir ninguém no interior (nem com projéteis ou magias). Quem está dentro pode atacar para fora com magias ou armas à distância, mas cruzar o círculo quebra a barreira."
    }),
    trv({
      id: "trv_scroll_protecao_elemental",
      name: "Scroll de Proteção Elemental",
      rarity: "Incomum",
      itemType: "Pergaminho",
      themes: ["arcana", "relics"],
      valuePo: 200,
      weightKg: 0.05,
      isConsumable: true,
      unidentifiedName: "Pergaminho de Círculo Gravado com Glifo Elemental",
      surfaceDesc: "Pergaminho de defesa grupal destinado a abrigar um grupo inteiro contra tormentas ou ataques elementais.",
      effect: "Ação (1 rodada para traçar o círculo e incinerar o pergaminho; consumível): cria por 10 minutos uma zona circular de 3 metros de raio sintonizada a 1 elemento (Ácido, Frio, Elétrico, Fogo, Veneno, Radiante, Necrótico ou Petrificação). Todas as criaturas dentro do círculo recebem Resistência (ou Imunidade em exemplares Raros) ao tipo de dano ou condição especificado enquanto não cruzarem a borda."
    }),
    trv({
      id: "trv_scroll_mirabilis",
      name: "Scroll Mirabilis de Del Vecchio",
      rarity: "Raro",
      itemType: "Pergaminho",
      themes: ["arcana"],
      valuePo: 1200,
      weightKg: 0.05,
      isConsumable: true,
      unidentifiedName: "Pergaminho de Encadernação com Selo de Fênix",
      surfaceDesc: "Última criação do mago Maxwell Del Vecchio para proteger seu grimório contra todas as catástrofes.",
      effect: "Ritual de 10 minutos (consumível): lido sobre 1 livro ou grimório (até 3 livros em exemplares raros), queimando o scroll e espalhando as cinzas sobre a capa. O livro torna-se PERMANENTEMENTE impermeável, à prova de fogo (natural ou mágico), ácido, quedas e desgaste — e mesmo se rasgado ou cortado ao meio, suas páginas regeneram-se integralmente em 1d6 rodadas!"
    }),
    trv({
      id: "trv_simbionte_infernal",
      name: "Simbionte Infernal (Armadura Viva — Séries H–K)",
      rarity: "Muito Raro",
      itemType: "Armadura",
      themes: ["armaments", "arcana"],
      attunement: true,
      cursed: true,
      valuePo: 26000,
      weightKg: 2,
      magicBonus: 2,
      unidentifiedName: "Massa Escura Viscosa e Pulsante Que Envolve a Pele Como Tecido",
      surfaceDesc: "Parasita neural forjado por alquimistas infernais; molda-se em vestes ou armaduras segundo sua própria estética sinistra.",
      effect: "Armadura Viva sintonizada à epiderme (arrancá-la à força exige Atletismo CD 22 e causa 4d6 Cortante). Molda-se à vontade em roupas comuns ou armadura completa (CA 16 + DES máx. +2, ou CA 18 na Série K; sem penalidade em Furtividade). Possui 24 PV próprios (regenera 2 PV/hora): Reação para interceptar um ataque absorvendo o dano nos PV do simbionte; Ação Bônus para atacar com garras, lâminas ou tentáculos (alcance 4,5 m na Série K; +PB+FOR/DES, 2d6+2 Cortante). PARASITISMO: drena 1 PV por dia do hospedeiro e reduz pela metade a cura natural de Descansos Longos."
    }),
    trv({
      id: "trv_sino_despertar",
      name: "Sino de Despertar (e Sino do Bom Despertar)",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements", "relics"],
      valuePo: 350,
      weightKg: 0.3,
      unidentifiedName: "Sino de Mão de Prata Clara com Badalo Dourado",
      surfaceDesc: "Pequeno sino cujo repique cristalino dissipa sonolência e brumas mentais no mesmo instante.",
      effect: "Ação: ao badalar o sino, todas as criaturas adormecidas em um raio de 6 metros acordam imediatamente — inclusive encerrando sono mágico (como a magia Sono, Orbe de Morpheus ou esporos soporíferos). Variante Rara (Sino do Bom Despertar, 2.400 po, 1×/dia): qualquer aliado que tenha dormido ao menos 4 horas ao ouvir o sino desperta completamente revigorado com todos os benefícios de um Descanso Longo de 8 horas (incluindo preparação de magias)!"
    })
  ];

  const reg = global.LIVRO_ALMA_REGISTRO_ITENS_MAGICOS || global.LIVRO_ALMA_ITENS_MAGICOS;
  if (reg && typeof reg.registerMagicItems === "function") {
    reg.registerMagicItems(TREVAS_LOTE_14, {
      packId: "trevas_lote_14",
      label: "Trevas/Arkanum — Lote 14 (Relíquias de Zuppani a Sino • 45 itens)",
      source: "Trevas/Arkanum",
      priority: 3
    });
  }

  global.LIVRO_ALMA_TREVAS_LOTE_14 = TREVAS_LOTE_14;
})(window);
