import fs from "node:fs";
import path from "node:path";

const root = "/media/birla/new-gallery/";

const replacements = {
  "/media/birla/academics/lab-2-6c83ab54.webp":
    root + "kalam-lab/robotics.webp",

  "/media/birla/campus/stem-labs-bkt-campus-5a3340ae.webp":
    root + "kalam-lab/aviation-drones.webp",

  "/media/birla/infrastructure/lab-84d05941.webp":
    root + "kalam-lab/aerospace-display.webp",

  "/media/birla/infrastructure/bkt-birla-open-mind-school-computer-lab-efff4a6f.webp":
    root + "computer-lab-placeholder.svg",

  "/media/birla/sports/bkt-birla-open-mind-school-crickrt-academy-2eb852c3.webp":
    root + "sports/student-cricket.webp",

  "/media/birla/sports/sports-bkt-campus-eae0e7e6.webp":
    root + "sports/student-cricket.webp",

  "/media/birla/academics/class-2nd-bkt-open-mind-school-eb81318f.webp":
    "/media/birla/infrastructure/classrom-bf9355bd.webp"
};

for (const target of Object.values(replacements)) {
  if (!fs.existsSync("public" + target)) {
    throw new Error("Missing asset: " + target);
  }
}

const backup = path.join(
  "reports",
  "gallery-integration-" + Date.now()
);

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

    if (!/\.(tsx|ts|jsx|js|json|css)$/.test(file)) {
      continue;
    }

    const original = fs.readFileSync(file, "utf8");
    let content = original;

    for (const [oldImage, newImage] of
      Object.entries(replacements)) {
      content = content.split(oldImage).join(newImage);
    }

    if (content !== original) {
      const destination = path.join(
        backup, file + ".bak"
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

console.log("\nUpdated files:", updated);
console.log("Backup:", backup);
