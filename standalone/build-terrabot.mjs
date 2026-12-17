// Copies TerraBot's notes and search word lists from the app into the
// standalone page, so standalone/terrabot.html stays a single file with no
// build step. Run from the repository root after notes change:
//
//   node --experimental-strip-types standalone/build-terrabot.mjs
//
// Only the data block in terrabot.html is replaced; the page's markup,
// styles and script are edited by hand.

import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const sourcePath = `${root}src/lib/terrabot.ts`;
const pagePath = `${root}standalone/terrabot.html`;

const { knowledge, modulePrompts, starterQuestions } = await import(sourcePath);

// The stop words and synonym groups are private to the module, so read their literals from the source.
const source = readFileSync(sourcePath, "utf8");
const stopMatch = source.match(/const STOP = new Set\(\s*"([^"]+)"/);
const synonymMatch = source.match(/const SYNONYM_GROUPS: string\[\]\[\] = (\[[\s\S]*?\n\]);/);
if (!stopMatch || !synonymMatch) throw new Error("Could not find STOP or SYNONYM_GROUPS in src/lib/terrabot.ts");
const stopWords = stopMatch[1].split(" ");
const synonymGroups = JSON.parse(synonymMatch[1].replace(/\/\*[\s\S]*?\*\//g, "").replace(/,(\s*\])/g, "$1"));

const data = { knowledge, modulePrompts, starterQuestions, stopWords, synonymGroups };
// Escape "<" so no note can close the script tag early.
const json = JSON.stringify(data, null, 1).replace(/</g, "\\u003c");

const page = readFileSync(pagePath, "utf8");
const pattern = /(<script id="terrabot-data" type="application\/json">\n)[\s\S]*?(\n<\/script>)/;
if (!pattern.test(page)) throw new Error("Could not find the terrabot-data block in standalone/terrabot.html");
writeFileSync(pagePath, page.replace(pattern, (_, open, close) => `${open}${json}${close}`));

console.log(`Wrote ${knowledge.length} notes to standalone/terrabot.html`);
