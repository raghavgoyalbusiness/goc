'use strict';
const { site } = require('../../content/site.js');
const { esc, t, raw, note, figure, eyebrow } = require('../lib.js');
const { page } = require('../layout.js');
const { pageHero, shead, callout, figures, numCard, plate, sectorKey, d } = require('../parts.js');

const sectors = () => {
  const seen = [];
  site.companies.forEach((c) => { if (!seen.includes(c.sector)) seen.push(c.sector); });
  return seen;
};

/* SCENE 2 — one node per vertical, joined by brass lines. Each node has a
   real anchor over it so the scene is keyboard reachable and works without
   WebGL; the canvas only draws what the anchors already describe. */
function nodeStage() {
  const hits = site.companies
    .map(
      (c, i) => `<a class="nodestage__hit" href="/businesses/${c.slug}/" data-node="${i}" aria-label="${esc(raw(c.name))} — ${esc(raw(c.sector))}"></a>`
    )
    .join('\n      ');

  return `<section class="nodestage stage" data-scene="nodes"
      data-nodes='${esc(JSON.stringify(site.companies.map((c) => ({ name: raw(c.name), href: `/businesses/${c.slug}/` }))))}'>
  <div class="stage__fallback" aria-hidden="true" style="position:absolute;inset:0;background-image:radial-gradient(circle at 1px 1px,rgba(184,135,59,.16) 1px,transparent 0);background-size:5px 5px"></div>
  <canvas class="stage__canvas" data-scene-canvas aria-hidden="true"></canvas>
  <div class="nodestage__links" data-node-links>
    ${hits}
  </div>
  <span class="nodestage__label" data-node-label aria-hidden="true"></span>
  <p class="stage__note">Four verticals, one balance sheet</p>
</section>`;
}

/* ── Index ──────────────────────────────────────────────────────── */
function index() {
  const chips = sectors()
    .map(
      (s) => `<button class="chip" type="button" data-chip="${esc(sectorKey(s))}" aria-pressed="false">
      ${esc(s)}<span class="chip__x" aria-hidden="true">&times;</span>
    </button>`
    )
    .join('\n      ');

  const body = `${pageHero({
    label: 'Businesses',
    title: 'Four companies. One standard of conduct.',
    lede: 'Each business is run on its own terms and held to the same account.',
    meta: [
      { k: 'Companies', v: String(site.companies.length) },
      { k: 'Sectors', v: String(sectors().length) },
      { k: 'Oldest', v: String(site.founded) }
    ]
  })}

${nodeStage()}

<section class="section" data-businesses-index>
  <div class="shell">
    <div class="toolbar rise">
      <div class="chips" data-chips role="group" aria-label="Filter by sector">
        <button class="chip" type="button" data-chip="all" aria-pressed="true">All sectors</button>
        ${chips}
      </div>
      <div style="display:flex;align-items:center;gap:22px">
        <p class="toolbar__count" role="status" aria-live="polite" data-count-out>${site.companies.length} companies</p>
        <div class="viewtoggle" role="group" aria-label="View">
          <button type="button" data-view="grid" aria-pressed="true">Grid</button>
          <button type="button" data-view="list" aria-pressed="false">List</button>
        </div>
      </div>
    </div>

    <div class="plates" data-plates>
      ${site.companies.map((c, i) => plate(c, i, { level: 2 })).join('\n      ')}
    </div>

    <div class="empty" hidden data-empty>
      <h3>No company in that sector.</h3>
      <p>Clear a filter to see the rest of the group, or view all four businesses.</p>
      <p class="mt-m"><button class="btn" type="button" data-clear-filters>Clear filters</button></p>
    </div>
  </div>
</section>

${callout({
  heading: 'Supply, partnership or investment.',
  body: 'Enquiries reach the group office in Sadar Bazar and are directed from there.',
  label: 'Contact the group',
  href: '/contact/',
  solid: true
})}`;

  return page({
    title: 'Businesses',
    description: 'The group companies of Goyal Group of Companies — NK Sales Centre, Anton, GOC Realty and GOC Ventures.',
    path: '/businesses/',
    darkHero: true,
    crumbs: [{ label: 'Businesses', href: '/businesses/' }],
    body
  });
}

/* ── Detail template ────────────────────────────────────────────── */
function detail(c) {
  if (c.establishedPlaceholder) note(`${raw(c.name)} — year established`);
  const others = site.companies.filter((o) => o.slug !== c.slug);
  const enquiryFor = { anton: 'business', 'goc-ventures': 'business', 'goc-realty': 'business' }[c.slug] || 'business';

  const body = `${pageHero({
    label: c.sector,
    title: c.name,
    lede: c.descriptor,
    meta: [
      { k: 'Established', v: String(c.established) },
      { k: 'Sector', v: c.sector },
      { k: 'Group', v: 'GOC' }
    ]
  })}

<section class="section">
  <div class="shell grid">
    <div class="col-12 lg-6 rise">
      ${eyebrow('Overview')}
      <div class="prose prose--serif">
        ${c.overview.map((p) => `<p>${t(p)}</p>`).join('\n        ')}
      </div>
    </div>
    <div class="col-12 lg-5 lg-start-7 rise" style="--d:120ms">
      ${figure({ image: c.hero, tone: 'navy', ratio: '4 / 5', caption: 'Photograph: ' + raw(c.hero.alt) })}
    </div>
  </div>
</section>

<section class="section section--paper-warm">
  <div class="shell">
    ${shead({ label: 'What we do', heading: 'The work, in three parts.' })}
    <div class="cards cards--3">
      ${c.whatWeDo.map((x, i) => numCard(x, i)).join('\n      ')}
    </div>
  </div>
</section>

<section class="section">
  <div class="shell">
    ${shead({
      label: 'Key numbers',
      heading: 'Where the company stands.',
      aside: '<p class="mute">Figures are reviewed once a year and stated as at the close of the last full year.</p>'
    })}
    ${figures(c.numbers)}
  </div>
</section>

<section class="section section--ink">
  <div class="shell grid">
    <div class="col-12 lg-6 rise">
      ${eyebrow('Get in touch')}
      <h2 class="d2">${t(c.contact.role)}</h2>
      <p class="lede mt-m">Write directly, or send an enquiry through the group office and it will be passed on.</p>
    </div>
    <div class="col-12 lg-5 lg-start-7 rise" style="--d:80ms">
      <dl class="rows" style="border-color:rgba(246,243,236,.2)">
        <div class="row" style="border-color:rgba(246,243,236,.2)">
          <dt class="row__title" style="color:var(--paper)">Email</dt>
          <dd class="row__meta" style="color:rgba(246,243,236,.7);margin:0">${t(c.contact.email)}</dd>
        </div>
        <div class="row" style="border-color:rgba(246,243,236,.2)">
          <dt class="row__title" style="color:var(--paper)">Website</dt>
          <dd class="row__meta" style="color:rgba(246,243,236,.7);margin:0">${t(c.external.label)}</dd>
        </div>
      </dl>
      <p class="mt-l"><a class="btn btn--ghost-light" href="/contact/?enquiry=${esc(enquiryFor)}">Send an enquiry</a></p>
    </div>
  </div>
</section>

<section class="section section--paper-warm">
  <div class="shell">
    ${shead({ label: 'Also in the group', heading: 'The other businesses.' })}
    <div class="plates">
      ${others.map((o, i) => plate(o, i)).join('\n      ')}
    </div>
  </div>
</section>`;

  return page({
    title: raw(c.name),
    description: `${raw(c.name)} — ${raw(c.sector)}. ${raw(c.descriptor)} A company of Goyal Group of Companies.`,
    path: `/businesses/${c.slug}/`,
    darkHero: true,
    crumbs: [{ label: 'Businesses', href: '/businesses/' }, { label: raw(c.name), href: `/businesses/${c.slug}/` }],
    body
  });
}

module.exports = { index, detail };
