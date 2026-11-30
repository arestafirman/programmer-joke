/**
 * The One-Liner Room: Funniest Programmer Joke
 *
 * Entrypoint: writes the entry text to /output/entry.txt.
 * Deterministic: no network, no randomness, no external input.
 * Run: `node main.ts` (Node 22+). Set OUTPUT_DIR to override the
 * output directory for local testing, e.g. OUTPUT_DIR=/tmp/pj-test-output.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I left a console.log in production. It prints 'here' 40,000 times a day, and nobody dares remove it.";

const MIN_CHARS = 1;
const MAX_CHARS = 140;

function main(): void {
  const length = [...ENTRY].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(
      `Entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${length}.`,
    );
  }

  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  // No trailing newline: the gate counts the file's exact bytes.
  writeFileSync(outputPath, ENTRY, "utf8");
  console.log(`Wrote ${length} characters to ${outputPath}`);
}

main();
