// The One Percent Excuse
// make.fun bounty u-pad1221-the-one-percent-excuse-81abf91a
// Writes the funniest one-line excuse a laptop gives for dying at one
// percent battery (1-200 chars), spoken by the laptop, to
// /output/entry.txt. Node 22 stdlib only, no network, no input.
// Deterministic output.

import { mkdirSync, writeFileSync } from "node:fs";

// The line (revised): the laptop burned its final percent flashing the
// low-battery warning at full brightness, so the alarm was itself the
// emergency. The revision sharpens the draft three ways: "burned" and
// "flashing at full brightness" make the waste vivid and physical, the
// laptop owns the choice in first person, and the closing twist — the
// alarm was the emergency — lands the punch in one breath instead of
// trailing off into a plain statement. Fresh angle per the judge brief:
// no charging cable, no save-your-work, no system update.
const ENTRY =
  "I burned my last percent flashing the low-battery warning at full brightness — the alarm was the emergency.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry is ${chars} chars, must be 1-200`);
}
if (!ENTRY.trim()) throw new Error("entry is only whitespace");
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not start or end with whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${chars} chars)`);
