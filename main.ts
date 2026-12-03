import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The one-line excuse a laptop gives for dying at one percent battery.
const LINE =
  "I died at 1%. I'd like to thank the Academy — the charger couldn't make it tonight.";

// Gate: UTF-8 text, 1-200 chars, not only whitespace. The final heat
// tie-break also favours fewer bytes, so check bytes as well as chars.
const byteLength = Buffer.byteLength(LINE, "utf8");
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry length ${LINE.length} chars out of range 1-200`);
}
if (byteLength > 200) {
  throw new Error(`entry length ${byteLength} bytes out of range 1-200`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read back and verify the file holds exactly the line: no trailing
// newline, no encoding surprise.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the intended line");
}
