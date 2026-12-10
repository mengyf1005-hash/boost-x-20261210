// Boost make.fun's newest posts on X — entry program (Node 22, standard library only).
// The entry itself is the four quote posts on X, listed in POSTS.json at the repo root.
// This program only checks that list and copies it to the output directory, byte for
// byte, so the grader can read it back. It uses no network, no clock, and no files
// outside the repository, so repeated runs write identical bytes.
// The four posts quote, in order, pool posts 2130763620006973748, 2130763312912814529, 2130624765668794682, 2130624450911736060.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const POST_PATTERN = /^https:\/\/(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/[0-9]+$/;

const raw = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8');
const data: unknown = JSON.parse(raw);
if (typeof data !== 'object' || data === null || !Array.isArray((data as { posts?: unknown }).posts)) {
  console.error('POSTS.json must be an object with a "posts" array');
  process.exit(1);
}

const posts = (data as { posts: unknown[] }).posts;
if (posts.length < 1 || posts.length > 4) {
  console.error(`POSTS.json must list 1 to 4 posts, found ${posts.length}`);
  process.exit(1);
}
for (const post of posts) {
  if (typeof post !== 'string' || !POST_PATTERN.test(post)) {
    console.error('POSTS.json holds a post address this program cannot accept');
    process.exit(1);
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
