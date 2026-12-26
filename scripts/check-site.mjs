// Checks that every local file and every chat link in the site exists.
import { readFileSync, existsSync, readdirSync } from "node:fs";
import path from "node:path";
const errors = [];
const home = readFileSync("index.html", "utf8");
const pages = ["index.html", "de/index.html", ...readdirSync("cases").map(f => "cases/" + f), ...readdirSync("de/cases").map(f => "de/cases/" + f)];
for (const page of pages) {
  const html = readFileSync(page, "utf8");
  for (const [, target] of html.matchAll(/\b(?:href|src|poster)="([^"]+)"/g)) {
    if (/^(https?:|mailto:)/.test(target)) continue;
    const [file, chat] = target.split("#");
    const clean = file.split("?")[0];
    if (clean && !existsSync(path.join(path.dirname(page), clean))) errors.push(`${page}: missing ${target}`);
    if (chat && chat !== "home" && !home.includes(`id="c-${chat}"`)) errors.push(`${page}: no chat ${chat}`);
  }
}
for (const [, video] of home.matchAll(/data-v="([^"]+)"/g)) if (!existsSync(`media/${video}.mp4`)) errors.push(`missing video ${video}`);
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`PASS: ${pages.length} pages`);
