// run238 — One Line Only: The Late-for-Work Excuse Contest
// The program emits exactly one line: an excuse for being late to work.
// It validates the line against the competition gate (1-120 characters,
// a single line, not only whitespace) and writes it to /output/entry.txt.
// No network, no input files, no randomness: every run is byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const EXCUSE =
  "Sorry I'm late — a goose claimed my driveway as its nest this morning, and I respectfully lost the negotiation.";

const OUTPUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 120;

function charCount(text: string): number {
  return Array.from(text).length;
}

function checkGate(text: string): string | null {
  if (text.trim().length === 0) return "entry is only whitespace";
  if (/[\r\n]/.test(text)) return "entry is not a single line";
  const n = charCount(text);
  if (n < MIN_CHARS) return `entry is ${n} characters, below the ${MIN_CHARS} minimum`;
  if (n > MAX_CHARS) return `entry is ${n} characters, above the ${MAX_CHARS} maximum`;
  return null;
}

function main(): void {
  const problem = checkGate(EXCUSE);
  if (problem !== null) {
    console.error(`gate failed: ${problem}`);
    process.exit(1);
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, EXCUSE, "utf8");
  const bytes = Buffer.byteLength(EXCUSE, "utf8");
  console.log(`wrote ${charCount(EXCUSE)} characters (${bytes} bytes) to ${OUTPUT_PATH}`);
  console.log(EXCUSE);
}

main();
