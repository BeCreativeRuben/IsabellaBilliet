import sharp from "sharp";
import { mkdir, rename, readdir, stat } from "node:fs/promises";
import path from "node:path";

const INPUT_DIR = path.join(process.cwd(), "public/images");
const ORIGINALS_DIR = path.join(INPUT_DIR, "originals");
const MAX_LONG_EDGE = 2400;
const WEBP_QUALITY = 90;

const mapping = [
  { src: "WhatsApp Image 2026-07-14 at 18.36.47.jpeg", dest: "whispers-green-watercolor" },
  { src: "WhatsApp Image 2026-07-14 at 18.36.47 (1).jpeg", dest: "whispers-green-gouache-1" },
  { src: "WhatsApp Image 2026-07-14 at 18.36.48.jpeg", dest: "whispers-green-gouache-2" },
  { src: "WhatsApp Image 2026-07-14 at 18.36.48 (1).jpeg", dest: "traces" },
  { src: "WhatsApp Image 2026-07-14 at 18.36.48 (2).jpeg", dest: "galaxy" },
  { src: "WhatsApp Image 2026-07-14 at 18.36.48 (5).jpeg", dest: "water-in-movement-1" },
  { src: "WhatsApp Image 2026-07-14 at 18.36.48 (6).jpeg", dest: "water-in-movement-2" },
  { src: "WhatsApp Image 2026-07-14 at 18.36.48 (7).jpeg", dest: "weavings" },
  { src: "WhatsApp Image 2026-07-14 at 18.36.48 (8).jpeg", dest: "water-energy" },
  { src: "WhatsApp Image 2026-07-14 at 18.36.48 (11).jpeg", dest: "golden-morning-light" },
  { src: "WhatsApp Image 2026-07-14 at 18.36.48 (3).jpeg", dest: "exhibition-1" },
  { src: "WhatsApp Image 2026-07-14 at 18.36.48 (4).jpeg", dest: "exhibition-2" },
  { src: "WhatsApp Image 2026-07-14 at 18.36.48 (9).jpeg", dest: "exhibition-3" },
  { src: "WhatsApp Image 2026-07-14 at 18.36.48 (10).jpeg", dest: "exhibition-4" },
];

/**
 * Convert a source photo to a delivery WebP:
 * - EXIF orientation is applied (sharp.rotate())
 * - long edge is capped at 2400px, never upscaled
 * - WebP quality 90
 */
async function optimizeImage(inputPath, outputPath) {
  const image = sharp(inputPath);
  const metadata = await image.metadata();
  const width = metadata.width ?? 0;
  const height = metadata.height ?? 0;
  const landscape = width >= height;

  await image
    .rotate()
    .resize({
      width: landscape ? MAX_LONG_EDGE : undefined,
      height: landscape ? undefined : MAX_LONG_EDGE,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: WEBP_QUALITY, effort: 6 })
    .toFile(outputPath);

  const outputStats = await sharp(outputPath).metadata();
  const inKb = Math.round((await stat(inputPath)).size / 1024);
  const outKb = Math.round((await stat(outputPath)).size / 1024);
  const destName = path.basename(outputPath);

  console.log(
    `✓ ${destName} — ${outputStats.width}×${outputStats.height} — ${inKb}KB → ${outKb}KB`,
  );
}

async function main() {
  await mkdir(ORIGINALS_DIR, { recursive: true });

  for (const { src, dest } of mapping) {
    const inputPath = path.join(INPUT_DIR, src);
    try {
      await stat(inputPath);
    } catch {
      continue;
    }
    await optimizeImage(inputPath, path.join(INPUT_DIR, `${dest}.webp`));
    const archived = path.join(ORIGINALS_DIR, src);
    await rename(inputPath, archived);
    console.log(`Kept original: originals/${src}`);
  }

  const files = await readdir(INPUT_DIR);
  for (const file of files) {
    if (file.startsWith("WhatsApp")) {
      const from = path.join(INPUT_DIR, file);
      await rename(from, path.join(ORIGINALS_DIR, file));
      console.log(`Kept original: originals/${file}`);
    }
  }

  console.log("\nDone — delivery WebP files are in public/images/; originals stay in public/images/originals/.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
