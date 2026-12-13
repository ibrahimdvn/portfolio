import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "dist");
const publicFiles = [
  "app.js", "auth.js", "detay.html", "favicon.svg", "giris.html", "giris.js",
  "i18n.js", "index.html", "logo.svg", "profile-photo.png", "styles.css",
  "ui.js", "yonetim.html", "yonetim.js"
];

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const file of publicFiles) {
  await cp(path.join(root, file), path.join(output, file));
}
const seedPath = path.join(root, "netlify", "database", "migrations", "20261111120000_create_site_tables.sql");
const migrationSql = await readFile(seedPath, "utf8");
const seedMatch = migrationSql.match(/\$portfolio_seed\$([\s\S]*?)\$portfolio_seed\$\s*::jsonb/);
if (!seedMatch) throw new Error("Yedek içerik verisi başlangıç geçişinden okunamadı.");
const seed = JSON.parse(seedMatch[1]);
if (!Array.isArray(seed.podcasts)) seed.podcasts = [];
await writeFile(path.join(output, "content-seed.json"), JSON.stringify(seed), "utf8");
const fallbackScript = `window.SiteContentFallback = ${JSON.stringify(seed).replace(/</g, "\\u003c")};\n`;
await writeFile(path.join(output, "content-seed.js"), fallbackScript, "utf8");
console.log(`Netlify için ${publicFiles.length + 2} statik dosya dist/ klasörüne hazırlandı.`);
