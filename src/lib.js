'use strict';

/* Collected during a build so PLACEHOLDERS.md can report every fill-in. */
const registry = [];
let currentPage = '';
const setPage = (p) => { currentPage = p; };
const getRegistry = () => registry;

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const isPh = (v) => v && typeof v === 'object' && v.__ph === true;

/** Render a value that may be a plain string or a ph() placeholder. */
function t(value) {
  if (isPh(value)) {
    registry.push({ page: currentPage, kind: 'inline', text: value.text });
    return `<span class="ph" title="Placeholder — replace before launch">${esc(value.text)}</span>`;
  }
  return esc(value == null ? '' : value);
}

/** Plain text of a value, for attributes and titles. */
function raw(value) {
  return isPh(value) ? value.text : String(value == null ? '' : value);
}

/** Note a record-level placeholder (stats, roles, articles). */
function note(label) {
  registry.push({ page: currentPage, kind: 'record', text: label });
  return '';
}

/** Newlines to <br> after escaping. */
const lines = (s) => esc(s).replace(/\n/g, '<br>');

/**
 * Image placeholder. No stock photography is shipped — each block states
 * the photograph it stands in for and carries the real alt text.
 * tone: 'navy' | 'paper' | 'deep'
 */
function figure({ image, tone = 'navy', ratio = '4 / 5', className = '', caption = '' }) {
  const alt = raw(image.alt);
  registry.push({ page: currentPage, kind: 'photo', text: alt });
  return `<figure class="imgph imgph--${tone} ${className}" style="--ratio:${ratio}">
  <div class="imgph__frame" role="img" aria-label="${esc(alt)}">
    <span class="imgph__grain" aria-hidden="true"></span>
    <span class="imgph__meta" aria-hidden="true">
      <span class="imgph__rule"></span>
      <span class="imgph__label">${esc(raw(image.label || 'Photography'))}</span>
    </span>
  </div>
  ${caption ? `<figcaption class="imgph__caption">${esc(caption)}</figcaption>` : ''}
</figure>`;
}

/** Small brass-ruled section eyebrow. */
const eyebrow = (text) => `<p class="eyebrow"><span class="eyebrow__rule" aria-hidden="true"></span>${t(text)}</p>`;

/** Quiet arrow link. */
const arrowLink = (label, href, cls = '') =>
  `<a class="alink ${cls}" href="${esc(raw(href))}">${t(label)}<span class="alink__arrow" aria-hidden="true">&#8594;</span></a>`;

module.exports = { esc, t, raw, note, lines, figure, eyebrow, arrowLink, isPh, setPage, getRegistry };
