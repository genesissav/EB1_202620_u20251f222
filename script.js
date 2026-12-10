/* =================================================
   BETPAY ARENA - LÓGICA DE INTERACCIÓN Y ASISTENTE IA
================================================= */

const TEAMS_DATA = {
  "Real Madrid": {
    sport: "futbol",
    shield: "assets/equipos/real-madrid.svg",
    league: "Champions League",
    seasonRecord: "18G - 3E - 2P (1° en tabla)",
    recentForm: ["W", "W", "D", "W", "W"],
    historicSummary: "15 títulos europeos. Alta eficacia en eliminatorias y transiciones rápidas en los últimos 20 minutos.",
    keyMetric: "2.4 goles/partido | 61% posesión",
    aiTeamVerdict: "Muy sólido como local y en partidos de alta presión. Su historial muestra un 78% de victorias cuando anota primero."
  },
  "Arsenal": {
    sport: "futbol",
    shield: "assets/equipos/arsenal.svg",
    league: "Champions League",
    seasonRecord: "16G - 4E - 3P (2° en tabla)",
    recentForm: ["W", "D", "W", "L", "W"],
    historicSummary: "Equipo con presión alta estructurada y la mejor defensa a balón parado de la temporada.",
    keyMetric: "0.8 goles recibidos/partido | 14 porterías en cero",
    aiTeamVerdict: "Excelente opción para mercados de 'Ambos anotan' o hándicap asiático, aunque sufre ligeramente ante bloques muy cerrados de visitante."
  },
  "Manchester City": {
    sport: "futbol",
    shield: "assets/equipos/man-city.svg",
    league: "Premier League",
    seasonRecord: "17G - 4E - 2P (1° en tabla)",
    recentForm: ["W", "W", "W", "D", "W"],
    historicSummary: "Dominador reciente de la liga inglesa con 4 títulos consecutivos. Control territorial constante.",
    keyMetric: "2.6 goles/partido | 89% precisión de pase",
    aiTeamVerdict: "Favorito estadístico en el 85% de sus encuentros. Sus cuotas directas suelen ser bajas, por lo que la IA sugiere combinar con total de goles."
  },
  "Liverpool": {
    sport: "futbol",
    shield: "assets/equipos/liverpool.svg",
    league: "Premier League",
    seasonRecord: "16G - 5E - 2P (2° en tabla)",
    recentForm: ["W", "L", "W", "W", "D"],
    historicSummary: "6 Champions League y ritmo vertical intenso. Rendimiento histórico sobresaliente en Anfield.",
    keyMetric: "2.3 goles/partido | 17.4 remates por encuentro",
    aiTeamVerdict: "Ideal para partidos abiertos. En sus últimos 8 duelos directos contra rivales del Top 4 hubo más de 2.5 goles."
  },
  "Los Angeles Lakers": {
    sport: "baloncesto",
    shield: "assets/equipos/lakers.svg",
    league: "NBA",
    seasonRecord: "42G - 26P (Top 4 Conferencia Oeste)",
    recentForm: ["W", "W", "L", "W", "W"],
    historicSummary: "17 campeonatos NBA. Fuerte presencia en la pintura y alto porcentaje de tiros libres.",
    keyMetric: "116.4 pts anotados | 45.2 rebotes",
    aiTeamVerdict: "Rinden mejor cuando dominan el rebote defensivo. Conviene revisar el reporte de lesiones antes de cerrar apuesta."
  },
  "Boston Celtics": {
    sport: "baloncesto",
    shield: "assets/equipos/celtics.svg",
    league: "NBA",
    seasonRecord: "48G - 20P (1° Conferencia Este)",
    recentForm: ["W", "W", "W", "W", "L"],
    historicSummary: "18 campeonatos NBA. Líderes en eficiencia ofensiva y volumen de triples convertidos.",
    keyMetric: "120.8 pts anotados | 39% en triples",
    aiTeamVerdict: "El equipo más regular de la temporada. Alta probabilidad de cubrir líneas de puntos en los primeros tres cuartos."
  }
};

const SPORT_ICONS = {
  futbol: "assets/iconos/futbol.svg",
  baloncesto: "assets/iconos/baloncesto.svg"
};

const EVENTS_DATA = [
  {
    id: "evt-1",
    sport: "futbol",
    league: "Champions League • Hoy 15:00",
    home: "Real Madrid",
    away: "Arsenal",
    odds: { home: 2.05, draw: 3.40, away: 3.60 },
    aiPick: "Real Madrid",
    aiConfidence: "64%",
    aiReason: "Real Madrid mantiene un invicto de 11 partidos en casa en Champions y supera a Arsenal en conversión de ocasiones claras (21% vs 15%)."
  },
  {
    id: "evt-2",
    sport: "baloncesto",
    league: "NBA • Hoy 20:30",
    home: "Los Angeles Lakers",
    away: "Boston Celtics",
    odds: { home: 2.35, draw: null, away: 1.62 },
    aiPick: "Boston Celtics",
    aiConfidence: "68%",
    aiReason: "Boston llega con racha de 4 victorias seguidas y mejor diferencial neto (+9.4) fuera de casa frente a la defensa perimetral de Lakers."
  },
  {
    id: "evt-3",
    sport: "futbol",
    league: "Premier League • Mañana 11:30",
    home: "Manchester City",
    away: "Liverpool",
    odds: { home: 1.85, draw: 3.80, away: 4.10 },
    aiPick: "Manchester City",
    aiConfidence: "59%",
    aiReason: "Manchester City controla el 63% de posesión promedio en duelos directos recientes, reduciendo las transiciones rápidas de Liverpool."
  },
  {
    id: "evt-4",
    sport: "futbol",
    league: "Amistoso Internacional • Mañana 18:00",
    home: "Arsenal",
    away: "Liverpool",
    odds: { home: 2.45, draw: 3.30, away: 2.80 },
    aiPick: "Empate o Arsenal",
    aiConfidence: "55%",
    aiReason: "Duelo muy parejo en métricas defensivas; Arsenal concede menos de 0.9 goles esperados (xGA) en encuentros de ritmo controlado."
  }
];

const appState = {
  balance: 250.00,
  segment: "nuevo",
  activeFilter: "todos",
  searchQuery: "",
  interests: ["futbol", "baloncesto"],
  slip: [],
  activeMatchModal: null,
  notifications: [
    {
      id: "n1",
      title: "Cambio de cuota en tu seguimiento",
      text: "La cuota de Real Madrid vs Arsenal bajó de 2.15 a 2.05 por confirmación de alineación titular."
    },
    {
      id: "n2",
      title: "Alerta importante en apuesta activa",
      text: "Boston Celtics confirmó plantilla completa para el partido de hoy frente a Lakers."
    }
  ],
  myBets: [
    {
      id: "BET-8941",
      date: "Hoy, 11:20",
      type: "Simple",
      selections: [
        { home: "Boston Celtics", away: "Los Angeles Lakers", pick: "Gana Boston Celtics", odd: 1.62 }
      ],
      stake: 25.00,
      totalOdd: 1.62,
      potentialWin: 40.50,
      status: "En curso"
    }
  ]
};

function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initHeaderControls();
  initSegments();
  initSearchAndFilters();
  initDelegatedActions();
  initSlipControls();
  initTeamsView();
  initProfileForm();
  initModalControls();

  renderNotifications();
  renderSegmentBanner();
  renderEvents();
  renderSlip();
  renderMyBets();
});

function initNavigation() {
  document.querySelectorAll(".nav-pill").forEach(pill => {
    pill.addEventListener("click", () => switchView(pill.dataset.view));
  });

  document.getElementById("btn-profile-nav").addEventListener("click", () => switchView("view-perfil"));

  document.getElementById("btn-hero-explore").addEventListener("click", (e) => {
    e.preventDefault();
    switchView("view-inicio");
    document.getElementById("zona-eventos").scrollIntoView({ behavior: "smooth" });
  });
}

function switchView(viewId) {
  document.querySelectorAll(".nav-pill").forEach(btn => {
    const isTarget = btn.dataset.view === viewId;
    btn.classList.toggle("active", isTarget);
    btn.setAttribute("aria-selected", isTarget ? "true" : "false");
  });

  document.querySelectorAll(".view-section").forEach(section => {
    const isTarget = section.id === viewId;
    section.hidden = !isTarget;
    section.classList.toggle("active", isTarget);
  });
}

function initHeaderControls() {
  const btnNotif = document.getElementById("btn-notifications");
  const panelNotif = document.getElementById("notifications-panel");

  btnNotif.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = !panelNotif.hidden;
    panelNotif.hidden = isOpen;
    btnNotif.setAttribute("aria-expanded", String(!isOpen));
  });

  document.addEventListener("click", (e) => {
    if (!panelNotif.hidden && !panelNotif.contains(e.target) && !btnNotif.contains(e.target)) {
      panelNotif.hidden = true;
      btnNotif.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!panelNotif.hidden) {
        panelNotif.hidden = true;
        btnNotif.setAttribute("aria-expanded", "false");
      }
      const modal = document.getElementById("ai-match-modal");
      if (!modal.hidden) modal.hidden = true;
    }
  });

  document.getElementById("btn-clear-notifs").addEventListener("click", () => {
    appState.notifications = [];
    renderNotifications();
  });

  document.getElementById("btn-recharge").addEventListener("click", () => {
    appState.balance += 100;
    updateBalanceUI();
  });
}

function updateBalanceUI() {
  const formatted = `$${appState.balance.toFixed(2)}`;
  document.getElementById("user-balance").textContent = formatted;
  document.getElementById("stat-balance-copy").textContent = formatted;
}

function renderNotifications() {
  const list = document.getElementById("notifications-list");
  const badge = document.getElementById("notif-badge");

  badge.textContent = appState.notifications.length;
  badge.hidden = appState.notifications.length === 0;

  if (appState.notifications.length === 0) {
    list.innerHTML = `<li class="text-muted">No tienes alertas pendientes sobre tus apuestas.</li>`;
    return;
  }

  list.innerHTML = appState.notifications.map(n => `
    <li class="notif-item">
      <strong>${escapeHTML(n.title)}</strong>
      <span>${escapeHTML(n.text)}</span>
    </li>
  `).join("");
}

function initSegments() {
  document.querySelectorAll(".segment-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".segment-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      appState.segment = btn.dataset.segment;
      renderSegmentBanner();
      renderEvents();
    });
  });

  document.getElementById("btn-open-guide").addEventListener("click", () => {
    switchView("view-inicio");
    appState.segment = "nuevo";
    document.querySelectorAll(".segment-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.segment === "nuevo");
    });
    renderSegmentBanner();
    renderEvents();
    document.getElementById("segment-banner").scrollIntoView({ behavior: "smooth" });
  });
}

function renderSegmentBanner() {
  const banner = document.getElementById("segment-banner");
  const interestsLabel = appState.interests.length > 0
    ? appState.interests.join(", ").toUpperCase()
    : "TODOS LOS DEPORTES";

  const messages = {
    nuevo: `<strong>Modo Guía Activo:</strong> Una <em>cuota</em> (ej. 2.05) multiplica el dinero que apuestas si aciertas. Si eliges 2 partidos distintos, se crea una <strong>combinada</strong> y sus cuotas se multiplican entre sí. Usa el botón <em>"Analizar con IA"</em> en cualquier partido para recibir ayuda.`,
    casual: `<strong>Modo Rápido Activo:</strong> Mostrando primero los partidos alineados con tus intereses (${escapeHTML(interestsLabel)}) y el favorito sugerido por nuestra IA.`,
    analitico: `<strong>Modo Analítico Activo:</strong> Visualizando probabilidades implícitas (1 / Cuota), métricas clave de temporada y diferencial de rendimiento por equipo.`
  };
  banner.innerHTML = messages[appState.segment];
}

function initSearchAndFilters() {
  const searchInput = document.getElementById("search-input");
  const clearBtn = document.getElementById("btn-clear-search");

  searchInput.addEventListener("input", (e) => {
    appState.searchQuery = e.target.value.trim().toLowerCase();
    clearBtn.hidden = appState.searchQuery.length === 0;
    renderEvents();
  });

  clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    appState.searchQuery = "";
    clearBtn.hidden = true;
    renderEvents();
  });

  document.querySelectorAll(".chip").forEach(chip => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      appState.activeFilter = chip.dataset.filter;
      renderEvents();
    });
  });
}

function initDelegatedActions() {
  document.addEventListener("click", (e) => {
    const teamBtn = e.target.closest("[data-action='open-team']");
    if (teamBtn) {
      openTeamHistory(teamBtn.dataset.team);
      return;
    }

    const aiModalBtn = e.target.closest("[data-action='open-ai-modal']");
    if (aiModalBtn) {
      openMatchAIModal(aiModalBtn.dataset.eventId);
      return;
    }

    const oddBtn = e.target.closest("[data-action='toggle-odd']");
    if (oddBtn) {
      const ev = EVENTS_DATA.find(item => item.id === oddBtn.dataset.eventId);
      if (!ev) return;
      const pickType = oddBtn.dataset.pickType;
      let pickLabel = "";
      let oddValue = 1;

      if (pickType === "home") { pickLabel = `Gana ${ev.home}`; oddValue = ev.odds.home; }
      else if (pickType === "draw") { pickLabel = "Empate"; oddValue = ev.odds.draw; }
      else if (pickType === "away") { pickLabel = `Gana ${ev.away}`; oddValue = ev.odds.away; }

      toggleSlipSelection(ev.id, `${ev.home} vs ${ev.away}`, ev.home, ev.away, pickLabel, oddValue);
      return;
    }

    const removeSlipBtn = e.target.closest("[data-action='remove-slip-item']");
    if (removeSlipBtn) {
      const idx = appState.slip.findIndex(item => item.eventId === removeSlipBtn.dataset.eventId);
      if (idx !== -1) {
        appState.slip.splice(idx, 1);
        document.getElementById("slip-ai-explanation").hidden = true;
        renderEvents();
        renderSlip();
      }
      return;
    }

    const searchTeamBtn = e.target.closest("[data-action='search-team-events']");
    if (searchTeamBtn) {
      searchTeamEvents(searchTeamBtn.dataset.team);
    }
  });
}

function renderEvents() {
  const container = document.getElementById("events-list");
  const counter = document.getElementById("events-counter");

  const filtered = EVENTS_DATA.filter(ev => {
    const matchesSearch =
      ev.home.toLowerCase().includes(appState.searchQuery) ||
      ev.away.toLowerCase().includes(appState.searchQuery) ||
      ev.league.toLowerCase().includes(appState.searchQuery);

    if (!matchesSearch) return false;
    if (appState.activeFilter === "interes") return appState.interests.includes(ev.sport);
    if (appState.activeFilter === "futbol" || appState.activeFilter === "baloncesto") return ev.sport === appState.activeFilter;
    return true;
  });

  counter.textContent = `Mostrando ${filtered.length} partido(s)`;

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="card">
        <p>No se encontraron partidos con ese criterio. Prueba buscando otro equipo como <strong>Real Madrid</strong> o <strong>Celtics</strong>.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(ev => {
    const isRecommended = appState.interests.includes(ev.sport);
    const homeSelected = isOddSelected(ev.id, `Gana ${ev.home}`);
    const drawSelected = ev.odds.draw ? isOddSelected(ev.id, "Empate") : false;
    const awaySelected = isOddSelected(ev.id, `Gana ${ev.away}`);
    const homeShield = TEAMS_DATA[ev.home]?.shield || "";
    const awayShield = TEAMS_DATA[ev.away]?.shield || "";
    const sportIcon = SPORT_ICONS[ev.sport] || "";

    let extraInfo = "";
    if (appState.segment === "analitico") {
      const impProb = ((1 / ev.odds.home) * 100).toFixed(1);
      extraInfo = `<span class="analytic-snippet">Prob. implícita local: <strong>${impProb}%</strong> | Sugerencia IA: <strong>${ev.aiPick} (${ev.aiConfidence})</strong></span>`;
    } else if (appState.segment === "nuevo") {
      extraInfo = `<span class="analytic-snippet">Consejo: Haz clic en el escudo o nombre del equipo para ver su historial.</span>`;
    } else {
      extraInfo = `<span class="analytic-snippet">Favorito IA: <strong>${ev.aiPick}</strong></span>`;
    }

    return `
      <article class="event-card">
        <div class="event-meta">
          <span class="sport-meta-tag">
            <img src="${sportIcon}" alt="" width="18" height="18">
            ${ev.league}
          </span>
          ${isRecommended ? `<span class="tag-recommended">★ Recomendado para ti</span>` : ""}
        </div>

        <div class="event-teams-row">
          <div class="matchup-badges">
            <button type="button" class="team-chip-btn" data-action="open-team" data-team="${ev.home}">
              <img src="${homeShield}" alt="Escudo ${ev.home}" class="team-shield-sm">
              <span class="team-name-underline">${ev.home}</span>
            </button>
            <span class="text-muted">vs</span>
            <button type="button" class="team-chip-btn" data-action="open-team" data-team="${ev.away}">
              <img src="${awayShield}" alt="Escudo ${ev.away}" class="team-shield-sm">
              <span class="team-name-underline">${ev.away}</span>
            </button>
          </div>
          <button type="button" class="btn btn-ai-outline btn-sm" data-action="open-ai-modal" data-event-id="${ev.id}">
            ✨ Analizar con IA
          </button>
        </div>

        <div class="odds-grid" style="grid-template-columns: ${ev.odds.draw ? 'repeat(3, 1fr)' : 'repeat(2, 1fr)'}">
          <button type="button" class="odd-btn ${homeSelected ? 'selected' : ''}"
            data-action="toggle-odd" data-event-id="${ev.id}" data-pick-type="home">
            <span>1 (${ev.home})</span>
            <strong>${ev.odds.home.toFixed(2)}</strong>
          </button>

          ${ev.odds.draw ? `
            <button type="button" class="odd-btn ${drawSelected ? 'selected' : ''}"
              data-action="toggle-odd" data-event-id="${ev.id}" data-pick-type="draw">
              <span>X (Empate)</span>
              <strong>${ev.odds.draw.toFixed(2)}</strong>
            </button>
          ` : ""}

          <button type="button" class="odd-btn ${awaySelected ? 'selected' : ''}"
            data-action="toggle-odd" data-event-id="${ev.id}" data-pick-type="away">
            <span>2 (${ev.away})</span>
            <strong>${ev.odds.away.toFixed(2)}</strong>
          </button>
        </div>

        <div class="event-footer">
          ${extraInfo}
          <button type="button" class="link-btn" data-action="open-team" data-team="${ev.home}">Ver historial equipos →</button>
        </div>
      </article>
    `;
  }).join("");
}

function isOddSelected(eventId, pickLabel) {
  return appState.slip.some(item => item.eventId === eventId && item.pickLabel === pickLabel);
}

function toggleSlipSelection(eventId, matchTitle, home, away, pickLabel, odd) {
  const existingIndex = appState.slip.findIndex(item => item.eventId === eventId);

  if (existingIndex !== -1) {
    if (appState.slip[existingIndex].pickLabel === pickLabel) appState.slip.splice(existingIndex, 1);
    else appState.slip[existingIndex] = { eventId, matchTitle, home, away, pickLabel, odd };
  } else {
    appState.slip.push({ eventId, matchTitle, home, away, pickLabel, odd });
  }

  document.getElementById("slip-ai-explanation").hidden = true;
  document.getElementById("slip-feedback").hidden = true;
  renderEvents();
  renderSlip();
}

function buildOddsExplanationHTML() {
  const stake = parseFloat(document.getElementById("bet-stake").value) || 0;
  if (appState.slip.length === 0) return "";

  if (appState.slip.length === 1) {
    const item = appState.slip[0];
    const payout = (stake * item.odd).toFixed(2);
    return `
      <strong>Explicación IA (Apuesta Simple):</strong><br>
      Tienes 1 selección (<em>${item.pickLabel}</em>) con cuota <strong>${item.odd.toFixed(2)}</strong>.<br>
      Fórmula: <code>$${stake.toFixed(2)} × ${item.odd.toFixed(2)} = $${payout}</code>.<br>
      Si la cuota sufrió variaciones recientes, se debe al flujo de apuestas del mercado y confirmación de alineaciones.
    `;
  } else {
    const oddsList = appState.slip.map(s => s.odd.toFixed(2)).join(" × ");
    const totalOdd = appState.slip.reduce((acc, s) => acc * s.odd, 1);
    const payout = (stake * totalOdd).toFixed(2);
    return `
      <strong>Explicación IA (Por qué subió el monto en tu Combinada):</strong><br>
      Al unir <strong>${appState.slip.length} eventos distintos</strong>, las cuotas no se suman: <strong>se multiplican entre sí</strong> (${oddsList} = <strong>${totalOdd.toFixed(2)}</strong>).<br>
      • <strong>Tu ganancia sube a $${payout}</strong> porque el sistema premia que deben cumplirse todos los pronósticos a la vez.<br>
      • <em>Consejo IA:</em> A mayor cantidad de selecciones, mayor retorno pero menor probabilidad conjunta.
    `;
  }
}

function initSlipControls() {
  const stakeInput = document.getElementById("bet-stake");
  stakeInput.addEventListener("input", () => {
    renderSlip();
    const aiBox = document.getElementById("slip-ai-explanation");
    if (!aiBox.hidden) aiBox.innerHTML = buildOddsExplanationHTML();
  });

  document.getElementById("btn-clear-slip").addEventListener("click", () => {
    appState.slip = [];
    document.getElementById("slip-ai-explanation").hidden = true;
    document.getElementById("slip-feedback").hidden = true;
    renderEvents();
    renderSlip();
  });

  document.getElementById("btn-explain-odds").addEventListener("click", () => {
    const aiBox = document.getElementById("slip-ai-explanation");
    if (appState.slip.length === 0) return;
    aiBox.innerHTML = buildOddsExplanationHTML();
    aiBox.hidden = false;
  });

  document.getElementById("btn-place-bet").addEventListener("click", () => {
    const feedback = document.getElementById("slip-feedback");
    const stake = parseFloat(document.getElementById("bet-stake").value);

    if (isNaN(stake) || stake <= 0) {
      feedback.className = "feedback-msg error";
      feedback.textContent = "Ingresa un monto válido mayor a $0.";
      feedback.hidden = false;
      return;
    }

    if (stake > appState.balance) {
      feedback.className = "feedback-msg error";
      feedback.textContent = "Saldo insuficiente. Puedes recargar saldo demo con el botón '+' arriba.";
      feedback.hidden = false;
      return;
    }

    const totalOdd = appState.slip.reduce((acc, s) => acc * s.odd, 1);
    const potentialWin = stake * totalOdd;

    appState.balance -= stake;
    updateBalanceUI();

    appState.myBets.unshift({
      id: `BET-${Math.floor(1000 + Math.random() * 9000)}`,
      date: "Ahora mismo",
      type: appState.slip.length > 1 ? `Combinada (${appState.slip.length})` : "Simple",
      selections: appState.slip.map(s => ({
        home: s.home,
        away: s.away,
        pick: s.pickLabel,
        odd: s.odd
      })),
      stake,
      totalOdd,
      potentialWin,
      status: "En curso"
    });

    appState.slip = [];
    document.getElementById("slip-ai-explanation").hidden = true;
    renderEvents();
    renderSlip();
    renderMyBets();

    feedback.className = "feedback-msg success";
    feedback.textContent = `¡Apuesta registrada con éxito! Revisa su estado en "Mis Apuestas".`;
    feedback.hidden = false;
  });
}

function renderSlip() {
  const itemsContainer = document.getElementById("slip-items-container");
  const calcContainer = document.getElementById("slip-calculator");
  const badge = document.getElementById("slip-type-badge");

  if (appState.slip.length === 0) {
    badge.textContent = "Vacía";
    calcContainer.hidden = true;
    itemsContainer.innerHTML = `
      <div class="empty-state">
        <img src="assets/empty-slip.svg" alt="Ilustración de boleto de apuestas vacío">
        <p>Selecciona una cuota de cualquier partido para armar tu apuesta simple o combinada.</p>
      </div>
    `;
    return;
  }

  badge.textContent = appState.slip.length === 1 ? "Simple (1)" : `Combinada (${appState.slip.length})`;
  calcContainer.hidden = false;

  itemsContainer.innerHTML = appState.slip.map(item => `
    <div class="slip-item">
      <div>
        <span class="slip-item-title">${item.matchTitle}</span>
        <span class="slip-item-pick">${item.pickLabel} • Cuota ${item.odd.toFixed(2)}</span>
      </div>
      <button type="button" class="link-btn" aria-label="Quitar ${item.matchTitle}"
        data-action="remove-slip-item" data-event-id="${item.eventId}">
        Quitar
      </button>
    </div>
  `).join("");

  const stake = parseFloat(document.getElementById("bet-stake").value) || 0;
  const totalOdd = appState.slip.reduce((acc, s) => acc * s.odd, 1);
  const potentialWin = stake * totalOdd;

  document.getElementById("slip-total-odds").textContent = totalOdd.toFixed(2);
  document.getElementById("slip-potential-win").textContent = `$${potentialWin.toFixed(2)}`;
}

function initModalControls() {
  const modal = document.getElementById("ai-match-modal");
  document.getElementById("btn-close-modal").addEventListener("click", () => { modal.hidden = true; });
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.hidden = true; });

  document.getElementById("modal-ai-question-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("modal-ai-input");
    const answerBox = document.getElementById("modal-ai-custom-answer");
    const question = input.value.trim();
    if (!question || !appState.activeMatchModal) return;

    const ev = appState.activeMatchModal;
    answerBox.innerHTML = `
      <strong>Respuesta de IA sobre "${escapeHTML(question)}":</strong><br>
      Analizando el cruce <strong>${ev.home} vs ${ev.away}</strong>, la recomendación principal sigue siendo <strong>${ev.aiPick}</strong> (${ev.aiConfidence} de confianza).
      ${ev.home} destaca por ${TEAMS_DATA[ev.home].keyMetric}, mientras que ${ev.away} registra ${TEAMS_DATA[ev.away].keyMetric}. Evita apostar más del 5% de tu saldo en un solo evento.
    `;
    answerBox.hidden = false;
    input.value = "";
  });
}

function openMatchAIModal(eventId) {
  const ev = EVENTS_DATA.find(item => item.id === eventId);
  if (!ev) return;

  appState.activeMatchModal = ev;
  const homeData = TEAMS_DATA[ev.home];
  const awayData = TEAMS_DATA[ev.away];

  document.getElementById("modal-match-title").textContent = `${ev.home} vs ${ev.away}`;
  document.getElementById("modal-ai-custom-answer").hidden = true;

  document.getElementById("modal-match-body").innerHTML = `
    <div class="ai-box" style="margin-top:0; margin-bottom:1rem;">
      <strong>Veredicto Analítico IA: Apostar a ${ev.aiPick} (Confianza: ${ev.aiConfidence})</strong>
      <p style="margin:0.4rem 0 0;">${ev.aiReason}</p>
    </div>

    <div class="comparison-grid">
      <div class="history-box">
        <div class="team-header-with-shield">
          <img src="${homeData.shield}" alt="Escudo ${ev.home}" class="team-shield-sm">
          <div>
            <h4 style="margin:0;">${ev.home} (Local)</h4>
            <span class="text-muted">${homeData.seasonRecord}</span>
          </div>
        </div>
        <p><strong>Métrica:</strong> ${homeData.keyMetric}</p>
        <p class="text-muted">${homeData.historicSummary}</p>
      </div>
      <div class="history-box">
        <div class="team-header-with-shield">
          <img src="${awayData.shield}" alt="Escudo ${ev.away}" class="team-shield-sm">
          <div>
            <h4 style="margin:0;">${ev.away} (Visitante)</h4>
            <span class="text-muted">${awayData.seasonRecord}</span>
          </div>
        </div>
        <p><strong>Métrica:</strong> ${awayData.keyMetric}</p>
        <p class="text-muted">${awayData.historicSummary}</p>
      </div>
    </div>
  `;

  document.getElementById("ai-match-modal").hidden = false;
}

function initTeamsView() {
  const selector = document.getElementById("team-selector");
  selector.innerHTML = Object.keys(TEAMS_DATA).map(team =>
    `<option value="${team}">${team} (${TEAMS_DATA[team].league})</option>`
  ).join("");

  selector.addEventListener("change", (e) => renderTeamDetail(e.target.value));
  renderTeamDetail(selector.value);
}

function openTeamHistory(teamName) {
  switchView("view-equipos");
  const selector = document.getElementById("team-selector");
  if (TEAMS_DATA[teamName]) {
    selector.value = teamName;
    renderTeamDetail(teamName);
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderTeamDetail(teamName) {
  const data = TEAMS_DATA[teamName];
  const container = document.getElementById("team-detail-container");
  if (!data) return;

  const formBadges = data.recentForm.map(res =>
    `<span class="result-badge ${res}" title="${res === 'W' ? 'Victoria' : res === 'D' ? 'Empate' : 'Derrota'}">${res}</span>`
  ).join("");

  container.innerHTML = `
    <div class="history-box">
      <div class="team-header-with-shield">
        <img src="${data.shield}" alt="Escudo oficial ${teamName}" class="team-shield-lg">
        <div>
          <span class="hero-badge" style="margin-bottom:0.35rem;">${data.league}</span>
          <h3 style="margin:0;">${teamName}</h3>
        </div>
      </div>
      <p><strong>Temporada Actual:</strong> ${data.seasonRecord}</p>
      <p><strong>Rendimiento Clave:</strong> ${data.keyMetric}</p>
      <div>
        <strong>Últimos 5 partidos:</strong>
        <div class="form-pills">${formBadges}</div>
      </div>
      <p class="text-muted" style="margin-top:0.75rem;"><strong>Contexto Histórico:</strong> ${data.historicSummary}</p>
    </div>

    <div class="history-box">
      <h3>Asesoría IA para ${teamName}</h3>
      <p class="text-muted">Evaluación automatizada basada en historial pasado y estado de forma actual:</p>
      <div class="ai-box">
        <strong>Diagnóstico de Apuesta:</strong><br>
        ${data.aiTeamVerdict}
      </div>
      <button type="button" class="btn btn-primary btn-full" style="margin-top:1rem;"
        data-action="search-team-events" data-team="${teamName}">
        Buscar próximos partidos de ${teamName}
      </button>
    </div>
  `;
}

function searchTeamEvents(teamName) {
  switchView("view-inicio");
  const searchInput = document.getElementById("search-input");
  searchInput.value = teamName;
  appState.searchQuery = teamName.toLowerCase();
  document.getElementById("btn-clear-search").hidden = false;
  renderEvents();
}

function renderMyBets() {
  const container = document.getElementById("my-bets-list");
  document.getElementById("active-bets-count").textContent = `(${appState.myBets.length})`;
  document.getElementById("stat-total-bets").textContent = appState.myBets.length;

  container.innerHTML = appState.myBets.map(bet => {
    const teamsLinks = bet.selections.map(sel => `
      <div class="matchup-badges" style="margin-bottom:0.4rem;">
        <button type="button" class="team-chip-btn" data-action="open-team" data-team="${sel.home}">
          <img src="${TEAMS_DATA[sel.home]?.shield || ''}" alt="Escudo ${sel.home}" class="team-shield-sm">
          <span class="team-name-underline">${sel.home}</span>
        </button>
        <span class="text-muted">vs</span>
        <button type="button" class="team-chip-btn" data-action="open-team" data-team="${sel.away}">
          <img src="${TEAMS_DATA[sel.away]?.shield || ''}" alt="Escudo ${sel.away}" class="team-shield-sm">
          <span class="team-name-underline">${sel.away}</span>
        </button>
        <span class="pill-tag">${sel.pick} (${sel.odd.toFixed(2)})</span>
      </div>
    `).join("");

    return `
      <article class="bet-record-card">
        <div>
          <span class="text-muted">${bet.id} • ${bet.date} • <strong>${bet.type}</strong></span>
          <div style="margin-top:0.4rem;">${teamsLinks}</div>
        </div>
        <div style="text-align:right;">
          <span class="tag-recommended">${bet.status}</span>
          <p style="margin:0.4rem 0 0;">Apostado: <strong>$${bet.stake.toFixed(2)}</strong> | Retorno est.: <strong style="color:var(--color-acento);">$${bet.potentialWin.toFixed(2)}</strong></p>
        </div>
      </article>
    `;
  }).join("");
}

function initProfileForm() {
  document.getElementById("profile-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const newName = document.getElementById("profile-username").value.trim();
    if (newName) document.querySelector(".profile-name").textContent = newName.split(" ")[0];

    const checkedInterests = Array.from(document.querySelectorAll('input[name="interest"]:checked')).map(cb => cb.value);
    appState.interests = checkedInterests;
    renderSegmentBanner();
    renderEvents();

    const fb = document.getElementById("profile-feedback");
    fb.hidden = false;
    setTimeout(() => { fb.hidden = true; }, 3500);
  });
}
