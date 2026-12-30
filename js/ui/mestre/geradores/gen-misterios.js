/* ============================================================================
   LIVRO DA ALMA v8.3.0 — LOTE 2: GERADOR DE CENAS DE CRIME E MISTÉRIOS
   Arquivo: js/ui/mestre/geradores/gen-misterios.js
   Exportação Global: window.LIVRO_ALMA_GEN_MISTERIOS
   Recursos:
     - Baseado em Arquétipos Causais + Regra das Três Pistas (3 Pistas Concretas
       com Perícia/CD 5.5e + 1–2 Red Herrings coerentes por tags)
     - Sementes reproduzíveis (MIST-XXXX) + Lock & Reroll em cada bloco
     - Separação visual clara: Cena para Jogadores vs. Verdade do Mestre
     - Favoritos salvos na campanha (savedMysteries, SCHEMA_VERSION 9) + Crônica
   ============================================================================ */

(function (global) {
  "use strict";

  const GEN_ID = "misterios";
  const FAV_KEY = "savedMysteries";

  /* --------------------------------------------------------------------------
     1. ARQUÉTIPOS CAUSAIS (CADA ARQUÉTIPO AMARRA MÉTODO, MOTIVO E PISTAS)
     -------------------------------------------------------------------------- */
  const ARCHETYPES = [
    {
      id: "envenenamento_heranca",
      name: "Envenenamento por Herança",
      tags: ["nobre", "urbano", "sombrio"],
      weight: 1.3,
      sceneTpl: "No salão silencioso de #local#, o corpo jaz junto a uma taça derrubada. Há #luz.lower# e um leve odor de #cheiro.lower#.",
      victims: [
        "Patriarca idoso prestes a alterar o testamento na manhã seguinte",
        "Curadora de bens que descobriu desvios no cofre da família",
        "Primogênita recém-chegada de viagem com uma carta selada do magistrado"
      ],
      culpritRoles: [
        "Sobrinho endividado que servia as taças no jantar",
        "Médico particular que trocou o tônico noturno",
        "Conselheira da casa ameaçada de demissão sem pensão"
      ],
      methods: [
        "Veneno sem gosto dissolvido na borda de cera da taça de vinho doce",
        "Extrato de raiz amarga gotejado no inalador medicinal da vítima",
        "Pó tóxico aplicado no lacre de uma carta que a vítima umedeceu"
      ],
      motives: [
        "Impedir a assinatura de um novo testamento que deserdava o culpado",
        "Ocultar um desfalque de três anos antes da auditoria familiar",
        "Garantir a posse de um título de terras com minas ocultas"
      ],
      concreteClues: [
        { kind: "Física", skill: "Medicina", dcKey: "dcMed", text: "Resíduo oleoso amarelado sob as unhas e nos lábios da vítima indica contato direto com toxina vegetal recente." },
        { kind: "Física", skill: "Investigação", dcKey: "dcEasy", text: "Um rascunho rasgado de testamento na lareira mantém legível o nome do beneficiário que perderia tudo." },
        { kind: "Testemunhal", skill: "Intuição", dcKey: "dcMed", text: "Um criado nervoso confirma que apenas uma pessoa entrou no quarto com a bandeja depois das dez horas." },
        { kind: "Física", skill: "Natureza", dcKey: "dcHard", text: "Pétalas secas de beladona-pálida encontradas na sola de uma bota no corredor dos fundos." }
      ]
    },
    {
      id: "sabotagem_guilda",
      name: "Sabotagem de Guilda",
      tags: ["urbano", "submundo", "fronteira"],
      weight: 1.3,
      sceneTpl: "A oficina principal em #local# foi encontrada revirada e com uma máquina vital inutilizada. O ar carrega #cheiro.lower# e ecoa #som.lower#.",
      victims: [
        "Mestre-ferreiro que guardava os moldes de uma encomenda real",
        "Tesoureiro da guilda atacado durante o fechamento do livro-razão",
        "Aprendiz-chefe encontrado desacordado e trancado no depósito de reagentes"
      ],
      culpritRoles: [
        "Sócio minoritário subornado por uma casa comercial concorrente",
        "Ex-contramestre expulso há seis meses que ainda tinha cópia da chave",
        "Inspetor municipal que tentava forçar a venda barata da oficina"
      ],
      methods: [
        "Ácido corrosivo despejado nas engrenagens durante a troca de turno",
        "Golpe contundente por trás com ferramenta da própria bancada após apagar as lamparinas",
        "Fuga forjada pela claraboia para simular invasão externa"
      ],
      motives: [
        "Fazer a guilda perder o prazo de um contrato milionário e abrir espaço para rivais",
        "Apagar registros de mercadoria adulterada assinados pelo culpado",
        "Apropriar-se de uma fórmula de liga metálica patenteada"
      ],
      concreteClues: [
        { kind: "Física", skill: "Investigação", dcKey: "dcEasy", text: "A tranca da porta dos fundos foi destrancada por dentro sem sinais de arrombamento." },
        { kind: "Física", skill: "Percepção", dcKey: "dcMed", text: "Manchas de fuligem misturada com tinta azul de recibo marcam a maçaneta interna." },
        { kind: "Testemunhal", skill: "Persuasão", dcKey: "dcMed", text: "O vigia da rua viu alguém com capa de couro entregar um envelope lacrado a um mensageiro rival meia hora antes." },
        { kind: "Física", skill: "História", dcKey: "dcHard", text: "A ferramenta usada no estrago tem a marca punção exclusiva de uma bancada específica da própria guilda." }
      ]
    },
    {
      id: "ritual_interrompido",
      name: "Ritual Interrompido",
      tags: ["arcano", "sombrio", "religioso"],
      weight: 1.2,
      sceneTpl: "No centro de uma sala isolada em #local#, um círculo de giz prateado foi partido ao meio. Percebe-se #luz.lower# e #cheiro.lower#.",
      victims: [
        "Erudito arcano petrificado de pavor com o grimório aberto em página arrancada",
        "Acólita desaparecida cujo amuleto foi deixado sobre o altar rachado",
        "Colecionador que comprou uma relíquia selada sem saber o conteúdo"
      ],
      culpritRoles: [
        "Colega pesquisador que sabotou o círculo para roubar o foco da invocação",
        "Fanático infiltrado decidido a destruir o artefato antes que fosse catalogado",
        "Tutor ganancioso que usou a vítima como catalisador descartável"
      ],
      methods: [
        "Alteração sutil de uma única runa de contenção com tinta condutora de prata",
        "Substituição do incenso purificador por resina sombria que rompeu a concentração",
        "Golpe silencioso no momento exato do clímax arcano"
      ],
      motives: [
        "Apropriar-se da energia residual ou da página final do grimório",
        "Impedir que um segredo proibido da ordem fosse provado publicamente",
        "Cumprir uma dívida pactuada com uma entidade extraplanar"
      ],
      concreteClues: [
        { kind: "Física", skill: "Arcanismo", dcKey: "dcEasy", text: "Uma runa no quadrante oeste foi reescrita com traço diferente do restante do círculo." },
        { kind: "Física", skill: "Investigação", dcKey: "dcMed", text: "Cinzas de um pergaminho especial ainda retêm o canto de um selo acadêmico ou clerical." },
        { kind: "Testemunhal", skill: "Intuição", dcKey: "dcMed", text: "Um assistente revela que a vítima discutiu rispidamente sobre 'os riscos da segunda página' na tarde anterior." },
        { kind: "Física", skill: "Religião", dcKey: "dcHard", text: "O pó derramado junto à porta pertence a um rito específico praticado por pouquíssimos iniciados na cidade." }
      ]
    },
    {
      id: "contrabando_traido",
      name: "Contrabando Traído",
      tags: ["maritimo", "submundo", "urbano"],
      weight: 1.2,
      sceneTpl: "Num armazém úmido de #local#, caixotes arrombados espalham palha molhada pelo assoalho. Sente-se #cheiro.lower# e #som.lower#.",
      victims: [
        "Barqueiro silencioso encontrado amarrado junto às estacas do cais",
        "Despachante alfandegário que sumiu com a lista real do carregamento",
        "Corretora do mercado negro que intermediou a entrega errada"
      ],
      culpritRoles: [
        "Imediato do navio que vendeu a rota para uma gangue rival",
        "Oficial da guarda portuária que cobrava propina e decidiu ficar com toda a carga",
        "Parceiro de negócios que forjou o roubo para não dividir o lucro"
      ],
      methods: [
        "Emboscada combinada no horário da maré baixa com lanternas apagadas",
        "Adaga curta de marinheiro e corpo oculto sob lonas de alcatrão",
        "Troca dos caixotes reais por barris cheios de areia e pedras"
      ],
      motives: [
        "Desviar um lote de especiarias raras ou itens mágicos menores",
        "Silenciar a única testemunha que conhecia o nome do comprador nobre",
        "Pagar uma dívida urgente com o sindicato das docas"
      ],
      concreteClues: [
        { kind: "Física", skill: "Percepção", dcKey: "dcEasy", text: "Um nó marinheiro incomum (nó de âncora dupla) prende as amarras — assinatura típica de certa tripulação." },
        { kind: "Física", skill: "Investigação", dcKey: "dcMed", text: "O manifesto oficial tem um número raspado e corrigido com a mesma tinta vermelha usada na guarita do cais." },
        { kind: "Testemunhal", skill: "Intimidação", dcKey: "dcMed", text: "Um estivador admite ter visto uma carroça coberta sair uma hora antes do horário combinado." },
        { kind: "Física", skill: "Sobrevivência", dcKey: "dcHard", text: "Marcas de roda fundas demais para carga leve levam direto a um galpão específico a três quarteirões." }
      ]
    },
    {
      id: "reliquia_trocada",
      name: "Relíquia Trocada em Silêncio",
      tags: ["religioso", "nobre", "arcano"],
      weight: 1.1,
      sceneTpl: "Na câmara de exibição de #local#, a redoma permanece intacta, mas o objeto em seu interior é uma réplica grosseira. O ambiente tem #luz.lower# e #cheiro.lower#.",
      victims: [
        "Guardião da capela cuja reputação está em jogo antes da cerimônia",
        "Curador do museu particular encontrado confuso após um chá sonífero",
        "Emissária de outra cidade responsável pelo transporte do relicário"
      ],
      culpritRoles: [
        "Restaurador contratado na semana anterior que moldou a réplica",
        "Parente empobrecido da casa fundadora vendendo o passado para colecionadores",
        "Clérigo cético convencido de que a relíquia era perigosa demais para ser exibida"
      ],
      methods: [
        "Troca cirúrgica durante a manutenção da redoma usando réplica com o mesmo peso em chumbo",
        "Chave moldada em cera quente durante uma visita guiada anterior",
        "Ilusão menor temporária para atrasar a descoberta por várias horas"
      ],
      motives: [
        "Vender a peça original a um comprador anônimo antes do amanhecer",
        "Usar a relíquia verdadeira para quebrar uma maldição pessoal",
        "Humilhar publicamente a autoridade que presidiria a cerimônia"
      ],
      concreteClues: [
        { kind: "Física", skill: "Investigação", dcKey: "dcEasy", text: "A réplica pesa quase o mesmo, mas tem raspas frescas de chumbo e verniz ainda pegajoso na base." },
        { kind: "Física", skill: "Percepção", dcKey: "dcMed", text: "Um fio fino de cera de moldagem ficou preso na ranhura da fechadura da redoma." },
        { kind: "Testemunhal", skill: "Persuasão", dcKey: "dcMed", text: "O porteiro lembra de um visitante que pediu para medir a redoma 'para uma nova almofada de veludo'." },
        { kind: "Física", skill: "Arcanismo", dcKey: "dcHard", text: "Resíduo mínimo de magia de ilusão ainda oscila sobre a base de pedra, indicando hora exata da troca." }
      ]
    },
    {
      id: "desaparecimento_ermos",
      name: "Desaparecimento na Divisa",
      tags: ["selvagem", "fronteira", "sombrio"],
      weight: 1.1,
      sceneTpl: "O acampamento próximo a #local# foi abandonado com a fogueira ainda morna e os pertences intactos. Ouve-se #som.lower# sob #luz.lower#.",
      victims: [
        "Cartógrafo experiente que mapeava uma antiga trilha de pedra",
        "Caçadora veterana cujo cão voltou sozinho com a coleira rasgada",
        "Mensageiro real cujo cavalo foi achado pastando sem a bolsa selada"
      ],
      culpritRoles: [
        "Guia local que conduziu a vítima deliberadamente a uma emboscada",
        "Batedor rival escondendo a descoberta de uma ruína intocada",
        "Eremita territorial que capturou o invasor para impedir a chegada de mineradores"
      ],
      methods: [
        "Falsa trilha de marcos de pedra levando a um poço camuflado",
        "Fumaça sonífera jogada na fogueira enquanto o alvo dormia",
        "Captura sem morte seguida de remoção cuidadosa dos rastros principais"
      ],
      motives: [
        "Impedir que o mapa revelasse uma passagem secreta ou jazida rara",
        "Interceptar uma mensagem diplomática antes que chegasse à fortaleza",
        "Proteger um santuário natural ameaçado pela expansão da estrada"
      ],
      concreteClues: [
        { kind: "Física", skill: "Sobrevivência", dcKey: "dcEasy", text: "Duas trilhas saem do acampamento: uma muito óbvia (forjada) e outra com galhos quebrados a 1,5 m de altura." },
        { kind: "Física", skill: "Natureza", dcKey: "dcMed", text: "Cinzas esverdeadas na fogueira indicam queima deliberada de erva soporífera." },
        { kind: "Testemunhal", skill: "Intuição", dcKey: "dcMed", text: "Um lenhador na estrada viu o guia local voltando sozinho horas antes do previsto e evitando contato visual." },
        { kind: "Física", skill: "Percepção", dcKey: "dcHard", text: "Um pedaço do caderno da vítima foi enfiado deliberadamente dentro da bota deixada na barraca." }
      ]
    }
  ];

  const RED_HERRINGS = [
    {
      title: "Dívida de Jogo Recente",
      text: "Um bilhete amassado cobra uma dívida antiga de taverna com tom ameaçador.",
      debunk: "O credor tem álibi sólido (passou a noite inteira em público no salão cheio) e nem sabia do ocorrido.",
      tags: ["urbano", "submundo", "nobre", "maritimo"]
    },
    {
      title: "Pegadas de Lama Estranhas",
      text: "Marcas pesadas de bota perto da janela parecem indicar um invasor corpulento.",
      debunk: "Medindo ou perguntando aos funcionários (Investigação/Sobrevivência CD baixa), descobre-se que são do entregador de lenha da manhã.",
      tags: ["urbano", "fronteira", "selvagem", "nobre"]
    },
    {
      title: "Amuleto Sombrio na Gaveta",
      text: "Um pingente de osso com símbolo estranho sugere envolvimento de um culto maligno.",
      debunk: "Com Religião ou Arcanismo, nota-se que é apenas um amuleto folclórico barato contra pesadelos vendido em feiras.",
      tags: ["sombrio", "arcano", "religioso", "fronteira"]
    },
    {
      title: "Discussão Pública na Véspera",
      text: "Testemunhas juram ter ouvido um rival gritar ameaças contra a vítima no dia anterior.",
      debunk: "O rival estava furioso por uma disputa comercial boba e colabora espontaneamente assim que confrontado com fatos.",
      tags: ["urbano", "nobre", "maritimo", "submundo"]
    },
    {
      title: "Frasco Vazio Sem Rótulo",
      text: "Um vidrinho escuro escondido atrás da estante cheira fortemente a ervas amargas.",
      debunk: "Trata-se apenas de um remédio comum para dor de dente ou tônico estomacal (Medicina/Natureza).",
      tags: ["arcano", "urbano", "nobre", "religioso"]
    },
    {
      title: "Carta Cifrada pela Metade",
      text: "Uma folha com símbolos geométricos parece uma mensagem secreta de espiões.",
      debunk: "Na verdade é um rascunho de contagem de estoque ou diagrama de constelações sem relação com o crime.",
      tags: ["arcano", "maritimo", "submundo", "sombrio"]
    }
  ];

  /* --------------------------------------------------------------------------
     2. ESTADO & GERAÇÃO DETERMINÍSTICA COM LOCK & REROLL
     -------------------------------------------------------------------------- */
  const ui = {
    seed: "",
    tier: 1,
    theme: "aleatorio",
    archetypeId: "aleatorio",
    data: null,
    showFavs: false,
    rerollNonce: 0
  };

  function getNar() {
    return global.LIVRO_ALMA_NARRATIVE || null;
  }

  function themeTagsFromId(themeId) {
    const N = getNar();
    if (!N) return [];
    const found = (N.LEXICON.THEMES || []).find((t) => t.id === themeId);
    return found && Array.isArray(found.tags) ? found.tags.slice() : [];
  }

  function generate(opts) {
    const N = getNar();
    if (!N) return null;
    const o = opts || {};
    const locker = N.getLocker(GEN_ID);
    const keepLocked = Boolean(o.keepLocked && ui.data);
    const prev = keepLocked ? ui.data : null;

    if (o.seed) {
      ui.seed = N.normalizeSeed(o.seed, "MIST");
      ui.rerollNonce = 0;
    } else if (!keepLocked || !ui.seed) {
      ui.seed = N.makeSeed("MIST");
      ui.rerollNonce = 0;
    } else {
      ui.rerollNonce += 1;
    }

    const baseRng = N.createRng(keepLocked && ui.rerollNonce > 0 ? `${ui.seed}#R${ui.rerollNonce}` : ui.seed);
    const scale = N.LEXICON.getTierScale(ui.tier);
    const baseThemeTags = themeTagsFromId(ui.theme);
    const lockedTags = keepLocked ? locker.extractLockedTags(prev) : [];
    let ctxTags = N.collectTags(baseThemeTags, lockedTags);

    // 1. Arquétipo Causal + Cena Inicial (âncora)
    const archetypeBlock = locker.resolveBlock("archetypeBlock", prev, () => {
      const r = baseRng.fork("arch");
      const forced = ui.archetypeId !== "aleatorio"
        ? ARCHETYPES.find((a) => a.id === ui.archetypeId)
        : null;
      const arch = forced || N.pickWeighted(ARCHETYPES, r, ctxTags);
      const localObj = N.pickWeighted(N.LEXICON.DISTRICTS, r, N.collectTags(ctxTags, arch));
      const sceneText = N.expand(arch.sceneTpl, { local: [localObj ? localObj.name : "a casa antiga"] }, r, N.collectTags(ctxTags, arch));
      return {
        id: arch.id,
        name: arch.name,
        location: localObj ? localObj.name : "Cidade Velha",
        sceneText,
        tags: N.collectTags(arch, localObj)
      };
    });
    const archRef = ARCHETYPES.find((a) => a.id === archetypeBlock.id) || ARCHETYPES[0];
    ctxTags = N.collectTags(ctxTags, archetypeBlock);

    // 2. Vítima (público)
    const victimBlock = locker.resolveBlock("victimBlock", prev, () => {
      const r = baseRng.fork("victim");
      const nameObj = N.LEXICON.buildName(r, ctxTags);
      const desc = r.pick(archRef.victims);
      const mark = N.pickWeighted(N.LEXICON.MARKS, r, ctxTags);
      return {
        name: nameObj.full,
        desc,
        detail: mark ? `Detalhe notável na cena: ${mark.text}.` : "",
        tags: N.collectTags(nameObj, mark)
      };
    });

    // 3. Culpado, Método e Motivo (Segredo do Mestre)
    const truthBlock = locker.resolveBlock("truthBlock", prev, () => {
      const r = baseRng.fork("truth");
      const culpritName = N.LEXICON.buildName(r, ctxTags);
      const role = r.pick(archRef.culpritRoles);
      const method = r.pick(archRef.methods);
      const motive = r.pick(archRef.motives);
      return {
        culpritName: culpritName.full,
        culpritRole: role,
        method,
        motive,
        tags: N.collectTags(culpritName)
      };
    });

    // 4. Regra das Três Pistas (3 pistas concretas com perícia/CD 5.5e)
    const cluesBlock = locker.resolveBlock("cluesBlock", prev, () => {
      const r = baseRng.fork("clues");
      const pool = r.shuffle(archRef.concreteClues);
      const chosen = pool.slice(0, 3).map((c, idx) => ({
        num: idx + 1,
        kind: c.kind,
        skill: c.skill,
        dc: scale[c.dcKey] || scale.dcMed,
        text: c.text
      }));
      return {
        items: chosen,
        tags: ctxTags.slice()
      };
    });

    // 5. Pistas Falsas (1 a 2 Red Herrings coerentes)
    const herringsBlock = locker.resolveBlock("herringsBlock", prev, () => {
      const r = baseRng.fork("herrings");
      const qty = r.chance(60) ? 2 : 1;
      const picked = N.pickWeightedN(RED_HERRINGS, qty, r, ctxTags);
      return {
        items: picked.map((h) => ({
          title: h.title,
          text: h.text,
          debunk: h.debunk
        })),
        tags: N.collectTags(picked)
      };
    });

    ui.data = {
      seed: ui.seed,
      tier: ui.tier,
      theme: ui.theme,
      tierLabel: scale.shortLabel,
      archetypeId: archetypeBlock.id,
      archetypeBlock,
      victimBlock,
      truthBlock,
      cluesBlock,
      herringsBlock
    };
    return ui.data;
  }

  /* --------------------------------------------------------------------------
     3. EXPORTAÇÃO DE TEXTO LIMPO
     -------------------------------------------------------------------------- */
  function buildPlainText() {
    const d = ui.data;
    if (!d) return "";
    const lines = [
      `=== CENA DE CRIME & MISTÉRIO (${d.seed}) ===`,
      `Arquétipo: ${d.archetypeBlock.name} | ${d.tierLabel} | Local: ${d.archetypeBlock.location}`,
      ``,
      `[PARA OS JOGADORES — CENA INICIAL]`,
      d.archetypeBlock.sceneText,
      `Vítima: ${d.victimBlock.name} — ${d.victimBlock.desc}. ${d.victimBlock.detail}`,
      ``,
      `[SEGREDO DO MESTRE — A VERDADE]`,
      `Culpado: ${d.truthBlock.culpritName} (${d.truthBlock.culpritRole})`,
      `Método: ${d.truthBlock.method}`,
      `Motivo: ${d.truthBlock.motive}`,
      ``,
      `[REGRA DAS TRÊS PISTAS]`,
      ...d.cluesBlock.items.map((c) => `${c.num}. [${c.kind} • ${c.skill} CD ${c.dc}] ${c.text}`),
      ``,
      `[PISTAS FALSAS (RED HERRINGS)]`,
      ...d.herringsBlock.items.map((h) => `- ${h.title}: ${h.text} (Como descartar: ${h.debunk})`)
    ];
    return lines.join("\n");
  }

  /* --------------------------------------------------------------------------
     4. RENDER PRINCIPAL
     -------------------------------------------------------------------------- */
  function render(ctx) {
    const { container, hub } = ctx;
    const N = getNar();
    if (!container || !N) return;

    if (!ui.data) {
      const shared = ctx.manager && typeof ctx.manager.getSharedContext === "function" ? ctx.manager.getSharedContext() : null;
      if (shared && shared.tierNum) ui.tier = shared.tierNum;
      generate({ keepLocked: false });
    }

    const d = ui.data;
    const locker = N.getLocker(GEN_ID);
    const favApi = N.favorites(FAV_KEY);
    const favItems = favApi.list();

    const extraControlsHtml = `
      <label class="la-nar-field">
        <span class="la-nar-field-lbl">Arquétipo Causal</span>
        <select class="la-nar-select" id="sel-mist-arch">
          <option value="aleatorio" ${ui.archetypeId === "aleatorio" ? "selected" : ""}>Qualquer Arquétipo</option>
          ${ARCHETYPES.map((a) => `
            <option value="${N.esc(a.id)}" ${ui.archetypeId === a.id ? "selected" : ""}>${N.esc(a.name)}</option>
          `).join("")}
        </select>
      </label>`;

    const extraActionsHtml = `
      <button type="button" class="btn btn-ink btn-sm" id="btn-mist-send-hero" title="Registrar caso público na Crônica do personagem ativo (sem revelar o culpado)">
        ${N.icon("send", 14)} <span>+ Caso na Crônica</span>
      </button>`;

    container.innerHTML = `
      <div class="no-glossary" style="display:flex; flex-direction:column; gap:0.65rem;">
        ${N.renderControlBar({
          genId: GEN_ID,
          seed: d.seed,
          tier: ui.tier,
          theme: ui.theme,
          lockCount: locker.count(),
          favCount: favItems.length,
          generateLabel: "Novo Mistério",
          extraControlsHtml,
          extraActionsHtml
        })}

        ${N.renderFavoritesDrawer({
          open: ui.showFavs,
          title: "Mistérios Salvos na Campanha",
          items: favItems
        })}

        <div class="la-nar-section-banner player">
          <span>${N.icon("clue", 15, "gold")} Cena Inicial (Texto para Jogadores)</span>
          <span class="tabular-nums">${N.esc(d.tierLabel)} • ${N.esc(d.seed)}</span>
        </div>

        <div class="la-nar-grid">
          ${N.renderBlockCard({
            blockKey: "archetypeBlock",
            locked: locker.isLocked("archetypeBlock"),
            audience: "player",
            iconName: "map",
            title: `Cena & Local — ${d.archetypeBlock.location}`,
            bodyHtml: `
              <p style="margin:0 0 0.35rem; font-style:italic;">"${N.esc(d.archetypeBlock.sceneText)}"</p>
              <span class="badge badge-gold">Arquétipo: ${N.esc(d.archetypeBlock.name)}</span>`
          })}

          ${N.renderBlockCard({
            blockKey: "victimBlock",
            locked: locker.isLocked("victimBlock"),
            audience: "player",
            iconName: "npc",
            title: "Vítima",
            bodyHtml: `
              <div><strong>${N.esc(d.victimBlock.name)}</strong></div>
              <div style="margin-top:0.2rem;">${N.esc(d.victimBlock.desc)}.</div>
              ${d.victimBlock.detail ? `<div class="muted-note" style="margin-top:0.25rem; font-size:0.84rem;">${N.esc(d.victimBlock.detail)}</div>` : ""}`
          })}
        </div>

        <div class="la-nar-section-banner gm">
          <span>${N.icon("eye", 15, "wax")} Dossiê Secreto do Mestre (Regra das Três Pistas)</span>
          <span>CDs calibradas para ${N.esc(d.tierLabel)}</span>
        </div>

        ${N.renderBlockCard({
          blockKey: "truthBlock",
          locked: locker.isLocked("truthBlock"),
          audience: "gm",
          iconName: "skull",
          title: "Culpado, Método & Motivo",
          bodyHtml: `
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:0.55rem;">
              <div>
                <div class="la-nar-field-lbl">Culpado</div>
                <strong>${N.esc(d.truthBlock.culpritName)}</strong>
                <div style="font-size:0.88rem;">${N.esc(d.truthBlock.culpritRole)}</div>
              </div>
              <div>
                <div class="la-nar-field-lbl">Método</div>
                <div style="font-size:0.9rem;">${N.esc(d.truthBlock.method)}</div>
              </div>
              <div>
                <div class="la-nar-field-lbl">Motivo</div>
                <div style="font-size:0.9rem;">${N.esc(d.truthBlock.motive)}</div>
              </div>
            </div>`
        })}

        <div class="la-nar-grid">
          ${N.renderBlockCard({
            blockKey: "cluesBlock",
            locked: locker.isLocked("cluesBlock"),
            audience: "gm",
            iconName: "clue",
            title: "3 Pistas Concretas",
            bodyHtml: `
              <div style="display:flex; flex-direction:column; gap:0.45rem;">
                ${d.cluesBlock.items.map((c) => `
                  <div style="padding:0.42rem 0.55rem; border-radius:5px; border:1px solid rgba(146,112,56,0.38); background:rgba(255,250,238,0.45);">
                    <div style="display:flex; flex-wrap:wrap; gap:0.3rem; align-items:center; margin-bottom:0.2rem;">
                      <span class="badge badge-emerald">Pista ${c.num} • ${N.esc(c.kind)}</span>
                      <span class="badge badge-gold tabular-nums">${N.esc(c.skill)} CD ${c.dc}</span>
                    </div>
                    <div style="font-size:0.9rem;">${N.esc(c.text)}</div>
                  </div>`).join("")}
              </div>`
          })}

          ${N.renderBlockCard({
            blockKey: "herringsBlock",
            locked: locker.isLocked("herringsBlock"),
            audience: "gm",
            iconName: "warning",
            title: `Pistas Falsas / Red Herrings (${d.herringsBlock.items.length})`,
            bodyHtml: `
              <div style="display:flex; flex-direction:column; gap:0.45rem;">
                ${d.herringsBlock.items.map((h) => `
                  <div style="padding:0.42rem 0.55rem; border-radius:5px; border:1px dashed rgba(124,28,33,0.42); background:rgba(124,28,33,0.04);">
                    <div style="font-weight:700; color:var(--la-wax-dark); margin-bottom:0.15rem;">${N.esc(h.title)}</div>
                    <div style="font-size:0.89rem;">${N.esc(h.text)}</div>
                    <div class="muted-note" style="font-size:0.8rem; margin-top:0.2rem;"><strong>Como descartar:</strong> ${N.esc(h.debunk)}</div>
                  </div>`).join("")}
              </div>`
          })}
        </div>
      </div>`;

    const rerender = () => render(ctx);

    const selArch = container.querySelector("#sel-mist-arch");
    if (selArch) {
      selArch.onchange = () => {
        ui.archetypeId = selArch.value;
        generate({ keepLocked: true });
        rerender();
      };
    }

    N.bindControlBar(container, {
      onTierChange: (val) => {
        ui.tier = val;
        if (ctx.manager && typeof ctx.manager.setSharedContext === "function") ctx.manager.setSharedContext({ tierNum: val });
        generate({ keepLocked: true });
        rerender();
      },
      onThemeChange: (val) => {
        ui.theme = val;
        generate({ keepLocked: true });
        rerender();
      },
      onApplySeed: (rawSeed) => {
        locker.clear();
        generate({ seed: rawSeed, keepLocked: false });
        if (hub) hub.playSfx("page");
        rerender();
      },
      onGenerate: () => {
        locker.clear();
        generate({ keepLocked: false });
        if (hub) hub.playSfx("dice");
        rerender();
      },
      onReroll: () => {
        generate({ keepLocked: true });
        if (hub) hub.playSfx("dice");
        rerender();
      },
      onClearLocks: () => {
        locker.clear();
        if (hub) hub.playSfx("click");
        rerender();
      },
      onCopy: () => N.copyText(buildPlainText(), hub),
      onSaveFavorite: () => {
        favApi.save({
          id: `mist_${d.seed}_${Date.now().toString(36)}`,
          genId: GEN_ID,
          title: `${d.archetypeBlock.name} — ${d.victimBlock.name}`,
          seed: d.seed,
          summary: `${d.archetypeBlock.location} • ${d.tierLabel}`,
          snapshot: JSON.parse(JSON.stringify(d))
        }, "mist");
        if (hub) {
          hub.playSfx("page");
          hub.toast("Mistério salvo nos favoritos da campanha.");
        }
        rerender();
      },
      onToggleFavorites: () => {
        ui.showFavs = !ui.showFavs;
        rerender();
      }
    });

    N.bindLockButtons(container, locker, () => {
      if (hub) hub.playSfx("click");
      rerender();
    });

    N.bindFavoritesDrawer(container, {
      onClose: () => { ui.showFavs = false; rerender(); },
      onLoad: (id) => {
        const rec = favApi.getById(id);
        if (rec && rec.snapshot) {
          ui.data = JSON.parse(JSON.stringify(rec.snapshot));
          ui.seed = ui.data.seed;
          ui.tier = ui.data.tier || 1;
          ui.theme = ui.data.theme || "aleatorio";
          ui.archetypeId = ui.data.archetypeId || "aleatorio";
          ui.showFavs = false;
          locker.clear();
          if (hub) hub.playSfx("page");
          rerender();
        }
      },
      onDelete: (id) => {
        favApi.remove(id);
        if (hub) hub.toast("Mistério removido dos favoritos.");
        rerender();
      }
    });

    const bSend = container.querySelector("#btn-mist-send-hero");
    if (bSend) {
      bSend.onclick = () => {
        N.sendChronicleEntryToActiveHero({
          kind: "quest",
          title: `Investigação: ${d.victimBlock.name} (${d.archetypeBlock.location})`,
          giver: "Cena de Investigação",
          reward: "Verdade e recompensa local",
          notes: `${d.archetypeBlock.sceneText} Vítima: ${d.victimBlock.name} (${d.victimBlock.desc}). ${d.victimBlock.detail} [Ref: ${d.seed}]`
        }, hub);
      };
    }
  }

  const API = {
    VERSION: "8.3.0",
    GEN_ID,
    generate,
    getSavedCount: () => {
      const N = getNar();
      return N ? N.favorites(FAV_KEY).count() : 0;
    },
    render
  };

  global.LIVRO_ALMA_GEN_MISTERIOS = API;
  if (global.LIVRO_ALMA_MESTRE_GERADORES && typeof global.LIVRO_ALMA_MESTRE_GERADORES.registerGenerator === "function") {
    global.LIVRO_ALMA_MESTRE_GERADORES.registerGenerator(GEN_ID, API);
  }
})(window);
