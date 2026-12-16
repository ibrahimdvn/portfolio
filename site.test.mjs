import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import assert from "node:assert/strict";

const root = fileURLToPath(new URL(".", import.meta.url));

test("builds linked English and Turkish pages with localized content", () => {
  execFileSync(process.execPath, ["build.mjs"], { cwd: root });
  const english = readFileSync(new URL("./dist/index.html", import.meta.url), "utf8");
  const turkish = readFileSync(new URL("./dist/tr/index.html", import.meta.url), "utf8");

  assert.match(english, /<html lang="en">/);
  assert.match(turkish, /<html lang="tr">/);
  assert.match(english, /href="tr\/" hreflang="tr"/);
  assert.match(turkish, /href="\.\.\/" hreflang="en"/);
  assert.match(turkish, /href="\.\.\/styles\.css"/);
  assert.match(turkish, /src="\.\.\/logo\.svg"/);
  assert.match(english, /A selection of personal work\./);
  assert.match(turkish, /Kişisel çalışmalarımdan bir seçki\./);
  assert.doesNotMatch(english, /[—–]/);
  assert.doesNotMatch(turkish, /[—–]/);
  assert.equal((english.match(/class="project"/g) || []).length, (turkish.match(/class="project"/g) || []).length);
});
