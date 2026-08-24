#!/usr/bin/env node
'use strict';
/**
 * Static build. Renders every route to dist/, copies assets, emits the
 * client search index, and writes PLACEHOLDERS.md listing every fill-in.
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const { site } = require('./content/site.js');
const lib = require('./src/lib.js');

const { setAssetVersion } = require('./src/layout.js');

const home = require('./src/pages/home.js');
const group = require('./src/pages/group.js');
const businesses = require('./src/pages/businesses.js');
const legacy = require('./src/pages/legacy.js');
const people = require('./src/pages/people.js');
const impact = require('./src/pages/impact.js');
const newsroom = require('./src/pages/newsroom.js');
const investors = require('./src/pages/investors.js');
const careers = require('./src/pages/careers.js');
const misc = require('./src/pages/misc.js');

const OUT = path.join(__dirname, 'dist');
const PUBLIC = path.join(__dirname, 'public');
const ORIGIN = process.env.GOC_ORIGIN || 'https://www.goc.example';

const rmrf = (p) => fs.rmSync(p, { recursive: true, force: true });
function write(rel, html) {
  const file = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  return { rel, bytes: Buffer.byteLength(html) };
}
function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const e of fs.readdirSync(from, { withFileTypes: true })) {
    const s = path.join(from, e.name), d = path.join(to, e.name);
    e.isDirectory() ? copyDir(s, d) : fs.copyFileSync(s, d);
  }
}
const raw = (v) => (v && typeof v === 'object' && v.__ph ? v.text : String(v ?? ''));

/* ---- Routes (23 page types) ----------------------------------- */
const routes = [
  { url: '/', file: 'index.html', render: home, p: '1.0' },
  { url: '/group/', file: 'group/index.html', render: group, p: '0.9' },
  { url: '/legacy/', file: 'legacy/index.html', render: legacy, p: '0.8' },
  { url: '/businesses/', file: 'businesses/index.html', render: businesses.index, p: '0.9' },
  ...site.companies.map((c) => ({
    url: `/businesses/${c.slug}/`, file: `businesses/${c.slug}/index.html`,
    render: () => businesses.detail(c), p: '0.8'
  })),
  { url: '/leadership/', file: 'leadership/index.html', render: people.leadership, p: '0.7' },
  { url: '/board/', file: 'board/index.html', render: people.board, p: '0.7' },
  { url: '/responsibility/', file: 'responsibility/index.html', render: impact.responsibility, p: '0.7' },
  { url: '/sustainability/', file: 'sustainability/index.html', render: impact.sustainability, p: '0.7' },
  { url: '/newsroom/', file: 'newsroom/index.html', render: newsroom.index, p: '0.8' },
  ...site.news.map((a) => ({
    url: `/newsroom/${a.slug}/`, file: `newsroom/${a.slug}/index.html`,
    render: () => newsroom.article(a), p: '0.5'
  })),
  { url: '/media-kit/', file: 'media-kit/index.html', render: investors.mediaKit, p: '0.5' },
  { url: '/investors/', file: 'investors/index.html', render: investors.investors, p: '0.7' },
  { url: '/careers/', file: 'careers/index.html', render: careers.index, p: '0.8' },
  ...site.jobs.map((j) => ({
    url: `/careers/${j.slug}/`, file: `careers/${j.slug}/index.html`,
    render: () => careers.job(j), p: '0.6'
  })),
  { url: '/life-at-goc/', file: 'life-at-goc/index.html', render: careers.life, p: '0.6' },
  { url: '/suppliers/', file: 'suppliers/index.html', render: misc.suppliers, p: '0.6' },
  { url: '/contact/', file: 'contact/index.html', render: misc.contact, p: '0.7' },
  { url: '/search/', file: 'search/index.html', render: misc.searchPage, p: null },
  { url: '/privacy/', file: 'privacy/index.html', render: () => misc.legalPage('privacy', '/privacy/', 'Privacy Policy'), p: '0.3' },
  { url: '/terms/', file: 'terms/index.html', render: () => misc.legalPage('terms', '/terms/', 'Terms of Use'), p: '0.3' },
  { url: '/code-of-conduct/', file: 'code-of-conduct/index.html', render: () => misc.legalPage('conduct', '/code-of-conduct/', 'Code of Conduct'), p: '0.4' },
  { url: '/404.html', file: '404.html', render: misc.notFound, p: null }
];

/* ---- Build ---------------------------------------------------- */
rmrf(OUT);
fs.mkdirSync(OUT, { recursive: true });
copyDir(PUBLIC, OUT);

/* Version assets by content so a changed stylesheet is never served stale. */
const hash = crypto
  .createHash('sha1')
  .update(fs.readFileSync(path.join(PUBLIC, 'css/site.css')))
  .update(fs.readFileSync(path.join(PUBLIC, 'js/site.js')))
  .update(fs.readFileSync(path.join(PUBLIC, 'js/scenes.js')))
  .digest('hex')
  .slice(0, 8);
setAssetVersion(hash);

const built = [];
for (const r of routes) {
  lib.setPage(r.url);
  built.push(write(r.file, r.render()));
}

/* ---- Client search index -------------------------------------- */
/* Grouped by type so the overlay can section its results. */
const index = [
  ...[
    { url: '/', title: 'Home', text: site.description + ' ' + site.positioning },
    { url: '/group/', title: 'About the Group', text: site.group.body.map(raw).join(' ') },
    { url: '/legacy/', title: 'Legacy and Heritage', text: site.founderStory.body.map(raw).join(' ') + ' ' + site.timeline.map((m) => `${m.year} ${raw(m.title)} ${raw(m.body)}`).join(' ') },
    { url: '/leadership/', title: 'Leadership', text: site.leadership.map((p) => `${raw(p.title)} ${raw(p.company)} ${raw(p.bio)}`).join(' ') },
    { url: '/board/', title: 'Board of Directors', text: site.board.map((p) => `${raw(p.title)} ${raw(p.bio)}`).join(' ') + ' ' + site.committees.map((c) => `${raw(c.name)} ${raw(c.body)}`).join(' ') },
    { url: '/responsibility/', title: 'Responsibility', text: site.responsibility.statement.map(raw).join(' ') + ' ' + site.responsibility.pillars.map((p) => `${raw(p.name)} ${raw(p.body)}`).join(' ') },
    { url: '/sustainability/', title: 'Sustainability', text: raw(site.sustainability.lede) + ' ' + site.sustainability.areas.map((a) => `${raw(a.name)} ${raw(a.body)}`).join(' ') },
    { url: '/investors/', title: 'Investors', text: raw(site.investors.lede) + ' ' + raw(site.investors.notice) },
    { url: '/media-kit/', title: 'Media Kit', text: raw(site.mediaKit.lede) },
    { url: '/suppliers/', title: 'Suppliers and Partners', text: raw(site.suppliers.lede) + ' ' + site.suppliers.principles.map((p) => `${raw(p.name)} ${raw(p.body)}`).join(' ') },
    { url: '/life-at-goc/', title: 'Life at GOC', text: site.lifeAtGoc.body.map(raw).join(' ') },
    { url: '/careers/', title: 'Careers', text: raw(site.careers.intro) + ' ' + site.careers.culture.map((c) => `${raw(c.title)} ${raw(c.body)}`).join(' ') },
    { url: '/contact/', title: 'Contact', text: raw(site.contact.intro) + ' ' + site.contact.departments.map((d) => `${raw(d.name)} ${raw(d.role)}`).join(' ') },
    { url: '/privacy/', title: 'Privacy Policy', text: raw(site.legal.privacy.lede) },
    { url: '/terms/', title: 'Terms of Use', text: raw(site.legal.terms.lede) },
    { url: '/code-of-conduct/', title: 'Code of Conduct', text: raw(site.legal.conduct.lede) + ' ' + site.legal.conduct.sections.map((s) => raw(s.h)).join(' ') }
  ].map((x) => ({ ...x, kind: 'Pages' })),
  ...site.companies.map((c) => ({
    kind: 'Businesses', url: `/businesses/${c.slug}/`, title: raw(c.name),
    text: `${raw(c.sector)} ${raw(c.descriptor)} ${c.overview.map(raw).join(' ')} ${c.whatWeDo.map((w) => raw(w.title) + ' ' + raw(w.body)).join(' ')}`
  })),
  ...site.news.map((a) => ({
    kind: 'Newsroom', url: `/newsroom/${a.slug}/`, title: raw(a.title), date: a.date,
    text: `${raw(a.category)} ${raw(a.excerpt)} ${a.body.map(raw).join(' ')}`
  })),
  ...site.jobs.map((j) => ({
    kind: 'Open roles', url: `/careers/${j.slug}/`, title: raw(j.title),
    text: `${raw(j.company)} ${raw(j.department)} ${raw(j.location)} ${raw(j.type)} ${raw(j.summary)}`
  }))
].map((e) => ({ ...e, text: e.text.replace(/\s+/g, ' ').trim().slice(0, 600) }));

write('search-index.json', JSON.stringify(index));

/* ---- sitemap + robots ----------------------------------------- */
const today = new Date().toISOString().slice(0, 10);
write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    routes.filter((r) => r.p).map((r) => `  <url><loc>${ORIGIN}${r.url}</loc><lastmod>${today}</lastmod><priority>${r.p}</priority></url>`).join('\n') +
    `\n</urlset>\n`
);
write('robots.txt', `User-agent: *\nAllow: /\nDisallow: /search/\nSitemap: ${ORIGIN}/sitemap.xml\n`);

/* ---- Placeholder report --------------------------------------- */
const seen = new Map();
for (const item of lib.getRegistry()) {
  const key = `${item.kind}::${item.text}`;
  if (!seen.has(key)) seen.set(key, { ...item, pages: new Set() });
  seen.get(key).pages.add(item.page);
}
const grouped = { inline: [], record: [], photo: [] };
for (const v of seen.values()) grouped[v.kind].push(v);

const section = (title, list, blurb) =>
  `## ${title} (${list.length})\n\n${blurb}\n\n` +
  (list.length
    ? list.sort((a, b) => a.text.localeCompare(b.text))
        .map((v) => {
          const pages = [...v.pages].sort();
          const shown = pages.slice(0, 6).join(', ') + (pages.length > 6 ? ` and ${pages.length - 6} more` : '');
          return `- **${v.text}**  \n  _Appears on:_ ${shown}`;
        })
        .join('\n')
    : '_None._') + '\n\n';

fs.writeFileSync(
  path.join(__dirname, 'PLACEHOLDERS.md'),
  `# Content still to be supplied\n\n` +
    `Generated by \`npm run build\` on ${today}. Every item below is a placeholder in ` +
    `[\`content/site.js\`](content/site.js). Nothing here has been presented as a verified fact — ` +
    `no financial figure, employee count, client name or press quote in this build is real.\n\n` +
    `Total: **${seen.size}** items across **${routes.length}** pages.\n\n` +
    section('Inline text', grouped.inline, 'Rendered with a dotted brass underline so they are visible during review. Search `ph(` in `content/site.js`.') +
    section('Figures and records', grouped.record, 'Rendered as ordinary text, flagged with `placeholder: true`. Confirm or remove before launch.') +
    section('Photography', grouped.photo, 'Production alt text for photographs that have not been shot. The site ships CSS placeholder blocks — no stock imagery.')
);

/* ---- Report --------------------------------------------------- */
const total = built.reduce((n, b) => n + b.bytes, 0);
console.log(`\n  GOC — ${built.length} pages built into dist/\n`);
const groupsOut = {};
for (const b of built) {
  const top = b.rel.split('/')[0].replace('.html', '') || 'root';
  groupsOut[top] = (groupsOut[top] || 0) + 1;
}
console.log('  ' + Object.entries(groupsOut).map(([k, v]) => `${k}(${v})`).join('  '));
console.log(`\n  HTML          ${(total / 1024).toFixed(0)} KB`);
console.log(`  search index  ${(fs.statSync(path.join(OUT, 'search-index.json')).size / 1024).toFixed(0)} KB / ${index.length} entries`);
console.log(`  placeholders  ${seen.size} items -> PLACEHOLDERS.md`);
console.log(`  asset version ${hash}\n`);
