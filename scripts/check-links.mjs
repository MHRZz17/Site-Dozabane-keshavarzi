// QA audit for the built site: SEO basics, image attributes and internal links.
import { readdir, readFile, access } from 'node:fs/promises';
import path from 'node:path';

const dist = path.join(process.cwd(), 'dist');

// The build may be produced for a sub-path (GitHub Pages). Strip the same
// prefix the build used before mapping URLs back onto files in dist/.
const base = (process.env.SITE_BASE ?? '').replace(/\/+$/, '');
const localize = (url) => (base && (url === base || url.startsWith(`${base}/`)) ? url.slice(base.length) || '/' : url);

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const exists = async (file) => {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
};

const decode = (s) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");

const files = (await walk(dist)).filter((file) => {
  // Skip the root meta-refresh redirect; it is not a content page.
  return path.relative(dist, file) !== 'index.html';
});
const problems = [];
const titleLengths = [];
const descLengths = [];

for (const file of files) {
  const rel = path.relative(dist, file).replaceAll('\\', '/');
  const html = await readFile(file, 'utf8');

  const title = html.match(/<title>(.*?)<\/title>/s)?.[1] ?? '';
  const desc = html.match(/<meta name="description" content="(.*?)"/s)?.[1] ?? '';
  const h1s = [...html.matchAll(/<h1[\s>]/g)].length;
  const htmlTag = html.match(/<html[^>]*>/)?.[0] ?? '';
  const lang = htmlTag.match(/lang="([^"]+)"/)?.[1];
  const dir = htmlTag.match(/dir="([^"]+)"/)?.[1];
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  const hreflang = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)];

  titleLengths.push([rel, [...decode(title)].length]);
  descLengths.push([rel, [...decode(desc)].length]);

  if (!lang || !dir) problems.push(`${rel}: html lang/dir missing`);
  if (h1s !== 1) problems.push(`${rel}: ${h1s} h1 tags`);
  if (!canonical) problems.push(`${rel}: canonical missing`);
  if (hreflang.length < 3) problems.push(`${rel}: only ${hreflang.length} hreflang links`);

  for (const match of html.matchAll(/<img\b[^>]*>/g)) {
    const tag = match[0];
    if (!/\salt="/.test(tag)) problems.push(`${rel}: img without alt -> ${tag.slice(0, 90)}`);
    const src = tag.match(/\ssrc="([^"]+)"/)?.[1];
    if (src?.startsWith('/') && !(await exists(path.join(dist, localize(src))))) {
      problems.push(`${rel}: missing img ${src}`);
    }
    const srcset = tag.match(/\ssrcset="([^"]+)"/)?.[1];
    if (srcset) {
      for (const part of srcset.split(',')) {
        const url = part.trim().split(/\s+/)[0];
        if (url.startsWith('/') && !(await exists(path.join(dist, localize(url))))) {
          problems.push(`${rel}: missing srcset img ${url}`);
        }
      }
    }
  }

  for (const match of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
    const href = match[1];
    if (!href.startsWith('/') || href.startsWith('//')) continue;
    if (localize(href).startsWith('/contact.php')) continue;
    const clean = localize(href.split(/[?#]/)[0]);
    const target = clean.endsWith('/') ? `${clean}index.html` : clean;
    if (clean === '/') {
      if (!(await exists(path.join(dist, 'index.html')))) problems.push(`${rel}: broken link ${href}`);
      continue;
    }
    if (!(await exists(path.join(dist, target))) && !(await exists(path.join(dist, clean)))) {
      problems.push(`${rel}: broken link ${href}`);
    }
  }
}

console.log(`pages: ${files.length}`);
const badTitles = titleLengths.filter(([, n]) => n < 50 || n > 60);
const badDesc = descLengths.filter(([, n]) => n < 140 || n > 160);
console.log('titles outside 50-60:', badTitles.length);
for (const [rel, n] of badTitles) console.log(`  ${n}  ${rel}`);
console.log('descriptions outside 120-165:', badDesc.length);
for (const [rel, n] of badDesc) console.log(`  ${n}  ${rel}`);
console.log('problems:', problems.length);
for (const p of problems.slice(0, 40)) console.log('  ' + p);
