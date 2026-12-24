/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 2, ENTREGA 2.9: TALENTOS DO GUIA DA CAMPANHA (22)
   Arquivo: data/talentos/guia.js
   Dependência: data/talentos/registro-talentos.js (LIVRO_ALMA_TALENTOS)
   Conteúdo: 22 Talentos Gerais do Guia / Regras Adicionais (Nv. 4+, sem
             Cozinheiro de Invocação conforme decisão do Mestre).
   Correção v4.3:
     - ID de "Língua de Prata" (talento geral) ajustado para
       `lingua_de_prata_retorica` para não colidir com o talento de origem
       `lingua_de_prata` (Cortesão) em `origem.js`
     - Alias `mestre_de_armas_de_fogo` adicionado em `mestre_armas_fogo`
     - Recursos rastreáveis (`resourcePool`) e regras completas integradas
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_TALENTOS || typeof global.LIVRO_ALMA_TALENTOS.registerFeatPack !== "function") {
    console.error("LIVRO_ALMA_TALENTOS não encontrado. Carregue registro-talentos.js antes de guia.js.");
    return;
  }

  global.LIVRO_ALMA_TALENTOS.registerFeatPack("Talentos Gerais — Guia da Campanha (22)", [
    {
      id: "alma_de_desafiante", name: "Alma de Desafiante", enName: "Challenger's Soul", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 4+", prereq: { ruleId: "feat_alma_de_desafiante", minLevel: 4 },
      asiChoices: ["FOR", "CON", "CAR"], asiCap: 20, repeatable: false,
      summary: "+1 FOR/CON/CAR; Vantagem contra Amedrontado de inimigos maiores e Desafio Heroico (+BP dano/PV Temp).",
      benefits: [
        "+1 em FOR, CON ou CAR (teto 20).",
        "Você tem Vantagem em Testes de Resistência contra Amedrontado originados por criaturas maiores ou de ND superior ao seu nível.",
        "Desafio Heroico (Ação Bônus, BP×/Descanso Longo): desafia 1 inimigo mais forte visível a 18 m por 1 minuto, ganhando PV Temporários iguais a 2×BP e somando +BP no primeiro dano causado a ele por turno."
      ],
      mechanical: { resourcePool: { id: "feat_alma_de_desafiante", name: "Desafio Heroico", max: "BP", rest: "long" } }
    },
    {
      id: "arqueiro_arcano_aprendiz", name: "Arqueiro Arcano: Aprendiz", enName: "Arcane Archer: Apprentice", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 4+, DES ou INT 13+, Proficiência com Arco ou Besta",
      prereq: {
        ruleId: "feat_arqueiro_arcano_aprendiz",
        minLevel: 4,
        attrsAny: { DES: 13, INT: 13 },
        proficiencies: { weapons: ["arco", "besta", "marciais", "simples"], weaponsAny: true }
      },
      asiChoices: ["DES", "INT"], asiCap: 20, repeatable: false,
      summary: "+1 DES/INT; aprende 2 Disparos Arcanos (2 cargas/Curto; CD 8 + BP + INT) e flechas contam como mágicas.",
      benefits: [
        "+1 em DES ou INT (teto 20).",
        "Aprende 2 opções de Disparo Arcano (ex.: Flecha Explosiva, Flecha Enredante, Flecha Perfurante, Flecha das Sombras) com 2 usos por Descanso Curto ou Longo (CD = 8 + BP + mod. INT).",
        "Suas flechas e virotes disparados contam como mágicos para superar Resistência e Imunidade."
      ],
      mechanical: { resourcePool: { id: "feat_disparos_arcanos", name: "Disparos Arcanos", max: 2, rest: "short" } }
    },
    {
      id: "arqueiro_arcano_especialista", name: "Arqueiro Arcano: Especialista", enName: "Arcane Archer: Specialist", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 8+, Talento Arqueiro Arcano: Aprendiz",
      prereq: { ruleId: "feat_arqueiro_arcano_especialista", minLevel: 8, feats: ["arqueiro_arcano_aprendiz"] },
      asiChoices: ["DES", "INT"], asiCap: 20, repeatable: false,
      summary: "+1 DES/INT; +2 opções de Disparo Arcano, +1 carga/Curto e +1 dado de dano nos disparos.",
      benefits: [
        "+1 em DES ou INT (teto 20).",
        "Aprende 2 novas opções de Disparo Arcano, recebe +1 uso adicional por Descanso Curto (total 3) e amplia em +1 dado o dano elemental/mágico dos seus disparos."
      ]
    },
    {
      id: "arqueiro_arcano_mestre", name: "Arqueiro Arcano: Mestre", enName: "Arcane Archer: Master", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 12+, Talento Arqueiro Arcano: Especialista",
      prereq: { ruleId: "feat_arqueiro_arcano_mestre", minLevel: 12, feats: ["arqueiro_arcano_especialista"] },
      asiChoices: ["DES", "INT"], asiCap: 20, repeatable: false,
      summary: "+1 DES/INT; Tiro Curvo (redireciona flecha errada como Ação Bônus) e recarrega 1 Disparo ao rolar Iniciativa.",
      benefits: [
        "+1 em DES ou INT (teto 20).",
        "Tiro Curvo: ao errar um disparo mágico, usa Ação Bônus para redirecionar a flecha contra outro alvo a até 18 m do original.",
        "Sempre Pronto: se rolar Iniciativa sem cargas de Disparo Arcano, recupera imediatamente 1 carga."
      ]
    },
    {
      id: "arqueiro_arcano_supremo", name: "Arqueiro Arcano: Supremo", enName: "Arcane Archer: Supreme", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 16+, Talento Arqueiro Arcano: Mestre",
      prereq: { ruleId: "feat_arqueiro_arcano_supremo", minLevel: 16, feats: ["arqueiro_arcano_mestre"] },
      asiChoices: ["DES", "INT"], asiCap: 20, repeatable: false,
      summary: "+1 DES/INT; eleva todos os Disparos Arcanos ao patamar máximo (+2 dados extras e +1 carga/Curto).",
      benefits: [
        "+1 em DES ou INT (teto 20).",
        "Seus Disparos Arcanos atingem potência suprema (+2 dados adicionais no efeito, +1 carga por Descanso Curto e 1×/Descanso Longo pode aplicar 2 Disparos Arcanos na mesma flecha)."
      ]
    },
    {
      id: "armadilheiro", name: "Armadilheiro", enName: "Trapper", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 4+", prereq: { ruleId: "feat_armadilheiro", minLevel: 4 },
      asiChoices: ["DES", "INT", "SAB"], asiCap: 20, repeatable: false,
      summary: "+1 DES/INT/SAB; Vantagem para detectar/desarmar armadilhas e arma armadilhas táticas rápidas (CD 8+BP+DES/INT).",
      benefits: [
        "+1 em DES, INT ou SAB (teto 20).",
        "Vantagem em testes para detectar, analisar e desarmar armadilhas mecânicas ou improvisadas.",
        "Armadilha Rápida: com 1 Ação (ou 1 minuto fora de combate), posiciona uma armadilha tática (laço, estaca, gatilho de bomba ou alarme) com CD = 8 + BP + DES/INT."
      ]
    },
    {
      id: "arquetipo_extra", name: "Arquétipo Extra", enName: "Extra Archetype", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 4+, possuir Subclasse",
      prereq: { ruleId: "feat_arquetipo_extra", minLevel: 4, requiresSubclass: true },
      asiChoices: null, repeatable: false,
      summary: "Adquire a característica de entrada (Nv. 3) de uma 2ª Subclasse da sua própria classe!",
      benefits: [
        "Permite escolher uma segunda Subclasse (Arquétipo) pertencente à mesma classe e receber integralmente sua(s) característica(s) de entrada (consulte o Mestre para eventuais sinergias)."
      ]
    },
    {
      id: "arquetipo_versatil", name: "Arquétipo Versátil", enName: "Versatile Archetype", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 8+, Talento Arquétipo Extra",
      prereq: { ruleId: "feat_arquetipo_versatil", minLevel: 8, feats: ["arquetipo_extra"], requiresSubclass: true },
      asiChoices: null, repeatable: false,
      summary: "Avança a progressão do seu 2º Arquétipo liberando o próximo marco de características dele.",
      benefits: [
        "Evolui a segunda Subclasse obtida via Arquétipo Extra, desbloqueando seu próximo patamar de habilidades (ex.: marco de Nv. 6 ou 7)."
      ]
    },
    {
      id: "ataque_furtivo_talento", name: "Ataque Furtivo (Talento)", enName: "Sneak Attack Feat", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 4+, DES 13+",
      prereq: { ruleId: "feat_ataque_furtivo_talento", minLevel: 4, attrs: { DES: 13 } },
      asiChoices: ["DES"], asiCap: 20, repeatable: false,
      summary: "+1 DES; concede 1d6 de Ataque Furtivo (ou +1d6 extra cumulativo se já possuir Ataque Furtivo).",
      benefits: [
        "+1 em DES (teto 20).",
        "1×/turno, ao acertar com arma de Acuidade ou à Distância tendo Vantagem (ou aliado a 1,5 m do alvo sem Desvantagem), causa +1d6 de dano extra (acumula com Ladino e Shinobi)."
      ]
    },
    {
      id: "especialista_em_polvora", name: "Especialista em Pólvora", enName: "Gunpowder Specialist", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 4+", prereq: { ruleId: "feat_especialista_polvora", minLevel: 4 },
      asiChoices: ["DES", "INT"], asiCap: 20, repeatable: false,
      summary: "+1 DES/INT; domina as 11 Pólvoras do Guia, combina cargas elementais e amplia dano à queima-roupa.",
      benefits: [
        "+1 em DES ou INT (teto 20).",
        "Permite manipular e misturar as 11 Pólvoras do Guia com segurança (ignorando risco de ignição acidental em umidade) e soma +BP no dano de disparos à queima-roupa ou explosões com pólvora especial."
      ]
    },
    {
      id: "especialista_em_desarmamento", name: "Especialista em Desarmamento", enName: "Disarm Specialist", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 4+", prereq: { ruleId: "feat_especialista_desarmamento", minLevel: 4 },
      asiChoices: ["FOR", "DES"], asiCap: 20, repeatable: false,
      summary: "+1 FOR/DES; Vantagem em manobras de Desarmar e pode agarrar ou chutar a arma derrubada no mesmo movimento.",
      benefits: [
        "+1 em FOR ou DES (teto 20).",
        "Concede Vantagem em testes/jogadas para Desarmar (ação opcional Desarmar ou Maestria Desarmar), aumenta a CD em +2 e permite apanhar a arma no ar (se tiver mão livre) ou chutá-la a 4,5 m sem gastar ação."
      ]
    },
    {
      id: "lingua_de_prata_retorica", aliases: ["silver_tongued", "lingua_de_prata_geral"],
      name: "Língua de Prata (Finta & Retórica)", enName: "Silver-Tongued", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 4+, CAR 13+",
      prereq: { ruleId: "feat_lingua_de_prata_retorica", minLevel: 4, attrs: { CAR: 13 } },
      asiChoices: ["CAR"], asiCap: 20, repeatable: false,
      summary: "+1 CAR; Proficiência/Especialização em Enganação e substitui 1 ataque por Enganação vs Intuição para Fintar.",
      benefits: [
        "+1 em CAR (teto 20) e Proficiência (ou Especialização se já proficiente) em Enganação.",
        "Finta Retórica: pode substituir 1 ataque da ação Atacar por um teste de Enganação contra Intuição do alvo; em sucesso, seu movimento não provoca AdO dele e seus ataques contra ele têm Vantagem até o fim do turno."
      ]
    },
    {
      id: "mente_versatil", name: "Mente Versátil", enName: "Versatile Mind", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 4+", prereq: { ruleId: "feat_mente_versatil", minLevel: 4 },
      asiChoices: ["INT", "SAB", "CAR"], asiCap: 20, repeatable: false,
      summary: "+1 INT/SAB/CAR; troca 1 proficiência de perícia/ferramenta após Descanso Longo e Vantagem contra dano/efeitos mentais.",
      benefits: [
        "+1 em INT, SAB ou CAR (teto 20).",
        "Adaptação Mental: ao concluir um Descanso Longo, escolhe 1 perícia ou ferramenta para ganhar proficiência temporária até o próximo Descanso Longo.",
        "Recebe +2 em Testes de Resistência contra efeitos de confusão, ilusão ou leitura mental."
      ]
    },
    {
      id: "mestre_ambidestro", name: "Mestre Ambidestro", enName: "Ambidextrous Master", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 4+, DES 13+",
      prereq: { ruleId: "feat_mestre_ambidestro", minLevel: 4, attrs: { DES: 13 } },
      asiChoices: ["FOR", "DES"], asiCap: 20, repeatable: false,
      summary: "+1 FOR/DES; +1 CA empunhando duas armas, usa armas não-Leves juntas e combina 2 Maestrias no mesmo turno.",
      benefits: [
        "+1 em FOR ou DES (teto 20).",
        "+1 na Classe de Armadura enquanto empunhar duas armas corpo a corpo (ou uma arma Dupla).",
        "Permite aplicar livremente o ataque extra de duas armas com armas de 1 mão não-Pesadas e encadear as Maestrias de ambas as armas no mesmo turno."
      ]
    },
    {
      id: "mestre_armas_colossais", name: "Mestre em Armas Colossais", enName: "Colossal Weapons Master", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 4+, FOR 15+",
      prereq: { ruleId: "feat_mestre_colossais", minLevel: 4, attrs: { FOR: 15 } },
      asiChoices: ["FOR"], asiCap: 20, repeatable: false,
      summary: "+1 FOR; reduz requisito de FOR em 2 pontos, anula penalidades de armas Colossais e causa onda de choque ao derrubar.",
      benefits: [
        "+1 em FOR (teto 20).",
        "Reduz em 2 o requisito mínimo de Força das armas da categoria Colossais e ignora penalidades de ataque em espaços apertados.",
        "Impacto Sísmico (1×/turno): ao conseguir Acerto Crítico ou abater um inimigo com arma Colossal, criaturas hostis adjacentes ao alvo fazem TR de Força (CD 8 + BP + FOR) ou caem Caídas."
      ]
    },
    {
      id: "mestre_armas_fogo", aliases: ["mestre_de_armas_de_fogo"],
      name: "Mestre em Armas de Fogo", enName: "Firearms Master", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 4+, DES 13+",
      prereq: { ruleId: "feat_mestre_armas_fogo", minLevel: 4, attrs: { DES: 13 } },
      asiChoices: ["DES"], asiCap: 20, repeatable: false,
      summary: "+1 DES; proficiência em todas as Armas de Fogo, ignora Recarga básica e atira a 1,5 m sem Desvantagem.",
      benefits: [
        "+1 em DES (teto 20) e proficiência com todas as Armas de Fogo do Guia.",
        "Ignora a propriedade Recarga de armas de fogo de 1 mão, dispara a 1,5 m sem Desvantagem e ganha +2 na CD de ataques em Rajada."
      ],
      mechanical: { grantWeaponProfs: ["Armas de Fogo"] }
    },
    {
      id: "mestre_armas_flexiveis", name: "Mestre em Armas Flexíveis", enName: "Flexible Weapons Master", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 4+, DES 13+",
      prereq: { ruleId: "feat_mestre_flexiveis", minLevel: 4, attrs: { DES: 13 } },
      asiChoices: ["FOR", "DES"], asiCap: 20, repeatable: false,
      summary: "+1 FOR/DES; +1 passo no dado de dano de armas Flexíveis e pode Agarrar ou Derrubar à distância do alcance.",
      benefits: [
        "+1 em FOR ou DES (teto 20).",
        "Aumenta em 1 passo o dado de dano base de armas com a propriedade Flexível (ex.: d4 → d6, d6 → d8).",
        "Laço Preciso (1×/turno): ao acertar com arma Flexível, pode usar Ação Bônus para tentar Agarrar ou Derrubar o alvo no alcance total da arma."
      ]
    },
    {
      id: "mestre_em_baioneta", name: "Mestre em Baioneta", enName: "Bayonet Master", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 4+", prereq: { ruleId: "feat_mestre_baioneta", minLevel: 4 },
      asiChoices: ["FOR", "DES"], asiCap: 20, repeatable: false,
      summary: "+1 FOR/DES; encadeia disparo à distância + estocada de Baioneta (Ação Bônus) sem Desvantagem corpo a corpo.",
      benefits: [
        "+1 em FOR ou DES (teto 20).",
        "Enquanto empunhar uma arma com Suporte para Baioneta, não sofre Desvantagem em disparos com inimigo a 1,5 m.",
        "Contra-Estocada: após realizar um disparo com a arma, pode usar Ação Bônus para realizar 1 ataque corpo a corpo com a baioneta acoplada (somando modificador no dano)."
      ]
    },
    {
      id: "mestre_em_bombas", name: "Mestre em Bombas", enName: "Bomb Master", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 4+, INT 13+",
      prereq: { ruleId: "feat_mestre_bombas", minLevel: 4, attrs: { INT: 13 } },
      asiChoices: ["DES", "INT"], asiCap: 20, repeatable: false,
      summary: "+1 DES/INT; proficiência em Kit de Alquimista, soma +BP na CD das 18 Bombas e protege aliados do raio.",
      benefits: [
        "+1 em DES ou INT (teto 20) e proficiência em Suprimentos de Alquimista.",
        "Soma seu BP na CD de todas as Bombas e Bombinhas que arremessar e aumenta o alcance de arremesso em +6 metros.",
        "Demolição Controlada: ao detonar uma bomba, pode escolher até seu mod. de INT (mín. 1) aliados na área para passarem automaticamente no TR e não sofrerem dano."
      ],
      mechanical: { grantTools: ["suprimentos_alquimista"], bombDcAddBP: true }
    },
    {
      id: "mestre_em_sutileza", name: "Mestre em Sutileza", enName: "Subtlety Master", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 4+, DES 13+",
      prereq: { ruleId: "feat_mestre_sutileza", minLevel: 4, attrs: { DES: 13 } },
      asiChoices: ["DES"], asiCap: 20, repeatable: false,
      summary: "+1 DES; armas da categoria Sutis critam em 19–20, são ocultáveis com Vantagem e causam +BP no 1º turno.",
      benefits: [
        "+1 em DES (teto 20).",
        "Suas jogadas de ataque com armas da categoria Sutis (adagas, kunais, sais, estiletes, agulhas) conseguem Acerto Crítico em 19 ou 20.",
        "Golpe Oculto: Vantagem para esconder armas Sutis no corpo e soma +BP de dano extra no primeiro ataque com arma Sutil em cada combate."
      ]
    },
    {
      id: "postura_espartana", name: "Postura Espartana", enName: "Spartan Stance", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 4+, Proficiência em Escudos",
      prereq: { ruleId: "feat_postura_espartana", minLevel: 4, proficiencies: { armor: ["escudo", "escudos"], armorAny: true } },
      asiChoices: ["FOR", "CON"], asiCap: 20, repeatable: false,
      summary: "+1 FOR/CON; empunha Lanças/Armas de Haste em 1 mão junto com Escudo e forma Parede de Escudos (+1 CA).",
      benefits: [
        "+1 em FOR ou CON (teto 20).",
        "Falange Armada: permite empunhar Lanças, Tridentes, Piques ou Armas de Haste em uma mão enquanto usa um Escudo na outra (usando o dado de dano de 1 mão ou reduzindo 1 passo se originalmente de Duas Mãos).",
        "Parede de Escudos: enquanto adjacente a pelo menos 1 aliado empunhando Escudo, você e esse aliado recebem +1 na CA."
      ]
    },
    {
      id: "qualidade_talento", name: "Qualidade", enName: "Quality Craft", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 4+", prereq: { ruleId: "feat_qualidade", minLevel: 4 },
      asiChoices: ["FOR", "DES", "INT"], asiCap: 20, repeatable: false,
      summary: "+1 FOR/DES/INT; Vantagem em testes de Dureza, ignora 1º desgaste do dia e amplia margem de Obra-Prima (19–20).",
      benefits: [
        "+1 em FOR, DES ou INT (teto 20).",
        "Conservação Impecável: seus equipamentos equipados têm Vantagem em testes de Dureza e ignoram o primeiro ponto de desgaste causado por crítico a cada Descanso Longo.",
        "Mão de Mestre: ao forjar na Bancada do Jogador, consegue sucesso excepcional/Obra-Prima em 19 ou 20 no d20."
      ]
    }
  ]);
})(window);
