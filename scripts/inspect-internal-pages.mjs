import { chromium } from "playwright";
import fs from "node:fs/promises";

const BASE = "https://www.euroschoolindia.com/";
const output = "reference/internal-pages";

await fs.mkdir(output, { recursive: true });

const browser = await chromium.launch({
  headless: true
});

const page = await browser.newPage({
  viewport: { width: 1440, height: 900 }
});

await page.goto(BASE, {
  waitUntil: "domcontentloaded",
  timeout: 90000
});

await page.waitForTimeout(2500);

const links = new Map();

async function collect() {
  const items = await page.evaluate(() =>
    [...document.querySelectorAll("header a[href], nav a[href]")]
      .filter(a => a.getBoundingClientRect().width > 0)
      .map(a => ({
        title: a.innerText.trim(),
        href: a.href
      }))
  );

  for (const item of items) {
    try {
      const url = new URL(item.href);

      if (
        url.hostname.replace(/^www\./, "") === "euroschoolindia.com" &&
        url.pathname !== "/" &&
        item.title
      ) {
        url.hash = "";
        links.set(url.href, item.title);
      }
    } catch {
      // Ignore invalid URLs.
    }
  }
}

await collect();

for (const label of [
  "Why EuroSchool",
  "Our Schools",
  "Contact"
]) {
  const targets = page.getByText(label, {
    exact: true
  });

  for (let i = 0; i < await targets.count(); i++) {
    const target = targets.nth(i);

    if (await target.isVisible()) {
      await target.hover();
      await page.waitForTimeout(700);
      await collect();
      break;
    }
  }
}

const report = [];
let index = 0;

for (const [url, title] of links) {
  index++;

  const id = String(index).padStart(2, "0");
  const slug = new URL(url).pathname
    .replace(/^\/|\/$/g, "")
    .replace(/[^a-zA-Z0-9-]/g, "-");

  try {
    await page.goto(url, {
      waitUntil: "domcontentloaded",
      timeout: 60000
    });

    await page.waitForTimeout(1000);

    await page.screenshot({
      path: `${output}/${id}-${slug}-hero.png`
    });

    // Trigger lazy loading and scroll reveals.
    for (let step = 0; step < 40; step++) {
      const finished = await page.evaluate(() => {
        window.scrollBy(0, window.innerHeight * 0.8);

        return window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 10;
      });

      await page.waitForTimeout(250);

      if (finished) break;
    }

    await page.waitForTimeout(800);

    const layout = await page.evaluate(() => ({
      title: document.title,
      headings: [...document.querySelectorAll("h1,h2,h3")]
        .map(el => ({
          text: el.innerText.trim(),
          tag: el.tagName,
          fontSize: getComputedStyle(el).fontSize,
          fontFamily: getComputedStyle(el).fontFamily,
          y: Math.round(
            el.getBoundingClientRect().top + window.scrollY
          )
        })),
      height: document.documentElement.scrollHeight
    }));

    await page.screenshot({
      path: `${output}/${id}-${slug}-full.jpg`,
      fullPage: true,
      type: "jpeg",
      quality: 65
    });

    report.push({
      url,
      title,
      slug,
      ...layout
    });

    console.log(`CAPTURED: ${title}`);

  } catch (error) {
    report.push({
      url,
      title,
      error: String(error)
    });

    console.log(`FAILED: ${title}`);
  }
}

await fs.writeFile(
  `${output}/page-report.json`,
  JSON.stringify(report, null, 2)
);

await browser.close();

console.log("INTERNAL PAGE AUDIT COMPLETE");
