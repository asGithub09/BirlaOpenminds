import fs from "node:fs";

const file = "app/page.tsx";
const original = fs.readFileSync(file, "utf8");

const pattern =
  /(["'])([^"'\r\n]*\/VoicesOfTrust)\1/g;

const matches = [...original.matchAll(pattern)];

if (matches.length !== 1) {
  throw new Error(
    `Expected one VoicesOfTrust import, found ${matches.length}. No changes applied.`
  );
}

const updated = original.replace(
  pattern,
  (_, quote, modulePath) =>
    `${quote}${modulePath}Client${quote}`
);

fs.writeFileSync(file + ".bak", original, "utf8");
fs.writeFileSync(file, updated, "utf8");

console.log("Homepage carousel import updated successfully.");
