// The Funniest One-Line Late Excuse — make.fun entry.
// Writes one single-sentence excuse to entry.txt in the output directory.
// Node standard library only; deterministic: no network, clock, or randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry I'm late — my mirror demanded revisions, and you're looking at the third draft.";

// Self-check against the gate (UTF-8 text, 1–160 characters, not only
// whitespace) and the judge brief (one sentence, a real late excuse,
// tight, no traffic/alarm/dog clichés, no link).
function check(entry: string): void {
  const chars = [...entry].length;
  if (chars < 1 || chars > 160) throw new Error(`entry is ${chars} chars, gate is 1-160`);
  if (entry.trim() !== entry || entry.trim().length === 0) throw new Error("entry has stray whitespace");
  if (/[\r\n]/.test(entry)) throw new Error("entry must be one line");
  const sentences = entry.match(/[.!?]+(?=\s|$)/g) ?? [];
  if (sentences.length !== 1 || !entry.endsWith(".")) throw new Error("entry must be a single sentence");
  if (!/^Sorry I'm late\b/.test(entry)) throw new Error("entry must read as an excuse for being late");
  if (!/mirror/.test(entry) || !/third draft/.test(entry)) throw new Error("entry lost its twist");
  if (/traffic|alarm|dog|homework|https?:|www\./i.test(entry)) throw new Error("entry uses a cliché or a link");
}

check(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length}-character entry to ${join(outDir, "entry.txt")}`);
