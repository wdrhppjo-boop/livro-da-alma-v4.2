/* ============================================================================
   LIVRO DA ALMA v6.0 — LOTE 4, ENTREGA 4.2: CRÔNICA VIVA, TÍTULOS & DIÁRIO
   Arquivo: js/ui/cronica-diario.js
   Exportação Global: window.LIVRO_ALMA_CRONICA
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/qr-engine.js (LIVRO_ALMA_QR)
     - js/core/time-engine.js (LIVRO_ALMA_TIME)
     - js/core/dice-engine.js (LIVRO_ALMA_DICE — Histórico de Rolagens 5.5e)
     - js/core/glossary-inline.js (LIVRO_ALMA_GLOSSARY_INLINE — Glossário Vivo)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - data/titulos/registro-titulos.js (LIVRO_ALMA_TITULOS)
     - data/bancadas/venenos.js (LIVRO_ALMA_VENENOS)
   Novidades v6.0 (Lote 4):
     - Busca instantânea (com foco/cursor preservados) em Títulos, Missões,
       Cartas e Linha do Tempo
     - Filtro de Missões (Todas / Ativas / Concluídas), ⭐ Fixar no topo e
       edição rápida (✏️) para Missões e Cartas/Pistas
     - Botão "📋 Copiar Resumo" pronto para compartilhar a sessão no grupo
     - Roladores de Títulos gravando automaticamente na Central de Rolagens 5.5e
     - Glossário Vivo clicável nos efeitos de Títulos, Cartas e Despertares
   ============================================================================ */

(function (global) {
  "use strict";

  const ui = {
    activeTab: "titulos", // titulos | missoes | grupo | diario
    searchTitles: "",
    searchQuests: "",
    searchTimeline: "",
    questFilter: "all"    // all | active | done
  };

  /* --------------------------------------------------------------------------
     1. ACESSORES SEGUROS & UTILITÁRIOS
     -------------------------------------------------------------------------- */
  function getStore()    { return global.LIVRO_ALMA_STORE || null; }
  function getShell()    { return global.LIVRO_ALMA_SHELL || null; }
  function getQr()       { return global.LIVRO_ALMA_QR || null; }
  function getTime()     { return global.LIVRO_ALMA_TIME || null; }
  function getDice()     { return global.LIVRO_ALMA_DICE || null; }
  function getGlossary() { return global.LIVRO_ALMA_GLOSSARY_INLINE || null; }
  function getTitles()   { return global.LIVRO_ALMA_TITULOS || null; }
  function getVenenos()  { return global.LIVRO_ALMA_VENENOS || null; }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function norm(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  function playSfx(name) {
    const sh = getShell();
    if (sh && typeof sh.playSfx === "function") sh.playSfx(name);
  }

  function toast(html, ms) {
    const sh = getShell();
    if (sh && typeof sh.toast === "function") sh.toast(html, ms);
  }

  function enhanceScope(el) {
    const gl = getGlossary();
    if (gl && el && typeof gl.enhanceContainer === "function") {
      gl.enhanceContainer(el);
    }
  }

  function genLocalId(prefix) {
    const st = getStore();
    if (st && typeof st.genId === "function") return st.genId(prefix);
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  }

  function ensureChronicle(prof) {
    if (!prof.chronicle || typeof prof.chronicle !== "object") {
      prof.chronicle = { bio: "", appearance: "", allies: "", notes: "", quests: [], documents: [], timeline: [] };
    }
    if (!Array.isArray(prof.chronicle.quests)) prof.chronicle.quests = [];
    if (!Array.isArray(prof.chronicle.documents)) prof.chronicle.documents = [];
    if (!Array.isArray(prof.chronicle.timeline)) prof.chronicle.timeline = [];
    if (!prof.appearance || typeof prof.appearance !== "object") prof.appearance = { motto: "" };

    // Garante IDs estáveis para edição, fixação e exclusão seguras com filtros ativos
    prof.chronicle.quests.forEach((q, i) => {
      if (q && !q.id) q.id = `q_${i}_${Date.now().toString(36)}`;
    });
    prof.chronicle.documents.forEach((d, i) => {
      if (d && !d.id) d.id = `doc_${i}_${Date.now().toString(36)}`;
    });
    prof.chronicle.timeline.forEach((ev, i) => {
      if (ev && !ev.id) ev.id = `ev_${i}_${Date.now().toString(36)}`;
    });

    return prof.chronicle;
  }

  function collectAwakeningHistory(prof) {
    const entries = [];
    const seen = new Set();

    const pushEntry = (icon, title, desc, meta) => {
      const key = `${title}|${meta}`;
      if (seen.has(key)) return;
      seen.add(key);
      entries.push({ icon: icon || "✨", title: title || "Despertar", desc: desc || "", meta: meta || "" });
    };

    const bloomHist = (prof && prof.bloom && Array.isArray(prof.bloom.history)) ? prof.bloom.history : [];
    bloomHist.forEach((h) => {
      if (!h) return;
      pushEntry(
        h.icon || "🌸",
        h.title || h.label || "Mecânica Desbloqueada",
        h.desc || h.reason || "",
        h.at || h.dateBr || (h.level ? `Nv. ${h.level}` : "")
      );
    });

    const timeline = (prof && prof.chronicle && Array.isArray(prof.chronicle.timeline)) ? prof.chronicle.timeline : [];
    timeline.forEach((ev) => {
      if (!ev) return;
      const k = String(ev.kind || "").toLowerCase();
      if (["bloom", "ascension", "level_up", "title", "unlock", "tier"].includes(k)) {
        const iconMap = { bloom: "🌸", ascension: "🌟", level_up: "⬆️", title: "👑", unlock: "🔓", tier: "📖" };
        pushEntry(
          iconMap[k] || "✨",
          ev.title || "Marco da Jornada",
          ev.text || "",
          ev.dateBr ? `Dia ${ev.day || 1} • ${ev.dateBr}` : `Dia ${ev.day || 1}`
        );
      }
    });

    return entries;
  }

  /* --------------------------------------------------------------------------
     2. AÇÕES INTERATIVAS (QR, ALIADO, FÓRMULAS, ROLADORES & RESUMO DE SESSÃO)
     -------------------------------------------------------------------------- */
  function openUnifiedQrScanner() {
    const qr = getQr();
    if (qr && typeof qr.openScannerModal === "function") {
      playSfx("click");
      qr.openScannerModal();
    } else {
      toast("⚠️ Motor QR não carregado.");
    }
  }

  function showMyAllyCardQr(prof) {
    const qr = getQr();
    if (!qr || typeof qr.buildAllyCardPacket !== "function") {
      toast("⚠️ Motor QR não carregado.");
      return;
    }
    const rawCode = qr.buildAllyCardPacket(prof);
    if (!rawCode) return;
    playSfx("page");
    qr.showQrModal({
      type: "ALLY",
      rawCode,
      title: `🛡️ Cartão de Aliado — ${prof.character.name}`,
      subtitle: "Seus companheiros de mesa podem escanear este QR para espelhar seus vitais, lema e Títulos na aba Grupo."
    });
  }

  function openLegacyFormulaModal(prof, container) {
    const sh = getShell();
    const venApi = getVenenos();
    const titApi = getTitles();
    if (!sh) return;

    const body = sh.openDialog("🧪 Colar Pergaminho de Fórmula / JSON Legado", `
      <div class="no-glossary">
        <p class="muted-note">Use o botão <strong>📷 Ler QR</strong> para pacotes LA4 modernos. Este campo serve para colar pergaminhos JSON de fórmulas de Venenos ou códigos legados.</p>
        <label for="cr-legacy-paste" class="mini-label" style="display:block; margin-top:0.45rem;">Conteúdo JSON:
          <textarea id="cr-legacy-paste" name="chronicleLegacyPaste" rows="4" style="width:100%; margin-top:0.2rem; font-family:monospace; font-size:0.8rem;" placeholder='{"kind":"receita_veneno","poisonId":"..."}'></textarea>
        </label>
        <div style="text-align:right; margin-top:0.65rem;">
          <button type="button" id="btn-cr-legacy-apply" class="btn btn-gold">✅ Registrar</button>
        </div>
      </div>
    `, "modal-sm");
    if (!body) return;

    body.querySelector("#btn-cr-legacy-apply").onclick = () => {
      const raw = body.querySelector("#cr-legacy-paste").value.trim();
      if (!raw) { toast("⚠️ Cole o código antes de confirmar."); return; }

      try {
        const qr = getQr();
        if (raw.startsWith("LA4:") && qr && typeof qr.decodePacket === "function") {
          const pkt = qr.decodePacket(raw);
          const out = qr.dispatchPacket(pkt);
          sh.closeDialog();
          sh.renderAll();
          if (out && out.message) toast(esc(out.message));
          return;
        }

        const payload = JSON.parse(raw.replace(/^LA4:[A-Z]+:/, ""));
        if (payload && payload.kind === "receita_veneno" && venApi) {
          const res = venApi.applyFormulaQrPayload(payload, prof);
          if (!res.ok) throw new Error(res.reason || "Não foi possível aprender a fórmula.");
          playSfx("unlock");
          sh.closeDialog();
          render(prof, container);
          toast(`🧪 Fórmula aprendida: <strong>${esc(res.poison.name)}</strong>!`);
          return;
        }
        if (payload && (payload.kind === "titulo" || payload.titleId) && titApi) {
          const res = titApi.applyTitleQrPayload(payload, prof);
          if (!res.ok) throw new Error(res.reason || "Falha ao aplicar Título.");
          playSfx("unlock");
          sh.closeDialog();
          sh.renderHeaderAndChrome();
          render(prof, container);
          toast(`👑 Título recebido: <strong>${esc(res.title.name)}</strong>!`);
          return;
        }
        throw new Error("Formato de pergaminho não reconhecido.");
      } catch (err) {
        playSfx("jam");
        toast(`⚠️ ${esc(err.message)}`);
      }
    };
  }

  function triggerTitleRoller(rollerKind, titleName, prof) {
    const titApi = getTitles();
    const dice = getDice();
    if (!titApi) return;

    let res = null;
    if (rollerKind === "proprietario") res = titApi.rollProprietarioMonthly();
    else if (rollerKind === "amaldicoado") res = titApi.rollAmaldicoadoCondition();
    else if (rollerKind === "divino") {
      const classes = (prof.character && prof.character.classes) || [];
      const totalLvl = classes.reduce((a, c) => a + (Number(c.level) || 0), 0) || 1;
      const isCleric = classes.some((c) => c && c.classId === "clerigo" && Number(c.level) >= 1);
      res = titApi.rollDivinoIntervention(totalLvl, isCleric);
    } else {
      res = titApi.rollTitleLuckCheck(rollerKind);
    }

    if (!res) return;
    const msg = res.text || `${titleName}: rolou ${res.roll} (${res.label || ""})`;

    if (dice && typeof dice.recordExternalRoll === "function") {
      dice.recordExternalRoll({
        label: `Título: ${titleName}`,
        source: (prof && prof.character && prof.character.name) || "Crônica",
        expression: res.dieExpr || "Rolagem de Título",
        total: res.roll != null ? res.roll : (res.triggered ? "Ativado" : "Normal"),
        breakdown: msg
      });
    }

    playSfx(res.triggered || res.isBad ? "jam" : "dice");
    toast(`🎲 <strong>${esc(titleName)}:</strong> ${esc(msg)}`, 5000);
  }

  function buildSessionSummaryText(prof, chr, activeTitles) {
    const sh = getShell();
    const timeApi = getTime();
    const ch = prof.character || {};
    const clockTxt = timeApi && typeof timeApi.getClockState === "function"
      ? timeApi.getClockState().fullLabel
      : "Campanha em andamento";

    const activeQuests = (chr.quests || []).filter((q) => q && !(q.done || q.status === "concluida"));
    const recentTimeline = (chr.timeline || []).slice(0, 5);
    const clsSummary = sh && typeof sh.getProfileClassSummary === "function" ? sh.getProfileClassSummary(prof) : "";
    const spName = sh && typeof sh.getProfileSpeciesName === "function" ? sh.getProfileSpeciesName(prof) : "";

    const lines = [
      `📜 *CRÔNICA — ${ch.name || "Herói"}*`,
      `${spName}${clsSummary ? ` • ${clsSummary}` : ""}`,
      `⏳ ${clockTxt}`
    ];

    if (prof.appearance && prof.appearance.motto) {
      lines.push(`💬 _"${prof.appearance.motto}"_`);
    }

    if (activeTitles.length) {
      lines.push("", `👑 *Títulos Ativos (${activeTitles.length}):* ${activeTitles.map((t) => t.name).join(", ")}`);
    }

    if (activeQuests.length) {
      lines.push("", `🗺️ *Missões Ativas (${activeQuests.length}):*`);
      activeQuests.slice(0, 8).forEach((q) => {
        const star = q.pinned ? "⭐ " : "• ";
        lines.push(`${star}${q.title || q.text}${q.reward ? ` (Recompensa: ${q.reward})` : ""}`);
      });
    }

    if (recentTimeline.length) {
      lines.push("", "📖 *Últimos Registros da Linha do Tempo:*");
      recentTimeline.forEach((ev) => {
        lines.push(`• [Dia ${ev.day || 1}] ${ev.title || "Registro"}: ${ev.text || ""}`);
      });
    }

    return lines.join("\n");
  }

  async function copySessionSummary(prof, chr, activeTitles) {
    const sh = getShell();
    const text = buildSessionSummaryText(prof, chr, activeTitles);

    try {
      if (global.navigator && global.navigator.clipboard && typeof global.navigator.clipboard.writeText === "function") {
        await global.navigator.clipboard.writeText(text);
        playSfx("coin");
        toast("📋 <strong>Resumo da sessão copiado!</strong> Pronto para colar no grupo da mesa.");
        return;
      }
    } catch (_) {}

    if (sh && typeof sh.openDialog === "function") {
      const mBody = sh.openDialog("📋 Resumo da Sessão (Copiar)", `
        <div class="no-glossary">
          <p class="muted-note" style="margin-bottom:0.45rem;">Selecione e copie o texto abaixo para compartilhar com a mesa:</p>
          <textarea id="cr-copy-fallback" name="chronicleCopyFallback" rows="10" style="width:100%; font-size:0.82rem;">${esc(text)}</textarea>
        </div>
      `, "modal-md");
      if (mBody) {
        const ta = mBody.querySelector("#cr-copy-fallback");
        if (ta) { ta.focus(); ta.select(); }
      }
    }
  }

  function openEditQuestModal(prof, chr, questObj, rootContainer) {
    const sh = getShell();
    const st = getStore();
    if (!sh || !st || !questObj) return;

    const mBody = sh.openDialog("✏️ Editar Missão / Contrato", `
      <div class="no-glossary">
        <label for="eq-title" class="mini-label" style="display:block;">Título *
          <input type="text" id="eq-title" name="editQuestTitle" value="${esc(questObj.title || questObj.text || "")}" style="width:100%; margin-top:0.2rem;">
        </label>
        <label for="eq-reward" class="mini-label" style="display:block; margin-top:0.45rem;">Recompensa / Prazo (opcional)
          <input type="text" id="eq-reward" name="editQuestReward" value="${esc(questObj.reward || "")}" placeholder="Ex.: 250 po + Favor da Guilda" style="width:100%; margin-top:0.2rem;">
        </label>
        <label for="eq-notes" class="mini-label" style="display:block; margin-top:0.45rem;">Detalhes &amp; Pistas
          <textarea id="eq-notes" name="editQuestNotes" rows="3" style="width:100%; margin-top:0.2rem;">${esc(questObj.notes || "")}</textarea>
        </label>
        <div class="inline-controls wrap" style="margin-top:0.5rem; justify-content:space-between;">
          <label class="check-pill" for="eq-pinned">
            <input type="checkbox" id="eq-pinned" name="editQuestPinned" ${questObj.pinned ? "checked" : ""}>
            <span>⭐ Fixar no topo</span>
          </label>
          <button type="button" id="btn-eq-save" class="btn btn-gold btn-sm">💾 Salvar Alterações</button>
        </div>
      </div>
    `, "modal-sm");
    if (!mBody) return;

    mBody.querySelector("#btn-eq-save").onclick = () => {
      const nextTitle = mBody.querySelector("#eq-title").value.trim();
      if (!nextTitle) { toast("⚠️ Informe o título da missão."); return; }
      questObj.title = nextTitle;
      questObj.text = nextTitle;
      questObj.reward = mBody.querySelector("#eq-reward").value.trim();
      questObj.notes = mBody.querySelector("#eq-notes").value.trim();
      questObj.pinned = Boolean(mBody.querySelector("#eq-pinned").checked);
      st.save("chronicle:quest-edit");
      playSfx("click");
      sh.closeDialog();
      render(prof, rootContainer);
      toast("✅ Missão atualizada!");
    };
  }

  function openEditDocModal(prof, chr, docObj, rootContainer) {
    const sh = getShell();
    const st = getStore();
    if (!sh || !st || !docObj) return;

    const mBody = sh.openDialog("✏️ Editar Carta / Pista", `
      <div class="no-glossary">
        <div class="field-pair">
          <label for="ed-title">Título *<input type="text" id="ed-title" name="editDocTitle" value="${esc(docObj.title || "")}"></label>
          <label for="ed-author">Remetente / Fonte<input type="text" id="ed-author" name="editDocAuthor" value="${esc(docObj.author || "")}"></label>
        </div>
        <label for="ed-reward" class="mini-label" style="display:block; margin-top:0.4rem;">Recompensa (se Contrato)
          <input type="text" id="ed-reward" name="editDocReward" value="${esc(docObj.reward || "")}" style="width:100%; margin-top:0.2rem;">
        </label>
        <label for="ed-body" class="mini-label" style="display:block; margin-top:0.45rem;">Texto
          <textarea id="ed-body" name="editDocBody" rows="4" style="width:100%; margin-top:0.2rem;">${esc(docObj.body || "")}</textarea>
        </label>
        <div class="inline-controls wrap" style="margin-top:0.55rem; justify-content:space-between;">
          <label class="check-pill" for="ed-pinned">
            <input type="checkbox" id="ed-pinned" name="editDocPinned" ${docObj.pinned ? "checked" : ""}>
            <span>⭐ Fixar no topo</span>
          </label>
          <button type="button" id="btn-ed-save" class="btn btn-gold btn-sm">💾 Salvar</button>
        </div>
      </div>
    `, "modal-sm");
    if (!mBody) return;

    mBody.querySelector("#btn-ed-save").onclick = () => {
      docObj.title = mBody.querySelector("#ed-title").value.trim() || "Pergaminho";
      docObj.author = mBody.querySelector("#ed-author").value.trim();
      docObj.reward = mBody.querySelector("#ed-reward").value.trim();
      docObj.body = mBody.querySelector("#ed-body").value.trim();
      docObj.pinned = Boolean(mBody.querySelector("#ed-pinned").checked);
      st.save("chronicle:doc-edit");
      playSfx("page");
      sh.closeDialog();
      render(prof, rootContainer);
      toast("✅ Documento atualizado!");
    };
  }

  /* --------------------------------------------------------------------------
     3. RENDER PRINCIPAL DA SUB-ABA CRÔNICA, TÍTULOS & DIÁRIO (v6.0)
     -------------------------------------------------------------------------- */
  function render(prof, container) {
    const st = getStore();
    const sh = getShell();
    const titApi = getTitles();
    if (!prof || !prof.character || !container || !st) return;

    const chr = ensureChronicle(prof);
    const camp = typeof st.getCampaign === "function" ? st.getCampaign() : {};
    const partyRoster = Array.isArray(camp.partyRoster) ? camp.partyRoster : [];
    const activeTitles = (titApi && typeof titApi.getActiveTitles === "function") ? titApi.getActiveTitles(prof) : [];
    const awakenings = collectAwakeningHistory(prof);
    const tier = typeof st.getBookTier === "function" ? st.getBookTier(prof) : { icon: "📓", name: "Caderno de Viajante" };
    const isGm = Boolean(typeof st.isGmUnlocked === "function" && st.isGmUnlocked());
    const openQuestsCount = chr.quests.filter((q) => q && !(q.done || q.status === "concluida")).length;

    container.innerHTML = `
      <div class="parchment-box" style="margin-bottom:0.75rem;">
        <div class="box-header">
          <div>
            <h2>📜 Crônica, Títulos &amp; Despertares</h2>
            <div class="tag-list" style="margin-top:0.2rem;">
              <span class="badge badge-arcane">${esc(tier.icon)} ${esc(tier.name)}</span>
              <span class="badge badge-gold">👑 ${activeTitles.length} Título(s)</span>
              <span class="badge badge-emerald">🌸 ${awakenings.length} Despertar(es)</span>
              <span class="badge badge-steel">🗺️ ${openQuestsCount} Missão(ões) Ativa(s)</span>
            </div>
          </div>
          <div class="inline-controls wrap">
            <button type="button" id="btn-cr-scan-qr" class="btn btn-gold btn-sm">📷 Ler QR (LA4)</button>
            <button type="button" id="btn-cr-ally-qr" class="btn btn-emerald btn-sm">🛡️ Meu Cartão QR</button>
            <button type="button" id="btn-cr-copy-summary" class="btn btn-ink btn-sm" title="Copiar resumo pronto para colar no grupo da mesa">📋 Resumo</button>
            <button type="button" id="btn-cr-legacy-json" class="btn btn-ink btn-sm" title="Colar fórmula de veneno ou código legado">🧪 Fórmula</button>
            ${isGm ? `<button type="button" id="btn-cr-goto-gm" class="btn btn-wax btn-sm">👑 Hub do Mestre</button>` : ""}
          </div>
        </div>

        <div class="segmented wrap">
          <button type="button" class="seg-btn ${ui.activeTab === "titulos" ? "active" : ""}" data-cr-tab="titulos">👑 Títulos (${activeTitles.length}) &amp; Despertares</button>
          <button type="button" class="seg-btn ${ui.activeTab === "missoes" ? "active" : ""}" data-cr-tab="missoes">🗺️ Missões (${chr.quests.length}) &amp; Cartas (${chr.documents.length})</button>
          <button type="button" class="seg-btn ${ui.activeTab === "grupo" ? "active" : ""}" data-cr-tab="grupo">🛡️ Grupo (${partyRoster.length})</button>
          <button type="button" class="seg-btn ${ui.activeTab === "diario" ? "active" : ""}" data-cr-tab="diario">✒️ Diário, Lema &amp; Linha do Tempo</button>
        </div>
      </div>

      <div id="cronica-tab-body"></div>
    `;

    container.querySelector("#btn-cr-scan-qr").onclick = openUnifiedQrScanner;
    container.querySelector("#btn-cr-ally-qr").onclick = () => showMyAllyCardQr(prof);
    container.querySelector("#btn-cr-copy-summary").onclick = () => copySessionSummary(prof, chr, activeTitles);
    container.querySelector("#btn-cr-legacy-json").onclick = () => openLegacyFormulaModal(prof, container);
    const btnGm = container.querySelector("#btn-cr-goto-gm");
    if (btnGm && sh) btnGm.onclick = () => sh.switchView("view-mestre");

    container.querySelectorAll("[data-cr-tab]").forEach((b) => {
      b.onclick = () => { ui.activeTab = b.dataset.crTab; playSfx("click"); render(prof, container); };
    });

    const body = container.querySelector("#cronica-tab-body");
    if (ui.activeTab === "titulos") renderTitulosAndAwakeningsTab(prof, body, container, activeTitles, awakenings, titApi);
    else if (ui.activeTab === "missoes") renderMissoesAndDocsTab(prof, chr, body, container);
    else if (ui.activeTab === "grupo") renderGrupoTab(prof, camp, partyRoster, body, container);
    else renderDiarioTab(prof, chr, body, container, activeTitles);
  }

  /* --------------------------------------------------------------------------
     4. ABA 1: TÍTULOS CONQUISTADOS & HISTÓRICO DE DESPERTARES (COM BUSCA)
     -------------------------------------------------------------------------- */
  function renderTitulosAndAwakeningsTab(prof, body, rootContainer, activeTitles, awakenings, titApi) {
    const st = getStore();
    const q = norm(ui.searchTitles);

    const filteredTitles = activeTitles.filter((t) =>
      !q || norm(`${t.name} ${t.tier || ""} ${t.effect || ""} ${t.summary || ""} ${t.reason || ""}`).includes(q)
    );
    const filteredAwakenings = awakenings.filter((aw) =>
      !q || norm(`${aw.title} ${aw.desc || ""} ${aw.meta || ""}`).includes(q)
    );

    body.innerHTML = `
      <div class="shelf-controls-row" style="margin-bottom:0.65rem;">
        <input type="text" id="cr-search-titles" name="chronicleSearchTitles" placeholder="🔍 Filtrar Títulos conquistados ou Histórico de Despertares..." value="${esc(ui.searchTitles)}">
      </div>

      <div class="two-col-layout">
        <div class="parchment-box">
          <div class="box-header">
            <h3>👑 Títulos Conquistados (${filteredTitles.length}${q ? `/${activeTitles.length}` : ""})</h3>
            <span class="badge badge-ink">Harpia → Marut</span>
          </div>
          ${filteredTitles.length ? `
            <div style="display:flex; flex-direction:column; gap:0.45rem;">
              ${filteredTitles.map((tObj) => {
                const tierMeta = (titApi && titApi.TIERS && titApi.TIERS[tObj.tier]) || { name: "Título", icon: "👑", badgeClass: "badge-gold" };
                const natMeta = (titApi && titApi.NATURES && titApi.NATURES[tObj.nature]) || { label: "Recompensa", icon: "🟢", badgeClass: "badge-emerald" };
                const roller = tObj.mechanical && tObj.mechanical.roller;
                return `
                  <article class="feature-card" style="border-left-color:${tierMeta.color || "var(--gold)"};">
                    <div class="spell-card-head">
                      <strong>${tierMeta.icon} ${esc(tObj.name)}</strong>
                      <div class="inline-controls">
                        <span class="badge ${tierMeta.badgeClass}">${esc(tierMeta.name)}</span>
                        <span class="badge ${natMeta.badgeClass}">${natMeta.icon} ${esc(natMeta.label)}</span>
                      </div>
                    </div>
                    <p style="font-size:0.8rem; margin:0.2rem 0;">${esc(tObj.effect || tObj.summary || "")}</p>
                    ${tObj.reason ? `<div class="muted-note" style="font-size:0.75rem;">Motivo: ${esc(tObj.reason)}</div>` : ""}
                    ${tObj.choiceValue ? `<div class="muted-note" style="font-size:0.76rem;"><strong>Escolha registrada:</strong> ${esc(tObj.choiceValue)}</div>` : ""}
                    ${tObj.choicePrompt && !tObj.choiceValue ? `
                      <div class="inline-controls wrap" style="margin-top:0.25rem;">
                        <input type="text" id="tit-choice-${esc(tObj.id)}" name="titleChoice_${esc(tObj.id)}" placeholder="${esc(tObj.choicePrompt)}" style="flex:1; font-size:0.78rem;">
                        <button type="button" class="btn btn-emerald btn-sm" data-save-tit-choice="${esc(tObj.id)}">Salvar</button>
                      </div>` : ""}
                    ${roller ? `
                      <div style="margin-top:0.3rem;">
                        <button type="button" class="btn btn-gold btn-sm" data-tit-roller="${esc(roller)}" data-tit-name="${esc(tObj.name)}">🎲 Rolar Efeito do Título</button>
                      </div>` : ""}
                  </article>`;
              }).join("")}
            </div>` : `
            <p class="muted-note">${q ? "Nenhum Título corresponde à busca." : "Nenhum Título conquistado ainda. À medida que seus feitos marcarem o mundo, o Mestre concederá Títulos (ou enviará um QR <code>LA4:TITL</code>) que aparecerão automaticamente aqui!"}</p>`}
        </div>

        <div class="parchment-box">
          <div class="box-header">
            <h3>🌸 Histórico de Despertares do Livro Vivo</h3>
            <span class="badge badge-arcane">${filteredAwakenings.length} registro(s)</span>
          </div>
          <p class="muted-note" style="font-size:0.78rem; margin-bottom:0.5rem;">Cada aba, bancada, patamar físico do livro e marco heroico que desabrochou durante a jornada fica eternizado abaixo.</p>
          ${filteredAwakenings.length ? `
            <div style="display:flex; flex-direction:column; gap:0.38rem; max-height:460px; overflow-y:auto;">
              ${filteredAwakenings.map((aw) => `
                <div class="feature-card" style="border-left-color:var(--arcane);">
                  <div class="box-header" style="margin-bottom:0.1rem;">
                    <strong>${esc(aw.icon)} ${esc(aw.title)}</strong>
                    ${aw.meta ? `<small class="muted-note">${esc(aw.meta)}</small>` : ""}
                  </div>
                  ${aw.desc ? `<p style="font-size:0.79rem; margin:0;">${esc(aw.desc)}</p>` : ""}
                </div>`).join("")}
            </div>` : `
            <div class="muted-note" style="padding:0.75rem; text-align:center;">${q ? "Nenhum despertar corresponde à busca." : "Sua jornada está apenas começando. Suba de nível, adquira kits de bancada ou desperte sua primeira Relíquia para ver o Livro desabrochar!"}</div>`}
        </div>
      </div>
    `;

    const sInp = body.querySelector("#cr-search-titles");
    if (sInp) {
      sInp.oninput = (e) => {
        const pos = e.target.selectionStart;
        ui.searchTitles = e.target.value;
        renderTitulosAndAwakeningsTab(prof, body, rootContainer, activeTitles, awakenings, titApi);
        const re = body.querySelector("#cr-search-titles");
        if (re) { re.focus(); try { re.setSelectionRange(pos, pos); } catch (_) {} }
      };
    }

    body.querySelectorAll("[data-save-tit-choice]").forEach((b) => {
      b.onclick = () => {
        const tid = b.dataset.saveTitChoice;
        const inp = body.querySelector(`#tit-choice-${tid}`);
        const val = inp ? inp.value.trim() : "";
        if (!val) return;
        const entry = (prof.titles || []).find((x) => x && x.id === tid && !x.revoked);
        if (entry) entry.choiceValue = val;
        st.save("titles:choice");
        st.notifyVitalsRecalc(prof, "titles:choice");
        playSfx("unlock");
        render(prof, rootContainer);
        toast("✅ Escolha do Título salva!");
      };
    });

    body.querySelectorAll("[data-tit-roller]").forEach((b) => {
      b.onclick = () => triggerTitleRoller(b.dataset.titRoller, b.dataset.titName, prof);
    });

    enhanceScope(body);
  }

  /* --------------------------------------------------------------------------
     5. ABA 2: MISSÕES (FILTRO + ⭐ FIXAR + EDITAR) & CARTAS/PISTAS
     -------------------------------------------------------------------------- */
  function renderMissoesAndDocsTab(prof, chr, body, rootContainer) {
    const st = getStore();
    const sh = getShell();
    const q = norm(ui.searchQuests);

    const visibleQuests = chr.quests
      .filter((item) => {
        if (!item) return false;
        const isDone = Boolean(item.done || item.status === "concluida");
        if (ui.questFilter === "active" && isDone) return false;
        if (ui.questFilter === "done" && !isDone) return false;
        if (q && !norm(`${item.title || item.text || ""} ${item.notes || ""} ${item.reward || ""}`).includes(q)) return false;
        return true;
      })
      .sort((a, b) => {
        const pa = a.pinned ? 1 : 0;
        const pb = b.pinned ? 1 : 0;
        if (pb !== pa) return pb - pa;
        const da = (a.done || a.status === "concluida") ? 1 : 0;
        const db = (b.done || b.status === "concluida") ? 1 : 0;
        return da - db;
      });

    const visibleDocs = chr.documents
      .filter((doc) => {
        if (!doc) return false;
        if (q && !norm(`${doc.title || ""} ${doc.author || ""} ${doc.body || ""} ${doc.reward || ""}`).includes(q)) return false;
        return true;
      })
      .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

    const activeCount = chr.quests.filter((x) => x && !(x.done || x.status === "concluida")).length;
    const doneCount = chr.quests.length - activeCount;

    body.innerHTML = `
      <div class="shelf-controls-row" style="margin-bottom:0.65rem;">
        <input type="text" id="cr-search-quests" name="chronicleSearchQuests" placeholder="🔍 Filtrar missões, contratos, remetentes ou pistas..." value="${esc(ui.searchQuests)}">
        <div class="segmented">
          <button type="button" class="seg-btn ${ui.questFilter === "all" ? "active" : ""}" data-qf="all">Todas (${chr.quests.length})</button>
          <button type="button" class="seg-btn ${ui.questFilter === "active" ? "active" : ""}" data-qf="active">Ativas (${activeCount})</button>
          <button type="button" class="seg-btn ${ui.questFilter === "done" ? "active" : ""}" data-qf="done">Concluídas (${doneCount})</button>
        </div>
      </div>

      <div class="two-col-layout">
        <div class="parchment-box">
          <div class="box-header">
            <h3>🗺️ Missões, Contratos &amp; Rumores (${visibleQuests.length})</h3>
          </div>
          <div class="inline-controls wrap no-glossary" style="margin-bottom:0.55rem;">
            <input type="text" id="cr-quest-inp" name="chronicleNewQuest" placeholder="Nova missão, contrato ou objetivo..." style="flex:1;">
            <button type="button" id="btn-cr-add-quest" class="btn btn-emerald btn-sm">+ Missão</button>
          </div>
          ${visibleQuests.length ? visibleQuests.map((item) => {
            const qTitle = item.title || item.text || "Missão";
            const qNotes = item.notes || "";
            const qDone = Boolean(item.done || item.status === "concluida");
            return `
              <div class="vault-item" style="align-items:flex-start; ${item.pinned ? "border-color:var(--gold); background:rgba(184,138,53,0.09);" : ""}">
                <label for="cr-q-${esc(item.id)}" style="flex:1; cursor:pointer; ${qDone ? "text-decoration:line-through; opacity:0.65;" : ""}">
                  <input type="checkbox" id="cr-q-${esc(item.id)}" name="chronicleQuest_${esc(item.id)}" data-toggle-quest="${esc(item.id)}" ${qDone ? "checked" : ""}>
                  ${item.pinned ? "⭐ " : ""}<strong>${esc(qTitle)}</strong>
                  ${item.reward ? ` <span class="badge badge-gold" style="font-size:0.68rem;">💰 ${esc(item.reward)}</span>` : ""}
                  ${qNotes ? `<div class="muted-note" style="font-size:0.76rem; margin-left:1.3rem;">${esc(qNotes)}</div>` : ""}
                </label>
                <div class="inline-controls">
                  <button type="button" class="btn btn-ink btn-sm" data-pin-quest="${esc(item.id)}" title="${item.pinned ? "Desafixar" : "Fixar no topo"}">${item.pinned ? "⭐" : "☆"}</button>
                  <button type="button" class="btn btn-ink btn-sm" data-edit-quest="${esc(item.id)}" title="Editar missão">✏️</button>
                  <button type="button" class="btn btn-ink btn-sm" data-del-quest="${esc(item.id)}" title="Remover">✕</button>
                </div>
              </div>`;
          }).join("") : `<div class="muted-note">${q || ui.questFilter !== "all" ? "Nenhuma missão corresponde aos filtros atuais." : "Nenhuma missão ou contrato anotado ainda."}</div>`}
        </div>

        <div class="parchment-box">
          <div class="box-header">
            <h3>📜 Cartas, Pergaminhos &amp; Pistas (${visibleDocs.length})</h3>
            <button type="button" id="btn-cr-new-doc" class="btn btn-ink btn-sm">+ Carta Manual</button>
          </div>
          <p class="muted-note" style="font-size:0.76rem; margin-bottom:0.5rem;">Documentos enviados pelo Mestre via QR (<code>LA4:NOTE</code> e <code>LA4:CONT</code>) ficam arquivados automaticamente aqui.</p>

          ${visibleDocs.length ? `
            <div style="display:flex; flex-direction:column; gap:0.42rem; max-height:440px; overflow-y:auto;">
              ${visibleDocs.map((doc) => `
                <article class="feature-card" style="border-left-color:${doc.pinned ? "var(--gold)" : (doc.kind === "contrato" ? "var(--wax)" : "var(--steel)")};">
                  <div class="box-header" style="margin-bottom:0.12rem;">
                    <strong>${doc.pinned ? "⭐ " : ""}${doc.kind === "contrato" ? "📌" : "📜"} ${esc(doc.title || "Pergaminho")}</strong>
                    <div class="inline-controls">
                      <span class="badge badge-ink">Dia ${doc.day || 1}</span>
                      <button type="button" class="btn btn-ink btn-sm" data-pin-doc="${esc(doc.id)}" title="${doc.pinned ? "Desafixar" : "Fixar no topo"}">${doc.pinned ? "⭐" : "☆"}</button>
                      <button type="button" class="btn btn-ink btn-sm" data-edit-doc="${esc(doc.id)}" title="Editar">✏️</button>
                      <button type="button" class="btn btn-ink btn-sm" data-del-doc="${esc(doc.id)}" title="Apagar documento">✕</button>
                    </div>
                  </div>
                  ${doc.author ? `<div class="muted-note" style="font-size:0.74rem;">Remetente: <strong>${esc(doc.author)}</strong>${doc.receivedAt ? ` • ${esc(doc.receivedAt)}` : ""}</div>` : ""}
                  <p style="font-size:0.81rem; margin:0.25rem 0; white-space:pre-line;">${esc(doc.body || "")}</p>
                  ${doc.reward ? `<div class="badge badge-gold">💰 Recompensa: ${esc(doc.reward)}</div>` : ""}
                </article>`).join("")}
            </div>` : `<div class="muted-note" style="text-align:center; padding:0.75rem;">${q ? "Nenhuma carta ou pista encontrada para esta busca." : "Nenhuma carta ou pista arquivada ainda."}</div>`}
        </div>
      </div>
    `;

    const sInp = body.querySelector("#cr-search-quests");
    if (sInp) {
      sInp.oninput = (e) => {
        const pos = e.target.selectionStart;
        ui.searchQuests = e.target.value;
        renderMissoesAndDocsTab(prof, chr, body, rootContainer);
        const re = body.querySelector("#cr-search-quests");
        if (re) { re.focus(); try { re.setSelectionRange(pos, pos); } catch (_) {} }
      };
    }

    body.querySelectorAll("[data-qf]").forEach((btn) => {
      btn.onclick = () => {
        ui.questFilter = btn.dataset.qf;
        playSfx("click");
        renderMissoesAndDocsTab(prof, chr, body, rootContainer);
      };
    });

    const addQuestFn = () => {
      const inp = body.querySelector("#cr-quest-inp");
      const text = inp ? inp.value.trim() : "";
      if (!text) return;
      chr.quests.unshift({ id: genLocalId("q"), title: text, text, status: "ativa", done: false, pinned: false, reward: "", notes: "" });
      st.save("chronicle:quest-add");
      playSfx("click");
      render(prof, rootContainer);
    };

    body.querySelector("#btn-cr-add-quest").onclick = addQuestFn;
    const qInp = body.querySelector("#cr-quest-inp");
    if (qInp) qInp.onkeydown = (e) => { if (e.key === "Enter") addQuestFn(); };

    body.querySelectorAll("[data-toggle-quest]").forEach((chk) => {
      chk.onchange = () => {
        const target = chr.quests.find((x) => x && x.id === chk.dataset.toggleQuest);
        if (target) {
          target.done = chk.checked;
          target.status = chk.checked ? "concluida" : "ativa";
        }
        st.save("chronicle:quest-toggle");
        render(prof, rootContainer);
      };
    });

    body.querySelectorAll("[data-pin-quest]").forEach((b) => {
      b.onclick = () => {
        const target = chr.quests.find((x) => x && x.id === b.dataset.pinQuest);
        if (target) target.pinned = !target.pinned;
        st.save("chronicle:quest-pin");
        playSfx("click");
        renderMissoesAndDocsTab(prof, chr, body, rootContainer);
      };
    });

    body.querySelectorAll("[data-edit-quest]").forEach((b) => {
      b.onclick = () => {
        const target = chr.quests.find((x) => x && x.id === b.dataset.editQuest);
        if (target) openEditQuestModal(prof, chr, target, rootContainer);
      };
    });

    body.querySelectorAll("[data-del-quest]").forEach((b) => {
      b.onclick = () => {
        chr.quests = chr.quests.filter((x) => x && x.id !== b.dataset.delQuest);
        st.save("chronicle:quest-del");
        render(prof, rootContainer);
      };
    });

    body.querySelectorAll("[data-pin-doc]").forEach((b) => {
      b.onclick = () => {
        const target = chr.documents.find((x) => x && x.id === b.dataset.pinDoc);
        if (target) target.pinned = !target.pinned;
        st.save("chronicle:doc-pin");
        playSfx("click");
        renderMissoesAndDocsTab(prof, chr, body, rootContainer);
      };
    });

    body.querySelectorAll("[data-edit-doc]").forEach((b) => {
      b.onclick = () => {
        const target = chr.documents.find((x) => x && x.id === b.dataset.editDoc);
        if (target) openEditDocModal(prof, chr, target, rootContainer);
      };
    });

    body.querySelectorAll("[data-del-doc]").forEach((b) => {
      b.onclick = () => {
        chr.documents = chr.documents.filter((x) => x && x.id !== b.dataset.delDoc);
        st.save("chronicle:doc-del");
        playSfx("click");
        render(prof, rootContainer);
      };
    });

    body.querySelector("#btn-cr-new-doc").onclick = () => {
      if (!sh) return;
      const mBody = sh.openDialog("📜 Arquivar Carta ou Pista", `
        <div class="no-glossary">
          <div class="field-pair">
            <label for="nd-title">Título *<input type="text" id="nd-title" name="newDocTitle" placeholder="Ex.: Bilhete da Taverna"></label>
            <label for="nd-author">Autor / Fonte<input type="text" id="nd-author" name="newDocAuthor" placeholder="Ex.: Mensageiro encapuzado"></label>
          </div>
          <label for="nd-body" class="mini-label" style="display:block; margin-top:0.45rem;">Texto da Carta / Pista
            <textarea id="nd-body" name="newDocBody" rows="4" style="width:100%; margin-top:0.2rem;" placeholder="Transcreva a pista, mapa ou bilhete..."></textarea>
          </label>
          <div style="text-align:right; margin-top:0.65rem;">
            <button type="button" id="btn-nd-save" class="btn btn-gold">💾 Arquivar</button>
          </div>
        </div>
      `, "modal-sm");
      if (!mBody) return;
      mBody.querySelector("#btn-nd-save").onclick = () => {
        const title = mBody.querySelector("#nd-title").value.trim();
        const text = mBody.querySelector("#nd-body").value.trim();
        if (!title && !text) { toast("⚠️ Escreva um título ou conteúdo."); return; }
        const camp = typeof st.getCampaign === "function" ? st.getCampaign() : null;
        chr.documents.unshift({
          id: genLocalId("doc"),
          kind: "carta",
          title: title || "Pista Manuscrita",
          author: mBody.querySelector("#nd-author").value.trim() || "Anotação Pessoal",
          body: text,
          pinned: false,
          receivedAt: typeof st.nowShortBr === "function" ? st.nowShortBr() : "",
          day: (camp && camp.time && camp.time.day) || 1
        });
        st.save("chronicle:doc-add");
        playSfx("page");
        sh.closeDialog();
        render(prof, rootContainer);
      };
    };

    enhanceScope(body);
  }

  /* --------------------------------------------------------------------------
     6. ABA 3: GRUPO & CARTÕES DE ALIADO (`LA4:ALLY`)
     -------------------------------------------------------------------------- */
  function renderGrupoTab(prof, camp, partyRoster, body, rootContainer) {
    const st = getStore();

    body.innerHTML = `
      <div class="parchment-box">
        <div class="box-header">
          <div>
            <h3>🛡️ Companheiros de Grupo (${partyRoster.length})</h3>
            <p class="muted-note" style="margin:0.15rem 0 0;">Escaneie o <strong>🛡️ Meu Cartão QR</strong> dos outros jogadores da mesa para manter o resumo do grupo sempre à mão.</p>
          </div>
          <div class="inline-controls wrap">
            <button type="button" id="btn-grp-my-qr" class="btn btn-emerald btn-sm">🛡️ Mostrar Meu Cartão QR</button>
            <button type="button" id="btn-grp-scan" class="btn btn-gold btn-sm">📷 Escanear Aliado</button>
          </div>
        </div>

        ${partyRoster.length ? `
          <div class="card-grid" style="margin-top:0.55rem;">
            ${partyRoster.map((ally, idx) => `
              <article class="feature-card" style="border-left-color:var(--steel);">
                <div class="box-header" style="margin-bottom:0.15rem;">
                  <strong>🛡️ ${esc(ally.name || "Aliado")}</strong>
                  <div class="inline-controls">
                    <span class="badge badge-gold">Nv. ${ally.lvl || 1}</span>
                    <button type="button" class="btn btn-ink btn-sm" data-del-ally="${idx}" title="Remover cartão">✕</button>
                  </div>
                </div>
                <div class="muted-note" style="font-size:0.76rem;">${esc(ally.sp || "")} • ${esc(ally.cls || "")}</div>
                <div class="tag-list" style="margin-top:0.3rem;">
                  <span class="badge badge-emerald">❤️ ${ally.hp != null ? ally.hp : "?"}/${ally.hpMax != null ? ally.hpMax : "?"}</span>
                  <span class="badge badge-steel">🛡️ CA ${ally.ac || 10}</span>
                  ${(ally.cond || []).map((c) => `<span class="badge badge-wax">${esc(c)}</span>`).join("")}
                </div>
                ${ally.motto ? `<div class="muted-note" style="font-style:italic; margin-top:0.3rem; font-size:0.78rem;">"${esc(ally.motto)}"</div>` : ""}
                ${(ally.titles && ally.titles.length) ? `
                  <div class="tag-list" style="margin-top:0.3rem;">
                    ${ally.titles.map((t) => `<span class="tag-chip" style="font-size:0.7rem;">👑 ${esc(t)}</span>`).join("")}
                  </div>` : ""}
                ${ally.updatedAt ? `<div class="muted-note" style="font-size:0.7rem; margin-top:0.25rem;">Atualizado: ${esc(ally.updatedAt)}</div>` : ""}
              </article>`).join("")}
          </div>` : `
          <div class="muted-note" style="text-align:center; padding:1.1rem;">
            Nenhum Cartão de Aliado escaneado ainda. Troque códigos <strong>🛡️ Meu Cartão QR</strong> com o grupo na mesa!
          </div>`}
      </div>
    `;

    body.querySelector("#btn-grp-my-qr").onclick = () => showMyAllyCardQr(prof);
    body.querySelector("#btn-grp-scan").onclick = openUnifiedQrScanner;
    body.querySelectorAll("[data-del-ally]").forEach((b) => {
      b.onclick = () => {
        camp.partyRoster.splice(parseInt(b.dataset.delAlly, 10), 1);
        st.save("chronicle:ally-del");
        playSfx("click");
        render(prof, rootContainer);
      };
    });
  }

  /* --------------------------------------------------------------------------
     7. ABA 4: BIOGRAFIA, LEMA, RESUMO DE SESSÃO & LINHA DO TEMPO (COM BUSCA)
     -------------------------------------------------------------------------- */
  function renderDiarioTab(prof, chr, body, rootContainer, activeTitles) {
    const st = getStore();
    const q = norm(ui.searchTimeline);
    const visibleTimeline = chr.timeline.filter((ev) =>
      !q || norm(`${ev.title || ""} ${ev.text || ""} dia ${ev.day || 1}`).includes(q)
    );

    body.innerHTML = `
      <div class="two-col-layout">
        <div class="parchment-box no-glossary">
          <div class="box-header">
            <h3>✒️ Lema, Biografia &amp; Notas</h3>
            <button type="button" id="btn-cr-diario-copy" class="btn btn-gold btn-sm">📋 Copiar Resumo</button>
          </div>
          <label for="cr-motto" class="mini-label" style="display:block;">💬 Lema / Frase Marcante (aparece no Cartão QR de Aliado)
            <input type="text" id="cr-motto" name="chronicleMotto" value="${esc((prof.appearance && prof.appearance.motto) || "")}" placeholder="Ex.: Nenhuma melodia sobrevive ao silêncio eterno." style="width:100%; margin-top:0.2rem;">
          </label>
          <label for="cr-bio" class="mini-label" style="display:block; margin-top:0.45rem;">História &amp; Personalidade
            <textarea id="cr-bio" name="chronicleBio" rows="3" style="width:100%; margin-top:0.2rem;" placeholder="Passado, motivações, vínculos e defeitos...">${esc(chr.bio || "")}</textarea>
          </label>
          <label for="cr-allies" class="mini-label" style="display:block; margin-top:0.45rem;">Aliados, Facções &amp; Inimigos
            <textarea id="cr-allies" name="chronicleAllies" rows="2" style="width:100%; margin-top:0.2rem;" placeholder="NPCs importantes, guildas, dívidas...">${esc(chr.allies || "")}</textarea>
          </label>
          <label for="cr-notes" class="mini-label" style="display:block; margin-top:0.45rem;">Anotações Livres de Sessão
            <textarea id="cr-notes" name="chronicleNotes" rows="3" style="width:100%; margin-top:0.2rem;" placeholder="Pistas, enigmas, códigos...">${esc(chr.notes || "")}</textarea>
          </label>
        </div>

        <div class="parchment-box">
          <div class="box-header">
            <h3>📖 Linha do Tempo (${visibleTimeline.length}${q ? `/${chr.timeline.length}` : ""})</h3>
          </div>
          <div class="field-pair no-glossary" style="margin-bottom:0.45rem;">
            <input type="text" id="cr-ev-title" name="chronicleEventTitle" placeholder="Título do registro (ex.: Sessão 12)...">
            <div class="inline-controls">
              <input type="text" id="cr-ev-text" name="chronicleEventText" placeholder="Resumo do ocorrido..." style="flex:1;">
              <button type="button" id="btn-cr-add-ev" class="btn btn-gold btn-sm">+ Anotar</button>
            </div>
          </div>

          <div class="shelf-controls-row no-glossary" style="margin-bottom:0.45rem;">
            <input type="text" id="cr-search-timeline" name="chronicleSearchTimeline" placeholder="🔍 Filtrar linha do tempo por sessão, NPC ou dia..." value="${esc(ui.searchTimeline)}">
          </div>

          <div style="display:flex; flex-direction:column; gap:0.4rem; max-height:430px; overflow-y:auto;">
            ${visibleTimeline.length ? visibleTimeline.map((ev) => `
              <div class="feature-card" style="border-left-color:var(--gold);">
                <div class="box-header" style="margin-bottom:0.1rem;">
                  <strong>Dia ${ev.day || 1} — ${esc(ev.title || "Registro")}</strong>
                  <div class="inline-controls">
                    ${ev.dateBr ? `<small class="muted-note">${esc(ev.dateBr)}</small>` : ""}
                    <button type="button" class="btn btn-ink btn-sm" data-del-ev="${esc(ev.id)}" title="Remover registro">✕</button>
                  </div>
                </div>
                <p style="font-size:0.8rem; margin:0;">${esc(ev.text || "")}</p>
              </div>`).join("") : `<p class="muted-note">${q ? "Nenhum registro encontrado para esta busca." : "Os marcos de ascensão, fórmulas aprendidas, títulos conquistados e suas notas de sessão aparecerão aqui."}</p>`}
          </div>
        </div>
      </div>
    `;

    body.querySelector("#btn-cr-diario-copy").onclick = () => copySessionSummary(prof, chr, activeTitles);

    const mottoEl = body.querySelector("#cr-motto");
    if (mottoEl) {
      mottoEl.onchange = () => {
        if (!prof.appearance) prof.appearance = {};
        prof.appearance.motto = mottoEl.value.trim();
        st.save("chronicle:motto");
      };
    }

    const bindField = (id, key) => {
      const el = body.querySelector(id);
      if (el) el.onchange = () => { chr[key] = el.value; st.save(`chronicle:${key}`); };
    };
    bindField("#cr-bio", "bio");
    bindField("#cr-allies", "allies");
    bindField("#cr-notes", "notes");

    const sTime = body.querySelector("#cr-search-timeline");
    if (sTime) {
      sTime.oninput = (e) => {
        const pos = e.target.selectionStart;
        ui.searchTimeline = e.target.value;
        renderDiarioTab(prof, chr, body, rootContainer, activeTitles);
        const re = body.querySelector("#cr-search-timeline");
        if (re) { re.focus(); try { re.setSelectionRange(pos, pos); } catch (_) {} }
      };
    }

    const addEventFn = () => {
      const title = body.querySelector("#cr-ev-title").value.trim();
      const text = body.querySelector("#cr-ev-text").value.trim();
      if (!title && !text) return;
      const camp = typeof st.getCampaign === "function" ? st.getCampaign() : null;
      chr.timeline.unshift({
        id: genLocalId("ev"),
        day: (camp && camp.time && camp.time.day) || 1,
        dateBr: typeof st.nowShortBr === "function" ? st.nowShortBr() : "",
        kind: "diary",
        title: title || "Anotação de Diário",
        text: text || title
      });
      st.save("chronicle:ev-add");
      playSfx("page");
      render(prof, rootContainer);
    };

    body.querySelector("#btn-cr-add-ev").onclick = addEventFn;
    const evTxtInp = body.querySelector("#cr-ev-text");
    if (evTxtInp) evTxtInp.onkeydown = (e) => { if (e.key === "Enter") addEventFn(); };

    body.querySelectorAll("[data-del-ev]").forEach((b) => {
      b.onclick = () => {
        chr.timeline = chr.timeline.filter((x) => x && x.id !== b.dataset.delEv);
        st.save("chronicle:ev-del");
        render(prof, rootContainer);
      };
    });
  }

  global.LIVRO_ALMA_CRONICA = {
    render,
    copySessionSummary
  };
})(window);
