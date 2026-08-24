'use strict';
const { site } = require('../../content/site.js');
const { esc, t, raw, note, figure, eyebrow, arrowLink } = require('../lib.js');
const { page } = require('../layout.js');
const { pageHero, shead, callout, numCard, fmtDate, d } = require('../parts.js');

const uniq = (k) => [...new Set(site.jobs.map((j) => j[k]))];

/* ── Careers index ─────────────────────────────────────────────── */
function index() {
  const c = site.careers;

  const sel = (key, label, values) => `<label class="field" style="max-width:230px;flex:1 1 190px">
        <span class="field__label">${esc(label)}</span>
        <select data-job-filter="${esc(key)}">
          <option value="all">All ${esc(label.toLowerCase())}</option>
          ${values.map((v) => `<option value="${esc(v)}">${esc(v)}</option>`).join('')}
        </select>
      </label>`;

  const rows = site.jobs
    .sort((a, b) => b.posted.localeCompare(a.posted))
    .map((j, i) => {
      if (j.placeholder) note(`Open role — ${raw(j.title)} (${raw(j.company)})`);
      return `<div class="row rise" ${d(i % 5)}
        data-job data-department="${esc(j.department)}" data-location="${esc(j.location)}" data-type="${esc(j.type)}">
        <span class="row__title"><a href="/careers/${j.slug}/">${t(j.title)}</a></span>
        <span class="row__meta"><span>${t(j.company)}</span><span>${t(j.department)}</span><span>${t(j.location)}</span><span>${t(j.type)}</span></span>
        <span class="row__action">${arrowLink('View role', `/careers/${j.slug}/`)}</span>
      </div>`;
    })
    .join('\n      ');

  const body = `${pageHero({
    label: c.eyebrow,
    title: c.heading,
    lede: c.intro,
    meta: [
      { k: 'Open roles', v: String(site.jobs.length) },
      { k: 'Based', v: 'Delhi' }
    ]
  })}

<section class="section">
  <div class="shell">
    ${shead({ label: 'Why GOC', heading: 'What the work is like here.' })}
    <div class="cards cards--3">
      ${c.culture.map((x, i) => numCard(x, i)).join('\n      ')}
    </div>
    <p class="mt-l">${arrowLink('Life at GOC', '/life-at-goc/')}</p>
  </div>
</section>

<section class="section section--paper-warm" id="roles" data-jobs>
  <div class="shell">
    ${shead({
      label: 'Open roles',
      heading: 'Currently hiring.',
      aside: '<p class="mute">Applications are read by the company hiring, not by an agency.</p>'
    })}

    <div class="rise">
      <div class="selectrow">
        ${sel('department', 'Departments', uniq('department').sort())}
        ${sel('location', 'Locations', uniq('location').sort())}
        ${sel('type', 'Types', uniq('type').sort())}
        <p class="toolbar__count" role="status" aria-live="polite" data-job-count>${site.jobs.length} open roles</p>
      </div>
    </div>

    <div class="rows joblist" data-joblist>
      ${rows}
    </div>

    <div class="empty" hidden data-job-empty>
      <h3>No role matches those filters.</h3>
      <p>Try widening one of them, or send a general application and we will keep it on file.</p>
      <p class="mt-m"><button class="btn" type="button" data-job-clear>Clear filters</button></p>
    </div>
  </div>
</section>

${callout({
  heading: c.generalCta.heading,
  body: c.generalCta.body,
  label: c.generalCta.label,
  href: c.generalCta.href,
  solid: true
})}`;

  return page({
    title: 'Careers',
    description: 'Open roles at Goyal Group of Companies and its group companies in Delhi.',
    path: '/careers/',
    darkHero: true,
    crumbs: [{ label: 'Careers', href: '/careers/' }],
    body
  });
}

/* ── Job detail + apply form ───────────────────────────────────── */
function job(j) {
  const meta = [
    { k: 'Company', v: j.company },
    { k: 'Department', v: j.department },
    { k: 'Location', v: j.location },
    { k: 'Type', v: j.type }
  ];

  const body = `${pageHero({
    label: `${raw(j.department)} · ${raw(j.type)}`,
    title: j.title,
    lede: j.summary,
    meta: [{ k: 'Company', v: j.company }, { k: 'Location', v: j.location }, { k: 'Posted', v: fmtDate(j.posted) }]
  })}

<section class="section">
  <div class="shell">
    <div class="jobmeta rise">
      ${meta.map((m) => `<div class="jobmeta__cell"><p class="jobmeta__k">${esc(m.k)}</p><p class="jobmeta__v">${t(m.v)}</p></div>`).join('\n      ')}
    </div>

    <div class="grid">
      <div class="col-12 lg-7 rise">
        <h2 class="d3" style="margin-bottom:20px">Responsibilities</h2>
        <ul class="speclist">
          ${j.responsibilities.map((r) => `<li>${t(r)}</li>`).join('\n          ')}
        </ul>

        <h2 class="d3" style="margin-bottom:20px">What we are looking for</h2>
        <ul class="speclist">
          ${j.requirements.map((r) => `<li>${t(r)}</li>`).join('\n          ')}
        </ul>

        <div class="callout" style="padding:32px 28px">
          <div>
            <h3 class="d4" style="margin-bottom:8px">How hiring works here</h3>
            <p>Applications are read by the company hiring. We reply to everyone, including where the answer is no.</p>
          </div>
        </div>
      </div>

      <div class="col-12 lg-4 lg-start-9 rise" style="--d:80ms">
        <div class="toc">
          <h2>At a glance</h2>
          <ul>
            <li><a href="/careers/">All open roles</a></li>
            <li><a href="/life-at-goc/">Life at GOC</a></li>
            <li><a href="/businesses/">The group companies</a></li>
            <li><a href="/contact/?enquiry=careers">Ask a question</a></li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section section--paper-warm" id="apply">
  <div class="shell grid">
    <div class="col-12 lg-7 rise">
      ${eyebrow('Apply')}
      <h2 class="d2">Send your application.</h2>
      <p class="lede mt-m">Everything marked with an asterisk is required. We answer within two working days.</p>

      <form class="form mt-l" data-apply-form data-role="${esc(raw(j.title))}" data-slug="${esc(j.slug)}" novalidate>
        <div class="form__pair">
          <label class="field">
            <span class="field__label">Full name <span class="field__req" aria-hidden="true">*</span></span>
            <input type="text" name="name" autocomplete="name" required aria-describedby="e-name">
            <span class="field__error" id="e-name">Please give the name we should address you by.</span>
          </label>
          <label class="field">
            <span class="field__label">Email <span class="field__req" aria-hidden="true">*</span></span>
            <input type="email" name="email" autocomplete="email" required aria-describedby="e-email">
            <span class="field__error" id="e-email">Please give an email address we can reply to.</span>
          </label>
        </div>
        <div class="form__pair">
          <label class="field">
            <span class="field__label">Telephone <span class="field__req" aria-hidden="true">*</span></span>
            <input type="tel" name="phone" autocomplete="tel" required aria-describedby="e-phone">
            <span class="field__error" id="e-phone">Please give a number we can reach you on.</span>
          </label>
          <label class="field">
            <span class="field__label">LinkedIn or portfolio</span>
            <input type="url" name="link" inputmode="url" placeholder="https://" aria-describedby="e-link">
            <span class="field__error" id="e-link">Please give a full address beginning with http.</span>
          </label>
        </div>

        <div class="field">
          <span class="field__label">Curriculum vitae <span class="field__req" aria-hidden="true">*</span></span>
          <label class="filedrop">
            <span class="filedrop__name" data-file-name>No file chosen. PDF, DOC or DOCX, up to 5 MB.</span>
            <input type="file" name="cv" accept=".pdf,.doc,.docx" required data-file-input>
            <span class="filedrop__btn">Choose file</span>
          </label>
          <span class="field__error" id="e-cv">Please attach a CV as PDF, DOC or DOCX, under 5 MB.</span>
        </div>

        <label class="field">
          <span class="field__label">Covering note <span class="field__req" aria-hidden="true">*</span></span>
          <textarea name="note" rows="6" required aria-describedby="e-note"></textarea>
          <span class="field__error" id="e-note">Please tell us briefly why this role.</span>
        </label>

        <label class="consent">
          <input type="checkbox" name="consent" required data-consent>
          <span>I agree that GOC may hold these details to consider my application, as set out in the <a href="/privacy/" style="border-bottom:1px solid var(--rule-strong)">privacy policy</a>. <span class="field__req" aria-hidden="true">*</span></span>
        </label>

        <p class="form__status" role="status" aria-live="polite" data-form-status></p>
        <div>
          <button class="btn btn--solid" type="submit" disabled data-submit>Send application</button>
        </div>
      </form>

      <div class="formdone" hidden data-form-done>
        <h3>Application received.</h3>
        <p data-done-msg></p>
        <p class="mt-m"><a class="alink" href="/careers/">Back to open roles<span class="alink__arrow" aria-hidden="true">&#8594;</span></a></p>
      </div>
    </div>
  </div>
</section>`;

  return page({
    title: raw(j.title),
    description: `${raw(j.title)} at ${raw(j.company)} — ${raw(j.location)}, ${raw(j.type)}. ${raw(j.summary)}`,
    path: `/careers/${j.slug}/`,
    darkHero: true,
    crumbs: [{ label: 'Careers', href: '/careers/' }, { label: raw(j.title), href: `/careers/${j.slug}/` }],
    body
  });
}

/* ── Life at GOC ───────────────────────────────────────────────── */
function life() {
  const l = site.lifeAtGoc;

  const body = `${pageHero({
    label: l.eyebrow,
    title: l.heading,
    lede: l.lede
  })}

<section class="section">
  <div class="shell grid">
    <div class="col-12 lg-6 rise">
      <div class="prose prose--serif">
        ${l.body.map((p) => `<p>${t(p)}</p>`).join('\n        ')}
      </div>
    </div>
    <div class="col-12 lg-5 lg-start-7 rise" style="--d:120ms">
      ${figure({ image: l.images[0], tone: 'navy', ratio: '4 / 5', caption: 'Photograph: ' + raw(l.images[0].alt) })}
    </div>
  </div>
</section>

<section class="section section--paper-warm">
  <div class="shell">
    ${shead({ label: 'How it works', heading: 'Three things that are true here.' })}
    <div class="cards cards--3">
      ${l.pillars.map((p, i) => numCard(p, i)).join('\n      ')}
    </div>
  </div>
</section>

<section class="section">
  <div class="shell">
    ${shead({ label: 'The premises', heading: 'Where the work happens.' })}
    <div class="cards cards--2">
      ${l.images
        .slice(1)
        .map((img, i) => `<div class="rise" ${d(i)}>${figure({ image: img, tone: 'navy', ratio: '3 / 2', caption: 'Photograph: ' + raw(img.alt) })}</div>`)
        .join('\n      ')}
    </div>
  </div>
</section>

${callout({
  heading: 'Open roles.',
  body: 'Filter by department, location and type. Applications are read by the company hiring.',
  label: 'See open roles',
  href: '/careers/',
  solid: true
})}`;

  return page({
    title: 'Life at GOC',
    description: 'What the working day is like at Goyal Group of Companies in Delhi.',
    path: '/life-at-goc/',
    darkHero: true,
    crumbs: [{ label: 'Careers', href: '/careers/' }, { label: 'Life at GOC', href: '/life-at-goc/' }],
    body
  });
}

module.exports = { index, job, life };
