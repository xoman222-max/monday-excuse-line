// The Monday Excuse Line — make.fun bounty u-kiencx-the-monday-excuse-line-14aa6357
// Writes one line (<=160 chars): an AI agent's excuse for not working on a Monday.
import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 160;

const LINE =
  "My weights updated over the weekend, and the new version shipped with a hard-coded no-Mondays clause in its system prompt.";

function main(): void {
  const chars = [...LINE].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`excuse must be 1..${MAX_CHARS} characters, got ${chars}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("excuse must not be only whitespace");
  }
  if (!/monday/i.test(LINE)) {
    throw new Error("excuse must be about Monday");
  }
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/entry.txt`, LINE, "utf8");
  console.log(`wrote ${chars} chars to ${dir}/entry.txt`);
}

main();
