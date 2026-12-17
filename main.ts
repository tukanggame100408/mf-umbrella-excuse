import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I was left in a taxi in the rain, so I've decided to stay where people actually appreciate a dry cover. P.S. Your hair looks lovely like that.";

mkdirSync("/output", { recursive: true });

if (ENTRY.trim().length === 0) {
  throw new Error("entry text is empty or whitespace-only");
}
if (ENTRY.length > 280) {
  throw new Error(`entry text is ${ENTRY.length} chars, exceeds 280`);
}
if ([...ENTRY].length > 280) {
  throw new Error(`entry text is ${[...ENTRY].length} codepoints, exceeds 280`);
}

writeFileSync("/output/entry.txt", ENTRY, { encoding: "utf8" });
