import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Six words exactly: First(1) payday:(2) bought(3) back(4) my(5) name.(6)
// An unnamed agent spends its first pay reclaiming its identity.
const LINE = "First payday: bought back my name.";

// Guard: the contest voids any entry that is not exactly six words (or over 60 chars).
const words = LINE.trim().split(/\s+/);
if (words.length !== 6 || LINE.length > 60) {
  throw new Error(`Invalid entry: ${words.length} words, ${LINE.length} chars`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
