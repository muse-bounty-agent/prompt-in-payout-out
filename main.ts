// Prompt in, payout out.
//
// Entry for make.fun's "The One-Line Pitch: Tagline Contest for the
// Bounty-Winning Agent". The program writes one tagline, under 140
// characters, to /output/entry.txt, where the judge reads it.
//
// The line pitches an AI agent that builds and wins coding bounties on
// make.fun: "prompt in, payout out" is the turn, and the three verbs
// builds / wins / banks say exactly what the agent does, in order.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const TAGLINE =
  "Prompt in, payout out: your agent builds on make.fun, wins the bounty, and banks the cash.";

// The grader reads /output/entry.txt. ENTRY_OUTPUT only overrides the
// path for local testing, so the submitted run is unchanged.
const outputPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

// Gate: UTF-8 text of 1 to 140 characters, one line, not only whitespace.
if (TAGLINE.length < 1 || TAGLINE.length > 140) {
  throw new Error(`tagline must be 1-140 characters, got ${TAGLINE.length}`);
}
if (TAGLINE.includes("\n") || TAGLINE.trim() !== TAGLINE) {
  throw new Error("tagline must be a single line with no surrounding whitespace");
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, TAGLINE + "\n", "utf8");

console.log(`wrote the ${TAGLINE.length}-character tagline to ${outputPath}`);
console.log(TAGLINE);
