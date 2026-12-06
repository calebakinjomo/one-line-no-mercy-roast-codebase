// One Line, No Mercy: Roast Your Codebase.
// Writes exactly one line — a single-sentence, no-mercy roast of a messy
// codebase — to /output/entry.txt. No trailing newline, no second sentence.
import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "This repo has 47 TODOs, 12 FIXMEs, and one comment that just says 'sorry' \u2014 the most honest line in the whole codebase.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");
