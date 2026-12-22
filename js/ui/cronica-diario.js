/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 7, ENTREGA 98: FICHA — CRÔNICA, DIÁRIO & TÍTULOS
   Arquivo: js/ui/cronica-diario.js
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/qr-engine.js (LIVRO_ALMA_QR)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - data/titulos/registro-titulos.js (LIVRO_ALMA_TITULOS)
     - data/bancadas/venenos.js (LIVRO_ALMA_VENENOS)
   Funcionalidades:
     - Exibição Zero-Spoiler dos Títulos Conquistados (Sistema Oficial de 150
       Títulos — Patamares Harpia → Marut) com roladores CSPRNG interativos
       (Proprietário, Amaldiçoado, Apostador, Vendedor, Ricardão, Procurado,
       Sortudo/Azarado e Intervenção Divina)
     - Receptor de Pacotes QR (`LA4:TITL` e pergaminhos de fórmulas)
     - Quadro de Missões & Objetivos, Biografia/Anotações e Linha do Tempo
   ============================================================================ */

(function (global) {
  "use strict";

  function getStore()   { return global.LIVRO_ALMA_STORE || null; }
  function getShell()   { return global.LIVRO_ALMA_SHELL || null; }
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

  function toast(html) {
    const sh = getShell();
    if (sh && typeof sh.toast === "function") sh.toast(html);
  }

  function ensureChronicle(prof) {
    if (!prof.chronicle || typeof prof.chronicle !== "object") {
      prof.chronicle = { bio: "", appearance: "", allies: "", notes: "", quests: [], timeline: [] };
    }
    if (!Array.isArray(prof.chronicle.quests)) prof.chronicle.quests = [];
    if (!Array.isArray(prof.chronicle.timeline)) prof.chronicle.timeline = [];
    return prof.chronicle;
  }

  function openReceiveQrModal(prof, container) {
    const sh = getShell();
    const titApi = getTitles();
    const venApi = getVenenos();
    if (!sh) return;

    const body = sh.openDialog("📲 Receber Pacote do Mestre (Código QR / JSON)", `
      <p class="muted-note">Cole aqui o código de Título (<code>LA4:TITL</code>) ou Pergaminho de Fórmula entregue pelo Mestre na mesa presencial.</p>
      <label for="qr-paste-input" class="mini-label" style="display:block; margin-top:0.45rem;">Código / Pacote do Mestre:
        <textarea id="qr-paste-input" name="qrPayloadPaste" rows="4" style="width:100%; margin-top:0.2rem;" placeholder='{"proto":"LA4:TITL","titleId":"bom_moco"}'></textarea>
      </label>
      <div style="text-align:right; margin-top:0.65rem;">
        <button type="button" id="btn-qr-apply" class="btn btn-gold">✅ Receber &amp; Registrar</button>
      </div>
    `, "modal-sm");
    if (!body) return;

    body.querySelector("#btn-qr-apply").onclick = () => {
      const raw = body.querySelector("#qr-paste-input").value.trim();
      if (!raw) { toast("⚠️ Cole o código antes de confirmar."); return; }

      try {
        let payload = null;
        if (global.LIVRO_ALMA_QR && typeof global.LIVRO_ALMA_QR.decodePayload === "function") {
          payload = global.LIVRO_ALMA_QR.decodePayload(raw);
        }
        if (!payload) {
          const cleaned = raw.replace(/^LA4:[A-Z]+:/, "");
          payload = JSON.parse(cleaned);
        }

        if (payload && (payload.kind === "titulo" || payload.proto === "LA4:TITL" || payload.titleId) && titApi) {
          const res = titApi.applyTitleQrPayload(payload, prof);
          if (!res.ok) throw new Error(res.reason || "Não foi possível aplicar o Título.");
          playSfx("unlock");
          sh.closeDialog();
          sh.renderHeaderAndChrome();
          render(prof, container);
          toast(`👑 Título recebido: <strong>${esc(res.title.name)}</strong>!`);
          return;
        }

        if (payload && payload.kind === "receita_veneno" && venApi) {
          const res = venApi.applyFormulaQrPayload(payload, prof);
          if (!res.ok) throw new Error(res.reason || "Não foi possível aprender a fórmula.");
          playSfx("unlock");
          sh.closeDialog();
          render(prof, container);
          toast(`🧪 Fórmula aprendida: <strong>${esc(res.poison.name)}</strong>!`);
          return;
        }

        throw new Error("Formato de pacote não reconhecido.");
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

  function render(prof, container) {
    const st = getStore();
    const sh = getShell();
    const titApi = getTitles();
    if (!prof || !prof.character || !container || !st) return;

    const chr = ensureChronicle(prof);
    const activeTitles = (titApi && typeof titApi.getActiveTitles === "function") ? titApi.getActiveTitles(prof) : [];
    const isGm = Boolean(typeof st.isGmUnlocked === "function" && st.isGmUnlocked());

    container.innerHTML = `
      <!-- SEÇÃO 1: TÍTULOS CONQUISTADOS (SISTEMA OFICIAL DE 150 TÍTULOS — ZERO-SPOILER) -->
      <div class="parchment-box" style="margin-bottom:0.75rem;">
        <div class="box-header">
          <div>
            <h2>👑 Títulos Conquistados (${activeTitles.length})</h2>
            <p class="muted-note">Concedidos pelo Mestre conforme seus feitos na campanha (Patamares Harpia → Marut, sem limite numérico).</p>
          </div>
          <div class="inline-controls wrap">
            <button type="button" id="btn-cr-qr" class="btn btn-gold btn-sm">📲 Receber Código QR</button>
            ${isGm ? `<button type="button" id="btn-cr-goto-gm" class="btn btn-wax btn-sm">👑 Conceder no Hub do Mestre</button>` : ""}
          </div>
        </div>

        ${activeTitles.length ? `
          <div class="card-grid">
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
                  <p style="font-size:0.8rem;">${esc(tObj.effect || tObj.summary || "")}</p>
                  ${tObj.choiceValue ? `<div class="muted-note"><strong>Escolha registrada:</strong> ${esc(tObj.choiceValue)}</div>` : ""}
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
          <p class="muted-note">Nenhum Título conquistado ainda. À medida que suas ações marcarem o mundo, o Mestre concederá Títulos que aparecerão automaticamente aqui!</p>`}
      </div>

      <!-- SEÇÃO 2: MISSÕES + BIOGRAFIA + LINHA DO TEMPO -->
      <div class="two-col-layout">
        <!-- ESQUERDA: MISSÕES & BIOGRAFIA -->
        <div style="display:flex; flex-direction:column; gap:0.75rem;">
          <div class="parchment-box">
            <div class="box-header">
              <h3>🗺️ Missões &amp; Rumores (${chr.quests.length})</h3>
            </div>
            <div class="inline-controls wrap" style="margin-bottom:0.5rem;">
              <input type="text" id="cr-quest-inp" name="chronicleNewQuest" placeholder="Nova missão, contrato ou objetivo..." style="flex:1;">
              <button type="button" id="btn-cr-add-quest" class="btn btn-emerald btn-sm">+ Missão</button>
            </div>
            ${chr.quests.length ? chr.quests.map((q, idx) => `
              <div class="vault-item">
                <label for="cr-q-${idx}" class="inline-field" style="flex:1; font-weight:600; ${q.done ? "text-decoration:line-through; opacity:0.65;" : ""}">
                  <input type="checkbox" id="cr-q-${idx}" name="chronicleQuest_${idx}" data-toggle-quest="${idx}" ${q.done ? "checked" : ""}>
                  <span>${esc(q.text)}</span>
                </label>
                <button type="button" class="btn btn-ink btn-sm" data-del-quest="${idx}">✕</button>
              </div>`).join("") : `<div class="muted-note">Nenhuma missão anotada.</div>`}
          </div>

          <div class="parchment-box">
            <div class="box-header">
              <h3>✒️ Biografia, Aliados &amp; Notas</h3>
              <span class="badge badge-ink">Salva automaticamente</span>
            </div>
            <label for="cr-bio" class="mini-label" style="display:block;">História &amp; Personalidade
              <textarea id="cr-bio" name="chronicleBio" rows="3" style="width:100%; margin-top:0.2rem;" placeholder="Passado, motivações, vínculos e defeitos...">${esc(chr.bio || "")}</textarea>
            </label>
            <label for="cr-allies" class="mini-label" style="display:block; margin-top:0.45rem;">Aliados, Facções &amp; Inimigos
              <textarea id="cr-allies" name="chronicleAllies" rows="2" style="width:100%; margin-top:0.2rem;" placeholder="NPCs importantes, guildas, dívidas...">${esc(chr.allies || "")}</textarea>
            </label>
            <label for="cr-notes" class="mini-label" style="display:block; margin-top:0.45rem;">Anotações Livres de Sessão
              <textarea id="cr-notes" name="chronicleNotes" rows="3" style="width:100%; margin-top:0.2rem;" placeholder="Pistas, enigmas, códigos...">${esc(chr.notes || "")}</textarea>
            </label>
          </div>
        </div>

        <!-- DIREITA: LINHA DO TEMPO DA JORNADA -->
        <div class="parchment-box">
          <div class="box-header">
            <h3>📜 Linha do Tempo da Crônica (${chr.timeline.length})</h3>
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
                <p style="font-size:0.8rem;">${esc(ev.text || "")}</p>
              </div>`).join("") : `<p class="muted-note">Os marcos de evolução, fórmulas aprendidas, títulos conquistados e suas notas de sessão aparecerão aqui.</p>`}
          </div>
        </div>
      </div>
    `;

    /* ==================== EVENTOS ==================== */
    container.querySelector("#btn-cr-qr").onclick = () => openReceiveQrModal(prof, container);
    const btnGm = container.querySelector("#btn-cr-goto-gm");
    if (btnGm && sh) btnGm.onclick = () => sh.switchView("view-mestre");

    container.querySelectorAll("[data-save-tit-choice]").forEach((b) => {
      b.onclick = () => {
        const tid = b.dataset.saveTitChoice;
        const inp = container.querySelector(`#tit-choice-${tid}`);
        const val = inp ? inp.value.trim() : "";
        if (!val) return;
        const entry = (prof.titles || []).find((x) => x && x.id === tid && !x.revoked);
        if (entry) entry.choiceValue = val;
        st.save("titles:choice");
        if (typeof st.notifyVitalsRecalc === "function") st.notifyVitalsRecalc(prof, "titles:choice");
        playSfx("unlock");
        render(prof, container);
        toast("✅ Escolha do Título salva!");
      };
    });

    container.querySelectorAll("[data-tit-roller]").forEach((b) => {
      b.onclick = () => triggerTitleRoller(b.dataset.titRoller, b.dataset.titName, prof);
    });

    // Missões
    container.querySelector("#btn-cr-add-quest").onclick = () => {
      const inp = container.querySelector("#cr-quest-inp");
      const text = inp ? inp.value.trim() : "";
      if (!text) return;
      chr.quests.unshift({ id: `q_${Date.now()}`, text, done: false });
      st.save("chronicle:quest-add");
      playSfx("click");
      render(prof, container);
    };
    container.querySelectorAll("[data-toggle-quest]").forEach((chk) => {
      chk.onchange = () => {
        const idx = parseInt(chk.dataset.toggleQuest, 10);
        if (chr.quests[idx]) chr.quests[idx].done = chk.checked;
        st.save("chronicle:quest-toggle");
        render(prof, container);
      };
    });
    container.querySelectorAll("[data-del-quest]").forEach((b) => {
      b.onclick = () => {
        chr.quests.splice(parseInt(b.dataset.delQuest, 10), 1);
        st.save("chronicle:quest-del");
        render(prof, container);
      };
    });

    // Biografia & Notas
    const bindField = (id, key) => {
      const el = container.querySelector(id);
      if (el) el.onchange = () => { chr[key] = el.value; st.save(`chronicle:${key}`); };
    };
    bindField("#cr-bio", "bio");
    bindField("#cr-allies", "allies");
    bindField("#cr-notes", "notes");

    // Linha do Tempo
    container.querySelector("#btn-cr-add-ev").onclick = () => {
      const title = container.querySelector("#cr-ev-title").value.trim();
      const text = container.querySelector("#cr-ev-text").value.trim();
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
      render(prof, container);
    };
    container.querySelectorAll("[data-del-ev]").forEach((b) => {
      b.onclick = () => {
        chr.timeline.splice(parseInt(b.dataset.delEv, 10), 1);
        st.save("chronicle:ev-del");
        render(prof, container);
      };
    });
  }

  global.LIVRO_ALMA_CRONICA = {
    render
  };
})(window);
