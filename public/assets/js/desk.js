/* ==========================================================================
   YOUR NEWS — news desk
   Three forms (tip, correction, advertising), validation, saved contacts,
   a WhatsApp handover with a reference ID, and a local submission history.
   Nothing is sent until the reader presses send inside WhatsApp.
   ========================================================================== */

(function () {
  'use strict';

  var KEYS = CONFIG.storageKeys;
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lastForm = null;
  var lastType = 'tip';

  function $(selector, root) { return (root || document).querySelector(selector); }
  function $$(selector, root) { return Array.prototype.slice.call((root || document).querySelectorAll(selector)); }
  function esc(v) { return Store.esc(v); }
  function val(id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; }
  function isBn() { return I18N.lang === 'bn'; }
  function digits(v) { return String(v || '').replace(/\D/g, ''); }
  function validPhone(v) { var d = digits(v); return d.length >= 11 && d.length <= 15; }
  function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); }
  function pad(n) { return String(n).padStart(2, '0'); }

  /* ---------------------------------------------------------------------
     Storage
     --------------------------------------------------------------------- */
  var profile = Store.read(KEYS.profile, {});
  if (!profile || typeof profile !== 'object' || Array.isArray(profile)) profile = {};

  var contacts = Store.read(KEYS.contacts, []);
  if (!Array.isArray(contacts)) contacts = [];
  contacts = contacts.filter(function (c) { return c && (c.phone || c.email); }).slice(0, 6);

  var submissions = Store.read(KEYS.submissions, []);
  if (!Array.isArray(submissions)) submissions = [];

  /* ---------------------------------------------------------------------
     Helpers
     --------------------------------------------------------------------- */
  function reference() {
    var d = new Date();
    var date = String(d.getFullYear()).slice(-2) + pad(d.getMonth() + 1) + pad(d.getDate());
    var alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    var code = '';
    for (var i = 0; i < 4; i += 1) {
      code += alphabet.charAt(Math.floor(Math.random() * alphabet.length));
    }
    return CONFIG.refPrefix + '-' + date + '-' + code;
  }

  function bdGroup(value) {
    var s = String(value || '').replace(/\D/g, '');
    if (!s) return '';
    if (s.length <= 3) return s;
    var last = s.slice(-3);
    var rest = s.slice(0, -3);
    return rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + last;
  }

  function stamp() {
    return new Date().toLocaleString('en-GB', {
      day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  }

  function shortDate(value) {
    if (!value) return '';
    var d = new Date(value + 'T00:00:00');
    if (isNaN(d.getTime())) return value;
    return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  function dateRange(start, end) {
    if (start && end) return shortDate(start) + ' – ' + shortDate(end);
    return shortDate(start) || shortDate(end);
  }

  function waURL(message) {
    var text = message;
    if (text.length > 1750) text = text.slice(0, 1747) + '…';
    return 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + encodeURIComponent(text);
  }

  function typeLabel(type) {
    return I18N.t(type === 'correction' ? 'desk.tabCorrection' : type === 'advertise' ? 'desk.tabAdvertise' : 'desk.tabTip');
  }

  /* ---------------------------------------------------------------------
     Validation
     --------------------------------------------------------------------- */
  function clearErrors(form) {
    form.querySelectorAll('.is-invalid').forEach(function (el) {
      el.classList.remove('is-invalid');
      el.removeAttribute('aria-invalid');
    });
    var box = form.querySelector('[role="alert"]');
    if (box) {
      box.classList.add('hidden');
      box.innerHTML = '';
    }
  }

  function showErrors(form, errors) {
    errors.forEach(function (error) {
      if (!error.field) return;
      error.field.classList.add('is-invalid');
      error.field.setAttribute('aria-invalid', 'true');
    });
    var box = form.querySelector('[role="alert"]');
    if (box) {
      box.innerHTML = '<strong class="block font-semibold">' + esc(I18N.t('desk.errorSummary')) + '</strong>' +
        '<ul class="mt-1 list-disc space-y-0.5 pl-4">' +
          errors.map(function (error) { return '<li>' + esc(error.message) + '</li>'; }).join('') +
        '</ul>';
      box.classList.remove('hidden');
      try { box.scrollIntoView({ block: 'center', behavior: reduced ? 'auto' : 'smooth' }); } catch (err) {}
    }
    if (errors[0] && errors[0].field) {
      window.setTimeout(function () { errors[0].field.focus({ preventScroll: true }); }, 260);
    }
    Store.toast(I18N.t('desk.errorSummary'));
  }

  /* ---------------------------------------------------------------------
     Saved contacts + prefill
     --------------------------------------------------------------------- */
  function setValue(id, value) {
    var el = document.getElementById(id);
    if (el && value) el.value = value;
  }

  function setIfEmpty(id, value) {
    var el = document.getElementById(id);
    if (el && value && !el.value) el.value = value;
  }

  function prefill() {
    if (!profile) return;
    setIfEmpty('tip-name', profile.name);
    setIfEmpty('corr-name', profile.name);
    setIfEmpty('ad-contactName', profile.name);
    setIfEmpty('tip-phone', profile.phone);
    setIfEmpty('corr-phone', profile.phone);
    setIfEmpty('ad-phone', profile.phone);
    setIfEmpty('corr-email', profile.email);
    setIfEmpty('ad-email', profile.email);
    setIfEmpty('ad-company', profile.company);
  }

  function fillContact(contact) {
    var name = contact.name || contact.company || '';
    if (name) {
      setValue('tip-name', name);
      setValue('corr-name', name);
      setValue('ad-contactName', name);
    }
    if (contact.company) setValue('ad-company', contact.company);
    if (contact.phone) {
      setValue('tip-phone', contact.phone);
      setValue('corr-phone', contact.phone);
      setValue('ad-phone', contact.phone);
    }
    if (contact.email) {
      setValue('corr-email', contact.email);
      setValue('ad-email', contact.email);
    }
    Store.toast(I18N.t('desk.autoFilled'));
  }

  function renderSaved() {
    var wrap = $('#saved-wrap');
    var list = $('#saved-list');
    if (!wrap || !list) return;

    if (!contacts.length) {
      wrap.classList.add('hidden');
      list.innerHTML = '';
      return;
    }

    wrap.classList.remove('hidden');
    list.innerHTML = contacts.map(function (contact, index) {
      var bits = [contact.phone, contact.email].filter(Boolean).join(' · ');
      return '<div class="relative">' +
        '<button type="button" data-use-contact="' + index + '" class="nw-pick w-full !pr-9">' +
          '<strong>' + esc(contact.company || contact.name || (isBn() ? 'সংরক্ষিত যোগাযোগ' : 'Saved contact')) + '</strong>' +
          '<span>' + esc(bits || (isBn() ? 'কোনো নম্বর নেই' : 'No number saved')) + '</span>' +
        '</button>' +
        '<button type="button" data-drop-contact="' + index + '" class="absolute right-1.5 top-1.5 grid h-7 w-7 place-items-center rounded-full text-muted transition hover:bg-surface-2 hover:text-primary" aria-label="' + esc(isBn() ? 'যোগাযোগ মুছুন' : 'Remove contact') + '">' +
          '<i data-lucide="x" class="h-3.5 w-3.5"></i>' +
        '</button>' +
      '</div>';
    }).join('');
    if (window.lucide) lucide.createIcons();
  }

  function remember(data) {
    var name = data.name || data.contactName || '';
    var phone = data.phone || '';
    var email = data.email || '';
    var company = data.company || '';

    profile = Object.assign({}, profile, {
      name: name || profile.name || '',
      phone: phone || profile.phone || '',
      email: email || profile.email || '',
      company: company || profile.company || ''
    });
    Store.write(KEYS.profile, profile);

    var key = digits(phone) || String(email).toLowerCase();
    if (!key) return;

    contacts = contacts.filter(function (c) {
      return (digits(c.phone) || String(c.email || '').toLowerCase()) !== key;
    });
    contacts.unshift({ name: name, phone: phone, email: email, company: company });
    contacts = contacts.slice(0, 6);
    Store.write(KEYS.contacts, contacts);
    renderSaved();
    Store.toast(I18N.t('desk.savedToast'));
  }

  /* ---------------------------------------------------------------------
     Message builders
     --------------------------------------------------------------------- */
  function tipMessage(data, ref) {
    var lines = [];
    lines.push('📰 NEWS TIP — Ref: ' + ref);
    var who = data.anonymous ? '👤 Anonymous' : '👤 ' + (data.name || 'Name not given');
    lines.push(who + (data.phone ? ' · 📞 ' + data.phone : ''));
    if (data.location) lines.push('📍 Location: ' + data.location);
    if (data.when) lines.push('🕒 When: ' + data.when);
    if (data.what) lines.push('📝 What happened: ' + data.what);
    if (data.media) lines.push('📷 Photos/videos: will send on WhatsApp');
    if (data.consent) lines.push('✅ Consent to be contacted: yes');
    lines.push('Time: ' + stamp());
    return lines.join('\n');
  }

  function correctionMessage(data, ref) {
    var lines = [];
    lines.push('🛠 CORRECTION REQUEST — Ref: ' + ref);
    if (data.article) lines.push('📰 Story: ' + data.article);
    if (data.wrong) lines.push('❌ What is wrong: ' + data.wrong);
    if (data.correct) lines.push('✅ Correct information: ' + data.correct);
    if (data.source) lines.push('🔗 Source: ' + data.source);
    var who = [];
    if (data.name) who.push('👤 ' + data.name);
    if (data.phone) who.push('📞 ' + data.phone);
    if (who.length) lines.push(who.join(' · '));
    lines.push('Time: ' + stamp());
    return lines.join('\n');
  }

  function advertiseMessage(data, ref) {
    var lines = [];
    lines.push('📣 ADVERTISING ENQUIRY — Ref: ' + ref);
    if (data.company) lines.push('🏢 Company: ' + data.company);
    var who = [];
    if (data.contactName) who.push('👤 ' + data.contactName);
    if (data.phone) who.push('📞 ' + data.phone);
    if (data.email) who.push('✉️ ' + data.email);
    if (who.length) lines.push(who.join(' · '));
    if (data.adType) lines.push('📐 Ad type: ' + data.adType);
    var range = dateRange(data.start, data.end);
    if (range) lines.push('🗓 Dates: ' + range);
    if (data.budget) lines.push('💰 Budget: ৳' + bdGroup(data.budget));
    if (data.note) lines.push('📝 Note: ' + data.note);
    lines.push('Time: ' + stamp());
    return lines.join('\n');
  }

  /* ---------------------------------------------------------------------
     Success + history
     --------------------------------------------------------------------- */
  function saveSubmission(entry) {
    submissions = submissions.filter(function (item) { return item && item.id; });
    submissions.unshift(entry);
    submissions = submissions.slice(0, 20);
    Store.write(KEYS.submissions, submissions);
    renderHistory();
  }

  function commit(type, form, ref, message) {
    var url = waURL(message);
    saveSubmission({ id: ref, type: type, at: new Date().toISOString(), url: url });

    var win = null;
    try { win = window.open(url, '_blank'); } catch (err) {}
    if (win) { try { win.opener = null; } catch (err) {} }

    lastForm = form;
    lastType = type;

    var success = document.getElementById('desk-success');
    var tabs = document.getElementById('desk-tabs');
    var panels = document.getElementById('desk-panels');
    if (tabs) tabs.hidden = true;
    if (panels) panels.hidden = true;
    if (success) {
      success.classList.add('is-on');
      success.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }

    var title = document.getElementById('success-title');
    var text = document.getElementById('success-text');
    var refEl = document.getElementById('success-ref');
    var link = document.getElementById('success-wa');
    if (title) title.textContent = I18N.t('desk.successTitle');
    if (text) text.textContent = I18N.t('desk.successText');
    if (refEl) refEl.textContent = ref;
    if (link) {
      link.href = url;
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener');
      window.setTimeout(function () { link.focus({ preventScroll: true }); }, 350);
    }
    if (window.lucide) lucide.createIcons();
    Store.toast(win ? I18N.t('desk.successTitle') : I18N.t('desk.savedToast'));
  }

  function renderHistory() {
    var box = document.getElementById('history-list');
    var clear = document.getElementById('clear-history');
    if (!box) return;

    var list = submissions.filter(function (item) {
      return item && item.id && item.at;
    }).slice(0, 20);

    if (!list.length) {
      box.innerHTML = '<div class="flex items-center gap-3 rounded-[8px] border border-dashed border-line bg-surface-2/40 px-4 py-5">' +
        '<span class="grid h-9 w-9 place-items-center rounded-full bg-surface text-muted"><i data-lucide="inbox" class="h-4 w-4"></i></span>' +
        '<p class="text-[12px] text-muted">' + esc(I18N.t('desk.historyEmpty')) + '</p>' +
      '</div>';
      if (clear) clear.classList.add('hidden');
      if (window.lucide) lucide.createIcons();
      return;
    }

    if (clear) clear.classList.remove('hidden');
    box.innerHTML = '<div class="rounded-[8px] border border-line bg-surface px-4">' +
      list.map(function (item) {
        return '<div class="nw-hist">' +
          '<div class="min-w-0">' +
            '<p class="truncate text-[12px] font-semibold">' + esc(typeLabel(item.type)) + '</p>' +
            '<p class="mt-0.5 truncate text-[10.5px] text-muted"><code class="font-semibold text-primary">' + esc(item.id) + '</code> · ' + esc(I18N.date(item.at, 'long')) + ' · ' + esc(I18N.time(item.at)) + '</p>' +
          '</div>' +
          (item.url ? '<a href="' + esc(item.url) + '" target="_blank" rel="noopener" class="inline-flex shrink-0 items-center gap-1 text-[10px] font-bold uppercase tracking-[0.1em] text-muted transition hover:text-primary"><span>WhatsApp</span><i data-lucide="arrow-up-right" class="h-3.5 w-3.5"></i></a>' : '') +
        '</div>';
      }).join('') +
    '</div>';
    if (window.lucide) lucide.createIcons();
  }

  /* ---------------------------------------------------------------------
     Tabs
     --------------------------------------------------------------------- */
  function activateTab(name, updateHash) {
    var valid = ['tip', 'correction', 'advertise'];
    name = valid.indexOf(name) > -1 ? name : 'tip';
    var buttons = $$('[data-desk-tab]');
    buttons.forEach(function (button) {
      var active = button.getAttribute('data-desk-tab') === name;
      button.setAttribute('aria-selected', active ? 'true' : 'false');
      button.setAttribute('tabindex', active ? '0' : '-1');
    });
    ['tip', 'correction', 'advertise'].forEach(function (key) {
      var panel = document.getElementById('panel-' + key);
      if (panel) panel.classList.toggle('hidden', key !== name);
    });
    lastType = name;
    if (updateHash) {
      try { window.history.replaceState(null, '', '#' + name); } catch (err) {}
    }
  }

  function bindTabs() {
    var buttons = $$('[data-desk-tab]');
    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        activateTab(button.getAttribute('data-desk-tab'), true);
      });
      button.addEventListener('keydown', function (event) {
        var index = buttons.indexOf(button);
        var next = null;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = buttons[(index + 1) % buttons.length];
        else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = buttons[(index - 1 + buttons.length) % buttons.length];
        else if (event.key === 'Home') next = buttons[0];
        else if (event.key === 'End') next = buttons[buttons.length - 1];
        if (next) {
          event.preventDefault();
          next.focus();
          activateTab(next.getAttribute('data-desk-tab'), true);
        }
      });
    });
  }

  /* ---------------------------------------------------------------------
     Form wiring
     --------------------------------------------------------------------- */
  function bindFormCleanup(form) {
    form.addEventListener('input', function (event) {
      if (event.target.matches('.nw-input, .nw-textarea, .nw-select')) {
        event.target.classList.remove('is-invalid');
        event.target.removeAttribute('aria-invalid');
        if (!form.querySelector('.is-invalid')) {
          var box = form.querySelector('[role="alert"]');
          if (box) box.classList.add('hidden');
        }
      }
    });
  }

  function bindTip() {
    var form = document.getElementById('form-tip');
    if (!form) return;
    var anonymous = document.getElementById('tip-anonymous');
    var nameInput = document.getElementById('tip-name');
    if (anonymous && nameInput) {
      anonymous.addEventListener('change', function () {
        nameInput.disabled = anonymous.checked;
        if (anonymous.checked) nameInput.value = '';
      });
    }

    bindFormCleanup(form);
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      clearErrors(form);
      var data = {
        name: val('tip-name'),
        phone: val('tip-phone'),
        anonymous: !!(anonymous && anonymous.checked),
        location: val('tip-location'),
        when: val('tip-when'),
        what: val('tip-what'),
        media: !!($('#tip-media') && $('#tip-media').checked),
        consent: !!($('#tip-consent') && $('#tip-consent').checked),
        save: !!($('#tip-save') && $('#tip-save').checked)
      };
      var errors = [];
      if (!data.phone) errors.push({ field: document.getElementById('tip-phone'), message: I18N.t('desk.phoneRequired') });
      else if (!validPhone(data.phone)) errors.push({ field: document.getElementById('tip-phone'), message: I18N.t('desk.errPhone') });
      if (!data.location) errors.push({ field: document.getElementById('tip-location'), message: I18N.t('desk.errLocation') });
      if (!data.when) errors.push({ field: document.getElementById('tip-when'), message: I18N.t('desk.errWhen') });
      if (!data.what || data.what.length < 8) errors.push({ field: document.getElementById('tip-what'), message: I18N.t('desk.errWhat') });
      if (errors.length) { showErrors(form, errors); return; }

      var ref = reference();
      var message = tipMessage(data, ref);
      if (data.save) remember({ name: data.anonymous ? '' : data.name, phone: data.phone });
      commit('tip', form, ref, message);
    });
  }

  function bindCorrection() {
    var form = document.getElementById('form-correction');
    if (!form) return;
    bindFormCleanup(form);
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      clearErrors(form);
      var data = {
        article: val('corr-article'),
        wrong: val('corr-wrong'),
        correct: val('corr-correct'),
        source: val('corr-source'),
        name: val('corr-name'),
        phone: val('corr-phone'),
        save: !!($('#corr-save') && $('#corr-save').checked)
      };
      var errors = [];
      if (!data.article) errors.push({ field: document.getElementById('corr-article'), message: I18N.t('desk.errArticle') });
      if (!data.wrong || data.wrong.length < 5) errors.push({ field: document.getElementById('corr-wrong'), message: I18N.t('desk.errWrong') });
      if (!data.correct || data.correct.length < 5) errors.push({ field: document.getElementById('corr-correct'), message: I18N.t('desk.errCorrect') });
      if (data.phone && !validPhone(data.phone)) errors.push({ field: document.getElementById('corr-phone'), message: I18N.t('desk.errPhone') });
      if (errors.length) { showErrors(form, errors); return; }

      var ref = reference();
      var message = correctionMessage(data, ref);
      if (data.save) remember({ name: data.name, phone: data.phone, email: '' });
      commit('correction', form, ref, message);
    });
  }

  function bindAdvertise() {
    var form = document.getElementById('form-advertise');
    if (!form) return;
    bindFormCleanup(form);
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      clearErrors(form);
      var data = {
        company: val('ad-company'),
        contactName: val('ad-contactName'),
        phone: val('ad-phone'),
        email: val('ad-email'),
        adType: val('ad-type'),
        budget: val('ad-budget'),
        start: val('ad-start'),
        end: val('ad-end'),
        note: val('ad-note'),
        save: !!($('#ad-save') && $('#ad-save').checked)
      };
      var errors = [];
      if (!data.company) errors.push({ field: document.getElementById('ad-company'), message: I18N.t('desk.errCompany') });
      if (!data.contactName) errors.push({ field: document.getElementById('ad-contactName'), message: I18N.t('desk.errContact') });
      if (!data.phone && !data.email) errors.push({ field: document.getElementById('ad-phone'), message: I18N.t('desk.errContactMethod') });
      if (data.phone && !validPhone(data.phone)) errors.push({ field: document.getElementById('ad-phone'), message: I18N.t('desk.errPhone') });
      if (data.email && !validEmail(data.email)) errors.push({ field: document.getElementById('ad-email'), message: I18N.t('desk.errEmail') });
      if (!data.adType) errors.push({ field: document.getElementById('ad-type'), message: I18N.t('desk.errAdType') });
      if (!digits(data.budget) || Number(digits(data.budget)) <= 0) errors.push({ field: document.getElementById('ad-budget'), message: I18N.t('desk.errBudget') });
      if (!data.start || !data.end) errors.push({ field: document.getElementById('ad-start'), message: I18N.t('desk.errDates') });
      else if (data.end < data.start) errors.push({ field: document.getElementById('ad-end'), message: I18N.t('desk.errDates') });
      if (errors.length) { showErrors(form, errors); return; }

      var ref = reference();
      var message = advertiseMessage(data, ref);
      if (data.save) remember({ name: data.contactName, phone: data.phone, email: data.email, company: data.company });
      commit('advertise', form, ref, message);
    });
  }

  /* ---------------------------------------------------------------------
     Saved contacts events + success continue
     --------------------------------------------------------------------- */
  function bindEvents() {
    document.addEventListener('click', function (event) {
      var use = event.target.closest('[data-use-contact]');
      if (use) {
        var contact = contacts[Number(use.getAttribute('data-use-contact'))];
        if (contact) fillContact(contact);
        return;
      }
      var drop = event.target.closest('[data-drop-contact]');
      if (drop) {
        contacts.splice(Number(drop.getAttribute('data-drop-contact')), 1);
        Store.write(KEYS.contacts, contacts);
        renderSaved();
        return;
      }
    });

    var clearSaved = document.getElementById('clear-saved');
    if (clearSaved) {
      clearSaved.addEventListener('click', function () {
        profile = {};
        contacts = [];
        Store.write(KEYS.profile, {});
        Store.write(KEYS.contacts, []);
        renderSaved();
        Store.toast(I18N.t('desk.clearedToast'));
      });
    }

    var clearHistory = document.getElementById('clear-history');
    if (clearHistory) {
      clearHistory.addEventListener('click', function () {
        submissions = [];
        Store.write(KEYS.submissions, []);
        renderHistory();
        Store.toast(I18N.t('desk.clearedToast'));
      });
    }

    var cont = document.getElementById('success-continue');
    if (cont) {
      cont.addEventListener('click', function () {
        var success = document.getElementById('desk-success');
        var tabs = document.getElementById('desk-tabs');
        var panels = document.getElementById('desk-panels');
        if (success) success.classList.remove('is-on');
        if (tabs) tabs.hidden = false;
        if (panels) panels.hidden = false;

        if (lastForm) {
          lastForm.reset();
          clearErrors(lastForm);
        }
        ['tip-media', 'tip-consent', 'tip-save', 'corr-save', 'ad-save'].forEach(function (id) {
          var box = document.getElementById(id);
          if (box) box.checked = true;
        });
        var anonymous = document.getElementById('tip-anonymous');
        var nameInput = document.getElementById('tip-name');
        if (anonymous) anonymous.checked = false;
        if (nameInput) nameInput.disabled = false;

        prefill();
        renderSaved();
        activateTab(lastType, true);
        var active = document.querySelector('[data-desk-tab][aria-selected="true"]');
        if (active) active.focus({ preventScroll: true });
      });
    }
  }

  /* ---------------------------------------------------------------------
     Boot
     --------------------------------------------------------------------- */
  function boot() {
    renderSaved();
    renderHistory();
    prefill();
    bindTabs();
    bindTip();
    bindCorrection();
    bindAdvertise();
    bindEvents();

    var hash = (window.location.hash || '').replace('#', '');
    activateTab(['tip', 'correction', 'advertise'].indexOf(hash) > -1 ? hash : 'tip', false);
    if (window.lucide) lucide.createIcons();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.addEventListener('nw:lang', function () {
    renderSaved();
    renderHistory();
    var success = document.getElementById('desk-success');
    if (success && success.classList.contains('is-on')) {
      var title = document.getElementById('success-title');
      var text = document.getElementById('success-text');
      if (title) title.textContent = I18N.t('desk.successTitle');
      if (text) text.textContent = I18N.t('desk.successText');
    }
  });
})();
