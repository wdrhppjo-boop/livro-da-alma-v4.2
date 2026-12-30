/* ============================================================================
   LIVRO DA ALMA v8.3.0 — LOTE 3: IMPROVISO INSTANTÂNEO DE NPCs
   Arquivo: js/ui/mestre/geradores/gen-npcs.js
   Exportação Global: window.LIVRO_ALMA_GEN_NPCS
   Recursos:
     - Focado em leitura instantânea na mesa ao vivo
     - Blocos com Lock & Reroll: Nome Completo & Papel/Ocupação, Aparência
       Marcante (1 frase), Trejeito de Interpretação (voz, postura, mania),
       2 Falas Prontas no tom do personagem e Segredo Oculto (Mestre)
     - Sementes reproduzíveis (NPC-XXXX) + coerência por tags
     - Favoritos salvos em savedNpcs (lista nativa SCHEMA_VERSION 9) + Crônica
   ============================================================================ */

(function (global) {
  "use strict";

  const GEN_ID = "npcs";
  const FAV_KEY = "savedNpcs";

  /* --------------------------------------------------------------------------
     1. BANCOS DE PAPÉIS, APARÊNCIA, INTERPRETAÇÃO, FALAS E SEGREDOS
     -------------------------------------------------------------------------- */
  const SPECIES_FALLBACK = [
    { name: "Humano",    tags: ["urbano", "nobre", "maritimo", "fronteira", "submundo", "religioso"] },
    { name: "Anão",      tags: ["fronteira", "urbano", "nobre"] },
    { name: "Elfo",      tags: ["arcano", "nobre", "selvagem"] },
    { name: "Halfling",  tags: ["urbano", "submundo", "maritimo"] },
    { name: "Gnomo",     tags: ["arcano", "urbano"] },
    { name: "Draconato", tags: ["nobre", "fronteira", "religioso"] },
    { name: "Tiefling",  tags: ["submundo", "sombrio", "arcano"] },
    { name: "Orc",       tags: ["fronteira", "selvagem", "maritimo"] },
    { name: "Golias",    tags: ["fronteira", "selvagem"] },
    { name: "Aasimar",   tags: ["religioso", "nobre"] }
  ];

  const ROLES = [
    {
      id: "mercador",
      groupLabel: "Mercador / Artesão",
      titles: [
        ["Atravessador de Especiarias", "Atravessadora de Especiarias"],
        ["Mestre Relojoeiro", "Mestra Relojoeira"],
        ["Curtidor de Couro Fino", "Curtidora de Couro Fino"],
        ["Joalheiro de Balcão", "Joalheira de Balcão"],
        ["Ferreiro de Fechaduras", "Ferreira de Fechaduras"]
      ],
      tags: ["urbano", "nobre", "maritimo"],
      openers: [
        "Se tiver prata quente e pouca pressa, podemos conversar como gente civilizada.",
        "Olhar não custa nada, mas quebrar custa o dobro do preço da tabela."
      ],
      pressures: [
        "Não me ameace no meu próprio balcão — eu conheço cada guarda deste quarteirão pelo primeiro nome.",
        "Baixa esse tom e diz logo o que precisa; se for sigiloso, o preço sobe trinta por cento."
      ]
    },
    {
      id: "guarda",
      groupLabel: "Guarda / Soldado",
      titles: [
        ["Cabo da Ronda Noturna", "Cabo da Ronda Noturna"],
        ["Sentinela do Portão Velho", "Sentinela do Portão Velho"],
        ["Batedor Veterano de Estrada", "Batedora Veterana de Estrada"],
        ["Fiscal de Docas", "Fiscal de Docas"],
        ["Escolta Particular", "Escolta Particular"]
      ],
      tags: ["urbano", "fronteira", "maritimo"],
      openers: [
        "Mãos à vista e armas na bainha — meu turno termina em uma hora e não quero papelada hoje.",
        "Documentos em ordem? Ótimo. Agora me diga o que trouxe estranhos armados por este caminho."
      ],
      pressures: [
        "Já vi gente mais valente que vocês acabar no tronco antes do nascer do sol. Pensem bem.",
        "Se isso der problema para o meu sargento, eu nunca vi vocês e vocês nunca falaram comigo."
      ]
    },
    {
      id: "erudito",
      groupLabel: "Erudito / Arcano",
      titles: [
        ["Copista de Pergaminhos", "Copista de Pergaminhos"],
        ["Cartógrafo Independente", "Cartógrafa Independente"],
        ["Botânico de Beco", "Botânica de Beco"],
        ["Aprendiz Dispensado da Torre", "Aprendiz Dispensada da Torre"],
        ["Avaliador de Antiguidades", "Avaliadora de Antiguidades"]
      ],
      tags: ["arcano", "nobre", "urbano"],
      openers: [
        "Por favor, não encoste nas pilhas da esquerda — levei três semanas para catalogar aquele pó.",
        "Interessante... faz anos que ninguém me faz uma pergunta que não envolva poção de amor ou imposto."
      ],
      pressures: [
        "A ignorância tem pressa, mas a verdade exige método. Me dê cinco minutos ou procure um charlatão.",
        "Eu sei exatamente o que isso significa, mas responder de graça seria irresponsabilidade acadêmica."
      ]
    },
    {
      id: "submundo",
      groupLabel: "Submundo / Informante",
      titles: [
        ["Corretor de Favores", "Corretora de Favores"],
        ["Abridor de Trancas Aposentado", "Abridora de Trancas Aposentada"],
        ["Agenciador de Apostas", "Agenciadora de Apostas"],
        ["Mensageiro sem Bandeira", "Mensageira sem Bandeira"],
        ["Receptador de Cargas Perdidas", "Receptadora de Cargas Perdidas"]
      ],
      tags: ["submundo", "sombrio", "maritimo", "urbano"],
      openers: [
        "Senta aí sem olhar muito para a porta. Quem mandou vocês procurarem por mim?",
        "Eu não vendo segredos — eu alugo silêncio. Qual dos dois vocês vieram pagar?"
      ],
      pressures: [
        "Se eu sumir hoje, tem três envelopes selados que chegam na mesa do magistrado amanhã cedo.",
        "Negócio é negócio. Vocês querem o nome? Então escolham o que vão dever à minha gente."
      ]
    },
    {
      id: "nobre",
      groupLabel: "Nobre / Diplomata",
      titles: [
        ["Secretário de Casa Nobre", "Secretária de Casa Nobre"],
        ["Herdeiro Secundário Entediado", "Herdeira Secundária Entediada"],
        ["Magistrado de Pequenas Causas", "Magistrada de Pequenas Causas"],
        ["Curador de Leilões", "Curadora de Leilões"],
        ["Emissário de Passagem", "Emissária de Passagem"]
      ],
      tags: ["nobre", "urbano", "religioso"],
      openers: [
        "Perdoem minha franqueza, mas o cheiro de estrada nas botas de vocês é quase... pitoresco.",
        "Tenho exatamente quatro minutos antes do chá oficial. Sejam brilhantes ou sejam breves."
      ],
      pressures: [
        "Uma palavra minha fecha as hospedagens desta cidade para o seu grupo. Vamos negociar com elegância?",
        "Não confunda cortesia com fraqueza. Eu sobrevivi a três conselhos de família sem levantar uma espada."
      ]
    },
    {
      id: "viajante",
      groupLabel: "Viajante / Ermos",
      titles: [
        ["Guia de Caravanas", "Guia de Caravanas"],
        ["Caçador de Rastos", "Caçadora de Rastos"],
        ["Barqueiro de Nevoeiro", "Barqueira de Nevoeiro"],
        ["Curandeiro Itinerante", "Curandeira Itinerante"],
        ["Tropeiro de Fronteira", "Tropeira de Fronteira"]
      ],
      tags: ["selvagem", "fronteira", "maritimo"],
      openers: [
        "Cheguem perto do fogo antes que o vento vire; estrada de noite não perdoa quem economiza lenha.",
        "Pelo barro nas suas capas, vocês vieram do norte. A ponte velha ainda está de pé?"
      ],
      pressures: [
        "Eu levo vocês até a borda da mata, mas dali para frente cada passo custa o dobro em ouro adiantado.",
        "Ouçam o silêncio dos pássaros — parem de discutir e olhem para as árvores."
      ]
    },
    {
      id: "religioso",
      groupLabel: "Clérigo / Devoto",
      titles: [
        ["Zelador do Campanário", "Zeladora do Campanário"],
        ["Coveiro Filósofo", "Coveira Filósofa"],
        ["Escriba de Votos", "Escriba de Votos"],
        ["Médico de Albergue", "Médica de Albergue"],
        ["Peregrino de Sineta", "Peregrina de Sineta"]
      ],
      tags: ["religioso", "sombrio", "urbano"],
      openers: [
        "Que a chama firme guarde seus passos. Vieram buscar abrigo, cura ou confissão?",
        "Os vivos fazem barulho demais por coisas pequenas; sente-se e me diga o que realmente o aflige."
      ],
      pressures: [
        "Meu juramento me obriga a ajudar feridos, não a encobrir crimes. Escolha bem suas próximas palavras.",
        "Já fechei os olhos de muita gente orgulhosa. Não deixe sua teimosia custar caro aos seus amigos."
      ]
    }
  ];

  const APPEARANCES = [
    { text: "Usa um casaco remendado com botões de latão desiguais e tem uma mecha branca bem acima da testa.", tags: ["urbano", "fronteira", "submundo"] },
    { text: "Carrega óculos presos por uma correntinha de cobre e tem os dedos permanentemente manchados de tinta azul.", tags: ["arcano", "urbano", "nobre"] },
    { text: "Tem ombros largos, cicatriz antiga no queixo e um brinco de argola gasto pelo sal do mar.", tags: ["maritimo", "fronteira", "submundo"] },
    { text: "Veste roupas impecáveis de corte austero, mas com as solas das botas cobertas de lama fresca.", tags: ["nobre", "sombrio", "urbano"] },
    { text: "Mantém um xale grosso sempre ajustado ao pescoço e olhos atentos que avaliam cada saída do cômodo.", tags: ["submundo", "sombrio", "religioso"] },
    { text: "Exibe mãos calejadas, um colar de contas de madeira polida e sorriso fácil que não chega aos olhos.", tags: ["selvagem", "religioso", "fronteira"] },
    { text: "É magro e ágil, com uma pena atrás da orelha e um molho barulhento de chaves preso ao cinto.", tags: ["urbano", "arcano", "maritimo"] },
    { text: "Tem postura ereta demais, cabelo preso em trança apertada e um broche de prata levemente torto.", tags: ["nobre", "religioso", "fronteira"] }
  ];

  const VOICES = [
    "Fala baixo e pausado, obrigando quem ouve a se inclinar para perto.",
    "Voz rouca e apressada, engolindo finais de frases como se estivesse sempre atrasado.",
    "Tom caloroso e teatral, enfatizando adjetivos como um contador de histórias.",
    "Fala seca, direta e sem floreios, respondendo perguntas longas com frases curtas.",
    "Voz melodiosa e controlada, quase nunca altera o volume mesmo quando irritado.",
    "Sussurra nomes importantes olhando de soslaio, mas ri alto de piadas simples."
  ];

  const POSTURES = [
    "Inclina a cabeça de lado sempre que desconfia de alguém.",
    "Mantém os braços cruzados com os polegares encaixados no cinto.",
    "Apoia o peso em uma perna só e gira uma moeda ou anel entre os dedos.",
    "Fica rígido e alerta, sempre de costas para a parede mais próxima.",
    "Gesticula amplamente com as mãos abertas enquanto fala, mas esconde os pulsos.",
    "Anota palavras soltas num caderninho gasto ou limpa constantemente as mãos num pano."
  ];

  const MANIAS = [
    "Repete a última palavra de quem fala antes de responder.",
    "Cheira discretamente bebidas e papéis antes de aceitar qualquer coisa.",
    "Bate duas vezes com os nós dos dedos na madeira quando menciona azar ou morte.",
    "Corrige datas, pesos em kg e valores em moedas com precisão obsessiva.",
    "Mastiga um graveto de cravo ou raiz seca enquanto pensa.",
    "Chama todo desconhecido de 'viajante' ou 'sócio' até confiar no nome real."
  ];

  const SECRETS = [
    { text: "Está escondendo uma dívida pesada com a #faccao# e venderia informações sobre o grupo se oferecessem perdão da dívida.", tags: ["submundo", "urbano", "maritimo"] },
    { text: "Testemunhou recentemente um crime em #local#, mas tem medo de falar por causa de ameaças contra sua família.", tags: ["urbano", "sombrio", "fronteira"] },
    { text: "Não é quem afirma ser: usa documentos falsos para escapar de um passado ligado à nobreza ou a uma ordem desfeita.", tags: ["nobre", "religioso", "submundo"] },
    { text: "Guarda em segredo um objeto ou documento roubado e procura desesperadamente alguém confiável para tirá-lo da cidade.", tags: ["arcano", "maritimo", "submundo"] },
    { text: "Sofre de uma maldição menor ou doença silenciosa e está disposto a oferecer favores raros em troca de um remédio específico.", tags: ["sombrio", "religioso", "selvagem"] },
    { text: "Trabalha secretamente como informante de uma facção rival, mas pode mudar de lado se o grupo apelar para seu orgulho ou bolso.", tags: ["nobre", "urbano", "arcano"] }
  ];

  /* --------------------------------------------------------------------------
     2. ESTADO & GERAÇÃO DETERMINÍSTICA COM LOCK & REROLL
     -------------------------------------------------------------------------- */
  const ui = {
    seed: "",
    tier: 1,
    theme: "aleatorio",
    roleId: "aleatorio",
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
      ui.seed = N.normalizeSeed(o.seed, "NPC");
      ui.rerollNonce = 0;
    } else if (!keepLocked || !ui.seed) {
      ui.seed = N.makeSeed("NPC");
      ui.rerollNonce = 0;
    } else {
      ui.rerollNonce += 1;
    }

    const baseRng = N.createRng(keepLocked && ui.rerollNonce > 0 ? `${ui.seed}#R${ui.rerollNonce}` : ui.seed);
    const scale = N.LEXICON.getTierScale(ui.tier);
    const baseThemeTags = themeTagsFromId(ui.theme);
    const lockedTags = keepLocked ? locker.extractLockedTags(prev) : [];
    let ctxTags = N.collectTags(baseThemeTags, lockedTags);

    // 1. Identidade: Nome, Espécie, Papel & Vínculo
    const identityBlock = locker.resolveBlock("identityBlock", prev, () => {
      const r = baseRng.fork("id");
      const forcedRole = ui.roleId !== "aleatorio" ? ROLES.find((x) => x.id === ui.roleId) : null;
      const roleObj = forcedRole || N.pickWeighted(ROLES, r, ctxTags);
      const localTags = N.collectTags(ctxTags, roleObj);
      const nameObj = N.LEXICON.buildName(r, localTags);
      const sp = N.pickWeighted(SPECIES_FALLBACK, r, localTags);
      const faction = N.pickWeighted(N.LEXICON.FACTIONS, r, localTags);
      const titlePair = r.pick(roleObj.titles);
      const occupation = Array.isArray(titlePair)
        ? (nameObj.gender === "f" ? titlePair[1] : titlePair[0])
        : String(titlePair || "Viajante");
      return {
        name: nameObj.full,
        species: sp ? sp.name : "Humano",
        roleId: roleObj.id,
        roleGroup: roleObj.groupLabel,
        occupation,
        affiliation: faction ? faction.name : "Independente",
        tags: N.collectTags(roleObj, nameObj, sp, faction)
      };
    });
    const roleRef = ROLES.find((x) => x.id === identityBlock.roleId) || ROLES[0];
    ctxTags = N.collectTags(ctxTags, identityBlock);

    // 2. Aparência Marcante (1 frase)
    const appearanceBlock = locker.resolveBlock("appearanceBlock", prev, () => {
      const r = baseRng.fork("app");
      const picked = N.pickWeighted(APPEARANCES, r, ctxTags);
      return {
        text: picked ? picked.text : "Rosto expressivo e roupas práticas de viagem.",
        tags: N.collectTags(picked)
      };
    });

    // 3. Trejeito de Interpretação (Voz, Postura e Mania)
    const mannerismBlock = locker.resolveBlock("mannerismBlock", prev, () => {
      const r = baseRng.fork("man");
      return {
        voice: r.pick(VOICES),
        posture: r.pick(POSTURES),
        mania: r.pick(MANIAS),
        tags: []
      };
    });

    // 4. 2 Falas Prontas no Tom do Personagem
    const quotesBlock = locker.resolveBlock("quotesBlock", prev, () => {
      const r = baseRng.fork("qte");
      return {
        opener: r.pick(roleRef.openers),
        pressure: r.pick(roleRef.pressures),
        tags: []
      };
    });

    // 5. Segredo Oculto (Segredo do Mestre)
    const secretBlock = locker.resolveBlock("secretBlock", prev, () => {
      const r = baseRng.fork("sec");
      const raw = N.pickWeighted(SECRETS, r, ctxTags);
      const text = N.expand(raw ? raw.text : SECRETS[0].text, {}, r, ctxTags);
      return {
        text,
        dcInsight: scale.dcMed,
        tags: N.collectTags(raw)
      };
    });

    ui.data = {
      seed: ui.seed,
      tier: ui.tier,
      theme: ui.theme,
      roleId: identityBlock.roleId,
      identityBlock,
      appearanceBlock,
      mannerismBlock,
      quotesBlock,
      secretBlock
    };
    return ui.data;
  }

  /* --------------------------------------------------------------------------
     3. TEXTO LIMPO
     -------------------------------------------------------------------------- */
  function buildPlainText() {
    const d = ui.data;
    if (!d) return "";
    return [
      `=== NPC INSTANTÂNEO (${d.seed}) ===`,
      `${d.identityBlock.name} — ${d.identityBlock.species}, ${d.identityBlock.occupation} (${d.identityBlock.affiliation})`,
      `Aparência: ${d.appearanceBlock.text}`,
      ``,
      `[INTERPRETAÇÃO PARA O MESTRE]`,
      `Voz: ${d.mannerismBlock.voice}`,
      `Postura: ${d.mannerismBlock.posture}`,
      `Mania: ${d.mannerismBlock.mania}`,
      ``,
      `[FALAS PRONTAS]`,
      `Abertura: "${d.quotesBlock.opener}"`,
      `Sob pressão: "${d.quotesBlock.pressure}"`,
      ``,
      `[SEGREDO OCULTO — Intuição / Persuasão CD ${d.secretBlock.dcInsight}]`,
      d.secretBlock.text
    ].join("\n");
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
    const favItems = favApi.list().filter((x) => x && x.genId === GEN_ID);

    const extraControlsHtml = `
      <label class="la-nar-field">
        <span class="la-nar-field-lbl">Papel / Arquétipo</span>
        <select class="la-nar-select" id="sel-npc-role">
          <option value="aleatorio" ${ui.roleId === "aleatorio" ? "selected" : ""}>Qualquer Papel</option>
          ${ROLES.map((r) => `
            <option value="${N.esc(r.id)}" ${ui.roleId === r.id ? "selected" : ""}>${N.esc(r.groupLabel)}</option>
          `).join("")}
        </select>
      </label>`;

    const extraActionsHtml = `
      <button type="button" class="btn btn-ink btn-sm" id="btn-npc-send-hero" title="Registrar este NPC como contato conhecido na Crônica do personagem ativo">
        ${N.icon("send", 14)} <span>+ Contato na Crônica</span>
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
          generateLabel: "Novo NPC",
          extraControlsHtml,
          extraActionsHtml
        })}

        ${N.renderFavoritesDrawer({
          open: ui.showFavs,
          title: "NPCs Salvos na Campanha",
          items: favItems
        })}

        <div class="la-nar-section-banner player">
          <span>${N.icon("npc", 15, "gold")} Presença em Cena (Visível aos Jogadores)</span>
          <span class="tabular-nums">${N.esc(d.identityBlock.species)} • ${N.esc(d.seed)}</span>
        </div>

        <div class="la-nar-grid">
          ${N.renderBlockCard({
            blockKey: "identityBlock",
            locked: locker.isLocked("identityBlock"),
            audience: "player",
            iconName: "npc",
            title: "Nome & Ocupação",
            bodyHtml: `
              <div style="font-family:var(--la-font-display); font-size:1.1rem; font-weight:700; color:var(--la-wax-dark);">
                ${N.esc(d.identityBlock.name)}
              </div>
              <div style="margin-top:0.2rem; font-weight:600;">${N.esc(d.identityBlock.occupation)}</div>
              <div style="display:flex; flex-wrap:wrap; gap:0.3rem; margin-top:0.28rem;">
                <span class="badge badge-gold">${N.esc(d.identityBlock.species)}</span>
                <span class="badge badge-ink">${N.esc(d.identityBlock.affiliation)}</span>
              </div>`
          })}

          ${N.renderBlockCard({
            blockKey: "appearanceBlock",
            locked: locker.isLocked("appearanceBlock"),
            audience: "player",
            iconName: "eye",
            title: "Aparência Marcante (1 Frase)",
            bodyHtml: `<p style="margin:0;">${N.esc(d.appearanceBlock.text)}</p>`
          })}
        </div>

        <div class="la-nar-section-banner gm">
          <span>${N.icon("quill", 15, "wax")} Guia Rápido de Interpretação &amp; Segredo do Mestre</span>
          <span class="tabular-nums">Intuição CD ${d.secretBlock.dcInsight}</span>
        </div>

        <div class="la-nar-grid">
          ${N.renderBlockCard({
            blockKey: "mannerismBlock",
            locked: locker.isLocked("mannerismBlock"),
            audience: "neutral",
            iconName: "sparkle",
            title: "Trejeito de Interpretação",
            bodyHtml: `
              <div style="display:flex; flex-direction:column; gap:0.28rem; font-size:0.92rem;">
                <div><strong>Voz:</strong> ${N.esc(d.mannerismBlock.voice)}</div>
                <div><strong>Postura:</strong> ${N.esc(d.mannerismBlock.posture)}</div>
                <div><strong>Mania:</strong> ${N.esc(d.mannerismBlock.mania)}</div>
              </div>`
          })}

          ${N.renderBlockCard({
            blockKey: "quotesBlock",
            locked: locker.isLocked("quotesBlock"),
            audience: "neutral",
            iconName: "scroll",
            title: "2 Falas Prontas no Tom",
            bodyHtml: `
              <div style="display:flex; flex-direction:column; gap:0.42rem;">
                <div style="padding:0.38rem 0.5rem; border-left:3px solid var(--la-gold); background:var(--la-vital-bg); font-style:italic;">
                  <div class="la-nar-field-lbl" style="font-style:normal;">Abertura</div>
                  "${N.esc(d.quotesBlock.opener)}"
                </div>
                <div style="padding:0.38rem 0.5rem; border-left:3px solid var(--la-wax); background:color-mix(in srgb, var(--la-wax) 10%, var(--la-vital-bg)); font-style:italic;">
                  <div class="la-nar-field-lbl" style="font-style:normal;">Sob Pressão / Negociação</div>
                  "${N.esc(d.quotesBlock.pressure)}"
                </div>
              </div>`
          })}
        </div>

        ${N.renderBlockCard({
          blockKey: "secretBlock",
          locked: locker.isLocked("secretBlock"),
          audience: "gm",
          iconName: "warning",
          title: "Segredo Oculto",
          bodyHtml: `<p style="margin:0;">${N.esc(d.secretBlock.text)}</p>`
        })}
      </div>`;

    const rerender = () => render(ctx);

    const selRole = container.querySelector("#sel-npc-role");
    if (selRole) {
      selRole.onchange = () => {
        ui.roleId = selRole.value;
        locker.unlock("identityBlock");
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
          id: `npc_${d.seed}_${Date.now().toString(36)}`,
          genId: GEN_ID,
          title: `${d.identityBlock.name} (${d.identityBlock.occupation})`,
          seed: d.seed,
          summary: `${d.identityBlock.species} • ${d.identityBlock.affiliation}`,
          snapshot: JSON.parse(JSON.stringify(d))
        }, "npc");
        if (hub) {
          hub.playSfx("page");
          hub.toast("NPC salvo nos favoritos da campanha.");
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
          ui.roleId = ui.data.roleId || "aleatorio";
          ui.showFavs = false;
          locker.clear();
          if (hub) hub.playSfx("page");
          rerender();
        }
      },
      onDelete: (id) => {
        favApi.remove(id);
        if (hub) hub.toast("NPC removido dos favoritos.");
        rerender();
      }
    });

    const bSend = container.querySelector("#btn-npc-send-hero");
    if (bSend) {
      bSend.onclick = () => {
        N.sendChronicleEntryToActiveHero({
          kind: "timeline",
          title: `Contato: ${d.identityBlock.name} (${d.identityBlock.occupation})`,
          meta: `${d.identityBlock.species} • ${d.identityBlock.affiliation}`,
          summary: `${d.appearanceBlock.text} [Ref: ${d.seed}]`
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
      if (!N) return 0;
      return N.favorites(FAV_KEY).list().filter((x) => x && x.genId === GEN_ID).length;
    },
    render
  };

  global.LIVRO_ALMA_GEN_NPCS = API;
  if (global.LIVRO_ALMA_MESTRE_GERADORES && typeof global.LIVRO_ALMA_MESTRE_GERADORES.registerGenerator === "function") {
    global.LIVRO_ALMA_MESTRE_GERADORES.registerGenerator(GEN_ID, API);
  }
})(window);
