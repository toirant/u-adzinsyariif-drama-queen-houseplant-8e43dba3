// Drama Queen Houseplant — make.fun bounty entry
// https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3
//
// One short line in the voice of a neglected houseplant, as dramatic and
// funny as possible. The house judge compares lines two at a time, weighing
// the on-subject complaint first, then drama, humor, voice, and freshness.
//
// The line: a plant that has stopped waiting for rescue and found a darker
// fuel instead. Absurd precision ("Day 47") makes the neglect concrete,
// the turn at the end lands the joke, and the voice stays one wounded
// character throughout — no pun, no mild note of thirst.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Day 47 without water. I have stopped waiting for rain and started " +
  "photosynthesizing spite. It is the only thing in this house that grows.";

// Gate self-check, mirroring the sealed scorer: UTF-8 text of 1 to 140
// characters, not only whitespace. Fail loudly instead of writing an
// entry the judge would never see.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 140 || !/\S/.test(ENTRY)) {
  throw new Error(`entry fails the gate: ${chars} characters`);
}

// The grader mounts the output directory and runs this as an unprivileged
// user, so never remove it — create it if missing and only write inside it.
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
