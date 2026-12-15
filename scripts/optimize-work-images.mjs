import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const landing = fileURLToPath(new URL("..", import.meta.url));
const projectsDir = join(landing, "app/projects");
const publicDir = join(landing, "public");
const previews = join(publicDir, "tech-solutions/webstell");
// Bump this version in work-image-assets.ts, work.css and next.config.ts when changing cached images.
const output = join(previews, "work/optimized/v1");
const projectData = JSON.parse(await readFile(join(projectsDir, "work-projects.json"), "utf8"));
const assets = [
  ...projectData.map(({ asset }) => ({ path: asset, widths: [480, 720] })),
  ...["pear", "araku-coffee", "eclipse-space-orbit"].map(name => ({
    path: `work/${name}.webp`,
    widths: [480, 800, 1200],
  })),
];

async function encodeVariants(input, stem, requestedWidths, quality, crop) {
  const width = crop?.width ?? (await sharp(input).metadata()).width;
  const widths = [...new Set(requestedWidths.map(size => Math.min(size, width)))];
  for (const size of widths) {
    const image = sharp(input);
    if (crop) image.extract(crop);
    await image.resize({ width: size }).avif({ quality, effort: 5, chromaSubsampling: "4:4:4" })
      .toFile(join(output, `${stem}-${size}.avif`));
  }
  return widths;
}

await mkdir(output, { recursive: true });
const gallery = {};
for (const asset of assets) {
  const stem = asset.path.split("/").at(-1).replace(/\.webp$/, "");
  gallery[asset.path] = await encodeVariants(join(previews, asset.path), stem, asset.widths, 53);
}

const hero = join(previews, "work/field-at-dusk.webp");
const metadata = await sharp(hero).metadata();
const cropWidth = Math.round(metadata.height * 0.65);
const mobileCrop = {
  left: Math.round((metadata.width - cropWidth) * 0.79),
  top: 0,
  width: cropWidth,
  height: metadata.height,
};
const desktop = await encodeVariants(hero, "field-at-dusk", [1080, 1440, 1774], 49);
const mobile = await encodeVariants(hero, "field-at-dusk-mobile", [400, 600], 51, mobileCrop);
await sharp(hero).extract(mobileCrop).webp({ quality: 74 })
  .toFile(join(output, "field-at-dusk-mobile.webp"));

await sharp(join(publicDir, "research/faq/cloud.png")).resize({ width: 660 }).webp({ quality: 72, alphaQuality: 76 })
  .toFile(join(output, "cloud.webp"));
await sharp(join(publicDir, "brand/playground-mark.webp")).resize({ width: 144 }).webp({ quality: 78 })
  .toFile(join(output, "playground-mark.webp"));
await writeFile(join(projectsDir, "work-image-widths.json"), JSON.stringify({ desktop, mobile, gallery }, null, 2) + "\n");
