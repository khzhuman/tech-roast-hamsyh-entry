import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "AI can write poetry, paint masterpieces, and pass the bar exam — but ask it to book a flight and it panics like an intern on day one.";

// One line, no trailing newline, 1–160 chars — strip any stray newline defensively.
const line = LINE.replace(/[\r\n]+$/, "");
if (line.length < 1 || line.length > 160) {
  throw new Error(`entry must be 1-160 chars, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
