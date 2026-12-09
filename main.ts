import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Your job takes your daylight, your phone takes your night, and I take the pillow. Remind me who got domesticated.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
