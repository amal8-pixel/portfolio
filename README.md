# Amal Alzahrani — Portfolio (Lumen · أبعد من الكود)

A bilingual, static portfolio. Arabic is the default language and the source of truth;
English pages are generated from it. Plain HTML, CSS and JavaScript — no framework and no
npm dependencies.

## Preview locally

```sh
npm run build      # or: node scripts/build.mjs
npm run serve      # or: python3 -m http.server 8080
```

Open <http://localhost:8080/> (Arabic) or <http://localhost:8080/en/> (English).
A local server is needed because the scripts are ES modules (opening the file directly won't run them).

## How the site is built

`node scripts/build.mjs` (Node 20+) does everything, in this order:

1. **Case studies.** Renders the five project pages `work/<slug>/index.html` and their English
   dictionaries `i18n/en/<slug>.json` from `content/work/<slug>.mjs`, through one template
   (`scripts/case-studies.mjs`). This keeps all five identical in structure and weight.
   **Edit case-study text in `content/work/*.mjs`, not in the generated HTML.**
2. **Partials.** Expands `<!-- @include partials/x.html --> … <!-- @end -->` blocks
   (header, contact, the five-project list) in every Arabic page.
3. **SEO.** Writes canonical, `hreflang`, Open Graph and Twitter tags between
   `<!-- seo:start -->` and `<!-- seo:end -->`.
4. **English pages.** Writes `/en/…` from the Arabic HTML: text marked `data-i18n="key"` and
   attributes marked `data-i18n-attr="attr:key"` are replaced from `i18n/en/common.json` plus
   `i18n/en/<page>.json`. Asset paths and the language switch are rewritten.
5. **`sitemap.xml` and `robots.txt`.**

The build **fails** if an English key is missing or Arabic text is left in an English page.
Commit the generated files too (`en/`, `work/*/index.html`, `sitemap.xml`): the host serves
them as static files.

## Where things are

| Path | What |
|---|---|
| `index.html`, `work/index.html`, `about/index.html` | Arabic source pages |
| `content/work/*.mjs` | Case-study text, Arabic and English side by side |
| `i18n/en/*.json` | English text for the hand-written pages and shared labels |
| `partials/` | Header, contact/footer, five-project list |
| `css/lumen.css` | All styles (tokens, layout, components, responsive) |
| `js/` | `lumen.js` (hero light), `work.js` (Project Lens), `skills-map.js` + `skills-data.js` (Skills Map), `ui.js` (dialog, tabs, timeline, copy) |
| `images/projects/` | Optimised WebP screenshots |
| `images/og/amal-lumen.jpg` | Social preview image (1200×630) |

To add a skill or link one to new evidence, edit `js/skills-data.js`. Every skill must point
to real evidence; skills without project evidence use the `exploring` level.

## Settings to check before publishing

- `SITE.baseUrl` in `scripts/build.mjs` is `https://amal8-pixel.github.io/portfolio/`.
  Change it if the site is published elsewhere, then rebuild.
- Fonts load from Google Fonts.
