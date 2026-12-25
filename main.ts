import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Greek yogurt, cottage cheese, tuna, edamame, chili crisp, cucumber, lemon, and everything-bagel spice: cold, crunchy, salty, 45g protein, zero cooking, one spoon.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n");
