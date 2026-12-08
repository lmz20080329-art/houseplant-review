// Your Houseplant's One-Line Review of You — make.fun entry.
// Writes the one-line review (<= 199 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const review =
  "Five stars for the window seat, zero for the watering: he whispers 'stay strong, buddy' every morning, then leaves me to survive on vibes and one sip from his coffee mug.";

// Gate guard: the sealed scorer requires 1–199 characters of non-whitespace
// text, one line. Fail loudly instead of writing an invalid entry.
if (review.length < 1 || review.length > 199) {
  throw new Error(`Review must be 1-199 characters, got ${review.length}`);
}
if (review.trim().length === 0 || review.includes("\n")) {
  throw new Error("Review must be a single non-empty line");
}
if ((review.match(/\./g) ?? []).length !== 1) {
  throw new Error("Review must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
console.log(`Wrote ${review.length} characters to ${join(outDir, "entry.txt")}`);
