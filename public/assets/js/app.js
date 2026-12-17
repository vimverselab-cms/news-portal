/* ==========================================================================
   YOUR NEWS — front page
   Ticker, lead story, fanned secondary cards, section blocks, tabs,
   video dialog, photo rail, newsletter and the scroll reveal hooks.
   ========================================================================== */

(function () {
  'use strict';

  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hover = window.matchMedia && window.matchMedia('(hover: hover)').matches;

  function $(selector, root) { return (root || document).querySelector(selector); }
  function $$(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }
  var esc = Store.esc;

  function isBn() { return I18N.lang === 'bn'; }
  function title(a) { return isBn() ? a.titleBn : a.title; }
  function subtitle(a) { return isBn() ? a.subtitleBn : a.subtitle; }
  function sectionOf(a) { return NEWS.sectionById(a.sectionId); }
  function authorOf(a) { return NEWS.authorById(a.authorId); }
  function secClass(id) { return 'sec-' + id; }
  function image(url, width) { return NEWS.resize(url, width); }
  function attrLang() { return isBn() ? 'bn' : 'en'; }
  function titleClass(extra) { return (extra || '') + (isBn() ? ' nw-bn' : ''); }

  function fallbackAttr() {
    return ' onerror="this.onerror=null;this.src=\'/assets/img/fallback.svg\'"';
  }

  function avatarFallbackAttr() {
    return ' onerror="this.onerror=null;this.src=\'/assets/img/fallback-avatar.svg\'"';
  }

  function metaLine(a, opts) {
    opts = opts || {};
    return '<div class="nw-meta ' + (opts.className || '') + '">' +
      '<span>' + esc(I18N.ago(a.publishedAt)) + '</span>' +
      '<span class="nw-meta__dot"></span>' +
      '<span>' + esc(I18N.number(a.readMinutes)) + ' ' + esc(I18N.t('front.readTime')) + '</span>' +
      (opts.author ? '<span class="nw-meta__dot"></span><span>' + esc(authorOf(a) ? (isBn() ? authorOf(a).nameBn : authorOf(a).name) : '') + '</span>' : '') +
    '</div>';
  }

  function kicker(a, plain) {
    var s = sectionOf(a);
    return '<span class="nw-kicker ' + (plain ? 'nw-kicker--plain' : '') + '">' + esc(Store.sectionName(s)) + '</span>';
  }

  /* ======================================================================
     TICKER
     ====================================================================== */
  function renderTicker() {
    var track = $('#ticker-track');
    if (!track) return;
    var list = NEWS.breaking();
    if (!list.length) list = NEWS.latest().slice(0, 6);

    function items(duplicate) {
      return list.map(function (a) {
        return '<a href="' + Store.articleHref(a.id) + '" class="nw-ticker__item"' +
          (duplicate ? ' tabindex="-1" aria-hidden="true"' : '') + '>' +
          esc(title(a)) + '</a>';
      }).join('');
    }
    track.innerHTML = items(false) + items(true);
  }

  /* ======================================================================
     LEAD + FAN
     ====================================================================== */
  function renderLead() {
    var main = $('#lead-main');
    var side = $('#lead-side');
    if (!main) return;

    var lead = NEWS.articles.filter(function (a) { return a.lead; })[0] || NEWS.latest()[0];
    var s = sectionOf(lead);
    var a = authorOf(lead);

    main.innerHTML =
      '<article class="nw-lead__main ' + secClass(lead.sectionId) + '">' +
        '<div class="nw-frame" data-tilt>' +
          '<div class="nw-frame__inner">' +
            '<img src="' + esc(image(lead.cover, 1400)) + '" alt="' + esc(lead.caption || title(lead)) + '" width="1200" height="720" loading="eager" fetchpriority="high" data-fade' + fallbackAttr() + '>' +
            (lead.breaking ? '<span class="nw-live"><span class="nw-live__dot"></span>' + esc(I18N.t('hero.live')) + '</span>' : '') +
            '<span class="nw-frame__credit">' + esc(I18N.t('front.photoCredit')) + ': ' + esc(lead.credit || 'Unsplash') + '</span>' +
          '</div>' +
        '</div>' +
        '<p class="mt-2 text-[10px] leading-relaxed text-muted">' + esc(isBn() ? lead.captionBn : lead.caption) + '</p>' +
        '<div class="nw-lead__copy">' +
          '<p class="nw-kicker">' + esc(Store.sectionName(s)) + '</p>' +
          '<h1 class="nw-lead__title ' + (isBn() ? 'nw-bn' : '') + '"><a href="' + Store.articleHref(lead.id) + '">' + esc(title(lead)) + '</a></h1>' +
          '<p class="nw-lead__sub">' + esc(subtitle(lead)) + '</p>' +
          '<div class="nw-lead__foot">' +
            '<div class="flex items-center gap-2.5">' +
              '<img class="nw-avatar" src="' + esc(a.photo) + '" alt="' + esc(isBn() ? a.nameBn : a.name) + '" width="28" height="28" loading="lazy"' + avatarFallbackAttr() + '>' +
              '<div>' +
                '<p class="text-[11.5px] font-semibold leading-tight">' + esc(isBn() ? a.nameBn : a.name) + '</p>' +
                '<p class="mt-0.5 text-[10px] text-muted">' + esc(isBn() ? a.roleBn : a.role) + '</p>' +
              '</div>' +
            '</div>' +
            '<div class="nw-meta">' +
              '<span>' + esc(I18N.date(lead.publishedAt, 'long')) + '</span>' +
              '<span class="nw-meta__dot"></span>' +
              '<span>' + esc(I18N.number(lead.readMinutes)) + ' ' + esc(I18N.t('front.readTime')) + '</span>' +
              (lead.updatedAt !== lead.publishedAt ? '<span class="nw-meta__dot"></span><span class="text-primary">' + esc(I18N.t('common.updated')) + ' ' + esc(I18N.time(lead.updatedAt)) + '</span>' : '') +
            '</div>' +
            '<a href="' + Store.articleHref(lead.id) + '" class="nw-btn nw-btn--ghost ml-auto">' +
              '<span>' + esc(I18N.t('hero.readFull')) + '</span>' +
              '<i data-lucide="arrow-right" class="h-3.5 w-3.5"></i>' +
            '</a>' +
          '</div>' +
        '</div>' +
      '</article>';

    var pool = NEWS.latest().filter(function (x) {
      return x.id !== lead.id && x.sectionId === lead.sectionId;
    }).slice(0, 4);
    if (pool.length < 4) {
      var extra = NEWS.latest().filter(function (x) {
        return x.id !== lead.id && pool.indexOf(x) === -1;
      });
      pool = pool.concat(extra).slice(0, 4);
    }

    if (side) {
      side.innerHTML = pool.map(function (item, index) {
        var sec = sectionOf(item);
        return '<a class="nw-fan__card ' + secClass(item.sectionId) + '" href="' + Store.articleHref(item.id) + '">' +
          '<span class="nw-fan__num">0' + (index + 1) + '</span>' +
          '<span class="nw-section-chip">' + esc(Store.sectionName(sec)) + '</span>' +
          '<span class="nw-fan__title block ' + (isBn() ? 'nw-bn' : '') + '">' + esc(title(item)) + '</span>' +
          '<span class="nw-fan__meta block">' + esc(I18N.ago(item.publishedAt)) + ' · ' + esc(I18N.number(item.readMinutes)) + ' ' + esc(I18N.t('front.readTime')) + '</span>' +
        '</a>';
      }).join('');
    }
    initTilt();
  }

  function initTilt() {
    if (reduced || !hover) return;
    $$('[data-tilt]').forEach(function (frame) {
      var raf = null;
      frame.addEventListener('mousemove', function (event) {
        if (raf) cancelAnimationFrame(raf);
        raf = requestAnimationFrame(function () {
          var rect = frame.getBoundingClientRect();
          var px = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
          var py = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
          frame.style.setProperty('--ry', ((px - 0.5) * 5.4).toFixed(2) + 'deg');
          frame.style.setProperty('--rx', ((0.5 - py) * 4.2).toFixed(2) + 'deg');
          frame.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
          frame.style.setProperty('--my', (py * 100).toFixed(1) + '%');
        });
      });
      frame.addEventListener('mouseleave', function () {
        frame.style.setProperty('--rx', '0deg');
        frame.style.setProperty('--ry', '0deg');
      });
    });
  }

  /* ======================================================================
     CARDS
     ====================================================================== */
  function bigCard(a) {
    var s = sectionOf(a);
    return '<article class="nw-card group ' + secClass(a.sectionId) + '">' +
      '<a href="' + Store.articleHref(a.id) + '" class="block">' +
        '<div class="nw-card__media">' +
          '<img src="' + esc(image(a.cover, 900)) + '" alt="' + esc(a.caption || title(a)) + '" width="700" height="438" loading="lazy" data-fade' + fallbackAttr() + '>' +
        '</div>' +
        '<div class="mt-3.5">' +
          '<span class="nw-kicker">' + esc(Store.sectionName(s)) + '</span>' +
          '<h3 class="nw-card__title mt-1.5 text-[clamp(1.25rem,2.4vw,1.75rem)] ' + (isBn() ? 'nw-bn' : '') + '">' + esc(title(a)) + '</h3>' +
          '<p class="nw-card__sub mt-2 line-clamp-2">' + esc(subtitle(a)) + '</p>' +
        '</div>' +
      '</a>' +
      '<div class="mt-2.5 flex flex-wrap items-center justify-between gap-2">' +
        '<div class="nw-meta">' +
          '<span>' + esc(authorOf(a) ? (isBn() ? authorOf(a).nameBn : authorOf(a).name) : '') + '</span>' +
          '<span class="nw-meta__dot"></span>' +
          '<span>' + esc(I18N.ago(a.publishedAt)) + '</span>' +
        '</div>' +
        '<span class="text-[10px] font-semibold text-muted">' + esc(I18N.number(a.readMinutes)) + ' ' + esc(I18N.t('front.readTime')) + '</span>' +
      '</div>' +
    '</article>';
  }

  function smallCard(a, width) {
    var s = sectionOf(a);
    return '<article class="nw-card group ' + secClass(a.sectionId) + '">' +
      '<a href="' + Store.articleHref(a.id) + '" class="block">' +
        '<div class="nw-card__media">' +
          '<img src="' + esc(image(a.cover, width || 600)) + '" alt="' + esc(a.caption || title(a)) + '" width="520" height="325" loading="lazy" data-fade' + fallbackAttr() + '>' +
        '</div>' +
        '<div class="mt-3">' +
          '<span class="nw-kicker">' + esc(Store.sectionName(s)) + '</span>' +
          '<h3 class="nw-card__title mt-1 text-[16px] ' + (isBn() ? 'nw-bn' : '') + '">' + esc(title(a)) + '</h3>' +
        '</div>' +
      '</a>' +
      metaLine(a, { className: 'mt-2' }) +
    '</article>';
  }

  function listRow(a, showImage) {
    var s = sectionOf(a);
    return '<a href="' + Store.articleHref(a.id) + '" class="nw-list__item group flex gap-3 ' + (showImage ? 'items-start' : '') + '">' +
      (showImage ? '<img src="' + esc(image(a.cover, 220)) + '" alt="' + esc(a.caption || title(a)) + '" width="86" height="64" loading="lazy" data-fade class="h-[64px] w-[86px] shrink-0 rounded-md object-cover"' + fallbackAttr() + '>' : '') +
      '<span class="min-w-0 flex-1">' +
        '<span class="nw-section-chip">' + esc(Store.sectionName(s)) + '</span>' +
        '<span class="nw-list__title mt-1 block ' + (isBn() ? 'nw-bn' : '') + '">' + esc(title(a)) + '</span>' +
        '<span class="nw-meta mt-1.5"><span>' + esc(I18N.ago(a.publishedAt)) + '</span><span class="nw-meta__dot"></span><span>' + esc(I18N.number(a.readMinutes)) + ' ' + esc(I18N.t('front.readTime')) + '</span></span>' +
      '</span>' +
    '</a>';
  }

  function numberedRow(a, index) {
    var s = sectionOf(a);
    return '<a href="' + Store.articleHref(a.id) + '" class="nw-numbered group">' +
      '<span class="nw-numbered__num">0' + (index + 1) + '</span>' +
      '<span>' +
        '<span class="nw-section-chip">' + esc(Store.sectionName(s)) + '</span>' +
        '<span class="nw-list__title mt-1 block ' + (isBn() ? 'nw-bn' : '') + '">' + esc(title(a)) + '</span>' +
        '<span class="nw-meta mt-1.5"><span>' + esc(I18N.ago(a.publishedAt)) + '</span></span>' +
      '</span>' +
    '</a>';
  }

  /* ======================================================================
     SECTION BLOCKS
     ====================================================================== */
  function renderBlockTitles() {
    $$('[data-block-title]').forEach(function (el) {
      var s = NEWS.sectionById(el.getAttribute('data-block-title'));
      if (s) el.textContent = Store.sectionName(s);
    });
  }

  function renderNational() {
    var box = $('#block-national');
    if (!box) return;
    var list = NEWS.articlesBySection('national').filter(function (a) { return !a.lead; });
    var main = list[0];
    var rest = list.slice(1, 5);
    box.innerHTML =
      '<div class="grid gap-7 md:grid-cols-[1.2fr_0.8fr]">' +
        bigCard(main) +
        '<div class="nw-list border-t-0">' + rest.map(function (a) { return listRow(a); }).join('') + '</div>' +
      '</div>';
  }

  function renderPolitics() {
    var box = $('#block-politics');
    if (!box) return;
    var list = NEWS.articlesBySection('politics');
    box.innerHTML =
      '<div class="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">' +
        list.slice(0, 3).map(function (a, index) {
          var s = sectionOf(a);
          return '<a href="' + Store.articleHref(a.id) + '" class="group border-t-2 border-ink pt-3.5 ' + secClass(a.sectionId) + '">' +
            '<span class="nw-numbered__num">0' + (index + 1) + '</span>' +
            '<span class="nw-section-chip mt-1">' + esc(Store.sectionName(s)) + '</span>' +
            '<h3 class="nw-card__title mt-1.5 text-[19px] ' + (isBn() ? 'nw-bn' : '') + '">' + esc(title(a)) + '</h3>' +
            '<p class="mt-2 line-clamp-3 text-[12.5px] leading-relaxed text-muted">' + esc(subtitle(a)) + '</p>' +
            '<span class="nw-meta mt-2.5"><span>' + esc(I18N.ago(a.publishedAt)) + '</span><span class="nw-meta__dot"></span><span>' + esc(I18N.number(a.readMinutes)) + ' ' + esc(I18N.t('front.readTime')) + '</span></span>' +
          '</a>';
        }).join('') +
      '</div>' +
      '<div class="mt-6 grid gap-x-8 sm:grid-cols-2">' +
        list.slice(3, 5).map(function (a) { return listRow(a); }).join('') +
      '</div>';
  }

  function renderEconomy() {
    var box = $('#block-economy');
    if (!box) return;
    var list = NEWS.articlesBySection('economy');
    var stats = isBn()
      ? [['৯.১%', 'মুদ্রাস্ফীতি'], ['+৭.৮%', 'রপ্তানি প্রবৃদ্ধি'], ['২৬০ কোটি', 'অক্টোবরের রেমিট্যান্স']]
      : [['9.1%', 'Inflation'], ['+7.8%', 'Export growth'], ['$2.6b', 'October remittance']];

    box.innerHTML =
      '<div class="mb-6 grid grid-cols-3 divide-x divide-line border-y border-line">' +
        stats.map(function (stat) {
          return '<div class="px-3 py-3 first:pl-0 last:pr-0 sm:px-5">' +
            '<p class="font-display text-[clamp(1.15rem,2vw,1.55rem)] font-semibold leading-none">' + esc(stat[0]) + '</p>' +
            '<p class="mt-1 text-[9.5px] uppercase tracking-[0.12em] text-muted">' + esc(stat[1]) + '</p>' +
          '</div>';
        }).join('') +
      '</div>' +
      '<div class="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">' +
        list.slice(0, 4).map(function (a) { return smallCard(a, 560); }).join('') +
      '</div>';
  }

  function renderInternational() {
    var box = $('#block-international');
    if (!box) return;
    var list = NEWS.articlesBySection('international');
    var main = list[0];
    var rest = list.slice(1);
    box.innerHTML =
      '<div class="nw-card--overlay nw-card group ' + secClass(main.sectionId) + '">' +
        '<a href="' + Store.articleHref(main.id) + '" class="block">' +
          '<div class="nw-card__media">' +
            '<img src="' + esc(image(main.cover, 900)) + '" alt="' + esc(main.caption || title(main)) + '" width="700" height="525" loading="lazy" data-fade' + fallbackAttr() + '>' +
            '<span class="nw-card__shade"></span>' +
            '<span class="nw-card__overlay-copy">' +
              '<span class="nw-kicker !text-white/90">' + esc(Store.sectionName(sectionOf(main))) + '</span>' +
              '<span class="nw-card__title mt-1.5 block text-[clamp(1.35rem,2.6vw,1.9rem)] ' + (isBn() ? 'nw-bn' : '') + '">' + esc(title(main)) + '</span>' +
              '<span class="nw-card__sub mt-2 block line-clamp-2">' + esc(subtitle(main)) + '</span>' +
            '</span>' +
          '</div>' +
        '</a>' +
      '</div>' +
      '<div class="mt-5 grid gap-5 sm:grid-cols-2">' +
        rest.slice(0, 2).map(function (a) { return smallCard(a, 480); }).join('') +
      '</div>' +
      '<div class="mt-4 nw-list">' +
        rest.slice(2).map(function (a) { return listRow(a); }).join('') +
      '</div>';
  }

  function renderSports() {
    var box = $('#block-sports');
    if (!box) return;
    var list = NEWS.articlesBySection('sports');
    var main = list[0];
    box.innerHTML =
      '<a href="' + Store.articleHref(main.id) + '" class="group block ' + secClass(main.sectionId) + '">' +
        '<div class="nw-card__media">' +
          '<img src="' + esc(image(main.cover, 800)) + '" alt="' + esc(main.caption || title(main)) + '" width="680" height="425" loading="lazy" data-fade' + fallbackAttr() + '>' +
          '<span class="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-sm bg-primary px-2 py-1 text-[8.5px] font-extrabold uppercase tracking-[0.12em] text-on-primary"><i data-lucide="radio" class="h-3 w-3"></i>' + esc(I18N.t('hero.live')) + '</span>' +
        '</div>' +
        '<h3 class="nw-card__title mt-3 text-[clamp(1.25rem,2.2vw,1.65rem)] ' + (isBn() ? 'nw-bn' : '') + '">' + esc(title(main)) + '</h3>' +
      '</a>' +
      '<div class="mt-2">' + metaLine(main) + '</div>' +
      '<div class="mt-4 nw-list">' +
        list.slice(1).map(function (a) { return listRow(a, true); }).join('') +
      '</div>';
  }

  function renderEntertainment() {
    var box = $('#block-entertainment');
    if (!box) return;
    var list = NEWS.articlesBySection('entertainment');
    box.innerHTML =
      '<div class="nw-rail">' +
        list.map(function (a) {
          return '<article class="nw-rail__item nw-card group ' + secClass(a.sectionId) + '">' +
            '<a href="' + Store.articleHref(a.id) + '" class="block">' +
              '<div class="nw-card__media">' +
                '<img src="' + esc(image(a.cover, 640)) + '" alt="' + esc(a.caption || title(a)) + '" width="560" height="350" loading="lazy" data-fade' + fallbackAttr() + '>' +
              '</div>' +
              '<div class="mt-3">' +
                '<span class="nw-kicker">' + esc(Store.sectionName(sectionOf(a))) + '</span>' +
                '<h3 class="nw-card__title mt-1 text-[17px] ' + (isBn() ? 'nw-bn' : '') + '">' + esc(title(a)) + '</h3>' +
              '</div>' +
            '</a>' +
            metaLine(a, { className: 'mt-2' }) +
          '</article>';
        }).join('') +
      '</div>';
  }

  function renderTechnology() {
    var box = $('#block-technology');
    if (!box) return;
    var list = NEWS.articlesBySection('technology');
    var main = list[0];
    box.innerHTML =
      '<div class="grid gap-7 md:grid-cols-[0.85fr_1.15fr]">' +
        bigCard(main) +
        '<div class="grid content-start gap-0">' +
          list.slice(1).map(function (a, index) {
            var s = sectionOf(a);
            return '<a href="' + Store.articleHref(a.id) + '" class="group grid grid-cols-[38px_minmax(0,1fr)] gap-3 border-b border-line py-3.5 first:border-t ' + secClass(a.sectionId) + '">' +
              '<span class="grid h-9 w-9 place-items-center rounded-full border border-line bg-surface-2 text-[rgb(var(--section-rgb))]">' +
                '<i data-lucide="' + (index === 0 ? 'cpu' : index === 1 ? 'smartphone' : index === 2 ? 'wifi' : 'laptop') + '" class="h-4 w-4"></i>' +
              '</span>' +
              '<span>' +
                '<span class="nw-section-chip">' + esc(Store.sectionName(s)) + '</span>' +
                '<span class="nw-list__title mt-0.5 block ' + (isBn() ? 'nw-bn' : '') + '">' + esc(title(a)) + '</span>' +
                '<span class="nw-meta mt-1"><span>' + esc(I18N.ago(a.publishedAt)) + '</span><span class="nw-meta__dot"></span><span>' + esc(I18N.number(a.readMinutes)) + ' ' + esc(I18N.t('front.readTime')) + '</span></span>' +
              '</span>' +
            '</a>';
          }).join('') +
        '</div>' +
      '</div>';
  }

  function renderOpinion() {
    var box = $('#block-opinion');
    if (!box) return;
    var list = NEWS.articlesBySection('opinion');
    box.innerHTML =
      '<div class="grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">' +
        list.map(function (a) {
          var author = authorOf(a);
          return '<a href="' + Store.articleHref(a.id) + '" class="nw-opinion__card group">' +
            '<img class="nw-opinion__avatar" src="' + esc(author.photo) + '" alt="' + esc(isBn() ? author.nameBn : author.name) + '" width="46" height="46" loading="lazy"' + avatarFallbackAttr() + '>' +
            '<span>' +
              '<span class="nw-section-chip">' + esc(Store.sectionName(sectionOf(a))) + '</span>' +
              '<span class="nw-opinion__quote mt-1.5 block ' + (isBn() ? 'nw-bn' : '') + '">' + esc(title(a)) + '</span>' +
              '<span class="nw-opinion__name block">' + esc(isBn() ? author.nameBn : author.name) + ' · ' + esc(isBn() ? author.roleBn : author.role) + '</span>' +
            '</span>' +
          '</a>';
        }).join('') +
      '</div>';
  }

  /* ======================================================================
     SIDEBAR
     ====================================================================== */
  function renderMostRead() {
    var box = $('#mostread-list');
    if (!box) return;
    box.innerHTML = NEWS.mostRead().slice(0, 5).map(function (a, index) {
      return '<a href="' + Store.articleHref(a.id) + '" class="nw-mostread__item group ' + secClass(a.sectionId) + '">' +
        '<span class="nw-mostread__num">' + (index + 1) + '</span>' +
        '<span>' +
          '<span class="nw-mostread__title block ' + (isBn() ? 'nw-bn' : '') + '">' + esc(title(a)) + '</span>' +
          '<span class="mt-1 block text-[10px] text-muted">' + esc(I18N.number(a.views)) + ' ' + esc(I18N.t('article.views')) + '</span>' +
        '</span>' +
      '</a>';
    }).join('');
  }

  function renderLatestRail() {
    var box = $('#latest-list');
    if (!box) return;
    box.innerHTML = NEWS.latest().slice(0, 5).map(function (a) {
      return '<a href="' + Store.articleHref(a.id) + '" class="block border-b border-line py-3 last:border-0 group ' + secClass(a.sectionId) + '">' +
        '<span class="nw-section-chip">' + esc(Store.sectionName(sectionOf(a))) + '</span>' +
        '<span class="mt-1 block text-[13.5px] font-semibold leading-snug transition group-hover:text-primary ' + (isBn() ? 'nw-bn' : '') + '">' + esc(title(a)) + '</span>' +
        '<span class="mt-1 block text-[10.5px] text-muted">' + esc(I18N.ago(a.publishedAt)) + '</span>' +
      '</a>';
    }).join('');
  }

  function renderSidebarOpinion() {
    var box = $('#sidebar-opinion');
    if (!box) return;
    box.innerHTML = NEWS.articlesBySection('opinion').slice(0, 3).map(function (a) {
      var author = authorOf(a);
      return '<a href="' + Store.articleHref(a.id) + '" class="group flex gap-2.5 border-b border-line py-3 last:border-0">' +
        '<img class="nw-avatar" src="' + esc(author.photo) + '" alt="' + esc(isBn() ? author.nameBn : author.name) + '" width="28" height="28" loading="lazy"' + avatarFallbackAttr() + '>' +
        '<span class="min-w-0">' +
          '<span class="block text-[12.5px] font-semibold leading-snug transition group-hover:text-primary ' + (isBn() ? 'nw-bn' : '') + '">' + esc(title(a)) + '</span>' +
          '<span class="mt-1 block text-[10px] text-muted">' + esc(isBn() ? author.nameBn : author.name) + '</span>' +
        '</span>' +
      '</a>';
    }).join('');
  }

  /* ======================================================================
     VIDEOS
     ====================================================================== */
  function renderVideos() {
    var box = $('#video-grid');
    if (!box) return;
    box.innerHTML = NEWS.videos.map(function (v) {
      return '<button type="button" class="nw-video-card group text-left" data-video="' + esc(v.id) + '" aria-label="' + esc(isBn() ? v.titleBn : v.title) + '">' +
        '<img src="' + esc(v.thumb) + '" alt="' + esc(isBn() ? v.captionBn : v.caption) + '" width="480" height="300" loading="lazy" data-fade' + fallbackAttr() + '>' +
        '<span class="nw-video-card__shade"></span>' +
        '<span class="nw-video-card__play"><i data-lucide="play" class="ml-0.5 h-5 w-5 fill-current"></i></span>' +
        '<span class="nw-video-card__body">' +
          '<span class="nw-video-card__title block ' + (isBn() ? 'nw-bn' : '') + '">' + esc(isBn() ? v.titleBn : v.title) + '</span>' +
          '<span class="nw-video-card__meta block">' + esc(v.duration) + ' · ' + esc(v.credit) + '</span>' +
        '</span>' +
      '</button>';
    }).join('');
  }

  function setupVideo() {
    var dialog = $('#video-dialog');
    var player = $('#video-player');
    if (!dialog || !player) return;
    var titleEl = $('#video-title');
    var captionEl = $('#video-caption');

    function closeVideo() {
      if (dialog.open) dialog.close();
    }

    document.addEventListener('click', function (event) {
      var trigger = event.target.closest('[data-video]');
      if (trigger) {
        var video = NEWS.videos.filter(function (v) { return v.id === trigger.getAttribute('data-video'); })[0];
        if (!video) return;
        player.src = video.src;
        player.poster = video.thumb;
        titleEl.textContent = isBn() ? video.titleBn : video.title;
        captionEl.textContent = (isBn() ? video.captionBn : video.caption) + ' · ' + video.credit;
        if (typeof dialog.showModal === 'function') dialog.showModal();
        else dialog.setAttribute('open', '');
        document.body.classList.add('nw-locked');
        player.play().catch(function () {});
        return;
      }
      if (event.target.closest('[data-video-close]')) {
        event.preventDefault();
        closeVideo();
      }
    });

    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) closeVideo();
    });

    dialog.addEventListener('close', function () {
      document.body.classList.remove('nw-locked');
      player.pause();
      player.removeAttribute('src');
      player.load();
    });
  }

  /* ======================================================================
     PHOTO RAIL
     ====================================================================== */
  function renderPhotos() {
    var rail = $('#photo-rail');
    if (!rail) return;
    rail.innerHTML = NEWS.photos.map(function (photo) {
      return '<figure class="nw-rail__item nw-photo-card">' +
        '<img src="' + esc(image(photo.cover, 900)) + '" alt="' + esc(isBn() ? photo.captionBn : photo.caption) + '" width="480" height="564" loading="lazy" data-fade' + fallbackAttr() + '>' +
        '<span class="nw-photo-card__shade"></span>' +
        '<figcaption class="nw-photo-card__body">' +
          '<span class="nw-photo-card__title block ' + (isBn() ? 'nw-bn' : '') + '">' + esc(isBn() ? photo.titleBn : photo.title) + '</span>' +
          '<span class="nw-photo-card__caption block">' + esc(isBn() ? photo.captionBn : photo.caption) + '</span>' +
          '<span class="mt-2 block text-[9px] uppercase tracking-[0.12em] text-[rgba(247,244,236,0.68)]">' + esc(photo.credit) + '</span>' +
        '</figcaption>' +
      '</figure>';
    }).join('');

    $$('[data-rail]').forEach(function (button) {
      button.onclick = function () {
        var amount = Math.max(280, rail.clientWidth * 0.72);
        rail.scrollBy({ left: button.getAttribute('data-rail') === 'next' ? amount : -amount, behavior: reduced ? 'auto' : 'smooth' });
      };
    });
  }

  /* ======================================================================
     TABS + NEWSLETTER
     ====================================================================== */
  function setupTabs() {
    var tabs = $$('[data-tab]');
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var name = tab.getAttribute('data-tab');
        tabs.forEach(function (other) {
          var active = other === tab;
          other.classList.toggle('is-active', active);
          other.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        $$('.nw-tabpanel').forEach(function (panel) {
          panel.classList.toggle('is-active', panel.id === 'tab-' + name);
        });
      });
    });
  }

  function setupNewsletter() {
    var form = $('#newsletter-form');
    if (!form) return;
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var input = $('#newsletter-email');
      var msg = $('#newsletter-msg');
      var email = input.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        msg.textContent = I18N.t('toast.emailInvalid');
        msg.className = 'mt-2 min-h-[16px] text-[11px] text-[#ffb4b4]';
        input.focus();
        return;
      }
      var list = Store.read(CONFIG.storageKeys.newsletter, []);
      if (!Array.isArray(list)) list = [];
      if (list.indexOf(email) === -1) list.unshift(email);
      Store.write(CONFIG.storageKeys.newsletter, list.slice(0, 25));
      msg.textContent = I18N.t('front.newsletterSuccess');
      msg.className = 'mt-2 min-h-[16px] text-[11px] text-[#86efac]';
      form.reset();
      Store.toast(I18N.t('toast.subscribed'));
    });
  }

  /* ======================================================================
     RENDER + LANGUAGE
     ====================================================================== */
  function renderAll() {
    renderTicker();
    renderLead();
    renderBlockTitles();
    renderNational();
    renderPolitics();
    renderEconomy();
    renderInternational();
    renderSports();
    renderEntertainment();
    renderTechnology();
    renderOpinion();
    renderMostRead();
    renderLatestRail();
    renderSidebarOpinion();
    renderVideos();
    renderPhotos();

    if (window.lucide) lucide.createIcons();
    Store.initImages();
    Store.initReveal();
  }

  function boot() {
    setupTabs();
    setupNewsletter();
    setupVideo();
    renderAll();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.addEventListener('nw:lang', function () {
    renderAll();
  });

  window.addEventListener('nw:bookmarks', function () {
    if (window.lucide) lucide.createIcons();
  });
})();
