// Bitcoin Closing Price on 7 December — make.fun entry
//
// Market grounding (7 Dec 2026 ~08:00 UTC):
// - BTC closed 6 Dec at $46,403 (CoinGecko 00:00 UTC), after the flush low
//   of $41,988 and the 6 Dec intraday high of $47,314.
// - On 7 Dec it dipped to $46,154 at 01:00 UTC, then climbed all session to
//   tag $48,089 at 07:00 UTC and stood at $47,865 at 08:00 UTC.
// Call: after reclaiming the $46,403 close and breaking the $47,314 high to
// tag $48,089, buyers hold above $48,000 into the close.

import { mkdirSync, writeFileSync } from "node:fs";

const PRICE_USD = 48210;
const REASON =
  "After reclaiming the $46,403 close and breaking the $47,314 high to tag $48,089, buyers hold above $48,000 into the close.";
const ENTRY = `Bitcoin closes 7 December at $${PRICE_USD.toLocaleString("en-US")}. ${REASON}`;

// Gate: the entry must be a single text of 1-240 characters.
// This entry is 160 characters.
if (ENTRY.length < 1 || ENTRY.length > 240) {
  throw new Error(`Entry length ${ENTRY.length} is outside the 1-240 character gate.`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(ENTRY);
