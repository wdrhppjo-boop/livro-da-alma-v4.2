/* ============================================================================
   LIVRO DA ALMA v7.0 — LOTE 8, ENTREGA 8.13: ITENS MÁGICOS TREVAS / ARKANUM
   Lote 13 (Poção de Criação de Homúnculo até Rede Flamejante — 41 Itens)
   Arquivo: data/itens-magicos/trevas-lote-13.js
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
      packId: "trevas_lote_13",
      priceFixed: true,
      attunement: false,
      cursed: false,
      isConsumable: false,
      weightKg: 0.3
    }, cfg);
  }

  const TREVAS_LOTE_13 = [
    /* ===================== POÇÕES ÚNICAS (P — PARTE 2) ===================== */
    trv({
      id: "trv_pocao_criacao_homunculo",
      name: "Poção de Criação de Homúnculo (Magos Aquos)",
      rarity: "Muito Raro",
      itemType: "Poção",
      themes: ["arcana"],
      cursed: true,
      valuePo: 10000,
      weightKg: 0.3,
      isConsumable: true,
      unidentifiedName: "Frasco de Líquido Negro Viscoso e Amargo",
      surfaceDesc: "Preparo sinistro dos Magos Aquos gravado com uma fase lunar específica na rolha.",
      effect: "Ritual noturno (consumível; exige jejum de 24h e ingestão na primeira noite da fase lunar marcada no frasco, caso contrário falha). Você sofre dores intensas durante a noite (1 nível de Exaustão) e ao amanhecer dá origem a um Homúnculo demoníaco Miúdo absolutamente leal (CA 13, 14 PV, garras +5 para 1d6+2, regenera 1 PV/hora) com 1 traço lunar: Lua Nova (+8 Furtividade no escuro), Lua Crescente (Voo 9 m à noite), Lua Cheia (FOR 18, mas teimoso) ou Lua Minguante (telepatia com o criador em 90 m)."
    }),
    trv({
      id: "trv_pocao_digestao",
      name: "Poção de Digestão",
      rarity: "Comum",
      itemType: "Poção",
      themes: ["implements"],
      valuePo: 45,
      weightKg: 0.25,
      isConsumable: true,
      unidentifiedName: "Frasco de Líquido Castanho-Alaranjado Espesso",
      surfaceDesc: "Poção densa com cheiro leve de gengibre e vinagre que aquece o estômago de imediato.",
      effect: "Ação Bônus (consumível; dura 24 horas): permite ingerir e digerir com segurança qualquer matéria não-mágica sólida ou líquida (casca de árvore, barro, couro, papel, água salobra ou até pequenas peças de metal), extraindo nutrição completa como uma refeição normal e garantindo Imunidade a venenos ingeridos comuns. Variante Incomum (Grandes Digestões, 120 po): permite engolir grandes quantidades sem empanturrar."
    }),
    trv({
      id: "trv_pocao_equilibrio",
      name: "Poção de Equilíbrio de Ivanovich",
      rarity: "Incomum",
      itemType: "Poção",
      themes: ["implements"],
      valuePo: 180,
      weightKg: 0.25,
      isConsumable: true,
      unidentifiedName: "Frasco de Líquido Vermelho-Vivo Translúcido",
      surfaceDesc: "Criada pelo alquimista russo Ivanovich para trapezistas; varia do magenta ao vermelho-sangue conforme a potência.",
      effect: "Ação Bônus (consumível; dura 1 hora): concede equilíbrio acrobático impecável — você ignora superfícies escorregadias ou estreitas (cordas bambas, gelo, óleo), ganha Vantagem (+5) em Destreza (Acrobacia), Vantagem em TR de Destreza contra cair Caído e eleva sua Destreza para 20 (+5) para testes de equilíbrio e saltos."
    }),
    trv({
      id: "trv_pocao_escuta",
      name: "Poção de Escuta (e Sentidos Aguçados)",
      rarity: "Comum",
      itemType: "Poção",
      themes: ["implements"],
      valuePo: 50,
      weightKg: 0.25,
      isConsumable: true,
      unidentifiedName: "Frasco de Líquido Amarelado de Gosto Amargo",
      surfaceDesc: "Fluido turvo de odor acre que causa um leve zumbido inicial nos ouvidos antes de aguçar todos os sons.",
      effect: "Ação Bônus (consumível; dura 2 horas): amplia sua audição ao nível de um lobo — você ganha Vantagem e +4 em testes de Sabedoria (Percepção) baseados em audição, ouve sussurros através de portas comuns e dobra a distância de escuta (na variante Incomum Sentidos Aguçados, 150 po, o bônus aplica-se também a olfato e percepção geral, anulando penalidades contra inimigos ocultos a até 9 m)."
    }),
    trv({
      id: "trv_pocao_forma_espectral",
      name: "Poção de Forma Espectral",
      rarity: "Muito Raro",
      itemType: "Poção",
      themes: ["arcana"],
      valuePo: 10000,
      weightKg: 0.25,
      isConsumable: true,
      unidentifiedName: "Frasco Negro de Fluido Acinzentado Frio",
      surfaceDesc: "Líquido sinistro cujo reflexo parece atravessar as paredes do vidro como fumaça gelada.",
      effect: "Ação Bônus (consumível; dura 1 minuto): você assume uma forma translúcida etérea (Voo 12 m, pairando). Enquanto durar, atravessa paredes e objetos sólidos como terreno difícil (sofre 1d10 Energia se encerrar o turno dentro de um objeto), torna-se Imune a dano físico de armas não-mágicas e pode tocar, mover objetos espirituais e golpear criaturas etéreas — porém permanece visível e completamente incapaz de falar ou conjurar componentes Verbais."
    }),
    trv({
      id: "trv_pocao_gregoire",
      name: "Poção de Gregoire (Vigília Arcana)",
      rarity: "Raro",
      itemType: "Poção",
      themes: ["arcana"],
      valuePo: 1400,
      weightKg: 0.25,
      isConsumable: true,
      unidentifiedName: "Frasco de Líquido Azul-Elétrico com Espuma Fina",
      surfaceDesc: "Desenvolvida pelo mago Evander Gregoire para estudar sem pausas — até enlouquecer jovem pelo excesso.",
      effect: "Ação Bônus (consumível): elimina imediatamente o sono e o cansaço permitindo permanecer 36 horas acordado sem sofrer Exaustão por vigília. Para conjuradores, restaura instantaneamente Espaços de Magia gastos cuja soma de círculos seja até 4 (nenhum acima do 3º) e permite preparar novas magias em 10 minutos. RISCO: beber mais de 1 dose na mesma semana exige TR SAB CD 16 ou sofre 1 nível de Exaustão severa e alucinações por 24 horas."
    }),
    trv({
      id: "trv_pocao_invisibilidade_continua",
      name: "Poção de Invisibilidade Contínua",
      rarity: "Lendário",
      itemType: "Poção",
      themes: ["arcana", "implements"],
      valuePo: 50000,
      weightKg: 0.25,
      isConsumable: true,
      unidentifiedName: "Ampola Cintilante Quase Translúcida de Rolha Prateada",
      surfaceDesc: "Versão raríssima da Poção de Invisibilidade cujo líquido parece dobrar a luz ao redor da garrafa.",
      effect: "Ação Bônus (consumível; dura 1 minuto sem exigir Concentração): você e todo equipamento que veste ou carrega tornam-se sob a condição Invisível (como Invisibilidade Maior) — PERMANECENDO INVISÍVEL mesmo enquanto realiza ataques, usa habilidades ou conjura magias e rituais!"
    }),
    trv({
      id: "trv_pocao_ishtar",
      name: "Poção de Ishtar (Elixir das Rosas)",
      rarity: "Raro",
      itemType: "Poção",
      themes: ["relics", "arcana"],
      valuePo: 1800,
      weightKg: 0.25,
      isConsumable: true,
      unidentifiedName: "Frasco de Cristal com Elixir de Rosas Vermelhas",
      surfaceDesc: "Receita milenar dos sacerdotes de Ísis e Osíris, perfumada como pétalas frescas ao amanhecer.",
      effect: "Ação (consumível): congela completamente o envelhecimento biológico do consumidor pelos próximos 6 meses (concedendo também Imunidade a efeitos de envelhecimento mágico durante esse período). O uso semestral contínuo permite a um mortal prolongar sua juventude indefinidamente."
    }),
    trv({
      id: "trv_pocao_janus",
      name: "Poção de Janus (e Verdadeira Poção de Janus)",
      rarity: "Raro",
      itemType: "Poção",
      themes: ["relics", "implements"],
      valuePo: 1200,
      weightKg: 0.25,
      isConsumable: true,
      unidentifiedName: "Frasco Dourado Gravado com Duas Faces Opostas",
      surfaceDesc: "Consagrada ao deus romano da vigília; seu líquido dourado reflete o que está atrás de quem o segura.",
      effect: "Ação Bônus (consumível; dura 10 minutos): desperta um sexto sentido aguçado — você percebe a aproximação de perigos e inimigos (mesmo Invisíveis) em 9 m, não pode ser Surpreendido e recebe +3 em todos os Testes de Resistência. Variante Muito Rara (Verdadeira Poção de Janus, 8.000 po): manifesta um segundo rosto funcional na nuca (dando +2 nas jogadas de ataque, visão 360° e permitindo 1 pergunta sobre falhas de segurança de uma fortaleza ao próprio Janus!)."
    }),
    trv({
      id: "trv_pocao_leveza",
      name: "Poção de Leveza",
      rarity: "Comum",
      itemType: "Poção",
      themes: ["implements"],
      valuePo: 40,
      weightKg: 0.2,
      isConsumable: true,
      unidentifiedName: "Frasco Espumoso Surpreendentemente Leve",
      surfaceDesc: "Subproduto curioso de experimentos de levitação; o líquido parece quase não pesar dentro do vidro.",
      effect: "Ação Bônus (consumível; dura 24 horas): reduz pela metade o peso corporal do consumidor (e de suas vestes). Permite caminhar sobre gelo fino, neve fofa, galhos frágeis ou pisos com placas de pressão leves sem dispará-las, concede Vantagem em testes de Atletismo para escalar ou saltar e reduz dano de queda pela metade."
    }),
    trv({
      id: "trv_pocao_licantropia",
      name: "Poção de Licantropia (Lobo / Rakshasa)",
      rarity: "Muito Raro",
      itemType: "Poção",
      themes: ["arcana", "armaments"],
      cursed: true,
      valuePo: 12000,
      weightKg: 0.3,
      isConsumable: true,
      unidentifiedName: "Frasco Escuro em Forma de Cabeça de Fera Uivante",
      surfaceDesc: "Líquido negro-avermelhado que desperta apenas sob o brilho da lua visível no céu.",
      effect: "Ação (consumível; ativa-se apenas sob luz lunar direta e dura até o amanhecer): rasga vestes comuns transformando o consumidor em um Lobisomem híbrido (+4 FOR, CON e DES até 24; Resistência a dano físico não-prateado e não-mágico; regenera 5 PV/turno se ≥1 PV; garras 1d10+FOR; incapaz de cruzar barreiras de rosas vermelhas frescas). Variante Indiana (Poção do Homem-Tigre): assume forma de Rakshasa-Tigre sem vulnerabilidade a prata, mas sob forte impulso predatório (TR SAB CD 16 ou age sob controle do Mestre)."
    }),
    trv({
      id: "trv_pocao_lich",
      name: "Poção de Lich (Elixir da Não-Morte)",
      rarity: "Artefato",
      itemType: "Poção",
      themes: ["arcana"],
      cursed: true,
      valuePo: 0,
      weightKg: 0.4,
      isConsumable: true,
      unidentifiedName: "Frasco Negro Espesso Lacrado com Selos Necromânticos",
      surfaceDesc: "Considerada a Pedra Filosofal da Irmandade de Tenebras e da Ordem de Luvithy; leva anos para ser destilada.",
      effect: "ARTEFATO CONSUMÍVEL IRREVERSÍVEL (exige ritual complexo de um conjurador de nível 15+ e um filactério preparado). Ao beber (TR CON CD 18; em falha, morre instantaneamente), o conjurador abandona a mortalidade e ascende como um Lich: seu tipo muda para Morto-Vivo, torna-se imune a velhice, veneno, exaustão e fadiga, preserva todo seu intelecto e poder arcano intactos enquanto sua carne seca gradualmente e acumula novos poderes sombrios ao longo das décadas."
    }),
    trv({
      id: "trv_pocao_meditacao",
      name: "Poção de Meditação (Restauradora Arcana)",
      rarity: "Raro",
      itemType: "Poção",
      themes: ["arcana"],
      valuePo: 1500,
      weightKg: 0.25,
      isConsumable: true,
      unidentifiedName: "Frasco de Líquido Violeta-Celeste Muito Sereno",
      surfaceDesc: "Fluido claro que exala aroma suave de incenso e sândalo, trazendo clareza mental instantânea.",
      effect: "Ação Bônus (consumível; apenas para conjuradores): restaura instantaneamente a energia mística do usuário, recuperando Espaços de Magia gastos cuja soma de círculos seja até 1d4 + 1 (nenhum espaço acima do 4º círculo; ou 1 espaço de Pacto de Bruxo). Energia excedente além do máximo diário se dissipa."
    }),
    trv({
      id: "trv_pocao_metamorfose",
      name: "Poção de Metamorfose Humana",
      rarity: "Raro",
      itemType: "Poção",
      themes: ["implements", "arcana"],
      valuePo: 1000,
      weightKg: 0.25,
      isConsumable: true,
      unidentifiedName: "Frasco Ondulado com Líquido Prateado Mutável",
      surfaceDesc: "Líquido espelhado cuja tonalidade muda sutilmente imitando a cor da pele de quem o segura.",
      effect: "Ação Bônus (consumível; dura 4 horas): altera fisicamente seu corpo e voz para copiar com perfeição a aparência de qualquer outro Humanoide que você já tenha visto e lembre com clareza (cor, sexo, peso, altura, rosto e timbre vocal idênticos; não copia cicatrizes ou tatuagens ocultas que você desconheça nem trejeitos comportamentais). Conhecidos íntimos do alvo exigem Investigação/Percepção CD 18 para desconfiar do embuste."
    }),
    trv({
      id: "trv_pocao_multiplas_formas",
      name: "Poção de Múltiplas Formas (Dupla / Tríplice)",
      rarity: "Muito Raro",
      itemType: "Poção",
      themes: ["arcana"],
      valuePo: 14000,
      weightKg: 0.25,
      isConsumable: true,
      unidentifiedName: "Frasco Duplo Enfaixado com Líquido Bicolor",
      surfaceDesc: "Garrafa estranha contendo duas camadas luminosas que se separam e se fundem ao serem sacudidas.",
      effect: "Ação (consumível; dura 1 minuto): divide você em 2 corpos idênticos agindo independentemente (mesmos atributos, perícias e equipamento mundano; itens mágicos ficam com o original; Espaços de Magia e PV atuais são divididos igualmente entre ambos). REUNIFICAÇÃO: ao fim do minuto, ambos devem estar a até 4,5 m entre si para fundirem-se sem danos; se estiverem mais distantes (ou se a cópia for destruída), a cópia dissolve-se e o original sofre metade de seus PV Máximos em dano Psíquico (sem TR) e perde Concentração. Variante Lendária (Poção Tríplice): cria 3 corpos."
    }),
    trv({
      id: "trv_pocao_regeneracao_membros",
      name: "Poção de Regeneração de Membros",
      rarity: "Muito Raro",
      itemType: "Poção",
      themes: ["relics", "implements"],
      valuePo: 10000,
      weightKg: 0.25,
      isConsumable: true,
      unidentifiedName: "Frasco Cônico de Líquido Rubro-Esmeralda Denso",
      surfaceDesc: "Poção cirúrgica raríssima que aquece intensamente perto de cicatrizes antigas e amputações.",
      effect: "Ação (consumível): regenera completamente 1 membro, olho, orelha ou órgão decepado (encerrando permanentemente a condição Membro Inutilizado, Manco ou mutilação definitiva em 1 minuto — ou reconstrói múltiplos membros perdidos na variante rara de corpo inteiro). Não recupera Pontos de Vida perdidos em combate nem reverte desintegração por Fogo ou Ácido."
    }),
    trv({
      id: "trv_pocao_virgindade",
      name: "Poção de Virgindade",
      rarity: "Incomum",
      itemType: "Poção",
      themes: ["arcana", "implements"],
      valuePo: 200,
      weightKg: 0.2,
      isConsumable: true,
      unidentifiedName: "Frasco de Líquido Rosado Levemente Amargo",
      surfaceDesc: "Poção delicada conhecida nos romances medievais por contornar as provações do mago Brandolise.",
      effect: "Ação (consumível; sem efeito em homens): restaura integralmente a condição física e mística de pureza/donzela da consumidora (sem apagar suas memórias), permitindo-lhe passar por provações arcanas, rituais de templos antigos ou aproximar-se e montar um Unicórnio sem restrições."
    }),
    trv({
      id: "trv_pocao_camaleao",
      name: "Poção do Camaleão",
      rarity: "Incomum",
      itemType: "Poção",
      themes: ["implements", "arcana"],
      valuePo: 180,
      weightKg: 0.25,
      isConsumable: true,
      unidentifiedName: "Frasco Alto com Líquido Multicromático Furta-Cor",
      surfaceDesc: "Altera de cor e brilho conforme o ângulo da luz, misturando tons vivos em espiral.",
      effect: "Ação Bônus (consumível; dura 10 minutos): sua pele, vestes e equipamento adaptam-se automaticamente às cores e texturas do ambiente ao redor, concedendo Vantagem e +5 em Destreza (Furtividade) e permitindo Esconder-se mesmo sob cobertura leve. Variante Excêntrica (250 po): concede também visão independente de 360° (não pode ser flanqueado) e uma língua pegajosa retrátil de 4,5 m capaz de apanhar objetos leves à distância!"
    }),
    trv({
      id: "trv_pocao_fungos",
      name: "Poção dos Fungos",
      rarity: "Muito Raro",
      itemType: "Poção",
      themes: ["arcana"],
      cursed: true,
      valuePo: 12000,
      weightKg: 0.3,
      isConsumable: true,
      unidentifiedName: "Frasco Bojudo Cheio de Líquido Verde-Musgo com Esporos",
      surfaceDesc: "Preparo macabro e temido que pulsa com filamentos esverdeados crescendo no interior da garrafa.",
      effect: "Ação (consumível; dura 10 minutos): o consumidor cai em transe enquanto uma massa colossal de fungos e bolores brota de seu corpo expandindo-se 1,5 m por rodada (até 18 m de raio — Terreno Difícil). A partir da 2ª rodada, o usuário controla a colônia mentalmente: conjura tentáculos fúngicos (alcance 9 m, +7 ataque, 2d6+3 Concussão + Agarrado) e gera 1d4 Criaturas-Fungo por rodada (CA 12, 10 PV, +4 para 1d4+1 Cortante) por até 5 rodadas. PERIGO: as criaturas-fungo atacam qualquer ser vivo próximo — inclusive aliados se não houver inimigos! Ao fim, tudo retrai deixando o usuário com 1 nível de Exaustão."
    }),
    trv({
      id: "trv_pocao_elastica",
      name: "Poção Elástica",
      rarity: "Raro",
      itemType: "Poção",
      themes: ["implements", "armaments"],
      valuePo: 1400,
      weightKg: 0.25,
      isConsumable: true,
      unidentifiedName: "Frasco Redondo com Líquido Borrachoso Turvo",
      surfaceDesc: "Fluido elástico bizarro que estica em fios grossos ao ser inclinado dentro do vidro.",
      effect: "Ação Bônus (consumível; dura 10 minutos): seu corpo torna-se maleável como borracha — você ganha IMUNIDADE a dano de Concussão não-mágico e dano de quedas, Resistência a dano Cortante e Perfurante não-mágico, pode passar por frestas de 5 cm e esticar braços, pernas ou torso em até 9 metros (ampliando seu alcance corpo a corpo para 9 m e permitindo agir como ponte, corda ou laço humano sem alterar sua Força)."
    }),
    trv({
      id: "trv_pocao_ganesha",
      name: "Poção Ganesha (Avatar da AGNI)",
      rarity: "Artefato",
      itemType: "Poção",
      themes: ["relics"],
      cursed: true,
      valuePo: 0,
      weightKg: 0.3,
      isConsumable: true,
      unidentifiedName: "Frasco Cerimonial Sorridente com Base Dourada Ornamentada",
      surfaceDesc: "Relíquia sagrada da seita indiana AGNI reservada exclusivamente aos seus maiores sacerdotes em crises extremas.",
      effect: "ARTEFATO CONSUMÍVEL. Qualquer pessoa NÃO autorizada pelos votos da AGNI que a beba morre instantaneamente (TR CON CD 22 ou 20d10 Psíquico). Para um sacerdote devoto autorizado (Ação, dura 1 minuto): assume a forma de Avatar de Ganesha (cabeça de elefante, corpo esguio e divino; FOR 26, CON 26, INT/SAB 26, +60 PV Temp., +4 CA, Resistência a todos os danos) e dispara ondas mentais (Ação, Cone de 12 m) causando 10d6 de dano Psíquico (TR INT CD 20 metade)."
    }),
    trv({
      id: "trv_pocao_veidt",
      name: "Poção Veidt (Clarividência de Ramsés II)",
      rarity: "Muito Raro",
      itemType: "Poção",
      themes: ["arcana", "relics"],
      valuePo: 15000,
      weightKg: 0.25,
      isConsumable: true,
      unidentifiedName: "Frasco Egípcio de Gargalo Largo com Líquido Estrelado",
      surfaceDesc: "Criada pelos magos reais de Ramsés II para desvendar dilemas impossíveis através de transe cósmico.",
      effect: "Ritual (consumível): mentalize claramente um problema, enigma, localização oculta ou dilema complexo ANTES de beber. Você entra imediatamente em transe profundo (Inconsciente) por 3d6 horas. Ao despertar, sua mente contém o plano passo a passo verdadeiro e preciso para solucionar o problema formulado (como uma combinação ampliada de Comunhão e Lendas e Histórias guiada pelo Mestre)."
    }),

    /* ===================== POÇOS, POLIMENTOS DE PASQUALI, POMO, PUNHAIS & PYXIS ===================== */
    trv({
      id: "trv_poco_bathory",
      name: "Poço de Bathory (Santuário Profano)",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      cursed: true,
      valuePo: 0,
      weightKg: 800,
      unidentifiedName: "Poço de Pedra Negra Esculpido sob Catacumbas Antigas",
      surfaceDesc: "Construído sob orientação de Anna Darvulia no Castelo Bathory segundo geometrias sombrias dos deuses negros.",
      effect: "ARTEFATO FIXO DE COVIL (imóvel). Quando abastecido por rituais profanos de sangue em noites de Lua Crescente, permite que Vampiros ou necromantes banhem-se nele ou destilem elixires hediondos: o banhista restaura toda sua aparência jovem, recupera 100% dos PV e recebe +2 na CD de habilidades vampíricas e +2 em Carisma por 7 dias. Item estritamente maligno, alvo prioritário da Ordem do Dragão e de caçadores."
    }),
    trv({
      id: "trv_poco_irem",
      name: "Poço de Irem (Poço dos Desejos)",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["relics", "arcana"],
      valuePo: 0,
      weightKg: 900,
      unidentifiedName: "Poço de Mármore Árabe com Águas Cristalinas Brilhantes",
      surfaceDesc: "Localizado no coração da mítica cidade de Irem dos Pilares; origem lendária de todos os poços dos desejos.",
      effect: "ARTEFATO FIXO DE CAMPANHA (habitado por Gênios benévolos). 1× na vida por criatura de coração honrado e intenção justa: ao arremessar uma moeda de ouro nas águas recitando um pedido sincero, os Gênios do poço atendem com uma bênção equivalente à magia Desejo (ou prosperidade duradoura para sua família/vila). Gananciosos ou malignos têm sua moeda rejeitada de volta com um jato d'água gelado."
    }),
    trv({
      id: "trv_polimento_perfeito_pasquali",
      name: "Polimento Perfeito de Pasquali",
      rarity: "Incomum",
      itemType: "Óleo",
      themes: ["implements", "arcana"],
      valuePo: 200,
      weightKg: 0.5,
      isConsumable: true,
      unidentifiedName: "Lata de Verniz Transparente Sem Cheiro",
      surfaceDesc: "Tinta invisível adorada por arquitetos de masmorras que mantém intacta a aparência áspera da pedra.",
      effect: "1 minuto de aplicação (consumível; cobre um quadrado de 3×3 metros de piso ou rampa): torna a superfície permanentemente tão escorregadia quanto gelo polido SEM alterar sua textura visual (Investigação CD 17 para suspeitar). Qualquer criatura que pise na área deve passar em um TR de Destreza CD 16 ou escorrega incontrolavelmente na direção do movimento, caindo Caída e sofrendo 1d4 Concussão (além de deslizar direto para fossos ou armadilhas adjacentes!)."
    }),
    trv({
      id: "trv_polimento_permutavel_pasquali",
      name: "Polimento Permutável de Pasquali",
      rarity: "Raro",
      itemType: "Óleo",
      themes: ["arcana", "implements"],
      valuePo: 1500,
      weightKg: 0.6,
      isConsumable: true,
      unidentifiedName: "Pote de Tinta Iridescente Acompanhado de Pincel Fino",
      surfaceDesc: "Aplicado com seu pincel exclusivo, permite alterar a aparência de portas e paredes com uma única palavra.",
      effect: "10 minutos de aplicação (consumível; cobre até 9 m² de parede, porta ou objeto). Uma vez seca, o aplicador pode usar uma Ação Bônus (à vontade, a até 18 m) para mudar instantaneamente a cor e textura visual da superfície pintada (madeira, pedra, mármore, tijolo ou até TRANSPARENTE como vidro para enxergar através de paredes de pedra ou portas de ferro!)."
    }),
    trv({
      id: "trv_polimento_petro_pasquali",
      name: "Polimento Petro de Pasquali",
      rarity: "Raro",
      itemType: "Óleo",
      themes: ["implements", "arcana"],
      valuePo: 1200,
      weightKg: 2,
      isConsumable: true,
      unidentifiedName: "Balde Especial com Caldo Cinzento Espesso e Pincel Largo",
      surfaceDesc: "Tinta mineral pesada usada em cercos para converter barricadas de madeira em granito sólido.",
      effect: "1 minuto de aplicação (consumível; cobre até 6 m² de superfície inanimada — não funciona em seres vivos). Após 1 minuto de cura, o revestimento endurece permanentemente transformando a estrutura pintada em pedra maciça da dureza do granito (CA 17, 120 PV por seção, resistente a fogo e aríetes). A transformação é real e permanente — não pode ser revertida por Dissipar Magia."
    }),
    trv({
      id: "trv_pomo_discordia",
      name: "Pomo da Discórdia (Maçã de Éride)",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "relics"],
      cursed: true,
      valuePo: 0,
      weightKg: 0.4,
      unidentifiedName: "Maçã de Ouro Maciço com a Inscrição 'À Mais Formosa'",
      surfaceDesc: "Forjada pela deusa Éride para vingar-se no banquete de Tétis; estopim lendário da Guerra de Tróia.",
      effect: "ARTEFATO MITOLÓGICO. Ação: arremessado ou deixado no meio de qualquer salão, assembleia, corte ou acampamento inimigo (raio de 30 metros), desperta inveja, orgulho e rivalidade irreconciliáveis. Todas as criaturas inteligentes na área (exceto o arremessador) devem passar em um TR de Sabedoria CD 20 ou tornam-se hostis entre si, discutindo violentamente pela posse da maçã e quebrando alianças por até 24 horas (em escalas políticas, pode deflagrar guerras civis ou entre reinos!)."
    }),
    trv({
      id: "trv_punhal_adassis",
      name: "Punhal de Adassis",
      rarity: "Muito Raro",
      itemType: "Arma",
      themes: ["armaments", "implements"],
      attunement: true,
      valuePo: 24000,
      weightKg: 0.5,
      magicBonus: 2,
      unidentifiedName: "Punhal Ornamentado com Joias na Junção do Cabo e da Lâmina",
      surfaceDesc: "Pertenceu ao lendário ladrão grego que roubou a estátua de Afrodite em Delfos e os planos das asas de Dédalo.",
      effect: "Adaga/Punhal mágico +2 (Acuidade, Leve). GOLPE PELAS COSTAS: sempre que você acertar um alvo com Vantagem (ataque furtivo, alvo Surpreendido ou pelas costas), o dano base da arma é dobrado (causando +2d6 de dano Perfurante adicional, cumulativo com Ataque Furtivo de Ladino!). Concede ainda +2 em testes de Furtividade."
    }),
    trv({
      id: "trv_punhal_brutus",
      name: "Punhal de Brutus",
      rarity: "Artefato",
      itemType: "Arma",
      themes: ["armaments", "arcana"],
      attunement: true,
      cursed: true,
      valuePo: 0,
      weightKg: 0.5,
      magicBonus: 3,
      unidentifiedName: "Punhal Romano Simples de Lâmina Escura Manchada",
      surfaceDesc: "Carrega a maldição da traição de Júlio César; parece incrivelmente leve quando ocultado sob uma toga.",
      effect: "ARTEFATO AMALDIÇOADO. Adaga mágica +3. GOLPE TRAIÇOEIRO: quando usado contra um alvo que confia em você, está desarmado, desprevenido ou atacado pelas costas com Vantagem, o punhal ignora TODA armadura física ou mágica (acerto com +5 adicional e ignora Resistências/Imunidades) e causa +4d6 de dano Perfurante extra (total 3× o dano base da lâmina +3)! MALDIÇÃO: atrai desconfiança e risco constante de traição por parte dos próprios aliados do portador."
    }),
    trv({
      id: "trv_punhal_opala",
      name: "Punhal de Opala (Absorvedor de Veneno)",
      rarity: "Raro",
      itemType: "Arma",
      themes: ["armaments", "implements"],
      attunement: true,
      valuePo: 3400,
      weightKg: 0.5,
      magicBonus: 1,
      unidentifiedName: "Punhal com Pomo de Opala Leitosa Translúcida",
      surfaceDesc: "A gema no pomo torna-se esverdeada e pulsante sempre que toxinas entram em contato com seu dono.",
      effect: "Adaga mágica +1. RESERVATÓRIO ANTITÓXICO: enquanto o punhal estiver vazio e com você, na próxima vez em que você for exposto a QUALQUER veneno (ingerido, injetado, de contato ou inalado), a opala suga integralmente a dose — deixando você totalmente ileso e armazenando aquele veneno na lâmina! No próximo acerto corpo a corpo contra uma criatura viva, o punhal injeta o veneno armazenado no alvo (com a CD e dano originais), esvaziando a gema para nova absorção."
    }),
    trv({
      id: "trv_punhal_ladrao",
      name: "Punhal do Ladrão (Avaliador)",
      rarity: "Incomum",
      itemType: "Arma",
      themes: ["implements", "armaments"],
      valuePo: 400,
      weightKg: 0.4,
      magicBonus: 1,
      unidentifiedName: "Punhal Discreto de Prata Fosca com Ponta Sensível",
      surfaceDesc: "Pequena lâmina de precisão cuja ponta aquece discretamente perto de ouro legítimo e gemas raras.",
      effect: "Adaga mágica +1. AVALIAÇÃO INSTANTÂNEA (1×/amanhecer, Ação): ao aproximar o punhal de um objeto ou pilha de tesouros, ele indica infalivelmente qual peça é a mais valiosa do conjunto e revela imediatamente se uma joia, moeda ou obra de arte é autêntica ou uma falsificação (sem informar o valor exato em po)."
    }),
    trv({
      id: "trv_pyxis_hades",
      name: "Pyxis (Caixa das Hordas de Hades)",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      cursed: true,
      valuePo: 0,
      weightKg: 4,
      unidentifiedName: "Cofre de Ouro e Joias Inarrancáveis Gravado com Portões",
      surfaceDesc: "Presente sinistro de casamento dado por Hades a Ifimedia; vibra com arranhões frenéticos vindo do interior.",
      effect: "ARTEFATO DE CALAMIDADE. Só pode ser aberta por alguém que deseje voluntariamente abri-la (Ação). Ao erguer a tampa, 999 Demônios das Hordas (5 por rodada, fichas de Quasits/Imps/Dretches/Demônios menores) jorram do Inferno atacando tudo que se move em 45 m — perseguindo prioritariamente quem abriu a caixa até a morte. Fechar a tampa à força exige Força (Atletismo) CD 25. Se alguém sobreviver até todos os demônios saírem (ou ao ser levado a Hades), recebe 1 DESEJO sombrio do próprio Hades."
    }),

    /* ===================== LETRA Q — QUADROS, PREGO, QUARTZO, QUEIJO & QUODBAS ===================== */
    trv({
      id: "trv_quadros_magicos",
      name: "Quadro Mágico (Semiplano Pintado)",
      rarity: "Muito Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana", "implements"],
      valuePo: 30000,
      weightKg: 8,
      unidentifiedName: "Tela Emoldurada de Paisagem Surpreendentemente Profunda",
      surfaceDesc: "Contrabandeada do Bazar de Arcádia; folhas, nuvens ou águas pintadas na tela parecem mover-se sutilmente.",
      effect: "Ação (usando a palavra de ativação ou chave vinculada): abre a tela como portal de entrada para um semiplano de bolso de até 1 km de raio recriando exatamente o cenário pintado (bosque, chalé, lago ou salão — limitado nas bordas pela pintura do céu). Criaturas e objetos podem habitar, descansar ou ocultar tesouros lá dentro com segurança. PERIGO ABSOLUTO: se a tela externa for rasgada ou queimada, todo o semiplano colapsa destruindo tudo e matando quem estiver no interior!"
    }),
    trv({
      id: "trv_quarto_prego",
      name: "O Quarto Prego (Relíquia Cigana)",
      rarity: "Artefato",
      itemType: "Item Maravilhoso",
      themes: ["relics", "implements"],
      attunement: true,
      valuePo: 0,
      weightKg: 0.25,
      unidentifiedName: "Grande Prego Antigo de Ferro Forjado à Mão",
      surfaceDesc: "Relíquia sagrada da tradição cigana que permanece sempre limpa de ferrugem e morna sob a palma da mão.",
      effect: "ARTEFATO SAGRADO. Concede Vantagem absoluta em testes de Prestidigitação e Furtividade para furtar por necessidade justa (sem sofrer culpa divina ou penalidades de sorte). OLHAR DO SANGUE (Ação, 3×/amanhecer, dura 10 min): o portador pode projetar sua visão através dos olhos de qualquer pessoa viva de linhagem cigana (ou ligada a clãs nômades da campanha) que conheça no mesmo plano, enxergando exatamente o que ela vê."
    }),
    trv({
      id: "trv_quartzo_kuan_shin",
      name: "Quartzo de Kuan-Shin (Pedra da Punição)",
      rarity: "Raro",
      itemType: "Item Maravilhoso",
      themes: ["arcana"],
      cursed: true,
      valuePo: 1500,
      weightKg: 0.2,
      isConsumable: true,
      unidentifiedName: "Cristal de Quartzo Claro com Pequena Fenda Interna",
      surfaceDesc: "Criado pelo mandarim Kuan-Shin para subjugar servos; absorve instantaneamente qualquer gota de sangue fresco.",
      effect: "Preparo (consumível): banhe o quartzo no sangue fresco de 1 criatura viva (basta 1 PV de corte; falha se o alvo já estiver vinculado a outro quartzo). A partir desse instante, a qualquer distância no mesmo plano, o dono pode esmagar e triturar o cristal (Ação): a vítima sofre imediatamente 5d6 de dano de Concussão interna (sem direito a Teste de Resistência e ignorando armadura, aplicando Ferimento Interno), destruindo o quartzo."
    }),
    trv({
      id: "trv_queijo_magico_michael",
      name: "Queijo Mágico de Michael (Rosa-Cruz)",
      rarity: "Incomum",
      itemType: "Poção",
      themes: ["implements"],
      valuePo: 180,
      weightKg: 2,
      isConsumable: true,
      unidentifiedName: "Peça Inteira de Queijo Curado Dourado de Aroma Rico",
      surfaceDesc: "Preparado por um alquimista da Ordem da Rosa e da Cruz; jamais mofa ou endurece na mochila.",
      effect: "Peça de queijo de excelente sabor que rende exatamente 36 fatias (1 porção por fatia). Comer 1 fatia nutre e sustenta magicamente uma criatura Média por 24 horas completas (substituindo 1 ração de viagem completa, evitando fome e concedendo +1 em TR contra fadiga de marcha naquele dia)."
    }),
    trv({
      id: "trv_quodbas",
      name: "Quodbas (Tambor Xamânico do Norte)",
      rarity: "Muito Raro",
      itemType: "Foco",
      themes: ["relics", "arcana"],
      attunement: "Requer Sintonização por Xamã, Druida, Clérigo ou Bardo",
      valuePo: 26000,
      weightKg: 2,
      unidentifiedName: "Tambor Tribal de Pele Esticada com Símbolos Árticos",
      surfaceDesc: "Tambor cerimonial dos xamãs das terras geladas russas cujo toque grave ressoa simultaneamente no mundo dos espíritos.",
      effect: "Funciona como Foco Divino/Xamânico +1 com 6 cargas (recupera 1d6 ao anoitecer). Tocando ritmos específicos (Ação): (1 carga) Falar com os Mortos ou Detectar Espíritos; (2 cargas) Voo (10 min) ou Forma Etérea (1 min); (3 cargas) Vínculo Planar / aprisionar ou comandar um Espírito/Espectro (CD 16); (4 cargas) abrir passagem espiritual para Spiritum ou o Submundo para o xamã."
    }),

    /* ===================== LETRA R — REDES MÁGICAS ===================== */
    trv({
      id: "trv_rede_congelante",
      name: "Rede Congelante",
      rarity: "Raro",
      itemType: "Arma",
      themes: ["armaments", "implements"],
      valuePo: 2800,
      weightKg: 2,
      unidentifiedName: "Rede de Pesca Pesada com Pesos de Cristal Azul",
      surfaceDesc: "Desenvolvida para capturar monstros marinhos e trazê-los congelados à tona; fria ao toque.",
      effect: "Funciona como Rede mágica (alcance 4,5/9 m). 1×/amanhecer (ao atingir 1 criatura Grande ou menor — ou área de 1,5 m de raio): a rede cristaliza-se instantaneamente em um bloco sólido de gelo (CA 14, 50 PV, Vulnerável a Fogo) que flutua na água! A vítima fica Impedida dentro do gelo, sofre 2d6 de dano de Frio inicial (TR CON CD 15 metade) e só se liberta quebrando o bloco ou após 10 minutos, quando o gelo se desfaz devolvendo a rede."
    }),
    trv({
      id: "trv_rede_eletrificada",
      name: "Rede Eletrificada de Captura",
      rarity: "Raro",
      itemType: "Arma",
      themes: ["armaments", "arcana"],
      valuePo: 3400,
      weightKg: 8,
      unidentifiedName: "Rede Pesada de Malha Metálica com Fios de Cobre",
      surfaceDesc: "Exige Força 15+ para ser manuseada com eficiência; zune com carga elétrica ao ser estendida.",
      effect: "Rede metálica pesada (exige FOR 15+; alcance 4,5/9 m; 3 cargas/amanhecer). Ao prender 1 criatura Grande ou menor (ou até 2 Médias adjacentes) e acionar o comando, descarrega um relâmpago não-letal causando 6d6 de dano Elétrico (TR CON CD 15 metade). CAPTURA SEGURA: esta rede NUNCA mata — qualquer criatura reduzida a 0 PV pelo choque fica estável com 1 PV e Inconsciente por 1 hora, recuperando 3 PV/hora."
    }),
    trv({
      id: "trv_rede_flamejante",
      name: "Rede Flamejante",
      rarity: "Raro",
      itemType: "Arma",
      themes: ["armaments", "arcana"],
      attunement: true,
      valuePo: 3200,
      weightKg: 2,
      unidentifiedName: "Rede de Combate Escurecida com Nós de Bronze",
      surfaceDesc: "Parece uma rede de gladiador comum até envolver um oponente, quando suas cordas irrompem em fogo vivo.",
      effect: "Rede mágica +1 (alcance 4,5/9 m; cobre raio de 1,5 m; imune ao próprio fogo). Assim que prende uma criatura (Impedida; Atletismo CD 15 ou 15 PV de dano Cortante para escapar), as malhas incendeiam-se em fogo mágico sem se consumir: todas as criaturas presas sofrem 2d6 de dano de Fogo imediato e 1d6 + 2 de dano de Fogo (aplicando Queimando) no início de cada turno em que permanecerem presas."
    })
  ];

  const reg = global.LIVRO_ALMA_REGISTRO_ITENS_MAGICOS || global.LIVRO_ALMA_ITENS_MAGICOS;
  if (reg && typeof reg.registerMagicItems === "function") {
    reg.registerMagicItems(TREVAS_LOTE_13, {
      packId: "trevas_lote_13",
      label: "Trevas/Arkanum — Lote 13 (Poções II a Redes • 41 itens)",
      source: "Trevas/Arkanum",
      priority: 3
    });
  }

  global.LIVRO_ALMA_TREVAS_LOTE_13 = TREVAS_LOTE_13;
})(window);
