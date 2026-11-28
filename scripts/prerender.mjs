#!/usr/bin/env node
/**
 * Build-time prerender. Runs after `vite build --ssr` (chained from the
 * `build` npm script) and emits one fully-rendered
 * `dist/<path>/index.html` per public route. The visitor's experience
 * is unchanged — on first paint React hydrates the prerendered markup
 * and takes over. Crawlers and AI knowledge bases (Voiceflow, GPTBot,
 * Perplexity, etc.) that fetch the URL without executing JS now receive
 * the same business content the hydrated page does.
 *
 * Output:
 *   dist/index.html                  (replaces the SPA shell for /)
 *   dist/3d-websites/index.html
 *   dist/voice-agents/index.html
 *   dist/ai-automation/index.html
 *   dist/ai-video-production/index.html
 *   dist/cold-email/index.html
 *   dist/contact/index.html
 *   dist/404.html                    (copy of / so unknown paths still
 *                                      carry brand and nav)
 *
 * Netlify resolves `/3d-websites` to `dist/3d-websites/index.html`
 * ahead of the SPA fallback in public/_redirects, so visitors and
 * crawlers land on the prerendered file directly. Cloudflare Pages
 * evaluates a catch-all before the static lookup, so public/_redirects
 * also carries one explicit line per prerendered route.
 */
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { renderToString } from 'react-dom/server';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const DIST = join(ROOT, 'dist');
const SSR_ENTRY = join(ROOT, 'dist-ssr', 'entry-server.js');

const ROUTES = [
  '/',
  '/3d-websites',
  '/voice-agents',
  '/ai-automation',
  '/ai-video-production',
  '/cold-email',
  '/contact',
];

const ROOT_DIV = '<div id="root"></div>';

async function main() {
  if (!existsSync(SSR_ENTRY)) {
    throw new Error(
      `prerender: missing SSR bundle at ${SSR_ENTRY}. ` +
        'Did `vite build --ssr src/entry-server.jsx --outDir dist-ssr` run?',
    );
  }
  const templatePath = join(DIST, 'index.html');
  if (!existsSync(templatePath)) {
    throw new Error(
      `prerender: missing client template at ${templatePath}. ` +
        'Did `vite build` run before this script?',
    );
  }
  const template = readFileSync(templatePath, 'utf-8');
  if (!template.includes(ROOT_DIV)) {
    throw new Error(
      `prerender: expected '${ROOT_DIV}' in ${templatePath} but did not find it. ` +
        'Did `vite build` produce a fresh shell?',
    );
  }

  const ssrModule = await import(pathToFileURL(SSR_ENTRY).href);
  const render = ssrModule.render || ssrModule.default?.render;
  if (typeof render !== 'function') {
    throw new Error(
      `prerender: SSR bundle does not export a render(path) function. ` +
        `Found exports: ${Object.keys(ssrModule).join(', ')}`,
    );
  }

  // Match the head tags React 19 hoists from each page component
  // when running in the browser. In SSR those tags land inside
  // <body>, so we lift them to <head> and remove any duplicates that
  // were already in the template (the template carries the home
  // defaults — the per-page versions win).
  //   - <title>...</title> is a paired tag (the [^>]* regex alone
  //     would only match the opening <title>, leaving the closing
  //     </title> in the body).
  //   - <meta> and <link> are self-closing in HTML5.
  const HEAD_TAG_RE =
    /<title[^>]*>[\s\S]*?<\/title>|<meta[^>]*\/?>|<link[^>]*\/?>/gi;
  const isHeadOnlyTag = (raw) => {
    if (!raw) return false;
    if (/^<title[\s>]/i.test(raw)) return true;
    if (/^<meta[\s>]/i.test(raw)) return true;
    if (/^<link[\s>][^>]*\brel\s*=\s*["'](?:canonical|alternate|icon|apple-touch-icon)["']/i.test(raw))
      return true;
    return false;
  };

  let written = 0;
  for (const route of ROUTES) {
    let rendered;
    try {
      rendered = renderToString(render(route));
    } catch (err) {
      throw new Error(
        `prerender: route ${route} failed during renderToString: ${err.message}\n${err.stack}`,
      );
    }
    if (!rendered || rendered.length < 200) {
      throw new Error(
        `prerender: route ${route} returned suspiciously short markup (${(rendered || '').length} chars). ` +
          'Refusing to write — would overwrite the SPA shell with broken content.',
      );
    }

    // Collect per-page head tags from the rendered tree.
    const headTags = [];
    let stripped = rendered.replace(HEAD_TAG_RE, (raw) => {
      if (isHeadOnlyTag(raw)) {
        headTags.push(raw);
        return '';
      }
      return raw;
    });
    // Collapse any whitespace we just created from removing inline head tags.
    stripped = stripped.replace(/>\s+</g, '><').trim();

    // Inject the lifted tags into <head>, before the existing JSON-LD
    // script so order is: meta -> title -> canonical -> JSON-LD.
    let pageHtml = template;
    if (headTags.length > 0) {
      // Per-page tags that should fully replace any matching default
      // already in the template (avoids two <title>s, two
      // <meta name="description">s, two og:title, etc.). The match
      // key is the attribute that identifies the tag uniquely.
      const REPLACE_KEYS = [
        { re: /<title>[\s\S]*?<\/title>/i, kind: 'title' },
        {
          re: /<meta[^>]+name=["']description["'][^>]*\/?>/i,
          kind: 'meta[name=description]',
        },
        {
          re: /<meta[^>]+property=["']og:title["'][^>]*\/?>/i,
          kind: 'meta[property=og:title]',
        },
        {
          re: /<meta[^>]+property=["']og:description["'][^>]*\/?>/i,
          kind: 'meta[property=og:description]',
        },
        {
          re: /<meta[^>]+property=["']og:url["'][^>]*\/?>/i,
          kind: 'meta[property=og:url]',
        },
        {
          re: /<meta[^>]+name=["']twitter:title["'][^>]*\/?>/i,
          kind: 'meta[name=twitter:title]',
        },
        {
          re: /<meta[^>]+name=["']twitter:description["'][^>]*\/?>/i,
          kind: 'meta[name=twitter:description]',
        },
        {
          re: /<link[^>]+rel=["']canonical["'][^>]*\/?>/i,
          kind: 'link[rel=canonical]',
        },
      ];
      const seen = new Set();
      for (const tag of headTags) {
        // Find which (if any) replace-key matches this tag.
        const m = REPLACE_KEYS.find((k) => k.re.test(tag));
        if (m) {
          m.re.lastIndex = 0; // reset because RegExp.test with /g keeps state
          // If we already replaced this kind, skip (rare — two metas
          // with the same identifier would be a bug in the page).
          if (seen.has(m.kind)) continue;
          seen.add(m.kind);
          pageHtml = pageHtml.replace(m.re, tag);
        } else {
          // Unknown head tag (e.g. a future page adds a new meta).
          // Append before </head>.
          pageHtml = pageHtml.replace('</head>', `    ${tag}\n  </head>`);
        }
      }
    }

    const out = pageHtml.replace(ROOT_DIV, `<div id="root">${stripped}</div>`);
    const outPath =
      route === '/' ? templatePath : join(DIST, route.slice(1), 'index.html');
    mkdirSync(dirname(outPath), { recursive: true });
    writeFileSync(outPath, out);
    written += 1;
    const rel = outPath.startsWith(DIST) ? outPath.slice(DIST.length).replace(/^[\\/]/, '') : outPath;
    console.log(`prerender  ${route.padEnd(22)} -> ${rel} (${out.length} bytes, +${headTags.length} head tag(s))`);
  }

  // dist/404.html — Netlify's default for unknown paths when no
  // _redirects rule applies. Copy the home prerender so 404s still
  // carry the brand and the nav links to real routes.
  copyFileSync(join(DIST, 'index.html'), join(DIST, '404.html'));
  written += 1;
  console.log('prerender  404                    -> 404.html');

  console.log(`prerender: wrote ${written} file(s).`);
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
