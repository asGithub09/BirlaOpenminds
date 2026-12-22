import fs from "node:fs";

const file = "components/layout/SiteHeader.tsx";
const original = fs.readFileSync(file, "utf8");

if (original.includes("birla-nav-stack")) {
  console.log("Inline advertisement already integrated.");
  process.exit(0);
}

if (original.includes("<AnnouncementBar")) {
  throw new Error(
    "Previous announcement integration detected. No changes made."
  );
}

const navStart = /<nav\s+className="mega-desktop-nav"\s+aria-label="Main navigation"\s*>/;

const navEnd = /<\/nav>\s*(?=<div className="header-actions">)/;

if (!navStart.test(original) || !navEnd.test(original)) {
  throw new Error("Navigation structure not matched. No changes made.");
}

let updated = original.replace(
  'import Link from "next/link";',
  'import Link from "next/link";\nimport AnnouncementBar from "./AnnouncementBar";'
);

updated = updated.replace(
  navStart,
  match => '<div className="birla-nav-stack">\n' + match
);

updated = updated.replace(
  navEnd,
  '</nav>\n' +
  '<AnnouncementBar />\n' +
  '</div>\n\n'
);

fs.mkdirSync("reports", { recursive: true });

fs.writeFileSync(
  `reports/SiteHeader-${Date.now()}.tsx.bak`,
  original,
  "utf8"
);

fs.writeFileSync(file, updated, "utf8");

console.log("SUCCESS: Inline navbar advertisement integrated.");
