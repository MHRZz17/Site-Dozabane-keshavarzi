# Zarsa Agri Tools — bilingual brand site

Static marketing site for **Zarsa** (زرسا), an Iranian manufacturer of professional
farming and gardening tools. Two complete locales, Persian (RTL, default) and
English (LTR), built with Astro and deployed as plain HTML/CSS/JS.

- Persian: `/fa/` · English: `/en/`
- 24 pages: home, about, product gallery, six category pages, contact, 404
- No client framework, no runtime CSS-in-JS, no external font or CDN requests

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Astro 7 (`output: 'static'`) |
| Styling | Tailwind CSS 4 via `@tailwindcss/vite`, CSS logical properties for RTL |
| Fonts | `@fontsource/vazirmatn` + `@fontsource/inter`, self-hosted subsets |
| Images | `sharp` pipeline → WebP, 2–3 widths per role, all < 200 KB |
| SEO | `@astrojs/sitemap`, hreflang, canonical, Open Graph, JSON-LD |
| Forms | `public/contact.php` (PHP 8, honeypot + throttle, no database) |

## Requirements

- Node.js **22.23.4+** (see `engines`)
- PHP 8.0+ only on the production host, for the contact form

## Commands

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in dist/
npm run preview    # serve dist/
npm run check:links # post-build audit: titles, descriptions, alts, internal links
npm run images     # regenerate public/images + icons from assets-src/
```

`check:links` reads `SITE_BASE`, so pass the same value used for the build when
auditing the GitHub Pages output.

## Project layout

```
src/
  components/    Header, Footer, Logo, Icon, Picture, cards, breadcrumbs
  data/          products.ts (catalog copy), category-seo.ts (meta copy)
  i18n/          ui.ts helpers, fa.json, en.json (all interface strings)
  layouts/       BaseLayout.astro (head, hreflang, JSON-LD, shell)
  lib/           seo.ts (schema builders, absolute URLs)
  pages/         [lang]/ routes, root redirect, robots.txt.ts, manifest.webmanifest.ts
  styles/        global.css (theme tokens) + fonts.css
public/          fonts, images, favicons, .htaccess, contact.php
assets-src/      original photography (not deployed) + credits manifest
scripts/         process-images.mjs, check-links.mjs
```

### Routing and the deployment sub-path

All internal links are produced by helpers in `src/i18n/ui.ts`:

- `route(lang, path)` → `/fa/products/…` (trailing slash enforced)
- `withBase(path)` → prefixes `import.meta.env.BASE_URL`
- `stripBase(pathname)` → removes it again for active-nav comparisons

`base` and `site` come from environment variables in `astro.config.mjs`, so the
same source builds for the real domain and for a GitHub Pages preview:

```bash
# production domain (defaults)
npm run build

# GitHub Pages preview under /Site-Dozabane-keshavarzi
SITE_BASE=/Site-Dozabane-keshavarzi SITE_ORIGIN=https://mhrzz17.github.io npm run build
```

The PHP handler reads the same sub-path from `ZARSA_BASE` so the redirect after
submit keeps working in both deployments.

## Internationalisation

Interface strings live in `src/i18n/fa.json` and `src/i18n/en.json`; product and
category copy in `src/data/products.ts` and `src/data/category-seo.ts`. Adding a
string means adding it to both JSON files — the `Ui` type is derived from the
Persian file, so a missing English key fails the build instead of shipping a
blank label.

RTL is handled with logical utilities (`ms-*`, `me-*`, `ps-*`, `pe-*`,
`start-*`, `end-*`) plus `dir` on `<html>`; there are no left/right hacks.

## SEO

- One `<h1>` per page, descriptive titles (50–60 chars) and descriptions
  (140–160 chars) — enforced by `npm run check:links`
- `hreflang` pairs (`fa-IR`, `en-US`, `x-default`) and self-referencing canonicals
- `sitemap-index.xml` with both locales; `robots.txt` generated at build time
- `Organization`, `WebSite`, `BreadcrumbList` and `Product`/`ItemList` JSON-LD
- Open Graph and Twitter cards with 1200×630 JPEG originals
- Web app manifest with maskable icons and correct `start_url`/`scope`

## Accessibility and performance

- Target: Lighthouse ≥ 95 in every category (see `PROJECT_LOG.md` for results)
- Visible focus rings, skip link, labelled nav landmarks, `aria-current="page"`
- Contrast-checked palette (`--color-olive-ink` exists for small olive text)
- System-font fallback stack, `font-display: swap`, preloaded primary subset
- Images carry intrinsic `width`/`height` to keep CLS at zero

## Deployment

### Own domain

1. `npm run build`
2. Upload the contents of `dist/` to the web root
3. Keep `contact.php` and `.htaccess` (compression, caching, security headers)
4. Set `ZARSA_BASE` to an empty string if the site is not in a sub-directory

### GitHub Pages preview

The built site is published from the `gh-pages` branch (root), not from Actions:

```bash
SITE_BASE=/Site-Dozabane-keshavarzi SITE_ORIGIN=https://mhrzz17.github.io npm run build
# commit dist/ to an orphan gh-pages branch and push
```

Pages URL: <https://mhrzz17.github.io/Site-Dozabane-keshavarzi/fa/>

Note: GitHub Pages serves static files only, so the contact form falls back to
the PHP endpoint, which needs a PHP host. On Pages the `mailto:`/phone links
remain available.

## Credits

Photography licences and authors are listed in `IMAGE_CREDITS.md`. All images
were cropped to the layout ratios and re-encoded as WebP; no other edits.

## Licence

Site code and copy © Zarsa. Photography is used under the licences recorded in
`IMAGE_CREDITS.md`; the Zarsa name, logo and product copy are not licensed for
reuse.
