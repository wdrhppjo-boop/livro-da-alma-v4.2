/* ============================================================================
   LIVRO DA ALMA v7.0 — LOTE 8, ENTREGA 8.4: ITENS MÁGICOS TREVAS / ARKANUM
   Lote 04 (Broche de Anulação de Sentimentos até Cinto dos Piratas — 54 Itens)
   Arquivo: data/itens-magicos/trevas-lote-04.js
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
      packId: "trevas_lote_04",
      priceFixed: true,
      attunement: false,
      cursed: false,
      isConsumable: false,
      weightKg: 0.4
    }, cfg);
  }

  const TREVAS_LOTE_04 = [
    /* ===================== BROCHES, BULES, BURACO & BÚSSOLA ===================== */
    trv({
      id: "trv_broche_anulacao_sentimentos",
      name: "Broche de Anulação de Sentimentos",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["relics", "armaments"],
      attunement: true,
      valuePo: 3200,
      weightKg: 0.15,
      unidentifiedName: "Broche de Pedra Quadrada com Coração em Alto-Relevo",
      surfaceDesc: "Lasca de pedra fria entalhada com um coração imóvel, feita para ser presa sobre o peito.",
      effect: "Usado por caçadores de demônios, anjos caídos e vampiros para evitar traições internas no grupo. Enquanto preso sobre o coração (por cima ou sob a armadura), você torna-se completamente IMUNE a quaisquer magias ou poderes de Corruptores, Celestiais e Vampiros que manipulem emoções (incluindo Enfeitiçado, Amedrontado, Sedução de Súcubo/Íncubo ou fúria induzida)."
    }),
    trv({
      id: "trv_broche_avalon",
      name: "Broche de Avalon",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "relics"],
      attunement: true,
      valuePo: 18000,
      weightKg: 0.1,
      unidentifiedName: "Broche Espiralado de Prata com Pedra da Lua",
      surfaceDesc: "Joia celta envolta por leve aroma de bruma marinha que brilha suavemente diante de nevoeiros densos.",
      effect: "Chave astral forjada por Morgana Le Fey para cruzar as brumas entre o mundo mortal, o Reino dos Sonhos e as Ilhas de Avalon (Feywild). Enquanto o capitão de um barco pequeno (até 6 ocupantes) usar este broche ao navegar por nevoeiros espessos ou águas sagradas, o broche abre rota segura através das brumas até portos feéricos ou devolve a embarcação em segurança à costa mortal, concedendo também Vantagem em testes de Navegação em neblina."
    }),
    trv({
      id: "trv_broche_efeitos",
      name: "Broche de Pequenos Efeitos",
      rarity: "Comum",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      valuePo: 100,
      weightKg: 0.05,
      unidentifiedName: "Broche Discreto de Latão com Pequena Gema",
      surfaceDesc: "Broche simples e elegante muito valorizado por viajantes práticos e estudiosos.",
      effect: "Contém 1 efeito menor utilitário escolhido pelo Mestre (ex.: Identificar Plantas/Animais, Criar Frutas ou Buquê de Rosas, Afugentar Insetos, Falar com Animais, Detectar Venenos Naturais, Conservar Alimentos, Copiar Documento ou Comando). 1×/amanhecer (Ação), você conjura o efeito armazenado (como magia de 1º círculo ou truque aprimorado, CD 13) sem gastar espaços."
    }),
    trv({
      id: "trv_broche_elfos",
      name: "Broche dos Elfos de Arcádia",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["relics", "implements"],
      valuePo: 300,
      weightKg: 0.05,
      unidentifiedName: "Broche de Folha Prateada Entalhada",
      surfaceDesc: "Insígnia feérica protegida pelas deusas celtas que irradia serenidade diante de criaturas da floresta.",
      effect: "Qualquer Elfo ou Fada de Arcádia sente instintivamente a aura deste broche a até 18 m e reconhece o portador como amigo e aliado (Vantagem em testes de Carisma ao interagir com Elfos e Fadas). SALVAGUARDA CELTA: se o portador tentar usar o broche com má-fé para emboscar ou trair Elfos, o broche alerta magicamente suas intenções hostis a todos os Elfos na região, anulando qualquer chance de surpresa."
    }),
    trv({
      id: "trv_broche_gremlins",
      name: "Broche de Gremlins",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      valuePo: 2800,
      weightKg: 0.1,
      unidentifiedName: "Broche de Ferro Esculpido com Rosto Travesso",
      surfaceDesc: "Pequena carranca metálica de orelhas pontudas que às vezes parece piscar sob luz de velas.",
      effect: "Ação (1× a cada 7 dias): invoca 1d4 + 3 Gremlins (Fadas Miúdas, CA 13, 7 PV, proficientes em sabotagem, desarme de mecanismos e pequenos furtos) que servem a você em uma tarefa específica por até 12 horas. AVISO: se não forem dispensados assim que concluírem o serviço (ou se ficarem entediados), começam a desmontar engrenagens, esconder chaves e pregar peças no próprio grupo."
    }),
    trv({
      id: "trv_broche_salvador",
      name: "Broche Salvador do Califa",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["relics", "implements"],
      valuePo: 3000,
      weightKg: 0.1,
      unidentifiedName: "Broche Dourado com Símbolo de Escudo e Coração",
      surfaceDesc: "Criado para proteger o califa Mohamed Allan Odak; aquece intensamente quando guarda vitalidade emprestada.",
      effect: "Ação: o portador inicial pode sacrificar voluntariamente qualquer quantidade de seus próprios Pontos de Vida atuais (até o máximo de 30 PV, não recuperáveis enquanto armazenados) transferindo-os para o broche e prendendo-o em um aliado. O aliado ganha esses pontos como Pontos de Vida Temporários protetores que absorvem dano antes dos seus PV reais (decaindo 1 PV por dia). Remover o broche dissipa os pontos restantes, permitindo recarregá-lo."
    }),
    trv({
      id: "trv_bule_cha",
      name: "Bule de Chá de Lordaeron",
      rarity: "Comum",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      valuePo: 80,
      weightKg: 1.2,
      unidentifiedName: "Bule de Porcelana Pintado com Relógios",
      surfaceDesc: "Elegante bule britânico (ou cafeteira na variante de café) que exala aroma suave de folhas aromáticas ao entardecer.",
      effect: "Todos os dias, exatamente às 17h00, o bule enche-se sozinho com chá quente delicioso (mantido aquecido por 1 hora), servindo até 5 pessoas. Cada convidado saboreia exatamente o seu sabor favorito de chá. Quem beber uma xícara durante um Descanso Curto recupera +1d4 PV adicionais (1×/dia)."
    }),
    trv({
      id: "trv_bule_elfos_negros",
      name: "Bule dos Elfos Negros",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      attunement: true,
      cursed: true,
      valuePo: 22000,
      weightKg: 1.5,
      unidentifiedName: "Bule Comum de Ferro Gasto e Escurecido",
      surfaceDesc: "Aparência deliberadamente banal de utensílio de cozinha usado para não levantar suspeitas.",
      effect: "Objeto traiçoeiro utilizável 4× por mês (1× na Lua Minguante, 1× na Crescente e 2× na Nova; inativo na Lua Cheia). Encha com água pura e aguarde 1 minuto: o líquido torna-se branco como leite e de sabor exótico. Qualquer Humanoide (exceto o dono) que beba voluntariamente faz TR de Sabedoria CD 17; se falhar, fica Enfeitiçado e sob obediência absoluta ao dono do bule (como Missão/Dominar) até a próxima Lua Cheia (após o término, torna-se imune ao bule por 7 anos)."
    }),
    trv({
      id: "trv_buraco_portatil",
      name: "Buraco Portátil",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      valuePo: 4000,
      weightKg: 0.2,
      unidentifiedName: "Pano Circular Negro Sedoso Dobrado",
      surfaceDesc: "Círculo de tecido escuro como o vazio de 2 metros de diâmetro, leve como um lenço quando dobrado.",
      effect: "Ação: estendido sobre qualquer superfície plana e sólida (solo), cria um espaço extradimensional cilíndrico de 2 metros de diâmetro por 4 metros de profundidade (não atravessa andares). O espaço não pode ser movido enquanto aberto; Ação para dobrá-lo e guardá-lo (na variante de expulsão, ejeta o conteúdo ao fechar; na padrão, guarda o conteúdo com ar para 10 minutos). Nunca coloque dentro de uma Mochila de Carga sob risco de rasgo astral!"
    }),
    trv({
      id: "trv_bussola_magica",
      name: "Bússola Mágica de Rastreio",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["implements", "arcana"],
      attunement: true,
      valuePo: 2800,
      weightKg: 0.25,
      unidentifiedName: "Bússola de Latão com Tampa e Dupla Agulha",
      surfaceDesc: "Bússola metálica robusta cuja agulha principal aponta o Norte enquanto uma segunda agulha dourada gira sob comando.",
      effect: "Além de indicar sempre o Norte magnético, você pode encostar a bússola em 1 objeto, local ou criatura (Ação) para sintonizá-la àquele alvo (apenas 1 alvo marcado por vez). Com a palavra de comando, a agulha aponta com precisão absoluta a direção exata do alvo marcado em qualquer distância dentro do mesmo Plano de Existência. Variante Muito Rara (Bússola dos Planos, 20.000 po): indica também qual plano o alvo ocupa e aponta para o portal mais próximo."
    }),

    /* ===================== LETRA C — CABEÇA A CAIXAS ===================== */
    trv({
      id: "trv_cabeca_medusa",
      name: "Cabeça da Medusa",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "armaments"],
      attunement: true,
      cursed: true,
      valuePo: 0,
      weightKg: 4,
      unidentifiedName: "Saco de Couro Pesado de Onde Escapam Sibilos Frios",
      surfaceDesc: "Relíquia grega lendária; sua forma preservada de rosto feminino cercado por serpentes imóveis gela o sangue.",
      effect: "ARTEFATO (tomado por Perseu e empunhado no escudo de Atenas). Deve ser mantida coberta. Ação: você descobre a Cabeça e aponta seus olhos em um Cone de 9 metros. Cada criatura viva na área que puder vê-la (exceto quem desviar o olhar com Desvantagem nos ataques) deve passar em um TR de Constituição CD 20 ou é instantaneamente PETRIFICADA em mármore cinzento sólido (somente Desejo ou intervenção divina reverte!). CUIDADO: falhar em TR DES CD 15 ao destampá-la pode fazer você mesmo encarar os olhos dela."
    }),
    trv({
      id: "trv_cadeado_magico",
      name: "Cadeado Mágico de Alerta",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements", "arcana"],
      valuePo: 350,
      weightKg: 1,
      unidentifiedName: "Cadeado Grosso de Ferro Escuro sem Fechadura Comum",
      surfaceDesc: "Tranca maciça de ferro forjado que adere firmemente a qualquer argola ou ferrolho ao comando verbal.",
      effect: "Ação: ao trancar qualquer porta, baú ou janela com este cadeado pronunciando a palavra de ativação, a estrutura inteira ganha rigidez mágica (como Tranca Arcana: CD de Atletismo para arrombar ou Ferramentas de Ladrão sobe para 25, e a porta ganha Resistência a todo dano). Se mesmo assim alguém conseguir arrombar ou destruir a tranca, o cadeado desaparece e rematerializa-se instantaneamente na sua mão — avisando que o local foi violado."
    }),
    trv({
      id: "trv_caixa_pandora",
      name: "Caixa de Pandora",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["relics", "arcana"],
      attunement: true,
      valuePo: 0,
      weightKg: 3,
      unidentifiedName: "Jarra ou Cofre Grego de Ouro e Mármore Selado",
      surfaceDesc: "Obra de Hefesto e Atenas guardada em Arcádia; emana simultaneamente um eco inquietante e um calor sereno de esperança.",
      effect: "ARTEFATO MITOLÓGICO. Enquanto selada em sua posse, você e aliados a até 9 m são imunes a desespero mágico e à condição Amedrontado, e recebem +2 em Testes contra a Morte. ABRIR A CAIXA (Ação, decisão de campanha): liberar a última centelha de Esperança restaura integralmente todas as criaturas vivas a até 30 m (como Desejo de cura/esperança), mas deixa o mundo vulnerável a forças infernais que caçam a caixa."
    }),
    trv({
      id: "trv_caixa_planos",
      name: "Caixa dos Planos (Configuração Infernal)",
      rarity: "Lendário",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      attunement: true,
      cursed: true,
      valuePo: 110000,
      weightKg: 1.5,
      unidentifiedName: "Cubo de Ébano e Latão com Painéis Deslizantes Intrincados",
      surfaceDesc: "Caixa quebra-cabeça ornamentada cujas peças deslizam com cliques metálicos perfeitos revelando fendas escuras.",
      effect: "Artefato ocultista conectado aos planos sombrios (Metrópolis, Plano da Dor, Dite, Vale dos Pesadelos). Ação (1×/anoitecer; Inteligência — Arcanismo CD 16): manipular a configuração abre um portal (como Portal / Viagem Planar) para um plano sombrio ou invoca 1 Corruptor (ND até 10) por 10 minutos. PERIGO: falhar no teste ou errar a sequência invoca o demônio fora do seu controle, hostil a todos na sala."
    }),
    trv({
      id: "trv_caixa_identificadora",
      name: "Caixa Identificadora",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      valuePo: 400,
      weightKg: 3,
      unidentifiedName: "Caixa de Madeira Nobre Forrada com Runas de Pesquisa",
      surfaceDesc: "Caixa retangular (20×20×50 cm) muito cobiçada por alquimistas cujo interior brilha levemente quando fechada.",
      effect: "Funciona como laboratório de análise passivo: qualquer objeto colocado dentro desta caixa fechada por 48 horas contínuas (ou 24h se o usuário gastar 10 min em análise) tem todas as suas auras, escolas de magia, propriedades mágicas, cargas e comandos verbais completamente revelados (como a magia Identificação, inclusive revelando indícios de maldições ocultas com Arcanismo CD 16)."
    }),

    /* ===================== CAJADOS, CALDABOG & CALDEIRÃO ===================== */
    trv({
      id: "trv_cajado_comando",
      name: "Cajado de Comando Tático",
      rarity: "Raro",
      itemType: "Cajado",
      themes: ["armaments", "relics"],
      attunement: true,
      valuePo: 3600,
      weightKg: 2,
      unidentifiedName: "Cajado de Madeira Reforçada com Ponteira de Estandarte",
      surfaceDesc: "Cajado militar gravado com diagramas de formação que pulsa em ritmo sincronizado com o coração dos aliados.",
      effect: "Ação (3 cargas; recupera 1d3 ao amanhecer): você conecta mentalmente até 12 aliados voluntários em um raio de 18 metros por 10 minutos (Concentração). Todos os aliados vinculados agem como uma única mente tática: comunicam-se silenciosamente em combate, somam +1 às jogadas de ataque quando adjacentes a outro aliado vinculado, não provocam fogo amigo com magias ou disparos e não podem ser Surpreendidos enquanto ao menos um deles estiver alerta."
    }),
    trv({
      id: "trv_cajado_concentracao",
      name: "Cajado de Concentração",
      rarity: "Raro",
      itemType: "Cajado",
      themes: ["arcana"],
      attunement: "Requer Sintonização por Conjurador",
      valuePo: 3200,
      weightKg: 2,
      unidentifiedName: "Cajado Ornamentado com Espirais Hipnóticas",
      surfaceDesc: "Haste elegante cujas runas entrelaçadas parecem acalmar instantaneamente a respiração e o foco do mago.",
      effect: "Funciona como Foco de Conjuração. Enquanto o empunhar, você tem Vantagem em todos os Testes de Resistência de Constituição para manter Concentração em magias. Além disso, 2×/amanhecer (Reação), se você falhar em um teste de Concentração, pode canalizar as runas do cajado para manter a magia ativa mesmo assim!"
    }),
    trv({
      id: "trv_cajado_odin",
      name: "Cajado de Odin (Chamador da Tempestade)",
      rarity: "Muito Raro",
      itemType: "Cajado",
      themes: ["arcana", "relics"],
      attunement: true,
      valuePo: 32000,
      weightKg: 2.5,
      magicBonus: 2,
      unidentifiedName: "Cajado de Freixo Escuro com Runas Nórdicas de Relâmpago",
      surfaceDesc: "Cajado imponente que estala com eletricidade estática sempre que nuvens escuras se formam no céu.",
      effect: "Bordão mágico +2 com 15 cargas (recupera 1d6+4 cargas ao ficar exposto sob uma tempestade natural ou 1d4 ao amanhecer). Ação (em área aberta ou sob céu tempestuoso): gaste de 1 a 5 cargas para invocar um relâmpago celeste sobre um ponto visível a até 36 m — cada criatura em 1,5 m de raio faz TR de Destreza CD 17 sofrendo 2d6 de dano Elétrico por carga gasta (até 10d6; metade em sucesso). Sob tempestade natural, cada relâmpago causa +1d6 adicional."
    }),
    trv({
      id: "trv_cajado_ressurreicao",
      name: "Cajado de Ressurreição",
      rarity: "Lendário",
      itemType: "Cajado",
      themes: ["relics"],
      attunement: "Requer Sintonização por Clérigo, Druida ou Paladino",
      valuePo: 150000,
      weightKg: 2.5,
      unidentifiedName: "Cajado Sagrado de Ouro Branco com Emblema Divino",
      surfaceDesc: "Relíquia vinculada a uma divindade maior (Cristos, Zeus ou Hades) que irradia uma aura solene de vida e morte.",
      effect: "Contém 1d6 + 3 cargas (NÃO recarregáveis). Ação (10 minutos de ritual, gastando 1 carga): traz de volta à vida uma criatura morta há até 1 ano em plenas condições físicas e mentais (como Ressurreição, sem exigir diamante). CUSTO DO MILAGRE: ao usar o cajado, o conjurador gasta TODOS os seus Espaços de Magia restantes e Canalizar Divindade e não pode recuperá-los por 24 horas completas."
    }),
    trv({
      id: "trv_cajado_abismo",
      name: "Cajado do Abismo de Ereshkigal",
      rarity: "Artefato",
      itemType: "Cajado",
      themes: ["arcana"],
      attunement: true,
      cursed: true,
      valuePo: 0,
      weightKg: 3,
      magicBonus: 3,
      unidentifiedName: "Cajado de Osso Esculpido Coroado por Crânio Demoníaco",
      surfaceDesc: "Peça hedionda forjada para Ereshkigal de onde emanam sussurros e lamentos abafados de almas presas.",
      effect: "ARTEFATO PROFANO. Bordão +3 com 10 cargas (recupera 1d6 ao anoitecer): (1) Raio de Alma (3×/dia, Ação, 2 cargas): 10d6 Necrótico + Frio em 1 alvo a 18 m (TR CON CD 19 metade; se morrer, sua alma fica aprisionada no cajado para interrogatório); (2) Horda Espectral (1×/dia, 3 cargas): invoca 6 Espectros leais por 1 minuto; (3) Aura de Pavor & Domínio: mortais a 9 m fazem TR SAB CD 18 ou fogem Amedrontados; Demônios a 9 m fazem TR CAR CD 18 ou obedecem por 1 minuto. MALDIÇÃO: corrompe gradualmente o portador em um tirano sádico."
    }),
    trv({
      id: "trv_cajado_sacerdote",
      name: "Cajado do Sacerdote",
      rarity: "Incomum",
      itemType: "Cajado",
      themes: ["relics"],
      attunement: "Requer Sintonização por Clérigo ou Paladino da Fé do Cajado",
      valuePo: 400,
      weightKg: 2,
      unidentifiedName: "Cajado Cerimonial com Símbolo Religioso Entalhado",
      surfaceDesc: "Consagrado a uma fé específica; aquece nas mãos de devotos e produz leve choque em seguidores de cultos rivais.",
      effect: "Funciona como Foco Divino. Qualquer criatura de religião rival que o toque sofre 1d6 de dano Radiante/Energia (TR CON CD 13 metade; sacerdotes rivais não têm TR). 1×/amanhecer (Ação): envia uma mensagem telepática breve e clara a TODOS os fiéis da mesma religião em um raio de 30 metros — mesmo que estejam escondidos ou você desconheça a presença deles."
    }),
    trv({
      id: "trv_cajado_elemental",
      name: "Cajado Elemental Polarizado",
      rarity: "Raro",
      itemType: "Cajado",
      themes: ["arcana"],
      attunement: "Requer Sintonização por Conjurador",
      valuePo: 3800,
      weightKg: 2,
      unidentifiedName: "Cajado com Gema Bruta Cravada na Ponta",
      surfaceDesc: "Cajado rúnico coroado por uma pedra elemental (Rubi/Fogo, Água-Marinha/Água, Safira/Ar, Esmeralda/Terra, Diamante/Luz ou Ônix/Trevas).",
      effect: "Sintonizado a 1 elemento (e oposto ao par complementar: Fogo↔Frio/Água, Elétrico/Ar↔Terra, Radiante↔Necrótico). Enquanto empunhá-lo: (1) inimigos têm −2 nos TR (ou sua CD sobe +2) contra suas magias do elemento do cajado; (2) você tem +2 nos TR e Resistência contra ataques do elemento OPOSTO. RESTRIÇÃO: enquanto estiver sintonizado a este cajado, você fica impedido de conjurar magias do elemento oposto."
    }),
    trv({
      id: "trv_cajado_petho",
      name: "Cajado Pethö",
      rarity: "Raro",
      itemType: "Cajado",
      themes: ["arcana", "implements"],
      attunement: true,
      valuePo: 3000,
      weightKg: 1.8,
      unidentifiedName: "Cajado de Madeira Polida sem Marcações Fixas",
      surfaceDesc: "Criação dos magos austro-húngaros cuja silhueta parece hesitar entre cajado, machado, espada e ferramenta.",
      effect: "Ação Bônus: transforma o cajado por até 10 minutos em qualquer objeto mundano inanimado e sólido cujo tamanho fique entre uma taça e um cajado (arma corpo a corpo, pé de cabra, escada curta, chave-mestra de alavanca, remo, escudo ou jarra). Se comandar outra forma antes de terminar, a forma atual passa a ser a nova forma-base. Como arma, conta como arma mágica +1."
    }),
    trv({
      id: "trv_caldabog",
      name: "Caldabog (Lâmina dos Tuatha de Danann)",
      rarity: "Lendário",
      itemType: "Arma",
      themes: ["armaments", "relics"],
      attunement: "Requer Sintonização por criatura digna / não-Maligna",
      valuePo: 130000,
      weightKg: 1.8,
      magicBonus: 3,
      unidentifiedName: "Espada Longa Celta de Prata Azulada que Estala ao Ar",
      surfaceDesc: "Lâmina real de Nova Arcádia gravada com espirais de tempestade que queima mãos indignas que tentem roubá-la.",
      effect: "Espada Longa Lendária +3 (ataque e dano). Qualquer criatura não sintonizada ou indigna que tente empunhá-la sofre 3d6 de dano Elétrico por rodada. Todos os acertos causam +2d6 de dano Elétrico adicional; 3×/amanhecer (Ação), pode brandir a lâmina para disparar uma linha trovejante de 18 m causando 8d6 Elétrico (TR DES CD 18 metade) e destruindo obstáculos não-mágicos de madeira ou pedra fina."
    }),
    trv({
      id: "trv_caldeirao_magico",
      name: "Caldeirão Mágico de Alquimia",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      valuePo: 400,
      weightKg: 14,
      unidentifiedName: "Caldeirão de Ferro Fundido com Runas na Borda",
      surfaceDesc: "Caldeirão robusto usado em cabalas cujo fundo distribui o calor com perfeição sem jamais queimar ervas.",
      effect: "Instrumento de oficina/acampamento utilizável em conjunto por múltiplos conjuradores ou alquimistas. Reduz pela METADE o tempo de preparo de todas as poções, bálsamos, elixires, óleos e venenos produzidos nas bancadas de Herbalismo, Alquimia, Venenos ou Cervejeiro, além de conceder +2 nos testes de preparo."
    }),

    /* ===================== CANDELABROS, CANECA, CANTIS & CAPAS ===================== */
    trv({
      id: "trv_candelabro_claraboia",
      name: "Candelabro Claraboia",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      valuePo: 350,
      weightKg: 2,
      unidentifiedName: "Candelabro de Latão Adornado com Estrelas e Lentes",
      surfaceDesc: "Peça cobiçada por navegadores e astrônomos cujas velas projetam reflexos cristalinos no teto.",
      effect: "Sem efeito ao ar livre. Quando aceso dentro de qualquer ambiente fechado (cabine de navio, torre ou caverna subterrânea), projeta no teto e paredes em 6 m de raio uma réplica exata e em tempo real do céu acima daquele ponto sem nuvens (sol, lua, constelações e cometas). Permite determinar a hora exata e concede Vantagem em testes de Navegação mesmo durante tempestades ou no subsolo."
    }),
    trv({
      id: "trv_candelabro_escuridao",
      name: "Candelabro de Escuridão (Tenebras)",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "relics"],
      attunement: true,
      valuePo: 2600,
      weightKg: 2.5,
      unidentifiedName: "Candelabro Negro de Ferro Torcido com Velas Cinzentas",
      surfaceDesc: "Ao ser aceso, em vez de iluminar o aposento, suas chamas negras parecem devorar toda a claridade ao redor.",
      effect: "Ação (3 cargas; recupera 1d3 ao anoitecer): acender o candelabro irradia uma esfera de Escuridão Mágica de 6 metros de raio por até 10 minutos. Enquanto o portador permanecer imóvel concentrando-se, pode expandir o raio até 15 metros. O portador e até 4 aliados escolhidos durante o acendimento enxergam normalmente através dessa escuridão mágica."
    }),
    trv({
      id: "trv_candelabro_hospitalidade",
      name: "Candelabro de Hospitalidade",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["relics", "implements"],
      valuePo: 3000,
      weightKg: 2,
      unidentifiedName: "Candelabro Dourado de Mesa com Folhas de Oliveira",
      surfaceDesc: "Candelabro elegante que irradia uma luz quente e reconfortante sobre mesas de banquete.",
      effect: "Ação (1×/amanhecer, dura 10 minutos): enquanto aceso, sua luz de 6 metros de raio neutraliza automaticamente todos os venenos (mundanos ou mágicos, mesmo já ingeridos/ativos) dentro da área, suprime itens produtores de veneno e impede que criaturas venenosas gerem ou injetem veneno enquanto estiverem sob sua iluminação. Ideal para negociações tensas e banquetes nobres."
    }),
    trv({
      id: "trv_caneca_cafe_manha",
      name: "Caneca do Café da Manhã",
      rarity: "Comum",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      valuePo: 60,
      weightKg: 0.4,
      unidentifiedName: "Caneca de Estanho Espesso com Aroma Doce",
      surfaceDesc: "Caneca rústica de acampamento adorada por guerreiros veteranos; cheira levemente a cacau e baunilha.",
      effect: "Deixada destampada durante a noite no acampamento, ao amanhecer a caneca enche-se automaticamente com leite quente achocolatado na temperatura exata desejada pelo dono, valendo como 1 refeição matinal nutritiva e concedendo 1d4 PV Temporários para começar o dia (1×/amanhecer)."
    }),
    trv({
      id: "trv_cantil_agua_infinita",
      name: "Cantil de Água Infinita",
      rarity: "Comum",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      valuePo: 90,
      weightKg: 0.6,
      unidentifiedName: "Cantil de Couro e Bronze com Símbolo de Nascente",
      surfaceDesc: "Cantil leve que soa sempre fresco e cheio de água após cada alvorada.",
      effect: "Contém água fresca e potável suficiente para sustentar 1 criatura Média por dia (2 litros). Após ser esvaziado e fechado, reabastece-se automaticamente após um ciclo completo de amanhecer e pôr do sol (1× a cada 24 horas), protegendo viajantes contra desidratação em desertos ou masmorras longas."
    }),
    trv({
      id: "trv_cantil_purificador",
      name: "Cantil Purificador de Ambrosius",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements", "relics"],
      valuePo: 280,
      weightKg: 0.6,
      unidentifiedName: "Cantil de Metal Prateado com Filtro Rúnico na Tampa",
      surfaceDesc: "Desenvolvido pelo mago Ambrosius Binah; possui um pequeno filtro gravado no bocal.",
      effect: "1×/amanhecer (1 minuto após fechar a tampa): mergulhado em qualquer água imprópria (salgada do mar, pântano, esgoto ou poça lamacenta), purifica completamente até 2 litros tornando-os água cristalina, inodora e potável. Na variante superior de Ambrosius, neutraliza também venenos mundanos ou mágicos misturados à água."
    }),
    trv({
      id: "trv_capa_espinhos",
      name: "Capa de Espinhos (Capa do Ouriço)",
      rarity: "Raro",
      itemType: "Vestimenta",
      themes: ["armaments", "implements"],
      attunement: true,
      valuePo: 3200,
      weightKg: 1.5,
      unidentifiedName: "Capa Comum com Runas Pontiagudas Bordadas no Forro",
      surfaceDesc: "Capa de viagem discreta por fora, mas cujo interior ostenta bordados metálicos afiados.",
      effect: "Ação Bônus: ativa ou retrai dezenas de espinhos rígidos sobre toda a capa. Enquanto ativa, qualquer criatura que o atinja com ataque corpo a corpo a 1,5 m (ou o agarre) sofre 1d6 de dano Perfurante imediato. 2×/amanhecer (Ação): dispara uma rajada de espinhos em um Cone de 9 metros causando 4d6 de dano Perfurante (TR DES CD 15 metade). Variante Ouriço-do-Mar: permite também respirar em água salgada."
    }),
    trv({
      id: "trv_capa_morcego",
      name: "Capa do Morcego",
      rarity: "Raro",
      itemType: "Vestimenta",
      themes: ["implements", "arcana"],
      attunement: true,
      valuePo: 3800,
      weightKg: 1,
      unidentifiedName: "Capa Cinza-Escura com Nervuras Internas",
      surfaceDesc: "Capa ampla cujo forro exibe sutis veias negras que lembram as membranas das asas de um morcego.",
      effect: "Funciona apenas durante a noite ou em áreas de Penumbra/Escuridão. Segurando as bordas abertas, você plana com segurança em quedas (2 m horizontais para cada 1 m descido, sem dano de queda) e tem Vantagem em Furtividade na escuridão. Variante Com Capuz: 1×/noite (Ação), erguer o capuz transforma você em Morcego Gigante por até 1 hora (Voo 18 m + Ecolocalização / Percepção às Cegas de 18 m)."
    }),
    trv({
      id: "trv_capote_conforto",
      name: "Capote de Conforto",
      rarity: "Comum",
      itemType: "Vestimenta",
      themes: ["implements"],
      valuePo: 90,
      weightKg: 1.5,
      unidentifiedName: "Capote Grosso de Lã Impecável",
      surfaceDesc: "Casaco de viagem muito macio de onde gotas de chuva e respingos de lama escorrem sem deixar mancha.",
      effect: "Enquanto o veste, você fica protegido contra Frio Extremo natural, suas roupas permanecem sempre limpas e secas mesmo sob tempestades (imune à condição Ensopado causada por chuva) e você ganha +1 em TR de Constituição contra fadiga climática."
    }),
    trv({
      id: "trv_capuz_invisibilidade_silenciosa",
      name: "Capuz da Invisibilidade Silenciosa",
      rarity: "Muito Raro",
      itemType: "Vestimenta",
      themes: ["implements", "arcana"],
      attunement: true,
      valuePo: 28000,
      weightKg: 0.3,
      unidentifiedName: "Capuz Negro Leve de Seda Abafada",
      surfaceDesc: "Capuz solto de tecido escuro que absorve ruídos leves assim que é puxado sobre as orelhas.",
      effect: "5 cargas (recupera 1d4+1 ao anoitecer): Ação Bônus (em silêncio total), gastando 1 carga para puxar o capuz sobre a cabeça por até 1 minuto. Você e seus pertences ficam Invisíveis E envoltos em silêncio absoluto — seus passos, respiração e o manuseio de objetos não produzem qualquer som (mas objetos derrubados no chão fazem ruído normal). Ambos os efeitos cessam juntos ao abaixar o capuz ou ao atacar/conjurar."
    }),

    /* ===================== CESTA, CETROS, CHAPÉUS & CHAVES ===================== */
    trv({
      id: "trv_cesta_bebe",
      name: "Cesta do Bebê de Stephanie",
      rarity: "Comum",
      itemType: "Item Maravilhoso",
      themes: ["implements", "relics"],
      valuePo: 100,
      weightKg: 2,
      unidentifiedName: "Cesta de Vime Acolchoada com Símbolos de Ninar",
      surfaceDesc: "Criada pela maga Stephanie Borenhauser para não ter seus rituais interrompidos pelo filho pequeno.",
      effect: "Mantém um bebê (de até 1 ano de idade) ou pequena criatura indefesa perfeitamente aquecido, alimentado, limpo, calmo e protegido contra desconforto climático por até 23 horas contínuas. Precisa ficar vazia por 1 hora diária para recarregar (emitindo um suave som de sino 15 minutos antes do fim do ciclo)."
    }),
    trv({
      id: "trv_cetro_prosperidade",
      name: "Cetro da Prosperidade",
      rarity: "Lendário",
      itemType: "Bastão",
      themes: ["relics"],
      attunement: true,
      valuePo: 100000,
      weightKg: 2,
      unidentifiedName: "Cetro Real Dourado com Espigas e Frutos Entalhados",
      surfaceDesc: "Presente do mago Cristofer ao rei Warren Dahrius VI; brilha com luz cálida de colheita farta.",
      effect: "Relíquia de domínio real. Enquanto o governante ou protetor sintonizado mantiver seus juramentos de justiça e portar o cetro dentro de sua província ou reino, todas as lavouras e rebanhos em um raio de 50 km produzem colheitas fartas e saudáveis suficientes para nutrir toda a população — mesmo em anos de seca ou enchentes. 1×/amanhecer (Ação): conjura Banquete dos Heróis (sem custo material)."
    }),
    trv({
      id: "trv_cetro_catastrofes",
      name: "Cetro das Catástrofes",
      rarity: "Raro",
      itemType: "Bastão",
      themes: ["arcana", "relics"],
      attunement: true,
      valuePo: 2400,
      weightKg: 1.5,
      unidentifiedName: "Cetro de Bronze e Quartzo com Agulha Sismográfica",
      surfaceDesc: "Bastão cerimonial que vibra gravemente e aquece horas antes de tempestades destrutivas ou tremores.",
      effect: "Sempre que uma catástrofe natural real (ou desencadeada indiretamente, como o rompimento mágico de uma represa) ameaçar um raio de 15 km nos próximos 1d6 horas (enchente severa, terremoto, avalanche, erupção, furacão), o cetro vibra intensamente alertando o portador sobre o tipo e a direção do desastre — ignorando chuvas ou ameaças triviais."
    }),
    trv({
      id: "trv_cetro_marte",
      name: "Cetro de Marte (Chave de Asgard)",
      rarity: "Lendário",
      itemType: "Bastão",
      themes: ["relics", "armaments"],
      attunement: true,
      valuePo: 125000,
      weightKg: 2.5,
      unidentifiedName: "Cetro de Ferro Celeste Gravado com Lanças e Escudos",
      surfaceDesc: "Forjado pelos anões de Asgard para Valquírias e Anjos Captares (com raríssimas cópias de Loki); ilegal para mortais.",
      effect: "Funciona como Maça mágica +2 que causa +1d8 de dano Radiante. 1× a cada 7 dias (ritual de 1 minuto): abre um portal planar de 3 rodadas conectando o Plano Material aos Campos de Marte / Domínios Celestiais de Guerra (para até 8 criaturas). RISCO POLÍTICO: a posse por mortais não autorizados ou demônios atrai imediatamente a caça implacável de Valquírias e Celestiais."
    }),
    trv({
      id: "trv_chapeu_disfarces",
      name: "Chapéu de Disfarces",
      rarity: "Incomum",
      itemType: "Vestimenta",
      themes: ["implements", "arcana"],
      attunement: true,
      valuePo: 400,
      weightKg: 0.2,
      unidentifiedName: "Chapéu Comum com Runas Vermelhas Bordadas no Forro",
      surfaceDesc: "Chapéu macio cujas linhas vermelhas internas nunca desaparecem, não importa o formato que assuma.",
      effect: "Ação: altera a aparência do chapéu (para elmo, capuz, touca, coroa ou chapéu elegante) e modifica magicamente seu rosto, cabelos, olhos, voz leve e aparência geral como a magia Disfarçar-se (sem limite de usos, dura enquanto o chapéu permanecer na cabeça). Não copia identidades exatas com perfeição absoluta (Investigação CD 15 revela inconsistências)."
    }),
    trv({
      id: "trv_chapeu_teleportacao",
      name: "Chapéu de Teleportação",
      rarity: "Lendário",
      itemType: "Vestimenta",
      themes: ["arcana", "implements"],
      attunement: true,
      valuePo: 110000,
      weightKg: 0.25,
      unidentifiedName: "Turbante Azul Bordado com Estrela e Meia-Lua",
      surfaceDesc: "Turbante de seda azul-noite cujos bordados prateados cintilam suavemente ao vento.",
      effect: "Ação (1× a cada 7 dias): você toca a estrela bordada e conjura Teleporte SEM CHANCE DE ERRO para qualquer local que você já tenha visitado ou visto com clareza dentro do mesmo continente (transportando você e até 1 aliado voluntário tocado, ou até 50 kg de carga)."
    }),
    trv({
      id: "trv_chapeu_conhecimento",
      name: "Chapéu do Conhecimento de AlexSunders",
      rarity: "Incomum",
      itemType: "Vestimenta",
      themes: ["arcana", "implements"],
      attunement: true,
      valuePo: 350,
      weightKg: 0.2,
      unidentifiedName: "Chapéu de Estudioso com Borla Dourada",
      surfaceDesc: "Encomendado por um mago preguiçoso para dispensar anos de estudo; sussurra lembretes úteis na mente.",
      effect: "Vinculado a 1 área de saber escolhida pelo Mestre (1 Perícia de Inteligência ou Medicina, 1 Ferramenta Artística ou 1 Idioma clássico). Enquanto o vestir e mantiver sintonizado, você adquire proficiência plena naquela perícia/ferramenta/idioma (ou Especialização / +2 adicional se já possuir proficiência)."
    }),
    trv({
      id: "trv_chapeu_sonhos",
      name: "Chapéu dos Sonhos",
      rarity: "Raro",
      itemType: "Vestimenta",
      themes: ["arcana"],
      attunement: true,
      valuePo: 2400,
      weightKg: 0.2,
      unidentifiedName: "Touca de Veludo Índigo Bordada com Fases da Lua",
      surfaceDesc: "Tecido macio que induz sonhos extraordinariamente vívidos e memoráveis em noites específicas.",
      effect: "Usado ao dormir (com potência plena na fase lunar bordada no chapéu): concede domínio total sobre seus sonhos, imunidade a pesadelos mágicos e permite projetar sua consciência aos Reinos do Sonhar (como a magia Sonho, 1×/Descanso Longo, podendo enviar mensagens ou explorar reinos oníricos lembrando cada detalhe ao despertar)."
    }),
    trv({
      id: "trv_chave_magica",
      name: "Chave Mágica ('Abre-te Sésamo')",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["implements", "arcana"],
      valuePo: 2800,
      weightKg: 0.1,
      unidentifiedName: "Chave Antiga de Prata de Dentes Mutáveis",
      surfaceDesc: "Chave ornamentada cuja ponta metálica parece derreter e remodelar-se lentamente quando aproximada de fechaduras.",
      effect: "3 cargas (recupera 1d3 ao amanhecer): Ação, segurando a chave diante de qualquer fechadura, cadeado ou algema NÃO-MÁGICA e pronunciando 'Abre-te Sésamo', os dentes se moldam perfeitamente abrindo o mecanismo em silêncio sem exigir teste de Ferramentas de Ladrão (não abre trancas seladas por magia nem desarma armadilhas acopladas)."
    }),
    trv({
      id: "trv_chave_prateada_questor",
      name: "Chave Prateada de Questor",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      attunement: true,
      valuePo: 26000,
      weightKg: 0.1,
      unidentifiedName: "Chave Longa de Prata com Cabo em Forma de Casa",
      surfaceDesc: "Item único concebido pelo viajante Questor que gira suavemente mesmo quando virada no ar vazio.",
      effect: "Ação (1× a cada 30 dias): ao girar a chave em pleno ar, surge uma porta sem paredes conduzindo a um chalé astral confortável (2 quartos, sala, cozinha, banho, clima ameno, comida e água para até 5 pessoas por até 7 dias). Ao fechar a porta por dentro, ela desaparece completamente do mundo físico (protegendo o grupo de qualquer ataque ou detecção); ao reabri-la, retorna ao exato ponto de origem."
    }),

    /* ===================== CHICOTES, CHIFRES & CINTOS ===================== */
    trv({
      id: "trv_chicote_escalada",
      name: "Chicote de Escalada",
      rarity: "Comum",
      itemType: "Arma",
      themes: ["implements", "armaments"],
      valuePo: 100,
      weightKg: 1.2,
      unidentifiedName: "Chicote de Couro Trançado com Ponta em Gancho",
      surfaceDesc: "Chicote robusto de 4,5 metros cujo nó terminal se enrola com firmeza sobrenatural em galhos e gárgulas.",
      effect: "Funciona como Chicote comum em combate (sem bônus de ataque/dano). Ação Utilizar: estalado na direção de qualquer ponto de apoio firme a até 4,5 m (muro, galho, viga, gancho), enrola-se automaticamente sustentando até 120 kg, concedendo Vantagem em testes de Atletismo para escalar ou balançar sobre fossos. Um puxão seco o desamarra instantaneamente."
    }),
    trv({
      id: "trv_chicote_sagrado_aifrahem",
      name: "Chicote Sagrado de Aifrahem",
      rarity: "Muito Raro",
      itemType: "Arma",
      themes: ["relics", "armaments"],
      attunement: "Requer Sintonização por criatura Boa ou devota",
      cursed: true,
      valuePo: 34000,
      weightKg: 1.5,
      magicBonus: 2,
      unidentifiedName: "Chicote de Couro Branco com Elos Dourados",
      surfaceDesc: "Forjado pelo mago Merlain para combater os servos das trevas; zune com força estática perto de mortos-vivos.",
      effect: "Chicote mágico +2 (eficaz especialmente contra Mortos-Vivos e Corruptores). Sente automaticamente Mortos-Vivos e Corruptores em 9 m de raio (mesmo escondidos). Acertar um Morto-Vivo/Corruptor emite dor sagrada em 3 m (inimigos desse tipo fazem TR CON CD 16 ou ficam Incapacitados até o fim do próximo turno). 3×/amanhecer ('Castigo de Deus', 1× por alvo): soma +4d6 Elétrico/Radiante ao golpe (TR CON CD 16 metade). PENITÊNCIA: usado para fins malignos, o chicote atinge o próprio portador!"
    }),
    trv({
      id: "trv_chifre_animar_mortos",
      name: "Chifre de Animar os Mortos",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      attunement: true,
      valuePo: 3600,
      weightKg: 0.8,
      unidentifiedName: "Corneta de Chifre Negro Gravada com Ossos",
      surfaceDesc: "Chifre escurecido que emite um som grave e úmido capaz de fazer a terra de cemitérios estremecer.",
      effect: "Ação (1× por noite): ao soprar a corneta, o cadáver ou esqueleto mais próximo em um raio de 18 metros ergue-se como Zumbi (se intacto) ou Esqueleto sob seu controle absoluto até ser destruído (limite máximo de 4 mortos-vivos ativos simultaneamente por este chifre; conjurar um quinto faz o mais antigo desmoronar)."
    }),
    trv({
      id: "trv_chifre_anulacao_mistica",
      name: "Chifre de Anulação Mística (Ordem do Graal)",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "relics"],
      attunement: true,
      valuePo: 28000,
      weightKg: 1,
      unidentifiedName: "Chifre de Carneiro Montanhês com Bocal de Ferro Frio",
      surfaceDesc: "Esculpido por um mago da Ordem do Graal; seu toque abafa instantaneamente o brilho de runas próximas.",
      effect: "Ação (1× a cada 7 dias): ao soar o chifre, uma onda antimágica silenciosa percorre um raio de 24 metros. Todos os itens mágicos (não Artefatos) dentro da área perdem todas as propriedades mágicas por 1 minuto (itens muito raros/lendários fazem TR de Carisma do portador CD 17 para resistir). EXCLUSÃO PROTETORA: todos os itens mágicos pertencentes a você a até 1,5 m permanecem funcionando normalmente!"
    }),
    trv({
      id: "trv_chifre_chamar_animais",
      name: "Chifre de Chamar Animais Selvagens",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["implements", "relics"],
      valuePo: 2600,
      weightKg: 0.8,
      unidentifiedName: "Corneta de Chifre Polido com Entalhes de Feras",
      surfaceDesc: "Chifre de caça tradicional cujo eco grave viaja quilômetros através de vales e florestas.",
      effect: "Ação (1×/amanhecer): mentalize uma espécie de Besta (ou Monstruosidade irracional na variante rara) e sopre o chifre. Se houver exemplares num raio de 15 km, 1d4 bestas (ND somado até 4) acodem o mais rápido possível (chegando em 1d10 minutos). Elas obedecem às suas ordens por 1 minuto (não desaparecem depois — passam a agir conforme sua natureza selvagem)."
    }),
    trv({
      id: "trv_chifre_rinoceronte",
      name: "Chifre do Rinoceronte",
      rarity: "Raro",
      itemType: "Vestimenta",
      themes: ["armaments"],
      attunement: true,
      valuePo: 2800,
      weightKg: 1.5,
      unidentifiedName: "Tiara de Couro Reforçado com Grande Chifre Curvo",
      surfaceDesc: "Trazido por exploradores africanos; ajusta-se firmemente à testa endurecendo pescoço e ombros para investidas.",
      effect: "Enquanto vestir esta tiara, você recebe +1 em TR de Força contra ser empurrado ou derrubado. INVESTIDA BRUTAL (Ação; recarrega após 3 rodadas): se mover ao menos 6 metros em linha reta em direção a uma criatura ou porta, realiza um ataque mágico de chifrada (+PB+FOR) causando 4d6 + FOR de dano Perfurante (dano dobrado contra portas/objetos) e forçando o alvo a passar em TR de Força CD 15 ou cair Caído."
    }),
    trv({
      id: "trv_cinto_serpente",
      name: "Cinto da Serpente",
      rarity: "Raro",
      itemType: "Vestimenta",
      themes: ["implements", "armaments"],
      valuePo: 3200,
      weightKg: 0.5,
      unidentifiedName: "Cinto de Pele de Cobra com Fivela em Cabeça de Víbora",
      surfaceDesc: "Cinto flexível de escamas polidas (Naja, Anaconda, Coral ou Ninho de Cobras) que desliza suavemente nos dedos.",
      effect: "Ação (1×/amanhecer): retire o cinto e arremesse-o ao solo pronunciando o comando — ele transforma-se por 1 minuto em uma serpente viva leal aos seus comandos mentais (Serpente Venenosa Gigante, Serpente Constritora Gigante ou Enxame de Serpentes Venenosas, conforme o modelo do cinto). Se reduzida a 0 PV, reverte a cinto e precisa de 7 dias para regenerar sua magia."
    }),
    trv({
      id: "trv_cinto_castidade_magico",
      name: "Cinto de Selo Mágico de Brindolise",
      rarity: "Comum",
      itemType: "Vestimenta",
      themes: ["arcana", "implements"],
      valuePo: 100,
      weightKg: 1.2,
      unidentifiedName: "Cinto Metálico Filigranado com Runa de Tranca",
      surfaceDesc: "Peça medieval engenhosa criada pelo mago Brindolise; fecha-se sem buraco de fechadura visível.",
      effect: "Quando vestido e selado pela palavra de comando de seu criador ou ativador, tranca-se magicamente sem poder ser aberto por ferramentas mundanas (Atletismo CD 25). Abre-se imediatamente mediante a palavra de desativação gravada na runa do ativador ou através das magias Dissipar Magia ou Arrombar."
    }),
    trv({
      id: "trv_cinto_piratas",
      name: "Cinto dos Piratas",
      rarity: "Comum",
      itemType: "Vestimenta",
      themes: ["implements"],
      valuePo: 90,
      weightKg: 0.4,
      unidentifiedName: "Cinturão Adornado de Marinheiro",
      surfaceDesc: "Indistinguível de um cinto comum de bucaneiro, cobiçado por marujos que jamais aprenderam a nadar.",
      effect: "Efeito contínuo e discreto: enquanto o vestir, você torna-se incapaz de afundar na água — flutuando automaticamente na superfície mesmo usando roupas pesadas ou inconsciente (imune a afogamento por exaustão na superfície). Ação Bônus: pode desativar a flutuação por até 1 minuto para mergulhar; ao fim do prazo, puxa-o suavemente de volta à tona."
    })
  ];

  const reg = global.LIVRO_ALMA_REGISTRO_ITENS_MAGICOS || global.LIVRO_ALMA_ITENS_MAGICOS;
  if (reg && typeof reg.registerMagicItems === "function") {
    reg.registerMagicItems(TREVAS_LOTE_04, {
      packId: "trevas_lote_04",
      label: "Trevas/Arkanum — Lote 04 (Broches a Cintos • 54 itens)",
      source: "Trevas/Arkanum",
      priority: 3
    });
  }

  global.LIVRO_ALMA_TREVAS_LOTE_04 = TREVAS_LOTE_04;
})(window);
