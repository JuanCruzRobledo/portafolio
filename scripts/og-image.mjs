// Generates public/og.png, the 1200x630 card shown when the site is shared.
// Run: node scripts/og-image.mjs
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const path = (relative) => fileURLToPath(new URL(relative, import.meta.url));
const font = "Helvetica Neue, Arial, sans-serif";

const text = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <g font-family="${font}" fill="#131313">
    <text x="72" y="250" font-size="132" font-weight="800" letter-spacing="-5">Juan</text>
    <text x="72" y="370" font-size="132" font-weight="800" letter-spacing="-5">Cruz<tspan fill="#b32e04">.</tspan></text>
    <text x="76" y="446" font-size="34" font-weight="700">Desarrollador de software e IA aplicada</text>
    <text x="76" y="560" font-size="26" fill="#484843">juancruzrobledo.com.ar</text>
  </g>
</svg>`;

const portrait = await sharp(path("../public/retrato/retrato-claro.png")).resize({ height: 630 }).png().toBuffer();
const png = await sharp({ create: { width: 1200, height: 630, channels: 4, background: "#e8e8e4" } })
  .composite([{ input: portrait, left: 630, top: 0 }, { input: Buffer.from(text), left: 0, top: 0 }])
  .png()
  .toBuffer();

writeFileSync(path("../public/og.png"), png);
console.log(`public/og.png written (${png.length} bytes)`);
