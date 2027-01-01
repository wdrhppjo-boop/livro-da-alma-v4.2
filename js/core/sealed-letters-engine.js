/* ============================================================================
   LIVRO DA ALMA v8.12 — CARTAS SELADAS & ENTREGA DE TESOUROS
   Arquivo: js/core/sealed-letters-engine.js
   Exportação Global: window.LIVRO_ALMA_SEALED (+ module.exports p/ node:test)
   Recursos:
     - Mestre redige cartas seladas com lacre de cera personalizado (cor + brasão),
       texto manuscrito/pista e tesouros anexos (moedas, itens, título)
     - Entrega direta ao personagem ativo ou via QR/Código (pacote `SEAL`)
     - Jogador rompe o selo de cera com animação e efeito sonoro, desenrola o
       pergaminho e resgata os tesouros diretamente para Mochila, Títulos e Crônica
   ============================================================================ */

(function (global) {
  "use strict";

  const SEAL_COLORS = {
    crimson:  { id: "crimson",  label: "Carmesim Real",     bg: "#8b1e1e", ring: "#5a1111" },
    gold:     { id: "gold",     label: "Dourado Imperial",  bg: "#9d7424", ring: "#654911" },
    emerald:  { id: "emerald",  label: "Esmeralda Arcana",  bg: "#1f5a44", ring: "#12382a" },
    obsidian: { id: "obsidian", label: "Obsidiana Sombria", bg: "#2b252a", ring: "#141013" },
    sapphire: { id: "sapphire", label: "Safira Real",       bg: "#1f3e66", ring: "#11243d" }
  };

  const SEAL_MOTIFS = {
    crown: {
      id: "crown",
      label: "Coroa",
      glyph: "♛",
      svg: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 18h18v2H3v-2zm1-2L2.5 7.5 8 11l4-6 4 6 5.5-3.5L20 16H4z"/></svg>`
    },
    sword: {
      id: "sword",
      label: "Espada",
      glyph: "⚔",
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 17.5 3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/><path d="M19 21l2-2"/><path d="M9.5 17.5 21 6V3h-3L6.5 14.5"/><path d="M11 19l-6-6"/><path d="M8 16l-4 4"/><path d="M5 21l-2-2"/></svg>`
    },
    quill: {
      id: "quill",
      label: "Pena",
      glyph: "✒",
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/><line x1="17.5" y1="15" x2="9" y2="15"/></svg>`
    },
    star: {
      id: "star",
      label: "Estrela",
      glyph: "✦",
      svg: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6L12 2z"/></svg>`
    },
    skull: {
      id: "skull",
      label: "Caveira",
      glyph: "☠",
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a8 8 0 0 0-8 8c0 2.7 1.3 5 3.4 6.4L8 21h8l.6-3.6C18.7 16 20 13.7 20 11a8 8 0 0 0-8-8z"/><circle cx="9" cy="11.5" r="1.4" fill="currentColor"/><circle cx="15" cy="11.5" r="1.4" fill="currentColor"/><path d="M10 17v4M14 17v4"/></svg>`
    }
  };

  function getStore()   { return global.LIVRO_ALMA_STORE || null; }
  function getShell()   { return global.LIVRO_ALMA_SHELL || null; }
  function getEconomy() { return global.LIVRO_ALMA_ECONOMY || null; }
  function getQr()      { return global.LIVRO_ALMA_QR || null; }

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

  /* --------------------------------------------------------------------------
     1. LÓGICA PURA (TESTÁVEL EM node:test): CRIAÇÃO, ENTREGA & RESGATE
     -------------------------------------------------------------------------- */
  function createSealedLetterPayload(cfg) {
    const o = cfg || {};
    const rawCoins = o.coins && typeof o.coins === "object" ? o.coins : {};
    const coins = {};
    ["pl", "po", "pe", "pp", "pc"].forEach((k) => {
      const v = Math.max(0, Math.floor(Number(rawCoins[k]) || 0));
      if (v > 0) coins[k] = v;
    });

    const items = (Array.isArray(o.items) ? o.items : [])
      .filter((it) => it && String(it.name || "").trim())
      .map((it) => ({
        name: String(it.name).trim(),
        qty: Math.max(1, parseInt(it.qty, 10) || 1),
        weightKg: Math.max(0, Number(it.weightKg) || 0),
        valuePo: Math.max(0, Number(it.valuePo) || 0),
        category: String(it.category || "quest"),
        desc: String(it.desc || "").trim()
      }));

    const titleGrant = o.titleGrant && String(o.titleGrant.name || "").trim()
      ? {
          id: String(o.titleGrant.id || `tit_seal_${Date.now().toString(36)}`),
          name: String(o.titleGrant.name).trim(),
          tier: String(o.titleGrant.tier || "harpia"),
          nature: "recompensa",
          reason: String(o.titleGrant.reason || `Concedido em Carta Selada por ${o.sender || "Mestre"}`)
        }
      : null;

    return {
      id: String(o.id || `seal_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`),
      title: String(o.title || "Missiva Selada").trim(),
      sender: String(o.sender || "Remetente Misterioso").trim(),
      recipient: String(o.recipient || "").trim(),
      body: String(o.body || "").trim(),
      sealColor: SEAL_COLORS[o.sealColor] ? o.sealColor : "crimson",
      sealMotif: SEAL_MOTIFS[o.sealMotif] ? o.sealMotif : "crown",
      coins: Object.keys(coins).length ? coins : null,
      items,
      titleGrant,
      createdDay: Math.max(1, parseInt(o.createdDay, 10) || 1),
      opened: Boolean(o.opened),
      openedAt: o.openedAt || null,
      claimed: Boolean(o.claimed),
      claimedAt: o.claimedAt || null
    };
  }

  function hasAttachedTreasures(letter) {
    if (!letter) return false;
    const hasCoins = Boolean(letter.coins && Object.values(letter.coins).some((v) => Number(v) > 0));
    const hasItems = Array.isArray(letter.items) && letter.items.length > 0;
    const hasTitle = Boolean(letter.titleGrant && letter.titleGrant.name);
    return hasCoins || hasItems || hasTitle;
  }

  function deliverLetterToProfile(letterInput, prof, store) {
    if (!prof) return { ok: false, reason: "Nenhum personagem ativo." };
    const letter = createSealedLetterPayload(letterInput);
    if (!Array.isArray(prof.sealedLetters)) prof.sealedLetters = [];
    const existing = prof.sealedLetters.find((l) => l && l.id === letter.id);
    if (existing) return { ok: true, letter: existing, duplicate: true };

    prof.sealedLetters.unshift(letter);
    if (store && typeof store.save === "function") store.save("sealed:delivered");
    if (store && typeof store.emit === "function") store.emit("sealed:delivered", { profileId: prof.id, letter });
    return { ok: true, letter, duplicate: false };
  }

  function claimLetterTreasures(letter, prof, store, economy) {
    if (!letter || !prof) return { ok: false, summary: [], reason: "Carta ou personagem inválido." };
    if (letter.claimed) {
      return { ok: false, alreadyClaimed: true, summary: [], reason: "Os tesouros desta carta já foram coletados." };
    }

    const summary = [];

    // 1. Moedas
    if (letter.coins && typeof letter.coins === "object") {
      if (economy && typeof economy.addCurrencies === "function") {
        economy.addCurrencies(letter.coins, prof, "sealed:letter");
        ["pl", "po", "pe", "pp", "pc"].forEach((k) => {
          const v = Math.floor(Number(letter.coins[k]) || 0);
          if (v > 0) summary.push(`+${v} ${k.toUpperCase()}`);
        });
      } else if (prof.inventory && prof.inventory.currencies) {
        ["pl", "po", "pe", "pp", "pc"].forEach((k) => {
          const v = Math.max(0, Math.floor(Number(letter.coins[k]) || 0));
          if (v > 0) {
            prof.inventory.currencies[k] = (Number(prof.inventory.currencies[k]) || 0) + v;
            summary.push(`+${v} ${k.toUpperCase()}`);
          }
        });
      }
    }

    // 2. Itens na Mochila
    if (Array.isArray(letter.items) && letter.items.length) {
      letter.items.forEach((it) => {
        if (!it || !it.name) return;
        const spec = {
          name: it.name,
          qty: Math.max(1, parseInt(it.qty, 10) || 1),
          weightKg: Math.max(0, Number(it.weightKg) || 0),
          valuePo: Math.max(0, Number(it.valuePo) || 0),
          category: it.category || "quest",
          containerId: "cont_mochila",
          desc: it.desc || `Entregue em Carta Selada por ${letter.sender}`
        };
        if (store && typeof store.addItemToInventory === "function") {
          store.addItemToInventory(spec, prof);
        } else if (prof.inventory && Array.isArray(prof.inventory.items)) {
          prof.inventory.items.unshift(Object.assign({ id: `it_seal_${Date.now().toString(36)}` }, spec));
        }
        summary.push(`${spec.qty}× ${spec.name}`);
      });
    }

    // 3. Título
    if (letter.titleGrant && letter.titleGrant.name) {
      if (store && typeof store.grantTitle === "function") {
        store.grantTitle(letter.titleGrant.id, letter.titleGrant, prof);
      } else if (Array.isArray(prof.titles)) {
        prof.titles.unshift(Object.assign({}, letter.titleGrant));
      }
      summary.push(`Título: ${letter.titleGrant.name}`);
    }

    // 4. Arquiva a carta na Crônica (Documentos) se ainda não arquivada
    if (prof.chronicle && Array.isArray(prof.chronicle.documents)) {
      const alreadyDoc = prof.chronicle.documents.some((d) => d && d.sealedLetterId === letter.id);
      if (!alreadyDoc) {
        prof.chronicle.documents.unshift({
          id: (store && typeof store.genId === "function") ? store.genId("doc") : `doc_${Date.now().toString(36)}`,
          sealedLetterId: letter.id,
          kind: "carta",
          title: letter.title,
          author: letter.sender,
          body: letter.body,
          reward: summary.join(", "),
          day: letter.createdDay || 1,
          receivedAt: (store && typeof store.nowShortBr === "function") ? store.nowShortBr() : ""
        });
      }
    }

    letter.opened = true;
    letter.claimed = true;
    letter.claimedAt = (store && typeof store.nowShortBr === "function") ? store.nowShortBr() : new Date().toISOString();

    if (store && typeof store.save === "function") store.save("sealed:claimed");
    if (store && typeof store.emit === "function") store.emit("sealed:claimed", { profileId: prof.id, letter, summary });
    return { ok: true, alreadyClaimed: false, summary };
  }

  function getUnreadCount(prof) {
    const p = prof || (getStore() && getStore().getActiveProfile());
    if (!p || !Array.isArray(p.sealedLetters)) return 0;
    return p.sealedLetters.filter((l) => l && !l.opened).length;
  }

  /* --------------------------------------------------------------------------
     2. RITUAL DE QUEBRAR O SELO DE CERA & DESENROLAR A CARTA
     -------------------------------------------------------------------------- */
  function openLetterModal(letterIdOrObj, profile) {
    const sh = getShell();
    const st = getStore();
    const econ = getEconomy();
    if (!sh || !st) return;

    const prof = profile || st.getActiveProfile();
    if (!prof) {
      toast("Selecione um personagem para abrir a carta selada.");
      return;
    }

    let letter = null;
    if (typeof letterIdOrObj === "string") {
      letter = (prof.sealedLetters || []).find((l) => l && l.id === letterIdOrObj) || null;
    } else if (letterIdOrObj && typeof letterIdOrObj === "object") {
      const delivered = deliverLetterToProfile(letterIdOrObj, prof, st);
      letter = delivered.letter;
    }
    if (!letter) {
      toast("Carta selada não encontrada.");
      return;
    }

    const sealColor = SEAL_COLORS[letter.sealColor] || SEAL_COLORS.crimson;
    const sealMotif = SEAL_MOTIFS[letter.sealMotif] || SEAL_MOTIFS.crown;

    const renderBody = (body) => {
      if (!body) return;
      if (!letter.opened) {
        body.innerHTML = `
          <div class="no-glossary la-seal-stage">
            <div class="la-envelope-card">
              <div class="la-envelope-flap" aria-hidden="true"></div>
              <div class="la-envelope-to">
                <div class="mini-label">Correspondência Lacrada</div>
                <h3 class="la-envelope-title">${esc(letter.title)}</h3>
                <div class="muted-note" style="font-size:0.84rem;">
                  De: <strong>${esc(letter.sender)}</strong>
                  ${letter.recipient ? ` • Para: <strong>${esc(letter.recipient)}</strong>` : ""}
                </div>
              </div>

              <button
                type="button"
                id="btn-break-wax-seal"
                class="la-wax-seal-btn"
                style="--la-seal-bg:${sealColor.bg}; --la-seal-ring:${sealColor.ring};"
                aria-label="Quebrar selo de cera para abrir ${esc(letter.title)}"
              >
                <span class="la-wax-seal-glyph" aria-hidden="true">${sealMotif.svg || sealMotif.glyph}</span>
                <span class="la-wax-seal-crack" aria-hidden="true"></span>
              </button>

              <p class="la-envelope-hint">
                Toque no lacre de cera para romper o selo${hasAttachedTreasures(letter) ? " e revelar os tesouros anexos" : ""}.
              </p>
            </div>
          </div>`;

        const sealBtn = body.querySelector("#btn-break-wax-seal");
        if (sealBtn) {
          sealBtn.onclick = () => {
            sealBtn.disabled = true;
            sealBtn.classList.add("is-cracking");
            playSfx("bloom");
            setTimeout(() => {
              letter.opened = true;
              letter.openedAt = st.nowShortBr();
              st.save("sealed:opened");
              playSfx("page");
              renderBody(body);
              if (typeof sh.renderAll === "function") sh.renderAll();
            }, 520);
          };
        }
        return;
      }

      const treasuresExist = hasAttachedTreasures(letter);
      const coinEntries = letter.coins
        ? ["pl", "po", "pe", "pp", "pc"].filter((k) => Number(letter.coins[k]) > 0).map((k) => `${letter.coins[k]} ${k.toUpperCase()}`)
        : [];

      body.innerHTML = `
        <div class="no-glossary la-letter-unfurled">
          <div class="la-letter-paper">
            <div class="la-letter-head">
              <div>
                <div class="mini-label">Carta Deslacrada • Dia ${letter.createdDay || 1}</div>
                <h3 style="margin:0.15rem 0 0;">${esc(letter.title)}</h3>
                <div class="muted-note" style="font-size:0.82rem;">Remetente: <strong>${esc(letter.sender)}</strong></div>
              </div>
              <span class="la-broken-seal-chip" style="--la-seal-bg:${sealColor.bg};"><span class="la-chip-svg">${sealMotif.svg || sealMotif.glyph}</span> Selo Rompido</span>
            </div>

            <div class="la-letter-body-text">${esc(letter.body || "(Sem texto manuscrito)").replace(/\n/g, "<br>")}</div>

            ${treasuresExist ? `
              <div class="la-letter-treasure-box">
                <div class="box-header" style="margin-bottom:0.35rem;">
                  <strong>Tesouros &amp; Remessas Anexas</strong>
                  <span class="badge ${letter.claimed ? "badge-emerald" : "badge-gold"}">${letter.claimed ? "Coletado" : "Pronto para resgate"}</span>
                </div>
                <ul class="la-letter-treasure-list">
                  ${coinEntries.length ? `<li><strong>Moedas:</strong> ${esc(coinEntries.join(" • "))}</li>` : ""}
                  ${(letter.items || []).map((it) => `<li><strong>${it.qty}× ${esc(it.name)}</strong>${it.desc ? ` — <span class="muted-note">${esc(it.desc)}</span>` : ""}</li>`).join("")}
                  ${letter.titleGrant ? `<li><strong>Título Concedido:</strong> ${esc(letter.titleGrant.name)}</li>` : ""}
                </ul>
              </div>` : ""}
          </div>

          <div class="inline-controls wrap" style="justify-content:space-between; margin-top:0.65rem;">
            <button type="button" id="btn-seal-back-inbox" class="btn btn-ink btn-sm">Caixa de Cartas</button>
            ${!letter.claimed ? `
              <button type="button" id="btn-seal-claim" class="btn btn-gold">
                ${treasuresExist ? "Coletar Tesouros e Arquivar na Crônica" : "Arquivar Carta na Crônica"}
              </button>` : `
              <span class="badge badge-emerald">Arquivada na Crônica${letter.claimedAt ? ` (${esc(letter.claimedAt)})` : ""}</span>`}
          </div>
        </div>`;

      const backBtn = body.querySelector("#btn-seal-back-inbox");
      if (backBtn) backBtn.onclick = () => openInboxModal(prof);

      const claimBtn = body.querySelector("#btn-seal-claim");
      if (claimBtn) {
        claimBtn.onclick = () => {
          const res = claimLetterTreasures(letter, prof, st, econ);
          if (res.ok) {
            playSfx(res.summary.length ? "coin" : "page");
            toast(
              res.summary.length
                ? `Tesouros coletados: <strong>${esc(res.summary.join(", "))}</strong>!`
                : `Carta "${esc(letter.title)}" arquivada na Crônica!`,
              4200
            );
            renderBody(body);
            if (typeof sh.renderAll === "function") sh.renderAll();
          }
        };
      }
    };

    const body = sh.openDialog("Carta Selada", "", "modal-md");
    renderBody(body);
  }

  /* --------------------------------------------------------------------------
     3. CAIXA DE CARTAS SELADAS DO JOGADOR
     -------------------------------------------------------------------------- */
  function openInboxModal(profile) {
    const sh = getShell();
    const st = getStore();
    if (!sh || !st) return;

    const prof = profile || st.getActiveProfile();
    if (!prof) {
      toast("Selecione um personagem primeiro.");
      return;
    }

    const letters = Array.isArray(prof.sealedLetters) ? prof.sealedLetters : [];
    const gmUnlocked = st.isGmUnlocked();

    const body = sh.openDialog("Cartas Seladas & Remessas", `
      <div class="no-glossary" style="display:flex; flex-direction:column; gap:0.6rem;">
        <div class="inline-controls wrap" style="justify-content:space-between;">
          <span class="muted-note" style="font-size:0.8rem;">
            ${letters.length} carta(s) recebida(s) • <strong>${getUnreadCount(prof)} lacrada(s)</strong>
          </span>
          <div class="inline-controls" style="gap:0.35rem;">
            <button type="button" id="btn-seal-scan-qr" class="btn btn-ink btn-sm">Entregas Online</button>
            ${gmUnlocked ? `<button type="button" id="btn-seal-open-composer" class="btn btn-wax btn-sm">+ Nova Carta Selada</button>` : ""}
          </div>
        </div>

        ${letters.length ? `
          <div class="la-seal-inbox-list">
            ${letters.map((l) => {
              const sc = SEAL_COLORS[l.sealColor] || SEAL_COLORS.crimson;
              const sm = SEAL_MOTIFS[l.sealMotif] || SEAL_MOTIFS.crown;
              return `
                <div class="la-seal-inbox-card ${l.opened ? "is-opened" : "is-sealed"}">
                  <div class="la-seal-mini-wax" style="--la-seal-bg:${sc.bg};" aria-hidden="true">${sm.svg || sm.glyph}</div>
                  <div style="min-width:0; flex:1;">
                    <div style="display:flex; align-items:center; gap:0.4rem; flex-wrap:wrap;">
                      <strong>${esc(l.title)}</strong>
                      <span class="badge ${l.opened ? (l.claimed ? "badge-emerald" : "badge-gold") : "badge-wax"}">
                        ${!l.opened ? "Lacrada" : (l.claimed ? "Arquivada" : "Aberta")}
                      </span>
                    </div>
                    <div class="muted-note" style="font-size:0.76rem;">
                      De ${esc(l.sender)} • Dia ${l.createdDay || 1}
                      ${hasAttachedTreasures(l) ? ` • Contém tesouro anexo` : ""}
                    </div>
                  </div>
                  <button type="button" class="btn ${l.opened ? "btn-ink" : "btn-gold"} btn-sm" data-open-sealed="${esc(l.id)}">
                    ${l.opened ? "Ler" : "Romper Selo"}
                  </button>
                </div>`;
            }).join("")}
          </div>` : `
          <div class="parchment-box" style="text-align:center; padding:1.1rem;">
            <p class="muted-note" style="margin:0;">Nenhuma carta selada recebida ainda. Quando o Mestre enviar uma missiva lacrada ou tesouro, ela aparecerá aqui.</p>
          </div>`}
      </div>`, "modal-md");

    if (!body) return;
    const scanBtn = body.querySelector("#btn-seal-scan-qr");
    if (scanBtn) {
      scanBtn.onclick = () => {
        if (global.LIVRO_ALMA_CLOUD && typeof global.LIVRO_ALMA_CLOUD.openInboxModal === "function") {
          global.LIVRO_ALMA_CLOUD.openInboxModal();
        } else {
          toast("Caixa de Entregas Online indisponível.");
        }
      };
    }
    const compBtn = body.querySelector("#btn-seal-open-composer");
    if (compBtn) compBtn.onclick = () => openComposerModal();

    body.querySelectorAll("[data-open-sealed]").forEach((btn) => {
      btn.onclick = () => openLetterModal(btn.dataset.openSealed, prof);
    });
  }

  /* --------------------------------------------------------------------------
     4. COMPOSITOR DE CARTAS SELADAS & ENTREGA DE TESOUROS (MESTRE)
     -------------------------------------------------------------------------- */
  function openComposerModal() {
    const sh = getShell();
    const st = getStore();
    if (!sh || !st) return;

    const prof = st.getActiveProfile();
    const camp = st.getCampaign();
    const curDay = (camp && camp.time && camp.time.day) || 1;
    const draft = {
      title: "",
      sender: "",
      recipient: prof && prof.character ? prof.character.name : "",
      body: "",
      sealColor: "crimson",
      sealMotif: "crown",
      coins: { pl: 0, po: 0, pe: 0, pp: 0, pc: 0 },
      items: [],
      titleName: ""
    };

    const renderBody = (body) => {
      if (!body) return;
      body.innerHTML = `
        <div class="no-glossary" style="display:flex; flex-direction:column; gap:0.6rem;">
          <div class="field-pair">
            <label for="sl-title">Título da Missiva
              <input type="text" id="sl-title" value="${esc(draft.title)}" placeholder="Ex.: Convocação da Ordem de Prata">
            </label>
            <label for="sl-sender">Remetente
              <input type="text" id="sl-sender" value="${esc(draft.sender)}" placeholder="Ex.: Arquimago Aldric">
            </label>
          </div>

          <div class="field-pair">
            <label for="sl-color">Cor do Lacre de Cera
              <select id="sl-color">
                ${Object.values(SEAL_COLORS).map((c) => `<option value="${c.id}" ${draft.sealColor === c.id ? "selected" : ""}>${esc(c.label)}</option>`).join("")}
              </select>
            </label>
            <label for="sl-motif">Brasão do Selo
              <select id="sl-motif">
                ${Object.values(SEAL_MOTIFS).map((m) => `<option value="${m.id}" ${draft.sealMotif === m.id ? "selected" : ""}>${m.glyph} ${esc(m.label)}</option>`).join("")}
              </select>
            </label>
          </div>

          <label for="sl-body">Texto Manuscrito / Pista
            <textarea id="sl-body" rows="4" placeholder="Escreva a mensagem secreta, pista ou decreto...">${esc(draft.body)}</textarea>
          </label>

          <div class="parchment-box">
            <div class="mini-label" style="margin-bottom:0.35rem;">Tesouros Anexos (Opcional)</div>
            <div class="inline-controls wrap" style="gap:0.45rem; margin-bottom:0.45rem;">
              <label for="sl-po" class="inline-field" style="font-size:0.78rem;">PO: <input type="number" id="sl-po" min="0" value="${draft.coins.po}" style="width:68px;"></label>
              <label for="sl-pp" class="inline-field" style="font-size:0.78rem;">PP: <input type="number" id="sl-pp" min="0" value="${draft.coins.pp}" style="width:68px;"></label>
              <label for="sl-pc" class="inline-field" style="font-size:0.78rem;">PC: <input type="number" id="sl-pc" min="0" value="${draft.coins.pc}" style="width:68px;"></label>
              <label for="sl-pl" class="inline-field" style="font-size:0.78rem;">PL: <input type="number" id="sl-pl" min="0" value="${draft.coins.pl}" style="width:68px;"></label>
            </div>

            <div class="inline-controls wrap" style="gap:0.35rem; margin-bottom:0.45rem;">
              <input type="text" id="sl-item-name" placeholder="Nome do item de tesouro..." style="flex:2; min-width:150px;">
              <input type="number" id="sl-item-qty" min="1" value="1" aria-label="Quantidade" style="width:56px;">
              <input type="text" id="sl-item-desc" placeholder="Descrição breve..." style="flex:2; min-width:140px;">
              <button type="button" id="btn-sl-add-item" class="btn btn-ink btn-sm">+ Anexar Item</button>
            </div>

            ${draft.items.length ? `
              <div style="display:flex; flex-direction:column; gap:0.25rem; margin-bottom:0.45rem;">
                ${draft.items.map((it, idx) => `
                  <div class="la-clk-row">
                    <span><strong>${it.qty}× ${esc(it.name)}</strong>${it.desc ? ` — <span class="muted-note">${esc(it.desc)}</span>` : ""}</span>
                    <button type="button" class="btn btn-ink btn-sm" data-sl-rm-item="${idx}" aria-label="Remover item">✕</button>
                  </div>`).join("")}
              </div>` : ""}

            <label for="sl-title-grant" style="font-size:0.8rem;">Título Honorífico Anexo (Opcional)
              <input type="text" id="sl-title-grant" value="${esc(draft.titleName)}" placeholder="Ex.: Portador do Selo de Cinzas">
            </label>
          </div>

          <div class="inline-controls wrap" style="justify-content:space-between;">
            <button type="button" id="btn-sl-emit-qr" class="btn btn-gold">Enviar Online ao Jogador</button>
            <button type="button" id="btn-sl-send-direct" class="btn btn-wax" ${!prof ? "disabled" : ""}>
              Lacrar e Entregar${prof && prof.character ? ` a ${esc(prof.character.name)}` : ""}
            </button>
          </div>
        </div>`;

      const syncDraftFromInputs = () => {
        draft.title = (body.querySelector("#sl-title") || {}).value || "";
        draft.sender = (body.querySelector("#sl-sender") || {}).value || "";
        draft.body = (body.querySelector("#sl-body") || {}).value || "";
        draft.sealColor = (body.querySelector("#sl-color") || {}).value || "crimson";
        draft.sealMotif = (body.querySelector("#sl-motif") || {}).value || "crown";
        draft.coins.po = Math.max(0, parseInt((body.querySelector("#sl-po") || {}).value, 10) || 0);
        draft.coins.pp = Math.max(0, parseInt((body.querySelector("#sl-pp") || {}).value, 10) || 0);
        draft.coins.pc = Math.max(0, parseInt((body.querySelector("#sl-pc") || {}).value, 10) || 0);
        draft.coins.pl = Math.max(0, parseInt((body.querySelector("#sl-pl") || {}).value, 10) || 0);
        draft.titleName = (body.querySelector("#sl-title-grant") || {}).value || "";
      };

      const buildFinalLetter = () => {
        syncDraftFromInputs();
        if (!draft.title.trim()) {
          toast("Informe o título da carta selada.");
          return null;
        }
        return createSealedLetterPayload({
          title: draft.title,
          sender: draft.sender || "Mestre da Mesa",
          recipient: draft.recipient,
          body: draft.body,
          sealColor: draft.sealColor,
          sealMotif: draft.sealMotif,
          coins: draft.coins,
          items: draft.items,
          titleGrant: draft.titleName.trim() ? { name: draft.titleName.trim() } : null,
          createdDay: curDay
        });
      };

      body.querySelector("#btn-sl-add-item").onclick = () => {
        syncDraftFromInputs();
        const name = ((body.querySelector("#sl-item-name") || {}).value || "").trim();
        const qty = Math.max(1, parseInt((body.querySelector("#sl-item-qty") || {}).value, 10) || 1);
        const desc = ((body.querySelector("#sl-item-desc") || {}).value || "").trim();
        if (!name) { toast("Digite o nome do item para anexar."); return; }
        draft.items.push({ name, qty, desc, category: "quest" });
        renderBody(body);
      };

      body.querySelectorAll("[data-sl-rm-item]").forEach((btn) => {
        btn.onclick = () => {
          syncDraftFromInputs();
          draft.items.splice(parseInt(btn.dataset.slRmItem, 10), 1);
          renderBody(body);
        };
      });

      body.querySelector("#btn-sl-send-direct").onclick = () => {
        const letter = buildFinalLetter();
        if (!letter || !prof) return;
        deliverLetterToProfile(letter, prof, st);
        playSfx("bloom");
        sh.closeDialog();
        if (typeof sh.renderAll === "function") sh.renderAll();
        toast(`Carta selada <strong>"${esc(letter.title)}"</strong> entregue à caixa de ${esc(prof.character.name)}!`, 4200);
      };

      body.querySelector("#btn-sl-emit-qr").onclick = () => {
        const letter = buildFinalLetter();
        if (!letter) return;
        if (!global.LIVRO_ALMA_CLOUD || typeof global.LIVRO_ALMA_CLOUD.openGmQuickSendModal !== "function") {
          toast("Envio online indisponível.");
          return;
        }
        sh.closeDialog();
        global.LIVRO_ALMA_CLOUD.openGmQuickSendModal({
          lockedPayload: true,
          payloadType: "letter",
          title: `Carta Selada: ${letter.title}`,
          message: letter.sender ? `De ${letter.sender}` : "",
          payload: { letter }
        });
      };
    };

    const body = sh.openDialog("Lacrar Nova Carta & Tesouro", "", "modal-lg");
    renderBody(body);
  }

  const api = {
    SEAL_COLORS,
    SEAL_MOTIFS,
    createSealedLetterPayload,
    hasAttachedTreasures,
    deliverLetterToProfile,
    claimLetterTreasures,
    getUnreadCount,
    openLetterModal,
    openInboxModal,
    openComposerModal
  };

  if (typeof global !== "undefined") global.LIVRO_ALMA_SEALED = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
