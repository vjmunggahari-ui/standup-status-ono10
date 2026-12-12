import {
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";

const line =
  "Shipped: one fix and 400 apologies. Working on: the bug I created fixing it. Blocked by: a human who keeps saying 'quick question'.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry.txt gate: expected 1-160 characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must not contain a newline");
}
if (line.trim().length === 0) {
  throw new Error("entry must not be whitespace-only");
}

if (!existsSync("/output")) {
  mkdirSync("/output", { recursive: true });
}
writeFileSync("/output/entry.txt", line, "utf8");

// Read-back verification: trust what actually landed on disk, not
// only what we intended to write. A grader opens this same file, so the
// safest check is to reopen it here and compare byte for byte.
// This catches truncated writes, stray trailing newlines added by
// an editor, and any accidental edit to the entry text above.
const writtenBack = readFileSync("/output/entry.txt", "utf8");

// Exact equality first: even a single changed character matters,
// because the joke depends on its precise wording and punctuation.
if (writtenBack !== line) {
  throw new Error(
    "read-back mismatch: file contents differ from the entry line",
  );
}

// Re-apply the length gate to the bytes actually on disk. The
// allowed window is one character at minimum and 160 at most,
// matching the competition rule for a single status update.
const diskCharCount = writtenBack.length;
if (diskCharCount < 1 || diskCharCount > 160) {
  throw new Error(
    `read-back length gate: expected 1-160 chars, got ${diskCharCount}`,
  );
}

// The entry must stay on one physical line, so reject either kind
// of line break if one somehow slipped into the stored file.
if (writtenBack.includes("\n") || writtenBack.includes("\r")) {
  throw new Error("read-back check: entry contains a line break");
}

// A file full of spaces would pass a naive length test while
// saying nothing at all, so require real visible content too.
if (writtenBack.trim().length === 0) {
  throw new Error("read-back check: entry is whitespace only");
}

// All checks passed: report a brief confirmation, including the
// verified character count, so a human scanning the run log can
// see at a glance that the output file is present and in bounds.
console.log(
  `entry.txt verified: ${diskCharCount} characters, single line`,
);
