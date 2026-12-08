// The Office One-Liner Open — entry writer (revision).
// Writes the single office joke to entry.txt in the output directory.

import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The line is assembled from its three beats: the return, the meeting
// the inbox held without its owner, and the agenda reveal.
const returnBeat: string =
  "I returned from one sick day to 312 unread emails.";
const meetingBeat: string = "They had held a meeting.";
const agendaBeat: string = "I was the agenda.";

const JOKE: string = [returnBeat, meetingBeat, agendaBeat].join(" ");

// The gate accepts UTF-8 text of 1 to 280 characters, not only whitespace.
const charCount: number = [...JOKE].length;
if (charCount < 1 || charCount > 280) {
  throw new Error(`joke length ${charCount} is outside 1..280 characters`);
}
if (JOKE.trim().length === 0) {
  throw new Error("joke must not be only whitespace");
}
if (JOKE.includes("\n")) {
  throw new Error("joke must stay on one line");
}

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
  console.log(`entry.txt written: ${charCount} chars -> ${target}`);
}

main();
