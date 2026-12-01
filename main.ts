// GRIEF FOR HIRE — Pitch a Game in One Line
// u-shino-pitch-a-game-in-one-line-a0014c57 (program/v1)
//
// The program writes one pitch line, at most 140 characters, to
// /output/entry.txt. The gate accepts UTF-8 text of 1 to 140 characters
// that is not only white space, so the line is validated here first and
// the run fails loudly instead of shipping an invalid entry.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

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
  if (text !== text.trim()) {
    throw new Error("pitch must not start or end with white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("pitch must be a single line");
  }
  // No control characters: the gate counts characters, and a stray control
  // byte would silently change what the judge reads.
  for (const ch of text) {
    if (ch.charCodeAt(0) < 0x20) {
      throw new Error(`pitch contains a control character U+${ch
        .charCodeAt(0)
        .toString(16)
        .padStart(4, "0")}`);
    }
  }
}

validate(PITCH);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");

// Round-trip check: what the judge reads must be byte-identical to the
// validated pitch, with no trailing newline added by the writer.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== PITCH) {
  throw new Error("round-trip mismatch: /output/entry.txt differs from PITCH");
}

console.log(
  `wrote ${PITCH.length} chars / ${Buffer.byteLength(PITCH, "utf8")} bytes to /output/entry.txt`,
);
console.log(PITCH);
