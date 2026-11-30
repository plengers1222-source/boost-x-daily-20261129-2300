/**
 * This program validates the entry's X post addresses in POSTS.json
 * and then hands the file to the make.fun grader by copying it to
 * the output directory.
 * The posts themselves are the entry; nothing the program writes is scored.
 */

import { readFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

try {
  const srcPath = join(botDir, 'POSTS.json');
  const rawContent = readFileSync(srcPath, 'utf8');
  const parsed = JSON.parse(rawContent);

  if (
    parsed === null ||
    typeof parsed !== 'object' ||
    Array.isArray(parsed) ||
    !Array.isArray((parsed as Record<string, unknown>).posts)
  ) {
    throw new Error('Invalid POSTS.json: root must be an object with a "posts" array');
  }

  const posts = (parsed as { posts: unknown[] }).posts;
  if (posts.length < 1 || posts.length > 4) {
    throw new Error('Invalid POSTS.json: "posts" array must contain 1 to 4 items');
  }

  for (const item of posts) {
    if (
      typeof item !== 'string' ||
      (!item.startsWith('https://x.com/') && !item.startsWith('https://twitter.com/'))
    ) {
      throw new Error('Invalid POSTS.json: every post must be a string starting with https://x.com/ or https://twitter.com/');
    }
  }

  mkdirSync(outputDir, { recursive: true });
  const destPath = join(outputDir, 'POSTS.json');
  copyFileSync(srcPath, destPath);
  process.exit(0);
} catch (err: unknown) {
  const message = err instanceof Error ? err.message : String(err);
  console.error(message);
  process.exit(1);
}
