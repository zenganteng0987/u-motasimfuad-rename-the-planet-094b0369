import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Rename Saturn 'The Planet That Peaked in High School' — it still wears its rings like a varsity jacket from a season nobody remembers.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
