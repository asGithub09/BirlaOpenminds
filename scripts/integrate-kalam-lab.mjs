import fs from "node:fs";

const file = "app/page.tsx";
const original = fs.readFileSync(file, "utf8");

if (original.includes("<KalamLab")) {
  console.log("Kalam Lab gallery already integrated.");
  process.exit(0);
}

const pattern =
  /<section\b[^>]*>\s*<Reveal>\s*<h2[^>]*>Innovation\s*&(?:amp;)?\s*Technology<\/h2>[\s\S]*?<\/section>/;

const matches = original.match(pattern);

if (!matches || !/aerobay/i.test(matches[0])) {
  throw new Error(
    "Original AeroBay section not matched. No changes made."
  );
}

const assets = [
  "robotics.webp",
  "aeromodelling.webp",
  "aviation-drones.webp",
  "rocket-model.webp",
  "aerospace-display.webp",
  "hydraulics.webp"
];

for (const asset of assets) {
  if (!fs.existsSync(
    "public/media/birla/new-gallery/kalam-lab/" + asset
  )) {
    throw new Error("Missing image: " + asset);
  }
}

let updated = original.replace(pattern, "<KalamLab />");

updated = 'import KalamLab from "@/components/home/KalamLab";\n'
  + updated;

fs.mkdirSync("reports", { recursive: true });

fs.writeFileSync(
  `reports/home-before-kalam-${Date.now()}.tsx.bak`,
  original
);

fs.writeFileSync(file, updated, "utf8");

console.log("SUCCESS: AeroBay video replaced with Kalam Lab gallery.");
