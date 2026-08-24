'use strict';
const { site } = require('../../content/site.js');
const { t, eyebrow } = require('../lib.js');
const { page } = require('../layout.js');
const { pageHero, shead, callout, numCard, personCard, peopleData } = require('../parts.js');

function chairmanBand() {
  const c = site.chairman;
  return `<section class="section section--ink">
  <div class="shell grid">
    <div class="col-12 lg-8 rise">
      ${eyebrow(c.eyebrow)}
      <figure class="quote">
        <span class="quote__mark" aria-hidden="true">&ldquo;</span>
        <blockquote class="quote__text">${t(c.quote)}</blockquote>
        <figcaption class="quote__sig">
          <span class="quote__name">${t(c.name)}</span>
          <span class="quote__role">${t(c.title)}</span>
        </figcaption>
      </figure>
    </div>
  </div>
</section>`;
}

function leadership() {
  const body = `${pageHero({
    label: 'Leadership',
    title: 'The people who hold it.',
    lede: 'The group is directed by its family shareholders and run day to day by the leadership of each company.',
    meta: [
      { k: 'Leadership', v: String(site.leadership.length) },
      { k: 'Generations active', v: 'Two' }
    ]
  })}

${chairmanBand()}

<section class="section">
  <div class="shell">
    ${shead({
      label: 'Group leadership',
      heading: 'Office by office.',
      aside: '<p class="mute">Names are held for confirmation. Select an office to read what it is responsible for.</p>'
    })}
    <div class="people">
      ${site.leadership.map((p, i) => personCard(p, i, 'leadership')).join('\n      ')}
    </div>
    ${peopleData(site.leadership, 'leadership')}
  </div>
</section>

${callout({
  heading: 'The board.',
  body: 'Directors, committees and the process the group is governed through.',
  label: 'Board of directors',
  href: '/board/'
})}`;

  return page({
    title: 'Leadership',
    description: 'The leadership of Goyal Group of Companies and its group companies.',
    path: '/leadership/',
    darkHero: true,
    crumbs: [{ label: 'Group', href: '/group/' }, { label: 'Leadership', href: '/leadership/' }],
    body
  });
}

function board() {
  const body = `${pageHero({
    label: 'Board of directors',
    title: 'How the group is governed.',
    lede: 'The board sets conduct, credit policy and reporting for the group, and appoints the leadership of each company.',
    meta: [
      { k: 'Directors and officers', v: String(site.board.length) },
      { k: 'Committees', v: String(site.committees.length) }
    ]
  })}

<section class="section">
  <div class="shell">
    ${shead({
      label: 'The board',
      heading: 'Directors and officers.',
      aside: '<p class="mute">Names and appointment dates are held for confirmation. Select a seat to read its remit.</p>'
    })}
    <div class="people">
      ${site.board.map((p, i) => personCard(p, i, 'board')).join('\n      ')}
    </div>
    ${peopleData(site.board, 'board')}
  </div>
</section>

<section class="section section--paper-warm">
  <div class="shell">
    ${shead({
      label: 'Committees',
      heading: 'Three standing committees.',
      aside: '<p class="mute">Each committee reports to the board and keeps its own minutes.</p>'
    })}
    <div class="cards cards--3">
      ${site.committees.map((c, i) => numCard(c, i)).join('\n      ')}
    </div>
  </div>
</section>

<section class="section">
  <div class="shell grid">
    <div class="col-12 lg-7 rise">
      ${eyebrow('Governance')}
      <h2 class="d2">Conduct is set once, for everyone.</h2>
      <div class="prose mt-m">
        <p class="mute">Each company keeps its own accounts and answers for its own customers. What the board holds in common is the standard of conduct, the credit policy and the reporting calendar.</p>
        <p class="mute">The group is privately held. It publishes what lenders, counterparties and regulators need, and it publishes it as filed.</p>
      </div>
      <p class="mt-l"><a class="btn" href="/code-of-conduct/">Read the code of conduct</a></p>
    </div>
  </div>
</section>

${callout({
  heading: 'Reports and disclosures.',
  body: 'Annual reports, quarterly results, announcements and the group’s policies.',
  label: 'Investors',
  href: '/investors/'
})}`;

  return page({
    title: 'Board of Directors',
    description: 'The board of Goyal Group of Companies, its standing committees and how the group is governed.',
    path: '/board/',
    darkHero: true,
    crumbs: [{ label: 'Group', href: '/group/' }, { label: 'Board of Directors', href: '/board/' }],
    body
  });
}

module.exports = { leadership, board };
