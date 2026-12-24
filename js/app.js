/**
 * Chronos Atlas — Main Application Controller
 */
(function () {
  'use strict';

  const MIN_YEAR = -600;
  const MAX_YEAR = 2010;
  const STORAGE_KEY = 'chronos_atlas_saved_v1';
  const PASSPORT_KEY = 'chronos_atlas_passport_v1';
  const PASSPORT_META_KEY = 'chronos_passport_meta_v1';
  const DETECTIVE_BEST_KEY = 'chronos_detective_best_v1';

  // Universal strict domain classifier (All | History | Science | Economics | Culture)
  window.getChronosDomain = function (ev) {
    if (!ev) return 'history';
    if (ev.domain === 'economics') return 'economics';
    if (ev.domain === 'culture') return 'culture';
    if (ev.aspect === 'science' || ev.domain === 'science' || ev.domain === 'medicine') return 'science';
    return 'history';
  };

  window.matchesChronosFilter = function (ev, filter) {
    if (!filter || filter === 'both') return true;
    return window.getChronosDomain(ev) === filter;
  };

  // Attach deep chronicles to nations & merge global + domestic events
  const nations = window.CHRONO_NATIONS || [];
  const deepChronicles = window.CHRONO_DEEP_CHRONICLES || {};
  nations.forEach(nation => {
    nation.deep = deepChronicles[nation.id] || null;
  });

  const baseEvents = (window.CHRONO_EVENTS || []).map(ev => ({ ...ev, domestic: false }));
  const seenEventIds = new Set(baseEvents.map(ev => ev.id));
  const mergedEvents = baseEvents.slice();

  Object.keys(deepChronicles).forEach(nationKey => {
    const entry = deepChronicles[nationKey];
    const nation = nations.find(n => n.id === nationKey);
    const list = (entry && Array.isArray(entry.domesticEvents)) ? entry.domesticEvents : [];
    list.forEach(ev => {
      if (!ev || !ev.id || seenEventIds.has(ev.id)) return;
      seenEventIds.add(ev.id);
      mergedEvents.push({
        ...ev,
        country: ev.country || (nation ? nation.country : ''),
        domestic: true
      });
    });
  });

  const events = mergedEvents;
  const eventLenses = window.CHRONO_EVENT_LENSES || {};
  events.forEach(ev => {
    const lens = eventLenses[ev.id];
    ev.causalChain = ev.causalChain || (lens && lens.causalChain) || null;
    ev.dailyLife = ev.dailyLife || (lens && lens.dailyLife) || null;
    if (!ev.kidSummary && lens && lens.kidSummary) ev.kidSummary = lens.kidSummary;
    if (!ev.funFact && lens && lens.funFact) ev.funFact = lens.funFact;
  });

  const nationDailyLife = window.CHRONO_NATION_DAILY_LIFE || {};
  nations.forEach(nation => {
    nation.dailyLife = Array.isArray(nationDailyLife[nation.id]) ? nationDailyLife[nation.id] : [];
  });

  const eras = window.CHRONO_ERAS || [];
  const journeys = window.CHRONO_JOURNEYS || [];
  const routes = window.CHRONO_ROUTES || [];
  const challenges = window.CHRONO_CHALLENGES || [];
  const UI = window.ChronosUI;

  // State
  let currentYear = 1500;
  let aspectFilter = 'both';
  let showEmpires = true;
  let showRoutes = true;
  let highlightedRouteId = null;
  let allEras = false;
  let kidMode = false;
  let theme = 'midnight';
  let selectedEventId = null;
  let focusedCountry = null;
  let focusedCountryCoords = null;
  let activeDrawerMode = null; // 'event' | 'region' | null
  let activeRegionState = null; // { countryName, coords, activeTab }
  let isDrawerWide = false;
  let isPlaying = false;
  let playTimer = null;
  let activeJourney = null; // { journey, stops, currentIndex }
  let savedIds = loadSaved();
  let visitedIds = loadVisited();
  let passportMeta = loadPassportMeta();
  let detectiveBest = loadDetectiveBest();

  const detectiveState = {
    active: false,
    difficulty: 'all',
    phase: 'guessing',
    cases: [],
    caseIndex: 0,
    clueLevel: 1,
    score: 0,
    streak: 0,
    lastResult: null,
    roundHistory: []
  };

  function loadVisited() {
    try {
      const raw = localStorage.getItem(PASSPORT_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function loadPassportMeta() {
    try {
      const raw = localStorage.getItem(PASSPORT_META_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return {
        visitedNations: Array.isArray(parsed.visitedNations) ? parsed.visitedNations : [],
        masteredQuizzes: Array.isArray(parsed.masteredQuizzes) ? parsed.masteredQuizzes : [],
        comparisonsRun: Number(parsed.comparisonsRun || 0),
        unlockedBadges: Array.isArray(parsed.unlockedBadges) ? parsed.unlockedBadges : []
      };
    } catch (_) {
      return { visitedNations: [], masteredQuizzes: [], comparisonsRun: 0, unlockedBadges: [] };
    }
  }

  function persistPassportMeta() {
    try { localStorage.setItem(PASSPORT_META_KEY, JSON.stringify(passportMeta)); } catch (_) {}
  }

  function loadDetectiveBest() {
    try {
      const raw = localStorage.getItem(DETECTIVE_BEST_KEY);
      const n = raw ? Number(raw) : 0;
      return Number.isFinite(n) && n > 0 ? n : 0;
    } catch (_) {
      return 0;
    }
  }

  function persistDetectiveBest() {
    try { localStorage.setItem(DETECTIVE_BEST_KEY, String(detectiveBest)); } catch (_) {}
  }

  const toastQueue = [];
  let toastTimer = null;
  let toastBusy = false;

  function flushToastQueue() {
    const toastEl = document.getElementById('stamp-toast');
    if (!toastEl) {
      toastQueue.length = 0;
      toastBusy = false;
      return;
    }
    if (!toastQueue.length) {
      toastBusy = false;
      return;
    }
    toastBusy = true;
    const msg = toastQueue.shift();
    toastEl.textContent = msg;
    toastEl.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('visible');
      setTimeout(() => flushToastQueue(), 240);
    }, 2600);
  }

  function showStampToast(message) {
    if (!message) return;
    toastQueue.push(message);
    if (!toastBusy) flushToastQueue();
  }

  function checkBadgeUnlocks(silent) {
    if (!UI.computePassportStats) return;
    const stats = UI.computePassportStats({
      visitedIds,
      visitedNations: passportMeta.visitedNations,
      masteredQuizzes: passportMeta.masteredQuizzes,
      comparisonsRun: passportMeta.comparisonsRun,
      detectiveBest
    }, nations, events);
    let changed = false;
    stats.badges.forEach(b => {
      if (b.unlocked && !passportMeta.unlockedBadges.includes(b.id)) {
        passportMeta.unlockedBadges.push(b.id);
        changed = true;
        if (!silent) {
          showStampToast(`✦ Badge Unlocked: ${b.title}`);
        }
      }
    });
    if (changed) persistPassportMeta();
  }

  function masterQuiz(quizKey, badgeTitle) {
    if (!quizKey) return;
    if (!passportMeta.masteredQuizzes.includes(quizKey)) {
      passportMeta.masteredQuizzes.push(quizKey);
      persistPassportMeta();
      showStampToast(`★ Mastery Seal Unlocked: ${badgeTitle || 'Quiz Mastered'}`);
      checkBadgeUnlocks(false);
    }
  }

  function recordStamp(id) {
    if (!id || visitedIds.includes(id)) return;
    visitedIds.push(id);
    try { localStorage.setItem(PASSPORT_KEY, JSON.stringify(visitedIds)); } catch (_) {}
    updatePassportBadge();
    checkBadgeUnlocks(false);
  }

  function updatePassportBadge() {
    const el = document.getElementById('passport-count');
    if (el) el.textContent = `${visitedIds.length}/${events.length}`;
  }

  // DOM Elements
  const canvas = document.getElementById('atlas-canvas');
  const timeSlider = document.getElementById('time-slider');
  const yearDisplay = document.getElementById('year-display');
  const eraDisplay = document.getElementById('era-display');
  const eraPillsEl = document.getElementById('era-pills');
  const densityTicksEl = document.getElementById('density-ticks');
  const btnPlay = document.getElementById('btn-play');
  const iconPlay = document.getElementById('icon-play');
  const iconPause = document.getElementById('icon-pause');
  const tooltip = document.getElementById('map-tooltip');
  const ttYear = document.getElementById('tt-year');
  const ttAspect = document.getElementById('tt-aspect');
  const ttTitle = document.getElementById('tt-title');
  const ttSummary = document.getElementById('tt-summary');
  const drawer = document.getElementById('event-drawer');
  const drawerContent = document.getElementById('drawer-content');
  const savedCountEl = document.getElementById('saved-count');
  const layerTogglesEl = document.getElementById('layer-toggles');
  const filterCountPill = document.getElementById('filter-count-pill');
  const countryFocusBar = document.getElementById('country-focus-bar');
  const cfCountryName = document.getElementById('cf-country-name');
  const cfTourBtn = document.getElementById('cf-tour-btn');
  const cfDossierBtn = document.getElementById('cf-dossier-btn');
  const cfExitBtn = document.getElementById('cf-exit-btn');
  const journeyHud = document.getElementById('journey-hud');
  const jhKicker = document.getElementById('jh-kicker');
  const jhTitle = document.getElementById('jh-title');
  const jhProgress = document.getElementById('jh-progress');
  const jhBridge = document.getElementById('jh-bridge');
  const jhPrev = document.getElementById('jh-prev');
  const jhNext = document.getElementById('jh-next');
  const jhClose = document.getElementById('jh-close');
  const jhQuizSlot = document.getElementById('jh-quiz-slot');
  const routesPanel = document.getElementById('routes-panel');
  const routesPanelList = document.getElementById('routes-panel-list');
  const btnRoutesGuide = document.getElementById('btn-routes-guide');
  const toggleRoutesBtn = document.getElementById('toggle-routes');
  const routesMasterSwitch = document.getElementById('routes-master-switch');
  const routesClearBtn = document.getElementById('routes-clear-btn');
  const routesPanelClose = document.getElementById('routes-panel-close');
  const detectiveHud = document.getElementById('detective-hud');
  const detKicker = document.getElementById('det-kicker');
  const detScoreBadge = document.getElementById('det-score-badge');
  const detBody = document.getElementById('det-body');
  const detCloseBtn = document.getElementById('det-close-btn');

  function loadSaved() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function persistSaved() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
    } catch (_) {}
    updateSavedBadge();
  }

  function updateSavedBadge() {
    if (savedIds.length > 0) {
      savedCountEl.textContent = String(savedIds.length);
      savedCountEl.style.display = 'inline-flex';
    } else {
      savedCountEl.style.display = 'none';
    }
  }

  function setDrawerWide(wide) {
    isDrawerWide = Boolean(wide);
    drawer.classList.toggle('wide', isDrawerWide);
    document.body.classList.toggle('drawer-wide', isDrawerWide);
    const btn = document.getElementById('drawer-expand-btn');
    if (btn) {
      btn.title = isDrawerWide ? 'Compact Dossier' : 'Expand Wide Dossier';
      btn.setAttribute('aria-label', btn.title);
      btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${
        isDrawerWide
          ? '<polyline points="4 14 10 14 10 20"></polyline><polyline points="20 10 14 10 14 4"></polyline><line x1="14" y1="10" x2="21" y2="3"></line><line x1="3" y1="21" x2="10" y2="14"></line>'
          : '<polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" y1="3" x2="14" y2="10"></line><line x1="3" y1="21" x2="10" y2="14"></line>'
      }</svg>`;
    }
  }

  function toggleDrawerWide() {
    setDrawerWide(!isDrawerWide);
  }

  function positionTooltip(pos) {
    const offsetX = 18;
    const offsetY = 18;
    const drawerReserve = drawer.classList.contains('open') ? (isDrawerWide ? 785 : 495) : 0;
    const maxX = window.innerWidth - 290 - drawerReserve;
    const maxY = window.innerHeight - 180;
    tooltip.style.left = Math.max(12, Math.min(pos.x + offsetX, maxX)) + 'px';
    tooltip.style.top = Math.min(pos.y + offsetY, Math.max(12, maxY)) + 'px';
    tooltip.classList.add('visible');
  }

  // Initialize Map Engine
  const map = new window.ChronosMapEngine(canvas, {
    onHoverEvent: (ev, pos) => {
      if (!ev) {
        tooltip.classList.remove('visible');
        return;
      }
      const dom = window.getChronosDomain(ev);
      const domLabels = { history: 'History', science: 'Science', economics: 'Economics', culture: 'Culture' };
      ttYear.textContent = ev.yearLabel;
      ttAspect.textContent = domLabels[dom] || 'History';
      ttAspect.className = 'tt-aspect-' + dom;
      ttTitle.textContent = ev.title;
      ttSummary.textContent = ev.summary;
      positionTooltip(pos);
    },
    onHoverCountry: (country, pos) => {
      if (!country) {
        if (!map.hoveredEventId) tooltip.classList.remove('visible');
        return;
      }
      const nation = UI.findNation ? UI.findNation(country.name) : null;
      if (!nation) {
        tooltip.classList.remove('visible');
        return;
      }
      const eraCount = (nation.deep && Array.isArray(nation.deep.eras) && nation.deep.eras.length) || 5;
      ttYear.textContent = nation.capital || 'Country';
      ttAspect.textContent = 'Deep-Dive Atlas';
      ttAspect.className = 'tt-aspect-history';
      ttTitle.textContent = nation.country;
      ttSummary.textContent = `${nation.country} · Click to Dive Deep into ${eraCount} Eras & City Chronicles`;
      positionTooltip(pos);
    },
    onSelectEvent: (ev) => {
      openEvent(ev.id, { fly: true });
    },
    onSelectRegion: (country) => {
      enterCountryFocus(country.name, country.coords, { fly: true, openDossier: true });
    },
    onDetectiveGuess: ({ coords, country }) => {
      handleDetectiveGuess({ coords, country });
    },
    onViewChange: () => {
      updateFilterCountPill();
    }
  });
  map.setEvents(events);
  if (map.setRoutes) map.setRoutes(routes);
  if (map.setShowRoutes) map.setShowRoutes(showRoutes);
  map.setYear(currentYear);

  // Build Era Quick-Jump Pills
  function renderEraPills() {
    eraPillsEl.innerHTML = eras.map(e => `
      <button class="era-pill" data-era-id="${e.id}" data-era-start="${Math.round((e.start + e.end) / 2)}" title="${e.rangeLabel}">
        ${e.shortName}
      </button>
    `).join('');

    eraPillsEl.querySelectorAll('.era-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetYear = Math.max(MIN_YEAR, Math.min(MAX_YEAR, Number(btn.getAttribute('data-era-start'))));
        stopPlay();
        setYear(targetYear);
      });
    });
  }

  // Build subtle density ticks on the timeline track (strictly filtered!)
  function renderDensityTicks() {
    const filtered = events.filter(ev => {
      if (!window.matchesChronosFilter(ev, aspectFilter)) return false;
      if (focusedCountry && !map.isEventInCountry(ev, focusedCountry)) return false;
      return true;
    });
    densityTicksEl.innerHTML = filtered.map(ev => {
      const dom = window.getChronosDomain(ev);
      const pct = Math.max(0, Math.min(100, ((ev.year - MIN_YEAR) / (MAX_YEAR - MIN_YEAR)) * 100));
      return `<span class="density-tick ${dom}" style="left:${pct.toFixed(2)}%;"></span>`;
    }).join('');
  }

  function updateFilterCountPill() {
    if (!filterCountPill) return;
    const visibleCount = events.filter(ev => map.getEventRelevance(ev) > 0.01).length;
    const labels = {
      both: 'All',
      history: 'History',
      science: 'Science',
      economics: 'Economics',
      culture: 'Culture'
    };
    const label = labels[aspectFilter] || 'All';
    filterCountPill.textContent = focusedCountry
      ? `${visibleCount} ${label} pin${visibleCount === 1 ? '' : 's'} in ${focusedCountry}`
      : `${visibleCount} ${label} pin${visibleCount === 1 ? '' : 's'}`;
  }

  function setYear(year) {
    currentYear = Math.max(MIN_YEAR, Math.min(MAX_YEAR, Math.round(year)));
    timeSlider.value = String(currentYear);
    yearDisplay.textContent = UI.formatYear(currentYear);
    const era = UI.getEraForYear(currentYear);
    eraDisplay.textContent = era.name;
    map.setYear(currentYear);
    updateFilterCountPill();

    eraPillsEl.querySelectorAll('.era-pill').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-era-id') === era.id);
    });
  }

  // Playback
  function togglePlay() {
    if (isPlaying) {
      stopPlay();
    } else {
      if (currentYear >= MAX_YEAR - 5) setYear(MIN_YEAR);
      isPlaying = true;
      btnPlay.classList.add('playing');
      iconPlay.style.display = 'none';
      iconPause.style.display = 'block';
      playTimer = setInterval(() => {
        const step = currentYear < 500 ? 18 : currentYear < 1600 ? 12 : 7;
        if (currentYear + step >= MAX_YEAR) {
          setYear(MAX_YEAR);
          stopPlay();
        } else {
          setYear(currentYear + step);
        }
      }, 95);
    }
  }

  function stopPlay() {
    if (!isPlaying) return;
    isPlaying = false;
    clearInterval(playTimer);
    playTimer = null;
    btnPlay.classList.remove('playing');
    iconPlay.style.display = 'block';
    iconPause.style.display = 'none';
  }

  // Open / Close Event & Country Drawers
  function openEvent(id, opts) {
    const ev = events.find(x => x.id === id);
    if (!ev) return;
    if (UI.hideGlossaryPopover) UI.hideGlossaryPopover();
    if (detectiveState.active && !(opts && opts.keepDetective)) {
      exitDetectiveMode();
    }
    // Ensure explicitly opened event pin is never hidden by a non-matching domain filter
    if (!window.matchesChronosFilter(ev, aspectFilter)) {
      aspectFilter = 'both';
      updateAspectButtons();
      map.setAspectFilter('both');
      renderDensityTicks();
    }
    stopPlay();
    selectedEventId = ev.id;
    activeDrawerMode = 'event';
    setDrawerWide(false);
    map.setSelectedEvent(ev.id);
    recordStamp(ev.id);

    // Sync timeline strictly on journey navigation or when outside current window
    if ((opts && opts.forceSync) || Math.abs(ev.year - currentYear) > 120) {
      setYear(ev.year);
    }

    if (opts && opts.fly) {
      const targetZoom = opts.zoom != null ? opts.zoom : Math.max(map.zoom, 2.5);
      // Slight longitude offset so pin stays clear of the right drawer
      const lonOffset = window.innerWidth > 760 ? 10 / Math.max(1, targetZoom * 0.7) : 0;
      map.flyTo(ev.coords[0] + lonOffset, ev.coords[1], targetZoom, 920);
    }

    UI.renderEventDrawer(drawerContent, ev, events, savedIds.includes(ev.id), {
      kidMode,
      isWide: isDrawerWide,
      onClose: closeDrawer,
      onToggleWide: toggleDrawerWide,
      onToggleSave: toggleSave,
      onToggleKidMode: () => {
        kidMode = !kidMode;
        openEvent(ev.id, { fly: false });
      },
      onOpenEvent: (nextId) => openEvent(nextId, { fly: true })
    });
    drawer.classList.add('open');
    document.body.classList.add('drawer-open');
    updateFilterCountPill();
  }

  function openCountryDossier(countryName, coords, tab) {
    stopPlay();
    selectedEventId = null;
    activeDrawerMode = 'region';
    activeRegionState = {
      countryName,
      coords,
      activeTab: tab || 'overview'
    };
    map.setSelectedEvent(null);

    const nation = UI.findNation ? UI.findNation(countryName) : null;
    setDrawerWide(Boolean(nation));

    UI.renderRegionDrawer(drawerContent, countryName, coords, events, {
      isWide: isDrawerWide,
      activeTab: activeRegionState.activeTab,
      aspectFilter,
      masteredQuizzes: passportMeta.masteredQuizzes,
      onMasterQuiz: (qKey, badgeTitle) => masterQuiz(qKey, badgeTitle),
      onTabChange: (t) => {
        if (activeRegionState) activeRegionState.activeTab = t;
      },
      onChangeAspectFilter: (f) => applyAspectFilter(f),
      onTourCountry: (cname) => startCountryTour(cname),
      onCompareCountry: (nid) => openCompareModal({ mode: 'countries', leftNationId: nid }),
      onToggleWide: toggleDrawerWide,
      onClose: closeDrawer,
      onOpenEvent: (id) => openEvent(id, { fly: true, zoom: Math.max(map.zoom, 3.2) })
    });
    drawer.classList.add('open');
    document.body.classList.add('drawer-open');
    updateFilterCountPill();
  }

  function enterCountryFocus(countryName, coords, opts) {
    if (detectiveState.active) exitDetectiveMode();
    setRoutesPanelOpen(false);
    const nation = UI.findNation ? UI.findNation(countryName) : null;
    const canonicalName = nation ? nation.country : countryName;
    if (activeJourney && !(activeJourney.journey.id === 'country-tour' && activeJourney.journey.country === canonicalName)) {
      endJourney();
    }
    const focusCoords = (nation ? nation.coords : coords) || null;

    if (nation && !passportMeta.visitedNations.includes(nation.id)) {
      passportMeta.visitedNations.push(nation.id);
      persistPassportMeta();
      showStampToast(`✦ Passport Stamped: ${nation.country}`);
      checkBadgeUnlocks(false);
    }

    focusedCountry = canonicalName;
    focusedCountryCoords = focusCoords;
    document.body.classList.add('country-focused');
    map.setFocusedCountry(focusedCountry, focusedCountryCoords);

    if (cfCountryName) cfCountryName.textContent = focusedCountry;
    if (countryFocusBar) countryFocusBar.classList.add('open');

    if (opts && opts.fly && focusCoords) {
      const targetZoom = opts.zoom || (nation && nation.deep && nation.deep.zoom) || 2.7;
      const lonOffset = window.innerWidth > 960 ? (18 / Math.max(1, targetZoom * 0.65)) : 0;
      map.flyTo(focusCoords[0] + lonOffset, focusCoords[1], targetZoom, 920);
    }

    renderDensityTicks();
    updateFilterCountPill();

    if (!opts || opts.openDossier !== false) {
      openCountryDossier(canonicalName, focusCoords, (opts && opts.tab) || 'overview');
    }
  }

  function exitCountryFocus() {
    if (activeJourney) {
      endJourney();
    }
    focusedCountry = null;
    focusedCountryCoords = null;
    document.body.classList.remove('country-focused');
    map.setFocusedCountry(null, null);
    if (countryFocusBar) countryFocusBar.classList.remove('open');
    closeDrawer();
    map.resetView();
    renderDensityTicks();
    updateFilterCountPill();
  }

  function closeDrawer() {
    if (UI.hideGlossaryPopover) UI.hideGlossaryPopover();
    drawer.classList.remove('open');
    document.body.classList.remove('drawer-open');
    setDrawerWide(false);
    activeDrawerMode = null;
    selectedEventId = null;
    map.setSelectedEvent(null);
    updateFilterCountPill();
  }

  function toggleSave(id) {
    const idx = savedIds.indexOf(id);
    if (idx === -1) savedIds.push(id);
    else savedIds.splice(idx, 1);
    persistSaved();

    const saveBtn = document.getElementById('drawer-save-btn');
    if (saveBtn) {
      const isSaved = savedIds.includes(id);
      saveBtn.classList.toggle('saved', isSaved);
      const svg = saveBtn.querySelector('svg');
      if (svg) svg.setAttribute('fill', isSaved ? 'currentColor' : 'none');
    }
  }

  // Modals
  function openModal(id) {
    document.getElementById(id).classList.add('open');
  }

  function closeModal(id) {
    document.getElementById(id).classList.remove('open');
    if (UI.hideGlossaryPopover) UI.hideGlossaryPopover();
  }

  function closeAllModals() {
    document.querySelectorAll('.modal-backdrop.open').forEach(m => m.classList.remove('open'));
    if (UI.hideGlossaryPopover) UI.hideGlossaryPopover();
  }

  // Guided Journeys
  function startJourney(journeyId) {
    const journey = journeys.find(j => j.id === journeyId);
    if (!journey) return;
    if (detectiveState.active) exitDetectiveMode();
    setRoutesPanelOpen(false);
    stopPlay();
    closeAllModals();

    if (focusedCountry) {
      focusedCountry = null;
      focusedCountryCoords = null;
      document.body.classList.remove('country-focused');
      map.setFocusedCountry(null, null);
      if (countryFocusBar) countryFocusBar.classList.remove('open');
      renderDensityTicks();
    }

    const stops = journey.stops
      .map(s => {
        const ev = events.find(e => e.id === s.eventId);
        return ev ? { ...ev, zoom: s.zoom, bridge: s.bridge } : null;
      })
      .filter(Boolean);

    if (!stops.length) return;

    // Make sure aspect filter reveals all stops of this curated story
    aspectFilter = 'both';
    updateAspectButtons();
    map.setAspectFilter('both');
    renderDensityTicks();

    activeJourney = { journey, stops, currentIndex: 0 };
    layerTogglesEl.style.display = 'none';
    journeyHud.classList.add('open');
    goToJourneyStop(0);
  }

  function buildWorldTourStops(filter) {
    return events
      .filter(ev => window.matchesChronosFilter(ev, filter))
      .sort((a, b) => a.year - b.year)
      .map((ev, idx) => ({
        ...ev,
        zoom: 2.3,
        bridge: idx === 0
          ? 'Welcome aboard the Chronological World Tour! Read at your own pace, then click Next Stop to travel forward in time around the world.'
          : `Step forward to ${ev.yearLabel} in ${ev.location}. Check "Meanwhile Around the World" inside the card to see what else was happening at the same time!`
      }));
  }

  function buildCountryTourStops(countryName, filter) {
    return events
      .filter(ev => map.isEventInCountry(ev, countryName) && window.matchesChronosFilter(ev, filter))
      .sort((a, b) => a.year - b.year)
      .map((ev, idx, arr) => ({
        ...ev,
        zoom: 3.4,
        bridge: idx === 0
          ? `Beginning the ${countryName} Deep-Dive Tour (${arr.length} chronological moments). Advance step by step across cities and eras.`
          : `${countryName} · ${ev.yearLabel} in ${ev.location}. Exploring ${ev.domestic ? 'a domestic milestone' : 'a global turning point'} in ${countryName}’s story.`
      }));
  }

  function startCountryTour(countryName) {
    stopPlay();
    closeAllModals();

    let stops = buildCountryTourStops(countryName, aspectFilter);
    if (!stops.length && aspectFilter !== 'both') {
      aspectFilter = 'both';
      updateAspectButtons();
      map.setAspectFilter('both');
      renderDensityTicks();
      stops = buildCountryTourStops(countryName, 'both');
    }
    if (!stops.length) return;

    activeJourney = {
      journey: { id: 'country-tour', country: countryName, title: countryName + ' Deep-Dive Tour' },
      stops,
      currentIndex: 0
    };
    layerTogglesEl.style.display = 'none';
    journeyHud.classList.add('open');
    goToJourneyStop(0);
  }

  function goToJourneyStop(index) {
    if (!activeJourney) return;
    const clamped = Math.max(0, Math.min(activeJourney.stops.length - 1, index));
    activeJourney.currentIndex = clamped;
    const stop = activeJourney.stops[clamped];

    map.setActiveJourney(activeJourney);
    setYear(stop.year);

    const modeTitle = activeJourney.journey.id === 'world-tour'
      ? 'World Tour'
      : activeJourney.journey.id === 'country-tour'
        ? activeJourney.journey.title
        : 'Guided Journey';
    jhKicker.textContent = `${modeTitle} · ${clamped + 1}/${activeJourney.stops.length} · ${stop.yearLabel}`;
    jhTitle.textContent = stop.title;
    jhBridge.textContent = stop.bridge;

    if (activeJourney.stops.length > 14) {
      const pct = ((clamped + 1) / activeJourney.stops.length) * 100;
      jhProgress.innerHTML = `<div class="jp-track"><div class="jp-fill" style="width:${pct.toFixed(1)}%;"></div></div>`;
    } else {
      jhProgress.innerHTML = activeJourney.stops.map((_, i) => `
        <span class="jp-dot ${i < clamped ? 'done' : i === clamped ? 'active' : ''}" data-jp-idx="${i}"></span>
      `).join('');
      jhProgress.querySelectorAll('.jp-dot').forEach(dot => {
        dot.addEventListener('click', () => goToJourneyStop(Number(dot.getAttribute('data-jp-idx'))));
      });
    }

    jhPrev.disabled = clamped === 0;
    jhNext.textContent = clamped === activeJourney.stops.length - 1 ? 'Finish Journey ✓' : 'Next Stop →';

    if (jhQuizSlot) {
      if (clamped === activeJourney.stops.length - 1 && UI.renderJourneyQuiz) {
        UI.renderJourneyQuiz(jhQuizSlot, activeJourney.journey.id, passportMeta.masteredQuizzes, (qKey, badgeTitle) => {
          masterQuiz(qKey, badgeTitle);
        });
      } else {
        jhQuizSlot.innerHTML = '';
      }
    }

    openEvent(stop.id, { fly: true, zoom: stop.zoom || 2.8, forceSync: true });
  }

  function endJourney() {
    activeJourney = null;
    map.setActiveJourney(null);
    if (jhQuizSlot) jhQuizSlot.innerHTML = '';
    journeyHud.classList.remove('open');
    if (!detectiveState.active) layerTogglesEl.style.display = 'flex';
  }

  function updateAspectButtons() {
    document.querySelectorAll('.aspect-btn[data-aspect]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-aspect') === aspectFilter);
    });
  }

  function applyAspectFilter(nextFilter) {
    aspectFilter = nextFilter || 'both';
    updateAspectButtons();
    map.setAspectFilter(aspectFilter);
    renderDensityTicks();

    // If an open event no longer matches the selected domain, close the event drawer cleanly
    if (selectedEventId && activeDrawerMode === 'event') {
      const openEv = events.find(x => x.id === selectedEventId);
      if (openEv && !window.matchesChronosFilter(openEv, aspectFilter)) {
        closeDrawer();
      }
    }

    // If viewing a Country Dossier, re-render/sync its event list cleanly
    if (activeDrawerMode === 'region' && drawer.classList.contains('open') && activeRegionState) {
      openCountryDossier(activeRegionState.countryName, activeRegionState.coords, activeRegionState.activeTab);
    }

    // If on World Tour or Country Tour, automatically rebuild stops for the new domain filter
    if (activeJourney && (activeJourney.journey.id === 'world-tour' || activeJourney.journey.id === 'country-tour')) {
      const prevStopId = activeJourney.stops[activeJourney.currentIndex]?.id;
      const newStops = activeJourney.journey.id === 'world-tour'
        ? buildWorldTourStops(aspectFilter)
        : buildCountryTourStops(activeJourney.journey.country, aspectFilter);

      if (!newStops.length) {
        endJourney();
      } else {
        activeJourney.stops = newStops;
        const keptIdx = prevStopId ? newStops.findIndex(s => s.id === prevStopId) : -1;
        goToJourneyStop(keptIdx !== -1 ? keptIdx : 0);
      }
    }

    updateFilterCountPill();
  }

  // Bind UI Events
  timeSlider.addEventListener('input', () => {
    stopPlay();
    setYear(Number(timeSlider.value));
  });

  btnPlay.addEventListener('click', togglePlay);

  document.querySelectorAll('.aspect-btn[data-aspect]').forEach(btn => {
    btn.addEventListener('click', () => {
      applyAspectFilter(btn.getAttribute('data-aspect'));
    });
  });

  if (cfTourBtn) {
    cfTourBtn.addEventListener('click', () => {
      if (focusedCountry) startCountryTour(focusedCountry);
    });
  }
  if (cfDossierBtn) {
    cfDossierBtn.addEventListener('click', () => {
      if (focusedCountry) {
        openCountryDossier(focusedCountry, focusedCountryCoords, (activeRegionState && activeRegionState.activeTab) || 'overview');
      }
    });
  }
  const cfCompareBtn = document.getElementById('cf-compare-btn');
  if (cfCompareBtn) {
    cfCompareBtn.addEventListener('click', () => {
      if (focusedCountry) {
        const n = UI.findNation ? UI.findNation(focusedCountry) : null;
        openCompareModal({ mode: 'countries', leftNationId: n ? n.id : null });
      }
    });
  }
  if (cfExitBtn) {
    cfExitBtn.addEventListener('click', exitCountryFocus);
  }

  // Layer toggles
  const toggleEmpiresBtn = document.getElementById('toggle-empires');
  toggleEmpiresBtn.addEventListener('click', () => {
    showEmpires = !showEmpires;
    toggleEmpiresBtn.classList.toggle('active', showEmpires);
    map.setShowEmpires(showEmpires);
  });

  function syncRoutesToggleUi() {
    if (toggleRoutesBtn) toggleRoutesBtn.classList.toggle('active', showRoutes);
    if (routesMasterSwitch) routesMasterSwitch.checked = showRoutes;
    if (routesClearBtn) routesClearBtn.disabled = !highlightedRouteId;
  }

  function renderRoutesExplorer() {
    if (!routesPanelList || !UI.renderRoutesPanel) return;
    syncRoutesToggleUi();
    UI.renderRoutesPanel(routesPanelList, routes, events, { highlightedRouteId, theme }, {
      onSelectRoute: (route) => {
        if (!showRoutes) {
          showRoutes = true;
          if (map.setShowRoutes) map.setShowRoutes(true);
        }
        highlightedRouteId = route.id;
        if (map.setHighlightedRoute) map.setHighlightedRoute(route.id);
        const startY = Number.isFinite(route.start) ? route.start : currentYear;
        const endY = Number.isFinite(route.end) ? route.end : startY;
        setYear(Math.round((startY + endY) / 2));
        const rCoords = route.coords || route.waypoints;
        if (Array.isArray(rCoords) && rCoords.length) {
          const midCoord = rCoords[Math.floor(rCoords.length / 2)];
          map.flyTo(midCoord[0], midCoord[1], 1.45, 920);
        }
        renderRoutesExplorer();
      },
      onSelectStop: (eventId) => {
        openEvent(eventId, { fly: true, forceSync: true });
      }
    });
  }

  function setRoutesPanelOpen(open) {
    if (!routesPanel) return;
    routesPanel.classList.toggle('open', open);
    if (btnRoutesGuide) btnRoutesGuide.classList.toggle('active', open);
    if (open) renderRoutesExplorer();
  }

  if (toggleRoutesBtn) {
    toggleRoutesBtn.addEventListener('click', () => {
      showRoutes = !showRoutes;
      if (map.setShowRoutes) map.setShowRoutes(showRoutes);
      syncRoutesToggleUi();
    });
  }
  if (routesMasterSwitch) {
    routesMasterSwitch.addEventListener('change', () => {
      showRoutes = Boolean(routesMasterSwitch.checked);
      if (map.setShowRoutes) map.setShowRoutes(showRoutes);
      syncRoutesToggleUi();
    });
  }
  if (btnRoutesGuide) {
    btnRoutesGuide.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !(routesPanel && routesPanel.classList.contains('open'));
      setRoutesPanelOpen(willOpen);
    });
  }
  if (routesPanelClose) {
    routesPanelClose.addEventListener('click', () => setRoutesPanelOpen(false));
  }
  if (routesClearBtn) {
    routesClearBtn.addEventListener('click', () => {
      highlightedRouteId = null;
      if (map.setHighlightedRoute) map.setHighlightedRoute(null);
      renderRoutesExplorer();
    });
  }
  document.addEventListener('click', (e) => {
    if (routesPanel && routesPanel.classList.contains('open')) {
      if (!routesPanel.contains(e.target) && (!btnRoutesGuide || !btnRoutesGuide.contains(e.target))) {
        setRoutesPanelOpen(false);
      }
    }
  });

  const toggleAllTimeBtn = document.getElementById('toggle-alltime');
  toggleAllTimeBtn.addEventListener('click', () => {
    allEras = !allEras;
    toggleAllTimeBtn.classList.toggle('active', allEras);
    map.setTimeScope(allEras ? 'all' : 'window');
    updateFilterCountPill();
  });

  const toggleThemeBtn = document.getElementById('toggle-theme');
  if (toggleThemeBtn) {
    toggleThemeBtn.addEventListener('click', () => {
      theme = theme === 'midnight' ? 'parchment' : 'midnight';
      document.body.classList.toggle('theme-parchment', theme === 'parchment');
      toggleThemeBtn.classList.toggle('active', theme === 'parchment');
      toggleThemeBtn.textContent = theme === 'parchment' ? 'Midnight Mode' : 'Parchment Mode';
      map.setTheme(theme);
      if (routesPanel && routesPanel.classList.contains('open')) renderRoutesExplorer();
    });
  }

  // Chronological World Tour (strictly respects active domain filter!)
  function startWorldTour() {
    if (detectiveState.active) exitDetectiveMode();
    setRoutesPanelOpen(false);
    stopPlay();
    closeAllModals();

    if (focusedCountry) {
      focusedCountry = null;
      focusedCountryCoords = null;
      document.body.classList.remove('country-focused');
      map.setFocusedCountry(null, null);
      if (countryFocusBar) countryFocusBar.classList.remove('open');
      renderDensityTicks();
    }

    const stops = buildWorldTourStops(aspectFilter);
    if (!stops.length) return;

    activeJourney = {
      journey: { id: 'world-tour', title: 'Chronological World Tour' },
      stops,
      currentIndex: 0
    };
    layerTogglesEl.style.display = 'none';
    journeyHud.classList.add('open');
    goToJourneyStop(0);
  }
  const btnWorldTour = document.getElementById('btn-world-tour');
  if (btnWorldTour) btnWorldTour.addEventListener('click', startWorldTour);

  // ==================== TIME DETECTIVE GLOBE CHALLENGE ====================
  function shuffleList(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function startDetectiveRound() {
    const pool = detectiveState.difficulty === 'all'
      ? challenges
      : challenges.filter(c => (c.difficulty || 'explorer').toLowerCase() === detectiveState.difficulty);
    detectiveState.cases = shuffleList(pool).slice(0, 5);
    detectiveState.caseIndex = 0;
    detectiveState.clueLevel = 1;
    detectiveState.score = 0;
    detectiveState.streak = 0;
    detectiveState.lastResult = null;
    detectiveState.roundHistory = [];
    detectiveState.phase = 'guessing';
    if (map.setDetectiveReveal) map.setDetectiveReveal(null);
    if (map.setDetectiveMode) map.setDetectiveMode(true);
    renderDetectiveHud();
  }

  function renderDetectiveHud() {
    if (!detectiveHud || !detBody || !UI.renderDetectiveCase) return;
    const total = detectiveState.cases.length;
    if (detKicker) {
      detKicker.textContent = detectiveState.phase === 'summary'
        ? 'Time Detective · Final Rank'
        : total
          ? `Time Detective · Case ${detectiveState.caseIndex + 1} of ${total}`
          : 'Time Detective';
    }
    if (detScoreBadge) {
      detScoreBadge.textContent = `Score: ${detectiveState.score} · 🔥 ${detectiveState.streak}`;
    }
    document.querySelectorAll('.det-diff-pill[data-det-diff]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-det-diff') === detectiveState.difficulty);
    });

    const currentCase = detectiveState.cases[detectiveState.caseIndex] || null;
    UI.renderDetectiveCase(detBody, {
      phase: detectiveState.phase,
      caseIndex: detectiveState.caseIndex,
      totalCases: total,
      currentCase,
      clueLevel: detectiveState.clueLevel,
      score: detectiveState.score,
      streak: detectiveState.streak,
      bestScore: detectiveBest,
      lastResult: detectiveState.lastResult,
      roundHistory: detectiveState.roundHistory
    }, events, {
      onRevealClue: (lvl) => {
        if (detectiveState.phase !== 'guessing') return;
        detectiveState.clueLevel = Math.max(detectiveState.clueLevel, lvl);
        renderDetectiveHud();
      },
      onReadStory: (evId) => {
        openEvent(evId, { fly: false, keepDetective: true });
      },
      onNextCase: () => {
        if (detectiveState.caseIndex + 1 < detectiveState.cases.length) {
          detectiveState.caseIndex++;
          detectiveState.clueLevel = 1;
          detectiveState.lastResult = null;
          detectiveState.phase = 'guessing';
          if (map.setDetectiveReveal) map.setDetectiveReveal(null);
          if (map.setDetectiveMode) map.setDetectiveMode(true);
          closeDrawer();
        } else {
          detectiveState.phase = 'summary';
          if (map.setDetectiveReveal) map.setDetectiveReveal(null);
          closeDrawer();
        }
        renderDetectiveHud();
      },
      onNewRound: () => {
        closeDrawer();
        startDetectiveRound();
      }
    });
  }

  function enterDetectiveMode() {
    stopPlay();
    closeAllModals();
    closeDrawer();
    setRoutesPanelOpen(false);
    if (activeJourney) endJourney();
    if (focusedCountry) {
      focusedCountry = null;
      focusedCountryCoords = null;
      map.setFocusedCountry(null, null);
      if (countryFocusBar) countryFocusBar.classList.remove('open');
      renderDensityTicks();
    }

    detectiveState.active = true;
    document.body.classList.add('detective-active');
    layerTogglesEl.style.display = 'none';
    if (detectiveHud) detectiveHud.classList.add('open');
    startDetectiveRound();
  }

  function exitDetectiveMode() {
    if (!detectiveState.active) return;
    detectiveState.active = false;
    document.body.classList.remove('detective-active');
    if (map.setDetectiveMode) map.setDetectiveMode(false);
    if (map.setDetectiveReveal) map.setDetectiveReveal(null);
    if (detectiveHud) detectiveHud.classList.remove('open');
    layerTogglesEl.style.display = 'flex';
  }

  function handleDetectiveGuess({ coords, country }) {
    if (!detectiveState.active || detectiveState.phase !== 'guessing') return;
    const currentCase = detectiveState.cases[detectiveState.caseIndex];
    if (!currentCase || !coords) return;

    const targetEv = currentCase.targetEventId ? events.find(e => e.id === currentCase.targetEventId) : null;
    const targetCoords = currentCase.coords || (targetEv && targetEv.coords);
    if (!targetCoords) return;

    const targetCountry = currentCase.country || (targetEv && targetEv.country) || '';
    const distanceKm = Math.round(d3.geoDistance(coords, targetCoords) * 6371);
    const gNation = country && UI.findNation ? UI.findNation(country) : null;
    const tNation = targetCountry && UI.findNation ? UI.findNation(targetCountry) : null;
    const exactCountryMatch = Boolean(
      (country && targetCountry && country.toLowerCase() === targetCountry.toLowerCase()) ||
      (gNation && tNation && gNation.id === tNation.id)
    );

    const maxPts = detectiveState.clueLevel === 1 ? 300 : detectiveState.clueLevel === 2 ? 225 : 150;
    let tierKey = 'off';
    let tierLabel = 'Off Course';
    let points = 25;

    if (distanceKm <= 400 || (exactCountryMatch && distanceKm <= 900)) {
      tierKey = 'bullseye';
      tierLabel = 'Bullseye!';
      points = maxPts;
      detectiveState.streak += 1;
    } else if (distanceKm <= 1300 || exactCountryMatch) {
      tierKey = 'great';
      tierLabel = 'Great Shot!';
      points = Math.round(maxPts * 0.7);
      detectiveState.streak += 1;
    } else if (distanceKm <= 2600) {
      tierKey = 'close';
      tierLabel = 'Close Region!';
      points = Math.round(maxPts * 0.4);
    } else {
      detectiveState.streak = 0;
    }

    detectiveState.score += points;
    if (detectiveState.score > detectiveBest) {
      detectiveBest = detectiveState.score;
      persistDetectiveBest();
    }

    if (currentCase.targetEventId) {
      recordStamp(currentCase.targetEventId);
    }
    checkBadgeUnlocks(false);

    if (map.setDetectiveReveal) {
      map.setDetectiveReveal({
        guessCoords: coords,
        targetCoords,
        distanceKm,
        title: targetEv ? targetEv.title : targetCountry
      });
    }

    let flyTarget = targetCoords;
    const toRad = Math.PI / 180;
    const lon1 = coords[0] * toRad;
    const lat1 = coords[1] * toRad;
    const lon2 = targetCoords[0] * toRad;
    const lat2 = targetCoords[1] * toRad;
    const x = Math.cos(lat1) * Math.cos(lon1) + Math.cos(lat2) * Math.cos(lon2);
    const y = Math.cos(lat1) * Math.sin(lon1) + Math.cos(lat2) * Math.sin(lon2);
    const z = Math.sin(lat1) + Math.sin(lat2);
    const hyp = Math.sqrt(x * x + y * y);
    if (distanceKm <= 9500 && (hyp > 1e-4 || Math.abs(z) > 1e-4)) {
      flyTarget = [Math.atan2(y, x) / toRad, Math.atan2(z, hyp) / toRad];
    }
    const revealZoom = distanceKm > 7000 ? 0.96 : distanceKm > 3000 ? 1.25 : distanceKm > 1100 ? 1.75 : 2.3;
    map.flyTo(flyTarget[0], flyTarget[1], revealZoom, 880);

    detectiveState.lastResult = { tierKey, tierLabel, points, distanceKm };
    detectiveState.roundHistory.push({
      title: targetEv ? targetEv.title : targetCountry,
      tierKey,
      points,
      distanceKm
    });
    detectiveState.phase = 'solved';
    renderDetectiveHud();
  }

  const btnDetective = document.getElementById('btn-detective');
  if (btnDetective) {
    btnDetective.addEventListener('click', () => {
      if (detectiveState.active) exitDetectiveMode();
      else enterDetectiveMode();
    });
  }
  if (detCloseBtn) detCloseBtn.addEventListener('click', exitDetectiveMode);
  document.querySelectorAll('.det-diff-pill[data-det-diff]').forEach(btn => {
    btn.addEventListener('click', () => {
      detectiveState.difficulty = btn.getAttribute('data-det-diff') || 'all';
      if (detectiveState.active) startDetectiveRound();
    });
  });

  // Projection & Zoom controls
  const btnGlobe = document.getElementById('btn-mode-globe');
  const btnFlat = document.getElementById('btn-mode-flat');
  btnGlobe.addEventListener('click', () => {
    btnGlobe.classList.add('active');
    btnFlat.classList.remove('active');
    map.setMode('globe');
  });
  btnFlat.addEventListener('click', () => {
    btnFlat.classList.add('active');
    btnGlobe.classList.remove('active');
    map.setMode('flat');
  });

  document.getElementById('btn-zoom-in').addEventListener('click', () => map.zoomBy(1.3));
  document.getElementById('btn-zoom-out').addEventListener('click', () => map.zoomBy(0.77));
  document.getElementById('btn-reset').addEventListener('click', () => map.resetView());

  // Journeys modal
  UI.renderJourneysGrid(document.getElementById('journeys-grid'), journeys, startJourney);
  document.getElementById('btn-journeys').addEventListener('click', () => openModal('modal-journeys'));

  // Countries modal (national formation profiles & deep-dive entry)
  function openNation(nationId) {
    const n = nations.find(x => x.id === nationId);
    if (!n) return;
    closeAllModals();
    enterCountryFocus(n.country, n.coords, { fly: true, zoom: (n.deep && n.deep.zoom) || 2.7, openDossier: true });
  }
  UI.renderNationsGrid(document.getElementById('nations-grid'), nations, openNation);
  const btnNations = document.getElementById('btn-nations');
  if (btnNations) btnNations.addEventListener('click', () => openModal('modal-nations'));

  jhPrev.addEventListener('click', () => {
    if (activeJourney && activeJourney.currentIndex > 0) goToJourneyStop(activeJourney.currentIndex - 1);
  });
  jhNext.addEventListener('click', () => {
    if (!activeJourney) return;
    if (activeJourney.currentIndex >= activeJourney.stops.length - 1) {
      const wasCountryTour = activeJourney.journey.id === 'country-tour';
      endJourney();
      closeDrawer();
      if (!wasCountryTour) map.resetView();
    } else {
      goToJourneyStop(activeJourney.currentIndex + 1);
    }
  });
  jhClose.addEventListener('click', endJourney);

  // Search modal (events + countries + guided journeys!)
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');
  function renderSearch() {
    UI.renderSearchResults(searchResults, searchInput.value, events, (id) => {
      closeModal('modal-search');
      openEvent(id, { fly: true });
    }, {
      onSelectNation: (nid) => openNation(nid),
      onSelectJourney: (jid) => startJourney(jid)
    });
  }
  function openSearch() {
    openModal('modal-search');
    renderSearch();
    setTimeout(() => searchInput.focus(), 60);
  }
  document.getElementById('btn-search').addEventListener('click', openSearch);
  searchInput.addEventListener('input', renderSearch);
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const first = searchResults.querySelector('button');
      if (first) first.click();
    }
  });

  // Clickable Explorer Passport pill -> Dedicated Illustrated Stamp Book Modal
  function openPassportModal() {
    closeAllModals();
    const bodyEl = document.getElementById('passport-body');
    if (bodyEl && UI.renderPassportModal) {
      UI.renderPassportModal(bodyEl, {
        visitedIds,
        visitedNations: passportMeta.visitedNations,
        masteredQuizzes: passportMeta.masteredQuizzes,
        comparisonsRun: passportMeta.comparisonsRun,
        detectiveBest
      }, nations, events, {
        onOpenNation: (nid) => openNation(nid),
        onOpenEvent: (evId) => {
          closeModal('modal-passport');
          openEvent(evId, { fly: true });
        }
      });
    }
    openModal('modal-passport');
  }

  const passportPill = document.getElementById('passport-pill');
  if (passportPill) {
    passportPill.addEventListener('click', openPassportModal);
  }

  // Compare Two Worlds modal
  const comparisonsData = window.CHRONO_COMPARISONS || {};
  const defaultPreset = (comparisonsData.nationPresets && comparisonsData.nationPresets[0]) || null;
  const defaultSnapshot = (comparisonsData.eraSnapshots && comparisonsData.eraSnapshots[0]) || null;
  const compareState = {
    mode: 'countries',
    leftNationId: (defaultPreset && defaultPreset.left) || (nations[0] && nations[0].id) || '',
    rightNationId: (defaultPreset && defaultPreset.right) || (nations[1] && nations[1].id) || '',
    period: 'all',
    snapshotId: (defaultSnapshot && defaultSnapshot.id) || ''
  };

  function pickSmartPartner(nationId) {
    const presets = (window.CHRONO_COMPARISONS && window.CHRONO_COMPARISONS.nationPresets) || [];
    for (let i = 0; i < presets.length; i++) {
      if (presets[i].left === nationId && presets[i].right !== nationId) return presets[i].right;
      if (presets[i].right === nationId && presets[i].left !== nationId) return presets[i].left;
    }
    const fallbacks = ['united-kingdom', 'japan', 'united-states', 'china', 'india'];
    for (let i = 0; i < fallbacks.length; i++) {
      const f = nations.find(n => n.id === fallbacks[i] && n.id !== nationId);
      if (f) return f.id;
    }
    const other = nations.find(n => n.id !== nationId);
    return other ? other.id : nationId;
  }

  function renderCompare() {
    const bodyEl = document.getElementById('compare-body');
    if (!bodyEl || !UI.renderCompareModal) return;
    document.querySelectorAll('.compare-mode-btn[data-compare-mode]').forEach(btn => {
      const active = btn.getAttribute('data-compare-mode') === compareState.mode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    UI.renderCompareModal(bodyEl, compareState, nations, events, {
      isEventInCountry: (ev, countryName) => map.isEventInCountry(ev, countryName),
      onStateChange: (patch) => {
        Object.assign(compareState, patch);
        renderCompare();
      },
      onOpenNation: (nid) => openNation(nid),
      onOpenEvent: (evId) => {
        closeAllModals();
        openEvent(evId, { fly: true });
      }
    });
  }

  function openCompareModal(opts) {
    if (opts && opts.mode) compareState.mode = opts.mode;
    if (opts && opts.leftNationId) {
      compareState.leftNationId = opts.leftNationId;
      if (!opts.rightNationId && compareState.rightNationId === opts.leftNationId) {
        compareState.rightNationId = pickSmartPartner(opts.leftNationId);
      } else if (!opts.rightNationId) {
        compareState.rightNationId = pickSmartPartner(opts.leftNationId);
      }
    }
    if (opts && opts.rightNationId) compareState.rightNationId = opts.rightNationId;
    if (opts && opts.snapshotId) compareState.snapshotId = opts.snapshotId;
    passportMeta.comparisonsRun = (passportMeta.comparisonsRun || 0) + 1;
    persistPassportMeta();
    checkBadgeUnlocks(false);
    closeAllModals();
    renderCompare();
    openModal('modal-compare');
  }

  const btnCompare = document.getElementById('btn-compare');
  if (btnCompare) {
    btnCompare.addEventListener('click', () => {
      if (focusedCountry) {
        const n = UI.findNation ? UI.findNation(focusedCountry) : null;
        if (n) {
          openCompareModal({ mode: 'countries', leftNationId: n.id });
          return;
        }
      }
      openCompareModal();
    });
  }
  document.querySelectorAll('.compare-mode-btn[data-compare-mode]').forEach(btn => {
    btn.addEventListener('click', () => {
      compareState.mode = btn.getAttribute('data-compare-mode');
      renderCompare();
    });
  });

  // Plain-English Glossary modal
  const glossarySearchInput = document.getElementById('glossary-search-input');
  const glossaryCatPills = document.getElementById('glossary-category-pills');
  const glossaryResults = document.getElementById('glossary-results');
  const glossaryState = { query: '', category: 'All' };

  function renderGlossary() {
    if (!glossaryResults || !UI.renderGlossaryModal) return;
    UI.renderGlossaryModal(glossaryResults, glossaryState);
  }

  const btnGlossary = document.getElementById('btn-glossary');
  if (btnGlossary) {
    btnGlossary.addEventListener('click', () => {
      closeAllModals();
      renderGlossary();
      openModal('modal-glossary');
      if (glossarySearchInput) setTimeout(() => glossarySearchInput.focus(), 60);
    });
  }
  if (glossarySearchInput) {
    glossarySearchInput.addEventListener('input', () => {
      glossaryState.query = glossarySearchInput.value;
      renderGlossary();
    });
  }
  if (glossaryCatPills) {
    glossaryCatPills.querySelectorAll('[data-glossary-cat]').forEach(btn => {
      btn.addEventListener('click', () => {
        glossaryState.category = btn.getAttribute('data-glossary-cat') || 'All';
        glossaryCatPills.querySelectorAll('[data-glossary-cat]').forEach(b => {
          b.classList.toggle('active', b === btn);
        });
        renderGlossary();
      });
    });
  }

  // Saved reading list modal
  document.getElementById('btn-saved').addEventListener('click', () => {
    document.getElementById('mv-title').textContent = 'Saved Reading List';
    UI.renderSavedModal(document.getElementById('saved-body'), savedIds, events, {
      onOpenEvent: (id) => {
        closeModal('modal-saved');
        openEvent(id, { fly: true });
      }
    });
    openModal('modal-saved');
  });

  // Close buttons & backdrop clicks
  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => closeModal(btn.getAttribute('data-close-modal')));
  });
  document.querySelectorAll('.modal-backdrop').forEach(bd => {
    bd.addEventListener('click', (e) => {
      if (e.target === bd) bd.classList.remove('open');
    });
  });

  // Keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearch();
    } else if (e.key === 'Escape') {
      if (UI.hideGlossaryPopover && UI.hideGlossaryPopover()) return;
      if (routesPanel && routesPanel.classList.contains('open')) { setRoutesPanelOpen(false); return; }
      if (document.querySelector('.modal-backdrop.open')) closeAllModals();
      else if (drawer.classList.contains('open')) closeDrawer();
      else if (detectiveState.active) exitDetectiveMode();
      else if (focusedCountry) exitCountryFocus();
    } else if (activeJourney && !document.querySelector('.modal-backdrop.open') && document.activeElement?.tagName !== 'INPUT') {
      if (e.key === 'ArrowRight') jhNext.click();
      else if (e.key === 'ArrowLeft' && !jhPrev.disabled) jhPrev.click();
    }
  });

  // Initial render
  if (UI.initGlossaryPopover) UI.initGlossaryPopover();
  renderEraPills();
  renderDensityTicks();
  updateSavedBadge();
  updatePassportBadge();
  syncRoutesToggleUi();
  checkBadgeUnlocks(true);
  setYear(1500);
  updateFilterCountPill();
})();
