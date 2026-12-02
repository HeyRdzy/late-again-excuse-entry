import { mkdirSync, writeFileSync } from "node:fs";

// One line, under 160 characters: the funniest excuse for being late to work.
// The line is built from its two beats, so the structure is visible in the code:
//   Beat 1 — the penalty, yesterday: payroll docked me 10 minutes.
//   Beat 2 — the overturn, this morning: two hours appealing it, and the
//   10 minutes turns out to have been my manager's all along.
const opener = "Sorry I'm late";
const beat1 = "payroll docked me 10 minutes yesterday";
const beat2 = "so I spent two hours appealing it and the 10 minutes was my manager's";

const entry = `${opener} — ${beat1}, ${beat2}.`;

// Hard gate: the competition refuses anything outside 1–159 characters,
// anything but a single line, and anything that is only whitespace.
const chars = [...entry].length;
if (chars < 1 || chars > 159) {
  throw new Error(`entry is ${chars} characters, must be 1–159`);
}
if (entry.trim().length === 0 || entry.includes("\n")) {
  throw new Error("entry must be one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
