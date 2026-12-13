// One-ink versions of the cutout photo, for the light and dark palettes.
// Run: node scripts/identidad-foto.mjs <cutout.png>
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const source = process.argv[2];
if (!source) throw new Error("Pass the path of the cutout photo (PNG with transparency).");
const out = (name) => fileURLToPath(new URL(`../public/identidad/${name}`, import.meta.url));
const inks = { dia: ["#3c0d20", "#fff6e2"], noche: ["#1d0a12", "#f6d9a0"] };
const { data, info } = await sharp(source).ensureAlpha().raw().toBuffer({ resolveWithObject: true });

for (const [name, [dark, light]] of Object.entries(inks)) {
  const [from, to] = [dark, light].map((hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)));
  const pixels = Buffer.from(data);
  for (let i = 0; i < pixels.length; i += 4) {
    const grey = (0.2126 * pixels[i] + 0.7152 * pixels[i + 1] + 0.0722 * pixels[i + 2]) / 255;
    const tone = Math.max(0, Math.min(1, grey * 1.55 - 0.02));
    for (let c = 0; c < 3; c++) pixels[i + c] = Math.round(from[c] + (to[c] - from[c]) * tone);
  }
  const file = await sharp(pixels, { raw: info }).webp({ quality: 84 }).toFile(out(`foto-${name}.webp`));
  console.log(`foto-${name}.webp ${file.width}x${file.height} ${file.size} bytes`);
}
