/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 3, ENTREGA 3.3: FICHA — COMPANHEIROS & FORMAS
   Arquivo: js/ui/personagem-companheiros.js
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/prereq-engine.js (LIVRO_ALMA_PREREQ)
     - js/core/qr-engine.js (LIVRO_ALMA_QR)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - js/ui/personagem-status.js (LIVRO_ALMA_STATUS — Críticos Brutais)
     - data/monstros/registro-monstros.js (LIVRO_ALMA_MONSTROS)
   Novidades & Correções v4.3:
     - Painel de Elegibilidade em tempo real: exibe os limites desbloqueados
       para o personagem (Forma Selvagem com ND/Natação/Voo, Familiar/Pacto da
       Corrente, Besta Primal, Corcel Sobrenatural, Constructo Artífice,
       Invocações, Montaria Comum e Aliados de Títulos/Mestre)
     - Zero-Spoiler mantido no catálogo geral + 100% da ficha tática completa
       dos companheiros já vinculados (com PV Temporários, Condições Rápidas,
       rolador CSPRNG de Ações e gatilho de Crítico Brutal quando ativo)
     - Botão direto para receber companheiro enviado pelo Mestre via QR (`UNLK`)
       e opção de criar aliado/montaria customizada no Modo Mestre
     - Fix de UX: preserva o foco e a posição do cursor ao digitar na busca do
       catálogo de criaturas elegíveis
   ============================================================================ */

(function (global) {
  "use strict";

  const ATTR_KEYS = ["FOR", "DES", "CON", "INT", "SAB", "CAR"];

  const ROLE_LABELS = {
    mount_common:        "🐎 Montaria",
    familiar:            "🦉 Familiar",
    pact_chain_familiar: "😈 Pacto da Corrente",
    wild_shape:          "🐺 Forma Selvagem",
    ranger_companion:    "🐾 Besta Primal",
    steed_spell:         "✨ Corcel Sobrenatural",
    artificer_construct: "⚙️ Constructo Artífice",
    summon_spell:        "🔮 Invocação",
    title_gold_dragon:   "🐉 Aliado de Título",
    title_warrior:       "⚔️ Aliado de Título",
    title_giant:         "🗿 Aliado de Título",
    gm_granted:          "👑 Concedido pelo Mestre"
  };

  const QUICK_CONDITIONS = [
    "Caído", "Agarrado", "Amedrontado", "Envenenado",
    "Impedido", "Atordoado", "Inconsciente", "Invisível"
  ];

  const ui = {
    selectedCompId: null,
    catalogQuery: "",
    catalogTag: "all",
    showCatalog: false
  };

  const compLogs = [];

  /* --------------------------------------------------------------------------
     1. ACESSORES SEGUROS & UTILITÁRIOS CSPRNG
     -------------------------------------------------------------------------- */
  function getStore()    { return global.LIVRO_ALMA_STORE || null; }
  function getPrereq()   { return global.LIVRO_ALMA_PREREQ || null; }
  function getShell()    { return global.LIVRO_ALMA_SHELL || null; }
  function getQr()       { return global.LIVRO_ALMA_QR || null; }
  function getMonsters() { return global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO || null; }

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

  function getMod(score) {
    return Math.floor(((Number(score) || 10) - 10) / 2);
  }

  function fmtMod(n) {
    const v = Math.round(Number(n) || 0);
    return v >= 0 ? `+${v}` : `${v}`;
  }

  function isGm() {
    const st = getStore();
    return Boolean(st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked());
  }

  function playSfx(name) {
    const sh = getShell();
    if (sh && typeof sh.playSfx === "function") sh.playSfx(name);
  }

  function toast(html) {
    const sh = getShell();
    if (sh && typeof sh.toast === "function") sh.toast(html);
  }

  function rollDie(sides) {
    const s = Math.max(2, parseInt(sides, 10) || 20);
    const st = getStore();
    if (st && typeof st.rollDie === "function") return st.rollDie(s);
    if (global.GRIMORIO_RNG && typeof global.GRIMORIO_RNG.rollDie === "function") return global.GRIMORIO_RNG.rollDie(s);
    return Math.floor(Math.random() * s) + 1;
  }

  function rollDmgExpr(expr, isCrit) {
    const raw = String(expr || "1d4").trim();
    const parts = raw.split("+").map((p) => p.trim()).filter(Boolean);
    let total = 0;
    const chunks = [];
    parts.forEach((p) => {
      const m = p.match(/^(\d+)d(\d+)$/i);
      if (m) {
        const cnt = parseInt(m[1], 10) * (isCrit ? 2 : 1);
        const sides = parseInt(m[2], 10);
        let sub = 0;
        for (let i = 0; i < cnt; i++) sub += rollDie(sides);
        total += sub;
        chunks.push(`${cnt}d${sides}=${sub}`);
      } else {
        const n = parseInt(p, 10);
        if (Number.isFinite(n)) {
          total += n;
          chunks.push(String(n));
        }
      }
    });
    return { total: Math.max(1, total), text: chunks.join(" + ") };
  }

  function ensureCompanions(prof) {
    if (!Array.isArray(prof.companions)) prof.companions = [];
    prof.companions.forEach((c) => {
      if (!c) return;
      if (c.hpTemp == null) c.hpTemp = 0;
      if (!Array.isArray(c.conditions)) c.conditions = [];
    });
    return prof.companions;
  }

  /* --------------------------------------------------------------------------
     2. PAINEL DE ELEGIBILIDADE & LIMITES (ZERO-SPOILER v4.3)
     -------------------------------------------------------------------------- */
  function collectProfileSpellNames(prof) {
    const names = [];
    const sp = prof && prof.spells;
    if (!sp) return names;
    (sp.preparedIds || []).forEach((x) => names.push(norm(x)));
    (sp.spellbookIds || []).forEach((x) => names.push(norm(x)));
    (sp.extraAlwaysPrepared || []).forEach((x) => names.push(norm(x)));
    if (sp.byClass && typeof sp.byClass === "object") {
      Object.keys(sp.byClass).forEach((cid) => {
        const b = sp.byClass[cid];
        if (!b) return;
        (b.prepared || []).forEach((x) => names.push(norm(x)));
        (b.spellbook || []).forEach((x) => names.push(norm(x)));
      });
    }
    return names;
  }

  function getEligibilityBadges(prof) {
    const ch = (prof && prof.character) || {};
    const classes = Array.isArray(ch.classes) ? ch.classes : [];
    const spells = collectProfileSpellNames(prof);
    const invocs = (prof && prof.spells && Array.isArray(prof.spells.invocationIds)) ? prof.spells.invocationIds.map(norm) : [];
    const badges = [];

    // Montaria Comum sempre elegível
    badges.push({ icon: "🐎", label: "Montaria Comum", detail: "Sempre elegível", cls: "badge-ink" });

    // Druida — Forma Selvagem (5.5e)
    const druid = classes.find((c) => c && norm(c.classId) === "druida" && Number(c.level) >= 2);
    if (druid) {
      const lvl = Number(druid.level) || 2;
      const isMoon = norm(druid.subclass).includes("lua");
      const maxCr = isMoon
        ? (lvl >= 6 ? String(Math.floor(lvl / 3)) : "1")
        : (lvl >= 8 ? "1" : (lvl >= 4 ? "1/2" : "1/4"));
      const canFly = lvl >= 8;
      badges.push({
        icon: "🐺",
        label: `Forma Selvagem (ND ≤ ${maxCr})`,
        detail: `${isMoon ? "Círculo da Lua" : "Druida"} • Natação ok • ${canFly ? "Voo liberado" : "Sem voo até Nv. 8"}`,
        cls: "badge-emerald"
      });
    }

    // Familiar & Pacto da Corrente
    const warlock = classes.find((c) => c && norm(c.classId) === "bruxo" && Number(c.level) >= 1);
    const hasChain = Boolean(warlock && (invocs.some((i) => i.includes("corrente") || i.includes("chain")) || norm(warlock.subclass).includes("corrente")));
    const hasFamiliarSpell = spells.some((s) => s.includes("familiar"));
    if (hasChain) {
      badges.push({ icon: "😈", label: "Pacto da Corrente", detail: "Familiares padrão + especiais", cls: "badge-arcane" });
    } else if (hasFamiliarSpell) {
      badges.push({ icon: "🦉", label: "Familiar", detail: "Via Convocar Familiar", cls: "badge-steel" });
    }

    // Patrulheiro — Besta Primal
    const ranger = classes.find((c) => c && norm(c.classId) === "patrulheiro" && Number(c.level) >= 3);
    if (ranger) {
      badges.push({ icon: "🐾", label: "Besta Primal", detail: `Patrulheiro Nv. ${ranger.level}`, cls: "badge-emerald" });
    }

    // Paladino / Corcel Sobrenatural
    const paladin = classes.find((c) => c && norm(c.classId) === "paladino" && Number(c.level) >= 5);
    const hasSteedSpell = spells.some((s) => s.includes("montaria") || s.includes("corcel") || s.includes("steed"));
    if (paladin || hasSteedSpell) {
      badges.push({ icon: "✨", label: "Corcel Sobrenatural", detail: "Convocar Montaria", cls: "badge-gold" });
    }

    // Artífice — Constructo
    const art = classes.find((c) => c && norm(c.classId) === "artifice" && Number(c.level) >= 3);
    if (art) {
      badges.push({ icon: "⚙️", label: "Constructo Artífice", detail: `Artífice Nv. ${art.level}`, cls: "badge-steel" });
    }

    // Invocações
    if (spells.some((s) => s.includes("invocar") || s.includes("conjurar") || s.includes("summon"))) {
      badges.push({ icon: "🔮", label: "Invocações", detail: "Magias de Conjuração preparadas", cls: "badge-arcane" });
    }

    // Modo Mestre
    if (isGm()) {
      badges.push({ icon: "👑", label: "Modo Mestre Ativo", detail: "Catálogo completo liberado", cls: "badge-gold" });
    }

    return badges;
  }

  /* --------------------------------------------------------------------------
     3. MODAL DE CRIAR COMPANHEIRO / ALIADO CUSTOM (MODO MESTRE)
     -------------------------------------------------------------------------- */
  function openCustomCompanionModal(prof, container) {
    const sh = getShell();
    const st = getStore();
    if (!sh || !st) return;

    const body = sh.openDialog("🐾 Criar Aliado / Montaria Personalizada", `
      <div class="no-glossary">
        <div class="field-pair">
          <label for="cc-name">Nome *<input type="text" id="cc-name" name="customCompName" placeholder="Ex.: Lobo Cinzento"></label>
          <label for="cc-type">Tipo / Porte<input type="text" id="cc-type" name="customCompType" value="Fera • Médio"></label>
        </div>
        <div class="three-col-layout" style="margin-top:0.45rem;">
          <label for="cc-ac" class="mini-label">CA<input type="number" id="cc-ac" name="customCompAc" min="1" value="13" style="width:100%;"></label>
          <label for="cc-hp" class="mini-label">PV Máx<input type="number" id="cc-hp" name="customCompHp" min="1" value="18" style="width:100%;"></label>
          <label for="cc-spd" class="mini-label">Deslocamento<input type="text" id="cc-spd" name="customCompSpeed" value="12 m" style="width:100%;"></label>
        </div>
        <div class="field-pair" style="margin-top:0.45rem;">
          <label for="cc-atk-name">Ataque Principal<input type="text" id="cc-atk-name" name="customCompAtkName" value="Mordida"></label>
          <div class="inline-controls">
            <label for="cc-atk-bon" class="mini-label">Acerto (+)<input type="number" id="cc-atk-bon" name="customCompAtkBonus" value="4" style="width:68px;"></label>
            <label for="cc-atk-dmg" class="mini-label">Dano<input type="text" id="cc-atk-dmg" name="customCompAtkDmg" value="1d6+2" style="width:88px;"></label>
          </div>
        </div>
        <label for="cc-notes" class="mini-label" style="display:block; margin-top:0.45rem;">Traços &amp; Notas
          <textarea id="cc-notes" name="customCompNotes" rows="2" style="width:100%; margin-top:0.2rem;" placeholder="Sentidos, habilidades especiais..."></textarea>
        </label>
        <div style="text-align:right; margin-top:0.65rem;">
          <button type="button" id="btn-cc-save" class="btn btn-gold">✅ Vincular à Ficha</button>
        </div>
      </div>
    `, "modal-md");
    if (!body) return;

    body.querySelector("#btn-cc-save").onclick = () => {
      const name = body.querySelector("#cc-name").value.trim();
      if (!name) { toast("⚠️ Informe o nome do companheiro."); return; }
      const hp = Math.max(1, parseInt(body.querySelector("#cc-hp").value, 10) || 10);
      const ac = Math.max(1, parseInt(body.querySelector("#cc-ac").value, 10) || 12);
      const atkName = body.querySelector("#cc-atk-name").value.trim() || "Ataque";
      const atkBon = parseInt(body.querySelector("#cc-atk-bon").value, 10) || 3;
      const atkDmg = body.querySelector("#cc-atk-dmg").value.trim() || "1d6+1";

      const list = ensureCompanions(prof);
      const inst = {
        id: st.genId("cmp"),
        speciesName: name,
        name,
        role: "gm_granted",
        size: "Médio",
        type: body.querySelector("#cc-type").value.trim() || "Aliado",
        cr: "—",
        ac,
        hpMax: hp,
        hpCurrent: hp,
        hpTemp: 0,
        speed: body.querySelector("#cc-spd").value.trim() || "9 m",
        attrs: { FOR: 12, DES: 12, CON: 12, INT: 6, SAB: 12, CAR: 8 },
        senses: "Percepção Passiva 11",
        languages: "—",
        traits: [],
        actions: [{ name: atkName, atkBonus: atkBon, dmg: atkDmg, dmgType: "Físico", desc: `Ataque corpo a corpo: ${fmtMod(atkBon)} para acertar, dano ${atkDmg}.` }],
        bonusActions: [],
        reactions: [],
        conditions: [],
        notes: body.querySelector("#cc-notes").value.trim()
      };

      list.unshift(inst);
      ui.selectedCompId = inst.id;
      st.save("companions:custom-add");
      st.evaluateBloomUnlocks(prof, { silent: false });
      playSfx("unlock");
      sh.closeDialog();
      toast(`🐾 <strong>${esc(name)}</strong> vinculado à ficha!`);
      render(prof, container);
    };
  }

  /* --------------------------------------------------------------------------
     4. RENDER PRINCIPAL DA SUB-ABA COMPANHEIROS (v4.3)
     -------------------------------------------------------------------------- */
  function render(prof, container) {
    const st = getStore();
    const monApi = getMonsters();
    if (!prof || !container || !st) return;

    const list = ensureCompanions(prof);
    if (list.length && (!ui.selectedCompId || !list.some((c) => c.id === ui.selectedCompId))) {
      ui.selectedCompId = list[0].id;
    }
    const active = list.find((c) => c.id === ui.selectedCompId) || null;

    const camp = typeof st.getCampaign === "function" ? st.getCampaign() : null;
    const customCreatures = (camp && Array.isArray(camp.customCreatures)) ? camp.customCreatures : [];
    const eligibleCatalog = monApi && typeof monApi.filterCreatures === "function"
      ? monApi.filterCreatures({ query: ui.catalogQuery, tag: ui.catalogTag }, prof, customCreatures)
      : [];

    const eligBadges = getEligibilityBadges(prof);
    const gmMode = isGm();

    container.innerHTML = `
      <div class="parchment-box" style="margin-bottom:0.75rem;">
        <div class="box-header">
          <div>
            <h2>🐾 Companheiros, Montarias &amp; Formas Selvagens</h2>
            <div class="tag-list" style="margin-top:0.25rem;">
              ${eligBadges.map((b) => `<span class="badge ${b.cls}" title="${esc(b.detail)}">${b.icon} ${esc(b.label)}</span>`).join("")}
            </div>
          </div>
          <div class="inline-controls wrap">
            <button type="button" id="btn-comp-qr" class="btn btn-ink btn-sm" title="Receber companheiro concedido pelo Mestre via QR">📷 Receber QR</button>
            ${gmMode ? `<button type="button" id="btn-comp-custom" class="btn btn-emerald btn-sm">✏️ Criar Aliado</button>` : ""}
            <button type="button" id="btn-comp-toggle-cat" class="btn ${ui.showCatalog ? "btn-ink" : "btn-gold"} btn-sm">
              ${ui.showCatalog ? "✕ Fechar Catálogo" : `+ Catálogo Elegível (${eligibleCatalog.length})`}
            </button>
          </div>
        </div>

        ${ui.showCatalog ? `
          <div class="parchment-box" style="margin-bottom:0.65rem; border-color:var(--gold);">
            <div class="muted-note" style="font-size:0.76rem; margin-bottom:0.35rem;">🔒 <strong>Zero-Spoiler ativo:</strong> exibindo apenas criaturas elegíveis para as suas classes, magias e montarias comuns.</div>
            <div class="shelf-controls-row">
              <input type="text" id="comp-cat-search" name="companionCatalogSearch" placeholder="🔍 Filtrar criaturas elegíveis..." value="${esc(ui.catalogQuery)}">
              <select id="comp-cat-tag" name="companionCatalogTag" aria-label="Filtrar categoria">
                <option value="all">Todas Elegíveis (${eligibleCatalog.length})</option>
                ${Object.keys(ROLE_LABELS).filter((k) => k !== "gm_granted").map((k) => `<option value="${k}" ${ui.catalogTag === k ? "selected" : ""}>${ROLE_LABELS[k]}</option>`).join("")}
              </select>
            </div>
            <div class="service-item-list">
              ${eligibleCatalog.length ? eligibleCatalog.map((m) => `
                <div class="service-card" style="cursor:default;">
                  <div class="service-card-head">
                    <strong>${esc(m.name)}</strong>
                    <span class="badge badge-ink">ND ${esc(m.cr)}</span>
                  </div>
                  <div class="muted-note" style="font-size:0.75rem;">${esc(m.size)} • ${esc(m.type)} • CA ${m.ac} • PV ${m.hp} • ${esc(m.speed)}</div>
                  <button type="button" class="btn btn-emerald btn-sm" style="margin-top:0.25rem;" data-add-comp="${esc(m.id)}">+ Vincular à Ficha</button>
                </div>`).join("") : `<div class="muted-note">Nenhuma criatura elegível para este filtro.</div>`}
            </div>
          </div>` : ""}

        <div class="two-col-layout">
          <!-- LISTA DOS COMPANHEIROS DO JOGADOR -->
          <div>
            <div class="mini-label" style="margin-bottom:0.35rem;">Seus Companheiros Ativos (${list.length})</div>
            ${list.length ? list.map((c) => `
              <div class="vault-item" style="cursor:pointer; border-color:${active && active.id === c.id ? "var(--wax)" : "var(--border)"}; background:${active && active.id === c.id ? "var(--parchment-warm)" : "var(--parchment-card-strong)"};" data-sel-comp="${esc(c.id)}">
                <div>
                  <strong>${esc(c.name)}</strong> <span class="badge badge-ink">ND ${esc(c.cr || "—")}</span>
                  <div class="muted-note">${esc(ROLE_LABELS[c.role] || c.type || "Companheiro")} • ❤️ ${c.hpCurrent}/${c.hpMax}${c.hpTemp > 0 ? ` (+${c.hpTemp})` : ""} • 🛡️ CA ${c.ac}</div>
                  ${(c.conditions && c.conditions.length) ? `<div class="tag-list" style="margin-top:0.15rem;">${c.conditions.map((cd) => `<span class="badge badge-wax" style="font-size:0.65rem;">${esc(cd)}</span>`).join("")}</div>` : ""}
                </div>
                <button type="button" class="btn btn-ink btn-sm" data-del-comp="${esc(c.id)}" title="Remover companheiro">✕</button>
              </div>`).join("") : `
              <div class="muted-note">Você ainda não vinculou nenhuma montaria, familiar, forma selvagem ou aliado. Clique em <strong>+ Catálogo Elegível</strong> acima!</div>`}
          </div>

          <!-- FICHA COMPLETA DO COMPANHEIRO SELECIONADO -->
          <div>
            ${active ? renderCompanionStatBlock(active) : `
              <div class="parchment-box" style="text-align:center;">
                <p class="muted-note">Selecione um companheiro à esquerda para visualizar sua ficha tática completa e rolar ataques.</p>
              </div>`}
          </div>
        </div>
      </div>

      ${compLogs.length ? `
        <div class="parchment-box">
          <div class="box-header">
            <h4>🎲 Rolagens dos Companheiros</h4>
            <button type="button" id="btn-comp-clear-log" class="btn btn-ink btn-sm">Limpar</button>
          </div>
          <div class="combat-log">
            ${compLogs.map((l) => `<div class="log-entry ${l.cls}"><small class="muted-note">[${l.time}]</small> ${l.html}</div>`).join("")}
          </div>
        </div>` : ""}
    `;

    /* ==================== EVENTOS ==================== */
    const saveAndRedraw = () => {
      st.save("companions:updated");
      render(prof, container);
    };

    container.querySelector("#btn-comp-toggle-cat").onclick = () => {
      ui.showCatalog = !ui.showCatalog;
      playSfx("click");
      render(prof, container);
    };

    const btnQr = container.querySelector("#btn-comp-qr");
    if (btnQr) {
      btnQr.onclick = () => {
        const qr = getQr();
        if (qr && typeof qr.openScannerModal === "function") qr.openScannerModal();
        else toast("⚠️ Motor QR não carregado.");
      };
    }

    const btnCustom = container.querySelector("#btn-comp-custom");
    if (btnCustom) btnCustom.onclick = () => openCustomCompanionModal(prof, container);

    const qInp = container.querySelector("#comp-cat-search");
    if (qInp) {
      qInp.oninput = (e) => {
        ui.catalogQuery = e.target.value;
        render(prof, container);
        const again = container.querySelector("#comp-cat-search");
        if (again) { again.focus(); again.setSelectionRange(again.value.length, again.value.length); }
      };
    }
    const tSel = container.querySelector("#comp-cat-tag");
    if (tSel) tSel.onchange = (e) => { ui.catalogTag = e.target.value; render(prof, container); };

    container.querySelectorAll("[data-add-comp]").forEach((btn) => {
      btn.onclick = () => {
        if (!monApi || typeof monApi.createCompanionInstance !== "function") return;
        const mon = monApi.getById(btn.dataset.addComp, customCreatures);
        if (!mon) return;
        const inst = monApi.createCompanionInstance(mon);
        if (!inst) return;
        inst.hpTemp = 0;
        inst.conditions = [];
        list.unshift(inst);
        ui.selectedCompId = inst.id;
        ui.showCatalog = false;
        st.evaluateBloomUnlocks(prof, { silent: false });
        playSfx("unlock");
        toast(`🐾 <strong>${esc(inst.name)}</strong> vinculado à sua ficha!`);
        saveAndRedraw();
      };
    });

    container.querySelectorAll("[data-sel-comp]").forEach((row) => {
      row.onclick = (e) => {
        if (e.target && e.target.closest("[data-del-comp]")) return;
        ui.selectedCompId = row.dataset.selComp;
        playSfx("click");
        render(prof, container);
      };
    });

    container.querySelectorAll("[data-del-comp]").forEach((btn) => {
      btn.onclick = () => {
        const cid = btn.dataset.delComp;
        prof.companions = list.filter((c) => c.id !== cid);
        if (ui.selectedCompId === cid) ui.selectedCompId = prof.companions[0] ? prof.companions[0].id : null;
        playSfx("click");
        saveAndRedraw();
      };
    });

    if (active) {
      const nameInp = container.querySelector("#comp-edit-name");
      if (nameInp) nameInp.onchange = (e) => { active.name = e.target.value.trim() || active.speciesName || "Companheiro"; saveAndRedraw(); };

      const hpMaxInp = container.querySelector("#comp-edit-hpmax");
      if (hpMaxInp) hpMaxInp.onchange = (e) => {
        active.hpMax = Math.max(1, parseInt(e.target.value, 10) || 1);
        if (active.hpCurrent > active.hpMax) active.hpCurrent = active.hpMax;
        saveAndRedraw();
      };

      const acInp = container.querySelector("#comp-edit-ac");
      if (acInp) acInp.onchange = (e) => { active.ac = Math.max(1, parseInt(e.target.value, 10) || 10); saveAndRedraw(); };

      const notesInp = container.querySelector("#comp-edit-notes");
      if (notesInp) notesInp.onchange = (e) => { active.notes = e.target.value; st.save("companions:notes"); };

      const deltaVal = () => Math.max(1, parseInt(container.querySelector("#comp-hp-delta").value, 10) || 1);
      const bDmg = container.querySelector("#btn-comp-dmg");
      const bHeal = container.querySelector("#btn-comp-heal");
      const bTemp = container.querySelector("#btn-comp-temp");
      const bFull = container.querySelector("#btn-comp-full");

      if (bDmg) {
        bDmg.onclick = () => {
          let dmg = deltaVal();
          const abs = Math.min(Number(active.hpTemp) || 0, dmg);
          active.hpTemp = Math.max(0, (Number(active.hpTemp) || 0) - abs);
          dmg -= abs;
          active.hpCurrent = Math.max(0, (Number(active.hpCurrent) || 0) - dmg);
          playSfx("hit");
          saveAndRedraw();
        };
      }
      if (bHeal) {
        bHeal.onclick = () => {
          active.hpCurrent = Math.min(active.hpMax, (Number(active.hpCurrent) || 0) + deltaVal());
          playSfx("heal");
          saveAndRedraw();
        };
      }
      if (bTemp) {
        bTemp.onclick = () => {
          active.hpTemp = Math.max(Number(active.hpTemp) || 0, deltaVal());
          playSfx("click");
          saveAndRedraw();
        };
      }
      if (bFull) {
        bFull.onclick = () => {
          active.hpCurrent = active.hpMax;
          active.hpTemp = 0;
          playSfx("heal");
          saveAndRedraw();
        };
      }

      // Condições rápidas do companheiro
      container.querySelectorAll("[data-comp-cond]").forEach((chk) => {
        chk.onchange = () => {
          const cond = chk.dataset.compCond;
          if (chk.checked) {
            if (!active.conditions.includes(cond)) active.conditions.push(cond);
          } else {
            active.conditions = active.conditions.filter((x) => x !== cond);
          }
          playSfx("click");
          saveAndRedraw();
        };
      });

      // Rolador CSPRNG das Ações do Companheiro + Crítico Brutal se ativo
      container.querySelectorAll("[data-comp-act-idx]").forEach((btn) => {
        btn.onclick = () => {
          const idx = parseInt(btn.dataset.compActIdx, 10);
          const act = active.actions && active.actions[idx];
          if (!act) return;
          const parts = [];
          let isCrit = false;
          if (act.atkBonus != null) {
            const d20 = rollDie(20);
            isCrit = d20 === 20;
            parts.push(`Acerto <strong>${d20 + Number(act.atkBonus)}</strong> (d20=${d20}${isCrit ? " 🌟CRÍTICO!" : ""})`);
          }
          if (act.dmg) {
            const dr = rollDmgExpr(act.dmg, isCrit);
            parts.push(`Dano <strong>${dr.total} ${esc(act.dmgType || "")}</strong> [${dr.text}]`);
          }
          playSfx(isCrit ? "crit" : "hit");
          const msg = `🐾 <strong>${esc(active.name)} — ${esc(act.name)}:</strong> ${parts.join(" • ") || esc(act.desc)}`;
          compLogs.unshift({
            time: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
            html: msg,
            cls: isCrit ? "log-hit" : ""
          });
          if (compLogs.length > 20) compLogs.length = 20;
          toast(msg);
          render(prof, container);

          if (isCrit && st.isRuleEnabled("optCriticosBrutais") && global.LIVRO_ALMA_STATUS && typeof global.LIVRO_ALMA_STATUS.openBrutalCritModal === "function") {
            global.LIVRO_ALMA_STATUS.openBrutalCritModal(act.dmgType || "perfurante", `${active.name} — ${act.name}`);
          }
        };
      });
    }

    const clr = container.querySelector("#btn-comp-clear-log");
    if (clr) clr.onclick = () => { compLogs.length = 0; render(prof, container); };
  }

  function renderCompanionStatBlock(c) {
    const attrs = c.attrs || { FOR: 10, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 };
    const hpTemp = Number(c.hpTemp) || 0;
    const isBloodied = c.hpCurrent > 0 && c.hpCurrent <= Math.floor((Number(c.hpMax) || 1) / 2);

    return `
      <div class="parchment-box" style="border-color:var(--gold);">
        <div class="field-pair" style="margin-bottom:0.45rem;">
          <label for="comp-edit-name">Nome do Companheiro
            <input type="text" id="comp-edit-name" name="companionName" value="${esc(c.name)}">
          </label>
          <div class="inline-controls wrap" style="align-items:flex-end;">
            <label for="comp-edit-ac" class="inline-field">CA:<input type="number" id="comp-edit-ac" name="companionAc" min="1" value="${c.ac}" style="width:62px;"></label>
            <label for="comp-edit-hpmax" class="inline-field">PV Máx:<input type="number" id="comp-edit-hpmax" name="companionHpMax" min="1" value="${c.hpMax}" style="width:68px;"></label>
          </div>
        </div>

        <div class="tag-list" style="margin-bottom:0.45rem;">
          <span class="badge badge-gold">${esc(c.size || "Médio")} • ${esc(c.type || "Fera")} • ND ${esc(c.cr || "—")}</span>
          <span class="badge badge-steel">🧭 ${esc(c.speed || "9 m")}</span>
          <span class="badge ${c.hpCurrent === 0 ? "badge-wax" : (isBloodied ? "badge-gold" : "badge-emerald")}">❤️ PV ${c.hpCurrent}/${c.hpMax}${hpTemp > 0 ? ` (+${hpTemp} Temp)` : ""}</span>
        </div>

        <div class="inline-controls wrap" style="margin-bottom:0.55rem;">
          <label for="comp-hp-delta" class="inline-field">Valor:<input type="number" id="comp-hp-delta" name="companionHpDelta" min="1" value="5" style="width:62px;"></label>
          <button type="button" id="btn-comp-dmg" class="btn btn-wax btn-sm">− Dano</button>
          <button type="button" id="btn-comp-heal" class="btn btn-emerald btn-sm">+ Cura</button>
          <button type="button" id="btn-comp-temp" class="btn btn-gold btn-sm">+ Temp</button>
          <button type="button" id="btn-comp-full" class="btn btn-ink btn-sm">↺ Cheios</button>
        </div>

        ${c.scalingNote ? `<div class="feature-card" style="border-left-color:var(--arcane); margin-bottom:0.5rem; font-size:0.78rem;"><strong>📈 Escalonamento com o Dono:</strong> ${esc(c.scalingNote)}</div>` : ""}

        <div style="display:grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap:0.25rem; text-align:center; margin-bottom:0.55rem;">
          ${ATTR_KEYS.map((k) => `
            <div style="padding:0.25rem; border:1px solid var(--border); border-radius:5px; background:var(--parchment-card-strong);">
              <div class="mini-label" style="font-size:0.68rem;">${k}</div>
              <strong>${attrs[k]}</strong>
              <div class="muted-note" style="font-size:0.7rem;">${fmtMod(getMod(attrs[k]))}</div>
            </div>`).join("")}
        </div>

        <div class="muted-note" style="font-size:0.78rem; margin-bottom:0.5rem;">
          ${c.saves ? `<div><strong>Salvaguardas:</strong> ${esc(c.saves)}</div>` : ""}
          ${c.skills ? `<div><strong>Perícias:</strong> ${esc(c.skills)}</div>` : ""}
          ${c.resistances ? `<div><strong>Resistências:</strong> ${esc(c.resistances)}</div>` : ""}
          ${c.immunities ? `<div><strong>Imunidades:</strong> ${esc(c.immunities)}</div>` : ""}
          <div><strong>Sentidos:</strong> ${esc(c.senses || "—")} • <strong>Idiomas:</strong> ${esc(c.languages || "—")}</div>
        </div>

        ${(c.traits || []).length ? `
          <div style="margin-bottom:0.5rem;">
            <div class="mini-label">✨ Traços</div>
            ${c.traits.map((tr) => `<div style="font-size:0.8rem; margin-top:0.15rem;"><strong>${esc(tr.name)}:</strong> ${esc(tr.desc)}</div>`).join("")}
          </div>` : ""}

        ${(c.actions || []).length ? `
          <div style="margin-bottom:0.5rem;">
            <div class="mini-label">⚔️ Ações</div>
            ${c.actions.map((act, idx) => `
              <div class="feature-card" style="margin-top:0.28rem; border-left-color:var(--wax);">
                <div class="box-header" style="margin-bottom:0.1rem;">
                  <strong>${esc(act.name)}</strong>
                  ${(act.atkBonus != null || act.dmg)
                    ? `<button type="button" class="btn btn-wax btn-sm" data-comp-act-idx="${idx}">🎲 Rolar${act.atkBonus != null ? ` (${fmtMod(act.atkBonus)})` : ""}</button>`
                    : ""}
                </div>
                <div style="font-size:0.79rem;">${esc(act.desc)}</div>
              </div>`).join("")}
          </div>` : ""}

        ${(c.bonusActions || []).length ? `<div style="font-size:0.79rem; margin-bottom:0.3rem;"><strong>⚡ Ações Bônus:</strong> ${esc(c.bonusActions.join(" • "))}</div>` : ""}
        ${(c.reactions || []).length ? `<div style="font-size:0.79rem; margin-bottom:0.35rem;"><strong>🛡️ Reações:</strong> ${esc(c.reactions.join(" • "))}</div>` : ""}

        <div style="margin-top:0.45rem; padding-top:0.35rem; border-top:1px dashed var(--border);">
          <div class="mini-label" style="margin-bottom:0.25rem;">⚠️ Condições Rápidas</div>
          <div class="tactical-checks">
            ${QUICK_CONDITIONS.map((cond) => {
              const on = Array.isArray(c.conditions) && c.conditions.includes(cond);
              return `
                <label class="check-pill" for="cmp-cd-${esc(cond)}" style="${on ? "border-color:var(--wax); background:rgba(143,29,36,0.14);" : ""}">
                  <input type="checkbox" id="cmp-cd-${esc(cond)}" name="compCond_${esc(cond)}" data-comp-cond="${esc(cond)}" ${on ? "checked" : ""}>
                  <span>${esc(cond)}</span>
                </label>`;
            }).join("")}
          </div>
        </div>

        <label for="comp-edit-notes" class="mini-label" style="display:block; margin-top:0.45rem;">Notas do Companheiro
          <textarea id="comp-edit-notes" name="companionNotes" rows="2" style="width:100%; margin-top:0.2rem;" placeholder="Sela, alforje, comandos especiais...">${esc(c.notes || "")}</textarea>
        </label>
      </div>`;
  }

  global.LIVRO_ALMA_COMPANHEIROS = {
    render
  };
})(window);
