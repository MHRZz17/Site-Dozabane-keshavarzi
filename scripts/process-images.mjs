// Builds every responsive image, the social cards and the favicon set.
// Sources live in assets-src/ and are not part of the deployed site.
import sharp from 'sharp';
import { mkdir, writeFile, access } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const out = path.join(root, 'public', 'images');
const iconOut = path.join(root, 'public');
const MAX_BYTES = 200 * 1024;
const qualityLadder = [80, 74, 68, 62, 55, 48, 42, 38];

const sources = {
  hero: 'assets-src/pexels/30248663.jpeg',
  'cat-soil': 'assets-src/pexels/8993775.jpeg',
  'cat-pruning': 'assets-src/pexels/32427440.jpeg',
  'cat-irrigation': 'assets-src/pexels/10606633.jpeg',
  'cat-harvest': 'assets-src/pexels/16824439.jpeg',
  'cat-transport': 'assets-src/wheelbarrow.jpg',
  'cat-workshop': 'assets-src/pexels/32357250.jpeg',
  'about-farmer': 'assets-src/pexels/4975349.jpeg',
  orchard: 'assets-src/olive-grove.jpg',
  aerial: 'assets-src/pexels/41369948.jpeg',
  wheat: 'assets-src/pexels/10383335.jpeg',
};

// width sets per role, with the aspect ratio to crop to
const plans = [
  { key: 'hero', ratio: 16 / 9, widths: [640, 960, 1280] },
  { key: 'cat-soil', ratio: 4 / 3, widths: [480, 800, 1200] },
  { key: 'cat-pruning', ratio: 4 / 3, widths: [480, 800, 1200] },
  { key: 'cat-irrigation', ratio: 4 / 3, widths: [480, 800, 1200] },
  { key: 'cat-harvest', ratio: 4 / 3, widths: [480, 800, 1200] },
  { key: 'cat-transport', ratio: 4 / 3, widths: [480, 800, 1200] },
  { key: 'cat-workshop', ratio: 4 / 3, widths: [480, 800, 1200] },
  { key: 'about-farmer', ratio: 4 / 5, widths: [480, 720, 960] },
  { key: 'orchard', ratio: 3 / 2, widths: [640, 1000] },
  { key: 'aerial', ratio: 16 / 9, widths: [640, 1100, 1600] },
  { key: 'wheat', ratio: 3 / 2, widths: [640, 1200, 1800] },
];

async function exists(file) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}

async function encode(buffer, width, quality, ratio) {
  const height = Math.round(width / ratio);
  let best;
  for (const q of qualityLadder) {
    best = await sharp(buffer)
      .resize(width, height, { fit: 'cover', position: 'centre' })
      .webp({ quality: q, effort: 6 })
      .toBuffer();
    if (best.length <= MAX_BYTES) return best;
  }
  return best;
}

const logoMark = (size = 512, background = true) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
  ${background ? '<rect width="64" height="64" rx="15" fill="#1E4B37"/>' : ''}
  <path d="M32 51V25" stroke="#F7F2E6" stroke-width="3.2" stroke-linecap="round"/>
  <path d="M32 37c-8.4.4-14.6-4.4-16-13.2 8.6-.9 15 4.3 16 13.2Z" fill="#F7F2E6"/>
  <path d="M32 30.5c.9-8.8 7.2-13.6 16-12.7-1.4 8.8-7.6 13.5-16 12.7Z" fill="#A9B77E"/>
  <path d="M25.5 51h13" stroke="#F7F2E6" stroke-width="3.2" stroke-linecap="round"/>
</svg>`;

async function writeOg() {
  const textSvg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#122F23" stop-opacity="0.97"/>
        <stop offset="0.55" stop-color="#122F23" stop-opacity="0.82"/>
        <stop offset="1" stop-color="#122F23" stop-opacity="0.35"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#g)"/>
    <g transform="translate(76,66) scale(0.95)">
      <rect width="64" height="64" rx="15" fill="#F7F2E6"/>
      <path d="M32 51V25" stroke="#1E4B37" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M32 37c-8.4.4-14.6-4.4-16-13.2 8.6-.9 15 4.3 16 13.2Z" fill="#1E4B37"/>
      <path d="M32 30.5c.9-8.8 7.2-13.6 16-12.7-1.4 8.8-7.6 13.5-16 12.7Z" fill="#7C8C4E"/>
    </g>
    <text x="160" y="116" font-family="Segoe UI, Arial, sans-serif" font-size="30" font-weight="600" letter-spacing="7" fill="#F7F2E6">AGRI TOOLS</text>
    <text x="76" y="330" font-family="Georgia, Times New Roman, serif" font-size="132" font-weight="700" letter-spacing="4" fill="#F7F2E6">ZARSA</text>
    <text x="80" y="404" font-family="Georgia, Times New Roman, serif" font-size="40" fill="#A9B77E">Tools the land trusts.</text>
    <rect x="80" y="462" width="86" height="3" fill="#B96A45"/>
    <text x="80" y="536" font-family="Segoe UI, Arial, sans-serif" font-size="27" fill="#F7F2E6" opacity="0.85">Professional farming tools آ· Made in Iran</text>
    <text x="1124" y="576" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="25" letter-spacing="1" fill="#F7F2E6" opacity="0.75">zarsa-agri.com</text>
  </svg>`;

  const base = await sharp(sources.hero)
    .resize(1200, 630, { fit: 'cover', position: 'centre' })
    .modulate({ brightness: 0.92, saturation: 0.92 })
    .toBuffer();

  await sharp(base)
    .composite([{ input: Buffer.from(textSvg) }])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(path.join(out, 'og-home.jpg'));
}

async function writeFavicons() {
  const svg = Buffer.from(logoMark(512));
  const sizes = [32, 48, 180, 192, 512];
  const pngs = {};
  for (const size of sizes) {
    pngs[size] = await sharp(svg).resize(size, size).png().toBuffer();
    const name =
      size === 180
        ? 'apple-touch-icon.png'
        : size === 192
          ? 'icon-192.png'
          : size === 512
            ? 'icon-512.png'
            : `favicon-${size}.png`;
    await writeFile(path.join(iconOut, name), pngs[size]);
  }

  // ICO container with PNG entries (32 and 48 px)
  const entries = [32, 48];
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(entries.length, 4);
  let offset = 6 + 16 * entries.length;
  const dir = Buffer.alloc(16 * entries.length);
  entries.forEach((size, i) => {
    const data = pngs[size];
    const entry = dir.subarray(i * 16, i * 16 + 16);
    entry.writeUInt8(size, 0);
    entry.writeUInt8(size, 1);
    entry.writeUInt8(0, 2);
    entry.writeUInt8(0, 3);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += data.length;
  });
  await writeFile(
    path.join(iconOut, 'favicon.ico'),
    Buffer.concat([header, dir, ...entries.map((size) => pngs[size])]),
  );

  await writeFile(path.join(iconOut, 'favicon.svg'), logoMark(64));
}

async function main() {
  await mkdir(out, { recursive: true });

  for (const plan of plans) {
    const src = sources[plan.key];
    if (!(await exists(src))) {
      console.warn(`missing source for ${plan.key}: ${src}`);
      continue;
    }
    for (const width of plan.widths) {
      const encoded = await encode(src, width, 80, plan.ratio);
      const file = path.join(out, `${plan.key}-${width}.webp`);
      await writeFile(file, encoded);
      console.log(`${path.basename(file)} ${Math.round(encoded.length / 1024)} KB`);
    }
  }

  await writeOg();
  await writeFavicons();
  console.log('og-home.jpg + favicons written');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});


