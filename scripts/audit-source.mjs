import { chromium } from "playwright";
import fs from "node:fs/promises";
import path from "node:path";

const BASE = "https://www.birlaopenmindslko.com/";
const OUTPUT = "data/source";
const REPORT = "reports/migration";
const MAX_PAGES = 150;

await fs.mkdir(OUTPUT, { recursive: true });
await fs.mkdir(`${REPORT}/screenshots`, { recursive: true });

const browser = await chromium.launch({ headless: true });

const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  ignoreHTTPSErrors: false,
});

const page = await context.newPage();

const queue = [BASE, new URL("/index", BASE).href];
const visited = new Set();
const pages = [];
const failures = [];
const assets = new Map();

function normalize(raw, base = BASE) {
  try {
    const url = new URL(raw, base);

    if (!["http:", "https:"].includes(url.protocol)) {
      return null;
    }

    url.hash = "";
    for (const key of [...url.searchParams.keys()]) {
      if (/^(utm_|fbclid|gclid)/i.test(key)) {
        url.searchParams.delete(key);
      }
    }

    return url.href;
  } catch {
    return null;
  }
}

function internal(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "") ===
      new URL(BASE).hostname.replace(/^www\./, "");
  } catch {
    return false;
  }
}

function slug(url) {
  return new URL(url).pathname
    .replace(/[^a-z0-9]+/gi, "-")
    .replace(/^-|-$/g, "") || "homepage";
}

function addAsset(raw, source, type, alt = "") {
  if (!raw) return;

  const url = normalize(raw, source);
  if (!url) return;

  if (!assets.has(url)) {
    assets.set(url, {
      url,
      type,
      alt,
      sourcePages: [],
    });
  }

  const item = assets.get(url);

  if (!item.sourcePages.includes(source)) {
    item.sourcePages.push(source);
  }

  if (!item.alt && alt) item.alt = alt;
}

try {
  while (queue.length && visited.size < MAX_PAGES) {
    const url = queue.shift();

    if (!url || visited.has(url)) continue;

    visited.add(url);

    console.log(`[${visited.size}] Scanning ${url}`);

    try {
      const response = await page.goto(url, {
        waitUntil: "domcontentloaded",
        timeout: 45000,
      });

      if (!response || response.status() >= 400) {
        throw new Error(`HTTP ${response?.status()}`);
      }

      if (!internal(page.url())) {
        throw new Error("Redirected outside source website");
      }

      await page.waitForTimeout(1000);

      // Trigger lazy-loaded images without submitting forms.
      await page.evaluate(async () => {
        const height = Math.min(
          document.body.scrollHeight,
          25000
        );

        for (let y = 0; y < height; y += 800) {
          window.scrollTo(0, y);
          await new Promise(r => setTimeout(r, 100));
        }

        window.scrollTo(0, 0);
      });

      const result = await page.evaluate(() => {
        const clean = value =>
          (value || "").replace(/\s+/g, " ").trim();

        const root =
          document.querySelector("main") ||
          document.querySelector('[role="main"]') ||
          document.body;

        const images = [...document.querySelectorAll("img")]
          .map(img => ({
            url: img.currentSrc || img.src,
            lazy: img.getAttribute("data-src"),
            alt: img.alt || "",
            width: img.naturalWidth,
            height: img.naturalHeight,
          }));

        const backgrounds = [];

        for (const el of document.querySelectorAll("*")) {
          const bg = getComputedStyle(el).backgroundImage;

          for (const match of bg.matchAll(
            /url\(["']?(.*?)["']?\)/g
          )) {
            backgrounds.push(match[1]);
          }
        }

        return {
          title: document.title,

          description: document.querySelector(
            'meta[name="description"]'
          )?.content || "",

          headings: [...root.querySelectorAll(
            "h1,h2,h3,h4"
          )].map(el => ({
            level: el.tagName,
            text: clean(el.innerText),
          })),

          text: root.innerText,

          paragraphs: [...root.querySelectorAll("p")]
            .map(el => clean(el.innerText))
            .filter(Boolean),

          tables: [...root.querySelectorAll("table")]
            .map(table =>
              [...table.querySelectorAll("tr")].map(row =>
                [...row.querySelectorAll("th,td")]
                  .map(cell => clean(cell.innerText))
              )
            ),

          links: [...document.querySelectorAll("a[href]")]
            .map(a => ({
              url: a.href,
              text: clean(a.innerText),
            })),

          images,

          backgrounds,

          videos: [...document.querySelectorAll(
            "video,video source"
          )].map(el => ({
            url: el.currentSrc || el.src,
            poster: el.poster || "",
          })),

          embeds: [...document.querySelectorAll("iframe[src]")]
            .map(el => el.src),
        };
      });

      for (const img of result.images) {
        addAsset(img.url, url, "image", img.alt);
        addAsset(img.lazy, url, "image", img.alt);
      }

      for (const bg of result.backgrounds) {
        addAsset(bg, url, "background");
      }

      for (const video of result.videos) {
        addAsset(video.url, url, "video");
        addAsset(video.poster, url, "image");
      }

      for (const link of result.links) {
        const target = normalize(link.url, url);
        if (!target) continue;

        const pathname = new URL(target).pathname;

        if (/\.(pdf|docx?|xlsx?|pptx?|zip)$/i.test(pathname)) {
          addAsset(target, url, "document", link.text);
          continue;
        }

        if (/\.(jpg|jpeg|png|webp|gif|svg|avif)$/i.test(pathname)) {
          addAsset(target, url, "image", link.text);
          continue;
        }

        if (/\.(mp4|webm|mov)$/i.test(pathname)) {
          addAsset(target, url, "video", link.text);
          continue;
        }

        if (
          internal(target) &&
          !visited.has(target) &&
          !queue.includes(target) &&
          !/\b(logout|delete|admin|wp-admin|submit|payment)\b/i.test(pathname)
        ) {
          queue.push(target);
        }
      }

      const name = `${visited.size}-${slug(url)}`;

      await page.screenshot({
        path: `${REPORT}/screenshots/${name}.jpg`,
        type: "jpeg",
        quality: 75,
        fullPage: true,
      }).catch(() => {});

      pages.push({
        url,
        finalUrl: page.url(),
        status: response.status(),
        ...result,
      });

      console.log(
        `  OK: ${result.images.length} images, ` +
        `${result.tables.length} tables, ` +
        `${result.links.length} links`
      );

    } catch (error) {
      failures.push({
        url,
        error: error.message,
      });

      console.log(`  FAILED: ${error.message}`);
    }

    await new Promise(r => setTimeout(r, 500));
  }
} finally {
  await browser.close();
}

const media = [...assets.values()];

await fs.writeFile(
  path.join(OUTPUT, "pages.json"),
  JSON.stringify(pages, null, 2)
);

await fs.writeFile(
  path.join(OUTPUT, "media-manifest.json"),
  JSON.stringify(media, null, 2)
);

await fs.writeFile(
  path.join(REPORT, "failed-pages.json"),
  JSON.stringify(failures, null, 2)
);

const summary = {
  source: BASE,
  scanned: visited.size,
  successful: pages.length,
  failed: failures.length,
  remaining: queue.length,
  totalAssets: media.length,
  images: media.filter(x => x.type === "image").length,
  backgrounds: media.filter(x => x.type === "background").length,
  videos: media.filter(x => x.type === "video").length,
  documents: media.filter(x => x.type === "document").length,
};

await fs.writeFile(
  path.join(REPORT, "summary.json"),
  JSON.stringify(summary, null, 2)
);

console.log("\n===== SOURCE AUDIT COMPLETE =====");
console.table(summary);
