import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });

const page = await browser.newPage({
  viewport: { width: 1536, height: 900 },
  deviceScaleFactor: 1
});

await page.goto("http://localhost:3000", {
  waitUntil: "domcontentloaded"
});

await page.waitForTimeout(2000);

const result = await page.evaluate(() => {
  const selectors = [
    "header",
    ".header-inner",
    ".brand-logo",
    ".brand-logo img",
    ".mega-desktop-nav"
  ];

  return selectors.map(selector => {
    const el = document.querySelector(selector);

    if (!el) return { selector, found: false };

    const css = getComputedStyle(el);
    const rect = el.getBoundingClientRect();

    return {
      selector,
      className: el.className,
      width: rect.width,
      height: rect.height,
      top: rect.top,
      bottom: rect.bottom,
      cssWidth: css.width,
      cssHeight: css.height,
      minHeight: css.minHeight,
      maxHeight: css.maxHeight,
      padding: css.padding,
      margin: css.margin,
      position: css.position,
      overflow: css.overflow,
      transform: css.transform,
      aspectRatio: css.aspectRatio,
      objectFit: css.objectFit,
      alignItems: css.alignItems,
      imageSource: el.currentSrc || null,
      naturalWidth: el.naturalWidth || null,
      naturalHeight: el.naturalHeight || null
    };
  });
});

console.log(JSON.stringify(result, null, 2));

await browser.close();
