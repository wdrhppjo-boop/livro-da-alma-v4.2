/* ============================================================================
   LIVRO DA ALMA v7.4.0 — LOTE 4: GERADOR DE TAVERNAS, CARDÁPIOS & HOSPEDAGEM
   (50 BEBIDAS, PLACA PENDURADA, RETRATO DO TAVERNEIRO & ARTE PROCEDURAL HiDPI)
   Arquivo: js/ui/mestre/geradores/gen-tavernas.js
   Exportação Global: window.LIVRO_ALMA_GEN_TAVERNAS
   Dependências (lidas dinamicamente):
     - js/ui/mestre-hub.js (LIVRO_ALMA_MESTRE_HUB)
     - js/ui/mestre/mestre-geradores.js (LIVRO_ALMA_MESTRE_GERADORES)
     - js/core/store.js (LIVRO_ALMA_STORE — campaign.savedTaverns)
     - js/core/art-engine.js (LIVRO_ALMA_ART — Miniaturas HiDPI de Bebidas & Pratos)
     - js/core/creature-art-engine.js (LIVRO_ALMA_CREATURE_ART — Retrato do Taverneiro)
     - js/core/emblem-art-engine.js (LIVRO_ALMA_EMBLEM_ART — Placa de Madeira & Selo)
     - js/core/economy-engine.js (LIVRO_ALMA_ECONOMY)
     - js/core/time-engine.js (LIVRO_ALMA_TIME)
     - js/core/dice-engine.js (LIVRO_ALMA_DICE — Exclusivo do Mestre)
     - js/core/qr-engine.js (LIVRO_ALMA_QR — LA4:TAVN & LA4:NOTE)
     - js/core/glossary-inline.js (LIVRO_ALMA_GLOSSARY_INLINE)
     - data/bancadas/cervejeiro.js (LIVRO_ALMA_CERVEJEIRO — 50 Bebidas)
     - data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   Novidades v7.4.0:
     - Placa de madeira pendurada em correntes (`tavern_sign`) no cabeçalho,
       integrada aos 180 arquétipos de criaturas e atualizada ao vivo ao editar
     - Retrato procedural HiDPI do taverneiro + miniaturas HiDPI nos 8 pratos
     - Selo de cera decorativo (`wax_seal`) no painel de rumores e ganchos
   ============================================================================ */

(function (global) {
  "use strict";

  const TIERS = {
    esqualida: {
      id: "esqualida", icon: "🏚️", label: "Espelunca / Esquálida",
      tags: ["submundo", "sombrio"],
      priceMult: 0.65, minGrade: 1, maxGrade: 3, drinkCount: 6, dishCount: 8,
      maturationChance: 0, reserveChance: 0,
      rooms: [
        { name: "Chão de Palha junto à Lareira", pricePo: 0.05, desc: "Quente, mas ruidoso e sujeito a furtos (Percepção CD 13)." },
        { name: "Beliche no Salão Comum",        pricePo: 0.1,  desc: "Cama compartilhada com lençóis gastos e tranca improvisada." },
        { name: "Quartinho dos Fundos",          pricePo: 0.3,  desc: "Pequeno, janela estreita e ferrolho simples de ferro." }
      ]
    },
    modesta: {
      id: "modesta", icon: "🍺", label: "Taverna de Estrada / Modesta",
      tags: ["fronteira", "urbano"],
      priceMult: 1.0, minGrade: 1, maxGrade: 3, drinkCount: 8, dishCount: 8,
      maturationChance: 15, reserveChance: 0,
      rooms: [
        { name: "Salão Comum (Cama de Palha)",   pricePo: 0.1,  desc: "Seguro sob olhar do taverneiro; bom para economizar." },
        { name: "Quarto Modesto (2 Camas)",      pricePo: 0.5,  desc: "Limpo, com bacia d'água, fechadura firme e vela." },
        { name: "Estábulo & Forragem (1 Mont.)", pricePo: 0.5,  desc: "Abrigo seco, água fresca e aveia por 24 horas." }
      ]
    },
    confortavel: {
      id: "confortavel", icon: "🏡", label: "Estalagem Confortável",
      tags: ["urbano"],
      priceMult: 1.25, minGrade: 1, maxGrade: 4, drinkCount: 9, dishCount: 8,
      maturationChance: 35, reserveChance: 10,
      rooms: [
        { name: "Quarto Individual Confortável", pricePo: 0.8,  desc: "Colchão de penas, lareira pequena e tranca reforçada." },
        { name: "Quarto Duplo com Banho Quente", pricePo: 1.5,  desc: "Inclui tina d'água perfumada e café da manhã farto." },
        { name: "Estábulo Protegido + Escovação",pricePo: 0.8,  desc: "Vigia noturno e cuidados completos para montarias." }
      ]
    },
    abastada: {
      id: "abastada", icon: "🥂", label: "Casa de Vinhos / Abastada",
      tags: ["nobre", "urbano"],
      priceMult: 1.6, minGrade: 2, maxGrade: 5, drinkCount: 10, dishCount: 8,
      maturationChance: 55, reserveChance: 25,
      rooms: [
        { name: "Aposento de Mercador",          pricePo: 2.0,  desc: "Tapetes finos, escrivaninha, fechadura de alta segurança (CD 18)." },
        { name: "Suíte de Hóspedes com Sacada",  pricePo: 3.5,  desc: "Serviço de quarto, banho aromático e guarda no corredor." },
        { name: "Baia Privativa p/ Montarias",   pricePo: 1.5,  desc: "Ferrador de plantão e ração especial." }
      ]
    },
    aristocratica: {
      id: "aristocratica", icon: "👑", label: "Salão Nobre / Aristocrática",
      tags: ["nobre", "arcano"],
      priceMult: 2.2, minGrade: 2, maxGrade: 5, drinkCount: 12, dishCount: 8,
      maturationChance: 70, reserveChance: 45,
      rooms: [
        { name: "Suíte Nobre (Alas Privadas)",   pricePo: 4.0,  desc: "Luxo impecável, mordomo dedicado e proteção contra espionagem." },
        { name: "Salão Reservado p/ Reuniões",   pricePo: 6.0,  desc: "Mesa para até 10 pessoas com isolamento acústico e vinho incluso." },
        { name: "Cocheira Real & Segurança",     pricePo: 3.0,  desc: "Guarda armada em tempo integral para carruagens e corcéis." }
      ]
    }
  };

  const LOCATIONS = {
    estrada:   { id: "estrada",   icon: "🛤️", label: "Beira de Estrada / Encruzilhada", terrainId: "planicie", tags: ["fronteira", "selvagem"] },
    porto:     { id: "porto",     icon: "⚓", label: "Porto / Distrito das Docas",      terrainId: "costa",    tags: ["maritimo", "submundo"] },
    urbana:    { id: "urbana",    icon: "🏰", label: "Centro Urbano / Praça Comercial", terrainId: "urbano",   tags: ["urbano"] },
    fronteira: { id: "fronteira", icon: "🏔️", label: "Fronteira / Mina / Ermos",        terrainId: "montanha", tags: ["fronteira", "selvagem", "sombrio"] },
    arcana:    { id: "arcana",    icon: "🔮", label: "Bairro Arcano / Cidade Alta",     terrainId: "planos",   tags: ["arcano", "nobre"] }
  };

  const NAME_A = [
    "O Javali", "A Caneca", "O Grifo", "O Barril", "A Estrela", "O Dragão",
    "A Lanterna", "O Corvo", "O Bode", "A Coroa", "O Martelo", "A Raposa",
    "O Cálice", "A Âncora", "O Cervo", "A Fogueira", "O Gato", "O Escudo",
    "O Alce", "A Ferradura", "O Sino", "A Bota", "O Machado", "A Lua"
  ];
  const NAME_B = [
    "Dourado", "Cansado", "da Encruzilhada", "Espumante", "Risonho", "de Bronze",
    "da Meia-Noite", "Saltitante", "do Viajante", "Cantarolante", "Fumegante",
    "do Norte", "Sorridente", "Enferrujado", "Prateado", "da Aurora", "Caolho", "Real",
    "do Peregrino", "da Neblina", "de Carvalho", "Festeiro", "do Penhasco", "Sem Fundo"
  ];

  const KEEPER_FIRST = [
    "Bram", "Helga", "Tovin", "Marga", "Doran", "Sybilla", "Garrick", "Nora",
    "Oswin", "Yara", "Fenwick", "Lina", "Torin", "Vexa", "Cedric", "Rina",
    "Aldous", "Brenna", "Kaelen", "Dahlia", "Roderick", "Freya", "Milo", "Sabina"
  ];
  const KEEPER_LAST = [
    "Espumaalta", "Pãoquente", "Barricada", "Tonelcheio", "Brasaviva", "Cevadafina",
    "Folhaclaro", "Goleforte", "Mãoaberta", "Sinoantigo", "Pedraboa", "Uvadouro",
    "Fogoalto", "Canecafirme", "Trigoouro", "Malteseco", "Velanoite", "Passoalegre"
  ];

  /* 24 Descrições/Traços de Taverneiro */
  const KEEPER_TRAITS = [
    "Limpa a mesma caneca sem parar enquanto escuta absolutamente tudo o que dizem no salão.",
    "Ex-soldado com um olho só que mantém uma besta carregada e um tacape sob o balcão.",
    "Conhece cada mercador da região pelo nome e cobra o dobro de quem desrespeita os funcionários.",
    "Orgulha-se de fermentar os próprios lotes no porão e oferece 1 dose grátis a quem vencer uma aposta.",
    "Fala baixo e rápido; guarda recados selados para aventureiros confiáveis mediante pequena taxa.",
    "Ri alto de qualquer piada, mas tem memória fotográfica para rostos procurados em cartazes.",
    "Usa um avental impecavelmente engomado e corrige a gramática de clientes bêbados sem perder a educação.",
    "Tem um gato gordo de três patas dormindo no balcão — acariciá-lo garante porções mais generosas.",
    "Antigo contrabandista aposentado; reconhece moedas falsas apenas pelo som ao caírem na madeira.",
    "Cozinha enquanto canta velhas cantigas de marcha e testa receitas experimentais nos hóspedes.",
    "Mantém um mural de dívidas pregado com adagas atrás do balcão e nunca esquece um único cobre.",
    "Sussurra conselhos maternais/paternais aos aventureiros jovens e sempre oferece sopa quente a feridos.",
    "Coleciona armas quebradas e troféus de monstros na parede, trocando uma rodada grátis por uma boa história.",
    "Caminha com uma muleta de madeira entalhada, mas arremessa canecas cheias pelo balcão com precisão assustadora.",
    "Usa óculos de aro de latão e anota fofocas em um caderno codificado que vende caro para informantes.",
    "Detesta magia dentro do salão — tem um sino de bronze que toca toda vez que alguém conjura um truque.",
    "Mastiga constantemente uma raiz aromática e fala em provérbios enigmáticos sobre a estrada e o clima.",
    "É extremamente supersticioso: joga sal sobre o ombro quando alguém menciona mortos-vivos ou tempestades.",
    "Ex-bardo sem voz que se comunica com gestos expressivos, quadros de giz e um sorriso cúmplice.",
    "Trata cada garrafa rara como se fosse um filho e fica ofendido se alguém misturar água no vinho.",
    "Mantém um pequeno livro de contratos de escolta e caça de recompensas debaixo da tábua solta do caixa.",
    "Usa anéis demais nas mãos e tenta empurrar lembrancinhas ou mapas duvidosos junto com a conta.",
    "Não tolera brigas no salão, mas organiza lutas de queda de braço valendo apostas toda sexta à noite.",
    "Acorda antes do sol para assar pão fresco e conhece todos os atalhos e estradas secundárias da região."
  ];

  /* 24 Descrições de Clima / Atmosfera da Taverna */
  const ATMOSPHERES = [
    "Lareira crepitante, cheiro de pão assado e canecas batendo ao som de um alaúde animado.",
    "Penumbra aconchegante com fumaça de cachimbo, mesas de jogo movimentadas e sussurros nos cantos.",
    "Salão lotado de viajantes tirando a lama das botas enquanto a chuva tamborila forte no telhado.",
    "Ambiente tenso: dois grupos rivais se encaram entre goles silenciosos sob o olhar atento do segurança.",
    "Festa de colheita improvisada — bandeirinhas coloridas, risadas altas e dança no meio das mesas.",
    "Silêncio elegante com velas perfumadas, música de harpa ao vivo e garçons impecavelmente vestidos.",
    "Vento uivante lá fora faz as janelas rangerem, tornando o calor das brasas e do caldo ainda mais convidativo.",
    "Meio-dia preguiçoso: poucos clientes dispersos, moscas zumbindo perto dos barris e cheiro forte de madeira encerada.",
    "Comemoração barulhenta de mineiros ou marinheiros recém-pagos, com moedas rolando e brindes a cada minuto.",
    "Salão quase vazio e melancólico; um único encapuzado observa a porta enquanto a cera das velas escorre devagar.",
    "Aroma irresistível de carne assando no espeto central, misturado ao vapor de canecas de hidromel quente.",
    "Briga recém-encerrada: duas cadeiras quebradas num canto, serragem fresca no chão e clientes ainda agitados.",
    "Noite de neblina espessa; lanternas presas às vigas lançam halos dourados sobre mesas marcadas a canivete.",
    "Véspera de feira na cidade — mercadores negociam em voz alta sobre mapas abertos e amostras de tecido.",
    "Ar pesado de fumaça de ervas doces, música lenta de rabeca e olhares desconfiados a cada forasteiro que entra.",
    "Gargalhadas ecoam de uma mesa onde veteranos comparam cicatrizes e apostam quem bebe sem piscar.",
    "Chão coberto por junco perfumado, teto baixo sustentado por vigas antigas e um coro desafinado perto do balcão.",
    "Clima de luto discreto após um ataque recente na estrada — conversas baixas e sentinelas armados na porta.",
    "Luz suave de vitrais coloridos filtrando o pôr do sol sobre taças polidas e toalhas de linho limpas.",
    "Barulho constante de dados batendo em copos de couro, cheiro de peixe frito e marinheiros trocando histórias.",
    "Um braseiro central enorme aquece o salão em forma de círculo, onde todos acabam dividindo bancos compridos.",
    "Cheiro de chuva fresca entrando pelas janelas abertas enquanto um aprendiz varre cascas de amendoim do piso.",
    "Atmosfera conspiratória: cortinas pesadas separam cabines reservadas onde negócios secretos acontecem sem testemunhas.",
    "Reunião festiva de casamento local — música incessante, mesas unidas em fila longa e travessas circulando sem parar."
  ];

  /* 16 Opções de Entretenimento */
  const ENTERTAINMENT = [
    "Bardo itinerante cantando baladas heroicas (e inventando versos sobre o grupo por 5 pp).",
    "Torneio improvisado de queda de braço com apostas correndo em moedas de prata.",
    "Mesa animada de 'Dados do Dragão' perto da lareira com 3 apostadores confiantes.",
    "Velho contador de histórias narrando lendas de uma ruína próxima em troca de uma caneca.",
    "Dupla de halflings tocando flauta e tamborim em ritmo frenético.",
    "Mágico de salão fazendo moedas sumirem e cartas brilharem entre as mesas.",
    "Alvo de dardos cravado em um barril velho — acertar o centro vale uma caneca por conta da casa.",
    "Desafio do 'Pote de Pimenta': quem terminar a tigela sem beber água ganha 1 po e aplausos.",
    "Cartomante em uma mesa de canto lendo destinos ambíguos por 2 pp a consulta.",
    "Menestrel anão cantando canções de forja graves enquanto o salão bate o ritmo nas mesas.",
    "Jogo acirrado de 'Faca entre os Dedos' atraindo curiosos e apostas rápidas.",
    "Trovador elfo dedilhando uma lira de prata em melodias suaves que acalmam o salão.",
    "Dupla de comediantes encenando uma sátira ousada sobre os nobres e cobradores de impostos locais.",
    "Tabuleiro de xadrez dracônico onde um veterano invicto aceita desafios valendo 5 pp.",
    "Leilão descontraído de bugigangas esquecidas por hóspedes antigos no achados e perdidos.",
    "Roda de cantoria coletiva onde quem erra a estrofe paga a próxima rodada da mesa."
  ];

  /* 60 Pratos Únicos (12 por padrão → sempre sorteia 8 variados!) */
  const DISHES_BY_TIER = {
    esqualida: [
      { name: "Ensopado Misterioso do Caldeirão",  pricePo: 0.06, desc: "Quente, grosso e bem temperado para disfarçar a origem da carne." },
      { name: "Pão Duro com Banha e Alho",         pricePo: 0.04, desc: "Sustenta a fome e acompanha bem qualquer caneca barata." },
      { name: "Espetinho de Miúdos na Brasa",      pricePo: 0.08, desc: "Salgado ao extremo — faz o cliente pedir outra bebida na hora." },
      { name: "Sopa Rala de Nabos e Cevada",       pricePo: 0.05, desc: "Tigela fumegante servida com colher de madeira lascada." },
      { name: "Peixe Seco com Sal Grosso",         pricePo: 0.07, desc: "Duro de mastigar, mas dura semanas na mochila." },
      { name: "Mingau de Aveia com Cebola Frita",  pricePo: 0.04, desc: "Cinzento e pesado, mas forra o estômago antes da marcha." },
      { name: "Ovos Cozidos em Conserva",          pricePo: 0.05, desc: "Retirados de um jarro turvo de vinagre sobre o balcão." },
      { name: "Torta de Restos da Cozinha",        pricePo: 0.09, desc: "Massa queimada nas bordas com recheio surpreendentemente quente." },
      { name: "Arenque Defumado com Pão Preto",    pricePo: 0.08, desc: "Cheiro penetrante e sabor forte, clássico das docas pobres." },
      { name: "Caldo de Ossos com Pimenta",        pricePo: 0.06, desc: "Ótimo para espantar o frio e curar ressaca brava." },
      { name: "Torresmo Frio no Papel pardo",      pricePo: 0.05, desc: "Crocante, gorduroso e perfeito para beliscar apostando dados." },
      { name: "Feijão Cozido com Toucinho",        pricePo: 0.07, desc: "Prato simples e farto que não decepciona quem tem pouca moeda." }
    ],
    modesta: [
      { name: "Ensopado de Carneiro com Raízes",   pricePo: 0.3,  desc: "Servido em pão escavado com ervas frescas e caldo encorpado." },
      { name: "Torta Quente de Frango e Alho-Poró",pricePo: 0.35, desc: "Massa dourada crocante recém-saída do forno a lenha." },
      { name: "Tábua de Queijo Curado, Pão e Mel", pricePo: 0.25, desc: "Clássico de estrada para compartilhar entre dois viajantes." },
      { name: "Costela de Javali Glaceada",        pricePo: 0.5,  desc: "Assada lentamente em cerveja escura e especiarias." },
      { name: "Truta Grelhada com Manteiga",       pricePo: 0.4,  desc: "Pescada de manhã e servida com batatas rústicas." },
      { name: "Salsichas Defumadas com Chucrute",  pricePo: 0.3,  desc: "Acompanha mostarda forte preparada na própria taverna." },
      { name: "Bife Acebolado de Estrada",         pricePo: 0.45, desc: "Suculento, servido na chapa de ferro com pão quente." },
      { name: "Sopa de Cebola Gratinada",          pricePo: 0.28, desc: "Caldo escuro aromático coberto por crosta de queijo derretido." },
      { name: "Frango Assado com Ervas do Campo",  pricePo: 0.38, desc: "Meia ave dourada servida com cenouras e nabos assados." },
      { name: "Pastelão de Carne Moída e Batata",  pricePo: 0.32, desc: "Quente por dentro, fácil de comer segurando uma caneca." },
      { name: "Panquecas de Cevada com Melado",    pricePo: 0.22, desc: "Servidas empilhadas com manteiga derretida e canela." },
      { name: "Caldo Verde com Linguiça",          pricePo: 0.26, desc: "Tigela funda de couve fina, batata cremosa e rodelas defumadas." }
    ],
    confortavel: [
      { name: "Perna de Cordeiro ao Alecrim",      pricePo: 0.7,  desc: "Macia ao ponto, acompanhada de purê de raízes amanteigado." },
      { name: "Caldeirada de Frutos do Mar",       pricePo: 0.8,  desc: "Mariscos, camarões e peixe branco em caldo de açafrão." },
      { name: "Torta de Cogumelos Silvestres",     pricePo: 0.55, desc: "Recheio cremoso com queijo derretido e nozes tostadas." },
      { name: "Pato Assado com Molho de Frutas",   pricePo: 0.9,  desc: "Pele pururucada e calda agridoce de amoras e vinho." },
      { name: "Tábua Farta do Estalajadeiro",      pricePo: 0.65, desc: "Presunto curado, três queijos, azeitonas e pão de fermentação lenta." },
      { name: "Bolo Quente de Maçã e Canela",      pricePo: 0.35, desc: "Coberto com creme fresco batido na hora." },
      { name: "Salmão Defumado com Ervas Finas",   pricePo: 0.75, desc: "Acompanhado de molho cremoso de endro e torradas amanteigadas." },
      { name: "Coelho Ensopado no Vinho Branco",   pricePo: 0.85, desc: "Cozido lentamente com cogumelos, bacon e cebolinhas pérola." },
      { name: "Lasanha Rústica de Queijos e Ervas",pricePo: 0.6,  desc: "Camadas douradas de massa artesanal e molho perfumado." },
      { name: "Costelinha Suína ao Molho de Sidra",pricePo: 0.78, desc: "Desmancha do osso, acompanhada de maçãs caramelizadas." },
      { name: "Pão Recheado com Fondue de Queijo", pricePo: 0.58, desc: "Ideal para a mesa inteira mergulhar legumes e carnes." },
      { name: "Pudim de Leite com Calda de Rum",   pricePo: 0.4,  desc: "Sobremesa macia e perfumada, orgulho da cozinheira." }
    ],
    abastada: [
      { name: "Lombo de Cervo ao Vinho Tinto",     pricePo: 1.8,  desc: "Redução de vinho envelhecido com zimbro e legumes glaceados." },
      { name: "Faisão Recheado com Castanhas",     pricePo: 2.2,  desc: "Servido em travessa de prata com molho de trufas." },
      { name: "Lagosta na Manteiga de Ervas",      pricePo: 2.5,  desc: "Trazida viva em tanques de salmoura; sabor delicado." },
      { name: "Tábua de Queijos Importados",       pricePo: 1.5,  desc: "Cinco variedades raras com figos secos e mel silvestre." },
      { name: "Sopa Cremosa de Aspargos e Açafrão",pricePo: 1.2,  desc: "Entrada refinada acompanhada de torradas ao alho doce." },
      { name: "Torta Folhada de Pera e Amêndoas",  pricePo: 0.9,  desc: "Polvilhada com açúcar fino e licor aromático." },
      { name: "Filé Mignon na Crosta de Pimenta",  pricePo: 2.0,  desc: "Selado no conhaque com batatas gratinadas ao tomilho." },
      { name: "Polvo Grelhado ao Azeite de Ervas", pricePo: 1.9,  desc: "Macio, servido sobre cama de grão-de-bico condimentado." },
      { name: "Codornas Glaceadas no Hidromel",    pricePo: 1.75, desc: "Três aves douradas sobre arroz aromático com pistache." },
      { name: "Carpaccio de Carne Curada e Alcaparras", pricePo: 1.4, desc: "Lâminas finíssimas regadas com azeite prensado a frio." },
      { name: "Risoto de Funghi e Queijo Envelhecido", pricePo: 1.65, desc: "Cremoso, perfumado com vinho branco reserva." },
      { name: "Creme Brûlée de Baunilha e Cardamomo", pricePo: 1.1, desc: "Casquinha de açúcar caramelizado quebrada na mesa." }
    ],
    aristocratica: [
      { name: "Medalhão de Boi Real c/ Trufas Negras", pricePo: 4.5, desc: "Corte nobre selado na perfeição com redução de reserva antiga." },
      { name: "Cisne Assado ao Dourado de Açafrão",    pricePo: 5.5, desc: "Prato de banquete decorado com ervas aromáticas e frutas cristalizadas." },
      { name: "Ostras Frescas com Espumante Élfico",   pricePo: 4.0, desc: "Servidas sobre gelo eterno com gotas de limão siciliano." },
      { name: "Degustação de Iguarias Exóticas",       pricePo: 6.0, desc: "Pequenas porções preparadas por chef renomado (dá +1 moral em social)." },
      { name: "Risoto de Cogumelos Lunares",           pricePo: 3.5, desc: "Cremoso, levemente iridescente e perfumado." },
      { name: "Suflê de Chocolate e Licor de Cereja",  pricePo: 2.5, desc: "Sobremesa quente preparada na hora para mesas reservadas." },
      { name: "Caviar do Mar Profundo em Blinis",      pricePo: 5.0, desc: "Servido com creme azedo fino e colher de madrepérola." },
      { name: "Carré de Cordeiro em Crosta de Pistache", pricePo: 4.8, desc: "Acompanhado de redução de amoras silvestres e legumes baby." },
      { name: "Esturjão Real Assado no Sal Grosso",    pricePo: 4.2, desc: "Aberto diante da mesa com ervas cítricas e manteiga clarificada." },
      { name: "Terrine de Pato com Figos ao Porto",    pricePo: 3.8, desc: "Entrada clássica de corte real com brioche tostado." },
      { name: "Lagostim Flambado no Conhaque Dourado", pricePo: 5.2, desc: "Preparado ao vivo ao lado da mesa em chama azulada." },
      { name: "Tartelete Folhada de Ouro Comestível",  pricePo: 3.2, desc: "Recheio de creme de avelã, frutas vermelhas e folha de ouro." }
    ]
  };

  /* 55 Rumores & Ganchos de Aventura (8 por localização + 15 genéricos) */
  const RUMORS_BY_LOC = {
    estrada: [
      "Uma carroça da guilda mercante sumiu na ponte velha ontem à noite — os cavalos voltaram sozinhos sem nenhum arranhão.",
      "Um eremita ofereceu 50 po a quem lhe trouxer três ramos de ervas intactos colhidos sob lua cheia no bosque norte.",
      "Bandidos estão cobrando pedágio disfarçados de patrulha real três léguas adiante.",
      "Um marco de pedra na bifurcação começou a brilhar em azul toda meia-noite desde a última tempestade.",
      "Um mensageiro ferido passou a galope de madrugada deixando cair um tubo de latão selado no fosso da estrada.",
      "Lobos estão seguindo caravanas em silêncio absoluto — nenhum deles ataca, apenas observam de longe.",
      "Uma estalagem abandonada a meio dia de marcha voltou a ter fumaça saindo da chaminé.",
      "Um mercador de especiarias promete 10% da carga a quem escoltá-lo pelo atalho da ravina antes do pôr do sol."
    ],
    porto: [
      "Um navio cargueiro atracou à meia-noite sem bandeira e toda a tripulação parecia exausta e aterrorizada.",
      "Pescadores juram ver luzes verdes pulsando sob o recife quebrado durante a maré baixa.",
      "Um contrabandista perdeu um baú lacrado nos esgotos das docas e paga bem pelo silêncio de quem o recuperar.",
      "O faroleiro não acende o farol há duas noites, mas ninguém que subiu o penhasco retornou para explicar.",
      "Uma baleia encalhada na enseada traz cravado no flanco um arpão feito de um metal azul desconhecido.",
      "Marujos estão desaparecendo do cais sul após aceitarem um serviço de carga bem pago de um capitão encapuzado.",
      "Um mergulhador trouxe à tona uma moeda cunhada com um rosto que ninguém nos registros históricos reconhece.",
      "A capitania dos portos bloqueou o armazém 7 depois que caixotes importados começaram a vibrar e sangrar."
    ],
    urbana: [
      "Dois nobres desapareceram na mesma semana depois de beberem um vinho raro leiloado no mercado fechado.",
      "A guarda aumentou as rondas no bairro dos artesãos após relatos de uma criatura saltando pelos telhados.",
      "Há um leilão clandestino de fórmulas alquímicas e itens não identificados marcado para amanhã após o toque de recolher.",
      "Um relojoeiro respeitado afirma que alguém está roubando cadáveres do cemitério antigo sem deixar pegadas.",
      "Cartazes de recompensa foram rasgados misteriosamente em todo o distrito — e um assassino deixou um símbolo no lugar.",
      "A fonte central da praça amanheceu com a água completamente turva e gosto metálico após um tremor noturno.",
      "Um membro júnior de uma casa nobre procura estranhos discretos para recuperar uma carta comprometida antes do baile.",
      "Mendigos dizem que há vozes cantando atrás da parede falsa do velho aqueduto sob o mercado."
    ],
    fronteira: [
      "Os mineiros perfuraram uma câmara de pedra talhada mais antiga que o reino e selaram o túnel às pressas.",
      "Batedores avistaram pegadas gigantes ao redor do desfiladeiro — gado vem sumindo sem deixar rastros de sangue.",
      "Um ferreiro anão aposentado procura escolta para recuperar suas ferramentas de uma forja abandonada.",
      "Fumaça roxa sobe intermitentemente da velha torre de vigia que deveria estar deserta há vinte anos.",
      "Um caçador trouxe a carcaça de uma fera com espinhos cristalinos crescendo sob a pele.",
      "O posto avançado da fronteira parou de enviar pombos-correio há cinco dias sem explicação.",
      "Garimpeiros encontraram pepitas que derretem gelo ao toque e já estão brigando pelo direito da jazida.",
      "Uma tribo local deixou totens de aviso na trilha leste — quem ignorou os sinais voltou febril e delirante."
    ],
    arcana: [
      "Um aprendiz derrubou um frasco de essência instável no observatório e agora as escadas mudam de andar sozinhas.",
      "A academia paga 150 po por amostras intactas de criaturas planares ou cristais psíquicos.",
      "Dizem que o relógio da torre parou exatamente quando um antigo selo nos subterrâneos rachou.",
      "Um grimório acorrentado fugiu voando pela janela da biblioteca e foi visto pousando no campanário da cidade.",
      "Gárgulas decorativas de uma mansão desabitada mudam de posição a cada amanhecer.",
      "Um alquimista excêntrico oferece uma poção rara a quem testar seus novos óculos em uma ruína próxima.",
      "Pequenas fendas de ar gelado estão surgindo nas adegas do bairro, congelando barris inteiros em segundos.",
      "Um construto doméstico disparou pelas ruas carregando um cofre fechado e repetindo uma senha incompleta."
    ]
  };

  const GENERIC_RUMORS = [
    "Um mapa rasgado de uma cripta antiga foi deixado como pagamento de dívida no balcão há três dias.",
    "Alguém está comprando venenos ilegais no beco atrás do estábulo — e a guarda já colocou um informante na sala.",
    "Uma trupe de aventureiros saiu para investigar uma torre abandonada há uma semana e apenas o bardo voltou mudo de pavor.",
    "O mestre cervejeiro da cidade vizinha promete ensinar uma receita secreta a quem recuperar seu barrilete roubado.",
    "Um coletor de impostos sumiu com o cofre do mês, e o governador paga dobrado para trazê-lo vivo.",
    "Dizem que uma relíquia de família foi vendida por engano a um mascate que parte amanhã cedo.",
    "Um corvo albino tem pousado na placa desta taverna toda noite trazendo moedas antigas no bico.",
    "Um curandeiro itinerante precisa de ajuda para encontrar uma flor rara que só brota perto de covis de monstros.",
    "Há rumores de um túnel secreto ligando o porão de um comércio local às antigas catacumbas.",
    "Um duelo de honra foi marcado para o amanhecer na clareira, mas um dos lados contratou trapaceiros.",
    "Um artesão misterioso está procurando minério de qualidade incomum e paga acima do preço de mercado.",
    "Crianças da vizinhança juram que um espantalho na plantação antiga se move quando ninguém está olhando.",
    "Um viajante deixou um pacote embrulhado em pano encerado com o taverneiro e pediu para entregá-lo 'ao próximo herói'.",
    "Uma aposta de alta quantia terminou em maldição quando um dos jogadores trapaceou usando um dado viciado mágico.",
    "Estranhos símbolos de giz surgiram nas portas de três casas comerciais hoje cedo — ninguém sabe se é aviso ou marca de roubo."
  ];

  const TAVERN_SECRETS = [
    { text: "Um alçapão disfarçado sob o barril de vinagre leva a um túnel usado por agentes da #faccao#.", tags: ["submundo", "urbano", "maritimo"] },
    { text: "O taverneiro guarda uma carta selada com #marca# destinada a um hóspede que nunca apareceu.", tags: ["nobre", "urbano", "sombrio"] },
    { text: "Todas as noites de lua nova, um emissário de #faccao# aluga a mesa do fundo para comprar informações locais.", tags: ["submundo", "sombrio", "urbano"] },
    { text: "Um dos tonéis da adega não guarda bebida, mas sim contrabando encomendado no #bairro#.", tags: ["maritimo", "submundo", "fronteira"] },
    { text: "As vigas do teto escondem runas desbotadas que abafam conversas mágicas — obra antiga de alguém da #faccao#.", tags: ["arcano", "nobre"] },
    { text: "O estábulo dos fundos abriga um cavalo exausto cuja sela traz #marca# e manchas de lama rara.", tags: ["fronteira", "selvagem"] },
    { text: "Um cliente habitual é na verdade um observador pago para relatar qualquer grupo armado que cruze o #bairro#.", tags: ["urbano", "nobre", "submundo"] },
    { text: "Atrás do quadro rachado no corredor dos quartos há um cofre raso cheirando a #cheiro#.", tags: ["sombrio", "arcano", "nobre"] }
  ];

  const TAVERN_SENSORY_TEMPLATES = [
    "Ao cruzar a soleira: #luz#, cheiro marcante de #cheiro# e, ao fundo do salão, #som#.",
    "Sob #luz#, o ar mistura #cheiro# enquanto quem presta atenção ouve #som#.",
    "O salão recebe os viajantes com #luz#, aroma constante de #cheiro# e o ritmo de #som#."
  ];

  const ui = {
    tierId: "modesta",
    locId: "estrada",
    seed: "",
    activeTavern: null,
    betPo: 5,
    gameLog: [],
    advanceRestOnStay: true
  };

  let activeRng = null;

  /* --------------------------------------------------------------------------
     1. ACESSORES, MOTOR NARRATIVO v8.3.0, SUÍTE DE ARTE, PO/PP/PC & PERSISTÊNCIA
     -------------------------------------------------------------------------- */
  function getNar()         { return global.LIVRO_ALMA_NARRATIVE || null; }
  function getLocker()      { const n = getNar(); return n ? n.getLocker("tavernas") : null; }
  function getStore()       { return global.LIVRO_ALMA_STORE || null; }
  function getArt()         { return global.LIVRO_ALMA_ART || null; }
  function getCreatureArt() { return global.LIVRO_ALMA_CREATURE_ART || null; }
  function getEmblemArt()   { return global.LIVRO_ALMA_EMBLEM_ART || null; }
  function getCervApi()     { return global.LIVRO_ALMA_CERVEJEIRO || null; }
  function getEcon()        { return global.LIVRO_ALMA_ECONOMY || null; }
  function getTime()        { return global.LIVRO_ALMA_TIME || null; }
  function getDice()        { return global.LIVRO_ALMA_DICE || null; }
  function getQr()          { return global.LIVRO_ALMA_QR || null; }
  function getGlossary()    { return global.LIVRO_ALMA_GLOSSARY_INLINE || null; }
  function getGeradores()   { return global.LIVRO_ALMA_MESTRE_GERADORES || null; }

  function ico(name, size, tone) {
    const n = getNar();
    return n ? n.icon(name, size || 14, tone) : "";
  }

  function withSeededRng(rng, fn) {
    const prev = activeRng;
    activeRng = rng;
    try {
      return fn();
    } finally {
      activeRng = prev;
    }
  }

  function norm(str) {
    return String(str || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
  }

  /**
   * Converte valores em PO para exibição imersiva em moedas reais (po, pp, pc).
   */
  function fmtCoins(valPo) {
    const totalPc = Math.max(0, Math.round((Number(valPo) || 0) * 100));
    if (totalPc === 0) return "Grátis";

    const po = Math.floor(totalPc / 100);
    const rem = totalPc % 100;
    const pp = Math.floor(rem / 10);
    const pc = rem % 10;

    const parts = [];
    if (po > 0) parts.push(`${po.toLocaleString("pt-BR")} po`);
    if (pp > 0) parts.push(`${pp} pp`);
    if (pc > 0) parts.push(`${pc} pc`);

    if (parts.length === 1) return parts[0];
    if (parts.length === 2) return `${parts[0]} e ${parts[1]}`;
    return `${parts[0]}, ${parts[1]} e ${parts[2]}`;
  }

  function renderTavernSign(tav, size) {
    const emb = getEmblemArt();
    if (!emb || typeof emb.renderThumbHtml !== "function" || !tav) return "";
    return emb.renderThumbHtml({
      id: tav.id,
      name: tav.name || "Taverna",
      kind: "taverna",
      desc: tav.atmosphere || ""
    }, { frame: "tavern_sign", size: size || 72 });
  }

  function renderRumorWaxSeal(tav) {
    const emb = getEmblemArt();
    if (!emb || typeof emb.renderThumbHtml !== "function" || !tav) return "";
    return emb.renderThumbHtml({
      id: `${tav.id || "tavn"}_rumors`,
      name: `Selo de ${tav.name || "Taverna"}`,
      kind: "selo"
    }, { frame: "wax_seal", size: 28 });
  }

  function renderKeeperPortrait(tav) {
    const cArt = getCreatureArt();
    if (!cArt || typeof cArt.renderThumbHtml !== "function" || !tav || !tav.keeper) return "";
    const sp = String(tav.keeper.species || "Humano").trim();
    const spNorm = norm(sp);
    const isHuman = !spNorm || spNorm === "humano" || spNorm === "humana";
    return cArt.renderThumbHtml({
      id: `tv_keeper_${tav.keeper.name || "anon"}_${spNorm}`,
      name: isHuman ? "taverneiro mercador" : sp,
      type: "humanoide",
      cr: 1
    }, { size: 50, round: true });
  }

  function renderDrinkThumb(dr) {
    const art = getArt();
    if (!art || typeof art.renderThumbHtml !== "function" || !dr) return "";
    const rarity = dr.grade >= 5 ? "Raro" : (dr.grade >= 3 ? "Incomum" : "Comum");
    return art.renderThumbHtml({
      name: dr.name || "Bebida",
      category: "consumable",
      subType: "alcoholic_drink",
      rarity,
      drinkId: dr.drinkId || null
    }, { size: 38 });
  }

  function renderDishThumb(dish, tierId) {
    const art = getArt();
    if (!art || typeof art.renderThumbHtml !== "function" || !dish) return "";
    const rarity = tierId === "aristocratica" ? "Raro" : (tierId === "abastada" ? "Incomum" : "Comum");
    return art.renderThumbHtml({
      name: dish.name || "Refeição",
      category: "consumable",
      subType: "food",
      rarity
    }, { size: 34 });
  }

  function enhanceScope(el, hub) {
    if (hub && typeof hub.enhanceScope === "function") {
      hub.enhanceScope(el);
      return;
    }
    const gl = getGlossary();
    if (gl && el && typeof gl.enhanceContainer === "function") gl.enhanceContainer(el);
  }

  function recordInDice(payload) {
    const dice = getDice();
    if (dice && typeof dice.recordExternalRoll === "function") dice.recordExternalRoll(payload);
  }

  function d(sides, hub) {
    if (activeRng && typeof activeRng.int === "function") return activeRng.int(1, Math.max(1, sides));
    if (hub && typeof hub.rollDie === "function") return hub.rollDie(sides);
    const st = getStore();
    if (st && typeof st.rollDie === "function") return st.rollDie(sides);
    return Math.floor(Math.random() * sides) + 1;
  }

  function pick(arr, hub) {
    if (!Array.isArray(arr) || !arr.length) return null;
    return arr[d(arr.length, hub) - 1] || arr[0];
  }

  function getTavernTags(tierCfg, locCfg) {
    const nar = getNar();
    const raw = (tierCfg && tierCfg.tags ? tierCfg.tags : []).concat(locCfg && locCfg.tags ? locCfg.tags : []);
    return nar ? nar.collectTags(raw) : raw;
  }

  function scoreTextCoherence(text, tags) {
    if (!tags || !tags.length) return 1;
    const low = norm(text);
    const hints = {
      maritimo: ["porto", "marinheir", "marujo", "peixe", "cais", "navio", "neblina", "sal", "ancora"],
      nobre: ["velas", "harpa", "elegante", "vinho", "vitrais", "linho", "nobre", "ouro", "prata", "real"],
      submundo: ["briga", "contraband", "divida", "adaga", "sussurr", "encapuzad", "conspir", "faca", "trapaceir"],
      arcano: ["magia", "sino", "runa", "observat", "grimorio", "alquim", "mist", "cartomante", "estrela"],
      fronteira: ["estrada", "mineir", "cacador", "lama", "caravana", "trofeu", "espada", "fogueira", "penhasco"],
      selvagem: ["floresta", "ervas", "lobo", "raiz", "bosque", "chuva", "vento", "cervo"],
      sombrio: ["luto", "neblina", "meia-noite", "corvo", "mortos", "vazio", "silencio", "encapuzad"],
      urbano: ["mercador", "feira", "cidade", "guarda", "bardo", "forja", "praca", "comerci"]
    };
    let score = 1;
    tags.forEach((t) => {
      const words = hints[t] || [];
      if (words.some((w) => low.includes(w))) score *= 2.4;
    });
    return score;
  }

  function pickCoherentText(arr, rng, tags, hub) {
    const nar = getNar();
    if (nar && rng && Array.isArray(arr) && arr.length) {
      const weighted = arr.map((text) => ({ text, weight: scoreTextCoherence(text, tags) }));
      const chosen = nar.pickWeighted(weighted, rng, []);
      return chosen ? chosen.text : arr[0];
    }
    return pick(arr, hub);
  }

  function buildSensoryAndSecret(rng, tags) {
    const nar = getNar();
    if (!nar || !rng) {
      return {
        sensoryNote: "Luz quente de lamparinas, cheiro de pão assado e vozes misturadas pelo salão.",
        secretHook: "Um hóspede discreto observa a porta com atenção redobrada."
      };
    }
    const tpl = rng.pick(TAVERN_SENSORY_TEMPLATES) || TAVERN_SENSORY_TEMPLATES[0];
    const sensoryNote = nar.expand(tpl, null, rng.fork("sens"), tags);
    const secItem = nar.pickWeighted(TAVERN_SECRETS, rng.fork("sec"), tags);
    const secretHook = secItem ? nar.expand(secItem.text, null, rng.fork("sec_exp"), tags) : "";
    return { sensoryNote, secretHook };
  }

  function roundPo(val) {
    const n = Number(val) || 0;
    if (n >= 10) return Math.round(n);
    return Math.round(n * 100) / 100;
  }

  function pickSpeciesName(hub) {
    const spApi = global.LIVRO_ALMA_ESPECIES || null;
    const list = spApi ? (typeof spApi.getAll === "function" ? spApi.getAll() : (spApi.LIST || [])) : [];
    if (list.length) {
      const sp = pick(list, hub);
      if (sp && sp.name) return sp.name;
    }
    return pick(["Humano", "Anão", "Halfling", "Elfo", "Gnomo", "Tiefling", "Orc", "Draconato", "Tabaxi"], hub);
  }

  function preparePreset(opts) {
    const o = opts || {};
    if (o.tierId && TIERS[o.tierId]) ui.tierId = o.tierId;
    if (o.locId && LOCATIONS[o.locId]) ui.locId = o.locId;
  }

  function getSavedTaverns() {
    const st = getStore();
    const camp = st && typeof st.getCampaign === "function" ? st.getCampaign() : null;
    return (camp && Array.isArray(camp.savedTaverns)) ? camp.savedTaverns : [];
  }

  function saveTavernToCampaign(tav) {
    const st = getStore();
    const camp = st && typeof st.getCampaign === "function" ? st.getCampaign() : null;
    if (!camp || !tav) return null;
    if (!Array.isArray(camp.savedTaverns)) camp.savedTaverns = [];
    const copy = JSON.parse(JSON.stringify(tav));
    const idx = camp.savedTaverns.findIndex((x) => x && x.id === copy.id);
    if (idx >= 0) camp.savedTaverns[idx] = copy;
    else camp.savedTaverns.unshift(copy);
    st.save("mestre:save-tavern");
    return copy;
  }

  function deleteSavedTavern(tavId) {
    const st = getStore();
    const camp = st && typeof st.getCampaign === "function" ? st.getCampaign() : null;
    if (!camp || !Array.isArray(camp.savedTaverns)) return false;
    camp.savedTaverns = camp.savedTaverns.filter((x) => x && x.id !== tavId);
    st.save("mestre:delete-tavern");
    return true;
  }

  /* --------------------------------------------------------------------------
     2. CONSTRUTOR DE CARTA DE BEBIDAS (50 BEBIDAS DE CERVEJEIRO), PRATOS & TAVERNA
     -------------------------------------------------------------------------- */
  function buildDrinkMenuEntry(drink, tierCfg, hub) {
    const cerv = getCervApi();
    const rollM = d(100, hub);
    let matKey = "jovem";
    if (rollM <= (tierCfg.reserveChance || 0)) matKey = "reserva";
    else if (rollM <= (tierCfg.maturationChance || 0)) matKey = "maturado";

    const matMeta = (cerv && cerv.MATURATION_TIERS && cerv.MATURATION_TIERS[matKey]) || { label: "Jovem", priceMult: 1, dcMod: 0 };
    const catMeta = (cerv && cerv.CATEGORIES && cerv.CATEGORIES[drink.category]) || { icon: "🍺", label: "Bebida" };
    const baseUnit = Number(drink.pricePo) || 1;
    const finalPo = Math.max(0.05, roundPo(baseUnit * tierCfg.priceMult * (matMeta.priceMult || 1)));
    const effDC = Math.max(8, (Number(drink.saveDC) || 10) + (Number(matMeta.dcMod) || 0));

    return {
      uid: `tdrk_${drink.id}_${d(9999, hub)}`,
      drinkId: drink.id,
      name: matKey === "jovem" ? drink.name : `${drink.name} (${matKey === "reserva" ? "Reserva" : "Maturado"})`,
      baseName: drink.name,
      icon: catMeta.icon,
      categoryLabel: catMeta.label,
      grade: drink.grade,
      gradeRoman: drink.gradeRoman,
      saveDC: effDC,
      maturation: matKey,
      pricePo: finalPo,
      duration: drink.duration,
      effect: drink.effect,
      consequence: drink.consequence,
      weightKg: Number(drink.weightKg) || 0.4
    };
  }

  function buildDrinkMenu(tierCfg, hub) {
    const cerv = getCervApi();
    if (!cerv || !Array.isArray(cerv.LIST) || !cerv.LIST.length) {
      return [
        { uid: "tdrk_fb1", drinkId: null, name: "Cerveja de Cevada da Casa", icon: "🍺", categoryLabel: "Cerveja", grade: 1, gradeRoman: "I", saveDC: 10, maturation: "jovem", pricePo: roundPo(0.1 * tierCfg.priceMult), duration: "1 hora", effect: "+1 em testes de Carisma em ambiente informal.", consequence: "Sede leve e conversa solta.", weightKg: 0.4 },
        { uid: "tdrk_fb2", drinkId: null, name: "Vinho Tinto da Safra Local", icon: "🍷", categoryLabel: "Vinho", grade: 2, gradeRoman: "II", saveDC: 12, maturation: "jovem", pricePo: roundPo(0.5 * tierCfg.priceMult), duration: "1 hora", effect: "Vantagem contra Amedrontado leve.", consequence: "−1 em Percepção.", weightKg: 0.4 }
      ];
    }

    const eligible = cerv.LIST.filter((dr) => dr.grade >= tierCfg.minGrade && dr.grade <= tierCfg.maxGrade);
    const pool = eligible.length >= tierCfg.drinkCount ? eligible : cerv.LIST;
    const chosenIds = new Set();
    const out = [];

    const catKeys = Object.keys(cerv.CATEGORIES || {});
    catKeys.forEach((ck) => {
      if (out.length >= tierCfg.drinkCount) return;
      const sub = pool.filter((x) => x.category === ck && !chosenIds.has(x.id));
      const one = pick(sub, hub);
      if (one) {
        chosenIds.add(one.id);
        out.push(buildDrinkMenuEntry(one, tierCfg, hub));
      }
    });

    let guard = 0;
    while (out.length < tierCfg.drinkCount && guard < 150) {
      guard++;
      const cand = pick(pool, hub);
      if (!cand || chosenIds.has(cand.id)) continue;
      chosenIds.add(cand.id);
      out.push(buildDrinkMenuEntry(cand, tierCfg, hub));
    }

    out.sort((a, b) => a.grade - b.grade || a.pricePo - b.pricePo);
    return out;
  }

  function buildDishMenu(tierCfg, hub) {
    const dishPool = (DISHES_BY_TIER[tierCfg.id] || DISHES_BY_TIER.modesta).slice();
    const target = Math.min(tierCfg.dishCount || 8, dishPool.length);
    const dishes = [];
    while (dishes.length < target && dishPool.length) {
      const idx = d(dishPool.length, hub) - 1;
      const picked = dishPool.splice(idx, 1)[0];
      if (picked) dishes.push(Object.assign({}, picked));
    }
    dishes.sort((a, b) => a.pricePo - b.pricePo);
    return dishes;
  }

  function buildRumorsList(locId, count, hub) {
    const locPool = (RUMORS_BY_LOC[locId] || []).slice();
    const genPool = GENERIC_RUMORS.slice();
    const rumors = [];
    const want = Math.max(1, count || 5);

    while (rumors.length < Math.min(3, want) && locPool.length) {
      const idx = d(locPool.length, hub) - 1;
      rumors.push(locPool.splice(idx, 1)[0]);
    }
    const restPool = locPool.concat(genPool);
    while (rumors.length < want && restPool.length) {
      const idx = d(restPool.length, hub) - 1;
      rumors.push(restPool.splice(idx, 1)[0]);
    }
    return rumors;
  }

  function generateTavern(hub, opts) {
    const o = opts || {};
    const nar = getNar();
    const locker = getLocker();
    const prev = o.keepLocked ? (o.prev || ui.activeTavern) : null;
    const tierCfg = TIERS[ui.tierId] || TIERS.modesta;
    const locCfg = LOCATIONS[ui.locId] || LOCATIONS.estrada;
    const seed = nar
      ? nar.normalizeSeed(o.seed || nar.makeSeed("TAVN"), "TAVN")
      : `TAVN-${Date.now().toString(36).slice(-4).toUpperCase()}`;
    const rng = nar ? nar.createRng(seed) : null;
    const tags = getTavernTags(tierCfg, locCfg);

    const resolveBlock = (key, fn) => {
      if (o.keepLocked && locker && prev) {
        return locker.resolveBlock(key, prev, fn);
      }
      return fn();
    };

    const name = resolveBlock("name", () =>
      withSeededRng(rng ? rng.fork("name") : null, () => `${pick(NAME_A, hub)} ${pick(NAME_B, hub)}`)
    );

    const keeper = resolveBlock("keeper", () =>
      withSeededRng(rng ? rng.fork("keeper") : null, () => {
        const kRng = rng ? rng.fork("keeper_name") : null;
        const built = nar && kRng ? nar.LEXICON.buildName(kRng, tags) : null;
        return {
          name: built ? built.full : `${pick(KEEPER_FIRST, hub)} ${pick(KEEPER_LAST, hub)}`,
          species: pickSpeciesName(hub),
          trait: pickCoherentText(KEEPER_TRAITS, rng ? rng.fork("keeper_tr") : null, tags, hub)
        };
      })
    );

    const moodObj = resolveBlock("mood", () => {
      const mRng = rng ? rng.fork("mood") : null;
      const sensory = buildSensoryAndSecret(mRng, tags);
      return {
        atmosphere: pickCoherentText(ATMOSPHERES, mRng ? mRng.fork("atm") : null, tags, hub),
        entertainment: pickCoherentText(ENTERTAINMENT, mRng ? mRng.fork("ent") : null, tags, hub),
        sensoryNote: sensory.sensoryNote,
        secretHook: sensory.secretHook
      };
    });

    const menuObj = resolveBlock("menu", () => ({
      dishes: withSeededRng(rng ? rng.fork("dishes") : null, () => buildDishMenu(tierCfg, hub)),
      drinks: withSeededRng(rng ? rng.fork("drinks") : null, () => buildDrinkMenu(tierCfg, hub))
    }));

    const rumors = resolveBlock("rumors", () =>
      withSeededRng(rng ? rng.fork("rumors") : null, () => buildRumorsList(locCfg.id, 5, hub))
    );

    ui.seed = seed;

    return {
      id: `tavn_${seed.toLowerCase().replace(/[^a-z0-9]/g, "")}_${Date.now().toString(36).slice(-3)}`,
      seed,
      tags,
      name,
      tierId: tierCfg.id,
      tierLabel: `${tierCfg.icon} ${tierCfg.label}`,
      locId: locCfg.id,
      locLabel: `${locCfg.icon} ${locCfg.label}`,
      keeper,
      mood: moodObj,
      atmosphere: moodObj.atmosphere,
      entertainment: moodObj.entertainment,
      sensoryNote: moodObj.sensoryNote,
      secretHook: moodObj.secretHook,
      rooms: tierCfg.rooms.map((r) => Object.assign({}, r)),
      menu: menuObj,
      dishes: menuObj.dishes,
      drinks: menuObj.drinks,
      rumors,
      notes: ""
    };
  }

  /* --------------------------------------------------------------------------
     3. AÇÕES DE MESA & PONTES CRUZADAS (BEBIDAS -> LOOT/LOJA, RUMOR -> ENCONTRO)
     -------------------------------------------------------------------------- */
  function buildDrinkInventoryPayload(drinkEntry) {
    return {
      name: drinkEntry.name,
      category: "consumable",
      subType: "alcoholic_drink",
      drinkId: drinkEntry.drinkId || null,
      alcoholGrade: drinkEntry.grade,
      saveDC: drinkEntry.saveDC,
      maturation: drinkEntry.maturation || "jovem",
      qty: 1,
      weightKg: drinkEntry.weightKg || 0.4,
      valuePo: drinkEntry.pricePo,
      containerId: "cont_cinto",
      desc: `[Grau ${drinkEntry.gradeRoman} • CD Embriaguez ${drinkEntry.saveDC}] EFEITO (${drinkEntry.duration}): ${drinkEntry.effect} | CONSEQUÊNCIA: ${drinkEntry.consequence}`
    };
  }

  function sendDrinkToLoot(tav, dr, hub) {
    const ger = getGeradores();
    if (!ger || typeof ger.sendToLoot !== "function") return;
    ger.sendToLoot({
      entries: [{
        uid: `lt_tv_${Date.now().toString(36)}_${d(9999, hub).toString(36)}`,
        included: true,
        kind: "drink",
        name: dr.name,
        subtitle: `Taverna ${tav.name} • Grau ${dr.gradeRoman} (TR CON CD ${dr.saveDC}) • ${fmtCoins(dr.pricePo)}`,
        desc: `EFEITO (${dr.duration}): ${dr.effect} | CONSEQUÊNCIA: ${dr.consequence}`,
        qty: 1,
        badge: `Grau ${dr.gradeRoman}`,
        badgeCls: "badge-gold",
        payload: buildDrinkInventoryPayload(dr)
      }],
      note: `${dr.name} (de ${tav.name}) adicionado ao Loot`,
      openTab: false
    }, hub);
  }

  function sendDrinkToShop(tav, dr, hub) {
    const ger = getGeradores();
    if (!ger || typeof ger.sendToShop !== "function") return;
    ger.sendToShop({
      item: {
        uid: dr.uid,
        id: dr.drinkId || dr.uid,
        name: dr.name,
        category: "cervejeiro",
        subType: `${dr.categoryLabel} • Grau ${dr.gradeRoman}`,
        rarity: dr.grade >= 5 ? "Raro" : (dr.grade >= 3 ? "Incomum" : "Comum"),
        valuePo: dr.pricePo,
        desc: `EFEITO (${dr.duration}): ${dr.effect}`,
        qty: 2,
        payload: buildDrinkInventoryPayload(dr)
      },
      openTab: false
    }, hub);
  }

  function sendRumorToEncounter(tav, rumorText, hub, rootRender) {
    const ger = getGeradores();
    const locCfg = LOCATIONS[tav.locId] || LOCATIONS.estrada;
    const terrainId = locCfg.terrainId || "planicie";
    if (ger && typeof ger.setSharedContext === "function") {
      ger.setSharedContext({ terrainId });
    }
    if (ger && typeof ger.switchGenerator === "function") {
      ger.switchGenerator("encontros");
    }
    hub.playSfx("page");
    hub.toast(`⚔️ Abrindo <strong>Encontros</strong> para o gancho: “${hub.esc(rumorText.slice(0, 85))}…”`, 4500);
    if (typeof rootRender === "function") rootRender();
  }

  function chargeHero(amountPo, prof, label, hub) {
    if (!prof) { hub.toast("⚠️ Selecione um personagem ativo no Capítulo 0."); return false; }
    const econ = getEcon();
    if (econ && typeof econ.spendMoney === "function") {
      const res = econ.spendMoney(amountPo, "po", { profile: prof, reason: "mestre:tavern", label });
      if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return false; }
      return true;
    }
    return true;
  }

  function serveOrBottleDrink(tav, drinkEntry, prof, hub, drinkNow) {
    if (!prof) { hub.toast("⚠️ Selecione um personagem ativo no Capítulo 0."); return; }
    if (!chargeHero(drinkEntry.pricePo, prof, `Taverna ${tav.name}: ${drinkEntry.name}`, hub)) return;

    const st = getStore();
    const cerv = getCervApi();
    const priceStr = fmtCoins(drinkEntry.pricePo);
    const spec = buildDrinkInventoryPayload(drinkEntry);

    const added = st ? st.addItemToInventory(spec, prof) : null;
    if (st) st.save("mestre:tavern-drink");

    if (drinkNow && cerv && typeof cerv.rollDrinkConsumption === "function" && added && added.item && drinkEntry.drinkId) {
      const res = cerv.rollDrinkConsumption(added.item.id, prof, { consumeDose: true });
      if (res && res.ok) {
        hub.playSfx(res.passed ? "herb" : "jam");
        hub.toast(`${hub.esc(res.summary)} (−${hub.esc(priceStr)})`, 5200);
        if (global.LIVRO_ALMA_SHELL) global.LIVRO_ALMA_SHELL.renderHeaderAndChrome();
        return;
      }
    }

    hub.playSfx("coin");
    if (global.LIVRO_ALMA_SHELL) global.LIVRO_ALMA_SHELL.renderHeaderAndChrome();
    hub.toast(
      drinkNow
        ? `🍻 <strong>${hub.esc(prof.character.name)}</strong> bebeu <strong>${hub.esc(drinkEntry.name)}</strong> por <strong>${hub.esc(priceStr)}</strong> (TR CON CD ${drinkEntry.saveDC})!`
        : `🎒 <strong>${hub.esc(drinkEntry.name)}</strong> comprado por <strong>${hub.esc(priceStr)}</strong> e guardado no Cinto!`
    );
  }

  function serveDishToHero(tav, dish, prof, hub) {
    if (!prof) { hub.toast("⚠️ Selecione um personagem ativo no Capítulo 0."); return; }
    if (!chargeHero(dish.pricePo, prof, `Taverna ${tav.name}: ${dish.name}`, hub)) return;
    hub.playSfx("coin");
    if (global.LIVRO_ALMA_SHELL) global.LIVRO_ALMA_SHELL.renderHeaderAndChrome();
    hub.toast(`🍲 <strong>${hub.esc(prof.character.name)}</strong> saboreou <strong>${hub.esc(dish.name)}</strong> (−${hub.esc(fmtCoins(dish.pricePo))})!`);
  }

  function bookRoomForHero(tav, room, prof, hub) {
    if (!prof) { hub.toast("⚠️ Selecione um personagem ativo no Capítulo 0."); return; }
    if (!chargeHero(room.pricePo, prof, `Hospedagem ${tav.name}: ${room.name}`, hub)) return;
    let timeMsg = "";
    if (ui.advanceRestOnStay) {
      const timeApi = getTime();
      if (timeApi && typeof timeApi.advanceHours === "function") {
        timeApi.advanceHours(8, { reason: `hospedagem:${tav.name}`, isTravel: false });
        timeMsg = " • ⏳ Relógio avançado +8h (pernoite)";
      }
    }
    hub.playSfx("unlock");
    if (global.LIVRO_ALMA_SHELL) global.LIVRO_ALMA_SHELL.renderHeaderAndChrome();
    hub.toast(`🛏️ <strong>${hub.esc(prof.character.name)}</strong> hospedou-se em <strong>${hub.esc(room.name)}</strong> (−${hub.esc(fmtCoins(room.pricePo))})${timeMsg}!`, 4500);
  }

  function emitTavernQr(tav, hub) {
    if (!global.LIVRO_ALMA_CLOUD || typeof global.LIVRO_ALMA_CLOUD.openGmQuickSendModal !== "function") {
      hub.toast("Envio online indisponível.");
      return;
    }
    const bodyLines = [
      `${tav.tierLabel} • ${tav.locLabel}`,
      `Taverneiro: ${tav.keeper.name} (${tav.keeper.species})`,
      "",
      "Hospedagem:",
      ...(tav.rooms || []).slice(0, 4).map((r) => `• ${r.name} — ${fmtCoins(r.pricePo)}`),
      "",
      "Pratos:",
      ...(tav.dishes || []).slice(0, 8).map((p) => `• ${p.name} — ${fmtCoins(p.pricePo)}`),
      "",
      "Bebidas:",
      ...(tav.drinks || []).slice(0, 6).map((dr) => `• ${dr.name} [G${dr.gradeRoman}] — ${fmtCoins(dr.pricePo)}`)
    ];
    global.LIVRO_ALMA_CLOUD.openGmQuickSendModal({
      lockedPayload: true,
      payloadType: "letter",
      title: `Taverna: ${tav.name}`,
      message: `Cardápio de ${tav.name}`,
      payload: {
        letter: {
          title: `Cardápio — ${tav.name}`,
          sender: tav.keeper.name,
          body: bodyLines.join("\n"),
          sealColor: "gold",
          sealMotif: "chalice"
        }
      }
    });
  }

  function emitRumorQr(tav, rumorText, hub) {
    if (!global.LIVRO_ALMA_CLOUD || typeof global.LIVRO_ALMA_CLOUD.openGmQuickSendModal !== "function") {
      hub.toast("Envio online indisponível.");
      return;
    }
    global.LIVRO_ALMA_CLOUD.openGmQuickSendModal({
      lockedPayload: true,
      payloadType: "letter",
      title: `Boato: ${tav.name}`,
      message: rumorText.slice(0, 120),
      payload: {
        letter: {
          title: `Boato ouvido em ${tav.name}`,
          sender: tav.keeper.name,
          body: rumorText,
          sealColor: "crimson",
          sealMotif: "quill"
        }
      }
    });
  }

  function copyTavernMenuText(tav, hub) {
    if (!tav) return;
    const lines = [
      `🍺 *${tav.name}* — ${tav.tierLabel} (${tav.locLabel})`,
      `🧙 Taverneiro: ${tav.keeper.name} (${tav.keeper.species})`,
      `🕯️ Clima: ${tav.atmosphere}`,
      `🎵 Entretenimento: ${tav.entertainment}`,
      ``,
      `🛏️ *Hospedagem:*`,
      ...(tav.rooms || []).map((r) => `• ${r.name} — ${fmtCoins(r.pricePo)}`),
      ``,
      `🍲 *Pratos do Dia (${tav.dishes.length}):*`,
      ...(tav.dishes || []).map((p) => `• ${p.name} — ${fmtCoins(p.pricePo)}`),
      ``,
      `🍻 *Carta de Bebidas (${tav.drinks.length}):*`,
      ...(tav.drinks || []).map((dr) => `• ${dr.icon} ${dr.name} [Grau ${dr.gradeRoman} • TR CON CD ${dr.saveDC}] — ${fmtCoins(dr.pricePo)}`)
    ];
    const txt = lines.join("\n");
    if (global.navigator && global.navigator.clipboard && typeof global.navigator.clipboard.writeText === "function") {
      global.navigator.clipboard.writeText(txt).then(() => {
        hub.playSfx("coin");
        hub.toast("📋 Cardápio completo da taverna copiado!");
      }).catch(() => hub.toast("⚠️ Não foi possível copiar automaticamente."));
    } else {
      hub.openExpandedModal(`📋 Cardápio — ${tav.name}`, `<textarea rows="12" style="width:100%;">${hub.esc(txt)}</textarea>`);
    }
  }

  function playTavernGame(gameId, hub, rootRender) {
    const bet = Math.max(0.1, Number(ui.betPo) || 5);
    const betStr = fmtCoins(bet);
    let msg = "";
    let totalLabel = "";

    if (gameId === "dados_dragao") {
      const p1 = d(6, hub), p2 = d(6, hub);
      const h1 = d(6, hub), h2 = d(6, hub);
      const pSum = p1 + p2, hSum = h1 + h2;
      const win = pSum > hSum;
      const draw = pSum === hSum;
      totalLabel = `${pSum} vs ${hSum}`;
      msg = `🎲 <strong>Dados do Dragão</strong> (${hub.esc(betStr)}): Jogador <strong>${pSum}</strong> [${p1}+${p2}] vs Casa <strong>${hSum}</strong> [${h1}+${h2}] → ${win ? `✅ GANHOU +${hub.esc(betStr)}!` : (draw ? "⚖️ Empate (aposta devolvida)" : `❌ Perdeu −${hub.esc(betStr)}`)}`;
      recordInDice({ label: "Jogo: Dados do Dragão", source: "Taverna", expression: "2d6 vs 2d6", total: totalLabel, breakdown: msg.replace(/<[^>]+>/g, "") });
    } else if (gameId === "braco_ferro") {
      const pR = d(20, hub), hR = d(20, hub);
      totalLabel = `d20=${pR} vs ${hR}`;
      msg = `💪 <strong>Queda de Braço</strong> (${hub.esc(betStr)}): Puro d20 Jogador <strong>${pR}</strong> (+FOR) vs Rival <strong>${hR}</strong> (+3) → some o modificador de FOR do herói para decidir!`;
      recordInDice({ label: "Jogo: Queda de Braço", source: "Taverna", expression: "1d20 vs 1d20+3", total: totalLabel, breakdown: `Jogador ${pR} (+FOR) vs Rival ${hR + 3}` });
    } else {
      const r = d(20, hub);
      const win = r >= 15;
      const jackpot = r === 20;
      totalLabel = `d20=${r}`;
      msg = `🪙 <strong>Poço da Sorte</strong> (${hub.esc(betStr)}): d20 = <strong>${r}</strong> → ${jackpot ? `🌟 20 NAT! Prêmio Triplo (+${hub.esc(fmtCoins(bet * 3))})!` : (win ? `✅ Ganhou o dobro (+${hub.esc(fmtCoins(bet * 2))})!` : `❌ Moeda perdida (−${hub.esc(betStr)})`)}`;
      recordInDice({ label: "Jogo: Poço da Sorte", source: "Taverna", expression: "1d20 (15+)", total: r, breakdown: jackpot ? "Prêmio Triplo!" : (win ? "Vitória 2×" : "Derrota"), isCrit: jackpot });
    }

    ui.gameLog.unshift({ time: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }), html: msg });
    if (ui.gameLog.length > 10) ui.gameLog.length = 10;
    hub.playSfx("dice");
    hub.toast(msg, 4500);
    rootRender();
  }

  function renderLockBtn(key) {
    const locker = getLocker();
    const locked = locker ? locker.isLocked(key) : false;
    return `
      <button type="button" class="la-nar-lock-btn ${locked ? "locked" : ""}" data-nar-lock="${key}" title="${locked ? "Destravar bloco para rerrolar" : "Travar bloco durante rerrolagens"}">
        ${ico(locked ? "lock" : "unlock", 13)}
        <span>${locked ? "Travado" : "Travar"}</span>
      </button>`;
  }

  /* --------------------------------------------------------------------------
     4. RENDER PRINCIPAL DO GERADOR DE TAVERNAS (v8.3.0 — SEMENTES, TAGS & LOCK)
     -------------------------------------------------------------------------- */
  function render(ctx) {
    const { prof, container, rootRender, hub } = ctx;
    const nar = getNar();
    const locker = getLocker();
    const lockCount = locker ? locker.count() : 0;
    const savedTaverns = getSavedTaverns();
    const tav = ui.activeTavern;
    const cerv = getCervApi();
    const ger = getGeradores();
    const intox = prof && cerv && typeof cerv.getIntoxicationState === "function" ? cerv.getIntoxicationState(prof) : null;
    const currentSeed = (tav && tav.seed) || ui.seed || "";

    container.innerHTML = `
      <div class="feature-card no-glossary" style="border-left-color:var(--gold); margin-bottom:0.6rem;">
        <div class="box-header" style="margin-bottom:0.35rem;">
          <div>
            <h3>${ico("mug", 18, "gold")} Gerador de Tavernas, Cardápios &amp; Hospedagem</h3>
            <div class="muted-note" style="font-size:0.77rem;">
              Integrado às <strong>50 Bebidas de Cervejeiro</strong>, coerência narrativa por região/padrão, placa pendurada procedural, <strong>8 Pratos do Dia</strong> e <strong>5 Rumores</strong> conectados aos Encontros e Lojas.
            </div>
          </div>
          <div class="inline-controls wrap">
            <button type="button" id="btn-tv-open-shop" class="btn btn-ink btn-sm" title="Abrir Gerador de Lojas para o mesmo assentamento">${ico("store", 14)} Loja Local</button>
            <button type="button" id="btn-tv-gen" class="btn btn-wax btn-sm">${ico("sparkle", 14)} Gerar Nova Taverna</button>
          </div>
        </div>

        <div class="la-gm-filter-stack" style="margin-bottom:0.4rem;">
          <div class="la-gm-filter-selects">
            <select id="tv-tier" title="Padrão da Taverna">
              ${Object.values(TIERS).map((t) => `<option value="${t.id}" ${ui.tierId === t.id ? "selected" : ""}>${hub.esc(t.label)}</option>`).join("")}
            </select>
            <select id="tv-loc" title="Localização">
              ${Object.values(LOCATIONS).map((l) => `<option value="${l.id}" ${ui.locId === l.id ? "selected" : ""}>${hub.esc(l.label)}</option>`).join("")}
            </select>
            <label class="check-pill" for="tv-rest-stay">
              <input type="checkbox" id="tv-rest-stay" ${ui.advanceRestOnStay ? "checked" : ""}>
              <span>Hospedar +8h</span>
            </label>
            ${intox ? `<span class="badge ${intox.stage.badgeClass}" title="Estado etílico do personagem ativo">${hub.esc(prof.character.name)}: ${hub.esc(intox.stage.name)}</span>` : ""}
          </div>
        </div>

        <div class="la-nar-toolbar" style="margin-bottom:0.35rem; padding:0.45rem 0.6rem;">
          <div class="la-nar-toolbar-row" style="align-items:center;">
            <label class="la-nar-field la-nar-seed-field" style="flex:0 1 220px;">
              <span class="la-nar-field-lbl">Semente Reprodutível</span>
              <div class="la-nar-seed-wrap">
                <input type="text" id="tv-seed-input" class="la-nar-seed-input tabular-nums" value="${hub.esc(currentSeed)}" maxlength="24" placeholder="EX: TAVN-7K4M" aria-label="Código de semente da taverna">
                <button type="button" id="btn-tv-apply-seed" class="btn btn-ink btn-sm" title="Carregar esta semente">${ico("check", 14)}</button>
              </div>
            </label>
            <div class="inline-controls wrap" style="margin-top:0.85rem;">
              <button type="button" id="btn-tv-reroll-unlocked" class="btn btn-gold btn-sm" title="Mantém os blocos travados e rerrola apenas os destravados">
                ${ico("refresh", 14)} Rerrolar Destravados${lockCount > 0 ? ` (${lockCount} trav.)` : ""}
              </button>
              ${lockCount > 0 ? `
                <button type="button" id="btn-tv-clear-locks" class="btn btn-ink btn-sm" title="Destravar todos os blocos">
                  ${ico("unlock", 14)} Destravar
                </button>` : ""}
            </div>
          </div>
        </div>

        ${savedTaverns.length ? `
          <div class="inline-controls wrap" style="margin-top:0.45rem; padding-top:0.45rem; border-top:1px dashed var(--border);">
            <span class="mini-label">${ico("bookmark", 13, "gold")} Tavernas Salvas (${savedTaverns.length}):</span>
            ${savedTaverns.map((st) => `
              <span class="inline-controls" style="gap:0.15rem;">
                <button type="button" class="btn btn-sm ${tav && tav.id === st.id ? "btn-gold" : "btn-ink"}" data-tv-load="${hub.esc(st.id)}">${hub.esc(st.name)}</button>
                <button type="button" class="btn btn-wax btn-sm" data-tv-del="${hub.esc(st.id)}" title="Apagar taverna salva">${ico("trash", 13)}</button>
              </span>`).join("")}
          </div>` : ""}
      </div>

      ${tav ? `
        <div class="gm-stat-panel">
          <!-- CABEÇALHO DA TAVERNA COM PLACA PROCEDURAL PENDURADA -->
          <div class="box-header no-glossary" style="margin-bottom:0.45rem; align-items:center;">
            <div style="display:flex; align-items:center; gap:0.65rem; flex:1; min-width:220px;">
              <div id="tv-sign-slot" style="flex-shrink:0;">${renderTavernSign(tav, 72)}</div>
              <div style="flex:1; min-width:160px;">
                <div class="inline-controls wrap" style="gap:0.35rem; align-items:center;">
                  <input type="text" id="tv-name-inp" value="${hub.esc(tav.name)}" style="font-size:1.05rem; font-weight:800; width:100%; max-width:320px;">
                  ${renderLockBtn("name")}
                </div>
                <div class="tag-list" style="margin-top:0.2rem;">
                  ${tav.seed ? `<span class="badge badge-steel tabular-nums">${hub.esc(tav.seed)}</span>` : ""}
                  <span class="badge badge-gold">${hub.esc(tav.tierLabel)}</span>
                  <span class="badge badge-ink">${hub.esc(tav.locLabel)}</span>
                  <span class="badge badge-emerald">${tav.drinks.length} bebidas • ${tav.dishes.length} pratos</span>
                </div>
              </div>
            </div>
            <div class="inline-controls wrap">
              <button type="button" id="btn-tv-copy" class="btn btn-ink btn-sm">${ico("copy", 14)} Cardápio</button>
              <button type="button" id="btn-tv-qr" class="btn btn-steel btn-sm">${ico("send", 14)} Enviar Online</button>
              <button type="button" id="btn-tv-save" class="btn btn-emerald btn-sm">${ico("bookmark", 14)} Salvar Taverna</button>
            </div>
          </div>

          <!-- TAVERNEIRO (COM RETRATO PROCEDURAL), ATMOSFERA & ENTRETENIMENTO -->
          <div class="feature-card" style="border-left-color:var(--steel); margin-bottom:0.55rem; font-size:0.81rem;">
            <div style="display:flex; align-items:flex-start; gap:0.6rem;">
              <div class="no-glossary" style="flex-shrink:0;">${renderKeeperPortrait(tav)}</div>
              <div style="min-width:0; flex:1;">
                <div class="box-header no-glossary" style="margin-bottom:0.15rem;">
                  <strong>${ico("npc", 14, "gold")} Taverneiro: ${hub.esc(tav.keeper.name)} (${hub.esc(tav.keeper.species)})</strong>
                  <div class="inline-controls wrap">
                    ${renderLockBtn("keeper")}
                    <button type="button" id="btn-tv-reroll-npc" class="btn btn-ink btn-sm">${ico("refresh", 13)} Taverneiro</button>
                    ${renderLockBtn("mood")}
                    <button type="button" id="btn-tv-reroll-mood" class="btn btn-ink btn-sm">${ico("refresh", 13)} Clima</button>
                  </div>
                </div>
                <div class="muted-note">${hub.esc(tav.keeper.trait)}</div>
                <div style="margin-top:0.25rem;"><strong>Clima:</strong> ${hub.esc(tav.atmosphere)}</div>
                <div style="margin-top:0.15rem;"><strong>Entretenimento:</strong> ${hub.esc(tav.entertainment)}</div>
                ${tav.sensoryNote ? `<div class="la-nar-player-banner" style="margin-top:0.35rem; padding:0.4rem 0.55rem;"><strong>Impressão Sensorial (Jogadores):</strong> ${hub.esc(tav.sensoryNote)}</div>` : ""}
                ${tav.secretHook ? `<div class="la-nar-gm-banner" style="margin-top:0.3rem; padding:0.4rem 0.55rem;"><strong>Segredo da Taverna (Mestre):</strong> ${hub.esc(tav.secretHook)}</div>` : ""}
              </div>
            </div>
          </div>

          <!-- COLUNAS: CARTA DE BEBIDAS (ESQUERDA) + HOSPEDAGEM, PRATOS, RUMORES & JOGOS (DIREITA) -->
          <div class="two-col-layout">
            <!-- CARTA DE BEBIDAS (50 BEBIDAS DE CERVEJEIRO + ARTE HiDPI) -->
            <div class="parchment-box">
              <div class="box-header no-glossary" style="margin-bottom:0.35rem;">
                <h4>${ico("mug", 15, "gold")} Carta de Bebidas (${tav.drinks.length})</h4>
                <div class="inline-controls">
                  ${renderLockBtn("menu")}
                  <button type="button" id="btn-tv-reroll-drinks" class="btn btn-ink btn-sm">${ico("refresh", 13)} Nova Carta</button>
                </div>
              </div>
              <div id="tv-drinks-list" style="display:flex; flex-direction:column; gap:0.4rem;">
                ${tav.drinks.map((dr, idx) => `
                  <div class="feature-card" style="border-left-color:${dr.grade >= 4 ? "var(--wax)" : (dr.grade >= 3 ? "var(--gold)" : "var(--emerald)")}; margin:0;">
                    <div class="box-header no-glossary" style="margin-bottom:0.15rem;">
                      <div class="inline-controls" style="gap:0.4rem; align-items:center;">
                        ${renderDrinkThumb(dr)}
                        <strong>${dr.icon} ${hub.esc(dr.name)}</strong>
                      </div>
                      <span class="badge badge-gold">${hub.esc(fmtCoins(dr.pricePo))}</span>
                    </div>
                    <div class="tag-list no-glossary" style="margin-bottom:0.2rem;">
                      <span class="badge badge-ink">Grau ${dr.gradeRoman} • TR CON CD ${dr.saveDC}</span>
                      <span class="tag-chip">${hub.esc(dr.categoryLabel)}</span>
                    </div>
                    <div style="font-size:0.76rem;">
                      <div><strong style="color:var(--emerald);">Efeito (${hub.esc(dr.duration)}):</strong> ${hub.esc(dr.effect)}</div>
                      <div style="margin-top:0.1rem;"><strong style="color:var(--wax);">Consequência:</strong> ${hub.esc(dr.consequence)}</div>
                    </div>
                    <div class="inline-controls wrap no-glossary" style="justify-content:flex-end; margin-top:0.3rem;">
                      ${prof ? `
                        <button type="button" class="btn btn-gold btn-sm" data-tv-drink-now="${idx}" title="Cobra ${hub.esc(fmtCoins(dr.pricePo))} e faz o herói beber na hora (TR CON + Embriaguez)">Servir &amp; Beber</button>
                        <button type="button" class="btn btn-emerald btn-sm" data-tv-drink-bag="${idx}" title="Cobra ${hub.esc(fmtCoins(dr.pricePo))} e adiciona ao Cinto">Levar</button>
                      ` : ""}
                      <button type="button" class="btn btn-ink btn-sm" data-tv-drink-loot="${idx}" title="Enviar esta garrafa ao Gerador de Loot">${ico("coins", 13)}</button>
                      <button type="button" class="btn btn-steel btn-sm" data-tv-drink-shop="${idx}" title="Adicionar esta bebida ao estoque da Loja ativa">${ico("store", 13)}</button>
                      <button type="button" class="btn btn-ink btn-sm" data-tv-drink-swap="${idx}" title="Trocar por outra das 50 bebidas">${ico("refresh", 13)}</button>
                    </div>
                  </div>`).join("")}
              </div>
            </div>

            <!-- HOSPEDAGEM, PRATOS (8), RUMORES (5) & JOGOS -->
            <div style="display:flex; flex-direction:column; gap:0.55rem;">
              <!-- HOSPEDAGEM -->
              <div class="parchment-box">
                <h4 class="no-glossary" style="margin-bottom:0.3rem;">Hospedagem &amp; Serviços</h4>
                <div style="display:flex; flex-direction:column; gap:0.3rem;">
                  ${tav.rooms.map((rm, idx) => `
                    <div class="vault-item" style="margin:0;">
                      <div style="flex:1; min-width:0;">
                        <strong>${hub.esc(rm.name)}</strong>
                        <div class="muted-note" style="font-size:0.74rem;">${hub.esc(rm.desc)}</div>
                      </div>
                      <div class="inline-controls no-glossary">
                        ${prof
                          ? `<button type="button" class="btn btn-emerald btn-sm" data-tv-room="${idx}">${hub.esc(fmtCoins(rm.pricePo))}</button>`
                          : `<span class="badge badge-gold">${hub.esc(fmtCoins(rm.pricePo))}</span>`}
                      </div>
                    </div>`).join("")}
                </div>
              </div>

              <!-- PRATOS DO DIA (8) COM ARTE HiDPI -->
              <div class="parchment-box">
                <div class="box-header no-glossary" style="margin-bottom:0.3rem;">
                  <h4>Pratos do Dia (${tav.dishes.length})</h4>
                  <button type="button" id="btn-tv-reroll-dishes" class="btn btn-ink btn-sm">${ico("refresh", 13)} Novo Menu</button>
                </div>
                <div style="display:flex; flex-direction:column; gap:0.3rem;">
                  ${tav.dishes.map((p, idx) => `
                    <div class="vault-item" style="margin:0; gap:0.45rem;">
                      <div style="display:flex; align-items:center; gap:0.45rem; flex:1; min-width:0;">
                        <div class="no-glossary" style="flex-shrink:0;">${renderDishThumb(p, tav.tierId)}</div>
                        <div style="flex:1; min-width:0;">
                          <strong>${hub.esc(p.name)}</strong>
                          <div class="muted-note" style="font-size:0.74rem;">${hub.esc(p.desc)}</div>
                        </div>
                      </div>
                      <div class="inline-controls no-glossary">
                        ${prof
                          ? `<button type="button" class="btn btn-gold btn-sm" data-tv-dish="${idx}">${hub.esc(fmtCoins(p.pricePo))}</button>`
                          : `<span class="badge badge-gold">${hub.esc(fmtCoins(p.pricePo))}</span>`}
                      </div>
                    </div>`).join("")}
                </div>
              </div>

              <!-- RUMORES & GANCHOS (5) — INTEGRADOS A ENCONTROS, SELO DE CERA & QR -->
              <div class="parchment-box">
                <div class="box-header no-glossary" style="margin-bottom:0.25rem;">
                  <div class="inline-controls" style="gap:0.35rem; align-items:center;">
                    ${renderRumorWaxSeal(tav)}
                    <h4>Rumores &amp; Ganchos (${tav.rumors.length})</h4>
                  </div>
                  <div class="inline-controls wrap">
                    ${renderLockBtn("rumors")}
                    <button type="button" id="btn-tv-reroll-rumors" class="btn btn-ink btn-sm" title="Sortear 5 novos rumores">${ico("refresh", 13)} 5 Novos</button>
                    <button type="button" id="btn-tv-new-rumor" class="btn btn-ink btn-sm">+1</button>
                  </div>
                </div>
                <div style="display:flex; flex-direction:column; gap:0.32rem;">
                  ${tav.rumors.map((r, idx) => `
                    <div class="feature-card" style="border-left-color:var(--arcane); margin:0; font-size:0.78rem;">
                      <div style="display:flex; justify-content:space-between; gap:0.35rem; align-items:flex-start;">
                        <span><strong>#${idx + 1}.</strong> “${hub.esc(r)}”</span>
                        <div class="inline-controls no-glossary" style="flex-shrink:0;">
                          <button type="button" class="btn btn-wax btn-sm" data-tv-rumor-enc="${idx}" title="Abrir Gerador de Encontros para este gancho">${ico("swords", 13)}</button>
                          <button type="button" class="btn btn-ink btn-sm" data-tv-rumor-qr="${idx}" title="Enviar este boato via QR">${ico("qr", 13)}</button>
                        </div>
                      </div>
                    </div>`).join("")}
                </div>
              </div>

              <!-- JOGOS DE APOSTAS -->
              <div class="parchment-box no-glossary">
                <div class="box-header" style="margin-bottom:0.25rem;">
                  <h4>🎲 Jogos de Taverna &amp; Apostas</h4>
                  <label class="inline-field" style="font-size:0.76rem;">Aposta (${hub.esc(fmtCoins(ui.betPo))}):
                    <input type="number" id="tv-bet-inp" min="0.1" max="500" step="0.5" value="${ui.betPo}" style="width:72px;">
                  </label>
                </div>
                <div class="inline-controls wrap">
                  <button type="button" class="btn btn-gold btn-sm" data-tv-game="dados_dragao">🎲 Dados do Dragão (2d6)</button>
                  <button type="button" class="btn btn-ink btn-sm" data-tv-game="braco_ferro">💪 Queda de Braço</button>
                  <button type="button" class="btn btn-arcane btn-sm" data-tv-game="poco_sorte">🪙 Poço da Sorte (15+)</button>
                </div>
                ${ui.gameLog.length ? `
                  <div class="combat-log" style="margin-top:0.35rem;">
                    ${ui.gameLog.map((e) => `<div class="log-entry"><small class="muted-note">[${e.time}]</small> ${e.html}</div>`).join("")}
                  </div>` : ""}
              </div>
            </div>
          </div>
        </div>
      ` : `
        <div class="feature-card no-glossary" style="border-left-color:var(--gold); text-align:center; padding:1.1rem;">
          <p class="muted-note" style="margin:0;">Escolha o <strong>Padrão da Taverna</strong> e a <strong>Localização</strong> acima e clique em <strong>🎲 Gerar Nova Taverna</strong> para montar a carta de bebidas (50 Bebidas de Cervejeiro), hospedagem, 8 pratos do dia e 5 ganchos de aventura.</p>
        </div>`}
    `;

    container.querySelector("#tv-tier").onchange = (e) => { ui.tierId = e.target.value; };
    container.querySelector("#tv-loc").onchange = (e) => { ui.locId = e.target.value; };
    container.querySelector("#tv-rest-stay").onchange = (e) => { ui.advanceRestOnStay = e.target.checked; };

    container.querySelector("#btn-tv-open-shop").onclick = () => {
      if (ger && typeof ger.switchGenerator === "function") ger.switchGenerator("lojas");
      hub.playSfx("page");
      rootRender();
    };

    const triggerGen = (genOpts) => {
      ui.activeTavern = generateTavern(hub, genOpts);
      recordInDice({
        label: `Taverna Gerada: ${ui.activeTavern.name}`,
        source: "Gerador de Tavernas",
        expression: `${ui.activeTavern.seed || ""} • ${ui.activeTavern.tierLabel}`,
        total: `${ui.activeTavern.drinks.length} beb. • ${ui.activeTavern.dishes.length} pratos`,
        breakdown: `${ui.activeTavern.locLabel} • Taverneiro: ${ui.activeTavern.keeper.name} (${ui.activeTavern.keeper.species})`
      });
      hub.playSfx("coin");
      rootRender();
    };

    container.querySelector("#btn-tv-gen").onclick = () => {
      if (locker) locker.clear();
      triggerGen({ keepLocked: false });
    };

    const seedInput = container.querySelector("#tv-seed-input");
    const applySeedBtn = container.querySelector("#btn-tv-apply-seed");
    const runSeedLoad = () => {
      if (!seedInput) return;
      if (locker) locker.clear();
      triggerGen({ seed: seedInput.value, keepLocked: false });
    };
    if (applySeedBtn) applySeedBtn.onclick = runSeedLoad;
    if (seedInput) {
      seedInput.onkeydown = (ev) => {
        if (ev.key === "Enter") { ev.preventDefault(); runSeedLoad(); }
      };
    }

    const rerollUnlockedBtn = container.querySelector("#btn-tv-reroll-unlocked");
    if (rerollUnlockedBtn) {
      rerollUnlockedBtn.onclick = () => triggerGen({ keepLocked: true, prev: ui.activeTavern });
    }

    const clearLocksBtn = container.querySelector("#btn-tv-clear-locks");
    if (clearLocksBtn && locker) {
      clearLocksBtn.onclick = () => {
        locker.clear();
        hub.playSfx("click");
        rootRender();
      };
    }

    if (nar && locker) {
      nar.bindLockButtons(container, locker, () => {
        hub.playSfx("click");
        rootRender();
      });
    }

    container.querySelectorAll("[data-tv-load]").forEach((b) => {
      b.onclick = () => {
        const hit = savedTaverns.find((x) => x.id === b.dataset.tvLoad);
        if (hit) {
          ui.activeTavern = JSON.parse(JSON.stringify(hit));
          hub.playSfx("page");
          rootRender();
        }
      };
    });

    container.querySelectorAll("[data-tv-del]").forEach((b) => {
      b.onclick = () => {
        deleteSavedTavern(b.dataset.tvDel);
        if (ui.activeTavern && ui.activeTavern.id === b.dataset.tvDel) ui.activeTavern = null;
        hub.playSfx("click");
        hub.toast("🗑️ Taverna removida do acervo salvo.");
        rootRender();
      };
    });

    if (!tav) return;

    const nameInp = container.querySelector("#tv-name-inp");
    if (nameInp) {
      nameInp.oninput = (e) => {
        tav.name = e.target.value;
        const signSlot = container.querySelector("#tv-sign-slot");
        if (signSlot) signSlot.innerHTML = renderTavernSign(tav, 72);
      };
    }

    container.querySelector("#btn-tv-copy").onclick = () => copyTavernMenuText(tav, hub);
    container.querySelector("#btn-tv-qr").onclick = () => emitTavernQr(tav, hub);
    container.querySelector("#btn-tv-save").onclick = () => {
      const saved = saveTavernToCampaign(tav);
      if (saved) {
        ui.activeTavern.id = saved.id;
        hub.playSfx("unlock");
        hub.toast(`💾 Taverna <strong>${hub.esc(tav.name)}</strong> salva na campanha (incluída no Backup .json)!`);
        rootRender();
      }
    };

    container.querySelector("#btn-tv-reroll-npc").onclick = () => {
      tav.keeper = {
        name: `${pick(KEEPER_FIRST, hub)} ${pick(KEEPER_LAST, hub)}`,
        species: pickSpeciesName(hub),
        trait: pick(KEEPER_TRAITS, hub)
      };
      hub.playSfx("dice");
      rootRender();
    };

    container.querySelector("#btn-tv-reroll-mood").onclick = () => {
      const tags = tav.tags || getTavernTags(TIERS[tav.tierId] || TIERS.modesta, LOCATIONS[tav.locId] || LOCATIONS.estrada);
      const r = nar ? nar.createRng(nar.makeSeed("MOOD")) : null;
      const sens = buildSensoryAndSecret(r, tags);
      tav.atmosphere = pickCoherentText(ATMOSPHERES, r ? r.fork("atm") : null, tags, hub);
      tav.entertainment = pickCoherentText(ENTERTAINMENT, r ? r.fork("ent") : null, tags, hub);
      tav.sensoryNote = sens.sensoryNote;
      tav.secretHook = sens.secretHook;
      tav.mood = { atmosphere: tav.atmosphere, entertainment: tav.entertainment, sensoryNote: tav.sensoryNote, secretHook: tav.secretHook };
      hub.playSfx("dice");
      rootRender();
    };

    container.querySelector("#btn-tv-reroll-drinks").onclick = () => {
      const tierCfg = TIERS[tav.tierId] || TIERS.modesta;
      tav.drinks = buildDrinkMenu(tierCfg, hub);
      if (tav.menu) tav.menu.drinks = tav.drinks;
      hub.playSfx("dice");
      rootRender();
    };

    container.querySelector("#btn-tv-reroll-dishes").onclick = () => {
      const tierCfg = TIERS[tav.tierId] || TIERS.modesta;
      tav.dishes = buildDishMenu(tierCfg, hub);
      if (tav.menu) tav.menu.dishes = tav.dishes;
      hub.playSfx("dice");
      rootRender();
    };

    container.querySelectorAll("[data-tv-drink-now]").forEach((b) => {
      b.onclick = () => {
        const dr = tav.drinks[parseInt(b.dataset.tvDrinkNow, 10)];
        if (dr) { serveOrBottleDrink(tav, dr, prof, hub, true); rootRender(); }
      };
    });
    container.querySelectorAll("[data-tv-drink-bag]").forEach((b) => {
      b.onclick = () => {
        const dr = tav.drinks[parseInt(b.dataset.tvDrinkBag, 10)];
        if (dr) { serveOrBottleDrink(tav, dr, prof, hub, false); rootRender(); }
      };
    });
    container.querySelectorAll("[data-tv-drink-loot]").forEach((b) => {
      b.onclick = () => {
        const dr = tav.drinks[parseInt(b.dataset.tvDrinkLoot, 10)];
        if (dr) sendDrinkToLoot(tav, dr, hub);
      };
    });
    container.querySelectorAll("[data-tv-drink-shop]").forEach((b) => {
      b.onclick = () => {
        const dr = tav.drinks[parseInt(b.dataset.tvDrinkShop, 10)];
        if (dr) sendDrinkToShop(tav, dr, hub);
      };
    });
    container.querySelectorAll("[data-tv-drink-swap]").forEach((b) => {
      b.onclick = () => {
        const idx = parseInt(b.dataset.tvDrinkSwap, 10);
        const tierCfg = TIERS[tav.tierId] || TIERS.modesta;
        if (cerv && Array.isArray(cerv.LIST) && cerv.LIST.length) {
          const elig = cerv.LIST.filter((x) => x.grade >= tierCfg.minGrade && x.grade <= tierCfg.maxGrade);
          const cand = pick(elig.length ? elig : cerv.LIST, hub);
          if (cand) tav.drinks[idx] = buildDrinkMenuEntry(cand, tierCfg, hub);
        }
        hub.playSfx("dice");
        rootRender();
      };
    });

    container.querySelectorAll("[data-tv-room]").forEach((b) => {
      b.onclick = () => {
        const rm = tav.rooms[parseInt(b.dataset.tvRoom, 10)];
        if (rm) bookRoomForHero(tav, rm, prof, hub);
      };
    });
    container.querySelectorAll("[data-tv-dish]").forEach((b) => {
      b.onclick = () => {
        const dish = tav.dishes[parseInt(b.dataset.tvDish, 10)];
        if (dish) serveDishToHero(tav, dish, prof, hub);
      };
    });

    container.querySelector("#btn-tv-reroll-rumors").onclick = () => {
      tav.rumors = buildRumorsList(tav.locId, 5, hub);
      hub.playSfx("page");
      rootRender();
    };
    container.querySelector("#btn-tv-new-rumor").onclick = () => {
      const pool = (RUMORS_BY_LOC[tav.locId] || []).concat(GENERIC_RUMORS).filter((r) => !tav.rumors.includes(r));
      const next = pick(pool.length ? pool : GENERIC_RUMORS, hub);
      if (next) {
        tav.rumors.unshift(next);
        if (tav.rumors.length > 8) tav.rumors.length = 8;
      }
      hub.playSfx("page");
      rootRender();
    };
    container.querySelectorAll("[data-tv-rumor-enc]").forEach((b) => {
      b.onclick = () => {
        const txt = tav.rumors[parseInt(b.dataset.tvRumorEnc, 10)];
        if (txt) sendRumorToEncounter(tav, txt, hub, rootRender);
      };
    });
    container.querySelectorAll("[data-tv-rumor-qr]").forEach((b) => {
      b.onclick = () => {
        const txt = tav.rumors[parseInt(b.dataset.tvRumorQr, 10)];
        if (txt) emitRumorQr(tav, txt, hub);
      };
    });

    const betInp = container.querySelector("#tv-bet-inp");
    if (betInp) betInp.onchange = (e) => { ui.betPo = Math.max(0.1, Number(e.target.value) || 5); rootRender(); };
    container.querySelectorAll("[data-tv-game]").forEach((b) => {
      b.onclick = () => playTavernGame(b.dataset.tvGame, hub, rootRender);
    });

    enhanceScope(container.querySelector("#tv-drinks-list"), hub);
  }

  const API = {
    VERSION: "8.3.0",
    TIERS,
    LOCATIONS,
    fmtCoins,
    preparePreset,
    getSavedTaverns,
    getSavedCount: () => getSavedTaverns().length,
    saveTavernToCampaign,
    deleteSavedTavern,
    generateTavern,
    render
  };

  global.LIVRO_ALMA_GEN_TAVERNAS = API;
  if (global.LIVRO_ALMA_MESTRE_GERADORES && typeof global.LIVRO_ALMA_MESTRE_GERADORES.registerGenerator === "function") {
    global.LIVRO_ALMA_MESTRE_GERADORES.registerGenerator("tavernas", API);
  }
})(window);
