'use strict';
const { site } = require('../../content/site.js');
const { esc, t, raw, note, eyebrow, arrowLink } = require('../lib.js');
const { page } = require('../layout.js');
const { pageHero, shead, callout, articleCard, fmtDate, d } = require('../parts.js');

const byDate = () => [...site.news].sort((a, b) => b.date.localeCompare(a.date));
const years = () => [...new Set(site.news.map((a) => a.date.slice(0, 4)))].sort().reverse();

/* ── Index: category + year + text search, paginated nine per page ── */
function index() {
  const all = byDate();

  const cats = site.newsCategories
    .map((c) => `<button class="chip" type="button" data-newscat="${esc(c)}" aria-pressed="false">${esc(c)}<span class="chip__x" aria-hidden="true">&times;</span></button>`)
    .join('\n        ');

  const yearOpts = years().map((y) => `<option value="${esc(y)}">${esc(y)}</option>`).join('');

  const body = `${pageHero({
    label: 'Newsroom',
    title: 'Notices and announcements.',
    lede: 'Statements from the group and its companies, published as issued.',
    meta: [
      { k: 'Notices', v: String(all.length) },
      { k: 'Categories', v: String(site.newsCategories.length) }
    ]
  })}

<section class="section" data-newsroom>
  <div class="shell">
    <div class="rise">
      <div class="selectrow">
        <label class="field" style="max-width:340px;flex:1 1 260px">
          <span class="field__label">Search notices</span>
          <input type="search" data-news-q placeholder="Title, standfirst or category" autocomplete="off">
        </label>
        <label class="field" style="max-width:180px">
          <span class="field__label">Year</span>
          <select data-news-year>
            <option value="all">All years</option>
            ${yearOpts}
          </select>
        </label>
      </div>
      <div class="toolbar">
        <div class="chips" data-newscats role="group" aria-label="Filter by category">
          <button class="chip" type="button" data-newscat="all" aria-pressed="true">All categories</button>
          ${cats}
        </div>
        <p class="toolbar__count" role="status" aria-live="polite" data-news-count>${all.length} notices</p>
      </div>
    </div>

    <h2 class="vh">All notices</h2>
    <div class="artgrid" data-news-grid>
      ${all.map((a, i) => articleCard(a, i % 3)).join('\n      ')}
    </div>

    <div class="empty" hidden data-news-empty>
      <h3>No notice matches that.</h3>
      <p>Try a different category or year, or clear the search.</p>
      <p class="mt-m"><button class="btn" type="button" data-news-clear>Clear filters</button></p>
    </div>

    <nav class="pager" data-news-pager aria-label="Newsroom pages"></nav>
  </div>
</section>

${callout({
  heading: 'Media enquiries.',
  body: 'For a statement, a portrait or the group fact sheet, write to the press desk.',
  label: 'Media kit',
  href: '/media-kit/'
})}`;

  return page({
    title: 'Newsroom',
    description: 'Notices and announcements from Goyal Group of Companies and its group companies.',
    path: '/newsroom/',
    darkHero: true,
    crumbs: [{ label: 'Newsroom', href: '/newsroom/' }],
    body
  });
}

/* ── Article template ───────────────────────────────────────────── */
function article(a) {
  note(`Newsroom article body — ${raw(a.title)}`);
  const all = byDate();
  const idx = all.findIndex((x) => x.slug === a.slug);
  const related = all.filter((x) => x.slug !== a.slug && x.category === a.category).slice(0, 3);
  const fill = all.filter((x) => x.slug !== a.slug && !related.includes(x)).slice(0, 3 - related.length);
  const rel = [...related, ...fill];

  const body = `<section class="section">
  <div class="shell grid">
    <div class="col-12 lg-8 rise">
      <article class="article">
        <p class="article__meta">
          <span>${esc(fmtDate(a.date))}</span>
          <span class="news__dot" aria-hidden="true"></span>
          <span class="news__cat" style="color:var(--brass-deep)">${t(a.category)}</span>
        </p>
        <h1 class="d2">${t(a.title)}</h1>
        <div class="article__body mt-m">
          ${a.body.map((p) => `<p>${t(p)}</p>`).join('\n          ')}
        </div>
        <div class="share">
          <span class="share__label">Share</span>
          <button class="share__btn" type="button" data-share="copy">Copy link</button>
          <a class="share__btn" data-share="email"
             href="mailto:?subject=${encodeURIComponent(raw(a.title))}&body=${encodeURIComponent('From the Goyal Group newsroom: ')}">Email</a>
          <a class="share__btn" data-share="linkedin" rel="noopener"
             href="https://www.linkedin.com/sharing/share-offsite/?url=">LinkedIn</a>
        </div>
      </article>
    </div>
    <aside class="col-12 lg-3 lg-start-10 rise" style="--d:80ms">
      <div class="toc">
        <h2>In this section</h2>
        <ul>
          <li><a href="/newsroom/">All notices</a></li>
          <li><a href="/newsroom/?category=${encodeURIComponent(raw(a.category))}">More from ${esc(raw(a.category))}</a></li>
          <li><a href="/media-kit/">Media kit</a></li>
          <li><a href="/contact/?enquiry=media">Press desk</a></li>
        </ul>
      </div>
    </aside>
  </div>
</section>

<section class="section section--paper-warm">
  <div class="shell">
    ${shead({
      label: 'Related',
      heading: 'Also in the newsroom.',
      aside: `<p class="mute">Notices from across the group.</p><p class="mt-m">${arrowLink('All notices', '/newsroom/')}</p>`
    })}
    <div class="artgrid">
      ${rel.map((x, i) => articleCard(x, i)).join('\n      ')}
    </div>
  </div>
</section>`;

  return page({
    title: raw(a.title),
    description: raw(a.excerpt),
    path: `/newsroom/${a.slug}/`,
    darkHero: false,
    crumbs: [{ label: 'Newsroom', href: '/newsroom/' }, { label: raw(a.title), href: `/newsroom/${a.slug}/` }],
    body
  });
}

module.exports = { index, article };
