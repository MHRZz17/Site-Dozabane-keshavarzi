import { chromium } from 'playwright';
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
for (const [name, url] of [['products-fa','http://127.0.0.1:4321/fa/products/'],['category-en','http://127.0.0.1:4321/en/products/irrigation-spraying/']]) {
  await page.goto(url, { waitUntil: 'networkidle' });
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 700) { await page.evaluate((yy) => window.scrollTo(0, yy), y); await page.waitForTimeout(100); }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(700);
  await page.screenshot({ path: `C:/Users/Laptop/OpenBot/Shared/transfers/${name}.png`, fullPage: true });
}
await browser.close();
