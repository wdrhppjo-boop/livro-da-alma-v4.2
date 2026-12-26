/* ============================================================================
   LIVRO DA ALMA v7.0 — LOTE 8, ENTREGA 8.3: ITENS MÁGICOS TREVAS / ARKANUM
   Lote 03 (Baralho de Pôquer até Broche da Sabedoria — 52 Itens)
   Arquivo: data/itens-magicos/trevas-lote-03.js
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
      packId: "trevas_lote_03",
      priceFixed: true,
      attunement: false,
      cursed: false,
      isConsumable: false,
      weightKg: 0.4
    }, cfg);
  }

  const TREVAS_LOTE_03 = [
    /* ===================== BARALHO, BARCOS & BARRIS ===================== */
    trv({
      id: "trv_baralho_poker",
      name: "Baralho de Pôquer da Fortuna",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      attunement: true,
      valuePo: 400,
      weightKg: 0.15,
      unidentifiedName: "Baralho Comum de Cartas Finas e Gastas",
      surfaceDesc: "Maço de cartas indistinguível de um baralho comum que parece deslizar exatamente para os dedos de seu dono.",
      effect: "Proibido sob pena de forca em cidades fronteiriças. Após 7 dias de posse contínua, você recebe proficiência e Vantagem em todos os testes de Jogos de Cartas enquanto jogar com este baralho. 1×/amanhecer (sem exigir ação visível), pode comandar o baralho a entregar-lhe uma mão sutilmente superior à dos oponentes — dando-lhes cartas boas o suficiente para apostarem alto."
    }),
    trv({
      id: "trv_barco_caronte",
      name: "Barco de Caronte",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "relics"],
      attunement: true,
      valuePo: 0,
      weightKg: 280,
      unidentifiedName: "Barcaça Negra de Madeira Carbonizada com Remo de Osso",
      surfaceDesc: "Embarcação estreita e silenciosa cujas tábuas exalam névoa fria e deslizam sobre qualquer líquido sem produzir ondas.",
      effect: "ARTEFATO (construído pelo próprio barqueiro infernal). Acomoda até 12 passageiros e navega à velocidade de 18 m/rodada (sem precisar de vento) por qualquer rio ou mar dos Planos Inferiores — incluindo o Estige e o Flegetonte — protegendo tripulantes contra águas amaldiçoadas e vapores tóxicos. 1×/semana (ritual de 10 min): abre travessia segura pelas correntes planares entre diferentes círculos infernais ou fronteiras de Spiritum."
    }),
    trv({
      id: "trv_barco_deserto",
      name: "Barco do Deserto",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      valuePo: 3500,
      weightKg: 90,
      unidentifiedName: "Jangada Leve de Cedro com Velas Âmbar",
      surfaceDesc: "Embarcação rasa e polida usada por mercadores beduínos que range suavemente quando apoiada sobre areia seca.",
      effect: "Desliza magicamente sobre dunas e areia fina como se fossem águas calmas (comporta 4 a 6 pessoas e até 400 kg de carga; deslocamento de viagem 12 km/h ou 15 m/rodada sob vento). O barco ignora terreno difícil de areia, não afunda em areia movediça e não deixa rastros prolongados sob o vento do deserto."
    }),
    trv({
      id: "trv_barco_viking",
      name: "Barco Viking de Odin",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["implements", "relics"],
      valuePo: 30000,
      weightKg: 1200,
      unidentifiedName: "Dracar Nórdico com Proa de Dragão Entalhada",
      surfaceDesc: "Embarcação de carvalho escuro abençoada com runas rúnicas ao longo da quilha que repele a espuma do mar.",
      effect: "Abençoado por Odin e passado por gerações de navegadores. A embarcação tem Resistência a todos os danos, mantém velocidade plena de navegação (até 18 km/h) mesmo contra o vento e é completamente imune a naufrágios, tempestades severas, furacões e maremotos. A tripulação a bordo tem Vantagem em testes de Navegação e testes para resistir a ser derrubada ou jogada ao mar."
    }),
    trv({
      id: "trv_barril_macacos",
      name: "Barril de Macacos Alados",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      attunement: true,
      valuePo: 22000,
      weightKg: 18,
      unidentifiedName: "Barril de Carvalho Selado com Runas e Arranhões Internos",
      surfaceDesc: "Pequeno barril trancado por um selo mágico de onde se ouvem guinchos abafados e batidas de asas quando chacoalhado.",
      effect: "Oriundo das terras feéricas de Oz. Ação (1× a cada 28 dias): o dono rompe o selo e liberta 2d4 + 6 Macacos Alados (Voo 15 m, CA 13, 14 PV cada, ataque +5 para 1d4+2 Perfurante/Cortante) vestindo gibões bizarros que atacam inimigos e obedecem ao dono até o pôr do sol, quando retornam e trancam o barril por dentro. PERIGO: abrir o barril antes dos 28 dias deixa os macacos enfurecidos, atacando inclusive o dono; se todos morrerem, o barril perde a magia."
    }),
    trv({
      id: "trv_barril_preservacao",
      name: "Barril de Preservação",
      rarity: "Comum",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      valuePo: 100,
      weightKg: 12,
      unidentifiedName: "Barril de Madeira Clara com Aros de Bronze",
      surfaceDesc: "Encomendado originalmente por mercadores fenícios; seu interior permanece sempre fresco e livre de odores.",
      effect: "Qualquer alimento, bebida, erva, ramo de herbalismo ou ingrediente perecível guardado dentro deste barril fechado (capacidade de 60 litros / 50 kg) fica em estase de frescor indefinidamente — jamais apodrece, azeda, murcha ou perde propriedades. Ao ser retirado do barril, volta a envelhecer normalmente."
    }),
    trv({
      id: "trv_barril_grog",
      name: "Barril Eterno de Grog",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      valuePo: 300,
      weightKg: 10,
      unidentifiedName: "Barril Naval de Carvalho com Torneira de Latão",
      surfaceDesc: "Barril surrado usado nas grandes navegações que sempre parece parcialmente cheio de uma papa espessa.",
      effect: "Ao abrir a tampa a cada amanhecer, o barril produz automaticamente grog nutritivo (um mingau denso de sabor duvidoso) suficiente para alimentar e hidratar completamente até 6 criaturas Médias por 24 horas (substituindo 6 rações de viagem por dia). O grog excedente perde o efeito nutritivo ao próximo amanhecer."
    }),

    /* ===================== BASTÕES MÁGICOS ===================== */
    trv({
      id: "trv_bastao_cegos",
      name: "Bastão de Cegos",
      rarity: "Raro",
      itemType: "Bastão",
      themes: ["implements", "armaments"],
      attunement: true,
      valuePo: 3200,
      weightKg: 1.5,
      magicBonus: 1,
      unidentifiedName: "Bastão de Madeira Polida com Ponteira Metálica Vibrante",
      surfaceDesc: "Bastão simples de apoio que emite pulsações táteis rítmicas na palma da mão conforme o usuário caminha.",
      effect: "Funciona como Bordão mágico +1. Enquanto o empunhar (se o portador for cego ou fechar voluntariamente os olhos concentrando-se), o bastão projeta um radar tátil concedendo Percepção às Cegas de 9 metros: você percebe perfeitamente obstáculos, inimigos e até criaturas ou objetos Invisíveis na área (sem distinguir se são visíveis ou invisíveis) e ignora qualquer penalidade por Cegueira ou Escuridão dentro desse alcance."
    }),
    trv({
      id: "trv_bastao_dagon",
      name: "Bastão de Dagon (Mestre da Grande Obra)",
      rarity: "Muito Raro",
      itemType: "Bastão",
      themes: ["arcana", "relics"],
      attunement: "Requer Sintonização por Conjurador",
      valuePo: 24000,
      weightKg: 2,
      unidentifiedName: "Bastão de Prata Enegrecida com Escamas e Runas Aquáticas",
      surfaceDesc: "Um dos lendários sete bastões roubados no Conclave de 1329, sempre úmido ao toque e frio diante de chamas.",
      effect: "Funciona como Foco Arcano +1 com 6 cargas (recupera 1d6 ao amanhecer): (1) Barreira de Vapor (Reação, 1 carga): reduz dano sofrido em 2d6 (ou 3d6 contra Fogo) e concede Resistência a Fogo até o início do próximo turno; (2) Olhar Aquos (Ação, 1 carga): conjura Ver o Invisível por 10 minutos; (3) Quebrar Máscara de Aura (Ação, 2 cargas): perfura ilusões e camuflagens mágicas de auras (como Aura Mágica de Nystul ou Dissipar Magia 3º círculo contra ilusões/disfarces)."
    }),
    trv({
      id: "trv_bastao_desencantamento",
      name: "Bastão de Desencantamento",
      rarity: "Raro",
      itemType: "Bastão",
      themes: ["arcana"],
      attunement: true,
      valuePo: 3800,
      weightKg: 2,
      unidentifiedName: "Bastão Maciço de Ferro com Sulcos Rúnicos",
      surfaceDesc: "Haste de ferro frio projetada para interromper o fluxo de energia arcana ao menor contato físico.",
      effect: "3 cargas (recupera 1d3 ao amanhecer): Ação, gastando 1 carga, você toca um item mágico (não Artefato) ou faz um ataque corpo a corpo contra o item empunhado por um oponente (o portador faz TR de Sabedoria CD 15 se estiver sintonizado). Em caso de falha, todas as propriedades mágicas daquele objeto são suprimidas por 1 minuto, tornando-o mundano durante o efeito."
    }),
    trv({
      id: "trv_bastao_absorcao",
      name: "Bastão de Absorção de Gemas",
      rarity: "Muito Raro",
      itemType: "Bastão",
      themes: ["arcana"],
      attunement: true,
      valuePo: 24000,
      weightKg: 2,
      unidentifiedName: "Bastão de Ferro Cravejado com Quatro Safiras",
      surfaceDesc: "Bastão ornamentado com gemas azuladas cintilantes que escurecem em negro opaco ao sugar poder mágico.",
      effect: "Contém 4 gemas azuis intactas (não recarregáveis). Com uma Ação (toque em objeto/magia ativa) ou Reação (ao ser alvo de uma magia de até 6º círculo), você consome 1 gema azul — que fica permanentemente negra — para anular automaticamente a magia (como Contramágica / Dissipar Magia sem teste) ou suprimir um item mágico não-artefato por 10 minutos. Quando todas as gemas enegrecerem, o bastão torna-se mundano."
    }),
    trv({
      id: "trv_bastao_tentaculos",
      name: "Bastão de Tentáculos de Luvithy",
      rarity: "Muito Raro",
      itemType: "Bastão",
      themes: ["arcana"],
      attunement: true,
      valuePo: 26000,
      weightKg: 2.5,
      unidentifiedName: "Bastão de Ferro Gravado com Tentáculos e Espinhos",
      surfaceDesc: "Haste pesada inspirada na iconografia infernal de Luvithy que parece levemente úmida nas extremidades.",
      effect: "Ação (1×/amanhecer): crave o bastão em solo natural ou piso térreo (em contato com a terra) para invocar um emaranhado de Tentáculos Negros de Luvithy em um quadrado de 6 m centrado no bastão por 1 minuto (sem Concentração; não distingue aliados de inimigos!). Funciona como a magia Tentáculos Negros de Evard (CD 16, 3d6 Concussão + Perfurante e Impedido), mas cada tentáculo pode ser atacado diretamente (CA 14, 20 PV)."
    }),
    trv({
      id: "trv_bastao_necromantico",
      name: "Bastão do Necromântico",
      rarity: "Raro",
      itemType: "Bastão",
      themes: ["arcana"],
      attunement: "Requer Sintonização por Conjurador",
      valuePo: 3000,
      weightKg: 1.5,
      unidentifiedName: "Bastão de Osso Escurecido com Anéis de Prata",
      surfaceDesc: "Haste fúnebre leve e fria que ressoa suavemente durante cânticos de necromancia.",
      effect: "Funciona como Foco Arcano. Reduz pela metade o tempo de conjuração de quaisquer magias ou rituais de Necromancia que criem ou animem mortos-vivos (como Animar Mortos ou Criar Mortos-Vivos). Além disso, mortos-vivos animados enquanto você empunha este bastão recebem +5 PV Máximos e +1 nas jogadas de dano."
    }),
    trv({
      id: "trv_bastao_rituais",
      name: "Bastão dos Rituais",
      rarity: "Incomum",
      itemType: "Bastão",
      themes: ["arcana"],
      attunement: true,
      valuePo: 400,
      weightKg: 1.5,
      unidentifiedName: "Bastão de Madeira de Lei com Símbolos Esotéricos",
      surfaceDesc: "Bastão sóbrio coberto por tabelas de correspondência arcana que aquecem diante de encantamentos.",
      effect: "Enquanto empunha este bastão, você adquire sensibilidade aguda para estruturas mágicas: recebe +3 (e Vantagem) em testes de Inteligência (Arcanismo) e Investigação para analisar rituais, detectar a escola de uma magia ou decifrar propriedades de objetos encantados, além de poder conjurar Identificação como Ritual 1×/amanhecer sem gastar componente material caro."
    }),
    trv({
      id: "trv_bastao_portatil",
      name: "Bastão Portátil",
      rarity: "Incomum",
      itemType: "Bastão",
      themes: ["implements", "armaments"],
      valuePo: 350,
      weightKg: 1,
      unidentifiedName: "Cilindro de Madeira Maciça de 10 Centímetros",
      surfaceDesc: "Pequeno bastonete liso aparentemente inofensivo, indestrutível a riscos ou quebras.",
      effect: "Inquebrável por meios mundanos. Ação Bônus: ao dizer o comando, estende-se ou retrai-se instantaneamente entre 10 cm e 3 metros de comprimento (força de extensão equivalente a FOR 24 — capaz de erguer você até muros/janelas ou travar portas). GOLPE SURPRESA: contra um alvo que desconheça o truque, 1× por criatura você pode disparar a extensão à queima-roupa (até 3 m) com Vantagem no ataque (ou acerto automático se fora de combate) causando 1d8 + DES de Concussão."
    }),
    trv({
      id: "trv_bastao_rakshasa",
      name: "Bastão Rakshasa (Salvo-Conduto de Lanka)",
      rarity: "Lendário",
      itemType: "Bastão",
      themes: ["arcana", "relics"],
      attunement: true,
      valuePo: 115000,
      weightKg: 2,
      unidentifiedName: "Bastão Dourado com Cabeça de Tigre e Olhos de Rubi",
      surfaceDesc: "Criado por Raktabira e cobiçado por caçadores da AGNI e Templários; exala perfume de sândalo e sangue antigo.",
      effect: "Salvo-conduto lendário: enquanto empunhar este bastão, você e até 5 acompanhantes podem entrar em domínios de Rakshasas e cortes vampíricas sem serem atacados sem provocação. 1×/anoitecer (Ação): você emite um comando imperial a até 3 Rakshasas ou Vampiros visíveis a até 18 m — cada alvo faz TR de Sabedoria CD 18 (ignorando a Imunidade Mágica Limitada de Rakshasas!) ou fica Enfeitiçado e obrigado a cumprir suas ordens por até 1 hora (exceto ordens suicidas)."
    }),

    /* ===================== BATINAS, BAÚ, BESTA & BIGORNA ===================== */
    trv({
      id: "trv_batina_multidoes",
      name: "Batina de Influenciar Multidões",
      rarity: "Raro",
      itemType: "Vestimenta",
      themes: ["relics", "implements"],
      attunement: true,
      valuePo: 2800,
      weightKg: 2,
      unidentifiedName: "Batina Clerical de Tecido Impecável com Estola Bordada",
      surfaceDesc: "Veste religiosa austera cuja trama faz a voz de quem a usa projetar-se com clareza hipnótica.",
      effect: "1× a cada 7 dias (durante um discurso ou sermão de 10 minutos): todas as criaturas da mesma fé ou comunidade que o ouçam em um raio de 18 metros devem passar em um TR de Sabedoria CD 16 ou ficam profundamente convencidas da sua mensagem (como Sugestão em Massa), seguindo conselhos honestos e alinhados aos princípios morais daquela fé por até 24 horas. Se o pregador contradisser os preceitos da fé durante o sermão, o encanto se rompe."
    }),
    trv({
      id: "trv_batina_protecao_casta",
      name: "Batina de Proteção contra Casta",
      rarity: "Raro",
      itemType: "Vestimenta",
      themes: ["relics"],
      attunement: true,
      valuePo: 3500,
      weightKg: 2,
      unidentifiedName: "Batina Sagrada com Selos Exorcistas Costurados na Barra",
      surfaceDesc: "Veste de exorcistas especialistas forrada com selos protetores voltados contra uma linhagem infernal específica.",
      effect: "Sintonizada a 1 categoria específica de entidade (escolha do Mestre: Demônios, Diabos, Mortos-Vivos Incorpóreos/Espectros ou Súcubos/Íncubos). Enquanto vestir esta batina, criaturas da categoria escolhida têm Desvantagem nas jogadas de ataque contra você, você tem Imunidade a ser Possuído, Enfeitiçado ou Amedrontado por elas e Resistência a todo dano causado por seus poderes sobrenaturais (não protege contra outras castas!)."
    }),
    trv({
      id: "trv_batina_exorcista",
      name: "Batina do Exorcista",
      rarity: "Raro",
      itemType: "Vestimenta",
      themes: ["relics"],
      attunement: "Requer Sintonização por Clérigo ou Paladino",
      valuePo: 3600,
      weightKg: 2,
      unidentifiedName: "Batina Negra com Cruz Prateada no Peito",
      surfaceDesc: "Criada por padres arcanistas da Idade Média, pulsa com energia devocional acumulada para ritos de banimento.",
      effect: "Armazena 4 Pontos de Fé (recupera 1d4 ao amanhecer). Você pode gastar Pontos de Fé como Ação Bônus ou parte de uma conjuração: (1 ponto) ganha +1 uso adicional de Canalizar Divindade; (2 pontos) recupera 1 Espaço de Magia gasto de até 2º círculo ou conjura Proteção contra o Bem e Mal; (3 pontos) conjura Banimento (CD 16) contra um Corruptor ou Morto-Vivo sem gastar espaço de magia."
    }),
    trv({
      id: "trv_bau_espiritos",
      name: "Baú dos Espíritos",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "relics"],
      valuePo: 3400,
      weightKg: 25,
      unidentifiedName: "Baú de Madeira Nobre com Selos de Prata no Interior",
      surfaceDesc: "Baú grande e ricamente entalhado, grande o bastante para um adulto, cujo interior exala ar gélido.",
      effect: "Ação: quando aberto vazio pronunciando o comando, o morto-vivo incorpóreo ou espírito mais próximo em um raio de 15 metros (Fantasma, Espectro, Aparição, Banshee) deve passar em um TR de Carisma CD 16 ou é sugado e aprisionado dentro do baú assim que a tampa se fecha. Armazena apenas 1 espírito por vez; enquanto fechado, o espírito não pode escapar mas pode conversar com quem estiver do lado de fora."
    }),
    trv({
      id: "trv_besta_velocidade",
      name: "Besta de Velocidade",
      rarity: "Incomum",
      itemType: "Arma",
      themes: ["armaments"],
      attunement: true,
      valuePo: 400,
      weightKg: 3,
      magicBonus: 1,
      unidentifiedName: "Besta Reforçada Acompanhada de Aljava Rúnica",
      surfaceDesc: "Besta de madeira escura vinculada a uma aljava gravada que parece puxar os virotes diretamente para a calha.",
      effect: "Besta Leve ou Pesada mágica +1. Enquanto você portar sua aljava especial abastecida com virotes, cada disparo teleporta e engatilha automaticamente o próximo virote na calha — ignorando completamente a propriedade Recarga (permitindo realizar todos os seus Ataques Extras normalmente e dispensando uma mão livre para recarregar)."
    }),
    trv({
      id: "trv_bigorna_anoes",
      name: "Bigorna dos Anões (Forja de Mxyzplk)",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["armaments", "implements"],
      valuePo: 4000,
      weightKg: 110,
      unidentifiedName: "Bigorna Maciça de Aço Escuro com Runas Anãs",
      surfaceDesc: "Bigorna de guerra desenvolvida pelo lendário ferreiro Mxyzplk que faz o martelo ricochetear com precisão rítmica.",
      effect: "Item de oficina/base. Qualquer ferreiro proficiente em Ferramentas de Ferreiro (ou um Anão) usando esta bigorna forja uma arma mundana completa (espada, machado, martelo) ou 20 pontas de flecha em apenas 1 dia de trabalho (metade do custo em ouro e +2 no teste de forja). RESTRIÇÃO: armas forjadas nesta bigorna têm estrutura metálica selada e jamais podem receber encantamentos mágicos."
    }),

    /* ===================== BOLA DE BOLICHE & BOLAS DE CRISTAL ===================== */
    trv({
      id: "trv_bola_boliche_magica",
      name: "Bola de Boliche Mágica",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["armaments", "implements"],
      valuePo: 400,
      weightKg: 7,
      unidentifiedName: "Esfera Negra Polida com Três Furos para os Dedos",
      surfaceDesc: "Bola pesada de ônix de 20 cm de diâmetro que rola em linha perfeitamente reta ao menor empurrão.",
      effect: "Ação: você rola a esfera por uma superfície plana em uma linha reta de até 18 metros (30 m em corredores lisos). Até 10 criaturas na trajetória devem passar em um TR de Destreza CD 14 ou sofrem 2d6 de dano de Concussão e caem Caídas (sem dano em sucesso). Ao atingir o limite ou colidir com uma parede sólida, a bola desaparece em fumaça e rematerializa-se aos seus pés no final do seu próximo turno."
    }),
    trv({
      id: "trv_bola_cristal",
      name: "Bola de Cristal (Vidência Clássica)",
      rarity: "Muito Raro",
      itemType: "Foco",
      themes: ["arcana"],
      attunement: true,
      valuePo: 28000,
      weightKg: 3,
      unidentifiedName: "Esfera de Cristal Translúcido de 15 cm sobre Base de Madeira",
      surfaceDesc: "Bola de cristal puríssimo onde a fumaça de velas ou incenso parece desenhar rostos e lugares distantes.",
      effect: "Permite conjurar Vidência (CD 17) à vontade, 1×/amanhecer sem gastar espaços de magia (exige 10 min de foco com vela ou incenso). Se o alvo passar no TR, fica imune a esta bola por 7 dias. Variantes Lendárias (60.000+ po) acrescentam 1 poder extra: Comunicação Telepática com o alvo observado, visualização em outro Plano de Existência ou conjuração de 1 magia de até 3º círculo através da visão."
    }),
    trv({
      id: "trv_bola_cristal_perguntas",
      name: "Bola de Cristal de Perguntas",
      rarity: "Raro",
      itemType: "Foco",
      themes: ["arcana", "relics"],
      attunement: true,
      valuePo: 3600,
      weightKg: 2.5,
      unidentifiedName: "Esfera de Cristal Fume com Brilho Interno Suave",
      surfaceDesc: "Bola de cristal menor que pulsa em luz branca, âmbar ou rubra conforme o portador concentra pensamentos.",
      effect: "2 cargas (recupera todas ao amanhecer): Ação (1 minuto de concentração), gastando 1 carga, você formula mentalmente uma pergunta objetiva ao cosmos (como a magia Comunhão). A bola responde de forma verdadeira através de cores ou névoa interna com 'Sim', 'Não' ou 'Irrelevante / Incerto' (com base no conhecimento do plano atual)."
    }),
    trv({
      id: "trv_bola_cristal_previsao",
      name: "Bola de Cristal de Previsão",
      rarity: "Raro",
      itemType: "Foco",
      themes: ["arcana", "relics"],
      attunement: true,
      valuePo: 3800,
      weightKg: 2.5,
      unidentifiedName: "Esfera de Cristal Nebuloso de Presságios",
      surfaceDesc: "Fios de fumaça prateada giram perpetuamente dentro desta esfera formando cenas oníricas fragmentadas.",
      effect: "1×/amanhecer (ritual de 10 minutos): você contempla a fumaça distorcida e conjura Augúrio ou Adivinhação sem gastar espaços nem componentes, obtendo um presságio simbólico sobre o desfecho mais provável de um plano do grupo nos próximos 7 dias. Além disso, 1×/amanhecer, pode trocar uma rolagem de Iniciativa sua pelo valor 15 antes de agir graças ao vislumbre imediato do futuro."
    }),
    trv({
      id: "trv_bola_cristal_conselheira",
      name: "Bola de Cristal Conselheira",
      rarity: "Lendário",
      itemType: "Foco",
      themes: ["arcana"],
      attunement: true,
      valuePo: 110000,
      weightKg: 3,
      unidentifiedName: "Esfera de Cristal Antiga sobre Pedestal de Dragão",
      surfaceDesc: "Cristal indestrutível habitado por uma silhueta luminosa calma que observa quem se aproxima com curiosidade.",
      effect: "Item Senciente (contém a essência preservada de um sábio milenar — INT 20, SAB 18, CAR 16; possui memória de gerações de antigos donos). Exige que o novo portador prove dignidade através de uma pequena missão antes de cooperar plenamente. Quando aliada, concede Vantagem em todos os testes de História, Arcanismo e Religião, conjura Lendas e Histórias 1×/semana e defende-se de ladrões indesejados com descargas de 4d6 Elétrico (CD 17) ou teleporte curto (18 m)."
    }),

    /* ===================== BOLSAS & BOTAS ===================== */
    trv({
      id: "trv_bolsa_ossos",
      name: "Bolsa de Ossos Oraculares",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["relics", "arcana"],
      valuePo: 350,
      weightKg: 0.3,
      unidentifiedName: "Bolsinha de Couro Cheia de Ossinhos Pintados",
      surfaceDesc: "Contém pequenos fragmentos de ossos tingidos de branco, preto e vermelho-sangue que tilintam com som seco.",
      effect: "Ação (1×/amanhecer): mentalize uma pergunta direta sobre um perigo imediato ou decisão nos próximos 30 minutos e saque um osso sem olhar. Como a magia Augúrio, a cor sorteada revela a resposta do destino: Branco ('Sim / Bom presságio'), Preto ('Não / Mau presságio') ou Vermelho ('Irrelevante / Resultado misto')."
    }),
    trv({
      id: "trv_bolsa_protecao",
      name: "Bolsa de Proteção Absoluta",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      valuePo: 350,
      weightKg: 0.5,
      unidentifiedName: "Bolsa de Couro Reforçado com Fecho Rúnico",
      surfaceDesc: "Alforje compacto (capacidade 10 kg) cujo tecido permanece intacto mesmo próximo a brasas ou respingos corrosivos.",
      effect: "Qualquer objeto armazenado dentro desta bolsa fechada (como pergaminhos, poções de vidro, livros de magia ou relíquias frágeis) torna-se completamente imune a danos físicos, fogo, eletricidade, gelo, água, ácidos e explosões em área enquanto a bolsa permanecer intacta (a bolsa em si possui Resistência a todos os tipos de dano)."
    }),
    trv({
      id: "trv_bolsa_truques",
      name: "Bolsa de Truques de Thunderstander",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      valuePo: 400,
      weightKg: 0.25,
      unidentifiedName: "Pequena Algibeira de Couro Adornada com Penas",
      surfaceDesc: "Bolsa xamânica simples que parece sempre conter exatamente o pequeno objeto cotidiano que você procura.",
      effect: "Ação Utilizar: enfie a mão na bolsa para sacar qualquer objeto mundano, não-mágico e inofensivo de até 2 kg e valor até 5 po (corda, giz, vela, sino, chave comum, gancho, papel, ferramenta simples, bolinhas de gude). O objeto dura 1 hora (desaparecendo ao fim) e apenas 1 objeto invocado pode existir por vez; não conjura armas, dinheiro, joias nem venenos."
    }),
    trv({
      id: "trv_bolsa_moedas",
      name: "Bolsa de Moedas de São Francisco",
      rarity: "Comum",
      itemType: "Item Maravilhoso",
      themes: ["implements", "relics"],
      valuePo: 100,
      weightKg: 0.15,
      unidentifiedName: "Bolsa Surrada de Couro com Cordão de Cânhamo",
      surfaceDesc: "Algibeira humilde que sempre pesa alguns gramas ao amanhecer, tinindo com moedas recém-cunhadas da região.",
      effect: "Abençoada pelos deuses da piedade. A cada amanhecer, a bolsa contém automaticamente o equivalente a 2 po em moedas correntes locais (suficiente para 3 refeições e 1 noite em estalagem modesta). Quaisquer moedas geradas pela bolsa que não forem gastas até a meia-noite desaparecem em pó fino."
    }),
    trv({
      id: "trv_bolsa_dinheiro_exato",
      name: "Bolsa do Dinheiro Exato",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["implements", "relics"],
      attunement: true,
      cursed: true,
      valuePo: 3000,
      weightKg: 0.15,
      unidentifiedName: "Algibeira Simples de Couro Gasto com Costura Dourada",
      surfaceDesc: "Versão mais rara da Bolsa de São Francisco que parece aquecer levemente diante de uma necessidade genuína.",
      effect: "1×/amanhecer (Ação): ao enfiar a mão sem olhar para pagar uma necessidade legítima e modesta (passagem, abrigo, curativos, alimento, pedágio de até 50 po), a bolsa produz o valor exato em moedas locais. PROVA DA PIEDADE: se o usuário abusar da bolsa por ganância, luxo ou fraude, a bolsa perde todos os poderes permanentemente e o portador sofre uma maldição de infortúnio (Desvantagem em testes de Carisma e Sorte até fazer penitência)."
    }),
    trv({
      id: "trv_botas_aterrissagem",
      name: "Botas de Aterrissagem (Botas do Gato)",
      rarity: "Incomum",
      itemType: "Vestimenta",
      themes: ["implements"],
      valuePo: 400,
      weightKg: 0.8,
      unidentifiedName: "Botas Surradas de Couro Flexível com Sola Macia",
      surfaceDesc: "Botas gastas cujo solado absorve impactos silenciosamente, fazendo o portador sempre cair equilibrado.",
      effect: "Enquanto vestir estas botas, você reduz qualquer dano de queda a zero (independente da altura) e aterrissa sempre de pé (nunca fica Caído por queda). Além disso, concede Vantagem em testes de Destreza (Acrobacia) relacionados a saltos e pousos difíceis."
    }),
    trv({
      id: "trv_botas_equilibrio",
      name: "Botas de Equilíbrio (Botas do Circo)",
      rarity: "Incomum",
      itemType: "Vestimenta",
      themes: ["implements"],
      attunement: true,
      valuePo: 400,
      weightKg: 0.7,
      unidentifiedName: "Botas Leves de Cano Curto com Fivelas de Prata",
      surfaceDesc: "Calçado maleável que adere perfeitamente a cordas, gelo, telhados molhados e pisos engordurados.",
      effect: "Você jamais escorrega nem cai Caído devido a superfícies escorregadias (gelo, óleo, limo ou magia Área Escorregadia), move-se em deslocamento normal sobre vigas ou cordas bambas e recebe +2 em testes de Destreza (Acrobacia) e em TR de Destreza contra ser derrubado. Variante Rara do Circo (2.400 po): concede também +2 em Destreza (máx. 20) e Especialização em Acrobacia."
    }),
    trv({
      id: "trv_botas_sem_pegadas",
      name: "Botas sem Pegadas",
      rarity: "Incomum",
      itemType: "Vestimenta",
      themes: ["implements"],
      valuePo: 350,
      weightKg: 0.8,
      unidentifiedName: "Botas Comuns de Couro Escuro com Pequeno Broche",
      surfaceDesc: "Botas discretas procuradas por fugitivos e batedores cuja sola nunca acumula lama, neve ou areia.",
      effect: "Enquanto vestir estas botas (ativável à vontade com o broche preso ao cano), você não deixa absolutamente nenhuma pegada ou rastro físico em terra, lama, areia, neve, poeira ou vegetação — tornando impossível rastreá-lo por meios não-mágicos e concedendo Vantagem em Furtividade contra batedores."
    }),
    trv({
      id: "trv_botas_pegadas_animais",
      name: "Botas com Pegadas de Animais",
      rarity: "Comum",
      itemType: "Vestimenta",
      themes: ["implements"],
      valuePo: 100,
      weightKg: 0.8,
      unidentifiedName: "Botas de Viagem com Entalhe Animal na Sola",
      surfaceDesc: "Botas resistentes de couro rústico gravadas discretamente no salto com a silhueta de uma besta selvagem.",
      effect: "Ação Bônus: ativa ou desativa o encanto. Enquanto ativas, seus passos imprimem no solo pegadas perfeitas de um animal específico gravado nas botas (Lobo, Urso, Cavalo, Alce, Cão, Leão, Crocodilo ou Camelo), enganando rastreadores (Sabedoria — Sobrevivência CD 18 para notar a cadência humana disfarçada)."
    }),
    trv({
      id: "trv_botas_sete_leguas",
      name: "Botas de Sete Léguas",
      rarity: "Muito Raro",
      itemType: "Vestimenta",
      themes: ["implements", "arcana"],
      attunement: true,
      valuePo: 24000,
      weightKg: 1,
      unidentifiedName: "Botas Altas de Couro Azul-Noite com Estrelas no Salto",
      surfaceDesc: "Obra lendária de Nova Arcádia que parece encurtar o horizonte quando o usuário corre em estradas abertas.",
      effect: "Fora de combate (1×/amanhecer, em área aberta): você toma impulso e executa um único salto colossal capaz de cobrir até 42 quilômetros (sete léguas!) em linha reta sobre vales, rios e florestas em menos de 1 minuto, pousando suavemente sem sofrer dano de queda (exige conhecer ou enxergar a direção do destino). Em combate, aumenta seu deslocamento em +3 m."
    }),
    trv({
      id: "trv_botas_windwalk",
      name: "Botas de Windwalk",
      rarity: "Muito Raro",
      itemType: "Vestimenta",
      themes: ["arcana", "implements"],
      attunement: true,
      valuePo: 26000,
      weightKg: 0.9,
      unidentifiedName: "Botas de Couro Cinza-Celeste com Fivelas de Cristal",
      surfaceDesc: "Criadas originalmente por Elias Windwalk da Ordem da Tempestade; o tecido vibra sempre que o vento sopra.",
      effect: "Ação Bônus (até 1 hora/amanhecer): permite caminhar diretamente sobre correntes de ar até 100 metros de altitude (subindo ou descendo até 9 m/rodada). Você desloca-se na velocidade do vento local (mínimo 12 m/rodada; até 24 m/rodada em ventanias ou tempestades) e recebe imunidade a penalidades de voo causadas por ventos fortes e furacões."
    }),
    trv({
      id: "trv_botas_valentao",
      name: "Botas do Valentão",
      rarity: "Incomum",
      itemType: "Vestimenta",
      themes: ["armaments"],
      attunement: true,
      cursed: true,
      valuePo: 350,
      weightKg: 1.2,
      unidentifiedName: "Botas Pesadas com Biqueira de Ferro Arranhada",
      surfaceDesc: "Botas de briga gastas e firmes que parecem enraizar os pés do usuário no chão quando provocado.",
      effect: "Concede +2 nas jogadas de ataque e dano de Ataques Desarmados (como socos, cabeçadas e chutes) e +2 em testes para Agarrar ou Empurrar. MALDIÇÃO: uma vez iniciada qualquer briga ou combate, as botas se recusam a recuar — você não pode usar a ação Desengajar nem fugir do oponente (TR SAB CD 15 para recuar taticamente, mesmo em desvantagem mortal)."
    }),

    /* ===================== BRACELETES, BRASEIROS, BRINCOS & BROCHES ===================== */
    trv({
      id: "trv_braceletes_ancoragem",
      name: "Braceletes de Ancoragem Dimensional",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "armaments"],
      attunement: true,
      valuePo: 3800,
      weightKg: 0.6,
      unidentifiedName: "Par de Braceletes de Bronze Cobertos de Runas de Cadeado",
      surfaceDesc: "Braceletes pesados gravados com âncoras geométricas que emitem um leve zumbido estável ao redor dos pulsos.",
      effect: "Enquanto vestir ambos os braceletes (ativável ou desativável com Ação Bônus), nenhuma criatura ou objeto em um raio de 9 metros ao seu redor (incluindo você) pode entrar ou sair da área por meio de teleporte (Passo Nebuloso, Porta Dimensional, Teleporte) ou viagem planar/etérea. Ideal para caçadores de magos e demônios."
    }),
    trv({
      id: "trv_braceletes_defesa_diana",
      name: "Braceletes de Defesa de Diana",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["armaments", "relics"],
      attunement: true,
      valuePo: 3600,
      weightKg: 0.5,
      unidentifiedName: "Par de Braceletes Prateados de Combate",
      surfaceDesc: "Forjados segundo o modelo mitológico da deusa Diana, surpreendentemente duros contra lâminas e flechas.",
      effect: "Enquanto vestir ambos os braceletes (sem usar escudo), você ganha +1 na CA. APARAR DE DIANA (Reação): quando for atingido por um ataque com arma física ou projétil (não funciona contra raios, fogo, gás ou magias puras), você pode interpor os braceletes e reduzir o dano sofrido em 1d10 + seu modificador de Destreza (ou PB)."
    }),
    trv({
      id: "trv_braceletes_invulnerabilidade",
      name: "Braceletes de Invulnerabilidade de Nergal",
      rarity: "Lendário",
      itemType: "Item Maravilhoso",
      themes: ["armaments", "arcana"],
      attunement: true,
      valuePo: 130000,
      weightKg: 0.8,
      unidentifiedName: "Par de Braceletes Metálicos Cravejados de Dezenas de Gemas",
      surfaceDesc: "Forjados pelo demônio babilônico Nergal para seus guerreiros Sebitis, entrelaçados por fios de prata.",
      effect: "Enquanto sintonizado e vestindo ambos os braceletes, você recebe Imunidade a dano Cortante, Perfurante e Concussão provenientes de armas e projéteis NÃO-MÁGICOS, além de Resistência a dano físico de armas mágicas +1. Não protege contra magias, elementos (fogo, frio, ácido, elétrico) nem armas mágicas +2/+3."
    }),
    trv({
      id: "trv_braceletes_arqueiro",
      name: "Braceletes do Arqueiro Élfico",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["armaments"],
      attunement: true,
      valuePo: 400,
      weightKg: 0.4,
      unidentifiedName: "Par de Braçadeiras de Couro Verde Bordado",
      surfaceDesc: "Braçadeiras leves que despertam uma memória muscular serena assim que ajustadas aos antebraços.",
      effect: "Enquanto vestir ambos os braceletes, você adquire proficiência com Arcos Curtos e Arcos Longos (se já não possuir) e recebe +2 nas jogadas de ataque e +2 nas rolagens de dano à distância feitas com arcos."
    }),
    trv({
      id: "trv_braceletes_vampiro",
      name: "Braceletes do Vampiro (Tenebras)",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "armaments"],
      attunement: true,
      valuePo: 3600,
      weightKg: 0.5,
      unidentifiedName: "Par de Braceletes Negros com Pequenos Rubis",
      surfaceDesc: "Confeccionados pela Irmandade de Tenebras; os rubis brilham em carmesim intenso após drenar calor vital.",
      effect: "3 cargas (recupera 1d3 ao anoitecer): Ação, gastando 1 carga, faça um ataque corpo a corpo de toque mágico (usando seu bônus de ataque mágico ou PB + CAR/FOR) contra uma criatura viva a 1,5 m. Se acertar, o alvo sofre 3d6 de dano Necrótico e você recupera Pontos de Vida iguais à metade do dano causado."
    }),
    trv({
      id: "trv_braceletes_vampiro_astral",
      name: "Braceletes do Vampiro Astral (Kiang-Shi)",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      attunement: "Requer Sintonização por Conjurador",
      valuePo: 28000,
      weightKg: 0.5,
      unidentifiedName: "Par de Braceletes de Jade Negro e Rubis Orientais",
      surfaceDesc: "Conhecidos como Braceletes de Kiang-Shi; absorvem faíscas arcanas das mãos de outros conjuradores.",
      effect: "3 cargas (recupera 1d3 ao anoitecer): Ação, gastando 1 carga, realize um ataque mágico corpo a corpo contra uma criatura conjuradora a 1,5 m. Se acertar, o alvo sofre 2d6 de dano Psíquico e faz TR de Sabedoria CD 16; se falhar, perde 1 Espaço de Magia disponível (do menor círculo até o 3º) e você recupera imediatamente 1 Espaço de Magia gasto do mesmo círculo (ou ganha 2d6 PV Temporários se não tiver espaços gastos)."
    }),
    trv({
      id: "trv_braseiro_fogo_eterno",
      name: "Braseiro de Fogo Eterno",
      rarity: "Comum",
      itemType: "Item Maravilhoso",
      themes: ["implements", "arcana"],
      valuePo: 100,
      weightKg: 5,
      unidentifiedName: "Braseiro de Ferro Retorcido com Runas de Brasa",
      surfaceDesc: "Braseiro de tripé alto cujo calor permanece firme mesmo sob garoa fria ou vento forte.",
      effect: "Qualquer chama acesa dentro deste braseiro não pode ser apagada por água, chuva, vento, abafamento ou frio não-mágico, e consome combustível (lenha, carvão ou óleo) pela metade da velocidade normal. O fogo só cessa quando todo o combustível se esgota completamente."
    }),
    trv({
      id: "trv_braseiro_sono_tranquilo",
      name: "Braseiro do Sono Tranquilo",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["implements", "arcana"],
      valuePo: 2600,
      weightKg: 8,
      unidentifiedName: "Braseiro de Bronze com Aromas de Lavanda e Papoula",
      surfaceDesc: "Muito apreciado por caravanas mercantes; libera uma fumaça adocicada que envolve todo o acampamento.",
      effect: "Ação (1×/anoitecer): aceso no acampamento, após 1 minuto libera uma nuvem serena em 9 metros de raio por 8 horas. Todas as criaturas que permanecerem ou entrarem na área devem fazer TR de Sabedoria CD 15 (aliados voluntários podem falhar) ou caem em sono profundo restaurador por 8 horas (acordando se sofrerem dano ou se o braseiro for apagado). Invasores noturnos que entrem desprevenidos adormecem enquanto o grupo acorda primeiro e descansado!"
    }),
    trv({
      id: "trv_brincos_atlantida",
      name: "Brincos de Atlântida",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      attunement: "Requer Sintonização por Conjurador",
      valuePo: 3800,
      weightKg: 0.05,
      unidentifiedName: "Par de Brincos de Concha Dourada com Cristais Pendurados",
      surfaceDesc: "Cristais antigos onde se afirma repousarem ecos das mentes sábias da extinta Atlântida.",
      effect: "Enquanto vestir ambos os brincos, você recebe +1 na CA e +1 em Testes de Resistência. Além disso, 1×/amanhecer (Ação Bônus), pode canalizar a energia armazenada nos cristais para recuperar 1 Espaço de Magia gasto de até 2º círculo (ou 3º círculo se for Mago ou Feiticeiro)."
    }),
    trv({
      id: "trv_brincos_cristal",
      name: "Brincos de Cristal Encantado",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      attunement: true,
      valuePo: 400,
      weightKg: 0.05,
      unidentifiedName: "Par de Brincos com Cristais Prismáticos Idênticos",
      surfaceDesc: "Pequenos prismas lapidados que cintilam em uma cor elemental específica quando tocados.",
      effect: "Cada par contém 1 magia específica de 1º ou 2º círculo definida pelo Mestre ao encontrar o item (ex.: Mãos Flamejantes, Respirar na Água, Levitação, Invisibilidade, Detectar Magia, Passo Nebuloso, Esquentar Metal ou Falar com os Mortos). 1×/amanhecer (usando o tempo de conjuração da magia), você conjura a magia armazenada sem gastar espaço (CD 14, ataque +6)."
    }),
    trv({
      id: "trv_brinco_daiphires",
      name: "Brincos dos Daiphires (Ordem AGNI)",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["relics", "armaments"],
      attunement: true,
      valuePo: 3000,
      weightKg: 0.05,
      unidentifiedName: "Par de Brincos de Prata Fosca com Estaca Gravada",
      surfaceDesc: "Forjados pelos magos da AGNI para seus maiores caçadores de vampiros; ficam gélidos diante do olhar de mortos-vivos.",
      effect: "Enquanto vestir estes brincos, você é completamente IMUNE a todos os poderes de encanto, dominação mental, hipnose e medo originados por Vampiros e Crias Vampíricas (incluindo o Olhar Encantador do Vampiro), e tem Vantagem em TR contra habilidades mentais de outros Mortos-Vivos. Não protege contra magias mentais lançadas por humanoides vivos."
    }),
    trv({
      id: "trv_broche_artifice",
      name: "Broche Artífice de Rafaellus",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      attunement: true,
      valuePo: 2600,
      weightKg: 0.1,
      unidentifiedName: "Broche de Latão com Compasso, Cinzel e Martelo",
      surfaceDesc: "Projetado pelo alquimista Rafaellus da Casa de Chronos; transmite firmeza incomum às pontas dos dedos.",
      effect: "Enquanto sintonizado e vestido, aumenta sua Destreza em +1 (máx. 20) e concede proficiência em Ferramentas de Carpinteiro, Coureiro, Sapateiro, Oleiro e Joalheiro (ou +2 de bônus adicional se já possuir proficiência nessas ferramentas), dobrando a velocidade de reparos mundanos."
    }),
    trv({
      id: "trv_broche_sabedoria",
      name: "Broche da Sabedoria de Rafaellus",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      attunement: true,
      valuePo: 2600,
      weightKg: 0.1,
      unidentifiedName: "Broche de Prata com Coruja e Pergaminho Aberto",
      surfaceDesc: "Peça irmã do Broche Artífice, projetada por Rafaellus para eruditos e diplomatas viajantes.",
      effect: "Enquanto sintonizado e vestido, aumenta sua Inteligência em +1 (máx. 20), concede proficiência em Inteligência (História e Natureza — ou +2 se já for proficiente) e permite ler e compreender perfeitamente 2 idiomas antigos/clássicos definidos pelo Mestre (como Grego Antigo, Latim ou Dracônico)."
    })
  ];

  const reg = global.LIVRO_ALMA_REGISTRO_ITENS_MAGICOS || global.LIVRO_ALMA_ITENS_MAGICOS;
  if (reg && typeof reg.registerMagicItems === "function") {
    reg.registerMagicItems(TREVAS_LOTE_03, {
      packId: "trevas_lote_03",
      label: "Trevas/Arkanum — Lote 03 (Baralho Pôquer a Broche • 52 itens)",
      source: "Trevas/Arkanum",
      priority: 3
    });
  }

  global.LIVRO_ALMA_TREVAS_LOTE_03 = TREVAS_LOTE_03;
})(window);
