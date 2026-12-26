/* ============================================================================
   LIVRO DA ALMA v7.0 — LOTE 8, ENTREGA 8.10: ITENS MÁGICOS TREVAS / ARKANUM
   Lote 10 (Loção Cadavérica até Medalhão de Resistir a Petrificação — 44 Itens)
   Arquivo: data/itens-magicos/trevas-lote-10.js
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
      packId: "trevas_lote_10",
      priceFixed: true,
      attunement: false,
      cursed: false,
      isConsumable: false,
      weightKg: 0.5
    }, cfg);
  }

  const TREVAS_LOTE_10 = [
    /* ===================== LOÇÕES, LUVAS & LYNX ===================== */
    trv({
      id: "trv_locao_cadaverica",
      name: "Loção Cadavérica (Frasco com 4 Doses)",
      rarity: "Incomum",
      itemType: "Óleo",
      themes: ["implements", "arcana"],
      valuePo: 180,
      weightKg: 0.3,
      isConsumable: true,
      unidentifiedName: "Frasco Escuro com Unguento Cinzento de Odor Fétido",
      surfaceDesc: "Loção espessa com cheiro repugnante de sepultura usada por exploradores de catacumbas.",
      effect: "Contém 4 aplicações (consumível). Ação (1 dose aplicada na pele/roupas, dura 1 hora): Mortos-Vivos com Inteligência 4 ou inferior (Esqueletos, Zumbis, Carniçais) confundem você com um deles e não o atacam a menos que você os agrida; Mortos-Vivos inteligentes percebem que você está vivo, mas tendem a atacar outros seres vivos primeiro. PERIGO: se ingerida, causa 4d6 + 4 de dano de Veneno (TR CON CD 15 metade) e quem morrer assim ergue-se como Zumbi em 1 minuto."
    }),
    trv({
      id: "trv_locao_barba",
      name: "Loção de Barba (Frasco com 8 Doses)",
      rarity: "Comum",
      itemType: "Óleo",
      themes: ["implements"],
      valuePo: 35,
      weightKg: 0.2,
      isConsumable: true,
      unidentifiedName: "Frasco de Loção Azul-Clara Refrescante",
      surfaceDesc: "Creme azulado de aroma suave a hortelã e lavanda muito procurado por nobres e espiões.",
      effect: "Contém 8 aplicações (consumível). Aplicada durante 1 minuto sobre qualquer região com barba ou pelos corporais, remove instantaneamente e sem irritação todos os pelos da área tratada, impedindo que voltem a crescer pelos próximos 15 dias."
    }),
    trv({
      id: "trv_locao_bardo",
      name: "Loção do Bardo (Frasco com 12 Doses)",
      rarity: "Incomum",
      itemType: "Óleo",
      themes: ["implements"],
      valuePo: 200,
      weightKg: 0.25,
      isConsumable: true,
      unidentifiedName: "Vidro Transparente com Loção Verde-Clara Diluída",
      surfaceDesc: "Perfume discreto adorado por artistas em bailes e festas da corte; ilumina sutilmente o semblante.",
      effect: "Contém 12 aplicações (consumível). Ação (1 dose no rosto, dura 6 horas): concede +2 em testes de Carisma (Persuasão e Atuação) e faz com que espectadores e presentes em festas tenham impressão inicial altamente favorável de você. FRAGILIDADE SOCIAL: se você insultar ou contrariar gravemente os princípios de um interlocutor durante a conversa, o encanto perde imediatamente o efeito sobre aquela pessoa."
    }),
    trv({
      id: "trv_luvas_estrangular",
      name: "Luvas de Estrangular",
      rarity: "Raro",
      itemType: "Vestimenta",
      themes: ["armaments", "arcana"],
      attunement: true,
      valuePo: 3000,
      weightKg: 0.4,
      unidentifiedName: "Par de Luvas de Couro Negro com Costuras Metálicas nos Dedos",
      surfaceDesc: "Luvas flexíveis que endurecem com a força de um torniquete assim que os dedos se fecham.",
      effect: "Ação (1×/amanhecer): realize um ataque de Agarrar contra 1 criatura Média ou menor a 1,5 m (na variante rara Luvas do Mago, o estrangulamento telecinético alcança até 9 metros de distância com ataque mágico!). Enquanto mantiver o efeito (até 5 rodadas; exige Concentração na versão à distância), a vítima fica Agarrada/Impedida (sem conseguir falar ou conjurar componentes Verbais) e sofre 2d6 de dano de Concussão no início de cada turno (TR CON CD 15 metade; Atletismo CD 16 como Ação para se soltar)."
    }),
    trv({
      id: "trv_luvas_golpear",
      name: "Luvas de Golpear (Manoplas Mutáveis)",
      rarity: "Raro",
      itemType: "Arma",
      themes: ["armaments"],
      attunement: true,
      valuePo: 2800,
      weightKg: 1.5,
      magicBonus: 1,
      unidentifiedName: "Manoplas de Ferro com Juntas Rúnicas nos Punhos",
      surfaceDesc: "Manoplas pesadas que parecem fundir-se ao antebraço e inchar em forma de arma sob comando vocal.",
      effect: "Ação Bônus (utilizável livremente, exceto em noites de Lua Nova quando recarrega): transforma a manopla por até 1 minuto em um grande Martelo de Guerra, Mangual ou Machado de Batalha mágico +1 (1d10 + 1 + FOR) fundido ao seu braço — impossível de ser desarmado! RESTRIÇÃO: ao ativar, você derruba qualquer objeto que estivesse naquela mão e não pode segurar nada com ela até desfazer a forma (Ação Bônus)."
    }),
    trv({
      id: "trv_luvas_prestidigitacao",
      name: "Luvas de Prestidigitação",
      rarity: "Incomum",
      itemType: "Vestimenta",
      themes: ["implements"],
      attunement: true,
      valuePo: 400,
      weightKg: 0.15,
      unidentifiedName: "Luvas Finas de Seda Escura Ajustadas aos Dedos",
      surfaceDesc: "Luvas tão leves quanto uma segunda pele que parecem acelerar a agilidade dos dedos.",
      effect: "Enquanto as veste, você recebe proficiência (ou Especialização se já for proficiente) e +3 nos testes de Destreza (Prestidigitação), além de poder conjurar o truque Prestidigitação à vontade para realizar truques manuais, ocultar moedas ou trocar pequenos objetos sem ser notado."
    }),
    trv({
      id: "trv_lynx_peles",
      name: "Lynx (Peles Nórdicas da Raposa)",
      rarity: "Raro",
      itemType: "Vestimenta",
      themes: ["implements", "armaments"],
      attunement: "Requer Sintonização por personagem feminina",
      valuePo: 3600,
      weightKg: 2,
      unidentifiedName: "Manto de Peles de Raposa do Norte com Fivela de Prata",
      surfaceDesc: "Vestimenta tradicional das guerreiras setentrionais, macia, quente e silenciosa na neve.",
      effect: "Enquanto vestida e sintonizada por uma mulher (inerte se vestida por homens), concede +2 em Destreza (até o máximo de 20), Resistência permanente a dano de Frio, imunidade aos efeitos ambientais de Frio Extremo e Vantagem em Furtividade na neve ou em bosques invernais."
    }),

    /* ===================== MAÇAS, MAÇÃS, MACHADOS, MAGUS & MANGUAL ===================== */
    trv({
      id: "trv_maca_penitente",
      name: "Maça do Penitente",
      rarity: "Raro",
      itemType: "Arma",
      themes: ["armaments", "relics"],
      attunement: "Requer Sintonização por devoto / Clérigo ou Paladino",
      valuePo: 2800,
      weightKg: 2,
      unidentifiedName: "Maça de Ferro Austero Gravada com Versículos",
      surfaceDesc: "Arma simples e pesada que aquece gradualmente conforme preces são entoadas em voz alta.",
      effect: "Maça mágica. 2×/amanhecer: você pode gastar até 3 rodadas consecutivas (Ação por turno) orando em voz alta segundo sua fé enquanto empunha a maça. Para cada rodada dedicada à prece, a arma ganha +1 de bônus acumulativo (até +3 em ataque, dano e +1d6 Radiante no nível máximo) por 1 minuto completo."
    }),
    trv({
      id: "trv_maca_trovao",
      name: "Maça do Trovão (Ordem Luft)",
      rarity: "Muito Raro",
      itemType: "Arma",
      themes: ["armaments", "arcana"],
      attunement: true,
      valuePo: 26000,
      weightKg: 2.5,
      magicBonus: 2,
      unidentifiedName: "Maça Pesada de Cavalaria com Esfera de Ferro Magnetizada",
      surfaceDesc: "Protótipo tempestuoso da Ordem Luft cuja esfera metálica gira atraindo estática das nuvens.",
      effect: "Maça mágica +2 que causa +1d6 de dano Elétrico. CONDUTOR DE TEMPESTADE (Ação; recarrega após 5 rodadas quando sob chuva/tempestade ou 2×/amanhecer sob céu limpo): atrai um relâmpago celeste sobre a maça e o divide em arcos elétricos contra até 6 inimigos a até 6 metros de você, distribuindo 6d6 de dano Elétrico à sua escolha entre os alvos (TR DES CD 16 metade para cada alvo)."
    }),
    trv({
      id: "trv_macas_hesperides",
      name: "Maçã das Hespérides (Pomo de Ouro)",
      rarity: "Artefato",
      itemType: "Poção",
      themes: ["relics"],
      valuePo: 0,
      weightKg: 0.3,
      isConsumable: true,
      unidentifiedName: "Maçã de Ouro Vivo de Perfume Paradisíaco",
      surfaceDesc: "Fruto lendário do jardim vigiado pelo dragão de cem cabeças no alto do Monte Atlas.",
      effect: "ARTEFATO CONSUMÍVEL. Ao comer o pomo inteiro (1 minuto), você recebe uma bênção olímpica permanente: recupera 100% dos PV, cura todas as maldições, doenças e mutilações, para de envelhecer por 100 anos e aumenta permanentemente 1 Atributo à sua escolha em +2 (elevando também seu teto máximo em +2, até 24)!"
    }),
    trv({
      id: "trv_maca_eva",
      name: "Maçã de Eva (Fruto da Árvore da Cabala)",
      rarity: "Artefato",
      itemType: "Poção",
      themes: ["arcana", "relics"],
      valuePo: 0,
      weightKg: 0.25,
      isConsumable: true,
      unidentifiedName: "Fruto Rubro-Dourado Irradiando Símbolos Primordiais",
      surfaceDesc: "Fruto proibido colhido nos bosques de Éden, cujo aroma desperta uma lucidez vertiginosa.",
      effect: "ARTEFATO CONSUMÍVEL. Ao ingerir o fruto, sua mente desperta para a estrutura oculta do cosmos: sua Inteligência e Sabedoria aumentam permanentemente em +2 (até 24), você adquire proficiência em Arcanismo, Religião e História (ou Especialização) e aprende permanentemente 2 magias de até 5º círculo de qualquer lista de classe. CONSEQÜÊNCIA: entidades celestiais e guardiões de Éden passam a reconhecer imediatamente a marca do fruto em sua aura."
    }),
    trv({
      id: "trv_machado_doomak",
      name: "Machado de Doomak (Bênção de Ogh)",
      rarity: "Muito Raro",
      itemType: "Arma",
      themes: ["armaments", "relics"],
      attunement: true,
      valuePo: 24000,
      weightKg: 3.5,
      magicBonus: 2,
      unidentifiedName: "Machado Grande de Duas Lâminas Coberto de Runas Anãs",
      surfaceDesc: "Lendária arma do guerreiro anão Doomak de Ark-a-nun; suas gravuras parecem prontas para acender em luz azul.",
      effect: "Machado Grande mágico +2 (+3 contra Gigantes, causando +2d6 de dano extra contra eles). BÊNÇÃO DE OGH (1×/amanhecer, Ação Bônus): as runas brilham em fogo azulado por 1 minuto (Luz Plena 6 m), somando +1d6 de dano de Energia/Radiante a todos os acertos e concedendo Vantagem em TR contra Amedrontado."
    }),
    trv({
      id: "trv_machado_xango",
      name: "Machado de Xangô (Oxê das Tempestades)",
      rarity: "Artefato",
      itemType: "Arma",
      themes: ["armaments", "relics"],
      attunement: "Requer Sintonização por guerreiro justo autorizado por Xangô",
      valuePo: 0,
      weightKg: 3.5,
      magicBonus: 3,
      unidentifiedName: "Machado Duplo de Bronze e Pedra de Raio",
      surfaceDesc: "Relíquia suprema do panteão iorubá; o ar cheira a chuva forte e trovão sempre que é erguido.",
      effect: "ARTEFATO DIVINO. Machado Grande/Duplo +3 (Crítico em 19–20 aplicando Crítico Brutal / mutilação +2d8 Trovejante). Concede Imunidade a dano Elétrico e Trovejante. IRA DO TROVÃO (Ação; recarrega após 1 minuto): descarrega raios dos céus sobre um ponto visível a até 36 m (esfera de 4,5 m de raio), causando 10d6 de dano Elétrico + Trovejante (TR DES CD 20 metade) e derrubando inimigos Caídos."
    }),
    trv({
      id: "trv_machado_leal",
      name: "Machado Leal",
      rarity: "Raro",
      itemType: "Arma",
      themes: ["armaments"],
      attunement: true,
      valuePo: 3400,
      weightKg: 2,
      magicBonus: 2,
      unidentifiedName: "Machado de Batalha Equilibrado com Empunhadura Moldável",
      surfaceDesc: "Arma que se ajusta perfeitamente à palma após dias de treino e parece repulsiva nas mãos de estranhos.",
      effect: "Machado de Batalha mágico +2 com propriedade Arremesso (9/24 m) que retorna imediatamente à mão após o lançamento, mesmo que você se mova. LEALDADE ABSOLUTA: após 7 dias com você, o machado recusa qualquer outro portador — se alguém tentar atacar com ele, erra automaticamente (o vínculo só se quebra se ficar 7 dias sem ser empunhado por você)."
    }),
    trv({
      id: "trv_cajado_magus",
      name: "Magus (Cajado da Misericórdia Arcana)",
      rarity: "Muito Raro",
      itemType: "Cajado",
      themes: ["arcana"],
      attunement: "Requer Sintonização por Conjurador",
      valuePo: 30000,
      weightKg: 1.5,
      unidentifiedName: "Cajado Leve de Madeira Tratada com Gema Verde na Ponta",
      surfaceDesc: "Criado por um arquimago pacifista que detestava tirar vidas; ninguém deve tocar diretamente a pedra verde.",
      effect: "Funciona como Foco Arcano. 3 cargas (recupera 1d3 ao amanhecer — ou gastando 1 Espaço de Magia de 2º+ círculo): ao acertar uma criatura viva com um ataque corpo a corpo (usando seu bônus de ataque mágico), você drena magicamente metade dos Pontos de Vida ATUAIS do alvo (TR de Constituição CD 16 reduz para um quarto dos PV atuais; criaturas Lendárias sofrem no máximo 6d10 Necrótico/Energia). REGRA PACIFISTA: este cajado NUNCA mata — reduz o alvo no mínimo até 1 PV."
    }),
    trv({
      id: "trv_mangual_nisroch",
      name: "Mangual de Nisroch",
      rarity: "Lendário",
      itemType: "Arma",
      themes: ["armaments", "arcana"],
      attunement: true,
      cursed: true,
      valuePo: 115000,
      weightKg: 3,
      magicBonus: 3,
      unidentifiedName: "Mangual Pesado de Ferro Negro Fumegante",
      surfaceDesc: "Empunhado pelo Anjo Caído Nisroch; solta faíscas incandescentes ao girar a corrente sobre a cabeça.",
      effect: "Mangual mágico +3 (1d10 + 3 + FOR Concussão). Ação Bônus: ao girar o mangual (Concentração ou até soltar), a esfera envolve-se em labaredas infernais somando +2d6 de dano de Fogo a todos os acertos e incendiando objetos inflamáveis a 1,5 m. 1×/amanhecer (Ação): projeta uma Bola de Fogo infernal (alcance 24 m, raio 4,5 m) causando 6d6 de dano de Fogo (TR DES CD 17 metade)."
    }),

    /* ===================== MANOPLAS, MANTA-ARRAIA, MÃO & MAPA ===================== */
    trv({
      id: "trv_manoplas_arremesso",
      name: "Manoplas de Arremesso Magnético",
      rarity: "Raro",
      itemType: "Vestimenta",
      themes: ["armaments"],
      attunement: true,
      valuePo: 3200,
      weightKg: 1.2,
      unidentifiedName: "Par de Manoplas Pesadas de Ferro Levemente Imantado",
      surfaceDesc: "Pequenos pregos e moedas de ferro tendem a aderir discretamente às costas destas luvas.",
      effect: "Concedem +1 nas jogadas de ataque e dano com ataques desarmados. Enquanto vestir ambas as manoplas, qualquer arma corpo a corpo feita de FERRO ou AÇO que você segurar ganha a propriedade Arremesso (9/24 m) e retorna magneticamente à sua mão logo após o ataque."
    }),
    trv({
      id: "trv_manoplas_choque",
      name: "Manoplas de Choque",
      rarity: "Raro",
      itemType: "Vestimenta",
      themes: ["armaments", "arcana"],
      attunement: true,
      valuePo: 3000,
      weightKg: 1.2,
      unidentifiedName: "Manoplas Pesadas de Cobre e Ferro com Runas Azuis",
      surfaceDesc: "Faiscam com eletricidade azulada quando os punhos são cerrados com força.",
      effect: "3 cargas (recupera 1d3 ao amanhecer): Ação Bônus, gastando 1 carga para energizar as manoplas por 1 minuto. No próximo acerto com ataque desarmado ou toque corpo a corpo, as manoplas descarregam um choque violento somando +3d6 de dano Elétrico (TR CON CD 15 metade) e impedindo o alvo de usar Reações até o início do próximo turno dele."
    }),
    trv({
      id: "trv_manoplas_dwarven",
      name: "Manoplas de Edgard Dwarven",
      rarity: "Muito Raro",
      itemType: "Vestimenta",
      themes: ["armaments"],
      attunement: "Requer Sintonização por Anão",
      valuePo: 24000,
      weightKg: 1.5,
      unidentifiedName: "Manoplas Anãs de Aço Gravado com Bigornas",
      surfaceDesc: "Obra exclusiva de Edgard Dwarven; permanecem rígidas e inertes nas mãos de qualquer outra espécie.",
      effect: "Enquanto um Anão sintonizado vestir estas manoplas, qualquer Martelo (Martelo Leve, Martelo de Guerra ou Malho) que ele empunhar recebe um bônus adicional de +2 nas jogadas de ataque e rolagens de dano — ACUMULANDO inclusive com bônus mágicos que o martelo já possua (até o máximo total de +4)."
    }),
    trv({
      id: "trv_manoplas_escalada",
      name: "Manoplas de Escalada (Garras & Gancho)",
      rarity: "Raro",
      itemType: "Vestimenta",
      themes: ["implements", "armaments"],
      attunement: true,
      valuePo: 2800,
      weightKg: 1,
      unidentifiedName: "Manoplas Metálicas com Três Garras Curvas Retráteis",
      surfaceDesc: "Luvas robustas cujas pontas cravam-se facilmente em pedra e madeira (com variante equipada com arpéu de corda).",
      effect: "Concedem Deslocamento de Escalada igual ao de caminhada em pedra, tijolo ou madeira (permitem pendurar-se com uma única mão sem teste de Força) e funcionam em combate como garras mágicas +2 causando 1d6 + 2 + FOR/DES Cortante. Por padrão deixam marcas de garra na parede (variante Mágica apaga os furos em 1 min; variante com Gancho dispara arpéu a 18 m com corda auto-reparável para 100 kg)."
    }),
    trv({
      id: "trv_manoplas_remover_armadilhas",
      name: "Manoplas de Remover Armadilhas",
      rarity: "Raro",
      itemType: "Vestimenta",
      themes: ["implements", "armaments"],
      attunement: true,
      valuePo: 3600,
      weightKg: 1.5,
      unidentifiedName: "Manoplas Grossas de Ferro Escuro e Amianto Rúnico",
      surfaceDesc: "Luvas pesadas de desarmadores profissionais que absorvem ondas de choque sem sequer aquecer.",
      effect: "Concedem +2 em testes com Ferramentas de Ladrão para desarmar armadilhas. AMORTECEDOR DE DETONAÇÃO (Reação): sempre que você falhar em desarmar uma armadilha explosiva, incendiária ou glifo mágico de detonação (dano de Fogo, Trovejante ou Energia), as manoplas absorvem INTEGRALMENTE todo o dano da explosão sobre você (protegendo também aliados a 1,5 m com Resistência)."
    }),
    trv({
      id: "trv_manoplas_moldar_pedra",
      name: "Manoplas de Moldar Pedra",
      rarity: "Raro",
      itemType: "Vestimenta",
      themes: ["implements", "arcana"],
      attunement: true,
      valuePo: 3400,
      weightKg: 1.5,
      unidentifiedName: "Manoplas de Bronze e Granito Polido",
      surfaceDesc: "Pedras comuns parecem ceder como argila úmida sob a pressão dos dedos destas luvas.",
      effect: "Ação (1×/amanhecer, dura 1 minuto): permite manipular e esculpir pedra natural ou alvenaria não-mágica com as mãos como se fosse barro macio (como a magia Moldar Rochas contínua — pode abrir passagens de até 1,5 m de espessura, selar portas de pedra ou erguer barreiras/cobertura). Ao fim do minuto, a rocha retorna permanentemente à sua dureza original na nova forma."
    }),
    trv({
      id: "trv_manoplas_poder",
      name: "Manoplas do Poder Esmagador",
      rarity: "Raro",
      itemType: "Arma",
      themes: ["armaments"],
      attunement: true,
      valuePo: 3800,
      weightKg: 2.5,
      magicBonus: 2,
      unidentifiedName: "Manoplas Maciças de Aço Sem Articulação para Empunhar Armas",
      surfaceDesc: "Punhos blindados de peso impressionante concebidos para esmagar portões, escudos e rochas.",
      effect: "Transformam seus Ataques Desarmados em armas mágicas +2 causando 1d10 + 2 + FOR de dano de Concussão (causando dano DOBRADO contra portas, muralhas, objetos de metal/pedra e Constructos). RESTRIÇÃO: enquanto vestir estas manoplas, seus dedos recusam-se a segurar qualquer outra arma ou escudo."
    }),
    trv({
      id: "trv_capa_manta_arraia",
      name: "Capa Manta-Arraia (Com Ferrão)",
      rarity: "Raro",
      itemType: "Vestimenta",
      themes: ["armaments", "implements"],
      attunement: true,
      valuePo: 3600,
      weightKg: 1.5,
      unidentifiedName: "Capa de Couro Marinho Escuro com Cauda Afiada",
      surfaceDesc: "Capa escura de textura cartilaginosa dotada de uma cauda flexível terminada em espinho ósseo.",
      effect: "Enquanto submerso na água, concede Deslocamento de Natação de 18 metros, +2 na Classe de Armadura (CA) e Vantagem (+5) em Destreza (Furtividade) quando estiver a mais de 2 metros de profundidade. FERRÃO SUBMARINO (1×/amanhecer, Ação, apenas debaixo d'água): dispara um espinho a até 9 m (+PB+DES) causando 3d6 de dano Perfurante + 2d6 Veneno (TR CON CD 15 metade)."
    }),
    trv({
      id: "trv_mao_st_stephen",
      name: "Mão Incorruptível de St. Stephen",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["relics"],
      attunement: "Requer Sintonização por clérigo, paladino ou líder devoto",
      valuePo: 0,
      weightKg: 1,
      unidentifiedName: "Relicário com Mão Mumificada Intacta e Anel Real",
      surfaceDesc: "Relíquia lendária da Ordem Austro-Húngara; o anel real brilha intacto sobre a mão que jamais se decompôs.",
      effect: "ARTEFATO RELIGIOSO. Enquanto mantida em um santuário ou empunhada em batalha por seu guardião: (1) Irradia aura de 18 m que concede +2 em TR e Imunidade a Amedrontado a aliados devotos; (2) 1×/amanhecer (Ação), conjura Banimento em Massa (CD 19) ou Palavra Sagrada contra invasores profanos e Corruptores; (3) Impede a ação de maldições pagãs na região, mas atrai a inimizade implacável de cultos antigos e ciganos da AGNI."
    }),
    trv({
      id: "trv_mapa_tesouro_caos",
      name: "Mapa Vivo do Tesouro (Espírito do Caos)",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["implements", "arcana"],
      valuePo: 2000,
      weightKg: 0.1,
      unidentifiedName: "Pergaminho Amarelado com Rota Pontilhada e Grande X Negro",
      surfaceDesc: "Criado por deuses do Caos como entretenimento; suas linhas parecem atualizar-se quando o grupo hesita.",
      effect: "Habitado por um espírito errante atraído por grandes tesouros abandonados. O mapa revela uma rota genuína e precisa até um tesouro real (Tesouro de Patamar adequado ao grupo) — porém conduzindo deliberadamente pelo caminho repleto das maiores armadilhas e perigos! SE IGNORADO: o espírito sente falta de interesse e desaparece em 48 horas, reaparecendo na mochila de outro grupo de aventureiros."
    }),

    /* ===================== MARTELOS MÁGICOS ===================== */
    trv({
      id: "trv_martelo_forjar",
      name: "Martelo de Forjar Acelerado",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      valuePo: 300,
      weightKg: 2,
      unidentifiedName: "Martelo de Ferreiro com Cabo Envolto em Couro Rúnico",
      surfaceDesc: "Sem valor especial em combate, mas cada martelada molda ferro incandescente com rapidez espantosa.",
      effect: "Quando usado junto a uma forja comum por um ferreiro proficiente, permite forjar uma arma metálica mundana completa (martelo, machado ou espada curta) ou reparar totalmente 3 pontos de Desgaste em apenas 1 dia de trabalho (concedendo +2 nos testes de Ferramentas de Ferreiro)."
    }),
    trv({
      id: "trv_martelo_multiplo",
      name: "Martelo Múltiplo de Energia",
      rarity: "Muito Raro",
      itemType: "Arma",
      themes: ["armaments", "arcana"],
      attunement: true,
      valuePo: 26000,
      weightKg: 2.5,
      magicBonus: 2,
      unidentifiedName: "Martelo de Guerra de Bronze Gravado com Órbitas",
      surfaceDesc: "Ao ser solto no ar com o comando certo, multiplica-se em cópias luminosas que giram protegendo o dono.",
      effect: "Martelo de Guerra mágico +2 contendo 8 cargas energéticas (recupera 1 carga por hora desligado). Ação: solte o martelo no ar por até 1 minuto — cópias energéticas orbitam ao seu redor concedendo +2 na CA. Sempre que um inimigo entrar ou começar o turno a até 3 m de você, até 2 martelos orbitais atacam automaticamente (+PB+FOR ou +7; 1d8+2 Energia cada), consumindo 1 carga por acerto até restar apenas o martelo de bronze."
    }),
    trv({
      id: "trv_martelo_protetor",
      name: "Martelo Protetor de Ares",
      rarity: "Muito Raro",
      itemType: "Arma",
      themes: ["armaments", "relics"],
      attunement: true,
      valuePo: 28000,
      weightKg: 2.2,
      magicBonus: 2,
      unidentifiedName: "Martelo Simples de Ferro Frio com Selo de Marte",
      surfaceDesc: "Um dos cerca de quinze martelos abençoados por Ares; move-se sozinho para aparar contra-ataques.",
      effect: "Martelo de Guerra mágico +2 forjado em ferro frio. GUARDA DE ARES: sempre que você realizar a ação Atacar com este martelo no seu turno, a arma adquire prontidão autônoma até o início do seu próximo turno — na primeira vez em que um ataque físico atingir você antes do seu próximo turno, o martelo intercepta automaticamente o golpe (sem gastar sua Reação), somando +4 à sua CA contra aquele ataque (ou reduzindo o dano em 2d6 caso ainda acerte)."
    }),

    /* ===================== MÁSCARAS MÁGICAS ===================== */
    trv({
      id: "trv_mascara_aurea",
      name: "Máscara Áurea dos Faraós (Ramsés)",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["relics", "arcana"],
      attunement: true,
      valuePo: 24000,
      weightKg: 1.5,
      unidentifiedName: "Máscara Funerária Egípcia de Ouro Polido e Lápis-Lazúli",
      surfaceDesc: "Máscara faraônica cuja superfície dourada irradia um fulgor solar quase insuportável ao ser ativada.",
      effect: "Ação (1×/amanhecer, dura até 10 minutos): o ouro da máscara acende com esplendor solar divino (Luz Plena 12 m). Qualquer criatura a até 18 metros que olhar diretamente para o seu rosto deve passar em um TR de Destreza ou Constituição CD 16 ou fica CEGA até o pôr do sol do dia seguinte (Restauração Menor encerra antes). Criaturas podem desviar o olhar sofrendo Desvantagem nos ataques contra você."
    }),
    trv({
      id: "trv_mascara_crocodilo",
      name: "Máscara Crocodilo de Sebek",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["armaments", "relics"],
      attunement: true,
      valuePo: 3600,
      weightKg: 1.8,
      unidentifiedName: "Máscara Ritualística Feita de Cabeça de Crocodilo",
      surfaceDesc: "Confeccionada pelos sacerdotes de Sebek a partir de um crocodilo do Nilo vencido em combate justo.",
      effect: "Enquanto a vestir, você respira normalmente debaixo d'água e ganha Deslocamento de Natação de 12 m. MORDIDA DE SEBEK (Ação Bônus): realiza um ataque mágico adicional de mordida espectral (+PB+FOR; 2d6 + FOR Perfurante). Variante Muito Rara (Grande Máscara Crocodilo, 18.000 po): 1×/amanhecer (Ação) transforma você por 1 hora em um Crocodilo Gigante."
    }),
    trv({
      id: "trv_mascara_caveira",
      name: "Máscara da Caveira Demoníaca",
      rarity: "Lendário",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "armaments"],
      attunement: true,
      cursed: true,
      valuePo: 105000,
      weightKg: 1.2,
      unidentifiedName: "Crânio Chifrudo de Demônio Escavado Como Máscara",
      surfaceDesc: "Adere imediatamente aos ossos da face ao ser colocada, provocando arrepios profundos.",
      effect: "Ação (1× a cada 7 dias, dura até 6 horas): a máscara funde-se ao seu rosto transformando-o em um colosso demoníaco esquelético e escamoso de 3 metros (Tamanho Grande, irreconhecível). Você ganha +4 em FOR, CON e DES (máx. 24), +40 PV Temporários, asas demoníacas (Voo 18 m) e garras mágicas (2 ataques de 1d10 + 4 + FOR Cortante). RESTRIÇÃO: nessa forma você não consegue falar idiomas mortais nem ativar itens que exijam palavras de comando."
    }),
    trv({
      id: "trv_mascara_horror",
      name: "Máscara de Horror (Ordem de Luvithy)",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      attunement: true,
      valuePo: 3400,
      weightKg: 0.6,
      unidentifiedName: "Máscara Grotesca de Expressão Sempre Mutável",
      surfaceDesc: "Utilizada por Brujas e cultistas de Luvithy; cada observador jura ver um rosto diferente nela.",
      effect: "Ação (1×/amanhecer, dura 10 minutos): a máscara projeta os piores pesadelos pessoais na mente de cada observador. Toda criatura hostil que puder vê-lo dentro de 15 metros deve passar em um TR de Sabedoria CD 15 ou fica Amedrontada por 1 minuto, obrigada a usar a ação Disparar para fugir e se esconder de você (repete o TR no fim de cada turno fora da sua linha de visão)."
    }),
    trv({
      id: "trv_mascara_oneiros",
      name: "Máscara de Oneiros (Presente de Hipnos)",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "relics"],
      attunement: true,
      valuePo: 0,
      weightKg: 0.8,
      unidentifiedName: "Elmo-Máscara Alongado de Osso e Vidro com Tromba Curva",
      surfaceDesc: "Um dos três símbolos reais do monarca dos sonhos, capaz de rasgar a cortina entre a vigília e o Sonhar.",
      effect: "ARTEFATO ONÍRICO. Enquanto a veste: (1) Concede acesso livre e passagem segura a todas as regiões dos Reinos dos Sonhos (Sonhar, Phantasus e Proebetus — conjura Viagem Planar para planos oníricos 1×/dia); (2) Conjura Sonho à vontade (CD 20); (3) Imunidade absoluta a sono mágico, pesadelos, Enfeitiçado e dano Psíquico; (4) Permite conversar com fantasmas e entidades neutras em campos de trégua oníricos."
    }),
    trv({
      id: "trv_mascara_gorila",
      name: "Máscara do Gorila (e Máscara Kong)",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["armaments", "implements"],
      attunement: true,
      valuePo: 24000,
      weightKg: 2,
      unidentifiedName: "Máscara Tribal Pesada Esculpida em Rosto de Primata",
      surfaceDesc: "Volumosa e feroz, funde-se ao rosto do guerreiro despertando força bestial descomunal.",
      effect: "Ação (1×/amanhecer, dura 10 minutos): transforma você em um Gorila Gigante de 2,5 m (Tamanho Grande), concedendo +4 em FOR e CON (máx. 24), +30 PV Temporários, Deslocamento de Escalada 12 m, distância de salto dobrada e 2 ataques de Punhos de 1d10 + FOR Concussão. Variante Lendária (Máscara Kong, 110.000 po): cresce para Tamanho Enorme (8 m), FOR/CON 26, +60 PV Temp. e punhos de 2d8 + FOR!"
    }),
    trv({
      id: "trv_mascara_espiritos",
      name: "Máscara dos Espíritos (Conjunto Perolado)",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "relics"],
      attunement: true,
      valuePo: 3000,
      weightKg: 1.2,
      unidentifiedName: "Máscara de Madeira Perolada Envernizada com Robe",
      surfaceDesc: "Acompanhada por um manto suave; vultos desenhados no verniz parecem deslizar quando fitados de perto.",
      effect: "Enquanto vestir a máscara e o robe, você enxerga continuamente no Plano Etéreo (18 m) e consegue ver, ouvir e conversar fluentemente com fantasmas e espíritos. TOQUE ESPIRITUAL (1×/amanhecer, Ação Bônus, dura 1 minuto): suas mãos adquirem solidez astral, permitindo agarrar, golpear (ignorando resistências de incorpóreos) e manipular objetos e portas do Plano Etéreo!"
    }),
    trv({
      id: "trv_mascara_sem_rosto",
      name: "Máscara Sem Rosto (Assassinos de Luvithy)",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["armaments", "implements"],
      attunement: true,
      valuePo: 26000,
      weightKg: 0.4,
      unidentifiedName: "Máscara Branca Lisa Sem Furos de Olhos ou Boca",
      surfaceDesc: "Insígnia temida dos executores de Luvithy; apesar de completamente fechada, permite visão límpida por dentro.",
      effect: "Enquanto a vestir, você enxerga normalmente através da superfície lisa, torna-se impossível de identificar facialmente e recebe +2 em Força e Destreza (até o máximo de 20). Variante Dourada de Comandante (Lendária): concede também Visão no Escuro 36 m, Ver o Invisível e detecção automática de ilusões. ESTIGMA: membros veteranos de ordens arcanas reconhecem e temem esta máscara de imediato."
    }),

    /* ===================== MEDALHÕES (PARTE 1) ===================== */
    trv({
      id: "trv_medalhao_contra_sono",
      name: "Medalhão contra o Sono (Esfinge de Morpheus)",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements", "relics"],
      attunement: true,
      valuePo: 400,
      weightKg: 0.15,
      unidentifiedName: "Medalhão de Prata Gravado com a Esfinge de Morpheus",
      surfaceDesc: "Pingente frio e sereno que mantém a mente desperta mesmo em vigílias longas.",
      effect: "Enquanto o vestir, você é completamente IMUNE a sono mágico (magia Sono, esporos soporíferos e rituais de adormecimento). Na versão Nobre (Rara, 2.200 po), você precisa apenas da metade das horas normais de sono (4 horas) para concluir um Descanso Longo. (Lendas falam de um exemplar Lendário que elimina permanentemente toda necessidade de dormir.)"
    }),
    trv({
      id: "trv_medalhao_enxergar",
      name: "Medalhão de Enxergar",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      attunement: true,
      valuePo: 3600,
      weightKg: 0.15,
      unidentifiedName: "Medalhão com Olho Aberto Esculpido em Cristal",
      surfaceDesc: "Pingente translúcido que permite ao usuário 'ver' diretamente a partir da posição onde o colar está virado.",
      effect: "Enquanto o vestir descoberto, você ganha Visão no Escuro de 18 m e Ver o Invisível (18 m) projetados a partir da face do medalhão! Se virá-lo para as costas, você enxerga perfeitamente atrás de si (não pode ser flanqueado nem surpreendido pelas costas). Lenda real: sobrepor 3 destes medalhões devolve permanentemente a visão a uma criatura cega."
    }),
    trv({
      id: "trv_medalhao_escritorio",
      name: "Medalhão de Escritório e Burocracia",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      attunement: "Requer Sintonização por detentor legal de cargo público ou liderança",
      valuePo: 400,
      weightKg: 0.15,
      unidentifiedName: "Medalhão de Cobre Polido com Balança e Selo Municipal",
      surfaceDesc: "Pingente administrativo sóbrio que confere peso imediato às palavras em assembleias e conselhos.",
      effect: "Quando vestido por um governador, burgomestre, prefeito, chanceler ou oficial legitimamente designado, aumenta seu Carisma em +2 (até o máximo de 22) e concede Vantagem em testes de Persuasão e Intimidação durante sessões políticas, negociações burocráticas e gestão de funcionários."
    }),
    trv({
      id: "trv_medalhao_leitura_mentes",
      name: "Medalhão de Leitura de Mentes",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      attunement: true,
      valuePo: 3200,
      weightKg: 0.15,
      unidentifiedName: "Medalhão de Prata Lisa com Gema Violeta Pálida",
      surfaceDesc: "Joia discreta que vibra suavemente sempre que alguém próximo esconde uma emoção forte ou mentira.",
      effect: "Enquanto sintonizado, você capta continuamente os pensamentos superficiais de qualquer criatura pensante a até 1,5 metro (toque ou conversa próxima), como a magia Detectar Pensamentos (sem precisar conjurar). Criaturas cientes que tentem ocultar seus pensamentos podem resistir com um TR de Sabedoria CD 15 (3×/amanhecer, pode sondar mais fundo como Ação com CD 15)."
    }),
    trv({
      id: "trv_medalhao_mudanca_tamanho",
      name: "Medalhão de Mudança de Tamanho (Zahni / Gargântua)",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      attunement: true,
      valuePo: 24000,
      weightKg: 0.2,
      unidentifiedName: "Medalhão Metálico com Setas Apontando Para Cima e Para Baixo",
      surfaceDesc: "Pingente simétrico que parece encolher ou expandir levemente sob o olhar atento.",
      effect: "Ação (dura até 1 hora; recarrega após 1 hora desligado): altera drasticamente seu tamanho e equipamento — (1) Encolher até 10% (Tamanho Miúdo: +10 Furtividade, −1d4 dano); ou (2) Crescer até 200% (Tamanho Grande: +4 FOR e CON até 22, +1d6 de dano com armas, Vantagem em Atletismo). Variante Gargântua (Lendária): cresce até 400% (Tamanho Enorme, FOR/CON +6 até 26, +2d6 dano)!"
    }),
    trv({
      id: "trv_medalhao_projecao_pensamentos",
      name: "Medalhão de Projeção de Pensamentos",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      valuePo: 350,
      weightKg: 0.15,
      unidentifiedName: "Medalhão Bicolor de Ouro e Prata com Ondas Concêntricas",
      surfaceDesc: "Emite pulsações silenciosas quando pressionado contra o peito por um usuário voluntário.",
      effect: "Ação Bônus (à vontade): envia uma mensagem telepática clara e silenciosa de até 25 palavras simultaneamente para até 3 criaturas visíveis ou conhecidas em um raio de 100 metros (comunicação unidirecional — não recebe resposta e só funciona se o usuário desejar transmitir)."
    }),
    trv({
      id: "trv_medalhao_resistir_petrificacao",
      name: "Medalhão de Resistir à Petrificação",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["relics", "armaments"],
      attunement: true,
      valuePo: 3200,
      weightKg: 0.2,
      unidentifiedName: "Medalhão de Cobre e Bronze com Face de Górgona Estampada",
      surfaceDesc: "Amuleto protetor de caçadores de monstros cuja face metálica permanece sempre morna e flexível.",
      effect: "Enquanto sintonizado e vestido, você torna-se completamente IMUNE à condição Petrificado — anulando automaticamente olhares de Medusas, Basiliscos, Górgonas, Cocatrizes e magias como Carne para Pedra."
    })
  ];

  const reg = global.LIVRO_ALMA_REGISTRO_ITENS_MAGICOS || global.LIVRO_ALMA_ITENS_MAGICOS;
  if (reg && typeof reg.registerMagicItems === "function") {
    reg.registerMagicItems(TREVAS_LOTE_10, {
      packId: "trevas_lote_10",
      label: "Trevas/Arkanum — Lote 10 (Loções a Medalhões • 44 itens)",
      source: "Trevas/Arkanum",
      priority: 3
    });
  }

  global.LIVRO_ALMA_TREVAS_LOTE_10 = TREVAS_LOTE_10;
})(window);
