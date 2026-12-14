// Builds a static design preview into ./out (no contact API, relative paths).
// Usage: npm run build:preview
import { execSync } from "node:child_process";
import { existsSync, renameSync, readdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join } from "node:path";

const api = "src/app/api";
const parked = ".preview-api";
if (existsSync(api)) renameSync(api, parked);
try {
  execSync("next build", { stdio: "inherit", env: { ...process.env, PREVIEW_EXPORT: "1" } });
} finally {
  if (existsSync(parked)) renameSync(parked, api);
}

// Make root-relative asset paths relative so the preview works from any folder.
const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
// The preview host reserves names starting with "_", so _next becomes assets.
renameSync("out/_next", "out/assets");
for (const file of walk("out").filter((f) => /\.(html|css|txt|js)$/.test(f))) {
  const src = readFileSync(file, "utf8");
  // Stylesheets live in assets/static/chunks, three folders below the site root.
  const root = file.endsWith(".css") ? "../../../" : "./";
  const out = src
    .replace(/url\((["']?)\/images\//g, `url($1${root}images/`)
    .replace(/(["'(\s])\/(images|_next|icon|apple-icon)/g, "$1./$2")
    .replace(/\/_next\//g, "/assets/")
    .replace(/(["'(\s])_next\//g, "$1assets/")
    // Language links point to the exported files in the preview.
    .replace(/href="\/en"/g, 'href="./en.html"')
    .replace(/href="\/(impressum|datenschutz)"/g, 'href="./$1.html"')
    .replace(/href="\/#/g, 'href="./index.html#')
    .replace(/href="\/"/g, 'href="./index.html"');
  if (out !== src) writeFileSync(file, out);
}
console.log("Preview ready in ./out");
