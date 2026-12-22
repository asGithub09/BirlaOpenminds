import fs from "node:fs";
import path from "node:path";

const backup = path.join(
  "reports",
  "kalam-lab-update-" + Date.now()
);

const replacements = [
  [/STEAM Lab by AeroBay/gi, "Kalam Lab"],
  [/STEAM Lab,\s*powered by AeroBay/gi, "Kalam Lab"],
  [/powered by AeroBay/gi, ""],
  [/AeroBay laboratory/gi, "Kalam Lab"],
  [/AeroBay Labs?/gi, "Kalam Lab"],
  [/Aeroby Labs?/gi, "Kalam Lab"],
  [/Aerobic Labs?/gi, "Kalam Lab"],
  [/Aerospace Labs?/gi, "Kalam Lab"],
  [/Stream Labs?/gi, "Kalam Lab"],
  [/STEAM Labs?/gi, "Kalam Lab"],
  [/STEM Labs?/gi, "Kalam Lab"]
];

let updated = 0;

function scan(dir) {
  for (const entry of fs.readdirSync(dir, {
    withFileTypes: true
  })) {
    const file = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      if (entry.name !== "source") scan(file);
      continue;
    }

    if (!/\.(tsx|ts|jsx|js|json|mdx)$/.test(file)) {
      continue;
    }

    const original = fs.readFileSync(file, "utf8");

    // Preserve asset paths, URLs and route identifiers.
    const protectedValues = [];

    let content = original.replace(
      /https?:\/\/[^\s"'<>]+|\/[a-zA-Z0-9_./%-]+/g,
      value => {
        const index = protectedValues.push(value) - 1;
        return `__PROTECTED_PATH_${index}__`;
      }
    );

    for (const [pattern, replacement] of replacements) {
      content = content.replace(pattern, replacement);
    }

    content = content.replace(
      /__PROTECTED_PATH_(\d+)__/g,
      (_, index) => protectedValues[Number(index)]
    );

    if (content !== original) {
      const destination = path.join(
        backup,
        file + ".bak"
      );

      fs.mkdirSync(path.dirname(destination), {
        recursive: true
      });

      fs.copyFileSync(file, destination);
      fs.writeFileSync(file, content, "utf8");

      console.log("UPDATED:", file);
      updated++;
    }
  }
}

for (const dir of ["app", "components", "data"]) {
  if (fs.existsSync(dir)) scan(dir);
}

console.log("Updated files:", updated);
console.log("Backup:", backup);
