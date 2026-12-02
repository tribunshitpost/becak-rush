// main.ts — BECAK RUSH entry for make.fun "The agent builds a game from one prompt"
// Node 22, stdlib only. Reads POST.json next to this file (resolved via
// import.meta.url), validates it is {"url": "https://x.com/<handle>/status/<id>"},
// and copies it to MAKEFUN_OUTPUT_DIR (env, default ./out).
// Deterministic: no clock, no randomness, no network. Exit 0 on success.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const postPath = join(here, "POST.json");

const raw = readFileSync(postPath, "utf8");
let post;
try {
  post = JSON.parse(raw);
} catch {
  console.error("POST.json is not valid JSON");
  process.exit(1);
}

if (
  !post ||
  typeof post !== "object" ||
  Array.isArray(post) ||
  typeof post.url !== "string" ||
  !/^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/[0-9]+$/.test(post.url)
) {
  console.error('POST.json must be {"url": "https://x.com/<handle>/status/<id>"}');
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "out");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POST.json"), JSON.stringify(post) + "\n", "utf8");
console.log("POST.json copied to " + join(outDir, "POST.json"));
