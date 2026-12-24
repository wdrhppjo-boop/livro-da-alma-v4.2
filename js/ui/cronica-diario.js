/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 3, ENTREGA 3.6: FICHA — CRÔNICA, TÍTULOS & DIÁRIO
   Arquivo: js/ui/cronica-diario.js
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/qr-engine.js (LIVRO_ALMA_QR)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - data/titulos/registro-titulos.js (LIVRO_ALMA_TITULOS)
     - data/bancadas/venenos.js (LIVRO_ALMA_VENENOS)
   Novidades & Evoluções v4.3:
     - Integração total à Central QR Unificada (`LIVRO_ALMA_QR`):
         * Leitor QR Híbrido (Câmera + Print + Colar LA4) para Títulos (`TITL`),
           Cartas (`NOTE`), Contratos (`CONT`), Aliados (`ALLY`), XP/Marcos
           (`XPML`) e Desbloqueios (`UNLK`)
         * Emissor de **Cartão de Aliado (`LA4:ALLY`)** em 1 toque para que os
           companheiros de mesa escaneiem sua ficha resumida
         * Suporte retrocompatível para colar Pergaminhos de Fórmulas JSON
     - **Histórico de Despertares do Livro Vivo**: exibe cronologicamente cada
       aba, mecânica, patamar físico do livro, subclasse e marco conquistado
     - **Arquivo de Cartas, Pergaminhos & Pistas**: lê e gerencia documentos
       recebidos do Mestre via QR (`NOTE`/`CONT`), além de notas manuscritas
     - **Painel do Grupo (`camp.partyRoster`)**: visualiza os Cartões de Aliado
       escaneados na mesa (PV, CA, condições, lema e títulos dos companheiros)
     - Compatibilidade total de missões (formato manual e formato `LA4:CONT`)
       + edição do **Lema / Frase Marcante** (`prof.appearance.motto`)
   ============================================================================ */

(function (global) {
  "use strict";

  const ui = {
    activeTab: "titulos" // titulos | missoes | grupo | diario
  };

  /* --------------------------------------------------------------------------
     1. ACESSORES SEGUROS & UTILITÁRIOS
     -------------------------------------------------------------------------- */
  function getStore()   { return global.LIVRO_ALMA_STORE || null; }
  function getShell()   { return global.LIVRO_ALMA_SHELL || null; }
  function getQr()      { return global.LIVRO_ALMA_QR || null; }
  function getTitles()  { return global.LIVRO_ALMA_TITULOS || null; }
  function getVenenos() { return global.LIVRO_ALMA_VENENOS || null; }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function playSfx(name) {
    const sh = getShell();
    if (sh && typeof sh.playSfx === "function") sh.playSfx(name);
  }

  function toast(html, ms) {
    const sh = getShell();
    if (sh && typeof sh.toast === "function") sh.toast(html, ms);
  }

  function ensureChronicle(prof) {
    if (!prof.chronicle || typeof prof.chronicle !== "object") {
      prof.chronicle = { bio: "", appearance: "", allies: "", notes: "", quests: [], documents: [], timeline: [] };
    }
    if (!Array.isArray(prof.chronicle.quests)) prof.chronicle.quests = [];
    if (!Array.isArray(prof.chronicle.documents)) prof.chronicle.documents = [];
    if (!Array.isArray(prof.chronicle.timeline)) prof.chronicle.timeline = [];
    if (!prof.appearance || typeof prof.appearance !== "object") prof.appearance = { motto: "" };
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

    // 1. Histórico direto do sistema de Desabrochar (`prof.bloom.history`)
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

    // 2. Marcos de Ascensão, Títulos e Desbloqueios registrados na Timeline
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
     2. AÇÕES INTERATIVAS (QR UNIFICADO, CARTÃO DE ALIADO, FÓRMULAS & ROLADORES)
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
        // Se for um código LA4 válido, despacha pelo motor novo automaticamente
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
    playSfx(res.triggered || res.isBad ? "jam" : "dice");
    const msg = res.text || `${titleName}: rolou ${res.roll} (${res.label || ""})`;
    toast(`🎲 <strong>${esc(titleName)}:</strong> ${esc(msg)}`, 5000);
  }

  /* --------------------------------------------------------------------------
     3. RENDER PRINCIPAL DA SUB-ABA CRÔNICA, TÍTULOS & DIÁRIO (v4.3)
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

    container.innerHTML = `
      <!-- CABEÇALHO DA CRÔNICA & AÇÕES QR -->
      <div class="parchment-box" style="margin-bottom:0.75rem;">
        <div class="box-header">
          <div>
            <h2>📜 Crônica, Títulos &amp; Despertares</h2>
            <div class="tag-list" style="margin-top:0.2rem;">
              <span class="badge badge-arcane">${esc(tier.icon)} ${esc(tier.name)}</span>
              <span class="badge badge-gold">👑 ${activeTitles.length} Título(s)</span>
              <span class="badge badge-emerald">🌸 ${awakenings.length} Despertar(es)</span>
              <span class="badge badge-steel">📜 ${chr.documents.length} Carta(s)</span>
            </div>
          </div>
          <div class="inline-controls wrap">
            <button type="button" id="btn-cr-scan-qr" class="btn btn-gold btn-sm">📷 Ler QR (LA4)</button>
            <button type="button" id="btn-cr-ally-qr" class="btn btn-emerald btn-sm">🛡️ Meu Cartão QR</button>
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
    else renderDiarioTab(prof, chr, body, container);
  }

  /* --------------------------------------------------------------------------
     4. ABA 1: TÍTULOS CONQUISTADOS & HISTÓRICO DE DESPERTARES DO LIVRO VIVO
     -------------------------------------------------------------------------- */
  function renderTitulosAndAwakeningsTab(prof, body, rootContainer, activeTitles, awakenings, titApi) {
    const st = getStore();

    body.innerHTML = `
      <div class="two-col-layout">
        <!-- TÍTULOS CONQUISTADOS (ZERO-SPOILER) -->
        <div class="parchment-box">
          <div class="box-header">
            <h3>👑 Títulos Conquistados (${activeTitles.length})</h3>
            <span class="badge badge-ink">Harpia → Marut</span>
          </div>
          ${activeTitles.length ? `
            <div style="display:flex; flex-direction:column; gap:0.45rem;">
              ${activeTitles.map((tObj) => {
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
            <p class="muted-note">Nenhum Título conquistado ainda. À medida que seus feitos marcarem o mundo, o Mestre concederá Títulos (ou enviará um QR <code>LA4:TITL</code>) que aparecerão automaticamente aqui!</p>`}
        </div>

        <!-- HISTÓRICO DE DESPERTARES DO LIVRO VIVO -->
        <div class="parchment-box">
          <div class="box-header">
            <h3>🌸 Histórico de Despertares do Livro Vivo</h3>
            <span class="badge badge-arcane">${awakenings.length} registro(s)</span>
          </div>
          <p class="muted-note" style="font-size:0.78rem; margin-bottom:0.5rem;">Cada aba, bancada, patamar físico do livro e marco heroico que desabrochou durante a jornada fica eternizado abaixo.</p>
          ${awakenings.length ? `
            <div style="display:flex; flex-direction:column; gap:0.38rem; max-height:460px; overflow-y:auto;">
              ${awakenings.map((aw) => `
                <div class="feature-card" style="border-left-color:var(--arcane);">
                  <div class="box-header" style="margin-bottom:0.1rem;">
                    <strong>${esc(aw.icon)} ${esc(aw.title)}</strong>
                    ${aw.meta ? `<small class="muted-note">${esc(aw.meta)}</small>` : ""}
                  </div>
                  ${aw.desc ? `<p style="font-size:0.79rem; margin:0;">${esc(aw.desc)}</p>` : ""}
                </div>`).join("")}
            </div>` : `
            <div class="muted-note" style="padding:0.75rem; text-align:center;">Sua jornada está apenas começando. Suba de nível, adquira kits de bancada ou desperte sua primeira Relíquia para ver o Livro desabrochar!</div>`}
        </div>
      </div>
    `;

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
  }

  /* --------------------------------------------------------------------------
     5. ABA 2: MISSÕES & CONTRATOS + CARTAS, PERGAMINHOS & PISTAS (QR)
     -------------------------------------------------------------------------- */
  function renderMissoesAndDocsTab(prof, chr, body, rootContainer) {
    const st = getStore();
    const sh = getShell();

    body.innerHTML = `
      <div class="two-col-layout">
        <!-- MISSÕES & CONTRATOS -->
        <div class="parchment-box">
          <div class="box-header">
            <h3>🗺️ Missões, Contratos &amp; Rumores (${chr.quests.length})</h3>
          </div>
          <div class="inline-controls wrap" style="margin-bottom:0.55rem;">
            <input type="text" id="cr-quest-inp" name="chronicleNewQuest" placeholder="Nova missão, contrato ou objetivo..." style="flex:1;">
            <button type="button" id="btn-cr-add-quest" class="btn btn-emerald btn-sm">+ Missão</button>
          </div>
          ${chr.quests.length ? chr.quests.map((q, idx) => {
            const qTitle = q.title || q.text || "Missão";
            const qNotes = q.notes || "";
            const qDone = Boolean(q.done || q.status === "concluida");
            return `
              <div class="vault-item" style="align-items:flex-start;">
                <label for="cr-q-${idx}" style="flex:1; cursor:pointer; ${qDone ? "text-decoration:line-through; opacity:0.65;" : ""}">
                  <input type="checkbox" id="cr-q-${idx}" name="chronicleQuest_${idx}" data-toggle-quest="${idx}" ${qDone ? "checked" : ""}>
                  <strong>${esc(qTitle)}</strong>
                  ${qNotes ? `<div class="muted-note" style="font-size:0.76rem; margin-left:1.3rem;">${esc(qNotes)}</div>` : ""}
                </label>
                <button type="button" class="btn btn-ink btn-sm" data-del-quest="${idx}" title="Remover">✕</button>
              </div>`;
          }).join("") : `<div class="muted-note">Nenhuma missão ou contrato anotado ainda.</div>`}
        </div>

        <!-- CARTAS, PERGAMINHOS & PISTAS RECEBIDOS VIA QR -->
        <div class="parchment-box">
          <div class="box-header">
            <h3>📜 Cartas, Pergaminhos &amp; Pistas (${chr.documents.length})</h3>
            <button type="button" id="btn-cr-new-doc" class="btn btn-ink btn-sm">+ Carta Manual</button>
          </div>
          <p class="muted-note" style="font-size:0.76rem; margin-bottom:0.5rem;">Documentos enviados pelo Mestre via QR (<code>LA4:NOTE</code> e <code>LA4:CONT</code>) ficam arquivados automaticamente aqui.</p>

          ${chr.documents.length ? `
            <div style="display:flex; flex-direction:column; gap:0.42rem; max-height:420px; overflow-y:auto;">
              ${chr.documents.map((doc, idx) => `
                <article class="feature-card" style="border-left-color:${doc.kind === "contrato" ? "var(--wax)" : "var(--gold)"};">
                  <div class="box-header" style="margin-bottom:0.12rem;">
                    <strong>${doc.kind === "contrato" ? "📌" : "📜"} ${esc(doc.title || "Pergaminho")}</strong>
                    <div class="inline-controls">
                      <span class="badge badge-ink">Dia ${doc.day || 1}</span>
                      <button type="button" class="btn btn-ink btn-sm" data-del-doc="${idx}" title="Apagar documento">✕</button>
                    </div>
                  </div>
                  ${doc.author ? `<div class="muted-note" style="font-size:0.74rem;">Remetente: <strong>${esc(doc.author)}</strong>${doc.receivedAt ? ` • ${esc(doc.receivedAt)}` : ""}</div>` : ""}
                  <p style="font-size:0.81rem; margin:0.25rem 0; white-space:pre-line;">${esc(doc.body || "")}</p>
                  ${doc.reward ? `<div class="badge badge-gold">💰 Recompensa: ${esc(doc.reward)}</div>` : ""}
                </article>`).join("")}
            </div>` : `<div class="muted-note" style="text-align:center; padding:0.75rem;">Nenhuma carta ou pista arquivada ainda.</div>`}
        </div>
      </div>
    `;

    body.querySelector("#btn-cr-add-quest").onclick = () => {
      const inp = body.querySelector("#cr-quest-inp");
      const text = inp ? inp.value.trim() : "";
      if (!text) return;
      chr.quests.unshift({ id: `q_${Date.now()}`, title: text, text, status: "ativa", done: false });
      st.save("chronicle:quest-add");
      playSfx("click");
      render(prof, rootContainer);
    };

    body.querySelectorAll("[data-toggle-quest]").forEach((chk) => {
      chk.onchange = () => {
        const idx = parseInt(chk.dataset.toggleQuest, 10);
        if (chr.quests[idx]) {
          chr.quests[idx].done = chk.checked;
          chr.quests[idx].status = chk.checked ? "concluida" : "ativa";
        }
        st.save("chronicle:quest-toggle");
        render(prof, rootContainer);
      };
    });

    body.querySelectorAll("[data-del-quest]").forEach((b) => {
      b.onclick = () => {
        chr.quests.splice(parseInt(b.dataset.delQuest, 10), 1);
        st.save("chronicle:quest-del");
        render(prof, rootContainer);
      };
    });

    body.querySelectorAll("[data-del-doc]").forEach((b) => {
      b.onclick = () => {
        chr.documents.splice(parseInt(b.dataset.delDoc, 10), 1);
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
          id: st.genId("doc"),
          kind: "carta",
          title: title || "Pista Manuscrita",
          author: mBody.querySelector("#nd-author").value.trim() || "Anotação Pessoal",
          body: text,
          receivedAt: st.nowShortBr(),
          day: (camp && camp.time && camp.time.day) || 1
        });
        st.save("chronicle:doc-add");
        playSfx("page");
        sh.closeDialog();
        render(prof, rootContainer);
      };
    };
  }

  /* --------------------------------------------------------------------------
     6. ABA 3: GRUPO & CARTÕES DE ALIADO (`LA4:ALLY` — ESPIAR COMPANHEIRO)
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
     7. ABA 4: BIOGRAFIA, LEMA & LINHA DO TEMPO DA CRÔNICA
     -------------------------------------------------------------------------- */
  function renderDiarioTab(prof, chr, body, rootContainer) {
    const st = getStore();

    body.innerHTML = `
      <div class="two-col-layout">
        <!-- BIOGRAFIA, LEMA & NOTAS -->
        <div class="parchment-box">
          <div class="box-header">
            <h3>✒️ Lema, Biografia &amp; Notas</h3>
            <span class="badge badge-ink">Salva automaticamente</span>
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

        <!-- LINHA DO TEMPO DA JORNADA -->
        <div class="parchment-box">
          <div class="box-header">
            <h3>📖 Linha do Tempo da Crônica (${chr.timeline.length})</h3>
          </div>
          <div class="field-pair" style="margin-bottom:0.5rem;">
            <input type="text" id="cr-ev-title" name="chronicleEventTitle" placeholder="Título do registro (ex.: Sessão 12)...">
            <div class="inline-controls">
              <input type="text" id="cr-ev-text" name="chronicleEventText" placeholder="Resumo do ocorrido..." style="flex:1;">
              <button type="button" id="btn-cr-add-ev" class="btn btn-gold btn-sm">+ Anotar</button>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:0.4rem; max-height:460px; overflow-y:auto;">
            ${chr.timeline.length ? chr.timeline.map((ev, idx) => `
              <div class="feature-card" style="border-left-color:var(--gold);">
                <div class="box-header" style="margin-bottom:0.1rem;">
                  <strong>Dia ${ev.day || 1} — ${esc(ev.title || "Registro")}</strong>
                  <div class="inline-controls">
                    ${ev.dateBr ? `<small class="muted-note">${esc(ev.dateBr)}</small>` : ""}
                    <button type="button" class="btn btn-ink btn-sm" data-del-ev="${idx}" title="Remover registro">✕</button>
                  </div>
                </div>
                <p style="font-size:0.8rem; margin:0;">${esc(ev.text || "")}</p>
              </div>`).join("") : `<p class="muted-note">Os marcos de ascensão, fórmulas aprendidas, títulos conquistados e suas notas de sessão aparecerão aqui.</p>`}
          </div>
        </div>
      </div>
    `;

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

    body.querySelector("#btn-cr-add-ev").onclick = () => {
      const title = body.querySelector("#cr-ev-title").value.trim();
      const text = body.querySelector("#cr-ev-text").value.trim();
      if (!title && !text) return;
      const camp = typeof st.getCampaign === "function" ? st.getCampaign() : null;
      chr.timeline.unshift({
        id: typeof st.genId === "function" ? st.genId("ev") : `ev_${Date.now()}`,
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

    body.querySelectorAll("[data-del-ev]").forEach((b) => {
      b.onclick = () => {
        chr.timeline.splice(parseInt(b.dataset.delEv, 10), 1);
        st.save("chronicle:ev-del");
        render(prof, rootContainer);
      };
    });
  }

  global.LIVRO_ALMA_CRONICA = {
    render
  };
})(window);
