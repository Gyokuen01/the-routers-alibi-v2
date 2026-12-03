import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I only drop the connection at the worst possible moment. It's the only time anyone remembers I exist.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line);
