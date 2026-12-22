import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import sharp from "sharp";

const ROOT = process.cwd();
const BASE = path.join(ROOT, "public/media/birla");
const MANIFEST = path.join(ROOT, "data/source/media-manifest.json");
const REPORT = path.join(ROOT, "reports/migration");

const assets = JSON.parse(
  (await fs.readFile(MANIFEST, "utf8")).replace(/^\uFEFF/, "")
);

await fs.mkdir(BASE, { recursive: true });
await fs.mkdir(REPORT, { recursive: true });

const completed = [];
const failed = [];
const duplicates = [];
const hashes = new Map();

function classify(asset) {
  const name = decodeURIComponent(
    new URL(asset.url).pathname
  ).toLowerCase();

  const context = [
    name,
    asset.alt || "",
    ...(asset.sourcePages || [])
  ].join(" ").toLowerCase();

  if (asset.type === "video" || /\.(mp4|webm|mov)$/.test(name))
    return "videos";

  if (asset.type === "document")
    return "documents";

  if (/logo|favicon|branding|icon/.test(name))
    return "brand";

  if (/slider|banner|hero/.test(name))
    return "hero";

  if (/principal|chairman|director/.test(name))
    return "leadership";

  if (/aerobay|aerospace|robotic|kalam|science.lab|stream.lab/.test(context))
    return "labs";

  if (/cricket|football|archery|badminton|basketball|squash|sports/.test(context))
    return "sports";

  if (/infirmary|medical|library|computer.lab|transport|infrastructure/.test(context))
    return "infrastructure";

  if (/curriculum|academic|primary|classroom|class-[0-9]/.test(context))
    return "academics";

  if (/campus|school.building|gurukul/.test(context))
    return "campus";

  if (/event|blog|news|award/.test(context))
    return "events";

  return "gallery";
}

function safeName(value) {
  return value
    .normalize("NFKD")
    .replace(/[^a-zA-Z0-9._-]/g, "-")
    .replace(/-+/g, "-")
    .toLowerCase()
    .slice(0, 100);
}

function extension(type, original) {
  if (type.includes("svg")) return ".svg";
  if (type.includes("jpeg")) return ".jpg";
  if (type.includes("png")) return ".png";
  if (type.includes("webp")) return ".webp";
  if (type.includes("gif")) return ".gif";
  if (type.includes("avif")) return ".avif";
  if (type.includes("mp4")) return ".mp4";
  if (type.includes("webm")) return ".webm";
  if (type.includes("pdf")) return ".pdf";

  return original || ".bin";
}

async function download(url) {
  let lastError;

  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await fetch(url, {
        redirect: "follow",
        signal: AbortSignal.timeout(120000),
        headers: {
          "User-Agent": "Mozilla/5.0",
          "Referer": "https://www.birlaopenmindslko.com/"
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const type = response.headers.get("content-type") || "";

      if (/text\/html|application\/json/i.test(type)) {
        throw new Error(`Unexpected response: ${type}`);
      }

      const buffer = Buffer.from(await response.arrayBuffer());

      if (!buffer.length) {
        throw new Error("Empty response");
      }

      return { buffer, type };

    } catch (error) {
      lastError = error;

      if (attempt < 3) {
        await new Promise(r => setTimeout(r, 1500 * attempt));
      }
    }
  }

  throw lastError;
}

for (let i = 0; i < assets.length; i++) {
  const asset = assets[i];

  console.log(`\n[${i + 1}/${assets.length}] ${asset.url}`);

  try {
    const url = new URL(asset.url);

    if (!["http:", "https:"].includes(url.protocol)) {
      throw new Error("Unsupported URL");
    }

    const category = classify(asset);
    const directory = path.join(BASE, category);

    await fs.mkdir(directory, { recursive: true });

    const { buffer, type } = await download(asset.url);

    const hash = crypto
      .createHash("sha256")
      .update(buffer)
      .digest("hex");

    if (hashes.has(hash)) {
      duplicates.push({
        ...asset,
        duplicateOf: hashes.get(hash)
      });

      console.log("  DUPLICATE - reused existing file");
      continue;
    }

    const original = decodeURIComponent(
      path.basename(url.pathname)
    );

    let ext = extension(
      type,
      path.extname(original).toLowerCase()
    );

    const stem = safeName(
      path.basename(original, path.extname(original))
    ) || "asset";

    let output = buffer;
    let width = null;
    let height = null;

    const isRaster = /\.(jpg|jpeg|png|webp|avif|gif)$/i.test(ext);

    if (isRaster) {
      const metadata = await sharp(buffer).metadata();

      width = metadata.width;
      height = metadata.height;

      if (
        category !== "brand" &&
        ext !== ".gif" &&
        !(metadata.pages > 1)
      ) {
        const converted = await sharp(buffer)
          .rotate()
          .resize({
            width: category === "hero" ? 2400 : 1600,
            withoutEnlargement: true
          })
          .webp({
            quality: category === "hero" ? 88 : 84
          })
          .toBuffer({ resolveWithObject: true });

        output = converted.data;
        width = converted.info.width;
        height = converted.info.height;
        ext = ".webp";
      }
    }

    const filename = `${stem}-${hash.slice(0, 8)}${ext}`;

    const destination = path.join(directory, filename);

    await fs.writeFile(destination, output);

    const localPath = `/media/birla/${category}/${filename}`;

    hashes.set(hash, localPath);

    completed.push({
      ...asset,
      category,
      localPath,
      width,
      height,
      originalBytes: buffer.length,
      optimizedBytes: output.length,
      hash,
      reviewRequired: ext === ".svg" || category === "hero"
    });

    console.log(`  SAVED: ${localPath}`);
    console.log(`  Size: ${(output.length / 1024).toFixed(1)} KB`);

  } catch (error) {
    failed.push({
      ...asset,
      error: error.message
    });

    console.log(`  FAILED: ${error.message}`);
  }

  await new Promise(r => setTimeout(r, 350));
}

const summary = {
  discovered: assets.length,
  downloaded: completed.length,
  duplicates: duplicates.length,
  failed: failed.length,
  originalMB: Number(
    (completed.reduce((s, a) => s + a.originalBytes, 0)
    / 1048576).toFixed(2)
  ),
  optimizedMB: Number(
    (completed.reduce((s, a) => s + a.optimizedBytes, 0)
    / 1048576).toFixed(2)
  )
};

await fs.writeFile(
  path.join(ROOT, "data/source/local-media.json"),
  JSON.stringify(completed, null, 2)
);

await fs.writeFile(
  path.join(REPORT, "media-failures.json"),
  JSON.stringify(failed, null, 2)
);

await fs.writeFile(
  path.join(REPORT, "media-duplicates.json"),
  JSON.stringify(duplicates, null, 2)
);

await fs.writeFile(
  path.join(REPORT, "media-summary.json"),
  JSON.stringify(summary, null, 2)
);

console.log("\n===== MEDIA MIGRATION COMPLETE =====");
console.table(summary);
