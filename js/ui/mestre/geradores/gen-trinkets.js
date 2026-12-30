/* ============================================================================
   LIVRO DA ALMA v8.3.0 — LOTE 3: GERADOR DE BUGIGANGAS COM HISTÓRIA (TRINKETS)
   Arquivo: js/ui/mestre/geradores/gen-trinkets.js
   Exportação Global: window.LIVRO_ALMA_GEN_TRINKETS
   Recursos:
     - Sementes reproduzíveis (TRNK-XXXX) + coerência por tags via LIVRO_ALMA_NARRATIVE
     - Blocos com Lock & Reroll: Objeto Pessoal, Origem/Marca, Valor Estimado
       e Gancho de Nova Missão (Segredo do Mestre)
     - Integração direta: + Loot e + Mochila do Herói (peso em kg e valor em PO)
     - Favoritos salvos na campanha (savedTrinkets, SCHEMA_VERSION 9)
   ============================================================================ */

(function (global) {
  "use strict";

  const GEN_ID = "trinkets";
  const FAV_KEY = "savedTrinkets";

  /* --------------------------------------------------------------------------
     1. BANCOS TEMÁTICOS COM TAGS & PESOS
     -------------------------------------------------------------------------- */
  const OBJECT_BASES = [
    { name: "Relógio de Bolso Parado",        weightKg: 0.15, desc: "Mostrador rachado cujos ponteiros param sempre às três e dezessete", tags: ["urbano", "nobre", "arcano"] },
    { name: "Anel de Sinete Partido",         weightKg: 0.05, desc: "Aro de metal escurecido faltando um terço do emblema central",       tags: ["nobre", "submundo", "urbano"] },
    { name: "Bússola de Latão Enverdecido",   weightKg: 0.2,  desc: "Agulha trêmula que ignora o norte magnético e aponta sempre para o oeste", tags: ["maritimo", "arcano", "selvagem"] },
    { name: "Chave Oca de Prata",             weightKg: 0.08, desc: "Haste perfurada com compartimento minúsculo capaz de guardar um bilhete enrolado", tags: ["submundo", "nobre", "urbano"] },
    { name: "Medalhão de Retrato Duplo",      weightKg: 0.1,  desc: "Um dos lados traz a pintura desbotada de uma criança; o outro foi raspado a faca", tags: ["sombrio", "nobre", "urbano"] },
    { name: "Dado de Osso Viciado",           weightKg: 0.04, desc: "Seis faces entalhadas com runas gastas e um peso interno quase imperceptível", tags: ["submundo", "maritimo", "fronteira"] },
    { name: "Frasco Lacrado de Areia Prateada", weightKg: 0.25, desc: "Os grãos se movem devagar em espiral quando alguém mente por perto", tags: ["arcano", "sombrio", "religioso"] },
    { name: "Cachimbo de Raiz Entalhada",     weightKg: 0.12, desc: "Forno em formato de corvo que ainda exala aroma de erva doce mesmo vazio", tags: ["selvagem", "fronteira", "urbano"] },
    { name: "Pequeno Sino sem Badalo",        weightKg: 0.3,  desc: "Bronze antigo que emite um zumbido baixíssimo quando tocado em locais escuros", tags: ["religioso", "sombrio", "arcano"] },
    { name: "Luneta de Bolso Amassada",       weightKg: 0.35, desc: "Lente levemente esverdeada que deixa sombras noturnas mais nítidas à distância", tags: ["maritimo", "fronteira", "urbano"] },
    { name: "Estola de Seda Rasgada",         weightKg: 0.2,  desc: "Bordada com fios dourados que formam um mapa estelar incompleto",   tags: ["religioso", "arcano", "nobre"] },
    { name: "Broche de Casca Petrificada",    weightKg: 0.06, desc: "Folha fossilizada presa em gancho de ferro frio que nunca enferruja", tags: ["selvagem", "fronteira", "religioso"] },
    { name: "Moeda Quadrada Estrangeira",     weightKg: 0.03, desc: "Cunhada em liga pálida com um farol de um lado e uma balança quebrada do outro", tags: ["maritimo", "submundo", "urbano"] },
    { name: "Caixa de Rapé com Fundo Falso",  weightKg: 0.18, desc: "Tampa decorada com cenas de caça e mola oculta sob o forro interno", tags: ["nobre", "submundo"] }
  ];

  const ORIGINS_AND_MARKS = [
    { text: "Traz um brasão familiar raspado às pressas, mas ainda identificável com lupa (História).", tags: ["nobre", "urbano", "submundo"] },
    { text: "Mantém-se gelado ao toque mesmo diante de uma fogueira acesa e deixa uma fina camada de orvalho.", tags: ["sombrio", "arcano", "maritimo"] },
    { text: "Possui iniciais gravadas à ponta de agulha no verso junto a uma data de doze anos atrás.", tags: ["urbano", "fronteira", "nobre"] },
    { text: "Carrega o carimbo numérico interno de um depósito alfandegário ou cofre de guilda.", tags: ["maritimo", "urbano", "submundo"] },
    { text: "Exala um leve perfume persistente de incenso ritualístico que nunca desaparece mesmo lavado.", tags: ["religioso", "arcano", "sombrio"] },
    { text: "Emite um clique metálico distinto quando girado no sentido anti-horário — claramente encaixa em outro objeto.", tags: ["arcano", "submundo", "nobre"] },
    { text: "Tem marcas minúsculas de salmoura e uma lasca de coral incrustada na dobradiça.", tags: ["maritimo", "selvagem"] },
    { text: "Está amarrado com um fio trançado de crina de cavalo e fibras vegetais típico de batedores da divisa.", tags: ["selvagem", "fronteira"] }
  ];

  const BUYER_PROFILES = [
    { text: "Antiquários e colecionadores nobres pagam até 50% acima se a procedência for confirmada.", tags: ["nobre", "urbano", "religioso"] },
    { text: "Receptadores do mercado paralelo compram rápido sem perguntas por cerca de 80% do valor.", tags: ["submundo", "maritimo", "urbano"] },
    { text: "Estudiosos arcanos ou bibliotecas trocam facilmente por pergaminhos ou componentes equivalentes.", tags: ["arcano", "religioso"] },
    { text: "Capitães, batedores ou moradores da fronteira reconhecem o valor prático e sentimental da peça.", tags: ["maritimo", "fronteira", "selvagem"] }
  ];

  const MISSION_HOOKS = [
    { text: "Um agente da #faccao# reconhece o objeto ao vê-lo em público e oferece o triplo do valor — ou envia batedores para recuperá-lo à noite, pois ele prova um pacto secreto.", tags: ["submundo", "nobre", "urbano"] },
    { text: "O objeto serve como chave ou senha física para um cofre esquecido em #local#; o último dono desapareceu tentando voltar até lá.", tags: ["urbano", "maritimo", "fronteira"] },
    { text: "Um parente sobrevivente em #local# procura desesperadamente por esta peça há anos e guarda em troca um favor valioso ou mapa de ruína local.", tags: ["nobre", "fronteira", "selvagem"] },
    { text: "Sob luz lunar ou perto de magia ativa, a peça revela uma coordenada ou runa oculta que aponta para um santuário selado nas proximidades.", tags: ["arcano", "religioso", "sombrio"] },
    { text: "O verdadeiro proprietário foi dado como morto, mas na verdade sobrevive escondido e enviará um bilhete anônimo marcando encontro assim que souber que o item reapareceu.", tags: ["sombrio", "submundo", "maritimo"] },
    { text: "Uma ordem rival acredita que o objeto contém um fragmento de prova contra seu líder; carregá-lo à vista muda a reação de NPCs ligados à #faccao#.", tags: ["religioso", "nobre", "arcano"] }
  ];

  /* --------------------------------------------------------------------------
     2. ESTADO & GERAÇÃO DETERMINÍSTICA COM LOCK & REROLL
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
      ui.seed = N.normalizeSeed(o.seed, "TRNK");
      ui.rerollNonce = 0;
    } else if (!keepLocked || !ui.seed) {
      ui.seed = N.makeSeed("TRNK");
      ui.rerollNonce = 0;
    } else {
      ui.rerollNonce += 1;
    }

    const baseRng = N.createRng(keepLocked && ui.rerollNonce > 0 ? `${ui.seed}#R${ui.rerollNonce}` : ui.seed);
    const scale = N.LEXICON.getTierScale(ui.tier);
    const baseThemeTags = themeTagsFromId(ui.theme);
    const lockedTags = keepLocked ? locker.extractLockedTags(prev) : [];
    let ctxTags = N.collectTags(baseThemeTags, lockedTags);

    // 1. Objeto Pessoal (âncora)
    const objectBlock = locker.resolveBlock("objectBlock", prev, () => {
      const r = baseRng.fork("obj");
      const base = N.pickWeighted(OBJECT_BASES, r, ctxTags);
      const mat = N.pickWeighted(N.LEXICON.MATERIALS, r, N.collectTags(ctxTags, base));
      const tex = N.pickWeighted(N.LEXICON.TEXTURES, r, N.collectTags(ctxTags, base));
      const smell = N.pickWeighted(N.LEXICON.SMELLS, r, N.collectTags(ctxTags, base));
      return {
        name: base.name,
        weightKg: base.weightKg,
        desc: base.desc,
        material: mat ? mat.text : "latão antigo",
        sensory: `Ao toque é ${tex ? tex.text : "gasto pelo tempo"}, com leve aroma de ${smell ? smell.text : "poeira antiga"}.`,
        tags: N.collectTags(base, mat)
      };
    });
    ctxTags = N.collectTags(ctxTags, objectBlock);

    // 2. Origem / Marca
    const originBlock = locker.resolveBlock("originBlock", prev, () => {
      const r = baseRng.fork("orig");
      const item = N.pickWeighted(ORIGINS_AND_MARKS, r, ctxTags);
      const owner = N.LEXICON.buildName(r, ctxTags);
      return {
        text: item ? item.text : "Possui pequenas iniciais gravadas no verso.",
        formerOwnerHint: owner.full,
        tags: N.collectTags(item, owner)
      };
    });
    ctxTags = N.collectTags(ctxTags, originBlock);

    // 3. Valor Estimado
    const valueBlock = locker.resolveBlock("valueBlock", prev, () => {
      const r = baseRng.fork("val");
      const valuePo = N.LEXICON.rollGoldForTier(ui.tier, "trinketPo", r);
      const buyer = N.pickWeighted(BUYER_PROFILES, r, ctxTags);
      return {
        valuePo,
        buyerNote: buyer ? buyer.text : "Comerciantes locais pagam o valor justo pela peça.",
        tierLabel: scale.shortLabel,
        tags: N.collectTags(buyer)
      };
    });

    // 4. Gancho de Nova Missão (Segredo do Mestre)
    const hookBlock = locker.resolveBlock("hookBlock", prev, () => {
      const r = baseRng.fork("hook");
      const raw = N.pickWeighted(MISSION_HOOKS, r, ctxTags);
      const text = N.expand(raw ? raw.text : MISSION_HOOKS[0].text, {}, r, ctxTags);
      return {
        text,
        dcDiscover: scale.dcMed,
        tags: N.collectTags(raw)
      };
    });

    ui.data = {
      seed: ui.seed,
      tier: ui.tier,
      theme: ui.theme,
      tags: N.collectTags(ctxTags, hookBlock),
      objectBlock,
      originBlock,
      valueBlock,
      hookBlock
    };
    return ui.data;
  }

  // Helper público para integração com gen-loot.js (Lote 4)
  function rollQuickTrinket(opts) {
    const N = getNar();
    if (!N) return null;
    const o = opts || {};
    const prevTier = ui.tier;
    const prevTheme = ui.theme;
    const prevData = ui.data;
    const prevSeed = ui.seed;

    ui.tier = o.tier || 1;
    ui.theme = o.theme || "aleatorio";
    const result = generate({ seed: o.seed || N.makeSeed("TRNK"), keepLocked: false });

    ui.tier = prevTier;
    ui.theme = prevTheme;
    ui.data = prevData;
    ui.seed = prevSeed;
    return result;
  }

  /* --------------------------------------------------------------------------
     3. TEXTO LIMPO & PAYLOAD PÚBLICO
     -------------------------------------------------------------------------- */
  function buildPlainText() {
    const N = getNar();
    const d = ui.data;
    if (!d || !N) return "";
    return [
      `=== BUGIGANGA COM HISTÓRIA (${d.seed}) ===`,
      `${d.objectBlock.name} (${N.formatPo(d.valueBlock.valuePo)} • ${d.objectBlock.weightKg} kg)`,
      `Descrição: ${d.objectBlock.desc}. Feito de ${d.objectBlock.material}. ${d.objectBlock.sensory}`,
      `Origem / Marca: ${d.originBlock.text}`,
      `Avaliação: ${d.valueBlock.buyerNote}`,
      ``,
      `--- SEGREDO DO MESTRE — GANCHO DE MISSÃO ---`,
      `Possível antigo dono: ${d.originBlock.formerOwnerHint}`,
      `${d.hookBlock.text} (Investigação / História CD ${d.hookBlock.dcDiscover})`
    ].join("\n");
  }

  function buildPublicItemPayload(d) {
    return {
      name: d.objectBlock.name,
      category: "quest",
      subType: "trinket",
      qty: 1,
      weightKg: Number(d.objectBlock.weightKg) || 0.15,
      valuePo: Number(d.valueBlock.valuePo) || 10,
      desc: `${d.objectBlock.desc}. Material: ${d.objectBlock.material}. ${d.originBlock.text} [Ref: ${d.seed}]`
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

    const extraActionsHtml = `
      <button type="button" class="btn btn-gold btn-sm" id="btn-trnk-loot" title="Enviar esta bugiganga ao Gerador de Loot">
        ${N.icon("coins", 14)} <span>+ Loot</span>
      </button>
      <button type="button" class="btn btn-emerald btn-sm" id="btn-trnk-hero-bag" title="Adicionar esta bugiganga na Mochila do personagem ativo">
        ${N.icon("bag", 14)} <span>+ Mochila</span>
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
          generateLabel: "Nova Bugiganga",
          extraActionsHtml
        })}

        ${N.renderFavoritesDrawer({
          open: ui.showFavs,
          title: "Bugigangas Salvas na Campanha",
          items: favItems
        })}

        <div class="la-nar-section-banner player">
          <span>${N.icon("trinket", 15, "gold")} Objeto Encontrado (Texto para Jogadores)</span>
          <span class="tabular-nums">${N.esc(N.formatPo(d.valueBlock.valuePo))} • ${d.objectBlock.weightKg} kg • ${N.esc(d.seed)}</span>
        </div>

        <div class="la-nar-grid">
          ${N.renderBlockCard({
            blockKey: "objectBlock",
            locked: locker.isLocked("objectBlock"),
            audience: "player",
            iconName: "trinket",
            title: "Objeto Pessoal",
            bodyHtml: `
              <div style="font-family:var(--la-font-display); font-size:1.05rem; font-weight:700; color:var(--la-wax-dark);">
                ${N.esc(d.objectBlock.name)}
              </div>
              <div style="margin-top:0.2rem;">${N.esc(d.objectBlock.desc)}.</div>
              <div class="muted-note" style="margin-top:0.25rem; font-size:0.86rem;">
                <strong>Material:</strong> ${N.esc(d.objectBlock.material)}. ${N.esc(d.objectBlock.sensory)}
              </div>`
          })}

          ${N.renderBlockCard({
            blockKey: "originBlock",
            locked: locker.isLocked("originBlock"),
            audience: "player",
            iconName: "clue",
            title: "Origem & Marca Física",
            bodyHtml: `<p style="margin:0;">${N.esc(d.originBlock.text)}</p>`
          })}
        </div>

        ${N.renderBlockCard({
          blockKey: "valueBlock",
          locked: locker.isLocked("valueBlock"),
          audience: "player",
          iconName: "coins",
          title: "Valor Estimado & Mercado",
          bodyHtml: `
            <div style="display:flex; flex-wrap:wrap; gap:0.4rem; align-items:center; margin-bottom:0.25rem;">
              <strong class="tabular-nums" style="font-size:1.05rem;">${N.esc(N.formatPo(d.valueBlock.valuePo))}</strong>
              <span class="badge badge-gold">${N.esc(d.valueBlock.tierLabel)}</span>
              <span class="badge badge-ink tabular-nums">${d.objectBlock.weightKg} kg</span>
            </div>
            <div style="font-size:0.9rem;">${N.esc(d.valueBlock.buyerNote)}</div>`
        })}

        <div class="la-nar-section-banner gm">
          <span>${N.icon("eye", 15, "wax")} Segredo do Mestre — Gancho de Nova Missão</span>
          <span class="tabular-nums">História / Investigação CD ${d.hookBlock.dcDiscover}</span>
        </div>

        ${N.renderBlockCard({
          blockKey: "hookBlock",
          locked: locker.isLocked("hookBlock"),
          audience: "gm",
          iconName: "sparkle",
          title: "Quem Procura ou Que Segredo Destrava",
          bodyHtml: `
            <p style="margin:0 0 0.35rem;">${N.esc(d.hookBlock.text)}</p>
            <div class="muted-note" style="font-size:0.84rem;">
              <strong>Vínculo oculto / antigo portador:</strong> ${N.esc(d.originBlock.formerOwnerHint)}
            </div>`
        })}
      </div>`;

    const rerender = () => render(ctx);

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
        if (hub) hub.playSfx("coin");
        rerender();
      },
      onReroll: () => {
        generate({ keepLocked: true });
        if (hub) hub.playSfx("coin");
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
          id: `trnk_${d.seed}_${Date.now().toString(36)}`,
          genId: GEN_ID,
          title: d.objectBlock.name,
          seed: d.seed,
          summary: `${N.formatPo(d.valueBlock.valuePo)} • ${d.objectBlock.material}`,
          snapshot: JSON.parse(JSON.stringify(d))
        }, "trnk");
        if (hub) {
          hub.playSfx("page");
          hub.toast("Bugiganga salva nos favoritos da campanha.");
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
        if (hub) hub.toast("Bugiganga removida dos favoritos.");
        rerender();
      }
    });

    const bLoot = container.querySelector("#btn-trnk-loot");
    if (bLoot && manager && typeof manager.sendToLoot === "function") {
      bLoot.onclick = () => {
        const payload = buildPublicItemPayload(d);
        manager.sendToLoot({
          entries: [{
            uid: `trnk_${Date.now().toString(36)}`,
            included: true,
            kind: "trinket",
            name: payload.name,
            subtitle: `${N.formatPo(payload.valuePo)} • ${payload.weightKg} kg`,
            desc: payload.desc,
            qty: 1,
            badge: "Bugiganga",
            badgeCls: "badge-gold",
            payload
          }],
          note: `Bugiganga: ${d.objectBlock.name}`,
          openTab: true
        }, hub);
      };
    }

    const bBag = container.querySelector("#btn-trnk-hero-bag");
    if (bBag) {
      bBag.onclick = () => N.sendItemToActiveHero(buildPublicItemPayload(d), hub);
    }
  }

  const API = {
    VERSION: "8.3.0",
    GEN_ID,
    generate,
    rollQuickTrinket,
    getSavedCount: () => {
      const N = getNar();
      return N ? N.favorites(FAV_KEY).count() : 0;
    },
    render
  };

  global.LIVRO_ALMA_GEN_TRINKETS = API;
  if (global.LIVRO_ALMA_MESTRE_GERADORES && typeof global.LIVRO_ALMA_MESTRE_GERADORES.registerGenerator === "function") {
    global.LIVRO_ALMA_MESTRE_GERADORES.registerGenerator(GEN_ID, API);
  }
})(window);
