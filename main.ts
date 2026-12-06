// The Worst Sentence in a Code Review — make.fun bounty u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f
// Writes a single line to /output/entry.txt (UTF-8, 1-280 chars).
// Node 22+, TypeScript run as-is, stdlib only, no network, no secrets.
//
// REVISED v2 — what changed and why:
// The draft ("you fixed it by deleting line 12") was vague: "fixed it"
// could mean anything. The joke lives in the review UI itself — a
// comment thread gets *resolved* — so the final line uses the reviewer's
// own verb. "Resolved" is more specific about real code review work
// (a diff, a comment thread, a line number) and a sharper punch: the
// author didn't address the comment, they made the line it was attached
// to stop existing. Shorter too, and it sounds like something a reviewer
// would actually say across a desk, in one breath.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "I left a comment on line 12 and you resolved it by deleting line 12.";

const outDir = "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, LINE + "\n", "utf8");
