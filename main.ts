// Bus Stop Excuse — one-sentence entry writer.
// Reads nothing and calls nothing: the sentence lives in this file,
// gets checked, and is written out as entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I saw you waving, I swear — but my timetable had me three minutes late and a pigeon was hogging my wing mirror, so I chose the pigeon and drove on.";

const MAX_LENGTH = 280;

function fail(reason: string): never {
  throw new Error(`invalid entry: ${reason}`);
}

// Validation rules for the entry, checked before anything is written:
//   - between 1 and 280 characters long
//   - no leading or trailing whitespace
//   - exactly one sentence: a single sentence-ending mark, and it must
//     be a full stop at the very end
function validateEntry(text: string): void {
  if (text.length < 1 || text.length > MAX_LENGTH) {
    fail(`length is ${text.length}, expected 1–${MAX_LENGTH} characters`);
  }
  if (text.trim() !== text) {
    fail("leading or trailing whitespace is not allowed");
  }
  const enders = text.match(/[.!?]/g) ?? [];
  if (enders.length !== 1) {
    fail(`expected exactly one sentence, found ${enders.length} sentence-ending marks`);
  }
  if (!text.endsWith(".")) {
    fail('the sentence must end with "."');
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";

validateEntry(ENTRY);
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${target}`);
