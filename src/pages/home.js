'use strict';
const { site } = require('../../content/site.js');
const { esc, t, raw, note, lines, figure, eyebrow, arrowLink } = require('../lib.js');
const { page } = require('../layout.js');
const { shead, numCard, plate, articleCard, d } = require('../parts.js');

/* SCENE 1 — interlocking industrial plates behind the headline.
   The canvas is decorative; the scrim guarantees text contrast, and a
   flat navy field stands in wherever WebGL is unavailable or on mobile. */
function heroSection() {
  const h = site.hero;
  return `<section class="hero">
  <div class="hero__stage stage" data-scene="plates" aria-hidden="true">
    <div class="stage__fallback hero__bg"></div>
    <canvas class="stage__canvas" data-scene-canvas></canvas>
  </div>
  <div class="hero__scrim" aria-hidden="true"></div>
  <div class="hero__inner shell">
    <div class="hero__copy rise">
      ${eyebrow(h.eyebrow)}
      <h1 class="d1 hero__headline">${lines(h.headline)}</h1>
      <p class="hero__standfirst">${t(h.standfirst)}</p>
      <p class="hero__cta">${arrowLink(h.cta.label, h.cta.href)}</p>
    </div>
  </div>
  <p class="hero__scroll" aria-hidden="true"><i></i>Scroll</p>
  <span class="vh">Hero imagery: ${esc(raw(h.image.alt))}</span>
</section>`;
}

function metricsSection() {
  const cells = site.metrics
    .map((m, i) => {
      if (m.placeholder) note(`Metric — ${raw(m.label)}`);
      const numeric = typeof m.value === 'number';
      const value = numeric
        ? `<span class="metric__value" data-count="${m.value}" data-suffix="${esc(m.suffix || '')}">${m.value}${esc(m.suffix || '')}</span>`
        : `<span class="metric__value">${t(m.value)}</span>`;
      return `<div class="metric rise" ${d(i)}>
        ${value}
        <p class="metric__label">${t(m.label)}</p>
        <p class="metric__note">${t(m.note || '')}</p>
      </div>`;
    })
    .join('\n      ');

  return `<section class="section section--tight metrics" aria-label="The group at a glance">
  <div class="shell">
    <div class="metrics__grid">
      ${cells}
    </div>
  </div>
</section>`;
}

function groupSection() {
  const g = site.group;
  return `<section class="section section--paper-warm" id="group">
  <div class="shell grid">
    <div class="col-12 lg-6 rise">
      ${eyebrow(g.eyebrow)}
      <h2 class="d2">${t(g.heading)}</h2>
      <div class="prose prose--serif mt-m">
        ${g.body.map((p) => `<p>${t(p)}</p>`).join('\n        ')}
      </div>
      <p class="mt-l">${arrowLink('Read the group profile', '/group/')}</p>
    </div>
    <div class="col-12 lg-5 lg-start-7 rise" style="--d:120ms">
      ${figure({ image: g.image, tone: 'navy', ratio: '4 / 5', caption: 'Photograph: ' + raw(g.image.alt) })}
    </div>
  </div>
</section>`;
}

function businessesSection() {
  const b = site.businessesIntro;
  return `<section class="section" id="businesses">
  <div class="shell">
    ${shead({
      label: b.eyebrow,
      heading: b.heading,
      aside: `<p class="mute">${t(b.body)}</p><p class="mt-m">${arrowLink('All businesses', '/businesses/')}</p>`
    })}
    <div class="plates">
      ${site.companies.map((c, i) => plate(c, i)).join('\n      ')}
    </div>
  </div>
</section>`;
}

function legacySection() {
  const items = site.timeline
    .slice(0, 6)
    .map((m, i) => {
      if (m.placeholder) note(`Timeline milestone — ${m.year} ${raw(m.title)}`);
      return `<li class="htl__item rise" ${d(i)}>
        <span class="htl__year">${m.year}</span>
        <h3 class="htl__title">${t(m.title)}</h3>
        <p class="htl__body">${t(m.body)}</p>
      </li>`;
    })
    .join('\n      ');

  return `<section class="section section--paper-warm" id="legacy">
  <div class="shell">
    ${shead({
      label: 'Legacy',
      heading: 'From one shopfront to four businesses.',
      aside: `<p class="mute">A short record of the group from ${site.founded} to the present.</p><p class="mt-m">${arrowLink('The full record', '/legacy/')}</p>`
    })}
    <div class="htl">
      <ol class="htl__track">
        ${items}
      </ol>
      <p class="htl__hint">Scroll the timeline &#8594;</p>
    </div>
  </div>
</section>`;
}

function chairmanSection() {
  const c = site.chairman;
  return `<section class="section section--ink" id="chairman">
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

function responsibilitySection() {
  const r = site.responsibility;
  return `<section class="section" id="responsibility">
  <div class="shell">
    ${shead({
      label: r.eyebrow,
      heading: r.heading,
      aside: `<p class="mute">${t(r.statement[0])}</p><p class="mt-m">${arrowLink('How we report it', '/responsibility/')}</p>`
    })}
    <div class="cards cards--3">
      ${r.pillars.map((p, i) => numCard(p, i)).join('\n      ')}
    </div>
  </div>
</section>`;
}

/* Three most recent articles, taken from the data file by date. */
function newsSection() {
  const latest = [...site.news].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  return `<section class="section section--paper-warm" id="newsroom">
  <div class="shell">
    ${shead({
      label: 'Newsroom',
      heading: 'Notices and announcements.',
      aside: `<p class="mute">Statements from the group and its companies.</p><p class="mt-m">${arrowLink('All notices', '/newsroom/')}</p>`
    })}
    <div class="artgrid">
      ${latest.map((a, i) => articleCard(a, i)).join('\n      ')}
    </div>
  </div>
</section>`;
}

module.exports = function home() {
  const body = [
    heroSection(),
    metricsSection(),
    groupSection(),
    businessesSection(),
    legacySection(),
    chairmanSection(),
    responsibilitySection(),
    newsSection()
  ].join('\n\n');

  return page({ title: '', description: site.description, path: '/', darkHero: true, body });
};
