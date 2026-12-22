import fs from "node:fs";

const file = "data/birla-pages.json";
const original = fs.readFileSync(file, "utf8");
const data = JSON.parse(original);

const matches = Object.entries(data).filter(([key, value]) =>
  /fee[\s-]*structure|^fees?$/i.test(key) ||
  /fee[\s-]*structure/i.test(value.title || "")
);

if (matches.length !== 1) {
  console.log("Available pages:", Object.keys(data));
  throw new Error(
    `Expected one fee page, found ${matches.length}. No changes made.`
  );
}

const [slug, page] = matches[0];

page.title = "Fee Structure 2027-28";

page.notice = "Academic Session 2027-28";

page.paragraphs = [
  "Fee structure for Birla Open Minds International School, BKT Campus, Lucknow, for the academic session 2027-28.",
  "The following tables present one-time charges, annual academic composite fees and boarding fees."
];

page.tables = [
  [
    ["One-Time Charges", "Amount"],
    ["Registration Fee (One Time)", "\u20B91,100"],
    ["Admission Fee (One Time)", "\u20B925,000"]
  ],
  [
    ["Class / Grade", "Annual Academic Composite Fee"],
    ["PG & Nursery", "\u20B949,700"],
    ["K1 & K2", "\u20B955,700"],
    ["Grade 1 & 2", "\u20B971,900"],
    ["Grade 3, 4 & 5", "\u20B976,700"],
    ["Grade 6, 7 & 8", "\u20B980,300"]
  ],
  [
    ["Class / Grade", "Full Boarding", "5-Day Boarding", "Day Boarding"],
    ["PG & Nursery", "-", "-", "\u20B91,29,700"],
    ["K1 & K2", "-", "-", "\u20B91,35,700"],
    ["Grade 1 & 2", "\u20B92,89,900", "\u20B92,53,900", "\u20B91,51,900"],
    ["Grade 3, 4 & 5", "\u20B92,94,700", "\u20B92,58,700", "\u20B91,56,700"],
    ["Grade 6, 7 & 8", "\u20B92,98,300", "\u20B92,62,300", "\u20B91,60,300"]
  ]
];

fs.mkdirSync("reports", { recursive: true });

fs.writeFileSync(
  `reports/fee-structure-${Date.now()}.json.bak`,
  original,
  "utf8"
);

fs.writeFileSync(
  file,
  JSON.stringify(data, null, 2),
  "utf8"
);

console.log("SUCCESS: Fee structure updated.");
console.log("Academic session: 2027-28");
console.log("Page URL: /" + slug);
console.log("Tables updated:", page.tables.length);
console.log(JSON.stringify(page.tables, null, 2));
