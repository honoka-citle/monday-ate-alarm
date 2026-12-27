import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "Monday ate my alarm, chewed the snooze button, and left me sprinting to work with one sock on, toast in my teeth, and toothpaste on my chin.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
