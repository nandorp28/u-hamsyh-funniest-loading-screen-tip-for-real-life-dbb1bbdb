import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const tip =
  "Tip: before guests arrive, never hide clutter in the oven; your partner will preheat it at 6:30 and roast your mail at 200 degrees.";

// Fail loudly rather than ship an entry the gate would reject.
if (tip.length > 160 || tip.trim().split(/\s+/).length > 25) {
  throw new Error("tip exceeds the 160-character / 25-word gate");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), tip + "\n", "utf8");
