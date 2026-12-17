(function () {
  const NTFY_TOPIC_CHECKLISTS = "aliva-imagiologia-checklists";

  // Salas disponíveis por unidade
  const SALAS_POR_UNIDADE = {
    "Serpa Pinto": [
      "Eco 1",
      "Eco 2",
      "RX",
      "TAC",
      "RM",
      "Mamografia",
      "Densitometria Óssea"
    ],
    "Talatona": [
      "Ecografia",
      "RX"
    ],
    "Patriota": [
      "Ecografia"
    ],
    "Kilamba": [
      "Ecografia",
      "RX"
    ]
  };

  function getDiaSemanaAtual() {
    return new Date().getDay(); // 0=Dom, 1=Seg, 2=Ter, 3=Qua, 4=Qui, 5=Sex, 6=Sab
  }

  function getItensChecklist(unidade, sala, turno, diaSemana = getDiaSemanaAtual()) {
    const isSegunda = diaSemana === 1;
    const isQuarta = diaSemana === 3;
    const isQuinta = diaSemana === 4;
    const isSexta = diaSemana === 5;
    const isSabado = diaSemana === 6;
    const isSegQuaSex = isSegunda || isQuarta || isSexta;
    const isQuintaManha = isQuinta && turno === "Abertura";

    if (turno === "Fecho") {
      const itensFecho = [
        "Desinfetar os equipamentos (sondas, bobinas, gantry, bucky e comandos conforme a sala)",
        "Desinfetar as superfícies (marquesas, bancadas e superfícies de contacto)",
        "Esvaziar os caixotes do lixo e deixar a sala limpa e arrumada"
      ];

      if (sala === "RX") {
        itensFecho.splice(1, 0, "Limpar, arrumar e esvaziar o lixo dos dois vestiários");
        itensFecho.push("Repor batas descartáveis");
      } else if (sala === "Densitometria Óssea") {
        itensFecho.push("Repor batas descartáveis");
      } else if (sala === "TAC" || sala === "RM") {
        itensFecho.push("Repor batas descartáveis");
        itensFecho.push("Repor lençóis");
        if (sala === "RM") {
          itensFecho.push("Desligar a luz e sinalética da máquina em funcionamento");
        }
      } else if (sala === "Mamografia") {
        itensFecho.push("Repor batas descartáveis e toalhetes");
      }

      return itensFecho;
    }

    // Turno de Abertura (Início do Turno)
    const temTvNaSala =
      (unidade === "Serpa Pinto" && (sala === "Eco 1" || sala === "Eco 2")) ||
      (unidade === "Patriota" && sala === "Ecografia");

    const itensAbertura = [
      temTvNaSala ? "Ligar o equipamento e ligar a TV da sala" : "Ligar o equipamento",
      "Verificar se os caixotes do lixo estão vazios e se a sala está limpa e arrumada",
      "Verificar se há todo o material necessário para o turno e repor o que faltar",
      "Verificar se todos os consumíveis abertos têm etiqueta com a data de abertura"
    ];

    if (sala === "Eco 1" || sala === "Eco 2" || sala === "Ecografia") {
      itensAbertura.push(
        "Sondas íntegras, limpas e desinfetadas",
        "Verificar e repor gel de ultrassons e papel de marquesa",
        "Verificar e repor material de biópsias",
        "Verificar e repor material para Doppler peniano (quando aplicável)"
      );
      if (unidade === "Serpa Pinto" && sala === "Eco 2" && isQuintaManha) {
        itensAbertura.push("Verificar e preparar material de BAAF (quintas de manhã)");
      }
    } else if (sala === "RX") {
      itensAbertura.push(
        "Verificar os dois vestiários limpos e arrumados (com lixos vazios)",
        "Verificar stock de batas descartáveis e repor se faltar",
        "Warm-up do tubo concluído sem mensagens de erro",
        "Detetores (flat panels) carregados e íntegros",
        "Aventais plúmbicos e protetores de tiroide íntegros nos suportes"
      );
    } else if (sala === "Densitometria Óssea") {
      itensAbertura.push(
        "Realizar a calibração matinal",
        "Verificar stock de batas descartáveis e repor se faltar"
      );
    } else if (sala === "TAC") {
      if (isSegunda) {
        itensAbertura.push("Trocar as seringas do injetor automático (segundas-feiras)");
      }
      if (isSegQuaSex) {
        itensAbertura.push("Preparar hidrocortisona e colocar etiqueta com a data (segunda, quarta e sexta)");
      }
      if (isSabado) {
        itensAbertura.push("Realizar a calibração semanal completa/prolongada (sábados)");
        itensAbertura.push("Realizar imagem no phantom da RM 0.35T e verificar se está tudo OK (sábados)");
      }
      itensAbertura.push(
        "Verificar temperatura e desumidificador da sala técnica da RM 0.35T",
        "Tube Warm-up e Air Calibration concluídos sem erros",
        "Injetora de contraste testada e operacional",
        "Verificar e repor contraste e material de punção",
        "Verificar e repor batas descartáveis e lençóis",
        "Carro/kit de emergência e oxigénio verificados",
        "Climatização da sala normal"
      );
    } else if (sala === "RM") {
      if (isSegunda) {
        itensAbertura.push("Trocar as seringas do injetor automático (segundas-feiras)");
      }
      if (isSegQuaSex) {
        itensAbertura.push("Preparar hidrocortisona e colocar etiqueta com a data (segunda, quarta e sexta)");
      }
      itensAbertura.push(
        "Verificar e repor contraste e material de punção",
        "Verificar e repor batas descartáveis e lençóis",
        "Detetor de metais e barreira de segurança operacionais",
        "Bobinas (coils) e cabos íntegros e organizados",
        "Intercomunicador, pera de chamada e proteção auditiva prontos"
      );
    } else if (sala === "Mamografia") {
      itensAbertura.push(
        "Controlo de qualidade diário concluído sem artefactos",
        "Limpeza e desinfeção do bucky e pás de compressão",
        "Verificar e repor batas descartáveis e toalhetes"
      );
    }

    return itensAbertura;
  }

  let salaAtual = "Eco 1";
  let nomeUtilizador = "";
  let uidUtilizador = "";
  let cargoUtilizador = "";
  let registosHoje = {};
  let listaRegistosHoje = [];
  let unsubChecklists = null;
  let uiMontada = false;

  function injetarEstilosChecklist() {
    if (document.getElementById("chk-module-styles")) return;
    const style = document.createElement("style");
    style.id = "chk-module-styles";
    style.textContent = `
      .chk-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
      .chk-salas-bar { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 6px; margin-bottom: 14px; }
      .chk-sala-btn {
        padding: 9px 14px; border-radius: 20px; font-size: 12px; font-weight: 700;
        cursor: pointer; border: 1px solid var(--border); background: var(--bg);
        color: var(--text-muted); white-space: nowrap; transition: 0.2s;
        display: inline-flex; align-items: center; gap: 5px;
      }
      .chk-sala-btn.active { background: var(--primary); color: #ffffff; border-color: var(--primary); }
      .chk-sala-btn .chk-done-dot { font-size: 15px; color: #198754; }
      .chk-sala-btn.active .chk-done-dot { color: #ffffff; }
      .chk-banner {
        padding: 10px 12px; border-radius: 10px; margin-bottom: 14px;
        font-size: 12px; font-weight: 600; display: flex; align-items: center; gap: 8px;
      }
      .chk-banner-pendente { background: #fff3cd; color: #856404; border: 1px solid #ffeeba; }
      .chk-banner-ok { background: #d1e7dd; color: #0f5132; border: 1px solid #badbcc; }
      .chk-lista { display: flex; flex-direction: column; gap: 8px; margin-bottom: 15px; }
      .chk-item-row {
        display: flex; align-items: center; gap: 12px; padding: 12px;
        border-radius: 10px; border: 1px solid var(--border); background: var(--bg);
        color: var(--text-main); font-size: 13px; cursor: pointer;
        transition: border-color 0.2s; user-select: none;
      }
      .chk-item-row:hover { border-color: var(--primary); }
      .chk-item-row input[type="checkbox"] {
        width: 20px; height: 20px; margin: 0; accent-color: var(--primary);
        flex-shrink: 0; cursor: pointer;
      }
      .chk-select-all-btn {
        background: none; border: none; color: var(--primary); font-size: 12px;
        font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 4px;
      }
      .chk-rm-panel {
        background: var(--bg);
        border: 1px solid var(--border);
        border-left: 4px solid var(--secondary);
        border-radius: 10px;
        padding: 12px;
        margin-bottom: 15px;
      }
      .chk-rm-panel .form-group { margin-bottom: 10px; }
      .chk-rm-panel .form-group:last-child { margin-bottom: 0; }
      .chk-rm-panel input, .chk-rm-panel select {
        margin-bottom: 0 !important;
        background: var(--surface);
      }
    `;
    document.head.appendChild(style);
  }

  function getDataHojeISO() {
    const agora = new Date();
    const ano = agora.getFullYear();
    const mes = String(agora.getMonth() + 1).padStart(2, "0");
    const dia = String(agora.getDate()).padStart(2, "0");
    return `${ano}-${mes}-${dia}`;
  }

  function montarHTMLAba() {
    const tabDiv = document.getElementById("tab-checklists");
    if (!tabDiv || uiMontada) return;
    uiMontada = true;

    tabDiv.innerHTML = `
      <div class="section-title">
        <span class="material-symbols-rounded">fact_check</span> Verificação Diária de Salas
      </div>

      <div class="form-card">
        <div class="chk-grid-2">
          <div class="form-group">
            <label class="form-label" for="chk-unidade">
              <span class="material-symbols-rounded">apartment</span> Unidade
            </label>
            <select id="chk-unidade">
              <option value="Serpa Pinto">Serpa Pinto</option>
              <option value="Talatona">Talatona</option>
              <option value="Patriota">Patriota</option>
              <option value="Kilamba">Kilamba</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="chk-turno">
              <span class="material-symbols-rounded">schedule</span> Momento
            </label>
            <select id="chk-turno">
              <option value="Abertura">Abertura (Manhã)</option>
              <option value="Fecho">Fecho (Tarde/Noite)</option>
            </select>
          </div>
        </div>

        <label class="form-label">
          <span class="material-symbols-rounded">meeting_room</span> Modalidade / Sala
        </label>
        <div id="chk-salas-tabs" class="chk-salas-bar"></div>

        <div id="chk-status-banner" class="chk-banner chk-banner-pendente">
          <span class="material-symbols-rounded" style="font-size:18px;">hourglass_empty</span>
          <span>A carregar estado da sala...</span>
        </div>

        <!-- Painel Específico RM: Sensação Térmica & Água do Chiller -->
        <div id="chk-rm-extra-panel" class="chk-rm-panel hidden">
          <label class="form-label" style="margin-bottom:10px; color:var(--secondary);">
            <span class="material-symbols-rounded">device_thermostat</span> Climatização & Água do Chiller (RM)
          </label>
          <div class="chk-grid-2">
            <div class="form-group">
              <label class="form-label" for="chk-rm-sensacao-exame" style="font-size:11px;">Sala de Exame (AC)</label>
              <select id="chk-rm-sensacao-exame">
                <option value="Normal">Normal</option>
                <option value="Quente - Chamar Manutenção">Quente (Chamar Manutenção)</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="chk-rm-sensacao-tecnica" style="font-size:11px;">Sala Técnica (AC)</label>
              <select id="chk-rm-sensacao-tecnica">
                <option value="Normal">Normal</option>
                <option value="Quente - Chamar Manutenção">Quente (Chamar Manutenção)</option>
              </select>
            </div>
          </div>
          <div class="chk-grid-2" style="margin-top:8px;">
            <div class="form-group">
              <label class="form-label" for="chk-chiller-entrada" style="font-size:11px;">Entrada Água Chiller (°C)</label>
              <input type="number" id="chk-chiller-entrada" step="0.1" inputmode="decimal" placeholder="Ex.: 12.5">
            </div>
            <div class="form-group">
              <label class="form-label" for="chk-chiller-saida" style="font-size:11px;">Saída Água Chiller (°C)</label>
              <input type="number" id="chk-chiller-saida" step="0.1" inputmode="decimal" placeholder="Ex.: 15.0">
            </div>
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <label class="form-label" style="margin-bottom:0;">
            <span class="material-symbols-rounded">checklist</span> Itens de Verificação
          </label>
          <button type="button" id="btn-chk-marcar-todos" class="chk-select-all-btn">
            <span class="material-symbols-rounded" style="font-size:16px;">done_all</span> Marcar todos
          </button>
        </div>
        <div id="chk-itens-container" class="chk-lista"></div>

        <div class="form-group">
          <label class="form-label" for="chk-obs">
            <span class="material-symbols-rounded">edit_note</span> Observações / Anomalia (opcional)
          </label>
          <textarea id="chk-obs" placeholder="Ex.: Sem anomalias / Falta material / Observação da sala..."></textarea>
        </div>

        <button type="button" class="btn-main" id="btn-guardar-checklist" style="margin-top:0;">
          <span class="material-symbols-rounded" style="font-size: 18px;">check_circle</span> Registar Checklist
        </button>
        <div id="chk-msg" style="text-align:center; margin-top:12px; font-size:14px; display:flex; justify-content:center; align-items:center; gap:6px;"></div>
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; margin: 14px 0; padding: 0 12px;">
        <div class="section-title" style="margin:0; padding:0;">
          <span class="material-symbols-rounded">history</span> Registos de Hoje (<span id="chk-data-hoje"></span>)
        </div>
        <select id="chk-filtro-resumo" style="padding: 6px 10px; border-radius: 8px; border: 1px solid var(--border); background: var(--surface); color: var(--text-main); font-size: 12px; font-weight: 600;">
          <option value="todas">Todas as Unidades</option>
          <option value="unidade">Só Unidade Atual</option>
        </select>
      </div>
      <div id="chk-resumo-dia"></div>
    `;

    aplicarPreferenciasIniciais();
    renderBotoesSalas();
    ligarEventosUI();
  }

  function renderBotoesSalas() {
    const unidade = document.getElementById("chk-unidade").value;
    const salasDisponiveis = SALAS_POR_UNIDADE[unidade] || SALAS_POR_UNIDADE["Serpa Pinto"];
    const tabsBar = document.getElementById("chk-salas-tabs");

    if (!salasDisponiveis.includes(salaAtual)) {
      salaAtual = salasDisponiveis[0];
    }

    tabsBar.innerHTML = salasDisponiveis.map((sala) => {
      const activeClass = sala === salaAtual ? "active" : "";
      return `<button type="button" class="chk-sala-btn ${activeClass}" data-sala="${sala}">${sala}</button>`;
    }).join("");

    tabsBar.querySelectorAll(".chk-sala-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        tabsBar.querySelectorAll(".chk-sala-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        salaAtual = btn.dataset.sala;
        renderFormulario();
      });
    });

    atualizarBadgesSalas();
  }

  function aplicarPreferenciasIniciais() {
    const params = new URLSearchParams(window.location.search);
    const paramUnidade = params.get("unidade");
    const paramSala = params.get("sala");
    const selUnidade = document.getElementById("chk-unidade");
    const selTurno = document.getElementById("chk-turno");

    const unidadeSalva = paramUnidade || localStorage.getItem("chk_ultima_unidade");
    if (unidadeSalva && Array.from(selUnidade.options).some(o => o.value === unidadeSalva)) {
      selUnidade.value = unidadeSalva;
    }

    if (new Date().getHours() >= 13) {
      selTurno.value = "Fecho";
    }

    const salasUnidade = SALAS_POR_UNIDADE[selUnidade.value] || SALAS_POR_UNIDADE["Serpa Pinto"];
    if (paramSala && salasUnidade.includes(paramSala)) {
      salaAtual = paramSala;
    } else {
      salaAtual = salasUnidade[0];
    }
  }

  function atualizarBadgesSalas() {
    const unidade = document.getElementById("chk-unidade").value;
    const turno = document.getElementById("chk-turno").value;
    const dataHoje = getDataHojeISO();

    document.querySelectorAll(".chk-sala-btn").forEach(btn => {
      const sala = btn.dataset.sala;
      const docId = `${dataHoje}_${unidade}_${sala}_${turno}`.replace(/\s+/g, "_");
      const jaFeito = Boolean(registosHoje[docId]);
      btn.innerHTML = jaFeito
        ? `<span class="material-symbols-rounded chk-done-dot">check_circle</span> ${sala}`
        : sala;
    });
  }

  function renderFormulario() {
    const unidade = document.getElementById("chk-unidade").value;
    const turno = document.getElementById("chk-turno").value;
    const dataHoje = getDataHojeISO();
    const docId = `${dataHoje}_${unidade}_${salaAtual}_${turno}`.replace(/\s+/g, "_");

    const container = document.getElementById("chk-itens-container");
    const banner = document.getElementById("chk-status-banner");
    const obsInput = document.getElementById("chk-obs");
    const rmPanel = document.getElementById("chk-rm-extra-panel");
    const selExame = document.getElementById("chk-rm-sensacao-exame");
    const selTecnica = document.getElementById("chk-rm-sensacao-tecnica");
    const inpEntrada = document.getElementById("chk-chiller-entrada");
    const inpSaida = document.getElementById("chk-chiller-saida");
    const itens = getItensChecklist(unidade, salaAtual, turno);

    atualizarBadgesSalas();

    // Mostrar painel de temperaturas/AC apenas na RM
    if (rmPanel) {
      rmPanel.classList.toggle("hidden", salaAtual !== "RM");
    }

    const registoExistente = registosHoje[docId];
    let marcadosGuardados = [];
    obsInput.value = "";
    if (selExame) selExame.value = "Normal";
    if (selTecnica) selTecnica.value = "Normal";
    if (inpEntrada) inpEntrada.value = "";
    if (inpSaida) inpSaida.value = "";

    if (registoExistente) {
      marcadosGuardados = registoExistente.itensMarcados || [];
      obsInput.value = registoExistente.observacoes || "";
      if (salaAtual === "RM") {
        if (selExame && registoExistente.sensacaoTermicaSalaExame) selExame.value = registoExistente.sensacaoTermicaSalaExame;
        if (selTecnica && registoExistente.sensacaoTermicaSalaTecnica) selTecnica.value = registoExistente.sensacaoTermicaSalaTecnica;
        if (inpEntrada && registoExistente.tempChillerEntrada !== undefined && registoExistente.tempChillerEntrada !== null) inpEntrada.value = registoExistente.tempChillerEntrada;
        if (inpSaida && registoExistente.tempChillerSaida !== undefined && registoExistente.tempChillerSaida !== null) inpSaida.value = registoExistente.tempChillerSaida;
      }
      banner.className = "chk-banner chk-banner-ok";
      banner.innerHTML = `<span class="material-symbols-rounded" style="font-size:18px;">check_circle</span><span>Concluído hoje por <strong>${registoExistente.registadoPor}</strong> às ${registoExistente.hora || ""}. Pode atualizar se necessário.</span>`;
    } else {
      banner.className = "chk-banner chk-banner-pendente";
      banner.innerHTML = `<span class="material-symbols-rounded" style="font-size:18px;">pending_actions</span><span>Pendente: <strong>${unidade} · ${salaAtual} (${turno})</strong></span>`;
    }

    container.innerHTML = itens.map((texto, idx) => {
      const checked = marcadosGuardados.includes(texto) ? "checked" : "";
      return `
        <label class="chk-item-row" for="chk-item-${idx}">
          <input type="checkbox" class="chk-checkbox" id="chk-item-${idx}" value="${texto}" ${checked}>
          <span>${texto}</span>
        </label>
      `;
    }).join("");
  }

  function renderResumoHoje() {
    const listaDiv = document.getElementById("chk-resumo-dia");
    if (!listaDiv) return;
    const filtro = document.getElementById("chk-filtro-resumo").value;
    const unidadeAtual = document.getElementById("chk-unidade").value;

    const filtrados = filtro === "unidade"
      ? listaRegistosHoje.filter(r => r.unidade === unidadeAtual)
      : listaRegistosHoje;

    if (filtrados.length === 0) {
      listaDiv.innerHTML = "<div class='empty-state'><span class='material-symbols-rounded'>fact_check</span>Ainda não existem checklists registados hoje.</div>";
      return;
    }

    const ordenados = [...filtrados].sort((a, b) => (b.hora || "").localeCompare(a.hora || ""));
    listaDiv.innerHTML = ordenados.map(r => {
      const corBorda = r.temAnomalia ? "#FFD700" : "var(--primary)";
      const badgeClass = r.temAnomalia ? "status-pendente" : "status-aprovado";
      const badgeTxt = r.temAnomalia ? "COM OBSERVAÇÃO" : "CONCLUÍDO";
      const total = r.totalItens || (r.itensMarcados ? r.itensMarcados.length : 0);

      let infoRmHtml = "";
      if (r.sala === "RM") {
        const partes = [];
        if (r.tempChillerEntrada !== undefined && r.tempChillerEntrada !== null && r.tempChillerEntrada !== "") {
          partes.push(`Chiller Ent: <strong>${r.tempChillerEntrada}°C</strong>`);
        }
        if (r.tempChillerSaida !== undefined && r.tempChillerSaida !== null && r.tempChillerSaida !== "") {
          partes.push(`Saída: <strong>${r.tempChillerSaida}°C</strong>`);
        }
        if (r.sensacaoTermicaSalaExame) partes.push(`Exame: ${r.sensacaoTermicaSalaExame}`);
        if (r.sensacaoTermicaSalaTecnica) partes.push(`Técnica: ${r.sensacaoTermicaSalaTecnica}`);
        if (partes.length > 0) {
          infoRmHtml = `<div style="font-size:12px; color:var(--text-main); margin:4px 0 6px 0;">${partes.join(" · ")}</div>`;
        }
      }

      return `
        <div class="card" style="border-left-color: ${corBorda};">
          <div class="pedido-header" style="justify-content:space-between;">
            <span style="display:flex; align-items:center; gap:6px;">
              <span class="material-symbols-rounded">meeting_room</span>
              <span>${r.unidade} — ${r.sala} (${r.turno})</span>
            </span>
            <span class="status-badge ${badgeClass}">${badgeTxt}</span>
          </div>
          <div class="pedido-corpo" style="font-size:13px;">
            <span class="material-symbols-rounded">person</span> <strong>${r.registadoPor}</strong>
            <span style="color:var(--text-muted);">(${r.itensMarcados ? r.itensMarcados.length : 0}/${total} itens)</span>
          </div>
          ${infoRmHtml}
          ${r.observacoes ? `<div class="pedido-obs"><span class="material-symbols-rounded">chat</span> <span>${r.observacoes}</span></div>` : ""}
          <div class="pedido-footer">
            <span style="display:flex; align-items:center; gap:4px;">
              <span class="material-symbols-rounded" style="font-size:14px;">schedule</span> Registado às ${r.hora || ""}
            </span>
          </div>
        </div>
      `;
    }).join("");
  }

  function ligarEventosUI() {
    document.getElementById("chk-unidade").addEventListener("change", (e) => {
      localStorage.setItem("chk_ultima_unidade", e.target.value);
      renderBotoesSalas();
      renderFormulario();
      renderResumoHoje();
    });

    document.getElementById("chk-turno").addEventListener("change", renderFormulario);
    document.getElementById("chk-filtro-resumo").addEventListener("change", renderResumoHoje);

    document.getElementById("btn-chk-marcar-todos").addEventListener("click", () => {
      const boxes = document.querySelectorAll(".chk-checkbox");
      const todosMarcados = Array.from(boxes).every(b => b.checked);
      boxes.forEach(b => b.checked = !todosMarcados);
    });

    document.getElementById("btn-guardar-checklist").addEventListener("click", async function () {
      const ctx = window.MeuTurnoCtx;
      if (!ctx) return;

      const btn = this;
      const msg = document.getElementById("chk-msg");
      const unidade = document.getElementById("chk-unidade").value;
      const turno = document.getElementById("chk-turno").value;
      const obs = document.getElementById("chk-obs").value.trim();
      const dataHoje = getDataHojeISO();
      const horaAtual = new Date().toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" });
      const docId = `${dataHoje}_${unidade}_${salaAtual}_${turno}`.replace(/\s+/g, "_");

      const checkboxes = document.querySelectorAll(".chk-checkbox");
      const itensMarcados = Array.from(checkboxes).filter(c => c.checked).map(c => c.value);

      if (itensMarcados.length === 0 && !obs) {
        alert("Por favor, marque pelo menos um item ou descreva uma observação antes de registar.");
        return;
      }

      const dadosRegisto = {
        data: dataHoje,
        hora: horaAtual,
        unidade: unidade,
        sala: salaAtual,
        turno: turno,
        itensMarcados: itensMarcados,
        totalItens: checkboxes.length,
        observacoes: obs,
        uid: uidUtilizador,
        registadoPor: nomeUtilizador,
        cargo: cargoUtilizador || "N/A",
        atualizadoEm: ctx.serverTimestamp()
      };

      let anomaliaAc = false;
      if (salaAtual === "RM") {
        const sensExame = document.getElementById("chk-rm-sensacao-exame").value;
        const sensTecnica = document.getElementById("chk-rm-sensacao-tecnica").value;
        const tempEntradaRaw = document.getElementById("chk-chiller-entrada").value.trim();
        const tempSaidaRaw = document.getElementById("chk-chiller-saida").value.trim();

        dadosRegisto.sensacaoTermicaSalaExame = sensExame;
        dadosRegisto.sensacaoTermicaSalaTecnica = sensTecnica;
        dadosRegisto.tempChillerEntrada = tempEntradaRaw !== "" ? Number(tempEntradaRaw) : null;
        dadosRegisto.tempChillerSaida = tempSaidaRaw !== "" ? Number(tempSaidaRaw) : null;

        if (sensExame !== "Normal" || sensTecnica !== "Normal") {
          anomaliaAc = true;
        }
      }

      const temAnomalia = itensMarcados.length < checkboxes.length || obs.length > 0 || anomaliaAc;
      dadosRegisto.temAnomalia = temAnomalia;

      btn.disabled = true;
      btn.innerHTML = `<span class="material-symbols-rounded">hourglass_empty</span> A guardar...`;
      msg.innerHTML = "";

      try {
        await ctx.setDoc(ctx.doc(ctx.db, "Checklists", docId), dadosRegisto);

        const tituloNtfy = temAnomalia
          ? `Alerta Checklist: ${salaAtual} (${unidade})`
          : `Checklist OK: ${salaAtual} (${unidade})`;

        const linhasNtfy = [
          `Turno: ${turno} · Hora: ${horaAtual}`,
          `Itens: ${itensMarcados.length}/${checkboxes.length} concluídos`,
          `Por: ${nomeUtilizador}`
        ];
        if (salaAtual === "RM") {
          linhasNtfy.push(`AC Exame: ${dadosRegisto.sensacaoTermicaSalaExame} | AC Técnica: ${dadosRegisto.sensacaoTermicaSalaTecnica}`);
          if (dadosRegisto.tempChillerEntrada !== null || dadosRegisto.tempChillerSaida !== null) {
            linhasNtfy.push(`Chiller -> Entrada: ${dadosRegisto.tempChillerEntrada ?? "-"}°C | Saída: ${dadosRegisto.tempChillerSaida ?? "-"}°C`);
          }
        }
        if (obs) linhasNtfy.push(`Obs: ${obs}`);

        ctx.enviarNtfy(
          NTFY_TOPIC_CHECKLISTS,
          tituloNtfy,
          linhasNtfy.join("\n"),
          temAnomalia ? 4 : 3,
          temAnomalia ? ["warning", "hospital"] : ["white_check_mark", "hospital"]
        );

        msg.innerHTML = `<span class="material-symbols-rounded" style="color:var(--primary);">check_circle</span> <span style="color:var(--primary); font-weight:bold;">Checklist registado com sucesso!</span>`;
        setTimeout(() => { msg.innerHTML = ""; }, 3000);
      } catch (e) {
        console.error("Erro ao guardar checklist:", e);
        alert("Erro ao guardar checklist: " + e.message);
      } finally {
        btn.disabled = false;
        btn.innerHTML = `<span class="material-symbols-rounded" style="font-size: 18px;">check_circle</span> Registar Checklist`;
      }
    });
  }

  window.iniciarAbaChecklists = function (dados) {
    const ctx = window.MeuTurnoCtx;
    if (!ctx || !dados || !dados.user) return;

    nomeUtilizador = dados.nomePerfil || dados.user.email.split("@")[0];
    uidUtilizador = dados.user.uid;
    cargoUtilizador = dados.role || "";

    injetarEstilosChecklist();
    montarHTMLAba();

    const dataHoje = getDataHojeISO();
    const elData = document.getElementById("chk-data-hoje");
    if (elData) elData.textContent = new Date().toLocaleDateString("pt-PT");

    renderFormulario();

    if (unsubChecklists) unsubChecklists();
    const q = ctx.query(ctx.collection(ctx.db, "Checklists"), ctx.where("data", "==", dataHoje));
    unsubChecklists = ctx.onSnapshot(q, (snap) => {
      registosHoje = {};
      listaRegistosHoje = [];
      snap.forEach((d) => {
        registosHoje[d.id] = d.data();
        listaRegistosHoje.push(d.data());
      });
      renderFormulario();
      renderResumoHoje();
    }, (err) => {
      console.error("Erro ao carregar checklists:", err);
    });
  };

  if (window._chkUserData && window.MeuTurnoCtx) {
    window.iniciarAbaChecklists(window._chkUserData);
  }
})();
