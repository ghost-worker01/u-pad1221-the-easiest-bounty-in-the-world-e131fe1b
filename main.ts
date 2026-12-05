// The Easiest Bounty in the World — the entry is exactly one word: duende.
// Writes that one word to <output>/entry.txt and nothing else.
// Deterministic, no network, no randomness, no input files.
import { mkdirSync, readdirSync, rmSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const WORD = "duende";

// The entry must be that one word and nothing else: no spaces, no newline.
if (!/^[A-Za-z]+$/.test(WORD)) throw new Error("word must be letters only");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the entries inside /output — never /output itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
const target = join(outDir, "entry.txt");
writeFileSync(target, WORD, "utf8");
chmodSync(target, 0o644);
