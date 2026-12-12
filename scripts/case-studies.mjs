/**
 * Case-study pages — one template for all five projects.
 *
 * Each project's bilingual text lives in content/work/<slug>.mjs.
 * This module renders the Arabic source page work/<slug>/index.html
 * (with data-i18n keys) and its English dictionary i18n/en/<slug>.json.
 * build.mjs runs it first, then treats the result like any other page.
 *
 * Every page has the same sections, in the same order, at the same size:
 * cover · problem · context · idea · gallery · contribution · process ·
 * design decisions · implementation · features · limitations · outcome & learning.
 * Only the visual treatment (cover + gallery style) differs between projects.
 */
import { readdir, writeFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

// Pager order: alphabetical by English title. It is a reading loop, not a ranking.
export const ORDER = ['healthy-home', 'jisr', 'national-day-map', 'national-day-wall', 'rifqa'];

// Arabic text for shared labels; English lives in i18n/en/common.json under the same keys.
const AR = {
  'nav.home': 'الرئيسية', 'nav.work': 'الأعمال',
  'cs.crumbs': 'مسار التنقل',
  'cs.year': 'السنة', 'cs.context': 'السياق', 'cs.work': 'طبيعة العمل', 'cs.platform': 'المنصة', 'cs.links': 'روابط',
  'cs.s.problem': 'المشكلة', 'cs.s.context': 'السياق', 'cs.s.idea': 'الفكرة', 'cs.s.contribution': 'المساهمة',
  'cs.mine': 'مساهمتي', 'cs.team': 'مساهمة الفريق', 'cs.na': 'لا ينطبق — مشروع فردي.',
  'cs.s.process': 'مراحل العمل', 'cs.s.design': 'قرارات التصميم', 'cs.s.impl': 'التنفيذ', 'cs.s.features': 'المزايا',
  'cs.s.limits': 'القيود التقنية', 'cs.s.outcome': 'النتيجة والتعلّم', 'cs.outcome': 'النتيجة', 'cs.learning': 'ما تعلّمته',
  'cs.f.feature': 'الميزة', 'cs.f.status': 'الحالة', 'cs.stack': 'التقنيات',
  'cs.st.done': 'منفّذة', 'cs.st.proto': 'في النموذج الأولي', 'cs.st.sim': 'محاكاة', 'cs.st.ui': 'واجهة فقط',
  'cs.st.proposed': 'مقترحة', 'cs.st.no': 'غير منفّذة', 'cs.st.seen': 'ظاهرة في الموقع المنشور',
  'cs.gallery': 'معرض', 'cs.prev': 'السابق', 'cs.next': 'التالي', 'cs.all': 'كل الأعمال',
  'cs.scroll': 'مرّر جانبيًا لرؤية المزيد', 'cs.pager': 'التنقل بين المشاريع', 'cs.newTab': '(يفتح في تبويب جديد)',
};

const SECTIONS = ['problem', 'context', 'idea', 'contribution', 'process', 'design', 'impl', 'features', 'limits', 'outcome'];

export async function buildCaseStudies(ROOT) {
  const dir = join(ROOT, 'content/work');
  const projects = {};
  for (const f of (await readdir(dir)).filter((x) => x.endsWith('.mjs'))) {
    const mod = await import(pathToFileURL(join(dir, f)).href + '?v=' + Date.now());
    projects[mod.default.slug] = mod.default;
  }
  const written = [];
  ORDER.forEach((slug, i) => {
    if (!projects[slug]) throw new Error(`content/work/${slug}.mjs is missing`);
  });
  for (let i = 0; i < ORDER.length; i++) {
    const p = projects[ORDER[i]];
    const prev = projects[ORDER[(i + ORDER.length - 1) % ORDER.length]];
    const next = projects[ORDER[(i + 1) % ORDER.length]];
    const { html, dict } = render(p, prev, next);
    await mkdir(join(ROOT, 'work', p.slug), { recursive: true });
    await writeFile(join(ROOT, 'work', p.slug, 'index.html'), html);
    await writeFile(join(ROOT, 'i18n/en', `${p.slug}.json`), JSON.stringify(dict, null, 2) + '\n');
    written.push(p.slug);
  }
  return written;
}

/* ---------------------------------------------------------------------------------- */

function render(p, prev, next) {
  const dict = {};
  let n = 0;
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  // a bilingual pair → Arabic markup + English entry under a generated key
  const key = (pair, hint) => {
    const k = `x.${hint}.${++n}`;
    dict[k] = pair[1];
    return k;
  };
  const T = (tag, pair, hint, attrs = '') => {
    if (typeof pair === 'string') return `<${tag}${attrs}>${pair}</${tag}>`;
    return `<${tag}${attrs} data-i18n="${key(pair, hint)}">${pair[0]}</${tag}>`;
  };
  const C = (tag, k, attrs = '') => `<${tag}${attrs} data-i18n="${k}">${AR[k]}</${tag}>`; // common label
  const paras = (list, hint) => list.map((x) => T('p', x, hint)).join('\n          ');
  const img = (it, hint, extra = '') => {
    const base = `../../images/projects/${p.slug}/${it.src}`;
    const altKey = key(it.alt, hint + '.alt');
    const srcset = it.wide ? ` srcset="${base}-900.webp 900w, ${base}.webp 1600w" sizes="(max-width: 760px) 92vw, 60vw"` : '';
    return `<img src="${base}.webp"${srcset} width="${it.w}" height="${it.h}" alt="${esc(it.alt[0])}" data-i18n-attr="alt:${altKey}" loading="lazy" decoding="async"${extra}>`;
  };
  const sec = (id, i, body, labelKey = `cs.s.${id}`) => `
      <section class="cs-section rv" id="${id}" aria-labelledby="${id}-h">
        <div class="cs-section__label">
          <span class="meta">${String(i).padStart(2, '0')}</span>
          ${C('h2', labelKey, ` id="${id}-h"`)}
        </div>
        <div class="cs-section__body">
          ${body}
        </div>
      </section>`;
  const num = (id) => SECTIONS.indexOf(id) + 1;

  /* cover */
  dict['meta.title'] = `${p.title[1]} — Case study · Amal Alzahrani`;
  dict['meta.desc'] = p.metaDesc[1];
  dict['cs.h1'] = p.title[1];
  const linkList = p.links.map((l) => {
    const k = key(l.label, 'link');
    return `<a class="link" href="${l.href}" target="_blank" rel="noopener"><span data-i18n="${k}">${l.label[0]}</span> <span class="sr-only" data-i18n="ui.newTab">${AR['cs.newTab']}</span></a>`;
  }).join('\n              ');

  const cover = coverVisual(p, img);

  /* contribution */
  const contribution = `<div class="cs-sub">
            ${C('h3', 'cs.mine')}
            ${paras(p.mine, 'mine')}
          </div>
          <div class="cs-sub">
            ${C('h3', 'cs.team')}
            ${p.team ? paras(p.team, 'team') : C('p', 'cs.na')}
          </div>`;

  /* process */
  const steps = (list, hint) => `<ol class="steps">
            ${list.map((s) => `<li><div class="cs-sub">${T('h3', s.t, hint)}${s.d ? T('p', s.d, hint) : ''}</div></li>`).join('\n            ')}
          </ol>`;
  let process = (p.processIntro ? paras(p.processIntro, 'proc') + '\n          ' : '') + (p.process?.length ? steps(p.process, 'proc') : '');
  if (p.milestones) {
    process += `
          <div class="cs-sub">
            ${T('h3', p.milestones.title, 'ms')}
            <ol class="milestones">
              ${p.milestones.items.map((m) => `<li>${T('span', m.date, 'ms')}${T('span', m.t, 'ms')}</li>`).join('\n              ')}
            </ol>
            ${p.milestones.note ? T('p', p.milestones.note, 'ms', ' class="note"') : ''}
          </div>`;
  }

  /* design decisions */
  const design = (p.designIntro ? paras(p.designIntro, 'desi') + '\n          ' : '') + (p.design?.length ? steps(p.design, 'des') : '');

  /* implementation */
  const impl = `${paras(p.impl, 'impl')}
          <div class="cs-sub">
            ${C('h3', 'cs.stack')}
            ${typeof p.stack[0] === 'string' || Array.isArray(p.stack[0])
              ? `<ul class="chips">${p.stack.map((s) => T('li', s, 'stack')).join('')}</ul>`
              : ''}
          </div>`;

  /* features */
  const features = `<table class="ftable">
            <thead><tr>${C('th', 'cs.f.feature', ' scope="col"')}${C('th', 'cs.f.status', ' scope="col"')}</tr></thead>
            <tbody>
              ${p.features.map((f) => `<tr><td>${T('span', f.f, 'f')}${f.note ? T('small', f.note, 'f') : ''}</td><td>${C('span', `cs.st.${f.st}`, ` class="fs fs--${f.st}"`)}</td></tr>`).join('\n              ')}
            </tbody>
          </table>`;

  /* limits */
  const limits = `<ul class="bullets">
            ${p.limits.map((x) => T('li', x, 'lim')).join('\n            ')}
          </ul>`;

  /* outcome */
  const outcome = `<div class="cs-sub">
            ${C('h3', 'cs.outcome')}
            ${paras(p.outcome, 'out')}
          </div>
          <div class="cs-sub">
            ${C('h3', 'cs.learning')}
            ${paras(p.learning, 'learn')}
          </div>`;

  const gallery = galleryBand(p, img, T, C, key);

  const pagerLink = (q, dir) => {
    dict[`cs.pg.${dir}`] = q.title[1];
    return `<a class="cs-pager__${dir}" href="../${q.slug}/" rel="${dir}">
          ${C('span', `cs.${dir}`, ' class="meta"')}
          <span class="cs-pager__t" data-i18n="cs.pg.${dir}">${q.title[0]}</span>
        </a>`;
  };

  const html = `<!DOCTYPE html>
<!-- Generated by scripts/case-studies.mjs from content/work/${p.slug}.mjs — edit the content file, then run: npm run build -->
<html lang="ar" dir="rtl" data-page="case-study">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title data-i18n="meta.title">${p.title[0]} — دراسة حالة · أمل الزهراني</title>
  <meta name="description" data-i18n-attr="content:meta.desc" content="${esc(p.metaDesc[0])}">
  <!-- seo:start -->
  <!-- seo:end -->
  <meta name="theme-color" content="#070A14">
  <meta name="site-root" content="../../">
  <link rel="icon" href="../../favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..500&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans+Arabic:wght@400;500;600&family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;1,400&family=Reem+Kufi:wght@400..700&display=swap">
  <link rel="stylesheet" href="../../css/lumen.css">
  <script>document.documentElement.classList.add('js')</script>
  <script type="module" src="../../js/main.js"></script>
</head>
<body>
<!-- @include partials/header.html -->
<!-- @end -->

<main id="main" class="cs" style="--accent:${p.accent}">
  <header class="cs-cover">
    <div class="wrap cs-cover__grid">
      <div class="cs-cover__text">
        <nav class="crumbs meta" aria-label="${AR['cs.crumbs']}" data-i18n-attr="aria-label:cs.crumbs">
          <a href="../../" data-i18n="nav.home">${AR['nav.home']}</a><span aria-hidden="true">/</span><a href="../" data-i18n="nav.work">${AR['nav.work']}</a>
        </nav>
        <h1 class="cs-cover__title" data-i18n="cs.h1">${p.title[0]}</h1>
        ${T('p', p.lede, 'lede', ' class="cs-cover__lede"')}
        <dl class="cs-meta">
          <div>${C('dt', 'cs.year', ' class="meta"')}<dd>${p.year}</dd></div>
          <div>${C('dt', 'cs.work', ' class="meta"')}${T('dd', p.authorship, 'meta')}</div>
          <div>${C('dt', 'cs.context', ' class="meta"')}${T('dd', p.context, 'meta')}</div>
          <div>${C('dt', 'cs.platform', ' class="meta"')}${T('dd', p.platform, 'meta')}</div>
          <div class="cs-meta__links">${C('dt', 'cs.links', ' class="meta"')}<dd>
              ${linkList}
            </dd></div>
        </dl>
      </div>
      <div class="cs-cover__visual">
        ${cover}
      </div>
    </div>
  </header>

  <div class="cs-body wrap">${sec('problem', num('problem'), paras(p.problem, 'prob'))}${sec('context', num('context'), paras(p.contextBody, 'ctx'))}${sec('idea', num('idea'), paras(p.idea, 'idea'))}
  </div>

  ${gallery}

  <div class="cs-body wrap">${sec('contribution', num('contribution'), contribution)}${sec('process', num('process'), process)}${sec('design', num('design'), design)}${sec('impl', num('impl'), impl)}${sec('features', num('features'), features)}${sec('limits', num('limits'), limits)}${sec('outcome', num('outcome'), outcome)}

    <nav class="cs-pager" aria-label="${AR['cs.pager']}" data-i18n-attr="aria-label:cs.pager">
        ${pagerLink(prev, 'prev')}
        <a class="cs-pager__all link" href="../" data-i18n="cs.all">${AR['cs.all']}</a>
        ${pagerLink(next, 'next')}
    </nav>
  </div>

  <!-- @include partials/contact.html -->
  <!-- @end -->
</main>
</body>
</html>
`;
  return { html, dict };
}

/* cover visual: same frame size for every project; only the arrangement differs */
function coverVisual(p, img) {
  const c = p.cover;
  const imgs = (list, extra = () => '') => list.map((it, i) => img(it, 'cover', extra(i))).join('\n          ');
  switch (c.kind) {
    case 'pair':
      return `<div class="cv cv--pair">
          ${img(c.items[0], 'cover', ' class="pair__desk"')}
          ${img(c.items[1], 'cover', ' class="pair__phone"')}
        </div>`;
    default:
      return `<div class="cv cv--${c.kind}${c.extra ? ' ' + c.extra : ''}">
          ${imgs(c.items)}
        </div>`;
  }
}

/* gallery band: one band height for all five (see .cs-gallery) */
function galleryBand(p, img, T, C, key) {
  const g = p.gallery;
  const fig = (it, inner = '') => `<figure>${inner}${img(it, 'gal')}${it.cap ? T('figcaption', it.cap, 'gal') : ''}</figure>`;
  let body;
  switch (g.kind) {
    case 'jisr':
      body = `<div class="g-jisr">
        <div class="g-jisr__phones">${g.phones.map((it) => fig(it)).join('')}</div>
        <div class="g-jisr__desk">${g.desk.map((it) => fig(it)).join('')}</div>
      </div>`;
      break;
    case 'journey':
      body = `<div class="g-journey">${g.items.map((it, i) => fig(it, `<span class="g-journey__stop" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>`)).join('')}</div>`;
      break;
    case 'shelf':
      body = `<div class="g-shelf" data-scroller tabindex="0" role="region" aria-label="${p.title[0]}" data-i18n-attr="aria-label:cs.h1">
        ${g.items.map((it) => `<figure class="g-shelf__item">${img(it, 'gal')}<figcaption class="g-shelf__label">${T('span', it.cap, 'gal')}${C('span', `cs.st.${it.st}`, ` class="fs fs--${it.st}"`)}</figcaption></figure>`).join('\n        ')}
        ${g.cards.map((c) => `<div class="g-shelf__card">${C('span', `cs.st.${c.st}`, ` class="fs fs--${c.st}"`)}${T('h3', c.t, 'gal')}${T('p', c.d, 'gal')}</div>`).join('\n        ')}
      </div>
      ${C('p', 'cs.scroll', ' class="meta scroll-hint"')}`;
      break;
    case 'cinema':
      body = `<div class="g-cinema" data-scroller tabindex="0" role="region" aria-label="${p.title[0]}" data-i18n-attr="aria-label:cs.h1">
        ${g.items.map((it, i) => `<figure>${img(it, 'gal')}<figcaption><b>${String(i + 1).padStart(2, '0')}</b>${T('span', it.cap, 'gal')}</figcaption></figure>`).join('\n        ')}
      </div>
      ${C('p', 'cs.scroll', ' class="meta scroll-hint"')}`;
      break;
    default: // phones, wall
      body = `<div class="g-${g.kind}${g.extra ? ' ' + g.extra : ''}">${g.items.map((it) => fig(it)).join('')}</div>`;
  }
  return `<section class="cs-gallery chapter--${g.band}" aria-labelledby="gallery-h">
    <div class="wrap">
      <div class="cs-gallery__head">
        ${T('h2', g.title, 'galh', ' id="gallery-h"')}
        ${g.note ? T('p', g.note, 'galn', ' class="meta"') : C('p', 'cs.gallery', ' class="meta"')}
      </div>
      ${body}
    </div>
  </section>`;
}
