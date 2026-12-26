/* ============================================================================
   LIVRO DA ALMA v7.0 — LOTE 8, ENTREGA 8.12: ITENS MÁGICOS TREVAS / ARKANUM
   Lote 12 (Orbe de Transcurso até Poção de Controle de Humanos — 38 Itens)
   Arquivo: data/itens-magicos/trevas-lote-12.js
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
      packId: "trevas_lote_12",
      priceFixed: true,
      attunement: false,
      cursed: false,
      isConsumable: false,
      weightKg: 0.35
    }, cfg);
  }

  const TREVAS_LOTE_12 = [
    /* ===================== ORBES (PARTE 2), OSSO & OVOS ===================== */
    trv({
      id: "trv_orbe_transcurso",
      name: "Orbe de Transcurso de Arkbasthos",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      valuePo: 1200,
      weightKg: 0.4,
      isConsumable: true,
      unidentifiedName: "Esfera de Pedra Cinzenta Envolta em Tiras de Couro",
      surfaceDesc: "Criada pelo feiticeiro Petro Arkbasthos; vibra com um som surdo de rocha rachando ao ser segurada.",
      effect: "Ação (consumível; arremesso até 12 m): ao atingir qualquer superfície NÃO-MÁGICA de madeira, terra, tijolo ou pedra (não penetra metal), desintegra instantaneamente um túnel permanente de 1,5 m de diâmetro por 1,5 m de profundidade (ou no piso/teto mais próximo se arremessada no vazio), podendo comprometer a estabilidade estrutural de muros finos."
    }),
    trv({
      id: "trv_orbe_fogo",
      name: "Orbe Incendiária do Fogo",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "armaments"],
      valuePo: 1400,
      weightKg: 0.35,
      isConsumable: true,
      unidentifiedName: "Esfera de Vidro Rubro-Alaranjado com Chamas Internas",
      surfaceDesc: "Temida por bibliotecários e magos; uma pequena chama gira inquietamente sob o vidro fino.",
      effect: "Ação (consumível; arremesso até 15 m; risco de quebrar se sofrer impacto brutal na mochila): explode em chamas mágicas persistentes num raio de 4,5 metros (2 m a 7 m conforme o diâmetro) por 1 minuto. Criaturas na área sofrem 3d6 de dano de Fogo inicial (TR DES CD 15 metade) e 1d6 de dano de Fogo mágico no início de cada turno enquanto permanecerem nas chamas (incendeia materiais combustíveis e resiste à água comum)."
    }),
    trv({
      id: "trv_orbe_silencio",
      name: "Orbe do Silêncio",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      valuePo: 200,
      weightKg: 0.3,
      isConsumable: true,
      unidentifiedName: "Esfera de Vidro Azulado Que Não Faz Ruído ao Bater",
      surfaceDesc: "Orbe translúcida azul-gelo cujos estalos parecem abafados mesmo contra pedra.",
      effect: "Ação (consumível; arremesso até 15 m): ao quebrar-se, cria uma zona imóvel da magia Silêncio com 9 metros de raio que dura 30 minutos inteiros (sem Concentração). Nenhum som é criado ou ouvido na área, impedindo conjurações com componente Verbal (se quebrar sobre um objeto móvel, o silêncio permanece fixo no ponto onde o objeto estava)."
    }),
    trv({
      id: "trv_orbe_santificada",
      name: "Orbe Santificada",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["relics"],
      attunement: true,
      valuePo: 3600,
      weightKg: 0.4,
      unidentifiedName: "Ovo de Prata Polida com Cruz Dourada Gravada",
      surfaceDesc: "Relíquia ovalada fria e serena que brilha em luz branca diante da presença de cadáveres animados.",
      effect: "Enquanto você portar esta orbe consigo, nenhum Morto-Vivo ou Espírito consegue aproximar-se a menos de 4,5 metros de você a menos que passe em um TR de Sabedoria CD 17 (se passar, pode avançar por 1 rodada). Qualquer Morto-Vivo que toque diretamente a orbe (ou seja atingido por ela em ataque improvisado) sofre 2d6 de dano Radiante imediato sem direito a Teste de Resistência."
    }),
    trv({
      id: "trv_osso_sorte",
      name: "Osso da Sorte Cigano",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements", "relics"],
      valuePo: 150,
      weightKg: 0.05,
      isConsumable: true,
      unidentifiedName: "Pequeno Osso de Ave Bifurcado Envolto em Fita Vermelha",
      surfaceDesc: "Encantado por magia cigana simples; duas pessoas devem segurar as pontas opostas e puxar juntas.",
      effect: "Ação (consumível; exige 2 criaturas puxando em disputa): o osso parte-se em dois pedaços desiguais (role 1d2 para definir o vencedor). Quem ficar com a parte maior ganha Sorte por 1d4 dias (recebe 1 dado de Inspiração Heroica/rerrolagem gratuita por dia em qualquer d20). Na variante maldita (20% de chance), o perdedor sofre Azar pela mesma duração (o Mestre pode impor Desvantagem em 1 teste por dia)."
    }),
    trv({
      id: "trv_ovo_fenix",
      name: "Ovo da Fênix (Branco de Heliópolis / Negro das Cinzas)",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["relics", "arcana"],
      attunement: true,
      valuePo: 0,
      weightKg: 2.5,
      unidentifiedName: "Ovo Monumental de Casca Branca Radiante ou Negra Incandescente",
      surfaceDesc: "Relíquia solar egípcia-etíope cuja casca pulsa com calor vivo e atrai bandos de aves à distância.",
      effect: "ARTEFATO MITOLÓGICO. Enquanto portar o Ovo Branco de Heliópolis, você recebe Imunidade a Fogo, regenera 5 PV/minuto e 1×/amanhecer conjura Curar Ferimentos em Massa (5º círculo) ou Revivificar sem custo material (entregá-lo ao Templo Solar atrai a bênção permanente de uma Fênix). O Ovo Negro, quando exposto a uma grande pira flamejante, eclode em 1 minuto fazendo renascer uma Fênix Lendária das cinzas!"
    }),
    trv({
      id: "trv_ovo_emesh",
      name: "Ovo de Emesh (Fecundidade Babilônica)",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["relics"],
      valuePo: 2400,
      weightKg: 1.5,
      unidentifiedName: "Ovo de Pedra Branca Pintado em Vermelho e Negro",
      surfaceDesc: "Relíquia agrária da antiga Babilônia que exala odor de terra fértil molhada pela chuva.",
      effect: "Quando enterrado por um sacerdote ou druida no centro de uma lavoura ou jardim no primeiro dia da estação quente (permanecendo sob o solo até a colheita), multiplica por 3 a produção agrícola em um raio de 1 km, protege as plantações contra pragas comuns e faz crescer 1d4 Ramos Herbais raros adicionais nas bordas do campo."
    }),
    trv({
      id: "trv_ovos_dinossauro",
      name: "Ovo de Dinossauro de Justin Jussirac",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      valuePo: 15000,
      weightKg: 6,
      isConsumable: true,
      unidentifiedName: "Ovo Grande de Casca Dura e Manchada com Calor Interno",
      surfaceDesc: "Contrabandeado do mundo subterrâneo criado pelo alquimista Justin Jussirac a partir de ossos primordiais.",
      effect: "Quando chocado por calor intenso ou quebrado com o ritual de despertar (1 minuto, consumível), eclode uma besta pré-histórica estéril (Tricerátops, Alossauro, Velociraptor, Estegossauro, Pteranodonte ou Tiranossauro — ficha do Bestiário) que atinge tamanho adulto em 10 minutos! A criatura vive por décadas, mas age segundo seu instinto selvagem (Sabedoria — Adestrar Animais CD 18 nos primeiros minutos para criar vínculo com o primeiro rosto que vê)."
    }),
    trv({
      id: "trv_ovos_transformacao",
      name: "Ovos de Transformação (Estojo com 3)",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements", "arcana"],
      valuePo: 200,
      weightKg: 0.3,
      isConsumable: true,
      unidentifiedName: "Três Ovos Comuns de Galinha com Símbolo Minúsculo na Casca",
      surfaceDesc: "Aparentam ovos frescos vulgares até que a palavra de comando os faça vibrar na palma da mão.",
      effect: "Ação (consome 1 ovo; arremesso até 9 m): pronunciando a palavra de comando ao quebrar o ovo, uma besta adulta emerge instantaneamente no ponto de impacto (sorteie 1d6: Crocodilo, Aranha Gigante, Serpente Constritora, Escorpião Gigante, Águia Gigante ou Condor/Abutre Gigante). O animal age como besta comum (não desaparece após o combate — permanece vivo por 8 dias antes de virar casca e pó)."
    }),

    /* ===================== PALETAS, PAPAGAIO, PAPÉIS & PEDRAS ===================== */
    trv({
      id: "trv_paleta_pintura",
      name: "Paleta de Pintura Mágica (Renascença)",
      rarity: "Comum",
      itemType: "Item Maravilhoso",
      themes: ["implements", "arcana"],
      valuePo: 100,
      weightKg: 0.4,
      unidentifiedName: "Paleta de Madeira de Nogueira com Pigmentos Sempre Frescos",
      surfaceDesc: "Pesquisada por magos renascentistas; produz e mistura cores vibrantes sem jamais secar ou acabar.",
      effect: "Produz infinitamente qualquer cor ou pigmento mundano desejado (incluindo dourado e lápis-lazúli). Na variante Paleta do Artista, concede proficiência (ou +3 / Vantagem se já proficiente) em Ferramentas de Pintor e dobra o valor comercial de quadros concluídos integralmente com ela."
    }),
    trv({
      id: "trv_paleta_criativa",
      name: "Paleta Criativa (Escultura de Tinta)",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      attunement: true,
      valuePo: 24000,
      weightKg: 0.6,
      unidentifiedName: "Paleta Ornamentada com Pincéis Que Deixam Traços no Ar",
      surfaceDesc: "Ao mover o pincel no ar vazio, fios de tinta luminosa permanecem flutuando formando contornos sólidos.",
      effect: "3 cargas (recupera 1d3 ao amanhecer): gastando 1 carga e pintando no ar por 1 minuto (10 min sem proficiência em Pintura; 1 minuto na variante Mágica Criativa), você materializa 1 objeto mundano real de até 250 kg e valor até 100 po (ponte, porta, escada, barco, arma comum, carroça) que dura 24 horas antes de dissolver-se em tinta seca. Variante Lendária (Paleta Mística, 90.000 po): permite pintar também Bestas vivas de ND até 4 (nunca humanoides) por 24h!"
    }),
    trv({
      id: "trv_papagaio_cristal",
      name: "Papagaio de Cristal",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      attunement: true,
      valuePo: 3000,
      weightKg: 1.5,
      unidentifiedName: "Escultura Articulada de Papagaio em Cristal Multifacetado",
      surfaceDesc: "Constructo delicado que inclina a cabeça com curiosidade e imita vozes com clareza cristalina.",
      effect: "Constructo companheiro leal (Tamanho Miúdo, CA 15, 20 PV, Voo 15 m, INT 10; imune a Veneno e Psíquico). O papagaio grava e reproduz perfeitamente qualquer fala ou som que ouvir (até 10 minutos de memória), distingue conversas importantes de ruído banal, atua como mensageiro aéreo em até 15 km e auxilia o dono concedendo Vantagem em 1 teste de Percepção ou Investigação por Descanso Curto."
    }),
    trv({
      id: "trv_papel_traducao",
      name: "Papiros de Tradução (Par)",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      valuePo: 350,
      weightKg: 0.1,
      unidentifiedName: "Par de Folhas de Papiro Impecável com Molduras Idênticas",
      surfaceDesc: "Duas folhas finas que aquecem levemente quando tinta fresca toca qualquer uma delas.",
      effect: "Vinculados a 1 idioma específico do criador (ex.: Comum, Élfico, Dracônico, Latim ou Grego). Qualquer texto escrito ou copiado em um dos papiros aparece traduzido na segunda folha após 1 minuto e permanece legível por mais 1 minuto antes de ambos os papiros se apagarem completamente (se ambas as folhas forem escritas ao mesmo tempo, as mensagens se anulam)."
    }),
    trv({
      id: "trv_papel_transcricao",
      name: "Papéis de Transcrição (Par)",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      valuePo: 400,
      weightKg: 0.1,
      unidentifiedName: "Par de Pergaminhos Grandes Semelhantes ao Toque",
      surfaceDesc: "Duas folhas encantadas em conjunto cujas marcas nunca somem depois de secas.",
      effect: "Tudo o que for escrito ou desenhado em uma das folhas surge instantaneamente na folha-irmã a qualquer distância no mesmo Plano de Existência (variante Rara Planar, 2.400 po: funciona entre o Plano Material, Feywild e Plano Etéreo; variante Muito Rara Interplanar, 12.000 po: atravessa qualquer plano). A tinta não se apaga (uso limitado ao espaço livre das folhas), e destruir uma folha destrói imediatamente a outra."
    }),
    trv({
      id: "trv_pedra_estimacao",
      name: "Pedra de Estimação",
      rarity: "Comum",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      valuePo: 100,
      weightKg: 2,
      unidentifiedName: "Seixo Redondo Polido Que Rola Sozinho Atrás do Dono",
      surfaceDesc: "Pedra lisa do tamanho de um punho (ou de um gato na variante grande) que parece brincar quando chamada.",
      effect: "Constructo companheiro leal e inofensivo à primeira vista (Tamanho Miúdo/Pequeno, CA 16, 18 PV, desl. 9 m rolando). Segue seu dono como um cãozinho fiel e o defende em combate usando sua Ação Bônus: arremessa-se contra 1 inimigo a até 6 m (+5 ataque; 1d4+2 Concussão se pequena, ou 1d6+2 se grande), rolando de volta após o golpe."
    }),
    trv({
      id: "trv_pedra_poco",
      name: "Pedra do Poço (Pérola dos Oásis)",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["relics", "implements"],
      valuePo: 4000,
      weightKg: 0.1,
      unidentifiedName: "Grande Pérola Negra de Brilho Úmido e Profundo",
      surfaceDesc: "Relíquia disputada a peso de ouro por sultões e tribos beduínas no deserto.",
      effect: "Quando jogada no fundo de qualquer poço ou cisterna de pelo menos 10 metros de profundidade contendo ao menos um palmo de água, a pérola enche magicamente o poço até a metade da altura com água cristalina, doce e sempre fresca — repondo automaticamente toda água retirada para sustentar um oásis ou vila inteira indefinidamente enquanto a pérola lá permanecer."
    }),
    trv({
      id: "trv_pedra_filosofal",
      name: "Pedra Filosofal",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      attunement: "Requer Sintonização exclusiva pelo Alquimista que a sintetizou",
      valuePo: 0,
      weightKg: 0.5,
      unidentifiedName: "Pedra Rubro-Dourada Luminosa Que Parece Comum em Mãos Alheias",
      surfaceDesc: "O auge absoluto da Grande Obra alquímica; para qualquer pessoa além de seu criador, parece um seixo sem magia.",
      effect: "ARTEFATO PESSOAL (inerte para qualquer pessoa exceto o criador). Enquanto mantida pelo criador: (1) Concede Imortalidade (não envelhece e é imune a doenças e venenos); (2) 1×/amanhecer (1 hora), transmuta até 25 kg de chumbo ou ferro em ouro puro (ou cria 1 dose de Elixir da Vida que cura 100% PV e remove maldições/exaustão); (3) Eleva Inteligência e Sabedoria em +2 (até 24) e dobra a velocidade de criação de qualquer poção ou item mágico."
    }),

    /* ===================== PELES, PENA, PENTAGRAMAS, PIANOS & PILÃO ===================== */
    trv({
      id: "trv_pele_dragao",
      name: "Armadura de Pele de Dragão (Ordem do Dragão)",
      rarity: "Muito Raro",
      itemType: "Armadura",
      themes: ["armaments"],
      attunement: true,
      valuePo: 36000,
      weightKg: 14,
      magicBonus: 2,
      unidentifiedName: "Armadura de Escamas Dracônicas Brilhantes com Manoplas em Garra",
      surfaceDesc: "Confeccionada a partir da couraça de um dragão verdadeiro abatido; usada apenas pelos campeões da Ordem do Dragão.",
      effect: "Armadura Média/Pesada (Brunea ou Meia-Armadura) +2 na CA que concede Vantagem em TR contra Presença Aterradora e Sopro de Dragões. Propriedade especial conforme a cor do dragão: Vermelho (Resistência a Fogo), Verde (Resistência a Ácido e Veneno), Azul (imune a gases/vapores tóxicos + Resistência Elétrica), Marrom (garras de 2d8 Cortante), Branco (Resistência a Elétrico/Frio) ou Negro (Imunidade a dano Necrótico e dreno de PV Máximo)."
    }),
    trv({
      id: "trv_pele_leao_nemedia",
      name: "Pele do Leão da Nemédia",
      rarity: "Artefato",
      itemType: "Armadura",
      themes: ["armaments", "relics"],
      attunement: true,
      valuePo: 0,
      weightKg: 6,
      magicBonus: 3,
      unidentifiedName: "Manto-Armadura de Couro e Juba Dourada Impenetrável",
      surfaceDesc: "Feita por Hércules com a pele do leão invulnerável de Nemédia; nenhuma lâmina consegue sequer riscar o pelo.",
      effect: "ARTEFATO MITOLÓGICO. Armadura Leve (CA 15 + DES, sem limite de DES e sem desvantagem em Furtividade). INVULNERABILIDADE DE NEMÉDIA: enquanto vestir esta pele, você possui IMUNIDADE completa a dano Cortante, Perfurante e Concussão provenientes de armas (sejam mundanas OU mágicas!). Apenas magias elementais/puras, dano Trovejante, Radiante, Venenos inalados ou ataques sem arma física podem feri-lo."
    }),
    trv({
      id: "trv_pena_ditado",
      name: "Pena de Ditado de Arbestus",
      rarity: "Comum",
      itemType: "Item Maravilhoso",
      themes: ["implements", "arcana"],
      valuePo: 80,
      weightKg: 0.05,
      unidentifiedName: "Pena Elegante de Faisão com Ponta Sempre Umedecida em Tinta",
      surfaceDesc: "Inventada por um mago preguiçoso; ergue-se sozinha sobre o pergaminho aguardando palavras faladas.",
      effect: "Ação Bônus: pronunciando a palavra de comando diante de um papel ou livro em branco (não precisa de tinteiro), a pena escreve sozinha com caligrafia impecável tudo o que você ditar em voz alta (em qualquer idioma que você fale e a pena entenda), permitindo redigir cartas, diários ou anotações enquanto suas mãos ficam livres."
    }),
    trv({
      id: "trv_pentagrama_daelorr",
      name: "Pentagrama de Daelorr (Portátil)",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "relics"],
      attunement: true,
      valuePo: 3400,
      weightKg: 0.2,
      unidentifiedName: "Amuleto de Prata e Cobre em Forma de Estrela de Cinco Pontas",
      surfaceDesc: "Criado por Judas Daelorr após sucessivas emboscadas demoníacas; possui uma face de prata e outra de cobre.",
      effect: "Ação (1× a cada 7 dias, dura até 11 horas): colocado no solo (ou até sobre água!), expande-se instantaneamente em um círculo rúnico brilhante de 2 metros de raio. Face de Prata (Proteção): funciona como Círculo Mágico (CD 16) bloqueando Corruptores, Celestiais e Elementais de entrar ou atacar através da barreira. Face de Cobre (Conjuração): concede +2 na CD e Vantagem em Concentração/Carisma para invocar e vincular seres extraplanares dentro do círculo."
    }),
    trv({
      id: "trv_pentagrama_voorish",
      name: "Pentagrama Voorish (Selo dos Antigos)",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["relics", "arcana"],
      valuePo: 22000,
      weightKg: 1,
      unidentifiedName: "Disco de Pedra Escura Gravado com Estrela Distorcida",
      surfaceDesc: "Reprodução geométrica exata do Elder Sign cujas proporções atuam simultaneamente em múltiplas dimensões.",
      effect: "Instalado em um cômodo, portal ou acampamento (1 minuto): cria uma zona protetora permanente (enquanto o disco permanecer intacto) com 6 metros de raio contra Aberrações, Entidades do Reino Distante e servos dos Deuses Negros de Tenebras. Essas criaturas não podem cruzar o limite (TR CAR CD 18 para forçar entrada por 1 turno), e suas sondas telepáticas, visões de loucura e magias mentais são completamente bloqueadas dentro do círculo."
    }),
    trv({
      id: "trv_piano_estevan",
      name: "Piano Mágico de Estevan (Juízo Astral)",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      cursed: true,
      valuePo: 0,
      weightKg: 350,
      unidentifiedName: "Piano de Cauda Negro Flutuante do Plano Astral",
      surfaceDesc: "Artefato satírico de Arcádia que ronda os planos em busca de aventureiros insuportáveis ou advogados de regras.",
      effect: "ARTEFATO CÔMICO / DE MESTRE. Vaga autonomamente pelo Plano Astral. Quando um personagem passa dos limites com arrogância, piadas terríveis ou covardia extrema (a critério humorístico do Mestre), o piano materializa-se nos céus e despenca direto sobre a cabeça do alvo causando 20d10 de dano de Concussão (ignora resistências e proteções mágicas — morte cômica instantânea ou redução imediata a 0 PV), desfazendo-se e retornando ao Plano Astral em 1 minuto."
    }),
    trv({
      id: "trv_piano_portatil",
      name: "Piano Portátil de Cauda",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements", "arcana"],
      valuePo: 350,
      weightKg: 0.2,
      unidentifiedName: "Miniatura Perfeita de Piano de Cauda com 5 Centímetros",
      surfaceDesc: "Pequeno piano de bolso em ébano e marfim com som impecável quando ampliado.",
      effect: "Ação: com a palavra de comando, expande-se em um piano de cauda completo perfeitamente afinado (ou retrai-se novamente para 5 cm no bolso). USO IMPROVISADO: pode ser arremessado a até 9 m e expandido no ar sobre um alvo (TR DES CD 14 ou sofre 6d6 de dano de Concussão e fica Caído; metade em sucesso), mas o impacto destrói permanentemente o piano!"
    }),
    trv({
      id: "trv_pilao_baba_yaga",
      name: "Pilão Voador de Baba Yaga",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      attunement: "Requer consentimento de Baba Yaga ou pacto feérico",
      valuePo: 0,
      weightKg: 45,
      unidentifiedName: "Grande Pilão de Madeira Escura Acompanhado de Socador de Ferro",
      surfaceDesc: "Relíquia noturna da bruxa russa guardada em Hem; o leite azeda e crianças choram quando ele cruza os céus.",
      effect: "ARTEFATO FEÉRICO (funciona apenas à noite). Batendo o socador nas bordas (Ação), o pilão ergue-se no ar levando até 2 criaturas Médias com Deslocamento de Voo de 36 m/rodada (em viagens longas noturnas, cruza um reino inteiro em minutos — mais rápido que qualquer montaria e rivalizando com Teleporte!). Por onde sobrevoa a baixa altitude, ecoam risadas sinistras e criaturas adormecidas em 90 m têm pesadelos vívidos."
    }),

    /* ===================== PINGENTE, PINO & PÓS MÁGICOS ===================== */
    trv({
      id: "trv_pingente_deteccao_mortos",
      name: "Pingente de Detecção de Mortos-Vivos",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "relics"],
      valuePo: 350,
      weightKg: 0.05,
      unidentifiedName: "Pequeno Pingente de Osso Polido Semelhante a Marfim",
      surfaceDesc: "Talismã macabro que esfria bruscamente e vibra contra o peito perto de sepulturas inquietas.",
      effect: "Enquanto o vestir, você sente automaticamente a presença e direção aproximada de qualquer Morto-Vivo CORPÓREO (Esqueletos, Zumbis, Carniçais, Vampiros, Múmias, Liches) em um raio de 12 metros — mesmo através de terra, paredes finas ou caixões fechados. Não detecta Mortos-Vivos Incorpóreos (Fantasmas/Espectros), Demônios nem Anjos."
    }),
    trv({
      id: "trv_pino_asimani",
      name: "Pino Metálico Asimani",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      cursed: true,
      valuePo: 18000,
      weightKg: 0.1,
      unidentifiedName: "Prego Enferrujado de 5 cm com Runa Gravada na Cabeça",
      surfaceDesc: "Instrumento temido dos vampiros Asimani e feiticeiros de Voodoo, grosso como um dedo indicador.",
      effect: "Ação (apenas contra um Humanoide Incapacitado, adormecido ou totalmente imobilizado): o bruxo crava o prego na base da nuca da vítima sem causar dano imediato. Enquanto o pino permanecer cravado, a vítima fica sob controle mental ABSOLUTO (como Dominar Pessoa permanente, sem novos TR) do autor do ritual. O autor pode removê-lo sem ferir a vítima; qualquer outra pessoa que o arranque sem o ritual causa 3d6 Perfurante (encerrando imediatamente o controle)."
    }),
    trv({
      id: "trv_po_celestial",
      name: "Pedra de Pó Celestial (10 Doses)",
      rarity: "Comum",
      itemType: "Item Maravilhoso",
      themes: ["implements", "relics"],
      valuePo: 50,
      weightKg: 0.3,
      isConsumable: true,
      unidentifiedName: "Pedra Amarelada Quebradiça de Cheiro Mineral Quente",
      surfaceDesc: "Originária de cerimônias noturnas orientais; esfarela-se facilmente em um pó luminoso brilhante.",
      effect: "Contém 10 doses (consumível). Ação: esfarelar e empilhar 1 dose cria uma luz fria intensa (Luz Plena 18 m + Penumbra 18 m) por 2 horas sem calor nem fumaça; alternativamente, 1 dose pode ser espalhada em trilha ou múltiplos montinhos iluminando como 6 velas ao longo de corredores para marcar caminhos."
    }),
    trv({
      id: "trv_po_absorcao",
      name: "Pó de Absorção Arcana (Frasco com 4 Doses)",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      valuePo: 1400,
      weightKg: 0.2,
      isConsumable: true,
      unidentifiedName: "Frasco de Pó Branco Fino Semelhante a Talco",
      surfaceDesc: "Pó levíssimo que produz faíscas prateadas silenciosas ao tocar auras mágicas.",
      effect: "Contém 4 aplicações (consumível). Ação: sopre ou arremesse 1 dose sobre um alvo, objeto ou área a até 4,5 metros (cubo de 3 m). Funciona como a magia Dissipar Magia (4º círculo; teste de +5 para magias de 5º+ círculo), absorvendo e anulando imediatamente encantamentos, ilusões ou magias ativas no local."
    }),
    trv({
      id: "trv_po_diminuicao_fadas",
      name: "Pó de Diminuição das Fadas",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      valuePo: 200,
      weightKg: 0.05,
      isConsumable: true,
      unidentifiedName: "Ampola Diminuta com Poeira Dourada Cintilante",
      surfaceDesc: "Usado por fadas das árvores para que convidados humanos consigam atravessar suas minúsculas portas.",
      effect: "Ação (uso único; alcance toque ou sopro a 1,5 m): a criatura alvo (TR de Sabedoria CD 15 se involuntária) encolhe com seus pertences para cerca de 10 cm de altura (Tamanho Miúdo) por 1 hora! Enquanto encolhida, ganha +10 em Furtividade e passa por frestas minúsculas, mas sua Força cai para 2 e seus ataques causam apenas 1 ponto de dano."
    }),
    trv({
      id: "trv_po_enxergar_pegadas",
      name: "Pó de Enxergar Pegadas (Frasco com 4 Doses)",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      valuePo: 180,
      weightKg: 0.2,
      isConsumable: true,
      unidentifiedName: "Frasco de Pó Amarelado Fino e Luminoso",
      surfaceDesc: "Poeira seca que adere misteriosamente a marcas invisíveis sobre pisos de pedra e madeira.",
      effect: "Contém 4 aplicações (consumível). Ação: espalhado em uma área de 4,5×4,5 m, faz brilhar por 10 minutos TODAS as pegadas, marcas de botas ou objetos arrastados que passaram pelo local nas últimas 24 horas — mesmo sobre pedra polida, mármore ou deixadas por criaturas Invisíveis! Concede Vantagem em Sobrevivência/Investigação para rastrear e revela a posição atual de criaturas invisíveis pisando na área."
    }),
    trv({
      id: "trv_po_invisibilidade",
      name: "Pó de Invisibilidade",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      valuePo: 1000,
      weightKg: 0.15,
      isConsumable: true,
      unidentifiedName: "Sache de Poeira Translúcida Quase Imperceptível",
      surfaceDesc: "Pó extremamente fino cujos grãos parecem desaparecer no ar assim que caem dos dedos.",
      effect: "Ação (uso único): polvilhado sobre 1 criatura voluntária OU 1 objeto inanimado de até 200 kg (como um baú, carroça pequena, estátua ou porta), envolve o alvo sob a condição Invisível por até 1 hora. Em criaturas, qualquer ataque, conjuração ou manobra física extrema (como saltos longos ou corridas) rompe imediatamente a película."
    }),

    /* ===================== POÇÕES ÚNICAS (P — PARTE 1) ===================== */
    trv({
      id: "trv_pocao_sereia",
      name: "Poção da Sereia",
      rarity: "Raro",
      itemType: "Poção",
      themes: ["arcana", "implements"],
      valuePo: 1400,
      weightKg: 0.25,
      isConsumable: true,
      unidentifiedName: "Frasco de Líquido Carmesim Perfumado",
      surfaceDesc: "Poção avermelhada de aroma marinho e floral, tradicionalmente preparada para encantadoras e espiãs.",
      effect: "Ação Bônus (consumível; dura 10 minutos): envolve a consumidora em uma aura de fascínio irresistível em um raio de 18 metros. Humanoides atraídos por sua presença na área devem passar em um TR de Sabedoria CD 16 ou ficam Enfeitiçados, recusam-se a atacá-la (defendendo-a de ameaças) e obedecem a comandos verbais razoáveis (como Sugestão em Massa; repetem o TR se sofrerem dano)."
    }),
    trv({
      id: "trv_pocao_atributos",
      name: "Poção de Atributos Alquímica",
      rarity: "Incomum",
      itemType: "Poção",
      themes: ["implements", "arcana"],
      valuePo: 200,
      weightKg: 0.25,
      isConsumable: true,
      unidentifiedName: "Frasco de Fluido Espesso de Cor Vibrante",
      surfaceDesc: "Preparo alquímico experimental cujo brilho revela qual faculdade física ou mental será temporariamente ampliada.",
      effect: "Ação Bônus (consumível; dura 10 minutos): eleva 1 Atributo específico (Força, Destreza, Constituição, Inteligência, Sabedoria ou Carisma — definido pelo Mestre) em +4 pontos (até o máximo de 22), acompanhado de leves sinais cosméticos temporários (brilho nos olhos, veias marcadas ou tom de cabelo alterado)."
    }),
    trv({
      id: "trv_pocao_bafo_dragao",
      name: "Poção de Bafo de Dragão Elemental",
      rarity: "Raro",
      itemType: "Poção",
      themes: ["armaments", "arcana"],
      valuePo: 1000,
      weightKg: 0.25,
      isConsumable: true,
      unidentifiedName: "Frasco com Boca de Dragão e Líquido Borbulhante",
      surfaceDesc: "Criada originalmente em Arnon (Ark-a-nun); exala vapores ácidos, gélidos, venenosos ou ígneos ao destampar.",
      effect: "Ação Bônus (consumível; dura 1 minuto): permite exalar até 3 sopros elementais (1× a cada 2 turnos como Ação) em um Cone de 9 metros causando 5d6 de dano de Ácido, Frio, Veneno ou Fogo (TR DES ou CON CD 15 metade). PECULIARIDADE (variante comum): enquanto a poção durar, você não consegue falar — abrir a boca dispara automaticamente o sopro!"
    }),
    trv({
      id: "trv_pocao_balder",
      name: "Poção de Balder (Bênção de Frigga)",
      rarity: "Lendário",
      itemType: "Poção",
      themes: ["relics", "armaments"],
      valuePo: 50000,
      weightKg: 0.25,
      isConsumable: true,
      unidentifiedName: "Ampola Dourada Brilhante com Ramo Seco Gravado",
      surfaceDesc: "Destilada em memória do juramento de Frigga em Asgard; irradia serenidade quase divina.",
      effect: "Ação Bônus (consumível; dura 10 minutos): concede IMUNIDADE ABSOLUTA a todo e qualquer tipo de dano (físico, elemental ou mágico) proveniente de armas, monstros ou magias! FRAQUEZA MITOLÓGICA ÚNICA: qualquer ataque, flecha, veneno ou arma contendo VISGO (mistletoe) ignora completamente a imunidade e causa dano DOBRADO ao consumidor."
    }),
    trv({
      id: "trv_pocao_controle_criaturas",
      name: "Poção de Controle de Criaturas",
      rarity: "Raro",
      itemType: "Poção",
      themes: ["arcana", "implements"],
      valuePo: 1500,
      weightKg: 0.25,
      isConsumable: true,
      unidentifiedName: "Frasco com Líquido Turvo e Selo de Monstro na Rolha",
      surfaceDesc: "Preparada especificamente para subjugar uma única linhagem de seres (Dragões, Fadas, Vampiros, Espíritos, Demônios ou Anjos).",
      effect: "Ação Bônus (consumível; dura 10 minutos): permite comandar mentalmente 1 criatura visível a até 18 m do tipo especificado no rótulo (TR de Sabedoria CD 16 — CD 18 se for subtipo restrito; em falha, obedece como Dominar Monstro sem exigir Concentração). Ao final do efeito, a criatura percebe ter sido manipulada — salvo na variante Discreta (Muito Rara), em que acredita ter agido por vontade própria!"
    }),
    trv({
      id: "trv_pocao_controle_humanos",
      name: "Poção de Controle de Humanos",
      rarity: "Raro",
      itemType: "Poção",
      themes: ["arcana", "implements"],
      valuePo: 1200,
      weightKg: 0.25,
      isConsumable: true,
      unidentifiedName: "Frasco de Líquido Violeta-Claro Muito Cobiçado por Mercadores",
      surfaceDesc: "Poção sutil usada em negociações ilícitas de relíquias; diz-se que segurar âmbar sob a língua bloqueia seu poder.",
      effect: "Ação Bônus (consumível; dura 10 minutos): escolha 1 Humanoide visível a até 18 metros. O alvo faz um TR de Sabedoria CD 15 (imune se mantiver uma pedra de âmbar sob a língua) ou fica sob efeito da magia Dominar Pessoa por 1 minuto (ou Sugestão Discreta por 10 minutos sem perceber que foi manipulado, na variante Discreta)."
    })
  ];

  const reg = global.LIVRO_ALMA_REGISTRO_ITENS_MAGICOS || global.LIVRO_ALMA_ITENS_MAGICOS;
  if (reg && typeof reg.registerMagicItems === "function") {
    reg.registerMagicItems(TREVAS_LOTE_12, {
      packId: "trevas_lote_12",
      label: "Trevas/Arkanum — Lote 12 (Orbes a Poções I • 38 itens)",
      source: "Trevas/Arkanum",
      priority: 3
    });
  }

  global.LIVRO_ALMA_TREVAS_LOTE_12 = TREVAS_LOTE_12;
})(window);
