import { chromium } from "playwright";
import fs from "node:fs/promises";

const BASE = "http://localhost:3000";

const browser = await chromium.launch({
  headless: true
});

const page = await browser.newPage({
  viewport: {
    width: 1440,
    height: 900
  }
});

await page.goto(BASE, {
  waitUntil: "domcontentloaded",
  timeout: 60000
});

await page.waitForTimeout(1500);

const routes = new Set(["/"]);

async function collectLinks() {
  const links = await page.evaluate(() =>
    [...document.querySelectorAll("a[href]")]
      .map(a => a.getAttribute("href"))
      .filter(Boolean)
  );

  for (const href of links) {
    try {
      const url = new URL(href, BASE);

      if (url.origin === BASE) {
        routes.add(url.pathname);
      }
    } catch {
      // Ignore invalid URLs.
    }
  }
}

await collectLinks();

const menus = page.locator(
  ".mega-desktop-nav button"
);

for (let i = 0; i < await menus.count(); i++) {
  await menus.nth(i).hover();
  await page.waitForTimeout(350);
  await collectLinks();
}

await page.mouse.move(10, 700);

const report = [];

for (const route of [...routes].sort()) {
  try {
    const response = await page.request.get(
      `${BASE}${route}`,
      { timeout: 60000 }
    );

    const status = response.status();

    report.push({
      route,
      status,
      passed: status >= 200 && status < 400
    });

    console.log(
      `${status >= 200 && status < 400 ? "PASS" : "FAIL"} ${status} ${route}`
    );

  } catch (error) {
    report.push({
      route,
      status: 0,
      passed: false,
      error: String(error)
    });

    console.log(`ERROR ${route}`);
  }
}

await fs.mkdir("reference/audit", {
  recursive: true
});

await fs.writeFile(
  "reference/audit/routes.json",
  JSON.stringify(report, null, 2)
);

console.table(report);

console.log("Total:", report.length);
console.log("Passed:", report.filter(r => r.passed).length);
console.log("Failed:", report.filter(r => !r.passed).length);

await browser.close();
