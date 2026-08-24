'use strict';
const { site } = require('../../content/site.js');
const { esc, t, raw, note, eyebrow } = require('../lib.js');
const { page } = require('../layout.js');
const { pageHero, shead, callout, fmtDate, d } = require('../parts.js');

const DL_ICON = `<svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
      <path d="M8 2v8M4.5 6.5L8 10l3.5-3.5M2.5 13h11" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;

function docRow(doc) {
  if (doc.placeholder) note(`Investor document — ${raw(doc.title)} (file not supplied)`);
  return `<tr data-year="${esc(doc.year)}" data-date="${esc(doc.date)}" data-title="${esc(raw(doc.title).toLowerCase())}">
        <td><span class="dtable__title">${t(doc.title)}</span></td>
        <td><span class="dtable__meta">${esc(fmtDate(doc.date))}</span></td>
        <td><span class="dtable__meta">${esc(doc.kind)} &middot; ${t(doc.size)}</span></td>
        <td><a class="dtable__dl" href="${esc(raw(doc.href))}">${DL_ICON}<span>Download</span></a></td>
      </tr>`;
}

function tabPanel(tab, i) {
  const docs = site.investors.documents.filter((x) => x.tab === tab.id);
  const yrs = [...new Set(docs.map((x) => x.year))].sort().reverse();

  return `<div class="tabpanel" id="panel-${esc(tab.id)}" role="tabpanel" aria-labelledby="tab-${esc(tab.id)}"${i === 0 ? '' : ' hidden'} data-tabpanel>
    <div class="selectrow">
      <label class="field" style="max-width:190px">
        <span class="field__label">Year</span>
        <select data-doc-year>
          <option value="all">All years</option>
          ${yrs.map((y) => `<option value="${esc(y)}">${esc(y)}</option>`).join('')}
        </select>
      </label>
      <p class="toolbar__count" role="status" aria-live="polite" data-doc-count>${docs.length} documents</p>
    </div>
    <div class="tablewrap">
      <table class="dtable" data-doctable>
        <caption class="vh">${esc(tab.label)}</caption>
        <thead>
          <tr>
            <th scope="col" aria-sort="none" data-sort-key="title">
              <button class="dtable__sort" type="button">Document <span class="dtable__arrow" aria-hidden="true">&#9660;</span></button>
            </th>
            <th scope="col" aria-sort="descending" data-sort-key="date">
              <button class="dtable__sort" type="button">Date <span class="dtable__arrow" aria-hidden="true">&#9660;</span></button>
            </th>
            <th scope="col">Format</th>
            <th scope="col"><span class="vh">Download</span></th>
          </tr>
        </thead>
        <tbody>
          ${docs.sort((a, b) => b.date.localeCompare(a.date)).map(docRow).join('\n          ')}
        </tbody>
      </table>
    </div>
    <p class="empty" hidden data-doc-empty style="margin-top:24px">No document filed for that year.</p>
  </div>`;
}

function investors() {
  const iv = site.investors;

  const body = `${pageHero({
    label: iv.eyebrow,
    title: iv.heading,
    lede: iv.lede,
    meta: [
      { k: 'Documents', v: String(iv.documents.length) },
      { k: 'Held', v: 'Privately' }
    ]
  })}

<section class="section">
  <div class="shell">
    <div class="callout rise" style="margin-bottom:56px">
      <div>
        <h2 class="d3">A note on status</h2>
        <p>${t(iv.notice)}</p>
      </div>
    </div>

    <div class="rise" data-investors>
      <div class="tabs" role="tablist" aria-label="Investor documents">
        ${iv.tabs
          .map(
            (tb, i) => `<button class="tab" type="button" role="tab" id="tab-${esc(tb.id)}"
          aria-controls="panel-${esc(tb.id)}" aria-selected="${i === 0}" tabindex="${i === 0 ? '0' : '-1'}">${esc(tb.label)}</button>`
          )
          .join('\n        ')}
      </div>
      ${iv.tabs.map(tabPanel).join('\n      ')}
    </div>
  </div>
</section>

${callout({
  heading: 'Governance and conduct.',
  body: 'The board, its standing committees and the code every person working for the group is held to.',
  label: 'Board of directors',
  href: '/board/'
})}`;

  return page({
    title: 'Investors',
    description: 'Annual reports, quarterly results, announcements and policies published by Goyal Group of Companies.',
    path: '/investors/',
    darkHero: true,
    crumbs: [{ label: 'Investors', href: '/investors/' }],
    body
  });
}

function mediaKit() {
  const mk = site.mediaKit;

  const groups = mk.groups
    .map(
      (g, gi) => `<section class="mt-l rise" ${d(gi)}>
      <h3 class="d3" style="margin-bottom:22px">${esc(g.name)}</h3>
      <div class="rows">
        ${g.items
          .map((it) => {
            if (it.placeholder) note(`Media kit asset — ${raw(it.title)} (file not supplied)`);
            return `<div class="row">
          <span class="row__title">${t(it.title)}</span>
          <span class="row__meta">${esc(it.kind)} &middot; ${t(it.size)}</span>
          <span class="row__action"><a class="dtable__dl" href="${esc(raw(it.href))}">${DL_ICON}<span>Download</span></a></span>
        </div>`;
          })
          .join('\n        ')}
      </div>
    </section>`
    )
    .join('\n    ');

  const body = `${pageHero({
    label: mk.eyebrow,
    title: mk.heading,
    lede: mk.lede,
    meta: [{ k: 'Asset groups', v: String(mk.groups.length) }, { k: 'Press desk', v: 'press@goc' }]
  })}

<section class="section">
  <div class="shell grid">
    <div class="col-12 lg-8 rise">
      ${eyebrow('Downloads')}
      <h2 class="d2">Assets, as supplied.</h2>
      ${groups}
    </div>
    <aside class="col-12 lg-3 lg-start-10 rise" style="--d:80ms">
      <div class="toc">
        <h2>Terms of use</h2>
        <ul>
          ${mk.usage.map((u) => `<li style="color:var(--charcoal-mute);font-size:.9375rem;line-height:1.6">${t(u)}</li>`).join('\n          ')}
        </ul>
        <p class="mt-m"><a class="alink" href="/contact/?enquiry=media">Press desk<span class="alink__arrow" aria-hidden="true">&#8594;</span></a></p>
      </div>
    </aside>
  </div>
</section>

${callout({
  heading: 'Looking for a statement.',
  body: 'Notices and announcements from the group and its companies are published in the newsroom.',
  label: 'Newsroom',
  href: '/newsroom/'
})}`;

  return page({
    title: 'Media Kit',
    description: 'Logos, portraits and the group fact sheet for Goyal Group of Companies.',
    path: '/media-kit/',
    darkHero: true,
    crumbs: [{ label: 'Newsroom', href: '/newsroom/' }, { label: 'Media Kit', href: '/media-kit/' }],
    body
  });
}

module.exports = { investors, mediaKit };
