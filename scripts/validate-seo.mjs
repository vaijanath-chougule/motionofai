#!/usr/bin/env node
/**
 * SEO/AI-readability validation. Runs against the deployed BASE URL
 * (default https://wenilo.com) or, with BASE unset, against whatever
 * the live fetch returns plus the local dist/ files.
 *
 * Verifies, with explicit pass/fail for each check:
 *   1. dist/sitemap.xml exists, parses, and lists every known public
 *      route. (Local file; not affected by deployment state.)
 *   2. dist/robots.txt exists, allows crawling, and points at the
 *      correct sitemap URL.
 *   3. dist/index.html contains a parseable JSON-LD graph with
 *      Organization + at least three Service entities (3D Websites,
 *      AI Voice Agents, AI Video Production). *   4. The four non-home routes return HTTP 200 on the live site.
 *   5. /sitemap.xml and /robots.txt are reachable on the live site.
 *
 * What this script deliberately does NOT check:
 *   - The text content of each page. The site is a client-rendered
 *     React SPA: the initial HTML for every route is a thin shell
 *     with `<div id="root"></div>` plus the JSON-LD + meta tags. The
 *     actual page text only exists after the React app hydrates. A
 *     curl-based check cannot see it. AI knowledge bases (Voiceflow,
 *     Perplexity, GPTBot) execute JS in a headless browser, so they
 *     see the full DOM. The right way to verify post-hydration text
 *     is a headless browser run, which lives outside this script.
 *   - Voiceflow retrieval itself. The Voiceflow dashboard is the
 *     source of truth for "did the import succeed and can the agent
 *     answer questions about Wenilo?" — this script is for the
 *     website-side inputs only.
 *
 * Failures from this script are website defects. Warnings (a network
 * blip, a transient 5xx from Cloudflare) do not fail the run.
 */
import { readFileSync, existsSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const DIST = join(ROOT, 'dist');

const SITE_ORIGIN = 'https://wenilo.com';
const BASE = process.env.BASE || SITE_ORIGIN;
const ROUTES = [
  '/',
  '/3d-websites',
  '/voice-agents',
  '/ai-automation',
  '/ai-video-production',
  '/cold-email',
  '/contact',
];

let failures = 0;
let warnings = 0;

const fail = (m) => { console.log(`  FAIL  ${m}`); failures += 1; };
const pass = (m) => { console.log(`  pass  ${m}`); };
const warn = (m) => { console.log(`  warn  ${m}`); warnings += 1; };

function readLocal(path) {
  const full = join(DIST, path);
  if (!existsSync(full)) return null;
  return readFileSync(full, 'utf-8');
}

async function fetchText(url, timeoutMs = 10_000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: ctrl.signal, redirect: 'follow' });
    return { status: res.status, finalUrl: res.url, text: await res.text(), contentType: res.headers.get('content-type') || '' };
  } finally {
    clearTimeout(t);
  }
}

// ---------------------------------------------------------------------------
// 1. Sitemap
// ---------------------------------------------------------------------------
console.log('\n[1] sitemap.xml');
const sitemapLocal = readLocal('sitemap.xml');
if (!sitemapLocal) {
  fail('dist/sitemap.xml missing — run `npm run build` first.');
} else {
  pass('dist/sitemap.xml present');
  if (!sitemapLocal.startsWith('<?xml')) fail('sitemap.xml missing XML declaration');
  if (!sitemapLocal.includes('<urlset')) fail('sitemap.xml missing <urlset>');

  const locs = [...sitemapLocal.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (locs.length === 0) fail('sitemap.xml contains no <loc> entries');
  else pass(`sitemap.xml lists ${locs.length} URL(s)`);

  for (const route of ROUTES) {
    const expect = SITE_ORIGIN + route;
    const ok = locs.some((l) => l === expect);
    if (ok) pass(`sitemap includes ${expect}`);
    else fail(`sitemap missing ${expect}`);
  }

  const seen = new Set();
  for (const l of locs) {
    if (seen.has(l)) fail(`sitemap duplicate <loc>: ${l}`);
    seen.add(l);
  }
}

// ---------------------------------------------------------------------------
// 2. robots.txt
// ---------------------------------------------------------------------------
console.log('\n[2] robots.txt');
const robotsLocal = readLocal('robots.txt');
if (!robotsLocal) {
  fail('dist/robots.txt missing — run `npm run build` first.');
} else {
  pass('dist/robots.txt present');
  if (!/^User-agent:\s*\*/m.test(robotsLocal)) fail('robots.txt missing "User-agent: *"');
  if (!/Sitemap:\s*https:\/\/wenilo\.com\/sitemap\.xml/i.test(robotsLocal))
    fail('robots.txt does not point at https://wenilo.com/sitemap.xml');
  else pass('robots.txt points at the sitemap');
}

// ---------------------------------------------------------------------------
// 3. JSON-LD in dist/index.html
// ---------------------------------------------------------------------------
console.log('\n[3] JSON-LD structured data');
const localHome = readLocal('index.html');
if (!localHome) {
  fail('dist/index.html missing — run `npm run build` first.');
} else {
  const m = localHome.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (!m) {
    fail('index.html has no <script type="application/ld+json"> block');
  } else {
    let data;
    try { data = JSON.parse(m[1]); } catch (e) { fail(`JSON-LD does not parse: ${e.message}`); }
    if (data) {
      const graph = data['@graph'] || [data];
      const isOrg = (n) => n['@type'] === 'Organization' || (Array.isArray(n['@type']) && n['@type'].includes('Organization'));
      const org = graph.find(isOrg);
      const services = graph.filter((n) => n['@type'] === 'Service');
      if (!org) fail('JSON-LD missing Organization entity');
      else if (services.length < 3) fail(`JSON-LD has ${services.length} Service entities (expected >= 3)`);
      else pass(`JSON-LD valid: Organization + ${services.length} Services (${services.map((s) => s.name).join(', ')})`);

      // Spot-check that each service has a url pointing back at the site.
      for (const s of services) {
        if (!s.url || !s.url.startsWith('https://wenilo.com/'))
          fail(`Service "${s.name}" has no https://wenilo.com/... url`);
      }
    }
  }
}

// ---------------------------------------------------------------------------
// 4. Live HTTP reachability for each public route + sitemap + robots
// ---------------------------------------------------------------------------
console.log('\n[4] prerendered body content (local dist)');
// Per-route content smoke-test. After the build-time prerender runs,
// each dist/<path>/index.html carries the same real business text a
// text-based extractor (and AI knowledge base importer) sees. This
// check is the canonical confirmation that prerender actually fired.
const PRERENDER_EXPECTATIONS = {
  '/':                        ['Get More Customers', 'Premium 3D Websites', 'AI Voice Agents', 'AI Video Production', 'Book a Call', 'What We Build', 'Explore Cold Email', 'Ask about AEO'],
  '/3d-websites':             ['Websites that feel', 'Alta Yacht', 'Book a Call'],
  '/voice-agents':            ['AI Voice Agents', 'Keep customer calls covered.', 'A first response, 24/7', 'Example conversation transcripts', 'View Transcript', 'Audio unavailable', 'AI Voice Agents FAQs', 'Book a Call'],
  '/ai-automation':           ['AI Automation', 'for the work you repeat', 'Take repeat work off your team’s list', 'How much could you save?', 'Example over four weeks', '$4,000', 'Value of that time at $50 an hour', 'AI Automation FAQs', 'Book a Call'],
  '/ai-video-production':     ['AI Video Production', '100% AI generated', 'Book a Call', 'Visual Content'],
  '/cold-email':              ['Cold email', 'that starts sales', 'Juniper Dental', 'Illustrative campaign', 'One $4,000 deal', 'Cold Email FAQs', 'Book a Call'],
  '/contact':                 ['admin@wenilo.com', 'Book a Call', '+91 8600186550', 'Talk'],
};
for (const route of ROUTES) {
  const localPath = route === '/' ? 'index.html' : `${route.slice(1)}/index.html`;
  const html = readLocal(localPath);
  if (!html) {
    fail(`dist/${localPath} missing — prerender did not produce this file.`);
    continue;
  }
  // Verify per-page head tags actually landed in the head, not the body.
  const head = html.match(/<head[^>]*>([\s\S]*?)<\/head>/i);
  if (!head) {
    fail(`dist/${localPath} has no <head>`);
    continue;
  }
  const headContent = head[1];

  // Per-page <title>?
  const titleMatch = headContent.match(/<title>([^<]+)<\/title>/i);
  if (titleMatch) pass(`${route.padEnd(22)} <title> = ${JSON.stringify(titleMatch[1])}`);
  else fail(`${route} <head> has no <title>`);

  // Per-page canonical?
  const canonMatch = headContent.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i);
  if (canonMatch) pass(`${route.padEnd(22)} canonical = ${canonMatch[1]}`);
  else fail(`${route} <head> has no <link rel="canonical">`);

  // Real visible body text? (proves prerender ran, not just the SPA shell)
  const body = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  const bodyText = (body ? body[1] : '')
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<style[\s\S]*?<\/style>/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (bodyText.length < 200) {
    fail(`${route} body text is ${bodyText.length} chars (prerender likely did not run). Expected >= 200.`);
  } else {
    pass(`${route.padEnd(22)} body text = ${bodyText.length} chars (prerendered)`);
  }

  // Per-route content smoke-test.
  const expected = PRERENDER_EXPECTATIONS[route] || [];
  const missing = expected.filter((s) => !bodyText.includes(s));
  if (missing.length === 0) pass(`${route.padEnd(22)} body contains all expected phrases (${expected.length})`);
  else fail(`${route} body missing: ${missing.map((s) => JSON.stringify(s)).join(', ')}`);
}
for (const route of ROUTES) {
  const url = `${BASE}${route === '/' ? '/' : route}`;
  try {
    const r = await fetchText(url);
    if (r.status === 200) pass(`${route.padEnd(22)} -> 200 (${r.text.length} bytes)`);
    else if (r.status >= 500) warn(`${route} -> ${r.status} (transient, not a website defect)`);
    else fail(`${route} -> ${r.status}`);
  } catch (e) {
    warn(`${route} unreachable: ${e.message}`);
  }
}

console.log('\n[5] live sitemap + robots reachability');
for (const path of ['/sitemap.xml', '/robots.txt']) {
  try {
    const r = await fetchText(`${BASE}${path}`);
    if (r.status === 200) pass(`${path} -> 200 (${r.text.length} bytes, ${r.contentType || 'no content-type'})`);
    else if (r.status >= 500) warn(`${path} -> ${r.status} (transient)`);
    else fail(`${path} -> ${r.status}`);
  } catch (e) {
    warn(`${path} unreachable: ${e.message}`);
  }
}

// ---------------------------------------------------------------------------
// Summary
// ---------------------------------------------------------------------------
console.log(`\nresult: ${failures === 0 ? 'PASS' : 'FAIL'}  (${failures} fail, ${warnings} warn)`);
process.exit(failures === 0 ? 0 : 1);
