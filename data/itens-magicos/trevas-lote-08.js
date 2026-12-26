/* ============================================================================
   LIVRO DA ALMA v7.0 — LOTE 8, ENTREGA 8.8: ITENS MÁGICOS TREVAS / ARKANUM
   Lote 08 (Forca da Justiça até Izdubar — 34 Itens)
   Arquivo: data/itens-magicos/trevas-lote-08.js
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
      packId: "trevas_lote_08",
      priceFixed: true,
      attunement: false,
      cursed: false,
      isConsumable: false,
      weightKg: 0.5
    }, cfg);
  }

  const TREVAS_LOTE_08 = [
    /* ===================== FORCA, FORJA, FORTALEZA & FRASCOS ===================== */
    trv({
      id: "trv_forca_justica",
      name: "Forca da Justiça",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["relics"],
      valuePo: 22000,
      weightKg: 180,
      unidentifiedName: "Estrutura de Forca em Madeira Consagrada com Runas Solares",
      surfaceDesc: "Uma das 25 forcas encantadas por um Mago Iluminado; sua corda brilha discretamente apenas ao pôr do sol.",
      effect: "Estrutura fixa ativável apenas durante o pôr do sol com um comando verbal discreto. Quando um acusado amarrado é julgado, o acusador lê os crimes e abre o alçapão: se o acusado for INOCENTE (ou tiver cometido o ato por acidente, coerção ou ignorância), a corda parte-se magicamente e ele cai ileso; se for CULPADO conscientemente do crime lido, a corda aplica o castigo fatal (não avalia se o crime merecia pena de morte, apenas a culpa factual)."
    }),
    trv({
      id: "trv_forja_daglir",
      name: "Forja de Daglir (Ordem Mármore)",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["armaments", "arcana"],
      valuePo: 32000,
      weightKg: 450,
      unidentifiedName: "Fornalha de Pedra Rúnica com Fole de Ferro Escuro",
      surfaceDesc: "Criada pelo mago Daglir; suas brasas mantêm uma temperatura azulada estável própria para fundição encantada.",
      effect: "Instalação fixa de oficina/base. Um ferreiro proficiente em Ferramentas de Ferreiro trabalhando sozinho e sem interrupções nesta forja (seguindo o tempo de criação DMG/Oficina para 1 arma, escudo ou armadura por vez) faz um teste de Ferramentas de Ferreiro CD 16 ao final: em sucesso, a peça nasce como um item mágico +1 (ou +2 em um 20 natural); em falha, torna-se obra-prima mundana sem desperdício do metal."
    }),
    trv({
      id: "trv_fortaleza_papus",
      name: "Fortaleza Instantânea de Papus",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      attunement: true,
      valuePo: 36000,
      weightKg: 1,
      unidentifiedName: "Pequena Caixa Preta de Ferro com Chave Dourada",
      surfaceDesc: "Caixa cúbica lisa e pesada acompanhada por uma chave dourada que vibra quando apoiada sobre terreno plano.",
      effect: "Ação: colocada no solo pronunciando a palavra de comando, expande-se em 1 rodada em uma torre sólida de pedra de 5×5 metros com 2 andares (8 m de altura, CA 20, 200 PV, Resistência a dano não-mágico), escada interna, seteiras no 2º andar e tochas acesas. Não possui portas físicas no térreo — entra-se apenas por um portal mágico aberto pela chave dourada do dono. Permanece erguida até 11 dias seguidos (precisando de 1 dia recolhida para cada dia erguida)."
    }),
    trv({
      id: "trv_frasco_tormentas",
      name: "Frasco das Tormentas de Szachmary",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      cursed: true,
      valuePo: 0,
      weightKg: 2.5,
      unidentifiedName: "Frasco Rebitado de Ferro Lacrado com Selo de Tempestade",
      surfaceDesc: "Construído por Mathias Szachmary e testado sobre a aldeia de Voolendam; vibra internamente com trovões abafados.",
      effect: "ARTEFATO DE DESTRUIÇÃO EM MASSA. Ação (1× a cada 30 dias, em área aberta): ao romper o lacre de ferro no solo, uma fumaça negra sobe aos céus conjurando em 1 minuto uma tempestade cataclísmica de 500 m de raio por 1 hora (como Tempestade da Vingança ampliada + tornado elétrico: ventos que arrancam telhados, alagamento e raios de 8d6 Elétrico em quem sair a descoberto). Ao final da hora, a tormenta recolhe-se novamente ao frasco."
    }),
    trv({
      id: "trv_frasco_agua_morta",
      name: "Frasco de Água Morta",
      rarity: "Incomum",
      itemType: "Poção",
      themes: ["arcana", "armaments"],
      valuePo: 150,
      weightKg: 0.5,
      isConsumable: true,
      unidentifiedName: "Frasco de Água Límpida Inodora",
      surfaceDesc: "Indistinguível de água mineral pura, preparada em segredo por bispos sombrios como contraparte da Água Benta.",
      effect: "Ação (consumível; arremesso até 6 m como arma improvisada de toque à distância): inofensiva para mortais e corruptores, mas ao atingir um Celestial ou Anjo, queima instantaneamente sua essência causando 3d6 de dano Necrótico (ignora Resistência; sem TR)."
    }),
    trv({
      id: "trv_frasco_veneno_infinito",
      name: "Frasco de Veneno Infinito",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["implements", "arcana"],
      valuePo: 2600,
      weightKg: 0.4,
      unidentifiedName: "Frasco Escuro de Gargalo Estreito com Rolha de Chumbo",
      surfaceDesc: "Recipiente fosco que preserva indefinidamente qualquer toxina colocada em seu interior.",
      effect: "Conserva qualquer veneno guardado nele indefinidamente sem perder potência. Além disso, 1× a cada 7 dias, ao abrir o frasco vazio você pode extrair 1 dose de um veneno debilitante não-letal (escolha via ingestão, ferimento, contato ou gás; TR CON CD 15 ou sofre 2d6 Veneno + 1 efeito por 10 min: Sono/Inconsciente, Paralisado, Cego ou Envenenado com Desvantagem em FOR/DES)."
    }),
    trv({
      id: "trv_frasco_espectral",
      name: "Frasco Espectral do Cócito",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      attunement: true,
      cursed: true,
      valuePo: 28000,
      weightKg: 0.6,
      unidentifiedName: "Frasco de Vidro Grosso Cheio de Névoa Cinzenta com Rostos",
      surfaceDesc: "Contém a essência aprisionada do rio infernal Cócito; rostos distorcidos pressionam o vidro por dentro.",
      effect: "Ação (1× a cada 7 dias): destampe o frasco apontando para 1 criatura viva visível a até 18 metros. Uma tormenta de espectros famintos envolve a vítima por 4 rodadas — no início de cada um dos 4 turnos, o alvo faz TR de Sabedoria CD 17 sofrendo 3d6 de dano Necrótico + Psíquico (metade em sucesso). Se a vítima morrer sob este ataque, sua alma é sugada e aprisionada permanentemente dentro do frasco."
    }),
    trv({
      id: "trv_frasco_identificador",
      name: "Frasco Identificador Alquímico",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      valuePo: 400,
      weightKg: 0.5,
      unidentifiedName: "Frasco de Boca Larga com Rótulo Sempre em Branco",
      surfaceDesc: "Recipiente de 1 litro cujo pergaminho colado à frente permanece em branco enquanto vazio.",
      effect: "Despeje qualquer líquido (poção, elixir, óleo, bálsamo, bebida ou veneno) dentro do frasco e aguarde 24 horas (ou 1 hora na versão Mística/de Venenos): letras precisas surgem magicamente no rótulo detalhando a composição exata, os efeitos mágicos, eventuais venenos ocultos e efeitos colaterais (requer Inteligência — Arcanismo ou Natureza CD 12 para decifrar a terminologia técnica)."
    }),
    trv({
      id: "trv_frutinhas_arcadia",
      name: "Frutinhas de Arcádia (Shuberries — Punhado de 6)",
      rarity: "Incomum",
      itemType: "Poção",
      themes: ["implements", "arcana"],
      valuePo: 150,
      weightKg: 0.1,
      isConsumable: true,
      unidentifiedName: "Punhado de Bagas Silvestres Intensamente Doces",
      surfaceDesc: "Pequenas frutas brilhantes semelhantes a cerejas, amoras ou morangos com perfume irresistível.",
      effect: "Ação Bônus (consome 1 fruta): produz um efeito feérico imprevisível (Natureza CD 16 identifica antes de comer). Role 1d6: (1) Cura 2d6 PV; (2) Recupera 1 espaço de magia de 1º círculo ou 1d8 PV Temp.; (3) Invisibilidade por 1 minuto; (4) Envenenado por risos incontroláveis por 1 min (TR SAB CD 13); (5) Deslocamento +3 m por 1 hora; (6) Muda a cor do cabelo/pele por 24h e concede Visão no Escuro 18 m por 1 hora."
    }),

    /* ===================== FUNDAS, GAG NOZ, GAITAS & GANCHO ===================== */
    trv({
      id: "trv_funda_davi",
      name: "Funda e Pedras de Davi (Relíquia de Yamesh)",
      rarity: "Artefato",
      itemType: "Arma",
      themes: ["armaments", "relics"],
      attunement: "Requer Sintonização por criatura de fé firme ou Boa",
      valuePo: 0,
      weightKg: 0.6,
      magicBonus: 3,
      unidentifiedName: "Bornal de Pastor com Funda Simples e Três Pedras Lisas",
      surfaceDesc: "Funda humilde de couro acompanhada por pedras de rio abençoadas pela Escola de Yamesh.",
      effect: "ARTEFATO SAGRADO. Funda mágica +3 (alcance 18/60 m). Ao disparar uma das 3 Pedras Abençoadas restantes (recuperável após o combate): a pedra causa 2d8 + 3 + DES de dano Radiante/Concussão — e DOBRA todo o dano contra Gigantes, Criaturas Enormes/Imensas e Corruptores Infernais, forçando o alvo a passar em TR CON CD 19 ou cair Caído e Atordoado até o fim do próximo turno!"
    }),
    trv({
      id: "trv_funda_maki",
      name: "Funda de Maki (Desarmadora)",
      rarity: "Incomum",
      itemType: "Arma",
      themes: ["armaments", "implements"],
      valuePo: 400,
      weightKg: 0.25,
      unidentifiedName: "Funda de Couro Fino com Bolsa Bordada em Prata",
      surfaceDesc: "Age como funda comum contra corpos, mas seus projéteis desviam com precisão cirúrgica para alças e punhos.",
      effect: "Ação Atacar (alcance 9/36 m): ao mirar em qualquer objeto segurado com uma mão, pendurado no cinto ou preso ao corpo de um inimigo (arma, varinha, poção, bolsa, chave — exceto roupas, armaduras ou escudos), você realiza o ataque sem penalidade de alvo pequeno; se acertar, o alvo faz TR de Força/Destreza CD 15 ou derruba imediatamente o objeto ao chão intacto (mesmo frascos de vidro nunca quebram com este disparo)."
    }),
    trv({
      id: "trv_gag_noz",
      name: "Gag Noz (Barco da Morte Nórdico)",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "relics"],
      attunement: true,
      valuePo: 0,
      weightKg: 900,
      unidentifiedName: "Navio Espectral de Madeira Pálida com Velas Negras",
      surfaceDesc: "Embarcação fúnebre das lendas nórdicas que aporta silenciosamente em pequenos cais apenas sob o manto da noite.",
      effect: "ARTEFATO PLANAR. Embarcação imortal (comporta até 20 passageiros, desl. 18 m/rodada, imune a tempestades e danos não-mágicos). 1× por lua nova (à noite, em águas abertas): o capitão sintonizado pode atravessar a névoa dimensional para navegar diretamente do Plano Material até as margens de Hel, Dite ou do Plano Etéreo (e retornar ao ponto de partida), protegendo a tripulação viva contra o frio mortal das fronteiras do Submundo."
    }),
    trv({
      id: "trv_gaita_confusao",
      name: "Gaita da Confusão",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements", "arcana"],
      attunement: true,
      valuePo: 400,
      weightKg: 0.3,
      unidentifiedName: "Flauta de Pã de Bambu com Sete Tubos Irregulares",
      surfaceDesc: "Instrumento alegre cuja melodia descompassada parece fazer os pés de quem ouve tropeçarem sozinhos.",
      effect: "Ação (mantida usando Ação Bônus a cada turno para continuar tocando): após tocar continuamente por 2 rodadas, no início de cada 3ª rodada uma criatura hostil aleatória a até 12 m que possa ouvir a música faz um TR de Destreza CD 14 ou sofre um contratempo cômico imediato (escorrega e cai Caída, derruba o objeto que segura ou sofre Desvantagem na próxima jogada de ataque). Interromper a música reinicia a contagem."
    }),
    trv({
      id: "trv_gaita_fole_escocesa",
      name: "Gaita de Fole de Batalha Escocesa",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["armaments", "relics"],
      attunement: true,
      valuePo: 3600,
      weightKg: 2.5,
      unidentifiedName: "Gaita de Fole Tartan com Ponteiros de Prata",
      surfaceDesc: "Criada nas Terras Altas para inspirar tropas em resistência; seu som grave inflama o sangue de guerreiros.",
      effect: "Ação (mantida com Ação Bônus a cada turno enquanto tocar em batalha): até 30 aliados voluntários (ou até 100 em guerra campal) em um raio de 30 metros que ouçam a melodia recebem +2 nas jogadas de ataque com armas, Vantagem em TR contra Amedrontado e reduzem todo dano físico sofrido em 2 pontos por golpe (não acumula com outra Gaita semelhante)."
    }),
    trv({
      id: "trv_gancho_alpinista",
      name: "Gancho de Alpinista de Herbert",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      valuePo: 350,
      weightKg: 1,
      unidentifiedName: "Arpéu Metálico de Quatro Garras Afiadas",
      surfaceDesc: "Encomendado por um mago para um ladino desajeitado; suas garras aderem até a vidro molhado ou pedra lisa.",
      effect: "Amarrado a qualquer corda ou fio comum (Ação Utilizar), ao ser arremessado (até 18 m) agarra-se automaticamente a qualquer superfície — mesmo perfeitamente lisa, úmida, gelada ou inclinada — sem exigir teste. Transfere firmeza mágica à corda (suporta até 150 kg) e concede Vantagem em Atletismo para escalar. Variante Rara (800 po): torna toda a corda presa ao gancho completamente Invisível."
    }),

    /* ===================== GONGO, GRILHÕES, HALBERDS, HARMONIA & HARPAS ===================== */
    trv({
      id: "trv_gongo_dispersao",
      name: "Gongo de Dispersão",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      valuePo: 24000,
      weightKg: 8,
      unidentifiedName: "Gongo de Bronze Escuro com Martelo de Ferro Frio",
      surfaceDesc: "Disco ressonante gravado com ondas concêntricas que abafa vibrações místicas quando golpeado.",
      effect: "Ação (1×/amanhecer; ineficaz dentro de áreas de Silêncio): ao golpear o gongo, um estrondo audível a 200 metros propaga uma onda antimágica de 9 metros de raio. Todos os efeitos mágicos ativos (como Dissipar Magia 6º círculo) são anulados e todos os itens mágicos (não Artefatos) dentro da área perdem suas propriedades por 1 minuto (itens Lendários ou magias de 7º+ permitem TR CAR CD 17 do portador para resistir)."
    }),
    trv({
      id: "trv_grilhoes_magicos",
      name: "Grilhões Mágicos de Contenção",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["armaments", "arcana"],
      valuePo: 3400,
      weightKg: 2.5,
      unidentifiedName: "Algemas de Ferro com Corrente Curta e Argola de Chão",
      surfaceDesc: "Par de algemas ajustáveis que se contraem ou expandem sozinhas para envolver punhos de qualquer tamanho.",
      effect: "Ação: ao prender uma criatura Pequena a Grande (Incapacitada, Agarrada ou em TR DES CD 16 falho) pronunciando o comando, as algemas ajustam-se perfeitamente aos pulsos e a corrente ancora-se magicamente ao solo por até 24 horas. A vítima fica Impedida (Atletismo ou Acrobacia CD 22 para escapar), não pode usar teleporte, viagem planar nem mudar de forma (Metamorfose/Forma Selvagem)."
    }),
    trv({
      id: "trv_halberd_fileiras",
      name: "Alabarda das Fileiras (Halberd de Comando)",
      rarity: "Raro",
      itemType: "Arma",
      themes: ["armaments"],
      attunement: true,
      valuePo: 3200,
      weightKg: 3,
      magicBonus: 1,
      unidentifiedName: "Alabarda Militar +1 com Cabo Reforçado de Bronze",
      surfaceDesc: "Arma de oficiais que vibra em sintonia quando tropas disciplinadas alinham-se lado a lado.",
      effect: "Alabarda mágica +1. 1× por combate (Ação): segurando a haste na vertical e batendo-a duas vezes no chão, até 12 aliados leais alinhados a até 9 m de você materializam instantaneamente em suas mãos Alabardas mágicas +1 prontas para combate (concedendo proficiência temporária se necessário). As armas conjuradas desaparecem assim que o combate termina."
    }),
    trv({
      id: "trv_halberd_glinka",
      name: "Alabarda de Glinka (Guarda Real)",
      rarity: "Incomum",
      itemType: "Arma",
      themes: ["armaments"],
      valuePo: 400,
      weightKg: 3,
      magicBonus: 1,
      unidentifiedName: "Alabarda Cerimonial Imponente de Guarda Palaciana",
      surfaceDesc: "Forjada em série para escoltas reais responderem antes de qualquer assassino sacar a lâmina.",
      effect: "Alabarda mágica +1. Enquanto você empunhar esta arma ao iniciar um combate, você age com reflexos fulminantes: soma +5 à sua jogada de Iniciativa e não pode ser Surpreendido na primeira rodada (ganhando Vantagem na primeira jogada de ataque contra inimigos que ainda não tenham agido)."
    }),
    trv({
      id: "trv_colar_harmonia",
      name: "Colar de Harmonia",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["relics", "arcana"],
      attunement: true,
      cursed: true,
      valuePo: 0,
      weightKg: 0.3,
      unidentifiedName: "Colar Grego de Beleza Divina Forjado em Ouro e Pedras",
      surfaceDesc: "Presente de casamento de Hefesto e Atena à deusa Harmonia; ofusca qualquer outra joia mortal.",
      effect: "ARTEFATO AMALDIÇOADO. Enquanto o portador legítimo (ou quem o recebeu sem roubo) o usar, ganha Carisma 22 (+6), beleza atemporal (não envelhece) e conjura Acalmar Emoções à vontade. MALDIÇÃO DE PERSÉFONE E HARMONIA: se o colar for roubado ou tomado pela violência, o ladrão e toda a região de 15 km ao redor onde ele se refugiar sofrem seca estéril implacável (árvores secam, lavouras morrem) e os culpados ficam amaldiçoados com infortúnio (Desvantagem em TR) até devolverem o colar."
    }),
    trv({
      id: "trv_harpa_apolo",
      name: "Harpa de Apolo (Construtora de Tróia)",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["relics", "arcana"],
      attunement: "Requer Sintonização por Bardo ou criatura proficiente em Harpa",
      valuePo: 0,
      weightKg: 2.5,
      unidentifiedName: "Harpa Dourada Alada de Cordas Luminosas",
      surfaceDesc: "Relíquia olímpica usada para erguer as muralhas inexpugnáveis de Tróia ao som da música.",
      effect: "ARTEFATO OLIMPIANO. Tocando a harpa por 10 minutos (1×/amanhecer), pedras e rochas próximas levitam dançando no ar e se encaixam com precisão divina construindo muralhas, torres ou pontes permanentes de pedra (até 30 m de comprimento × 9 m de altura × 3 m de espessura por dia — ou uma fortaleza murada inteira em 7 dias!). Em combate (Ação, 3×/dia): conjura Muralha de Pedra ou Telecinésia (CD 20)."
    }),
    trv({
      id: "trv_harpa_encantar",
      name: "Harpa de Encantar Armas",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "armaments"],
      attunement: true,
      valuePo: 3600,
      weightKg: 2,
      unidentifiedName: "Harpa Portátil de Madeira Clara com Cordas de Prata",
      surfaceDesc: "Seus acordes fazem armas comuns próximas brilharem com uma luminescência azulada cortante.",
      effect: "Ação (1×/amanhecer): ao dedilhar um acorde vibrante, você encanta armas NÃO-MÁGICAS de aliados em um raio de 9 metros por 1 minuto (sem Concentração), fazendo-as brilhar em azul e tornarem-se armas mágicas: escolha 1 arma (+3 ataque e dano), 2 armas (+2) OU até 4 armas (+1)."
    }),
    trv({
      id: "trv_harpa_nero",
      name: "Harpa de Nero",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      attunement: true,
      cursed: true,
      valuePo: 0,
      weightKg: 2.5,
      unidentifiedName: "Harpa Romana de Ouro Chamuscado",
      surfaceDesc: "Instrumento amaldiçoado tocado durante o grande incêndio de Roma; cheira perpetuamente a cinzas e fumaça.",
      effect: "ARTEFATO AMALDIÇOADO. Ação (1×/amanhecer): tocar a harpa em uma cidade ou campo de batalha alimenta qualquer chama aberta em 90 m multiplicando incêndios descontroladamente (conjura Tempestade de Fogo CD 19) e incita multidões ao pânico e motim (Confusão em Massa em 30 m, CD 19). MALDIÇÃO: enquanto a harpa permanecer em um assentamento por mais de 3 dias, incêndios acidentais, intrigas sangrentas e calamidades multiplicam-se ao redor do portador."
    }),

    /* ===================== HEM, HÓSTIAS, HORÓSCOPO & INCENSOS ===================== */
    trv({
      id: "trv_hem_cabana_baba_yaga",
      name: "Hem (Cabana Andante de Baba Yaga)",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      attunement: true,
      valuePo: 0,
      weightKg: 1000,
      unidentifiedName: "Cabana Rústica Apoiada sobre Patas Gigantes de Galinha",
      surfaceDesc: "A lendária morada de Baba Yaga, muito maior por dentro do que por fora, com um único salão alquímico e sem camas.",
      effect: "ARTEFATO DE CAMPANHA. Exterior rústico de 6×6 m que abriga internamente um salão mágico amplo de 18×18 m (laboratório alquímico completo que dá +3 em todas as bancadas). Sob comando do dono, ergue-se sobre duas pernas colossais de galinha (desl. 18 m, ignora terreno difícil florestal, CA 18, 250 PV) podendo fugir de perseguidores ou atravessar fronteiras florestais até Arcádia/Feywild. Impossível de localizar na mata a menos que o dono queira ser encontrado."
    }),
    trv({
      id: "trv_hostia_exorcismo",
      name: "Hóstia de Exorcismo (Conjunto com 6)",
      rarity: "Comum",
      itemType: "Poção",
      themes: ["relics"],
      valuePo: 50,
      weightKg: 0.05,
      isConsumable: true,
      unidentifiedName: "Pequeno Estojo com Seis Hóstias Consagradas",
      surfaceDesc: "Produzidas às dúzias por inquisidores para revelar presenças ocultas em igrejas e assembleias.",
      effect: "Consumo (1 hóstia): inofensiva para mortais comuns. Se ingerida por uma pessoa Possuída ou sob controle mental demoníaco, provoca náusea imediata fazendo-a vomitar a hóstia e expor a influência (sem TR). Se ingerida por um Corruptor (Demônio/Diabo) disfarçado, causa imediatamente 3d6 de dano Radiante (sem TR) e quebra seu disfarce ilusório por 1 rodada."
    }),
    trv({
      id: "trv_hostia_cruzados",
      name: "Hóstia dos Cruzados (Conjunto com 3)",
      rarity: "Incomum",
      itemType: "Poção",
      themes: ["relics", "armaments"],
      valuePo: 180,
      weightKg: 0.05,
      isConsumable: true,
      unidentifiedName: "Três Hóstias Gravadas com Cruz Dourada",
      surfaceDesc: "Distribuídas antes de grandes batalhas para infundir coragem inabalável diante da morte.",
      effect: "Ação Bônus (consome 1 hóstia): até o final do próximo combate (máximo 10 minutos), você torna-se IMUNE à condição Amedrontado, recebe Vantagem em TR de Sabedoria e Carisma contra poderes mentais e ganha +1 nas jogadas de ataque com armas e +1 na Classe de Armadura (CA)."
    }),
    trv({
      id: "trv_horoscopo_magico",
      name: "Horóscopo Mágico Pessoal",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      attunement: "Requer Sintonização pelo conjurador para quem o mapa astral foi traçado",
      valuePo: 400,
      weightKg: 0.2,
      unidentifiedName: "Pergaminho Astral Personalizado com Mapas Celestes",
      surfaceDesc: "Carta astral elaborada com hora e local exatos de nascimento listando equinócios, solstícios e datas sagradas.",
      effect: "Enquanto o conjurador consultar seu horóscopo durante um Descanso Longo, descobre os momentos mais propícios para rituais: 1×/amanhecer, pode somar +1 na CD de Resistência de uma magia ritualística ou de adivinhação. Em datas místicas especiais do calendário (Solstícios, Equinócios, Beltane, Samhain, Imbolc ou Lua Cheia), o bônus aplica-se a TODAS as magias ligadas ao tema da data (+1 CD e +1 dado de dano/cura)."
    }),
    trv({
      id: "trv_incenso_captura_espiritos",
      name: "Incensário de Captura de Espíritos",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "relics"],
      valuePo: 3200,
      weightKg: 1.5,
      unidentifiedName: "Turíbulo Grande de Prata com Correntes e Fumaça Azulada",
      surfaceDesc: "Queimador amplo capaz de arder por 12 horas cuja fumaça curva-se na direção de presenças invisíveis.",
      effect: "Ação (1×/amanhecer; queima por até 1 hora): apontado para uma área, atrai contra a vontade todos os Mortos-Vivos Incorpóreos e Espíritos (Fantasmas, Espectros, Sombras, Aparições) em um raio de 24 metros. Cada espírito faz TR de Carisma CD 16; em falha, é puxado para a área e fica confinado a até 4,5 metros do incensário enquanto ele queimar (sem poder atravessar para o Plano Etéreo para fugir)."
    }),
    trv({
      id: "trv_incenso_rompimento_voo",
      name: "Incenso de Rompimento de Voo (Oslo)",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "armaments"],
      valuePo: 24000,
      weightKg: 1,
      unidentifiedName: "Queimador Nórdico de Ferro com Resina Pesada Cinzenta",
      surfaceDesc: "Criado pela feiticeira Andrea da Ordem Luft no século XII para derrubar dragões atacando Oslo.",
      effect: "Ação (1× a cada 7 dias, dura 1 minuto): libera uma nuvem densa em um raio colossal de 45 metros que anula magicamente o voo — desligando asas físicas, magias de voo, botas aladas e veículos voadores. Todas as criaturas ou objetos voando na área devem passar em um TR de Força ou Constituição CD 17 no início de cada turno ou perdem o Deslocamento de Voo imediatamente e despencam ao solo sofrendo dano normal de queda."
    }),
    trv({
      id: "trv_incenso_prisao",
      name: "Incenso Prisão (Círculo de Contenção)",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "relics"],
      valuePo: 26000,
      weightKg: 1.5,
      unidentifiedName: "Acendedor de Incenso Octogonal com Selos de Criatura",
      surfaceDesc: "Turíbulo ritualístico sintonizado a uma categoria de ser sobrenatural (Dragões, Celestiais, Espíritos, Fadas, Vampiros ou Corruptores).",
      effect: "Contém 24 horas de queima por mês lunar (divisíveis em ativações de 1 hora). Ação: quando aceso, cria um anel mágico invencível contra a categoria de criatura gravada nele (TR CAR CD 18 se for ND 15+): criaturas desse tipo dentro de 18 metros ficam impedidas de se afastar além de 18 m E incapazes de se aproximar a menos de 3 m do incensário. Além disso, ataques, magias e poderes delas não surtem efeito algum dentro do círculo interno de 3 m!"
    }),

    /* ===================== INSÍGNIA, INSTRUMENTOS & IZDUBAR ===================== */
    trv({
      id: "trv_insignia_voorish",
      name: "Insígnia Voorish",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["relics", "arcana"],
      attunement: true,
      valuePo: 28000,
      weightKg: 0.2,
      unidentifiedName: "Broche de Prata Especial com Pentagrama Sob Cristal",
      surfaceDesc: "Manufaturado em prata rara de Arkanun; parece um pentagrama distorcido visto através de uma lente cristalina.",
      effect: "Uma das cerca de doze peças cobiçadas por Templários e ocultistas. Presa sobre armadura ou manto, protege integralmente contra Aberrações, Entidades do Reino Distante e Deuses Negros de Tenebras: você é IMUNE à loucura, telepatia invasiva, Enfeitiçado e Amedrontado causados por Aberrações/Corruptores Antigos, tem Resistência a dano Psíquico e Vantagem em todos os TR contra seus poderes."
    }),
    trv({
      id: "trv_instrumento_musical_magico",
      name: "Instrumento Musical Mágico de Virtuose",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements", "arcana"],
      attunement: true,
      valuePo: 400,
      weightKg: 1.5,
      unidentifiedName: "Instrumento Musical de Acabamento Impecável e Som Cristalino",
      surfaceDesc: "Alaúde, violino, flauta, lira, harpa, cítara ou tambor cuja acústica sobrenatural cativa qualquer plateia.",
      effect: "Enquanto tocar este instrumento, você recebe +2 (ou Vantagem se já for proficiente) em todos os testes de Carisma (Atuação) e dobra os ganhos obtidos ao se apresentar em tavernas ou cortes. Para Bardos, serve como Foco de Conjuração concedendo +1 nas jogadas de ataque mágico."
    }),
    trv({
      id: "trv_instrumentos_keepers",
      name: "Instrumentos Cirúrgicos dos Keepers",
      rarity: "Muito Raro",
      itemType: "Arma",
      themes: ["armaments", "arcana"],
      attunement: true,
      cursed: true,
      valuePo: 24000,
      weightKg: 2,
      magicBonus: 2,
      unidentifiedName: "Estojo Metálico com Quatro Lâminas Biomecânicas Dentadas",
      surfaceDesc: "Ferramentas horripilantes usadas pelos Keepers e Cenobitas para dissecação e enxertos metálicos em carne viva.",
      effect: "Funcionam em combate como Adagas/Lâminas Curtas mágicas +2 (1d6 + 2 Cortante/Perfurante, Acuidade) cujo dano suprime qualquer Regeneração do alvo por 1 minuto inteiro. CIRURGIA BIOMECÂNICA: fora de combate (4–5 horas em alvo imobilizado ou voluntário), concede Vantagem em Medicina/Intimidação para interrogatórios ou permite enxertar próteses biomecânicas (garras metálicas 1d8, lentes oculares ou placas subcutâneas) garantindo sobrevivência do paciente."
    }),
    trv({
      id: "trv_izdubar",
      name: "Izdubar (Espada Babilônica Sedenta)",
      rarity: "Artefato",
      itemType: "Arma",
      themes: ["armaments"],
      attunement: true,
      cursed: true,
      valuePo: 0,
      weightKg: 2,
      magicBonus: 3,
      unidentifiedName: "Espada Antiga Babilônica com Sulco Central Carmesim",
      surfaceDesc: "Relíquia lendária do herói babilônico Izdubar cuja lâmina brilha mais forte quando saciada de sangue fresco.",
      effect: "ARTEFATO. Espada Longa +3 (+4 contra Monstruosidades e Gigantes). SEDE DE SANGUE: sempre que causar dano a uma criatura viva com sangue, você recupera Pontos de Vida iguais à metade do dano causado (máx. 20 PV/rodada). FOME SEMANAL: a espada precisa beber sangue em combate ao menos 1× a cada 7 dias — para cada semana 'seca', seu bônus mágico cai −1 (até mínimo +1) e ela deixa de curar até ser alimentada novamente (recuperando +1 por dia após beber sangue)."
    })
  ];

  const reg = global.LIVRO_ALMA_REGISTRO_ITENS_MAGICOS || global.LIVRO_ALMA_ITENS_MAGICOS;
  if (reg && typeof reg.registerMagicItems === "function") {
    reg.registerMagicItems(TREVAS_LOTE_08, {
      packId: "trevas_lote_08",
      label: "Trevas/Arkanum — Lote 08 (Forca da Justiça a Izdubar • 34 itens)",
      source: "Trevas/Arkanum",
      priority: 3
    });
  }

  global.LIVRO_ALMA_TREVAS_LOTE_08 = TREVAS_LOTE_08;
})(window);
