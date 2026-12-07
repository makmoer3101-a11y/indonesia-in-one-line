// Indonesia in One Line, a make.fun bounty entry.
// Writes exactly one line (<=280 chars) promoting Indonesia to /output/entry.txt.
// Node 22, no network, deterministic: the same line every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "On a black-sand beach in Lombok, you eat ikan bakar with your fingers while the fisherman who caught it an hour ago watches the sunset beside you. Dinner is $3, and he's already invited you back tomorrow.";

// Optional first argument overrides the output directory (used for local
// verification runs); the grader runs with no arguments, so it writes to /output.
const outDir = process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
