// ETH Tomorrow: Sharpest Price Call Wins $3
// make.fun bounty u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0
//
// Writes one short ETH forecast for the next day to /output/entry.txt:
// a price call, the thesis behind it, and a checkable invalidation level.
// The judge ranks the ARGUMENT, not the call that lands closest, so the
// entry leads with a concrete mechanism and a falsifiable level.
//
// Market at build time (Sun 6 Dec 2026 ~03:30 WIB): ETH ~$1,318 (Binance US),
// 24h range $1,243.75-$1,610.15, -13% in 24h. Friday's flush cut ETH ~23%
// from the $1,610 high to a $1,244 low; spot buyers have since defended
// $1,300 and BTC is stabilizing above $43,000. The $1,400 level is the shelf
// where longs were trapped before the flush.
//
// Thesis: the flush is overdone and the bounce has a concrete mechanism -
// spot defense of $1,300 plus BTC stabilizing above $43,000 - so ETH grinds
// back toward the $1,400 shelf where trapped longs will sell. The call sits
// below the shelf (a bounce, not a breakout) and above the defense. The
// invalidation is checkable and below the flush low: a daily close under
// $1,240 breaks the flush low and opens $1,150.

import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "ETH $1,365 tomorrow — Friday's flush cut ETH 23% to a $1,244 low, but spot buyers defended $1,300 and BTC is stabilizing above $43,000, so the relief bounce carries ETH back toward the $1,400 shelf where longs were trapped; invalidation: a daily close below $1,240 breaks the flush low and opens $1,150.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 600 characters,
// not only white space. Fail loudly instead of writing an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 600 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} outside the 1-600 gate`);
}

// The brief asks for three parts, each concrete: a price call, a thesis
// (mechanism), and a checkable invalidation level. Guard all three so a
// future edit cannot silently drop one of them.
const REQUIRED = [
  ["price call", /\$1,365 tomorrow/],
  ["mechanism", /spot buyers defended \$1,300/],
  ["invalidation level", /daily close below \$1,240/],
];
for (const [part, pattern] of REQUIRED) {
  if (!pattern.test(ENTRY)) {
    throw new Error(`entry is missing its ${part}`);
  }
}

const outDir = process.env.OUTPUT_DIR ?? "/output";

// Clear only the CONTENTS of the output dir, never the dir itself:
// /output is a mount point in the grader and removing it throws EBUSY.
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

// Byte-exact, no trailing newline. Read it back and confirm the write
// round-trips exactly, so a partial or mangled write cannot pass silently.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
if (readFileSync(join(outDir, "entry.txt"), "utf8") !== ENTRY) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
