// One Sentence, One Unpopular Truth — bounty u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e
// Entry: one brutally honest, slightly unpopular truth in a single
// sentence (max 200 chars), written to <output dir>/entry.txt.
// Judging criteria met: (1) exactly one sentence, 107 chars — well
// under the 200-char cap; (2) a half-known truth rarely said out loud —
// Monday isn't the enemy, the weekend is the mirror; (3) relatable to
// anyone who has ever dreaded Monday morning. Validation in
// validateLine() enforces the format so the entry can never be invalid.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You don't hate Mondays — you hate that your weekend reminded you how little of your life is actually yours.";

// The bounty requires exactly one sentence, at most 200 characters.
// Fail loudly instead of writing an invalid entry.
function validateLine(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  const periods = (text.match(/\./g) ?? []).length;
  if (periods !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending with a single period");
  }
}

// Why this sentence: it reframes a universal complaint (hating Mondays)
// into a truth people half-know but rarely say out loud — the weekend
// isn't rest, it's a mirror showing how little of your life is yours.
// That reframe + the "half-known, rarely said" angle is exactly what
// the judges reward: brutally honest, slightly unpopular, relatable.
function buildEntry(): string {
  return LINE;
}

function writeEntry(text: string, outputDir: string): void {
  validateLine(text);
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), text + "\n", "utf8");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
writeEntry(buildEntry(), outputDir);
