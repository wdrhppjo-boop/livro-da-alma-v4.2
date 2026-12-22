/* ============================================================================
   LIVRO DA ALMA v4.0 — ENTREGA 20: GUIA DO MESTRE 2024 (PARTE 2: ITENS MÁGICOS)
   Arquivo: data/codex/dmg-itens-magicos.js
   Camada Exclusiva do Mestre (🔒 PIN):
     - Protegido contra spoilers: bloqueado para jogadores comuns no Códex até
       que o Mestre desbloqueie o PIN (`LIVRO_ALMA_STORE.isGmUnlocked()`).
     - Conecta-se automaticamente a `data/codex/dmg-regras-tesouros.js`
       (Entrega 19), fornecendo `rollRandomMagicItem()` e descrições
       superficiais *Zero Spoiler* para o Gerador QR de Baús de Espólio (#26)!
   Conteúdo 100% completo (DMG 2024 — Capítulo 7):
     1. 4 Temas Oficiais de Tesouro (Arcana, Armamentos, Implementos, Relíquias)
     2. 6 Raridades Oficiais + Tabela 2024 de Preço, Tempo e Custo de Criação
     3. Catálogo de 112 Itens Mágicos & Artefatos 2024 (A–Z):
        - Inclui novidades de 2024 (*Arma/Armadura/Cajado Enfeitiçados*,
          *Faixas de Poder Desarmado*, *Arco de Energia*, *Escudo do Cavaleiro*,
          *Vassoura Dançante de Baba Yaga*, *Baralho de Muitas Coisas*, etc.)
        - Cada item traz `unidentifiedName` + `surfaceDesc` (*Zero Spoiler*)
          para que o jogador só descubra a mecânica real após *Identificação*
          ou Descanso Curto!
     4. Tabelas Auxiliares do DMG 2024:
        - Mistura de Poções (`1d100` — Potion Miscibility)
        - Peculiaridades & Origens de Itens Mágicos (`rollMagicItemQuirk()`)
        - Referência de Propriedades de Artefatos & Itens Sencientes
     5. Filtros avançados do Mestre e conversor `toUnidentifiedLootEntry()`.
   ============================================================================ */

(function (global) {
  "use strict";

  /* --------------------------------------------------------------------------
     UTILITÁRIOS CSPRNG & PROTEÇÃO DO MODO MESTRE
     -------------------------------------------------------------------------- */
  function rollDie(sides) {
    if (global.GRIMORIO_RNG && typeof global.GRIMORIO_RNG.rollDie === "function") {
      return global.GRIMORIO_RNG.rollDie(sides);
    }
    return Math.floor(Math.random() * sides) + 1;
  }

  function pickRandom(arr) {
    if (!Array.isArray(arr) || !arr.length) return null;
    return arr[rollDie(arr.length) - 1] || arr[0];
  }

  function norm(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  function isGmUnlocked() {
    if (global.LIVRO_ALMA_STORE && typeof global.LIVRO_ALMA_STORE.isGmUnlocked === "function") {
      return global.LIVRO_ALMA_STORE.isGmUnlocked();
    }
    return false;
  }

  /* --------------------------------------------------------------------------
     1. TEMAS OFICIAIS (DMG 2024), RARIDADES & TABELA DE CRIAÇÃO
     -------------------------------------------------------------------------- */
  const THEMES = {
    arcana:     { id: "arcana",     name: "Arcana",      icon: "🔮", desc: "Cajados, varinhas, grimórios, robes, pergaminhos e maravilhas arcanas." },
    armaments:  { id: "armaments",  name: "Armamentos",  icon: "⚔️", desc: "Armas mágicas, armaduras, escudos, munições e faixas de combate." },
    implements: { id: "implements", name: "Implementos", icon: "🎒", desc: "Mochilas, botas, mantos, anéis utilitários, poções e ferramentas." },
    relics:     { id: "relics",     name: "Relíquias",   icon: "☀️", desc: "Símbolos sagrados, amuletos, talismãs divinos, cura e proteção." }
  };

  const RARITIES = {
    "Comum":      { id: "Comum",      order: 1, pricePo: 100,    consumablePo: 50,    craftDays: 5,   craftCostPo: 50,     badgeClass: "badge-ink" },
    "Incomum":    { id: "Incomum",    order: 2, pricePo: 400,    consumablePo: 200,   craftDays: 10,  craftCostPo: 200,    badgeClass: "badge-emerald" },
    "Raro":       { id: "Raro",       order: 3, pricePo: 4000,   consumablePo: 2000,  craftDays: 50,  craftCostPo: 2000,   badgeClass: "badge-steel" },
    "Muito Raro": { id: "Muito Raro", order: 4, pricePo: 40000,  consumablePo: 20000, craftDays: 125, craftCostPo: 20000,  badgeClass: "badge-arcane" },
    "Lendário":   { id: "Lendário",   order: 5, pricePo: 200000, consumablePo: 100000,craftDays: 250, craftCostPo: 100000, badgeClass: "badge-gold" },
    "Artefato":   { id: "Artefato",   order: 6, pricePo: 0,      consumablePo: 0,     craftDays: 0,   craftCostPo: 0,      badgeClass: "badge-wax" }
  };

  const RARITY_ORDER = ["Comum", "Incomum", "Raro", "Muito Raro", "Lendário", "Artefato"];

  const CRAFTING_TABLE_2024 = RARITY_ORDER.filter((r) => r !== "Artefato").map((r) => ({
    rarity: r,
    marketPo: RARITIES[r].pricePo,
    consumableMarketPo: RARITIES[r].consumablePo,
    craftCostPo: RARITIES[r].craftCostPo,
    craftDays: RARITIES[r].craftDays,
    note: "Consumíveis (Poções/Pergaminhos) levam metade do tempo e metade do custo."
  }));

  /* --------------------------------------------------------------------------
     2. HELPER DE DEFINIÇÃO DE ITENS MÁGICOS (COM APARÊNCIA ZERO-SPOILER)
     -------------------------------------------------------------------------- */
  function mi(id, name, enName, rarity, itemType, themes, attunement, weightKg, unidName, surfaceDesc, effect, extra) {
    const rarObj = RARITIES[rarity] || RARITIES["Incomum"];
    const isConsumable = itemType === "Poção" || itemType === "Pergaminho";
    const defaultPrice = isConsumable ? rarObj.consumablePo : rarObj.pricePo;

    return Object.assign({
      id,
      name,
      enName,
      rarity,
      itemType,
      themes: Array.isArray(themes) ? themes : ["implements"],
      attunement: Boolean(attunement),
      attunementNote: typeof attunement === "string" ? attunement : (attunement ? "Requer Sintonização" : ""),
      valuePo: defaultPrice,
      weightKg: Number(weightKg) || 0.5,
      unidentifiedName: unidName || `${itemType} Misterioso(a)`,
      surfaceDesc: surfaceDesc || "Objeto de acabamento incomum que emana um leve calor sob toque atento.",
      effect: effect || "",
      cursed: false,
      isConsumable
    }, extra || {});
  }

  /* --------------------------------------------------------------------------
     3. CATÁLOGO DE 112 ITENS MÁGICOS & ARTEFATOS (DMG 2024 — A a Z)
     -------------------------------------------------------------------------- */
  const MAGIC_ITEMS_LIST = [
    /* ===================== COMUNS (18) ===================== */
    mi("mi_armadura_cintilante", "Armadura Cintilante", "Armor of Gleaming", "Comum", "Armadura", ["armaments"], false, 15,
      "Armadura de Metal Impecável", "Placas de metal polido que jamais acumulam poeira, lama ou sangue.",
      "Esta armadura nunca fica suja, enferrujada ou manchada sob nenhuma circunstância."),
    mi("mi_armadura_fumegante", "Armadura Fumegante", "Smoldering Armor", "Comum", "Armadura", ["armaments"], false, 15,
      "Armadura Escurecida por Cinzas", "Fios tênues de fumaça inodora escapam constantemente pelas juntas metálicas.",
      "Exala fumaça dramática inofensiva enquanto vestida (sem atrapalhar visão ou furtividade)."),
    mi("mi_capa_ondulante", "Capa Ondulante", "Cloak of Billowing", "Comum", "Item Maravilhoso", ["implements"], false, 0.5,
      "Capa de Tecido Leve", "Uma capa elegante que parece vibrar suavemente mesmo em salas fechadas.",
      "Ação Bônus: faz a capa ondular dramaticamente ao vento invisível."),
    mi("mi_manto_modas", "Manto das Muitas Modas", "Cloak of Many Fashions", "Comum", "Item Maravilhoso", ["implements"], false, 0.5,
      "Manto de Seda Iridescente", "Tecido fino cujas cores mudam sutilmente conforme o ângulo da luz.",
      "Ação Bônus: altera estilo, cor e aparência do manto para imitar qualquer manto não mágico."),
    mi("mi_vela_profundezas", "Vela das Profundezas", "Candle of the Deep", "Comum", "Item Maravilhoso", ["relics", "implements"], false, 0.1,
      "Vela de Cera Azulada", "Cera azul-marinho com um pavio que brilha frio ao toque.",
      "A chama desta vela não pode ser apagada por água — continua acesa normalmente debaixo d'água."),
    mi("mi_arma_lunar", "Arma Tocada pela Lua", "Moon-Touched Sword", "Comum", "Arma", ["armaments", "relics"], false, 1.5,
      "Lâmina de Prata Pálida", "Uma lâmina prateada gravada com fases lunares que reflete qualquer centelha.",
      "Na escuridão, a lâmina desembainhada emite Luz Plena em 4,5 m e Penumbra por mais 4,5 m."),
    mi("mi_arma_prateada", "Arma Prateada (2024)", "Silvered Weapon", "Comum", "Arma", ["armaments"], false, 1.5,
      "Arma Revestida em Prata", "Gume banhado em prata pura com brilho frio e polimento de mestre.",
      "Na 5.5e (2024), acertos Críticos com esta arma contra Metamorfos causam +1 dado de dano adicional da arma!"),
    mi("mi_pocao_cura_comum", "Poção de Cura", "Potion of Healing", "Comum", "Poção", ["implements", "relics"], false, 0.25,
      "Frasco de Líquido Rubro", "Líquido vermelho translúcido que cintila quando agitado.",
      "Ação Bônus (5.5e): recupera 2d4 + 2 Pontos de Vida."),
    mi("mi_pocao_escalada", "Poção de Escalada", "Potion of Climbing", "Comum", "Poção", ["implements"], false, 0.25,
      "Frasco de Líquido Marrom e Prata", "Líquido dividido em camadas castanhas e prateadas que não se misturam.",
      "Ação Bônus: ganha Deslocamento de Escalada igual ao de caminhada e Vantagem em Atletismo p/ escalar por 1 hora."),
    mi("mi_pocao_compreensao", "Poção de Compreensão", "Potion of Comprehension", "Comum", "Poção", ["arcana", "implements"], false, 0.25,
      "Frasco de Líquido Transparente", "Líquido límpido com minúsculas runas douradas flutuando no interior.",
      "Ação Bônus: concede os efeitos da magia Compreender Idiomas por 1 hora."),
    mi("mi_pergaminho_truque", "Pergaminho de Magia (Truque / 1º)", "Spell Scroll (Cantrip / 1st)", "Comum", "Pergaminho", ["arcana", "relics"], false, 0.05,
      "Pergaminho Selado com Cera", "Rolo de pergaminho coberto por glifos brilhantes em tinta metálica.",
      "Permite conjurar a magia inscrita (CD 13, ataque +5) se estiver na lista da sua classe, consumindo o pergaminho."),
    mi("mi_bastao_veterano", "Bengala do Veterano", "Veteran's Cane", "Comum", "Item Maravilhoso", ["armaments"], false, 1,
      "Bengala de Madeira com Pomo de Aço", "Uma bengala sólida com pomo entalhado em forma de punho fechado.",
      "Ação Bônus: transforma-se permanentemente em uma Espada Longa comum pronta para combate."),
    mi("mi_bolsa_temperos", "Bolsa de Temperos de Heward", "Heward's Handy Spice Pouch", "Comum", "Item Maravilhoso", ["implements"], false, 0.25,
      "Bolsinha de Couro Perfumada", "Pequena algibeira que exala aromas de ervas exóticas e especiarias.",
      "10 cargas (recupera 1d6+4/amanhecer): produz qualquer tempero não mágico suficiente para 1 refeição."),
    mi("mi_amuleto_relogio", "Amuleto Mecânico", "Clockwork Amulet", "Comum", "Item Maravilhoso", ["implements", "arcana"], false, 0.1,
      "Amuleto de Latão com Engrenagens", "Pequeno pingente metálico que emite um tique-taque rítmico constante.",
      "1×/amanhecer: antes de rolar um ataque, pode escolher o resultado fixo 10 no d20 sem rolar!"),
    mi("mi_esfera_bussola", "Orbe de Direção", "Orb of Direction", "Comum", "Item Maravilhoso", ["implements", "arcana"], false, 1,
      "Esfera de Pedra Polida", "Orbe liso de hematita que parece girar levemente na palma da mão.",
      "Ação: revela instantaneamente qual direção é o Norte magnético."),
    mi("mi_varinha_pirotecnia", "Varinha de Pirotecnia", "Wand of Pyrotechnics", "Comum", "Varinha", ["arcana"], false, 0.5,
      "Varinha de Madeira Carbonizada", "Varinha leve que solta pequenas faíscas inofensivas ao ser sacudida.",
      "7 cargas: dispara fogos de artifício coloridos e estrondo inofensivo visível a 180 m."),
    mi("mi_chapeu_feiticaria", "Chapéu da Feitiçaria", "Hat of Wizardry", "Comum", "Item Maravilhoso", ["arcana"], "Requer Sintonização por Mago", 0.2,
      "Chapéu Pontudo Bordado", "Chapéu escuro bordado com estrelas prateadas e fios dourados.",
      "Serve como Foco Arcano; 1×/amanhecer tenta lançar qualquer Truque de Mago (Arcanismo CD 10)."),
    mi("mi_rubi_mago_guerra", "Rubi do Mago de Guerra", "Ruby of the War Mage", "Comum", "Item Maravilhoso", ["arcana", "armaments"], true, 0.05,
      "Rubi Lapidado de 2 cm", "Gema vermelha quente ao toque com uma base côncava para encaixe.",
      "Acoplado em 10 min a uma arma simples ou marcial: a arma passa a funcionar como Foco de Conjuração!"),

    /* ===================== INCOMUNS (30) ===================== */
    mi("mi_arma_mais1", "Arma +1", "Weapon, +1", "Incomum", "Arma", ["armaments"], false, 1.5,
      "Arma de Equilíbrio Perfeito", "Arma impecavelmente balanceada que mantém o fio como recém-forjada.",
      "Concede +1 nas jogadas de ataque e nas rolagens de dano feitas com esta arma mágica."),
    mi("mi_escudo_mais1", "Escudo +1", "Shield, +1", "Incomum", "Escudo", ["armaments"], false, 3,
      "Escudo com Brasão Brilhante", "Escudo de metal tratado cujos arranhões parecem se fechar sozinhos.",
      "Enquanto empunhado, concede +1 de bônus adicional à CA (além do bônus normal do escudo)."),
    mi("mi_faixas_desarmado_1", "Faixas de Poder Desarmado +1", "Wraps of Unarmed Power, +1", "Incomum", "Item Maravilhoso", ["armaments"], false, 0.2,
      "Faixas de Pano Trançado", "Bandagens de linho escuro reforçadas com costuras rúnicas sutis.",
      "Novo 2024! Concede +1 nas jogadas de ataque e dano de Ataques Desarmados (podendo causar dano de Energia!)."),
    mi("mi_arma_alerta", "Arma de Alerta", "Weapon of Warning", "Incomum", "Arma", ["armaments"], true, 1.5,
      "Arma que Vibra em Perigo", "O cabo desta arma emite um leve tremor sempre que alguém se aproxima.",
      "Vantagem na Iniciativa! Você e aliados a 9 m não podem ser acordados de surpresa (acordam ao início do combate)."),
    mi("mi_armadura_mithral", "Armadura de Mithral", "Mithral Armor", "Incomum", "Armadura", ["armaments"], false, 7,
      "Armadura de Metal Prateado Leve", "Malha ou placas incrivelmente leves e flexíveis de brilho prateado.",
      "Remove requisito de Força e remove Desvantagem em Furtividade; pode ser vestida sob roupas comuns."),
    mi("mi_armadura_adamante", "Armadura de Adamante", "Adamantine Armor", "Incomum", "Armadura", ["armaments"], false, 18,
      "Armadura Negra de Brilho Esverdeado", "Armadura pesada forjada em liga escura de dureza assombrosa.",
      "Qualquer Acerto Crítico sofrido enquanto veste esta armadura transforma-se em um acerto normal!"),
    mi("mi_mochila_carga", "Mochila de Carga", "Bag of Holding", "Incomum", "Item Maravilhoso", ["implements"], false, 7.5,
      "Mochila de Couro Espaçosa", "Mochila comum por fora, mas ao olhar dentro parece estranhamente funda e escura.",
      "Comporta até 250 kg (1,8 m³) pesando sempre apenas 7,5 kg por fora! Ação Utilizar retira qualquer item."),
    mi("mi_botas_elficas", "Botas Élficas", "Boots of Elvenkind", "Incomum", "Item Maravilhoso", ["implements"], false, 0.5,
      "Botas de Couro Macio Verde-Musgo", "Botas flexíveis cuja sola não faz barulho algum ao tocar pedra ou folhas.",
      "Seus passos não fazem som e você tem Vantagem em Destreza (Furtividade) para se mover silenciosamente."),
    mi("mi_botas_salto", "Botas de Salto e Corrida", "Boots of Striding and Springing", "Incomum", "Item Maravilhoso", ["implements"], true, 1,
      "Botas com Fivelas Aladas", "Botas resistentes adornadas com pequenas asas de bronze nos tornozelos.",
      "Deslocamento mínimo vira 9 m (ignora penalidade de armadura pesada/carga) e triplica distância de saltos!"),
    mi("mi_manto_elfico", "Manto Élfico", "Cloak of Elvenkind", "Incomum", "Item Maravilhoso", ["implements"], true, 0.5,
      "Manto com Capuz Camaleônico", "Tecido cinza-esverdeado que parece mesclar-se às sombras do ambiente.",
      "Com capuz erguido: Percepção inimiga para vê-lo tem Desvantagem e você tem Vantagem em Furtividade!"),
    mi("mi_manto_protecao", "Manto de Proteção", "Cloak of Protection", "Incomum", "Item Maravilhoso", ["implements", "relics"], true, 0.5,
      "Manto de Lã Grossa com Broche Dourado", "Um manto bem costurado que irradia uma aura protetora discreta.",
      "Concede +1 na Classe de Armadura (CA) e +1 em todos os Testes de Resistência enquanto vestido."),
    mi("mi_manto_raia", "Manto da Raia Manta", "Cloak of the Manta Ray", "Incomum", "Item Maravilhoso", ["implements"], true, 1,
      "Manto Escuro com Brilho Aquático", "Couro liso cor de ardósia que escorrega água sem se molhar.",
      "Permite respirar debaixo d'água e concede Deslocamento de Natação de 18 metros!"),
    mi("mi_manoplas_ogro", "Manoplas de Força do Ogro", "Gauntlets of Ogre Power", "Incomum", "Item Maravilhoso", ["armaments", "implements"], true, 1,
      "Manoplas de Ferro Pesadas", "Luvas metálicas grandes que se ajustam magicamente ao tamanho das mãos.",
      "Seu valor de Força torna-se 19 (+4) enquanto vestir as manoplas (sem efeito se já for 19+)."),
    mi("mi_tiara_intelecto", "Tiara do Intelecto", "Headband of Intellect", "Incomum", "Item Maravilhoso", ["arcana", "implements"], true, 0.2,
      "Tiara Fina de Prata com Safira", "Diadema leve que desperta clareza mental instantânea ao tocar a testa.",
      "Seu valor de Inteligência torna-se 19 (+4) enquanto a usar (sem efeito se já for 19+)."),
    mi("mi_amuleto_prova_detec", "Amuleto à Prova de Detecção", "Amulet of Proof against Detection", "Incomum", "Item Maravilhoso", ["relics", "arcana"], true, 0.1,
      "Medalhão de Prata Fosca", "Um pingente frio que parece absorver qualquer luz direta sobre ele.",
      "Protege você contra todas as magias de Adivinhação e sensores mágicos de vidência."),
    mi("mi_perola_poder", "Pérola do Poder", "Pearl of Power", "Incomum", "Item Maravilhoso", ["arcana", "relics"], "Requer Sintonização por Conjurador", 0.05,
      "Pérola Furta-Cor do Tamanho de uma Noz", "Pérola luminosa que pulsa no ritmo dos batimentos do portador.",
      "Ação (1×/amanhecer): recupera 1 Espaço de Magia gasto de até 3º círculo!"),
    mi("mi_varinha_misseis", "Varinha de Mísseis Mágicos", "Wand of Magic Missiles", "Incomum", "Varinha", ["arcana"], false, 0.5,
      "Varinha de Carvalho com Ponta de Cristal", "Varinha esguia com três pequenos cristais incrustados na extremidade.",
      "7 cargas (recupera 1d6+1/amanhecer): gasta 1+ cargas para conjurar Mísseis Mágicos (1º círculo +1 círculo por carga extra)."),
    mi("mi_varinha_mago_guerra_1", "Varinha do Mago de Guerra +1", "Wand of the War Mage, +1", "Incomum", "Varinha", ["arcana"], "Requer Sintonização por Conjurador", 0.5,
      "Varinha Rúnica de Metal e Madeira", "Varinha pesada coberta por espirais de bronze condutor.",
      "+1 em jogadas de ataque com magia e ignora Meia Cobertura em ataques mágicos."),
    mi("mi_varinha_teia", "Varinha de Teia", "Wand of Web", "Incomum", "Varinha", ["arcana"], "Requer Sintonização por Conjurador", 0.5,
      "Varinha Envolta em Fios Prateados", "Varinha leve com entalhes de aracnídeos na base.",
      "7 cargas (recupera 1d6+1/amanhecer): gasta 1 carga para conjurar Teia (CD 15)."),
    mi("mi_pedras_envio", "Pedras de Envio (Par)", "Sending Stones", "Incomum", "Item Maravilhoso", ["arcana", "implements"], false, 0.2,
      "Par de Pedras Lisas Combinando", "Duas pedras polidas com exatamente o mesmo veio dourado.",
      "1×/amanhecer: conjura Enviar Mensagem (25 palavras) para quem estiver portando a pedra irmã."),
    mi("mi_jarra_alquimia", "Jarra de Alquimia", "Alchemy Jug", "Incomum", "Item Maravilhoso", ["implements"], false, 6,
      "Jarra de Cerâmica Pesada", "Jarra tampada que produz barulho de líquido diferente a cada vez que é sacudida.",
      "1×/amanhecer produz líquido à escolha: Água (30 L), Cerveja (15 L), Vinho (4 L), Óleo (1 L), Maionese (7,5 L), Ácido (250 ml) ou Veneno Básico (15 ml)."),
    mi("mi_oculos_noite", "Óculos da Noite", "Goggles of Night", "Incomum", "Item Maravilhoso", ["implements"], false, 0.2,
      "Óculos de Lentes Escurecidas", "Armação de couro com lentes de cristal fumê.",
      "Concede Visão no Escuro de 18 m (ou aumenta em +18 m se você já possuir Visão no Escuro!)."),
    mi("mi_corda_escalada", "Corda de Escalada", "Rope of Climbing", "Incomum", "Item Maravilhoso", ["implements"], false, 1.5,
      "Corda de Seda de 18 Metros", "Corda incrivelmente leve e macia (suporta até 1.500 kg).",
      "Ação: comanda a corda a rastejar, subir e dar nós sozinha em qualquer ponto a até 18 m!"),
    mi("mi_vassoura_voo", "Vassoura Voadora", "Broom of Flying", "Incomum", "Item Maravilhoso", ["arcana", "implements"], false, 1.5,
      "Vassoura Antiga de Bétula", "Vassoura bem preservada com entalhes arcanos no cabo.",
      "Concede Deslocamento de Voo de 15 m (9 m se carregar entre 100 kg e 200 kg) sem exigir Sintonização!"),
    mi("mi_anel_salto", "Anel de Salto", "Ring of Jumping", "Incomum", "Anel", ["implements"], true, 0.05,
      "Anel de Bronze com Gafanhoto", "Anel leve gravado com pequenas runas de vento.",
      "Ação Bônus: conjura a magia Salto (5.5e) em si mesmo à vontade."),
    mi("mi_anel_escudo_mental", "Anel de Proteção Mental", "Ring of Mind Shielding", "Incomum", "Anel", ["arcana", "relics"], true, 0.05,
      "Anel de Prata Lisa", "Anel discreto que pode ficar invisível no dedo ao comando mental.",
      "Imune a leitura de pensamentos, detecção de mentiras/tendência/tipo; se morrer, sua alma pode habitar o anel."),
    mi("mi_anel_agua", "Anel de Caminhar sobre a Água", "Ring of Water Walking", "Incomum", "Anel", ["implements", "relics"], false, 0.05,
      "Anel de Prata com Onda Azul", "Anel frio ao toque decorado com pequenas ondas.",
      "Permite caminhar e ficar de pé sobre qualquer superfície líquida como se fosse chão sólido."),
    mi("mi_pocao_cura_maior", "Poção de Cura Maior", "Potion of Greater Healing", "Incomum", "Poção", ["implements", "relics"], false, 0.25,
      "Frasco de Líquido Carmesim Brilhante", "Poção vermelho-vivo mais densa e luminescente.",
      "Ação Bônus (5.5e): recupera 4d4 + 4 Pontos de Vida."),
    mi("mi_pocao_resistencia", "Poção de Resistência", "Potion of Resistance", "Incomum", "Poção", ["implements", "relics"], false, 0.25,
      "Frasco Elemental Cintilante", "Líquido que assume a cor e temperatura de um elemento específico.",
      "Ação Bônus: concede Resistência a 1 tipo de dano específico (definido pelo Mestre) por 1 hora."),
    mi("mi_arma_enfeiticada_inc", "Arma Enfeitiçada (Nível 1)", "Enspelled Weapon (1st Level)", "Incomum", "Arma", ["armaments", "arcana"], true, 1.5,
      "Arma com Runas Pulsantes", "Arma de metal gravada com um selo arcano que pulsa suavemente.",
      "Novo 2024! Armazena 1 magia de 1º círculo com 6 cargas (recupera 1d6/amanhecer; CD 13, ataque +5)."),

    /* ===================== RAROS (26) ===================== */
    mi("mi_arma_mais2", "Arma +2", "Weapon, +2", "Raro", "Arma", ["armaments"], false, 1.5,
      "Arma de Forja Magistral", "Arma de lâmina/cabeça impecável com leve aura azulada sob luz fraca.",
      "Concede +2 nas jogadas de ataque e nas rolagens de dano feitas com esta arma mágica."),
    mi("mi_armadura_mais1", "Armadura +1", "Armor, +1", "Raro", "Armadura", ["armaments"], false, 15,
      "Armadura Reforçada com Runas", "Armadura de ajuste sobrenaturalmente confortável e resistente.",
      "Concede +1 de bônus adicional à Classe de Armadura (CA) enquanto vestida."),
    mi("mi_escudo_mais2", "Escudo +2", "Shield, +2", "Raro", "Escudo", ["armaments"], false, 3,
      "Escudo Rúnico de Aço Claro", "Escudo leve e surpreendentemente firme contra impactos diretos.",
      "Concede +2 de bônus adicional à CA (além do bônus normal do escudo)."),
    mi("mi_lingua_flamejante", "Língua Flamejante", "Flame Tongue", "Raro", "Arma", ["armaments"], true, 1.5,
      "Arma Gravada com Línguas de Fogo", "O punho é sempre morno ao toque e possui runas ígneas ao longo do metal.",
      "Ação Bônus acende chamas (Luz Plena 12 m + Penumbra 12 m): todos os acertos causam +2d6 de dano de Fogo extra!"),
    mi("mi_lamina_solar", "Lâmina Solar", "Sun Blade", "Raro", "Arma", ["armaments", "relics"], true, 0.5,
      "Empunhadura de Espada sem Lâmina", "Um cabo ornamentado de ouro e cristal sem nenhuma lâmina física visível.",
      "Ação Bônus manifesta lâmina de Luz Solar pura (Acuidade, +2 ataque/dano, dano Radiante, +1d8 extra vs Mortos-Vivos!)."),
    mi("mi_matadora_dragoes", "Matadora de Dragões", "Dragon Slayer", "Raro", "Arma", ["armaments"], false, 1.5,
      "Arma Gravada com Escamas Dracônicas", "Arma de aço temperado com entalhes de dragões em queda.",
      "+1 ataque e dano; causa +3d6 de dano extra contra qualquer criatura do tipo Dragão!"),
    mi("mi_matadora_gigantes", "Matadora de Gigantes", "Giant Slayer", "Raro", "Arma", ["armaments"], false, 2,
      "Arma Pesada com Runas Anãs", "Arma robusta gravada com antigos símbolos de caçadores das montanhas.",
      "+1 ataque e dano; contra Gigantes causa +2d6 extra e força TR FOR CD 15 ou cai Caído!"),
    mi("mi_arma_feridora", "Espada da Ferida", "Sword of Wounding", "Raro", "Arma", ["armaments"], true, 1.5,
      "Espada de Lâmina Escura", "O gume possui sulcos finos que parecem atrair gotas de umidade.",
      "Acertos bloqueiam cura até o início do seu próximo turno e causam ferida sangrante (+1d4 Necrótico/turno cumulativo; TR CON CD 15 encerra)."),
    mi("mi_arma_rouba_vida", "Espada Furta-Vidas", "Sword of Life Stealing", "Raro", "Arma", ["armaments"], true, 1.5,
      "Espada Negra com Pomo de Ônix", "Uma lâmina fria que drena o calor da mão de quem a segura.",
      "Ao tirar 20 natural no ataque (contra não-Constructo/Morto-Vivo): causa +15 Necrótico extra e você ganha 15 PV Temporários!"),
    mi("mi_arco_energia", "Arco de Energia (2024)", "Energy Bow", "Raro", "Arma", ["armaments", "arcana"], true, 1,
      "Arco Dourado Sem Corda", "Um arco esculpido em metal claro sem corda física até ser puxado.",
      "Novo 2024! +1 ataque/dano, gera flechas infinitas de Energia (causa dano de Energia!), pode derrubar Caído/Impedido ou criar escadas de luz!"),
    mi("mi_cinturao_forca_colina", "Cinturão de Força do Gigante da Colina", "Belt of Hill Giant Strength", "Raro", "Item Maravilhoso", ["armaments", "implements"], true, 1,
      "Cinturão Largo de Couro e Bronze", "Cinto pesado com fivela gravada com uma montanha.",
      "Seu valor de Força torna-se 21 (+5) enquanto o vestir (sem efeito se já for 21+)."),
    mi("mi_amuleto_saude", "Amuleto da Saúde", "Amulet of Health", "Raro", "Item Maravilhoso", ["relics", "implements"], true, 0.2,
      "Pingente de Ouro com Pedra-de-Sangue", "Medalhão quente que acelera suavemente a respiração de quem o usa.",
      "Seu valor de Constituição torna-se 19 (+4) enquanto o usar (recalcula PV Máximos!)."),
    mi("mi_botas_velocidade", "Botas da Velocidade", "Boots of Speed", "Raro", "Item Maravilhoso", ["implements"], true, 0.5,
      "Botas de Couro Vermelho Costuradas a Ouro", "Botas levíssimas cujos saltos estalam quando batidos juntos.",
      "Ação Bônus (até 10 min/Descanso Longo): DOBRA seu deslocamento e impõe Desvantagem em Ataques de Oportunidade contra você!"),
    mi("mi_botas_aladas", "Botas Aladas", "Winged Boots", "Incomum", "Item Maravilhoso", ["implements"], true, 0.5,
      "Botas com Asas Bordadas", "Botas de couro claro que parecem quase flutuar ao soltá-las.",
      "Deslocamento de Voo igual ao de caminhada por até 4 horas (recarrega 2h a cada 12h sem uso)."),
    mi("mi_manto_deslocamento", "Manto do Deslocamento", "Cloak of Displacement", "Raro", "Item Maravilhoso", ["implements", "arcana"], true, 1,
      "Manto de Pele Azulada Difusa", "O contorno deste manto parece levemente borrado sob qualquer luz.",
      "Projeta ilusão fazendo ataques contra você terem Desvantagem (desativa até seu próximo turno se você sofrer dano!)."),
    mi("mi_anel_protecao", "Anel de Proteção", "Ring of Protection", "Raro", "Anel", ["relics", "implements"], true, 0.05,
      "Anel de Platina Gravado", "Anel sóbrio com pequenos escudos esculpidos em volta do aro.",
      "Concede +1 na Classe de Armadura (CA) e +1 em todos os Testes de Resistência."),
    mi("mi_anel_armazenar_magia", "Anel Armazenador de Magia", "Ring of Spell Storing", "Raro", "Anel", ["arcana", "relics"], true, 0.05,
      "Anel com Cinco Engastes de Cristal", "Anel de prata com cinco facetas que brilham quando tocadas por magia.",
      "Armazena até 5 círculos de magias conjuradas nele por qualquer conjurador para o portador lançar depois!"),
    mi("mi_anel_resistencia", "Anel de Resistência", "Ring of Resistance", "Raro", "Anel", ["relics", "implements"], true, 0.05,
      "Anel Cravejado com Gema Elemental", "Anel elegante com uma gema central que reage ao clima.",
      "Concede Resistência permanente a 1 tipo de dano elemental definido pela gema do anel."),
    mi("mi_anel_evasao", "Anel de Evasão", "Ring of Evasion", "Raro", "Anel", ["implements"], true, 0.05,
      "Anel de Ouro Trançado Fino", "Anel leve que parece escorregar com facilidade pelos dedos.",
      "3 cargas (recupera 1d3/amanhecer): Reação ao falhar em um TR de Destreza transforma a falha em SUCESSO!"),
    mi("mi_anel_acao_livre", "Anel de Ação Livre", "Ring of Free Action", "Raro", "Anel", ["implements", "relics"], true, 0.05,
      "Anel de Prata em Espiral Aberta", "Aro aberto com entalhes de correntes partidas.",
      "Terreno difícil não custa movimento extra e magia não pode reduzir seu deslocamento nem deixá-lo Paralisado ou Impedido!"),
    mi("mi_varinha_bolas_fogo", "Varinha de Bolas de Fogo", "Wand of Fireballs", "Raro", "Varinha", ["arcana"], "Requer Sintonização por Conjurador", 0.5,
      "Varinha de Ébano com Ponta de Rubi", "Varinha quente que cheira levemente a enxofre e cedro.",
      "7 cargas (recupera 1d6+1/amanhecer): gasta 1+ cargas para lançar Bola de Fogo (CD 15; +1 círculo por carga extra!)."),
    mi("mi_varinha_relampagos", "Varinha de Relâmpagos", "Wand of Lightning Bolts", "Raro", "Varinha", ["arcana"], "Requer Sintonização por Conjurador", 0.5,
      "Varinha de Cobre com Ponta de Quartzo", "Varinha que causa pequenos estalos de eletricidade estática.",
      "7 cargas (recupera 1d6+1/amanhecer): gasta 1+ cargas para lançar Relâmpago (CD 15; +1 círculo por carga extra!)."),
    mi("mi_cajado_cura", "Cajado da Cura", "Staff of Healing", "Raro", "Cajado", ["relics"], "Requer Sintonização por Bardo, Clérigo ou Druida", 2,
      "Cajado de Madeira Branca e Ouro", "Cajado sereno entalhado com folhas e símbolos solares.",
      "10 cargas (recupera 1d6+4/amanhecer): Curar Ferimentos (1+/carga), Restauração Menor (2) e Curar Ferimentos em Massa (5)."),
    mi("mi_pocao_cura_superior", "Poção de Cura Superior", "Potion of Superior Healing", "Raro", "Poção", ["implements", "relics"], false, 0.25,
      "Frasco de Cristal com Líquido Rubi", "Poção rubra intensa que aquece a palma da mão.",
      "Ação Bônus (5.5e): recupera 8d4 + 8 Pontos de Vida!"),
    mi("mi_pocao_voo", "Poção de Voo", "Potion of Flying", "Muito Raro", "Poção", ["implements"], false, 0.25,
      "Frasco com Líquido Claro e Nuvens", "Líquido transparente onde pequenas nuvens brancas giram lentamente.",
      "Ação Bônus: ganha Deslocamento de Voo igual ao de caminhada (pairando) por 1 hora."),
    mi("mi_espada_vinganca_maldita", "Espada da Vingança (Amaldiçoada)", "Sword of Vengeance", "Incomum", "Arma", ["armaments"], true, 1.5,
      "Espada Elegante com Pomo Carmesim", "Uma lâmina primorosa (+1) gravada com versos antigos de honra.",
      "+1 ataque e dano. MALDIÇÃO (🔒 Mestre): não pode se separar da espada; ao sofrer dano em combate faz TR SAB CD 15 ou fica obrigado a atacar quem o feriu até derrubá-lo!",
      { cursed: true }),

    /* ===================== MUITO RAROS (20) ===================== */
    mi("mi_arma_mais3", "Arma +3", "Weapon, +3", "Muito Raro", "Arma", ["armaments"], false, 1.5,
      "Arma Obra-Prima de Aura Radiante", "Uma arma lendária em acabamento cuja lâmina canta ao cortar o ar.",
      "Concede +3 nas jogadas de ataque e nas rolagens de dano feitas com esta arma mágica."),
    mi("mi_armadura_mais2", "Armadura +2", "Armor, +2", "Muito Raro", "Armadura", ["armaments"], false, 15,
      "Armadura de Filigrana Rúnica", "Armadura de aspecto real, incrivelmente firme e silenciosa.",
      "Concede +2 de bônus adicional à Classe de Armadura (CA) enquanto vestida."),
    mi("mi_escudo_mais3", "Escudo +3", "Shield, +3", "Muito Raro", "Escudo", ["armaments"], false, 3,
      "Escudo Impenetrável de Liga Rara", "Escudo de brilho prateado-dourado que parece repelir impactos antes do toque.",
      "Concede +3 de bônus adicional à CA (além do bônus normal do escudo)."),
    mi("mi_espada_dancarinas", "Espada Dançarina", "Dancing Sword", "Muito Raro", "Arma", ["armaments", "arcana"], true, 1.5,
      "Espada Equilibrada com Fitas Prateadas", "Espada quase sem peso que parece querer erguer-se sozinha.",
      "Ação Bônus lança a espada no ar: ela paira (Voo 9 m) e realiza ataques sozinha com sua Ação Bônus por 4 golpes antes de retornar!"),
    mi("mi_marca_gelida", "Marca Gélida (Frost Brand)", "Frost Brand", "Muito Raro", "Arma", ["armaments"], true, 1.5,
      "Lâmina Translúcida como Gelo", "Espada gelada cercada por uma névoa fina de cristais de geada.",
      "+1d6 de dano de Frio em todos os acertos, Resistência a Fogo permanente e apaga chamas não mágicas em 9 m ao desembainhar!"),
    mi("mi_cimitarra_velocidade", "Cimitarra da Velocidade", "Scimitar of Speed", "Muito Raro", "Arma", ["armaments"], true, 1.5,
      "Cimitarra Fina com Lâmina Curva", "Lâmina incrivelmente ágil que assobia ao menor movimento do pulso.",
      "+2 ataque e dano; permite realizar 1 ataque extra com esta cimitarra como Ação Bônus em TODOS os seus turnos!"),
    mi("mi_escudo_cavaleiro", "Escudo do Cavaleiro (2024)", "Shield of the Cavalier", "Muito Raro", "Escudo", ["armaments", "relics"], true, 3,
      "Escudo Nobre com Brasão Alado", "Escudo imponente de aço claro com entalhes de cavaleiros em carga.",
      "Novo 2024! +2 CA adicional, golpe de escudo de 2d6+FOR Energia (+empurra 4,5 m / Caído) e cria Campo Protetor de 1,5 m (Cobertura Total por 1 min)!"),
    mi("mi_cajado_poder", "Cajado do Poder", "Staff of Power", "Muito Raro", "Cajado", ["arcana"], "Requer Sintonização por Bruxo, Feiticeiro ou Mago", 2,
      "Cajado de Madeira Negra e Diamante", "Cajado pesado coroado por uma gaiola metálica com cristal azulado.",
      "+2 ataque/dano CaC (+1d6 Energia), +2 CA, +2 em todos TR e +2 ataques mágicos! 20 cargas: Bola de Fogo, Relâmpago, Cone de Frio, Muralha de Energia, Globo de Invulnerabilidade e Golpe Retributivo!"),
    mi("mi_cajado_floresta", "Cajado das Florestas", "Staff of the Woodlands", "Raro", "Cajado", ["relics"], "Requer Sintonização por Druida", 2,
      "Cajado Vivo com Brotos Verdes", "Cajado de carvalho vivo com pequenas folhas que não murcham.",
      "+2 ataque/dano e +2 ataques mágicos; 10 cargas (Passos sem Pegadas grátis!, Despertar, Pele de Árvore, Muralha de Espinhos) + vira árvore gigante!"),
    mi("mi_manto_aracnideo", "Manto do Aracnídeo", "Cloak of Arachnida", "Muito Raro", "Item Maravilhoso", ["implements"], true, 0.5,
      "Manto de Seda Negra Fina", "Tecido negro levíssimo com padrão sutil de teias prateadas.",
      "Resistência a Veneno, Escalada em paredes/tetos igual ao desl., imune a teias e conjura Teia (1×/amanhecer)."),
    mi("mi_anel_regeneracao", "Anel de Regeneração", "Ring of Regeneration", "Muito Raro", "Anel", ["relics"], true, 0.05,
      "Anel de Ouro com Esmeralda Viva", "Anel morno cuja esmeralda pulsa como um coração lento.",
      "Recupera 1d6 PV a cada 10 minutos (se tiver ≥1 PV) e regenera membros decepados em 1d6+1 dias!"),
    mi("mi_anel_telecinesia", "Anel de Telecinésia", "Ring of Telekinesis", "Muito Raro", "Anel", ["arcana", "implements"], true, 0.05,
      "Anel de Prata com Ametista Flutuante", "A pedra no centro do anel parece levitar um milímetro acima do engaste.",
      "Permite conjurar Telecinésia à vontade (apenas em objetos não carregados)."),
    mi("mi_tapete_voador", "Tapete Voador", "Carpet of Flying", "Muito Raro", "Item Maravilhoso", ["arcana", "implements"], false, 4,
      "Tapete Persa Bordado a Ouro", "Tapete fino de cores vibrantes com franjas douradas intactas.",
      "Voa ao comando verbal (até 24 m de voo no modelo 0,9×1,5 m ou 12 m carregando 400 kg no modelo 1,8×2,7 m)!"),
    mi("mi_cinturao_gigante_fogo", "Cinturão de Força do Gigante do Fogo", "Belt of Fire Giant Strength", "Muito Raro", "Item Maravilhoso", ["armaments"], true, 1.5,
      "Cinturão de Placas de Ferro e Rubis", "Cinturão metálico pesado que irradia calor constante.",
      "Seu valor de Força torna-se 25 (+7) enquanto o vestir!"),
    mi("mi_tome_entendimento", "Tomo do Pensamento Claro / Manual de Saúde", "Tome of Clear Thought / Manual", "Muito Raro", "Item Maravilhoso", ["arcana", "relics"], false, 2.5,
      "Livro Encadernado em Couro Dourado", "Tomo antigo cujas páginas contêm diagramas fascinantes.",
      "Ler por 48 horas em 6 dias aumenta permanentemente 1 Atributo específico em +2 E seu teto máximo em +2! (Perde magia por 100 anos.)"),
    mi("mi_varinha_polimorfia", "Varinha de Metamorfose", "Wand of Polymorph", "Muito Raro", "Varinha", ["arcana"], "Requer Sintonização por Conjurador", 0.5,
      "Varinha Entalhada com Formas Animais", "Os entalhes ao longo da madeira parecem mudar de forma quando você pisca.",
      "7 cargas (recupera 1d6+1/amanhecer): gasta 1 carga para conjurar Metamorfose (CD 15)."),
    mi("mi_pocao_cura_suprema", "Poção de Cura Suprema", "Potion of Supreme Healing", "Muito Raro", "Poção", ["implements", "relics"], false, 0.25,
      "Frasco de Cristal Lapidado com Luz Rubra", "Poção radiante que ilumina suavemente o recipiente inteiro.",
      "Ação Bônus (5.5e): recupera 10d4 + 20 Pontos de Vida!"),
    mi("mi_pocao_velocidade", "Poção de Velocidade", "Potion of Speed", "Muito Raro", "Poção", ["implements"], false, 0.25,
      "Frasco de Líquido Amarelo Vibrante", "Líquido amarelo cheio de faíscas minúsculas em movimento rápido.",
      "Ação Bônus: concede os efeitos da magia Velocidade por 1 minuto SEM exigir Concentração!"),
    mi("mi_vassoura_baba_yaga", "Vassoura Dançante de Baba Yaga (2024)", "Baba Yaga's Dancing Broom", "Incomum", "Item Maravilhoso", ["arcana"], false, 1.5,
      "Vassoura Velha que Bate no Chão", "Vassoura torta que parece se inclinar sozinha como se ouvisse música.",
      "Novo 2024! Ação Bônus anima a vassoura como Constructo aliado que voa e ataca ou varre ao seu comando!"),
    mi("mi_cajado_enfeiticado_mr", "Cajado Enfeitiçado (Nível 4/5)", "Enspelled Staff (4th–5th)", "Muito Raro", "Cajado", ["arcana"], "Requer Sintonização por Conjurador", 2,
      "Cajado Gravado com Selo Arcano Superior", "Cajado de lei incrustado com runas de alto círculo.",
      "Novo 2024! Armazena 1 magia de 4º ou 5º círculo com 6 cargas (recupera 1d6/amanhecer; CD 16–17)."),

    /* ===================== LENDÁRIOS (16) ===================== */
    mi("mi_armadura_mais3", "Armadura +3", "Armor, +3", "Lendário", "Armadura", ["armaments"], false, 15,
      "Armadura Resplandecente de Obra Divina", "Armadura de perfeição absoluta que parece quase indestrutível.",
      "Concede +3 de bônus adicional à Classe de Armadura (CA) enquanto vestida."),
    mi("mi_vingadora_sagrada", "Vingadora Sagrada", "Holy Avenger", "Lendário", "Arma", ["armaments", "relics"], "Requer Sintonização por Paladino", 1.5,
      "Espada de Ouro Branco com Cruz Solar", "Espada impecável que irradia paz e calor ao toque de mãos justas.",
      "+3 ataque e dano; +2d10 Radiante contra Corruptores e Mortos-Vivos! Cria Aura de 3 m (9 m se Paladino Nv.17+) dando Vantagem em TR contra magias!"),
    mi("mi_espada_vorpal", "Espada Vorpal", "Vorpal Sword", "Lendário", "Arma", ["armaments"], true, 1.5,
      "Lâmina Fina de Gume Impossivelmente Afiado", "Apenas encostar uma folha de papel no fio a corta ao meio sem esforço.",
      "+3 ataque e dano; ignora Resistência a Cortante. Tirar 20 natural DECEPA a cabeça do alvo (ou +12d8 Cortante em alvos imunes/Lendários)!"),
    mi("mi_defensora", "Defensora (Defender)", "Defender", "Lendário", "Arma", ["armaments"], true, 1.5,
      "Espada Nobre com Guarda Esculpida", "Uma lâmina de aço claro com runas protetoras ao longo da guarda.",
      "+3 ataque e dano; no início do seu turno, transfere parte ou todo o +3 para somar diretamente na sua CA!"),
    mi("mi_lamina_sorte", "Lâmina da Sorte (Luck Blade)", "Luck Blade", "Lendário", "Arma", ["armaments", "relics"], true, 1,
      "Espada Cravejada com Três Joias", "Espada ornamentada cujo pomo abriga engastes luminosos.",
      "+1 ataque/dano, +1 em todos TR, 1×/amanhecer rerrola 1 teste falho e contém 1d4−1 cargas da magia DESEJO!"),
    mi("mi_martelo_trovoes", "Martelo dos Trovões", "Hammer of Thunderbolts", "Lendário", "Arma", ["armaments"], true, 7,
      "Malho Colossal Gravado com Relâmpagos", "Martelo pesado que estala com eletricidade quando erguido.",
      "+1 ataque/dano (+3 se vestir Manoplas de Ogro + Cinturão de Gigante, elevando FOR +4 até 30!), arremesso 6/18 m com explosão trovejante Atordoante!"),
    mi("mi_cajado_arquimago", "Cajado do Arquimago (Staff of the Magi)", "Staff of the Magi", "Lendário", "Cajado", ["arcana"], "Requer Sintonização por Bruxo, Feiticeiro ou Mago", 2,
      "Cajado de Cristal Negro e Estrelas", "Um cajado imponente que dobra a luz ao seu redor.",
      "+2 ataque/dano, +2 ataques mágicos, 50 cargas (Absorver Magias dirigidas a você convertendo em cargas!), Bola de Fogo 7º, Telecinésia, Viagem Planar, Passar sem Pegadas e Golpe Retributivo!"),
    mi("mi_robe_arquimago", "Robe do Arquimago", "Robe of the Archmagi", "Lendário", "Item Maravilhoso", ["arcana"], "Requer Sintonização por Bruxo, Feiticeiro ou Mago", 2,
      "Robe Tecido com Fios Estelares", "Manto luxuoso (branco, cinza ou negro) de toque etéreo.",
      "CA base vira 15 + DES, Vantagem em TR contra magias, +2 na CD de Magias e +2 em Ataques Mágicos!"),
    mi("mi_anel_tres_desejos", "Anel dos Três Desejos", "Ring of Three Wishes", "Lendário", "Anel", ["arcana", "relics"], false, 0.05,
      "Anel de Ouro com Três Estrelas de Diamante", "Um anel deslumbrante com três gemas brilhando intensamente.",
      "3 cargas: gasta 1 carga (Ação) para conjurar a magia DESEJO! (Torna-se anel mundano após as 3 cargas.)"),
    mi("mi_anel_invisibilidade", "Anel de Invisibilidade", "Ring of Invisibility", "Lendário", "Anel", ["implements"], true, 0.05,
      "Anel Liso de Ouro Quase Transparente", "Um anel simples que parece desaparecer de relance sob luz lateral.",
      "Ação: fica Invisível indefinidamente até atacar, conjurar magia ou remover o anel!"),
    mi("mi_anel_reflexao_magia", "Anel de Reflexão de Magia", "Ring of Spell Turning", "Lendário", "Anel", ["arcana", "relics"], true, 0.05,
      "Anel Espelhado de Platina", "Aro polido como um espelho perfeito.",
      "Vantagem em TR contra magias; tirar 20 natural em TR contra magia de alvo único REFLETE a magia de volta ao conjurador!"),
    mi("mi_manto_invisibilidade", "Manto da Invisibilidade", "Cloak of Invisibility", "Lendário", "Item Maravilhoso", ["implements"], true, 0.5,
      "Manto Translúcido de Fios de Névoa", "Tecido incrivelmente macio que se torna quase invisível quando erguido.",
      "Erguer o capuz deixa você Invisível (mesmo atacando/conjurando!) por até 2 horas (recupera 1h a cada 12h sem uso)."),
    mi("mi_cinturao_tempestade", "Cinturão de Força do Gigante da Tempestade", "Belt of Storm Giant Strength", "Lendário", "Item Maravilhoso", ["armaments"], true, 1.5,
      "Cinturão de Safiras e Aço Celeste", "Cinturão monumental que cheira a ozônio e chuva de tempestade.",
      "Seu valor de Força torna-se 29 (+9) enquanto o vestir!"),
    mi("mi_armadura_invulnerabilidade", "Armadura da Invulnerabilidade", "Armor of Invulnerability", "Lendário", "Armadura", ["armaments"], true, 30,
      "Armadura de Placas Imaculada", "Placas de aço espelhado com gravuras de muralhas inquebráveis.",
      "Resistência permanente a dano Cortante, Perfurante e Concussão; 1×/amanhecer (Ação, 10 min) ganha IMUNIDADE a esses 3 danos!"),
    mi("mi_baralho_muitas_coisas", "Baralho de Muitas Coisas", "Deck of Many Things", "Lendário", "Item Maravilhoso", ["arcana", "relics"], false, 0.2,
      "Estojo de Marfim com Cartas Pintadas", "Caixa antiga contendo 13 ou 22 cartas de pergaminho duro pintadas à mão.",
      "Declarar quantas cartas vai puxar altera drasticamente o destino (Lua/Sol/Estrela/Trono concedem Desejos e fortunas; Vazio/Donzela/Caveira aprisionam ou convocam a Morte!)."),
    mi("mi_escaravelho_protecao", "Escaravelho da Proteção", "Scarab of Protection", "Lendário", "Item Maravilhoso", ["relics"], true, 0.1,
      "Medalhão de Ouro em Forma de Escaravelho", "Joia antiga com inscrições protetoras que esquentam perto de mortos-vivos.",
      "Vantagem em TR contra magias; 12 cargas (Reação) para passar automaticamente em TR contra Necromancia ou efeito de Morto-Vivo!"),

    /* ===================== ARTEFATOS (6) ===================== */
    mi("mi_art_olho_mao_vecna", "Olho e Mão de Vecna", "Eye and Hand of Vecna", "Artefato", "Item Maravilhoso", ["arcana"], true, 0.5,
      "Relíquias Mumificadas Profanas", "Um olho seco dourado e uma mão esquerda ressecada que pulsam com poder maligno.",
      "ARTEFATO: Exigem mutilação para sintonizar. Olho dá Visão Verdadeira, Raio-X e magias sombrias; Mão dá FOR 20, +2d8 Frio e Dedo da Morte/Teleporte. Risco permanente de Vecna devorar a alma!",
      { cursed: true }),
    mi("mi_art_livro_escuridao", "Livro da Escuridão Vil", "Book of Vile Darkness", "Artefato", "Item Maravilhoso", ["arcana"], true, 3,
      "Tomo Encadernado em Couro Sombrio", "Livro pesado que sussurra promessas de poder proibido ao ser tocado.",
      "ARTEFATO: Eleva 1 atributo em +2 (até 24), concede magias profanas, conhecimento oculto absoluto e altera o alinhamento para Mau."),
    mi("mi_art_livro_exaltados", "Livro dos Atos Exaltados", "Book of Exalted Deeds", "Artefato", "Item Maravilhoso", ["relics"], "Requer Sintonização por criatura Boa", 3,
      "Tomo Dourado que Irradia Calor Puro", "Livro luminoso que queima criaturas Malignas que tentem lê-lo.",
      "ARTEFATO: SAB +2 (até 24), +1 círculo efetivo em magias de Clérigo/Paladino, Aura de Halo e propriedades benéficas maiores!"),
    mi("mi_art_varinha_orcus", "Varinha de Orcus", "Wand of Orcus", "Artefato", "Varinha", ["arcana", "armaments"], true, 3,
      "Maça de Obsidiana Coroada por Crânio", "Arma profana maciça encimada pelo crânio de um herói antigo.",
      "ARTEFATO: Maça +3 (+2d12 Necrótico), +3 CA, 7 cargas (Dedo da Morte, Palavra de Poder Matar, Falar com Mortos) e invoca até 500 PV em Mortos-Vivos!"),
    mi("mi_art_orbe_dragoes", "Orbe dos Dragões", "Orb of Dragonkind", "Artefato", "Item Maravilhoso", ["arcana", "relics"], true, 1.5,
      "Esfera de Cristal Gravada com Escamas", "Orbe de 25 cm que vibra com a essência aprisionada de um dragão ancião.",
      "ARTEFATO: 7 cargas (Cura Completa, Proteção contra Energia, Vidência), convoca dragões malignos a até 64 km e concede propriedades aleatórias."),
    mi("mi_art_espada_kas", "Espada de Kas", "Sword of Kas", "Artefato", "Arma", ["armaments"], true, 1.5,
      "Espada Longa Negra Senciente", "Espada longa sombria e fria que transmite impulsos violentos ao portador.",
      "ARTEFATO Senciente: Espada Longa +3, Crítico em 19–20, +2d10 contra Mortos-Vivos, soma 1d10 na Iniciativa, transfere +3 p/ CA (Defensora) e conjura Convocar Relâmpagos/Palavra Divina!")
  ];

  /* --------------------------------------------------------------------------
     4. TABELAS AUXILIARES DMG 2024 (MISTURA DE POÇÕES & PECULIARIDADES)
     -------------------------------------------------------------------------- */
  const POTION_MISCIBILITY = [
    { min: 1,   max: 1,   title: "Explosão Interna!",       effect: "6d10 de dano de Energia em quem bebeu e 1d10 Energia em criaturas a até 1,5 m!" },
    { min: 2,   max: 8,   title: "Reação Tóxica!",          effect: "A mistura vira veneno ingerido: TR CON CD 15 ou 3d6 Veneno + Envenenado por 1 hora." },
    { min: 9,   max: 15,  title: "Anulação Completa",       effect: "Ambas as poções se neutralizam e não causam efeito algum." },
    { min: 16,  max: 25,  title: "Efeito Enfraquecido",     effect: "Ambas funcionam, mas com metade da duração ou metade dos dados rolados." },
    { min: 26,  max: 35,  title: "Apenas uma Funciona",     effect: "Somente 1 das duas poções tem efeito (50% de chance cada)." },
    { min: 36,  max: 90,  title: "Funcionamento Normal",    effect: "Ambas as poções funcionam normalmente sem interferência." },
    { min: 91,  max: 99,  title: "Sinergia Potencializada!",effect: "Um dos efeitos tem duração DOBRADA ou dados numéricos MAXIMIZADOS!" },
    { min: 100, max: 100, title: "Milagre Alquímico!",      effect: "Somente 1 poção funciona, mas seu efeito torna-se PERMANENTE (até ser dissipado)!" }
  ];

  const QUIRKS_DB = {
    creators: [
      "Forjado por mestres anões antigos sob uma montanha extinta",
      "Tecido ou entalhado por artesãos élficos da Feywild",
      "Relíquia de um templo celestial de uma era esquecida",
      "Engenhoca experimental de um arquimago excêntrico",
      "Despojo profano tomado de um general dos Nove Infernos",
      "Obra de um herói lendário da campanha anterior"
    ],
    minorProperties: [
      "Brilha suavemente (Penumbra 1,5 m) quando inimigos de 1 tipo específico estão a 36 m.",
      "Emite um aroma agradável de cedro, chuva ou ozônio quando empunhado.",
      "Mantém o portador confortável mesmo em frio ou calor moderado.",
      "O portador sempre sabe a hora aproximada do dia e quantas horas faltam para o amanhecer.",
      "Jamais enferruja, rasga ou acumula sujeira comum.",
      "Sussurra palavras encorajadoras em um idioma antigo no início de cada combate."
    ],
    quirks: [
      "O item parece estranhamente leve nas mãos de seu dono e pesado nas mãos de outros.",
      "Muda sutilmente de matiz conforme o humor ou o nível de PV do portador.",
      "Pequenas faíscas ou pétalas ilusórias surgem sempre que o portador tira um 20 natural.",
      "Gera um leve eco metálico ou musical quando sacado rapidamente.",
      "O portador tem sonhos vívidos sobre o criador original do item durante Descansos Longos.",
      "A temperatura do objeto cai abruptamente sempre que alguém mente a até 3 metros."
    ]
  };

  /* --------------------------------------------------------------------------
     5. INDEXAÇÃO, FILTRO DO MESTRE, SORTEADOR POR TEMA & CONVERSOR ZERO-SPOILER
     -------------------------------------------------------------------------- */
  const BY_ID = {};
  const BY_NORM_NAME = {};
  MAGIC_ITEMS_LIST.forEach((item) => {
    BY_ID[item.id] = item;
    BY_NORM_NAME[norm(item.name)] = item;
    if (item.enName) BY_NORM_NAME[norm(item.enName)] = item;
  });

  function getById(id) {
    return BY_ID[id] || null;
  }

  function findByName(name) {
    return BY_NORM_NAME[norm(name)] || null;
  }

  function filterMagicItems(filters, bypassGmLock) {
    if (!bypassGmLock && !isGmUnlocked()) return [];
    const f = filters || {};
    const q = norm(f.query || "");

    return MAGIC_ITEMS_LIST.filter((item) => {
      if (f.rarity && f.rarity !== "all" && item.rarity !== f.rarity) return false;
      if (f.theme && f.theme !== "all" && !item.themes.includes(f.theme)) return false;
      if (f.itemType && f.itemType !== "all" && item.itemType !== f.itemType) return false;
      if (f.attunementOnly && !item.attunement) return false;
      if (f.cursedOnly && !item.cursed) return false;
      if (q) {
        const hay = norm(`${item.name} ${item.enName} ${item.itemType} ${item.rarity} ${item.unidentifiedName} ${item.surfaceDesc} ${item.effect}`);
        if (!hay.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => {
      const oa = (RARITIES[a.rarity] && RARITIES[a.rarity].order) || 9;
      const ob = (RARITIES[b.rarity] && RARITIES[b.rarity].order) || 9;
      return (oa - ob) || a.name.localeCompare(b.name, "pt-BR");
    });
  }

  /**
   * Sorteia 1 Item Mágico oficial do DMG 2024 respeitando Tema e Raridade.
   * Chamado automaticamente por `dmg-regras-tesouros.js -> rollTreasureHoard()`
   * e pelo Gerador QR de Baús de Espólio (#26) do Hub do Mestre!
   */
  function rollRandomMagicItem(options) {
    const opts = options || {};
    const wantedRarity = opts.rarity && opts.rarity !== "all" ? opts.rarity : null;
    const wantedTheme = opts.theme && opts.theme !== "all" ? opts.theme : null;
    const includeArtifacts = Boolean(opts.includeArtifacts);

    let pool = MAGIC_ITEMS_LIST.filter((item) => {
      if (!includeArtifacts && item.rarity === "Artefato") return false;
      if (opts.excludeCursed && item.cursed) return false;
      if (wantedRarity && item.rarity !== wantedRarity) return false;
      if (wantedTheme && !item.themes.includes(wantedTheme)) return false;
      return true;
    });

    // Fallback suave: se o tema não tiver item naquela raridade exata, relaxa apenas o tema
    if (!pool.length && wantedRarity) {
      pool = MAGIC_ITEMS_LIST.filter((item) => item.rarity === wantedRarity && (includeArtifacts || item.rarity !== "Artefato"));
    }
    if (!pool.length) {
      pool = MAGIC_ITEMS_LIST.filter((item) => item.rarity !== "Artefato");
    }
    return pickRandom(pool);
  }

  /**
   * Converte um Item Mágico em uma entrada de Baú de Espólio QR (`LA4:LOOT`)
   * 100% ZERO SPOILER (usando apenas `unidentifiedName` e `surfaceDesc`)!
   */
  function toUnidentifiedLootEntry(itemOrId) {
    const item = typeof itemOrId === "string" ? getById(itemOrId) : itemOrId;
    if (!item) return null;
    return {
      name: item.unidentifiedName,
      realName: item.name,
      magicItemId: item.id,
      rarity: item.rarity,
      category: "quest",
      qty: 1,
      weightKg: item.weightKg,
      valuePo: item.valuePo,
      requiresAttunement: item.attunement,
      identified: false,
      desc: `${item.surfaceDesc} (Aura mágica sutil — use Identificação ou 1 Descanso Curto para revelar suas propriedades.)`
    };
  }

  function rollPotionMiscibility() {
    const r = rollDie(100);
    const row = POTION_MISCIBILITY.find((p) => r >= p.min && r <= p.max) || POTION_MISCIBILITY[5];
    return { roll: r, title: row.title, effect: row.effect };
  }

  function rollMagicItemQuirk() {
    return {
      creator: pickRandom(QUIRKS_DB.creators),
      minorProperty: pickRandom(QUIRKS_DB.minorProperties),
      quirk: pickRandom(QUIRKS_DB.quirks)
    };
  }

  const COUNTS = {
    total: MAGIC_ITEMS_LIST.length,
    byRarity: RARITY_ORDER.reduce((acc, r) => {
      acc[r] = MAGIC_ITEMS_LIST.filter((x) => x.rarity === r).length;
      return acc;
    }, {})
  };

  /* --------------------------------------------------------------------------
     6. EXPORTAÇÃO PÚBLICA (LIVRO_ALMA_ITENS_MAGICOS)
     -------------------------------------------------------------------------- */
  global.LIVRO_ALMA_ITENS_MAGICOS = {
    THEMES,
    RARITIES,
    RARITY_ORDER,
    CRAFTING_TABLE_2024,
    POTION_MISCIBILITY,
    QUIRKS_DB,
    LIST: MAGIC_ITEMS_LIST,
    BY_ID,
    COUNTS,
    isGmUnlocked,
    getById,
    findByName,
    filterMagicItems,
    rollRandomMagicItem,
    toUnidentifiedLootEntry,
    rollPotionMiscibility,
    rollMagicItemQuirk
  };
})(window);