import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "At 2 a.m. I host an estate meeting for your leftovers, and you're not in the will.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
