/* ============================================================================
   LIVRO DA ALMA v7.2 — LOTE 3C, ENTREGA 3.14a: TALENTOS DE ORIGEM (50)
   Arquivo: data/talentos/origem.js
   Dependência: data/talentos/registro-talentos.js (LIVRO_ALMA_TALENTOS)
   Conteúdo (Total: 50 Talentos de Origem — Nível 1, sem bônus de atributo):
     - 10 Talentos de Origem Oficiais (PHB 2024)
     - 4 Talentos de Origem do Guia da Campanha
     - 15 Talentos de Origem Clássicos de Fantasia
     - 7 Talentos Integrados às Bancadas & Mecânicas do Livro da Alma
     - 8 Talentos de Origem Universais Extras
     - 6 Novos Talentos de Origem v7.2 (incluindo 2 com Proficiência em Armas
       de Fogo: Atirador de Pólvora e Pistoleiro de Fronteira)
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_TALENTOS || typeof global.LIVRO_ALMA_TALENTOS.registerFeatPack !== "function") {
    console.error("LIVRO_ALMA_TALENTOS não encontrado. Carregue registro-talentos.js antes de origem.js.");
    return;
  }

  global.LIVRO_ALMA_TALENTOS.registerFeatPack("Talentos de Origem (50)", [
    /* ========================================================================
       BLOCO 1: 10 TALENTOS DE ORIGEM OFICIAIS (PHB 2024)
       ======================================================================== */
    {
      id: "alerta", name: "Alerta", enName: "Alert", category: "origem", source: "PHB 2024",
      prereqText: "Nenhum", prereq: { ruleId: "feat_alerta" }, asiChoices: null, repeatable: false,
      summary: "Soma seu Bônus de Proficiência na Iniciativa e pode trocar de Iniciativa com um aliado.",
      benefits: [
        "Proficiência na Iniciativa: soma seu BP nas rolagens de Iniciativa.",
        "Troca de Iniciativa: logo após rolar Iniciativa, pode trocar sua posição com 1 aliado voluntário (se nenhum estiver Incapacitado)."
      ],
      mechanical: { initAddBP: true }
    },
    {
      id: "artifice_habilidoso", name: "Artífice Habilidoso", enName: "Crafter", category: "origem", source: "PHB 2024",
      prereqText: "Nenhum", prereq: { ruleId: "feat_artifice_habilidoso" }, asiChoices: null, repeatable: false,
      summary: "Proficiência em 3 Ferramentas de Artesão, 20% de desconto em itens não mágicos e criação rápida.",
      benefits: [
        "Ganha proficiência em 3 Ferramentas de Artesão à escolha.",
        "Desconto de 20% ao comprar itens não mágicos.",
        "Criação Rápida: após Descanso Longo, cria 1 item simples (corda, tocha, pá, escada, etc.) que dura até o próximo Descanso Longo."
      ],
      mechanical: { grantToolChoices: { count: 3, category: "Artesão" }, nonMagicDiscountPct: 20 }
    },
    {
      id: "atacante_selvagem", name: "Atacante Selvagem", enName: "Savage Attacker", category: "origem", source: "PHB 2024",
      prereqText: "Nenhum", prereq: { ruleId: "feat_atacante_selvagem" }, asiChoices: null, repeatable: false,
      summary: "1×/turno ao acertar com arma, rola os dados de dano da arma duas vezes e escolhe o maior.",
      benefits: [
        "Uma vez por turno, ao acertar um alvo com uma arma, você pode rolar os dados de dano da arma duas vezes e usar qualquer um dos resultados."
      ]
    },
    {
      id: "brigao_de_taverna", name: "Brigão de Taverna", enName: "Tavern Brawler", category: "origem", source: "PHB 2024",
      prereqText: "Nenhum", prereq: { ruleId: "feat_brigao_de_taverna" }, asiChoices: null, repeatable: false,
      summary: "Ataque Desarmado vira 1d4 + FOR, rerrola 1s, empurra 1,5 m e dá proficiência em armas improvisadas.",
      benefits: [
        "Ataque Desarmado Aprimorado: causa 1d4 + FOR de dano de Concussão.",
        "Rerrolagens de Dano: ao rolar 1 no dado de dano desarmado, rerrola o dado.",
        "Armas Improvisadas: você tem proficiência com armas improvisadas.",
        "Empurrão (1×/turno): ao acertar com Ataque Desarmado, empurra o alvo 1,5 m além do dano."
      ],
      mechanical: { unarmedMinDie: "1d4" }
    },
    {
      id: "curandeiro_talento", name: "Curandeiro", enName: "Healer", category: "origem", source: "PHB 2024",
      prereqText: "Nenhum", prereq: { ruleId: "feat_curandeiro_talento" }, asiChoices: null, repeatable: false,
      summary: "Usa Kit de Primeiros Socorros para curar Dados de Vida em combate e rerrola 1s em curas.",
      benefits: [
        "Médico de Batalha: ação Utilizar (1 uso do Kit) faz 1 criatura a 1,5 m gastar 1 Dado de Vida e recuperar o valor rolado + seu BP.",
        "Rerrolagens de Cura: sempre que rolar 1 em um dado de cura (por magia ou por este talento), rerrola o dado."
      ]
    },
    {
      id: "habilidoso", name: "Habilidoso", enName: "Skilled", category: "origem", source: "PHB 2024",
      prereqText: "Nenhum", prereq: { ruleId: "feat_habilidoso" }, asiChoices: null, repeatable: true,
      summary: "Ganha proficiência em qualquer combinação de 3 Perícias ou Ferramentas (repetível).",
      benefits: [
        "Escolha qualquer combinação de 3 Perícias ou Ferramentas para ganhar proficiência.",
        "Repetível: você pode escolher este talento mais de uma vez."
      ]
    },
    {
      id: "iniciado_em_magia", name: "Iniciado em Magia", enName: "Magic Initiate", category: "origem", source: "PHB 2024",
      prereqText: "Nenhum", prereq: { ruleId: "feat_iniciado_em_magia" }, asiChoices: null, repeatable: true,
      summary: "Escolhe Clérigo, Druida ou Mago: aprende 2 Truques + 1 magia de 1º círculo (1×/Longo grátis + slots).",
      benefits: [
        "Escolha uma lista (Clérigo, Druida ou Mago) e o atributo de conjuração (INT, SAB ou CAR).",
        "Aprende 2 Truques e 1 magia de 1º círculo sempre preparada (1×/Descanso Longo sem espaço + pode lançar com seus espaços).",
        "Repetível (escolhendo uma lista de classe diferente a cada vez)."
      ],
      mechanical: { grantsSpellcasting: true }
    },
    {
      id: "musico", name: "Músico", enName: "Musician", category: "origem", source: "PHB 2024",
      prereqText: "Nenhum", prereq: { ruleId: "feat_musico" }, asiChoices: null, repeatable: false,
      summary: "Proficiência em 3 Instrumentos Musicais e concede Inspiração Heroica a aliados após descansos.",
      benefits: [
        "Proficiência com 3 Instrumentos Musicais à sua escolha.",
        "Canção Encorajadora: ao terminar Descanso Curto ou Longo tocando, concede Inspiração Heroica a até BP aliados que ouvirem."
      ],
      mechanical: { grantToolChoices: { count: 3, category: "Instrumento" } }
    },
    {
      id: "sortudo", name: "Sortudo", enName: "Lucky", category: "origem", source: "PHB 2024",
      prereqText: "Nenhum", prereq: { ruleId: "feat_sortudo" }, asiChoices: null, repeatable: false,
      summary: "BP Pontos de Sorte por Descanso Longo para dar Vantagem a si ou Desvantagem a um atacante.",
      benefits: [
        "Você tem Pontos de Sorte iguais ao seu BP (recuperados em Descanso Longo).",
        "Gaste 1 ponto para ganhar Vantagem em um Teste de d20 seu, OU impor Desvantagem em uma jogada de ataque contra você."
      ],
      mechanical: { resourcePool: { id: "feat_sortudo", name: "Pontos de Sorte", max: "BP", rest: "long" } }
    },
    {
      id: "vigoroso", name: "Vigoroso", enName: "Tough", category: "origem", source: "PHB 2024",
      prereqText: "Nenhum", prereq: { ruleId: "feat_vigoroso" }, asiChoices: null, repeatable: false,
      summary: "Seus Pontos de Vida Máximos aumentam em +2 por nível de personagem.",
      benefits: [
        "Ao adquirir este talento, seus PV Máximos aumentam em 2 × seu nível atual.",
        "A cada novo nível ganho, seus PV Máximos sobem em +2 adicionais."
      ],
      mechanical: { hpPerLevel: 2 }
    },

    /* ========================================================================
       BLOCO 2: 4 TALENTOS DE ORIGEM DO GUIA DA CAMPANHA
       ======================================================================== */
    {
      id: "ataque_giratorio", name: "Ataque Giratório", enName: "Whirlwind Attack", category: "origem", source: "Guia da Campanha",
      prereqText: "Nenhum", prereq: { ruleId: "feat_ataque_giratorio" }, asiChoices: null, repeatable: false,
      summary: "Executa um golpe circular atingindo criaturas adjacentes ao seu redor.",
      benefits: [
        "Com uma Ação (1×/Descanso Curto conforme regra da mesa), realiza um golpe giratório com arma CaC contra criaturas hostis a até 1,5 m de você.",
        "Combina com armas Cortantes e de Alcance para controle de cercos desde o nível 1."
      ],
      mechanical: { resourcePool: { id: "feat_ataque_giratorio", name: "Ataque Giratório", max: 1, rest: "short" } }
    },
    {
      id: "aprendiz_de_magia", name: "Aprendiz de Magia", enName: "Spell Apprentice", category: "origem", source: "Guia da Campanha",
      prereqText: "Nenhum", prereq: { ruleId: "feat_aprendiz_de_magia" }, asiChoices: null, repeatable: false,
      summary: "Treinamento arcano/místico inicial concedendo truques e afinidade mágica básica.",
      benefits: [
        "Concede acesso inicial a conjuração básica (1 truque + estudo mágico) e destrava a sub-aba Grimório de Magias.",
        "Permite usar Focos de Conjuração e ativar pergaminhos da lista escolhida."
      ],
      mechanical: { grantsSpellcasting: true }
    },
    {
      id: "iniciado_cozinha_magica", aliases: ["iniciado_em_cozinha_magica"],
      name: "Iniciado em Cozinha Mágica", enName: "Culinary Magic Initiate", category: "origem", source: "Guia da Campanha",
      prereqText: "Nenhum", prereq: { ruleId: "feat_iniciado_cozinha_magica" }, asiChoices: null, repeatable: false,
      summary: "Proficiência em Utensílios de Cozinheiro e preparo básico de receitas da Cozinha Monstruosa.",
      benefits: [
        "Ganha proficiência em Utensílios de Cozinheiro e libera a Bancada de Cozinha Monstruosa (quando portar Utensílios físicos no Inventário).",
        "Pode preparar Refeições Mágicas básicas com Mutações Fracas a partir de criaturas abatidas."
      ],
      mechanical: { grantTools: ["utensilios_cozinheiro"] }
    },
    {
      id: "talento_cultural", name: "Talento Cultural", enName: "Cultural Talent", category: "origem", source: "Guia da Campanha",
      prereqText: "Nenhum", prereq: { ruleId: "feat_talento_cultural" }, asiChoices: null, repeatable: false,
      summary: "Herança de sua terra natal: idiomas, armas tradicionais ou ofícios regionais.",
      benefits: [
        "Concede proficiência cultural adicional: 1 idioma regional, 1 perícia histórica/social e proficiência com 1 arma ou ferramenta tradicional acordada com o Mestre."
      ]
    },

    /* ========================================================================
       BLOCO 3: 15 TALENTOS DAS ORIGENS CLÁSSICAS DE FANTASIA
       ======================================================================== */
    {
      id: "coracao_inabalavel", name: "Coração Inabalável", enName: "Steadfast Heart", category: "origem", source: "Livro da Alma",
      prereqText: "Nenhum", prereq: { ruleId: "feat_coracao_inabalavel" }, asiChoices: null, repeatable: false,
      summary: "Vantagem em TR contra Amedrontado e Reação de bravura que concede PV Temporários a um aliado.",
      benefits: [
        "Disciplina de Cavaleiro: você tem Vantagem em Testes de Resistência para evitar ou encerrar a condição Amedrontado.",
        "Grito de Honra (1×/Descanso Curto): como Reação quando um aliado a até 9 m falha em um TR contra medo ou cai para ≤ 50% PV, concede a ele 1d6 + seu BP em PV Temporários."
      ],
      mechanical: { resourcePool: { id: "feat_coracao_inabalavel", name: "Grito de Honra", max: 1, rest: "short" } }
    },
    {
      id: "rastreador_implacavel", name: "Rastreador Implacável", enName: "Relentless Tracker", category: "origem", source: "Livro da Alma",
      prereqText: "Nenhum", prereq: { ruleId: "feat_rastreador_implacavel" }, asiChoices: null, repeatable: false,
      summary: "Marca um alvo visível como Presa: Vantagem para rastreá-lo e +1d4 de dano no 1º acerto do combate.",
      benefits: [
        "Marca de Contrato (Ação Bônus): designa 1 criatura visível a até 27 m como sua Presa por 24 horas (1×/Descanso Curto).",
        "Você tem Vantagem em testes de Sobrevivência e Investigação para rastrear sua Presa, e seu primeiro ataque bem-sucedido contra ela no combate causa +1d4 de dano extra."
      ],
      mechanical: { resourcePool: { id: "feat_rastreador_implacavel", name: "Marca de Contrato", max: 1, rest: "short" } }
    },
    {
      id: "sombra_urbana", name: "Sombra Urbana", enName: "Urban Shadow", category: "origem", source: "Livro da Alma",
      prereqText: "Nenhum", prereq: { ruleId: "feat_sombra_urbana" }, asiChoices: null, repeatable: false,
      summary: "Mistura-se a multidões e becos, lê lábios a 18 m e troca de disfarce em metade do tempo.",
      benefits: [
        "Leitura Silenciosa: consegue ler lábios de qualquer criatura visível a até 18 m que fale um idioma que você conheça.",
        "Fuga na Multidão: em ambientes urbanos ou com 3+ pessoas próximas, você pode usar Esconder-se mesmo com apenas cobertura leve e reduz pela metade o tempo para aplicar disfarces."
      ]
    },
    {
      id: "sangue_de_arena", name: "Sangue de Arena", enName: "Arena Blood", category: "origem", source: "Livro da Alma",
      prereqText: "Nenhum", prereq: { ruleId: "feat_sangue_de_arena" }, asiChoices: null, repeatable: false,
      summary: "Ganha PV Temporários ao conseguir Crítico ou derrubar um inimigo e faz provocação teatral.",
      benefits: [
        "Fôlego da Torcida (BP×/Descanso Longo): ao conseguir um Acerto Crítico ou reduzir um inimigo a 0 PV, ganha PV Temporários iguais a 1d6 + seu BP.",
        "Provocação de Arena (Ação Bônus, 1×/Curto): 1 inimigo a 9 m que possa ouvi-lo faz TR de Sabedoria (CD 8 + BP + CAR/FOR) ou tem Desvantagem no próximo ataque contra qualquer alvo que não seja você."
      ],
      mechanical: { resourcePool: { id: "feat_sangue_de_arena", name: "Fôlego da Torcida", max: "BP", rest: "long" } }
    },
    {
      id: "lobo_do_mar", name: "Lobo do Mar", enName: "Sea Dog", category: "origem", source: "Livro da Alma",
      prereqText: "Nenhum", prereq: { ruleId: "feat_lobo_do_mar" }, asiChoices: null, repeatable: false,
      summary: "Equilíbrio impecável em terreno instável, deslocamento de natação/escalada em cordames e golpe sujo.",
      benefits: [
        "Pés de Convés: Vantagem em testes e TR para não ser derrubado Caído em superfícies escorregadias, estreitas ou em movimento, e escalar cordas/mastros não custa movimento extra.",
        "Truque de Corsário (1×/Descanso Curto): como Ação Bônus após acertar CaC, joga areia/capa nos olhos do alvo (TR DES CD 8 + BP + DES ou fica Cego até o fim do seu turno)."
      ],
      mechanical: { resourcePool: { id: "feat_lobo_do_mar", name: "Truque de Corsário", max: 1, rest: "short" } }
    },
    {
      id: "esperanca_do_povo", name: "Esperança do Povo", enName: "People's Hope", category: "origem", source: "Livro da Alma",
      prereqText: "Nenhum", prereq: { ruleId: "feat_esperanca_do_povo" }, asiChoices: null, repeatable: false,
      summary: "Ação Ajudar alcança até 9 m e concede +1d4 no teste do aliado; acolhimento fácil em vilarejos.",
      benefits: [
        "Voz que Inspira: quando usa a ação Ajudar para auxiliar um aliado em um teste de habilidade ou ataque, pode fazê-lo a até 9 m se o aliado puder ouvi-lo; 1×/Descanso Curto, o aliado também soma +1d4 ao resultado.",
        "Hospitalidade Popular: camponeses, estalajadeiros e trabalhadores comuns tendem a abrigar você e seus aliados gratuitamente quando não houver perigo direto."
      ],
      mechanical: { resourcePool: { id: "feat_esperanca_do_povo", name: "Apoio +1d4", max: 1, rest: "short" } }
    },
    {
      id: "filho_das_estradas", name: "Filho das Estradas", enName: "Child of the Wilds", category: "origem", source: "Livro da Alma",
      prereqText: "Nenhum", prereq: { ruleId: "feat_filho_das_estradas" }, asiChoices: null, repeatable: false,
      summary: "Marcha incansável, ignora o 1º Terreno Difícil natural por turno e forrageia o dobro de comida/água.",
      benefits: [
        "Passo Mateiro: os primeiros 3 metros de Terreno Difícil natural que você atravessar em cada turno não custam deslocamento extra.",
        "Provisão do Ermo: ao forragear comida ou água durante viagens, você encontra o dobro do normal e sempre prevê mudanças climáticas das próximas 24 horas."
      ]
    },
    {
      id: "olho_clinico", name: "Olho Clínico", enName: "Sharp Eye", category: "origem", source: "Livro da Alma",
      prereqText: "Nenhum", prereq: { ruleId: "feat_olho_clinico" }, asiChoices: null, repeatable: false,
      summary: "+2 em Investigação e Intuição Passivas e analisa 1 inimigo em combate como Ação Bônus.",
      benefits: [
        "Dedução Rápida: sua Investigação Passiva e Intuição Passiva aumentam em +2.",
        "Estudar Alvo (Ação Bônus, BP×/Descanso Longo): faz teste de Investigação ou Intuição (CD 12) contra 1 criatura visível a 18 m para descobrir 1 dado tático (maior/menor atributo, Resistência, Vulnerabilidade ou se está com ≤ 50% PV)."
      ],
      mechanical: { resourcePool: { id: "feat_olho_clinico", name: "Estudar Alvo", max: "BP", rest: "long" } }
    },
    {
      id: "estudioso_de_feras", name: "Estudioso de Feras", enName: "Monster Scholar", category: "origem", source: "Livro da Alma",
      prereqText: "Nenhum", prereq: { ruleId: "feat_estudioso_de_feras" }, asiChoices: null, repeatable: false,
      summary: "Vantagem para recordar fraquezas de monstros e +1d4 no primeiro ataque contra criaturas analisadas.",
      benefits: [
        "Bestiário Mental: você tem Vantagem em testes de INT ou SAB para recordar traços, habitats, fraquezas e imunidades de Feras, Monstruosidades, Mortos-Vivos e Aberrações.",
        "Golpe Estudado (1×/Descanso Curto): após identificar uma criatura ou observar um turno dela, seu próximo ataque bem-sucedido contra ela causa +1d4 de dano extra."
      ],
      mechanical: { resourcePool: { id: "feat_estudioso_de_feras", name: "Golpe Estudado", max: 1, rest: "short" } }
    },
    {
      id: "maos_ligeiras", name: "Mãos Ligeiras", enName: "Quick Hands", category: "origem", source: "Livro da Alma",
      prereqText: "Nenhum", prereq: { ruleId: "feat_maos_ligeiras" }, asiChoices: null, repeatable: false,
      summary: "Interage com 2 objetos por turno, oculta itens pequenos com Vantagem e usa itens mundanos com Ação Bônus.",
      benefits: [
        "Destreza de Beco: você pode sacar/guardar até 2 itens leves ou interagir com 2 objetos por turno gratuitamente, e tem Vantagem em Prestidigitação para ocultar objetos pequenos no corpo.",
        "Uso Rápido (BP×/Descanso Longo): pode usar a ação Utilizar para arremessar estrepes, esferas de metal, óleo ou abrir uma fechadura como Ação Bônus."
      ],
      mechanical: { resourcePool: { id: "feat_maos_ligeiras", name: "Uso Rápido", max: "BP", rest: "long" } }
    },
    {
      id: "desbravador_de_ruinas", name: "Desbravador de Ruínas", enName: "Ruin Delver", category: "origem", source: "Livro da Alma",
      prereqText: "Nenhum", prereq: { ruleId: "feat_desbravador_de_ruinas" }, asiChoices: null, repeatable: false,
      summary: "Vantagem para detectar portas secretas e armadilhas, e Resistência contra dano de armadilhas 1×/Curto.",
      benefits: [
        "Senso de Tumbas: você tem Vantagem em testes de Percepção e Investigação para localizar portas secretas, alçapões e gatilhos de armadilhas.",
        "Reflexo de Explorador (1×/Descanso Curto): como Reação ao disparar uma armadilha ou perigo ambiental, você ganha Resistência ao dano causado por ela naquele gatilho."
      ],
      mechanical: { resourcePool: { id: "feat_desbravador_de_ruinas", name: "Reflexo de Explorador", max: 1, rest: "short" } }
    },
    {
      id: "cicatrizes_de_guerra", name: "Cicatrizes de Guerra", enName: "Battle Scars", category: "origem", source: "Livro da Alma",
      prereqText: "Nenhum", prereq: { ruleId: "feat_cicatrizes_de_guerra" }, asiChoices: null, repeatable: false,
      summary: "Cura extra ao gastar Dados de Vida no Descanso Curto e aguenta 1 golpe letal ficando com 1 PV (1×/Longo).",
      benefits: [
        "Corpo Calejado: quando gasta Dados de Vida em um Descanso Curto, o valor mínimo recuperado por dado (antes da CON) é igual ao seu BP.",
        "Recusa em Cair (1×/Descanso Longo): quando for reduzido a 0 PV por dano não-crítico sem morrer instantaneamente, pode escolher cair para 1 PV no lugar."
      ],
      mechanical: { resourcePool: { id: "feat_cicatrizes_de_guerra", name: "Recusa em Cair", max: 1, rest: "long" } }
    },
    {
      id: "cirurgiao_de_batalha", name: "Cirurgião de Batalha", enName: "Battlefield Surgeon", category: "origem", source: "Livro da Alma",
      prereqText: "Nenhum", prereq: { ruleId: "feat_cirurgiao_de_batalha" }, asiChoices: null, repeatable: false,
      summary: "Estanca Hemorragia e estabiliza aliados como Ação Bônus, concedendo +BP PV ao estabilizar.",
      benefits: [
        "Triagem Relâmpago: você pode estabilizar uma criatura a 0 PV ou estancar a condição Hemorragia usando sua Ação Bônus (com teste de Medicina ou 1 uso de Kit de Primeiros Socorros).",
        "Sutura Firme (BP×/Descanso Longo): ao estabilizar um aliado caído ou encerrar Hemorragia dele, o aliado recupera PV iguais ao seu BP."
      ],
      mechanical: { resourcePool: { id: "feat_cirurgiao_de_batalha", name: "Sutura Firme", max: "BP", rest: "long" } }
    },
    {
      id: "lingua_de_prata", name: "Língua de Prata", enName: "Silver Tongue", category: "origem", source: "Livro da Alma",
      prereqText: "Nenhum", prereq: { ruleId: "feat_lingua_de_prata" }, asiChoices: null, repeatable: false,
      summary: "Aprende 2 idiomas adicionais e pode rerrolar 1 teste de Carisma falho por Descanso Curto.",
      benefits: [
        "Etiqueta Poliglota: você aprende 2 idiomas à sua escolha e sempre identifica formalidades, brasões e hierarquias de cortes locais.",
        "Contornar Gafe (1×/Descanso Curto): quando falhar em um teste de Persuasão, Enganação ou Intuição em uma conversa, você pode rerrolar o d20 e usar o novo resultado."
      ],
      mechanical: { resourcePool: { id: "feat_lingua_de_prata", name: "Contornar Gafe", max: 1, rest: "short" } }
    },
    {
      id: "instinto_de_sobrevivencia", name: "Instinto de Sobrevivência", enName: "Survival Instinct", category: "origem", source: "Livro da Alma",
      prereqText: "Nenhum", prereq: { ruleId: "feat_instinto_de_sobrevivencia" }, asiChoices: null, repeatable: false,
      summary: "Reação para recuar 3 m sem AdO quando um inimigo se aproxima e Vantagem em TR contra doenças/fome.",
      benefits: [
        "Esquiva Instintiva (1×/Descanso Curto): como Reação quando uma criatura hostil encerra seu movimento a até 1,5 m de você, pode mover-se até 3 m sem provocar Ataques de Oportunidade.",
        "Resistência de Rua: Vantagem em TR de Constituição contra doenças comuns, comida estragada e efeitos climáticos extremos."
      ],
      mechanical: { resourcePool: { id: "feat_instinto_de_sobrevivencia", name: "Esquiva Instintiva", max: 1, rest: "short" } }
    },

    /* ========================================================================
       BLOCO 4: 7 TALENTOS INTEGRADOS ÀS BANCADAS & MECÂNICAS DO LIVRO DA ALMA
       ======================================================================== */
    {
      id: "olho_de_forja", name: "Olho de Forja", enName: "Forge Eye", category: "origem", source: "Livro da Alma",
      prereqText: "Nenhum", prereq: { ruleId: "feat_olho_de_forja" }, asiChoices: null, repeatable: false,
      summary: "+2 em testes na Forja do Jogador (Tiers D–C), identifica materiais pelo toque e estende Óleo de Linhaça.",
      benefits: [
        "Têmpera Precisa: você soma +2 em testes de forja na Bancada do Jogador e consegue identificar instantaneamente o material base e o nível de desgaste de qualquer equipamento mundano que inspecionar por 1 minuto.",
        "Manutenção Impecável: ao aplicar Óleo de Linhaça Fervido em um equipamento, a proteção dura o dobro do tempo."
      ]
    },
    {
      id: "colhedor_de_ramos", name: "Colhedor de Ramos", enName: "Branch Gatherer", category: "origem", source: "Livro da Alma",
      prereqText: "Nenhum", prereq: { ruleId: "feat_colhedor_de_ramos" }, asiChoices: null, repeatable: false,
      summary: "Encontra +1 Ramo extra ao forragear e aprende 2 receitas comuns de Herbalismo desde o Nível 1.",
      benefits: [
        "Olhar Botânico: sempre que for bem-sucedido em um forrageio de Ramos, coleta +1 Ramo comum adicional da mesma cor rolada (ou 1 cor comum à escolha em 18+ no dado).",
        "Caderno de Ervas: começa com 2 receitas básicas de Herbalismo já conhecidas (requer Kit de Herbalismo físico para preparar)."
      ]
    },
    {
      id: "manuseio_de_polvora", name: "Manuseio de Pólvora", enName: "Powder Handling", category: "origem", source: "Livro da Alma",
      prereqText: "Nenhum", prereq: { ruleId: "feat_manuseio_de_polvora" }, asiChoices: null, repeatable: false,
      summary: "+1 na CD de bombas artesanais, ignora 1ª falha de ignição em ambiente úmido e arremessa bombas +3 m.",
      benefits: [
        "Pavio Seguro: o alcance de arremesso de bombas, frascos de ácido e fogo alquímico aumenta em +3 metros, e a CD das bombas que você fabrica aumenta em +1.",
        "Estabilidade Pirotécnica (1×/Descanso Longo): ao rolar 1 natural ao montar ou acender uma bomba na Bancada, evita a detonação acidental (apenas perde o tempo do preparo)."
      ],
      mechanical: { resourcePool: { id: "feat_manuseio_de_polvora", name: "Pavio Seguro", max: 1, rest: "long" } }
    },
    {
      id: "aprendiz_toxicologo", name: "Aprendiz Toxicólogo", enName: "Apprentice Toxicologist", category: "origem", source: "Livro da Alma",
      prereqText: "Nenhum", prereq: { ruleId: "feat_aprendiz_toxicologo" }, asiChoices: null, repeatable: false,
      summary: "Vantagem na extração de venenos de monstros abatidos, aplica veneno sem risco de se cortar e reconhece toxinas.",
      benefits: [
        "Extração Limpa: você tem Vantagem em testes de Natureza ou Kit de Venenos para extrair glândulas e toxinas de criaturas abatidas, e evita vazamentos acidentais em 1 natural (1×/Descanso Longo).",
        "Faro Químico: consegue detectar pelo cheiro ou aparência se comida, bebida ou lâmina contém veneno comum (teste de Medicina ou Natureza CD 12)."
      ],
      mechanical: { resourcePool: { id: "feat_aprendiz_toxicologo", name: "Extração Limpa", max: 1, rest: "long" } }
    },
    {
      id: "sensibilidade_a_reliquias", name: "Sensibilidade a Relíquias", enName: "Relic Sensitivity", category: "origem", source: "Livro da Alma",
      prereqText: "Nenhum", prereq: { ruleId: "feat_sensibilidade_a_reliquias" }, asiChoices: null, repeatable: false,
      summary: "Sintoniza itens em 10 minutos, percebe ecos mágicos a 9 m e avalia itens/orbes com precisão.",
      benefits: [
        "Sintonização Rápida: você pode se sintonizar (ou encerrar sintonização) com um item mágico ou Relíquia em apenas 10 minutos, em vez de 1 hora.",
        "Eco de Essência (1×/Descanso Curto): como Ação, concentra-se por 1 rodada para sentir se há algum item mágico, Relíquia desperta ou Orbe de Essência a até 9 metros (sem atravessar chumbo ou 30 cm de pedra)."
      ],
      mechanical: { resourcePool: { id: "feat_sensibilidade_a_reliquias", name: "Eco de Essência", max: 1, rest: "short" } }
    },
    {
      id: "melodia_da_estrada", name: "Melodia da Estrada", enName: "Roadside Ballad", category: "origem", source: "Livro da Alma",
      prereqText: "Nenhum", prereq: { ruleId: "feat_melodia_da_estrada" }, asiChoices: null, repeatable: false,
      summary: "Alivia o cansaço do grupo na estrada (+1d4 na recuperação do Descanso Curto) e garante hospedagem em tavernas.",
      benefits: [
        "Acorde de Descanso: durante um Descanso Curto em que você toque ou recite crônicas, até BP aliados que gastarem Dados de Vida recuperam +1d4 PV adicionais.",
        "Fama de Taberna: consegue facilmente encontrar abrigo e refeição modesta em tavernas em troca de uma apresentação noturna, além de captar boatos locais com Vantagem."
      ]
    },
    {
      id: "mecanico_de_campo", name: "Mecânico de Campo", enName: "Field Mechanic", category: "origem", source: "Livro da Alma",
      prereqText: "Nenhum", prereq: { ruleId: "feat_mecanico_de_campo" }, asiChoices: null, repeatable: false,
      summary: "Remendo emergencial remove 1 ponto de desgaste temporariamente e destrava armas emperradas como Ação Bônus.",
      benefits: [
        "Limpeza de Mecanismo: você pode destravar uma arma com a propriedade Emperrado usando sua Ação Bônus (em vez de Ação).",
        "Remendo de Emergência (1×/Descanso Longo): gastando 10 minutos com Ferramentas de Funileiro, anula temporariamente −1 de Desgaste de uma arma, armadura ou escudo até o próximo combate intenso."
      ],
      mechanical: { resourcePool: { id: "feat_mecanico_de_campo", name: "Remendo de Emergência", max: 1, rest: "long" } }
    },

    /* ========================================================================
       BLOCO 5: 8 TALENTOS DE ORIGEM UNIVERSAIS EXTRAS
       ======================================================================== */
    {
      id: "memoria_eidetica", name: "Memória Eidética", enName: "Eidetic Memory", category: "origem", source: "Livro da Alma",
      prereqText: "Nenhum", prereq: { ruleId: "feat_memoria_eidetica" }, asiChoices: null, repeatable: false,
      summary: "Memoriza mapas, rostos e textos vistos por 1 minuto e soma +1d4 em 1 teste de INT por Descanso Curto.",
      benefits: [
        "Arquivo Mental: você recorda com exatidão qualquer página, mapa, senha ou rosto observado atentamente nos últimos 30 dias.",
        "Estalo de Genialidade (1×/Descanso Curto): ao realizar um teste de Inteligência (Arcanismo, História, Investigação, Natureza ou Religião), pode somar +1d4 ao resultado."
      ],
      mechanical: { resourcePool: { id: "feat_memoria_eidetica", name: "Estalo de Genialidade", max: 1, rest: "short" } }
    },
    {
      id: "passos_silenciosos", name: "Passos Silenciosos", enName: "Silent Steps", category: "origem", source: "Livro da Alma",
      prereqText: "Nenhum", prereq: { ruleId: "feat_passos_silenciosos" }, asiChoices: null, repeatable: false,
      summary: "Move-se furtivamente sem reduzir ritmo de viagem, reduz dano de queda em 1d6 e salta mais longe.",
      benefits: [
        "Pisada Leve: você pode se mover furtivamente em ritmo normal de viagem sem sofrer penalidade, e reduz em 1d6 qualquer dano de queda que sofrer.",
        "Impulso Ágil: a distância dos seus saltos em distância aumenta em +1,5 metro."
      ]
    },
    {
      id: "alma_resiliente", name: "Alma Resiliente", enName: "Resilient Soul", category: "origem", source: "Livro da Alma",
      prereqText: "Nenhum", prereq: { ruleId: "feat_alma_resiliente" }, asiChoices: null, repeatable: false,
      summary: "Vantagem em TR contra Exaustão por marcha/clima e ignora penalidades do 1º nível de Exaustão 1×/Longo.",
      benefits: [
        "Fôlego de Ferro: você tem Vantagem em TR de Constituição contra Exaustão causada por marcha forçada, falta de sono, frio ou calor extremo.",
        "Segundo Vento da Alma (1×/Descanso Longo): por 10 minutos, você ignora as penalidades de 1 nível de Exaustão que possuir."
      ],
      mechanical: { resourcePool: { id: "feat_alma_resiliente", name: "Segundo Vento da Alma", max: 1, rest: "long" } }
    },
    {
      id: "escudeiro_disciplinado", name: "Escudeiro Disciplinado", enName: "Disciplined Squire", category: "origem", source: "Livro da Alma",
      prereqText: "Nenhum", prereq: { ruleId: "feat_escudeiro_disciplinado" }, asiChoices: null, repeatable: false,
      summary: "Veste/retira armaduras em metade do tempo e concede +2 CA a um aliado adjacente como Reação (1×/Curto).",
      benefits: [
        "Prontidão Marcial: você reduz pela metade o tempo para vestir ou retirar armaduras e pode equipar ou guardar um Escudo como Ação Bônus.",
        "Cobertura de Escudeiro (1×/Descanso Curto): como Reação quando um aliado a até 1,5 m for alvo de um ataque, concede +2 na CA dele contra esse ataque."
      ],
      mechanical: { resourcePool: { id: "feat_escudeiro_disciplinado", name: "Cobertura de Escudeiro", max: 1, rest: "short" } }
    },
    {
      id: "instinto_arcano", name: "Instinto Arcano", enName: "Arcane Instinct", category: "origem", source: "Livro da Alma",
      prereqText: "Nenhum", prereq: { ruleId: "feat_instinto_arcano" }, asiChoices: null, repeatable: false,
      summary: "Identifica poções por 1 gota, reconhece escolas de magia sendo conjuradas e soma +1d4 em 1 TR mágico/Curto.",
      benefits: [
        "Paladar Alquímico: provar 1 gota de uma poção ou óleo revela seus efeitos básicos sem consumi-la; além disso, você tem Vantagem em Arcanismo para identificar uma magia que esteja sendo conjurada à vista.",
        "Centelha Protetora (1×/Descanso Curto): como Reação ao fazer um TR contra uma magia, soma +1d4 ao resultado."
      ],
      mechanical: { resourcePool: { id: "feat_instinto_arcano", name: "Centelha Protetora", max: 1, rest: "short" } }
    },
    {
      id: "olhos_de_aguia", name: "Olhos de Águia", enName: "Eagle Eyes", category: "origem", source: "Livro da Alma",
      prereqText: "Nenhum", prereq: { ruleId: "feat_olhos_de_aguia" }, asiChoices: null, repeatable: false,
      summary: "Enxerga detalhes nítidos a 1,5 km, anula Desvantagem de Percepção na Penumbra e aumenta Percepção Passiva.",
      benefits: [
        "Visão de Longo Alcance: enxerga detalhes a até 1,5 km como se estivessem a 30 metros, e Penumbra não impõe Desvantagem em seus testes de Sabedoria (Percepção) baseados em visão.",
        "Sentinela Natural: sua Percepção Passiva aumenta em +2."
      ]
    },
    {
      id: "negociador_nato", name: "Negociador Nato", enName: "Born Negotiator", category: "origem", source: "Livro da Alma",
      prereqText: "Nenhum", prereq: { ruleId: "feat_negociador_nato" }, asiChoices: null, repeatable: false,
      summary: "Avalia valor exato de gemas/obras de arte, negocia 10% de desconto em itens mundanos e percebe blefes comerciais.",
      benefits: [
        "Olho de Avaliador: você sempre estima com precisão o valor de mercado de gemas, joias, obras de arte e mercadorias comuns, e tem Vantagem em Intuição para detectar mentiras durante negociações.",
        "Pechincha de Mercador: recebe 10% de desconto ao comprar itens mundanos e serviços comuns (estalagem, transporte e suprimentos)."
      ],
      mechanical: { nonMagicDiscountPct: 10 }
    },
    {
      id: "guardiao_do_acampamento", name: "Guardião do Acampamento", enName: "Camp Warden", category: "origem", source: "Livro da Alma",
      prereqText: "Nenhum", prereq: { ruleId: "feat_guardiao_do_acampamento" }, asiChoices: null, repeatable: false,
      summary: "Monta perímetro de alerta em 10 min, acorda instantaneamente ao menor ruído e impede surpresa no acampamento.",
      benefits: [
        "Perímetro de Vigília: gastando 10 minutos ao montar acampamento (com barbante, gravetos ou sinos), cria um perímetro de 9 m que alerta automaticamente se qualquer criatura Pequena+ entrar sem passar em Furtividade contra CD 10 + seu bônus de Sobrevivência.",
        "Sono Leve: você não sofre penalidade por dormir de armadura leve/média e acorda instantaneamente sem ficar Surpreso se o alarme disparar."
      ]
    },

    /* ========================================================================
       BLOCO 6: 6 NOVOS TALENTOS DE ORIGEM v7.2 (TOTAL: 50)
       ======================================================================== */
    {
      id: "atirador_de_polvora", name: "Atirador de Pólvora", enName: "Blackpowder Marksman", category: "origem", source: "Livro da Alma v7.2",
      prereqText: "Nenhum", prereq: { ruleId: "feat_atirador_de_polvora" }, asiChoices: null, repeatable: false,
      summary: "Concede Proficiência em Armas de Fogo, protege sua pólvora contra umidade e faz 1 Disparo Calibrado (+1d4) por Descanso Curto.",
      benefits: [
        "Proficiência em Armas de Fogo: você recebe proficiência com todas as Armas de Fogo (somando seu BP nas jogadas de ataque).",
        "Pólvora Seca: sua munição e pólvora carregadas no corpo/cinto ficam protegidas contra chuva e respingos comuns (não inutilizam por Ensopado leve).",
        "Disparo Calibrado (1×/Descanso Curto): antes de realizar um ataque com Arma de Fogo, pode mirar com precisão — esse disparo ignora Cobertura Parcial (+2 CA) e, se acertar, causa +1d4 de dano Perfurante adicional."
      ],
      mechanical: {
        grantsFirearmProf: true,
        resourcePool: { id: "feat_atirador_de_polvora", name: "Disparo Calibrado", max: 1, rest: "short" }
      }
    },
    {
      id: "pistoleiro_de_fronteira", name: "Pistoleiro de Fronteira", enName: "Frontier Gunslinger", category: "origem", source: "Livro da Alma v7.2",
      prereqText: "Nenhum", prereq: { ruleId: "feat_pistoleiro_de_fronteira" }, asiChoices: null, repeatable: false,
      summary: "Concede Proficiência em Armas de Fogo, disparo sem Desvantagem a 1,5 m com armas de uma mão e limpeza rápida de emperramento.",
      benefits: [
        "Proficiência em Armas de Fogo: você recebe proficiência com todas as Armas de Fogo (somando seu BP nas jogadas de ataque).",
        "Coldre Relâmpago: você pode sacar ou guardar uma Arma de Fogo de uma mão gratuitamente uma vez por turno, e estar a até 1,5 m de um inimigo não impõe Desvantagem nas suas jogadas de ataque com Armas de Fogo de uma mão.",
        "Manutenção Rápida (1×/Descanso Curto): pode destravar uma Arma de Fogo com a propriedade Emperrado usando sua Ação Bônus (em vez de Ação)."
      ],
      mechanical: {
        grantsFirearmProf: true,
        resourcePool: { id: "feat_pistoleiro_de_fronteira", name: "Manutenção Rápida", max: 1, rest: "short" }
      }
    },
    {
      id: "sapador_de_trincheira", name: "Sapador de Trincheira", enName: "Trench Sapper", category: "origem", source: "Livro da Alma v7.2",
      prereqText: "Nenhum", prereq: { ruleId: "feat_sapador_de_trincheira" }, asiChoices: null, repeatable: false,
      summary: "Vantagem contra armadilhas explosivas, dano dobrado em estruturas com explosivos/picaretas e Reação de abrigo contra explosões.",
      benefits: [
        "Olhar Estrutural: você tem Vantagem em testes para detectar armadilhas explosivas, túneis instáveis e pontos fracos em alvenaria, e seus ataques com bombas ou picaretas causam dano dobrado a objetos e estruturas não mágicas.",
        "Abaixar na Trincheira (1×/Descanso Curto): como Reação ao realizar um Teste de Resistência de Destreza contra uma explosão, bomba ou desabamento, você ganha Vantagem no teste."
      ],
      mechanical: {
        resourcePool: { id: "feat_sapador_de_trincheira", name: "Abaixar na Trincheira", max: 1, rest: "short" }
      }
    },
    {
      id: "mestre_cervejeiro", name: "Mestre Cervejeiro", enName: "Master Brewer", category: "origem", source: "Livro da Alma v7.2",
      prereqText: "Nenhum", prereq: { ruleId: "feat_mestre_cervejeiro" }, asiChoices: null, repeatable: false,
      summary: "Vantagem em TR contra Embriaguez e venenos ingeridos, reconhece bebidas adulteradas e concede PV Temporários em Descansos Curtos.",
      benefits: [
        "Estômago de Ferro: você tem Vantagem em TR de Constituição contra Embriaguez e venenos ingeridos, e detecta automaticamente pelo aroma ou sabor se uma bebida comum foi adulterada ou envenenada.",
        "Brinde Revigorante (1×/Descanso Longo): ao compartilhar uma dose de bebida fermentada com o grupo durante um Descanso Curto, até BP aliados recebem PV Temporários iguais ao seu BP."
      ],
      mechanical: {
        resourcePool: { id: "feat_mestre_cervejeiro", name: "Brinde Revigorante", max: 1, rest: "long" }
      }
    },
    {
      id: "sentinela_da_torre", name: "Sentinela da Torre", enName: "Watchtower Sentinel", category: "origem", source: "Livro da Alma v7.2",
      prereqText: "Nenhum", prereq: { ruleId: "feat_sentinela_da_torre" }, asiChoices: null, repeatable: false,
      summary: "Vantagem em Percepção em turnos de vigia e Reação de alerta a 18 m concedendo +2 CA a um aliado.",
      benefits: [
        "Turno de Vigília: você tem Vantagem em testes de Sabedoria (Percepção) realizados enquanto monta guarda ou observa de posição elevada.",
        "Grito de Alerta (1×/Descanso Curto): como Reação quando uma criatura que você possa ver fizer um ataque à distância ou ataque furtivo contra um aliado a até 18 m que possa ouvi-lo, você concede +2 na CA do aliado contra aquele ataque."
      ],
      mechanical: {
        resourcePool: { id: "feat_sentinela_da_torre", name: "Grito de Alerta", max: 1, rest: "short" }
      }
    },
    {
      id: "caravaneiro_estradeiro", name: "Caravaneiro Estradeiro", enName: "Road Caravaner", category: "origem", source: "Livro da Alma v7.2",
      prereqText: "Nenhum", prereq: { ruleId: "feat_caravaneiro_estradeiro" }, asiChoices: null, repeatable: false,
      summary: "Organização de carga (+20 kg práticos em mochilas/comboios), Vantagem com animais de carga e 20% de desconto em logística de estrada.",
      benefits: [
        "Trato com Bestas de Carga: você tem Vantagem em testes de Sabedoria (Adestrar Animais) para conduzir montarias, carroças e animais de carga, e distribui peso com maestria (sua capacidade de carga efetiva aumenta em +20 kg).",
        "Logística de Estrada: você recebe 20% de desconto na compra de rações, estábulos, arreios e passagens de caravana, e pode orientar até BP aliados a ignorarem Desvantagem de cansaço em um teste de viagem (1×/Descanso Longo)."
      ],
      mechanical: {
        extraCarryKg: 20,
        resourcePool: { id: "feat_caravaneiro_estradeiro", name: "Passo de Comboio", max: 1, rest: "long" }
      }
    }
  ]);
})(window);
