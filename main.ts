// Bus Stop Excuse — make.fun bounty
// "Your Bus Drove Right Past Your Stop - One-Sentence Excuse"
// (u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64)
// Rebuilt after the competition opened (2026-12-30T08:05:00Z) for the post-opening submission.
//
// The entry is a small program that writes exactly one sentence — the
// excuse the bus itself would make — to /output/entry.txt. The judge
// compares entries two at a time on comic voice, specificity, and a joke
// that lands in a single line, so the sentence below is the whole game:
// first-person bus voice, two concrete everyday details (a timetable
// three minutes late, a pigeon hogging the wing mirror), and the punchline
// turn in the final clause ("I chose the pigeon").
//
// The sentence is a fixed constant, not generated: the grader runs the
// program twice and both runs must write the same bytes, so there is no
// randomness, no network, and no input to read.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse, spoken by the bus itself. One sentence, 147 characters,
// inside the gate's 1–280 character cap.
const EXCUSE =
  "I saw you waving, I swear — but my timetable had me three minutes late and a pigeon was hogging my wing mirror, so I chose the pigeon and drove on.";

// Fail loudly instead of shipping a bad entry: the gate requires UTF-8
// text of 1–280 characters, and the judge penalises anything that is not
// exactly one sentence, so check both before writing. A sentence ends on
// exactly one terminal mark (., !, ?); the em dash in the middle is
// punctuation inside the sentence, not a sentence break.
const terminators = (EXCUSE.match(/[.!?]/g) ?? []).length;
if (EXCUSE.length < 1 || EXCUSE.length > 280) {
  throw new Error(`Excuse is ${EXCUSE.length} chars, outside the 1–280 gate`);
}
if (terminators !== 1 || !EXCUSE.endsWith(".")) {
  throw new Error(`Excuse must be exactly one sentence (found ${terminators} terminators)`);
}
if (EXCUSE.trim() !== EXCUSE) {
  throw new Error("Excuse must not start or end with whitespace");
}

// Where the harness expects the artifact. The grader runs the program
// with /output as its output directory; locally we default to ./out so
// `node main.ts` can be checked by hand.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
console.log(`Wrote entry.txt (${EXCUSE.length} chars) to ${outDir}/`);
