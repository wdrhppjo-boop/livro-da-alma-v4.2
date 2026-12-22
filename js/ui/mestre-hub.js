/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 9, ENTREGA 111: HUB EXCLUSIVO DO MESTRE
   Arquivo: js/ui/mestre-hub.js
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/qr-engine.js (LIVRO_ALMA_QR)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - js/ui/inventario.js (LIVRO_ALMA_INVENTARIO)
     - data/titulos/registro-titulos.js (LIVRO_ALMA_TITULOS)
     - data/monstros/registro-monstros.js (LIVRO_ALMA_MONSTROS)
     - data/bancadas/venenos.js (LIVRO_ALMA_VENENOS)
     - data/codex/dmg-itens-magicos.js (GRIMORIO_DMG_ITENS)
     - data/codex/dmg-regras-tesouros.js (GRIMORIO_DMG_TESOUROS)
   Funcionalidades Exclusivas do Mestre (PIN):
     1. Biblioteca Completa dos 150 Títulos (6 Patamares Harpia → Marut,
        3 Naturezas, 9 Estilos, 4 Tipos de Efeito + Busca), Concessão/Revogação
        direta no herói ativo e Gerador de Código QR (`LA4:TITL`)
     2. Bestiário Completo (ND 0 a 30 sem Zero-Spoiler) + Criador de Criatura
        Customizada (salva na campanha e visível na Arena/Companheiros)
     3. Mesa & Regras da Campanha: PIN do Mestre, High Loot, Conceder XP/PO,
        Curar 100%, Gerador de Pergaminho QR de Venenos (30) e Atalhos rápidos
     4. Itens Mágicos & Tesouros DMG com envio direto ao Inventário do jogador
   ============================================================================ */

(function (global) {
  "use strict";

  let shellRef = null;
  let initialized = false;

  const ui = {
    activeTab: "titulos", // titulos | bestiario | campanha | tesouros
    // Filtros dos 150 Títulos
    titleQuery: "",
    titleTier: "all",
    titleNature: "all",
    titleStyle: "all",
    titleEffect: "all",
    // Filtros do Bestiário
    monQuery: "",
    monCrFilter: "all",
    selectedMonId: null,
    // Filtros de Tesouros
    dmgQuery: "",
    dmgRarity: "all",
    selectedPoisonQrId: "veneno_basico"
  };

  /* --------------------------------------------------------------------------
     1. ACESSORES SEGUROS
     -------------------------------------------------------------------------- */
  function getStore()    { return global.LIVRO_ALMA_STORE || null; }
  function getShell()    { return shellRef || global.LIVRO_ALMA_SHELL || null; }
  function getInvApi()   { return global.LIVRO_ALMA_INVENTARIO || null; }
  function getTitles()   { return global.LIVRO_ALMA_TITULOS || null; }
  function getMonsters() { return global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO || null; }
  function getVenenos()  { return global.LIVRO_ALMA_VENENOS || null; }
  function getQrApi()    { return global.LIVRO_ALMA_QR || null; }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function norm(str) {
    return String(str || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
  }

  function playSfx(name) {
    const sh = getShell();
    if (sh && typeof sh.playSfx === "function") sh.playSfx(name);
  }

  function toast(html) {
    const sh = getShell();
    if (sh && typeof sh.toast === "function") sh.toast(html);
  }

  function isGm() {
    const st = getStore();
    return Boolean(st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked());
  }

  /* --------------------------------------------------------------------------
     2. MODAL DE CÓDIGO QR / PACOTE PRESENCIAL PARA O JOGADOR
     -------------------------------------------------------------------------- */
  function openQrPayloadModal(titleText, payloadObj) {
    const sh = getShell();
    const qr = getQrApi();
    if (!sh || !payloadObj) return;

    let encoded = "";
    if (qr && typeof qr.encodePayload === "function") {
      encoded = qr.encodePayload(payloadObj);
    } else {
      const prefix = payloadObj.proto ? `${payloadObj.proto}:` : "";
      encoded = prefix + JSON.stringify(payloadObj);
    }

    const body = sh.openDialog(`📲 ${titleText}`, `
      <p class="muted-note">Mostre este QR Code ou copie o código abaixo para o jogador colar em <strong>✒️ Crônica &amp; Títulos → Receber Código QR</strong>.</p>
      <div id="gm-qr-canvas-wrap" style="text-align:center; margin:0.55rem 0;"></div>
      <label for="gm-qr-text" class="mini-label" style="display:block;">Código Transferível:
        <textarea id="gm-qr-text" name="gmQrEncodedPayload" rows="3" readonly style="width:100%; margin-top:0.2rem; font-family:monospace; font-size:0.78rem;">${esc(encoded)}</textarea>
      </label>
      <div style="text-align:right; margin-top:0.55rem;">
        <button type="button" id="btn-gm-qr-copy" class="btn btn-gold btn-sm">📋 Copiar Código</button>
      </div>
    `, "modal-sm");
    if (!body) return;

    const wrap = body.querySelector("#gm-qr-canvas-wrap");
    if (qr && typeof qr.renderQrToElement === "function") {
      qr.renderQrToElement(wrap, encoded);
    } else if (qr && typeof qr.drawQrCanvas === "function") {
      const cv = global.document.createElement("canvas");
      cv.width = 200; cv.height = 200;
      wrap.appendChild(cv);
      qr.drawQrCanvas(cv, encoded);
    }

    body.querySelector("#btn-gm-qr-copy").onclick = () => {
      const ta = body.querySelector("#gm-qr-text");
      ta.select();
      if (global.navigator.clipboard && typeof global.navigator.clipboard.writeText === "function") {
        global.navigator.clipboard.writeText(encoded).catch(() => {});
      } else {
        try { global.document.execCommand("copy"); } catch (_) {}
      }
      playSfx("coin");
      toast("📋 Código copiado para a área de transferência!");
    };
  }

  /* --------------------------------------------------------------------------
     3. ABA 1: BIBLIOTECA COMPLETA DOS 150 TÍTULOS (HARPIA → MARUT)
     -------------------------------------------------------------------------- */
  function renderTitulosTab(prof, bodyEl, rootRender) {
    const titApi = getTitles();
    const sh = getShell();
    if (!titApi) {
      bodyEl.innerHTML = `<div class="muted-note">Sistema dos 150 Títulos não carregado.</div>`;
      return;
    }

    const filtered = titApi.filterTitles({
      query: ui.titleQuery,
      tier: ui.titleTier,
      nature: ui.titleNature,
      style: ui.titleStyle,
      effectType: ui.titleEffect,
      ignoreZeroSpoiler: true
    }, prof);

    bodyEl.innerHTML = `
      <div class="feature-card" style="border-left-color:var(--gold); margin-bottom:0.55rem;">
        <div class="box-header" style="margin-bottom:0.15rem;">
          <strong>👑 Biblioteca Exclusiva dos ${titApi.COUNTS.total} Títulos (Zero-Spoiler p/ Jogadores)</strong>
          <span class="badge badge-gold">${filtered.length} exibido(s)</span>
        </div>
        <div class="tag-list">
          ${titApi.TIER_ORDER.map((tk) => `<span class="badge ${titApi.TIERS[tk].badgeClass}">${titApi.TIERS[tk].icon} ${titApi.TIERS[tk].name}: ${titApi.COUNTS.byTier[tk] || 0}</span>`).join("")}
        </div>
      </div>

      <!-- 4 FILTROS COMBINÁVEIS + BUSCA LIVRE -->
      <div class="shelf-controls-row">
        <input type="text" id="gm-tit-q" name="gmTitleSearch" placeholder="🔍 Buscar por #número, nome ou efeito..." value="${esc(ui.titleQuery)}">
        <select id="gm-tit-tier" name="gmTitleTier" aria-label="Filtrar patamar">
          <option value="all">Todos Patamares</option>
          ${titApi.TIER_ORDER.map((k) => `<option value="${k}" ${ui.titleTier === k ? "selected" : ""}>${titApi.TIERS[k].icon} ${titApi.TIERS[k].name}</option>`).join("")}
        </select>
        <select id="gm-tit-nat" name="gmTitleNature" aria-label="Filtrar natureza">
          <option value="all">Todas Naturezas</option>
          ${Object.keys(titApi.NATURES).map((k) => `<option value="${k}" ${ui.titleNature === k ? "selected" : ""}>${titApi.NATURES[k].icon} ${titApi.NATURES[k].label}</option>`).join("")}
        </select>
        <select id="gm-tit-sty" name="gmTitleStyle" aria-label="Filtrar estilo">
          <option value="all">Todos Estilos (9)</option>
          ${Object.keys(titApi.STYLES).map((k) => `<option value="${k}" ${ui.titleStyle === k ? "selected" : ""}>${titApi.STYLES[k].icon} ${titApi.STYLES[k].label}</option>`).join("")}
        </select>
        <select id="gm-tit-eff" name="gmTitleEffect" aria-label="Filtrar tipo de efeito">
          <option value="all">Todos Efeitos (4)</option>
          ${Object.keys(titApi.EFFECT_TYPES).map((k) => `<option value="${k}" ${ui.titleEffect === k ? "selected" : ""}>${titApi.EFFECT_TYPES[k].icon} ${titApi.EFFECT_TYPES[k].label}</option>`).join("")}
        </select>
      </div>

      <div class="card-grid" style="max-height:520px; overflow-y:auto;">
        ${filtered.map((tObj) => {
          const tierM = titApi.TIERS[tObj.tier] || { name: tObj.tier, icon: "👑", badgeClass: "badge-gold", color: "#b58328" };
          const natM = titApi.NATURES[tObj.nature] || { label: tObj.nature, icon: "🟢", badgeClass: "badge-emerald" };
          const styM = titApi.STYLES[tObj.style] || { label: tObj.style, icon: "⚔️" };
          const owned = prof && titApi.hasActiveTitle(prof, tObj.id);
          return `
            <article class="feature-card" style="border-left-color:${tierM.color};">
              <div class="spell-card-head">
                <strong>#${tObj.num} ${tierM.icon} ${esc(tObj.name)}</strong>
                <div class="inline-controls">
                  <span class="badge ${tierM.badgeClass}">${esc(tierM.name)}</span>
                  <span class="badge ${natM.badgeClass}">${natM.icon}</span>
                </div>
              </div>
              <div class="muted-note" style="font-size:0.74rem;">${styM.icon} ${esc(styM.label)} • ${esc(tObj.summary)}</div>
              <p style="font-size:0.78rem;">${esc(tObj.effect)}</p>
              <div class="inline-controls wrap" style="margin-top:0.3rem; justify-content:space-between;">
                ${prof
                  ? (owned
                    ? `<button type="button" class="btn btn-wax btn-sm" data-gm-rev-tit="${esc(tObj.id)}">✕ Revogar</button>`
                    : `<button type="button" class="btn btn-emerald btn-sm" data-gm-grant-tit="${esc(tObj.id)}">👑 Conceder a ${esc(prof.character.name)}</button>`)
                  : `<span class="muted-note">Sem herói ativo</span>`}
                <button type="button" class="btn btn-gold btn-sm" data-gm-qr-tit="${esc(tObj.id)}">📲 QR</button>
              </div>
            </article>`;
        }).join("")}
      </div>
    `;

    const qInp = bodyEl.querySelector("#gm-tit-q");
    if (qInp) {
      qInp.oninput = (e) => {
        const pos = e.target.selectionStart;
        ui.titleQuery = e.target.value;
        rootRender();
        const re = global.document.querySelector("#gm-tit-q");
        if (re) { re.focus(); try { re.setSelectionRange(pos, pos); } catch (_) {} }
      };
    }
    const bindSel = (id, key) => { const el = bodyEl.querySelector(id); if (el) el.onchange = (e) => { ui[key] = e.target.value; rootRender(); }; };
    bindSel("#gm-tit-tier", "titleTier");
    bindSel("#gm-tit-nat", "titleNature");
    bindSel("#gm-tit-sty", "titleStyle");
    bindSel("#gm-tit-eff", "titleEffect");

    bodyEl.querySelectorAll("[data-gm-grant-tit]").forEach((btn) => {
      btn.onclick = () => {
        const def = titApi.getById(btn.dataset.gmGrantTit);
        if (!def || !prof) return;
        const res = titApi.grantTitle(def.id, { note: "Concedido no Hub do Mestre" }, prof);
        if (res.ok) {
          playSfx("unlock");
          if (sh) sh.renderHeaderAndChrome();
          const opp = (res.removedOpposites && res.removedOpposites.length) ? ` (removeu oposto: ${res.removedOpposites.join(", ")})` : "";
          toast(`👑 Título <strong>${esc(def.name)}</strong> concedido a ${esc(prof.character.name)}!${opp}`);
          rootRender();
        }
      };
    });

    bodyEl.querySelectorAll("[data-gm-rev-tit]").forEach((btn) => {
      btn.onclick = () => {
        const res = titApi.revokeTitle(btn.dataset.gmRevTit, "Revogado no Hub do Mestre", prof);
        if (res.ok) {
          playSfx("click");
          if (sh) sh.renderHeaderAndChrome();
          toast(`🗑️ Título <strong>${esc(res.title.name)}</strong> revogado.`);
          rootRender();
        }
      };
    });

    bodyEl.querySelectorAll("[data-gm-qr-tit]").forEach((btn) => {
      btn.onclick = () => {
        const payload = titApi.buildTitleQrPayload(btn.dataset.gmQrTit, {});
        if (payload) openQrPayloadModal(payload.title, payload);
      };
    });
  }

  /* --------------------------------------------------------------------------
     4. ABA 2: BESTIÁRIO COMPLETO DO MESTRE + CRIADOR DE CRIATURAS CUSTOM
     -------------------------------------------------------------------------- */
  function renderBestiarioTab(prof, bodyEl, rootRender) {
    const monApi = getMonsters();
    const st = getStore();
    if (!monApi || !st) { bodyEl.innerHTML = `<div class="muted-note">Bestiário não carregado.</div>`; return; }

    const camp = st.getCampaign();
    if (!Array.isArray(camp.customCreatures)) camp.customCreatures = [];
    const allMons = typeof monApi.getAll === "function" ? monApi.getAll(camp.customCreatures) : [];
    const q = norm(ui.monQuery);

    const filtered = allMons.filter((m) => {
      if (ui.monCrFilter !== "all") {
        const crN = parseFloat(String(m.cr || "0").replace("1/8", "0.125").replace("1/4", "0.25").replace("1/2", "0.5")) || 0;
        if (ui.monCrFilter === "0_4" && crN > 4) return false;
        if (ui.monCrFilter === "5_10" && (crN < 5 || crN > 10)) return false;
        if (ui.monCrFilter === "11_16" && (crN < 11 || crN > 16)) return false;
        if (ui.monCrFilter === "17_30" && crN < 17) return false;
      }
      if (q && !norm(`${m.name} ${m.type} ${m.cr} ${m.size}`).includes(q)) return false;
      return true;
    });

    if (filtered.length && (!ui.selectedMonId || !filtered.some((m) => m.id === ui.selectedMonId))) {
      ui.selectedMonId = filtered[0].id;
    }
    const sel = filtered.find((m) => m.id === ui.selectedMonId) || null;

    bodyEl.innerHTML = `
      <div class="two-col-layout">
        <div>
          <div class="shelf-controls-row">
            <input type="text" id="gm-mon-q" name="gmMonsterSearch" placeholder="🔍 Filtrar Bestiário Completo (${allMons.length})..." value="${esc(ui.monQuery)}">
            <select id="gm-mon-cr" name="gmMonsterCrFilter" aria-label="Filtrar ND">
              <option value="all">Todos NDs</option>
              <option value="0_4" ${ui.monCrFilter === "0_4" ? "selected" : ""}>ND 0–4</option>
              <option value="5_10" ${ui.monCrFilter === "5_10" ? "selected" : ""}>ND 5–10</option>
              <option value="11_16" ${ui.monCrFilter === "11_16" ? "selected" : ""}>ND 11–16</option>
              <option value="17_30" ${ui.monCrFilter === "17_30" ? "selected" : ""}>ND 17–30</option>
            </select>
          </div>
          <div style="max-height:390px; overflow-y:auto; display:flex; flex-direction:column; gap:0.3rem;">
            ${filtered.slice(0, 100).map((m) => `
              <button type="button" class="vault-item" style="cursor:pointer; margin:0; border-color:${sel && sel.id === m.id ? "var(--wax)" : "var(--border)"};" data-gm-mon="${esc(m.id)}">
                <span><strong>${esc(m.name)}</strong> <small class="muted-note">(${esc(m.type)})</small></span>
                <span class="badge badge-wax">ND ${esc(m.cr)}</span>
              </button>`).join("")}
          </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:0.65rem;">
          ${sel ? `
            <div class="feature-card" style="border-left-color:var(--wax);">
              <div class="box-header" style="margin-bottom:0.2rem;">
                <h3>🐉 ${esc(sel.name)}</h3>
                <span class="badge badge-wax">ND ${esc(sel.cr)}</span>
              </div>
              <div class="tag-list" style="margin-bottom:0.35rem;">
                <span class="badge badge-steel">🛡️ CA ${sel.ac}</span>
                <span class="badge badge-emerald">❤️ PV ${sel.hp}</span>
                <span class="badge badge-ink">🧭 ${esc(sel.speed)}</span>
                <span class="tag-chip">${esc(sel.size)} • ${esc(sel.type)}</span>
              </div>
              ${(sel.traits || []).map((tr) => `<div style="font-size:0.79rem; margin-top:0.15rem;"><strong>${esc(tr.name)}:</strong> ${esc(tr.desc)}</div>`).join("")}
              ${(sel.actions || []).map((a) => `<div style="font-size:0.79rem; margin-top:0.2rem;"><strong>⚔️ ${esc(a.name)}:</strong> ${esc(a.desc)}</div>`).join("")}
            </div>` : ""}

          <!-- CRIADOR RÁPIDO DE CRIATURA CUSTOMIZADA -->
          <div class="feature-card" style="border-left-color:var(--gold);">
            <h4 style="margin-bottom:0.35rem;">✨ Criar Monstro / NPC Customizado</h4>
            <div class="field-pair">
              <label for="gm-cm-name">Nome *<input type="text" id="gm-cm-name" name="gmCustomMonName" placeholder="Ex.: Guardião da Cripta"></label>
              <label for="gm-cm-type">Tipo<input type="text" id="gm-cm-type" name="gmCustomMonType" value="Monstruosidade"></label>
            </div>
            <div class="three-col-layout" style="margin-top:0.35rem;">
              <label for="gm-cm-cr" class="mini-label">ND<input type="text" id="gm-cm-cr" name="gmCustomMonCr" value="3" style="width:100%;"></label>
              <label for="gm-cm-ac" class="mini-label">CA<input type="number" id="gm-cm-ac" name="gmCustomMonAc" value="15" style="width:100%;"></label>
              <label for="gm-cm-hp" class="mini-label">PV<input type="number" id="gm-cm-hp" name="gmCustomMonHp" value="58" style="width:100%;"></label>
            </div>
            <div class="field-pair" style="margin-top:0.35rem;">
              <label for="gm-cm-atk">Ataque Principal (Nome)<input type="text" id="gm-cm-atk" name="gmCustomMonAtk" value="Golpe Brutal"></label>
              <label for="gm-cm-dmg">Dano (ex.: 2d6+4)<input type="text" id="gm-cm-dmg" name="gmCustomMonDmg" value="2d6+4"></label>
            </div>
            <button type="button" id="btn-gm-cm-add" class="btn btn-gold btn-sm" style="margin-top:0.45rem;">+ Adicionar ao Bestiário &amp; Arena</button>
          </div>
        </div>
      </div>`;

    const mq = bodyEl.querySelector("#gm-mon-q");
    if (mq) mq.oninput = (e) => { ui.monQuery = e.target.value; rootRender(); };
    const mc = bodyEl.querySelector("#gm-mon-cr");
    if (mc) mc.onchange = (e) => { ui.monCrFilter = e.target.value; rootRender(); };
    bodyEl.querySelectorAll("[data-gm-mon]").forEach((b) => {
      b.onclick = () => { ui.selectedMonId = b.dataset.gmMon; playSfx("click"); rootRender(); };
    });

    bodyEl.querySelector("#btn-gm-cm-add").onclick = () => {
      const name = bodyEl.querySelector("#gm-cm-name").value.trim();
      if (!name) { toast("⚠️ Informe o nome da criatura."); return; }
      const cr = bodyEl.querySelector("#gm-cm-cr").value.trim() || "1";
      const ac = Math.max(1, parseInt(bodyEl.querySelector("#gm-cm-ac").value, 10) || 12);
      const hp = Math.max(1, parseInt(bodyEl.querySelector("#gm-cm-hp").value, 10) || 30);
      const atkName = bodyEl.querySelector("#gm-cm-atk").value.trim() || "Ataque";
      const dmg = bodyEl.querySelector("#gm-cm-dmg").value.trim() || "1d8+3";

      const novo = {
        id: `custom_mon_${Date.now()}`,
        name,
        size: "Médio",
        type: bodyEl.querySelector("#gm-cm-type").value.trim() || "Monstruosidade",
        cr,
        ac,
        hp,
        speed: "9 m",
        attrs: { FOR: 16, DES: 12, CON: 14, INT: 10, SAB: 12, CAR: 10 },
        senses: "Visão no Escuro 18 m",
        languages: "Comum",
        tags: [],
        traits: [],
        actions: [{ name: atkName, atkBonus: 5, dmg, dmgType: "Cortante", desc: `+5 para acertar, alcance 1,5 m. Acerto: ${dmg}.` }]
      };
      camp.customCreatures.unshift(novo);
      ui.selectedMonId = novo.id;
      st.save("mestre:custom-creature");
      playSfx("unlock");
      toast(`🐉 Criatura <strong>${esc(name)}</strong> criada no Bestiário e liberada na Arena 2D!`);
      rootRender();
    };
  }

  /* --------------------------------------------------------------------------
     5. ABA 3: REGRAS DA CAMPANHA, AÇÕES DE MESA & QR DE FÓRMULAS
     -------------------------------------------------------------------------- */
  function renderCampanhaTab(prof, bodyEl, rootRender) {
    const st = getStore();
    const sh = getShell();
    const inv = getInvApi();
    const venApi = getVenenos();
    const highLoot = typeof st.isRuleEnabled === "function" ? st.isRuleEnabled("highLoot") : true;
    const poisonsList = (venApi && Array.isArray(venApi.LIST)) ? venApi.LIST : [];

    bodyEl.innerHTML = `
      <div class="two-col-layout">
        <div class="feature-card" style="border-left-color:var(--gold);">
          <h3 style="margin-bottom:0.4rem;">⚙️ Regras &amp; Segurança da Mesa</h3>
          <label class="check-pill" for="gm-rule-highloot" style="margin-bottom:0.5rem;">
            <input type="checkbox" id="gm-rule-highloot" name="gmRuleHighLoot" ${highLoot ? "checked" : ""}>
            <span>⚡ Modo High Loot (desativa +1 Atributo nos Graus II e IV das Relíquias)</span>
          </label>

          <div class="inline-controls wrap" style="margin-top:0.45rem;">
            <label for="gm-new-pin" class="inline-field">Novo PIN do Mestre:
              <input type="password" id="gm-new-pin" name="gmNewPinCode" placeholder="Ex.: 4321" style="width:110px;">
            </label>
            <button type="button" id="btn-gm-save-pin" class="btn btn-gold btn-sm">🔐 Atualizar PIN</button>
          </div>

          <div class="inline-controls wrap" style="margin-top:0.65rem;">
            <button type="button" id="btn-gm-goto-oficina" class="btn btn-ink btn-sm">🔨 Abrir Editor de NPCs na Oficina</button>
            <button type="button" id="btn-gm-goto-time" class="btn btn-ink btn-sm">⏳ Controlar Relógio da Campanha</button>
          </div>
        </div>

        <div class="feature-card" style="border-left-color:var(--emerald);">
          <h3 style="margin-bottom:0.4rem;">🧙 Ações Rápidas no Herói Ativo</h3>
          ${prof ? `
            <p class="muted-note" style="margin-bottom:0.45rem;">Alvo: <strong>${esc(prof.character.name)}</strong></p>
            <div class="inline-controls wrap" style="margin-bottom:0.45rem;">
              <label for="gm-xp-amt" class="inline-field">XP:<input type="number" id="gm-xp-amt" name="gmGrantXp" value="300" min="1" style="width:86px;"></label>
              <button type="button" id="btn-gm-give-xp" class="btn btn-emerald btn-sm">+ Conceder XP</button>
              <label for="gm-po-amt" class="inline-field">PO:<input type="number" id="gm-po-amt" name="gmGrantPo" value="100" min="1" style="width:86px;"></label>
              <button type="button" id="btn-gm-give-po" class="btn btn-gold btn-sm">+ Conceder PO</button>
            </div>
            <div class="inline-controls wrap">
              <button type="button" id="btn-gm-heal-full" class="btn btn-emerald btn-sm">💚 Curar 100% PV &amp; Zerar Exaustão</button>
              <button type="button" id="btn-gm-insp-give" class="btn btn-gold btn-sm">⭐ Dar Inspiração Heroica</button>
            </div>` : `<p class="muted-note">Nenhum personagem selecionado no Capítulo 0.</p>`}
        </div>
      </div>

      ${poisonsList.length ? `
        <div class="feature-card" style="border-left-color:var(--arcane); margin-top:0.65rem;">
          <h4 style="margin-bottom:0.35rem;">📲 Gerar Pergaminho QR de Fórmula de Veneno (Mesa Presencial)</h4>
          <div class="inline-controls wrap">
            <select id="gm-ven-qr-sel" name="gmPoisonQrSelect" style="flex:1;">
              ${poisonsList.map((v) => `<option value="${esc(v.id)}" ${ui.selectedPoisonQrId === v.id ? "selected" : ""}>${v.isIllegal ? "⚠️ [ILEGAL] " : ""}${esc(v.name)} (CD ${v.craftDC})</option>`).join("")}
            </select>
            <button type="button" id="btn-gm-ven-qr" class="btn btn-arcane btn-sm">📲 Gerar Pergaminho QR</button>
          </div>
        </div>` : ""}
    `;

    bodyEl.querySelector("#gm-rule-highloot").onchange = (e) => {
      if (typeof st.setRuleEnabled === "function") st.setRuleEnabled("highLoot", e.target.checked);
      else if (st.getCampaign()) {
        if (!st.getCampaign().rules) st.getCampaign().rules = {};
        st.getCampaign().rules.highLoot = e.target.checked;
        st.save("mestre:highloot");
      }
      playSfx("click");
      toast(e.target.checked ? "⚡ Modo High Loot ATIVADO." : "Modo High Loot desativado.");
    };

    bodyEl.querySelector("#btn-gm-save-pin").onclick = () => {
      const val = bodyEl.querySelector("#gm-new-pin").value.trim();
      if (val.length < 3) { toast("⚠️ Use um PIN com pelo menos 3 caracteres."); return; }
      if (typeof st.setGmPin === "function") st.setGmPin(val);
      else if (st.getCampaign()) { st.getCampaign().gmPin = val; st.save("mestre:pin"); }
      bodyEl.querySelector("#gm-new-pin").value = "";
      playSfx("unlock");
      toast("🔐 PIN do Mestre atualizado com sucesso!");
    };

    bodyEl.querySelector("#btn-gm-goto-oficina").onclick = () => { if (sh) sh.switchView("view-oficina"); };
    bodyEl.querySelector("#btn-gm-goto-time").onclick = () => { if (sh) sh.openTimeModal(); };

    if (prof) {
      bodyEl.querySelector("#btn-gm-give-xp").onclick = () => {
        const amt = Math.max(1, parseInt(bodyEl.querySelector("#gm-xp-amt").value, 10) || 100);
        prof.character.xp = (Number(prof.character.xp) || 0) + amt;
        st.save("mestre:give-xp");
        playSfx("unlock");
        toast(`⭐ +${amt} XP concedidos a ${esc(prof.character.name)}!`);
      };
      bodyEl.querySelector("#btn-gm-give-po").onclick = () => {
        const amt = Math.max(1, parseInt(bodyEl.querySelector("#gm-po-amt").value, 10) || 50);
        if (inv) inv.addCurrency({ po: amt }, prof);
        playSfx("coin");
        if (sh) sh.renderHeaderAndChrome();
        toast(`💰 +${amt} PO entregues a ${esc(prof.character.name)}!`);
      };
      bodyEl.querySelector("#btn-gm-heal-full").onclick = () => {
        if (prof.character.vitals) {
          prof.character.vitals.hpCurrent = prof.character.vitals.hpMax || 10;
          prof.character.vitals.exhaustion = 0;
          prof.character.vitals.conditions = [];
        }
        st.save("mestre:heal-full");
        playSfx("heal");
        if (sh) sh.renderHeaderAndChrome();
        toast(`💚 ${esc(prof.character.name)} totalmente restaurado!`);
      };
      bodyEl.querySelector("#btn-gm-insp-give").onclick = () => {
        if (prof.character.vitals) prof.character.vitals.heroicInspiration = true;
        st.save("mestre:give-insp");
        playSfx("unlock");
        toast(`⭐ Inspiração Heroica concedida a ${esc(prof.character.name)}!`);
      };
    }

    const vSel = bodyEl.querySelector("#gm-ven-qr-sel");
    if (vSel) vSel.onchange = (e) => { ui.selectedPoisonQrId = e.target.value; };
    const vBtn = bodyEl.querySelector("#btn-gm-ven-qr");
    if (vBtn && venApi) {
      vBtn.onclick = () => {
        const payload = typeof venApi.buildFormulaQrPayload === "function"
          ? venApi.buildFormulaQrPayload(ui.selectedPoisonQrId)
          : { kind: "receita_veneno", poisonId: ui.selectedPoisonQrId, title: `Fórmula: ${ui.selectedPoisonQrId}` };
        if (payload) openQrPayloadModal(payload.title || "Pergaminho de Fórmula", payload);
      };
    }
  }

  /* --------------------------------------------------------------------------
     6. ABA 4: ITENS MÁGICOS & TESOUROS DMG (ENVIO DIRETO AO INVENTÁRIO)
     -------------------------------------------------------------------------- */
  function renderTesourosTab(prof, bodyEl, rootRender) {
    const dmgItemsApi = global.GRIMORIO_DMG_ITENS || global.LIVRO_ALMA_DMG_ITENS || null;
    const inv = getInvApi();
    const list = (dmgItemsApi && (Array.isArray(dmgItemsApi.LIST) ? dmgItemsApi.LIST : (Array.isArray(dmgItemsApi.ITEMS) ? dmgItemsApi.ITEMS : []))) || [];
    const q = norm(ui.dmgQuery);

    const filtered = list.filter((it) => {
      if (ui.dmgRarity !== "all" && norm(it.rarity || it.raridade) !== norm(ui.dmgRarity)) return false;
      if (q && !norm(`${it.name || it.nome} ${it.desc || it.efeito || ""} ${it.rarity || ""}`).includes(q)) return false;
      return true;
    });

    bodyEl.innerHTML = `
      <div class="shelf-controls-row">
        <input type="text" id="gm-dmg-q" name="gmDmgSearch" placeholder="🔍 Filtrar Itens Mágicos DMG (${list.length})..." value="${esc(ui.dmgQuery)}">
        <select id="gm-dmg-rar" name="gmDmgRarity" aria-label="Filtrar raridade">
          <option value="all">Todas Raridades</option>
          ${["Comum", "Incomum", "Raro", "Muito Raro", "Lendário", "Artefato"].map((r) => `<option value="${r}" ${ui.dmgRarity === r ? "selected" : ""}>${r}</option>`).join("")}
        </select>
        <span class="badge badge-ink">${filtered.length}</span>
      </div>
      <div class="card-grid" style="max-height:480px; overflow-y:auto;">
        ${filtered.length ? filtered.slice(0, 80).map((it, idx) => {
          const name = it.name || it.nome || "Item Mágico";
          const rar = it.rarity || it.raridade || "Incomum";
          const desc = it.desc || it.efeito || it.summary || "";
          return `
            <article class="feature-card" style="border-left-color:var(--arcane);">
              <div class="spell-card-head">
                <strong>✨ ${esc(name)}</strong>
                <span class="badge badge-arcane">${esc(rar)}</span>
              </div>
              <p style="font-size:0.79rem;">${esc(desc)}</p>
              ${prof ? `<div style="text-align:right; margin-top:0.25rem;"><button type="button" class="btn btn-gold btn-sm" data-gm-give-dmg="${idx}">🎁 Entregar a ${esc(prof.character.name)}</button></div>` : ""}
            </article>`;
        }).join("") : `<div class="muted-note">Nenhum item mágico encontrado para este filtro.</div>`}
      </div>`;

    const dq = bodyEl.querySelector("#gm-dmg-q");
    if (dq) dq.oninput = (e) => { ui.dmgQuery = e.target.value; rootRender(); };
    const dr = bodyEl.querySelector("#gm-dmg-rar");
    if (dr) dr.onchange = (e) => { ui.dmgRarity = e.target.value; rootRender(); };

    bodyEl.querySelectorAll("[data-gm-give-dmg]").forEach((btn) => {
      btn.onclick = () => {
        const it = filtered[parseInt(btn.dataset.gmGiveDmg, 10)];
        if (!it || !prof || !inv) return;
        const name = it.name || it.nome || "Item Mágico";
        inv.addItem({
          name,
          category: "quest",
          qty: 1,
          weightKg: Number(it.weightKg) || 0.5,
          valuePo: Number(it.valuePo) || 0,
          desc: `[${it.rarity || it.raridade || "Mágico"}] ${it.desc || it.efeito || it.summary || ""}`
        }, prof);
        playSfx("unlock");
        toast(`🎁 <strong>${esc(name)}</strong> entregue ao Inventário de ${esc(prof.character.name)}!`);
      };
    });
  }

  /* --------------------------------------------------------------------------
     7. RENDER PRINCIPAL DO HUB DO MESTRE
     -------------------------------------------------------------------------- */
  function render(profOverride) {
    const root = global.document.getElementById("mestre-root");
    const st = getStore();
    const sh = getShell();
    const prof = profOverride || (st && st.getActiveProfile ? st.getActiveProfile() : null);
    if (!root) return;

    if (!isGm()) {
      root.innerHTML = `
        <div style="text-align:center; padding:1.5rem;">
          <h2>🔒 Hub Exclusivo do Mestre</h2>
          <p class="muted-note">Esta área protege os 150 Títulos, o Bestiário completo e os controles de campanha contra spoilers.</p>
          <button type="button" id="btn-gm-hub-unlock" class="btn btn-gold" style="margin-top:0.6rem;">👑 Desbloquear com PIN do Mestre</button>
        </div>`;
      root.querySelector("#btn-gm-hub-unlock").onclick = () => { if (sh) sh.openGmPinModal(); };
      return;
    }

    const tabs = [
      { id: "titulos",   label: "👑 150 Títulos" },
      { id: "bestiario", label: "🐉 Bestiário Completo" },
      { id: "campanha",  label: "⚙️ Mesa & Regras" },
      { id: "tesouros",  label: "🎁 Itens Mágicos DMG" }
    ];

    root.innerHTML = `
      <div class="box-header">
        <div>
          <h2>👑 Hub do Mestre — Controle da Campanha</h2>
          <p class="muted-note">Herói Ativo: <strong>${prof ? esc(prof.character.name) : "Nenhum selecionado"}</strong></p>
        </div>
        <div class="inline-controls wrap">
          <div class="segmented wrap">
            ${tabs.map((tb) => `<button type="button" class="seg-btn ${ui.activeTab === tb.id ? "active" : ""}" data-gm-tab="${tb.id}">${tb.label}</button>`).join("")}
          </div>
          <button type="button" id="btn-gm-hub-lock" class="btn btn-wax btn-sm">🔒 Travar</button>
        </div>
      </div>
      <div id="mestre-tab-body"></div>
    `;

    root.querySelectorAll("[data-gm-tab]").forEach((b) => {
      b.onclick = () => { ui.activeTab = b.dataset.gmTab; playSfx("click"); render(prof); };
    });
    root.querySelector("#btn-gm-hub-lock").onclick = () => { if (sh) sh.openGmPinModal(); };

    const bodyEl = root.querySelector("#mestre-tab-body");
    const redraw = () => render(prof);
    if (ui.activeTab === "titulos") renderTitulosTab(prof, bodyEl, redraw);
    else if (ui.activeTab === "bestiario") renderBestiarioTab(prof, bodyEl, redraw);
    else if (ui.activeTab === "campanha") renderCampanhaTab(prof, bodyEl, redraw);
    else renderTesourosTab(prof, bodyEl, redraw);
  }

  function init(shell) {
    if (initialized) return;
    shellRef = shell || global.LIVRO_ALMA_SHELL || null;
    initialized = true;
  }

  global.LIVRO_ALMA_MESTRE_HUB = {
    init,
    render
  };
})(window);
