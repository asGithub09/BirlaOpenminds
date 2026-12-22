import fs from "node:fs";
import path from "node:path";

const files = [
  {
    file: "components/layout/SiteHeader.tsx",
    image: `<Image
      src="/brand/birla-original.png"
      alt="Birla Open Minds International School BKT Campus"
      width={710}
      height={225}
      priority
      unoptimized
    />`,
  },
  {
    file: "components/layout/SiteFooter.tsx",
    image: `<Image
      src="/brand/birla-original-white.png"
      alt="Birla Open Minds International School BKT Campus"
      width={711}
      height={226}
      unoptimized
    />`,
  },
  {
    file: "components/home/VoicesOfTrust.tsx",
    image: `<Image
      src="/brand/birla-original.png"
      alt="Birla Open Minds International School BKT Campus"
      width={710}
      height={225}
      className="voice-logo"
      unoptimized
    />`,
  },
];

const backup = path.join(
  "reports",
  `logo-repair-${Date.now()}`
);

fs.mkdirSync(backup, { recursive: true });

const pending = [];

for (const { file, image } of files) {
  const original = fs.readFileSync(file, "utf8");

  fs.copyFileSync(
    file,
    path.join(backup, path.basename(file))
  );

  const pattern =
    /param\(\$match\)[\s\S]*?\$tag\s*\/>/g;

  const matches = [...original.matchAll(pattern)];

  if (matches.length !== 1) {
    throw new Error(
      `${file}: expected 1 corrupted block, found ${matches.length}. No source changes applied.`
    );
  }

  const content = original.replace(
    pattern,
    () => image
  );

  if (
    /param\(\$match\)|\$tag|\$match\.Value/.test(content)
  ) {
    throw new Error(
      `Corrupted code remains in ${file}. No source changes applied.`
    );
  }

  pending.push({ file, content });
}

for (const item of pending) {
  fs.writeFileSync(
    item.file,
    item.content,
    "utf8"
  );

  console.log(`REPAIRED: ${item.file}`);
}

console.log("\nSUCCESS: All three components repaired.");
console.log(`Backups: ${backup}`);
