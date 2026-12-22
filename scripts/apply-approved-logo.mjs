import fs from "node:fs";

const files = [
  "components/layout/SiteHeader.tsx",
  "components/layout/SiteFooter.tsx",
  "components/home/VoicesOfTrust.tsx",
];

const pending = [];

for (const file of files) {
  const original = fs.readFileSync(file, "utf8");
  let count = 0;

  const updated = original.replace(
    /<Image\b[^>]*\/>/g,
    (tag) => {
      if (!/\/brand\/birla-original(?:-white)?\.png/.test(tag)) {
        return tag;
      }

      count++;

      return tag
        .replace(
          /\/brand\/birla-original(?:-white)?\.png/g,
          "/brand/birla-approved.webp"
        )
        .replace(/width=\{\d+\}/g, "width={165}")
        .replace(/height=\{\d+\}/g, "height={119}");
    }
  );

  if (count !== 1) {
    throw new Error(`Unexpected logo count in ${file}: ${count}`);
  }

  pending.push({ file, original, updated });
}

for (const item of pending) {
  fs.writeFileSync(item.file + ".logo.bak", item.original);
  fs.writeFileSync(item.file, item.updated, "utf8");
  console.log(`UPDATED: ${item.file}`);
}
