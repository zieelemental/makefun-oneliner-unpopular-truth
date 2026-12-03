// One sentence, one unpopular truth: Monday isn't the enemy —
// the weekend is the mirror that shows how little of your life
// is actually yours. A half-known truth, rarely said out loud.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You don't hate Mondays — you hate that your weekend reminded you how little of your life is actually yours.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
