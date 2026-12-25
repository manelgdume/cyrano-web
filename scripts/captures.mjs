// Encodes the captures of the app as AVIF, so the server never has to do it while a visitor waits.
// Run `pnpm captures` after changing a PNG, and commit what it writes next to it.
import { readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

/** The captures of the landing are shown at many sizes. Those of the docs, at one. */
const WIDTHS = {
  "app-wide": [1176, 1764, 2352, 3528],
  "app-tablet": [960, 1440, 1920, 2700],
  "app-phone": [720, 1080, 1440],
};

const app = path.join(import.meta.dirname, "../app");

async function encode(source, target, width) {
  // 4:4:4 keeps the colors of small text sharp.
  const { size } = await sharp(source)
    .resize({ width })
    .avif({ quality: 65, effort: 5, chromaSubsampling: "4:4:4" })
    .toFile(target);
  console.log(`${path.relative(app, target)}  ${Math.round(size / 1024)} KB`);
}

const landing = Object.entries(WIDTHS).flatMap(([name, widths]) =>
  widths.map((width) => {
    const base = path.join(app, "_images", name);
    return encode(`${base}.png`, `${base}-${width}.avif`, width);
  }),
);
const folder = path.join(app, "docs/_images");
const docs = (await readdir(folder))
  .filter((file) => file.endsWith(".png"))
  .map((file) => encode(path.join(folder, file), path.join(folder, file.replace(/png$/, "avif"))));

await Promise.all([...landing, ...docs]);
