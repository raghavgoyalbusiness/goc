'use strict';
const { site } = require('../../content/site.js');
const { esc, t, raw, note, eyebrow, arrowLink } = require('../lib.js');
const { page } = require('../layout.js');
const { pageHero, shead, callout, numCard, d } = require('../parts.js');

/* ── Contact ───────────────────────────────────────────────────── */
function contact() {
  const c = site.contact;

  const options = c.enquiryTypes
    .map((x) => `<option value="${esc(x.value)}">${esc(x.label)}</option>`)
    .join('\n            ');

  /* The confirmation names the department an enquiry type routes to. */
  const routing = JSON.stringify(
    Object.fromEntries(c.enquiryTypes.map((x) => [x.value, { dept: raw(x.dept), email: raw(x.email) }]))
  );

  const officeTabs = c.offices
    .map(
      (o, i) => `<button class="tab" type="button" role="tab" id="otab-${esc(o.id)}" aria-controls="opanel-${esc(o.id)}"
        aria-selected="${i === 0}" tabindex="${i === 0 ? '0' : '-1'}">${esc(o.name)}</button>`
    )
    .join('\n        ');

  const officePanels = c.offices
    .map((o, i) => {
      if (o.placeholder) note(`Office address — ${raw(o.name)}`);
      return `<div class="tabpanel" id="opanel-${esc(o.id)}" role="tabpanel" aria-labelledby="otab-${esc(o.id)}"${i === 0 ? '' : ' hidden'} data-tabpanel>
        <div class="grid">
          <div class="col-12 lg-5">
            <address class="prose" style="line-height:1.8">
              <strong style="font-weight:500">${esc(o.name)}</strong><br>
              ${o.lines.map((l) => t(l)).join('<br>\n              ')}
            </address>
            <dl class="rows mt-m" style="border-top:0">
              ${o.phone ? `<div class="row" style="padding:16px 0"><dt class="row__meta">Telephone</dt><dd class="row__meta" style="margin:0">${t(o.phone)}</dd></div>` : ''}
              <div class="row" style="padding:16px 0"><dt class="row__meta">Email</dt><dd class="row__meta" style="margin:0">${t(o.email)}</dd></div>
              <div class="row" style="padding:16px 0"><dt class="row__meta">Hours</dt><dd class="row__meta" style="margin:0">${esc(o.hours)}</dd></div>
            </dl>
          </div>
          <div class="col-12 lg-6 lg-start-7">
            <div class="map">
              <div class="map__frame" role="img" aria-label="${esc(raw(o.mapAlt))}">
                <span class="map__grid" aria-hidden="true"></span>
                <span class="map__pin" aria-hidden="true">
                  <span class="map__dot"></span>
                  <span class="map__label">${esc(raw(o.city))}</span>
                </span>
              </div>
              <p class="imgph__caption">Map placeholder. Replace with an embedded map before launch.</p>
            </div>
          </div>
        </div>
      </div>`;
    })
    .join('\n      ');

  const departments = c.departments
    .map((dp, i) => {
      note(`Contact details — ${raw(dp.name)}`);
      return `<div class="row rise" ${d(i % 5)}>
      <span class="row__title">${t(dp.name)}</span>
      <span class="row__meta"><span>${t(dp.role)}</span></span>
      <span class="row__action row__meta">${t(dp.email)}${dp.phone ? ` &nbsp;·&nbsp; ${t(dp.phone)}` : ''}</span>
    </div>`;
    })
    .join('\n      ');

  const body = `${pageHero({
    label: c.eyebrow,
    title: c.heading,
    lede: c.intro,
    meta: [
      { k: 'Registered office', v: 'Sadar Bazar, Delhi' },
      { k: 'Response', v: 'Two working days' }
    ]
  })}

<section class="section">
  <div class="shell grid">
    <div class="col-12 lg-7 rise">
      ${eyebrow('Business enquiry')}
      <h2 class="d2">Tell us what you need.</h2>

      <form class="form mt-l" data-contact-form data-routing='${esc(routing)}' novalidate>
        <div class="form__pair">
          <label class="field">
            <span class="field__label">Name <span class="field__req" aria-hidden="true">*</span></span>
            <input type="text" name="name" autocomplete="name" required aria-describedby="ce-name">
            <span class="field__error" id="ce-name">Please give a name we can address you by.</span>
          </label>
          <label class="field">
            <span class="field__label">Company</span>
            <input type="text" name="company" autocomplete="organization">
          </label>
        </div>
        <div class="form__pair">
          <label class="field">
            <span class="field__label">Email <span class="field__req" aria-hidden="true">*</span></span>
            <input type="email" name="email" autocomplete="email" required aria-describedby="ce-email">
            <span class="field__error" id="ce-email">Please give an email address we can reply to.</span>
          </label>
          <label class="field">
            <span class="field__label">Telephone</span>
            <input type="tel" name="phone" autocomplete="tel">
          </label>
        </div>
        <label class="field">
          <span class="field__label">Enquiry type <span class="field__req" aria-hidden="true">*</span></span>
          <select name="enquiry" id="enquiry" required aria-describedby="ce-enquiry">
            <option value="">Choose one</option>
            ${options}
          </select>
          <span class="field__error" id="ce-enquiry">Please choose the kind of enquiry.</span>
        </label>
        <label class="field">
          <span class="field__label">Message <span class="field__req" aria-hidden="true">*</span></span>
          <textarea name="message" rows="6" required aria-describedby="ce-message"></textarea>
          <span class="field__error" id="ce-message">Please tell us what the enquiry is about.</span>
        </label>
        <label class="consent">
          <input type="checkbox" name="consent" required data-consent>
          <span>I agree that GOC may hold these details to answer my enquiry, as set out in the <a href="/privacy/" style="border-bottom:1px solid var(--rule-strong)">privacy policy</a>. <span class="field__req" aria-hidden="true">*</span></span>
        </label>
        <p class="form__status" role="status" aria-live="polite" data-form-status></p>
        <div><button class="btn btn--solid" type="submit" disabled data-submit>Send enquiry</button></div>
        <p class="form__note">We use these details only to answer your enquiry.</p>
      </form>

      <div class="formdone" hidden data-form-done>
        <h3>Enquiry received.</h3>
        <p data-done-msg></p>
        <p class="mt-m"><a class="alink" href="/">Back to the home page<span class="alink__arrow" aria-hidden="true">&#8594;</span></a></p>
      </div>
    </div>

    <div class="col-12 lg-4 lg-start-9 rise" style="--d:120ms">
      ${eyebrow('Registered office')}
      <address class="prose" style="line-height:1.8">
        <strong style="font-weight:500">Goyal Group of Companies</strong><br>
        ${site.office.lines.map((l) => t(l)).join('<br>\n        ')}
      </address>
      <p class="mute mt-m" style="font-size:.875rem">CIN ${t(site.office.cin)}</p>
      <p class="mute" style="font-size:.875rem">${t(site.office.phone)}<br>${t(site.office.email)}</p>
    </div>
  </div>
</section>

<section class="section section--paper-warm">
  <div class="shell">
    ${shead({ label: 'Offices', heading: 'Where to find us.' })}
    <div class="rise" data-office-tabs>
      <div class="tabs" role="tablist" aria-label="Offices">
        ${officeTabs}
      </div>
      ${officePanels}
    </div>
  </div>
</section>

<section class="section">
  <div class="shell">
    ${shead({
      label: 'Departments',
      heading: 'Who to write to.',
      aside: '<p class="mute">If you are not sure, write to the group office and it will be passed on.</p>'
    })}
    <div class="rows">
      ${departments}
    </div>
  </div>
</section>`;

  return page({
    title: 'Contact',
    description: 'Contact Goyal Group of Companies — registered office in Sadar Bazar, Delhi, business enquiry form and department contacts.',
    path: '/contact/',
    darkHero: true,
    crumbs: [{ label: 'Contact', href: '/contact/' }],
    body
  });
}

/* ── Suppliers and partners ────────────────────────────────────── */
function suppliers() {
  const s = site.suppliers;

  const body = `${pageHero({
    label: s.eyebrow,
    title: s.heading,
    lede: s.lede,
    meta: [{ k: 'Terms', v: 'Reviewed annually' }, { k: 'Portal', v: 'None' }]
  })}

<section class="section">
  <div class="shell">
    ${shead({ label: 'How we buy', heading: 'Three things we hold to.' })}
    <div class="cards cards--3">
      ${s.principles.map((p, i) => numCard(p, i)).join('\n      ')}
    </div>
  </div>
</section>

<section class="section section--paper-warm">
  <div class="shell grid">
    <div class="col-12 lg-6 rise">
      ${eyebrow('What we expect')}
      <h2 class="d2">The standard we ask for.</h2>
      <ul class="speclist mt-m">
        ${s.expectations.map((e) => `<li>${t(e)}</li>`).join('\n        ')}
      </ul>
      <p>${arrowLink('Read the code of conduct', '/code-of-conduct/')}</p>
    </div>
    <div class="col-12 lg-5 lg-start-7 rise" style="--d:80ms">
      ${eyebrow('Becoming a supplier')}
      <div class="rows">
        ${s.process
          .map(
            (p, i) => `<div class="row" style="grid-template-columns:1fr">
          <span class="row__title">${String(i + 1).padStart(2, '0')} &nbsp; ${t(p.step)}</span>
          <span class="row__meta">${t(p.body)}</span>
        </div>`
          )
          .join('\n        ')}
      </div>
    </div>
  </div>
</section>

${callout({
  heading: 'Write to procurement.',
  body: 'Tell us what you supply and to whom. There is no portal and no registration fee.',
  label: 'Contact procurement',
  href: '/contact/?enquiry=supplier',
  solid: true
})}`;

  return page({
    title: 'Suppliers and Partners',
    description: 'How Goyal Group of Companies buys, what it expects of suppliers, and how to be considered.',
    path: '/suppliers/',
    darkHero: true,
    crumbs: [{ label: 'Suppliers and Partners', href: '/suppliers/' }],
    body
  });
}

/* ── Search results ────────────────────────────────────────────── */
function searchPage() {
  const body = `${pageHero({
    label: 'Search',
    title: 'Search results.',
    lede: 'Across pages, businesses, notices and open roles.'
  })}

<section class="section">
  <div class="shell">
    <form class="selectrow rise" data-results-form>
      <label class="field" style="max-width:460px;flex:1 1 300px">
        <span class="field__label">Search the site</span>
        <input type="search" name="q" data-results-input autocomplete="off" placeholder="Type a word or phrase">
      </label>
      <div><button class="btn" type="submit">Search</button></div>
    </form>

    <p class="toolbar__count mt-m" role="status" aria-live="polite" data-results-count></p>
    <div class="mt-l" data-results-out></div>
  </div>
</section>`;

  return page({
    title: 'Search',
    description: 'Search Goyal Group of Companies.',
    path: '/search/',
    darkHero: true,
    noindex: true,
    crumbs: [{ label: 'Search', href: '/search/' }],
    body
  });
}

/* ── Legal pages ───────────────────────────────────────────────── */
function legalPage(key, path, crumbLabel) {
  const l = site.legal[key];
  const slug = (h) => raw(h).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  const toc = l.sections
    .map((s) => `<li><a href="#${slug(s.h)}">${esc(raw(s.h))}</a></li>`)
    .join('\n          ');

  const secs = l.sections
    .map(
      (s) => `<h2 id="${slug(s.h)}">${esc(raw(s.h))}</h2>
        ${s.p.map((p) => `<p>${t(p)}</p>`).join('\n        ')}`
    )
    .join('\n        ');

  const body = `${pageHero({ label: 'Legal', title: l.title, lede: l.lede, meta: [{ k: 'Last updated', v: l.updated }] })}

<section class="section">
  <div class="shell grid">
    <aside class="col-12 lg-3 rise">
      <nav class="toc" aria-label="On this page">
        <h2>On this page</h2>
        <ul>
          ${toc}
        </ul>
      </nav>
    </aside>
    <div class="col-12 lg-7 lg-start-5 rise" style="--d:80ms">
      <div class="legal__body">
        ${secs}
      </div>
    </div>
  </div>
</section>`;

  return page({
    title: l.title,
    description: raw(l.lede),
    path,
    darkHero: true,
    crumbs: [{ label: crumbLabel, href: path }],
    body
  });
}

/* ── 404 ───────────────────────────────────────────────────────── */
function notFound() {
  const body = `${pageHero({
    label: 'Not found',
    title: 'This page is not here.',
    lede: 'The address may have changed, or the page may have been withdrawn.'
  })}

<section class="section">
  <div class="shell grid">
    <div class="col-12 lg-7 rise">
      <h2 class="d3" style="margin-bottom:24px">Try one of these instead</h2>
      <div class="rows">
        <div class="row"><span class="row__title"><a href="/group/">About the group</a></span><span class="row__meta">Who we are and how the group is held</span></div>
        <div class="row"><span class="row__title"><a href="/businesses/">Businesses</a></span><span class="row__meta">The four group companies</span></div>
        <div class="row"><span class="row__title"><a href="/newsroom/">Newsroom</a></span><span class="row__meta">Notices and announcements</span></div>
        <div class="row"><span class="row__title"><a href="/careers/">Careers</a></span><span class="row__meta">Open roles across the group</span></div>
        <div class="row"><span class="row__title"><a href="/contact/">Contact</a></span><span class="row__meta">Registered office and departments</span></div>
      </div>
      <p class="mt-l"><button class="btn btn--solid" type="button" data-search-open>Search the site</button></p>
    </div>
  </div>
</section>`;

  return page({ title: 'Page not found', path: '/404.html', darkHero: true, noindex: true, body });
}

module.exports = { contact, suppliers, searchPage, legalPage, notFound };
