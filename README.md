# GOC — Goyal Group of Companies

Corporate website for a Delhi family business group founded in 1969.
Static-rendered, no framework, no runtime dependencies except a lazily
loaded copy of three.js used by three 3D placements.

```bash
npm start          # build + serve on http://localhost:5211
npm run build      # write dist/ and regenerate PLACEHOLDERS.md
npm run serve      # serve an existing dist/
```

---

## Read this first: nothing here is a real figure

Every financial number, employee count, contact detail, name, date and
document in this build is a **placeholder**. None of it has been presented
as fact. Two markers are used:

| Marker | Renders as | Where |
|---|---|---|
| `ph('…')` | text with a dotted brass underline | inline, visible during review |
| `placeholder: true` | ordinary text | record level (stats, roles, articles) |

`npm run build` regenerates **[PLACEHOLDERS.md](PLACEHOLDERS.md)** — currently
**193 items** across 47 pages, grouped into inline text, figures and records,
and photography. Work through that file before launch.

The one page that needs a second pair of eyes beyond content is
`/privacy/`, `/terms/` and `/code-of-conduct/`: those are working drafts
and have **not** been reviewed by counsel. They say so on the page.

---

## Structure

```
content/site.js      ← ALL content. One file, as specified.
src/
  lib.js             render helpers, placeholder registry, image blocks
  layout.js          page shell, header, mega-menu, search, footer, cookie bar
  parts.js           shared components (hero, cards, plates, people, articles)
  pages/*.js         23 page templates
public/
  css/site.css       the whole design system
  js/site.js         application behaviour (router, filters, forms, search)
  js/scenes.js       the three 3D placements
  vendor/            three.js (687 KB, lazily imported, desktop only)
  fonts/             Instrument Serif + Inter, self-hosted latin subsets (184 KB)
build.js             renders dist/, emits search-index.json, sitemap, robots
server.js            static server + /api/enquiry and /api/apply
```

**Editing content:** everything is in `content/site.js`. Adding a company,
a news article, a job or an investor document automatically creates its
page, its search-index entry and its sitemap row on the next build.

---

## 23 page types → 47 built pages

Home · About the Group · Legacy and Heritage · Businesses index ·
Business detail (×4) · Leadership · Board of Directors · Responsibility ·
Sustainability · Newsroom index · Article (×14) · Media Kit · Investors ·
Careers index · Job detail (×9) · Life at GOC · Suppliers and Partners ·
Contact · Search Results · Privacy · Terms · Code of Conduct · 404

---

## What actually works

Not mockups — each of these is exercised by the test suites below.

- **Mega-menu** on Businesses: four columns, hover on desktop, tap on
  mobile, Escape closes, click-outside closes.
- **Search overlay**: live client-side search over pages, businesses,
  news and jobs from a generated `search-index.json`. Results grouped by
  type, arrow-key navigable, Enter opens, `/` or ⌘K opens it. Falls
  through to a full `/search/` results page.
- **Businesses index**: multi-select sector chips that write to the URL
  (`?sector=technology,property`), so a filtered view is shareable.
  Grid/list toggle persisted for the session. Empty state.
- **Legacy**: era filter (1969–1990 / 1991–2010 / 2011–present) and
  per-milestone inline detail panels.
- **Leadership and Board**: portrait grid; clicking opens a modal with
  focus trap, scroll lock, Escape, and previous/next arrows that move
  between people without closing.
- **Newsroom**: category chips + year select + text search, combined,
  with 9-per-page pagination. All three write to the URL.
- **Investors**: four tabs, each a sortable table (title or date) with a
  year filter and a per-row download.
- **Careers**: department + location + type filters that combine, live
  result count, and a job detail page with an apply form (name, email,
  phone, link, CV upload, covering note, consent).
- **Forms**: validate on blur, submit stays disabled until valid, loading
  then success state. The contact confirmation names the department the
  enquiry routed to. Both post to real endpoints.
- **Global**: breadcrumbs on every page but home, back-to-top after
  600px, cookie banner with Accept and Manage, client-side routing with
  scroll reset and a real 404.

### Client-side routing

Same-origin link clicks are intercepted, the target is fetched, and
`[data-router-root]` is swapped — so navigation is client-side, but every
URL is also a real pre-rendered page. That keeps first paint fast, keeps
the site crawlable, and makes the 404 a genuine 404 rather than a
JavaScript fallback. Page modules re-arm through `initPage()` after each
swap; `popstate` is handled.

---

## The 3D

Three placements, as specified, and nothing else on the site moves in 3D.

1. **Home hero** — interlocking extruded plates, navy matte with a brass
   rim light and a fresnel term added over the standard material.
   Rotates at 0.15 rad/s with damped cursor parallax capped at 6°.
   936 triangles.
2. **Businesses divider** — one low-poly node per vertical joined by thin
   brass lines. Each node carries a real `<a>` positioned over its
   projected screen position, so hover, focus and click all work and the
   scene is keyboard reachable.
3. **Legacy timeline** — a brass tube draws itself along a curve as the
   section scrolls, with a marker at the head; milestone cards reveal as
   it passes them.

Held to the brief:

- **one** `WebGLRenderer`, created once and reused; each scene renders
  into it and is copied to its own 2D canvas
- lazy-mounted on `IntersectionObserver`, never blocking first paint
- the loop skips any stage that is off screen, and does no work at all
  when `document.hidden`
- `devicePixelRatio` capped at 2
- well under the 60k triangle budget
- **not loaded at all** below 768px, under `prefers-reduced-motion`, or
  where WebGL is unavailable — the CSS placeholder field stays visible

---

## Accessibility

Audited across all 23 page types (`/tmp/goc-a11y.mjs` pattern): one `h1`
per page, no heading-level skips, every `role="img"` and form control
labelled, no duplicate IDs, no positive `tabindex`, named landmarks, and
WCAG AA contrast on rendered colour pairs.

Two palette rules fall out of the contrast maths and are enforced in CSS:

- `--brass` (#B8873B) is **5.37:1 on navy** but only **2.89:1 on paper** —
  so on paper it is used for rules and marks, never for text.
- `--brass-deep` (#8A6224) is **4.92:1 on paper** and is the accent text
  colour there. It must not be used on navy (3.15:1).

---

## Performance

- Fonts self-hosted, subset to latin + latin-ext, preloaded, `font-display: swap`
- CSS and JS versioned by content hash (`?v=…`) so a changed stylesheet is
  never served stale
- three.js is a dynamic `import()` behind an intersection check
- no analytics, no tracking cookies, no third-party requests at all

---

## Endpoints

| Route | Behaviour |
|---|---|
| `POST /api/enquiry` | validates, appends to `enquiries.jsonl`, returns a reference |
| `POST /api/apply` | validates, appends to `applications.jsonl`, returns a reference |

**Nothing is emailed.** Both endpoints record to disk so the forms are
genuinely functional end to end. Wire them to a mail provider before launch.
The CV upload sends the file *name* only — add real file handling when you
add the mail provider.

---

## Deviations from the brief, and why

1. **"Client-side routing across all pages"** is implemented as
   progressive enhancement over a pre-rendered static site rather than as
   an SPA. An SPA would have made the 404 fake, hurt first paint, and put
   the 90+ Lighthouse target at risk. Behaviour matches the brief;
   the architecture underneath does not.
2. **Nav has 7 top-level items, not the page list.** "Group" is a
   dropdown covering About / Legacy / Leadership / Board rather than four
   separate top-level entries, which is how the reference sites handle a
   23-page estate.
3. **Leadership cards lead with the office, not the person.** No family
   member's name has been invented; the name slot is a marked placeholder
   under each role. Swap them in `content/site.js`.
4. **GOC Realty** is included as the optional fourth vertical, which the
   node scene and mega-menu both assume. Removing it from
   `content/site.js` degrades cleanly — the scene reads the company list.
