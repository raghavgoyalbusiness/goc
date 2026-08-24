#!/usr/bin/env node
'use strict';
/**
 * Static server for dist/, plus the enquiry endpoint used by the contact form.
 * Submissions are appended to enquiries.jsonl. Nothing is emailed — wire the
 * endpoint to a mail provider before launch.
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = Number(process.env.PORT) || 5211;
const ROOT = path.join(__dirname, 'dist');
const LOG = path.join(__dirname, 'enquiries.jsonl');

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon'
};

const VALID_ENQUIRY = new Set(['general', 'business', 'media', 'careers', 'supplier']);
const APPLY_LOG = path.join(__dirname, 'applications.jsonl');

function send(res, status, body, headers = {}) {
  res.writeHead(status, { 'X-Content-Type-Options': 'nosniff', ...headers });
  res.end(body);
}

function json(res, status, obj) {
  send(res, status, JSON.stringify(obj), { 'Content-Type': 'application/json; charset=utf-8' });
}

function serveFile(res, file, status = 200) {
  const ext = path.extname(file);
  const headers = { 'Content-Type': TYPES[ext] || 'application/octet-stream' };
  // Fonts and hashed-free assets are stable; HTML must always revalidate.
  if (ext === '.woff2') headers['Cache-Control'] = 'public, max-age=31536000, immutable';
  else if (ext === '.css' || ext === '.js' || ext === '.svg') headers['Cache-Control'] = 'public, max-age=3600';
  else if (ext === '.json') headers['Cache-Control'] = 'no-cache';
  else headers['Cache-Control'] = 'no-cache';
  res.writeHead(status, { 'X-Content-Type-Options': 'nosniff', ...headers });
  fs.createReadStream(file)
    .on('error', () => res.end())
    .pipe(res);
}

function handlePost(req, res, kind) {
  let raw = '';
  let tooBig = false;
  req.on('data', (chunk) => {
    if (tooBig) return;
    raw += chunk;
    if (raw.length > 20000) {
      tooBig = true;
      json(res, 413, { error: 'Message too long.' });
      req.destroy();
    }
  });
  req.on('end', () => {
    if (tooBig) return;
    let data;
    try { data = JSON.parse(raw); } catch { return json(res, 400, { error: 'Malformed request.' }); }

    const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
    const problems = [];
    let record;

    if (kind === 'apply') {
      record = {
        kind: 'application',
        role: str(data.role, 160),
        slug: str(data.slug, 120),
        name: str(data.name, 120),
        email: str(data.email, 200),
        phone: str(data.phone, 60),
        link: str(data.link, 300),
        cv: str(data.cv, 260),
        note: str(data.note, 5000),
        consent: data.consent === true
      };
      if (!record.name) problems.push('name');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(record.email)) problems.push('email');
      if (!record.phone) problems.push('phone');
      if (!record.cv) problems.push('cv');
      if (!record.note) problems.push('note');
      if (!record.consent) problems.push('consent');
    } else {
      record = {
        kind: 'enquiry',
        name: str(data.name, 120),
        company: str(data.company, 160),
        email: str(data.email, 200),
        phone: str(data.phone, 60),
        enquiry: str(data.enquiry, 40),
        message: str(data.message, 5000),
        consent: data.consent === true
      };
      if (!record.name) problems.push('name');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(record.email)) problems.push('email');
      if (!VALID_ENQUIRY.has(record.enquiry)) problems.push('enquiry');
      if (!record.message) problems.push('message');
      if (!record.consent) problems.push('consent');
    }

    if (problems.length) return json(res, 422, { error: 'Missing or invalid: ' + problems.join(', ') });

    const reference = 'GOC-' + crypto.randomBytes(3).toString('hex').toUpperCase();
    const line = JSON.stringify({ reference, receivedAt: new Date().toISOString(), ...record }) + '\n';
    // Nothing is emailed. Wire this to a mail provider before launch.
    fs.appendFile(kind === 'apply' ? APPLY_LOG : LOG, line, (err) => {
      if (err) return json(res, 500, { error: 'Could not record that.' });
      console.log(`  ${record.kind} ${reference} — ${record.enquiry || record.role} — ${record.email}`);
      json(res, 200, { ok: true, reference });
    });
  });
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

  if (url.pathname === '/api/enquiry' || url.pathname === '/api/apply') {
    if (req.method !== 'POST') return json(res, 405, { error: 'Use POST.' });
    return handlePost(req, res, url.pathname === '/api/apply' ? 'apply' : 'enquiry');
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'Method not allowed');

  // Resolve inside dist/ only.
  let rel = decodeURIComponent(url.pathname);
  if (rel.endsWith('/')) rel += 'index.html';
  const file = path.join(ROOT, rel);
  if (!file.startsWith(ROOT + path.sep) && file !== ROOT) return send(res, 403, 'Forbidden');

  fs.stat(file, (err, stat) => {
    if (!err && stat.isFile()) return serveFile(res, file);
    // Extensionless path -> try the directory index.
    if (!path.extname(rel)) {
      const alt = path.join(ROOT, rel, 'index.html');
      if (alt.startsWith(ROOT + path.sep) && fs.existsSync(alt)) {
        return send(res, 301, '', { Location: url.pathname + '/' });
      }
    }
    const notFound = path.join(ROOT, '404.html');
    if (fs.existsSync(notFound)) return serveFile(res, notFound, 404);
    send(res, 404, 'Not found');
  });
});

if (!fs.existsSync(ROOT)) {
  console.error('  dist/ is missing. Run `npm run build` first.');
  process.exit(1);
}

server.listen(PORT, () => {
  console.log(`\n  GOC — Goyal Group of Companies`);
  console.log(`  http://localhost:${PORT}\n`);
});
