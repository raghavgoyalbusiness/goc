'use strict';
const { site } = require('../../content/site.js');
const { esc, t, raw, note, figure, eyebrow } = require('../lib.js');
const { page } = require('../layout.js');
const { pageHero, shead, callout, numCard, d } = require('../parts.js');

const eraOf = (year) => {
  const e = site.eras.find((x) => x.from && year >= x.from && year <= x.to);
  return e ? e.id : 'all';
};

module.exports = function legacy() {
  const f = site.founderStory;

  const chips = site.eras
    .map(
      (e, i) => `<button class="chip" type="button" data-era="${esc(e.id)}" aria-pressed="${i === 0 ? 'true' : 'false'}">
      ${esc(e.label)}<span class="chip__x" aria-hidden="true">&times;</span>
    </button>`
    )
    .join('\n      ');

  /* SCENE 3 — the brass thread draws itself as the timeline scrolls past.
     The stage is sticky beside the milestones; the marker position maps to
     scroll progress through this section. Cards work on their own without it. */
  const items = site.timeline
    .map((m, i) => {
      if (m.placeholder) note(`Timeline milestone — ${m.year} ${raw(m.title)}`);
      const id = `ms-${m.year}`;
      return `<li class="vtl__item rise" data-era="${eraOf(m.year)}" data-ms="${i}" ${d(i % 5)}>
      <span class="vtl__year">${m.year}</span>
      <div class="vtl__body">
        <h3 class="vtl__title">${t(m.title)}</h3>
        <p class="vtl__text">${t(m.body)}</p>
        <button class="ms__toggle" type="button" aria-expanded="false" aria-controls="${id}">
          <span data-ms-word>More on this</span><span aria-hidden="true" data-ms-sign>+</span>
        </button>
        <div class="ms__detail" id="${id}"><div><p>${t(m.detail)}</p></div></div>
      </div>
    </li>`;
    })
    .join('\n        ');

  const body = `${pageHero({
    label: 'Legacy and heritage',
    title: 'A record kept since 1969.',
    lede: site.positioning,
    meta: [
      { k: 'Founded', v: String(site.founded) },
      { k: 'Years', v: String(site.years) },
      { k: 'Generations', v: 'Three' }
    ]
  })}

<section class="section">
  <div class="shell grid">
    <div class="col-12 lg-6 rise">
      ${eyebrow(f.eyebrow)}
      <h2 class="d2">${t(f.heading)}</h2>
      <div class="prose prose--serif mt-m">
        ${f.body.map((p) => `<p>${t(p)}</p>`).join('\n        ')}
      </div>
    </div>
    <div class="col-12 lg-5 lg-start-7 rise" style="--d:120ms">
      ${figure({ image: f.image, tone: 'navy', ratio: '3 / 4', caption: 'Photograph: ' + raw(f.image.alt) })}
    </div>
  </div>
</section>

<section class="section section--paper-warm" id="timeline">
  <div class="shell">
    ${shead({
      label: 'Timeline',
      heading: `${site.founded} to the present.`,
      aside: '<p class="mute">Dates marked for confirmation are held pending the family record.</p>'
    })}
    <div class="toolbar rise">
      <div class="chips" data-eras role="group" aria-label="Filter by era">
        ${chips}
      </div>
      <p class="toolbar__count" role="status" aria-live="polite" data-era-count>${site.timeline.length} milestones</p>
    </div>
  </div>

  <div class="thread" data-thread>
    <div class="thread__stage threadstage stage" data-scene="thread" aria-hidden="true">
      <div class="stage__fallback" style="position:absolute;inset:0;background-image:radial-gradient(circle at 1px 1px,rgba(184,135,59,.16) 1px,transparent 0);background-size:5px 5px"></div>
      <canvas class="stage__canvas" data-scene-canvas></canvas>
      <p class="stage__note">The thread, 1969 to now</p>
    </div>
    <div class="thread__items">
      <ol class="vtl vtl--thread" data-milestones>
        ${items}
      </ol>
      <p class="empty" hidden data-era-empty>
        <span style="display:block;font-family:var(--serif);font-size:1.5rem;color:var(--ink);margin-bottom:8px">No milestones in that era.</span>
        Choose another period, or show all years.
      </p>
    </div>
  </div>
</section>

<section class="section">
  <div class="shell">
    ${shead({ label: 'Values', heading: 'Four things we do not trade away.' })}
    <div class="cards cards--2">
      ${site.values.map((v, i) => numCard(v, i)).join('\n      ')}
    </div>
  </div>
</section>

${callout({
  heading: 'The people who hold it.',
  body: 'The board and the leadership of the group and its companies.',
  label: 'Leadership',
  href: '/leadership/'
})}`;

  return page({
    title: 'Legacy and Heritage',
    description: `The history of Goyal Group of Companies from ${site.founded}: the founder story, the full timeline and the values the group is run on.`,
    path: '/legacy/',
    darkHero: true,
    crumbs: [{ label: 'Group', href: '/group/' }, { label: 'Legacy and Heritage', href: '/legacy/' }],
    body
  });
};
