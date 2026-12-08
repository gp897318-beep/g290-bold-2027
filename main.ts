// One bold line for 2027: miners rent rigs to AI, hashrate falls, BTC still ends above $300k.
// Pattern 284: structural paradox (named miners + hashrate drop + price up) closed with an aphorism.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(
  join(outDir, "entry.txt"),
  "In 2027, MARA and Riot lease their rigs to AI labs, hashrate falls 38%, and Bitcoin still ends the year above $300,000 — the chain got lighter, and the price got heavier.",
  "utf8",
);
