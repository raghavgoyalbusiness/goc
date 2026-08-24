'use strict';
const { site } = require('../../content/site.js');
const { t, raw, note, eyebrow, arrowLink } = require('../lib.js');
const { page } = require('../layout.js');
const { pageHero, shead, callout, figures, numCard, d } = require('../parts.js');

function responsibility() {
  const r = site.responsibility;

  const programmes = r.programmes
    .map((p, i) => {
      if (p.placeholder) note(`Community programme ${i + 1} — name, partner and year`);
      return `<div class="row rise" ${d(i)}>
      <span class="row__title">${t(p.name)}</span>
      <span class="row__meta"><span>${t(p.partner)}</span><span>Since ${t(p.since)}</span></span>
      <span class="row__action row__meta">${t(p.body)}</span>
    </div>`;
    })
    .join('\n      ');

  const body = `${pageHero({
    label: r.eyebrow,
    title: r.heading,
    lede: r.statement[0],
    meta: [
      { k: 'Focus areas', v: String(r.pillars.length) },
      { k: 'Reported', v: 'Annually' }
    ]
  })}

<section class="section">
  <div class="shell grid">
    <div class="col-12 lg-7 rise">
      <div class="prose prose--serif">
        ${r.statement.map((p) => `<p>${t(p)}</p>`).join('\n        ')}
      </div>
    </div>
  </div>
</section>

<section class="section section--paper-warm">
  <div class="shell">
    ${shead({ label: 'Focus areas', heading: 'Three commitments, funded for the long term.' })}
    <div class="cards cards--3">
      ${r.pillars.map((p, i) => numCard(p, i, { detailKey: 'detail' })).join('\n      ')}
    </div>
  </div>
</section>

<section class="section section--ink">
  <div class="shell">
    ${shead({
      label: 'Impact',
      heading: 'What it has done so far.',
      aside: '<p class="mute">Figures are stated as at the close of the last full year and are unaudited.</p>'
    })}
    ${figures(r.metrics)}
  </div>
</section>

<section class="section">
  <div class="shell">
    ${shead({
      label: 'Community programmes',
      heading: 'Who we work with.',
      aside: `<p class="mute">Each programme is funded directly by the group.</p><p class="mt-m">${arrowLink('Sustainability', '/sustainability/')}</p>`
    })}
    <div class="rows">
      ${programmes}
    </div>
  </div>
</section>

${callout({
  heading: 'Working on something in these streets.',
  body: 'If your organisation works on schooling, skills or material recovery in this part of Delhi, write to us.',
  label: 'Start a conversation',
  href: '/contact/?enquiry=general'
})}`;

  return page({
    title: 'Responsibility',
    description: 'How Goyal Group of Companies supports education, livelihoods and material stewardship in Delhi.',
    path: '/responsibility/',
    darkHero: true,
    crumbs: [{ label: 'Responsibility', href: '/responsibility/' }],
    body
  });
}

function sustainability() {
  const s = site.sustainability;

  const commitments = s.commitments
    .map((c, i) => {
      if (c.placeholder) note(`Sustainability commitment ${i + 1} — target and year`);
      return `<div class="row rise" ${d(i)}>
      <span class="row__title">${t(c.year)}</span>
      <span class="row__meta" style="grid-column:span 2">${t(c.body)}</span>
    </div>`;
    })
    .join('\n      ');

  const body = `${pageHero({
    label: s.eyebrow,
    title: s.heading,
    lede: s.lede,
    meta: [
      { k: 'Reported areas', v: String(s.areas.length) },
      { k: 'Basis', v: 'Measured, not estimated' }
    ]
  })}

<section class="section">
  <div class="shell grid">
    <div class="col-12 lg-7 rise">
      <div class="prose prose--serif">
        ${s.statement.map((p) => `<p>${t(p)}</p>`).join('\n        ')}
      </div>
    </div>
  </div>
</section>

<section class="section section--paper-warm">
  <div class="shell">
    ${shead({ label: 'Where we report', heading: 'Three areas, measured separately.' })}
    <div class="cards cards--3">
      ${s.areas.map((a, i) => numCard(a, i, { detailKey: 'detail' })).join('\n      ')}
    </div>
  </div>
</section>

<section class="section section--ink">
  <div class="shell">
    ${shead({
      label: 'Measured',
      heading: 'The figures as they stand.',
      aside: '<p class="mute">Where a figure is not yet measured it is shown as unmeasured rather than estimated.</p>'
    })}
    ${figures(s.metrics)}
  </div>
</section>

<section class="section">
  <div class="shell">
    ${shead({
      label: 'Commitments',
      heading: 'What we have said we will do.',
      aside: '<p class="mute">Each commitment carries a target and the year it is measured against.</p>'
    })}
    <div class="rows">
      ${commitments}
    </div>
  </div>
</section>

${callout({
  heading: 'The wider programme.',
  body: 'Education, livelihoods and the community programmes the group funds directly.',
  label: 'Responsibility',
  href: '/responsibility/'
})}`;

  return page({
    title: 'Sustainability',
    description: 'How Goyal Group of Companies measures and reduces material and energy use across its packaging business.',
    path: '/sustainability/',
    darkHero: true,
    crumbs: [{ label: 'Responsibility', href: '/responsibility/' }, { label: 'Sustainability', href: '/sustainability/' }],
    body
  });
}

module.exports = { responsibility, sustainability };
