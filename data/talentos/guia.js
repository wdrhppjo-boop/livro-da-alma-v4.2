/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 2, ENTREGA 28: TALENTOS DO GUIA DA CAMPANHA (22)
   Arquivo: data/talentos/guia.js
   Dependência: data/talentos/registro-talentos.js (LIVRO_ALMA_TALENTOS)
   Conteúdo: 22 Talentos Gerais de Regras Adicionais.pdf (Nv. 4+, sem
             Cozinheiro de Invocação conforme decisão do Mestre).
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
      summary: "Bônus heroicos ao enfrentar criaturas mais poderosas (maior ND/tamanho) em combate direto.",
      benefits: [
        "+1 em FOR, CON ou CAR (teto 20).",
        "Concede determinação adicional, resistência a medo e bônus táticos ao desafiar inimigos superiores em combate."
      ]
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
      summary: "Inicia a trilha de disparos arcanos infundindo magia em flechas e virotes.",
      benefits: [
        "+1 em DES ou INT (teto 20).",
        "Aprende disparos arcanos básicos infundidos em munições (usos por Descanso Curto/Longo; CD = 8 + BP + INT)."
      ]
    },
    {
      id: "arqueiro_arcano_especialista", name: "Arqueiro Arcano: Especialista", enName: "Arcane Archer: Specialist", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 8+, Talento Arqueiro Arcano: Aprendiz",
      prereq: { ruleId: "feat_arqueiro_arcano_especialista", minLevel: 8, feats: ["arqueiro_arcano_aprendiz"] },
      asiChoices: ["DES", "INT"], asiCap: 20, repeatable: false,
      summary: "Amplia o repertório, as cargas e o dano dos seus Disparos Arcanos.",
      benefits: [
        "+1 em DES ou INT (teto 20).",
        "Adiciona novas opções de Disparo Arcano, aumenta os usos e melhora a precisão mágica dos tiros."
      ]
    },
    {
      id: "arqueiro_arcano_mestre", name: "Arqueiro Arcano: Mestre", enName: "Arcane Archer: Master", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 12+, Talento Arqueiro Arcano: Especialista",
      prereq: { ruleId: "feat_arqueiro_arcano_mestre", minLevel: 12, feats: ["arqueiro_arcano_especialista"] },
      asiChoices: ["DES", "INT"], asiCap: 20, repeatable: false,
      summary: "Disparos Arcanos de alto poder com redirecionamento e recarga em Iniciativa.",
      benefits: [
        "+1 em DES ou INT (teto 20).",
        "Desbloqueia tiros arcanos avançados, redirecionamento de flechas erradas e maior poder elemental."
      ]
    },
    {
      id: "arqueiro_arcano_supremo", name: "Arqueiro Arcano: Supremo", enName: "Arcane Archer: Supreme", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 16+, Talento Arqueiro Arcano: Mestre",
      prereq: { ruleId: "feat_arqueiro_arcano_supremo", minLevel: 16, feats: ["arqueiro_arcano_mestre"] },
      asiChoices: ["DES", "INT"], asiCap: 20, repeatable: false,
      summary: "Ápice do Arqueiro Arcano: disparos devastadores com dados máximos e controle absoluto.",
      benefits: [
        "+1 em DES ou INT (teto 20).",
        "Eleva todos os seus Disparos Arcanos ao patamar supremo com dano ampliado e efeitos em área."
      ]
    },
    {
      id: "armadilheiro", name: "Armadilheiro", enName: "Trapper", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 4+", prereq: { ruleId: "feat_armadilheiro", minLevel: 4 },
      asiChoices: ["DES", "INT", "SAB"], asiCap: 20, repeatable: false,
      summary: "Fabrica, posiciona e desarma armadilhas táticas com rapidez e CD elevada.",
      benefits: [
        "+1 em DES, INT ou SAB (teto 20).",
        "Vantagem para detectar/desarmar armadilhas e capacidade de montar armadilhas rápidas com CD 8 + BP + DES/INT."
      ]
    },
    {
      id: "arquetipo_extra", name: "Arquétipo Extra", enName: "Extra Archetype", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 4+, possuir Subclasse",
      prereq: { ruleId: "feat_arquetipo_extra", minLevel: 4, requiresSubclass: true },
      asiChoices: null, repeatable: false,
      summary: "Adquire a característica inicial de uma 2ª Subclasse da sua própria classe!",
      benefits: [
        "Permite escolher uma segunda Subclasse (Arquétipo) da sua classe atual e receber sua característica de entrada (consulte o Mestre p/ compatibilidade)."
      ]
    },
    {
      id: "arquetipo_versatil", name: "Arquétipo Versátil", enName: "Versatile Archetype", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 8+, Talento Arquétipo Extra",
      prereq: { ruleId: "feat_arquetipo_versatil", minLevel: 8, feats: ["arquetipo_extra"], requiresSubclass: true },
      asiChoices: null, repeatable: false,
      summary: "Avança a progressão do seu 2º Arquétipo liberando características de nível intermediário.",
      benefits: [
        "Evolui a segunda subclasse obtida via Arquétipo Extra, desbloqueando seu próximo marco de poder."
      ]
    },
    {
      id: "ataque_furtivo_talento", name: "Ataque Furtivo (Talento)", enName: "Sneak Attack Feat", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 4+, DES 13+",
      prereq: { ruleId: "feat_ataque_furtivo_talento", minLevel: 4, attrs: { DES: 13 } },
      asiChoices: ["DES"], asiCap: 20, repeatable: false,
      summary: "+1 DES; concede 1d6 de Ataque Furtivo (ou +1d6 extra se já for Ladino).",
      benefits: [
        "+1 em DES (teto 20).",
        "1×/turno com Vantagem ou aliado a 1,5 m (arma de Acuidade ou Distância), causa +1d6 de dano extra (acumula com Ladino)."
      ]
    },
    {
      id: "especialista_em_polvora", name: "Especialista em Pólvora", enName: "Gunpowder Specialist", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 4+", prereq: { ruleId: "feat_especialista_polvora", minLevel: 4 },
      asiChoices: ["DES", "INT"], asiCap: 20, repeatable: false,
      summary: "+1 DES/INT; domina as 11 Pólvoras do Guia, reduz custo/risco e amplia efeitos de Ignição.",
      benefits: [
        "+1 em DES ou INT (teto 20).",
        "Concede proficiência para manipular/misturar as 11 Pólvoras com segurança e potencializa o dano à queima-roupa e efeitos especiais."
      ]
    },
    {
      id: "especialista_em_desarmamento", name: "Especialista em Desarmamento", enName: "Disarm Specialist", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 4+", prereq: { ruleId: "feat_especialista_desarmamento", minLevel: 4 },
      asiChoices: ["FOR", "DES"], asiCap: 20, repeatable: false,
      summary: "+1 FOR/DES; Vantagem em manobras de Desarmar e pode agarrar/chutar a arma derrubada no mesmo movimento.",
      benefits: [
        "+1 em FOR ou DES (teto 20).",
        "Aprimora a Maestria Desarmar e a ação opcional Desarmar (aumentando CD e permitindo interceptar a arma solta)."
      ]
    },
    {
      id: "lingua_de_prata", name: "Língua de Prata", enName: "Silver-Tongued", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 4+, CAR 13+",
      prereq: { ruleId: "feat_lingua_de_prata", minLevel: 4, attrs: { CAR: 13 } },
      asiChoices: ["CAR"], asiCap: 20, repeatable: false,
      summary: "+1 CAR; Proficiência/Especialização em Enganação ou Persuasão e usa Enganação para Fintar em combate.",
      benefits: [
        "+1 em CAR (teto 20) e Proficiência (ou Especialização) em Enganação.",
        "Pode substituir 1 ataque por um teste de Enganação vs Intuição do inimigo para ganhar Vantagem e evitar AdO dele."
      ]
    },
    {
      id: "mente_versatil", name: "Mente Versátil", enName: "Versatile Mind", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 4+", prereq: { ruleId: "feat_mente_versatil", minLevel: 4 },
      asiChoices: ["INT", "SAB", "CAR"], asiCap: 20, repeatable: false,
      summary: "+1 INT/SAB/CAR; flexibilidade mental para trocar perícias/preparos e resistir a efeitos psíquicos.",
      benefits: [
        "+1 em INT, SAB ou CAR (teto 20).",
        "Permite adaptar proficiências ou preparos mentais após Descanso Longo e melhora resistência mental."
      ]
    },
    {
      id: "mestre_ambidestro", name: "Mestre Ambidestro", enName: "Ambidextrous Master", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 4+, DES 13+",
      prereq: { ruleId: "feat_mestre_ambidestro", minLevel: 4, attrs: { DES: 13 } },
      asiChoices: ["FOR", "DES"], asiCap: 20, repeatable: false,
      summary: "+1 FOR/DES; fluidez total lutando com duas armas (incl. armas Duplas e combinações de Maestrias).",
      benefits: [
        "+1 em FOR ou DES (teto 20).",
        "Maximiza o combate ambidestro, ampliando bônus defensivos e ataques extras com a mão secundária."
      ]
    },
    {
      id: "mestre_armas_colossais", name: "Mestre em Armas Colossais", enName: "Colossal Weapons Master", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 4+, FOR 15+",
      prereq: { ruleId: "feat_mestre_colossais", minLevel: 4, attrs: { FOR: 15 } },
      asiChoices: ["FOR"], asiCap: 20, repeatable: false,
      summary: "+1 FOR; domina armas da categoria Colossais reduzindo restrições e elevando o dano devastador.",
      benefits: [
        "+1 em FOR (teto 20).",
        "Reduz os requisitos/desvantagens de armas Colossais e amplifica o impacto sísmico em acertos pesados."
      ]
    },
    {
      id: "mestre_armas_fogo", name: "Mestre em Armas de Fogo", enName: "Firearms Master", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 4+, DES 13+",
      prereq: { ruleId: "feat_mestre_armas_fogo", minLevel: 4, attrs: { DES: 13 } },
      asiChoices: ["DES"], asiCap: 20, repeatable: false,
      summary: "+1 DES; proficiência em todas as Armas de Fogo, recarga acelerada e controle superior de Rajada/Emperrado.",
      benefits: [
        "+1 em DES (teto 20) e proficiência com todas as Armas de Fogo do Guia.",
        "Agiliza recarga/destravamento e melhora precisão em disparos à queima-roupa e rajadas."
      ],
      mechanical: { grantWeaponProfs: ["Armas de Fogo"] }
    },
    {
      id: "mestre_armas_flexiveis", name: "Mestre em Armas Flexíveis", enName: "Flexible Weapons Master", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 4+, DES 13+",
      prereq: { ruleId: "feat_mestre_flexiveis", minLevel: 4, attrs: { DES: 13 } },
      asiChoices: ["FOR", "DES"], asiCap: 20, repeatable: false,
      summary: "+1 FOR/DES; extrai potencial máximo de chicotes, correntes, kusarigamas e manguais.",
      benefits: [
        "+1 em FOR ou DES (teto 20).",
        "Concede controle de alcance, desarme e enredamento com qualquer arma de propriedade Flexível."
      ]
    },
    {
      id: "mestre_em_baioneta", name: "Mestre em Baioneta", enName: "Bayonet Master", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 4+", prereq: { ruleId: "feat_mestre_baioneta", minLevel: 4 },
      asiChoices: ["FOR", "DES"], asiCap: 20, repeatable: false,
      summary: "+1 FOR/DES; combina disparos à distância com golpes corpo a corpo de Baioneta no mesmo fluxo de turno.",
      benefits: [
        "+1 em FOR ou DES (teto 20).",
        "Permite alternar e encadear ataques à distância e estocadas com Suporte para Baioneta sem penalidade de proximidade."
      ]
    },
    {
      id: "mestre_em_bombas", name: "Mestre em Bombas", enName: "Bomb Master", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 4+, INT 13+",
      prereq: { ruleId: "feat_mestre_bombas", minLevel: 4, attrs: { INT: 13 } },
      asiChoices: ["DES", "INT"], asiCap: 20, repeatable: false,
      summary: "+1 DES/INT; proficiência em Kit de Alquimista, maior alcance/CD ao arremessar Bombas e proteção contra explosão acidental.",
      benefits: [
        "+1 em DES ou INT (teto 20) e proficiência em Kit de Alquimista.",
        "Aumenta a CD das suas 18 Bombas e Bombinhas (soma BP!), amplia o alcance de arremesso e reduz o risco na Bancada."
      ],
      mechanical: { grantTools: ["suprimentos_alquimista"], bombDcAddBP: true }
    },
    {
      id: "mestre_em_sutileza", name: "Mestre em Sutileza", enName: "Subtlety Master", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 4+, DES 13+",
      prereq: { ruleId: "feat_mestre_sutileza", minLevel: 4, attrs: { DES: 13 } },
      asiChoices: ["DES"], asiCap: 20, repeatable: false,
      summary: "+1 DES; potencializa armas da categoria Sutis (adagas, kunais, sais, agulhas) com golpes ocultos e precisos.",
      benefits: [
        "+1 em DES (teto 20).",
        "Aumenta a letalidade, ocultação e velocidade de saque das armas da categoria Sutis do Guia."
      ]
    },
    {
      id: "postura_espartana", name: "Postura Espartana", enName: "Spartan Stance", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 4+, Proficiência em Escudos",
      prereq: { ruleId: "feat_postura_espartana", minLevel: 4, proficiencies: { armor: ["escudo", "escudos"], armorAny: true } },
      asiChoices: ["FOR", "CON"], asiCap: 20, repeatable: false,
      summary: "+1 FOR/CON; permite empunhar Lanças/Armas de Haste junto com Escudo em formação de falange!",
      benefits: [
        "+1 em FOR ou CON (teto 20).",
        "Permite combinar Escudo com armas de haste/lanças em postura fechada, protegendo aliados adjacentes e mantendo alcance."
      ]
    },
    {
      id: "qualidade_talento", name: "Qualidade", enName: "Quality Craft", category: "geral", source: "Guia da Campanha",
      prereqText: "Nível 4+", prereq: { ruleId: "feat_qualidade", minLevel: 4 },
      asiChoices: ["FOR", "DES", "INT"], asiCap: 20, repeatable: false,
      summary: "+1 FOR/DES/INT; extrai melhor desempenho e durabilidade dos seus equipamentos e ferramentas.",
      benefits: [
        "+1 em FOR, DES ou INT (teto 20).",
        "Concede Vantagem em testes de Dureza/manutenção dos itens que você empunha ou forja na Bancada."
      ]
    }
  ]);
})(window);
