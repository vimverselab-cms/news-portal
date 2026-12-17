/* ==========================================================================
   YOUR NEWS — article page
   Reads ?id=…, renders the bilingual story, tracks reading progress,
   saves history, updates social/JSON-LD metadata and exposes sharing.
   ========================================================================== */

(function () {
  'use strict';

  var root = document.getElementById('article-root');
  var params = new URLSearchParams(window.location.search);
  var id = params.get('id');
  var article = id ? NEWS.articleById(id) : null;
  var progressBar = document.getElementById('reading-progress');
  var bar = document.getElementById('article-bar');
  var nextFloat = document.getElementById('next-float');
  var nextArticle = null;

  function $(selector, scope) { return (scope || document).querySelector(selector); }
  function esc(v) { return Store.esc(v); }
  function isBn() { return I18N.lang === 'bn'; }
  function title(a) { return isBn() ? a.titleBn : a.title; }
  function subtitle(a) { return isBn() ? a.subtitleBn : a.subtitle; }
  function sectionOf(a) { return NEWS.sectionById(a.sectionId); }
  function authorOf(a) { return NEWS.authorById(a.authorId); }
  function secClass(id) { return 'sec-' + id; }
  function image(url, width) { return NEWS.resize(url, width); }
  function fallbackAttr() { return ' onerror="this.onerror=null;this.src=\'/assets/img/fallback.svg\'"'; }
  function avatarFallbackAttr() { return ' onerror="this.onerror=null;this.src=\'/assets/img/fallback-avatar.svg\'"'; }
  function authorName(a) {
    var au = authorOf(a);
    return au ? (isBn() ? au.nameBn : au.name) : '';
  }
  function authorRole(a) {
    var au = authorOf(a);
    return au ? (isBn() ? au.roleBn : au.role) : '';
  }
  function authorBio(a) {
    var au = authorOf(a);
    return au ? (isBn() ? au.bioBn : au.bio) : '';
  }

  /* ---------------------------------------------------------------------
     Meta helpers
     --------------------------------------------------------------------- */
  function setMeta(selector, value) {
    var node = document.querySelector(selector);
    if (node) node.setAttribute('content', value);
  }
  function ensureMeta(attribute, key, value) {
    var selector = 'meta[' + attribute + '="' + key + '"]';
    var node = document.querySelector(selector);
    if (!node) {
      node = document.createElement('meta');
      node.setAttribute(attribute, key);
      document.head.appendChild(node);
    }
    node.setAttribute('content', value);
  }
  function setCanonical(url) {
    var node = document.querySelector('link[rel="canonical"]');
    if (!node) {
      node = document.createElement('link');
      node.setAttribute('rel', 'canonical');
      document.head.appendChild(node);
    }
    node.setAttribute('href', url);
  }

  function articleUrl(a) {
    return 'https://yournews.com.bd/article.html?id=' + encodeURIComponent(a.id);
  }

  function updateMeta(a) {
    var headline = title(a);
    var deck = subtitle(a);
    var canonical = articleUrl(a);
    document.title = headline + ' — ' + CONFIG.siteName;
    setMeta('meta[name="description"]', deck);
    setMeta('meta[property="og:title"]', headline + ' — ' + CONFIG.siteName);
    setMeta('meta[property="og:description"]', deck);
    setMeta('meta[property="og:image"]', image(a.cover, 1200));
    setMeta('meta[property="og:url"]', canonical);
    setMeta('meta[name="twitter:title"]', headline + ' — ' + CONFIG.siteName);
    setMeta('meta[name="twitter:description"]', deck);
    setMeta('meta[name="twitter:image"]', image(a.cover, 1200));
    ensureMeta('property', 'article:published_time', a.publishedAt);
    ensureMeta('property', 'article:modified_time', a.updatedAt || a.publishedAt);
    ensureMeta('property', 'article:section', Store.sectionName(sectionOf(a)));
    setCanonical(canonical);
  }

  function injectJsonLd(a) {
    var node = document.getElementById('article-jsonld');
    if (!node) return;
    var s = sectionOf(a);
    var au = authorOf(a);
    var data = {
      '@context': 'https://schema.org',
      '@type': 'NewsArticle',
      headline: isBn() ? a.titleBn : a.title,
      alternativeHeadline: isBn() ? a.title : a.titleBn,
      description: subtitle(a),
      image: [image(a.cover, 1200), image(a.cover, 800)],
      datePublished: a.publishedAt,
      dateModified: a.updatedAt || a.publishedAt,
      author: { '@type': 'Person', name: au ? (isBn() ? au.nameBn : au.name) : 'YOUR NEWS' },
      publisher: {
        '@type': 'NewsMediaOrganization',
        name: CONFIG.siteName,
        logo: { '@type': 'ImageObject', url: 'https://yournews.com.bd/assets/img/logo-light.svg' }
      },
      articleSection: Store.sectionName(s),
      keywords: (a.tags || []).join(', '),
      inLanguage: isBn() ? 'bn-BD' : 'en',
      isAccessibleForFree: true,
      mainEntityOfPage: { '@type': 'WebPage', '@id': articleUrl(a) },
      url: articleUrl(a),
      thumbnailUrl: image(a.cover, 400)
    };
    node.textContent = JSON.stringify(data);

    var crumb = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://yournews.com.bd/' },
        { '@type': 'ListItem', position: 2, name: Store.sectionName(s), item: 'https://yournews.com.bd/section.html?s=' + encodeURIComponent(a.sectionId) },
        { '@type': 'ListItem', position: 3, name: isBn() ? a.titleBn : a.title, item: articleUrl(a) }
      ]
    };
    var crumbNode = document.getElementById('breadcrumb-jsonld');
    if (!crumbNode) {
      crumbNode = document.createElement('script');
      crumbNode.type = 'application/ld+json';
      crumbNode.id = 'breadcrumb-jsonld';
      document.head.appendChild(crumbNode);
    }
    crumbNode.textContent = JSON.stringify(crumb);
  }

  /* ---------------------------------------------------------------------
     Body
     --------------------------------------------------------------------- */
  function bodyBlock(block) {
    var text = isBn() ? (block.textBn || block.text || '') : (block.text || '');
    var cite = isBn() ? (block.citeBn || block.cite || '') : (block.cite || '');

    if (block.type === 'h2') return '<h2>' + esc(text) + '</h2>';
    if (block.type === 'quote') {
      return '<blockquote>' + esc(text) + (cite ? '<cite>' + esc(cite) + '</cite>' : '') + '</blockquote>';
    }
    if (block.type === 'image') {
      if (!block.src) return '';
      return '<figure><img src="' + esc(image(block.src, 1100)) + '" alt="' + esc(block.caption || '') + '" width="900" height="560" loading="lazy" data-fade' + fallbackAttr() + '>' +
        (block.caption ? '<figcaption>' + esc(block.caption) + '</figcaption>' : '') + '</figure>';
    }
    return '<p>' + esc(text) + '</p>';
  }

  function shareBar(a, compact) {
    var wa = 'https://wa.me/?text=' + encodeURIComponent(title(a) + ' — ' + articleUrl(a));
    var fb = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(articleUrl(a));
    return '<div class="' + (compact ? 'flex items-center gap-1.5' : 'nw-sharebar') + '">' +
      (!compact ? '<span class="nw-sharebar__label">' + esc(I18N.t('article.share')) + '</span>' : '') +
      '<button type="button" class="nw-tool" data-share-copy><i data-lucide="link" class="h-3.5 w-3.5"></i><span>' + esc(I18N.t('article.copy')) + '</span></button>' +
      '<a href="' + wa + '" target="_blank" rel="noopener" class="nw-tool"><i data-lucide="message-circle" class="h-3.5 w-3.5"></i><span>' + esc(I18N.t('common.whatsapp')) + '</span></a>' +
      '<a href="' + fb + '" target="_blank" rel="noopener" class="nw-tool"><i data-lucide="facebook" class="h-3.5 w-3.5"></i><span>' + esc(I18N.t('common.facebook')) + '</span></a>' +
      '<button type="button" class="nw-tool" data-print><i data-lucide="printer" class="h-3.5 w-3.5"></i><span>' + esc(I18N.t('common.print')) + '</span></button>' +
    '</div>';
  }

  function relatedCard(a) {
    return '<article class="nw-card group ' + secClass(a.sectionId) + '">' +
      '<a href="' + Store.articleHref(a.id) + '" class="block">' +
        '<div class="nw-card__media">' +
          '<img src="' + esc(image(a.cover, 640)) + '" alt="' + esc(a.caption || title(a)) + '" width="520" height="325" loading="lazy" data-fade' + fallbackAttr() + '>' +
        '</div>' +
        '<div class="mt-3">' +
          '<span class="nw-kicker">' + esc(Store.sectionName(sectionOf(a))) + '</span>' +
          '<h3 class="nw-card__title mt-1 text-[17px] ' + (isBn() ? 'nw-bn' : '') + '">' + esc(title(a)) + '</h3>' +
        '</div>' +
      '</a>' +
      '<div class="nw-meta mt-2"><span>' + esc(I18N.ago(a.publishedAt)) + '</span><span class="nw-meta__dot"></span><span>' + esc(I18N.number(a.readMinutes)) + ' ' + esc(I18N.t('front.readTime')) + '</span></div>' +
    '</article>';
  }

  function pickNext(a) {
    var list = NEWS.articlesBySection(a.sectionId);
    var index = list.findIndex(function (item) { return item.id === a.id; });
    if (index > -1 && index < list.length - 1) return list[index + 1];
    var latest = NEWS.latest().filter(function (item) { return item.id !== a.id; });
    return latest[0] || null;
  }

  function recentStrip(a) {
    var ids = Store.history.ids().filter(function (item) { return item !== a.id; }).slice(0, 4);
    var items = ids.map(function (item) { return NEWS.articleById(item); }).filter(Boolean);
    if (!items.length) return '';
    return '<section class="mt-10 border-t border-line pt-6">' +
      '<p class="nw-eyebrow">' + esc(I18N.t('article.recent')) + '</p>' +
      '<div class="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">' +
        items.map(function (item) {
          return '<a href="' + Store.articleHref(item.id) + '" class="group rounded-[8px] border border-line bg-surface px-3.5 py-3 transition hover:border-primary">' +
            '<span class="nw-section-chip">' + esc(Store.sectionName(sectionOf(item))) + '</span>' +
            '<span class="mt-1 block text-[12.5px] font-semibold leading-snug transition group-hover:text-primary ' + (isBn() ? 'nw-bn' : '') + '">' + esc(title(item)) + '</span>' +
          '</a>';
        }).join('') +
      '</div>' +
    '</section>';
  }

  /* ---------------------------------------------------------------------
     Article render
     --------------------------------------------------------------------- */
  function renderArticle() {
    var a = article;
    var s = sectionOf(a);
    var au = authorOf(a);
    var next = pickNext(a);
    nextArticle = next;

    updateMeta(a);
    injectJsonLd(a);
    Store.history.add(a.id);

    var related = NEWS.articlesBySection(a.sectionId).filter(function (item) {
      return item.id !== a.id;
    }).slice(0, 3);
    if (related.length < 3) {
      NEWS.latest().forEach(function (item) {
        if (related.length < 3 && item.id !== a.id && related.indexOf(item) === -1) related.push(item);
      });
    }

    root.innerHTML =
      '<nav class="nw-breadcrumb pt-5" aria-label="Breadcrumb">' +
        '<a href="/">' + esc(I18N.t('article.home')) + '</a>' +
        '<span>/</span>' +
        '<a href="' + Store.sectionHref(a.sectionId) + '">' + esc(Store.sectionName(s)) + '</a>' +
        '<span>/</span>' +
        '<span class="max-w-[42ch] truncate text-ink">' + esc(title(a)) + '</span>' +
      '</nav>' +

      '<article class="' + secClass(a.sectionId) + '">' +
        '<header class="nw-article__header">' +
          '<p class="nw-kicker">' + esc(Store.sectionName(s)) + '</p>' +
          '<h1 class="nw-article__title ' + (isBn() ? 'nw-bn' : '') + '">' + esc(title(a)) + '</h1>' +
          '<p class="nw-article__sub">' + esc(subtitle(a)) + '</p>' +
          '<div class="nw-article__meta">' +
            '<div class="flex items-center gap-2.5">' +
              '<img class="nw-avatar" src="' + esc(au.photo) + '" alt="' + esc(isBn() ? au.nameBn : au.name) + '" width="28" height="28" loading="lazy"' + avatarFallbackAttr() + '>' +
              '<div>' +
                '<p class="text-[11.5px] font-semibold leading-tight">' + esc(I18N.t('common.by')) + ' ' + esc(isBn() ? au.nameBn : au.name) + '</p>' +
                '<p class="mt-0.5 text-[10px] text-muted">' + esc(isBn() ? au.roleBn : au.role) + '</p>' +
              '</div>' +
            '</div>' +
            '<div class="nw-meta">' +
              '<span>' + esc(I18N.date(a.publishedAt, 'long')) + '</span>' +
              '<span class="nw-meta__dot"></span>' +
              '<span>' + esc(I18N.number(a.readMinutes)) + ' ' + esc(I18N.t('article.readingTime')) + '</span>' +
              (a.updatedAt !== a.publishedAt ? '<span class="nw-meta__dot"></span><span class="text-primary">' + esc(I18N.t('article.updatedLabel')) + ' ' + esc(I18N.date(a.updatedAt, 'long')) + '</span>' : '') +
              '<span class="nw-meta__dot"></span>' +
              '<span>' + esc(I18N.number(a.views)) + ' ' + esc(I18N.t('article.views')) + '</span>' +
            '</div>' +
            '<div class="nw-article__tools">' +
              '<button type="button" class="nw-tool" data-bookmark="' + esc(a.id) + '" aria-label="' + esc(I18N.t('article.bookmark')) + '" aria-pressed="false">' +
                '<i data-lucide="bookmark" class="h-3.5 w-3.5"></i><span data-bookmark-label>' + esc(I18N.t('article.saveStory')) + '</span>' +
              '</button>' +
              '<div class="nw-tool !gap-0 !px-1.5" role="group" aria-label="' + esc(I18N.t('article.fontSize')) + '">' +
                '<button type="button" data-font="dec" class="grid h-7 w-7 place-items-center rounded-full text-[11px] font-bold" aria-label="' + esc(I18N.t('article.smaller')) + '">A−</button>' +
                '<span data-font-value class="px-1 text-[9px] text-muted">2/4</span>' +
                '<button type="button" data-font="inc" class="grid h-7 w-7 place-items-center rounded-full text-[13px] font-bold" aria-label="' + esc(I18N.t('article.larger')) + '">A+</button>' +
              '</div>' +
              '<button type="button" class="nw-tool nw-tool--square" data-share-copy aria-label="' + esc(I18N.t('article.copy')) + '"><i data-lucide="link" class="h-3.5 w-3.5"></i></button>' +
              '<a class="nw-tool nw-tool--square hidden sm:inline-flex" href="https://wa.me/?text=' + encodeURIComponent(title(a) + ' — ' + articleUrl(a)) + '" target="_blank" rel="noopener" aria-label="' + esc(I18N.t('article.shareWa')) + '"><i data-lucide="message-circle" class="h-3.5 w-3.5"></i></a>' +
              '<a class="nw-tool nw-tool--square hidden sm:inline-flex" href="https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(articleUrl(a)) + '" target="_blank" rel="noopener" aria-label="' + esc(I18N.t('article.shareFb')) + '"><i data-lucide="facebook" class="h-3.5 w-3.5"></i></a>' +
              '<button type="button" class="nw-tool nw-tool--square hidden sm:inline-flex" data-print aria-label="' + esc(I18N.t('article.print')) + '"><i data-lucide="printer" class="h-3.5 w-3.5"></i></button>' +
            '</div>' +
          '</div>' +
        '</header>' +

        '<figure class="nw-article__cover">' +
          '<img src="' + esc(image(a.cover, 1600)) + '" alt="' + esc(a.caption || title(a)) + '" width="1200" height="645" loading="eager" fetchpriority="high" data-fade' + fallbackAttr() + '>' +
        '</figure>' +
        '<p class="nw-article__caption"><span class="max-w-[70ch]">' + esc(isBn() ? a.captionBn : a.caption) + '</span><span>' + esc(I18N.t('article.credit')) + ': ' + esc(a.credit || 'Unsplash') + '</span></p>' +

        '<div class="nw-article__body">' +
          '<div class="nw-prose ' + (isBn() ? 'bn' : '') + '" id="article-body">' +
            (a.body || []).map(bodyBlock).join('') +
          '</div>' +
          shareBar(a, false) +
          '<div class="nw-article__tags">' +
            '<span class="mr-1 text-[9.5px] font-bold uppercase tracking-[0.14em] text-muted">' + esc(I18N.t('article.tags')) + '</span>' +
            (a.tags || []).map(function (tag, index) {
              var label = isBn() ? ((a.tagsBn && a.tagsBn[index]) || tag) : tag;
              return '<a href="' + Store.sectionHref(a.sectionId) + '&tag=' + encodeURIComponent(tag) + '" class="nw-chip">' + esc(label) + '</a>';
            }).join('') +
          '</div>' +
          '<div class="nw-authorbox">' +
            '<img class="nw-avatar--lg rounded-full object-cover" src="' + esc(au.photo) + '" alt="' + esc(isBn() ? au.nameBn : au.name) + '" width="56" height="56" loading="lazy"' + avatarFallbackAttr() + '>' +
            '<div>' +
              '<p class="nw-eyebrow">' + esc(I18N.t('article.aboutAuthor')) + '</p>' +
              '<p class="nw-authorbox__name mt-1">' + esc(isBn() ? au.nameBn : au.name) + '</p>' +
              '<p class="nw-authorbox__role">' + esc(isBn() ? au.roleBn : au.role) + '</p>' +
              '<p class="nw-authorbox__bio">' + esc(isBn() ? au.bioBn : au.bio) + '</p>' +
            '</div>' +
          '</div>' +
          recentStrip(a) +
        '</div>' +

        '<section class="nw-related">' +
          '<div class="flex items-end justify-between gap-4">' +
            '<div>' +
              '<p class="nw-eyebrow">' + esc(I18N.t('article.related')) + '</p>' +
              '<h2 class="mt-1 font-display text-[clamp(1.4rem,2.6vw,1.95rem)] font-semibold tracking-[-0.03em]">' + esc(I18N.t('front.moreFrom')) + ' ' + esc(Store.sectionName(s)) + '</h2>' +
            '</div>' +
            '<a href="' + Store.sectionHref(a.sectionId) + '" class="nw-block__link">' + esc(I18N.t('front.viewAll')) + ' <i data-lucide="arrow-right" class="h-3.5 w-3.5"></i></a>' +
          '</div>' +
          '<div class="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">' +
            related.map(relatedCard).join('') +
          '</div>' +
        '</section>' +
      '</article>' +

      (next ?
        '<a class="nw-next-band -mx-[clamp(16px,3vw,32px)] mt-4" href="' + Store.articleHref(next.id) + '">' +
          '<div class="nw-container flex items-center justify-between gap-6">' +
            '<div>' +
              '<p class="nw-eyebrow !text-primary">' + esc(I18N.t('article.nextStory')) + '</p>' +
              '<h2 class="nw-next-band__title ' + (isBn() ? 'nw-bn' : '') + '">' + esc(title(next)) + '</h2>' +
            '</div>' +
            '<span class="nw-next-band__arrow"><i data-lucide="arrow-right" class="h-5 w-5"></i></span>' +
          '</div>' +
        '</a>' : '');

    if (bar) {
      bar.hidden = false;
      document.body.classList.add('nw-has-bottom-bar');
      var barBookmark = document.getElementById('bar-bookmark');
      if (barBookmark) barBookmark.setAttribute('data-bookmark', a.id);
      var barNext = document.getElementById('bar-next');
      if (barNext) barNext.href = next ? Store.articleHref(next.id) : '/';
    }
    if (nextFloat) {
      nextFloat.href = next ? Store.articleHref(next.id) : '/';
      var floatTitle = document.getElementById('next-float-title');
      if (floatTitle) floatTitle.textContent = next ? title(next) : '';
      nextFloat.hidden = !next;
    }

    if (window.lucide) lucide.createIcons();
    Store.initImages();
    Store.initReveal();
    Store.bookmarks.sync();
    updateProgress();
  }

  /* ---------------------------------------------------------------------
     Not found
     --------------------------------------------------------------------- */
  function renderNotFound() {
    if (bar) bar.hidden = true;
    document.body.classList.remove('nw-has-bottom-bar');
    if (nextFloat) nextFloat.hidden = true;
    if (progressBar) progressBar.style.width = '0%';
    document.title = I18N.t('article.notFound') + ' — ' + CONFIG.siteName;
    setMeta('meta[name="description"]', I18N.t('article.notFoundText'));
    setMeta('meta[property="og:title"]', I18N.t('article.notFound') + ' — ' + CONFIG.siteName);
    setMeta('meta[property="og:description"]', I18N.t('article.notFoundText'));

    var popular = NEWS.mostRead().slice(0, 3);
    root.innerHTML =
      '<nav class="nw-breadcrumb pt-5"><a href="/">' + esc(I18N.t('article.home')) + '</a><span>/</span><span class="text-ink">' + esc(I18N.t('article.notFound')) + '</span></nav>' +
      '<div class="mx-auto max-w-[660px] py-14 text-center sm:py-20">' +
        '<span class="mx-auto grid h-16 w-16 place-items-center rounded-full border border-line bg-surface-2 text-muted"><i data-lucide="file-question" class="h-7 w-7"></i></span>' +
        '<h1 class="mt-5 font-display text-[clamp(2rem,5vw,3.1rem)] font-semibold tracking-[-0.035em] leading-[1.02]">' + esc(I18N.t('article.notFound')) + '</h1>' +
        '<p class="mx-auto mt-3 max-w-[44ch] text-[13px] leading-relaxed text-muted">' + esc(I18N.t('article.notFoundText')) + '</p>' +
        '<div class="mt-6 flex flex-wrap items-center justify-center gap-2.5">' +
          '<a href="/" class="nw-btn nw-btn--primary">' + esc(I18N.t('common.backHome')) + '</a>' +
          '<button type="button" class="nw-btn nw-btn--ghost" data-search-open><i data-lucide="search" class="h-4 w-4"></i>' + esc(I18N.t('nav.searchShort')) + '</button>' +
        '</div>' +
      '</div>' +
      '<section class="border-t border-line pt-7">' +
        '<p class="nw-eyebrow">' + esc(I18N.t('front.mostRead')) + '</p>' +
        '<div class="mt-4 grid gap-6 sm:grid-cols-3">' + popular.map(relatedCard).join('') + '</div>' +
      '</section>';
    if (window.lucide) lucide.createIcons();
    Store.initImages();
  }

  /* ---------------------------------------------------------------------
     Reading progress + share
     --------------------------------------------------------------------- */
  var progressQueued = false;
  function updateProgress() {
    if (progressQueued) return;
    progressQueued = true;
    window.requestAnimationFrame(function () {
      progressQueued = false;
      var body = document.getElementById('article-body');
      if (!body || !progressBar) return;
      var rect = body.getBoundingClientRect();
      var start = window.scrollY + rect.top - 130;
      var end = start + rect.height - window.innerHeight * 0.35;
      var pct = end > start ? ((window.scrollY - start) / (end - start)) * 100 : 0;
      pct = Math.max(0, Math.min(100, pct));
      progressBar.style.width = pct + '%';
      progressBar.setAttribute('aria-valuenow', String(Math.round(pct)));
      if (nextFloat && article) {
        var show = pct > 74 && window.innerWidth >= 1024;
        nextFloat.classList.toggle('is-on', show);
        nextFloat.hidden = !nextArticle;
      }
    });
  }

  function copyLink() {
    var text = window.location.href;
    function done() { Store.toast(I18N.t('toast.copied')); }
    function fail() { Store.toast(I18N.t('toast.copyFail')); }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done).catch(fail);
      return;
    }
    try {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(area);
      if (ok) done(); else fail();
    } catch (err) { fail(); }
  }

  document.addEventListener('click', function (event) {
    if (event.target.closest('[data-share-copy]')) {
      event.preventDefault();
      copyLink();
      return;
    }
    if (event.target.closest('[data-print]')) {
      event.preventDefault();
      Store.toast(I18N.t('toast.print'));
      window.print();
    }
  });

  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);

  /* ---------------------------------------------------------------------
     Boot + language
     --------------------------------------------------------------------- */
  function boot() {
    if (!article) {
      renderNotFound();
      return;
    }
    renderArticle();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.addEventListener('nw:lang', function () {
    if (article) renderArticle();
    else renderNotFound();
  });

  window.addEventListener('nw:font', function () {
    updateProgress();
  });
})();
