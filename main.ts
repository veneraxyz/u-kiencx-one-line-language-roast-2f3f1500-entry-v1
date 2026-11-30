import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Chosen because it packs three of JavaScript's most famous coercion quirks
// ([] + [], [] + {}, NaN !== NaN) into a single line, then lands the punchline
// that the entire internet runs on this language.
const ROAST_LINE =
  "JavaScript: [] + [] is '', [] + {} is '[object Object]', and NaN is a number that isn't equal to itself — and we built the entire internet on this.";

// Writes the roast line to entry.txt inside outDir, creating it if needed.
function writeEntry(outDir: string, line: string): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? process.env.MAKEFUN_OUTPUT_DIR
  : "/output";

writeEntry(outDir, ROAST_LINE);
