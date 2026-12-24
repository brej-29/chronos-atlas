/**
 * Chronos Atlas — Dual-Mode Interactive Map Engine
 * Renders Natural Earth (2D) & Orthographic (3D Globe) on HiDPI HTML5 Canvas
 * using bundled d3-geo + topojson-client + Natural Earth 110m geometry.
 */
(function () {
  'use strict';

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function lerpAngle(a, b, t) {
    let diff = ((b - a + 540) % 360) - 180;
    return a + diff * t;
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function normalizeLon(lon) {
    return ((lon + 540) % 360) - 180;
  }

  const COUNTRY_ALIAS_MAP = {
    'united states of america': 'united states',
    'usa': 'united states',
    'us': 'united states',
    'america': 'united states',
    'korea': 'south korea',
    'republic of korea': 'south korea',
    'joseon': 'south korea',
    'uk': 'united kingdom',
    'britain': 'united kingdom',
    'great britain': 'united kingdom',
    'england': 'united kingdom',
    'scotland': 'united kingdom',
    'wales': 'united kingdom',
    'russian federation': 'russia',
    'soviet union': 'russia',
    'ussr': 'russia',
    'islamic republic of iran': 'iran',
    'persia': 'iran',
    'türkiye': 'turkey',
    'turkiye': 'turkey',
    'anatolia': 'turkey',
    'uae': 'united arab emirates',
    'emirates': 'united arab emirates',
    'state of palestine': 'palestine',
    'levant': 'palestine',
    'republic of china': 'taiwan',
    'roc': 'taiwan',
    'formosa': 'taiwan',
    "people's republic of china": 'china',
    'prc': 'china',
    'republic of india': 'india',
    'bharat': 'india',
    'arab republic of egypt': 'egypt',
    'commonwealth of australia': 'australia',
    'dominion of canada': 'canada',
    'republic of cuba': 'cuba',
    'republic of singapore': 'singapore',
    'méxico': 'mexico',
    'españa': 'spain',
    'italia': 'italy',
    'deutschland': 'germany',
    'polska': 'poland',
    'holland': 'netherlands',
    'dutch republic': 'netherlands',
    'hellas': 'greece',
    'aotearoa': 'new zealand',
    'nz': 'new zealand',
    'mesopotamia': 'iraq',
    'republic of iraq': 'iraq',
    'nippon': 'japan',
    'nihon': 'japan',
    'malaya': 'malaysia'
  };

  function canonicalCountry(name) {
    const lower = String(name || '').toLowerCase().trim();
    if (!lower) return '';
    return COUNTRY_ALIAS_MAP[lower] || lower;
  }

  function drawRoundedRectPath(ctx, x, y, size, radius) {
    const half = size / 2;
    const left = x - half;
    const top = y - half;
    const r = Math.min(radius, half);
    ctx.beginPath();
    ctx.moveTo(left + r, top);
    ctx.lineTo(left + size - r, top);
    ctx.quadraticCurveTo(left + size, top, left + size, top + r);
    ctx.lineTo(left + size, top + size - r);
    ctx.quadraticCurveTo(left + size, top + size, left + size - r, top + size);
    ctx.lineTo(left + r, top + size);
    ctx.quadraticCurveTo(left, top + size, left, top + size - r);
    ctx.lineTo(left, top + r);
    ctx.quadraticCurveTo(left, top, left + r, top);
    ctx.closePath();
  }

  function drawHexagonPath(ctx, x, y, r) {
    ctx.beginPath();
    for (let k = 0; k < 6; k++) {
      const ang = (Math.PI / 6) + k * (Math.PI / 3);
      const px = x + Math.cos(ang) * r;
      const py = y + Math.sin(ang) * r;
      if (k === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
  }

  class MapEngine {
    constructor(canvas, callbacks) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.cb = callbacks || {};

      // Geometry
      const topo = window.WORLD_ATLAS;
      this.countries = topojson.feature(topo, topo.objects.countries);
      this.land = topojson.feature(topo, topo.objects.land);
      this.borders = topojson.mesh(topo, topo.objects.countries, (a, b) => a !== b);
      this.graticule = d3.geoGraticule().step([20, 20])();

      // View state
      this.mode = 'globe'; // 'globe' | 'flat'
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);

      // Camera: lon/lat center + zoom multiplier
      this.lon = 24;
      this.lat = 28;
      this.zoom = 1.15;

      // Data & filters
      this.events = [];
      this.empires = window.CHRONO_EMPIRES || [];
      this.routes = [];
      this.showRoutes = true;
      this.highlightedRouteId = null;
      this.routePhase = 0;
      this.detectiveMode = false;
      this.detectiveReveal = null; // { guessCoords: [lon, lat], targetCoords: [lon, lat], distanceKm: number, title: string } | null
      this.currentYear = 1500;
      this.showEmpires = true;
      this.aspectFilter = 'both'; // 'both' | 'history' | 'science' | 'economics' | 'culture'
      this.theme = 'midnight'; // 'midnight' | 'parchment'
      this.timeScope = 'window'; // 'window' | 'all'
      this.selectedEventId = null;
      this.hoveredEventId = null;
      this.activeJourney = null; // { stops: [...events], currentIndex }
      this.focusedCountry = null;
      this.focusedCountryCoords = null;
      this.focusedCountryFeature = null;
      this.hoveredCountryFeature = null;
      this.hoveredCountryName = null;

      // Interaction
      this.isDragging = false;
      this.dragMoved = false;
      this.dragStart = { x: 0, y: 0, lon: 0, lat: 0 };
      this.pointerPos = { x: 0, y: 0 };
      this.touchDist = null;
      this.renderedPins = [];

      // Camera animation
      this.anim = null;
      this.pulsePhase = 0;
      this.rafId = null;

      // Subtle deterministic starfield for globe mode
      this.stars = [];
      for (let i = 0; i < 160; i++) {
        const s1 = Math.sin(i * 127.1 + 311.7) * 43758.5453;
        const s2 = Math.sin(i * 269.5 + 183.3) * 43758.5453;
        const s3 = Math.sin(i * 419.2 + 71.9) * 43758.5453;
        this.stars.push({
          x: s1 - Math.floor(s1),
          y: s2 - Math.floor(s2),
          r: 0.4 + (s3 - Math.floor(s3)) * 1.1,
          a: 0.16 + (s3 - Math.floor(s3)) * 0.35
        });
      }

      this.resize();
      this.bindEvents();
      this.startLoop();
    }

    setEvents(events) {
      this.events = events;
    }

    setMode(mode) {
      if (this.mode === mode) return;
      this.mode = mode;
      this.render();
    }

    setYear(year) {
      this.currentYear = year;
    }

    setAspectFilter(aspect) {
      this.aspectFilter = aspect;
    }

    setTheme(theme) {
      this.theme = theme === 'parchment' ? 'parchment' : 'midnight';
    }

    setTimeScope(scope) {
      this.timeScope = scope;
    }

    setShowEmpires(show) {
      this.showEmpires = show;
    }

    setRoutes(routes) {
      this.routes = Array.isArray(routes) ? routes : [];
    }

    setShowRoutes(show) {
      this.showRoutes = Boolean(show);
    }

    setHighlightedRoute(id) {
      this.highlightedRouteId = id || null;
    }

    setDetectiveMode(active) {
      this.detectiveMode = Boolean(active);
      if (!active) this.detectiveReveal = null;
      this.hoveredEventId = null;
      this.canvas.style.cursor = active ? 'crosshair' : 'grab';
    }

    setDetectiveReveal(reveal) {
      this.detectiveReveal = reveal || null;
      if (this.detectiveMode) {
        this.canvas.style.cursor = this.detectiveReveal ? 'grab' : 'crosshair';
      }
    }

    setSelectedEvent(id) {
      this.selectedEventId = id;
    }

    setActiveJourney(journeyState) {
      this.activeJourney = journeyState;
    }

    setFocusedCountry(countryName, fallbackCoords) {
      this.focusedCountry = countryName || null;
      this.focusedCountryCoords = fallbackCoords || null;
      this.focusedCountryFeature = null;
      if (countryName && this.countries && this.countries.features) {
        const target = canonicalCountry(countryName);
        for (let i = 0; i < this.countries.features.length; i++) {
          const f = this.countries.features[i];
          const fname = canonicalCountry(f.properties && f.properties.name);
          if (fname && fname === target) {
            this.focusedCountryFeature = f;
            break;
          }
        }
      }
      if (this.cb.onViewChange) this.cb.onViewChange();
    }

    isCuratedNation(countryName) {
      const target = canonicalCountry(countryName);
      if (!target) return false;
      const nations = window.CHRONO_NATIONS || [];
      return nations.some(n => canonicalCountry(n.country) === target || (n.aliases || []).some(a => canonicalCountry(a) === target));
    }

    isEventInCountry(ev, countryName) {
      if (!ev || !ev.country || !countryName) return false;
      return canonicalCountry(ev.country) === canonicalCountry(countryName);
    }

    flyTo(lon, lat, zoom, duration) {
      const targetZoom = clamp(zoom != null ? zoom : this.zoom, 0.72, 6.5);
      const start = { lon: this.lon, lat: this.lat, zoom: this.zoom };
      const end = { lon: normalizeLon(lon), lat: clamp(lat, -72, 72), zoom: targetZoom };
      this.anim = {
        start,
        end,
        startTime: performance.now(),
        duration: duration != null ? duration : 900
      };
    }

    zoomBy(factor) {
      const target = clamp(this.zoom * factor, 0.72, 6.5);
      this.flyTo(this.lon, this.lat, target, 260);
    }

    resetView() {
      this.flyTo(22, 26, this.mode === 'globe' ? 1.12 : 1.08, 700);
    }

    resize() {
      const rect = this.canvas.parentElement.getBoundingClientRect();
      this.width = Math.max(320, rect.width || window.innerWidth);
      this.height = Math.max(320, rect.height || window.innerHeight);
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = Math.floor(this.width * this.dpr);
      this.canvas.height = Math.floor(this.height * this.dpr);
      this.canvas.style.width = this.width + 'px';
      this.canvas.style.height = this.height + 'px';
    }

    buildProjection() {
      if (this.mode === 'globe') {
        const baseScale = Math.min(this.width, this.height) * 0.37;
        return d3.geoOrthographic()
          .scale(baseScale * this.zoom)
          .translate([this.width / 2, this.height / 2 - 14])
          .rotate([-this.lon, -this.lat, 0])
          .clipAngle(90);
      }
      const baseScale = Math.min(this.width / 5.4, this.height / 2.85);
      const flat = d3.geoNaturalEarth1()
        .scale(baseScale * this.zoom)
        .translate([this.width / 2, this.height / 2 - 14])
        .rotate([-this.lon, 0, 0]);
      // True 2D vertical panning: shift translate Y so flying to NZ/Australia/Canada centers properly
      const centerPt = flat([this.lon, this.lat]);
      if (centerPt) {
        const dy = (this.height / 2 - 14) - centerPt[1];
        flat.translate([this.width / 2, (this.height / 2 - 14) + dy]);
      }
      return flat;
    }

    isPointVisible(coords, projection) {
      if (this.mode === 'globe') {
        const dist = d3.geoDistance(coords, [this.lon, this.lat]);
        if (dist > Math.PI / 2 - 0.02) return false;
      }
      const pt = projection(coords);
      if (!pt) return false;
      return pt[0] >= -40 && pt[0] <= this.width + 40 && pt[1] >= -40 && pt[1] <= this.height + 40;
    }

    getEmpireOpacity(emp) {
      if (this.yearDistanceToSpan(this.currentYear, emp.start, emp.end) === 0) {
        return 1;
      }
      const dist = this.yearDistanceToSpan(this.currentYear, emp.start, emp.end);
      const fade = 90;
      if (dist < fade) return Math.pow(1 - dist / fade, 1.4);
      return 0;
    }

    yearDistanceToSpan(year, start, end) {
      if (year >= start && year <= end) return 0;
      return Math.min(Math.abs(year - start), Math.abs(year - end));
    }

    getRouteOpacity(route) {
      if (this.detectiveMode) return 0;
      if (!route) return 0;
      if (this.highlightedRouteId === route.id) return 1;
      if (this.aspectFilter !== 'both' && route.domain && route.domain !== this.aspectFilter) {
        return 0;
      }
      if (this.timeScope === 'all') {
        return this.highlightedRouteId ? 0.28 : 0.78;
      }
      const dist = this.yearDistanceToSpan(this.currentYear, route.start, route.end);
      let baseAlpha = 0;
      if (dist === 0) {
        baseAlpha = 0.85;
      } else {
        const fade = 160;
        if (dist < fade) {
          baseAlpha = 0.85 * Math.pow(1 - dist / fade, 1.35);
        }
      }
      return this.highlightedRouteId ? Math.min(baseAlpha, 0.28) : baseAlpha;
    }

    getEventRelevance(ev) {
      // 1. STRICT FILTERING RULE FIRST (before selectedEventId, activeJourney, or timeScope)
      const matchesFilter = window.matchesChronosFilter
        ? window.matchesChronosFilter(ev, this.aspectFilter)
        : (this.aspectFilter === 'both' || ev.aspect === this.aspectFilter || ev.domain === this.aspectFilter);
      if (!matchesFilter) return 0;

      // 2. Country Focus Mode: highlight all eras inside focusedCountry, dim outside
      if (this.focusedCountry) {
        if (this.isEventInCountry(ev, this.focusedCountry)) {
          return this.selectedEventId === ev.id ? 1.28 : 1.18;
        }
        return ev.domestic ? 0 : 0.12;
      }

      // 3. World View: domestic events show when zoomed in OR when Economics/Culture is active
      const isJourneyStop = this.activeJourney && this.activeJourney.stops.some(s => s.id === ev.id);
      if (ev.domestic && this.zoom < 1.95 && this.aspectFilter !== 'economics' && this.aspectFilter !== 'culture') {
        if (this.selectedEventId !== ev.id && !isJourneyStop) {
          return 0;
        }
      }

      if (this.selectedEventId === ev.id) return 1.25;
      if (this.activeJourney) {
        const idx = this.activeJourney.stops.findIndex(s => s.id === ev.id);
        if (idx !== -1) {
          if (this.activeJourney.stops.length > 14) {
            return Math.abs(idx - this.activeJourney.currentIndex) <= 3 ? 1.15 : 0.18;
          }
          return 1.25;
        }
      }

      if (this.timeScope === 'all') return 0.92;

      // Adaptive window: wider in antiquity, narrower in modern era
      const windowHalf = this.currentYear < 0 ? 320
        : this.currentYear < 1300 ? 220
        : this.currentYear < 1800 ? 150
        : 95;
      const d = Math.abs(ev.year - this.currentYear);

      // Specific domain filters never leave an empty globe: out-of-era pins stay softly clickable
      if (this.aspectFilter !== 'both') {
        return d <= windowHalf ? 1.0 : 0.58;
      }

      if (d <= windowHalf) return 1;
      if (d <= windowHalf * 2.1) {
        return 0.22 + 0.55 * (1 - (d - windowHalf) / (windowHalf * 1.1));
      }
      return 0;
    }

    startLoop() {
      const tick = (now) => {
        if (this.anim) {
          const prevZoom = this.zoom;
          const elapsed = now - this.anim.startTime;
          const t = clamp(elapsed / this.anim.duration, 0, 1);
          const e = easeInOutCubic(t);
          this.lon = lerpAngle(this.anim.start.lon, this.anim.end.lon, e);
          this.lat = lerp(this.anim.start.lat, this.anim.end.lat, e);
          this.zoom = lerp(this.anim.start.zoom, this.anim.end.zoom, e);
          if (t >= 1) {
            this.anim = null;
            if (this.cb.onViewChange) this.cb.onViewChange();
          } else if ((prevZoom < 1.95 && this.zoom >= 1.95) || (prevZoom >= 1.95 && this.zoom < 1.95)) {
            if (this.cb.onViewChange) this.cb.onViewChange();
          }
        }
        this.pulsePhase = (now * 0.0016) % 1;
        this.routePhase = (now * 0.028) % 1000;
        this.render();
        this.rafId = requestAnimationFrame(tick);
      };
      this.rafId = requestAnimationFrame(tick);
    }

    render() {
      const ctx = this.ctx;
      const w = this.width;
      const h = this.height;
      ctx.save();
      ctx.scale(this.dpr, this.dpr);

      const isParchment = this.theme === 'parchment';

      // Background gradient (Midnight Observatory vs Warm Daylight Parchment)
      const bg = ctx.createRadialGradient(w * 0.5, h * 0.44, 40, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
      if (isParchment) {
        bg.addColorStop(0, '#efe6d0');
        bg.addColorStop(0.6, '#e2d4b5');
        bg.addColorStop(1, '#cfc09e');
      } else {
        bg.addColorStop(0, '#132030');
        bg.addColorStop(0.55, '#0B131E');
        bg.addColorStop(1, '#060A10');
      }
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Subtle starfield in midnight globe mode
      if (this.mode === 'globe' && !isParchment) {
        for (let i = 0; i < this.stars.length; i++) {
          const st = this.stars[i];
          ctx.fillStyle = `rgba(226, 234, 245, ${st.a})`;
          ctx.beginPath();
          ctx.arc(st.x * w, st.y * h, st.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const projection = this.buildProjection();
      const path = d3.geoPath(projection, ctx);

      // Globe atmospheric halo & sphere fill
      if (this.mode === 'globe') {
        const cx = w / 2;
        const cy = h / 2 - 14;
        const r = projection.scale();

        const halo = ctx.createRadialGradient(cx, cy, r * 0.94, cx, cy, r * 1.18);
        if (isParchment) {
          halo.addColorStop(0, 'rgba(138, 102, 54, 0.22)');
          halo.addColorStop(1, 'rgba(207, 192, 158, 0)');
        } else {
          halo.addColorStop(0, 'rgba(72, 168, 212, 0.20)');
          halo.addColorStop(0.5, 'rgba(42, 108, 152, 0.08)');
          halo.addColorStop(1, 'rgba(10, 18, 28, 0)');
        }
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 1.18, 0, Math.PI * 2);
        ctx.fill();

        const ocean = ctx.createRadialGradient(cx - r * 0.28, cy - r * 0.3, r * 0.08, cx, cy, r);
        if (isParchment) {
          ocean.addColorStop(0, '#c8dce0');
          ocean.addColorStop(0.7, '#adc6cd');
          ocean.addColorStop(1, '#8faab3');
        } else {
          ocean.addColorStop(0, '#17283A');
          ocean.addColorStop(0.65, '#0F1C2A');
          ocean.addColorStop(1, '#09111B');
        }
        ctx.fillStyle = ocean;
        ctx.beginPath();
        path({ type: 'Sphere' });
        ctx.fill();

        ctx.strokeStyle = isParchment ? 'rgba(92, 66, 32, 0.45)' : 'rgba(148, 194, 224, 0.22)';
        ctx.lineWidth = isParchment ? 1.6 : 1.2;
        ctx.stroke();
      } else {
        ctx.fillStyle = isParchment ? '#b9cfd4' : '#0F1B29';
        ctx.beginPath();
        path({ type: 'Sphere' });
        ctx.fill();
        ctx.strokeStyle = isParchment ? 'rgba(92, 66, 32, 0.38)' : 'rgba(148, 194, 224, 0.18)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      // Graticule lines
      ctx.beginPath();
      path(this.graticule);
      ctx.strokeStyle = isParchment ? 'rgba(88, 66, 36, 0.14)' : 'rgba(155, 185, 212, 0.075)';
      ctx.lineWidth = 0.65;
      ctx.stroke();

      // Landmasses
      ctx.beginPath();
      path(this.land);
      ctx.fillStyle = isParchment ? '#f1e5c8' : '#1E2D3D';
      ctx.fill();
      ctx.strokeStyle = isParchment ? 'rgba(104, 74, 34, 0.55)' : 'rgba(218, 200, 165, 0.24)';
      ctx.lineWidth = isParchment ? 1.05 : 0.85;
      ctx.stroke();

      // Subtle country borders
      ctx.beginPath();
      path(this.borders);
      ctx.strokeStyle = isParchment ? 'rgba(110, 82, 46, 0.24)' : 'rgba(180, 198, 216, 0.10)';
      ctx.lineWidth = 0.45;
      ctx.stroke();

      // Hovered country highlight
      if (this.hoveredCountryFeature && this.hoveredCountryFeature !== this.focusedCountryFeature) {
        ctx.save();
        ctx.beginPath();
        path(this.hoveredCountryFeature);
        ctx.fillStyle = isParchment ? 'rgba(182, 118, 24, 0.14)' : 'rgba(228, 184, 96, 0.10)';
        ctx.fill();
        ctx.strokeStyle = isParchment ? 'rgba(150, 92, 16, 0.55)' : 'rgba(228, 184, 96, 0.45)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.restore();
      }

      // Focused country luminous border & territory glow
      if (this.focusedCountryFeature) {
        ctx.save();
        ctx.beginPath();
        path(this.focusedCountryFeature);
        ctx.fillStyle = isParchment ? 'rgba(182, 118, 24, 0.20)' : 'rgba(228, 184, 96, 0.16)';
        ctx.fill();
        ctx.shadowColor = isParchment ? 'rgba(156, 92, 14, 0.4)' : 'rgba(228, 184, 96, 0.55)';
        ctx.shadowBlur = 10;
        ctx.strokeStyle = isParchment ? '#9c5c0e' : '#e4b860';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
      } else if (this.focusedCountry && this.focusedCountryCoords && this.isPointVisible(this.focusedCountryCoords, projection)) {
        const cpt = projection(this.focusedCountryCoords);
        ctx.save();
        ctx.beginPath();
        ctx.arc(cpt[0], cpt[1], 18, 0, Math.PI * 2);
        ctx.fillStyle = isParchment ? 'rgba(182, 118, 24, 0.16)' : 'rgba(228, 184, 96, 0.14)';
        ctx.fill();
        ctx.strokeStyle = isParchment ? '#9c5c0e' : '#e4b860';
        ctx.lineWidth = 1.8;
        ctx.stroke();
        ctx.restore();
      }

      // Empire territory overlays (hidden during Time Detective guessing so labels don't spoil clues)
      if (this.showEmpires && !this.detectiveMode) {
        this.renderEmpires(ctx, projection, path);
      }

      // Historical trade, voyaging & campaign routes
      if (this.showRoutes && this.routes.length && !this.detectiveMode) {
        this.renderRoutes(ctx, projection, path);
      }

      if (this.detectiveMode) {
        this.renderedPins = [];
        if (this.detectiveReveal) {
          this.renderDetectiveReveal(ctx, projection, path);
        }
      } else {
        // Guided journey arcs
        if (this.activeJourney && this.activeJourney.stops.length > 1) {
          this.renderJourneyArcs(ctx, projection, path);
        }

        // Event pins
        this.renderPins(ctx, projection);
      }

      ctx.restore();
    }

    renderRoutes(ctx, projection, path) {
      const isParchment = this.theme === 'parchment';
      const visible = [];
      for (let i = 0; i < this.routes.length; i++) {
        const route = this.routes[i];
        const rCoords = route && (route.coords || route.waypoints);
        if (!route || !Array.isArray(rCoords) || rCoords.length < 2) continue;
        const alpha = this.getRouteOpacity(route);
        if (alpha <= 0.03) continue;
        const isHi = this.highlightedRouteId === route.id;
        visible.push({ route, rCoords, rName: route.name || route.title || '', alpha, isHi });
      }
      if (!visible.length) return;

      // Render highlighted route last so it sits cleanly above neighboring tracks
      visible.sort((a, b) => (a.isHi === b.isHi ? 0 : a.isHi ? 1 : -1));

      for (let i = 0; i < visible.length; i++) {
        const { route, rCoords, rName, alpha, isHi } = visible[i];
        const geoLine = {
          type: 'Feature',
          geometry: {
            type: 'LineString',
            coordinates: rCoords
          }
        };
        const stroke = isParchment
          ? (route.parchmentColor || '#8f5208')
          : (route.color || '#F2A950');

        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Pass 1: Soft glowing under-track
        ctx.beginPath();
        path(geoLine);
        ctx.globalAlpha = alpha * (isHi ? 0.42 : 0.22);
        ctx.strokeStyle = stroke;
        ctx.lineWidth = isHi ? 5 : 3;
        ctx.setLineDash([]);
        ctx.stroke();

        // Pass 2: Animated flowing directional dashes
        ctx.beginPath();
        path(geoLine);
        ctx.globalAlpha = alpha * (isHi ? 1 : 0.82);
        ctx.strokeStyle = stroke;
        ctx.lineWidth = isHi ? 2.6 : 1.75;
        ctx.setLineDash(isHi ? [10, 7] : [7, 8]);
        ctx.lineDashOffset = -this.routePhase;
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.lineDashOffset = 0;

        // Route midpoint cartographic label
        if (rName && (isHi || (alpha >= 0.65 && this.zoom >= 1.15))) {
          const midCoords = rCoords[Math.floor(rCoords.length / 2)];
          if (midCoords && this.isPointVisible(midCoords, projection)) {
            const pt = projection(midCoords);
            if (pt) {
              const label = String(rName).toUpperCase();
              ctx.globalAlpha = isHi ? 0.98 : Math.min(0.92, alpha);
              ctx.font = (isHi ? 'italic 700 10.5px' : 'italic 600 9.5px') + ' "Cormorant Garamond", Georgia, serif';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.lineWidth = 3;
              ctx.strokeStyle = isParchment ? 'rgba(248, 241, 224, 0.94)' : 'rgba(7, 12, 18, 0.88)';
              ctx.strokeText(label, pt[0], pt[1] - 8);
              ctx.fillStyle = isParchment ? '#2b1c0c' : '#f6ead0';
              ctx.fillText(label, pt[0], pt[1] - 8);
            }
          }
        }

        ctx.restore();
      }
    }

    renderDetectiveReveal(ctx, projection, path) {
      const reveal = this.detectiveReveal;
      if (!reveal || !Array.isArray(reveal.guessCoords) || !Array.isArray(reveal.targetCoords)) return;
      const { guessCoords, targetCoords, distanceKm, title } = reveal;
      const isParchment = this.theme === 'parchment';

      // 1. Great-Circle Distance Arc
      const arcFeature = {
        type: 'Feature',
        geometry: {
          type: 'LineString',
          coordinates: [guessCoords, targetCoords]
        }
      };
      const arcColor = isParchment ? '#A84308' : '#F2A950';
      ctx.save();
      ctx.lineCap = 'round';
      ctx.beginPath();
      path(arcFeature);
      ctx.globalAlpha = 0.28;
      ctx.strokeStyle = arcColor;
      ctx.lineWidth = 6;
      ctx.stroke();

      ctx.beginPath();
      path(arcFeature);
      ctx.globalAlpha = 0.96;
      ctx.strokeStyle = arcColor;
      ctx.lineWidth = 2.8;
      ctx.setLineDash([8, 6]);
      ctx.lineDashOffset = -this.routePhase;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.lineDashOffset = 0;
      ctx.restore();

      // 2. Player's Guess Marker
      if (this.isPointVisible(guessCoords, projection)) {
        const gpt = projection(guessCoords);
        if (gpt) {
          const [gx, gy] = gpt;
          ctx.save();
          ctx.beginPath();
          ctx.arc(gx, gy, 10, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(240, 106, 106, 0.22)';
          ctx.fill();
          ctx.strokeStyle = '#F06A6A';
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(gx - 13, gy);
          ctx.lineTo(gx - 5, gy);
          ctx.moveTo(gx + 5, gy);
          ctx.lineTo(gx + 13, gy);
          ctx.moveTo(gx, gy - 13);
          ctx.lineTo(gx, gy - 5);
          ctx.moveTo(gx, gy + 5);
          ctx.lineTo(gx, gy + 13);
          ctx.strokeStyle = '#F06A6A';
          ctx.lineWidth = 1.6;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(gx, gy, 3.8, 0, Math.PI * 2);
          ctx.fillStyle = '#F06A6A';
          ctx.fill();
          ctx.strokeStyle = isParchment ? '#f8f1e0' : '#08101A';
          ctx.lineWidth = 1.2;
          ctx.stroke();

          ctx.font = '600 11px Inter, system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'top';
          ctx.lineWidth = 3;
          ctx.strokeStyle = isParchment ? 'rgba(248, 241, 224, 0.94)' : 'rgba(7, 12, 18, 0.9)';
          ctx.strokeText('Your Pin', gx, gy + 14);
          ctx.fillStyle = isParchment ? '#8f1d1d' : '#FFB4B4';
          ctx.fillText('Your Pin', gx, gy + 14);
          ctx.restore();
        }
      }

      // 3. True Target Star / Beacon
      if (this.isPointVisible(targetCoords, projection)) {
        const tpt = projection(targetCoords);
        if (tpt) {
          const [tx, ty] = tpt;
          const targetColor = isParchment ? '#0D7A69' : '#4AD4B8';
          ctx.save();

          const pulseR = 8 + this.pulsePhase * 18;
          ctx.beginPath();
          ctx.arc(tx, ty, pulseR, 0, Math.PI * 2);
          ctx.strokeStyle = targetColor;
          ctx.globalAlpha = (1 - this.pulsePhase) * 0.8;
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.globalAlpha = 1;
          ctx.beginPath();
          ctx.arc(tx, ty, 9, 0, Math.PI * 2);
          ctx.fillStyle = isParchment ? 'rgba(13, 122, 105, 0.22)' : 'rgba(74, 212, 184, 0.25)';
          ctx.fill();

          ctx.beginPath();
          const outerR = 9.5;
          const innerR = 3.8;
          for (let k = 0; k < 8; k++) {
            const r = k % 2 === 0 ? outerR : innerR;
            const ang = -Math.PI / 2 + (k * Math.PI) / 4;
            const sx = tx + Math.cos(ang) * r;
            const sy = ty + Math.sin(ang) * r;
            if (k === 0) ctx.moveTo(sx, sy);
            else ctx.lineTo(sx, sy);
          }
          ctx.closePath();
          ctx.shadowColor = isParchment ? 'rgba(13, 122, 105, 0.45)' : 'rgba(74, 212, 184, 0.75)';
          ctx.shadowBlur = 12;
          ctx.fillStyle = targetColor;
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.strokeStyle = isParchment ? '#f8f1e0' : '#FFF6E0';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          const label = `${title || 'Target'} (${Math.round(Number(distanceKm) || 0)} km)`;
          ctx.font = '700 11.5px Inter, system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'bottom';
          ctx.lineWidth = 3.2;
          ctx.strokeStyle = isParchment ? 'rgba(248, 241, 224, 0.95)' : 'rgba(7, 12, 18, 0.9)';
          ctx.strokeText(label, tx, ty - 14);
          ctx.fillStyle = isParchment ? '#085246' : '#E8FFF9';
          ctx.fillText(label, tx, ty - 14);
          ctx.restore();
        }
      }
    }

    renderEmpires(ctx, projection, path) {
      const activeEmpires = [];
      for (let i = 0; i < this.empires.length; i++) {
        const emp = this.empires[i];
        const alpha = this.getEmpireOpacity(emp);
        if (alpha <= 0.02) continue;
        activeEmpires.push({ emp, alpha });

        ctx.save();
        ctx.globalAlpha = alpha;
        const poly = {
          type: 'Feature',
          geometry: {
            type: 'Polygon',
            coordinates: [emp.coords]
          }
        };
        ctx.beginPath();
        path(poly);
        ctx.fillStyle = emp.color;
        ctx.fill();
        ctx.strokeStyle = emp.stroke;
        ctx.lineWidth = 1.25;
        ctx.setLineDash([5, 4]);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }

      // Empire cartographic labels (theme-aware contrast)
      const isParchment = this.theme === 'parchment';
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '700 10.5px "Cormorant Garamond", Georgia, serif';
      for (let i = 0; i < activeEmpires.length; i++) {
        const { emp, alpha } = activeEmpires[i];
        if (alpha < 0.35 || !this.isPointVisible(emp.labelCoords, projection)) continue;
        const pt = projection(emp.labelCoords);
        ctx.globalAlpha = alpha * 0.9;
        ctx.fillStyle = isParchment ? 'rgba(248, 241, 224, 0.9)' : '#0B121B';
        ctx.fillText(emp.name, pt[0] + 1, pt[1] + 1);
        ctx.fillStyle = isParchment ? '#3a2610' : 'rgba(246, 232, 200, 0.92)';
        ctx.fillText(emp.name, pt[0], pt[1]);
      }
      ctx.restore();
    }

    renderJourneyArcs(ctx, projection, path) {
      const stops = this.activeJourney.stops;
      const idx = this.activeJourney.currentIndex;
      const isParchment = this.theme === 'parchment';
      // In long tours (World Tour), only draw nearby arcs to avoid a 64-line spiderweb
      const isLongTour = stops.length > 14;
      const startI = isLongTour ? Math.max(0, idx - 2) : 0;
      const endI = isLongTour ? Math.min(stops.length - 2, idx + 1) : stops.length - 2;

      for (let i = startI; i <= endI; i++) {
        const a = stops[i];
        const b = stops[i + 1];
        const line = {
          type: 'LineString',
          coordinates: [a.coords, b.coords]
        };
        const isCompleted = i < idx;
        const isCurrent = i === idx - 1;

        ctx.save();
        ctx.beginPath();
        path(line);
        if (isCurrent) {
          ctx.strokeStyle = isParchment ? '#9c5c0e' : 'rgba(242, 198, 102, 0.92)';
          ctx.lineWidth = 2.8;
          ctx.shadowColor = isParchment ? 'rgba(156, 92, 14, 0.4)' : 'rgba(242, 198, 102, 0.65)';
          ctx.shadowBlur = isParchment ? 6 : 10;
        } else if (isCompleted) {
          ctx.strokeStyle = isParchment ? 'rgba(156, 92, 14, 0.5)' : 'rgba(242, 198, 102, 0.55)';
          ctx.lineWidth = 1.6;
        } else {
          ctx.strokeStyle = isParchment ? 'rgba(84, 58, 28, 0.35)' : 'rgba(180, 200, 220, 0.25)';
          ctx.lineWidth = 1.2;
          ctx.setLineDash([4, 6]);
        }
        ctx.stroke();
        ctx.restore();
      }
    }

    renderPins(ctx, projection) {
      this.renderedPins = [];
      const sorted = this.events.slice().sort((a, b) => {
        const ra = (a.id === this.selectedEventId || a.id === this.hoveredEventId) ? 2 : this.getEventRelevance(a);
        const rb = (b.id === this.selectedEventId || b.id === this.hoveredEventId) ? 2 : this.getEventRelevance(b);
        return ra - rb;
      });

      for (let i = 0; i < sorted.length; i++) {
        const ev = sorted[i];
        const rel = this.getEventRelevance(ev);
        if (rel <= 0.01) continue;
        if (!this.isPointVisible(ev.coords, projection)) continue;

        const pt = projection(ev.coords);
        const x = pt[0];
        const y = pt[1];
        const isSelected = ev.id === this.selectedEventId;
        const isHovered = ev.id === this.hoveredEventId;
        const domain = window.getChronosDomain
          ? window.getChronosDomain(ev)
          : (ev.domain === 'economics' ? 'economics' : ev.domain === 'culture' ? 'culture' : (ev.aspect === 'science' || ev.domain === 'science' || ev.domain === 'medicine') ? 'science' : 'history');

        const DOMAIN_STYLES = {
          history: { color: '#E4B860', parchment: '#B86D0B', glow: 'rgba(228, 184, 96, 0.55)' },
          science: { color: '#4AD4B8', parchment: '#0D7A69', glow: 'rgba(74, 212, 184, 0.55)' },
          economics: { color: '#F2994A', parchment: '#AD5408', glow: 'rgba(242, 153, 74, 0.55)' },
          culture: { color: '#C58AF9', parchment: '#732D91', glow: 'rgba(197, 138, 249, 0.55)' }
        };
        const style = DOMAIN_STYLES[domain] || DOMAIN_STYLES.history;
        const color = style.color;
        const glow = style.glow;

        let journeyNum = null;
        if (this.activeJourney) {
          const jIdx = this.activeJourney.stops.findIndex(s => s.id === ev.id);
          if (jIdx !== -1) journeyNum = jIdx + 1;
        }

        const isShortNumbered = journeyNum !== null && this.activeJourney.stops.length <= 14;
        const baseRadius = isSelected ? 7.8 : isHovered ? 7.2 : isShortNumbered ? 7.5 : journeyNum !== null ? 6.2 : rel >= 0.9 ? 5.1 : 3.7;
        const hitRadius = Math.max(13, baseRadius + 7);
        this.renderedPins.push({ ev, x, y, r: hitRadius });

        ctx.save();
        ctx.globalAlpha = clamp(rel, 0.25, 1);

        // Pulsing beacon ring for selected, hovered, or active journey stop
        if (isSelected || isHovered || (journeyNum !== null && this.activeJourney.stops[this.activeJourney.currentIndex]?.id === ev.id)) {
          const pulseR = baseRadius + 4 + this.pulsePhase * 15;
          ctx.beginPath();
          ctx.arc(x, y, pulseR, 0, Math.PI * 2);
          ctx.strokeStyle = glow;
          ctx.globalAlpha = (1 - this.pulsePhase) * 0.75;
          ctx.lineWidth = 1.8;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }

        // Pin body: distinct color & shape per domain (History=Circle, Science=Diamond, Economics=Rounded Square, Culture=Hexagon)
        const isParchment = this.theme === 'parchment';
        const pinColor = isParchment ? style.parchment : style.color;
        ctx.shadowColor = glow;
        ctx.shadowBlur = isSelected || isHovered ? 14 : rel >= 0.9 ? 6 : 2;
        ctx.fillStyle = isSelected ? (isParchment ? '#8f2d14' : '#FFF6E0') : pinColor;
        ctx.strokeStyle = isSelected ? (isParchment ? '#f8f1e0' : color) : (isParchment ? '#f8f1e0' : '#08101A');
        ctx.lineWidth = isSelected ? 2.4 : 1.5;

        if (domain === 'history') {
          ctx.beginPath();
          ctx.arc(x, y, baseRadius, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else if (domain === 'science') {
          const dr = baseRadius + 1.5;
          ctx.beginPath();
          ctx.moveTo(x, y - dr);
          ctx.lineTo(x + dr, y);
          ctx.lineTo(x, y + dr);
          ctx.lineTo(x - dr, y);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else if (domain === 'economics') {
          drawRoundedRectPath(ctx, x, y, baseRadius * 1.85, 2.6);
          ctx.fill();
          ctx.stroke();
        } else {
          drawHexagonPath(ctx, x, y, baseRadius + 1.2);
          ctx.fill();
          ctx.stroke();
        }

        // Journey step number inside short tour pins
        if (isShortNumbered) {
          ctx.shadowBlur = 0;
          ctx.fillStyle = isParchment ? '#ffffff' : '#0A121C';
          ctx.font = '700 8.5px Inter, system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(String(journeyNum), x, y + 0.5);
        }

        // Crisp subtle label for active/hovered/selected pins when zoomed or highlighted
        if (isSelected || isHovered || (journeyNum !== null && this.activeJourney.stops[this.activeJourney.currentIndex]?.id === ev.id) || (this.zoom >= 1.65 && rel >= 0.9)) {
          ctx.shadowBlur = 0;
          ctx.font = (isSelected || isHovered ? '600 ' : '500 ') + '11.5px Inter, system-ui, sans-serif';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          const lx = x + baseRadius + 7;
          const ly = y;
          ctx.fillStyle = isParchment ? 'rgba(248, 241, 224, 0.92)' : 'rgba(7, 12, 18, 0.85)';
          ctx.fillText(ev.title, lx + 1, ly + 1);
          ctx.fillStyle = isParchment ? '#24190d' : (isSelected ? '#FFF4D8' : 'rgba(240, 236, 224, 0.92)');
          ctx.fillText(ev.title, lx, ly);
        }

        ctx.restore();
      }
    }

    findPinAt(x, y) {
      let best = null;
      let bestDist = Infinity;
      for (let i = this.renderedPins.length - 1; i >= 0; i--) {
        const p = this.renderedPins[i];
        const dx = p.x - x;
        const dy = p.y - y;
        const d = Math.hypot(dx, dy);
        if (d <= p.r && d < bestDist) {
          best = p.ev;
          bestDist = d;
        }
      }
      return best;
    }

    findCountryAt(x, y) {
      const projection = this.buildProjection();
      if (!projection.invert) return null;
      const coords = projection.invert([x, y]);
      if (!coords || Number.isNaN(coords[0]) || Number.isNaN(coords[1])) return null;
      if (this.mode === 'globe' && d3.geoDistance(coords, [this.lon, this.lat]) > Math.PI / 2) {
        return null;
      }
      for (let i = 0; i < this.countries.features.length; i++) {
        const f = this.countries.features[i];
        if (d3.geoContains(f, coords)) {
          return { feature: f, coords, name: f.properties?.name || 'Region' };
        }
      }
      return null;
    }

    getCanvasCoords(clientX, clientY) {
      const rect = this.canvas.getBoundingClientRect();
      return { x: clientX - rect.left, y: clientY - rect.top };
    }

    bindEvents() {
      const c = this.canvas;

      c.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        this.anim = null;
        this.isDragging = true;
        this.dragMoved = false;
        this.dragStart = { x: e.clientX, y: e.clientY, lon: this.lon, lat: this.lat };
        c.setPointerCapture(e.pointerId);
        c.style.cursor = 'grabbing';
      });

      c.addEventListener('pointermove', (e) => {
        const pos = this.getCanvasCoords(e.clientX, e.clientY);
        this.pointerPos = pos;

        if (this.isDragging) {
          const dx = e.clientX - this.dragStart.x;
          const dy = e.clientY - this.dragStart.y;
          if (Math.hypot(dx, dy) > 4) this.dragMoved = true;

          const sens = (this.mode === 'globe' ? 0.30 : 0.24) / Math.max(0.7, this.zoom * 0.85);
          this.lon = normalizeLon(this.dragStart.lon - dx * sens);
          if (this.mode === 'globe') {
            this.lat = clamp(this.dragStart.lat + dy * sens, -75, 75);
          } else {
            this.lat = clamp(this.dragStart.lat + dy * sens * 0.35, -40, 40);
          }
          if (this.cb.onHoverEvent) this.cb.onHoverEvent(null, pos);
          if (this.cb.onHoverCountry) this.cb.onHoverCountry(null, pos);
          return;
        }

        if (this.detectiveMode) {
          this.hoveredEventId = null;
          if (this.cb.onHoverEvent) this.cb.onHoverEvent(null, pos);
          const country = this.findCountryAt(pos.x, pos.y);
          this.hoveredCountryFeature = country ? country.feature : null;
          this.hoveredCountryName = country ? country.name : null;
          c.style.cursor = this.detectiveReveal ? 'grab' : 'crosshair';
          if (this.cb.onHoverCountry) this.cb.onHoverCountry(null, pos);
          return;
        }

        const pin = this.findPinAt(pos.x, pos.y);
        const newHover = pin ? pin.id : null;
        if (newHover !== this.hoveredEventId) {
          this.hoveredEventId = newHover;
        }

        if (pin) {
          this.hoveredCountryFeature = null;
          this.hoveredCountryName = null;
          c.style.cursor = 'pointer';
          if (this.cb.onHoverCountry) this.cb.onHoverCountry(null, pos);
          if (this.cb.onHoverEvent) this.cb.onHoverEvent(pin, pos);
        } else {
          if (this.cb.onHoverEvent) this.cb.onHoverEvent(null, pos);
          const country = this.findCountryAt(pos.x, pos.y);
          this.hoveredCountryFeature = country ? country.feature : null;
          this.hoveredCountryName = country ? country.name : null;
          const curated = country ? this.isCuratedNation(country.name) : false;
          c.style.cursor = curated ? 'pointer' : 'grab';
          if (this.cb.onHoverCountry) this.cb.onHoverCountry(country, pos);
        }
      });

      const endDrag = (e) => {
        if (!this.isDragging) return;
        this.isDragging = false;
        c.style.cursor = this.detectiveMode
          ? (this.detectiveReveal ? 'grab' : 'crosshair')
          : (this.hoveredEventId ? 'pointer' : 'grab');
        try { c.releasePointerCapture(e.pointerId); } catch (_) {}

        if (!this.dragMoved) {
          const pos = this.getCanvasCoords(e.clientX, e.clientY);
          if (this.detectiveMode) {
            if (this.detectiveReveal) return;
            const projection = this.buildProjection();
            const coords = projection.invert ? projection.invert([pos.x, pos.y]) : null;
            if (!coords || Number.isNaN(coords[0]) || Number.isNaN(coords[1])) return;
            if (this.mode === 'globe' && d3.geoDistance(coords, [this.lon, this.lat]) > Math.PI / 2) {
              return;
            }
            if (this.mode === 'flat' && (Math.abs(coords[1]) > 88 || Math.abs(coords[0]) > 180)) {
              return;
            }
            const hitCountry = this.findCountryAt(pos.x, pos.y);
            if (this.cb.onDetectiveGuess) {
              this.cb.onDetectiveGuess({ coords, country: hitCountry ? hitCountry.name : null });
            }
            return;
          }
          const pin = this.findPinAt(pos.x, pos.y);
          if (pin) {
            if (this.cb.onSelectEvent) this.cb.onSelectEvent(pin);
          } else {
            const country = this.findCountryAt(pos.x, pos.y);
            if (country && this.cb.onSelectRegion) {
              this.cb.onSelectRegion(country);
            }
          }
        }
      };

      c.addEventListener('pointerup', endDrag);
      c.addEventListener('pointercancel', (e) => {
        this.isDragging = false;
        this.dragMoved = true;
        c.style.cursor = this.detectiveMode ? (this.detectiveReveal ? 'grab' : 'crosshair') : 'grab';
        try { c.releasePointerCapture(e.pointerId); } catch (_) {}
      });
      c.addEventListener('pointerleave', () => {
        this.hoveredEventId = null;
        this.hoveredCountryFeature = null;
        this.hoveredCountryName = null;
        if (this.cb.onHoverEvent) this.cb.onHoverEvent(null, this.pointerPos);
        if (this.cb.onHoverCountry) this.cb.onHoverCountry(null, this.pointerPos);
      });

      c.addEventListener('wheel', (e) => {
        e.preventDefault();
        this.anim = null;
        const prevZoom = this.zoom;
        const factor = e.deltaY < 0 ? 1.12 : 0.89;
        this.zoom = clamp(this.zoom * factor, 0.72, 6.5);
        if ((prevZoom < 1.95 && this.zoom >= 1.95) || (prevZoom >= 1.95 && this.zoom < 1.95)) {
          if (this.cb.onViewChange) this.cb.onViewChange();
        }
      }, { passive: false });

      window.addEventListener('resize', () => this.resize());
    }
  }

  window.ChronosMapEngine = MapEngine;
})();
