// Entry: fridge light at 3 a.m. (max 160 characters, twist in final clause).
// No network, no dependencies: writes exactly one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "3 a.m.: I lit his sister's labeled salmon as he whispered 'fish expires anyway,' then he blamed the power cut at breakfast — I don't flicker for liars.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
