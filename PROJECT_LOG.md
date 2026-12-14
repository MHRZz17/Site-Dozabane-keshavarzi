# Project log — Zarsa Agri Tools site

Chronological record of the build, the decisions behind it and the QA evidence.
Times are local (Asia/Tehran). Tags mark the state of the repository at each
phase.

## Brief

Build a fast, accessible, bilingual brand site for a farming-tool manufacturer:

- Astro static output, latest stable; Tailwind with logical properties for RTL
- Persian (default, RTL) + English (LTR), fully translated, no hard-coded strings
- Self-hosted fonts, WebP images under 200 KB with intrinsic dimensions
- Complete SEO: per-page titles/descriptions, canonical, hreflang, sitemap,
  Open Graph, JSON-LD
- `contact.php` handler and Apache config for shared hosting
- Lighthouse > 95, real commits/tags, hand-over documentation

## Phase 1 — Setup (`phase-1-setup`)

- Astro 7 project, Tailwind 4 through the Vite plugin, `output: 'static'`,
  `build.format: 'directory'`, `trailingSlash: 'always'`, `compressHTML`.
- Design tokens in `src/styles/global.css` (`forest`, `olive`, `cream`, `sand`,
  `clay`, `ink`, `muted`) so components never hard-code hex values.
- Locale-first routing under `src/pages/[lang]/`, root `/` redirects to `/fa/`.
- `src/i18n/ui.ts` with `getLangFromUrl`, `route`, `switchLangPath` and a
  `Ui` type derived from `fa.json`; a missing English key breaks the build.

## Phase 2 — Content (`phase-2-content`)

- `src/data/products.ts`: six categories, 24 products with specs, materials,
  warranty and bilingual copy — one source of truth for cards, category pages
  and JSON-LD.
- Full interface copy in `fa.json` / `en.json` (nav, hero, trust bar, stats,
  process, testimonials, FAQ, footer, form labels and errors).
- Brand voice: short sentences, concrete numbers (1065 carbon steel, 7-year
  blade warranty, 480 dealers), no marketing filler.

## Phase 3 — Pages (`phase-3-pages`)

- Home: hero, trust strip, category grid, featured tools, process, stats,
  testimonials, FAQ, contact CTA.
- Product gallery + six category pages with breadcrumbs, spec tables and
  related categories.
- About with timeline and standards section; contact with form, map details,
  opening hours and a no-JS fallback.
- 404 for both locales and a root 404; skip link, landmark structure, visible
  focus styles, `aria-current="page"` in the header.

## Phase 4 — Assets (`phase-4-assets`)

- `scripts/process-images.mjs`: Sharp pipeline from `assets-src/` to WebP at
  2–3 widths per role, quality ladder down to 38, hard cap of 200 KB per file,
  plus Open Graph JPEGs, favicons and maskable app icons.
- Self-hosted Vazirmatn (Arabic + Latin subsets) and Inter via Fontsource;
  `font-display: swap`, primary subset preloaded per locale.
- Photography sourced from Pexels and Wikimedia Commons; every licence and
  author recorded in `assets-src/manifest.json` and `IMAGE_CREDITS.md`.

## Phase 5 — SEO, accessibility, deployment

- Per-page SEO copy moved to `src/data/category-seo.ts` and the locale files so
  titles stay at 50–60 characters and descriptions at 140–160.
- Added `src/lib/seo.ts` builders for `Organization`, `WebSite`,
  `BreadcrumbList`, `Product` and `ItemList`, all fed by the visible data.
- `robots.txt` and `manifest.webmanifest` became build-time endpoints so they
  follow the deployment base path instead of hard-coding `/`.
- Accessibility pass: new `--color-olive-ink` token for small olive text
  (5.5:1 on cream instead of 3.3:1), `text-cream/50` → `/70` in the footer and
  category hero, and the language switcher's accessible name now includes its
  visible label (`EN` / `FA`).
- GitHub Pages support: `base` and `site` are environment-driven
  (`SITE_BASE`, `SITE_ORIGIN`), every internal URL goes through `withBase` /
  `stripBase`, and `contact.php` reads the same prefix from `ZARSA_BASE`.
- `scripts/check-links.mjs` (npm `check:links`) audits the built output: title
  and description budgets, one `h1`, `lang`/`dir`, canonical, hreflang, image
  `alt`, `srcset` files and every internal link.

## Quality evidence

### Build and content audit

```
npm run build      → 24 pages in ~3 s
npm run check:links → pages 23, problems 0
```

- 0 broken internal links, 0 missing images, 0 images without `alt`
- Every page: one `h1`, `lang`/`dir`, canonical, 3 `hreflang` links
- All content pages inside the 50–60 / 140–160 character budgets
  (only the intentionally short 404 pages are outside)

### Lighthouse (local, mobile preset, Python `http.server`)

Served without gzip, so compression-dependent audits fail by design; production
`.htaccess` enables deflate/brotli.

| Page | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- |
| `/fa/` | 91 | 96 → 100 | 100 | 100 |
| `/en/` | 92 | 96 → 100 | 100 | 100 |
| `/fa/products/` | 74 | 96 → 100 | 100 | 100 |
| `/fa/contact/` | 97 | 96 → 100 | 100 | 100 |

Accessibility was 96 before the olive-contrast and language-switcher fixes; the
final run reports **100 on all six audited pages** (`/fa/`, `/en/`,
`/fa/products/`, one category page, `/fa/about/`, `/fa/contact/`). Performance
figures come from the earlier run on the same server; the accessibility fixes
changed only text colours and one label. Remaining performance headroom is LCP
(hero image) and TBT on the product gallery — both dominated by the
uncompressed local server.

### Live deployment

- Source: <https://github.com/MHRZz17/Site-Dozabane-keshavarzi> (`main`)
- Preview build: <https://mhrzz17.github.io/Site-Dozabane-keshavarzi/fa/>
- The Pages build is generated with `SITE_BASE=/Site-Dozabane-keshavarzi` and
  `SITE_ORIGIN=https://mhrzz17.github.io`, then committed to the `gh-pages`
  branch and served from its root with `.nojekyll` (the `_astro/` bundle would
  otherwise be ignored by Jekyll).

## Decisions worth remembering

1. **Directory format + trailing slash** keeps canonical and internal links
   identical, so `hreflang` never points at a redirect.
2. **No client framework.** The only JavaScript is the mobile menu, the
   language-aware form handler and a small reveal observer (~4 KB).
3. **Sub-path aware URLs from day one.** Adding `SITE_BASE` later would have
   meant touching every link; the helpers cost one indirection.
4. **Images are committed, originals are not deployed.** `public/images` is
   3.6 MB total; `assets-src` holds the 19 MB masters for future re-crops.
5. **`gh-pages` branch instead of Actions.** No workflow token to manage and the
   built output is exactly what is reviewed locally.

## Open items for the client

- Replace the placeholder phone/email/address in `fa.json` / `en.json` and in
  the `Organization` JSON-LD with the real office details.
- Point `contact.php` at the real mailbox (`$config['to']`) and test one real
  submission on the host.
- Uncomment the non-www redirect in `.htaccess` once the domain is final.
- Upload `dist/` to the host; GitHub Pages is a preview, not the production host.
