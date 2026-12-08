import { chromium } from "playwright";
import fs from "node:fs/promises";

const browser = await chromium.launch({
  headless: true
});

const output = "reference/lower-homepage";

await fs.mkdir(output, { recursive: true });

const devices = [
  {
    name: "desktop",
    width: 1440,
    height: 900
  },
  {
    name: "mobile",
    width: 390,
    height: 844
  }
];

for (const device of devices) {
  const page = await browser.newPage({
    viewport: {
      width: device.width,
      height: device.height
    },
    isMobile: device.name === "mobile",
    hasTouch: device.name === "mobile"
  });

  await page.goto(
    "https://www.euroschoolindia.com/",
    {
      waitUntil: "domcontentloaded",
      timeout: 90000
    }
  );

  await page.waitForTimeout(3000);

  const start = await page.evaluate(() => {
    const elements = [
      ...document.querySelectorAll("a, button")
    ];

    const target = elements.find(el =>
      /schedule a campus visit/i.test(
        el.textContent || ""
      ) && el.getBoundingClientRect().height > 0
    );

    return target
      ? Math.max(
          0,
          target.getBoundingClientRect().top +
          window.scrollY - 120
        )
      : 0;
  });

  let position = start;
  let index = 1;

  while (index <= 80) {
    await page.evaluate(y => {
      window.scrollTo({
        top: y,
        behavior: "instant"
      });
    }, position);

    await page.waitForTimeout(1300);

    await page.screenshot({
      path:
        `${output}/${device.name}-` +
        `${String(index).padStart(2, "0")}.png`
    });

    const dimensions = await page.evaluate(() => ({
      height: document.documentElement.scrollHeight,
      viewport: window.innerHeight,
      current: window.scrollY
    }));

    if (
      dimensions.current + dimensions.viewport >=
      dimensions.height - 5
    ) {
      break;
    }

    position += Math.floor(device.height * 0.72);
    index++;
  }

  const report = await page.evaluate(startY => {
    const elements = [
      ...document.querySelectorAll(
        "h1,h2,h3,h4,section,footer,img,video,button"
      )
    ];

    return elements.map(el => {
      const rect = el.getBoundingClientRect();
      const css = getComputedStyle(el);

      return {
        tag: el.tagName,
        text: (el.innerText || "").trim().slice(0, 500),
        className: el.getAttribute("class"),
        id: el.id,
        src: el.getAttribute("src"),
        y: Math.round(rect.top + window.scrollY),
        width: Math.round(rect.width),
        height: Math.round(rect.height),
        background: css.backgroundColor,
        fontSize: css.fontSize,
        fontFamily: css.fontFamily,
        fontWeight: css.fontWeight,
        borderRadius: css.borderRadius,
        transition: css.transition,
        animation: css.animation,
        transform: css.transform
      };
    }).filter(el =>
      el.y >= startY &&
      el.width > 0 &&
      el.height > 0
    );
  }, start);

  await fs.writeFile(
    `${output}/${device.name}-report.json`,
    JSON.stringify(report, null, 2)
  );

  await page.screenshot({
    path: `${output}/${device.name}-full.png`,
    fullPage: true
  });

  await page.close();

  console.log(`Completed: ${device.name}`);
}

await browser.close();

console.log("LOWER HOMEPAGE AUDIT COMPLETE");
