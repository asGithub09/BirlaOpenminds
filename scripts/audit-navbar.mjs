import { chromium } from "playwright";

const browser = await chromium.launch({
  headless: true
});

try {
  const page = await browser.newPage({
    viewport: {
      width: 1920,
      height: 1080
    },
    deviceScaleFactor: 1
  });

  await page.goto("http://localhost:3000", {
    waitUntil: "domcontentloaded"
  });

  await page.locator(".birla-inline-ad").waitFor({
    state: "visible",
    timeout: 15000
  });

  await page.evaluate(() => document.fonts.ready);

  const result = await page.evaluate(() => {
    const selectors = [
      ".mega-site-header",
      ".header-inner",
      ".brand-logo",
      ".birla-nav-stack",
      ".mega-desktop-nav",
      ".mega-desktop-nav .mega-nav-link",
      ".birla-inline-ad",
      ".header-actions"
    ];

    return selectors.flatMap(selector =>
      [...document.querySelectorAll(selector)].map(el => {
        const r = el.getBoundingClientRect();
        const s = getComputedStyle(el);

        return {
          selector,
          label: el.matches(".mega-nav-link")
            ? el.textContent.trim()
            : "",
          left: Math.round(r.left),
          right: Math.round(r.right),
          top: Math.round(r.top),
          bottom: Math.round(r.bottom),
          width: Math.round(r.width),
          height: Math.round(r.height),
          display: s.display,
          position: s.position
        };
      })
    );
  });

  console.table(result);

  await page.screenshot({
    path: "reports/navbar-desktop.png",
    clip: {
      x: 0,
      y: 0,
      width: 1920,
      height: 200
    }
  });

  console.log("Screenshot: reports/navbar-desktop.png");
} finally {
  await browser.close();
}
