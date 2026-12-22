import fs from "node:fs";
import path from "node:path";

const files = [
  "components/home/VoicesOfTrust.tsx",
  "components/layout/SiteFooter.tsx",
  "components/layout/SiteHeader.tsx",
];

const backupDir = "reports/logo-repair-backup";

fs.mkdirSync(backupDir, { recursive: true });

const repairs = [];

for (const file of files) {
  let content = fs.readFileSync(file, "utf8");

  fs.copyFileSync(
    file,
    path.join(backupDir, path.basename(file))
  );

  const corruptedPattern =
    /<Image\b(?:(?!\/>)[\s\S])*?\$tag(?:(?!\/>)[\s\S])*?\/>/g;

  let count = 0;

  content = content.replace(corruptedPattern, () => {
    count++;

    if (file.includes("SiteHeader")) {
      return `<Image
        src="/brand/birla-original.png"
        alt="Birla Open Minds International School BKT Campus"
        width={710}
        height={225}
        priority
        unoptimized
      />`;
    }

    if (file.includes("SiteFooter")) {
      return `<Image
        src="/brand/birla-original-white.png"
        alt="Birla Open Minds International School BKT Campus"
        width={711}
        height={226}
        unoptimized
      />`;
    }

    return `<Image
      src="/brand/birla-original.png"
      alt="Birla Open Minds International School BKT Campus"
      width={710}
      height={225}
      className="voice-logo"
      unoptimized
    />`;
  });

  if (/\$tag|param\(\$match\)|\$match\.Value/.test(content)) {
    throw new Error(
      `Corrupted PowerShell code remains in ${file}. No source files have been written.`
    );
  }

  if (count !== 1) {
    throw new Error(
      `Expected one corrupted image in ${file}, found ${count}. No source files have been written.`
    );
  }

  repairs.push({ file, content, count });
}

for (const repair of repairs) {
  fs.writeFileSync(repair.file, repair.content, "utf8");
  console.log(`REPAIRED: ${repair.file}`);
}

console.log("\nAll three corrupted image components repaired.");
