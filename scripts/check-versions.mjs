// Every version of the home must say the same (except its own record and malbec's age note). Compares the visible text
// and the labels of each built version against the current one.
// Run after `npm run build`: node scripts/check-versions.mjs
import { existsSync, readFileSync } from "node:fs";
import { versions } from "../src/versions/registry.ts";

const VOID = /^(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/;
const decode = (s) => s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

function words(file) {
  // The "this portfolio" entry tells how each version was made, so it may differ.
  const html = readFileSync(file, "utf8").replace(/<article\b[^>]*id="este-portfolio"[\s\S]*?<\/article>/, " ").replace(/<text\b[^>]*class="mb-age"[\s\S]*?<\/text>/, " ").replace(/<(script|style)\b[\s\S]*?<\/\1>|<!--[\s\S]*?-->/g, " ");
  const found = new Set();
  const add = (text) => decode(text).split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).forEach((w) => found.add(w));
  const open = [];
  for (const [token, close, tag, attributes, text] of html.slice(html.indexOf("<body")).matchAll(/<(\/?)([a-zA-Z][\w-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>|([^<]+)/g)) {
    const hidden = open.some((o) => o.hidden);
    if (text) { if (!hidden) add(text); continue; }
    if (close) { const at = open.map((o) => o.tag).lastIndexOf(tag); if (at >= 0) open.length = at; continue; }
    const own = /\saria-hidden="true"/.test(attributes);
    if (!hidden && !own) for (const [, , value] of attributes.matchAll(/\s(alt|aria-label|title)="([^"]*)"/g)) add(value);
    if (!VOID.test(tag) && !token.endsWith("/>")) open.push({ tag, hidden: own });
  }
  return found;
}

let failed = false;
for (const lang of ["es", "en"]) {
  const file = (i) => ["dist", ".vercel/output/static"].map((root) => `${root}/${lang}/${i ? `v/${versions[i].id}/` : ""}index.html`).find(existsSync);
  const current = words(file(0));
  for (let i = 1; i < versions.length; i++) {
    const other = words(file(i));
    const missing = [...other].filter((w) => !current.has(w));
    const added = [...current].filter((w) => !other.has(w));
    failed ||= missing.length > 0 || added.length > 0;
    console.log(`${lang}: ${versions[0].id} vs ${versions[i].id}: ${missing.length || added.length ? `missing [${missing.join(" ")}] added [${added.join(" ")}]` : "same words"}`);
  }
}
process.exit(failed ? 1 : 0);
