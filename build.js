#!/usr/bin/env node
/* Builds standalone.html — one self-contained file with CSS, JS and fonts inlined.
   Use it for hosts that accept a single HTML document, or for quick sharing.
   Run: node build.js */
const fs = require("fs");
const path = require("path");

const root = __dirname;
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

let html = read("index.html");
const css = read("assets/fonts.css") + "\n" + read("styles.css");
const js = read("app.js");
const favicon = read("favicon.svg").trim();

html = html.replace(
  /<link rel="stylesheet" href="assets\/fonts\.css">\s*<link rel="stylesheet" href="styles\.css">/,
  () => "<style>\n" + css + "\n</style>"
);
html = html.replace(
  /<script src="app\.js"><\/script>/,
  () => "<script>\n" + js + "\n</script>"
);
html = html.replace(
  /<link rel="icon" href="favicon\.svg" type="image\/svg\+xml">/,
  () => '<link rel="icon" href="data:image/svg+xml,' + encodeURIComponent(favicon) + '" type="image/svg+xml">'
);

if (/href="styles\.css"|href="assets\/fonts\.css"|src="app\.js"/.test(html)) {
  throw new Error("Bundling failed: an external asset reference is still present.");
}

const out = path.join(root, "standalone.html");
fs.writeFileSync(out, html);
console.log("Wrote standalone.html (" + (Buffer.byteLength(html) / 1024).toFixed(0) + " KB)");
