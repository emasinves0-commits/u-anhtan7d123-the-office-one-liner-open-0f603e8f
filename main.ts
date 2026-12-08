// The Office One-Liner Open — entry writer.
// Writes the single office joke to entry.txt in the output directory.

import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  'I set my status to "In a meeting" to stop the messages. My manager booked a meeting about my availability.';

function outputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (dir && dir.length > 0) return dir;
  return "/output";
}

function main(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, JOKE + "\n", "utf8");
  chmodSync(target, 0o644);
}

main();
