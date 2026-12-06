// One Line, No Mercy: Roast Your Codebase.
// Writes exactly one line — a single-sentence, no-mercy roast of a messy
// codebase — to /output/entry.txt. No trailing newline, no second sentence.
import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "This repo has 47 TODOs, 12 FIXMEs, and one comment that just says 'sorry' — the most honest line in the whole codebase.";

// The entry gate allows one sentence of 1–180 chars with no trailing
// newline; fail loudly instead of writing an entry that would be rejected.
const MAX_CHARS = 180;
if (
  ROAST.length === 0 ||
  ROAST.length > MAX_CHARS ||
  ROAST.includes("\n") ||
  ROAST.trim() !== ROAST ||
  !ROAST.endsWith(".")
) {
  throw new Error("ROAST violates the one-line entry gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");
