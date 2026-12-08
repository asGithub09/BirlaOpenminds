import { chromium } from "playwright";
import fs from "node:fs/promises";

const browser = await chromium.launch({
  headless: true
});

const page = await browser.newPage({
  viewport: {
    width: 1440,
    height: 900
  }
});

await fs.mkdir("reference/navigation", {
  recursive: true
});

await page.goto(
  "https://www.euroschoolindia.com/",
  {
    waitUntil: "domcontentloaded",
    timeout: 90000
  }
);

await page.waitForTimeout(4000);

const report = [];

for (const label of [
  "Why EuroSchool",
  "Our Schools",
  "Contact"
]) {
  const locator = page.getByText(label, {
    exact: true
  });

  const count = await locator.count();

  let target = null;

  for (let i = 0; i < count; i++) {
    if (await locator.nth(i).isVisible()) {
      target = locator.nth(i);
      break;
    }
  }

  if (!target) {
    console.log("Not found:", label);
    continue;
  }

  await target.hover();
  await page.waitForTimeout(1200);

  const name = label
    .toLowerCase()
    .replaceAll(" ", "-");

  await page.screenshot({
    path: `reference/navigation/${name}.png`
  });

  const data = await page.evaluate(() => {
    return [...document.querySelectorAll("a[href]")]
      .filter(element => {
        const rect = element.getBoundingClientRect();
        const css = getComputedStyle(element);

        return (
          rect.width > 0 &&
          rect.height > 0 &&
          rect.top >= 0 &&
          rect.top < 550 &&
          css.visibility !== "hidden" &&
          css.display !== "none" &&
          Number(css.opacity) > 0
        );
      })
      .map(element => {
        const rect = element.getBoundingClientRect();
        const css = getComputedStyle(element);

        return {
          text: element.innerText.trim(),
          href: element.href,
          x: rect.x,
          y: rect.y,
          width: rect.width,
          height: rect.height,
          fontSize: css.fontSize,
          fontWeight: css.fontWeight,
          color: css.color
        };
      });
  });

  report.push({
    menu: label,
    links: data
  });

  await page.mouse.move(20, 700);
  await page.waitForTimeout(500);

  console.log("Captured:", label);
}

await fs.writeFile(
  "reference/navigation/navigation-report.json",
  JSON.stringify(report, null, 2)
);

await browser.close();

console.log("NAVIGATION AUDIT COMPLETE");
