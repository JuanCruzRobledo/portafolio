// Builds self-contained copies of the local previews, for viewers that open an
// HTML file on its own and cannot load the CSS, scripts or images next to it.
// Run: node design-system/empaquetar.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const pages = [
  ["mockups/rediseno-retrato/index.html", "mockups/rediseno-retrato/portada-autonoma.html"],
  ["components.html", "components-autonomo.html"],
];
const types = { svg: "image/svg+xml", png: "image/png", woff2: "font/woff2" };
const dataUri = (file) => `data:${types[file.split(".").pop()]};base64,${readFileSync(file).toString("base64")}`;
// url() inside a stylesheet is relative to that stylesheet, not to the page.
const inlineUrls = (css, from) => css.replace(/url\("([^"]+\.woff2)"\)/g, (_, url) => `url("${dataUri(resolve(from, url))}")`);

for (const [source, target] of pages) {
  const base = dirname(resolve(root, source));
  const read = (path) => readFileSync(resolve(base, path), "utf8");
  const scripts = [];
  let html = readFileSync(resolve(root, source), "utf8")
    .replace(/<link rel="stylesheet" href="([^"]+)">/g, (_, href) => `<style>\n${inlineUrls(read(href), dirname(resolve(base, href)))}\n</style>`)
    // Inline scripts ignore "defer", so they move to the end of the body in order.
    .replace(/<script src="([^"]+)" defer><\/script>\n?/g, (_, src) => {
      scripts.push(`<script>\n${read(src).replace(/<\/script/gi, "<\\/script")}\n</script>`);
      return "";
    })
    .replace(/src="([^"]+\.(?:svg|png))"/g, (_, src) => `src="${dataUri(resolve(base, src))}"`);
  html = html.replace("</body>", () => `${scripts.join("\n")}\n</body>`);

  const leftover = html.match(/<(?:link rel="stylesheet"|script src=|img [^>]*src="(?!data:))/g);
  if (leftover) throw new Error(`${source}: quedan recursos externos: ${leftover.join(", ")}`);
  writeFileSync(resolve(root, target), html);
  console.log(`${target} (${Math.round(html.length / 1024)} KB)`);
}
