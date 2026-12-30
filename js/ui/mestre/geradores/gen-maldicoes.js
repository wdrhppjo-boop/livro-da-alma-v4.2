/* ============================================================================
   LIVRO DA ALMA v8.3.0 — LOTE 3: GERADOR DE MALDIÇÕES E CICATRIZES PERSISTENTES
   Arquivo: js/ui/mestre/geradores/gen-maldicoes.js
   Exportação Global: window.LIVRO_ALMA_GEN_MALDICOES
   Recursos:
     - Seletor entre Maldição Menor e Cicatriz Persistente (quedas a 0 PV / críticos)
     - Sementes reproduzíveis (MALD-XXXX) + coerência por tags via LIVRO_ALMA_NARRATIVE
     - Blocos com Lock & Reroll: Nome, Gatilho/Origem, Efeito 5.5e, Sinal Físico e
       Condição Específica de Cura/Remoção (mini-missão narrativa)
     - Botão direto "Aplicar na Ficha Ativa" (Crônica & Características da Ficha)
     - Favoritos salvos na campanha (savedCurses, SCHEMA_VERSION 9)
   ============================================================================ */

(function (global) {
  "use strict";

  const GEN_ID = "maldicoes";
  const FAV_KEY = "savedCurses";

  /* --------------------------------------------------------------------------
     1. BANCOS DE MALDIÇÕES MENORES & CICATRIZES PERSISTENTES (5.5e)
     -------------------------------------------------------------------------- */
  const CURSE_NAMES = [
    { name: "Sussurro da Moeda Fria",     tags: ["submundo", "urbano", "nobre"] },
    { name: "Marca da Bruma Salgada",     tags: ["maritimo", "sombrio"] },
    { name: "Eco do Juramento Partido",   tags: ["religioso", "nobre", "sombrio"] },
    { name: "Frio das Cinzas Sem Chama",  tags: ["sombrio", "arcano"] },
    { name: "Olhar do Relógio Quebrado",  tags: ["arcano", "urbano"] },
    { name: "Sombra da Raiz Faminta",     tags: ["selvagem", "sombrio", "fronteira"] },
    { name: "Peso da Coroa de Chumbo",    tags: ["nobre", "religioso", "urbano"] },
    { name: "Toque da Lamparina Apagada", tags: ["submundo", "sombrio", "maritimo"] }
  ];

  const SCAR_NAMES = [
    { name: "Fenda de Gelo no Pulso",       tags: ["fronteira", "selvagem", "arcano"] },
    { name: "Costura de Ferro no Ombro",    tags: ["urbano", "fronteira", "submundo"] },
    { name: "Queimadura Rúnica no Antebraço", tags: ["arcano", "religioso", "sombrio"] },
    { name: "Corte de Quilha no Supercílio", tags: ["maritimo", "fronteira"] },
    { name: "Talho de Presa na Costela",    tags: ["selvagem", "fronteira"] },
    { name: "Veias Enegrecidas no Pescoço", tags: ["sombrio", "submundo", "arcano"] },
    { name: "Selo de Brasa na Palma",       tags: ["religioso", "nobre", "arcano"] },
    { name: "Fratura Mal Soldada no Joelho", tags: ["urbano", "fronteira", "maritimo"] }
  ];

  const TRIGGERS_CURSE = [
    { text: "Contraída ao profanar um altar, violar um túmulo selado ou quebrar uma promessa feita sob testemunho.", tags: ["religioso", "sombrio", "nobre"] },
    { text: "Despertada ao cair a 0 PV sob ataque necrótico, psíquico ou de uma criatura extraplanar.", tags: ["sombrio", "arcano"] },
    { text: "Sussurrada no último suspiro de um inimigo derrotado em emboscada ou traição.", tags: ["submundo", "urbano", "maritimo"] },
    { text: "Adquirida ao tocar sem proteção uma relíquia instável ou beber água corrompida nos ermos.", tags: ["arcano", "selvagem", "fronteira"] }
  ];

  const TRIGGERS_SCAR = [
    { text: "Sofrida ao cair a 0 PV por um Acerto Crítico ou golpe que causou dano igual ou superior à metade dos PV Máximos.", tags: ["fronteira", "urbano", "selvagem"] },
    { text: "Marcada durante uma estabilização emergencial em combate sob chuva, lama ou magia instável.", tags: ["maritimo", "selvagem", "fronteira"] },
    { text: "Deixada por lâmina envenenada, fogo alquímico ou descarga arcana à queima-roupa.", tags: ["arcano", "submundo", "sombrio"] },
    { text: "Resultado de segurar a linha sozinho enquanto o restante do grupo recuava em terreno hostil.", tags: ["nobre", "religioso", "fronteira"] }
  ];

  const EFFECTS_CURSE = [
    {
      mech: "Em cada Descanso Longo, role 1d20: com resultado 1–4, pesadelos reduzem em 1 o número de Dados de Vida recuperados (mínimo 1). Em compensação, recebe +1 em testes de Intuição contra mentiras.",
      rp: "Animais pequenos evitam se aproximar a menos de 3 m do personagem.",
      tags: ["sombrio", "selvagem", "religioso"]
    },
    {
      mech: "Sempre que obtiver 1 natural em um Teste de Atributo ou Ataque, uma chama comum a até 4,5 m apaga instantaneamente e o personagem sofre Desvantagem apenas no próximo teste de Percepção até o fim do próximo turno.",
      rp: "Espelhos e poças d'água refletem o personagem com um segundo de atraso.",
      tags: ["sombrio", "arcano", "submundo"]
    },
    {
      mech: "A primeira vez que gastar moedas de ouro ou negociar favor em cada assentamento, sofre Desvantagem no primeiro teste de Persuasão até provar sua boa-fé com um gesto concreto.",
      rp: "Moedas de cobre e prata ficam frias e foscas após passar uma hora no bolso do portador.",
      tags: ["urbano", "nobre", "submundo"]
    },
    {
      mech: "Durante tempestades, neblina ou subterrâneos úmidos, o deslocamento reduz em 1,5 m na primeira rodada de combate enquanto o arrepio percorre os ossos.",
      rp: "O hálito do personagem solta névoa visível mesmo em salões aquecidos por lareira.",
      tags: ["maritimo", "fronteira", "sombrio"]
    },
    {
      mech: "Ao conjurar magia de 1º círculo ou superior (ou ativar item mágico), role 1d6: no 1, um zumbido arcano entrega sua posição a até 9 m e concede +1 de dano de Energia em troca de perder Furtividade naquele turno.",
      rp: "Tinta fresca em pergaminhos borra ligeiramente quando o personagem respira perto.",
      tags: ["arcano", "nobre", "religioso"]
    }
  ];

  const EFFECTS_SCAR = [
    {
      mech: "Quando sofrer dano do mesmo tipo que causou esta cicatriz pela primeira vez no combate, faça TR de Constituição (CD escalada pelo Patamar); em falha, sofre −1,5 m de deslocamento até o final do próximo turno.",
      rp: "A marca lateja segundos antes de tempestades ou emboscadas, funcionando como presságio narrativo.",
      tags: ["fronteira", "selvagem", "maritimo"]
    },
    {
      mech: "A cicatriz impõe presença intimidadora: ganha +1 em testes de Intimidação com estranhos, mas sofre Desvantagem em testes de Enganação para se disfarçar sem cobrir completamente a marca.",
      rp: "Veteranos e guardas reconhecem imediatamente a gravidade do golpe que a causou.",
      tags: ["urbano", "submundo", "fronteira", "nobre"]
    },
    {
      mech: "Na primeira vez em cada dia que cair abaixo de 50% dos PV Máximos, a ferida antiga arde: o personagem pode gastar sua Reação para ignorar o recuo ou sofre −1 na próxima jogada de ataque se não o fizer.",
      rp: "Exige 5 minutos de cuidados com pomada ou alongamento a cada manhã de viagem.",
      tags: ["fronteira", "selvagem", "religioso"]
    },
    {
      mech: "A mão ou braço afetado treme levemente em tarefas delicadas: sofre Desvantagem em testes de Prestidigitação feitos sob pressão de combate, mas ganha Vantagem em TR contra ser Amedrontado pelo tipo de criatura que o feriu.",
      rp: "Carrega a lembrança viva de ter sobrevivido ao pior golpe da própria vida.",
      tags: ["arcano", "sombrio", "submundo"]
    }
  ];

  const PHYSICAL_SIGNS = [
    { text: "Uma linha fina prateada que brilha discretamente sob luz de velas ou magia detectada.", tags: ["arcano", "religioso", "nobre"] },
    { text: "Pele pálida e fria em volta da marca, onde pelos e barbas nunca mais crescem.", tags: ["sombrio", "fronteira", "selvagem"] },
    { text: "Pequenas veias azuladas em formato de galho seco visíveis quando o coração acelera.", tags: ["sombrio", "maritimo", "arcano"] },
    { text: "Um sulco profundo com bordas avermelhadas que nunca clareia totalmente.", tags: ["fronteira", "urbano", "submundo"] },
    { text: "Um odor tênue de salmoura, ozônio ou ferro quente sempre que o personagem transpira.", tags: ["maritimo", "arcano", "urbano"] },
    { text: "A íris de um dos olhos ganhou um anel dourado ou acinzentado incomum desde o incidente.", tags: ["religioso", "nobre", "sombrio"] }
  ];

  const CURE_MISSIONS = [
    {
      text: "Magia comum apenas alivia os sintomas por 24h. Para remover de vez, o portador deve devolver um objeto perdido ou cumprir um último pedido em nome da vítima/entidade ligada a #local#.",
      tags: ["sombrio", "religioso", "nobre"]
    },
    {
      text: "Exige um bálsamo raro preparado em Bancada de Herbalismo ou Alquimia com 1 componente extraído de criatura compatível + um Descanso Longo inteiro em santuário seguro ou clareira intocada.",
      tags: ["selvagem", "fronteira", "arcano"]
    },
    {
      text: "Precisa ser cauterizada ou purificada ritualmente durante uma noite de vigília em #local#, acompanhada por um curandeiro experiente (Medicina ou Religião) e uma oferenda sincera de reparação.",
      tags: ["religioso", "urbano", "nobre"]
    },
    {
      text: "Só desaparece quando o personagem derrotar — ou firmar trégua definitiva com — a criatura ou o mandante responsável pelo golpe original, quebrando o laço simbólico.",
      tags: ["submundo", "fronteira", "sombrio", "maritimo"]
    },
    {
      text: "Requer submergir a marca em água corrente salgada ou fonte mineral na maré cheia da lua nova, enquanto outra pessoa pronuncia em voz alta um segredo verdadeiro do portador.",
      tags: ["maritimo", "arcano", "selvagem"]
    }
  ];

  /* --------------------------------------------------------------------------
     2. ESTADO & GERAÇÃO DETERMINÍSTICA COM LOCK & REROLL
     -------------------------------------------------------------------------- */
  const ui = {
    seed: "",
    tier: 1,
    theme: "aleatorio",
    kindMode: "aleatorio", // "aleatorio" | "maldicao" | "cicatriz"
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
      ui.seed = N.normalizeSeed(o.seed, "MALD");
      ui.rerollNonce = 0;
    } else if (!keepLocked || !ui.seed) {
      ui.seed = N.makeSeed("MALD");
      ui.rerollNonce = 0;
    } else {
      ui.rerollNonce += 1;
    }

    const baseRng = N.createRng(keepLocked && ui.rerollNonce > 0 ? `${ui.seed}#R${ui.rerollNonce}` : ui.seed);
    const scale = N.LEXICON.getTierScale(ui.tier);
    const baseThemeTags = themeTagsFromId(ui.theme);
    const lockedTags = keepLocked ? locker.extractLockedTags(prev) : [];
    let ctxTags = N.collectTags(baseThemeTags, lockedTags);

    // 1. Nome & Tipo (Maldição Menor ou Cicatriz Persistente)
    const nameBlock = locker.resolveBlock("nameBlock", prev, () => {
      const r = baseRng.fork("name");
      const kind = ui.kindMode === "aleatorio"
        ? (r.chance(50) ? "maldicao" : "cicatriz")
        : ui.kindMode;
      const pool = kind === "maldicao" ? CURSE_NAMES : SCAR_NAMES;
      const picked = N.pickWeighted(pool, r, ctxTags);
      return {
        kind,
        kindLabel: kind === "maldicao" ? "Maldição Menor" : "Cicatriz Persistente",
        name: picked ? picked.name : (kind === "maldicao" ? "Sussurro Sombrio" : "Cicatriz Profunda"),
        tags: N.collectTags(picked)
      };
    });
    const isCurse = nameBlock.kind === "maldicao";
    ctxTags = N.collectTags(ctxTags, nameBlock);

    // 2. Gatilho / Origem
    const triggerBlock = locker.resolveBlock("triggerBlock", prev, () => {
      const r = baseRng.fork("trig");
      const picked = N.pickWeighted(isCurse ? TRIGGERS_CURSE : TRIGGERS_SCAR, r, ctxTags);
      return {
        text: picked ? picked.text : "Despertada em um momento crítico de combate.",
        tags: N.collectTags(picked)
      };
    });
    ctxTags = N.collectTags(ctxTags, triggerBlock);

    // 3. Efeito Mecânico & Narrativo (5.5e)
    const effectBlock = locker.resolveBlock("effectBlock", prev, () => {
      const r = baseRng.fork("eff");
      const picked = N.pickWeighted(isCurse ? EFFECTS_CURSE : EFFECTS_SCAR, r, ctxTags);
      return {
        mech: picked ? picked.mech : "Penalidade leve contextual em cenas tensas.",
        rp: picked ? picked.rp : "Afeta sutilmente a presença do personagem.",
        dcSave: scale.dcMed,
        tags: N.collectTags(picked)
      };
    });

    // 4. Sinal Físico
    const signBlock = locker.resolveBlock("signBlock", prev, () => {
      const r = baseRng.fork("sign");
      const picked = N.pickWeighted(PHYSICAL_SIGNS, r, ctxTags);
      return {
        text: picked ? picked.text : "Uma marca distinta visível sob luz forte.",
        tags: N.collectTags(picked)
      };
    });

    // 5. Condição Específica de Cura / Remoção (Segredo do Mestre — Mini-Missão)
    const cureBlock = locker.resolveBlock("cureBlock", prev, () => {
      const r = baseRng.fork("cure");
      const raw = N.pickWeighted(CURE_MISSIONS, r, ctxTags);
      const text = N.expand(raw ? raw.text : CURE_MISSIONS[0].text, {}, r, ctxTags);
      return {
        text,
        dcRitual: scale.dcHard,
        tags: N.collectTags(raw)
      };
    });

    ui.data = {
      seed: ui.seed,
      tier: ui.tier,
      theme: ui.theme,
      kindMode: ui.kindMode,
      tierLabel: scale.shortLabel,
      nameBlock,
      triggerBlock,
      effectBlock,
      signBlock,
      cureBlock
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
      `=== ${d.nameBlock.kindLabel.toUpperCase()} (${d.seed}) ===`,
      `${d.nameBlock.name} (${d.tierLabel} • CD Base ${d.effectBlock.dcSave})`,
      `Gatilho / Origem: ${d.triggerBlock.text}`,
      `Sinal Físico: ${d.signBlock.text}`,
      `Efeito Mecânico: ${d.effectBlock.mech}`,
      `Detalhe Narrativo: ${d.effectBlock.rp}`,
      ``,
      `--- SEGREDO DO MESTRE — CONDIÇÃO DE CURA / REMOÇÃO ---`,
      `${d.cureBlock.text} (CD de Ritual/Teste se aplicável: ${d.cureBlock.dcRitual})`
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
    const favItems = favApi.list();

    const extraControlsHtml = `
      <label class="la-nar-field">
        <span class="la-nar-field-lbl">Natureza</span>
        <select class="la-nar-select" id="sel-mald-kind">
          <option value="aleatorio" ${ui.kindMode === "aleatorio" ? "selected" : ""}>Maldição ou Cicatriz</option>
          <option value="maldicao"  ${ui.kindMode === "maldicao"  ? "selected" : ""}>Maldição Menor</option>
          <option value="cicatriz"  ${ui.kindMode === "cicatriz"  ? "selected" : ""}>Cicatriz Persistente</option>
        </select>
      </label>`;

    const extraActionsHtml = `
      <button type="button" class="btn btn-wax btn-sm" id="btn-mald-apply-hero" title="Registrar na Ficha e Crônica do personagem ativo (sem revelar a cura secreta)">
        ${N.icon("send", 14)} <span>Aplicar na Ficha Ativa</span>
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
          generateLabel: "Nova Consequência",
          extraControlsHtml,
          extraActionsHtml
        })}

        ${N.renderFavoritesDrawer({
          open: ui.showFavs,
          title: "Maldições & Cicatrizes Salvas",
          items: favItems
        })}

        <div class="la-nar-section-banner player">
          <span>${N.icon("curse", 15, "gold")} Efeito &amp; Marca Visível (Para o Jogador)</span>
          <span class="tabular-nums">${N.esc(d.nameBlock.kindLabel)} • CD ${d.effectBlock.dcSave} • ${N.esc(d.seed)}</span>
        </div>

        <div class="la-nar-grid">
          ${N.renderBlockCard({
            blockKey: "nameBlock",
            locked: locker.isLocked("nameBlock"),
            audience: "player",
            iconName: "curse",
            title: "Nome & Categoria",
            bodyHtml: `
              <div style="font-family:var(--la-font-display); font-size:1.06rem; font-weight:700; color:var(--la-wax-dark);">
                ${N.esc(d.nameBlock.name)}
              </div>
              <div style="margin-top:0.25rem;">
                <span class="badge ${d.nameBlock.kind === "maldicao" ? "badge-arcane" : "badge-wax"}">${N.esc(d.nameBlock.kindLabel)}</span>
                <span class="badge badge-gold tabular-nums">${N.esc(d.tierLabel)}</span>
              </div>`
          })}

          ${N.renderBlockCard({
            blockKey: "triggerBlock",
            locked: locker.isLocked("triggerBlock"),
            audience: "player",
            iconName: "warning",
            title: "Gatilho / Origem",
            bodyHtml: `<p style="margin:0;">${N.esc(d.triggerBlock.text)}</p>`
          })}

          ${N.renderBlockCard({
            blockKey: "effectBlock",
            locked: locker.isLocked("effectBlock"),
            audience: "player",
            iconName: "shield",
            title: "Efeito Mecânico & Narrativo",
            bodyHtml: `
              <p style="margin:0 0 0.35rem;">${N.esc(d.effectBlock.mech)}</p>
              <div class="muted-note" style="font-size:0.86rem;"><strong>Efeito narrativo:</strong> ${N.esc(d.effectBlock.rp)}</div>`
          })}

          ${N.renderBlockCard({
            blockKey: "signBlock",
            locked: locker.isLocked("signBlock"),
            audience: "player",
            iconName: "eye",
            title: "Sinal Físico Visível",
            bodyHtml: `<p style="margin:0;">${N.esc(d.signBlock.text)}</p>`
          })}
        </div>

        <div class="la-nar-section-banner gm">
          <span>${N.icon("sparkle", 15, "wax")} Segredo do Mestre — Condição Específica de Cura / Remoção</span>
          <span class="tabular-nums">Mini-Missão • CD ${d.cureBlock.dcRitual}</span>
        </div>

        ${N.renderBlockCard({
          blockKey: "cureBlock",
          locked: locker.isLocked("cureBlock"),
          audience: "gm",
          iconName: "scroll",
          title: "Como Remover Definitivamente",
          bodyHtml: `<p style="margin:0;">${N.esc(d.cureBlock.text)}</p>`
        })}
      </div>`;

    const rerender = () => render(ctx);

    const selKind = container.querySelector("#sel-mald-kind");
    if (selKind) {
      selKind.onchange = () => {
        ui.kindMode = selKind.value;
        locker.unlock("nameBlock");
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
          id: `mald_${d.seed}_${Date.now().toString(36)}`,
          genId: GEN_ID,
          title: `${d.nameBlock.name} (${d.nameBlock.kindLabel})`,
          seed: d.seed,
          summary: `${d.tierLabel} • CD ${d.effectBlock.dcSave}`,
          snapshot: JSON.parse(JSON.stringify(d))
        }, "mald");
        if (hub) {
          hub.playSfx("page");
          hub.toast("Maldição/Cicatriz salva nos favoritos da campanha.");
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
          ui.kindMode = ui.data.kindMode || "aleatorio";
          ui.showFavs = false;
          locker.clear();
          if (hub) hub.playSfx("page");
          rerender();
        }
      },
      onDelete: (id) => {
        favApi.remove(id);
        if (hub) hub.toast("Registro removido dos favoritos.");
        rerender();
      }
    });

    const bApply = container.querySelector("#btn-mald-apply-hero");
    if (bApply) {
      bApply.onclick = () => {
        N.sendChronicleEntryToActiveHero({
          kind: "curse_or_scar",
          title: `${d.nameBlock.kindLabel}: ${d.nameBlock.name}`,
          source: `${d.nameBlock.kindLabel} • Ref ${d.seed}`,
          meta: `${d.nameBlock.kindLabel} (${d.tierLabel})`,
          summary: `Origem: ${d.triggerBlock.text} | Sinal Físico: ${d.signBlock.text} | Efeito: ${d.effectBlock.mech} (${d.effectBlock.rp}) | Remoção: requer condição específica a descobrir em jogo.`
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

  global.LIVRO_ALMA_GEN_MALDICOES = API;
  if (global.LIVRO_ALMA_MESTRE_GERADORES && typeof global.LIVRO_ALMA_MESTRE_GERADORES.registerGenerator === "function") {
    global.LIVRO_ALMA_MESTRE_GERADORES.registerGenerator(GEN_ID, API);
  }
})(window);
