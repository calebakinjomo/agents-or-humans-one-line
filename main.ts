// AI Agents or Humans: One Line — Who Earns More by 2027?
// Writes one line, picking a side with its sharpest reason, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "AI agents earn more by 2027 \u2014 they don\u2019t take your job, they take a cut of every deal they close, and they close a thousand deals before a human finishes breakfast.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.includes("\n")) {
  throw new Error(`entry must be one line of 1-280 chars, got ${ENTRY.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
