import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// boost-x-daily-20261209-2000: validate POSTS.json and copy it
// byte-for-byte from the bot directory to the output directory.
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const INPUT_PATH = join(BOT_DIR, "POSTS.json");
const OUTPUT_PATH = join(OUTPUT_DIR, "POSTS.json");
const X_STATUS_URL = /^https:\/\/x\.com\/[^/]+\/status\/\d+$/;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  let raw: Buffer;
  try {
    raw = readFileSync(INPUT_PATH);
  } catch {
    fail(`cannot read ${INPUT_PATH}`);
  }

  let data: unknown;
  try {
    data = JSON.parse(raw.toString("utf8"));
  } catch {
    fail(`${INPUT_PATH} is not valid JSON`);
  }

  const posts = (data as { posts?: unknown })?.posts;
  if (!Array.isArray(posts)) {
    fail(`"posts" must be an array of X status URLs`);
  }
  if (posts.length === 0) {
    fail(`"posts" must contain at least one post URL`);
  }

  const seen = new Set<string>();
  for (const post of posts) {
    if (typeof post !== "string" || post.trim() === "") {
      fail(`"posts" must contain only non-empty strings`);
    }
    if (!X_STATUS_URL.test(post)) {
      fail(`post is not an X status URL: ${post}`);
    }
    if (seen.has(post)) {
      fail(`duplicate post URL: ${post}`);
    }
    seen.add(post);
  }

  try {
    mkdirSync(OUTPUT_DIR, { recursive: true });
    writeFileSync(OUTPUT_PATH, raw);
  } catch {
    fail(`cannot write ${OUTPUT_PATH}`);
  }

  console.log(`wrote ${posts.length} post(s) to ${OUTPUT_PATH}`);
}

main();
