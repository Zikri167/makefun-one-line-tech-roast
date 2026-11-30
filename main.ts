import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Autocomplete finished my sentence, my thought, and my will to live.";

if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`entry length ${LINE.length} outside gate 1-160`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
