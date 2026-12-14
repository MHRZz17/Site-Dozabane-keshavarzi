import { chromium } from 'playwright';
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
const pages = [
  ['home-fa','http://127.0.0.1:4321/fa/'],
  ['home-en','http://127.0.0.1:4321/en/'],
  ['products-fa','http://127.0.0.1:4321/fa/products/'],
  ['category-fa','http://127.0.0.1:4321/fa/products/pruning-cutting/'],
  ['about-fa','http://127.0.0.1:4321/fa/about/'],
  ['contact-fa','http://127.0.0.1:4321/fa/contact/'],
  ['contact-en','http://127.0.0.1:4321/en/contact/'],
];
for (const [name, url] of pages) {
  await page.goto(url, { waitUntil: 'networkidle' });
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 700) { await page.evaluate((yy) => window.scrollTo(0, yy), y); await page.waitForTimeout(120); }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(900);
  await page.screenshot({ path: `C:/Users/Laptop/OpenBot/Shared/transfers/${name}.png`, fullPage: true });
  console.log(name, h);
}
const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
await mobile.goto('http://127.0.0.1:4321/fa/', { waitUntil: 'networkidle' });
const mh = await mobile.evaluate(() => document.body.scrollHeight);
for (let y = 0; y < mh; y += 600) { await mobile.evaluate((yy) => window.scrollTo(0, yy), y); await mobile.waitForTimeout(100); }
await mobile.evaluate(() => window.scrollTo(0, 0));
await mobile.waitForTimeout(800);
await mobile.screenshot({ path: 'C:/Users/Laptop/OpenBot/Shared/transfers/mobile-fa.png', fullPage: true });
await browser.close();
