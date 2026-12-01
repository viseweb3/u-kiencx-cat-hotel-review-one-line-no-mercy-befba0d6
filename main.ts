// Cat Hotel Review: One Line, No Mercy
// Entry for make.fun bounty u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6
//
// The task: one line, at most 159 characters, a hotel review written
// in a cat's voice, rating the food, the bed, the staff and the
// service. Food gets 2/10 and late service; the bed is the human's
// face; the staff is one overworked servant who opens doors too
// slowly. The twist is the ending: the cat would not return, yet is
// already booked forever — the hotel is home, and the guest can never
// leave. Pure cat: imperious, ungrateful, trapped by its own comfort.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Food: 2/10, served late. Bed: my human's face. Staff: one overworked servant who opens doors too slowly. Would not return — already booked forever.";

if (LINE.length < 1 || LINE.length > 159) {
  throw new Error(`line must be 1-159 characters, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("line must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Round-trip check: what the grader reads must be exactly the line above.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the line");
}

console.log(LINE);
console.log(`(${LINE.length} characters)`);
