// Small Refactor, 214 Files, One Line (make.fun)
// The joke is the gap between the word "small" and the diff stats:
// +12,847 / -12,846 across 214 files nets out to a single line, and
// the deadpan sign-off insists nothing was meant to change at all.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "refactor: small cleanup (+12,847 -12,846 across 214 files), no behavior change intended";

function main(): void {
  if (ENTRY.length < 1 || ENTRY.length > 140) {
    throw new Error(`entry length ${ENTRY.length} outside 1-140 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
}

main();
