/* GOC — application behaviour. No dependencies.
   Page modules run through initPage() so they re-arm after a client-side
   navigation. Motion respects prefers-reduced-motion throughout. */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  // Reuse this page's asset version so the lazy scene module never goes stale.
  var ASSET_V = (function () {
    var tag = document.querySelector('script[src*="/js/site.js"]');
    var m = tag && tag.getAttribute('src').match(/[?&]v=([^&]+)/);
    return m ? '?v=' + m[1] : '';
  })();
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var FOCUSABLE = 'a[href],button:not(:disabled),input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex]:not([tabindex="-1"])';

  /* Session preferences. Only written once the visitor allows it. */
  var prefsAllowed = false;
  var memory = {};
  function pref(key, value) {
    if (arguments.length === 2) {
      memory[key] = value;
      if (prefsAllowed) { try { sessionStorage.setItem('goc.' + key, value); } catch (e) {} }
      return value;
    }
    if (key in memory) return memory[key];
    if (prefsAllowed) { try { return sessionStorage.getItem('goc.' + key); } catch (e) {} }
    return null;
  }

  function trap(container, e) {
    if (e.key !== 'Tab') return;
    var items = $$(FOCUSABLE, container).filter(function (n) { return n.offsetParent !== null || n === document.activeElement; });
    if (!items.length) return;
    var first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ══ GLOBAL (bound once) ══════════════════════════════════════ */

  /* Header: navy after 80px. */
  (function () {
    var el = $('[data-header]'), tick = false;
    if (!el) return;
    function apply() { el.classList.toggle('is-scrolled', window.scrollY > 80); tick = false; }
    window.addEventListener('scroll', function () {
      if (!tick) { tick = true; requestAnimationFrame(apply); }
    }, { passive: true });
    apply();
  })();

  /* Back to top. */
  (function () {
    var btn = $('[data-totop]'), tick = false;
    if (!btn) return;
    function apply() { btn.classList.toggle('is-on', window.scrollY > 600); tick = false; }
    window.addEventListener('scroll', function () {
      if (!tick) { tick = true; requestAnimationFrame(apply); }
    }, { passive: true });
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduced.matches ? 'auto' : 'smooth' });
      var skip = $('.skip'); if (skip) skip.focus();
    });
    apply();
  })();

  /* Desktop dropdowns and the businesses mega-menu. */
  (function () {
    var header = $('[data-header]');
    if (!header) return;
    var openEl = null, closeTimer = null;

    function panelFor(btn) { return document.getElementById(btn.getAttribute('aria-controls')); }
    function close(btn) {
      if (!btn) return;
      var p = panelFor(btn);
      btn.setAttribute('aria-expanded', 'false');
      if (p) p.hidden = true;
      if (openEl === btn) openEl = null;
    }
    function open(btn) {
      if (openEl && openEl !== btn) close(openEl);
      var p = panelFor(btn);
      if (!p) return;
      btn.setAttribute('aria-expanded', 'true');
      p.hidden = false;
      if (p.classList.contains('mega')) {
        p.style.top = header.getBoundingClientRect().bottom + 'px';
      }
      openEl = btn;
    }
    function toggle(btn) { btn.getAttribute('aria-expanded') === 'true' ? close(btn) : open(btn); }

    header.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-mega-btn],[data-dd-btn]');
      if (btn) { e.preventDefault(); toggle(btn); }
    });
    // Hover on pointer devices, with a grace period crossing the gap.
    header.addEventListener('pointerover', function (e) {
      if (!window.matchMedia('(hover: hover)').matches || window.innerWidth < 1024) return;
      var btn = e.target.closest('[data-mega-btn],[data-dd-btn]');
      var inPanel = e.target.closest('.mega,.dropdown');
      clearTimeout(closeTimer);
      if (btn) open(btn);
      else if (!inPanel && openEl) closeTimer = setTimeout(function () { close(openEl); }, 220);
    });
    header.addEventListener('pointerleave', function () {
      if (window.innerWidth < 1024) return;
      clearTimeout(closeTimer);
      closeTimer = setTimeout(function () { close(openEl); }, 220);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && openEl) { var b = openEl; close(b); b.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (openEl && !e.target.closest('.site-header')) close(openEl);
    });
    window.addEventListener('resize', function () { if (openEl) close(openEl); });
  })();

  /* Mobile navigation with accordion sub-items. */
  (function () {
    var toggle = $('[data-navtoggle]'), panel = $('[data-mobilenav]');
    if (!toggle || !panel) return;
    var last = null;

    function open() {
      last = document.activeElement;
      panel.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
      document.body.classList.add('nav-open');
      var a = $(FOCUSABLE, panel); if (a) a.focus();
    }
    function close(restore) {
      panel.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('nav-open');
      if (restore !== false && last) last.focus();
    }
    toggle.addEventListener('click', function () { panel.hidden ? open() : close(); });
    panel.addEventListener('click', function (e) {
      var acc = e.target.closest('[data-acc-btn]');
      if (acc) {
        var sub = document.getElementById(acc.getAttribute('aria-controls'));
        var on = acc.getAttribute('aria-expanded') === 'true';
        acc.setAttribute('aria-expanded', String(!on));
        $('[data-acc-sign]', acc).textContent = on ? '+' : '−';
        if (sub) sub.hidden = on;
        return;
      }
      if (e.target.closest('a')) close(false);
    });
    document.addEventListener('keydown', function (e) {
      if (panel.hidden) return;
      if (e.key === 'Escape') { close(); return; }
      trap(panel, e);
    });
    window.addEventListener('resize', function () { if (window.innerWidth >= 1024 && !panel.hidden) close(false); });
    window.__gocCloseNav = function () { if (!panel.hidden) close(false); };
  })();

  /* ── Search overlay ─────────────────────────────────────────── */
  var searchIndex = null, indexPromise = null;
  function loadIndex() {
    if (indexPromise) return indexPromise;
    indexPromise = fetch('/search-index.json')
      .then(function (r) { return r.json(); })
      .then(function (j) { searchIndex = j; return j; })
      .catch(function () { searchIndex = []; return []; });
    return indexPromise;
  }

  function runQuery(q) {
    if (!searchIndex || !q) return [];
    var terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    return searchIndex
      .map(function (e) {
        var hay = (e.title + ' ' + e.text).toLowerCase();
        var score = 0;
        for (var i = 0; i < terms.length; i++) {
          var t = terms[i];
          if (hay.indexOf(t) === -1) return null;
          if (e.title.toLowerCase().indexOf(t) !== -1) score += 12;
          if (e.title.toLowerCase().indexOf(t) === 0) score += 8;
          score += (hay.split(t).length - 1);
        }
        return { e: e, score: score };
      })
      .filter(Boolean)
      .sort(function (a, b) { return b.score - a.score; })
      .map(function (x) { return x.e; });
  }

  function snippet(text, q) {
    var terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    var low = text.toLowerCase(), at = -1;
    for (var i = 0; i < terms.length && at === -1; i++) at = low.indexOf(terms[i]);
    var start = Math.max(0, at - 60);
    var cut = text.slice(start, start + 190).trim();
    var out = esc((start > 0 ? '… ' : '') + cut + (text.length > start + 190 ? ' …' : ''));
    terms.forEach(function (t) {
      out = out.replace(new RegExp('(' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>');
    });
    return out;
  }

  (function () {
    var overlay = $('[data-search]');
    if (!overlay) return;
    var input = $('[data-search-input]', overlay);
    var out = $('[data-search-results]', overlay);
    var hint = $('[data-search-hint]', overlay);
    var last = null, active = -1, hits = [];

    function open() {
      last = document.activeElement;
      overlay.hidden = false;
      document.body.classList.add('modal-open');
      if (window.__gocCloseNav) window.__gocCloseNav();
      loadIndex().then(function () { if (input.value) render(input.value); });
      input.focus();
      input.select();
    }
    function close() {
      overlay.hidden = true;
      document.body.classList.remove('modal-open');
      if (last) last.focus();
    }

    function render(q) {
      q = q.trim();
      active = -1;
      if (q.length < 2) {
        hits = [];
        out.innerHTML = '';
        hint.hidden = false;
        hint.textContent = 'Type to search across pages, businesses, news and open roles.';
        return;
      }
      hits = runQuery(q);
      hint.hidden = hits.length > 0;
      if (!hits.length) {
        out.innerHTML = '';
        hint.hidden = false;
        hint.textContent = 'Nothing matches “' + q + '”. Try a shorter or different word.';
        return;
      }
      var order = ['Pages', 'Businesses', 'Newsroom', 'Open roles'];
      var by = {};
      hits.forEach(function (h) { (by[h.kind] = by[h.kind] || []).push(h); });
      out.innerHTML = order.filter(function (k) { return by[k]; }).map(function (k) {
        return '<div class="search__group"><h2 class="search__gh">' + esc(k) + ' (' + by[k].length + ')</h2>' +
          by[k].map(function (h) {
            return '<a class="search__hit" href="' + esc(h.url) + '" data-hit>' +
              '<h3>' + esc(h.title) + '</h3><p>' + snippet(h.text, q) + '</p></a>';
          }).join('') + '</div>';
      }).join('');
    }

    function move(dir) {
      var nodes = $$('[data-hit]', out);
      if (!nodes.length) return;
      if (active >= 0 && nodes[active]) nodes[active].classList.remove('is-active');
      active = (active + dir + nodes.length + 1) % (nodes.length + 1) - (dir < 0 && active === -1 ? 0 : 0);
      if (active < 0) active = nodes.length - 1;
      if (active >= nodes.length) active = 0;
      nodes[active].classList.add('is-active');
      nodes[active].scrollIntoView({ block: 'nearest' });
    }

    document.addEventListener('click', function (e) {
      if (e.target.closest('[data-search-open]')) { e.preventDefault(); open(); }
      if (e.target.closest('[data-search-close]')) close();
      if (e.target.closest('[data-hit]')) close();
    });
    input.addEventListener('input', function () { loadIndex().then(function () { render(input.value); }); });
    document.addEventListener('keydown', function (e) {
      if ((e.key === '/' || (e.key === 'k' && (e.metaKey || e.ctrlKey))) && overlay.hidden) {
        var tag = (document.activeElement.tagName || '').toLowerCase();
        if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
        e.preventDefault(); open(); return;
      }
      if (overlay.hidden) return;
      if (e.key === 'Escape') { close(); return; }
      if (e.key === 'ArrowDown') { e.preventDefault(); move(1); return; }
      if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); return; }
      if (e.key === 'Enter') {
        var nodes = $$('[data-hit]', out);
        if (active >= 0 && nodes[active]) { e.preventDefault(); nodes[active].click(); }
        else if (input.value.trim()) { e.preventDefault(); close(); go('/search/?q=' + encodeURIComponent(input.value.trim())); }
        return;
      }
      trap(overlay, e);
    });
  })();

  /* ── Cookie banner ──────────────────────────────────────────── */
  (function () {
    var bar = $('[data-cookie]');
    if (!bar) return;
    var decided = false;
    try { decided = sessionStorage.getItem('goc.cookie') !== null; } catch (e) {}
    if (decided) {
      try { prefsAllowed = sessionStorage.getItem('goc.cookie') === 'all'; } catch (e) {}
      return;
    }
    bar.hidden = false;
    function decide(all) {
      prefsAllowed = all;
      try { sessionStorage.setItem('goc.cookie', all ? 'all' : 'necessary'); } catch (e) {}
      bar.hidden = true;
    }
    bar.addEventListener('click', function (e) {
      if (e.target.closest('[data-cookie-accept]')) decide(true);
      if (e.target.closest('[data-cookie-manage]')) {
        var p = $('[data-cookie-panel]', bar);
        p.hidden = !p.hidden;
        e.target.closest('[data-cookie-manage]').textContent = p.hidden ? 'Manage' : 'Hide options';
      }
      if (e.target.closest('[data-cookie-save]')) decide($('[data-cookie-pref]', bar).checked);
    });
  })();

  /* ══ PER-PAGE (re-armed after client-side navigation) ═════════ */

  function reveal(root) {
    var items = $$('.rise', root);
    if (!items.length) return;
    if (reduced.matches || !('IntersectionObserver' in window)) {
      items.forEach(function (n) { n.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in');
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    items.forEach(function (n) { io.observe(n); });
  }

  function counters(root) {
    var nodes = $$('[data-count]', root);
    if (!nodes.length) return;
    var fmt = function (n, v) { return String(v) + (n.getAttribute('data-suffix') || ''); };
    if (reduced.matches || !('IntersectionObserver' in window)) {
      nodes.forEach(function (n) { n.textContent = fmt(n, Number(n.getAttribute('data-count'))); });
      return;
    }
    nodes.forEach(function (n) { n.textContent = fmt(n, 0); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var n = en.target, target = Number(n.getAttribute('data-count')), start = null;
        (function step(ts) {
          if (start === null) start = ts;
          var p = Math.min((ts - start) / 1600, 1);
          n.textContent = fmt(n, Math.round(target * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(step);
        })(performance.now());
        io.unobserve(n);
      });
    }, { threshold: 0.4 });
    nodes.forEach(function (n) { io.observe(n); });
  }

  /* Height-animated disclosure, used by milestones. */
  function disclosure(btn, panel, words) {
    var on = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!on));
    var w = $('[data-ms-word]', btn), s = $('[data-ms-sign]', btn);
    if (w) w.textContent = on ? words[0] : words[1];
    if (s) s.textContent = on ? '+' : '−';
    if (reduced.matches) { panel.style.height = on ? '0px' : 'auto'; return; }
    if (on) {
      panel.style.height = panel.scrollHeight + 'px';
      requestAnimationFrame(function () { panel.style.height = '0px'; });
    } else {
      panel.style.height = panel.scrollHeight + 'px';
      panel.addEventListener('transitionend', function once() {
        panel.style.height = 'auto';
        panel.removeEventListener('transitionend', once);
      });
    }
  }

  /* ── Businesses index: chips, URL params, view toggle ───────── */
  function businessIndex(root) {
    var scope = $('[data-businesses-index]', root);
    if (!scope) return;
    var chips = $$('[data-chip]', scope);
    var plates = $$('[data-sector]', scope);
    var wrap = $('[data-plates]', scope);
    var out = $('[data-count-out]', scope);
    var empty = $('[data-empty]', scope);
    var chosen = new Set();

    var fromUrl = new URLSearchParams(location.search).get('sector');
    if (fromUrl) fromUrl.split(',').filter(Boolean).forEach(function (s) { chosen.add(s); });

    function syncUrl() {
      var u = new URL(location.href);
      chosen.size ? u.searchParams.set('sector', [...chosen].join(',')) : u.searchParams.delete('sector');
      history.replaceState(history.state, '', u);
    }
    function apply() {
      var shown = 0;
      plates.forEach(function (p) {
        var ok = !chosen.size || chosen.has(p.getAttribute('data-sector'));
        p.hidden = !ok;
        if (ok) shown++;
      });
      chips.forEach(function (c) {
        var k = c.getAttribute('data-chip');
        c.setAttribute('aria-pressed', String(k === 'all' ? chosen.size === 0 : chosen.has(k)));
      });
      out.textContent = shown + (shown === 1 ? ' company' : ' companies') +
        (chosen.size ? ' in ' + chosen.size + (chosen.size === 1 ? ' sector' : ' sectors') : '');
      if (empty) empty.hidden = shown > 0;
      if (wrap) wrap.hidden = shown === 0;
      syncUrl();
    }

    scope.addEventListener('click', function (e) {
      var chip = e.target.closest('[data-chip]');
      if (chip) {
        var k = chip.getAttribute('data-chip');
        if (k === 'all') chosen.clear();
        else chosen.has(k) ? chosen.delete(k) : chosen.add(k);
        apply();
        return;
      }
      if (e.target.closest('[data-clear-filters]')) { chosen.clear(); apply(); return; }
      var view = e.target.closest('[data-view]');
      if (view) {
        var mode = view.getAttribute('data-view');
        wrap.classList.toggle('is-list', mode === 'list');
        $$('[data-view]', scope).forEach(function (b) { b.setAttribute('aria-pressed', String(b === view)); });
        pref('bizview', mode);
      }
    });

    var saved = pref('bizview');
    if (saved === 'list') { var b = $('[data-view="list"]', scope); if (b) b.click(); }
    apply();
  }

  /* ── Legacy: era filter and milestone detail ────────────────── */
  function legacyPage(root) {
    var eras = $('[data-eras]', root);
    var list = $('[data-milestones]', root);
    if (!list) return;
    var items = $$('[data-era]', list);
    var count = $('[data-era-count]', root);
    var empty = $('[data-era-empty]', root);

    if (eras) {
      eras.addEventListener('click', function (e) {
        var chip = e.target.closest('[data-era]');
        if (!chip) return;
        var want = chip.getAttribute('data-era');
        var shown = 0;
        items.forEach(function (it) {
          var ok = want === 'all' || it.getAttribute('data-era') === want;
          it.hidden = !ok;
          if (ok) shown++;
        });
        $$('[data-era]', eras).forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
        if (count) count.textContent = shown + (shown === 1 ? ' milestone' : ' milestones');
        if (empty) empty.hidden = shown > 0;
      });
    }

    list.addEventListener('click', function (e) {
      var btn = e.target.closest('.ms__toggle');
      if (!btn) return;
      disclosure(btn, document.getElementById(btn.getAttribute('aria-controls')), ['More on this', 'Close']);
    });
    $$('.ms__detail', list).forEach(function (p) { p.style.height = '0px'; });
  }

  /* ── People modal with prev/next ────────────────────────────── */
  function peopleModal(root) {
    var cards = $$('[data-person]', root);
    if (!cards.length) return;
    var data = {};
    $$('[data-people]', root).forEach(function (s) {
      data[s.getAttribute('data-people')] = JSON.parse(s.textContent);
    });

    var box = document.createElement('div');
    box.className = 'modal';
    box.hidden = true;
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-labelledby', 'modal-role');
    box.innerHTML =
      '<div class="modal__scrim" data-close></div>' +
      '<div class="modal__box">' +
        '<div class="modal__bar">' +
          '<div class="modal__nav">' +
            '<button class="modal__ctrl" type="button" data-prev aria-label="Previous person">&#8592;</button>' +
            '<button class="modal__ctrl" type="button" data-next aria-label="Next person">&#8594;</button>' +
          '</div>' +
          '<button class="modal__x" type="button" data-close>Close</button>' +
        '</div>' +
        '<div class="modal__grid">' +
          '<figure class="imgph imgph--navy" style="--ratio:4/5"><div class="modal__fig imgph__frame">' +
            '<span class="imgph__grain" aria-hidden="true"></span></div></figure>' +
          '<div class="modal__body">' +
            '<h2 class="modal__role" id="modal-role"></h2>' +
            '<p class="modal__name"></p><p class="modal__tags"></p><div class="modal__bio"></div>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(box);

    var group = null, idx = 0, last = null;

    function paint() {
      var list = data[group], p = list[idx];
      $('.modal__role', box).textContent = p.title;
      $('.modal__name', box).textContent = p.name;
      var tags = [p.company, p.generation, p.since ? 'Since ' + p.since : '']
        .concat(p.committees.map(function (c) { return c + ' committee'; }))
        .filter(Boolean);
      $('.modal__tags', box).innerHTML = tags.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('');
      $('.modal__bio', box).innerHTML = '<p>' + esc(p.bio) + '</p>';
      var fig = $('.modal__fig', box);
      fig.setAttribute('role', 'img');
      fig.setAttribute('aria-label', p.alt);
      $('[data-prev]', box).disabled = idx === 0;
      $('[data-next]', box).disabled = idx === list.length - 1;
      $('.modal__box', box).scrollTop = 0;
    }
    function open(g, i) {
      group = g; idx = i; last = document.activeElement;
      paint();
      box.hidden = false;
      document.body.classList.add('modal-open');
      $('[data-close]', $('.modal__bar', box)).focus();
    }
    function close() {
      box.hidden = true;
      document.body.classList.remove('modal-open');
      if (last) last.focus();
    }
    function step(d) {
      var list = data[group];
      var n = idx + d;
      if (n < 0 || n >= list.length) return;
      idx = n; paint();
    }

    root.addEventListener('click', function (e) {
      var card = e.target.closest('[data-person]');
      if (!card) return;
      open(card.getAttribute('data-person-group'), Number(card.getAttribute('data-person')));
    });
    box.addEventListener('click', function (e) {
      if (e.target.closest('[data-close]')) close();
      if (e.target.closest('[data-prev]')) step(-1);
      if (e.target.closest('[data-next]')) step(1);
    });
    document.addEventListener('keydown', function (e) {
      if (box.hidden) return;
      if (e.key === 'Escape') { close(); return; }
      if (e.key === 'ArrowLeft') { step(-1); return; }
      if (e.key === 'ArrowRight') { step(1); return; }
      trap(box, e);
    });
    return function () { box.remove(); };
  }

  /* ── Newsroom: category, year, text, pagination ─────────────── */
  function newsroom(root) {
    var scope = $('[data-newsroom]', root);
    if (!scope) return;
    var cards = $$('[data-category]', scope);
    var grid = $('[data-news-grid]', scope);
    var pager = $('[data-news-pager]', scope);
    var count = $('[data-news-count]', scope);
    var empty = $('[data-news-empty]', scope);
    var q = $('[data-news-q]', scope);
    var yearSel = $('[data-news-year]', scope);
    var PER = 9, pageNo = 1, cats = new Set();

    var params = new URLSearchParams(location.search);
    if (params.get('category')) cats.add(params.get('category'));
    if (params.get('q')) q.value = params.get('q');
    if (params.get('year')) yearSel.value = params.get('year');

    function matching() {
      var term = q.value.trim().toLowerCase();
      var yr = yearSel.value;
      return cards.filter(function (c) {
        if (cats.size && !cats.has(c.getAttribute('data-category'))) return false;
        if (yr !== 'all' && c.getAttribute('data-year') !== yr) return false;
        if (term && c.getAttribute('data-search').indexOf(term) === -1) return false;
        return true;
      });
    }

    function apply(resetPage) {
      if (resetPage) pageNo = 1;
      var list = matching();
      var pages = Math.max(1, Math.ceil(list.length / PER));
      if (pageNo > pages) pageNo = pages;
      cards.forEach(function (c) { c.hidden = true; });
      list.slice((pageNo - 1) * PER, pageNo * PER).forEach(function (c) { c.hidden = false; });

      count.textContent = list.length + (list.length === 1 ? ' notice' : ' notices') +
        (pages > 1 ? ' · page ' + pageNo + ' of ' + pages : '');
      if (empty) empty.hidden = list.length > 0;
      if (grid) grid.hidden = list.length === 0;

      $$('[data-newscat]', scope).forEach(function (c) {
        var k = c.getAttribute('data-newscat');
        c.setAttribute('aria-pressed', String(k === 'all' ? cats.size === 0 : cats.has(k)));
      });

      pager.innerHTML = pages > 1
        ? '<button type="button" data-page="' + (pageNo - 1) + '"' + (pageNo === 1 ? ' disabled' : '') + ' aria-label="Previous page">&#8592;</button>' +
          Array.from({ length: pages }, function (_, i) {
            return '<button type="button" data-page="' + (i + 1) + '"' + (i + 1 === pageNo ? ' aria-current="page"' : '') + '>' + (i + 1) + '</button>';
          }).join('') +
          '<button type="button" data-page="' + (pageNo + 1) + '"' + (pageNo === pages ? ' disabled' : '') + ' aria-label="Next page">&#8594;</button>'
        : '';

      var u = new URL(location.href);
      cats.size ? u.searchParams.set('category', [...cats][0]) : u.searchParams.delete('category');
      q.value.trim() ? u.searchParams.set('q', q.value.trim()) : u.searchParams.delete('q');
      yearSel.value !== 'all' ? u.searchParams.set('year', yearSel.value) : u.searchParams.delete('year');
      history.replaceState(history.state, '', u);
    }

    scope.addEventListener('click', function (e) {
      var chip = e.target.closest('[data-newscat]');
      if (chip) {
        var k = chip.getAttribute('data-newscat');
        if (k === 'all') cats.clear();
        else cats.has(k) ? cats.delete(k) : cats.add(k);
        apply(true);
        return;
      }
      var pg = e.target.closest('[data-page]');
      if (pg && !pg.disabled) {
        pageNo = Number(pg.getAttribute('data-page'));
        apply(false);
        grid.scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth', block: 'start' });
        return;
      }
      if (e.target.closest('[data-news-clear]')) {
        cats.clear(); q.value = ''; yearSel.value = 'all'; apply(true);
      }
    });
    q.addEventListener('input', function () { apply(true); });
    yearSel.addEventListener('change', function () { apply(true); });
    apply(true);
  }

  /* ── Tabs (investors, offices) ──────────────────────────────── */
  function tabs(root) {
    $$('[role="tablist"]', root).forEach(function (list) {
      var btns = $$('[role="tab"]', list);
      function select(btn) {
        btns.forEach(function (b) {
          var on = b === btn;
          b.setAttribute('aria-selected', String(on));
          b.tabIndex = on ? 0 : -1;
          var p = document.getElementById(b.getAttribute('aria-controls'));
          if (p) p.hidden = !on;
        });
      }
      list.addEventListener('click', function (e) {
        var b = e.target.closest('[role="tab"]');
        if (b) select(b);
      });
      list.addEventListener('keydown', function (e) {
        var i = btns.indexOf(document.activeElement);
        if (i === -1) return;
        var n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 :
                e.key === 'Home' ? 0 : e.key === 'End' ? btns.length - 1 : -1;
        if (n === -1) return;
        e.preventDefault();
        n = (n + btns.length) % btns.length;
        btns[n].focus(); select(btns[n]);
      });
    });
  }

  /* ── Investor tables: sort and year filter ──────────────────── */
  function docTables(root) {
    $$('[data-doctable]', root).forEach(function (table) {
      var panel = table.closest('[data-tabpanel]');
      var tbody = table.tBodies[0];
      var rows = $$('tr', tbody);
      var yearSel = $('[data-doc-year]', panel);
      var count = $('[data-doc-count]', panel);
      var empty = $('[data-doc-empty]', panel);
      var key = 'date', dir = -1;

      function apply() {
        var yr = yearSel ? yearSel.value : 'all';
        var shown = rows.filter(function (r) { return yr === 'all' || r.getAttribute('data-year') === yr; });
        rows.forEach(function (r) { r.hidden = shown.indexOf(r) === -1; });
        var sorted = shown.slice().sort(function (a, b) {
          var av = a.getAttribute('data-' + key), bv = b.getAttribute('data-' + key);
          return av < bv ? -1 * dir : av > bv ? 1 * dir : 0;
        });
        sorted.forEach(function (r) { tbody.appendChild(r); });
        if (count) count.textContent = shown.length + (shown.length === 1 ? ' document' : ' documents');
        if (empty) empty.hidden = shown.length > 0;
        $$('th[data-sort-key]', table).forEach(function (th) {
          if (th.getAttribute('data-sort-key') === key) th.setAttribute('aria-sort', dir === 1 ? 'ascending' : 'descending');
          else th.removeAttribute('aria-sort');
          var arrow = $('.dtable__arrow', th);
          if (arrow) arrow.textContent = dir === 1 ? '▲' : '▼';
        });
      }

      table.addEventListener('click', function (e) {
        var th = e.target.closest('th[data-sort-key]');
        if (!th) return;
        var k = th.getAttribute('data-sort-key');
        if (k === key) dir = -dir; else { key = k; dir = k === 'date' ? -1 : 1; }
        apply();
      });
      if (yearSel) yearSel.addEventListener('change', apply);
      apply();
    });
  }

  /* ── Careers: combined filters ──────────────────────────────── */
  function jobFilters(root) {
    var scope = $('[data-jobs]', root);
    if (!scope) return;
    var jobs = $$('[data-job]', scope);
    var list = $('[data-joblist]', scope);
    var empty = $('[data-job-empty]', scope);
    var count = $('[data-job-count]', scope);
    var sels = $$('[data-job-filter]', scope);

    function apply() {
      var shown = 0;
      jobs.forEach(function (j) {
        var ok = sels.every(function (s) {
          var v = s.value, k = s.getAttribute('data-job-filter');
          return v === 'all' || j.getAttribute('data-' + k) === v;
        });
        j.hidden = !ok;
        if (ok) shown++;
      });
      count.textContent = shown + (shown === 1 ? ' open role' : ' open roles');
      if (empty) empty.hidden = shown > 0;
      if (list) list.hidden = shown === 0;
    }
    sels.forEach(function (s) { s.addEventListener('change', apply); });
    scope.addEventListener('click', function (e) {
      if (!e.target.closest('[data-job-clear]')) return;
      sels.forEach(function (s) { s.value = 'all'; });
      apply();
    });
    apply();
  }

  /* ── Forms: contact and job application ─────────────────────── */
  function forms(root) {
    $$('[data-contact-form],[data-apply-form]', root).forEach(function (form) {
      var isApply = form.hasAttribute('data-apply-form');
      var submit = $('[data-submit]', form);
      var status = $('[data-form-status]', form);
      var done = $('[data-form-done]', form.parentNode);
      var fileInput = $('[data-file-input]', form);
      var fileName = $('[data-file-name]', form);

      var want = new URLSearchParams(location.search).get('enquiry');
      var sel = $('#enquiry', form);
      if (want && sel && $$('option', sel).some(function (o) { return o.value === want; })) sel.value = want;

      function fieldOf(el) { return el.closest('.field') || el.closest('.consent'); }
      function bad(el) {
        var v = (el.value || '').trim();
        if (el.type === 'checkbox') return !el.checked;
        if (el.hasAttribute('required') && !v) return true;
        if (el.type === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return true;
        if (el.type === 'tel' && v && !/^[\d+()\-\s]{6,}$/.test(v)) return true;
        if (el.type === 'url' && v && !/^https?:\/\/.+\..+/.test(v)) return true;
        if (el.type === 'file' && el.hasAttribute('required')) {
          var f = el.files && el.files[0];
          if (!f) return true;
          if (f.size > 5 * 1024 * 1024) return true;
          if (!/\.(pdf|docx?)$/i.test(f.name)) return true;
        }
        return false;
      }
      function fields() {
        return $$('input,select,textarea', form).filter(function (el) {
          return el.hasAttribute('required') || (el.value || '').trim();
        });
      }
      function mark(el) {
        var f = fieldOf(el);
        if (f && f.classList.contains('field')) f.classList.toggle('is-invalid', bad(el));
      }
      function valid() { return fields().every(function (el) { return !bad(el); }); }
      function refresh() { if (submit) submit.disabled = !valid(); }

      $$('input,select,textarea', form).forEach(function (el) {
        el.addEventListener('blur', function () { mark(el); refresh(); });
        el.addEventListener('input', function () {
          var f = fieldOf(el);
          if (f && f.classList.contains('is-invalid')) mark(el);
          refresh();
        });
        el.addEventListener('change', refresh);
      });

      if (fileInput) {
        fileInput.addEventListener('change', function () {
          var f = fileInput.files && fileInput.files[0];
          fileName.textContent = f ? f.name + ' · ' + (f.size / 1024 / 1024).toFixed(1) + ' MB' : 'No file chosen. PDF, DOC or DOCX, up to 5 MB.';
          mark(fileInput); refresh();
        });
      }

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        fields().forEach(mark);
        if (!valid()) {
          status.className = 'form__status is-on is-bad';
          status.textContent = 'Some details are missing. Please check the fields marked above.';
          var firstBad = fields().filter(bad)[0];
          if (firstBad) firstBad.focus();
          return;
        }

        var payload = {};
        $$('input,select,textarea', form).forEach(function (el) {
          if (el.type === 'file') { var f = el.files[0]; payload.cv = f ? f.name : ''; return; }
          if (el.type === 'checkbox') { payload[el.name] = el.checked; return; }
          if (el.name) payload[el.name] = el.value;
        });
        if (isApply) { payload.role = form.getAttribute('data-role'); payload.slug = form.getAttribute('data-slug'); }

        submit.disabled = true;
        submit.textContent = 'Sending';
        status.className = 'form__status is-on';
        status.textContent = 'Sending your ' + (isApply ? 'application' : 'enquiry') + '…';

        fetch(isApply ? '/api/apply' : '/api/enquiry', {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload)
        })
          .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, body: j }; }); })
          .then(function (res) {
            if (!res.ok) throw new Error(res.body.error || 'failed');
            var msg;
            if (isApply) {
              msg = 'Reference ' + res.body.reference + '. Your application for ' + form.getAttribute('data-role') +
                    ' has gone to the company hiring. We reply to everyone, including where the answer is no.';
            } else {
              var routing = JSON.parse(form.getAttribute('data-routing') || '{}');
              var route = routing[payload.enquiry];
              msg = 'Reference ' + res.body.reference + '. Your enquiry has been directed to ' +
                    (route ? route.dept + ' (' + route.email + ')' : 'the group office') +
                    '. We answer within two working days.';
            }
            form.hidden = true;
            if (done) {
              $('[data-done-msg]', done).textContent = msg;
              done.hidden = false;
              done.setAttribute('tabindex', '-1');
              done.focus();
            }
          })
          .catch(function () {
            submit.disabled = false;
            submit.textContent = isApply ? 'Send application' : 'Send enquiry';
            status.className = 'form__status is-on is-bad';
            status.textContent = 'That could not be sent. Please write to the group office directly.';
          });
      });

      refresh();
    });
  }

  /* ── Search results page ────────────────────────────────────── */
  function resultsPage(root) {
    var form = $('[data-results-form]', root);
    if (!form) return;
    var input = $('[data-results-input]', form);
    var out = $('[data-results-out]', root);
    var count = $('[data-results-count]', root);

    function render(q) {
      if (!q) { out.innerHTML = ''; count.textContent = ''; return; }
      var hits = runQuery(q);
      count.textContent = hits.length + (hits.length === 1 ? ' result for ' : ' results for ') + '“' + q + '”';
      out.innerHTML = hits.length
        ? hits.map(function (h) {
            return '<article class="result"><p class="result__kind">' + esc(h.kind) + '</p>' +
              '<h2><a href="' + esc(h.url) + '">' + esc(h.title) + '</a></h2>' +
              '<p>' + snippet(h.text, q) + '</p></article>';
          }).join('')
        : '<div class="empty"><h3>Nothing matches that.</h3><p>Try a shorter or different word, or browse the group from the navigation.</p></div>';
    }

    var q = new URLSearchParams(location.search).get('q') || '';
    input.value = q;
    loadIndex().then(function () { render(q.trim()); });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = input.value.trim();
      var u = new URL(location.href);
      v ? u.searchParams.set('q', v) : u.searchParams.delete('q');
      history.replaceState(history.state, '', u);
      loadIndex().then(function () { render(v); });
    });
  }

  /* ── Article share ──────────────────────────────────────────── */
  function share(root) {
    var wrap = $('.share', root);
    if (!wrap) return;
    var url = location.href;
    var li = $('[data-share="linkedin"]', wrap);
    if (li) li.href = 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(url);
    var em = $('[data-share="email"]', wrap);
    if (em) em.href = em.href + encodeURIComponent(url);
    var copy = $('[data-share="copy"]', wrap);
    if (copy) {
      copy.addEventListener('click', function () {
        var restore = function () { setTimeout(function () { copy.textContent = 'Copy link'; }, 1800); };
        if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { copy.textContent = 'Link copied'; restore(); });
        else { copy.textContent = url; restore(); }
      });
    }
  }

  /* ── 3D scenes: lazy, desktop only, WebGL only ──────────────── */
  var scenesModule = null;
  function scenes(root) {
    var stages = $$('[data-scene]', root);
    if (!stages.length) return;
    if (window.innerWidth < 768) return;                    // no 3D on mobile
    if (reduced.matches) return;                            // static first frame
    try {
      var c = document.createElement('canvas');
      if (!(c.getContext('webgl2') || c.getContext('webgl'))) return;
    } catch (e) { return; }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        var stage = en.target;
        (scenesModule || (scenesModule = import('/js/scenes.js' + ASSET_V)))
          .then(function (m) { m.mount(stage); })
          .catch(function () { /* fallback field stays visible */ });
      });
    }, { rootMargin: '200px' });
    stages.forEach(function (s) { io.observe(s); });
  }

  /* ══ INIT + ROUTER ════════════════════════════════════════════ */
  var teardown = [];
  function initPage() {
    teardown.forEach(function (fn) { try { fn(); } catch (e) {} });
    teardown = [];
    var root = $('[data-router-root]') || document;
    reveal(root); counters(root); businessIndex(root); legacyPage(root);
    var t = peopleModal(root); if (t) teardown.push(t);
    newsroom(root); tabs(root); docTables(root); jobFilters(root);
    forms(root); resultsPage(root); share(root); scenes(root);
  }

  /* Client-side navigation: fetch, swap, reset scroll, re-arm. */
  var swapping = false;
  function go(url, push) {
    if (swapping) return;
    swapping = true;
    document.body.setAttribute('data-loading', '');
    fetch(url, { headers: { 'X-Requested-With': 'router' } })
      .then(function (r) { return r.text().then(function (html) { return { html: html, url: r.url, status: r.status }; }); })
      .then(function (res) {
        var doc = new DOMParser().parseFromString(res.html, 'text/html');
        var next = doc.querySelector('[data-router-root]');
        var here = $('[data-router-root]');
        if (!next || !here) { location.href = url; return; }
        here.replaceWith(next);
        document.title = doc.title;
        var path = doc.body.getAttribute('data-path') || new URL(res.url).pathname;
        document.body.setAttribute('data-path', path);
        doc.body.hasAttribute('data-hero')
          ? document.body.setAttribute('data-hero', 'dark')
          : document.body.removeAttribute('data-hero');
        if (push !== false) history.pushState({ goc: true }, '', url);
        // Reflect the new location in the primary navigation.
        $$('.site-nav__list a').forEach(function (a) {
          var href = a.getAttribute('href');
          (href === path || (href !== '/' && path.indexOf(href) === 0))
            ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
        });
        $$('.site-nav__item').forEach(function (li) {
          var links = $$('a', li).map(function (a) { return a.getAttribute('href'); });
          li.classList.toggle('is-current', links.some(function (h) { return h && h !== '/' && path.indexOf(h) === 0; }));
        });
        window.scrollTo(0, 0);
        initPage();
        var main = $('#main'); if (main) main.focus({ preventScroll: true });
      })
      .catch(function () { location.href = url; })
      .then(function () {
        swapping = false;
        document.body.removeAttribute('data-loading');
      });
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    var href = a.getAttribute('href');
    if (!href || a.target === '_blank' || a.hasAttribute('download')) return;
    if (/^(mailto:|tel:|https?:)/.test(href) && href.indexOf(location.origin) !== 0) return;
    if (href.charAt(0) === '#') return;
    var url = new URL(href, location.href);
    if (url.origin !== location.origin) return;
    if (url.pathname === location.pathname && url.hash) return;   // in-page anchor
    e.preventDefault();
    go(url.pathname + url.search, true);
  });

  window.addEventListener('popstate', function () { go(location.pathname + location.search, false); });

  initPage();
})();
