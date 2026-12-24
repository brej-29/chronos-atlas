/**
 * Chronos Atlas — UI Rendering Helpers
 * Event reader drawer, region explorer, journeys picker, search, and saved reading list.
 */
(function () {
  'use strict';

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatYear(year) {
    if (year < 0) return Math.abs(Math.round(year)) + ' BCE';
    if (year === 0) return '1 CE';
    return Math.round(year) + ' CE';
  }

  const DOMAIN_META = {
    history: { label: 'History', color: 'var(--gold)' },
    science: { label: 'Science', color: 'var(--teal)' },
    economics: { label: 'Economics', color: 'var(--amber)' },
    culture: { label: 'Culture', color: 'var(--violet)' }
  };

  function getDomain(ev) {
    if (window.getChronosDomain) return window.getChronosDomain(ev);
    if (!ev) return 'history';
    if (ev.domain === 'economics') return 'economics';
    if (ev.domain === 'culture') return 'culture';
    if (ev.aspect === 'science' || ev.domain === 'science' || ev.domain === 'medicine') return 'science';
    return 'history';
  }

  function renderExpandBtnHtml(isWide) {
    return `
      <button class="round-btn" id="drawer-expand-btn" title="${isWide ? 'Compact Dossier' : 'Expand Wide Dossier'}" aria-label="${isWide ? 'Compact Dossier' : 'Expand Wide Dossier'}">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          ${isWide
            ? '<polyline points="4 14 10 14 10 20"></polyline><polyline points="20 10 14 10 14 4"></polyline><line x1="14" y1="10" x2="21" y2="3"></line><line x1="3" y1="21" x2="10" y2="14"></line>'
            : '<polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" y1="3" x2="14" y2="10"></line><line x1="3" y1="21" x2="10" y2="14"></line>'}
        </svg>
      </button>
    `;
  }

  function getEraForYear(year) {
    const eras = window.CHRONO_ERAS || [];
    for (let i = 0; i < eras.length; i++) {
      if (year >= eras[i].start && year < eras[i].end) return eras[i];
    }
    return eras[eras.length - 1] || { id: 'modern', name: 'Modern World', shortName: 'Modern' };
  }

  // ==================== GLOSSARY ENGINE & POPOVER ====================
  let cachedGlossaryIndex = null;

  function getGlossaryIndex() {
    const list = window.CHRONO_GLOSSARY;
    if (!Array.isArray(list) || !list.length) return null;
    if (cachedGlossaryIndex && cachedGlossaryIndex.source === list && cachedGlossaryIndex.len === list.length) {
      return cachedGlossaryIndex;
    }
    const byId = new Map();
    const phraseToId = new Map();
    const phrases = [];

    list.forEach(entry => {
      if (!entry || !entry.id || !entry.term) return;
      byId.set(entry.id, entry);
      const candidates = [entry.term].concat(Array.isArray(entry.matches) ? entry.matches : []);
      candidates.forEach(raw => {
        const clean = String(raw || '').trim();
        if (!clean) return;
        const lower = clean.toLowerCase();
        if (!phraseToId.has(lower)) {
          phraseToId.set(lower, entry.id);
          phrases.push(clean);
        }
      });
    });

    phrases.sort((a, b) => b.length - a.length);
    const escaped = phrases.map(p => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const regex = escaped.length ? new RegExp(escaped.join('|'), 'gi') : null;
    cachedGlossaryIndex = { source: list, len: list.length, byId, phraseToId, regex };
    return cachedGlossaryIndex;
  }

  function isWordBoundaryChar(ch) {
    return Boolean(ch && /[A-Za-z0-9_\u00C0-\u024F]/.test(ch));
  }

  function annotateGlossaryHtml(plainText) {
    if (plainText == null || plainText === '') return '';
    const text = String(plainText);
    const idx = getGlossaryIndex();
    if (!idx || !idx.regex) return esc(text);

    const re = idx.regex;
    re.lastIndex = 0;
    const usedIds = new Set();
    let out = '';
    let lastIndex = 0;
    let count = 0;
    let m;

    while ((m = re.exec(text)) !== null) {
      if (count >= 6) break;
      const matchStr = m[0];
      if (!matchStr) {
        re.lastIndex++;
        continue;
      }
      const start = m.index;
      const end = start + matchStr.length;
      const prevChar = start > 0 ? text[start - 1] : '';
      const nextChar = end < text.length ? text[end] : '';
      if (isWordBoundaryChar(prevChar) || isWordBoundaryChar(nextChar)) {
        continue;
      }
      const entryId = idx.phraseToId.get(matchStr.toLowerCase());
      if (!entryId || usedIds.has(entryId)) continue;

      usedIds.add(entryId);
      count++;
      out += esc(text.slice(lastIndex, start));
      out += `<button type="button" class="glossary-term" data-glossary-id="${esc(entryId)}">${esc(matchStr)}</button>`;
      lastIndex = end;
    }

    out += esc(text.slice(lastIndex));
    return out;
  }

  let popoverPinned = false;
  let popoverHideTimer = null;
  let popoverInitialized = false;

  function hideGlossaryPopover() {
    const pop = document.getElementById('glossary-popover');
    if (!pop) return false;
    const wasOpen = pop.classList.contains('visible');
    pop.classList.remove('visible');
    pop.setAttribute('aria-hidden', 'true');
    popoverPinned = false;
    clearTimeout(popoverHideTimer);
    return wasOpen;
  }

  function showGlossaryPopover(targetEl, entryId, pin) {
    const pop = document.getElementById('glossary-popover');
    const idx = getGlossaryIndex();
    if (!pop || !idx || !targetEl) return;
    const entry = idx.byId.get(entryId);
    if (!entry) return;

    clearTimeout(popoverHideTimer);
    if (pin) popoverPinned = true;

    pop.innerHTML = `
      <div class="gp-head">
        <span class="gp-cat">${esc(entry.category || 'Concept')}</span>
        ${pin ? '<span class="gp-pin-hint">Pinned · Esc to close</span>' : ''}
      </div>
      <div class="gp-term">${esc(entry.term)}</div>
      <div class="gp-simple">${esc(entry.simple || '')}</div>
      ${entry.whyStudentsCare ? `<div class="gp-detail"><strong>Why it matters:</strong> ${esc(entry.whyStudentsCare)}</div>` : ''}
      ${entry.example ? `<div class="gp-detail"><strong>In history:</strong> ${esc(entry.example)}</div>` : ''}
    `;

    pop.classList.add('visible');
    pop.setAttribute('aria-hidden', 'false');

    const rect = targetEl.getBoundingClientRect();
    const popRect = pop.getBoundingClientRect();
    const margin = 12;
    const popW = popRect.width || 310;
    const popH = popRect.height || 180;

    let left = rect.left + rect.width / 2 - popW / 2;
    left = Math.max(margin, Math.min(left, window.innerWidth - popW - margin));

    let top = rect.bottom + 8;
    if (top + popH > window.innerHeight - margin) {
      const above = rect.top - popH - 8;
      top = above >= margin ? above : Math.max(margin, window.innerHeight - popH - margin);
    }

    pop.style.left = Math.round(left) + 'px';
    pop.style.top = Math.round(top) + 'px';
  }

  function initGlossaryPopover() {
    if (popoverInitialized) return;
    popoverInitialized = true;

    document.addEventListener('mouseover', (e) => {
      const pop = document.getElementById('glossary-popover');
      if (pop && pop.contains(e.target)) {
        clearTimeout(popoverHideTimer);
        return;
      }
      const termEl = e.target && e.target.closest ? e.target.closest('.glossary-term') : null;
      if (!termEl) return;
      clearTimeout(popoverHideTimer);
      if (!popoverPinned) {
        showGlossaryPopover(termEl, termEl.getAttribute('data-glossary-id'), false);
      }
    });

    document.addEventListener('mouseout', (e) => {
      if (popoverPinned) return;
      const termEl = e.target && e.target.closest ? e.target.closest('.glossary-term') : null;
      const pop = document.getElementById('glossary-popover');
      if (!termEl && !(pop && pop.contains(e.target))) return;
      const next = e.relatedTarget;
      if (next && ((pop && pop.contains(next)) || (next.closest && next.closest('.glossary-term')))) {
        return;
      }
      popoverHideTimer = setTimeout(() => {
        if (!popoverPinned) hideGlossaryPopover();
      }, 150);
    });

    document.addEventListener('focusin', (e) => {
      const termEl = e.target && e.target.closest ? e.target.closest('.glossary-term') : null;
      if (termEl && !popoverPinned) {
        showGlossaryPopover(termEl, termEl.getAttribute('data-glossary-id'), false);
      }
    });

    document.addEventListener('focusout', (e) => {
      if (popoverPinned) return;
      const termEl = e.target && e.target.closest ? e.target.closest('.glossary-term') : null;
      if (!termEl) return;
      popoverHideTimer = setTimeout(() => {
        if (!popoverPinned) hideGlossaryPopover();
      }, 120);
    });

    document.addEventListener('click', (e) => {
      const termEl = e.target && e.target.closest ? e.target.closest('.glossary-term') : null;
      const pop = document.getElementById('glossary-popover');
      if (termEl) {
        e.preventDefault();
        e.stopPropagation();
        const id = termEl.getAttribute('data-glossary-id');
        if (popoverPinned && pop && pop.classList.contains('visible') && pop.dataset.activeId === id) {
          hideGlossaryPopover();
        } else {
          if (pop) pop.dataset.activeId = id;
          showGlossaryPopover(termEl, id, true);
        }
        return;
      }
      if (pop && pop.classList.contains('visible') && !pop.contains(e.target)) {
        hideGlossaryPopover();
      }
    });

    document.addEventListener('scroll', () => {
      const pop = document.getElementById('glossary-popover');
      if (pop && pop.classList.contains('visible')) {
        hideGlossaryPopover();
      }
    }, true);
  }

  function renderCausalChainHtml(ev, allEvents) {
    const cc = ev && ev.causalChain;
    if (!cc) return '';
    const causeEv = cc.causeEventId ? allEvents.find(x => x.id === cc.causeEventId) : null;
    const rippleEv = cc.rippleEventId ? allEvents.find(x => x.id === cc.rippleEventId) : null;

    return `
      <section class="causal-section">
        <div class="section-heading">Cause &rarr; Turning Point &rarr; Ripple Effect</div>
        <div class="causal-chain">
          <div class="causal-step cause">
            <div class="causal-step-label">Step 1 &middot; What Sparked It (Cause)</div>
            <div class="causal-step-text">${annotateGlossaryHtml(cc.cause || '')}</div>
            ${causeEv ? `
              <button type="button" class="causal-jump-btn precedent" data-related-id="${esc(causeEv.id)}">
                &#8598; Precedent: ${esc(causeEv.title)} (${esc(causeEv.yearLabel)})
              </button>` : ''}
          </div>
          <div class="causal-connector" aria-hidden="true"><span>&darr;</span></div>
          <div class="causal-step turning">
            <div class="causal-step-label">Step 2 &middot; The Turning Point</div>
            <div class="causal-step-text">${annotateGlossaryHtml(cc.turningPoint || '')}</div>
          </div>
          <div class="causal-connector" aria-hidden="true"><span>&darr;</span></div>
          <div class="causal-step ripple">
            <div class="causal-step-label">Step 3 &middot; Global Ripple Effect</div>
            <div class="causal-step-text">${annotateGlossaryHtml(cc.ripple || '')}</div>
            ${rippleEv ? `
              <button type="button" class="causal-jump-btn led-to" data-related-id="${esc(rippleEv.id)}">
                &#8600; Led To: ${esc(rippleEv.title)} (${esc(rippleEv.yearLabel)})
              </button>` : ''}
          </div>
        </div>
      </section>
    `;
  }

  function renderDailyLifeCardHtml(dl, isNationCard) {
    if (!dl) return '';
    const kicker = isNationCard && dl.eraBadge
      ? dl.eraBadge
      : 'If You Lived Here · Everyday Human Lens';
    return `
      <article class="daily-life-card">
        <div class="dl-kicker">${esc(kicker)}</div>
        <h4 class="dl-persona">${esc(dl.persona || 'Daily Life')}</h4>
        <p class="dl-scene">${annotateGlossaryHtml(dl.scene || '')}</p>
        <div class="dl-details">
          ${dl.tools ? `<div class="dl-detail-row"><span class="dl-detail-label">Tools &amp; Sights</span><span class="dl-detail-val">${esc(dl.tools)}</span></div>` : ''}
          ${dl.food ? `<div class="dl-detail-row"><span class="dl-detail-label">Daily Bread</span><span class="dl-detail-val">${esc(dl.food)}</span></div>` : ''}
          ${dl.hope ? `<div class="dl-detail-row"><span class="dl-detail-label">Hopes &amp; Stakes</span><span class="dl-detail-val">${esc(dl.hope)}</span></div>` : ''}
        </div>
      </article>
    `;
  }

  let activeEnrichToken = 0;

  function applyLiveHeroImage(container, imgUrl, altText) {
    if (!imgUrl) return;
    const hero = container.querySelector('.drawer-hero');
    if (!hero) return;
    let img = hero.querySelector('.hero-img');
    if (img && img.classList.contains('loaded')) return; // Keep already-loaded curated photo
    if (!img) {
      img = document.createElement('img');
      img.className = 'hero-img';
      img.alt = altText || '';
      const scrim = hero.querySelector('.hero-scrim');
      hero.insertBefore(img, scrim || null);
    }
    img.addEventListener('load', () => img.classList.add('loaded'), { once: true });
    img.addEventListener('error', () => img.remove(), { once: true });
    img.src = imgUrl;
  }

  function hydrateMultiSource(container, opts) {
    if (!window.ChronosKnowledge) return;
    const token = ++activeEnrichToken;
    const slot = container.querySelector('#live-knowledge-slot');
    const booksSlot = container.querySelector('#live-books-slot');

    const renderPayload = (data) => {
      if (token !== activeEnrichToken || !data) return;

      // 1. Live verified hero image (great for countries & any broken image URL!)
      if (data.imageUrl) {
        applyLiveHeroImage(container, data.imageUrl, opts.title);
      }

      // 2. Rich multi-paragraph encyclopedia deep dive (hidden in Kid Mode!)
      if (slot && data.paragraphs && data.paragraphs.length && !opts.kidMode) {
        const extraHtml = data.paragraphs.map(p => `<p>${esc(p)}</p>`).join('');
        slot.innerHTML = `
          <div class="section-heading">Extended Overview &middot; Wikipedia</div>
          <div class="ev-story">${extraHtml}</div>
          ${data.wikiUrl ? `<div style="margin-top:8px;"><a class="article-link" href="${esc(data.wikiUrl)}" target="_blank" rel="noopener noreferrer"><span>Read full article on Wikipedia</span><span class="article-source">External &nearr;</span></a></div>` : ''}
        `;
      }

      // 3. Additional live books from Open Library (hidden in Kid Mode!)
      if (booksSlot && data.liveBooks && data.liveBooks.length && !opts.kidMode) {
        const bookCards = data.liveBooks.map(b => `
          <a class="article-link" href="${esc(b.url || '#')}" target="_blank" rel="noopener noreferrer">
            <span><strong>${esc(b.title)}</strong><br/><span style="font-size:11px; color:var(--text-muted);">${esc(b.author)} &middot; ${esc(b.year)}</span></span>
            <span class="article-source">${esc(b.source)} &nearr;</span>
          </a>
        `).join('');
        booksSlot.innerHTML = `
          <div class="section-heading">More Books &middot; Open Library</div>
          <div class="link-list">${bookCards}</div>
        `;
      }
    };

    window.ChronosKnowledge.enrich(opts, renderPayload).then(renderPayload).catch(() => {});
  }

  // ==================== 1-QUESTION MASTERY QUICK CHECKS ====================
  function renderQuickCheckCardHtml(quiz, opts) {
    if (!quiz || !Array.isArray(quiz.options)) return '';
    const isMastered = Boolean(opts && opts.isMastered);
    const wrongIdx = opts && opts.wrongIdx != null ? opts.wrongIdx : null;
    const compact = Boolean(opts && opts.compact);
    const kicker = (opts && opts.kicker) || '1-Question Mastery Check';

    return `
      <div class="quick-check-card ${isMastered ? 'mastered' : ''} ${compact ? 'compact' : ''}" data-qc-card="1">
        <div class="qc-head">
          <span class="qc-kicker">${esc(kicker)}</span>
          ${isMastered
            ? `<span class="qc-mastered-pill">&#10003; Mastered: ${esc(quiz.badgeTitle || 'Seal Earned')}</span>`
            : `<span class="qc-seal-preview">Earn Seal: ${esc(quiz.badgeTitle || 'Mastery Seal')}</span>`}
        </div>
        <div class="qc-question">${esc(quiz.question)}</div>
        <div class="qc-options">
          ${quiz.options.map((opt, idx) => {
            let cls = 'qc-option';
            if (isMastered && idx === quiz.correctIndex) cls += ' correct';
            else if (!isMastered && wrongIdx === idx) cls += ' wrong';
            return `
              <button type="button" class="${cls}" data-qc-opt="${idx}" ${isMastered ? 'disabled' : ''}>
                <span class="qc-opt-letter">${String.fromCharCode(65 + idx)}</span>
                <span class="qc-opt-text">${esc(opt)}</span>
              </button>
            `;
          }).join('')}
        </div>
        ${!isMastered && wrongIdx != null ? `
          <div class="qc-retry-hint">Not quite &mdash; review the story clues and try another answer!</div>
        ` : ''}
        ${isMastered && quiz.explanation ? `
          <div class="qc-explanation"><strong>Why:</strong> ${esc(quiz.explanation)}</div>
        ` : ''}
      </div>
    `;
  }

  function renderJourneyQuiz(slotEl, journeyId, masteredQuizzes, onMasterQuiz) {
    if (!slotEl) return;
    const quiz = window.CHRONO_QUIZZES && window.CHRONO_QUIZZES.journeys && window.CHRONO_QUIZZES.journeys[journeyId];
    if (!quiz) {
      slotEl.innerHTML = '';
      return;
    }
    const quizKey = 'journey:' + journeyId;
    let wrongIdx = null;
    let expanded = !((masteredQuizzes || []).includes(quizKey));

    const draw = () => {
      const isMastered = (masteredQuizzes || []).includes(quizKey);
      slotEl.innerHTML = `
        <div class="jh-quiz-wrap">
          <button type="button" class="jh-quiz-toggle ${isMastered ? 'mastered' : ''}" id="jh-quiz-toggle">
            <span>${isMastered ? `&#10003; Final Mastery Seal: ${esc(quiz.badgeTitle || 'Earned')}` : `&#9733; Final Mastery Check: ${esc(quiz.badgeTitle || 'Earn Seal')}`}</span>
            <span>${expanded ? '&#9652;' : '&#9662;'}</span>
          </button>
          ${expanded ? renderQuickCheckCardHtml(quiz, {
            isMastered,
            wrongIdx,
            compact: true,
            kicker: 'Final Stop Quick Check'
          }) : ''}
        </div>
      `;

      const tog = slotEl.querySelector('#jh-quiz-toggle');
      if (tog) {
        tog.addEventListener('click', () => {
          expanded = !expanded;
          draw();
        });
      }
      slotEl.querySelectorAll('[data-qc-opt]').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.getAttribute('data-qc-opt'));
          if (idx === quiz.correctIndex) {
            wrongIdx = null;
            if (onMasterQuiz) onMasterQuiz(quizKey, quiz.badgeTitle);
            draw();
          } else {
            wrongIdx = idx;
            draw();
          }
        });
      });
    };

    draw();
  }

  function renderEventDrawer(container, ev, allEvents, isSaved, callbacks) {
    const evDomain = getDomain(ev);
    const domainMeta = DOMAIN_META[evDomain] || DOMAIN_META.history;
    const aspectLabel = ev.aspect === 'history' ? 'History' : 'Science & Innovation';
    const era = getEraForYear(ev.year);
    const domainLabels = {
      economics: 'Economics & Trade',
      culture: 'Art, Culture & Architecture',
      medicine: 'Medicine & Public Health',
      law: 'Law & Diplomacy'
    };
    const isKidMode = Boolean(callbacks.kidMode);
    const isWide = Boolean(callbacks.isWide);

    // Find up to 3 simultaneous "Meanwhile Around the World" events (strictly within 80 years!)
    const meanwhile = allEvents
      .filter(x => x.id !== ev.id && x.country !== ev.country && Math.abs(x.year - ev.year) <= 80)
      .map(x => ({ ev: x, diff: Math.abs(x.year - ev.year) }))
      .sort((a, b) => a.diff - b.diff)
      .slice(0, 3)
      .map(x => x.ev);

    const meanwhileHtml = meanwhile.map(m => `
      <button class="meanwhile-btn" data-related-id="${esc(m.id)}">
        <span><strong>${esc(m.title)}</strong> <span style="opacity:.65;">· ${esc(m.location)}</span></span>
        <span class="meanwhile-year">${esc(m.yearLabel)}</span>
      </button>
    `).join('');

    const kidSummaryText = ev.kidSummary || ev.summary;
    const funFactHtml = ev.funFact ? `
      <section>
        <div class="fun-fact-box">
          <div class="fun-fact-label">Did You Know?</div>
          ${esc(ev.funFact)}
        </div>
      </section>` : '';

    const causalHtml = renderCausalChainHtml(ev, allEvents);
    const dailyLifeHtml = ev.dailyLife ? `
      <section>
        <div class="section-heading">If You Lived Here &mdash; Everyday Human Lens</div>
        ${renderDailyLifeCardHtml(ev.dailyLife, false)}
      </section>` : '';

    const storyHtml = (ev.story || []).map(p => `<p>${annotateGlossaryHtml(p)}</p>`).join('');
    const whyHtml = (ev.whyItMattered || []).map(item => `<li>${esc(item)}</li>`).join('');
    const figuresHtml = (ev.keyFigures || []).map(f => `
      <div class="figure-chip">
        <div class="figure-name">${esc(f.name)}</div>
        <div class="figure-role">${esc(f.role)}</div>
      </div>
    `).join('');

    const articlesHtml = (ev.articles || []).map(a => `
      <a class="article-link" href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">
        <span>${esc(a.label)}</span>
        <span class="article-source">${esc(a.source)} &nearr;</span>
      </a>
    `).join('');

    const booksHtml = (ev.books || []).map(b => `
      <div class="book-card">
        <div class="book-title">${esc(b.title)}</div>
        <div class="book-meta">${esc(b.author)} &middot; ${esc(b.year)}</div>
        <div class="book-note">${esc(b.note)}</div>
      </div>
    `).join('');

    const relatedEvents = (ev.related || [])
      .map(id => allEvents.find(x => x.id === id))
      .filter(Boolean);

    const relatedHtml = relatedEvents.map(r => `
      <button class="related-btn" data-related-id="${esc(r.id)}">
        ${esc(r.title)} <span style="opacity:.55;">(${esc(r.yearLabel)})</span>
      </button>
    `).join('');

    container.innerHTML = `
      <div class="drawer-hero ${esc(evDomain)}">
        <div class="archival-plate">
          <div class="archival-ring"></div>
          <div class="archival-year">${esc(ev.yearLabel)}</div>
          <div class="archival-label">${esc(ev.category)} &middot; ${esc(era.shortName)}</div>
        </div>
        ${ev.imageUrl ? `<img class="hero-img" src="${esc(ev.imageUrl)}" alt="${esc(ev.title)}" loading="lazy" />` : ''}
        <div class="hero-scrim"></div>
        <div class="drawer-top-btns">
          <button class="round-btn ${isSaved ? 'saved' : ''}" id="drawer-save-btn" title="${isSaved ? 'Remove from reading list' : 'Save to reading list'}" aria-label="Bookmark event">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
            </svg>
          </button>
          <div class="drawer-top-actions">
            ${renderExpandBtnHtml(isWide)}
            <button class="round-btn" id="drawer-close-btn" title="Close (Esc)" aria-label="Close panel">&times;</button>
          </div>
        </div>
        ${ev.imageCaption ? `<div class="drawer-hero-caption">${esc(ev.imageCaption)}</div>` : ''}
      </div>

      <div class="drawer-body">
        <div>
          <div class="ev-badges">
            <span class="ev-badge ${esc(evDomain)}">${esc(domainMeta.label)}</span>
            ${ev.domain && domainLabels[ev.domain] && ev.domain !== evDomain ? `<span class="ev-badge ${esc(ev.domain)}">${esc(domainLabels[ev.domain])}</span>` : ''}
            ${evDomain !== ev.aspect ? `<span class="ev-badge ${esc(ev.aspect)}">${esc(aspectLabel)}</span>` : ''}
            <span class="ev-badge neutral">${esc(ev.category)}</span>
            <span class="ev-badge neutral">${esc(ev.yearLabel)}</span>
          </div>
          <h2 class="ev-title">${esc(ev.title)}</h2>
          <div class="ev-location-row">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            <span>${esc(ev.location)}</span>
          </div>
        </div>

        <div class="kid-toggle-row">
          <span style="font-size:12px; color:var(--text-secondary);">Reading Level: <strong style="color:var(--text-primary);">${isKidMode ? 'Simple & Fun' : 'Full Story'}</strong></span>
          <button class="related-btn" id="drawer-kid-toggle" style="padding:5px 11px; font-size:11.5px;">
            ${isKidMode ? 'Switch to Full Story' : 'Kid-Friendly View'}
          </button>
        </div>

        ${isKidMode ? `
        <section>
          <div class="section-heading">In Simple Words</div>
          <div class="kid-summary-box">${annotateGlossaryHtml(kidSummaryText)}</div>
        </section>` : `
        <section class="ev-story">
          <div class="section-heading">The Story</div>
          ${storyHtml}
        </section>`}

        ${funFactHtml}

        ${causalHtml}

        ${meanwhileHtml ? `
        <section>
          <div class="section-heading">Meanwhile Around the World</div>
          <div class="meanwhile-list">${meanwhileHtml}</div>
        </section>` : ''}

        <section>
          <div class="section-heading">Why It Mattered</div>
          <ul class="why-list">${whyHtml}</ul>
        </section>

        ${dailyLifeHtml}

        ${ev.evidence ? `
        <section>
          <div class="section-heading">Historical Proof &amp; Evidence</div>
          <div class="evidence-box">${esc(ev.evidence)}</div>
        </section>` : ''}

        ${figuresHtml ? `
        <section>
          <div class="section-heading">Key Figures</div>
          <div class="figures-grid">${figuresHtml}</div>
        </section>` : ''}

        ${articlesHtml ? `
        <section>
          <div class="section-heading">Further Reading Online</div>
          <div class="link-list">${articlesHtml}</div>
        </section>` : ''}

        ${booksHtml ? `
        <section>
          <div class="section-heading">Recommended Books</div>
          <div class="link-list">${booksHtml}</div>
        </section>` : ''}

        ${relatedHtml ? `
        <section>
          <div class="section-heading">Connected Moments</div>
          <div class="related-chips">${relatedHtml}</div>
        </section>` : ''}

        <section id="live-knowledge-slot"></section>
        <section id="live-books-slot"></section>
      </div>
    `;

    // Graceful image fade-in (cached-image race guard + hide caption on error)
    const img = container.querySelector('.hero-img');
    const caption = container.querySelector('.drawer-hero-caption');
    if (img) {
      if (img.complete && img.naturalWidth > 0) {
        img.classList.add('loaded');
      } else {
        img.addEventListener('load', () => img.classList.add('loaded'), { once: true });
        img.addEventListener('error', () => {
          img.remove();
          if (caption) caption.style.display = 'none';
        }, { once: true });
      }
    }

    container.querySelector('#drawer-close-btn').addEventListener('click', callbacks.onClose);
    const expandBtn = container.querySelector('#drawer-expand-btn');
    if (expandBtn && callbacks.onToggleWide) {
      expandBtn.addEventListener('click', () => callbacks.onToggleWide());
    }
    container.querySelector('#drawer-save-btn').addEventListener('click', () => callbacks.onToggleSave(ev.id));
    const kidToggle = container.querySelector('#drawer-kid-toggle');
    if (kidToggle && callbacks.onToggleKidMode) {
      kidToggle.addEventListener('click', callbacks.onToggleKidMode);
    }
    container.querySelectorAll('[data-related-id]').forEach(btn => {
      btn.addEventListener('click', () => callbacks.onOpenEvent(btn.getAttribute('data-related-id')));
    });
    container.scrollTop = 0;

    // Live multi-source enrichment (Wikipedia REST + Open Library)
    const wikiArticle = (ev.articles || []).find(a => (a.url || '').includes('wikipedia.org'));
    hydrateMultiSource(container, {
      id: 'ev_' + ev.id,
      title: ev.title,
      wikiUrl: wikiArticle ? wikiArticle.url : null,
      bookQuery: ev.title + ' history',
      kidMode: isKidMode
    });
  }

  function findNation(countryName) {
    const nations = window.CHRONO_NATIONS || [];
    const lower = (countryName || '').toLowerCase().trim();
    if (!lower) return null;
    for (let i = 0; i < nations.length; i++) {
      const n = nations[i];
      const nc = n.country.toLowerCase();
      if (nc === lower || lower.includes(nc) || nc.includes(lower)) return n;
      if ((n.aliases || []).some(a => a.toLowerCase() === lower)) return n;
    }
    return null;
  }

  function extractQuickFacts(nation, deep) {
    const qf = deep && deep.quickFacts;
    if (Array.isArray(qf) && qf.length) {
      return qf.slice(0, 4).map(item => ({
        label: item.label || item.title || 'Fact',
        value: item.value || item.text || ''
      }));
    }
    const obj = qf || {};
    const firstM = (nation.milestones && nation.milestones[0]) || null;
    const lastM = (nation.milestones && nation.milestones[nation.milestones.length - 1]) || null;
    return [
      {
        label: 'Roots',
        value: obj.roots || obj.Roots || (firstM ? `${firstM.year} — ${firstM.title}` : nation.formedLabel)
      },
      {
        label: 'Statehood',
        value: obj.statehood || obj.Statehood || nation.formedLabel
      },
      {
        label: 'Turning Point',
        value: obj.turningPoint || obj.turning_point || obj['Turning Point'] || (lastM ? `${lastM.year} — ${lastM.title}` : nation.capital)
      },
      {
        label: 'Global Legacy',
        value: obj.globalLegacy || obj.global_legacy || obj.legacy || obj['Global Legacy'] || nation.summary
      }
    ];
  }

  function extractPillars(nation, deep) {
    const p = (deep && deep.pillars) || {};
    const defs = [
      {
        key: 'statecraft',
        aliases: ['statecraft', 'formation', 'governance', 'politics'],
        kicker: 'Statecraft & Formation',
        icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l7 4v6c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-4z"></path></svg>',
        fallbackTitle: 'Building the Nation',
        fallbackText: (nation.overview && nation.overview[0]) || nation.summary
      },
      {
        key: 'science',
        aliases: ['science', 'innovation', 'technology'],
        kicker: 'Science & Innovation',
        icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="2.5"></circle><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(45 12 12)"></ellipse><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-45 12 12)"></ellipse></svg>',
        fallbackTitle: 'Discovery & Knowledge',
        fallbackText: `${nation.country} contributed lasting breakthroughs across science, engineering, and inquiry.`
      },
      {
        key: 'economics',
        aliases: ['economics', 'economy', 'trade'],
        kicker: 'Economy & Trade',
        icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"></circle><path d="M15 9.5c0-1.4-1.3-2.5-3-2.5s-3 1.1-3 2.5c0 1.4 1.3 2.1 3 2.5s3 1.1 3 2.5-1.3 2.5-3 2.5-3-1.1-3-2.5"></path><path d="M12 5v14"></path></svg>',
        fallbackTitle: 'Commerce & Resources',
        fallbackText: `Trade routes, enterprise, and urban hubs shaped ${nation.country}’s economic trajectory.`
      },
      {
        key: 'culture',
        aliases: ['culture', 'art', 'arts', 'heritage'],
        kicker: 'Art, Language & Culture',
        icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a10 10 0 0 0 0 20c1.7 0 2.5-1 2.5-2.2 0-.6-.2-1.1-.5-1.5-.3-.4-.5-.9-.5-1.5 0-1.2 1-2.2 2.2-2.2H18a4 4 0 0 0 4-4c0-4.8-4.5-8.6-10-8.6z"></path><circle cx="7.5" cy="10.5" r="1"></circle><circle cx="10.5" cy="7.5" r="1"></circle><circle cx="14.5" cy="7.5" r="1"></circle></svg>',
        fallbackTitle: 'Identity & Expression',
        fallbackText: `Literature, architecture, and civic traditions define ${nation.country}’s cultural heritage.`
      }
    ];

    return defs.map((d, idx) => {
      let raw = null;
      if (Array.isArray(p)) {
        raw = p[idx] || null;
      } else {
        for (let i = 0; i < d.aliases.length; i++) {
          if (p[d.aliases[i]] != null) { raw = p[d.aliases[i]]; break; }
        }
      }
      if (typeof raw === 'string') {
        return { ...d, title: d.fallbackTitle, body: raw, highlight: '' };
      }
      if (raw && typeof raw === 'object') {
        return {
          ...d,
          title: raw.title || raw.heading || d.fallbackTitle,
          body: raw.narrative || raw.summary || raw.text || raw.description || d.fallbackText,
          highlight: raw.highlight || raw.keyFact || raw.milestone || raw.legacy || ''
        };
      }
      return { ...d, title: d.fallbackTitle, body: d.fallbackText, highlight: '' };
    });
  }

  function renderEventCardHtml(ev) {
    const dom = getDomain(ev);
    const meta = DOMAIN_META[dom] || DOMAIN_META.history;
    return `
      <button class="region-event-card" data-open-ev="${esc(ev.id)}">
        <div class="rec-top">
          <span>${esc(ev.yearLabel)} &middot; ${esc(ev.location)}</span>
          <span style="color:${meta.color}; font-weight:600; text-transform:uppercase;">${esc(meta.label)}</span>
        </div>
        <div class="rec-title">${esc(ev.title)}</div>
        <div class="rec-summary">${esc(ev.summary)}</div>
      </button>
    `;
  }

  function renderRegionDrawer(container, countryName, coords, allEvents, callbacks) {
    const nation = findNation(countryName);
    const deep = nation ? (nation.deep || (window.CHRONO_DEEP_CHRONICLES && window.CHRONO_DEEP_CHRONICLES[nation.id]) || null) : null;
    const lower = (countryName || '').toLowerCase().trim();
    const targetName = nation ? nation.country.toLowerCase() : lower;
    const exactMatches = allEvents.filter(ev => {
      const c = (ev.country || '').toLowerCase().trim();
      if (!c) return false;
      return c === lower || c === targetName;
    }).sort((a, b) => a.year - b.year);

    const exactIds = new Set(exactMatches.map(e => e.id));
    const nearbyMatches = coords ? allEvents.filter(ev => {
      if (exactIds.has(ev.id)) return false;
      const dist = d3.geoDistance(ev.coords, coords) * (180 / Math.PI);
      return dist <= 11;
    }).sort((a, b) => a.year - b.year).slice(0, 4) : [];

    const isWide = Boolean(callbacks.isWide);
    let activeTab = callbacks.activeTab || 'overview';
    let cityFilter = callbacks.aspectFilter || 'both';
    let cachedLivePayload = null;
    let nationQuizWrongIdx = null;

    // Fallback simple region drawer for countries outside the 28 curated nations
    if (!nation) {
      const filteredMatches = cityFilter === 'both'
        ? exactMatches
        : exactMatches.filter(ev => getDomain(ev) === cityFilter);
      const cardsHtml = filteredMatches.length
        ? filteredMatches.map(renderEventCardHtml).join('')
        : `<div class="empty-state">No pinned events right here yet for this filter.<br/>Try switching to <strong>All</strong> or exploring nearby regions.</div>`;

      container.innerHTML = `
        <div class="drawer-hero">
          <div class="archival-plate">
            <div class="archival-ring"></div>
            <div class="archival-year" style="font-size:32px; color:rgba(245,239,226,.82);">${esc(countryName || 'Selected Region')}</div>
            <div class="archival-label">${filteredMatches.length} documented ${filteredMatches.length === 1 ? 'moment' : 'moments'}</div>
          </div>
          <div class="hero-scrim"></div>
          <div class="drawer-top-btns">
            <span></span>
            <div class="drawer-top-actions">
              ${renderExpandBtnHtml(isWide)}
              <button class="round-btn" id="drawer-close-btn" title="Close (Esc)" aria-label="Close panel">&times;</button>
            </div>
          </div>
        </div>
        <div class="drawer-body">
          <section>
            <div class="section-heading">Events in ${esc(countryName || 'this region')} (${filteredMatches.length})</div>
            <div class="link-list">${cardsHtml}</div>
          </section>
          ${nearbyMatches.length ? `
          <section>
            <div class="section-heading">Nearby Neighboring Moments</div>
            <div class="link-list">${nearbyMatches.map(renderEventCardHtml).join('')}</div>
          </section>` : ''}
          <section id="live-knowledge-slot"></section>
          <section id="live-books-slot"></section>
        </div>
      `;

      container.querySelector('#drawer-close-btn').addEventListener('click', callbacks.onClose);
      const expandBtn = container.querySelector('#drawer-expand-btn');
      if (expandBtn && callbacks.onToggleWide) expandBtn.addEventListener('click', () => callbacks.onToggleWide());
      container.querySelectorAll('[data-open-ev]').forEach(btn => {
        btn.addEventListener('click', () => callbacks.onOpenEvent(btn.getAttribute('data-open-ev')));
      });
      container.scrollTop = 0;

      if (countryName) {
        hydrateMultiSource(container, {
          id: 'nation_' + countryName.toLowerCase().replace(/\s+/g, '_'),
          title: 'History of ' + countryName,
          wikiUrl: null,
          bookQuery: 'History of ' + countryName
        });
      }
      return;
    }

    // 5-Tab Interactive Country Chronicle
    const quickFacts = extractQuickFacts(nation, deep);
    const pillars = extractPillars(nation, deep);
    const erasList = (deep && Array.isArray(deep.eras) && deep.eras.length)
      ? deep.eras
      : (nation.milestones || []).map(m => ({
          period: m.year,
          title: m.title,
          narrative: m.note,
          keyMoment: ''
        }));

    // Key national figures: prefer deep.figures / deep.keyFigures, else synthesize from country's events
    const rawDeepFigs = deep && (Array.isArray(deep.figures) ? deep.figures : (Array.isArray(deep.keyFigures) ? deep.keyFigures : null));
    let keyFigures = (rawDeepFigs && rawDeepFigs.length) ? rawDeepFigs : [];
    if (!keyFigures.length) {
      const seenFigs = new Set();
      exactMatches.forEach(ev => {
        (ev.keyFigures || []).forEach(f => {
          if (f && f.name && !seenFigs.has(f.name) && keyFigures.length < 8) {
            seenFigs.add(f.name);
            keyFigures.push(f);
          }
        });
      });
    }

    function applyLiveSlotsToDom(data) {
      if (!data) return;
      if (data.imageUrl) applyLiveHeroImage(container, data.imageUrl, 'History of ' + nation.country);
      const slot = container.querySelector('#live-knowledge-slot');
      const booksSlot = container.querySelector('#live-books-slot');
      if (slot && data.paragraphs && data.paragraphs.length) {
        const extraHtml = data.paragraphs.map(p => `<p>${esc(p)}</p>`).join('');
        slot.innerHTML = `
          <div class="section-heading">Extended Overview &middot; Wikipedia</div>
          <div class="ev-story">${extraHtml}</div>
          ${data.wikiUrl ? `<div style="margin-top:8px;"><a class="article-link" href="${esc(data.wikiUrl)}" target="_blank" rel="noopener noreferrer"><span>Read full article on Wikipedia</span><span class="article-source">External &nearr;</span></a></div>` : ''}
        `;
      }
      if (booksSlot && data.liveBooks && data.liveBooks.length) {
        const bookCards = data.liveBooks.map(b => `
          <a class="article-link" href="${esc(b.url || '#')}" target="_blank" rel="noopener noreferrer">
            <span><strong>${esc(b.title)}</strong><br/><span style="font-size:11px; color:var(--text-muted);">${esc(b.author)} &middot; ${esc(b.year)}</span></span>
            <span class="article-source">${esc(b.source)} &nearr;</span>
          </a>
        `).join('');
        booksSlot.innerHTML = `
          <div class="section-heading">More Books &middot; Open Library</div>
          <div class="link-list">${bookCards}</div>
        `;
      }
    }

    function buildTabPanelHtml() {
      if (activeTab === 'overview') {
        const filteredTotal = cityFilter === 'both'
          ? exactMatches.length
          : exactMatches.filter(ev => getDomain(ev) === cityFilter).length;
        const tourCount = filteredTotal > 0 ? filteredTotal : exactMatches.length;

        return `
          <div>
            <div class="ev-badges">
              <span class="ev-badge history">${esc(nation.formedLabel)}</span>
              <span class="ev-badge neutral">Capital: ${esc(nation.capital)}</span>
            </div>
            <p class="dossier-tagline">${esc((deep && deep.tagline) || nation.summary)}</p>
          </div>

          <section>
            <div class="quick-facts-grid">
              ${quickFacts.map(qf => `
                <div class="quick-fact-card">
                  <div class="qf-label">${esc(qf.label)}</div>
                  <div class="qf-value">${esc(qf.value)}</div>
                </div>
              `).join('')}
            </div>
          </section>

          <section>
            <div class="dossier-cta-row">
              ${exactMatches.length ? `
              <button class="tour-country-cta" id="btn-tour-country">
                <span>Tour All ${tourCount} Moments in ${esc(nation.country)}</span>
                <span>Start Guided Tour &rarr;</span>
              </button>` : ''}
              <button class="compare-country-cta" id="btn-compare-country">
                <span>Compare With Another Country</span>
                <span>&#8644;</span>
              </button>
            </div>
          </section>

          ${(nation.dailyLife && nation.dailyLife.length) ? `
          <section>
            <div class="section-heading">If You Lived Here &mdash; Then vs. Now</div>
            <div class="nation-daily-grid">
              ${nation.dailyLife.map(dl => renderDailyLifeCardHtml(dl, true)).join('')}
            </div>
          </section>` : ''}

          <section class="ev-story">
            <div class="section-heading">How ${esc(nation.country)} Formed</div>
            ${(nation.overview || []).map(p => `<p>${annotateGlossaryHtml(p)}</p>`).join('')}
          </section>

          <section>
            <div class="section-heading">Key Founding Milestones</div>
            <ul class="why-list">
              ${(nation.milestones || []).map(m => `<li><strong>${esc(m.year)} &mdash; ${esc(m.title)}:</strong> ${esc(m.note)}</li>`).join('')}
            </ul>
          </section>

          ${keyFigures.length ? `
          <section>
            <div class="section-heading">Key National Figures</div>
            <div class="figures-grid">
              ${keyFigures.map(f => `
                <div class="figure-chip">
                  <div class="figure-name">${esc(f.name)}</div>
                  <div class="figure-role">${esc(f.role)}</div>
                </div>
              `).join('')}
            </div>
          </section>` : ''}

          ${nation.evidence ? `
          <section>
            <div class="section-heading">Founding Proof &amp; Archives</div>
            <div class="evidence-box">${esc(nation.evidence)}</div>
          </section>` : ''}

          ${(() => {
            const nQuiz = window.CHRONO_QUIZZES && window.CHRONO_QUIZZES.nations && window.CHRONO_QUIZZES.nations[nation.id];
            if (!nQuiz) return '';
            const qKey = 'nation:' + nation.id;
            const masteredList = callbacks.masteredQuizzes || [];
            const isMastered = masteredList.includes(qKey);
            return `
              <section id="nation-quick-check-section">
                <div class="section-heading">Country Mastery Check</div>
                ${renderQuickCheckCardHtml(nQuiz, {
                  isMastered,
                  wrongIdx: nationQuizWrongIdx,
                  kicker: '1-Question Mastery Check'
                })}
              </section>
            `;
          })()}
        `;
      }

      if (activeTab === 'eras') {
        return `
          <section>
            <div class="section-heading">${erasList.length} Domestic Historical Eras</div>
            <div class="era-timeline">
              ${erasList.map(era => `
                <article class="era-item">
                  <span class="era-period-badge">${esc(era.period || era.years || '')}</span>
                  <h3 class="era-item-title">${esc(era.title || '')}</h3>
                  <p class="era-item-narrative">${annotateGlossaryHtml(era.narrative || era.summary || era.description || '')}</p>
                  ${era.keyMoment ? `
                  <div class="era-key-moment">
                    <strong>Key Turning Moment</strong>
                    ${esc(era.keyMoment)}
                  </div>` : ''}
                </article>
              `).join('')}
            </div>
          </section>
        `;
      }

      if (activeTab === 'pillars') {
        return `
          <section>
            <div class="section-heading">4 Pillars of ${esc(nation.country)}</div>
            <div class="pillars-grid">
              ${pillars.map(p => `
                <article class="pillar-card ${esc(p.key)}">
                  <div class="pillar-head">
                    <div class="pillar-icon">${p.icon}</div>
                    <div>
                      <div class="pillar-kicker">${esc(p.kicker)}</div>
                      <div class="pillar-title">${esc(p.title)}</div>
                    </div>
                  </div>
                  <div class="pillar-body">${annotateGlossaryHtml(p.body)}</div>
                  ${p.highlight ? `<div class="pillar-highlight">${esc(p.highlight)}</div>` : ''}
                </article>
              `).join('')}
            </div>
          </section>
        `;
      }

      if (activeTab === 'chronicles') {
        const filteredCityEvents = cityFilter === 'both'
          ? exactMatches
          : exactMatches.filter(ev => getDomain(ev) === cityFilter);
        const counts = {
          both: exactMatches.length,
          history: exactMatches.filter(ev => getDomain(ev) === 'history').length,
          science: exactMatches.filter(ev => getDomain(ev) === 'science').length,
          economics: exactMatches.filter(ev => getDomain(ev) === 'economics').length,
          culture: exactMatches.filter(ev => getDomain(ev) === 'culture').length
        };
        const filterDefs = [
          { id: 'both', label: `All (${counts.both})` },
          { id: 'history', label: `History (${counts.history})` },
          { id: 'science', label: `Science (${counts.science})` },
          { id: 'economics', label: `Economics (${counts.economics})` },
          { id: 'culture', label: `Culture (${counts.culture})` }
        ];

        return `
          <section>
            <div class="section-heading">City Chronicles in ${esc(nation.country)} (${filteredCityEvents.length})</div>
            <div class="city-filter-row">
              ${filterDefs.map(f => `
                <button class="city-filter-pill ${cityFilter === f.id ? 'active' : ''}" data-city-filter="${esc(f.id)}">${esc(f.label)}</button>
              `).join('')}
            </div>
            <div class="link-list">
              ${filteredCityEvents.length
                ? filteredCityEvents.map(renderEventCardHtml).join('')
                : `<div class="empty-state">No ${esc(cityFilter)} chronicles found in ${esc(nation.country)}. Try another domain pill above!</div>`}
            </div>
          </section>
        `;
      }

      // Tab 5: Library & Wiki
      return `
        <section id="live-knowledge-slot">
          <div class="empty-state" style="padding:18px;">Loading extended encyclopedia overview from Wikipedia&hellip;</div>
        </section>
        <section id="live-books-slot"></section>
        ${(nation.books || []).length ? `
        <section>
          <div class="section-heading">Curated Essential Books</div>
          <div class="link-list">
            ${nation.books.map(b => `<div class="book-card"><div class="book-title">${esc(b.title)}</div><div class="book-meta">${esc(b.author)} &middot; ${esc(b.year)}</div><div class="book-note">${esc(b.note)}</div></div>`).join('')}
          </div>
        </section>` : ''}
        ${(nation.articles || []).length ? `
        <section>
          <div class="section-heading">Curated External Archives</div>
          <div class="link-list">
            ${nation.articles.map(a => `<a class="article-link" href="${esc(a.url)}" target="_blank" rel="noopener noreferrer"><span>${esc(a.label)}</span><span class="article-source">${esc(a.source)} &nearr;</span></a>`).join('')}
          </div>
        </section>` : ''}
      `;
    }

    function renderDossierBody() {
      const tabs = [
        { id: 'overview', label: 'Overview' },
        { id: 'eras', label: 'Domestic Eras', count: erasList.length },
        { id: 'pillars', label: '4 Pillars' },
        { id: 'chronicles', label: 'City Chronicles', count: exactMatches.length },
        { id: 'library', label: 'Library & Wiki' }
      ];

      const bodyEl = container.querySelector('#country-dossier-body');
      if (!bodyEl) return;
      bodyEl.innerHTML = `
        <div class="dossier-tabs" role="tablist" aria-label="Country Dossier Sections">
          ${tabs.map(t => `
            <button class="dossier-tab-btn ${activeTab === t.id ? 'active' : ''}" data-dossier-tab="${esc(t.id)}" role="tab" aria-selected="${activeTab === t.id}">
              <span>${esc(t.label)}</span>
              ${t.count != null ? `<span class="dossier-tab-count">${t.count}</span>` : ''}
            </button>
          `).join('')}
        </div>
        ${buildTabPanelHtml()}
      `;

      bodyEl.querySelectorAll('[data-dossier-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
          activeTab = btn.getAttribute('data-dossier-tab');
          if (callbacks.onTabChange) callbacks.onTabChange(activeTab);
          renderDossierBody();
          container.scrollTop = 0;
        });
      });

      const tourBtn = bodyEl.querySelector('#btn-tour-country');
      if (tourBtn && callbacks.onTourCountry) {
        tourBtn.addEventListener('click', () => callbacks.onTourCountry(nation.country));
      }
      const compareCountryBtn = bodyEl.querySelector('#btn-compare-country');
      if (compareCountryBtn && callbacks.onCompareCountry) {
        compareCountryBtn.addEventListener('click', () => callbacks.onCompareCountry(nation.id));
      }

      bodyEl.querySelectorAll('[data-city-filter]').forEach(btn => {
        btn.addEventListener('click', () => {
          cityFilter = btn.getAttribute('data-city-filter');
          if (callbacks.onChangeAspectFilter) {
            callbacks.onChangeAspectFilter(cityFilter);
          } else {
            renderDossierBody();
          }
        });
      });

      bodyEl.querySelectorAll('[data-open-ev]').forEach(btn => {
        btn.addEventListener('click', () => callbacks.onOpenEvent(btn.getAttribute('data-open-ev')));
      });

      const nQuiz = window.CHRONO_QUIZZES && window.CHRONO_QUIZZES.nations && window.CHRONO_QUIZZES.nations[nation.id];
      if (nQuiz) {
        const qKey = 'nation:' + nation.id;
        bodyEl.querySelectorAll('[data-qc-opt]').forEach(btn => {
          btn.addEventListener('click', () => {
            const idx = Number(btn.getAttribute('data-qc-opt'));
            if (idx === nQuiz.correctIndex) {
              nationQuizWrongIdx = null;
              if (callbacks.onMasterQuiz) callbacks.onMasterQuiz(qKey, nQuiz.badgeTitle);
              renderDossierBody();
            } else {
              nationQuizWrongIdx = idx;
              renderDossierBody();
            }
          });
        });
      }

      if (activeTab === 'library' && cachedLivePayload) {
        applyLiveSlotsToDom(cachedLivePayload);
      }
    }

    container.innerHTML = `
      <div class="drawer-hero">
        <div class="archival-plate">
          <div class="archival-ring"></div>
          <div class="archival-year" style="font-size:32px; color:rgba(245,239,226,.85);">${esc(nation.country)}</div>
          <div class="archival-label">${esc(nation.formedLabel)}</div>
        </div>
        <div class="hero-scrim"></div>
        <div class="drawer-top-btns">
          <span></span>
          <div class="drawer-top-actions">
            ${renderExpandBtnHtml(isWide)}
            <button class="round-btn" id="drawer-close-btn" title="Close (Esc)" aria-label="Close panel">&times;</button>
          </div>
        </div>
      </div>
      <div class="drawer-body" id="country-dossier-body"></div>
    `;

    container.querySelector('#drawer-close-btn').addEventListener('click', callbacks.onClose);
    const expandBtn = container.querySelector('#drawer-expand-btn');
    if (expandBtn && callbacks.onToggleWide) {
      expandBtn.addEventListener('click', () => callbacks.onToggleWide());
    }

    renderDossierBody();
    container.scrollTop = 0;

    // Live multi-source enrichment (populates hero photo immediately & caches wiki/books for Library tab)
    const nationTitle = 'History of ' + nation.country;
    const nationWiki = nation.articles ? nation.articles.find(a => (a.url || '').includes('wikipedia.org')) : null;
    if (window.ChronosKnowledge) {
      const token = ++activeEnrichToken;
      window.ChronosKnowledge.enrich({
        id: 'nation_' + nation.id,
        title: nationTitle,
        wikiUrl: nationWiki ? nationWiki.url : null,
        bookQuery: 'History of ' + nation.country
      }, (partial) => {
        if (token !== activeEnrichToken || !partial) return;
        cachedLivePayload = partial;
        applyLiveSlotsToDom(partial);
      }).then((finalData) => {
        if (token !== activeEnrichToken || !finalData) return;
        cachedLivePayload = finalData;
        applyLiveSlotsToDom(finalData);
      }).catch(() => {});
    }
  }

  function renderNationsGrid(container, nations, onSelectNation) {
    container.innerHTML = nations.map(n => `
      <button class="journey-card" data-nation-id="${esc(n.id)}">
        <div class="jc-meta">
          <span style="color:var(--gold); font-weight:600;">${n.deep ? '5-Era Deep Atlas' : 'Country Profile'}</span>
          <span style="color:var(--text-muted);">${esc(n.capital)}</span>
        </div>
        <div class="jc-title">${esc(n.country)}</div>
        <div class="jc-sub">${esc(n.summary)}</div>
        <div class="jc-cta">Enter Deep-Dive &rarr;</div>
      </button>
    `).join('');

    container.querySelectorAll('[data-nation-id]').forEach(btn => {
      btn.addEventListener('click', () => onSelectNation(btn.getAttribute('data-nation-id')));
    });
  }

  function renderJourneysGrid(container, journeys, onStart) {
    const journeyMeta = {
      history: { label: 'History Journey', color: 'var(--gold)' },
      science: { label: 'Science Journey', color: 'var(--teal)' },
      economics: { label: 'Economics & Trade', color: 'var(--amber)' },
      culture: { label: 'Art & Culture', color: 'var(--violet)' }
    };
    container.innerHTML = journeys.map(j => {
      const m = journeyMeta[j.aspect] || journeyMeta.history;
      return `
      <button class="journey-card" data-journey-id="${esc(j.id)}">
        <div class="jc-meta">
          <span style="color:${m.color}; font-weight:600;">${esc(m.label)}</span>
          <span style="color:var(--text-muted);">${esc(j.durationLabel)}</span>
        </div>
        <div class="jc-title">${esc(j.title)}</div>
        <div class="jc-sub">${esc(j.subtitle)}</div>
        <div class="jc-cta">Begin Journey &rarr;</div>
      </button>
    `;
    }).join('');

    container.querySelectorAll('[data-journey-id]').forEach(btn => {
      btn.addEventListener('click', () => onStart(btn.getAttribute('data-journey-id')));
    });
  }

  function renderSearchResults(container, query, events, onSelect, extra) {
    const q = (query || '').trim().toLowerCase();
    const nations = (window.CHRONO_NATIONS || []);
    const journeys = (window.CHRONO_JOURNEYS || []);

    const matchedNations = !q ? [] : nations.filter(n => {
      const hay = [n.country, n.capital, n.summary, (n.aliases || []).join(' ')].join(' ').toLowerCase();
      return hay.includes(q);
    }).slice(0, 4);

    const matchedJourneys = !q ? [] : journeys.filter(j => {
      return (j.title + ' ' + j.subtitle + ' ' + j.aspect).toLowerCase().includes(q);
    }).slice(0, 3);

    const list = !q
      ? events.slice().sort((a, b) => a.year - b.year)
      : events.filter(ev => {
          const hay = [
            ev.title, ev.summary, ev.location, ev.country, ev.category, ev.domain || '',
            ev.yearLabel, ev.aspect,
            (ev.keyFigures || []).map(f => f.name).join(' '),
            (ev.books || []).map(b => b.title + ' ' + b.author).join(' ')
          ].join(' ').toLowerCase();
          return hay.includes(q);
        });

    if (!list.length && !matchedNations.length && !matchedJourneys.length) {
      container.innerHTML = `<div class="empty-state">No matches found for &ldquo;${esc(query)}&rdquo;.</div>`;
      return;
    }

    const nationHtml = matchedNations.map(n => `
      <button class="region-event-card" data-search-nation="${esc(n.id)}">
        <div class="rec-top">
          <span>${esc(n.capital)} &middot; ${esc(n.formedLabel)}</span>
          <span style="color:var(--gold); font-weight:600; text-transform:uppercase;">Country</span>
        </div>
        <div class="rec-title">${esc(n.country)}</div>
        <div class="rec-summary">${esc(n.summary)}</div>
      </button>
    `).join('');

    const journeyHtml = matchedJourneys.map(j => `
      <button class="region-event-card" data-search-journey="${esc(j.id)}">
        <div class="rec-top">
          <span>${esc(j.durationLabel)}</span>
          <span style="color:var(--teal); font-weight:600; text-transform:uppercase;">Journey</span>
        </div>
        <div class="rec-title">${esc(j.title)}</div>
        <div class="rec-summary">${esc(j.subtitle)}</div>
      </button>
    `).join('');

    const evHtml = list.map(ev => {
      const dom = getDomain(ev);
      const meta = DOMAIN_META[dom] || DOMAIN_META.history;
      return `
      <button class="region-event-card" data-search-ev="${esc(ev.id)}">
        <div class="rec-top">
          <span>${esc(ev.yearLabel)} &middot; ${esc(ev.location)}</span>
          <span style="color:${meta.color}; font-weight:600; text-transform:uppercase;">${esc(meta.label)}</span>
        </div>
        <div class="rec-title">${esc(ev.title)}</div>
        <div class="rec-summary">${esc(ev.summary)}</div>
      </button>
    `;
    }).join('');

    container.innerHTML = nationHtml + journeyHtml + evHtml;

    container.querySelectorAll('[data-search-ev]').forEach(btn => {
      btn.addEventListener('click', () => onSelect(btn.getAttribute('data-search-ev')));
    });
    if (extra && extra.onSelectNation) {
      container.querySelectorAll('[data-search-nation]').forEach(btn => {
        btn.addEventListener('click', () => extra.onSelectNation(btn.getAttribute('data-search-nation')));
      });
    }
    if (extra && extra.onSelectJourney) {
      container.querySelectorAll('[data-search-journey]').forEach(btn => {
        btn.addEventListener('click', () => extra.onSelectJourney(btn.getAttribute('data-search-journey')));
      });
    }
  }

  function renderSavedModal(container, savedIds, events, callbacks) {
    const savedEvents = savedIds.map(id => events.find(e => e.id === id)).filter(Boolean);
    if (!savedEvents.length) {
      container.innerHTML = `<div class="empty-state">You haven&rsquo;t saved any events yet.<br/>Click the bookmark icon on any story to build your personal history &amp; science reading list.</div>`;
      return;
    }

    const evHtml = savedEvents.map(ev => {
      const dom = getDomain(ev);
      const meta = DOMAIN_META[dom] || DOMAIN_META.history;
      return `
      <button class="region-event-card" data-saved-ev="${esc(ev.id)}">
        <div class="rec-top">
          <span>${esc(ev.yearLabel)} &middot; ${esc(ev.location)}</span>
          <span style="color:${meta.color}; font-weight:600; text-transform:uppercase;">${esc(meta.label)}</span>
        </div>
        <div class="rec-title">${esc(ev.title)}</div>
        <div class="rec-summary">${esc(ev.summary)}</div>
      </button>
    `;
    }).join('');

    const books = [];
    savedEvents.forEach(ev => {
      (ev.books || []).forEach(b => books.push({ ...b, eventTitle: ev.title }));
    });

    const booksHtml = books.map(b => `
      <div class="book-card">
        <div class="book-title">${esc(b.title)}</div>
        <div class="book-meta">${esc(b.author)} &middot; ${esc(b.year)} &middot; from ${esc(b.eventTitle)}</div>
        <div class="book-note">${esc(b.note)}</div>
      </div>
    `).join('');

    container.innerHTML = `
      <div class="section-heading">Saved Events (${savedEvents.length})</div>
      <div class="link-list">${evHtml}</div>
      ${booksHtml ? `<div class="section-heading" style="margin-top:8px;">Books From Your List (${books.length})</div><div class="link-list">${booksHtml}</div>` : ''}
    `;

    container.querySelectorAll('[data-saved-ev]').forEach(btn => {
      btn.addEventListener('click', () => callbacks.onOpenEvent(btn.getAttribute('data-saved-ev')));
    });
  }

  function renderGlossaryModal(container, state) {
    const glossary = Array.isArray(window.CHRONO_GLOSSARY) ? window.CHRONO_GLOSSARY : [];
    if (!glossary.length) {
      container.innerHTML = `<div class="empty-state">Glossary entries are not loaded yet.</div>`;
      return;
    }
    const category = (state && state.category) || 'All';
    const q = ((state && state.query) || '').trim().toLowerCase();

    const filtered = glossary.filter(item => {
      if (!item) return false;
      if (category !== 'All' && item.category !== category) return false;
      if (!q) return true;
      const hay = [
        item.term,
        item.category,
        item.simple,
        item.whyStudentsCare,
        item.example,
        Array.isArray(item.matches) ? item.matches.join(' ') : ''
      ].join(' ').toLowerCase();
      return hay.includes(q);
    });

    if (!filtered.length) {
      container.innerHTML = `<div class="empty-state">No glossary terms match &ldquo;${esc(state.query || category)}&rdquo;.</div>`;
      return;
    }

    container.innerHTML = `
      <div class="glossary-count-bar">Showing ${filtered.length} of ${glossary.length} plain-English concepts</div>
      <div class="glossary-grid">
        ${filtered.map(item => `
          <article class="glossary-card">
            <div class="gc-top">
              <span class="gc-cat">${esc(item.category || 'Concept')}</span>
            </div>
            <h3 class="gc-term">${esc(item.term)}</h3>
            <p class="gc-simple">${esc(item.simple || '')}</p>
            ${item.whyStudentsCare ? `<div class="gc-row"><strong>Why Students Care:</strong> ${esc(item.whyStudentsCare)}</div>` : ''}
            ${item.example ? `<div class="gc-row"><strong>In History:</strong> ${esc(item.example)}</div>` : ''}
          </article>
        `).join('')}
      </div>
    `;
  }

  const COMPARE_PERIODS = [
    { id: 'all', label: 'All Eras', min: -Infinity, max: Infinity },
    { id: 'antiquity', label: 'Antiquity (≤500 CE)', min: -Infinity, max: 500 },
    { id: 'middle', label: 'Middle Ages (500–1300)', min: 500, max: 1300 },
    { id: 'early-modern', label: 'Early Modern (1300–1650)', min: 1300, max: 1650 },
    { id: 'revolutions', label: 'Age of Revolutions (1650–1900)', min: 1650, max: 1900 },
    { id: 'modern', label: 'Modern World (1900+)', min: 1900, max: Infinity }
  ];

  function parsePeriodRange(periodStr) {
    const s = String(periodStr || '');
    if (!s) return null;
    if (/BP\b/i.test(s)) {
      const m = s.match(/([\d,]+)/);
      const bp = m ? Number(m[1].replace(/,/g, '')) : 10000;
      return [-bp, -1000];
    }
    const parts = s.split(/[–—-]|\bto\b/i).map(p => p.trim()).filter(Boolean);
    const hasTrailingBce = /\bBCE\b|\bBC\b/i.test(s) && !/\bCE\b|\bAD\b/i.test(s);
    const parsePart = (part, isStart) => {
      if (!part) return null;
      if (/present|today|now/i.test(part)) return 2026;
      const m = part.match(/([\d,]+)/);
      if (!m) return null;
      let yr = Number(m[1].replace(/,/g, ''));
      if (/\bBCE\b|\bBC\b/i.test(part) || (isStart && hasTrailingBce)) {
        yr = -yr;
      }
      return yr;
    };
    const start = parsePart(parts[0], true);
    const end = parts.length > 1 ? parsePart(parts[parts.length - 1], false) : start;
    if (start == null && end == null) return null;
    const a = start != null ? start : end;
    const b = end != null ? end : start;
    return [Math.min(a, b), Math.max(a, b)];
  }

  function renderCompareModal(container, state, nations, allEvents, callbacks) {
    const compData = window.CHRONO_COMPARISONS || {};
    const presets = Array.isArray(compData.nationPresets) ? compData.nationPresets : [];
    const snapshots = Array.isArray(compData.eraSnapshots) ? compData.eraSnapshots : [];
    const mode = (state && state.mode) || 'countries';

    if (mode === 'snapshots') {
      if (!snapshots.length) {
        container.innerHTML = `<div class="empty-state">Historical World Snapshots are not available right now.</div>`;
        return;
      }
      const activeSnap = snapshots.find(s => s.id === state.snapshotId) || snapshots[0];

      const renderSnapSide = (side, sideLabel) => {
        if (!side) return '';
        const ev = side.eventId ? allEvents.find(x => x.id === side.eventId) : null;
        const nat = side.countryId ? nations.find(x => x.id === side.countryId) : null;
        return `
          <article class="snap-side-card">
            <div class="snap-side-head">
              <div>
                <div class="snap-side-kicker">${esc(sideLabel)}</div>
                <h3 class="snap-side-name">${esc(side.name || '')}</h3>
              </div>
              <div class="snap-side-jumps">
                ${ev ? `<button type="button" class="cmp-jump-btn" data-cmp-ev="${esc(ev.id)}">Map Event &rarr;</button>` : ''}
                ${nat ? `<button type="button" class="cmp-jump-btn" data-cmp-dive="${esc(nat.id)}">Country &rarr;</button>` : ''}
              </div>
            </div>
            <div class="snap-facets">
              <div class="snap-facet">
                <div class="snap-facet-label">Governance</div>
                <div class="snap-facet-val">${annotateGlossaryHtml(side.governance || '')}</div>
              </div>
              <div class="snap-facet">
                <div class="snap-facet-label">Science &amp; Engineering</div>
                <div class="snap-facet-val">${annotateGlossaryHtml(side.scienceAndTech || '')}</div>
              </div>
              <div class="snap-facet">
                <div class="snap-facet-label">Economy &amp; Trade</div>
                <div class="snap-facet-val">${annotateGlossaryHtml(side.economyAndTrade || '')}</div>
              </div>
              <div class="snap-facet">
                <div class="snap-facet-label">Daily Street Life</div>
                <div class="snap-facet-val">${annotateGlossaryHtml(side.dailyLife || '')}</div>
              </div>
            </div>
          </article>
        `;
      };

      container.innerHTML = `
        <div class="snap-pills-bar" role="tablist" aria-label="Historical snapshots">
          ${snapshots.map(s => `
            <button type="button" class="snap-pill ${s.id === activeSnap.id ? 'active' : ''}" data-snap-id="${esc(s.id)}">
              <span class="snap-pill-year">${esc(s.yearLabel || '')}</span>
              <span>${esc(s.title || '')}</span>
            </button>
          `).join('')}
        </div>

        <div class="snap-stage">
          <div class="snap-hero-header">
            <span class="ev-badge history">${esc(activeSnap.yearLabel || '')}</span>
            <h3 class="snap-title">${esc(activeSnap.title || '')}</h3>
          </div>

          ${activeSnap.questionForStudents ? `
          <div class="snap-question-banner">
            <div class="snap-banner-kicker">Guiding Question for Students</div>
            <div class="snap-banner-text">${esc(activeSnap.questionForStudents)}</div>
          </div>` : ''}

          ${activeSnap.sharedConnection ? `
          <div class="snap-connection-banner">
            <div class="snap-banner-kicker">Shared Global Connection</div>
            <div class="snap-banner-text">${annotateGlossaryHtml(activeSnap.sharedConnection)}</div>
          </div>` : ''}

          <div class="compare-two-col">
            ${renderSnapSide(activeSnap.left, 'World A')}
            ${renderSnapSide(activeSnap.right, 'World B')}
          </div>

          ${activeSnap.keyTakeaway ? `
          <div class="snap-takeaway-box">
            <div class="snap-banner-kicker">Key Takeaway</div>
            <div class="snap-banner-text">${annotateGlossaryHtml(activeSnap.keyTakeaway)}</div>
          </div>` : ''}
        </div>
      `;

      container.querySelectorAll('[data-snap-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          callbacks.onStateChange({ snapshotId: btn.getAttribute('data-snap-id') });
        });
      });
      container.querySelectorAll('[data-cmp-ev]').forEach(btn => {
        btn.addEventListener('click', () => callbacks.onOpenEvent(btn.getAttribute('data-cmp-ev')));
      });
      container.querySelectorAll('[data-cmp-dive]').forEach(btn => {
        btn.addEventListener('click', () => callbacks.onOpenNation(btn.getAttribute('data-cmp-dive')));
      });
      return;
    }

    // Mode 1: Compare Any 2 Countries
    if (!nations.length) {
      container.innerHTML = `<div class="empty-state">No countries loaded to compare.</div>`;
      return;
    }

    const leftNation = nations.find(n => n.id === state.leftNationId) || nations[0];
    const rightNation = nations.find(n => n.id === state.rightNationId) || nations[1] || nations[0];
    const periodObj = COMPARE_PERIODS.find(p => p.id === state.period) || COMPARE_PERIODS[0];

    const matchingPreset = presets.find(
      p => (p.left === leftNation.id && p.right === rightNation.id) ||
           (p.right === leftNation.id && p.left === rightNation.id)
    );

    const getNationEvents = (nation) => {
      return allEvents.filter(ev => {
        if (callbacks.isEventInCountry) return callbacks.isEventInCountry(ev, nation.country);
        const c = (ev.country || '').toLowerCase().trim();
        return c === nation.country.toLowerCase();
      }).sort((a, b) => a.year - b.year);
    };

    const filterByPeriod = (nation) => {
      const deep = nation.deep || (window.CHRONO_DEEP_CHRONICLES && window.CHRONO_DEEP_CHRONICLES[nation.id]) || null;
      const rawEras = (deep && Array.isArray(deep.eras) && deep.eras.length)
        ? deep.eras
        : (nation.milestones || []).map(m => ({ period: m.year, title: m.title, narrative: m.note, keyMoment: '' }));
      const rawEvents = getNationEvents(nation);

      if (periodObj.id === 'all') {
        return { eras: rawEras, events: rawEvents };
      }
      const eras = rawEras.filter(er => {
        const range = parsePeriodRange(er.period || er.years);
        if (!range) return false;
        return range[0] <= periodObj.max && range[1] >= periodObj.min;
      });
      const events = rawEvents.filter(ev => ev.year >= periodObj.min && ev.year <= periodObj.max);
      return { eras, events };
    };

    const leftTimeline = filterByPeriod(leftNation);
    const rightTimeline = filterByPeriod(rightNation);

    const leftDeep = leftNation.deep || (window.CHRONO_DEEP_CHRONICLES && window.CHRONO_DEEP_CHRONICLES[leftNation.id]) || null;
    const rightDeep = rightNation.deep || (window.CHRONO_DEEP_CHRONICLES && window.CHRONO_DEEP_CHRONICLES[rightNation.id]) || null;
    const leftPillars = extractPillars(leftNation, leftDeep);
    const rightPillars = extractPillars(rightNation, rightDeep);

    const renderOriginsCard = (nation, deep) => `
      <div class="cmp-card">
        <div class="cmp-card-top">
          <div>
            <h3 class="cmp-country-name">${esc(nation.country)}</h3>
            <div class="cmp-meta-line">Capital: <strong>${esc(nation.capital)}</strong> &middot; ${esc(nation.formedLabel)}</div>
          </div>
          <button type="button" class="cmp-dive-btn" data-cmp-dive="${esc(nation.id)}">Dive Into ${esc(nation.country)} &rarr;</button>
        </div>
        <p class="cmp-summary">${annotateGlossaryHtml((deep && deep.tagline) || nation.summary || '')}</p>
      </div>
    `;

    const renderTimelineCol = (nation, data) => `
      <div class="cmp-card">
        <div class="cmp-col-header">${esc(nation.country)} &middot; ${esc(periodObj.label)}</div>
        ${data.eras.length ? `
          <div class="cmp-sublist">
            ${data.eras.map(er => `
              <div class="cmp-era-chip">
                <div class="cmp-era-period">${esc(er.period || er.years || '')}</div>
                <div class="cmp-era-title">${esc(er.title || '')}</div>
                <div class="cmp-era-text">${annotateGlossaryHtml(er.keyMoment || er.narrative || er.summary || '')}</div>
              </div>
            `).join('')}
          </div>` : `<div class="cmp-empty-mini">No domestic chronicle era tagged for ${esc(periodObj.label)}.</div>`}
        ${data.events.length ? `
          <div class="cmp-sublist" style="margin-top:10px;">
            <div class="cmp-sub-label">Pinned Map Events (${data.events.length})</div>
            ${data.events.map(ev => `
              <button type="button" class="cmp-event-btn" data-cmp-ev="${esc(ev.id)}">
                <span class="cmp-ev-year">${esc(ev.yearLabel)}</span>
                <span class="cmp-ev-title">${esc(ev.title)}</span>
                <span class="cmp-ev-loc">${esc(ev.location)}</span>
              </button>
            `).join('')}
          </div>` : `<div class="cmp-empty-mini" style="margin-top:8px;">No pinned map events in ${esc(periodObj.label)}.</div>`}
      </div>
    `;

    const renderDailyCol = (nation) => {
      const list = Array.isArray(nation.dailyLife) ? nation.dailyLife : [];
      return `
        <div class="cmp-card">
          <div class="cmp-col-header">${esc(nation.country)} &mdash; Everyday Life</div>
          ${list.length
            ? `<div class="cmp-daily-stack">${list.map(dl => renderDailyLifeCardHtml(dl, true)).join('')}</div>`
            : `<div class="cmp-empty-mini">Everyday life vignettes for ${esc(nation.country)} are not available yet.</div>`}
        </div>
      `;
    };

    const nationOptionsHtml = (selectedId) => nations.map(n =>
      `<option value="${esc(n.id)}" ${n.id === selectedId ? 'selected' : ''}>${esc(n.country)} (${esc(n.capital)})</option>`
    ).join('');

    container.innerHTML = `
      ${presets.length ? `
      <div class="cmp-presets-wrap">
        <span class="cmp-presets-label">Presets:</span>
        <div class="cmp-presets-bar">
          ${presets.map(p => {
            const isMatch = (p.left === leftNation.id && p.right === rightNation.id) || (p.right === leftNation.id && p.left === rightNation.id);
            return `<button type="button" class="cmp-preset-chip ${isMatch ? 'active' : ''}" data-preset-left="${esc(p.left)}" data-preset-right="${esc(p.right)}">${esc(p.label)}</button>`;
          }).join('')}
        </div>
      </div>` : ''}

      ${matchingPreset && matchingPreset.hook ? `
      <div class="cmp-hook-banner">
        <strong>Why Compare Them:</strong> ${esc(matchingPreset.hook)}
      </div>` : ''}

      <div class="cmp-selectors-row">
        <div class="cmp-select-box">
          <label for="cmp-left-select" class="cmp-select-label">Country A</label>
          <select id="cmp-left-select" class="cmp-select">${nationOptionsHtml(leftNation.id)}</select>
        </div>
        <button type="button" class="cmp-swap-btn" id="cmp-swap-btn" title="Swap Country A and Country B">&#8644; Swap</button>
        <div class="cmp-select-box">
          <label for="cmp-right-select" class="cmp-select-label">Country B</label>
          <select id="cmp-right-select" class="cmp-select">${nationOptionsHtml(rightNation.id)}</select>
        </div>
      </div>

      <div class="cmp-period-bar" role="group" aria-label="Parallel Era Synchronizer">
        ${COMPARE_PERIODS.map(p => `
          <button type="button" class="cmp-period-pill ${p.id === periodObj.id ? 'active' : ''}" data-cmp-period="${esc(p.id)}">${esc(p.label)}</button>
        `).join('')}
      </div>

      <div class="cmp-section">
        <div class="section-heading">1. Origins, Capital &amp; Formation</div>
        <div class="compare-two-col">
          ${renderOriginsCard(leftNation, leftDeep)}
          ${renderOriginsCard(rightNation, rightDeep)}
        </div>
      </div>

      <div class="cmp-section">
        <div class="section-heading">2. Parallel Timeline &mdash; ${esc(periodObj.label)}</div>
        <div class="compare-two-col">
          ${renderTimelineCol(leftNation, leftTimeline)}
          ${renderTimelineCol(rightNation, rightTimeline)}
        </div>
      </div>

      <div class="cmp-section">
        <div class="section-heading">3. Four Pillars Head-to-Head</div>
        <div class="cmp-pillars-rows">
          ${leftPillars.map((lp, i) => {
            const rp = rightPillars[i] || lp;
            return `
              <div class="cmp-pillar-row">
                <div class="cmp-pillar-row-head ${esc(lp.key)}">${lp.icon} <span>${esc(lp.kicker)}</span></div>
                <div class="compare-two-col">
                  <div class="cmp-pillar-cell">
                    <div class="cmp-pillar-nation">${esc(leftNation.country)} &middot; ${esc(lp.title)}</div>
                    <div class="cmp-pillar-text">${annotateGlossaryHtml(lp.body)}</div>
                  </div>
                  <div class="cmp-pillar-cell">
                    <div class="cmp-pillar-nation">${esc(rightNation.country)} &middot; ${esc(rp.title)}</div>
                    <div class="cmp-pillar-text">${annotateGlossaryHtml(rp.body)}</div>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="cmp-section">
        <div class="section-heading">4. Everyday Human Life &mdash; If You Lived Here</div>
        <div class="compare-two-col">
          ${renderDailyCol(leftNation)}
          ${renderDailyCol(rightNation)}
        </div>
      </div>
    `;

    container.querySelectorAll('[data-preset-left]').forEach(btn => {
      btn.addEventListener('click', () => {
        callbacks.onStateChange({
          leftNationId: btn.getAttribute('data-preset-left'),
          rightNationId: btn.getAttribute('data-preset-right')
        });
      });
    });

    const leftSel = container.querySelector('#cmp-left-select');
    const rightSel = container.querySelector('#cmp-right-select');
    const swapBtn = container.querySelector('#cmp-swap-btn');
    if (leftSel) {
      leftSel.addEventListener('change', () => callbacks.onStateChange({ leftNationId: leftSel.value }));
    }
    if (rightSel) {
      rightSel.addEventListener('change', () => callbacks.onStateChange({ rightNationId: rightSel.value }));
    }
    if (swapBtn) {
      swapBtn.addEventListener('click', () => {
        callbacks.onStateChange({ leftNationId: rightNation.id, rightNationId: leftNation.id });
      });
    }

    container.querySelectorAll('[data-cmp-period]').forEach(btn => {
      btn.addEventListener('click', () => {
        callbacks.onStateChange({ period: btn.getAttribute('data-cmp-period') });
      });
    });

    container.querySelectorAll('[data-cmp-dive]').forEach(btn => {
      btn.addEventListener('click', () => callbacks.onOpenNation(btn.getAttribute('data-cmp-dive')));
    });

    container.querySelectorAll('[data-cmp-ev]').forEach(btn => {
      btn.addEventListener('click', () => callbacks.onOpenEvent(btn.getAttribute('data-cmp-ev')));
    });
  }

  // ==================== ROUTES EXPLORER PANEL ====================
  function renderRoutesPanel(container, routes, allEvents, state, callbacks) {
    if (!container) return;
    const list = Array.isArray(routes) ? routes : [];
    if (!list.length) {
      container.innerHTML = `<div class="empty-state" style="padding:20px;">Historical trade, voyaging &amp; campaign routes are not loaded yet.</div>`;
      return;
    }
    const isParchment = state && state.theme === 'parchment';
    const highlightedId = state && state.highlightedRouteId;

    container.innerHTML = list.map(r => {
      const swatchColor = (isParchment && r.parchmentColor) ? r.parchmentColor : (r.color || 'var(--gold)');
      const domMeta = DOMAIN_META[r.domain] || DOMAIN_META.economics;
      const isActive = highlightedId === r.id;
      const stopsHtml = (r.stopEventIds || []).map(sid => {
        const ev = allEvents.find(e => e.id === sid);
        const label = ev ? `${ev.title} (${ev.yearLabel})` : sid;
        return `<button type="button" class="route-stop-chip" data-route-stop="${esc(sid)}">${esc(label)}</button>`;
      }).join('');

      return `
        <div class="route-card ${isActive ? 'active' : ''}" data-route-id="${esc(r.id)}" role="button" tabindex="0">
          <div class="route-card-top">
            <span class="route-swatch-title">
              <span class="route-swatch" style="background:${esc(swatchColor)}; box-shadow:0 0 8px ${esc(swatchColor)};"></span>
              <span class="route-name">${esc(r.name || r.title || 'Historical Route')}</span>
            </span>
            <span class="route-period">${esc(r.periodLabel || '')}</span>
          </div>
          <div class="route-meta-row">
            <span class="route-domain-tag" style="color:${domMeta.color};">${esc(domMeta.label)}</span>
            <span class="route-carried"><strong>Carried:</strong> ${esc(r.carried || '')}</span>
          </div>
          <p class="route-story">${esc(r.story || '')}</p>
          ${stopsHtml ? `
            <div class="route-stops-row">
              <span class="route-stops-label">Key Stops:</span>
              <div class="route-stops-chips">${stopsHtml}</div>
            </div>` : ''}
        </div>
      `;
    }).join('');

    container.querySelectorAll('[data-route-id]').forEach(card => {
      const rid = card.getAttribute('data-route-id');
      const selectRoute = () => {
        const route = list.find(x => x.id === rid);
        if (route && callbacks && callbacks.onSelectRoute) callbacks.onSelectRoute(route);
      };
      card.addEventListener('click', selectRoute);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectRoute();
        }
      });
    });

    container.querySelectorAll('[data-route-stop]').forEach(chip => {
      chip.addEventListener('click', (e) => {
        e.stopPropagation();
        if (callbacks && callbacks.onSelectStop) {
          callbacks.onSelectStop(chip.getAttribute('data-route-stop'));
        }
      });
    });
  }

  // ==================== TIME DETECTIVE MINI-GAME HUD ====================
  function renderDetectiveCase(container, state, allEvents, callbacks) {
    if (!container) return;
    const { phase, caseIndex, totalCases, currentCase, clueLevel, score, bestScore, lastResult, roundHistory } = state;

    if (phase === 'summary') {
      const rankTitle = score >= 1200 ? 'Grand Chronos Detective'
        : score >= 850 ? 'Master Cartographer'
        : score >= 500 ? 'Senior Field Historian'
        : score >= 250 ? 'Rising Wayfinder'
        : 'Apprentice Sleuth';

      container.innerHTML = `
        <div class="det-summary-card">
          <div class="det-summary-trophy">&#127942;</div>
          <div class="det-summary-kicker">5-Case Round Complete</div>
          <h3 class="det-summary-rank">${esc(rankTitle)}</h3>
          <div class="det-summary-scores">
            <div class="det-sum-tile">
              <span class="det-sum-num">${score}</span>
              <span class="det-sum-lbl">Round Score</span>
            </div>
            <div class="det-sum-tile">
              <span class="det-sum-num">${bestScore}</span>
              <span class="det-sum-lbl">All-Time Best</span>
            </div>
          </div>
          <div class="det-history-list">
            ${(roundHistory || []).map((item, idx) => `
              <div class="det-hist-row">
                <span class="det-hist-name">${idx + 1}. ${esc(item.title)}</span>
                <span class="det-hist-pts ${esc(item.tierKey)}">+${item.points} pts (${item.distanceKm.toLocaleString()} km)</span>
              </div>
            `).join('')}
          </div>
          <button type="button" class="det-primary-btn" id="det-new-round">Play New 5-Case Round</button>
        </div>
      `;

      const newBtn = container.querySelector('#det-new-round');
      if (newBtn && callbacks.onNewRound) newBtn.addEventListener('click', callbacks.onNewRound);
      return;
    }

    if (!currentCase) {
      container.innerHTML = `<div class="empty-state" style="padding:18px;">No Time Detective cases are available for this difficulty filter yet.</div>`;
      return;
    }

    const clues = Array.isArray(currentCase.clues) ? currentCase.clues : [];
    const targetEv = currentCase.targetEventId ? allEvents.find(e => e.id === currentCase.targetEventId) : null;
    const domMeta = DOMAIN_META[currentCase.domain] || DOMAIN_META.history;

    if (phase === 'solved' && lastResult) {
      const evTitle = targetEv ? targetEv.title : currentCase.country;
      const evYear = currentCase.yearLabel || (targetEv ? targetEv.yearLabel : '');
      const isLast = caseIndex + 1 >= totalCases;

      container.innerHTML = `
        <div class="det-result-box">
          <div class="det-tier-badge ${esc(lastResult.tierKey)}">
            ${esc(lastResult.tierLabel)} +${lastResult.points} pts &middot; ${lastResult.distanceKm.toLocaleString()} km away
          </div>
          <div class="det-result-meta">
            <span>${esc(evYear)}</span> &middot; <span>${esc(currentCase.country)}</span>
          </div>
          <h3 class="det-result-title">${esc(evTitle)}</h3>
          <p class="det-result-debrief">${esc(currentCase.debrief || '')}</p>
          <div class="det-result-actions">
            ${targetEv ? `<button type="button" class="det-secondary-btn" id="det-read-story">Read Full Story</button>` : ''}
            <button type="button" class="det-primary-btn" id="det-next-case">
              ${isLast ? 'View Final Rank &#127942;' : 'Next Case &rarr;'}
            </button>
          </div>
        </div>
      `;

      const readBtn = container.querySelector('#det-read-story');
      if (readBtn && callbacks.onReadStory && targetEv) {
        readBtn.addEventListener('click', () => callbacks.onReadStory(targetEv.id));
      }
      const nextBtn = container.querySelector('#det-next-case');
      if (nextBtn && callbacks.onNextCase) {
        nextBtn.addEventListener('click', callbacks.onNextCase);
      }
      return;
    }

    // Guessing state
    const maxPts = clueLevel === 1 ? 300 : clueLevel === 2 ? 225 : 150;
    container.innerHTML = `
      <div class="det-case-meta">
        <span class="det-diff-tag ${esc((currentCase.difficulty || 'explorer').toLowerCase())}">${esc(currentCase.difficulty || 'Explorer')}</span>
        <span class="det-dom-tag" style="color:${domMeta.color};">${esc(domMeta.label)}</span>
        <span class="det-max-pts">Worth up to <strong>${maxPts} pts</strong></span>
      </div>
      <div class="det-clues-stack">
        ${clues[0] ? `<div class="det-clue-item"><span class="det-clue-num">1.</span><span>${esc(clues[0])}</span></div>` : ''}
        ${clueLevel >= 2 && clues[1]
          ? `<div class="det-clue-item revealed"><span class="det-clue-num">2.</span><span>${esc(clues[1])}</span></div>`
          : (clues[1] ? `<button type="button" class="det-clue-btn" id="det-reveal-2">Reveal Clue 2 (Max 225 pts)</button>` : '')}
        ${clueLevel >= 3 && clues[2]
          ? `<div class="det-clue-item revealed"><span class="det-clue-num">3.</span><span>${esc(clues[2])}</span></div>`
          : (clues[2] ? `<button type="button" class="det-clue-btn" id="det-reveal-3">Reveal Clue 3 (Max 150 pts)</button>` : '')}
      </div>
      <div class="det-prompt-footer">
        Spin the globe (or switch to 2D Flat Map) and click anywhere to drop your pin!
      </div>
    `;

    const c2Btn = container.querySelector('#det-reveal-2');
    if (c2Btn && callbacks.onRevealClue) c2Btn.addEventListener('click', () => callbacks.onRevealClue(2));
    const c3Btn = container.querySelector('#det-reveal-3');
    if (c3Btn && callbacks.onRevealClue) c3Btn.addEventListener('click', () => callbacks.onRevealClue(3));
  }

  // ==================== EXPLORER PASSPORT STAMP BOOK ====================
  const PASSPORT_REGIONS = [
    { id: 'oceania', label: 'Oceania', color: '#2ec4b6', nations: ['new-zealand', 'australia'] },
    { id: 'asia', label: 'Asia', color: '#e06464', nations: ['japan', 'korea', 'malaysia', 'singapore', 'taiwan', 'china', 'india', 'russia'] },
    { id: 'mideast', label: 'Middle East & Egypt', color: '#e4b860', nations: ['uae', 'iran', 'iraq', 'palestine', 'egypt', 'turkey'] },
    { id: 'europe', label: 'Europe', color: '#6b9bfa', nations: ['united-kingdom', 'france', 'germany', 'italy', 'spain', 'greece', 'netherlands', 'poland'] },
    { id: 'americas', label: 'Americas', color: '#4ad48c', nations: ['united-states', 'canada', 'mexico', 'cuba'] }
  ];

  function getRegionForNation(nationId) {
    for (let i = 0; i < PASSPORT_REGIONS.length; i++) {
      if (PASSPORT_REGIONS[i].nations.includes(nationId)) return PASSPORT_REGIONS[i];
    }
    return PASSPORT_REGIONS[2];
  }

  function getRegionCrestSvg(regionId) {
    if (regionId === 'oceania') {
      return '<svg viewBox="0 0 36 36" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="18" cy="18" r="14" stroke-dasharray="2 2"/><path d="M8 22c3-2 6 2 10 0s7-2 10 0"/><path d="M18 8l1.6 3.5L23 12l-2.6 2.5.6 3.5-3-1.7-3 1.7.6-3.5L13 12l3.4-.5z"/></svg>';
    }
    if (regionId === 'asia') {
      return '<svg viewBox="0 0 36 36" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="18" cy="13" r="5"/><path d="M7 24c4-3 18-3 22 0M11 28h14M18 5v3M10 8l2 2M26 8l-2 2"/></svg>';
    }
    if (regionId === 'mideast') {
      return '<svg viewBox="0 0 36 36" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="18" cy="18" r="13"/><circle cx="18" cy="18" r="5"/><path d="M18 3v4M18 29v4M3 18h4M29 18h4M8 8l3 3M25 25l3 3M28 8l-3 3M11 25l-3 3"/></svg>';
    }
    if (regionId === 'europe') {
      return '<svg viewBox="0 0 36 36" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 27h20M10 27V14M18 27V14M26 27V14M7 14l11-6 11 6z"/></svg>';
    }
    return '<svg viewBox="0 0 36 36" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="18" cy="18" r="13"/><ellipse cx="18" cy="18" rx="6" ry="13"/><path d="M5 18h26M8 12h20M8 24h20"/></svg>';
  }

  function computePassportStats(passportData, nations, events) {
    const visitedIds = Array.isArray(passportData.visitedIds) ? passportData.visitedIds : [];
    const visitedNations = Array.isArray(passportData.visitedNations) ? passportData.visitedNations : [];
    const masteredQuizzes = Array.isArray(passportData.masteredQuizzes) ? passportData.masteredQuizzes : [];
    const comparisonsRun = Number(passportData.comparisonsRun || 0);
    const detectiveBest = Number(passportData.detectiveBest || 0);

    const visitedEvents = visitedIds.map(id => events.find(e => e.id === id)).filter(Boolean);
    const domainSet = new Set(visitedEvents.map(ev => getDomain(ev)));

    const badges = [
      {
        id: 'first-discovery',
        icon: '&#129517;',
        title: 'First Discovery',
        desc: 'Explore your first historical or scientific moment.',
        unlocked: visitedIds.length >= 1
      },
      {
        id: 'oceania-wayfinder',
        icon: '&#9875;',
        title: 'Oceania Wayfinder',
        desc: 'Visit both Aotearoa New Zealand and Australia.',
        unlocked: visitedNations.includes('new-zealand') && visitedNations.includes('australia')
      },
      {
        id: 'four-domain-polymath',
        icon: '&#10022;',
        title: 'Four-Domain Polymath',
        desc: 'Explore History, Science, Economics & Culture.',
        unlocked: ['history', 'science', 'economics', 'culture'].every(d => domainSet.has(d))
      },
      {
        id: 'country-explorer',
        icon: '&#127758;',
        title: 'Country Explorer',
        desc: 'Dive deep into 5 or more nations.',
        unlocked: visitedNations.length >= 5
      },
      {
        id: 'comparative-thinker',
        icon: '&#8644;',
        title: 'Comparative Thinker',
        desc: 'Use Compare Two Worlds to contrast civilizations.',
        unlocked: comparisonsRun >= 1
      },
      {
        id: 'quiz-scholar',
        icon: '&#9733;',
        title: 'Quiz Scholar',
        desc: 'Earn 3 or more Quick-Check Mastery Seals.',
        unlocked: masteredQuizzes.length >= 3
      },
      {
        id: 'time-detective',
        icon: '&#128269;',
        title: 'Time Detective',
        desc: 'Score 500+ points in Time Detective.',
        unlocked: detectiveBest >= 500
      },
      {
        id: 'global-archivist',
        icon: '&#128220;',
        title: 'Global Archivist',
        desc: 'Discover 25 or more moments across the atlas.',
        unlocked: visitedIds.length >= 25
      }
    ];

    const quizzesObj = window.CHRONO_QUIZZES || {};
    const totalQuizzes = (quizzesObj.nations ? Object.keys(quizzesObj.nations).length : 28) +
                         (quizzesObj.journeys ? Object.keys(quizzesObj.journeys).length : 14);

    const progressScore = visitedIds.length * 2 +
      visitedNations.length * 5 +
      masteredQuizzes.length * 6 +
      Math.floor(detectiveBest / 100);

    let rank = 'Novice Cartographer';
    if (progressScore >= 130) rank = 'Grand Chronos Laureate';
    else if (progressScore >= 70) rank = 'Renaissance Polymath';
    else if (progressScore >= 30) rank = 'Silk Road Scholar';
    else if (progressScore >= 10) rank = 'Maritime Wayfinder';

    const regions = PASSPORT_REGIONS.map(reg => {
      const done = reg.nations.filter(nid => visitedNations.includes(nid)).length;
      const total = reg.nations.length;
      const pct = total ? Math.round((done / total) * 100) : 0;
      return { ...reg, done, total, pct };
    });

    return {
      visitedIds,
      visitedNations,
      masteredQuizzes,
      comparisonsRun,
      detectiveBest,
      visitedEvents,
      badges,
      totalQuizzes,
      rank,
      regions
    };
  }

  function renderPassportModal(container, passportData, nations, events, callbacks) {
    if (!container) return;
    const stats = computePassportStats(passportData, nations, events);
    const radius = 26;
    const circumference = 2 * Math.PI * radius;

    const recentEvents = stats.visitedIds
      .slice()
      .reverse()
      .map(id => events.find(e => e.id === id))
      .filter(Boolean)
      .slice(0, 18);

    container.innerHTML = `
      <div class="pp-rank-banner">
        <div class="pp-rank-left">
          <div class="pp-rank-kicker">Explorer Rank</div>
          <div class="pp-rank-title">${esc(stats.rank)}</div>
        </div>
        <div class="pp-stats-grid">
          <div class="pp-stat-tile">
            <div class="pp-stat-val">${stats.visitedIds.length}/${events.length}</div>
            <div class="pp-stat-lbl">Moments Discovered</div>
          </div>
          <div class="pp-stat-tile">
            <div class="pp-stat-val">${stats.visitedNations.length}/${nations.length}</div>
            <div class="pp-stat-lbl">Country Stamps</div>
          </div>
          <div class="pp-stat-tile">
            <div class="pp-stat-val">${stats.masteredQuizzes.length}/${stats.totalQuizzes}</div>
            <div class="pp-stat-lbl">Mastery Seals</div>
          </div>
          <div class="pp-stat-tile">
            <div class="pp-stat-val">${stats.detectiveBest}</div>
            <div class="pp-stat-lbl">Detective Best</div>
          </div>
        </div>
      </div>

      <section class="pp-section">
        <div class="section-heading">Regional Exploration Progress</div>
        <div class="pp-rings-grid">
          ${stats.regions.map(reg => {
            const offset = circumference - (reg.pct / 100) * circumference;
            return `
              <div class="pp-ring-card">
                <div class="pp-ring-svg-wrap">
                  <svg width="68" height="68" viewBox="0 0 68 68" class="pp-ring-svg">
                    <circle class="pp-ring-track" cx="34" cy="34" r="${radius}"></circle>
                    <circle class="pp-ring-fill" cx="34" cy="34" r="${radius}"
                      style="stroke:${reg.color}; stroke-dasharray:${circumference.toFixed(2)}; stroke-dashoffset:${offset.toFixed(2)};"></circle>
                  </svg>
                  <div class="pp-ring-pct">${reg.pct}%</div>
                </div>
                <div class="pp-ring-name">${esc(reg.label)}</div>
                <div class="pp-ring-count">${reg.done} / ${reg.total} nations</div>
              </div>
            `;
          }).join('')}
        </div>
      </section>

      <section class="pp-section">
        <div class="section-heading">Collectible Achievement Badges (${stats.badges.filter(b => b.unlocked).length}/${stats.badges.length})</div>
        <div class="pp-badges-grid">
          ${stats.badges.map(b => `
            <div class="pp-badge-card ${b.unlocked ? 'unlocked' : 'locked'}">
              <div class="pp-badge-icon">${b.icon}</div>
              <div>
                <div class="pp-badge-title">${esc(b.title)}</div>
                <div class="pp-badge-desc">${esc(b.desc)}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="pp-section">
        <div class="section-heading">Vintage Country Stamp Book (${stats.visitedNations.length}/${nations.length} Stamped &middot; Click any to explore)</div>
        <div class="pp-stamps-grid">
          ${nations.map(n => {
            const reg = getRegionForNation(n.id);
            const isStamped = stats.visitedNations.includes(n.id);
            const hasQuizSeal = stats.masteredQuizzes.includes('nation:' + n.id);
            return `
              <button type="button" class="passport-stamp ${isStamped ? 'stamped' : 'unvisited'} region-${esc(reg.id)}" data-pp-nation="${esc(n.id)}">
                <div class="stamp-perforation">
                  <div class="stamp-top-row">
                    <span class="stamp-region-code">${esc(reg.label.split(' ')[0])}</span>
                    ${hasQuizSeal ? `<span class="stamp-quiz-star" title="Quick-Check Mastered">&#10003; Quiz Seal</span>` : ''}
                  </div>
                  <div class="stamp-emblem">${getRegionCrestSvg(reg.id)}</div>
                  <div class="stamp-country">${esc(n.country)}</div>
                  <div class="stamp-meta">${esc(n.capital)} &middot; ${esc(n.formedLabel)}</div>
                  ${isStamped ? `<div class="stamp-postmark">STAMPED</div>` : `<div class="stamp-blueprint-tag">Unvisited</div>`}
                </div>
              </button>
            `;
          }).join('')}
        </div>
      </section>

      <section class="pp-section">
        <div class="section-heading">Recent Stamped Moments (${stats.visitedIds.length})</div>
        ${recentEvents.length ? `
          <div class="pp-recent-grid">
            ${recentEvents.map(ev => {
              const dom = getDomain(ev);
              const meta = DOMAIN_META[dom] || DOMAIN_META.history;
              return `
                <button type="button" class="region-event-card" data-pp-ev="${esc(ev.id)}">
                  <div class="rec-top">
                    <span>${esc(ev.yearLabel)} &middot; ${esc(ev.location)}</span>
                    <span style="color:${meta.color}; font-weight:600; text-transform:uppercase;">${esc(meta.label)}</span>
                  </div>
                  <div class="rec-title">${esc(ev.title)}</div>
                </button>
              `;
            }).join('')}
          </div>` : `
          <div class="empty-state" style="padding:22px;">Click any pin on the globe or enter a Country Deep-Dive to collect your first stamps!</div>`}
      </section>
    `;

    container.querySelectorAll('[data-pp-nation]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (callbacks && callbacks.onOpenNation) callbacks.onOpenNation(btn.getAttribute('data-pp-nation'));
      });
    });

    container.querySelectorAll('[data-pp-ev]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (callbacks && callbacks.onOpenEvent) callbacks.onOpenEvent(btn.getAttribute('data-pp-ev'));
      });
    });
  }

  window.ChronosUI = {
    formatYear,
    getEraForYear,
    findNation,
    annotateGlossaryHtml,
    initGlossaryPopover,
    hideGlossaryPopover,
    renderEventDrawer,
    renderRegionDrawer,
    renderJourneyQuiz,
    renderJourneysGrid,
    renderNationsGrid,
    renderSearchResults,
    renderSavedModal,
    renderGlossaryModal,
    renderCompareModal,
    renderRoutesPanel,
    renderDetectiveCase,
    computePassportStats,
    renderPassportModal
  };
})();
