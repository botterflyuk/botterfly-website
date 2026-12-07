import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const publicDir = path.join(root, "public");
const logoPath = path.join(root, "src/assets/logo.png");

await mkdir(publicDir, { recursive: true });

async function icon(size, paddingRatio = 0.12) {
  const inner = Math.round(size * (1 - paddingRatio * 2));
  const resized = await sharp(logoPath)
    .resize(inner, inner, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();
  return sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 1 },
    },
  })
    .composite([{ input: resized, gravity: "centre" }])
    .png();
}

await (await icon(32, 0.08)).toFile(path.join(publicDir, "favicon.png"));
await (await icon(180, 0.14)).toFile(path.join(publicDir, "apple-touch-icon.png"));
await (await icon(512, 0.08)).toFile(path.join(publicDir, "logo.png"));

console.log("wrote favicon, apple touch icon and logo.png");
console.log("public/og.png is rendered from scripts/og.html (1200×630) so the brand fonts are baked in.");
