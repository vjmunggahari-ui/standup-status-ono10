import { existsSync, mkdirSync, writeFileSync } from "node:fs";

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
