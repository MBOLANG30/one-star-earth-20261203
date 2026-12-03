import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "Check-in took four hours and the room came with no atmosphere controls. One star, and I will not be reincarnating here.";

// Gate check: 1-250 characters, at most two sentences, not only whitespace.
// Byte length is checked on the raw UTF-8 bytes, and carriage returns are
// rejected so the file holds exactly the intended single line.
if (REVIEW.includes("\r")) {
  throw new Error("review must not contain carriage returns");
}
if (Buffer.byteLength(REVIEW, "utf8") < 1 || Buffer.byteLength(REVIEW, "utf8") > 250) {
  throw new Error(`review byte length ${Buffer.byteLength(REVIEW, "utf8")} outside 1-250 bytes`);
}
if (REVIEW.length < 1 || REVIEW.length > 250) {
  throw new Error(`review length ${REVIEW.length} outside 1-250 characters`);
}
if (REVIEW.trim().length === 0) {
  throw new Error("review is only whitespace");
}
const sentences = REVIEW.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length > 2) {
  throw new Error(`review has ${sentences.length} sentences, max 2`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
