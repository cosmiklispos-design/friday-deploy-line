import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I deployed on Friday at 4:59; production replied-all at 5:01 and CC'd my entire weekend.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
