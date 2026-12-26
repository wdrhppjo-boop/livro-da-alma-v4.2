/* ============================================================================
   LIVRO DA ALMA v7.0 — LOTE 8, ENTREGA 8.2: ITENS MÁGICOS TREVAS / ARKANUM
   Lote 02 (Aranhas de Metal até Baralho de Objetos Úteis — 51 Itens)
   Arquivo: data/itens-magicos/trevas-lote-02.js
   Dependência: data/itens-magicos/registro-itens-magicos.js
   Padrão de Conversão D&D 5.5e (Priority 3 — Zero Duplicatas vs DMG/Poções):
     - Fusão de lore original (Trevas/Arkanum) + mecânicas limpas de D&D 5.5e
     - 100% com `unidentifiedName` e `surfaceDesc` (Zero-Spoiler obrigatório)
     - Integração com Desgaste/Dureza (Armadura Regenerativa) e Cervejeiro
       (Bálsamo de Bacchus)
   ============================================================================ */

(function (global) {
  "use strict";

  function trv(cfg) {
    return Object.assign({
      source: "Trevas/Arkanum",
      priority: 3,
      packId: "trevas_lote_02",
      priceFixed: true,
      attunement: false,
      cursed: false,
      isConsumable: false,
      weightKg: 0.5
    }, cfg);
  }

  const TREVAS_LOTE_02 = [
    /* ===================== ARANHAS, ARCAS & ARMAS ===================== */
    trv({
      id: "trv_aranhas_metal",
      name: "Aranhas de Metal (Talismã Mecânico)",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "armaments"],
      valuePo: 3200,
      weightKg: 0.15,
      unidentifiedName: "Pingente Metálico em Forma de Aranha Articulada",
      surfaceDesc: "Escultura de aço escurecido de 4 cm com oito pernas finas que estremecem quando seguradas.",
      effect: "Ação (1×/amanhecer): ao soltar o talismã no chão e pronunciar a palavra de comando, ele cresce por 1 minuto tornando-se uma Aranha Mecânica Gigante (Constructo Grande, CA 16, 45 PV, desl. 12 m / escalada 12 m, Resistência a Fogo, Elétrico e dano físico não-mágico; ataque +7, 1d8+4 Perfurante + 2d6 Veneno, TR CON CD 14 metade) leal às suas ordens. Se destruída a 0 PV, reverte ao talismã e só pode ser reativada após 7 dias."
    }),
    trv({
      id: "trv_arca_alianca",
      name: "Arca da Aliança",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["relics"],
      attunement: true,
      valuePo: 0,
      weightKg: 85,
      unidentifiedName: "Arca Dourada Entalhada com Querubins",
      surfaceDesc: "Baú cerimonial revestido em ouro maciço com varais laterais de acácia que irradia uma aura reverente e avassaladora.",
      effect: "ARTEFATO SUPREMO (desaparecido após a queda do Templo de Jerusalém). Indestrutível por meios mortais e impossível de remover do Plano Material. Qualquer Corruptor ou criatura Maligna que toque ou tente abrir a Arca sofre 16d10 de dano Radiante (TR CON CD 22 metade; desintegrado em cinzas se cair a 0 PV). Quem decifrar as Tábuas internas pode conjurar Palavra Divina e Comando em Massa (CD 22, 1×/amanhecer) e recebe Vantagem absoluta ao interagir com Celestiais."
    }),
    trv({
      id: "trv_arca_deucalion",
      name: "Arca de Deucalion",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["relics", "implements"],
      attunement: true,
      valuePo: 0,
      weightKg: 120,
      unidentifiedName: "Embarcação Antiga de Cedro com Runas de Prometeu",
      surfaceDesc: "Arca de madeira incorruptível gravada com ondas gregas e acompanhada por um alforje de seixos brancos.",
      effect: "ARTEFATO MITOLÓGICO (construído sob conselho de Epimeteu para sobreviver ao Dilúvio de Zeus). A embarcação é imune a tempestades, naufrágios e danos climáticos, sustentando seus ocupantes sem sede ou fome por até 9 dias e 9 noites sobre águas revoltas. Além disso, 1× por lua cheia, ao arremessar até 4 pedras por cima do ombro (Ação), cada pedra transforma-se por 1 hora em um Guerreiro de Pedra Viva (ficha de Veterano com Resistência a dano não-mágico) leal aos ocupantes."
    }),
    trv({
      id: "trv_arca_noe",
      name: "Arca de Noé",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["relics"],
      valuePo: 0,
      weightKg: 500,
      unidentifiedName: "Relíquia Naval de Madeira de Gofer",
      surfaceDesc: "Tábua ou maquete consagrada ligada aos restos lendários do Monte Ararat, de onde emana paz sobre animais selvagens.",
      effect: "ARTEFATO DE CAMPANHA (guardado no Monte Ararat pelo vampiro Dakhanavar). Quando reconstruída ou ativada em ritual sagrado, manifesta um santuário naval extradimensional indestrutível capaz de abrigar e nutrir indefinidamente até 16 humanoides e casais de qualquer número de Bestas sem conflito entre predadores e presas. Criaturas dentro da Arca são imunes a tempestades planares, doenças e envelhecimento enquanto navegam."
    }),
    trv({
      id: "trv_arco_distancia",
      name: "Arco de Distância",
      rarity: "Incomum",
      itemType: "Arma",
      themes: ["armaments"],
      valuePo: 400,
      weightKg: 1,
      unidentifiedName: "Arco Longo de Madeira Tensa com Runas de Vento",
      surfaceDesc: "Arco elegante cuja corda emite um sibilo grave capaz de impulsionar flechas muito além do horizonte comum.",
      effect: "Arco mágico (Curto ou Longo) que dobra seu alcance normal e máximo (Arco Longo alcança 90/360 m) e permite disparar no alcance longo sem sofrer Desvantagem nas jogadas de ataque. A precisão e o dano permanecem inalterados, mas o vento comum não desvia flechas disparadas por este arco."
    }),
    trv({
      id: "trv_arma_1001_formas",
      name: "Arma das 1001 Formas",
      rarity: "Raro",
      itemType: "Arma",
      themes: ["armaments", "arcana"],
      attunement: true,
      valuePo: 3000,
      weightKg: 1.5,
      magicBonus: 1,
      unidentifiedName: "Empunhadura de Metal Líquido Escuro",
      surfaceDesc: "Arma prateada-acinzentada cujas linhas parecem escorrer e se reorganizar sutilmente sob o calor da mão.",
      effect: "Arma mágica +1 nas jogadas de ataque e rolagens de dano. Com uma Ação Bônus e um comando verbal, a arma se remodela instantaneamente em qualquer arma corpo a corpo simples ou marcial à sua escolha (espada longa, lança, maça, machado grande, rapieira, chicote, etc.), assumindo o dado de dano, propriedades e Maestria de Arma da forma escolhida. Não pode assumir formas de armas à distância."
    }),
    trv({
      id: "trv_arma_trevas",
      name: "Arma das Trevas",
      rarity: "Raro",
      itemType: "Arma",
      themes: ["armaments", "arcana"],
      attunement: true,
      valuePo: 3500,
      weightKg: 1.5,
      unidentifiedName: "Arma de Aço Fosco que Absorve a Luz",
      surfaceDesc: "Aparenta ser uma arma comum em repouso, mas sua superfície escurece em negro absoluto assim que o combate começa.",
      effect: "Arma mágica (qualquer tipo corpo a corpo). Ao entrar em combate (Ação Bônus), a parte ofensiva da arma escurece com energia sombria drenando vitalidade: todos os acertos causam +1d6 de dano Necrótico adicional (+2d6 contra Celestiais ou criaturas na luz plena). Em acertos Críticos, o alvo não pode recuperar Pontos de Vida até o início do seu próximo turno."
    }),
    trv({
      id: "trv_arma_absorcao",
      name: "Arma de Absorção",
      rarity: "Muito Raro",
      itemType: "Arma",
      themes: ["armaments", "arcana"],
      attunement: true,
      valuePo: 28000,
      weightKg: 1.5,
      unidentifiedName: "Arma Rúnica sem Bônus com Núcleo Oco",
      surfaceDesc: "Arma sóbria sem adornos dourados, gravada com canais profundos feitos para sugar energia arcana.",
      effect: "Embora não conceda bônus numéricos de ataque ou dano, funciona como arma mágica com 3 cargas (recupera todas ao amanhecer). Reação: quando você for alvo de uma magia (ou estiver dentro da área de efeito de uma magia) de até 5º círculo, gaste 1 carga para empunhar a arma e absorver completamente a magia — anulando todos os efeitos dela sobre você (magias de 6º+ exigem teste de atributo de conjuração ou Sabedoria CD 10 + círculo)."
    }),
    trv({
      id: "trv_arma_eletrica",
      name: "Arma Elétrica",
      rarity: "Raro",
      itemType: "Arma",
      themes: ["armaments", "arcana"],
      attunement: true,
      valuePo: 3500,
      weightKg: 1.5,
      unidentifiedName: "Arma de Aço Azulado com Filamentos de Cobre",
      surfaceDesc: "Parece uma arma comum fora de combate, mas arcos estáticos saltam ao longo do metal quando erguida contra inimigos.",
      effect: "Arma mágica (qualquer tipo corpo a corpo). Ação Bônus: ativa arcos voltaicos ao longo do gume ou cabeça (Penumbra em 4,5 m). Todos os acertos causam +1d6 de dano Elétrico adicional (sobe para +2d6 contra alvos usando armadura de metal ou sob a condição Ensopado), e 1× por turno um alvo atingido não pode usar Reações até o início do próximo turno dele."
    }),
    trv({
      id: "trv_arma_hadjar",
      name: "Arma Hadjar (Matadora de Celestiais)",
      rarity: "Lendário",
      itemType: "Arma",
      themes: ["armaments", "arcana"],
      attunement: true,
      valuePo: 120000,
      weightKg: 2,
      magicBonus: 2,
      unidentifiedName: "Arma de Metal Meteorítico Negro Fosco",
      surfaceDesc: "Forjada em metal negro caído dos céus há eras, surpreendentemente pesada e fria diante de símbolos sagrados.",
      effect: "Arma mágica +2 nas jogadas de ataque e rolagens de dano; ignora Resistência a dano físico. Contra Celestiais, Anjos e avatares divinos, causa +3d6 de dano Necrótico/Energia extra e ignora Imunidades a dano físico. PERDIÇÃO DE PARADÍSIA: qualquer Celestial ou ser imortal reduzido a 0 PV por uma Arma Hadjar é destruído permanentemente, incapaz de reformar seu corpo em seu plano natal."
    }),
    trv({
      id: "trv_arma_voadora_arremesso",
      name: "Arma Voadora de Arremesso",
      rarity: "Incomum",
      itemType: "Arma",
      themes: ["armaments"],
      valuePo: 400,
      weightKg: 1,
      magicBonus: 1,
      unidentifiedName: "Arma Leve com Plumas Gravadas no Cabo",
      surfaceDesc: "Arma perfeitamente equilibrada que parece puxar suavemente de volta para a palma da mão.",
      effect: "Arma mágica +1 (adaga, machadinha, lança, azagaia ou martelo leve) com alcance de arremesso ampliado para 12/36 metros. Imediatamente após atingir ou errar um alvo ao ser arremessada, a arma faz uma curva no ar e retorna direto para sua mão livre, mesmo que você tenha se movido."
    }),
    trv({
      id: "trv_arma_voadora_ricochete",
      name: "Arma Voadora de Ricochete",
      rarity: "Raro",
      itemType: "Arma",
      themes: ["armaments"],
      attunement: true,
      valuePo: 3600,
      weightKg: 1.5,
      magicBonus: 1,
      unidentifiedName: "Martelo ou Maça Balanceada com Aro Metálico",
      surfaceDesc: "Arma contundente de cabeça maciça que ressoa com um timbre limpo e elástico ao bater em qualquer superfície.",
      effect: "Restrita a armas de Concussão (martelo, maça ou bastão). Arma mágica +1 com Arremesso (9/27 m) que sempre retorna à sua mão. 3 cargas (recupera 1d3 ao amanhecer): ao arremessá-la gastando 1 carga e acertar o primeiro alvo, você pode fazê-la ricochetear contra até 2 outros inimigos a até 9 m do alvo anterior (jogada de ataque separada para cada ricochete; a cadeia termina se errar), retornando à sua mão ao final."
    }),

    /* ===================== ARMADILHAS PORTÁTEIS ===================== */
    trv({
      id: "trv_armadilha_fadas",
      name: "Armadilha das Fadas",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements", "relics"],
      valuePo: 180,
      weightKg: 0.05,
      isConsumable: true,
      unidentifiedName: "Folha Verde-Prateada Brilhante de Seiva",
      surfaceDesc: "Uma única folha fresca de carvalho coberta por gotículas translúcidas que nunca murcha.",
      effect: "Criada pelas fadas das florestas germânicas para deter legiões romanas. Ação (consumível): deposite a folha no solo (Percepção CD 16 para notar). A primeira criatura Média ou menor que pisar nela aciona um crescimento explosivo de vinhas e seiva: TR de Destreza CD 15 ou fica Impedida; no fim do próximo turno, se não se soltar (Atletismo CD 15), fica envolta em um casulo sólido (Incapacitada e Impedida, mas respira normalmente e não sofre fome/sede na versão de Titânia). Cortar o casulo exige 20 PV de dano Cortante ou Fogo; dissolve-se em 7 dias."
    }),
    trv({
      id: "trv_armadilha_bacci",
      name: "Armadilha Dimensional de Bacci",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      valuePo: 22000,
      weightKg: 1.5,
      unidentifiedName: "Prisma de Cristal Azul Preso a um Selo de Chumbo",
      surfaceDesc: "Uma das dez armadilhas dimensionais construídas por Ferdinand Bacci, pulsando em silêncio dentro de salas trancadas.",
      effect: "Instalada em 10 minutos dentro de um aposento fechado (até 12×12 m), permanecendo ativa até ser disparada. A primeira criatura não autorizada que entrar na sala via teleporte ou viagem planar é interceptada: TR de Carisma CD 18 ou fica instantaneamente aprisionada em estase dentro do cristal energético (que pode ser mantido a até 10 km de distância), alertando mentalmente o dono. Quebrar o cristal (CA 16, 40 PV) liberta a vítima e destrói o item."
    }),
    trv({
      id: "trv_armadilha_voolstag",
      name: "Armadilha Invisível de Voolstag",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["armaments", "implements"],
      valuePo: 2500,
      weightKg: 4,
      unidentifiedName: "Armadilha de Urso Negra com Runas Douradas",
      surfaceDesc: "Mandíbulas de ferro enegrecido com runas da Ordem Luft sobre o prato central de pressão.",
      effect: "Ação: posicione no solo, ajuste a letalidade (1d6 até 5d6 Perfurante) e ative as runas — a armadilha torna-se completamente Invisível até disparar (Investigação CD 18 para encontrar, ou automática com Ver o Invisível; desarmar exige Ferramentas de Ladrão CD 17 com Desvantagem se invisível). Quem pisar sofre o dano escolhido (TR CON CD 15 metade) e fica Agarrado/Impedido com Hemorragia (Atletismo CD 16 como Ação para abrir as mandíbulas). Reutilizável."
    }),

    /* ===================== ARMADURAS MÁGICAS ===================== */
    trv({
      id: "trv_armadura_disfarce",
      name: "Armadura de Disfarce",
      rarity: "Incomum",
      itemType: "Armadura",
      themes: ["armaments", "implements"],
      valuePo: 400,
      weightKg: 10,
      unidentifiedName: "Armadura Leve ou Média de Acabamento Sedoso",
      surfaceDesc: "Armadura cujas placas ou escamas parecem refletir cores de tecido sob luz indireta.",
      effect: "Ação Bônus (até 2×/amanhecer): modifica magicamente a aparência, textura e odor desta armadura para imitar qualquer roupa comum ou traje nobre (mantendo integralmente sua CA e seu peso real). Um exame físico minucioso (Investigação CD 16) percebe a rigidez sob a ilusão."
    }),
    trv({
      id: "trv_armadura_imolacao",
      name: "Armadura de Imolação",
      rarity: "Raro",
      itemType: "Armadura",
      themes: ["armaments", "arcana"],
      attunement: true,
      valuePo: 3800,
      weightKg: 18,
      magicBonus: 1,
      unidentifiedName: "Armadura Pesada com Runas Ígneas no Peitoral",
      surfaceDesc: "Antiga peça da Ordem Mármore gravada com selos alaranjados quentes ao toque.",
      effect: "Armadura mágica +1 na CA. Ação Bônus (3 cargas; recupera 1d3 ao amanhecer): você toca as runas do peitoral e incendeia a superfície metálica por 1 minuto sem sofrer calor (recebe Resistência a Fogo enquanto ativa). Qualquer outra criatura que comece seu turno a até 1,5 m de você ou que o atinja em combate corpo a corpo sofre 1d6 de dano de Fogo (TR CON CD 15 metade)."
    }),
    trv({
      id: "trv_armadura_invisibilidade",
      name: "Armadura de Invisibilidade",
      rarity: "Muito Raro",
      itemType: "Armadura",
      themes: ["armaments", "arcana"],
      attunement: true,
      valuePo: 32000,
      weightKg: 14,
      magicBonus: 1,
      unidentifiedName: "Armadura de Metal Claro com Runas nas Manoplas",
      surfaceDesc: "Armadura decorada com selos da Escola da Luz próximos aos punhos que borram os contornos do usuário.",
      effect: "Armadura mágica +1 na CA. Ação (1×/amanhecer): envolve você e todo seu equipamento sob a condição Invisível por até 1 hora (encerra se atacar ou conjurar magia). Variante Prateada (Lendária): dura 1 minuto, mas mantém a Invisibilidade mesmo enquanto você ataca ou conjura!"
    }),
    trv({
      id: "trv_armadura_silencio",
      name: "Armadura de Silêncio",
      rarity: "Raro",
      itemType: "Armadura",
      themes: ["armaments", "implements"],
      attunement: true,
      valuePo: 2800,
      weightKg: 12,
      unidentifiedName: "Armadura Fosca de Elos Abafados",
      surfaceDesc: "Cota de malha ou placas escuras que não produzem qualquer tinido metálico ao serem sacudidas.",
      effect: "Anula completamente a Desvantagem em Destreza (Furtividade) da armadura e concede +2 em Furtividade. Além disso, 1×/amanhecer (Ação Bônus), cria uma aura silenciosa de 3 metros ao seu redor por 10 minutos que abafa passos, tinidos de armas e sussurros do grupo (dando Vantagem em Furtividade a aliados dentro da aura contra detecção auditiva)."
    }),
    trv({
      id: "trv_armadura_voo",
      name: "Armadura de Voo",
      rarity: "Muito Raro",
      itemType: "Armadura",
      themes: ["armaments", "arcana"],
      attunement: true,
      valuePo: 26000,
      weightKg: 16,
      unidentifiedName: "Armadura Gravada com Plumas e Nuvens",
      surfaceDesc: "Placas leves entalhadas com símbolos do Caminho do Ar que vibram quando expostas ao vento.",
      effect: "Ação Bônus (1× por período — dia ou noite; recarrega ao amanhecer ou pôr do sol): envolve a armadura em correntes ascendentes concedendo Deslocamento de Voo de 15 metros (carregando você e até 40 kg de equipamento extra) por até 1 hora sem exigir Concentração."
    }),
    trv({
      id: "trv_armadura_besouro",
      name: "Armadura do Besouro (Khepera)",
      rarity: "Muito Raro",
      itemType: "Armadura",
      themes: ["armaments", "relics"],
      attunement: true,
      valuePo: 24000,
      weightKg: 16,
      unidentifiedName: "Armadura Dourada e Negra com Escaravelhos",
      surfaceDesc: "Peça egípcia de carapaça articulada gravada com os símbolos do deus Khepera.",
      effect: "Ação (1×/amanhecer, dura até 1 hora): você ganha Deslocamento de Escavação igual ao seu deslocamento de caminhada através de terra, areia ou barro — sem deixar túnel nem rastros na superfície! Enquanto totalmente enterrado sob o solo, você respira normalmente, tem Cobertura Total (ou +4 CA caso parcialmente exposto) e percebe vibrações do solo a até 9 m."
    }),
    trv({
      id: "trv_armadura_terror",
      name: "Armadura do Terror (Tenebras)",
      rarity: "Lendário",
      itemType: "Armadura",
      themes: ["armaments", "arcana"],
      attunement: true,
      cursed: true,
      valuePo: 110000,
      weightKg: 24,
      magicBonus: 2,
      unidentifiedName: "Armadura de Placas Negras com Face Agonizante",
      surfaceDesc: "Forjada com a essência de Tenebras; sua presença gela o ar e distorce as sombras ao redor.",
      effect: "Armadura Pesada +2 na CA. Irradia permanentemente uma Aura de Pânico em 9 metros de raio: qualquer criatura (ALIADO OU INIMIGO!) que comece o turno ou entre na aura pela primeira vez no dia deve passar em um TR de Sabedoria CD 17 ou fica Amedrontada por 1 minuto, fugindo ou se escondendo. MALDIÇÃO: dificulta interações sociais e diplomacia (só a raríssima variante Desligável permite suprimir a aura por 30 min, 3×/dia)."
    }),
    trv({
      id: "trv_armadura_viajante",
      name: "Armadura do Viajante",
      rarity: "Incomum",
      itemType: "Armadura",
      themes: ["implements", "armaments"],
      valuePo: 380,
      weightKg: 5,
      unidentifiedName: "Corselete de Couro Macio e Resistente",
      surfaceDesc: "Armadura de couro perfeitamente ajustada com costuras reforçadas que alivia o peso nos ombros.",
      effect: "Armadura de Couro Batido mágica. Enquanto a vestir, você ignora cansaço de marcha forçada: pode caminhar até 72 horas seguidas sem precisar dormir, comer ou beber e sem ganhar níveis de Exaustão por viagem. Após completar 72 horas contínuas de benefício, a armadura precisa de 24 horas de descanso antes de reativar."
    }),
    trv({
      id: "trv_armadura_espartana",
      name: "Armadura Espartana",
      rarity: "Muito Raro",
      itemType: "Armadura",
      themes: ["armaments"],
      attunement: true,
      valuePo: 28000,
      weightKg: 20,
      magicBonus: 2,
      unidentifiedName: "Couraça Pesada de Bronze Clássico",
      surfaceDesc: "Armadura austera de bronze batido sem ornamentos fúteis, forjada segundo ritos militares da antiga Esparta.",
      effect: "Armadura Pesada +2 na CA. Ação Bônus (1× a cada 7 dias): desperta o vigor marcial por 72 horas contínuas — você não precisa comer, beber ou dormir, torna-se imune a Exaustão climática (calor/frio extremos), tem Vantagem em TR de Constituição e reduz todo dano físico sofrido em 2 pontos enquanto mantiver a postura firme."
    }),
    trv({
      id: "trv_armadura_flutuante",
      name: "Armadura Flutuante",
      rarity: "Incomum",
      itemType: "Armadura",
      themes: ["armaments", "implements"],
      valuePo: 400,
      weightKg: 14,
      magicBonus: 1,
      unidentifiedName: "Armadura com Gravuras de Espuma e Ondas",
      surfaceDesc: "Apesar de ser de metal sólido, esta armadura parece curiosamente leve próxima à água.",
      effect: "Armadura mágica +1 na CA. Seja de couro, malha ou placas pesadas, ela flutua naturalmente na água sem jamais puxar o usuário para o fundo, mantendo você à tona sem teste de Atletismo (se for armadura leve, consegue ainda sustentar +1 aliado agarrado a você). Não permite mergulhar facilmente sem lastro."
    }),
    trv({
      id: "trv_armadura_regenerativa",
      name: "Armadura Regenerativa",
      rarity: "Incomum",
      itemType: "Armadura",
      themes: ["armaments"],
      valuePo: 350,
      weightKg: 15,
      unidentifiedName: "Armadura de Placas com Microfissuras Reluzentes",
      surfaceDesc: "Riscos e amassados nesta peça parecem se fechar lentamente sob luz fraca como se o metal lembrasse sua forma original.",
      effect: "Esta armadura jamais perde sua integridade permanentemente: recupera automaticamente 1 ponto de Desgaste por hora fora de combate (e se quebrada ou retalhada em batalha, desde que reste um fragmento principal, reconstrói-se completamente em 1d6 dias). Na lendária versão do Comandante Af, reconstrói-se integralmente em 10 minutos."
    }),
    trv({
      id: "trv_armadura_luxuria",
      name: "Armadura da Luxúria (Bittettir)",
      rarity: "Raro",
      itemType: "Armadura",
      themes: ["armaments", "implements"],
      attunement: true,
      valuePo: 3200,
      weightKg: 8,
      unidentifiedName: "Armadura Esculpida em Liga Carmesim e Prata",
      surfaceDesc: "Uma das catorze peças forjadas pelas Succubi do castelo de Bittettir, moldando-se sob medida ao corpo de quem a toca.",
      effect: "Armadura Leve ou Média mágica que se ajusta instantaneamente ao corpo, realçando porte, presença e magnetismo pessoal. Enquanto vestida e sintonizada, aumenta seu Carisma em +2 (até o máximo de 20) e concede Vantagem em testes de Carisma (Persuasão e Atuação) contra Humanoides atraídos por sua presença."
    }),

    /* ===================== AROMAS, ARPÕES, ASAS & ASTROLÁBIO ===================== */
    trv({
      id: "trv_aromas_magicos",
      name: "Frasco de Aroma Mágico Alquímico",
      rarity: "Incomum",
      itemType: "Poção",
      themes: ["implements", "arcana"],
      valuePo: 150,
      weightKg: 0.15,
      isConsumable: true,
      unidentifiedName: "Perfume em Frasco de Vidro Lapidado",
      surfaceDesc: "Essência concentrada de extratos vegetais e minerais raros cujo perfume preenche o ambiente ao destampar.",
      effect: "Ação (consumível; dura 1 hora em raio de 6 m): escolha ou sorteie o tipo do aroma — (1) Repelente Feral: Bestas não se aproximam (TR SAB CD 14); (2) Banquete Alegre: criaturas relaxam e você ganha Vantagem em Persuasão; (3) Paixão de Querubim: 1 Humanoide alvo faz TR SAB CD 14 ou fica Enfeitiçado por 1 hora; (4) Bruma Alucinógena: inimigos na área fazem TR CON CD 14 ou sofrem Desvantagem em Percepção e ataques por 1 minuto."
    }),
    trv({
      id: "trv_arpao_loviator",
      name: "Arpão de Loviator (Flagelo do Vento)",
      rarity: "Muito Raro",
      itemType: "Arma",
      themes: ["armaments", "arcana"],
      attunement: true,
      valuePo: 30000,
      weightKg: 3,
      magicBonus: 2,
      unidentifiedName: "Arpão Nórdico de Osso e Ferro Escuro",
      surfaceDesc: "Arma pesada de caça ártica gravada com runas do deus das pragas, cercada por ar frio e fétido.",
      effect: "Lança/Arpão mágico +2 (Arremesso 6/18 m) que causa +1d6 de dano Necrótico. SOPRO DA PRAGA: sempre que empunhado em combate sob vento ou ar livre (ou gastando 1 carga das 3 diárias em ambiente fechado), qualquer criatura a até 9 m a favor do vento deve passar em um TR de Constituição CD 16 ou contrai a praga do dia de Loviator (Envenenada + 2d6 Necrótico ou doença febril severa que dura até ser curada por Restauração Menor)."
    }),
    trv({
      id: "trv_arpao_njord",
      name: "Arpão de Njord",
      rarity: "Raro",
      itemType: "Arma",
      themes: ["armaments", "implements"],
      valuePo: 3000,
      weightKg: 3.5,
      magicBonus: 2,
      unidentifiedName: "Arpão de Bronze Acorrentado com Símbolo Marinho",
      surfaceDesc: "Abençoado pelo deus nórdico dos pescadores, ligado a uma corrente leve de 18 metros resistente à salinidade.",
      effect: "Arpão/Lança mágica +2 (Arremesso 9/27 m) presa a uma corrente inquebrável de 18 m que pode ser ancorada a um barco ou pulso. Contra Bestas aquáticas e Monstruosidades marinhas, você tem Vantagem absoluta nas jogadas de ataque (ignorando cobertura da água) e causa +2d6 Perfurante extra. Ação Bônus: a palavra de comando solta instantaneamente as farpas do alvo sem danificá-lo."
    }),
    trv({
      id: "trv_asas_calmaria",
      name: "Asas da Calmaria",
      rarity: "Raro",
      itemType: "Vestimenta",
      themes: ["implements", "arcana"],
      attunement: true,
      valuePo: 3600,
      weightKg: 2,
      unidentifiedName: "Par de Asas Costuráveis de Penas Prateadas",
      surfaceDesc: "Asas articuladas que se adaptam magicamente às costas de qualquer armadura ou manto sem peso incômodo.",
      effect: "Ação Bônus: desdobra as asas concedendo Deslocamento de Voo de 15 metros por até 2 horas por dia (recarrega após Descanso Longo). DOMÍNIO DOS VENTOS: enquanto voa com estas asas, você é completamente imune a ventos fortes, tempestades, furacões e magias de vento (como Lufada de Vento), mantendo velocidade plena e estabilidade absoluta no ar."
    }),
    trv({
      id: "trv_asas_fadas",
      name: "Asas das Fadas de Arcádia",
      rarity: "Muito Raro",
      itemType: "Vestimenta",
      themes: ["arcana", "implements"],
      attunement: true,
      valuePo: 24000,
      weightKg: 0.5,
      unidentifiedName: "Asas Translúcidas Iridescentes de Libélula",
      surfaceDesc: "Par de asas feéricas delicadas que brilham em tons pastel e vibram suavemente ao som de música.",
      effect: "Concede Deslocamento de Voo de 15 m (2 horas/dia) e fluência total em Silvestre e todos os dialetos feéricos de Arcádia. 1×/amanhecer (Ação): você (e até 3 aliados voluntários na versão Diplomática) encolhe para o tamanho de uma fada (5 cm, Miúdo) por até 2 horas, permitindo acessar castelos feéricos ocultos em árvores antigas e concedendo Vantagem em Furtividade e diplomacia com Fadas."
    }),
    trv({
      id: "trv_asas_insetos",
      name: "Asas de Insetos",
      rarity: "Raro",
      itemType: "Vestimenta",
      themes: ["implements"],
      attunement: true,
      valuePo: 3200,
      weightKg: 0.5,
      unidentifiedName: "Asas Quitinadas Translúcidas com Veios Dourados",
      surfaceDesc: "Par de asas que lembram abelhas, besouros ou gafanhotos em escala humana, emitindo leve zumbido.",
      effect: "Ação (1×/amanhecer, dura até 1 hora): você e seus pertences encolhem a tamanho Miúdo (cerca de 3 cm) ou assumem a forma de um inseto alado (Voo 12 m, +10 em Furtividade, pode se comunicar com insetos da espécie escolhida — embora insetos sejam naturalmente desconfiados). Na variante Completa, sua picada injeta 2d6 de dano de Veneno (TR CON CD 14 metade)."
    }),
    trv({
      id: "trv_asas_protetoras",
      name: "Asas Protetoras",
      rarity: "Muito Raro",
      itemType: "Vestimenta",
      themes: ["armaments", "relics"],
      attunement: true,
      valuePo: 28000,
      weightKg: 2.5,
      unidentifiedName: "Asas Robustas de Plumas Metálicas",
      surfaceDesc: "Par de asas largas que se curvam instintivamente ao redor dos ombros quando algo se aproxima rápido.",
      effect: "Concede Deslocamento de Voo de 15 metros (até 2 horas/dia) e +1 na CA. GUARDA INSTINTIVA: sempre que sofrer um ataque corpo a corpo ou à distância (mesmo pelas costas, exceto de atacantes Invisíveis), você pode usar sua Reação para que as asas impulsionem seu corpo para o lado, somando +4 à sua CA contra aquele ataque (podendo fazê-lo errar)."
    }),
    trv({
      id: "trv_astrolabio_spiritum",
      name: "Astrolábio de Spiritum",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      attunement: true,
      valuePo: 22000,
      weightKg: 2,
      unidentifiedName: "Astrolábio Complexo de Latão com Esferas Orbitais",
      surfaceDesc: "Instrumento astronômico de múltiplos anéis gravados com nomes de reinos planares que gira sozinho perto de portais.",
      effect: "Projetado por navegadores interdimensionais. Gaste 10 minutos calibrando o astrolábio (Inteligência — Arcanismo CD 14): ele aponta com precisão absoluta a direção e distância aproximada de qualquer portal, fenda planar, vale espiritual ou fronteira para o Plano Etéreo, Astral, Feywild, Sombras, Infernos ou Celestia em um raio de 10 km, concedendo Vantagem em testes de navegação planar."
    }),

    /* ===================== LETRA B — BACIA A BARALHOS ===================== */
    trv({
      id: "trv_bacia_purificacao",
      name: "Bacia de Purificação",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["relics", "implements"],
      valuePo: 300,
      weightKg: 1.5,
      unidentifiedName: "Pequena Bacia de Prata Polida",
      surfaceDesc: "Tigela rasa de prata pura cuja superfície interna brilha com reflexo cristalino quando preenchida com água.",
      effect: "Qualquer alimento (frutas, carnes, pães ou vegetais) lavado ou depositado nesta bacia com água limpa por 1 rodada tem todos os venenos (mundanos ou mágicos), toxinas, doenças e deterioração completamente removidos e purificados sem limite de usos diários."
    }),
    trv({
      id: "trv_balanca_justica",
      name: "Balança da Justiça",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["relics"],
      valuePo: 2800,
      weightKg: 1,
      unidentifiedName: "Balança de Pratos Revestida em Prata",
      surfaceDesc: "Balança cerimonial sóbria e imaculada cujos pratos permanecem perfeitamente imóveis até serem consultados.",
      effect: "Abençoada diretamente por divindades da ordem. Ação (1×/amanhecer): colocada entre duas pessoas em disputa, após ambas exporem seus argumentos, a balança pende de forma inequívoca para o lado que possui a razão justa no conflito. Qualquer tentativa mágica ou mundana de fraudar ou manipular o veredicto falha automaticamente e inflige 4d10 de dano Radiante (TR SAB CD 18 metade) ao trapaceiro."
    }),
    trv({
      id: "trv_balanca_verdade",
      name: "Balança da Verdade",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["relics", "implements"],
      valuePo: 2400,
      weightKg: 0.3,
      unidentifiedName: "Miniatura de Balança em Cobre Ornamentado",
      surfaceDesc: "Pequena balança de 5 cm com duas palavras finamente gravadas nos pratos opostos.",
      effect: "2 cargas (recupera todas ao amanhecer): Ação, posicionando a balança diante de uma criatura a até 3 m enquanto ela profere uma afirmação direta. O alvo faz TR de Carisma CD 16 (pode falhar voluntariamente); se falhar, a balança pende imediatamente para o prato 'Verdade' ou 'Mentira' revelando a veracidade objetiva do que o declarante acredita estar dizendo."
    }),
    trv({
      id: "trv_balanca_anubis",
      name: "Balança de Anúbis (Relíquia de Amduat)",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["relics", "arcana"],
      valuePo: 0,
      weightKg: 150,
      unidentifiedName: "Balança Monumental de Prata com Cabeça de Chacal",
      surfaceDesc: "Balança sagrada de porte colossal cujos pratos sustentam uma pena etérea que jamais se move ao vento.",
      effect: "ARTEFATO DIVINO (localizado na pirâmide negra de Amduat). Ao pesar o coração ou a alma de um mortal (vivo ou morto-vivo) diante da balança, ela revela instantaneamente e sem erro todas as virtudes, traições, pactos ocultos e crimes cometidos em sua existência (nenhuma magia mortal pode enganá-la). Criaturas julgadas culpadas diante da balança ficam Amedrontadas e Vulneráveis a dano Radiante por 24 horas."
    }),
    trv({
      id: "trv_balao_voar",
      name: "Balão de Voar",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      valuePo: 350,
      weightKg: 0.1,
      unidentifiedName: "Bexiga de Couro Fino e Elástico Colorido",
      surfaceDesc: "Parece um simples balão de festa, mas torna-se surpreendentemente tenso e ascendente quando soprado.",
      effect: "Ação: sopre o balão para inflá-lo; enquanto você o segurar firmemente com 1 mão livre (impedindo armas de duas mãos), ele sustenta você e até 50 kg de carga com Deslocamento de Voo de 6 m (alta manobrabilidade, sem cansaço). O balão tem CA 16 (difícil de acertar) e 10 PV (recupera todos os PV ao ser esvaziado em terra); se estourar no ar por projétil, o usuário cai normalmente."
    }),
    trv({
      id: "trv_balas_prata",
      name: "Balas Mágicas de Prata (Pacote com 6)",
      rarity: "Incomum",
      itemType: "Munição",
      themes: ["armaments", "relics"],
      valuePo: 180,
      weightKg: 0.25,
      isConsumable: true,
      unidentifiedName: "Estojo com 6 Projéteis de Prata Gravada",
      surfaceDesc: "Seis munições de arma de fogo fundidas em prata pura com pequenas cruzes entalhadas na ponta.",
      effect: "Munição mágica +1 (consumida após disparo). Contra humanos comuns causam dano normal da arma; contra Monstruosidades, Mortos-Vivos e Corruptores causam +1d6 de dano Radiante extra; contra Vampiros e Licantropos (Lobisomens), causam +2d6 de dano Radiante extra e suprimem regeneração por 1 rodada!"
    }),
    trv({
      id: "trv_balsamo_desencantamento",
      name: "Bálsamo de Desencantamento",
      rarity: "Raro",
      itemType: "Bálsamo",
      themes: ["relics", "arcana"],
      valuePo: 1200,
      weightKg: 0.25,
      isConsumable: true,
      unidentifiedName: "Pote de Pomada Branca com Cheiro de Pinheiro",
      surfaceDesc: "Unguento denso com odor intenso de eucalipto e sálvia que formiga suavemente sobre a pele.",
      effect: "Ação (consumível; funciona apenas em criaturas vivas): aplicado na testa ou peito de uma criatura, funciona como Dissipar Magia (5º círculo) e encerra imediatamente quaisquer condições Enfeitiçado, Amedrontado, dominações mentais, comandos mágicos ou maldições de encantamento ativas sobre o alvo."
    }),
    trv({
      id: "trv_balsamo_bacchus",
      name: "Bálsamo de Bacchus",
      rarity: "Comum",
      itemType: "Bálsamo",
      themes: ["implements"],
      valuePo: 40,
      weightKg: 0.15,
      isConsumable: true,
      unidentifiedName: "Pequeno Pote de Unguento Aromático de Uva e Menta",
      surfaceDesc: "Creme fresco e límpido usado por diplomatas e boêmios para manter a lucidez em grandes banquetes.",
      effect: "Ação Bônus (consumível): aplicado na garganta antes ou durante a bebida, torna você completamente imune a Embriaguez (inclusive bebidas de Grau I–V da Bancada de Cervejeiro) por 6 horas, preservando eventuais benefícios sem sofrer penalidades. Aplicado na testa, cura instantaneamente qualquer ressaca ou náusea alcoólica."
    }),
    trv({
      id: "trv_bandeira_mortos_vivos",
      name: "Bandeira de Comandar Mortos-Vivos",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "armaments"],
      attunement: true,
      cursed: true,
      valuePo: 26000,
      weightKg: 3,
      unidentifiedName: "Estandarte Negro Bordado com Crânios Gêmeos",
      surfaceDesc: "Bandeira pesada da Irmandade de Tenebras cujas franjas ondulam mesmo sem vento próximo a cemitérios.",
      effect: "Fincada em solo com corpos ou ossadas (Ação, 1× por mês em noite de lua nova): ergue até 10 + 1d6 Esqueletos ou Zumbis sob seu controle absoluto até o raiar do sol (quando desabam em pó). Todos os mortos-vivos sob sua bandeira a até 18 m ganham +2 nas jogadas de ataque. ESTIGMA: ostentar esta bandeira em terras civilizadas é crime capital para ordens sagradas."
    }),
    trv({
      id: "trv_bandeira_protecao_tropas",
      name: "Bandeira de Proteção de Tropas",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["relics", "armaments"],
      attunement: true,
      valuePo: 3600,
      weightKg: 2.5,
      unidentifiedName: "Estandarte Branco e Ouro Abençoado",
      surfaceDesc: "Bandeira militar consagrada que parece espalhar pequenas correntes de ar defletoras ao tremular.",
      effect: "Enquanto você empunhar esta bandeira erguida em combate (ou mantê-la fincada no solo), você e todos os aliados em um raio de 9 metros recebem proteção divina contra chuvas de flechas e tiros: ataques à distância com armas contra aliados na aura sofrem −3 de redução no dano por acerto (ataques reduzidos a 0 erram de raspão) e aliados recebem +1 na CA contra projéteis."
    }),
    trv({
      id: "trv_bandeira_terror",
      name: "Bandeira do Terror",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["armaments", "arcana"],
      attunement: true,
      valuePo: 24000,
      weightKg: 2.5,
      unidentifiedName: "Estandarte Carmesim-Negro com Símbolos de Guerra",
      surfaceDesc: "Bandeira raríssima cuja simples silhueta ao vento faz cavalos relincharem e soldados recuarem.",
      effect: "Ação (3 cargas; recupera 1d3 ao amanhecer): você agita o estandarte liberando uma aura de pavor em 18 metros de raio por 1 minuto (Concentração). Cada inimigo que iniciar seu turno na área ou se aproximar dela deve passar em um TR de Sabedoria CD 16 ou fica Amedrontado por 1 minuto (não pode se aproximar voluntariamente da bandeira; repete o TR ao encerrar o turno fora da linha de visão)."
    }),
    trv({
      id: "trv_banheira_bathory",
      name: "Banheira de Animar Zumbis (Banheira de Bathory)",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      cursed: true,
      valuePo: 25000,
      weightKg: 350,
      unidentifiedName: "Banheira Fixa de Mármore Escuro com Drenos Geométricos",
      surfaceDesc: "Estrutura monumental imóvel de mármore austero esculpida segundo ângulos profanos sobre uma nascente.",
      effect: "Item de santuário/covil (imóvel após instalada). 1× por semana: mergulhar um cadáver recente ou esqueleto completo por 24 horas sob luz lunar anima-o permanentemente como um Zumbi ou Esqueleto (ou Carniçal se o ritualista for Nv. 9+) sob controle de quem recitar a palavra final à beira da banheira. Se ninguém pronunciar o comando ao concluir o ciclo, o morto-vivo ataca tudo que encontrar."
    }),
    trv({
      id: "trv_banheira_curas",
      name: "Banheira de Curas",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["relics"],
      valuePo: 4000,
      weightKg: 280,
      unidentifiedName: "Banheira de Mármore Branco com Frisos de Ouro",
      surfaceDesc: "Banheira artesanal esculpida em mármore imaculado que mantém água cristalina sempre morna.",
      effect: "Item de base/santuário (1 ocupante por vez). Preenchida com água limpa, uma criatura viva imersa na banheira recupera 2d6 Pontos de Vida por hora de descanso, remove automaticamente as condições Hemorragia, Queimando e Ferimento Interno ao fim de 1 hora e dobra a cura obtida com Dados de Vida. Não regenera membros decepados."
    }),
    trv({
      id: "trv_banheira_ofuro",
      name: "Banheira Ofurô de Amaterasu",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["relics", "implements"],
      valuePo: 3800,
      weightKg: 140,
      unidentifiedName: "Grande Tino de Madeira de Cedro com Runas Solares",
      surfaceDesc: "Ofurô tradicional oriental gravado com preces a Amaterasu, capaz de acomodar até 4 pessoas juntas.",
      effect: "Item de base/estalagem mágica. Quando preenchido com água quente e sais aromáticos, até 4 criaturas imersas por 1 hora (Descanso Curto) recuperam 3d6 PV adicionais, removem 1 nível de Exaustão (1×/dia) e ficam livres de venenos leves e fadiga muscular, ganhando +1d6 PV Temporários até o próximo descanso."
    }),
    trv({
      id: "trv_baralho_criaturas",
      name: "Baralho de Criaturas",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      valuePo: 16000,
      weightKg: 0.2,
      unidentifiedName: "Baralho Pintado com Feras e Monstros Exóticos",
      surfaceDesc: "Maço de 10 cartas grossas exibindo gravuras vívidas de animais e monstros que parecem se mexer de canto de olho.",
      effect: "Contém 1d6 + 4 cartas sorteadas pelo Mestre (ex.: Águia, Lobo, Aranha Gigante, Urso, Crocodilo, Tigre, Ogre, Elefante, ou raramente um Dragão Jovem/Gigante). Ação: arremesse 1 carta ao solo pronunciando o comando — a carta queima em chamas mágicas (consumida para sempre) e invoca a criatura ilustrada por 1 minuto, obedecendo cegamente a todas as suas ordens (mesmo suicidas)."
    }),
    trv({
      id: "trv_baralho_objetos_uteis",
      name: "Baralho de Objetos Úteis",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["implements", "arcana"],
      valuePo: 3000,
      weightKg: 0.2,
      unidentifiedName: "Maço de Cartas Ilustradas com Ferramentas e Equipamentos",
      surfaceDesc: "Baralho durável onde cada carta exibe um objeto cotidiano: escada, ponte, barco, corda, tenda, tocha ou porta.",
      effect: "Contém 10 cartas reutilizáveis de equipamentos mundanos escolhidos pelo Mestre. Ação: recite o comando e arremesse 1 carta ao chão para materializar o objeto real ilustrado por 10 minutos (ou até 8 horas para tendas/sacos de dormir). Ao término, reverte à carta (recarrega ao amanhecer). Se o objeto invocado for destruído, a carta correspondente arruína-se permanentemente."
    })
  ];

  const reg = global.LIVRO_ALMA_REGISTRO_ITENS_MAGICOS || global.LIVRO_ALMA_ITENS_MAGICOS;
  if (reg && typeof reg.registerMagicItems === "function") {
    reg.registerMagicItems(TREVAS_LOTE_02, {
      packId: "trevas_lote_02",
      label: "Trevas/Arkanum — Lote 02 (Aranhas a Baralhos • 51 itens)",
      source: "Trevas/Arkanum",
      priority: 3
    });
  }

  global.LIVRO_ALMA_TREVAS_LOTE_02 = TREVAS_LOTE_02;
})(window);
