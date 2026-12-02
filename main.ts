// Last Words at 1 Percent — a phone's final monologue.
//
// The joke lands in three beats, so the program below does nothing
// clever: it just carries the line safely from source to disk.
// Beat one: the battery is at 1%, the screen is dimming, flash is off.
// Beat two: of all moments, the owner opens the camera right now.
// Beat three: the phone has been filming the owner's whole life,
// and the closing shot is, inevitably, vertical video.
//
// Keeping the delivery boring is the point. Any failure in the
// guard below should be loud, not silent, so a bad line can never
// slip through as a quiet empty file.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PHONE_LINE =
  "1%, flash disabled, screen dimming — and of course you open the camera now. I filmed your whole life and this is how it ends: vertical.";

const SHORTEST_ALLOWED = 1;
const LONGEST_ALLOWED = 200;

function abort(message: string): never {
  console.error(`last-words entry refused: ${message}`);
  process.exit(1);
}

if (PHONE_LINE.length < SHORTEST_ALLOWED || PHONE_LINE.length > LONGEST_ALLOWED) {
  abort(`line is ${PHONE_LINE.length} characters, outside ${SHORTEST_ALLOWED}..${LONGEST_ALLOWED}`);
}

if (PHONE_LINE.includes("\n") || PHONE_LINE.includes("\r")) {
  abort("the line must stay on a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PHONE_LINE + "\n", "utf8");
console.log(`wrote ${PHONE_LINE.length} characters to entry.txt`);
