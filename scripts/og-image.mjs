// Generates public/og.png, the 1200x630 card shown when the site is shared.
// Run: node scripts/og-image.mjs
import { writeFileSync } from "node:fs";
import { Resvg } from "@resvg/resvg-js";

const font = "Segoe UI, Inter, Helvetica, Arial, sans-serif";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#0B0E14"/>
  <rect x="96" y="150" width="72" height="8" rx="4" fill="#4A78BD"/>
  <g font-family="${font}">
    <text x="92" y="282" font-size="84" font-weight="700" fill="#F2F4F8">Juan Cruz Robledo</text>
    <text x="96" y="358" font-size="40" font-weight="600" fill="#9BB8E2">Desarrollador backend · IA aplicada</text>
    <text x="96" y="416" font-size="28" fill="#A7AFBD">Java · Spring Boot · Docencia en UTN</text>
    <text x="96" y="548" font-size="26" fill="#A7AFBD">juancruzrobledo.com.ar</text>
  </g>
</svg>`;

const png = new Resvg(svg, { font: { loadSystemFonts: true, defaultFontFamily: "Segoe UI" } })
  .render()
  .asPng();

writeFileSync(new URL("../public/og.png", import.meta.url), png);
console.log(`public/og.png written (${png.length} bytes)`);
