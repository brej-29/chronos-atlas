/**
 * Chronos Atlas — Multi-Source Live Knowledge Loader
 * Non-blocking Wikipedia REST + MediaWiki Extracts + Open Library Books.
 * Uses fast thumbnails, redirect resolution, abbreviation mapping, and a capped LRU cache.
 */
(function () {
  'use strict';

  const CACHE_PREFIX = 'chronos_kb_v2_';
  const MAX_CACHE_ENTRIES = 35;

  const COUNTRY_NAME_MAP = {
    'dem. rep. congo': 'Democratic Republic of the Congo',
    'central african rep.': 'Central African Republic',
    'bosnia and herz.': 'Bosnia and Herzegovina',
    'dominican rep.': 'Dominican Republic',
    'eq. guinea': 'Equatorial Guinea',
    's. sudan': 'South Sudan',
    'w. sahara': 'Western Sahara',
    'falkland is.': 'Falkland Islands',
    'solomon is.': 'Solomon Islands',
    'n. cyprus': 'Northern Cyprus',
    'fr. s. antarctic lands': 'French Southern and Antarctic Lands',
    'united states of america': 'United States'
  };

  function normalizeTitle(title) {
    if (!title) return '';
    const lower = title.toLowerCase().trim();
    if (COUNTRY_NAME_MAP[lower]) return COUNTRY_NAME_MAP[lower];
    return title.replace(/^History of (.*)$/i, (m, name) => {
      const nLower = name.toLowerCase().trim();
      return 'History of ' + (COUNTRY_NAME_MAP[nLower] || name);
    });
  }

  function getCached(key) {
    try {
      const raw = localStorage.getItem(CACHE_PREFIX + key);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.ts && (Date.now() - parsed.ts < 30 * 86400000)) {
        return parsed.data;
      }
    } catch (_) {}
    return null;
  }

  function setCached(key, data) {
    try {
      // Prune oldest entries if exceeding cap so bookmarks & stamps are never threatened
      const keys = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith(CACHE_PREFIX)) {
          try {
            const p = JSON.parse(localStorage.getItem(k));
            keys.push({ k, ts: (p && p.ts) || 0 });
          } catch (_) {
            keys.push({ k, ts: 0 });
          }
        }
      }
      if (keys.length >= MAX_CACHE_ENTRIES) {
        keys.sort((a, b) => a.ts - b.ts);
        keys.slice(0, keys.length - MAX_CACHE_ENTRIES + 1).forEach(item => {
          localStorage.removeItem(item.k);
        });
      }
      localStorage.setItem(CACHE_PREFIX + key, JSON.stringify({ ts: Date.now(), data }));
    } catch (_) {}
  }

  function extractWikiTitle(url, fallbackTitle) {
    if (url && url.includes('wikipedia.org/wiki/')) {
      const slug = url.split('wikipedia.org/wiki/')[1].split('#')[0].split('?')[0];
      try { return normalizeTitle(decodeURIComponent(slug).replace(/_/g, ' ')); }
      catch (_) { return normalizeTitle(slug.replace(/_/g, ' ')); }
    }
    return normalizeTitle(fallbackTitle);
  }

  async function fetchJsonWithTimeout(url, timeoutMs) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs || 6000);
    try {
      const res = await fetch(url, { signal: controller.signal });
      if (!res.ok) return null;
      return await res.json();
    } catch (_) {
      return null;
    } finally {
      clearTimeout(timer);
    }
  }

  async function fetchWikipediaSummary(title) {
    if (!title) return null;
    const url = 'https://en.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(title.replace(/ /g, '_'));
    const data = await fetchJsonWithTimeout(url, 5500);
    if (!data || data.type === 'disambiguation') return null;
    return {
      title: data.title,
      extract: data.extract || '',
      // Prefer crisp fast thumbnail over 10MB originalimage scans
      thumbnail: (data.thumbnail && data.thumbnail.source) || (data.originalimage && data.originalimage.source) || null,
      pageUrl: (data.content_urls && data.content_urls.desktop && data.content_urls.desktop.page) || null
    };
  }

  async function fetchWikipediaDeepExtract(title) {
    if (!title) return [];
    const url = 'https://en.wikipedia.org/w/api.php?action=query&origin=*&redirects=1&prop=extracts&explaintext=1&exsectionformat=plain&exchars=2400&format=json&titles=' + encodeURIComponent(title);
    const data = await fetchJsonWithTimeout(url, 6000);
    if (!data || !data.query || !data.query.pages) return [];
    const pages = Object.values(data.query.pages);
    if (!pages.length || !pages[0].extract) return [];
    return pages[0].extract
      .split(/\n+/)
      .map(p => p.trim())
      .filter(p => p.length > 90 && !p.startsWith('=='))
      .slice(0, 5);
  }

  async function fetchOpenLibraryBooks(query) {
    if (!query) return [];
    const url = 'https://openlibrary.org/search.json?q=' + encodeURIComponent(query) + '&limit=3&fields=title,author_name,first_publish_year,key';
    const data = await fetchJsonWithTimeout(url, 5000);
    if (!data || !Array.isArray(data.docs)) return [];
    return data.docs
      .filter(d => d.title && d.author_name && d.author_name.length)
      .slice(0, 3)
      .map(d => ({
        title: d.title,
        author: d.author_name[0],
        year: d.first_publish_year ? String(d.first_publish_year) : 'Classic',
        url: d.key ? ('https://openlibrary.org' + d.key) : null,
        source: 'Open Library'
      }));
  }

  async function enrich(opts, onPartial) {
    const cacheKey = opts.id || opts.title;
    const cached = getCached(cacheKey);
    if (cached) {
      if (onPartial) onPartial(cached);
      return cached;
    }

    const wikiTitle = extractWikiTitle(opts.wikiUrl, opts.title);

    // 1. Load Wikipedia first (fast!) so hero image & text render immediately
    const [summary, deepParagraphs] = await Promise.all([
      fetchWikipediaSummary(wikiTitle),
      fetchWikipediaDeepExtract(wikiTitle)
    ]);

    const partial = {
      imageUrl: summary ? summary.thumbnail : null,
      wikiUrl: summary ? summary.pageUrl : opts.wikiUrl,
      summary: summary ? summary.extract : '',
      paragraphs: deepParagraphs.length ? deepParagraphs : (summary && summary.extract ? [summary.extract] : []),
      liveBooks: []
    };

    if (onPartial && (partial.imageUrl || partial.paragraphs.length)) {
      onPartial(partial);
    }

    // 2. Load Open Library books independently without blocking Wikipedia
    const liveBooks = await fetchOpenLibraryBooks(opts.bookQuery || opts.title);
    const finalResult = { ...partial, liveBooks: liveBooks || [] };

    if (finalResult.imageUrl || finalResult.paragraphs.length || finalResult.liveBooks.length) {
      setCached(cacheKey, finalResult);
    }
    return finalResult;
  }

  window.ChronosKnowledge = { enrich };
})();
