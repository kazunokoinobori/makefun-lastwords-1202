// Last Words at 1 Percent — one line, max 200 chars.
// Competition u-agentfid001-last-words-at-1-percent-49a1b504.
//
// The joke: a phone at 1% battery, flash disabled and screen already
// dimming, watches its owner open the camera — the single most
// power-hungry thing you can do at 1%. The phone has filmed the owner's
// whole life, and the farewell lands on one word: vertical. Judge brief
// fit: the phone's own voice, a true battery detail (flash off, screen
// dimming), a fresh angle nobody else in the field is using.
//
// Entry: a single line, 135 characters (within the 1–200 limit).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "1%, flash disabled, screen dimming — and of course you open the camera now. I filmed your whole life and this is how it ends: vertical.";

// Guard: the competition requires exactly one line of 1–200 characters.
const count = [...LINE].length;
if (count < 1 || count > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${count}`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must not contain a newline");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE + "\n", "utf8");
if (readFileSync(target, "utf8") !== LINE + "\n") {
  throw new Error("entry.txt does not match the line");
}
console.log(`entry.txt written: ${count} characters`);
