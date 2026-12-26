/* ============================================================================
   LIVRO DA ALMA v7.0 — LOTE 8, ENTREGA 8.5: ITENS MÁGICOS TREVAS / ARKANUM
   Lote 05 (Cinturão de Hipólita até Elixir de Aquiles — 53 Itens)
   Arquivo: data/itens-magicos/trevas-lote-05.js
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
      packId: "trevas_lote_05",
      priceFixed: true,
      attunement: false,
      cursed: false,
      isConsumable: false,
      weightKg: 0.4
    }, cfg);
  }

  const TREVAS_LOTE_05 = [
    /* ===================== CINTURÕES, COGUMELOS, COLA & COLARES ===================== */
    trv({
      id: "trv_cinturao_hipolita",
      name: "Cinturão de Hipólita (Relíquia de Ares)",
      rarity: "Artefato",
      itemType: "Vestimenta",
      themes: ["armaments", "relics"],
      attunement: true,
      valuePo: 0,
      weightKg: 1.5,
      unidentifiedName: "Cinturão Dourado de Guerra com Fivela de Lança",
      surfaceDesc: "Forjado pelo próprio deus Ares para a rainha das Amazonas e tomado por Hércules; irradia vigor titânico.",
      effect: "ARTEFATO MITOLÓGICO. Enquanto sintonizado e vestido, seu valor de Força torna-se 30 (+10), sua capacidade de carga é multiplicada por 4, você tem Vantagem em todos os testes e TR de Força e seus ataques corpo a corpo causam +2d6 de dano adicional (dano dobrado contra estruturas e objetos). Além disso, você é imune à condição Amedrontado."
    }),
    trv({
      id: "trv_cinturao_muitos_bolsos",
      name: "Cinturão de Muitos Bolsos",
      rarity: "Incomum",
      itemType: "Vestimenta",
      themes: ["implements", "arcana"],
      valuePo: 400,
      weightKg: 0.8,
      unidentifiedName: "Cinto de Couro com Sete Algibeiras Costuradas",
      surfaceDesc: "Forjado por anões bondosos das lendas nórdicas; seus bolsos parecem surpreendentemente fundos sem jamais estufar.",
      effect: "Possui 7 bolsos extradimensionais discretos. Cada bolso comporta até 10 kg de objetos pequenos (com no máximo 20 cm em qualquer dimensão — ideal para componentes materiais, poções, ferramentas, moedas e pergaminhos), mantendo sempre o peso externo total de um cinto comum (0,8 kg). Sacar qualquer item de um bolso custa apenas uma interação gratuita."
    }),
    trv({
      id: "trv_cinturao_troll",
      name: "Cinturão do Troll",
      rarity: "Lendário",
      itemType: "Vestimenta",
      themes: ["armaments"],
      attunement: true,
      valuePo: 120000,
      weightKg: 1.5,
      unidentifiedName: "Cinturão de Couro Grosso Manchado de Verde-Escuro",
      surfaceDesc: "Embebido cinco vezes em sangue de Troll e seco ao luar; pulsa com calor úmido após dias junto à cintura.",
      effect: "Desperta após 7 dias contínuos de uso. Enquanto ativo, seu valor de Força torna-se 25 (+7) e você regenera 5 Pontos de Vida no início de cada turno (mesmo a 0 PV, recuperando a consciência no início do turno — salvo se tiver sofrido dano de Fogo ou Ácido desde o seu último turno, caso em que a regeneração falha naquela rodada)."
    }),
    trv({
      id: "trv_cogumelos_viagem_astral",
      name: "Cogumelos de Viagem Astral (Porção com 3)",
      rarity: "Raro",
      itemType: "Poção",
      themes: ["arcana", "implements"],
      valuePo: 1200,
      weightKg: 0.15,
      isConsumable: true,
      unidentifiedName: "Punhado de Cogumelos Pálidos de Chapéu Azulado",
      surfaceDesc: "Fungos secos de aparência quase comestível com aroma terroso levemente adocicado.",
      effect: "Consumo (1 cogumelo): após 10 minutos de tontura e visões vívidas (Envenenado por 10 min), seu corpo cai em transe inconsciente enquanto sua consciência projeta-se no Plano Astral por até 24 horas (como Projeção Astral simplificada; pode retornar voluntariamente com 1 Ação). Se o corpo físico for acordado à força antes da hora, você retorna imediatamente mas sofre 1 nível de Exaustão e enxaqueca por 48 horas."
    }),
    trv({
      id: "trv_cola_magica",
      name: "Cola Mágica Permanente",
      rarity: "Raro",
      itemType: "Óleo",
      themes: ["implements", "arcana"],
      valuePo: 1500,
      weightKg: 0.3,
      isConsumable: true,
      unidentifiedName: "Frasco Encantado com Pasta Branca Viscosa",
      surfaceDesc: "Pasta espessa armazenada em vidro especial antiaderente para impedir que a própria tampa fique soldada.",
      effect: "Contém 5 aplicações (consumível). Ação: aplicada entre duas superfícies sólidas inanimadas (não funciona em seres vivos), seca completamente em 1 minuto, fundindo ambos os objetos de forma permanente como uma única peça (exige Atletismo CD 28, Solvente Universal ou Dissipar Magia 5º+ para separar)."
    }),
    trv({
      id: "trv_colar_idiomas",
      name: "Colar de Idiomas",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["implements", "arcana"],
      attunement: true,
      valuePo: 2400,
      weightKg: 0.15,
      unidentifiedName: "Medalhão de Prata Gravado com Ondas Sonoras",
      surfaceDesc: "Pingente leve que vibra suavemente contra a garganta quando idiomas estrangeiros são falados por perto.",
      effect: "Enquanto o vestir, você compreende automaticamente qualquer idioma falado por mortais que ouvir e pode falar fluentemente um idioma por vez como um nativo (não traduz códigos secretos nem línguas divinas/infernais arcanas). Variante Muito Rara (Colar de Códigos, 12.000 po): decifra também cifras, escrita secreta e símbolos arcanos básicos."
    }),
    trv({
      id: "trv_colar_resistencia_pescoco",
      name: "Colar de Resistência (Guarda da Garganta)",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["armaments"],
      attunement: true,
      valuePo: 3000,
      weightKg: 0.25,
      unidentifiedName: "Gargantilha de Aço Polido com Elos Flexíveis",
      surfaceDesc: "Colar ajustado ao pescoço que se enrijece instantaneamente diante de lâminas ou cordas.",
      effect: "Protege integralmente o pescoço do portador: você torna-se completamente IMUNE a decapitação (inclusive por Espadas Vorpais, Discos Vorpais ou guilhotinas), estrangulamento, garrotes, asfixia por agarrão e à condição Mudo causada por traumas na garganta."
    }),
    trv({
      id: "trv_colar_saphix",
      name: "Colar de Saphix",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      attunement: true,
      cursed: true,
      valuePo: 24000,
      weightKg: 0.15,
      unidentifiedName: "Colar de Cristais Roxos Facetados",
      surfaceDesc: "Forjado pela jovem hermética Saphix para entrar nos sonhos de seu amado; brilha suavemente à noite.",
      effect: "1×/Descanso Longo (ao dormir): você mentaliza uma criatura viva conhecida no mesmo plano e entra em seus sonhos (como a magia Sonho, CD 17), podendo conversar, espionar segredos ou moldar pesadelos causando 3d6 Psíquico e impedindo o Descanso Longo. MALDIÇÃO: o espírito de Saphix habita os cristais — após 7 usos, ela passa a invadir os seus sonhos tentando possuir seu corpo (TR CAR CD 17) para retomar a vida."
    }),

    /* ===================== CONTRATO, CORDAS, COROAS & CORRENTES ===================== */
    trv({
      id: "trv_contrato_magico",
      name: "Contrato Mágico de Sangue",
      rarity: "Raro",
      itemType: "Pergaminho",
      themes: ["arcana", "relics"],
      valuePo: 2000,
      weightKg: 0.05,
      isConsumable: true,
      unidentifiedName: "Pergaminho Dourado Selado com Runas da Ordem e do Caos",
      surfaceDesc: "Folha espessa de pergaminho fino preparada para pactos solenes entre mortais, anjos e demônios.",
      effect: "Uma vez redigido e assinado com sangue voluntário por ambas as partes, o acordo torna-se lei metafísica absoluta (como a magia Missão 7º círculo, sem TR). Quem violar deliberadamente uma cláusula sofre 10d10 de dano Psíquico/Energia e fica marcado por agentes da Ordem e do Caos. FRAQUEZA: o contrato continua sendo fisicamente um pergaminho — se destruído ou rasgado, o vínculo se desfaz."
    }),
    trv({
      id: "trv_cordao_amarrar_demonios",
      name: "Cordão de Amarrar Demônios (Vierzehnheiligen)",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["relics"],
      valuePo: 22000,
      weightKg: 0.1,
      unidentifiedName: "Cordão Branco Trançado de 90 Centímetros",
      surfaceDesc: "Confeccionado no mosteiro bávaro dos Catorze Santos com um fio de cabelo consagrado trançado no núcleo.",
      effect: "Ação: ao envolver um Corruptor (Demônio/Diabo) ou criatura possuída a 1,5 m (teste de Agarrar ou alvo Incapacitado) dando um único nó enquanto profere uma bênção, o alvo fica Agarrado e Impedido com resistência sobrenatural (Atletismo CD 25 para romper), impedido de se teleportar ou usar viagem planar. Ineficaz contra mortais não possuídos."
    }),
    trv({
      id: "trv_cordas_misticas",
      name: "Cordas Místicas Serpenteantes",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements", "arcana"],
      valuePo: 400,
      weightKg: 2.5,
      unidentifiedName: "Corda de 15 Metros com Fios Vermelhos e Negros",
      surfaceDesc: "Corda resistente entrelaçada por filamentos rubros e escuros que estremecem ao comando do dono.",
      effect: "3 cargas (recupera 1d3 ao amanhecer): Ação, gastando 1 carga, a corda ganha vida própria por 1 minuto (desl. 6 m) rastejando como serpente para dar nós, prender-se em ganchos ou envolver 1 criatura Média ou menor a até 6 m (TR DES CD 14 ou fica Impedida; Atletismo CD 15 para escapar). Os nós feitos permanecem firmes após a desativação."
    }),
    trv({
      id: "trv_cornucopia",
      name: "Cornucópia (Chifre de Amalteia)",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["relics"],
      attunement: true,
      valuePo: 0,
      weightKg: 3,
      unidentifiedName: "Chifre Transbordante de Marfim e Ouro",
      surfaceDesc: "Um dos chifres da cabra Amalteia que nutriu Zeus; exala aroma fresco de frutas maduras, pão e néctar.",
      effect: "ARTEFATO OLIMPIANO. 1×/amanhecer (Ação): produz um banquete divino completo para até 12 criaturas (como Banquete dos Heróis, curando doenças/venenos e concedendo imunidade a Amedrontado + 2d10 PV Temporários por 24h). Além disso, terras e povoados em um raio de 15 km onde a Cornucópia permaneça guardada desfrutam de prosperidade e colheitas abundantes."
    }),
    trv({
      id: "trv_coroa_espinhos",
      name: "Coroa de Espinhos",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["relics"],
      attunement: "Requer Sintonização por criatura de coração puro / Boa",
      valuePo: 0,
      weightKg: 0.4,
      unidentifiedName: "Coroa Trançada de Espinhos Secos com Vestígios Rubros",
      surfaceDesc: "Relíquia suprema procurada por Templários e ocultistas; emana uma paz profunda e dolorosa.",
      effect: "ARTEFATO SUPREMO. Qualquer criatura digna que a sintonize torna-se imortal (não envelhece e é imune a doenças, venenos e dano Necrótico), além de irradiar uma aura de 9 m que concede Vantagem em TR contra Corruptores. PODER ÚNICO: é o único artefato conhecido capaz de ressuscitar o corpo espiritual destruído de um Celestial/Anjo (ritual de 1 hora, 1× por ano)."
    }),
    trv({
      id: "trv_correntes_controlar_animais",
      name: "Correntes de Controlar Animais (Wicca)",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements", "relics"],
      valuePo: 350,
      weightKg: 0.2,
      unidentifiedName: "Correntinha Delicada de Prata ou Ouro",
      surfaceDesc: "Fio metálico leve criado pela magia Wicca que acalma o coração de animais selvagens ao ser posto no pescoço.",
      effect: "Quando colocada gentilmente ao redor do pescoço de uma Besta natural (ND até 2; não funciona em Monstruosidades), o animal faz TR de Sabedoria CD 14 (com Desvantagem se alimentado) ou passa a ver você como um amigo leal, acompanhando-o e defendendo-o (sem cometer suicídio). Se o dono maltratar o animal, o encanto se quebra imediatamente e a corrente perde a magia por 7 dias."
    }),
    trv({
      id: "trv_correntes_sao_pedro",
      name: "Correntes de São Pedro",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["relics"],
      attunement: true,
      valuePo: 0,
      weightKg: 6,
      unidentifiedName: "Correntes Antigas de Ferro Enferrujado",
      surfaceDesc: "Guardadas historicamente em San Pietro in Vincoli; apesar da aparência gasta, são absolutamente inquebráveis.",
      effect: "ARTEFATO SAGRADO. Uma vez enroladas em qualquer criatura (mortal, Corruptor, Morto-Vivo ou Celestial) e ativadas, o alvo fica permanentemente Agarrado e Impedido — nenhuma força física, teleporte, viagem planar ou magia de Dissipar Magia / Desencantamento é capaz de libertá-lo até que o portador profira a palavra de desativação (somente intervenção divina direta pode rompê-las)."
    }),
    trv({
      id: "trv_correntes_magicas",
      name: "Correntes Mágicas de Contenção",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["armaments", "arcana"],
      valuePo: 2800,
      weightKg: 5,
      unidentifiedName: "Corrente de Ferro com Runas Brancas nos Elos",
      surfaceDesc: "Corrente pesada de 4,5 metros usada por caçadores de monstros cujos elos se travam com estalo seco.",
      effect: "Ação: enrolada em uma criatura Impedida, Incapacitada ou Agarrada e ativada com a palavra de comando, a corrente endurece magicamente (CA 20, 60 PV, Resistência a todo dano). Escapar ou arrebentar os elos exige um teste de Força (Atletismo) CD 24, e criaturas presas têm Desvantagem em testes de Concentração."
    }),

    /* ===================== CRÂNIOS, CRIATURAS & CRISTAIS ===================== */
    trv({
      id: "trv_cranio_conhecimento",
      name: "Crânio do Conhecimento (Magos Vermelhos)",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      attunement: "Requer Sintonização pelo Conjurador que realizou o ritual",
      cursed: true,
      valuePo: 20000,
      weightKg: 1.5,
      unidentifiedName: "Crânio Humanoide Gravado com Runas em Sangue Seco",
      surfaceDesc: "Relíquia profana dos Magos Vermelhos coberta por sigilos pessoais que pulsam em rubi escuro.",
      effect: "Criado ao inscrever runas de sangue no crânio de um conjurador rival (ou de um Celestial/Corruptor). 1×/amanhecer (Ação Bônus): o conjurador drena a energia residual do crânio para recuperar 1 Espaço de Magia gasto de até 2º círculo (ou até 4º círculo se o crânio for de um Celestial ou Corruptor). Apenas o autor do ritual pode usá-lo."
    }),
    trv({
      id: "trv_criaturas_ramangor",
      name: "Estatueta Guardiã de Ramangor",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      valuePo: 3200,
      weightKg: 12,
      unidentifiedName: "Animal Exótico Empalhado ou Petrificado de Olhos Vítreos",
      surfaceDesc: "Peça do museu alpino do eremita Ramangor cuja postura parece pronta para saltar sobre intrusos.",
      effect: "Posicionada em um cômodo ou corredor com uma palavra-senha definida. Sempre que qualquer criatura não autorizada se aproximar a 6 metros (ou tentar tocar um tesouro vigiado), o animal petrificado anima-se instantaneamente por até 10 minutos como um Constructo usando a ficha de sua besta original (ex.: Urso Pardo, Tigre, Lobo Atroz ou Gorila Gigante) com Resistência a Veneno e Psíquico, retornando ao pedestal após expulsar os invasores."
    }),
    trv({
      id: "trv_cristal_aprisionamento",
      name: "Cristal de Aprisionamento Atlante (Cristal de Stasis)",
      rarity: "Lendário",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      valuePo: 110000,
      weightKg: 1,
      unidentifiedName: "Cristal Lapidado de Profundezas com Brilho Interno",
      surfaceDesc: "Extraído das minas profundas de Atlântida para selar almas de magos rivais fora do ciclo da morte.",
      effect: "Ação (até 5 rodadas após a morte de uma criatura a até 9 m): realiza o selamento aprisionando a alma do morto em estase atemporal dentro do cristal (impedindo ressurreição ou reencarnação). Apenas um ritual específico de libertação (reutilizando o cristal) ou destruir o cristal (CA 18, 30 PV — destruindo o item) liberta a alma. AVISO: cristais rachados mantêm o prisioneiro consciente por séculos, enlouquecendo-o."
    }),
    trv({
      id: "trv_cristal_magico_atributo",
      name: "Cristal Mágico da Mãe-Terra",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["implements", "relics"],
      attunement: true,
      valuePo: 3000,
      weightKg: 0.15,
      unidentifiedName: "Cristal Translúcido de Cor Vibrante",
      surfaceDesc: "Gema natural expelida por vulcões ou minas profundas que irradia calor vital após 12 horas junto ao corpo.",
      effect: "Após 12 horas de contato contínuo com o corpo, concede +1 em um Atributo específico definido pelo cristal (FOR, DES, CON, INT, SAB ou CAR, até o máximo de 20) OU +10 Pontos de Vida Máximos (na variante Vital). Múltiplos cristais diferentes podem ser portados, mas exigem sintonização individual."
    }),
    trv({
      id: "trv_cristal_pericia",
      name: "Cristal Mágico de Perícia",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      valuePo: 350,
      weightKg: 0.1,
      unidentifiedName: "Pequeno Cristal Facetado de Brilho Focado",
      surfaceDesc: "Pedra semipreciosa conhecida em guildas como 'Pedra do Ladrão' ou 'Pedra do Marinheiro'.",
      effect: "Vinculado a 1 Perícia ou Ferramenta específica (ex.: Furtividade, Prestidigitação, Percepção, Atuação, Ferramentas de Ladrão, Alquimia ou Navegação). Enquanto carregado no bolso, concede +2 nos testes dessa perícia/ferramenta. Dois cristais da mesma perícia se anulam mutuamente."
    }),
    trv({
      id: "trv_cristal_caminhos",
      name: "Cristal Mágico dos Caminhos",
      rarity: "Raro",
      itemType: "Foco",
      themes: ["arcana"],
      attunement: "Requer Sintonização por Conjurador",
      valuePo: 3600,
      weightKg: 0.15,
      unidentifiedName: "Cristal Brilhante de Ressonância Elemental",
      surfaceDesc: "Gema poderosa que vibra em harmonia com uma única escola ou elemento, repelindo cristais semelhantes.",
      effect: "Apenas 1 cristal deste tipo pode ser usado (aproximar dois a menos de 2 m anula ambos por 12 horas). Enquanto sintonizado, concede +1 na CD de Resistência e +1d4 de dano em todas as suas magias ligadas ao elemento/domínio do cristal (Fogo, Água/Frio, Ar/Elétrico, Terra, Luz/Radiante, Trevas/Necrótico, Plantas, Animais ou Spiritum), mas você fica impedido de conjurar magias do elemento oposto."
    }),
    trv({
      id: "trv_cristal_druidas",
      name: "Cristal Mágico dos Druidas",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["relics", "implements"],
      valuePo: 300,
      weightKg: 0.1,
      unidentifiedName: "Cristal Esverdeado Envolto em Fios de Musgo",
      surfaceDesc: "Talismã celta abençoado pela Deusa para proteger viajantes honestos em florestas antigas.",
      effect: "Enquanto o portar de boa-fé em florestas ou terras selvagens, espíritos da natureza, Fadas neutras e Bestas reconhecem você como aliado (Vantagem em Adestrar Animais e Sobrevivência na floresta) e você tem Vantagem em TR contra possessão ou assombração por espíritos malignos. Usar o cristal com traição contra a natureza estilhaça-o imediatamente."
    }),

    /* ===================== CUBOS, CUCKO & CUTLASSES ===================== */
    trv({
      id: "trv_cubo_imitar_sons",
      name: "Cubo de Imitar Sons",
      rarity: "Comum",
      itemType: "Item Maravilhoso",
      themes: ["implements", "arcana"],
      valuePo: 100,
      weightKg: 0.25,
      unidentifiedName: "Cubo Metálico Liso com Duas Faces Gravadas",
      surfaceDesc: "Pequeno cubo de latão com dois pares de faces sensíveis ao toque dos dedos.",
      effect: "Ação Utilizar: pressionando o primeiro par de faces, o cubo grava fielmente qualquer som ou fala audível de até 1 minuto (armazena até 5 gravações). Pressionando o segundo par, reproduz perfeitamente qualquer som armazenado com o volume original (ótimo para distrações, senhas vocais ou provas). Se ficar 3 dias com outro dono, todas as gravações anteriores se apagam."
    }),
    trv({
      id: "trv_cubo_radiacao",
      name: "Cubo de Radiação",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      valuePo: 24000,
      weightKg: 0.8,
      unidentifiedName: "Cubo Negro-Esverdeado de 8 cm que Aquece o Ar",
      surfaceDesc: "Bloco metálico denso que emite um zumbido quase inaudível e sensação imediata de fraqueza física ao ser ativado.",
      effect: "Ação (1×/amanhecer, dura 1 minuto ou até desativar): emite radiação drenante em 9 metros de raio (não afeta Constructos nem Mortos-Vivos). Toda criatura viva que comece seu turno na área faz TR de Constituição CD 16 ou sofre 2d6 de dano Necrótico e perde 1 ponto de Constituição (desmaiando Inconsciente se CON chegar a 0; criaturas adormecidas acordam após perder 2 pontos). A Constituição perdida recupera-se à taxa de 1 ponto por hora fora da área."
    }),
    trv({
      id: "trv_cubo_rubick",
      name: "Cubo de Rubick (Labirinto Planar)",
      rarity: "Lendário",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      cursed: true,
      valuePo: 100000,
      weightKg: 0.5,
      unidentifiedName: "Cubo Multifacetado de Cristais Coloridos Giratórios",
      surfaceDesc: "Invenção de um alquimista insano composta por cristais contrastantes que giram com precisão hipnótica.",
      effect: "Ação (1×/amanhecer): ao alinhar as cores e girar o cubo, ele teleporta você e até 5 criaturas a 3 m (como Viagem Planar) para um semiplano aleatório de Spiritum, Reinos de Pesadelos, torres astrais abandonadas ou fronteiras planares desconhecidas. RISCO CAÓTICO: há 10% de chance (1 no d10) de o cubo desaparecer após o salto, deixando o grupo preso naquele plano."
    }),
    trv({
      id: "trv_cubo_visibilidade",
      name: "Cubo de Visibilidade",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      valuePo: 3600,
      weightKg: 0.4,
      unidentifiedName: "Cubo de Cristal Polido Sem Faces Opacas",
      surfaceDesc: "Prisma cúbico perfeitamente transparente cuja aura permanece sempre ativa enquanto descoberto.",
      effect: "Efeito passivo contínuo: qualquer criatura ou objeto Invisível que entre em um raio de 9 metros do cubo torna-se imediatamente visível (sem direito a TR) enquanto permanecer dentro da área. Ao sair do raio de 9 m, a invisibilidade retorna normalmente. Guardar o cubo em uma caixa de chumbo ou bolso fechado bloqueia temporariamente o campo."
    }),
    trv({
      id: "trv_cucko_coruja",
      name: "Cucko (Coruja Mecânica de Hefesto)",
      rarity: "Lendário",
      itemType: "Item Maravilhoso",
      themes: ["relics", "arcana"],
      attunement: true,
      valuePo: 120000,
      weightKg: 4,
      unidentifiedName: "Coruja Articulada de Bronze, Ouro e Prata",
      surfaceDesc: "Obra-prima forjada por Hefesto para Atena, com engrenagens internas perfeitas que clicam em código inteligente.",
      effect: "Constructo Senciente leal (INT 22, SAB 18; CA 20, 60 PV, Imunidade a Veneno/Psíquico e Resistência a todos os demais danos; Voo 18 m). Segue e vigia quem você designar, enxerga no escuro a 36 m, concede Vantagem em testes de Inteligência (História/Investigação) ao dono e comunica-se por estalos e chiados metálicos que apenas o destinatário escolhido consegue compreender."
    }),
    trv({
      id: "trv_cutlass_capitao",
      name: "Cutlass do Capitão",
      rarity: "Muito Raro",
      itemType: "Arma",
      themes: ["armaments"],
      attunement: "Requer Sintonização pelo Capitão reconhecido de uma embarcação",
      valuePo: 24000,
      weightKg: 1.5,
      magicBonus: 2,
      unidentifiedName: "Sabre Naval de Aço Impecável com Guarda Dourada",
      surfaceDesc: "Uma das oito lâminas célebres de grandes comandantes (incluindo Barba Azul); só desperta nas mãos do líder da tripulação.",
      effect: "Cimitarra/Sabre mágico +1 (aumenta para +2 se houver 5+ tripulantes lutando ao seu lado, ou +3 se houver 15+ tripulantes em batalha!). LIDERANÇA DE CONVÉS: enquanto você liderar o combate empunhando esta espada, nenhum tripulante ou aliado a até 18 m pode atingir companheiros por falha crítica (1 natural), mesmo em tiros ou arremessos em combate fechado."
    }),
    trv({
      id: "trv_cutlass_flutuadora",
      name: "Cutlass Flutuadora",
      rarity: "Incomum",
      itemType: "Arma",
      themes: ["armaments", "implements"],
      valuePo: 350,
      weightKg: 1.2,
      magicBonus: 1,
      unidentifiedName: "Sabre de Pirata Surpreendentemente Leve",
      surfaceDesc: "Espada naval metálica que, ao ser jogada na água, flutua imediatamente na superfície como cortiça.",
      effect: "Cimitarra/Sabre mágico +1. Mesmo dentro da bainha, impede seu portador de afundar: se você cair no mar ou em águas profundas, a lâmina o impulsiona suavemente de volta à superfície, concedendo Vantagem em Atletismo para nadar e eliminando o risco de afundar pelo peso da armadura."
    }),
    trv({
      id: "trv_cutlass_tripla",
      name: "Cutlass Tripla (Conjunto de 3 Sabres)",
      rarity: "Muito Raro",
      itemType: "Arma",
      themes: ["armaments", "arcana"],
      attunement: true,
      valuePo: 36000,
      weightKg: 4,
      magicBonus: 2,
      unidentifiedName: "Trio de Sabres Navais Idênticos com Gemas Vinculadas",
      surfaceDesc: "Três espadas forjadas em conjunto cujas lâminas vibram discretamente na direção de suas irmãs.",
      effect: "Cada portador sente sempre a direção e distância exatas das outras duas espadas (mesmo plano). RESERVA COMPARTILHADA (+6): originalmente cada espada é uma Cimitarra +2 (+2/+2/+2). Com uma Ação Bônus e consentimento mútuo, os portadores podem redistribuir o bônus total (+6) entre as três lâminas (mantendo no mínimo +1 em cada — ex.: uma +4, uma +1 e uma +1; ou duas +3... corrigindo para máx. +3/+2/+1 ou +4/+1/+1)."
    }),

    /* ===================== DADOS, DARDOS, DEDOS & DENTE ===================== */
    trv({
      id: "trv_dados_magicos",
      name: "Dados Mágicos de Trapaça (Par)",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      valuePo: 300,
      weightKg: 0.05,
      unidentifiedName: "Par de Dados de Marfim Perfeitamente Balanceados",
      surfaceDesc: "Dados comuns sob qualquer inspeção física que precisam ficar 7 dias no bolso do dono para sintonizar.",
      effect: "Após 7 dias no bolso do dono (perde o vínculo se outra pessoa os segurar por 24h), 3×/amanhecer ao arremessar ambos os dados em um jogo de azar, você se concentra mentalmente e faz os dois dados caírem exatamente nos números desejados (concedendo sucesso automático em apostas de dados; Investigação CD 18 só detecta se houver abuso repetido)."
    }),
    trv({
      id: "trv_dardos_luz",
      name: "Dardos de Luz (Conjunto com 3)",
      rarity: "Incomum",
      itemType: "Munição",
      themes: ["relics", "armaments"],
      valuePo: 200,
      weightKg: 0.15,
      isConsumable: true,
      unidentifiedName: "Três Dardos de Cristal Claro com Plumas Douradas",
      surfaceDesc: "Dardos leves que brilham brevemente quando empunhados para arremesso.",
      effect: "Ação (consumido ao arremessar; alcance 9/27 m): ao deixar sua mão, o dardo transforma-se em um facho de luz solar (+2 no ataque) causando 3d6 de dano Radiante (ou 5d6 de dano Radiante contra Vampiros e criaturas com Sensibilidade à Luz Solar), desintegrando-se após o impacto."
    }),
    trv({
      id: "trv_dardos_eletricos",
      name: "Dardos Elétricos em Cadeia (Conjunto com 3)",
      rarity: "Raro",
      itemType: "Munição",
      themes: ["arcana", "armaments"],
      valuePo: 1200,
      weightKg: 0.15,
      isConsumable: true,
      unidentifiedName: "Três Dardos de Cobre com Ponta de Quartzo Faiscante",
      surfaceDesc: "Pequenos dardos metálicos que produzem estalos elétricos ao serem aproximados uns dos outros.",
      effect: "Ação (consumido ao arremessar; alcance 9/27 m): vira um raio elétrico que causa 5d6 Elétrico no 1º alvo (TR DES CD 15 metade) e salta automaticamente para até 3 outros alvos a até 6 m do anterior causando 4d6, 3d6 e 2d6 Elétrico respectivamente. PERIGO: se não houver pelo menos 3 alvos distintos disponíveis para descarregar, o último salto retorna e atinge o próprio arremessador!"
    }),
    trv({
      id: "trv_dedos_ladrao",
      name: "Amuleto de Dedos de Ladrão",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      attunement: true,
      valuePo: 2400,
      weightKg: 0.1,
      unidentifiedName: "Dedo Mumificado em Cordão de Couro Escuro",
      surfaceDesc: "Talismã macabro do mercado negro medieval embalsamado em cera aromática e prata.",
      effect: "Transfere parte da destreza ilícita de um ladrão veterano: concede proficiência (ou Especialização se já for proficiente) e +2 de bônus adicional em 1 perícia/ferramenta sorteada pelo Mestre: Prestidigitação, Furtividade, Ferramentas de Ladrão (arrombamento/armadilhas) ou Percepção (escutar)."
    }),
    trv({
      id: "trv_dedos_assassino",
      name: "Amuleto de Dedos do Assassino",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["armaments"],
      attunement: true,
      valuePo: 400,
      weightKg: 0.1,
      unidentifiedName: "Dedo Preservado com Anel de Ferro Fino",
      surfaceDesc: "Fetiche sombrio semelhante aos Dedos de Ladrão, mas preservado com pó de aço e sangue seco.",
      effect: "Enquanto sintonizado e pendurado junto ao corpo, firma sua mira e seus golpes letais: concede +1 nas jogadas de ataque com 1 categoria específica de arma (Adagas, Espadas Curtas, Bestas ou Arcos) e +1d4 de dano adicional contra criaturas Surpreendidas."
    }),
    trv({
      id: "trv_dedos_alquimista",
      name: "Amuleto de Dedos do Alquimista",
      rarity: "Comum",
      itemType: "Item Maravilhoso",
      themes: ["implements", "arcana"],
      valuePo: 90,
      weightKg: 0.1,
      unidentifiedName: "Talismã de Osso Polido com Manchas de Enxofre",
      surfaceDesc: "Superstição popular da época da Inquisição que, surpreendentemente, aguça o olhar para detalhes ocultos.",
      effect: "Enquanto o carregar, concede +2 (e Vantagem 1×/Descanso Curto) em testes de Sabedoria (Percepção) ou Inteligência (Investigação) voltados a localizar objetos perdidos, compartimentos falsos ou itens escondidos."
    }),
    trv({
      id: "trv_dente_sabre",
      name: "Dente de Sabre Oriental",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["armaments", "implements"],
      attunement: true,
      valuePo: 26000,
      weightKg: 0.2,
      unidentifiedName: "Presa Curva de Felino Pré-Histórico em Cordão de Seda",
      surfaceDesc: "Trazido do Oriente por mercadores de especiarias; após 7 dias no pescoço, listras negras e alaranjadas surgem nas costas do portador.",
      effect: "Desperta após 7 dias contínuos de uso (marcando as costas do usuário com listras de tigre). Enquanto ativo: aumenta Força e Destreza em +2 (máx. 20), dobra sua distância e altura de salto (até 4 m altura / 8 m distância) e transforma suas unhas em garras naturais afiadas (ataque desarmado mágico de 1d8 + FOR/DES Cortante)."
    }),

    /* ===================== DIAPASÕES, DIAMANTES, DIÁRIOS & DISCOS ===================== */
    trv({
      id: "trv_diapasao_abertura",
      name: "Diapasão de Abertura",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["implements", "arcana"],
      valuePo: 2800,
      weightKg: 0.25,
      unidentifiedName: "Diapasão de Aço Polido de 10 Centímetros",
      surfaceDesc: "Haste metálica bifurcada que produz um zumbido quase inaudível capaz de fazer fechaduras estalarem.",
      effect: "3 cargas (recupera 1d3 ao amanhecer): Ação, gastando 1 carga e encostando o diapasão vibrante em uma fechadura, cadeado ou trava mecânica, o mecanismo abre-se automaticamente (como Arrombar, porém silencioso!). Variante Muito Rara (Grande Diapasão, 20 cm — 12.000 po): destranca simultaneamente todas as portas e cadeados não-mágicos em 9 m de raio."
    }),
    trv({
      id: "trv_diapasao_ataque",
      name: "Diapasão de Ataque",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["armaments", "arcana"],
      attunement: true,
      valuePo: 3400,
      weightKg: 0.5,
      unidentifiedName: "Diapasão Pesado de Ferro com Ranhuras Acústicas",
      surfaceDesc: "Instrumento maciço de ferro que ressoa de forma ensurdecedora ao bater contra pedra ou metal.",
      effect: "3 cargas (recupera 1d3 ao amanhecer): Ação, gastando 1 carga e batendo-o contra pedra ou metal sólido, dispara uma onda sônica devastadora audível a 200 m. Todas as criaturas (exceto você) a até 9 m sofrem 5d6 de dano Trovejante (TR CON CD 15 metade) e ficam Surdas por 1 rodada; criaturas entre 9 e 18 m sofrem 3d6 Trovejante (metade em sucesso). Vidros, cristais e frascos desprotegidos na área de 9 m estilhaçam-se."
    }),
    trv({
      id: "trv_diamante_afastar_espiritos",
      name: "Diamante de Afastar Espíritos (Asima)",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["relics", "arcana"],
      valuePo: 3000,
      weightKg: 0.1,
      unidentifiedName: "Diamante Lapidado com Brilho Prateado Frio",
      surfaceDesc: "Desenvolvido pelos Asima africanos para conter espectros e aparições durante rituais espirituais.",
      effect: "3 cargas por semana (máximo 1×/dia; vida útil de 10 anos). Ação: ativa uma cúpula protetora de 3 metros de raio por 10 minutos. Mortos-Vivos Incorpóreos (Fantasmas, Espectros, Sombras, Aparições) não podem entrar na área nem atacar ou possuir qualquer criatura dentro do raio (salvo se passarem em TR CAR CD 17 para agir por 1 rodada, sofrendo 2d6 Radiante ao forçar a barreira)."
    }),
    trv({
      id: "trv_diamante_aniquilacao",
      name: "Diamante de Aniquilação",
      rarity: "Lendário",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      valuePo: 50000,
      weightKg: 0.2,
      isConsumable: true,
      unidentifiedName: "Diamante Colossal de 20 Quilates com Runa Gravada",
      surfaceDesc: "Gema de valor extraordinário marcada na face maior com a assinatura de um arquimago destruidor.",
      effect: "Ação (consumível; funciona APENAS em ambientes fechados): após 1 minuto de contagem regressiva (permitindo fuga), o diamante cria um vórtice gravitacional imparável que suga e desintegra tudo no cômodo (exceto as paredes). A cada rodada, a CD de Força (Atletismo) para escapar ou segurar objetos começa em CD 12 e sobe +2 por rodada (14, 16, 18...). Objetos e criaturas sugados são reduzidos a pó (como Desintegrar); ao esvaziar a sala, o diamante desaparece."
    }),
    trv({
      id: "trv_diamante_resistencia",
      name: "Diamante de Resistência Estrutural",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["implements", "armaments"],
      valuePo: 3200,
      weightKg: 0.05,
      unidentifiedName: "Pequeno Diamante Bruto de Encaixe",
      surfaceDesc: "Gema minúscula projetada para ser engastada em cavidades de armas, portas, escudos ou carruagens.",
      effect: "Ao ser encaixado na cavidade de qualquer objeto inanimado (arma, armadura, escudo, porta ou baú) e permanecer intocado por 1 minuto, torna aquele objeto completamente INQUEBRÁVEL (imune a Desgaste, ferrugem, ácido, fogo e quebras mundanas ou mágicas não-artefato) enquanto o diamante permanecer engastado. Se o objeto quebrar durante o minuto inicial, o diamante estilhaça-se junto."
    }),
    trv({
      id: "trv_diamante_dragao",
      name: "Diamante Dragão (Coração Petrificado)",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["relics", "arcana"],
      attunement: true,
      cursed: true,
      valuePo: 0,
      weightKg: 2.5,
      unidentifiedName: "Diamante Monumental em Formato de Coração Rubro-Claro",
      surfaceDesc: "Encontrado no Saara sob um dragão vermelho petrificado; pulsa com uma aura imperial de fortuna e destino.",
      effect: "ARTEFATO Senciente (busca a alma reencarnada do dragão original). Enquanto o portador servir aos desígnios do Dragão, recebe +2 em Carisma (máx. 22), Vantagem em Persuasão/Intimidação, sorte financeira extraordinária e 1×/amanhecer (Reação) anula completamente o dano de uma explosão ou emboscada fatal. MALDIÇÃO: quem ignorar a missão do Dragão perde gradualmente sua fortuna e atrai tragédias até o diamante passar a um novo dono."
    }),
    trv({
      id: "trv_diario_mago",
      name: "Diário de um Mago",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      valuePo: 350,
      weightKg: 1,
      unidentifiedName: "Caderno de Viagem em Couro Exótico de Páginas Incontáveis",
      surfaceDesc: "Livro robusto que parece ter 300 páginas, mas cujas folhas em branco nunca acabam ao serem folheadas.",
      effect: "Sempre que você dedicar 1 hora antes de dormir (durante um Descanso Longo) segurando a pena sobre o diário, o livro redige sozinho com gramática impecável todos os fatos, nomes, senhas e detalhes que você presenciou naquele dia — mesmo os que você esqueceu. Com um pensamento (Ação), o diário abre imediatamente na página exata de qualquer lembrança registrada no passado."
    }),
    trv({
      id: "trv_diario_indestrutivel",
      name: "Diário Indestrutível",
      rarity: "Comum",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      valuePo: 80,
      weightKg: 0.8,
      unidentifiedName: "Caderno de Couro com 100 Páginas em Branco",
      surfaceDesc: "Livro de anotações ou grimório cujas folhas permanecem secas e intactas sob chuva, fogo ou ácido.",
      effect: "Ideal para uso como Grimório de Mago ou caderno de receitas. Suas 100 páginas são completamente imunes a fogo (mesmo mágico), água, ácido, frio, mofo e desgaste do tempo. A única maneira de destruí-lo é rasgando suas páginas manualmente."
    }),
    trv({
      id: "trv_disco_assassino",
      name: "Disco Assassino de Fogo",
      rarity: "Raro",
      itemType: "Munição",
      themes: ["arcana", "armaments"],
      valuePo: 1000,
      weightKg: 0.5,
      isConsumable: true,
      unidentifiedName: "Disco Leve de Metal Gravado com Runas Ígneas",
      surfaceDesc: "Disco de 20 cm de diâmetro coberto em ambas as faces por sigilos de fogo que esquentam ao serem girados.",
      effect: "Ação (consumível; alcance 24 m): arremesse o disco contra um ponto ou criatura. Ao atingir o alvo ou tocar o solo, explode instantaneamente em uma esfera flamejante de 4,5 metros de raio causando 7d6 de dano de Fogo (TR DES CD 15 metade) e destruindo o disco."
    }),
    trv({
      id: "trv_disco_vorpal",
      name: "Disco Vorpal",
      rarity: "Lendário",
      itemType: "Arma",
      themes: ["armaments"],
      attunement: true,
      valuePo: 120000,
      weightKg: 0.6,
      magicBonus: 2,
      unidentifiedName: "Disco Fino de Aço Polido com Cinco Apoios para os Dedos",
      surfaceDesc: "Disco de 18 cm levíssimo que oculta lâminas retráteis ao longo da borda ao girar em alta velocidade.",
      effect: "Arma mágica de Arremesso (12/36 m) +2, causando 1d8 + 2 + DES Cortante (ignora Resistência a Cortante; na variante rara de Retorno, volta à mão). LÂMINA MUTILADORA: ao obter 20 natural na jogada de ataque contra criatura com anatomia física, decepa instantaneamente um membro (aplicando Membro Inutilizado / Hemorragia + 6d8 Cortante extra — ou decapitação imediata se rolar 10 em 1d10 contra alvos sem Ações Lendárias)."
    }),

    /* ===================== DRACHENZAHN, DURANDAL, DWARFSBANE & ELIXIRES ===================== */
    trv({
      id: "trv_drachenzahn_mistica",
      name: "Drachenzahn Mística (Cavaleiros da Justiça Divina)",
      rarity: "Muito Raro",
      itemType: "Arma",
      themes: ["armaments", "relics"],
      attunement: "Requer Sintonização por membro autorizado da Ordem / criatura Leal e Boa",
      cursed: true,
      valuePo: 24000,
      weightKg: 1.5,
      magicBonus: 2,
      unidentifiedName: "Espada Rúnica com Guarda em Dente de Dragão",
      surfaceDesc: "Símbolo de elite dos protetores da Escola de Yamesh; pulsa em harmonia com aliados e rejeita mãos indignas.",
      effect: "Espada Longa mágica +2 (ataque e dano). Enquanto empunhada, você não pode ser Surpreendido, detecta emboscadas/inimigos a até 9 m e pode comunicar-se telepaticamente com aliados em um raio de 24 metros. SELO DA ORDEM: qualquer pessoa não autorizada que tente empunhá-la em combate sofre 8d10 de dano Radiante/Energia (TR CON CD 18 metade)."
    }),
    trv({
      id: "trv_durandal",
      name: "Durandal (Durindana de Roldão)",
      rarity: "Artefato",
      itemType: "Arma",
      themes: ["armaments", "relics"],
      attunement: "Requer Sintonização por Paladino ou criatura Boa",
      valuePo: 0,
      weightKg: 1.8,
      magicBonus: 3,
      unidentifiedName: "Espada Longa Inquebrável com Pomo de Relíquias",
      surfaceDesc: "Lâmina lendária do paladino Roldão que jamais perde o fio e irradia vigor constante para seu portador.",
      effect: "ARTEFATO (indestrutível). Espada Longa +3 (+4 contra criaturas Malignas, Corruptores e Mortos-Vivos, causando +2d8 de dano Radiante extra). Enquanto empunhada em combate, você regenera 5 Pontos de Vida no início de cada turno (desde que tenha ao menos 1 PV) e tem Vantagem em TR contra Amedrontado e Enfeitiçado."
    }),
    trv({
      id: "trv_dwarfsbane",
      name: "Dwarfsbane (Veneno dos Elfos Negros)",
      rarity: "Incomum",
      itemType: "Poção",
      themes: ["implements"],
      valuePo: 160,
      weightKg: 0.1,
      isConsumable: true,
      unidentifiedName: "Punhado de Erva Seca Avermelhada e Amarga",
      surfaceDesc: "Desenvolvida pelos Elfos Negros de Halzazee; mistura-se facilmente em cervejas ou ensopados.",
      effect: "Veneno de Ingestão racial (inofensivo para todas as espécies EXCETO Anões!). Quando ingerido por um Anão, ignora a Resistência a Veneno natural dos Anões: o alvo deve fazer um TR de Constituição CD 16, sofrendo 6d6 de dano de Veneno e ficando Envenenado por 1 hora (metade do dano e sem condição em sucesso)."
    }),
    trv({
      id: "trv_elixir_verdade",
      name: "Elixir da Verdade (Sociedade de Hassam)",
      rarity: "Incomum",
      itemType: "Elixir",
      themes: ["implements", "arcana"],
      valuePo: 180,
      weightKg: 0.2,
      isConsumable: true,
      unidentifiedName: "Ampola de Líquido Transparente Extremamente Amargo",
      surfaceDesc: "Trazido ao Ocidente por espiões e interrogadores árabes; deixa sabor amargo imediato na língua.",
      effect: "Ação (ou misturado a uma bebida; consumível): por 10 minutos, o consumidor fica incapaz de proferir mentiras deliberadas (como Zona da Verdade). A cada pergunta direta feita a ele, faz TR de Sabedoria CD 15; se falhar, é compelido a responder com a verdade completa; se passar, pode apenas esquivar-se sem mentir. Ingerir mais de 2 doses em 24h deixa a vítima Inconsciente por 1 hora."
    }),
    trv({
      id: "trv_elixir_aquiles",
      name: "Elixir de Aquiles (Água da Fonte Estígia)",
      rarity: "Muito Raro",
      itemType: "Elixir",
      themes: ["armaments", "arcana"],
      valuePo: 14000,
      weightKg: 0.25,
      isConsumable: true,
      unidentifiedName: "Frasco de Água Negra-Prateada da Fonte Estígia",
      surfaceDesc: "Água tratada do Quinto Círculo do Inferno que endurece a pele do consumidor com brilho metálico sutil.",
      effect: "Ação Bônus (consumível): por 10 minutos, seu corpo recebe a bênção da Fonte Estígia — você adquire IMUNIDADE completa a dano Cortante, Perfurante e Concussão provenientes de armas NÃO-MÁGICAS e Resistência a dano físico de armas mágicas +1. Não protege contra magias, elementos ou armas mágicas +2/+3."
    })
  ];

  const reg = global.LIVRO_ALMA_REGISTRO_ITENS_MAGICOS || global.LIVRO_ALMA_ITENS_MAGICOS;
  if (reg && typeof reg.registerMagicItems === "function") {
    reg.registerMagicItems(TREVAS_LOTE_05, {
      packId: "trevas_lote_05",
      label: "Trevas/Arkanum — Lote 05 (Cinturão Hipólita a Elixir Aquiles • 53 itens)",
      source: "Trevas/Arkanum",
      priority: 3
    });
  }

  global.LIVRO_ALMA_TREVAS_LOTE_05 = TREVAS_LOTE_05;
})(window);
