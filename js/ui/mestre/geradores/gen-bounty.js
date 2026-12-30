/* ============================================================================
   LIVRO DA ALMA v8.3.0 — LOTE 2: GERADOR DE QUADRO DE MISSÕES (BOUNTY BOARD)
   Arquivo: js/ui/mestre/geradores/gen-bounty.js
   Exportação Global: window.LIVRO_ALMA_GEN_BOUNTY
   Recursos:
     - Sementes reproduzíveis (BNTY-XXXX) + coerência por tags via LIVRO_ALMA_NARRATIVE
     - Lock & Reroll individual em cada bloco (Título, Contratante, Local/Prazo,
       Pagamento, Perigo Anunciado e Perigo Real)
     - Separação clara: Texto para Jogadores vs. Segredo do Mestre
     - Modo Cartaz / Imprimir em pergaminho exibindo APENAS informações públicas
     - Favoritos salvos na campanha (savedQuests, SCHEMA_VERSION 9) + envio à Crônica
   ============================================================================ */

(function (global) {
  "use strict";

  const GEN_ID = "bounty";
  const FAV_KEY = "savedQuests";

  /* --------------------------------------------------------------------------
     1. BANCOS TEMÁTICOS COM TAGS & PESOS (COERÊNCIA NARRATIVA)
     -------------------------------------------------------------------------- */
  const CONTRACT_TEMPLATES = [
    { id: "c_escolta",   label: "Escolta de Carga Selada",      tpl: "Escolta Urgente: #alvo_carga# até #local#",              tags: ["urbano", "nobre", "maritimo", "fronteira"], weight: 1.3 },
    { id: "c_captura",   label: "Procura-se Vivo ou Morto",     tpl: "Mandado de Captura: #alvo_criminoso#",                   tags: ["submundo", "urbano", "fronteira"],          weight: 1.3 },
    { id: "c_limpeza",   label: "Expurgo de Ameaça",            tpl: "Expurgo Imediato em #local#: #alvo_criatura#",           tags: ["selvagem", "sombrio", "fronteira"],         weight: 1.3 },
    { id: "c_resgate",   label: "Busca e Resgate",              tpl: "Desaparecimento no Setor de #local#",                    tags: ["sombrio", "maritimo", "selvagem", "urbano"], weight: 1.2 },
    { id: "c_reliquia",  label: "Recuperação de Relíquia",      tpl: "Recuperação Sigilosa: #alvo_reliquia#",                  tags: ["arcano", "religioso", "nobre"],             weight: 1.2 },
    { id: "c_sabotagem", label: "Neutralização de Operação",    tpl: "Contrato de Contenção: #alvo_operacao#",                 tags: ["submundo", "maritimo", "nobre"],            weight: 1.1 },
    { id: "c_pesquisa",  label: "Expedição de Coleta",          tpl: "Amostra Rara Requisitada em #local#",                    tags: ["arcano", "selvagem", "maritimo"],           weight: 1.1 },
    { id: "c_vigilia",   label: "Vigília Noturna",              tpl: "Guarda de Três Noites em #local#",                       tags: ["religioso", "sombrio", "nobre", "urbano"],  weight: 1.0 }
  ];

  const GRAMMAR = {
    alvo_carga: [
      { text: "três arcas lacradas com cera de chumbo", tags: ["submundo", "arcano", "maritimo"] },
      { text: "um relicário de prata escurecida",       tags: ["religioso", "nobre", "sombrio"] },
      { text: "o carro-forte da guilda de ourives",     tags: ["urbano", "nobre"] },
      { text: "uma gaiola forrada de ferro frio",       tags: ["arcano", "selvagem", "sombrio"] },
      { text: "barris de reagente alquímico instável",  tags: ["arcano", "urbano", "maritimo"] }
    ],
    alvo_criminoso: [
      { text: "o falsário conhecido como 'Mão de Cera'",    tags: ["submundo", "urbano"] },
      { text: "o desertor que saqueou o paiol do forte",    tags: ["fronteira", "urbano"] },
      { text: "a contrabandista do cais de neblina",        tags: ["maritimo", "submundo"] },
      { text: "o apóstata ladrão de tomos proibidos",       tags: ["arcano", "religioso", "sombrio"] },
      { text: "o líder da quadrilha das estradas baixas",   tags: ["fronteira", "selvagem"] }
    ],
    alvo_criatura: [
      { text: "matilha anormal que ronda o poço",          tags: ["selvagem", "fronteira"] },
      { text: "enxame de carniçais sob as galerias",       tags: ["sombrio", "urbano", "submundo"] },
      { text: "fera anfíbia que afunda barcaças",          tags: ["maritimo", "selvagem"] },
      { text: "autômatos desgovernados da oficina antiga", tags: ["arcano", "urbano"] },
      { text: "vultos que apagam as lanternas da vigília", tags: ["sombrio", "religioso"] }
    ],
    alvo_reliquia: [
      { text: "o Astrolábio de Bronze Quebrado",           tags: ["arcano", "maritimo"] },
      { text: "o Cálice do Primeiro Voto",                 tags: ["religioso", "nobre"] },
      { text: "o Sinete Perdido da Casa Montalvo",         tags: ["nobre", "urbano"] },
      { text: "o Grimório de Cinzas do Arquivista",        tags: ["arcano", "sombrio"] },
      { text: "a Bússola de Osso dos Navegadores",         tags: ["maritimo", "sombrio"] }
    ],
    alvo_operacao: [
      { text: "o leilão clandestino de peças roubadas",    tags: ["submundo", "nobre"] },
      { text: "o pedágio ilegal no desfiladeiro",          tags: ["fronteira", "selvagem"] },
      { text: "o desvio de cargas no cais norte",          tags: ["maritimo", "submundo"] },
      { text: "a destilaria ilícita de tônico adulterado", tags: ["urbano", "submundo"] }
    ]
  };

  const PATRON_ROLES = [
    { role: "Comissário de Guilda",           contact: "Escritório atrás da Casa da Balança",   tags: ["urbano", "nobre"],         weight: 1.2 },
    { role: "Capitã do Porto",                contact: "Torre do Farol no Cais Principal",      tags: ["maritimo", "urbano"],      weight: 1.2 },
    { role: "Arquivista Sênior",              contact: "Ala fechada da Biblioteca da Torre",    tags: ["arcano", "nobre"],         weight: 1.2 },
    { role: "Inquisidor da Vigília",          contact: "Sacristia do Campanário ao entardecer", tags: ["religioso", "sombrio"],    weight: 1.1 },
    { role: "Intermediária sem Brasão",       contact: "Mesa do fundo na taverna do beco",      tags: ["submundo", "urbano"],      weight: 1.3 },
    { role: "Sargento da Patrulha de Divisa", contact: "Posto avançado junto ao portão norte",  tags: ["fronteira", "selvagem"],   weight: 1.2 },
    { role: "Herdeira de Casa Mercantil",     contact: "Pátio interno mediante senha lacrada",  tags: ["nobre", "urbano"],         weight: 1.1 },
    { role: "Guardião do Círculo Natural",    contact: "Clareira das pedras cobertas de musgo", tags: ["selvagem", "religioso"],   weight: 1.0 },
    { role: "Mestre Armador",                 contact: "Estaleiro seco próximo às comportas",   tags: ["maritimo", "fronteira"],   weight: 1.1 },
    { role: "Colecionador Excêntrico",        contact: "Sobrado de janelas vedadas com cortina", tags: ["arcano", "sombrio", "nobre"], weight: 1.1 }
  ];

  const PAYMENT_EXTRAS = [
    { text: "Salvo-conduto assinado válido por 30 dias em toda a jurisdição.", tags: ["nobre", "urbano", "maritimo"] },
    { text: "Direito de ficar com qualquer espólio secundário não listado no manifesto.", tags: ["submundo", "fronteira", "selvagem"] },
    { text: "1 favor formal da facção (equivalente a abrigo, transporte ou audiência).", tags: ["nobre", "submundo", "religioso"] },
    { text: "Acesso livre por 1 semana aos arquivos restritos e reagentes básicos.", tags: ["arcano", "religioso"] },
    { text: "Título honorário local de 'Defensor da Rota' com desconto de 15% em estalagens.", tags: ["urbano", "fronteira", "maritimo"] },
    { text: "2 poções de cura (2d4+2 PV) entregues como adiantamento de viagem.", tags: ["selvagem", "fronteira", "religioso"] },
    { text: "Mapa anotado com atalhos seguros e pontos de água potável da região.", tags: ["selvagem", "maritimo", "fronteira"] },
    { text: "Quitação de pequenas dívidas ou perdão de uma infração menor na cidade.", tags: ["submundo", "urbano"] }
  ];

  const DEADLINES = [
    { label: "48 horas a partir do nascer do sol",    consequence: "Após o prazo, a janela de maré fecha e o alvo some sem deixar rastros.", tags: ["maritimo", "submundo", "urbano"] },
    { label: "Antes da próxima lua nova (4 dias)",    consequence: "Se atrasarem, o ritual ou a transação secreta já terá sido concluída.",   tags: ["sombrio", "arcano", "religioso"] },
    { label: "Até o toque do sino da meia-noite de amanhã", consequence: "O pagamento cai pela metade se o contrato atrasar mais de um dia.", tags: ["urbano", "nobre", "submundo"] },
    { label: "7 dias de marcha (ida e volta)",        consequence: "A neve/tempestade sazonal bloqueará a passagem se demorarem demais.",    tags: ["fronteira", "selvagem"] },
    { label: "3 noites consecutivas sem abandono",    consequence: "Qualquer falha na vigília anula o bônus prometido pelo contratante.",    tags: ["religioso", "sombrio", "nobre"] },
    { label: "Antes do embarque da caravana (3 dias)", consequence: "A carga partirá sem proteção e o contratante contratará rivais.",       tags: ["urbano", "maritimo", "fronteira"] }
  ];

  const ANNOUNCED_DANGERS = [
    { text: "Relatos de saqueadores desorganizados armados com bestas curtas e armadilhas simples de corda.", tags: ["fronteira", "urbano", "submundo"] },
    { text: "Feras territoriais agitadas pela seca recente — ataque esperado apenas à noite.", tags: ["selvagem", "fronteira"] },
    { text: "Estrutura antiga com piso instável, mofo denso e possíveis guardiões enferrujados.", tags: ["arcano", "sombrio", "religioso"] },
    { text: "Contrabandistas armados com adagas e barcos rápidos, evitando confronto aberto com a guarda.", tags: ["maritimo", "submundo"] },
    { text: "Suposto culto amador realizando reuniões barulhentas e intimidando moradores vizinhos.", tags: ["sombrio", "urbano", "religioso"] },
    { text: "Mercenários contratados por uma casa rival tentando atrasar a entrega sem derramamento de sangue.", tags: ["nobre", "urbano"] },
    { text: "Anomalia mágica menor causando faíscas, névoa fria e desorientação em bússolas comuns.", tags: ["arcano", "maritimo"] },
    { text: "Bandido solitário refugiado nas ruínas, possivelmente ferido e sem suprimentos.", tags: ["submundo", "fronteira", "selvagem"] }
  ];

  const REAL_DANGERS = [
    { text: "O próprio contratante omitiu que a carga é roubada: os 'saqueadores' são na verdade batedores legítimos tentando reaver o que lhes pertence.", tags: ["nobre", "submundo", "urbano"] },
    { text: "A ameaça principal não é uma fera comum, mas um predador inteligente que usa iscas sonoras para atrair grupos pequenos para terreno alagado.", tags: ["selvagem", "maritimo", "fronteira"] },
    { text: "O alvo já foi rendido por uma terceira facção que preparou uma emboscada dupla usando um informante infiltrado perto do quadro de avisos.", tags: ["submundo", "urbano", "maritimo"] },
    { text: "O local abriga um selo arcano rachado; qualquer combate barulhento ou magia de 2º círculo ou superior desperta um guardião dormente.", tags: ["arcano", "sombrio", "religioso"] },
    { text: "A 'vítima' ou 'fugitivo' não quer ser resgatada/capturada porque possui provas comprometedoras contra o contratante e oferecerá um contracontrato.", tags: ["nobre", "submundo", "religioso"] },
    { text: "Uma névoa tóxica acumula nas partes baixas (TR CON conforme patamar ou nível de Exaustão); os inimigos locais já usam panos tratados com vinagre.", tags: ["sombrio", "maritimo", "fronteira"] },
    { text: "Um grupo rival de aventureiros pegou o mesmo serviço sem saber e chegará ao objetivo no momento mais tenso, criando disputa direta ou aliança frágil.", tags: ["urbano", "fronteira", "nobre"] },
    { text: "O objeto procurado está vivo ou senciente em grau mínimo e tenta manipular quem o segura para ser levado a um destino diferente do combinado.", tags: ["arcano", "sombrio", "religioso"] }
  ];

  /* --------------------------------------------------------------------------
     2. ESTADO DE SESSÃO & GERAÇÃO DETERMINÍSTICA COM LOCK & REROLL
     -------------------------------------------------------------------------- */
  const ui = {
    seed: "",
    tier: 1,
    theme: "aleatorio",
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
      ui.seed = N.normalizeSeed(o.seed, "BNTY");
      ui.rerollNonce = 0;
    } else if (!keepLocked || !ui.seed) {
      ui.seed = N.makeSeed("BNTY");
      ui.rerollNonce = 0;
    } else {
      ui.rerollNonce += 1;
    }

    const baseRng = N.createRng(keepLocked && ui.rerollNonce > 0 ? `${ui.seed}#R${ui.rerollNonce}` : ui.seed);
    const scale = N.LEXICON.getTierScale(ui.tier);
    const baseThemeTags = themeTagsFromId(ui.theme);
    const lockedTags = keepLocked ? locker.extractLockedTags(prev) : [];
    let ctxTags = N.collectTags(baseThemeTags, lockedTags);

    // 1. Contratante (âncora narrativa)
    const patron = locker.resolveBlock("patron", prev, () => {
      const r = baseRng.fork("patron");
      const roleObj = N.pickWeighted(PATRON_ROLES, r, ctxTags);
      const nameObj = N.LEXICON.buildName(r, N.collectTags(ctxTags, roleObj));
      const faction = N.pickWeighted(N.LEXICON.FACTIONS, r, N.collectTags(ctxTags, roleObj));
      return {
        name: nameObj.full,
        role: roleObj.role,
        faction: faction ? faction.name : "Independente",
        contact: roleObj.contact,
        tags: N.collectTags(roleObj, nameObj, faction)
      };
    });
    ctxTags = N.collectTags(ctxTags, patron);

    // 2. Local & Prazo
    const locationDeadline = locker.resolveBlock("locationDeadline", prev, () => {
      const r = baseRng.fork("loc");
      const district = N.pickWeighted(N.LEXICON.DISTRICTS, r, ctxTags);
      const smell = N.pickWeighted(N.LEXICON.SMELLS, r, ctxTags);
      const light = N.pickWeighted(N.LEXICON.LIGHTS, r, ctxTags);
      const deadline = N.pickWeighted(DEADLINES, r, ctxTags);
      const distKm = r.int(1, ui.tier >= 3 ? 45 : 18);
      return {
        place: district ? district.name : "Encruzilhada Velha",
        distanceText: distKm <= 2 ? "Dentro dos muros da cidade (menos de 2 km)" : `A cerca de ${distKm} km do ponto de partida`,
        sensory: `Marcado por ${light ? light.text : "penumbra"} e cheiro de ${smell ? smell.text : "terra úmida"}.`,
        deadline: deadline ? deadline.label : "3 dias",
        consequence: deadline ? deadline.consequence : "O contrato caduca após o prazo.",
        tags: N.collectTags(district, deadline)
      };
    });
    ctxTags = N.collectTags(ctxTags, locationDeadline);

    // 3. Título do Contrato
    const titleBlock = locker.resolveBlock("titleBlock", prev, () => {
      const r = baseRng.fork("title");
      const tpl = N.pickWeighted(CONTRACT_TEMPLATES, r, ctxTags);
      const localGrammar = Object.assign({}, GRAMMAR, {
        local: [locationDeadline.place]
      });
      const title = N.expand(tpl.tpl, localGrammar, r, ctxTags);
      return {
        title,
        kindLabel: tpl.label,
        tags: N.collectTags(tpl)
      };
    });
    ctxTags = N.collectTags(ctxTags, titleBlock);

    // 4. Pagamento
    const payment = locker.resolveBlock("payment", prev, () => {
      const r = baseRng.fork("pay");
      const goldPo = N.LEXICON.rollGoldForTier(ui.tier, "bountyPo", r);
      const advancePo = r.chance(45) ? Math.max(5, Math.round((goldPo * 0.2) / 5) * 5) : 0;
      const extra = N.pickWeighted(PAYMENT_EXTRAS, r, ctxTags);
      return {
        goldPo,
        advancePo,
        extra: extra ? extra.text : "",
        tierLabel: scale.shortLabel,
        tags: N.collectTags(extra)
      };
    });

    // 5. Perigo Anunciado (Público)
    const announcedDanger = locker.resolveBlock("announcedDanger", prev, () => {
      const r = baseRng.fork("pub");
      const item = N.pickWeighted(ANNOUNCED_DANGERS, r, ctxTags);
      return {
        text: item ? item.text : "Perigo padrão de estrada.",
        tags: N.collectTags(item)
      };
    });

    // 6. Perigo Real (Segredo Exclusivo do Mestre)
    const realDanger = locker.resolveBlock("realDanger", prev, () => {
      const r = baseRng.fork("gm");
      const item = N.pickWeighted(REAL_DANGERS, r, ctxTags);
      const dcCheck = scale.dcMed;
      return {
        text: item ? item.text : "Há uma complicação oculta esperando pelo grupo.",
        tip: `Teste sugerido de Intuição ou Investigação (CD ${dcCheck}) para notar contradições antes de cair na armadilha.`,
        dcCheck,
        tags: N.collectTags(item)
      };
    });

    ui.data = {
      seed: ui.seed,
      tier: ui.tier,
      theme: ui.theme,
      tags: N.collectTags(ctxTags, announcedDanger, realDanger),
      titleBlock,
      patron,
      locationDeadline,
      payment,
      announcedDanger,
      realDanger
    };
    return ui.data;
  }

  /* --------------------------------------------------------------------------
     3. EXPORTAÇÃO DE TEXTO LIMPO & MODO CARTAZ (SOMENTE DADOS PÚBLICOS)
     -------------------------------------------------------------------------- */
  function buildPlainText(includeGmSecrets) {
    const N = getNar();
    const d = ui.data;
    if (!d || !N) return "";
    const lines = [
      `=== QUADRO DE MISSÕES (${d.seed}) ===`,
      `${d.titleBlock.title}`,
      `Tipo: ${d.titleBlock.kindLabel} | ${d.payment.tierLabel}`,
      ``,
      `CONTRATANTE: ${d.patron.name} — ${d.patron.role} (${d.patron.faction})`,
      `Contato: ${d.patron.contact}`,
      ``,
      `LOCAL: ${d.locationDeadline.place} (${d.locationDeadline.distanceText})`,
      `PRAZO: ${d.locationDeadline.deadline}`,
      ``,
      `PAGAMENTO: ${N.formatPo(d.payment.goldPo)}${d.payment.advancePo ? ` (Adiantamento: ${N.formatPo(d.payment.advancePo)})` : ""}`,
      `Bônus: ${d.payment.extra}`,
      ``,
      `PERIGO ANUNCIADO:`,
      d.announcedDanger.text
    ];
    if (includeGmSecrets) {
      lines.push(
        ``,
        `--- SEGREDO DO MESTRE (NÃO MOSTRAR AOS JOGADORES) ---`,
        `PERIGO REAL: ${d.realDanger.text}`,
        `Consequência de atraso: ${d.locationDeadline.consequence}`,
        `Dica para o Mestre: ${d.realDanger.tip}`
      );
    }
    return lines.join("\n");
  }

  function openPosterModal(hub) {
    const N = getNar();
    const d = ui.data;
    if (!d || !N || !hub || typeof hub.openExpandedModal !== "function") return;

    const html = `
      <div class="no-glossary" style="display:flex; flex-direction:column; gap:0.75rem;">
        <div class="la-nar-poster" id="la-bounty-poster-sheet">
          <div style="text-align:center; font-family:var(--la-font-display); font-size:0.76rem; letter-spacing:0.16em; text-transform:uppercase; color:var(--la-gold-dark); margin-bottom:0.25rem;">
            Edital Público de Contrato • ${N.esc(d.titleBlock.kindLabel)}
          </div>
          <h2 class="la-nar-poster-title">${N.esc(d.titleBlock.title)}</h2>

          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:0.65rem; margin-bottom:0.85rem;">
            <div style="padding:0.55rem 0.65rem; border:1px solid var(--la-gold-hairline); border-radius:4px; background:var(--la-vital-bg);">
              <div style="font-family:var(--la-font-display); font-size:0.72rem; text-transform:uppercase; color:var(--la-gold-dark);">Contratante</div>
              <div style="font-weight:700; font-size:1.02rem;">${N.esc(d.patron.name)}</div>
              <div style="font-size:0.88rem;">${N.esc(d.patron.role)} — ${N.esc(d.patron.faction)}</div>
              <div style="font-size:0.84rem; font-style:italic; margin-top:0.2rem;">Procurar em: ${N.esc(d.patron.contact)}</div>
            </div>
            <div style="padding:0.55rem 0.65rem; border:1px solid var(--la-gold-hairline); border-radius:4px; background:var(--la-vital-bg);">
              <div style="font-family:var(--la-font-display); font-size:0.72rem; text-transform:uppercase; color:var(--la-gold-dark);">Recompensa Oferta</div>
              <div style="font-weight:700; font-size:1.15rem; color:var(--la-wax-dark);" class="tabular-nums">${N.esc(N.formatPo(d.payment.goldPo))}</div>
              ${d.payment.advancePo ? `<div style="font-size:0.85rem;">Adiantamento disponível: <strong>${N.esc(N.formatPo(d.payment.advancePo))}</strong></div>` : ""}
              <div style="font-size:0.85rem; margin-top:0.2rem;">${N.esc(d.payment.extra)}</div>
            </div>
          </div>

          <div style="margin-bottom:0.75rem; font-size:0.98rem; line-height:1.52;">
            <p style="margin:0 0 0.45rem;"><strong>Localização:</strong> ${N.esc(d.locationDeadline.place)} — ${N.esc(d.locationDeadline.distanceText)}.</p>
            <p style="margin:0 0 0.45rem;"><strong>Prazo de Conclusão:</strong> ${N.esc(d.locationDeadline.deadline)}.</p>
            <p style="margin:0;"><strong>Situação Reportada:</strong> ${N.esc(d.announcedDanger.text)}</p>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; padding-top:0.65rem; border-top:1px dashed var(--la-gold-hairline); font-size:0.8rem; color:var(--la-ink-muted);">
            <span>Selo do Quadro de Avisos • Referência <strong class="tabular-nums">${N.esc(d.seed)}</strong></span>
            <span>Apresentar provas concretas ao contratante para quitação.</span>
          </div>
        </div>

        <div class="inline-controls wrap la-poster-no-print" style="justify-content:space-between;">
          <span class="muted-note" style="font-size:0.78rem;">Visualização pública pronta para mostrar na mesa ou imprimir.</span>
          <div class="inline-controls wrap">
            <button type="button" id="btn-poster-copy-pub" class="btn btn-ink btn-sm">${N.icon("copy", 14)} Copiar Texto Público</button>
            <button type="button" id="btn-poster-print" class="btn btn-gold btn-sm">${N.icon("print", 14)} Imprimir Cartaz</button>
          </div>
        </div>
      </div>`;

    hub.openExpandedModal("Cartaz para Jogadores (Público)", html, (mBody) => {
      const bCopy = mBody.querySelector("#btn-poster-copy-pub");
      if (bCopy) bCopy.onclick = () => N.copyText(buildPlainText(false), hub);

      const bPrint = mBody.querySelector("#btn-poster-print");
      if (bPrint) {
        bPrint.onclick = () => {
          global.document.body.classList.add("la-printing-poster");
          try {
            global.print();
          } finally {
            setTimeout(() => global.document.body.classList.remove("la-printing-poster"), 400);
          }
        };
      }
    });
  }

  /* --------------------------------------------------------------------------
     4. RENDER PRINCIPAL DO GERADOR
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
    const favItems = favApi.list().filter((x) => x && x.genId === GEN_ID);

    const extraActionsHtml = `
      <button type="button" class="btn btn-steel btn-sm" id="btn-bounty-poster" title="Abrir cartaz limpo sem segredos do Mestre">
        ${N.icon("poster", 14)} <span>Modo Cartaz / Imprimir</span>
      </button>
      <button type="button" class="btn btn-ink btn-sm" id="btn-bounty-send-hero" title="Registrar contrato público na Crônica do personagem ativo">
        ${N.icon("send", 14)} <span>+ Crônica do Herói</span>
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
          generateLabel: "Novo Contrato",
          extraActionsHtml
        })}

        ${N.renderFavoritesDrawer({
          open: ui.showFavs,
          title: "Contratos Salvos na Campanha",
          items: favItems
        })}

        <div class="la-nar-section-banner player">
          <span>${N.icon("poster", 15, "gold")} Texto Público para Jogadores</span>
          <span class="tabular-nums">${N.esc(d.payment.tierLabel)} • ${N.esc(d.seed)}</span>
        </div>

        ${N.renderBlockCard({
          blockKey: "titleBlock",
          locked: locker.isLocked("titleBlock"),
          audience: "player",
          iconName: "scroll",
          title: "Título do Contrato",
          bodyHtml: `
            <div style="font-family:var(--la-font-display); font-size:1.08rem; font-weight:700; color:var(--la-wax-dark); margin-bottom:0.2rem;">
              ${N.esc(d.titleBlock.title)}
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:0.3rem; align-items:center;">
              <span class="badge badge-gold">${N.esc(d.titleBlock.kindLabel)}</span>
              ${(d.tags || []).slice(0, 4).map((t) => `<span class="tag-chip" style="padding:0.1rem 0.42rem; font-size:0.72rem;">#${N.esc(t)}</span>`).join("")}
            </div>`
        })}

        <div class="la-nar-grid">
          ${N.renderBlockCard({
            blockKey: "patron",
            locked: locker.isLocked("patron"),
            audience: "player",
            iconName: "npc",
            title: "Contratante",
            bodyHtml: `
              <div><strong>${N.esc(d.patron.name)}</strong> — ${N.esc(d.patron.role)}</div>
              <div style="margin-top:0.2rem;"><span class="badge badge-ink">${N.esc(d.patron.faction)}</span></div>
              <div class="muted-note" style="margin-top:0.3rem; font-size:0.84rem;"><strong>Ponto de contato:</strong> ${N.esc(d.patron.contact)}</div>`
          })}

          ${N.renderBlockCard({
            blockKey: "payment",
            locked: locker.isLocked("payment"),
            audience: "player",
            iconName: "coins",
            title: "Pagamento & Bônus",
            bodyHtml: `
              <div style="font-size:1.08rem; font-weight:700;" class="tabular-nums">${N.esc(N.formatPo(d.payment.goldPo))}</div>
              ${d.payment.advancePo ? `<div style="font-size:0.86rem;">Adiantamento imediato: <strong class="tabular-nums">${N.esc(N.formatPo(d.payment.advancePo))}</strong></div>` : ""}
              <div style="margin-top:0.28rem; font-size:0.9rem;">${N.esc(d.payment.extra)}</div>`
          })}

          ${N.renderBlockCard({
            blockKey: "locationDeadline",
            locked: locker.isLocked("locationDeadline"),
            audience: "player",
            iconName: "compass",
            title: "Local & Prazo",
            bodyHtml: `
              <div><strong>${N.esc(d.locationDeadline.place)}</strong></div>
              <div style="font-size:0.86rem;">${N.esc(d.locationDeadline.distanceText)}. ${N.esc(d.locationDeadline.sensory)}</div>
              <div style="margin-top:0.3rem;"><span class="badge badge-steel">Prazo: ${N.esc(d.locationDeadline.deadline)}</span></div>`
          })}

          ${N.renderBlockCard({
            blockKey: "announcedDanger",
            locked: locker.isLocked("announcedDanger"),
            audience: "player",
            iconName: "shield",
            title: "Perigo Anunciado (Cartaz)",
            bodyHtml: `<p style="margin:0;">${N.esc(d.announcedDanger.text)}</p>`
          })}
        </div>

        <div class="la-nar-section-banner gm">
          <span>${N.icon("eye", 15, "wax")} Segredo Exclusivo do Mestre</span>
          <span>Não aparece no Modo Cartaz</span>
        </div>

        ${N.renderBlockCard({
          blockKey: "realDanger",
          locked: locker.isLocked("realDanger"),
          audience: "gm",
          iconName: "warning",
          title: "Perigo Real & Reviravolta",
          bodyHtml: `
            <p style="margin:0 0 0.4rem;">${N.esc(d.realDanger.text)}</p>
            <div style="font-size:0.86rem; padding-top:0.35rem; border-top:1px dashed rgba(124,28,33,0.35);">
              <div><strong>Se perderem o prazo:</strong> ${N.esc(d.locationDeadline.consequence)}</div>
              <div style="margin-top:0.2rem;"><strong>Pista Tática:</strong> ${N.esc(d.realDanger.tip)}</div>
            </div>`
        })}
      </div>`;

    const rerender = () => render(ctx);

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
      onCopy: () => N.copyText(buildPlainText(true), hub),
      onSaveFavorite: () => {
        favApi.save({
          id: `bnty_${d.seed}_${Date.now().toString(36)}`,
          genId: GEN_ID,
          title: d.titleBlock.title,
          seed: d.seed,
          summary: `${d.patron.name} • ${N.formatPo(d.payment.goldPo)}`,
          snapshot: JSON.parse(JSON.stringify(d))
        }, "bnty");
        if (hub) {
          hub.playSfx("page");
          hub.toast("Contrato salvo nos favoritos da campanha.");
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
          ui.showFavs = false;
          locker.clear();
          if (hub) hub.playSfx("page");
          rerender();
        }
      },
      onDelete: (id) => {
        favApi.remove(id);
        if (hub) hub.toast("Contrato removido dos favoritos.");
        rerender();
      }
    });

    const bPoster = container.querySelector("#btn-bounty-poster");
    if (bPoster) bPoster.onclick = () => openPosterModal(hub);

    const bSend = container.querySelector("#btn-bounty-send-hero");
    if (bSend) {
      bSend.onclick = () => {
        N.sendChronicleEntryToActiveHero({
          kind: "quest",
          title: d.titleBlock.title,
          giver: `${d.patron.name} (${d.patron.faction})`,
          reward: `${N.formatPo(d.payment.goldPo)} + ${d.payment.extra}`,
          notes: `Local: ${d.locationDeadline.place}. Prazo: ${d.locationDeadline.deadline}. Situação anunciada: ${d.announcedDanger.text} [Ref: ${d.seed}]`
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

  global.LIVRO_ALMA_GEN_BOUNTY = API;
  if (global.LIVRO_ALMA_MESTRE_GERADORES && typeof global.LIVRO_ALMA_MESTRE_GERADORES.registerGenerator === "function") {
    global.LIVRO_ALMA_MESTRE_GERADORES.registerGenerator(GEN_ID, API);
  }
})(window);
