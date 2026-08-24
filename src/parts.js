'use strict';
const { esc, t, raw, note, figure, eyebrow, arrowLink } = require('./lib.js');

const STAGGER = 80; // ms between siblings, per the motion spec
const d = (i) => `style="--d:${Math.min(i, 8) * STAGGER}ms"`;

/** Interior page hero — navy band, eyebrow, title, lede, optional meta row. */
function pageHero({ label, title, lede, meta = [], stage = '' }) {
  const metaRow = meta.length
    ? `<p class="phero__meta">${meta.map((m) => `<span>${esc(m.k)} <b>${t(m.v)}</b></span>`).join('\n      ')}</p>`
    : '';
  return `<section class="phero">
  ${stage}
  <div class="phero__inner shell">
    ${eyebrow(label)}
    <h1 class="d1">${t(title)}</h1>
    ${lede ? `<p class="lede">${t(lede)}</p>` : ''}
    ${metaRow}
  </div>
</section>`;
}

/** Section head, optionally with an aside column. */
function shead({ label, heading, aside = '', level = 2 }) {
  const h = `h${level}`;
  if (!aside) {
    return `<div class="shead rise">
      ${eyebrow(label)}
      <${h} class="d2">${t(heading)}</${h}>
    </div>`;
  }
  return `<div class="shead shead--split rise">
      <div>
        ${eyebrow(label)}
        <${h} class="d2">${t(heading)}</${h}>
      </div>
      <div class="shead__aside">${aside}</div>
    </div>`;
}

function callout({ heading, body, label, href, solid = false }) {
  return `<section class="section section--tight">
  <div class="shell">
    <div class="callout rise">
      <div>
        <h2 class="d3">${t(heading)}</h2>
        <p>${t(body)}</p>
      </div>
      <p><a class="btn ${solid ? 'btn--solid' : ''}" href="${esc(raw(href))}">${t(label)}</a></p>
    </div>
  </div>
</section>`;
}

function figures(items) {
  return `<div class="figures rise">
  ${items
    .map((f) => {
      if (f.placeholder) note(`Figure — ${raw(f.label)}`);
      return `<div class="figure-cell">
      <span class="figure-cell__v">${t(f.value)}</span>
      <p class="figure-cell__l">${t(f.label)}</p>
      ${f.note ? `<p class="figure-cell__n">${t(f.note)}</p>` : ''}
    </div>`;
    })
    .join('\n  ')}
</div>`;
}

/** Numbered card, used for values, pillars, culture and "what we do". */
function numCard(item, i, { titleKey = 'title', bodyKey = 'body', detailKey = null } = {}) {
  return `<article class="card rise" ${d(i)}>
      <span class="card__num">${String(i + 1).padStart(2, '0')}</span>
      <h3 class="card__title">${t(item[titleKey] ?? item.name)}</h3>
      <p class="card__body">${t(item[bodyKey])}</p>
      ${detailKey && item[detailKey] ? `<p class="card__detail">${t(item[detailKey])}</p>` : ''}
    </article>`;
}

/** Business plate. */
function plate(c, i, { level = 3 } = {}) {
  const h = `h${level}`;
  return `<article class="plate rise" data-sector="${esc(sectorKey(c.sector))}" ${d(i)}>
  <p class="plate__sector">${t(c.sector)}</p>
  <${h} class="plate__name"><a class="plate__link" href="/businesses/${c.slug}/">${t(c.name)}</a></${h}>
  <p class="plate__desc">${t(c.descriptor)}</p>
  <div class="plate__foot">
    <span class="plate__est">Est. ${t(c.established)}</span>
    <span class="plate__more" aria-hidden="true">Read more <span>&#8594;</span></span>
  </div>
</article>`;
}

const sectorKey = (s) => raw(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Portrait card that opens the people modal. */
function personCard(p, i, group) {
  if (p.placeholder) note(`${group} — name and biography for ${raw(p.title)}, ${raw(p.company)}`);
  const tags = [p.company, p.generation, p.since ? `Since ${raw(p.since)}` : ''].filter(Boolean);
  return `<article class="person rise" ${d(i)}>
      ${figure({ image: { ...p.image, label: `Portrait — ${raw(p.title)}` }, tone: 'navy', ratio: '4 / 5' })}
      <div class="person__body">
        <h3 class="person__title">${t(p.title)}</h3>
        <p class="person__name">${t(p.name)}</p>
        <p class="person__tags">${tags.map((x) => `<span>${esc(raw(x))}</span>`).join('')}</p>
        <button class="person__toggle" type="button" data-person="${i}" data-person-group="${esc(group)}">
          <span>Read biography</span>
          <span aria-hidden="true">&#8594;</span>
        </button>
      </div>
    </article>`;
}

/** Serialised people data for the modal, emitted as JSON. */
function peopleData(list, group) {
  const payload = list.map((p) => ({
    title: raw(p.title),
    name: raw(p.name),
    company: raw(p.company),
    generation: raw(p.generation || ''),
    since: p.since ? raw(p.since) : '',
    committees: p.committees || [],
    bio: raw(p.bio),
    alt: raw(p.image.alt)
  }));
  return `<script type="application/json" data-people="${esc(group)}">${JSON.stringify(payload).replace(/</g, '\\u003c')}</script>`;
}

/** Newsroom card. */
function articleCard(a, i) {
  if (a.placeholder) note(`Newsroom article — ${raw(a.title)}`);
  return `<article class="artcard rise" ${d(i)}
      data-category="${esc(raw(a.category))}" data-year="${esc(a.date.slice(0, 4))}"
      data-search="${esc((raw(a.title) + ' ' + raw(a.excerpt) + ' ' + raw(a.category)).toLowerCase())}">
      <p class="news__meta">
        <span>${esc(fmtDate(a.date))}</span>
        <span class="news__dot" aria-hidden="true"></span>
        <span class="news__cat">${t(a.category)}</span>
      </p>
      <h3 class="artcard__title"><a class="artcard__link" href="/newsroom/${a.slug}/">${t(a.title)}</a></h3>
      <p class="artcard__excerpt">${t(a.excerpt)}</p>
      <div class="artcard__foot"><span class="alink">Read<span class="alink__arrow" aria-hidden="true">&#8594;</span></span></div>
    </article>`;
}

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
function fmtDate(iso) {
  const [y, m, dd] = iso.split('-').map(Number);
  return `${dd} ${MONTHS[m - 1]} ${y}`;
}

module.exports = { pageHero, shead, callout, figures, numCard, plate, sectorKey, personCard, peopleData, articleCard, fmtDate, d, STAGGER, arrowLink };
