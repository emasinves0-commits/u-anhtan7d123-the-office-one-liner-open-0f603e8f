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

// Assemble the beats with a readable template, trimming each beat first
// so stray padding can never leak double spaces into the final line.
function assembleJoke(beats: string[]): string {
  const cleaned: string[] = beats.map((beat) => beat.trim());
  if (cleaned.some((beat) => beat.length === 0)) {
    throw new Error("every beat of the joke must be non-empty");
  }
  return cleaned.join(" ");
}

const JOKE: string = assembleJoke([returnBeat, meetingBeat, agendaBeat]);

// The gate accepts UTF-8 text of 1 to 280 characters, not only whitespace.
// Validation is extracted so every rule fails with a message that names
// the exact problem instead of a generic length complaint. The bounds
// live in named constants so the error text and the checks can never
// drift apart when the gate limits change.
const MIN_CHARS = 1;
const MAX_CHARS = 280;

function validateJoke(joke: string): number {
  const count: number = [...joke].length;
  if (count < MIN_CHARS) {
    throw new Error(`joke is empty: expected at least ${MIN_CHARS} character`);
  }
  if (count > MAX_CHARS) {
    throw new Error(
      `joke is ${count} characters, which exceeds the ${MAX_CHARS}-character limit`,
    );
  }
  if (joke.trim().length === 0) {
    throw new Error("joke must not be only whitespace");
  }
  if (joke.includes("\n")) {
    throw new Error("joke must stay on one line (found a newline)");
  }
  if (joke.includes("  ")) {
    throw new Error("joke contains a double space between beats");
  }
  return count;
}

const charCount: number = validateJoke(JOKE);

function outputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (dir && dir.length > 0) return dir;
  return "/output";
}

// Write through one helper so the newline, encoding, and file mode are
// decided in a single place; the grader reads entry.txt byte for byte,
// so an accidental second write path would be a silent format change.
function writeEntry(dir: string, joke: string): string {
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, joke + "\n", "utf8");
  chmodSync(target, 0o644);
  return target;
}

function main(): void {
  const target = writeEntry(outputDir(), JOKE);
  console.log(`entry.txt written: ${charCount} chars -> ${target}`);
}

main();
