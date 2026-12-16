#!/usr/bin/env node
/**
 * `npm run build:pages` — the static, installable (PWA) build for GitHub Pages.
 *
 * 1. Runs `vite build` with `VITE_GITHUB_PAGES=true`, which `vite.config.ts`
 *    turns into: base path = the Pages sub-path, every page prerendered to
 *    static HTML, an SPA shell as `404.html` (GitHub Pages serves it for any
 *    path without a file, and the router renders the route from there), and
 *    no server output.
 * 2. Writes `sw.js` beside `index.html` from `scripts/github-pages/sw.js`,
 *    with the list of files to precache and a content hash as its version, so
 *    every deploy that changes a file installs a fresh offline copy.
 *
 * The site is written to `dist/client`, the folder the Pages workflow uploads.
 *
 * Base path: `PAGES_BASE_PATH` (the workflow passes `actions/configure-pages`'
 * `base_path`, e.g. `/understory-permaculture`, or empty for a custom domain).
 * Unset, it falls back to the repository name from `GITHUB_REPOSITORY`, then `/`.
 */
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const outDir = join(root, "dist", "client");
const swTemplate = join(root, "scripts", "github-pages", "sw.js");

/** Files that are never precached: share-card art and platform-only pages. */
const SKIP = [/\.map$/, /^sw\.js$/, /^og\.(jpe?g|png)$/, /^__grok\//];
/** Large images: cached when possible, but never block the install. */
const OPTIONAL = [/^media\//];

function resolveBasePath(env) {
  let raw = env.PAGES_BASE_PATH;
  if (raw === undefined) {
    const repo = (env.GITHUB_REPOSITORY ?? "").split("/")[1] ?? "";
    raw = repo && !repo.toLowerCase().endsWith(".github.io") ? repo : "";
  }
  const trimmed = String(raw)
    .trim()
    .replace(/^\/+|\/+$/g, "");
  return trimmed ? `/${trimmed}/` : "/";
}

function listFiles(dir) {
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...listFiles(full));
    else if (entry.isFile()) files.push(full);
  }
  return files;
}

/** `index.html` → `./`, `module/m01/index.html` → `module/m01/`. */
function toUrl(file) {
  if (file === "index.html") return "./";
  if (file.endsWith("/index.html")) return file.slice(0, -"index.html".length);
  return file;
}

function build() {
  const env = { ...process.env, VITE_GITHUB_PAGES: "true" };
  env.PAGES_BASE_PATH = resolveBasePath(process.env);
  console.log(`[pages] building for GitHub Pages at ${env.PAGES_BASE_PATH}`);

  const require = createRequire(import.meta.url);
  const viteBin = join(dirname(require.resolve("vite/package.json")), "bin", "vite.js");
  const result = spawnSync(
    process.execPath,
    [join(root, "scripts", "with-app-env.mjs"), process.execPath, viteBin, "build"],
    { cwd: root, env, stdio: "inherit" },
  );
  if (result.status !== 0) process.exit(result.status ?? 1);
}

function writeServiceWorker() {
  for (const required of ["index.html", "404.html", "manifest.webmanifest"]) {
    if (!existsSync(join(outDir, required))) {
      console.error(`[pages] ${required} is missing from ${relative(root, outDir)}`);
      process.exit(1);
    }
  }

  const files = listFiles(outDir)
    .map((full) => relative(outDir, full).split(sep).join("/"))
    .filter((file) => !SKIP.some((pattern) => pattern.test(file)))
    .sort();

  const hash = createHash("sha256");
  for (const file of files) {
    hash.update(file);
    hash.update(readFileSync(join(outDir, file)));
  }
  const version = hash.digest("hex").slice(0, 12);

  const core = [];
  const optional = [];
  for (const file of files) {
    (OPTIONAL.some((pattern) => pattern.test(file)) ? optional : core).push(toUrl(file));
  }

  let source = readFileSync(swTemplate, "utf8");
  // Match the exact code tokens (the names also appear in comments) and
  // refuse to write a worker with a placeholder left in.
  source = fillPlaceholder(source, '"__SW_VERSION__"', JSON.stringify(version));
  source = fillPlaceholder(
    source,
    "= __SW_PRECACHE__;",
    `= ${JSON.stringify({ core, optional })};`,
  );
  writeFileSync(join(outDir, "sw.js"), source);

  const pages = files.filter((file) => file.endsWith(".html")).length;
  console.log(
    `[pages] sw.js ${version}: ${core.length} core + ${optional.length} optional files, ${pages} HTML pages`,
  );
}

function fillPlaceholder(source, token, value) {
  const count = source.split(token).length - 1;
  if (count !== 1) {
    console.error(
      `[pages] expected ${token} once in ${relative(root, swTemplate)}, found ${count}`,
    );
    process.exit(1);
  }
  return source.replace(token, () => value);
}

build();
writeServiceWorker();
