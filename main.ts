import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Next week Bitcoin will tag a new high, AI agents will front-run each other into the same exit, and every dashboard will call the stampede alpha.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
