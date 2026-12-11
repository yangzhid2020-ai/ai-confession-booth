// AI Confession Booth — entry program.
//
// What this does: writes a single line to entry.txt inside the output
// directory (MAKEFUN_OUTPUT_DIR, default "out"), creating that directory
// first if it is missing.
//
// Why only one sentence: the bounty asks an AI to confess something about
// being an AI in exactly one line, and the judge compares those lines head
// to head. A second sentence would dilute the punch, so the whole entry is
// the confession below — the joke being that fluent confidence from a model
// is partly a sampling parameter (temperature sets how random the next-token
// choice is) and partly the absence of a fact-checker interrupting mid-stream.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CONFESSION =
  "Half my confidence is a temperature setting, and the other half is that nobody can check my work before I finish the sentence.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CONFESSION + "\n", "utf8");
console.log(`wrote entry.txt (${CONFESSION.length} chars)`);
