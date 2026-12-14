# SEO & quality checklist

Verified on the production build with `npm run build && npm run check:links`
(23 content pages; the root meta-refresh redirect and 404 pages are excluded
from the title/description budgets on purpose).

## Crawlability & indexing

- [x] `robots.txt` generated at build time, points at the sitemap, disallows `/contact.php`
- [x] `sitemap-index.xml` + per-locale sitemaps, absolute URLs, 404s excluded
- [x] Canonical URL on every page, self-referencing, absolute and trailing-slash consistent
- [x] `hreflang` `fa-IR` / `en-US` / `x-default` on every page, reciprocal pairs
- [x] `<html lang dir>` correct in both locales (`fa`/`rtl`, `en`/`ltr`)
- [x] Single `<h1>` per page, logical `h2`/`h3` order
- [x] No `noindex` on indexable pages; 404 pages carry an accurate status
- [x] GitHub Pages preview build keeps canonical/hreflang/sitemap on its real prefix

## Metadata

- [x] Unique title per page, 50–60 characters (checked in CI-style script)
- [x] Unique meta description per page, 140–160 characters
- [x] Open Graph: `og:type`, `og:site_name`, `og:locale` + `og:locale:alternate`,
      `og:title`, `og:description`, `og:url`, `og:image` (1200×630), `og:image:alt`
- [x] Twitter card: `summary_large_image` with title, description, image, alt
- [x] Web app manifest: name, short name, `lang`, `dir`, `start_url`, `scope`,
      theme/background colours, 192/512 icons incl. maskable
- [x] Favicon set: `.ico`, `.svg`, 32/48 PNG, apple-touch-icon

## Structured data

- [x] `Organization` on every page (name in both scripts of the brand name, logo, contact point, address, `sameAs`)
- [x] `WebSite` with `inLanguage` and publisher reference
- [x] `BreadcrumbList` on product category, about and contact pages
- [x] `Product` / `ItemList` data for the catalog pages
- [x] JSON-LD is generated from the same data as the visible copy (no drift)

## Content & links

- [x] Internal links are relative to the deployment root and audited after every build
- [x] 0 broken internal links, 0 missing image files, 0 images without `alt`
- [x] Every `<img>` has intrinsic `width`/`height` and a responsive `srcset`
- [x] Meaningful link text (no "click here"), language switcher labelled in both locales
- [x] Contact page exposes phone, email, WhatsApp, address and opening hours as text

## Performance

- [x] Static HTML, one small CSS bundle, one deferred JS file, no third-party requests
- [x] Self-hosted fonts with `font-display: swap` and preload of the primary subset
- [x] All WebP images < 200 KB, 2–3 widths each, hero image preloaded
- [x] `compressHTML` + immutable hashed asset names for long-term caching
- [x] Layout-stable media (CLS 0 in all Lighthouse runs)

## Accessibility

- [x] Contrast ≥ 4.5:1 for body text and ≥ 3:1 for large text (olive text uses `--color-olive-ink`)
- [x] Skip link, semantic landmarks, visible focus styles, `aria-current="page"`
- [x] Mobile menu and language switcher operable by keyboard, `aria-expanded` maintained
- [x] Form fields have labels, errors announced with `role="alert"`, honeypot hidden from AT
- [x] `prefers-reduced-motion` respected

## Deployment hygiene

- [x] `.htaccess`: HTTPS + non-www redirect, compression, cache headers, security headers
- [x] `contact.php`: POST-only, honeypot, timestamp throttle, header-injection guards, no DB
- [x] Originals and build artefacts excluded from the deployed tree
- [x] Git tags per phase and a `v1.0.0` release tag

## Known limitations

- 404 pages intentionally use short titles/descriptions (they are not indexable).
- Lighthouse performance on the local preview is capped by Python's
  `http.server` (no gzip/brotli); production `.htaccess` enables compression.
- The contact form needs PHP; on GitHub Pages only the `mailto:` and phone links work.
