// Traces the hero illustration's line art into SVG paths for the drawing animation.
// Run after changing public/banner-02.webp: node scripts/trace-hero.mjs
import { writeFile } from "node:fs/promises";
import { promisify } from "node:util";
import sharp from "sharp";
import potrace from "potrace";

const SRC = "public/banner-02.webp";
const OUT = "components/public/hero-lineart.json";
// Calibration knobs: higher THRESHOLD keeps only darker lines; TURD_SIZE drops specks.
const THRESHOLD = 18;
const TURD_SIZE = 20;

const img = sharp(SRC).flatten({ background: "#fff" }).grayscale();
const { width, height } = await img.metadata();
const gray = await img.clone().raw().toBuffer();
const blur = await img.clone().blur(4).raw().toBuffer();

// A line pixel is noticeably darker than its blurred surroundings, so flat dark fills drop out.
const mask = Buffer.alloc(width * height);
for (let i = 0; i < mask.length; i++)
  mask[i] = blur[i] - gray[i] > THRESHOLD ? 0 : 255;
const png = await sharp(mask, { raw: { width, height, channels: 1 } })
  .png()
  .toBuffer();

const svg = await promisify(potrace.trace)(png, { turdSize: TURD_SIZE });
const d = svg.match(/ d="([^"]+)"/)[1];
const paths = d
  .split(/(?=M)/)
  .map((p) => p.trim().replace(/-?\d+\.\d+/g, (n) => String(Math.round(+n))))
  .filter(Boolean);

// Nearest-neighbour order so the pencil hops to the closest next line, starting at the top.
const start = (p) => p.match(/M\s*(-?\d+)[ ,](-?\d+)/).slice(1).map(Number);
const left = paths.map((p) => ({ p, s: start(p) }));
left.sort((a, b) => a.s[1] - b.s[1]);
const ordered = [left.shift()];
while (left.length) {
  const [x, y] = ordered.at(-1).s;
  let best = 0;
  for (let i = 1; i < left.length; i++)
    if (Math.hypot(left[i].s[0] - x, left[i].s[1] - y) < Math.hypot(left[best].s[0] - x, left[best].s[1] - y)) best = i;
  ordered.push(left.splice(best, 1)[0]);
}

await writeFile(OUT, JSON.stringify({ width, height, paths: ordered.map((o) => o.p) }));
console.log(`${ordered.length} paths → ${OUT}`);
