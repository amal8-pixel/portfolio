# Amal Alzahrani — Portfolio

A bilingual, single-page static portfolio: Arabic at `/` (RTL) and English at `/en/` (LTR).
Plain HTML, CSS and JavaScript — no framework and no npm dependencies.

## Preview locally

```sh
npm run build      # or: node scripts/make.mjs
npm run serve      # or: python3 -m http.server 8080
```

Open <http://localhost:8080/> (Arabic) or <http://localhost:8080/en/> (English).
A local server is needed because the script is an ES module.

## Where things live

| Path | What it is |
| --- | --- |
| `scripts/make.mjs` | **The source of all text.** Every string is an `[ar, en]` pair; it writes `index.html` and `en/index.html`. Edit text here, not in the generated HTML. |
| `css/sheets.css` | All styles. Logical properties (`inline-start`/`end`) mirror the layout for RTL. |
| `js/sheets.js` | Scroll reveal, timeline, card hover, the statement orbit, copy-email chip. Respects `prefers-reduced-motion`. |
| `fonts/` | Self-hosted woff2 files and `fonts.css` (no requests to Google at runtime). `get-fonts.mjs` re-downloads them. |
| `images/projects/` | Project screenshots. `images/og/` holds the share images. |
| `sitemap.xml`, `robots.txt` | Two URLs: `/` and `/en/`. |
| `404.html` | Bilingual not-found page (generated; uses absolute `/portfolio/` paths because Pages serves it at any address). |
| `about/`, `work/`, `en/about/`, `en/work/` | Generated redirects from the old addresses to `#story` or the project's card (`#p-<project>`). |

## Publishing

GitHub Pages serves the repository root of `main`. After editing `scripts/make.mjs`, run the build
and commit the regenerated `index.html` and `en/index.html` together with the source change.
