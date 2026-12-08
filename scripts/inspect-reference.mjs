import { chromium } from "playwright";
import fs from "node:fs/promises";

const URL = "https://www.euroschoolindia.com/";

const browser = await chromium.launch({
  headless: true
});

const devices = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "laptop", width: 1280, height: 800 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "mobile", width: 390, height: 844 }
];

for (const device of devices) {
  console.log(`Inspecting ${device.name}...`);

  const directory = `reference/${device.name}`;

  await fs.mkdir(directory, { recursive: true });

  const context = await browser.newContext({
    viewport: {
      width: device.width,
      height: device.height
    },
    deviceScaleFactor: 1,
    isMobile: device.name === "mobile",
    hasTouch: device.name === "mobile",
    recordVideo: {
      dir: `${directory}/recordings`,
      size: {
        width: device.width,
        height: device.height
      }
    }
  });

  const page = await context.newPage();

  await page.goto(URL, {
    waitUntil: "domcontentloaded",
    timeout: 90000
  });

  await page.waitForTimeout(4000);

  await page.evaluate(() => document.fonts.ready);

  await page.screenshot({
    path: `${directory}/initial.png`
  });

  const report = await page.evaluate(() => {
    const getStyle = (element) => {
      const css = getComputedStyle(element);
      const rect = element.getBoundingClientRect();

      return {
        tag: element.tagName,
        id: element.id,
        className: element.getAttribute("class"),
        text: element.innerText?.trim().slice(0, 120),
        width: rect.width,
        height: rect.height,
        top: rect.top + window.scrollY,
        left: rect.left,
        fontFamily: css.fontFamily,
        fontSize: css.fontSize,
        fontWeight: css.fontWeight,
        lineHeight: css.lineHeight,
        letterSpacing: css.letterSpacing,
        color: css.color,
        background: css.backgroundColor,
        padding: css.padding,
        margin: css.margin,
        display: css.display,
        position: css.position,
        overflow: css.overflow,
        borderRadius: css.borderRadius,
        transform: css.transform,
        transition: css.transition,
        animation: css.animation,
        opacity: css.opacity,
        zIndex: css.zIndex
      };
    };

    return {
      title: document.title,
      viewport: {
        width: innerWidth,
        height: innerHeight
      },
      pageHeight: document.documentElement.scrollHeight,

      fonts: [...document.fonts].map(font => ({
        family: font.family,
        weight: font.weight,
        style: font.style,
        status: font.status
      })),

      sections: [
        ...document.querySelectorAll(
          "header, nav, main, section, footer"
        )
      ].map(getStyle),

      typography: [
        ...document.querySelectorAll(
          "h1, h2, h3, h4, p, button"
        )
      ].slice(0, 500).map(getStyle),

      videos: [
        ...document.querySelectorAll("video")
      ].map(video => ({
        ...getStyle(video),
        autoplay: video.autoplay,
        muted: video.muted,
        loop: video.loop,
        playsInline: video.playsInline,
        poster: video.poster,
        objectFit: getComputedStyle(video).objectFit
      })),

      images: [
        ...document.querySelectorAll("img")
      ].map(img => ({
        alt: img.alt,
        width: img.getBoundingClientRect().width,
        height: img.getBoundingClientRect().height,
        objectFit: getComputedStyle(img).objectFit,
        loading: img.loading
      })),

      links: [
        ...new Set(
          [...document.querySelectorAll("a[href]")]
            .map(a => a.href)
        )
      ],

      stylesheets: [
        ...document.querySelectorAll(
          'link[rel="stylesheet"]'
        )
      ].map(link => link.href),

      scripts: [
        ...document.querySelectorAll("script[src]")
      ].map(script => script.src)
    };
  });

  await fs.writeFile(
    `${directory}/layout-report.json`,
    JSON.stringify(report, null, 2)
  );

  const motion = [];
  const step = Math.round(device.height * 0.65);

  let index = 0;
  let previousY = -1;

  for (
    let y = 0;
    index < 120;
    y += step
  ) {
    await page.evaluate(position => {
      window.scrollTo({
        top: position,
        behavior: "instant"
      });
    }, y);

    await page.waitForTimeout(700);

    const currentY = await page.evaluate(() => scrollY);

    if (currentY === previousY) break;

    previousY = currentY;

    await page.screenshot({
      path: `${directory}/scroll-${String(index).padStart(3, "0")}.png`
    });

    const state = await page.evaluate(() => {
      return {
        scrollY,
        height: document.documentElement.scrollHeight,
        elements: [
          ...document.querySelectorAll(
            "section, h1, h2, h3, img, video, [class*='animate'], [class*='reveal']"
          )
        ].filter(element => {
          const rect = element.getBoundingClientRect();
          return rect.bottom > 0 && rect.top < innerHeight;
        }).map(element => {
          const css = getComputedStyle(element);
          const rect = element.getBoundingClientRect();

          return {
            tag: element.tagName,
            className: element.getAttribute("class"),
            text: element.innerText?.slice(0, 80),
            top: rect.top,
            height: rect.height,
            opacity: css.opacity,
            transform: css.transform,
            clipPath: css.clipPath,
            visibility: css.visibility,
            position: css.position,
            transition: css.transition
          };
        })
      };
    });

    motion.push(state);
    index++;
  }

  await fs.writeFile(
    `${directory}/scroll-motion.json`,
    JSON.stringify(motion, null, 2)
  );

  await page.screenshot({
    path: `${directory}/full-page.png`,
    fullPage: true
  });

  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(1500);

  // Record natural wheel-based scrolling.
  for (let i = 0; i < 60; i++) {
    await page.mouse.wheel(0, 350);
    await page.waitForTimeout(250);
  }

  await context.close();

  console.log(`Completed ${device.name}`);
}

await browser.close();

console.log("REFERENCE INSPECTION COMPLETE");
