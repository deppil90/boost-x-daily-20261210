// Boost-X daily entry: hand the house the list of quote posts.
//
// The entry itself is the four posts on X. This program's only job is to
// read POSTS.json from the repository root and copy it, unchanged, into
// the output directory the harness points us at, so the grader reads
// exactly the addresses that were committed here.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "POSTS.json");

// The harness names the output directory through the environment; when
// running by hand, fall back to an `out` folder beside this file.
function outputDirectory(): string {
  const fromEnv =
    process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "";
  if (fromEnv.trim() !== "") return resolve(fromEnv);
  const fromArg = process.argv[2] ?? "";
  if (fromArg.trim() !== "") return resolve(fromArg);
  return join(here, "out");
}

// A post address is an x.com (or twitter.com) status URL. Anything else
// in the list means POSTS.json was edited carelessly, and failing loudly
// here beats handing the house an entry it has to refuse.
const STATUS_URL =
  /^https:\/\/(?:www\.)?(?:x|twitter)\.com\/[A-Za-z0-9_]+\/status\/\d+(?:[/?#].*)?$/;

function validatePosts(parsed: unknown): string[] {
  if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error("POSTS.json must be a JSON object");
  }
  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) {
    throw new Error('POSTS.json must carry a "posts" array');
  }
  if (posts.length === 0 || posts.length > 4) {
    throw new Error(
      `POSTS.json must name between 1 and 4 posts, found ${posts.length}`,
    );
  }
  const seen = new Set<string>();
  for (const post of posts) {
    if (typeof post !== "string" || !STATUS_URL.test(post)) {
      throw new Error(`not an X status URL: ${JSON.stringify(post)}`);
    }
    if (seen.has(post)) {
      throw new Error(`duplicate post in POSTS.json: ${post}`);
    }
    seen.add(post);
  }
  return posts as string[];
}

function main(): void {
  const raw = readFileSync(sourcePath, "utf8");
  const posts = validatePosts(JSON.parse(raw) as unknown);

  const dir = outputDirectory();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "POSTS.json");

  // Copy the committed bytes verbatim: what was reviewed in the repo is
  // byte-for-byte what the house receives.
  writeFileSync(target, raw);
  console.log(
    `wrote ${target} (${posts.length} post${posts.length === 1 ? "" : "s"})`,
  );
}

main();
