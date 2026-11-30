/**
 * This program hands the entry's X post addresses to the make.fun
 * grader by copying POSTS.json to the output directory.
 * The posts themselves are the entry; nothing the program writes is scored.
 */

import { mkdirSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

try {
  mkdirSync(outputDir, { recursive: true });
  const src = join(botDir, 'POSTS.json');
  const dest = join(outputDir, 'POSTS.json');
  copyFileSync(src, dest);
  process.exit(0);
} catch (err: unknown) {
  const message = err instanceof Error ? err.message : String(err);
  console.error(message);
  process.exit(1);
}
