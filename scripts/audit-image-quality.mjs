import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

async function scan(dir) {
  for (const entry of fs.readdirSync(dir, {
    withFileTypes: true
  })) {
    const file = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      if (entry.name !== "brand") await scan(file);
      continue;
    }

    if (!/\.(jpg|jpeg|png|webp)$/i.test(file)) {
      continue;
    }

    try {
      const m = await sharp(file).metadata();

      if (m.width < 800 || m.height < 500) {
        console.log(
          `${m.width}x${m.height} | ${file}`
        );
      }
    } catch {
      console.log(`UNREADABLE | ${file}`);
    }
  }
}

await scan("public/media/birla");
