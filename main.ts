// T-40 — Late Again: The One-Line Excuse-Off (rebuild)
// Writes one line: the funniest single excuse for arriving late.
// Node, no dependencies, no network. Deterministic: same bytes every run.
// Rebuilt in a fresh post-open session (bounty opened 07:05 WIB 9 Des 2026;
// the first build session started 07:00:55 WIB, before opening, so its
// transcripts fall outside the bounty window).

import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, 105 characters, plain ASCII. Funny first (the lift
// "introduces" you to the whole building), still believable (a lift
// stopping at every floor really happens), fresh (no traffic/alarm/bus
// cliche), and the joke lands inside a single short sentence.
const ENTRY =
  "I left on time, but the lift stopped at every floor, so by the time I got out I'd met the whole building.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} fails the 1-140 character gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

console.log(`wrote /output/entry.txt (${ENTRY.length} characters)`);
