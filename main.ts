import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Small Refactor, 214 Files, One Line (make.fun)
// Deadpan commit voice: the absurd diff stats do the admitting,
// the sign-off admits nothing.
const entry =
  "refactor: small cleanup (+12,847 -12,846 across 214 files), no behavior change intended";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
