import fs from "node:fs";
import * as cheerio from "cheerio";

const url = "https://www.birlaopenmindslko.com/index";

const response = await fetch(url, {
  signal: AbortSignal.timeout(30000)
});

if (!response.ok) {
  throw new Error(`Source returned HTTP ${response.status}`);
}

const $ = cheerio.load(await response.text());

const text = $("body").text()
  .replace(/\s+/g, " ")
  .trim();

const start = text.indexOf("At BOMIS we emphasize");

const closing =
  "Looking forward to welcoming you to the Birla Open Minds family!";

const end = text.indexOf(closing, start);

if (start === -1 || end === -1) {
  throw new Error(
    "Complete Principal message not found. No files modified."
  );
}

const message = text.slice(start, end).trim();

if (message.length < 800) {
  throw new Error("Message appears incomplete.");
}

const data = {
  name: "Ms Pooja Madaan",
  designation: "Principal",
  paragraphs: [message, closing],
  source: url
};

fs.writeFileSync(
  "data/principal-message.json",
  JSON.stringify(data, null, 2),
  "utf8"
);

console.log("Complete Principal message saved.");
console.log("Words:", message.split(/\s+/).length);
console.log(data.paragraphs.join("\n\n"));
