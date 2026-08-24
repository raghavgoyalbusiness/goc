'use strict';
const { site } = require('../content/site.js');
const { esc, t, raw } = require('./lib.js');

/* Build-time asset version, set by build.js. Keeps CSS and JS from going stale. */
let assetVersion = 'dev';
const setAssetVersion = (v) => { assetVersion = v; };

const YEAR = new Date().getFullYear();

function wordmark(href = '/') {
  return `<a class="wordmark" href="${href}" aria-label="Goyal Group of Companies — home">
  <span class="wordmark__mark">GOC</span>
  <span class="wordmark__rule" aria-hidden="true"></span>
  <span class="wordmark__full">Goyal Group<br>of Companies</span>
</a>`;
}

const isActive = (current, href) => current === href || (href !== '/' && current.startsWith(href));

/* Mega-menu panel: one column per vertical. */
function megaPanel() {
  const cards = site.companies
    .map(
      (c) => `<a class="mega__card" href="/businesses/${c.slug}/">
        <span class="mega__thumb" role="img" aria-label="${esc(raw(c.thumbAlt))}"></span>
        <span class="mega__sector">${t(c.sector)}</span>
        <span class="mega__name">${t(c.name)}</span>
        <span class="mega__desc">${t(c.descriptor)}</span>
        <span class="mega__go">Est. ${t(c.established)} &nbsp;&#8594;</span>
      </a>`
    )
    .join('\n      ');

  return `<div class="mega" id="mega-businesses" hidden data-mega>
  <div class="shell">
    <div class="mega__inner">
      ${cards}
    </div>
    <div class="mega__foot">
      <a class="alink" href="/businesses/">All businesses<span class="alink__arrow" aria-hidden="true">&#8594;</span></a>
      <a class="alink" href="/group/">About the group<span class="alink__arrow" aria-hidden="true">&#8594;</span></a>
    </div>
  </div>
</div>`;
}

function navItems(current) {
  return site.nav
    .map((n, i) => {
      const on = isActive(current, n.href);
      if (n.mega) {
        return `<li class="site-nav__item${on ? ' is-current' : ''}" data-nav-item>
          <button class="site-nav__btn" type="button" aria-expanded="false" aria-controls="mega-businesses" data-mega-btn>
            ${esc(n.label)}<span class="site-nav__caret" aria-hidden="true"></span>
          </button>
        </li>`;
      }
      if (n.children) {
        const id = `dd-${i}`;
        return `<li class="site-nav__item${on ? ' is-current' : ''}" data-nav-item>
          <button class="site-nav__btn" type="button" aria-expanded="false" aria-controls="${id}" data-dd-btn>
            ${esc(n.label)}<span class="site-nav__caret" aria-hidden="true"></span>
          </button>
          <div class="dropdown" id="${id}" hidden data-dd>
            ${n.children.map((c) => `<a href="${c.href}">${esc(c.label)}</a>`).join('\n            ')}
          </div>
        </li>`;
      }
      return `<li class="site-nav__item"><a href="${n.href}"${on ? ' aria-current="page"' : ''}>${esc(n.label)}</a></li>`;
    })
    .join('\n        ');
}

function mobileNavItems() {
  return site.nav
    .map((n, i) => {
      if (!n.children && !n.mega) return `<li><a href="${n.href}">${esc(n.label)}</a></li>`;
      const kids = n.mega
        ? site.companies.map((c) => ({ label: c.name, href: `/businesses/${c.slug}/` }))
        : n.children;
      const id = `macc-${i}`;
      return `<li>
        <button class="mobilenav__acc" type="button" aria-expanded="false" aria-controls="${id}" data-acc-btn>
          <span>${esc(n.label)}</span><span class="mobilenav__sign" aria-hidden="true" data-acc-sign>+</span>
        </button>
        <ul class="mobilenav__sub" id="${id}" hidden>
          <li><a href="${n.href}">${esc(n.mega ? 'All businesses' : 'Overview')}</a></li>
          ${kids.map((c) => `<li><a href="${raw(c.href)}">${esc(raw(c.label))}</a></li>`).join('\n          ')}
        </ul>
      </li>`;
    })
    .join('\n      ');
}

function header(current) {
  return `<a class="skip" href="#main">Skip to content</a>
<header class="site-header" id="site-header" data-header>
  <div class="site-header__inner shell">
    ${wordmark()}
    <nav class="site-nav" aria-label="Primary">
      <ul class="site-nav__list">
        ${navItems(current)}
      </ul>
    </nav>
    <div class="site-header__tools">
      <button class="searchbtn" type="button" data-search-open aria-haspopup="dialog">
        <svg class="searchbtn__icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle cx="7" cy="7" r="5" stroke="currentColor" stroke-width="1.4"/>
          <path d="M11 11l4 4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
        </svg>
        <span>Search</span>
      </button>
      <button class="navtoggle" type="button" aria-expanded="false" aria-controls="mobile-nav" data-navtoggle>
        <span class="navtoggle__bars" aria-hidden="true"><i></i><i></i></span>
        <span class="navtoggle__text">Menu</span>
      </button>
    </div>
  </div>
  ${megaPanel()}
</header>
<div class="mobilenav" id="mobile-nav" hidden data-mobilenav>
  <nav aria-label="Primary, mobile">
    <ul class="mobilenav__list">
      ${mobileNavItems()}
    </ul>
  </nav>
  <div class="mobilenav__foot">
    <button class="btn btn--ghost-light" type="button" data-search-open>Search the site</button>
    <p>${site.office.lines.map((l) => t(l)).join(', ')}</p>
  </div>
</div>`;
}

/* Search overlay — populated from /search-index.json at runtime. */
function searchOverlay() {
  return `<div class="search" id="site-search" hidden role="dialog" aria-modal="true" aria-label="Search the site" data-search>
  <div class="search__bar">
    <div class="shell search__row">
      <label class="vh" for="search-input">Search</label>
      <input class="search__input" id="search-input" type="search" autocomplete="off" spellcheck="false"
             placeholder="Search the group" data-search-input>
      <button class="search__close" type="button" data-search-close>Close</button>
    </div>
  </div>
  <div class="search__body">
    <div class="shell">
      <p class="search__hint" data-search-hint>Type to search across pages, businesses, news and open roles.</p>
      <div data-search-results></div>
    </div>
  </div>
  <div class="search__bar">
    <div class="shell" style="padding-block:14px">
      <p class="search__foot"><kbd>&#8593;</kbd><kbd>&#8595;</kbd> to move &nbsp;·&nbsp; <kbd>Enter</kbd> to open &nbsp;·&nbsp; <kbd>Esc</kbd> to close</p>
    </div>
  </div>
</div>`;
}

function cookieBanner() {
  return `<aside class="cookie" hidden data-cookie aria-label="Cookie notice">
  <div class="shell">
    <div class="cookie__inner">
      <p>This site sets no advertising or tracking cookies. We store your choice and your session preferences in this browser only. See the <a href="/privacy/">privacy policy</a>.</p>
      <div class="cookie__actions">
        <button class="btn btn--ghost-light" type="button" data-cookie-manage>Manage</button>
        <button class="btn btn--solid" type="button" data-cookie-accept style="background:var(--brass-deep);border-color:var(--brass-deep);color:#fff">Accept</button>
      </div>
    </div>
    <div class="cookie__manage" hidden data-cookie-panel>
      <label class="cookie__opt">
        <input type="checkbox" checked disabled>
        <span><b>Strictly necessary</b>Required for the site to work. Cannot be switched off.</span>
      </label>
      <label class="cookie__opt">
        <input type="checkbox" data-cookie-pref>
        <span><b>Preferences</b>Remembers filter and view choices while you browse. Session only.</span>
      </label>
      <div class="cookie__actions">
        <button class="btn btn--ghost-light" type="button" data-cookie-save>Save choices</button>
      </div>
    </div>
  </div>
</aside>`;
}

function breadcrumbs(trail) {
  if (!trail || !trail.length) return '';
  const items = trail
    .map((c, i) => {
      const last = i === trail.length - 1;
      return last
        ? `<li aria-current="page">${esc(raw(c.label))}</li>`
        : `<li><a href="${esc(raw(c.href))}">${esc(raw(c.label))}</a></li>`;
    })
    .join('\n      ');
  return `<nav class="crumbs" aria-label="Breadcrumb">
  <div class="shell">
    <ol>
      <li><a href="/">Home</a></li>
      ${items}
    </ol>
  </div>
</nav>`;
}

function footer() {
  const cols = site.footer.columns
    .map(
      (c) => `<div class="sf__col">
        <h2 class="sf__heading">${esc(c.heading)}</h2>
        <ul>${c.links.map((l) => `<li><a href="${l.href}">${esc(l.label)}</a></li>`).join('')}</ul>
      </div>`
    )
    .join('\n      ');

  const social = site.social.map((s) => `<li><a href="${esc(raw(s.href))}">${esc(s.label)}</a></li>`).join('');
  const legal = site.footer.legalLinks.map((l) => `<a href="${l.href}">${esc(l.label)}</a>`).join('\n        ');

  return `<footer class="site-footer">
  <div class="shell">
    <div class="sf__top">
      ${wordmark('/')}
      <p class="sf__line">${esc(site.positioning)}</p>
    </div>
    <nav class="sf__cols" aria-label="Footer">
      ${cols}
      <div class="sf__col sf__col--contact">
        <h2 class="sf__heading">Contact</h2>
        <address>
          <span class="sf__orgname">Goyal Group of Companies</span>
          ${site.office.lines.map((l) => `<span>${t(l)}</span>`).join('\n          ')}
        </address>
        <p class="sf__cin">CIN ${t(site.office.cin)}</p>
        <p><a href="/contact/">All contacts</a></p>
      </div>
    </nav>
    <div class="sf__bottom">
      <p class="sf__copy">&copy; ${YEAR} Goyal Group of Companies. All rights reserved.</p>
      <nav class="sf__legal" aria-label="Legal">
        ${legal}
      </nav>
      <ul class="sf__social">${social}</ul>
    </div>
  </div>
</footer>`;
}

/**
 * Page shell.
 * darkHero — header sits transparent over a navy hero until scroll.
 * crumbs   — breadcrumb trail, omitted on the home page.
 */
function page({ title, description, path, body, darkHero = false, bodyClass = '', crumbs = null, noindex = false }) {
  const full = title ? `${title} — Goyal Group of Companies` : 'Goyal Group of Companies';
  return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(description || site.description)}">
<meta name="theme-color" content="#0E1C2E">
${noindex ? '<meta name="robots" content="noindex">' : ''}
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(description || site.description)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Goyal Group of Companies">
<link rel="preload" href="/fonts/instrument-serif-normal-400-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/inter-normal-100-900-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/site.css?v=${assetVersion}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="canonical" href="${esc(path)}">
<script>document.documentElement.classList.add('js')</script>
</head>
<body class="${esc(bodyClass)}"${darkHero ? ' data-hero="dark"' : ''} data-path="${esc(path)}">
${header(path)}
${searchOverlay()}
<div data-router-root>
${breadcrumbs(crumbs)}
<main id="main" tabindex="-1">
${body}
</main>
${footer()}
</div>
<button class="totop" type="button" data-totop aria-label="Back to top">
  <svg viewBox="0 0 16 16" width="15" height="15" fill="none" aria-hidden="true">
    <path d="M8 13V3M3.5 7.5L8 3l4.5 4.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
</button>
${cookieBanner()}
<script src="/js/site.js?v=${assetVersion}" defer></script>
</body>
</html>
`;
}

module.exports = { page, header, footer, wordmark, breadcrumbs, setAssetVersion };
