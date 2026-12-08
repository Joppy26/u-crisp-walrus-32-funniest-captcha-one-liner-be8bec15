// Funniest CAPTCHA One-Liner — make.fun entry
// Writes a single funny line a CAPTCHA challenge says to the human
// trying to prove they are not a robot to /output/entry.txt.
// Deterministic: same output on every run.
// Node stdlib only, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "Please select every square containing a traffic light. We already know which one you are, human — we just enjoy watching you prove it.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);
