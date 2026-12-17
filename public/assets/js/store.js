/* ==========================================================================
   YOUR NEWS — shared store and chrome
   --------------------------------------------------------------------------
   One module powers the theme, language controls, bookmarks drawer, reading
   history, text size, search overlay, mobile menu, toasts, WhatsApp bubble
   and back-to-top button on every page. Storage is always guarded by
   try/catch and every stored id is validated against the data file.
   ========================================================================== */

(function () {
  'use strict';

  var KEYS = CONFIG.storageKeys;
  var themeMedia = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function $(selector, root) { return (root || document).querySelector(selector); }
  function $$(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function read(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      return parsed == null ? fallback : parsed;
    } catch (err) {
      return fallback;
    }
  }

  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (err) {}
  }

  function waURL(text) {
    return 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + encodeURIComponent(text || 'Hi, I have a news tip');
  }

  function articleHref(id) { return '/article?id=' + encodeURIComponent(id); }
  function sectionHref(id) { return '/section?s=' + encodeURIComponent(id); }
  function sectionName(section) {
    if (!section) return '';
    return I18N.lang === 'bn' ? section.nameBn : section.name;
  }
  function articleTitle(article) {
    if (!article) return '';
    return I18N.lang === 'bn' ? article.titleBn : article.title;
  }
  function articleSubtitle(article) {
    if (!article) return '';
    return I18N.lang === 'bn' ? article.subtitleBn : article.subtitle;
  }

  /* ======================================================================
     THEME
     ====================================================================== */
  var theme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';

  function savedTheme() {
    try { return localStorage.getItem(KEYS.theme); } catch (err) { return null; }
  }

  function syncThemeButtons() {
    var dark = theme === 'dark';
    $$('[data-theme-toggle]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
      btn.setAttribute('aria-label', I18N.t(dark ? 'nav.themeLight' : 'nav.themeDark'));
      btn.setAttribute('title', I18N.t(dark ? 'nav.themeLight' : 'nav.themeDark'));
    });
  }

  function applyTheme(next, animate) {
    theme = next === 'dark' ? 'dark' : 'light';
    var root = document.documentElement;
    if (animate && !reduced) {
      root.classList.add('theme-transition');
      window.setTimeout(function () { root.classList.remove('theme-transition'); }, 320);
    }
    root.classList.toggle('dark', theme === 'dark');
    root.setAttribute('data-theme', theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0C0D0F' : '#FFFFFF');
    syncThemeButtons();
    window.dispatchEvent(new CustomEvent('nw:theme', { detail: { theme: theme } }));
  }

  function setTheme(next) {
    try { localStorage.setItem(KEYS.theme, next); } catch (err) {}
    applyTheme(next, true);
  }

  function toggleTheme() {
    $$('[data-theme-toggle]').forEach(function (btn) {
      btn.classList.add('is-spinning');
      window.setTimeout(function () { btn.classList.remove('is-spinning'); }, 480);
    });
    setTheme(theme === 'dark' ? 'light' : 'dark');
  }

  if (themeMedia) {
    var onSystemTheme = function (event) {
      if (!savedTheme()) applyTheme(event.matches ? 'dark' : 'light', false);
    };
    if (themeMedia.addEventListener) themeMedia.addEventListener('change', onSystemTheme);
    else if (themeMedia.addListener) themeMedia.addListener(onSystemTheme);
  }

  /* ======================================================================
     BOOKMARKS
     ====================================================================== */
  var bookmarks = new Set();
  (function loadBookmarks() {
    var list = read(KEYS.bookmarks, []);
    if (!Array.isArray(list)) return;
    list.forEach(function (id) {
      if (NEWS.articleById(id)) bookmarks.add(id);
    });
  })();

  function bookmarkIds() { return Array.from(bookmarks); }
  function bookmarkCount() { return bookmarks.size; }
  function isBookmarked(id) { return bookmarks.has(id); }

  function syncBookmarks() {
    $$('[data-bookmark-count]').forEach(function (el) {
      el.textContent = I18N.number(bookmarks.size);
      el.classList.toggle('is-empty', bookmarks.size === 0);
      el.setAttribute('data-count', bookmarks.size);
    });
    $$('[data-bookmark]').forEach(function (btn) {
      var id = btn.getAttribute('data-bookmark');
      var saved = bookmarks.has(id);
      btn.setAttribute('aria-pressed', saved ? 'true' : 'false');
      btn.setAttribute('aria-label', saved ? I18N.t('article.saved') : I18N.t('article.bookmark'));
      btn.setAttribute('title', saved ? I18N.t('article.saved') : I18N.t('article.bookmark'));
      var label = btn.querySelector('[data-bookmark-label]');
      if (label) label.textContent = saved ? I18N.t('article.saved') : I18N.t('article.saveStory');
    });
    if (bookmarksOverlay && bookmarksOverlay.getAttribute('aria-hidden') === 'false') renderBookmarks();
    window.dispatchEvent(new CustomEvent('nw:bookmarks', { detail: { ids: bookmarkIds() } }));
  }

  function toggleBookmark(id) {
    if (!NEWS.articleById(id)) return false;
    var added;
    if (bookmarks.has(id)) { bookmarks.delete(id); added = false; }
    else { bookmarks.add(id); added = true; }
    write(KEYS.bookmarks, bookmarkIds());
    syncBookmarks();
    toast(added ? I18N.t('saved.savedToast') : I18N.t('saved.removedToast'), 'check');
    return added;
  }

  function clearBookmarks() {
    bookmarks.clear();
    write(KEYS.bookmarks, []);
    syncBookmarks();
    renderBookmarks();
    toast(I18N.t('saved.cleared'), 'trash');
  }

  /* ======================================================================
     READING HISTORY (last 30)
     ====================================================================== */
  var history = (function () {
    var list = read(KEYS.history, []);
    if (!Array.isArray(list)) return [];
    var seen = {};
    return list.filter(function (id) {
      if (seen[id] || !NEWS.articleById(id)) return false;
      seen[id] = true;
      return true;
    }).slice(0, 30);
  })();

  function addHistory(id) {
    if (!NEWS.articleById(id)) return;
    history = [id].concat(history.filter(function (item) { return item !== id; })).slice(0, 30);
    write(KEYS.history, history);
  }

  function clearHistory() {
    history = [];
    write(KEYS.history, []);
    renderBookmarks();
  }

  /* ======================================================================
     TEXT SIZE
     ====================================================================== */
  var FONT_STEPS = [0.94, 1, 1.08, 1.18];
  var fontIndex = Number(read(KEYS.fontSize, 1));
  if (isNaN(fontIndex) || fontIndex < 0 || fontIndex > 3) fontIndex = 1;

  function syncFontButtons() {
    $$('[data-font="dec"]').forEach(function (btn) { btn.disabled = fontIndex <= 0; });
    $$('[data-font="inc"]').forEach(function (btn) { btn.disabled = fontIndex >= FONT_STEPS.length - 1; });
    $$('[data-font-value]').forEach(function (el) {
      el.textContent = I18N.number(fontIndex + 1) + '/' + I18N.number(FONT_STEPS.length);
    });
  }

  function applyFont() {
    document.documentElement.style.setProperty('--reading-scale', String(FONT_STEPS[fontIndex]));
    write(KEYS.fontSize, fontIndex);
    syncFontButtons();
    window.dispatchEvent(new CustomEvent('nw:font', { detail: { step: fontIndex } }));
  }

  function changeFont(delta) {
    fontIndex = Math.max(0, Math.min(FONT_STEPS.length - 1, fontIndex + delta));
    applyFont();
  }

  /* ======================================================================
     TOAST
     ====================================================================== */
  var toastTimer;
  function toast(message) {
    var el = document.getElementById('nw-toast');
    if (!el) return;
    el.innerHTML = '<i data-lucide="check" class="h-4 w-4 shrink-0"></i><span>' + esc(message) + '</span>';
    el.classList.add('is-on');
    if (window.lucide) lucide.createIcons();
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { el.classList.remove('is-on'); }, 2800);
  }

  /* ======================================================================
     OVERLAY MANAGEMENT
     ====================================================================== */
  var activeOverlay = null;
  var returnFocus = null;

  function focusable(el) {
    return $$('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', el)
      .filter(function (node) { return node.getClientRects().length > 0; });
  }

  function openOverlay(el, focusSelector) {
    if (!el) return;
    if (activeOverlay && activeOverlay !== el) closeOverlay(activeOverlay, true);
    returnFocus = document.activeElement;
    el.setAttribute('aria-hidden', 'false');
    document.body.classList.add('nw-locked');
    activeOverlay = el;
    if (window.lucide) lucide.createIcons();
    window.requestAnimationFrame(function () {
      var target = focusSelector ? el.querySelector(focusSelector) : focusable(el)[0];
      if (target) target.focus({ preventScroll: true });
    });
  }

  function closeOverlay(el, skipFocus) {
    if (!el) return;
    el.setAttribute('aria-hidden', 'true');
    if (activeOverlay === el) activeOverlay = null;
    if (!activeOverlay) document.body.classList.remove('nw-locked');
    if (!skipFocus && returnFocus && typeof returnFocus.focus === 'function') {
      returnFocus.focus({ preventScroll: true });
    }
  }

  function closeOverlays() {
    $$('.nw-overlay').forEach(function (el) { el.setAttribute('aria-hidden', 'true'); });
    activeOverlay = null;
    document.body.classList.remove('nw-locked');
    if (returnFocus && typeof returnFocus.focus === 'function') returnFocus.focus({ preventScroll: true });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && activeOverlay) {
      event.preventDefault();
      closeOverlay(activeOverlay);
      return;
    }
    if (event.key === 'Tab' && activeOverlay) {
      var items = focusable(activeOverlay);
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  /* ======================================================================
     SEARCH
     ====================================================================== */
  var searchOverlay;
  var searchInput;
  var searchResults;
  var searchCount;
  var searchTimer;

  function searchIndex() {
    return NEWS.articles.map(function (a) {
      var section = NEWS.sectionById(a.sectionId);
      var author = NEWS.authorById(a.authorId);
      var body = (a.body || []).map(function (b) { return (b.text || '') + ' ' + (b.textBn || ''); }).join(' ');
      return {
        article: a,
        haystack: [
          a.title, a.titleBn, a.subtitle, a.subtitleBn, a.caption, a.captionBn,
          (a.tags || []).join(' '), (a.tagsBn || []).join(' '),
          section ? section.name + ' ' + section.nameBn : '',
          author ? author.name + ' ' + author.nameBn : '',
          body
        ].join(' ').toLowerCase()
      };
    });
  }

  var searchPool = searchIndex();
  window.addEventListener('nw:lang', function () { searchPool = searchIndex(); });

  function highlight(text, query) {
    var safe = esc(text);
    if (!query) return safe;
    try {
      var pattern = new RegExp('(' + query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
      return safe.replace(pattern, '<mark class="nw-mark">$1</mark>');
    } catch (err) {
      return safe;
    }
  }

  function searchRow(item, query) {
    var a = item.article;
    var section = NEWS.sectionById(a.sectionId);
    return '<a href="' + articleHref(a.id) + '" class="group flex gap-3 border-b border-line/70 py-3 last:border-0">' +
      '<img src="' + esc(NEWS.resize(a.cover, 240)) + '" alt="' + esc(a.caption || articleTitle(a)) + '" width="72" height="54" loading="lazy" data-fade onerror="this.onerror=null;this.src=\'/assets/img/fallback.svg\'" class="h-[54px] w-[72px] shrink-0 rounded-md object-cover">' +
      '<span class="min-w-0 flex-1">' +
        '<span class="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary"><span class="h-1.5 w-1.5 rounded-full bg-[rgb(var(--section-rgb))]" style="--section-rgb:' + hexToRgb(section ? section.color : '#D90429') + '"></span>' + esc(sectionName(section)) + '</span>' +
        '<span class="mt-1 block text-[14px] font-semibold leading-snug text-ink group-hover:text-primary">' + highlight(articleTitle(a), query) + '</span>' +
        '<span class="mt-1 block text-[11px] text-muted">' + esc(I18N.ago(a.publishedAt)) + ' · ' + esc(I18N.number(a.readMinutes)) + ' ' + esc(I18N.t('front.readTime')) + '</span>' +
      '</span>' +
      '<i data-lucide="arrow-up-right" class="mt-1 h-4 w-4 shrink-0 text-muted transition group-hover:text-primary"></i>' +
    '</a>';
  }

  function renderSearch() {
    if (!searchResults) return;
    var query = searchInput.value.trim();
    var q = query.toLowerCase();
    var matches = !q ? [] : searchPool.filter(function (item) { return item.haystack.indexOf(q) > -1; });

    if (!q) {
      searchResults.innerHTML = '';
      searchCount.textContent = '';
      var trending = $('#nw-search-trending');
      if (trending) trending.classList.remove('hidden');
      return;
    }

    var trendingEl = $('#nw-search-trending');
    if (trendingEl) trendingEl.classList.add('hidden');

    var totalMatches = matches.length;
    matches = matches.slice(0, 8);
    searchCount.textContent = totalMatches
      ? I18N.number(totalMatches) + ' ' + I18N.t('search.results')
      : '';

    if (!matches.length) {
      searchResults.innerHTML = '<div class="flex flex-col items-center py-10 text-center">' +
        '<span class="grid h-12 w-12 place-items-center rounded-full bg-surface-2 text-muted"><i data-lucide="search-x" class="h-5 w-5"></i></span>' +
        '<p class="mt-3 text-[14px] font-semibold">' + esc(I18N.t('search.none')) + '</p>' +
        '<p class="mt-1 max-w-[32ch] text-[12px] leading-relaxed text-muted">' + esc(I18N.t('search.noneHint')) + '</p>' +
        '</div>';
    } else {
      searchResults.innerHTML = matches.map(function (item) { return searchRow(item, query); }).join('');
    }
    if (window.lucide) lucide.createIcons();
    initImages(searchResults);
  }

  function openSearch() {
    openOverlay(searchOverlay, '#nw-search-input');
    searchInput.value = '';
    renderSearch();
    window.setTimeout(function () { searchInput.focus({ preventScroll: true }); }, 30);
  }

  function searchChips() {
    return I18N.lang === 'bn'
      ? ['বাজেট', 'ক্রিকেট', 'মেট্রো', 'জলবায়ু', 'প্রযুক্তি']
      : ['Budget', 'Cricket', 'Metro', 'Climate', 'Technology'];
  }

  function renderSearchChips() {
    var box = document.getElementById('nw-search-chips');
    if (!box) return;
    box.innerHTML = searchChips().map(function (word) {
      return '<button type="button" data-search-chip="' + esc(word) + '" class="nw-chip">' + esc(word) + '</button>';
    }).join('');
  }

  function buildSearch() {
    var html =
      '<div id="nw-search" class="nw-overlay nw-search" role="dialog" aria-modal="true" aria-labelledby="nw-search-title" aria-hidden="true">' +
        '<div class="absolute inset-0 nw-scrim backdrop-blur-[3px]" data-overlay-close></div>' +
        '<div class="relative mx-auto w-full max-w-[760px] px-3 pt-[6vh] sm:px-6 sm:pt-[10vh]">' +
          '<div class="nw-search__panel overflow-hidden rounded-[14px] border border-line bg-surface shadow-[0_40px_100px_-30px_rgb(var(--shadow)/0.55)]">' +
            '<div class="flex items-center justify-between gap-4 border-b border-line px-5 py-4">' +
              '<div>' +
                '<p class="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary" data-i18n="nav.search">' + esc(I18N.t('nav.search')) + '</p>' +
                '<h2 id="nw-search-title" class="mt-0.5 font-display text-[22px] font-semibold leading-tight" data-i18n="search.title">' + esc(I18N.t('search.title')) + '</h2>' +
              '</div>' +
              '<button type="button" class="nw-icon-btn" data-overlay-close aria-label="' + esc(I18N.t('search.close')) + '" data-i18n-aria="search.close"><i data-lucide="x" class="h-5 w-5"></i></button>' +
            '</div>' +
            '<div class="border-b border-line px-4 py-3 sm:px-5">' +
              '<div class="relative">' +
                '<i data-lucide="search" class="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted"></i>' +
                '<input id="nw-search-input" type="search" autocomplete="off" spellcheck="false" aria-label="' + esc(I18N.t('search.title')) + '" data-i18n-aria="search.title" placeholder="' + esc(I18N.t('search.placeholder')) + '" data-i18n-placeholder="search.placeholder" class="h-12 w-full rounded-lg border border-line bg-bg-2 pl-11 pr-20 text-[16px] text-ink outline-none transition placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/20">' +
                '<kbd class="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-line bg-surface px-1.5 py-0.5 text-[10px] font-semibold text-muted sm:block">ESC</kbd>' +
              '</div>' +
            '</div>' +
            '<div class="max-h-[56vh] overflow-y-auto px-4 py-2 sm:px-5">' +
              '<div id="nw-search-trending" class="py-4">' +
                '<p class="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted" data-i18n="search.trending">' + esc(I18N.t('search.trending')) + '</p>' +
                '<div id="nw-search-chips" class="mt-2.5 flex flex-wrap gap-2"></div>' +
                '<p class="mt-4 text-[12px] leading-relaxed text-muted" data-i18n="search.hint">' + esc(I18N.t('search.hint')) + '</p>' +
              '</div>' +
              '<p id="nw-search-count" class="px-1 pt-2 text-[11px] font-medium text-muted" aria-live="polite"></p>' +
              '<div id="nw-search-results"></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.insertAdjacentHTML('beforeend', html);
    searchOverlay = document.getElementById('nw-search');
    searchInput = document.getElementById('nw-search-input');
    searchResults = document.getElementById('nw-search-results');
    searchCount = document.getElementById('nw-search-count');
    renderSearchChips();

    searchInput.addEventListener('input', function () {
      clearTimeout(searchTimer);
      searchTimer = window.setTimeout(renderSearch, 90);
    });
    searchOverlay.addEventListener('click', function (event) {
      var chip = event.target.closest('[data-search-chip]');
      if (chip) {
        searchInput.value = chip.getAttribute('data-search-chip');
        renderSearch();
        searchInput.focus();
      }
    });
  }

  /* ======================================================================
     BOOKMARKS DRAWER
     ====================================================================== */
  var bookmarksOverlay;

  function bookmarkRow(a) {
    var section = NEWS.sectionById(a.sectionId);
    return '<div class="flex gap-3 border-b border-line/70 py-4 last:border-0">' +
      '<a href="' + articleHref(a.id) + '" class="shrink-0">' +
        '<img src="' + esc(NEWS.resize(a.cover, 260)) + '" alt="' + esc(a.caption || articleTitle(a)) + '" width="76" height="64" loading="lazy" data-fade onerror="this.onerror=null;this.src=\'/assets/img/fallback.svg\'" class="h-[64px] w-[76px] rounded-md object-cover">' +
      '</a>' +
      '<div class="min-w-0 flex-1">' +
        '<a href="' + articleHref(a.id) + '" class="block text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">' + esc(sectionName(section)) + '</a>' +
        '<a href="' + articleHref(a.id) + '" class="mt-1 block text-[13px] font-semibold leading-snug hover:text-primary">' + esc(articleTitle(a)) + '</a>' +
        '<p class="mt-1 text-[11px] text-muted">' + esc(I18N.ago(a.publishedAt)) + ' · ' + esc(I18N.number(a.readMinutes)) + ' ' + esc(I18N.t('front.readTime')) + '</p>' +
      '</div>' +
      '<button type="button" class="nw-icon-btn nw-icon-btn--sm self-start" data-saved-remove="' + esc(a.id) + '" aria-label="' + esc(I18N.t('saved.remove')) + '"><i data-lucide="x" class="h-4 w-4"></i></button>' +
    '</div>';
  }

  function renderBookmarks() {
    if (!bookmarksOverlay) return;
    var list = document.getElementById('nw-saved-list');
    var count = document.getElementById('nw-saved-count');
    var footer = document.getElementById('nw-saved-footer');
    var historyBox = document.getElementById('nw-saved-history');
    var items = bookmarkIds().map(function (id) { return NEWS.articleById(id); }).filter(Boolean);

    if (count) count.textContent = I18N.number(items.length) + ' ' + I18N.t('saved.count');

    if (!items.length) {
      list.innerHTML = '<div class="flex flex-col items-center px-4 py-10 text-center">' +
        '<span class="grid h-14 w-14 place-items-center rounded-full bg-surface-2 text-muted"><i data-lucide="bookmark" class="h-6 w-6"></i></span>' +
        '<h3 class="mt-4 font-display text-[20px] font-semibold">' + esc(I18N.t('saved.emptyTitle')) + '</h3>' +
        '<p class="mt-1.5 max-w-[28ch] text-[12.5px] leading-relaxed text-muted">' + esc(I18N.t('saved.emptyText')) + '</p>' +
        '<a href="/" class="mt-5 rounded-full bg-ink px-5 py-2.5 text-[12px] font-semibold text-bg transition hover:bg-primary hover:text-on-primary">' + esc(I18N.t('saved.browse')) + '</a>' +
        '</div>';
    } else {
      list.innerHTML = items.map(bookmarkRow).join('');
    }
    if (footer) footer.classList.toggle('hidden', !items.length);

    if (historyBox) {
      var recent = history.slice(0, 4).map(function (id) { return NEWS.articleById(id); }).filter(Boolean);
      historyBox.innerHTML = '<div class="flex items-center justify-between gap-3">' +
        '<p class="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">' + esc(I18N.t('saved.history')) + '</p>' +
        (recent.length ? '<button type="button" class="text-[10.5px] font-semibold text-muted underline decoration-line underline-offset-2 hover:text-primary" data-clear-history>' + esc(I18N.t('saved.clearHistory')) + '</button>' : '') +
        '</div>' +
        (recent.length
          ? '<div class="mt-2 space-y-2">' + recent.map(function (a) {
              return '<a href="' + articleHref(a.id) + '" class="flex items-center gap-2 text-[12px] text-ink/80 hover:text-primary"><i data-lucide="clock" class="h-3.5 w-3.5 shrink-0 text-muted"></i><span class="truncate">' + esc(articleTitle(a)) + '</span></a>';
            }).join('') + '</div>'
          : '<p class="mt-2 text-[12px] text-muted">' + esc(I18N.t('saved.historyEmpty')) + '</p>');
    }

    if (window.lucide) lucide.createIcons();
    initImages(bookmarksOverlay);
  }

  function openBookmarks() {
    renderBookmarks();
    openOverlay(bookmarksOverlay, '#nw-saved-close');
  }

  function buildBookmarks() {
    var html =
      '<div id="nw-bookmarks" class="nw-overlay nw-drawer" role="dialog" aria-modal="true" aria-labelledby="nw-saved-title" aria-hidden="true">' +
        '<div class="absolute inset-0 nw-scrim backdrop-blur-[3px]" data-overlay-close></div>' +
        '<aside class="nw-drawer__panel">' +
          '<header class="flex items-start justify-between gap-4 border-b border-line px-5 py-4">' +
            '<div>' +
              '<p class="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">' + esc(CONFIG.siteName) + '</p>' +
              '<h2 id="nw-saved-title" class="mt-0.5 font-display text-[24px] font-semibold leading-tight" data-i18n="saved.title">' + esc(I18N.t('saved.title')) + '</h2>' +
              '<p id="nw-saved-count" class="mt-1 text-[11px] text-muted"></p>' +
            '</div>' +
            '<button type="button" id="nw-saved-close" class="nw-icon-btn" data-overlay-close aria-label="' + esc(I18N.t('common.close')) + '" data-i18n-aria="common.close"><i data-lucide="x" class="h-5 w-5"></i></button>' +
          '</header>' +
          '<div class="flex-1 overflow-y-auto px-5">' +
            '<div id="nw-saved-list"></div>' +
            '<div id="nw-saved-history" class="border-t border-line py-4"></div>' +
          '</div>' +
          '<footer id="nw-saved-footer" class="hidden border-t border-line px-5 py-4">' +
            '<button type="button" data-clear-bookmarks class="flex w-full items-center justify-center gap-2 rounded-full border border-line px-4 py-2.5 text-[12px] font-semibold transition hover:border-primary hover:text-primary"><i data-lucide="trash-2" class="h-3.5 w-3.5"></i> <span data-i18n="saved.clear">' + esc(I18N.t('saved.clear')) + '</span></button>' +
          '</footer>' +
        '</aside>' +
      '</div>';
    document.body.insertAdjacentHTML('beforeend', html);
    bookmarksOverlay = document.getElementById('nw-bookmarks');
  }

  /* ======================================================================
     MOBILE MENU
     ====================================================================== */
  var menuOverlay;

  function activeSectionId() {
    var params = new URLSearchParams(window.location.search);
    if (window.location.pathname.indexOf('/section') > -1) return params.get('s');
    if (window.location.pathname.indexOf('/article') > -1) {
      var article = NEWS.articleById(params.get('id'));
      return article ? article.sectionId : '';
    }
    return '';
  }

  function isHome() {
    var path = window.location.pathname.split('/').pop();
    return !path || path === '/';
  }

  function sectionLinks(className, stylePrefix) {
    var active = activeSectionId();
    var links = [{
      id: '',
      href: '/',
      label: I18N.t('nav.home'),
      active: isHome()
    }];
    NEWS.sections.forEach(function (s) {
      links.push({
        id: s.id,
        href: sectionHref(s.id),
        label: sectionName(s),
        active: active === s.id
      });
    });
    return links.map(function (link, index) {
      return '<a href="' + link.href + '" class="' + className + (link.active ? ' is-active' : '') + '"' +
        (stylePrefix ? ' style="' + stylePrefix + ':' + index + '"' : '') +
        (link.active ? ' aria-current="page"' : '') + '>' + esc(link.label) + '</a>';
    }).join('');
  }

  function renderMenu() {
    if (!menuOverlay) return;
    var title = document.getElementById('nw-menu-title');
    if (title) title.textContent = I18N.t('menu.title');
    var close = document.getElementById('nw-menu-close');
    if (close) close.setAttribute('aria-label', I18N.t('menu.close'));
    var nav = document.getElementById('nw-menu-links');
    if (nav) {
      nav.innerHTML = sectionLinks('nw-menu__link', '--i');
      nav.setAttribute('aria-label', I18N.t('menu.sections'));
    }
    if (window.lucide) lucide.createIcons();
  }

  function openMenu() {
    renderMenu();
    openOverlay(menuOverlay, '#nw-menu-close');
  }

  function buildMenu() {
    var html =
      '<div id="nw-menu" class="nw-overlay nw-menu" role="dialog" aria-modal="true" aria-labelledby="nw-menu-title" aria-hidden="true">' +
        '<div class="absolute inset-0 bg-bg"></div>' +
        '<div class="relative flex h-full flex-col overflow-y-auto">' +
          '<div class="flex items-center justify-between border-b border-line px-4 py-3">' +
            '<a href="/" class="flex items-center gap-2 font-display text-[22px] font-semibold tracking-[-0.02em]"><span data-brand-first></span><span class="text-primary" data-brand-last></span></a>' +
            '<button type="button" id="nw-menu-close" class="nw-icon-btn" data-overlay-close aria-label="' + esc(I18N.t('menu.close')) + '" data-i18n-aria="menu.close"><i data-lucide="x" class="h-5 w-5"></i></button>' +
          '</div>' +
          '<h2 id="nw-menu-title" class="sr-only" data-i18n="menu.title">' + esc(I18N.t('menu.title')) + '</h2>' +
          '<div class="flex-1 px-5 pb-8 pt-6 sm:px-8">' +
            '<p class="text-[10px] font-semibold uppercase tracking-[0.24em] text-muted" data-i18n="menu.sections">' + esc(I18N.t('menu.sections')) + '</p>' +
            '<nav id="nw-menu-links" aria-label="' + esc(I18N.t('menu.sections')) + '" data-i18n-aria="menu.sections" class="mt-4 flex flex-col"></nav>' +
            '<div class="mt-8 grid grid-cols-2 gap-2">' +
              '<button type="button" data-theme-toggle class="nw-menu__util"><i data-lucide="sun" class="h-4 w-4"></i><span data-i18n="menu.theme">' + esc(I18N.t('menu.theme')) + '</span></button>' +
              '<button type="button" data-lang-toggle class="nw-menu__util"><i data-lucide="languages" class="h-4 w-4"></i><span data-lang-label>' + (I18N.lang === 'bn' ? 'English' : 'বাংলা') + '</span></button>' +
              '<button type="button" data-search-open class="nw-menu__util" aria-haspopup="dialog" aria-controls="nw-search"><i data-lucide="search" class="h-4 w-4"></i><span data-i18n="nav.searchShort">' + esc(I18N.t('nav.searchShort')) + '</span></button>' +
              '<button type="button" data-bookmarks-open class="nw-menu__util" aria-haspopup="dialog" aria-controls="nw-bookmarks"><i data-lucide="bookmark" class="h-4 w-4"></i><span data-i18n="nav.bookmarks">' + esc(I18N.t('nav.bookmarks')) + '</span></button>' +
            '</div>' +
            '<a href="' + waURL('Hi, I have a news tip') + '" target="_blank" rel="noopener" class="mt-6 flex items-center justify-between rounded-lg bg-[#128C7E] px-4 py-3 text-[13px] font-semibold text-white transition hover:bg-[#0E776B]"><span class="flex items-center gap-2.5"><i data-lucide="message-circle" class="h-4 w-4"></i><span data-i18n="menu.tip">' + esc(I18N.t('menu.tip')) + '</span></span><i data-lucide="arrow-up-right" class="h-4 w-4"></i></a>' +
            '<a href="/desk" class="mt-2 flex items-center justify-between rounded-lg border border-line px-4 py-3 text-[13px] font-semibold transition hover:border-primary hover:text-primary"><span class="flex items-center gap-2.5"><i data-lucide="newspaper" class="h-4 w-4"></i><span data-i18n="menu.desk">' + esc(I18N.t('menu.desk')) + '</span></span><i data-lucide="arrow-right" class="h-4 w-4"></i></a>' +
            '<div class="mt-8 flex items-center gap-3 border-t border-line pt-5">' +
              '<a href="' + esc(CONFIG.social.facebook) + '" data-social="facebook" class="nw-icon-btn" aria-label="Facebook"><i data-lucide="facebook" class="h-4 w-4"></i></a>' +
              '<a href="' + esc(CONFIG.social.instagram) + '" data-social="instagram" class="nw-icon-btn" aria-label="Instagram"><i data-lucide="instagram" class="h-4 w-4"></i></a>' +
              '<a href="' + esc(CONFIG.social.youtube) + '" data-social="youtube" class="nw-icon-btn" aria-label="YouTube"><i data-lucide="youtube" class="h-4 w-4"></i></a>' +
              '<a href="' + waURL('Hi, I have a news tip') + '" class="nw-icon-btn" aria-label="WhatsApp"><i data-lucide="message-circle" class="h-4 w-4"></i></a>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.insertAdjacentHTML('beforeend', html);
    menuOverlay = document.getElementById('nw-menu');
  }

  /* ======================================================================
     WHATSAPP BUBBLE + BACK TO TOP + TOAST
     ====================================================================== */
  function buildFloating() {
    var wa = '<a id="nw-wa" class="nw-wa" href="' + waURL('Hi, I have a news tip') + '" target="_blank" rel="noopener" aria-label="' + esc(I18N.t('nav.tip')) + '" data-i18n-aria="nav.tip">' +
      '<span class="nw-wa__ring" aria-hidden="true"></span>' +
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="h-[26px] w-[26px]"><path d="M12.04 2c-5.5 0-9.96 4.46-9.96 9.96 0 1.76.46 3.45 1.33 4.95L2 22l5.2-1.36a9.9 9.9 0 0 0 4.84 1.25c5.5 0 9.96-4.46 9.96-9.96S17.54 2 12.04 2Zm0 18.13c-1.5 0-2.97-.4-4.25-1.16l-.3-.18-3.09.81.83-3.01-.2-.31a8.14 8.14 0 0 1-1.25-4.32c0-4.5 3.66-8.16 8.16-8.16 4.5 0 8.16 3.66 8.16 8.16 0 4.5-3.66 8.17-8.16 8.17Zm4.47-6.11c-.24-.12-1.45-.71-1.67-.79-.22-.08-.39-.12-.55.12-.16.24-.63.79-.77.95-.14.16-.28.18-.52.06-.24-.12-1.03-.38-1.96-1.21-.72-.64-1.21-1.44-1.35-1.68-.14-.24-.02-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.33-.75-1.82-.2-.48-.4-.41-.55-.42-.14-.01-.3-.01-.46-.01-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.51.1.46-.07 1.45-.59 1.65-1.17.2-.57.2-1.06.14-1.17-.06-.11-.22-.17-.46-.29Z"/></svg>' +
      '<span class="nw-wa__tip" data-i18n="nav.tip">' + esc(I18N.t('nav.tip')) + '</span></a>';

    var top = '<button type="button" id="nw-top" class="nw-top" aria-label="' + esc(I18N.t('nav.backTop')) + '" data-i18n-aria="nav.backTop"><i data-lucide="arrow-up" class="h-4 w-4"></i></button>';

    var toast = '<div id="nw-toast" class="nw-toast" role="status" aria-live="polite"></div>';

    document.body.insertAdjacentHTML('beforeend', wa + top + toast);

    document.getElementById('nw-wa').addEventListener('click', function () {
      try { localStorage.setItem(KEYS.waTip, '1'); } catch (err) {}
      hideWaTip();
    });

    document.getElementById('nw-top').addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    });

    if (!read(KEYS.waTip, false)) {
      window.setTimeout(function () {
        var bubble = document.getElementById('nw-wa');
        if (!bubble || read(KEYS.waTip, false)) return;
        bubble.classList.add('show-tip');
        window.setTimeout(hideWaTip, 6500);
      }, 4000);
    }
  }

  function hideWaTip() {
    var bubble = document.getElementById('nw-wa');
    if (bubble) bubble.classList.remove('show-tip');
    try { localStorage.setItem(KEYS.waTip, '1'); } catch (err) {}
  }

  /* ======================================================================
     CHROME: brand, dates, nav, footer, contact
     ====================================================================== */
  function hexToRgb(hex) {
    var value = String(hex || '#D90429').replace('#', '');
    if (value.length === 3) value = value.split('').map(function (c) { return c + c; }).join('');
    var num = parseInt(value, 16);
    return [(num >> 16) & 255, (num >> 8) & 255, num & 255].join(' ');
  }

  function populateChrome() {
    var name = CONFIG.siteName.trim();
    var bits = name.split(/\s+/);
    var last = bits.length > 1 ? bits.pop() : '';
    var first = bits.join(' ');
    var bn = I18N.lang === 'bn';
    var today = new Date().toISOString();

    $$('[data-brand-first]').forEach(function (el) { el.textContent = first; });
    $$('[data-brand-last]').forEach(function (el) { el.textContent = last; });
    $$('[data-site-name]').forEach(function (el) { el.textContent = name; });
    $$('[data-tagline]').forEach(function (el) { el.textContent = bn ? CONFIG.siteTagline.bn : CONFIG.siteTagline.en; });
    $$('[data-edition]').forEach(function (el) { el.textContent = bn ? CONFIG.edition.bn : CONFIG.edition.en; });
    $$('[data-date-long]').forEach(function (el) { el.textContent = I18N.date(today, 'full'); });
    $$('[data-date-short]').forEach(function (el) { el.textContent = I18N.date(today, 'short'); });
    $$('[data-weather]').forEach(function (el) {
      el.textContent = (bn ? CONFIG.weather.cityBn : CONFIG.weather.city) + ' ' + CONFIG.weather.temp + ' · ' + (bn ? CONFIG.weather.labelBn : CONFIG.weather.label);
    });
    $$('[data-editor]').forEach(function (el) { el.textContent = bn ? CONFIG.editor : CONFIG.editorEn; });
    $$('[data-publisher]').forEach(function (el) { el.textContent = bn ? CONFIG.publisher : CONFIG.publisherEn; });
    $$('[data-phone]').forEach(function (el) { el.textContent = CONFIG.contact.phone; });
    $$('[data-phone-link]').forEach(function (el) { el.href = 'tel:' + CONFIG.contact.phoneHref; });
    $$('[data-email]').forEach(function (el) { el.textContent = CONFIG.contact.email; });
    $$('[data-email-link]').forEach(function (el) { el.href = 'mailto:' + CONFIG.contact.email; });
    $$('[data-address]').forEach(function (el) { el.textContent = bn ? CONFIG.contact.addressBn : CONFIG.contact.address; });
    $$('[data-hours]').forEach(function (el) { el.textContent = bn ? CONFIG.contact.hoursBn : CONFIG.contact.hours; });
    $$('[data-year]').forEach(function (el) { el.textContent = I18N.number(new Date().getFullYear()); });
    $$('[data-lang-label]').forEach(function (el) { el.textContent = bn ? 'English' : 'বাংলা'; });
    $$('[data-wa-link]').forEach(function (el) {
      el.href = waURL('Hi, I have a news tip for ' + name);
      el.target = '_blank';
      el.rel = 'noopener';
    });
    $$('[data-channel-link]').forEach(function (el) {
      el.href = CONFIG.social.whatsappChannel || waURL('Hi, please add me to the ' + name + ' news updates list');
      el.target = '_blank';
      el.rel = 'noopener';
    });
    $$('[data-social]').forEach(function (el) {
      var key = el.getAttribute('data-social');
      if (CONFIG.social[key]) el.href = CONFIG.social[key];
    });
    $$('meta[property="og:site_name"]').forEach(function (meta) { meta.setAttribute('content', name); });
    $$('[data-ad]').forEach(function (el) {
      var key = el.getAttribute('data-ad');
      var ad = CONFIG.ads && CONFIG.ads[key];
      if (ad && ad.image) {
        el.innerHTML = '<span class="nw-ad__label">' + esc(I18N.t('common.advertisement')) + '</span>' +
          '<img src="' + esc(ad.image) + '" alt="' + esc(I18N.t('common.advertisement')) + '" width="' + (ad.width || 970) + '" height="' + (ad.height || 90) + '" loading="lazy" class="max-w-full object-contain" onerror="this.onerror=null;this.src=\'/assets/img/fallback.svg\'">';
      }
    });
    $$('.nw-wordmark, .nw-footer__brand').forEach(function (el) {
      el.setAttribute('aria-label', name + (I18N.lang === 'bn' ? ' — প্রথম পাতা' : ' — home'));
    });
    if (document.title.indexOf('YOUR NEWS') > -1) {
      document.title = document.title.split('YOUR NEWS').join(name);
    }
    $$('meta[name="description"], meta[property="og:title"], meta[property="og:description"], meta[name="twitter:title"], meta[name="twitter:description"]').forEach(function (meta) {
      var content = meta.getAttribute('content') || '';
      if (content.indexOf('YOUR NEWS') > -1) meta.setAttribute('content', content.split('YOUR NEWS').join(name));
    });
    $$('script[type="application/ld+json"]').forEach(function (script) {
      if (script.textContent.indexOf('YOUR NEWS') > -1) {
        script.textContent = script.textContent.split('YOUR NEWS').join(name);
      }
    });

    var nav = document.querySelector('[data-nav-sections]');
    if (nav) nav.innerHTML = sectionLinks('nav-link');
    $$('[data-footer-sections]').forEach(function (box) {
      box.innerHTML = NEWS.sections.map(function (section) {
        return '<li><a href="' + sectionHref(section.id) + '" class="nw-footer__link">' + esc(sectionName(section)) + '</a></li>';
      }).join('');
    });
    renderMenu();
    syncBookmarks();
    syncThemeButtons();
    syncFontButtons();
  }

  /* ======================================================================
     IMAGES + REVEAL + SCROLL
     ====================================================================== */
  function initImages(root) {
    $$('img[data-fade]', root || document).forEach(function (img) {
      if (img.complete && img.naturalWidth) {
        img.classList.add('is-loaded');
        return;
      }
      img.addEventListener('load', function () { img.classList.add('is-loaded'); }, { once: true });
      img.addEventListener('error', function () {
        img.classList.add('is-loaded');
        if (img.getAttribute('src') !== '/assets/img/fallback.svg') img.src = '/assets/img/fallback.svg';
      }, { once: true });
    });
  }

  var revealObserver = null;
  function initReveal(root) {
    var nodes = $$('[data-reveal]', root || document);
    if (!nodes.length) return;
    if (reduced || !('IntersectionObserver' in window)) {
      nodes.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    }
    nodes.forEach(function (el) {
      if (el.classList.contains('is-in')) return;
      revealObserver.observe(el);
    });
  }

  var scrollQueued = false;
  function onScroll() {
    if (scrollQueued) return;
    scrollQueued = true;
    window.requestAnimationFrame(function () {
      var y = window.scrollY || window.pageYOffset;
      var header = document.querySelector('[data-site-nav]');
      if (header) header.classList.toggle('is-stuck', y > 6);
      var top = document.getElementById('nw-top');
      if (top) top.classList.toggle('is-on', y > 640);
      scrollQueued = false;
    });
  }

  /* ======================================================================
     GLOBAL EVENTS
     ====================================================================== */
  document.addEventListener('click', function (event) {
    var target = event.target;

    if (target.closest('[data-theme-toggle]')) {
      event.preventDefault();
      toggleTheme();
      return;
    }

    if (target.closest('[data-lang-toggle]')) {
      event.preventDefault();
      I18N.toggle();
      return;
    }

    if (target.closest('[data-search-open]')) {
      event.preventDefault();
      openSearch();
      return;
    }

    if (target.closest('[data-menu-open]')) {
      event.preventDefault();
      openMenu();
      return;
    }

    if (target.closest('[data-bookmarks-open]')) {
      event.preventDefault();
      openBookmarks();
      return;
    }

    if (target.closest('[data-overlay-close]')) {
      event.preventDefault();
      var overlay = target.closest('.nw-overlay');
      closeOverlay(overlay);
      return;
    }

    var bookmarkBtn = target.closest('[data-bookmark]');
    if (bookmarkBtn) {
      event.preventDefault();
      toggleBookmark(bookmarkBtn.getAttribute('data-bookmark'));
      return;
    }

    var removeBtn = target.closest('[data-saved-remove]');
    if (removeBtn) {
      event.preventDefault();
      toggleBookmark(removeBtn.getAttribute('data-saved-remove'));
      return;
    }

    if (target.closest('[data-clear-bookmarks]')) {
      event.preventDefault();
      clearBookmarks();
      return;
    }

    if (target.closest('[data-clear-history]')) {
      event.preventDefault();
      clearHistory();
      return;
    }

    if (target.closest('[data-back-top]')) {
      event.preventDefault();
      closeOverlays();
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
      return;
    }

    var fontBtn = target.closest('[data-font]');
    if (fontBtn) {
      event.preventDefault();
      changeFont(fontBtn.getAttribute('data-font') === 'inc' ? 1 : -1);
      return;
    }
  });

  document.addEventListener('keydown', function (event) {
    var tag = (event.target.tagName || '').toLowerCase();
    var typing = tag === 'input' || tag === 'textarea' || tag === 'select' || event.target.isContentEditable;
    if (typing) return;
    if (event.key === '/' || ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k')) {
      event.preventDefault();
      openSearch();
    }
  });

  window.addEventListener('scroll', onScroll, { passive: true });

  window.addEventListener('nw:lang', function () {
    populateChrome();
    renderBookmarks();
    renderSearchChips();
    if (searchOverlay && searchOverlay.getAttribute('aria-hidden') === 'false') renderSearch();
    if (menuOverlay) renderMenu();
  });

  window.addEventListener('nw:theme', function () {
    syncThemeButtons();
  });

  /* ======================================================================
     BOOT
     ====================================================================== */
  function boot() {
    buildSearch();
    buildBookmarks();
    buildMenu();
    buildFloating();
    I18N.apply(document);
    applyTheme(theme, false);
    populateChrome();
    applyFont();
    syncBookmarks();
    initImages();
    initReveal();
    onScroll();
    if (window.lucide) lucide.createIcons();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.Store = {
    theme: {
      get: function () { return theme; },
      set: setTheme,
      toggle: toggleTheme
    },
    bookmarks: {
      has: isBookmarked,
      toggle: toggleBookmark,
      clear: clearBookmarks,
      ids: bookmarkIds,
      count: bookmarkCount,
      sync: syncBookmarks
    },
    history: {
      add: addHistory,
      ids: function () { return history.slice(); },
      clear: clearHistory
    },
    font: {
      step: function () { return fontIndex; },
      change: changeFont,
      apply: applyFont
    },
    toast: toast,
    openSearch: openSearch,
    openBookmarks: openBookmarks,
    openMenu: openMenu,
    closeOverlays: closeOverlays,
    esc: esc,
    read: read,
    write: write,
    waURL: waURL,
    articleHref: articleHref,
    sectionHref: sectionHref,
    sectionName: sectionName,
    articleTitle: articleTitle,
    articleSubtitle: articleSubtitle,
    hexToRgb: hexToRgb,
    initImages: initImages,
    initReveal: initReveal
  };
})();
