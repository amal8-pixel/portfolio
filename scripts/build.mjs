#!/usr/bin/env node
/**
 * AMAL portfolio — bilingual static build (no dependencies).
 *
 * Arabic pages are the source of truth and are served as-is from the site root.
 * This script:
 *   1. expands shared partials into each Arabic page (between <!-- @include x --> … <!-- @end -->),
 *   2. writes the SEO block (canonical, hreflang, Open Graph, Twitter) into each Arabic page,
 *   3. generates static English pages under /en/ from the Arabic HTML + i18n/en/*.json,
 *   4. writes sitemap.xml and robots.txt.
 *
 * Usage:  node scripts/build.mjs          (or: npm run build)
 * Fails (exit 1) if an English translation key is missing or Arabic text leaks into /en/.
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildCaseStudies } from './case-studies.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = {
  baseUrl: 'https://amal8-pixel.github.io/portfolio/', // must end with "/"
  ogImage: 'images/og/amal-lumen.jpg',
  siteName: { ar: 'أمل الزهراني', en: 'Amal Alzahrani' },
};

// Every Arabic source page. `path` is the public directory ('' = site root).
const PAGES = [
  { file: 'index.html', path: '', id: 'home', nav: 'home' },
  { file: 'work/index.html', path: 'work/', id: 'work', nav: 'work' },
  { file: 'about/index.html', path: 'about/', id: 'about', nav: 'about' },
  { file: 'work/jisr/index.html', path: 'work/jisr/', id: 'jisr', nav: 'work' },
  { file: 'work/rifqa/index.html', path: 'work/rifqa/', id: 'rifqa', nav: 'work' },
  { file: 'work/healthy-home/index.html', path: 'work/healthy-home/', id: 'healthy-home', nav: 'work' },
  { file: 'work/hash-plus/index.html', path: 'work/hash-plus/', id: 'hash-plus', nav: 'work' },
  { file: 'work/national-day-wall/index.html', path: 'work/national-day-wall/', id: 'national-day-wall', nav: 'work' },
  { file: 'work/national-day-map/index.html', path: 'work/national-day-map/', id: 'national-day-map', nav: 'work' },
];

const ASSET_DIRS = /^(?:\.\/)?((?:\.\.\/)*)(css|js|images|assets|fonts|favicon\.svg)/;
const ARABIC = /[؀-ۿݐ-ݿﭐ-﷿ﹰ-﻿]/;

const errors = [];
const depthOf = (p) => (p.match(/\//g) || []).length;
const relRoot = (p) => (depthOf(p) === 0 ? './' : '../'.repeat(depthOf(p)));
const read = (f) => readFile(join(ROOT, f), 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const text = (html) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

async function loadDict(id) {
  const common = JSON.parse(await read('i18n/en/common.json'));
  let page = {};
  try { page = JSON.parse(await read(`i18n/en/${id}.json`)); } catch (e) {
    if (e.code !== 'ENOENT') throw new Error(`i18n/en/${id}.json: ${e.message}`);
  }
  return { ...common, ...page };
}

/* ---------- 1. partials ---------- */
async function expandIncludes(html, page) {
  const re = /<!-- @include (\S+) -->[\s\S]*?<!-- @end -->/g;
  const jobs = [];
  html.replace(re, (m, file) => { jobs.push(file); return m; });
  const parts = {};
  for (const f of jobs) parts[f] = await read(f);
  return html.replace(re, (m, file) => {
    let p = parts[file]
      .replaceAll('{{root}}', relRoot(page.path))
      .replaceAll('{{alt}}', relRoot(page.path) + 'en/' + page.path)
      .trim();
    p = p.replace(new RegExp(`(<a [^>]*data-nav="${page.nav}")`, 'g'), '$1 aria-current="page"');
    return `<!-- @include ${file} -->\n${p}\n<!-- @end -->`;
  });
}

/* ---------- 2. SEO block ---------- */
function seoBlock(html, page, lang) {
  const title = text((html.match(/<title[^>]*>([\s\S]*?)<\/title>/) || [])[1] || '');
  const desc = (html.match(/<meta name="description"[^>]*content="([^"]*)"/) || [])[1] || '';
  const arUrl = SITE.baseUrl + page.path;
  const enUrl = SITE.baseUrl + 'en/' + page.path;
  const self = lang === 'ar' ? arUrl : enUrl;
  const lines = [
    `<link rel="canonical" href="${self}">`,
    `<link rel="alternate" hreflang="ar" href="${arUrl}">`,
    `<link rel="alternate" hreflang="en" href="${enUrl}">`,
    `<link rel="alternate" hreflang="x-default" href="${arUrl}">`,
    `<meta property="og:type" content="${page.id === 'home' ? 'profile' : 'website'}">`,
    `<meta property="og:site_name" content="${esc(SITE.siteName[lang])}">`,
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${desc}">`,
    `<meta property="og:url" content="${self}">`,
    `<meta property="og:locale" content="${lang === 'ar' ? 'ar_SA' : 'en_US'}">`,
    `<meta property="og:locale:alternate" content="${lang === 'ar' ? 'en_US' : 'ar_SA'}">`,
    `<meta property="og:image" content="${SITE.baseUrl + SITE.ogImage}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="${lang === 'ar' ? 'أمل الزهراني — أبعد من الكود' : 'Amal Alzahrani — Beyond the Code'}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(title)}">`,
    `<meta name="twitter:description" content="${desc}">`,
    `<meta name="twitter:image" content="${SITE.baseUrl + SITE.ogImage}">`,
  ];
  return html.replace(/<!-- seo:start -->[\s\S]*?<!-- seo:end -->/, `<!-- seo:start -->\n  ${lines.join('\n  ')}\n  <!-- seo:end -->`);
}

/* ---------- 3. translation ---------- */
function matchClose(html, from, tag) {
  // `from` = index just after the opening tag's ">"; returns index of matching "</tag>"
  const open = new RegExp(`<${tag}(?=[\\s>/])`, 'gi');
  const close = new RegExp(`</${tag}\\s*>`, 'gi');
  let depth = 1, pos = from;
  while (depth > 0) {
    open.lastIndex = pos; close.lastIndex = pos;
    const o = open.exec(html), c = close.exec(html);
    if (!c) return -1;
    if (o && o.index < c.index) { depth++; pos = o.index + 1; }
    else { depth--; pos = c.index + 1; if (depth === 0) return c.index; }
  }
  return -1;
}

function translate(html, dict, page) {
  const missing = new Set();
  const used = new Set();
  const get = (k) => { used.add(k); if (!(k in dict)) { missing.add(k); return `[[MISSING ${k}]]`; } return dict[k]; };

  // inner content: process last-to-first so indices stay valid
  const starts = [];
  const re = /<([a-zA-Z][\w-]*)\b[^>]*?\sdata-i18n="([^"]+)"[^>]*>/g;
  let m;
  while ((m = re.exec(html))) starts.push({ tag: m[1], key: m[2], start: m.index, end: m.index + m[0].length });
  for (let i = starts.length - 1; i >= 0; i--) {
    const s = starts[i];
    const close = matchClose(html, s.end, s.tag);
    if (close < 0) { errors.push(`${page.file}: unclosed <${s.tag}> for key ${s.key}`); continue; }
    html = html.slice(0, s.end) + get(s.key) + html.slice(close);
  }

  // attributes: data-i18n-attr="attr:key;attr2:key2"
  html = html.replace(/<([a-zA-Z][\w-]*)\b([^>]*?)\sdata-i18n-attr="([^"]+)"([^>]*)>/g, (all, tag, before, spec, after) => {
    let attrs = before + after;
    for (const pair of spec.split(';')) {
      const [attr, key] = pair.split(':').map((x) => x.trim());
      const val = esc(text(get(key)) || get(key));
      const ar = new RegExp(`\\s${attr}="[^"]*"`);
      attrs = ar.test(attrs) ? attrs.replace(ar, ` ${attr}="${val}"`) : `${attrs} ${attr}="${val}"`;
    }
    return `<${tag}${attrs} data-i18n-attr="${spec}">`;
  });
  return { html, missing, used };
}

function rewriteAssets(html) {
  const fix = (url) => (ASSET_DIRS.test(url) ? '../' + url.replace(/^\.\//, '') : url);
  html = html.replace(/\s(src|href|data-src)="([^"]+)"/g, (all, a, v) => ` ${a}="${fix(v)}"`);
  html = html.replace(/\s(srcset|data-shots)="([^"]+)"/g, (all, a, v) => {
    const out = v.replace(/((?:\.\.\/)*(?:css|js|images|assets|fonts)\/[^\s,|+"]+)/g, (u) => '../' + u);
    return ` ${a}="${out}"`;
  });
  return html;
}

function checkArabic(html, page) {
  let body = html
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<style[\s\S]*?<\/style>/g, '')
    .replace(/<!--[\s\S]*?-->/g, '');
  // remove intentionally-Arabic elements (lang="ar") including their content
  for (let guard = 0; guard < 50; guard++) {
    const mm = /<([a-zA-Z][\w-]*)\b[^>]*\slang="ar"[^>]*>/.exec(body);
    if (!mm) break;
    const close = matchClose(body, mm.index + mm[0].length, mm[1]);
    body = body.slice(0, mm.index) + body.slice(close < 0 ? mm.index + mm[0].length : close + mm[1].length + 3);
  }
  const leaks = [];
  body.replace(/>([^<]+)</g, (a, t) => { if (ARABIC.test(t)) leaks.push(t.trim().slice(0, 60)); return a; });
  body.replace(/\s(alt|aria-label|title|content|placeholder|data-note)="([^"]*)"/g, (a, n, v) => { if (ARABIC.test(v)) leaks.push(`${n}="${v.slice(0, 50)}"`); return a; });
  if (leaks.length) errors.push(`${page.file} → en: Arabic text left untranslated:\n    - ${[...new Set(leaks)].slice(0, 12).join('\n    - ')}`);
}

/* ---------- run ---------- */
// 0. render the six case studies (Arabic source + English dictionary) from content/work/*.mjs
const cs = await buildCaseStudies(ROOT);
console.log(`case studies: ${cs.length} rendered`);

const allUsed = new Map();
for (const page of PAGES) {
  let ar;
  try { ar = await read(page.file); } catch { errors.push(`${page.file}: source page not found`); continue; }
  ar = await expandIncludes(ar, page);
  ar = seoBlock(ar, page, 'ar');
  await writeFile(join(ROOT, page.file), ar);

  const dict = await loadDict(page.id);
  let { html: en, missing, used } = translate(ar, dict, page);
  used.forEach((k) => allUsed.set(k, true));
  if (missing.size) errors.push(`${page.file}: missing English keys → ${[...missing].join(', ')}`);

  en = en.replace(/<html lang="ar" dir="rtl"/, '<html lang="en" dir="ltr"');
  en = rewriteAssets(en);
  // language switch → Arabic twin
  en = en.replace(/(<a [^>]*?)href="[^"]*"([^>]*data-lang-switch)/, `$1href="${'../'.repeat(depthOf(page.path) + 1)}${page.path}"$2`);
  en = seoBlock(en, page, 'en');
  checkArabic(en, page);

  const out = join(ROOT, 'en', page.file);
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, en);
  console.log(`  ✓ ${page.file.padEnd(36)} → en/${page.file}`);
}

// sitemap + robots
const today = new Date().toISOString().slice(0, 10);
const urls = PAGES.map((p) => {
  const ar = SITE.baseUrl + p.path, en = SITE.baseUrl + 'en/' + p.path;
  const alt = `<xhtml:link rel="alternate" hreflang="ar" href="${ar}"/><xhtml:link rel="alternate" hreflang="en" href="${en}"/><xhtml:link rel="alternate" hreflang="x-default" href="${ar}"/>`;
  return `  <url><loc>${ar}</loc><lastmod>${today}</lastmod>${alt}</url>\n  <url><loc>${en}</loc><lastmod>${today}</lastmod>${alt}</url>`;
}).join('\n');
await writeFile(join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`);
await writeFile(join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.baseUrl}sitemap.xml\n`);

// unused keys are a warning, not an error
const unused = [];
for (const f of ['common', ...PAGES.map((p) => p.id)]) {
  try { for (const k of Object.keys(JSON.parse(await read(`i18n/en/${f}.json`)))) if (!allUsed.has(k)) unused.push(`${f}:${k}`); } catch {}
}
if (unused.length) console.log(`  ! unused English keys (${unused.length}): ${unused.join(', ')}`);

if (errors.length) {
  console.error(`\n✗ Build failed:\n  ${errors.join('\n  ')}`);
  process.exit(1);
}
console.log(`\n✓ Built ${PAGES.length} Arabic pages + ${PAGES.length} English pages, sitemap.xml, robots.txt`);
