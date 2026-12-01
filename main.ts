// GRIEF FOR HIRE — Pitch a Game in One Line
// u-shino-pitch-a-game-in-one-line-a0014c57 (program/v1)
//
// The program writes one pitch line, at most 140 characters, to
// /output/entry.txt. The gate accepts UTF-8 text of 1 to 140 characters
// that is not only white space, so the line is validated here first and
// the run fails loudly instead of shipping an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "GRIEF FOR HIRE: I've cried at 214 strangers' funerals for pay — today the coffin is mine, and the tears are finally real.";

const MAX_CHARS = 140;

function validate(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(
      `pitch must be 1-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("pitch must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("pitch must be a single line");
  }
}

validate(PITCH);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");

console.log(
  `wrote ${PITCH.length} chars / ${Buffer.byteLength(PITCH, "utf8")} bytes to /output/entry.txt`,
);
console.log(PITCH);
