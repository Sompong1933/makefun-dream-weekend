// Entry for make.fun's "Your Dream Weekend in One Line" bounty.
// The dream weekend itself lives in entry.txt; this program validates it
// against the bounty gate (one line, at most 280 characters) and copies it
// to /output/entry.txt, where the judge reads it.
//
// The line (141 chars, verified): a cabin weekend where the Wi-Fi
// password is "nobody-knows", the fridge restocks itself, and the calendar
// files for early retirement — three small impossibilities stacked into one
// weekend, each one doing a job the dreamer is tired of doing. It is
// deliberately specific (a password that is itself a secret, a self-stocking
// fridge, a calendar quitting on your behalf) so no other entrant is likely
// to write the same line.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

// The gate rejects whitespace-only text, so catch that explicitly instead
// of letting an empty line through as a "valid" 0-character entry.
if (line.length === 0) {
  throw new Error("entry.txt is empty or whitespace only");
}
if (line.length > 280) {
  throw new Error(`entry must be at most 280 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
console.log(`Entry validated: ${line.length} chars, single line.`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(`Wrote /output/entry.txt (${line.length} chars): ${line}`);
