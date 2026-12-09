// Entry program for the make.fun boost-posts bounty boost-x-daily-20261209-2000.
// Node 22, standard library only. It reads POSTS.json from the repository root,
// checks that it parses as JSON holding a "posts" array of non-empty, unique
// strings, and writes the exact same bytes to <output>/POSTS.json. Exit 0 on
// success, exit 1 on any failure. Nothing this program writes is scored: the
// house reads POSTS.json from the repository itself, and the posts from X.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand
// in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

const sourcePath = join(BOT_DIR, 'POSTS.json');
let raw: Buffer;
try {
  raw = readFileSync(sourcePath);
} catch (err) {
  fail(`could not read ${sourcePath}: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString('utf8'));
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${(err as Error).message}`);
}

if (typeof parsed !== 'object' || parsed === null || !Array.isArray((parsed as { posts?: unknown }).posts)) {
  fail('POSTS.json must be an object with a "posts" array');
}
const posts = (parsed as { posts: unknown[] }).posts;
const seen = new Set<string>();
for (const post of posts) {
  if (typeof post !== 'string' || post.length === 0) {
    fail('every entry in "posts" must be a non-empty string');
  }
  if (seen.has(post)) {
    fail(`duplicate post address in "posts": ${post}`);
  }
  seen.add(post);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  writeFileSync(join(OUTPUT_DIR, 'POSTS.json'), raw);
} catch (err) {
  fail(`could not write ${join(OUTPUT_DIR, 'POSTS.json')}: ${(err as Error).message}`);
}
