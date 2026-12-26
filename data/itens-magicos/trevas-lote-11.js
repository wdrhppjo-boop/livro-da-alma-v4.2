/* ============================================================================
   LIVRO DA ALMA v7.0 — LOTE 8, ENTREGA 8.11: ITENS MÁGICOS TREVAS / ARKANUM
   Lote 11 (Medalhão de Trocar e Segurar até Orbe de Paralisação — 31 Itens)
   Arquivo: data/itens-magicos/trevas-lote-11.js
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
      packId: "trevas_lote_11",
      priceFixed: true,
      attunement: false,
      cursed: false,
      isConsumable: false,
      weightKg: 0.4
    }, cfg);
  }

  const TREVAS_LOTE_11 = [
    /* ===================== MEDALHÕES (PARTE 2), MENIRES, MJOLNIR & MONTANTES ===================== */
    trv({
      id: "trv_medalhao_trocar_segurar",
      name: "Medalhão de Trocar e Segurar",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["implements", "arcana"],
      attunement: true,
      valuePo: 2800,
      weightKg: 0.2,
      unidentifiedName: "Medalhão Esculpido em Coração de Espinhos com Fundo Oco",
      surfaceDesc: "Joia metálica ligada a um pequeno espaço invisível que emite um clique suave quando tocada.",
      effect: "Conectado a um bolsão extradimensional de 20×20×20 cm (suporta até 25 kg apenas de objetos INORGÂNICOS — moedas, gemas, chaves, adagas pequenas, frascos). Ação (1×/amanhecer): escolha qualquer objeto inorgânico (ou pilha de moedas) que caiba no bolsão e esteja visível a até 3 metros de você; o medalhão teleporta instantaneamente esse objeto para dentro do bolsão trocando-o de lugar com tudo o que estava guardado lá dentro (mesmo que seja apenas ar)."
    }),
    trv({
      id: "trv_medalhao_mortos_vivos",
      name: "Medalhão dos Mortos-Vivos (Ordem de Tsórubel)",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["relics", "arcana"],
      attunement: true,
      valuePo: 28000,
      weightKg: 0.2,
      unidentifiedName: "Medalhão de Prata Escura Cravejado com Duas Gemas Negras",
      surfaceDesc: "Forjado para os mestres dos círculos internos dos Magos das Sombras em sua guerra contra a Irmandade de Tenebras.",
      effect: "Enquanto sintonizado e vestido, protege integralmente seu corpo e sua mente contra Espectros, Mortos-Vivos Incorpóreos e Demônios: você torna-se IMUNE a possessão, Enfeitiçado, Amedrontado e drenagem de PV Máximo ou atributos causados por essas criaturas, além de ter Vantagem em todos os Testes de Resistência contra seus ataques e poderes sobrenaturais."
    }),
    trv({
      id: "trv_medalhao_vectora",
      name: "Medalhão Vectora (Coração da Cidade Voadora)",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      attunement: true,
      cursed: true,
      valuePo: 0,
      weightKg: 0.3,
      unidentifiedName: "Medalhão Ancestral de Ônix e Ouro Pulsando em Sintonia Sísmica",
      surfaceDesc: "Única relíquia deixada para trás pelo mago-demônio Vectorius nas catacumbas da cidade flutuante de Vectora.",
      effect: "ARTEFATO DE CAMPANHA. Sintonizado às ruínas voadoras da antiga cidade-bazar de Vectora (removê-lo permanentemente do núcleo da cidade sem ritual substituto faz todo o complexo desabar dos céus!). O portador sintonizado assume o comando absoluto da rota de voo da cidade e domina mentalmente todos os Mortos-Vivos que habitam suas ruínas (podendo conjurar Criar Mortos-Vivos 1×/noite sem custo material dentro dos limites da cidade)."
    }),
    trv({
      id: "trv_medalhao_portais",
      name: "Medalhão dos Portais de Iapetos",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      attunement: true,
      valuePo: 26000,
      weightKg: 0.15,
      unidentifiedName: "Medalhão em Forma de Lâmina Ovalada de Prata",
      surfaceDesc: "Desenvolvido pelo mago Iapetos em suas pesquisas dimensionais; distorce levemente o ar alguns passos à frente.",
      effect: "Ação (1× a cada 7 dias, dura até 1 minuto exigindo Concentração): abre um portal dimensional circular (de 10 cm até 2 metros de raio, à sua escolha) a até 3 metros à sua frente, conectado a um portal de saída idêntico em um ponto conhecido ou visualizado a até 1 quilômetro de distância. Qualquer número de criaturas ou objetos pode atravessar nos dois sentidos enquanto o portal durar (quem ficar no meio ao fechar é expelido para o lado com maior parte do corpo)."
    }),
    trv({
      id: "trv_menir_linhas_ley",
      name: "Menir das Linhas de Ley (Node Portátil)",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "relics"],
      valuePo: 24000,
      weightKg: 450,
      unidentifiedName: "Monólito de Pedra Celta Esculpido com Espirais Brancas",
      surfaceDesc: "Talhado em rochas extraídas de cruzamentos de Linhas de Ley brancas e erguido em círculos de pedra como Stonehenge.",
      effect: "Estrutura de santuário/base sintonizada a 1 domínio (Arcádia/Feywild, Spiritum/Necromancia, Ar ou Terra). Uma vez erguido no solo, gera permanentemente um Node arcano próprio: todas as magias e rituais ligados ao domínio do Menir conjurados a até 18 metros recebem +2 na CD de Resistência e +2 nas jogadas de ataque mágico (e +1 entre 18 m e 30 m)."
    }),
    trv({
      id: "trv_mjolnir",
      name: "Mjolnir (Martelo de Thor)",
      rarity: "Artefato",
      itemType: "Arma",
      themes: ["armaments", "relics"],
      attunement: "Requer Sintonização por criatura digna e honrada autorizada por Thor",
      valuePo: 0,
      weightKg: 4,
      magicBonus: 3,
      unidentifiedName: "Martelo de Guerra de Cabo Curto em Metal Escuro Celeste",
      surfaceDesc: "Forjado pelos anões de Asgard em metal Uru; impossível de erguer por mãos indignas e crepitante de trovões.",
      effect: "ARTEFATO SUPREMO. Martelo de Guerra +3 (Arremesso 18/45 m, retorna sempre à mão; permite Voo de 18 m ao lançá-lo segurando as alças de couro). Causa dano DOBRADO (+3d8 Trovejante/Elétrico extra) contra Gigantes (Jotuns) e Dragões, e concede Imunidade a Elétrico e Trovejante. CHAMADO DOS CÉUS (Ação; recarrega após 1 minuto): invoca um relâmpago colossal sobre qualquer ponto a até 60 m (esfera de 4,5 m de raio) causando 10d6 de dano Elétrico + Trovejante (TR DES CD 20 metade)."
    }),
    trv({
      id: "trv_montante_shanower",
      name: "Montante de Shanower",
      rarity: "Muito Raro",
      itemType: "Arma",
      themes: ["armaments", "relics"],
      attunement: true,
      valuePo: 34000,
      weightKg: 3,
      magicBonus: 3,
      unidentifiedName: "Espada Montante Forjada em Aço Prateado do Norte",
      surfaceDesc: "Criada por gnomos de Arcádia para o lendário caçador de vampiros Shanower; vibra ferozmente diante de mortos-vivos.",
      effect: "Espada Grande mágica +3. Ação Bônus (1×/amanhecer, dura 10 minutos): a espada torna-se leve como pena, podendo ser empunhada com apenas UMA mão (ideal montado ou com escudo) sem perder o dano 2d6+3. PERDIÇÃO DOS STRIGOI: contra Vampiros (especialmente Strigoi), causa +2d8 de dano Radiante extra e, ao obter um 20 natural no ataque, aplica efeito Vorpal — DECEPANDO instantaneamente a cabeça do vampiro!"
    }),
    trv({
      id: "trv_montante_william_wallace",
      name: "Montante de William Wallace",
      rarity: "Artefato",
      itemType: "Arma",
      themes: ["armaments", "relics"],
      attunement: true,
      valuePo: 0,
      weightKg: 3.2,
      magicBonus: 3,
      unidentifiedName: "Grande Claymore Escocesa Gasta de Batalhas Históricas",
      surfaceDesc: "Passada do clã Wallace ao clã McAlister; apenas erguê-la diante de tropas acende um brado inabalável de liberdade.",
      effect: "ARTEFATO HISTÓRICO. Espada Grande +3 que causa +1d8 de dano Cortante adicional contra invasores ou forças opressoras. AURA DA LIBERDADE: enquanto você lutar na linha de frente empunhando esta montante, até 100 aliados voluntários em um raio de 30 metros recebem +2 na Classe de Armadura (CA), +2 nas rolagens de dano com armas e Imunidade à condição Amedrontado."
    }),

    /* ===================== NAVIOS & NÉCTARES ===================== */
    trv({
      id: "trv_navio_fenicio",
      name: "Navio Fenício em Miniatura",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      valuePo: 3600,
      weightKg: 0.3,
      unidentifiedName: "Miniatura Entalhada de Barco Mediterrâneo de 8 cm",
      surfaceDesc: "Pequena réplica de cedro fenício com velas dobradas que cheira suavemente a sal marinho.",
      effect: "Ação: colocado sobre qualquer corpo d'água amplo pronunciando a palavra de ativação, expande-se em 1 rodada tornando-se um navio fenício completo de madeira reforçada (comporta até 10 passageiros + 500 kg de carga; CA 15, 100 PV, deslocamento naval 12 m/rodada sob vela ou remos). Estando vazio, outro comando o reduz novamente à miniatura de bolso."
    }),
    trv({
      id: "trv_navio_fantasma",
      name: "Navio Fantasma (Nau de Spiritum)",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "armaments"],
      attunement: true,
      cursed: true,
      valuePo: 0,
      weightKg: 2000,
      unidentifiedName: "Galeão Espectral Envolto em Brumas que Flutua Sobre as Ondas",
      surfaceDesc: "Embarcação condenada que desliza acima da superfície do mar sem tocar as ondas, tripulada por marujos silenciosos.",
      effect: "ARTEFATO NAVAL. Flutua acima das águas ignorando ventos e marés com o DOBRO da velocidade naval comum, armado com canhões espectrais de munição inesgotável e alcance +50%, tripulado por Fantasmas obedientes ao capitão sintonizado. Ação Bônus: torna navio e tripulação translúcidos (Vantagem/+10 em Furtividade à noite ou sob nevoeiro). 1×/noite (ritual de 1 min): cruza integralmente com tripulação e passageiros entre o Plano Material e o Plano Etéreo (Spiritum)."
    }),
    trv({
      id: "trv_nectar_valerian",
      name: "Néctar de Valerian",
      rarity: "Raro",
      itemType: "Poção",
      themes: ["arcana", "relics"],
      valuePo: 1000,
      weightKg: 0.25,
      isConsumable: true,
      unidentifiedName: "Frasco Esguio de Líquido Escuro e Gelado",
      surfaceDesc: "Desenvolvido pelo necromante Valerian para curar seus aprendizes amaldiçoados levando-os à beira da morte.",
      effect: "Ação (consumível): ao beber, seu coração quase para por 1 minuto (você fica Incapacitado e parece morto), mas esse choque necromântico expurga imediatamente TODAS as doenças (naturais ou mágicas), paralisia, cegueira e surdez (não regenera órgãos perdidos). EFEITO COLATERAL: consumir 3 ou mais doses ao longo da vida imprime traços cadavéricos permanentes (pele lívida, olheiras fundas, unhas rígidas e queda parcial de pelos)."
    }),
    trv({
      id: "trv_nectar_zumbi",
      name: "Néctar de Zumbi (Dose Extrema de Valerian)",
      rarity: "Muito Raro",
      itemType: "Poção",
      themes: ["arcana"],
      cursed: true,
      valuePo: 8000,
      weightKg: 0.25,
      isConsumable: true,
      unidentifiedName: "Garrafa Translúcida com Fluido Turvo e Bolhas Lentas",
      surfaceDesc: "Versão letalmente concentrada do Néctar de Valerian que exala odor doce de putrefação.",
      effect: "Ação (consumível): o consumidor sofre 12d10 de dano Necrótico (TR CON CD 18 metade). Se morrer pelo néctar, ergue-se 3 dias depois como um Zumbi Consciente preservando toda sua mente, classe e habilidades! Seu tipo muda para Morto-Vivo, ganha +2 FOR e +2 CON, −2 DES e −4 CAR, +1 CA natural e regenera 1 PV/hora, mas torna-se Vulnerável a Água Benta, sofre 1 dano Radiante por minuto sob sol direto e precisa alimentar-se de carne crua (o corpo degenera irreversivelmente em 2–3 anos sem cura lendária)."
    }),

    /* ===================== ÓCULOS, ÓLEOS & OLHOS ===================== */
    trv({
      id: "trv_oculos_enxergar_invisivel",
      name: "Óculos de Enxergar Invisível de Adapa",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      attunement: true,
      valuePo: 3800,
      weightKg: 0.15,
      unidentifiedName: "Pequenos Óculos Redondos de Lentes Prismáticas Finas",
      surfaceDesc: "Inspirados nos famosos óculos do grande mago Adapa; revelam contornos sutis onde o ar parecia vazio.",
      effect: "Ação Bônus (1×/amanhecer, dura 10 minutos): concede os efeitos da magia Ver o Invisível (alcance 18 m), revelando criaturas e objetos Invisíveis e o Plano Etéreo. Variante Muito Rara de Adapa (18.000 po): efeito PERMANENTE enquanto vestidos (na versão diferenciada, criaturas invisíveis exibem uma aura prateada nítida para evitar confusão)."
    }),
    trv({
      id: "trv_oculos_sol_espelhados",
      name: "Óculos de Sol (e Óculos Espelhados)",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["implements", "armaments"],
      attunement: true,
      valuePo: 3200,
      weightKg: 0.15,
      unidentifiedName: "Óculos de Lentes Escuras Opacas com Armação Prateada",
      surfaceDesc: "Ocultam completamente os olhos do usuário sob lentes perfeitamente lisas sem escurecer sua visão.",
      effect: "Enquanto vestidos, você enxerga normalmente (inclusive anulando Sensibilidade à Luz Solar) e torna-se IMUNE a qualquer ataque, maldição ou poder que exija contato visual direto (Olhar Petrificante de Medusa/Basilisco, Olhar Encantador de Vampiro, clarões cegantes). Variante Muito Rara (Óculos Espelhados, 16.000 po): 1×/Descanso Curto (Reação), reflete um ataque de olhar diretamente de volta ao atacante!"
    }),
    trv({
      id: "trv_oleo_vida",
      name: "Óleo da Vida",
      rarity: "Lendário",
      itemType: "Óleo",
      themes: ["relics"],
      valuePo: 55000,
      weightKg: 0.3,
      isConsumable: true,
      unidentifiedName: "Frasco Espesso de Óleo Dourado Viscoso",
      surfaceDesc: "Um dos mais preciosos óleos sagrados; sua viscosidade indica há quanto tempo um morto ainda pode ser chamado de volta.",
      effect: "10 minutos de aplicação ritualística (consumível): untado cuidadosamente sobre todo o corpo de uma criatura morta há até 1 mês (ou até 1 ano em exemplares raríssimos; não morta por velhice), devolve a criatura à vida com 100% de seus PV Máximos, curando doenças, venenos e ferimentos mortais sem exigir componentes materiais."
    }),
    trv({
      id: "trv_oleo_conserva_temporal",
      name: "Óleo de Conserva Temporal",
      rarity: "Incomum",
      itemType: "Óleo",
      themes: ["arcana", "implements"],
      valuePo: 150,
      weightKg: 0.25,
      isConsumable: true,
      unidentifiedName: "Ampola de Óleo Cristalino Inodoro",
      surfaceDesc: "Unguento transparente que seca em uma película imperceptível resistente à água e à poeira.",
      effect: "1 minuto de aplicação (consumível): cobre até 1 objeto inanimado de tamanho Grande (ou 5 objetos Pequenos — pergaminhos, livros, alimentos, poções ou relíquias). Enquanto a película não for removida com lavagem vigorosa e sabão/solvente, o objeto fica imune ao envelhecimento natural, apodrecimento, ferrugem e desgaste do tempo (não protege contra quebras físicas ou fogo)."
    }),
    trv({
      id: "trv_oleo_despetrificacao",
      name: "Óleo de Despetrificação",
      rarity: "Raro",
      itemType: "Óleo",
      themes: ["relics", "implements"],
      valuePo: 1200,
      weightKg: 0.4,
      isConsumable: true,
      unidentifiedName: "Frasco de Óleo Negro Como Piche e Extremamente Fétido",
      surfaceDesc: "Destilado ao ar livre por três dias com sangue de Medusa ou Cocatriz e ervas raras.",
      effect: "1 minuto de aplicação com as mãos nuas (consumível): derramado do ponto mais alto até os pés de uma criatura ou estátua sob a condição Petrificado, amolece gradualmente a pedra e encerra completamente a petrificação — devolvendo a vítima à vida normal."
    }),
    trv({
      id: "trv_oleo_luminescencia",
      name: "Óleo de Luminescência",
      rarity: "Comum",
      itemType: "Óleo",
      themes: ["implements"],
      valuePo: 50,
      weightKg: 0.25,
      isConsumable: true,
      unidentifiedName: "Frasco de Vidro Límpido com Óleo Amarelo Iridescente",
      surfaceDesc: "Fluido dourado que reflete todas as cores do arco-íris quando inclinado sob luz lateral.",
      effect: "Ação (consumível): aplicado sobre qualquer objeto ou criatura viva (sem causar dano), faz a superfície emitir Luz Plena amarelada em 12 metros de raio e Penumbra por mais 12 m por 12 horas (visível inclusive durante o dia; impõe Desvantagem em Furtividade ao alvo). Chuva comum não apaga o brilho — exige lavagem cuidadosa com água e pano."
    }),
    trv({
      id: "trv_oleo_tifon",
      name: "Óleo de Tífon (Sangue Dracônico)",
      rarity: "Muito Raro",
      itemType: "Óleo",
      themes: ["armaments", "arcana"],
      valuePo: 12000,
      weightKg: 0.3,
      isConsumable: true,
      unidentifiedName: "Frasco de Óleo Rubro-Negro Fumegante",
      surfaceDesc: "Extraído do sangue do dragão infernal Tífon; escurece e chiia levemente em contato com madeira ou aço.",
      effect: "Ação Bônus (consumível): aplicado sobre 1 arma de Concussão (martelo, maça, mangual, clava ou bastão), imbui a arma por 1 minuto com poder avassalador — concede +3 nas jogadas de ataque (acumulando até +4 máx.) e +2d6 de dano de Concussão + Ácido adicional (dano dobrado contra estruturas e escudos). CORROSÃO: ao terminar o minuto, o sangue dracônico corrói a arma aplicando 2 pontos permanentes de Desgaste (ou destruindo armas comuns não-mágicas)."
    }),
    trv({
      id: "trv_olho_agamotto",
      name: "Olho de Agamotto (Casa de Chronos)",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "relics"],
      attunement: "Requer Sintonização por Conjurador",
      valuePo: 0,
      weightKg: 0.3,
      unidentifiedName: "Amuleto Dourado em Forma de Olho Fechado com Joia Central",
      surfaceDesc: "Criado na Grécia antiga pelo mago Agamotto e transmitido entre os mestres da Casa de Chronos; abre-se ao comando.",
      effect: "ARTEFATO SUPREMO. Enquanto sintonizado: concede Visão Verdadeira de 18 m, Detectar Magia e Detectar o Bem e Mal à vontade, +2 na CA e Resistência a dano de magias. Possui 10 cargas (recupera 1d6+4 ao amanhecer): Zona da Verdade (1), Falar com os Mortos (1), Dissipar Magia 5º círculo (2), Banimento (3), Visão da Verdade/Comunhão (3) ou Viagem Planar para Spiritum e o Plano Astral (4), sempre com CD 19."
    }),
    trv({
      id: "trv_olho_mau",
      name: "Amuleto do Olho Mau",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      attunement: true,
      valuePo: 2800,
      weightKg: 0.15,
      unidentifiedName: "Pingente Circular com Olho de Vidro Severo",
      surfaceDesc: "Talismã antigo que parece piscar lentamente e focar-se no primeiro adversário que cruza seu olhar.",
      effect: "Ação (1×/amanhecer): apresente o olho a 1 criatura viva a até 6 metros que possa vê-lo. A vítima faz um TR de Sabedoria CD 15; se falhar, fica Paralisada por 1 minuto (repete o TR no fim de cada turno). Mesmo se PASSAR no TR, fica sob os efeitos da magia Lentidão por 1 minuto (o que pode fazer criaturas aladas perderem altitude e caírem)."
    }),
    trv({
      id: "trv_olhos_encantar",
      name: "Olhos de Encantar",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      attunement: true,
      valuePo: 24000,
      weightKg: 0.05,
      unidentifiedName: "Par de Lentes Finíssimas de Brilho Hipnótico Rubro",
      surfaceDesc: "Ajustam-se discretamente sobre as íris, imitando o magnetismo predador de um vampiro antigo.",
      effect: "Ineficaz com elmos de visor fechado ou contra alvos que desviem o olhar. 3 cargas (recupera 1d3 ao anoitecer): Ação, gastando 1 carga, encare 1 Humanoide visível a até 9 metros. O alvo faz TR de Sabedoria CD 16 ou fica Enfeitiçado e compelido a obedecer suas ordens (como Sugestão forte / Dominar Pessoa) por 10 minutos (repete o TR se sofrer dano)."
    }),
    trv({
      id: "trv_olhos_petrificacao",
      name: "Olhos de Petrificação",
      rarity: "Lendário",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      attunement: true,
      cursed: true,
      valuePo: 110000,
      weightKg: 0.05,
      unidentifiedName: "Lentes Oculares Translúcidas com Veios Esverdeados",
      surfaceDesc: "Precisam permanecer colocadas por sete dias seguidos para despertar o olhar terrível da Górgona.",
      effect: "Despertam após 7 dias contínuos de uso (removê-las exige mais 7 dias para reativar). Enquanto ativas, QUALQUER criatura (ALIADO OU INIMIGO!) a até 9 metros que faça contato visual direto com você deve passar em um TR de Constituição CD 17 ou fica PETRIFICADA em pedra sólida por 3d6 horas (alvos que desviarem o olhar sofrem Desvantagem nos ataques contra você)."
    }),
    trv({
      id: "trv_olhos_perito",
      name: "Olho do Perito (Ordem de Tenebras)",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      attunement: true,
      cursed: true,
      valuePo: 3000,
      weightKg: 0.1,
      unidentifiedName: "Amuleto de Vidro Selado Contendo um Olho Preservado",
      surfaceDesc: "Talismã sinistro e proibido pelo Arcanorum, criado a partir do olho de um grande mestre mantido vivo.",
      effect: "Vinculado à maestria de 1 artesão, artista ou guerreiro específico que ainda esteja VIVO (se o doador morrer, o amuleto perde permanentemente a magia). Enquanto sintonizado, você adquire proficiência (ou Especialização se já proficiente) e +3 em 1 Perícia ou Ferramenta escolhida pelo Mestre da qual a vítima era perita (a vítima não perde seu próprio talento)."
    }),
    trv({
      id: "trv_olhos_cumes",
      name: "Olhos dos Cumes",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements"],
      attunement: true,
      valuePo: 350,
      weightKg: 0.1,
      unidentifiedName: "Óculos de Cristal Claro Gravados com Picos Nevados",
      surfaceDesc: "Lentes leves de batedor que trazem brisa fria ao rosto quando ativadas próximas a colinas ou montanhas.",
      effect: "3 cargas (recupera todas ao amanhecer): Ação, gastando 1 carga (dura até 10 minutos, Concentração), você projeta sua visão para o topo de qualquer montanha, colina ou pico natural num raio de até 15 km, enxergando toda a região abaixo em 360° com clareza aguçada (Vantagem em Percepção visual para avistar acampamentos, tropas e estradas; não funciona em planícies sem elevações)."
    }),

    /* ===================== ORBES ARREMESSÁVEIS (O) ===================== */
    trv({
      id: "trv_orbe_abertura",
      name: "Orbe de Abertura",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements", "arcana"],
      valuePo: 150,
      weightKg: 0.25,
      isConsumable: true,
      unidentifiedName: "Esfera de Vidro Transparente com Chave Dourada no Interior",
      surfaceDesc: "Pequena orbe presa por tiras finas abrigando uma minúscula chave dourada flutuante.",
      effect: "Ação (consumível; arremesso até 9 m): arremessada contra qualquer porta, portão, baú ou grade trancada, a esfera estilhaça-se liberando um pulso de abertura que destranca fechaduras, abre cadeados e solta ferrolhos instantaneamente (como Arrombar). Contra portas seladas magicamente, realiza um teste de +5 como Dissipar Magia para romper o selo."
    }),
    trv({
      id: "trv_orbe_antimagia",
      name: "Orbe de Anti-Magia (Bronze / Prata / Ouro)",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "armaments"],
      valuePo: 12000,
      weightKg: 0.4,
      isConsumable: true,
      unidentifiedName: "Esfera Metálica Oca Gravada com Anéis Supressores",
      surfaceDesc: "Disponível em Bronze, Prata ou Ouro; seu simples peso parece abafar o brilho de runas próximas.",
      effect: "Ação (consumível; arremesso até 12 m): ao estilhaçar-se no solo, cria uma zona de Campo Antimagia de 9 metros de raio (4,5 m Bronze / 9 m Prata / 18 m Ouro) que dura 1 hora inteira — suprimindo todas as magias, rituais e propriedades de itens mágicos não-artefatos na área. AVISO CELESTIAL: Anjos e Celestiais na região sentem a detonação e são atraídos para investigar."
    }),
    trv({
      id: "trv_orbe_destruicao",
      name: "Orbe de Destruição",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "armaments"],
      valuePo: 200,
      weightKg: 0.4,
      isConsumable: true,
      unidentifiedName: "Esfera Negra Pesada com Veios Vermelhos",
      surfaceDesc: "Orbe compacta quente ao toque que vibra rapidamente assim que ativada para o arremesso.",
      effect: "Ação (consumível; arremesso até 15 m): explode no impacto em uma esfera de 6 metros de raio causando 5d6 de dano de Energia + Trovejante a todas as criaturas na área (exceto o arremessador, que é imune; TR DES CD 14 metade) e despedaçando objetos frágeis, vidros e trancas simples."
    }),
    trv({
      id: "trv_orbe_fumaca",
      name: "Orbe de Fumaça Sufocante",
      rarity: "Incomum",
      itemType: "Item Maravilhoso",
      themes: ["implements", "armaments"],
      valuePo: 150,
      weightKg: 0.3,
      isConsumable: true,
      unidentifiedName: "Esfera de Vidro Fumê com Vapor Agitado Dentro",
      surfaceDesc: "Bola leve cheia de fumaça cinzenta densa sob pressão.",
      effect: "Ação (consumível; arremesso até 15 m): ao quebrar-se, libera uma nuvem densa de 6 metros de raio (Escuridão Pesada, bloqueando completamente a visão) que dura 1 minuto (ou 1 rodada sob vento forte). Toda criatura viva que entre ou comece o turno na fumaça faz TR de Constituição CD 14 ou fica Incapacitada tossindo violentamente até o início do próximo turno."
    }),
    trv({
      id: "trv_orbe_morpheus",
      name: "Orbe de Morpheus",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      valuePo: 1000,
      weightKg: 0.3,
      isConsumable: true,
      unidentifiedName: "Esfera Leitosa Cheia de Bruma Azul-Lavanda",
      surfaceDesc: "Orbe frágil que emite um suave som de acalanto quando sacudida junto ao ouvido.",
      effect: "Ação (consumível; arremesso até 12 m): estoura sem causar dano, envolvendo um raio de 4,5 metros em névoa soporífera. Todas as criaturas vivas na área devem passar em um TR de Constituição CD 15 ou caem Inconscientes em sono mágico profundo por 1d6 horas (acordando se sofrerem dano ou se outra criatura gastar uma Ação para sacudi-las)."
    }),
    trv({
      id: "trv_orbe_paralisacao",
      name: "Orbe de Paralisação",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "armaments"],
      valuePo: 1400,
      weightKg: 0.35,
      isConsumable: true,
      unidentifiedName: "Esfera de Cristal Esverdeado com Núcleo Estático",
      surfaceDesc: "Orbe de 5 a 9 cm cujo diâmetro determina o alcance da descarga paralisante ao ser rompida.",
      effect: "Ação (consumível; arremesso até 12 m): estilhaça-se liberando um pulso paralisante em um raio de 6 metros (3 m a 12 m conforme o tamanho da orbe). Todas as criaturas vivas na área devem passar em um TR de Destreza ou Constituição CD 15 ou ficam Paralisadas por 1 minuto (repetindo o TR no final de cada um de seus turnos para se libertar)."
    })
  ];

  const reg = global.LIVRO_ALMA_REGISTRO_ITENS_MAGICOS || global.LIVRO_ALMA_ITENS_MAGICOS;
  if (reg && typeof reg.registerMagicItems === "function") {
    reg.registerMagicItems(TREVAS_LOTE_11, {
      packId: "trevas_lote_11",
      label: "Trevas/Arkanum — Lote 11 (Medalhões a Orbes • 31 itens)",
      source: "Trevas/Arkanum",
      priority: 3
    });
  }

  global.LIVRO_ALMA_TREVAS_LOTE_11 = TREVAS_LOTE_11;
})(window);
