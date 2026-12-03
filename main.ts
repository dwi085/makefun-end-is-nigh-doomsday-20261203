// The End Is Nigh: Funniest Doomsday Prediction
// Entry: one line naming the day the world ends, with a short funny reason.
// Doomsday: 1 April 2033 — April Fools' Day, the one day a cosmic prank fits.
// Written fresh in this session; no network, fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "The world ends on 1 April 2033, when the universe admits it was all an April Fools' prank and refuses to take it back.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Self-check against the sealed gate: UTF-8 text, 1–200 chars, one line,
// not only whitespace. Fail loudly instead of writing a bad entry.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-200`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${OUT_FILE}`);
