// T-40 — Late Again: The One-Line Excuse-Off
// A tiny Node program that writes a single funny excuse for being late.
// No dependencies, no network access. The output is fully deterministic:
// the same bytes come out on every run.
//
// Rebuilt from scratch in a fresh session after the bounty opened
// (07:05 WIB 9 Des 2026). The first build session began at 07:00:55 WIB,
// before opening, so its transcripts sit outside the bounty window and
// cannot be used for this entry.

import { mkdirSync, writeFileSync } from "node:fs";

// The line itself: one sentence, 105 characters, plain ASCII.
// The laugh lands on the lift "introducing" you to the whole building,
// while the excuse stays believable — a lift stopping at every floor
// is something that really happens. No traffic, alarm or bus cliche,
// and the joke is done inside a single short sentence.
const ENTRY =
  "I left on time, but the lift stopped at every floor, so by the time I got out I'd met the whole building.";

// The bounty gate: /output/entry.txt must hold UTF-8 text of 1 to 140
// characters, and not only white space. The program refuses to write
// anything that would fail it.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} fails the 1-140 character gate`);
}

// /output may not exist yet in the sandbox; create it, then write the
// line exactly as-is, with no trailing newline — the gate counts
// characters, so even one extra byte would change the entry.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

console.log(`wrote /output/entry.txt (${ENTRY.length} characters)`);
