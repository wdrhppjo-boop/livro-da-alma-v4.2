/* ============================================================================
   LIVRO DA ALMA v8.3.0 — LOTE 2: GERADOR DE LIVROS, GRIMÓRIOS E DOCUMENTOS
   Arquivo: js/ui/mestre/geradores/gen-livros.js
   Exportação Global: window.LIVRO_ALMA_GEN_LIVROS
   Recursos:
     - Sementes reproduzíveis (LIVR-XXXX) + coerência por tags via LIVRO_ALMA_NARRATIVE
     - Blocos com Lock & Reroll: Título/Tipo, Encadernação, Idioma, Resumo e
       Achado Especial (pista, segredo local ou magia copiável 5.5e por Patamar)
     - Integração direta: + Loot, + Mochila do Herói e + Documentos da Crônica
     - Favoritos salvos na campanha (savedBooks, SCHEMA_VERSION 9)
   ============================================================================ */

(function (global) {
  "use strict";

  const GEN_ID = "livros";
  const FAV_KEY = "savedBooks";

  /* --------------------------------------------------------------------------
     1. TIPOS DE OBRA, GRAMÁTICA PT-BR & BANCOS DE CONTEÚDO
     -------------------------------------------------------------------------- */
  const BOOK_TYPES = [
    {
      id: "diario",
      label: "Diário Pessoal",
      weightKg: 0.6,
      tags: ["sombrio", "fronteira", "selvagem", "urbano"],
      titleTpls: [
        "Caderno de Viagem de #autor_curto#",
        "Memórias das Noites em #local#",
        "Diário Inacabado de #local#"
      ],
      summaries: [
        "Anotações diárias com letra cada vez mais apressada relatando ruídos estranhos e vigilância noturna.",
        "Relato íntimo de uma expedição mal planejada, listando suprimentos perdidos e desavenças entre companheiros.",
        "Páginas cheias de rabiscos de flora local, despesas de taverna e um alerta sublinhado três vezes na última semana."
      ]
    },
    {
      id: "tratado_arcano",
      label: "Tratado Arcano / Grimório",
      weightKg: 1.5,
      tags: ["arcano", "sombrio", "nobre"],
      titleTpls: [
        "Compêndio de #tema_arcano# segundo #autor_curto#",
        "Notas sobre #tema_arcano# e Selos de Contenção",
        "Grimório Fragmentado de #local#"
      ],
      summaries: [
        "Diagramas geométricos meticulosos acompanhados de comentários à margem corrigindo erros de fórmula.",
        "Estudo sobre convergências planares, componentes materiais raros e efeitos colaterais de conjuração prolongada.",
        "Manual de aprendiz repleto de manchas de tinta metálica e testes de estabilidade de círculos rúnicos."
      ]
    },
    {
      id: "livro_razao",
      label: "Livro-Razão / Contabilidade",
      weightKg: 1.2,
      tags: ["urbano", "submundo", "maritimo", "nobre"],
      titleTpls: [
        "Registros de Carga e Tributo — #local#",
        "Livro-Razão da #faccao#",
        "Balanço Trimestral de #autor_curto#"
      ],
      summaries: [
        "Colunas impecáveis de entradas em PO e PP, mas com pagamentos recorrentes feitos a um 'Fornecedor S.' sem recibo.",
        "Manifestos de embarque e pesagens em kg que não batem com o volume declarado nos armazéns.",
        "Lista de devedores locais, juros compostos e anotações abreviadas sobre garantias entregues em penhor."
      ]
    },
    {
      id: "mapa_incompleto",
      label: "Mapa Incompleto / Carta Náutica",
      weightKg: 0.3,
      tags: ["maritimo", "selvagem", "fronteira"],
      titleTpls: [
        "Carta Rasgada dos arredores de #local#",
        "Roteiro de Passagens Ocultas até #local#",
        "Esboço Topográfico de #autor_curto#"
      ],
      summaries: [
        "Traçado a carvão e tinta marrom mostrando trilhas antigas, profundidades em metros e um 'X' riscado duas vezes.",
        "Falta o quadrante nordeste, mas a legenda indica nascentes, abrigos secos e zonas de risco de desabamento.",
        "Planta parcial de galerias subterrâneas com anotações sobre correntes de ar e portas trancadas."
      ]
    },
    {
      id: "correspondencia",
      label: "Maço de Correspondência",
      weightKg: 0.25,
      tags: ["nobre", "submundo", "urbano", "religioso"],
      titleTpls: [
        "Cartas Seladas endereçadas a #autor_curto#",
        "Correspondência Interceptada da #faccao#",
        "Bilhetes Trocados em #local#"
      ],
      summaries: [
        "Sete cartas dobradas com o mesmo sinete, passando gradualmente de cortesia diplomática para urgência velada.",
        "Bilhetes curtos marcados apenas por datas e horários de encontro em tavernas e pontes da cidade.",
        "Súplica formal por proteção armada acompanhada de uma resposta fria recusando ajuda oficial."
      ]
    },
    {
      id: "cronica",
      label: "Crônica Histórica / Códice",
      weightKg: 1.8,
      tags: ["religioso", "nobre", "arcano", "fronteira"],
      titleTpls: [
        "Anais Antigos de #local#",
        "Crônica dos Juramentos da #faccao#",
        "Genealogia e Relíquias de #autor_curto#"
      ],
      summaries: [
        "Relato solene de fundação regional, batalhas esquecidas e linhagens extintas com iluminuras desbotadas.",
        "Compilação de decretos antigos e lendas locais explicando por que certas ruínas foram interditadas.",
        "Texto litúrgico e histórico com passagens inteiras rasuradas por um censor posterior."
      ]
    }
  ];

  const GRAMMAR = {
    tema_arcano: [
      { text: "Éter e Transmutação",     tags: ["arcano"] },
      { text: "Sombras e Eco Planar",    tags: ["sombrio", "arcano"] },
      { text: "Marés e Invocação Elemental", tags: ["maritimo", "arcano"] },
      { text: "Runas de Proteção Cívica", tags: ["urbano", "nobre"] },
      { text: "Alquimia de Raízes Bravas", tags: ["selvagem", "fronteira"] },
      { text: "Relíquias e Juramentos",  tags: ["religioso", "nobre"] }
    ]
  };

  const CONDITIONS = [
    { text: "bem preservado, com fecho de latão funcionando sem folga",      tags: ["nobre", "arcano", "religioso"] },
    { text: "com a lombada rachada e folhas soltas presas por barbante",     tags: ["fronteira", "submundo", "urbano"] },
    { text: "manchado de umidade nas bordas, mas totalmente legível",        tags: ["maritimo", "selvagem", "sombrio"] },
    { text: "chamuscado no canto superior direito como se salvo de incêndio", tags: ["sombrio", "arcano", "fronteira"] },
    { text: "reencadernado às pressas com capa falsificada de livro comum",  tags: ["submundo", "nobre", "arcano"] },
    { text: "gasto pelo uso constante, com dezenas de marcadores de pano",   tags: ["urbano", "religioso", "arcano"] }
  ];

  const LEGIBILITY_NOTES = [
    { text: "Caligrafia clara e direta; qualquer leitor do idioma entende sem teste.", tags: ["urbano", "nobre", "religioso"], weight: 2.0 },
    { text: "Abreviaturas técnicas de ofício exigem 10 minutos de leitura atenta.",    tags: ["urbano", "maritimo", "arcano"], weight: 1.4 },
    { text: "Trechos-chave usam cifra simples de substituição (Investigação ou Inteligência para decifrar).", tags: ["submundo", "sombrio", "nobre"], weight: 1.1 },
    { text: "Notas à margem em tinta simpática só aparecem perto do calor de uma vela.", tags: ["arcano", "submundo"], weight: 0.9 }
  ];

  const SPECIAL_PISTAS = [
    { text: "Entre as páginas centrais há um croqui indicando uma entrada lateral esquecida em #local#, economizando horas de exploração e evitando a guarda principal.", tags: ["urbano", "submundo", "fronteira", "sombrio"] },
    { text: "Uma anotação à margem cita um nome real ligado à #faccao# e o local exato onde um cofre secundário foi enterrado a 2 m de profundidade.", tags: ["submundo", "maritimo", "nobre"] },
    { text: "Contém a frase-senha antiga capaz de acalmar guardiões mecânicos ou abrir um selo de passagem nas ruínas próximas a #local#.", tags: ["arcano", "religioso", "sombrio"] },
    { text: "Registra a fraqueza específica de uma criatura perigosa da região (tipo de dano ou comportamento territorial), concedendo Vantagem no primeiro teste de conhecimento ou preparo.", tags: ["selvagem", "fronteira", "sombrio"] }
  ];

  const SPECIAL_SECRETS = [
    { text: "Um bolso oculto na contracapa guarda uma chave pequena de bronze e o recibo de um penhor pago na #faccao#.", tags: ["urbano", "submundo", "nobre"] },
    { text: "Comprova que uma figura respeitada de #local# falsificou sua linhagem ou recebeu suborno durante a última crise — material explosivo para negociação.", tags: ["nobre", "urbano", "religioso"] },
    { text: "Descreve um atalho seguro em mares ou trilhas que reduz em 25% o tempo de viagem na região, conhecido apenas por antigos batedores.", tags: ["maritimo", "selvagem", "fronteira"] },
    { text: "Traz uma receita rara de preparo artesanal (alquimia, veneno ou banho ritual) pronta para ser estudada nas Bancadas do Jogador.", tags: ["arcano", "selvagem", "submundo"] }
  ];

  const FALLBACK_SPELLS_BY_CIRCLE = {
    1: ["Detectar Magia", "Identificação", "Alarme", "Compreender Idiomas", "Queda Suave", "Armadura Arcana"],
    2: ["Passo Nebuloso", "Localizar Objeto", "Invisibilidade", "Ver o Invisível", "Arrombar", "Sugestão"],
    3: ["Dissipar Magia", "Contramágica", "Enviar Mensagem", "Voo", "Pequena Cabana de Leomund", "Glifo de Vigilância"],
    4: ["Porta Dimensional", "Olho Arcano", "Esfera Resiliente de Otiluke", "Localizar Criatura", "Pele de Pedra"],
    5: ["Círculo de Teletransporte", "Vidência", "Muralha de Energia", "Criar Passagem", "Lenda e História"],
    6: ["Visão Verdadeira", "Contingência", "Globo de Invulnerabilidade", "Desintegrar"],
    7: ["Teletransporte", "Mansão Magnífica de Mordenkainen", "Viagem Planar", "Símbolo"],
    8: ["Mente em Branco", "Labirinto", "Antimagia", "Telepatia"],
    9: ["Previsão", "Portal", "Parar o Tempo", "Desejo"]
  };

  /* --------------------------------------------------------------------------
     2. ESTADO & GERAÇÃO DETERMINÍSTICA COM LOCK & REROLL
     -------------------------------------------------------------------------- */
  const ui = {
    seed: "",
    tier: 1,
    theme: "aleatorio",
    bookTypeId: "aleatorio",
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

  function pickCopyableSpell(maxCircle, rng) {
    const circle = rng.int(1, Math.max(1, Math.min(9, maxCircle || 2)));
    const magiasApi = global.LIVRO_ALMA_MAGIAS || null;
    if (magiasApi && typeof magiasApi.getAllSpells === "function") {
      const all = magiasApi.getAllSpells();
      const matching = all.filter((s) => {
        const lvl = Number(s && (s.level != null ? s.level : s.circle));
        return lvl === circle && s.name;
      });
      if (matching.length) {
        const chosen = rng.pick(matching);
        return {
          name: chosen.name,
          circle,
          school: chosen.school || "Arcana",
          copyCostPo: circle * 50,
          copyHours: circle * 2
        };
      }
    }
    const list = FALLBACK_SPELLS_BY_CIRCLE[circle] || FALLBACK_SPELLS_BY_CIRCLE[1];
    return {
      name: rng.pick(list),
      circle,
      school: "Arcana",
      copyCostPo: circle * 50,
      copyHours: circle * 2
    };
  }

  function generate(opts) {
    const N = getNar();
    if (!N) return null;
    const o = opts || {};
    const locker = N.getLocker(GEN_ID);
    const keepLocked = Boolean(o.keepLocked && ui.data);
    const prev = keepLocked ? ui.data : null;

    if (o.seed) {
      ui.seed = N.normalizeSeed(o.seed, "LIVR");
      ui.rerollNonce = 0;
    } else if (!keepLocked || !ui.seed) {
      ui.seed = N.makeSeed("LIVR");
      ui.rerollNonce = 0;
    } else {
      ui.rerollNonce += 1;
    }

    const baseRng = N.createRng(keepLocked && ui.rerollNonce > 0 ? `${ui.seed}#R${ui.rerollNonce}` : ui.seed);
    const scale = N.LEXICON.getTierScale(ui.tier);
    const baseThemeTags = themeTagsFromId(ui.theme);
    const lockedTags = keepLocked ? locker.extractLockedTags(prev) : [];
    let ctxTags = N.collectTags(baseThemeTags, lockedTags);

    // 1. Título, Tipo & Autor
    const titleBlock = locker.resolveBlock("titleBlock", prev, () => {
      const r = baseRng.fork("title");
      const forcedType = ui.bookTypeId !== "aleatorio"
        ? BOOK_TYPES.find((b) => b.id === ui.bookTypeId)
        : null;
      const typeObj = forcedType || N.pickWeighted(BOOK_TYPES, r, ctxTags);
      const author = N.LEXICON.buildName(r, N.collectTags(ctxTags, typeObj));
      const tpl = r.pick(typeObj.titleTpls);
      const localGrammar = Object.assign({}, GRAMMAR, {
        autor_curto: [author.full, author.last]
      });
      const title = N.expand(tpl, localGrammar, r, N.collectTags(ctxTags, typeObj));
      return {
        typeId: typeObj.id,
        typeLabel: typeObj.label,
        title,
        author: author.full,
        weightKg: typeObj.weightKg,
        tags: N.collectTags(typeObj, author)
      };
    });
    const typeRef = BOOK_TYPES.find((b) => b.id === titleBlock.typeId) || BOOK_TYPES[0];
    ctxTags = N.collectTags(ctxTags, titleBlock);

    // 2. Aparência da Encadernação (material, estado, cheiro, textura, marca, valor)
    const bindingBlock = locker.resolveBlock("bindingBlock", prev, () => {
      const r = baseRng.fork("bind");
      const mat = N.pickWeighted(N.LEXICON.MATERIALS, r, ctxTags);
      const cond = N.pickWeighted(CONDITIONS, r, ctxTags);
      const smell = N.pickWeighted(N.LEXICON.SMELLS, r, ctxTags);
      const tex = N.pickWeighted(N.LEXICON.TEXTURES, r, ctxTags);
      const mark = N.pickWeighted(N.LEXICON.MARKS, r, ctxTags);
      const valuePo = N.LEXICON.rollGoldForTier(ui.tier, "bookPo", r);
      return {
        material: mat ? mat.text : "couro curtido escuro",
        condition: cond ? cond.text : "gasto pelo uso",
        smell: smell ? smell.text : "papel mofado",
        texture: tex ? tex.text : "áspero ao toque",
        mark: mark ? mark.text : "iniciais antigas",
        valuePo,
        weightKg: titleBlock.weightKg || 1.0,
        tags: N.collectTags(mat, cond, mark)
      };
    });
    ctxTags = N.collectTags(ctxTags, bindingBlock);

    // 3. Idioma & Legibilidade
    const languageBlock = locker.resolveBlock("languageBlock", prev, () => {
      const r = baseRng.fork("lang");
      const lang = N.pickWeighted(N.LEXICON.LANGUAGES, r, ctxTags);
      const note = N.pickWeighted(LEGIBILITY_NOTES, r, ctxTags);
      return {
        language: lang ? lang.name : "Comum",
        note: note ? note.text : "Caligrafia legível.",
        dcDecode: scale.dcMed,
        tags: N.collectTags(lang, note)
      };
    });

    // 4. Resumo do Conteúdo (Texto para Jogadores)
    const summaryBlock = locker.resolveBlock("summaryBlock", prev, () => {
      const r = baseRng.fork("sum");
      const text = r.pick(typeRef.summaries);
      return {
        text,
        tags: ctxTags.slice()
      };
    });

    // 5. Achado Especial (Segredo do Mestre: Pista | Segredo Local | Magia Copiável)
    const specialBlock = locker.resolveBlock("specialBlock", prev, () => {
      const r = baseRng.fork("spec");
      const isArcaneBias = titleBlock.typeId === "tratado_arcano" || ctxTags.includes("arcano");
      const roll = r.int(1, 100);
      let kind = "pista";
      if ((isArcaneBias && roll <= 55) || (!isArcaneBias && roll <= 28)) {
        kind = "magia";
      } else if (roll <= 68) {
        kind = "pista";
      } else {
        kind = "segredo";
      }

      if (kind === "magia") {
        const sp = pickCopyableSpell(scale.maxSpellCircle, r);
        return {
          kind: "magia",
          kindLabel: `Magia Copiável (${sp.circle}º Círculo)`,
          spell: sp,
          text: `Contém a fórmula completa da magia "${sp.name}" (${sp.circle}º círculo, ${sp.school}). Um Mago ou conjurador com grimório pode copiá-la investindo ${sp.copyHours}h e ${N.formatPo(sp.copyCostPo)} em tintas especiais.`,
          dcFind: scale.dcMed,
          tags: ["arcano"]
        };
      }

      if (kind === "pista") {
        const picked = N.pickWeighted(SPECIAL_PISTAS, r, ctxTags);
        return {
          kind: "pista",
          kindLabel: "Pista de Aventura",
          text: N.expand(picked ? picked.text : SPECIAL_PISTAS[0].text, {}, r, ctxTags),
          dcFind: scale.dcEasy,
          tags: N.collectTags(picked)
        };
      }

      const picked = N.pickWeighted(SPECIAL_SECRETS, r, ctxTags);
      return {
        kind: "segredo",
        kindLabel: "Segredo Local",
        text: N.expand(picked ? picked.text : SPECIAL_SECRETS[0].text, {}, r, ctxTags),
        dcFind: scale.dcMed,
        tags: N.collectTags(picked)
      };
    });

    ui.data = {
      seed: ui.seed,
      tier: ui.tier,
      theme: ui.theme,
      tierLabel: scale.shortLabel,
      bookTypeId: titleBlock.typeId,
      titleBlock,
      bindingBlock,
      languageBlock,
      summaryBlock,
      specialBlock
    };
    return ui.data;
  }

  // Helper público para integração com gen-loot.js (Lote 4)
  function rollQuickBook(opts) {
    const N = getNar();
    if (!N) return null;
    const o = opts || {};
    const prevTier = ui.tier;
    const prevTheme = ui.theme;
    const prevType = ui.bookTypeId;
    const prevData = ui.data;
    const prevSeed = ui.seed;

    ui.tier = o.tier || 1;
    ui.theme = o.theme || "aleatorio";
    ui.bookTypeId = "aleatorio";
    const result = generate({ seed: o.seed || N.makeSeed("LIVR"), keepLocked: false });

    ui.tier = prevTier;
    ui.theme = prevTheme;
    ui.bookTypeId = prevType;
    ui.data = prevData;
    ui.seed = prevSeed;
    return result;
  }

  /* --------------------------------------------------------------------------
     3. EXPORTAÇÃO DE TEXTO LIMPO & PAYLOAD DE ITEM
     -------------------------------------------------------------------------- */
  function buildPlainText() {
    const N = getNar();
    const d = ui.data;
    if (!d || !N) return "";
    return [
      `=== LIVRO / DOCUMENTO (${d.seed}) ===`,
      `${d.titleBlock.title} (${d.titleBlock.typeLabel})`,
      `Autor / Origem: ${d.titleBlock.author} | Valor: ${N.formatPo(d.bindingBlock.valuePo)} | Peso: ${d.bindingBlock.weightKg} kg`,
      ``,
      `ENCADERNAÇÃO: ${d.bindingBlock.material}, ${d.bindingBlock.condition}.`,
      `Detalhes táteis: ${d.bindingBlock.texture}; cheiro de ${d.bindingBlock.smell}; traz ${d.bindingBlock.mark}.`,
      `IDIOMA: ${d.languageBlock.language} (${d.languageBlock.note})`,
      ``,
      `RESUMO (PARA JOGADORES):`,
      d.summaryBlock.text,
      ``,
      `--- SEGREDO DO MESTRE — ACHADO ESPECIAL (${d.specialBlock.kindLabel}) ---`,
      d.specialBlock.text
    ].join("\n");
  }

  function buildPublicItemPayload(d) {
    return {
      name: `${d.titleBlock.title} (${d.titleBlock.typeLabel})`,
      category: "quest",
      subType: "book_document",
      qty: 1,
      weightKg: Number(d.bindingBlock.weightKg) || 0.8,
      valuePo: Number(d.bindingBlock.valuePo) || 25,
      desc: `Idioma: ${d.languageBlock.language}. Encadernação em ${d.bindingBlock.material}, ${d.bindingBlock.condition}. ${d.summaryBlock.text} [Ref: ${d.seed}]`
    };
  }

  /* --------------------------------------------------------------------------
     4. RENDER PRINCIPAL
     -------------------------------------------------------------------------- */
  function render(ctx) {
    const { container, hub, manager } = ctx;
    const N = getNar();
    if (!container || !N) return;

    if (!ui.data) {
      const shared = manager && typeof manager.getSharedContext === "function" ? manager.getSharedContext() : null;
      if (shared && shared.tierNum) ui.tier = shared.tierNum;
      generate({ keepLocked: false });
    }

    const d = ui.data;
    const locker = N.getLocker(GEN_ID);
    const favApi = N.favorites(FAV_KEY);
    const favItems = favApi.list();

    const extraControlsHtml = `
      <label class="la-nar-field">
        <span class="la-nar-field-lbl">Tipo de Obra</span>
        <select class="la-nar-select" id="sel-livr-type">
          <option value="aleatorio" ${ui.bookTypeId === "aleatorio" ? "selected" : ""}>Qualquer Tipo</option>
          ${BOOK_TYPES.map((b) => `
            <option value="${N.esc(b.id)}" ${ui.bookTypeId === b.id ? "selected" : ""}>${N.esc(b.label)}</option>
          `).join("")}
        </select>
      </label>`;

    const extraActionsHtml = `
      <button type="button" class="btn btn-gold btn-sm" id="btn-livr-loot" title="Enviar este livro ao Gerador de Loot">
        ${N.icon("coins", 14)} <span>+ Loot</span>
      </button>
      <button type="button" class="btn btn-emerald btn-sm" id="btn-livr-hero-bag" title="Adicionar este livro na Mochila do personagem ativo">
        ${N.icon("bag", 14)} <span>+ Mochila</span>
      </button>
      <button type="button" class="btn btn-ink btn-sm" id="btn-livr-hero-doc" title="Salvar como Documento na Crônica do personagem ativo">
        ${N.icon("quill", 14)} <span>+ Documentos</span>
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
          generateLabel: "Nova Obra",
          extraControlsHtml,
          extraActionsHtml
        })}

        ${N.renderFavoritesDrawer({
          open: ui.showFavs,
          title: "Livros & Documentos Salvos",
          items: favItems
        })}

        <div class="la-nar-section-banner player">
          <span>${N.icon("book", 15, "gold")} Descrição Visível para Jogadores</span>
          <span class="tabular-nums">${N.esc(N.formatPo(d.bindingBlock.valuePo))} • ${d.bindingBlock.weightKg} kg • ${N.esc(d.seed)}</span>
        </div>

        <div class="la-nar-grid">
          ${N.renderBlockCard({
            blockKey: "titleBlock",
            locked: locker.isLocked("titleBlock"),
            audience: "player",
            iconName: "book",
            title: "Título & Tipo",
            bodyHtml: `
              <div style="font-family:var(--la-font-display); font-size:1.05rem; font-weight:700; color:var(--la-wax-dark);">
                ${N.esc(d.titleBlock.title)}
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:0.3rem; margin-top:0.25rem;">
                <span class="badge badge-gold">${N.esc(d.titleBlock.typeLabel)}</span>
                <span class="badge badge-ink">Autor: ${N.esc(d.titleBlock.author)}</span>
              </div>`
          })}

          ${N.renderBlockCard({
            blockKey: "languageBlock",
            locked: locker.isLocked("languageBlock"),
            audience: "player",
            iconName: "codex",
            title: "Idioma & Legibilidade",
            bodyHtml: `
              <div><strong>${N.esc(d.languageBlock.language)}</strong></div>
              <div style="margin-top:0.2rem; font-size:0.9rem;">${N.esc(d.languageBlock.note)}</div>`
          })}

          ${N.renderBlockCard({
            blockKey: "bindingBlock",
            locked: locker.isLocked("bindingBlock"),
            audience: "player",
            iconName: "scroll",
            title: "Aparência da Encadernação",
            bodyHtml: `
              <div><strong>Material:</strong> ${N.esc(d.bindingBlock.material)}, ${N.esc(d.bindingBlock.condition)}.</div>
              <div style="margin-top:0.22rem; font-size:0.89rem;"><strong>Sensório:</strong> ${N.esc(d.bindingBlock.texture)}; cheiro de ${N.esc(d.bindingBlock.smell)}.</div>
              <div style="margin-top:0.22rem; font-size:0.89rem;"><strong>Marca distinta:</strong> ${N.esc(d.bindingBlock.mark)}.</div>`
          })}

          ${N.renderBlockCard({
            blockKey: "summaryBlock",
            locked: locker.isLocked("summaryBlock"),
            audience: "player",
            iconName: "quill",
            title: "Resumo do Conteúdo",
            bodyHtml: `<p style="margin:0;">${N.esc(d.summaryBlock.text)}</p>`
          })}
        </div>

        <div class="la-nar-section-banner gm">
          <span>${N.icon("eye", 15, "wax")} Segredo do Mestre — Achado Especial</span>
          <span class="tabular-nums">Investigação / Arcanismo CD ${d.specialBlock.dcFind}</span>
        </div>

        ${N.renderBlockCard({
          blockKey: "specialBlock",
          locked: locker.isLocked("specialBlock"),
          audience: "gm",
          iconName: d.specialBlock.kind === "magia" ? "magic" : "sparkle",
          title: `Achado Especial: ${d.specialBlock.kindLabel}`,
          bodyHtml: `
            <p style="margin:0;">${N.esc(d.specialBlock.text)}</p>
            ${d.specialBlock.spell ? `
              <div style="display:flex; flex-wrap:wrap; gap:0.3rem; margin-top:0.4rem;">
                <span class="badge badge-arcane">${N.esc(d.specialBlock.spell.name)}</span>
                <span class="badge badge-gold tabular-nums">${d.specialBlock.spell.circle}º Círculo</span>
                <span class="badge badge-ink tabular-nums">Cópia: ${d.specialBlock.spell.copyHours}h • ${N.esc(N.formatPo(d.specialBlock.spell.copyCostPo))}</span>
              </div>` : ""}`
        })}
      </div>`;

    const rerender = () => render(ctx);

    const selType = container.querySelector("#sel-livr-type");
    if (selType) {
      selType.onchange = () => {
        ui.bookTypeId = selType.value;
        generate({ keepLocked: true });
        rerender();
      };
    }

    N.bindControlBar(container, {
      onTierChange: (val) => {
        ui.tier = val;
        if (manager && typeof manager.setSharedContext === "function") manager.setSharedContext({ tierNum: val });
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
        if (hub) hub.playSfx("page");
        rerender();
      },
      onReroll: () => {
        generate({ keepLocked: true });
        if (hub) hub.playSfx("page");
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
          id: `livr_${d.seed}_${Date.now().toString(36)}`,
          genId: GEN_ID,
          title: d.titleBlock.title,
          seed: d.seed,
          summary: `${d.titleBlock.typeLabel} • ${d.languageBlock.language} • ${N.formatPo(d.bindingBlock.valuePo)}`,
          snapshot: JSON.parse(JSON.stringify(d))
        }, "livr");
        if (hub) {
          hub.playSfx("page");
          hub.toast("Obra salva nos favoritos da campanha.");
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
          ui.bookTypeId = ui.data.bookTypeId || "aleatorio";
          ui.showFavs = false;
          locker.clear();
          if (hub) hub.playSfx("page");
          rerender();
        }
      },
      onDelete: (id) => {
        favApi.remove(id);
        if (hub) hub.toast("Obra removida dos favoritos.");
        rerender();
      }
    });

    const bLoot = container.querySelector("#btn-livr-loot");
    if (bLoot && manager && typeof manager.sendToLoot === "function") {
      bLoot.onclick = () => {
        const payload = buildPublicItemPayload(d);
        manager.sendToLoot({
          entries: [{
            uid: `livr_${Date.now().toString(36)}`,
            included: true,
            kind: "book",
            name: payload.name,
            subtitle: `${d.languageBlock.language} • ${N.formatPo(payload.valuePo)} • ${payload.weightKg} kg`,
            desc: payload.desc,
            qty: 1,
            badge: d.titleBlock.typeLabel,
            badgeCls: "badge-gold",
            payload
          }],
          note: `Obra: ${d.titleBlock.title}`,
          openTab: true
        }, hub);
      };
    }

    const bBag = container.querySelector("#btn-livr-hero-bag");
    if (bBag) {
      bBag.onclick = () => N.sendItemToActiveHero(buildPublicItemPayload(d), hub);
    }

    const bDoc = container.querySelector("#btn-livr-hero-doc");
    if (bDoc) {
      bDoc.onclick = () => {
        N.sendChronicleEntryToActiveHero({
          kind: "document",
          title: `${d.titleBlock.title} (${d.titleBlock.typeLabel})`,
          author: d.titleBlock.author,
          body: `Idioma: ${d.languageBlock.language}. Encadernação: ${d.bindingBlock.material}, ${d.bindingBlock.condition}. Resumo: ${d.summaryBlock.text} [Ref: ${d.seed}]`
        }, hub);
      };
    }
  }

  const API = {
    VERSION: "8.3.0",
    GEN_ID,
    generate,
    rollQuickBook,
    getSavedCount: () => {
      const N = getNar();
      return N ? N.favorites(FAV_KEY).count() : 0;
    },
    render
  };

  global.LIVRO_ALMA_GEN_LIVROS = API;
  if (global.LIVRO_ALMA_MESTRE_GERADORES && typeof global.LIVRO_ALMA_MESTRE_GERADORES.registerGenerator === "function") {
    global.LIVRO_ALMA_MESTRE_GERADORES.registerGenerator(GEN_ID, API);
  }
})(window);
