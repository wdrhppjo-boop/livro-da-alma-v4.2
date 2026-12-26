/* ============================================================================
   LIVRO DA ALMA v7.0 — LOTE 8, ENTREGA 8.16: ITENS MÁGICOS TREVAS / ARKANUM
   Lote 16 — FECHAMENTO (Varinha de Gelo até Zarabatana Tellers — 34 Itens)
   Arquivo: data/itens-magicos/trevas-lote-16.js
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
      packId: "trevas_lote_16",
      priceFixed: true,
      attunement: false,
      cursed: false,
      isConsumable: false,
      weightKg: 0.4
    }, cfg);
  }

  const TREVAS_LOTE_16 = [
    /* ===================== VARINHAS (V — PARTE 2) ===================== */
    trv({
      id: "trv_varinha_gelo",
      name: "Varinha de Gelo",
      rarity: "Raro",
      itemType: "Varinha",
      themes: ["arcana"],
      attunement: true,
      valuePo: 3400,
      weightKg: 0.35,
      unidentifiedName: "Varinha Translúcida Extremamente Fria Que Umedece a Mochila",
      surfaceDesc: "Esculpida em gelo perpétuo resistente a impactos; segurá-la sem luvas por mais de 1 minuto causa 1 dano de Frio.",
      effect: "Possui 10 cargas (recupera 1d6+2 ao amanhecer se exposta ao frio ou por ritual). Ação: (1 carga) cria uma tempestade gelada de 9 m de raio por 1 minuto (Terreno Difícil, nevasca leve e 2d6 Frio no início do turno de quem começar na área, TR CON CD 15 metade); (2 cargas) dispara um raio congelante contra 1 criatura visível a até 18 m — TR de Destreza CD 15 ou sofre 3d6 Frio e fica presa em uma crosta sólida de gelo (Impedida, mas respira; CA 13, 30 PV ou Atletismo CD 16 para quebrar; derrete em 1 hora)."
    }),
    trv({
      id: "trv_varinha_globulos_viscosos",
      name: "Varinha de Glóbulos Viscosos",
      rarity: "Incomum",
      itemType: "Varinha",
      themes: ["arcana", "implements"],
      valuePo: 400,
      weightKg: 0.3,
      unidentifiedName: "Varinha Lisa de Metal com Ponta Manchada de Resina Rosada",
      surfaceDesc: "Haste metálica curiosa cujas cargas originais vêm dos bazares feéricos de Arcádia.",
      effect: "Contém 12 cargas (recarregáveis apenas nos mercados de Arcádia). Ação (gastando 1 carga; ataque à distância +PB+DES, alcance 9 m): dispara uma bola de pasta rosada pegajosa de 20 cm que endurece ao contato com o ar. A criatura atingida faz TR de Destreza CD 14 ou cai Caída (se em movimento) e fica Impedida/grudada ao chão, à parede ou à própria arma (Atletismo CD 15 para se soltar; água abundante ou álcool dissolvem a gosma em 1 rodada)."
    }),
    trv({
      id: "trv_varinha_lapis_azuli",
      name: "Varinha de Lápis-Azúli (Foco do Ar)",
      rarity: "Raro",
      itemType: "Varinha",
      themes: ["arcana"],
      attunement: "Requer Sintonização por Conjurador",
      valuePo: 3000,
      weightKg: 0.25,
      unidentifiedName: "Varinha Delicada de 15 cm em Cristal Azul-Cobalto",
      surfaceDesc: "Da grossura de um giz e muito frágil contra quedas, rodeada por uma leve corrente de ar.",
      effect: "Funciona como Foco Arcano. Enquanto empunhada, todas as suas magias ligadas a Ar, Vento, Voo, Som ou Elétrico recebem +1 na CD de Resistência, +1 nas jogadas de ataque mágico e +1d4 de dano adicional. FRAGILIDADE: em quedas de 6+ m ou impacto violento direto, faça TR DES CD 12 ou a varinha racha até ser consertada."
    }),
    trv({
      id: "trv_varinha_lapis_azuli_menor",
      name: "Varinha de Lápis-Azúli (Efeitos de Ar)",
      rarity: "Comum",
      itemType: "Varinha",
      themes: ["arcana", "implements"],
      valuePo: 100,
      weightKg: 0.2,
      unidentifiedName: "Varinha Curta e Frágil de Lápis-Azúli Bruto",
      surfaceDesc: "Versão modesta da Varinha de Lápis-Azúli gravada com uma pequena espiral aérea na base.",
      effect: "Frágil contra quedas fortes. Contém 1 efeito menor de Ar escolhido pelo Mestre (Enxergar correntes de ar em cavernas para achar saídas, Enviar sussurro de Mensagem, Lufada para dispersar fumaça/gás, Roubar a voz de 1 alvo por 1 rodada TR CON CD 12, Criar aroma em 4,5 m ou Escudo de Ar dando +1 CA por 10 min). Utilizável 1×/amanhecer (Ação)."
    }),
    trv({
      id: "trv_varinha_nevoas",
      name: "Varinha de Névoas",
      rarity: "Incomum",
      itemType: "Varinha",
      themes: ["arcana", "implements"],
      valuePo: 400,
      weightKg: 0.3,
      unidentifiedName: "Varinha Cinza-Azulada Que Solta Fiados de Vapor Frio",
      surfaceDesc: "Haste úmida ao toque que permite distinguir silhuetas na bruma quando segurada na mão esquerda.",
      effect: "Possui 10 cargas (recupera 1d6+2 ao amanhecer). Ação: gastando 1 carga, preenche uma esfera de 4,5 metros de raio com névoa azulada densa (Escuridão Pesada) por 10 minutos (ou gaste cargas adicionais para expandir +3 m por carga). Enquanto segurar esta varinha na MÃO ESQUERDA, você enxerga silhuetas borradas das criaturas dentro da névoa gerada por ela (ignorando a condição Cego contra alvos na bruma)."
    }),
    trv({
      id: "trv_varinha_opala",
      name: "Varinha de Opala (Foco das Trevas)",
      rarity: "Raro",
      itemType: "Varinha",
      themes: ["arcana"],
      attunement: "Requer Sintonização por Conjurador",
      valuePo: 3000,
      weightKg: 0.25,
      unidentifiedName: "Varinha de 17 cm Esculpida em Opala Negra Iridescente",
      surfaceDesc: "Cristal escuro e frágil que absorve reflexos luminosos e vibra com energia sombria.",
      effect: "Funciona como Foco Arcano. Enquanto empunhada, todas as suas magias ligadas a Trevas, Sombras, Medo ou dano Necrótico recebem +1 na CD de Resistência, +1 nas jogadas de ataque mágico e +1d4 de dano Necrótico adicional. FRAGILIDADE: em quedas de 6+ m ou impacto violento, faça TR DES CD 12 ou a varinha racha até ser consertada."
    }),
    trv({
      id: "trv_varinha_opala_menor",
      name: "Varinha de Opala (Efeitos de Trevas)",
      rarity: "Incomum",
      itemType: "Varinha",
      themes: ["arcana", "implements"],
      valuePo: 250,
      weightKg: 0.2,
      unidentifiedName: "Varinha Curta e Frágil de Opala Escura",
      surfaceDesc: "Versão menor da Varinha de Opala utilizável mesmo por quem não possui treinamento arcano.",
      effect: "Frágil contra quedas fortes. Contém 1 efeito sombrio utilizável 1×/anoitecer (Ação): Visão no Escuro 18 m por 1 hora, Manipular tamanho/forma de sombras, Vantagem em Furtividade nas sombras por 10 min, Tentáculo de Sombra (alcance 4,5 m, 2d6 Necrótico + Agarrado CD 13), Esfera de Escuridão de 4,5 m por 1 min ou animar a própria sombra por 3 rodadas para manipular objetos leves."
    }),
    trv({
      id: "trv_varinha_paralisia",
      name: "Varinha de Paralisia",
      rarity: "Raro",
      itemType: "Varinha",
      themes: ["arcana", "armaments"],
      valuePo: 2800,
      weightKg: 0.3,
      unidentifiedName: "Varinha Bicolor com Base Negra e Ponta Acinzentada",
      surfaceDesc: "Haste lisa que provoca imediata dormência nos dedos caso alguém encoste na metade cinza.",
      effect: "Contém 10 cargas (não recarregáveis). Ação: gastando 1 carga (mesmo que o alvo resista), realize um ataque corpo a corpo de toque (+PB+DES ou bônus de ataque mágico) encostando a ponta cinza em uma criatura viva a 1,5 m. O alvo deve passar em um TR de Constituição CD 15 ou fica Paralisado por 1 minuto (repetindo o TR no fim de cada um de seus turnos)."
    }),
    trv({
      id: "trv_varinha_portas_secretas",
      name: "Varinha de Portas Secretas",
      rarity: "Incomum",
      itemType: "Varinha",
      themes: ["implements", "arcana"],
      valuePo: 400,
      weightKg: 0.3,
      unidentifiedName: "Varinha Escura com Ponta de Cristal Esverdeado",
      surfaceDesc: "Cobiçada por profanadores de tumbas e espiões; pulsa levemente diante de paredes falsas.",
      effect: "Possui 7 cargas (recupera 1d6+1 ao amanhecer). Ação: gastando 1 carga, todas as portas secretas, alçapões ocultos e paredes falsas em um raio de 9 metros brilham com um contorno esverdeado por 1 rodada (não revela como acionar o mecanismo de abertura, apenas a localização exata)."
    }),
    trv({
      id: "trv_varinha_rubi",
      name: "Varinha de Rubi (Foco do Fogo)",
      rarity: "Raro",
      itemType: "Varinha",
      themes: ["arcana"],
      attunement: "Requer Sintonização por Conjurador",
      valuePo: 3000,
      weightKg: 0.25,
      unidentifiedName: "Varinha de 15 cm Talhada em Cristal de Rubi Brilhante",
      surfaceDesc: "Sempre morna na palma da mão e extremamente delicada contra quedas; completa o conjunto das varinhas elementais.",
      effect: "Funciona como Foco Arcano. Enquanto empunhada, todas as suas magias de Fogo recebem +1 na CD de Resistência, +1 nas jogadas de ataque mágico e +1d4 de dano de Fogo adicional. FRAGILIDADE: em quedas de 6+ m ou impacto violento, faça TR DES CD 12 ou a varinha racha até ser reparada."
    }),
    trv({
      id: "trv_varinha_mar",
      name: "Varinha do Mar (Runas de Poseidon)",
      rarity: "Incomum",
      itemType: "Varinha",
      themes: ["implements", "relics"],
      valuePo: 350,
      weightKg: 0.3,
      unidentifiedName: "Varinha de Pedra Azulada Gravada com Tridentes e Ondas",
      surfaceDesc: "Exala aroma salgado de oceano e ressoa suavemente perto de portos e embarcações.",
      effect: "Enquanto empunhada, permite comunicar-se telepaticamente com qualquer Besta ou animal aquático de água salgada em um raio de 18 metros (golfinhos, baleias, tubarões, polvos, peixes e tartarugas marinhas — compreensão proporcional à inteligência da criatura) e concede Vantagem em Sabedoria (Adestrar Animais) ao interagir com fauna marinha."
    }),
    trv({
      id: "trv_varinha_mortos_vivos",
      name: "Varinha dos Mortos-Vivos (Ordem de Luvithy)",
      rarity: "Muito Raro",
      itemType: "Varinha",
      themes: ["arcana"],
      attunement: "Requer Sintonização por Necromante ou criatura Maligna",
      cursed: true,
      valuePo: 24000,
      weightKg: 0.5,
      unidentifiedName: "Varinha Esculpida em Fêmur Humano com Tiras Negras",
      surfaceDesc: "Relíquia sombria da Ordem de Luvithy e das Brujas; queima mãos consagradas de paladinos e clérigos bons.",
      effect: "Possui 10 cargas (recarrega integralmente em ritual sob Lua Cheia). Paladinos ou Clérigos Bons que tentem ativá-la sofrem 3d6 Necrótico. Ação: gastando 1 carga por alvo (dura 1 hora por carga adicional investida), assume o controle de Mortos-Vivos a até 9 m: Mortos-Vivos com INT 4 ou menor (Esqueletos, Zumbis, Carniçais) obedecem automaticamente; Mortos-Vivos mais inteligentes fazem TR de Sabedoria CD 16 para resistir."
    }),
    trv({
      id: "trv_varinha_espectral",
      name: "Varinha Espectral",
      rarity: "Muito Raro",
      itemType: "Varinha",
      themes: ["arcana"],
      attunement: true,
      cursed: true,
      valuePo: 26000,
      weightKg: 0.35,
      unidentifiedName: "Varinha de Vidro Transparente Cheia de Vultos Humanos",
      surfaceDesc: "Contém feições espectrais pressionadas contra o interior do cristal; jamais recarrega por meios comuns.",
      effect: "Encontrada com 6 cargas (cada carga é 1 alma cativa). Ação: liberta TODOS os Espectros armazenados (1 por carga restante; fichas de Espectro do Bestiário) sobre 1 alvo visível a até 18 m por 1 minuto. Ao término, 1 espectro se liberta (a varinha perde 1 carga), MAS cada criatura viva morta pelos espectros tem sua alma sugada — adicionando +1 carga à varinha! PERIGO: se a varinha quebrar, todos os espectros saem furiosos atacando qualquer criatura viva em 9 m antes de partir."
    }),

    /* ===================== VASO, VASSOURAS & VELAS ===================== */
    trv({
      id: "trv_vaso_elemental_agua",
      name: "Vaso de Controle de Elementais da Água",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      cursed: true,
      valuePo: 28000,
      weightKg: 45,
      unidentifiedName: "Grande Bacia de Prata Ornamentada do Tamanho de Uma Banheira",
      surfaceDesc: "Vaso cerimonial pesado demais para um único viajante, gravado com ondas sombrias de Arcádia.",
      effect: "Item profano de covil/base. Mediante um ritual macabro de sacrifício nas águas do vaso, abre um vínculo com o Plano da Água invocando um Grande Elemental da Água (CA 15, 114 PV, golpe +8 para 2d8+5, regenera 5 PV/hora em água e pode Engolfar/afogar inimigos) sob controle absoluto do conjurador por 101 dias (limitado a 10 km ao redor do vaso). Perturbar o ritual ou remover os restos selados no vaso destrói imediatamente o elemental."
    }),
    trv({
      id: "trv_vassoura_multiplicadora",
      name: "Vassoura Animada Multiplicadora",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      valuePo: 2600,
      weightKg: 1.5,
      unidentifiedName: "Vassoura Antiga de Madeira com Entalhes de Braços",
      surfaceDesc: "Famosa por acelerar tarefas domésticas e cargas — contanto que não enlouqueça em cadeia.",
      effect: "Ação (1×/amanhecer, dura 1 hora): anima-se criando braços mágicos (carrega até 25 kg e obedece ordens simples não-combativas a até 9 m) e pode multiplicar-se em até 10 cópias idênticas (20 em exemplares raros). Se destruídas, regeneram após 7 dias (salvo se todas forem destruídas). RISCO DE LOUCURA: ao ativar, role 1d100 — se o resultado for menor ou igual ao número de vassouras criadas (mín. 5%), TODAS enlouquecem de uma vez e saem correndo em pânico levando o que seguram por 1 minuto!"
    }),
    trv({
      id: "trv_vassoura_limpeza",
      name: "Vassoura de Limpeza",
      rarity: "Comum",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      valuePo: 80,
      weightKg: 1.2,
      unidentifiedName: "Vassoura Simples de Cerdas Impecavelmente Limpas",
      surfaceDesc: "Mantém-se sempre livre de poeira e encosta-se educadamente na parede ao encerrar seu serviço.",
      effect: "Ação (1×/amanhecer): anima-se e varre impecavelmente todo piso firme em um raio de 6 metros (respeitando paredes e portas fechadas) em 1 minuto. Expulsa poeira, limo não-mágico, insetos e pragas comuns de menos de 2 PV (impedindo-os de retornar à área por 24 horas) antes de voltar às mãos do dono."
    }),
    trv({
      id: "trv_vela_conjuracao",
      name: "Vela de Conjuração de Sombras",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      valuePo: 1600,
      weightKg: 0.2,
      isConsumable: true,
      unidentifiedName: "Vela Branca Gravada com Silhueta de Fera ou Monstro",
      surfaceDesc: "Funciona apenas em ambientes fechados ou junto a paredes onde sua chama possa projetar uma sombra nítida.",
      effect: "Ação (consumível; 5 minutos totais de queima dividíveis se apagada): acesa próxima a uma parede, projeta a sombra da criatura desenhada na cera (Besta de ND até 3, Criatura Mística como Minotauro/Troll/Manticora, ou Espírito Conselheiro). Após 2 rodadas, a sombra destaca-se da parede como criatura real leal aos seus comandos enquanto a vela arder! Se a criatura morrer em combate, a vela perde o encanto para sempre."
    }),
    trv({
      id: "trv_vela_espectros",
      name: "Vela dos Espectros",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      cursed: true,
      valuePo: 1500,
      weightKg: 0.2,
      isConsumable: true,
      unidentifiedName: "Vela Negra Grossa de Cera Fria",
      surfaceDesc: "Ao ser acesa à noite, distorce sombras nas paredes em antigos caracteres babilônicos móveis.",
      effect: "Ação (consumível; funciona apenas à noite, queima por até 10 minutos): invoca um Espectro poderoso (CA 14, 45 PV, Imune a dano não-mágico; toque +6 para 3d6 Necrótico + TR CON CD 14 ou reduz PV Máximo/Atributos, erguendo mortos como novos espectros) que serve fielmente a quem acendeu a vela enquanto a chama permanecer acesa."
    }),
    trv({
      id: "trv_velas_inferno",
      name: "Velas do Inferno (Conjunto de 5 Velas)",
      rarity: "Lendário",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      cursed: true,
      valuePo: 50000,
      weightKg: 1.5,
      isConsumable: true,
      unidentifiedName: "Cinco Velas Vermelho-Sangue com Cheiro de Enxofre",
      surfaceDesc: "Sempre encontradas em quinteto para traçar os cinco vértices de um grande pentagrama profano.",
      effect: "Ritual de 110 minutos (consumível; exige posicionar as 5 velas em um pentagrama perfeito de até 18 metros de raio e mantê-las acesas até o verso final): ao concluir o cântico, TUDO o que estiver dentro do pentagrama — criaturas, tesouros, árvores e até torres ou construções inteiras — é arrancado do Plano Material e transportado em passagem SÓ DE IDA para um Círculo aleatório do Inferno (role 1d6+2)!"
    }),
    trv({
      id: "trv_velas_elementais",
      name: "Vela Elemental Protetora",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "relics"],
      valuePo: 1200,
      weightKg: 0.2,
      isConsumable: true,
      unidentifiedName: "Vela Colorida Gravada com Símbolo de Um Elemento",
      surfaceDesc: "Ativável por qualquer pessoa treinada em Arcanismo ou Religião; queima firme por 1 hora sem apagar no vento.",
      effect: "Ação (consumível; dura 1 hora enquanto acesa e segurada): sintonizada a 1 elemento/efeito (Ácido, Frio, Elétrico, Fogo, Veneno, Água, Ar, Petrificação, Radiante ou Necrótico). Enquanto você mantiver a vela acesa, você e aliados a até 1,5 metro recebem IMUNIDADE total ao tipo de dano ou condição gravado na vela — permitindo atravessar casas em chamas ou resistir intacto a um sopro dracônico!"
    }),

    /* ===================== VELOCINO, VESTUÁRIOS, VOORGABLAST, WINDYNA & WYENGARR ===================== */
    trv({
      id: "trv_velocino_ouro",
      name: "Velocino de Ouro (Velo de Jasão e Ares)",
      rarity: "Artefato",
      itemType: "Vestimenta",
      themes: ["relics", "armaments"],
      attunement: "Requer Sintonização por herói digno aprovado por Ares",
      valuePo: 0,
      weightKg: 3,
      unidentifiedName: "Manto de Lã de Carneiro Feita de Ouro Maciço Flexível",
      surfaceDesc: "Relíquia mítica trazida por Jasão e os Argonautas; brilha como sol líquido e pesa como lã comum.",
      effect: "ARTEFATO OLIMPIANO. Enquanto o vestir: (1) Concede Imunidade a todo dano Cortante, Perfurante e Concussão NÃO-MÁGICOS e reduz todo dano mágico sofrido em 5 pontos por golpe; (2) Concede Deslocamento de Voo de 24 metros; (3) Permite conjurar Comunhão (1×/amanhecer) diretamente com o deus Ares. IRA DO PROTETOR: qualquer criatura indigna que roube ou vista o Velo é caçada implacavelmente pelos servos e avatares de Ares."
    }),
    trv({
      id: "trv_vestuarios_sagrados",
      name: "Vestuários Sagrados (Cerimonial / de Combate)",
      rarity: "Raro",
      itemType: "Vestimenta",
      themes: ["relics"],
      attunement: "Requer Sintonização por Clérigo ou Paladino da fé correspondente",
      valuePo: 3000,
      weightKg: 2,
      unidentifiedName: "Bata Religiosa Bordada com Símbolos e Cores de Uma Ordem",
      surfaceDesc: "Veste litúrgica solene que pode ser trajada sobre armaduras sem restringir movimentos.",
      effect: "Enquanto vestida por um devoto da mesma tradição, aumenta seu Carisma em +2 (até o máximo de 20) e concede Vantagem em testes de Persuasão e Religião perante fiéis. Variante de Combate (Muito Rara, 16.000 po): pode ser vestida sobre armaduras concedendo +1 adicional na CA e redução de 3 pontos em dano físico não-mágico."
    }),
    trv({
      id: "trv_voorgablast",
      name: "Voorgablast (Espada de Heinrich Thornwald)",
      rarity: "Muito Raro",
      itemType: "Arma",
      themes: ["armaments", "arcana"],
      attunement: true,
      valuePo: 28000,
      weightKg: 1.7,
      magicBonus: 2,
      unidentifiedName: "Espada Longa Germânica com Ponta Fissurada e Brilho Estático",
      surfaceDesc: "Empunhada nos exércitos do século XVI; um fragmento de sua ponta parece pronto para se desprender e atrair raios.",
      effect: "Espada Longa mágica +2 (+3 contra Espíritos e Mortos-Vivos Incorpóreos). FRAGMENTO CONDUTOR (2×/amanhecer): ao acertar uma criatura ou superfície, você pode cravar intencionalmente a ponta da lâmina no alvo (enquanto sem a ponta, a espada cai para +1 e perde o bônus vs espíritos). Em um turno seguinte (Ação Bônus, até 18 m de distância), dispara um relâmpago em linha entre a espada e a ponta cravada causando 5d6 de dano Elétrico a todos na linha e ao alvo marcado (TR DES CD 16 metade), puxando o fragmento de volta para reparar a lâmina! (Se perdido, regenera-se em 7 dias.)"
    }),
    trv({
      id: "trv_windyna",
      name: "Windyna (Espada Alada de Chipre)",
      rarity: "Lendário",
      itemType: "Arma",
      themes: ["armaments", "relics"],
      attunement: true,
      valuePo: 120000,
      weightKg: 1.6,
      magicBonus: 3,
      unidentifiedName: "Espada Longa de Cobre Dourado com Guarda em Asas de Anjo",
      surfaceDesc: "Forjada 666 vezes nas chamas do vulcão Paseipolos para Shanower Eagle-Eyes; suas asas vibram ao comando.",
      effect: "Espada Longa Lendária +3. GUARDIÃ ALADA (2×/amanhecer, Ação Bônus): você solta a espada no ar e suas asas angelicais se abrem por 1 minuto (Voo 12 m, sem exigir Concentração). Em cada um dos seus turnos, a espada pode atacar autonomamente 1 inimigo a até 9 m (+PB+FOR ou +9; 1d8+3 Cortante + 1d6 Radiante) E ainda orbitar ao seu redor concedendo +3 na sua CA (aparando ataques físicos direcionados a você) antes de pousar de volta em sua mão!"
    }),
    trv({
      id: "trv_wyengarr",
      name: "Wyengarr (Pele Sagrada de Caça Viking)",
      rarity: "Muito Raro",
      itemType: "Armadura",
      themes: ["armaments", "relics"],
      attunement: "Requer Sintonização por guerreiro honrado",
      valuePo: 26000,
      weightKg: 4,
      magicBonus: 2,
      unidentifiedName: "Capa Pesada de Pele de Urso ou Lobo Abatido em Duelo Justo",
      surfaceDesc: "Troféu sagrado nórdico venerado pelos Cavaleiros dos Quatro Ventos; pulsa com força primordial da fera.",
      effect: "Funciona como Armadura de Peles mágica +2 (CA 14 + DES, sem penalidade em Furtividade) com Resistência a dano Cortante, Perfurante e Concussão não-mágicos. FORMA DA FERA (Ação Bônus, à vontade, pelo tempo que desejar): transforma você completamente no animal da pele (como Forma Selvagem aprimorada): Lobo Atroz (+2 FOR/CON, +4 DES, desl. 18 m, 2 ataques de mordida/garras 1d8+FOR) OU Urso das Cavernas (+4 FOR/CON, +2 DES, 3 ataques de mordida 1d10 e 2 garras 1d8+FOR)."
    }),

    /* ===================== XADREZES, XÍCARAS, YAN-TI, YGGDRASIL & ZARABATANA ===================== */
    trv({
      id: "trv_xadrez_deuses",
      name: "Xadrez dos Deuses (Tabuleiro de Zeus)",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["relics", "arcana"],
      attunement: true,
      valuePo: 0,
      weightKg: 12,
      unidentifiedName: "Tabuleiro Olímpico de Mármore com Estatuetas de Argila Vivas",
      surfaceDesc: "Peça lendária do Olimpo onde cada estatueta de argila carrega a feição exata de um mortal.",
      effect: "ARTEFATO DIVINO DE CAMPANHA (poder pleno em reinos ligados aos deuses olímpicos / Velha Arcádia). Possuindo uma estatueta moldada com o semblante e nome verdadeiro de um mortal e movendo-a no tabuleiro (ritual de 1 hora, 1×/semana), o controlador influencia sutilmente o destino daquela pessoa (TR SAB CD 21): pode conduzi-la a viajar para certo lugar, provocar um encontro fatídico, despertar paixões ou deflagrar conflitos políticos sem que o alvo perceba a manipulação."
    }),
    trv({
      id: "trv_xadrez_nimbus",
      name: "Xadrez dos Nimbus (Tabuleiro Fractal de Palamedes)",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["relics", "arcana"],
      attunement: true,
      valuePo: 0,
      weightKg: 0,
      unidentifiedName: "Tabuleiro Infinito Onde Cada Casa Contém Outro Tabuleiro",
      surfaceDesc: "Relíquia quase incompreensível à mente humana, com bilhões de peças brancas e negras movendo-se através das dimensões.",
      effect: "ARTEFATO CÓSMICO (disputado pelos Anjos Nimbus e Obscuri Nimbus pelo controle da Orbe Terrestre). Contemplar uma única seção do tabuleiro exige TR INT CD 20 (ou 6d6 Psíquico por vertigem fractal). Quem decifrar uma jogada (1× por mês) pode conjurar Visão Verdadeira Cósmica revelando todas as facções ocultas por trás de um conflito mundial ou alterar 1 evento histórico macroscópico (como um Desejo de escala continental — atraindo imediatamente a atenção dos 33 Nimbus)."
    }),
    trv({
      id: "trv_xicara_luvithy",
      name: "Xícara de Luvithy",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "relics"],
      cursed: true,
      valuePo: 380,
      weightKg: 0.3,
      unidentifiedName: "Xícara Escura Sempre Cheia de Néctar com Aroma de Mel",
      surfaceDesc: "Permanece perpetuamente cheia de um fluido dourado espesso que jamais derrama a menos que alguém beba.",
      effect: "Utilizável 1× por dia por pessoa (Ação Bônus). O efeito depende do alinhamento/devoção de quem bebe: para seguidores de Luvithy ou criaturas Malignas, tem sabor doce de mel e recupera 2d6 + 2 Pontos de Vida; para criaturas Boas ou devotas de deuses rivais, tem sabor ácido de vinagre, causa 2d6 de dano de Veneno imediato e exige TR CON CD 14 ou fica Envenenado por 1 hora."
    }),
    trv({
      id: "trv_xicara_assassino",
      name: "Xícara do Assassino",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["implements", "arcana"],
      valuePo: 3200,
      weightKg: 0.25,
      unidentifiedName: "Xícara Fina de Porcelana com Borda Rúnica Discreta",
      surfaceDesc: "Instrumento de intriga palaciana cuja toxina interna se mistura invisivelmente a chás e vinhos.",
      effect: "1×/amanhecer, a xícara gera automaticamente 1 dose indetectável de veneno de ingestão em seu interior (misturável a qualquer bebida servida na própria xícara — se despejado em outro copo, o veneno evapora inofensivamente em 1 minuto). Quando uma vítima bebe diretamente da xícara, faz TR de Constituição CD 16 após o tempo de ação (imediato a 10 min) ou sofre 4d6 de dano de Veneno + condição Envenenado ou Paralisado por 10 minutos (metade do dano e sem condição em sucesso)."
    }),
    trv({
      id: "trv_xicara_amor",
      name: "Xícara do Amor",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      valuePo: 2800,
      weightKg: 0.25,
      unidentifiedName: "Xícara Delicada Pintada com Laços Dourados",
      surfaceDesc: "Qualquer bebida servida nesta porcelana adquire leve brilho rosado e aroma adocicado.",
      effect: "1×/amanhecer: qualquer Humanoide (com afinidade afetiva) que beber um líquido servido nesta xícara deve passar em um TR de Sabedoria CD 15 ou fica Enfeitiçado e perdidamente apaixonado pela primeira pessoa compatível que vir nos próximos 10 minutos (dura 1d4 horas; a vítima não percebe necessariamente que foi enfeitiçada). Beber da Xícara de Repulsa cancela imediatamente este efeito."
    }),
    trv({
      id: "trv_xicara_repulsa",
      name: "Xícara de Repulsa",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      valuePo: 2800,
      weightKg: 0.25,
      unidentifiedName: "Xícara de Porcelana com Entalhes Espiralados Escuros",
      surfaceDesc: "Contraparte exata da Xícara do Amor; deixa um retrogosto metálico sutil na bebida servida.",
      effect: "1×/amanhecer: qualquer Humanoide que beber um líquido servido nesta xícara deve passar em um TR de Sabedoria CD 15 ou é tomado por aversão e ódio intensos contra a primeira criatura que vir nos próximos 10 minutos (dura 1d4 horas; recusa-se a cooperar, rompe alianças e pode agir hostilmente sem saber que foi enfeitiçado). Beber da Xícara do Amor anula imediatamente este efeito."
    }),
    trv({
      id: "trv_yan_ti",
      name: "Yan-Ti (Lira das Tempestades de Tien-Mu)",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["relics", "arcana"],
      attunement: "Requer Sintonização por Bardo ou Conjurador",
      valuePo: 0,
      weightKg: 2,
      unidentifiedName: "Lira Chinesa de Jade e Seda Azulada com Oito Cordas",
      surfaceDesc: "Relíquia da deusa chinesa dos trovões Tien-Mu; nuvens em miniatura deslizam sobre a madeira quando tocada.",
      effect: "ARTEFATO DIVINO. Ao dedilhar suas cordas ao ar livre (Ação, 1×/amanhecer para efeitos maiores): 1–2 cordas (chuva benéfica ou intensa em 1,5 km); 3–4 cordas (vendaval capaz de derrubar inimigos — Controlar Ventos CD 19); 5–6 cordas (Tempestade da Vingança / Relâmpagos em massa destruindo diques e colheitas em 1 km, CD 20); 7–8 cordas (nunca usadas por mortais: conjura um furacão cataclísmico de 10 km de raio que pode arrasar cidades — sofrendo 2 níveis de Exaustão e atraindo a atenção de Tien-Mu e Lei-Kung!)."
    }),
    trv({
      id: "trv_yggdrasil",
      name: "Fruto de Yggdrasil (Árvore dos Nove Mundos)",
      rarity: "Artefato",
      itemType: "Poção",
      themes: ["relics", "arcana"],
      valuePo: 0,
      weightKg: 0.3,
      isConsumable: true,
      unidentifiedName: "Fruto Luminoso Colhido Sob Permissão de Odin em Asgard",
      surfaceDesc: "Guardado por uma centúria de Valquírias nos ramos da Árvore do Mundo; suas sementes refletem os Nove Reinos.",
      effect: "ARTEFATO CONSUMÍVEL DE CAMPANHA. Ao comer o fruto inteiro (1 minuto), a consciência do portador toca as raízes e a copa de Yggdrasil: você recebe a resposta absolutamente verdadeira e completa para até 3 grandes perguntas da humanidade ou mistérios centrais da campanha (sem ambiguidade), aumenta Sabedoria e Inteligência permanentemente em +2 (até 24) e adquire a capacidade de conjurar Viagem Planar entre os Nove Reinos 1× por mês lunar."
    }),
    trv({
      id: "trv_zarabatana_tellers",
      name: "Zarabatana Tellers (Relíquia de Adrienne)",
      rarity: "Lendário",
      itemType: "Arma",
      themes: ["armaments", "arcana"],
      attunement: true,
      cursed: true,
      valuePo: 110000,
      weightKg: 0.6,
      magicBonus: 2,
      unidentifiedName: "Zarabatana de Metal Escuro Acompanhada de Dardos e Tiras de Pergaminho",
      surfaceDesc: "Forjada por demônios coxos para a Súcubo Adrienne e usada pelo charlatão Marcel para dominar uma seita inteira.",
      effect: "Zarabatana mágica +2 (alcance 9/30 m). MENSAGEM DE SUBJUGAÇÃO (3 cargas; recupera 1d3 ao anoitecer): escreva uma ordem concisa (até 25 palavras) em uma tirinha de pergaminho enrolada em um dardo preparado e dispare contra 1 Humanoide. Ao acertar o alvo (causando 1+2 Perfurante), o pergaminho queima na pele e a vítima deve passar em um TR de Sabedoria CD 18 ou fica magicamente compelida a cumprir integralmente as ordens escritas (como Missão / Dominar Pessoa por 24 horas; repete o TR apenas se receber ordem diretamente suicida)."
    })
  ];

  const reg = global.LIVRO_ALMA_REGISTRO_ITENS_MAGICOS || global.LIVRO_ALMA_ITENS_MAGICOS;
  if (reg && typeof reg.registerMagicItems === "function") {
    reg.registerMagicItems(TREVAS_LOTE_16, {
      packId: "trevas_lote_16",
      label: "Trevas/Arkanum — Lote 16 (Varinhas II a Zarabatana • 34 itens)",
      source: "Trevas/Arkanum",
      priority: 3
    });
  }

  global.LIVRO_ALMA_TREVAS_LOTE_16 = TREVAS_LOTE_16;
})(window);
