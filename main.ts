import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line excuse: a deadpan bot reports that the backup restored
// production to last Tuesday — ending the outage and, with it, every
// order, password, and apology since. The damage is real and irreversible.
const LINE =
  "The backup restored production to last Tuesday, so the outage is over, and so is every order, password, and apology since.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
