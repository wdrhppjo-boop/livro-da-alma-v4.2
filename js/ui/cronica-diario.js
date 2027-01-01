/* ============================================================================
   LIVRO DA ALMA v7.4.0 — LOTE 4: CRÔNICA VIVA, TÍTULOS, BRASÕES & SELOS DE CERA
   Arquivo: js/ui/cronica-diario.js
   Exportação Global: window.LIVRO_ALMA_CRONICA
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/emblem-art-engine.js (LIVRO_ALMA_EMBLEM_ART v7.4.0)
     - js/core/qr-engine.js (LIVRO_ALMA_QR)
     - js/core/time-engine.js (LIVRO_ALMA_TIME)
     - js/core/glossary-inline.js (LIVRO_ALMA_GLOSSARY_INLINE — Glossário Vivo)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - data/titulos/registro-titulos.js (LIVRO_ALMA_TITULOS)
     - data/bancadas/venenos.js (LIVRO_ALMA_VENENOS)
   Novidades v7.4.0:
     - Brasão heráldico da Crônica (`shield_heater`) no cabeçalho com lupa
       256×256 e atualização ao vivo ao editar o Lema do personagem
     - Medalhões laureados (`guild_medallion`) em cada Título conquistado,
       ligados automaticamente aos 180 arquétipos de criaturas quando aplicável
     - Selos de cera procedurais (`wax_seal`) clicáveis em Cartas, Contratos e
       Pistas arquivados (incluindo documentos recebidos via LA4:NOTE/CONT)
     - Mantidos foco 100% mesa presencial, Despertares, Missões e Resumo
   ============================================================================ */

(function (global) {
  "use strict";

  const ui = {
    activeTab: "titulos", // titulos | missoes | diario
    searchTitles: "",
    searchQuests: "",
    searchTimeline: "",
    timelineCat: "all",   // all | marcos | titulos | votos | diario
    questFilter: "all"    // all | active | done
  };

  /* --------------------------------------------------------------------------
     1. ACESSORES SEGUROS, HERÁLDICA PROCEDURAL v7.4 & UTILITÁRIOS
     -------------------------------------------------------------------------- */
  function getStore()     { return global.LIVRO_ALMA_STORE || null; }
  function getShell()     { return global.LIVRO_ALMA_SHELL || null; }
  function getEmblemArt() { return global.LIVRO_ALMA_EMBLEM_ART || null; }
  function getQr()        { return global.LIVRO_ALMA_QR || null; }
  function getTime()      { return global.LIVRO_ALMA_TIME || null; }
  function getGlossary()  { return global.LIVRO_ALMA_GLOSSARY_INLINE || null; }
  function getTitles()    { return global.LIVRO_ALMA_TITULOS || null; }
  function getVenenos()   { return global.LIVRO_ALMA_VENENOS || null; }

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

  function ico(name, size, tone) {
    const api = global.LIVRO_ALMA_ICONS;
    if (api && typeof api.get === "function") {
      return api.get(name, { size: size || 15, tone: tone || "current" });
    }
    return "";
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

  function getCurrentDay() {
    const timeApi = getTime();
    if (timeApi && typeof timeApi.getCurrentDay === "function") return timeApi.getCurrentDay();
    const st = getStore();
    const camp = st && typeof st.getCampaign === "function" ? st.getCampaign() : null;
    return Math.max(1, parseInt((camp && camp.time && camp.time.day) || 1, 10));
  }

  function buildChronicleCrestSpec(prof, activeTitles) {
    const sh = getShell();
    const ch = (prof && prof.character) || {};
    const clsSummary = sh && typeof sh.getProfileClassSummary === "function" ? sh.getProfileClassSummary(prof) : "";
    const spName = sh && typeof sh.getProfileSpeciesName === "function" ? sh.getProfileSpeciesName(prof) : "";
    const motto = (prof && prof.appearance && prof.appearance.motto) ? String(prof.appearance.motto).trim() : "";
    const leadTitle = (Array.isArray(activeTitles) && activeTitles[0] && activeTitles[0].name) || "";
    return {
      entity: {
        id: `crest_${prof.id || ch.name || "heroi"}`,
        name: ch.name || "Herói",
        kind: clsSummary,
        subtitle: `${spName} ${leadTitle} ${ch.alignment || ""}`,
        motto: motto ? motto.slice(0, 14) : (ch.name || "").slice(0, 14)
      },
      opts: {
        frame: "shield_heater",
        laurel: Boolean(Array.isArray(activeTitles) && activeTitles.length > 0),
        ribbon: Boolean(motto)
      }
    };
  }

  function renderChronicleCrest(prof, activeTitles, sizePx) {
    const sh = getShell();
    const size = Math.max(40, parseInt(sizePx, 10) || 64);
    if (sh && typeof sh.renderHeroCrestHtml === "function") {
      return sh.renderHeroCrestHtml(prof, size);
    }
    const heraldry = global.LIVRO_ALMA_HERALDRY || null;
    if (heraldry && typeof heraldry.renderThumbHtml === "function") {
      return heraldry.renderThumbHtml(prof, { size });
    }
    const emb = getEmblemArt();
    if (!emb || typeof emb.renderThumbHtml !== "function" || !prof) return "";
    const spec = buildChronicleCrestSpec(prof, activeTitles);
    return emb.renderThumbHtml(spec.entity, Object.assign({ size }, spec.opts));
  }

  function renderTitleMedal(tObj, tierMeta) {
    const emb = getEmblemArt();
    if (!emb || typeof emb.renderThumbHtml !== "function" || !tObj) return "";
    const tierName = (tierMeta && tierMeta.name) || tObj.tier || "";
    return emb.renderThumbHtml({
      id: `tit_med_${tObj.id || tObj.name}`,
      name: `${tObj.name || "Título"} ${tierName}`.trim(),
      kind: "guilda",
      subtitle: tObj.effect || tObj.summary || ""
    }, { frame: "guild_medallion", laurel: true, ribbon: false, size: 46 });
  }

  function renderDocumentSeal(doc, sizePx) {
    const emb = getEmblemArt();
    if (!emb || typeof emb.renderThumbHtml !== "function" || !doc) return "";
    return emb.renderThumbHtml({
      id: `doc_seal_${doc.id || doc.title || "doc"}`,
      name: `${doc.author || ""} ${doc.title || "Pergaminho"}`.trim(),
      kind: "selo",
      desc: (doc.body || "").slice(0, 140)
    }, { frame: "wax_seal", size: sizePx || 42 });
  }

  function computeCrestHonors(prof, chr, activeTitles, tier) {
    const honors = [];
    if (tier && tier.name) {
      honors.push({ icon: "book", label: tier.name, tip: "Patamar físico atual do Livro da Alma" });
    }
    if (Array.isArray(activeTitles) && activeTitles.length > 0) {
      honors.push({ icon: "crown", label: `Coroa de Louros (${activeTitles.length})`, tip: "Concedida ao conquistar Títulos de campanha" });
    }
    const fulfilledVows = (chr && Array.isArray(chr.vows)) ? chr.vows.filter((v) => v && v.status === "fulfilled").length : 0;
    const activeVows = (chr && Array.isArray(chr.vows)) ? chr.vows.filter((v) => v && v.status === "active").length : 0;
    if (fulfilledVows > 0) {
      honors.push({ icon: "bookmark", label: `Selo de Juramento (${fulfilledVows})`, tip: "Juramentos solenes cumpridos em campanha" });
    } else if (activeVows > 0) {
      honors.push({ icon: "bookmark", label: `${activeVows} Juramento(s) Ativo(s)`, tip: "Promessas juradas aguardando cumprimento" });
    }
    const scarsCount = (chr && Array.isArray(chr.scars)) ? chr.scars.length : 0;
    if (scarsCount > 0) {
      honors.push({ icon: "bandage", label: `Marcas de Batalha (${scarsCount})`, tip: "Cicatrizes sobrevividas registradas na Crônica" });
    }
    if (prof && prof.appearance && String(prof.appearance.motto || "").trim()) {
      honors.push({ icon: "quill", label: "Lema Gravado", tip: "Lema inscrito na fita heráldica do brasão" });
    }
    return honors;
  }

  function openChronicleCrestModal(prof, activeTitles) {
    const heraldry = global.LIVRO_ALMA_HERALDRY || null;
    if (heraldry && typeof heraldry.openCrestInspectorModal === "function" && prof) {
      heraldry.openCrestInspectorModal(prof);
      return;
    }
    const sh = getShell();
    const st = getStore();
    const emb = getEmblemArt();
    if (!sh || !emb || typeof emb.renderToCanvas !== "function" || !prof) return;
    const ch = prof.character || {};
    const chr = ensureChronicle(prof);
    const tier = st && typeof st.getBookTier === "function" ? st.getBookTier(prof) : { name: "Caderno de Viajante" };
    const honors = computeCrestHonors(prof, chr, activeTitles, tier);
    const spec = buildChronicleCrestSpec(prof, activeTitles);
    const motto = (prof.appearance && prof.appearance.motto) ? String(prof.appearance.motto).trim() : "";

    const body = sh.openDialog(`Brasão — ${ch.name || "Herói"}`, `
      <div class="no-glossary" style="display:flex; flex-direction:column; align-items:center; gap:0.6rem; text-align:center; padding:0.25rem 0;">
        <canvas id="cr-crest-zoom-cv" width="256" height="256" style="width:220px; height:220px; filter:drop-shadow(0 6px 16px rgba(0,0,0,0.42));"></canvas>
        <div>
          <h3 style="margin:0;">${esc(ch.name || "Herói")}</h3>
          ${motto ? `<div class="muted-note" style="font-style:italic; margin-top:0.2rem;">“${esc(motto)}”</div>` : `<div class="muted-note" style="font-size:0.78rem; margin-top:0.15rem;">Defina um Lema na aba Diário para gravá-lo na fita do brasão.</div>`}
        </div>
        ${honors.length ? `
          <div class="la-crest-honors-row" style="justify-content:center;">
            ${honors.map((h) => `<span class="la-honor-emblem" title="${esc(h.tip)}">${ico(h.icon, 13, "gold")} ${esc(h.label)}</span>`).join("")}
          </div>` : ""}
      </div>
    `, "modal-sm");
    if (!body) return;
    const cv = body.querySelector("#cr-crest-zoom-cv");
    if (cv) emb.renderToCanvas(cv, spec.entity, Object.assign({}, spec.opts, { ribbon: true }));
  }

  function openDocumentSealModal(doc) {
    const sh = getShell();
    const emb = getEmblemArt();
    if (!sh || !emb || typeof emb.renderToCanvas !== "function" || !doc) return;

    const body = sh.openDialog(`Selo de Cera — ${doc.title || "Pergaminho"}`, `
      <div class="no-glossary" style="display:flex; flex-direction:column; align-items:center; gap:0.55rem; text-align:center; padding:0.25rem 0;">
        <canvas id="cr-seal-zoom-cv" width="256" height="256" style="width:200px; height:200px; filter:drop-shadow(0 6px 14px rgba(0,0,0,0.42));"></canvas>
        <div>
          <strong>${esc(doc.title || "Pergaminho")}</strong>
          ${doc.author ? `<div class="muted-note" style="font-size:0.8rem;">Remetente: ${esc(doc.author)} • Dia ${doc.day || 1}</div>` : ""}
        </div>
        ${doc.body ? `<p style="font-size:0.82rem; margin:0; text-align:left; white-space:pre-line; width:100%; padding:0.5rem; border-radius:6px; background:rgba(184,138,53,0.08);">${esc(doc.body)}</p>` : ""}
      </div>
    `, "modal-sm");
    if (!body) return;
    const cv = body.querySelector("#cr-seal-zoom-cv");
    if (cv) {
      emb.renderToCanvas(cv, {
        id: `doc_seal_${doc.id || doc.title || "doc"}`,
        name: `${doc.author || ""} ${doc.title || "Pergaminho"}`.trim(),
        kind: "selo",
        desc: (doc.body || "").slice(0, 140)
      }, { frame: "wax_seal" });
    }
  }

  function ensureChronicle(prof) {
    if (!prof.chronicle || typeof prof.chronicle !== "object") {
      prof.chronicle = { bio: "", appearance: "", allies: "", notes: "", quests: [], documents: [], timeline: [], scars: [], vows: [], portraitPhases: [] };
    }
    if (!Array.isArray(prof.chronicle.quests)) prof.chronicle.quests = [];
    if (!Array.isArray(prof.chronicle.documents)) prof.chronicle.documents = [];
    if (!Array.isArray(prof.chronicle.timeline)) prof.chronicle.timeline = [];
    if (!Array.isArray(prof.chronicle.scars)) prof.chronicle.scars = [];
    if (!Array.isArray(prof.chronicle.vows)) prof.chronicle.vows = [];
    if (!Array.isArray(prof.chronicle.portraitPhases)) prof.chronicle.portraitPhases = [];
    if (!prof.appearance || typeof prof.appearance !== "object") prof.appearance = { motto: "" };

    prof.chronicle.quests.forEach((q, i) => {
      if (q && !q.id) q.id = `q_${i}_${Date.now().toString(36)}`;
    });
    prof.chronicle.documents.forEach((d, i) => {
      if (d && !d.id) d.id = `doc_${i}_${Date.now().toString(36)}`;
    });
    prof.chronicle.timeline.forEach((ev, i) => {
      if (ev && !ev.id) ev.id = `ev_${i}_${Date.now().toString(36)}`;
    });
    prof.chronicle.scars.forEach((sc, i) => {
      if (sc && !sc.id) sc.id = `scar_${i}_${Date.now().toString(36)}`;
    });
    prof.chronicle.vows.forEach((vw, i) => {
      if (vw && !vw.id) vw.id = `vow_${i}_${Date.now().toString(36)}`;
    });
    prof.chronicle.portraitPhases.forEach((ph, i) => {
      if (ph && !ph.id) ph.id = `phase_${i}_${Date.now().toString(36)}`;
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

    // Lê tanto `awakeningHistory` (Schema v8/v9) quanto `history` (legado)
    const bloomList = []
      .concat((prof && prof.bloom && Array.isArray(prof.bloom.awakeningHistory)) ? prof.bloom.awakeningHistory : [])
      .concat((prof && prof.bloom && Array.isArray(prof.bloom.history)) ? prof.bloom.history : []);

    bloomList.forEach((h) => {
      if (!h) return;
      const meta = h.dateBr
        ? `Dia ${h.day || 1} • ${h.dateBr}`
        : (h.at || (h.level ? `Nv. ${h.level}` : ""));
      pushEntry(
        h.icon || "🌸",
        h.title || h.label || "Mecânica Desbloqueada",
        h.desc || h.reason || "",
        meta
      );
    });

    const timeline = (prof && prof.chronicle && Array.isArray(prof.chronicle.timeline)) ? prof.chronicle.timeline : [];
    timeline.forEach((ev) => {
      if (!ev) return;
      const k = String(ev.kind || "").toLowerCase();
      if (["bloom", "ascension", "level_up", "levelup", "title", "unlock", "tier", "relic"].includes(k)) {
        const iconMap = { bloom: "🌸", ascension: "🌟", level_up: "⬆️", levelup: "⬆️", title: "👑", unlock: "🔓", tier: "📖", relic: "✨" };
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
     2. AÇÕES INTERATIVAS (QR, FÓRMULAS LEGADAS, RESUMO DE SESSÃO & EDIÇÃO)
     -------------------------------------------------------------------------- */
  function openUnifiedQrScanner() {
    const qr = getQr();
    if (qr && typeof qr.openScannerModal === "function") {
      playSfx("click");
      qr.openScannerModal();
    } else {
      toast("Motor QR não carregado.");
    }
  }

  function openLegacyFormulaModal(prof, container) {
    const sh = getShell();
    const venApi = getVenenos();
    const titApi = getTitles();
    if (!sh) return;

    const body = sh.openDialog("Colar Pergaminho ou Código de Mesa", `
      <div class="no-glossary">
        <p class="muted-note">Use o botão <strong>Ler QR</strong> para escanear com a câmera ou cole abaixo um código enviado pelo Mestre ou pergaminho de fórmula/Título.</p>
        <label for="cr-legacy-paste" class="mini-label" style="display:block; margin-top:0.45rem;">Conteúdo do Código:
          <textarea id="cr-legacy-paste" name="chronicleLegacyPaste" rows="4" style="width:100%; margin-top:0.2rem; font-family:monospace; font-size:0.8rem;" placeholder="Cole aqui o código enviado pelo Mestre..."></textarea>
        </label>
        <div style="text-align:right; margin-top:0.65rem;">
          <button type="button" id="btn-cr-legacy-apply" class="btn btn-gold">Registrar</button>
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

  function buildSessionSummaryText(prof, chr, activeTitles) {
    const sh = getShell();
    const ch = prof.character || {};
    const dayNum = getCurrentDay();

    const activeQuests = (chr.quests || []).filter((q) => q && !(q.done || q.status === "concluida"));
    const recentTimeline = (chr.timeline || []).slice(0, 5);
    const clsSummary = sh && typeof sh.getProfileClassSummary === "function" ? sh.getProfileClassSummary(prof) : "";
    const spName = sh && typeof sh.getProfileSpeciesName === "function" ? sh.getProfileSpeciesName(prof) : "";

    const lines = [
      `CRÔNICA — ${ch.name || "Herói"}`,
      `${spName}${clsSummary ? ` • ${clsSummary}` : ""}`,
      `Dia ${dayNum} da Campanha`
    ];

    if (prof.appearance && prof.appearance.motto) {
      lines.push(`"${prof.appearance.motto}"`);
    }

    if (activeTitles.length) {
      lines.push("", `Títulos Ativos (${activeTitles.length}): ${activeTitles.map((t) => t.name).join(", ")}`);
    }

    if (activeQuests.length) {
      lines.push("", `Missões Ativas (${activeQuests.length}):`);
      activeQuests.slice(0, 8).forEach((q) => {
        const mark = q.pinned ? "[Destaque] " : "• ";
        lines.push(`${mark}${q.title || q.text}${q.reward ? ` (Recompensa: ${q.reward})` : ""}`);
      });
    }

    if (recentTimeline.length) {
      lines.push("", "Últimos Registros da Linha do Tempo:");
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
        toast("<strong>Resumo da sessão copiado.</strong> Pronto para colar no grupo da mesa.");
        return;
      }
    } catch (_) {}

    if (sh && typeof sh.openDialog === "function") {
      const mBody = sh.openDialog("Resumo da Sessão (Copiar)", `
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

    const mBody = sh.openDialog("Editar Missão / Contrato", `
      <div class="no-glossary">
        <label for="eq-title" class="mini-label" style="display:block;">Título *
          <input type="text" id="eq-title" name="editQuestTitle" value="${esc(questObj.title || questObj.text || "")}" style="width:100%; margin-top:0.2rem;">
        </label>
        <label for="eq-reward" class="mini-label" style="display:block; margin-top:0.45rem;">Recompensa (opcional)
          <input type="text" id="eq-reward" name="editQuestReward" value="${esc(questObj.reward || "")}" placeholder="Ex.: 250 po + Favor da Guilda" style="width:100%; margin-top:0.2rem;">
        </label>
        <label for="eq-notes" class="mini-label" style="display:block; margin-top:0.45rem;">Detalhes &amp; Pistas
          <textarea id="eq-notes" name="editQuestNotes" rows="3" style="width:100%; margin-top:0.2rem;">${esc(questObj.notes || "")}</textarea>
        </label>
        <div class="inline-controls wrap" style="margin-top:0.5rem; justify-content:space-between;">
          <label class="check-pill" for="eq-pinned">
            <input type="checkbox" id="eq-pinned" name="editQuestPinned" ${questObj.pinned ? "checked" : ""}>
            <span>${ico("star", 13, "gold")} Fixar no topo</span>
          </label>
          <button type="button" id="btn-eq-save" class="btn btn-gold btn-sm">${ico("save", 13)} Salvar Alterações</button>
        </div>
      </div>
    `, "modal-sm");
    if (!mBody) return;

    mBody.querySelector("#btn-eq-save").onclick = () => {
      const nextTitle = mBody.querySelector("#eq-title").value.trim();
      if (!nextTitle) { toast("Informe o título da missão."); return; }
      questObj.title = nextTitle;
      questObj.text = nextTitle;
      questObj.reward = mBody.querySelector("#eq-reward").value.trim();
      questObj.notes = mBody.querySelector("#eq-notes").value.trim();
      questObj.pinned = Boolean(mBody.querySelector("#eq-pinned").checked);
      st.save("chronicle:quest-edit");
      playSfx("quill");
      sh.closeDialog();
      render(prof, rootContainer);
      toast("Missão atualizada.");
    };
  }

  function openEditDocModal(prof, chr, docObj, rootContainer) {
    const sh = getShell();
    const st = getStore();
    if (!sh || !st || !docObj) return;

    const mBody = sh.openDialog("Editar Carta / Pista", `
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
            <span>${ico("star", 13, "gold")} Fixar no topo</span>
          </label>
          <button type="button" id="btn-ed-save" class="btn btn-gold btn-sm">${ico("save", 13)} Salvar</button>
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
      playSfx("quill");
      sh.closeDialog();
      render(prof, rootContainer);
      toast("Documento atualizado.");
    };
  }

  /* --------------------------------------------------------------------------
     3. RENDER PRINCIPAL DA SUB-ABA CRÔNICA, TÍTULOS & DIÁRIO (v7.4.0)
     -------------------------------------------------------------------------- */
  function render(prof, container) {
    const st = getStore();
    const sh = getShell();
    const titApi = getTitles();
    const prereq = global.LIVRO_ALMA_PREREQ || null;
    if (!prof || !prof.character || !container || !st) return;

    const chr = ensureChronicle(prof);
    const activeTitles = (titApi && typeof titApi.getActiveTitles === "function") ? titApi.getActiveTitles(prof) : [];
    const awakenings = collectAwakeningHistory(prof);
    const tier = typeof st.getBookTier === "function" ? st.getBookTier(prof) : { name: "Caderno de Viajante" };
    const isGm = Boolean(typeof st.isGmUnlocked === "function" && st.isGmUnlocked());
    const unlockMap = (prereq && typeof prereq.getProgressiveUnlockMap === "function")
      ? prereq.getProgressiveUnlockMap(prof)
      : null;
    const hasTitlesAccess = Boolean(activeTitles.length > 0 || (unlockMap && unlockMap.titulos));

    const allowedTabs = hasTitlesAccess
      ? ["titulos", "missoes", "cartas", "diario", "timeline"]
      : ["missoes", "cartas", "diario", "timeline"];
    if (!allowedTabs.includes(ui.activeTab)) {
      ui.activeTab = hasTitlesAccess ? "titulos" : "missoes";
    }

    const openQuestsCount = chr.quests.filter((q) => q && !(q.done || q.status === "concluida")).length;
    const crestHtml = renderChronicleCrest(prof, activeTitles, 64);
    const honors = computeCrestHonors(prof, chr, activeTitles, tier);

    container.innerHTML = `
      <div class="parchment-box" style="margin-bottom:0.75rem;">
        <div class="la-split-bar" style="margin-bottom:0.55rem;">
          <div class="la-bar-left" style="gap:0.65rem; min-width:0; flex:1;">
            ${crestHtml ? `
              <button type="button" id="cr-crest-slot" class="no-glossary" data-cr-crest-zoom="1" title="Inspecionar Brasão" style="padding:0; border:none; background:transparent; cursor:zoom-in; flex-shrink:0;">
                ${crestHtml}
              </button>` : ""}
            <div style="min-width:0; flex:1;">
              <h2 style="margin:0;">${ico("scroll", 18, "gold")} Crônica</h2>
              <div class="la-meta-line" style="margin-top:0.2rem;">
                ${hasTitlesAccess ? `
                  <span>${ico("crown", 13, "gold")} <strong>${activeTitles.length}</strong> ${activeTitles.length === 1 ? "Título" : "Títulos"}</span>
                  <span class="la-meta-dot">·</span>` : ""}
                <span>${ico("sparkle", 13, "gold")} <strong>${awakenings.length}</strong> ${awakenings.length === 1 ? "Despertar" : "Despertares"}</span>
                <span class="la-meta-dot">·</span>
                <span>${ico("map", 13, "gold")} <strong>${openQuestsCount}</strong> ${openQuestsCount === 1 ? "Missão" : "Missões"}</span>
                <span class="la-meta-dot">·</span>
                <span>${ico("calendar", 13, "gold")} Dia <strong>${getCurrentDay()}</strong></span>
              </div>
              ${honors.length ? `
                <div class="la-crest-honors-row">
                  ${honors.map((h) => `<span class="la-honor-emblem" title="${esc(h.tip)}">${ico(h.icon, 12, "gold")} ${esc(h.label)}</span>`).join("")}
                </div>` : ""}
            </div>
          </div>
          <div class="la-bar-right">
            ${(() => {
              const sApi = global.LIVRO_ALMA_SEALED;
              const unread = sApi && typeof sApi.getUnreadCount === "function" ? sApi.getUnreadCount(prof) : 0;
              return `<button type="button" id="btn-cr-sealed-inbox" class="btn ${unread > 0 ? "btn-wax" : "btn-ink"} btn-sm" title="Abrir Caixa de Cartas Seladas e Tesouros">${ico("scroll", 13)} Cartas Seladas${unread > 0 ? ` <span class="badge badge-gold" style="margin-left:0.2rem;">${unread}</span>` : ""}</button>`;
            })()}
            <button type="button" id="btn-cr-scan-qr" class="btn btn-gold btn-sm">${ico("qr", 13)} Ler QR</button>
            <button type="button" id="btn-cr-copy-summary" class="btn btn-ink btn-sm" title="Copiar resumo pronto para colar no grupo da mesa">${ico("copy", 13)} Resumo</button>
            <button type="button" id="btn-cr-legacy-json" class="btn btn-ink btn-sm" title="Colar código enviado pelo Mestre ou fórmula">Colar Código</button>
            ${isGm ? `<button type="button" id="btn-cr-goto-gm" class="btn btn-wax btn-sm">${ico("crown", 13)} Hub do Mestre</button>` : ""}
          </div>
        </div>

        <div class="segmented la-cron-tabs">
          ${hasTitlesAccess ? `<button type="button" class="seg-btn ${ui.activeTab === "titulos" ? "active" : ""}" data-cr-tab="titulos">Títulos</button>` : ""}
          <button type="button" class="seg-btn ${ui.activeTab === "missoes" ? "active" : ""}" data-cr-tab="missoes">Missões</button>
          <button type="button" class="seg-btn ${ui.activeTab === "cartas" ? "active" : ""}" data-cr-tab="cartas">Cartas</button>
          <button type="button" class="seg-btn ${ui.activeTab === "diario" ? "active" : ""}" data-cr-tab="diario">Diário</button>
          <button type="button" class="seg-btn ${ui.activeTab === "timeline" ? "active" : ""}" data-cr-tab="timeline">Linha do Tempo</button>
        </div>
      </div>

      <div id="cronica-tab-body"></div>
    `;

    const crestBtn = container.querySelector("[data-cr-crest-zoom]");
    if (crestBtn) {
      crestBtn.onclick = () => {
        playSfx("page");
        openChronicleCrestModal(prof, activeTitles);
      };
    }

    const btnSealed = container.querySelector("#btn-cr-sealed-inbox");
    if (btnSealed) {
      btnSealed.onclick = () => {
        const sApi = global.LIVRO_ALMA_SEALED;
        if (sApi && typeof sApi.openInboxModal === "function") sApi.openInboxModal(prof);
      };
    }
    container.querySelector("#btn-cr-scan-qr").onclick = openUnifiedQrScanner;
    container.querySelector("#btn-cr-copy-summary").onclick = () => copySessionSummary(prof, chr, activeTitles);
    container.querySelector("#btn-cr-legacy-json").onclick = () => openLegacyFormulaModal(prof, container);
    const btnGm = container.querySelector("#btn-cr-goto-gm");
    if (btnGm && sh) btnGm.onclick = () => sh.switchView("view-mestre");

    container.querySelectorAll("[data-cr-tab]").forEach((b) => {
      b.onclick = () => { ui.activeTab = b.dataset.crTab; playSfx("click"); render(prof, container); };
    });

    const body = container.querySelector("#cronica-tab-body");
    if (ui.activeTab === "titulos" && hasTitlesAccess) renderTitulosAndAwakeningsTab(prof, body, container, activeTitles, awakenings, titApi);
    else if (ui.activeTab === "missoes") renderMissoesTab(prof, chr, body, container);
    else if (ui.activeTab === "cartas") renderCartasTab(prof, chr, body, container);
    else if (ui.activeTab === "timeline") renderTimelineTab(prof, chr, body, container, activeTitles, hasTitlesAccess);
    else renderDiarioTab(prof, chr, body, container, activeTitles);
  }

  /* --------------------------------------------------------------------------
     4. ABA 1: TÍTULOS CONQUISTADOS (COM MEDALHÕES) & HISTÓRICO DE DESPERTARES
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
        <input type="text" id="cr-search-titles" name="chronicleSearchTitles" placeholder="Filtrar Títulos conquistados ou Histórico de Despertares..." value="${esc(ui.searchTitles)}">
      </div>

      <div style="display:flex; flex-direction:column; gap:0.75rem;">
        <div class="parchment-box">
          <div class="box-header">
            <h3>${ico("crown", 16, "gold")} Títulos Conquistados</h3>
            <span class="badge badge-ink">Harpia → Marut</span>
          </div>
          ${filteredTitles.length ? `
            <div style="display:flex; flex-direction:column; gap:0.45rem;">
              ${filteredTitles.map((tObj) => {
                const tierMeta = (titApi && titApi.TIERS && titApi.TIERS[tObj.tier]) || { name: "Título", badgeClass: "badge-gold" };
                const natMeta = (titApi && titApi.NATURES && titApi.NATURES[tObj.nature]) || { label: "Recompensa", badgeClass: "badge-emerald" };
                const hasTableRoll = Boolean(tObj.mechanical && tObj.mechanical.roller);
                const medalHtml = renderTitleMedal(tObj, tierMeta);
                return `
                  <article class="feature-card" style="border-left-color:${tierMeta.color || "var(--gold)"};">
                    <div style="display:flex; gap:0.55rem; align-items:flex-start;">
                      ${medalHtml ? `<div class="no-glossary" style="flex-shrink:0;">${medalHtml}</div>` : ""}
                      <div style="min-width:0; flex:1;">
                        <div class="spell-card-head">
                          <strong>${ico("medal", 14, "gold")} ${esc(tObj.name)}</strong>
                          <div class="inline-controls">
                            <span class="badge ${tierMeta.badgeClass}">${esc(tierMeta.name)}</span>
                            <span class="badge ${natMeta.badgeClass}">${esc(natMeta.label)}</span>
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
                        ${hasTableRoll ? `<div style="margin-top:0.25rem;"><span class="badge badge-ink">${ico("dice", 12)} Efeito resolvido no dado físico da mesa</span></div>` : ""}
                      </div>
                    </div>
                  </article>`;
              }).join("")}
            </div>` : `
            <p class="muted-note">${q ? "Nenhum Título corresponde à busca." : "Nenhum Título conquistado ainda. À medida que seus feitos marcarem o mundo, o Mestre concederá Títulos que aparecerão automaticamente aqui."}</p>`}
        </div>

        <div class="parchment-box">
          <div class="box-header">
            <h3>${ico("sparkle", 16, "gold")} Histórico de Despertares do Livro</h3>
            <span class="badge badge-ink">${filteredAwakenings.length} registro(s)</span>
          </div>
          <p class="muted-note" style="font-size:0.78rem; margin-bottom:0.5rem;">Cada capítulo, bancada, patamar físico do livro e marco heroico desbloqueado na jornada fica eternizado abaixo.</p>
          ${filteredAwakenings.length ? `
            <div style="display:flex; flex-direction:column; gap:0.38rem;">
              ${filteredAwakenings.map((aw) => `
                <div class="feature-card" style="border-left-color:var(--gold);">
                  <div class="box-header" style="margin-bottom:0.1rem;">
                    <strong>${ico("sparkle", 13, "gold")} ${esc(aw.title)}</strong>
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

    enhanceScope(body);
  }

  /* --------------------------------------------------------------------------
     5. ABA 2: MISSÕES, CONTRATOS & RUMORES
     -------------------------------------------------------------------------- */
  function renderMissoesTab(prof, chr, body, rootContainer) {
    const st = getStore();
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

    body.innerHTML = `
      <div class="la-split-bar" style="margin-bottom:0.65rem;">
        <div class="la-filter-strip" style="flex:1;">
          <input type="text" id="cr-search-quests" name="chronicleSearchQuests" placeholder="Filtrar missões, contratos ou objetivos..." value="${esc(ui.searchQuests)}">
        </div>
        <div class="la-bar-right">
          <div class="segmented">
            <button type="button" class="seg-btn ${ui.questFilter === "all" ? "active" : ""}" data-qf="all">Todas</button>
            <button type="button" class="seg-btn ${ui.questFilter === "active" ? "active" : ""}" data-qf="active">Ativas</button>
            <button type="button" class="seg-btn ${ui.questFilter === "done" ? "active" : ""}" data-qf="done">Concluídas</button>
          </div>
        </div>
      </div>

      <div class="parchment-box">
        <div class="box-header">
          <h3>${ico("map", 16, "gold")} Missões, Contratos &amp; Rumores</h3>
        </div>
        <div class="la-cron-input-row no-glossary" style="margin-bottom:0.55rem;">
          <input type="text" id="cr-quest-inp" name="chronicleNewQuest" placeholder="Nova missão, contrato ou objetivo...">
          <button type="button" id="btn-cr-add-quest" class="btn btn-emerald btn-sm">+ Missão</button>
        </div>
        ${visibleQuests.length ? visibleQuests.map((item) => {
          const qTitle = item.title || item.text || "Missão";
          const qNotes = item.notes || "";
          const qDone = Boolean(item.done || item.status === "concluida");
          return `
            <div class="vault-item" style="align-items:flex-start; ${item.pinned ? "border-color:var(--gold); background:rgba(184,138,53,0.09);" : ""}">
              <label for="cr-q-${esc(item.id)}" style="flex:1; min-width:0; cursor:pointer; ${qDone ? "text-decoration:line-through; opacity:0.65;" : ""}">
                <input type="checkbox" id="cr-q-${esc(item.id)}" name="chronicleQuest_${esc(item.id)}" data-toggle-quest="${esc(item.id)}" ${qDone ? "checked" : ""}>
                ${item.pinned ? ico("star", 13, "gold") + " " : ""}<strong>${esc(qTitle)}</strong>
                ${item.reward ? ` <span class="badge badge-gold" style="font-size:0.68rem;">${ico("coins", 11)} ${esc(item.reward)}</span>` : ""}
                ${qNotes ? `<div class="muted-note" style="font-size:0.76rem; margin-left:1.3rem;">${esc(qNotes)}</div>` : ""}
              </label>
              <div class="inline-controls">
                <button type="button" class="btn btn-ink btn-sm" data-pin-quest="${esc(item.id)}" title="${item.pinned ? "Desafixar" : "Fixar no topo"}">${ico(item.pinned ? "star" : "starOutline", 13, "gold")}</button>
                <button type="button" class="btn btn-ink btn-sm" data-edit-quest="${esc(item.id)}" title="Editar missão">${ico("quill", 13)}</button>
                <button type="button" class="btn btn-ink btn-sm" data-del-quest="${esc(item.id)}" title="Remover">${ico("close", 13)}</button>
              </div>
            </div>`;
        }).join("") : `<div class="muted-note">${q || ui.questFilter !== "all" ? "Nenhuma missão corresponde aos filtros atuais." : "Nenhuma missão ou contrato anotado ainda."}</div>`}
      </div>
    `;

    const sInp = body.querySelector("#cr-search-quests");
    if (sInp) {
      sInp.oninput = (e) => {
        const pos = e.target.selectionStart;
        ui.searchQuests = e.target.value;
        renderMissoesTab(prof, chr, body, rootContainer);
        const re = body.querySelector("#cr-search-quests");
        if (re) { re.focus(); try { re.setSelectionRange(pos, pos); } catch (_) {} }
      };
    }

    body.querySelectorAll("[data-qf]").forEach((btn) => {
      btn.onclick = () => {
        ui.questFilter = btn.dataset.qf;
        playSfx("click");
        renderMissoesTab(prof, chr, body, rootContainer);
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
        renderMissoesTab(prof, chr, body, rootContainer);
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

    enhanceScope(body);
  }

  /* --------------------------------------------------------------------------
     5B. ABA 3: CARTAS, PERGAMINHOS & PISTAS COM SELOS DE CERA
     -------------------------------------------------------------------------- */
  function renderCartasTab(prof, chr, body, rootContainer) {
    const st = getStore();
    const sh = getShell();
    const q = norm(ui.searchQuests);

    const visibleDocs = chr.documents
      .filter((doc) => {
        if (!doc) return false;
        if (q && !norm(`${doc.title || ""} ${doc.author || ""} ${doc.body || ""} ${doc.reward || ""}`).includes(q)) return false;
        return true;
      })
      .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

    body.innerHTML = `
      <div class="parchment-box">
        <div class="box-header">
          <h3>${ico("scroll", 16, "gold")} Cartas, Pergaminhos &amp; Pistas</h3>
          <button type="button" id="btn-cr-new-doc" class="btn btn-gold btn-sm">+ Carta Manual</button>
        </div>
        <div class="la-filter-strip" style="margin-bottom:0.55rem;">
          <input type="text" id="cr-search-docs" name="chronicleSearchDocs" placeholder="Filtrar cartas, remetentes, pistas ou recompensas..." value="${esc(ui.searchQuests)}">
        </div>
        <p class="muted-note" style="font-size:0.76rem; margin-bottom:0.5rem;">Documentos enviados pelo Mestre via QR recebem selo de cera e ficam arquivados automaticamente aqui.</p>

        ${visibleDocs.length ? `
          <div style="display:flex; flex-direction:column; gap:0.42rem;">
            ${visibleDocs.map((doc) => {
              const sealHtml = renderDocumentSeal(doc, 42);
              return `
                <article class="feature-card" style="border-left-color:${doc.pinned ? "var(--gold)" : (doc.kind === "contrato" ? "var(--wax)" : "var(--steel)")};">
                  <div style="display:flex; gap:0.5rem; align-items:flex-start;">
                    ${sealHtml ? `
                      <button type="button" class="no-glossary" data-cr-doc-seal="${esc(doc.id)}" title="Inspecionar selo de cera e carta ampliada" style="padding:0; border:none; background:transparent; cursor:zoom-in; flex-shrink:0;">
                        ${sealHtml}
                      </button>` : ""}
                    <div style="min-width:0; flex:1;">
                      <div class="box-header" style="margin-bottom:0.12rem;">
                        <strong>${doc.pinned ? ico("star", 13, "gold") + " " : ""}${ico(doc.kind === "contrato" ? "pin" : "scroll", 13, "gold")} ${esc(doc.title || "Pergaminho")}</strong>
                        <div class="inline-controls">
                          <span class="badge badge-ink">Dia ${doc.day || 1}</span>
                          <button type="button" class="btn btn-ink btn-sm" data-pin-doc="${esc(doc.id)}" title="${doc.pinned ? "Desafixar" : "Fixar no topo"}">${ico(doc.pinned ? "star" : "starOutline", 13, "gold")}</button>
                          <button type="button" class="btn btn-ink btn-sm" data-edit-doc="${esc(doc.id)}" title="Editar">${ico("quill", 13)}</button>
                          <button type="button" class="btn btn-ink btn-sm" data-del-doc="${esc(doc.id)}" title="Apagar documento">${ico("close", 13)}</button>
                        </div>
                      </div>
                      ${doc.author ? `<div class="muted-note" style="font-size:0.74rem;">Remetente: <strong>${esc(doc.author)}</strong>${doc.receivedAt ? ` • ${esc(doc.receivedAt)}` : ""}</div>` : ""}
                      <p style="font-size:0.81rem; margin:0.25rem 0; white-space:pre-line;">${esc(doc.body || "")}</p>
                      ${doc.reward ? `<div class="badge badge-gold">${ico("coins", 11)} Recompensa: ${esc(doc.reward)}</div>` : ""}
                    </div>
                  </div>
                </article>`;
            }).join("")}
          </div>` : `<div class="muted-note" style="text-align:center; padding:0.75rem;">${q ? "Nenhuma carta ou pista encontrada para esta busca." : "Nenhuma carta ou pista arquivada ainda."}</div>`}
      </div>
    `;

    const sDocs = body.querySelector("#cr-search-docs");
    if (sDocs) {
      sDocs.oninput = (e) => {
        const pos = e.target.selectionStart;
        ui.searchQuests = e.target.value;
        renderCartasTab(prof, chr, body, rootContainer);
        const re = body.querySelector("#cr-search-docs");
        if (re) { re.focus(); try { re.setSelectionRange(pos, pos); } catch (_) {} }
      };
    }

    body.querySelectorAll("[data-cr-doc-seal]").forEach((b) => {
      b.onclick = () => {
        const target = chr.documents.find((x) => x && x.id === b.dataset.crDocSeal);
        if (target) {
          playSfx("page");
          openDocumentSealModal(target);
        }
      };
    });

    body.querySelectorAll("[data-pin-doc]").forEach((b) => {
      b.onclick = () => {
        const target = chr.documents.find((x) => x && x.id === b.dataset.pinDoc);
        if (target) target.pinned = !target.pinned;
        st.save("chronicle:doc-pin");
        playSfx("click");
        renderCartasTab(prof, chr, body, rootContainer);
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
      const mBody = sh.openDialog("Arquivar Carta ou Pista", `
        <div class="no-glossary">
          <div class="field-pair">
            <label for="nd-title">Título *<input type="text" id="nd-title" name="newDocTitle" placeholder="Ex.: Bilhete da Taverna"></label>
            <label for="nd-author">Autor / Fonte<input type="text" id="nd-author" name="newDocAuthor" placeholder="Ex.: Mensageiro encapuzado"></label>
          </div>
          <label for="nd-body" class="mini-label" style="display:block; margin-top:0.45rem;">Texto da Carta / Pista
            <textarea id="nd-body" name="newDocBody" rows="4" class="la-manuscript-textarea" style="width:100%; margin-top:0.2rem;" placeholder="Transcreva a pista, mapa ou bilhete..."></textarea>
          </label>
          <div style="text-align:right; margin-top:0.65rem;">
            <button type="button" id="btn-nd-save" class="btn btn-gold">${ico("save", 13)} Arquivar</button>
          </div>
        </div>
      `, "modal-sm");
      if (!mBody) return;
      mBody.querySelector("#btn-nd-save").onclick = () => {
        const title = mBody.querySelector("#nd-title").value.trim();
        const text = mBody.querySelector("#nd-body").value.trim();
        if (!title && !text) { toast("Escreva um título ou conteúdo."); return; }
        chr.documents.unshift({
          id: genLocalId("doc"),
          kind: "carta",
          title: title || "Pista Manuscrita",
          author: mBody.querySelector("#nd-author").value.trim() || "Anotação Pessoal",
          body: text,
          pinned: false,
          receivedAt: typeof st.nowShortBr === "function" ? st.nowShortBr() : "",
          day: getCurrentDay()
        });
        st.save("chronicle:doc-add");
        playSfx("seal");
        sh.closeDialog();
        render(prof, rootContainer);
      };
    };

    enhanceScope(body);
  }

  /* --------------------------------------------------------------------------
     6. ABA 4: DIÁRIO — IDENTIDADE, JURAMENTOS, CICATRIZES & FASES DO RETRATO
     -------------------------------------------------------------------------- */
  function classifyTimelineEvent(ev) {
    const k = String((ev && ev.kind) || "diary").toLowerCase();
    if (k === "title") return "titulos";
    if (k === "scar" || k === "vow") return "votos";
    if (["bloom", "ascension", "level_up", "levelup", "unlock", "tier", "relic"].includes(k)) return "marcos";
    return "diario";
  }

  function renderDiarioTab(prof, chr, body, rootContainer, activeTitles) {
    const st = getStore();
    const mottoVal = (prof.appearance && prof.appearance.motto) ? String(prof.appearance.motto).trim() : "";

    const vowStatusLabel = { active: "Ativo", fulfilled: "Cumprido", broken: "Quebrado" };
    const vowStatusBadge = { active: "badge-gold", fulfilled: "badge-emerald", broken: "badge-wax" };
    const totalLvl = (prof && prof.character && Array.isArray(prof.character.classes))
      ? Math.max(1, prof.character.classes.reduce((acc, c) => acc + (Number(c && c.level) || 0), 0))
      : 1;

    body.innerHTML = `
      <div style="display:flex; flex-direction:column; gap:0.75rem;">
        <div class="parchment-box no-glossary">
          <div class="box-header">
            <h3>${ico("quill", 16, "gold")} Lema, Biografia &amp; Notas</h3>
            <button type="button" id="btn-cr-diario-copy" class="btn btn-gold btn-sm">${ico("copy", 13)} Resumo</button>
          </div>
          ${mottoVal ? `<blockquote class="la-pull-quote">“${esc(mottoVal)}”</blockquote>` : ""}
          <label for="cr-motto" class="mini-label" style="display:block;">Lema / Frase Marcante (gravado na fita do Brasão)
            <input type="text" id="cr-motto" name="chronicleMotto" value="${esc(mottoVal)}" placeholder="Ex.: Nenhuma melodia sobrevive ao silêncio eterno." style="width:100%; margin-top:0.2rem;">
          </label>
          <label for="cr-bio" class="mini-label" style="display:block; margin-top:0.5rem;">História &amp; Personalidade
            <textarea id="cr-bio" name="chronicleBio" rows="4" class="la-manuscript-textarea" style="width:100%; margin-top:0.2rem;" placeholder="Passado, motivações, vínculos e defeitos...">${esc(chr.bio || "")}</textarea>
          </label>
          <label for="cr-allies" class="mini-label" style="display:block; margin-top:0.5rem;">Contatos, Facções &amp; Inimigos
            <textarea id="cr-allies" name="chronicleAllies" rows="3" class="la-manuscript-textarea" style="width:100%; margin-top:0.2rem;" placeholder="NPCs importantes, guildas, dívidas...">${esc(chr.allies || "")}</textarea>
          </label>
          <label for="cr-notes" class="mini-label" style="display:block; margin-top:0.5rem;">Anotações Livres de Sessão
            <textarea id="cr-notes" name="chronicleNotes" rows="4" class="la-manuscript-textarea" style="width:100%; margin-top:0.2rem;" placeholder="Pistas, enigmas, códigos...">${esc(chr.notes || "")}</textarea>
          </label>
        </div>

        <div class="parchment-box no-glossary">
          <div class="box-header">
            <h3>${ico("bookmark", 16, "gold")} Juramentos &amp; Promessas</h3>
          </div>
          <div class="la-cron-input-row" style="margin-bottom:0.5rem;">
            <input type="text" id="cr-vow-inp" placeholder="Ex.: Proteger o santuário de Valen até o amanhecer...">
            <button type="button" id="btn-cr-add-vow" class="btn btn-gold btn-sm">+ Jurar</button>
          </div>
          <div style="display:flex; flex-direction:column; gap:0.38rem;">
            ${chr.vows.length ? chr.vows.map((vw) => {
              const stKey = vw.status || "active";
              return `
                <div class="la-vow-card ${stKey === "fulfilled" ? "is-fulfilled" : (stKey === "broken" ? "is-broken" : "")}">
                  <div style="min-width:0; flex:1;">
                    <strong>${esc(vw.title || "Juramento")}</strong>
                    <div class="muted-note" style="font-size:0.74rem;">Dia ${vw.day || 1} · <span class="badge ${vowStatusBadge[stKey] || "badge-gold"}" style="font-size:0.68rem;">${vowStatusLabel[stKey] || "Ativo"}</span></div>
                  </div>
                  <div class="inline-controls">
                    <button type="button" class="btn btn-ink btn-sm" data-cycle-vow="${esc(vw.id)}" title="Alternar estado (Ativo / Cumprido / Quebrado)">${ico("check", 13)}</button>
                    <button type="button" class="btn btn-ink btn-sm" data-del-vow="${esc(vw.id)}" title="Remover">${ico("close", 13)}</button>
                  </div>
                </div>`;
            }).join("") : `<div class="muted-note" style="font-size:0.8rem;">Registre juramentos solenes — cumprir promessas concede o Selo de Juramento no Brasão.</div>`}
          </div>
        </div>

        <div class="parchment-box no-glossary">
          <div class="box-header">
            <h3>${ico("bandage", 16, "wax")} Cicatrizes &amp; Marcas de Batalha</h3>
          </div>
          <div class="la-cron-input-row" style="margin-bottom:0.5rem;">
            <input type="text" id="cr-scar-title" placeholder="Marca ou cicatriz (ex.: Corte no supercílio)">
            <input type="text" id="cr-scar-where" placeholder="Origem / Batalha...">
            <button type="button" id="btn-cr-add-scar" class="btn btn-wax btn-sm">+ Marcar</button>
          </div>
          <div style="display:flex; flex-direction:column; gap:0.38rem;">
            ${chr.scars.length ? chr.scars.map((sc) => `
              <div class="la-scar-card">
                <div style="min-width:0; flex:1;">
                  <strong>${esc(sc.title || "Cicatriz")}</strong>
                  <div class="muted-note" style="font-size:0.74rem;">Dia ${sc.day || 1}${sc.where ? ` · ${esc(sc.where)}` : ""}</div>
                </div>
                <button type="button" class="btn btn-ink btn-sm" data-del-scar="${esc(sc.id)}" title="Remover">${ico("close", 13)}</button>
              </div>`).join("") : `<div class="muted-note" style="font-size:0.8rem;">Registre cicatrizes memoráveis para eternizar os combates que moldaram o herói.</div>`}
          </div>
        </div>

        <div class="parchment-box no-glossary">
          <div class="box-header">
            <h3>${ico("camera", 16, "gold")} Galeria de Fases do Retrato</h3>
          </div>
          <div class="la-cron-input-row" style="margin-bottom:0.45rem;">
            <input type="text" id="cr-phase-label" placeholder="Marco visual (ex.: Início, Nv. ${totalLvl}, Após o Cerco)...">
            <button type="button" id="btn-cr-add-phase" class="btn btn-gold btn-sm">+ Registrar Fase</button>
          </div>
          ${chr.portraitPhases.length ? `
            <div class="la-phase-gallery">
              ${chr.portraitPhases.map((ph) => `
                <div class="la-phase-card">
                  <div class="la-phase-thumb">
                    ${ph.dataUrl
                      ? `<img src="${esc(ph.dataUrl)}" alt="${esc(ph.label || "Fase")}" style="width:100%; height:100%; object-fit:cover;">`
                      : ico("shield", 28, "gold")}
                  </div>
                  <strong style="font-size:0.78rem; line-height:1.2;">${esc(ph.label || `Nível ${ph.level || 1}`)}</strong>
                  <span class="muted-note" style="font-size:0.7rem;">Nv. ${ph.level || 1} · Dia ${ph.day || 1}</span>
                  <button type="button" class="btn btn-ink btn-sm" data-del-phase="${esc(ph.id)}" style="padding:0.1rem 0.42rem; font-size:0.68rem;">Remover</button>
                </div>`).join("")}
            </div>` : `<div class="muted-note" style="font-size:0.8rem;">Salve retratos de diferentes momentos e níveis da campanha para acompanhar a evolução do personagem.</div>`}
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
        playSfx("quill");
        render(prof, rootContainer);
      };
    }

    const bindField = (id, key) => {
      const el = body.querySelector(id);
      if (el) el.onchange = () => { chr[key] = el.value; st.save(`chronicle:${key}`); playSfx("quill"); };
    };
    bindField("#cr-bio", "bio");
    bindField("#cr-allies", "allies");
    bindField("#cr-notes", "notes");

    /* Juramentos */
    const addVowFn = () => {
      const inp = body.querySelector("#cr-vow-inp");
      const title = inp ? inp.value.trim() : "";
      if (!title) return;
      const day = getCurrentDay();
      chr.vows.unshift({ id: genLocalId("vow"), title, status: "active", day });
      chr.timeline.unshift({
        id: genLocalId("ev"),
        day,
        dateBr: typeof st.nowShortBr === "function" ? st.nowShortBr() : "",
        kind: "vow",
        title: "Juramento Solene",
        text: title
      });
      st.save("chronicle:vow-add");
      playSfx("seal");
      render(prof, rootContainer);
    };
    body.querySelector("#btn-cr-add-vow").onclick = addVowFn;
    const vowInp = body.querySelector("#cr-vow-inp");
    if (vowInp) vowInp.onkeydown = (e) => { if (e.key === "Enter") addVowFn(); };

    body.querySelectorAll("[data-cycle-vow]").forEach((b) => {
      b.onclick = () => {
        const vw = chr.vows.find((x) => x && x.id === b.dataset.cycleVow);
        if (!vw) return;
        const order = ["active", "fulfilled", "broken"];
        vw.status = order[(order.indexOf(vw.status || "active") + 1) % order.length];
        st.save("chronicle:vow-status");
        playSfx(vw.status === "fulfilled" ? "seal" : "click");
        render(prof, rootContainer);
      };
    });
    body.querySelectorAll("[data-del-vow]").forEach((b) => {
      b.onclick = () => {
        chr.vows = chr.vows.filter((x) => x && x.id !== b.dataset.delVow);
        st.save("chronicle:vow-del");
        render(prof, rootContainer);
      };
    });

    /* Cicatrizes */
    const addScarFn = () => {
      const tInp = body.querySelector("#cr-scar-title");
      const wInp = body.querySelector("#cr-scar-where");
      const title = tInp ? tInp.value.trim() : "";
      const where = wInp ? wInp.value.trim() : "";
      if (!title) return;
      const day = getCurrentDay();
      chr.scars.unshift({ id: genLocalId("scar"), title, where, day });
      chr.timeline.unshift({
        id: genLocalId("ev"),
        day,
        dateBr: typeof st.nowShortBr === "function" ? st.nowShortBr() : "",
        kind: "scar",
        title: `Marca de Batalha: ${title}`,
        text: where || "Sobreviveu ao combate e carregou a marca em sua história."
      });
      st.save("chronicle:scar-add");
      playSfx("quill");
      render(prof, rootContainer);
    };
    body.querySelector("#btn-cr-add-scar").onclick = addScarFn;
    const scarWhere = body.querySelector("#cr-scar-where");
    if (scarWhere) scarWhere.onkeydown = (e) => { if (e.key === "Enter") addScarFn(); };

    body.querySelectorAll("[data-del-scar]").forEach((b) => {
      b.onclick = () => {
        chr.scars = chr.scars.filter((x) => x && x.id !== b.dataset.delScar);
        st.save("chronicle:scar-del");
        render(prof, rootContainer);
      };
    });

    /* Galeria de Fases do Retrato */
    const addPhaseBtn = body.querySelector("#btn-cr-add-phase");
    if (addPhaseBtn) {
      addPhaseBtn.onclick = () => {
        const lblInp = body.querySelector("#cr-phase-label");
        const label = (lblInp && lblInp.value.trim()) || `Fase — Nível ${totalLvl}`;
        const photoData = (prof.appearance && (prof.appearance.photoDataUrl || prof.appearance.portraitDataUrl))
          || (prof.character && prof.character.portraitPhoto)
          || "";
        chr.portraitPhases.unshift({
          id: genLocalId("phase"),
          label,
          level: totalLvl,
          day: getCurrentDay(),
          dataUrl: typeof photoData === "string" ? photoData : ""
        });
        if (chr.portraitPhases.length > 8) chr.portraitPhases = chr.portraitPhases.slice(0, 8);
        st.save("chronicle:phase-add");
        playSfx("seal");
        toast(`Fase <strong>${esc(label)}</strong> registrada na galeria.`);
        render(prof, rootContainer);
      };
    }
    body.querySelectorAll("[data-del-phase]").forEach((b) => {
      b.onclick = () => {
        chr.portraitPhases = chr.portraitPhases.filter((x) => x && x.id !== b.dataset.delPhase);
        st.save("chronicle:phase-del");
        render(prof, rootContainer);
      };
    });

    enhanceScope(body);
  }

  /* --------------------------------------------------------------------------
     6B. ABA 5: LINHA DO TEMPO ILUMINADA
     -------------------------------------------------------------------------- */
  function renderTimelineTab(prof, chr, body, rootContainer, activeTitles, hasTitlesAccess) {
    const st = getStore();
    const q = norm(ui.searchTimeline);
    const showTitlesFilter = Boolean(hasTitlesAccess || (Array.isArray(activeTitles) && activeTitles.length > 0));
    if (!showTitlesFilter && ui.timelineCat === "titulos") {
      ui.timelineCat = "all";
    }

    const visibleTimeline = chr.timeline.filter((ev) => {
      if (!ev) return false;
      if (ui.timelineCat !== "all" && classifyTimelineEvent(ev) !== ui.timelineCat) return false;
      if (q && !norm(`${ev.title || ""} ${ev.text || ""} dia ${ev.day || 1}`).includes(q)) return false;
      return true;
    });

    body.innerHTML = `
      <div class="parchment-box">
        <div class="box-header">
          <h3>${ico("book", 16, "gold")} Linha do Tempo Iluminada</h3>
        </div>
        <div class="la-cron-input-row no-glossary" style="margin-bottom:0.55rem;">
          <input type="text" id="cr-ev-title" name="chronicleEventTitle" placeholder="Título do registro (ex.: Sessão 12)...">
          <input type="text" id="cr-ev-text" name="chronicleEventText" placeholder="Resumo do ocorrido...">
          <button type="button" id="btn-cr-add-ev" class="btn btn-gold btn-sm">+ Anotar</button>
        </div>

        <div class="la-split-bar no-glossary" style="margin-bottom:0.55rem;">
          <div class="la-filter-strip" style="flex:1;">
            <input type="text" id="cr-search-timeline" name="chronicleSearchTimeline" placeholder="Filtrar linha do tempo por sessão, NPC ou dia..." value="${esc(ui.searchTimeline)}">
          </div>
          <div class="la-bar-right">
            <div class="segmented">
              <button type="button" class="seg-btn ${ui.timelineCat === "all" ? "active" : ""}" data-tl-cat="all">Todos</button>
              <button type="button" class="seg-btn ${ui.timelineCat === "marcos" ? "active" : ""}" data-tl-cat="marcos">Marcos</button>
              ${showTitlesFilter ? `<button type="button" class="seg-btn ${ui.timelineCat === "titulos" ? "active" : ""}" data-tl-cat="titulos">Títulos</button>` : ""}
              <button type="button" class="seg-btn ${ui.timelineCat === "votos" ? "active" : ""}" data-tl-cat="votos">Juramentos &amp; Cicatrizes</button>
              <button type="button" class="seg-btn ${ui.timelineCat === "diario" ? "active" : ""}" data-tl-cat="diario">Diário</button>
            </div>
          </div>
        </div>

        <div>
          ${visibleTimeline.length ? `
            <div class="la-timeline-rail">
              ${visibleTimeline.map((ev) => {
                const catCls = ev.kind === "scar" ? "cat-scar" : (ev.kind === "vow" ? "cat-vow" : "");
                return `
                  <article class="la-timeline-node ${catCls}">
                    <div class="box-header" style="margin-bottom:0.12rem;">
                      <strong>Dia ${ev.day || 1} — ${esc(ev.title || "Registro")}</strong>
                      <div class="inline-controls">
                        ${ev.dateBr ? `<small class="muted-note">${esc(ev.dateBr)}</small>` : ""}
                        <button type="button" class="btn btn-ink btn-sm" data-del-ev="${esc(ev.id)}" title="Remover registro">${ico("close", 12)}</button>
                      </div>
                    </div>
                    <p style="font-size:0.82rem; margin:0;">${esc(ev.text || "")}</p>
                  </article>`;
              }).join("")}
            </div>` : `<p class="muted-note">${q || ui.timelineCat !== "all" ? "Nenhum registro encontrado para este filtro." : "Os marcos de ascensão, juramentos, cicatrizes, títulos conquistados e suas notas de sessão aparecerão aqui."}</p>`}
        </div>
      </div>
    `;

    body.querySelectorAll("[data-tl-cat]").forEach((btn) => {
      btn.onclick = () => {
        ui.timelineCat = btn.dataset.tlCat;
        playSfx("click");
        renderTimelineTab(prof, chr, body, rootContainer, activeTitles, hasTitlesAccess);
      };
    });

    const sTime = body.querySelector("#cr-search-timeline");
    if (sTime) {
      sTime.oninput = (e) => {
        const pos = e.target.selectionStart;
        ui.searchTimeline = e.target.value;
        renderTimelineTab(prof, chr, body, rootContainer, activeTitles, hasTitlesAccess);
        const re = body.querySelector("#cr-search-timeline");
        if (re) { re.focus(); try { re.setSelectionRange(pos, pos); } catch (_) {} }
      };
    }

    const addEventFn = () => {
      const title = body.querySelector("#cr-ev-title").value.trim();
      const text = body.querySelector("#cr-ev-text").value.trim();
      if (!title && !text) return;
      chr.timeline.unshift({
        id: genLocalId("ev"),
        day: getCurrentDay(),
        dateBr: typeof st.nowShortBr === "function" ? st.nowShortBr() : "",
        kind: "diary",
        title: title || "Anotação de Diário",
        text: text || title
      });
      st.save("chronicle:ev-add");
      playSfx("quill");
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

    enhanceScope(body);
  }

  global.LIVRO_ALMA_CRONICA = {
    VERSION: "7.4.0",
    render,
    copySessionSummary,
    openChronicleCrestModal,
    openDocumentSealModal
  };
})(window);
