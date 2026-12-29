// Browser checks against a running copy of the site: node test/pages.mjs http://127.0.0.1:8080
// The layout-shift check needs Arial, Liberation Sans or Roboto installed (the fallback fonts).
import { chromium } from 'playwright-core';

const base = process.argv[2] ?? 'http://127.0.0.1:8080';
const browser = await chromium.launch({ channel: process.env.CHANNEL ?? 'chrome' });
let failed = false;
const check = (ok, message) => {
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${message}`);
  if (!ok) failed = true;
};

// Web fonts arrive late, as on a slow network: swapping them in must not move the page.
for (const [width, height] of [[360, 800], [390, 844], [768, 1024], [1280, 800], [1350, 940]]) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.route('**/*.woff2', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    await route.continue();
  });
  await page.addInitScript(() => {
    window.cls = 0;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.cls += entry.value;
    }).observe({ type: 'layout-shift', buffered: true });
  });
  await page.goto(`${base}/`);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);
  const cls = await page.evaluate(() => window.cls);
  check(cls < 0.05, `layout shift on / at ${width}px: ${cls.toFixed(4)}`);
  await page.close();
}

// Nothing may stick out sideways on a phone.
for (const path of ['/', '/privacy', '/does-not-exist']) {
  for (const width of [320, 390]) {
    const context = await browser.newContext({ viewport: { width, height: 844 }, isMobile: true, hasTouch: true });
    const page = await context.newPage();
    await page.goto(base + path);
    const scroll = await page.evaluate(() => document.documentElement.scrollWidth);
    check(scroll <= width, `${path} at ${width}px is ${scroll}px wide`);
    await context.close();
  }
}

await browser.close();
process.exit(failed ? 1 : 0);
