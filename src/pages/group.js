'use strict';
const { site } = require('../../content/site.js');
const { t, raw, figure, eyebrow, arrowLink } = require('../lib.js');
const { page } = require('../layout.js');
const { pageHero, shead, callout, numCard, plate } = require('../parts.js');

module.exports = function group() {
  const g = site.group;

  const body = `${pageHero({
    label: 'The group',
    title: 'One house, four kinds of work.',
    lede: site.description,
    meta: [
      { k: 'Founded', v: String(site.founded) },
      { k: 'Headquarters', v: 'Delhi' },
      { k: 'Generations', v: 'Three' }
    ]
  })}

<section class="section">
  <div class="shell grid">
    <div class="col-12 lg-6 rise">
      <div class="prose prose--serif">
        ${g.body.map((p) => `<p>${t(p)}</p>`).join('\n        ')}
      </div>
    </div>
    <div class="col-12 lg-5 lg-start-7 rise" style="--d:120ms">
      ${figure({ image: g.image, tone: 'navy', ratio: '4 / 5', caption: 'Photograph: ' + raw(g.image.alt) })}
    </div>
  </div>
</section>

<section class="section section--paper-warm">
  <div class="shell">
    ${shead({ label: 'Values', heading: 'Four things we do not trade away.' })}
    <div class="cards cards--2">
      ${site.values.map((v, i) => numCard(v, i)).join('\n      ')}
    </div>
  </div>
</section>

<section class="section">
  <div class="shell">
    ${shead({
      label: 'Structure',
      heading: 'Held separately. Governed together.',
      aside: `<p class="mute">Each company keeps its own accounts, its own leadership and its own customers. Conduct, credit policy and reporting are set at group level.</p><p class="mt-m">${arrowLink('Board of directors', '/board/')}</p>`
    })}
    <div class="plates">
      ${site.companies.map((c, i) => plate(c, i)).join('\n      ')}
    </div>
  </div>
</section>

${callout({
  heading: 'The record from 1969.',
  body: 'The full timeline, the founder story, and how the group came to be held under one name.',
  label: 'Read the legacy',
  href: '/legacy/'
})}`;

  return page({
    title: 'About the Group',
    description: 'Goyal Group of Companies — a Delhi family business group founded in 1969, held across packaging and industrial materials, technology, property and early-stage investment.',
    path: '/group/',
    darkHero: true,
    crumbs: [{ label: 'About the Group', href: '/group/' }],
    body
  });
};
