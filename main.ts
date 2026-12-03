import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I only drop the connection at the worst possible moment. It's the only time anyone remembers I exist.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
