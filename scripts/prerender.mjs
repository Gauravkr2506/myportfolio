// Puts the rendered page into dist/index.html, so it shows before any JavaScript
// loads and search engines see the full text.
import { readFileSync, rmSync, writeFileSync } from "node:fs";

const { render } = await import("../dist-ssr/entry-server.js");
const file = new URL("../dist/index.html", import.meta.url);
const html = readFileSync(file, "utf8");
const marker = "<!--app-->";

if (!html.includes(marker)) throw new Error(`dist/index.html has no ${marker}`);
writeFileSync(file, html.replace(marker, () => render()));
rmSync(new URL("../dist-ssr", import.meta.url), { recursive: true });
console.log("Prerendered dist/index.html");
